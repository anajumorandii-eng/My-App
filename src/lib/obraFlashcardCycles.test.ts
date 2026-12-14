import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { OBRA_DECK_CYCLES, deckWorksForCycle } from './obraFlashcardCycles';
import { SEED_EXAM_REQUIREMENTS, ALL_SEED_WORKS } from '../../server/literary/seedCatalog';

const deck = JSON.parse(readFileSync('public/flashcards/obras.json', 'utf8')) as { work: string }[];
const deckWorks = [...new Set(deck.map((c) => c.work))];

test('todo título mapeado existe no baralho', () => {
  for (const work of Object.keys(OBRA_DECK_CYCLES)) assert.ok(deckWorks.includes(work), work);
});

test('os ciclos mapeados conferem com as exigências oficiais do catálogo', () => {
  const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const alias: Record<string, string> = { caminhodaspedras: 'caminhodepedras' };
  for (const [work, cycles] of Object.entries(OBRA_DECK_CYCLES)) {
    const key = alias[norm(work)] ?? norm(work);
    const seed = ALL_SEED_WORKS.find((w) => norm(w.title) === key);
    assert.ok(seed, `${work} não está no catálogo`);
    const official = [...new Set(SEED_EXAM_REQUIREMENTS.filter((r) => r.workId === seed!.id).map((r) => r.examCycle))].sort();
    assert.deepEqual([...cycles].sort(), official, work);
  }
});

test('obras de listas antigas não entram em nenhum ciclo', () => {
  assert.deepEqual(deckWorksForCycle(['O Ateneu', 'Dom Casmurro'], '2029'), ['Dom Casmurro']);
  assert.deepEqual(deckWorksForCycle(['Dom Casmurro'], '2027'), []);
});
