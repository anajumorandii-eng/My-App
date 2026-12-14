import test from 'node:test';
import assert from 'node:assert/strict';
import { inDays, todayLabel } from './dayLabels';

test('inDays diz hoje e amanhã em vez de "em 0 dias"', () => {
  assert.equal(inDays(0), 'hoje');
  assert.equal(inDays(1), 'amanhã');
  assert.equal(inDays(12), 'em 12 dias');
});

test('todayLabel só põe maiúscula na primeira letra', () => {
  assert.equal(todayLabel(new Date('2026-12-12T15:00:00Z')), 'Sábado, 12 de dezembro');
});
