import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ObrasObrigatorias from './ObrasObrigatorias';

const profile = vi.hoisted(() => ({ targetExamYear: '2029' as string | undefined }));
vi.mock('../hooks/useUserProfile', () => ({ useUserProfile: () => ({ profile: { targetExams: [], targetUniversities: [], ...profile } }) }));
vi.mock('../hooks/useFlashcardReviews', () => ({
  useFlashcardReviews: () => ({ reviews: {}, recordReview: vi.fn(), hydrationStatus: 'ready', currentOwnerUid: null, isReadyForStudy: true, retryHydration: vi.fn(), isPersisted: true, syncError: null }),
}));
vi.mock('../lib/flashcardContent', () => ({
  loadObraFlashcards: async () => [
    { id: 'a', work: 'Dom Casmurro', front: 'f', back: 'b', tags: [], source: 'crivo_autoral' },
    { id: 'b', work: 'Caminho das Pedras', front: 'f', back: 'b', tags: [], source: 'obras_fuvest' },
    { id: 'c', work: 'O Ateneu', front: 'f', back: 'b', tags: [], source: 'obras_fuvest' },
  ],
}));

describe('Flashcards de obras por ciclo', () => {
  it('mostra as obras do ano do Perfil e guarda as outras à parte', async () => {
    render(<ObrasObrigatorias />);
    expect(await screen.findByText('Dom Casmurro')).toBeInTheDocument();
    expect(screen.getByText(/Obras fora da lista deste ano \(2\)/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Vestibular 2027/ }));
    expect(screen.getByText(/Obras fora da lista deste ano \(2\)/)).toBeInTheDocument();
    expect(screen.getByText(/1 obra com cartões no ciclo 2027/)).toBeInTheDocument();
  });
});
