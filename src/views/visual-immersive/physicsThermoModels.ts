import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { PhysicsThermoKey } from './physicsThermoChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  shadeHex, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico do Bloco F3 (Termologia & Termodinâmica):
 * - Calor, Temperatura e Propagação (`calorTemp`)
 * - Dilatação Térmica: Linear, Furo, Bimetálica e Água (`dilatacao`)
 * - Calor Sensível e Latente (`sensivelLatente`)
 * - Gases Ideais e Transformações (`gasesIdeais`)
 * - Trabalho do Gás e Ciclo P × V (`trabalhoGas`)
 * - Primeira Lei da Termodinâmica (`primeiraLei`)
 * - Transformações Particulares (`transformacoesGas`)
 * - Máquinas Térmicas e Ciclo de Carnot (`carnot`)
 */

export interface PhysicsF36Metrics {
  /** Coordenada contínua no tempo. */
  primaryCoord: number;
  /** Grandeza canônica principal (cal, atm, J, %, m/s, dB, etc.). */
  secondaryValue: number;
  /** Grandeza complementar (ΔU, Carnot máx., λ, etc.). */
  tertiaryValue: number;
}

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; benchSide: string; glass: string;
  hot: string; warm: string; cold: string; ice: string; water: string;
  green: string; accent: string; brass: string; guide: string; grid: string;
}> = {
  noite: {
    metal: '#8ea3be', metalDark: '#485b74', bench: '#2c4263', benchSide: '#1d2d47', glass: '#c9d9f0',
    hot: '#ff6e54', warm: '#f7b24f', cold: '#5ab4ff', ice: '#a8e1ff', water: '#3b8fe0',
    green: '#8ce3b6', accent: '#f7c962', brass: '#dfb868', guide: '#c9d7f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#404e60', bench: '#8598ad', benchSide: '#64778c', glass: '#3f5368',
    hot: '#c93822', warm: '#c47510', cold: '#1a68b8', ice: '#4fa3d9', water: '#347cc4',
    green: '#1e7a52', accent: '#b86c08', brass: '#9a6d1c', guide: '#3a3026', grid: '#2a55a51c',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

function resetCycle(elapsed: number, still: boolean, travelS = 2.9, holdS = 0.85, fadeS = 0.4, stillU = 0.72) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.2;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

/** Calor total (cal) para levar m gramas de gelo (-10 °C) a água (+20 °C). */
export const totalIceToWaterCal = (massG: number) => massG * (0.5 * 10 + 80 + 1 * 20);
/** Rendimento máximo teórico de Carnot (fração 0..1) com temperaturas em Kelvin. */
export const carnotEfficiency = (tHotK: number, tColdK: number) => 1 - tColdK / tHotK;
/** Lei geral dos gases: P₂ = P₁·V₁·T₂ / (T₁·V₂). */
export const idealGasP2 = (p1: number, v1: number, t1K: number, v2: number, t2K: number) => (p1 * v1 * t2K) / (t1K * v2);

export function physicsThermoMetricsAt(
  key: PhysicsThermoKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): PhysicsF36Metrics {
  const { u } = resetCycle(elapsed, still, 2.9, 0.85, 0.4, 0.72);
  if (key === 'calorTemp') {
    const isCold = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: isCold ? 20 : 80, tertiaryValue: 50 };
  }
  if (key === 'dilatacao') {
    const isBimetal = phase === 2 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: 4.8, tertiaryValue: isBimetal ? 1 : 0 };
  }
  if (key === 'sensivelLatente') {
    const isLatent = phase === 1 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isLatent ? 16000 : totalIceToWaterCal(200), tertiaryValue: isLatent ? 0 : 20 };
  }
  if (key === 'gasesIdeais') {
    if (phase === 3) return { primaryCoord: u, secondaryValue: idealGasP2(2, 4, 300, 3, 400), tertiaryValue: 400 };
    const isIsob = phase === 2 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isIsob ? 2 : 4, tertiaryValue: isIsob ? 400 : 300 };
  }
  if (key === 'trabalhoGas') {
    const isRef = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: isRef ? -4500 : 9000, tertiaryValue: isRef ? -1 : 1 };
  }
  if (key === 'primeiraLei') {
    const isCool = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: isCool ? -200 : 300, tertiaryValue: isCool ? 0 : 200 };
  }
  if (key === 'transformacoesGas') {
    const isAdiab = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isAdiab ? 0 : 1000, tertiaryValue: isAdiab ? -500 : 0 };
  }
  // carnot
  const isIdeal = phase === 2 || (phase === 4 && scenario === 'alternate');
  return { primaryCoord: u, secondaryValue: isIdeal ? carnotEfficiency(500, 300) * 100 : 35, tertiaryValue: isIdeal ? 400 : 350 };
}

function fitCamera(stage: StageRect, probePts: readonly Vec3[], rot: number, tilt: number, zoom: number): Camera3D {
  const probeCam: Camera3D = { cx: 0, cy: 0, scale: 1, rotation: rot, tilt, distance: 880 };
  const projected = probePts.map(p => project3D(p, probeCam));
  const minPx = Math.min(...projected.map(p => p.x));
  const maxPx = Math.max(...projected.map(p => p.x));
  const minPy = Math.min(...projected.map(p => p.y));
  const maxPy = Math.max(...projected.map(p => p.y));
  const spanX = Math.max(120, maxPx - minPx);
  const spanY = Math.max(110, maxPy - minPy);
  const stageW = stage.right - stage.left;
  const stageH = stage.bottom - stage.top;
  const fitScale = Math.min((stageW * 0.9) / spanX, (stageH * 0.9) / spanY) * (0.94 + (zoom - 1) * 0.5);
  return {
    cx: (stage.left + stage.right) / 2 - ((minPx + maxPx) / 2) * fitScale,
    cy: (stage.top + stage.bottom) / 2 - ((minPy + maxPy) / 2) * fitScale,
    scale: fitScale,
    rotation: rot,
    tilt,
    distance: 880,
  };
}

const boxCorners = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Vec3[] => [
  [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
  [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
];

export function makePhysicsThermoPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: PhysicsThermoKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, pal, tema, elapsed, still, mobile, zoom } = frame;
    const cor = PALETA[tema];
    paintBackdrop(frame, particles);

    if (frame.changed) phaseStart = elapsed;
    const localElapsed = Math.max(0, elapsed - phaseStart);
    const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.24) * 0.055);
    const tilt = frame.tilt;

    const items: RenderItem3D[] = [];
    const labels: (() => void)[] = [];
    const canvasObstacles: OverlayBox[] = [];

    const addLabel = (text: string, worldPos: Vec3, color: string, camera: Camera3D, alpha = 1) => {
      const p = project3D(worldPos, camera);
      labels.push(() => {
        writeCanvasLabel(ctx, text, p.x, p.y, {
          color, haloColor: pal.fundo, bounds: stage, alpha,
          font: mobile ? '700 11.5px Inter, Arial, sans-serif' : '700 12.5px Inter, Arial, sans-serif',
          obstacles: canvasObstacles,
        });
      });
    };

    const registerBox = (pts: readonly Vec3[], camera: Camera3D, pad = 6) => {
      const s = pts.map(p => project3D(p, camera));
      const x0 = Math.min(...s.map(p => p.x)) - pad;
      const y0 = Math.min(...s.map(p => p.y)) - pad;
      const x1 = Math.max(...s.map(p => p.x)) + pad;
      const y1 = Math.max(...s.map(p => p.y)) + pad;
      canvasObstacles.push({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 });
    };

    const baseY = -56;
    const camera: Camera3D = fitCamera(stage, [[-104, -68, -42], [104, -68, 42], [-104, 82, 42], [104, 82, -42]], rot, tilt, zoom);
    let hotspotAnchor: Vec3 = [0, 12, 0];

    const pushBench = (halfW = 98, halfD = 34) => {
      paintFloorGrid(ctx, camera, { xMin: -halfW - 14, xMax: halfW + 14, zMin: -halfD - 14, zMax: halfD + 14, y: baseY - 8 }, cor.grid);
      paintGroundShadow(ctx, camera, [[-halfW, baseY - 7, -halfD], [halfW, baseY - 7, -halfD], [halfW, baseY - 7, halfD], [-halfW, baseY - 7, halfD]], tema);
      pushOrientedBox(items, ctx, camera, [0, baseY - 7, 0], UX, UY, UZ, halfW * 2, 7, halfD * 2,
        { top: cor.bench, front: cor.benchSide, side: shadeHex(cor.benchSide, -0.18) }, { zBias: 24 });
    };

    /** Cilindro translúcido de gás com pistão móvel e partículas agitadas em 3D! */
    const pushCylinder = (
      cx: number, halfW: number, wallH: number, pistonH: number, speed: number,
      partColor: string, options?: { flame?: boolean; ice?: boolean; insulated?: boolean; locked?: boolean },
    ) => {
      const c = boxCorners(cx - halfW, cx + halfW, baseY, baseY + wallH, -22, 22);
      const opt = { width: options?.insulated ? 3.2 : 1.7, zBias: -30 };
      const wallCol = options?.insulated ? cor.warm : cor.glass;
      pushPolyline3D(items, ctx, camera, [c[0], c[1], c[2], c[3], c[0]], wallCol, opt);
      pushPolyline3D(items, ctx, camera, [c[4], c[5], c[6], c[7], c[4]], wallCol, opt);
      for (let i = 0; i < 4; i++) pushPolyline3D(items, ctx, camera, [c[i], c[i + 4]], wallCol, opt);

      // Pistão metálico na altura pistonH!
      const py = baseY + pistonH;
      pushOrientedBox(items, ctx, camera, [cx, py, 0], UX, UY, UZ, halfW * 2 - 2, 7, 42,
        { top: cor.metal, front: cor.metalDark, side: shadeHex(cor.metalDark, -0.2) }, { shininess: 0.6, zBias: -14 });
      pushOrientedBox(items, ctx, camera, [cx, py + 7, 0], UX, UY, UZ, 7, 26, 7,
        { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -14 });

      if (options?.locked) {
        pushOrientedBox(items, ctx, camera, [cx - halfW - 4, py + 2, 0], UX, UY, UZ, 10, 5, 10, { top: cor.hot, front: cor.hot, side: cor.hot }, { zBias: -24 });
        pushOrientedBox(items, ctx, camera, [cx + halfW + 4, py + 2, 0], UX, UY, UZ, 10, 5, 10, { top: cor.hot, front: cor.hot, side: cor.hot }, { zBias: -24 });
      }
      if (options?.flame) {
        for (let i = -1; i <= 1; i++) {
          const fl = Math.sin((still ? 0.5 : localElapsed * 9) + i * 2) * 2;
          pushSphere3D(items, ctx, camera, [cx + i * 16, baseY - 2 + fl, -8], 7, cor.hot, { glowColor: cor.accent, zBias: -22 });
        }
      }
      if (options?.ice) {
        pushOrientedBox(items, ctx, camera, [cx, baseY - 12, 0], UX, UY, UZ, halfW * 1.8, 6, 36,
          { top: cor.ice, front: cor.cold, side: shadeHex(cor.cold, -0.2) }, { zBias: -20 });
      }

      // 12 moléculas colidindo continuamente dentro do volume abaixo do pistão!
      const t = still ? 0.8 : localElapsed * speed;
      for (let i = 0; i < 12; i++) {
        const px = cx + Math.sin(t * (1.7 + (i % 4) * 0.4) + i * 2.1) * (halfW - 7);
        const pyM = baseY + 6 + (0.5 + 0.5 * Math.sin(t * (1.9 + (i % 3) * 0.5) + i * 1.3)) * Math.max(10, pistonH - 12);
        const pz = Math.cos(t * (1.5 + (i % 5) * 0.3) + i) * 14;
        pushSphere3D(items, ctx, camera, [px, pyM, pz], 4.2, partColor, { glowColor: partColor, zBias: -18 });
      }
      registerBox([[cx - halfW, baseY, -22], [cx + halfW, baseY + wallH, 22]], camera);
    };

    // ─────────────────────────────────────────────────────────────────────────
    // 1. CALOR, TEMPERATURA E PROPAGAÇÃO (`calorTemp`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'calorTemp') {
      pushBench(98, 34);
      const t = still ? 0.7 : localElapsed;

      if (phase === 2) {
        // Correntes de convecção em anel 3D dentro de um fluido aquecido embaixo!
        const c = boxCorners(-56, 56, baseY, baseY + 76, -22, 22);
        pushPolyline3D(items, ctx, camera, [c[0], c[1], c[2], c[3], c[0]], cor.glass, { width: 1.6, zBias: -24 });
        pushPolyline3D(items, ctx, camera, [c[4], c[5], c[6], c[7], c[4]], cor.glass, { width: 1.6, zBias: -24 });
        for (let i = 0; i < 4; i++) pushPolyline3D(items, ctx, camera, [c[i], c[i + 4]], cor.glass, { width: 1.6, zBias: -24 });
        pushSphere3D(items, ctx, camera, [0, baseY - 2, 0], 9, cor.hot, { glowColor: cor.accent, zBias: -20 });
        for (let i = 0; i < 12; i++) {
          const a = ((t * 1.3 + (i * Math.PI * 2) / 12) % (Math.PI * 2));
          const side = i < 6 ? -1 : 1;
          const px = side * (24 + Math.cos(a) * 18);
          const py = baseY + 38 + Math.sin(a) * 26;
          const hotZone = Math.sin(a) > -0.2 && Math.abs(px) < 28;
          pushSphere3D(items, ctx, camera, [px, py, 0], 5.4, hotZone ? cor.hot : cor.cold, { glowColor: hotZone ? cor.hot : cor.cold, zBias: -18 });
        }
        pushVectorArrow3D(items, ctx, camera, [0, baseY + 18, -12], [0, baseY + 60, -12], cor.hot, { width: 3.6, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [44, baseY + 58, -12], [44, baseY + 18, -12], cor.cold, { width: 3.4, zBias: -92 });
        addLabel('Quente sobe', [0, baseY + 86, 0], cor.hot, camera);
        addLabel('Frio desce', [64, baseY + 38, 0], cor.cold, camera);
        registerBox([[-58, baseY, -22], [58, baseY + 78, 22]], camera);
        hotspotAnchor = [0, baseY + 42, 0];
      } else if (phase === 3) {
        // Irradiação: Sol/fonte emitindo ondas IV cruzando o vácuo até a superfície!
        pushSphere3D(items, ctx, camera, [-66, baseY + 42, 0], 22, cor.warm, { glowColor: cor.accent, zBias: -14 });
        pushOrientedBox(items, ctx, camera, [64, baseY + 8, 0], UX, UY, UZ, 14, 64, 36,
          { top: cor.metalDark, front: cor.benchSide, side: cor.benchSide }, { zBias: -10 });
        for (const dy of [-18, 0, 18]) {
          const pts: Vec3[] = [];
          for (let i = 0; i <= 20; i++) {
            const x = -40 + (i / 20) * 96;
            pts.push([x, baseY + 42 + dy + Math.sin(x * 0.25 - t * 8) * 5, 0]);
          }
          pushPolyline3D(items, ctx, camera, pts, cor.hot, { width: 3, zBias: -24 });
        }
        addLabel('Vácuo (sem matéria)', [10, baseY + 84, 0], cor.hot, camera);
        registerBox([[-86, baseY, -20], [74, baseY + 74, 20]], camera);
        hotspotAnchor = [10, baseY + 42, 0];
      } else if (phase === 4) {
        // Comparação bloco quente (alta agitação) × bloco frio (baixa agitação)!
        const cold = scenario === 'alternate';
        const col = cold ? cor.cold : cor.hot;
        const amp = cold ? 1.8 : 7.5;
        const spd = cold ? 2.2 : 11;
        pushOrientedBox(items, ctx, camera, [0, baseY + 8, 0], UX, UY, UZ, 74, 54, 42,
          { top: col, front: shadeHex(col, -0.18), side: shadeHex(col, -0.3) }, { alpha: 0.28, zBias: 4 });
        for (let i = 0; i < 12; i++) {
          const bx = -24 + (i % 4) * 16 + Math.sin(t * spd + i * 2) * amp;
          const by = baseY + 18 + Math.floor(i / 4) * 16 + Math.cos(t * spd * 1.1 + i * 3) * amp;
          pushSphere3D(items, ctx, camera, [bx, by, ((i % 2) - 0.5) * 14], 5.6, col, { glowColor: col, zBias: -18 });
        }
        addLabel(cold ? '20 °C · vibração suave' : '80 °C · alta agitação!', [0, baseY + 74, 0], col, camera);
        registerBox([[-40, baseY, -22], [40, baseY + 66, 22]], camera);
        hotspotAnchor = [0, baseY + 42, 0];
      } else {
        // Dois blocos (Quente 80 °C + Frio 20 °C) trocando calor até o equilíbrio (50 °C)!
        const { u } = phase === 0 ? { u: 0 } : resetCycle(localElapsed, still, 3.2, 0.9, 0.4, 0.72);
        const eq = phase === 1 ? smoothStep(u) : 0;
        const cLeft = eq > 0.7 ? cor.warm : cor.hot;
        const cRight = eq > 0.7 ? cor.warm : cor.cold;
        pushOrientedBox(items, ctx, camera, [-32, baseY + 6, 0], UX, UY, UZ, 56, 48, 36,
          { top: cLeft, front: shadeHex(cLeft, -0.18), side: shadeHex(cLeft, -0.3) }, { alpha: 0.35, zBias: 2 });
        pushOrientedBox(items, ctx, camera, [32, baseY + 6, 0], UX, UY, UZ, 56, 48, 36,
          { top: cRight, front: shadeHex(cRight, -0.18), side: shadeHex(cRight, -0.3) }, { alpha: 0.35, zBias: 2 });
        for (let i = 0; i < 8; i++) {
          const ampL = 6.5 - eq * 3;
          const ampR = 1.6 + eq * 2;
          pushSphere3D(items, ctx, camera, [-50 + (i % 4) * 12 + Math.sin(t * 9 + i) * ampL, baseY + 20 + Math.floor(i / 4) * 18 + Math.cos(t * 9 + i) * ampL, 0], 5, cLeft, { zBias: -16 });
          pushSphere3D(items, ctx, camera, [14 + (i % 4) * 12 + Math.sin(t * 4 + i) * ampR, baseY + 20 + Math.floor(i / 4) * 18 + Math.cos(t * 4 + i) * ampR, 0], 5, cRight, { zBias: -16 });
        }
        if (eq < 0.85) {
          pushVectorArrow3D(items, ctx, camera, [-14, baseY + 62, 0], [18, baseY + 62, 0], cor.hot, { width: 4, zBias: -92 });
          addLabel('Calor Q →', [0, baseY + 76, 0], cor.hot, camera);
        } else {
          addLabel('Equilíbrio: 50 °C nos dois!', [0, baseY + 76, 0], cor.warm, camera);
        }
        addLabel(`${Math.round(80 - eq * 30)} °C`, [-32, baseY - 18, 0], cLeft, camera);
        addLabel(`${Math.round(20 + eq * 30)} °C`, [32, baseY - 18, 0], cRight, camera);
        registerBox([[-62, baseY, -20], [62, baseY + 64, 20]], camera);
        hotspotAnchor = [0, baseY + 40, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. DILATAÇÃO TÉRMICA (`dilatacao`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'dilatacao') {
      pushBench(98, 34);
      const { u } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.78);
      const heat = smoothStep(u);

      if (phase === 0) {
        // Barra metálica 3D crescendo +4,8 mm sobre chama!
        const barW = 108 + heat * 36;
        pushOrientedBox(items, ctx, camera, [-74 + barW / 2, baseY + 24, 0], UX, UY, UZ, barW, 14, 16,
          { top: heat > 0.5 ? cor.warm : cor.metal, front: cor.metalDark, side: cor.metalDark }, { shininess: 0.6, zBias: -12 });
        pushSphere3D(items, ctx, camera, [0, baseY + 6, 0], 8 + heat * 3, cor.hot, { glowColor: cor.accent, zBias: -16 });
        pushVectorArrow3D(items, ctx, camera, [-74 + 108, baseY + 46, 0], [-74 + barW, baseY + 46, 0], cor.hot, { width: 3.6, zBias: -92 });
        addLabel(`ΔL = +${(heat * 4.8).toFixed(1).replace('.', ',')} mm`, [38, baseY + 60, 0], cor.hot, camera);
        registerBox([[-76, baseY, -16], [76, baseY + 52, 16]], camera);
        hotspotAnchor = [-74 + barW, baseY + 34, 0];
      } else if (phase === 1 || (phase === 4 && scenario === 'primary')) {
        // Placa metálica com FURO circular que AUMENTA ao aquecer!
        const s = 1 + heat * 0.24;
        const half = 40 * s;
        const holeR = 14 * s;
        pushOrientedBox(items, ctx, camera, [0, baseY + 12, 6], UX, UY, UZ, half * 2, half * 1.4, 8,
          { top: heat > 0.4 ? cor.warm : cor.metal, front: heat > 0.4 ? cor.brass : cor.metalDark, side: cor.metalDark }, { shininess: 0.55, zBias: -8 });
        // Furo central crescendo visivelmente (disco escuro + aro dourado de expansão)!
        const cy = baseY + 12 + half * 0.7;
        pushDisc3D(items, ctx, camera, [0, cy, 1], UZ, holeR, pal.fundo, { zBias: -18 });
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          pushVectorArrow3D(items, ctx, camera, [dx * holeR * 0.6, cy + dy * holeR * 0.6, -2], [dx * (holeR + 12), cy + dy * (holeR + 12), -2], cor.hot, { width: 2.8, zBias: -90 });
        }
        addLabel('Furo DILATA junto (não encolhe!)', [0, baseY + 86, 0], cor.hot, camera);
        registerBox([[-56, baseY, -12], [56, baseY + 82, 12]], camera);
        hotspotAnchor = [0, cy, 0];
      } else if (phase === 2 || (phase === 4 && scenario === 'alternate')) {
        // Lâmina bimetálica 3D encurvando fisicamente para baixo!
        const bend = heat * 0.62;
        const topPts: Vec3[] = [];
        const botPts: Vec3[] = [];
        for (let i = 0; i <= 14; i++) {
          const f = i / 14;
          const x = -74 + f * 136;
          const drop = bend * f * f * 58;
          topPts.push([x, baseY + 46 - drop, 0]);
          botPts.push([x, baseY + 38 - drop, 0]);
        }
        pushOrientedBox(items, ctx, camera, [-78, baseY, 0], UX, UY, UZ, 12, 58, 22, { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -8 });
        pushPolyline3D(items, ctx, camera, topPts, cor.hot, { width: 6, zBias: -16 });
        pushPolyline3D(items, ctx, camera, botPts, cor.cold, { width: 6, zBias: -14 });
        addLabel('Metal topo (dilata +)', [10, baseY + 64, 0], cor.hot, camera);
        addLabel('Curva p/ menor coef.', [36, baseY + 2, 0], cor.cold, camera);
        registerBox([[-82, baseY, -14], [72, baseY + 64, 14]], camera);
        hotspotAnchor = [48, baseY + 40 - bend * 46, 0];
      } else {
        // Dilatação anômala da água: volume CAI de 0 para 4 °C e sobe depois!
        const temp = heat * 10; // 0 → 10 °C
        const vol = 1 + 0.015 * Math.pow(temp - 4, 2);
        const hCol = 28 + (vol - 1) * 120;
        pushOrientedBox(items, ctx, camera, [0, baseY + 4, 0], UX, UY, UZ, 44, hCol, 34,
          { top: cor.ice, front: cor.water, side: shadeHex(cor.water, -0.25) }, { zBias: -12 });
        addLabel(`T = ${temp.toFixed(1).replace('.', ',')} °C`, [0, baseY + hCol + 22, 0], temp < 4.5 && temp > 3.5 ? cor.green : cor.water, camera);
        addLabel('Volume mínimo em 4 °C!', [0, baseY + 86, 0], cor.green, camera);
        registerBox([[-32, baseY, -20], [32, baseY + 72, 20]], camera);
        hotspotAnchor = [0, baseY + hCol, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. CALOR SENSÍVEL E LATENTE (`sensivelLatente`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'sensivelLatente') {
      pushBench(100, 34);
      const { u } = resetCycle(localElapsed, still, 3.2, 0.9, 0.4, 0.72);
      const s = smoothStep(u);
      const isLatent = phase === 1 || (phase === 4 && scenario === 'alternate');
      const isFull = phase === 2 || phase === 3;

      // Béquer 3D à esquerda (gelo derretendo → água aquecendo) + Curva T × Q 3D à direita!
      const melt = isLatent ? s : phase === 0 ? 0 : isFull ? Math.min(1, Math.max(0, (s - 0.12) / 0.62)) : 1;
      const iceSize = 24 * (1 - melt * 0.72);
      const waterH = 12 + melt * 32;
      pushOrientedBox(items, ctx, camera, [-56, baseY + 2, 0], UX, UY, UZ, 44, waterH, 34,
        { top: cor.water, front: cor.water, side: shadeHex(cor.water, -0.25) }, { alpha: 0.45, zBias: -8 });
      if (iceSize > 5) {
        pushOrientedBox(items, ctx, camera, [-56, baseY + waterH - iceSize * 0.4, 0], UX, UY, UZ, iceSize, iceSize, iceSize,
          { top: '#eef9ff', front: cor.ice, side: cor.cold }, { shininess: 0.7, zBias: -16 });
      }
      pushSphere3D(items, ctx, camera, [-56, baseY - 2, -6], 7, cor.hot, { glowColor: cor.accent, zBias: -20 });

      // Curva 3D T × Q: (-10→0°C rampa) → (0°C patamar plano 16.000 cal!) → (0→20°C rampa)!
      const p0: Vec3 = [-16, baseY + 14, 0];
      const p1: Vec3 = [-4, baseY + 34, 0];
      const p2: Vec3 = [54, baseY + 34, 0];
      const p3: Vec3 = [84, baseY + 74, 0];
      pushPolyline3D(items, ctx, camera, [p0, p1, p2, p3], cor.guide, { width: 2.2, dashed: true, zBias: -6 });
      pushPolyline3D(items, ctx, camera, [p1, p2], cor.ice, { width: 4.5, zBias: -14 });
      if (!isLatent) pushPolyline3D(items, ctx, camera, [p2, p3], cor.hot, { width: 4.2, zBias: -14 });

      // Bolinha viva andando na etapa correspondente!
      let dot: Vec3;
      if (phase === 0) dot = [p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s, 0];
      else if (isLatent) dot = [p1[0] + (p2[0] - p1[0]) * s, p1[1], 0];
      else if (phase === 4) dot = [p2[0] + (p3[0] - p2[0]) * s, p2[1] + (p3[1] - p2[1]) * s, 0];
      else dot = s < 0.2 ? [p0[0] + (p1[0] - p0[0]) * (s / 0.2), p0[1] + (p1[1] - p0[1]) * (s / 0.2), 0]
        : s < 0.75 ? [p1[0] + (p2[0] - p1[0]) * ((s - 0.2) / 0.55), p1[1], 0]
          : [p2[0] + (p3[0] - p2[0]) * ((s - 0.75) / 0.25), p2[1] + (p3[1] - p2[1]) * ((s - 0.75) / 0.25), 0];
      pushSphere3D(items, ctx, camera, dot, 7.5, isLatent ? cor.ice : cor.hot, { glowColor: cor.accent, zBias: -24 });
      addLabel(isLatent ? 'Patamar 0 °C (16.000 cal)' : 'T sobe (calor sensível)', [30, baseY + 86, 0], isLatent ? cor.ice : cor.hot, camera);
      addLabel('Fusão: T fixa!', [24, baseY + 20, 0], cor.ice, camera);
      registerBox([[-78, baseY, -18], [86, baseY + 80, 18]], camera);
      hotspotAnchor = dot;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. GASES IDEAIS (`gasesIdeais`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'gasesIdeais') {
      pushBench(98, 34);
      const { u } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      const s = smoothStep(u);
      const isIsob = phase === 2 || (phase === 4 && scenario === 'alternate');
      const isBoth = phase === 3;
      const pistonH = phase === 0 ? 52 : isIsob ? 44 + s * 32 : isBoth ? 56 - s * 16 : 64 - s * 32;
      const speed = isIsob || isBoth ? 1.5 + s * 1.6 : 1.5;
      const col = isIsob || isBoth ? cor.hot : cor.cold;

      pushCylinder(-18, 34, 88, pistonH, speed, col, { flame: isIsob || isBoth });
      // Manômetro 3D à direita reagindo à pressão P!
      const pAtm = phase === 0 ? 2 : isIsob ? 2 : isBoth ? 2 + s * 1.56 : 2 + s * 2;
      const barH = (pAtm / 4.2) * 74;
      pushOrientedBox(items, ctx, camera, [58, baseY, 0], UX, UY, UZ, 18, barH, 16,
        { top: cor.accent, front: shadeHex(cor.accent, -0.15), side: shadeHex(cor.accent, -0.3) }, { zBias: -10 });
      addLabel(`P = ${pAtm.toFixed(2).replace('.', ',')} atm`, [58, baseY + barH + 14, 0], cor.accent, camera);
      addLabel(isIsob ? 'Isobárica (V ∝ T_K)' : isBoth ? '3 L · 400 K → 3,56 atm' : 'Isotérmica (P·V = k)', [-18, baseY + 98, 0], col, camera);
      hotspotAnchor = [-18, baseY + pistonH + 10, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. TRABALHO DO GÁS (`trabalhoGas`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'trabalhoGas') {
      pushBench(102, 34);
      const { u } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      const s = smoothStep(u);
      const isCycle = phase === 3 || phase === 4;
      const isRef = phase === 4 && scenario === 'alternate';
      const isComp = phase === 2;

      const pistonH = isCycle ? 48 + Math.sin(u * Math.PI * 2) * 20 : isComp ? 68 - s * 32 : 34 + s * 36;
      pushCylinder(-52, 28, 84, pistonH, 1.8, isRef ? cor.cold : cor.warm, { flame: !isComp && !isRef });

      // Diagrama 3D P × V à direita sincronizado com o pistão!
      const gx0 = 6, gx1 = 84, gy0 = baseY + 10, gy1 = baseY + 80;
      pushVectorArrow3D(items, ctx, camera, [gx0, gy0, 0], [gx0, gy1, 0], cor.guide, { width: 2, zBias: -30 });
      pushVectorArrow3D(items, ctx, camera, [gx0, gy0, 0], [gx1, gy0, 0], cor.guide, { width: 2, zBias: -30 });
      addLabel('P', [gx0 - 10, gy1, 0], cor.guide, camera);
      addLabel('V', [gx1 + 8, gy0, 0], cor.guide, camera);

      if (isCycle) {
        const col = isRef ? cor.cold : cor.green;
        pushShadedFace(items, ctx, camera, [[gx0 + 14, gy0 + 16, 0], [gx0 + 62, gy0 + 16, 0], [gx0 + 62, gy0 + 54, 0], [gx0 + 14, gy0 + 54, 0]],
          col, { alpha: 0.34, strokeColor: col, zBias: -10 });
        const ang = (isRef ? 1 : -1) * u * Math.PI * 2;
        const cx = gx0 + 38 + Math.cos(ang) * 22;
        const cy = gy0 + 35 + Math.sin(ang) * 18;
        pushSphere3D(items, ctx, camera, [cx, cy, -4], 6.5, col, { glowColor: col, zBias: -24 });
        addLabel(isRef ? 'Anti-horário (W < 0)' : 'Horário (W = +Área)', [gx0 + 38, gy1 + 10, 0], col, camera);
        hotspotAnchor = [cx, cy, 0];
      } else {
        const xEnd = isComp ? gx0 + 64 - s * 44 : gx0 + 18 + s * 46;
        const col = isComp ? cor.hot : cor.green;
        pushShadedFace(items, ctx, camera, [[gx0 + 18, gy0, 0], [Math.max(gx0 + 22, xEnd), gy0, 0], [Math.max(gx0 + 22, xEnd), gy0 + 48, 0], [gx0 + 18, gy0 + 48, 0]],
          col, { alpha: 0.36, strokeColor: col, zBias: -10 });
        pushSphere3D(items, ctx, camera, [xEnd, gy0 + 48, -4], 6.5, col, { glowColor: col, zBias: -24 });
        addLabel(isComp ? 'Compressão (W < 0)' : 'Área = +9.000 J', [gx0 + 42, gy1 + 8, 0], col, camera);
        hotspotAnchor = [xEnd, gy0 + 48, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 6. PRIMEIRA LEI DA TERMODINÂMICA (`primeiraLei`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'primeiraLei') {
      pushBench(100, 34);
      const { u } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      const s = smoothStep(u);
      const isCool = phase === 4 && scenario === 'alternate';
      const pistonH = isCool ? 46 : phase === 2 ? 64 - s * 28 : 34 + s * 32;
      pushCylinder(-46, 30, 86, pistonH, isCool ? 0.9 : 2.2, isCool ? cor.cold : cor.hot, {
        flame: !isCool && phase !== 2, ice: isCool, locked: isCool,
      });

      // Barras 3D vivas de Q, W e ΔU fechando Q = W + ΔU!
      const qVal = isCool ? -200 : phase === 2 ? 0 : 500;
      const wVal = isCool ? 0 : phase === 2 ? -200 : 200;
      const duVal = qVal - wVal; // +300, +200 ou -200!
      const bars = [
        { x: 14, v: qVal, lbl: `Q ${qVal}`, col: cor.hot },
        { x: 42, v: wVal, lbl: `W ${wVal}`, col: cor.green },
        { x: 70, v: duVal, lbl: `ΔU ${duVal}`, col: cor.accent },
      ];
      bars.forEach(b => {
        const h = Math.max(4, (Math.abs(b.v) / 500) * 68);
        pushOrientedBox(items, ctx, camera, [b.x, baseY, 0], UX, UY, UZ, 16, h, 14,
          { top: b.col, front: shadeHex(b.col, -0.15), side: shadeHex(b.col, -0.3) }, { zBias: -10 });
        addLabel(b.lbl, [b.x, baseY + h + 13, 0], b.col, camera);
      });
      hotspotAnchor = [-46, baseY + pistonH + 10, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 7. TRANSFORMAÇÕES PARTICULARES (`transformacoesGas`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'transformacoesGas') {
      pushBench(98, 34);
      const { u } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      const s = smoothStep(u);
      const isIsochor = phase === 1;
      const isIsoth = phase === 2 || (phase === 4 && scenario === 'primary');
      const isAdiab = phase === 3 || (phase === 4 && scenario === 'alternate');

      const pistonH = isIsochor ? 48 : 34 + s * 36;
      const col = isAdiab ? (s > 0.45 ? cor.cold : cor.warm) : isIsoth ? cor.green : cor.hot;
      const spd = isAdiab ? Math.max(0.7, 2.4 - s * 1.6) : isIsoth ? 1.7 : 2.3;
      pushCylinder(0, 38, 88, pistonH, spd, col, {
        flame: !isAdiab, insulated: isAdiab, locked: isIsochor,
      });
      const tag = isIsochor ? 'Isocórica: W = 0 · ΔU = Q'
        : isIsoth ? 'Isotérmica: ΔU = 0 · Q = W'
          : isAdiab ? 'Adiabática (Q = 0): esfria!'
            : 'Isobárica: 1.500 = 1.000 W + 500 ΔU';
      addLabel(tag, [0, baseY + 100, 0], col, camera);
      hotspotAnchor = [0, baseY + pistonH + 10, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 8. MÁQUINAS TÉRMICAS E CARNOT (`carnot`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      pushBench(98, 34);
      const t = still ? 0.8 : localElapsed;
      const isIdeal = phase === 2 || (phase === 4 && scenario === 'alternate');
      const wOut = isIdeal ? 400 : 350;
      const qCold = 1000 - wOut; // 600 ou 650 J

      // Fonte quente no topo (500 K) e fonte fria na base (300 K)!
      pushOrientedBox(items, ctx, camera, [-14, baseY + 74, 0], UX, UY, UZ, 74, 16, 28,
        { top: cor.hot, front: shadeHex(cor.hot, -0.15), side: shadeHex(cor.hot, -0.3) }, { zBias: -8 });
      pushOrientedBox(items, ctx, camera, [-14, baseY, 0], UX, UY, UZ, 74, 16, 28,
        { top: cor.cold, front: shadeHex(cor.cold, -0.15), side: shadeHex(cor.cold, -0.3) }, { zBias: -8 });
      addLabel('Fonte quente 500 K', [-14, baseY + 98, 0], cor.hot, camera);
      addLabel('Fonte fria 300 K', [-14, baseY - 16, 0], cor.cold, camera);

      // Volante giratório 3D do motor térmico no centro!
      const cy = baseY + 45;
      pushDisc3D(items, ctx, camera, [-14, cy, -6], UZ, 18, cor.brass, { zBias: -14 });
      const ang = t * (isIdeal ? 4.2 : 3.2);
      const pA = project3D([-14 + Math.cos(ang) * 15, cy + Math.sin(ang) * 15, -7], camera);
      const pB = project3D([-14 - Math.cos(ang) * 15, cy - Math.sin(ang) * 15, -7], camera);
      items.push({ z: pA.z - 8, draw: () => { ctx.save(); ctx.strokeStyle = cor.metalDark; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke(); ctx.restore(); } });

      // Setas dos 3 fluxos energéticos: Q₁ = 1.000 J (entra), W útil (sai à direita), Q₂ (rejeitado embaixo)!
      pushVectorArrow3D(items, ctx, camera, [-14, baseY + 74, -8], [-14, cy + 18, -8], cor.hot, { width: 4.4, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [6, cy, -8], [66, cy, -8], cor.green, { width: 4.2, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [-14, cy - 18, -8], [-14, baseY + 18, -8], cor.cold, { width: 4, zBias: -92 });

      // Partículas fluindo ao vivo pelos três ramos!
      const f = (t * 0.85) % 1;
      pushSphere3D(items, ctx, camera, [-14, baseY + 74 - f * 20, -10], 4.5, cor.hot, { glowColor: cor.accent, zBias: -26 });
      pushSphere3D(items, ctx, camera, [8 + f * 52, cy, -10], 4.8, cor.green, { glowColor: cor.green, zBias: -26 });
      pushSphere3D(items, ctx, camera, [-14, cy - 18 - f * 14, -10], 4.5, cor.cold, { glowColor: cor.cold, zBias: -26 });

      addLabel('Q₁ = 1.000 J', [-62, cy + 20, 0], cor.hot, camera);
      addLabel(`W = ${wOut} J (${wOut / 10}%)`, [58, cy + 18, 0], cor.green, camera);
      addLabel(`Q₂ = ${qCold} J`, [-62, cy - 22, 0], cor.cold, camera);
      registerBox([[-58, baseY, -16], [76, baseY + 90, 16]], camera);
      hotspotAnchor = [-14, cy + 14, 0];
    }

    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.draw();
    for (const drawLabel of labels) drawLabel();

    const anchor2D = project3D(hotspotAnchor, camera);
    placeHotspot(frame, anchor2D, hotspot, {
      minY: mobile ? stage.bottom + 14 : Math.max(stage.top, 180),
      minX: mobile ? 14 : Math.min(stage.left, frame.width - 264),
      canvasObstacles,
      reserveBelow: mobile,
    });
    if (hotspot) hotspot.style.zIndex = '5';
  };
}
