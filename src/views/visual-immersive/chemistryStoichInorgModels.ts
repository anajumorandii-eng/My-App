import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryStoichInorgKey } from './chemistryStoichInorgChapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos químicos puros e renderizador 3D volumétrico para os 6 capítulos finais do Bloco Q2:
 * - Estequiometria e Leis Ponderais (`leisPonderais`)
 * - Cálculos Estequiométricos e Reagente Limitante (`calculosEstequiometricos`)
 * - Química Inorgânica: Ácidos, Bases, Sais e Óxidos Anfóteros (`quimicaInorganica`)
 * - Equações Iônicas, Brønsted-Lowry e Lewis (`equacoesIonicas`)
 * - Processos de Oxirredução: Zn + Cu²⁺ (`oxirreducao`)
 * - Química Ambiental: Eutrofização, Chuva Ácida e Efeito Estufa (`quimicaAmbiental`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; benchSide: string;
  glass: string; water: string; copper: string; zinc: string; copperIon: string;
  carbon: string; oxygen: string; hydrogen: string; nitrogen: string; chlorine: string; boron: string;
  acid: string; base: string; algae: string; darkWater: string; sun: string; ir: string;
  green: string; accent: string; alert: string; guide: string; grid: string;
}> = {
  noite: {
    metal: '#90a6c2', metalDark: '#475a73', bench: '#2b3d57', benchSide: '#1b293d',
    glass: '#cfe0f5', water: '#3d94e3', copper: '#d67342', zinc: '#a9b7c9', copperIon: '#42a5f5',
    carbon: '#5d7082', oxygen: '#e86858', hydrogen: '#e8eef2', nitrogen: '#5da2f0', chlorine: '#56c48c', boron: '#d486e8',
    acid: '#ff6e5a', base: '#5aa6ff', algae: '#59c96c', darkWater: '#2b3d35', sun: '#ffd966', ir: '#ff7043',
    green: '#7ce2ae', accent: '#f7ca63', alert: '#ff6464', guide: '#cbd9f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#3f4d5f', bench: '#8a9aad', benchSide: '#68798c',
    glass: '#3f5368', water: '#3483cc', copper: '#b85322', zinc: '#7c8b9c', copperIon: '#1f78c8',
    carbon: '#465463', oxygen: '#c43e2f', hydrogen: '#cfc7ba', nitrogen: '#2865b0', chlorine: '#278757', boron: '#963eb0',
    acid: '#cc3522', base: '#1e66b8', algae: '#2f8c42', darkWater: '#506154', sun: '#cf950c', ir: '#cc3c14',
    green: '#1d7d52', accent: '#b86c08', alert: '#c92626', guide: '#3a3026', grid: '#2a55a51c',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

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

/** Cálculo puro de síntese de NH3 (N2 + 3 H2 -> 2 NH3) com limitante, excesso e rendimento. */
export function ammoniaStoichiometry(molsN2: number, molsH2: number, yieldFraction = 1) {
  const rounds = Math.min(molsN2 / 1, molsH2 / 3);
  const theoreticalNH3 = rounds * 2;
  return {
    limiting: molsN2 <= molsH2 / 3 ? 'N2' : 'H2',
    producedNH3: theoreticalNH3 * yieldFraction,
    excessN2: Math.max(0, molsN2 - rounds),
    excessH2: Math.max(0, molsH2 - rounds * 3),
  };
}

/** Variação de massa conservada pela Lei de Lavoisier. */
export const lavoisierProductMass = (massA: number, massB: number) => massA + massB;

/** Variação de NOX em oxirredução (ΔNOX = final − inicial). */
export const noxDelta = (initialNox: number, finalNox: number) => finalNox - initialNox;

export function chemistryStoichInorgMetricsAt(
  key: ChemistryStoichInorgKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  if (key === 'leisPonderais') {
    const isCO = phase === 4 && scenario === 'alternate';
    const scale = phase === 2 ? 2 : 1;
    const mC = 3 * scale;
    const mO = (isCO ? 4 : 8) * scale;
    return { primaryCoord: u, secondaryValue: lavoisierProductMass(mC, mO), tertiaryValue: mO / mC };
  }
  if (key === 'calculosEstequiometricos') {
    const yld = phase === 4 && scenario === 'alternate' ? 0.75 : 1;
    const res = ammoniaStoichiometry(1, 4, yld);
    return { primaryCoord: u, secondaryValue: res.producedNH3, tertiaryValue: res.excessH2 };
  }
  if (key === 'quimicaInorganica') {
    const isBase = phase === 1 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isBase ? 12 : phase === 2 ? 7 : 2, tertiaryValue: isBase ? -1 : 1 };
  }
  if (key === 'equacoesIonicas') {
    const isLewis = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isLewis ? 2 : 1, tertiaryValue: isLewis ? 109.5 : 1 };
  }
  if (key === 'oxirreducao') {
    const inert = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: inert ? 0 : noxDelta(0, 2), tertiaryValue: inert ? 0 : noxDelta(2, 0) };
  }
  const isGreenhouse = phase === 4 && scenario === 'alternate';
  const o2Level = phase === 0 ? 9 : phase === 1 ? 5 : phase === 2 || (phase === 4 && !isGreenhouse) ? 1.2 : 6;
  return { primaryCoord: u, secondaryValue: o2Level, tertiaryValue: isGreenhouse ? 1 : 0 };
}

function makeCamera(stage: StageRect, frame: ImmersiveFrame, baseSpan = 230): Camera3D {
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

export function makeChemistryStoichInorgPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: ChemistryStoichInorgKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, pal, tema, elapsed, still, mobile } = frame;
    const p = PALETA[tema];
    paintBackdrop(frame, particles);

    const camera = makeCamera(stage, frame, 232);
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

    if (kind === 'leisPonderais') {
      const openSystem = phase === 1;
      const isCO = phase === 4 && scenario === 'alternate';
      const doubled = phase === 2;
      const tiltAng = openSystem ? -0.18 * smoothStep(u) : 0;
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [76, 14, 48], p.metalDark);
      pushBox(items, ctx, camera, [0, floorY + 42, 0], [12, 58, 12], p.metal);
      const pivotY = floorY + 70;
      const dx = 66 * Math.cos(tiltAng);
      const dy = 66 * Math.sin(tiltAng);
      const leftEnd: Vec3 = [-dx, pivotY - dy, 0];
      const rightEnd: Vec3 = [dx, pivotY + dy, 0];
      pushRope3D(items, ctx, camera, leftEnd, rightEnd, p.accent, { width: 5.2 });
      pushSphere3D(items, ctx, camera, [0, pivotY, 4], 6.2, p.accent);

      const lPanY = leftEnd[1] - 28;
      const rPanY = rightEnd[1] - 28;
      pushRope3D(items, ctx, camera, leftEnd, [leftEnd[0], lPanY, 0], p.metal, { width: 2 });
      pushRope3D(items, ctx, camera, rightEnd, [rightEnd[0], rPanY, 0], p.metal, { width: 2 });
      pushBox(items, ctx, camera, [leftEnd[0], lPanY, 0], [48, 5, 36], p.metal);
      pushBox(items, ctx, camera, [rightEnd[0], rPanY, 0], [48, 5, 36], p.metal);

      pushGlassTank(items, ctx, camera, leftEnd[0], lPanY + 3, 40, 44, 30, p.glass);
      if (!openSystem) {
        pushBox(items, ctx, camera, [leftEnd[0], lPanY + 49, 0], [42, 5, 32], p.accent);
      }
      const nMol = doubled ? 4 : 2;
      for (let i = 0; i < nMol; i++) {
        const my = openSystem
          ? lPanY + 18 + u * 54 + i * 10
          : lPanY + 18 + Math.sin(t * 2.5 + i * 1.6) * 10 + (i % 2) * 10;
        const mx = leftEnd[0] - 8 + (i % 2) * 16 + Math.cos(t * 2 + i) * 4;
        pushSphere3D(items, ctx, camera, [mx, my, 4], 5.2, p.carbon);
        pushSphere3D(items, ctx, camera, [mx + 7, my, 4], 4.4, p.oxygen);
        if (!isCO) pushSphere3D(items, ctx, camera, [mx - 7, my, 4], 4.4, p.oxygen);
      }
      const totalMass = doubled ? 22 : isCO ? 7 : 11;
      const weightH = doubled ? 30 : isCO ? 14 : 22;
      pushBox(items, ctx, camera, [rightEnd[0], rPanY + 3 + weightH / 2, 0], [26, weightH, 24], p.bench);
      addLabel(openSystem ? 'CO₂ escapa!' : isCO ? '3g C + 4g O' : doubled ? '6g C + 16g O' : '3g C + 8g O', [leftEnd[0], lPanY + 60, 0], openSystem ? p.alert : p.guide);
      addLabel(`${totalMass} g`, [rightEnd[0], rPanY + weightH + 16, 0], p.green);
      if (phase === 3) addLabel('Dalton: 8g O / 4g O = 2 : 1', [0, pivotY + 34, 0], p.accent);
      anchor = [0, pivotY + 6, 0];
    } else if (kind === 'calculosEstequiometricos') {
      const mix = phase <= 1 ? 0 : smoothStep(u);
      const yield75 = phase === 4 && scenario === 'alternate';
      drawShadowRect(ctx, camera, 0, floorY, 96, 40, tema);
      pushGlassTank(items, ctx, camera, 0, floorY + 12, 168, 92, 66, p.glass);

      const n1: Vec3 = [-10 * (1 - mix) - 42 * mix, floorY + 62, 0];
      const n2: Vec3 = [10 * (1 - mix) + 18 * mix, floorY + 62, 0];
      if (mix < 0.5) pushBondRod(items, ctx, camera, n1, n2, p.nitrogen, 4.2, mix > 0.25);
      pushSphere3D(items, ctx, camera, n1, 9.5, p.nitrogen);
      pushSphere3D(items, ctx, camera, n2, yield75 ? 7.8 : 9.5, p.nitrogen, yield75 ? { alpha: 0.55 } : undefined);

      const hStarts: Vec3[] = [
        [-64, floorY + 36, 10], [-52, floorY + 36, 10],
        [-22, floorY + 32, -10], [-10, floorY + 32, -10],
        [14, floorY + 34, 12], [26, floorY + 34, 12],
      ];
      const hEnds: Vec3[] = [
        [n1[0] - 13, n1[1] - 11, 8], [n1[0] + 13, n1[1] - 11, 8], [n1[0], n1[1] - 12, -12],
        [n2[0] - 13, n2[1] - 11, 8], [n2[0] + 13, n2[1] - 11, 8], [n2[0], n2[1] - 12, -12],
      ];
      for (let i = 0; i < 6; i++) {
        const pos: Vec3 = [
          hStarts[i][0] + (hEnds[i][0] - hStarts[i][0]) * mix,
          hStarts[i][1] + (hEnds[i][1] - hStarts[i][1]) * mix,
          hStarts[i][2] + (hEnds[i][2] - hStarts[i][2]) * mix,
        ];
        const targetN = i < 3 ? n1 : n2;
        if (mix > 0.45) pushBondRod(items, ctx, camera, targetN, pos, p.green, 2.5);
        pushSphere3D(items, ctx, camera, pos, 5.2, p.hydrogen);
      }
      if (mix < 0.45) {
        for (let pair = 0; pair < 3; pair++) {
          pushBondRod(items, ctx, camera, hStarts[pair * 2], hStarts[pair * 2 + 1], p.guide, 2.4, mix > 0.2);
        }
      }
      const exX = 62 + Math.sin(t * 2.4) * 4;
      const exY = floorY + 56 + Math.cos(t * 2.1) * 5;
      const ex1: Vec3 = [exX - 6, exY, 4];
      const ex2: Vec3 = [exX + 6, exY, 4];
      pushBondRod(items, ctx, camera, ex1, ex2, p.accent, 3.0);
      pushSphere3D(items, ctx, camera, ex1, 5.6, p.accent);
      pushSphere3D(items, ctx, camera, ex2, 5.6, p.accent);
      addLabel('Excesso (1 H₂)', [exX, exY + 18, 4], p.accent, 10);
      addLabel(yield75 ? 'Rendimento 75% → 1,5 mol NH₃' : mix > 0.5 ? '2 mols NH₃ (N₂ limitante)' : '1 N₂ + 4 H₂ → ?', [-12, floorY + 112, 0], p.green);
      anchor = [-12, floorY + 62, 0];
    } else if (kind === 'quimicaInorganica') {
      drawShadowRect(ctx, camera, 0, floorY, 78, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [138, 12, 76], p.bench);
      pushGlassTank(items, ctx, camera, 0, floorY + 12, 118, 86, 62, p.glass);
      const isBase = phase === 1 || (phase === 4 && scenario === 'alternate');
      const isNeut = phase === 2;
      const isOxide = phase === 3;
      const liqColor = isNeut ? p.green : isBase ? p.base : isOxide ? p.water : p.acid;
      pushBox(items, ctx, camera, [0, floorY + 46, 0], [110, 62, 54], liqColor, 0.22);

      const sep = smoothStep(u);
      if (phase === 0 || phase === 1) {
        for (let i = 0; i < 4; i++) {
          const cx = -34 + (i % 2) * 68;
          const cy = floorY + 34 + Math.floor(i / 2) * 32;
          const d = 7 + sep * 18;
          const leftPos: Vec3 = [cx - d, cy + Math.sin(t * 2.5 + i) * 3, 6];
          const rightPos: Vec3 = [cx + d, cy - Math.sin(t * 2.5 + i) * 3, -6];
          if (sep < 0.4) pushBondRod(items, ctx, camera, leftPos, rightPos, p.guide, 2.6, true);
          pushSphere3D(items, ctx, camera, leftPos, isBase ? 7.5 : 5.4, isBase ? p.accent : p.acid);
          pushSphere3D(items, ctx, camera, rightPos, isBase ? 7.0 : 8.5, isBase ? p.base : p.chlorine);
        }
        addLabel(isBase ? 'NaOH(s) → Na⁺ + OH⁻' : 'HCl + H₂O → H₃O⁺ + Cl⁻', [0, floorY + 108, 0], isBase ? p.base : p.acid);
      } else if (isNeut) {
        const d = 32 * (1 - sep) + 8 * sep;
        for (let i = 0; i < 2; i++) {
          const cy = floorY + 34 + i * 32;
          pushSphere3D(items, ctx, camera, [-d, cy, 4], 5.6, p.acid);
          pushSphere3D(items, ctx, camera, [d, cy, 4], 8.2, p.base);
          if (sep > 0.55) pushBondRod(items, ctx, camera, [-d, cy, 4], [d, cy, 4], p.green, 3);
        }
        addLabel('H⁺ + OH⁻ → H₂O (+ NaCl)', [0, floorY + 108, 0], p.green);
      } else if (isOxide) {
        pushBox(items, ctx, camera, [-28, floorY + 46, 0], [48, 56, 46], p.acid, 0.28);
        pushBox(items, ctx, camera, [28, floorY + 46, 0], [48, 56, 46], p.base, 0.28);
        pushSphere3D(items, ctx, camera, [-28, floorY + 48 + Math.sin(t * 3) * 8, 6], 9, p.acid);
        pushSphere3D(items, ctx, camera, [28, floorY + 48 + Math.cos(t * 3) * 8, 6], 9, p.base);
        addLabel('SO₃ → Ácido', [-30, floorY + 106, 0], p.acid, 10);
        addLabel('CaO → Base', [30, floorY + 106, 0], p.base, 10);
      } else {
        const crystalSize = 26 * (1 - sep * 0.55);
        pushBox(items, ctx, camera, [0, floorY + 26, 0], [crystalSize * 1.4, crystalSize, crystalSize], p.metal);
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + t * 1.2;
          const rad = 16 + sep * 32;
          pushSphere3D(items, ctx, camera, [Math.cos(ang) * rad, floorY + 50 + Math.sin(ang) * 16, Math.sin(ang) * 14], 6.4, isBase ? p.base : p.acid);
        }
        addLabel(isBase ? 'Al₂O₃ + NaOH → NaAlO₂ + H₂O' : 'Al₂O₃ + HCl → AlCl₃ + H₂O', [0, floorY + 108, 0], isBase ? p.base : p.acid);
      }
      anchor = [0, floorY + 54, 0];
    } else if (kind === 'equacoesIonicas') {
      drawShadowRect(ctx, camera, 0, floorY, 88, 40, tema);
      const sep = smoothStep(u);
      if (phase === 0) {
        pushGlassTank(items, ctx, camera, 0, floorY + 12, 120, 86, 60, p.glass);
        pushBox(items, ctx, camera, [0, floorY + 48, 0], [112, 66, 52], p.water, 0.2);
        for (let i = 0; i < 4; i++) {
          const py = floorY + 62 - sep * (38 - (i % 2) * 6);
          const px = -24 + i * 16;
          pushSphere3D(items, ctx, camera, [px - 3, py, 4], 6.2, p.metal);
          pushSphere3D(items, ctx, camera, [px + 3, py, -4], 6.2, p.chlorine);
        }
        for (let i = 0; i < 4; i++) {
          const ex = -38 + i * 25 + Math.sin(t * 2.2 + i) * 7;
          const ey = floorY + 72 + Math.cos(t * 2 + i) * 5;
          pushSphere3D(items, ctx, camera, [ex, ey, 10], 4.8, p.accent);
        }
        addLabel('Ag⁺ + Cl⁻ → AgCl(s) ↓', [0, floorY + 108, 0], p.green);
        anchor = [0, floorY + 42, 0];
      } else if (phase === 3 || (phase === 4 && scenario === 'alternate')) {
        const cy = floorY + 54;
        const bx = -46 + sep * 26;
        const nx = 46 - sep * 26;
        const bend = sep * 14;
        const bPos: Vec3 = [bx, cy, 0];
        const nPos: Vec3 = [nx, cy, 0];
        const fs: Vec3[] = [[bx - bend, cy + 22, 6], [bx - bend, cy - 16, 16], [bx - bend, cy - 16, -16]];
        const hs: Vec3[] = [[nx + 16, cy + 16, 8], [nx + 16, cy - 14, 14], [nx + 16, cy - 14, -14]];
        for (const f of fs) {
          pushBondRod(items, ctx, camera, bPos, f, p.guide, 2.8);
          pushSphere3D(items, ctx, camera, f, 6.8, p.chlorine);
        }
        for (const h of hs) {
          pushBondRod(items, ctx, camera, nPos, h, p.guide, 2.4);
          pushSphere3D(items, ctx, camera, h, 4.8, p.hydrogen);
        }
        const pairX = nx - 12 - sep * 8;
        pushSphere3D(items, ctx, camera, [pairX, cy + 3, 6], 3.4, p.accent);
        pushSphere3D(items, ctx, camera, [pairX, cy - 3, 6], 3.4, p.accent);
        if (sep > 0.35) pushBondRod(items, ctx, camera, nPos, bPos, p.accent, 3.6, sep < 0.72);
        pushSphere3D(items, ctx, camera, bPos, 10, p.boron);
        pushSphere3D(items, ctx, camera, nPos, 10, p.nitrogen);
        addLabel('BF₃ (ácido) ← :NH₃ (base Lewis)', [0, cy + 48, 0], p.accent);
        anchor = [0, cy, 0];
      } else {
        const cy = floorY + 54;
        const oDonor: Vec3 = [-32, cy, 0];
        const nAccep: Vec3 = [34, cy, 0];
        const cCarb: Vec3 = [-58, cy, 0];
        const oTop: Vec3 = [-62, cy + 24, 4];
        const hJump: Vec3 = [
          oDonor[0] + 14 + (nAccep[0] - oDonor[0] - 28) * sep,
          cy + Math.sin(sep * Math.PI) * 16,
          4,
        ];
        pushBondRod(items, ctx, camera, cCarb, oTop, p.oxygen, 3.8);
        pushBondRod(items, ctx, camera, cCarb, oDonor, p.guide, 3);
        if (sep < 0.55) pushBondRod(items, ctx, camera, oDonor, hJump, p.acid, 2.8, true);
        if (sep > 0.45) pushBondRod(items, ctx, camera, nAccep, hJump, p.green, 2.8, sep < 0.78);
        pushSphere3D(items, ctx, camera, cCarb, 9.5, p.carbon);
        pushSphere3D(items, ctx, camera, oTop, 8.6, p.oxygen);
        pushSphere3D(items, ctx, camera, oDonor, 9.2, p.oxygen);
        pushSphere3D(items, ctx, camera, nAccep, 10, p.nitrogen);
        for (const off of [[16, 16, 6], [16, -14, 12], [16, -14, -12]] as Vec3[]) {
          const hp: Vec3 = [nAccep[0] + off[0], nAccep[1] + off[1], off[2]];
          pushBondRod(items, ctx, camera, nAccep, hp, p.guide, 2.2);
          pushSphere3D(items, ctx, camera, hp, 4.8, p.hydrogen);
        }
        pushSphere3D(items, ctx, camera, hJump, 6.2, p.acid);
        addLabel('H⁺ salta', [hJump[0], hJump[1] + 18, 4], p.acid, 10);
        addLabel(sep > 0.5 ? 'CH₃COO⁻ + NH₄⁺ (pares)' : 'CH₃COOH + NH₃', [0, cy + 48, 0], p.green);
        anchor = [0, cy, 0];
      }
    } else if (kind === 'oxirreducao') {
      const inert = phase === 4 && scenario === 'alternate';
      const active = phase >= 1 && !inert;
      const prog = active ? smoothStep(u) : 0;
      drawShadowRect(ctx, camera, 0, floorY, 78, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [132, 12, 74], p.bench);
      pushGlassTank(items, ctx, camera, 0, floorY + 12, 114, 86, 60, p.glass);
      const blueAlpha = inert ? 0.1 : Math.max(0.14, 0.44 - prog * 0.26);
      pushBox(items, ctx, camera, [0, floorY + 46, 0], [106, 62, 52], p.copperIon, blueAlpha);

      const plateW = inert ? 18 : 18 - prog * 4.5;
      pushBox(items, ctx, camera, [0, floorY + 58, 0], [plateW, 82, 10], inert ? p.copper : p.zinc);

      if (active && prog > 0.2) {
        for (let i = 0; i < 8; i++) {
          const sx = (i % 2 === 0 ? -1 : 1) * (plateW / 2 + 2.5);
          const sy = floorY + 24 + Math.floor(i / 2) * 11;
          pushSphere3D(items, ctx, camera, [sx, sy, 4], 3.2 + prog * 2.2, p.copper);
        }
      }
      for (let i = 0; i < 4; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const cy = floorY + 28 + Math.floor(i / 2) * 28;
        if (active) {
          const cuX = side * (42 - prog * 28);
          pushSphere3D(items, ctx, camera, [cuX, cy, 10], 6.4, p.copperIon);
          const znX = -side * (12 + prog * 30);
          pushSphere3D(items, ctx, camera, [znX, cy + 8, -8], 5.6, p.zinc);
          const eX = side * (8 + ((t * 28 + i * 9) % 24));
          pushSphere3D(items, ctx, camera, [eX, cy - 5, 14], 3.1, p.accent);
        } else {
          const ix = side * (28 + Math.sin(t * 2 + i) * 10);
          pushSphere3D(items, ctx, camera, [ix, cy, 8], 6.2, inert ? p.zinc : p.copperIon);
        }
      }
      addLabel(inert ? 'Cu(s) em Zn²⁺ → sem reação' : active ? 'Zn → Zn²⁺ + 2 e⁻  |  Cu²⁺ + 2 e⁻ → Cu(s)' : 'Lâmina Zn⁰ em Cu²⁺ azul', [0, floorY + 110, 0], inert ? p.guide : p.accent);
      anchor = [0, floorY + 58, 0];
    } else {
      const isAtmos = phase === 3 || (phase === 4 && scenario === 'alternate');
      drawShadowRect(ctx, camera, 0, floorY, 96, 40, tema);
      if (!isAtmos) {
        const bloom = phase >= 1 ? (phase === 1 ? smoothStep(u) : 1) : 0;
        const anoxia = phase === 2 || phase === 4;
        pushBox(items, ctx, camera, [0, floorY + 8, 0], [164, 14, 76], p.benchSide);
        const wCol = anoxia ? p.darkWater : p.water;
        pushBox(items, ctx, camera, [0, floorY + 42, 0], [156, 54, 68], wCol, anoxia ? 0.52 : 0.34);
        pushGlassTank(items, ctx, camera, 0, floorY + 15, 158, 58, 70, p.glass);

        if (bloom > 0.05) {
          pushBox(items, ctx, camera, [0, floorY + 71, 0], [152 * bloom, 6 + bloom * 5, 64], p.algae);
        }
        const rayEndY = bloom > 0.4 ? floorY + 74 : floorY + 20;
        for (const rx of [-44, 0, 44]) {
          pushVectorArrow3D(items, ctx, camera, [rx, floorY + 106, 0], [rx, rayEndY, 0], p.sun, { width: 2.4 });
        }
        const nO2 = anoxia ? 1 : phase === 1 ? 4 : 8;
        for (let i = 0; i < nO2; i++) {
          const bx = -56 + i * 16;
          const by = floorY + 22 + ((t * 18 + i * 11) % 42);
          pushSphere3D(items, ctx, camera, [bx, by, 12], 3.8, p.green);
        }
        for (let i = 0; i < 3; i++) {
          const fx = anoxia ? -34 + i * 34 : -48 + ((t * 28 + i * 42) % 96);
          const fy = anoxia ? floorY + 24 : floorY + 38 + Math.sin(t * 2.4 + i) * 10;
          pushBox(items, ctx, camera, [fx, fy, 4], [16, 7, 6], anoxia ? p.metal : p.accent);
        }
        addLabel(anoxia ? 'Bactérias esgotam O₂ (anóxia)' : bloom > 0.4 ? 'Tapete de algas bloqueia luz' : 'Rio vivo com O₂ alto', [0, floorY + 114, 0], anoxia ? p.alert : bloom > 0.4 ? p.algae : p.green);
        anchor = [0, floorY + 58, 0];
      } else {
        const showAcidRain = phase === 3;
        pushBox(items, ctx, camera, [0, floorY + 10, 0], [164, 18, 76], p.bench);
        pushShadedFace(items, ctx, camera, [[-76, floorY + 84, -30], [76, floorY + 84, -30], [76, floorY + 84, 30], [-76, floorY + 84, 30]], p.ir, { alpha: 0.24, strokeColor: hexRgba(p.ir, 0.6), strokeWidth: 1.4 });
        for (let i = 0; i < 6; i++) {
          const mx = -56 + i * 22 + Math.sin(t * 2 + i) * 4;
          pushSphere3D(items, ctx, camera, [mx, floorY + 86, (i % 2 === 0 ? 10 : -10)], 5.6, p.carbon);
        }
        const sunY = floorY + 112 - ((t * 44) % 92);
        pushVectorArrow3D(items, ctx, camera, [-36, floorY + 112, 0], [-36, floorY + 22, 0], p.sun, { width: 2.6 });
        pushSphere3D(items, ctx, camera, [-36, sunY, 4], 4.2, p.sun);
        const irProg = (t * 0.55) % 1;
        const irY = irProg < 0.5 ? floorY + 22 + irProg * 124 : floorY + 84 - (irProg - 0.5) * 124;
        pushVectorArrow3D(items, ctx, camera, [22, floorY + 22, 0], [22, floorY + 80, 0], p.ir, { width: 2.4 });
        pushVectorArrow3D(items, ctx, camera, [38, floorY + 80, 0], [38, floorY + 22, 0], p.alert, { width: 2.4 });
        pushSphere3D(items, ctx, camera, [irProg < 0.5 ? 22 : 38, irY, 6], 4.6, p.ir);
        if (showAcidRain) {
          for (let i = 0; i < 4; i++) {
            const dy = floorY + 78 - ((t * 50 + i * 16) % 56);
            pushSphere3D(items, ctx, camera, [-62 + i * 14, dy, 12], 3.2, p.acid);
          }
        }
        addLabel(showAcidRain ? 'Chuva ácida (H₂SO₄) + Estufa (CO₂)' : 'CO₂ / CH₄ retêm calor infravermelho', [0, floorY + 114, 0], p.ir);
        anchor = [12, floorY + 62, 0];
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
