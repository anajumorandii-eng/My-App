import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { alongPath, beginQ5Scene, drawShadowRect, pushBox, resetCycle } from './chemistryQ5Kit';
import { F5_PALETA, barFieldDir, barMagnetLine, circlePoints, dipoleLine, type F5Paleta } from './physicsF5Kit';
import type { PhysicsMagnetismKey } from './physicsMagnetismChapters';
import {
  hexRgba, paintFloorGrid, pushPolyline3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D dos cinco capítulos de eletromagnetismo do Bloco F5:
 * ímãs (`imas`), campo de corrente (`campoCorrente`), força em carga
 * (`forcaCarga`), força em fio (`forcaFio`) e geradores (`geradores`).
 */

/** μ₀/2π no vácuo, em T·m/A: o 2 × 10⁻⁷ das fórmulas de vestibular. */
export const MU0_OVER_2PI = 2e-7;
export const MU0 = 4 * Math.PI * 1e-7;
export const PROTON = { q: 1.6e-19, m: 1.67e-27 } as const;
export const ELECTRON = { q: 1.6e-19, m: 9.1e-31 } as const;

/** Campo do fio reto longo: B = μ₀i / 2πd. */
export const wireField = (i: number, d: number) => (MU0_OVER_2PI * i) / d;
/** Campo no centro da espira circular: B = μ₀i / 2R. */
export const loopField = (i: number, r: number) => (MU0 * i) / (2 * r);
/** Campo no interior do solenoide: B = μ₀ · n · i, com n em espiras por metro. */
export const solenoidField = (n: number, i: number) => MU0 * n * i;
/** Campo no ponto médio de dois fios paralelos, com correntes no mesmo sentido ou opostas. */
export const midpointField = (i1: number, i2: number, d: number, sameSense: boolean) => {
  const b1 = wireField(i1, d / 2), b2 = wireField(i2, d / 2);
  return sameSense ? Math.abs(b2 - b1) : b1 + b2;
};
/** Força de Lorentz: F = q · v · B · sen θ. */
export const lorentzForce = (q: number, v: number, b: number, thetaDeg = 90) => q * v * b * Math.sin((thetaDeg * Math.PI) / 180);
/** Raio da trajetória circular: R = mv / qB. */
export const cyclotronRadius = (m: number, v: number, q: number, b: number) => (m * v) / (q * b);
/** Período do movimento circular, independente de v: T = 2πm / qB. */
export const cyclotronPeriod = (m: number, q: number, b: number) => (2 * Math.PI * m) / (q * b);
/** Força num fio: F = B · i · L · sen θ. */
export const wireForce = (b: number, i: number, l: number, thetaDeg = 90) => b * i * l * Math.sin((thetaDeg * Math.PI) / 180);
/** Força por metro entre fios paralelos: F/L = μ₀ i₁ i₂ / 2πd. */
export const parallelForcePerLength = (i1: number, i2: number, d: number) => (MU0_OVER_2PI * i1 * i2) / d;
/** Transformador ideal: U₂ = U₁ · N₂/N₁. */
export const transformerVoltage = (u1: number, n1: number, n2: number) => (u1 * n2) / n1;

export function physicsMagnetismMetricsAt(
  key: PhysicsMagnetismKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  if (key === 'imas') return { primaryCoord: u, secondaryValue: alt ? 5e-5 : 1, tertiaryValue: phase === 1 ? 2 : 1 };
  if (key === 'campoCorrente') {
    const b = phase === 0 ? wireField(5, 0.1) : phase === 1 ? wireField(5, 0.2) : phase === 2 ? loopField(5, 0.1) : midpointField(5, 8, 0.2, !alt);
    return { primaryCoord: u, secondaryValue: b, tertiaryValue: alt ? 1 : 0 };
  }
  if (key === 'forcaCarga') {
    const part = alt ? ELECTRON : PROTON;
    return { primaryCoord: u, secondaryValue: phase === 1 ? 0 : lorentzForce(part.q, 2e6, 0.5), tertiaryValue: cyclotronRadius(part.m, 2e6, part.q, 0.5) };
  }
  if (key === 'forcaFio') {
    const f = phase === 0 ? wireForce(0.3, 5, 2) : phase === 1 ? wireForce(0.3, 5, 2, 30) : parallelForcePerLength(5, 8, 0.2);
    return { primaryCoord: u, secondaryValue: f, tertiaryValue: phase === 3 ? -1 : 1 };
  }
  return { primaryCoord: u, secondaryValue: alt ? 0 : transformerVoltage(110, 200, 1000), tertiaryValue: Math.sin(elapsed * 2.4) };
}

type Items = RenderItem3D[];

/** Ímã em barra ao longo de x: metade norte vermelha, metade sul azul. */
function pushBarMagnet(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, p: F5Paleta, cx: number, cy: number, len: number, northRight: boolean, cz = 0) {
  const half = len / 2;
  pushBox(items, ctx, camera, [cx + (northRight ? half / 2 : -half / 2), cy, cz], [half, 18, 18], p.north);
  pushBox(items, ctx, camera, [cx + (northRight ? -half / 2 : half / 2), cy, cz], [half, 18, 18], p.south);
}

/** Linhas de campo de um ímã, com marcadores andando do norte para o sul. */
function pushMagnetLines(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, p: F5Paleta, cx: number, len: number, t: number, northRight: boolean, angles = [0.5, 1.0, 1.55], phis = [Math.PI / 2, Math.PI * 1.5, 0, Math.PI]) {
  const half = len / 2 - 4;
  const northX = northRight ? half : -half;
  let n = 0;
  for (const ang of angles) for (const phi of phis) {
    const line = barMagnetLine(0, 0, northX, -northX, ang, phi).map(([x, y, z]) => [x + cx, y, z] as Vec3);
    if (line.length < 3) continue;
    pushPolyline3D(items, ctx, camera, line, hexRgba(p.field, phi === 0 || phi === Math.PI ? 0.4 : 0.8), { width: 1.4, zBias: 6 });
    pushSphere3D(items, ctx, camera, alongPath(line, (t * 0.22 + n * 0.13) % 1), 2.2, p.field, { glowColor: p.field, glowRadiusScale: 2 });
    n++;
  }
}

/** Bússola: disco e agulha alinhada a `dir` (ponta norte vermelha). */
function pushCompass(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, p: F5Paleta, at: Vec3, dir: Vec3) {
  const ring = circlePoints(at, 8, 'xz', 18);
  pushShadedFace(items, ctx, camera, ring, p.metal, { alpha: 0.5, zBias: 4 });
  const flat: Vec3 = [dir[0], 0, dir[2]];
  const l = Math.hypot(flat[0], flat[2]) || 1;
  const d: Vec3 = [(flat[0] / l) * 7, 0, (flat[2] / l) * 7];
  pushPolyline3D(items, ctx, camera, [[at[0] - d[0], at[1] + 1, at[2] - d[2]], at], p.south, { width: 3, zBias: -2 });
  pushPolyline3D(items, ctx, camera, [at, [at[0] + d[0], at[1] + 1, at[2] + d[2]]], p.north, { width: 3, zBias: -2 });
}

/** Fio vertical com seta de corrente e anéis de campo girando pela regra da mão direita. */
function pushWireWithRings(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, p: F5Paleta, x: number, up: boolean, radii: number[], t: number, yLo = -56, yHi = 72) {
  pushPolyline3D(items, ctx, camera, [[x, yLo, 0], [x, yHi, 0]], p.wire, { width: 5 });
  const k = (t * 0.6) % 1;
  const yArrow = yLo + 20 + k * (yHi - yLo - 40);
  pushVectorArrow3D(items, ctx, camera, [x, up ? yArrow - 12 : yArrow + 12, 0], [x, up ? yArrow + 12 : yArrow - 12, 0], p.current, { width: 3 });
  for (const r of radii) {
    for (const y of [-14, 30]) {
      const ring = circlePoints([x, y, 0], r, 'xz', 30);
      pushPolyline3D(items, ctx, camera, ring, hexRgba(p.field, 0.7), { width: 1.3, zBias: 6 });
      // Corrente para cima: anti-horário visto de cima (de +y para −y), que em xz é o sentido de +x para −z.
      const s = ((t * 0.18 * (40 / r)) % 1) * (up ? -1 : 1);
      const a = s * Math.PI * 2;
      pushSphere3D(items, ctx, camera, [x + Math.cos(a) * r, y, 0 + Math.sin(a) * r], 2.2, p.field, { glowColor: p.field, glowRadiusScale: 2 });
    }
  }
}

export function makePhysicsMagnetismPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: PhysicsMagnetismKey,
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

    if (kind === 'imas') {
      if (alt) {
        // Terra: eixo geográfico vertical, dipolo inclinado ~11° e apontando para o sul geográfico.
        const tilt = (11 * Math.PI) / 180;
        pushSphere3D(items, ctx, camera, [0, 4, 0], 40, p.earth, { zBias: 0 });
        pushPolyline3D(items, ctx, camera, [[0, -50, 0], [0, 58, 0]], hexRgba(p.guide, 0.6), { width: 1.2, dashed: true });
        for (const k of [70, 100]) for (const phi of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
          // Linha de dipolo construída ao longo de x e girada para o eixo magnético.
          const line = dipoleLine([0, 0, 0], k, phi, -1).map(([x, y, z]) => {
            const ca = Math.cos(Math.PI / 2 - tilt), sa = Math.sin(Math.PI / 2 - tilt);
            return [x * ca - y * sa, 4 + x * sa + y * ca, z] as Vec3;
          });
          pushPolyline3D(items, ctx, camera, line, hexRgba(p.field, 0.7), { width: 1.3, zBias: 8 });
          pushSphere3D(items, ctx, camera, alongPath(line, (t * 0.18 + k * 0.01 + phi) % 1), 2.2, p.field, { glowColor: p.field, glowRadiusScale: 2 });
        }
        pushCompass(items, ctx, camera, p, [30, 34, 22], [0, 0, -1]);
        addLabel('N geográfico', [0, 60, 0], p.guide, 10.5);
        addLabel('S magnético', [-30, 48, 0], p.south, 10.5);
        addLabel('S geográfico', [0, -44, 26], p.guide, 10.5);
        anchor = [0, 44, 0];
      } else if (phase === 1) {
        const gap = 6 + 14 * smoothStep(u);
        pushBarMagnet(items, ctx, camera, p, -26 - gap, 0, 52, true);
        pushBarMagnet(items, ctx, camera, p, 26 + gap, 0, 52, true);
        pushMagnetLines(items, ctx, camera, p, -26 - gap, 52, t, true, [0.6, 1.3], [Math.PI / 2, Math.PI * 1.5]);
        pushMagnetLines(items, ctx, camera, p, 26 + gap, 52, t, true, [0.6, 1.3], [Math.PI / 2, Math.PI * 1.5]);
        addLabel('S', [-52 - gap + 10, 18, 0], p.south, 12);
        addLabel('N', [-gap - 10, 18, 0], p.north, 12);
        addLabel('S', [gap + 10, 18, 0], p.south, 12);
        addLabel('N', [52 + gap - 10, 18, 0], p.north, 12);
        anchor = [0, 0, 10];
      } else if (phase === 3) {
        const push = 10 + 6 * Math.sin(t * 2);
        pushBarMagnet(items, ctx, camera, p, -40 - push, 0, 60, true);
        pushBarMagnet(items, ctx, camera, p, 40 + push, 0, 60, false);
        // Entre polos iguais as linhas se desviam: aqui, arcos que saem dos dois nortes e abrem para cima e para baixo.
        for (const s of [1, -1]) for (const k of [0, 1, 2]) {
          const y0 = s * (4 + k * 5);
          pushPolyline3D(items, ctx, camera, [[-10 - push, y0, 0], [-4, y0 + s * (14 + k * 12), 0], [-2, y0 + s * (40 + k * 10), 0]], hexRgba(p.field, 0.75), { width: 1.4 });
          pushPolyline3D(items, ctx, camera, [[10 + push, y0, 0], [4, y0 + s * (14 + k * 12), 0], [2, y0 + s * (40 + k * 10), 0]], hexRgba(p.field, 0.75), { width: 1.4 });
        }
        pushVectorArrow3D(items, ctx, camera, [-20 - push, -22, 0], [-48 - push, -22, 0], p.force, { width: 3 });
        pushVectorArrow3D(items, ctx, camera, [20 + push, -22, 0], [48 + push, -22, 0], p.force, { width: 3 });
        addLabel('N  N', [0, 30, 0], p.north, 12);
        addLabel('Repulsão', [0, -32, 0], p.force);
        anchor = [0, 10, 0];
      } else {
        pushBarMagnet(items, ctx, camera, p, 0, 0, 80, true);
        pushMagnetLines(items, ctx, camera, p, 0, 80, t, true);
        addLabel('N', [32, 18, 0], p.north, 13);
        addLabel('S', [-32, 18, 0], p.south, 13);
        if (phase === 2 || phase === 4) {
          const spots: Vec3[] = [[0, 38, 30], [60, 24, 24], [-60, 24, 24], [84, -4, 30], [-84, -4, 30], [0, -40, 30]];
          for (const s of spots) pushCompass(items, ctx, camera, p, s, barFieldDir(s, 36, -36));
        }
        anchor = phase === 2 ? [60, 24, 24] : [0, 0, 0];
      }
      drawShadowRect(ctx, camera, 0, floorY, 70, 30, tema);
    } else if (kind === 'campoCorrente') {
      if (phase <= 1) {
        const d = phase === 0 ? 30 : 60;
        pushWireWithRings(items, ctx, camera, p, -10, true, [20, 40, 60], t);
        const probe: Vec3 = [-10 + d, 30, 0];
        pushSphere3D(items, ctx, camera, probe, 3, p.accent);
        // B no ponto: tangente ao anel, para −z com a corrente para cima e o ponto em +x.
        const len = phase === 0 ? 34 : 17;
        pushVectorArrow3D(items, ctx, camera, probe, [probe[0], probe[1], probe[2] - len], p.field, { width: 3.4 });
        pushPolyline3D(items, ctx, camera, [[-10, 30, 0], probe], hexRgba(p.guide, 0.7), { width: 1.2, dashed: true });
        addLabel(phase === 0 ? 'd = 10 cm' : 'd = 20 cm', [-10 + d / 2, 40, 0], p.guide, 10.5);
        addLabel(phase === 0 ? 'B = 1×10⁻⁵ T' : 'B = 5×10⁻⁶ T', [probe[0] + 18, probe[1] - 18, -len], p.field);
        addLabel('i = 5 A', [-10, 84, 0], p.current);
        anchor = probe;
      } else if (phase === 2) {
        // Espira no plano yz: o campo no centro aponta ao longo de +x.
        const loop = circlePoints([40, 10, 0], 34, 'yz', 40);
        pushPolyline3D(items, ctx, camera, loop, p.wire, { width: 5 });
        pushSphere3D(items, ctx, camera, alongPath(loop, (t * 0.25) % 1), 3, p.current, { glowColor: p.current });
        pushVectorArrow3D(items, ctx, camera, [16, 10, 0], [74, 10, 0], p.field, { width: 3.6 });
        for (const r of [14, 24]) for (const s of [1, -1]) {
          pushPolyline3D(items, ctx, camera, [[-10, 10 + s * r * 1.6, 0], [18, 10 + s * r, 0], [40, 10 + s * r * 0.55, 0], [62, 10 + s * r, 0], [90, 10 + s * r * 1.6, 0]], hexRgba(p.field, 0.6), { width: 1.2 });
        }
        // Solenoide ao lado: hélice de fio e campo interno uniforme.
        const helix: Vec3[] = [];
        for (let i = 0; i <= 160; i++) { const a = (i / 160) * Math.PI * 2 * 8; helix.push([-112 + (i / 160) * 70, 10 + Math.cos(a) * 18, Math.sin(a) * 18]); }
        pushPolyline3D(items, ctx, camera, helix, p.coil, { width: 2.2 });
        for (const y of [4, 16]) pushVectorArrow3D(items, ctx, camera, [-108, y, 0], [-46, y, 0], p.field, { width: 2.2, alpha: 0.85 });
        addLabel('B ≈ 3,1×10⁻⁵ T', [40, 58, 0], p.field);
        addLabel('Solenoide', [-77, 40, 0], p.coil, 10.5);
        anchor = [40, 10, 0];
      } else {
        // Dois fios a 20 cm (120 unidades); ponto médio em x = 0.
        const opposite = alt;
        pushWireWithRings(items, ctx, camera, p, -60, true, [18, 36], t);
        pushWireWithRings(items, ctx, camera, p, 60, !opposite, [18, 36], t);
        const mid: Vec3 = [0, 30, 0];
        pushSphere3D(items, ctx, camera, mid, 3, p.accent);
        const b1 = 20, b2 = 32;
        // Fio da esquerda (para cima) dá −z no meio; o da direita dá +z se a corrente sobe, −z se desce.
        pushVectorArrow3D(items, ctx, camera, [mid[0] - 6, mid[1], 0], [mid[0] - 6, mid[1], -b1], p.south, { width: 3 });
        pushVectorArrow3D(items, ctx, camera, [mid[0] + 6, mid[1], 0], [mid[0] + 6, mid[1], opposite ? -b2 : b2], p.north, { width: 3 });
        const res = opposite ? -(b1 + b2) : b2 - b1;
        pushVectorArrow3D(items, ctx, camera, [0, mid[1] - 14, 0], [0, mid[1] - 14, res], p.field, { width: 4 });
        addLabel('5 A', [-60, 84, 0], p.current);
        addLabel('8 A', [60, 84, 0], p.current);
        addLabel(opposite ? 'B = 2,6×10⁻⁵ T' : 'B = 6×10⁻⁶ T', [0, -12, 30], p.field);
        addLabel('20 cm', [0, -40, 0], p.guide, 10.5);
        pushPolyline3D(items, ctx, camera, [[-60, -32, 0], [60, -32, 0]], hexRgba(p.guide, 0.6), { width: 1.2, dashed: true });
        anchor = mid;
      }
    } else if (kind === 'forcaCarga') {
      // Campo uniforme vertical (+y): grade de setas fininhas.
      for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
        pushVectorArrow3D(items, ctx, camera, [i * 46, floorY + 12, j * 40], [i * 46, floorY + 30, j * 40], p.field, { width: 1.6, alpha: 0.6 });
      }
      addLabel('B = 0,5 T', [-96, floorY + 40, -40], p.field, 10.5);
      const center: Vec3 = [0, 10, 0];
      const electron = alt;
      const r = electron ? 9 : 48;
      const dir = electron ? -1 : 1;
      if (phase === 1) {
        const y = -40 + ((t * 30) % 100);
        pushPolyline3D(items, ctx, camera, [[0, -40, 0], [0, 64, 0]], hexRgba(p.proton, 0.5), { width: 1.6, dashed: true });
        pushSphere3D(items, ctx, camera, [0, y, 0], 4.5, p.proton, { glowColor: p.proton });
        pushVectorArrow3D(items, ctx, camera, [8, y, 0], [8, y + 24, 0], p.velocity, { width: 3 });
        addLabel('F = 0', [24, y + 8, 0], p.force, 12);
        anchor = [0, y, 0];
      } else {
        const helix = phase === 3;
        const omega = 1.1;
        const a = dir * t * omega;
        const pitch = helix ? ((t * 10) % 80) - 34 : 0;
        const pos: Vec3 = [center[0] + Math.cos(a) * r, center[1] + pitch, center[2] + Math.sin(a) * r];
        // Rastro: a volta inteira (círculo) ou as espiras (hélice).
        if (helix) {
          const trail: Vec3[] = [];
          for (let i = 0; i <= 120; i++) { const b = (i / 120) * Math.PI * 4; trail.push([Math.cos(b * dir) * r, -34 + (i / 120) * 80, Math.sin(b * dir) * r]); }
          pushPolyline3D(items, ctx, camera, trail, hexRgba(p.proton, 0.5), { width: 1.6 });
        } else {
          pushPolyline3D(items, ctx, camera, circlePoints(center, r, 'xz', 48), hexRgba(electron ? p.electron : p.proton, 0.55), { width: 1.6 });
        }
        pushSphere3D(items, ctx, camera, pos, electron ? 3 : 4.5, electron ? p.electron : p.proton, { glowColor: electron ? p.electron : p.proton });
        // v tangente; F aponta para o centro.
        const tan: Vec3 = [-Math.sin(a) * dir, 0, Math.cos(a) * dir];
        const toC: Vec3 = [-Math.cos(a), 0, -Math.sin(a)];
        if (!electron) {
          pushVectorArrow3D(items, ctx, camera, pos, [pos[0] + tan[0] * 30, pos[1] + (helix ? 8 : 0), pos[2] + tan[2] * 30], p.velocity, { width: 3 });
          pushVectorArrow3D(items, ctx, camera, pos, [pos[0] + toC[0] * 24, pos[1], pos[2] + toC[2] * 24], p.force, { width: 3 });
        }
        if (phase === 0) {
          addLabel('v', [pos[0] + tan[0] * 36, pos[1] + 6, pos[2] + tan[2] * 36], p.velocity, 12);
          addLabel('F', [pos[0] + toC[0] * 30, pos[1] - 6, pos[2] + toC[2] * 30], p.force, 12);
        }
        if (phase === 2 || (phase === 4 && !electron)) addLabel('R ≈ 4,2 cm', [0, 18, 0], p.proton);
        if (electron) addLabel('R ≈ 0,023 mm (ampliado)', [0, 30, 0], p.electron, 10.5);
        if (helix) addLabel('Hélice ao longo de B', [0, 62, 0], p.proton, 10.5);
        anchor = pos;
      }
    } else if (kind === 'forcaFio') {
      if (phase <= 3) {
        if (phase <= 1) {
          // Polos: norte em cima, sul embaixo → B para −y.
          pushBox(items, ctx, camera, [0, 64, 0], [130, 16, 60], p.north);
          pushBox(items, ctx, camera, [0, -40, 0], [130, 16, 60], p.south);
          for (const x of [-48, -16, 16, 48]) pushVectorArrow3D(items, ctx, camera, [x, 52, -22], [x, -24, -22], p.field, { width: 1.4, alpha: 0.55 });
          const ang = phase === 1 ? Math.PI / 6 : Math.PI / 2;
          // Fio no plano xy, fazendo `ang` com B (que aponta para −y).
          const half = 56;
          const dirW: Vec3 = [Math.sin(ang), -Math.cos(ang), 0];
          const a: Vec3 = [-dirW[0] * half, 12 - dirW[1] * half, 0];
          const b: Vec3 = [dirW[0] * half, 12 + dirW[1] * half, 0];
          pushPolyline3D(items, ctx, camera, [a, b], p.wire, { width: 5 });
          const k = (t * 0.5) % 1;
          pushSphere3D(items, ctx, camera, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0], 3, p.current, { glowColor: p.current });
          // F = i L × B: (+x) × (−y) = −z. A seta já apontou para +z, o contrário da regra da mão direita.
          const fLen = phase === 1 ? 18 : 36;
          const wob = 3 * Math.sin(t * 3);
          pushVectorArrow3D(items, ctx, camera, [0, 12, 0], [0, 12, -(fLen + wob)], p.force, { width: 4 });
          addLabel(phase === 1 ? 'F = 1,5 N' : 'F = 3 N', [0, 26, -(fLen + 8)], p.force, 12);
          // Na ponta de baixo o rótulo caía sobre o polo sul; ao lado do fio, entre os polos, fica livre.
          addLabel(phase === 1 ? '30° com B' : 'L = 2 m · 5 A', phase === 1 ? [64, 0, 0] : [b[0], b[1] + 12, 0], p.wire, 10.5);
          addLabel('B = 0,3 T', [-82, 30, -22], p.field, 10.5);
          anchor = [0, 12, 0];
        } else {
          const repel = phase === 3;
          const bow = (repel ? 1 : -1) * 6 * smoothStep(u);
          for (const s of [-1, 1]) {
            const z0 = s * 28;
            const pts: Vec3[] = [];
            for (let i = 0; i <= 20; i++) { const x = -90 + i * 9; const bend = Math.sin((i / 20) * Math.PI); pts.push([x, 10, z0 + s * bow * bend]); }
            pushPolyline3D(items, ctx, camera, pts, p.wire, { width: 5 });
            const goesRight = s === -1 || !repel;
            const k = (t * 0.45) % 1;
            const xx = goesRight ? -80 + 160 * k : 80 - 160 * k;
            pushVectorArrow3D(items, ctx, camera, [xx - (goesRight ? 10 : -10), 22, z0], [xx + (goesRight ? 10 : -10), 22, z0], p.current, { width: 2.6 });
            pushVectorArrow3D(items, ctx, camera, [0, 10, z0 + s * bow], [0, 10, z0 + s * bow + (repel ? s : -s) * 20], p.force, { width: 3.4 });
          }
          addLabel('5 A · 8 A', [-90, 30, 0], p.current, 10.5);
          addLabel(repel ? 'Repelem' : 'Atraem', [0, 40, 0], p.force, 12);
          addLabel('4×10⁻⁵ N/m', [60, -10, 40], p.force);
          anchor = [0, 10, 0];
        }
      } else {
        // Motor: B ao longo de x (polos laterais), espira gira em torno de y.
        pushBox(items, ctx, camera, [-96, 10, 0], [20, 70, 50], p.north);
        pushBox(items, ctx, camera, [96, 10, 0], [20, 70, 50], p.south);
        for (const y of [-6, 26]) pushVectorArrow3D(items, ctx, camera, [-82, y, -30], [82, y, -30], p.field, { width: 1.4, alpha: 0.5 });
        const free = !alt;
        const ang = free ? t * 1.6 : (Math.PI / 2) * Math.cos(t * 2.2) * Math.exp(-((t % 6) * 0.5));
        const w = 40, h = 30;
        const c = Math.cos(ang), s = Math.sin(ang);
        const P = (lx: number, y: number): Vec3 => [lx * s, 10 + y, lx * c];
        const loop = [P(-w, -h), P(w, -h), P(w, h), P(-w, h), P(-w, -h)];
        pushPolyline3D(items, ctx, camera, loop, p.wire, { width: 4.5 });
        pushPolyline3D(items, ctx, camera, [[0, -20, 0], [0, -48, 0]], p.metal, { width: 4 });
        pushPolyline3D(items, ctx, camera, [[0, 40, 0], [0, 66, 0]], p.metal, { width: 4 });
        // Forças nos lados verticais: opostas, perpendiculares a B e ao lado.
        const sideA = P(w, 0), sideB = P(-w, 0);
        pushVectorArrow3D(items, ctx, camera, sideA, [sideA[0], sideA[1], sideA[2] + 26], p.force, { width: 3 });
        pushVectorArrow3D(items, ctx, camera, sideB, [sideB[0], sideB[1], sideB[2] - 26], p.force, { width: 3 });
        if (free) pushBox(items, ctx, camera, [0, -54, 0], [14, 10, 14], p.coil);
        addLabel(free ? 'Comutador: gira sempre' : 'Sem comutador: oscila', [0, -40, 40], p.force);
        anchor = [0, 10, 0];
      }
    } else {
      if (phase <= 2) {
        pushBox(items, ctx, camera, [-100, 6, 0], [20, 66, 50], p.north);
        pushBox(items, ctx, camera, [-14, 6, 0], [20, 66, 50], p.south);
        for (const y of [-12, 6, 24]) pushVectorArrow3D(items, ctx, camera, [-88, y, -18], [-26, y, -18], p.field, { width: 1.3, alpha: 0.55 });
        const ang = phase === 0 ? 0 : t * 2.4;
        const c = Math.cos(ang), s = Math.sin(ang);
        const w = 22, h = 22;
        const P = (lz: number, y: number): Vec3 => [-57 + lz * s, 6 + y, lz * c];
        const corners = [P(-w, -h), P(w, -h), P(w, h), P(-w, h)];
        const flux = Math.abs(c);
        pushShadedFace(items, ctx, camera, corners, p.field, { alpha: 0.12 + 0.4 * flux, strokeColor: p.wire, strokeWidth: 3.6 });
        addLabel(phase === 0 ? 'Φ máximo' : `Φ = ${(Math.cos(ang) >= 0 ? '+' : '−')}${Math.abs(Math.cos(ang)).toFixed(2).replace('.', ',')} Φmáx`, [-57, 44, 0], p.field, 10.5);
        // Gráfico da tensão (senoide) num painel atrás, com o ponto atual.
        const gx0 = 10, gx1 = 112, gy = 10;
        const pts: Vec3[] = [];
        for (let i = 0; i <= 60; i++) { const x = gx0 + (i / 60) * (gx1 - gx0); pts.push([x, gy + Math.sin((i / 60) * Math.PI * 4) * 28, -10]); }
        pushPolyline3D(items, ctx, camera, [[gx0, gy, -10], [gx1, gy, -10]], hexRgba(p.guide, 0.6), { width: 1.1 });
        if (phase >= 1) {
          const shown = phase === 2 ? pts : pts.slice(0, 1 + Math.floor(((t * 0.4) % 1) * 60));
          pushPolyline3D(items, ctx, camera, shown, p.current, { width: 2.4 });
          const ph = ((ang % (Math.PI * 4)) + Math.PI * 4) % (Math.PI * 4);
          pushSphere3D(items, ctx, camera, [gx0 + (ph / (Math.PI * 4)) * (gx1 - gx0), gy + Math.sin(ang) * 28, -10], 3.2, p.current, { glowColor: p.current });
        }
        addLabel(phase === 2 ? 'ε(t): 60 Hz' : phase === 1 ? 'ε = −ΔΦ/Δt' : 'Espira parada: ε = 0', [60, 50, -10], p.current, 11);
        // A etiqueta de toque se ancora na espira e não pode tapar a senoide,
        // que é a leitura das etapas 2 e 3.
        reserve([[gx0, gy - 30, -10], [gx1, gy + 30, -10], [gx1, gy + 46, -10]]);
        anchor = [-57, 6, 0];
      } else {
        const ac = !alt;
        // Núcleo de ferro retangular (4 barras) com primário à esquerda e secundário à direita.
        pushBox(items, ctx, camera, [-56, 10, 0], [16, 90, 16], p.iron);
        pushBox(items, ctx, camera, [56, 10, 0], [16, 90, 16], p.iron);
        pushBox(items, ctx, camera, [0, 63, 0], [128, 16, 16], p.iron);
        pushBox(items, ctx, camera, [0, -43, 0], [128, 16, 16], p.iron);
        const coil = (x: number, turns: number, color: string) => {
          const pts: Vec3[] = [];
          const n = turns * 12;
          for (let i = 0; i <= n; i++) { const a = (i / 12) * Math.PI * 2; pts.push([x + Math.cos(a) * 13, -22 + (i / n) * 64, Math.sin(a) * 13]); }
          pushPolyline3D(items, ctx, camera, pts, color, { width: 2 });
        };
        coil(-56, 4, p.coil);
        coil(56, 12, p.coil);
        // Fluxo andando pelo núcleo: só se a corrente for alternada ele varia e circula.
        const path: Vec3[] = [[-56, -43, 10], [-56, 63, 10], [56, 63, 10], [56, -43, 10], [-56, -43, 10]];
        const amp = ac ? Math.sin(t * 2.4) : 1;
        for (let i = 0; i < 8; i++) {
          const s = ac ? (i / 8 + t * 0.12 * Math.sign(amp || 1)) % 1 : i / 8;
          pushSphere3D(items, ctx, camera, alongPath(path, (s + 1) % 1), 2.6, p.field, { alpha: ac ? 0.35 + 0.65 * Math.abs(amp) : 0.45, glowColor: p.field, glowRadiusScale: 2 });
        }
        addLabel('110 V · 200 espiras', [-60, -66, 30], p.coil, 10.5);
        addLabel(ac ? '550 V · 1.000 espiras' : '0 V · 1.000 espiras', [64, -66, 30], ac ? p.current : p.alert, 10.5);
        addLabel(ac ? 'Fluxo variável' : 'Fluxo constante', [0, 86, 0], p.field, 10.5);
        anchor = [56, 10, 14];
      }
    }

    finish(anchor, hotspot);
  };
}
