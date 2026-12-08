import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { makeChemistryPainter } from './chemistry3d';
import { esterificationSceneAt, reactionMetricsAt } from './esterificationModel';
import EsterificationImmersion, { ESTERIFICATION_PHASES } from './EsterificationImmersion';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import { vLen, vSub } from './physics3d';
import { immersiveSceneFor } from './registry';

const etapas = () => screen.getAllByRole('button', { name: /^0[1-5]/ });
const leitura = (container: HTMLElement) => container.querySelector('.cr-temp-number')?.textContent;

describe('modelo molecular 3D de esterificação e saponificação', () => {
  it('conserva estequiometria exata (4 C, 3 O, 10 H) dos reagentes até os produtos', () => {
    const countElements = (phase: number) => {
      const snap = esterificationSceneAt(phase, 'esterificacao', 2.5, true, 'noite');
      return snap.atoms.reduce<Record<string, number>>((acc, atom) => {
        acc[atom.el] = (acc[atom.el] ?? 0) + 1;
        return acc;
      }, {});
    };
    const reagentes = countElements(0);
    const ester = countElements(3);
    expect(reagentes).toEqual({ C: 4, O: 3, H: 10 });
    expect(ester).toEqual(reagentes);
  });

  it('rastreia o oxigênio correto: o –OH do ácido vira H₂O e o O do álcool fecha a ponte éster', () => {
    const produto = esterificationSceneAt(3, 'esterificacao', 0, true, 'noite');
    const findBond = (a: string, b: string) =>
      produto.bonds.find(bond => (bond.from === a && bond.to === b) || (bond.from === b && bond.to === a));
    // C–OH do ácido e O–H do álcool foram rompidos; nova ponte C–O_alc e nova ligação da água existem.
    expect(findBond('c_carb', 'o_acid')?.strength ?? 0).toBe(0);
    expect(findBond('o_alc', 'h_alc')?.strength ?? 0).toBe(0);
    expect(findBond('c_carb', 'o_alc')?.strength).toBe(1);
    expect(findBond('o_acid', 'h_acid')?.strength).toBe(1);
    expect(findBond('o_acid', 'h_alc')?.strength).toBe(1);
  });

  it('separa fisicamente a H₂O do éster durante a etapa de condensação', () => {
    const early = esterificationSceneAt(2, 'esterificacao', 0.4, false, 'noite');
    const late = esterificationSceneAt(2, 'esterificacao', 4.1, false, 'noite');
    const dist = (snap: typeof early) => {
      const c = snap.atoms.find(a => a.id === 'c_carb')!;
      const oWater = snap.atoms.find(a => a.id === 'o_acid')!;
      return vLen(vSub(oWater.pos, c.pos));
    };
    expect(dist(late)).toBeGreaterThan(dist(early) + 40);
  });

  it('saponificação rompe a ponte éster e separa o álcool do carboxilato + Na⁺', () => {
    const early = esterificationSceneAt(4, 'saponificacao', 0.4, false, 'noite');
    const late = esterificationSceneAt(4, 'saponificacao', 4.1, false, 'noite');
    const bondEarly = early.bonds.find(b => b.from === 'c_carb' && b.to === 'o_alc')!;
    const bondLate = late.bonds.find(b => b.from === 'c_carb' && b.to === 'o_alc')!;
    expect(bondEarly.strength).toBeGreaterThan(0.9);
    expect(bondLate.strength).toBeLessThan(0.05);
    expect(late.atoms.some(a => a.el === 'Na')).toBe(true);
    const sepEarly = vLen(vSub(early.atoms.find(a => a.id === 'o_alc')!.pos, early.atoms.find(a => a.id === 'c_carb')!.pos));
    const sepLate = vLen(vSub(late.atoms.find(a => a.id === 'o_alc')!.pos, late.atoms.find(a => a.id === 'c_carb')!.pos));
    expect(sepLate).toBeGreaterThan(sepEarly + 30);
    expect(reactionMetricsAt(4, 'saponificacao', 4.1, false).saponificationCleavage).toBeGreaterThan(0.9);
  });
});

describe('cena imersiva 3D de esterificação', () => {
  it('está registrada para o capítulo exato de Ácidos Graxos e Esterificação', () => {
    expect(immersiveSceneFor('summary-quimica-acidos-graxos-e-esterificacao')).not.toBeNull();
  });

  it('percorre as cinco etapas e verifica as quatro previsões da química orgânica', () => {
    const { container } = render(<EsterificationImmersion />);
    expect(etapas()).toHaveLength(5);
    expect(leitura(container)).toBe('R–COOH');
    fireEvent.click(etapas()[2]);
    expect(leitura(container)).toBe('− H₂O');
    fireEvent.click(etapas()[3]);
    expect(leitura(container)).toBe('R–COO–R′');

    const certas = ESTERIFICATION_PHASES.filter(p => p.predict).map(p => p.predict!.options[p.predict!.right]);
    expect(certas).toEqual([
      'Do ácido carboxílico',
      'Água (H₂O)',
      'Formar mais éster',
      'Não: saponificação quebra o éster em sabão e álcool',
    ]);
  });

  it('alterna entre esterificação (síntese) e saponificação (clivagem) na última etapa', () => {
    const { container } = render(<EsterificationImmersion />);
    fireEvent.click(etapas()[4]);
    expect(leitura(container)).toBe('Síntese ⇌');
    fireEvent.click(screen.getByRole('button', { name: 'Saponificação (NaOH → sabão)' }));
    expect(leitura(container)).toBe('Clivagem →');
    expect(screen.getByText(/forma o sal carboxilato/)).toBeInTheDocument();
  });

  it('desenha esferas 3D e desloca a H₂O para cima no canvas entre dois quadros', () => {
    const stage = { left: 16, right: 374, top: 220, bottom: 460 };
    const mkCtx = () => ({ ...canvasContext, drawImage: vi.fn(), fillText: vi.fn(), strokeText: vi.fn(), stroke: vi.fn() });
    const mkFrame = (ctx: CanvasRenderingContext2D, elapsed: number): ImmersiveFrame => ({
      ctx, width: 390, height: 840, mobile: true, delta: 0.016, elapsed, rotation: 0.24, tilt: 0.16,
      zoom: 1, ease: 1, still: false, changed: false, pal: TINTAS.quimica.noite.canvas, tema: 'noite', dragging: false,
    });
    const painter = makeChemistryPainter();
    const ctxEarly = mkCtx();
    painter(mkFrame(ctxEarly as unknown as CanvasRenderingContext2D, 0.4), esterificationSceneAt(2, 'esterificacao', 0.4, false, 'noite'), stage, null);
    const ctxLate = mkCtx();
    painter(mkFrame(ctxLate as unknown as CanvasRenderingContext2D, 4.1), esterificationSceneAt(2, 'esterificacao', 4.1, false, 'noite'), stage, null);

    expect(ctxEarly.drawImage).toHaveBeenCalledTimes(17);
    expect(ctxLate.drawImage).toHaveBeenCalledTimes(17);
    // A etiqueta "H₂O liberada" aparece no quadro posterior depois da separação.
    expect(ctxLate.fillText.mock.calls.some(c => c[0] === 'H₂O liberada')).toBe(true);
  });
});
