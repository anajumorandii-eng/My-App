import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, courseFromText, courseInfo } from './courses';
import {
  UFMS_WEIGHTS, componentShare, cutoffRange, cutoffsForCourse, standardizedScore, ufmsFinalScore,
} from './ufmsPsv';

test('curso salvo como texto livre continua legível', () => {
  assert.equal(courseFromText('Medicina'), 'medicina');
  assert.equal(courseFromText('Direito'), 'direito');
  assert.equal(courseFromText('  DIREITO - USP Largo São Francisco'), 'direito');
  // Perfil antigo ou vazio não pode virar Direito por acidente.
  assert.equal(courseFromText(''), 'medicina');
  assert.equal(courseFromText(undefined), 'medicina');
  assert.equal(courseFromText('Medicina USP'), 'medicina');
  assert.equal(courseInfo('direito').examAudience, 'vestibular de Direito');
  assert.deepEqual(COURSES.map((c) => c.id), ['medicina', 'direito']);
});

test('escore padronizado segue o item 17.2 do edital', () => {
  assert.equal(standardizedScore(20, 20, 5), 500);
  assert.equal(standardizedScore(25, 20, 5), 600);
  assert.equal(standardizedScore(15, 20, 5), 400);
  assert.throws(() => standardizedScore(10, 10, 0), RangeError);
});

test('nota final é a média ponderada pelos pesos do curso', () => {
  const allFiveHundred = { redacao: 500, matematica: 500, linguagens: 500, humanas: 500, natureza: 500 };
  assert.equal(ufmsFinalScore(allFiveHundred, UFMS_WEIGHTS.medicina), 500);

  const strongScience = { ...allFiveHundred, natureza: 800 };
  // Medicina: (2+1+2+2)·500 + 3·800 = 3500 + 2400 = 5900, sobre 10.
  assert.equal(ufmsFinalScore(strongScience, UFMS_WEIGHTS.medicina), 590);
  // Direito: 8·500 + 1·800 = 4800, sobre 9.
  assert.ok(Math.abs(ufmsFinalScore(strongScience, UFMS_WEIGHTS.direito) - 533.333) < 0.001);
});

test('pesos do Anexo II: Natureza pesa 30% em Medicina e 11% em Direito', () => {
  const med = componentShare(UFMS_WEIGHTS.medicina);
  const dir = componentShare(UFMS_WEIGHTS.direito);
  assert.equal(med.natureza, 0.3);
  assert.equal(med.matematica, 0.1);
  assert.ok(Math.abs(dir.natureza - 1 / 9) < 1e-9);
  assert.ok(Math.abs(dir.matematica - 2 / 9) < 1e-9);
});

test('notas mínimas existem para os dois cursos e só trazem anos publicados', () => {
  for (const course of ['medicina', 'direito'] as const) {
    const series = cutoffsForCourse(course);
    assert.ok(series.length >= 2);
    for (const s of series) {
      const range = cutoffRange(s);
      assert.equal(range.latestYear, 2025);
      assert.ok(range.min > 500 && range.max < 1000);
    }
  }
  const medCg = cutoffsForCourse('medicina').find((s) => s.code === '1002')!;
  assert.deepEqual(cutoffRange(medCg), { min: 726.377, max: 773.133, latestYear: 2025, latest: 760.235 });
});
