import { describe, expect, it } from 'vitest';
import { createCourseRoutine } from './courseRoutine';
import { createInitialWeeklySchedule } from './weeklyScheduleSeed';
import { copyDayToBusinessDays, formatDurationPt, summarizeWeeklyStudy } from './weeklyRoutineTools';

describe('weeklyRoutineTools', () => {
  it('resume o tempo semanal de estudo e revisão do rascunho', () => {
    const routine = createCourseRoutine('2026-12-16T12:00:00Z');
    const summary = summarizeWeeklyStudy(routine);

    // Seg/Ter/Qua/Sex/Sáb: 120 + 60 + 45 = 225 min estudo + 30 min revisão (×5 = 1125 + 150)
    // Qui: 100 + 90 + 45 = 235 min estudo + 30 min revisão
    expect(summary.studyMinutes).toBe(1360);
    expect(summary.reviewMinutes).toBe(180);
    expect(summary.totalMinutes).toBe(1540);
    expect(summary.daysWithStudy).toBe(6);
    expect(formatDurationPt(summary.totalMinutes)).toBe('25h40');
    expect(formatDurationPt(180)).toBe('3h');
    expect(formatDurationPt(45)).toBe('45 min');
  });

  it('copia os horários de um dia útil para seg–sex preservando sábado e domingo', () => {
    const base = createInitialWeeklySchedule('2026-12-16T12:00:00Z');
    const copied = copyDayToBusinessDays(base, 'monday');

    expect(copied.days.monday).toEqual(base.days.monday);
    expect(copied.days.tuesday.map(({ label, start, end, kind }) => ({ label, start, end, kind })))
      .toEqual(base.days.monday.map(({ label, start, end, kind }) => ({ label, start, end, kind })));
    expect(copied.days.thursday.map(({ label, start, end, kind }) => ({ label, start, end, kind })))
      .toEqual(base.days.monday.map(({ label, start, end, kind }) => ({ label, start, end, kind })));
    expect(copied.days.tuesday[0].id).not.toBe(copied.days.monday[0].id);
    expect(copied.days.saturday).toEqual(base.days.saturday);
    expect(copied.days.sunday).toEqual(base.days.sunday);
  });
});
