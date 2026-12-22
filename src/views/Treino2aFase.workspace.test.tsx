import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import Treino2aFase from './Treino2aFase';

const mocks = vi.hoisted(() => ({ save: vi.fn(), mastery: vi.fn().mockResolvedValue(true), stream: vi.fn(), errorLog: vi.fn().mockResolvedValue(undefined) }));
vi.mock('../lib/userData', () => ({ addUserErrorLog: mocks.errorLog }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'student' } }) }));
vi.mock('../hooks/useDiscursiveAttempts', () => ({ useDiscursiveAttempts: () => ({ attempts: [], addAttempt: mocks.save, isPersisted: true }) }));
vi.mock('../hooks/useUserMastery', () => ({ useUserMastery: () => ({ updateMastery: mocks.mastery }) }));
vi.mock('../lib/aiClient', () => ({ requestAiTextStream: mocks.stream, aiErrorMessage: () => 'Sem conexão com a IA.' }));
// Estes testes cobrem a autoavaliação de questão ainda sem critérios de
// correção. Toda questão da Unifesp tende a ganhar os seus, então a lista é
// esvaziada só para o id usado aqui, em vez de depender de um que falte.
vi.mock('../data/expectedChecks', async (original) => {
  const { expectedChecks } = await original<typeof import('../data/expectedChecks')>();
  const { disc_unifesp_bio_2026_javaporco: _semCriterios, ...rest } = expectedChecks;
  return { expectedChecks: rest };
});
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); mocks.save.mockResolvedValue(true); mocks.mastery.mockResolvedValue(true); mocks.errorLog.mockResolvedValue(undefined); });
const open = () => render(<MemoryRouter><Treino2aFase /></MemoryRouter>);

it('restaura a resposta da mesma questão depois de sair e voltar', () => {
  const first = open();
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Minha hipótese e cada etapa.' } });
  first.unmount(); open();
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue('Minha hipótese e cada etapa.');
});

const unifespQuestionId = 'disc_unifesp_bio_2026_javaporco';
const openUnifespQuestion = () => render(
  <MemoryRouter initialEntries={[`/treino-2a-fase?questao=${unifespQuestionId}`]}><Treino2aFase /></MemoryRouter>,
);

it('na Unifesp mantém o rascunho de campo único ao alternar para respostas por item', () => {
  const legacyKey = `crivo_study_draft_v1:student:${encodeURIComponent(`discursiva:${unifespQuestionId}:answer`)}`;
  localStorage.setItem(legacyKey, JSON.stringify('Meu rascunho anterior.'));
  const first = openUnifespQuestion();

  const toggle = screen.getByRole('button', { name: 'Responder por item' });
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue('Meu rascunho anterior.');
  fireEvent.click(toggle);
  fireEvent.change(screen.getByRole('textbox', { name: 'Resposta do item A' }), { target: { value: 'Resposta A.' } });
  fireEvent.change(screen.getByRole('textbox', { name: 'Resposta do item B' }), { target: { value: 'Resposta B.' } });
  first.unmount();
  openUnifespQuestion();

  expect(screen.getByRole('textbox', { name: 'Resposta do item A' })).toHaveValue('Resposta A.');
  expect(screen.getByRole('textbox', { name: 'Resposta do item B' })).toHaveValue('Resposta B.');
  fireEvent.click(screen.getByRole('button', { name: 'Responder por item' }));
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue('Meu rascunho anterior.');
  expect(localStorage.getItem(legacyKey)).toBe(JSON.stringify('Meu rascunho anterior.'));
});

it('envia respostas identificadas por item e separa a resposta-modelo da avaliação da Unifesp', async () => {
  mocks.stream.mockResolvedValue({ text: 'Item B em branco.\n**Nota estimada: 50%**' });
  openUnifespQuestion();
  expect(screen.getByRole('button', { name: 'Responder por item' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Revelar resposta-modelo' }));
  expect(screen.getByText('Resposta-modelo do CRIVO')).toBeInTheDocument();
  expect(screen.getByText(/gabarito oficial e os critérios da banca são fontes distintas/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Escreva sua resposta para pedir correção' })).toBeDisabled();
  fireEvent.change(screen.getByRole('textbox', { name: 'Resposta do item A' }), { target: { value: 'Resposta A.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  expect(await screen.findByText(/Nota estimada pela IA:/)).toHaveTextContent('50%');
  expect(mocks.stream.mock.calls.at(-1)![1].studentAnswer).toBe('Item A: Resposta A.\n\nItem B: (em branco)');
  expect(screen.getByRole('button', { name: 'Mediano' })).toBeEnabled();
});

it('registra no Caderno somente o item escolhido na Unifesp e reutiliza a gravação na nova tentativa', async () => {
  mocks.errorLog.mockRejectedValueOnce(Error('offline'));
  openUnifespQuestion();
  fireEvent.change(screen.getByRole('textbox', { name: 'Resposta do item A' }), { target: { value: 'Resposta A.' } });
  fireEvent.change(screen.getByRole('textbox', { name: 'Resposta do item B' }), { target: { value: 'Resposta B.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar resposta-modelo' }));
  fireEvent.click(screen.getByRole('button', { name: 'Mediano' }));
  await screen.findByText('Salvo');
  expect(mocks.errorLog).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText('Registrar um item no Caderno de Erros'));
  const save = screen.getByRole('button', { name: 'Salvar no Caderno de Erros' });
  expect(save).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Item para revisar'), { target: { value: 'b' } });
  fireEvent.change(screen.getByLabelText('O que aconteceu? (opcional)'), { target: { value: 'Faltou explicar a limitação.' } });
  fireEvent.click(save);
  expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível salvar o item.');
  const firstLog = mocks.errorLog.mock.calls[0][1];
  expect(firstLog).toMatchObject({
    questionId: unifespQuestionId, examBoard: 'Unifesp', examYear: 2026, type: 'unknown',
    evidence: 'Resposta B.', reflection: 'Faltou explicar a limitação.',
  });
  expect(firstLog.notes).toContain('Item B');
  fireEvent.click(save);
  const link = await screen.findByRole('link', { name: 'Abrir registro no Caderno de Erros' });
  expect(link).toHaveAttribute('href', `/erros?banca=Unifesp&registro=${firstLog.id}`);
  expect(mocks.errorLog.mock.calls[1]).toEqual(['student', firstLog, { onlyIfMissing: true }]);
  expect(mocks.save).toHaveBeenCalledTimes(1);
});
it('pula antes de revelar o gabarito, sem registrar tentativa nem perder o rascunho', () => {
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Meu rascunho.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Pular questão' }));
  expect(screen.getByText(/^Questão 2 de /)).toHaveFocus();
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue('');
  expect(screen.getByRole('button', { name: 'Revelar gabarito comentado' })).toBeEnabled();
  expect(mocks.save).not.toHaveBeenCalled();
  expect(mocks.mastery).not.toHaveBeenCalled();
  expect(mocks.errorLog).not.toHaveBeenCalled();
  expect(mocks.stream).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button', { name: 'Famerp' }));
  expect(screen.getByText(/^Questão 1 de /)).toBeInTheDocument();
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue('Meu rascunho.');

  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  expect(screen.getByText('Questão 1 de 1')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Pular questão' })).toBeDisabled();
});
it('não afirma que salvou antes da confirmação e permite tentar novamente após falha', async () => {
  let finish!: (saved: boolean) => void;
  mocks.save.mockReturnValueOnce(new Promise(resolve => { finish = resolve; }));
  open(); fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  fireEvent.click(screen.getByRole('button', { name: 'Mediano' }));
  expect(screen.queryByText('Salvo')).toBeNull();
  expect(screen.getByRole('button', { name: 'Forte' })).toBeDisabled();
  await act(async () => { finish(false); });
  expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível salvar a avaliação');
  fireEvent.click(screen.getByRole('button', { name: 'Mediano' }));
  await screen.findByText('Salvo');
  expect(mocks.save).toHaveBeenCalledTimes(2);
});
it('mostra falha da correção e mantém a resposta escrita para nova tentativa', async () => {
  mocks.stream.mockRejectedValue(Error('offline'));
  open();
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Explicação preservada.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Sem conexão com a IA.'));
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue('Explicação preservada.');
  expect(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' })).toBeEnabled();
});
it('na Famerp mostra o que o corretor confere por item e manda a lista para a correção', async () => {
  mocks.stream.mockResolvedValue({ text: 'ok' });
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  // A primeira da Famerp é avulsa, fora dos cadernos de 2022–2026; abre-se uma do caderno.
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Resposta.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  expect(screen.getByText('O que o corretor confere')).toBeInTheDocument();
  expect(screen.getAllByText('Item a').length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  await waitFor(() => expect(mocks.stream).toHaveBeenCalled());
  const payload = mocks.stream.mock.calls[0][1];
  expect(payload.modelAnswer.some((m: string) => m.startsWith('Item a, o corretor confere:'))).toBe(true);
});
it('corrige critério por critério, exige dizer onde errou e salva a nota estimada', async () => {
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  expect(screen.getByText('Como corrigir uma dissertativa')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  const save = screen.getByRole('button', { name: 'Salvar correção' });
  expect(save).toBeDisabled();
  const groups = screen.getAllByRole('radiogroup');
  groups.forEach((g, i) => fireEvent.click(within(g).getByRole('radio', { name: i === groups.length - 1 ? 'Faltou' : 'Completo' })));
  // Critério perdido sem "onde" não deixa salvar.
  expect(save).toBeDisabled();
  fireEvent.change(screen.getByRole('combobox', { name: 'Onde perdeu o ponto?' }), { target: { value: 'calculation' } });
  expect(screen.getByText(/^Nota estimada:/, { selector: 'p' })).toHaveTextContent('3 de 4');
  fireEvent.click(save);
  await screen.findByText(/Correção salva: nota estimada 3 de 4/);
  const attempt = mocks.save.mock.calls.at(-1)![0];
  expect(attempt.selfRating).toBe('mediano');
  expect(attempt.grading.items[1].checks[1]).toEqual({ text: 'Potência = 60 W.', verdict: 'faltou', where: 'calculation' });
});
it('manda os pontos perdidos ao Caderno mesmo se ela avança de questão durante o salvamento', async () => {
  let finish!: (saved: boolean) => void;
  mocks.save.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  const groups = screen.getAllByRole('radiogroup');
  groups.forEach((g, i) => fireEvent.click(within(g).getByRole('radio', { name: i === groups.length - 1 ? 'Faltou' : 'Completo' })));
  fireEvent.change(screen.getByRole('combobox', { name: 'Onde perdeu o ponto?' }), { target: { value: 'calculation' } });
  fireEvent.click(screen.getByRole('button', { name: 'Salvar correção' }));
  // Troca de tópico: com o filtro num tópico de uma questão só, "Próxima" voltaria à mesma.
  fireEvent.click(screen.getByRole('button', { name: /Óvulo vegetal × animal/ }));
  await act(async () => { finish(true); });
  await waitFor(() => expect(mocks.errorLog).toHaveBeenCalledTimes(1));
  expect(mocks.errorLog.mock.calls[0][1]).toMatchObject({ type: 'calculation', breakPoint: 'Potência = 60 W.' });
});
it('destaca a nota estimada que volta da correção por IA', async () => {
  const text = 'Item a: correto.\nItem b: faltou a unidade.\n**Nota estimada: 3 de 4**\n**Avaliação: Mediano**';
  mocks.stream.mockResolvedValue({ text });
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Resposta.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  expect(await screen.findByText(/Nota estimada pela IA:/)).toHaveTextContent('3 de 4');
});
it('a correção por IA marca os critérios e preenche a correção guiada, que ela confere e salva', async () => {
  const json = { criterios: [
    { id: 'a1', veredito: 'completo' }, { id: 'a2', veredito: 'completo' },
    { id: 'b1', veredito: 'completo' }, { id: 'b2', veredito: 'faltou', onde: 'calculation' },
  ] };
  const text = `Item b: faltou a potência.\n**Nota estimada: 3 de 4**\n**Avaliação: Mediano**\n\`\`\`json\n${JSON.stringify(json)}\n\`\`\``;
  mocks.stream.mockResolvedValue({ text });
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Resposta.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  expect(await screen.findByText(/A correção por IA marcou 4 de 4 critérios/)).toBeInTheDocument();
  // O payload levou os critérios numerados.
  expect(mocks.stream.mock.calls.at(-1)![1].criteria).toEqual(['a1: Temperatura em kelvin (330 K).', 'a2: PV/T constante: T_C = 440 K.', 'b1: Trabalho = área do ciclo = 45 J.', 'b2: Potência = 60 W.']);
  // O bloco JSON não aparece no texto da correção.
  expect(screen.queryByText(/"criterios"/)).toBeNull();
  expect(screen.getByText(/^Nota estimada:/, { selector: 'p' })).toHaveTextContent('3 de 4');
  expect(screen.getByRole('combobox', { name: 'Onde perdeu o ponto?' })).toHaveValue('calculation');
  fireEvent.click(screen.getByRole('button', { name: 'Salvar correção' }));
  await screen.findByText(/Correção salva: nota estimada 3 de 4/);
  expect(mocks.save.mock.calls.at(-1)![0].grading.items[1].checks[1]).toEqual({ text: 'Potência = 60 W.', verdict: 'faltou', where: 'calculation' });
});
it('mantém a escolha de não mandar ao Caderno quando a marcação da IA chega', async () => {
  const json = { criterios: [{ id: 'a1', veredito: 'completo' }, { id: 'a2', veredito: 'completo' }, { id: 'b1', veredito: 'completo' }, { id: 'b2', veredito: 'faltou', onde: 'calculation' }] };
  mocks.stream.mockResolvedValue({ text: `**Nota estimada: 3 de 4**\n\`\`\`json\n${JSON.stringify(json)}\n\`\`\`` });
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'Resposta.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  fireEvent.click(screen.getByRole('checkbox', { name: /Mandar cada ponto perdido/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  await screen.findByText(/A correção por IA marcou 4 de 4 critérios/);
  expect(screen.getByRole('checkbox', { name: /Mandar cada ponto perdido/ })).not.toBeChecked();
});
it('põe lado a lado a resposta dela e a resposta nota máxima', async () => {
  mocks.stream.mockResolvedValue({ text: 'Item a: ok.\n\n## Resposta nota máxima\n\na) 440 K.\n\n## Como chegar lá\n\n1. Use PV/T.\n\n**Nota estimada: 3 de 4**' });
  render(<MemoryRouter initialEntries={['/treino-2a-fase?banca=Famerp']}><Treino2aFase /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /Ciclo de máquina térmica no diagrama P × V/ }));
  fireEvent.change(screen.getByLabelText('Sua resposta (redija com rigor)'), { target: { value: 'T_C = 400 K.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Revelar gabarito comentado' }));
  fireEvent.click(screen.getByRole('button', { name: 'Corrigir minha resposta com IA' }));
  const compare = await screen.findByRole('region', { name: 'Comparação das respostas' });
  expect(within(compare).getByText('Como você fez').parentElement).toHaveTextContent('T_C = 400 K.');
  await waitFor(() => expect(within(compare).getByText('Como deveria ter feito').parentElement).toHaveTextContent('a) 440 K.'));
  // A seção não se repete no texto da correção.
  expect(screen.queryByText(/Resposta nota máxima/)).toBeNull();
});

it('leva o rascunho por item do enunciado anterior para a resposta inteira, sem trocar de comando', () => {
  const id = 'disc_unifesp_qui_2025_trilinoleina';
  const key = (scope: string) => `crivo_study_draft_v1:student:${encodeURIComponent(`discursiva:${id}:${scope}`)}`;
  const old = JSON.stringify({ responses: { a: 'Lipídio.', b: 'Éster.', c: 'Consome 6 H₂.' } });
  localStorage.setItem(key('item-answers'), old);
  localStorage.setItem(key('answer'), JSON.stringify('Texto que já estava aqui.'));
  const openQuestion = () => render(<MemoryRouter initialEntries={[`/treino-2a-fase?questao=${id}`]}><Treino2aFase /></MemoryRouter>);
  const expected = 'Texto que já estava aqui.\n\nItem a do enunciado anterior: Lipídio.\n\nItem b do enunciado anterior: Éster.\n\nItem c do enunciado anterior: Consome 6 H₂.';

  const first = openQuestion();
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue(expected);
  fireEvent.click(screen.getByRole('button', { name: 'Responder por item' }));
  expect(screen.getByRole('textbox', { name: 'Resposta do item B' })).toHaveValue('');
  fireEvent.change(screen.getByRole('textbox', { name: 'Resposta do item B' }), { target: { value: 'Resposta nova.' } });
  first.unmount();

  // Na volta, o que ela escreveu depois permanece e nada é movido de novo.
  openQuestion();
  expect(screen.getByRole('textbox', { name: 'Resposta do item B' })).toHaveValue('Resposta nova.');
  fireEvent.click(screen.getByRole('button', { name: 'Responder por item' }));
  expect(screen.getByLabelText('Sua resposta (redija com rigor)')).toHaveValue(expected);
  expect(localStorage.getItem(key('item-answers'))).toBe(old);
});

it('abre a questão refeita mesmo com o armazenamento do navegador bloqueado', () => {
  const blocked = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => { throw new DOMException('bloqueado', 'SecurityError'); });
  try {
    render(<MemoryRouter initialEntries={['/treino-2a-fase?questao=disc_unifesp_qui_2025_trilinoleina']}><Treino2aFase /></MemoryRouter>);
    expect(screen.getByRole('textbox', { name: 'Resposta do item A' })).toHaveValue('');
  } finally { blocked.mockRestore(); }
});

it('mostra a origem da questão mesmo quando ela não está marcada como incerta', () => {
  render(<MemoryRouter initialEntries={['/treino-2a-fase?questao=disc_fuvest_2022_g06']}><Treino2aFase /></MemoryRouter>);
  expect(screen.getByText('Sobre esta questão')).toBeInTheDocument();
  expect(screen.getByText(/não traz as respostas esperadas pela banca/)).toBeInTheDocument();
});
