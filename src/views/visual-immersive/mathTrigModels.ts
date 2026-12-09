import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { alongPath, beginQ5Scene, pushBox, resetCycle } from './chemistryQ5Kit';
import {
  DEG, MATH_PALETA, at, br, onCircle, pushAngleArc, pushAxes, pushBar, pushBoard, pushCurve, pushDot,
  pushGrid, pushPlate, pushRightMark, pushUnitCircle, sampleFn, sweep,
  type MathPaleta, type MathPlane,
} from './mathKit';
import type { MathTrigKey } from './mathTrigChapters';
import {
  hexRgba, paintFloorGrid, pushPolyline3D, pushShadedFace, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D dos sete capítulos de trigonometria. Cada valor
 * escrito na cena sai destas funções, aplicadas à mesma geometria desenhada:
 * o rótulo "sen 30° = 0,50" é a razão entre as barras na tela, não um texto
 * solto que poderia discordar da figura.
 */

const rad = (deg: number) => deg * DEG;

/** Altura por ângulo de elevação: h = d · tg(ângulo). */
export const heightFromElevation = (distance: number, deg: number) => distance * Math.tan(rad(deg));
/** Hipotenusa por Pitágoras. */
export const hypotenuse = (b: number, c: number) => Math.hypot(b, c);
/** Lei dos cossenos: terceiro lado. */
export const lawOfCosines = (a: number, b: number, cDeg: number) => Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad(cDeg)));
/** Lei dos senos: 2R = a / sen A. */
export const circumDiameter = (a: number, aDeg: number) => a / Math.sin(rad(aDeg));
/** Lado b pela lei dos senos. */
export const sineLawSide = (a: number, aDeg: number, bDeg: number) => (a * Math.sin(rad(bDeg))) / Math.sin(rad(aDeg));
/** Área por dois lados e o ângulo entre eles. */
export const triangleArea = (a: number, b: number, cDeg: number) => 0.5 * a * b * Math.sin(rad(cDeg));
/** Caso LLA: quantos triângulos existem com lados a, b e ângulo A (oposto a a), A agudo. */
export function ambiguousCount(a: number, b: number, aDeg: number): number {
  const h = b * Math.sin(rad(aDeg));
  if (a < h - 1e-9) return 0;
  if (Math.abs(a - h) < 1e-9 || a >= b) return 1;
  return 2;
}
/**
 * Ângulo que a cena da lei dos cossenos usa. Perto de 90° ele encaixa em 90°
 * exatos: a faixa existe para o "reto" ficar visível enquanto o ângulo varre,
 * mas com 89° na tela c² dá 146,56 contra a² + b² = 149, e escrever
 * "c² = a² + b²" ali ensinaria uma igualdade falsa.
 */
export const snapRightAngle = (deg: number) => (Math.abs(deg - 90) < 1.5 ? 90 : deg);
/** Classificação pelo ângulo já encaixado: só 90° exatos é reto. */
export const angleKind = (deg: number) => (deg < 90 ? 'agudo' : deg > 90 ? 'obtuso' : 'reto');
/** Primeira determinação positiva, em [0, 360). */
export const firstDetermination = (deg: number) => ((deg % 360) + 360) % 360;
/** Quadrante (1 a 4) de um ângulo fora dos eixos. */
export const quadrant = (deg: number) => Math.floor(firstDetermination(deg) / 90) + 1;
/** Cosseno a partir do seno, com o sinal decidido pelo quadrante. */
export function cosFromSin(s: number, quad: number) {
  const m = Math.sqrt(1 - s * s);
  return quad === 2 || quad === 3 ? -m : m;
}
/** sen(a + b) pela fórmula de soma. */
export const sinSum = (aDeg: number, bDeg: number) => Math.sin(rad(aDeg)) * Math.cos(rad(bDeg)) + Math.cos(rad(aDeg)) * Math.sin(rad(bDeg));
/** As três formas de cos 2a, a partir de cos a e sen a. */
export const cosDoubleForms = (c: number, s: number) => [c * c - s * s, 2 * c * c - 1, 1 - 2 * s * s];
/** cos(a/2) com o sinal do quadrante de a/2. */
export function halfAngleCos(aDeg: number) {
  const m = Math.sqrt((1 + Math.cos(rad(aDeg))) / 2);
  const q = quadrant(aDeg / 2);
  return q === 2 || q === 3 ? -m : m;
}
/** Período de A·sen(Bx + C) + D. */
export const sinePeriod = (b: number) => (2 * Math.PI) / b;
/** Modelo de temperatura do resumo: 10·cos(2πt/365) + 25 (ou com seno). */
export const temperatureModel = (t: number, useSine = false) => 10 * (useSine ? Math.sin : Math.cos)((2 * Math.PI * t) / 365) + 25;

export function mathTrigMetricsAt(
  key: MathTrigKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'trianguloRetangulo': return { primaryCoord: u, secondaryValue: heightFromElevation(50, 35), tertiaryValue: hypotenuse(50, heightFromElevation(50, 35)) };
    case 'poligonos': return { primaryCoord: u, secondaryValue: lawOfCosines(7, 10, 60), tertiaryValue: ambiguousCount(alt ? 12 : 6, 10, 30) };
    case 'numerosReais': return { primaryCoord: u, secondaryValue: firstDetermination(alt ? -1000 : 1000), tertiaryValue: quadrant(alt ? -1000 : 1000) };
    case 'outrasRazoes': return { primaryCoord: u, secondaryValue: alt ? 1 + (4 / 3) ** 2 : (3 / 4) ** 2 + 1, tertiaryValue: 3 / 4 };
    case 'relacaoFundamental': return { primaryCoord: u, secondaryValue: Math.sin(rad(40)) ** 2 + Math.cos(rad(alt ? 70 : 40)) ** 2, tertiaryValue: cosFromSin(3 / 5, 2) };
    case 'transformacoes': return { primaryCoord: u, secondaryValue: sinSum(45, 30), tertiaryValue: halfAngleCos(alt ? 300 : 60) };
    default: return { primaryCoord: u, secondaryValue: sinePeriod(0.5), tertiaryValue: temperatureModel(alt ? 0 : 90, alt) };
  }
}

type Items = RenderItem3D[];
type Ctx = CanvasRenderingContext2D;

interface Scene {
  items: Items; ctx: Ctx; camera: Camera3D; p: MathPaleta;
  addLabel: (text: string, pos: Vec3, color: string, fontSize?: number) => void;
  reserve: (points: readonly Vec3[], pad?: number) => void;
  t: number; u: number; phase: number; alt: boolean;
}

/** Triângulo de vértices dados como placa com espessura. */
const tri = (s: Scene, a: Vec3, b: Vec3, c: Vec3, color: string, alpha = 0.32) =>
  pushPlate(s.items, s.ctx, s.camera, [a, b, c], color, { alpha, depth: 5 });

/** Quadrado construído sobre o segmento a→b, para o lado indicado pela normal. */
function squareOn(a: Vec3, b: Vec3, outward: 1 | -1): Vec3[] {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const n: [number, number] = [-dy * outward, dx * outward];
  return [a, b, [b[0] + n[0], b[1] + n[1], b[2]], [a[0] + n[0], a[1] + n[1], a[2]]];
}

/** Grade de unidades dentro de um quadrado (k × k), para ler a área contando. */
function unitTiles(s: Scene, sq: Vec3[], k: number, color: string) {
  const [a, b, , d] = sq;
  for (let i = 1; i < k; i++) {
    const f = i / k;
    const p1: Vec3 = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + 3.2];
    const p2: Vec3 = [d[0] + (b[0] - a[0]) * f, d[1] + (b[1] - a[1]) * f, a[2] + 3.2];
    const q1: Vec3 = [a[0] + (d[0] - a[0]) * f, a[1] + (d[1] - a[1]) * f, a[2] + 3.2];
    const q2: Vec3 = [b[0] + (d[0] - a[0]) * f, b[1] + (d[1] - a[1]) * f, a[2] + 3.2];
    pushPolyline3D(s.items, s.ctx, s.camera, [p1, p2], hexRgba(color, 0.55), { width: 1, zBias: -6 });
    pushPolyline3D(s.items, s.ctx, s.camera, [q1, q2], hexRgba(color, 0.55), { width: 1, zBias: -6 });
  }
}

const mid = (a: Vec3, b: Vec3, dy = 0, dx = 0): Vec3 => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy, (a[2] + b[2]) / 2];

// ───────────────────────── Triângulo retângulo ─────────────────────────

function paintTriangulo(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, t, phase, alt } = s;
  if (phase === 0) {
    // O triângulo respira de tamanho com o ângulo de 30° fixo: o rótulo lê a razão das barras desenhadas.
    const hyp = 118 + 34 * Math.sin(t * 0.9);
    const A: Vec3 = [-96, -50, 0];
    const B: Vec3 = [A[0] + hyp * Math.cos(rad(30)), A[1], 0];
    const C: Vec3 = [B[0], A[1] + hyp * Math.sin(rad(30)), 0];
    tri(s, A, B, C, p.plate);
    pushBar(items, ctx, camera, B, C, p.sen, 3.4);
    pushBar(items, ctx, camera, A, C, p.curve, 3);
    pushBar(items, ctx, camera, A, B, p.cos, 3);
    pushAngleArc(items, ctx, camera, A, 18, 0, rad(30), p.accent);
    pushRightMark(items, ctx, camera, B, [-1, 0], [0, 1], 7, p.axis);
    const ratio = (C[1] - B[1]) / Math.hypot(C[0] - A[0], C[1] - A[1]);
    addLabel('30°', [A[0] + 26, A[1] + 7, 0], p.accent);
    addLabel('oposto', [B[0] + 18, (B[1] + C[1]) / 2, 0], p.sen);
    addLabel('hipotenusa', mid(A, C, 10, -8), p.curve);
    addLabel(`sen 30° = ${br(ratio)}`, [-40, 52, 0], p.guide, 12);
    s.reserve([A, B, [B[0], A[1] + 152 * 0.5, 0]]);
    return C;
  }
  if (phase === 1) {
    // Três escalas na mesma origem, afastadas em profundidade: hipotenusas de 5, 10 e 20.
    const A: Vec3 = [-90, -46, 0];
    const scales = [5, 10, 20];
    const k = 8.6;
    let top: Vec3 = A;
    scales.forEach((h, i) => {
      const z = 22 - i * 22;
      const a: Vec3 = [A[0], A[1], z];
      const b: Vec3 = [A[0] + h * k * Math.cos(rad(30)), A[1], z];
      const c: Vec3 = [b[0], A[1] + h * k * Math.sin(rad(30)), z];
      const pulse = 0.22 + 0.2 * (0.5 + 0.5 * Math.sin(t * 2 - i * 1.4));
      tri(s, a, b, c, [p.plate3, p.plate2, p.plate][i], pulse);
      pushBar(items, ctx, camera, b, c, p.sen, 2.6);
      addLabel(`${br(h / 2, 1)}/${h}`, [b[0] + 14, (b[1] + c[1]) / 2, z], p.sen, 10.5);
      top = c;
    });
    const hypPath: Vec3[] = [A, top];
    pushDot(items, ctx, camera, alongPath(hypPath, (t * 0.18) % 1), p.point, 3, true);
    addLabel('mesmo ângulo de 30°', [-56, -30, 24], p.accent, 10.5);
    return top;
  }
  if (phase === 2) {
    // Triângulo 3, 4, 5 com os quadrados contados em unidades.
    const k = 11;
    const R: Vec3 = [-22, -8, 0];
    const B: Vec3 = [R[0] + 4 * k, R[1], 0];
    const C: Vec3 = [R[0], R[1] + 3 * k, 0];
    const breathe = still3(t);
    const sqB = squareOn(R, B, -1).map(q => [q[0], q[1], breathe] as Vec3);
    const sqC = squareOn(C, R, -1).map(q => [q[0], q[1], -breathe] as Vec3);
    const sqH = squareOn(B, C, -1);
    pushPlate(items, ctx, camera, sqB, p.plate2, { alpha: 0.36, depth: 4 });
    pushPlate(items, ctx, camera, sqC, p.plate3, { alpha: 0.36, depth: 4 });
    pushPlate(items, ctx, camera, sqH, p.plate, { alpha: 0.32, depth: 4 });
    unitTiles(s, sqB, 4, p.plate2);
    unitTiles(s, sqC, 3, p.plate3);
    unitTiles(s, sqH, 5, p.plate);
    tri(s, R, B, C, p.accent, 0.5);
    pushRightMark(items, ctx, camera, R, [1, 0], [0, 1], 6, p.axis);
    pushDot(items, ctx, camera, alongPath([R, B, C, R], (t * 0.15) % 1), p.point, 3, true);
    addLabel('16', mid(sqB[0], sqB[2]), p.plate2, 13);
    addLabel('9', mid(sqC[0], sqC[2]), p.plate3, 13);
    addLabel('25', mid(sqH[0], sqH[2]), p.plate, 13);
    return mid(sqH[0], sqH[2]);
  }
  // Prédio de 35 m a 50 m do observador: 1 m = 1,6 unidade.
  const k = 2;
  const ground = -54;
  const xo = -92, xb = xo + 50 * k;
  const h = heightFromElevation(50, 35) * k;
  pushBox(items, ctx, camera, [xb + 14, ground + h / 2, 0], [28, h, 28], p.solid, 0.9);
  for (let row = 1; row < 6; row++) {
    for (const zz of [-6, 6]) pushShadedFace(items, ctx, camera, [[xb - 0.6, ground + row * h / 6 - 3, zz - 3], [xb - 0.6, ground + row * h / 6 + 3, zz - 3], [xb - 0.6, ground + row * h / 6 + 3, zz + 3], [xb - 0.6, ground + row * h / 6 - 3, zz + 3]], p.white, { alpha: 0.5, zBias: -2 });
  }
  pushShadedFace(items, ctx, camera, [[xo - 20, ground, -30], [xb + 40, ground, -30], [xb + 40, ground, 30], [xo - 20, ground, 30]], p.board, { alpha: 0.5, zBias: 36 });
  const O: Vec3 = [xo, ground, 0];
  const T: Vec3 = [xb, ground + h, 0];
  const F: Vec3 = [xb, ground, 0];
  pushBar(items, ctx, camera, [xo, ground - 6, 0], [xo, ground + 4, 0], p.point, 5);
  pushDot(items, ctx, camera, O, p.point, 4.2);
  pushPolyline3D(items, ctx, camera, [O, F], p.cos, { width: 2.4, dashed: true, zBias: -6 });
  pushPolyline3D(items, ctx, camera, [F, T], p.sen, { width: 2.4, dashed: true, zBias: -6 });
  const sight = phase === 4 ? 3.4 : 2.4;
  pushCurve(items, ctx, camera, [O, T], p.curve, { width: sight });
  pushDot(items, ctx, camera, alongPath(alt ? [T, O] : [O, T], (t * 0.3) % 1), p.curve, 3, true);
  if (alt) {
    pushPolyline3D(items, ctx, camera, [T, [xo - 6, T[1], 0]], p.guide, { width: 1.6, dashed: true, zBias: -6 });
    pushAngleArc(items, ctx, camera, T, 22, Math.PI, Math.PI + rad(35), p.accent);
    addLabel('35°', [T[0] - 34, T[1] - 7, 0], p.accent);
    addLabel('horizontal', [xo + 30, T[1] + 10, 0], p.guide, 10.5);
    pushAngleArc(items, ctx, camera, O, 22, 0, rad(35), p.accent, 0.12);
  } else {
    pushAngleArc(items, ctx, camera, O, 22, 0, rad(35), p.accent);
    addLabel('35°', [O[0] + 32, O[1] + 9, 0], p.accent);
  }
  addLabel('50 m', [(xo + xb) / 2, ground - 10, 0], p.cos);
  addLabel(`h = ${br(heightFromElevation(50, 35), 0)} m`, [xb + 46, ground + h / 2, 0], p.sen);
  if (phase === 4) addLabel(`visada ≈ ${br(hypotenuse(50, heightFromElevation(50, 35)), 1)} m`, mid(O, T, 14, -14), p.curve);
  s.reserve([O, [xb + 28, ground + h + 12, 0], [xo, ground + h + 12, 0]]);
  return phase === 3 ? T : mid(O, T);
}

/** Leve respiração em profundidade, usada para mostrar que as placas têm volume. */
const still3 = (t: number) => 2.5 * Math.sin(t * 1.3);

// ───────────────────────── Polígonos ─────────────────────────

function paintPoligonos(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, t, phase, alt } = s;
  if (phase === 0) {
    // Arcos de 2C = 150°, 2A = 80° e 2B = 130°: os ângulos inscritos saem 40°, 65° e 75°.
    const O: Vec3 = [-14, 4, 0];
    const R = 64;
    pushUnitCircle(items, ctx, camera, O, R, p, p.curve2);
    const A = onCircle(O, R, rad(210)), B = onCircle(O, R, 0), C = onCircle(O, R, rad(80));
    tri(s, A, B, C, p.plate, 0.3);
    pushBar(items, ctx, camera, B, C, p.curve3, 3.2);
    // Outro ponto do mesmo arco vê BC sob o mesmo ângulo: é por isso que a/sen A não depende de onde A está.
    const ghost = onCircle(O, R, rad(sweep(t, 150, 320, 7)));
    pushPolyline3D(items, ctx, camera, [B, ghost, C], hexRgba(p.accent, 0.7), { width: 1.6, dashed: true, zBias: -6 });
    pushDot(items, ctx, camera, ghost, p.accent, 3, true);
    const B2 = onCircle(O, R, Math.PI);
    pushPolyline3D(items, ctx, camera, [B, B2], p.guide, { width: 1.6, dashed: true, zBias: -6 });
    pushAngleArc(items, ctx, camera, A, 16, Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - A[1], C[0] - A[0]), p.accent);
    addLabel('40°', [A[0] + 20, A[1] + 15, 0], p.accent);
    addLabel('a = 12', mid(B, C, 0, 22), p.curve3);
    addLabel(`2R ≈ ${br(circumDiameter(12, 40), 1)}`, [O[0] - 28, O[1] + 8, 0], p.guide);
    s.reserve([[O[0] - R, O[1] - R, 0], [O[0] + R, O[1] + R, 0]]);
    return C;
  }
  if (phase === 1 || phase === 2) {
    const k = 7;
    const C: Vec3 = [-34, -42, 0];
    const cDeg = phase === 1 ? 60 : snapRightAngle(sweep(t, 45, 135, 7));
    const A: Vec3 = [C[0] + 7 * k, C[1], 0];
    const B: Vec3 = [C[0] + 10 * k * Math.cos(rad(cDeg)), C[1] + 10 * k * Math.sin(rad(cDeg)), 0];
    const kind = angleKind(cDeg);
    tri(s, C, A, B, kind === 'obtuso' ? p.plate2 : kind === 'reto' ? p.plate3 : p.plate, 0.32);
    pushBar(items, ctx, camera, C, A, p.cos, 3);
    pushBar(items, ctx, camera, C, B, p.sen, 3);
    pushBar(items, ctx, camera, A, B, p.curve, 3.6);
    pushAngleArc(items, ctx, camera, C, 16, 0, rad(cDeg), p.accent);
    const c = lawOfCosines(7, 10, cDeg);
    addLabel(`C = ${br(cDeg, 0)}°`, [C[0] - 8, C[1] - 12, 0], p.accent);
    addLabel('a = 7', mid(C, A, -10), p.cos);
    addLabel('b = 10', mid(C, B, 0, -22), p.sen);
    addLabel(`c = ${br(c, 2)}`, mid(A, B, 4, 30), p.curve, 12);
    if (phase === 2) addLabel(kind === 'reto' ? 'c² = a² + b²' : kind === 'agudo' ? 'c² < a² + b²' : 'c² > a² + b²', [62, 52, 0], p.guide, 12);
    pushDot(items, ctx, camera, alongPath([A, B], (t * 0.3) % 1), p.curve, 2.8, true);
    s.reserve([C, A, B]);
    return B;
  }
  if (phase === 3) {
    const k = 4.4;
    const C: Vec3 = [-52, -42, 0];
    const b = sineLawSide(12, 40, 65);
    const A: Vec3 = [C[0] + 12 * k, C[1], 0];
    const B: Vec3 = [C[0] + b * k * Math.cos(rad(75)), C[1] + b * k * Math.sin(rad(75)), 0];
    tri(s, C, A, B, p.plate3, 0.34);
    pushBar(items, ctx, camera, C, A, p.cos, 3);
    pushBar(items, ctx, camera, C, B, p.sen, 3);
    const foot: Vec3 = [B[0], C[1], 0];
    pushPolyline3D(items, ctx, camera, [B, foot], p.guide, { width: 2, dashed: true, zBias: -7 });
    pushRightMark(items, ctx, camera, foot, [1, 0], [0, 1], 5, p.guide);
    // Varredura da área: a faixa sobe do lado a até o vértice oposto.
    const yScan = C[1] + (B[1] - C[1]) * ((t * 0.22) % 1);
    const w = (B[1] - yScan) / (B[1] - C[1]);
    const xl = B[0] + (C[0] - B[0]) * w, xr = B[0] + (A[0] - B[0]) * w;
    pushPolyline3D(items, ctx, camera, [[xl, yScan, 4], [xr, yScan, 4]], p.accent, { width: 2.4, zBias: -8 });
    pushAngleArc(items, ctx, camera, C, 14, 0, rad(75), p.accent);
    addLabel('75°', [C[0] + 20, C[1] + 16, 0], p.accent);
    addLabel('a = 12', mid(C, A, -10), p.cos);
    addLabel(`b ≈ ${br(b, 1)}`, mid(C, B, 0, -26), p.sen);
    addLabel('altura b·sen C', [B[0] + 40, (B[1] + C[1]) / 2 + 10, 0], p.guide, 10.5);
    addLabel(`Área ≈ ${br(triangleArea(12, b, 75), 0)}`, [62, 46, 0], p.plate3, 12);
    return B;
  }
  // Caso ambíguo: A na esquerda, base horizontal, b = 10 a 30°. 1 = 9 unidades.
  const k = 9;
  const A: Vec3 = [-84, -42, 0];
  const C: Vec3 = [A[0] + 10 * k * Math.cos(rad(30)), A[1] + 10 * k * Math.sin(rad(30)), 0];
  const a = alt ? 12 : 6;
  const r = a * k;
  const dy = C[1] - A[1];
  const dx = Math.sqrt(Math.max(0, r * r - dy * dy));
  const cuts = [C[0] - dx, C[0] + dx].filter(x => x > A[0] + 1);
  pushPolyline3D(items, ctx, camera, [[A[0] - 6, A[1], 0], [112, A[1], 0]], p.axis, { width: 1.6, zBias: -4 });
  pushBar(items, ctx, camera, A, C, p.sen, 3);
  pushPolyline3D(items, ctx, camera, [C, [C[0], A[1], 0]], p.guide, { width: 1.6, dashed: true, zBias: -6 });
  // Arco de raio a em volta de C, desenhado só abaixo de C para não atravessar o texto.
  const arc: Vec3[] = [];
  for (let i = 0; i <= 40; i++) {
    const ang = rad(-170 + (i / 40) * 160);
    arc.push([C[0] + r * Math.cos(ang), C[1] + r * Math.sin(ang), 0]);
  }
  pushCurve(items, ctx, camera, arc.filter(q => q[1] >= A[1] - 2 && q[0] < 116 && q[0] > -116), p.curve2, { width: 1.8, dashed: true });
  cuts.forEach((x, i) => {
    const Bi: Vec3 = [x, A[1], 0];
    tri(s, A, Bi, C, i === 0 ? p.plate : p.plate2, 0.22 + i * 0.06);
    pushDot(items, ctx, camera, Bi, p.point, 3.6, true);
    addLabel(cuts.length > 1 ? `B${i === 0 ? '₁' : '₂'}` : 'B', [x, A[1] - 12, 0], p.point);
  });
  // O lado a balança entre os pontos de corte: é a liberdade que o ângulo não incluído deixa.
  const ends = cuts.length > 1 ? cuts : [cuts[0], cuts[0]];
  const swingX = ends[0] + (ends[1] - ends[0]) * (0.5 - 0.5 * Math.cos(t * 1.1));
  const swingDx = swingX - C[0];
  const swingY = C[1] - Math.sqrt(Math.max(0, r * r - swingDx * swingDx));
  pushBar(items, ctx, camera, C, [swingX, swingY, 0], p.curve, 3.4);
  pushAngleArc(items, ctx, camera, A, 16, 0, rad(30), p.accent);
  addLabel('30°', [A[0] + 24, A[1] + 7, 0], p.accent);
  addLabel('b = 10', mid(A, C, 10, -14), p.sen);
  addLabel('altura 5', [C[0] + 26, (C[1] + A[1]) / 2 + 6, 0], p.guide, 10.5);
  addLabel(`a = ${a}`, [C[0] + 30, C[1] + 6, 0], p.curve);
  s.reserve([A, C, [ends[1], A[1], 0]]);
  return C;
}

// ───────────────────────── Números reais ─────────────────────────

function paintReais(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, t, u, phase, alt } = s;
  const O: Vec3 = [-14, 2, 0];
  const R = 54;
  const pl: MathPlane = { ox: O[0], oy: O[1], s: R };
  pushAxes(items, ctx, camera, pl, [-1.4, 1.5], [-1.25, 1.3], p);
  pushUnitCircle(items, ctx, camera, O, R, p, p.curve2);
  if (phase === 0) {
    const a = t * 0.55;
    const P = onCircle(O, R, a);
    const F: Vec3 = [P[0], O[1], 0];
    pushBar(items, ctx, camera, O, F, p.cos, 3.2);
    pushBar(items, ctx, camera, F, P, p.sen, 3.2);
    pushPolyline3D(items, ctx, camera, [O, P], p.axis, { width: 1.8, zBias: -5 });
    pushAngleArc(items, ctx, camera, O, 14, 0, ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), p.accent, 0.16);
    pushDot(items, ctx, camera, P, p.point, 4, true);
    addLabel(`(${br(Math.cos(a))}; ${br(Math.sin(a))})`, [P[0] + Math.cos(a) * 30, P[1] + Math.sin(a) * 18, 0], p.point, 11.5);
    addLabel('cos', [70, -30, 0], p.cos, 12);
    addLabel('sen', [70, -46, 0], p.sen, 12);
    return P;
  }
  if (phase === 1) {
    // Espiral: cada volta sobe uma camada em z e cai sobre o mesmo ponto do plano.
    const turns = 3;
    const helix: Vec3[] = [];
    for (let i = 0; i <= 180; i++) {
      const a = (i / 180) * turns * 2 * Math.PI;
      helix.push(onCircle(O, R, a, -36 + (i / 180) * 72));
    }
    pushCurve(items, ctx, camera, helix, p.curve, { width: 2 });
    const mark = rad(60);
    const stack = [0, 1, 2].map(n => onCircle(O, R, mark, -36 + ((mark + n * 2 * Math.PI) / (turns * 2 * Math.PI)) * 72));
    pushPolyline3D(items, ctx, camera, [stack[0], stack[2]], p.guide, { width: 1.6, dashed: true, zBias: -6 });
    stack.forEach(q => pushDot(items, ctx, camera, q, p.point, 3.4));
    pushDot(items, ctx, camera, alongPath(helix, (t * 0.07) % 1), p.accent, 3.6, true);
    addLabel('60° + 2π·k', [stack[2][0] + 34, stack[2][1] + 10, stack[2][2]], p.point);
    return stack[1];
  }
  if (phase === 2) {
    const ccw: Vec3[] = [], cw: Vec3[] = [];
    for (let i = 0; i <= 40; i++) {
      ccw.push(onCircle(O, R + 9, rad((i / 40) * 270), 2));
      cw.push(onCircle(O, R - 9, rad(-(i / 40) * 90), 2));
    }
    pushCurve(items, ctx, camera, ccw, p.curve2, { width: 2.2 });
    pushCurve(items, ctx, camera, cw, p.curve3, { width: 2.6 });
    pushVectorArrow3D(items, ctx, camera, ccw[38], ccw[40], p.curve2, { width: 2.2, headSize: 8 });
    pushVectorArrow3D(items, ctx, camera, cw[37], cw[40], p.curve3, { width: 2.6, headSize: 8 });
    const k = (t * 0.25) % 1;
    pushDot(items, ctx, camera, onCircle(O, R + 9, rad(k * 270), 2), p.curve2, 3.2, true);
    pushDot(items, ctx, camera, onCircle(O, R - 9, rad(-k * 90), 2), p.curve3, 3.2, true);
    const bottom = onCircle(O, R, -Math.PI / 2);
    pushDot(items, ctx, camera, bottom, p.point, 4.4, true);
    addLabel('+270° anti-horário', [O[0] - 66, O[1] + 66, 0], p.curve2, 10.5);
    addLabel('−90° horário', [O[0] + 62, O[1] - 30, 0], p.curve3, 10.5);
    addLabel('(0, −1)', [bottom[0] + 30, bottom[1] - 8, 0], p.point);
    return bottom;
  }
  if (phase === 3) {
    const colors = [p.plate3, p.plate, p.plate2, p.curve3];
    const tags = ['todas +', 'sen +', 'tg +', 'cos +'];
    for (let q = 0; q < 4; q++) {
      const pts: Vec3[] = [[O[0], O[1], 0]];
      for (let i = 0; i <= 12; i++) pts.push(onCircle(O, R - 3, rad(q * 90 + (i / 12) * 90)));
      const glow = 0.5 + 0.5 * Math.sin(t * 1.6 - q * Math.PI / 2);
      pushPlate(items, ctx, camera, pts, colors[q], { alpha: 0.14 + 0.2 * glow, depth: 3 });
      addLabel(tags[q], onCircle(O, R * 0.55, rad(q * 90 + 45), 3), colors[q], 11);
    }
    const P = onCircle(O, R, rad(200));
    const F: Vec3 = [P[0], O[1], 0];
    pushBar(items, ctx, camera, O, F, p.cos, 3.2);
    pushBar(items, ctx, camera, F, P, p.sen, 3.2);
    pushPolyline3D(items, ctx, camera, [O, P], p.axis, { width: 1.8, zBias: -5 });
    pushDot(items, ctx, camera, P, p.point, 4.4, true);
    addLabel('200°', [P[0] - 26, P[1] - 10, 0], p.point, 12);
    return P;
  }
  // Primeira determinação: espiral que abre a cada volta até parar no ângulo final.
  const total = alt ? -1000 : 1000;
  const path: Vec3[] = [];
  const n = 220;
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    path.push(onCircle(O, R * (0.42 + 0.58 * f), rad(total * f), 2));
  }
  const shown = Math.max(2, Math.round(n * u));
  pushCurve(items, ctx, camera, path.slice(0, shown + 1), alt ? p.curve3 : p.curve, { width: 2 });
  pushDot(items, ctx, camera, path[shown], p.accent, 3.4, true);
  const end = onCircle(O, R, rad(firstDetermination(total)));
  pushPolyline3D(items, ctx, camera, [O, end], p.point, { width: 2.2, zBias: -5 });
  pushDot(items, ctx, camera, end, p.point, 4.6, true);
  addLabel(`${firstDetermination(total)}°`, [end[0] + 24, end[1] + (alt ? 10 : -6), 0], p.point, 13);
  addLabel(alt ? '3 voltas horárias' : '2 voltas + 280°', [74, 58, 0], p.guide, 11);
  return end;
}

// ───────────────────────── Outras razões ─────────────────────────

function paintOutras(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, t, phase, alt } = s;
  if (phase === 3) {
    // Gráfico da tangente: 90° = 30 unidades, 1 = 20 unidades; assíntotas em ±90° e ±270°.
    const pl: MathPlane = { ox: 0, oy: 0, s: 30 / 90, sy: 20 };
    pushBoard(items, ctx, camera, -114, 114, -62, 66, p);
    pushGrid(items, ctx, camera, pl, [-330, 330], [-3, 3], 90, p);
    pushAxes(items, ctx, camera, pl, [-335, 335], [-3, 3.2], p);
    for (const xa of [-270, -90, 90, 270]) pushPolyline3D(items, ctx, camera, [at(pl, xa, -3), at(pl, xa, 3.1)], p.alert, { width: 1.6, dashed: true, zBias: -4 });
    const branches = sampleFn(pl, x => Math.tan(rad(x)), -330, 330, [-2.9, 2.9], 400);
    branches.forEach(b => pushCurve(items, ctx, camera, b, p.tan, { width: 2.4 }));
    const main = branches.find(b => b.some(q => Math.abs(q[0]) < 1)) ?? branches[0];
    pushDot(items, ctx, camera, alongPath(main, (t * 0.22) % 1), p.accent, 3.4, true);
    addLabel('90°', [at(pl, 90, 0)[0] + 12, -8, 0], p.alert);
    addLabel('Assíntota', [at(pl, 90, 3)[0] + 30, 56, 0], p.alert, 11);
    s.reserve(main);
    return at(pl, 90, 2.4);
  }
  // Na identidade o triângulo vira o assunto: maior, com o cateto 1 fixo em 40 (34 no par da cotangente, que é mais largo).
  const R = phase === 4 ? (alt ? 34 : 40) : 50;
  const O: Vec3 = phase === 4 ? (alt ? [-34, -14, 0] : [-40, -10, 0]) : [-40, -14, 0];
  const pl: MathPlane = { ox: O[0], oy: O[1], s: R };
  if (phase === 4) {
    // tg, 1 e sec formam um triângulo retângulo no ciclo: Pitágoras nele é a identidade.
    const P1 = at(pl, 1, 0), T = at(pl, 1, 3 / 4);
    const Q = at(pl, 0, 1), K = at(pl, 4 / 3, 1);
    const [l1a, l1b, l2a, l2b, ha, hb] = alt ? [O, Q, Q, K, K, O] : [O, P1, P1, T, T, O];
    const sq1 = squareOn(l1a, l1b, alt ? 1 : -1);
    const sq2 = squareOn(l2a, l2b, alt ? 1 : -1);
    const sqh = squareOn(ha, hb, alt ? 1 : -1);
    const b = still3(t);
    pushPlate(items, ctx, camera, sq1.map(q => [q[0], q[1], b] as Vec3), p.plate3, { alpha: 0.34, depth: 4 });
    pushPlate(items, ctx, camera, sq2.map(q => [q[0], q[1], -b] as Vec3), p.tan, { alpha: 0.34, depth: 4 });
    pushPlate(items, ctx, camera, sqh, p.plate, { alpha: 0.3, depth: 4 });
    tri(s, l1a, l1b, l2b, p.accent, 0.5);
    pushDot(items, ctx, camera, alongPath([l1a, l1b, l2b, l1a], (t * 0.15) % 1), p.point, 3, true);
    addLabel('1', mid(sq1[0], sq1[2]), p.plate3, 13);
    addLabel(alt ? 'cotg² = 16/9' : 'tg² = 9/16', mid(sq2[0], sq2[2]), p.tan, 11);
    addLabel(alt ? 'cossec² = 25/9' : 'sec² = 25/16', mid(sqh[0], sqh[2]), p.plate, 11);
    s.reserve([...sq1, ...sq2, ...sqh]);
    return mid(sqh[0], sqh[2]);
  }
  pushAxes(items, ctx, camera, pl, [-1.25, 2.9], [-1.1, 2.3], p);
  pushUnitCircle(items, ctx, camera, O, R, p, p.curve2);
  // Eixo das tangentes: reta tangente ao círculo em (1, 0).
  pushPolyline3D(items, ctx, camera, [at(pl, 1, -1.05), at(pl, 1, 2.25)], p.tan, { width: 2, zBias: -4 });
  const deg = phase === 1 ? sweep(t, 8, 80, 8) : Math.asin(3 / 5) / DEG;
  const a = rad(deg);
  const P = onCircle(O, R, a);
  const F: Vec3 = [P[0], O[1], 0];
  pushBar(items, ctx, camera, O, F, p.cos, 3);
  pushBar(items, ctx, camera, F, P, p.sen, 3);
  const tg = Math.tan(a);
  const yTop = Math.min(tg, 2.2);
  const hit = at(pl, 1, yTop);
  const rayEnd = tg > 2.2 ? at(pl, 2.2 / tg, 2.2) : hit;
  pushPolyline3D(items, ctx, camera, [O, rayEnd], p.axis, { width: 1.6, dashed: tg > 2.2, zBias: -5 });
  pushBar(items, ctx, camera, at(pl, 1, 0), hit, p.tan, 4);
  pushAngleArc(items, ctx, camera, O, 13, 0, a, p.accent, 0.16);
  pushDot(items, ctx, camera, P, p.point, 3.8, true);
  pushDot(items, ctx, camera, alongPath([O, rayEnd], (t * 0.3) % 1), p.accent, 2.8, true);
  if (phase === 0) {
    addLabel('tg = 3/4', [hit[0] + 32, hit[1], 0], p.tan, 12);
    addLabel('(4/5, 3/5)', [P[0] - 30, P[1] + 12, 0], p.point);
    return P;
  }
  if (phase === 1) {
    addLabel(`tg ${br(deg, 0)}° = ${br(tg, 2)}`, [hit[0] + 44, Math.min(hit[1], 50), 0], p.tan, 12);
    addLabel('Eixo das tangentes', [at(pl, 1, -1)[0] + 50, at(pl, 1, -1)[1], 0], p.tan, 10.5);
    return hit;
  }
  // Secante: raio até o eixo das tangentes; cossecante: até a reta y = 1.
  const C = at(pl, 1 / tg, 1);
  pushPolyline3D(items, ctx, camera, [at(pl, -0.3, 1), at(pl, 2.6, 1)], p.curve3, { width: 1.6, dashed: true, zBias: -4 });
  pushBar(items, ctx, camera, O, hit, p.plate, 2.6);
  pushPolyline3D(items, ctx, camera, [O, C], p.curve3, { width: 2.6, zBias: -6 });
  pushDot(items, ctx, camera, C, p.curve3, 3.2);
  addLabel('sec = 5/4', [hit[0] + 36, hit[1] - 6, 0], p.plate, 12);
  addLabel('cossec = 5/3', [C[0] + 34, C[1] + 12, 0], p.curve3, 12);
  return hit;
}

// ───────────────────────── Relação fundamental ─────────────────────────

/** Quadrados sobre cos e sen de um ponto do ciclo, mais a barra empilhada das áreas. */
function squaresOnLegs(s: Scene, O: Vec3, R: number, aSen: number, aCos: number, barX: number) {
  const { items, ctx, camera, p, addLabel } = s;
  const Ps = onCircle(O, R, aSen), Pc = onCircle(O, R, aCos);
  const c = Math.cos(aCos), sn = Math.sin(aSen);
  const Fc: Vec3 = [O[0] + c * R, O[1], 0];
  const Fs: Vec3 = [Ps[0], O[1], 0];
  pushBar(items, ctx, camera, O, Fc, p.cos, 3);
  pushBar(items, ctx, camera, Fs, Ps, p.sen, 3);
  const sqCos = squareOn(O, Fc, c >= 0 ? -1 : 1);
  const sqSen = squareOn(Fs, Ps, sn * Math.cos(aSen) >= 0 ? -1 : 1);
  pushPlate(items, ctx, camera, sqCos, p.cos, { alpha: 0.3, depth: 4 });
  pushPlate(items, ctx, camera, sqSen, p.sen, { alpha: 0.3, depth: 4 });
  pushPolyline3D(items, ctx, camera, [O, Ps], p.axis, { width: 1.6, zBias: -5 });
  if (aSen !== aCos) pushPolyline3D(items, ctx, camera, [O, Pc], p.axis, { width: 1.6, dashed: true, zBias: -5 });
  pushDot(items, ctx, camera, Ps, p.point, 3.6, true);
  // Barra das áreas: altura total H corresponde a área 1.
  const H = 100, base = -50, w = 14;
  const hs = sn * sn * H, hc = c * c * H;
  pushBox(items, ctx, camera, [barX, base + hc / 2, 0], [w, Math.max(0.5, hc), w], p.cos, 0.85);
  pushBox(items, ctx, camera, [barX, base + hc + hs / 2, 0], [w, Math.max(0.5, hs), w], p.sen, 0.85);
  pushPolyline3D(items, ctx, camera, [[barX - 14, base + H, 0], [barX + 14, base + H, 0]], p.ok, { width: 2.2, zBias: -8 });
  addLabel(`sen² = ${br(sn * sn)}`, [barX - 30, base + hc + hs / 2 + 4, 0], p.sen, 10.5);
  addLabel(`cos² = ${br(c * c)}`, [barX - 30, base + hc / 2, 0], p.cos, 10.5);
  addLabel(`1`, [barX + 22, base + H + 2, 0], p.ok, 12);
  s.reserve([[barX - 30, base, 0], [barX + 24, base + H + 8, 0]]);
  return { Ps, total: sn * sn + c * c };
}

function paintFundamental(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, t, u, phase, alt } = s;
  if (phase === 3) {
    // Quadrado de lado 1 menos o de lado cos: a peça da direita gira e completa o retângulo (1 − cos)(1 + cos).
    const L = 84, c = 0.5;
    const x0 = -92, y0 = -48;
    const k = smooth(u);
    pushPlate(items, ctx, camera, [[x0, y0, 0], [x0 + c * L, y0, 0], [x0 + c * L, y0 + c * L, 0], [x0, y0 + c * L, 0]], p.cos, { alpha: 0.12, depth: 2 });
    pushPolyline3D(items, ctx, camera, [[x0, y0, 0], [x0 + c * L, y0, 0], [x0 + c * L, y0 + c * L, 0], [x0, y0 + c * L, 0], [x0, y0, 0]], p.cos, { width: 1.4, dashed: true, zBias: -4 });
    pushPlate(items, ctx, camera, [[x0, y0 + c * L, 0], [x0 + L, y0 + c * L, 0], [x0 + L, y0 + L, 0], [x0, y0 + L, 0]], p.sen, { alpha: 0.4, depth: 5 });
    // Peça B: (1 − cos)·L por cos·L, sai de baixo à direita, sobe em z, gira 90° e encaixa à direita.
    const w = (1 - c) * L, h = c * L;
    const from: [number, number] = [x0 + c * L + w / 2, y0 + h / 2];
    const to: [number, number] = [x0 + L + h / 2, y0 + c * L + w / 2];
    const cx = from[0] + (to[0] - from[0]) * k, cy = from[1] + (to[1] - from[1]) * k;
    const lift = Math.sin(k * Math.PI) * 26;
    const ang = (k * Math.PI) / 2;
    const corner = (dx: number, dy: number): Vec3 => [cx + dx * Math.cos(ang) - dy * Math.sin(ang), cy + dx * Math.sin(ang) + dy * Math.cos(ang), lift];
    pushPlate(items, ctx, camera, [corner(-w / 2, -h / 2), corner(w / 2, -h / 2), corner(w / 2, h / 2), corner(-w / 2, h / 2)], p.plate2, { alpha: 0.5, depth: 5 });
    addLabel('cos', [x0 + (c * L) / 2, y0 - 10, 0], p.cos);
    addLabel('1 − cos', [x0 - 26, y0 + c * L + w / 2, 0], p.sen, 11);
    if (k > 0.95) addLabel('1 + cos', [x0 + ((1 + c) * L) / 2, y0 + L + 12, 0], p.plate2, 12);
    addLabel('sen² = 1 − cos²', [-30, 60, 0], p.guide, 12);
    s.reserve([[x0, y0, 0], [x0 + (1 + c) * L, y0 + L, 0]]);
    return [x0 + L, y0 + L, 0];
  }
  const O: Vec3 = [-38, -6, 0];
  const R = 46;
  const pl: MathPlane = { ox: O[0], oy: O[1], s: R };
  pushAxes(items, ctx, camera, pl, [-1.45, 1.45], [-1.2, 1.4], p);
  pushUnitCircle(items, ctx, camera, O, R, p, p.curve2);
  if (phase === 2) {
    const yLine = 0.6 + 0.6 * (1 - smooth(Math.min(1, u * 1.6)));
    pushPolyline3D(items, ctx, camera, [at(pl, -1.4, yLine), at(pl, 1.4, yLine)], p.sen, { width: 2, dashed: true, zBias: -4 });
    const Pp = at(pl, 4 / 5, 3 / 5), Pn = at(pl, -4 / 5, 3 / 5);
    pushPlate(items, ctx, camera, [[O[0], O[1], 0], ...Array.from({ length: 13 }, (_, i) => onCircle(O, R - 2, rad(90 + i * 7.5)))], p.plate, { alpha: 0.18, depth: 3 });
    pushBar(items, ctx, camera, O, [Pn[0], O[1], 0], p.cos, 3.2);
    pushBar(items, ctx, camera, O, [Pp[0], O[1], 0], p.cos, 1.6, 0.35);
    pushDot(items, ctx, camera, Pp, p.guide, 3);
    pushDot(items, ctx, camera, Pn, p.point, 4.6, true);
    addLabel('+4/5 (1º quadr.)', [Pp[0] + 52, Pp[1] + 12, 0], p.guide, 10.5);
    addLabel('−4/5 (2º quadr.)', [Pn[0] - 40, Pn[1] + 16, 0], p.point, 11);
    addLabel('sen = 3/5', [at(pl, 1.4, 0.6)[0] + 26, at(pl, 1.4, 0.6)[1], 0], p.sen, 11);
    return Pn;
  }
  let aSen: number, aCos: number;
  if (phase === 0) aSen = aCos = rad(sweep(t, 18, 72, 7));
  else if (phase === 1) aSen = aCos = rad(sweep(t, 105, 165, 7));
  else { aSen = rad(40); aCos = rad(alt ? 70 : 40); }
  const { Ps, total } = squaresOnLegs(s, O, R, aSen, aCos, 86);
  addLabel(`soma = ${br(total)}`, [86, 62, 0], Math.abs(total - 1) < 0.01 ? p.ok : p.alert, 12);
  if (phase === 1) addLabel('cos < 0, cos² > 0', [O[0], O[1] - 66, 0], p.cos, 11);
  return Ps;
}

const smooth = (x: number) => x * x * (3 - 2 * x);

// ───────────────────────── Transformações ─────────────────────────

function paintTransformacoes(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, t, u, phase, alt } = s;
  const O: Vec3 = [-34, -14, 0];
  const R = 52;
  const pl: MathPlane = { ox: O[0], oy: O[1], s: R };
  if (phase === 3) {
    // As três formas de cos 2a, uma em cada camada de profundidade, todas no mesmo comprimento.
    // Régua de −1 a 1 (1 = 90 unidades); cada forma é uma barra numa camada, todas param no mesmo −7/25.
    const forms = cosDoubleForms(3 / 5, 4 / 5);
    const names = ['cos² a − sen² a', '2cos² a − 1', '1 − 2sen² a'];
    const cols = [p.cos, p.plate2, p.curve3];
    const S = 90, x0 = 10, yR = -44;
    pushPolyline3D(items, ctx, camera, [[x0 - S, yR, 0], [x0 + S, yR, 0]], p.axis, { width: 1.8, zBias: -4 });
    for (const v of [-1, -0.5, 0, 0.5, 1]) {
      pushPolyline3D(items, ctx, camera, [[x0 + v * S, yR - 4, 0], [x0 + v * S, yR + 4, 0]], p.axis, { width: 1.4, zBias: -4 });
      addLabel(v === 0 ? '0' : br(v, v % 1 ? 1 : 0), [x0 + v * S, yR - 13, 0], p.guide, 10.5);
    }
    const xEnd = x0 + forms[0] * S;
    forms.forEach((v, i) => {
      const y = yR + 22 + i * 26, z = 18 - i * 18;
      const grow = smooth(Math.min(1, u * 1.4 + 0.15 * i));
      pushBar(items, ctx, camera, [x0, y, z], [x0 + v * S * grow, y, z], cols[i], 6);
      addLabel(names[i], [x0 + 52, y, z], cols[i], 10.5);
    });
    pushPolyline3D(items, ctx, camera, [[xEnd, yR, 0], [xEnd, yR + 84, 0]], p.alert, { width: 1.4, dashed: true, zBias: -6 });
    addLabel('−7/25', [xEnd - 4, yR + 96, 0], p.alert, 12);
    s.reserve([[x0 - S, yR - 16, 0], [x0 + S, yR + 80, 0]]);
    return [xEnd, yR + 74, 0];
  }
  pushAxes(items, ctx, camera, pl, [-1.35, 1.5], [-1.15, 1.35], p);
  pushUnitCircle(items, ctx, camera, O, R, p, p.curve2);
  if (phase === 0 || phase === 1) {
    const a = rad(45), b = rad(30);
    const P = onCircle(O, R, a + b);
    if (phase === 0) {
      const k = smooth(u);
      const cur = k < 0.5 ? a * (k * 2) : a + b * ((k - 0.5) * 2);
      pushAngleArc(items, ctx, camera, O, 20, 0, Math.min(cur, a), p.cos, 0.2);
      if (cur > a) pushAngleArc(items, ctx, camera, O, 26, a, cur, p.curve3, 0.2);
      pushDot(items, ctx, camera, onCircle(O, R, cur), p.accent, 3.4, true);
      pushBar(items, ctx, camera, [P[0], O[1], 0], P, p.sen, 3.2);
      // A soma ingênua dos senos, ao lado: passa do topo do círculo, onde nenhum seno chega.
      const naive = Math.sin(a) + Math.sin(b);
      const xb = O[0] + R + 34;
      pushBar(items, ctx, camera, [xb, O[1], 0], [xb, O[1] + Math.sin(a) * R, 0], p.cos, 4);
      pushBar(items, ctx, camera, [xb, O[1] + Math.sin(a) * R, 0], [xb, O[1] + naive * R, 0], p.curve3, 4);
      pushPolyline3D(items, ctx, camera, [at(pl, -0.2, 1), [xb + 16, O[1] + R, 0]], p.alert, { width: 1.6, dashed: true, zBias: -6 });
      addLabel(`sen 75° ≈ ${br(Math.sin(a + b), 3)}`, [P[0] - 64, P[1] + 12, 0], p.sen, 11);
      addLabel(`${br(naive, 3)} > 1`, [xb + 30, O[1] + naive * R + 4, 0], p.alert, 12);
      s.reserve([[xb - 4, O[1], 0], [xb + 4, O[1] + naive * R + 10, 0]]);
      return P;
    }
    // Prova da soma: Q = cos b no raio de 45°, depois sen b perpendicular até P.
    const Q: Vec3 = [O[0] + Math.cos(b) * Math.cos(a) * R, O[1] + Math.cos(b) * Math.sin(a) * R, 0];
    tri(s, O, Q, P, p.plate, 0.26);
    pushRightMark(items, ctx, camera, Q, [-Math.cos(a), -Math.sin(a)], [-Math.sin(a), Math.cos(a)], 6, p.axis);
    pushBar(items, ctx, camera, [Q[0], O[1], 0], Q, p.plate2, 3.6);
    pushBar(items, ctx, camera, [P[0] + 0.01, Q[1], 0], P, p.curve3, 3.6);
    pushPolyline3D(items, ctx, camera, [Q, [P[0], Q[1], 0]], p.guide, { width: 1.4, dashed: true, zBias: -6 });
    pushDot(items, ctx, camera, alongPath([O, Q, P], (t * 0.25) % 1), p.accent, 3, true);
    addLabel(`sen a·cos b ≈ ${br(Math.sin(a) * Math.cos(b), 3)}`, [Q[0] + 58, (Q[1] + O[1]) / 2 - 8, 0], p.plate2, 10.5);
    addLabel(`cos a·sen b ≈ ${br(Math.cos(a) * Math.sin(b), 3)}`, [P[0] + 64, P[1] + 4, 0], p.curve3, 10.5);
    addLabel('30°', [O[0] + 30, O[1] + 34, 0], p.accent);
    return P;
  }
  if (phase === 2) {
    const a = Math.acos(3 / 5);
    const k = smooth(u);
    pushAngleArc(items, ctx, camera, O, 18, 0, a, p.cos, 0.2);
    pushAngleArc(items, ctx, camera, O, 25, a, a + a * k, p.curve3, 0.2);
    const Pa = onCircle(O, R, a), P2 = onCircle(O, R, 2 * a);
    pushPolyline3D(items, ctx, camera, [O, Pa], p.axis, { width: 1.6, zBias: -5 });
    pushPolyline3D(items, ctx, camera, [O, P2], p.axis, { width: 1.6, zBias: -5 });
    pushBar(items, ctx, camera, [P2[0], O[1], 0], P2, p.sen, 3.4);
    pushDot(items, ctx, camera, Pa, p.cos, 3.4);
    pushDot(items, ctx, camera, onCircle(O, R, a + a * k), p.accent, 3.6, true);
    addLabel('a ≈ 53°', [Pa[0] + 30, Pa[1] + 6, 0], p.cos);
    addLabel('2a ≈ 106°', [P2[0] - 30, P2[1] + 14, 0], p.curve3);
    addLabel('sen 2a = 24/25', [P2[0] - 62, O[1] + 18, 0], p.sen, 11);
    return P2;
  }
  const aDeg = alt ? 300 : 60;
  const k = smooth(u);
  const sweepEnd = rad(aDeg) * k;
  pushAngleArc(items, ctx, camera, O, 18, 0, sweepEnd, p.cos, 0.16);
  const Pa = onCircle(O, R, rad(aDeg));
  const Ph = onCircle(O, R, rad(aDeg / 2));
  pushPolyline3D(items, ctx, camera, [O, Pa], p.axis, { width: 1.6, dashed: true, zBias: -5 });
  pushPolyline3D(items, ctx, camera, [O, Ph], p.axis, { width: 1.8, zBias: -5 });
  pushBar(items, ctx, camera, O, [Ph[0], O[1], 0], p.cos, 3.6);
  pushDot(items, ctx, camera, Pa, p.guide, 3.2);
  pushDot(items, ctx, camera, Ph, p.point, 4.4, true);
  pushDot(items, ctx, camera, onCircle(O, R, sweepEnd), p.accent, 3, true);
  addLabel(`a = ${aDeg}°`, [Pa[0] + 26, Pa[1] - 8, 0], p.guide);
  addLabel(`a/2 = ${aDeg / 2}°`, [Ph[0] + (alt ? -34 : 34), Ph[1] + 10, 0], p.point);
  addLabel(`cos(a/2) = ${halfAngleCos(aDeg) > 0 ? '+' : ''}${br(halfAngleCos(aDeg), 3)}`, [O[0] + 60, O[1] - 70, 0], p.cos, 12);
  s.reserve([[O[0] - R, O[1] - R, 0], [O[0] + R, O[1] + R, 0]]);
  return Ph;
}

// ───────────────────────── Funções trigonométricas ─────────────────────────

function paintFuncoes(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  if (phase === 0 || phase === 1) {
    const R = 26;
    const C0: Vec3 = [-86, 4, 0];
    // 360° do gráfico ocupam 150 unidades, a partir de x = −44.
    const pl: MathPlane = { ox: -44, oy: C0[1], s: 150 / 360, sy: R };
    pushBoard(items, ctx, camera, -52, 116, -40, 48, p);
    pushGrid(items, ctx, camera, pl, [0, 360], [-1, 1], 90, p);
    pushAxes(items, ctx, camera, pl, [-4, 380], [-1.4, 1.5], p);
    pushUnitCircle(items, ctx, camera, C0, R, p, p.curve2);
    if (phase === 0) {
      const deg = ((t * 40) % 360 + 360) % 360;
      const P = onCircle(C0, R, rad(deg));
      const G = at(pl, deg, Math.sin(rad(deg)));
      const trace = sampleFn(pl, x => Math.sin(rad(x)), 0, deg, [-2, 2], Math.max(2, Math.round(deg / 4)));
      trace.forEach(r => pushCurve(items, ctx, camera, r, p.sen, { width: 2.8 }));
      pushPolyline3D(items, ctx, camera, [P, G], p.guide, { width: 1.3, dashed: true, zBias: -6 });
      pushBar(items, ctx, camera, [P[0], C0[1], 0], P, p.sen, 2.6);
      pushDot(items, ctx, camera, P, p.point, 3.4, true);
      pushDot(items, ctx, camera, G, p.point, 3.4, true);
      addLabel('90°', [at(pl, 90, 0)[0], C0[1] - 34, 0], p.guide, 10.5);
      addLabel('180°', [at(pl, 180, 0)[0], C0[1] + 12, 0], p.guide, 10.5);
      addLabel('360°', [at(pl, 360, 0)[0], C0[1] + 12, 0], p.guide, 10.5);
      addLabel('Altura = seno', [at(pl, 250, 1.6)[0], at(pl, 250, 1.6)[1], 0], p.sen, 11);
      reserve([at(pl, 0, 1), at(pl, 360, -1)]);
      return G;
    }
    const sinC = sampleFn(pl, x => Math.sin(rad(x)), -10, 370, [-2, 2], 120);
    const cosC = sampleFn(pl, x => Math.cos(rad(x)), -10, 370, [-2, 2], 120);
    sinC.forEach(r => pushCurve(items, ctx, camera, r, p.sen, { width: 2.4 }));
    cosC.forEach(r => pushCurve(items, ctx, camera, r, p.cos, { width: 2.6 }));
    const shiftY = 1.25;
    pushVectorArrow3D(items, ctx, camera, at(pl, 0, shiftY), at(pl, 90, shiftY), p.accent, { width: 2.2, headSize: 7 });
    pushDot(items, ctx, camera, alongPath(sinC[0], (t * 0.12) % 1), p.sen, 3, true);
    pushDot(items, ctx, camera, alongPath(cosC[0], (t * 0.12) % 1), p.cos, 3, true);
    pushDot(items, ctx, camera, onCircle(C0, R, t * 0.8), p.point, 3, true);
    addLabel('cos', [at(pl, 330, 1)[0] + 10, at(pl, 330, 1)[1] + 14, 0], p.cos, 12);
    addLabel('sen', [at(pl, 120, 1)[0] + 6, at(pl, 120, 1)[1] + 12, 0], p.sen, 12);
    addLabel('+90°', [at(pl, 45, shiftY)[0], at(pl, 45, shiftY)[1] + 14, 0], p.accent, 11);
    reserve([at(pl, 0, 1.3), at(pl, 360, -1)]);
    return at(pl, 0, 1);
  }
  if (phase === 2 || phase === 3) {
    const isB = phase === 3;
    const xMax = isB ? 2 * Math.PI : 4 * Math.PI;
    const pl: MathPlane = isB ? { ox: -92, oy: 0, s: 190 / xMax, sy: 34 } : { ox: -92, oy: -48, s: 190 / xMax, sy: 11.5 };
    pushBoard(items, ctx, camera, -104, 112, -60, 64, p);
    if (isB) {
      const B = sweep(t, 1, 2, 8);
      pushGrid(items, ctx, camera, pl, [0, xMax], [-1, 1], Math.PI / 2, p);
      pushAxes(items, ctx, camera, pl, [-0.1, xMax + 0.3], [-1.4, 1.6], p);
      const ref = sampleFn(pl, x => Math.sin(x), 0, xMax, [-2, 2], 120);
      ref.forEach(r => pushCurve(items, ctx, camera, r, p.guide, { width: 1.4, dashed: true }));
      const cur = sampleFn(pl, x => Math.sin(B * x), 0, xMax, [-2, 2], 160);
      cur.forEach(r => pushCurve(items, ctx, camera, r, p.sen, { width: 2.8 }));
      const T = sinePeriod(B);
      pushVectorArrow3D(items, ctx, camera, at(pl, 0, -1.25), at(pl, T, -1.25), p.accent, { width: 2.2, headSize: 7 });
      pushDot(items, ctx, camera, alongPath(cur[0], (t * 0.15) % 1), p.point, 3.2, true);
      addLabel(`B = ${br(B, 2)}`, [at(pl, xMax * 0.78, 1.45)[0], at(pl, xMax * 0.78, 1.45)[1], 0], p.sen, 12);
      addLabel(`T = 2π/B ≈ ${br(T, 2)}`, [at(pl, T / 2, -1.25)[0], at(pl, T / 2, -1.25)[1] - 12, 0], p.accent, 11.5);
      reserve([at(pl, 0, 1.1), at(pl, xMax, -1.4)]);
      return at(pl, T, -1.25);
    }
    pushGrid(items, ctx, camera, pl, [0, xMax], [0, 9], Math.PI, p);
    pushAxes(items, ctx, camera, pl, [-0.15, xMax + 0.4], [-0.3, 10], p);
    for (const [yv, col, txt] of [[8, p.ok, 'máx 8'], [5, p.accent, 'D = 5'], [2, p.ok, 'mín 2']] as const) {
      pushPolyline3D(items, ctx, camera, [at(pl, 0, yv), at(pl, xMax, yv)], col, { width: 1.4, dashed: true, zBias: -4 });
      addLabel(txt, [at(pl, xMax, yv)[0] + 20, at(pl, xMax, yv)[1], 0], col, 10.5);
    }
    const f = (x: number) => 3 * Math.sin(x / 2) + 5;
    const curve = sampleFn(pl, f, 0, xMax, [-1, 10], 160);
    curve.forEach(r => pushCurve(items, ctx, camera, r, p.sen, { width: 2.8 }));
    pushBar(items, ctx, camera, at(pl, Math.PI, 5), at(pl, Math.PI, 8), p.plate2, 3);
    addLabel('A = 3', [at(pl, Math.PI, 6.5)[0] + 22, at(pl, Math.PI, 6.5)[1], 0], p.plate2, 11);
    pushDot(items, ctx, camera, alongPath(curve[0], (t * 0.12) % 1), p.point, 3.2, true);
    addLabel('T = 4π', [at(pl, xMax / 2, 0.8)[0], at(pl, xMax / 2, 0.8)[1], 0], p.accent, 12);
    reserve([at(pl, 0, 8.4), at(pl, xMax, 1.6)]);
    return at(pl, 3 * Math.PI, 2);
  }
  // Temperatura ao longo do ano: 365 dias = 200 unidades; 25 °C na linha y = −6, 1 °C = 3,2 unidades.
  const pl: MathPlane = { ox: -96, oy: -6 - 25 * 3.2, s: 200 / 365, sy: 3.2 };
  pushBoard(items, ctx, camera, -108, 112, -60, 66, p);
  pushGrid(items, ctx, camera, pl, [0, 365], [10, 40], 5, p);
  pushPolyline3D(items, ctx, camera, [at(pl, 0, 10), at(pl, 370, 10)], p.axis, { width: 1.6, zBias: 20 });
  pushPolyline3D(items, ctx, camera, [at(pl, 0, 10), at(pl, 0, 40)], p.axis, { width: 1.6, zBias: 20 });
  pushPolyline3D(items, ctx, camera, [at(pl, 0, 25), at(pl, 365, 25)], p.accent, { width: 1.3, dashed: true, zBias: -4 });
  const curve = sampleFn(pl, x => temperatureModel(x, alt), 0, 365, [0, 50], 160);
  curve.forEach(r => pushCurve(items, ctx, camera, r, alt ? p.curve3 : p.cos, { width: 2.8 }));
  // Dados: máxima de 35 °C no dia 0 e no dia 365, mínima de 15 °C perto do dia 180.
  for (const [d, v] of [[0, 35], [182.5, 15], [365, 35]] as const) pushDot(items, ctx, camera, at(pl, d, v, 2), p.ok, 4);
  pushDot(items, ctx, camera, alongPath(curve[0], (t * 0.12) % 1), p.point, 3, true);
  const dayMark = alt ? 0 : 90;
  const mark = at(pl, dayMark, temperatureModel(dayMark, alt));
  pushPolyline3D(items, ctx, camera, [at(pl, dayMark, 10), mark], p.guide, { width: 1.4, dashed: true, zBias: -5 });
  pushDot(items, ctx, camera, mark, alt ? p.alert : p.point, 4.6, true);
  addLabel(alt ? '25 °C ≠ 35 °C' : `${br(temperatureModel(90), 1)} °C`, [mark[0] + 40, mark[1] + 10, 0], alt ? p.alert : p.point, 12);
  addLabel('35 °C', [at(pl, 0, 35)[0] - 22, at(pl, 0, 35)[1] + 8, 0], p.ok, 10.5);
  addLabel('15 °C', [at(pl, 182.5, 15)[0], at(pl, 182.5, 15)[1] - 12, 0], p.ok, 10.5);
  addLabel('dia 365', [at(pl, 365, 10)[0], at(pl, 365, 10)[1] - 12, 0], p.guide, 10.5);
  reserve([at(pl, 0, 36), at(pl, 365, 13)]);
  return mark;
}

const PAINTERS: Record<MathTrigKey, (s: Scene) => Vec3> = {
  trianguloRetangulo: paintTriangulo,
  poligonos: paintPoligonos,
  numerosReais: paintReais,
  outrasRazoes: paintOutras,
  relacaoFundamental: paintFundamental,
  transformacoes: paintTransformacoes,
  funcoesTrig: paintFuncoes,
};

export function makeMathTrigPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathTrigKey,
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
    // Com movimento reduzido a cena fica parada no estado completo (u = 1): o padrão do `resetCycle`
    // parado (0,68) deixava a peça da fatoração no ar e o rótulo "1 + cos" nunca aparecia.
    const u = still ? 1 : resetCycle(elapsed, false).u;
    const alt = phase === 4 && scenario === 'alternate';
    const anchor = PAINTERS[kind]({ items, ctx, camera, p, addLabel, reserve, t, u, phase, alt });
    finish(anchor, hotspot);
  };
}
