import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { MATH_PALETA, br, pushCurve, pushDot, type MathPlane } from './mathKit';
import type { MathFunctionKey } from './mathFunctionChapters';
import { graph, hollow, numberLine, signRow } from './mathEquationModels';
import {
  P, dash, dot, foldPoints, lab as labWorld, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Cálculos puros e cenas 3D de funções. Cruzamentos, vértices, imagens das
 * compostas e pontos das inversas escritos na cena saem destas funções: o
 * empate dos táxis aparece em 4 km porque `crossing` o calcula, não porque
 * a legenda diz 4.
 */

/** x em que duas afins a1·x + b1 e a2·x + b2 se cruzam. */
export const crossing = (a1: number, b1: number, a2: number, b2: number) => (b2 - b1) / (a1 - a2);
export const taxiA = (x: number) => 6 + 2 * x;
export const taxiB = (x: number) => 4 + 2.5 * x;
export const taxiCost = (x: number) => 5 + 2.5 * x;
/** Domínio de √(x − 2)/(x − 5): a raiz pede x ≥ 2 e a divisão, x ≠ 5. */
export const inDomainIntro = (x: number) => x >= 2 && x !== 5;
export const fenceArea = (x: number) => x * (80 - 2 * x);
/** Expressão do quadro de sinais: (x − 2)²(x + 1)/(x − 5). */
export const signExpr = (x: number) => ((x - 2) ** 2 * (x + 1)) / (x - 5);
/** Quantos pontos a reta horizontal y = c toca em y = x² sobre ℝ. */
export const squareHits = (c: number) => (c > 0 ? 2 : c === 0 ? 1 : 0);
export const afimInverse = (y: number) => (y + 2) / 3;
export const compose = (f: (x: number) => number, g: (x: number) => number) => (x: number) => f(g(x));
export const fC = (x: number) => 2 * x + 3;
export const gC = (x: number) => x * x - 1;
export const fInv = (x: number) => (x - 5) / 3;
export const gRoot = (x: number) => Math.sqrt(x - 4);
export const gRootInv = (x: number) => x * x + 4;
/** −2f(x + 1) − 3 na ordem certa e com a descida aplicada antes da reflexão. */
export const transformRight = (f: (x: number) => number) => (x: number) => -2 * f(x + 1) - 3;
export const transformWrong = (f: (x: number) => number) => (x: number) => -2 * (f(x + 1) - 3);

export function mathFunctionMetricsAt(
  key: MathFunctionKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  const sq = (x: number) => x * x;
  switch (key) {
    case 'fnIntro': return { primaryCoord: u, secondaryValue: 5, tertiaryValue: alt ? 2 : 5 };
    case 'fnAfim': return { primaryCoord: u, secondaryValue: crossing(2, 6, 2.5, 4), tertiaryValue: alt ? taxiA(0) - taxiB(0) : taxiA(4) };
    case 'fnQuadratica': return { primaryCoord: u, secondaryValue: fenceArea(20), tertiaryValue: alt ? 1 : -1 };
    case 'fnSinal': return { primaryCoord: u, secondaryValue: signExpr(2), tertiaryValue: alt ? signExpr(6) : signExpr(0) };
    case 'fnBijetora': return { primaryCoord: u, secondaryValue: afimInverse(7), tertiaryValue: alt ? squareHits(4) : 1 };
    case 'fnComposicao': return { primaryCoord: u, secondaryValue: compose(fC, gC)(2), tertiaryValue: alt ? sq(2) + 1 : Math.sqrt(sq(2) + 1) };
    case 'fnInversa': return { primaryCoord: u, secondaryValue: gRootInv(3), tertiaryValue: alt ? 1 / (3 * 11 + 5) : fInv(11) };
    default: return { primaryCoord: u, secondaryValue: transformRight(sq)(-1), tertiaryValue: alt ? transformWrong(sq)(-1) : transformRight(sq)(-1) };
  }
}

type Scene = PlaneScene;
/** Rótulo com dy na convenção da tela (positivo desce), como nas outras famílias planas. */
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
const num = (v: number, casas = 2) => br(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : casas);
const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cyc = (t: number, speed: number) => (t * speed) % 1;

/**
 * Lousa com o eixo y comprimido por Q: táxi em reais, área em m² e parábolas
 * altas cabem sem virar uma faixa estreita. Sem grade, porque a grade
 * quadrada mentiria a escala; os eixos e as marcas são desenhados à parte.
 */
export function sheetQ(s: Scene, xr: P2, yr: P2, Q: number): MathPlane {
  const pl = sheet(s, xr, [yr[0] / Q, yr[1] / Q]);
  pl.sy = pl.s / Q;
  return pl;
}
export function axes(s: Scene, pl: MathPlane, xr: P2, yr: P2, ticks: { x?: number[]; y?: number[] } = {}) {
  const { p } = s;
  seg(s, pl, [xr[0], 0], [xr[1], 0], p.axis, 1, 1.4);
  seg(s, pl, [0, yr[0]], [0, yr[1]], p.axis, 1, 1.4);
  for (const x of ticks.x ?? []) lab(s, pl, num(x), [x, 0], p.guide, 0, 14, 11);
  for (const y of ticks.y ?? []) lab(s, pl, num(y), [0, y], p.guide, -16, 0, 11);
}
export function arrow(s: Scene, pl: MathPlane, a: P2, b: P2, color: string, z = 4, head = 0.4) {
  seg(s, pl, a, b, color, z, 2);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (const d of [2.6, -2.6]) seg(s, pl, b, [b[0] + head * Math.cos(ang + d), b[1] + head * Math.sin(ang + d)], color, z, 2);
}
function ellipse(s: Scene, pl: MathPlane, c: P2, rx: number, ry: number, color: string) {
  const pts = Array.from({ length: 49 }, (_, i) => P(pl, [c[0] + rx * Math.cos((i / 48) * 2 * Math.PI), c[1] + ry * Math.sin((i / 48) * 2 * Math.PI)], 2));
  pushCurve(s.items, s.ctx, s.camera, pts, color, { width: 2 });
}
/** Amostra a curva dentro da janela e gira os pontos em torno do eixo (Q, a): a reflexão como movimento. */
export function foldGraph(s: Scene, pl: MathPlane, f: (x: number) => number, x0: number, x1: number, yr: P2, Q: P2, a: number, phi: number, color: string, width = 3) {
  const pts: P2[] = [];
  for (let i = 0; i <= 140; i++) {
    const x = x0 + ((x1 - x0) * i) / 140, y = f(x);
    if (Number.isFinite(y) && y >= yr[0] && y <= yr[1]) pts.push([x, y]);
  }
  if (pts.length > 1) pushCurve(s.items, s.ctx, s.camera, foldPoints(pl, pts, Q, a, phi, 4), color, { width });
}
export const foldDot = (s: Scene, pl: MathPlane, q: P2, Q: P2, a: number, phi: number, color: string) => {
  const v = foldPoints(pl, [q], Q, a, phi, 6)[0];
  pushDot(s.items, s.ctx, s.camera, v, color, 4, true);
  return v;
};

/**
 * Diagrama de setas: dois conjuntos e as setas que a regra manda, uma de
 * cada vez. Cada seta nasce do elemento de A e cresce até o de B.
 */
function arrowDiagram(s: Scene, pl: MathPlane, A: number[], B: number[], map: (a: number) => number, k: number, colors: [string, string]) {
  const { p } = s;
  const ya = (i: number, n: number) => 1.8 * ((n - 1) / 2 - i);
  ellipse(s, pl, [-4.2, 0], 1.6, Math.max(2.4, A.length * 0.95), p.boardEdge);
  ellipse(s, pl, [4.2, 0], 1.6, Math.max(2.4, B.length * 0.95), p.boardEdge);
  lab(s, pl, 'A', [-4.2, ya(0, A.length) + 1.9], p.guide, 0, 0, 13);
  lab(s, pl, 'B', [4.2, ya(0, B.length) + 1.9], p.guide, 0, 0, 13);
  const hit = new Set<number>();
  A.forEach((a, i) => {
    const j = B.indexOf(map(a));
    const from: P2 = [-3.6, ya(i, A.length)], to: P2 = [3.6, ya(j, B.length)];
    const g = smooth(k * A.length - i);
    if (g > 0.02) arrow(s, pl, from, [from[0] + (to[0] - from[0]) * g, from[1] + (to[1] - from[1]) * g], colors[0], 4, 0.35);
    if (g > 0.98) hit.add(j);
    dot(s, pl, [-4.2, ya(i, A.length)], colors[0], 5, 3.4);
    lab(s, pl, num(a), [-4.2, ya(i, A.length)], p.guide, -16, 0, 12);
  });
  B.forEach((b, j) => {
    dot(s, pl, [4.2, ya(j, B.length)], hit.has(j) ? colors[1] : p.boardEdge, 5, hit.has(j) ? 3.8 : 3);
    lab(s, pl, num(b), [4.2, ya(j, B.length)], p.guide, 18, 0, 12);
  });
  return { ya, hits: hit.size };
}

/** Máquina de função: caixa com corpo, nome na frente; acende enquanto a peça passa por ela. */
function machine(s: Scene, pl: MathPlane, cx: number, y: number, name: string, color: string, on: boolean, blocked = false) {
  const { p } = s;
  const col = blocked ? p.alert : color;
  plate(s, pl, rect(cx - 2.1, y - 1.1, cx + 2.1, y + 1.1), col, 2, on ? 0.62 : 0.34, 10);
  lab(s, pl, name, [cx, y], p.guide, 0, 0, 12);
}
/**
 * Esteira de máquinas: a peça anda da esquerda para a direita e troca de
 * valor ao sair de cada máquina. `stopAt` trava a peça dentro de uma delas.
 */
function pipeline(s: Scene, pl: MathPlane, y: number, xs: number[], names: string[], colors: string[], values: string[], k: number, stopAt = -1) {
  const { p } = s;
  const x0 = xs[0] - 4, x1 = xs[xs.length - 1] + 4;
  for (let i = 0; i <= xs.length; i++) {
    const a = i === 0 ? x0 : xs[i - 1] + 2.1, b = i === xs.length ? x1 : xs[i] - 2.1;
    arrow(s, pl, [a, y], [b, y], p.boardEdge, 1, 0.3);
  }
  const limit = stopAt >= 0 ? xs[stopAt] : x1;
  const x = Math.min(limit, x0 + (x1 - x0) * k);
  let idx = 0;
  xs.forEach((c, i) => { if (x > c + 0.01) idx = i + 1; });
  xs.forEach((c, i) => machine(s, pl, c, y, names[i], colors[i], Math.abs(x - c) < 2.1, stopAt === i && x >= c - 0.01));
  const inside = xs.some(c => Math.abs(x - c) < 1.9);
  if (!inside) {
    dot(s, pl, [x, y], p.point, 12, 5);
    lab(s, pl, values[idx], [x, y], p.point, 0, -20, 14);
  }
  return { x, idx };
}

// ───────────────────────── Introdução às funções ─────────────────────────

function paintIntro(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-7.4, 7.4], [-4.4, 4.6]);
    const k = still ? 1 : smooth(u * 1.25);
    const { ya } = arrowDiagram(s, pl, [1, 2, 3, 4], [3, 5, 7, 9], a => 2 * a + 1, k, [p.sen, p.ok]);
    lab(s, pl, 'y = 2x + 1', [0, 4.1], p.guide, 0, 0, 13);
    if (k > 0.96) {
      const from: P2 = [-3.6, ya(1, 4)], to: P2 = [3.6, ya(3, 4)];
      const g = still ? 1 : smooth((u - 0.8) * 6);
      if (g > 0.02) {
        dash(s, pl, from, [from[0] + (to[0] - from[0]) * g, from[1] + (to[1] - from[1]) * g], p.alert, 5);
        if (g > 0.9) lab(s, pl, '2 com duas imagens: não é função', [0, -3.9], p.alert, 0, 0, 12);
      }
    }
    s.reserve([P(pl, [-6, -4]), P(pl, [6, 4.2])]);
    return P(pl, [3.6, ya(0, 4)], 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-3.4, 3.4], [-1.6, 5.2], true);
    const yr: P2 = [-1.6, 5.2];
    graph(s, pl, x => x * x, -2, 2, yr, p.curve, { width: 3.2 });
    dot(s, pl, [-2, 4], p.curve, 5, 3);
    dot(s, pl, [2, 4], p.curve, 5, 3);
    const k = still ? 1 : smooth(u * 1.3);
    seg(s, pl, [-2, 0], [-2 + 4 * k, 0], p.sen, 5, 3.2);
    seg(s, pl, [0, 0], [0, 4 * k], p.cos, 5, 3.2);
    const x = still ? 1.5 : -2 + 4 * cyc(t, 0.15);
    dot(s, pl, [x, x * x], p.point, 7, 4);
    dash(s, pl, [x, x * x], [x, 0], p.sen, 6);
    dash(s, pl, [x, x * x], [0, x * x], p.cos, 6);
    lab(s, pl, 'D = [−2, 2]', [0, 0], p.sen, 60, 18, 12.5);
    lab(s, pl, 'Im = [0, 4]', [0, 4], p.cos, 46, -6, 12.5);
    dash(s, pl, [0, -1.4], [0, -0.05], p.alert, 4);
    lab(s, pl, 'y < 0 não é alcançado', [0, -1.2], p.alert, 78, 0, 11);
    s.reserve([P(pl, [-3, -1.4]), P(pl, [3, 4.8])]);
    return P(pl, [x, x * x], 7);
  }
  if (phase === 2) {
    const pl = sheet(s, [-9, 9], [-4.4, 4.6]);
    const C: P2 = [-4.6, 0], V: P2 = [4.6, -3];
    seg(s, pl, [C[0] - 3.8, 0], [C[0] + 3.8, 0], p.axis, 1, 1.2);
    seg(s, pl, [C[0], -3.8], [C[0], 3.8], p.axis, 1, 1.2);
    seg(s, pl, [V[0] - 3.8, -3], [V[0] + 3.8, -3], p.axis, 1, 1.2);
    seg(s, pl, [V[0], -3.6], [V[0], 4.2], p.axis, 1, 1.2);
    const circ = Array.from({ length: 73 }, (_, i) => P(pl, [C[0] + 3 * Math.cos((i / 72) * 2 * Math.PI), 3 * Math.sin((i / 72) * 2 * Math.PI)], 3));
    pushCurve(s.items, s.ctx, s.camera, circ, p.curve3, { width: 3 });
    graph(s, pl, x => 0.6 * (x - V[0]) ** 2 - 3, V[0] - 3.4, V[0] + 3.4, [-3.6, 4.2], p.curve, { width: 3 });
    const d = still ? 1.2 : 2.9 * Math.sin(t * 0.8);
    dash(s, pl, [C[0] + d, -4], [C[0] + d, 4], p.point, 5);
    dash(s, pl, [V[0] + d, -3.6], [V[0] + d, 4.3], p.point, 5);
    const h = Math.sqrt(Math.max(0, 9 - d * d));
    dot(s, pl, [C[0] + d, h], p.alert, 7, 4);
    dot(s, pl, [C[0] + d, -h], p.alert, 7, 4);
    dot(s, pl, [V[0] + d, 0.6 * d * d - 3], p.ok, 7, 4);
    lab(s, pl, '2 pontos: não é função', [C[0], -4.2], p.alert, 0, 0, 12);
    lab(s, pl, '1 ponto: é função', [V[0], -4.2], p.ok, 0, 0, 12);
    s.reserve([P(pl, [-8.6, -4.2]), P(pl, [8.6, 4.4])]);
    return P(pl, [V[0] + d, 0.6 * d * d - 3], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.6, 7.6], [-4.4, 4.4], true);
    const yr: P2 = [-3.8, 3.8], f = (x: number) => 1 / (x - 3);
    dash(s, pl, [3, -4.3], [3, 4.3], p.alert, 2);
    graph(s, pl, f, -1.4, 2.97, yr, p.curve, { width: 3 });
    graph(s, pl, f, 3.03, 7.4, yr, p.curve, { width: 3 });
    const k = still ? 1 : smooth(u * 1.3);
    seg(s, pl, [-1.4, 0], [-1.4 + 4.15 * k, 0], p.sen, 5, 4.2);
    seg(s, pl, [7.4 - 4.15 * k, 0], [7.4, 0], p.sen, 5, 4.2);
    hollow(s, pl, [3, 0], p.alert, 0.18, 6);
    const x = still ? 2.6 : -1 + 3.75 * cyc(t, 0.16);
    dot(s, pl, [x, f(x)], p.point, 7, 4);
    lab(s, pl, `f(${num(x, 1)}) = ${num(f(x), 1)}`, [x, Math.max(-3.8, f(x))], p.point, 0, 20, 11.5);
    lab(s, pl, 'x = 3: 1/0', [3, 4.1], p.alert, 34, 0, 12);
    lab(s, pl, 'D = ℝ − {3}', [5.4, 0], p.sen, 0, 18, 12.5);
    s.reserve([P(pl, [-1.4, -4.2]), P(pl, [7.4, 4.2])]);
    return P(pl, [x, Math.max(-4, f(x))], 7);
  }
  if (!alt) {
    const pl = sheet(s, [-0.8, 9.8], [-3.8, 3.8], true);
    const yr: P2 = [-3.6, 3.6], g = (x: number) => Math.sqrt(x - 2) / (x - 5);
    dash(s, pl, [5, -3.7], [5, 3.7], p.alert, 2);
    graph(s, pl, g, 2, 4.98, yr, p.curve, { width: 3 });
    graph(s, pl, g, 5.02, 9.6, yr, p.curve, { width: 3 });
    const k = still ? 1 : smooth(u * 1.3);
    seg(s, pl, [2, 0], [2 + 2.85 * k, 0], p.sen, 5, 4.2);
    seg(s, pl, [5.15, 0], [5.15 + 4.45 * k, 0], p.sen, 5, 4.2);
    dot(s, pl, [2, 0], p.ok, 6, 4);
    hollow(s, pl, [5, 0], p.alert, 0.18, 6);
    lab(s, pl, 'x ≥ 2 (raiz)', [2, 0], p.ok, 0, 20, 12);
    lab(s, pl, 'x ≠ 5 (divisão)', [5, 3.5], p.alert, 0, 0, 12);
    s.reserve([P(pl, [-0.6, -3.6]), P(pl, [9.6, 3.6])]);
    return P(pl, [2, 0], 6);
  }
  const pl = sheet(s, [-3.4, 10.4], [-1.6, 4.4]);
  const X0 = -1, X1 = 10, k = still ? 1 : smooth(u * 1.3);
  numberLine(s, pl, X0, X1, 3.4);
  seg(s, pl, [2, 3.5], [X1, 3.5], p.ok, 5, 3.8);
  dot(s, pl, [2, 3.5], p.ok, 6, 3.6);
  lab(s, pl, 'x ≥ 2', [X0, 3.4], p.guide, -34, 0, 11.5);
  numberLine(s, pl, X0, X1, 1.8);
  seg(s, pl, [X0, 1.9], [4.82, 1.9], p.sen, 5, 3.8);
  seg(s, pl, [5.18, 1.9], [X1, 1.9], p.sen, 5, 3.8);
  hollow(s, pl, [5, 1.9], p.alert, 0.18, 6);
  lab(s, pl, 'x ≠ 5', [X0, 1.8], p.guide, -34, 0, 11.5);
  numberLine(s, pl, X0, X1, 0);
  for (const x of [0, 2, 5, 8]) lab(s, pl, `${x}`, [x, 0], p.guide, 0, 16, 11.5);
  seg(s, pl, [2, 0.1], [2 + 2.82 * k, 0.1], p.point, 6, 4);
  seg(s, pl, [5.18, 0.1], [5.18 + 4.82 * k, 0.1], p.point, 6, 4);
  dot(s, pl, [2, 0.1], p.point, 7, 3.8);
  hollow(s, pl, [5, 0.1], p.alert, 0.18, 7);
  lab(s, pl, 'domínio', [X0, 0], p.point, -34, 0, 11.5);
  s.reserve([P(pl, [-3, -1.2]), P(pl, [10, 4])]);
  return P(pl, [2, 0], 7);
}

// ───────────────────────── Função constante e afim ─────────────────────────

function paintAfim(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-1.4, 7.4], [-1.2, 4.6], true);
    seg(s, pl, [-1.2, 3], [7.2, 3], p.curve, 4, 3);
    const x = still ? 3 : -0.8 + 6.6 * cyc(t, 0.14);
    dot(s, pl, [x, 3], p.point, 7, 4.2);
    dash(s, pl, [x, 3], [x, 0], p.guide, 3);
    seg(s, pl, [x, 3], [Math.min(7.2, x + 1), 3], p.sen, 6, 4);
    lab(s, pl, `x = ${num(x, 1)} → y = 3`, [x, 3], p.point, 0, -22, 12);
    lab(s, pl, 'Δy = 0', [x + 0.5, 3], p.sen, 0, 18, 12);
    lab(s, pl, 'f(x) = 3', [6, 3], p.curve, 0, -22, 13);
    s.reserve([P(pl, [-1.2, -1]), P(pl, [7.2, 4.4])]);
    return P(pl, [x, 3], 7);
  }
  if (phase === 1) {
    const pl = sheetQ(s, [-1.4, 4.6], [-1.6, 9.6], 1.6);
    const f = (x: number) => 2 * x + 1;
    axes(s, pl, [-1.2, 4.4], [-1.4, 9.4], { x: [1, 2, 3, 4], y: [1, 3, 5, 7, 9] });
    graph(s, pl, f, -1, 4.2, [-1.4, 9.4], p.curve, { width: 3 });
    const dx = still ? 3 : 1 + 2 * smooth((u - 0.5) * 2.4);
    const x0 = still ? 0 : -0.6 + (3.6 - dx) * cyc(t, 0.13);
    const A: P2 = [x0, f(x0)], B: P2 = [x0 + dx, f(x0)], C: P2 = [x0 + dx, f(x0 + dx)];
    plate(s, pl, [A, B, C], p.plate, 2, 0.3, 3);
    seg(s, pl, A, B, p.sen, 5, 3.4);
    seg(s, pl, B, C, p.cos, 5, 3.4);
    lab(s, pl, `Δx = ${num(dx, 1)}`, [(A[0] + B[0]) / 2, A[1]], p.sen, 0, 16, 12);
    lab(s, pl, `Δy = ${num(2 * dx, 1)}`, [B[0], (B[1] + C[1]) / 2], p.cos, 40, 0, 12);
    lab(s, pl, 'Δy/Δx = 2', [3.4, 1.6], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-1.2, -1.4]), P(pl, [4.4, 9.4])]);
    return P(pl, C, 6);
  }
  if (phase === 2) {
    const pl = sheetQ(s, [-1.6, 10.6], [-5, 30], 3);
    axes(s, pl, [-0.4, 10.4], [-0.4, 29], { x: [2, 4, 6, 8, 10], y: [5, 15, 25] });
    graph(s, pl, taxiCost, 0, 10, [0, 30], p.curve, { width: 3 });
    dot(s, pl, [0, 5], p.cos, 6, 4);
    lab(s, pl, 'R$ 5: bandeirada', [0, 5], p.cos, 62, -2, 12);
    const x = still ? 8 : 8 * smooth(u * 1.2);
    tile(s, pl, rect(x - 0.6, -3.6, x + 0.6, -1.4), p.plate);
    dot(s, pl, [x, taxiCost(x)], p.point, 7, 4.2);
    dash(s, pl, [x, 0], [x, taxiCost(x)], p.guide, 3);
    dash(s, pl, [0, taxiCost(x)], [x, taxiCost(x)], p.guide, 3);
    lab(s, pl, `${num(x, 1)} km: R$ ${num(taxiCost(x), 2)}`, [x, taxiCost(x)], p.point, -10, -22, 12.5);
    s.reserve([P(pl, [-1, -4]), P(pl, [10.4, 29])]);
    return P(pl, [x, taxiCost(x)], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.6, 5.4], [-5, 4.4], true);
    const f = (x: number) => 2 * x - 4;
    graph(s, pl, f, -0.4, 4.2, [-5, 4.4], p.curve, { width: 3 });
    const k = still ? 1 : u;
    const x = still ? 3 : -0.3 + 4.4 * cyc(t, 0.14);
    dot(s, pl, [x, f(x)], p.point, 7, 3.8);
    const pb = still || k > 0.15, pr = still || k > 0.5;
    if (pb) { dot(s, pl, [0, -4], p.cos, 8, 4.6); lab(s, pl, 'b = −4 = f(0)', [0, -4], p.cos, 58, 4, 12.5); }
    if (pr) { dot(s, pl, [2, 0], p.ok, 8, 4.6); lab(s, pl, 'raiz x = 2 = −b/a', [2, 0], p.ok, 70, 14, 12.5); }
    s.reserve([P(pl, [-1.4, -4.8]), P(pl, [5.2, 4.2])]);
    return P(pl, [2, 0], 8);
  }
  if (!alt) {
    const pl = sheetQ(s, [-1.2, 9.4], [-3, 26], 2.4);
    axes(s, pl, [-0.3, 9.2], [-0.3, 25], { x: [2, 4, 6, 8], y: [6, 14, 22] });
    graph(s, pl, taxiA, 0, 9, [0, 26], p.sen, { width: 3 });
    graph(s, pl, taxiB, 0, 9, [0, 26], p.cos, { width: 3 });
    lab(s, pl, 'A = 6 + 2x', [9, taxiA(9)], p.sen, 0, 18, 12);
    lab(s, pl, 'B = 4 + 2,5x', [8.4, taxiB(8.4)], p.cos, -40, -14, 12);
    const xc = crossing(2, 6, 2.5, 4);
    dot(s, pl, [xc, taxiA(xc)], p.point, 8, 4.6);
    lab(s, pl, `(${num(xc)} km, R$ ${num(taxiA(xc))})`, [xc, taxiA(xc)], p.point, 0, -24, 12.5);
    const x = still ? 6 : 0.2 + 8.6 * cyc(t, 0.12);
    dash(s, pl, [x, 0], [x, Math.max(taxiA(x), taxiB(x))], p.guide, 3);
    const aCheaper = taxiA(x) < taxiB(x);
    dot(s, pl, [x, taxiA(x)], aCheaper ? p.ok : p.sen, 7, aCheaper ? 4.6 : 3.2);
    dot(s, pl, [x, taxiB(x)], aCheaper ? p.cos : p.ok, 7, aCheaper ? 3.2 : 4.6);
    lab(s, pl, Math.abs(x - xc) < 0.15 ? 'empate' : aCheaper ? 'A mais barata' : 'B mais barata', [x, 0], p.ok, 0, -14, 12);
    s.reserve([P(pl, [-1, -2]), P(pl, [9.2, 25])]);
    return P(pl, [xc, taxiA(xc)], 8);
  }
  const pl = sheet(s, [-0.8, 9.4], [-2.8, 2.8], true);
  const d = (x: number) => taxiA(x) - taxiB(x);
  const k = still ? 1 : smooth(u * 1.3);
  plate(s, pl, [[0, 0], [0, 2], [4, 0]], p.alert, 1, 0.25 * k + 0.05, 2);
  plate(s, pl, [[4, 0], [9, 0], [9, d(9)]], p.ok, 1, 0.25 * k + 0.05, 2);
  graph(s, pl, d, 0, 9, [-2.8, 2.8], p.curve3, { width: 3.2 });
  dot(s, pl, [4, 0], p.point, 8, 4.6);
  lab(s, pl, 'x = 4', [4, 0], p.point, 0, 18, 12.5);
  lab(s, pl, 'A mais cara', [1.2, 0.6], p.alert, 0, 0, 12);
  lab(s, pl, 'A mais barata', [7.2, -0.6], p.ok, 0, 0, 12);
  lab(s, pl, '2 − 0,5x', [8.6, d(8.6)], p.curve3, 0, 18, 12);
  const x = still ? 6 : 8.8 * cyc(t, 0.12);
  dot(s, pl, [x, d(x)], d(x) > 0 ? p.alert : p.ok, 7, 4);
  s.reserve([P(pl, [-0.6, -2.6]), P(pl, [9.2, 2.6])]);
  return P(pl, [4, 0], 8);
}
function tile(s: Scene, pl: MathPlane, r: P2[], color: string) {
  plate(s, pl, r, color, 3, 0.6, 6);
}

// ───────────────────────── Função quadrática ─────────────────────────

function paintQuadratica(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-3.4, 3.4], [-4.6, 4.6], true);
    const yr: P2 = [-4.5, 4.5];
    graph(s, pl, x => x * x, -2.2, 2.2, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const a = still ? 1 : 3 * Math.cos(t * 0.5);
    graph(s, pl, x => a * x * x, -3.2, 3.2, yr, a >= 0 ? p.curve : p.curve3, { width: 3.2 });
    dot(s, pl, [0, 0], p.point, 7, 4);
    lab(s, pl, `a = ${num(a, 1)}`, [-2.2, 3.9], p.point, 0, 0, 13.5);
    lab(s, pl, Math.abs(a) < 0.08 ? 'quase reta' : a > 0 ? 'abre para cima' : 'abre para baixo', [-2.2, 3.1], a >= 0 ? p.curve : p.curve3, 0, 0, 12);
    s.reserve([P(pl, [-3.2, -4.4]), P(pl, [3.2, 4.4])]);
    return P(pl, [1, a], 7);
  }
  if (phase === 1) {
    const pl = sheetQ(s, [-1, 4.8], [-1.6, 17.4], 2.6);
    axes(s, pl, [-0.6, 4.6], [-0.6, 17], { x: [1, 2, 3, 4], y: [1, 4, 9, 16] });
    graph(s, pl, x => x * x, 0, 4.15, [-1, 17.3], p.curve, { width: 3 });
    const k = still ? 1 : smooth(u * 1.2);
    const cols = [p.sen, p.cos, p.ok, p.curve3];
    for (let i = 0; i < 4; i++) {
      const g = smooth(k * 4 - i);
      if (g <= 0.01) continue;
      const A: P2 = [i, i * i], B: P2 = [i + 1, i * i], C: P2 = [i + 1, i * i + (2 * i + 1) * g];
      seg(s, pl, A, B, p.guide, 4, 2);
      seg(s, pl, B, C, cols[i], 5, 4.4);
      if (g > 0.9) lab(s, pl, `+${2 * i + 1}`, [i + 1, i * i + i + 0.5], cols[i], 22, 0, 13);
    }
    s.reserve([P(pl, [-0.6, -1]), P(pl, [4.6, 17])]);
    return P(pl, [4, 16], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-0.8, 4.8], [-1.8, 4.4], true);
    const f = (x: number) => x * x - 4 * x + 3;
    graph(s, pl, f, -0.4, 4.4, [-1.6, 4.3], p.curve, { width: 3 });
    dash(s, pl, [2, -1.6], [2, 4.3], p.curve3, 3);
    const d = still ? 1.6 : 0.3 + 1.9 * (0.5 + 0.5 * Math.sin(t * 0.9));
    const y = f(2 + d);
    dash(s, pl, [2 - d, y], [2 + d, y], p.guide, 4);
    dot(s, pl, [2 - d, y], p.sen, 7, 4.2);
    dot(s, pl, [2 + d, y], p.cos, 7, 4.2);
    lab(s, pl, `y = ${num(y, 1)}`, [2 + d, y], p.cos, 38, 0, 12);
    dot(s, pl, [1, 0], p.ok, 6, 3.6);
    dot(s, pl, [3, 0], p.ok, 6, 3.6);
    dot(s, pl, [2, -1], p.point, 7, 4.4);
    lab(s, pl, '(2, −1)', [2, -1], p.point, 34, 8, 12.5);
    lab(s, pl, 'x = 2', [2, 4.2], p.curve3, 24, 0, 12);
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [4.6, 4.3])]);
    return P(pl, [2, -1], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-11.4, 11.6], [-1.6, 9.6]);
    const x = still ? 20 : 20 + 15 * Math.sin(t * 0.55);
    const S = 0.1125, cx = -6;
    plate(s, pl, rect(-10.8, 8.4, -1.2, 9.2), p.curve2, 1, 0.45, 2);
    lab(s, pl, 'rio', [-6, 8.8], p.guide, 0, 0, 12);
    const w = (80 - 2 * x) * S, h = x * S;
    const R = rect(cx - w / 2, 8.4 - h, cx + w / 2, 8.4);
    plate(s, pl, R, p.plate3, 2, 0.4, 4);
    seg(s, pl, R[0], R[1], p.point, 4, 3);
    seg(s, pl, R[1], R[2], p.point, 4, 3);
    seg(s, pl, R[3], R[0], p.point, 4, 3);
    lab(s, pl, `x = ${num(x, 0)}`, [cx + w / 2, 8.4 - h / 2], p.point, 32, 0, 11.5);
    lab(s, pl, `80 − 2x = ${num(80 - 2 * x, 0)}`, [cx, 8.4 - h], p.point, 0, 16, 11.5);
    const X = (v: number) => 0.6 + v * 0.25, Y = (A: number) => (A / 800) * 7;
    seg(s, pl, [0.4, 0], [11.4, 0], p.axis, 1, 1.4);
    seg(s, pl, [0.6, -0.2], [0.6, 8], p.axis, 1, 1.4);
    graph(s, pl, v => Y(fenceArea((v - 0.6) / 0.25)), X(0), X(40), [0, 8], p.curve, { width: 3 });
    dash(s, pl, [X(20), 0], [X(20), 7], p.guide, 2);
    dot(s, pl, [X(x), Y(fenceArea(x))], p.point, 7, 4.2);
    lab(s, pl, `A = ${num(fenceArea(x), 0)} m²`, [X(x), Y(fenceArea(x))], p.point, 0, -20, 12);
    lab(s, pl, 'máx. 800 m² em x = 20', [X(20), 7], p.ok, 0, -22, 12);
    lab(s, pl, '20', [X(20), 0], p.guide, 0, 14, 11);
    lab(s, pl, '40', [X(40), 0], p.guide, 0, 14, 11);
    s.reserve([P(pl, [-11, -1]), P(pl, [11.4, 9.4])]);
    return P(pl, [X(x), Y(fenceArea(x))], 7);
  }
  const pl = sheet(s, [-0.8, 4.8], [-1.8, 3.8], true);
  const f = (x: number) => x * x - 4 * x + 3, yr: P2 = [-1.7, 3.7];
  if (!alt) {
    graph(s, pl, f, -0.5, 4.5, yr, p.curve, { width: 3.2 });
    dot(s, pl, [2, -1], p.point, 7, 4.6);
    lab(s, pl, 'mínimo (2, −1)', [2, -1], p.point, 0, 18, 12.5);
  } else {
    graph(s, pl, f, -0.5, 4.5, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    foldGraph(s, pl, f, -0.5, 4.5, [-1.7, 1.7], [0, 0], 0, phi, p.curve3, 3.2);
    const v = foldDot(s, pl, [2, -1], [0, 0], 0, phi, p.point);
    if (phi > 175) lab(s, pl, 'máximo (2, 1)', [2, 1], p.point, 0, -20, 12.5);
    dot(s, pl, [1, 0], p.ok, 6, 3.6);
    dot(s, pl, [3, 0], p.ok, 6, 3.6);
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [4.6, 3.6])]);
    return v;
  }
  dot(s, pl, [1, 0], p.ok, 6, 3.6);
  dot(s, pl, [3, 0], p.ok, 6, 3.6);
  lab(s, pl, 'Δ = 4: duas raízes', [3.6, 3.2], p.ok, 0, 0, 12);
  const x = still ? 3.4 : 2 + 2.2 * Math.cos(t * 0.7);
  if (f(x) < 3.7) dot(s, pl, [x, f(x)], p.sen, 7, 3.8);
  s.reserve([P(pl, [-0.6, -1.6]), P(pl, [4.6, 3.6])]);
  return P(pl, [2, -1], 7);
}

// ───────────────────────── Estudo do sinal ─────────────────────────

/** Faixa de sinal no eixo x, pintada só até onde o ponto já passou. */
function signStrip(s: Scene, pl: MathPlane, f: (x: number) => number, x0: number, x1: number, upTo = Infinity) {
  const n = 120;
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n;
    if (a > upTo) break;
    const v = f((a + b) / 2);
    if (Math.abs(v) < 1e-9) continue;
    seg(s, pl, [a, 0], [Math.min(b, upTo), 0], v > 0 ? s.p.ok : s.p.alert, 4, 4.2);
  }
}

function paintSinal(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-1.4, 6.4], [-3.4, 4.4], true);
    const f = (x: number) => x - 2;
    graph(s, pl, f, -1.2, 6.2, [-3.4, 4.4], p.curve, { width: 3 });
    const x = still ? 6 : -1.2 + 7.4 * cyc(t, 0.13);
    signStrip(s, pl, f, -1.2, 6.2, x);
    dash(s, pl, [x, 0], [x, f(x)], f(x) > 0 ? p.ok : p.alert, 5);
    dot(s, pl, [x, f(x)], f(x) > 0 ? p.ok : p.alert, 7, 4.2);
    lab(s, pl, f(x) > 0 ? 'acima: +' : 'abaixo: −', [x, f(x)], f(x) > 0 ? p.ok : p.alert, 0, f(x) > 0 ? -20 : 20, 12.5);
    dot(s, pl, [2, 0], p.point, 7, 4);
    lab(s, pl, 'raiz x = 2', [2, 0], p.point, -34, 16, 12);
    s.reserve([P(pl, [-1.2, -3.2]), P(pl, [6.2, 4.2])]);
    return P(pl, [x, f(x)], 7);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1.4, 5.4], [-3.6, 3.6], true);
    const a = still ? 1 : 1.4 * Math.cos(t * 0.6);
    const f = (x: number) => a * (x - 2);
    graph(s, pl, f, -1.2, 5.2, [-3.5, 3.5], p.curve, { width: 3 });
    signStrip(s, pl, f, -1.2, 5.2);
    dot(s, pl, [2, 0], p.point, 7, 4.6);
    lab(s, pl, `a = ${num(a, 1)}`, [-0.4, 3.1], p.point, 0, 0, 13);
    lab(s, pl, a > 0 ? '− antes, + depois' : a < 0 ? '+ antes, − depois' : 'reta no eixo', [3.6, -3.1], a >= 0 ? p.ok : p.alert, 0, 0, 12);
    s.reserve([P(pl, [-1.2, -3.4]), P(pl, [5.2, 3.4])]);
    return P(pl, [2, 0], 7);
  }
  if (phase === 2) {
    const pl = sheet(s, [-0.6, 4.6], [-3.6, 1.8], true);
    const f = (x: number) => -x * x + 4 * x - 3;
    graph(s, pl, f, -0.4, 4.4, [-3.5, 1.7], p.curve3, { width: 3 });
    const x = still ? 4.2 : -0.4 + 4.8 * cyc(t, 0.13);
    signStrip(s, pl, f, -0.4, 4.4, x);
    if (f(x) > -3.5) dot(s, pl, [x, f(x)], f(x) > 0 ? p.ok : p.alert, 7, 4);
    for (const [xx, sg] of [[0.3, '−'], [2, '+'], [3.7, '−']] as const) lab(s, pl, sg, [xx, 0], sg === '+' ? p.ok : p.alert, 0, 18, 15);
    dot(s, pl, [1, 0], p.point, 6, 3.6);
    dot(s, pl, [3, 0], p.point, 6, 3.6);
    lab(s, pl, 'a < 0: fora das raízes, −', [2, -3.2], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-0.4, -3.4]), P(pl, [4.4, 1.6])]);
    return P(pl, [2, 1], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-0.6, 4.6], [-2.4, 4.6], true);
    const f = (x: number) => (x - 2) ** 2;
    graph(s, pl, x => 1.5 * (x - 2), 0.4, 3.6, [-2.4, 4.6], p.boardEdge, { dashed: true, width: 1.8 });
    graph(s, pl, f, -0.2, 4.2, [-2.4, 4.5], p.curve, { width: 3.2 });
    const x = still ? 3.4 : -0.2 + 4.4 * cyc(t, 0.13);
    signStrip(s, pl, f, -0.2, 4.2, x);
    if (f(x) < 4.5) dot(s, pl, [x, f(x)], p.ok, 7, 4);
    dot(s, pl, [2, 0], p.point, 8, 4.8);
    lab(s, pl, 'toca: + 0 +', [2, 0], p.point, 0, 20, 12.5);
    lab(s, pl, 'raiz simples atravessa', [3.6, 2.2], p.guide, 0, -16, 11);
    s.reserve([P(pl, [-0.4, -2.2]), P(pl, [4.4, 4.4])]);
    return P(pl, [2, 0], 8);
  }
  if (!alt) {
    const pl = sheet(s, [-7, 9.4], [-1.8, 7.6]);
    const X0 = -4, X1 = 8.6;
    signRow(s, pl, 6.6, '(x − 2)²', [2], [1, 1], X0, X1);
    dot(s, pl, [2, 6.6], p.point, 6, 3.4);
    signRow(s, pl, 4.9, 'x + 1', [-1], [-1, 1], X0, X1);
    signRow(s, pl, 3.2, 'x − 5', [5], [-1, 1], X0, X1);
    signRow(s, pl, 1.4, 'resultado', [-1, 2, 5], [1, -1, -1, 1], X0, X1);
    dot(s, pl, [2, 1.4], p.point, 6, 3.4);
    hollow(s, pl, [5, 1.4], p.alert, 0.2, 6);
    numberLine(s, pl, X0, X1, -0.4);
    for (const x of [-1, 2, 5]) lab(s, pl, `${x}`, [x, -0.4], p.guide, 0, 16, 11.5);
    const x = still ? 3.5 : X0 + 0.3 + (X1 - X0 - 0.6) * cyc(t, 0.1);
    dash(s, pl, [x, -0.4], [x, 7.2], p.point, 6);
    const v = signExpr(x);
    lab(s, pl, `x = ${num(x, 1)}: ${v > 0 ? '+' : '−'}`, [x, 7.2], v > 0 ? p.ok : p.alert, 0, -8, 12);
    s.reserve([P(pl, [-6.6, -1.4]), P(pl, [8.6, 7.4])]);
    return P(pl, [x, 1.4], 7);
  }
  const pl = sheet(s, [-3.6, 9.6], [-3.6, 6.8], true);
  // Os valores vão de −20 a mais de cem: o eixo y é comprimido por log, que guarda sinal e zeros.
  // O ramo depois da assíntota nunca desce de ≈ 99,8 (log ≈ 4,6): a janela vai até 6,6 para ele aparecer.
  const Y = (x: number) => { const v = signExpr(x); return Math.sign(v) * Math.log1p(Math.abs(v)); };
  dash(s, pl, [5, -3.5], [5, 6.7], p.alert, 2);
  graph(s, pl, Y, -3.4, 4.97, [-3.5, 6.6], p.curve, { width: 3 });
  graph(s, pl, Y, 5.03, 9.4, [-3.5, 6.6], p.curve, { width: 3 });
  const k = still ? 1 : smooth(u * 1.3);
  signStrip(s, pl, signExpr, -3.4, 9.4, -3.4 + 12.8 * k);
  dot(s, pl, [2, 0], p.point, 8, 4.8);
  dot(s, pl, [-1, 0], p.point, 7, 4);
  lab(s, pl, 'toca em 2', [2, 0], p.point, 0, -20, 12);
  lab(s, pl, 'eixo y comprimido: só o sinal', [3, -3.3], p.guide, 0, 0, 11);
  s.reserve([P(pl, [-3.4, -3.4]), P(pl, [9.4, 6.6])]);
  return P(pl, [2, 0], 8);
}

// ───────────────────────── Funções bijetoras ─────────────────────────

function hLineSweep(s: Scene, pl: MathPlane, c: number, x0: number, x1: number) {
  dash(s, pl, [x0, c], [x1, c], s.p.point, 6);
}

function paintBijetora(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-7.4, 7.4], [-4.4, 4.6]);
    const k = still ? 1 : smooth(u * 1.25);
    const { ya, hits } = arrowDiagram(s, pl, [0, 1, 2, 3], [-2, 1, 4, 7], a => 3 * a - 2, k, [p.sen, p.ok]);
    lab(s, pl, 'f(x) = 3x − 2', [0, 4.1], p.guide, 0, 0, 13);
    if (hits === 4) lab(s, pl, 'nenhum y repete, nenhum sobra', [0, -3.9], p.ok, 0, 0, 12);
    s.reserve([P(pl, [-6, -4]), P(pl, [6, 4.2])]);
    return P(pl, [4.2, ya(0, 4)], 6);
  }
  const sq = (x: number) => x * x;
  if (phase === 1 || phase === 2 || phase === 3 || alt) {
    const pl = sheetQ(s, [-3.8, 3.8], [-2.4, 10], 1.8);
    axes(s, pl, [-3.6, 3.6], [-2.2, 9.8], { x: [-2, 2], y: [4, 9] });
    const yr: P2 = [-2.2, 9.8];
    if (phase === 3) {
      const k = still ? 1 : smooth(u * 1.4);
      graph(s, pl, sq, 0, 3.1, yr, p.ok, { width: 3.2 });
      const pts: Vec3[] = [];
      for (let i = 0; i <= 60; i++) { const x = -3.1 * (i / 60); pts.push(P(pl, [x, sq(x) + 2 * k], 4 + 46 * k)); }
      if (k < 0.97) pushCurve(s.items, s.ctx, s.camera, pts, p.alert, { width: 2.6, dashed: k > 0.3 });
      const c = still ? 4 : 0.4 + 8.6 * (0.5 + 0.5 * Math.sin(t * 0.7));
      hLineSweep(s, pl, c, -3.6, 3.6);
      dot(s, pl, [Math.sqrt(c), c], p.ok, 7, 4.2);
      lab(s, pl, `x = √${num(c, 1)} = ${num(Math.sqrt(c), 2)}`, [Math.sqrt(c), c], p.ok, 64, 0, 12);
      lab(s, pl, 'x ≥ 0: um toque só', [-2.2, 9.2], p.ok, 0, 0, 12);
      s.reserve([P(pl, [-3.6, -2]), P(pl, [3.6, 9.6])]);
      return P(pl, [Math.sqrt(c), c], 7);
    }
    graph(s, pl, sq, -3.1, 3.1, yr, p.curve, { width: 3.2 });
    if (phase === 2) {
      const k = still ? 1 : smooth(u * 1.3);
      for (let i = 0; i <= 8; i++) { const x = -3 + (6 * i) / 8; if (sq(x) <= 9 * k) dash(s, pl, [x, sq(x)], [0, sq(x)], p.cos, 3); }
      seg(s, pl, [0, 0], [0, 9 * k], p.cos, 5, 3.2);
      seg(s, pl, [0, -2.1], [0, -0.1], p.alert, 5, 3);
      lab(s, pl, 'y < 0: sem sombra', [0, -1.2], p.alert, 66, 0, 12);
      lab(s, pl, 'Im = [0, ∞)', [0, 6], p.cos, -44, 0, 12.5);
      s.reserve([P(pl, [-3.6, -2]), P(pl, [3.6, 9.6])]);
      return P(pl, [0, 9 * k], 6);
    }
    const c = still ? 4 : -1.8 + 11 * (0.5 + 0.5 * Math.sin(t * 0.7));
    hLineSweep(s, pl, c, -3.6, 3.6);
    const n = squareHits(c);
    if (n > 0) { dot(s, pl, [Math.sqrt(c), c], n === 2 ? p.alert : p.ok, 7, 4.2); dot(s, pl, [-Math.sqrt(c), c], n === 2 ? p.alert : p.ok, 7, 4.2); }
    const txt = phase === 1 && still ? 'f(2) = f(−2) = 4' : n === 2 ? '2 toques: não injetora' : n === 0 ? 'nenhum toque: não sobrejetora' : '1 toque';
    lab(s, pl, txt, [0, Math.min(9.2, c)], n === 1 ? p.ok : p.alert, 0, -18, 12);
    s.reserve([P(pl, [-3.6, -2]), P(pl, [3.6, 9.6])]);
    return P(pl, [Math.sqrt(Math.max(0, c)), c], 7);
  }
  const pl = sheetQ(s, [-1.6, 3.8], [-5.4, 9.6], 2.6);
  axes(s, pl, [-1.4, 3.6], [-5.2, 9.4], { x: [1, 2, 3], y: [-2, 4, 7] });
  const f = (x: number) => 3 * x - 2;
  graph(s, pl, f, -1.1, 3.6, [-5.2, 9.4], p.curve, { width: 3.2 });
  const c = still ? 7 : 2 + 6.6 * Math.sin(t * 0.7);
  hLineSweep(s, pl, c, -1.4, 3.6);
  const x = afimInverse(c);
  dot(s, pl, [x, c], p.ok, 7, 4.4);
  dash(s, pl, [x, c], [x, 0], p.ok, 4);
  lab(s, pl, `x = (y + 2)/3 = ${num(x, 2)}`, [x, c], p.ok, 0, -20, 12);
  s.reserve([P(pl, [-1.4, -5]), P(pl, [3.6, 9.4])]);
  return P(pl, [x, c], 7);
}

// ───────────────────────── Composição de funções ─────────────────────────

function paintComposicao(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : Math.min(1, u * 1.15);
  if (phase === 0 || phase === 1) {
    const pl = sheet(s, [-9.4, 9.4], [-3.2, 4]);
    const first = phase === 0;
    const names = first ? ['g: x² − 1', 'f: 2x + 3'] : ['f: 2x + 3', 'g: x² − 1'];
    const cols = first ? [p.plate, p.plate2] : [p.plate2, p.plate];
    const vals = first ? ['2', '3', '9'] : ['2', '7', '48'];
    const { x } = pipeline(s, pl, 0.6, [-3.8, 3.8], names, cols, vals, k);
    lab(s, pl, first ? '(f∘g)(2) = f(g(2))' : '(g∘f)(2) = g(f(2))', [0, 3.4], p.guide, 0, 0, 13);
    if (k > 0.97) lab(s, pl, first ? 'resultado: 9' : 'resultado: 48 (antes: 9)', [0, -2.6], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-9, -3]), P(pl, [9, 3.8])]);
    return P(pl, [x, 0.6], 12);
  }
  if (phase === 2) {
    const pl = sheetQ(s, [-3.6, 1.6], [-1.8, 10.4], 2.4);
    axes(s, pl, [-3.4, 1.4], [-1.6, 10.2], { x: [-2, -1, 1], y: [1, 8] });
    const fg = (x: number) => 2 * x * x + 1, gf = compose(gC, fC);
    graph(s, pl, fg, -3.4, 1.4, [-1.6, 10.2], p.sen, { width: 3 });
    graph(s, pl, gf, -3.4, 1.4, [-1.6, 10.2], p.cos, { width: 3 });
    lab(s, pl, '2x² + 1', [-2.1, fg(-2.1)], p.sen, -34, 0, 12);
    lab(s, pl, '4x² + 12x + 8', [0.3, gf(0.3)], p.cos, 52, 0, 12);
    const x = still ? 0 : -2.8 + 4 * (0.5 + 0.5 * Math.sin(t * 0.7));
    dash(s, pl, [x, -1.5], [x, 10.1], p.guide, 3);
    if (fg(x) <= 10.2) dot(s, pl, [x, fg(x)], p.sen, 7, 4);
    if (gf(x) <= 10.2) dot(s, pl, [x, gf(x)], p.cos, 7, 4);
    dot(s, pl, [0, 1], p.sen, 8, 4.6);
    dot(s, pl, [0, 8], p.cos, 8, 4.6);
    lab(s, pl, `x = ${num(x, 1)}`, [x, -1.5], p.guide, 0, 14, 11.5);
    s.reserve([P(pl, [-3.4, -1.4]), P(pl, [1.4, 10.2])]);
    return P(pl, [0, 8], 8);
  }
  if (phase === 3) {
    const pl = sheet(s, [-9.4, 10.6], [-4.6, 4.2]);
    const loop = still ? 1 : cyc(t, 0.1);
    const blocked = loop >= 0.5;
    const kk = still ? 1 : Math.min(1, ((loop % 0.5) / 0.5) * 1.15);
    const vals = blocked ? ['4', '2', '—'] : ['9', '3', '1'];
    const { x } = pipeline(s, pl, 1.2, [-3.8, 3.8], ['g: √x', 'f: 1/(x − 2)'], [p.plate, p.plate2], vals, kk, blocked ? 1 : -1);
    if (blocked && x >= 3.79) lab(s, pl, 'g(4) = 2 e 1/(2 − 2) = 1/0: trava', [3.8, 1.2], p.alert, 0, -40, 12);
    numberLine(s, pl, -1, 10.4, -3);
    seg(s, pl, [0, -2.9], [3.82, -2.9], p.ok, 5, 3.6);
    seg(s, pl, [4.18, -2.9], [10.4, -2.9], p.ok, 5, 3.6);
    dot(s, pl, [0, -2.9], p.ok, 6, 3.6);
    hollow(s, pl, [4, -2.9], p.alert, 0.2, 6);
    for (const v of [0, 4, 9]) lab(s, pl, `${v}`, [v, -3], p.guide, 0, 16, 11.5);
    lab(s, pl, 'D(f∘g)', [-1, -3], p.guide, -40, 0, 11.5);
    s.reserve([P(pl, [-9, -4.2]), P(pl, [10.4, 3.6])]);
    return P(pl, [x, 1.2], 12);
  }
  if (!alt) {
    const pl = sheet(s, [-9.4, 9.4], [-3.2, 4.4]);
    const { x } = pipeline(s, pl, 0.4, [-3.8, 3.8], ['dentro: x² + 1', 'fora: √'], [p.plate, p.plate3], ['2', '5', '≈ 2,24'], k);
    lab(s, pl, 'h(x) = √(x² + 1)', [0, 3.6], p.guide, 0, 0, 13.5);
    s.reserve([P(pl, [-9, -3]), P(pl, [9, 4.2])]);
    return P(pl, [x, 0.4], 12);
  }
  const pl = sheetQ(s, [-3.6, 3.6], [-1.2, 10.8], 1.8);
  axes(s, pl, [-3.4, 3.4], [-0.6, 10.6], { x: [-2, 2], y: [1, 5, 10] });
  const g = (x: number) => x * x + 1, h = (x: number) => Math.sqrt(g(x));
  graph(s, pl, g, -3.1, 3.1, [-1, 10.6], p.sen, { width: 2.6, dashed: true });
  graph(s, pl, h, -3.4, 3.4, [-1, 10.6], p.curve3, { width: 3.2 });
  const x = still ? 2 : 3 * Math.sin(t * 0.6);
  arrow(s, pl, [x, g(x)], [x, h(x) + 0.2], p.point, 6, 0.3);
  dot(s, pl, [x, g(x)], p.sen, 7, 3.8);
  dot(s, pl, [x, h(x)], p.curve3, 7, 4.2);
  lab(s, pl, `${num(g(x), 1)} → ${num(h(x), 2)}`, [x, g(x)], p.point, 0, -18, 12);
  s.reserve([P(pl, [-3.4, -0.6]), P(pl, [3.4, 10.6])]);
  return P(pl, [x, h(x)], 7);
}

// ───────────────────────── Inversão de funções ─────────────────────────

function paintInversa(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const D: P2 = [0, 0];
  if (phase === 0) {
    const pl = sheet(s, [-11, 11], [-4.4, 4.4]);
    const loop = still ? 0.99 : cyc(t, 0.1);
    const back = loop >= 0.5;
    const kk = still ? 1 : Math.min(1, ((loop % 0.5) / 0.5) * 1.15);
    if (!back) {
      const { x } = pipeline(s, pl, 1.8, [-3.4, 3.4], ['×3', '+5'], [p.plate, p.plate2], ['2', '6', '11'], kk);
      lab(s, pl, 'f(x) = 3x + 5', [0, 3.9], p.guide, 0, 0, 13);
      s.reserve([P(pl, [-10.6, -4]), P(pl, [10.6, 4.2])]);
      return P(pl, [x, 1.8], 12);
    }
    const { x } = pipeline(s, pl, -1.8, [-3.4, 3.4], ['−5', '÷3'], [p.plate2, p.plate], ['11', '6', '2'], kk);
    lab(s, pl, 'f⁻¹(x) = (x − 5)/3: ordem inversa', [0, -4], p.ok, 0, 0, 12.5);
    lab(s, pl, 'f(2) = 11', [0, 2], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-10.6, -4.2]), P(pl, [10.6, 4]) ]);
    return P(pl, [x, -1.8], 12);
  }
  if (phase === 1) {
    const pl = sheet(s, [-2.4, 12.4], [-2.4, 12.4], true);
    const yr: P2 = [-2.3, 12.3], f = (x: number) => 3 * x + 5;
    dash(s, pl, [-2.2, -2.2], [12.2, 12.2], p.guide, 2);
    graph(s, pl, f, -2.3, 2.43, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    foldGraph(s, pl, f, -2.3, 2.43, yr, D, 45, phi, p.curve3, 3.2);
    dot(s, pl, [2, 11], p.sen, 5, 3.4);
    const v = foldDot(s, pl, [2, 11], D, 45, phi, p.point);
    lab(s, pl, '(2, 11)', [2, 11], p.sen, -34, 0, 12);
    if (phi > 175) lab(s, pl, '(11, 2)', [11, 2], p.point, 0, -20, 12.5);
    lab(s, pl, 'y = x', [11.4, 11.4], p.guide, 0, 16, 12);
    s.reserve([P(pl, [-2.2, -2.2]), P(pl, [12.2, 12.2])]);
    return v;
  }
  if (phase === 2) {
    const pl = sheet(s, [-3.8, 9.8], [-3.8, 9.8], true);
    const yr: P2 = [-3.7, 9.7], sq = (x: number) => x * x;
    dash(s, pl, [-3.6, -3.6], [9.6, 9.6], p.guide, 2);
    graph(s, pl, sq, -3.1, 3.1, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    foldGraph(s, pl, sq, 0, 3.1, yr, D, 45, phi, p.ok, 3.2);
    foldGraph(s, pl, sq, -3.1, 0, yr, D, 45, phi, p.alert, 3.2);
    if (phi > 175) {
      dash(s, pl, [4, -3.6], [4, 9.6], p.point, 5);
      dot(s, pl, [4, 2], p.ok, 7, 4.2);
      dot(s, pl, [4, -2], p.alert, 7, 4.2);
      lab(s, pl, 'x = 4: dois y', [4, -2], p.alert, 48, 0, 12);
      lab(s, pl, 'só x ≥ 0 vira √x', [7, 3.6], p.ok, 0, 0, 12);
    }
    s.reserve([P(pl, [-3.6, -3.6]), P(pl, [9.6, 9.6])]);
    return P(pl, [4, 2], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.4, 17.4], [-1.4, 17.4], true);
    const yr: P2 = [-1.3, 17.3];
    dash(s, pl, [-1.2, -1.2], [17.2, 17.2], p.guide, 2);
    graph(s, pl, gRoot, 4, 17.2, yr, p.sen, { width: 3 });
    graph(s, pl, gRootInv, 0, 3.6, yr, p.cos, { width: 3 });
    const x = still ? 13 : 4.4 + 12.4 * (0.5 + 0.5 * Math.sin(t * 0.6));
    const A: P2 = [x, gRoot(x)], B: P2 = [gRoot(x), x];
    dot(s, pl, A, p.sen, 7, 4.2);
    dot(s, pl, B, p.cos, 7, 4.2);
    dash(s, pl, A, B, p.point, 4);
    lab(s, pl, `(${num(A[0], 1)}, ${num(A[1], 1)})`, A, p.sen, 0, 18, 12);
    lab(s, pl, `(${num(B[0], 1)}, ${num(B[1], 1)})`, B, p.cos, 52, 0, 12);
    lab(s, pl, 'g = √(x − 4)', [15, gRoot(15)], p.sen, 0, -18, 12);
    lab(s, pl, 'g⁻¹ = x² + 4', [2.6, gRootInv(2.6)], p.cos, -52, 0, 12);
    s.reserve([P(pl, [-1.2, -1.2]), P(pl, [17.2, 17.2])]);
    return P(pl, B, 7);
  }
  if (!alt) {
    const pl = sheet(s, [-4.4, 17.4], [-1.4, 17.4], true);
    const yr: P2 = [-1.3, 17.3];
    dash(s, pl, [-1.2, -1.2], [17.2, 17.2], p.guide, 2);
    graph(s, pl, gRoot, 4, 17.2, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    foldGraph(s, pl, gRoot, 4, 17.2, yr, D, 45, phi, p.cos, 3.2);
    if (phi > 175) {
      graph(s, pl, gRootInv, -3.6, 0, yr, p.alert, { dashed: true, width: 2 });
      dot(s, pl, [0, 4], p.ok, 7, 4.4);
      lab(s, pl, 'começa em (0, 4)', [0, 4], p.ok, 62, 6, 12);
      lab(s, pl, 'x < 0: não é a inversa', [-2.2, 12], p.alert, 0, -20, 11.5);
    }
    s.reserve([P(pl, [-4.2, -1.2]), P(pl, [17.2, 17.2])]);
    return P(pl, [0, 4], 7);
  }
  const pl = sheet(s, [-6.4, 12.4], [-4.4, 4.4], true);
  const yr: P2 = [-4.3, 4.3], rec = (x: number) => 1 / (3 * x + 5);
  graph(s, pl, fInv, -6.2, 12.2, yr, p.ok, { width: 3 });
  dash(s, pl, [-5 / 3, -4.3], [-5 / 3, 4.3], p.alert, 2);
  graph(s, pl, rec, -6.2, -5 / 3 - 0.01, yr, p.curve3, { width: 3 });
  graph(s, pl, rec, -5 / 3 + 0.01, 12.2, yr, p.curve3, { width: 3 });
  const x = still ? 11 : -6 + 18 * cyc(t, 0.1);
  dash(s, pl, [x, -4.3], [x, 4.3], p.guide, 3);
  if (Math.abs(fInv(x)) < 4.3) dot(s, pl, [x, fInv(x)], p.ok, 7, 4);
  if (Math.abs(rec(x)) < 4.3) dot(s, pl, [x, rec(x)], p.curve3, 7, 4);
  lab(s, pl, 'f⁻¹ = (x − 5)/3', [10, fInv(10)], p.ok, -40, -16, 12);
  lab(s, pl, '1/f = 1/(3x + 5)', [-4.4, 3.4], p.curve3, 0, 0, 12);
  lab(s, pl, 'em 11: 2 e 1/38', [11, 0], p.point, -20, 20, 12);
  s.reserve([P(pl, [-6.2, -4.2]), P(pl, [12.2, 4.2])]);
  return P(pl, [11, 2], 7);
}

// ───────────────────────── Transformações ─────────────────────────

function paintTransformacoes(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const sq = (x: number) => x * x;
  if (phase === 0) {
    const pl = sheet(s, [-3.4, 6.6], [-1.2, 8.2], true);
    const yr: P2 = [-1.1, 8.1];
    graph(s, pl, sq, -2.8, 2.8, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const k = still ? 1 : smooth(u * 1.3);
    const h = 3 * smooth(k * 2), v = 2 * smooth(k * 2 - 1);
    graph(s, pl, x => sq(x - h) + v, h - 2.8, h + 2.8, yr, p.curve, { width: 3.2 });
    dash(s, pl, [0, 0], [h, 0], p.sen, 4);
    dash(s, pl, [h, 0], [h, v], p.cos, 4);
    dot(s, pl, [h, v], p.point, 7, 4.4);
    lab(s, pl, `(${num(h, 1)}, ${num(v, 1)})`, [h, v], p.point, 40, 8, 12.5);
    if (k > 0.97) lab(s, pl, '(x − 3)² + 2', [5.4, 7.2], p.curve, 0, 0, 13);
    s.reserve([P(pl, [-3.2, -1]), P(pl, [6.4, 8])]);
    return P(pl, [h, v], 7);
  }
  if (phase === 1) {
    const pl = sheet(s, [-6.4, 6.4], [-1.2, 6.4], true);
    const h = still ? 3 : 3 * Math.sin(t * 0.7);
    graph(s, pl, x => sq(x - h), h - 2.5, h + 2.5, [-1.1, 6.3], p.curve, { width: 3.2 });
    dash(s, pl, [h, -1], [h, 6.2], p.point, 4);
    dot(s, pl, [h, 0], p.point, 7, 4.4);
    const hs = num(Math.abs(h), 1);
    lab(s, pl, h >= 0 ? `(x − ${hs})²` : `(x + ${hs})²`, [h, 6.1], p.curve, 0, 0, 13);
    lab(s, pl, `vértice em x = ${num(h, 1)}`, [h, 0], p.point, 0, 18, 12);
    s.reserve([P(pl, [-6.2, -1]), P(pl, [6.2, 6.2])]);
    return P(pl, [h, 0], 7);
  }
  if (phase === 2) {
    const pl = sheet(s, [-5.4, 5.4], [-3.2, 3.2], true);
    const yr: P2 = [-3.1, 3.1], r = (x: number) => Math.sqrt(x);
    graph(s, pl, r, 0, 5.2, yr, p.curve, { width: 3 });
    const k1 = still ? 1 : smooth(u * 2.4), k2 = still ? 1 : smooth(u * 2.4 - 1.2);
    foldGraph(s, pl, r, 0, 5.2, yr, [0, 0], 0, 180 * k1, p.sen, 3);
    if (k2 > 0) foldGraph(s, pl, r, 0, 5.2, yr, [0, 0], 90, 180 * k2, p.cos, 3);
    lab(s, pl, '√x', [4.4, 2.1], p.curve, 0, -16, 12.5);
    if (k1 > 0.97) lab(s, pl, '−√x (eixo x)', [4.2, -2.05], p.sen, 0, 18, 12.5);
    if (k2 > 0.97) lab(s, pl, '√(−x) (eixo y)', [-4.2, 2.05], p.cos, 0, -16, 12.5);
    s.reserve([P(pl, [-5.2, -3]), P(pl, [5.2, 3])]);
    return P(pl, [4, 2], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-3.4, 3.4], [-4.6, 5.4], true);
    const yr: P2 = [-4.5, 5.3], f = (x: number) => sq(x) - 4;
    graph(s, pl, f, -3.1, -2, yr, p.curve, { width: 3.2 });
    graph(s, pl, f, 2, 3.1, yr, p.curve, { width: 3.2 });
    graph(s, pl, f, -2, 2, yr, p.boardEdge, { dashed: true, width: 1.8 });
    const phi = still ? 180 : 180 * smooth(u * 1.3);
    foldGraph(s, pl, f, -2, 2, [-4.5, 0], [0, 0], 0, phi, p.curve3, 3.2);
    const v = foldDot(s, pl, [0, -4], [0, 0], 0, phi, p.point);
    dot(s, pl, [-2, 0], p.ok, 6, 3.6);
    dot(s, pl, [2, 0], p.ok, 6, 3.6);
    if (phi > 175) lab(s, pl, 'topo (0, 4)', [0, 4], p.point, 0, -20, 12.5);
    lab(s, pl, '|x² − 4|', [2.6, 4.8], p.curve3, 0, 0, 13);
    s.reserve([P(pl, [-3.2, -4.4]), P(pl, [3.2, 5.2])]);
    return v;
  }
  const pl = sheetQ(s, [-5, 3], [-7.8, 7.6], 1.7);
  const yr: P2 = [-7.6, 7.4];
  axes(s, pl, [-4.8, 2.8], yr, { x: [-1, 1], y: [-3, 6] });
  graph(s, pl, sq, -2.7, 2.7, yr, p.boardEdge, { dashed: true, width: 1.8 });
  const k = still ? 1 : smooth(u * 1.25);
  const h = -smooth(k * 3), A = 1 - 3 * smooth(k * 3 - 1), v = -3 * smooth(k * 3 - 2);
  const step = k < 1 / 3 ? 0 : k < 2 / 3 ? 1 : 2;
  const fx = alt ? (x: number) => A * (sq(x - h) + v) : (x: number) => A * sq(x - h) + v;
  if (alt) {
    // Na ordem trocada a descida vem antes da reflexão: o passo 2 desce, o 3 reflete o conjunto.
    const vv = -3 * smooth(k * 3 - 1), AA = 1 - 3 * smooth(k * 3 - 2);
    graph(s, pl, transformRight(sq), -4.8, 2.8, yr, p.ok, { dashed: true, width: 1.8 });
    graph(s, pl, x => AA * (sq(x - h) + vv), -4.8, 2.8, yr, p.curve3, { width: 3.2 });
    const vy = AA * vv;
    dot(s, pl, [h, vy], p.alert, 7, 4.6);
    lab(s, pl, `(${num(h, 1)}, ${num(vy, 1)})`, [h, vy], p.alert, 42, 0, 12.5);
    lab(s, pl, ['1 para a esquerda', '3 para baixo', '× (−2) por último'][step], [-3, 6.8], p.guide, 0, 0, 12.5);
    if (k > 0.97) lab(s, pl, 'certo: (−1, −3)', [-1, -3], p.ok, 52, 10, 11.5);
    s.reserve([P(pl, [-4.8, -7.4]), P(pl, [2.8, 7.4])]);
    return P(pl, [h, vy], 7);
  }
  graph(s, pl, fx, -4.8, 2.8, yr, p.curve, { width: 3.2 });
  dot(s, pl, [h, v], p.point, 7, 4.6);
  lab(s, pl, `(${num(h, 1)}, ${num(v, 1)})`, [h, v], p.point, 42, 0, 12.5);
  lab(s, pl, ['1 para a esquerda', '× (−2): reflete e dobra', '3 para baixo'][step], [-3, 6.8], p.guide, 0, 0, 12.5);
  s.reserve([P(pl, [-4.8, -7.4]), P(pl, [2.8, 7.4])]);
  return P(pl, [h, v], 7);
}

const PAINTERS: Record<MathFunctionKey, (s: Scene) => Vec3> = {
  fnIntro: paintIntro,
  fnAfim: paintAfim,
  fnQuadratica: paintQuadratica,
  fnSinal: paintSinal,
  fnBijetora: paintBijetora,
  fnComposicao: paintComposicao,
  fnInversa: paintInversa,
  fnTransformacoes: paintTransformacoes,
};

export function makeMathFunctionPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathFunctionKey,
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
