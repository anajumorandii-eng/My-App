import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import { PHYSICS_THERMO_CHAPTERS, type PhysicsThermoKey } from './physicsThermoChapters';
import {
  carnotEfficiency, idealGasP2, makePhysicsThermoPainter, physicsThermoMetricsAt, totalIceToWaterCal,
} from './physicsThermoModels';
import {
  PHYSICS_WAVES_QUANTUM_CHAPTERS, type PhysicsWavesQuantumKey,
} from './physicsWavesQuantumChapters';
import {
  makePhysicsWavesQuantumPainter, photoelectricEc19, physicsWavesQuantumMetricsAt, soundLevelDb,
} from './physicsWavesQuantumModels';
import PhysicsThermoQuantumImmersion from './PhysicsThermoQuantumImmersion';
import { immersiveSceneFor } from './registry';

const F3_KEYS: readonly PhysicsThermoKey[] = [
  'calorTemp', 'dilatacao', 'sensivelLatente', 'gasesIdeais',
  'trabalhoGas', 'primeiraLei', 'transformacoesGas', 'carnot',
];
const F6_KEYS: readonly PhysicsWavesQuantumKey[] = [
  'ondaBasico', 'eqOndulatoria', 'ondasEM', 'intensidadeSonora',
  'ondaEstacionaria', 'fisicaQuantica',
];

describe('Blocos F3 e F6 de Física — física pura e registro', () => {
  it('registra todos os 14 capítulos dos Blocos F3 e F6 no IMMERSIVE_SCENES', () => {
    for (const key of F3_KEYS) {
      expect(immersiveSceneFor(PHYSICS_THERMO_CHAPTERS[key].id), key).not.toBeNull();
    }
    for (const key of F6_KEYS) {
      expect(immersiveSceneFor(PHYSICS_WAVES_QUANTUM_CHAPTERS[key].id), key).not.toBeNull();
    }
  });

  it('F3: gelo→água soma 21.000 cal, Clapeyron dá 3,56 atm, 1ª Lei dá +300 J e Carnot crava 40%', () => {
    expect(totalIceToWaterCal(200)).toBe(21000);
    expect(idealGasP2(2, 4, 300, 3, 400)).toBeCloseTo(3.556, 2);
    expect(carnotEfficiency(500, 300)).toBeCloseTo(0.4, 4);

    expect(physicsThermoMetricsAt('primeiraLei', 4, 'primary', 0, true).secondaryValue).toBe(300);
    expect(physicsThermoMetricsAt('primeiraLei', 4, 'alternate', 0, true).secondaryValue).toBe(-200);
    expect(physicsThermoMetricsAt('carnot', 4, 'primary', 0, true).secondaryValue).toBe(35);
    expect(physicsThermoMetricsAt('carnot', 4, 'alternate', 0, true).secondaryValue).toBeCloseTo(40, 2);
  });

  it('F6: 10⁻⁶ W/m² dá 60 dB (2r cai para 54 dB), estacionária 3 ventres dá 1 m e fotoelétrico dá 2,1×10⁻¹⁹ J', () => {
    expect(soundLevelDb(1e-6)).toBeCloseTo(60, 4);
    expect(soundLevelDb(2.5e-7)).toBeCloseTo(53.98, 1);
    expect(photoelectricEc19(5.3, 3.2)).toBeCloseTo(2.1, 4);
    expect(photoelectricEc19(2.5, 3.2)).toBe(0);

    expect(physicsWavesQuantumMetricsAt('ondaEstacionaria', 4, 'primary', 0, true).secondaryValue).toBe(1.0);
    expect(physicsWavesQuantumMetricsAt('ondaEstacionaria', 4, 'alternate', 0, true).secondaryValue).toBe(3.0);
    expect(physicsWavesQuantumMetricsAt('fisicaQuantica', 4, 'primary', 0, true).secondaryValue).toBeCloseTo(2.1, 2);
    expect(physicsWavesQuantumMetricsAt('fisicaQuantica', 4, 'alternate', 0, true).secondaryValue).toBe(0);
  });
});

describe('Blocos F3 e F6 de Física — interface e canvas 3D (todos os 14 capítulos)', () => {
  it.each(F3_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', key => {
    const spec = PHYSICS_THERMO_CHAPTERS[key];
    const { container } = render(<PhysicsThermoQuantumImmersion kind={key} />);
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
      delta: 0.016, elapsed: 2.0, rotation: -0.24, tilt: -0.26, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.fisica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makePhysicsThermoPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });

  it.each(F6_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', key => {
    const spec = PHYSICS_WAVES_QUANTUM_CHAPTERS[key];
    const { container } = render(<PhysicsThermoQuantumImmersion kind={key} />);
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
      delta: 0.016, elapsed: 2.0, rotation: -0.24, tilt: -0.26, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.fisica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makePhysicsWavesQuantumPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });
});
