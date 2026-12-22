import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { discursiveQuestions } from '../data/discursiveQuestions.ts';
import { expectedChecks } from '../data/expectedChecks.ts';
import { mockTopics } from '../data/mockData.ts';
import { discursiveMaxScore } from './discursiveScale.ts';

const banco = discursiveQuestions.filter((q) => q.id.startsWith('disc_ufjf_'));
const serie = (m: string, n: number) => Array.from({ length: n }, (_, i) => `${m}0${i + 1}`);
// Humanas não repete as quatro de Português: são as mesmas do caderno de Saúde.
const cadernos = [
  { area: 'Saúde', pasta: 'ufjf-pism', codigos: ['p', 'b', 'f', 'q'].flatMap((m) => serie(m, 5)) },
  { area: 'Humanas', pasta: 'ufjf-pism-humanas', codigos: [...serie('lit', 4), ...serie('soc', 2), ...serie('geo', 4), ...serie('his', 4), ...serie('fil', 2)] },
];

for (const { area, pasta: prefixo, codigos } of cadernos) for (const ano of [2027, 2026, 2025, 2024, 2023, 2022, 2021]) describe(`discursivas do PISM ${ano}, Módulo III, ${area}`, () => {
  const prova = banco.filter((q) => q.year === ano && codigos.some((c) => q.id.endsWith(`_${c}`)));
  it('traz os dois cadernos inteiros, sem id repetido', () => {
    assert.deepEqual(prova.map((q) => q.id), codigos.map((c) => `disc_ufjf_${ano}_${c}`));
  });
  it('cada item tem resposta e critérios', () => {
    const topicos = new Set(mockTopics.map((t) => t.id));
    for (const q of prova) {
      const itens = q.subItems?.length ?? 0;
      assert.ok(itens > 0, q.id);
      assert.equal(q.modelAnswer.length, itens, q.id);
      assert.equal(expectedChecks[q.id]?.length, itens, q.id);
      for (const item of expectedChecks[q.id]) assert.ok(item.length > 0 && item.every((c) => c.trim().length > 2), q.id);
      // Cada critério pontua sozinho: uma alternativa em critério próprio
      // tiraria ponto de quem respondeu certo pelo outro caminho.
      assert.doesNotMatch(expectedChecks[q.id].flat().join('\n'), /^Também vale/m, q.id);
      assert.ok(topicos.has(q.topicId), `${q.id}: tópico ${q.topicId} não existe`);
      assert.ok(q.sourceUrl?.startsWith('https://www2.ufjf.br/'), q.id);
      // A tela mostra texto puro: marcação sairia como asterisco.
      assert.doesNotMatch(JSON.stringify([q.prompt, q.subItems, q.modelAnswer]), /\*/, q.id);
    }
  });
  it('toda figura existe no disco e todo recorte é usado', () => {
    const urls = prova.flatMap((q) => q.figures ?? []).map((f) => f.url);
    for (const url of urls) assert.ok(existsSync(`public${url}`), url);
    const pasta = `public/question-media/discursivas/${prefixo}-${ano}`;
    assert.deepEqual((existsSync(pasta) ? readdirSync(pasta) : []).sort(), urls.map((u) => u.split('/').pop()!).sort());
  });
});

it('nenhuma questão do PISM fica fora dos dois cadernos', () => assert.equal(banco.length, 7 * (20 + 16)));

it('a discursiva do PISM vale 5 pontos', () => assert.equal(discursiveMaxScore('UFJF / PISM'), 5));
