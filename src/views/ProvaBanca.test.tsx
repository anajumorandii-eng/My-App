import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Question } from '../types';
import Provas from './Provas';
import ProvaBanca from './ProvaBanca';

const authHook = vi.hoisted(() => vi.fn());
const masteryHook = vi.hoisted(() => vi.fn());
const questionsHook = vi.hoisted(() => vi.fn());
const profileHook = vi.hoisted(() => vi.fn());
const addUserAttemptMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
const addUserErrorLogMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));

vi.mock('../context/AuthContext', () => ({ useAuth: authHook }));
vi.mock('../hooks/useUserMastery', () => ({ useUserMastery: masteryHook }));
vi.mock('../hooks/useQuestions', () => ({ useQuestions: questionsHook }));
vi.mock('../hooks/useUserProfile', () => ({ useUserProfile: profileHook }));
vi.mock('../lib/userData', () => ({ addUserAttempt: addUserAttemptMock, addUserErrorLog: addUserErrorLogMock }));
// Os testes da banca conferem a navegação e o conteúdo. A formatação tem testes próprios.
vi.mock('../components/AiText', () => ({
  AiText: ({ text }: { text: string }) => <div>{text}</div>,
}));

// A Famerp tem 80 questões na prova de Conhecimentos Gerais.
const question = (n: number, year = 2025): Question => ({
  id: `famerp_${year}_v1_q${String(n).padStart(2, '0')}`, topicId: `t${n % 3}`, subject: n % 2 ? 'Biologia' : 'Física', chapter: `Capítulo ${n % 3}`,
  prompt: `Enunciado ${n}`, options: [{ id: 'a', text: 'Alfa' }, { id: 'b', text: 'Beta' }], correctOptionId: 'a',
  explanation: `Explicação ${n}`, difficulty: 'medium',
  examSource: { board: 'FAMERP', year, questionNumber: n, version: 'V1' },
});
const exam = (year: number) => Array.from({ length: 80 }, (_, i) => question(i + 1, year)).reverse();
const unifespExam = exam(2025).slice(-25).map((item): Question => ({
  ...item,
  id: item.id.replace('famerp', 'unifesp'),
  subject: item.examSource.questionNumber <= 15 ? 'Português' : 'Inglês',
  examSource: { ...item.examSource, board: 'UNIFESP' },
}));
const ufmsQuestions = [2024, 2025, 2026].flatMap((year) => [
  { ...question(1, year), id: `ufms_${year}_q01`, topicId: 'mat_geometria_espacial', subject: 'Matemática', chapter: 'Sólidos de Revolução', examSource: { board: 'UFMS', year, questionNumber: 1 } },
  { ...question(2, year), id: `ufms_${year}_q02`, topicId: 'qui_modelos_atomicos', subject: 'Química', chapter: 'Evolução dos Modelos Atômicos', examSource: { board: 'UFMS', year, questionNumber: 2 } },
]);

const updateMastery = vi.fn();

beforeEach(() => {
  localStorage.clear();
  authHook.mockReturnValue({ user: { uid: 'aj' } });
  masteryHook.mockReturnValue({ updateMastery });
  profileHook.mockReturnValue({ profile: { targetCourse: 'Medicina' } });
  questionsHook.mockReturnValue({ questions: [...exam(2025), ...exam(2024), ...exam(2023)], loading: false });
  vi.spyOn(window, 'confirm').mockReturnValue(true);
});
afterEach(() => { cleanup(); vi.clearAllMocks(); });

const renderAt = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/provas" element={<Provas />} />
      <Route path="/provas/:slug" element={<ProvaBanca />} />
      <Route path="/provas/:slug/:tab" element={<ProvaBanca />} />
    </Routes>
  </MemoryRouter>,
);

it('lista as bancas com a de estratégia completa primeiro', () => {
  renderAt('/provas');
  const links = screen.getAllByRole('link', { name: /^Abrir / });
  // Unifesp, Fuvest, UFMS e Famerp têm estratégia; entre elas, vem antes a prova mais próxima.
  expect(links.slice(0, 4).map((l) => l.getAttribute('aria-label') ?? l.textContent)).toEqual(
    expect.arrayContaining([expect.stringContaining('Unifesp'), expect.stringContaining('Fuvest'), expect.stringContaining('UFMS'), expect.stringContaining('Famerp')]),
  );
  for (const link of links.slice(0, 4)) expect(within(link).getByText('Estratégia completa')).toBeInTheDocument();
  const famerp = screen.getByRole('link', { name: 'Abrir Famerp' });
  expect(within(famerp).getByText('3 provas para simulado')).toBeInTheDocument();
});

it('a estratégia da Fuvest põe Direito primeiro para quem presta Direito e mostra a regra da redação', () => {
  profileHook.mockReturnValue({ profile: { targetCourse: 'Direito' } });
  renderAt('/provas/fuvest/estrategia');
  const focus = screen.getAllByRole('heading', { name: /: Português, redação e / });
  expect(focus[0]).toHaveTextContent('G-H-M');
  expect(focus[1]).toHaveTextContent('B-F-Q');
  fireEvent.click(screen.getByRole('tab', { name: 'Discursivas e redação' }));
  expect(screen.getByText(/Sem a marcação, a nota é zero/)).toBeInTheDocument();
});

it('a teoria da Fuvest abre nas discursivas do caderno de Direito, por matéria', () => {
  renderAt('/provas/fuvest/teoria');
  for (const s of ['Português', 'Geografia', 'História', 'Matemática']) expect(screen.getByRole('button', { name: s })).toBeInTheDocument();
  expect(screen.getByText('Obra da lista em diálogo com outro texto')).toBeInTheDocument();
});

it('a teoria objetiva da UFMS permanece selecionada durante a carga e abre o capítulo pedido', () => {
  const address = '/provas/ufms/teoria?capitulo=qui_modelos_atomicos%3A%3AEvolu%C3%A7%C3%A3o%20dos%20Modelos%20At%C3%B4micos';
  const page = () => (
    <MemoryRouter initialEntries={[address]}>
      <Routes><Route path="/provas/:slug/:tab" element={<ProvaBanca />} /></Routes>
    </MemoryRouter>
  );
  questionsHook.mockReturnValue({ questions: [], loading: true });
  const { rerender } = render(page());
  expect(screen.getByRole('tab', { name: 'Teoria por matéria', selected: true })).toBeInTheDocument();
  expect(screen.getByText('Carregando as provas…')).toBeInTheDocument();

  questionsHook.mockReturnValue({ questions: ufmsQuestions, loading: false });
  rerender(page());
  expect(screen.getByRole('button', { name: 'Química', pressed: true })).toBeInTheDocument();
  expect(screen.getByText('Evolução dos Modelos Atômicos').closest('details')).toHaveAttribute('open');
  expect(screen.queryByText(/Nas discursivas, cada tema/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Matemática' }));
  expect(screen.getByText('Sólidos de Revolução')).toBeInTheDocument();
});

it.each([
  { ufmsYears: [2024], expectedYears: '2024' },
  { ufmsYears: [2026, 2024], expectedYears: '2024, 2026' },
])('a teoria da UFMS abre um único capítulo complementar quando aparece em $expectedYears', ({ ufmsYears, expectedYears }) => {
  const chapter = 'Introdução à Ecologia';
  const topicId = 'bio_ecologia';
  const supplementalQuestion = { ...question(3, 2024), topicId, subject: 'Biologia', chapter };
  questionsHook.mockReturnValue({ questions: [
    ...ufmsQuestions,
    ...ufmsYears.map(year => ({ ...supplementalQuestion, id: `ufms_${year}_bio`, examSource: { board: 'UFMS', year, questionNumber: 3 } })),
    { ...supplementalQuestion, id: 'famerp_2023_bio', examSource: { board: 'FAMERP', year: 2023, questionNumber: 3 } },
  ], loading: false });
  renderAt(`/provas/ufms/teoria?capitulo=${encodeURIComponent(`${topicId}::${chapter}`)}`);

  expect(screen.getByRole('tab', { name: 'Objetiva: teoria por matéria (3)', selected: true })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Biologia', pressed: true })).toBeInTheDocument();
  const title = screen.getByText(chapter);
  const card = title.closest('details')!;
  expect(card).toHaveAttribute('open');
  expect(title.closest('summary')).toHaveTextContent(`Complementar · ${expectedYears}`);
  expect(title.closest('summary')).not.toHaveTextContent('2023');
  expect(title.closest('summary')).not.toHaveTextContent('★');
  expect(within(card).getByRole('link', { name: 'Treinar com as questões da UFMS' })).toHaveAttribute('href', `/questoes?board=UFMS&topic=${topicId}&chapter=${encodeURIComponent(chapter)}`);
  fireEvent.click(screen.getByRole('button', { name: 'Matemática' }));
  expect(screen.getByText('Sólidos de Revolução').closest('summary')).toHaveTextContent('★★');
});

it('a página da Famerp traz estratégia, matérias, prioridades, simulado e discursivas', () => {
  renderAt('/provas/famerp');
  const tabs = screen.getAllByRole('tab').map((t) => t.textContent);
  expect(tabs).toEqual(['Visão geral', 'Estratégia de prova', 'Como cada matéria cobra', 'Teoria do que mais cai', 'O que mais cai', 'Simulado', 'Discursivas e redação']);
});

it('banca sem conteúdo próprio não ganha aba vazia', () => {
  renderAt('/provas/einstein');
  expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Visão geral']);
});

it('mostra o método e as armadilhas da matéria escolhida', () => {
  renderAt('/provas/famerp/materias');
  fireEvent.click(within(screen.getByRole('group', { name: 'Matéria' })).getByRole('button', { name: 'Química' }));
  expect(screen.getByRole('heading', { name: 'Como a Famerp cobra Química' })).toBeInTheDocument();
  expect(screen.getByText('Multiplicar o E° pelo coeficiente da reação.')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Na discursiva de Química' })).toBeInTheDocument();
});

it('faz o simulado na ordem do caderno, sem gabarito antes da entrega, e registra os erros', async () => {
  const page = renderAt('/provas/famerp/simulado');
  fireEvent.click(screen.getByRole('button', { name: 'Começar simulado' }));
  expect(screen.getByText(/Famerp 2023 · 0\/80 respondidas/)).toBeInTheDocument();
  expect(screen.getByText('Enunciado 1')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('radio', { name: /Alfa/ }));
  expect(screen.queryByText('Explicação 1')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Próxima' }));
  fireEvent.click(screen.getByRole('radio', { name: /Beta/ }));
  fireEvent.click(screen.getByRole('button', { name: /Entregar prova/ }));

  expect(screen.getByRole('heading', { name: 'Famerp 2023: 1 de 80' })).toBeInTheDocument();
  expect(updateMastery).toHaveBeenCalledTimes(1);

  fireEvent.click(screen.getByRole('button', { name: 'Registrar erros e tentativas' }));
  await waitFor(() => expect(screen.getByRole('button', { name: 'Registrado no Caderno de Erros' })).toBeDisabled());
  expect(addUserAttemptMock).toHaveBeenCalledTimes(2);
  expect(addUserErrorLogMock).toHaveBeenCalledTimes(1);
  expect(addUserErrorLogMock.mock.calls[0][1]).toMatchObject({ type: 'unknown', confidence: 'baixa', questionId: 'famerp_2023_v1_q02', examBoard: 'FAMERP', examYear: 2023 });
  expect(screen.getByRole('link', { name: 'Caderno de Erros' })).toHaveAttribute('href', '/erros?banca=Famerp');
  expect(screen.getByRole('link', { name: 'Revisões' })).toHaveAttribute('href', '/revisoes?recurso=fila&destino=%2Ffila%3Fbanca%3DFamerp');
  page.unmount();
  renderAt('/provas/famerp/simulado');
  expect(screen.getByRole('button', { name: 'Registrado no Caderno de Erros' })).toBeDisabled();
});

it('retoma a prova em andamento depois de recarregar', () => {
  const first = renderAt('/provas/famerp/simulado');
  fireEvent.click(screen.getByRole('button', { name: 'Começar simulado' }));
  fireEvent.click(screen.getByRole('radio', { name: /Alfa/ }));
  first.unmount();
  renderAt('/provas/famerp/simulado');
  expect(screen.getByText(/1\/80 respondidas/)).toBeInTheDocument();
});

it('pratica as objetivas da Unifesp por matéria e restaura o mesmo bloco após recarregar', () => {
  questionsHook.mockReturnValue({ questions: unifespExam, loading: false });
  const page = renderAt('/provas/unifesp/simulado');
  expect(screen.getByText(/25 questões oficiais de Português e Inglês/)).toBeInTheDocument();
  expect(screen.queryByRole('option', { name: 'Prova completa' })).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Matéria do bloco'), { target: { value: 'Inglês' } });
  fireEvent.change(screen.getByLabelText('Questões no bloco'), { target: { value: '5' } });
  fireEvent.click(screen.getByRole('button', { name: 'Começar bloco' }));
  expect(screen.getByText(/0\/5 respondidas/)).toBeInTheDocument();
  expect(screen.getByText('Enunciado 16')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('radio', { name: /Alfa/ }));
  page.unmount();
  renderAt('/provas/unifesp/simulado');
  expect(screen.getByText(/1\/5 respondidas/)).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /Alfa/, checked: true })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Entregar bloco' }));
  expect(screen.getByRole('heading', { name: 'Unifesp 2025 · Bloco cronometrado: 1 de 5' })).toBeInTheDocument();
  expect(screen.getByRole('rowheader', { name: 'Inglês' })).toBeInTheDocument();
  expect(screen.queryByRole('rowheader', { name: 'Português' })).not.toBeInTheDocument();
  const blank = screen.getByText(/Questão 17 · Inglês .* em branco/).closest('details')!;
  fireEvent.click(within(blank).getByText(/Questão 17 · Inglês .* em branco/));
  expect(within(blank).getByRole('link', { name: 'Refazer questão 17' })).toHaveAttribute('href', '/questoes?questao=unifesp_2025_v1_q17');
});

it('mantém o resultado da Unifesp ao retomar um simulado da Famerp salvo na antiga chave comum', () => {
  questionsHook.mockReturnValue({ questions: [...unifespExam, ...exam(2024)], loading: false });
  const previous = {
    board: 'FAMERP', year: 2024, version: 'V1', minutes: 240, startedAt: new Date().toISOString(), answers: { famerp_2024_v1_q01: 'a' },
  };
  localStorage.setItem('crivo-simulado-v1:aj', JSON.stringify(previous));

  const unifesp = renderAt('/provas/unifesp/simulado');
  fireEvent.click(screen.getByRole('button', { name: 'Começar bloco' }));
  fireEvent.click(screen.getByRole('button', { name: 'Entregar bloco' }));
  expect(screen.getByRole('heading', { name: 'Unifesp 2025 · Bloco cronometrado: 0 de 25' })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('crivo-simulado-v1:aj')!)).toEqual(previous);
  unifesp.unmount();

  const famerp = renderAt('/provas/famerp/simulado');
  expect(screen.getByText(/Famerp 2024 · 1\/80 respondidas/)).toBeInTheDocument();
  expect(localStorage.getItem('crivo-simulado-v1:aj')).toBeNull();
  expect(JSON.parse(localStorage.getItem('crivo-simulado-v1:aj:FAMERP')!)).toEqual(previous);
  famerp.unmount();

  renderAt('/provas/unifesp/simulado');
  expect(screen.getByRole('heading', { name: 'Unifesp 2025 · Bloco cronometrado: 0 de 25' })).toBeInTheDocument();
});

it('prioridades só com capítulos que se repetem entre os anos', () => {
  renderAt('/provas/famerp/prioridades');
  expect(screen.getByRole('heading', { name: 'O que mais se repete' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'Treinar' }).length).toBe(3);
});

it('endereço de banca inexistente volta para a lista', () => {
  renderAt('/provas/nao-existe');
  expect(screen.getByRole('heading', { name: 'Provas e bancas' })).toBeInTheDocument();
});

it('recupera a prova em andamento salva pela antiga tela da Famerp', () => {
  localStorage.setItem('crivo-famerp-simulado-v1:aj', JSON.stringify({
    year: 2024, minutes: 240, startedAt: new Date().toISOString(), answers: { famerp_2024_v1_q01: 'a' },
  }));
  renderAt('/provas/famerp/simulado');
  expect(screen.getByText(/Famerp 2024 · 1\/80 respondidas/)).toBeInTheDocument();
  expect(localStorage.getItem('crivo-famerp-simulado-v1:aj')).toBeNull();
  expect(JSON.parse(localStorage.getItem('crivo-simulado-v1:aj:FAMERP')!)).toMatchObject({ board: 'FAMERP', version: 'V1', year: 2024 });
});

it('abre a teoria do capítulo pedido, com a resolução escondida até ela tentar', () => {
  const pct = (year: number): Question => ({ ...question(41, year), id: `famerp_${year}_pct`, topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática', chapter: 'Porcentagem', examSource: { board: 'FAMERP', year, questionNumber: 41, version: 'V1' } });
  questionsHook.mockReturnValue({ questions: [...exam(2025), ...exam(2024), ...exam(2023), pct(2025), pct(2024), pct(2023)], loading: false });

  renderAt('/provas/famerp/prioridades');
  const link = screen.getByRole('link', { name: 'Teoria' });
  expect(link).toHaveAttribute('href', '/provas/famerp/teoria?capitulo=mat_aritmetica_proporcionalidade%3A%3APorcentagem');
  cleanup();

  renderAt('/provas/famerp/teoria?capitulo=mat_aritmetica_proporcionalidade%3A%3APorcentagem');
  expect(screen.getByRole('button', { name: 'Matemática' })).toHaveAttribute('aria-pressed', 'true');
  const card = screen.getByText('Porcentagem').closest('details')!;
  expect(card).toHaveAttribute('open');
  expect(within(card).getByText(/Como cai na Famerp/)).toBeInTheDocument();
  const solution = within(card).getAllByText('Tente antes; depois veja a resolução')[0].closest('details')!;
  expect(solution).not.toHaveAttribute('open');
});

it('a teoria das discursivas abre na matéria pedida e esconde a resposta-modelo até ela escrever', async () => {
  renderAt('/provas/famerp/teoria?parte=discursivas&materia=Qu%C3%ADmica');
  expect(screen.getByRole('button', { name: 'Química' })).toHaveAttribute('aria-pressed', 'true');
  const card = screen.getByText('Pilhas, baterias, eletrólise e corrosão').closest('details')!;
  fireEvent.click(within(card).getByText('Pilhas, baterias, eletrólise e corrosão'));
  expect(await within(card).findByText('O mecanismo')).toBeInTheDocument();
  expect(within(card).getByText('Treino discursivo')).toBeInTheDocument();
  const model = within(card).getByText(/Escreva sua resposta/).closest('details')!;
  expect(model).not.toHaveAttribute('open');
});

it('a aba Redação abre os modelos dos temas reais, sem a fileira de matérias', () => {
  renderAt('/provas/famerp/teoria?parte=redacao');
  expect(screen.getByRole('tab', { name: /Redação/ })).toHaveAttribute('aria-selected', 'true');
  expect(screen.queryByRole('group', { name: 'Matéria' })).not.toBeInTheDocument();
  const card = screen.getByText(/Racismo ambiental no Brasil/).closest('details')!;
  expect(within(card).getByText('Desenvolvimento 2')).toBeInTheDocument();
  expect(screen.getByText(/zera a redação idêntica ou muito semelhante/)).toBeInTheDocument();
});

it('usa a estrutura de redações-modelo da Famerp com os critérios da UFMS', () => {
  questionsHook.mockReturnValue({ questions: ufmsQuestions, loading: false });
  renderAt('/provas/ufms/teoria?parte=redacao');
  expect(screen.getByRole('tab', { name: /Objetiva: teoria por matéria/ })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Redação (5 temas reais)' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByText(/15 a 30 linhas/)).toBeInTheDocument();
  expect(screen.getByText(/organização e progressão/)).toBeInTheDocument();
  expect(screen.queryByText(/grade da Vunesp/)).not.toBeInTheDocument();
  expect(screen.queryByRole('tab', { name: /Discursivas da 2ª fase/ })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ver os critérios de redação da UFMS' })).toHaveAttribute('href', '/provas/ufms/segunda-fase');
  const theme = screen.getByText('Os impactos da conectividade na convivência social');
  fireEvent.click(theme);
  const card = theme.closest('details')!;
  expect(card).toHaveAttribute('open');
  expect(within(card).getByText('Desenvolvimento 2')).toBeInTheDocument();
  expect(within(card).getByRole('button', { name: 'Leitura Crivo' })).toBeEnabled();
});

it('abre o tema discursivo na Leitura Crivo com as seções e sem entregar a resposta-modelo', async () => {
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function (this: HTMLDialogElement) { this.setAttribute('open', ''); } });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', { configurable: true, value: function (this: HTMLDialogElement) { this.removeAttribute('open'); } });
  renderAt('/provas/famerp/teoria?parte=discursivas&materia=Qu%C3%ADmica');
  const theme = screen.getByText('Pilhas, baterias, eletrólise e corrosão');
  const card = theme.closest('details')!;
  fireEvent.click(theme);
  expect(card).toHaveAttribute('open');
  fireEvent.click(within(card).getByRole('button', { name: 'Leitura Crivo' }));
  const reader = await screen.findByRole('dialog', { name: /Pilhas, baterias, eletrólise e corrosão/ }, { timeout: 8000 });
  expect(reader.querySelector('nav[aria-label="Seções da leitura"]')).toHaveTextContent('O mecanismo');
  const answers = reader.querySelectorAll('[data-review-answer-key]');
  expect(answers.length).toBeGreaterThan(0);
  for (const answer of answers) expect(answer).not.toHaveAttribute('open');
  expect(reader.textContent).not.toMatch(/Treinar com as discursivas reais/);
});

it('cada redação-modelo tem a própria Leitura Crivo', () => {
  renderAt('/provas/famerp/teoria?parte=redacao');
  const card = screen.getByText(/Racismo ambiental no Brasil/).closest('details')!;
  expect(within(card).getByRole('button', { name: 'Leitura Crivo' })).toBeEnabled();
});

it('mostra todas as abas desde a entrada, sem esperar o banco de questões carregar', () => {
  questionsHook.mockReturnValue({ questions: [], loading: true });
  renderAt('/provas/famerp');
  for (const name of ['O que mais cai', 'Simulado', 'Discursivas e redação']) expect(screen.getByRole('tab', { name })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Simulado' }));
  expect(screen.getByText('Carregando as provas…')).toBeInTheDocument();
});

it('mostra os tipos de cobrança do capítulo com as questões reais citadas', async () => {
  const pct = (year: number): Question => ({ ...question(41, year), id: `famerp_${year}_pct`, topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática', chapter: 'Porcentagem', examSource: { board: 'FAMERP', year, questionNumber: 41, version: 'V1' } });
  questionsHook.mockReturnValue({ questions: [...exam(2025), ...exam(2024), ...exam(2023), pct(2025), pct(2024), pct(2023)], loading: false });
  renderAt('/provas/famerp/teoria?capitulo=mat_aritmetica_proporcionalidade%3A%3APorcentagem');
  const card = screen.getByText('Porcentagem').closest('details')!;
  expect(within(card).getByText('Como a Famerp cobra, tipo por tipo')).toBeInTheDocument();
  expect(within(card).getAllByText('Lucro sobre o custo').length).toBeGreaterThan(0);
  expect(within(card).getByText('2023 q71')).toBeInTheDocument();
});

it('com Direito no perfil, bancas só de Medicina ficam recolhidas e a UFMS segue em destaque', () => {
  profileHook.mockReturnValue({ profile: { targetCourse: 'Direito' } });
  renderAt('/provas');
  const others = screen.getByText(/Bancas sem Direito/).closest('details')!;
  expect(within(others).getByRole('link', { name: 'Abrir Famerp' })).toBeTruthy();
  expect(within(others).getByRole('link', { name: 'Abrir Unicamp' })).toBeTruthy();
  expect(within(others).queryByRole('link', { name: 'Abrir UFMS' })).toBeNull();
  expect(within(others).queryByRole('link', { name: 'Abrir Fuvest' })).toBeNull();
  expect(screen.getByRole('link', { name: 'Abrir UFMS' })).toBeTruthy();
});

it('a UFMS abre na conta do curso do perfil e deixa comparar com o outro', () => {
  profileHook.mockReturnValue({ profile: { targetCourse: 'Direito' } });
  renderAt('/provas/ufms');
  expect(screen.getByRole('heading', { name: 'Como sai a sua nota em Direito' })).toBeTruthy();
  const natureza = screen.getByLabelText('Ciências da Natureza');
  fireEvent.change(natureza, { target: { value: '800' } });
  // Direito: 8·500 + 1·800 = 4800, sobre 9.
  expect(screen.getByText('533,3')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Medicina' }));
  // Medicina: 7·500 + 3·800 = 5900, sobre 10.
  expect(screen.getByText('590,0')).toBeTruthy();
});

it('a estratégia da UFMS põe o curso do perfil primeiro e não promete discursivas', () => {
  profileHook.mockReturnValue({ profile: { targetCourse: 'Direito' } });
  renderAt('/provas/ufms/estrategia');
  const focus = screen.getAllByRole('heading', { name: /: pesos RED/ });
  expect(focus[0]).toHaveTextContent('Direito');
  expect(focus[1]).toHaveTextContent('Medicina');
  expect(screen.getByText('Curso do seu perfil')).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Redação' })).toBeInTheDocument();
  expect(screen.queryByRole('tab', { name: 'Discursivas e redação' })).toBeNull();
  fireEvent.click(screen.getByRole('tab', { name: 'Redação' }));
  expect(screen.queryByRole('heading', { name: 'Como a discursiva é corrigida' })).toBeNull();
  expect(screen.getByText(/cinco tópicos de 0 a 200/)).toBeInTheDocument();
});
