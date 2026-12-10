import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { DEG, MATH_PALETA, at, br, pushCurve, pushDot, type MathPlane } from './mathKit';
import type { MathEquationKey } from './mathEquationChapters';
import {
  P, clamp01, dash, dot, lab as labWorld, lerp2, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Cálculos puros e cenas 3D de equações, inequações, técnicas algébricas e
 * modelagem. Raízes, vértices e receitas escritos na cena saem destas
 * funções: a raiz espúria é marcada porque `satisfiesSqrtEquation` a recusa,
 * não porque o texto diz que ela é espúria.
 */

export const solveLinear = (a: number, b: number, c: number) => (c - b) / a;
export function quadraticRoots(a: number, b: number, c: number) {
  const delta = b * b - 4 * a * c;
  if (delta < 0) return { delta, roots: [] as number[], re: -b / (2 * a), im: Math.sqrt(-delta) / (2 * a) };
  const r = Math.sqrt(delta);
  const roots = delta === 0 ? [-b / (2 * a)] : [(-b - r) / (2 * a), (-b + r) / (2 * a)];
  return { delta, roots, re: -b / (2 * a), im: 0 };
}
/** Candidatas de √(x + 3) = x − 3 depois de elevar ao quadrado: x² − 7x + 6 = 0. */
export const sqrtCandidates = () => quadraticRoots(1, -7, 6).roots;
export const satisfiesSqrtEquation = (x: number) => x + 3 >= 0 && Math.abs(Math.sqrt(x + 3) - (x - 3)) < 1e-9;
export const sumProduct = (a: number, b: number, c: number) => ({ S: -b / a, P: c / a });
export const vertexX = (a: number, b: number) => -b / (2 * a);
/** Receita com x reduções de R$ 4: (50 − 4x)(200 + 30x). */
export const revenue = (x: number) => (50 - 4 * x) * (200 + 30 * x);
/** Melhor x inteiro em torno do vértice, comparando os dois vizinhos. */
export function bestInteger(f: (x: number) => number, xv: number) {
  const lo = Math.floor(xv), hi = Math.ceil(xv);
  return f(lo) >= f(hi) ? lo : hi;
}
/** Máximo de uma parábola côncava num intervalo: o vértice, se couber; senão a borda mais próxima. */
export const boundedArgmax = (xv: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, xv));
export const ballHeight = (t: number) => 20 * t - 5 * t * t;
/** Sinal de (x − 1)/(x² − 4) ≤ 0; os zeros do denominador nunca entram. */
export const quotientIneq = (x: number) => Math.abs(x * x - 4) > 1e-12 && (x - 1) / (x * x - 4) <= 0;

export function mathEquationMetricsAt(
  key: MathEquationKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'igualdades': return { primaryCoord: u, secondaryValue: solveLinear(2, 3, 11), tertiaryValue: alt ? 10 + 2 : 10 - solveLinear(2, 0, 12) };
    case 'desigualdades': return { primaryCoord: u, secondaryValue: solveLinear(-2, 4, 10), tertiaryValue: alt ? 0 : 1 };
    case 'segundoGrau': { const q = alt ? quadraticRoots(1, -2, 5) : quadraticRoots(1, -5, 6); return { primaryCoord: u, secondaryValue: q.delta, tertiaryValue: alt ? q.im : q.roots[1] }; }
    case 'tecnicasAlgebricas': return { primaryCoord: u, secondaryValue: (3 + 2) ** 2, tertiaryValue: alt ? -2 : (5 + 2) * (5 - 2) };
    case 'modelagemLinear': return { primaryCoord: u, secondaryValue: solveLinear(2, 1, 47), tertiaryValue: alt ? 100 * 0.8 * 1.2 : 100 * 1.2 * 0.8 };
    default: return { primaryCoord: u, secondaryValue: revenue(bestInteger(revenue, vertexX(-120, 700))), tertiaryValue: alt ? 4 : ballHeight(2) };
  }
}

type Scene = PlaneScene;
/** Rótulo com dy na convenção da tela (positivo desce), como em `mathAreaModels.ts`. */
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
const num = (v: number, casas = 2) => br(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : casas);
const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Placa retangular com contorno: é a peça de todas as montagens de área e das barras de modelagem. */
function tile(s: Scene, pl: MathPlane, r: P2[], color: string, z = 1, alpha = 0.5, edge?: string) {
  plate(s, pl, r, color, z, alpha, 3);
  if (edge) r.forEach((q, i) => seg(s, pl, q, r[(i + 1) % 4], edge, z + 2, 1.4));
}
const moveRect = (r: P2[], d: P2): P2[] => r.map(q => [q[0] + d[0], q[1] + d[1]] as P2);

/**
 * Gráfico de f em [x0, x1], cortado onde sai da janela vertical: perto de
 * assíntota a curva vira vários trechos, em vez de uma linha que atravessa a
 * lousa de cima a baixo ligando os dois lados.
 */
export function graph(s: Scene, pl: MathPlane, f: (x: number) => number, x0: number, x1: number, yr: P2, color: string, opts: { width?: number; dashed?: boolean; z?: number; n?: number } = {}) {
  const n = opts.n ?? 160, z = opts.z ?? 3;
  let run: Vec3[] = [];
  const flush = () => { if (run.length > 1) pushCurve(s.items, s.ctx, s.camera, run, color, { width: opts.width ?? 2.6, dashed: opts.dashed }); run = []; };
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n, y = f(x);
    if (!Number.isFinite(y) || y < yr[0] || y > yr[1]) { flush(); continue; }
    run.push(P(pl, [x, y], z));
  }
  flush();
}
export function hollow(s: Scene, pl: MathPlane, q: P2, color: string, r = 0.2, z = 5) {
  const pts = Array.from({ length: 25 }, (_, i) => P(pl, [q[0] + r * Math.cos((i / 24) * 2 * Math.PI), q[1] + r * Math.sin((i / 24) * 2 * Math.PI)], z));
  pushCurve(s.items, s.ctx, s.camera, pts, color, { width: 2.4 });
}

// ───────────────────────── Igualdades ─────────────────────────

interface Load { kind: 'x' | 'u' | 'y' | 'ny'; alpha?: number; lift?: number }

/**
 * Balança de dois pratos: travessão que gira em torno do pino, pratos que
 * descem pendurados e ficam sempre na horizontal. Cada carga é uma peça com
 * corpo; as que saem sobem da lousa (lift) em vez de sumirem.
 */
function balance(s: Scene, pl: MathPlane, tilt: number, left: Load[], right: Load[], labels?: [string, string]) {
  const { p } = s;
  const piv: P2 = [0, 5.2], L = 4.6;
  plate(s, pl, [[-1.1, 0], [1.1, 0], [0.15, piv[1]], [-0.15, piv[1]]], p.boardEdge, 0, 0.55, 4);
  seg(s, pl, [-2.4, 0], [2.4, 0], p.boardEdge, 2, 3);
  const c = Math.cos(tilt * DEG), sn = Math.sin(tilt * DEG);
  const ends: P2[] = [[piv[0] - L * c, piv[1] - L * sn], [piv[0] + L * c, piv[1] + L * sn]];
  seg(s, pl, ends[0], ends[1], p.accent, 4, 3.4);
  dot(s, pl, piv, p.point, 6, 3.2);
  ends.forEach((e, side) => {
    const pan: P2 = [e[0], e[1] - 2.2];
    seg(s, pl, e, [pan[0] - 1.6, pan[1]], p.boardEdge, 3, 1.2);
    seg(s, pl, e, [pan[0] + 1.6, pan[1]], p.boardEdge, 3, 1.2);
    plate(s, pl, rect(pan[0] - 2.1, pan[1] - 0.22, pan[0] + 2.1, pan[1]), p.curve2, 2, 0.6, 4);
    const loads = side === 0 ? left : right;
    let x = pan[0] - 2.0, y = pan[1];
    for (const ld of loads) {
      const w = ld.kind === 'u' ? 0.62 : 0.95, h = ld.kind === 'u' ? 0.62 : 1.4;
      if (x + w > pan[0] + 2.05) { x = pan[0] - 2.0; y += 0.68; }
      const col = ld.kind === 'x' ? p.plate : ld.kind === 'u' ? p.plate2 : ld.kind === 'y' ? p.ok : p.alert;
      const lift = ld.lift ?? 0;
      tile(s, pl, rect(x, y + lift * 0.4, x + w - 0.06, y + h + lift * 0.4), col, 3 + lift * 6, (ld.alpha ?? 1) * 0.62);
      if (ld.kind !== 'u' && (ld.alpha ?? 1) > 0.4) lab(s, pl, ld.kind === 'x' ? 'x' : ld.kind === 'y' ? 'y' : '−y', [x + w / 2, y + h / 2 + lift * 0.4], p.guide, 0, 0, 11.5);
      x += w;
    }
    if (labels) lab(s, pl, labels[side], [pan[0], pan[1] - 0.25], p.guide, 0, 16, 12.5);
  });
  return ends;
}

function paintIgualdades(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  if (phase === 0 || phase === 1) {
    const pl = sheet(s, [-7.4, 7.4], [-1.4, 9.6]);
    const k1 = still ? 1 : smooth(u * 2.4), k2 = still ? 1 : smooth(u * 2.4 - 1.25);
    const units = (n: number, out: number, lift: number): Load[] => Array.from({ length: n }, (_, i) => (i >= n - out ? { kind: 'u', lift, alpha: 1 - 0.85 * clamp01(lift) } : { kind: 'u' }));
    if (phase === 0) {
      // Primeiro saem 3 unidades dos dois pratos; depois cada prato se divide ao meio (metade esmaecida).
      const half = k2;
      const left: Load[] = [{ kind: 'x' }, { kind: 'x', alpha: 1 - 0.75 * half }, ...units(3, 3, k1)];
      const right: Load[] = [...Array.from({ length: 8 }, (_, i) => ({ kind: 'u', alpha: i >= 4 ? 1 - 0.75 * half : 1 }) as Load), ...units(3, 3, k1)];
      const eq = k2 > 0.97 ? ['x', '4'] : k1 > 0.97 ? ['2x', '8'] : ['2x + 3', '11'];
      balance(s, pl, 0, left, right, eq as [string, string]);
      lab(s, pl, `${eq[0]} = ${eq[1]}`, [0, 9], p.ok, 0, 0, 13);
      s.reserve([P(pl, [-6.6, 0]), P(pl, [6.6, 8.4])]);
      return P(pl, [0, 5.2], 6);
    }
    // Um lado só: o prato da esquerda perde 3 e sobe; quando o da direita perde 3 também, volta a nivelar.
    const tilt = still ? 0 : -9 * (k1 - k2);
    const left: Load[] = [{ kind: 'x' }, { kind: 'x' }, ...units(3, 3, k1)];
    const right: Load[] = [...Array.from({ length: 8 }, () => ({ kind: 'u' }) as Load), ...units(3, 3, k2)];
    balance(s, pl, tilt, left, right, [k1 > 0.97 ? '2x' : '2x + 3', k2 > 0.97 ? '8' : '11']);
    lab(s, pl, k2 > 0.97 ? '−3 nos dois: 2x = 8' : k1 > 0.5 ? '2x = 11? desequilibrou' : '2x + 3 = 11', [0, 9], k1 > 0.5 && k2 < 0.97 ? p.alert : p.ok, 0, 0, 13);
    s.reserve([P(pl, [-6.6, 0]), P(pl, [6.6, 8.4])]);
    return P(pl, [-4.6, 5.2 + 4.6 * Math.sin(-tilt * DEG)], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-3.6, 8.6], [-4.4, 10.2], true);
    const k = still ? 1 : smooth(u * 1.3);
    const yr: P2 = [-4.4, 10.2];
    graph(s, pl, x => x + 3, -3.5, 7.2, yr, p.guide, { dashed: true, width: 1.8 });
    graph(s, pl, x => (x - 3) ** 2, -0.2, 6.2, yr, p.curve3, { dashed: true, width: 1.8 });
    const xEnd = -3 + 11.4 * k;
    if (k > 0.02) graph(s, pl, x => Math.sqrt(x + 3), -3, Math.min(8.4, xEnd), yr, p.curve, { width: 3 });
    if (k > 0.02) graph(s, pl, x => x - 3, -1.4, Math.min(8.4, xEnd + 1.6), yr, p.sen, { width: 3 });
    for (const x of sqrtCandidates()) {
      const ok = satisfiesSqrtEquation(x);
      dot(s, pl, [x, x + 3], ok ? p.ok : p.alert, 6, 3.6);
      if (!ok && k > 0.6) {
        dot(s, pl, [x, Math.sqrt(x + 3)], p.curve, 6, 3);
        dot(s, pl, [x, x - 3], p.sen, 6, 3);
        dash(s, pl, [x, Math.sqrt(x + 3)], [x, x - 3], p.alert, 5);
        lab(s, pl, '2 ≠ −2: espúria', [x, -2.2], p.alert, 0, 14, 12);
      }
      if (ok) lab(s, pl, 'x = 6: 3 = 3', [x, 3], p.ok, 46, 12, 12);
    }
    lab(s, pl, 'y = √(x + 3)', [-2.6, 1.6], p.curve, 20, -12, 12);
    lab(s, pl, 'y = x − 3', [7.6, 4.6], p.sen, 0, -14, 12);
    lab(s, pl, 'ao quadrado: 1 e 6', [5.6, -3.4], p.curve3, 0, 0, 12);
    s.reserve([P(pl, [-3, -4]), P(pl, [8, 10])]);
    return P(pl, [6, 3], 6);
  }
  if (phase === 3) {
    const pl = sheet(s, [-3.4, 6.4], [-1.6, 8.6], true);
    const yr: P2 = [-1.6, 8.6];
    graph(s, pl, x => x + 2, -3.4, 1.86, yr, p.curve, { width: 3 });
    graph(s, pl, x => x + 2, 2.14, 6.2, yr, p.curve, { width: 3 });
    graph(s, pl, () => 4, -3.2, 6.2, yr, p.sen, { width: 2.2 });
    hollow(s, pl, [2, 4], p.alert, 0.22);
    const x = still ? 1.2 : -3 + 5 * smooth(((s.t * 0.35) % 1) * 1.2);
    if (x < 1.9) dot(s, pl, [x, x + 2], p.point, 6, 3.4);
    lab(s, pl, 'furo em (2, 4)', [2, 4], p.alert, 52, 14, 12);
    lab(s, pl, 'y = (x² − 4)/(x − 2)', [-1.2, 6.8], p.curve, 0, 0, 12);
    lab(s, pl, 'y = 4', [5.6, 4], p.sen, 0, -12, 12);
    lab(s, pl, 'S = ∅', [4.8, 7.6], p.ok, 0, 0, 13.5);
    s.reserve([P(pl, [-3, -1]), P(pl, [6, 8])]);
    return P(pl, [2, 4], 6);
  }
  if (!alt) {
    const pl = sheet(s, [-1.2, 11.4], [-1.4, 11.4], true);
    const yr: P2 = [-1.4, 11.4];
    graph(s, pl, x => 10 - x, -0.4, 11, yr, p.curve, { width: 3 });
    graph(s, pl, x => x - 2, 0.6, 11, yr, p.sen, { width: 3 });
    const k = still ? 1 : smooth(u * 1.25);
    const x = 6 * k;
    dot(s, pl, [x, 10 - x], k > 0.97 ? p.ok : p.point, 7, 4);
    if (k > 0.97) {
      dash(s, pl, [6, 0], [6, 4], p.ok, 4);
      dash(s, pl, [0, 4], [6, 4], p.ok, 4);
      lab(s, pl, '(6, 4)', [6, 4], p.ok, 30, -10, 13);
    } else lab(s, pl, `y = 10 − ${num(x)} = ${num(10 - x)}`, [x, 10 - x], p.point, 64, -12, 11.5);
    lab(s, pl, 'x + y = 10', [1.2, 8.8], p.curve, 34, 0, 12);
    lab(s, pl, 'x − y = 2', [10, 8], p.sen, -10, 14, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [10, 10])]);
    return P(pl, [x, 10 - x], 7);
  }
  // Adição: as duas balanças viram uma; y e −y saem juntos do prato da esquerda.
  const pl = sheet(s, [-7.4, 7.4], [-1.4, 9.6]);
  const k = still ? 1 : smooth(u * 1.4);
  const left: Load[] = [{ kind: 'x' }, { kind: 'y', lift: k, alpha: 1 - 0.85 * k }, { kind: 'x' }, { kind: 'ny', lift: k, alpha: 1 - 0.85 * k }];
  const right: Load[] = Array.from({ length: 12 }, () => ({ kind: 'u' }) as Load);
  balance(s, pl, 0, left, right, [k > 0.97 ? '2x' : '(x + y) + (x − y)', '10 + 2']);
  lab(s, pl, k > 0.97 ? '2x = 12, x = 6' : 'y e −y se anulam', [0, 9], p.ok, 0, 0, 13);
  s.reserve([P(pl, [-6.6, 0]), P(pl, [6.6, 8.4])]);
  return P(pl, [0, 5.2], 6);
}

// ───────────────────────── Desigualdades ─────────────────────────

/** Reta real com marcas inteiras; `phi` gira a reta em torno do zero, saindo da lousa. */
export function numberLine(s: Scene, pl: MathPlane, x0: number, x1: number, y: number, phi = 0, every = 1) {
  const { p } = s;
  const c = Math.cos(phi * DEG), sn = Math.sin(phi * DEG);
  const W = (x: number, dy = 0, z = 3): Vec3 => { const w = at(pl, x * c, y + dy, z); return [w[0], w[1], z + x * sn * pl.s]; };
  pushCurve(s.items, s.ctx, s.camera, [W(x0), W(x1)], p.axis, { width: 2.2 });
  for (let x = Math.ceil(x0); x <= x1; x += every) {
    pushCurve(s.items, s.ctx, s.camera, [W(x, -0.18), W(x, 0.18)], x === 0 ? p.point : p.axis, { width: x === 0 ? 2.4 : 1.4 });
  }
  return W;
}
export function signRow(s: Scene, pl: MathPlane, y: number, name: string, cuts: number[], signs: number[], x0: number, x1: number) {
  const { p } = s;
  const edges = [x0, ...cuts, x1];
  for (let i = 0; i < signs.length; i++) {
    seg(s, pl, [edges[i] + 0.06, y], [edges[i + 1] - 0.06, y], signs[i] > 0 ? p.ok : p.alert, 4, 3.4);
    lab(s, pl, signs[i] > 0 ? '+' : '−', [(edges[i] + edges[i + 1]) / 2, y], signs[i] > 0 ? p.ok : p.alert, 0, -10, 13);
  }
  lab(s, pl, name, [x0, y], p.guide, -34, 0, 11.5);
}

function paintDesigualdades(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-1.4, 10.4], [-2.4, 3.4]);
    numberLine(s, pl, -1, 10, 0);
    for (const x of [0, 2, 5, 8]) lab(s, pl, `${x}`, [x, 0], p.guide, 0, 16, 11.5);
    const k = still ? 1 : smooth(u * 1.3);
    const a = 2 + 3 * k, b = 5 + 3 * k;
    dot(s, pl, [2, 0], p.boardEdge, 4, 2.6);
    dot(s, pl, [5, 0], p.boardEdge, 4, 2.6);
    dot(s, pl, [a, 0], p.sen, 6, 4);
    dot(s, pl, [b, 0], p.cos, 6, 4);
    dash(s, pl, [2, 0.9], [a, 0.9], p.sen, 4);
    dash(s, pl, [5, 1.5], [b, 1.5], p.cos, 4);
    lab(s, pl, `${num(a, 1)} < ${num(b, 1)}`, [(a + b) / 2, 0], p.ok, 0, -28, 13.5);
    lab(s, pl, '+3', [3.5, 0.9], p.sen, 0, -10, 11.5);
    lab(s, pl, '+3', [6.5, 1.5], p.cos, 0, -10, 11.5);
    s.reserve([P(pl, [-1, -1]), P(pl, [10, 2.6])]);
    return P(pl, [b, 0], 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-6.8, 6.8], [-2.6, 3.4]);
    const k = still ? 1 : smooth(u * 1.25);
    const phi = 180 * k;
    numberLine(s, pl, -6.4, 6.4, 0);
    const W = numberLine(s, pl, -6.4, 6.4, 0.9, phi);
    for (const x of [-5, -2, 0, 2, 5]) lab(s, pl, `${x}`, [x, 0], p.guide, 0, 16, 11.5);
    const A = W(2, 0, 4), B = W(5, 0, 4);
    pushDot(s.items, s.ctx, s.camera, A, p.sen, 4, true);
    pushDot(s.items, s.ctx, s.camera, B, p.cos, 4, true);
    if (k > 0.97) {
      lab(s, pl, '−2 > −5', [-3.5, 0.9], p.ok, 0, -26, 13.5);
      dot(s, pl, [-2, 0], p.sen, 5, 3);
      dot(s, pl, [-5, 0], p.cos, 5, 3);
    } else lab(s, pl, `giro ${num(phi, 0)}°`, [0, 2.6], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-6, -1]), P(pl, [6, 2.8])]);
    return [A[0], A[1], A[2]];
  }
  if (phase === 2) {
    const pl = sheet(s, [-8.6, 3.6], [-2.4, 4.2]);
    numberLine(s, pl, -8.2, 3.2, 0);
    for (const x of [-6, -3, 0, 2]) lab(s, pl, `${x}`, [x, 0], p.guide, 0, 16, 11.5);
    const k = still ? 1 : smooth(u * 1.3);
    const steps = ['−2x + 4 > 10', '−2x > 6', 'x < −3'];
    const st = Math.min(2, Math.floor(k * 3 * 0.999));
    steps.forEach((e, i) => { if (i <= st) lab(s, pl, e, [-2.6 + i * 0, 3.6 - i * 0.9], i === 2 ? p.ok : p.guide, 0, 0, i === st ? 13.5 : 12); });
    if (st === 2) {
      const len = 5 * smooth((k - 0.66) * 3);
      seg(s, pl, [-3.2, 0.1], [-3 - len, 0.1], p.ok, 5, 3.6);
      hollow(s, pl, [-3, 0.1], p.ok, 0.2, 6);
    }
    s.reserve([P(pl, [-8, -1]), P(pl, [3, 4])]);
    return P(pl, [-3, 0], 6);
  }
  if (phase === 3) {
    const pl = sheet(s, [-7.4, 7.4], [-1.6, 4.8]);
    const X0 = -6, X1 = 7;
    signRow(s, pl, 3.6, 'x − 3', [3], [-1, 1], X0, X1);
    signRow(s, pl, 2.6, 'x + 2', [-2], [-1, 1], X0, X1);
    signRow(s, pl, 1.6, 'produto', [-2, 3], [1, -1, 1], X0, X1);
    numberLine(s, pl, X0, X1, 0);
    lab(s, pl, '−2', [-2, 0], p.guide, 0, 16, 11.5);
    lab(s, pl, '3', [3, 0], p.guide, 0, 16, 11.5);
    seg(s, pl, [X0, 0.1], [-2.2, 0.1], p.ok, 5, 3.6);
    seg(s, pl, [3.2, 0.1], [X1, 0.1], p.ok, 5, 3.6);
    hollow(s, pl, [-2, 0.1], p.ok, 0.2, 6);
    hollow(s, pl, [3, 0.1], p.ok, 0.2, 6);
    const x = still ? 5 : -5.6 + 12.2 * ((t * 0.12) % 1);
    dash(s, pl, [x, 0], [x, 4], p.point, 6);
    const v = (x - 3) * (x + 2);
    dot(s, pl, [x, 0], v > 0 ? p.ok : p.alert, 7, 3.6);
    lab(s, pl, `x = ${num(x, 1)}: ${v > 0 ? 'positivo' : 'negativo'}`, [x, 4.2], v > 0 ? p.ok : p.alert, 0, -4, 11.5);
    s.reserve([P(pl, [-6, -1]), P(pl, [7, 4.2])]);
    return P(pl, [x, 0], 7);
  }
  if (!alt) {
    const pl = sheet(s, [-7.4, 7.4], [-1.6, 4.8]);
    const X0 = -6, X1 = 7;
    signRow(s, pl, 3.6, 'x − 1', [1], [-1, 1], X0, X1);
    signRow(s, pl, 2.6, 'x² − 4', [-2, 2], [1, -1, 1], X0, X1);
    signRow(s, pl, 1.6, 'quociente', [-2, 1, 2], [-1, 1, -1, 1], X0, X1);
    numberLine(s, pl, X0, X1, 0);
    for (const x of [-2, 1, 2]) lab(s, pl, `${x}`, [x, 0], p.guide, 0, 16, 11.5);
    const k = still ? 1 : smooth(u * 1.3);
    seg(s, pl, [-2.2 - 3.8 * k, 0.1], [-2.2, 0.1], p.ok, 5, 3.6);
    seg(s, pl, [1, 0.1], [1 + 0.8 * k, 0.1], p.ok, 5, 3.6);
    hollow(s, pl, [-2, 0.1], p.alert, 0.2, 6);
    hollow(s, pl, [2, 0.1], p.alert, 0.2, 6);
    dot(s, pl, [1, 0.1], p.ok, 6, 3.8);
    lab(s, pl, 'cheia: entra · vazia: sai', [0.5, -1.2], p.guide, 0, 0, 11.5);
    s.reserve([P(pl, [-6, -1]), P(pl, [7, 4.2])]);
    return P(pl, [1, 0], 6);
  }
  const pl = sheet(s, [-5.6, 5.6], [-4.6, 4.6], true);
  const yr: P2 = [-4.4, 4.4];
  const f = (x: number) => (x - 1) / (x * x - 4);
  dash(s, pl, [-2, -4.4], [-2, 4.4], p.alert, 2);
  dash(s, pl, [2, -4.4], [2, 4.4], p.alert, 2);
  graph(s, pl, f, -5.4, -2.02, yr, p.curve, { width: 3 });
  graph(s, pl, f, -1.98, 1.98, yr, p.curve, { width: 3 });
  graph(s, pl, f, 2.02, 5.4, yr, p.curve, { width: 3 });
  const k = still ? 1 : smooth(u * 1.3);
  seg(s, pl, [-2.1 - 3.2 * k, 0], [-2.1, 0], p.ok, 5, 3.8);
  seg(s, pl, [1, 0], [1 + 0.9 * k, 0], p.ok, 5, 3.8);
  dot(s, pl, [1, 0], p.ok, 6, 3.8);
  lab(s, pl, 'abaixo do eixo', [-3.8, -1.2], p.ok, 0, 0, 11.5);
  lab(s, pl, 'x = −2', [-2, 4.2], p.alert, -24, 0, 11);
  lab(s, pl, 'x = 2', [2, 4.2], p.alert, 20, 0, 11);
  s.reserve([P(pl, [-5, -4]), P(pl, [5, 4])]);
  return P(pl, [1, 0], 6);
}

// ───────────────────────── Equação do 2º grau ─────────────────────────

function paintSegundoGrau(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0 || phase === 1) {
    const pl = sheet(s, [-0.8, 5.8], [-2, 4.4], true);
    const yr: P2 = [-2, 4.4];
    const c = phase === 0 ? 6 : still ? 6.25 : 4.6 + 2.4 * (0.5 + 0.5 * Math.sin(t * 0.9));
    const f = (x: number) => x * x - 5 * x + c;
    const k = phase === 0 && !still ? smooth(u * 1.3) : 1;
    graph(s, pl, f, -0.4, -0.4 + 5.8 * k, yr, p.curve, { width: 3 });
    const q = quadraticRoots(1, -5, c);
    const tangent = Math.abs(q.delta) < 0.12;
    if (k > 0.97 || phase === 1) q.roots.forEach(r => { dot(s, pl, [r, 0], tangent ? p.accent : p.ok, 6, 4); if (phase === 0) lab(s, pl, `x = ${num(r)}`, [r, 0], p.ok, 0, 16, 12); });
    if (phase === 0) lab(s, pl, 'Δ = 25 − 24 = 1', [2.5, 3.8], p.accent, 0, 0, 13);
    else {
      const d = 25 - 4 * c;
      lab(s, pl, `c = ${num(c)}: Δ = ${num(d)}`, [2.5, 3.9], tangent ? p.accent : d > 0 ? p.ok : p.alert, 0, 0, 13);
      lab(s, pl, tangent ? 'raiz dupla' : d > 0 ? 'duas raízes' : 'não toca o eixo', [2.5, 3.1], tangent ? p.accent : d > 0 ? p.ok : p.alert, 0, 0, 12);
      dot(s, pl, [2.5, f(2.5)], p.point, 5, 3);
    }
    s.reserve([P(pl, [0, -1.6]), P(pl, [5, 4])]);
    return P(pl, [2.5, f(2.5)], 5);
  }
  if (phase === 2) {
    const pl = sheet(s, [-0.8, 8.8], [-1.8, 6.4], true);
    const yr: P2 = [-1.8, 6.4];
    graph(s, pl, x => x * x - 5 * x + 6, 0.2, 4.8, yr, p.curve, { width: 2.6 });
    dot(s, pl, [2, 0], p.sen, 6, 3.6);
    dot(s, pl, [3, 0], p.cos, 6, 3.6);
    const k = still ? 1 : smooth(u * 1.3);
    seg(s, pl, [0, -0.7], [2, -0.7], p.sen, 4, 3.4);
    seg(s, pl, [2, -0.7], [2 + 3 * k, -0.7], p.cos, 4, 3.4);
    lab(s, pl, `S = ${num(2 + 3 * k)}`, [1 + 1.5 * k, -0.7], p.accent, 0, 16, 12.5);
    const n = still ? 6 : Math.max(0, Math.ceil(6 * smooth(u * 1.3 - 0.3)));
    for (let i = 0; i < n; i++) {
      const cx = 6 + (i % 2), cy = Math.floor(i / 2);
      tile(s, pl, rect(cx + 0.04, cy + 0.04, cx + 0.96, cy + 0.96), i % 2 ? p.plate2 : p.plate, 2 + (i === n - 1 && !still ? 5 : 0), 0.55);
    }
    lab(s, pl, '2', [7, 0], p.sen, 0, 16, 12);
    lab(s, pl, '3', [8, 1.5], p.cos, 14, 0, 12);
    lab(s, pl, `P = ${n}`, [7, 3], p.accent, 0, -14, 12.5);
    s.reserve([P(pl, [0, -1]), P(pl, [8, 6])]);
    return P(pl, [7, 1.5], 4);
  }
  if (phase === 3) {
    const pl = sheet(s, [-0.8, 7.8], [-3, 5.4], true);
    const yr: P2 = [-3, 5.4];
    const k1 = still ? 1 : smooth(u * 2.2), k2 = still ? 1 : smooth(u * 2.2 - 1.1);
    for (const r of [2, 5]) dot(s, pl, [r, 4.2 * (1 - k1)], p.ok, 6, 4);
    if (k1 > 0.97) {
      graph(s, pl, x => (x - 2) * (x - 5), 0.4, 0.4 + 6.2 * k2, yr, p.curve, { width: 3 });
      lab(s, pl, '2', [2, 0], p.ok, -12, 16, 12);
      lab(s, pl, '5', [5, 0], p.ok, 12, 16, 12);
    }
    if (k2 > 0.97) {
      dash(s, pl, [3.5, 0], [3.5, -2.25], p.accent, 4);
      dot(s, pl, [3.5, -2.25], p.accent, 6, 3.2);
      lab(s, pl, 'x = 3,5', [3.5, -2.25], p.accent, 0, 16, 12);
    }
    lab(s, pl, 'x² − 7x + 10 = 0', [3.5, 4.9], p.accent, 0, 0, 13);
    s.reserve([P(pl, [0, -2.5]), P(pl, [7, 5])]);
    return P(pl, [5, 0], 5);
  }
  const a = 1, b = alt ? -2 : -5, c = alt ? 5 : 6;
  const pl = alt ? sheet(s, [-2.6, 4.6], [-1, 8.6], true) : sheet(s, [-0.8, 5.8], [-1.6, 4.4], true);
  const yr: P2 = alt ? [-1, 8.6] : [-1.6, 4.4];
  const f = (x: number) => a * x * x + b * x + c;
  const xv = vertexX(a, b);
  graph(s, pl, f, alt ? -2.4 : -0.6, alt ? 4.4 : 5.6, yr, p.curve, { width: 3 });
  dash(s, pl, [xv, yr[0]], [xv, yr[1]], p.guide, 2);
  dot(s, pl, [xv, f(xv)], p.accent, 6, 3.6);
  const xs = still ? xv + 1.4 : xv + 2.4 * Math.sin(t * 0.8);
  dot(s, pl, [xs, f(xs)], p.point, 6, 3);
  const q = quadraticRoots(a, b, c);
  if (!alt) {
    q.roots.forEach(r => dot(s, pl, [r, 0], p.ok, 6, 4));
    lab(s, pl, '(2,5; −0,25)', [xv, f(xv)], p.accent, 0, 18, 12);
    lab(s, pl, 'Δ = 1 > 0', [2.5, 3.8], p.ok, 0, 0, 13);
  } else {
    lab(s, pl, '(1, 4)', [xv, f(xv)], p.accent, 26, 10, 12);
    lab(s, pl, `Δ = ${num(q.delta)}: 1 ± 2i`, [1, 1.6], p.alert, 0, 0, 13);
    dash(s, pl, [-2.4, 0], [4.4, 0], p.alert, 3);
  }
  s.reserve([P(pl, [alt ? -2 : 0, alt ? 0 : -1]), P(pl, [alt ? 4 : 5, alt ? 8 : 4])]);
  return P(pl, [xs, f(xs)], 6);
}

// ───────────────────────── Técnicas algébricas ─────────────────────────

/** Peça que voa de `from` até `to` subindo da lousa no meio do caminho. */
function flyTile(s: Scene, pl: MathPlane, r: P2[], from: P2, k: number, color: string, text?: string) {
  const d = lerp2(from, [0, 0], k);
  const lift = 9 * Math.sin(Math.PI * k);
  const rr = moveRect(r, d);
  tile(s, pl, rr, color, 1 + lift, 0.55, s.p.white);
  if (text) lab(s, pl, text, lerp2(rr[0], rr[2], 0.5), s.p.guide, 0, 0, 12);
}

function paintTecnicas(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const stagger = (i: number, n: number) => (still ? 1 : smooth(u * 1.5 - (i / n) * 0.5));
  if (phase === 0) {
    const pl = sheet(s, [-1.4, 12.4], [-1.6, 6.4]);
    const pieces: [P2[], P2, string, string][] = [
      [rect(0, 0, 3, 3), [7.5, 0], p.plate, 'a² = 9'],
      [rect(3, 0, 5, 3), [7.5, 0], p.plate2, 'ab = 6'],
      [rect(0, 3, 3, 5), [8, -3], p.plate2, 'ab = 6'],
      [rect(3, 3, 5, 5), [6.5, -1], p.ok, 'b² = 4'],
    ];
    outlineRect(s, pl, rect(0, 0, 5, 5), p.guide);
    pieces.forEach(([r, from, col, text], i) => flyTile(s, pl, r, from, stagger(i, 4), col, text));
    lab(s, pl, 'a = 3', [1.5, 0], p.sen, 0, 16, 12);
    lab(s, pl, 'b = 2', [4, 0], p.cos, 0, 16, 12);
    lab(s, pl, '(a + b)² = 25', [2.5, 5], p.accent, 0, -16, 13);
    s.reserve([P(pl, [0, 0]), P(pl, [11.5, 5.5])]);
    return P(pl, [4, 1.5], 4);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1.2, 8.4], [-1.6, 6.6]);
    const k1 = still ? 1 : smooth(u * 2.2), k2 = still ? 1 : smooth(u * 2.2 - 1.1);
    tile(s, pl, rect(0, 0, 5, 3), p.plate, 1, 0.55, p.white);
    tile(s, pl, rect(3, 3, 5, 5), p.alert, 1 + 14 * k1, 0.5 * (1 - 0.7 * k1), p.white);
    // A tira 3 × 2 de cima gira 90° e desce para a direita: o L vira o retângulo 7 × 3.
    const top = rect(0, 3, 3, 5);
    const c0: P2 = [1.5, 4], c1: P2 = [6, 1.5];
    const cc = lerp2(c0, c1, k2);
    const turned = top.map(q => { const dx = q[0] - c0[0], dy = q[1] - c0[1], a = -90 * k2 * DEG; return [cc[0] + dx * Math.cos(a) - dy * Math.sin(a), cc[1] + dx * Math.sin(a) + dy * Math.cos(a)] as P2; });
    plate(s, pl, turned, p.plate2, 1 + 9 * Math.sin(Math.PI * k2), 0.55, 3);
    lab(s, pl, 'b² sai', [4, 4], p.alert, 0, -16 * k1 - 4, 12);
    lab(s, pl, k2 > 0.97 ? '(a + b)(a − b) = 7 × 3' : 'a² − b² = 21', [3.5, 6.2], p.ok, 0, 0, 13);
    lab(s, pl, k2 > 0.97 ? '7' : '5', [k2 > 0.97 ? 3.5 : 2.5, 0], p.sen, 0, 16, 12);
    lab(s, pl, '3', [0, 1.5], p.cos, -12, 0, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [7, 5.5])]);
    return P(pl, cc, 4);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.2, 6.6], [-1.6, 6.8]);
    const k1 = still ? 1 : smooth(u * 2.2), k2 = still ? 1 : smooth(u * 2.2 - 1.1);
    outlineRect(s, pl, rect(0, 0, 5, 5), p.guide);
    tile(s, pl, rect(0, 0, 3, 3), p.plate, 1, 0.6, p.white);
    // As duas tiras 5 × 2 sobem inteiras e se sobrepõem no canto 2 × 2, que saiu duas vezes.
    // O +4 devolve só a cópia a mais: ela some da tira de cima e o canto continua fora da lousa.
    // Antes o canto voltava para a lousa, e a figura final tinha área 13 com a legenda dizendo 9.
    const h = 1 + 12 * k1;
    tile(s, pl, rect(3, 0, 5, 5), p.alert, h, 0.45, p.white);
    tile(s, pl, rect(0, 3, 3, 5), p.alert, h + 3, 0.45, p.white);
    if (k2 < 0.99) tile(s, pl, rect(3, 3, 5, 5), k2 > 0.5 ? p.ok : p.alert, h + 3 + 6 * k2, 0.5 * (1 - k2), p.white);
    lab(s, pl, '−2 · 5 · 2 = −20', [5, 1.5], p.alert, 56, 0, 12);
    lab(s, pl, k2 > 0.5 ? '+4: cópia a mais volta' : 'canto sai 2×', [4, 4], k2 > 0.5 ? p.ok : p.alert, 0, -26, 12);
    lab(s, pl, '9 = 3²', [1.5, 1.5], p.guide, 0, 0, 13);
    lab(s, pl, '25 − 20 + 4 = 9', [2.5, 6.4], p.ok, 0, 0, 13);
    s.reserve([P(pl, [0, 0]), P(pl, [5, 5.6])]);
    return P(pl, [4, 4], 4);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.6, 12.6], [-1.6, 7]);
    const x = 4;
    const parts: [P2[], P2, string, string?][] = [[rect(0, 0, x, x), [7.6, 1], p.plate, 'x²']];
    for (let i = 0; i < 3; i++) parts.push([rect(x + i, 0, x + i + 1, x), [6.2 - i * 0.3, 1.8], p.plate2, 'x']);
    for (let i = 0; i < 2; i++) parts.push([rect(0, x + i, x, x + i + 1), [8.2, -2.4 + i * 0.4], p.plate2, 'x']);
    for (let i = 0; i < 6; i++) { const cx = x + (i % 3), cy = x + Math.floor(i / 3); parts.push([rect(cx, cy, cx + 1, cy + 1), [5.4, -2 - (i % 2) * 0.4], p.ok]); }
    outlineRect(s, pl, rect(0, 0, x + 3, x + 2), p.guide);
    parts.forEach(([r, from, col, text], i) => flyTile(s, pl, r, from, stagger(i, parts.length), col, text));
    lab(s, pl, 'x + 3', [3.5, 0], p.sen, 0, 16, 12.5);
    lab(s, pl, 'x + 2', [0, 3], p.cos, -26, 0, 12.5);
    lab(s, pl, 'x² + 5x + 6 = (x + 2)(x + 3)', [5, 6.6], p.accent, 26, 0, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [11, 6])]);
    return P(pl, [5.5, 5], 4);
  }
  if (!alt) {
    const pl = sheet(s, [-1.4, 15.6], [-1.8, 7.2]);
    const k = still ? 1 : smooth(u * 1.3);
    tile(s, pl, rect(0, 0, 6, 2), p.plate, 1, 0.5, p.white);
    tile(s, pl, rect(8.6, 0, 14.6, 6), p.plate2, 1, 0.42, p.white);
    // O lado comum x + 2 (base dos dois) acende e sobe junto: é o fator que se cancela.
    seg(s, pl, [0, -0.05], [6, -0.05], p.accent, 3 + 14 * k, 4);
    seg(s, pl, [8.6, -0.05], [14.6, -0.05], p.accent, 3 + 14 * k, 4);
    lab(s, pl, 'x + 2', [3, 0], p.accent, 0, 16 + 22 * k, 12);
    lab(s, pl, 'x + 2', [11.6, 0], p.accent, 0, 16 + 22 * k, 12);
    lab(s, pl, 'x − 2', [0, 1], p.sen, -24, 0, 12);
    lab(s, pl, 'x + 2', [8.6, 3], p.cos, -24, 0, 12);
    lab(s, pl, '÷', [7.3, 2], p.guide, 0, 0, 16);
    lab(s, pl, k > 0.97 ? '= (x − 2)/(x + 2)' : '(x + 2)(x − 2) / (x + 2)²', [7.3, 6.6], p.ok, 0, 0, 13);
    s.reserve([P(pl, [0, 0]), P(pl, [14.6, 6])]);
    return P(pl, [3, 0], 3 + 14 * k);
  }
  const pl = sheet(s, [-7.6, 5.6], [-5.4, 6.6], true);
  const yr: P2 = [-5.2, 6.4];
  const f = (x: number) => (x - 2) / (x + 2);
  dash(s, pl, [-2, yr[0]], [-2, yr[1]], p.alert, 2);
  dash(s, pl, [-7.4, 1], [5.4, 1], p.guide, 2);
  graph(s, pl, f, -7.4, -2.05, yr, p.curve, { width: 3 });
  graph(s, pl, f, -1.95, 5.4, yr, p.curve, { width: 3 });
  const xs = still ? 3 : 0.5 + 4.5 * (0.5 + 0.5 * Math.sin(s.t * 0.8));
  dot(s, pl, [xs, f(xs)], p.point, 6, 3);
  lab(s, pl, 'x = −2 proibido', [-2, 5.8], p.alert, 0, 0, 12);
  lab(s, pl, 'y = (x − 2)/(x + 2)', [-4.8, -3.4], p.curve, 0, 0, 12);
  s.reserve([P(pl, [-7, -5]), P(pl, [5, 6])]);
  return P(pl, [xs, f(xs)], 6);
}
function outlineRect(s: Scene, pl: MathPlane, r: P2[], color: string) {
  r.forEach((q, i) => dash(s, pl, q, r[(i + 1) % 4], color, 1));
}

// ───────────────────────── Modelagem I ─────────────────────────

function paintModelagemLinear(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-1.4, 19.6], [-1.2, 5.8]);
    const k = still ? 1 : smooth(u * 1.3);
    const x = 4;
    const top: [number, string, string][] = [[x, 'x', p.plate], [x, 'x', p.plate], [3, '3', p.plate2]];
    const bot: [number, string, string][] = [[x + 3, 'x + 3', p.plate], [x + 3, 'x + 3', p.plate]];
    let cx = 0;
    top.forEach(([w, t, c], i) => { const g = clamp01(k * 3 - i); if (g > 0) { tile(s, pl, rect(cx, 3, cx + w * g - 0.06, 4.2), c, 2, 0.55, p.white); lab(s, pl, t, [cx + (w * g) / 2, 3.6], p.guide, 0, 0, 12); } cx += w; });
    cx = 0;
    bot.forEach(([w, t, c], i) => { const g = clamp01(k * 3 - i); if (g > 0) { tile(s, pl, rect(cx, 0.6, cx + w * g - 0.06, 1.8), c, 2, 0.55, p.white); lab(s, pl, t, [cx + (w * g) / 2, 1.2], p.guide, 0, 0, 12); } cx += w; });
    lab(s, pl, '2x + 3 = 11', [15.6, 3.6], p.ok, 0, 0, 12.5);
    lab(s, pl, '2(x + 3) = 14', [16.8, 1.2], p.alert, 0, 0, 12.5);
    lab(s, pl, 'com x = 4', [7, 5.2], p.guide, 0, 0, 12);
    s.reserve([P(pl, [0, 0.6]), P(pl, [18.6, 4.2])]);
    return P(pl, [9.5, 3.6], 3);
  }
  if (phase === 1 || phase === 2) {
    const pl = sheet(s, [-1.4, 13.6], [-1.8, 5.6]);
    const gap = phase === 1 ? 1 : 2, total = phase === 1 ? 47 : 46;
    const xv = (total - gap) / 2, sc = 0.25;
    const k1 = still ? 1 : smooth(u * 2.2), k2 = still ? 1 : smooth(u * 2.2 - 1.1);
    tile(s, pl, rect(0, 3.4, (total - gap * k1) * sc, 4.4), p.curve2, 1, 0.4, p.white);
    lab(s, pl, `${num(total - gap * k1, 0)}`, [((total - gap * k1) * sc) / 2, 3.9], p.guide, 0, 0, 12.5);
    tile(s, pl, rect(0, 1.6, xv * sc - 0.05, 2.6), p.plate, 1, 0.55, p.white);
    tile(s, pl, rect(xv * sc, 1.6, 2 * xv * sc - 0.05, 2.6), k2 > 0.5 ? p.plate : p.plate, 1, k2 > 0.5 ? 0.3 : 0.55, p.white);
    tile(s, pl, rect(2 * xv * sc, 1.6, (2 * xv + gap) * sc, 2.6), p.alert, 1 + 14 * k1, 0.6 * (1 - 0.7 * k1));
    lab(s, pl, 'x', [(xv * sc) / 2, 2.1], p.guide, 0, 0, 12);
    lab(s, pl, 'x', [1.5 * xv * sc, 2.1], p.guide, 0, 0, 12);
    lab(s, pl, `${gap}`, [(2 * xv + gap / 2) * sc, 2.1], p.alert, 0, -16 * k1, 12);
    if (k2 > 0.5) lab(s, pl, `x = ${num(xv, 0)}`, [(xv * sc) / 2, 1.6], p.ok, 0, 18, 13);
    lab(s, pl, k2 > 0.97 ? `${num(xv, 0)} e ${num(xv + gap, 0)}` : `x + (x + ${gap}) = ${total}`, [6, 5.2], p.ok, 0, 0, 13);
    s.reserve([P(pl, [0, 1.6]), P(pl, [12, 4.4])]);
    return P(pl, [(xv * sc) / 2, 2.1], 3);
  }
  if (phase === 3) {
    const pl = sheet(s, [13.2, 19.8], [-1.8, 4.2]);
    numberLine(s, pl, 13.4, 19.6, 0);
    for (let n = 14; n <= 19; n++) lab(s, pl, `${n}`, [n, 0], p.guide, 0, 16, 11.5);
    const k = still ? 1 : smooth(u * 1.3);
    const x = 50 / 3;
    dot(s, pl, [x, 3.4 * (1 - k)], k > 0.97 ? p.alert : p.point, 6, 4.2);
    if (k > 0.97) {
      lab(s, pl, '16,67 pessoas?', [x, 0], p.alert, 0, -24, 12.5);
      dot(s, pl, [16, 0], p.ok, 5, 2.6);
      dot(s, pl, [17, 0], p.ok, 5, 2.6);
    }
    lab(s, pl, '3x = 50', [16.5, 3.6], p.accent, 0, 0, 13);
    s.reserve([P(pl, [14, 0]), P(pl, [19, 3.6])]);
    return P(pl, [x, 3.4 * (1 - k)], 6);
  }
  const pl = sheet(s, [-1.4, 9.6], [-1.6, 6.6]);
  const sc = 0.04;
  const vals = alt ? [100, 80, 96] : [100, 120, 96];
  const tags = alt ? ['', '× 0,8', '× 1,2'] : ['', '× 1,2', '× 0,8'];
  dash(s, pl, [-0.6, 100 * sc], [9, 100 * sc], p.guide, 2);
  vals.forEach((v, i) => {
    const g = still ? 1 : smooth(u * 2 - i * 0.45);
    if (g <= 0) return;
    const x0 = i * 3;
    tile(s, pl, rect(x0, 0, x0 + 1.8, v * sc * g), i === 2 ? p.ok : i === 1 ? p.plate2 : p.plate, 1, 0.55, p.white);
    lab(s, pl, `${num(v * g, 0)}`, [x0 + 0.9, v * sc * g], p.point, 0, -14, 12.5);
    if (tags[i]) lab(s, pl, tags[i], [x0 + 0.9, 0], p.accent, 0, 16, 11.5);
  });
  lab(s, pl, '0,96: −4%', [7.8, 5.6], p.ok, 0, 0, 13);
  s.reserve([P(pl, [0, 0]), P(pl, [8, 5])]);
  return P(pl, [6.9, 96 * sc], 3);
}

// ───────────────────────── Modelagem II ─────────────────────────

function paintModelagemQuadratica(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-7.4, 11.4], [-1.6, 7.2]);
    const x = still ? 10 : 10 + 8 * Math.sin(t * 0.7);
    const sc = 0.3;
    tile(s, pl, rect(-7 + 0.1, 0, -7 + x * sc, (20 - x) * sc), Math.abs(x - 10) < 0.3 ? p.ok : p.plate, 1, 0.55, p.white);
    lab(s, pl, `x = ${num(x, 1)}`, [-7 + (x * sc) / 2, 0], p.sen, 0, 16, 11.5);
    lab(s, pl, `20 − x = ${num(20 - x, 1)}`, [-7, ((20 - x) * sc) / 2], p.cos, -10, 0, 11);
    const gx = (v: number) => v / 2, gy = (a: number) => a / 20;
    seg(s, pl, [0, 0], [10.6, 0], p.axis, 1, 1.6);
    seg(s, pl, [0, 0], [0, 6.2], p.axis, 1, 1.6);
    graph(s, pl, v => gy(2 * v * (20 - 2 * v)), 0, 10, [0, 6.4], p.curve, { width: 3 });
    dot(s, pl, [gx(x), gy(x * (20 - x))], p.point, 6, 4);
    dash(s, pl, [5, 0], [5, 5], p.ok, 2);
    lab(s, pl, `área ${num(x * (20 - x), 1)}`, [gx(x), gy(x * (20 - x))], p.point, 0, -18, 12);
    lab(s, pl, 'máx. 100', [5, 5], p.ok, 40, -6, 12);
    s.reserve([P(pl, [-7, 0]), P(pl, [10.5, 6.2])]);
    return P(pl, [gx(x), gy(x * (20 - x))], 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1.4, 16.6], [-1.6, 7.2]);
    const x = still ? 3 : 3 + 3 * Math.sin(t * 0.7);
    const price = 50 - 4 * x, qty = 200 + 30 * x, R = revenue(x);
    tile(s, pl, rect(0, 0, qty / 50, price / 10), Math.abs(x - 3) < 0.15 ? p.ok : p.plate, 1, 0.55, p.white);
    lab(s, pl, `${num(qty, 0)} un.`, [qty / 100, 0], p.sen, 0, 16, 11.5);
    lab(s, pl, `R$ ${num(price, 1)}`, [0, price / 20], p.cos, -26, 0, 11.5);
    const gx = (v: number) => 9 + v, gy = (r: number) => (r - 9000) / 500;
    seg(s, pl, [9, 0], [15.6, 0], p.axis, 1, 1.6);
    graph(s, pl, v => gy(revenue(v - 9)), 9, 15, [0, 6.4], p.curve, { width: 3 });
    dot(s, pl, [gx(x), gy(R)], p.point, 6, 4);
    lab(s, pl, `R = ${br(Math.round(R), 0)}`, [gx(x), gy(R)], p.point, 0, -18, 12);
    lab(s, pl, 'reduções x', [12, 0], p.guide, 0, 16, 11);
    s.reserve([P(pl, [0, 0]), P(pl, [15.6, 6])]);
    return P(pl, [gx(x), gy(R)], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1, 10.4], [-1.6, 5.8]);
    const gx = (v: number) => v * 1.5, gy = (r: number) => (r - 10000) / 250;
    seg(s, pl, [0, 0], [9.6, 0], p.axis, 1, 1.6);
    graph(s, pl, v => gy(revenue(v / 1.5)), 0, 9, [-0.2, 5.6], p.curve, { width: 3 });
    const xv = vertexX(-120, 700);
    dash(s, pl, [gx(xv), 0], [gx(xv), gy(revenue(xv))], p.accent, 2);
    lab(s, pl, `x ≈ ${num(xv)}`, [gx(xv), 0], p.accent, 0, 16, 12);
    for (const n of [2, 3]) {
      dot(s, pl, [gx(n), gy(revenue(n))], n === bestInteger(revenue, xv) ? p.ok : p.plate2, 6, 4);
      lab(s, pl, br(revenue(n), 0), [gx(n), gy(revenue(n))], n === 3 ? p.ok : p.plate2, n === 3 ? 36 : -36, -8, 12);
      lab(s, pl, `${n}`, [gx(n), 0], p.guide, 0, 16, 11);
    }
    const xs = still ? 4.5 : 4.5 + 4 * Math.sin(t * 0.6);
    dot(s, pl, [gx(xs), gy(revenue(xs))], p.point, 6, 2.8);
    s.reserve([P(pl, [0, 0]), P(pl, [9.4, 5.2])]);
    return P(pl, [gx(3), gy(revenue(3))], 6);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1, 10.4], [-1.6, 6.4]);
    const gx = (v: number) => v * 0.45, gy = (a: number) => a / 40;
    const A = (v: number) => v * (40 - 2 * v);
    plate(s, pl, rect(0, 0, gx(8), 5.6), p.ok, 0, 0.12, 1);
    seg(s, pl, [0, 0], [9.6, 0], p.axis, 1, 1.6);
    graph(s, pl, v => gy(A(v / 0.45)), 0, 9, [0, 6], p.curve, { width: 2, dashed: true });
    graph(s, pl, v => gy(A(v / 0.45)), 0, gx(8), [0, 6], p.curve, { width: 3.2 });
    dash(s, pl, [gx(8), 0], [gx(8), 5.6], p.ok, 2);
    const best = boundedArgmax(vertexX(-2, 40), 0, 8);
    dot(s, pl, [gx(10), gy(A(10))], p.alert, 5, 3.4);
    lab(s, pl, 'vértice fora', [gx(10), gy(A(10))], p.alert, 0, -16, 11.5);
    const xs = still ? best : Math.min(8, 4 + 6 * (0.5 + 0.5 * Math.sin(t * 0.8)));
    dot(s, pl, [gx(xs), gy(A(xs))], xs >= 7.99 ? p.ok : p.point, 6, 4);
    lab(s, pl, `x = ${num(xs, 1)}: ${num(A(xs), 0)} m²`, [gx(xs), gy(A(xs))], xs >= 7.99 ? p.ok : p.point, -54, 8, 12);
    lab(s, pl, 'x ≤ 8', [gx(4), 5.8], p.ok, 0, 0, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [9.4, 5.6])]);
    return P(pl, [gx(xs), gy(A(xs))], 6);
  }
  const pl = sheet(s, [-1, 9.6], [-1.6, 6.6]);
  const gx = (tt: number) => tt * 2, gy = (h: number) => h / 4;
  seg(s, pl, [-0.4, 0], [9, 0], p.boardEdge, 1, 2.4);
  graph(s, pl, v => gy(ballHeight(v / 2)), 0, 8, [0, 6], p.guide, { width: 1.6, dashed: true });
  const tEnd = alt ? 4 : 2;
  const tt = still ? tEnd : tEnd * smooth(((t * 0.3) % 1) * 1.25);
  graph(s, pl, v => gy(ballHeight(v / 2)), 0, gx(tt), [0, 6], p.accent, { width: 3 });
  pushDot(s.items, s.ctx, s.camera, P(pl, [gx(tt), gy(ballHeight(tt))], 8), p.point, 6, true);
  if (!alt) {
    dash(s, pl, [gx(2), 0], [gx(2), 5], p.ok, 2);
    lab(s, pl, '20 m em t = 2 s', [gx(2), 5], p.ok, 0, -14, 12.5);
  } else {
    dot(s, pl, [0, 0], p.ok, 5, 3.2);
    dot(s, pl, [gx(4), 0], p.ok, 5, 3.2);
    lab(s, pl, 't = 0', [0, 0], p.ok, 0, 16, 12);
    lab(s, pl, 't = 4 s', [gx(4), 0], p.ok, 0, 16, 12);
    dash(s, pl, [gx(2), 0], [gx(2), 5], p.guide, 2);
    lab(s, pl, '2 s · 2 s', [gx(2), 0], p.guide, 0, 16, 11.5);
  }
  lab(s, pl, `h = ${num(ballHeight(tt), 1)} m`, [gx(tt), gy(ballHeight(tt))], p.point, 40, -8, 12);
  s.reserve([P(pl, [0, 0]), P(pl, [8.4, 5.4])]);
  return P(pl, [gx(tt), gy(ballHeight(tt))], 8);
}

const PAINTERS: Record<MathEquationKey, (s: Scene) => Vec3> = {
  igualdades: paintIgualdades,
  desigualdades: paintDesigualdades,
  segundoGrau: paintSegundoGrau,
  tecnicasAlgebricas: paintTecnicas,
  modelagemLinear: paintModelagemLinear,
  modelagemQuadratica: paintModelagemQuadratica,
};

export function makeMathEquationPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathEquationKey,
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
