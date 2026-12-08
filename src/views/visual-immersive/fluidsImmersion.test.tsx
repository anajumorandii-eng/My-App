import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { FLUIDS_CHAPTERS } from './fluidsChapters';
import {
  buoyancyN, floatFraction, fluidsMetricsAt, makeFluidsPainter, pascalForceN, pressureKPa,
} from './fluidsModels';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import PhysicsFluidsImmersion from './PhysicsFluidsImmersion';
import { immersiveSceneFor } from './registry';

describe('Hidrostática — física pura e registro', () => {
  it('registra o capítulo no IMMERSIVE_SCENES', () => {
    expect(immersiveSceneFor(FLUIDS_CHAPTERS.hidrostatica.id)).not.toBeNull();
  });

  it('Stevin: 2 m de água somam 20 kPa aos 100 kPa da atmosfera', () => {
    expect(pressureKPa(2)).toBe(120);
    expect(fluidsMetricsAt('hidrostatica', 1, 'primary', 0, true).secondaryValue).toBeGreaterThan(10);
  });

  it('Pascal: 40 N em 5 cm² viram 1.600 N em 200 cm²', () => {
    expect(pascalForceN(40, 5, 200)).toBe(1600);
    expect(fluidsMetricsAt('hidrostatica', 2, 'primary', 0, true).secondaryValue).toBe(1600);
  });

  it('Arquimedes: bloco de 2 L recebe 20 N todo submerso e o empuxo cresce com a imersão', () => {
    expect(buoyancyN(0.002)).toBe(20);
    const cedo = fluidsMetricsAt('hidrostatica', 3, 'primary', 0.3, false);
    const tarde = fluidsMetricsAt('hidrostatica', 3, 'primary', 4.0, false);
    expect(tarde.secondaryValue).toBeCloseTo(20, 0);
    expect(tarde.secondaryValue).toBeGreaterThan(cedo.secondaryValue);
  });

  it('Flutua 60% (E = P = 12 N) × afunda com normal de 30 N', () => {
    expect(floatFraction(600)).toBeCloseTo(0.6, 5);
    expect(fluidsMetricsAt('hidrostatica', 4, 'primary', 0, true).secondaryValue).toBeCloseTo(12, 5);
    expect(fluidsMetricsAt('hidrostatica', 4, 'alternate', 0, true).secondaryValue).toBe(30);
  });
});

describe('Hidrostática — interface e canvas 3D', () => {
  it('percorre as 5 etapas, alterna a comparação e pinta o canvas 3D', () => {
    const spec = FLUIDS_CHAPTERS.hidrostatica;
    const { container } = render(<PhysicsFluidsImmersion kind="hidrostatica" />);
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
    const painter = makeFluidsPainter();
    for (let phase = 0; phase < 5; phase++) {
      painter(frame, 'hidrostatica', phase, phase === 4 ? 'alternate' : 'primary', stage, null);
    }
    expect(ctx.fill.mock.calls.length + ctx.stroke.mock.calls.length).toBeGreaterThan(20);
  });
});
