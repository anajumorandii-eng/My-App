import { beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CadernosCrivo from './CadernosCrivo';
import { createNotebook } from '../lib/notebooks';

const calls: { endpoint: string; payload: Record<string, unknown> }[] = [];
let reply = '';
vi.mock('../lib/aiClient', () => ({
  AiRequestError: class extends Error {},
  requestAiText: vi.fn(async (endpoint: string, payload: Record<string, unknown>) => { calls.push({ endpoint, payload }); return { text: reply }; }),
}));
vi.mock('../hooks/useFlashcardReviews', () => ({ useFlashcardReviews: () => ({ recordReview: vi.fn(async () => true) }) }));

const JPEG = 'data:image/jpeg;base64,/9j/';
const nb = createNotebook({ title: 'Citologia', subject: 'Biologia' });
beforeEach(() => { calls.length = 0; });

const setup = (extra: Partial<Parameters<typeof CadernosCrivo>[0]> = {}) => {
  const onAddCards = vi.fn(), onInsertNotes = vi.fn();
  render(<MemoryRouter><CadernosCrivo notebook={nb} pageImage={async () => JPEG} typedText="mitocôndria" capture={null}
    onAddCards={onAddCards} onInsertNotes={onInsertNotes} onClose={() => {}} {...extra} /></MemoryRouter>);
  return { onAddCards, onInsertNotes };
};

it('gera flashcards da foto da página e guarda os escolhidos no caderno', async () => {
  reply = JSON.stringify({ cards: [{ front: 'Função da mitocôndria?', back: 'Respiração celular.' }, { front: 'Ribossomo faz?', back: 'Síntese de proteínas.' }] });
  const { onAddCards } = setup();
  fireEvent.click(screen.getByRole('button', { name: /Gerar flashcards/ }));
  expect(await screen.findByText('Função da mitocôndria?')).toBeInTheDocument();
  expect(calls[0]).toMatchObject({ endpoint: 'notebook-assist', payload: { mode: 'flashcards', pageImage: JPEG, subject: 'Biologia', typedText: 'mitocôndria' } });
  fireEvent.click(screen.getAllByRole('checkbox')[1]);
  fireEvent.click(screen.getByRole('button', { name: /Guardar 1 no caderno/ }));
  expect(onAddCards).toHaveBeenCalledWith([{ front: 'Função da mitocôndria?', back: 'Respiração celular.' }]);
});

it('o teste corrige a alternativa escolhida e mostra a explicação', async () => {
  reply = JSON.stringify({ questions: [{ prompt: 'Onde ocorre o ciclo de Krebs?', options: ['Citosol', 'Matriz mitocondrial', 'Núcleo', 'Ribossomo'], correct: 1, explanation: 'Na matriz.' }] });
  setup();
  fireEvent.click(screen.getByRole('button', { name: /Gerar teste/ }));
  fireEvent.click(await screen.findByRole('button', { name: /A\) Citosol/ }));
  expect(screen.getByText(/Resposta: B\. Na matriz\./)).toBeInTheDocument();
});

it('a Captura IA abre já explicando o recorte', async () => {
  reply = JSON.stringify({ explanation: 'Isso é a membrana plasmática.', card: { front: 'O que é a membrana?', back: 'Bicamada lipídica.' } });
  const { onAddCards } = setup({ capture: { image: JPEG, nonce: 1 } });
  expect(await screen.findByText('Isso é a membrana plasmática.')).toBeInTheDocument();
  expect(calls[0].payload.mode).toBe('capture');
  fireEvent.click(screen.getByRole('button', { name: /Virar flashcard/ }));
  expect(onAddCards).toHaveBeenCalledWith([{ front: 'O que é a membrana?', back: 'Bicamada lipídica.' }]);
});

it('a gaveta do app calcula e aponta para o mesmo assunto', () => {
  setup();
  fireEvent.change(screen.getByLabelText('Calculadora'), { target: { value: '2,5×(3+1)' } });
  expect(screen.getByText('= 10')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Resumos de Biologia/ })).toHaveAttribute('href', '/resumos?subject=Biologia');
});
