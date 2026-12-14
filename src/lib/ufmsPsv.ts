// Vestibular UFMS (PSV-UFMS): regras de nota por curso.
//
// Fonte de cada número, para que nada aqui seja estimativa:
// - formato, escore padronizado e fórmula da Nota Final: Edital nº 344/2026
//   Prograd/UFMS (Vestibular 2027), itens 12, 13 e 17;
// - pesos por curso: Anexo II do mesmo edital;
// - notas mínimas: "Relatório de pontuação mínima" de cada ano, publicado em
//   https://ingresso.ufms.br/vestibular/.
//
// O escore de cada área é padronizado pela média e pelo desvio dos inscritos
// (EP = 500 + 100·(A − M)/D). Sem M e D do ano, acertos não viram escore, e
// por isso o simulador recebe escores, não acertos: converter acertos com
// média inventada daria uma nota com aparência de precisão e nenhuma base.

import type { CourseId } from './courses';

export type UfmsComponent = 'redacao' | 'matematica' | 'linguagens' | 'humanas' | 'natureza';

export const UFMS_COMPONENTS: readonly { id: UfmsComponent; label: string }[] = [
  { id: 'redacao', label: 'Redação' },
  { id: 'linguagens', label: 'Linguagens' },
  { id: 'humanas', label: 'Ciências Humanas' },
  { id: 'natureza', label: 'Ciências da Natureza' },
  { id: 'matematica', label: 'Matemática' },
];

export type UfmsWeights = Record<UfmsComponent, number>;

/** Anexo II do Edital 344/2026, colunas RED, MAT, LIN, HUM, NAT. */
export const UFMS_WEIGHTS: Record<CourseId, UfmsWeights> = {
  medicina: { redacao: 2, matematica: 1, linguagens: 2, humanas: 2, natureza: 3 },
  direito: { redacao: 2, matematica: 2, linguagens: 2, humanas: 2, natureza: 1 },
};

export const UFMS_EXAM = {
  cycle: 'Vestibular UFMS 2027',
  date: '2026-12-06',
  edital: 'https://ingresso.ufms.br/files/2026/11/edital_prograd_344_4.pdf',
  pastExams: 'https://ingresso.ufms.br/vestibular/',
  questionsPerArea: 15,
  pointsPerQuestion: 2,
  durationHours: 5,
  essayMax: 1000,
  essayLines: { min: 15, max: 30 },
} as const;

/** EP = 500 + 100·(A − M)/D, item 17.2 do edital. */
export function standardizedScore(points: number, mean: number, deviation: number): number {
  if (!(deviation > 0)) throw new RangeError('O desvio padrão precisa ser positivo.');
  return 500 + (100 * (points - mean)) / deviation;
}

/** NF = Σ(peso·nota)/Σpesos, item 17.3; a redação entra na escala de 0 a 1000. */
export function ufmsFinalScore(scores: UfmsWeights, weights: UfmsWeights): number {
  let numerator = 0;
  let denominator = 0;
  for (const { id } of UFMS_COMPONENTS) {
    numerator += weights[id] * scores[id];
    denominator += weights[id];
  }
  return numerator / denominator;
}

/**
 * Fração da nota final que cada componente carrega. É a leitura prática dos
 * pesos: em Medicina, 100 pontos a mais em Natureza valem três vezes o mesmo
 * ganho em Matemática.
 */
export function componentShare(weights: UfmsWeights): UfmsWeights {
  const total = UFMS_COMPONENTS.reduce((sum, { id }) => sum + weights[id], 0);
  return Object.fromEntries(UFMS_COMPONENTS.map(({ id }) => [id, weights[id] / total])) as UfmsWeights;
}

export interface UfmsCutoffSeries {
  course: CourseId;
  code: string;
  label: string;
  /** Nota final mínima da ampla concorrência (AC), por ano de ingresso. */
  ampla: Record<number, number>;
}

// Só ampla concorrência: as modalidades de reserva mudaram de nome entre 2024
// (L1…L15) e 2025 (LB_EP…LI_Q), e cruzar as duas tabelas pediria um
// mapeamento que os relatórios não publicam.
export const UFMS_CUTOFFS: readonly UfmsCutoffSeries[] = [
  { course: 'medicina', code: '1002', label: 'Medicina · Campo Grande', ampla: { 2021: 770.92, 2022: 773.133, 2023: 743.676, 2024: 726.377, 2025: 760.235 } },
  { course: 'medicina', code: '744', label: 'Medicina · Três Lagoas', ampla: { 2021: 776.94, 2022: 757.988, 2023: 720.703, 2024: 713.75, 2025: 752.238 } },
  { course: 'direito', code: '2001', label: 'Direito · Campo Grande, integral', ampla: { 2021: 686.58, 2022: 666.286, 2023: 644.346, 2024: 602.809, 2025: 681.092 } },
  { course: 'direito', code: '2002', label: 'Direito · Campo Grande, noturno', ampla: { 2021: 662.22, 2022: 640.792, 2023: 601.568, 2024: 581.681, 2025: 643.82 } },
];

export function cutoffsForCourse(course: CourseId): UfmsCutoffSeries[] {
  return UFMS_CUTOFFS.filter((series) => series.course === course);
}

export function cutoffRange(series: UfmsCutoffSeries): { min: number; max: number; latestYear: number; latest: number } {
  const years = Object.keys(series.ampla).map(Number).sort((a, b) => a - b);
  const values = years.map((year) => series.ampla[year]);
  const latestYear = years[years.length - 1];
  return { min: Math.min(...values), max: Math.max(...values), latestYear, latest: series.ampla[latestYear] };
}
