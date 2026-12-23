import { resolveEffectiveStudyAvailability } from '../features/availability/availabilityEngine';
import type { WeeklySchedule } from '../features/availability/types';
import { applyExamDayLimits } from './examDayLimits';
import { StudentGoals } from '../types';
import { vestibularCalendar2026, VestibularExam, sameBoard, daysUntil } from '../data/examCalendar';
import { computeStudyBlocksForWeekday } from './netStudyTime';
import { currentStudyPhase, nearestActiveExamDays, StudyPhase } from './studyPhase';

export interface RoadmapWeek {
  weekStart: string; // ISO yyyy-mm-dd (segunda-feira)
  weekEnd: string; // ISO yyyy-mm-dd (domingo)
  phase: StudyPhase;
  daysToNearestExam: number | null;
  netStudyMinutes: number; // soma da semana toda (seg-dom)
  milestones: VestibularExam[]; // provas de bancas ativas que caem nessa semana
}

function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function startOfWeekMonday(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0=domingo ... 6=sábado
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  return d;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function activeBoards(goals: StudentGoals): Set<string> {
  return new Set(goals.boardWeights.filter((bw) => bw.weight > 0).map((bw) => bw.board));
}

function milestonesInRange(goals: StudentGoals, start: Date, end: Date): VestibularExam[] {
  return vestibularCalendar2026
    .filter((exam) => goals.boardWeights.some((goal) => goal.weight > 0 && sameBoard(goal.board, exam.board) && (goal.phaseFocus === 'ambas' || exam.phase === 'unica' || goal.phaseFocus === exam.phase)))
    .filter((exam) => {
      const examDate = new Date(`${exam.date}T00:00:00`);
      return examDate >= start && examDate <= end;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Roteiro semana a semana de `from` até `until` (inclusive), com a fase de
 * estudo (consolidação/revisão ativa/reta final) e o total de minutos de
 * estudo líquido daquela semana, calculado a partir do horário real do
 * cursinho + a janela de estudo autônomo (15h-20:30, com pausas).
 */
export function buildRoadmap(goals: StudentGoals, from: Date, until: Date, schedule?: WeeklySchedule): RoadmapWeek[] {
  const weeks: RoadmapWeek[] = [];
  let cursor = startOfWeekMonday(from);
  const fromMidnight = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const untilMidnight = new Date(until.getFullYear(), until.getMonth(), until.getDate());

  while (cursor <= untilMidnight) {
    const weekEnd = addDays(cursor, 6);
    const weekMidpoint = addDays(cursor, 3); // quinta-feira — representativo da semana pra classificar a fase

    let netStudyMinutes = 0;
    for (let i = 0; i < 7; i++) {
      const day = addDays(cursor, i);
      if (!schedule) {
        netStudyMinutes += computeStudyBlocksForWeekday(day.getDay()).netMinutes;
      } else if (toIsoDate(day) >= toIsoDate(from) && toIsoDate(day) <= toIsoDate(until)) {
        const date = toIsoDate(day);
        const availability = resolveEffectiveStudyAvailability(schedule, undefined, { status: 'connected', events: [] }, date);
        netStudyMinutes += applyExamDayLimits(availability.intervals, date, goals).reduce((sum, interval) => sum + interval.durationMinutes, 0);
      }
    }

    const milestones = milestonesInRange(goals, cursor, weekEnd);
    // Na semana da última prova, a quinta-feira já pode estar depois dela; a
    // semana sairia "Entre ciclos" com a prova dentro.
    // Nenhuma das duas datas recua para antes de `from`: com a prova na segunda
    // e a consulta na quarta, voltar à segunda classificava como "Reta final"
    // um tempo de estudo que já é todo posterior à prova.
    const notBeforeFrom = (date: Date) => (date < fromMidnight ? fromMidnight : date);
    const midpoint = notBeforeFrom(weekMidpoint);
    const phaseDate = milestones.length > 0 && nearestActiveExamDays(goals, midpoint) === null ? notBeforeFrom(cursor) : midpoint;
    weeks.push({
      weekStart: toIsoDate(cursor),
      weekEnd: toIsoDate(weekEnd),
      phase: currentStudyPhase(goals, phaseDate),
      daysToNearestExam: nearestActiveExamDays(goals, phaseDate),
      netStudyMinutes,
      milestones,
    });

    cursor = addDays(cursor, 7);
  }

  return weeks;
}

const WEEKS_WITHOUT_EXAM = 4;

/**
 * Fim do roteiro: a última prova futura das bancas ativas. Sem prova marcada,
 * quatro semanas. O valor anterior, quatro meses, listava dezoito semanas
 * iguais sob o título de reta final, sem prova nenhuma no fim delas.
 */
export function roadmapEnd(goals: StudentGoals, from: Date = new Date()): Date {
  const last = upcomingMilestones(goals, from).at(-1);
  if (last) return new Date(`${last.date}T00:00:00`);
  return addDays(startOfWeekMonday(from), WEEKS_WITHOUT_EXAM * 7 - 1);
}

/** Dias restantes até a prova mais próxima entre as bancas ativas, a partir de hoje — atalho para a UI. */
export function daysToNearestMilestone(goals: StudentGoals, now: Date = new Date()): number | null {
  return nearestActiveExamDays(goals, now);
}

/** Todas as provas futuras (bancas ativas) ordenadas por data — usado para listar os marcos do roteiro. */
export function upcomingMilestones(goals: StudentGoals, now: Date = new Date()): VestibularExam[] {
  return vestibularCalendar2026
    .filter((exam) => goals.boardWeights.some((goal) => goal.weight > 0 && sameBoard(goal.board, exam.board) && (goal.phaseFocus === 'ambas' || exam.phase === 'unica' || goal.phaseFocus === exam.phase)))
    .filter((exam) => daysUntil(exam.date, now) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date));
}
