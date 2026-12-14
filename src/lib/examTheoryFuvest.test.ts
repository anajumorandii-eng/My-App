import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { fuvestDiscursiveThemes } from '../data/examTheory/fuvest/discursivas.ts';
import { theoryFor } from '../data/examTheory/index.ts';
import type { ChapterTheory } from '../data/examTheory/types.ts';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { FUVEST_2023_DIREITO_IDS } from '../data/discursiveFuvest2023.ts';
import { FUVEST_2024_DIREITO_IDS } from '../data/discursiveFuvest2024.ts';
import { FUVEST_2025_DIREITO_IDS } from '../data/discursiveFuvest2025.ts';
import { FUVEST_2026_DIREITO_IDS } from '../data/discursiveFuvest2026.ts';

const SUBJECTS = new Set(['Português', 'Geografia', 'História', 'Matemática']);
const caderno = [...FUVEST_2023_DIREITO_IDS, ...FUVEST_2024_DIREITO_IDS, ...FUVEST_2025_DIREITO_IDS, ...FUVEST_2026_DIREITO_IDS]
  .map((id) => discursiveQuestions.find((q) => q.id === id)!);

// "2026 p05" é a questão 05 de Português; "2025 g03", a G03. O código é lido
// do note ("Questão 05." / "Questão G03."), que vale também para as quatro de
// 2026 que já existiam com id antigo.
function idOf(code: string): string | undefined {
  const [year, q] = code.split(' ');
  const label = q.startsWith('p') ? q.slice(1) : q.toUpperCase();
  return caderno.find((d) => d.year === Number(year) && d.note?.startsWith(`Questão ${label}.`))?.id;
}

function mathOf(text: string): string[] {
  return [...text.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g)].map((m) => m[1] ?? m[2]);
}
function allText(t: ChapterTheory): string[] {
  return [t.howItFalls, t.explanation, ...(t.formulas ?? []).map((f) => f.meaning), ...t.applications, ...t.strategy,
    ...t.examples.flatMap((e) => [e.prompt, ...e.steps]), ...(t.discursive ? [t.discursive.prompt, ...t.discursive.modelAnswer, ...t.discursive.scoring] : []),
    ...t.traps.flatMap((x) => [x.trap, x.fix]), ...(t.patterns ?? []).flatMap((p) => [p.asks, ...p.solve, p.distractors])];
}

describe('teoria da Fuvest: discursivas do caderno de Direito', () => {
  it('está registrada para a Fuvest, só com discursivas', () => {
    const theory = theoryFor('fuvest');
    assert.ok(theory);
    assert.deepEqual(Object.keys(theory.chapters), []);
    assert.equal(theory.discursive, fuvestDiscursiveThemes);
  });

  it('cobre as quatro matérias do caderno, com ids únicos e anos que existem', () => {
    assert.deepEqual(new Set(fuvestDiscursiveThemes.map((t) => t.subject)), SUBJECTS);
    assert.equal(new Set(fuvestDiscursiveThemes.map((t) => t.id)).size, fuvestDiscursiveThemes.length);
    for (const t of fuvestDiscursiveThemes) for (const y of t.years) {
      assert.ok(caderno.some((q) => q.year === y && q.subject === t.subject), `${t.id}: ${y}`);
    }
  });

  it('os tipos de cobrança citam questões reais da matéria e cobrem as 88', () => {
    const cited = new Set<string>();
    for (const t of fuvestDiscursiveThemes) for (const p of t.patterns ?? []) {
      assert.ok(p.solve.length >= 1 && p.asks.length > 20 && p.distractors.length > 20, `${t.id}: ${p.title}`);
      for (const code of p.questions) {
        const id = idOf(code);
        assert.ok(id, `${t.id}: ${code} não existe`);
        assert.equal(caderno.find((q) => q.id === id)!.subject, t.subject, `${t.id}: ${code} é de outra matéria`);
        assert.ok(!cited.has(id!), `${code} citada duas vezes`);
        cited.add(id!);
      }
    }
    assert.deepEqual(caderno.map((q) => q.id).filter((id) => !cited.has(id)), [], 'questão do caderno sem tipo de cobrança');
  });

  it('cada tema é aprofundado, com discursiva de treino, e as fórmulas compilam', () => {
    for (const t of fuvestDiscursiveThemes) {
      assert.ok(t.explanation.length > 600, `${t.id}: explicação rasa`);
      assert.ok(t.applications.length >= 3 && t.strategy.length >= 2 && t.traps.length >= 2, t.id);
      assert.ok(t.examples.length >= 1 && t.examples.every((e) => e.steps.length >= 1), t.id);
      assert.ok(t.discursive && t.discursive.modelAnswer.length >= 2 && t.discursive.scoring.length >= 2, `${t.id}: discursiva`);
      for (const f of t.formulas ?? []) assert.doesNotThrow(() => katex.renderToString(f.tex, { throwOnError: true }), `${t.id}: ${f.tex}`);
      for (const tex of allText(t).flatMap(mathOf)) assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true }), `${t.id}: $${tex}$`);
    }
  });
});
