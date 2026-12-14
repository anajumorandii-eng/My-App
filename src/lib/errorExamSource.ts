import type { DiscursiveQuestion, ErrorLog, Question } from '../types';
import { canonicalExamBoard } from './questionExamFilters';

type ExamSource = { board: string; year?: number };

export function isEssayError(log: Pick<ErrorLog, 'id' | 'questionId'>): boolean {
  return !log.questionId && log.id.startsWith('essay-');
}

export function resolveErrorExamSource(
  log: Pick<ErrorLog, 'questionId' | 'examBoard' | 'examYear'>,
  question?: Question | Pick<DiscursiveQuestion, 'id' | 'board' | 'year'>,
): ExamSource | null {
  const source = question?.id === log.questionId
    ? ('board' in question ? question : question.examSource)
    : undefined;
  const storedBoard = canonicalExamBoard(log.examBoard ?? '');
  const board = canonicalExamBoard(source?.board ?? '') || storedBoard;
  if (!board) return null;
  const year = source?.year ?? (board === storedBoard ? log.examYear : undefined);
  return { board, ...(year != null ? { year } : {}) };
}
