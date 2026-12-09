import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { DEG, MATH_PALETA, br, pushCurve, pushPlate } from './mathKit';
import type { MathAreaKey } from './mathAreaChapters';
import {
  P, arc, circlePts, dash, dirDeg, dist, dot, foldPoints, halfOf, lab as labWorld, lerp2, onR, outline, plate, reflectAcross,
  ringPoly, rotateAbout, seg, sheet, shoelace, smooth, wedge, type P2, type PlaneScene,
} from './mathPlaneKit';
import { hexRgba, paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Cálculos puros e cenas 3D de semelhança, áreas e simetrias. As áreas
 * escritas na cena saem destas funções (e da fórmula do cadarço aplicada ao
 * polígono desenhado), não do texto: se uma figura mudar, o número muda junto.
 */

/** Triângulos ADE e ABC cortados por DE ∥ BC: BC = DE · AB/AD. */
export const parallelCut = (AD: number, AB: number, DE: number) => ({ k: AB / AD, BC: (DE * AB) / AD, areaRatio: (AB / AD) ** 2 });
/** Ângulo comum: a razão das áreas é o produto das razões dos lados que o formam. */
export const commonAngleRatio = (AB: number, AC: number, AD: number, AE: number) => (AD * AE) / (AB * AC);
export const scaledArea = (area: number, k: number) => area * k * k;
/** Setor em graus, como π · r² · (ângulo/360). */
export const sectorAreaDeg = (r: number, a: number) => (Math.PI * r * r * a) / 360;
export const segmentArea = (r: number, a: number) => sectorAreaDeg(r, a) - (r * r * Math.sin(a * DEG)) / 2;
export const annulusArea = (R: number, r: number) => Math.PI * (R * R - r * r);
/** Hexágono regular pelo perímetro e pelo apótema arredondado do resumo (5,2). */
export const regularPolygonArea = (n: number, L: number, apothem: number) => (n * L * apothem) / 2;
export const SHOELACE_QUAD: P2[] = [[0, 0], [4, 0], [5, 3], [1, 4]];
export const shoelaceTerms = (poly: readonly P2[]) => poly.map(([x, y], i) => {
  const [x2, y2] = poly[(i + 1) % poly.length];
  return x * y2 - x2 * y;
});
export const reflectX = ([x, y]: P2): P2 => [x, -y];
export const reflectY = ([x, y]: P2): P2 => [-x, y];
export const reflectDiag = ([x, y]: P2): P2 => [y, x];

export function mathAreaMetricsAt(
  key: MathAreaKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'semelhanca': { const c = parallelCut(4, 6, 6); return { primaryCoord: u, secondaryValue: c.BC, tertiaryValue: alt ? c.areaRatio : c.k }; }
    case 'razoesAreas': return { primaryCoord: u, secondaryValue: scaledArea(27, 4 / 3), tertiaryValue: alt ? 1 / 6 : commonAngleRatio(6, 8, 9, 4) };
    case 'areaCirculo': return { primaryCoord: u, secondaryValue: segmentArea(8, 90), tertiaryValue: alt ? annulusArea(10, 6) : annulusArea(10, 6) / 6 };
    case 'areasFiguras': return { primaryCoord: u, secondaryValue: 15 - 1.5 * 1.2 - 0.8 * 2.1, tertiaryValue: alt ? 100 - 4 * (25 * Math.PI) / 4 : 100 - 25 * Math.PI };
    case 'areasPoligonos': return { primaryCoord: u, secondaryValue: regularPolygonArea(6, 6, 5.2), tertiaryValue: alt ? 20 - 1.5 - 2 - 2 : shoelace(SHOELACE_QUAD) };
    case 'simetriasI': return { primaryCoord: u, secondaryValue: 360 / 6, tertiaryValue: alt ? 1 : 6 };
    case 'simetriasII': { const q = reflectX([3, -5]); const r = alt ? reflectDiag(q) : reflectY(q); return { primaryCoord: u, secondaryValue: r[0], tertiaryValue: r[1] }; }
    default: return { primaryCoord: u, secondaryValue: dist([0, 0], [4, 3]), tertiaryValue: alt ? 7.5 : 5 };
  }
}

type Scene = PlaneScene;
/**
 * Rótulo com deslocamento na convenção da tela (dy positivo desce). O `lab`
 * do kit soma dy ao y do mundo, que sobe; escritas nessa convenção, as legendas
 * "abaixo da base" caíam dentro das figuras nas primeiras capturas.
 */
const lab = (s: Scene, pl: ReturnType<typeof sheet>, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
/** Número sem casa decimal quando é inteiro: "9", não "9,0". */
const num = (v: number, casas = 1) => br(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : casas);
const centroidOf = (poly: readonly P2[]): P2 => [poly.reduce((a, q) => a + q[0], 0) / poly.length, poly.reduce((a, q) => a + q[1], 0) / poly.length];
const transform = (poly: readonly P2[], f: (q: P2) => P2) => poly.map(f);

/**
 * Divide o triângulo ABC em n² triângulos congruentes (n por lado), linha a
 * linha a partir de A. É a prova visual de "áreas × k²": um triângulo k vezes
 * maior cabe k² cópias do original.
 */
function subTriangles(A: P2, B: P2, C: P2, n: number) {
  const Q = (r: number, c: number): P2 => [
    A[0] + (r / n) * (B[0] - A[0]) + (c / n) * (C[0] - B[0]),
    A[1] + (r / n) * (B[1] - A[1]) + (c / n) * (C[1] - B[1]),
  ];
  const out: { poly: P2[]; row: number }[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c <= r; c++) {
      out.push({ poly: [Q(r, c), Q(r + 1, c), Q(r + 1, c + 1)], row: r });
      if (c < r) out.push({ poly: [Q(r, c), Q(r + 1, c + 1), Q(r, c + 1)], row: r });
    }
  }
  return out;
}

/**
 * Leque de n fatias (de círculo ou de polígono regular) que se desmonta em
 * faixa, fatias alternando ponta para cima e ponta para baixo. Com k = 0 é a
 * figura; com k = 1 é o "paralelogramo" de base meio perímetro e altura igual
 * ao raio (ou apótema). `arcSteps` = 1 dá a fatia reta do polígono.
 */
function fanToStrip(n: number, R: number, k: number, C0: P2, origin: P2, arcSteps: number) {
  const half = 180 / n, w = 2 * R * Math.sin(half * DEG), h = R * Math.cos(half * DEG);
  return Array.from({ length: n }, (_, i) => {
    const m = Math.floor(i / 2);
    const up = i % 2 === 0;
    const target: P2 = up ? [origin[0] + (m + 0.5) * w, origin[1] + h] : [origin[0] + (m + 1) * w, origin[1]];
    const tDir = up ? -90 : 90;
    const th = i * (360 / n) + half;
    let d = ((tDir - th) % 360 + 540) % 360 - 180;
    if (d === -180) d = 180;
    const rot = th + d * k;
    const apex = lerp2(C0, target, k);
    const poly: P2[] = [apex];
    for (let j = 0; j <= arcSteps; j++) poly.push(onR(R, rot - half + (2 * half * j) / arcSteps, apex));
    return { poly, i };
  });
}

/** Dobra o polígono em torno do eixo sempre para cima da lousa, de qualquer lado que ele esteja. */
function foldPlate(s: Scene, pl: ReturnType<typeof sheet>, poly: readonly P2[], Q: P2, a: number, k: number, color: string, z = 3, alpha = 0.55) {
  const c = centroidOf(poly);
  const side = (c[0] - Q[0]) * -Math.sin(a * DEG) + (c[1] - Q[1]) * Math.cos(a * DEG);
  pushPlate(s.items, s.ctx, s.camera, foldPoints(pl, poly, Q, a, (side >= 0 ? 180 : -180) * k, z), color, { alpha, depth: 2.4 });
}

/** Lado com o rótulo do comprimento no meio, afastado para fora da figura. */
function sideLabel(s: Scene, pl: ReturnType<typeof sheet>, A: P2, B: P2, text: string, color: string, inside: P2, size = 12) {
  const M = lerp2(A, B, 0.5);
  const ux = M[0] - inside[0], uy = M[1] - inside[1], n = Math.hypot(ux, uy) || 1;
  lab(s, pl, text, M, color, (ux / n) * 14, -(uy / n) * 12, size);
}

// ───────────────────────── Semelhança de triângulos ─────────────────────────

function paintSemelhanca(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-9, 9.4], [-1.6, 6.8]);
    const small: P2[] = [[0, 0], [4, 0], [1.2, 2.8]];
    const big = small.map(([x, y]) => [2 * x, 2 * y] as P2);
    plate(s, pl, big, p.plate2, 0, 0.2, 2);
    outline(s, pl, big, p.curve2, 2.2, 2);
    const k = smooth(u * 1.15);
    const sc = 1 + k, ang = 40 * (1 - k), off: P2 = [-8.4 * (1 - k), 0.6 * (1 - k)];
    const moved = small.map(q => { const r = rotateAbout([q[0] * sc, q[1] * sc], [0, 0], ang); return [r[0] + off[0], r[1] + off[1]] as P2; });
    const lift = 10 * Math.sin(Math.PI * k);
    plate(s, pl, moved, p.plate, 3 + lift, 0.5, 3);
    outline(s, pl, moved, p.accent, 2.6, 4 + lift);
    lab(s, pl, `× ${br(sc, 2)}`, centroidOf(moved), p.accent, 0, 0, 13);
    lab(s, pl, k > 0.97 ? 'ângulos coincidem' : 'gira e amplia', [8, 6], k > 0.97 ? p.ok : p.guide, 0, 0, 12);
    s.reserve([P(pl, [-8.4, 0]), P(pl, [8, 5.6])]);
    return P(pl, moved[2], 4 + lift);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1, 13.6], [-1.6, 6.4]);
    const apexOf = (x0: number, b: number): P2 => {
      const L = (b * Math.sin(70 * DEG)) / Math.sin(120 * DEG);
      return [x0 + L * Math.cos(50 * DEG), L * Math.sin(50 * DEG)];
    };
    const b2 = still ? 6 : 4.6 + 1.8 * (0.5 + 0.5 * Math.sin(t * 1.1));
    const tris: [P2[], string][] = [
      [[[0, 0], [4, 0], apexOf(0, 4)], p.plate],
      [[[6.5, 0], [6.5 + b2, 0], apexOf(6.5, b2)], p.plate2],
    ];
    for (const [T, c] of tris) {
      plate(s, pl, T, c, 0, 0.32, 3);
      outline(s, pl, T, p.curve2, 2.2);
      arc(s, pl, T[0], 0.8, 0, 50, p.sen, 4);
      arc(s, pl, T[1], 0.8, 110, 180, p.cos, 4);
      arc(s, pl, T[2], 0.8, 230, 290, p.accent, 4);
      lab(s, pl, '50°', onR(1.5, 25, T[0]), p.sen, 0, 0, 11.5);
      lab(s, pl, '70°', onR(1.5, 145, T[1]), p.cos, 0, 0, 11.5);
      lab(s, pl, '60°', onR(1.5, 260, T[2]), p.accent, 0, 0, 11.5);
    }
    lab(s, pl, `base ${br(b2, 1)}`, [6.5 + b2 / 2, 0], p.guide, 0, 16, 11.5);
    s.reserve([P(pl, [0, 0]), P(pl, [13, 5.6])]);
    return P(pl, tris[1][0][2]);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1, 15.8], [-1.6, 6.8]);
    const k = smooth(u);
    const r = 1 + 0.5 * k;
    const V1: P2 = [0, 0], V2: P2 = [8, 0];
    const T1: P2[] = [V1, [4, 0], onR(6, 40, V1)];
    const T2: P2[] = [V2, [8 + 4 * r, 0], onR(6 * r, 40, V2)];
    plate(s, pl, T1, p.plate, 0, 0.32, 3);
    plate(s, pl, T2, p.plate2, 0, 0.32, 3);
    outline(s, pl, T1, p.curve2, 2.2);
    outline(s, pl, T2, p.curve2, 2.2);
    arc(s, pl, V1, 1.1, 0, 40, p.sen, 4);
    arc(s, pl, V2, 1.1, 0, 40, p.sen, 4);
    lab(s, pl, '40°', onR(1.8, 20, V1), p.sen, 0, 0, 11.5);
    lab(s, pl, '40°', onR(1.8, 20, V2), p.sen, 0, 0, 11.5);
    sideLabel(s, pl, T1[0], T1[1], '4', p.cos, T1[2]);
    sideLabel(s, pl, T1[0], T1[2], '6', p.cos, T1[1]);
    sideLabel(s, pl, T2[0], T2[1], num(4 * r), p.cos, T2[2]);
    sideLabel(s, pl, T2[0], T2[2], num(6 * r), p.cos, T2[1]);
    const d1 = dist(T1[1], T1[2]), d2 = dist(T2[1], T2[2]);
    seg(s, pl, T2[1], T2[2], p.accent, 4, 3);
    lab(s, pl, `terceiro lado × ${num(d2 / d1, 2)}`, [11.6, 6.2], p.accent, 0, 0, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [15, 5.8])]);
    return P(pl, T2[2]);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.2, 16.2], [-1.6, 7.2]);
    const T1: P2[] = [[0, 0], [4, 0], [0, 3]];
    const T2: P2[] = [[7, 0], [15, 0], [7, 6]];
    plate(s, pl, T1, p.plate, 0, 0.3, 3);
    plate(s, pl, T2, p.plate2, 0, 0.3, 3);
    const pairs: [P2, P2, P2, P2, string, string][] = [
      [T1[0], T1[2], T2[0], T2[2], '3', '6'],
      [T1[0], T1[1], T2[0], T2[1], '4', '8'],
      [T1[1], T1[2], T2[1], T2[2], '5', '10'],
    ];
    const cols = [p.sen, p.cos, p.accent];
    const on = Math.floor(t * 0.7) % 3;
    pairs.forEach(([a, b, c, d, l1, l2], i) => {
      const lit = still || i === on;
      seg(s, pl, a, b, lit ? cols[i] : p.curve2, lit ? 5 : 3, lit ? 3.4 : 2);
      seg(s, pl, c, d, lit ? cols[i] : p.curve2, lit ? 5 : 3, lit ? 3.4 : 2);
      sideLabel(s, pl, a, b, l1, lit ? cols[i] : p.guide, centroidOf(T1), lit ? 13 : 11.5);
      sideLabel(s, pl, c, d, l2, lit ? cols[i] : p.guide, centroidOf(T2), lit ? 13 : 11.5);
      if (lit && !still) dash(s, pl, lerp2(a, b, 0.5), lerp2(c, d, 0.5), cols[i], 6);
    });
    lab(s, pl, still ? '6/3 = 8/4 = 10/5 = 2' : `${pairs[on][5]}/${pairs[on][4]} = 2`, [11, 6.6], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [15, 6])]);
    return P(pl, lerp2(pairs[still ? 2 : on][2], pairs[still ? 2 : on][3], 0.5));
  }
  // DE ∥ BC com AD = 4, AB = 6, DE = 6.
  const pl = sheet(s, [-1.6, 10.6], [-1.4, 7]);
  const B: P2 = [0, 0], C: P2 = [9, 0], A: P2 = [1.5, Math.sqrt(36 - 2.25)];
  const r = 4 / 6, D = lerp2(A, B, r), E = lerp2(A, C, r);
  if (!alt) {
    plate(s, pl, [A, B, C], p.plate2, 0, 0.18, 2);
    outline(s, pl, [A, B, C], p.curve2, 2);
    const k = still ? 1 : smooth(u * 1.15);
    const sc = 1 + 0.5 * k;
    const grow = [A, D, E].map(q => lerp2(A, q, sc));
    plate(s, pl, [A, D, E], p.plate, 1, 0.42, 3);
    outline(s, pl, grow, p.accent, 2.6, 5);
    seg(s, pl, D, E, p.cos, 4, 3);
    lab(s, pl, 'DE = 6', lerp2(D, E, 0.5), p.cos, 0, -12, 12);
    lab(s, pl, 'AD = 4', lerp2(A, D, 0.5), p.sen, -30, 0, 12);
    lab(s, pl, 'AB = 6', lerp2(D, B, 0.5), p.sen, -30, 0, 12);
    lab(s, pl, k > 0.97 ? 'BC = 6 · 6/4 = 9' : `6 · ${br(sc, 2)} = ${br(6 * sc, 2)}`, [4.5, 0], p.accent, 0, 16, 12.5);
    for (const [q, n] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D'], [E, 'E']] as [P2, string][]) lab(s, pl, n, q, p.point, q === E || q === C ? 12 : -12, q === A ? -12 : 0, 12);
    s.reserve([P(pl, B), P(pl, [9, 6])]);
    return P(pl, grow[2], 5);
  }
  // Razão das áreas: ABC em 9 triângulos de lado 1/3; ADE (k = 2/3) cobre 4 deles.
  const pieces = subTriangles(A, B, C, 3);
  outline(s, pl, [A, B, C], p.curve2, 2, 2);
  const n = still ? 9 : Math.max(1, Math.ceil(9 * smooth(u * 1.2)));
  pieces.slice(0, n).forEach(({ poly, row }, i) => {
    const pop = !still && i === n - 1 ? 6 : 0;
    plate(s, pl, poly, row < 2 ? p.plate : p.plate2, 1 + pop, row < 2 ? 0.5 : 0.3, 3);
    outline(s, pl, poly, hexRgba(p.curve2, 0.7), 1.2, 4 + pop);
  });
  seg(s, pl, D, E, p.cos, 6, 3);
  lab(s, pl, n < 9 ? `${n} de 9 peças` : 'ADE: 4 · ABC: 9', [4.5, 0], p.accent, 0, 16, 12.5);
  lab(s, pl, '(3/2)² = 9/4', [8.2, 5.6], p.ok, 0, 0, 13);
  s.reserve([P(pl, B), P(pl, [9, 6])]);
  return P(pl, centroidOf([A, D, E]), 4);
}

// ───────────────────────── Razões entre áreas ─────────────────────────

function paintRazoesAreas(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const unit: P2[] = [[0.6, 1.3], [0, 0], [1.6, 0]];
  const scaleTri = (k: number, off: P2) => unit.map(([x, y]) => [off[0] + x * k, off[1] + y * k] as P2);
  if (phase === 0) {
    const pl = sheet(s, [-3.4, 7.2], [-1.6, 6]);
    const n = still ? 4 : 1 + (Math.floor(t * 0.55) % 4);
    const small = scaleTri(1, [-2.8, 0]);
    plate(s, pl, small, p.plate, 0, 0.5, 3);
    outline(s, pl, small, p.accent, 2.2);
    lab(s, pl, '1 peça', [-2.0, 0], p.accent, 0, 16, 11.5);
    const T = scaleTri(n, [0.4, 0]);
    const pieces = subTriangles(T[0], T[1], T[2], n);
    const show = still ? pieces.length : Math.max(1, Math.ceil(pieces.length * smooth(((t * 0.55) % 1) * 1.4)));
    pieces.slice(0, show).forEach(({ poly }, i) => {
      plate(s, pl, poly, i % 2 ? p.plate2 : p.plate, 1 + (i === show - 1 && !still ? 5 : 0), 0.4, 3);
      outline(s, pl, poly, hexRgba(p.curve2, 0.7), 1.1, 4);
    });
    outline(s, pl, T, p.curve2, 2.4);
    lab(s, pl, `k = ${n}: ${n * n} peças`, [0.4 + 0.8 * n, 1.3 * n], p.ok, 0, -16, 12.5);
    s.reserve([P(pl, [-2.8, 0]), P(pl, [6.8, 5.2])]);
    return P(pl, T[0]);
  }
  if (phase === 1) {
    const pl = sheet(s, [-0.6, 12.4], [-1.6, 6.2]);
    const S = scaleTri(3, [0, 0]), Bg = scaleTri(4, [5.4, 0]);
    subTriangles(S[0], S[1], S[2], 3).forEach(({ poly }, i) => {
      plate(s, pl, poly, i % 2 ? p.plate2 : p.plate, 0, 0.36, 3);
      outline(s, pl, poly, hexRgba(p.curve2, 0.7), 1, 3);
    });
    const pieces = subTriangles(Bg[0], Bg[1], Bg[2], 4);
    const n = still ? 16 : Math.max(1, Math.ceil(16 * smooth(u * 1.2)));
    pieces.slice(0, n).forEach(({ poly }, i) => {
      plate(s, pl, poly, i % 2 ? p.plate2 : p.plate, 1 + (i === n - 1 && !still ? 5 : 0), 0.4, 3);
      outline(s, pl, poly, hexRgba(p.curve2, 0.7), 1, 4);
    });
    outline(s, pl, Bg, p.curve2, 2.2);
    lab(s, pl, '27 = 9 × 3', [2.4, 0], p.accent, 0, 16, 12);
    lab(s, pl, `${n} × 3 = ${3 * n}`, [8.6, 0], p.ok, 0, 16, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [11.8, 5.4])]);
    return P(pl, Bg[0]);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.4, 10.4], [-1.6, 7.2]);
    const A: P2 = [0, 0], a = 50;
    const k = smooth(u);
    const AD = 6 + 3 * k, AE = 8 - 4 * k;
    const Bp = onR(6, 0, A), Cp = onR(8, a, A), Dp = onR(AD, 0, A), Ep = onR(AE, a, A);
    plate(s, pl, [A, Bp, Cp], p.plate2, 0, 0.26, 3);
    outline(s, pl, [A, Bp, Cp], p.curve2, 2);
    plate(s, pl, [A, Dp, Ep], p.plate, 2, 0.4, 3);
    outline(s, pl, [A, Dp, Ep], p.accent, 2.6, 4);
    arc(s, pl, A, 1, 0, a, p.sen, 5);
    lab(s, pl, `AD = ${br(AD, 1)}`, Dp, p.accent, 0, 16, 12);
    lab(s, pl, `AE = ${br(AE, 1)}`, Ep, p.accent, -36, 0, 12);
    lab(s, pl, 'AB = 6', Bp, p.guide, 0, -14, 11.5);
    lab(s, pl, 'AC = 8', Cp, p.guide, 34, 0, 11.5);
    lab(s, pl, `${br(AD * AE, 1)}/48 = ${br(commonAngleRatio(6, 8, AD, AE), 2)}`, [7.6, 6.4], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, A), P(pl, [9, 6.2])]);
    return P(pl, Dp);
  }
  if (phase === 3) {
    const pl = sheet(s, [-0.8, 8.8], [-1.8, 5.8]);
    const B: P2 = [0, 0], C: P2 = [8, 0], A: P2 = [2.5, 5];
    const x = still ? 3 : 4 + 2.8 * Math.sin(t * 0.9);
    const D: P2 = [x, 0];
    plate(s, pl, [A, B, D], p.plate, 0, 0.42, 3);
    plate(s, pl, [A, D, C], p.plate2, 0, 0.42, 3);
    outline(s, pl, [A, B, C], p.curve2, 2.2);
    seg(s, pl, A, D, p.accent, 4, 2.6);
    dash(s, pl, A, [2.5, 0], p.guide, 3);
    dot(s, pl, D, p.accent, 6);
    lab(s, pl, `BD = ${br(x, 1)}`, [x / 2, 0], p.sen, 0, 16, 12);
    lab(s, pl, `DC = ${br(8 - x, 1)}`, [(x + 8) / 2, 0], p.cos, 0, 16, 12);
    lab(s, pl, `${br(x * 2.5, 1)} : ${br((8 - x) * 2.5, 1)}`, [6.8, 4.6], p.ok, 0, 0, 12.5);
    lab(s, pl, 'mesma altura', [2.5, 2.4], p.guide, -40, 0, 11);
    s.reserve([P(pl, B), P(pl, [8, 5])]);
    return P(pl, D);
  }
  const pl = sheet(s, [-0.8, 8.8], [-1.6, 6.6]);
  const B: P2 = [0, 0], C: P2 = [8, 0], A: P2 = [3, 6];
  if (!alt) {
    const pieces = subTriangles(A, B, C, 2);
    const on = Math.floor(t * 0.9) % 4;
    pieces.forEach(({ poly }, i) => {
      const lift = !still && i === on ? 6 : 0;
      plate(s, pl, poly, i === 2 ? p.plate2 : p.plate, 1 + lift, i === on || still ? 0.55 : 0.32, 3);
      outline(s, pl, poly, p.curve2, 1.8, 4 + lift);
      lab(s, pl, '1/4', centroidOf(poly), i === on || still ? p.ok : p.guide, 0, 0, 12);
    });
    s.reserve([P(pl, B), P(pl, [8, 6])]);
    return P(pl, centroidOf(pieces[still ? 2 : on].poly), 6);
  }
  const G = centroidOf([A, B, C]);
  const mids: P2[] = [lerp2(B, C, 0.5), lerp2(C, A, 0.5), lerp2(A, B, 0.5)];
  const V = [A, B, C];
  const six: P2[][] = [];
  [[B, mids[0]], [mids[0], C], [C, mids[1]], [mids[1], A], [A, mids[2]], [mids[2], B]].forEach(([a, b]) => six.push([G, a, b]));
  const on = Math.floor(t * 1.1) % 6;
  six.forEach((poly, i) => {
    const lift = !still && i === on ? 6 : 0;
    plate(s, pl, poly, i % 2 ? p.plate2 : p.plate, 1 + lift, i === on || still ? 0.55 : 0.3, 3);
    lab(s, pl, '1/6', centroidOf(poly), i === on || still ? p.ok : p.guide, 0, 0, 11.5);
  });
  V.forEach((v, i) => seg(s, pl, v, mids[i], p.accent, 5, 2));
  outline(s, pl, V, p.curve2, 2.2);
  dot(s, pl, G, p.point, 7);
  lab(s, pl, 'G', G, p.point, 12, -10, 12);
  s.reserve([P(pl, B), P(pl, [8, 6])]);
  return P(pl, centroidOf(six[still ? 0 : on]), 6);
}

// ───────────────────────── Área do círculo ─────────────────────────

/** Coroa em seis setores de 60° (as emendas são as do problema): placa com furo sem depender de caminho com buraco. */
function annulus(s: Scene, pl: ReturnType<typeof sheet>, R: number, r: number, a0: number, a1: number, color: string, z: number, alpha: number) {
  const step = 60;
  for (let a = a0; a < a1 - 0.01; a += step) {
    const b = Math.min(a1, a + step);
    const poly: P2[] = [...ringPoly([0, 0], R, a, b, 16), ...ringPoly([0, 0], r, b, a, 16)];
    pushPlate(s.items, s.ctx, s.camera, poly.map(q => P(pl, q, z)), color, { alpha, depth: 3 });
  }
}

function paintAreaCirculo(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-9.2, 10.6], [-2.4, 5.2]);
    const R = 3, k = still ? 1 : smooth(u * 1.2);
    const pieces = fanToStrip(16, R, k, [-5.6, 1.6], [0, 0], 4);
    for (const { poly, i } of pieces) {
      const lift = 8 * Math.sin(Math.PI * k) * (0.4 + (i % 4) * 0.2);
      plate(s, pl, poly, i % 2 ? p.plate2 : p.plate, 1 + lift, 0.5, 3);
    }
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [-5.6, 1.6], R, 0), hexRgba(p.guide, 0.5), { width: 1.4, dashed: true });
    if (k > 0.97) {
      const w = 2 * R * Math.sin((180 / 16) * DEG) * 8;
      seg(s, pl, [0, -0.9], [w, -0.9], p.accent, 3, 2.4);
      seg(s, pl, [-0.6, 0], [-0.6, R], p.cos, 3, 2.4);
      lab(s, pl, 'πr', [w / 2, -0.9], p.accent, 0, 14, 13);
      lab(s, pl, 'r', [-0.6, R / 2], p.cos, -14, 0, 13);
      lab(s, pl, 'πr · r = πr²', [5, 4.6], p.ok, 0, 0, 13);
    } else lab(s, pl, '16 setores', [-5.6, 4.6], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-8.6, -1.4]), P(pl, [10, 4.8])]);
    return P(pl, pieces[5].poly[0], 4);
  }
  if (phase === 1) {
    const pl = sheet(s, [-2, 10.2], [-2, 10.2]);
    const R = 8, a = still ? 90 : 90 * smooth(u * 1.15);
    if (a < 89.5) pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], R, 1, a, 90, 30), hexRgba(p.guide, 0.6), { width: 1.4, dashed: true });
    if (a > 0.5) wedge(s, pl, [0, 0], R, 0, a, p.plate, 2, 0.45, 3);
    seg(s, pl, [0, 0], [R, 0], p.cos, 4, 2.4);
    seg(s, pl, [0, 0], onR(R, a), p.cos, 4, 2.4);
    if (a > 0.5) arc(s, pl, [0, 0], 1.2, 0, a, p.sen, 5);
    lab(s, pl, `${br(a, 0)}°`, onR(2, a / 2), p.sen, 0, 0, 12.5);
    lab(s, pl, 'r = 8', [4, 0], p.cos, 0, -12, 12);
    lab(s, pl, `64π · ${br(a, 0)}/360 = ${num((64 * a) / 360)}π`, [4, 9.4], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-1, -1]), P(pl, [8, 9])]);
    return P(pl, onR(R, a), 3);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.6, 10], [-1.6, 10]);
    const R = 8, k = still ? 1 : smooth(u * 1.2);
    const A: P2 = [R, 0], B: P2 = [0, R];
    plate(s, pl, [...ringPoly([0, 0], R, 0, 90, 24)], p.plate, 1, 0.5, 3);
    plate(s, pl, [[0, 0], A, B], p.plate2, 3 + 14 * k, 0.5 * (1 - 0.6 * k), 3);
    seg(s, pl, A, B, p.accent, 5, 2.6);
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], R, 5, 0, 90, 30), p.curve2, { width: 2.6 });
    lab(s, pl, 'setor 16π', [2.4, 2.4], p.guide, 0, 0, 12);
    lab(s, pl, 'triângulo 32', [2.4, 2.4], p.plate2, 0, -28 * k - 6, 12);
    lab(s, pl, `segmento ≈ ${br(segmentArea(8, 90), 2)}`, onR(R, 45), p.ok, 46, -14, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [R, R])]);
    return P(pl, onR(R - 1, 45), 3);
  }
  const pl = sheet(s, [-12.4, 12.4], [-11.8, 12]);
  if (phase === 3) {
    const k = still ? 1 : smooth(u * 1.2);
    annulus(s, pl, 10, 6, 0, 360, p.plate, 1, 0.42);
    if (k < 0.995) plate(s, pl, ringPoly([0, 0], 6, 0, 360, 48), p.plate2, 2 + 20 * k, 0.5 * (1 - k), 3);
    seg(s, pl, [0, 0], [10, 0], p.cos, 5, 2.2);
    seg(s, pl, [0, 0], onR(6, 120), p.sen, 5, 2.2);
    lab(s, pl, 'R = 10', [8, 0], p.cos, 0, -12, 12);
    lab(s, pl, 'r = 6', onR(3, 120), p.sen, -20, 0, 12);
    lab(s, pl, 'π(100 − 36) = 64π', [0, -11], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-10, -10]), P(pl, [10, 10])]);
    return P(pl, onR(8, 60), 3);
  }
  annulus(s, pl, 10, 6, 0, 360, alt ? p.plate : p.plate2, 1, alt ? 0.5 : 0.22);
  if (!alt) {
    const lift = still ? 6 : 3 + 5 * (0.5 + 0.5 * Math.sin(s.t * 2));
    annulus(s, pl, 10, 6, 0, 60, p.plate, 1 + lift, 0.6);
    seg(s, pl, onR(6, 0), onR(10, 0), p.accent, 4 + lift, 2.4);
    seg(s, pl, onR(6, 60), onR(10, 60), p.accent, 4 + lift, 2.4);
    lab(s, pl, '60°', onR(4.6, 30), p.sen, 0, 0, 12.5);
    lab(s, pl, '64π/6 ≈ 33,51', [0, -11], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-10, -10]), P(pl, [10, 10])]);
    return P(pl, onR(8, 30), 3 + lift);
  }
  const a = still ? 360 : 360 * smooth(u * 1.1);
  if (a > 1) pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], 10.4, 5, 0, a, 90), p.accent, { width: 3 });
  lab(s, pl, '64π ≈ 201,06', [0, -11], p.ok, 0, 0, 12.5);
  s.reserve([P(pl, [-10, -10]), P(pl, [10, 10])]);
  return P(pl, onR(10.4, a), 5);
}

// ───────────────────────── Áreas de figuras planas ─────────────────────────

const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

function paintAreasFiguras(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  if (phase === 0 || phase === 1) {
    const pl = sheet(s, [-1.4, 12.6], [-1.6, 8]);
    const k = still ? 1 : smooth(u * 1.2);
    if (phase === 0) {
      const lift = 10 * Math.sin(Math.PI * Math.min(1, k * 1.4)) * (k < 0.7 ? 1 : 0.4), up = 1.2 * k;
      plate(s, pl, rect(0, 0, 8, 3), p.plate, 0, 0.42, 3);
      plate(s, pl, rect(0, 3 + up, 4, 6 + up), p.plate2, 1 + lift, 0.5, 3);
      dash(s, pl, [-0.6, 3], [8.6, 3], p.accent, 4);
      lab(s, pl, '8 × 3 = 24', [4, 1.5], p.ok, 0, 0, 12.5);
      lab(s, pl, '4 × 3 = 12', [2, 4.5 + up], p.ok, 0, 0, 12.5);
      lab(s, pl, '24 + 12 = 36', [10.4, 6], p.accent, 0, 0, 12.5);
      s.reserve([P(pl, [0, 0]), P(pl, [8, 7.2])]);
      return P(pl, [2, 4.5 + up], 2 + lift);
    }
    const shift = 4.2 * (1 - k);
    plate(s, pl, [[0, 0], [8, 0], [8, 3], [4, 3], [4, 6], [0, 6]], p.plate, 0, 0.42, 3);
    plate(s, pl, rect(4 + shift, 3, 8 + shift, 6), p.alert, 2 + 8 * Math.sin(Math.PI * k), 0.4, 3);
    outline(s, pl, rect(0, 0, 8, 6), hexRgba(p.curve2, 0.7), 1.6, 4);
    lab(s, pl, '8 × 6 = 48', [2, 3], p.ok, 0, 0, 12.5);
    lab(s, pl, '− 12', [6 + shift, 4.5], p.alert, 0, 0, 12.5);
    lab(s, pl, '48 − 12 = 36', [10.4, 7.2], p.accent, 0, 0, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [12, 6])]);
    return P(pl, [6 + shift, 4.5], 4);
  }
  if (phase === 2) {
    const pl = sheet(s, [-0.8, 7.6], [-1.4, 4]);
    const k = still ? 1 : smooth(u * 1.2);
    plate(s, pl, rect(0, 0, 5, 3), p.plate, 0, 0.42, 3);
    plate(s, pl, rect(0.6, 0, 1.4, 2.1), p.alert, 1 + 9 * k, 0.5, 2);
    plate(s, pl, rect(2.6, 1.2, 4.1, 2.4), p.sen, 1 + 9 * k, 0.5, 2);
    lab(s, pl, 'porta 1,68', [1, 1], p.alert, 0, 0, 11);
    lab(s, pl, 'janela 1,8', [3.35, 1.8], p.sen, 0, 0, 11);
    lab(s, pl, '5 × 3 = 15', [2.5, 3], p.guide, 0, -12, 11.5);
    lab(s, pl, `sobra ${br(15 - 1.8 * k - 1.68 * k, 2)} m²`, [6.3, 1.5], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [5, 3])]);
    return P(pl, [3.35, 1.8], 2 + 9 * k);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.4, 21.4], [-2.4, 16.4]);
    const k = still ? 1 : smooth(u * 1.2);
    plate(s, pl, rect(0, 0, 20, 15), p.plate, 0, 0.4, 3);
    plate(s, pl, ringPoly([13, 7.5], 3, 0, 360, 48), p.sen, 1 + 14 * k, 0.55, 3);
    lab(s, pl, 'terreno 300', [6, 7.5], p.guide, 0, 0, 12);
    lab(s, pl, 'piscina 9π', [13, 7.5], p.sen, 0, -24 * k, 12);
    lab(s, pl, `≈ ${br(300 - 9 * Math.PI * k, 2)} m²`, [10, 0], p.ok, 0, 16, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [20, 15])]);
    return P(pl, [13, 7.5], 1 + 14 * k);
  }
  const pl = sheet(s, [-1.2, 11.2], [-2, 11]);
  const k = still ? 1 : smooth(u * 1.2);
  plate(s, pl, rect(0, 0, 10, 10), p.plate, 0, 0.44, 3);
  if (!alt) {
    plate(s, pl, ringPoly([5, 5], 5, 0, 360, 60), p.plate2, 1 + 14 * k, 0.5, 3);
    lab(s, pl, '25π', [5, 5], p.plate2, 0, -22 * k, 12.5);
    lab(s, pl, '100 − 25π ≈ 21,46', [5, 0], p.ok, 0, 16, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [10, 10])]);
    return P(pl, [5, 5], 1 + 14 * k);
  }
  const corners: [P2, number][] = [[[0, 0], 0], [[10, 0], 90], [[10, 10], 180], [[0, 10], 270]];
  corners.forEach(([c, a0], i) => {
    const lift = 14 * smooth(k * 1.6 - i * 0.2);
    plate(s, pl, [c, ...ringPoly(c, 5, a0, a0 + 90, 16)], p.plate2, 1 + lift, 0.5, 3);
  });
  lab(s, pl, '4 × 25π/4 = 25π', [5, 10], p.plate2, 0, -14, 12);
  lab(s, pl, '100 − 25π ≈ 21,46', [5, 0], p.ok, 0, 16, 12.5);
  s.reserve([P(pl, [0, 0]), P(pl, [10, 10])]);
  return P(pl, [5, 5], 2);
}

// ───────────────────────── Áreas de polígonos ─────────────────────────

function paintAreasPoligonos(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0 || phase === 1) {
    const k = still ? 1 : smooth(u * 1.2);
    const T: P2[] = phase === 0 ? [[0, 0], [6, 0], [2, 4]] : [[0, 0], [8, 0], [6, 3], [2, 3]];
    const M: P2 = phase === 0 ? [4, 2] : [7, 1.5];
    const pl = phase === 0 ? sheet(s, [-1, 9.4], [-1.6, 5.4]) : sheet(s, [-1, 15], [-1.6, 4.4]);
    plate(s, pl, T, p.plate, 0, 0.45, 3);
    outline(s, pl, T, p.curve2, 2.2);
    const copy = transform(T, q => rotateAbout(q, M, 180 * k));
    const lift = 9 * Math.sin(Math.PI * k);
    plate(s, pl, copy, p.plate2, 1 + lift, 0.45, 3);
    outline(s, pl, copy, p.accent, 2, 4 + lift);
    dot(s, pl, M, p.point, 6);
    if (phase === 0) {
      dash(s, pl, [2, 0], [2, 4], p.guide, 4);
      lab(s, pl, 'h = 4', [2, 2], p.guide, -24, 0, 11.5);
      lab(s, pl, 'b = 6', [3, 0], p.cos, 0, 16, 12);
      lab(s, pl, k > 0.97 ? '6 · 4 / 2 = 12' : `giro ${br(180 * k, 0)}°`, [7.4, 4.8], p.ok, 0, 0, 12.5);
    } else {
      lab(s, pl, '8', [4, 0], p.cos, 0, 16, 12);
      lab(s, pl, '4', [4, 3], p.sen, 0, -12, 12);
      lab(s, pl, k > 0.97 ? '(8 + 4) · 3 / 2 = 18' : `giro ${br(180 * k, 0)}°`, [10, 4], p.ok, 0, 0, 12.5);
    }
    s.reserve([P(pl, [0, 0]), P(pl, phase === 0 ? [8, 4] : [14, 3])]);
    return P(pl, copy[0], 4 + lift);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.2, 9.6], [-1.6, 5.2]);
    const k = still ? 1 : smooth(u * 1.15);
    const Rh: P2[] = [[3, 0], [6, 2], [3, 4], [0, 2]];
    outline(s, pl, rect(0, 0, 6, 4), hexRgba(p.curve2, 0.7), 1.6, 2);
    plate(s, pl, Rh, p.plate, 0, 0.45, 3);
    outline(s, pl, Rh, p.curve2, 2.4, 3);
    const corners: P2[][] = [[[0, 2], [0, 0], [3, 0]], [[3, 0], [6, 0], [6, 2]], [[6, 2], [6, 4], [3, 4]], [[3, 4], [0, 4], [0, 2]]];
    // Cada canto gira 180° em torno do ponto médio da hipotenusa e vira um quarto do losango.
    // Dobrar o canto sobre o lado (reflexão) não ladrilha: deixava (3, 2) descoberto e (1,8; 2) coberto duas vezes.
    corners.forEach(tri => {
      const M = lerp2(tri[0], tri[2], 0.5);
      plate(s, pl, tri.map(q => rotateAbout(q, M, 180 * k)), p.plate2, 2 + 8 * Math.sin(Math.PI * k), 0.45, 3);
    });
    seg(s, pl, [0, 2], [6, 2], p.cos, 5, 2);
    seg(s, pl, [3, 0], [3, 4], p.sen, 5, 2);
    lab(s, pl, 'D = 6', [4.6, 2], p.cos, 0, -10, 11.5);
    lab(s, pl, 'd = 4', [3, 3], p.sen, 22, 0, 11.5);
    lab(s, pl, k > 0.97 ? '6 · 4 / 2 = 12' : 'cantos cobrem o losango', [7.8, 4.6], p.ok, 0, 0, 12);
    s.reserve([P(pl, [0, 0]), P(pl, [6, 4])]);
    return P(pl, [1.5, 1], 3 + 8 * Math.sin(Math.PI * k));
  }
  if (phase === 3) {
    const pl = sheet(s, [-11.8, 19.4], [-6.4, 7.6]);
    const k = still ? 1 : smooth(u * 1.15);
    const pieces = fanToStrip(6, 6, k, [-6, 0.6], [0, -2.6], 1);
    for (const { poly, i } of pieces) {
      const lift = 9 * Math.sin(Math.PI * k) * (0.5 + (i % 3) * 0.25);
      plate(s, pl, poly, i % 2 ? p.plate2 : p.plate, 1 + lift, 0.5, 3);
      outline(s, pl, poly, hexRgba(p.curve2, 0.8), 1.4, 4 + lift);
    }
    if (k > 0.97) {
      seg(s, pl, [0, -4], [18, -4], p.accent, 3, 2.4);
      lab(s, pl, 'meio perímetro 18', [9, -4], p.accent, 0, 14, 12);
      lab(s, pl, 'apótema 5,2', [-0.6, 0], p.cos, -36, 0, 12);
      lab(s, pl, '18 · 5,2 = 93,6', [9, 5.6], p.ok, 0, 0, 13);
    } else lab(s, pl, 'L = 6', [-6, -5.6], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-11, -5]), P(pl, [18.6, 6.6])]);
    return P(pl, pieces[2].poly[0], 4);
  }
  const pl = sheet(s, [-0.8, 6.4], [-1.4, 5.4], true);
  const Q = SHOELACE_QUAD;
  if (!alt) {
    const terms = shoelaceTerms(Q);
    const n = still ? 4 : 1 + Math.min(3, Math.floor(4 * u));
    plate(s, pl, Q, p.plate, 0, 0.22, 2);
    outline(s, pl, Q, p.curve2, 2.2, 2);
    for (let i = 0; i < n; i++) {
      const a = Q[i], b = Q[(i + 1) % 4];
      const cur = !still && i === n - 1;
      if (terms[i] !== 0) plate(s, pl, [[0, 0], a, b], cur ? p.plate2 : p.plate, 2 + (cur ? 6 : 0), cur ? 0.55 : 0.3, 2);
      seg(s, pl, a, b, cur ? p.accent : p.cos, 5, cur ? 3.4 : 2.4);
    }
    Q.forEach(q => { dot(s, pl, q, p.point, 6, 3); lab(s, pl, `(${q[0]}, ${q[1]})`, q, p.point, q[0] > 2 ? 26 : -26, q[1] > 1 ? -10 : 12, 11); });
    const sum = terms.slice(0, n).reduce((a, b) => a + b, 0);
    lab(s, pl, `${terms.slice(0, n).join(' + ')} = ${sum}`, [3, 5.2], p.accent, 0, 0, 12.5);
    if (n === 4) lab(s, pl, `${sum}/2 = ${br(shoelace(Q), 1)}`, [3, 1.6], p.ok, 0, 0, 13);
    s.reserve([P(pl, [0, 0]), P(pl, [5, 4])]);
    return P(pl, Q[(n) % 4], 5);
  }
  const k = still ? 1 : smooth(u * 1.15);
  outline(s, pl, rect(0, 0, 5, 4), p.curve2, 2, 2);
  plate(s, pl, Q, p.plate, 0, 0.42, 3);
  const cut: [P2[], string][] = [[[[4, 0], [5, 0], [5, 3]], '1,5'], [[[5, 3], [5, 4], [1, 4]], '2'], [[[1, 4], [0, 4], [0, 0]], '2']];
  cut.forEach(([tri, a], i) => {
    const lift = 12 * smooth(k * 1.5 - i * 0.25);
    plate(s, pl, tri, p.alert, 1 + lift, 0.45, 2);
    lab(s, pl, a, centroidOf(tri), p.alert, 0, -lift * 1.2, 11.5);
  });
  lab(s, pl, '20 − 5,5 = 14,5', [2.6, 1.8], p.ok, 0, 0, 13);
  s.reserve([P(pl, [0, 0]), P(pl, [5, 4])]);
  return P(pl, [4.6, 1], 6);
}

// ───────────────────────── Simetrias ─────────────────────────

const regularPoly = (n: number, R: number, off = 90, c: P2 = [0, 0]): P2[] => Array.from({ length: n }, (_, i) => onR(R, off + (360 * i) / n, c));

function axisLine(s: Scene, pl: ReturnType<typeof sheet>, Q: P2, a: number, L: number, color: string, solid = false) {
  const A = onR(L, a, Q), B = onR(L, a + 180, Q);
  if (solid) seg(s, pl, A, B, color, 6, 2.2);
  else dash(s, pl, A, B, color, 6);
}

function paintSimetriasI(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-6, 6], [-1.6, 6.4]);
    const house: P2[] = [[-3, 0], [3, 0], [3, 3], [0, 5.2], [-3, 3]];
    const k = still ? 1 : smooth(u * 1.25);
    plate(s, pl, halfOf(house, [0, 0], 90, false), p.plate, 0, 0.45, 3);
    outline(s, pl, house, hexRgba(p.curve2, 0.6), 1.4, 1);
    foldPlate(s, pl, halfOf(house, [0, 0], 90, true), [0, 0], 90, k, p.plate2, 3, 0.5);
    axisLine(s, pl, [0, 2.6], 90, 3.4, p.accent, true);
    lab(s, pl, k > 0.97 ? 'dobra e coincide' : `dobra ${br(180 * k, 0)}°`, [0, 6], k > 0.97 ? p.ok : p.guide, 0, 0, 12.5);
    s.reserve([P(pl, [-3, 0]), P(pl, [3, 5.6])]);
    return P(pl, [-1.5, 1.5], 3 + 20 * Math.sin(Math.PI * k));
  }
  if (phase === 1) {
    const pl = sheet(s, [-5.6, 5.6], [-5.6, 5.6]);
    const sq = regularPoly(4, 4 * Math.SQRT2, 45);
    const axes = [0, 90, 45, 135];
    plate(s, pl, sq, p.plate, 0, 0.36, 3);
    if (still) {
      axes.forEach(a => axisLine(s, pl, [0, 0], a, 5.4, p.accent, true));
      lab(s, pl, '4 eixos', [0, -5], p.ok, 0, 0, 12.5);
      s.reserve([P(pl, [-4, -4]), P(pl, [4, 4])]);
      return P(pl, [4, 4]);
    }
    const ph = t * 0.55, i = Math.floor(ph) % 4, k = smooth((ph % 1) * 1.35);
    axes.forEach((a, j) => { if (j < i) axisLine(s, pl, [0, 0], a, 5.4, hexRgba(p.accent, 0.6)); });
    foldPlate(s, pl, halfOf(sq, [0, 0], axes[i], true), [0, 0], axes[i], k, p.plate2, 3, 0.5);
    axisLine(s, pl, [0, 0], axes[i], 5.4, p.accent, true);
    lab(s, pl, `eixo ${i + 1} de 4`, [0, -5], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-4, -4]), P(pl, [4, 4])]);
    return P(pl, onR(3, axes[i] + 90), 3 + 16 * Math.sin(Math.PI * k));
  }
  if (phase === 2) {
    const pl = sheet(s, [-5.8, 5.8], [-5.8, 5.4]);
    const step = Math.floor(t * 0.5), f = (t * 0.5) % 1;
    const ang = still ? 60 : 60 * (step % 6) + 60 * smooth(f * 1.6);
    const base = regularPoly(6, 4, 0);
    outline(s, pl, base, hexRgba(p.curve2, 0.7), 1.6, 1);
    const hex = base.map(q => rotateAbout(q, [0, 0], ang));
    plate(s, pl, hex, p.plate, 2, 0.45, 3);
    dot(s, pl, hex[0], p.accent, 7, 4);
    arc(s, pl, [0, 0], 1.2, 0, ang % 360 || 360, p.sen, 4, 0.2);
    lab(s, pl, `${br(ang % 360, 0)}°`, [0, 0], p.sen, 0, 0, 12.5);
    lab(s, pl, '360° / 6 = 60°', [0, -5], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-4, -4]), P(pl, [4, 4])]);
    return P(pl, hex[0], 7);
  }
  if (phase === 3) {
    const pl = sheet(s, [-5.6, 5.6], [-3.6, 3.8]);
    const par: P2[] = [[-4, -1.5], [2, -1.5], [4, 1.5], [-2, 1.5]];
    const k = still ? 1 : smooth(u * 1.25);
    outline(s, pl, par, hexRgba(p.curve2, 0.7), 1.6, 1);
    plate(s, pl, par, p.plate, 0, 0.32, 3);
    const rot = par.map(q => rotateAbout(q, [0, 0], 180 * k));
    const lift = 9 * Math.sin(Math.PI * k);
    plate(s, pl, rot, p.plate2, 2 + lift, 0.45, 3);
    dot(s, pl, [0, 0], p.point, 6);
    dash(s, pl, par[0], rotateAbout(par[0], [0, 0], 180), p.accent, 4);
    dot(s, pl, rot[0], p.accent, 6 + lift, 3.4);
    lab(s, pl, `giro ${br(180 * k, 0)}°`, [0, 3.2], k > 0.97 ? p.ok : p.guide, 0, 0, 12.5);
    lab(s, pl, 'O', [0, 0], p.point, 12, 10, 12);
    s.reserve([P(pl, [-4, -1.5]), P(pl, [4, 2.6])]);
    return P(pl, rot[0], 6 + lift);
  }
  const pl = sheet(s, [-5.8, 5.8], [-6.2, 5.6]);
  if (!alt) {
    const hex = regularPoly(6, 4, 0);
    plate(s, pl, hex, p.plate, 0, 0.36, 3);
    const n = still ? 6 : Math.max(1, Math.ceil(6 * smooth(u * 1.2)));
    for (let i = 0; i < n; i++) axisLine(s, pl, [0, 0], i * 30, 5, i % 2 ? p.sen : p.accent, true);
    lab(s, pl, `${n} ${n === 1 ? 'eixo' : 'eixos'} · ordem 6`, [0, -5.4], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-4, -4]), P(pl, [4, 4])]);
    return P(pl, onR(4.6, (n - 1) * 30));
  }
  const sq = regularPoly(4, 4 * Math.SQRT2, 45);
  const k = still ? 1 : smooth(u * 1.2);
  plate(s, pl, sq, p.plate, 0, 0.36, 3);
  const mark = ringPoly([0, -4], 0.8, 0, 360, 24);
  plate(s, pl, mark, p.alert, 2, 0.7, 2);
  const turned = sq.map(q => rotateAbout(q, [0, 0], 90 * k));
  outline(s, pl, turned, hexRgba(p.curve2, 0.8), 1.6, 5 + 6 * Math.sin(Math.PI * k));
  plate(s, pl, mark.map(q => rotateAbout(q, [0, 0], 90 * k)), p.alert, 6 + 6 * Math.sin(Math.PI * k), 0.35, 1);
  axisLine(s, pl, [0, 0], 90, 5.2, p.ok, true);
  [0, 45, 135].forEach(a => axisLine(s, pl, [0, 0], a, 5.2, hexRgba(p.alert, 0.6)));
  lab(s, pl, '1 eixo · sem rotação', [0, -5.6], p.ok, 0, 0, 12.5);
  s.reserve([P(pl, [-4, -4.8]), P(pl, [4, 4])]);
  return P(pl, rotateAbout([0, -4], [0, 0], 90 * k), 6);
}

const FLAG: P2[] = [[-3.5, 0], [-3.2, 0], [-3.2, 2.2], [-1.6, 3], [-3.2, 3.8], [-3.5, 3.8]];

function paintSimetriasII(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  if (phase === 0) {
    const pl = sheet(s, [-4.4, 5.6], [-1.6, 5]);
    const k1 = still ? 1 : smooth(u * 2.4), k2 = still ? 1 : smooth(u * 2.4 - 1.2);
    const img1 = FLAG.map(q => reflectAcross(q, [0, 0], 90));
    plate(s, pl, FLAG, p.plate, 0, 0.55, 3);
    axisLine(s, pl, [0, 2], 90, 2.8, p.accent, true);
    axisLine(s, pl, [2, 2], 90, 2.8, p.sen, true);
    if (k1 < 0.999) foldPlate(s, pl, FLAG, [0, 0], 90, k1, p.plate2, 3, 0.45);
    else plate(s, pl, img1, p.plate2, 1, 0.4, 3);
    if (k1 >= 0.999 && k2 > 0) foldPlate(s, pl, img1, [2, 0], 90, k2, p.ok, 4, 0.5);
    dash(s, pl, [-3.5, -0.6], [0.5, -0.6], p.point, 4);
    if (k2 > 0.97) {
      seg(s, pl, [-3.5, -0.8], [0.5, -0.8], p.point, 4, 2.4);
      lab(s, pl, 'translação de 4', [-1.5, -0.8], p.point, 0, 14, 12);
    }
    lab(s, pl, 'd = 2', [1, 4.4], p.guide, 0, 0, 12);
    s.reserve([P(pl, [-3.5, -1]), P(pl, [5, 4.6])]);
    return P(pl, [1.6, 3], 4);
  }
  if (phase === 1) {
    const pl = sheet(s, [-6.6, 6.6], [-6.2, 6.2]);
    // Bandeira a −100°: a imagem intermediária fica a 100° e a final a −40°, nenhuma sobre os eixos (0° e 30°).
    const c0 = centroidOf(FLAG);
    const F = FLAG.map(q => rotateAbout([q[0] - c0[0] + 4.4, q[1] - c0[1]], [0, 0], -100));
    const k1 = still ? 1 : smooth(u * 2.4), k2 = still ? 1 : smooth(u * 2.4 - 1.2);
    const img1 = F.map(q => reflectAcross(q, [0, 0], 0));
    axisLine(s, pl, [0, 0], 0, 6, p.accent, true);
    seg(s, pl, [0, 0], onR(6.2, 30), p.sen, 6, 2.2);
    arc(s, pl, [0, 0], 1.6, 0, 30, p.sen, 5);
    lab(s, pl, '30°', onR(2.4, 15), p.sen, 0, 0, 11.5);
    plate(s, pl, F, p.plate, 0, 0.55, 3);
    if (k1 < 0.999) foldPlate(s, pl, F, [0, 0], 0, k1, p.plate2, 3, 0.45);
    else plate(s, pl, img1, p.plate2, 1, 0.4, 3);
    if (k1 >= 0.999 && k2 > 0) foldPlate(s, pl, img1, [0, 0], 30, k2, p.ok, 4, 0.5);
    if (k2 > 0.97) {
      const a0 = dirDeg([0, 0], centroidOf(F));
      pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], 4.6, 6, a0, a0 + 60, 30), p.point, { width: 2.4 });
      lab(s, pl, 'giro de 60°', onR(5.4, a0 + 30), p.point, 0, 0, 12);
    }
    s.reserve([P(pl, [-5.6, -5.6]), P(pl, [5.6, 5.6])]);
    return P(pl, centroidOf(F), 3);
  }
  if (phase === 2) {
    const pl = sheet(s, [-4.6, 6.8], [-4.4, 4.4]);
    const R = 2.2, d = Math.sqrt(3) * R;
    const centers: P2[] = [[0, 0], ...Array.from({ length: 6 }, (_, i) => onR(d, 30 + 60 * i))];
    centers.forEach((c, i) => {
      const hex = regularPoly(6, R, 0, c);
      plate(s, pl, hex, i === 0 || i === 1 || i === 6 ? p.plate : p.plate2, 0, i === 0 || i === 1 || i === 6 ? 0.42 : 0.2, 2);
      outline(s, pl, hex, hexRgba(p.curve2, 0.7), 1.4, 2);
    });
    const V: P2 = [R, 0];
    const spans: [number, number, string][] = [[120, 240, p.accent], [240, 360, p.sen], [0, 120, p.cos]];
    const n = still ? 3 : Math.max(1, Math.ceil(3 * smooth(u * 1.2)));
    spans.slice(0, n).forEach(([a0, a1, c], i) => {
      wedge(s, pl, V, 0.9, a0, a1, c, 4 + (i === n - 1 && !still ? 5 : 0), 0.6);
      lab(s, pl, '120°', onR(1.5, (a0 + a1) / 2, V), c, 0, 0, 11.5);
    });
    dot(s, pl, V, p.point, 7);
    lab(s, pl, `${n} × 120° = ${120 * n}°`, [1, -4], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-4, -4]), P(pl, [6, 4])]);
    return P(pl, V, 5);
  }
  const pl = sheet(s, [-6.4, 6.4], [-6.4, 6.4], true);
  const Pt: P2 = [3, -5];
  dot(s, pl, Pt, p.point, 6, 4);
  lab(s, pl, 'P(3, −5)', Pt, p.point, 32, 6, 12);
  if (phase === 3) {
    const imgs: [P2, string, string, number][] = [
      [reflectX(Pt), '(3, 5)', 'eixo x', 0], [reflectY(Pt), '(−3, −5)', 'eixo y', 90],
      [[-3, 5], '(−3, 5)', 'origem', -1], [reflectDiag(Pt), '(−5, 3)', 'y = x', 45],
    ];
    const on = Math.floor(t * 0.5) % 4;
    imgs.forEach(([q, name, mirror, a], i) => {
      const lit = still || i === on;
      if (!lit) return;
      const col = [p.accent, p.sen, p.cos, p.ok][i];
      const k = still ? 1 : smooth(((t * 0.5) % 1) * 1.6);
      const pos = lerp2(Pt, q, k);
      if (!still) { if (a >= 0) axisLine(s, pl, [0, 0], a, 6.2, col, true); else dot(s, pl, [0, 0], col, 6, 4); }
      dash(s, pl, Pt, pos, col, 4);
      dot(s, pl, pos, col, 7, 4);
      lab(s, pl, still ? name : `${name} · ${mirror}`, q, col, q[0] > 0 ? 34 : -34, q[1] > 0 ? -12 : 12, 12);
    });
    s.reserve([P(pl, [-5, -5]), P(pl, [5, 5])]);
    return P(pl, still ? Pt : imgs[on][0], 7);
  }
  const k1 = still ? 1 : smooth(u * 2.4), k2 = still ? 1 : smooth(u * 2.4 - 1.2);
  const Q1 = reflectX(Pt), Q2 = alt ? reflectDiag(Q1) : reflectY(Q1);
  axisLine(s, pl, [0, 0], 0, 6.2, p.accent, true);
  axisLine(s, pl, [0, 0], alt ? 45 : 90, 6.2, p.sen, true);
  const A = lerp2(Pt, Q1, k1);
  dash(s, pl, Pt, A, p.accent, 4);
  dot(s, pl, A, p.accent, 7, 4);
  if (k1 > 0.97) lab(s, pl, '(3, 5)', Q1, p.accent, 30, -10, 12);
  if (k1 > 0.97 && k2 > 0) {
    const B = lerp2(Q1, Q2, k2);
    dash(s, pl, Q1, B, p.sen, 4);
    dot(s, pl, B, p.sen, 7, 4);
  }
  if (k2 > 0.97) {
    const a0 = dirDeg([0, 0], Pt), turn = alt ? 90 : 180;
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, [0, 0], 2.2, 6, a0, a0 + turn, 40), p.point, { width: 2.6 });
    lab(s, pl, alt ? '(5, 3)' : '(−3, 5)', Q2, p.sen, alt ? 30 : -34, alt ? -12 : -12, 12.5);
    lab(s, pl, `giro de ${turn}°`, onR(3.2, a0 + turn / 2), p.point, 0, 0, 12);
  }
  s.reserve([P(pl, [-5, -5]), P(pl, [5, 5])]);
  return P(pl, k2 > 0 ? Q2 : A, 7);
}

// ───────────────────────── Congruências ─────────────────────────

const TRI345: P2[] = [[0, 0], [4, 0], [0, 3]];

function labelSides(s: Scene, pl: ReturnType<typeof sheet>, T: readonly P2[], names: [string, string, string], color: string, z = 0) {
  const c = centroidOf(T);
  void z;
  sideLabel(s, pl, T[0], T[1], names[0], color, c, 11.5);
  sideLabel(s, pl, T[1], T[2], names[1], color, c, 11.5);
  sideLabel(s, pl, T[2], T[0], names[2], color, c, 11.5);
}

function paintCongruencias(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const sides: [string, string, string] = ['4', '5', '3'];
  if (phase === 0) {
    const pl = sheet(s, [-8.4, 5.2], [-1.6, 4.4]);
    const k = still ? 1 : smooth(u * 1.2);
    plate(s, pl, TRI345, p.plate2, 0, 0.24, 2);
    outline(s, pl, TRI345, p.curve2, 2);
    const moved = TRI345.map(q => { const r = rotateAbout(q, [0, 0], -70 * (1 - k)); return [r[0] - 7.6 * (1 - k), r[1] + 0.4 * (1 - k)] as P2; });
    const lift = 10 * Math.sin(Math.PI * k);
    plate(s, pl, moved, p.plate, 3 + lift, 0.5, 3);
    outline(s, pl, moved, p.accent, 2.4, 4 + lift);
    labelSides(s, pl, TRI345, sides, p.guide);
    lab(s, pl, k > 0.97 ? 'coincide: k = 1' : 'mesmo tamanho', [-4, 3.8], k > 0.97 ? p.ok : p.guide, 0, 0, 12.5);
    s.reserve([P(pl, [-7.6, -0.6]), P(pl, [4, 3.6])]);
    return P(pl, moved[2], 4 + lift);
  }
  if (phase === 1) {
    const pl = sheet(s, [-6.8, 10.8], [-5.4, 4]);
    plate(s, pl, TRI345, p.plate, 0, 0.5, 3);
    labelSides(s, pl, TRI345, sides, p.guide);
    const moves: { f: (q: P2, k: number) => P2; name: string; col: string; at: P2 }[] = [
      { f: (q, k) => [q[0] + 6 * k, q[1]], name: 'translação', col: p.sen, at: [8, 3.6] },
      { f: (q, k) => rotateAbout(q, [2, -0.75], 180 * k), name: 'rotação', col: p.cos, at: [2, -5] },
      { f: (q, k) => [q[0] + (-2 - 2 * q[0]) * k, q[1]], name: 'reflexão', col: p.accent, at: [-4.4, 3.6] },
    ];
    const ph = t * 0.4, on = Math.floor(ph) % 3, kf = smooth((ph % 1) * 1.4);
    dash(s, pl, [-1, -0.6], [-1, 3.6], p.accent, 2);
    moves.forEach((m, i) => {
      if (!still && i > on) return;
      const k = still || i < on ? 1 : kf;
      const img = TRI345.map(q => m.f(q, k));
      const lift = i === 2 ? 0 : 8 * Math.sin(Math.PI * k);
      if (i === 2 && k < 0.999) foldPlate(s, pl, TRI345, [-1, 0], 90, k, m.col, 2, 0.45);
      else plate(s, pl, img, m.col, 2 + lift, 0.42, 3);
      if (k > 0.97) {
        labelSides(s, pl, img, sides, m.col);
        lab(s, pl, m.name, m.at, m.col, 0, 0, 12);
      }
    });
    s.reserve([P(pl, [-5, -4.5]), P(pl, [10, 3.6])]);
    return P(pl, still ? [6, 3] : TRI345.map(q => moves[on].f(q, kf))[2], 3);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.4, 9.4], [-1.6, 4]);
    const T: P2[] = [[0, 0], [3, 0], [1, 2]], v: P2 = [5, 0];
    const k = still ? 1 : smooth(u * 1.2);
    plate(s, pl, T, p.plate, 0, 0.42, 3);
    const img = T.map(q => [q[0] + v[0] * k, q[1] + v[1] * k] as P2);
    plate(s, pl, img, p.plate2, 2 + 6 * Math.sin(Math.PI * k), 0.5, 3);
    T.forEach((q, i) => {
      seg(s, pl, q, img[i], [p.sen, p.cos, p.accent][i], 5 + i, 2);
      dot(s, pl, img[i], [p.sen, p.cos, p.accent][i], 6, 3);
    });
    ['A', 'B', 'C'].forEach((n, i) => { lab(s, pl, n, T[i], p.point, -12, 10, 12); lab(s, pl, `${n}′`, img[i], p.point, 14, -10, 12); });
    lab(s, pl, `AA′ = BB′ = CC′ = ${num(5 * k)}`, [4, 3.4], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [0, 0]), P(pl, [8, 2])]);
    return P(pl, img[2], 4);
  }
  if (phase === 3) {
    const pl = sheet(s, [-5.6, 5.6], [-3.6, 5.6]);
    const tri = regularPoly(3, 4, 90);
    const axes = [90, 210, 330];
    plate(s, pl, tri, p.plate, 0, 0.36, 3);
    if (still) {
      axes.forEach(a => axisLine(s, pl, [0, 0], a, 4.8, p.accent, true));
      lab(s, pl, '3 eixos', [0, -3.2], p.ok, 0, 0, 12.5);
      s.reserve([P(pl, [-3.5, -2]), P(pl, [3.5, 4])]);
      return P(pl, tri[0]);
    }
    const ph = t * 0.5, i = Math.floor(ph) % 3, k = smooth((ph % 1) * 1.35);
    foldPlate(s, pl, halfOf(tri, [0, 0], axes[i], true), [0, 0], axes[i], k, p.plate2, 3, 0.5);
    axisLine(s, pl, [0, 0], axes[i], 4.8, p.accent, true);
    lab(s, pl, `eixo ${i + 1} de 3`, [0, -3.2], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-3.5, -2]), P(pl, [3.5, 4])]);
    return P(pl, onR(2, axes[i] + 90), 3 + 14 * Math.sin(Math.PI * k));
  }
  const k = still ? 1 : smooth(u * 1.2);
  if (!alt) {
    const pl = sheet(s, [-6.4, 5.6], [-1.8, 5.4]);
    const O: P2 = [-1, -1];
    plate(s, pl, TRI345, p.plate, 0, 0.45, 3);
    labelSides(s, pl, TRI345, sides, p.guide);
    const img = TRI345.map(q => rotateAbout(q, O, 90 * k));
    plate(s, pl, img, p.plate2, 2 + 6 * Math.sin(Math.PI * k), 0.5, 3);
    dot(s, pl, O, p.point, 6);
    lab(s, pl, 'O', O, p.point, -12, 10, 12);
    pushCurve(s.items, s.ctx, s.camera, circlePts(pl, O, dist(O, TRI345[1]), 4, dirDeg(O, TRI345[1]), dirDeg(O, TRI345[1]) + 90 * k, 30), hexRgba(p.accent, 0.8), { width: 2, dashed: true });
    if (k > 0.97) labelSides(s, pl, img, sides, p.ok);
    lab(s, pl, `giro ${br(90 * k, 0)}°`, [3.6, 4.4], p.accent, 0, 0, 12.5);
    s.reserve([P(pl, [-5, -1]), P(pl, [4, 4])]);
    return P(pl, img[1], 3);
  }
  const pl = sheet(s, [-1.6, 8.2], [-1.6, 6]);
  const sc = 1 + 0.5 * k;
  const img = TRI345.map(([x, y]) => [x * sc, y * sc] as P2);
  plate(s, pl, img, p.alert, 0, 0.3, 2);
  outline(s, pl, img, p.alert, 2.2, 2);
  plate(s, pl, TRI345, p.plate, 2, 0.5, 3);
  labelSides(s, pl, img, [num(4 * sc), num(5 * sc), num(3 * sc)], p.alert);
  lab(s, pl, 'semelhante, não congruente', [5, 5.4], p.alert, 0, 0, 12);
  s.reserve([P(pl, [0, 0]), P(pl, [6, 4.5])]);
  return P(pl, img[1], 3);
}

const PAINTERS: Record<MathAreaKey, (s: Scene) => Vec3> = {
  semelhanca: paintSemelhanca,
  razoesAreas: paintRazoesAreas,
  areaCirculo: paintAreaCirculo,
  areasFiguras: paintAreasFiguras,
  areasPoligonos: paintAreasPoligonos,
  simetriasI: paintSimetriasI,
  simetriasII: paintSimetriasII,
  congruencias: paintCongruencias,
};

export function makeMathAreaPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathAreaKey,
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
