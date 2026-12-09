import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PhysicsF5Immersion, { PHYSICS_F5_CHAPTERS, type PhysicsF5Key } from './PhysicsF5Immersion';
import { PHYSICS_MAGNETISM_CHAPTERS, type PhysicsMagnetismKey } from './physicsMagnetismChapters';
import {
  ELECTRON, PROTON, cyclotronPeriod, cyclotronRadius, loopField, lorentzForce, midpointField,
  parallelForcePerLength, physicsMagnetismMetricsAt, transformerVoltage, wireField, wireForce,
} from './physicsMagnetismModels';
import { PHYSICS_OPTICS_CHAPTERS, type PhysicsOpticsKey } from './physicsOpticsChapters';
import {
  criticalAngle, gaussImage, hyperopiaLens, lensmakerFocal, magnification, mirrorMinHeight, myopiaLens,
  physicsOpticsMetricsAt, reflectedRotation, shadowRadius, snellAngle, telescopeGain, vergence,
} from './physicsOpticsModels';
import { immersiveSceneFor } from './registry';

const ALL_F5 = Object.values(PHYSICS_F5_CHAPTERS).map(s => ({
  id: s.id,
  key: s.key as PhysicsF5Key,
  primaryButton: s.primaryButton,
  alternateButton: s.alternateButton,
}));

describe('Física F5a: eletromagnetismo', () => {
  it('fio reto: 5 A a 10 cm dá 1×10⁻⁵ T e a 20 cm, metade; espira de 10 cm, ≈ 3,1×10⁻⁵ T', () => {
    expect(wireField(5, 0.1)).toBeCloseTo(1e-5, 10);
    expect(wireField(5, 0.2)).toBeCloseTo(5e-6, 10);
    expect(loopField(5, 0.1)).toBeCloseTo(3.14e-5, 7);
  });

  it('dois fios de 5 A e 8 A a 20 cm: 6×10⁻⁶ T no mesmo sentido, 2,6×10⁻⁵ T em sentidos opostos', () => {
    expect(midpointField(5, 8, 0.2, true)).toBeCloseTo(6e-6, 10);
    expect(midpointField(5, 8, 0.2, false)).toBeCloseTo(2.6e-5, 10);
  });

  it('próton a 2×10⁶ m/s em 0,5 T: F = 1,6×10⁻¹³ N, R ≈ 4,2 cm, T ≈ 1,3×10⁻⁷ s; elétron, R ≈ 0,023 mm', () => {
    expect(lorentzForce(PROTON.q, 2e6, 0.5)).toBeCloseTo(1.6e-13, 15);
    expect(lorentzForce(PROTON.q, 2e6, 0.5, 0)).toBeCloseTo(0, 20);
    expect(cyclotronRadius(PROTON.m, 2e6, PROTON.q, 0.5)).toBeCloseTo(0.042, 3);
    expect(cyclotronPeriod(PROTON.m, PROTON.q, 0.5)).toBeCloseTo(1.31e-7, 9);
    expect(cyclotronRadius(ELECTRON.m, 2e6, ELECTRON.q, 0.5) * 1000).toBeCloseTo(0.023, 3);
  });

  it('força em fio: 0,3 T × 5 A × 2 m = 3 N, 1,5 N a 30°; fios paralelos 5 A e 8 A a 20 cm: 4×10⁻⁵ N/m', () => {
    expect(wireForce(0.3, 5, 2)).toBeCloseTo(3, 10);
    expect(wireForce(0.3, 5, 2, 30)).toBeCloseTo(1.5, 10);
    expect(parallelForcePerLength(5, 8, 0.2)).toBeCloseTo(4e-5, 12);
  });

  it('transformador de 200 para 1.000 espiras eleva 110 V para 550 V', () => {
    expect(transformerVoltage(110, 200, 1000)).toBeCloseTo(550, 8);
  });
});

describe('Física F5b: óptica', () => {
  it('sombra de 0,75 m, espelho mínimo de 0,85 m e raio refletido girando o dobro', () => {
    expect(shadowRadius(0.3, 2, 5)).toBeCloseTo(0.75, 10);
    expect(mirrorMinHeight(1.7)).toBeCloseTo(0.85, 10);
    expect(reflectedRotation(10)).toBe(20);
  });

  it("espelho e lente com f = 20 e p = 30: p' = 60 e A = −2; com f = −20: p' = −12 e A = +0,4", () => {
    expect(gaussImage(20, 30)).toBeCloseTo(60, 8);
    expect(magnification(30, 60)).toBeCloseTo(-2, 8);
    expect(gaussImage(-20, 30)).toBeCloseTo(-12, 8);
    expect(magnification(30, -12)).toBeCloseTo(0.4, 8);
    expect(vergence(0.2)).toBeCloseTo(5, 8);
  });

  it('lente de f = 10 cm: objeto a 3f dá imagem a 15 cm (A = −0,5); em 2F, 20 cm; a 5 cm, virtual 2×; divergente, 7,5 cm', () => {
    expect(gaussImage(10, 30)).toBeCloseTo(15, 8);
    expect(magnification(30, 15)).toBeCloseTo(-0.5, 8);
    expect(gaussImage(10, 20)).toBeCloseTo(20, 8);
    expect(magnification(5, gaussImage(10, 5))).toBeCloseTo(2, 8);
    expect(gaussImage(-10, 30)).toBeCloseTo(-7.5, 8);
  });

  it('Snell ar → vidro a 60°: 35°; saindo do vidro a 30°: 49°; a 60°, reflexão total; ângulo limite 42°', () => {
    expect(snellAngle(1, 60, 1.5)).toBeCloseTo(35.26, 1);
    expect(snellAngle(1.5, 30, 1)).toBeCloseTo(48.59, 1);
    expect(snellAngle(1.5, 60, 1)).toBeNull();
    expect(criticalAngle(1.5, 1)).toBeCloseTo(41.81, 1);
  });

  it('Halley: R₁ = +20, R₂ = −30, n = 1,5 dá f = 24 cm no ar e ≈ 96 cm na água', () => {
    expect(lensmakerFocal(1.5, 1, 20, -30)).toBeCloseTo(24, 8);
    expect(vergence(0.24)).toBeCloseTo(4.17, 2);
    expect(lensmakerFocal(1.5, 4 / 3, 20, -30)).toBeCloseTo(96, 6);
  });

  it('visão: míope com ponto remoto a 50 cm usa −2 di; hipermétrope com ponto próximo a 50 cm, +2 di', () => {
    expect(myopiaLens(0.5)).toBeCloseTo(-2, 8);
    expect(hyperopiaLens(0.5)).toBeCloseTo(2, 8);
  });

  it('instrumentos: microscópio 20× · 10× = 200×; luneta 100/5 = 20×', () => {
    expect(physicsOpticsMetricsAt('instrumentos', 4, 'primary', 1, true).secondaryValue).toBe(200);
    expect(telescopeGain(100, 5)).toBe(20);
  });
});

describe('Física F5: movimento e tipografia', () => {
  it('os 14 capítulos produzem métricas com movimento real entre t=0,4 s e t=2,0 s', () => {
    for (const key of Object.keys(PHYSICS_MAGNETISM_CHAPTERS) as PhysicsMagnetismKey[]) {
      const a = physicsMagnetismMetricsAt(key, 2, 'primary', 0.4, false);
      const b = physicsMagnetismMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(PHYSICS_OPTICS_CHAPTERS) as PhysicsOpticsKey[]) {
      const a = physicsOpticsMetricsAt(key, 2, 'primary', 0.4, false);
      const b = physicsOpticsMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
  });

  // Limites do trilho e do título no iPad em retrato: acima deles o texto quebra fora da caixa.
  const GREGAS_MINUSCULAS = /[πμθωφηερκλ]/;
  it.each(ALL_F5)('$id respeita título ≤ 11, trilho ≤ 6, rótulo ≤ 20 e sem grega minúscula em kicker/unidade', ({ key }) => {
    const spec = PHYSICS_F5_CHAPTERS[key];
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

describe('Física F5: registro e interação', () => {
  it('registra os 14 capítulos em immersiveSceneFor', () => {
    expect(ALL_F5).toHaveLength(14);
    for (const item of ALL_F5) expect(immersiveSceneFor(item.id)).not.toBeNull();
  });

  it.each(ALL_F5)('renderiza $id, avança etapas e alterna comparação na etapa 5', ({ key, primaryButton, alternateButton }) => {
    const { container } = render(<PhysicsF5Immersion kind={key} />);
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
