import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fuvest2026Discursive, FUVEST_2026_DIREITO_IDS } from '../data/discursiveFuvest2026.ts';
import { fuvest2025Discursive, FUVEST_2025_DIREITO_IDS } from '../data/discursiveFuvest2025.ts';
import { fuvest2024Discursive, FUVEST_2024_DIREITO_IDS } from '../data/discursiveFuvest2024.ts';
import { fuvest2023Discursive, FUVEST_2023_DIREITO_IDS } from '../data/discursiveFuvest2023.ts';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { fuvestCiencias2022Discursive, FUVEST_2022_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2022.ts';
import { fuvestCiencias2023Discursive, FUVEST_2023_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2023.ts';
import { fuvestCiencias2024Discursive, FUVEST_2024_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2024.ts';
import { fuvestCiencias2025Discursive, FUVEST_2025_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2025.ts';
import { fuvestCiencias2026Discursive, FUVEST_2026_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2026.ts';
import { fuvest2019Discursive, FUVEST_2019_GERAL_IDS } from '../data/discursiveFuvest2019.ts';
import { fuvestCiencias2019Discursive, FUVEST_2019_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2019.ts';
import { fuvest2020Discursive, FUVEST_2020_GERAL_IDS } from '../data/discursiveFuvest2020.ts';
import { fuvestCiencias2020Discursive, FUVEST_2020_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2020.ts';
import { fuvest2021Discursive, FUVEST_2021_GERAL_IDS } from '../data/discursiveFuvest2021.ts';
import { fuvestCiencias2021Discursive, FUVEST_2021_CIENCIAS_IDS } from '../data/discursiveFuvestCiencias2021.ts';
import { fuvestComplementoDiscursive, FUVEST_COMPLEMENTO_IDS } from '../data/discursiveFuvestComplemento.ts';
import { fuvest2022Discursive, FUVEST_2022_GERAL_IDS } from '../data/discursiveFuvest2022.ts';
import { fuvestGeralExpectedChecks } from '../data/fuvestGeralExpectedChecks.ts';
import { fuvestCienciasExpectedChecks } from '../data/fuvestCienciasExpectedChecks.ts';
import { fuvestExpectedChecks } from '../data/fuvestExpectedChecks.ts';
import { discursiveMaxScore } from './discursiveScale.ts';

const cadernos = [
  [2026, FUVEST_2026_DIREITO_IDS, fuvest2026Discursive],
  [2025, FUVEST_2025_DIREITO_IDS, fuvest2025Discursive],
  [2024, FUVEST_2024_DIREITO_IDS, fuvest2024Discursive],
  [2023, FUVEST_2023_DIREITO_IDS, fuvest2023Discursive],
] as const;

for (const [ano, FUVEST_2026_DIREITO_IDS, fuvest2026Discursive] of cadernos)
describe(`discursivas Fuvest ${ano} — caderno de Direito`, () => {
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
    for (const q of caderno) {
      if (!q) continue;
      assert.equal(q.modelAnswer.length, q.subItems?.length, q.id);
      const checks = fuvestExpectedChecks[q.id];
      assert.equal(checks.length, q.subItems?.length, q.id);
      for (const item of checks) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
    }
  });

  it('não reproduz imagem de terceiros: figura nenhuma, e o enunciado descreve as que a prova traz', () => {
    for (const q of fuvest2026Discursive) {
      assert.equal(q.figures, undefined, q.id);
      // A nota diz quando houve imagem fora do caderno; o enunciado precisa descrevê-la.
      if (/não foi reproduzid|não foram reproduzid/.test(q.note ?? '')) assert.match(q.prompt, /\[/, q.id);
    }
  });
});

const ciencias = [
  [2019, FUVEST_2019_CIENCIAS_IDS, fuvestCiencias2019Discursive],
  [2020, FUVEST_2020_CIENCIAS_IDS, fuvestCiencias2020Discursive],
  [2021, FUVEST_2021_CIENCIAS_IDS, fuvestCiencias2021Discursive],
  [2022, FUVEST_2022_CIENCIAS_IDS, fuvestCiencias2022Discursive],
  [2023, FUVEST_2023_CIENCIAS_IDS, fuvestCiencias2023Discursive],
  [2024, FUVEST_2024_CIENCIAS_IDS, fuvestCiencias2024Discursive],
  [2025, FUVEST_2025_CIENCIAS_IDS, fuvestCiencias2025Discursive],
  [2026, FUVEST_2026_CIENCIAS_IDS, fuvestCiencias2026Discursive],
] as const;

for (const [ano, ids, novas] of ciencias)
describe(`discursivas Fuvest ${ano} — Biologia, Física e Química`, () => {
  const byId = new Map(discursiveQuestions.map((q) => [q.id, q]));
  const caderno = ids.map((id) => byId.get(id));

  it('traz as 18 questões, seis de cada disciplina, todas no Treino de 2ª Fase', () => {
    assert.equal(new Set(ids).size, 18);
    caderno.forEach((q, i) => assert.ok(q, ids[i]));
    for (const q of novas) assert.ok((ids as readonly string[]).includes(q.id), q.id);
    const n = (s: string) => caderno.filter((q) => q?.subject === s).length;
    assert.deepEqual([n('Biologia'), n('Física'), n('Química')], [6, 6, 6]);
    for (const q of caderno) assert.deepEqual([q?.board, q?.year], ['Fuvest', ano]);
  });

  it('cada item tem resposta-modelo na ordem das letras e a lista do corretor', () => {
    for (const q of caderno) {
      if (!q) continue;
      const letras = q.subItems?.map((s) => s.letter) ?? [];
      assert.deepEqual(letras, ['a', 'b', 'c'].slice(0, letras.length), q.id);
      assert.equal(q.modelAnswer.length, letras.length, q.id);
      q.modelAnswer.forEach((m, i) => assert.ok(m.startsWith(`Item ${letras[i]}: `), q.id));
      const checks = fuvestCienciasExpectedChecks[q.id];
      assert.equal(checks?.length, letras.length, q.id);
      for (const item of checks) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
    }
  });

  it('toda figura existe no repositório e tem descrição', () => {
    for (const q of caderno) for (const f of q?.figures ?? []) {
      assert.ok(existsSync(`public${f.url.slice(f.url.indexOf('/question-media/'))}`), f.url);
      assert.ok(f.alt.length > 40, q?.id);
    }
  });
});

it('a lista do corretor de Ciências cobre exatamente os cadernos transcritos', () => {
  assert.deepEqual(Object.keys(fuvestCienciasExpectedChecks).sort(), ciencias.flatMap(([, ids]) => [...ids]).sort());
});

it('a lista do corretor da Fuvest cobre exatamente os cadernos transcritos', () => {
  assert.deepEqual(Object.keys(fuvestExpectedChecks).sort(), cadernos.flatMap(([, ids]) => [...ids]).sort());
});

it('escala da nota por banca: Famerp e Unicamp 4, Fuvest 5, e nenhuma inventada para as outras', () => {
  assert.equal(discursiveMaxScore('Famerp'), 4);
  assert.equal(discursiveMaxScore('Fuvest'), 5);
  assert.equal(discursiveMaxScore('Unicamp / Comvest'), 4);
  assert.equal(discursiveMaxScore('Unesp / Vunesp'), null);
});

// Anos que entraram com a prova inteira: Português e as três matérias do 2º
// dia que não estão no arquivo de Ciências.
const gerais = [
  [2019, FUVEST_2019_GERAL_IDS, fuvest2019Discursive],
  [2020, FUVEST_2020_GERAL_IDS, fuvest2020Discursive],
  [2021, FUVEST_2021_GERAL_IDS, fuvest2021Discursive],
  [2022, FUVEST_2022_GERAL_IDS, fuvest2022Discursive],
] as const;

for (const [ano, ids, lista] of gerais)
describe(`discursivas Fuvest ${ano} — Português, Matemática, Geografia e História`, () => {
  const byId = new Map(discursiveQuestions.map((q) => [q.id, q]));

  it('traz 10 de Português e 6 de cada uma das outras, todas no banco', () => {
    assert.equal(new Set(ids).size, 28);
    const n = (s: string) => ids.filter((id) => byId.get(id)?.subject === s && byId.get(id)?.year === ano).length;
    assert.deepEqual([n('Português'), n('Matemática'), n('Geografia'), n('História')], [10, 6, 6, 6]);
  });

  it('cada item tem resposta-modelo e critérios, e as figuras existem com descrição', () => {
    for (const q of lista) {
      assert.equal(q.modelAnswer.length, q.subItems?.length, q.id);
      const checks = fuvestGeralExpectedChecks[q.id];
      assert.equal(checks?.length, q.subItems?.length, q.id);
      for (const item of checks) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 1), q.id);
      for (const f of q.figures ?? []) {
        assert.ok(existsSync(new URL(`../../public${new URL(f.url, 'http://x').pathname}`, import.meta.url)), f.url);
        assert.ok(f.alt.length > 40, q.id);
      }
      if (/não foi reproduzid|não foram reproduzid/.test(q.note ?? '')) assert.match(q.prompt, /\[/, q.id);
    }
  });
});

it('os critérios das provas completas cobrem exatamente as questões delas', () => {
  assert.deepEqual(Object.keys(fuvestGeralExpectedChecks).sort(), [...gerais.flatMap(([, ids]) => [...ids]), ...FUVEST_COMPLEMENTO_IDS].sort());
});

describe('discursivas Fuvest 2023 a 2026 — o que faltava do 2º dia', () => {
  it('com o complemento, todo ano de 2019 a 2026 tem as 46 questões da prova', () => {
    assert.equal(new Set(FUVEST_COMPLEMENTO_IDS).size, 23);
    for (let ano = 2019; ano <= 2026; ano += 1) {
      const n = (s: string) => discursiveQuestions.filter((q) => q.board === 'Fuvest' && q.year === ano && q.subject === s).length;
      assert.deepEqual(
        ['Português', 'Matemática', 'Geografia', 'História', 'Biologia', 'Física', 'Química'].map(n),
        [10, 6, 6, 6, 6, 6, 6], String(ano),
      );
    }
  });

  it('cada item tem resposta-modelo e critérios, e as figuras existem com descrição', () => {
    for (const q of fuvestComplementoDiscursive) {
      assert.equal(q.modelAnswer.length, q.subItems?.length, q.id);
      const checks = fuvestGeralExpectedChecks[q.id];
      assert.equal(checks?.length, q.subItems?.length, q.id);
      for (const item of checks) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 1), q.id);
      for (const f of q.figures ?? []) {
        assert.ok(existsSync(new URL(`../../public${new URL(f.url, 'http://x').pathname}`, import.meta.url)), f.url);
        assert.ok(f.alt.length > 40, q.id);
      }
      if (/não foi reproduzid|não foram reproduzid/.test(q.note ?? '')) assert.match(q.prompt, /\[/, q.id);
    }
  });
});
