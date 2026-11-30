import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { GENERAL_READING, READING_IDENTITIES, readingIdentity, readingSubjectKey } from './readingIdentity';

// As três páginas da leitura, em studyReader.css.
const PAGES = { paper: '#F6F2E9', sage: '#E7ECDF', night: '#1D2B26' };
const luminance = (hex: string) => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test('o destaque de cada matéria é legível nas três páginas', () => {
  for (const identity of [GENERAL_READING, ...Object.values(READING_IDENTITIES)]) {
    // O destaque colore texto pequeno (o selo do tipo de material e os
    // verbos da capa); por isso a régua é a de texto normal, 4,5:1.
    assert.ok(contrast(identity.accent, PAGES.paper) >= 4.5, `${identity.key} no marfim`);
    assert.ok(contrast(identity.accent, PAGES.sage) >= 4.5, `${identity.key} na sálvia`);
    assert.ok(contrast(identity.accentNight, PAGES.night) >= 4.5, `${identity.key} no noturno`);
  }
});

test('nenhuma matéria repete a frase, a nota ou os verbos de outra', () => {
  const all = Object.values(READING_IDENTITIES);
  // Literatura herda a nota original de propósito: ela nasceu na proposta de
  // Literatura aprovada.
  const others = all.filter(identity => identity.key !== 'literatura');
  assert.equal(new Set(all.map(i => i.deck)).size, all.length);
  assert.equal(new Set(others.map(i => i.note.join())).size, others.length);
  assert.equal(new Set(all.map(i => i.verbs.join())).size, all.length);
  assert.equal(new Set(all.map(i => i.accent)).size, all.length);
  assert.ok(others.every(identity => identity.accent !== GENERAL_READING.accent), 'só Literatura divide o vinho com a leitura geral');
});

test('o ateliê de Redação grava a matéria como Redação, qualquer que seja o tema', () => {
  // A revisão da PR apontou que o ateliê gravava "Língua Portuguesa" com o
  // tema no tópico: com o tema preenchido, a redação abria como Gramática.
  const source = readFileSync(new URL('../views/Redacao.tsx', import.meta.url), 'utf8');
  const subject = /data-study-export data-print-subject="([^"]+)"/.exec(source)?.[1];
  assert.equal(readingSubjectKey(subject), 'redacao');
});

test('toda matéria dos resumos tem identidade própria', () => {
  const chapters = JSON.parse(readFileSync(new URL('../data/deepSummaryContent.json', import.meta.url), 'utf8')) as { subject: string }[];
  for (const subject of new Set(chapters.map(chapter => chapter.subject))) {
    assert.ok(readingSubjectKey(subject), `sem identidade: ${subject}`);
  }
});

test('reconhece os nomes que os materiais usam para a mesma matéria', () => {
  assert.equal(readingSubjectKey('Língua Portuguesa'), 'portugues');
  assert.equal(readingSubjectKey('Gramática'), 'portugues');
  assert.equal(readingSubjectKey('Língua Inglesa'), 'ingles');
  assert.equal(readingSubjectKey('  química '), 'quimica');
  assert.equal(readingSubjectKey('Redação'), 'redacao');
  assert.equal(readingIdentity('Manual do app'), GENERAL_READING);
  assert.equal(readingIdentity(undefined), GENERAL_READING);
});
