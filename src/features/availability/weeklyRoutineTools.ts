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
