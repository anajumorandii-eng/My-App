import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { alongPath, beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import {
  DEG, MATH_PALETA, at, br, pushAngleArc, pushAxes, pushBar, pushBoard, pushCurve, pushDot, pushGrid, pushPlate,
  sweep, type MathPaleta, type MathPlane,
} from './mathKit';
import type { MathPlaneKey } from './mathPlaneChapters';
import {
  hexRgba, paintFloorGrid, pushPolyline3D,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D da geometria plana (ângulos, medidas e
 * proporção). Os ângulos escritos na cena são medidos na figura desenhada
 * (`angleAt`), não copiados do texto: o "40°" do inscrito é recalculado a cada
 * posição do vértice, e é por isso que ele não muda enquanto o vértice anda.
 */

type P2 = [number, number];

export const angleAt = (V: P2, A: P2, B: P2) => {
  const a = Math.atan2(A[1] - V[1], A[0] - V[0]), b = Math.atan2(B[1] - V[1], B[0] - V[0]);
  let d = Math.abs(a - b) / DEG;
  if (d > 180) d = 360 - d;
  return d;
};
export const onR = (R: number, deg: number, c: P2 = [0, 0]): P2 => [c[0] + R * Math.cos(deg * DEG), c[1] + R * Math.sin(deg * DEG)];
export const midpoint = (A: P2, B: P2): P2 => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
export const centroid = (A: P2, B: P2, C: P2): P2 => [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
export const dist = (A: P2, B: P2) => Math.hypot(B[0] - A[0], B[1] - A[1]);
/** Complementares em que um é o triplo do outro menos 10°: x + (3x − 10) = 90. */
export const complementSolve = () => { const x = 100 / 4; return [x, 3 * x - 10] as const; };
export const polygonAngleSum = (n: number) => (n - 2) * 180;
export const regularInterior = (n: number) => polygonAngleSum(n) / n;
export const sidesFromExterior = (ext: number) => 360 / ext;
export const diagonals = (n: number) => (n * (n - 3)) / 2;
/**
 * Ângulo externo no vértice v, com sinal: o menor giro da direção de chegada
 * para a de saída. Sem normalizar, no vértice do octógono com chegada a 180° e
 * saída a −135° a cunha abria 315° no sentido horário e cobria as outras sete.
 */
export function exteriorTurn(prev: P2, v: P2, next: P2) {
  const din = Math.atan2(v[1] - prev[1], v[0] - prev[0]) / DEG, dout = Math.atan2(next[1] - v[1], next[0] - v[0]) / DEG;
  return ((dout - din + 540) % 360) - 180;
}
/** Desigualdade triangular: cada lado menor que a soma dos outros dois. */
export const triangleExists = (a: number, b: number, c: number) => a < b + c && b < a + c && c < a + b;
/** Ápice do triângulo de base [0, c] com lados a (da origem) e b (do outro extremo). */
export function apexFromSides(a: number, b: number, c: number): P2 | null {
  if (!triangleExists(a, b, c)) return null;
  const x = (a * a - b * b + c * c) / (2 * c);
  return [x, Math.sqrt(Math.max(0, a * a - x * x))];
}
/** Ápice da base [0, base] com ângulos de base α e β (graus). */
export function apexFromAngles(base: number, alpha: number, beta: number): P2 {
  const ta = Math.tan(alpha * DEG), tb = Math.tan(beta * DEG);
  const x = (base * tb) / (ta + tb);
  return [x, x * ta];
}
/** Encontro das retas PQ e RS. */
export function cross(P: P2, Q: P2, R: P2, S: P2): P2 {
  const d1: P2 = [Q[0] - P[0], Q[1] - P[1]], d2: P2 = [S[0] - R[0], S[1] - R[1]];
  const den = d1[0] * d2[1] - d1[1] * d2[0];
  const k = ((R[0] - P[0]) * d2[1] - (R[1] - P[1]) * d2[0]) / den;
  return [P[0] + d1[0] * k, P[1] + d1[1] * k];
}
export const arcLength = (R: number, rad: number) => R * rad;
export const sectorArea = (R: number, rad: number) => (R * R * rad) / 2;
/** Triângulo retângulo pelas projeções m e n da altura sobre a hipotenusa. */
export function fromProjections(m: number, n: number) {
  const a = m + n;
  return { a, h: Math.sqrt(m * n), b: Math.sqrt(a * n), c: Math.sqrt(a * m) };
}
/** Altura pela sombra, com raios paralelos (semelhança). */
export const heightByShadow = (shadow: number, refH: number, refShadow: number) => (shadow * refH) / refShadow;

/** Configurações dos ângulos na circunferência, com vértices nos pontos do desenho. */
export const CIRCLE = {
  R: 4,
  /** Cordas que se cruzam: arcos de 100° (40°→140°) e 60° (240°→300°). */
  chords: { P1: 40, P2: 140, Q1: 240, Q2: 300 },
  /** Secantes por um ponto externo no eixo x: arco maior 120° (120°→240°), menor 40° (−20°→20°). */
  secants: { near: 20, far: 120 },
  /** Quadrilátero inscrito com arcos AB 80, BC 90, CD 60, DA 130. */
  quad: { A: 200, B: 280, C: 10, D: 70 },
};
export function secantVertex(): P2 {
  const { R, secants } = CIRCLE;
  return cross(onR(R, secants.near), onR(R, secants.far), onR(R, -secants.near), onR(R, -secants.far));
}
export function quadAngles(dOut = 1) {
  const { R, quad } = CIRCLE;
  const A = onR(R, quad.A), B = onR(R, quad.B), C = onR(R, quad.C), D = onR(R * dOut, quad.D);
  return { A: angleAt(A, D, B), B: angleAt(B, A, C), C: angleAt(C, B, D), D: angleAt(D, C, A), pts: [A, B, C, D] as P2[] };
}

export function mathPlaneMetricsAt(
  key: MathPlaneKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'introPlana': return { primaryCoord: u, secondaryValue: complementSolve()[0], tertiaryValue: alt ? 180 : 65 };
    case 'angTriangulos': return { primaryCoord: u, secondaryValue: 50 + 70, tertiaryValue: triangleExists(3, 4, alt ? 8 : 6) ? 1 : 0 };
    case 'angPoligonos': return { primaryCoord: u, secondaryValue: polygonAngleSum(8), tertiaryValue: diagonals(sidesFromExterior(alt ? 72 : 24)) };
    case 'angCircunferencia': { const q = quadAngles(alt ? 1.35 : 1); return { primaryCoord: u, secondaryValue: q.A + q.C, tertiaryValue: q.B + q.D }; }
    case 'metricaPlana': return { primaryCoord: u, secondaryValue: sectorArea(6, Math.PI / 3), tertiaryValue: alt ? 8 * arcLength(20, Math.PI / 4) : sectorArea(20, Math.PI / 4) };
    case 'relacoesMetricas': { const r = fromProjections(9, 16); return { primaryCoord: u, secondaryValue: r.h, tertiaryValue: alt ? Math.atan(15 / 20) / DEG : r.b }; }
    case 'baricentro': return { primaryCoord: u, secondaryValue: centroid([0, 0], [6, 0], [3, 9])[1], tertiaryValue: alt ? 0 : 3 };
    default: return { primaryCoord: u, secondaryValue: heightByShadow(12, 2, 1.5), tertiaryValue: alt ? 5 / 3 : 180 * (25 / 9) };
  }
}

type Items = RenderItem3D[];
type Ctx = CanvasRenderingContext2D;

interface Scene {
  items: Items; ctx: Ctx; camera: Camera3D; p: MathPaleta;
  addLabel: (text: string, pos: Vec3, color: string, fontSize?: number) => void;
  reserve: (points: readonly Vec3[], pad?: number) => void;
  t: number; u: number; phase: number; alt: boolean;
  /** Movimento reduzido: a construção aparece completa, não num instante qualquer. */
  still: boolean;
}

const smooth = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const BOARD = { x0: -106, x1: 110, y0: -58, y1: 64 };

/**
 * Lousa ajustada à figura, com escala uniforme (ângulo reto precisa parecer
 * reto). Mesma regra da geometria analítica: a câmera amplia na razão em que
 * a lousa encolheu, com teto, para a figura não ocupar só um terço do palco.
 * Grade e eixos só onde a figura é dada em coordenadas.
 */
function sheet(s: Scene, xr: P2, yr: P2, cartesian = false): MathPlane {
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

const P = (pl: MathPlane, q: P2, z = 0): Vec3 => at(pl, q[0], q[1], z);
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  s.addLabel(text, [at(pl, q[0], q[1])[0] + dx, at(pl, q[0], q[1])[1] + dy, 4], color, size);
const seg = (s: Scene, pl: MathPlane, a: P2, b: P2, color: string, z = 3, thick = 2.6) =>
  pushBar(s.items, s.ctx, s.camera, P(pl, a, z), P(pl, b, z), color, thick);
const dash = (s: Scene, pl: MathPlane, a: P2, b: P2, color: string, z = 2) =>
  pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, a, z), P(pl, b, z)], hexRgba(color, 0.85), { width: 1.6, dashed: true, zBias: -5 });
const dot = (s: Scene, pl: MathPlane, q: P2, color: string, z = 5, r = 3.6) => pushDot(s.items, s.ctx, s.camera, P(pl, q, z), color, r, true);
/** Arco de ângulo com raio em unidades da figura e ângulos em graus. */
const arc = (s: Scene, pl: MathPlane, c: P2, r: number, a0: number, a1: number, color: string, z = 3, fill = 0.26) =>
  pushAngleArc(s.items, s.ctx, s.camera, P(pl, c, z), r * pl.s, a0 * DEG, a1 * DEG, color, fill);
/** Cunha de ângulo com corpo: é a peça que as demonstrações levam de um vértice a outro. */
function wedge(s: Scene, pl: MathPlane, c: P2, r: number, a0: number, a1: number, color: string, z = 4, alpha = 0.5) {
  const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 8));
  const poly: Vec3[] = [P(pl, c, z)];
  for (let i = 0; i <= n; i++) poly.push(P(pl, onR(r, a0 + ((a1 - a0) * i) / n, c), z));
  pushPlate(s.items, s.ctx, s.camera, poly, color, { alpha, depth: 2.4 });
}
const plate = (s: Scene, pl: MathPlane, poly: P2[], color: string, z = 1, alpha = 0.3, depth = 3) =>
  pushPlate(s.items, s.ctx, s.camera, poly.map(q => P(pl, q, z)), color, { alpha, depth });
const circlePts = (pl: MathPlane, c: P2, r: number, z = 2, a0 = 0, a1 = 360, n = 72): Vec3[] =>
  Array.from({ length: n + 1 }, (_, i) => P(pl, onR(r, a0 + ((a1 - a0) * i) / n, c), z));
const dirDeg = (A: P2, B: P2) => Math.atan2(B[1] - A[1], B[0] - A[0]) / DEG;
const lerp2 = (A: P2, B: P2, k: number): P2 => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const deg = (v: number, casas = 0) => `${br(v, casas)}°`;

// ───────────────────────── Introdução ─────────────────────────

function paintIntro(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-1, 10], [-1, 6.5]);
    const A: P2 = [2, 2], B: P2 = [7.5, 4];
    const target = dirDeg(A, B);
    for (const g of [-50, -20, 60, 95, 130]) dash(s, pl, onR(2.4, g + 180, A), onR(2.4, g, A), p.guide, 1);
    const ang = still ? target : (t * 28) % 180;
    const lit = Math.abs(ang - target) < 5;
    seg(s, pl, onR(lit ? 2 : 3, ang + 180, A), onR(lit ? 7.2 : 4.5, ang, A), lit ? p.ok : p.curve, 3, lit ? 3.2 : 2.4);
    dot(s, pl, A, p.point);
    dot(s, pl, B, lit ? p.ok : p.plate2);
    lab(s, pl, 'A', A, p.point, -6, 12);
    lab(s, pl, 'B', B, lit ? p.ok : p.plate2, 6, 12);
    lab(s, pl, lit ? 'única reta por A e B' : 'retas por A: infinitas', [7, 0.4], lit ? p.ok : p.guide, 0, 0, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [9, 6])]);
    return P(pl, B);
  }
  if (phase === 1 || phase === 2) {
    const pl = sheet(s, [-5, 5], [-3.2, 5]);
    const O: P2 = [0, 0];
    if (phase === 1) {
      const a = still ? 70 : sweep(t, 35, 145, 9);
      seg(s, pl, [-4.5, 0], [4.5, 0], p.curve);
      seg(s, pl, O, onR(4.2, a), p.curve2, 4);
      arc(s, pl, O, 1.6, 0, a, p.sen);
      arc(s, pl, O, 2.1, a, 180, p.cos);
      lab(s, pl, deg(a), onR(2.6, a / 2), p.sen, 0, 0, 13);
      lab(s, pl, deg(180 - a), onR(2.9, (a + 180) / 2), p.cos, 0, 0, 13);
      lab(s, pl, `${deg(a)} + ${deg(180 - a)} = 180°`, [0, -1.8], p.ok, 0, 0, 12.5);
      dot(s, pl, O, p.point, 5, 3);
      s.reserve([P(pl, [-4.5, 0]), P(pl, [4.5, 4.2])]);
      return P(pl, [-4, -1]);
    }
    const base = 15, b = still ? 70 : sweep(t, 45, 135, 9);
    seg(s, pl, onR(4.4, base + 180), onR(4.4, base), p.curve);
    seg(s, pl, onR(4.4, base + b + 180), onR(4.4, base + b), p.curve2, 4);
    arc(s, pl, O, 1.4, base, base + b, p.sen);
    arc(s, pl, O, 1.4, base + 180, base + b + 180, p.sen);
    arc(s, pl, O, 1.9, base + b, base + 180, p.cos, 3, 0.12);
    arc(s, pl, O, 1.9, base + b + 180, base + 360, p.cos, 3, 0.12);
    lab(s, pl, `a = ${deg(b)}`, onR(2.4, base + b / 2), p.sen, 0, 0, 12.5);
    lab(s, pl, `a′ = ${deg(b)}`, onR(2.5, base + 180 + b / 2), p.sen, 0, 0, 12.5);
    lab(s, pl, `b = ${deg(180 - b)}`, onR(2.9, base + b + (180 - b) / 2), p.cos, 0, 0, 11.5);
    dot(s, pl, O, p.point, 5, 3);
    s.reserve([P(pl, [-4.4, -3]), P(pl, [4.4, 4.4])]);
    return P(pl, O);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.5, 6], [-1.6, 5.4]);
    const O: P2 = [0, 0];
    const [x, y] = complementSolve();
    const a = x + 40 * (1 - smooth(u));
    const ok = Math.abs(a - x) < 0.5;
    seg(s, pl, O, [5.2, 0], p.curve);
    seg(s, pl, O, [0, 5], p.curve);
    seg(s, pl, O, onR(4.8, a), ok ? p.ok : p.curve2, 4);
    arc(s, pl, O, 1.7, 0, a, p.sen);
    arc(s, pl, O, 2.3, a, 90, p.cos);
    const r = 0.45;
    pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, [r, 0], 4), P(pl, [r, r], 4), P(pl, [0, r], 4)], p.guide, { width: 1.6, zBias: -6 });
    lab(s, pl, `x = ${deg(a)}`, onR(2.4, a / 2), p.sen, 18, 0, 12.5);
    lab(s, pl, deg(90 - a), onR(2.9, (a + 90) / 2), p.cos, 0, 0, 12.5);
    lab(s, pl, `3x − 10 = ${deg(3 * a - 10)}`, [4.4, 4.2], ok ? p.ok : p.alert, 0, 0, 12);
    lab(s, pl, ok ? `${deg(x)} + ${deg(y)} = 90°` : 'não fecha 90°', [4.4, 3.4], ok ? p.ok : p.alert, 0, 0, 11.5);
    s.reserve([P(pl, [0, 0]), P(pl, [5.2, 5])]);
    return P(pl, [4.5, -0.8]);
  }
  // Paralelas cortadas por transversal: a cunha de 65° viaja de um cruzamento ao outro.
  const pl = sheet(s, [-4, 6.5], [-1.4, 4.4]);
  const L: P2 = [0, 0], d = onR(1, 65), U: P2 = [d[0] * 3 / d[1], 3];
  seg(s, pl, [-4, 0], [6.5, 0], p.curve);
  seg(s, pl, [-4, 3], [6.5, 3], p.curve);
  seg(s, pl, lerp2(L, U, -0.4), lerp2(L, U, 1.4), p.curve2, 4);
  const k = smooth(u);
  if (!alt) {
    arc(s, pl, L, 0.9, 0, 65, p.sen, 3, 0.15);
    arc(s, pl, U, 0.9, 180, 245, p.sen, 3, 0.15);
    wedge(s, pl, lerp2(L, U, k), 0.9, 180 * k, 65 + 180 * k, p.sen, 6 + 10 * Math.sin(k * Math.PI));
    lab(s, pl, '65°', onR(1.4, 32, L), p.sen, 0, 0, 12.5);
    lab(s, pl, '65°', onR(1.7, 196, U), p.sen, 0, 0, 12.5);
    lab(s, pl, 'alternos internos', [3.6, 1.5], p.ok, 0, 0, 12);
  } else {
    arc(s, pl, L, 0.9, 0, 65, p.sen, 3, 0.15);
    arc(s, pl, U, 0.9, 245, 360, p.cos, 3, 0.15);
    wedge(s, pl, L, 0.9, 0, 65, p.sen, 6);
    wedge(s, pl, lerp2(U, L, k), 0.9, 245 - 180 * k, 360 - 180 * k, p.cos, 6 + 10 * Math.sin(k * Math.PI));
    lab(s, pl, '65°', onR(1.5, 25, L), p.sen, 0, 0, 12.5);
    lab(s, pl, '115°', onR(1.5, 300, U), p.cos, 0, 0, 12.5);
    lab(s, pl, k > 0.98 ? '65° + 115° = 180°' : 'colaterais internos', [-2.4, 1.5], p.ok, 0, 0, 12);
  }
  s.reserve([P(pl, [-4, 0]), P(pl, [6.5, 3])]);
  return P(pl, U);
}

// ───────────────────────── Ângulos em triângulos ─────────────────────────

function paintAngTriangulos(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0 || phase === 1) {
    const pl = sheet(s, [-1.2, 9.2], [-1, 6]);
    const A: P2 = [0, 0], B: P2 = [6, 0], C = apexFromAngles(6, 50, 70);
    plate(s, pl, [A, B, C], p.plate, 0, 0.18, 2);
    seg(s, pl, A, B, p.curve); seg(s, pl, B, C, p.curve); seg(s, pl, A, C, p.curve);
    const k = smooth(u);
    const lift = 6 + 10 * Math.sin(k * Math.PI);
    if (phase === 0) {
      dash(s, pl, [C[0] - 4, C[1]], [C[0] + 4, C[1]], p.guide, 3);
      arc(s, pl, C, 0.9, 230, 290, p.plate2, 3, 0.4);
      arc(s, pl, A, 0.9, 0, 50, p.sen, 3, 0.12);
      arc(s, pl, B, 0.9, 110, 180, p.cos, 3, 0.12);
      wedge(s, pl, lerp2(A, C, k), 0.9, 180 * k, 50 + 180 * k, p.sen, lift);
      wedge(s, pl, lerp2(B, C, k), 0.9, 110 + 180 * k, 180 + 180 * k, p.cos, lift);
      lab(s, pl, '50°', A, p.sen, 30, 10, 12);
      lab(s, pl, '70°', B, p.cos, -30, 10, 12);
      lab(s, pl, '60°', C, p.plate2, 0, -26, 12);
      lab(s, pl, k > 0.98 ? '50° + 60° + 70° = 180°' : 'paralela à base', [C[0], C[1] + 1.1], k > 0.98 ? p.ok : p.guide, 0, 0, 12);
    } else {
      // Externo em C, entre o prolongamento de AC e o lado CB.
      const ext = lerp2(A, C, 1.7);
      seg(s, pl, C, ext, p.curve2, 3, 2);
      arc(s, pl, C, 1, -70, 50, p.accent, 3, 0.14);
      arc(s, pl, A, 0.9, 0, 50, p.sen, 3, 0.12);
      arc(s, pl, B, 0.9, 110, 180, p.cos, 3, 0.12);
      wedge(s, pl, lerp2(A, C, k), 0.9, 0, 50, p.sen, lift);
      wedge(s, pl, lerp2(B, C, k), 0.9, 110 + 180 * k, 180 + 180 * k, p.cos, lift);
      lab(s, pl, '50°', A, p.sen, 30, 10, 12);
      lab(s, pl, '70°', B, p.cos, -30, 10, 12);
      lab(s, pl, '60°', C, p.plate2, -6, -28, 12);
      lab(s, pl, k > 0.98 ? 'externo = 50° + 70° = 120°' : 'externo', [C[0] + 2.6, C[1] - 0.4], p.accent, 0, 0, 12);
    }
    s.reserve([P(pl, A), P(pl, B), P(pl, [C[0], C[1] + 1])]);
    return P(pl, C);
  }
  if (phase === 2) {
    const pl = sheet(s, [-3, 7], [-1.2, 4.6]);
    const A: P2 = [0, 0], B: P2 = [6, 0];
    const x = still ? 1.5 : sweep(t, -2, 3, 10);
    const C: P2 = [x, 3];
    const ang = [angleAt(A, B, C), angleAt(B, A, C), angleAt(C, A, B)];
    const max = Math.max(...ang);
    const kind = Math.abs(max - 90) < 1.5 ? 'retângulo' : max > 90 ? 'obtusângulo' : 'acutângulo';
    const col = kind === 'retângulo' ? p.ok : kind === 'obtusângulo' ? p.alert : p.cos;
    plate(s, pl, [A, B, C], col, 0, 0.22, 2);
    seg(s, pl, A, B, p.curve); seg(s, pl, B, C, p.curve); seg(s, pl, A, C, p.curve);
    const verts: [P2, P2, P2][] = [[A, B, C], [B, C, A], [C, A, B]];
    verts.forEach(([V, X, Y], i) => {
      const a0 = dirDeg(V, X), a1 = dirDeg(V, Y);
      let lo = a0, hi = a1;
      if (((hi - lo + 360) % 360) > 180) [lo, hi] = [hi, lo];
      if (hi < lo) hi += 360;
      const big = ang[i] === max;
      arc(s, pl, V, 0.7, lo, hi, big ? col : p.guide, 3, big ? 0.35 : 0.12);
      lab(s, pl, deg(ang[i]), onR(1.3, (lo + hi) / 2, V), big ? col : p.guide, 0, 0, 11.5);
    });
    dot(s, pl, C, p.point);
    lab(s, pl, kind, [3, -0.8], col, 0, 0, 13);
    s.reserve([P(pl, [-2, 0]), P(pl, [6, 3])]);
    return P(pl, C);
  }
  // Existência: varetas 3 e 4 sobre uma base c.
  const pl = sheet(s, [-1, 9], [-1.4, 4.4]);
  const c = phase === 3 ? (still ? 5 : sweep(t, 0.6, 8.4, 11)) : alt ? 8 : 6;
  const A: P2 = [0, 0], B: P2 = [c, 0];
  const apex = apexFromSides(3, 4, c);
  let L: P2, R: P2;
  if (phase === 4) {
    const k = smooth(u);
    if (apex && !alt) {
      const ta = dirDeg(A, apex), tb = dirDeg(B, apex);
      L = onR(3, ta * k, A); R = onR(4, 180 + (tb - 180) * k, B);
    } else {
      L = onR(3, 40 * (1 - k), A); R = onR(4, 180 - 40 * (1 - k), B);
    }
  } else if (apex) { L = apex; R = apex; } else { L = [3, 0]; R = [c - 4, 0]; }
  const closes = !!apex && (phase === 3 || (!alt && smooth(u) > 0.98));
  seg(s, pl, A, B, p.curve, 2, 2.4);
  seg(s, pl, A, L, p.sen, 5, 3);
  seg(s, pl, B, R, p.cos, 7, 3);
  if (closes) plate(s, pl, [A, B, apex!], p.ok, 0, 0.2, 2);
  else if (!apex && c > 7) plate(s, pl, [[3, -0.15], [c - 4, -0.15], [c - 4, 0.15], [3, 0.15]], p.alert, 4, 0.5, 2);
  dot(s, pl, A, p.point, 5, 3); dot(s, pl, B, p.point, 5, 3);
  lab(s, pl, '3', lerp2(A, L, 0.5), p.sen, -10, 10, 12.5);
  lab(s, pl, '4', lerp2(B, R, 0.5), p.cos, 10, 10, 12.5);
  lab(s, pl, `c = ${br(c, 1)}`, [c / 2, 0], p.curve, 0, -14, 12.5);
  const verdict = apex ? (phase === 4 && smooth(u) < 0.98 ? '3 + 4 = 7 > 6' : 'fecha') : c >= 7 ? `3 + 4 = 7 ≤ ${br(c, 1)}` : `4 − 3 = 1 ≥ ${br(c, 1)}`;
  lab(s, pl, verdict, [4.5, 3.6], apex ? p.ok : p.alert, 0, 0, 13);
  if (phase === 4 && alt) lab(s, pl, 'falta 1', [3.5, 0], p.alert, 0, 16, 12);
  s.reserve([P(pl, [0, 0]), P(pl, [Math.max(c, 7), 3])]);
  return P(pl, B);
}

// ───────────────────────── Ângulos em polígonos ─────────────────────────

const regular = (n: number, R: number, off = -90 - 180 / n): P2[] => Array.from({ length: n }, (_, i) => onR(R, off + (360 * i) / n));

function outline(s: Scene, pl: MathPlane, V: P2[], color: string, thick = 2.6) {
  V.forEach((q, i) => seg(s, pl, q, V[(i + 1) % V.length], color, 3, thick));
}

function paintAngPoligonos(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 4) {
    const n = alt ? 5 : 15;
    const pl = sheet(s, [-6.2, 6.2], [-5.2, 5.2]);
    const V = regular(n, 4.6);
    plate(s, pl, V, p.plate, 0, 0.14, 2);
    outline(s, pl, V, p.curve, 2.2);
    const pairs: [number, number][] = [];
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) pairs.push([i, j]);
    const shown = Math.round(pairs.length * smooth(u));
    pairs.slice(0, shown).forEach(([i, j]) => pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, V[i], 4), P(pl, V[j], 4)], hexRgba(p.curve2, 0.75), { width: 1.2, zBias: -4 }));
    // Externo no primeiro vértice: entre o prolongamento do lado anterior e o lado seguinte.
    const v0 = V[0], din = dirDeg(V[n - 1], v0), dout = dirDeg(v0, V[1]);
    seg(s, pl, v0, onR(1.8, din, v0), p.guide, 3, 1.6);
    arc(s, pl, v0, 1.2, din, dout, p.accent, 4, 0.4);
    lab(s, pl, deg(360 / n), onR(2, (din + dout) / 2, v0), p.accent, 10, 0, 12.5);
    lab(s, pl, `n = 360° / ${360 / n}° = ${n}`, [0, 0.7], p.plate2, 0, 0, 12.5);
    lab(s, pl, `D = ${shown}`, [0, -0.7], p.curve2, 0, 0, 13);
    s.reserve([P(pl, [-4.6, -4.6]), P(pl, [4.6, 4.6])]);
    return P(pl, v0);
  }
  const pl = sheet(s, [-6.4, 6.4], [-5.3, 5.3]);
  const n = 8, V = regular(n, 4.4);
  if (phase === 0) {
    const shown = Math.min(6, Math.floor(u * 6.99));
    const cols = [p.plate, p.plate2, p.plate3];
    for (let i = 0; i < 6; i++) {
      if (i < shown) plate(s, pl, [V[0], V[i + 1], V[i + 2]], cols[i % 3], 1 + i * 0.6, 0.32, 2);
    }
    outline(s, pl, V, p.curve);
    for (let j = 2; j <= Math.min(6, shown + 1); j++) if (j < n - 1) seg(s, pl, V[0], V[j], p.curve2, 5, 1.8);
    dot(s, pl, V[0], p.point);
    lab(s, pl, `${shown} × 180° = ${(shown * 180).toLocaleString('pt-BR')}°`, [0, 0], p.ok, 0, 0, 13);
    lab(s, pl, 'partida', V[0], p.point, 0, -14, 11.5);
    s.reserve([P(pl, [-4.4, -4.4]), P(pl, [4.4, 4.4])]);
    return P(pl, V[0]);
  }
  if (phase === 1) {
    plate(s, pl, V, p.plate, 0, 0.16, 2);
    outline(s, pl, V, p.curve);
    const lit = still ? n : Math.floor((t * 1.6) % (n + 3));
    V.forEach((v, i) => {
      if (i >= lit) return;
      const a0 = dirDeg(v, V[(i + 1) % n]), a1 = dirDeg(v, V[(i + n - 1) % n]);
      const hi = a1 < a0 ? a1 + 360 : a1;
      arc(s, pl, v, 0.85, a0, hi, p.sen, 4, 0.34);
    });
    lab(s, pl, `1.080° / 8 = ${deg(regularInterior(8))}`, [0, 0], p.sen, 0, 0, 13);
    lab(s, pl, '135°', V[2], p.sen, -30, 0, 11.5);
    s.reserve([P(pl, [-4.4, -4.4]), P(pl, [4.4, 4.4])]);
    return P(pl, V[2]);
  }
  if (phase === 2) {
    outline(s, pl, V, hexRgba(p.curve, 0.6), 2);
    const k = smooth(u);
    const cols = [p.sen, p.cos, p.plate2, p.accent];
    for (let i = 0; i < n; i++) {
      const v = V[i], din = dirDeg(V[(i + n - 1) % n], v), dout = dirDeg(v, V[(i + 1) % n]);
      const turn = exteriorTurn(V[(i + n - 1) % n], v, V[(i + 1) % n]);
      dash(s, pl, v, onR(1.3, din, v), p.guide, 2);
      wedge(s, pl, lerp2(v, [0, 0], k), 1.2, din, din + turn, cols[i % 4], 4 + 8 * Math.sin(k * Math.PI), 0.55);
    }
    lab(s, pl, k > 0.98 ? '8 × 45° = 360°' : 'externo: 45°', [0, -2.6], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-4.4, -4.4]), P(pl, [4.4, 4.4])]);
    return P(pl, [0, 0]);
  }
  // Diagonais, vértice a vértice: a que já foi traçada pela outra ponta fica marcada como repetida.
  outline(s, pl, V, p.curve);
  const upto = still ? n : Math.min(n, Math.floor(u * (n + 0.99)));
  let strokes = 0;
  const seen = new Set<string>();
  for (let i = 0; i < upto; i++) {
    for (let d = 2; d <= n - 2; d++) {
      const j = (i + d) % n, key = [Math.min(i, j), Math.max(i, j)].join('-');
      const repeat = seen.has(key);
      seen.add(key);
      strokes++;
      pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, V[i], 4), P(pl, V[j], 4)], repeat ? hexRgba(p.alert, 0.55) : p.curve2, { width: repeat ? 1 : 1.8, dashed: repeat, zBias: -4 });
    }
  }
  if (upto > 0) dot(s, pl, V[upto - 1], p.point);
  lab(s, pl, `${strokes} traços`, [0, 0.8], p.curve2, 0, 0, 12.5);
  lab(s, pl, `D = ${seen.size}`, [0, -0.6], p.ok, 0, 0, 13);
  s.reserve([P(pl, [-4.4, -4.4]), P(pl, [4.4, 4.4])]);
  return P(pl, V[0]);
}

// ───────────────────────── Ângulos na circunferência ─────────────────────────

function ring(s: Scene, pl: MathPlane, R: number, color: string) {
  plate(s, pl, Array.from({ length: 64 }, (_, i) => onR(R, (360 * i) / 64)), color, -1, 0.1, 2);
  pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], R, 3), color, { width: 2.4 });
}
/** Arco do ângulo em V entre VA e VB, pelo lado de dentro (menor que 180°). */
function vertexArc(s: Scene, pl: MathPlane, V: P2, A: P2, B: P2, r: number, color: string, fill = 0.3) {
  let a0 = dirDeg(V, A), a1 = dirDeg(V, B);
  if (((a1 - a0 + 360) % 360) > 180) [a0, a1] = [a1, a0];
  if (a1 < a0) a1 += 360;
  arc(s, pl, V, r, a0, a1, color, 4, fill);
  return (a0 + a1) / 2;
}

function paintAngCircunferencia(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const R = CIRCLE.R;
  const pl = sheet(s, phase === 3 || phase === 4 ? [-5.2, 9.6] : [-6.6, 6.6], [-5.2, 5.2]);
  ring(s, pl, R, p.curve2);
  const O: P2 = [0, 0];
  if (phase === 0 || phase === 1) {
    const [a0, a1] = phase === 0 ? [230, 310] : [180, 360];
    const A = onR(R, a0), B = onR(R, a1);
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, a0, a1, 30), p.accent, { width: 4.2 });
    const phi = still ? 90 : phase === 0 ? sweep(t, -10, 190, 10) : sweep(t, 20, 160, 9);
    const V = onR(R, phi);
    seg(s, pl, V, A, p.curve, 4, 2.2); seg(s, pl, V, B, p.curve, 4, 2.2);
    const ang = angleAt(V, A, B);
    const mid = vertexArc(s, pl, V, A, B, 0.9, phase === 0 ? p.sen : p.ok);
    lab(s, pl, deg(ang), onR(1.7, mid, V), phase === 0 ? p.sen : p.ok, 0, 0, 13);
    dot(s, pl, V, p.point);
    if (phase === 0) {
      seg(s, pl, O, A, p.cos, 3, 2); seg(s, pl, O, B, p.cos, 3, 2);
      arc(s, pl, O, 1, a0, a1, p.cos, 3, 0.3);
      lab(s, pl, `central ${deg(angleAt(O, A, B))}`, [0, -1.6], p.cos, 0, 0, 12);
      lab(s, pl, 'arco 80°', onR(R, 270), p.accent, 0, -16, 12);
    } else {
      seg(s, pl, A, B, p.cos, 3, 2);
      lab(s, pl, 'diâmetro: arco 180°', [0, -2], p.cos, 0, 0, 12);
    }
    dot(s, pl, A, p.plate2, 5, 3); dot(s, pl, B, p.plate2, 5, 3);
    s.reserve([P(pl, [-R, -R]), P(pl, [R, R])]);
    return P(pl, V);
  }
  if (phase === 2) {
    const rot = still ? 0 : t * 9;
    const { P1, P2, Q1, Q2 } = CIRCLE.chords;
    const [a, b, c, d] = [P1, P2, Q1, Q2].map(g => onR(R, g + rot));
    const X = cross(a, c, b, d);
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, P1 + rot, P2 + rot, 30), p.sen, { width: 4.2 });
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, Q1 + rot, Q2 + rot, 20), p.cos, { width: 4.2 });
    seg(s, pl, a, c, p.curve, 4, 2.2); seg(s, pl, b, d, p.curve, 4, 2.2);
    const mid = vertexArc(s, pl, X, a, b, 0.8, p.ok, 0.35);
    lab(s, pl, deg(angleAt(X, a, b)), onR(1.5, mid, X), p.ok, 0, 0, 13);
    lab(s, pl, 'arco 100°', onR(R + 0.9, 90 + rot), p.sen, 0, 0, 12);
    lab(s, pl, 'arco 60°', onR(R + 0.9, 270 + rot), p.cos, 0, 0, 12);
    dot(s, pl, X, p.point, 6, 3.2);
    s.reserve([P(pl, [-R, -R]), P(pl, [R, R])]);
    return P(pl, X);
  }
  if (phase === 3) {
    const E = secantVertex();
    const { near, far } = CIRCLE.secants;
    const N1 = onR(R, near), F1 = onR(R, far), N2 = onR(R, -near), F2 = onR(R, -far);
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, far, 360 - far, 40), p.sen, { width: 4.2 });
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, -near, near, 14), p.cos, { width: 4.2 });
    seg(s, pl, E, F1, p.curve, 4, 2.2); seg(s, pl, E, F2, p.curve, 4, 2.2);
    const k = (t * 0.22) % 1;
    dot(s, pl, lerp2(E, F1, k), p.accent, 6, 2.6); dot(s, pl, lerp2(E, F2, k), p.accent, 6, 2.6);
    const mid = vertexArc(s, pl, E, F1, F2, 1.3, p.ok, 0.35);
    lab(s, pl, deg(angleAt(E, F1, F2)), onR(2.2, mid, E), p.ok, 0, 0, 13);
    lab(s, pl, 'arco 120°', onR(R + 0.9, 180), p.sen, -16, 0, 12);
    lab(s, pl, 'arco 40°', onR(R - 1.1, 0), p.cos, 0, 0, 11.5);
    for (const q of [N1, N2, F1, F2]) dot(s, pl, q, p.plate2, 5, 2.6);
    dot(s, pl, E, p.point);
    s.reserve([P(pl, [-R, -R]), P(pl, [E[0], R])]);
    return P(pl, E);
  }
  const out = alt ? 1 + 0.35 * smooth(u) : 1;
  const q = quadAngles(out);
  const [A, , , D] = q.pts;
  plate(s, pl, q.pts, alt ? p.alert : p.ok, 0, 0.2, 2);
  outline(s, pl, q.pts, p.curve, 2.4);
  const names = ['A', 'B', 'C', 'D'], vals = [q.A, q.B, q.C, q.D];
  const cols = [p.sen, p.cos, p.sen, p.cos];
  q.pts.forEach((V, i) => {
    const mid = vertexArc(s, pl, V, q.pts[(i + 3) % 4], q.pts[(i + 1) % 4], 0.7, cols[i], 0.3);
    lab(s, pl, `${names[i]} = ${deg(vals[i])}`, onR(1.5, mid, V), cols[i], 0, 0, 11.5);
  });
  const glow = alongPath([...q.pts, A].map(v => P(pl, v, 5)), (t * 0.12) % 1);
  pushDot(s.items, s.ctx, s.camera, glow, p.accent, 2.6, true);
  lab(s, pl, `A + C = ${deg(q.A + q.C)}`, [7.6, 0.6], alt && out > 1.05 ? p.alert : p.ok, 0, 0, 12.5);
  lab(s, pl, `B + D = ${deg(q.B + q.D)}`, [7.6, -0.6], alt && out > 1.05 ? p.alert : p.ok, 0, 0, 12.5);
  s.reserve([P(pl, [-R, -R]), P(pl, [R, R]), P(pl, D)]);
  return P(pl, D);
}

// ───────────────────────── Geometria métrica ─────────────────────────

function paintMetrica(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const R = 3, C = 2 * Math.PI * R;
    const pl = sheet(s, [-4, 23.5], [-2.4, 7]);
    const th = (still ? 1 : u) * 2 * Math.PI;
    const cx = R * th, ctr: P2 = [cx, R];
    seg(s, pl, [-3.5, 0], [23, 0], p.guide, 1, 1.6);
    if (th > 0.01) seg(s, pl, [0, 0], [cx, 0], p.accent, 3, 3.4);
    // O que ainda não tocou o chão continua no aro: do ponto de contato, no sentido de rolar.
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, ctr, R, 4, -90, 270 - th / DEG, 60), p.curve2, { width: 2.4 });
    if (th > 0.01) pushCurve(s.items, s.ctx, s.camera, circlePts(pl, ctr, R, 4, 270 - th / DEG, 270, 30), p.accent, { width: 3.6 });
    for (let i = 0; i < 6; i++) seg(s, pl, ctr, onR(R, -90 - th / DEG + i * 60, ctr), hexRgba(p.guide, 0.8), 3, 1.2);
    dot(s, pl, onR(R, -90 - th / DEG, ctr), p.point, 6, 3.2);
    seg(s, pl, [C, -0.4], [C, 0.4], p.alert, 4, 1.6);
    lab(s, pl, `2π · 3 ≈ ${br(C, 2)}`, [C, 0], p.alert, 0, -16, 12.5);
    lab(s, pl, `já no chão: ${br(cx, 2)}`, [Math.max(2.5, cx / 2), 0], p.accent, 0, 14, 11.5);
    s.reserve([P(pl, [0, 0]), P(pl, [C, 2 * R])]);
    return P(pl, ctr);
  }
  if (phase === 1) {
    const R = 3;
    const pl = sheet(s, [-4.4, 6.4], [-3.8, 6.4]);
    const O: P2 = [0, 0];
    ring(s, pl, R, p.curve2);
    const k = smooth(u);
    const wrap = k * 1; // radianos já enrolados
    const end = onR(R, wrap / DEG);
    const tang: P2 = [-Math.sin(wrap), Math.cos(wrap)];
    const rest = 1 - wrap;
    if (wrap > 0.005) pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, 0, wrap / DEG, 24), p.accent, { width: 4.4 });
    if (rest > 0.005) seg(s, pl, end, [end[0] + tang[0] * R * rest, end[1] + tang[1] * R * rest], p.accent, 5, 3.2);
    seg(s, pl, O, [R, 0], p.cos, 3, 2.2);
    seg(s, pl, O, end, p.cos, 3, 2.2);
    if (wrap > 0.02) arc(s, pl, O, 1, 0, wrap / DEG, p.sen, 3, 0.35);
    lab(s, pl, 'R', [R / 2, 0], p.cos, 0, -12, 12.5);
    lab(s, pl, 'fio = R', end, p.accent, 22, 12, 12);
    lab(s, pl, k > 0.98 ? '1 rad ≈ 57,3°' : deg(wrap / DEG, 1), onR(1.6, wrap / DEG / 2), p.sen, 16, 0, 12.5);
    s.reserve([P(pl, [-R, -R]), P(pl, [R, R + 2])]);
    return P(pl, end);
  }
  if (phase === 2) {
    const R = 6;
    const pl = sheet(s, [-1.2, 8.4], [-1.4, 6.6]);
    const O: P2 = [0, 0];
    const a = 60 * smooth(u);
    const poly: P2[] = [O, ...Array.from({ length: 13 }, (_, i) => onR(R, (a * i) / 12))];
    if (a > 0.5) plate(s, pl, poly, p.plate, 0, 0.32, 4);
    seg(s, pl, O, [R, 0], p.cos, 4, 2.4);
    seg(s, pl, O, onR(R, a), p.cos, 4, 2.4);
    if (a > 0.5) pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 5, 0, a, 24), p.accent, { width: 4.2 });
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 1, a, 90, 24), hexRgba(p.guide, 0.6), { width: 1.4, dashed: true });
    if (a > 0.5) arc(s, pl, O, 1.1, 0, a, p.sen, 5, 0.35);
    const rad = a * DEG;
    lab(s, pl, `${deg(a)}`, onR(1.8, a / 2), p.sen, 0, 0, 12.5);
    lab(s, pl, `L = ${br(arcLength(R, rad), 2)}`, onR(R, a / 2), p.accent, 34, 0, 12.5);
    lab(s, pl, `A = ${br(sectorArea(R, rad), 2)}`, onR(3.8, a / 2), p.plate, 0, -16, 12.5);
    lab(s, pl, 'R = 6', [3, 0], p.cos, 0, -12, 12);
    s.reserve([P(pl, O), P(pl, [R, R * 0.87])]);
    return P(pl, onR(R, a));
  }
  if (phase === 3) {
    const R = 4;
    const pl = sheet(s, [-5.6, 5.6], [-1.8, 5.4]);
    const O: P2 = [0, 0];
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, R, 3, 0, 180, 60), p.curve2, { width: 2.6 });
    seg(s, pl, [-R - 0.6, 0], [R + 0.6, 0], p.guide, 2, 1.4);
    const marks: [number, string][] = [[0, '0'], [30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'], [120, '2π/3'], [135, '3π/4'], [150, '5π/6'], [180, 'π']];
    const a = still ? 60 : sweep(t, 0, 180, 12);
    let near = marks[0];
    for (const m of marks) if (Math.abs(m[0] - a) < Math.abs(near[0] - a)) near = m;
    for (const [g, name] of marks) {
      const hit = g === near[0] && Math.abs(g - a) < 4;
      seg(s, pl, onR(R - 0.35, g), onR(R + 0.35, g), hit ? p.accent : p.guide, 4, hit ? 2.4 : 1.4);
      if (g === 0 || g === 90 || g === 180 || hit) lab(s, pl, name, onR(R + 1, g), hit ? p.accent : p.guide, 0, 0, hit ? 13 : 11.5);
    }
    seg(s, pl, O, onR(R - 0.2, a), p.point, 5, 2.4);
    arc(s, pl, O, 1, 0, Math.max(0.5, a), p.sen, 3, 0.3);
    lab(s, pl, `${deg(a)} = ${br(a * Math.PI / 180, 2)} rad`, [0, -1], p.sen, 0, 0, 12.5);
    s.reserve([P(pl, [-R, 0]), P(pl, [R, R])]);
    return P(pl, onR(R, a));
  }
  // Pizza de raio 20 em oito fatias de 45°.
  const R = 20;
  const pl = sheet(s, [-27, 27], [-23, 23]);
  const k = smooth(u);
  const cols = [p.plate, p.plate2];
  for (let i = 0; i < 8; i++) {
    const a0 = i * 45, a1 = a0 + 45;
    const lift = !alt && i === 1 ? k : 0;
    const c = onR(4 * lift, a0 + 22.5);
    const poly: P2[] = [c, ...Array.from({ length: 9 }, (_, j) => onR(R, a0 + (45 * j) / 8, c))];
    plate(s, pl, poly, cols[i % 2], 1 + 12 * lift, !alt && i === 1 ? 0.5 : 0.24, 3);
  }
  if (!alt) {
    lab(s, pl, `400 · (π/4) / 2 = 50π ≈ ${br(sectorArea(R, Math.PI / 4), 2)} cm²`, [0, -23], p.plate2, 0, 0, 12);
    lab(s, pl, '45°', onR(10, 67.5), p.point, 0, 0, 12.5);
  } else {
    const n = still ? 8 : Math.max(1, Math.ceil(8 * u));
    for (let i = 0; i < n; i++) pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], R, 6, i * 45 + 1, i * 45 + 44, 12), p.accent, { width: 4.4 });
    lab(s, pl, `${n} × 5π = ${5 * n}π ≈ ${br(n * arcLength(R, Math.PI / 4), 2)} cm`, [0, -23], p.accent, 0, 0, 12.5);
  }
  s.reserve([P(pl, [-R, -R]), P(pl, [R, R])]);
  return P(pl, onR(R, 67.5));
}

// ───────────────────────── Triângulo retângulo ─────────────────────────

function paintTrianguloRetangulo(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const H0: P2 = [0, 0], H1: P2 = [25, 0], V: P2 = [9, 12], F: P2 = [9, 0];
  const rt = fromProjections(9, 16);
  const tri = (pl: MathPlane, z = 0) => {
    plate(s, pl, [H0, H1, V], p.plate, z, 0.16, 2);
    seg(s, pl, H0, H1, p.curve); seg(s, pl, H0, V, p.curve); seg(s, pl, V, H1, p.curve);
  };
  const rightAt = (pl: MathPlane, C: P2, a: P2, b: P2, size: number) => {
    const ua = [(a[0] - C[0]) / dist(C, a), (a[1] - C[1]) / dist(C, a)], ub = [(b[0] - C[0]) / dist(C, b), (b[1] - C[1]) / dist(C, b)];
    const q1: P2 = [C[0] + ua[0] * size, C[1] + ua[1] * size], q3: P2 = [C[0] + ub[0] * size, C[1] + ub[1] * size];
    const q2: P2 = [q1[0] + ub[0] * size, q1[1] + ub[1] * size];
    pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, q1, 5), P(pl, q2, 5), P(pl, q3, 5)], p.guide, { width: 1.5, zBias: -6 });
  };
  if (phase === 0) {
    const pl = sheet(s, [-6, 31], [-4, 15]);
    const k = still ? 1 : 0.5 - 0.5 * Math.cos(t * 0.9);
    const L: P2[] = [H0, F, V].map(q => [q[0] - 3.5 * k, q[1]] as P2);
    const Rr: P2[] = [F, H1, V].map(q => [q[0] + 3.5 * k, q[1]] as P2);
    plate(s, pl, L, p.sen, 2 + 8 * k, 0.4, 3);
    plate(s, pl, Rr, p.cos, 2 + 8 * k, 0.4, 3);
    if (k > 0.05) { plate(s, pl, [H0, H1, V], p.plate, -2, 0.12, 2); }
    seg(s, pl, H0, H1, p.curve, 0, 2);
    rightAt(pl, V, H0, H1, 1.4);
    lab(s, pl, '15', lerp2(H0, V, 0.5), p.sen, -14, 10, 12.5);
    lab(s, pl, '20', lerp2(V, H1, 0.5), p.cos, 14, 10, 12.5);
    lab(s, pl, 'm = 9', [4.5, 0], p.sen, 0, -14, 12);
    lab(s, pl, 'n = 16', [17, 0], p.cos, 0, -14, 12);
    lab(s, pl, `h = ${br(rt.h, 0)}`, [9, 6], p.plate2, 0, 0, 12.5);
    s.reserve([P(pl, [-3.5, 0]), P(pl, [28.5, 12])]);
    return P(pl, V);
  }
  if (phase === 1) {
    const pl = sheet(s, [-5, 27], [-14, 14]);
    tri(pl);
    seg(s, pl, V, F, p.plate2, 4, 2.4);
    rightAt(pl, F, H1, V, 1.2);
    const lift = 1 + 8 * smooth(u);
    plate(s, pl, [[-3, 0], [9, 0], [9, -12], [-3, -12]], p.sen, lift, 0.42, 4);
    plate(s, pl, [[9, 0], [25, 0], [25, -9], [9, -9]], p.cos, lift, 0.42, 4);
    lab(s, pl, `h² = ${br(rt.h ** 2, 0)}`, [3, -6], p.sen, 0, 0, 13);
    lab(s, pl, `9 · 16 = ${9 * 16}`, [17, -4.5], p.cos, 0, 0, 13);
    lab(s, pl, 'h = 12', [9, 6], p.plate2, 18, 0, 12);
    s.reserve([P(pl, [-3, -12]), P(pl, [25, 12])]);
    return P(pl, F);
  }
  if (phase === 2) {
    const pl = sheet(s, [-3, 39], [-27, 30]);
    tri(pl);
    seg(s, pl, V, F, hexRgba(p.plate2, 0.7), 4, 1.6);
    dash(s, pl, F, [9, -25], p.guide, 3);
    const lift = 1 + 10 * smooth(u);
    plate(s, pl, [V, H1, [37, 16], [21, 28]], p.cos, lift, 0.42, 4);
    plate(s, pl, [[9, 0], [25, 0], [25, -25], [9, -25]], p.cos, lift, 0.42, 4);
    plate(s, pl, [[0, 0], [9, 0], [9, -25], [0, -25]], p.plate, 0, 0.1, 2);
    lab(s, pl, `20² = ${br(rt.b ** 2, 0)}`, [23, 14], p.cos, 0, 0, 13);
    lab(s, pl, `25 · 16 = ${25 * 16}`, [17, -12.5], p.cos, 0, 0, 13);
    lab(s, pl, 'n = 16', [17, 0], p.plate2, 0, 12, 11.5);
    s.reserve([P(pl, [0, -25]), P(pl, [37, 28])]);
    return P(pl, H1);
  }
  if (phase === 3) {
    const pl = sheet(s, [-14, 39], [-27, 30]);
    tri(pl);
    const k = smooth(u);
    plate(s, pl, [H0, V, [-3, 21], [-12, 9]], p.sen, 2, 0.45 * (1 - k) + 0.06, 4);
    plate(s, pl, [V, H1, [37, 16], [21, 28]], p.cos, 2, 0.45 * (1 - k) + 0.06, 4);
    plate(s, pl, [[0, 0], [25, 0], [25, -25], [0, -25]], p.plate, 0, 0.08, 2);
    const fill = 25 * k;
    if (fill > 0.2) {
      plate(s, pl, [[0, -25], [25, -25], [25, -25 + fill * (225 / 625)], [0, -25 + fill * (225 / 625)]], p.sen, 3, 0.5, 4);
      if (fill * (225 / 625) < fill) plate(s, pl, [[0, -25 + fill * (225 / 625)], [25, -25 + fill * (225 / 625)], [25, -25 + fill], [0, -25 + fill]], p.cos, 3, 0.5, 4);
    }
    lab(s, pl, '225', [-4.5, 10.5], p.sen, 0, 0, 13);
    lab(s, pl, '400', [23, 14], p.cos, 0, 0, 13);
    lab(s, pl, k > 0.98 ? '225 + 400 = 625' : `${br(625 * k, 0)}`, [12.5, -12.5], p.ok, 0, 0, 13.5);
    s.reserve([P(pl, [-12, -25]), P(pl, [37, 28])]);
    return P(pl, [12.5, -25]);
  }
  if (!alt) {
    const pl = sheet(s, [-3, 28], [-27, 14]);
    tri(pl);
    seg(s, pl, V, F, hexRgba(p.plate2, 0.7), 4, 1.6);
    const pulse = still ? 1 : 0.5 + 0.5 * Math.sin(t * 1.6);
    plate(s, pl, [[0, 0], [9, 0], [9, -25], [0, -25]], p.sen, 1 + 6 * pulse, 0.42, 4);
    plate(s, pl, [[9, 0], [25, 0], [25, -25], [9, -25]], p.cos, 1 + 6 * (1 - pulse), 0.42, 4);
    lab(s, pl, '25 · 9 = 225', [4.5, -12.5], p.sen, 0, 0, 12);
    lab(s, pl, '25 · 16 = 400', [17, -12.5], p.cos, 0, 0, 12.5);
    lab(s, pl, `c = ${br(rt.c, 0)}`, lerp2(H0, V, 0.5), p.sen, -18, 10, 13);
    lab(s, pl, `b = ${br(rt.b, 0)}`, lerp2(V, H1, 0.5), p.cos, 18, 10, 13);
    s.reserve([P(pl, [0, -25]), P(pl, [25, 12])]);
    return P(pl, V);
  }
  const pl = sheet(s, [-3, 28], [-4, 15]);
  tri(pl);
  rightAt(pl, V, H0, H1, 1.4);
  const ang = angleAt(H1, H0, V);
  const grow = smooth(u);
  arc(s, pl, H1, 4, 180 - ang * grow, 180, p.accent, 4, 0.35);
  seg(s, pl, H0, V, p.sen, 5, 3.2);
  seg(s, pl, V, H1, p.cos, 5, 3.2);
  lab(s, pl, 'oposto 15', lerp2(H0, V, 0.5), p.sen, -24, 10, 12);
  lab(s, pl, 'adjacente 20', lerp2(V, H1, 0.5), p.cos, 26, 10, 12);
  lab(s, pl, `${deg(ang * grow, 2)}`, onR(6, 180 - ang / 2, H1), p.accent, -10, 0, 13);
  lab(s, pl, 'tg = 15 / 20 = 0,75', [12.5, -2.6], p.accent, 0, 0, 12.5);
  s.reserve([P(pl, H0), P(pl, [25, 12])]);
  return P(pl, H1);
}

// ───────────────────────── Ponto médio e baricentro ─────────────────────────

function paintBaricentro(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const A: P2 = [0, 0], B: P2 = [6, 0], C: P2 = [3, 9];
  const G = centroid(A, B, C), M = midpoint(A, B), N = midpoint(B, C), K = midpoint(A, C);
  if (phase === 4) {
    const pl = sheet(s, [-3, 9], [-2, 10], true);
    const pivot = alt ? M : G;
    // Placa num pino: em G ela balança e para; fora de G o peso de C a derruba.
    const tilt = alt ? 38 * smooth(u) : (still ? 0 : 10 * Math.cos(t * 2.4) * Math.exp(-((t % 7) * 0.55)));
    const zTop = 16;
    const rot = (q: P2): Vec3 => {
      const dy = q[1] - pivot[1];
      return [at(pl, q[0], 0)[0], at(pl, 0, pivot[1] + dy * Math.cos(tilt * DEG))[1], zTop - dy * pl.s * Math.sin(tilt * DEG)];
    };
    pushPlate(s.items, s.ctx, s.camera, [A, B, C].map(rot), alt ? p.alert : p.ok, { alpha: 0.45, depth: 3 });
    pushBar(s.items, s.ctx, s.camera, P(pl, pivot, -12), P(pl, pivot, zTop - 1.5), p.guide, 2.2);
    pushDot(s.items, s.ctx, s.camera, P(pl, pivot, zTop + 2), p.point, 3.4, true);
    if (alt) {
      pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, G, 3), P(pl, M, 3)], hexRgba(p.guide, 0.8), { width: 1.4, dashed: true, zBias: -5 });
      dot(s, pl, G, p.ok, 3, 2.6);
      lab(s, pl, 'G(3, 3)', G, p.ok, 26, 0, 11.5);
    }
    lab(s, pl, alt ? 'pino em (3, 0): tomba' : 'pino em G(3, 3)', [3, -1.2], alt ? p.alert : p.ok, 0, 0, 12.5);
    s.reserve([P(pl, A), P(pl, [6, 9])]);
    return P(pl, pivot);
  }
  const pl = sheet(s, [-2.5, 8.5], [-1.5, 10], true);
  plate(s, pl, [A, B, C], p.plate, 0, 0.16, 2);
  seg(s, pl, A, B, p.curve); seg(s, pl, B, C, p.curve); seg(s, pl, A, C, p.curve);
  for (const [q, name, dx] of [[A, 'A(0, 0)', -26], [B, 'B(6, 0)', 26], [C, 'C(3, 9)', 30]] as const) {
    dot(s, pl, q, p.point, 5, 3.2);
    lab(s, pl, name, q, p.point, dx, q[1] > 1 ? 0 : -12, 11.5);
  }
  if (phase === 0) {
    const k = smooth(u);
    for (const [X, Y, Q, name, dx, dy] of [[A, B, M, 'M(3, 0)', 0, 14], [B, C, N, '(4,5; 4,5)', 38, 0]] as const) {
      dot(s, pl, lerp2(X, Q, k), p.sen, 7, 2.8);
      dot(s, pl, lerp2(Y, Q, k), p.cos, 7, 2.8);
      if (k > 0.98) { dot(s, pl, Q, p.ok, 8, 3.8); lab(s, pl, name, Q, p.ok, dx, dy, 12); }
    }
    lab(s, pl, '((0 + 6)/2, (0 + 0)/2)', [3, -1], p.sen, 0, 0, 11);
    s.reserve([P(pl, A), P(pl, C), P(pl, B)]);
    return P(pl, M);
  }
  if (phase === 1) {
    const meds: [P2, P2][] = [[C, M], [A, N], [B, K]];
    const cols = [p.sen, p.cos, p.plate2];
    meds.forEach(([X, Y], i) => {
      const f = clamp01(u * 3.3 - i);
      if (f > 0.01) seg(s, pl, X, lerp2(X, Y, f), cols[i], 4, 2.2);
      dot(s, pl, Y, cols[i], 5, 2.6);
    });
    if (u > 0.95) { dot(s, pl, G, p.ok, 7, 4); lab(s, pl, 'G', G, p.ok, 16, 10, 13); }
    s.reserve([P(pl, A), P(pl, C), P(pl, B)]);
    return P(pl, G);
  }
  if (phase === 2) {
    seg(s, pl, C, G, p.sen, 4, 3.2);
    seg(s, pl, G, M, p.cos, 4, 3.2);
    for (const y of [3, 6]) seg(s, pl, [2.6, y], [3.4, y], p.guide, 5, 1.4);
    dot(s, pl, lerp2(C, M, (t * 0.18) % 1), p.accent, 7, 2.6);
    dot(s, pl, G, p.ok, 7, 4);
    lab(s, pl, 'CG = 6', [3, 6], p.sen, 32, 0, 12.5);
    lab(s, pl, 'GM = 3', [3, 1.5], p.cos, 32, 0, 12.5);
    lab(s, pl, 'G(3, 3)', G, p.ok, -30, 0, 12);
    s.reserve([P(pl, A), P(pl, C), P(pl, B)]);
    return P(pl, G);
  }
  const k = smooth(u);
  for (const [q, col] of [[A, p.sen], [B, p.cos], [C, p.plate2]] as const) {
    dot(s, pl, lerp2(q, G, k), col, 8, 3.2);
    pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, q, 4), P(pl, G, 4)], hexRgba(col, 0.5), { width: 1.2, dashed: true, zBias: -4 });
  }
  if (k > 0.98) dot(s, pl, G, p.ok, 9, 4.2);
  lab(s, pl, 'x: (0 + 6 + 3)/3 = 3', [6.6, 7], p.cos, 0, 0, 11.5);
  lab(s, pl, 'y: (0 + 0 + 9)/3 = 3', [6.6, 6], p.sen, 0, 0, 11.5);
  s.reserve([P(pl, A), P(pl, C), P(pl, B)]);
  return P(pl, G);
}

// ───────────────────────── Proporcionalidade ─────────────────────────

function paintProporcionalidade(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-1, 11], [-1.6, 6.2]);
    const ys = [0, 2, 5];
    for (const y of ys) seg(s, pl, [-0.8, y], [10.8, y], p.curve, 2, 2);
    const fixed = (y: number): P2 => [1.4, y];
    seg(s, pl, fixed(-1), fixed(5.8), p.curve2, 4, 2.2);
    const piv: P2 = [6, -1];
    const phi = still ? 70 : sweep(t, 55, 120, 9);
    const hit = (y: number): P2 => [piv[0] + (y - piv[1]) / Math.tan(phi * DEG), y];
    seg(s, pl, piv, hit(5.8), p.accent, 4, 2.4);
    const pts = ys.map(hit), fp = ys.map(fixed);
    const l1 = dist(pts[0], pts[1]), l2 = dist(pts[1], pts[2]);
    for (const q of [...pts, ...fp]) dot(s, pl, q, p.point, 6, 2.8);
    lab(s, pl, '2', lerp2(fp[0], fp[1], 0.5), p.curve2, -14, 0, 12.5);
    lab(s, pl, '3', lerp2(fp[1], fp[2], 0.5), p.curve2, -14, 0, 12.5);
    lab(s, pl, br(l1, 2), lerp2(pts[0], pts[1], 0.5), p.accent, 22, 0, 12.5);
    lab(s, pl, br(l2, 2), lerp2(pts[1], pts[2], 0.5), p.accent, 22, 0, 12.5);
    lab(s, pl, `${br(l1, 2)} / ${br(l2, 2)} = ${br(l1 / l2, 3)}`, [3.4, 6], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [0, -1]), P(pl, [10, 5.8])]);
    return P(pl, pts[1]);
  }
  if (phase === 1) {
    const pl = sheet(s, [-0.6, 7], [-0.8, 5]);
    const base: P2[] = [[0, 0], [3, 0], [1.1, 2.2]];
    const k = still ? 2 : sweep(t, 1, 2, 8);
    plate(s, pl, base.map(q => [q[0] * k, q[1] * k] as P2), p.plate2, 1, 0.3, 3);
    pushPolyline3D(s.items, s.ctx, s.camera, [...base, base[0]].map(q => P(pl, q, 6)), p.guide, { width: 1.6, dashed: true, zBias: -6 });
    lab(s, pl, `k = ${br(k, 2)}`, [5.4, 3.8], p.curve2, 0, 0, 13);
    lab(s, pl, `perímetro × ${br(k, 2)}`, [5.4, 3], p.cos, 0, 0, 12);
    lab(s, pl, `área × ${br(k * k, 2)}`, [5.4, 2.2], p.sen, 0, 0, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [6, 4.4])]);
    return P(pl, [1.1 * k, 2.2 * k]);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.5, 21], [-2, 18]);
    seg(s, pl, [-1, 0], [20.5, 0], p.guide, 1, 1.6);
    const H = heightByShadow(12, 2, 1.5);
    // O prédio está inteiro desde o início; o que sobe é a régua da proporção, até h = 16.
    const hB = H * (still ? 1 : smooth(u));
    plate(s, pl, [[4, 0], [5.6, 0], [5.6, H], [4, H]], p.plate, 2, 0.3, 8);
    if (hB > 0.1) seg(s, pl, [3.4, 0], [3.4, hB], p.ok, 8, 2.6);
    seg(s, pl, [1, 0], [1, 2], p.curve2, 4, 2.4);
    seg(s, pl, [1, 0], [2.5, 0], p.accent, 3, 3.2);
    seg(s, pl, [5.6, 0], [17.6, 0], p.accent, 3, 3.2);
    dash(s, pl, [1, 2], [2.5, 0], p.sen, 4);
    dash(s, pl, [5.6, 16], [17.6, 0], p.sen, 4);
    for (let i = 0; i < 3; i++) {
      const f = ((t * 0.25) + i / 3) % 1;
      dot(s, pl, lerp2([5.6, 16], [17.6, 0], f), p.sen, 6, 2.2);
    }
    lab(s, pl, '2 m', [1, 1], p.curve2, -16, 0, 11.5);
    lab(s, pl, '1,5 m', [1.75, 0], p.accent, 0, -14, 11.5);
    lab(s, pl, '12 m', [11.6, 0], p.accent, 0, -14, 12);
    lab(s, pl, `h = ${br(hB, 1)} m`, [3.4, hB], p.ok, -30, 6, 13);
    lab(s, pl, 'h / 12 = 2 / 1,5', [13, 12], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [18, 16])]);
    return P(pl, [4.8, H]);
  }
  if (phase === 3) {
    const pl = sheet(s, [-4.4, 7], [-0.8, 6.8]);
    pushPolyline3D(s.items, s.ctx, s.camera, [[0, 0], [6, 0], [6, 6], [0, 6], [0, 0]].map(q => P(pl, q as P2, 3)), p.curve, { width: 2.4, zBias: -4 });
    plate(s, pl, [[-3.8, 4], [-1.8, 4], [-1.8, 6], [-3.8, 6]], p.plate2, 1, 0.45, 3);
    lab(s, pl, 'lado 2', [-2.8, 4], p.plate2, 0, -14, 11.5);
    const shown = still ? 9 : Math.min(9, Math.floor(u * 9.99));
    for (let i = 0; i < 9; i++) {
      const cx = (i % 3) * 2, cy = Math.floor(i / 3) * 2;
      const drop = i < shown ? 0 : i === shown ? 1 - ((u * 9.99) % 1) : -1;
      if (drop < 0) continue;
      plate(s, pl, [[cx + 0.08, cy + 0.08], [cx + 1.92, cy + 0.08], [cx + 1.92, cy + 1.92], [cx + 0.08, cy + 1.92]], i % 2 ? p.plate : p.plate2, 2 + 30 * drop, 0.42, 3);
    }
    lab(s, pl, `${shown} ladrilhos`, [3, -0.4], p.ok, 0, -6, 12.5);
    lab(s, pl, 'lado 6', [6, 3], p.curve, 24, 0, 11.5);
    s.reserve([P(pl, [-3.8, 0]), P(pl, [6, 6])]);
    return P(pl, [6, 6]);
  }
  const pl = sheet(s, [-0.8, 11], [-1.6, 5.6]);
  const small: P2[] = [[0, 0], [3, 0], [1.2, 2.4]];
  const kk = 5 / 3, off = 4.6;
  const big: P2[] = small.map(q => [off + q[0] * kk, q[1] * kk] as P2);
  plate(s, pl, small, p.plate2, 1, 0.38, 3);
  lab(s, pl, '180 m²', [1.4, 0.8], p.plate2, 0, 0, 11.5);
  lab(s, pl, '3', [1.5, 0], p.guide, 0, -12, 11.5);
  lab(s, pl, '5', [off + 2.5, 0], p.guide, 0, -12, 11.5);
  if (!alt) {
    const lift = 1 + 10 * smooth(u);
    plate(s, pl, big, p.plate, lift, 0.42, 3);
    lab(s, pl, `180 · 25/9 = ${br(180 * 25 / 9, 0)} m²`, [off + 2.4, 4.6], p.plate, 0, 0, 12.5);
  } else {
    plate(s, pl, big, p.plate, 1, 0.16, 2);
    const loop = [...big, big[0]].map(q => P(pl, q, 6));
    const f = still ? 1 : u;
    const tracePts: Vec3[] = [];
    for (let i = 0; i <= 40; i++) tracePts.push(alongPath(loop, Math.min(0.999, (f * i) / 40)));
    if (f > 0.02) pushCurve(s.items, s.ctx, s.camera, tracePts, p.accent, { width: 3.6 });
    pushPolyline3D(s.items, s.ctx, s.camera, [...small, small[0]].map(q => P(pl, q, 6)), p.cos, { width: 2.4, zBias: -6 });
    lab(s, pl, 'cerca × 5/3', [off + 2.4, 4.6], p.accent, 0, 0, 12.5);
  }
  s.reserve([P(pl, [0, 0]), P(pl, [off + 5, 4])]);
  return P(pl, big[2]);
}

const PAINTERS: Record<MathPlaneKey, (s: Scene) => Vec3> = {
  introPlana: paintIntro,
  angTriangulos: paintAngTriangulos,
  angPoligonos: paintAngPoligonos,
  angCircunferencia: paintAngCircunferencia,
  metricaPlana: paintMetrica,
  relacoesMetricas: paintTrianguloRetangulo,
  baricentro: paintBaricentro,
  proporcionalidade: paintProporcionalidade,
};

export function makeMathPlanePainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathPlaneKey,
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
    // Sem movimento, a construção aparece pronta: cunhas encaixadas, diagonais todas traçadas.
    const u = still ? 1 : resetCycle(elapsed, false).u;
    const alt = phase === 4 && scenario === 'alternate';
    const anchor = PAINTERS[kind]({ items, ctx, camera, p, addLabel, reserve, t, u, phase, alt, still });
    finish(anchor, hotspot);
  };
}
