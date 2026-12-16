import { it } from 'node:test';
import assert from 'node:assert/strict';
import { JOKER_THEMES, REPERTOIRE_BOARDS, jokerEssays, pocketRepertoire, repertoires } from '../data/essayRepertoire.ts';
import { medicineEssayGuides } from '../data/vunespMedicineEssayGuide.ts';

const REAL = new Map<string, string>();
for (const board of ['Famerp', 'Unifesp'] as const) for (const t of medicineEssayGuides[board].themes) REAL.set(`${board} ${t.year}`, t.theme);
REAL.set('Unifesp 2021', 'A engenharia genética ameaça a dignidade humana?');
const JOKERS = new Set<string>(Object.values(JOKER_THEMES));

it('nenhum repertório de bolso entra no banco', () => {
  // A estudante pediu explicitamente: nada de Utopia, Bauman e afins.
  const banned = /utopia|thomas more|bauman|l[ií]quid|animal pol[ií]tico|black mirror|durkheim|kant/i;
  for (const r of repertoires) assert.doesNotMatch(`${r.title} ${r.what} ${r.excerpt}`, banned, r.id);
  for (const e of jokerEssays) assert.doesNotMatch(e.paragraphs.map((p) => p.text).join(' '), banned, e.theme);
  assert.ok(pocketRepertoire.length >= 5);
});

it('cada repertório tem fato, função e encaixe; o coringa encaixa em temas diferentes', () => {
  const ids = new Set<string>();
  for (const r of repertoires) {
    assert.ok(!ids.has(r.id), r.id); ids.add(r.id);
    assert.ok(r.what.length > 120 && r.proves.length > 40 && r.excerpt.length > 120 && r.misuse.length > 20, r.id);
    // Fato preciso: ano, número ou data.
    assert.match(r.what, /\d/, `${r.id}: sem dado verificável`);
    for (const f of r.fits) {
      if (f.year) assert.equal(REAL.get(`${f.board} ${f.year}`), f.theme, `${r.id}: tema real errado em ${f.board} ${f.year}`);
      else assert.ok(JOKERS.has(f.theme), `${r.id}: encaixe em tema inexistente`);
      assert.ok(f.use.length > 30, `${r.id}: uso raso`);
    }
    if (r.kind === 'coringa') assert.ok(new Set(r.fits.map((f) => f.theme)).size >= 3, `${r.id}: coringa com menos de 3 temas`);
  }
});

it('todo tema real da Unifesp tem ao menos dois repertórios', () => {
  for (const [key, theme] of REAL) {
    if (!key.startsWith('Unifesp')) continue;
    const n = repertoires.filter((r) => r.fits.some((f) => f.theme === theme)).length;
    assert.ok(n >= 2, `${key}: ${n}`);
  }
});

it('modelos coringa: todas as bancas, foco na Unifesp, quatro parágrafos e extensão de prova', () => {
  for (const b of REPERTOIRE_BOARDS) assert.ok(jokerEssays.some((e) => e.board === b), b);
  assert.ok(jokerEssays.filter((e) => e.board === 'Unifesp').length >= 3);
  const ids = new Set(repertoires.map((r) => r.id));
  for (const e of jokerEssays) {
    assert.deepEqual(e.paragraphs.map((p) => p.role), ['Introdução', 'Desenvolvimento 1', 'Desenvolvimento 2', 'Conclusão'], e.theme);
    const words = e.paragraphs.map((p) => p.text).join(' ').split(/\s+/).length;
    assert.ok(words >= 200 && words <= 360, `${e.theme}: ${words} palavras`);
    // O modelo só ensina se o repertório aparece no banco da mesma banca, com o
    // encaixe naquele tema: a Unicamp abria vazia porque faltava esse vínculo.
    for (const id of e.repertoireIds) {
      assert.ok(ids.has(id), `${e.theme}: ${id}`);
      assert.ok(repertoires.find((r) => r.id === id)!.fits.some((f) => f.board === e.board && f.theme === e.theme), `${e.board}: ${id} sem encaixe no modelo`);
    }
    assert.ok(e.transpose.length >= 1 && e.recorteTraps.length >= 2);
  }
});
