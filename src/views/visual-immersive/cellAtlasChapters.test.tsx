import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnatomyImmersion } from './AnatomyImmersion';
import { ATLAS_LABELS } from './atlasLabels';
import { followPieces, markEdge, placeMark, separateMarks } from './atlasMarks';
import * as chapters from './cellAtlasChapters';
import { ATLAS_CUTS, pieceUrl } from './atlasPieces';
import * as molecules from './moleculeAtlasChapters';
import * as tissues from './tissueAtlasChapters';
import { digestiveAnatomy } from './visceralAnatomy';
import { immersiveSceneFor } from './registry';

const scenes = [
  ['summary-biologia-nucleo-celular', chapters.nucleusBiology],
  ['summary-biologia-citoplasma-estrutura-e-componentes-i', chapters.cytoplasmSynthesisBiology],
  ['summary-biologia-citoplasma-estrutura-e-componentes-ii', chapters.cytoplasmDegradationBiology],
  ['summary-biologia-membranas-celulares', chapters.membraneBiology],
  ['summary-biologia-bioenergetica-fermentacao-e-respiracao', chapters.respirationBiology],
  ['summary-biologia-origem-da-vida-e-as-primeiras-celulas', molecules.originOfLifeBiology],
  ['summary-biologia-composicao-quimica-celular-compostos-inorganicos', molecules.waterSaltsBiology],
  ['summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios', molecules.energyReservesBiology],
  ['summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural', molecules.proteinStructureBiology],
  ['summary-biologia-proteinas-enzimas', molecules.enzymesBiology],
  ['summary-biologia-divisao-celular', tissues.cellDivisionBiology],
  ['summary-biologia-procariotos', tissues.prokaryotesBiology],
  ['summary-biologia-arquitetura-corporal-dos-animais-e-o-filo-dos-platelmintos-e-dos-nematodeos', tissues.flatwormsNematodesBiology],
  ['summary-biologia-morfofisiologia-vegetal-caules-e-folhas', tissues.stemsLeavesBiology],
  ['summary-biologia-traqueofitas-transpiracao-e-reposicao-rapida-de-agua', tissues.transpirationBiology],
] as const;
const file = (path: string) => readFileSync(join(process.cwd(), 'public', path));

describe('citologia em corte', () => {
  it.each(scenes)('%s abre e percorre todas as etapas', (id, chapter) => {
    expect(immersiveSceneFor(id)).not.toBeNull();
    render(<AnatomyImmersion chapter={chapter} />);
    const steps = screen.getByRole('navigation', { name: 'Etapas da experiência' });
    chapter.phases.forEach((phase, index) => {
      fireEvent.click(within(steps).getAllByRole('button')[index]);
      expect(screen.getByRole('img')).toHaveAccessibleName(phase.diagram);
    });
  });

  it('toda ilustração vem com o relevo medido na escultura', () => {
    for (const [, chapter] of scenes) for (const { art } of chapter.phases) {
      expect(file(art).length, art).toBeGreaterThan(20_000);
      expect(file(art.replace('.webp', '-depth.webp')).length, art).toBeGreaterThan(5_000);
    }
  });

  it('as etiquetas apontam para dentro da ilustração e são curtas', () => {
    for (const [, chapter] of scenes) for (const phase of chapter.phases) for (const mark of phase.marks ?? []) {
      expect(mark.text.length, mark.text).toBeLessThanOrEqual(24);
      for (const value of [...mark.at, ...mark.to]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
  });

  it('as peças que se movem vieram soltas da escultura, com o fundo inteiro atrás', () => {
    for (const [name, parts] of [
      ['mitose-anafase', ['dir', 'esq']], ['meiose-pares', ['dir', 'esq']], ['meiose-separa', ['dir', 'esq']],
      ['enzima-aberta', ['coral', 'ouro']], ['enzima-produtos', ['coral', 'ouro']],
    ] as const) {
      const art = chapters.cellArt(name);
      const cut = ATLAS_CUTS[art];
      expect(Object.keys(cut.pieces).sort(), name).toEqual(parts);
      expect(file(cut.plate!).length, name).toBeGreaterThan(20_000);
      expect(file(pieceUrl(art, 'plate-depth')).length, name).toBeGreaterThan(5_000);
      for (const part of parts) expect(file(pieceUrl(art, part)).length, part).toBeGreaterThan(2_000);
    }
  });

  it('compara a mesma bomba com e sem ATP', () => {
    render(<AnatomyImmersion chapter={chapters.membraneBiology} />);
    fireEvent.click(screen.getByRole('button', { name: 'Na⁺' }));
    expect(screen.getByRole('status')).toHaveTextContent(/O₂ é pequeno e apolar/);
    const steps = screen.getByRole('navigation', { name: 'Etapas da experiência' });
    fireEvent.click(within(steps).getByRole('button', { name: /ATP$/ }));
    const slider = screen.getByRole('slider', { name: /ATP disponível/ });
    expect(slider).toHaveAttribute('aria-valuetext', 'Com ATP');
    fireEvent.change(slider, { target: { value: '0' } });
    expect(slider).toHaveAttribute('aria-valuetext', 'Sem ATP');
    expect(screen.getByText('ciclos completos')).toBeInTheDocument();
  });
});

describe('etiqueta sobre a ilustração', () => {
  const box = { x: 0, y: 0, width: 200, height: 100 };
  it('não sai do palco, mesmo pedida no canto', () => {
    const label = placeMark([1, 1], 80, 20, box, box);
    expect(label.x + label.width).toBeLessThanOrEqual(200);
    expect(label.y + label.height).toBeLessThanOrEqual(100);
    expect(placeMark([0, 0], 80, 20, box, box).x).toBeGreaterThanOrEqual(0);
  });
  it('duas etiquetas no mesmo lugar se afastam sem sair do palco', () => {
    const label = { x: 100, y: 5, width: 80, height: 20 };
    const [first, second] = separateMarks([label, { ...label, x: 110 }], box);
    expect(first).toEqual(label);
    expect(second.x >= 184 || second.x + 80 <= 96 || second.y >= 29).toBe(true);
    expect(second.x + second.width).toBeLessThanOrEqual(200);
    expect(second.y + second.height).toBeLessThanOrEqual(100);
  });
  it('a linha encosta na moldura, e não no meio do texto', () => {
    expect(markEdge({ x: 10, y: 10, width: 40, height: 20 }, { x: 100, y: 15 })).toEqual({ x: 50, y: 15 });
  });
  it('desvia do número grande da cena', () => {
    const [label] = separateMarks([{ x: 10, y: 5, width: 60, height: 20 }], box, 4, [{ x: 0, y: 0, width: 50, height: 30 }]);
    expect(label.x >= 54 || label.y >= 34).toBe(true);
  });
  it('acompanha a peça que sai do lugar e ignora o que ela não cobre', () => {
    const mask = { data: new Uint8Array(16).fill(255), width: 4, height: 4 };
    // Peça de 0,1 a 0,3 levada 0,4 para a direita: o inverso devolve o ponto da tela à origem.
    const layout = { key: '', pieces: [{ box: [.1, .1, .2, .2] as const, mask, inverse: [1, 0, -.4, 0, 1, 0] as const, bounds: [.5, .1, .7, .3] as const }] };
    const [x, y] = followPieces([.2, .2], layout);
    expect(x).toBeCloseTo(.6);
    expect(y).toBeCloseTo(.2);
    expect(followPieces([.8, .8], layout)).toEqual([.8, .8]);
    expect(followPieces([.2, .2], null)).toEqual([.2, .2]);
  });
});

describe('etiquetas por ilustração', () => {
  it('toda arte rotulada existe, com ao menos dois nomes curtos sem repetição', () => {
    for (const [art, marks] of Object.entries(ATLAS_LABELS)) {
      expect(file(art).length, art).toBeGreaterThan(5_000);
      expect(marks.length, art).toBeGreaterThanOrEqual(2);
      expect(new Set(marks.map(mark => mark.text)).size, art).toBe(marks.length);
      for (const { text, at } of marks) {
        expect(text.length, text).toBeLessThanOrEqual(24);
        for (const value of at) { expect(value, text).toBeGreaterThanOrEqual(0); expect(value, text).toBeLessThanOrEqual(1); }
      }
    }
  });
  it('a vilosidade tem escultura própria, e não o trato digestório por baixo', () => {
    const phase = digestiveAnatomy.phases.at(-1)!;
    expect(phase.art).toBe('/visual-assets/cell-atlas/vilosidade.webp');
    expect(file(phase.art).length).toBeGreaterThan(20_000);
  });
});
