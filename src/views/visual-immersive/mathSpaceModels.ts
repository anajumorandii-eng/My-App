import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { alongPath, beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { DEG, MATH_PALETA, br, pushBar, pushBoard, pushDot, pushPlate, sweep, type MathPaleta } from './mathKit';
import {
  boxMesh, coneOver, frustumMesh, loftMesh, prismMesh, pushSolid, regularPolygon, spin, yawAbout,
  type Mesh,
} from './mathSolids';
import type { MathSpaceKey } from './mathSpaceChapters';
import {
  hexRgba, paintFloorGrid, pushPolyline3D, pushShadedFace, pushSphere3D, vAdd, vNorm, vScale, vSub,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D da geometria espacial. Os sólidos são malhas
 * desenhadas face a face, com as arestas escondidas tracejadas pela câmera do
 * quadro (`mathSolids.ts`). As medidas escritas saem das funções abaixo,
 * aplicadas às mesmas medidas do texto de cada etapa.
 */

export const boxVolume = (a: number, b: number, c: number) => a * b * c;
export const boxArea = (a: number, b: number, c: number) => 2 * (a * b + a * c + b * c);
export const faceDiagonal = (a: number, b: number) => Math.hypot(a, b);
export const spaceDiagonal = (a: number, b: number, c: number) => Math.hypot(a, b, c);
/** Área do hexágono regular de lado l: seis triângulos equiláteros. */
export const hexagonArea = (l: number) => ((3 * Math.sqrt(3)) / 2) * l * l;
/** Altura de um prisma oblíquo cuja aresta lateral faz `deg` graus com a vertical. */
export const obliqueHeight = (edge: number, deg: number) => edge * Math.cos(deg * DEG);
export const pyramidVolume = (baseArea: number, h: number) => (baseArea * h) / 3;
/** Apótema da pirâmide: hipotenusa entre a altura e o apótema da base. */
export const pyramidApothem = (h: number, baseApothem: number) => Math.hypot(h, baseApothem);
/** Volume que sobra no tronco quando o corte separa um sólido semelhante de razão k (medida do vértice). */
export const frustumBySimilarity = (volume: number, k: number) => volume - volume * k ** 3;
/** Volumes e áreas em múltiplos de π. */
export const cylinderVolumePi = (r: number, h: number) => r * r * h;
export const cylinderAreaPi = (r: number, h: number) => 2 * r * h + 2 * r * r;
export const coneVolumePi = (r: number, h: number) => (r * r * h) / 3;
export const sphereVolumePi = (r: number) => (4 / 3) * r ** 3;

export function mathSpaceMetricsAt(
  key: MathSpaceKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'universo': return { primaryCoord: u, secondaryValue: alt ? 1 : 0, tertiaryValue: 3 };
    case 'paralelepipedo': return { primaryCoord: u, secondaryValue: boxVolume(3, 4, 12), tertiaryValue: spaceDiagonal(3, 4, 12) };
    case 'prismas': return { primaryCoord: u, secondaryValue: hexagonArea(4) * (alt ? obliqueHeight(15, 30) : 15), tertiaryValue: 12 * 10 };
    case 'piramides': return { primaryCoord: u, secondaryValue: pyramidVolume(36, 4), tertiaryValue: frustumBySimilarity(48, alt ? 1 / 4 : 1 / 2) };
    case 'revolucao': return { primaryCoord: u, secondaryValue: cylinderVolumePi(5, 12), tertiaryValue: alt ? coneVolumePi(6, 12) : sphereVolumePi(6) };
    default: return { primaryCoord: u, secondaryValue: (3 / 2) ** 3, tertiaryValue: frustumBySimilarity(300, alt ? 1 / 3 : 2 / 3) };
  }
}

type Items = RenderItem3D[];
type Ctx = CanvasRenderingContext2D;

interface Scene {
  items: Items; ctx: Ctx; camera: Camera3D; p: MathPaleta;
  addLabel: (text: string, pos: Vec3, color: string, fontSize?: number) => void;
  reserve: (points: readonly Vec3[], pad?: number) => void;
  t: number; u: number; phase: number; alt: boolean;
  /** Movimento reduzido: as construções em etapas aparecem completas, não no instante fixo de t. */
  still: boolean;
}

const FLOOR = -58;
const mid = (a: Vec3, b: Vec3): Vec3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const lerp3 = (a: Vec3, b: Vec3, k: number): Vec3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const up = (v: Vec3, dy: number, dx = 0): Vec3 => [v[0] + dx, v[1] + dy, v[2]];
const rad = (deg: number) => deg * DEG;

/** Marca de ângulo reto entre duas direções quaisquer do espaço. */
function rightMark3D(s: Scene, corner: Vec3, d1: Vec3, d2: Vec3, size: number, color: string) {
  const a = vAdd(corner, vScale(vNorm(d1), size));
  const c = vAdd(corner, vScale(vNorm(d2), size));
  const b = vAdd(a, vScale(vNorm(d2), size));
  pushPolyline3D(s.items, s.ctx, s.camera, [a, b, c], color, { width: 1.5, zBias: -7 });
}

/** Segmento de medida tracejado com marcas nas pontas. */
function measure(s: Scene, a: Vec3, b: Vec3, color: string) {
  pushPolyline3D(s.items, s.ctx, s.camera, [a, b], color, { width: 1.5, dashed: true, zBias: -6 });
  pushDot(s.items, s.ctx, s.camera, a, color, 2.2);
  pushDot(s.items, s.ctx, s.camera, b, color, 2.2);
}

// ───────────────────────── Universo da geometria espacial ─────────────────────────

function paintUniverso(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  if (phase === 3) {
    // Plano horizontal com uma reta em pé no pé F. As duas retas do plano giram juntas, a 70° uma da outra:
    // não precisam ser perpendiculares entre si para que a reta seja perpendicular ao plano.
    const F: Vec3 = [0, FLOOR + 6, 0];
    const plane: Vec3[] = [[-104, F[1], -52], [104, F[1], -52], [104, F[1], 52], [-104, F[1], 52]];
    pushShadedFace(items, ctx, camera, plane, p.plate, { alpha: 0.16, strokeColor: hexRgba(p.plate, 0.6), strokeWidth: 1.2, zBias: 30 });
    const top: Vec3 = [0, F[1] + 92 + 10 * Math.sin(t * 0.9), 0];
    pushBar(items, ctx, camera, F, top, p.accent, 3.4);
    pushDot(items, ctx, camera, top, p.point, 4.2, true);
    const th = t * 0.45;
    for (const [ang, col] of [[th, p.sen], [th + rad(70), p.cos]] as const) {
      const d: Vec3 = [Math.cos(ang), 0, Math.sin(ang)];
      const a = vAdd(F, vScale(d, -70)), b = vAdd(F, vScale(d, 70));
      pushPolyline3D(items, ctx, camera, [a, b], col, { width: 2.4, zBias: -4 });
      rightMark3D(s, F, d, [0, 1, 0], 10, col);
    }
    pushDot(items, ctx, camera, F, p.point, 3.6);
    addLabel('P', up(top, 12), p.point);
    addLabel('pé (projeção de P)', [F[0] - 70, F[1] - 6, F[2] + 46], p.guide, 10.5);
    addLabel('90° com as duas', up(top, -40, 46), p.accent, 10.5);
    reserve([F, top]);
    return up(F, 40);
  }
  if (phase === 4 && alt) {
    // As mesmas duas direções num único plano: elas se cruzam.
    pushBoard(items, ctx, camera, -104, 104, -54, 64, p);
    const X: Vec3 = [16 + 20 * Math.sin(t * 0.5), 6, 0];
    const d1: Vec3 = vNorm([1, 0.18, 0]), d2: Vec3 = vNorm([0.32, 1, 0]);
    const grow = 0.55 + 0.45 * (0.5 - 0.5 * Math.cos(t * 1.1));
    pushPolyline3D(items, ctx, camera, [vAdd(X, vScale(d1, -110 * grow)), vAdd(X, vScale(d1, 80 * grow))], p.sen, { width: 2.6, zBias: -4 });
    pushPolyline3D(items, ctx, camera, [vAdd(X, vScale(d2, -54 * grow)), vAdd(X, vScale(d2, 52 * grow))], p.cos, { width: 2.6, zBias: -4 });
    pushDot(items, ctx, camera, X, p.point, 4.6, true);
    addLabel('se cruzam', up(X, -16, 36), p.point);
    addLabel('mesmo plano', [-70, 54, 0], p.guide, 10.5);
    reserve([vAdd(X, vScale(d2, 50)), vAdd(X, vScale(d2, -50))]);
    return up(X, 30, -40);
  }
  const A = 92;
  const C: Vec3 = [0, FLOOR + A / 2, 0];
  const cube = spin(boxMesh(C, [A, A, A]), C, 0.35 + t * 0.22);
  const v = cube.verts;
  pushSolid(items, ctx, camera, cube, p.solid, { alpha: phase === 4 ? 0.14 : 0.1, edge: hexRgba(p.axis, 0.75), hidden: 'dashed' });
  reserve(v);
  const loop = (t * 0.22) % 1;
  if (phase === 0) {
    // Aresta de baixo 0–1 e a de cima 7–6: mesma direção, faces diferentes, um plano comum (o diagonal).
    pushShadedFace(items, ctx, camera, [v[0], v[1], v[6], v[7]], p.accent, { alpha: 0.18, zBias: 1 });
    pushBar(items, ctx, camera, v[0], v[1], p.sen, 3.6);
    pushBar(items, ctx, camera, v[7], v[6], p.sen, 3.6);
    pushDot(items, ctx, camera, lerp3(v[0], v[1], loop), p.point, 3.4, true);
    pushDot(items, ctx, camera, lerp3(v[7], v[6], loop), p.point, 3.4, true);
    addLabel('paralelas', up(mid(v[7], v[6]), 14), p.sen);
    addLabel('plano comum', mid(mid(v[0], v[6]), mid(v[1], v[7])), p.accent, 10.5);
    return mid(v[0], v[1]);
  }
  if (phase === 1) {
    const pulse = 4.4 + 1.4 * Math.sin(t * 3);
    pushBar(items, ctx, camera, v[4], v[0], p.sen, 3.4);
    pushBar(items, ctx, camera, v[4], v[5], p.cos, 3.4);
    pushBar(items, ctx, camera, v[4], v[7], p.tan, 3.4);
    pushDot(items, ctx, camera, v[4], p.point, pulse, true);
    for (const [a, b] of [[0, 5], [5, 7], [7, 0]] as const) rightMark3D(s, v[4], vSub(v[a], v[4]), vSub(v[b], v[4]), 9, p.guide);
    addLabel('vértice comum', up(v[4], 16), p.point);
    return mid(v[4], v[0]);
  }
  if (phase === 2) {
    // Vertical 1–5 e a aresta 3–0, que não passa pelo pé 1: direções diferentes, nenhum ponto comum.
    pushBar(items, ctx, camera, v[1], v[5], p.sen, 3.6);
    pushBar(items, ctx, camera, v[3], v[0], p.cos, 3.6);
    pushDot(items, ctx, camera, lerp3(v[1], v[5], loop), p.sen, 3.2, true);
    pushDot(items, ctx, camera, lerp3(v[3], v[0], (loop + 0.5) % 1), p.cos, 3.2, true);
    measure(s, v[0], v[1], p.guide);
    addLabel('reversas', up(v[5], 14), p.sen);
    addLabel('nunca se tocam', up(mid(v[3], v[0]), -14), p.cos, 10.5);
    return mid(v[0], v[1]);
  }
  pushBar(items, ctx, camera, v[1], v[5], p.sen, 3.2);
  pushBar(items, ctx, camera, v[3], v[0], p.cos, 3.2);
  addLabel('tracejado = oculta', [-88, FLOOR + A + 16, 0], p.guide, 10.5);
  addLabel('reversas', up(v[5], 14), p.sen);
  return mid(v[0], v[1]);
}

// ───────────────────────── Paralelepípedo ─────────────────────────

function paintParalelepipedo(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  const k = 10; // 1 cm = 10 unidades: 3 × 4 × 12 vira 30 × 40 × 120.
  const [a, b, c] = [3 * k, 4 * k, 12 * k];
  if (phase === 4) {
    // (a + b + c)² montado no quadro: três quadrados na diagonal e seis retângulos.
    pushBoard(items, ctx, camera, -104, 104, -56, 66, p);
    const q = 5.4;
    const o: Vec3 = [-58, -50, 0];
    const P = (x: number, y: number, z = 0): Vec3 => [o[0] + x * q, o[1] + y * q, z];
    if (alt) {
      const side = Math.sqrt(135);
      pushPlate(items, ctx, camera, [P(0, 0, 3), P(side, 0, 3), P(side, side, 3), P(0, side, 3)], p.ok, { alpha: 0.36, depth: 4 });
      const nine = [P(0, 0, 9), P(9, 0, 9), P(9, 9, 9), P(0, 9, 9), P(0, 0, 9)];
      pushPolyline3D(items, ctx, camera, nine, p.alert, { width: 2.2, dashed: true, zBias: -8 });
      addLabel(`√135 ≈ ${br(side, 1)}`, P(side + 4.5, side - 1), p.ok, 12);
      addLabel('9² = 81 não fecha', P(side + 4.5, 4.5), p.alert, 11);
      reserve([P(0, 0), P(side, side)]);
      return P(side / 2, side / 2);
    }
    const cuts = [0, 3, 7, 19];
    let idx = 0;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const [x0, x1, y0, y1] = [cuts[i], cuts[i + 1], cuts[j], cuts[j + 1]];
      const square = i === j;
      const z = 3 + 3 * Math.max(0, Math.sin(t * 1.3 - idx * 0.7));
      idx++;
      pushPlate(items, ctx, camera, [P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], square ? p.plate : p.plate2, { alpha: square ? 0.46 : 0.3, depth: 3.5 });
    }
    addLabel('144', P(13, 13, 6), p.plate, 12);
    addLabel('quadrados: 169', P(28, 15), p.plate, 11);
    addLabel('retângulos: 192', P(28, 9), p.plate2, 11);
    addLabel('19² = 361', P(28, 3), p.accent, 12);
    reserve([P(0, 0), P(19, 19)]);
    return P(9.5, 5);
  }
  const C: Vec3 = [0, FLOOR + c / 2, 0];
  const ang = 0.4 + 0.28 * Math.sin(t * 0.32);
  const turn = (m: Mesh) => spin(m, C, ang);
  const box = turn(boxMesh(C, [a, c, b]));
  const v = box.verts;
  reserve(v);
  if (phase === 0) {
    const layers = s.still ? 12 : Math.min(12, 1 + Math.floor((t * 1.6) % 15));
    pushSolid(items, ctx, camera, box, p.solid, { alpha: 0.04, edge: hexRgba(p.axis, 0.4), hidden: 'none' });
    for (let i = 0; i < layers; i++) {
      const lc: Vec3 = [C[0], FLOOR + k * (i + 0.5), C[2]];
      pushSolid(items, ctx, camera, turn(boxMesh(lc, [a, k, b])), i === layers - 1 ? p.accent : p.plate, { alpha: i === layers - 1 ? 0.5 : 0.34, hidden: 'none', edge: hexRgba(p.axis, 0.5), edgeWidth: 1 });
    }
    const yTop = FLOOR + k * layers + 0.4;
    for (let gx = 1; gx < 3; gx++) pushPolyline3D(items, ctx, camera, [yawAbout([C[0] - a / 2 + gx * k, yTop, C[2] - b / 2], C, ang), yawAbout([C[0] - a / 2 + gx * k, yTop, C[2] + b / 2], C, ang)], p.axis, { width: 1, zBias: -6 });
    for (let gz = 1; gz < 4; gz++) pushPolyline3D(items, ctx, camera, [yawAbout([C[0] - a / 2, yTop, C[2] - b / 2 + gz * k], C, ang), yawAbout([C[0] + a / 2, yTop, C[2] - b / 2 + gz * k], C, ang)], p.axis, { width: 1, zBias: -6 });
    addLabel(`${layers} × 12 = ${layers * 12}`, [C[0] + 62, yTop, 0], p.accent, 12);
    addLabel('camada de 12', [C[0] - 64, yTop - 4, 0], p.guide, 10.5);
    return [C[0], FLOOR + 20, 0];
  }
  if (phase === 1) {
    const e = 14 + 10 * Math.sin(t * 1.2);
    const cols = [p.plate, p.plate, p.plate2, p.plate3, p.plate2, p.plate3];
    const centerC = C;
    box.faces.forEach((f, i) => {
      const pts = f.map(j => v[j]);
      const fc = pts.reduce<Vec3>((acc, q) => vAdd(acc, vScale(q, 1 / pts.length)), [0, 0, 0]);
      const n = vNorm(vSub(fc, centerC));
      pushShadedFace(items, ctx, camera, pts.map(q => vAdd(q, vScale(n, e))), cols[i], { alpha: 0.45, strokeColor: cols[i], strokeWidth: 1.4 });
    });
    addLabel('3 × 4 = 12 (×2)', up(C, c / 2 + e + 14), p.plate, 11);
    addLabel('3 × 12 = 36 (×2)', [C[0] - 74, C[1] + 10, 0], p.plate2, 11);
    addLabel('4 × 12 = 48 (×2)', [C[0] + 74, C[1] - 10, 0], p.plate3, 11);
    return [C[0], FLOOR + 14, 0];
  }
  pushSolid(items, ctx, camera, box, p.solid, { alpha: 0.1, edge: hexRgba(p.axis, 0.75), hidden: 'dashed' });
  if (phase === 2) {
    pushShadedFace(items, ctx, camera, [v[0], v[1], v[2]], p.sen, { alpha: 0.28, zBias: -1 });
    pushBar(items, ctx, camera, v[0], v[1], p.cos, 3);
    pushBar(items, ctx, camera, v[1], v[2], p.tan, 3);
    pushBar(items, ctx, camera, v[0], v[2], p.sen, 3.6);
    pushDot(items, ctx, camera, lerp3(v[0], v[2], (t * 0.3) % 1), p.point, 3.2, true);
    addLabel('3', up(mid(v[0], v[1]), -12), p.cos);
    addLabel('4', up(mid(v[1], v[2]), -12, 10), p.tan);
    addLabel('d = 5', up(mid(v[0], v[2]), 14), p.sen, 12.5);
    return up(C, 20);
  }
  if (phase === 3) {
    pushShadedFace(items, ctx, camera, [v[0], v[2], v[6]], p.accent, { alpha: 0.2, zBias: 1 });
    pushBar(items, ctx, camera, v[0], v[2], p.sen, 3.2);
    pushBar(items, ctx, camera, v[2], v[6], p.cos, 3.2);
    pushBar(items, ctx, camera, v[0], v[6], p.accent, 4);
    pushDot(items, ctx, camera, lerp3(v[0], v[6], (t * 0.25) % 1), p.point, 3.6, true);
    addLabel('d = 5', up(mid(v[0], v[2]), -12), p.sen);
    addLabel('12', up(mid(v[2], v[6]), 0, 14), p.cos);
    addLabel('D = 13', up(mid(v[0], v[6]), 8, -30), p.accent, 12.5);
    return up(C, -30);
  }
  return C;
}

// ───────────────────────── Prismas ─────────────────────────

function paintPrismas(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  if (phase === 0) {
    const h = sweep(t, 34, 98, 6);
    const C: Vec3 = [0, FLOOR, 0];
    const m = spin(prismMesh(regularPolygon(0, 0, 36, 6), FLOOR, h), C, t * 0.2);
    pushSolid(items, ctx, camera, m, p.plate, { alpha: 0.22, hidden: 'dashed', faceColors: [p.plate2, p.plate2] });
    addLabel('base', [0, FLOOR - 12, 40], p.plate2);
    addLabel('base deslocada', [0, FLOOR + h + 16, 0], p.plate2);
    reserve(m.verts);
    return [0, FLOOR + h / 2, 0];
  }
  if (phase === 1 || phase === 2) {
    // Triângulo de catetos 6 e 4 (área 12 cm²) a 9 unidades por cm, em dez fatias de 1 cm.
    const tri: [number, number][] = [[-30, -22], [24, -22], [-30, 14]];
    const sh = phase === 2 ? sweep(t, 0, 5, 7) : 0;
    const hi = Math.floor((t * 1.4) % 10);
    for (let i = 0; i < 10; i++) {
      const slice = prismMesh(tri.map(([x, z]) => [x + i * sh - 20, z] as [number, number]), FLOOR + i * 9, 8);
      pushSolid(items, ctx, camera, slice, i === hi ? p.accent : p.plate, { alpha: i === hi ? 0.6 : 0.3, hidden: 'none', edgeWidth: 1 });
    }
    const hiY = FLOOR + hi * 9 + 8;
    addLabel('fatia = 12 cm²', [-20 + hi * sh + 62, hiY, 0], p.accent, 11);
    const foot: Vec3 = [-50 - 6, FLOOR, -22];
    measure(s, foot, up(foot, 90), p.guide);
    addLabel('h = 10', up(foot, 45, -22), p.guide);
    addLabel('V = 120 cm³', [-20 + 9 * sh, FLOOR + 106, 0], p.ok, 12);
    reserve([[-50, FLOOR, -22], [24 + 9 * sh - 20, FLOOR + 90, 14]]);
    return [-20 + 5 * sh, FLOOR + 30, 0];
  }
  if (phase === 3) {
    // Planificação do prisma hexagonal de lado 4 e altura 15 (4,2 unidades por cm).
    pushBoard(items, ctx, camera, -108, 108, -62, 70, p);
    const q = 4.2, w = 4 * q, H = 15 * q, x0 = -3 * w, y0 = -30;
    for (let i = 0; i < 6; i++) {
      const z = 2 + 5 * Math.max(0, Math.sin(t * 1.6 - i * 0.55));
      const xa = x0 + i * w, xb = xa + w;
      pushPlate(items, ctx, camera, [[xa, y0, z], [xb, y0, z], [xb, y0 + H, z], [xa, y0 + H, z]], p.plate, { alpha: 0.36, depth: 3 });
    }
    const cx = x0 + 2.5 * w, ap = (w * Math.sqrt(3)) / 2;
    for (const cy of [y0 + H + ap, y0 - ap]) {
      const hex = regularPolygon(cx, cy, w, 6).map(([x, y]) => [x, y, 3] as Vec3);
      pushPlate(items, ctx, camera, hex, p.plate2, { alpha: 0.4, depth: 3 });
    }
    addLabel('24 × 15 = 360', [x0 + 6 * w + 34, y0 + H / 2, 0], p.plate, 11.5);
    addLabel('bases ≈ 83,1', [cx + 44, y0 - ap, 0], p.plate2, 11);
    addLabel('perímetro 24', [x0 + 1.5 * w, y0 - 10, 4], p.guide, 10.5);
    reserve([[x0, y0 - 2 * ap, 0], [x0 + 6 * w, y0 + H + 2 * ap, 0]]);
    return [x0 + w, y0 + H / 2, 0];
  }
  // Hexágono de lado 4 a 6 unidades por cm, altura 15.
  const q = 6, side = 4 * q, edge = 15 * q;
  const lean = alt ? edge * Math.sin(rad(30)) : 0;
  const H = alt ? obliqueHeight(edge, 30) : edge;
  const cx = alt ? -lean / 2 : 0;
  const C: Vec3 = [cx, FLOOR, 0];
  const base = regularPolygon(cx, 0, side, 6, t * 0.18);
  const m = prismMesh(base, FLOOR, H, [lean, 0]);
  pushSolid(items, ctx, camera, m, p.plate, { alpha: 0.18, hidden: 'dashed' });
  const hi = Math.floor((t * 1.2) % 6);
  base.forEach(([x, z], i) => {
    const [x2, z2] = base[(i + 1) % 6];
    pushShadedFace(items, ctx, camera, [[cx, FLOOR + 0.6, 0], [x, FLOOR + 0.6, z], [x2, FLOOR + 0.6, z2]], i === hi ? p.accent : i % 2 ? p.plate2 : p.plate3, { alpha: i === hi ? 0.7 : 0.4, zBias: -2 });
  });
  const topC: Vec3 = [cx + lean, FLOOR + H, 0];
  if (alt) {
    measure(s, topC, [topC[0], FLOOR, 0], p.alert);
    pushBar(items, ctx, camera, [base[0][0], FLOOR, base[0][1]], [base[0][0] + lean, FLOOR + H, base[0][1]], p.cos, 3);
    addLabel('aresta 15', [base[0][0] + lean / 2 + 28, FLOOR + H / 2, base[0][1]], p.cos, 11);
    addLabel(`h ≈ ${br(obliqueHeight(15, 30), 0)}`, [topC[0] - 30, FLOOR + H / 2, 0], p.alert, 12);
    addLabel('V ≈ 540', up(topC, 16), p.ok, 12);
  } else {
    measure(s, [cx + side + 12, FLOOR, 0], [cx + side + 12, FLOOR + H, 0], p.guide);
    addLabel('h = 15', [cx + side + 34, FLOOR + H / 2, 0], p.guide);
    addLabel('Ab = 24√3', [cx, FLOOR - 14, side], p.plate3, 11);
    addLabel('V ≈ 623,5', up(topC, 16), p.ok, 12);
  }
  reserve(m.verts);
  return [C[0] + lean / 2, FLOOR + H / 2, 0];
}

// ───────────────────────── Pirâmides ─────────────────────────

const squareBase = (half: number): [number, number][] => [[-half, -half], [half, -half], [half, half], [-half, half]];

function paintPiramides(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  if (phase === 0) {
    // As três pirâmides de ápice no vértice 4 do cubo, com as três faces que não o tocam como bases.
    const A = 84;
    const C: Vec3 = [0, FLOOR + A / 2, 0];
    const v = spin(boxMesh(C, [A, A, A]), C, 0.5 + 0.25 * Math.sin(t * 0.3)).verts;
    const apex = v[4];
    const bases = [[v[0], v[1], v[2], v[3]], [v[1], v[2], v[6], v[5]], [v[2], v[3], v[7], v[6]]];
    const e = 16 * (0.5 - 0.5 * Math.cos(t * 0.8));
    const cols = [p.plate, p.plate2, p.plate3];
    bases.forEach((bq, i) => {
      const bc = bq.reduce<Vec3>((acc, q) => vAdd(acc, vScale(q, 0.25)), [0, 0, 0]);
      const d = vScale(vNorm(vSub(bc, C)), e);
      const m = coneOver(bq.map(q => vAdd(q, d)), vAdd(apex, d));
      pushSolid(items, ctx, camera, m, cols[i], { alpha: 0.34, hidden: 'none', edgeWidth: 1.3 });
    });
    pushDot(items, ctx, camera, apex, p.point, 4, true);
    addLabel('ápice comum', up(apex, 16), p.point);
    addLabel('três iguais: ⅓ cada', [0, FLOOR - 12, 50], p.guide, 10.5);
    reserve(v);
    return C;
  }
  if (phase === 3) {
    // Faces laterais abrindo em torno das arestas da base (10 unidades por cm).
    const half = 39, g = 65, h = 52;
    const alpha0 = Math.atan2(h, half);
    const phi = sweep(t, alpha0, Math.PI, 6);
    const y = FLOOR + 2;
    pushShadedFace(items, ctx, camera, [[-half, y, -half], [half, y, -half], [half, y, half], [-half, y, half]], p.plate2, { alpha: 0.5, strokeColor: p.plate2, strokeWidth: 1.4 });
    const dirs: [Vec3, Vec3, Vec3][] = [
      [[0, y, half], [1, 0, 0], [0, 0, 1]], [[half, y, 0], [0, 0, 1], [1, 0, 0]],
      [[0, y, -half], [1, 0, 0], [0, 0, -1]], [[-half, y, 0], [0, 0, 1], [-1, 0, 0]],
    ];
    dirs.forEach(([M, along, out], i) => {
      const apex = vAdd(M, vAdd(vScale(out, -g * Math.cos(phi)), [0, g * Math.sin(phi), 0]));
      pushShadedFace(items, ctx, camera, [vAdd(M, vScale(along, -half)), vAdd(M, vScale(along, half)), apex], i === 0 ? p.accent : p.plate, { alpha: 0.42, strokeColor: i === 0 ? p.accent : p.plate, strokeWidth: 1.4 });
    });
    addLabel('6 × 5 ÷ 2 = 15', [0, y + 8, half + 40], p.accent, 11);
    addLabel('lateral: 60', [-86, y + 40, 0], p.plate, 11.5);
    addLabel('base: 36', [0, y - 12, 0], p.plate2, 11);
    reserve([[-100, y, -100], [100, y + 60, 100]]);
    return [half + 30, y + 20, 0];
  }
  // Base 6, altura 4, a 14 unidades por cm.
  const k = 14, half = 3 * k, h = 4 * k;
  const ang = phase === 4 ? 0.5 : t * 0.25;
  const C: Vec3 = [0, FLOOR, 0];
  const apex: Vec3 = [0, FLOOR + h, 0];
  const base = squareBase(half);
  if (phase === 1) {
    const prism = spin(prismMesh(base, FLOOR, h), C, ang);
    pushSolid(items, ctx, camera, prism, p.solid, { alpha: 0.06, hidden: 'dashed', edge: hexRgba(p.axis, 0.6) });
    const pyr = spin(coneOver(base.map(([x, z]) => [x, FLOOR, z] as Vec3), apex), C, ang);
    pushSolid(items, ctx, camera, pyr, p.plate, { alpha: 0.42, hidden: 'dashed' });
    measure(s, apex, [0, FLOOR, 0], p.guide);
    addLabel('pirâmide: 48', up(apex, 16), p.plate, 12);
    addLabel('prisma: 144', [half + 46, FLOOR + h, 0], p.guide, 11);
    addLabel('h = 4', [-14, FLOOR + h / 2, 0], p.guide, 10.5);
    reserve(prism.verts);
    return [0, FLOOR + 10, half];
  }
  if (phase === 2) {
    const pyr = spin(coneOver(base.map(([x, z]) => [x, FLOOR, z] as Vec3), apex), C, ang);
    pushSolid(items, ctx, camera, pyr, p.plate, { alpha: 0.14, hidden: 'dashed' });
    const O: Vec3 = [0, FLOOR, 0];
    const M = yawAbout([0, FLOOR, half], C, ang);
    pushShadedFace(items, ctx, camera, [O, M, apex], p.accent, { alpha: 0.22 });
    pushBar(items, ctx, camera, O, apex, p.cos, 3.2);
    pushBar(items, ctx, camera, O, M, p.tan, 3.2);
    pushBar(items, ctx, camera, M, apex, p.sen, 3.6);
    rightMark3D(s, O, vSub(M, O), [0, 1, 0], 8, p.guide);
    pushDot(items, ctx, camera, lerp3(apex, M, (t * 0.35) % 1), p.point, 3.2, true);
    addLabel('h = 4', up(mid(O, apex), 0, -18), p.cos);
    addLabel('m = 3', up(mid(O, M), -12), p.tan);
    addLabel('g = 5', up(mid(M, apex), 8, 22), p.sen, 12.5);
    reserve(pyr.verts);
    return [0, FLOOR + 6, -half];
  }
  // Tronco: corte a 1/2 (ou a 1/4 do topo) e a pirâmide de cima levantada.
  const r = alt ? 1 / 4 : 1 / 2;
  const cutY = FLOOR + h * (1 - r);
  const lift = 12 + 8 * Math.sin(t * 1.1);
  const bottom = base.map(([x, z]) => yawAbout([x, FLOOR, z], C, ang));
  const mid4 = base.map(([x, z]) => yawAbout([x * r, cutY, z * r], C, ang));
  pushSolid(items, ctx, camera, loftMesh(bottom, mid4), p.plate, { alpha: 0.34, hidden: 'dashed' });
  const small = coneOver(mid4.map(q => up(q, lift)), up(apex, lift));
  pushSolid(items, ctx, camera, small, p.accent, { alpha: 0.5, hidden: 'dashed' });
  const pl = half + 22;
  pushShadedFace(items, ctx, camera, ([[-pl, cutY, -pl], [pl, cutY, -pl], [pl, cutY, pl], [-pl, cutY, pl]] as Vec3[]).map(q => yawAbout(q, C, ang)), p.guide, { alpha: 0.08, strokeColor: hexRgba(p.guide, 0.4), strokeWidth: 1 });
  addLabel(alt ? 'pirâmide: 0,75' : 'pirâmide: 6', up(apex, lift + 14), p.accent, 11.5);
  addLabel(alt ? 'tronco: 47,25' : 'tronco: 42', [half + 52, FLOOR + 14, 0], p.plate, 12);
  addLabel(alt ? 'k = 1/4' : 'k = 1/2', [-half - 46, cutY, 0], p.guide, 11);
  reserve([...bottom, up(apex, lift)]);
  return [0, FLOOR + 12, half];
}

// ───────────────────────── Corpos redondos ─────────────────────────

/** Superfície varrida por um segmento que gira em torno do eixo y, de 0 até θ. */
function sweptStrip(s: Scene, r0: number, y0: number, r1: number, y1: number, theta: number, color: string, alpha: number) {
  const n = Math.max(1, Math.ceil((theta / (Math.PI * 2)) * 36));
  for (let i = 0; i < n; i++) {
    const a = (theta * i) / n, b = (theta * (i + 1)) / n;
    const pts: Vec3[] = [
      [Math.cos(a) * r0, y0, Math.sin(a) * r0], [Math.cos(b) * r0, y0, Math.sin(b) * r0],
      [Math.cos(b) * r1, y1, Math.sin(b) * r1], [Math.cos(a) * r1, y1, Math.sin(a) * r1],
    ];
    pushShadedFace(s.items, s.ctx, s.camera, r1 === 0 ? [pts[0], pts[1], pts[2]] : pts, color, { alpha, zBias: 3 });
  }
}

function paintRevolucao(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  if (phase === 0 || phase === 3) {
    // Retângulo (ou triângulo) girando em torno do eixo; o rastro é a superfície gerada até agora.
    const R = 30, H = 72;
    const theta = s.still ? Math.PI * 2 : ((t * 0.9) % (Math.PI * 2)) + 0.05;
    const cone = phase === 3;
    pushPolyline3D(items, ctx, camera, [[0, FLOOR - 8, 0], [0, FLOOR + H + 16, 0]], p.guide, { width: 1.6, dashed: true, zBias: -6 });
    if (cone) pushSolid(items, ctx, camera, frustumMesh([0, FLOOR, 0], R, R, H), p.solid, { alpha: 0.03, hidden: 'none', edge: hexRgba(p.axis, 0.35) });
    sweptStrip(s, R, FLOOR, cone ? 0 : R, FLOOR + H, theta, p.plate, 0.22);
    // Base (e topo) varridos como leque.
    const fan = (y: number) => {
      const n = Math.max(2, Math.ceil((theta / (Math.PI * 2)) * 36));
      const pts: Vec3[] = [[0, y, 0]];
      for (let i = 0; i <= n; i++) pts.push([Math.cos((theta * i) / n) * R, y, Math.sin((theta * i) / n) * R]);
      pushShadedFace(items, ctx, camera, pts, p.plate, { alpha: 0.14, zBias: 4 });
    };
    fan(FLOOR);
    if (!cone) fan(FLOOR + H);
    const e: Vec3 = [Math.cos(theta) * R, 0, Math.sin(theta) * R];
    const fig: Vec3[] = cone
      ? [[0, FLOOR, 0], [e[0], FLOOR, e[2]], [0, FLOOR + H, 0]]
      : [[0, FLOOR, 0], [e[0], FLOOR, e[2]], [e[0], FLOOR + H, e[2]], [0, FLOOR + H, 0]];
    pushShadedFace(items, ctx, camera, fig, p.plate2, { alpha: 0.6, strokeColor: p.plate2, strokeWidth: 2 });
    addLabel(`${Math.round(theta / DEG)}°`, [0, FLOOR + H + 26, 0], p.accent, 12);
    addLabel(cone ? 'triângulo girando' : 'retângulo girando', [R + 44, FLOOR + H / 2, 0], p.plate2, 11);
    addLabel(cone ? 'V = 100π' : 'eixo', cone ? [-R - 40, FLOOR + 24, 0] : [-14, FLOOR + H + 8, 0], cone ? p.ok : p.guide, cone ? 12 : 10.5);
    reserve([[-R, FLOOR, -R], [R, FLOOR + H, R]]);
    return [0, FLOOR + 14, R];
  }
  if (phase === 1) {
    const R = 30, H = 72;
    pushSolid(items, ctx, camera, frustumMesh([0, FLOOR, 0], R, R, H), p.plate, { alpha: 0.2, hidden: 'dashed' });
    const y = FLOOR + H * ((t * 0.22) % 1);
    pushSolid(items, ctx, camera, frustumMesh([0, y, 0], R, R, 1.5), p.accent, { alpha: 0.5, hidden: 'none' });
    pushBar(items, ctx, camera, [0, FLOOR + 0.5, 0], [R, FLOOR + 0.5, 0], p.plate2, 3);
    measure(s, [R + 14, FLOOR, 0], [R + 14, FLOOR + H, 0], p.guide);
    addLabel('r = 5', [R / 2, FLOOR - 12, 0], p.plate2);
    addLabel('h = 12', [R + 38, FLOOR + H / 2, 0], p.guide);
    addLabel('V = 300π', [0, FLOOR + H + 18, 0], p.ok, 12.5);
    reserve([[-R, FLOOR, -R], [R, FLOOR + H, R]]);
    return [-R - 8, FLOOR + H / 2, 0];
  }
  if (phase === 2) {
    // A lateral desenrola pela frente: o que já saiu fica plano, o resto continua enrolado.
    const R = 22.5, H = 54, L = 2 * Math.PI * R, cx = -64;
    const k = sweep(t, 0.02, 1, 7);
    const pointAt = (sArc: number, y: number): Vec3 => {
      if (sArc < k * L) return [cx + (k * L - sArc), y, R];
      const phi = (sArc - k * L) / R;
      return [cx - R * Math.sin(phi), y, R * Math.cos(phi)];
    };
    const n = 44;
    for (let i = 0; i < n; i++) {
      const s0 = (L * i) / n, s1 = (L * (i + 1)) / n;
      pushShadedFace(items, ctx, camera, [pointAt(s0, FLOOR), pointAt(s1, FLOOR), pointAt(s1, FLOOR + H), pointAt(s0, FLOOR + H)], p.plate, { alpha: 0.36, zBias: 2 });
    }
    const flatTop = [pointAt(0, FLOOR + H), pointAt(k * L, FLOOR + H)];
    pushPolyline3D(items, ctx, camera, [pointAt(0, FLOOR), pointAt(k * L, FLOOR)], p.sen, { width: 2.6, zBias: -5 });
    pushPolyline3D(items, ctx, camera, flatTop, hexRgba(p.plate, 0.8), { width: 1.4, zBias: -5 });
    for (const y of [FLOOR, FLOOR + H]) {
      const ring: Vec3[] = Array.from({ length: 33 }, (_, i) => [cx + Math.cos((i / 32) * Math.PI * 2) * R, y, Math.sin((i / 32) * Math.PI * 2) * R]);
      pushPolyline3D(items, ctx, camera, ring, p.plate2, { width: 1.5, dashed: true, zBias: -4 });
    }
    addLabel('2πr = 10π', [cx + L / 2, FLOOR - 12, R], p.sen, 11.5);
    addLabel('lateral 120π', [cx + L / 2 + 10, FLOOR + H + 14, R], p.plate, 11.5);
    addLabel('total 170π', [cx, FLOOR + H + 30, 0], p.ok, 12);
    reserve([[cx - R, FLOOR, -R], [cx + L, FLOOR + H, R]]);
    return [cx, FLOOR + H / 2, 0];
  }
  // Arquimedes: cilindro de raio 6 e altura 12 com a esfera (ou o cone) dentro, a 6 unidades por cm.
  const R = 36, H = 72;
  const cy = FLOOR + R;
  pushSolid(items, ctx, camera, frustumMesh([0, FLOOR, 0], R, R, H), p.solid, { alpha: 0.1, hidden: 'dashed', edge: hexRgba(p.axis, 0.6) });
  if (alt) pushSolid(items, ctx, camera, frustumMesh([0, FLOOR, 0], R, 0, H), p.plate3, { alpha: 0.42, hidden: 'dashed' });
  else pushSphere3D(items, ctx, camera, [0, cy, 0], R, p.plate2, { alpha: 0.62, zBias: 6 });
  // Corte horizontal que sobe e desce, mostrando a seção de cada sólido.
  const y = FLOOR + H * (0.5 + 0.45 * Math.sin(t * 0.8));
  const rs = alt ? R * (1 - (y - FLOOR) / H) : Math.sqrt(Math.max(0, R * R - (y - cy) ** 2));
  const ringAt = (r: number): Vec3[] => Array.from({ length: 33 }, (_, i) => [Math.cos((i / 32) * Math.PI * 2) * r, y, Math.sin((i / 32) * Math.PI * 2) * r]);
  pushPolyline3D(items, ctx, camera, ringAt(R), hexRgba(p.guide, 0.6), { width: 1.2, zBias: -9 });
  pushPolyline3D(items, ctx, camera, ringAt(rs), p.accent, { width: 2.2, zBias: -10 });
  addLabel('cilindro 432π', [R + 52, FLOOR + H - 6, 0], p.guide, 11);
  addLabel(alt ? 'cone 144π' : 'esfera 288π', [R + 50, FLOOR + 20, 0], alt ? p.plate3 : p.plate2, 11.5);
  addLabel(alt ? '3 : 2 : 1' : '3 : 2', [0, FLOOR + H + 18, 0], p.ok, 13);
  reserve([[-R, FLOOR, -R], [R, FLOOR + H, R]]);
  return [-R - 10, FLOOR + 10, 0];
}

// ───────────────────────── Razões entre volumes ─────────────────────────

function paintRazoes(s: Scene): Vec3 {
  const { items, ctx, camera, p, addLabel, reserve, t, phase, alt } = s;
  if (phase === 0) {
    const q = 15;
    const all: { c: Vec3; big: boolean }[] = [];
    for (const [n, ox, big] of [[2, -72, false], [3, 26, true]] as const) {
      for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
        all.push({ c: [ox + (x + 0.5) * q, FLOOR + (y + 0.5) * q, (z - n / 2 + 0.5) * q], big });
      }
    }
    const shown = s.still ? all.length : Math.min(all.length, 1 + Math.floor((t * 5) % (all.length + 10)));
    all.slice(0, shown).forEach(({ c, big }) => {
      pushSolid(items, ctx, camera, boxMesh(c, [q - 1.2, q - 1.2, q - 1.2]), big ? p.plate2 : p.plate, { alpha: 0.5, hidden: 'none', edgeWidth: 1 });
    });
    const smallN = Math.min(8, shown), bigN = Math.max(0, shown - 8);
    addLabel(`aresta 2: ${smallN}`, [-57, FLOOR + 2 * q + 16, 0], p.plate, 11.5);
    addLabel(`aresta 3: ${bigN}`, [48, FLOOR + 3 * q + 16, 0], p.plate2, 11.5);
    addLabel('k = 3/2 → k³ = 27/8', [-6, FLOOR + 76, 0], p.accent, 11);
    reserve([[-72, FLOOR, -24], [71, FLOOR + 45, 24]]);
    return [-8, FLOOR + 18, 0];
  }
  if (phase === 1) {
    const k = sweep(t, 1, 1.5, 6);
    const base = 40;
    const corner: Vec3 = [-46, FLOOR, -20];
    const cube = (sz: number) => boxMesh([corner[0] + sz / 2, FLOOR + sz / 2, corner[2] + sz / 2], [sz, sz, sz]);
    pushSolid(items, ctx, camera, cube(base), p.guide, { alpha: 0.02, hidden: 'dashed', edge: hexRgba(p.guide, 0.6) });
    const m = cube(base * k);
    pushSolid(items, ctx, camera, m, p.plate, { alpha: 0.22, hidden: 'dashed', faceColors: [undefined, undefined, undefined, undefined, p.plate2] });
    const v = m.verts;
    pushBar(items, ctx, camera, v[3], v[2], p.sen, 3.4);
    addLabel(`aresta ×${br(k)}`, up(mid(v[3], v[2]), -14), p.sen, 11.5);
    addLabel(`face ×${br(k * k)}`, [corner[0] + base * k + 54, FLOOR + base * k * 0.5, 0], p.plate2, 11.5);
    addLabel(`volume ×${br(k ** 3)}`, [corner[0] + base * k * 0.5, FLOOR + base * k + 18, 0], p.ok, 12.5);
    reserve(m.verts);
    return [corner[0] + 10, FLOOR + 30, 0];
  }
  // Cone de altura 12 e volume 300 (raio ≈ 4,89), a 6 unidades por cm, vértice em cima.
  const S = 6, H = 12 * S, R = Math.sqrt(75 / Math.PI) * S;
  const apex: Vec3 = [0, FLOOR + H, 0];
  const kTop = 2 / 3;
  const cutY = FLOOR + H * (1 - kTop);
  const rCut = R * kTop;
  const right = R + 18;
  if (phase === 4) {
    pushSolid(items, ctx, camera, frustumMesh([0, FLOOR, 0], R, 0, H), p.plate, { alpha: 0.24, hidden: 'dashed' });
    const ring: Vec3[] = Array.from({ length: 33 }, (_, i) => [Math.cos((i / 32) * Math.PI * 2) * rCut, cutY, Math.sin((i / 32) * Math.PI * 2) * rCut]);
    pushPolyline3D(items, ctx, camera, ring, p.accent, { width: 2, zBias: -8 });
    if (alt) {
      pushBar(items, ctx, camera, [right, FLOOR, 0], [right, cutY, 0], p.alert, 3.4);
      addLabel('4 de 12', [right + 26, (FLOOR + cutY) / 2, 0], p.alert, 11.5);
      addLabel('k = 1/3: errado', [0, FLOOR + H + 18, 0], p.alert, 12);
    } else {
      pushBar(items, ctx, camera, [right, cutY, 0], [right, FLOOR + H, 0], p.sen, 3.4);
      pushBar(items, ctx, camera, [right + 12, FLOOR, 0], [right + 12, FLOOR + H, 0], p.cos, 3.4);
      addLabel('8', [right - 10, (cutY + FLOOR + H) / 2, 0], p.sen, 12);
      addLabel('12', [right + 30, FLOOR + H / 2, 0], p.cos, 12);
      addLabel('k = 8/12 = 2/3', [0, FLOOR + H + 18, 0], p.ok, 12);
    }
    pushDot(items, ctx, camera, alongPath([apex, [rCut, cutY, 0]], (t * 0.3) % 1), p.point, 3, true);
    reserve([[-R, FLOOR, -R], [right + 12, FLOOR + H, R]]);
    return [-R - 6, FLOOR + 10, 0];
  }
  const lift = phase === 3 ? 26 + 6 * Math.sin(t * 0.9) : 10 + 6 * Math.sin(t * 1.1);
  const frustum = frustumMesh([0, FLOOR, 0], R, rCut, cutY - FLOOR);
  const small = frustumMesh([0, cutY + lift, 0], rCut, 0, FLOOR + H - cutY);
  pushSolid(items, ctx, camera, frustum, p.plate, { alpha: phase === 3 ? 0.5 : 0.14, hidden: 'dashed' });
  pushSolid(items, ctx, camera, small, p.accent, { alpha: phase === 3 ? 0.08 : 0.5, hidden: phase === 3 ? 'none' : 'dashed' });
  if (phase === 2) {
    measure(s, [right, cutY + lift, 0], [right, FLOOR + H + lift, 0], p.guide);
    addLabel('8 do vértice', [right + 34, cutY + lift + 24, 0], p.guide, 10.5);
    addLabel('≈ 88,9', up(apex, lift + 16), p.accent, 12.5);
    addLabel('300 · (2/3)³', [-R - 44, cutY + lift + 12, 0], p.accent, 11);
  } else {
    addLabel('300 − 88,9', up(apex, lift + 16), p.guide, 11);
    addLabel('≈ 211,1', [right + 26, FLOOR + 14, 0], p.plate, 12.5);
  }
  reserve([[-R, FLOOR, -R], [R, FLOOR + H + lift, R]]);
  return [-R - 6, FLOOR + 10, 0];
}

const PAINTERS: Record<MathSpaceKey, (s: Scene) => Vec3> = {
  universo: paintUniverso,
  paralelepipedo: paintParalelepipedo,
  prismas: paintPrismas,
  piramides: paintPiramides,
  revolucao: paintRevolucao,
  razoesVolumes: paintRazoes,
};

export function makeMathSpacePainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathSpaceKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, tema, elapsed, still } = frame;
    const p = MATH_PALETA[tema];
    paintBackdrop(frame, particles);
    const { camera, items, addLabel, reserve, finish } = beginQ5Scene(frame, stage);
    // A caixa de sondas do kit Q5 foi medida para cenas que ocupam ±110 em x; um sólido de geometria
    // espacial tem cerca de 100 de largura e, com a câmera inclinada para mostrar o topo, ficava com um
    // terço do palco. A ampliação é só da câmera: medidas e proporções do mundo não mudam.
    camera.scale *= 1.4;
    paintFloorGrid(ctx, camera, { xMin: -124, xMax: 124, zMin: -58, zMax: 58, y: -64, stepX: 26, stepZ: 26 }, p.floor);
    const t = still ? 1.45 : elapsed;
    const u = still ? 1 : resetCycle(elapsed, false).u;
    const alt = phase === 4 && scenario === 'alternate';
    const anchor = PAINTERS[kind]({ items, ctx, camera, p, addLabel, reserve, t, u, phase, alt, still });
    finish(anchor, hotspot);
  };
}
