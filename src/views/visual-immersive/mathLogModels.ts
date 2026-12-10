import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { MATH_PALETA, br, type MathPlane } from './mathKit';
import type { MathLogKey } from './mathLogChapters';
import { graph, hollow, numberLine } from './mathEquationModels';
import { axes, foldDot, foldGraph, sheetQ } from './mathFunctionModels';
import {
  P, dash, dot, lab as labWorld, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Cálculos puros e cenas 3D de exponencial e logaritmo. Montantes, tempos e
 * comprimentos da régua escritos na cena saem destas funções: a raiz −2 é
 * marcada como espúria porque `logEquationValid` a recusa.
 */

export const compound = (A: number, r: number, t: number) => A * (1 + r) ** t;
export const decay = (A: number, T: number, t: number) => A * 0.5 ** (t / T);
/** Quantas meias-vidas levam A até alvo. */
export const halvings = (A: number, alvo: number) => Math.log2(A / alvo);
export const logb = (b: number, x: number) => Math.log(x) / Math.log(b);
export const log10 = (x: number) => Math.log10(x);
/** Onde 2ᵗ alcança 10t depois de t = 1 (bisseção: não há fórmula fechada). */
export function expBeatsLinear() {
  let lo = 2, hi = 8;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (2 ** m < 10 * m) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
/** log x + log(x − 3) = 1: as candidatas saem de x(x − 3) = 10. */
export const spuriousCandidates = () => [-2, 5];
export const logEquationValid = (x: number) => x > 0 && x - 3 > 0 && Math.abs(log10(x) + log10(x - 3) - 1) < 1e-9;
/** log_b(3x − 2) > log_b(x + 4), com as condições de existência. */
export const logIneqHolds = (b: number, x: number) => 3 * x - 2 > 0 && x + 4 > 0 && logb(b, 3 * x - 2) > logb(b, x + 4);
export const timeToReach = (A: number, T: number, alvo: number) => T * Math.log2(alvo / A);
export const timeToFraction = (T: number, frac: number) => (T * Math.log(frac)) / Math.log(0.5);
/** Último t em que 100 · bᵗ (b > 1) ainda cabe sob 95% do topo do quadro. */
export const markerLimit = (top: number, b: number) => Math.min(6.2, Math.log((top * 0.95) / 100) / Math.log(b));
export const linearTime = (A: number, passo: number, T: number, alvo: number) => ((alvo - A) / passo) * T;

export function mathLogMetricsAt(
  key: MathLogKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'expModelo': return { primaryCoord: u, secondaryValue: compound(2000, 0.08, 3), tertiaryValue: alt ? 100 * (2 / 3) ** 4 : 100 * 1.5 ** 4 };
    case 'logIntro': return { primaryCoord: u, secondaryValue: 3 * log10(2) + 2 * log10(3), tertiaryValue: alt ? log10(2) + log10(3) : log10(72) };
    case 'logFuncoes': return { primaryCoord: u, secondaryValue: 4, tertiaryValue: alt ? 3 : 2 / 3 };
    default: return { primaryCoord: u, secondaryValue: timeToFraction(8, 0.2), tertiaryValue: alt ? linearTime(500, 500, 3, 10000) : timeToReach(500, 3, 10000) };
  }
}

type Scene = PlaneScene;
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
const num = (v: number, casas = 2) => br(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : casas);
const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cyc = (t: number, speed: number) => (t * speed) % 1;
const brl = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Coluna com corpo; `cap` pinta o acréscimo do último passo na ponta. */
function column(s: Scene, pl: MathPlane, x: number, h: number, w: number, color: string, cap = 0, capColor?: string) {
  if (h <= 0) return;
  plate(s, pl, rect(x - w / 2, 0, x + w / 2, h - cap), color, 2, 0.55, 8);
  if (cap > 0) plate(s, pl, rect(x - w / 2, h - cap, x + w / 2, h), capColor ?? s.p.ok, 3, 0.75, 8);
}

// ───────────────────────── Modelo exponencial ─────────────────────────

function paintExpModelo(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase === 0) {
    const pl = sheetQ(s, [-1.2, 8.6], [-250, 1850], 300);
    axes(s, pl, [-0.6, 8.2], [-40, 1800], { y: [500, 1000, 1500] });
    for (let i = 0; i < 5; i++) {
      const g = smooth(k * 5.5 - i);
      if (g <= 0.01) continue;
      const x = 0.8 + 1.8 * i, lin = 100 + 100 * i, ex = 100 * 2 ** i;
      column(s, pl, x - 0.38, lin * g, 0.62, p.plate2);
      column(s, pl, x + 0.38, ex * g, 0.62, p.plate, i > 0 ? (ex / 2) * g : 0, p.ok);
      if (g > 0.9 && i >= 3) lab(s, pl, ex.toLocaleString('pt-BR'), [x + 0.38, ex], p.plate, 0, -12, 11.5);
      if (g > 0.9 && i === 4) lab(s, pl, num(lin), [x - 0.38, lin], p.plate2, -14, -12, 11.5);
    }
    lab(s, pl, '+100 a cada passo', [2.4, 1650], p.plate2, 0, 0, 12);
    lab(s, pl, '×2 a cada passo (verde: o acréscimo)', [2.4, 1450], p.plate, 0, 0, 12);
    s.reserve([P(pl, [-0.6, -200]), P(pl, [8.4, 1800])]);
    return P(pl, [8, 1600], 8);
  }
  if (phase === 1) {
    const pl = sheetQ(s, [-1.4, 8.4], [-380, 3000], 520);
    axes(s, pl, [-0.6, 8], [-60, 2900], { y: [1000, 2000] });
    for (let i = 0; i <= 3; i++) {
      const g = smooth(k * 4.5 - i);
      if (g <= 0.01) continue;
      const v = compound(2000, 0.08, i), prev = i ? compound(2000, 0.08, i - 1) : v;
      const x = 1 + 2 * i;
      column(s, pl, x, prev + (v - prev) * g, 1.1, p.plate, i ? (v - prev) * g : 0, p.ok);
      if (g > 0.9) {
        lab(s, pl, `R$ ${brl(v)}`, [x, v], p.plate, 0, -14, 11.5);
        if (i) lab(s, pl, `+${brl(v - prev)}`, [x, v], p.ok, 0, 14, 11);
        lab(s, pl, `ano ${i}`, [x, 0], p.guide, 0, 14, 11);
      }
    }
    lab(s, pl, '× 1,08 por ano', [4, 0], p.guide, 0, 34, 12.5);
    s.reserve([P(pl, [-0.6, -300]), P(pl, [8, 2900])]);
    return P(pl, [7, compound(2000, 0.08, 3)], 8);
  }
  if (phase === 2) {
    const pl = sheetQ(s, [-1, 8.2], [-14, 190], 30);
    const yr: P2 = [-5, 185];
    axes(s, pl, [-0.4, 7.9], yr, { x: [2, 4, 6], y: [50, 100, 150] });
    graph(s, pl, x => 10 * x, 0, 7.8, yr, p.plate2, { width: 3 });
    graph(s, pl, x => 2 ** x, 0, 7.8, yr, p.curve3, { width: 3.2 });
    const tc = expBeatsLinear();
    dot(s, pl, [tc, 10 * tc], p.point, 8, 4.6);
    lab(s, pl, `t ≈ ${num(tc, 1)}`, [tc, 10 * tc], p.point, -40, -6, 12.5);
    const x = still ? 7.2 : 7.6 * cyc(t, 0.11);
    dash(s, pl, [x, 0], [x, Math.max(10 * x, Math.min(185, 2 ** x))], p.guide, 3);
    dot(s, pl, [x, 10 * x], p.plate2, 7, 3.8);
    if (2 ** x <= 185) dot(s, pl, [x, 2 ** x], p.curve3, 7, 3.8);
    lab(s, pl, '10t', [7.6, 76], p.plate2, 0, 16, 12.5);
    lab(s, pl, '2ᵗ', [7.2, 2 ** 7.2], p.curve3, -20, 0, 12.5);
    lab(s, pl, 2 ** x > 10 * x && x > 1 ? 'a curva na frente' : 'a reta na frente', [1.8, 160], 2 ** x > 10 * x && x > 1 ? p.curve3 : p.plate2, 0, 0, 12);
    s.reserve([P(pl, [-0.4, -10]), P(pl, [7.9, 185])]);
    return P(pl, [tc, 10 * tc], 8);
  }
  if (phase === 3) {
    const pl = sheetQ(s, [-4, 44], [-10, 92], 3.4);
    axes(s, pl, [-1.5, 42], [-2, 90], { x: [10, 20, 30, 40], y: [10, 20, 40, 80] });
    graph(s, pl, x => decay(80, 10, x), 0, 42, [0, 90], p.curve, { width: 2.6, dashed: true });
    for (let i = 0; i <= 3; i++) {
      const g = smooth(k * 4.5 - i);
      if (g <= 0.01) continue;
      const v = decay(80, 10, 10 * i), prev = i ? decay(80, 10, 10 * (i - 1)) : v;
      column(s, pl, 10 * i, prev - (prev - v) * g, 3.4, p.plate3);
      if (g > 0.9) lab(s, pl, `${num(v)} g`, [10 * i, v], p.plate3, 0, -14, 12);
    }
    const n = halvings(80, 10);
    lab(s, pl, `${num(n)} meias-vidas = ${num(10 * n)} anos`, [24, 70], p.point, 0, 0, 12.5);
    s.reserve([P(pl, [-1.5, -8]), P(pl, [42, 90])]);
    return P(pl, [30, 10], 8);
  }
  const b = alt ? 2 / 3 : 1.5;
  const top = alt ? 110 : 820;
  const pl = sheetQ(s, [-1, 7.2], [-top * 0.12, top], top / 6.4);
  axes(s, pl, [-0.4, 6.8], [-top * 0.03, top * 0.97], { x: [1, 2, 3, 4, 5] });
  for (let i = 0; i <= 5; i++) {
    const g = smooth(k * 6.5 - i);
    if (g <= 0.01) continue;
    const v = 100 * b ** i;
    column(s, pl, i, v * g, 0.56, alt ? p.plate3 : p.plate);
    if (g > 0.9) lab(s, pl, br(v, v < 20 ? 1 : 0), [i, v], alt ? p.plate3 : p.plate, 0, -12, 11);
  }
  graph(s, pl, x => 100 * b ** x, -0.3, 6.4, [0, top], p.curve3, { width: 3 });
  if (alt) {
    dash(s, pl, [0, 0.6], [6.6, 0.6], p.alert, 3);
    lab(s, pl, 'y = 0: nunca tocado', [4.6, 0], p.alert, 0, 18, 11.5);
  }
  // O ponto para onde a curva sai do quadro: 100 · 1,5⁵·⁵ ≈ 930 passaria do topo de 820.
  const xMax = alt ? 6.2 : markerLimit(top, b);
  const x = still ? Math.min(5.5, xMax) : xMax * cyc(t, 0.1);
  dot(s, pl, [x, 100 * b ** x], p.point, 7, 4.2);
  lab(s, pl, alt ? '100 · (2/3)ᵗ' : '100 · 1,5ᵗ', [3.4, top * 0.86], p.curve3, 0, 0, 13);
  s.reserve([P(pl, [-0.4, -top * 0.1]), P(pl, [6.8, top])]);
  return P(pl, [x, 100 * b ** x], 7);
}

// ───────────────────────── Introdução aos logaritmos ─────────────────────────

/**
 * Régua logarítmica com corpo: o número v fica a L·log v do começo. É o que
 * transforma multiplicação em soma de comprimentos, a propriedade inteira em
 * forma de objeto.
 */
function ruler(s: Scene, pl: MathPlane, x0: number, y: number, decades: number, L: number, color: string, marks: number[], z = 2) {
  const { p } = s;
  plate(s, pl, rect(x0, y - 0.55, x0 + L * decades, y), color, z, 0.4, 5);
  for (let d = 0; d < decades; d++) {
    for (let m = 1; m <= 10; m++) {
      const v = m * 10 ** d;
      if (m === 10 && d < decades - 1) continue;
      const x = x0 + L * log10(v), major = m === 1 || m === 10 || m === 5;
      seg(s, pl, [x, y - 0.55], [x, y - (major ? 0.05 : 0.3)], p.axis, z + 3, 1);
    }
  }
  for (const v of marks) lab(s, pl, br(v, 0), [x0 + L * log10(v), y - 0.55], p.guide, 0, 13, 11);
}
/** Segmentos de log enfileirados acima da régua: cada um sobe e se encaixa na ponta do anterior. */
function logSegments(s: Scene, pl: MathPlane, L: number, y: number, parts: { v: number; color: string }[], k: number) {
  let x = 0;
  parts.forEach((part, i) => {
    const g = smooth(k * (parts.length + 0.5) - i);
    const len = L * log10(part.v);
    if (g > 0.01) {
      const lift = (1 - g) * 1.4;
      plate(s, pl, rect(x, y + lift, x + len * Math.min(1, g * 1.3), y + 0.45 + lift), part.color, 4 + 20 * (1 - g), 0.7, 5);
      if (g > 0.9) lab(s, pl, `log ${br(part.v, 0)}`, [x + len / 2, y + 0.22], s.p.guide, 0, 0, 10.5);
    }
    x += len;
  });
  return x;
}

function paintLogIntro(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase === 0) {
    const pl = sheetQ(s, [-1.2, 7.4], [-4, 36], 5.2);
    axes(s, pl, [-0.6, 7], [-1, 35], { y: [8, 16, 32] });
    let steps = 0;
    for (let i = 1; i <= 5; i++) {
      const g = smooth(k * 5.6 - (i - 1));
      if (g <= 0.01) continue;
      const v = 2 ** i;
      column(s, pl, i * 1.2, (v / 2) + (v / 2) * g, 0.8, p.plate, (v / 2) * g, p.ok);
      if (g > 0.9) { steps = i; lab(s, pl, br(v, 0), [i * 1.2, v], p.plate, 0, -12, 12); lab(s, pl, `${i}º`, [i * 1.2, 0], p.guide, 0, 14, 11); }
    }
    lab(s, pl, `degraus: ${steps}`, [2, 30], p.point, 0, 0, 13);
    if (steps === 5) lab(s, pl, '2⁵ = 32, log₂ 32 = 5', [2, 25], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-0.6, -3]), P(pl, [7, 35])]);
    return P(pl, [6, 32], 8);
  }
  if (phase === 1) {
    const L = 10;
    const pl = sheet(s, [-1, 13.6], [-2.2, 3.6]);
    ruler(s, pl, 0, 0, 1, L, p.curve2, [1, 2, 3, 4, 6, 8, 10]);
    const off = L * log10(2) * k;
    ruler(s, pl, off, 1.4, 1, L, p.plate2, [1, 2, 3, 5]);
    const x3 = off + L * log10(3);
    dash(s, pl, [x3, 1.4], [x3, -0.6], p.point, 6);
    dot(s, pl, [x3, 0], p.point, 7, 4);
    seg(s, pl, [0, 2.6], [off, 2.6], p.sen, 5, 3);
    seg(s, pl, [off, 2.9], [x3, 2.9], p.cos, 5, 3);
    lab(s, pl, 'log 2', [off / 2, 2.6], p.sen, 0, -12, 11.5);
    lab(s, pl, 'log 3', [(off + x3) / 2, 2.9], p.cos, 0, -12, 11.5);
    if (k > 0.97) lab(s, pl, 'log 2 + log 3 = log 6', [6.5, 3.4], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [13.2, 3.4])]);
    return P(pl, [x3, 0], 7);
  }
  if (phase === 2) {
    const L = 10;
    const pl = sheet(s, [-1, 11.4], [-2.2, 3.4]);
    ruler(s, pl, 0, 0, 1, L, p.curve2, [1, 2, 4, 8, 10]);
    const end = logSegments(s, pl, L, 0.4, [{ v: 2, color: p.sen }, { v: 2, color: p.cos }, { v: 2, color: p.ok }], k);
    if (k > 0.97) {
      dash(s, pl, [end, 0.9], [end, -0.6], p.point, 6);
      lab(s, pl, '3 · log 2 = log 8 ≈ 0,903', [5, 2.6], p.ok, 0, 0, 13);
    }
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [11, 3.2])]);
    return P(pl, [end, 0], 7);
  }
  if (phase === 3) {
    const L = 5;
    const pl = sheet(s, [-1, 11.4], [-2.2, 3.6]);
    ruler(s, pl, 0, 0, 2, L, p.curve2, [1, 2, 4, 10, 32, 100]);
    const l32 = L * log10(32);
    plate(s, pl, rect(0, 1.6, l32, 2.1), p.curve3, 4, 0.6, 5);
    lab(s, pl, 'log 32 ≈ 1,505', [l32 / 2, 1.85], p.guide, 0, 0, 11);
    const n = Math.min(5, Math.floor(k * 5.4 + 1e-9));
    const parts = Array.from({ length: 5 }, (_, i) => ({ v: 2, color: i % 2 ? p.cos : p.sen }));
    logSegments(s, pl, L, 0.4, parts, k);
    lab(s, pl, `cabem ${n} de log 2 ≈ 0,301`, [5, 3], n === 5 ? p.ok : p.point, 0, 0, 12.5);
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [11, 3.4])]);
    return P(pl, [l32, 0], 7);
  }
  if (!alt) {
    const L = 5;
    const pl = sheet(s, [-1, 11.4], [-2.2, 3.4]);
    ruler(s, pl, 0, 0, 2, L, p.curve2, [1, 2, 3, 10, 72, 100]);
    const end = logSegments(s, pl, L, 0.4, [
      { v: 2, color: p.sen }, { v: 2, color: p.sen }, { v: 2, color: p.sen }, { v: 3, color: p.cos }, { v: 3, color: p.cos },
    ], k);
    if (k > 0.97) {
      dash(s, pl, [end, 0.9], [end, -0.6], p.point, 6);
      lab(s, pl, `0,903 + 0,954 ≈ ${num(3 * log10(2) + 2 * log10(3), 3)}`, [5, 2.6], p.ok, 0, 0, 13);
    }
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [11, 3.2])]);
    return P(pl, [end, 0], 7);
  }
  const L = 10;
  const pl = sheet(s, [-1, 11.4], [-2.2, 3.4]);
  ruler(s, pl, 0, 0, 1, L, p.curve2, [1, 2, 3, 5, 6, 10]);
  const end = logSegments(s, pl, L, 0.4, [{ v: 2, color: p.sen }, { v: 3, color: p.cos }], k);
  const x5 = L * log10(5);
  dash(s, pl, [x5, 2.2], [x5, -0.6], p.alert, 6);
  lab(s, pl, 'alvo: log 5 ≈ 0,699', [x5, 2.2], p.alert, -40, -10, 12);
  if (k > 0.97) {
    dash(s, pl, [end, 0.9], [end, -0.6], p.point, 6);
    lab(s, pl, 'chega em log 6 ≈ 0,778', [end, 0.9], p.point, 50, -18, 12);
  }
  s.reserve([P(pl, [-0.6, -1.6]), P(pl, [11, 3.2])]);
  return P(pl, [end, 0], 7);
}

// ───────────────────────── Equações e funções logarítmicas ─────────────────────────

function paintLogFuncoes(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-3.2, 5.6], [-3.2, 5.6], true);
    const yr: P2 = [-3.1, 5.5], e = (x: number) => 2 ** x;
    dash(s, pl, [-3, -3], [5.4, 5.4], p.guide, 2);
    graph(s, pl, e, -3, 2.45, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    foldGraph(s, pl, e, -3, 2.45, yr, [0, 0], 45, phi, p.curve3, 3.2);
    const v = foldDot(s, pl, [0, 1], [0, 0], 45, phi, p.point);
    lab(s, pl, '2ˣ', [2.2, e(2.2)], p.guide, -18, 0, 12.5);
    if (phi > 175) {
      lab(s, pl, 'log₂ x', [5, logb(2, 5)], p.curve3, 0, -16, 12.5);
      lab(s, pl, '(1, 0)', [1, 0], p.point, 0, 18, 12);
      seg(s, pl, [0.05, -0.15], [5.4, -0.15], p.ok, 5, 2.6);
      lab(s, pl, 'só x > 0', [3.6, -0.15], p.ok, 0, 16, 11.5);
    }
    s.reserve([P(pl, [-3, -3]), P(pl, [5.4, 5.4])]);
    return v;
  }
  if (phase === 1) {
    const pl = sheet(s, [-0.6, 6.4], [-3.6, 3.6], true);
    let la = still ? Math.log(2) : 1.3 * Math.sin(t * 0.5);
    if (Math.abs(la) < 0.12) la = la < 0 ? -0.12 : 0.12;
    const a = Math.exp(la);
    graph(s, pl, x => Math.log(x) / la, 0.02, 6.2, [-3.5, 3.5], a > 1 ? p.curve : p.curve3, { width: 3.2 });
    dot(s, pl, [1, 0], p.point, 7, 4.6);
    lab(s, pl, `a = ${num(a, 2)}`, [4.6, 3.1], p.point, 0, 0, 13);
    lab(s, pl, a > 1 ? 'a > 1: sobe' : '0 < a < 1: desce', [4.6, 2.4], a > 1 ? p.curve : p.curve3, 0, 0, 12);
    s.reserve([P(pl, [-0.4, -3.4]), P(pl, [6.2, 3.4])]);
    return P(pl, [1, 0], 7);
  }
  if (phase === 2) {
    const pl = sheet(s, [-3.4, 8.6], [-3.4, 4.6], true);
    const yr: P2 = [-3.3, 4.5];
    const f = (x: number) => logb(2, x + 3), g = (x: number) => logb(2, 2 * x - 1);
    graph(s, pl, f, -2.95, 8.4, yr, p.sen, { width: 3 });
    graph(s, pl, g, 0.52, 8.4, yr, p.cos, { width: 3 });
    seg(s, pl, [0.55, 0], [8.4, 0], p.ok, 4, 2.8);
    hollow(s, pl, [0.5, 0], p.alert, 0.16, 6);
    const x = still ? 4 : 0.7 + 7.5 * cyc(t, 0.12);
    dash(s, pl, [x, 0], [x, Math.max(f(x), g(x))], p.guide, 3);
    dot(s, pl, [x, f(x)], p.sen, 7, 3.8);
    if (g(x) > -3.3) dot(s, pl, [x, g(x)], p.cos, 7, 3.8);
    dot(s, pl, [4, logb(2, 7)], p.point, 8, 4.8);
    lab(s, pl, 'x = 4: 7 e 7', [4, logb(2, 7)], p.point, 0, -20, 12.5);
    lab(s, pl, 'log₂(x + 3)', [-2, f(-2)], p.sen, -10, -16, 11.5);
    lab(s, pl, 'log₂(2x − 1)', [7.4, g(7.4)], p.cos, 0, 18, 11.5);
    s.reserve([P(pl, [-3.2, -3.2]), P(pl, [8.4, 4.4])]);
    return P(pl, [4, logb(2, 7)], 8);
  }
  if (phase === 3) {
    const pl = sheet(s, [-6.6, 9.6], [-2.4, 2.6], true);
    const yr: P2 = [-2.3, 2.5];
    const orig = (x: number) => log10(x) + log10(x - 3), joined = (x: number) => log10(x * (x - 3));
    dash(s, pl, [-6.4, 1], [9.4, 1], p.guide, 2);
    graph(s, pl, joined, -6.4, -0.01, yr, p.curve3, { dashed: true, width: 2.2 });
    graph(s, pl, joined, 3.01, 9.4, yr, p.curve3, { dashed: true, width: 2.2 });
    graph(s, pl, orig, 3.01, 9.4, yr, p.curve, { width: 3.2 });
    const cand = spuriousCandidates();
    const k = still ? 1 : smooth(u * 1.3);
    cand.forEach((x, i) => {
      if (k < 0.3 + 0.35 * i) return;
      const ok = logEquationValid(x);
      dot(s, pl, [x, 1], ok ? p.ok : p.alert, 8, 4.6);
      lab(s, pl, ok ? `x = ${x}: vale` : `x = ${x}: log(${x}) não existe`, [x, 1], ok ? p.ok : p.alert, 0, -20, 12);
    });
    seg(s, pl, [3.05, 0], [9.4, 0], p.ok, 4, 2.6);
    lab(s, pl, 'original: só x > 3', [6.2, 0], p.ok, 0, 16, 11.5);
    lab(s, pl, 'log(x(x − 3))', [-4.6, joined(-4.6)], p.curve3, 0, 18, 11.5);
    s.reserve([P(pl, [-6.4, -2.2]), P(pl, [9.4, 2.4])]);
    return P(pl, [5, 1], 8);
  }
  const b = alt ? 2 : 0.5;
  const yr: P2 = alt ? [-2.4, 4.4] : [-4.4, 2.4];
  const pl = sheet(s, [-1.4, 8.4], [yr[0] - 0.1, yr[1] + 0.1], true);
  const f = (x: number) => logb(b, 3 * x - 2), g = (x: number) => logb(b, x + 4);
  graph(s, pl, f, 2 / 3 + 0.005, 8.2, yr, p.sen, { width: 3 });
  graph(s, pl, g, -1.2, 8.2, yr, p.cos, { width: 3 });
  dash(s, pl, [2 / 3, yr[0]], [2 / 3, yr[1]], p.alert, 2);
  const k = still ? 1 : smooth(u * 1.3);
  if (alt) seg(s, pl, [3.08, 0], [3.08 + 5.1 * k, 0], p.ok, 5, 4);
  else seg(s, pl, [2 / 3 + 0.08, 0], [2 / 3 + 0.08 + (3 - 2 / 3 - 0.16) * k, 0], p.ok, 5, 4);
  hollow(s, pl, [3, 0], p.point, 0.16, 6);
  if (!alt) hollow(s, pl, [2 / 3, 0], p.alert, 0.16, 6);
  dot(s, pl, [3, f(3)], p.point, 7, 4.2);
  const x = still ? (alt ? 5 : 1.6) : 0.75 + 7.3 * cyc(t, 0.12);
  const holds = logIneqHolds(b, x);
  if (f(x) > yr[0] && f(x) < yr[1]) dot(s, pl, [x, f(x)], holds ? p.ok : p.alert, 7, 4);
  lab(s, pl, holds ? 'vale' : 'não vale', [x, 0], holds ? p.ok : p.alert, 0, 18, 11.5);
  lab(s, pl, alt ? 'x > 3' : '2/3 < x < 3', [alt ? 5.6 : 1.8, yr[1] - 0.6], p.ok, 0, 0, 13);
  lab(s, pl, `base ${alt ? '2' : '1/2'}: 3x − 2`, [7.6, f(7.6)], p.sen, -20, alt ? -16 : 16, 11.5);
  s.reserve([P(pl, [-1.2, yr[0]]), P(pl, [8.2, yr[1]])]);
  return P(pl, [3, f(3)], 7);
}

// ───────────────────────── Modelagem exponencial ─────────────────────────

function paintExpModelagem(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  const bac = (x: number) => 500 * 2 ** (x / 3);
  if (phase === 0) {
    const pl = sheetQ(s, [-1.4, 14], [-700, 9200], 1150);
    axes(s, pl, [-0.4, 13.6], [-100, 9000], { x: [3, 6, 9, 12], y: [2000, 4000, 8000] });
    const tt = still ? 12 : 12.4 * k;
    graph(s, pl, bac, 0, tt, [0, 9000], p.curve, { width: 3.2 });
    for (let i = 0; i <= 4; i++) {
      if (3 * i > tt) break;
      const v = bac(3 * i);
      dot(s, pl, [3 * i, v], p.plate, 6, 3.6);
      lab(s, pl, br(v, 0), [3 * i, v], p.plate, -24, -8, 11.5);
      if (i) dash(s, pl, [3 * i - 3, bac(3 * i - 3)], [3 * i, bac(3 * i - 3)], p.guide, 3);
    }
    dot(s, pl, [tt, bac(tt)], p.point, 8, 4.6);
    lab(s, pl, `${num(tt / 3, 1)} dobras`, [tt, bac(tt)], p.point, 0, 20, 12);
    s.reserve([P(pl, [-0.4, -600]), P(pl, [13.6, 9000])]);
    return P(pl, [tt, bac(tt)], 8);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1.4, 13.4], [-2.4, 5.4]);
    const pieces: P2[][] = [rect(4, 0, 8, 4), rect(0, 2, 4, 4), rect(2, 0, 4, 2)];
    const kk = still ? 1 : smooth(u * 1.2);
    plate(s, pl, rect(0, 0, 2, 2), p.plate, 2, 0.6, 6);
    pieces.forEach((pc, i) => {
      const g = smooth(kk * 3.4 - i);
      const lifted = pc.map(q => [q[0] + 5.2 * g, q[1] + 0.6 * g] as P2);
      plate(s, pl, lifted, p.plate, 2 + 30 * g, 0.6 * (1 - 0.75 * g), 6);
    });
    const n = Math.min(3, Math.floor(kk * 3.4 + 1e-9));
    numberLine(s, pl, 0, 12, -1.2, 0, 4);
    for (let i = 0; i <= 3; i++) lab(s, pl, `${8 * i}`, [i * 4, -1.2], i <= n ? p.point : p.guide, 0, 16, 11.5);
    dot(s, pl, [n * 4, -1.2], p.point, 7, 4.2);
    lab(s, pl, ['1', '1/2', '1/4', '1/8'][n] + ' da amostra', [1, 4.8], p.point, 0, 0, 13);
    lab(s, pl, 'anos', [12, -1.2], p.guide, 28, 0, 11);
    s.reserve([P(pl, [-1, -2]), P(pl, [13, 5.2])]);
    return P(pl, [1, 1], 7);
  }
  if (phase === 2) {
    const pl = sheetQ(s, [-1, 12.4], [-30, 285], 36);
    axes(s, pl, [-0.4, 12], [-5, 280], { y: [100, 200, 259.37] });
    let last = 0;
    for (let n = 0; n <= 10; n++) {
      const g = smooth(k * 11.5 - n);
      if (g <= 0.01) continue;
      const lin = 100 + 10 * n, ex = 100 * 1.1 ** n;
      column(s, pl, n + 0.8 - 0.2, lin * g, 0.36, p.plate2);
      column(s, pl, n + 0.8 + 0.2, ex * g, 0.36, p.plate);
      last = n;
    }
    lab(s, pl, '+10', [2.4, 250], p.plate2, 0, 0, 12.5);
    lab(s, pl, '+10%', [2.4, 225], p.plate, 0, 0, 12.5);
    if (last === 10) {
      lab(s, pl, '200', [10.6, 200], p.plate2, 0, -12, 11.5);
      lab(s, pl, '259,37', [11, 259.37], p.plate, 0, -12, 11.5);
    }
    s.reserve([P(pl, [-0.4, -25]), P(pl, [12, 280])]);
    return P(pl, [11, 259.37], 8);
  }
  if (phase === 3) {
    const pl = sheetQ(s, [-3, 42], [-0.14, 1.12], 0.1);
    axes(s, pl, [-1, 41], [-0.02, 1.08], { x: [8, 16, 24, 32, 40], y: [0.2, 0.5, 1] });
    const f = (x: number) => 0.5 ** (x / 8);
    graph(s, pl, f, 0, 41, [0, 1.1], p.curve, { width: 3.2 });
    const c = still ? 0.2 : 0.9 - 0.7 * smooth(u * 1.3);
    const tc = timeToFraction(8, c);
    dash(s, pl, [0, c], [41, c], p.point, 4);
    dash(s, pl, [tc, 0], [tc, c], p.point, 4);
    dot(s, pl, [tc, c], p.point, 8, 4.6);
    lab(s, pl, `${br(c * 100, 0)}%: t = ${num(tc, 2)} anos`, [tc, c], p.point, 70, -12, 12.5);
    lab(s, pl, 't = 8 · log 0,2 / log 0,5', [26, 0.85], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-1, -0.1]), P(pl, [41, 1.08])]);
    return P(pl, [tc, c], 8);
  }
  if (!alt) {
    const pl = sheetQ(s, [-1.4, 15.2], [-900, 11800], 1500);
    axes(s, pl, [-0.4, 14.8], [-100, 11500], { x: [3, 6, 9, 12], y: [8000, 10000] });
    graph(s, pl, bac, 0, 14.6, [0, 11500], p.curve, { width: 3.2 });
    dash(s, pl, [0, 10000], [14.8, 10000], p.alert, 3);
    const tr = timeToReach(500, 3, 10000);
    const x = still ? tr : Math.min(14.4, 14.4 * k);
    dot(s, pl, [x, bac(x)], p.point, 7, 4.2);
    dot(s, pl, [12, 8000], p.plate, 6, 3.6);
    if (x >= tr - 0.01) {
      dot(s, pl, [tr, 10000], p.ok, 8, 4.8);
      lab(s, pl, `t ≈ ${num(tr, 2)} h`, [tr, 10000], p.ok, -40, -14, 12.5);
    }
    s.reserve([P(pl, [-0.4, -800]), P(pl, [14.8, 11500])]);
    return P(pl, [tr, 10000], 8);
  }
  const pl = sheetQ(s, [-3, 62], [-900, 11800], 330);
  axes(s, pl, [-1, 61], [-100, 11500], { x: [13, 30, 57], y: [10000] });
  const lin = (x: number) => 500 + (500 / 3) * x;
  graph(s, pl, bac, 0, 14.4, [0, 11500], p.curve, { width: 3 });
  graph(s, pl, lin, 0, 60, [0, 11500], p.plate2, { width: 3 });
  dash(s, pl, [0, 10000], [61, 10000], p.alert, 3);
  const tl = linearTime(500, 500, 3, 10000);
  const x = still ? tl : 60 * k;
  dot(s, pl, [x, lin(x)], p.plate2, 7, 4.2);
  dot(s, pl, [tl, 10000], p.alert, 8, 4.6);
  lab(s, pl, `reta: ${num(tl, 0)} h`, [tl, 10000], p.alert, 0, -18, 12.5);
  lab(s, pl, 'curva: 12,97 h', [12.97, 10000], p.ok, -10, -18, 12);
  s.reserve([P(pl, [-1, -800]), P(pl, [61, 11500])]);
  return P(pl, [tl, 10000], 8);
}

const PAINTERS: Record<MathLogKey, (s: Scene) => Vec3> = {
  expModelo: paintExpModelo,
  logIntro: paintLogIntro,
  logFuncoes: paintLogFuncoes,
  expModelagem: paintExpModelagem,
};

export function makeMathLogPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathLogKey,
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
