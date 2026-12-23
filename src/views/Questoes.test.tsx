import { Link, MemoryRouter } from 'react-router-dom';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Question } from '../types';
import Questoes from './Questoes';

const authHook = vi.hoisted(() => vi.fn());
const masteryHook = vi.hoisted(() => vi.fn());
const questionsHook = vi.hoisted(() => vi.fn());
const addUserAttemptMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
const addUserErrorLogMock = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
const requestAiTextMock = vi.hoisted(() => vi.fn());
const requestAiTextStreamMock = vi.hoisted(() => vi.fn());

vi.mock('../context/AuthContext', () => ({ useAuth: authHook }));
vi.mock('../hooks/useUserMastery', () => ({ useUserMastery: masteryHook }));
vi.mock('../hooks/useQuestions', () => ({ useQuestions: questionsHook }));
vi.mock('../lib/userData', () => ({
  addUserAttempt: addUserAttemptMock,
  addUserErrorLog: addUserErrorLogMock,
}));
vi.mock('../lib/aiClient', () => ({ requestAiText: requestAiTextMock, requestAiTextStream: requestAiTextStreamMock }));

const QUESTION: Question = {
  id: 'q1',
  subject: 'Biologia',
  topicId: 'topic-1',
  prompt: 'Onde ocorre a glicólise?',
  options: [
    { id: 'a', text: 'Citoplasma' },
    { id: 'b', text: 'Mitocôndria' },
  ],
  correctOptionId: 'a',
  explanation: 'A glicólise ocorre no citoplasma.',
  difficulty: 'easy',
};

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  authHook.mockReturnValue({ user: { uid: 'user-1' } });
  masteryHook.mockReturnValue({ mastery: [], updateMastery: vi.fn(), isPersisted: true, syncError: null });
  questionsHook.mockReturnValue({ questions: [QUESTION], syncError: null });
  requestAiTextMock.mockResolvedValue({
    text: JSON.stringify({
      type: 'concept_confusion',
      breakPoint: 'Confundiu organela com compartimento.',
      evidence: 'Marcou mitocôndria.',
      confidence: 'media',
      intervention: { type: 'revisao_dirigida', description: 'Revisar respiração celular.' },
    }),
  });
});

async function startIfReady(user: ReturnType<typeof userEvent.setup>) {
  const start=screen.queryByRole('button',{name:'Iniciar questão'});
  if(start)await user.click(start);
}

describe('Questoes — banca, ano e fontes oficiais', () => {
  it('refaz a questão selecionada pelo Caderno com cronômetro e registra a origem oficial', async () => {
    questionsHook.mockReturnValue({ questions: [
      QUESTION,
      { ...QUESTION, id: 'famerp-2025', prompt: 'Questão original', examSource: { board: 'Famerp', year: 2025 } },
    ], syncError: null });
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={['/questoes?questao=famerp-2025&timer=1']}><Questoes /></MemoryRouter>);
    expect(screen.getByText('Questão original')).toBeInTheDocument();
    expect(screen.queryByText(QUESTION.prompt)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Iniciar questão' }));
    await user.click(screen.getByRole('button', { name: /Mitocôndria/ }));
    await user.click(await screen.findByRole('button', { name: /Adicionar ao Caderno de Erros/i }));
    expect(addUserErrorLogMock).toHaveBeenCalledWith('user-1', expect.objectContaining({
      questionId: 'famerp-2025', examBoard: 'FAMERP', examYear: 2025,
    }));
    expect(await screen.findByRole('link', { name: 'Abrir este registro' })).toHaveAttribute('href', expect.stringContaining('banca=FAMERP'));
  });

  it('preserva a anulada para consulta sem registrar tentativa ou atualizar domínio', async()=>{
    questionsHook.mockReturnValue({questions:[{...QUESTION,status:'annulled',correctOptionId:''}],syncError:null});
    const user=userEvent.setup();render(<Questoes/>);
    expect(screen.getByText(/Questão anulada no gabarito definitivo/)).toBeInTheDocument();
    expect(screen.getByRole('button',{name:/Citoplasma/})).toBeDisabled();
    await startIfReady(user);
    await user.click(screen.getByRole('button',{name:/Citoplasma/}));
    expect(addUserAttemptMock).not.toHaveBeenCalled();
    expect(masteryHook.mock.results[0].value.updateMastery).not.toHaveBeenCalled();
  });

  it('roteia comentário de questão com texto conferido e figuras pelo ID e alternativa',async()=>{
    questionsHook.mockReturnValue({questions:[{...QUESTION,statementComplete:true,originalPages:[{page:2,url:'/fonte-conferida.webp'}]}],syncError:null});
    requestAiTextStreamMock.mockImplementation(async(_endpoint,_payload,onDelta)=>{onDelta('Comentário fundamentado');return {text:'Comentário fundamentado'};});
    const user=userEvent.setup();render(<Questoes/>);
    await startIfReady(user);
    await user.click(screen.getByRole('button',{name:/Citoplasma/}));
    await user.click(screen.getByRole('button',{name:'Resolução por etapas'}));
    await waitFor(()=>expect(requestAiTextStreamMock).toHaveBeenCalledWith('question-explanation',expect.objectContaining({questionId:'q1',selectedOptionId:'a'}),expect.any(Function)));
    expect(await screen.findByText('Comentário fundamentado')).toBeInTheDocument();
  });

  it('descarta o comentário atrasado quando a estudante muda de questão',async()=>{
    questionsHook.mockReturnValue({questions:[QUESTION,{...QUESTION,id:'q2',prompt:'Qual é a próxima questão?'}],syncError:null});
    let emit!:(text:string)=>void;let finish!:(result:{text:string})=>void;
    requestAiTextStreamMock.mockImplementation((_endpoint,_payload,onDelta)=>{emit=onDelta;return new Promise(resolve=>{finish=resolve;});});
    const user=userEvent.setup();render(<Questoes/>);
    await startIfReady(user);
    await user.click(screen.getByRole('button',{name:/Citoplasma/}));
    await user.click(screen.getByRole('button',{name:'Resolução por etapas'}));
    await user.click(screen.getByRole('button',{name:'Próxima questão'}));
    expect(screen.getByText('Qual é a próxima questão?')).toBeInTheDocument();
    emit('Comentário da questão anterior');finish({text:'Comentário da questão anterior'});
    await waitFor(()=>expect(screen.queryByText('Comentário da questão anterior')).not.toBeInTheDocument());
  });

  it('descarta a resolução da tentativa anterior mesmo quando o pool tem um único ID',async()=>{
    let emit!:(text:string)=>void;let finish!:(result:{text:string})=>void;
    requestAiTextStreamMock.mockImplementation((_endpoint,_payload,onDelta)=>{emit=onDelta;return new Promise(resolve=>{finish=resolve;});});
    const user=userEvent.setup();render(<Questoes/>);
    await startIfReady(user);
    await user.click(screen.getByRole('button',{name:/Citoplasma/}));
    await user.click(screen.getByRole('button',{name:'Resolução por etapas'}));
    await user.click(screen.getByRole('button',{name:'Reiniciar treino'}));
    await startIfReady(user);
    await user.click(screen.getByRole('button',{name:/Mitocôndria/}));
    emit('Comentário da tentativa A');finish({text:'Comentário da tentativa A'});
    await waitFor(()=>expect(screen.queryByText('Comentário da tentativa A')).not.toBeInTheDocument());
  });
  it('acerto no chute declarado antes conta como chute e pode ir ao Caderno', async () => {
    const updateMastery = vi.fn();
    masteryHook.mockReturnValue({ mastery: [], updateMastery, isPersisted: true, syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);
    await startIfReady(user);
    await user.click(screen.getByRole('checkbox', { name: /Vou chutar esta/ }));
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));
    expect(screen.getByRole('checkbox', { name: /Vou chutar esta/ })).toBeDisabled();
    expect(addUserAttemptMock).toHaveBeenCalledWith('user-1', expect.objectContaining({ correct: true, guessed: true }));
    const [updater] = updateMastery.mock.calls[0];
    const [updated] = updater([]);
    expect(updated.level).toBeLessThan(50);
    expect(screen.getByText(/Acerto no chute não conta como domínio/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Descobrir o motivo/ })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Adicionar ao Caderno de Erros' }));
    expect(addUserErrorLogMock).toHaveBeenCalledWith('user-1', expect.objectContaining({ type: 'unknown', confidence: 'baixa', notes: expect.stringContaining('Acerto no chute') }));
    expect(requestAiTextMock).not.toHaveBeenCalled();
  });

  it('simulado: sem gabarito durante a prova, relatório por tópico e chute fora do acerto firme', async () => {
    localStorage.clear();
    const updateMastery = vi.fn();
    masteryHook.mockReturnValue({ mastery: [], updateMastery, isPersisted: true, syncError: null });
    questionsHook.mockReturnValue({ questions: [QUESTION, { ...QUESTION, id: 'q2', prompt: 'Segunda questão' }], syncError: null });
    const user = userEvent.setup();
    render(<MemoryRouter><Questoes /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Montar simulado com estes filtros' }));
    expect(screen.getByText(/questão 1 de 2/)).toBeInTheDocument();
    await user.click(screen.getByRole('checkbox', { name: 'Estou chutando esta' }));
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));
    expect(screen.queryByText(/Gabarito/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próxima' }));
    await user.click(screen.getByRole('button', { name: /Mitocôndria/ }));
    await user.click(screen.getByRole('button', { name: 'Entregar simulado' }));
    expect(screen.getByText(/0 de 2 com acerto firme · 1 no chute · 1 erro/)).toBeInTheDocument();
    expect(updateMastery).toHaveBeenCalledTimes(2);
    expect(addUserAttemptMock).toHaveBeenCalledWith('user-1', expect.objectContaining({ questionId: expect.any(String), correct: true, guessed: true }));
    await user.click(screen.getByRole('button', { name: /Guardar 2 questões no Caderno/ }));
    expect(addUserErrorLogMock).toHaveBeenCalledTimes(2);
    expect(addUserErrorLogMock).toHaveBeenCalledWith('user-1', expect.objectContaining({ type: 'unknown', confidence: 'baixa' }), { onlyIfMissing: true });
    expect(requestAiTextMock).not.toHaveBeenCalled();
    await user.click(screen.getAllByRole('link', { name: /topic-1|Fisiologia|.+/ }).find(l => l.getAttribute('href')?.startsWith('/questoes?topic='))!);
    expect(screen.queryByText('Resultado do simulado')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Voltar ao resultado do simulado' }));
    expect(screen.getByText('Resultado do simulado')).toBeInTheDocument();
  });

  it('filtra por dificuldade e ordena do fácil ao difícil', async () => {
    questionsHook.mockReturnValue({ questions: [
      { ...QUESTION, id: 'dificil', prompt: 'Questão difícil', difficulty: 'hard' },
      { ...QUESTION, id: 'facil', prompt: 'Questão fácil', difficulty: 'easy' },
    ], syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);
    await startIfReady(user);
    expect(screen.getByText('Questão difícil')).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Ordem' }), 'progressiva');
    expect(screen.getByText('Questão fácil')).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Dificuldade' }), 'hard');
    expect(screen.getByText('Questão difícil')).toBeInTheDocument();
    expect(screen.queryByText('Questão fácil')).not.toBeInTheDocument();
  });

  it('busca no enunciado sem acentos, preserva os filtros e limpa a resposta anterior', async () => {
    questionsHook.mockReturnValue({ questions: [
      { ...QUESTION, id: 'unicamp', examSource: { board: 'UNICAMP', year: 2026 } },
      { ...QUESTION, id: 'fuvest', prompt: 'Onde ocorre a fotossíntese?', examSource: { board: 'FUVEST', year: 2026 } },
    ], syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);
    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));
    await user.type(screen.getByRole('searchbox', { name: 'Buscar questões' }), 'fotossintese');
    expect(screen.getByText('Onde ocorre a fotossíntese?')).toBeInTheDocument();
    expect(screen.queryByText(QUESTION.explanation)).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('1 questão encontrada');
    await user.click(screen.getByRole('checkbox', { name: 'UNICAMP' }));
    expect(screen.getByText('Nenhuma questão encontrada para este filtro.')).toBeInTheDocument();
    expect(screen.queryByText(/O banco carregado não tem nenhuma questão de prova real/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Limpar busca' }));
    expect(screen.getByText(QUESTION.prompt)).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'UNICAMP' })).toBeChecked();
  });

  it('combina banca/ano e recalcula tópicos, contagens e resposta ao trocar a prova', async () => {
    questionsHook.mockReturnValue({ questions: [
      { ...QUESTION, id: 'comvest25', topicId: 'bio_estrutura_fisio_celular', chapter: 'Membranas Celulares', prompt: 'Prova de 2025', examSource: { board: 'COMVEST', year: 2025 } },
      { ...QUESTION, id: 'unicamp26', topicId: 'bio_genetica', chapter: 'Introdução à Genética', prompt: 'Prova de 2026', examSource: { board: 'UNICAMP', year: 2026 } },
      { ...QUESTION, id: 'fuvest26', topicId: 'bio_estrutura_fisio_celular', chapter: 'Núcleo Celular', prompt: 'Outra banca', examSource: { board: 'FUVEST', year: 2026 } },
    ], syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);
    await user.click(screen.getByRole('checkbox', { name: 'UNICAMP' }));
    expect(screen.getByText(/Questão 1 de 2/)).toBeInTheDocument();
    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));
    expect(screen.getByText(QUESTION.explanation)).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Ano da prova'), '2026');
    expect(screen.getByText('Prova de 2026')).toBeInTheDocument();
    expect(screen.queryByText(QUESTION.explanation)).not.toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Tópicos' })).toHaveTextContent('Genética (1)');
    expect(screen.getByRole('link', { name: /Caderno Unicamp 2026/ })).toHaveAttribute('href', '/real-exams/unicamp-2026.pdf');
    expect(screen.getByRole('button', { name: /Só Questões Reais \(1\)/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Só Questões Reais/ }));
    // Desligar "só reais" mantém a banca e limpa só o ano: a banca sem o
    // recorte de prova real passa a incluir as autorais no estilo dela.
    expect(screen.getByRole('checkbox', { name: 'UNICAMP' })).toBeChecked();
    expect(screen.getByLabelText('Ano da prova')).toHaveValue('all');
    expect(screen.queryByRole('link', { name: /Caderno Unicamp 2026/ })).not.toBeInTheDocument();
    expect(screen.getByText(/Questão 1 de 2/)).toBeInTheDocument();
  });

  it('inclui a autoral no estilo da banca só quando "só reais" está desligado', async () => {
    questionsHook.mockReturnValue({ questions: [
      { ...QUESTION, id: 'fuvest26', prompt: 'Prova real', examSource: { board: 'FUVEST', year: 2026 } },
      { ...QUESTION, id: 'crivo_fuvest_f1_l9_01', prompt: 'Questão autoral', styleOf: 'FUVEST' },
      { ...QUESTION, id: 'q_sem_banca', prompt: 'Questão de apostila' },
    ], syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);
    await user.click(screen.getByRole('checkbox', { name: 'FUVEST' }));
    expect(screen.getByText(/Questão 1 de 2/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Só Questões Reais/ }));
    expect(screen.getByText(/Questão 1 de 1/)).toBeInTheDocument();
    expect(screen.getByText('Prova real')).toBeInTheDocument();
  });

  it('mostra só o texto quando a questão não depende da página original', () => {
    questionsHook.mockReturnValue({ questions: [{ ...QUESTION,
      originalPages: [{ page: 5, url: '/question-media/oficiais/unicamp-2026-qx/p05.webp' }],
    }], syncError: null });
    render(<Questoes />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('mostra as figuras recortadas da questão, sem link para a página', () => {
    questionsHook.mockReturnValue({ questions: [{ ...QUESTION,
      originalPages: [{ page: 5, url: '/question-media/oficiais/unicamp-2026-qx/p05.webp' }],
      figures: [{ url: '/question-media/figuras/x-1.webp' }],
    }], syncError: null });
    render(<Questoes />);
    const figura = screen.getByRole('img', { name: 'Figura 1 da questão' });
    expect(figura).toHaveAttribute('src', '/question-media/figuras/x-1.webp');
    expect(figura.closest('a')).toBeNull();
  });

  it('preserva a página e mostra links separados para prova e gabarito após responder', async () => {
    questionsHook.mockReturnValue({ questions: [{ ...QUESTION, prompt: `${QUESTION.prompt} Observe a figura.`,
      originalPages: [{ page: 5, url: '/question-media/oficiais/unicamp-2026-qx/p05.webp' }],
      examSource: { board: 'UNICAMP', year: 2026, phase: '1ª fase', questionNumber: 9,
        sourceUrl: 'https://www.comvest.unicamp.br/prova.pdf', answerKeyUrl: 'https://www.comvest.unicamp.br/gabarito.pdf' },
    }], syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));
    expect(screen.getByRole('link', { name: 'Conferir prova original' })).toHaveAttribute('href', 'https://www.comvest.unicamp.br/prova.pdf');
    expect(screen.getByRole('link', { name: 'Conferir gabarito oficial' })).toHaveAttribute('href', 'https://www.comvest.unicamp.br/gabarito.pdf');
    expect(requestAiTextMock).not.toHaveBeenCalled();
  });
});

describe('Questoes — estados de persistência (regressão da migração instrumental)', () => {
  it('mostra o aviso de modo demonstração para quem navega sem conta', () => {
    authHook.mockReturnValue({ user: null });
    masteryHook.mockReturnValue({ mastery: [], updateMastery: vi.fn(), isPersisted: false, syncError: null });
    render(<Questoes />);
    expect(screen.getByText(/Modo demonstração/i)).toBeInTheDocument();
  });

  it('mostra o erro de sincronização do banco de questões', () => {
    questionsHook.mockReturnValue({ questions: [QUESTION], syncError: 'Falha ao sincronizar questões.' });
    render(<Questoes />);
    expect(screen.getByText('Falha ao sincronizar questões.')).toBeInTheDocument();
  });
});

describe('Questoes — diagnóstico de erro salvo no Caderno', () => {
  it('grava o ErrorLog como fato confirmado e intervenção pendente ao salvar', async () => {
    const user = userEvent.setup();
    render(<Questoes />);

    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Mitocôndria/ }));

    const saveButton = await screen.findByRole('button', { name: /Adicionar ao Caderno de Erros/i });
    await user.click(saveButton);

    await waitFor(() => expect(addUserErrorLogMock).toHaveBeenCalled());
    const [, log] = addUserErrorLogMock.mock.calls[0];
    expect(log).toMatchObject({
      questionId: 'q1',
      topicId: 'topic-1',
      type: 'concept_confusion',
      confidence: 'confirmado',
      interventionStatus: 'pendente',
    });
  });

  it('permite registrar o erro mesmo quando o diagnóstico da IA falha', async () => {
    // Regressão: o guard exigia um diagnóstico para salvar, então uma falha de
    // rede tornava o erro impossível de registrar — justamente quando
    // registrar importa.
    requestAiTextMock.mockRejectedValue(new Error('sem rede'));
    const user = userEvent.setup();
    render(<Questoes />);

    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Mitocôndria/ }));

    expect(await screen.findByText(/Não consegui diagnosticar agora/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Adicionar ao Caderno de Erros/i }));

    await waitFor(() => expect(addUserErrorLogMock).toHaveBeenCalled());
    const [, log] = addUserErrorLogMock.mock.calls[0];
    // Sem diagnóstico e sem escolha dela, o erro entra como 'unknown' com
    // confiança baixa. Antes entrava como 'conceptual' e 'confirmado', o que
    // fabricava uma categoria que ninguém tinha afirmado.
    expect(log).toMatchObject({ questionId: 'q1', type: 'unknown', confidence: 'baixa' });
    // Sem hipótese da IA, o registro não inventa uma.
    expect(log.aiHypothesis).toBeUndefined();
    expect(log.notes).toMatch(/motivo ainda não identificado/);
  });

  it('pede o diagnóstico com o relato dela quando ela não sabe por que errou', async () => {
    requestAiTextMock.mockRejectedValueOnce(new Error('sem rede'));
    const user = userEvent.setup();
    render(<Questoes />);

    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Mitocôndria/ }));
    expect(await screen.findByText(/Não consegui diagnosticar agora/i)).toBeInTheDocument();

    // O campo de relato só existe porque a alternativa marcada, sozinha, não
    // distingue um erro de conta de um conceito trocado.
    const relato = await screen.findByLabelText(/o que passou pela sua cabeça/i);
    await user.type(relato, 'confundi a organela com o cloroplasto');

    requestAiTextMock.mockResolvedValueOnce({
      text: JSON.stringify({
        type: 'concept_confusion',
        breakPoint: 'trocou a organela da respiração pela da fotossíntese',
        evidence: 'o relato nomeia o cloroplasto',
        confidence: 'media',
        intervention: { type: 'comparacao_conceitos', description: 'compare as duas organelas lado a lado' },
      }),
    });
    await user.click(screen.getByRole('button', { name: /Diagnosticar de novo/i }));

    await waitFor(() => {
      const [, payload] = requestAiTextMock.mock.calls[requestAiTextMock.mock.calls.length - 1];
      expect(payload).toMatchObject({ studentAccount: 'confundi a organela com o cloroplasto' });
    });
    expect(await screen.findByText(/trocou a organela da respiração/i)).toBeInTheDocument();
  });

  it('usa o tipo escolhido pela estudante, não o sugerido pela IA', async () => {
    const user = userEvent.setup();
    render(<Questoes />);

    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Mitocôndria/ }));
    const select = await screen.findByLabelText(/Tipo do erro/i);
    await user.selectOptions(select, 'attention');
    await user.click(screen.getByRole('button', { name: /Adicionar ao Caderno de Erros/i }));

    await waitFor(() => expect(addUserErrorLogMock).toHaveBeenCalled());
    const [, log] = addUserErrorLogMock.mock.calls[0];
    expect(log.type).toBe('attention');
    // Trocou o tipo: a hipótese descartada da IA não vai junto.
    expect(log.aiHypothesis).toBeUndefined();
  });

  it('não mostra o bloco de erro quando a resposta está correta', async () => {
    const user = userEvent.setup();
    render(<Questoes />);

    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));

    expect(screen.queryByRole('button', { name: /Adicionar ao Caderno de Erros/i })).not.toBeInTheDocument();
  });
});

describe('Questoes — navegação por tópico e subtópico', () => {
  // Usa tópicos reais do currículo: a árvore só reconhece topicIds cadastrados
  // em mockTopics, então ids inventados cairiam todos em "Fora do currículo".
  const bioCell = 'bio_estrutura_fisio_celular';

  function question(patch: Partial<Question>): Question {
    return { ...QUESTION, ...patch };
  }

  const bank: Question[] = [
    question({ id: 'a', topicId: bioCell, chapter: 'Membranas Celulares', prompt: 'Sobre membranas?' }),
    question({ id: 'b', topicId: bioCell, chapter: 'Membranas Celulares', prompt: 'Outra de membranas?' }),
    question({ id: 'c', topicId: bioCell, chapter: 'Núcleo Celular', prompt: 'Sobre o núcleo?' }),
    question({
      id: 'd',
      topicId: 'bio_metabolismo_energetico',
      chapter: 'Respiração Celular',
      prompt: 'Sobre respiração?',
    }),
  ];

  beforeEach(() => {
    questionsHook.mockReturnValue({ questions: bank, syncError: null });
  });

  const seletorTopico = () => screen.getByRole('group', { name: 'Tópicos' });
  const escolherTopico = async (user: ReturnType<typeof userEvent.setup>, prefixo: string) => {
    await user.click(within(seletorTopico()).getByRole('checkbox', { name: new RegExp(`^${prefixo}`) }));
  };
  const seletorSubtopico = () => screen.getByLabelText(/^Subtópico$/) as HTMLSelectElement;

  it('lista os tópicos presentes no banco com a contagem de questões', () => {
    render(<Questoes />);
    const rotulos = [...seletorTopico().querySelectorAll('label')].map((o) => o.textContent);
    expect(rotulos).toContain('Estrutura e Fisiologia Celular (3)');
    expect(rotulos).toContain('Metabolismo Energético (1)');
  });

  it('só oferece subtópicos depois que um tópico é escolhido', async () => {
    const user = userEvent.setup();
    render(<Questoes />);
    // Desabilitado, e não escondido: um campo que some quando o de cima muda
    // faz a linha inteira pular. Desabilitado, o lugar dele continua visível.
    expect(seletorSubtopico()).toBeDisabled();

    await escolherTopico(user, 'Estrutura e Fisiologia Celular');

    expect(seletorSubtopico()).toBeEnabled();
    const rotulos = [...seletorSubtopico().querySelectorAll('option')].map((o) => o.textContent);
    expect(rotulos).toContain('Membranas Celulares (2)');
    expect(rotulos).toContain('Núcleo Celular (1)');
  });

  it('restringe o conjunto ao subtópico escolhido', async () => {
    const user = userEvent.setup();
    render(<Questoes />);
    await escolherTopico(user, 'Estrutura e Fisiologia Celular');
    const membranas = [...seletorSubtopico().querySelectorAll('option')]
      .find((o) => o.textContent?.startsWith('Membranas Celulares'))!;
    await user.selectOptions(seletorSubtopico(), membranas.value);

    await waitFor(() => {
      expect(screen.getByText(/Questão 1 de 2/)).toBeInTheDocument();
    });
  });

  it('trocar de matéria limpa o tópico escolhido', async () => {
    const user = userEvent.setup();
    render(<Questoes />);
    await escolherTopico(user, 'Estrutura e Fisiologia Celular');
    expect(seletorSubtopico()).toBeEnabled();

    await user.selectOptions(screen.getByLabelText('Matéria'), 'Biologia');

    expect(within(seletorTopico()).getByRole('checkbox', { name: /^Todos os tópicos/ })).toBeChecked();
    expect(seletorSubtopico()).toBeDisabled();
  });
});

describe('Questoes — visibilidade do filtro de questões reais', () => {
  function comFonte(patch: Partial<Question>): Question {
    return {
      ...QUESTION,
      examSource: { board: 'FUVEST', year: 2026, sourceUrl: 'https://exemplo/g.pdf' },
      ...patch,
    };
  }

  it('mostra no botão quantas questões reais o banco carregado tem', () => {
    questionsHook.mockReturnValue({
      questions: [QUESTION, comFonte({ id: 'r1' }), comFonte({ id: 'r2' })],
      syncError: null,
    });
    render(<Questoes />);
    expect(screen.getByRole('button', { name: /Só Questões Reais \(2\)/ })).toBeInTheDocument();
  });

  it('mostra zero quando o banco carregado não tem nenhuma questão de prova', () => {
    questionsHook.mockReturnValue({ questions: [QUESTION], syncError: null });
    render(<Questoes />);
    expect(screen.getByRole('button', { name: /Só Questões Reais \(0\)/ })).toBeInTheDocument();
  });

  it('explica o vazio quando o filtro é ligado e não há questão real alguma', async () => {
    // Sem essa explicação, banco desatualizado e filtro quebrado ficam
    // indistinguíveis para quem está usando o app.
    questionsHook.mockReturnValue({ questions: [QUESTION], syncError: null });
    const user = userEvent.setup();
    render(<Questoes />);

    await user.click(screen.getByRole('button', { name: /Só Questões Reais/ }));

    expect(screen.getByText(/não tem nenhuma questão de prova real/i)).toBeInTheDocument();
    expect(screen.getByText(/semeie o banco em \/admin\/conteudo/i)).toBeInTheDocument();
  });

  it('filtra para as questões reais quando elas existem', async () => {
    questionsHook.mockReturnValue({
      questions: [QUESTION, comFonte({ id: 'r1' }), comFonte({ id: 'r2' })],
      syncError: null,
    });
    const user = userEvent.setup();
    render(<Questoes />);

    await user.click(screen.getByRole('button', { name: /Só Questões Reais/ }));

    await waitFor(() => expect(screen.getByText(/Questão 1 de 2/)).toBeInTheDocument());
  });

  it('remove o painel lateral do treino', () => {
    const { container } = render(<Questoes />);
    expect(screen.queryByText('Este treino')).not.toBeInTheDocument();
    expect(container.querySelector('.ni-session-side')).toBeNull();
  });

  it('agrupa os tópicos por matéria em vez de listar todos de uma vez', async () => {
    render(<Questoes />);
    const seletor = screen.getByRole('group', { name: 'Tópicos' });
    expect(within(seletor).getByText('Fora do currículo', { selector: 'p' })).toBeInTheDocument();
    expect(within(seletor).getAllByRole('checkbox').length).toBeGreaterThan(1);
  });
});

it.each(['Citoplasma', 'Mitocôndria'])('mostra justificativa da alternativa correta ao responder %s', async answer => {
  const user = userEvent.setup();
  render(<Questoes />);
    await startIfReady(user);
  await user.click(screen.getByRole('button', { name: new RegExp(answer) }));
  expect(screen.getByText('Por que a alternativa correta está certa')).toBeInTheDocument();
  expect(screen.getByText(QUESTION.explanation)).toBeInTheDocument();
});

it('abre o tópico encaminhado por Prioridades sem trocar o recorte', () => {
  window.history.pushState({}, '', '/questoes?topic=bio_genetica');
  questionsHook.mockReturnValue({ questions: [{ ...QUESTION, topicId: 'bio_genetica' }], syncError: null });
  render(<Questoes />);
  expect(screen.getByRole('checkbox', { name: /^Genética/ })).toBeChecked();
  expect(screen.getByText(QUESTION.prompt)).toBeInTheDocument();
  window.history.replaceState({}, '', '/');
});

it('mantém a banca e o tópico encaminhados por Prioridades', () => {
  window.history.pushState({}, '', '/questoes?topic=bio_genetica&board=FUVEST');
  questionsHook.mockReturnValue({ questions: [{ ...QUESTION, id: 'fuvest', topicId: 'bio_genetica', prompt: 'Treino Fuvest encaminhado', examSource: { board: 'FUVEST', year: 2026 } }, { ...QUESTION, id: 'comvest', topicId: 'bio_genetica', prompt: 'Questão de outra banca', examSource: { board: 'COMVEST', year: 2026 } }], syncError: null });
  render(<Questoes />);
  expect(screen.getByRole('checkbox', { name: 'FUVEST' })).toBeChecked();
  expect(screen.getByText('Treino Fuvest encaminhado')).toBeInTheDocument();
  expect(screen.queryByText('Questão de outra banca')).toBeNull();
  window.history.replaceState({}, '', '/');
});

it('aplica a banca UFMS e o subtópico encaminhados pela Teoria', () => {
  const chapter = 'Evolução dos Modelos Atômicos';
  const shared = { ...QUESTION, subject: 'Química', topicId: 'qui_modelos_atomicos', chapter };
  questionsHook.mockReturnValue({ questions: [
    { ...shared, id: 'outra-banca', prompt: 'Questão de outra banca.', examSource: { board: 'FAMERP', year: 2026 } },
    { ...shared, id: 'outro-capitulo', chapter: 'Organização da Tabela Periódica dos Elementos', prompt: 'Questão de outro subtópico.', examSource: { board: 'UFMS', year: 2026 } },
    { ...shared, id: 'ufms', prompt: 'Questão da UFMS no recorte.', examSource: { board: 'UFMS', year: 2026 } },
  ], loading: false, syncError: null });
  const address = `/questoes?board=UFMS&topic=qui_modelos_atomicos&chapter=${encodeURIComponent(chapter)}`;
  render(<MemoryRouter initialEntries={[address]}><Questoes /></MemoryRouter>);

  expect(screen.getByRole('checkbox', { name: 'UFMS' })).toBeChecked();
  expect(screen.getByRole('combobox', { name: 'Subtópico' })).toHaveValue(chapter);
  expect(screen.getByRole('status')).toHaveTextContent('1 questão encontrada');
  expect(screen.getByText('Questão da UFMS no recorte.')).toBeInTheDocument();
});

it('usa a banca da navegação local da central, preservando o endereço externo',async()=>{
 const {MemoryRouter}=await import('react-router-dom');
 questionsHook.mockReturnValue({questions:[{...QUESTION,id:'local-unicamp',prompt:'Questão da central',examSource:{board:'UNICAMP',year:2026}}],syncError:null});
 render(<MemoryRouter initialEntries={['/questoes?board=UNICAMP']}><Questoes/></MemoryRouter>);
 expect(screen.getByRole('checkbox',{name:'UNICAMP'})).toBeChecked();
});


it('acompanha tópico e capítulo de um novo link com a tela já aberta', async () => {
  questionsHook.mockReturnValue({ questions: [
    { ...QUESTION, id: 'genetica', topicId: 'bio_genetica', chapter: 'Herança Sexual', prompt: 'Enunciado de genética.' },
    { ...QUESTION, id: 'ecologia', topicId: 'bio_ecologia', prompt: 'Enunciado de ecologia.' },
  ], loading: false, syncError: null });
  render(<MemoryRouter initialEntries={['/questoes?topic=bio_ecologia']}><Link to="/questoes?topic=bio_genetica&chapter=Heran%C3%A7a+Sexual">Trocar assunto pela navegação</Link><Questoes /></MemoryRouter>);
  expect(screen.getByText('Enunciado de ecologia.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Trocar assunto pela navegação' }));
  expect(await screen.findByText('Enunciado de genética.')).toBeInTheDocument();
  expect(screen.getByLabelText('Subtópico')).toHaveValue('Herança Sexual');
});


describe('Questoes — seleção múltipla', () => {
  const real = (id: string, topicId: string, board: string, chapter: string): Question => ({
    ...QUESTION, id, topicId, chapter, prompt: `Enunciado ${id}`,
    examSource: { board, year: board === 'ENEM' ? 2025 : 2026 },
  });
  beforeEach(() => questionsHook.mockReturnValue({ questions: [
    real('cell-fuvest', 'bio_estrutura_fisio_celular', 'FUVEST', 'Membranas Celulares'),
    real('gen-enem', 'bio_genetica', 'ENEM', 'Herança Sexual'),
    real('gen-unicamp', 'bio_genetica', 'COMVEST', 'Herança Sexual'),
    real('eco-enem', 'bio_ecologia', 'ENEM', 'Populações'),
  ], syncError: null }));

  it('combina dois tópicos e duas bancas, permite desmarcar e voltar a todos', async () => {
    const user = userEvent.setup(); render(<Questoes />);
    await user.selectOptions(screen.getByLabelText('Matéria'), 'Biologia');
    await user.click(screen.getByRole('checkbox', { name: /^Estrutura e Fisiologia Celular/ }));
    await user.click(screen.getByRole('checkbox', { name: /^Genética/ }));
    expect(screen.getByRole('status')).toHaveTextContent('3 questões encontradas');
    expect(screen.getByLabelText('Subtópico')).toHaveTextContent('Membranas Celulares (1)');
    expect(screen.getByLabelText('Subtópico')).toHaveTextContent('Herança Sexual (2)');
    await startIfReady(user);
    await user.click(screen.getByRole('button', { name: /Citoplasma/ }));
    await user.click(screen.getByRole('checkbox', { name: 'FUVEST' }));
    expect(screen.getByText(QUESTION.explanation)).toBeInTheDocument();
    await user.click(screen.getByRole('checkbox', { name: 'ENEM' }));
    expect(screen.getByRole('status')).toHaveTextContent('2 questões encontradas');
    await user.selectOptions(screen.getByLabelText('Subtópico'), 'Herança Sexual');
    expect(screen.getByText('Enunciado gen-enem')).toBeInTheDocument();
    await user.click(screen.getByRole('checkbox', { name: /^Todos os tópicos/ }));
    expect(screen.getByLabelText('Subtópico')).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('3 questões encontradas');
    await user.click(screen.getByRole('checkbox', { name: 'FUVEST' }));
    expect(screen.getByRole('status')).toHaveTextContent('2 questões encontradas');
    await user.click(screen.getByRole('checkbox', { name: 'Todas as bancas' }));
    expect(screen.getByRole('status')).toHaveTextContent('4 questões encontradas');
  });

  it('preserva tópico sem correspondência para permitir desfazer o filtro vazio', async () => {
    const user = userEvent.setup(); render(<Questoes />);
    await user.click(screen.getByRole('checkbox', { name: /^Estrutura e Fisiologia Celular/ }));
    await user.click(screen.getByRole('checkbox', { name: 'ENEM' }));
    expect(screen.getByRole('status')).toHaveTextContent('0 questões encontradas');
    const selected = screen.getByRole('checkbox', { name: 'Estrutura e Fisiologia Celular (0)' });
    expect(selected).toBeChecked();
    await user.click(selected);
    expect(screen.getByRole('status')).toHaveTextContent('2 questões encontradas');
  });

  it('reúne os anos das bancas e limpa tópicos ao trocar de matéria', async () => {
    const user = userEvent.setup(); render(<Questoes />);
    await user.click(screen.getByRole('checkbox', { name: 'ENEM' }));
    await user.click(screen.getByRole('checkbox', { name: 'UNICAMP' }));
    expect(screen.getByLabelText('Ano da prova')).toHaveTextContent('2025');
    expect(screen.getByLabelText('Ano da prova')).toHaveTextContent('2026');
    await user.selectOptions(screen.getByLabelText('Ano da prova'), '2026');
    expect(screen.getByText('Enunciado gen-unicamp')).toBeInTheDocument();
    await user.click(screen.getByRole('checkbox', { name: /^Genética/ }));
    await user.selectOptions(screen.getByLabelText('Matéria'), 'Biologia');
    expect(screen.getByRole('checkbox', { name: /^Todos os tópicos/ })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'ENEM' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'UNICAMP' })).toBeChecked();
  });
});


describe('cronômetro da questão',()=>{
  it('registra duração e meta ao responder, congela no feedback e reinicia ao repetir',()=>{
    vi.useFakeTimers();
    try {
      render(<Questoes/>);
      fireEvent.click(screen.getByRole('checkbox',{name:'Usar cronômetro (opcional)'}));
      expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:00');
      expect(screen.getByLabelText('Tempo esperado por questão')).toHaveValue('120');
      fireEvent.change(screen.getByLabelText('Tempo esperado por questão'),{target:{value:'180'}});
      act(()=>vi.advanceTimersByTime(60000));
      expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:00');
      fireEvent.click(screen.getByRole('button',{name:'Iniciar questão'}));
      act(()=>vi.advanceTimersByTime(46500));
      fireEvent.click(screen.getByRole('button',{name:/Citoplasma/}));
      expect(addUserAttemptMock).toHaveBeenCalledWith('user-1',expect.objectContaining({questionId:'q1',durationSeconds:46,expectedDurationSeconds:180,startedAt:expect.any(String),completedAt:expect.any(String)}));
      expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:46');
      expect(screen.getByText('02:14 abaixo do tempo esperado.')).toBeInTheDocument();
      act(()=>vi.advanceTimersByTime(120000));
      expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:46');
      fireEvent.click(screen.getByRole('button',{name:/Citoplasma/}));expect(addUserAttemptMock).toHaveBeenCalledTimes(1);
      fireEvent.click(screen.getByRole('button',{name:'Reiniciar treino'}));
      expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:00');
      act(()=>vi.advanceTimersByTime(3000));expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:00');
      fireEvent.click(screen.getByRole('button',{name:'Iniciar questão'}));
      act(()=>vi.advanceTimersByTime(3000));expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:03');
      fireEvent.click(screen.getByRole('button',{name:'Reiniciar treino'}));
      expect(screen.getByRole('timer',{name:'Tempo decorrido'})).toHaveTextContent('00:00');
    } finally { vi.useRealTimers(); }
  });
  it('permite ultrapassar a meta e responder sem penalidade ou bloqueio',()=>{
    vi.useFakeTimers();
    try {
      render(<Questoes/>);fireEvent.click(screen.getByRole('checkbox',{name:'Usar cronômetro (opcional)'}));fireEvent.click(screen.getByRole('button',{name:'Iniciar questão'}));act(()=>vi.advanceTimersByTime(121000));
      expect(screen.getByText(/Você passou da meta/)).toBeInTheDocument();
      expect(screen.getByRole('button',{name:/Citoplasma/})).toBeEnabled();
      fireEvent.click(screen.getByRole('button',{name:/Citoplasma/}));
      expect(screen.getByText('00:01 acima do tempo esperado.')).toBeInTheDocument();
    } finally { vi.useRealTimers(); }
  });
});

describe('Questoes — filtros recolhidos após a busca',()=>{
 it('busca, recolhe, permite resolver e restaura os filtros para edição',async()=>{
  const user=userEvent.setup();render(<Questoes/>);
  expect(screen.getByRole('button',{name:/Citoplasma/})).toBeEnabled();
  await user.selectOptions(screen.getByLabelText('Matéria'),'Biologia');
  await user.type(screen.getByRole('searchbox',{name:'Buscar questões'}),'glicolise');
  await user.click(screen.getByRole('button',{name:'Buscar questões'}));
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  expect(screen.getByText(/Busca: “glicolise”/)).toBeInTheDocument();
  await waitFor(()=>expect(screen.getByRole('heading',{name:'Escolha uma alternativa.'})).toHaveFocus());
  await startIfReady(user);
  expect(screen.getByRole('button',{name:/Citoplasma/})).toBeEnabled();
  await user.click(screen.getByRole('button',{name:'Editar filtros'}));
  expect(screen.getByRole('searchbox',{name:'Buscar questões'})).toHaveValue('glicolise');
  expect(screen.getByLabelText('Matéria')).toHaveValue('Biologia');
  expect(screen.getByRole('checkbox',{name:'Usar cronômetro (opcional)'})).not.toBeChecked();
 });
 it('mantém filtros acessíveis quando a busca não encontra questões e não inicia o relógio',async()=>{
  const user=userEvent.setup();render(<Questoes/>);
  await user.type(screen.getByRole('searchbox',{name:'Buscar questões'}),'inexistente');
  expect(screen.getByRole('status')).toHaveTextContent('0 questões encontradas');
  expect(screen.getByRole('button',{name:'Buscar questões'})).toBeDisabled();
  expect(screen.getByRole('searchbox')).toBeVisible();
  await user.click(screen.getByRole('button',{name:'Limpar busca'}));
  expect(screen.queryByRole('timer')).not.toBeInTheDocument();
  expect(addUserAttemptMock).not.toHaveBeenCalled();
 });
});

it.each([
  ['q_ef_cultura_corporal', 'Educação Física', 'Valores Olímpicos e Paralímpicos', 'Cultura Corporal e Esporte'],
  ['q_fil_helenistica', 'Filosofia', 'Epicurismo e Moderação dos Desejos', 'Filosofia Helenística'],
])('abre o assunto complementar %s com tópico e subtópico próprios', async (topicId,subject,chapter,name)=>{
  questionsHook.mockReturnValue({questions:[{...QUESTION,subject,topicId,chapter,examSource:{board:'ENEM',year:2018}}],loading:false,syncError:null});
  const user=userEvent.setup();
  render(<MemoryRouter initialEntries={[`/questoes?topic=${topicId}&board=ENEM`]}><Questoes/></MemoryRouter>);
  expect(screen.getByLabelText('Matéria')).toHaveValue(subject);
  expect(screen.getByRole('checkbox',{name:new RegExp(`^${name}`)})).toBeChecked();
  expect(screen.getByLabelText('Subtópico')).toHaveTextContent(chapter);
  expect(screen.getByText(/Assunto complementar do banco de questões/)).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:'Buscar questões'}));
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  expect(screen.getByText(new RegExp(chapter))).toBeInTheDocument();
  await startIfReady(user);
  await user.click(screen.getByRole('button',{name:/Citoplasma/}));
  expect(addUserAttemptMock).toHaveBeenCalledWith('user-1',expect.objectContaining({topicId,questionId:'q1'}));
});


describe('navegação livre', () => {
  it('pula sem registrar tentativa e restaura a resposta ao voltar', async () => {
    questionsHook.mockReturnValue({ questions: [QUESTION, {...QUESTION, id:'q2', prompt:'Segunda questão'}], syncError:null });
    const user = userEvent.setup(); render(<Questoes />);
    expect(screen.getByRole('button',{name:'Questão anterior'})).toBeDisabled();
    await user.click(screen.getByRole('button',{name:'Próxima questão'}));
    expect(screen.getByText('Segunda questão')).toBeInTheDocument();
    expect(addUserAttemptMock).not.toHaveBeenCalled();
    expect(masteryHook.mock.results[0].value.updateMastery).not.toHaveBeenCalled();
    expect(screen.getByRole('button',{name:'Próxima questão'})).toBeDisabled();
    await user.click(screen.getByRole('button',{name:'Questão anterior'}));
    await user.click(screen.getByRole('button',{name:/Citoplasma/}));
    expect(addUserAttemptMock).toHaveBeenCalledTimes(1);
    const attempt = addUserAttemptMock.mock.calls[0][1];
    expect(attempt.durationSeconds).toBeUndefined();
    expect(attempt.expectedDurationSeconds).toBeUndefined();
    await user.click(screen.getByRole('button',{name:'Próxima questão'}));
    await user.click(screen.getByRole('button',{name:'Questão anterior'}));
    expect(screen.getByRole('button',{name:/Citoplasma/})).toBeDisabled();
    expect(screen.getByText(/Alternativa correta:/)).toBeInTheDocument();
    expect(addUserAttemptMock).toHaveBeenCalledTimes(1);
  });
});
