import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { alongPath, beginQ5Scene, pushBox, resetCycle } from './chemistryQ5Kit';
import {
  F5_PALETA, circlePoints, pushAxisMark, pushOpticalBench, pushPhoton, pushRay, pushThinLens,
  type F5Paleta,
} from './physicsF5Kit';
import type { PhysicsOpticsKey } from './physicsOpticsChapters';
import {
  hexRgba, paintFloorGrid, pushPolyline3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D dos nove capítulos de óptica do Bloco F5. Lentes e
 * espelhos esféricos usam o mesmo traçador (`traceImaging`): todo raio que sai
 * do sistema passa pela ponta da imagem (real) ou parece vir dela (virtual).
 * Assim a figura não pode discordar da equação de Gauss que o texto ensina.
 */

const DEG = Math.PI / 180;

/** Sombra de fonte pontual: R = r · D / d. */
export const shadowRadius = (r: number, dDisc: number, dScreen: number) => (r * dScreen) / dDisc;
/** Espelho plano mínimo para ver o corpo inteiro: metade da altura. */
export const mirrorMinHeight = (h: number) => h / 2;
/** Espelho gira α, raio refletido gira 2α. */
export const reflectedRotation = (alphaDeg: number) => 2 * alphaDeg;
/** Equação de Gauss resolvida para a imagem: p' = 1/(1/f − 1/p). */
export const gaussImage = (f: number, p: number) => 1 / (1 / f - 1 / p);
/** Aumento linear: A = −p'/p. */
export const magnification = (p: number, pImage: number) => -pImage / p;
/** Lei de Snell: ângulo de refração em graus, ou null na reflexão total. */
export function snellAngle(n1: number, thetaDeg: number, n2: number): number | null {
  const s = (n1 * Math.sin(thetaDeg * DEG)) / n2;
  return Math.abs(s) > 1 ? null : Math.asin(s) / DEG;
}
/** Ângulo limite do meio mais refringente para o menos refringente. */
export const criticalAngle = (nDense: number, nLight: number) => Math.asin(nLight / nDense) / DEG;
/** Equação dos fabricantes (Halley): f em cm, com raios em cm. */
export const lensmakerFocal = (nLens: number, nMedium: number, r1: number, r2: number) => 1 / ((nLens / nMedium - 1) * (1 / r1 - 1 / r2));
/** Vergência em dioptrias, com f em metros. */
export const vergence = (fMeters: number) => 1 / fMeters;
/** Lente de correção da miopia: f = −(ponto remoto). */
export const myopiaLens = (farPointM: number) => -1 / farPointM;
/** Lente de correção da hipermetropia: V = 1/0,25 − 1/(ponto próximo). */
export const hyperopiaLens = (nearPointM: number, normalNear = 0.25) => 1 / normalNear - 1 / nearPointM;
/** Luneta: aumento angular G = f_obj / f_oc. */
export const telescopeGain = (fObj: number, fOc: number) => fObj / fOc;

export function physicsOpticsMetricsAt(
  key: PhysicsOpticsKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'fundamentos': return { primaryCoord: u, secondaryValue: shadowRadius(0.3, 2, 5), tertiaryValue: alt ? 0 : 1 };
    case 'espelhoPlano': return { primaryCoord: u, secondaryValue: mirrorMinHeight(1.7), tertiaryValue: alt ? reflectedRotation(10) : 0 };
    case 'espelhoEsferico': { const f = alt ? -20 : 20; const pi = gaussImage(f, 30); return { primaryCoord: u, secondaryValue: pi, tertiaryValue: magnification(30, pi) }; }
    case 'refracao': return { primaryCoord: u, secondaryValue: snellAngle(1, 60, 1.5) ?? 90, tertiaryValue: alt ? -1 : snellAngle(1.5, 30, 1) ?? -1 };
    case 'lentesGrafico': { const f = alt ? -10 : 10; const pi = gaussImage(f, 30); return { primaryCoord: u, secondaryValue: pi, tertiaryValue: magnification(30, pi) }; }
    case 'lentesGauss': { const f = alt ? -20 : 20; const pi = gaussImage(f, 30); return { primaryCoord: u, secondaryValue: pi, tertiaryValue: vergence(f / 100) }; }
    case 'fabricante': return { primaryCoord: u, secondaryValue: lensmakerFocal(1.5, alt ? 4 / 3 : 1, 20, -30), tertiaryValue: 5 - 2 };
    case 'visao': return { primaryCoord: u, secondaryValue: alt ? hyperopiaLens(0.5) : myopiaLens(0.5), tertiaryValue: phase };
    default: return { primaryCoord: u, secondaryValue: alt ? telescopeGain(100, 5) : 20 * 10, tertiaryValue: alt ? 105 : 0 };
  }
}

type Items = RenderItem3D[];
type Ctx = CanvasRenderingContext2D;

const SPECTRUM = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa'];

/** Reflete a direção `d` na superfície de normal `n` (ambos no plano xy). */
function reflect2(d: [number, number], n: [number, number]): [number, number] {
  const k = 2 * (d[0] * n[0] + d[1] * n[1]);
  return [d[0] - k * n[0], d[1] - k * n[1]];
}

interface ImagingSpec {
  x0: number; scale: number; f: number; p: number; ho: number; mirror: boolean;
  /** Alturas em que os raios atingem a lente ou o espelho. */
  hits: number[];
  /** Até onde os raios de saída vão (x). */
  xEnd: number;
  /** Raio de curvatura em unidades, só para o espelho: aplica a flecha no ponto de impacto. */
  sagR?: number;
}

/**
 * Traça objeto, raios e imagem de uma lente delgada ou de um espelho esférico
 * (objeto sempre à esquerda). Devolve a posição e a altura da imagem.
 */
function traceImaging(items: Items, ctx: Ctx, camera: Camera3D, p: F5Paleta, spec: ImagingSpec, t: number, opts?: { showImage?: boolean; rayColor?: string; hideOut?: boolean }) {
  const { x0, scale, f, ho, mirror, hits, xEnd } = spec;
  const xo = x0 - spec.p * scale;
  const pi = gaussImage(f, spec.p);
  const a = magnification(spec.p, pi);
  const hi = a * ho;
  const xi = mirror ? x0 - pi * scale : x0 + pi * scale;
  const real = pi > 0;
  const color = opts?.rayColor ?? p.ray;
  hits.forEach((yh, n) => {
    const sag = spec.sagR ? (yh * yh) / (2 * spec.sagR) : 0;
    const hx = mirror ? x0 - Math.sign(f) * sag : x0;
    const hit: Vec3 = [hx, yh, 0];
    let dx: number, dy: number;
    if (real) { dx = xi - x0; dy = hi - yh; } else { dx = x0 - xi; dy = yh - hi; }
    const tEnd = (xEnd - hx) / dx;
    const end: Vec3 = [hx + dx * tEnd, yh + dy * tEnd, 0];
    const c = [color, p.ray2, p.ray3][n % 3];
    pushRay(items, ctx, camera, [[xo, ho, 0], hit], c);
    if (!opts?.hideOut) {
      pushRay(items, ctx, camera, [hit, end], c);
      if (!real) pushRay(items, ctx, camera, [hit, [xi, hi, 0]], c, { dashed: true, width: 1.4 });
    }
    const path = opts?.hideOut ? [[xo, ho, 0], hit] as Vec3[] : [[xo, ho, 0], hit, end] as Vec3[];
    pushPhoton(items, ctx, camera, alongPath(path, (t * 0.3 + n * 0.33) % 1), c);
  });
  pushVectorArrow3D(items, ctx, camera, [xo, 0, 0], [xo, ho, 0], p.object, { width: 3.6 });
  if (opts?.showImage !== false && Number.isFinite(xi)) {
    pushVectorArrow3D(items, ctx, camera, [xi, 0, 0], [xi, hi, 0], p.image, { width: 3.6, dashed: !real, alpha: real ? 1 : 0.85 });
  }
  return { xo, xi, hi, real, pi, a };
}

/** Espelho esférico em perfil (flecha parabólica), com espessura em z. */
function pushCurvedMirror(items: Items, ctx: Ctx, camera: Camera3D, p: F5Paleta, x0: number, rUnits: number, half: number, concave: boolean) {
  const segs = 16;
  for (let i = 0; i < segs; i++) {
    const y0 = -half + (i / segs) * 2 * half, y1 = -half + ((i + 1) / segs) * 2 * half;
    const xa = x0 + (concave ? -1 : 1) * (y0 * y0) / (2 * rUnits);
    const xb = x0 + (concave ? -1 : 1) * (y1 * y1) / (2 * rUnits);
    pushShadedFace(items, ctx, camera, [[xa, y0, -26], [xb, y1, -26], [xb, y1, 26], [xa, y0, 26]], p.mirror, { alpha: 0.6, zBias: 6 });
  }
  const back: Vec3[] = [];
  for (let i = 0; i <= segs; i++) { const y = -half + (i / segs) * 2 * half; back.push([x0 + (concave ? -1 : 1) * (y * y) / (2 * rUnits) + 3, y, 0]); }
  pushPolyline3D(items, ctx, camera, back, p.metal, { width: 3, zBias: 4 });
}

/** Espelho plano vertical em x = 0, girado `rot` em torno de z no ponto (0, yc). */
function pushFlatMirror(items: Items, ctx: Ctx, camera: Camera3D, p: F5Paleta, yLo: number, yHi: number, rot = 0, yc = 0) {
  const pt = (y: number, z: number): Vec3 => [-(y - yc) * Math.sin(rot), yc + (y - yc) * Math.cos(rot), z];
  pushShadedFace(items, ctx, camera, [pt(yLo, -40), pt(yHi, -40), pt(yHi, 40), pt(yLo, 40)], p.mirror, { alpha: 0.55, strokeColor: p.metal, strokeWidth: 2, zBias: 8 });
}

export function makePhysicsOpticsPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: PhysicsOpticsKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, tema, elapsed, still } = frame;
    const p = F5_PALETA[tema];
    paintBackdrop(frame, particles);
    const { camera, items, addLabel, reserve, finish } = beginQ5Scene(frame, stage);
    const floorY = -62;
    paintFloorGrid(ctx, camera, { xMin: -124, xMax: 124, zMin: -58, zMax: 58, y: floorY, stepX: 26, stepZ: 26 }, p.grid);
    const t = still ? 1.45 : elapsed;
    const { u } = resetCycle(elapsed, still);
    const alt = phase === 4 && scenario === 'alternate';
    let anchor: Vec3 = [0, 0, 0];

    if (kind === 'fundamentos') {
      if (phase === 0) {
        const src: Vec3 = [-80, 10, 0];
        pushSphere3D(items, ctx, camera, src, 6, p.sun, { glowColor: p.sun, glowRadiusScale: 3 });
        for (let i = 0; i < 10; i++) {
          const az = (i / 10) * Math.PI * 2;
          const el = 0.35 * Math.sin(i * 1.7);
          const end: Vec3 = [src[0] + 180 * Math.cos(el) * Math.cos(az * 0.25), src[1] + 70 * Math.sin(el) + 40 * Math.sin(az), src[2] + 50 * Math.cos(az)];
          pushRay(items, ctx, camera, [src, end], p.ray, { width: 1.6 });
          pushPhoton(items, ctx, camera, alongPath([src, end], (t * 0.35 + i * 0.1) % 1), p.ray);
        }
        addLabel('Raios retilíneos', [10, 60, 0], p.ray);
        anchor = src;
      } else if (phase === 1 || phase === 2) {
        // 1 m = 36 unidades: fonte em −100, disco a 2 m (−28), anteparo a 5 m (80).
        const xs = -100, xd = -28, xa = 80, r = 10.8;
        const extended = phase === 2;
        const a = extended ? 9 : 0;
        if (extended) pushShadedFace(items, ctx, camera, circlePoints([xs, 10, 0], a, 'yz', 24), p.sun, { alpha: 0.95, zBias: -4 });
        else pushSphere3D(items, ctx, camera, [xs, 10, 0], 4, p.sun, { glowColor: p.sun, glowRadiusScale: 3 });
        pushShadedFace(items, ctx, camera, circlePoints([xd, 10, 0], r, 'yz', 24), p.shadow, { alpha: 1 });
        pushShadedFace(items, ctx, camera, [[xa, -40, -50], [xa, 60, -50], [xa, 60, 50], [xa, -40, 50]], p.screen, { alpha: 0.85, zBias: 10 });
        const k = (xa - xs) / (xd - xs);
        if (extended) {
          const rUmb = r + (r - a) * (xa - xd) / (xd - xs);
          const rPen = r + (r + a) * (xa - xd) / (xd - xs);
          pushShadedFace(items, ctx, camera, circlePoints([xa - 0.5, 10, 0], rPen, 'yz', 32), p.shadow, { alpha: 0.35, zBias: 6 });
          pushShadedFace(items, ctx, camera, circlePoints([xa - 1, 10, 0], rUmb, 'yz', 32), p.shadow, { alpha: 0.9, zBias: 5 });
          for (const s of [1, -1]) {
            pushRay(items, ctx, camera, [[xs, 10 + s * a, 0], [xd, 10 + s * r, 0], [xa, 10 + s * rUmb, 0]], p.ray, { width: 1.5 });
            pushRay(items, ctx, camera, [[xs, 10 - s * a, 0], [xd, 10 + s * r, 0], [xa, 10 + s * rPen, 0]], p.ray2, { width: 1.5 });
          }
          // Texto branco sobre o halo creme da legenda virava uma mancha no anteparo; o rótulo vai para baixo do disco.
          addLabel('Sombra', [xa - 2, 10 - rPen - 10, 0], p.guide, 10.5);
          addLabel('Penumbra', [xa - 2, 10 + rPen + 8, 0], p.guide, 10.5);
          anchor = [xa, 10 + (rUmb + rPen) / 2, 0];
        } else {
          pushShadedFace(items, ctx, camera, circlePoints([xa - 1, 10, 0], r * k, 'yz', 32), p.shadow, { alpha: 0.9, zBias: 5 });
          const rim: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
          rim.forEach(([cy, cz], n) => {
            const pts: Vec3[] = [[xs, 10, 0], [xd, 10 + cy * r, cz * r], [xa, 10 + cy * r * k, cz * r * k]];
            pushRay(items, ctx, camera, pts, p.ray, { width: 1.5 });
            pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.3 + n * 0.25) % 1), p.ray);
          });
          addLabel('r = 0,3 m', [xd, 10 + r + 12, 0], p.guide, 10.5);
          addLabel('R = 0,75 m', [xa + 4, 10 + r * k + 12, 0], p.accent);
          addLabel('d = 2 m', [(xs + xd) / 2, -30, 0], p.guide, 10.5);
          addLabel('D = 5 m', [(xs + xa) / 2 + 20, -44, 0], p.guide, 10.5);
          anchor = [xa, 10, 0];
        }
      } else if (phase === 3) {
        const sun: Vec3 = [-86, 10, 0], earth: Vec3 = [74, 10, 0];
        const sway = 10 * Math.sin(t * 0.6);
        const moon: Vec3 = [24, 10, sway];
        pushSphere3D(items, ctx, camera, sun, 26, p.sun, { glowColor: p.sun, glowRadiusScale: 1.6 });
        pushSphere3D(items, ctx, camera, earth, 18, p.earth);
        pushSphere3D(items, ctx, camera, moon, 6, p.moon);
        for (const s of [1, -1]) {
          pushRay(items, ctx, camera, [[sun[0], sun[1] + s * 26, 0], [moon[0], moon[1] + s * 6, sway], [earth[0], earth[1] - s * 1, sway * 1.6]], p.ray, { width: 1.2 });
          pushRay(items, ctx, camera, [[sun[0], sun[1] - s * 26, 0], [moon[0], moon[1] + s * 6, sway], [earth[0] - 10, earth[1] + s * 16, sway * 1.6]], p.ray2, { width: 1.2, alpha: 0.7 });
        }
        pushSphere3D(items, ctx, camera, [earth[0] - 17, earth[1], sway * 1.4], 4.5, p.shadow, { alpha: 0.9, zBias: -12 });
        addLabel('Sol', [sun[0], sun[1] + 36, 0], p.sun);
        addLabel('Lua', [moon[0], moon[1] + 14, sway], p.moon);
        addLabel('Terra', [earth[0], earth[1] + 28, 0], p.earth);
        // A etiqueta de toque pousava sobre a Terra, que é onde a sombra cai.
        reserve([[earth[0] - 20, earth[1] - 20, 0], [earth[0] + 20, earth[1] + 20, 0]]);
        anchor = moon;
      } else {
        const blue = alt;
        const light = blue ? p.blue : p.white;
        const lamp: Vec3 = [-80, 52, 0];
        pushSphere3D(items, ctx, camera, lamp, 7, light, { glowColor: light, glowRadiusScale: 3 });
        const apple: Vec3 = [0, -6, 0];
        pushSphere3D(items, ctx, camera, apple, 20, blue ? p.shadow : p.red);
        pushPolyline3D(items, ctx, camera, [[0, 13, 0], [3, 22, 0]], p.wire, { width: 3 });
        const eye: Vec3 = [84, 20, 10];
        pushSphere3D(items, ctx, camera, eye, 7, p.eye);
        pushSphere3D(items, ctx, camera, [eye[0] - 5, eye[1], eye[2]], 3, p.guide);
        for (let i = 0; i < 4; i++) {
          const target: Vec3 = [apple[0] - 10 + i * 5, apple[1] + 12 - i * 4, apple[2] + (i - 1.5) * 6];
          const inPath: Vec3[] = [lamp, target];
          pushRay(items, ctx, camera, inPath, light, { width: 1.6 });
          pushPhoton(items, ctx, camera, alongPath(inPath, (t * 0.4 + i * 0.25) % 1), light);
          if (!blue) {
            const out: Vec3[] = [target, eye];
            pushRay(items, ctx, camera, out, p.red, { width: 1.6 });
            pushPhoton(items, ctx, camera, alongPath(out, (t * 0.4 + i * 0.25 + 0.5) % 1), p.red);
          }
        }
        addLabel(blue ? 'Absorve o azul' : 'Reflete o vermelho', [0, -40, 30], blue ? p.guide : p.red);
        anchor = apple;
      }
    } else if (kind === 'espelhoPlano') {
      const H: Vec3 = [0, 10, 0];
      if (phase === 0 || phase === 4) {
        const rotDeg = alt ? 10 * smoothStep(u) : 0;
        const rot = rotDeg * DEG;
        pushFlatMirror(items, ctx, camera, p, -50, 66, rot, 10);
        const dIn: [number, number] = [Math.cos(40 * DEG), -Math.sin(40 * DEG)];
        const src: Vec3 = [H[0] - dIn[0] * 90, H[1] - dIn[1] * 90, 0];
        const n0: [number, number] = [-1, 0];
        const n: [number, number] = [-Math.cos(rot), -Math.sin(rot)];
        const r0 = reflect2(dIn, n0), r = reflect2(dIn, n);
        pushRay(items, ctx, camera, [src, H], p.ray);
        if (alt) pushRay(items, ctx, camera, [H, [H[0] + r0[0] * 90, H[1] + r0[1] * 90, 0]], p.ray, { dashed: true, width: 1.2, alpha: 0.6 });
        const out: Vec3 = [H[0] + r[0] * 90, H[1] + r[1] * 90, 0];
        pushRay(items, ctx, camera, [H, out], alt ? p.ray2 : p.ray);
        pushPhoton(items, ctx, camera, alongPath([src, H, out], (t * 0.3) % 1), p.ray);
        pushPolyline3D(items, ctx, camera, [H, [H[0] + n[0] * 60, H[1] + n[1] * 60, 0]], hexRgba(p.guide, 0.75), { width: 1.2, dashed: true });
        addLabel('Normal', [H[0] + n[0] * 70, H[1] + n[1] * 70 + 8, 0], p.guide, 10.5);
        if (alt) addLabel(`Raio girou ${(2 * rotDeg).toFixed(0)}°`, [-60, -30, 0], p.ray2);
        else {
          addLabel('i = 40°', [-40, 40, 0], p.ray);
          addLabel('r = 40°', [-40, -18, 0], p.ray);
        }
        anchor = H;
      } else if (phase === 1 || phase === 2) {
        pushFlatMirror(items, ctx, camera, p, -50, 66);
        const tip: Vec3 = [-60, 30, 0], base: Vec3 = [-60, -20, 0];
        const imgTip: Vec3 = [60, 30, 0];
        pushVectorArrow3D(items, ctx, camera, base, tip, p.object, { width: 3.6 });
        pushVectorArrow3D(items, ctx, camera, [60, -20, 0], imgTip, p.image, { width: 3.6, dashed: true, alpha: 0.85 });
        const eyes: Vec3[] = [[-40, -10, 26], [-40, -10, -26]];
        eyes.forEach((eye, n) => {
          pushSphere3D(items, ctx, camera, eye, 5, p.eye);
          const k = 60 / (60 - eye[0]);
          const m: Vec3 = [0, imgTip[1] + (eye[1] - imgTip[1]) * k, imgTip[2] + (eye[2] - imgTip[2]) * k];
          pushRay(items, ctx, camera, [tip, m, eye], p.ray);
          pushRay(items, ctx, camera, [m, imgTip], p.ray, { dashed: true, width: 1.3 });
          pushPhoton(items, ctx, camera, alongPath([tip, m, eye], (t * 0.3 + n * 0.5) % 1), p.ray);
        });
        if (phase === 2) {
          pushPolyline3D(items, ctx, camera, [[-60, -34, 0], [60, -34, 0]], hexRgba(p.guide, 0.7), { width: 1.2, dashed: true });
          addLabel('p', [-30, -42, 0], p.object, 12);
          addLabel("p'", [30, -42, 0], p.image, 12);
        }
        addLabel(phase === 1 ? 'Imagem virtual' : 'Mesmo tamanho', [60, 46, 0], p.image);
        // A imagem atrás do espelho é a leitura destas etapas; a etiqueta de toque não a cobre.
        reserve([[60, -24, 0], [60, imgTip[1] + 4, 0]]);
        anchor = phase === 1 ? imgTip : [0, 10, 0];
      } else {
        // 1 m = 60 unidades: pessoa de 1,70 m de −55 a 47; olhos a 1,60 m (41).
        const foot = -55, top = 47, eyeY = 41, xp = -60;
        pushFlatMirror(items, ctx, camera, p, -55, 60);
        const mTop = (top + eyeY) / 2, mBot = (eyeY + foot) / 2;
        pushShadedFace(items, ctx, camera, [[-1, mBot, -40], [-1, mTop, -40], [-1, mTop, 40], [-1, mBot, 40]], p.accent, { alpha: 0.35, zBias: 2 });
        pushBox(items, ctx, camera, [xp, (foot + top - 14) / 2, 0], [16, top - foot - 14, 12], p.metal);
        pushSphere3D(items, ctx, camera, [xp, top - 7, 0], 8, p.eye);
        const eye: Vec3 = [xp + 6, eyeY, 0];
        pushSphere3D(items, ctx, camera, eye, 2.4, p.guide);
        pushRay(items, ctx, camera, [[xp, top, 0], [0, mTop, 0], eye], p.ray);
        pushRay(items, ctx, camera, [[xp, foot, 0], [0, mBot, 0], eye], p.ray2);
        pushPhoton(items, ctx, camera, alongPath([[xp, foot, 0], [0, mBot, 0], eye], (t * 0.3) % 1), p.ray2);
        addLabel('0,85 m', [14, (mTop + mBot) / 2, 30], p.accent, 12);
        addLabel('1,70 m', [xp - 24, -4, 0], p.guide, 10.5);
        anchor = [0, mBot, 0];
      }
    } else if (kind === 'espelhoEsferico') {
      // 1 cm = 2,5 unidades; vértice em x = 70, R = 40 cm (100 u), f = 20 cm (50 u).
      const x0 = 70, s = 2.5, rU = 100;
      pushOpticalBench(items, ctx, camera, -116, 116, floorY, p);
      const convex = alt;
      pushCurvedMirror(items, ctx, camera, p, x0, rU, 52, !convex);
      if (phase <= 1) {
        for (const [n, y] of [15, 30, 45].entries()) {
          const hx = x0 - (y * y) / (2 * rU);
          const F: Vec3 = [x0 - 50, 0, 0];
          const dir = [F[0] - hx, F[1] - y];
          const end: Vec3 = [hx + dir[0] * 2.2, y + dir[1] * 2.2, 0];
          const pts: Vec3[] = [[-110, y, 0], [hx, y, 0], end];
          pushRay(items, ctx, camera, pts, [p.ray, p.ray2, p.ray3][n]);
          pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.28 + n * 0.33) % 1), p.ray);
        }
        pushAxisMark(items, ctx, camera, x0 - 50, p.accent);
        addLabel('F', [x0 - 50, -10, 0], p.accent, 12);
        if (phase === 1) {
          pushAxisMark(items, ctx, camera, x0 - 100, p.guide);
          addLabel('C', [x0 - 100, -10, 0], p.guide, 12);
          addLabel('V', [x0 + 6, -10, 0], p.guide, 12);
          addLabel('f = 20 cm', [x0 - 25, -26, 0], p.accent);
        }
        anchor = [x0 - 50, 0, 0];
      } else {
        const f = convex ? -20 : 20;
        const res = traceImaging(items, ctx, camera, p, { x0, scale: s, f, p: 30, ho: 20, mirror: true, hits: [20, 0], xEnd: -112, sagR: rU }, t);
        pushAxisMark(items, ctx, camera, x0 - f * s, p.accent);
        addLabel(convex ? "F'" : 'F', [x0 - f * s, -10, 0], p.accent, 12);
        if (!convex) { pushAxisMark(items, ctx, camera, x0 - 100, p.guide); addLabel('C', [x0 - 100, -10, 0], p.guide, 12); }
        addLabel(convex ? "p' = −12 cm" : "p' = 60 cm", [res.xi, res.hi + (res.hi < 0 ? -12 : 14), 0], p.image);
        if (phase >= 3) addLabel(convex ? 'A = +0,4' : 'A = −2', [res.xi + 26, res.hi / 2, 20], p.image, 12);
        anchor = [res.xi, res.hi, 0];
      }
    } else if (kind === 'refracao') {
      if (phase === 3) {
        const A: Vec3 = [-30, -40, 0], B: Vec3 = [30, -40, 0], C: Vec3 = [0, 40, 0];
        for (const z of [-28, 28]) pushShadedFace(items, ctx, camera, [[A[0], A[1], z], [B[0], B[1], z], [C[0], C[1], z]], p.glass, { alpha: 0.22, strokeColor: p.glass, strokeWidth: 1.4 });
        pushShadedFace(items, ctx, camera, [[A[0], A[1], -28], [C[0], C[1], -28], [C[0], C[1], 28], [A[0], A[1], 28]], p.glass, { alpha: 0.18 });
        pushShadedFace(items, ctx, camera, [[B[0], B[1], -28], [C[0], C[1], -28], [C[0], C[1], 28], [B[0], B[1], 28]], p.glass, { alpha: 0.18 });
        const inHit: Vec3 = [-15, 0, 0];
        pushRay(items, ctx, camera, [[-112, 12, 0], inHit], p.white, { width: 3 });
        pushPhoton(items, ctx, camera, alongPath([[-112, 12, 0], inHit], (t * 0.4) % 1), p.white);
        SPECTRUM.forEach((c, i) => {
          const outHit: Vec3 = [13 + i * 0.6, -6 - i * 1.6, 0];
          const ang = (-14 - i * 3.2) * DEG;
          const end: Vec3 = [outHit[0] + Math.cos(ang) * 100, outHit[1] + Math.sin(ang) * 100, 0];
          pushRay(items, ctx, camera, [inHit, outHit], c, { width: 1.4 });
          pushRay(items, ctx, camera, [outHit, end], c, { width: 2 });
        });
        addLabel('Vermelho: desvia menos', [70, 6, 0], SPECTRUM[0], 10.5);
        addLabel('Violeta: desvia mais', [62, -58, 0], SPECTRUM[6], 10.5);
        anchor = [0, 10, 0];
      } else {
        // Ar em cima (y > 0), vidro embaixo.
        pushShadedFace(items, ctx, camera, [[-110, 0, -46], [110, 0, -46], [110, 0, 46], [-110, 0, 46]], p.glass, { alpha: 0.2, strokeColor: p.glass, strokeWidth: 1.2, zBias: 14 });
        pushBox(items, ctx, camera, [0, -28, 0], [220, 56, 92], p.glass, 0.12);
        pushPolyline3D(items, ctx, camera, [[0, 70, 0], [0, -56, 0]], hexRgba(p.guide, 0.7), { width: 1.2, dashed: true });
        addLabel('Ar · n = 1', [-84, 20, 40], p.guide, 10.5);
        addLabel('Vidro · n = 1,5', [-80, -40, 40], p.glass, 10.5);
        const H: Vec3 = [0, 0, 0];
        if (phase <= 2) {
          const th1 = 60 * DEG, th2 = (snellAngle(1, 60, 1.5) ?? 0) * DEG;
          const src: Vec3 = [-Math.sin(th1) * 80, Math.cos(th1) * 80, 0];
          const out: Vec3 = [Math.sin(th2) * 66, -Math.cos(th2) * 66, 0];
          if (phase === 0) {
            for (let k = 0; k < 3; k++) {
              const off = (k - 1) * 22;
              const a0: Vec3 = [src[0] + off, src[1], 0], h0: Vec3 = [off, 0, 0], o0: Vec3 = [out[0] + off, out[1], 0];
              pushRay(items, ctx, camera, [a0, h0, o0], p.ray, { width: 1.6 });
              // Pulsos mais lentos no vidro: dois terços da velocidade.
              for (let j = 0; j < 4; j++) {
                const ph = (t * 0.5 + j / 4) % 1;
                const pos: Vec3 = ph < 0.5 ? [a0[0] + (h0[0] - a0[0]) * ph * 2, a0[1] + (h0[1] - a0[1]) * ph * 2, 0] : [h0[0] + (o0[0] - h0[0]) * (ph - 0.5) * 2 * (2 / 3), h0[1] + (o0[1] - h0[1]) * (ph - 0.5) * 2 * (2 / 3), 0];
                pushPhoton(items, ctx, camera, pos, p.ray);
              }
            }
            addLabel('v = 2×10⁸ m/s', [50, -30, 30], p.ray);
          } else {
            pushRay(items, ctx, camera, [src, H, out], p.ray);
            pushPhoton(items, ctx, camera, alongPath([src, H, out], (t * 0.3) % 1), p.ray);
            addLabel('60°', [-22, 46, 0], p.ray, 12);
            addLabel('35°', [14, -44, 0], p.ray, 12);
            if (phase === 2) {
              pushRay(items, ctx, camera, [H, [Math.sin(th1) * 70, -Math.cos(th1) * 70, 0]], p.guide, { dashed: true, width: 1.2 });
              addLabel('Sem desvio', [70, -26, 0], p.guide, 10.5);
            }
          }
          anchor = H;
        } else {
          const thIn = (alt ? 60 : 30) * DEG;
          const src: Vec3 = [-Math.sin(thIn) * 60, -Math.cos(thIn) * 60, 0];
          pushRay(items, ctx, camera, [src, H], p.ray);
          if (alt) {
            const back: Vec3 = [Math.sin(thIn) * 60, -Math.cos(thIn) * 60, 0];
            pushRay(items, ctx, camera, [H, back], p.ray);
            pushPhoton(items, ctx, camera, alongPath([src, H, back], (t * 0.3) % 1), p.ray);
            addLabel('Reflexão total', [40, -30, 30], p.ray);
          } else {
            const th2 = (snellAngle(1.5, 30, 1) ?? 0) * DEG;
            const out: Vec3 = [Math.sin(th2) * 80, Math.cos(th2) * 80, 0];
            pushRay(items, ctx, camera, [H, out], p.ray);
            pushRay(items, ctx, camera, [H, [Math.sin(thIn) * 40, -Math.cos(thIn) * 40, 0]], p.ray, { width: 1, alpha: 0.4 });
            pushPhoton(items, ctx, camera, alongPath([src, H, out], (t * 0.3) % 1), p.ray);
            addLabel('Sai a 49°', [50, 50, 0], p.ray);
          }
          const L = criticalAngle(1.5, 1) * DEG;
          pushRay(items, ctx, camera, [[-Math.sin(L) * 50, -Math.cos(L) * 50, 0], H], p.ray3, { dashed: true, width: 1.2 });
          addLabel('L ≈ 42°', [-46, -50, 0], p.ray3, 10.5);
          anchor = H;
        }
      }
    } else if (kind === 'lentesGrafico' || kind === 'lentesGauss') {
      const graf = kind === 'lentesGrafico';
      const s = graf ? 3 : 1.5;
      const fAbs = graf ? 10 : 20;
      const divergent = alt;
      const f = divergent ? -fAbs : fAbs;
      pushOpticalBench(items, ctx, camera, -116, 116, floorY, p);
      pushThinLens(items, ctx, camera, 0, 46, !divergent, p);
      for (const m of [-1, 1]) { pushAxisMark(items, ctx, camera, m * fAbs * s, p.accent); }
      addLabel('F', [-fAbs * s, -10, 0], p.accent, 11);
      addLabel("F'", [fAbs * s, -10, 0], p.accent, 11);
      if (graf) {
        for (const m of [-1, 1]) pushAxisMark(items, ctx, camera, m * 2 * fAbs * s, p.guide);
        addLabel('2F', [-60, -10, 0], p.guide, 10.5);
        addLabel("2F'", [60, -10, 0], p.guide, 10.5);
      }
      const pObj = graf ? (phase === 2 ? 20 : phase === 3 ? 5 : 30) : 30;
      const ho = graf ? 20 : 18;
      // Terceiro raio, pelo foco objeto: onde ele cruza a lente.
      const xo = -pObj * s;
      const yF = ho + (0 - ho) * ((0 - xo) / (-fAbs * s - xo));
      const hits = graf && !divergent && pObj > fAbs ? [ho, 0, yF] : [ho, 0];
      if (!graf && phase === 3) {
        for (const [n, y] of [-30, -15, 15, 30].entries()) {
          const pts: Vec3[] = [[-110, y, 0], [0, y, 0], [fAbs * s, 0, 0], [fAbs * s + (fAbs * s) * 0.8, -y * 0.8, 0]];
          pushRay(items, ctx, camera, pts, [p.ray, p.ray2, p.ray3][n % 3]);
          pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.3 + n * 0.25) % 1), p.ray);
        }
        addLabel('V = 5 di', [fAbs * s + 12, 22, 0], p.accent, 12);
        anchor = [fAbs * s, 0, 0];
      } else {
        const res = traceImaging(items, ctx, camera, p, { x0: 0, scale: s, f, p: pObj, ho, mirror: false, hits, xEnd: 112 }, t, { showImage: graf ? phase !== 0 : phase !== 0, hideOut: false });
        if (graf) {
          const txt = divergent ? '7,5 cm · A = +0,25' : phase === 0 ? 'Três raios notáveis' : phase === 1 || phase === 4 ? '15 cm · A = −0,5' : phase === 2 ? '20 cm · A = −1' : '10 cm · A = +2';
          addLabel(txt, phase === 0 ? [40, 40, 0] : [res.xi, res.hi + (res.hi < 0 ? -12 : 14), 0], p.image);
        } else {
          if (phase === 0) addLabel('p = 30 cm', [xo / 2, -26, 0], p.object);
          else addLabel(divergent ? "p' = −12 cm" : "p' = 60 cm", [res.xi, res.hi + (res.hi < 0 ? -12 : 14), 0], p.image);
          if (phase === 2 || phase === 4) addLabel(divergent ? 'A = +0,4' : 'A = −2', [res.xi + (divergent ? -28 : -26), res.hi / 2, 24], p.image, 12);
        }
        anchor = phase === 0 ? [0, 0, 0] : [res.xi, res.hi, 0];
      }
    } else if (kind === 'fabricante') {
      const s = 1.6, xl = -60;
      pushOpticalBench(items, ctx, camera, -116, 116, floorY, p);
      const water = alt;
      if (water) pushBox(items, ctx, camera, [0, -6, 0], [228, 108, 96], p.water, 0.16);
      if (phase === 3) {
        pushThinLens(items, ctx, camera, xl - 4, 44, true, p);
        pushThinLens(items, ctx, camera, xl + 6, 44, false, p);
        addLabel('+5 di', [xl - 12, 56, 0], p.accent, 10.5);
        addLabel('−2 di', [xl + 16, 56, 0], p.guide, 10.5);
      } else {
        pushThinLens(items, ctx, camera, xl, 44, true, p);
      }
      const fCm = phase === 3 ? 100 / 3 : lensmakerFocal(1.5, water ? 4 / 3 : 1, 20, -30);
      const xF = xl + fCm * s;
      if (phase === 0) {
        const c1: Vec3 = [xl + 20 * s, 0, 0], c2: Vec3 = [xl - 30 * s, 0, 0];
        pushPolyline3D(items, ctx, camera, circlePoints(c1, 20 * s, 'xy', 40, Math.PI * 0.72, Math.PI * 1.28), hexRgba(p.guide, 0.7), { width: 1.2, dashed: true });
        pushPolyline3D(items, ctx, camera, circlePoints(c2, 30 * s, 'xy', 40, -Math.PI * 0.2, Math.PI * 0.2), hexRgba(p.guide, 0.7), { width: 1.2, dashed: true });
        pushAxisMark(items, ctx, camera, c1[0], p.guide);
        pushAxisMark(items, ctx, camera, c2[0], p.guide);
        addLabel('C₁ (R₁ = 20)', [c1[0] + 4, -12, 0], p.guide, 10.5);
        addLabel('C₂ (R₂ = 30)', [c2[0], -12, 0], p.guide, 10.5);
        addLabel('n = 1,5', [xl, 58, 0], p.glass, 10.5);
        anchor = [xl, 0, 0];
      } else {
        for (const [n, y] of [-32, -16, 16, 32].entries()) {
          const dir = [xF - xl, -y];
          const k = (116 - xl) / dir[0];
          const pts: Vec3[] = [[-114, y, 0], [xl, y, 0], [xl + dir[0] * Math.min(k, 1.6), y + dir[1] * Math.min(k, 1.6), 0]];
          pushRay(items, ctx, camera, pts, [p.ray, p.ray2, p.ray3][n % 3]);
          pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.3 + n * 0.25) % 1), p.ray);
        }
        pushAxisMark(items, ctx, camera, xF, p.accent);
        const label = phase === 3 ? 'f ≈ 33 cm · +3 di' : water ? 'f ≈ 96 cm' : phase === 2 ? 'V ≈ 4,2 di' : 'f = 24 cm';
        addLabel(label, [xF, 16, 0], p.accent, 12);
        anchor = [xF, 0, 0];
      }
    } else if (kind === 'visao') {
      // Olho: centro em x = 10, raio 42; córnea à frente; retina no fundo (x ≈ 52).
      const ec: Vec3 = [10, 0, 0];
      pushSphere3D(items, ctx, camera, ec, 42, p.eye, { alpha: 0.18, zBias: 20 });
      pushPolyline3D(items, ctx, camera, circlePoints(ec, 42, 'xy', 40, -Math.PI * 0.32, Math.PI * 0.32), p.retina, { width: 4.5, zBias: -2 });
      pushPolyline3D(items, ctx, camera, circlePoints([-26, 0, 0], 16, 'xy', 20, Math.PI * 0.62, Math.PI * 1.38), hexRgba(p.glass, 0.9), { width: 2 });
      pushThinLens(items, ctx, camera, -22, 15, true, p);
      addLabel('Retina', [56, 34, 0], p.retina, 10.5);
      const showMyope = phase === 1 || phase === 2 || (phase === 4 && !alt);
      const showHyper = phase === 3 || (phase === 4 && alt);
      const corrected = phase === 2 || phase === 4;
      const retinaX = 52;
      const focusX = showMyope ? (corrected ? retinaX : 38) : showHyper ? (corrected ? retinaX : 70) : retinaX;
      if (corrected) {
        pushThinLens(items, ctx, camera, -72, 30, showHyper, p);
        addLabel(showHyper ? '+2 di' : '−2 di', [-72, 42, 0], p.accent, 11);
      }
      const near = showHyper;
      const srcX = -112;
      for (const [n, y] of [-14, -7, 7, 14].entries()) {
        const c = [p.ray, p.ray2, p.ray3, p.ray][n];
        // Antes do olho: raios paralelos (objeto distante) ou divergindo de um ponto próximo.
        const atLensFront: Vec3 = [-72, near ? y * 0.75 : y, 0];
        const start: Vec3 = near ? [srcX, 0, 0] : [srcX, y, 0];
        const atCornea: Vec3 = [-30, corrected && !near ? y * 1.15 : y, 0];
        const pts: Vec3[] = [start, atLensFront, atCornea];
        const k = (retinaX - atCornea[0]) / (focusX - atCornea[0]);
        const atRetinaY = atCornea[1] * (1 - Math.min(k, 3));
        pts.push([retinaX, atRetinaY, 0]);
        pushRay(items, ctx, camera, pts, c, { width: 1.6 });
        if (focusX > retinaX) pushRay(items, ctx, camera, [[retinaX, atRetinaY, 0], [focusX, 0, 0]], c, { dashed: true, width: 1.1 });
        pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.3 + n * 0.25) % 1), c);
      }
      pushSphere3D(items, ctx, camera, [focusX, 0, 0], 3, p.accent, { glowColor: p.accent, glowRadiusScale: 2.5, zBias: -10 });
      const msg = phase === 0 ? 'Foco na retina' : showMyope ? (corrected ? 'Míope corrigido' : 'Foco antes da retina') : corrected ? 'Hipermétrope corrigido' : 'Foco depois da retina';
      addLabel(msg, [0, -52, 30], p.accent);
      anchor = [focusX, 0, 0];
    } else {
      pushOpticalBench(items, ctx, camera, -116, 116, floorY, p);
      if (alt) {
        // Luneta: objetiva f = 100 cm (140 u) em −80; ocular f = 5 cm (7 u) em 67.
        const xo = -80, xf = 60, xe = 67;
        pushThinLens(items, ctx, camera, xo, 40, true, p);
        pushThinLens(items, ctx, camera, xe, 18, true, p);
        const imgY = -140 * Math.tan(2 * DEG);
        const out = [xe - xf, -imgY];
        const ol = Math.hypot(out[0], out[1]);
        for (const [n, y] of [26, 0, -26].entries()) {
          const startX = -114;
          const startY = y + (xo - startX) * Math.tan(2 * DEG);
          const slope = (imgY - y) / (xf - xo);
          const yE = imgY + slope * (xe - xf);
          const end: Vec3 = [xe + (out[0] / ol) * 60, yE + (out[1] / ol) * 60, 0];
          const pts: Vec3[] = [[startX, startY, 0], [xo, y, 0], [xe, yE, 0], end];
          pushRay(items, ctx, camera, pts, [p.ray, p.ray2, p.ray3][n]);
          pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.25 + n * 0.33) % 1), p.ray);
        }
        pushAxisMark(items, ctx, camera, xf, p.accent);
        addLabel('Objetiva 100 cm', [xo, 52, 0], p.glass, 10.5);
        addLabel('Ocular 5 cm', [xe + 4, 30, 0], p.glass, 10.5);
        addLabel('G = 20×', [90, 50, 0], p.accent, 12);
        anchor = [xf, imgY, 0];
      } else {
        // Microscópio: objetiva f = 4 u em −70 (objeto a 4,2 u → imagem 20× em 14); ocular em 40.
        const xObj = -70, xOc = 40;
        pushThinLens(items, ctx, camera, xObj, 16, true, p);
        // A imagem intermediária fica a −44 e os raios chegam à ocular perto de −58: com meia altura 34,
        // eles se dobravam no vazio, fora da lente.
        if (phase >= 1) pushThinLens(items, ctx, camera, xOc, 64, true, p);
        const ho = 2.2, xo = xObj - 4.2, xi = xObj + 84, hi = -20 * ho;
        pushVectorArrow3D(items, ctx, camera, [xo, 0, 0], [xo, ho, 0], p.object, { width: 3 });
        pushVectorArrow3D(items, ctx, camera, [xi, 0, 0], [xi, hi, 0], p.image, { width: 3.4, alpha: phase === 3 ? 0.6 : 1 });
        for (const [n, yh] of [ho, 0].entries()) {
          const dir = [xi - xObj, hi - yh];
          const pts: Vec3[] = [[xo, ho, 0], [xObj, yh, 0], [xi, hi, 0]];
          if (phase >= 1) {
            // Na ocular, os raios saem divergindo como se viessem da imagem final, muito à esquerda.
            const k = (xOc - xObj) / dir[0];
            const atOc: Vec3 = [xOc, yh + dir[1] * k, 0];
            pts.push(atOc);
            const far: Vec3 = [xOc - 560, hi * 10, 0];
            const v = [atOc[0] - far[0], atOc[1] - far[1]];
            const vl = Math.hypot(v[0], v[1]);
            pts.push([xOc + (v[0] / vl) * 70, atOc[1] + (v[1] / vl) * 70, 0]);
            pushRay(items, ctx, camera, [atOc, [atOc[0] - (v[0] / vl) * 60, atOc[1] - (v[1] / vl) * 60, 0]], p.guide, { dashed: true, width: 1.1, alpha: 0.7 });
          }
          pushRay(items, ctx, camera, pts, [p.ray, p.ray2][n]);
          pushPhoton(items, ctx, camera, alongPath(pts, (t * 0.3 + n * 0.5) % 1), p.ray);
        }
        if (phase >= 1) {
          const eye: Vec3 = [104, -14, 0];
          pushSphere3D(items, ctx, camera, eye, 7, p.eye);
        }
        addLabel('Objetiva', [xObj, 26, 0], p.glass, 10.5);
        if (phase >= 1) addLabel('Ocular', [xOc, 74, 0], p.glass, 10.5);
        const msg = phase === 0 ? '20×, real e invertida' : phase === 1 ? 'Ocular: lupa de 10×' : phase === 2 || phase === 4 ? '20 × 10 = 200×' : 'Final: virtual, invertida';
        addLabel(msg, [xi, hi - 14, 0], p.image);
        anchor = phase === 0 ? [xi, hi / 2, 0] : phase === 1 ? [xOc, 0, 0] : [xi, hi, 0];
      }
    }

    finish(anchor, hotspot);
  };
}
