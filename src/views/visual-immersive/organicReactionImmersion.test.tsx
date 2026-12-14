import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { canvasContext } from '../../testSetup';
import { makeChemistryPainter } from './chemistry3d';
import ChemistryReactionImmersion from './ChemistryReactionImmersion';
import { TINTAS } from './immersivePalette';
import type { ImmersiveFrame } from './immersiveStage';
import { ORGANIC_REACTION_CHAPTERS } from './organicReactionChapters';
import { organicReactionSceneAt, type OrganicReactionKey } from './organicReactionModels';
import { vLen, vSub } from './physics3d';
import { immersiveSceneFor } from './registry';

const KEYS: readonly OrganicReactionKey[] = ['adicao', 'substituicao', 'oxidacao', 'polimeros'];

describe('Lote Q3b-1 de Química Orgânica — modelos 3D', () => {
  it('registra os quatro capítulos no IMMERSIVE_SCENES', () => {
    for (const key of KEYS) {
      expect(immersiveSceneFor(ORGANIC_REACTION_CHAPTERS[key].id), key).not.toBeNull();
    }
  });

  it('Adição (Markovnikov): abre π, liga H no CH₂ terminal e fecha C–Br no carbono central', () => {
    const start = organicReactionSceneAt('adicao', 0, 'primary', 0, true, 'noite');
    const final = organicReactionSceneAt('adicao', 3, 'primary', 0, true, 'noite');
    expect(start.bonds.find(b => b.from === 'c_mid' && b.to === 'c_end')?.order).toBe(2);
    expect(final.bonds.find(b => b.from === 'c_mid' && b.to === 'c_end')?.order).toBe(1);
    expect(final.bonds.find(b => b.from === 'c_end' && b.to === 'h_br')?.strength).toBe(1);
    expect(final.bonds.find(b => b.from === 'c_mid' && b.to === 'br')?.strength).toBe(1);
    expect(final.bonds.find(b => b.from === 'h_br' && b.to === 'br')?.strength).toBe(0);
  });

  it('Substituição: troca H por Cl liberando HCl e no benzeno preserva as 6 ligações do anel', () => {
    const subFinal = organicReactionSceneAt('substituicao', 2, 'primary', 4.0, false, 'noite');
    expect(subFinal.bonds.find(b => b.from === 'c' && b.to === 'cl2')?.strength).toBeGreaterThan(0.9);
    expect(subFinal.bonds.find(b => b.from === 'h_sub' && b.to === 'cl1')?.strength).toBeGreaterThan(0.9);
    expect(subFinal.bonds.find(b => b.from === 'c' && b.to === 'h_sub')?.strength).toBeLessThan(0.1);

    const benzene = organicReactionSceneAt('substituicao', 3, 'primary', 4.0, false, 'noite');
    const ringBonds = benzene.bonds.filter(b => b.from.startsWith('bc') && b.to.startsWith('bc'));
    expect(ringBonds).toHaveLength(6);
    expect(ringBonds.filter(b => b.order === 2)).toHaveLength(3);

    // SN2 inverte os 3 H de lado (-x → +x) e expulsa Br⁻.
    const sn2Early = organicReactionSceneAt('substituicao', 4, 'alternate', 0.3, false, 'noite');
    const sn2Late = organicReactionSceneAt('substituicao', 4, 'alternate', 4.1, false, 'noite');
    expect(sn2Early.atoms.find(a => a.id === 'h1')!.pos[0]).toBeLessThan(0);
    expect(sn2Late.atoms.find(a => a.id === 'h1')!.pos[0]).toBeGreaterThan(0);
  });

  it('Oxidação: branda preserva ligação C–C (diol) e enérgica rompe C=C separando os fragmentos', () => {
    const branda = organicReactionSceneAt('oxidacao', 1, 'primary', 4.0, false, 'noite');
    expect(branda.bonds.find(b => b.from === 'c1' && b.to === 'c2')?.strength).toBe(1);
    expect(branda.bonds.find(b => b.from === 'c1' && b.to === 'o1')?.strength).toBeGreaterThan(0.9);

    const energEarly = organicReactionSceneAt('oxidacao', 2, 'primary', 0.3, false, 'noite');
    const energLate = organicReactionSceneAt('oxidacao', 2, 'primary', 4.1, false, 'noite');
    expect(energEarly.bonds.find(b => b.from === 'cl2' && b.to === 'cr2')?.strength).toBeGreaterThan(0.9);
    expect(energLate.bonds.find(b => b.from === 'cl2' && b.to === 'cr2')?.strength).toBe(0);
    const gapEarly = vLen(vSub(energEarly.atoms.find(a => a.id === 'cr2')!.pos, energEarly.atoms.find(a => a.id === 'cl2')!.pos));
    const gapLate = vLen(vSub(energLate.atoms.find(a => a.id === 'cr2')!.pos, energLate.atoms.find(a => a.id === 'cl2')!.pos));
    expect(gapLate).toBeGreaterThan(gapEarly + 35);
  });

  it('Polímeros: adição encaixa os 3 etenos sem subproduto e condensação libera H₂O para cima', () => {
    const addEarly = organicReactionSceneAt('polimeros', 1, 'primary', 0.3, false, 'noite');
    const addLate = organicReactionSceneAt('polimeros', 1, 'primary', 4.1, false, 'noite');
    expect(addEarly.atoms.length).toBe(addLate.atoms.length);
    expect(addLate.bonds.find(b => b.from === 'pc1' && b.to === 'pc2')?.strength).toBeGreaterThan(0.9);
    expect(addLate.bonds.find(b => b.from === 'pc3' && b.to === 'pc4')?.strength).toBeGreaterThan(0.9);

    const condEarly = organicReactionSceneAt('polimeros', 3, 'primary', 0.3, false, 'noite');
    const condLate = organicReactionSceneAt('polimeros', 3, 'primary', 4.2, false, 'noite');
    expect(condLate.atoms.find(a => a.id === 'o_acid')!.pos[1]).toBeGreaterThan(condEarly.atoms.find(a => a.id === 'o_acid')!.pos[1] + 60);
  });
});

describe('Lote Q3b-1 de Química Orgânica — interface e canvas 3D', () => {
  it.each(KEYS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas sem erros', key => {
    const spec = ORGANIC_REACTION_CHAPTERS[key];
    const { container } = render(<ChemistryReactionImmersion kind={key} />);
    const steps = screen.getAllByRole('button', { name: /^0[1-5]/ });
    expect(steps).toHaveLength(5);
    expect(container.querySelector('.cr-temp-number')?.textContent).toBe(spec.phases[0].number);

    fireEvent.click(steps[4]);
    expect(screen.getByRole('button', { name: spec.primaryButton })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: spec.alternateButton }));
    expect(container.querySelector('.cr-temp-number')?.textContent).toBe(spec.alternate.reading.number);

    const stage = { left: 16, right: 374, top: 220, bottom: 460 };
    const ctx = { ...canvasContext, drawImage: vi.fn(), fillText: vi.fn(), strokeText: vi.fn(), stroke: vi.fn() };
    const frame: ImmersiveFrame = {
      ctx: ctx as unknown as CanvasRenderingContext2D, width: 390, height: 840, mobile: true,
      delta: 0.016, elapsed: 3.2, rotation: 0.22, tilt: 0.16, zoom: 1, ease: 1, still: false, changed: false,
      pal: TINTAS.quimica.noite.canvas, tema: 'noite', dragging: false,
    };
    makeChemistryPainter()(frame, organicReactionSceneAt(key, 2, 'primary', 3.2, false, 'noite'), stage, null);
    expect(ctx.drawImage.mock.calls.length).toBeGreaterThanOrEqual(7);
  });
});
