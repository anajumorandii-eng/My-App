import assert from 'node:assert/strict';
import test from 'node:test';
import { defaultExamCycle, resolveExamCycle, isKnownExamCycle, formatCycles } from './examCycle';

test('dezembro de 2026 e janeiro de 2027 ainda são o ciclo 2027', () => {
  assert.equal(defaultExamCycle(new Date(2026, 11, 14)), '2027');
  assert.equal(defaultExamCycle(new Date(2027, 0, 20)), '2027');
});

test('a partir de fevereiro, o ciclo passa a ser o do ano seguinte', () => {
  assert.equal(defaultExamCycle(new Date(2027, 1, 1)), '2028');
  assert.equal(defaultExamCycle(new Date(2028, 5, 1)), '2029');
});

test('fora da faixa publicada, fica no ciclo conhecido mais próximo', () => {
  assert.equal(defaultExamCycle(new Date(2024, 5, 1)), '2027');
  assert.equal(defaultExamCycle(new Date(2031, 5, 1)), '2029');
});

test('a escolha do Perfil vence a data; valor inválido é ignorado', () => {
  const dec = new Date(2026, 11, 14);
  assert.equal(resolveExamCycle('2028', dec), '2028');
  assert.equal(resolveExamCycle('2035', dec), '2027');
  assert.equal(resolveExamCycle(undefined, dec), '2027');
  assert.equal(isKnownExamCycle(2028), false);
});

test('formatCycles junta os ciclos sem repetir', () => {
  assert.equal(formatCycles(['2027', '2027']), 'ciclo 2027');
  assert.equal(formatCycles(['2029', '2027', '2028']), 'ciclos 2027, 2028 e 2029');
});
