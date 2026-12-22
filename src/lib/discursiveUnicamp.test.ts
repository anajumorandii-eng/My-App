import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { unicampExpectedChecks } from '../data/unicampExpectedChecks.ts';

// A Unicamp divide a 2ª fase em cadernos: o 1º dia é comum e o 2º depende da
// área. O id leva o caderno porque a numeração recomeça em cada um.
const cadernos: [string, number][] = [['2027_d1', 10], ['2027_bio', 18], ['2026_d1', 10], ['2026_bio', 18], ['2025_d1', 10], ['2025_bio', 20], ['2024_d1', 10], ['2024_bio', 20], ['2023_d1', 10], ['2023_bio', 20], ['2022_d1', 10], ['2022_bio', 22], ['2021_d1', 10], ['2021_bio', 22], ['2020_d1', 10], ['2020_bio', 22]];

for (const [caderno, total] of cadernos) describe(`discursivas Unicamp ${caderno}`, () => {
  const banco = discursiveQuestions.filter((q) => q.id.startsWith(`disc_unicamp_${caderno}_q`));
  it('traz o caderno inteiro, sem id repetido', () => {
    assert.deepEqual(banco.map((q) => q.id), Array.from({ length: total }, (_, i) => `disc_unicamp_${caderno}_q${String(i + 1).padStart(2, '0')}`));
  });
  it('cada item tem resposta e critérios, e cada figura existe no disco', () => {
    for (const q of banco) {
      assert.equal(q.board, 'Unicamp / Comvest', q.id);
      assert.equal(q.subItems?.length, 2, q.id);
      assert.equal(q.modelAnswer.length, 2, q.id);
      assert.equal(unicampExpectedChecks[q.id]?.length, 2, q.id);
      for (const item of unicampExpectedChecks[q.id]) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
      for (const f of q.figures ?? []) assert.ok(existsSync(`public${f.url}`), f.url);
      assert.ok(q.sourceUrl?.includes('comvest.unicamp.br'), `${q.id} sem link do caderno`);
    }
  });
});

it('todo critério da Unicamp aponta para uma questão do banco', () => {
  const ids = new Set(discursiveQuestions.map((q) => q.id));
  for (const id of Object.keys(unicampExpectedChecks)) assert.ok(ids.has(id), id);
});
