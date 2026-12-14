import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ChemistryQ2Immersion, { type ChemistryQ2Key } from './ChemistryQ2Immersion';
import { CHEMISTRY_MATTER_CHAPTERS, type ChemistryMatterKey } from './chemistryMatterChapters';
import {
  chemistryMatterMetricsAt,
  grahamRateRatio,
  idealGasPressure,
  massFromMols,
  molecularFactor,
} from './chemistryMatterModels';
import { CHEMISTRY_STOICH_INORG_CHAPTERS, type ChemistryStoichInorgKey } from './chemistryStoichInorgChapters';
import {
  ammoniaStoichiometry,
  chemistryStoichInorgMetricsAt,
  lavoisierProductMass,
  noxDelta,
} from './chemistryStoichInorgModels';
import { immersiveSceneFor } from './registry';

const ALL_Q2: { id: string; key: ChemistryQ2Key; primaryButton: string; alternateButton: string }[] = [
  ...Object.values(CHEMISTRY_MATTER_CHAPTERS).map(s => ({
    id: s.id,
    key: s.key as ChemistryQ2Key,
    primaryButton: s.primaryButton,
    alternateButton: s.alternateButton,
  })),
  ...Object.values(CHEMISTRY_STOICH_INORG_CHAPTERS).map(s => ({
    id: s.id,
    key: s.key as ChemistryQ2Key,
    primaryButton: s.primaryButton,
    alternateButton: s.alternateButton,
  })),
];

describe('Química Q2 (13 capítulos): cálculos puros e mecânica de cena', () => {
  it('lei de Dalton em 10 L a 300 K: 2 mol N2 (4,92 atm) + 1 mol O2 (2,46 atm) = 7,38 atm', () => {
    const pN2 = idealGasPressure(2, 300, 10);
    const pO2 = idealGasPressure(1, 300, 10);
    expect(pN2).toBeCloseTo(4.92, 2);
    expect(pO2).toBeCloseTo(2.46, 2);
    expect(pN2 + pO2).toBeCloseTo(7.38, 2);
  });

  it('lei de Graham: H2 (M=2) efunde exatamente 4× mais rápido que O2 (M=32)', () => {
    expect(grahamRateRatio(2, 32)).toBeCloseTo(4, 5);
  });

  it('massa molar e fórmula molecular: 2 mols H2SO4 = 196 g e glicose = 6 × CH2O (180 g/mol)', () => {
    expect(massFromMols(2, 98)).toBe(196);
    expect(molecularFactor(180, 30)).toBe(6);
  });

  it('leis ponderais, estequiometria com limitante e oxirredução (Zn + Cu²⁺)', () => {
    expect(lavoisierProductMass(3, 8)).toBe(11);
    expect(lavoisierProductMass(3, 4)).toBe(7);

    const nh3Full = ammoniaStoichiometry(1, 4, 1);
    expect(nh3Full.limiting).toBe('N2');
    expect(nh3Full.producedNH3).toBeCloseTo(2, 5);
    expect(nh3Full.excessH2).toBeCloseTo(1, 5);

    const nh3Yield75 = ammoniaStoichiometry(1, 4, 0.75);
    expect(nh3Yield75.producedNH3).toBeCloseTo(1.5, 5);

    expect(noxDelta(0, 2)).toBe(2);
    expect(noxDelta(2, 0)).toBe(-2);
  });

  it('todos os 13 capítulos de Q2 produzem métricas contínuas com movimento real entre t=0.4s e t=2.0s', () => {
    for (const key of Object.keys(CHEMISTRY_MATTER_CHAPTERS) as ChemistryMatterKey[]) {
      const mA = chemistryMatterMetricsAt(key, 2, 'primary', 0.4, false);
      const mB = chemistryMatterMetricsAt(key, 2, 'primary', 2.0, false);
      expect(mB.primaryCoord).not.toBeCloseTo(mA.primaryCoord, 3);
    }
    for (const key of Object.keys(CHEMISTRY_STOICH_INORG_CHAPTERS) as ChemistryStoichInorgKey[]) {
      const mA = chemistryStoichInorgMetricsAt(key, 2, 'primary', 0.4, false);
      const mB = chemistryStoichInorgMetricsAt(key, 2, 'primary', 2.0, false);
      expect(mB.primaryCoord).not.toBeCloseTo(mA.primaryCoord, 3);
    }
  });
});

describe('Química Q2: registro e interação nos 13 capítulos', () => {
  it('registra todos os 13 capítulos do Bloco Q2 em immersiveSceneFor', () => {
    expect(ALL_Q2).toHaveLength(13);
    for (const item of ALL_Q2) {
      expect(immersiveSceneFor(item.id)).not.toBeNull();
    }
  });

  it.each(ALL_Q2)('renderiza %s, avança etapas e alterna comparação na etapa 5', ({ key, primaryButton, alternateButton }) => {
    const { container } = render(<ChemistryQ2Immersion kind={key} />);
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
