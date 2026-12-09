import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { DynamicsExtKey } from './dynamicsExtChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D, pushHelicalSpring3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  vAdd, vScale, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico dos 7 capítulos complementares do Bloco F1:
 * - Máquina de Atwood 3D (`atwood`)
 * - Leis da Gravitação e Kepler 3D (`gravitacao`)
 * - Dinâmica do Movimento Circular / Pêndulo Cônico 3D (`circular`)
 * - Loop Circular Vertical / Globo da Morte 3D (`planoVertical`)
 * - Órbitas e Satélite Geoestacionário 3D (`orbitas`)
 * - Balística / Lançamento Oblíquo 3D (`balistica`)
 * - Movimento Harmônico Simples — Oscilador Massa-Mola 3D (`mhs`)
 */

export interface DynamicsExtMetrics {
  /** Posição ou ângulo principal que muda continuamente no tempo (provando movimento físico). */
  primaryCoord: number;
  /** Grandeza secundária (ex.: tração, normal no loop, velocidade orbital, energia cinética). */
  secondaryValue: number;
  /** Força ou aceleração resultante principal. */
  resultantValue: number;
}

const PALETA: Record<TemaDaCena, {
  metal: string;
  metalDark: string;
  tableTop: string;
  tableSide: string;
  brass: string;
  blockA: { top: string; front: string; side: string };
  blockB: { top: string; front: string; side: string };
  sun: string;
  earth: string;
  planetAlt: string;
  sat: string;
  weight: string;
  normal: string;
  drive: string;
  resultant: string;
  spring: string;
  orbit: string;
  guide: string;
  grid: string;
  track: string;
}> = {
  noite: {
    metal: '#8ea3be',
    metalDark: '#485b74',
    tableTop: '#2c4263',
    tableSide: '#1d2d47',
    brass: '#dfb868',
    blockA: { top: '#e0a95b', front: '#c9883b', side: '#9e6525' },
    blockB: { top: '#6ea8e5', front: '#4e86c7', side: '#38659c' },
    sun: '#f7c552',
    earth: '#4b95e8',
    planetAlt: '#c987e8',
    sat: '#e4ecf5',
    weight: '#f47b70',
    normal: '#7ac7ff',
    drive: '#8ce3b6',
    resultant: '#f7c962',
    spring: '#cfdbe8',
    orbit: '#93b9ff88',
    guide: '#c9d7f088',
    grid: '#93b9ff22',
    track: '#7ea2cc',
  },
  caderno: {
    metal: '#5f6f82',
    metalDark: '#3f4d5e',
    tableTop: '#8598ad',
    tableSide: '#64778c',
    brass: '#9a6d1c',
    blockA: { top: '#cc8735', front: '#b06d22', side: '#8c5316' },
    blockB: { top: '#3e73b5', front: '#2c5a96', side: '#204473' },
    sun: '#d48212',
    earth: '#2663b0',
    planetAlt: '#7743a8',
    sat: '#4e5c6b',
    weight: '#bd3328',
    normal: '#1c5da6',
    drive: '#1e7a52',
    resultant: '#b26808',
    spring: '#4d5c6d',
    orbit: '#2a55a570',
    guide: '#3a302680',
    grid: '#2a55a51c',
    track: '#4e6378',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

function resetCycle(elapsed: number, still: boolean, travelS = 2.8, holdS = 0.85, fadeS = 0.4, stillU = 0.7) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.22;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

function returnWave(elapsed: number, still: boolean, cycleS = 5.0, stillVal = 0.85) {
  if (still) return stillVal;
  const p = (((elapsed % cycleS) + cycleS) % cycleS) / cycleS;
  if (p < 0.14) return 0;
  if (p < 0.5) return smoothStep((p - 0.14) / 0.36);
  if (p < 0.8) return 1;
  return 1 - smoothStep((p - 0.8) / 0.2);
}

/** Física pura dos 7 capítulos complementares do Bloco F1 (testável em unidade). */
export function dynamicsExtMetricsAt(
  key: DynamicsExtKey,
  phase: number,
  scenario: DynamicsScenarioSlot,
  elapsed: number,
  still: boolean,
): DynamicsExtMetrics {
  switch (key) {
    case 'atwood': {
      // m1 = 3 kg, m2 = 5 kg, g = 10 → a = 2,5 m/s², T = 37,5 N!
      const { u } = resetCycle(elapsed, still, 2.8, 0.9, 0.4, 0.72);
      const disp = phase === 0 ? 0 : u * u * 56;
      return { primaryCoord: disp, secondaryValue: 37.5, resultantValue: 2.5 };
    }
    case 'gravitacao': {
      if (phase === 1) {
        const w = returnWave(elapsed, still, 5.2, 1);
        const rRatio = 1 + w; // 1 → 2
        return { primaryCoord: rRatio, secondaryValue: 1 / (rRatio * rRatio), resultantValue: 100 / (rRatio * rRatio) };
      }
      if (phase === 3 || phase === 4) {
        const isAlt = phase === 3 || scenario === 'alternate';
        const gSurf = isAlt ? 5 : 10;
        const angle = still ? 0.8 : elapsed * 0.9;
        return { primaryCoord: angle, secondaryValue: gSurf, resultantValue: gSurf };
      }
      // Órbita elíptica com 2ª Lei de Kepler (mais veloz no periélio!).
      const base = still ? 0.5 : elapsed * 1.15;
      const theta = base + 0.42 * Math.sin(base);
      return { primaryCoord: theta, secondaryValue: 10, resultantValue: 10 };
    }
    case 'circular': {
      const highAngle = phase === 4 && scenario === 'alternate';
      const thetaDeg = highAngle ? 60 : 30;
      const rad = (thetaDeg * Math.PI) / 180;
      const R = 0.8 * Math.sin(rad);
      const T = (0.3 * 10) / Math.cos(rad);
      const omega = highAngle ? 2.6 : 1.7;
      return {
        primaryCoord: still ? 0.75 : elapsed * omega,
        secondaryValue: T,
        resultantValue: T * Math.sin(rad),
      };
    }
    case 'planoVertical': {
      // Carrinho de 500 kg num loop R = 10 m; v_mín topo = 10 m/s (N = 0), v = 15 m/s (N = 6250 N).
      const fastTop = phase === 4 && scenario === 'alternate';
      const vTop = fastTop ? 15 : 10;
      const m = 500, R = 10, g = 10;
      const nTop = (m * vTop * vTop) / R - m * g; // 0 ou 6250 N
      const angle = phase === 0
        ? -Math.PI / 2 + (still ? 0 : Math.sin(elapsed * 1.4) * 0.28)
        : phase === 1 || phase === 2 || phase === 4
          ? Math.PI / 2 + (still ? 0 : Math.sin(elapsed * 1.5) * 0.34)
          : (still ? Math.PI * 0.35 : -Math.PI / 2 + elapsed * 1.65);
      return {
        primaryCoord: angle,
        secondaryValue: nTop,
        resultantValue: (m * vTop * vTop) / R,
      };
    }
    case 'orbitas': {
      const geo = phase === 3 || (phase === 4 && scenario === 'alternate');
      const vKmS = geo ? 3.07 : 7.56;
      const omega = geo ? 0.75 : 1.55;
      return {
        primaryCoord: still ? 0.9 : elapsed * omega,
        secondaryValue: vKmS,
        resultantValue: geo ? 24 : 1.62,
      };
    }
    case 'balistica': {
      // v0 = 40 m/s, g = 10 m/s²: 30° → A ≈ 138.6 m, H = 20 m, T = 4 s; 45° → A = 160 m, H = 40 m, T = 5.66 s.
      const is45 = phase === 4 && scenario === 'alternate';
      const deg = is45 ? 45 : 30;
      const rad = (deg * Math.PI) / 180;
      const vx = 40 * Math.cos(rad);
      const vy0 = 40 * Math.sin(rad);
      const tTotal = (2 * vy0) / 10;
      const range = vx * tTotal;
      const { u } = resetCycle(elapsed, still, 2.9, 0.85, 0.4, phase === 2 ? 0.5 : 0.72);
      const tFlight = (phase === 2 ? 0.5 : u) * tTotal;
      const x = vx * tFlight;
      return { primaryCoord: x, secondaryValue: vx, resultantValue: range };
    }
    case 'mhs': {
      // m = 0,5 kg, k = 200 N/m → ω = 20 rad/s, T = 2π/20 ≈ 0,314 s.
      const bigA = phase === 4 && scenario === 'alternate';
      const ampM = bigA ? 0.2 : 0.1;
      const visualOmega = 2.4; // Mesma frequência angular visual para A=10 cm e A=20 cm (isocronismo!).
      const phi = still ? (phase === 1 ? 0 : phase === 2 ? Math.PI / 2 : 0.65) : elapsed * visualOmega;
      const xM = ampM * Math.cos(phi);
      const fN = -200 * xM;
      const vMax = 20 * ampM;
      return { primaryCoord: xM * 100, secondaryValue: vMax, resultantValue: Math.abs(fN) };
    }
  }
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

function pushStamp(
  labels: (() => void)[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  center: Vec3,
  depthW: number,
  text: string,
  strokeColor: string,
  alpha = 1,
) {
  const p = project3D(vAdd(center, [0, 0, -depthW * 0.54]), camera);
  labels.push(() => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `700 ${Math.max(10.5, Math.round(11.5 * p.scale))}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = strokeColor;
    ctx.strokeText(text, p.x, p.y);
    ctx.fillStyle = '#fffaf0';
    ctx.fillText(text, p.x, p.y);
    ctx.restore();
  });
}

export function makeDynamicsExtPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: DynamicsExtKey,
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

    const metrics = dynamicsExtMetricsAt(key, phase, scenario, localElapsed, still);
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

    let camera: Camera3D;
    let hotspotAnchor: Vec3 = [0, 0, 0];

    // ─────────────────────────────────────────────────────────────────────────
    // 1. MÁQUINA DE ATWOOD 3D (`atwood`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'atwood') {
      const baseY = -80;
      camera = fitCamera(stage, [[-94, -84, -36], [94, -84, 36], [-94, 108, 36], [94, 108, -36]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -96, xMax: 96, zMin: -42, zMax: 42, y: baseY }, cor.grid);

      const { alpha } = phase === 0 ? { alpha: 1 } : resetCycle(localElapsed, still, 2.8, 0.9, 0.4, 0.72);
      const disp = metrics.primaryCoord;
      const pulleyY = 82;
      const pulleyR = 24;
      const isolated = phase === 2 || (phase === 4 && scenario === 'alternate');

      // Suporte de teto + polia giratória 3D.
      pushOrientedBox(items, ctx, camera, [0, pulleyY + 26, 0], UX, UY, UZ, 110, 8, 20, {
        top: cor.metal, front: cor.metalDark, side: cor.metalDark,
      }, { zBias: 8 });
      pushOrientedBox(items, ctx, camera, [0, pulleyY, 4], UX, UY, UZ, 8, 26, 8, {
        top: cor.metal, front: cor.metalDark, side: cor.metalDark,
      }, { zBias: 4 });
      pushDisc3D(items, ctx, camera, [0, pulleyY, -4], UZ, pulleyR, cor.brass, { zBias: -2 });
      pushDisc3D(items, ctx, camera, [0, pulleyY, -5], UZ, pulleyR * 0.45, cor.metalDark, { zBias: -4 });
      // Raio giratório na polia mostrando rotação real conforme o fio desce!
      const pRot = -disp / pulleyR;
      const spA = project3D([Math.cos(pRot) * pulleyR * 0.85, pulleyY + Math.sin(pRot) * pulleyR * 0.85, -5.5], camera);
      const spB = project3D([-Math.cos(pRot) * pulleyR * 0.85, pulleyY - Math.sin(pRot) * pulleyR * 0.85, -5.5], camera);
      items.push({
        z: spA.z - 6,
        draw: () => {
          ctx.save();
          ctx.strokeStyle = cor.metal;
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(spA.x, spA.y); ctx.lineTo(spB.x, spB.y); ctx.stroke();
          ctx.restore();
        },
      });

      const leftX = -pulleyR;
      const rightX = pulleyR;
      const y1 = -28 + disp; // 3 kg SOBE
      const y2 = 28 - disp;  // 5 kg DESCE

      // Fio ideal subindo e descendo pelos dois lados da polia.
      pushRope3D(items, ctx, camera, [leftX, pulleyY, -2], [leftX, y1 + 24, -2], cor.brass, { width: 2.8, alpha, zBias: -6 });
      pushRope3D(items, ctx, camera, [rightX, pulleyY, -2], [rightX, y2 + 30, -2], cor.brass, { width: 2.8, alpha: isolated ? 0.3 * alpha : alpha, zBias: -6 });

      // Bloco 1 (3 kg, cobre) — sobe!
      const cm1: Vec3 = [leftX, y1 + 12, 0];
      const v1 = pushOrientedBox(items, ctx, camera, [leftX, y1, 0], UX, UY, UZ, 28, 24, 24, cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
      registerBox(v1, camera);
      pushStamp(labels, ctx, camera, cm1, 24, '3 kg', cor.blockA.side, alpha);

      // Bloco 2 (5 kg, azul) — desce (atenuado no modo isolado do bloco de 3 kg).
      const a2 = isolated ? 0.3 * alpha : alpha;
      const cm2: Vec3 = [rightX, y2 + 15, 0];
      const v2 = pushOrientedBox(items, ctx, camera, [rightX, y2, 0], UX, UY, UZ, 34, 30, 28, cor.blockB, { alpha: a2, shininess: 0.44, zBias: -10 });
      registerBox(v2, camera);
      pushStamp(labels, ctx, camera, cm2, 28, '5 kg', cor.blockB.side, a2);

      // Vetores de força (P₁ = 30 N, P₂ = 50 N e Trações T = 37,5 N).
      const fScale = 0.85;
      pushVectorArrow3D(items, ctx, camera, cm1, [leftX, cm1[1] - 30 * fScale, 0], cor.weight, { width: 3.3, alpha, zBias: -90 });
      pushVectorArrow3D(items, ctx, camera, [leftX, y1 + 24, 0], [leftX, y1 + 24 + 37.5 * fScale, 0], cor.drive, { width: 3.6, alpha, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, cm2, [rightX, cm2[1] - 50 * fScale, 0], cor.weight, { width: 3.5, alpha: a2, zBias: -90 });
      pushVectorArrow3D(items, ctx, camera, [rightX, y2 + 30, 0], [rightX, y2 + 30 + 37.5 * fScale, 0], cor.drive, { width: 3.3, alpha: a2, zBias: -92 });

      addLabel('T = 37,5 N', [leftX - 38, y1 + 48, 0], cor.drive, camera, alpha);
      addLabel('P₁ = 30 N', [leftX - 36, cm1[1] - 28, 0], cor.weight, camera, alpha);
      addLabel('P₂ = 50 N', [rightX + 38, cm2[1] - 42, 0], cor.weight, camera, a2);
      if (!isolated) addLabel('a = 2,5 m/s² ↓', [rightX + 58, y2 + 24, 0], cor.resultant, camera, alpha);
      hotspotAnchor = isolated ? [leftX, y1 + 42, 0] : [0, pulleyY, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. GRAVITAÇÃO UNIVERSAL E LEIS DE KEPLER (`gravitacao`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'gravitacao') {
      camera = fitCamera(stage, [[-116, -64, -70], [116, -64, 70], [-116, 72, 70], [116, 72, -70]], rot, tilt, zoom);

      if (phase === 1) {
        // Lei do inverso do quadrado: planeta fixo à esquerda, satélite afastando-se de r para 2r!
        const rRatio = metrics.primaryCoord; // 1 → 2
        const fRel = metrics.secondaryValue; // 1 → 0.25
        const pPos: Vec3 = [-64, 0, 0];
        const sPos: Vec3 = [-64 + 68 * rRatio, 0, 0];
        pushSphere3D(items, ctx, camera, pPos, 24, cor.earth, { glowColor: cor.normal, zBias: -6 });
        pushSphere3D(items, ctx, camera, sPos, 11, cor.sat, { zBias: -8 });
        registerBox([pPos, sPos], camera, 18);

        // Linha de distância r.
        pushPolyline3D(items, ctx, camera, [pPos, sPos], cor.guide, { width: 1.5, dashed: true, zBias: 4 });
        const fLen = 58 * fRel;
        pushVectorArrow3D(items, ctx, camera, sPos, [sPos[0] - fLen, 0, 0], cor.resultant, { width: 3.8, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, pPos, [pPos[0] + fLen, 0, 0], cor.resultant, { width: 3.4, zBias: -92 });
        addLabel(`r = ${rRatio.toFixed(1).replace('.', ',')} r₀`, [(pPos[0] + sPos[0]) / 2, -26, 0], cor.normal, camera);
        addLabel(`F = ${Math.round(fRel * 100)}% F₀`, [sPos[0] - fLen * 0.5, 24, 0], cor.resultant, camera);
        hotspotAnchor = sPos;
      } else if (phase === 3 || phase === 4) {
        // Comparação Terra (M, R → g = 10) vs Planeta (2M, 2R → g = 5)!
        const isAlt = phase === 3 || scenario === 'alternate';
        const earthPos: Vec3 = [-52, 4, 0];
        const altPos: Vec3 = [46, 4, 0];
        const aE = isAlt ? 0.42 : 1;
        const aA = isAlt ? 1 : 0.42;

        pushSphere3D(items, ctx, camera, earthPos, 20, cor.earth, { alpha: aE, glowColor: cor.normal, zBias: -6 });
        pushSphere3D(items, ctx, camera, altPos, 36, cor.planetAlt, { alpha: aA, glowColor: cor.planetAlt, zBias: -6 });
        registerBox([[-76, -34, -24], [86, 46, 24]], camera, 8);

        // Seta do vetor gravidade g na superfície (dobro do comprimento na Terra vs planeta 2M/2R!).
        pushVectorArrow3D(items, ctx, camera, [earthPos[0], earthPos[1] + 50, 0], [earthPos[0], earthPos[1] + 22, 0], cor.resultant, { width: 3.6, alpha: aE, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [altPos[0], altPos[1] + 54, 0], [altPos[0], altPos[1] + 38, 0], cor.resultant, { width: 3.6, alpha: aA, zBias: -92 });

        addLabel('Terra (M, R)', [earthPos[0], -36, 0], cor.normal, camera, aE);
        addLabel('g = 10 m/s²', [earthPos[0], earthPos[1] + 62, 0], cor.resultant, camera, aE);
        addLabel('Planeta (2M, 2R)', [altPos[0], -46, 0], cor.planetAlt, camera, aA);
        addLabel('g = 5,0 m/s²', [altPos[0], altPos[1] + 64, 0], cor.resultant, camera, aA);
        hotspotAnchor = isAlt ? [altPos[0], -36, 0] : [earthPos[0], -28, 0];
      } else {
        // Etapas 01 e 03: Órbita elíptica 3D com Sol no foco e 2ª Lei de Kepler (varredura de área + aceleração no periélio)!
        const a = 92, b = 56, cFocus = 42;
        const sunPos: Vec3 = [-cFocus, 0, 0];
        const orbPts: Vec3[] = Array.from({ length: 48 }, (_, i) => {
          const ang = (i / 48) * Math.PI * 2;
          return [Math.cos(ang) * a, 0, Math.sin(ang) * b];
        });
        pushPolyline3D(items, ctx, camera, orbPts, cor.orbit, { width: 2.2, closed: true, zBias: 4 });
        pushSphere3D(items, ctx, camera, sunPos, 20, cor.sun, { glowColor: cor.sun, glowRadiusScale: 2.5, zBias: -8 });

        const theta = metrics.primaryCoord;
        const pPos: Vec3 = [Math.cos(theta) * a, 0, Math.sin(theta) * b];
        pushSphere3D(items, ctx, camera, pPos, 11, cor.earth, { glowColor: cor.normal, zBias: -12 });
        registerBox([sunPos, pPos], camera, 18);

        // Setor de área varrida (2ª Lei de Kepler) atrás do planeta.
        if (phase === 2) {
          const sectorPts: Vec3[] = [sunPos];
          for (let i = 0; i <= 8; i++) {
            const ang = theta - (i / 8) * 0.45;
            sectorPts.push([Math.cos(ang) * a, 0, Math.sin(ang) * b]);
          }
          pushShadedFace(items, ctx, camera, sectorPts, cor.resultant, { alpha: 0.28, strokeColor: cor.resultant, zBias: 6 });
        }

        // Vetor força gravitacional apontando do planeta ao Sol + velocidade tangencial maior perto do Sol!
        const dx = sunPos[0] - pPos[0], dz = sunPos[2] - pPos[2];
        const dist = Math.hypot(dx, dz) || 1;
        const fLen = Math.min(54, 2400 / dist);
        pushVectorArrow3D(items, ctx, camera, pPos, [pPos[0] + (dx / dist) * fLen, 0, pPos[2] + (dz / dist) * fLen], cor.weight, { width: 3.4, zBias: -92 });
        const vx = -Math.sin(theta) * a, vz = Math.cos(theta) * b;
        const vNormLen = Math.hypot(vx, vz) || 1;
        const vLen = Math.min(54, 2600 / dist);
        pushVectorArrow3D(items, ctx, camera, pPos, [pPos[0] + (vx / vNormLen) * vLen, 0, pPos[2] + (vz / vNormLen) * vLen], cor.drive, { width: 3.2, zBias: -92 });

        addLabel('Sol (foco)', [sunPos[0], -30, 0], cor.sun, camera);
        addLabel(dist < 75 ? 'Periélio: mais rápido!' : 'Afélio: mais lento', [pPos[0], 24, pPos[2]], cor.drive, camera);
        hotspotAnchor = pPos;
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. DINÂMICA DO MOVIMENTO CIRCULAR / PÊNDULO CÔNICO 3D (`circular`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'circular') {
      const baseY = -56;
      camera = fitCamera(stage, [[-98, -62, -74], [98, -62, 74], [-98, 92, 74], [98, 92, -74]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -98, xMax: 98, zMin: -72, zMax: 72, y: baseY }, cor.grid);

      const highAngle = phase === 4 && scenario === 'alternate';
      const thetaDeg = highAngle ? 60 : 30;
      const rad = (thetaDeg * Math.PI) / 180;
      const pivot: Vec3 = [0, 82, 0];
      const L = 112;
      const R = L * Math.sin(rad);
      const bobY = pivot[1] - L * Math.cos(rad);
      const phi = metrics.primaryCoord;
      const bobPos: Vec3 = [Math.cos(phi) * R, bobY, Math.sin(phi) * R];

      // Haste central + eixo vertical tracejado + círculo da trajetória horizontal 3D.
      pushOrientedBox(items, ctx, camera, [0, pivot[1], 0], UX, UY, UZ, 56, 7, 14, {
        top: cor.metal, front: cor.metalDark, side: cor.metalDark,
      }, { zBias: 4 });
      pushPolyline3D(items, ctx, camera, [pivot, [0, bobY, 0]], cor.guide, { width: 1.4, dashed: true, zBias: 6 });
      const circlePts: Vec3[] = Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * Math.PI * 2;
        return [Math.cos(a) * R, bobY, Math.sin(a) * R];
      });
      pushPolyline3D(items, ctx, camera, circlePts, cor.orbit, { width: 2.2, closed: true, zBias: 4 });

      // Fio esticado 3D + esfera da bolinha.
      pushRope3D(items, ctx, camera, pivot, bobPos, cor.brass, { width: 2.8, zBias: -8 });
      pushSphere3D(items, ctx, camera, bobPos, 12, cor.blockA.top, { glowColor: cor.resultant, zBias: -12 });
      registerBox([pivot, bobPos, [0, bobY, 0]], camera, 12);

      // Vetores reais: Peso P ↓, Tração T ao longo do fio, Fcp (Tx) para o centro e v tangencial!
      const pLen = 46;
      const tyLen = pLen;
      const txLen = pLen * Math.tan(rad);
      const toCenterX = -Math.cos(phi), toCenterZ = -Math.sin(phi);
      const tipP: Vec3 = [bobPos[0], bobPos[1] - pLen, bobPos[2]];
      const tipFcp: Vec3 = [bobPos[0] + toCenterX * txLen, bobPos[1], bobPos[2] + toCenterZ * txLen];
      const tipT: Vec3 = [tipFcp[0], bobPos[1] + tyLen, tipFcp[2]];

      pushVectorArrow3D(items, ctx, camera, bobPos, tipP, cor.weight, { width: 3.2, zBias: -90 });
      pushVectorArrow3D(items, ctx, camera, bobPos, tipT, cor.normal, { width: 3.4, zBias: -90 });
      pushVectorArrow3D(items, ctx, camera, bobPos, tipFcp, cor.resultant, { width: 3.8, zBias: -94 });

      if (phase === 1) {
        pushVectorArrow3D(items, ctx, camera, bobPos, [bobPos[0], bobPos[1] + tyLen, bobPos[2]], cor.drive, { width: 2.8, dashed: true, zBias: -88 });
        addLabel('Ty = P', [bobPos[0] + 18, bobPos[1] + tyLen * 0.7, bobPos[2]], cor.drive, camera);
      }
      if (phase === 3) {
        // Mostra a direção tangencial de escape por inércia (sem força centrífuga!).
        const tang: Vec3 = [-Math.sin(phi) * 56, 0, Math.cos(phi) * 56];
        pushVectorArrow3D(items, ctx, camera, bobPos, vAdd(bobPos, tang), cor.drive, { width: 3.4, dashed: true, zBias: -92 });
        addLabel('v (tangente)', vAdd(bobPos, vScale(tang, 1.15)), cor.drive, camera);
      }

      addLabel(`Fcp (${thetaDeg}°)`, [tipFcp[0], tipFcp[1] - 16, tipFcp[2]], cor.resultant, camera);
      addLabel('T', [tipT[0] + 12, tipT[1] + 6, tipT[2]], cor.normal, camera);
      addLabel('P', [tipP[0] + 12, tipP[1] - 6, tipP[2]], cor.weight, camera);
      hotspotAnchor = [0, bobY - 12, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. LOOP CIRCULAR VERTICAL / GLOBO DA MORTE 3D (`planoVertical`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'planoVertical') {
      const baseY = -66;
      camera = fitCamera(stage, [[-98, -72, -38], [98, -72, 38], [-98, 92, 38], [98, 92, -38]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -104, xMax: 104, zMin: -44, zMax: 44, y: baseY }, cor.grid);

      const loopR = 66;
      const loopCY = baseY + loopR + 6;
      // Dois trilhos paralelos formando o loop 3D volumétrico!
      for (const rz of [-12, 12]) {
        const pts: Vec3[] = Array.from({ length: 44 }, (_, i) => {
          const a = (i / 44) * Math.PI * 2;
          return [Math.cos(a) * loopR, loopCY + Math.sin(a) * loopR, rz];
        });
        pushPolyline3D(items, ctx, camera, pts, cor.track, { width: 3.6, closed: true, zBias: rz > 0 ? 10 : -4 });
      }
      // Travessas conectando os dois trilhos do loop 3D.
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const cx = Math.cos(a) * loopR, cy = loopCY + Math.sin(a) * loopR;
        pushPolyline3D(items, ctx, camera, [[cx, cy, -12], [cx, cy, 12]], cor.metalDark, { width: 1.6, zBias: 4 });
      }
      registerBox([[-loopR, baseY, -14], [loopR, loopCY + loopR, 14]], camera, 4);

      const ang = metrics.primaryCoord;
      const carR = loopR - 10;
      const carPos: Vec3 = [Math.cos(ang) * carR, loopCY + Math.sin(ang) * carR, 0];
      pushSphere3D(items, ctx, camera, carPos, 11, cor.blockA.top, { glowColor: cor.resultant, zBias: -14 });

      // Peso P sempre para baixo (5000 N); Normal N sempre apontando para o CENTRO do loop!
      const toCX = -Math.cos(ang), toCY = -Math.sin(ang);
      const pLen = 36;
      const fastTop = phase === 4 && scenario === 'alternate';
      // Normal varia fisicamente: máxima no fundo (sin = -1), mínima no topo (sin = +1).
      const topNormRatio = phase === 2 || (phase === 4 && !fastTop) ? 0 : fastTop ? 1.25 : 0.55;
      const nRatio = topNormRatio + (1 - Math.sin(ang)) * 0.95;
      const nLen = Math.max(0, nRatio * pLen);

      const tipP: Vec3 = [carPos[0], carPos[1] - pLen, 0];
      const tipN: Vec3 = [carPos[0] + toCX * nLen, carPos[1] + toCY * nLen, 0];
      pushVectorArrow3D(items, ctx, camera, carPos, tipP, cor.weight, { width: 3.4, zBias: -90 });
      if (nLen > 4) {
        pushVectorArrow3D(items, ctx, camera, carPos, tipN, cor.normal, { width: 3.8, zBias: -94 });
        addLabel(fastTop ? 'N = 6.250 N' : 'N', [tipN[0] - 26, tipN[1], 0], cor.normal, camera);
      } else {
        addLabel('N = 0 (limite crítico!)', [carPos[0], carPos[1] + 24, 0], cor.resultant, camera);
      }
      addLabel('P = 5.000 N', [tipP[0] + 34, tipP[1], 0], cor.weight, camera);
      hotspotAnchor = [0, baseY + 6, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. ÓRBITAS E SATÉLITE GEOESTACIONÁRIO (`orbitas`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'orbitas') {
      // O plano da órbita é inclinado para a câmera. Deitado no chão, com a
      // câmera quase rasante (tilt −0,28), o anel virava um traço: o satélite
      // passava por trás da Terra e as duas legendas caíam em cima dela.
      const incl = 0.62;
      const inS = Math.sin(incl), inC = Math.cos(incl);
      const onOrbit = (a: number, rad: number): Vec3 => [Math.cos(a) * rad, Math.sin(a) * rad * inS, Math.sin(a) * rad * inC];
      camera = fitCamera(stage, [[-108, -60, -84], [108, -60, 84], [-108, 60, 84], [108, 60, -84]], rot, tilt, zoom);

      const geo = phase === 3 || (phase === 4 && scenario === 'alternate');
      const rLow = 62;
      const rGeo = 96;
      const rActive = geo ? rGeo : rLow;
      const phi = metrics.primaryCoord;

      // Terra 3D no centro + marcador equatorial girando na mesma fase quando geoestacionário!
      pushSphere3D(items, ctx, camera, [0, 0, 0], 26, cor.earth, { glowColor: cor.normal, glowRadiusScale: 1.9, zBias: -6 });
      const eqSpot = onOrbit(phi, 26);
      pushSphere3D(items, ctx, camera, eqSpot, 4.2, cor.resultant, { zBias: -14 });
      registerBox([[-26, -26, 0], [26, 26, 0]], camera, 4);

      // Órbita circular 3D.
      const ringPts = (rad: number): Vec3[] => Array.from({ length: 64 }, (_, i) => onOrbit((i / 64) * Math.PI * 2, rad));
      pushPolyline3D(items, ctx, camera, ringPts(rLow), cor.orbit, { width: geo ? 1.3 : 2.5, dashed: geo, closed: true, zBias: 4 });
      if (geo || phase === 4) {
        pushPolyline3D(items, ctx, camera, ringPts(rGeo), cor.resultant, { width: geo ? 2.6 : 1.3, dashed: !geo, closed: true, zBias: 4 });
      }

      const satPos = onOrbit(phi, rActive);
      pushSphere3D(items, ctx, camera, satPos, 9.5, cor.sat, { glowColor: cor.drive, zBias: -12 });
      registerBox([satPos], camera, 14);
      // Direção radial para fora: as legendas ficam do lado de fora do anel,
      // onde nunca há Terra por baixo.
      const outward = vScale(satPos, 1 / rActive);

      if (phase === 2) {
        // Dois satélites de massas distintas (500 kg e 5.000 kg) correndo juntos na mesma órbita!
        const satHeavy = onOrbit(phi - 0.62, rActive);
        pushSphere3D(items, ctx, camera, satHeavy, 13, cor.blockA.top, { zBias: -12 });
        addLabel('5.000 kg', vAdd(satHeavy, vScale(satHeavy, 30 / rActive)), cor.blockA.top, camera);
        addLabel('500 kg', vAdd(satPos, vScale(outward, 26)), cor.sat, camera);
      }

      if (geo) {
        // Raio de sincronia 24h ligando o satélite ao ponto fixo no equador da Terra!
        pushPolyline3D(items, ctx, camera, [eqSpot, satPos], cor.resultant, { width: 2.2, dashed: true, zBias: -8 });
        addLabel('Fixo sobre o equador (24 h)', vAdd(satPos, [0, 22, 0]), cor.resultant, camera);
      } else {
        // Vetores Fg (para a Terra) e v (tangencial), ambos no plano da órbita.
        const toE = vScale(outward, -30);
        const tangV = vScale(vAdd(onOrbit(phi + 0.01, rActive), vScale(satPos, -1)), 44 / (rActive * 0.01));
        pushVectorArrow3D(items, ctx, camera, satPos, vAdd(satPos, toE), cor.weight, { width: 3.3, zBias: -90 });
        pushVectorArrow3D(items, ctx, camera, satPos, vAdd(satPos, tangV), cor.drive, { width: 3.4, zBias: -90 });
        addLabel('Fg = Fcp', vAdd(satPos, vScale(outward, 24)), cor.weight, camera);
        addLabel('v = 7,56 km/s', vAdd(satPos, vScale(tangV, 1.32)), cor.drive, camera);
      }
      hotspotAnchor = [0, -34, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 6. BALÍSTICA / LANÇAMENTO OBLÍQUO 3D (`balistica`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'balistica') {
      const baseY = -48;
      camera = fitCamera(stage, [[-110, -56, -34], [116, -56, 34], [-110, 74, 34], [116, 74, -34]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -112, xMax: 112, zMin: -42, zMax: 42, y: baseY }, cor.grid);

      // Pista de disparo no solo.
      pushOrientedBox(items, ctx, camera, [0, baseY - 6, 0], UX, UY, UZ, 214, 6, 56, {
        top: cor.tableTop, front: cor.tableSide, side: cor.tableSide,
      }, { zBias: 14 });

      const is45 = phase === 4 && scenario === 'alternate';
      const startX = -94;
      const mToWorld = 1.18; // 160 m → 188.8 world units!

      const buildArc = (deg: number): Vec3[] => {
        const rad = (deg * Math.PI) / 180;
        const vx = 40 * Math.cos(rad), vy0 = 40 * Math.sin(rad);
        const tTot = (2 * vy0) / 10;
        return Array.from({ length: 36 }, (_, i) => {
          const t = (i / 35) * tTot;
          return [startX + vx * t * mToWorld, baseY + (vy0 * t - 5 * t * t) * 2.1, 0];
        });
      };

      // Arco de 30° sempre visível; na Etapa 05 mostra 30° e 45° juntos para comparação instantânea!
      pushPolyline3D(items, ctx, camera, buildArc(30), cor.normal, { width: is45 ? 1.8 : 2.8, dashed: is45, zBias: -2 });
      if (phase === 4) {
        pushPolyline3D(items, ctx, camera, buildArc(45), cor.resultant, { width: is45 ? 3.0 : 1.8, dashed: !is45, zBias: -2 });
      }

      const activeDeg = is45 ? 45 : 30;
      const rad = (activeDeg * Math.PI) / 180;
      const vx = 40 * Math.cos(rad), vy0 = 40 * Math.sin(rad);
      const tTot = (2 * vy0) / 10;
      const { u, alpha } = phase === 2 ? { u: 0.5, alpha: 1 } : resetCycle(localElapsed, still, 2.9, 0.85, 0.4, 0.72);
      const tNow = u * tTot;
      const px = startX + vx * tNow * mToWorld;
      const py = baseY + (vy0 * tNow - 5 * tNow * tNow) * 2.1;
      const vyNow = vy0 - 10 * tNow;
      const pPos: Vec3 = [px, py, 0];

      // Sombra no chão provando MRU horizontal + projeção tracejada!
      pushSphere3D(items, ctx, camera, [px, baseY + 2, 0], 5.5, cor.drive, { alpha: 0.7 * alpha, zBias: -6 });
      pushPolyline3D(items, ctx, camera, [pPos, [px, baseY + 2, 0]], cor.guide, { width: 1.4, dashed: true, alpha, zBias: 2 });
      pushSphere3D(items, ctx, camera, pPos, 9, cor.blockA.top, { alpha, glowColor: cor.resultant, zBias: -14 });
      registerBox([pPos, [px, baseY, 0]], camera, 12);

      // Vetores vx (sempre constante!) e vy (diminui, zera no topo e inverte na descida!).
      const vScaleFactor = 1.2;
      const tipVx: Vec3 = [px + vx * vScaleFactor, py, 0];
      pushVectorArrow3D(items, ctx, camera, pPos, tipVx, cor.drive, { width: 3.4, alpha, zBias: -92 });
      addLabel(`vx = ${vx.toFixed(1).replace('.', ',')}`, [tipVx[0] + 10, py + 12, 0], cor.drive, camera, alpha);

      if (Math.abs(vyNow) > 1.5) {
        const tipVy: Vec3 = [px, py + vyNow * 1.6, 0];
        pushVectorArrow3D(items, ctx, camera, pPos, tipVy, cor.normal, { width: 3.2, alpha, zBias: -92 });
        // No meio da seta, não na ponta: perto do solo a ponta de vy descia até
        // a legenda do alcance.
        // Com seta curta, um piso de 12 unidades tira o texto de cima do arco.
        addLabel(`vy = ${Math.round(vyNow)}`, [px - 30, py + Math.sign(vyNow) * Math.max(12, Math.abs(vyNow) * 0.8), 0], cor.normal, camera, alpha);
      } else {
        addLabel('Topo: vy = 0 · vx ≠ 0!', [px, py + 24, 0], cor.resultant, camera, alpha);
      }
      // Alcance como cota sob a pista, do disparo à queda, com o valor no meio.
      // Preso ao ponto de queda, o rótulo ficava sob a bola justamente no fim
      // do voo e disputava espaço com vy.
      const landX = startX + (is45 ? 160 : 138.6) * mToWorld;
      const dimY = baseY - 20;
      const dimColor = is45 ? cor.resultant : cor.normal;
      pushPolyline3D(items, ctx, camera, [[startX, dimY, 0], [landX, dimY, 0]], dimColor, { width: 1.3, zBias: 16 });
      for (const x of [startX, landX]) pushPolyline3D(items, ctx, camera, [[x, dimY - 4, 0], [x, dimY + 4, 0]], dimColor, { width: 1.3, zBias: 16 });
      addLabel(is45 ? 'A = 160 m (45°)' : 'A = 139 m (30°)', [(startX + landX) / 2, dimY - 12, 0], dimColor, camera);
      hotspotAnchor = pPos;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 7. MOVIMENTO HARMÔNICO SIMPLES — MASSA-MOLA 3D (`mhs`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      const baseY = -44;
      const twin = phase === 4;
      camera = fitCamera(stage, [[-112, -52, -56], [112, -52, 56], [-112, 68, 56], [112, 68, -56]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -114, xMax: 114, zMin: -58, zMax: 58, y: baseY }, cor.grid);

      // Pista horizontal lisa + parede fixa à esquerda + linha de equilíbrio x = 0.
      pushOrientedBox(items, ctx, camera, [0, baseY - 8, 0], UX, UY, UZ, 214, 8, twin ? 104 : 66, {
        top: cor.tableTop, front: cor.tableSide, side: cor.tableSide,
      }, { zBias: 14 });
      const wallX = -98;
      pushOrientedBox(items, ctx, camera, [wallX, baseY, 0], UX, UY, UZ, 10, 56, twin ? 96 : 56, {
        top: cor.metal, front: cor.metalDark, side: cor.metalDark,
      }, { zBias: 4 });
      // Linha central x = 0 no piso.
      const eqX = 8;
      pushPolyline3D(items, ctx, camera, [[eqX, baseY + 1, twin ? -46 : -28], [eqX, baseY + 1, twin ? 46 : 28]], cor.brass, { width: 2.2, dashed: true, zBias: 0 });
      addLabel('x = 0 (equilíbrio)', [eqX, baseY - 16, twin ? -48 : -30], cor.brass, camera);

      const phi = still ? (phase === 1 ? 0 : phase === 2 ? Math.PI / 2 : 0.65) : localElapsed * 2.4;
      const lanes = twin
        ? [
          { z: 24, ampPx: 34, ampCm: 10, active: scenario === 'primary', pal: cor.blockA, label: 'A = 10 cm' },
          { z: -24, ampPx: 68, ampCm: 20, active: scenario === 'alternate', pal: cor.blockB, label: 'A = 20 cm' },
        ]
        : [{ z: 0, ampPx: 54, ampCm: 10, active: true, pal: cor.blockA, label: '0,5 kg' }];

      for (const lane of lanes) {
        const alpha = lane.active ? 1 : 0.48;
        const xOff = lane.ampPx * Math.cos(phi);
        const bx = eqX + xOff;
        const blockH = 24, blockW = 30;
        const cm: Vec3 = [bx, baseY + 1 + blockH * 0.5, lane.z];

        // Mola helicoidal 3D esticando e comprimindo continuamente entre a parede e o bloco!
        pushHelicalSpring3D(items, ctx, camera, [wallX + 5, baseY + 13, lane.z], [bx - blockW * 0.5, baseY + 13, lane.z], cor.spring, {
          coils: 9, radius: 9, wireWidth: 2.4, alpha, zBias: -10,
        });
        const bVerts = pushOrientedBox(items, ctx, camera, [bx, baseY + 0.8, lane.z], UX, UY, UZ, blockW, blockH, 24, lane.pal, { alpha, shininess: 0.44, zBias: -12 });
        if (lane.active) registerBox(bVerts, camera);
        pushStamp(labels, ctx, camera, cm, 24, '0,5 kg', lane.pal.side, alpha);

        // Força restauradora F = −k·x (aponta SEMPRE rumo a x = 0!) e velocidade v (máxima em x = 0!).
        const fDir = -Math.cos(phi);
        const vDir = -Math.sin(phi);
        if (Math.abs(fDir) > 0.08 && (!twin || lane.active)) {
          const tipF: Vec3 = [cm[0] + fDir * 48, cm[1] + 10, lane.z];
          pushVectorArrow3D(items, ctx, camera, [cm[0], cm[1] + 10, lane.z], tipF, cor.weight, { width: 3.5, alpha, zBias: -92 });
          if (!twin) addLabel('F = −kx', [tipF[0], tipF[1] + 14, lane.z], cor.weight, camera, alpha);
        }
        if (Math.abs(vDir) > 0.08 && (phase === 2 || phase === 3 || !twin)) {
          const tipV: Vec3 = [cm[0] + vDir * 44, cm[1] - 4, lane.z];
          pushVectorArrow3D(items, ctx, camera, [cm[0], cm[1] - 4, lane.z], tipV, cor.drive, { width: 3.1, alpha, zBias: -90 });
          if (phase === 2) addLabel('v máx', [tipV[0], tipV[1] - 14, lane.z], cor.drive, camera, alpha);
        }
        if (twin) {
          addLabel(lane.label, [bx, cm[1] + 24, lane.z], lane.active ? cor.resultant : cor.metal, camera, alpha);
        }
        if (lane.active) hotspotAnchor = [bx, cm[1] + 22, lane.z];
      }

      // Etapa 04: Barras 3D de conservação de energia (Ep = cos²φ e Ec = sin²φ pulsando em oposição exata!).
      if (phase === 3) {
        const ep = Math.cos(phi) * Math.cos(phi);
        const ec = Math.sin(phi) * Math.sin(phi);
        const barBaseY = baseY + 38;
        pushOrientedBox(items, ctx, camera, [-34, barBaseY, 26], UX, UY, UZ, 18, Math.max(3, ep * 38), 12, {
          top: cor.weight, front: cor.weight, side: cor.weight,
        }, { zBias: -8 });
        pushOrientedBox(items, ctx, camera, [-4, barBaseY, 26], UX, UY, UZ, 18, Math.max(3, ec * 38), 12, {
          top: cor.drive, front: cor.drive, side: cor.drive,
        }, { zBias: -8 });
        addLabel('Ep', [-34, barBaseY + Math.max(3, ep * 38) + 11, 26], cor.weight, camera);
        addLabel('Ec', [-4, barBaseY + Math.max(3, ec * 38) + 11, 26], cor.drive, camera);
      }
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
