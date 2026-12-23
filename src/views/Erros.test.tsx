import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import Erros from './Erros';
import type { ErrorLog, Question } from '../types';

const mocks = vi.hoisted(() => ({ logs: [] as ErrorLog[], questions: [] as Question[], save: vi.fn().mockResolvedValue(undefined), stream: vi.fn() }));
// Objeto estável, como no app: um usuário novo a cada render recarregaria a lista do zero.
const auth = vi.hoisted(() => ({ user: { uid: 'aluna' } as { uid: string } | null, isConnected: true }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => auth }));
vi.mock('../hooks/useStudyDataRevision', () => ({ useStudyDataRevision: () => 0 }));
vi.mock('../hooks/useSummaryProgress', () => ({ useSummaryProgress: () => ({ progress: {} }) }));
vi.mock('../hooks/useQuestions', () => ({ useQuestions: () => ({ questions: mocks.questions, loading: false }) }));
vi.mock('../components/SummaryErrorsPanel', () => ({ default: () => null }));
vi.mock('../lib/userData', () => ({ getUserErrorLogs: () => Promise.resolve(mocks.logs), addUserErrorLog: mocks.save }));
vi.mock('../lib/aiClient', () => ({ requestAiTextStream: mocks.stream, aiErrorMessage: () => 'IA fora do ar' }));

const chagas: ErrorLog = {
  id: 'e1', topicId: 'bio_zoologia', questionId: 'disc_famerp_2023_q02', date: '2026-11-26T12:00:00.000Z', type: 'insufficient_justification', confidence: 'media',
  breakPoint: 'Destruição das fibras cardíacas, inflamação e fibrose, levando a cardiomegalia e insuficiência.',
  notes: 'Famerp 2023, item b: critério parcial.', evidence: 'O parasita ataca o coração.',
};
beforeEach(() => {
  vi.clearAllMocks();
  mocks.logs = [{ ...chagas }];
  mocks.questions = [];
  auth.user = { uid: 'aluna' };
  auth.isConnected = true;
});
// Espera os registros salvos chegarem.
const open = async () => {
  render(<MemoryRouter><Erros /></MemoryRouter>);
  await waitFor(() => expect(screen.getAllByRole('button', { name: /Abrir erro/ })).toHaveLength(1));
  fireEvent.click(screen.getByRole('button', { name: /Abrir erro/ }));
};

it('abre o erro com a questão, o que a banca esperava e o que ela escreveu', async () => {
  await open();
  expect(screen.getByText(/A questão · Famerp 2023/)).toBeInTheDocument();
  expect(screen.getAllByText(/Item b:/).length).toBeGreaterThan(0);
  expect(screen.getByText('O parasita ataca o coração.')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Refazer esta questão/ })).toHaveAttribute('href', '/treino-2a-fase?banca=Famerp&questao=disc_famerp_2023_q02');
});

it('confirma ou corrige o diagnóstico e salva o relato', async () => {
  await open();
  fireEvent.click(screen.getByRole('button', { name: 'Foi isso mesmo' }));
  expect(mocks.save).toHaveBeenLastCalledWith('aluna', expect.objectContaining({ id: 'e1', confidence: 'confirmado' }));
  fireEvent.change(screen.getByRole('textbox', { name: /O que passou pela sua cabeça/ }), { target: { value: 'Achei que bastava dizer que atacava o coração.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Salvar relato' }));
  expect(mocks.save).toHaveBeenLastCalledWith('aluna', expect.objectContaining({ reflection: 'Achei que bastava dizer que atacava o coração.' }));
});

it('marca como superado, tira dos ativos e permite voltar', async () => {
  await open();
  fireEvent.click(screen.getByRole('button', { name: /marcar como superado/ }));
  expect(mocks.save).toHaveBeenLastCalledWith('aluna', expect.objectContaining({ resolvedAt: expect.any(String) }));
  expect(screen.getByRole('tab', { name: 'Ativos (0)' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Superados (1)' }));
  // O erro continua aberto ao trocar de aba.
  fireEvent.click(screen.getByRole('button', { name: /Voltar para os ativos/ }));
  const saved = mocks.save.mock.calls.at(-1)![1] as ErrorLog;
  expect(saved.resolvedAt).toBeUndefined();
  expect('resolvedAt' in saved).toBe(false);
});

it('gera a explicação da IA para um erro já registrado, sem gravar campo vazio', async () => {
  mocks.stream.mockResolvedValue({ text: 'Você descreveu o efeito, não o mecanismo.' });
  await open();
  fireEvent.click(screen.getByRole('button', { name: /Explicar este erro com IA/ }));
  await waitFor(() => expect(mocks.save).toHaveBeenCalled());
  const saved = mocks.save.mock.calls.at(-1)![1] as Record<string, unknown>;
  expect(saved.aiHypothesis).toBe('Você descreveu o efeito, não o mecanismo.');
  expect(Object.values(saved).includes(undefined)).toBe(false);
  await waitFor(() => expect(document.body.textContent).toContain('Você descreveu o efeito, não o mecanismo.'));
});

it('filtra pela banca real, recupera registros antigos e abre a questão de origem', async () => {
  const objective: Question = {
    id: 'unifesp-objetiva', topicId: 'bio_zoologia', subject: 'Biologia', prompt: 'Enunciado',
    options: [], correctOptionId: 'a', explanation: 'Explicação', difficulty: 'hard',
    examSource: { board: 'Unifesp', year: 2025 },
  };
  const { examSource: _source, ...authorial } = objective;
  mocks.questions = [objective, { ...authorial, id: 'autoral', styleOf: 'Unifesp' }];
  const { breakPoint: _breakPoint, ...error } = chagas;
  mocks.logs = [
    chagas,
    { ...error, id: 'oficial', questionId: objective.id, type: 'time', notes: 'Erro da prova da Unifesp' },
    { ...error, id: 'autoral', questionId: 'autoral', notes: 'Erro de exercício autoral' },
  ];
  render(<MemoryRouter initialEntries={['/erros?banca=Unifesp&registro=oficial']}><Erros /></MemoryRouter>);
  expect(await screen.findByText('Erro da prova da Unifesp')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Refazer esta questão/ })).toHaveAttribute('href', '/questoes?questao=unifesp-objetiva&timer=1');
  fireEvent.click(screen.getByRole('button', { name: 'Voltar à lista de erros' }));
  expect(screen.getByRole('tab', { name: 'Ativos (1)' })).toBeInTheDocument();
  expect(screen.queryByText('Erro de exercício autoral')).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Banca'), { target: { value: 'Famerp' } });
  expect(screen.getByText(chagas.breakPoint!)).toBeInTheDocument();
  expect(screen.queryByText('Erro da prova da Unifesp')).not.toBeInTheDocument();
});

it('não usa registros de demonstração para a lista de uma banca', () => {
  auth.user = null;
  auth.isConnected = false;
  render(<MemoryRouter initialEntries={['/erros?banca=Famerp']}><Erros /></MemoryRouter>);
  expect(screen.getByText('Entre na sua conta para ver seus registros de Famerp.')).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Ativos (0)' })).toBeInTheDocument();
});

it('retoma o editor da banca de uma redação registrada sem ID de questão', async () => {
  mocks.logs = [{ ...chagas, id: 'essay-famerp-1', questionId: '', examBoard: 'FAMERP' }];
  render(<MemoryRouter initialEntries={['/erros?banca=Famerp&registro=essay-famerp-1']}><Erros /></MemoryRouter>);
  expect(await screen.findByRole('link', { name: 'Retomar redação' })).toHaveAttribute('href', '/redacao?banca=Famerp');
  expect(screen.queryByRole('link', { name: 'Refazer esta questão' })).not.toBeInTheDocument();
});

it('registra sem saber o motivo e mantém o texto quando a IA falha', async () => {
  mocks.logs = [];
  mocks.save.mockClear();
  mocks.stream.mockReset();
  mocks.stream.mockRejectedValue(new Error('503'));
  render(<MemoryRouter><Erros /></MemoryRouter>);
  // Caderno vazio: o próximo passo está no próprio aviso.
  expect(await screen.findByRole('button', { name: 'Resolver questões' })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('button', { name: 'Registrar erro' }).at(-1)!);
  fireEvent.change(screen.getByPlaceholderText(/Descreva o passo/), { target: { value: 'Troquei o sinal.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Salvar Registro' }));
  expect(await screen.findByText('IA fora do ar')).toBeInTheDocument();
  expect(screen.getByText('Troquei o sinal.')).toBeInTheDocument();
  expect(mocks.save.mock.calls[0][1]).toMatchObject({ type: 'unknown', confidence: 'baixa' });
  fireEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }));
  await waitFor(() => expect(mocks.stream).toHaveBeenCalledTimes(2));
});
