import type { TemaDaCena } from './immersiveStage';
import {
  hexRgba, pushPolyline3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type Vec3,
} from './physics3d';

/**
 * Peças comuns às cenas imersivas 3D de Matemática. A câmera, a ordenação e o
 * escritor de legendas vêm de `beginQ5Scene` (`chemistryQ5Kit`), a mesma caixa
 * de mundo das cenas de Química e Física. Aqui ficam a paleta e o que só a
 * matemática desenha: o plano de trabalho com eixos, curvas com brilho, placas
 * poligonais com espessura e o círculo trigonométrico com aro.
 *
 * As placas têm espessura de propósito: um polígono chapado no plano xy some
 * quando a câmera gira, e a cena deixaria de ser volumétrica justamente onde a
 * figura é o assunto.
 */

export interface MathPaleta {
  board: string; boardEdge: string; axis: string; grid: string; floor: string;
  curve: string; curve2: string; curve3: string; point: string; accent: string;
  sen: string; cos: string; tan: string; plate: string; plate2: string; plate3: string;
  ok: string; alert: string; guide: string; white: string; shadow: string; solid: string;
}

/** HEX puro: `pushShadedFace` sombreia a partir da base; a transparência vai em `{ alpha }`. */
export const MATH_PALETA: Record<TemaDaCena, MathPaleta> = {
  noite: {
    board: '#1d2c44', boardEdge: '#4a6688', axis: '#cbd9f0', grid: '#93b9ff26', floor: '#93b9ff1c',
    curve: '#ffd34d', curve2: '#6ec4ff', curve3: '#ff7aa8', point: '#ff8a65', accent: '#f7ca63',
    sen: '#6ec4ff', cos: '#ff8a65', tan: '#9be36a', plate: '#5aa6ff', plate2: '#ff9e4d', plate3: '#7ce2ae',
    ok: '#7ce2ae', alert: '#ff6464', guide: '#cbd9f0', white: '#f4f7fb', shadow: '#0c1420', solid: '#8fb6e8',
  },
  caderno: {
    board: '#fbf7ee', boardEdge: '#a8987f', axis: '#3a3026', grid: '#2a55a524', floor: '#2a55a51c',
    curve: '#b86c08', curve2: '#1f78c8', curve3: '#b0246a', point: '#c2491d', accent: '#b86c08',
    sen: '#1f68b8', cos: '#c2491d', tan: '#3f8a2c', plate: '#2c74c0', plate2: '#cc5a14', plate3: '#1d7d52',
    ok: '#1d7d52', alert: '#c92626', guide: '#3a3026', white: '#f2ede3', shadow: '#2c333c', solid: '#4f7fb5',
  },
};

type Items = RenderItem3D[];
type Ctx = CanvasRenderingContext2D;
export const DEG = Math.PI / 180;

/** Plano de trabalho: converte coordenadas matemáticas (x, y) em pontos do mundo. */
/** `sy` existe para gráficos cujo eixo y tem outra escala (temperatura contra dias). */
export interface MathPlane { ox: number; oy: number; s: number; sy?: number; z?: number }
export const at = (pl: MathPlane, x: number, y: number, z = pl.z ?? 0): Vec3 => [pl.ox + x * pl.s, pl.oy + y * (pl.sy ?? pl.s), z];

/**
 * Lousa de fundo com espessura: fica atrás da figura (z negativo), dá chão
 * visual ao plano cartesiano e mostra, pela borda, que a cena tem volume.
 */
export function pushBoard(items: Items, ctx: Ctx, camera: Camera3D, x0: number, x1: number, y0: number, y1: number, p: MathPaleta, z = -14) {
  const d = 5;
  pushShadedFace(items, ctx, camera, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], p.board, { alpha: 0.3, strokeColor: hexRgba(p.boardEdge, 0.7), strokeWidth: 1.2, zBias: 40 });
  pushShadedFace(items, ctx, camera, [[x0, y0, z - d], [x0, y0, z], [x0, y1, z], [x0, y1, z - d]], p.boardEdge, { alpha: 0.7, zBias: 42 });
  pushShadedFace(items, ctx, camera, [[x0, y0, z - d], [x1, y0, z - d], [x1, y0, z], [x0, y0, z]], p.boardEdge, { alpha: 0.7, zBias: 42 });
}

/** Grade do plano cartesiano, desenhada na lousa. */
export function pushGrid(items: Items, ctx: Ctx, camera: Camera3D, pl: MathPlane, xr: [number, number], yr: [number, number], step: number, p: MathPaleta) {
  const z = (pl.z ?? 0) - 1;
  for (let x = Math.ceil(xr[0] / step) * step; x <= xr[1] + 1e-9; x += step) {
    pushPolyline3D(items, ctx, camera, [at(pl, x, yr[0], z), at(pl, x, yr[1], z)], p.grid, { width: 1, zBias: 30 });
  }
  for (let y = Math.ceil(yr[0] / step) * step; y <= yr[1] + 1e-9; y += step) {
    pushPolyline3D(items, ctx, camera, [at(pl, xr[0], y, z), at(pl, xr[1], y, z)], p.grid, { width: 1, zBias: 30 });
  }
}

/** Eixos x e y com seta. */
export function pushAxes(items: Items, ctx: Ctx, camera: Camera3D, pl: MathPlane, xr: [number, number], yr: [number, number], p: MathPaleta) {
  pushVectorArrow3D(items, ctx, camera, at(pl, xr[0], 0), at(pl, xr[1], 0), p.axis, { width: 1.6, headSize: 7, alpha: 0.85, zBias: 20 });
  pushVectorArrow3D(items, ctx, camera, at(pl, 0, yr[0]), at(pl, 0, yr[1]), p.axis, { width: 1.6, headSize: 7, alpha: 0.85, zBias: 20 });
}

/** Curva com brilho por baixo, para destacar do fundo nos dois temas. */
export function pushCurve(items: Items, ctx: Ctx, camera: Camera3D, points: readonly Vec3[], color: string, options?: { width?: number; dashed?: boolean; alpha?: number; zBias?: number }) {
  const width = options?.width ?? 2.6;
  const zBias = options?.zBias ?? -3;
  if (!options?.dashed) pushPolyline3D(items, ctx, camera, points, hexRgba(color, 0.2), { width: width * 3, zBias: zBias + 1 });
  pushPolyline3D(items, ctx, camera, points, color, { width, dashed: options?.dashed, alpha: options?.alpha, zBias });
}

/** Amostra y = f(x) no plano, cortando onde a função sai da janela (assíntotas). */
export function sampleFn(pl: MathPlane, f: (x: number) => number, x0: number, x1: number, yLim: [number, number], steps = 90): Vec3[][] {
  const runs: Vec3[][] = [];
  let cur: Vec3[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const y = f(x);
    if (!Number.isFinite(y) || y < yLim[0] || y > yLim[1]) {
      if (cur.length > 1) runs.push(cur);
      cur = [];
      continue;
    }
    cur.push(at(pl, x, y));
  }
  if (cur.length > 1) runs.push(cur);
  return runs;
}

/** Ponto marcado (esfera com brilho). */
export function pushDot(items: Items, ctx: Ctx, camera: Camera3D, pos: Vec3, color: string, r = 3.4, glow = false) {
  pushSphere3D(items, ctx, camera, pos, r, color, glow ? { glowColor: color, glowRadiusScale: 2.4, zBias: -8 } : { zBias: -8 });
}

/**
 * Polígono extrudado: faces da frente e de trás e as laterais. É a forma de
 * dar corpo a triângulos, quadrados de Pitágoras e setores sem perder a
 * leitura plana da figura.
 */
export function pushPlate(items: Items, ctx: Ctx, camera: Camera3D, poly: readonly Vec3[], color: string, options?: { depth?: number; alpha?: number; stroke?: string; zBias?: number }) {
  const d = (options?.depth ?? 6) / 2;
  const alpha = options?.alpha ?? 0.5;
  const zb = options?.zBias ?? 0;
  const front = poly.map(q => [q[0], q[1], q[2] + d] as Vec3);
  const back = poly.map(q => [q[0], q[1], q[2] - d] as Vec3);
  pushShadedFace(items, ctx, camera, back, color, { alpha: alpha * 0.7, zBias: zb + 4 });
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length;
    pushShadedFace(items, ctx, camera, [front[i], front[j], back[j], back[i]], color, { alpha: Math.min(1, alpha + 0.2), zBias: zb + 2 });
  }
  pushShadedFace(items, ctx, camera, front, color, { alpha, strokeColor: options?.stroke ?? color, strokeWidth: 1.6, zBias: zb });
}

/** Barra 3D entre dois pontos do plano (segmento com espessura quadrada). */
export function pushBar(items: Items, ctx: Ctx, camera: Camera3D, a: Vec3, b: Vec3, color: string, thick = 3.2, alpha = 0.95) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (len < 0.5) return;
  const nx = (-dy / len) * thick / 2, ny = (dx / len) * thick / 2;
  const h = thick / 2;
  const q = (pt: Vec3, sx: number, sz: number): Vec3 => [pt[0] + nx * sx, pt[1] + ny * sx, pt[2] + h * sz];
  const quad = (s1: [number, number], s2: [number, number]) => [q(a, ...s1), q(b, ...s1), q(b, ...s2), q(a, ...s2)];
  pushShadedFace(items, ctx, camera, quad([1, 1], [-1, 1]), color, { alpha, zBias: -4 });
  pushShadedFace(items, ctx, camera, quad([1, -1], [1, 1]), color, { alpha, zBias: -3 });
  pushShadedFace(items, ctx, camera, quad([-1, 1], [-1, -1]), color, { alpha, zBias: -3 });
}

/** Arco de ângulo, com leque translúcido, entre os ângulos a0 e a1 (radianos). */
export function pushAngleArc(items: Items, ctx: Ctx, camera: Camera3D, center: Vec3, r: number, a0: number, a1: number, color: string, fill = 0.22) {
  const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / (6 * DEG)));
  const arc: Vec3[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    arc.push([center[0] + Math.cos(a) * r, center[1] + Math.sin(a) * r, center[2] + 1]);
  }
  if (fill > 0) pushShadedFace(items, ctx, camera, [[center[0], center[1], center[2] + 1], ...arc], color, { alpha: fill, zBias: -1 });
  pushPolyline3D(items, ctx, camera, arc, color, { width: 2, zBias: -5 });
}

/** Marca de ângulo reto. */
export function pushRightMark(items: Items, ctx: Ctx, camera: Camera3D, corner: Vec3, ux: [number, number], uy: [number, number], size: number, color: string) {
  const a: Vec3 = [corner[0] + ux[0] * size, corner[1] + ux[1] * size, corner[2] + 1];
  const b: Vec3 = [corner[0] + (ux[0] + uy[0]) * size, corner[1] + (ux[1] + uy[1]) * size, corner[2] + 1];
  const c: Vec3 = [corner[0] + uy[0] * size, corner[1] + uy[1] * size, corner[2] + 1];
  pushPolyline3D(items, ctx, camera, [a, b, c], color, { width: 1.6, zBias: -5 });
}

/**
 * Círculo trigonométrico com aro de verdade: um anel de faces entre z = −3 e
 * z = +3 e o disco translúcido. Gira com a câmera sem virar uma elipse chapada.
 */
export function pushUnitCircle(items: Items, ctx: Ctx, camera: Camera3D, center: Vec3, R: number, p: MathPaleta, color = p.curve2) {
  const n = 48;
  const ring = (z: number, r = R) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [center[0] + Math.cos(a) * r, center[1] + Math.sin(a) * r, center[2] + z] as Vec3;
  });
  pushShadedFace(items, ctx, camera, ring(-2.6), color, { alpha: 0.08, zBias: 12 });
  const front = ring(3), back = ring(-3);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    pushShadedFace(items, ctx, camera, [front[i], front[j], back[j], back[i]], color, { alpha: 0.55, zBias: 2 });
  }
  pushPolyline3D(items, ctx, camera, [...front, front[0]], color, { width: 1.8, zBias: -1 });
}

/** Ponto do círculo no ângulo `a` (radianos). */
export const onCircle = (center: Vec3, R: number, a: number, z = 0): Vec3 => [center[0] + Math.cos(a) * R, center[1] + Math.sin(a) * R, center[2] + z];

/** Ciclo contínuo de um ângulo: varre de `from` a `to` e volta, sem parar. */
export function sweep(t: number, from: number, to: number, period = 6) {
  const k = 0.5 - 0.5 * Math.cos((t / period) * Math.PI * 2);
  return from + (to - from) * k;
}

/** Formata número em pt-BR com casas fixas (vírgula decimal). */
export const br = (v: number, casas = 2) => v.toFixed(casas).replace('.', ',').replace('-', '−');
