import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { MATH_PALETA, type MathPlane } from './mathKit';
import type { MathMatrixKey } from './mathMatrixChapters';
import { rect, token } from './mathCountModels';
import {
  P, dash, dot, lab as labWorld, lerp2, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Álgebra de matrizes pura e as cenas 3D de matrizes. Toda casa escrita,
 * área desenhada e ponto de cruzamento sai daqui: o paralelogramo tem a
 * área de `det2`, o ponto de Cramer vem de `cramer2` e a escada do
 * escalonamento é `ELIMINACAO`, conferida contra `solve3` nos testes.
 */

export type Mat = number[][];

export const matMul = (A: Mat, B: Mat): Mat =>
  A.map(row => B[0].map((_, j) => row.reduce((acc, a, k) => acc + a * B[k][j], 0)));
export const det2 = (M: Mat) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
/** Regra de Sarrus. */
export const det3 = (M: Mat) =>
  M[0][0] * M[1][1] * M[2][2] + M[0][1] * M[1][2] * M[2][0] + M[0][2] * M[1][0] * M[2][1]
  - M[0][2] * M[1][1] * M[2][0] - M[0][0] * M[1][2] * M[2][1] - M[0][1] * M[1][0] * M[2][2];
/** Troca a coluna `col` de M pelos termos independentes. */
export const replaceCol = (M: Mat, col: number, b: number[]): Mat => M.map((row, i) => row.map((v, j) => (j === col ? b[i] : v)));

export function cramer2(M: Mat, b: number[]) {
  const D = det2(M), Dx = det2(replaceCol(M, 0, b)), Dy = det2(replaceCol(M, 1, b));
  return { D, Dx, Dy, x: Dx / D, y: Dy / D };
}

export type Classe = 'determinado' | 'impossivel' | 'indeterminado';
/** Discussão de um sistema 2 × 2 pelo determinante e pelos auxiliares. */
export function classify2(M: Mat, b: number[]): Classe {
  const { D, Dx, Dy } = cramer2(M, b);
  if (Math.abs(D) > 1e-12) return 'determinado';
  if (Math.abs(Dx) > 1e-12 || Math.abs(Dy) > 1e-12) return 'impossivel';
  // D = Dₓ = Dᵧ = 0 não basta quando uma linha inteira de coeficientes é nula:
  // 0x + 0y = 1 zera os três e não tem solução. A linha nula precisa de termo nulo.
  const zero = (v: number) => Math.abs(v) <= 1e-12;
  return M.some((r, i) => r.every(zero) && !zero(b[i])) ? 'impossivel' : 'indeterminado';
}

/** Gauss com substituição de volta, para conferir a escada da cena. */
export function solve3(M: Mat, b: number[]) {
  const A = M.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < 3; c++) {
    for (let r = c + 1; r < 3; r++) {
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 4; k++) A[r][k] -= f * A[c][k];
    }
  }
  const x = [0, 0, 0];
  for (let r = 2; r >= 0; r--) {
    let acc = A[r][3];
    for (let c = r + 1; c < 3; c++) acc -= A[r][c] * x[c];
    x[r] = acc / A[r][r];
  }
  return x;
}

export const A_RES: Mat = [[1, 2], [3, 4]];
export const B_RES: Mat = [[5, 6], [7, 8]];
export const A_NUL: Mat = [[1, 1], [1, 1]];
export const B_NUL: Mat = [[1, -1], [-1, 1]];
export const ROT: Mat = [[0, -1], [1, 0]];
export const ESTICA: Mat = [[2, 0], [0, 1]];
export const DET_M: Mat = [[2, 3], [4, 5]];
export const DET_B = [7, 13];
export const SIS3: Mat = [[1, 1, 1], [2, -1, 1], [1, 2, -1]];
export const SIS3_B = [6, 3, 2];
/** A escada como o resumo a escreve: zera x nas linhas 2 e 3, depois y na 3. */
export const ELIMINACAO: Mat[] = [
  [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]],
  [[1, 1, 1, 6], [0, -3, -1, -9], [0, 1, -2, -4]],
  [[1, 1, 1, 6], [0, -3, -1, -9], [0, 0, -7, -21]],
];

export function mathMatrixMetricsAt(
  key: MathMatrixKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'mxProduto': return { primaryCoord: u, secondaryValue: matMul(A_RES, B_RES)[0][0], tertiaryValue: (alt ? matMul(ROT, ESTICA) : matMul(ESTICA, ROT))[0][1] };
    case 'mxDet': { const c = cramer2(DET_M, DET_B); return { primaryCoord: u, secondaryValue: c.D, tertiaryValue: alt ? c.Dy / c.D : c.x }; }
    default: return { primaryCoord: u, secondaryValue: det2([[1, 1], [1, -1]]), tertiaryValue: alt ? 0 : 1 };
  }
}

type Scene = PlaneScene;
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
const num = (v: number) => (v < 0 ? `−${-v}` : `${v}`);

/** Matriz de fichas com colchetes; `color(i, j)` pinta cada casa. */
function grid(s: Scene, pl: MathPlane, o: P2, M: Mat, color: (i: number, j: number) => string, cell = 1.05, alpha = 0.7, text = (i: number, j: number) => num(M[i][j])) {
  const rows = M.length, cols = M[0].length;
  M.forEach((row, i) => row.forEach((_, j) => token(s, pl, [o[0] + j * cell, o[1] - i * cell], color(i, j), text(i, j), cell * 0.82, alpha)));
  const x0 = o[0] - cell * 0.55, x1 = o[0] + (cols - 1) * cell + cell * 0.55;
  const y0 = o[1] + cell * 0.55, y1 = o[1] - (rows - 1) * cell - cell * 0.55;
  [[x0, 0.18], [x1, -0.18]].forEach(([x, d]) => {
    seg(s, pl, [x, y0], [x, y1], s.p.guide, 3, 1.8);
    seg(s, pl, [x, y0], [x + d, y0], s.p.guide, 3, 1.8);
    seg(s, pl, [x, y1], [x + d, y1], s.p.guide, 3, 1.8);
  });
}
const cellAt = (o: P2, i: number, j: number, cell = 1.05): P2 => [o[0] + j * cell, o[1] - i * cell];

/** Reta ax + by = c recortada pela caixa da folha. */
function clipLine(a: number, b: number, c: number, xr: P2, yr: P2): [P2, P2] | null {
  const pts: P2[] = [];
  if (Math.abs(b) > 1e-9) [xr[0], xr[1]].forEach(x => { const y = (c - a * x) / b; if (y >= yr[0] - 1e-9 && y <= yr[1] + 1e-9) pts.push([x, y]); });
  if (Math.abs(a) > 1e-9) [yr[0], yr[1]].forEach(y => { const x = (c - b * y) / a; if (x >= xr[0] - 1e-9 && x <= xr[1] + 1e-9) pts.push([x, y]); });
  if (pts.length < 2) return null;
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  return [pts[0], pts[pts.length - 1]];
}
function line(s: Scene, pl: MathPlane, a: number, b: number, c: number, xr: P2, yr: P2, color: string, z = 4, grow = 1) {
  const e = clipLine(a, b, c, xr, yr);
  if (!e) return;
  const m = lerp2(e[0], e[1], 0.5);
  seg(s, pl, lerp2(m, e[0], grow), lerp2(m, e[1], grow), color, z, 3);
}
function poly(s: Scene, pl: MathPlane, pts: P2[], color: string, alpha = 0.45, z = 3) {
  plate(s, pl, pts, color, z, alpha, 6);
  pts.forEach((q, i) => seg(s, pl, q, pts[(i + 1) % pts.length], color, z + 2, 2.2));
}
const apply = (M: Mat, q: P2): P2 => [M[0][0] * q[0] + M[0][1] * q[1], M[1][0] * q[0] + M[1][1] * q[1]];

// ───────────────────────── Multiplicação de matrizes ─────────────────────────

function paintMxProduto(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.2);
  if (phase === 0) {
    const pl = sheet(s, [-0.9, 12.6], [-3, 3]);
    const oA: P2 = [0, 1.4], oB: P2 = [4.5, 1.4], oC: P2 = [9.2, 1.4];
    const C = matMul(A_RES, B_RES);
    const step = Math.min(3, Math.floor(k * 4));
    const local = still ? 1 : smooth(k * 4 - step);
    const ci = Math.floor(step / 2), cj = step % 2;
    grid(s, pl, oA, A_RES, i => (i === ci ? p.plate2 : p.plate), 1.35, 0.7);
    grid(s, pl, oB, B_RES, (_, j) => (j === cj ? p.plate2 : p.plate), 1.35, 0.7);
    grid(s, pl, oC, C, (i, j) => (i * 2 + j < step || (i * 2 + j === step && local > 0.95) ? p.ok : p.boardEdge), 1.35, 0.6,
      (i, j) => (i * 2 + j < step || (i * 2 + j === step && local > 0.95) ? String(C[i][j]) : ''));
    [0, 1].forEach(m => {
      // Ficha sem número: o texto em trânsito disputava espaço com os rótulos parados e os empurrava.
      const from = cellAt(oA, ci, m, 1.35), to = cellAt(oB, m, cj, 1.35);
      token(s, pl, lerp2([from[0], from[1] + 0.75], [to[0] - 0.62, to[1]], local), p.curve3, '', 0.32, 0.9);
    });
    lab(s, pl, `${A_RES[ci][0]} · ${B_RES[0][cj]} + ${A_RES[ci][1]} · ${B_RES[1][cj]} = ${C[ci][cj]}`, [6.2, -2.4], p.guide, 0, 0, 13);
    lab(s, pl, '·', [3.2, 0.7], p.guide, 0, 0, 18);
    lab(s, pl, '=', [7.9, 0.7], p.guide, 0, 0, 18);
    s.reserve([P(pl, [-0.8, -2.8]), P(pl, [12.4, 2.4])]);
    return P(pl, cellAt(oC, ci, cj, 1.35), 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-0.9, 12], [-3.2, 3]);
    const g = smooth(k * 1.6);
    const blockA = (q: P2, rows: number, cols: number, color: string, h = 0.7) => {
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const c: P2 = [q[0] + j * 0.8, q[1] - i * 0.8];
        plate(s, pl, rect(c[0] - 0.33, c[1] - 0.33, c[0] + 0.33, c[1] + 0.33), color, 3, h, 8);
      }
    };
    blockA([0, 1.6], 2, 3, p.plate);
    const bx = 7 - 2.6 * g;
    blockA([bx, 2], 3, 2, p.plate2);
    lab(s, pl, '2 × 3', [0.8, 1.6], p.plate, 0, -34, 12.5);
    lab(s, pl, '3 × 2', [bx + 0.4, 2], p.plate2, 0, -34, 12.5);
    if (g > 0.95) {
      const gc = smooth(k * 3 - 2);
      blockA([8.4, 0.4], 2, 2, p.ok, 0.7 * gc);
      lab(s, pl, '3 = 3: encaixa', [3, -1.6], p.ok, 0, 0, 12.5);
      if (gc > 0.5) lab(s, pl, '2 × 2', [8.8, 0.4], p.ok, 0, -34, 13);
    }
    s.reserve([P(pl, [-0.8, -3]), P(pl, [11.8, 2.8])]);
    return P(pl, [bx, 2], 6);
  }
  if (phase === 2 || phase === 3) {
    const pl = sheet(s, [-0.9, 11.4], [-3.2, 3]);
    const [A, B] = phase === 2 ? [A_RES, B_RES] : [A_NUL, B_NUL];
    const L = matMul(A, B), R = phase === 2 ? matMul(B, A) : null;
    const shown = (i: number, j: number) => k * 4.2 > i * 2 + j + 0.2;
    if (phase === 3) {
      grid(s, pl, [0, 1.6], A, () => p.plate, 1.35, 0.7);
      grid(s, pl, [3.8, 1.6], B, () => p.plate2, 1.35, 0.7);
      grid(s, pl, [7.8, 1.6], L, (i, j) => (shown(i, j) ? p.ok : p.boardEdge), 1.35, 0.6, (i, j) => (shown(i, j) ? '0' : ''));
      lab(s, pl, 'A · B', [7.8 + 0.67, 1.6], p.ok, 0, -44, 12.5);
      lab(s, pl, 'linha · coluna: 1 − 1 = 0', [4.6, -2.2], p.guide, 0, 0, 12.5);
      s.reserve([P(pl, [-0.8, -3]), P(pl, [11.2, 2.8])]);
      return P(pl, [8.5, 0.9], 6);
    }
    grid(s, pl, [0.2, 1.4], L, (i, j) => (shown(i, j) ? p.plate : p.boardEdge), 1.35, 0.65, (i, j) => (shown(i, j) ? String(L[i][j]) : ''));
    grid(s, pl, [7.4, 1.4], R!, (i, j) => (shown(i, j) ? p.plate2 : p.boardEdge), 1.35, 0.65, (i, j) => (shown(i, j) ? String(R![i][j]) : ''));
    lab(s, pl, 'AB', [0.87, 1.4], p.plate, 0, -44, 13);
    lab(s, pl, 'BA', [8.07, 1.4], p.plate2, 0, -44, 13);
    lab(s, pl, '≠', [4.8, 0.7], p.alert, 0, 0, 22);
    if (k > 0.95) lab(s, pl, 'nenhuma casa igual', [4.8, -2.2], p.alert, 0, 0, 12);
    s.reserve([P(pl, [-0.8, -3]), P(pl, [11.2, 2.8])]);
    return P(pl, [4.8, 0.7], 6);
  }
  const xr: P2 = [-4.6, 3.4], yr: P2 = [-1, 4.6];
  const pl = sheet(s, xr, yr, true);
  const base: P2[] = [[0, 0], [2, 0], [2, 1], [0, 1]];
  dash(s, pl, base[1], base[2], p.boardEdge, 3); dash(s, pl, base[2], base[3], p.boardEdge, 3); dash(s, pl, base[0], base[1], p.boardEdge, 3); dash(s, pl, base[3], base[0], p.boardEdge, 3);
  const g1 = smooth(k * 2.2), g2 = smooth(k * 2.2 - 1.1);
  const rot = (a: number): Mat => [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]];
  const first = alt ? [[1 + g1, 0], [0, 1]] : rot((g1 * Math.PI) / 2);
  const second = alt ? rot((g2 * Math.PI) / 2) : [[1 + g2, 0], [0, 1]];
  const M = matMul(second, first);
  const img = base.map(q => apply(M, q));
  poly(s, pl, img, alt ? p.alert : p.ok, 0.45, 4);
  lab(s, pl, alt ? 'estica, depois gira' : 'gira, depois estica', [-2.6, 4.2], alt ? p.alert : p.ok, 0, 0, 12.5);
  if (g2 > 0.95) lab(s, pl, alt ? '1 × 4' : '2 × 2', img[2], alt ? p.alert : p.ok, -22, -16, 13);
  s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
  return P(pl, img[2], 6);
}

// ───────────────────────── Determinantes ─────────────────────────

function paintMxDet(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.2);
  if (phase === 0 || phase === 2) {
    const pl = sheet(s, [-1.2, 9.6], [-3, 3]);
    const o: P2 = [0.6, 1.2];
    if (phase === 0) {
      grid(s, pl, o, DET_M, (i, j) => (i === j ? p.ok : p.alert), 1.6, 0.6);
      const g1 = smooth(k * 2), g2 = smooth(k * 2 - 1);
      const a = cellAt(o, 0, 0, 1.6), d = cellAt(o, 1, 1, 1.6), b = cellAt(o, 0, 1, 1.6), c = cellAt(o, 1, 0, 1.6);
      seg(s, pl, a, lerp2(a, d, g1), p.ok, 7, 3);
      if (g2 > 0) seg(s, pl, b, lerp2(b, c, g2), p.alert, 7, 3);
      lab(s, pl, '2 · 5 = 10', [6.4, 1.6], p.ok, 0, 0, 13);
      if (g2 > 0.5) lab(s, pl, '3 · 4 = 12', [6.4, 0.4], p.alert, 0, 0, 13);
      if (g2 > 0.95) lab(s, pl, '10 − 12 = −2', [6.4, -1.0], p.guide, 0, 0, 14);
      s.reserve([P(pl, [-1, -2.8]), P(pl, [9.4, 2.8])]);
      return P(pl, lerp2(b, c, Math.max(g2, 0.01)), 6);
    }
    const g = smooth(k * 1.5);
    const lift = Math.sin(Math.PI * g) * 0.9;
    [0, 1].forEach(r => [0, 1].forEach(j => {
      const from = cellAt(o, r, j, 1.6), to = cellAt(o, 1 - r, j, 1.6);
      const q = lerp2(from, to, g);
      token(s, pl, [q[0] + (r ? lift : -lift), q[1]], r ? p.plate2 : p.plate, String(DET_M[r][j]), 1.3, 0.7);
    }));
    const val = det2(DET_M) * (1 - 2 * g);
    seg(s, pl, [5.2, -1.6], [9, -1.6], p.guide, 3, 1.8);
    [-2, 0, 2].forEach(v => lab(s, pl, num(v), [7.1 + v * 0.9, -1.6], p.guide, 0, 18, 11));
    dot(s, pl, [7.1 + val * 0.9, -1.6], g > 0.5 ? p.ok : p.alert, 6, 6);
    lab(s, pl, `det ${num(Math.round(val * 10) / 10).replace('.', ',')}`, [7.1 + val * 0.9, -1.6], g > 0.5 ? p.ok : p.alert, 0, -22, 13);
    s.reserve([P(pl, [-1, -2.8]), P(pl, [9.4, 2.8])]);
    return P(pl, [7.1 + val * 0.9, -1.6], 6);
  }
  if (phase === 1 || phase === 3) {
    const xr: P2 = phase === 1 ? [-1, 6] : [-1, 4], yr: P2 = phase === 1 ? [-1, 9.6] : [-1, 7];
    const pl = sheet(s, xr, yr, true);
    const g = smooth(k * 1.4);
    let c1: P2, c2: P2, d: number;
    if (phase === 1) {
      c1 = lerp2([1, 0], [2, 4], g); c2 = lerp2([0, 1], [3, 5], g);
      d = c1[0] * c2[1] - c2[0] * c1[1];
    } else {
      const sQ = 1 - g;
      c1 = [1, 2]; c2 = [2, 4 - sQ];
      d = c1[0] * c2[1] - c2[0] * c1[1];
    }
    const pts: P2[] = [[0, 0], c1, [c1[0] + c2[0], c1[1] + c2[1]], c2];
    poly(s, pl, pts, Math.abs(d) < 0.05 ? p.alert : p.plate, 0.4, 3);
    seg(s, pl, [0, 0], c1, p.plate2, 6, 3.2);
    seg(s, pl, [0, 0], c2, p.curve3, 6, 3.2);
    const mid = lerp2([0, 0], pts[2], 0.5);
    lab(s, pl, `det ${num(Math.round(d * 100) / 100).replace('.', ',')}`, mid, Math.abs(d) < 0.05 ? p.alert : p.guide, 70, 0, 13);
    if (g > 0.97) lab(s, pl, `(${num(c1[0])}, ${num(c1[1])})`, c1, p.plate2, 40, 0, 11.5);
    s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
    return P(pl, mid, 6);
  }
  const xr: P2 = [-1, 5], yr: P2 = [-1.6, 4.4];
  const pl = sheet(s, xr, yr, true);
  const g = smooth(k * 1.5);
  line(s, pl, 2, 3, 7, xr, yr, p.plate, 4, smooth(k * 3));
  line(s, pl, 4, 5, 13, xr, yr, p.plate2, 4, smooth(k * 3 - 0.5));
  const c = cramer2(DET_M, DET_B);
  const target: P2 = alt ? [c.Dy / c.D, c.Dx / c.D] : [c.x, c.y];
  const q = lerp2([0, 0], target, g);
  dot(s, pl, q, alt ? p.alert : p.ok, 7, 6);
  if (g > 0.97) lab(s, pl, `(${num(target[0])}, ${num(target[1])})`, q, alt ? p.alert : p.ok, 30, -16, 13);
  lab(s, pl, `D = ${num(c.D)}  Dₓ = ${num(c.Dx)}  Dᵧ = ${num(c.Dy)}`, [2, 4], p.guide, 0, 0, 12);
  s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
  return P(pl, q, 6);
}

// ───────────────────────── Discussão de sistemas ─────────────────────────

function paintMxSistemas(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.2);
  if (phase === 3) {
    const pl = sheet(s, [-1, 6.4], [-3.6, 2.8]);
    const stage = Math.min(2, Math.floor(k * 3));
    const M = ELIMINACAO[stage];
    grid(s, pl, [0.4, 1.8], M, (i, j) => (j === 3 ? p.plate2 : j < i && M[i][j] === 0 ? p.ok : j === i ? p.curve : p.plate), 1.35, 0.65);
    dash(s, pl, [0.4 + 2.5 * 1.35, 2.5], [0.4 + 2.5 * 1.35, -1.5], p.guide, 4);
    const names = ['início', 'zera x', 'zera y'];
    lab(s, pl, names[stage], [2.4, -1.9], p.guide, 0, 0, 12.5);
    if (stage === 2) {
      const sol = solve3(SIS3, SIS3_B);
      lab(s, pl, `z = 3, y = ${Math.round(sol[1])}, x = ${Math.round(sol[0])}`, [2.4, -2.9], p.ok, 0, 0, 13);
    }
    s.reserve([P(pl, [-0.9, -3.4]), P(pl, [6.2, 2.6])]);
    return P(pl, cellAt([0.4, 1.8], 2, 2, 1.35), 6);
  }
  const xr: P2 = [-1, 6], yr: P2 = [-1, 4.6];
  const pl = sheet(s, xr, yr, true);
  if (phase === 0) {
    const states: [number, number, number][] = [[1, -1, 1], [1, 1, 4.5], [1, 1, 3]];
    const cyc = still ? 0 : (t * 0.3) % 3;
    const i0 = Math.floor(cyc), f = smooth((cyc - i0) * 2.4 - 1.4);
    const a = states[i0], b = states[(i0 + 1) % 3];
    const L2 = a.map((v, j) => v + (b[j] - v) * f) as [number, number, number];
    line(s, pl, 1, 1, 3, xr, yr, p.plate, 4);
    line(s, pl, L2[0], L2[1], L2[2], xr, yr, p.plate2, 5);
    const D = 1 * L2[1] - 1 * L2[0];
    // O rótulo lê a posição da reta, não o relógio: no meio da transição o desenho já é outro.
    const now = Math.abs(D) > 0.05 ? 0 : Math.abs(L2[2] - 3 * L2[0]) > 0.05 ? 1 : 2;
    const label = ['concorrentes: 1 solução', 'paralelas: nenhuma', 'coincidentes: infinitas'][now];
    if (Math.abs(D) > 0.05) {
      const x = (3 * L2[1] - L2[2]) / D, y = (L2[2] - 3 * L2[0]) / D;
      if (x > xr[0] && x < xr[1] && y > yr[0] && y < yr[1]) dot(s, pl, [x, y], p.ok, 7, 5.5);
    }
    lab(s, pl, label, [2.5, 4.1], now === 0 ? p.ok : now === 1 ? p.alert : p.curve, 0, 0, 12.5);
    s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
    return P(pl, [1.5, 1.5], 6);
  }
  if (phase === 1) {
    line(s, pl, 1, 1, 3, xr, yr, p.plate, 4, smooth(k * 2.5));
    line(s, pl, 1, -1, 1, xr, yr, p.plate2, 4, smooth(k * 2.5 - 0.6));
    const g = smooth(k * 2.5 - 1.4);
    if (g > 0) dot(s, pl, [2, 1], p.ok, 7, 6 * g);
    lab(s, pl, 'x + y = 3', [0.6, 2.4], p.plate, -28, 0, 11.5);
    lab(s, pl, 'x − y = 1', [4.2, 3.2], p.plate2, 30, 0, 11.5);
    if (g > 0.9) lab(s, pl, 'D = −2: (2, 1)', [2, 1], p.ok, 0, 26, 13);
    s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
    return P(pl, [2, 1], 6);
  }
  if (phase === 2) {
    const c2 = 12 + 3 * k;
    line(s, pl, 2, 3, 6, xr, yr, p.plate, 4);
    line(s, pl, 4, 6, c2, xr, yr, p.plate2, 5);
    // Rótulos com o termo inteiro mais próximo: "13,3" no meio do deslize parecia um dado do enunciado.
    const ci2 = Math.round(c2);
    const gap = cramer2([[2, 3], [4, 6]], [6, ci2]);
    lab(s, pl, `D = 0, Dₓ = ${num(gap.Dx)}`, [3.8, 4], gap.Dx === 0 ? p.curve : p.alert, 0, 0, 12.5);
    lab(s, pl, `4x + 6y = ${ci2}`, [c2 / 4 - 0.2, 0], p.plate2, 40, 18, 11.5);
    s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
    return P(pl, [c2 / 4, 0], 6);
  }
  line(s, pl, 2, 3, 6, xr, yr, p.plate, 4);
  if (!alt) {
    const g = smooth(k * 1.4);
    const e = clipLine(2, 3, 6, xr, yr)!;
    const off = (1 - g) * 1.6;
    seg(s, pl, [e[0][0], e[0][1] + off], [e[1][0], e[1][1] + off], p.plate2, 6, 2.4);
    if (g > 0.95) {
      [[3, 0], [0, 2], [1.5, 1]].forEach(q => dot(s, pl, q as P2, p.ok, 8, 5));
      lab(s, pl, 'D = Dₓ = Dᵧ = 0: infinitas', [2.6, 4], p.ok, 0, 0, 12.5);
    }
    s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
    return P(pl, [1.5, 1 + off], 6);
  }
  line(s, pl, 2, 3, 6 + 3 * k, xr, yr, p.alert, 5);
  lab(s, pl, 'D = 0 ⇒ vazio? errado', [2.6, 4], p.alert, 0, 0, 12.5);
  dot(s, pl, [3, 0], p.ok, 8, 5);
  lab(s, pl, '(3, 0) resolve as duas', [3, 0], p.ok, 0, 22, 11.5);
  s.reserve([P(pl, [xr[0], yr[0]]), P(pl, [xr[1], yr[1]])]);
  return P(pl, [3, 0], 6);
}

const PAINTERS: Record<MathMatrixKey, (s: Scene) => Vec3> = {
  mxProduto: paintMxProduto,
  mxDet: paintMxDet,
  mxSistemas: paintMxSistemas,
};

export function makeMathMatrixPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathMatrixKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, tema, elapsed, still } = frame;
    const p = MATH_PALETA[tema];
    paintBackdrop(frame, particles);
    const { camera, items, addLabel, reserve, finish } = beginQ5Scene(frame, stage);
    paintFloorGrid(ctx, camera, { xMin: -124, xMax: 124, zMin: -58, zMax: 58, y: -64, stepX: 26, stepZ: 26 }, p.floor);
    const t = still ? 1.45 : elapsed;
    const u = still ? 1 : resetCycle(elapsed, false).u;
    const alt = phase === 4 && scenario === 'alternate';
    const anchor = PAINTERS[kind]({ items, ctx, camera, p, addLabel, reserve, t, u, phase, alt, still });
    finish(anchor, hotspot);
  };
}
