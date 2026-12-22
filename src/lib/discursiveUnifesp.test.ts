import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { discursiveMaxScore, formatEstimate, gradingScale } from './discursiveScale.ts';
import { estimateScore, ratingFromScore } from './discursiveGrading.ts';
import { unifespExpectedChecks } from '../data/unifespExpectedChecks.ts';

// Edições completas: a prova tem 20 questões, 5 por matéria.
for (const ano of [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019]) describe(`discursivas Unifesp ${ano}`, () => {
  const banco = discursiveQuestions.filter((q) => q.board === 'Unifesp' && q.year === ano);
  it('traz as 20 questões, 5 de cada matéria, sem id repetido', () => {
    assert.equal(new Set(banco.map((q) => q.id)).size, 20);
    assert.equal(banco.length, 20);
    for (const s of ['Biologia', 'Química', 'Física', 'Matemática'])
      assert.equal(banco.filter((q) => q.subject === s).length, 5, s);
  });
  it('cada item tem resposta e critérios, e cada figura existe no disco', () => {
    for (const q of banco) {
      const n = q.subItems?.length;
      assert.equal(q.modelAnswer.length, n, q.id);
      assert.equal(unifespExpectedChecks[q.id]?.length, n, q.id);
      for (const item of unifespExpectedChecks[q.id]) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
      for (const f of q.figures ?? []) assert.ok(existsSync(`public${f.url}`), f.url);
    }
  });
});

it('todo critério da Unifesp aponta para uma questão do banco', () => {
  const ids = new Set(discursiveQuestions.map((q) => q.id));
  for (const id of Object.keys(unifespExpectedChecks)) assert.ok(ids.has(id), id);
});

it('sem escala publicada, a nota da correção guiada sai em porcentagem', () => {
  const max = discursiveMaxScore('Unifesp');
  assert.equal(max, null);
  const items = [
    { letter: 'a', checks: [{ text: 'x', verdict: 'completo' as const }] },
    { letter: 'b', checks: [{ text: 'y', verdict: 'faltou' as const }] },
  ];
  const score = estimateScore(items, gradingScale(max));
  assert.equal(formatEstimate(score, max), '50%');
  assert.equal(ratingFromScore(score, gradingScale(max)), 'mediano');
  assert.equal(formatEstimate(3.5, 4), '3,5 de 4');
});
