import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { unespExpectedChecks } from '../data/unespExpectedChecks.ts';

// Edições completas: 24 questões no 1º dia e 12 de Linguagens no 2º.
const porMateria: Record<string, number> = {
  História: 4, Geografia: 4, Filosofia: 4, Biologia: 3, Química: 3, Física: 3, Matemática: 3, Português: 8, Inglês: 4,
};

for (const ano of [2026, 2025, 2024, 2020, 2019]) describe(`discursivas Unesp ${ano}`, () => {
  const banco = discursiveQuestions.filter((q) => q.board === 'Unesp / Vunesp' && q.year === ano);
  it('traz as 36 questões, na divisão da prova, sem id repetido', () => {
    assert.equal(banco.length, 36);
    assert.equal(new Set(banco.map((q) => q.id)).size, 36);
    for (const [materia, n] of Object.entries(porMateria))
      assert.equal(banco.filter((q) => q.subject === materia).length, n, materia);
  });
  it('cada item tem resposta e critérios, e cada figura existe no disco', () => {
    for (const q of banco) {
      const n = q.subItems?.length;
      assert.equal(q.modelAnswer.length, n, q.id);
      assert.equal(unespExpectedChecks[q.id]?.length, n, q.id);
      for (const item of unespExpectedChecks[q.id]) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
      for (const f of q.figures ?? []) assert.ok(existsSync(`public${f.url}`), f.url);
      assert.ok(q.sourceUrl, `${q.id} sem link do caderno`);
    }
  });
});

it('todo critério da Unesp aponta para uma questão do banco', () => {
  const ids = new Set(discursiveQuestions.map((q) => q.id));
  for (const id of Object.keys(unespExpectedChecks)) assert.ok(ids.has(id), id);
});
