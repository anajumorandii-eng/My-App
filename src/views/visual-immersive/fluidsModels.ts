import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { FluidsKey } from './fluidsChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D, pushOrientedBox,
  pushPolyline3D, pushRope3D, pushSphere3D, pushVectorArrow3D, shadeHex, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D do capítulo Hidrostática (densidade, pressão, Stevin,
 * Pascal e Arquimedes). Mundo: 50 unidades = 1 m, eixo y para cima.
 */

export const G = 10;
export const D_AGUA = 1000;
export const P_ATM_KPA = 100;

/** Pressão absoluta (kPa) a h metros de profundidade num fluido de densidade d (kg/m³). */
export const pressureKPa = (hMeters: number, d = D_AGUA) => P_ATM_KPA + (d * G * hMeters) / 1000;
/** Força no êmbolo maior da prensa hidráulica (Pascal). */
export const pascalForceN = (f1: number, a1: number, a2: number) => (f1 * a2) / a1;
/** Empuxo (N) = d_fluido · V_submerso · g, com V em m³. */
export const buoyancyN = (vSubM3: number, d = D_AGUA) => d * vSubM3 * G;
/** Fração submersa de equilíbrio de um corpo que flutua (1 = totalmente dentro). */
export const floatFraction = (dBody: number, dFluid = D_AGUA) => Math.min(1, dBody / dFluid);

export interface FluidsMetrics {
  /** Grandeza que anda no tempo: profundidade h (m), nível h (m), curso do êmbolo, fração submersa. */
  primaryCoord: number;
  /** Pressão (kPa), força F₂ (N), empuxo (N) ou peso aparente (N), conforme a etapa. */
  secondaryValue: number;
}

const PALETA: Record<TemaDaCena, {
  water: string; waterTop: string; glass: string; floor: string; metal: string; metalDark: string;
  floater: { top: string; front: string; side: string };
  sinker: { top: string; front: string; side: string };
  car: { top: string; front: string; side: string };
  weight: string; buoy: string; tension: string; pressure: string; guide: string; probe: string;
}> = {
  noite: {
    water: '#3b8fe0', waterTop: '#7cc4ff', glass: '#c9d9f0', floor: '#2c4263', metal: '#8ea3be', metalDark: '#485b74',
    floater: { top: '#e9b66a', front: '#d4943f', side: '#a96f28' },
    sinker: { top: '#9aa7b8', front: '#76859a', side: '#566478' },
    car: { top: '#e8685f', front: '#c9473f', side: '#9a322c' },
    weight: '#f47b70', buoy: '#8ce3b6', tension: '#f7c962', pressure: '#ffd27a', guide: '#c9d7f0', probe: '#f7c552',
  },
  caderno: {
    water: '#4d97d9', waterTop: '#2a6fb5', glass: '#3f5368', floor: '#8598ad', metal: '#5f6f82', metalDark: '#3f4d5e',
    floater: { top: '#cc8735', front: '#b06d22', side: '#8c5316' },
    sinker: { top: '#6c7a8c', front: '#566478', side: '#3f4c5e' },
    car: { top: '#c9473f', front: '#a8352f', side: '#80261f' },
    weight: '#bd3328', buoy: '#1e7a52', tension: '#b26808', pressure: '#a65c00', guide: '#3a3026', probe: '#b26808',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];
const FLOOR_Y = -60;

function resetCycle(elapsed: number, still: boolean, travelS: number, holdS: number, fadeS: number, stillU: number) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.22;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

/** Vai e volta contínuo 0..1..0 (sem reinício brusco). */
function pingPong(elapsed: number, still: boolean, periodS: number, stillVal: number) {
  if (still) return stillVal;
  const t = (elapsed % periodS) / periodS;
  return 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
}

const BLOCK = 26;
const TANK = { x: 34, z: 26, top: 46 };
const SURFACE_Y = 20;
const BLOCK_VOL = BLOCK * BLOCK * BLOCK;
const TANK_AREA = TANK.x * 2 * TANK.z * 2;

/** Fração submersa do bloco na etapa Empuxo (4), com o nível subindo junto. */
function submersion(bottomY: number) {
  let s = 0;
  for (let i = 0; i < 6; i++) {
    const level = SURFACE_Y + (s * BLOCK_VOL) / TANK_AREA;
    s = Math.max(0, Math.min(1, (level - bottomY) / BLOCK));
  }
  return s;
}

const EMPUXO_Y0 = SURFACE_Y + 26;
const EMPUXO_Y1 = -26;

export function fluidsMetricsAt(
  key: FluidsKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): FluidsMetrics {
  void key;
  if (phase === 0) {
    const w = pingPong(elapsed, still, 7, 0.55);
    const h = 0.25 + 1.65 * w;
    return { primaryCoord: h, secondaryValue: pressureKPa(h) };
  }
  if (phase === 1) {
    const { u } = resetCycle(elapsed, still, 4, 1.4, 0.4, 0.85);
    const h = 0.7 + 1.3 * smoothStep(u);
    return { primaryCoord: h, secondaryValue: pressureKPa(h) - P_ATM_KPA };
  }
  if (phase === 2) {
    const { u } = resetCycle(elapsed, still, 3.6, 1.4, 0.4, 0.8);
    const d1 = 0.32 * smoothStep(u); // metros (0 → 32 cm no êmbolo pequeno)
    return { primaryCoord: d1, secondaryValue: pascalForceN(40, 5, 200) };
  }
  if (phase === 3) {
    const { u } = resetCycle(elapsed, still, 4.2, 1.6, 0.4, 0.85);
    const yb = EMPUXO_Y0 + (EMPUXO_Y1 - EMPUXO_Y0) * smoothStep(u);
    const s = submersion(yb);
    const e = buoyancyN(s * 0.002);
    return { primaryCoord: s, secondaryValue: e };
  }
  // etapa 5: flutuar × afundar
  if (scenario === 'alternate') {
    return { primaryCoord: 1, secondaryValue: 50 - buoyancyN(0.002) };
  }
  return { primaryCoord: floatFraction(600), secondaryValue: buoyancyN(0.002 * floatFraction(600)) };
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

export function makeFluidsPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: FluidsKey,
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
    const metrics = fluidsMetricsAt(key, phase, scenario, localElapsed, still);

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

    let camera: Camera3D = fitCamera(stage, [[-100, -70, -40], [100, 50, 40]], rot, tilt, zoom);

    /** Caixa de água translúcida: seis faces ordenadas por profundidade, topo mais claro. */
    const pushWater = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, alpha = 1) => {
      if (y1 - y0 < 0.5) return;
      const c = boxCorners(x0, x1, y0, y1, z0, z1);
      const faces: { idx: number[]; fill: string; bias: number }[] = [
        { idx: [0, 1, 2, 3], fill: shadeHex(cor.water, -0.25), bias: 0 },
        { idx: [4, 5, 6, 7], fill: cor.waterTop, bias: 6 },
        { idx: [0, 1, 5, 4], fill: cor.water, bias: 0 },
        { idx: [3, 2, 6, 7], fill: cor.water, bias: 0 },
        { idx: [0, 3, 7, 4], fill: shadeHex(cor.water, -0.12), bias: 0 },
        { idx: [1, 2, 6, 5], fill: shadeHex(cor.water, -0.12), bias: 0 },
      ];
      for (const f of faces) {
        const pts = f.idx.map(i => project3D(c[i], camera));
        const z = pts.reduce((s, p) => s + p.z, 0) / pts.length + f.bias;
        const isTop = f.bias === 6;
        items.push({
          z,
          draw: () => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = hexRgba(f.fill, isTop ? 0.62 : 0.3);
            ctx.strokeStyle = hexRgba(cor.waterTop, isTop ? 0.9 : 0.35);
            ctx.lineWidth = isTop ? 1.4 : 0.8;
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          },
        });
      }
    };

    /** Contorno de vidro (arestas) de um recipiente aberto em cima. */
    const pushGlass = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
      const c = boxCorners(x0, x1, y0, y1, z0, z1);
      const opt = { width: 1.6, zBias: -30 };
      pushPolyline3D(items, ctx, camera, [c[0], c[1], c[2], c[3], c[0]], cor.glass, opt);
      pushPolyline3D(items, ctx, camera, [c[4], c[5], c[6], c[7], c[4]], cor.glass, opt);
      for (let i = 0; i < 4; i++) pushPolyline3D(items, ctx, camera, [c[i], c[i + 4]], cor.glass, opt);
    };

    const pushFloor = (x0: number, x1: number, z: number) => {
      pushOrientedBox(items, ctx, camera, [(x0 + x1) / 2, FLOOR_Y - 5, 0], UX, UY, UZ, x1 - x0 + 24, 5, z * 2 + 24,
        { top: cor.floor, front: shadeHex(cor.floor, -0.2), side: shadeHex(cor.floor, -0.3) }, { zBias: 30 });
    };

    let hotspotAnchor: Vec3 = [0, 0, 0];

    // ── Etapa 1: coluna de fluido e pressão em todas as direções ─────────────
    if (phase === 0) {
      camera = fitCamera(stage, [[-100, FLOOR_Y - 8, -34], [110, FLOOR_Y - 8, 34], [-100, 52, 34], [110, 52, -34]], rot, tilt, zoom);
      paintGroundShadow(ctx, camera, [[-65, FLOOR_Y - 8, -34], [65, FLOOR_Y - 8, -34], [65, FLOOR_Y - 8, 34], [-65, FLOOR_Y - 8, 34]], tema);
      pushFloor(-64, 64, 28);
      pushWater(-64, 64, FLOOR_Y, 40, -28, 28);
      pushGlass(-64, 64, FLOOR_Y, TANK.top, -28, 28);

      const h = metrics.primaryCoord;
      const yp = 40 - h * 50;
      const p: Vec3 = [0, yp, 0];
      pushSphere3D(items, ctx, camera, p, 6.5, cor.probe, { glowColor: cor.probe, zBias: -40 });
      const len = 6 + 14 * h;
      pushVectorArrow3D(items, ctx, camera, [0, yp + 8, 0], [0, yp + 8 + len, 0], cor.pressure, { width: 3.4, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [0, yp - 8, 0], [0, yp - 8 - len, 0], cor.pressure, { width: 3.4, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [8, yp, 0], [8 + len, yp, 0], cor.pressure, { width: 3.4, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [-8, yp, 0], [-8 - len, yp, 0], cor.pressure, { width: 3.4, zBias: -92 });

      // Régua de profundidade (0, 1 m, 2 m) e linha de h até a sonda.
      pushPolyline3D(items, ctx, camera, [[-76, 40, 0], [-76, -60, 0]], cor.guide, { width: 1.4, zBias: -20 });
      for (const m of [0, 1, 2]) {
        pushPolyline3D(items, ctx, camera, [[-80, 40 - m * 50, 0], [-72, 40 - m * 50, 0]], cor.guide, { width: 1.4, zBias: -20 });
      }
      addLabel('0', [-88, 40, 0], cor.guide, camera);
      addLabel('2 m', [-90, -60, 0], cor.guide, camera);
      addLabel(`h = ${h.toFixed(1).replace('.', ',')} m`, [34, yp, 0], cor.probe, camera);

      // Coluna do manômetro à direita: altura proporcional à pressão absoluta.
      const gh = ((metrics.secondaryValue - 100) / 20) * 100;
      pushOrientedBox(items, ctx, camera, [92, FLOOR_Y, 0], UX, UY, UZ, 12, Math.max(3, gh), 12,
        { top: cor.pressure, front: cor.pressure, side: shadeHex(cor.pressure, -0.25) }, { zBias: -12 });
      addLabel(`p = ${metrics.secondaryValue.toFixed(0)} kPa`.replace('.', ','), [92, FLOOR_Y + Math.max(3, gh) + 12, 0], cor.pressure, camera);
      registerBox([[-64, FLOOR_Y, -28], [64, 46, 28]], camera, 4);
      hotspotAnchor = [64, 0, 0];
    }

    // ── Etapa 2: vasos comunicantes (Stevin) ─────────────────────────────────
    else if (phase === 1) {
      camera = fitCamera(stage, [[-100, FLOOR_Y - 20, -30], [110, FLOOR_Y - 20, 30], [-100, 56, 30], [110, 56, -30]], rot, tilt, zoom);
      paintGroundShadow(ctx, camera, [[-70, FLOOR_Y - 8, -34], [70, FLOOR_Y - 8, -34], [70, FLOOR_Y - 8, 34], [-70, FLOOR_Y - 8, 34]], tema);
      pushFloor(-90, 90, 24);
      const h = metrics.primaryCoord;
      const L = FLOOR_Y + 50 * h;
      const topY = 50;
      const chanTop = FLOOR_Y + 12;
      const vessels: { x0: number; x1: number; d: number }[] = [
        { x0: -82, x1: -62, d: 10 },
        { x0: -50, x1: 6, d: 22 },
      ];
      pushWater(-82, 90, FLOOR_Y, Math.min(L, chanTop), -8, 8);
      for (const v of vessels) {
        pushWater(v.x0, v.x1, FLOOR_Y, L, -v.d, v.d);
        pushGlass(v.x0, v.x1, FLOOR_Y, topY, -v.d, v.d);
      }
      // Funil: base estreita até y = −10 e boca larga acima.
      const neckTop = -10;
      pushWater(52, 72, FLOOR_Y, Math.min(L, neckTop), -10, 10);
      if (L > neckTop) pushWater(34, 90, neckTop, L, -22, 22);
      pushGlass(52, 72, FLOOR_Y, neckTop, -10, 10);
      pushGlass(34, 90, neckTop, topY, -22, 22);

      pushPolyline3D(items, ctx, camera, [[-90, L, 0], [98, L, 0]], cor.probe, { width: 1.8, dashed: true, zBias: -50 });
      for (const cx of [-72, -22, 62]) {
        const len = 10 * h + 4;
        pushVectorArrow3D(items, ctx, camera, [cx, FLOOR_Y + 3, -6], [cx, FLOOR_Y - 5 - len, -6], cor.pressure, { width: 3.4, zBias: -92 });
      }
      addLabel(`h = ${h.toFixed(1).replace('.', ',')} m`, [-96, L + 12, 0], cor.probe, camera);
      addLabel(`p = ${metrics.secondaryValue.toFixed(0)} kPa`, [-22, FLOOR_Y - 34, -6], cor.pressure, camera);
      registerBox([[-82, FLOOR_Y, -22], [90, topY, 22]], camera, 4);
      hotspotAnchor = [-22, topY, 0];
    }

    // ── Etapa 3: prensa hidráulica (Pascal) ──────────────────────────────────
    else if (phase === 2) {
      camera = fitCamera(stage, [[-100, FLOOR_Y - 8, -34], [90, FLOOR_Y - 8, 34], [-100, 100, 34], [90, 100, -34]], rot, tilt, zoom);
      paintGroundShadow(ctx, camera, [[-65, FLOOR_Y - 8, -34], [65, FLOOR_Y - 8, -34], [65, FLOOR_Y - 8, 34], [-65, FLOOR_Y - 8, 34]], tema);
      pushFloor(-80, 62, 30);
      const d1 = metrics.primaryCoord; // m
      const sLeft = 8 - d1 * 100; // pistão pequeno desce (u 0..0.32 m → 0..32 un)
      const sRight = -10 + (d1 / 40) * 100 * 8; // pistão grande sobe (ampliado 8×)
      const wallTop = 34;
      // Fluido ligado: cilindro pequeno + canal + cilindro grande.
      pushWater(-77, -63, FLOOR_Y, sLeft, -7, 7);
      pushWater(-77, 58, FLOOR_Y, FLOOR_Y + 12, -7, 7);
      pushWater(2, 58, FLOOR_Y, sRight, -28, 28);
      pushGlass(-77, -63, FLOOR_Y, wallTop, -7, 7);
      pushGlass(2, 58, FLOOR_Y, wallTop, -28, 28);

      // Êmbolo pequeno + haste + carga de 40 N.
      pushOrientedBox(items, ctx, camera, [-70, sLeft, 0], UX, UY, UZ, 13, 4, 13,
        { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -14 });
      pushOrientedBox(items, ctx, camera, [-70, sLeft + 4, 0], UX, UY, UZ, 4, 44, 4,
        { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -14 });
      pushVectorArrow3D(items, ctx, camera, [-70, sLeft + 78, 0], [-70, sLeft + 52, 0], cor.weight, { width: 3.8, zBias: -92 });
      addLabel('F₁ = 40 N', [-70, sLeft + 90, 0], cor.weight, camera);
      addLabel('A₁ = 5 cm²', [-96, 18, 0], cor.guide, camera);

      // Êmbolo grande + carro sendo erguido.
      pushOrientedBox(items, ctx, camera, [30, sRight, 0], UX, UY, UZ, 55, 5, 55,
        { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -14 });
      const carY = sRight + 5;
      pushOrientedBox(items, ctx, camera, [30, carY + 6, 0], UX, UY, UZ, 50, 12, 30,
        cor.car, { shininess: 0.5, zBias: -18 });
      pushOrientedBox(items, ctx, camera, [28, carY + 18, 0], UX, UY, UZ, 28, 11, 26,
        { top: shadeHex(cor.car.top, 0.2), front: cor.car.front, side: cor.car.side }, { zBias: -20 });
      for (const wx of [14, 46]) {
        pushDisc3D(items, ctx, camera, [wx, carY + 5, -16], UZ, 6, '#2a2f38', { zBias: -26 });
      }
      pushVectorArrow3D(items, ctx, camera, [30, carY + 38, -30], [30, carY + 38 + 56, -30], cor.buoy, { width: 4.2, zBias: -92 });
      addLabel('F₂ = 1.600 N', [30, carY + 38 + 70, -30], cor.buoy, camera);
      addLabel('A₂ = 200 cm²', [92, -30, 0], cor.guide, camera);

      // Gotas de fluido circulando no canal: o movimento carrega a pressão.
      const tt = still ? 0.4 : localElapsed * 0.35;
      const path: Vec3[] = [[-70, -20, 0], [-70, FLOOR_Y + 6, 0], [30, FLOOR_Y + 6, 0], [30, -30, 0]];
      for (let i = 0; i < 6; i++) {
        const f = (((tt + i / 6) % 1) + 1) % 1 * 3;
        const seg = Math.min(2, Math.floor(f));
        const k = f - seg;
        const a = path[seg];
        const b = path[seg + 1];
        const q: Vec3 = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0];
        pushSphere3D(items, ctx, camera, q, 3.2, cor.waterTop, { zBias: -45 });
      }
      addLabel('p = 80 kPa', [-20, FLOOR_Y - 20, 0], cor.pressure, camera);
      registerBox([[-77, FLOOR_Y, -28], [58, 130, 28]], camera, 4);
      hotspotAnchor = [-20, FLOOR_Y + 6, 0];
    }

    // ── Etapas 4 e 5: empuxo, flutuar × afundar ──────────────────────────────
    else {
      camera = fitCamera(stage, [[-70, FLOOR_Y - 8, -34], [90, FLOOR_Y - 8, 34], [-70, 78, 34], [90, 78, -34]], rot, tilt, zoom);
      paintGroundShadow(ctx, camera, [[-55, FLOOR_Y - 8, -34], [55, FLOOR_Y - 8, -34], [55, FLOOR_Y - 8, 34], [-55, FLOOR_Y - 8, 34]], tema);
      pushFloor(-TANK.x, TANK.x, TANK.z);

      const isRest = phase === 4;
      const floating = scenario === 'primary';
      let bottomY: number;
      let alpha = 1;
      let sub: number;
      let level = SURFACE_Y;

      if (!isRest) {
        const { u, alpha: a } = resetCycle(localElapsed, still, 4.2, 1.6, 0.4, 0.85);
        alpha = a;
        bottomY = EMPUXO_Y0 + (EMPUXO_Y1 - EMPUXO_Y0) * smoothStep(u);
        sub = submersion(bottomY);
        level = SURFACE_Y + (sub * BLOCK_VOL) / TANK_AREA;
      } else {
        const { u, alpha: a } = resetCycle(localElapsed, still, 4.4, 1.8, 0.4, 0.75);
        alpha = a;
        const tau = u * 4.4;
        const y0 = SURFACE_Y + 28;
        if (floating) {
          const yEq = SURFACE_Y - BLOCK * floatFraction(600);
          bottomY = yEq + (y0 - yEq) * Math.exp(-1.5 * tau) * Math.cos(4.6 * tau);
        } else {
          const yF = FLOOR_Y + 2;
          bottomY = y0 + (yF - y0) * smoothStep(Math.min(1, tau / 1.9));
        }
        sub = Math.max(0, Math.min(1, (SURFACE_Y - bottomY) / BLOCK));
      }

      pushWater(-TANK.x, TANK.x, FLOOR_Y, level, -TANK.z, TANK.z);
      pushGlass(-TANK.x, TANK.x, FLOOR_Y, TANK.top, -TANK.z, TANK.z);
      if (!isRest) {
        pushPolyline3D(items, ctx, camera, [[-TANK.x - 8, SURFACE_Y, -TANK.z], [TANK.x + 8, SURFACE_Y, -TANK.z]], cor.guide, { width: 1.4, dashed: true, zBias: -50 });
        addLabel('nível inicial', [TANK.x + 36, SURFACE_Y, -TANK.z], cor.guide, camera, alpha);
      }

      const palBlock = isRest && !floating ? cor.sinker : cor.floater;
      const cx = 0;
      const cm: Vec3 = [cx, bottomY + BLOCK / 2, 0];
      if (!isRest) {
        // Dinamômetro: fio até o teto e leitura do peso aparente.
        pushRope3D(items, ctx, camera, [cx, bottomY + BLOCK, 0], [cx, 70, 0], cor.tension, { width: 2.4, alpha, zBias: -6 });
        pushOrientedBox(items, ctx, camera, [cx, 70, 0], UX, UY, UZ, 26, 6, 14,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { alpha, zBias: -6 });
      }
      const verts = pushOrientedBox(items, ctx, camera, [cx, bottomY, 0], UX, UY, UZ, BLOCK, BLOCK, BLOCK,
        isRest && !floating ? cor.sinker : (isRest ? cor.floater : cor.sinker),
        { alpha, shininess: 0.5, zBias: -12 });
      void palBlock;
      registerBox(verts, camera, 4);

      if (!isRest) {
        const e = buoyancyN(sub * 0.002);
        const t = 50 - e;
        const sc = 0.8;
        const sx = BLOCK / 2 + 6;
        pushVectorArrow3D(items, ctx, camera, [sx, cm[1], 0], [sx, cm[1] - 50 * sc, 0], cor.weight, { width: 3.4, alpha, zBias: -92 });
        if (e > 1) pushVectorArrow3D(items, ctx, camera, [-sx, cm[1], 0], [-sx, cm[1] + e * sc * 1.6, 0], cor.buoy, { width: 3.8, alpha, zBias: -92 });
        addLabel('P = 50 N', [sx + 28, cm[1] - 36, 0], cor.weight, camera, alpha);
        addLabel(`E = ${e.toFixed(1).replace('.', ',')} N`, [-sx - 30, cm[1] + 14, 0], cor.buoy, camera, alpha);
        addLabel(`T = ${t.toFixed(1).replace('.', ',')} N`, [cx + 30, 82, 0], cor.tension, camera, alpha);
        hotspotAnchor = [cx, 70, 0];
      } else if (floating) {
        const sc = 1.6;
        const sx = BLOCK / 2 + 6;
        pushVectorArrow3D(items, ctx, camera, [sx, cm[1], 0], [sx, cm[1] - 12 * sc, 0], cor.weight, { width: 3.4, alpha, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [-sx, cm[1], 0], [-sx, cm[1] + 12 * sc, 0], cor.buoy, { width: 3.4, alpha, zBias: -92 });
        addLabel('P = 12 N', [sx + 28, cm[1] - 14, 0], cor.weight, camera, alpha);
        addLabel('E = 12 N', [-sx - 28, cm[1] + 22, 0], cor.buoy, camera, alpha);
        addLabel(`${Math.round(sub * 100)}% submerso`, [0, SURFACE_Y + 52, 0], cor.probe, camera, alpha);
        hotspotAnchor = [0, SURFACE_Y + 36, 0];
      } else {
        const sc = 0.8;
        const sx = BLOCK / 2 + 6;
        pushVectorArrow3D(items, ctx, camera, [sx, cm[1], 0], [sx, cm[1] - 50 * sc, 0], cor.weight, { width: 3.4, alpha, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [-sx, cm[1], 0], [-sx, cm[1] + 20 * sc, 0], cor.buoy, { width: 3.4, alpha, zBias: -92 });
        if (sub > 0.95 && bottomY < FLOOR_Y + 6) {
          pushVectorArrow3D(items, ctx, camera, [0, FLOOR_Y, -BLOCK / 2 - 4], [0, FLOOR_Y + 30 * sc, -BLOCK / 2 - 4], cor.tension, { width: 3.4, alpha, zBias: -92 });
          addLabel('N = 30 N', [34, FLOOR_Y + 24, -BLOCK / 2], cor.tension, camera, alpha);
        }
        addLabel('P = 50 N', [sx + 28, cm[1] - 34, 0], cor.weight, camera, alpha);
        addLabel('E = 20 N', [-sx - 28, cm[1] + 8, 0], cor.buoy, camera, alpha);
        hotspotAnchor = [0, SURFACE_Y + 36, 0];
      }
    }

    // Plano de apoio: grade sutil sob o conjunto.
    paintFloorGrid(ctx, camera, { xMin: -110, xMax: 110, zMin: -44, zMax: 44, y: FLOOR_Y - 10 }, hexRgba(cor.guide, 0.14));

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
