import { at, br, pushAngleArc, pushAxes, pushBar, pushBoard, pushDot, pushGrid, pushPlate, DEG, type MathPaleta, type MathPlane } from './mathKit';
import { hexRgba, pushPolyline3D, type Camera3D, type RenderItem3D, type Vec3 } from './physics3d';

/**
 * Peças comuns às cenas de geometria plana (ângulos, medidas, áreas e
 * simetrias): a lousa ajustada à figura e os traços que as duas famílias
 * desenham do mesmo jeito. Ficam aqui para que uma correção de enquadramento
 * ou de legenda valha para os dezesseis capítulos de uma vez.
 */

export type P2 = [number, number];

export interface PlaneScene {
  items: RenderItem3D[]; ctx: CanvasRenderingContext2D; camera: Camera3D; p: MathPaleta;
  addLabel: (text: string, pos: Vec3, color: string, fontSize?: number) => void;
  reserve: (points: readonly Vec3[], pad?: number) => void;
  t: number; u: number; phase: number; alt: boolean;
  /** Movimento reduzido: a construção aparece completa, não num instante qualquer. */
  still: boolean;
}

export const angleAt = (V: P2, A: P2, B: P2) => {
  const a = Math.atan2(A[1] - V[1], A[0] - V[0]), b = Math.atan2(B[1] - V[1], B[0] - V[0]);
  let d = Math.abs(a - b) / DEG;
  if (d > 180) d = 360 - d;
  return d;
};
export const onR = (R: number, deg: number, c: P2 = [0, 0]): P2 => [c[0] + R * Math.cos(deg * DEG), c[1] + R * Math.sin(deg * DEG)];
export const dist = (A: P2, B: P2) => Math.hypot(B[0] - A[0], B[1] - A[1]);
export const smooth = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const dirDeg = (A: P2, B: P2) => Math.atan2(B[1] - A[1], B[0] - A[0]) / DEG;
export const lerp2 = (A: P2, B: P2, k: number): P2 => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
export const deg = (v: number, casas = 0) => `${br(v, casas)}°`;
/** Área com sinal pela fórmula do cadarço (positiva no sentido anti-horário). */
export const shoelace = (poly: readonly P2[]) => poly.reduce((acc, [x, y], i) => {
  const [x2, y2] = poly[(i + 1) % poly.length];
  return acc + x * y2 - x2 * y;
}, 0) / 2;
/** Gira o ponto em torno de C (graus, sentido anti-horário). */
export const rotateAbout = (q: P2, C: P2, a: number): P2 => {
  const c = Math.cos(a * DEG), s = Math.sin(a * DEG), dx = q[0] - C[0], dy = q[1] - C[1];
  return [C[0] + dx * c - dy * s, C[1] + dx * s + dy * c];
};
/** Reflete o ponto na reta que passa por Q com direção de `a` graus. */
export const reflectAcross = (q: P2, Q: P2, a: number): P2 => {
  const ux = Math.cos(a * DEG), uy = Math.sin(a * DEG), dx = q[0] - Q[0], dy = q[1] - Q[1];
  const along = dx * ux + dy * uy;
  return [Q[0] + 2 * along * ux - dx, Q[1] + 2 * along * uy - dy];
};

const BOARD = { x0: -106, x1: 110, y0: -58, y1: 64 };

/**
 * Lousa ajustada à figura, com escala uniforme (ângulo reto precisa parecer
 * reto). A câmera amplia na razão em que a lousa encolheu, com teto, para a
 * figura não ocupar só um terço do palco. Grade e eixos só onde a figura é
 * dada em coordenadas.
 */
export function sheet(s: PlaneScene, xr: P2, yr: P2, cartesian = false): MathPlane {
  const W = BOARD.x1 - BOARD.x0 - 16, H = BOARD.y1 - BOARD.y0 - 14;
  const k = Math.min(W / (xr[1] - xr[0]), H / (yr[1] - yr[0]));
  const ox = (BOARD.x0 + BOARD.x1) / 2 - ((xr[0] + xr[1]) / 2) * k;
  const oy = (BOARD.y0 + BOARD.y1) / 2 - ((yr[0] + yr[1]) / 2) * k;
  const pl: MathPlane = { ox, oy, s: k };
  const bx0 = ox + xr[0] * k - 8, bx1 = ox + xr[1] * k + 8;
  const by0 = oy + yr[0] * k - 7, by1 = oy + yr[1] * k + 7;
  s.camera.scale *= Math.min(1.45, (BOARD.x1 - BOARD.x0) / (bx1 - bx0));
  pushBoard(s.items, s.ctx, s.camera, bx0, bx1, by0, by1, s.p);
  if (cartesian) {
    pushGrid(s.items, s.ctx, s.camera, pl, xr, yr, 1, s.p);
    pushAxes(s.items, s.ctx, s.camera, pl, xr, yr, s.p);
  }
  return pl;
}

export const P = (pl: MathPlane, q: P2, z = 0): Vec3 => at(pl, q[0], q[1], z);
export const lab = (s: PlaneScene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  s.addLabel(text, [at(pl, q[0], q[1])[0] + dx, at(pl, q[0], q[1])[1] + dy, 4], color, size);
export const seg = (s: PlaneScene, pl: MathPlane, a: P2, b: P2, color: string, z = 3, thick = 2.6) =>
  pushBar(s.items, s.ctx, s.camera, P(pl, a, z), P(pl, b, z), color, thick);
export const dash = (s: PlaneScene, pl: MathPlane, a: P2, b: P2, color: string, z = 2) =>
  pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, a, z), P(pl, b, z)], hexRgba(color, 0.85), { width: 1.6, dashed: true, zBias: -5 });
export const dot = (s: PlaneScene, pl: MathPlane, q: P2, color: string, z = 5, r = 3.6) => pushDot(s.items, s.ctx, s.camera, P(pl, q, z), color, r, true);
/** Arco de ângulo com raio em unidades da figura e ângulos em graus. */
export const arc = (s: PlaneScene, pl: MathPlane, c: P2, r: number, a0: number, a1: number, color: string, z = 3, fill = 0.26) =>
  pushAngleArc(s.items, s.ctx, s.camera, P(pl, c, z), r * pl.s, a0 * DEG, a1 * DEG, color, fill);
/** Cunha de ângulo com corpo: é a peça que as demonstrações levam de um lugar a outro. */
export function wedge(s: PlaneScene, pl: MathPlane, c: P2, r: number, a0: number, a1: number, color: string, z = 4, alpha = 0.5, depth = 2.4) {
  const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 8));
  const poly: Vec3[] = [P(pl, c, z)];
  for (let i = 0; i <= n; i++) poly.push(P(pl, onR(r, a0 + ((a1 - a0) * i) / n, c), z));
  pushPlate(s.items, s.ctx, s.camera, poly, color, { alpha, depth });
}
export const plate = (s: PlaneScene, pl: MathPlane, poly: readonly P2[], color: string, z = 1, alpha = 0.3, depth = 3) =>
  pushPlate(s.items, s.ctx, s.camera, poly.map(q => P(pl, q, z)), color, { alpha, depth });
export const circlePts = (pl: MathPlane, c: P2, r: number, z = 2, a0 = 0, a1 = 360, n = 72): Vec3[] =>
  Array.from({ length: n + 1 }, (_, i) => P(pl, onR(r, a0 + ((a1 - a0) * i) / n, c), z));
export const ringPoly = (c: P2, r: number, a0 = 0, a1 = 360, n = 48): P2[] =>
  Array.from({ length: n + 1 }, (_, i) => onR(r, a0 + ((a1 - a0) * i) / n, c));
export function outline(s: PlaneScene, pl: MathPlane, V: readonly P2[], color: string, thick = 2.6, z = 3) {
  V.forEach((q, i) => seg(s, pl, q, V[(i + 1) % V.length], color, z, thick));
}

/**
 * Dobra de verdade, em 3D: a parte do polígono que fica à esquerda do eixo
 * (Q, direção `a`) gira `phi` graus em torno dele, saindo da lousa. Com
 * phi = 180 ela assenta espelhada do outro lado — é a reflexão vista como o
 * movimento que a produz, e não como uma imagem que aparece pronta.
 */
export function foldPoints(pl: MathPlane, poly: readonly P2[], Q: P2, a: number, phi: number, z = 2): Vec3[] {
  const ux = Math.cos(a * DEG), uy = Math.sin(a * DEG), nx = -uy, ny = ux;
  const c = Math.cos(phi * DEG), sn = Math.sin(phi * DEG);
  return poly.map(q => {
    const dx = q[0] - Q[0], dy = q[1] - Q[1];
    const along = dx * ux + dy * uy, perp = dx * nx + dy * ny;
    const w = at(pl, Q[0] + along * ux + perp * c * nx, Q[1] + along * uy + perp * c * ny, z);
    return [w[0], w[1], z + perp * sn * pl.s] as Vec3;
  });
}
/** Recorta o polígono ao lado esquerdo (perp ≥ 0) ou direito do eixo. */
export function halfOf(poly: readonly P2[], Q: P2, a: number, left: boolean): P2[] {
  const nx = -Math.sin(a * DEG), ny = Math.cos(a * DEG);
  const side = (q: P2) => ((q[0] - Q[0]) * nx + (q[1] - Q[1]) * ny) * (left ? 1 : -1);
  const out: P2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const A = poly[i], B = poly[(i + 1) % poly.length];
    const fa = side(A), fb = side(B);
    if (fa >= 0) out.push(A);
    if ((fa > 0 && fb < 0) || (fa < 0 && fb > 0)) {
      const k = fa / (fa - fb);
      out.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]);
    }
  }
  return out;
}
