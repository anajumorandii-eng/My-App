import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import {
  CHEMISTRY_STRUCTURE_CHAPTERS,
  type ChemistryStructureKey,
} from './chemistryStructureChapters';
import {
  chemistryStructureMetricsAt,
  makeChemistryStructurePainter,
  radioactiveRemainingG,
} from './chemistryStructureModels';
import {
  CHEMISTRY_PHYSCHEM_CHAPTERS,
  type ChemistryPhysChemKey,
} from './chemistryPhysChemChapters';
import {
  chemistryPhysChemMetricsAt,
  effectiveParticleConc,
  gibbsDeltaG,
  makeChemistryPhysChemPainter,
} from './chemistryPhysChemModels';
import ChemistryGeneralQ14Immersion from './ChemistryGeneralQ14Immersion';
import { immersiveSceneFor } from './registry';

const Q1_KEYS: readonly ChemistryStructureKey[] = [
  'modelosAtomicos', 'tabelaPeriodica', 'radioatividade',
  'ligacoesAlotropia', 'polaridade', 'intermoleculares',
];
const Q4_KEYS: readonly ChemistryPhysChemKey[] = [
  'dispersoes', 'coligativos', 'termoquimicaI', 'termoquimicaII', 'cinetica',
];

describe('Blocos Q1 e Q4 de Química — química pura e registro', () => {
  it('registra todos os 11 capítulos dos Blocos Q1 e Q4 no IMMERSIVE_SCENES', () => {
    for (const key of Q1_KEYS) {
      expect(immersiveSceneFor(CHEMISTRY_STRUCTURE_CHAPTERS[key].id), key).not.toBeNull();
    }
    for (const key of Q4_KEYS) {
      expect(immersiveSceneFor(CHEMISTRY_PHYSCHEM_CHAPTERS[key].id), key).not.toBeNull();
    }
  });

  it('Q1: Na > Cl em raio, 80 g cai a 10 g após 3 meias-vidas, CCl₄ apolar × H₂O polar, H₂O 100 °C × H₂S −60 °C', () => {
    const na = chemistryStructureMetricsAt('tabelaPeriodica', 4, 'primary', 0, true);
    const cl = chemistryStructureMetricsAt('tabelaPeriodica', 4, 'alternate', 0, true);
    expect(na.secondaryValue).toBeGreaterThan(cl.secondaryValue);

    expect(radioactiveRemainingG(80, 24, 8)).toBe(10);
    expect(chemistryStructureMetricsAt('polaridade', 4, 'primary', 0, true).secondaryValue).toBe(0);
    expect(chemistryStructureMetricsAt('polaridade', 4, 'alternate', 0, true).secondaryValue).toBe(1);

    expect(chemistryStructureMetricsAt('intermoleculares', 4, 'primary', 0, true).secondaryValue).toBe(100);
    expect(chemistryStructureMetricsAt('intermoleculares', 4, 'alternate', 0, true).secondaryValue).toBe(-60);
  });

  it('Q4: CaCl₂ triplica partículas (0,6 mol/L), Gibbs inverte de +10 kJ (300 K) para −10 kJ (500 K) e catalisador reduz Ea', () => {
    expect(effectiveParticleConc(0.2, 1)).toBeCloseTo(0.2, 4);
    expect(effectiveParticleConc(0.2, 3)).toBeCloseTo(0.6, 4);

    expect(gibbsDeltaG(40, 0.1, 300)).toBeCloseTo(10, 4);
    expect(gibbsDeltaG(40, 0.1, 500)).toBeCloseTo(-10, 4);
    expect(chemistryPhysChemMetricsAt('termoquimicaII', 4, 'primary', 0, true).secondaryValue).toBeCloseTo(10, 4);
    expect(chemistryPhysChemMetricsAt('termoquimicaII', 4, 'alternate', 0, true).secondaryValue).toBeCloseTo(-10, 4);

    const semCat = chemistryPhysChemMetricsAt('cinetica', 4, 'primary', 0, true);
    const comCat = chemistryPhysChemMetricsAt('cinetica', 4, 'alternate', 0, true);
    expect(comCat.secondaryValue).toBeLessThan(semCat.secondaryValue);
    expect(comCat.tertiaryValue).toBe(semCat.tertiaryValue);
  });
});

describe('Blocos Q1 e Q4 de Química — interface e canvas 3D (todos os 11 capítulos)', () => {
  it.each(Q1_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', key => {
    const spec = CHEMISTRY_STRUCTURE_CHAPTERS[key];
    const { container } = render(<ChemistryGeneralQ14Immersion kind={key} />);
    const steps = screen.getAllByRole('button', { name: /^0[1-5]/ });
    expect(steps).toHaveLength(5);
    expect(container.querySelector('.cr-temp-number')?.textContent).toBe(spec.phases[0].number);

    fireEvent.click(steps[4]);
    expect(screen.getByRole('button', { name: spec.primaryButton })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: spec.alternateButton }));
    expect(container.querySelector('.cr-temp-number')?.textContent).toBe(spec.alternate.reading.number);

    const stage = { left: 16, right: 374, top: 220, bottom: 460 };
    const ctx = { ...canvasContext, fill: vi.fn(), stroke: vi.fn(), fillText: vi.fn(), strokeText: vi.fn() };
    const frame: ImmersiveFrame = {
      ctx: ctx as unknown as CanvasRenderingContext2D, width: 390, height: 840, mobile: true,
      delta: 0.016, elapsed: 2.0, rotation: -0.22, tilt: -0.24, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.quimica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makeChemistryStructurePainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });

  it.each(Q4_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', key => {
    const spec = CHEMISTRY_PHYSCHEM_CHAPTERS[key];
    const { container } = render(<ChemistryGeneralQ14Immersion kind={key} />);
    const steps = screen.getAllByRole('button', { name: /^0[1-5]/ });
    expect(steps).toHaveLength(5);
    expect(container.querySelector('.cr-temp-number')?.textContent).toBe(spec.phases[0].number);

    fireEvent.click(steps[4]);
    expect(screen.getByRole('button', { name: spec.primaryButton })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: spec.alternateButton }));
    expect(container.querySelector('.cr-temp-number')?.textContent).toBe(spec.alternate.reading.number);

    const stage = { left: 16, right: 374, top: 220, bottom: 460 };
    const ctx = { ...canvasContext, fill: vi.fn(), stroke: vi.fn(), fillText: vi.fn(), strokeText: vi.fn() };
    const frame: ImmersiveFrame = {
      ctx: ctx as unknown as CanvasRenderingContext2D, width: 390, height: 840, mobile: true,
      delta: 0.016, elapsed: 2.0, rotation: -0.22, tilt: -0.24, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.quimica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makeChemistryPhysChemPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });
});
