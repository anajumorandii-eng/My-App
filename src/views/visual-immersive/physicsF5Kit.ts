import type { TemaDaCena } from './immersiveStage';
import {
  hexRgba, pushPolyline3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type Vec3,
} from './physics3d';

/**
 * Peças comuns às 14 cenas do Bloco F5 (eletromagnetismo e óptica). A câmera,
 * a ordenação e o escritor de legendas vêm de `chemistryQ5Kit` (`beginQ5Scene`),
 * que nada tem de químico: é a mesma caixa de mundo e o mesmo desvio de
 * legendas. Aqui ficam a paleta e o que só a física desenha: polos, linhas de
 * campo, raios de luz, lentes e espelhos.
 */

export interface F5Paleta {
  north: string; south: string; field: string; current: string; force: string; velocity: string;
  wire: string; iron: string; coil: string; bench: string; benchSide: string; metal: string;
  proton: string; electron: string; ray: string; ray2: string; ray3: string; glass: string;
  water: string; mirror: string; object: string; image: string; screen: string; shadow: string;
  earth: string; sun: string; moon: string; eye: string; retina: string; accent: string;
  alert: string; guide: string; grid: string; red: string; blue: string; white: string;
}

/** HEX puro: `pushShadedFace` sombreia a partir da base, e `rgb(...)` sairia preto. */
export const F5_PALETA: Record<TemaDaCena, F5Paleta> = {
  noite: {
    north: '#ff6464', south: '#5aa6ff', field: '#7ce2ae', current: '#f7ca63', force: '#ff7aa8', velocity: '#6ec4ff',
    wire: '#d67342', iron: '#7d8ea3', coil: '#e0904f', bench: '#2b3d57', benchSide: '#1b293d', metal: '#90a6c2',
    proton: '#ff6e5a', electron: '#6ec4ff', ray: '#ffd34d', ray2: '#ff9e4d', ray3: '#9be36a', glass: '#bfe3ff',
    water: '#3d94e3', mirror: '#d6e6f5', object: '#ff8a65', image: '#7ce2ae', screen: '#c7d3e3', shadow: '#0c1420',
    earth: '#3d94e3', sun: '#ffc94d', moon: '#c7d3e3', eye: '#e8eef2', retina: '#ff8a8a', accent: '#f7ca63',
    alert: '#ff6464', guide: '#cbd9f0', grid: '#93b9ff22', red: '#ff5a4d', blue: '#4d8cff', white: '#f4f7fb',
  },
  caderno: {
    north: '#c92626', south: '#1e66b8', field: '#1d7d52', current: '#b86c08', force: '#b0246a', velocity: '#1f78c8',
    wire: '#b85322', iron: '#5d6b7c', coil: '#a5541c', bench: '#8a9aad', benchSide: '#68798c', metal: '#647488',
    proton: '#c2491d', electron: '#1f78c8', ray: '#c98a00', ray2: '#cc5a14', ray3: '#3f8a2c', glass: '#3f7fb0',
    water: '#3483cc', mirror: '#556a80', object: '#c2491d', image: '#1d7d52', screen: '#a9b4c0', shadow: '#2c333c',
    earth: '#2c74c0', sun: '#d99a00', moon: '#8e9bab', eye: '#b9b1a4', retina: '#c24a4a', accent: '#b86c08',
    alert: '#c92626', guide: '#3a3026', grid: '#2a55a51c', red: '#c92626', blue: '#1e5fc0', white: '#f2ede3',
  },
};

type Items = RenderItem3D[];

/** Raio de luz: linha com brilho, opcionalmente tracejada (prolongamento virtual). */
export function pushRay(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, points: readonly Vec3[], color: string, options?: { dashed?: boolean; width?: number; alpha?: number }) {
  const width = options?.width ?? 2.2;
  if (!options?.dashed) pushPolyline3D(items, ctx, camera, points, hexRgba(color, 0.22), { width: width * 3, zBias: -2 });
  pushPolyline3D(items, ctx, camera, points, color, { width, dashed: options?.dashed, alpha: options?.alpha, zBias: -3 });
}

/** Pulso de luz correndo pelo raio, para a cena nunca parar. */
export function pushPhoton(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, pos: Vec3, color: string) {
  pushSphere3D(items, ctx, camera, pos, 2.6, color, { glowColor: color, glowRadiusScale: 2.6, zBias: -8 });
}

/** Seta vertical que faz o papel de objeto ou de imagem num banco óptico (y = 0 é o eixo). */
export function pushUprightArrow(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, x: number, h: number, color: string, options?: { dashed?: boolean; z?: number }) {
  const z = options?.z ?? 0;
  const tip: Vec3 = [x, h, z];
  pushVectorArrow3D(items, ctx, camera, [x, 0, z], tip, color, { width: 3.4, dashed: options?.dashed, alpha: options?.dashed ? 0.8 : 1 });
}

/**
 * Lente delgada vista no banco: disco translúcido de vidro e o símbolo de
 * pontas (para fora na convergente, para dentro na divergente).
 */
export function pushThinLens(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, x: number, half: number, converging: boolean, p: F5Paleta) {
  const segs = 22;
  const bulge = converging ? 7 : -5;
  const rim = converging ? 1.2 : 6;
  const front: Vec3[] = [], back: Vec3[] = [];
  for (let i = 0; i <= segs; i++) {
    const a = -Math.PI / 2 + (i / segs) * Math.PI;
    const y = Math.sin(a) * half;
    const t = rim + bulge * Math.cos(a);
    front.push([x - t, y, 0]);
    back.push([x + t, y, 0]);
  }
  const outline = [...front, ...back.reverse()];
  pushShadedFace(items, ctx, camera, outline, p.glass, { alpha: 0.24, strokeColor: hexRgba(p.glass, 0.9), strokeWidth: 1.6, zBias: 2 });
  const tipDir = converging ? 1 : -1;
  for (const s of [1, -1]) {
    const y = s * half;
    pushPolyline3D(items, ctx, camera, [[x - 7, y - s * 8 * tipDir, 0], [x, y, 0], [x + 7, y - s * 8 * tipDir, 0]], p.glass, { width: 2, zBias: 1 });
  }
}

/** Trilho do banco óptico, com o eixo principal marcado. */
export function pushOpticalBench(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, xMin: number, xMax: number, yFloor: number, p: F5Paleta) {
  const w = xMax - xMin;
  const corners = (y: number, d: number): Vec3[] => [[xMin, y, -d], [xMax, y, -d], [xMax, y, d], [xMin, y, d]];
  pushShadedFace(items, ctx, camera, corners(yFloor + 6, 16), p.bench, { alpha: 1, zBias: 30 });
  pushShadedFace(items, ctx, camera, [[xMin, yFloor, 16], [xMax, yFloor, 16], [xMax, yFloor + 6, 16], [xMin, yFloor + 6, 16]], p.benchSide, { alpha: 1, zBias: 28 });
  pushPolyline3D(items, ctx, camera, [[xMin + 4, 0, 0], [xMin + w - 4, 0, 0]], hexRgba(p.guide, 0.5), { width: 1.1, dashed: true, zBias: 4 });
}

/** Marca de ponto notável no eixo (F, F', C, V). */
export function pushAxisMark(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, x: number, color: string) {
  pushSphere3D(items, ctx, camera, [x, 0, 0], 2.8, color, { zBias: -6 });
}

/** Linhas de campo de dipolo: r = k · sen²θ, giradas em torno do eixo x. */
export function dipoleLine(center: Vec3, k: number, phi: number, axisSign = 1, steps = 40): Vec3[] {
  const out: Vec3[] = [];
  const th0 = Math.asin(Math.min(1, Math.sqrt(Math.min(1, 24 / k))));
  for (let i = 0; i <= steps; i++) {
    const th = th0 + (i / steps) * (Math.PI - 2 * th0);
    const r = k * Math.sin(th) ** 2;
    const ax = axisSign * r * Math.cos(th);
    const rad = r * Math.sin(th);
    out.push([center[0] + ax, center[1] + rad * Math.cos(phi), center[2] + rad * Math.sin(phi)]);
  }
  return out;
}

/** Campo de dipolo (direção apenas) num ponto, com o momento ao longo de +x. */
export function dipoleFieldDir(center: Vec3, at: Vec3, axisSign = 1): Vec3 {
  const r: Vec3 = [at[0] - center[0], at[1] - center[1], at[2] - center[2]];
  const d = Math.hypot(r[0], r[1], r[2]) || 1;
  const n: Vec3 = [r[0] / d, r[1] / d, r[2] / d];
  const mDotN = axisSign * n[0];
  const b: Vec3 = [3 * mDotN * n[0] - axisSign, 3 * mDotN * n[1], 3 * mDotN * n[2]];
  const len = Math.hypot(b[0], b[1], b[2]) || 1;
  return [b[0] / len, b[1] / len, b[2] / len];
}

export function circlePoints(center: Vec3, radius: number, plane: 'xz' | 'yz' | 'xy', steps = 36, from = 0, to = Math.PI * 2): Vec3[] {
  const out: Vec3[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = from + (i / steps) * (to - from);
    const c = Math.cos(a) * radius, s = Math.sin(a) * radius;
    if (plane === 'xz') out.push([center[0] + c, center[1], center[2] + s]);
    else if (plane === 'yz') out.push([center[0], center[1] + c, center[2] + s]);
    else out.push([center[0] + c, center[1] + s, center[2]]);
  }
  return out;
}

const barLineCache = new Map<string, Vec3[]>();

/**
 * Linha de campo de um ímã em barra: integra o campo de dois polos pontuais
 * (norte em `northX`, sul em `southX`, sobre o eixo x). A linha de dipolo
 * puro sai do centro da barra, e a figura deixava de mostrar que as linhas
 * nascem nos polos.
 */
export function barMagnetLine(cx: number, cy: number, northX: number, southX: number, startAngle: number, phi: number): Vec3[] {
  const key = `${cx}|${cy}|${northX}|${southX}|${startAngle.toFixed(3)}|${phi.toFixed(3)}`;
  const hit = barLineCache.get(key);
  if (hit) return hit;
  const out: Vec3[] = [];
  const outward = Math.sign(northX - southX) || 1;
  // Trabalha no plano (a, r): a ao longo do eixo, r radial; depois gira por phi.
  let a = northX + outward * 7 * Math.cos(startAngle);
  let r = 7 * Math.sin(startAngle);
  for (let i = 0; i < 420; i++) {
    out.push([cx + a, cy + r * Math.cos(phi), r * Math.sin(phi)]);
    const dNa = a - northX, dSa = a - southX;
    const dN = Math.hypot(dNa, r), dS = Math.hypot(dSa, r);
    if (dS < 6 || Math.abs(a) > 150 || Math.abs(r) > 110) break;
    const ea = dNa / dN ** 3 - dSa / dS ** 3;
    const er = r / dN ** 3 - r / dS ** 3;
    const m = Math.hypot(ea, er) || 1;
    a += (ea / m) * 2.2;
    r += (er / m) * 2.2;
  }
  barLineCache.set(key, out);
  return out;
}

/** Direção do campo de dois polos (norte em `northX`, sul em `southX`) num ponto. */
export function barFieldDir(at: Vec3, northX: number, southX: number): Vec3 {
  const field = (px: number, sign: number): Vec3 => {
    const d: Vec3 = [at[0] - px, at[1], at[2]];
    const r3 = Math.hypot(d[0], d[1], d[2]) ** 3 || 1;
    return [sign * d[0] / r3, sign * d[1] / r3, sign * d[2] / r3];
  };
  const a = field(northX, 1), b = field(southX, -1);
  const v: Vec3 = [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}
