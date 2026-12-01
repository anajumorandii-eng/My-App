import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fuvest2026Discursive, FUVEST_2026_DIREITO_IDS } from '../data/discursiveFuvest2026.ts';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { fuvestExpectedChecks } from '../data/fuvestExpectedChecks.ts';
import { discursiveMaxScore } from './discursiveScale.ts';

describe('discursivas Fuvest 2026 — caderno de Direito', () => {
  const byId = new Map(discursiveQuestions.map((q) => [q.id, q]));
  const caderno = FUVEST_2026_DIREITO_IDS.map((id) => byId.get(id));

  it('traz as 22 questões do caderno, todas no banco do Treino de 2ª Fase', () => {
    assert.equal(new Set(FUVEST_2026_DIREITO_IDS).size, 22);
    caderno.forEach((q, i) => assert.ok(q, FUVEST_2026_DIREITO_IDS[i]));
    for (const q of fuvest2026Discursive) assert.ok((FUVEST_2026_DIREITO_IDS as readonly string[]).includes(q.id), q.id);
  });

  it('segue o Guia de Carreiras: 10 de Português no 1º dia e 4 de Geografia, História e Matemática no 2º', () => {
    const n = (s: string) => caderno.filter((q) => q?.subject === s).length;
    assert.deepEqual([n('Português'), n('Geografia'), n('História'), n('Matemática')], [10, 4, 4, 4]);
    for (const q of caderno) assert.equal(q?.board, 'Fuvest');
  });

  it('cada item tem resposta-modelo e a lista do corretor, um bloco por item', () => {
    assert.deepEqual(Object.keys(fuvestExpectedChecks).sort(), [...FUVEST_2026_DIREITO_IDS].sort());
    for (const q of caderno) {
      if (!q) continue;
      assert.equal(q.modelAnswer.length, q.subItems?.length, q.id);
      const checks = fuvestExpectedChecks[q.id];
      assert.equal(checks.length, q.subItems?.length, q.id);
      for (const item of checks) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
    }
  });

  it('não reproduz imagem de terceiros: figura nenhuma, e o enunciado descreve as que a prova traz', () => {
    for (const q of fuvest2026Discursive) assert.equal(q.figures, undefined, q.id);
    for (const id of ['disc_fuvest_2026_p06', 'disc_fuvest_2026_p08', 'disc_fuvest_2026_p10', 'disc_fuvest_2026_g01', 'disc_fuvest_2026_g02', 'disc_fuvest_2026_g04']) {
      assert.match(byId.get(id)!.prompt, /\[/, id);
    }
  });
});

it('escala da nota por banca: Famerp 4, Fuvest 5, e nenhuma inventada para as outras', () => {
  assert.equal(discursiveMaxScore('Famerp'), 4);
  assert.equal(discursiveMaxScore('Fuvest'), 5);
  assert.equal(discursiveMaxScore('Unicamp / Comvest'), null);
});
