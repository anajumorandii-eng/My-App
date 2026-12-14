import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ChemistryOrganicImmersion, { organicFullSceneAt, type OrganicFullKey } from './ChemistryOrganicImmersion';
import { ORGANIC_FOUNDATIONS_CHAPTERS } from './organicFoundationsChapters';
import { ORGANIC_REACTIONS_B_CHAPTERS } from './organicReactionsBChapters';
import { immersiveSceneFor } from './registry';

const ALL_KINDS: OrganicFullKey[] = [
  'introOrg',
  'nomenclaturaHc',
  'nomenclaturaOx',
  'funcoesOrg',
  'isomeria',
  'combustiveis',
  'interpretando',
  'alcoois',
  'transesterificacao',
  'acidezPka',
];

const ALL_SPECS = {
  ...ORGANIC_FOUNDATIONS_CHAPTERS,
  ...ORGANIC_REACTIONS_B_CHAPTERS,
};

function makeFakeCanvasContext() {
  const gradient = { addColorStop: vi.fn() };
  return {
    save: vi.fn(),
    restore: vi.fn(),
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
    arc: vi.fn(),
    ellipse: vi.fn(),
    roundRect: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    clip: vi.fn(),
    setLineDash: vi.fn(),
    fillText: vi.fn(),
    strokeText: vi.fn(),
    drawImage: vi.fn(),
    measureText: vi.fn(() => ({ width: 52 })),
    createLinearGradient: vi.fn(() => gradient),
    createRadialGradient: vi.fn(() => gradient),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
  };
}

describe('Bloco Q3 completo de Química Orgânica em 3D (10 capítulos)', () => {
  let ctxSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    ctxSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => makeFakeCanvasContext() as unknown as CanvasRenderingContext2D,
    );
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1));
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
  });

  afterEach(() => {
    ctxSpy.mockRestore();
    vi.unstubAllGlobals();
  });

  it('registra todos os 10 capítulos de Q3 no registro oficial de cenas imersivas', () => {
    for (const kind of ALL_KINDS) {
      expect(immersiveSceneFor(ALL_SPECS[kind].id)).not.toBeNull();
    }
  });

  it('todos os modelos 3D geram átomos, ligações e movimento contínuo real entre quadros', () => {
    for (const kind of ALL_KINDS) {
      const s0 = organicFullSceneAt(kind, 2, 'primary', 0.4, false, 'caderno');
      const s1 = organicFullSceneAt(kind, 2, 'primary', 2.4, false, 'caderno');
      expect(s0.atoms.length).toBeGreaterThanOrEqual(4);
      expect(s0.bonds.length).toBeGreaterThanOrEqual(3);
      expect(JSON.stringify(s0.atoms)).not.toEqual(JSON.stringify(s1.atoms));
    }
  });

  it('isomeria óptica gera plano-espelho 3D e par de enantiômeros especulares', () => {
    const snap = organicFullSceneAt('isomeria', 3, 'primary', 1.0, false, 'noite');
    expect(snap.planes?.length).toBe(1);
    const leftC = snap.atoms.find(a => a.id === 'cl');
    const rightC = snap.atoms.find(a => a.id === 'cr');
    expect(leftC && rightC).toBeTruthy();
    expect(leftC!.pos[0]).toBeCloseTo(-rightC!.pos[0], 3);
  });

  it('combustíveis fósseis separa frações em 3 bandejas térmicas na torre de destilação', () => {
    const snap = organicFullSceneAt('combustiveis', 1, 'primary', 3.4, false, 'caderno');
    expect(snap.planes?.length).toBe(3);
    const gas = snap.atoms.find(a => a.id === 'g1')!;
    const mid = snap.atoms.find(a => a.id === 'm2')!;
    const heavy = snap.atoms.find(a => a.id === 'b3')!;
    expect(gas.pos[1]).toBeGreaterThan(mid.pos[1]);
    expect(mid.pos[1]).toBeGreaterThan(heavy.pos[1]);
  });

  it('acidez e pKa exibe ligações de ressonância no acetato e ausência de ressonância no etóxido', () => {
    const acetate = organicFullSceneAt('acidezPka', 4, 'primary', 1.2, false, 'noite');
    const ethoxide = organicFullSceneAt('acidezPka', 4, 'alternate', 1.2, false, 'noite');
    expect(acetate.bonds.filter(b => b.kind === 'resonance').length).toBe(2);
    expect(ethoxide.bonds.filter(b => b.kind === 'resonance').length).toBe(0);
  });

  it.each(ALL_KINDS)('%s percorre as 5 etapas, alterna a comparação e pinta o canvas 3D sem erros', kind => {
    const spec = ALL_SPECS[kind];
    const { container } = render(<ChemistryOrganicImmersion kind={kind} temaInicial="caderno" />);

    const steps = Array.from(container.querySelectorAll<HTMLButtonElement>('.cr-rail .cr-step'));
    expect(steps).toHaveLength(5);

    for (const step of steps) {
      fireEvent.click(step);
    }

    const altBtn = screen.getByRole('button', { name: spec.alternateButton });
    fireEvent.click(altBtn);
    expect(altBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(spec.alternate.reading.number)).toBeInTheDocument();
  });
});
