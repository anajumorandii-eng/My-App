import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { interactiveSummaries } from '../data/interactiveSummaries';
import painted from './readingChapterArt.data.json';
import { readingChapterArt, SCULPTED } from './readingChapterArt';

const publicDir = join(process.cwd(), 'public');

test('toda ilustração de abertura apontada existe', () => {
  for (const { id } of interactiveSummaries) {
    const art = readingChapterArt(id);
    if (art) assert.ok(existsSync(join(publicDir, art)), `${id}: ${art}`);
  }
});

test('a lista e a pasta de aquarelas são a mesma, e cada uma tem capítulo', () => {
  // Arquivo fora da lista pesa no app sem nunca aparecer; id sem capítulo também.
  const files = readdirSync(join(publicDir, 'reading/aquarelas')).map(name => name.replace(/\.webp$/, '')).sort();
  assert.deepEqual([...painted].sort(), files);
  const ids = new Set(interactiveSummaries.map(summary => summary.id));
  assert.deepEqual(painted.filter(id => !ids.has(id)), []);
});

test('cada escultura da lista abre um capítulo de Biologia que existe', () => {
  // Um id digitado errado não quebra nada: o capítulo só volta à capa da matéria, calado.
  const ids = new Set(interactiveSummaries.map(summary => summary.id));
  assert.deepEqual(Object.keys(SCULPTED).filter(id => !ids.has(id.startsWith('bio-') ? id : `summary-biologia-${id}`)), []);
});

test('capítulo sem arte própria não recebe a de outro', () => {
  assert.equal(readingChapterArt('summary-fisica-inexistente'), undefined);
  assert.equal(readingChapterArt(undefined), undefined);
});
