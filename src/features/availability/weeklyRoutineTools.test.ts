import { describe, expect, it } from 'vitest';
import { createCourseRoutine } from './courseRoutine';
import { createInitialWeeklySchedule } from './weeklyScheduleSeed';
import { copyDayToBusinessDays, dayStudyMinutes, findScheduleProblem, formatDurationPt, nextSlotForDay, scheduleDiffers, summarizeWeeklyStudy } from './weeklyRoutineTools';
import type { ScheduleEntry, Weekday, WeeklySchedule } from './types';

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

describe('refino da montagem da rotina', () => {
  const labels = (day: Weekday) => ({ monday: 'Segunda-feira', tuesday: 'Terça-feira', wednesday: 'Quarta-feira', thursday: 'Quinta-feira', friday: 'Sexta-feira', saturday: 'Sábado', sunday: 'Domingo' })[day];
  const ceiling = (day: Weekday) => (day === 'sunday' ? undefined : '20:30');
  const empty = (): WeeklySchedule => {
    const base = createInitialWeeklySchedule('2026-12-16T12:00:00Z');
    return { ...base, days: { monday: [], tuesday: [], wednesday: [], thursday: [], friday: [], saturday: [], sunday: [] } };
  };
  const e = (id: string, kind: ScheduleEntry['kind'], start: string, end: string, label = id): ScheduleEntry => ({ id, kind, start, end, label });

  it('nomeia o dia e os dois blocos que se sobrepõem', () => {
    const s = empty();
    s.days.tuesday = [e('a', 'class', '08:00', '12:00', 'Aula'), e('b', 'study_window', '11:30', '13:00', 'Química')];
    expect(findScheduleProblem(s, labels, ceiling)).toBe('Terça-feira: "Aula" (08:00–12:00) se sobrepõe a "Química" (11:30–13:00). Ajuste um dos horários.');
  });

  it('aponta o bloco invertido e o estudo depois do teto', () => {
    const s = empty();
    s.days.friday = [e('x', 'study_window', '15:00', '14:00', '')];
    expect(findScheduleProblem(s, labels, ceiling)).toMatch(/^Sexta-feira: "estudo" \(15:00–14:00\) termina antes/);
    s.days.friday = [e('x', 'study_window', '19:00', '21:00', 'Física')];
    expect(findScheduleProblem(s, labels, ceiling)).toMatch(/passa do limite/);
    s.days.friday = [{ ...e('x', 'study_window', '20:30', '21:00', 'Revisão'), purpose: 'review' }];
    expect(findScheduleProblem(s, labels, ceiling)).toBeNull();
  });

  it('sugere o bloco novo depois do último e respeita o teto', () => {
    const fallback = { start: '14:40', end: '20:30' };
    expect(nextSlotForDay([], fallback, '20:30')).toEqual(fallback);
    expect(nextSlotForDay([e('a', 'class', '07:00', '13:45')], fallback, '20:30')).toEqual({ start: '13:45', end: '14:45' });
    expect(nextSlotForDay([e('a', 'class', '07:00', '19:40')], fallback, '20:30')).toEqual({ start: '19:40', end: '20:30' });
    // 20 min sobrando não comportam um bloco de 50 (nem de 25): não sugere janela inútil.
    expect(nextSlotForDay([e('a', 'class', '07:00', '20:10')], fallback, '20:30')).toEqual(fallback);
    expect(nextSlotForDay([e('a', 'class', '07:00', '20:00')], fallback, '20:30', 25)).toEqual({ start: '20:00', end: '20:30' });
  });

  it('soma o estudo do dia e detecta rascunho alterado', () => {
    expect(dayStudyMinutes([e('a', 'class', '08:00', '12:00'), e('b', 'study_window', '14:00', '15:30')])).toBe(90);
    const a = empty(); const b = empty();
    expect(scheduleDiffers(a, b)).toBe(false);
    b.days.monday = [e('a', 'study_window', '14:00', '15:00')];
    expect(scheduleDiffers(a, b)).toBe(true);
  });
});
