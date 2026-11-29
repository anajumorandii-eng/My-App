import { describe, expect, it } from 'vitest';
import { annotationSpace, fitImmersiveLabel, type OverlayBox } from './immersiveLayout';

const overlaps = (a: OverlayBox, b: OverlayBox) => Math.min(a.x + a.width, b.x + b.width) > Math.max(a.x, b.x)
  && Math.min(a.y + a.height, b.y + b.height) > Math.max(a.y, b.y);

describe('etiqueta da cena imersiva', () => {
  const bounds = { x: 14, y: 14, width: 296, height: 696 };
  const size = { width: 184, height: 51 };
  const obstacles = [
    { x: 18, y: 150, width: 110, height: 85 },
    { x: 266, y: 150, width: 44, height: 97 },
    { x: 18, y: 332, width: 288, height: 112 },
  ];

  it('desocupa a leitura e os dois botões de Lenz em uma cena de 324 px', () => {
    const point = fitImmersiveLabel({ x: 112, y: 199 }, size, bounds, obstacles);
    expect(obstacles.some(obstacle => overlaps({ ...point, ...size }, obstacle))).toBe(false);
    expect(point.x).toBeGreaterThanOrEqual(bounds.x);
    expect(point.x + size.width).toBeLessThanOrEqual(bounds.x + bounds.width);
  });

  it('acompanha a altura real da leitura e do retorno de previsão', () => {
    const crowded = [...obstacles.slice(0, 2), { x: 18, y: 300, width: 288, height: 160 }];
    const point = fitImmersiveLabel({ x: 8, y: 211 }, size, bounds, crowded);
    expect(crowded.some(obstacle => overlaps({ ...point, ...size }, obstacle))).toBe(false);
  });

  it('preserva a posição preferida quando ela já está livre', () => {
    expect(fitImmersiveLabel({ x: 20, y: 260 }, size, bounds, obstacles)).toEqual({ x: 20, y: 260 });
  });

  it('reserva uma faixa abaixo do objeto, sem acumular altura a cada quadro', () => {
    const canvas = [{ x: 20, y: 200, width: 280, height: 130 }];
    const space = annotationSpace(332, 0, size.height, canvas);
    expect(space).toBe(73);
    expect(annotationSpace(332 + space, space, size.height, canvas)).toBe(space);
    expect(annotationSpace(432 + space, space, size.height, canvas)).toBe(0);
    const blocked = [{ x: 18, y: 24, width: 240, height: 100 }, ...obstacles.slice(0, 2), ...canvas, { ...obstacles[2], y: 332 + space }];
    const point = fitImmersiveLabel({ x: 112, y: 199 }, size, bounds, blocked);
    expect(blocked.some(obstacle => overlaps({ ...point, ...size }, obstacle))).toBe(false);
    expect(point.y).toBeGreaterThanOrEqual(338);
  });
});
