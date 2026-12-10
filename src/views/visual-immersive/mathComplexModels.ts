import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { MATH_PALETA, br, pushCurve, type MathPlane } from './mathKit';
import type { MathComplexKey } from './mathComplexChapters';
import { graph, hollow, numberLine } from './mathEquationModels';
import { arrow, axes, foldDot, foldGraph, sheetQ } from './mathFunctionModels';
import {
  P, arc, circlePts, dash, dot, lab as labWorld, onR, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Cálculos puros e cenas 3D de módulo, números complexos e polinômios. Todo
 * número escrito na cena sai destas funções: o resto −4 da tabela de Ruffini
 * é o mesmo `evalPoly` que posiciona o ponto da curva em x = 2, e é por isso
 * que a cena pode afirmar que os dois coincidem.
 */

export type C = readonly [number, number];
export const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
export const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const cconj = (a: C): C => [a[0], -a[1]];
export const cabs = (a: C) => Math.hypot(a[0], a[1]);
/** Argumento em graus, em [0, 360). */
export const cargDeg = (a: C) => ((Math.atan2(a[1], a[0]) * 180) / Math.PI + 360) % 360;
export function cdiv(a: C, b: C): C {
  const d = b[0] ** 2 + b[1] ** 2;
  const n = cmul(a, cconj(b));
  return [n[0] / d, n[1] / d];
}
export function cpow(z: C, n: number): C {
  let r: C = [1, 0];
  for (let i = 0; i < n; i++) r = cmul(r, z);
  return r;
}
/** As n raízes n-ésimas de r·cis(arg): mesmo módulo, argumentos espaçados de 360°/n. */
export function nthRoots(r: number, argDeg: number, n: number): C[] {
  const m = r ** (1 / n);
  return Array.from({ length: n }, (_, k) => {
    const a = ((argDeg + 360 * k) / n) * (Math.PI / 180);
    return [m * Math.cos(a), m * Math.sin(a)] as C;
  });
}

/** Soluções reais de |ax + b| = k: nenhuma se k < 0, uma se k = 0, duas se k > 0. */
export function solveAbsEq(a: number, b: number, k: number) {
  if (k < 0) return [];
  if (k === 0) return [-b / a];
  return [(-k - b) / a, (k - b) / a].sort((x, y) => x - y);
}
export const absGeHolds = (x: number) => Math.abs(3 * x - 6) >= 9;
export const absLtHolds = (x: number) => Math.abs(3 * x - 6) < 9;

/** Coeficientes do maior grau para o menor; Horner, a mesma conta da tabela de Ruffini. */
export const evalPoly = (c: readonly number[], x: number) => c.reduce((acc, a) => acc * x + a, 0);
/** Briot-Ruffini: a última linha da tabela; o último número é o resto. */
export function ruffini(c: readonly number[], r: number) {
  const row: number[] = [];
  for (const a of c) row.push(row.length ? row[row.length - 1] * r + a : a);
  return { row, quotient: row.slice(0, -1), rest: row[row.length - 1] };
}
/** Raízes reais por troca de sinal e bisseção, em [lo, hi]. */
export function realRoots(c: readonly number[], lo: number, hi: number, steps = 2000) {
  const out: number[] = [];
  const f = (x: number) => evalPoly(c, x);
  for (let i = 0; i < steps; i++) {
    let a = lo + ((hi - lo) * i) / steps, b = lo + ((hi - lo) * (i + 1)) / steps;
    if (f(a) === 0) { out.push(a); continue; }
    if (f(a) * f(b) >= 0) continue;
    for (let j = 0; j < 60; j++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
    out.push((a + b) / 2);
  }
  return out;
}
/** Pontos críticos de ax³ + bx² + cx + d, as raízes de 3ax² + 2bx + c, em ordem. */
export function cubicCritical(c: readonly number[]) {
  const [a, b, k] = [3 * c[0], 2 * c[1], c[2]];
  const d = Math.sqrt(b * b - 4 * a * k);
  return [(-b - d) / (2 * a), (-b + d) / (2 * a)].sort((x, y) => x - y);
}
/** Girard para grau n: soma = −a₁/a₀, produto = (−1)ⁿ · aₙ/a₀. */
export function girard(c: readonly number[]) {
  const n = c.length - 1;
  return { S: -c[1] / c[0], P: ((-1) ** n * c[n]) / c[0] };
}
/** (x − (a + bi))(x − (a − bi)) = x² − 2ax + a² + b²: o par conjugado dá coeficientes reais. */
export const conjugateQuadratic = (a: number, b: number) => [1, -2 * a, a * a + b * b];

export const P3 = [1, -2, -5, 6];
export const P3_UP = [1, -2, -5, 14];
export const CUBIC = [1, -6, 11, -6];

export function mathComplexMetricsAt(
  key: MathComplexKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'moduloReal': return { primaryCoord: u, secondaryValue: Math.abs(-2 - 5), tertiaryValue: alt ? 1 : 2 };
    case 'cxIntro': return { primaryCoord: u, secondaryValue: cmul([3, 2], [1, -4])[0], tertiaryValue: alt ? 16 : -16 };
    case 'cxGeometria': return { primaryCoord: u, secondaryValue: cabs([3, 4]), tertiaryValue: alt ? 4 : 3 };
    case 'polinomios': return { primaryCoord: u, secondaryValue: evalPoly(P3, 2), tertiaryValue: realRoots(alt ? P3_UP : P3, -5, 5).length };
    default: return { primaryCoord: u, secondaryValue: girard(CUBIC).S, tertiaryValue: alt ? 2 : 4 };
  }
}

type Scene = PlaneScene;
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
const num = (v: number, casas = 2) => br(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : casas);
const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cyc = (t: number, speed: number) => (t * speed) % 1;
/** a + bi escrito como na lousa: "4 − 2i", "−1 + 1,73i", "2i". */
export function cstr(z: C, casas = 2) {
  const re = Math.abs(z[0]) < 1e-9 ? 0 : z[0], im = Math.abs(z[1]) < 1e-9 ? 0 : z[1];
  const imTxt = (v: number) => (Math.abs(Math.abs(v) - 1) < 1e-9 ? '' : num(Math.abs(v), casas)) + 'i';
  if (im === 0) return num(re, casas);
  if (re === 0) return (im < 0 ? '−' : '') + imTxt(im);
  return `${num(re, casas)} ${im < 0 ? '−' : '+'} ${imTxt(im)}`;
}
/** Polinômio como na lousa: [1, −1, −6] → "x² − x − 6"; termos nulos somem. */
export function polyStr(c: readonly number[]) {
  const n = c.length - 1;
  const terms = c.map((a, i) => {
    if (a === 0) return '';
    const e = n - i, v = Math.abs(a);
    const body = e === 0 ? num(v) : `${v === 1 ? '' : num(v)}x${e === 1 ? '' : ['', '', '²', '³', '⁴'][e]}`;
    return `${a < 0 ? '−' : '+'}${body}`;
  }).filter(Boolean);
  return terms.map((t, i) => (i === 0 ? (t[0] === '−' ? '−' : '') + t.slice(1) : ` ${t[0]} ${t.slice(1)}`)).join('');
}
/** Barra com corpo de y0 a y1 (aceita altura negativa). */
function bar(s: Scene, pl: MathPlane, x: number, y0: number, y1: number, w: number, color: string, alpha = 0.6) {
  if (Math.abs(y1 - y0) < 1e-3) return;
  plate(s, pl, rect(x - w / 2, Math.min(y0, y1), x + w / 2, Math.max(y0, y1)), color, 2, alpha, 8);
}
/** Plano de Argand-Gauss: grade, eixos e os nomes Re e Im. */
function argand(s: Scene, xr: P2, yr: P2) {
  const pl = sheet(s, xr, yr, true);
  lab(s, pl, 'Re', [xr[1] - 0.3, 0], s.p.guide, 0, 14, 11);
  lab(s, pl, 'Im', [0, yr[1] - 0.3], s.p.guide, 16, 0, 11);
  return pl;
}
function circle(s: Scene, pl: MathPlane, c: P2, r: number, color: string, dashed = false) {
  pushCurve(s.items, s.ctx, s.camera, circlePts(pl, c, r, 2), color, { width: 1.8, dashed });
}

// ───────────────────────── Módulo de um número real ─────────────────────────

function paintModulo(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-7.6, 7.6], [-2.6, 3.4]);
    numberLine(s, pl, -7, 7, 0);
    for (const x of [-5, 0, 5]) lab(s, pl, num(x), [x, 0], p.guide, 0, 16, 11.5);
    const x = still ? -5 : 6 * Math.sin(t * 0.55);
    plate(s, pl, rect(Math.min(0, x), 0.25, Math.max(0, x), 0.75), x < 0 ? p.plate2 : p.plate, 4, 0.65, 8);
    dot(s, pl, [x, 0], p.point, 7, 4.4);
    lab(s, pl, `|${num(x, 1)}| = ${num(Math.abs(x), 1)}`, [x / 2, 0.75], p.point, 0, -14, 12.5);
    lab(s, pl, x < 0 ? 'x < 0: |x| = −x' : 'x ≥ 0: |x| = x', [0, 2.6], x < 0 ? p.plate2 : p.plate, 0, 0, 12.5);
    s.reserve([P(pl, [-7.2, -1.6]), P(pl, [7.2, 3])]);
    return P(pl, [x, 0], 7);
  }
  if (phase === 1) {
    const pl = sheet(s, [-4.6, 8.6], [-2.6, 3.4]);
    numberLine(s, pl, -4, 8, 0);
    for (const x of [-2, 0, 5]) lab(s, pl, num(x), [x, 0], p.guide, 0, 16, 11.5);
    const b = still ? 5 : 1.5 + 6 * (0.5 + 0.5 * Math.sin(t * 0.6));
    plate(s, pl, rect(Math.min(-2, b), 0.25, Math.max(-2, b), 0.75), p.plate3, 4, 0.65, 8);
    dot(s, pl, [-2, 0], p.plate2, 7, 4.4);
    dot(s, pl, [b, 0], p.point, 7, 4.4);
    lab(s, pl, `|b − (−2)| = ${num(Math.abs(b + 2), 1)}`, [(b - 2) / 2, 0.75], p.plate3, 0, -14, 12.5);
    lab(s, pl, 'a', [-2, 0], p.plate2, 0, -16, 12);
    lab(s, pl, 'b', [b, 0], p.point, 0, -16, 12);
    s.reserve([P(pl, [-4.2, -1.6]), P(pl, [8.2, 3])]);
    return P(pl, [b, 0], 7);
  }
  if (phase === 2) {
    const pl = sheetQ(s, [-3.8, 7.6], [-10.4, 11.4], 2);
    axes(s, pl, [-3.6, 7.4], [-10, 11], { x: [-2, 5], y: [7] });
    const f = (x: number) => 2 * x - 3;
    const phi = still ? 180 : 180 * smooth(u * 1.35);
    graph(s, pl, f, 1.5, 7.2, [-11, 12], p.curve, { width: 3.2 });
    graph(s, pl, f, -3.6, 1.5, [-11, 12], p.boardEdge, { width: 1.6, dashed: true });
    foldGraph(s, pl, f, -3.6, 1.5, [-11, 12], [0, 0], 0, phi, p.curve3, 3.2);
    dash(s, pl, [-3.6, 7], [7.4, 7], p.point, 3);
    if (phi > 175) {
      for (const x of solveAbsEq(2, -3, 7)) { dot(s, pl, [x, 7], p.ok, 8, 4.6); lab(s, pl, `x = ${num(x)}`, [x, 7], p.ok, 0, -18, 12.5); }
      lab(s, pl, '|2x − 3|', [-3, 9], p.curve3, 30, 0, 12);
    } else lab(s, pl, '2x − 3 < 0: gira', [-1.6, -6.2], p.curve3, 0, 0, 12);
    s.reserve([P(pl, [-3.6, -10]), P(pl, [7.4, 11])]);
    return foldDot(s, pl, [-2, f(-2)], [0, 0], 0, phi, p.point);
  }
  if (phase === 3) {
    const pl = sheet(s, [-4.4, 6.4], [-3.4, 5.4], true);
    const f = (x: number) => Math.abs(x - 1);
    graph(s, pl, f, -4.2, 6.2, [-3.3, 5.3], p.curve, { width: 3.2 });
    const k = still ? -2 : 3 - 5 * smooth(u * 1.3);
    dash(s, pl, [-4.2, k], [6.2, k], k < 0 ? p.alert : p.point, 4);
    const sols = solveAbsEq(1, -1, Math.abs(k) < 0.06 ? 0 : k);
    for (const x of sols) dot(s, pl, [x, Math.max(0, k)], p.ok, 8, 4.6);
    const n = sols.length;
    lab(s, pl, `k = ${num(k, 1)}: ${n === 0 ? 'nenhuma' : n === 1 ? 'uma' : 'duas'}`, [3.6, k], n ? p.point : p.alert, 0, -16, 12.5);
    lab(s, pl, '|x − 1|', [-3.4, f(-3.4)], p.curve, 26, 0, 12);
    s.reserve([P(pl, [-4.2, -3.2]), P(pl, [6.2, 5.2])]);
    return P(pl, [1, k], 7);
  }
  const pl = sheetQ(s, [-4.6, 10.6], [-3.8, 22], 2.2);
  axes(s, pl, [-4.4, 10.4], [-1, 21], { x: [-1, 2, 5], y: [9] });
  const f = (x: number) => Math.abs(3 * x - 6);
  graph(s, pl, f, -4.4, 10.4, [-1, 21.5], p.curve, { width: 3.2 });
  dash(s, pl, [-4.4, 9], [10.4, 9], p.point, 3);
  const k = still ? 1 : smooth(u * 1.3);
  if (alt) seg(s, pl, [-1, 0], [-1 + 6 * k, 0], p.ok, 5, 4.4);
  else {
    seg(s, pl, [-1, 0], [-1 - 3.2 * k, 0], p.ok, 5, 4.4);
    seg(s, pl, [5, 0], [5 + 5.2 * k, 0], p.ok, 5, 4.4);
  }
  for (const x of [-1, 5]) (alt ? hollow(s, pl, [x, 0], p.point, 0.2, 6) : dot(s, pl, [x, 0], p.point, 7, 4.2));
  const x = still ? (alt ? 3 : 7) : -4 + 14 * cyc(t, 0.09);
  const holds = alt ? absLtHolds(x) : absGeHolds(x);
  if (f(x) < 21.5) dot(s, pl, [x, f(x)], holds ? p.ok : p.alert, 7, 4.2);
  dash(s, pl, [x, 0], [x, Math.min(21, f(x))], holds ? p.ok : p.alert, 3);
  lab(s, pl, alt ? '−1 < x < 5' : 'x ≤ −1 ou x ≥ 5', [2, 17], p.ok, 0, 0, 13);
  lab(s, pl, holds ? 'vale' : 'não vale', [x, 0], holds ? p.ok : p.alert, 0, 18, 11.5);
  s.reserve([P(pl, [-4.4, -3]), P(pl, [10.4, 21])]);
  return P(pl, [x, Math.min(21, f(x))], 7);
}

// ───────────────────────── Números complexos ─────────────────────────

function paintCxIntro(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = argand(s, [-3.4, 3.4], [-3.4, 3.4]);
    const a = still ? 180 : 180 * smooth(u * 1.3);
    const R = 2.4;
    for (const [d, name] of [[0, '1'], [90, 'i'], [180, '−1'], [270, '−i']] as const) {
      const q = onR(R, d);
      if (d <= a + 1) dot(s, pl, q, d === 180 && a > 179 ? p.ok : p.guide, 4, 3.2);
      lab(s, pl, name, onR(R + 0.55, d), d <= a + 1 ? p.point : p.guide, 0, 0, 12.5);
    }
    arc(s, pl, [0, 0], 0.9, 0, Math.max(1, a), p.sen, 3, 0.24);
    arrow(s, pl, [0, 0], onR(R, a), p.curve3, 5, 0.38);
    lab(s, pl, a < 89 ? '× i' : a < 179 ? 'i · i' : 'i² = −1', [-1.8, 2.6], a > 179 ? p.ok : p.point, 0, 0, 13);
    s.reserve([P(pl, [-3.2, -3.2]), P(pl, [3.2, 3.2])]);
    return P(pl, onR(R, a), 6);
  }
  if (phase === 1) {
    const pl = argand(s, [-1.4, 5.6], [-4.6, 3.4]);
    const z: C = [3, 2], w: C = [1, -4], sum = cadd(z, w);
    const k = still ? 1 : smooth(u * 1.3);
    arrow(s, pl, [0, 0], [z[0], z[1]], p.sen, 5, 0.32);
    const o: P2 = [z[0] * k, z[1] * k];
    arrow(s, pl, o, [o[0] + w[0], o[1] + w[1]], p.cos, 5, 0.32);
    lab(s, pl, '3 + 2i', [z[0], z[1]], p.sen, -10, -16, 12);
    if (k > 0.97) {
      dash(s, pl, [w[0], w[1]], [sum[0], sum[1]], p.guide, 2);
      dash(s, pl, [0, 0], [w[0], w[1]], p.guide, 2);
      arrow(s, pl, [0, 0], [sum[0], sum[1]], p.ok, 6, 0.36);
      lab(s, pl, cstr(sum), [sum[0], sum[1]], p.ok, 30, 4, 13);
    }
    lab(s, pl, '1 − 4i', [o[0] + w[0] / 2, o[1] + w[1] / 2], p.cos, 34, 0, 12);
    s.reserve([P(pl, [-1.2, -4.4]), P(pl, [5.4, 3.2])]);
    return P(pl, [sum[0], sum[1]], 7);
  }
  if (phase === 2) {
    const pl = sheet(s, [-2.4, 9.4], [-5.6, 2.6]);
    const k = still ? 1 : smooth(u * 1.2);
    const cols = [{ w: 3, name: '3' }, { w: 2, name: '2i' }];
    const rows = [{ h: 1, name: '1' }, { h: 4, name: '−4i' }];
    const cells = [['3', '2i'], ['−12i', '−8i²']];
    let x = 0;
    cols.forEach((c, i) => {
      lab(s, pl, c.name, [x + c.w / 2, 0.2], p.sen, 0, -14, 13);
      let y = 0;
      rows.forEach((r, j) => {
        const g = smooth(k * 4.6 - (2 * j + i));
        if (i === 0) lab(s, pl, r.name, [0, y - r.h / 2], p.cos, -24, 0, 13);
        if (g > 0.01) {
          const flip = i === 1 && j === 1 && k > 0.92;
          const real = (i === 0 && j === 0) || flip;
          plate(s, pl, rect(x + 0.06, y - r.h + 0.06, x + c.w - 0.06, y - 0.06), flip ? p.ok : real ? p.plate : p.plate2, 2 + 8 * (1 - g), 0.55 * g, 6);
          if (g > 0.9) lab(s, pl, flip ? '+8' : cells[j][i], [x + c.w / 2, y - r.h / 2], p.guide, 0, 0, 12.5);
        }
        y -= r.h;
      });
      x += c.w;
    });
    if (k > 0.97) {
      lab(s, pl, 'reais: 3 + 8 = 11', [7.4, -1.2], p.plate, 0, 0, 12.5);
      lab(s, pl, 'imag.: −12i + 2i', [7.4, -2.4], p.plate2, 0, 0, 12.5);
      lab(s, pl, `= ${cstr(cmul([3, 2], [1, -4]))}`, [7.4, -3.6], p.ok, 0, 0, 13.5);
    }
    s.reserve([P(pl, [-2, -5.4]), P(pl, [9.2, 2.2])]);
    return P(pl, [4, -3], 7);
  }
  if (phase === 3) {
    const pl = argand(s, [-1.6, 8.4], [-2, 11.8]);
    const w: C = [2, -1], wb = cconj(w), num7: C = cmul([5, 3], wb), q = cdiv([5, 3], w);
    const k = still ? 1 : smooth(u * 1.25);
    arrow(s, pl, [0, 0], [w[0], w[1]], p.cos, 5, 0.3);
    lab(s, pl, '2 − i', [w[0], w[1]], p.cos, 26, 4, 11.5);
    const g1 = smooth(k * 3);
    arrow(s, pl, [0, 0], [wb[0], wb[1] * g1 + w[1] * (1 - g1)], p.sen, 5, 0.3);
    if (g1 > 0.9) { lab(s, pl, '2 + i', [wb[0], wb[1]], p.sen, 26, -4, 11.5); dot(s, pl, [5, 0], p.ok, 7, 4.2); lab(s, pl, '(2 − i)(2 + i) = 5', [5, 0], p.ok, 0, 16, 11.5); }
    const g2 = smooth(k * 3 - 1.2);
    if (g2 > 0.01) {
      const sc = 1 - 0.8 * smooth(k * 3 - 2);
      const v: P2 = [num7[0] * sc, num7[1] * sc];
      arrow(s, pl, [0, 0], v, p.curve3, 6, 0.38);
      dot(s, pl, [5, 3], p.plate, 5, 3.2);
      lab(s, pl, '5 + 3i', [5, 3], p.plate, 28, 0, 11.5);
      lab(s, pl, sc > 0.25 ? cstr(v) : `${cstr(q, 1)}`, v, p.curve3, 34, -6, 12.5);
    }
    s.reserve([P(pl, [-1.4, -1.8]), P(pl, [8.2, 11.6])]);
    return P(pl, [q[0], q[1]], 7);
  }
  const c = alt ? -4 : still ? 4 : -4 + 8 * smooth(u * 1.25);
  const pl = sheet(s, [-3.6, 3.6], [-4.6, 6.2], true);
  graph(s, pl, x => x * x + c, -3.4, 3.4, [-4.5, 6], p.curve, { width: 3.2 });
  lab(s, pl, `x² ${c < 0 ? '−' : '+'} ${num(Math.abs(c), 1)}`, [-2.4, Math.min(5.6, 5.76 + c)], p.curve, -22, 0, 12.5);
  if (c <= 0) {
    const r = Math.sqrt(-c);
    for (const x of [-r, r]) dot(s, pl, [x, 0], p.ok, 8, 4.6);
    lab(s, pl, `x = ±${num(r, 1)}`, [r, 0], p.ok, 36, 16, 12.5);
  } else {
    const r = Math.sqrt(c);
    for (const y of [-r, r]) dot(s, pl, [0, y], p.curve3, 8, 4.6);
    lab(s, pl, `x = ±${num(r, 1)}i`, [0, r], p.curve3, 44, 0, 12.5);
    lab(s, pl, 'eixo imaginário', [0, -r], p.guide, 54, 0, 11);
  }
  s.reserve([P(pl, [-3.4, -4.4]), P(pl, [3.4, 6])]);
  return P(pl, c > 0 ? [0, Math.sqrt(c)] : [Math.sqrt(-c), 0], 7);
}

// ───────────────────────── Geometria dos complexos ─────────────────────────

function paintCxGeometria(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = argand(s, [-6.2, 6.2], [-6.2, 6.2]);
    circle(s, pl, [0, 0], 5, p.boardEdge, true);
    const a = still ? cargDeg([3, 4]) : cargDeg([3, 4]) + 40 * Math.sin(t * 0.5);
    const z = onR(5, a);
    seg(s, pl, [0, 0], [z[0], 0], p.sen, 4, 3);
    seg(s, pl, [z[0], 0], z, p.cos, 4, 3);
    arrow(s, pl, [0, 0], z, p.curve3, 6, 0.45);
    dot(s, pl, z, p.point, 7, 4.4);
    lab(s, pl, num(z[0], 1), [z[0] / 2, 0], p.sen, 0, 16, 12);
    lab(s, pl, num(z[1], 1), [z[0], z[1] / 2], p.cos, 22, 0, 12);
    lab(s, pl, '|z| = 5', [z[0] / 2, z[1] / 2], p.curve3, -30, -10, 13);
    s.reserve([P(pl, [-6, -6]), P(pl, [6, 6])]);
    return P(pl, z, 7);
  }
  if (phase === 1) {
    const pl = argand(s, [-0.8, 2.4], [-0.8, 2.4]);
    const a = still ? 45 : 45 * smooth(u * 1.3);
    const R = Math.SQRT2;
    wedge3(s, pl, a);
    arrow(s, pl, [0, 0], onR(R * Math.max(0.2, a / 45), a), p.curve3, 6, 0.12);
    dash(s, pl, [1, 0], [1, 1], p.guide, 2);
    dash(s, pl, [0, 1], [1, 1], p.guide, 2);
    if (a > 44) {
      dot(s, pl, [1, 1], p.point, 7, 4.4);
      lab(s, pl, '1 + i', [1, 1], p.point, 28, -8, 12.5);
      lab(s, pl, '√2', [0.5, 0.5], p.curve3, -18, -10, 12.5);
    }
    lab(s, pl, `${num(a, 0)}°`, onR(0.62, a / 2), p.sen, 8, 0, 12);
    s.reserve([P(pl, [-0.6, -0.6]), P(pl, [2.2, 2.2])]);
    return P(pl, [1, 1], 7);
  }
  if (phase === 2) {
    const pl = argand(s, [-1.4, 3.4], [-0.8, 3.4]);
    const k = still ? 1 : smooth(u * 1.25);
    const z1 = onR(Math.SQRT2, 45), z2 = onR(2, 30);
    arrow(s, pl, [0, 0], z1, p.sen, 5, 0.16);
    arrow(s, pl, [0, 0], z2, p.cos, 5, 0.16);
    lab(s, pl, '1 + i', z1, p.sen, -22, -10, 11.5);
    lab(s, pl, '√3 + i', z2, p.cos, 30, 0, 11.5);
    const ang = 45 + 30 * k, mod = Math.SQRT2 * (1 + k);
    const v = onR(mod, ang);
    arc(s, pl, [0, 0], 0.7, 45, Math.max(45.5, ang), p.ok, 3, 0.3);
    arrow(s, pl, [0, 0], v, p.curve3, 6, 0.2);
    dot(s, pl, v, p.point, 7, 4.2);
    lab(s, pl, `${num(mod, 2)} a ${num(ang, 0)}°`, v, p.curve3, 0, -18, 12.5);
    s.reserve([P(pl, [-1.2, -0.6]), P(pl, [3.2, 3.2])]);
    return P(pl, v, 7);
  }
  if (phase === 3) {
    const pl = argand(s, [-5, 2.4], [-1, 3.6]);
    const k = still ? 1 : smooth(u * 1.2);
    const n = Math.min(4, 1 + Math.floor(k * 4 + 1e-9));
    const pts: P2[] = [];
    for (let i = 0; i <= 120; i++) {
      const e = 1 + (3 * i) / 120;
      if (e > 1 + 3 * k) break;
      pts.push(onR(Math.SQRT2 ** e, 45 * e));
    }
    if (pts.length > 1) pushCurve(s.items, s.ctx, s.camera, pts.map(q => P(pl, q, 3)), p.boardEdge, { width: 1.8, dashed: true });
    for (let e = 1; e <= n; e++) {
      const z = cpow([1, 1], e);
      arrow(s, pl, [0, 0], [z[0], z[1]], e === n ? p.curve3 : p.guide, e === n ? 6 : 3, 0.18);
      dot(s, pl, [z[0], z[1]], e === 4 ? p.ok : p.point, 6, 3.8);
      lab(s, pl, `z${['', '', '²', '³', '⁴'][e]} = ${cstr(z)}`, [z[0], z[1]], e === 4 ? p.ok : p.point, e === 4 ? 0 : 34, e === 4 ? 18 : -12, 12);
    }
    s.reserve([P(pl, [-4.8, -0.8]), P(pl, [2.2, 3.4])]);
    const last = cpow([1, 1], n);
    return P(pl, [last[0], last[1]], 7);
  }
  const roots = alt ? nthRoots(16, 0, 4) : nthRoots(8, 0, 3);
  const pl = argand(s, [-3.2, 3.2], [-3.2, 3.2]);
  circle(s, pl, [0, 0], 2, p.boardEdge, true);
  const k = still ? 1 : smooth(u * 1.25);
  const shown = Math.min(roots.length, Math.floor(k * (roots.length + 0.4) + 1e-9));
  roots.slice(0, shown).forEach((z, i) => {
    arrow(s, pl, [0, 0], [z[0], z[1]], p.guide, 3, 0.16);
    dot(s, pl, [z[0], z[1]], p.point, 7, 4.4);
    const o = onR(0.62, cargDeg(z));
    lab(s, pl, cstr(z, 2), [z[0], z[1]], p.point, o[0] * 70, -o[1] * 30, 12);
    if (i > 0) seg(s, pl, [roots[i - 1][0], roots[i - 1][1]], [z[0], z[1]], p.curve3, 4, 2.6);
  });
  if (shown === roots.length) {
    const z0 = roots[0], zl = roots[roots.length - 1];
    seg(s, pl, [zl[0], zl[1]], [z0[0], z0[1]], p.curve3, 4, 2.6);
    plate(s, pl, roots.map(z => [z[0], z[1]] as P2), p.curve3, 1, 0.18, 4);
  }
  lab(s, pl, `módulo 2, a cada ${360 / roots.length}°`, [0, 2.75], p.ok, 0, 0, 12.5);
  s.reserve([P(pl, [-3, -3]), P(pl, [3, 3])]);
  return P(pl, [roots[0][0], roots[0][1]], 7);
}
/** Cunha do argumento com corpo, a partir do eixo real. */
function wedge3(s: Scene, pl: MathPlane, a: number) {
  if (a < 0.5) return;
  arc(s, pl, [0, 0], 0.5, 0, a, s.p.sen, 3, 0.32);
}

// ───────────────────────── Polinômios ─────────────────────────

/** Tabela de Briot-Ruffini com casas de corpo: a linha de baixo se preenche da esquerda para a direita. */
function ruffiniTable(s: Scene, pl: MathPlane, r: number, k: number) {
  const { p } = s;
  const { row } = ruffini(P3, r);
  const W = 1.6, x0 = 0.6;
  seg(s, pl, [x0 - 0.2, 1.6], [x0 - 0.2, -2.2], p.axis, 3, 1.6);
  seg(s, pl, [x0 - 1.4, -0.8], [x0 + W * 4, -0.8], p.axis, 3, 1.6);
  lab(s, pl, num(r), [x0 - 0.8, 0.6], p.point, 0, 0, 14);
  P3.forEach((c, i) => lab(s, pl, num(c), [x0 + W * (i + 0.5), 0.9], p.guide, 0, 0, 13.5));
  let done = 0;
  row.forEach((v, i) => {
    const g = smooth(k * (row.length + 0.6) - i);
    if (g <= 0.01) return;
    const last = i === row.length - 1;
    const cx = x0 + W * (i + 0.5);
    if (i > 0) {
      lab(s, pl, num(row[i - 1] * r), [cx, -0.2], p.sen, 0, 0, 11.5);
      if (g < 0.98) arrowDiag(s, pl, [cx - W + 0.3, -1.3], [cx - 0.3, -0.35], p.sen);
    }
    plate(s, pl, rect(cx - 0.62, -1.95 + (1 - g) * 0.8, cx + 0.62, -1.0 + (1 - g) * 0.8), last ? (v === 0 ? p.ok : p.alert) : p.plate, 2 + 14 * (1 - g), 0.55, 7);
    if (g > 0.9) { lab(s, pl, num(v), [cx, -1.47], p.guide, 0, 0, 13.5); done = i + 1; }
  });
  return { row, done };
}
function arrowDiag(s: Scene, pl: MathPlane, a: P2, b: P2, color: string) {
  arrow(s, pl, a, b, color, 6, 0.22);
}

function paintPolinomios(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const f = (x: number) => evalPoly(P3, x);
  if (phase === 0) {
    const pl = sheetQ(s, [-3.6, 4.8], [-14, 13], 3.4);
    axes(s, pl, [-3.4, 4.6], [-13, 12.5], { x: [-2, 1, 2, 3], y: [-4, 8] });
    graph(s, pl, f, -3.2, 4.4, [-13, 12.5], p.curve, { width: 3.2 });
    const x = still ? 2 : 0.6 + 2.6 * Math.sin(t * 0.5) * 1.3;
    const y = f(x);
    if (y > -13 && y < 12.5) {
      dash(s, pl, [x, 0], [x, y], p.point, 3);
      dot(s, pl, [x, y], p.point, 8, 4.6);
      lab(s, pl, `P(${num(x, 1)}) = ${num(y, 1)}`, [x, y], p.point, 0, y < 0 ? 18 : -18, 12.5);
    }
    lab(s, pl, 'x³ − 2x² − 5x + 6', [-2.2, 11], p.curve, 0, 0, 12.5);
    s.reserve([P(pl, [-3.4, -13]), P(pl, [4.6, 12.5])]);
    return P(pl, [x, Math.max(-13, Math.min(12.5, y))], 7);
  }
  if (phase === 1 || phase === 2) {
    const r = phase === 1 ? 1 : 2;
    const pl = sheet(s, [-1.8, 10.8], [-4.6, 2.6]);
    const k = still ? 1 : smooth(u * 1.15);
    const { row, done } = ruffiniTable(s, pl, r, k);
    const rest = row[row.length - 1];
    if (done === row.length) {
      lab(s, pl, `Q(x) = ${polyStr(row.slice(0, -1))}`, [3.8, -3.2], p.plate, 0, 0, 12.5);
      lab(s, pl, phase === 1 ? 'resto 0: 1 é raiz' : `resto ${num(rest)} = P(2)`, [3.8, -4.1], rest === 0 ? p.ok : p.alert, 0, 0, 13);
    }
    if (phase === 2 && done === row.length) lab(s, pl, `P(2) = 8 − 8 − 10 + 6 = ${num(evalPoly(P3, 2))}`, [3.8, 2.1], p.point, 0, 0, 12.5);
    s.reserve([P(pl, [-1.6, -4.4]), P(pl, [10.6, 2.4])]);
    return P(pl, [0.6 + 1.6 * 3.5, -1.47], 7);
  }
  if (phase === 3) {
    const pl = sheetQ(s, [-3.6, 4.8], [-14, 13], 3.4);
    axes(s, pl, [-3.4, 4.6], [-13, 12.5], { y: [-4, 8] });
    graph(s, pl, f, -3.2, 4.4, [-13, 12.5], p.curve, { width: 3.2 });
    const k = still ? 1 : smooth(u * 1.25);
    const roots: [number, string][] = [[1, 'x − 1'], [3, 'x − 3'], [-2, 'x + 2']];
    roots.forEach(([x, name], i) => {
      const g = smooth(k * 3.6 - i);
      if (g <= 0.01) return;
      dot(s, pl, [x, 0], p.ok, 6 + 14 * (1 - g), 4.8);
      lab(s, pl, num(x), [x, 0], p.ok, 0, 18, 12.5);
      lab(s, pl, `(${name})`, [x, 0], p.plate, 0, -22 - 14 * i, 12);
    });
    s.reserve([P(pl, [-3.4, -13]), P(pl, [4.6, 12.5])]);
    return P(pl, [3, 0], 7);
  }
  const c = alt ? P3_UP : P3;
  const g = (x: number) => evalPoly(c, x);
  const pl = sheetQ(s, [-3.6, 4.8], [-14, 22], 4.4);
  axes(s, pl, [-3.4, 4.6], [-13, 21.5], { y: [-4, 4] });
  if (alt) graph(s, pl, f, -3.2, 4.4, [-13, 21.5], p.boardEdge, { width: 1.8, dashed: true });
  graph(s, pl, g, -3.2, 4.4, [-13, 21.5], p.curve, { width: 3.2 });
  const roots = realRoots(c, -5, 5);
  const x = still ? 3.6 : -3 + 7.2 * cyc(t, 0.1);
  roots.forEach(r => {
    const lit = x >= r;
    dot(s, pl, [r, 0], lit ? p.ok : p.guide, 7, lit ? 4.8 : 3.4);
  });
  if (g(x) > -13 && g(x) < 21.5) dot(s, pl, [x, g(x)], p.point, 8, 4.4);
  lab(s, pl, `cortes: ${roots.filter(r => x >= r).length} de ${roots.length}`, [-1.6, 18], p.point, 0, 0, 12.5);
  if (alt) {
    // O vale é o mínimo local (derivada nula em x ≈ 2,12), não o ponto x = 2, onde a curva ainda desce.
    const xv = cubicCritical(c)[1], yv = g(xv);
    dot(s, pl, [xv, yv], p.plate2, 6, 3.6);
    lab(s, pl, `vale ≈ ${br(yv, 2)}: não corta`, [xv, yv], p.plate2, 40, -16, 11.5);
  }
  s.reserve([P(pl, [-3.4, -13]), P(pl, [4.6, 21.5])]);
  return P(pl, [roots[roots.length - 1], 0], 7);
}

// ───────────────────────── Equações polinomiais ─────────────────────────

function paintPolEquacoes(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-0.8, 9.2], [-3.4, 3.4]);
    seg(s, pl, [-0.4, 0], [4.2, 0], p.axis, 1, 1.4);
    seg(s, pl, [0, -3], [0, 3], p.axis, 1, 1.4);
    const Q = (x: number) => evalPoly(CUBIC, x);
    graph(s, pl, Q, 0.2, 3.8, [-3, 3], p.curve, { width: 3 });
    const x = still ? 2 : 2 + 1.55 * Math.sin(t * 0.55);
    for (const r of [1, 2, 3]) dot(s, pl, [r, 0], Math.abs(x - r) < 0.08 ? p.ok : p.guide, 4, 3);
    dot(s, pl, [x, Q(x)], p.point, 7, 4.2);
    dash(s, pl, [x, 0], [x, Q(x)], p.point, 3);
    seg(s, pl, [4.6, 0], [9, 0], p.axis, 1, 1.2);
    const facs = [x - 1, x - 2, x - 3];
    facs.forEach((v, i) => {
      const bx = 5.1 + 0.9 * i;
      bar(s, pl, bx, 0, v, 0.6, Math.abs(v) < 0.08 ? p.ok : p.plate);
      lab(s, pl, `x − ${i + 1}`, [bx, 0], p.guide, 0, v > 0 ? 16 : -16, 10.5);
    });
    const prod = facs[0] * facs[1] * facs[2];
    bar(s, pl, 8.3, 0, prod, 0.7, Math.abs(prod) < 0.05 ? p.ok : p.curve3, 0.7);
    lab(s, pl, 'produto', [8.3, 0], p.curve3, 0, prod > 0 ? 16 : -16, 10.5);
    lab(s, pl, `x = ${num(x, 2)}`, [2, 2.9], p.point, 0, 0, 12.5);
    s.reserve([P(pl, [-0.6, -3.2]), P(pl, [9, 3.2])]);
    return P(pl, [x, Q(x)], 7);
  }
  if (phase === 1) {
    const pl = sheet(s, [-0.8, 7.8], [-2.6, 3.6]);
    numberLine(s, pl, 0, 7, 0);
    for (let x = 0; x <= 7; x++) lab(s, pl, `${x}`, [x, 0], p.guide, 0, 16, 11);
    const k = still ? 1 : smooth(u * 1.25);
    let x0 = 0;
    [1, 2, 3].forEach((len, i) => {
      const g = smooth(k * 3.5 - i);
      if (g > 0.01) {
        const lift = (1 - g) * 1.6;
        plate(s, pl, rect(x0, 0.35 + lift, x0 + len, 0.95 + lift), [p.sen, p.cos, p.ok][i], 4 + 20 * (1 - g), 0.7, 7);
        if (g > 0.9) lab(s, pl, `raiz ${len}`, [x0 + len / 2, 0.65], p.guide, 0, 0, 11.5);
      }
      x0 += len;
    });
    if (k > 0.97) {
      dash(s, pl, [6, 1.4], [6, -0.4], p.point, 6);
      lab(s, pl, `−b/a = −(−6)/1 = ${num(girard(CUBIC).S)}`, [3.4, 2.6], p.ok, 0, 0, 13);
    }
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [7.6, 3.2])]);
    return P(pl, [6, 0], 7);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.6, 6.6], [-1.4, 3.8]);
    const k = still ? 1 : smooth(u * 1.2);
    const n = Math.min(6, Math.floor(k * 6.5 + 1e-9));
    const cube = pl.s * 0.96;
    for (let i = 0; i < 6; i++) {
      const g = smooth(k * 6.5 - i);
      if (g <= 0.01) continue;
      const cx = i % 3, cy = Math.floor(i / 3);
      plate(s, pl, rect(cx + 0.02, cy + 0.02, cx + 0.98, cy + 0.98), i % 2 ? p.plate : p.plate3, 2 + 40 * (1 - g), 0.55, cube);
    }
    lab(s, pl, '3', [1.5, 0], p.guide, 0, 16, 12.5);
    lab(s, pl, '2', [0, 1], p.guide, -16, 0, 12.5);
    lab(s, pl, '1 (fundo)', [3, 2], p.guide, 34, -10, 11.5);
    lab(s, pl, `${n} cubos`, [5, 2.9], n === 6 ? p.ok : p.point, 0, 0, 13);
    if (n === 6) lab(s, pl, `−d/a = ${num(girard(CUBIC).P)}`, [5, 2.1], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-1.4, -1.2]), P(pl, [6.4, 3.6])]);
    return P(pl, [1.5, 1], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-0.8, 4.4], [-3.4, 3.4], true);
    const e = still ? 0 : 1.2 * (1 - smooth(u * 1.3));
    const f = (x: number) => (x - 1) * (x - 1 - e) * (x - 3);
    graph(s, pl, f, -0.6, 4.2, [-3.3, 3.3], p.curve, { width: 3.2 });
    for (const r of [1, 1 + e, 3]) dot(s, pl, [r, 0], e < 0.05 && r < 2 ? p.ok : p.point, 7, 4.2);
    lab(s, pl, e < 0.05 ? 'raiz dupla: toca e volta' : `raízes 1 e ${num(1 + e, 2)}`, [1.6, 2.7], e < 0.05 ? p.ok : p.point, 0, 0, 12.5);
    lab(s, pl, '3: cruza', [3, 0], p.guide, 0, 18, 11.5);
    s.reserve([P(pl, [-0.6, -3.2]), P(pl, [4.2, 3.2])]);
    return P(pl, [1, 0], 7);
  }
  if (!alt) {
    const pl = argand(s, [-2.2, 4.8], [-3.2, 3.2]);
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    for (const r of [2, -1]) { dot(s, pl, [r, 0], p.plate, 6, 4.2); lab(s, pl, num(r), [r, 0], p.plate, 0, 18, 12); }
    dot(s, pl, [3, 2], p.point, 7, 4.6);
    lab(s, pl, '3 + 2i', [3, 2], p.point, 32, -6, 12.5);
    dash(s, pl, [3, 2], [3, -2], p.guide, 2);
    const v = foldDot(s, pl, [3, 2], [0, 0], 0, phi, p.curve3);
    if (phi > 175) {
      lab(s, pl, '3 − 2i', [3, -2], p.curve3, 32, 6, 12.5);
      lab(s, pl, '(x − 3)² + 4 = x² − 6x + 13', [1.3, -2.8], p.ok, 0, 0, 12);
    }
    s.reserve([P(pl, [-2, -3]), P(pl, [4.6, 3])]);
    return v;
  }
  const c = [1, -7, 17, -1, -26];
  const pl = sheetQ(s, [-2, 3.6], [-30, 38], 8);
  axes(s, pl, [-1.8, 3.4], [-28, 36], { x: [-1, 2], y: [-26] });
  const h = (x: number) => evalPoly(c, x);
  graph(s, pl, h, -1.55, 3.2, [-28, 36], p.curve, { width: 3.2 });
  for (const r of [-1, 2]) dot(s, pl, [r, 0], p.ok, 7, 4.6);
  const x = still ? 3 : -1.5 + 4.6 * cyc(t, 0.1);
  if (h(x) > -28 && h(x) < 36) dot(s, pl, [x, h(x)], p.point, 7, 4.2);
  lab(s, pl, 'x² − 6x + 13 ≥ 4: nunca zera', [1.9, 24], p.plate2, 30, 0, 12);
  s.reserve([P(pl, [-1.8, -28]), P(pl, [3.4, 36])]);
  return P(pl, [2, 0], 7);
}

const PAINTERS: Record<MathComplexKey, (s: Scene) => Vec3> = {
  moduloReal: paintModulo,
  cxIntro: paintCxIntro,
  cxGeometria: paintCxGeometria,
  polinomios: paintPolinomios,
  polEquacoes: paintPolEquacoes,
};

export function makeMathComplexPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathComplexKey,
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
