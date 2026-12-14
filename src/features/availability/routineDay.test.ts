import { describe, expect, it } from 'vitest';
import { routineStudyPlan, weekdayOf } from './routineDay';
import { createInitialWeeklySchedule } from './weeklyScheduleSeed';
import type { ScheduleException } from './types';

const schedule = createInitialWeeklySchedule('2026-12-14T12:00:00Z');

it('14/12/2026 é segunda-feira', () => {
  expect(weekdayOf('2026-12-14')).toBe('monday');
});

it('o dia da rotina traz os compromissos e as janelas em ordem de horário', () => {
  const plan = routineStudyPlan(schedule, '2026-12-14');
  const day = plan.days['2026-12-14'];
  expect(day.title.startsWith('Segunda-feira')).toBe(true);
  expect(day.blocks.length).toBe(schedule.days.monday.length);
  const starts = day.blocks.map((b) => b.start);
  expect(starts).toEqual([...starts].sort());
  expect(day.blocks.some((b) => b.activity.startsWith('Janela de estudo'))).toBe(true);
});

it('janela de revisão abre o caderno de erros', () => {
  const custom = { ...schedule, days: { ...schedule.days, monday: [{ id: 'r', label: 'Revisão', kind: 'study_window' as const, start: '20:30', end: '21:00', purpose: 'review' as const }] } };
  const block = routineStudyPlan(custom, '2026-12-14').days['2026-12-14'].blocks[0];
  expect(block.resource).toBe('erros');
  expect(block.activity).toMatch(/30 min/);
});

it('dia indisponível na Agenda fica sem blocos e explica o motivo', () => {
  const exception: ScheduleException = { localDate: '2026-12-14', timeZone: 'America/Sao_Paulo', reason: 'holiday', operation: 'day_unavailable', updatedAt: '2026-12-01T00:00:00Z' };
  const day = routineStudyPlan(schedule, '2026-12-14', exception).days['2026-12-14'];
  expect(day.blocks.length).toBe(0);
  expect(day.kind).toBe('rest');
  expect(day.notes?.[0] ?? '').toMatch(/feriado/);
});
