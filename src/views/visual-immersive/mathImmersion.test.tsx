import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MathImmersion, { MATH_CHAPTERS, type MathKey } from './MathImmersion';
import { MATH_TRIG_CHAPTERS, type MathTrigKey } from './mathTrigChapters';
import {
  ambiguousCount, circumDiameter, cosDoubleForms, cosFromSin, firstDetermination, halfAngleCos,
  heightFromElevation, hypotenuse, lawOfCosines, mathTrigMetricsAt, quadrant, sinSum, sinePeriod,
  angleKind, sineLawSide, snapRightAngle, temperatureModel, triangleArea,
} from './mathTrigModels';
import { immersiveSceneFor } from './registry';

const ALL = Object.values(MATH_CHAPTERS).map(s => ({
  id: s.id,
  key: s.key as MathKey,
  primaryButton: s.primaryButton,
  alternateButton: s.alternateButton,
}));

describe('Matemática: trigonometria', () => {
  it('prédio: 50 × tg 35° = 35 m e visada ≈ 61,03 m, com 50/61,03 ≈ cos 35°', () => {
    expect(heightFromElevation(50, 35)).toBeCloseTo(35, 0);
    expect(hypotenuse(50, 35)).toBeCloseTo(61.03, 2);
    expect(50 / hypotenuse(50, 35)).toBeCloseTo(Math.cos((35 * Math.PI) / 180), 2);
  });

  it('lei dos cossenos √79 ≈ 8,89; lei dos senos 2R ≈ 18,7 e b ≈ 16,91; área ≈ 98', () => {
    expect(lawOfCosines(7, 10, 60)).toBeCloseTo(Math.sqrt(79), 10);
    expect(lawOfCosines(7, 10, 90)).toBeCloseTo(Math.sqrt(149), 10);
    expect(circumDiameter(12, 40)).toBeCloseTo(18.67, 2);
    expect(sineLawSide(12, 40, 65)).toBeCloseTo(16.92, 1);
    expect(triangleArea(12, sineLawSide(12, 40, 65), 75)).toBeCloseTo(98, 0);
  });

  it('perto de 90° o ângulo encaixa em 90° exatos: "reto" nunca aparece com c² ≠ a² + b²', () => {
    for (let deg = 45; deg <= 135; deg += 0.25) {
      const c = snapRightAngle(deg);
      const kind = angleKind(c);
      const c2 = lawOfCosines(7, 10, c) ** 2;
      if (kind === 'reto') expect(c2).toBeCloseTo(149, 9);
      else if (kind === 'agudo') expect(c2).toBeLessThan(149);
      else expect(c2).toBeGreaterThan(149);
    }
    expect(snapRightAngle(89)).toBe(90);
    expect(angleKind(88.4)).toBe('agudo');
  });

  it('caso ambíguo com b = 10 e A = 30°: a = 6 dá dois, a = 12 dá um, a = 4 nenhum', () => {
    expect(ambiguousCount(6, 10, 30)).toBe(2);
    expect(ambiguousCount(12, 10, 30)).toBe(1);
    expect(ambiguousCount(5, 10, 30)).toBe(1);
    expect(ambiguousCount(4, 10, 30)).toBe(0);
  });

  it('1.000° reduz a 280° no 4º quadrante; −1.000° a 80° no 1º; 200° no 3º', () => {
    expect(firstDetermination(1000)).toBe(280);
    expect(quadrant(1000)).toBe(4);
    expect(firstDetermination(-1000)).toBe(80);
    expect(quadrant(-1000)).toBe(1);
    expect(quadrant(200)).toBe(3);
  });

  it('relação fundamental: sen = 3/5 no 2º quadrante dá cos = −4/5; tg² + 1 = sec² = 25/16', () => {
    expect(cosFromSin(3 / 5, 2)).toBeCloseTo(-0.8, 10);
    expect(cosFromSin(3 / 5, 1)).toBeCloseTo(0.8, 10);
    expect((3 / 4) ** 2 + 1).toBeCloseTo((5 / 4) ** 2, 10);
    expect(1 + (4 / 3) ** 2).toBeCloseTo((5 / 3) ** 2, 10);
    const s = Math.sin((40 * Math.PI) / 180) ** 2;
    expect(s + Math.cos((70 * Math.PI) / 180) ** 2).toBeCloseTo(0.53, 2);
  });

  it('transformações: sen 75° = (√6 + √2)/4; cos 2a = −7/25 nas três formas; cos(a/2) troca de sinal entre 60° e 300°', () => {
    expect(sinSum(45, 30)).toBeCloseTo((Math.sqrt(6) + Math.sqrt(2)) / 4, 10);
    for (const v of cosDoubleForms(3 / 5, 4 / 5)) expect(v).toBeCloseTo(-7 / 25, 10);
    expect(2 * (4 / 5) * (3 / 5)).toBeCloseTo(24 / 25, 10);
    expect(halfAngleCos(60)).toBeCloseTo(0.866, 3);
    expect(halfAngleCos(300)).toBeCloseTo(-0.866, 3);
  });

  it('funções: B = 1/2 dá período 4π; temperatura no dia 90 ≈ 25,2 °C e, com seno, 25 °C no dia 0', () => {
    expect(sinePeriod(0.5)).toBeCloseTo(4 * Math.PI, 10);
    expect(sinePeriod(2)).toBeCloseTo(Math.PI, 10);
    expect(temperatureModel(90)).toBeCloseTo(25.2, 1);
    expect(temperatureModel(0)).toBeCloseTo(35, 10);
    expect(temperatureModel(0, true)).toBeCloseTo(25, 10);
  });
});

describe('Matemática: movimento e tipografia', () => {
  it('os capítulos produzem métricas com movimento real entre t=0,4 s e t=2,0 s', () => {
    for (const key of Object.keys(MATH_TRIG_CHAPTERS) as MathTrigKey[]) {
      const a = mathTrigMetricsAt(key, 2, 'primary', 0.4, false);
      const b = mathTrigMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
  });

  // Limites do trilho e do título no iPad em retrato: acima deles o texto quebra fora da caixa.
  const GREGAS_MINUSCULAS = /[πμθωφηερκλ]/;
  it.each(ALL)('$id respeita título ≤ 11, trilho ≤ 6, rótulo ≤ 20 e sem grega minúscula em kicker/unidade', ({ key }) => {
    const spec = MATH_CHAPTERS[key];
    expect(spec.phases).toHaveLength(5);
    for (const phase of spec.phases) {
      for (const line of phase.title) expect(line.length, line).toBeLessThanOrEqual(11);
      expect(phase.rail.length, phase.rail).toBeLessThanOrEqual(6);
      expect(phase.label.length, phase.label).toBeLessThanOrEqual(20);
      expect(phase.kicker).not.toMatch(GREGAS_MINUSCULAS);
      expect(phase.unit).not.toMatch(GREGAS_MINUSCULAS);
    }
    expect(spec.alternate.label.length).toBeLessThanOrEqual(20);
    expect(spec.alternate.reading.unit).not.toMatch(GREGAS_MINUSCULAS);
  });
});

describe('Matemática: registro e interação', () => {
  it('registra todos os capítulos em immersiveSceneFor, sem repetir id', () => {
    expect(new Set(ALL.map(c => c.id)).size).toBe(ALL.length);
    for (const item of ALL) expect(immersiveSceneFor(item.id)).not.toBeNull();
  });

  it.each(ALL)('renderiza $id, avança etapas e alterna comparação na etapa 5', ({ key, primaryButton, alternateButton }) => {
    const { container } = render(<MathImmersion kind={key} />);
    const stepButtons = container.querySelectorAll('.cr-rail .cr-step');
    expect(stepButtons).toHaveLength(5);
    fireEvent.click(stepButtons[4]);
    const btnPrimary = screen.getByRole('button', { name: primaryButton });
    const btnAlternate = screen.getByRole('button', { name: alternateButton });
    expect(btnPrimary).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(btnAlternate);
    expect(btnAlternate).toHaveAttribute('aria-pressed', 'true');
    expect(btnPrimary).toHaveAttribute('aria-pressed', 'false');
  });
});
