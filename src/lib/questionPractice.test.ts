import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesDifficulty, orderForPractice, qualityFromAttempt } from './questionPractice';

test('filtra por dificuldade e "todas" deixa passar tudo', () => {
  assert.equal(matchesDifficulty({ difficulty: 'hard' }, 'hard'), true);
  assert.equal(matchesDifficulty({ difficulty: 'easy' }, 'hard'), false);
  assert.equal(matchesDifficulty({ difficulty: 'easy' }, 'all'), true);
});

test('ordena do fácil ao difícil mantendo a ordem do banco dentro do nível', () => {
  const qs = [{ id: 'h', difficulty: 'hard' }, { id: 'm1', difficulty: 'medium' }, { id: 'e', difficulty: 'easy' }, { id: 'm2', difficulty: 'medium' }];
  assert.deepEqual(orderForPractice(qs, 'progressiva').map(q => q.id), ['e', 'm1', 'm2', 'h']);
  assert.equal(orderForPractice(qs, 'banco'), qs);
});

test('acerto no chute não vale como acerto firme na revisão', () => {
  assert.equal(qualityFromAttempt(true, false), 4);
  assert.ok(qualityFromAttempt(true, true) < 3, 'abaixo do limiar que avança o intervalo');
  assert.equal(qualityFromAttempt(false, true), 1);
});
