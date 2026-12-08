import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { DYNAMICS_CHAPTERS, type DynamicsChapterKey } from './dynamicsChapters';
import { dynamicsMetricsAt, makeDynamicsPainter } from './dynamicsModels';
import { DYNAMICS_EXT_CHAPTERS, type DynamicsExtKey } from './dynamicsExtChapters';
import { dynamicsExtMetricsAt, makeDynamicsExtPainter } from './dynamicsExtModels';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import PhysicsDynamicsExtImmersion from './PhysicsDynamicsExtImmersion';
import PhysicsDynamicsImmersion from './PhysicsDynamicsImmersion';
import { immersiveSceneFor } from './registry';

const KEYS: readonly DynamicsChapterKey[] = ['forcaTipos', 'resultante', 'leisNewton', 'forcaContato'];
const EXT_KEYS: readonly DynamicsExtKey[] = ['atwood', 'gravitacao', 'circular', 'planoVertical', 'orbitas', 'balistica', 'mhs'];

describe('Bloco F1 de Física (Dinâmica completa) — física pura e registro', () => {
  it('registra todos os onze capítulos do Bloco F1 no IMMERSIVE_SCENES', () => {
    for (const key of KEYS) {
      expect(immersiveSceneFor(DYNAMICS_CHAPTERS[key].id), key).not.toBeNull();
    }
    for (const key of EXT_KEYS) {
      expect(immersiveSceneFor(DYNAMICS_EXT_CHAPTERS[key].id), key).not.toBeNull();
    }
  });

  it('Força e Tipos: mola k=400 N/m estica 20 cm na Terra (80 N) e encurta para 8 cm em g=4 (32 N)', () => {
    const terra = dynamicsMetricsAt('forcaTipos', 4, 'primary', 0, true);
    const planeta = dynamicsMetricsAt('forcaTipos', 4, 'alternate', 0, true);
    expect(terra.primaryForceN).toBe(80);
    expect(terra.springExtensionCm).toBe(20);
    expect(planeta.primaryForceN).toBe(32);
    expect(planeta.springExtensionCm).toBe(8);
  });

  it('Resultante: opostas dão 30 N, ortogonais dão 10√2 N e MRU desloca com FR = 0', () => {
    const opp = dynamicsMetricsAt('resultante', 0, 'primary', 1.8, false);
    expect(opp.responseForceN).toBe(30);
    expect(opp.accelMs2).toBe(6);

    const ortho = dynamicsMetricsAt('resultante', 1, 'primary', 0, true);
    expect(ortho.responseForceN).toBeCloseTo(14.14, 1);

    const mruA = dynamicsMetricsAt('resultante', 4, 'alternate', 0.6, false);
    const mruB = dynamicsMetricsAt('resultante', 4, 'alternate', 2.2, false);
    expect(mruA.responseForceN).toBe(0);
    expect(mruB.displacement).toBeGreaterThan(mruA.displacement + 40);
  });

  it('Leis de Newton: 3ª lei separa 5 kg (dobro da distância) de 10 kg; elevador mede N=840 N vs 560 N', () => {
    const action = dynamicsMetricsAt('leisNewton', 2, 'primary', 2.4, false);
    expect(action.primaryForceN).toBe(40);
    expect(action.responseForceN).toBe(40);
    expect(Math.abs(action.displacement)).toBeGreaterThan(Math.abs(action.secondaryDisplacement!));

    const upEarly = dynamicsMetricsAt('leisNewton', 4, 'primary', 0.6, false);
    const upLate = dynamicsMetricsAt('leisNewton', 4, 'primary', 2.4, false);
    const downEarly = dynamicsMetricsAt('leisNewton', 4, 'alternate', 0.6, false);
    const downLate = dynamicsMetricsAt('leisNewton', 4, 'alternate', 2.4, false);
    expect(upLate.responseForceN).toBe(840);
    expect(downLate.responseForceN).toBe(560);
    expect(upLate.displacement).toBeGreaterThan(upEarly.displacement + 25);
    expect(downLate.displacement).toBeLessThan(downEarly.displacement - 25);
  });

  it('Força de Contato: estático se ajusta em 30 N parado e após ruptura cai de 40 N para 30 N cinético', () => {
    const est = dynamicsMetricsAt('forcaContato', 4, 'primary', 0, true);
    expect(est.primaryForceN).toBe(30);
    expect(est.responseForceN).toBe(30);
    expect(est.accelMs2).toBe(0);

    const cin = dynamicsMetricsAt('forcaContato', 4, 'alternate', 1.8, false);
    expect(cin.primaryForceN).toBe(50);
    expect(cin.responseForceN).toBe(30);
    expect(cin.accelMs2).toBe(2);
  });

  it('Atwood, Gravitação, Circular, Loop, Órbitas, Balística e MHS reproduzem os cálculos canônicos', () => {
    const atw = dynamicsExtMetricsAt('atwood', 1, 'primary', 1.5, false);
    expect(atw.resultantValue).toBe(2.5);
    expect(atw.secondaryValue).toBe(37.5);

    const grav2x = dynamicsExtMetricsAt('gravitacao', 1, 'primary', 0, true);
    expect(grav2x.secondaryValue).toBeCloseTo(0.25, 2);
    expect(dynamicsExtMetricsAt('gravitacao', 4, 'alternate', 0, true).secondaryValue).toBe(5);

    const loopCrit = dynamicsExtMetricsAt('planoVertical', 4, 'primary', 0, true);
    const loopFast = dynamicsExtMetricsAt('planoVertical', 4, 'alternate', 0, true);
    expect(loopCrit.secondaryValue).toBe(0);
    expect(loopFast.secondaryValue).toBe(6250);

    const orbLow = dynamicsExtMetricsAt('orbitas', 4, 'primary', 0, true);
    const orbGeo = dynamicsExtMetricsAt('orbitas', 4, 'alternate', 0, true);
    expect(orbLow.secondaryValue).toBeCloseTo(7.56, 2);
    expect(orbGeo.resultantValue).toBe(24);

    const bal30 = dynamicsExtMetricsAt('balistica', 4, 'primary', 0, true);
    const bal45 = dynamicsExtMetricsAt('balistica', 4, 'alternate', 0, true);
    expect(bal30.resultantValue).toBeCloseTo(138.56, 1);
    expect(bal45.resultantValue).toBeCloseTo(160, 1);

    const mhs10 = dynamicsExtMetricsAt('mhs', 4, 'primary', 0, true);
    const mhs20 = dynamicsExtMetricsAt('mhs', 4, 'alternate', 0, true);
    expect(mhs10.secondaryValue).toBeCloseTo(2, 2);
    expect(mhs20.secondaryValue).toBeCloseTo(4, 2);
  });
});

describe('Bloco F1 de Física — interface e canvas 3D (todos os 11 capítulos)', () => {
  it.each(KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D sem erros', key => {
    const spec = DYNAMICS_CHAPTERS[key];
    const { container } = render(<PhysicsDynamicsImmersion kind={key} />);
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
      delta: 0.016, elapsed: 2.0, rotation: -0.26, tilt: -0.28, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.fisica.noite.canvas, tema: 'noite', dragging: false,
    };
    const painter = makeDynamicsPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length).toBeGreaterThan(20);
  });

  it.each(EXT_KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D sem erros', key => {
    const spec = DYNAMICS_EXT_CHAPTERS[key];
    const { container } = render(<PhysicsDynamicsExtImmersion kind={key} />);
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
    const painter = makeDynamicsExtPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, key, phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });
});
