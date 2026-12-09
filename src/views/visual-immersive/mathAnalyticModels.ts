import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { alongPath, beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import {
  DEG, MATH_PALETA, at, br, pushAngleArc, pushAxes, pushBar, pushBoard, pushCurve, pushDot, pushGrid, pushPlate,
  sweep, type MathPaleta, type MathPlane,
} from './mathKit';
import { frustumMesh, pushSolid } from './mathSolids';
import type { MathAnalyticKey } from './mathAnalyticChapters';
import {
  hexRgba, paintFloorGrid, pushPolyline3D, pushShadedFace,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D da geometria analítica. Cada valor escrito na
 * cena sai destas funções aplicadas à mesma geometria desenhada: o "1,2" da
 * distância é o comprimento do segmento perpendicular na tela, e o "área = 0"
 * do alinhamento é a fórmula aplicada aos três pontos que estão ali.
 */

type P2 = [number, number];
/** Reta na forma geral ax + by + c = 0. */
export type Line = [number, number, number];

export const distance = (A: P2, B: P2) => Math.hypot(B[0] - A[0], B[1] - A[1]);
/** Área do triângulo pela fórmula das coordenadas (sem módulo, para ler a orientação). */
export const signedArea = (A: P2, B: P2, C: P2) => (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])) / 2;
export const triangleAreaPts = (A: P2, B: P2, C: P2) => Math.abs(signedArea(A, B, C));
/** Completa quadrados em x² + y² + Dx + Ey + F = 0: centro e k = r² (pode ser zero ou negativo). */
export const completeSquares = (D: number, E: number, F: number) => ({ a: -D / 2, b: -E / 2, k: (D * D) / 4 + (E * E) / 4 - F });
export const slope = (A: P2, B: P2) => (B[1] - A[1]) / (B[0] - A[0]);
export const lineValue = (L: Line, P: P2) => L[0] * P[0] + L[1] * P[1] + L[2];
export const pointLineDistance = (P: P2, L: Line) => Math.abs(lineValue(L, P)) / Math.hypot(L[0], L[1]);
/** Pé da perpendicular de P sobre a reta. */
export function footOf(P: P2, L: Line): P2 {
  const k = lineValue(L, P) / (L[0] ** 2 + L[1] ** 2);
  return [P[0] - L[0] * k, P[1] - L[1] * k];
}
/** Encontro de y = m1 x + n1 e y = m2 x + n2. */
export function meet(m1: number, n1: number, m2: number, n2: number): P2 {
  const x = (n2 - n1) / (m1 - m2);
  return [x, m1 * x + n1];
}
/** Menor ângulo entre duas retas, em graus (90 quando m1·m2 = −1). */
export function angleBetween(m1: number, m2: number) {
  const den = 1 + m1 * m2;
  if (Math.abs(den) < 1e-12) return 90;
  return Math.atan(Math.abs((m1 - m2) / den)) / DEG;
}
/** Discriminante de 3x + 4y = c contra x² + y² = 25, depois de substituir y. */
export const tangentDelta = (c: number) => 40000 - 64 * c * c;
/** Raízes em x de 25x² − 6cx + c² − 400 = 0 (vazio quando Δ < 0). */
export function lineCircleXs(c: number): number[] {
  const d = 36 * c * c - 100 * (c * c - 400);
  if (d < -1e-9) return [];
  if (Math.abs(d) < 1e-9) return [(6 * c) / 50];
  return [(6 * c - Math.sqrt(d)) / 50, (6 * c + Math.sqrt(d)) / 50];
}
export const ellipseFocus = (a: number, b: number) => Math.sqrt(a * a - b * b);
export const hyperbolaFocus = (a: number, b: number) => Math.sqrt(a * a + b * b);
/**
 * Corte do cone duplo (semiabertura α) pelo plano y = y0 + x·tg φ. A curva é
 * elipse quando k = tg α · tg φ < 1, parábola em k = 1 e hipérbole acima.
 */
export const conicKind = (alphaDeg: number, phiDeg: number) => {
  const k = Math.tan(alphaDeg * DEG) * Math.tan(phiDeg * DEG);
  return Math.abs(k - 1) < 0.03 ? 'parábola' : k < 1 ? 'elipse' : 'hipérbole';
};

export function mathAnalyticMetricsAt(
  key: MathAnalyticKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'introAnalitica': return { primaryCoord: u, secondaryValue: distance([1, 2], [4, 6]), tertiaryValue: triangleAreaPts([1, 1], [3, 5], [5, 9]) };
    case 'circunferencia': return { primaryCoord: u, secondaryValue: completeSquares(-6, 4, 13).k, tertiaryValue: completeSquares(-6, 4, alt ? 17 : 4).k };
    case 'reta': return { primaryCoord: u, secondaryValue: slope([1, 2], [4, 8]), tertiaryValue: alt ? -3 / 4 : 4 / 3 };
    case 'duasRetas': return { primaryCoord: u, secondaryValue: angleBetween(3, alt ? -1 / 3 : -1 / 2), tertiaryValue: meet(3, 1, -0.5, 4)[0] };
    case 'distanciaPR': return { primaryCoord: u, secondaryValue: pointLineDistance(alt ? [4, 0] : [2, 3], [3, 4, -12]), tertiaryValue: triangleAreaPts([0, 0], [6, 0], [2, 5]) };
    case 'retaCirc': return { primaryCoord: u, secondaryValue: tangentDelta(alt ? 20 : 25), tertiaryValue: lineCircleXs(alt ? 20 : 25).length };
    case 'conicas': return { primaryCoord: u, secondaryValue: ellipseFocus(3, 2), tertiaryValue: hyperbolaFocus(3, 2) };
    default: return { primaryCoord: u, secondaryValue: lineValue([2, 1, -4], [0, 0]), tertiaryValue: alt ? Infinity : 50 };
  }
}

type Items = RenderItem3D[];
type Ctx = CanvasRenderingContext2D;

interface Scene {
  items: Items; ctx: Ctx; camera: Camera3D; p: MathPaleta;
  addLabel: (text: string, pos: Vec3, color: string, fontSize?: number) => void;
  reserve: (points: readonly Vec3[], pad?: number) => void;
  t: number; u: number; phase: number; alt: boolean;
  /** Movimento reduzido: o lugar geométrico aparece fechado, não no instante fixo de t. */
  still: boolean;
}

const smooth = (x: number) => x * x * (3 - 2 * x);
const BOARD = { x0: -106, x1: 110, y0: -58, y1: 64 };

/**
 * Monta lousa, grade e eixos para a janela [xr] × [yr] com escala uniforme:
 * ângulo reto precisa parecer reto, então x e y usam a mesma escala e a
 * janela fica centrada na lousa.
 */
function plane(s: Scene, xr: P2, yr: P2, step = 1): MathPlane {
  const W = BOARD.x1 - BOARD.x0 - 16, H = BOARD.y1 - BOARD.y0 - 14;
  const k = Math.min(W / (xr[1] - xr[0]), H / (yr[1] - yr[0]));
  const ox = (BOARD.x0 + BOARD.x1) / 2 - ((xr[0] + xr[1]) / 2) * k;
  const oy = (BOARD.y0 + BOARD.y1) / 2 - ((yr[0] + yr[1]) / 2) * k;
  const pl: MathPlane = { ox, oy, s: k };
  // A câmera do kit é ajustada pela largura do palco; uma janela alta (reta de 0 a 9 em y) ocupava só
  // um terço da lousa e da tela. A lousa passa a ter o tamanho da janela e a câmera amplia na mesma
  // razão, com teto para a cena não invadir título e legenda.
  const bx0 = ox + xr[0] * k - 8, bx1 = ox + xr[1] * k + 8;
  const by0 = oy + yr[0] * k - 7, by1 = oy + yr[1] * k + 7;
  s.camera.scale *= Math.min(1.45, (BOARD.x1 - BOARD.x0) / (bx1 - bx0));
  pushBoard(s.items, s.ctx, s.camera, bx0, bx1, by0, by1, s.p);
  pushGrid(s.items, s.ctx, s.camera, pl, xr, yr, step, s.p);
  pushAxes(s.items, s.ctx, s.camera, pl, [xr[0], xr[1]], [yr[0], yr[1]], s.p);
  return pl;
}

const P = (pl: MathPlane, q: P2, z = 0): Vec3 => at(pl, q[0], q[1], z);
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  s.addLabel(text, [at(pl, q[0], q[1])[0] + dx, at(pl, q[0], q[1])[1] + dy, 4], color, size);

/** Trecho da reta ax + by + c = 0 dentro da janela. */
function clipLine(L: Line, xr: P2, yr: P2): [P2, P2] | null {
  const [a, b, c] = L;
  const pts: P2[] = [];
  if (Math.abs(b) > 1e-12) for (const x of xr) { const y = -(a * x + c) / b; if (y >= yr[0] - 1e-9 && y <= yr[1] + 1e-9) pts.push([x, y]); }
  if (Math.abs(a) > 1e-12) for (const y of yr) { const x = -(b * y + c) / a; if (x >= xr[0] - 1e-9 && x <= xr[1] + 1e-9) pts.push([x, y]); }
  if (pts.length < 2) return null;
  pts.sort((p1, p2) => p1[0] - p2[0] || p1[1] - p2[1]);
  return [pts[0], pts[pts.length - 1]];
}

/** Recorta o polígono ao semiplano ax + by + c ≤ 0 (Sutherland–Hodgman). */
function clipHalf(poly: P2[], L: Line): P2[] {
  const out: P2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const A = poly[i], B = poly[(i + 1) % poly.length];
    const fa = lineValue(L, A), fb = lineValue(L, B);
    if (fa <= 0) out.push(A);
    if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) {
      const k = fa / (fa - fb);
      out.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]);
    }
  }
  return out;
}

const rect = (xr: P2, yr: P2): P2[] => [[xr[0], yr[0]], [xr[1], yr[0]], [xr[1], yr[1]], [xr[0], yr[1]]];

/** Reta como barra 3D sobre a lousa. */
function drawLine(s: Scene, pl: MathPlane, L: Line, xr: P2, yr: P2, color: string, opts?: { z?: number; dashed?: boolean; thick?: number }) {
  const seg = clipLine(L, xr, yr);
  if (!seg) return null;
  const z = opts?.z ?? 3;
  if (opts?.dashed) pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, seg[0], z), P(pl, seg[1], z)], color, { width: 2.2, dashed: true, zBias: -6 });
  else pushBar(s.items, s.ctx, s.camera, P(pl, seg[0], z), P(pl, seg[1], z), color, opts?.thick ?? 2.8);
  return seg;
}

/** Região do plano como placa erguida da lousa. */
function region(s: Scene, pl: MathPlane, poly: P2[], color: string, lift: number, alpha = 0.3) {
  if (poly.length < 3) return;
  pushPlate(s.items, s.ctx, s.camera, poly.map(q => P(pl, q, lift)), color, { alpha, depth: 3 });
}

/** Curva paramétrica no plano. */
function param(pl: MathPlane, f: (t: number) => P2, t0: number, t1: number, n = 120, z = 2): Vec3[] {
  return Array.from({ length: n + 1 }, (_, i) => P(pl, f(t0 + ((t1 - t0) * i) / n), z));
}

function rightMark(s: Scene, pl: MathPlane, corner: P2, d1: P2, d2: P2, size: number, color: string) {
  const n1 = Math.hypot(...d1), n2 = Math.hypot(...d2);
  const a: P2 = [corner[0] + (d1[0] / n1) * size, corner[1] + (d1[1] / n1) * size];
  const c: P2 = [corner[0] + (d2[0] / n2) * size, corner[1] + (d2[1] / n2) * size];
  const b: P2 = [a[0] + c[0] - corner[0], a[1] + c[1] - corner[1]];
  pushPolyline3D(s.items, s.ctx, s.camera, [P(pl, a, 4), P(pl, b, 4), P(pl, c, 4)], color, { width: 1.6, zBias: -7 });
}

// ───────────────────────── Introdução ─────────────────────────

function paintIntro(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, u, phase, alt } = s;
  if (phase === 0 || phase === 1) {
    const xr: P2 = [-2, 8], yr: P2 = [-1, 7];
    const pl = plane(s, xr, yr);
    const A: P2 = [1, 2], B: P2 = [4, 6];
    if (phase === 0) {
      // O caminhante faz o endereço: anda x na horizontal, depois y na vertical.
      const target = Math.floor(t / 4) % 2 === 0 ? A : B;
      const path = [P(pl, [0, 0], 4), P(pl, [target[0], 0], 4), P(pl, target, 4)];
      pushPolyline3D(items, ctx, camera, path, hexRgba(p.guide, 0.7), { width: 1.6, dashed: true, zBias: -5 });
      pushDot(items, ctx, camera, alongPath(path, Math.min(0.999, (t % 4) / 3)), p.point, 3.6, true);
      lab(s, pl, `x = ${target[0]}`, [target[0] / 2, 0], p.cos, 0, -12);
      lab(s, pl, `y = ${target[1]}`, [target[0], target[1] / 2], p.sen, 22, 0);
    } else {
      const C: P2 = [4, 2];
      region(s, pl, [A, C, B], p.plate, 1, 0.24);
      pushBar(items, ctx, camera, P(pl, A, 4), P(pl, C, 4), p.cos, 3);
      pushBar(items, ctx, camera, P(pl, C, 4), P(pl, B, 4), p.sen, 3);
      pushBar(items, ctx, camera, P(pl, A, 5), P(pl, B, 5), p.curve, 3.6);
      pushDot(items, ctx, camera, alongPath([P(pl, A, 6), P(pl, B, 6)], (t * 0.3) % 1), p.point, 3, true);
      lab(s, pl, 'Δx = 3', [2.5, 2], p.cos, 0, -12);
      lab(s, pl, 'Δy = 4', [4, 4], p.sen, 26, 0);
      lab(s, pl, `d = ${br(distance(A, B), 0)}`, [2.5, 4], p.curve, -26, 8, 12.5);
    }
    pushDot(items, ctx, camera, P(pl, A, 5), p.plate2, 4, true);
    pushDot(items, ctx, camera, P(pl, B, 5), p.plate2, 4, true);
    lab(s, pl, 'A(1, 2)', A, p.plate2, -26, 8);
    lab(s, pl, 'B(4, 6)', B, p.plate2, 0, 14);
    s.reserve([P(pl, [0, 0]), P(pl, B)]);
    return P(pl, [5, 1]);
  }
  if (phase === 2) {
    const xr: P2 = [-3, 9], yr: P2 = [-1, 10];
    const pl = plane(s, xr, yr);
    const A: P2 = [1, 1], B: P2 = [3, 5];
    const C: P2 = [5, 9 - 3 * (1 - smooth(u))];
    const area = triangleAreaPts(A, B, C);
    region(s, pl, [A, B, C], area < 1e-6 ? p.ok : p.plate2, 1, 0.3);
    if (area < 0.05) drawLine(s, pl, [2, -1, -1], xr, yr, p.ok, { thick: 2.2 });
    for (const [q, name] of [[A, 'A(1, 1)'], [B, 'B(3, 5)'], [C, area < 0.05 ? 'C(5, 9)' : 'C']] as const) {
      pushDot(items, ctx, camera, P(pl, q, 5), p.point, 3.8, true);
      lab(s, pl, name, q, p.point, 30, -4);
    }
    lab(s, pl, `área = ${br(area, 1)}`, [5.6, 3], area < 0.05 ? p.ok : p.plate2, 10, 0, 12.5);
    s.reserve([P(pl, A), P(pl, [5, 9])]);
    return P(pl, [6, 1]);
  }
  if (phase === 3) {
    const xr: P2 = [-5, 5], yr: P2 = [-4, 4];
    const pl = plane(s, xr, yr);
    const ang = t * 0.55;
    const Q: P2 = [3.2 * Math.cos(ang), 2.6 * Math.sin(ang)];
    const quad = Q[0] >= 0 ? (Q[1] >= 0 ? 0 : 3) : Q[1] >= 0 ? 1 : 2;
    const quads: [P2, P2, string][] = [[[0, 5], [0, 4], '1º (+, +)'], [[-5, 0], [0, 4], '2º (−, +)'], [[-5, 0], [-4, 0], '3º (−, −)'], [[0, 5], [-4, 0], '4º (+, −)']];
    quads.forEach(([qx, qy, name], i) => {
      region(s, pl, rect(qx, qy), i === quad ? p.accent : p.plate, i === quad ? 5 : 1, i === quad ? 0.32 : 0.1);
      lab(s, pl, name, [(qx[0] + qx[1]) / 2, (qy[0] + qy[1]) / 2 + (qy[0] < 0 ? -1.2 : 1.2)], i === quad ? p.accent : p.guide, 0, 0, 11);
    });
    pushDot(items, ctx, camera, P(pl, Q, 8), p.point, 4.2, true);
    s.reserve([P(pl, [-5, -4]), P(pl, [5, 4])]);
    return P(pl, [0, -3.2]);
  }
  const xr: P2 = [-5, 5], yr: P2 = [-4, 4];
  const pl = plane(s, xr, yr);
  const Pt: P2 = [3, 2], img: P2 = alt ? [-3, -2] : [3, -2];
  const k = smooth(u);
  const moving: P2 = [Pt[0] + (img[0] - Pt[0]) * k, Pt[1] + (img[1] - Pt[1]) * k];
  pushPolyline3D(items, ctx, camera, [P(pl, Pt, 4), P(pl, img, 4)], hexRgba(p.guide, 0.8), { width: 1.6, dashed: true, zBias: -5 });
  if (alt) pushDot(items, ctx, camera, P(pl, [0, 0], 5), p.accent, 4.6, true);
  else {
    pushBar(items, ctx, camera, P(pl, [-5, 0], 3), P(pl, [5, 0], 3), p.accent, 2.6);
    rightMark(s, pl, [3, 0], [0, 1], [-1, 0], 0.4, p.guide);
  }
  pushDot(items, ctx, camera, P(pl, Pt, 5), p.plate2, 4, true);
  pushDot(items, ctx, camera, P(pl, img, 5), p.ok, 4, true);
  pushDot(items, ctx, camera, P(pl, moving, 8), p.point, 3.4, true);
  lab(s, pl, 'P(3, 2)', Pt, p.plate2, 30, 6);
  lab(s, pl, alt ? "P'(−3, −2)" : "P'(3, −2)", img, p.ok, alt ? -36 : 34, -6);
  lab(s, pl, alt ? 'origem' : 'eixo x', alt ? [0, 0] : [-4, 0], p.accent, alt ? 24 : 0, alt ? 12 : 10);
  s.reserve([P(pl, Pt), P(pl, img)]);
  return P(pl, alt ? [3, 2] : [-3, 2]);
}

// ───────────────────────── Circunferência ─────────────────────────

function circlePts(pl: MathPlane, c: P2, r: number, z = 3, n = 72) {
  return param(pl, th => [c[0] + r * Math.cos(th), c[1] + r * Math.sin(th)], 0, Math.PI * 2, n, z);
}

function paintCircunferencia(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, u, phase, alt } = s;
  if (phase <= 2) {
    const xr: P2 = [-5, 9], yr: P2 = [-9, 3];
    const pl = plane(s, xr, yr);
    const C: P2 = [2, -3], r = 4;
    pushDot(items, ctx, camera, P(pl, C, 5), p.accent, 4, true);
    lab(s, pl, 'C(2, −3)', C, p.accent, 0, -14);
    if (phase === 0) {
      const n = s.still ? 36 : Math.min(36, 1 + Math.floor((t * 8) % 46));
      let last: P2 = C;
      for (let i = 0; i < n; i++) {
        const th = (i / 36) * Math.PI * 2;
        last = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)];
        pushDot(items, ctx, camera, P(pl, last, 4), i === n - 1 ? p.point : p.curve2, i === n - 1 ? 3.8 : 3, i === n - 1);
      }
      pushBar(items, ctx, camera, P(pl, C, 3), P(pl, last, 3), p.plate2, 2.6);
      lab(s, pl, 'r = 4', [(C[0] + last[0]) / 2, (C[1] + last[1]) / 2], p.plate2, 0, 12, 12);
    } else {
      pushCurve(items, ctx, camera, circlePts(pl, C, r), p.curve2, { width: 3 });
      const th = t * 0.7;
      const Q: P2 = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)];
      if (phase === 1) {
        const K: P2 = [Q[0], C[1]];
        region(s, pl, [C, K, Q], p.plate, 1, 0.2);
        pushBar(items, ctx, camera, P(pl, C, 4), P(pl, K, 4), p.cos, 2.6);
        pushBar(items, ctx, camera, P(pl, K, 4), P(pl, Q, 4), p.sen, 2.6);
        pushBar(items, ctx, camera, P(pl, C, 5), P(pl, Q, 5), p.plate2, 3.2);
        lab(s, pl, `x − 2 = ${br(Q[0] - 2, 1)}`, [(C[0] + K[0]) / 2, C[1]], p.cos, 0, Q[1] > C[1] ? -12 : 12, 11);
        lab(s, pl, `y + 3 = ${br(Q[1] + 3, 1)}`, [Q[0], (Q[1] + C[1]) / 2], p.sen, Q[0] > C[0] ? 44 : -44, 0, 11);
        lab(s, pl, '(x − 2)² + (y + 3)² = 16', [2, 2.2], p.guide, 0, 0, 11.5);
      } else {
        // A forma geral com y = 0 dá x² − 4x − 3 = 0: x = 2 ± √7, os cortes no eixo x.
        for (const x of [2 - Math.sqrt(7), 2 + Math.sqrt(7)]) {
          pushDot(items, ctx, camera, P(pl, [x, 0], 6), p.ok, 4, true);
          lab(s, pl, br(x, 2), [x, 0], p.ok, 0, 14, 11);
        }
        pushDot(items, ctx, camera, P(pl, Q, 6), p.point, 3.4, true);
        lab(s, pl, 'x² + y² − 4x + 6y − 3 = 0', [2, -8.4], p.curve2, 0, 0, 11.5);
        lab(s, pl, 'y = 0: x = 2 ± √7', [2, 2.2], p.ok, 0, 0, 11);
      }
    }
    s.reserve([P(pl, [-2, -7]), P(pl, [6, 1])]);
    return P(pl, [-2.2, 1]);
  }
  const xr: P2 = [-3, 9], yr: P2 = [-6, 3];
  const pl = plane(s, xr, yr);
  const C: P2 = [3, -2];
  if (phase === 3) {
    const r = 3 * (1 - smooth(u));
    if (r > 0.02) pushCurve(items, ctx, camera, circlePts(pl, C, r), p.curve2, { width: 3 });
    pushDot(items, ctx, camera, P(pl, C, 5), r < 0.05 ? p.point : p.accent, r < 0.05 ? 5 : 3.4, true);
    lab(s, pl, `k = ${br(r * r, 1)}`, [6, 2.2], p.accent, 0, 0, 12.5);
    lab(s, pl, r < 0.05 ? 'só o ponto (3, −2)' : 'raio encolhendo', [4.6, -5.4], r < 0.05 ? p.point : p.guide, 0, 0, 11);
  } else if (!alt) {
    const r = 3 + 0.12 * Math.sin(t * 2.2);
    pushCurve(items, ctx, camera, circlePts(pl, C, 3), p.ok, { width: 3 });
    pushPolyline3D(items, ctx, camera, circlePts(pl, C, r, 6), hexRgba(p.ok, 0.35), { width: 1.2, zBias: -2 });
    pushBar(items, ctx, camera, P(pl, C, 4), P(pl, [C[0] + 3 * Math.cos(t * 0.6), C[1] + 3 * Math.sin(t * 0.6)], 4), p.plate2, 2.6);
    pushDot(items, ctx, camera, P(pl, C, 5), p.accent, 3.8, true);
    lab(s, pl, 'k = 9 > 0: r = 3', [3, 2.2], p.ok, 0, 0, 12);
  } else {
    pushPolyline3D(items, ctx, camera, circlePts(pl, C, 2, 3), p.alert, { width: 2, dashed: true, zBias: -4, alpha: 0.5 + 0.3 * Math.sin(t * 2) });
    pushDot(items, ctx, camera, P(pl, C, 5), p.alert, 3.2);
    lab(s, pl, 'r² = −4: nenhum ponto', [3, 2.2], p.alert, 0, 0, 12);
  }
  s.reserve([P(pl, [0, -5]), P(pl, [6, 1])]);
  return P(pl, [0, 1]);
}

// ───────────────────────── Reta ─────────────────────────

function paintReta(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, u, phase, alt } = s;
  if (phase <= 2) {
    const xr: P2 = [-2, 8], yr: P2 = [-1, 9];
    const pl = plane(s, xr, yr);
    const A: P2 = [1, 2], B: P2 = [4, 8];
    if (phase === 0) {
      drawLine(s, pl, [2, -1, 0], xr, yr, p.curve);
      region(s, pl, [A, [4, 2], B], p.plate, 1, 0.16);
      pushBar(items, ctx, camera, P(pl, A, 4), P(pl, [4, 2], 4), p.cos, 2.8);
      pushBar(items, ctx, camera, P(pl, [4, 2], 4), P(pl, B, 4), p.sen, 2.8);
      // Degrau unitário (1 por 2) que anda ao longo da reta: a razão não muda em lugar nenhum.
      const x0 = 0.2 + ((t * 0.5) % 3.6);
      const st = [P(pl, [x0, 2 * x0], 7), P(pl, [x0 + 1, 2 * x0], 7), P(pl, [x0 + 1, 2 * x0 + 2], 7)];
      pushPolyline3D(items, ctx, camera, st, p.accent, { width: 2.2, zBias: -8 });
      lab(s, pl, 'Δx = 3', [2.5, 2], p.cos, 0, -12);
      lab(s, pl, 'Δy = 6', [4, 5], p.sen, 26, 0);
      lab(s, pl, 'm = 6/3 = 2', [5, 3], p.curve, 24, -10, 12.5);
    } else if (phase === 1) {
      drawLine(s, pl, [2, -1, 0], xr, yr, p.curve);
      pushAngleArc(items, ctx, camera, P(pl, [0, 0], 3), 1.1 * pl.s, 0, Math.atan(2), p.accent);
      region(s, pl, [[0, 0], [1, 0], [1, 2]], p.plate, 1, 0.3);
      pushDot(items, ctx, camera, P(pl, [((t * 0.35) % 1) * 4.4, ((t * 0.35) % 1) * 8.8], 6), p.point, 3, true);
      lab(s, pl, '≈ 63,4°', [1.6, 0.6], p.accent, 10, 0, 12);
      lab(s, pl, 'tg = 2/1', [1, 1], p.plate, 30, 0, 11);
    } else {
      const n = 3 * (1 - smooth(u));
      drawLine(s, pl, [2, -1, n], xr, yr, p.curve);
      if (n > 0.05) drawLine(s, pl, [2, -1, 0], xr, yr, hexRgba(p.guide, 0.5), { dashed: true });
      pushDot(items, ctx, camera, P(pl, [0, n], 6), p.point, 4.2, true);
      pushDot(items, ctx, camera, P(pl, A, 5), p.plate2, 3.4);
      lab(s, pl, `n = ${br(n, 1)}`, [0, n], p.point, -30, 0, 12);
      lab(s, pl, n < 0.05 ? 'y = 2x' : `y = 2x + ${br(n, 1)}`, [4.6, 4], p.curve, 0, 0, 12.5);
    }
    pushDot(items, ctx, camera, P(pl, A, 5), p.plate2, 3.6, true);
    pushDot(items, ctx, camera, P(pl, B, 5), p.plate2, 3.6, true);
    lab(s, pl, 'A', A, p.plate2, -12, 8);
    lab(s, pl, 'B', B, p.plate2, -12, 8);
    s.reserve([P(pl, [0, 0]), P(pl, B)]);
    return P(pl, [5, 0.5]);
  }
  const xr: P2 = [-2, 9], yr: P2 = [-1, 8];
  const pl = plane(s, xr, yr);
  const r: Line = [3, 4, -12];
  const Q: P2 = [2, 5];
  drawLine(s, pl, r, xr, yr, p.cos);
  lab(s, pl, '3x + 4y − 12 = 0', [5.4, -0.6], p.cos, 0, 0, 11);
  const th1 = Math.atan2(-3, 4);
  if (phase === 3) {
    const th = th1 + (Math.PI / 2) * smooth(u);
    const L: Line = [Math.sin(th), -Math.cos(th), -(Math.sin(th) * Q[0] - Math.cos(th) * Q[1])];
    drawLine(s, pl, L, xr, yr, p.sen);
    if (u > 0.98) {
      const F = footOf(Q, r);
      rightMark(s, pl, F, [4, -3], [3, 4], 0.45, p.guide);
    }
    pushDot(items, ctx, camera, P(pl, Q, 6), p.point, 4, true);
    lab(s, pl, 'm₁ = −3/4', [6, 1.2], p.cos, 0, 0, 11.5);
    lab(s, pl, `m₂ = ${u > 0.98 ? '4/3' : br(Math.tan(th), 2)}`, Q, p.sen, 40, 10, 12);
    lab(s, pl, 'm₁ · m₂ = −1', [6, 4.6], u > 0.98 ? p.ok : p.guide, 0, 0, 11.5);
    s.reserve([P(pl, [0, 0]), P(pl, [6, 7])]);
    return P(pl, [5.6, 1.6]);
  }
  const L: Line = alt ? [3, 4, -26] : [4, -3, 7];
  const seg = drawLine(s, pl, L, xr, yr, alt ? p.plate2 : p.sen);
  if (!alt) rightMark(s, pl, footOf(Q, r), [4, -3], [3, 4], 0.45, p.guide);
  if (seg) pushDot(items, ctx, camera, alongPath([P(pl, seg[0], 7), P(pl, seg[1], 7)], (t * 0.2) % 1), p.point, 3, true);
  pushDot(items, ctx, camera, P(pl, Q, 6), p.accent, 4.4, true);
  lab(s, pl, '(2, 5)', Q, p.accent, -24, 8);
  lab(s, pl, alt ? '3x + 4y − 26 = 0' : '4x − 3y + 7 = 0', alt ? [5.6, 4.6] : [5.4, 5.4], alt ? p.plate2 : p.sen, 0, 0, 12);
  s.reserve([P(pl, [0, 0]), P(pl, [6, 7])]);
  return P(pl, [6, 0.6]);
}

// ───────────────────────── Duas retas ─────────────────────────

function paintDuasRetas(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, u, phase, alt } = s;
  if (phase <= 1) {
    const xr: P2 = [-5, 5], yr: P2 = [-6, 7];
    const pl = plane(s, xr, yr);
    drawLine(s, pl, [2, -1, 3], xr, yr, p.sen);
    if (phase === 0) {
      drawLine(s, pl, [2, -1, -5], xr, yr, p.cos);
      const x = -2 + ((t * 0.4) % 3.4);
      pushPolyline3D(items, ctx, camera, [P(pl, [x, 2 * x + 3], 6), P(pl, [x, 2 * x - 5], 6)], p.guide, { width: 1.6, dashed: true, zBias: -6 });
      pushDot(items, ctx, camera, P(pl, [x, 2 * x + 3], 7), p.sen, 3.2, true);
      pushDot(items, ctx, camera, P(pl, [x, 2 * x - 5], 7), p.cos, 3.2, true);
      lab(s, pl, 'sempre 8', [x, 2 * x - 1], p.guide, 30, 0, 11);
      lab(s, pl, 'y = 2x + 3', [-3, 1.2], p.sen, 0, 0, 11.5);
      lab(s, pl, 'y = 2x − 5', [3.2, -2.2], p.cos, 0, 0, 11.5);
    } else {
      // A segunda reta desce até coincidir: 4x − 2y + 6 = 0 é y = 2x + 3 multiplicada por −2.
      const off = 4 * (1 - smooth(u));
      drawLine(s, pl, [2, -1, 3 + off], xr, yr, p.cos, { z: 8, thick: 2.2 });
      lab(s, pl, 'y = 2x + 3', [-3, 1.2], p.sen, 0, 0, 11.5);
      lab(s, pl, off < 0.05 ? 'mesma reta' : '4x − 2y + 6 = 0', [2.2, -2.6], p.cos, 0, 0, 11.5);
    }
    s.reserve([P(pl, [-4, -6]), P(pl, [4, 7])]);
    return P(pl, [3, -4]);
  }
  const xr: P2 = [-4, 6], yr: P2 = [-2, 7];
  const pl = plane(s, xr, yr);
  const m2 = alt ? -1 / 3 : -1 / 2;
  const n2 = 4;
  const X = meet(3, 1, m2, n2);
  drawLine(s, pl, [3, -1, 1], xr, yr, p.sen);
  drawLine(s, pl, [m2, -1, n2], xr, yr, alt ? p.ok : p.cos);
  const pulse = 4 + 1.2 * Math.sin(t * 3);
  pushDot(items, ctx, camera, P(pl, X, 7), p.point, pulse, true);
  if (phase === 2) {
    lab(s, pl, '(6/7, 25/7)', X, p.point, 44, 8, 12);
    lab(s, pl, 'y = 3x + 1', [3, -1], p.sen, 0, 0, 11.5);
    lab(s, pl, 'y = −x/2 + 4', [-2.6, 6.6], p.cos, 0, 0, 11.5);
  } else {
    const a1 = Math.atan(3), a2 = Math.atan(m2) + Math.PI;
    pushAngleArc(items, ctx, camera, P(pl, X, 5), 0.9 * pl.s, a1, a2, p.accent);
    if (alt) rightMark(s, pl, X, [1, 3], [-1, -m2], 0.3, p.guide);
    const deg = angleBetween(3, m2);
    lab(s, pl, alt ? '90°' : `≈ ${br(deg, 1)}°`, X, p.accent, -14, 30, 12.5);
    lab(s, pl, alt ? 'm₁ · m₂ = −1' : 'm₁ · m₂ = −3/2', [-2.6, 2.5], alt ? p.ok : p.alert, 0, 0, 12);
    if (phase === 3) lab(s, pl, 'tg = 7', [3, -0.6], p.guide, 0, 0, 11.5);
  }
  s.reserve([P(pl, [-1, 0]), P(pl, [2, 6])]);
  return P(pl, [3, 0]);
}

// ───────────────────────── Distância ponto-reta ─────────────────────────

function paintDistancia(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, phase, alt } = s;
  if (phase === 2) {
    const xr: P2 = [-1, 7], yr: P2 = [-1, 6];
    const pl = plane(s, xr, yr);
    // O vértice C desliza na horizontal: a altura continua 5 e a área continua 15.
    const C: P2 = [2 + 1.6 * Math.sin(t * 0.7), 5];
    const A: P2 = [0, 0], B: P2 = [6, 0];
    region(s, pl, [A, B, C], p.plate, 2, 0.3);
    pushBar(items, ctx, camera, P(pl, A, 4), P(pl, B, 4), p.cos, 3);
    pushBar(items, ctx, camera, P(pl, C, 5), P(pl, [C[0], 0], 5), p.sen, 2.6);
    rightMark(s, pl, [C[0], 0], [0, 1], [1, 0], 0.35, p.guide);
    pushDot(items, ctx, camera, P(pl, C, 6), p.point, 4, true);
    lab(s, pl, 'base 6', [3, 0], p.cos, 0, -14);
    lab(s, pl, 'h = 5', [C[0], 2.5], p.sen, 24, 0);
    lab(s, pl, `área = ${br(triangleAreaPts(A, B, C), 0)}`, [5.6, 4.4], p.ok, 10, 0, 12.5);
    s.reserve([P(pl, A), P(pl, [6, 5])]);
    return P(pl, [6.4, 2]);
  }
  const xr: P2 = [-1, 6], yr: P2 = [-1, 5];
  const pl = plane(s, xr, yr);
  const r: Line = [3, 4, -12];
  const Pt: P2 = alt ? [4, 0] : [2, 3];
  const F = footOf(Pt, r);
  if (phase === 3) {
    const half = rect(xr, yr);
    region(s, pl, clipHalf(half, r), p.ok, 1, 0.14);
    region(s, pl, clipHalf(half, [-3, -4, 12]), p.alert, 1, 0.14);
  }
  drawLine(s, pl, r, xr, yr, p.cos);
  lab(s, pl, '3x + 4y − 12 = 0', [5, -0.5], p.cos, 0, 0, 11);
  pushDot(items, ctx, camera, P(pl, Pt, 7), p.point, 4.2, true);
  if (phase === 0) {
    const sx = 0.2 + 3.6 * (0.5 - 0.5 * Math.cos(t * 0.8));
    const Q: P2 = [sx, (12 - 3 * sx) / 4];
    pushBar(items, ctx, camera, P(pl, Pt, 6), P(pl, Q, 6), p.plate2, 2.2);
    pushPolyline3D(items, ctx, camera, [P(pl, Pt, 5), P(pl, F, 5)], p.ok, { width: 2, dashed: true, zBias: -6 });
    rightMark(s, pl, F, [3, 4], [-4, 3], 0.3, p.ok);
    lab(s, pl, br(distance(Pt, Q), 2), [(Pt[0] + Q[0]) / 2, (Pt[1] + Q[1]) / 2], p.plate2, 22, 6, 12);
    lab(s, pl, 'mínimo 1,2', F, p.ok, -36, -10, 11);
  } else if (phase === 1) {
    pushBar(items, ctx, camera, P(pl, Pt, 6), P(pl, F, 6), p.ok, 3);
    rightMark(s, pl, F, [3, 4], [-4, 3], 0.3, p.guide);
    lab(s, pl, '|6 + 12 − 12| = 6', [4.2, 4.4], p.guide, 0, 0, 11.5);
    lab(s, pl, '√(9 + 16) = 5', [4.2, 3.8], p.guide, 0, 0, 11.5);
    lab(s, pl, `d = ${br(pointLineDistance(Pt, r), 1)}`, [(Pt[0] + F[0]) / 2, (Pt[1] + F[1]) / 2], p.ok, -30, 4, 12.5);
  } else if (phase === 3) {
    const th = t * 0.6;
    const Q: P2 = [2 + 1.9 * Math.cos(th), 1.8 + 1.6 * Math.sin(th)];
    const v = lineValue(r, Q);
    pushDot(items, ctx, camera, P(pl, Q, 7), v >= 0 ? p.alert : p.ok, 3.4, true);
    pushDot(items, ctx, camera, P(pl, [0, 0], 7), p.ok, 4, true);
    lab(s, pl, '+6', Pt, p.alert, 18, 10, 12);
    lab(s, pl, '−12', [0, 0], p.ok, -18, 10, 12);
    lab(s, pl, v >= 0 ? `+${br(v, 1)}` : br(v, 1), Q, v >= 0 ? p.alert : p.ok, 20, -8, 11);
  } else {
    const d = pointLineDistance(Pt, r);
    if (d > 0.01) {
      // O raio é exatamente d: um raio pulsando deixava o círculo descolado da reta em quase todo
      // instante (e para sempre no movimento reduzido), contra o "toque único" escrito ao lado.
      // O movimento fica num ponto que percorre o círculo e passa pelo pé.
      pushCurve(items, ctx, camera, circlePts(pl, Pt, d, 5), p.plate2, { width: 2.6 });
      pushBar(items, ctx, camera, P(pl, Pt, 6), P(pl, F, 6), p.ok, 2.4);
      pushDot(items, ctx, camera, P(pl, F, 7), p.ok, 3.4, true);
      const run = Math.atan2(F[1] - Pt[1], F[0] - Pt[0]) + t * 0.9;
      pushDot(items, ctx, camera, P(pl, [Pt[0] + d * Math.cos(run), Pt[1] + d * Math.sin(run)], 7), p.plate2, 2.6, true);
      lab(s, pl, 'r = 1,2', Pt, p.plate2, 30, 16, 12);
      lab(s, pl, 'toque único', F, p.ok, -34, -10, 11);
    } else {
      pushDot(items, ctx, camera, P(pl, Pt, 8), p.alert, 3 + 1.2 * Math.sin(t * 3), true);
      lab(s, pl, '3·4 + 4·0 − 12 = 0', [1.2, 4.2], p.alert, 0, 0, 11.5);
    }
    lab(s, pl, alt ? 'P(4, 0)' : 'P(2, 3)', Pt, p.point, alt ? -28 : 30, alt ? 8 : 12);
  }
  if (phase !== 4) lab(s, pl, 'P(2, 3)', Pt, p.point, 30, 12);
  s.reserve([P(pl, [0, 0]), P(pl, [4, 3.2])]);
  return P(pl, [5, 3.6]);
}

// ───────────────────────── Reta e circunferência ─────────────────────────

function paintRetaCirc(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, phase, alt } = s;
  const xr: P2 = [-7, 9], yr: P2 = [-6, 7];
  const pl = plane(s, xr, yr, 2);
  const O: P2 = [0, 0];
  region(s, pl, param(pl, th => [5 * Math.cos(th), 5 * Math.sin(th)], 0, Math.PI * 2, 60).map(v => [(v[0] - pl.ox) / pl.s, (v[1] - pl.oy) / pl.s] as P2), p.plate, 1, 0.12);
  pushCurve(items, ctx, camera, circlePts(pl, O, 5), p.curve2, { width: 3 });
  pushDot(items, ctx, camera, P(pl, O, 5), p.accent, 3.4);
  // Só a fase 0 varre c; a fase 2 lê "Δ = 0" e por isso fica na tangência, com o ponto correndo a reta.
  const c = phase === 0 ? sweep(t, 14, 34, 8) : alt ? 20 : 25;
  const d = Math.abs(c) / 5;
  const kind = Math.abs(d - 5) < 0.06 ? 'tangente' : d > 5 ? 'externa' : 'secante';
  const color = kind === 'tangente' ? p.ok : kind === 'externa' ? p.alert : p.cos;
  drawLine(s, pl, [3, 4, -c], xr, yr, color);
  const xs = lineCircleXs(c);
  const hits = xs.map(x => [x, (c - 3 * x) / 4] as P2);
  hits.forEach(h => pushDot(items, ctx, camera, P(pl, h, 7), p.point, 4, true));
  const F = footOf(O, [3, 4, -c]);
  if (phase === 0) {
    pushPolyline3D(items, ctx, camera, [P(pl, O, 4), P(pl, F, 4)], p.guide, { width: 1.6, dashed: true, zBias: -6 });
    lab(s, pl, `d = ${br(d, 1)}`, F, p.guide, 28, 10, 12);
    lab(s, pl, kind, [6.6, 5.6], color, 0, 0, 13);
  } else if (phase === 2) {
    const delta = tangentDelta(c);
    hits.forEach(h => pushPolyline3D(items, ctx, camera, [P(pl, h, 5), P(pl, [h[0], 0], 5)], p.point, { width: 1.4, dashed: true, zBias: -6 }));
    lab(s, pl, `Δ = ${Math.round(delta).toLocaleString('pt-BR')}`, [6.4, 5.6], color, 0, 0, 12.5);
    lab(s, pl, `${xs.length} ${xs.length === 1 ? 'raiz dupla' : 'raízes'}`, [6.4, 4.6], color, 0, 0, 11.5);
    const along = (t * 0.25) % 1;
    pushDot(items, ctx, camera, P(pl, [3 + (along - 0.5) * 8, 4 - (along - 0.5) * 6], 8), p.accent, 2.8, true);
  } else if (phase === 1 || phase === 3 || !alt) {
    const T: P2 = [3, 4];
    pushBar(items, ctx, camera, P(pl, O, 5), P(pl, T, 5), p.plate2, 2.6);
    rightMark(s, pl, T, [-3, -4], [4, -3], 0.55, p.guide);
    lab(s, pl, phase === 1 ? 'd = 5 = r' : '(3, 4)', [6, 5.5], p.point, 0, 0, 12.5);
    if (phase === 3) {
      lab(s, pl, 'm = 4/3', [1.5, 2], p.plate2, -30, 6, 11.5);
      lab(s, pl, 'm = −3/4', [7, -1], p.ok, 0, 0, 11.5);
    }
    const along = (t * 0.25) % 1;
    pushDot(items, ctx, camera, P(pl, [3 + (along - 0.5) * 8, 4 - (along - 0.5) * 6], 8), p.accent, 2.8, true);
  } else {
    pushBar(items, ctx, camera, P(pl, hits[0], 6), P(pl, hits[1], 6), p.plate2, 3);
    pushPolyline3D(items, ctx, camera, [P(pl, O, 4), P(pl, F, 4)], p.guide, { width: 1.6, dashed: true, zBias: -6 });
    lab(s, pl, '(0, 5)', hits[0], p.point, -28, 8, 11.5);
    lab(s, pl, '(4,8; 1,4)', hits[1], p.point, 40, 6, 11.5);
    lab(s, pl, 'd = 4 < 5', F, p.guide, -36, -6, 11.5);
  }
  lab(s, pl, 'r = 5', [-3.6, -3.6], p.curve2, -14, -6, 11);
  s.reserve([P(pl, [-5, -5]), P(pl, [5, 5])]);
  return P(pl, [-5.6, 4.6]);
}

// ───────────────────────── Cônicas ─────────────────────────

function paintConicas(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, phase, alt } = s;
  if (phase === 0) {
    // Cone duplo de semiabertura 30° cortado pelo plano y = y0 + x·tg φ, com φ varrendo de 12° a 72°.
    const alpha = 30, H = 62, R = H * Math.tan(alpha * DEG), y0 = -22;
    const phi = sweep(t, 12, 72, 9);
    pushSolid(items, ctx, camera, frustumMesh([0, -H, 0], R, 0, H), p.solid, { alpha: 0.12, hidden: 'none', edge: hexRgba(p.axis, 0.4) });
    pushSolid(items, ctx, camera, frustumMesh([0, 0, 0], 0.01, R, H), p.solid, { alpha: 0.12, hidden: 'none', edge: hexRgba(p.axis, 0.4) });
    const tp = Math.tan(phi * DEG);
    const xm = Math.min(78, 88 / tp);
    pushShadedFace(items, ctx, camera, [[-xm, y0 - xm * tp, -52], [xm, y0 + xm * tp, -52], [xm, y0 + xm * tp, 52], [-xm, y0 - xm * tp, 52]], p.plate2, { alpha: 0.16, strokeColor: hexRgba(p.plate2, 0.5), strokeWidth: 1 });
    const k = Math.tan(alpha * DEG) * tp;
    const runs: Vec3[][] = [];
    let cur: Vec3[] = [];
    const push = (v: Vec3 | null) => {
      if (v) cur.push(v);
      else if (cur.length) { if (cur.length > 1) runs.push(cur); cur = []; }
    };
    for (const nappe of [-1, 1]) {
      for (let i = 0; i <= 180; i++) {
        const th = (i / 180) * Math.PI * 2;
        const y = nappe < 0 ? y0 / (1 + k * Math.cos(th)) : y0 / (1 - k * Math.cos(th));
        const ok = Number.isFinite(y) && Math.sign(y) === nappe && Math.abs(y) <= H;
        push(ok ? [Math.abs(y) * Math.tan(alpha * DEG) * Math.cos(th), y, Math.abs(y) * Math.tan(alpha * DEG) * Math.sin(th)] : null);
      }
      push(null);
    }
    runs.forEach(r => pushCurve(items, ctx, camera, r, p.curve3, { width: 3, zBias: -10 }));
    const kind = conicKind(alpha, phi);
    s.addLabel(kind, [70, 54, 0], p.curve3, 13.5);
    s.addLabel(`plano a ${Math.round(phi)}°`, [70, 38, 0], p.plate2, 11);
    s.reserve([[-R, -H, -R], [R, H, R]]);
    return [-R - 20, -40, 0];
  }
  if (phase === 3) {
    const xr: P2 = [-6, 11], yr: P2 = [-8, 8];
    const pl = plane(s, xr, yr, 2);
    const curve = param(pl, y => [(y * y) / 12, y], -8, 8, 100, 3);
    pushCurve(items, ctx, camera, curve, p.curve3, { width: 3 });
    pushBar(items, ctx, camera, P(pl, [-3, -8], 3), P(pl, [-3, 8], 3), p.cos, 2.6);
    pushDot(items, ctx, camera, P(pl, [3, 0], 5), p.accent, 4.4, true);
    const y = 7 * Math.sin(t * 0.5);
    const Q: P2 = [(y * y) / 12, y];
    pushBar(items, ctx, camera, P(pl, Q, 6), P(pl, [3, 0], 6), p.accent, 2.2);
    pushBar(items, ctx, camera, P(pl, Q, 6), P(pl, [-3, y], 6), p.cos, 2.2);
    pushDot(items, ctx, camera, P(pl, Q, 7), p.point, 3.8, true);
    const dd = distance(Q, [3, 0]);
    lab(s, pl, `${br(dd, 1)} = ${br(Q[0] + 3, 1)}`, Q, p.point, 40, 12, 12);
    lab(s, pl, 'foco (3, 0)', [3, 0], p.accent, 30, -12, 11.5);
    lab(s, pl, 'x = −3', [-3, 7], p.cos, -24, 0, 11.5);
    lab(s, pl, 'y² = 12x', [7.4, -6], p.curve3, 0, 0, 12.5);
    s.reserve([P(pl, [-3, -8]), P(pl, [6, 8])]);
    return P(pl, [7, 5]);
  }
  const hyper = phase === 2 || (phase === 4 && alt);
  const xr: P2 = hyper ? [-7, 7] : [-5, 5], yr: P2 = hyper ? [-5, 5] : [-3.5, 3.5];
  const pl = plane(s, xr, yr);
  const a = 3, b = 2;
  if (phase === 4) {
    pushPolyline3D(items, ctx, camera, [[-a, -b], [a, -b], [a, b], [-a, b], [-a, -b]].map(q => P(pl, q as P2, 2)), p.guide, { width: 1.4, dashed: true, zBias: -4 });
  }
  if (!hyper) {
    region(s, pl, Array.from({ length: 60 }, (_, i) => [a * Math.cos((i / 60) * Math.PI * 2), b * Math.sin((i / 60) * Math.PI * 2)] as P2), p.plate, 1, 0.16);
    pushCurve(items, ctx, camera, param(pl, th => [a * Math.cos(th), b * Math.sin(th)], 0, Math.PI * 2, 90), p.curve3, { width: 3 });
  } else {
    for (const sg of [-1, 1]) pushCurve(items, ctx, camera, param(pl, v => [sg * a * Math.cosh(v), b * Math.sinh(v)], -1.5, 1.5, 80), p.curve3, { width: 3 });
    for (const sg of [-1, 1]) pushPolyline3D(items, ctx, camera, [P(pl, [-7, sg * (-14 / 3)], 2), P(pl, [7, sg * (14 / 3)], 2)], p.guide, { width: 1.4, dashed: true, zBias: -4 });
  }
  const c = hyper ? hyperbolaFocus(a, b) : ellipseFocus(a, b);
  const F1: P2 = [-c, 0], F2: P2 = [c, 0];
  for (const F of [F1, F2]) pushDot(items, ctx, camera, P(pl, F, 5), p.accent, 3.8, true);
  if (phase === 4) {
    lab(s, pl, hyper ? 'x²/9 − y²/4 = 1' : 'x²/9 + y²/4 = 1', [0, hyper ? 4.4 : 3.1], hyper ? p.alert : p.ok, 0, 0, 12.5);
    pushDot(items, ctx, camera, alongPath(hyper ? param(pl, v => [a * Math.cosh(v), b * Math.sinh(v)], -1.5, 1.5, 60, 6) : param(pl, th => [a * Math.cos(th), b * Math.sin(th)], 0, Math.PI * 2, 60, 6), (t * 0.15) % 1), p.point, 3.4, true);
  } else {
    const v = hyper ? 1.1 * Math.sin(t * 0.5) : t * 0.5;
    const Q: P2 = hyper ? [a * Math.cosh(v), b * Math.sinh(v)] : [a * Math.cos(v), b * Math.sin(v)];
    pushBar(items, ctx, camera, P(pl, F1, 5), P(pl, Q, 5), p.sen, 2.2);
    pushBar(items, ctx, camera, P(pl, F2, 5), P(pl, Q, 5), p.cos, 2.2);
    pushDot(items, ctx, camera, P(pl, Q, 7), p.point, 3.8, true);
    const d1 = distance(Q, F1), d2 = distance(Q, F2);
    lab(s, pl, hyper ? `${br(d1, 1)} − ${br(d2, 1)} = 6` : `${br(d1, 1)} + ${br(d2, 1)} = 6`, [0, hyper ? 4.4 : 3.1], p.ok, 0, 0, 12.5);
    lab(s, pl, hyper ? '(±√13, 0)' : '(±√5, 0)', F2, p.accent, hyper ? -36 : 10, hyper ? 12 : -14, 11);
  }
  s.reserve([P(pl, [-a - 0.5, -b]), P(pl, [a + 0.5, b])]);
  return P(pl, [xr[0] + 0.8, yr[0] + 0.6]);
}

// ───────────────────────── Inequações ─────────────────────────

function paintInequacoes(s: Scene): Vec3 {
  const { items, ctx, camera, p, t, u, phase, alt } = s;
  if (phase <= 2) {
    const xr: P2 = [-4, 6], yr: P2 = [-3, 7];
    const pl = plane(s, xr, yr);
    const L: Line = [2, 1, -4];
    const lift = phase === 0 ? 1 + 6 * smooth(u) : 3;
    region(s, pl, clipHalf(rect(xr, yr), L), p.ok, lift, 0.26);
    drawLine(s, pl, L, xr, yr, p.curve, { z: lift + 2 });
    if (phase === 0) {
      lab(s, pl, '2x + y − 4 ≤ 0', [-1.6, 2], p.ok, 0, 0, 12.5);
      lab(s, pl, 'y = −2x + 4', [3.8, 1.5], p.curve, 0, 0, 11.5);
    } else if (phase === 1) {
      pushDot(items, ctx, camera, P(pl, [0, 0], 9), p.ok, 4 + Math.sin(t * 3), true);
      pushDot(items, ctx, camera, P(pl, [3, 3], 6), p.alert, 4, true);
      lab(s, pl, '−4 ≤ 0 ✓', [0, 0], p.ok, -34, 12, 12);
      lab(s, pl, '(3, 3): 5 > 0', [3, 3], p.alert, 0, 14, 11.5);
    } else {
      // Pontos da própria fronteira entram na solução quando a desigualdade é ≤.
      for (let i = 0; i < 3; i++) {
        const x = -1 + (((t * 0.35 + i / 3) % 1) * 4.2);
        pushDot(items, ctx, camera, P(pl, [x, -2 * x + 4], lift + 6), p.point, 3, true);
      }
      lab(s, pl, '≤: borda cheia', [3, 3.4], p.curve, 0, 0, 12);
      lab(s, pl, '<: borda tracejada', [3, 2.4], p.guide, 0, 0, 11);
    }
    s.reserve([P(pl, [-3, -3]), P(pl, [2, 6])]);
    return P(pl, [3.6, 1]);
  }
  if (phase === 3) {
    const xr: P2 = [-4.5, 4.5], yr: P2 = [-3.6, 3.6];
    const pl = plane(s, xr, yr);
    const disc: P2[] = Array.from({ length: 64 }, (_, i) => [3 * Math.cos((i / 64) * Math.PI * 2), 3 * Math.sin((i / 64) * Math.PI * 2)]);
    region(s, pl, disc, p.plate, 3, 0.26);
    region(s, pl, rect([-2, 2], yr), p.plate2, 1, 0.16);
    pushPolyline3D(items, ctx, camera, circlePts(pl, [0, 0], 3, 7), p.plate, { width: 2.2, dashed: true, zBias: -6 });
    for (const x of [-2, 2]) pushPolyline3D(items, ctx, camera, [P(pl, [x, yr[0]], 5), P(pl, [x, yr[1]], 5)], p.plate2, { width: 2, dashed: true, zBias: -6 });
    const Q: P2 = [3.8 * Math.sin(t * 0.6), 2.8 * Math.sin(t * 0.9)];
    const inside = Q[0] ** 2 + Q[1] ** 2 < 9;
    pushDot(items, ctx, camera, P(pl, Q, 9), inside ? p.ok : p.alert, 3.6, true);
    lab(s, pl, inside ? 'dentro' : 'fora', Q, inside ? p.ok : p.alert, 24, 10, 11.5);
    lab(s, pl, 'x² + y² < 9', [3.2, 3.2], p.plate, 0, 0, 12);
    lab(s, pl, '|x| < 2', [-3.4, -3.1], p.plate2, 0, 0, 11.5);
    s.reserve([P(pl, [-3, -3]), P(pl, [3, 3])]);
    return P(pl, [3.8, -2.8]);
  }
  const xr: P2 = [-2, 13], yr: P2 = [-2, 13];
  const pl = plane(s, xr, yr, 2);
  const lift = 2 + 2 * Math.sin(t * 1.2);
  if (!alt) {
    region(s, pl, [[0, 0], [10, 0], [0, 10]], p.ok, lift, 0.34);
    for (const v of [[0, 0], [10, 0], [0, 10]] as P2[]) pushDot(items, ctx, camera, P(pl, v, lift + 4), p.point, 3.6, true);
    lab(s, pl, 'área 50', [3, 3], p.ok, 0, 0, 13);
    lab(s, pl, '(10, 0)', [10, 0], p.point, 10, -12, 11);
    lab(s, pl, '(0, 10)', [0, 10], p.point, -26, 6, 11);
  } else {
    const poly = clipHalf(clipHalf(clipHalf(rect([0, 13], [0, 13]), [-1, 0, 0]), [0, -1, 0]), [-1, -1, 10]);
    region(s, pl, poly, p.alert, lift, 0.26);
    const tip = (t * 0.25) % 1;
    pushDot(items, ctx, camera, P(pl, [10 + tip * 3, 10 + tip * 3], lift + 4), p.alert, 3.4, true);
    lab(s, pl, 'sem fim', [11, 11], p.alert, 0, 14, 13);
    lab(s, pl, 'x + y = 10', [3, 3], p.curve, 0, 0, 11);
  }
  drawLine(s, pl, [1, 1, -10], xr, yr, p.curve, { z: lift + 3 });
  s.reserve([P(pl, [0, 0]), P(pl, [12, 12])]);
  return P(pl, [11, 2]);
}

const PAINTERS: Record<MathAnalyticKey, (s: Scene) => Vec3> = {
  introAnalitica: paintIntro,
  circunferencia: paintCircunferencia,
  reta: paintReta,
  duasRetas: paintDuasRetas,
  distanciaPR: paintDistancia,
  retaCirc: paintRetaCirc,
  conicas: paintConicas,
  inequacoes: paintInequacoes,
};

export function makeMathAnalyticPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathAnalyticKey,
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
    // Sem movimento, a cena mostra o estado completo (o ponto C já alinhado, o raio já zerado).
    const u = still ? 1 : resetCycle(elapsed, false).u;
    const alt = phase === 4 && scenario === 'alternate';
    const anchor = PAINTERS[kind]({ items, ctx, camera, p, addLabel, reserve, t, u, phase, alt, still });
    finish(anchor, hotspot);
  };
}

/** Exportado para o teste: o recorte de semiplano devolve o triângulo viável do sistema. */
export const __test = { clipHalf, clipLine, rect };
