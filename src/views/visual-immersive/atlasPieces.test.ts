import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ATLAS_CUTS, movePiecePoint, pieceLayers, pieceUrl, reliefPiece, unmovePiecePoint } from './atlasPieces';
import { composeDepth } from './atlasRelief';
import * as animals from './animalAtlasChapters';
import * as cells from './cellAtlasChapters';
import * as coordinated from './coordinatedAnatomy';
import * as micro from './microAtlasChapters';
import * as molecules from './moleculeAtlasChapters';
import * as respiratory from './respiratoryAnatomy';
import * as ecology from './ecoAtlasChapters';
import * as greens from './greenAtlasChapters';
import * as vertebrates from './vertebrateAtlasChapters';
import * as heredity from './heredityAtlasChapters';
import * as tissues from './tissueAtlasChapters';
import * as visceral from './visceralAnatomy';
import type { AnatomyChapter, AnatomyPhase } from './AnatomyImmersion';

const publicDir = join(__dirname, '..', '..', '..', 'public');

/**
 * Etapas de todas as cenas de relevo, com a ilustração no endereço completo:
 * as de anatomia usam só o nome (`alveolus`), como `artUrl` em `AnatomyImmersion`.
 */
const scenePhases: AnatomyPhase[] = [animals, cells, coordinated, ecology, greens, heredity, micro, molecules, respiratory, tissues, vertebrates, visceral]
  .flatMap(module => Object.values(module))
  .filter((value): value is AnatomyChapter => typeof value === 'object' && value !== null && 'phases' in value)
  .flatMap(chapter => chapter.phases)
  .map(phase => ({ ...phase, art: phase.art.startsWith('/') ? phase.art : `/visual-assets/anatomy-atlas/${phase.art}.webp` }));

describe('peças móveis das ilustrações', () => {
  it('cada recorte listado existe e cabe na ilustração', () => {
    for (const [art, cut] of Object.entries(ATLAS_CUTS)) {
      expect(existsSync(join(publicDir, art)), art).toBe(true);
      if (cut.plate) expect(existsSync(join(publicDir, cut.plate)), cut.plate).toBe(true);
      for (const [name, box] of Object.entries(cut.pieces)) {
        expect(existsSync(join(publicDir, pieceUrl(art, name))), `${art} ${name}`).toBe(true);
        expect(box).toHaveLength(4);
        const [x, y, w, h] = box;
        expect(x).toBeGreaterThanOrEqual(0);
        expect(y).toBeGreaterThanOrEqual(0);
        expect(x + w).toBeLessThanOrEqual(1.0001);
        expect(y + h).toBeLessThanOrEqual(1.0001);
      }
    }
  });

  it('toda ilustração recortada está numa cena', () => {
    // Que a cena de fato desenha as peças, e não a ilustração inteira, é o
    // teste seguinte que confere: ele exige cada peça pintada.
    for (const art of Object.keys(ATLAS_CUTS)) expect(scenePhases.some(item => item.art === art), art).toBe(true);
  });

  it('parada, a cena mostra todas as peças da ilustração', () => {
    // Em movimento reduzido a etapa fica num único instante. Se nele uma peça
    // estiver apagada (a presa já comida na cadeia trófica), ela some da cena
    // de vez: o fundo recortado não a tem mais.
    const phases = scenePhases.filter(phase => ATLAS_CUTS[phase.art]);
    const image = (name: string) => ({ name, complete: true, naturalWidth: 100, naturalHeight: 100 }) as unknown as HTMLImageElement;
    for (const phase of phases) {
      const cut = ATLAS_CUTS[phase.art];
      const drawn = new Map<string, number>();
      const state: Record<string, unknown> = { globalAlpha: 1 };
      const stack: number[] = [];
      const ctx = new Proxy(state, {
        get: (target, key) => {
          if (key === 'drawImage') return (img: { name: string }) => drawn.set(img.name, Math.max(drawn.get(img.name) ?? 0, target.globalAlpha as number));
          if (key === 'save') return () => stack.push(target.globalAlpha as number);
          if (key === 'restore') return () => { target.globalAlpha = stack.pop(); };
          if (key in target) return target[key as string];
          return () => new Proxy({}, { get: () => () => undefined });
        },
        set: (target, key, value) => { target[key as string] = value; return true; },
      }) as unknown as CanvasRenderingContext2D;
      const pieces = new Map(Object.entries(cut.pieces).map(([name, box]) => [name, { image: image(name), box }]));
      phase.paint({
        ctx, image: image('art'), progress: phase.snapshot ?? .48, loop: 0, still: true, value: 0, dark: false,
        pieces: { plate: cut.plate ? image('plate') : null, pieces },
      });
      for (const name of pieces.keys()) expect(drawn.get(name) ?? 0, `${phase.art} ${name}`).toBeGreaterThan(.5);
    }
  });

  it('a separação não volta atrás: segura o fim e dissolve para o começo', () => {
    const amounts = Array.from({ length: 86 }, (_, index) => pieceLayers(index / 100, 0, 'reset')[0].amount);
    for (let index = 1; index < amounts.length; index++) expect(amounts[index]).toBeGreaterThanOrEqual(amounts[index - 1]);
    const fading = pieceLayers(.93, 4, 'reset');
    expect(fading.map(layer => layer.amount)).toEqual([1, 0]);
    expect(fading[1].loop).toBe(5);
    expect(fading[0].opacity + fading[1].opacity).toBeCloseTo(1);
  });

  it('o vaivém começa e termina no mesmo lugar', () => {
    expect(pieceLayers(0, 0, 'return')[0].amount).toBe(0);
    expect(pieceLayers(.5, 0, 'return')[0].amount).toBe(1);
    expect(pieceLayers(.99, 0, 'return')[0].amount).toBe(0);
  });

  it('o giro de uma peça é feito em pixels, não nas coordenadas esticadas', () => {
    // Ilustração duas vezes mais larga que alta: um quarto de volta do ponto
    // (0,6; 0,5) em torno de (0,5; 0,5) desce 0,1 da largura, que é 0,2 da altura.
    const [x, y] = movePiecePoint([.6, .5], [0, 0, 1, 1], { rotate: Math.PI / 2, pivot: [.5, .5] }, 2);
    expect(x).toBeCloseTo(.5);
    expect(y).toBeCloseTo(.7);
    const [movedX, movedY] = movePiecePoint([.3, .4], [0, 0, 1, 1], { dx: .1, dy: -.1 }, 1.5);
    expect(movedX).toBeCloseTo(.4);
    expect(movedY).toBeCloseTo(.3);
  });
});

describe('relevo das peças móveis', () => {
  it('desfazer o movimento devolve o ponto de partida', () => {
    const box = [.2, .1, .3, .4] as const;
    const move = { dx: .05, dy: -.03, rotate: .4, scale: .8, pivot: [.3, .2] as const };
    for (const point of [[.25, .3], [.4, .15], [.31, .44]] as const) {
      const [x, y] = unmovePiecePoint(movePiecePoint(point, box, move, 1.6), box, move, 1.6);
      expect(x).toBeCloseTo(point[0]);
      expect(y).toBeCloseTo(point[1]);
    }
  });

  it('o volume da peça anda com ela e o fundo fica no lugar de onde ela saiu', () => {
    // Fundo raso (0,2) e, no original, uma peça alta (0,9) no quarto esquerdo:
    // o volume dela é 0,7 acima do fundo.
    const size = 40;
    const original = new Float32Array(size * size).fill(.2);
    for (let y = 0; y < size; y++) for (let x = 0; x < size / 4; x++) original[y * size + x] = .9;
    const plate = new Float32Array(size * size).fill(.2);
    const box = [0, 0, .25, 1] as const;
    const mask = { data: new Uint8Array(16).fill(255), width: 4, height: 4 };
    const grid = composeDepth(
      { depth: original, width: size, height: size },
      { depth: plate, width: size, height: size },
      { key: 'a', pieces: [reliefPiece(box, { dx: .5 }, 1, mask)] },
      size, size,
    );
    const at = (u: number, v: number) => grid.depth[Math.round(v * (size - 1)) * size + Math.round(u * (size - 1))];
    expect(at(.1, .5)).toBeCloseTo(.2);
    expect(at(.62, .5)).toBeCloseTo(.9);
    expect(at(.9, .5)).toBeCloseTo(.2);
  });

  it('a peça sólida tapa o relevo de baixo em vez de somar a ele', () => {
    // Uma crista (0,6) no lugar para onde a peça vai: somada, a peça subiria a
    // 1,3 e herdaria a crista; sólida, fica com a própria altura, 0,9.
    const size = 40;
    const original = new Float32Array(size * size).fill(.2);
    for (let y = 0; y < size; y++) for (let x = 0; x < size / 4; x++) original[y * size + x] = .9;
    const plate = new Float32Array(size * size).fill(.2);
    for (let y = 0; y < size; y++) for (let x = size / 2; x < size * 3 / 4; x++) plate[y * size + x] = .6;
    const box = [0, 0, .25, 1] as const;
    const mask = { data: new Uint8Array(16).fill(255), width: 4, height: 4 };
    const compose = (solid: boolean) => composeDepth(
      { depth: original, width: size, height: size },
      { depth: plate, width: size, height: size },
      { key: 'a', pieces: [reliefPiece(box, { dx: .5, solid }, 1, mask)] },
      size, size,
    ).depth[Math.round(.5 * (size - 1)) * size + Math.round(.62 * (size - 1))];
    expect(compose(false)).toBeCloseTo(1.3);
    expect(compose(true)).toBeCloseTo(.9);
  });

  it('o inverso afim da peça bate com o movimento, também girado', () => {
    const box = [.2, .1, .3, .4] as const;
    const move = { dx: .05, dy: -.03, rotate: .4, scale: .8, pivot: [.3, .2] as const };
    const piece = reliefPiece(box, move, 1.6, { data: new Uint8Array(1), width: 1, height: 1 });
    const [a, b, c, d, e, f] = piece.inverse;
    const point = [.33, .27] as const;
    const [mx, my] = movePiecePoint(point, box, move, 1.6);
    expect(a * mx + b * my + c).toBeCloseTo(point[0]);
    expect(d * mx + e * my + f).toBeCloseTo(point[1]);
    expect(mx).toBeGreaterThanOrEqual(piece.bounds[0]);
    expect(my).toBeLessThanOrEqual(piece.bounds[3]);
  });
});
