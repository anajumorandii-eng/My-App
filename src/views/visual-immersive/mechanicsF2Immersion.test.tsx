import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import {
  MECHANICS_MOMENTUM_CHAPTERS,
  type MechanicsMomentumKey,
} from './mechanicsMomentumChapters';
import {
  makeMechanicsMomentumPainter,
  mechanicsMomentumMetricsAt,
} from './mechanicsMomentumModels';
import {
  MECHANICS_ENERGY_CHAPTERS,
  type MechanicsEnergyKey,
} from './mechanicsEnergyChapters';
import {
  makeMechanicsEnergyPainter,
  mechanicsEnergyMetricsAt,
  staticBeamReactions,
} from './mechanicsEnergyModels';
import PhysicsMechanicsF2Immersion from './PhysicsMechanicsF2Immersion';
import { immersiveSceneFor } from './registry';

const MOMENTUM_KEYS: readonly MechanicsMomentumKey[] = [
  'impulso', 'conservacaoQ', 'colisoes', 'trabalhoForca', 'teoremaEc',
];
const ENERGY_KEYS: readonly MechanicsEnergyKey[] = [
  'teoremaEp', 'conservativos', 'potenciaRendimento', 'usinasEnergia', 'massaEnergia', 'estatica',
];

describe('Bloco F2 de Física (Impulso, Colisões, Energia e Estática) — física pura e registro', () => {
  it('registra todos os 11 capítulos restantes do Bloco F2 no IMMERSIVE_SCENES', () => {
    for (const key of MOMENTUM_KEYS) {
      expect(immersiveSceneFor(MECHANICS_MOMENTUM_CHAPTERS[key].id), key).not.toBeNull();
    }
    for (const key of ENERGY_KEYS) {
      expect(immersiveSceneFor(MECHANICS_ENERGY_CHAPTERS[key].id), key).not.toBeNull();
    }
  });

  it('Impulso, Recuo, Colisões, Trabalho e Teorema da Ec reproduzem os cálculos canônicos', () => {
    const seco = mechanicsMomentumMetricsAt('impulso', 4, 'primary', 0, true);
    const airbag = mechanicsMomentumMetricsAt('impulso', 4, 'alternate', 0, true);
    expect(seco.secondaryValue).toBe(10);
    expect(seco.tertiaryValue).toBe(200);
    expect(airbag.tertiaryValue).toBe(40);

    const canhao = mechanicsMomentumMetricsAt('conservacaoQ', 2, 'primary', 2.0, false);
    expect(canhao.secondaryValue).toBe(-2);
    expect(canhao.tertiaryValue).toBe(0);

    const inel = mechanicsMomentumMetricsAt('colisoes', 1, 'primary', 2.4, false);
    const elas = mechanicsMomentumMetricsAt('colisoes', 2, 'primary', 2.4, false);
    expect(inel.secondaryValue).toBeCloseTo(2.4, 2);
    expect(inel.tertiaryValue).toBeCloseTo(14.4, 1);
    expect(elas.secondaryValue).toBeCloseTo(4.8, 2);
    expect(elas.tertiaryValue).toBeCloseTo(36, 1);

    const w60 = mechanicsMomentumMetricsAt('trabalhoForca', 4, 'primary', 0, true);
    const w90 = mechanicsMomentumMetricsAt('trabalhoForca', 4, 'alternate', 0, true);
    expect(w60.secondaryValue).toBe(50);
    expect(w90.secondaryValue).toBe(0);

    const acelCedo = mechanicsMomentumMetricsAt('teoremaEc', 1, 'primary', 0.4, false);
    const acelTarde = mechanicsMomentumMetricsAt('teoremaEc', 1, 'primary', 2.6, false);
    expect(acelTarde.secondaryValue).toBeGreaterThan(acelCedo.secondaryValue + 20);
  });

  it('Potencial, Conservativos, Potência, Usinas, Massa-Energia e Estática conferem com o currículo', () => {
    const solo = mechanicsEnergyMetricsAt('teoremaEp', 4, 'primary', 0, true);
    const plat = mechanicsEnergyMetricsAt('teoremaEp', 4, 'alternate', 0, true);
    expect(solo.secondaryValue).toBe(160);
    expect(plat.secondaryValue).toBe(100);

    const semAtrito = mechanicsEnergyMetricsAt('conservativos', 4, 'primary', 3.0, false);
    const comAtrito = mechanicsEnergyMetricsAt('conservativos', 4, 'alternate', 3.0, false);
    expect(semAtrito.secondaryValue).toBeCloseTo(10, 1);
    expect(comAtrito.secondaryValue).toBeCloseTo(8, 1);

    const rend80 = mechanicsEnergyMetricsAt('potenciaRendimento', 4, 'primary', 0, true);
    const rend50 = mechanicsEnergyMetricsAt('potenciaRendimento', 4, 'alternate', 0, true);
    expect(rend80.secondaryValue).toBe(1600);
    expect(rend50.secondaryValue).toBe(1000);

    expect(mechanicsEnergyMetricsAt('usinasEnergia', 4, 'primary', 0, true).secondaryValue).toBe(1);
    expect(mechanicsEnergyMetricsAt('usinasEnergia', 4, 'alternate', 0, true).tertiaryValue).toBe(1);

    const fus = mechanicsEnergyMetricsAt('massaEnergia', 4, 'primary', 0, true);
    const fis = mechanicsEnergyMetricsAt('massaEnergia', 4, 'alternate', 0, true);
    expect(fus.tertiaryValue).toBeCloseTo(0.004, 4);
    expect(fis.secondaryValue).toBe(200);

    const r1 = staticBeamReactions(1.0);
    const rMid = staticBeamReactions(1.5);
    expect(r1.fa).toBe(60);
    expect(r1.fb).toBe(40);
    expect(rMid.fa).toBe(50);
    expect(rMid.fb).toBe(50);
  });
});

describe('Bloco F2 de Física — interface e canvas 3D (todos os 11 capítulos)', () => {
  it.each(MOMENTUM_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', key => {
    const spec = MECHANICS_MOMENTUM_CHAPTERS[key];
    const { container } = render(<PhysicsMechanicsF2Immersion kind={key} />);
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
      delta: 0.016, elapsed: 2.0, rotation: -0.22, tilt: -0.28, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.fisica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makeMechanicsMomentumPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });

  it.each(ENERGY_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', key => {
    const spec = MECHANICS_ENERGY_CHAPTERS[key];
    const { container } = render(<PhysicsMechanicsF2Immersion kind={key} />);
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
      delta: 0.016, elapsed: 2.0, rotation: -0.22, tilt: -0.28, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.fisica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makeMechanicsEnergyPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });
});
