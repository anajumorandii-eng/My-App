import type { ReviewQuality } from './spacedRepetition';

// Recursos de treino inspirados nos bancos comerciais (filtro de dificuldade,
// lista do fácil ao difícil, "acertei no chute"), adaptados ao método do
// Crivo: o que entra na evidência precisa ter sido declarado antes do
// feedback, senão a estudante marca o chute depois de ver o gabarito.

export type DifficultyFilter = 'all' | 'easy' | 'medium' | 'hard';
export type PracticeOrder = 'banco' | 'progressiva';

export const DIFFICULTY_LABELS: Record<Exclude<DifficultyFilter, 'all'>, string> = {
  easy: 'Fácil',
  medium: 'Média',
  hard: 'Difícil',
};

const RANK: Record<string, number> = { easy: 0, medium: 1, hard: 2 };

export function matchesDifficulty(question: { difficulty?: string }, filter: DifficultyFilter): boolean {
  return filter === 'all' || question.difficulty === filter;
}

/** Fácil → média → difícil, mantendo a ordem do banco dentro de cada nível. */
export function orderForPractice<T extends { difficulty?: string }>(questions: T[], order: PracticeOrder): T[] {
  if (order === 'banco') return questions;
  return questions
    .map((question, position) => ({ question, position }))
    .sort((a, b) => (RANK[a.question.difficulty ?? 'medium'] ?? 1) - (RANK[b.question.difficulty ?? 'medium'] ?? 1) || a.position - b.position)
    .map(item => item.question);
}

/**
 * Qualidade de revisão de uma tentativa. Acerto no chute não é domínio: vale
 * 2, que reinicia o intervalo como um "não consegui", em vez do 4 do acerto
 * firme. Se contasse como acerto, o tópico sairia da fila justamente quando
 * a estudante disse que não sabia.
 */
export function qualityFromAttempt(correct: boolean, guessed: boolean): ReviewQuality {
  if (!correct) return 1;
  return guessed ? 2 : 4;
}
