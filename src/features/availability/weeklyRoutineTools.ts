import type { ScheduleEntry, Weekday, WeeklySchedule } from './types';

export const BUSINESS_DAYS: Weekday[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
const ALL_WEEKDAYS: Weekday[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

function toMinutes(hhmm: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function entryDurationMinutes(entry: Pick<ScheduleEntry, 'start' | 'end'>): number {
  const start = toMinutes(entry.start);
  const end = toMinutes(entry.end);
  if (start === null || end === null || end <= start) return 0;
  return end - start;
}

export interface WeeklyStudySummary {
  studyMinutes: number;
  reviewMinutes: number;
  totalMinutes: number;
  daysWithStudy: number;
}

export function summarizeWeeklyStudy(schedule: WeeklySchedule): WeeklyStudySummary {
  let studyMinutes = 0;
  let reviewMinutes = 0;
  let daysWithStudy = 0;

  for (const day of ALL_WEEKDAYS) {
    let dayMinutes = 0;
    for (const entry of schedule.days[day]) {
      if (entry.kind !== 'study_window') continue;
      const mins = entryDurationMinutes(entry);
      if (mins <= 0) continue;
      dayMinutes += mins;
      if (entry.purpose === 'review') reviewMinutes += mins;
      else studyMinutes += mins;
    }
    if (dayMinutes > 0) daysWithStudy += 1;
  }

  return {
    studyMinutes,
    reviewMinutes,
    totalMinutes: studyMinutes + reviewMinutes,
    daysWithStudy,
  };
}

export function formatDurationPt(minutes: number): string {
  if (minutes <= 0) return '0 min';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h${String(m).padStart(2, '0')}`;
}

/** Copia os blocos de um dia útil para os demais dias de segunda a sexta no rascunho. */
export function copyDayToBusinessDays(schedule: WeeklySchedule, sourceDay: Weekday): WeeklySchedule {
  if (!BUSINESS_DAYS.includes(sourceDay)) return schedule;
  const sourceEntries = schedule.days[sourceDay];
  const nextDays: WeeklySchedule['days'] = { ...schedule.days };

  for (const day of BUSINESS_DAYS) {
    if (day === sourceDay) continue;
    nextDays[day] = sourceEntries.map((entry, index) => ({
      ...entry,
      id: `${day}-copy-${index}-${entry.kind}`,
    }));
  }

  return { ...schedule, days: nextDays };
}

const KIND_LABEL: Record<ScheduleEntry['kind'], string> = {
  class: 'aula', transport: 'deslocamento', meal: 'refeição', rest: 'descanso', study_window: 'estudo', unavailable: 'compromisso',
};

function describe(entry: ScheduleEntry): string {
  const name = entry.label.trim() || KIND_LABEL[entry.kind];
  return `"${name}" (${entry.start}–${entry.end})`;
}

/**
 * Primeiro problema que impede salvar a semana, já dizendo o dia e o bloco.
 * Antes a tela só dizia "janelas não podem sobrepor compromissos", e numa
 * semana de quarenta blocos a estudante tinha de abrir dia por dia para achar
 * qual dos dois horários estava em conflito.
 */
export function findScheduleProblem(
  schedule: WeeklySchedule,
  dayLabel: (day: Weekday) => string,
  ceiling: (day: Weekday) => string | undefined,
): string | null {
  for (const day of ALL_WEEKDAYS) {
    const entries = schedule.days[day];
    const name = dayLabel(day);
    const inverted = entries.find((entry) => entryDurationMinutes(entry) <= 0);
    if (inverted) return `${name}: ${describe(inverted)} termina antes de começar. O fim precisa ser posterior ao início.`;
    const limit = ceiling(day);
    if (limit) {
      const late = entries.find((entry) => entry.kind === 'study_window' && entry.end > (entry.purpose === 'review' ? '21:00' : limit));
      if (late) return `${name}: ${describe(late)} passa do limite. Estudo termina até ${limit} e revisão até 21:00 de segunda a sábado.`;
    }
    const sorted = [...entries].sort((a, b) => a.start.localeCompare(b.start));
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i - 1].end > sorted[i].start) return `${name}: ${describe(sorted[i - 1])} se sobrepõe a ${describe(sorted[i])}. Ajuste um dos horários.`;
    }
  }
  return null;
}

/** Minutos de estudo e revisão de um dia, para o cabeçalho do cartão. */
export function dayStudyMinutes(entries: ScheduleEntry[]): number {
  return entries.reduce((total, entry) => total + (entry.kind === 'study_window' ? entryDurationMinutes(entry) : 0), 0);
}

function fromMinutes(total: number): string {
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

/**
 * Horário sugerido para um bloco novo: logo depois do último bloco do dia,
 * com uma hora de duração e sem passar do teto. O valor fixo de antes
 * (14:40) caía em cima da aula ou do almoço já cadastrados e fazia o salvar
 * recusar a semana na primeira tentativa.
 */
export function nextSlotForDay(entries: ScheduleEntry[], fallback: { start: string; end: string }, ceiling?: string, minMinutes = 50): { start: string; end: string } {
  const ends = entries.map((entry) => toMinutes(entry.end)).filter((value): value is number => value !== null);
  if (ends.length === 0) return fallback;
  const start = Math.max(...ends);
  const limit = toMinutes(ceiling ?? '23:59') ?? 23 * 60 + 59;
  // Abaixo do mínimo do bloco o agendador não tira bloco nenhum da janela:
  // ela contaria tempo no resumo e daria zero de disponibilidade.
  if (start + minMinutes > limit) return fallback;
  return { start: fromMinutes(start), end: fromMinutes(Math.min(start + Math.max(60, minMinutes), limit)) };
}

/** O rascunho difere da semana salva? Compara só o que a estudante edita. */
export function scheduleDiffers(a: WeeklySchedule | undefined, b: WeeklySchedule | undefined): boolean {
  if (!a || !b) return false;
  const strip = (schedule: WeeklySchedule) => ALL_WEEKDAYS.map((day) => schedule.days[day].map(({ label, kind, start, end, purpose }) => [label, kind, start, end, purpose ?? '']));
  return JSON.stringify(strip(a)) !== JSON.stringify(strip(b));
}
