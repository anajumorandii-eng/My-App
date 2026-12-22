import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import katex from 'katex';
import type { Question } from '../types.ts';
import { boardPriorities } from './boardPrep.ts';
import { unifespDiscursiveThemes, unifespEssayModels, unifespPatterns, unifespTheory } from '../data/examTheory/unifesp/index.ts';
import { unifespDiscursiveIndex } from '../data/examTheory/unifesp/provas.ts';
import type { ChapterTheory } from '../data/examTheory/types.ts';
import { medicineEssayGuides } from '../data/vunespMedicineEssayGuide.ts';

const bank = JSON.parse(readFileSync(new URL('../../public/questions.json', import.meta.url), 'utf8')) as Question[];
const priority = boardPriorities(bank, 'UNIFESP');
// A trilha olha só os cinco anos mais recentes (PRIORITY_WINDOW); a teoria cita as questões desses anos.
const priorityKeys = priority.chapters.map((c) => `${c.topicId}::${c.chapter}`);

function mathOf(text: string): string[] {
  return [...text.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g)].map((m) => m[1] ?? m[2]);
}
function allText(t: ChapterTheory): string[] {
  return [t.howItFalls, t.explanation, ...(t.formulas ?? []).map((f) => f.meaning), ...t.applications, ...t.strategy,
    ...t.examples.flatMap((e) => [e.prompt, ...e.steps]), ...(t.discursive ? [t.discursive.prompt, ...t.discursive.modelAnswer, ...t.discursive.scoring] : []),
    ...t.traps.flatMap((x) => [x.trap, x.fix]), ...(t.patterns ?? []).flatMap((p) => [p.asks, ...p.solve, p.distractors])];
}
function assertDeep(key: string, t: ChapterTheory) {
  assert.ok(t.explanation.length > 600, `${key}: explicação rasa`);
  assert.ok(t.applications.length >= 3, `${key}: onde se aplica`);
  assert.ok(t.strategy.length >= 2, `${key}: estratégia`);
  assert.ok(t.examples.length >= 1 && t.examples.every((e) => e.steps.length >= 1), `${key}: exemplos`);
  assert.ok(t.traps.length >= 2, `${key}: armadilhas`);
  for (const f of t.formulas ?? []) assert.doesNotThrow(() => katex.renderToString(f.tex, { throwOnError: true }), `${key}: ${f.tex}`);
  for (const text of allText(t)) for (const tex of mathOf(text)) {
    assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true }), `${key}: ${tex}`);
    // Denominador em notação científica sem agrupar lê-se errado (ver o teste da Famerp).
    assert.doesNotMatch(tex, /\/\s*[\d{},.]+\s*\\times\s*10/, `${key}: denominador sem agrupar em ${tex}`);
  }
}

describe('teoria da Unifesp: 1º dia', () => {
  it('todo capítulo que mais cai tem teoria, e não sobra teoria órfã', () => {
    assert.deepEqual(priorityKeys.filter((k) => !unifespTheory[k]), []);
    assert.deepEqual(Object.keys(unifespTheory).filter((k) => !priorityKeys.includes(k)), []);
  });

  it('cada capítulo é aprofundado e suas fórmulas compilam', () => {
    for (const [key, t] of Object.entries(unifespTheory)) assertDeep(key, t);
  });

  it('os tipos de cobrança citam questões reais do capítulo e cobrem todas', () => {
    for (const [key, patterns] of Object.entries(unifespPatterns)) {
      const [topicId, chapter] = key.split('::');
      const real = bank.filter((q) => q.examSource?.board === 'UNIFESP' && q.topicId === topicId && q.chapter === chapter && q.examSource.questionNumber && priority.years.includes(q.examSource.year!))
        .map((q) => `${q.examSource!.year} q${q.examSource!.questionNumber}`);
      const cited = patterns.flatMap((p) => p.questions);
      for (const c of cited) assert.ok(real.includes(c), `${key}: ${c} não é questão deste capítulo`);
      assert.deepEqual(real.filter((r) => !cited.includes(r)), [], `${key}: questão real sem tipo`);
    }
  });
});

describe('teoria da Unifesp: 2º dia', () => {
  it('cobre as quatro matérias, com ids únicos', () => {
    assert.deepEqual(new Set(unifespDiscursiveThemes.map((t) => t.subject)), new Set(['Biologia', 'Química', 'Física', 'Matemática']));
    assert.equal(new Set(unifespDiscursiveThemes.map((t) => t.id)).size, unifespDiscursiveThemes.length);
  });

  // Cada uma das 120 discursivas de 2021–2026 precisa cair num tipo de
  // cobrança da matéria certa: questão sem tipo é prova que a teoria não ensina.
  it('os tipos citam discursivas reais da matéria certa e cobrem todas', () => {
    const cited = new Set<string>();
    for (const t of unifespDiscursiveThemes) for (const p of t.patterns ?? []) for (const c of p.questions) {
      const [year, q] = c.split(' q');
      const ref = unifespDiscursiveIndex.find((r) => r.year === Number(year) && r.q === Number(q));
      assert.ok(ref, `${t.id}: ${c} não existe`);
      assert.equal(ref.subject, t.subject, `${t.id}: ${c} é de ${ref.subject}`);
      cited.add(`${ref.year}-${ref.q}`);
    }
    assert.deepEqual(unifespDiscursiveIndex.filter((r) => !cited.has(`${r.year}-${r.q}`)).map((r) => `${r.year} q${r.q}`), []);
  });

  it('cada tema é aprofundado, com discursiva de treino, e suas fórmulas compilam', () => {
    for (const t of unifespDiscursiveThemes) {
      assertDeep(t.id, t);
      assert.ok(t.discursive && t.discursive.modelAnswer.length >= 2, `${t.id}: discursiva`);
    }
  });
});

it('redações-modelo da Unifesp: um por tema real, quatro parágrafos e extensão de prova', () => {
  const realThemes = medicineEssayGuides.Unifesp.themes;
  assert.deepEqual(unifespEssayModels.map((e) => `${e.year} ${e.theme}`).sort(), realThemes.map((t) => `${t.year} ${t.theme}`).sort());
  for (const e of unifespEssayModels) {
    assert.deepEqual(e.paragraphs.map((p) => p.role), ['Introdução', 'Desenvolvimento 1', 'Desenvolvimento 2', 'Conclusão'], `${e.year}`);
    const words = e.paragraphs.map((p) => p.text).join(' ').split(/\s+/).length;
    assert.ok(words >= 240 && words <= 360, `${e.year}: ${words} palavras`);
    assert.ok(e.repertoire.length >= 2 && e.recorteTraps.length >= 2, `${e.year}`);
  }
});
