import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ChemistryQ5Immersion from './ChemistryQ5Immersion';
import {
  CHEMISTRY_ELECTRO_CHAPTERS, CHEMISTRY_EQUILIBRIUM_CHAPTERS, CHEMISTRY_Q5_CHAPTERS,
  type ChemistryElectroKey, type ChemistryEquilibriumKey, type ChemistryQ5Key,
} from './chemistryQ5Chapters';
import {
  FARADAY_CASE, cellEmf, chargeCoulombs, chemistryElectroMetricsAt, depositedMass, electronMols,
} from './chemistryElectroModels';
import {
  KA_ACETICO, KB_AMONIA, KPS_AGCL, acidicSaltPH, ammoniaApproach, ammoniaShift, basicSaltPH,
  bicarbonateRatio, chemistryEquilibriumMetricsAt, commonIonH, ionizationDegree, pH, solubility11, weakAcidH,
} from './chemistryEquilibriumModels';
import { immersiveSceneFor } from './registry';

const ALL_Q5 = Object.values(CHEMISTRY_Q5_CHAPTERS).map(s => ({
  id: s.id,
  key: s.key as ChemistryQ5Key,
  primaryButton: s.primaryButton,
  alternateButton: s.alternateButton,
}));

describe('Química Q5: eletroquímica', () => {
  it('Daniell: E(Cu) +0,34 − E(Zn) −0,76 = +1,10 V', () => {
    expect(cellEmf(0.34, -0.76)).toBeCloseTo(1.1, 5);
  });

  it('Faraday: 5 A por 3 h = 54.000 C, 0,56 mol e⁻, 17,8 g de Cu (2 e⁻) e 60 g de Ag (1 e⁻)', () => {
    const q = chargeCoulombs(FARADAY_CASE.currentA, FARADAY_CASE.seconds);
    expect(q).toBe(54000);
    expect(electronMols(q)).toBeCloseTo(0.56, 2);
    expect(depositedMass(5, 10800, 63.5, 2)).toBeCloseTo(17.8, 1);
    expect(depositedMass(5, 10800, 108, 1)).toBeCloseTo(60.4, 1);
  });
});

describe('Química Q5: equilíbrio', () => {
  it('Le Chatelier na síntese da amônia: N₂ e P↑ deslocam para NH₃, T↑ para os reagentes, catalisador não desloca', () => {
    expect(ammoniaShift('adicionaN2')).toBe(1);
    expect(ammoniaShift('comprime')).toBe(1);
    expect(ammoniaShift('aquece')).toBe(-1);
    expect(ammoniaShift('catalisador')).toBe(0);
    // O catalisador chega antes, mas ao mesmo patamar.
    expect(ammoniaApproach(0.2, true)).toBeGreaterThan(ammoniaApproach(0.2, false));
    expect(ammoniaApproach(10, true)).toBeCloseTo(ammoniaApproach(10, false), 5);
  });

  it('ácido acético 0,1 mol/L: pH 2,9 e α 1,3%; com acetato 0,1 mol/L, pH 4,7; diluído 100×, pH 3,9 e α 13%', () => {
    expect(pH(weakAcidH(KA_ACETICO, 0.1))).toBeCloseTo(2.87, 2);
    expect(ionizationDegree(KA_ACETICO, 0.1)).toBeCloseTo(0.0134, 3);
    expect(pH(commonIonH(KA_ACETICO, 0.1, 0.1))).toBeCloseTo(4.74, 2);
    expect(pH(weakAcidH(KA_ACETICO, 0.001))).toBeCloseTo(3.87, 2);
    expect(ionizationDegree(KA_ACETICO, 0.001)).toBeCloseTo(0.134, 2);
  });

  it('hidrólise: NH₄Cl 0,1 mol/L dá pH 5,1; CH₃COONa 0,1 mol/L dá pH 8,9; AgCl tem s = 1,3 × 10⁻⁵ mol/L', () => {
    expect(acidicSaltPH(KB_AMONIA, 0.1)).toBeCloseTo(5.13, 2);
    expect(basicSaltPH(KA_ACETICO, 0.1)).toBeCloseTo(8.87, 2);
    expect(solubility11(KPS_AGCL)).toBeCloseTo(1.34e-5, 7);
  });

  it('acidificação: menos H⁺ com o mineral aumenta [HCO₃⁻]/[CO₂] sem mudar a constante', () => {
    expect(bicarbonateRatio(1e-8)).toBeCloseTo(100 * bicarbonateRatio(1e-6), 8);
    const sem = chemistryEquilibriumMetricsAt('acidificacao', 4, 'primary', 1, true);
    const com = chemistryEquilibriumMetricsAt('acidificacao', 4, 'alternate', 1, true);
    expect(com.secondaryValue).toBeGreaterThan(sem.secondaryValue);
    expect(com.tertiaryValue).toBeGreaterThan(sem.tertiaryValue);
  });

  it('os oito capítulos produzem métricas com movimento real entre t=0,4 s e t=2,0 s', () => {
    for (const key of Object.keys(CHEMISTRY_ELECTRO_CHAPTERS) as ChemistryElectroKey[]) {
      const a = chemistryElectroMetricsAt(key, 2, 'primary', 0.4, false);
      const b = chemistryElectroMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
    for (const key of Object.keys(CHEMISTRY_EQUILIBRIUM_CHAPTERS) as ChemistryEquilibriumKey[]) {
      const a = chemistryEquilibriumMetricsAt(key, 2, 'primary', 0.4, false);
      const b = chemistryEquilibriumMetricsAt(key, 2, 'primary', 2.0, false);
      expect(b.primaryCoord).not.toBeCloseTo(a.primaryCoord, 3);
    }
  });
});

describe('Química Q5: tipografia das etapas', () => {
  // Limites do trilho e do título no iPad em retrato: acima deles o texto quebra fora da caixa.
  const GREGAS_MINUSCULAS = /[πμθωφηερκλ]/;
  it.each(ALL_Q5)('$id respeita título ≤ 11, trilho ≤ 6, rótulo ≤ 20 e sem grega minúscula em kicker/unidade', ({ key }) => {
    const spec = CHEMISTRY_Q5_CHAPTERS[key];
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

describe('Química Q5: registro e interação', () => {
  it('registra os oito capítulos em immersiveSceneFor', () => {
    expect(ALL_Q5).toHaveLength(8);
    for (const item of ALL_Q5) expect(immersiveSceneFor(item.id)).not.toBeNull();
  });

  it.each(ALL_Q5)('renderiza $id, avança etapas e alterna comparação na etapa 5', ({ key, primaryButton, alternateButton }) => {
    const { container } = render(<ChemistryQ5Immersion kind={key} />);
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
