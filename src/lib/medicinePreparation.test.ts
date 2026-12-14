import assert from 'node:assert/strict';
import test from 'node:test';
import { medicineErrorsPath, medicinePreparation, medicineReviewPath, medicineTargets } from './medicinePreparation';
import type { StudentGoals } from '../types';

test('only active Medicina preferences appear, in weight order', () => {
  const goals: StudentGoals = {
    primaryGoal: 'Medicina', secondaryGoals: [], boardWeights: [
      { board: 'FAMERP', weight: 0.2, phaseFocus: 'ambas' },
      { board: 'UNIFESP', weight: 0.6, phaseFocus: '2a-fase' },
      { board: 'Fuvest', weight: 1, phaseFocus: 'ambas' },
    ],
  };
  assert.deepEqual(medicineTargets(goals).map(({ board }) => board), ['Unifesp', 'Famerp']);
  assert.deepEqual(medicineTargets({ ...goals, primaryGoal: 'Direito' }), []);
  assert.deepEqual(medicineTargets({ ...goals, boardWeights: goals.boardWeights.map((item) => ({ ...item, weight: 0 })) }), []);
});

test('Famerp recommends específicas between its verified days, Unifesp has two fronts', () => {
  assert.equal(medicinePreparation('Famerp', '2026-12-10').next.to, '/provas/famerp/simulado?formato=bloco');
  assert.equal(medicinePreparation('Famerp', '2026-12-11').next.to, '/treino-2a-fase?banca=Famerp');
  assert.equal(medicinePreparation('Unifesp', '2026-11-02').next.to, '/questoes?board=ENEM&timer=1');
  assert.equal(medicinePreparation('Unifesp', '2026-12-01').next.to, '/provas/unifesp/simulado?formato=bloco');
  assert.equal(medicinePreparation('Unifesp', '2026-12-01', '2a-fase').next.to, '/treino-2a-fase?banca=Unifesp');
});

test('a recommended revisita includes the board and exact error in the review workspace', () => {
  const id = 'relato/a&b';
  const review = new URL(medicineReviewPath('Famerp', id), 'https://crivo.test');
  const resource = new URL(review.searchParams.get('destino')!, review);
  const errors = new URL(medicineErrorsPath('Famerp', id), review);
  assert.equal(review.pathname, '/revisoes');
  assert.equal(review.searchParams.get('recurso'), 'fila');
  assert.equal(resource.pathname, '/fila');
  for (const path of [resource, errors]) {
    assert.equal(path.searchParams.get('banca'), 'Famerp');
    assert.equal(path.searchParams.get('registro'), id);
  }
});
