import test from 'node:test';
import assert from 'node:assert/strict';
import { finishedCycleDate, lastPastExam, vestibularCalendar2026 } from '../data/examCalendar';
import { ENTRE_CICLOS, CONSOLIDACAO, currentStudyPhase } from './studyPhase';
import { buildRoadmap, roadmapEnd } from './studyRoadmap';
import type { StudentGoals } from '../types';

const ANTES = new Date(2026, 9, 1);
const NO_ULTIMO_DIA = new Date(2026, 11, 18);
const DEPOIS = new Date(2026, 11, 23);
const goals = (board: string): StudentGoals => ({ primaryGoal: 'Medicina', secondaryGoals: [], boardWeights: [{ board, weight: 1, phaseFocus: 'ambas' }] });

// O comportamento depois do ciclo é testado com as provas que existem hoje no
// arquivo; se entrar uma data nova, este aviso precisa sumir sozinho.
test('o ciclo só termina depois da última prova do calendário', () => {
  assert.equal(finishedCycleDate(ANTES), undefined);
  assert.equal(finishedCycleDate(NO_ULTIMO_DIA), undefined);
  const ultima = vestibularCalendar2026.map(({ date }) => date).sort().at(-1)!;
  assert.equal(finishedCycleDate(new Date(`${ultima}T00:00:00`)), undefined);
  const seguinte = new Date(`${ultima}T00:00:00`);
  seguinte.setDate(seguinte.getDate() + 1);
  assert.equal(finishedCycleDate(seguinte), ultima);
});

test('última prova da banca só existe quando já passou, e aceita a grafia do Perfil', () => {
  assert.equal(lastPastExam('Fuvest', ANTES), undefined);
  assert.equal(lastPastExam('FUVEST', new Date(2026, 10, 10))?.id, 'fuvest-1fase');
  assert.equal(lastPastExam('FAMERP', DEPOIS)?.date, '2026-12-11');
  assert.equal(lastPastExam('UFJF', DEPOIS), undefined);
});

test('depois da última prova a fase é "Entre ciclos", com o ritmo da consolidação', () => {
  const fase = currentStudyPhase(goals('Fuvest'), DEPOIS);
  assert.equal(fase, ENTRE_CICLOS);
  assert.equal(fase.id, CONSOLIDACAO.id);
  assert.equal(fase.reviewRatio, CONSOLIDACAO.reviewRatio);
  assert.equal(currentStudyPhase(goals('Fuvest'), new Date(2026, 11, 1)).id, 'reta_final');
});

test('o roteiro vai até a última prova; sem prova, cobre quatro semanas', () => {
  assert.equal(roadmapEnd(goals('Famerp'), ANTES).getTime(), new Date(2026, 11, 11).getTime());
  const semanas = buildRoadmap(goals('Famerp'), DEPOIS, roadmapEnd(goals('Famerp'), DEPOIS));
  assert.equal(semanas.length, 4);
  assert.ok(semanas.every(({ phase }) => phase.label === 'Entre ciclos'));
});

test('a semana da última prova continua na reta final, mesmo com a quinta-feira depois dela', () => {
  const [semana] = buildRoadmap(goals('Fuvest'), new Date(2026, 11, 7), new Date(2026, 11, 7));
  assert.deepEqual(semana.milestones.map(({ id }) => id), ['fuvest-2fase-d2']);
  assert.equal(semana.phase.id, 'reta_final');
});
