// Ciclo do vestibular ("Vestibular 2028") que a estudante vai prestar. As
// listas de obras mudam por ciclo, e quem refaz cursinho precisa ver a lista do
// ano seguinte, não a do ano em que o app foi escrito.

// Ciclos com lista oficial publicada (Fuvest 2026-2029, Comvest 2027-2029).
export const KNOWN_EXAM_CYCLES = ['2027', '2028', '2029'] as const;
export type ExamCycle = (typeof KNOWN_EXAM_CYCLES)[number];

export function isKnownExamCycle(value: unknown): value is ExamCycle {
  return typeof value === 'string' && (KNOWN_EXAM_CYCLES as readonly string[]).includes(value);
}

// O "Vestibular N" tem a 1ª fase no fim do ano N-1 e a 2ª em janeiro de N.
// Então até janeiro ainda vale o ciclo do ano corrente; de fevereiro em diante
// quem estuda se prepara para o do ano seguinte. Fora da faixa publicada, fica
// no ciclo conhecido mais próximo em vez de inventar uma lista.
export function defaultExamCycle(now: Date = new Date()): ExamCycle {
  const year = now.getFullYear() + (now.getMonth() >= 1 ? 1 : 0);
  const first = Number(KNOWN_EXAM_CYCLES[0]);
  const last = Number(KNOWN_EXAM_CYCLES[KNOWN_EXAM_CYCLES.length - 1]);
  return String(Math.min(last, Math.max(first, year))) as ExamCycle;
}

// Escolha do Perfil, quando válida; senão o ciclo derivado da data.
export function resolveExamCycle(profileYear: unknown, now: Date = new Date()): ExamCycle {
  return isKnownExamCycle(profileYear) ? profileYear : defaultExamCycle(now);
}

// "ciclo 2028" ou "ciclos 2028 e 2029", para o selo das exigências da obra.
export function formatCycles(cycles: string[]): string {
  const unique = [...new Set(cycles)].sort();
  if (unique.length === 0) return 'sem ciclo';
  if (unique.length === 1) return `ciclo ${unique[0]}`;
  return `ciclos ${unique.slice(0, -1).join(', ')} e ${unique[unique.length - 1]}`;
}
