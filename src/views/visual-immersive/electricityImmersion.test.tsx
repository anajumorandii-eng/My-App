import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PhysicsElectricityImmersion, { type PhysicsF4Key } from './PhysicsElectricityImmersion';
import {
  PHYSICS_ELECTRODYNAMICS_CHAPTERS,
  type PhysicsElectrodynamicsKey,
} from './physicsElectrodynamicsChapters';
import {
  capacitorEnergyJ,
  electricCharge,
  energyKwh,
  generatorTerminalVoltage,
  physicsElectrodynamicsMetricsAt,
  pouilletCurrent,
  receptorAppliedVoltage,
  wireResistance,
} from './physicsElectrodynamicsModels';
import {
  PHYSICS_ELECTROSTATICS_CHAPTERS,
  type PhysicsElectrostaticsKey,
} from './physicsElectrostaticsChapters';
import {
  contactEqualCharge,
  coulombForce,
  pendulumAngleDeg,
  physicsElectrostaticsMetricsAt,
  pointElectricField,
  pointElectricPotential,
  uniformField,
} from './physicsElectrostaticsModels';
import { immersiveSceneFor } from './registry';

const ALL_F4: { id: string; key: PhysicsF4Key; primaryButton: string; alternateButton: string }[] = [
  ...Object.values(PHYSICS_ELECTROSTATICS_CHAPTERS).map(s => ({
    id: s.id,
    key: s.key as PhysicsF4Key,
    primaryButton: s.primaryButton,
    alternateButton: s.alternateButton,
  })),
  ...Object.values(PHYSICS_ELECTRODYNAMICS_CHAPTERS).map(s => ({
    id: s.id,
    key: s.key as PhysicsF4Key,
    primaryButton: s.primaryButton,
    alternateButton: s.alternateButton,
  })),
];

describe('Física F4 (16 capítulos): cálculos puros de Eletrostática e Eletrodinâmica', () => {
  it('eletrização, Coulomb, campo, potencial, campo uniforme e pêndulo eletrostático', () => {
    expect(contactEqualCharge(8, -2)).toBe(3);
    expect(coulombForce(6e-6, -3e-6, 0.3)).toBeCloseTo(1.8, 3);
    expect(coulombForce(6e-6, -3e-6, 0.6)).toBeCloseTo(0.45, 3);
    expect(2 * pointElectricField(4e-6, 0.15)).toBeCloseTo(3.2e6, -2);
    expect(pointElectricPotential(3e-6, 0.5)).toBeCloseTo(54000, 1);
    expect(uniformField(4000, 0.02)).toBeCloseTo(2e5, 1);
    expect(pendulumAngleDeg(5e-6, 4e3, 0.002, 10)).toBeCloseTo(45, 3);
  });

  it('corrente, kWh, 2ª Lei de Ohm, gerador, receptor, Pouillet e capacitor', () => {
    expect(electricCharge(5, 120)).toBe(600);
    expect(energyKwh(5500, 7.5)).toBeCloseTo(41.25, 3);
    expect(wireResistance(1.7e-8, 10, 2e-6)).toBeCloseTo(0.085, 4);
    expect(generatorTerminalVoltage(24, 2, 3)).toBe(18);
    expect(generatorTerminalVoltage(24, 2, 12)).toBe(0);
    expect(receptorAppliedVoltage(100, 2, 5)).toBe(110);
    expect(pouilletCurrent(12, 5.5, 0.5)).toBeCloseTo(2, 5);
    expect(capacitorEnergyJ(4e-6, 12)).toBeCloseTo(2.88e-4, 7);
  });

  it('todos os 16 capítulos de F4 apresentam movimento contínuo entre t=0.4s e t=2.0s', () => {
    for (const key of Object.keys(PHYSICS_ELECTROSTATICS_CHAPTERS) as PhysicsElectrostaticsKey[]) {
      const mA = physicsElectrostaticsMetricsAt(key, 2, 'primary', 0.4, false);
      const mB = physicsElectrostaticsMetricsAt(key, 2, 'primary', 2.0, false);
      expect(mB.primaryCoord).not.toBeCloseTo(mA.primaryCoord, 3);
    }
    for (const key of Object.keys(PHYSICS_ELECTRODYNAMICS_CHAPTERS) as PhysicsElectrodynamicsKey[]) {
      const mA = physicsElectrodynamicsMetricsAt(key, 2, 'primary', 0.4, false);
      const mB = physicsElectrodynamicsMetricsAt(key, 2, 'primary', 2.0, false);
      expect(mB.primaryCoord).not.toBeCloseTo(mA.primaryCoord, 3);
    }
  });
});

describe('Física F4: registro e interação nos 16 capítulos', () => {
  it('registra todos os 16 capítulos do Bloco F4 em immersiveSceneFor', () => {
    expect(ALL_F4).toHaveLength(16);
    for (const item of ALL_F4) {
      expect(immersiveSceneFor(item.id)).not.toBeNull();
    }
  });

  it.each(ALL_F4)('renderiza %s, avança etapas e alterna comparação na etapa 5', ({ key, primaryButton, alternateButton }) => {
    const { container } = render(<PhysicsElectricityImmersion kind={key} />);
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
