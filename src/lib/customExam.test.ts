import assert from 'node:assert/strict';
import test from 'node:test';
import { pickCustomExam, scoreCustomExam } from './customExam';

const pool = Array.from({ length: 30 }, (_, i) => ({ id: `q${i}`, status: i === 3 ? 'annulled' : undefined }));

test('sorteio é reproduzível pela semente, sem anuladas e sem repetir', () => {
  const a = pickCustomExam(pool, 10, 42);
  assert.deepEqual(a, pickCustomExam(pool, 10, 42));
  assert.equal(new Set(a).size, 10);
  assert.ok(!a.includes('q3'));
  assert.equal(pickCustomExam(pool, 100, 1).length, 29);
});

test('relatório separa acerto firme de acerto no chute e ordena pelo tópico mais frágil', () => {
  const qs = [
    { id: 'a', topicId: 't1', correctOptionId: 'a' },
    { id: 'b', topicId: 't1', correctOptionId: 'a' },
    { id: 'c', topicId: 't2', correctOptionId: 'a' },
    { id: 'd', topicId: 't2', correctOptionId: 'a' },
  ];
  const report = scoreCustomExam(qs, { answers: { a: 'a', b: 'a', c: 'a', d: 'b' }, guesses: { c: true } });
  assert.deepEqual([report.firm, report.guessed, report.wrong, report.blank], [2, 1, 1, 0]);
  assert.equal(report.byTopic[0].topicId, 't2');
  assert.deepEqual(report.reviewIds, ['c', 'd']);
});
