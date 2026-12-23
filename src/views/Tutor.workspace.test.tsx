import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import Tutor from './Tutor';

const mocks = vi.hoisted(() => ({ uid: 'a', stream: vi.fn(), text: vi.fn(), mastery: vi.fn().mockResolvedValue(true) }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: { uid: mocks.uid } }) }));
vi.mock('../hooks/useUserMastery', () => ({ useUserMastery: () => ({ updateMastery: mocks.mastery }) }));
vi.mock('../lib/aiClient', () => ({ requestAiText: mocks.text, requestAiTextStream: mocks.stream, aiErrorMessage: () => 'Falha ao gerar' }));
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); mocks.uid = 'a'; mocks.stream.mockResolvedValue({ text: 'De quem o filho recebe o X?' }); });
const open = (route = '/tutor?topic=bio_genetica') => render(<MemoryRouter initialEntries={[route]}><Tutor /></MemoryRouter>);

it('abre o tópico solicitado, preserva conversa e envia raciocínio anterior à IA', async () => {
  const first = open();
  expect(screen.getByLabelText('Tópico para o tutor')).toHaveValue('bio_genetica');
  fireEvent.change(screen.getByLabelText('Sua explicação para o tutor'), { target: { value: 'A condição está ligada ao X.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar mensagem ao tutor' }));
  await screen.findByText('De quem o filho recebe o X?');
  first.unmount(); open();
  expect(screen.getByText('A condição está ligada ao X.')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Sua explicação para o tutor'), { target: { value: 'Da mãe.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar mensagem ao tutor' }));
  await waitFor(() => expect(mocks.stream).toHaveBeenCalledTimes(2));
  expect(mocks.stream.mock.calls[1][1].history).toEqual(expect.arrayContaining([
    { role: 'user', content: 'A condição está ligada ao X.' },
    { role: 'assistant', content: 'De quem o filho recebe o X?' },
  ]));
});

it('troca de matéria e conta sem misturar rascunhos; voltar recupera o anterior', () => {
  open();
  fireEvent.change(screen.getByLabelText('Sua explicação para o tutor'), { target: { value: 'Meu raciocínio em genética.' } });
  fireEvent.change(screen.getByLabelText('Tópico para o tutor'), { target: { value: 'bio_ecologia' } });
  expect(screen.getByLabelText('Sua explicação para o tutor')).toHaveValue('');
  fireEvent.change(screen.getByLabelText('Tópico para o tutor'), { target: { value: 'bio_genetica' } });
  expect(screen.getByLabelText('Sua explicação para o tutor')).toHaveValue('Meu raciocínio em genética.');
});

it('uma geração tardia não aparece no assunto selecionado depois', async () => {
  let finish!: (value: { text: string }) => void;
  mocks.stream.mockReturnValue(new Promise(resolve => { finish = resolve; }));
  open();
  fireEvent.change(screen.getByLabelText('Sua explicação para o tutor'), { target: { value: 'Genética.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar mensagem ao tutor' }));
  fireEvent.change(screen.getByLabelText('Tópico para o tutor'), { target: { value: 'bio_ecologia' } });
  await act(async () => { finish({ text: 'Resposta antiga.' }); });
  expect(screen.queryByText('Resposta antiga.')).not.toBeInTheDocument();
});

it('com a IA fora do ar, mantém a pergunta e a refaz sem duplicar', async () => {
  mocks.stream.mockReset();
  mocks.stream.mockRejectedValueOnce(new Error('503')).mockResolvedValueOnce({ text: 'E o que o alelo muda?' });
  open();
  fireEvent.change(screen.getByLabelText('Sua explicação para o tutor'), { target: { value: 'Penso que o alelo domina.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar mensagem ao tutor' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Tentar de novo' }));
  expect(await screen.findByText('E o que o alelo muda?')).toBeInTheDocument();
  expect(screen.getAllByText('Penso que o alelo domina.')).toHaveLength(1);
  expect(screen.queryByText('Falha ao gerar')).toBeNull();
  expect(mocks.stream.mock.calls[1][1].question).toBe('Penso que o alelo domina.');
});

it('gerar outra questão com a IA fora do ar não apaga a resposta já escrita', async () => {
  mocks.stream.mockReset();
  mocks.stream.mockResolvedValueOnce({ text: 'Questão sobre herança.' }).mockRejectedValueOnce(new Error('503'));
  open();
  fireEvent.click(screen.getByRole('button', { name: /Criar questão/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Gerar questão' }));
  await screen.findByText('Questão sobre herança.');
  const answer = screen.getByLabelText('Minha resposta para correção');
  fireEvent.change(answer, { target: { value: 'Três quartos.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Gerar questão' }));
  expect(await screen.findByRole('button', { name: 'Tentar de novo' })).toBeInTheDocument();
  expect(answer).toHaveValue('Três quartos.');
  expect(screen.getByText('Questão sobre herança.')).toBeInTheDocument();
});

it('tentar de novo usa a resposta editada depois da falha, não a de antes', async () => {
  mocks.stream.mockReset();
  mocks.stream.mockResolvedValueOnce({ text: 'Questão sobre herança.' }).mockRejectedValue(new Error('503'));
  mocks.text.mockRejectedValue(new Error('503'));
  open();
  fireEvent.click(screen.getByRole('button', { name: /Criar questão/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Gerar questão' }));
  await screen.findByText('Questão sobre herança.');
  const answer = screen.getByLabelText('Minha resposta para correção');
  fireEvent.change(answer, { target: { value: 'Primeira versão.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Gerar questão' }));
  const retryButton = await screen.findByRole('button', { name: 'Tentar de novo' });
  fireEvent.change(answer, { target: { value: 'Versão corrigida.' } });
  fireEvent.click(retryButton);
  await waitFor(() => expect(mocks.stream).toHaveBeenCalledTimes(3));
  await screen.findByRole('button', { name: 'Tentar de novo' });
  expect(answer).toHaveValue('Versão corrigida.');

  // A aba do Tutor tem o mesmo nome; o botão do painel vem depois dela.
  fireEvent.click(screen.getAllByRole('button', { name: 'Corrigir resposta' }).at(-1)!);
  await waitFor(() => expect(mocks.text).toHaveBeenCalledTimes(1));
  const correctionRetry = await screen.findByRole('button', { name: 'Tentar de novo' });
  fireEvent.change(answer, { target: { value: 'Terceira versão.' } });
  fireEvent.click(correctionRetry);
  await waitFor(() => expect(mocks.text).toHaveBeenCalledTimes(2));
  expect(mocks.text.mock.calls[1][1].studentAnswer).toBe('Terceira versão.');
});
