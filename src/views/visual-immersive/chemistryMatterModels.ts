import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryMatterKey } from './chemistryMatterChapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos químicos puros e renderizador 3D volumétrico para os 7 primeiros capítulos do Bloco Q2:
 * - Composição da Matéria e Estados Físicos (`estadosFisicos`)
 * - O Estado Gasoso e Teoria Cinética (`estadoGasoso`)
 * - Estudo dos Gases II: Dalton e Graham (`gasesII`)
 * - Separação de Misturas em Bancada 3D (`separacaoMisturas`)
 * - Transformações Físicas/Químicas e Balanceamento (`transformacoesBalanceamento`)
 * - Massa Atômica, Mol e Massa Molar (`massaMol`)
 * - Determinação de Fórmulas Químicas (`formulasQuimicas`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; benchSide: string;
  glass: string; water: string; oil: string; sand: string; salt: string;
  carbon: string; oxygen: string; hydrogen: string; nitrogen: string; sulfur: string;
  hot: string; cool: string; green: string; accent: string; alert: string;
  guide: string; grid: string;
}> = {
  noite: {
    metal: '#90a6c2', metalDark: '#475a73', bench: '#2b3d57', benchSide: '#1b293d',
    glass: '#cfe0f5', water: '#4096e6', oil: '#f2c14e', sand: '#c89152', salt: '#eef3f8',
    carbon: '#5d7082', oxygen: '#e86858', hydrogen: '#e8eef2', nitrogen: '#5da2f0', sulfur: '#f0cf52',
    hot: '#ff7a4f', cool: '#66c4ff', green: '#7ce2ae', accent: '#f7ca63', alert: '#ff6464',
    guide: '#cbd9f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#3f4d5f', bench: '#8a9aad', benchSide: '#68798c',
    glass: '#3f5368', water: '#3483cc', oil: '#cf9315', sand: '#9c6326', salt: '#6e7b8a',
    carbon: '#465463', oxygen: '#c43e2f', hydrogen: '#cfc7ba', nitrogen: '#2865b0', sulfur: '#c29811',
    hot: '#cf4217', cool: '#1b6fc2', green: '#1d7d52', accent: '#b86c08', alert: '#c92626',
    guide: '#3a3026', grid: '#2a55a51c',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];
const R_ATM = 0.082;

function resetCycle(elapsed: number, still: boolean, travelS = 2.8, holdS = 0.85, fadeS = 0.4, stillU = 0.68) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.18;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

/** Pressão parcial (atm) pela lei dos gases ideais: P = n·R·T / V. */
export const idealGasPressure = (mols: number, tempK: number, volumeL: number) =>
  (mols * R_ATM * tempK) / volumeL;

/** Razão de efusão de Graham: v1 / v2 = √(M2 / M1). */
export const grahamRateRatio = (molarMass1: number, molarMass2: number) =>
  Math.sqrt(molarMass2 / molarMass1);

/** Massa em gramas a partir de mols e massa molar: m = n · M. */
export const massFromMols = (mols: number, molarMass: number) => mols * molarMass;

/** Fator multiplicativo da fórmula molecular: n = M_molecular / M_minima. */
export const molecularFactor = (molecularMass: number, empiricalMass: number) =>
  molecularMass / empiricalMass;

export function chemistryMatterMetricsAt(
  key: ChemistryMatterKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  if (key === 'estadosFisicos') {
    const isEutectic = phase === 4 && scenario === 'alternate';
    const temp = phase === 0 ? -15 : phase === 1 ? 35 : phase === 2 ? 120 : -20 + u * 150;
    return { primaryCoord: u, secondaryValue: temp, tertiaryValue: isEutectic ? 1 : 2 };
  }
  if (key === 'estadoGasoso') {
    const hot = phase === 2 || (phase === 4 && scenario === 'alternate');
    const tempK = hot ? 600 : 300;
    return { primaryCoord: u, secondaryValue: tempK, tertiaryValue: hot ? 2.0 : 1.0 };
  }
  if (key === 'gasesII') {
    const pN2 = idealGasPressure(2, 300, 10);
    const pO2 = idealGasPressure(1, 300, 10);
    if (phase >= 3) {
      const ratio = grahamRateRatio(2, 32);
      const isO2 = phase === 4 && scenario === 'alternate';
      return { primaryCoord: u, secondaryValue: isO2 ? 1 : ratio, tertiaryValue: isO2 ? 32 : 2 };
    }
    return { primaryCoord: u, secondaryValue: pN2 + pO2, tertiaryValue: pN2 };
  }
  if (key === 'separacaoMisturas') {
    const frac = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: phase + 1, tertiaryValue: frac ? 78 : 100 };
  }
  if (key === 'transformacoesBalanceamento') {
    const isChem = phase === 1 || phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: phase === 2 ? 1 : 2, tertiaryValue: isChem ? 1 : 0 };
  }
  if (key === 'massaMol') {
    const isH2O = phase === 4 && scenario === 'primary';
    const mols = phase === 2 ? 2 : 1;
    const M = isH2O ? 18 : 98;
    return { primaryCoord: u, secondaryValue: massFromMols(mols, M), tertiaryValue: M };
  }
  const isMol = phase === 3 || (phase === 4 && scenario === 'alternate');
  return {
    primaryCoord: u,
    secondaryValue: isMol ? 180 : 30,
    tertiaryValue: isMol ? molecularFactor(180, 30) : 1,
  };
}

function makeCamera(stage: StageRect, frame: ImmersiveFrame, baseSpan = 228): Camera3D {
  const stageW = stage.right - stage.left;
  const stageH = stage.bottom - stage.top;
  const scale = Math.min(stageW / baseSpan, stageH / (baseSpan * 0.78)) * (0.96 + (frame.zoom - 1) * 0.5);
  const rot = frame.rotation + (frame.still || frame.dragging ? 0 : Math.sin(frame.elapsed * 0.3) * 0.09);
  const tilt = frame.tilt + (frame.still || frame.dragging ? 0 : Math.cos(frame.elapsed * 0.24) * 0.03);
  return {
    cx: (stage.left + stage.right) / 2,
    cy: (stage.top + stage.bottom) / 2 + stageH * 0.05,
    scale,
    rotation: rot,
    tilt,
    distance: 840,
  };
}

function pushBox(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  center: Vec3, size: Vec3, color: string, alpha?: number,
) {
  const [w, h, d] = size;
  const origin: Vec3 = [center[0], center[1] - h / 2, center[2]];
  pushOrientedBox(items, ctx, camera, origin, UX, UY, UZ, w, h, d, { top: color, front: color, side: color }, alpha !== undefined ? { alpha } : undefined);
}

function drawShadowRect(ctx: CanvasRenderingContext2D, camera: Camera3D, cx: number, y: number, hw: number, hd: number, tema: TemaDaCena) {
  paintGroundShadow(ctx, camera, [[cx - hw, y, -hd], [cx + hw, y, -hd], [cx + hw, y, hd], [cx - hw, y, hd]], tema);
}

function pushGlassTank(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  cx: number, yBottom: number, w: number, h: number, d: number, glassColor: string,
) {
  const hw = w / 2, hd = d / 2, yTop = yBottom + h;
  const corners: Vec3[] = [
    [cx - hw, yBottom, -hd], [cx + hw, yBottom, -hd], [cx + hw, yTop, -hd], [cx - hw, yTop, -hd],
    [cx - hw, yBottom, hd], [cx + hw, yBottom, hd], [cx + hw, yTop, hd], [cx - hw, yTop, hd],
  ];
  pushShadedFace(items, ctx, camera, [corners[0], corners[1], corners[2], corners[3]], glassColor, { alpha: 0.1, strokeColor: hexRgba(glassColor, 0.45), strokeWidth: 1.1, zBias: 16 });
  pushShadedFace(items, ctx, camera, [corners[0], corners[4], corners[7], corners[3]], glassColor, { alpha: 0.1, strokeColor: hexRgba(glassColor, 0.48), strokeWidth: 1.1, zBias: 4 });
  pushShadedFace(items, ctx, camera, [corners[1], corners[5], corners[6], corners[2]], glassColor, { alpha: 0.1, strokeColor: hexRgba(glassColor, 0.48), strokeWidth: 1.1, zBias: 4 });
  pushShadedFace(items, ctx, camera, [corners[4], corners[5], corners[6], corners[7]], glassColor, { alpha: 0.08, strokeColor: hexRgba(glassColor, 0.58), strokeWidth: 1.25, zBias: -16 });
  pushPolyline3D(items, ctx, camera, [corners[3], corners[2], corners[6], corners[7], corners[3]], hexRgba(glassColor, 0.78), { width: 1.7, zBias: -18 });
}

function pushBondRod(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  a: Vec3, b: Vec3, color: string, width = 3.2, dashed = false,
) {
  const pa = project3D(a, camera);
  const pb = project3D(b, camera);
  items.push({
    z: (pa.z + pb.z) / 2 + 0.3,
    draw: () => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(2, width * (pa.scale + pb.scale) * 0.5);
      ctx.lineCap = 'round';
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
      ctx.restore();
    },
  });
}

function drawBurnerFlame(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  x: number, yBase: number, intensity: number, t: number, p: (typeof PALETA)['noite'],
) {
  pushBox(items, ctx, camera, [x, yBase - 8, 0], [34, 10, 26], p.metalDark);
  if (intensity <= 0.05) return;
  const flicker = 1 + 0.14 * Math.sin(t * 11);
  const h = (14 + intensity * 18) * flicker;
  const f1: Vec3[] = [[x - 8, yBase - 2, 0], [x + 8, yBase - 2, 0], [x, yBase + h, 0]];
  const f2: Vec3[] = [[x - 4, yBase - 2, 2], [x + 4, yBase - 2, 2], [x, yBase + h * 0.65, 2]];
  pushShadedFace(items, ctx, camera, f1, p.hot, { alpha: 0.85 });
  pushShadedFace(items, ctx, camera, f2, p.accent, { alpha: 0.92 });
}

export function makeChemistryMatterPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: ChemistryMatterKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, pal, tema, elapsed, still, mobile } = frame;
    const p = PALETA[tema];
    paintBackdrop(frame, particles);

    const camera = makeCamera(stage, frame, kind === 'separacaoMisturas' ? 248 : 230);
    const items: RenderItem3D[] = [];
    const labels: (() => void)[] = [];
    const floorY = -66;
    paintFloorGrid(ctx, camera, { xMin: -130, xMax: 130, zMin: -64, zMax: 64, y: floorY, stepX: 26, stepZ: 26 }, p.grid);

    const t = still ? 1.45 : elapsed;
    const { u } = resetCycle(elapsed, still);
    let anchor: Vec3 = [0, 12, 0];

    const addLabel = (text: string, pos: Vec3, color = p.guide, fontSize = mobile ? 10.5 : 11.5) => {
      labels.push(() => {
        const pr = project3D(pos, camera);
        writeCanvasLabel(ctx, text, pr.x, pr.y, {
          color,
          haloColor: pal.fundo,
          bounds: stage,
          font: `700 ${fontSize}px Inter, Arial, sans-serif`,
        });
      });
    };

    if (kind === 'estadosFisicos') {
      const showCurve = phase >= 3;
      const isEutectic = phase === 4 && scenario === 'alternate';
      const boxX = showCurve ? -62 : 0;
      drawShadowRect(ctx, camera, boxX, floorY, 56, 38, tema);
      pushBox(items, ctx, camera, [boxX, floorY + 6, 0], [104, 12, 74], p.bench);
      pushGlassTank(items, ctx, camera, boxX, floorY + 12, 92, 92, 62, p.glass);

      const mode = phase === 0 ? 0 : phase === 1 ? 1 : phase === 2 ? 2 : u < 0.35 ? 0 : u < 0.7 ? 1 : 2;
      if (mode >= 1) drawBurnerFlame(items, ctx, camera, boxX, floorY + 4, mode === 2 ? 1 : 0.55, t, p);

      for (let ix = 0; ix < 3; ix++) {
        for (let iy = 0; iy < 3; iy++) {
          for (let iz = 0; iz < 2; iz++) {
            const idx = ix * 6 + iy * 2 + iz;
            let px: number, py: number, pz: number;
            if (mode === 0) {
              px = boxX - 24 + ix * 24 + Math.sin(t * 9 + idx) * 1.4;
              py = floorY + 28 + iy * 20 + Math.cos(t * 8 + idx * 1.3) * 1.4;
              pz = -12 + iz * 24 + Math.sin(t * 7 + idx) * 1.2;
            } else if (mode === 1) {
              px = boxX - 30 + ((idx * 17 + t * 24) % 60);
              py = floorY + 24 + (idx % 3) * 14 + Math.sin(t * 3.4 + idx) * 5;
              pz = Math.cos(t * 2.2 + idx * 1.7) * 18;
            } else {
              px = boxX + Math.sin(t * (2.6 + (idx % 3) * 0.6) + idx * 1.3) * 36;
              py = floorY + 56 + Math.cos(t * (2.2 + (idx % 4) * 0.5) + idx) * 34;
              pz = Math.sin(t * 2.8 + idx * 2.1) * 22;
            }
            const col = mode === 0 ? p.cool : mode === 1 ? p.water : p.hot;
            pushSphere3D(items, ctx, camera, [px, py, pz], 6.4, col);
          }
        }
      }
      addLabel(mode === 0 ? 'Sólido (rede)' : mode === 1 ? 'Líquido (fluxo)' : 'Gás (livre)', [boxX, floorY + 114, 0], p.guide);

      if (showCurve) {
        const gx = 42, gw = 88, gy = floorY + 16, gh = 82;
        pushBox(items, ctx, camera, [gx + gw / 2, gy + gh / 2, -16], [gw + 16, gh + 16, 6], p.benchSide);
        pushPolyline3D(items, ctx, camera, [[gx, gy + gh, -10], [gx, gy, -10], [gx + gw, gy, -10]], p.guide, { width: 1.8 });
        const pts: Vec3[] = isEutectic
          ? [[gx, gy + 6, -8], [gx + 16, gy + 26, -8], [gx + 38, gy + 26, -8], [gx + 58, gy + 52, -8], [gx + 76, gy + 68, -8], [gx + 88, gy + 80, -8]]
          : [[gx, gy + 6, -8], [gx + 16, gy + 26, -8], [gx + 36, gy + 26, -8], [gx + 56, gy + 60, -8], [gx + 76, gy + 60, -8], [gx + 88, gy + 78, -8]];
        pushPolyline3D(items, ctx, camera, pts, isEutectic ? p.accent : p.green, { width: 3.2 });
        const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
        const f = u * (pts.length - 1) - seg;
        const dotPos: Vec3 = [
          pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * f,
          pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * f,
          -6,
        ];
        pushSphere3D(items, ctx, camera, dotPos, 5.2, p.hot);
        addLabel(isEutectic ? 'Eutética: TF fixa, TE varia' : 'Pura: TF e TE fixas', [gx + gw / 2, gy + gh + 16, -8], isEutectic ? p.accent : p.green);
        anchor = [gx + gw / 2, gy + gh * 0.55, -6];
      } else {
        anchor = [boxX, floorY + 62, 0];
      }
    } else if (kind === 'estadoGasoso') {
      const hot = phase === 2 || (phase === 4 && scenario === 'alternate');
      const highP = phase === 3;
      const speed = hot ? 5.2 : highP ? 1.8 : 2.7;
      drawShadowRect(ctx, camera, 0, floorY, 72, 44, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [132, 12, 82], p.bench);
      const tankH = highP ? 66 : 96;
      pushGlassTank(items, ctx, camera, -10, floorY + 12, 108, tankH, 66, p.glass);
      pushBox(items, ctx, camera, [-10, floorY + 12 + tankH + 4, 0], [112, 9, 70], p.metal);
      if (hot) drawBurnerFlame(items, ctx, camera, -10, floorY + 2, 1, t, p);

      const nPart = highP ? 16 : 12;
      for (let i = 0; i < nPart; i++) {
        const px = -10 + Math.sin(t * (speed * (0.7 + (i % 4) * 0.18)) + i * 1.9) * 44;
        const py = floorY + 22 + ((Math.cos(t * (speed * (0.65 + (i % 3) * 0.22)) + i * 2.3) + 1) * 0.5) * (tankH - 20);
        const pz = Math.sin(t * speed * 0.8 + i * 1.4) * 22;
        const nearWall = Math.abs(px + 10) > 38 || py > floorY + tankH + 2;
        pushSphere3D(items, ctx, camera, [px, py, pz], highP ? 7.2 : 5.8, nearWall && phase >= 1 ? p.accent : hot ? p.hot : p.cool);
        if (highP && i < 6) {
          const j = i + 6;
          const qx = -10 + Math.sin(t * (speed * (0.7 + (j % 4) * 0.18)) + j * 1.9) * 44;
          const qy = floorY + 22 + ((Math.cos(t * (speed * (0.65 + (j % 3) * 0.22)) + j * 2.3) + 1) * 0.5) * (tankH - 20);
          if (Math.hypot(px - qx, py - qy) < 38) {
            pushBondRod(items, ctx, camera, [px, py, pz], [qx, qy, 0], hexRgba(p.accent, 0.7), 1.8, true);
          }
        }
      }
      const gx = 78, gy = floorY + 62;
      pushRope3D(items, ctx, camera, [44, gy - 12, 0], [gx - 16, gy - 12, 0], p.metalDark, { width: 3.2 });
      pushSphere3D(items, ctx, camera, [gx, gy, 0], 20, p.metal);
      pushSphere3D(items, ctx, camera, [gx, gy, 5], 16, tema === 'noite' ? '#172336' : '#f7f3eb');
      const ang = -2.2 + (hot ? 2.15 : highP ? 2.5 : 1.05) + Math.sin(t * 7) * (hot ? 0.08 : 0.03);
      pushVectorArrow3D(items, ctx, camera, [gx, gy, 10], [gx + Math.cos(ang) * 13, gy + Math.sin(ang) * 13, 10], hot ? p.hot : p.green, { width: 2.2 });
      addLabel(hot ? '600 K · 2,0 atm' : highP ? 'Alta P · gás real' : '300 K · 1,0 atm', [gx, gy + 28, 0], hot ? p.hot : p.green);
      addLabel('V rígido (constante)', [-10, floorY + tankH + 28, 0], p.guide);
      anchor = [-10, floorY + tankH * 0.6, 0];
    } else if (kind === 'gasesII') {
      const graham = phase >= 3;
      const isO2 = phase === 4 && scenario === 'alternate';
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [184, 12, 74], p.bench);
      if (!graham) {
        pushGlassTank(items, ctx, camera, -12, floorY + 12, 134, 92, 62, p.glass);
        for (let i = 0; i < 12; i++) {
          const isN = i < 8;
          const cx = -12 + Math.sin(t * (2.2 + (i % 3) * 0.5) + i * 1.7) * 52;
          const cy = floorY + 58 + Math.cos(t * (2.0 + (i % 4) * 0.4) + i * 2.1) * 34;
          const cz = Math.sin(t * 2.4 + i) * 20;
          const col = isN ? p.nitrogen : p.oxygen;
          pushSphere3D(items, ctx, camera, [cx - 4, cy, cz], 5.2, col);
          pushSphere3D(items, ctx, camera, [cx + 4, cy, cz], 5.2, col);
        }
        const bx = 76;
        pushBox(items, ctx, camera, [bx, floorY + 12 + 28, 0], [18, 56, 18], p.nitrogen);
        pushBox(items, ctx, camera, [bx, floorY + 12 + 56 + 14, 0], [18, 28, 18], p.oxygen);
        addLabel('P(N₂) = 4,92', [bx, floorY + 38, 18], p.nitrogen, 10);
        addLabel('P(O₂) = 2,46', [bx, floorY + 84, 18], p.oxygen, 10);
        addLabel('P_total = 7,38 atm', [-12, floorY + 114, 0], p.accent);
        anchor = [-12, floorY + 62, 0];
      } else {
        pushGlassTank(items, ctx, camera, -44, floorY + 12, 82, 88, 58, p.glass);
        pushGlassTank(items, ctx, camera, 44, floorY + 12, 82, 88, 58, p.glass);
        pushBox(items, ctx, camera, [0, floorY + 32, 0], [6, 36, 58], p.metal);
        pushBox(items, ctx, camera, [0, floorY + 84, 0], [6, 32, 58], p.metal);
        const fast = !isO2;
        const speed = fast ? 3.8 : 1.05;
        const col = fast ? p.cool : p.oxygen;
        const r = fast ? 4.8 : 7.6;
        for (let i = 0; i < 10; i++) {
          const prog = ((t * speed * 0.24 + i * 0.13) % 1);
          const x = -74 + prog * 148;
          const pinch = Math.exp(-Math.pow(x / 18, 2));
          const y = floorY + 56 + Math.sin(i * 2.1 + t * 2) * 26 * (1 - pinch * 0.85);
          const z = Math.cos(i * 1.7 + t * 2) * 16 * (1 - pinch * 0.85);
          pushSphere3D(items, ctx, camera, [x, y, z], r, col);
        }
        pushVectorArrow3D(items, ctx, camera, [-12, floorY + 56, 16], [fast ? 44 : 18, floorY + 56, 16], fast ? p.green : p.oxygen, { width: 2.8 });
        addLabel(fast ? 'H₂ (M = 2 · v = 4×)' : 'O₂ (M = 32 · v = 1×)', [0, floorY + 112, 0], fast ? p.green : p.oxygen);
        addLabel('Orifício', [0, floorY + 56, 32], p.accent, 10);
        anchor = [0, floorY + 58, 0];
      }
    } else if (kind === 'separacaoMisturas') {
      drawShadowRect(ctx, camera, 0, floorY, 96, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [196, 12, 76], p.bench);

      if (phase === 0) {
        pushGlassTank(items, ctx, camera, 0, floorY + 12, 92, 96, 62, p.glass);
        pushBox(items, ctx, camera, [0, floorY + 21, 0], [84, 16, 54], p.sand);
        pushBox(items, ctx, camera, [0, floorY + 48, 0], [84, 38, 54], p.water, 0.72);
        pushBox(items, ctx, camera, [0, floorY + 76, 0], [84, 18, 54], p.oil, 0.84);
        for (let i = 0; i < 8; i++) {
          const sx = -26 + i * 7.5;
          const sy = floorY + 44 + Math.sin(t * 2 + i) * 9;
          pushSphere3D(items, ctx, camera, [sx, sy, 8], 2.6, p.salt);
        }
        addLabel('Óleo (menos denso)', [68, floorY + 78, 0], p.oil, 10);
        addLabel('Água + NaCl', [66, floorY + 48, 0], p.water, 10);
        addLabel('Areia (fundo)', [64, floorY + 20, 0], p.sand, 10);
        anchor = [0, floorY + 56, 0];
      } else if (phase === 1) {
        pushGlassTank(items, ctx, camera, 0, floorY + 12, 68, 44, 52, p.glass);
        const liquidH = 10 + u * 22;
        pushBox(items, ctx, camera, [0, floorY + 12 + liquidH / 2, 0], [62, liquidH, 46], p.water, 0.75);
        const fy = floorY + 72;
        pushShadedFace(items, ctx, camera, [[-28, fy + 32, 0], [28, fy + 32, 0], [5, fy, 0], [-5, fy, 0]], p.glass, { alpha: 0.34, strokeColor: p.glass, strokeWidth: 1.5 });
        pushShadedFace(items, ctx, camera, [[-22, fy + 28, 2], [22, fy + 28, 2], [4, fy + 4, 2], [-4, fy + 4, 2]], '#f2ede1', { alpha: 0.82 });
        for (let i = 0; i < 9; i++) {
          pushSphere3D(items, ctx, camera, [-10 + (i % 3) * 10, fy + 16 + Math.floor(i / 3) * 4, 5], 3.4, p.sand);
        }
        const dropY = fy - ((t * 48) % 34);
        pushSphere3D(items, ctx, camera, [0, dropY, 4], 3.8, p.water);
        addLabel('Areia retida no filtro', [0, fy + 44, 0], p.sand);
        addLabel('Água + óleo filtrados', [66, floorY + 28, 0], p.water, 10);
        anchor = [0, fy + 14, 0];
      } else if (phase === 2) {
        pushGlassTank(items, ctx, camera, 0, floorY + 12, 58, 36, 46, p.glass);
        const drained = 6 + u * 22;
        pushBox(items, ctx, camera, [0, floorY + 12 + drained / 2, 0], [52, drained, 40], p.water, 0.78);
        const fy = floorY + 62;
        pushShadedFace(items, ctx, camera, [[-28, fy + 44, 0], [28, fy + 44, 0], [6, fy, 0], [-6, fy, 0]], p.glass, { alpha: 0.28, strokeColor: p.glass, strokeWidth: 1.5 });
        const waterRem = Math.max(4, 20 * (1 - u));
        pushBox(items, ctx, camera, [0, fy + 4 + waterRem / 2, 0], [22, waterRem, 18], p.water, 0.82);
        pushBox(items, ctx, camera, [0, fy + 8 + waterRem + 10, 0], [36, 16, 22], p.oil, 0.88);
        pushBox(items, ctx, camera, [0, fy - 3, 4], [20, 5, 6], p.hot);
        if (u < 0.92) {
          const dropY = fy - 6 - ((t * 54) % 28);
          pushSphere3D(items, ctx, camera, [0, dropY, 4], 3.4, p.water);
        }
        addLabel('Óleo isolado em cima', [58, fy + 32, 0], p.oil, 10);
        addLabel('Torneira drena água', [58, fy - 2, 0], p.water, 10);
        anchor = [0, fy + 16, 0];
      } else {
        const frac = phase === 4 && scenario === 'alternate';
        const bx = -58, cx = 64;
        drawBurnerFlame(items, ctx, camera, bx, floorY + 4, 1, t, p);
        pushSphere3D(items, ctx, camera, [bx, floorY + 34, 0], 24, p.water);
        if (!frac) {
          for (let i = 0; i < 6; i++) pushSphere3D(items, ctx, camera, [bx - 10 + i * 4, floorY + 18, 12], 3.1, p.salt);
        }
        const topY = frac ? floorY + 108 : floorY + 84;
        pushBox(items, ctx, camera, [bx, (floorY + 52 + topY) / 2, 0], [frac ? 18 : 10, topY - (floorY + 52), frac ? 18 : 10], p.glass, 0.55);
        if (frac) {
          for (let k = 0; k < 4; k++) {
            pushBox(items, ctx, camera, [bx, floorY + 62 + k * 11, 0], [16, 2.5, 16], p.accent);
          }
        }
        pushRope3D(items, ctx, camera, [bx + 6, topY - 4, 0], [cx, floorY + 52, 0], hexRgba(p.cool, 0.55), { width: 11 });
        pushRope3D(items, ctx, camera, [bx + 6, topY - 4, 0], [cx, floorY + 52, 0], p.glass, { width: 4 });
        for (let i = 0; i < 5; i++) {
          const f = ((t * 0.45 + i * 0.2) % 1);
          const vx = bx + 6 + (cx - bx - 6) * f;
          const vy = topY - 4 + (floorY + 52 - (topY - 4)) * f;
          pushSphere3D(items, ctx, camera, [vx, vy, 5], 3.8, f < 0.5 ? p.hot : p.cool);
        }
        pushGlassTank(items, ctx, camera, cx, floorY + 12, 46, 36, 40, p.glass);
        const colH = 8 + u * 18;
        pushBox(items, ctx, camera, [cx, floorY + 12 + colH / 2, 0], [40, colH, 34], frac ? p.green : p.cool, 0.8);
        addLabel(frac ? 'Coluna fracionada' : 'NaCl fica no balão', [bx, topY + 16, 0], frac ? p.accent : p.salt, 10);
        addLabel(frac ? 'Etanol (78 °C)' : 'Água pura (100 °C)', [cx, floorY + 62, 0], frac ? p.green : p.cool, 10);
        anchor = [0, floorY + 72, 0];
      }
    } else if (kind === 'transformacoesBalanceamento') {
      const isPhys = phase === 0 || (phase === 4 && scenario === 'primary');
      const unbal = phase === 2;
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      if (isPhys) {
        for (let i = 0; i < 6; i++) {
          const sx = -68 + (i % 3) * 26;
          const sy = floorY + 34 + Math.floor(i / 3) * 26;
          const tx = 18 + (i % 3) * 32 + Math.sin(t * 2.2 + i) * 6;
          const ty = floorY + 30 + Math.floor(i / 3) * 30 + Math.cos(t * 2.0 + i) * 5;
          const mix = smoothStep(u);
          const ox = sx + (tx - sx) * mix;
          const oy = sy + (ty - sy) * mix;
          const oz = Math.sin(i * 1.4) * 14;
          const h1: Vec3 = [ox - 9, oy + 7, oz + 3];
          const h2: Vec3 = [ox + 9, oy + 7, oz - 3];
          pushBondRod(items, ctx, camera, [ox, oy, oz], h1, p.guide, 2.4);
          pushBondRod(items, ctx, camera, [ox, oy, oz], h2, p.guide, 2.4);
          pushSphere3D(items, ctx, camera, [ox, oy, oz], 7.4, p.oxygen);
          pushSphere3D(items, ctx, camera, h1, 4.6, p.hydrogen);
          pushSphere3D(items, ctx, camera, h2, 4.6, p.hydrogen);
        }
        addLabel('H₂O intacta (física)', [0, floorY + 102, 0], p.cool);
        anchor = [0, floorY + 52, 0];
      } else {
        const mix = smoothStep(u);
        const o1: Vec3 = [-14 * (1 - mix) - 42 * mix, floorY + 54, 0];
        const o2: Vec3 = [14 * (1 - mix) + 42 * mix, floorY + 54, 0];
        if (mix < 0.55) pushBondRod(items, ctx, camera, o1, o2, p.hot, 3.2, mix > 0.25);
        pushSphere3D(items, ctx, camera, o1, 9.5, p.oxygen);
        pushSphere3D(items, ctx, camera, o2, 9.5, unbal && mix > 0.5 ? p.alert : p.oxygen);

        const h1a: Vec3 = [-66 * (1 - mix) + (o1[0] - 13) * mix, floorY + 58 + 10 * mix, 6];
        const h1b: Vec3 = [-50 * (1 - mix) + (o1[0] + 13) * mix, floorY + 58 + 10 * mix, -6];
        if (mix < 0.45) pushBondRod(items, ctx, camera, h1a, h1b, p.guide, 2.6, mix > 0.2);
        if (mix > 0.45) {
          pushBondRod(items, ctx, camera, o1, h1a, p.green, 2.8);
          pushBondRod(items, ctx, camera, o1, h1b, p.green, 2.8);
        }
        pushSphere3D(items, ctx, camera, h1a, 5.8, p.hydrogen);
        pushSphere3D(items, ctx, camera, h1b, 5.8, p.hydrogen);

        if (!unbal) {
          const h2a: Vec3 = [50 * (1 - mix) + (o2[0] - 13) * mix, floorY + 58 + 10 * mix, 6];
          const h2b: Vec3 = [66 * (1 - mix) + (o2[0] + 13) * mix, floorY + 58 + 10 * mix, -6];
          if (mix < 0.45) pushBondRod(items, ctx, camera, h2a, h2b, p.guide, 2.6, mix > 0.2);
          if (mix > 0.45) {
            pushBondRod(items, ctx, camera, o2, h2a, p.green, 2.8);
            pushBondRod(items, ctx, camera, o2, h2b, p.green, 2.8);
          }
          pushSphere3D(items, ctx, camera, h2a, 5.8, p.hydrogen);
          pushSphere3D(items, ctx, camera, h2b, 5.8, p.hydrogen);
          addLabel('2 H₂ + O₂ → 2 H₂O (4 H + 2 O)', [0, floorY + 104, 0], p.green);
        } else {
          addLabel('ERRO: 1 átomo O sobrando!', [42, floorY + 86, 0], p.alert);
          addLabel('H₂ + O₂ → H₂O + (?)', [0, floorY + 106, 0], p.alert);
        }
        anchor = [0, floorY + 58, 0];
      }
    } else if (kind === 'massaMol') {
      drawShadowRect(ctx, camera, 0, floorY, 88, 40, tema);
      if (phase === 0) {
        const cy = floorY + 58;
        const spin = t * 0.65;
        const rotY = (v: Vec3): Vec3 => [v[0] * Math.cos(spin) - v[2] * Math.sin(spin), v[1] + cy, v[0] * Math.sin(spin) + v[2] * Math.cos(spin)];
        const sPos = rotY([0, 0, 0]);
        const oTop = rotY([0, 24, 10]);
        const oBot = rotY([0, -22, -12]);
        const oL = rotY([-24, 4, -8]);
        const oR = rotY([24, 4, 8]);
        const hL = rotY([-40, 14, -10]);
        const hR = rotY([40, 14, 10]);
        for (const o of [oTop, oBot, oL, oR]) pushBondRod(items, ctx, camera, sPos, o, p.guide, 3.2);
        pushBondRod(items, ctx, camera, oL, hL, p.guide, 2.6);
        pushBondRod(items, ctx, camera, oR, hR, p.guide, 2.6);
        pushSphere3D(items, ctx, camera, sPos, 13, p.sulfur);
        for (const o of [oTop, oBot, oL, oR]) pushSphere3D(items, ctx, camera, o, 9.5, p.oxygen);
        pushSphere3D(items, ctx, camera, hL, 6, p.hydrogen);
        pushSphere3D(items, ctx, camera, hR, 6, p.hydrogen);
        addLabel('S (32) + 4 O (64) + 2 H (2) = 98 u', [0, floorY + 106, 0], p.accent);
        anchor = [0, cy, 0];
      } else {
        const isH2O = phase === 4 && scenario === 'primary';
        const is2Mols = phase === 2;
        const targetG = isH2O ? 18 : is2Mols ? 196 : 98;
        const dispG = Math.round(targetG * (0.2 + 0.8 * smoothStep(u)));
        pushBox(items, ctx, camera, [0, floorY + 14, 0], [124, 24, 78], p.metalDark);
        pushBox(items, ctx, camera, [0, floorY + 29, 0], [86, 6, 62], p.metal);
        pushBox(items, ctx, camera, [0, floorY + 14, 40], [64, 14, 2], '#122230');
        addLabel(`${dispG} g`, [0, floorY + 14, 43], p.green, 12.5);

        const fillH = isH2O ? 14 : is2Mols ? 52 : 30;
        const curFill = Math.max(4, fillH * smoothStep(u));
        pushGlassTank(items, ctx, camera, 0, floorY + 32, 66, 64, 50, p.glass);
        pushBox(items, ctx, camera, [0, floorY + 32 + curFill / 2, 0], [60, curFill, 44], isH2O ? p.cool : p.sulfur, 0.78);
        for (let i = 0; i < 8; i++) {
          const px = -20 + (i % 4) * 13 + Math.sin(t * 2.5 + i) * 3;
          const py = floorY + 38 + Math.min(curFill - 6, 8 + Math.floor(i / 4) * 12);
          pushSphere3D(items, ctx, camera, [px, py, 6], 3.8, isH2O ? p.oxygen : p.accent);
        }
        addLabel(phase === 3 ? 'Massa (g) ↔ Mol ↔ 6,02×10²³' : isH2O ? '1 mol H₂O = 18 g' : is2Mols ? '2 mols H₂SO₄ = 196 g' : '1 mol H₂SO₄ = 98 g', [0, floorY + 110, 0], p.accent);
        anchor = [0, floorY + 62, 0];
      }
    } else {
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      if (phase <= 1) {
        const isMol = phase === 1;
        const hC = isMol ? 38 : 44;
        const hH = isMol ? 76 : 12;
        const hO = isMol ? 38 : 58;
        const grow = 0.25 + 0.75 * smoothStep(u);
        pushBox(items, ctx, camera, [-54, floorY + (hC * grow) / 2 + 8, 0], [32, hC * grow, 32], p.carbon);
        pushBox(items, ctx, camera, [0, floorY + (hH * grow) / 2 + 8, 0], [32, hH * grow, 32], p.hydrogen);
        pushBox(items, ctx, camera, [54, floorY + (hO * grow) / 2 + 8, 0], [32, hO * grow, 32], p.oxygen);
        addLabel(isMol ? 'C: 3,33 mol' : 'C: 40,0 g', [-54, floorY + hC * grow + 20, 0], p.guide);
        addLabel(isMol ? 'H: 6,70 mol' : 'H: 6,7 g', [0, floorY + hH * grow + 20, 0], p.accent);
        addLabel(isMol ? 'O: 3,33 mol' : 'O: 53,3 g', [54, floorY + hO * grow + 20, 0], p.oxygen);
        anchor = [0, floorY + 52, 0];
      } else {
        const isRing = phase === 3 || (phase === 4 && scenario === 'alternate');
        const cy = floorY + 58;
        if (!isRing) {
          const cPos: Vec3 = [0, cy, 0];
          const oPos: Vec3 = [0, cy + 28, 0];
          const h1: Vec3 = [-24, cy - 16, 8];
          const h2: Vec3 = [24, cy - 16, -8];
          pushBondRod(items, ctx, camera, cPos, oPos, p.hot, 4.2);
          pushBondRod(items, ctx, camera, cPos, h1, p.guide, 3);
          pushBondRod(items, ctx, camera, cPos, h2, p.guide, 3);
          pushSphere3D(items, ctx, camera, cPos, 11, p.carbon);
          pushSphere3D(items, ctx, camera, oPos, 10, p.oxygen);
          pushSphere3D(items, ctx, camera, h1, 6.5, p.hydrogen);
          pushSphere3D(items, ctx, camera, h2, 6.5, p.hydrogen);
          addLabel('Fórmula mínima: CH₂O (30 g/mol)', [0, cy + 50, 0], p.accent);
          anchor = [0, cy, 0];
        } else {
          const mix = smoothStep(u);
          const ringR = 34 + (1 - mix) * 28;
          const pts: Vec3[] = [];
          for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + t * 0.45;
            pts.push([Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR * 0.85, (i % 2 === 0 ? 7 : -7)]);
          }
          for (let i = 0; i < 6; i++) {
            const cur = pts[i];
            const nxt = pts[(i + 1) % 6];
            if (mix > 0.35) pushBondRod(items, ctx, camera, cur, nxt, p.green, 3.2);
            pushSphere3D(items, ctx, camera, cur, 9.2, i === 0 ? p.oxygen : p.carbon);
            const out: Vec3 = [cur[0] * 1.48, cy + (cur[1] - cy) * 1.48, cur[2]];
            pushBondRod(items, ctx, camera, cur, out, p.guide, 2.2);
            pushSphere3D(items, ctx, camera, out, 6.2, i === 0 ? p.carbon : p.oxygen);
          }
          addLabel('6 × CH₂O → Glicose C₆H₁₂O₆ (180 g/mol)', [0, cy + 58, 0], p.green);
          anchor = [0, cy, 0];
        }
      }
    }

    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.draw();
    for (const drawLbl of labels) drawLbl();

    const projected = project3D(anchor, camera);
    const canvasObstacles: OverlayBox[] = [
      { x: projected.x - 24, y: projected.y - 24, width: 48, height: 48 },
    ];
    placeHotspot(frame, projected, hotspot, { canvasObstacles });
  };
}
