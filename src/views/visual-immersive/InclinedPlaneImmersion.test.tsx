import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import {
  CANONICAL_ANGLE_DEG, CANONICAL_MASS_KG, HEAVY_MASS_KG, KINETIC_MU, STATIC_LOCK_MU,
  criticalAngleDeg, forcesOnIncline, inclineSceneAt, slideStateAt,
} from './inclinedPlanePhysics';
import InclinedPlaneImmersion, { INCLINED_PHASES, makeInclinedPlanePainter } from './InclinedPlaneImmersion';
import { immersiveSceneFor } from './registry';

const etapas = () => screen.getAllByRole('button', { name: /^0[1-5]/ });
const leitura = (container: HTMLElement) => container.querySelector('.cr-temp-number')?.textContent;

describe('física do plano inclinado', () => {
  it('calcula decomposição canônica a 30° sem atrito (10 kg → Px = 50 N, a = 5 m/s²)', () => {
    const f = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
    expect(f.weightN).toBeCloseTo(100, 4);
    expect(f.pxN).toBeCloseTo(50, 4);
    expect(f.normalN).toBeCloseTo(86.6025, 3);
    expect(f.normalN).toBeLessThan(f.weightN);
    expect(f.accelMs2).toBeCloseTo(5, 4);
    expect(f.slides).toBe(true);
  });

  it('aceleração sem atrito independe da massa (10 kg e 20 kg empatam)', () => {
    const light = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
    const heavy = forcesOnIncline(HEAVY_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
    expect(heavy.weightN).toBeCloseTo(light.weightN * 2, 4);
    expect(heavy.pxN).toBeCloseTo(light.pxN * 2, 4);
    expect(heavy.normalN).toBeCloseTo(light.normalN * 2, 4);
    expect(heavy.accelMs2).toBeCloseTo(light.accelMs2, 6);
  });

  it('atrito cinético reduz a aceleração e atrito estático alto trava ambos os blocos', () => {
    const kinetic = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0.3, KINETIC_MU);
    expect(kinetic.slides).toBe(true);
    expect(kinetic.accelMs2).toBeGreaterThan(0);
    expect(kinetic.accelMs2).toBeLessThan(5);

    const lockedLight = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, STATIC_LOCK_MU, STATIC_LOCK_MU);
    const lockedHeavy = forcesOnIncline(HEAVY_MASS_KG, CANONICAL_ANGLE_DEG, STATIC_LOCK_MU, STATIC_LOCK_MU);
    expect(lockedLight.slides).toBe(false);
    expect(lockedHeavy.slides).toBe(false);
    expect(lockedLight.accelMs2).toBe(0);
    expect(lockedHeavy.accelMs2).toBe(0);
    expect(criticalAngleDeg(STATIC_LOCK_MU)).toBeGreaterThan(CANONICAL_ANGLE_DEG);
  });

  it('bloco desloca-se em MRUV entre dois quadros temporais e deixa marcas espaçadas', () => {
    const early = slideStateAt(5, 0.7, false);
    const late = slideStateAt(5, 2.2, false);
    expect(late.sNorm).toBeGreaterThan(early.sNorm + 0.35);
    expect(late.strobes.length).toBeGreaterThanOrEqual(2);
    // Distâncias entre marcas consecutivas crescem (s ∝ t²).
    const frozen = slideStateAt(5, 0, true);
    expect(frozen.strobes[2] - frozen.strobes[1]).toBeGreaterThan(frozen.strobes[1] - frozen.strobes[0]);
  });

  it('etapa de comparação mantém 10 kg e 20 kg na mesma posição ao longo da descida', () => {
    const frame = inclineSceneAt(4, 'massas', 1.5, false);
    expect(frame.blocks).toHaveLength(2);
    expect(frame.blocks[0].kinematics.sNorm).toBeCloseTo(frame.blocks[1].kinematics.sNorm, 6);
    expect(frame.blocks[0].kinematics.sNorm).toBeGreaterThan(0.15);
  });
});

describe('cena imersiva 3D do plano inclinado', () => {
  it('está registrada para o capítulo exato de Plano Inclinado', () => {
    expect(immersiveSceneFor('summary-fisica-plano-inclinado')).not.toBeNull();
  });

  it('percorre as cinco etapas com leituras físicas coerentes', () => {
    const { container } = render(<InclinedPlaneImmersion />);
    expect(etapas()).toHaveLength(5);
    expect(leitura(container)).toBe('30°');
    fireEvent.click(etapas()[1]);
    expect(leitura(container)).toBe('50 N');
    fireEvent.click(etapas()[2]);
    expect(leitura(container)).toBe('5,0 m/s²');
    fireEvent.click(etapas()[3]);
    expect(leitura(container)).toBe('2,8 m/s²');
    fireEvent.click(etapas()[4]);
    expect(leitura(container)).toBe('5,0 m/s²');
  });

  it('as quatro previsões têm as respostas corretas da dinâmica', () => {
    const certas = INCLINED_PHASES.filter(p => p.predict).map(p => p.predict!.options[p.predict!.right]);
    expect(certas).toEqual([
      'Menor que o peso (N = P·cos θ)',
      'Px = P·sen θ',
      'Rampa acima, contra o deslizamento',
      'Não: ambos descem com a mesma aceleração',
    ]);
    expect(INCLINED_PHASES[4].predict).toBeUndefined();
  });

  it('na última etapa alterna entre empate 10 kg vs 20 kg e travamento por atrito estático', () => {
    const { container } = render(<InclinedPlaneImmersion />);
    fireEvent.click(etapas()[4]);
    expect(screen.getByRole('button', { name: '10 kg vs 20 kg (sem atrito)' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Atrito alto trava ambos' }));
    expect(leitura(container)).toBe('a = 0');
    expect(screen.getByText(/ficam travados em repouso/)).toBeInTheDocument();
  });

  it('pinta o palco 3D sem erro em quadros distintos e muda a posição do bloco', () => {
    const stage = { left: 16, right: 374, top: 220, bottom: 460 };
    const mkCtx = () => ({ ...canvasContext, fillText: vi.fn(), strokeText: vi.fn(), fill: vi.fn(), stroke: vi.fn() });
    const mkFrame = (ctx: CanvasRenderingContext2D, elapsed: number): ImmersiveFrame => ({
      ctx, width: 390, height: 840, mobile: true, delta: 0.016, elapsed, rotation: -0.28, tilt: -0.32,
      zoom: 1, ease: 1, still: false, changed: false, pal: TINTAS.fisica.noite.canvas, tema: 'noite', dragging: false,
    });
    const painter = makeInclinedPlanePainter();
    const ctxEarly = mkCtx();
    painter(mkFrame(ctxEarly as unknown as CanvasRenderingContext2D, 0.5), 2, 'massas', stage, null);
    const ctxLate = mkCtx();
    painter(mkFrame(ctxLate as unknown as CanvasRenderingContext2D, 2.0), 2, 'massas', stage, null);

    const massEarly = ctxEarly.fillText.mock.calls.find(c => c[0] === '10 kg');
    const massLate = ctxLate.fillText.mock.calls.find(c => c[0] === '10 kg');
    expect(massEarly).toBeDefined();
    expect(massLate).toBeDefined();
    // O bloco realmente desceu para a direita e para baixo no canvas.
    expect(massLate![1]).toBeGreaterThan(massEarly![1] + 20);
    expect(massLate![2]).toBeGreaterThan(massEarly![2] + 10);
  });
});
