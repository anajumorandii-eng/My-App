import assert from 'node:assert/strict';
import test from 'node:test';
import { calculate, clock, formatResult, topicForNotebook } from './notebookTools';

test('calculadora: precedência, parênteses, vírgula e funções em graus', () => {
  assert.equal(calculate('2+3×4'), 14);
  assert.equal(calculate('(2+3)*4'), 20);
  assert.equal(calculate('2^3^2'), 512);
  assert.equal(calculate('1,5*2'), 3);
  assert.equal(calculate('-3+5'), 2);
  assert.equal(calculate('50%*80'), 40);
  assert.equal(calculate('raiz(16)+log(100)'), 6);
  assert.ok(Math.abs(calculate('sen(30)')! - 0.5) < 1e-12);
  assert.equal(formatResult(calculate('0,1+0,2')!), '0,3');
});

test('calculadora: expressão quebrada devolve null, nunca executa código', () => {
  for (const bad of ['', '2+', '(2', 'alert(1)', '2)', '1/0', 'constructor', 'constructor(1)', 'toString(2)']) assert.equal(calculate(bad), null, bad);
});

test('relógio do foco', () => {
  assert.equal(clock(25 * 60), '25:00');
  assert.equal(clock(61), '01:01');
  assert.equal(clock(-5), '00:00');
});

test('tópico do caderno: mesma matéria e palavra em comum, senão nenhum', () => {
  const topics = [
    { id: 'b1', name: 'Citologia: organelas', subject: 'Biologia' },
    { id: 'b2', name: 'Genética mendeliana', subject: 'Biologia' },
    { id: 'f1', name: 'Genética de populações', subject: 'Física' },
  ];
  assert.equal(topicForNotebook({ title: 'Genética — 2ª lei mendeliana', subject: 'Biologia' }, topics)?.id, 'b2');
  assert.equal(topicForNotebook({ title: 'Rascunho', subject: 'Biologia' }, topics), null);
  assert.equal(topicForNotebook({ title: 'Genética', subject: '' }, topics), null);
});
