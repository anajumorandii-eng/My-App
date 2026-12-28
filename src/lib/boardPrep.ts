// Regras da área Provas: montar a prova oficial de um ano de qualquer banca
// como simulado, corrigir e derivar a trilha de prioridades. Módulo puro, sem
// React, para rodar em node:test.
//
// A trilha é calculada a partir das próprias provas do banco, nunca de uma
// lista escrita à mão: se um ano novo for importado, a incidência se ajusta
// sozinha, e não existe número no código que possa divergir do dado.

import type { Question } from '../types';
import { canonicalExamBoard } from './questionExamFilters';

/** Questão de prova identificada: banca, ano e número no caderno. Apostila sem ano não entra. */
export function isOfficialExamQuestion(question: Question, board: string): boolean {
  return Boolean(question.examSource && canonicalExamBoard(question.examSource.board) === canonicalExamBoard(board))
    && typeof question.examSource!.year === 'number'
    && typeof question.examSource!.questionNumber === 'number';
}

export interface ExamEdition {
  year: number;
  /** Caderno ou versão; o ENEM tem vários no mesmo ano e eles não podem se misturar. */
  version: string;
  count: number;
}

export interface ExamPracticeEdition extends ExamEdition {
  isComplete: boolean;
}

/**
 * O caderno da edição. A Unesp aplicou 60 objetivas também na 2ª fase de 2021
 * a 2023, com o mesmo ano, a mesma "V1" e números de 1 a 60: agrupar só pela
 * versão juntaria as duas provas, e a questão repetida no número sumiria.
 */
export function editionVersion(question: Question): string {
  return isSecondPhase(question) ? '2ª fase' : question.examSource?.version ?? '';
}

const isSecondPhase = (question: Question) => Boolean(question.examSource?.phase?.startsWith('2ª fase'));

/** Agrupa pelo caderno e mede a cobertura por número oficial, sem contar duplicatas. */
function groupedEditions(questions: Question[], board: string) {
  const groups = new Map<string, { year: number; version: string; numbers: Set<number> }>();
  for (const q of questions) {
    if (!isOfficialExamQuestion(q, board)) continue;
    const version = editionVersion(q);
    const year = q.examSource!.year!;
    const key = `${year}::${version}`;
    const group = groups.get(key) ?? { year, version, numbers: new Set<number>() };
    group.numbers.add(q.examSource!.questionNumber!);
    groups.set(key, group);
  }
  return [...groups.values()].sort((a, b) => b.year - a.year || a.version.localeCompare(b.version));
}

function completeObjectiveExam(board: string, numbers: Set<number>, minQuestions: number): boolean {
  if (board === 'UNIFESP') return false;
  if (board === 'FAMERP') {
    // A prova de Conhecimentos Gerais tem 80 objetivas. Uma importação parcial
    // continua disponível como bloco, mesmo que tenha 40 ou mais itens.
    return numbers.size === 80 && Array.from({ length: 80 }, (_, i) => i + 1).every((n) => numbers.has(n));
  }
  return numbers.size >= minQuestions;
}

export function examEditions(questions: Question[], board: string, minQuestions = 40): ExamEdition[] {
  const canonical = canonicalExamBoard(board);
  return groupedEditions(questions, board)
    .filter(({ numbers }) => completeObjectiveExam(canonical, numbers, minQuestions))
    .map(({ year, version, numbers }) => ({ year, version, count: numbers.size }));
}

/** A Unifesp 2025 cobre as 25 objetivas do primeiro dia, sem redação ou discursivas. */
export function examPracticeEditions(questions: Question[], board: string): ExamPracticeEdition[] {
  const canonical = canonicalExamBoard(board);
  return groupedEditions(questions, board).flatMap(({ year, version, numbers }) => {
    const isComplete = completeObjectiveExam(canonical, numbers, 40);
    const count = numbers.size;
    // O PISM entra por dia: são 20 objetivas, e as discursivas do mesmo dia têm
    // treino próprio. Por isso é bloco, nunca prova completa.
    const hasBlock = (canonical === 'FAMERP' || canonical === 'UNIFESP' || canonical === 'UFJF') && count >= 5;
    return isComplete || hasBlock ? [{ year, version, count, isComplete }] : [];
  });
}

/** A prova de uma edição, na ordem do caderno. */
export function buildExam(questions: Question[], board: string, year: number, version = ''): Question[] {
  const byNumber = new Map<number, Question>();
  for (const q of questions) {
    if (!isOfficialExamQuestion(q, board) || q.examSource!.year !== year || editionVersion(q) !== version) continue;
    const number = q.examSource!.questionNumber!;
    if (!byNumber.has(number)) byNumber.set(number, q);
  }
  return [...byNumber.entries()].sort(([a], [b]) => a - b).map(([, q]) => q);
}

/** Recupera o mesmo bloco, mesmo quando entram questões novas na edição. */
export function restorePracticeQuestions(edition: Question[], questionIds?: string[]): Question[] {
  if (!questionIds) return edition;
  const byId = new Map(edition.map((q) => [q.id, q]));
  const restored = questionIds.flatMap((id) => byId.get(id) ?? []);
  return restored.length === questionIds.length ? restored : [];
}

export interface SubjectScore {
  subject: string;
  correct: number;
  answered: number;
  total: number;
}

export interface SimuladoResult {
  correct: number;
  answered: number;
  /** Questões válidas: anuladas não entram no denominador. */
  total: number;
  annulled: number;
  bySubject: SubjectScore[];
  wrongIds: string[];
  blankIds: string[];
}

export function scoreSimulado(exam: Question[], answers: Record<string, string>): SimuladoResult {
  const subjects = new Map<string, SubjectScore>();
  const wrongIds: string[] = [];
  const blankIds: string[] = [];
  let correct = 0;
  let answered = 0;
  let annulled = 0;
  for (const question of exam) {
    if (question.status === 'annulled') { annulled += 1; continue; }
    const score = subjects.get(question.subject) ?? { subject: question.subject, correct: 0, answered: 0, total: 0 };
    score.total += 1;
    const answer = answers[question.id];
    if (!answer) blankIds.push(question.id);
    else {
      score.answered += 1;
      answered += 1;
      if (answer === question.correctOptionId) { score.correct += 1; correct += 1; }
      else wrongIds.push(question.id);
    }
    subjects.set(question.subject, score);
  }
  const bySubject = [...subjects.values()].sort((a, b) => a.correct / a.total - b.correct / b.total);
  return { correct, answered, total: exam.length - annulled, annulled, bySubject, wrongIds, blankIds };
}

export interface ChapterOccurrence {
  subject: string;
  topicId: string;
  chapter: string;
  /** Quantas questões no total. */
  count: number;
  /** Em quantos anos distintos o capítulo caiu. */
  years: number[];
}

export interface PriorityChapter extends ChapterOccurrence {
  /** 2 = caiu em 80% ou mais das provas; 1 = em 60% ou mais. */
  stars: 1 | 2;
}

export interface BoardPriorities {
  /** Anos considerados na trilha (na Famerp e na Unifesp, só os cinco mais recentes), do mais recente ao mais antigo. */
  years: number[];
  /** Mínimo de anos para ★ e ★★ nessa banca. */
  oneStar: number;
  twoStars: number;
  chapters: PriorityChapter[];
}

export function boardChapterOccurrences(questions: Question[], board: string): { years: number[]; chapters: ChapterOccurrence[] } {
  const groups = new Map<string, ChapterOccurrence>();
  const allYears = new Set<number>();
  // Só conta o ano cuja prova está inteira no banco. As questões que saíram
  // da apostila e foram ligadas à prova oficial (sete da Unesp 2019, duas da
  // de 2020, todas de História) carregam ano e número, mas um ano com sete
  // questões entraria no denominador como se o resto da prova não tivesse
  // caído em capítulo nenhum, e derrubaria a incidência de todos os outros.
  const canonical = canonicalExamBoard(board);
  const completeYears = new Set(groupedEditions(questions, board)
    .filter(({ numbers }) => completeObjectiveExam(canonical, numbers, 40))
    .map(({ year }) => year));
  for (const question of questions) {
    // A 2ª fase objetiva só existiu em três anos. Somada à 1ª, daria a esses
    // anos 150 questões contra 90 dos outros, e um capítulo pareceria mais
    // frequente só por ter tido mais chances de cair.
    if (!isOfficialExamQuestion(question, board) || isSecondPhase(question)) continue;
    if (completeYears.size > 0 && !completeYears.has(question.examSource!.year!)) continue;
    allYears.add(question.examSource!.year!);
    if (!question.chapter) continue;
    const key = `${question.topicId}::${question.chapter}`;
    const group = groups.get(key) ?? { subject: question.subject, topicId: question.topicId, chapter: question.chapter, count: 0, years: [] };
    group.count += 1;
    if (!group.years.includes(question.examSource!.year!)) group.years.push(question.examSource!.year!);
    groups.set(key, group);
  }
  const chapters = [...groups.values()];
  for (const chapter of chapters) chapter.years.sort((a, b) => a - b);
  return { years: [...allYears].sort((a, b) => b - a), chapters };
}

/**
 * Capítulos que se repetem entre os anos. O critério é a repetição entre
 * provas, não a contagem: com 10 questões por matéria em cada ano, cinco
 * questões num ano só dizem pouco sobre o ano seguinte. Os cortes são
 * proporcionais para valer em banca com 4 ou 5 anos importados (3 e 4 de 5;
 * 3 e 4 de 4); com menos de 3 anos não há repetição que signifique algo, e a
 * lista volta vazia em vez de chamar de prioridade o que caiu duas vezes.
 */
// Bancas cuja trilha olha só as provas mais recentes. A teoria da Famerp foi
// escrita para os capítulos que as provas de 2022 a 2026 destacam: importar a
// 2021 como sexto ano subia o corte para 4 de 6 e tirava 12 capítulos da
// trilha, deixando teoria escrita sem capítulo. A Unifesp tem o mesmo caso:
// com a 2021, "Machado de Assis" saía da trilha e a teoria escrita ficava
// órfã. Unesp e UFMS não entram: a trilha delas, e a teoria da UFMS, já foram
// feitas com todos os anos.
// As questões antigas continuam no banco, no treino e nos simulados.
const PRIORITY_WINDOW: Partial<Record<string, number>> = { FAMERP: 5, UNIFESP: 5 };

export function boardPriorities(questions: Question[], board: string): BoardPriorities {
  const window = PRIORITY_WINDOW[canonicalExamBoard(board)];
  const recent = window ? new Set(boardChapterOccurrences(questions, board).years.slice(0, window)) : null;
  const { years, chapters: occurrences } = boardChapterOccurrences(
    recent ? questions.filter((q) => !isOfficialExamQuestion(q, board) || recent.has(q.examSource!.year!)) : questions, board);
  const oneStar = Math.ceil(years.length * 0.6);
  const twoStars = Math.ceil(years.length * 0.8);
  if (years.length < 3) return { years, oneStar, twoStars, chapters: [] };
  const chapters = occurrences
    .filter((g) => g.years.length >= oneStar)
    .map((g) => ({ ...g, stars: (g.years.length >= twoStars ? 2 : 1) as 1 | 2 }))
    .sort((a, b) => b.years.length - a.years.length || b.count - a.count || a.subject.localeCompare(b.subject));
  return { years, oneStar, twoStars, chapters };
}

/** Estado salvo do simulado em andamento: a prova é longa e não pode se perder num recarregamento. */
export interface SimuladoState {
  board: string;
  year: number;
  version: string;
  minutes: number;
  startedAt: string;
  answers: Record<string, string>;
  questionIds?: string[];
  finishedAt?: string;
  recordedAt?: string;
}

export function parseSimuladoState(raw: string | null): SimuladoState | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<SimuladoState>;
    if (typeof value.board !== 'string' || typeof value.year !== 'number' || typeof value.minutes !== 'number' || typeof value.startedAt !== 'string') return null;
    if (Number.isNaN(Date.parse(value.startedAt)) || !Number.isFinite(value.minutes) || value.minutes <= 0) return null;
    if (value.questionIds !== undefined && (!Array.isArray(value.questionIds) || value.questionIds.length === 0 || value.questionIds.some((id) => typeof id !== 'string' || !id) || new Set(value.questionIds).size !== value.questionIds.length)) return null;
    const answers: Record<string, string> = {};
    for (const [id, option] of Object.entries(value.answers ?? {})) if (typeof option === 'string') answers[id] = option;
    return {
      board: value.board, year: value.year, version: typeof value.version === 'string' ? value.version : '', minutes: value.minutes, startedAt: value.startedAt, answers,
      ...(value.questionIds ? { questionIds: value.questionIds } : {}),
      ...(typeof value.finishedAt === 'string' ? { finishedAt: value.finishedAt } : {}),
      ...(typeof value.recordedAt === 'string' ? { recordedAt: value.recordedAt } : {}),
    };
  } catch {
    return null;
  }
}

/** Segundos restantes; negativo quando o tempo estourou. */
export function secondsRemaining(state: SimuladoState, now: Date): number {
  return Math.round(state.minutes * 60 - (now.getTime() - Date.parse(state.startedAt)) / 1000);
}

export function formatClock(totalSeconds: number): string {
  const sign = totalSeconds < 0 ? '−' : '';
  const s = Math.abs(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${sign}${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export interface CountdownPhase {
  title: string;
  /** Dias até a prova no início e no fim da fase (inclusive). */
  fromDay: number;
  toDay: number;
  focus: string;
}

/**
 * Divide os dias que faltam em conteúdo, simulados e revisão. Os simulados
 * ficam com as duas últimas semanas; com menos tempo que isso, a fase de
 * conteúdo some em vez de espremer as três, porque é o simulado que treina o
 * tempo de prova e ele não se recupera na véspera.
 */
export function countdownPlan(daysLeft: number): CountdownPhase[] {
  if (daysLeft < 0) return [];
  const review: CountdownPhase = { title: 'Revisão final', fromDay: Math.min(daysLeft, 2), toDay: 0, focus: 'Nada de conteúdo novo: Caderno de Erros, fórmulas e armadilhas, sono no horário da prova.' };
  if (daysLeft <= 2) return [review];
  const simStart = Math.min(daysLeft, 14);
  const phases: CountdownPhase[] = [];
  if (daysLeft > 14) {
    phases.push({ title: 'Conteúdo pelas prioridades', fromDay: daysLeft, toDay: 15, focus: 'Assuntos ★★ e ★ com as provas mais antigas, discursivas todo dia, uma redação por semana.' });
  }
  phases.push({ title: 'Simulados', fromDay: simStart, toDay: 3, focus: 'Provas completas no tempo real, uma a cada 4 ou 5 dias; nos dias entre elas, só os assuntos que o simulado errou.' });
  phases.push(review);
  return phases;
}
