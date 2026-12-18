// Simulado montado pela estudante a partir dos filtros de Questões. Módulo
// puro: sorteio reproduzível, correção e relatório por tópico.
//
// Diferente do simulado por banca (boardPrep), aqui não há prova real a
// reproduzir: o recorte é o que ela escolheu. O relatório separa o acerto
// firme do acerto no chute, porque somar os dois daria um domínio que ela
// mesma disse não ter.

export interface CustomExamQuestion { id: string; topicId: string; correctOptionId: string; status?: string }

export interface CustomExamState {
  questionIds: string[];
  answers: Record<string, string>;
  guesses: Record<string, boolean>;
  startedAt: string;
  finishedAt?: string;
}

export interface TopicReport {
  topicId: string;
  total: number;
  firm: number;
  guessed: number;
  wrong: number;
  blank: number;
}

export interface CustomExamReport {
  total: number;
  firm: number;
  guessed: number;
  wrong: number;
  blank: number;
  byTopic: TopicReport[];
  /** Erros e acertos no chute: o que precisa de estudo. */
  reviewIds: string[];
}

export const CUSTOM_EXAM_SIZES = [10, 20, 45] as const;

/** Sorteio determinístico pela semente, para o simulado sobreviver a recarregar. */
export function pickCustomExam<T extends { id: string; status?: string }>(pool: T[], size: number, seed: number): string[] {
  let state = seed >>> 0 || 1;
  const next = () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 2 ** 32; };
  const ids = pool.filter(q => q.status !== 'annulled').map(q => q.id);
  for (let i = ids.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, Math.max(0, size));
}

export function scoreCustomExam(questions: CustomExamQuestion[], state: Pick<CustomExamState, 'answers' | 'guesses'>): CustomExamReport {
  const topics = new Map<string, TopicReport>();
  const reviewIds: string[] = [];
  const totals = { total: 0, firm: 0, guessed: 0, wrong: 0, blank: 0 };
  for (const question of questions) {
    if (question.status === 'annulled') continue;
    const row = topics.get(question.topicId) ?? { topicId: question.topicId, total: 0, firm: 0, guessed: 0, wrong: 0, blank: 0 };
    const answer = state.answers[question.id];
    const kind = !answer ? 'blank'
      : answer !== question.correctOptionId ? 'wrong'
        : state.guesses[question.id] ? 'guessed' : 'firm';
    row.total += 1; row[kind] += 1;
    totals.total += 1; totals[kind] += 1;
    if (kind === 'wrong' || kind === 'guessed') reviewIds.push(question.id);
    topics.set(question.topicId, row);
  }
  // Tópico mais frágil primeiro: menor parcela de acerto firme.
  const byTopic = [...topics.values()].sort((a, b) => a.firm / a.total - b.firm / b.total || b.total - a.total);
  return { ...totals, byTopic, reviewIds };
}
