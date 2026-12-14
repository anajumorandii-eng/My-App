import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { PhysicsElectrodynamicsKey } from './physicsElectrodynamicsChapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  fitStageCamera, hexRgba, paintFloorGrid, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico do Bloco F4b (Eletrodinâmica — 9 capítulos):
 * - Corrente Elétrica (`correnteEletrica`)
 * - Potência Elétrica e kWh (`potenciaEletrica`)
 * - Resistores, Leis de Ohm e Série/Paralelo (`resistores`)
 * - Medidores Elétricos (`medidores`)
 * - Geradores Reais (`geradores`)
 * - Receptores / Motores Elétricos (`receptores`)
 * - Circuitos de Malha Única (`malhaUnica`)
 * - Leis de Kirchhoff (`kirchhoff`)
 * - Capacitores e Dielétricos (`capacitores`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; wire: string;
  pos: string; neg: string; hot: string; green: string; accent: string; alert: string;
  dielectric: string; guide: string; grid: string;
}> = {
  noite: {
    metal: '#90a6c2', metalDark: '#475a73', bench: '#2b3d57', wire: '#7c92ad',
    pos: '#ff6b57', neg: '#4ea8ff', hot: '#ff8a4c', green: '#7ce2ae', accent: '#f7ca63', alert: '#ff5252',
    dielectric: '#8a7be8', guide: '#cbd9f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#3f4d5f', bench: '#8a9aad', wire: '#56687c',
    pos: '#cc3522', neg: '#1c6ec4', hot: '#d14d17', green: '#1d7d52', accent: '#b86c08', alert: '#c92020',
    dielectric: '#6952bd', guide: '#3a3026', grid: '#2a55a51c',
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

/** Carga elétrica transportada (C): Q = i · t. */
export const electricCharge = (currentA: number, seconds: number) => currentA * seconds;

/** Consumo em kWh: E = P(kW) · t(h). */
export const energyKwh = (powerW: number, totalHours: number) => (powerW / 1000) * totalHours;

/** 2ª Lei de Ohm: R = ρ · L / A. */
export const wireResistance = (rho: number, lengthM: number, areaM2: number) => (rho * lengthM) / areaM2;

/** Tensão nos terminais de um gerador real: U = ε − r · i. */
export const generatorTerminalVoltage = (emfV: number, internalR: number, currentA: number) =>
  emfV - internalR * currentA;

/** Tensão aplicada a um receptor (motor): U = ε' + r' · i. */
export const receptorAppliedVoltage = (cemfV: number, internalR: number, currentA: number) =>
  cemfV + internalR * currentA;

/** Lei de Pouillet em malha única: i = ε / (R + r). */
export const pouilletCurrent = (emfV: number, externalR: number, internalR: number) =>
  emfV / (externalR + internalR);

/** Energia armazenada num capacitor (J): E = ½ · C · U². */
export const capacitorEnergyJ = (capacitanceF: number, voltageV: number) =>
  0.5 * capacitanceF * voltageV * voltageV;

export function physicsElectrodynamicsMetricsAt(
  key: PhysicsElectrodynamicsKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  if (key === 'correnteEletrica') {
    const conv = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: electricCharge(5, 120), tertiaryValue: conv ? 1 : -1 };
  }
  if (key === 'potenciaEletrica') {
    const summer = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: summer ? 2750 : 5500, tertiaryValue: energyKwh(5500, 7.5) };
  }
  if (key === 'resistores') {
    const par = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: par ? 3 : 12, tertiaryValue: wireResistance(1.7e-8, 10, 2e-6) };
  }
  if (key === 'medidores') {
    const short = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: short ? 99 : 0.5, tertiaryValue: short ? 0 : 10 };
  }
  if (key === 'geradores') {
    const short = phase === 4 && scenario === 'alternate';
    const cur = phase === 0 ? 0 : short ? 12 : 3;
    return { primaryCoord: u, secondaryValue: generatorTerminalVoltage(24, 2, cur), tertiaryValue: cur };
  }
  if (key === 'receptores') {
    const stalled = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: stalled ? 55 : receptorAppliedVoltage(100, 2, 5), tertiaryValue: stalled ? 0 : 100 / 110 };
  }
  if (key === 'malhaUnica') {
    const ideal = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: pouilletCurrent(12, 5.5, ideal ? 0 : 0.5), tertiaryValue: ideal ? 12 : 11 };
  }
  if (key === 'kirchhoff') {
    const loops = phase === 2 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: 1.62, tertiaryValue: loops ? 0 : 1 };
  }
  const diel = phase === 3 || (phase === 4 && scenario === 'alternate');
  const C = diel ? 12e-6 : 4e-6;
  return { primaryCoord: u, secondaryValue: C * 12 * 1e6, tertiaryValue: capacitorEnergyJ(C, 12) * 1e6 };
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

function drawLoopDots(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  pts: readonly Vec3[], count: number, speed: number, t: number, color: string, r = 3.8,
) {
  const segLens: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1], pts[i + 1][2] - pts[i][2]);
    segLens.push(d);
    total += d;
  }
  if (total <= 0) return;
  for (let k = 0; k < count; k++) {
    let target = (((t * speed) + (k / count)) % 1 + 1) % 1 * total;
    for (let i = 0; i < segLens.length; i++) {
      if (target <= segLens[i] || i === segLens.length - 1) {
        const f = segLens[i] > 0 ? target / segLens[i] : 0;
        const pos: Vec3 = [
          pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
          pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
          pts[i][2] + (pts[i + 1][2] - pts[i][2]) * f,
        ];
        pushSphere3D(items, ctx, camera, pos, r, color);
        break;
      }
      target -= segLens[i];
    }
  }
}

export function makePhysicsElectrodynamicsPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: PhysicsElectrodynamicsKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, pal, tema, elapsed, still, mobile, zoom } = frame;
    const p = PALETA[tema];
    paintBackdrop(frame, particles);

    const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.28) * 0.08);
    const tilt = frame.tilt + (still || frame.dragging ? 0 : Math.cos(elapsed * 0.22) * 0.025);
    const camera = fitStageCamera(
      stage,
      [[-102, -68, -42], [102, -68, 42], [-102, 68, 42], [102, 68, -42]],
      rot, tilt, zoom,
      { distance: 860, zoomGain: 0.5, padding: 0.9 },
    );

    const items: RenderItem3D[] = [];
    const labels: (() => void)[] = [];
    const floorY = -62;
    paintFloorGrid(ctx, camera, { xMin: -120, xMax: 120, zMin: -58, zMax: 58, y: floorY, stepX: 26, stepZ: 26 }, p.grid);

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

    if (kind === 'correnteEletrica') {
      const chaotic = phase === 0;
      const conv = phase === 4 && scenario === 'alternate';
      const cy = floorY + 52;
      drawShadowRect(ctx, camera, 0, floorY, 94, 34, tema);
      // Tubo condutor translúcido 3D + terminais + e -
      pushBox(items, ctx, camera, [-82, cy, 0], [16, 40, 32], p.neg);
      pushBox(items, ctx, camera, [82, cy, 0], [16, 40, 32], p.pos);
      pushShadedFace(items, ctx, camera, [[-74, cy - 18, 16], [74, cy - 18, 16], [74, cy + 18, 16], [-74, cy + 18, 16]], p.metal, { alpha: 0.14, strokeColor: hexRgba(p.metal, 0.55), strokeWidth: 1.4, zBias: -14 });
      pushShadedFace(items, ctx, camera, [[-74, cy - 18, -16], [74, cy - 18, -16], [74, cy + 18, -16], [-74, cy + 18, -16]], p.metal, { alpha: 0.14, strokeColor: hexRgba(p.metal, 0.45), strokeWidth: 1.1, zBias: 14 });
      // Íons fixos da rede metálica
      for (let i = 0; i < 6; i++) {
        pushSphere3D(items, ctx, camera, [-56 + i * 22, cy + (i % 2 === 0 ? 7 : -7), 0], 5.6, p.metalDark);
      }
      // Elétrons em deriva (ou caos térmico)
      for (let i = 0; i < 12; i++) {
        const px = chaotic
          ? -58 + (i % 6) * 23 + Math.sin(t * 7 + i * 2.1) * 10
          : -68 + (((i * 13 + t * (phase === 3 ? 14 : 38)) % 136));
        const py = cy + Math.sin(t * 5 + i * 1.7) * 11;
        const pz = Math.cos(t * 4 + i * 1.3) * 9;
        pushSphere3D(items, ctx, camera, [px, py, pz], 4.2, p.neg);
      }
      if (!chaotic) {
        pushVectorArrow3D(items, ctx, camera, [conv ? 48 : -48, cy + 32, 0], [conv ? -48 : 48, cy + 32, 0], conv ? p.pos : p.neg, { width: 3.2 });
      }
      addLabel(chaotic ? 'Sem ddp: agitação térmica (0 A)' : conv ? 'Sentido convencional (+ → −)' : 'Deriva real de elétrons (− → +)', [0, cy + 48, 0], conv ? p.pos : p.neg);
      anchor = [0, cy, 0];
    } else if (kind === 'potenciaEletrica') {
      const summer = phase === 4 && scenario === 'alternate';
      const cy = floorY + 54;
      drawShadowRect(ctx, camera, 0, floorY, 92, 36, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [164, 12, 64], p.bench);
      // Espiral 3D do filamento do chuveiro (metade acesa no Inverno = R menor = 5500 W; inteira no Verão = R maior = 2750 W)
      const pts: Vec3[] = [];
      for (let k = 0; k <= 36; k++) {
        const f = k / 36;
        const x = -66 + f * 132;
        const a = f * Math.PI * 12;
        pts.push([x, cy + Math.sin(a) * 14, Math.cos(a) * 14]);
      }
      const midIdx = 18;
      const activePts = summer ? pts : pts.slice(0, midIdx + 1);
      pushPolyline3D(items, ctx, camera, pts, p.metalDark, { width: 3.4 });
      pushPolyline3D(items, ctx, camera, activePts, summer ? p.accent : p.hot, { width: summer ? 4.4 : 6.0 });
      // Partículas térmicas subindo do filamento aceso
      const nHeat = summer ? 5 : 11;
      const xMax = summer ? 60 : -2;
      for (let i = 0; i < nHeat; i++) {
        const hx = -60 + (i / Math.max(1, nHeat - 1)) * (xMax + 60);
        const hy = cy + 16 + ((t * 32 + i * 9) % 34);
        pushSphere3D(items, ctx, camera, [hx, hy, 4], 3.4, summer ? p.accent : p.hot);
      }
      // Chave seletora movendo-se fisicamente
      const tapX = summer ? 66 : 0;
      pushBox(items, ctx, camera, [tapX, cy - 26, 0], [14, 12, 14], p.green);
      pushRope3D(items, ctx, camera, [tapX, cy - 20, 0], [tapX, cy - 12, 0], p.green, { width: 3 });
      addLabel(summer ? 'Verão: fio todo (R maior → 2.750 W)' : 'Inverno: fio curto (R menor → 5.500 W)', [0, cy + 52, 0], summer ? p.accent : p.hot);
      addLabel(phase === 2 ? '41,25 kWh = R$ 33,00/mês' : '220 V constante', [0, floorY + 24, 24], p.green);
      anchor = [summer ? 18 : -28, cy, 0];
    } else if (kind === 'resistores') {
      const par = phase === 3 || (phase === 4 && scenario === 'alternate');
      const isWire = phase === 0;
      drawShadowRect(ctx, camera, 0, floorY, 94, 38, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [174, 12, 68], p.bench);
      if (isWire) {
        // 2ª Lei de Ohm: cilindro condutor mudando comprimento/espessura
        const L = 86 + Math.sin(t * 2) * 28;
        pushBox(items, ctx, camera, [0, floorY + 52, 0], [L, 18, 18], p.hot);
        pushVectorArrow3D(items, ctx, camera, [-L / 2, floorY + 76, 0], [L / 2, floorY + 76, 0], p.accent, { width: 2.4 });
        addLabel('R = ρ·L / A (cobre 10 m → 0,085 Ω)', [0, floorY + 94, 0], p.accent);
        anchor = [0, floorY + 52, 0];
      } else if (!par) {
        // Série: 12 V -> R1 (6 Ω) -> R2 (6 Ω) em laço único (1 A)
        const loop: Vec3[] = [[-72, floorY + 28, 0], [-72, floorY + 82, 0], [72, floorY + 82, 0], [72, floorY + 28, 0], [-72, floorY + 28, 0]];
        pushPolyline3D(items, ctx, camera, loop, p.wire, { width: 3 });
        pushBox(items, ctx, camera, [-72, floorY + 55, 0], [16, 28, 16], p.pos);
        pushBox(items, ctx, camera, [-24, floorY + 82, 0], [34, 14, 16], p.accent);
        pushBox(items, ctx, camera, [34, floorY + 82, 0], [34, 14, 16], p.accent);
        drawLoopDots(items, ctx, camera, loop, 8, 0.16, t, p.neg, 3.8);
        addLabel('12 V', [-72, floorY + 96, 0], p.pos, 10);
        addLabel('6 Ω (6 V)', [-24, floorY + 100, 0], p.accent, 9.8);
        addLabel('6 Ω (6 V)', [34, floorY + 100, 0], p.accent, 9.8);
        addLabel('Série: R_eq = 12 Ω · i = 1 A', [0, floorY + 46, 0], p.green);
        anchor = [0, floorY + 82, 0];
      } else {
        // Paralelo: 12 V -> dois ramos de 6 Ω (2 A cada -> 4 A total!)
        const topLoop: Vec3[] = [[-72, floorY + 24, 0], [-72, floorY + 88, 0], [72, floorY + 88, 0], [72, floorY + 24, 0], [-72, floorY + 24, 0]];
        const midLoop: Vec3[] = [[-72, floorY + 24, 0], [-72, floorY + 56, 0], [72, floorY + 56, 0], [72, floorY + 24, 0], [-72, floorY + 24, 0]];
        pushPolyline3D(items, ctx, camera, topLoop, p.wire, { width: 3 });
        pushPolyline3D(items, ctx, camera, [[-72, floorY + 56, 0], [72, floorY + 56, 0]], p.wire, { width: 3 });
        pushBox(items, ctx, camera, [-72, floorY + 40, 0], [16, 26, 16], p.pos);
        pushBox(items, ctx, camera, [0, floorY + 88, 0], [38, 13, 16], p.green);
        pushBox(items, ctx, camera, [0, floorY + 56, 0], [38, 13, 16], p.green);
        drawLoopDots(items, ctx, camera, topLoop, 10, 0.34, t, p.neg, 3.8);
        drawLoopDots(items, ctx, camera, midLoop, 10, 0.34, t + 0.5, p.neg, 3.8);
        addLabel('Paralelo: R_eq = 3 Ω · i = 4 A (2 A + 2 A)', [0, floorY + 108, 0], p.green);
        anchor = [0, floorY + 72, 0];
      }
    } else if (kind === 'medidores') {
      const short = phase === 3 || (phase === 4 && scenario === 'alternate');
      drawShadowRect(ctx, camera, 0, floorY, 92, 38, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [172, 12, 66], p.bench);
      const mainLoop: Vec3[] = [[-70, floorY + 26, 0], [-70, floorY + 84, 0], [70, floorY + 84, 0], [70, floorY + 26, 0], [-70, floorY + 26, 0]];
      pushPolyline3D(items, ctx, camera, mainLoop, p.wire, { width: 3 });
      pushBox(items, ctx, camera, [-70, floorY + 55, 0], [16, 28, 16], p.pos);
      pushBox(items, ctx, camera, [24, floorY + 84, 0], [38, 14, 16], p.accent);
      if (!short) {
        // Amperímetro em série no ramo superior esquerdo; voltímetro em paralelo acima do resistor
        pushSphere3D(items, ctx, camera, [-24, floorY + 84, 4], 14, p.green);
        addLabel('A', [-24, floorY + 84, 20], '#102018', 12);
        if (phase >= 2) {
          pushPolyline3D(items, ctx, camera, [[-2, floorY + 84, 0], [-2, floorY + 108, 0], [50, floorY + 108, 0], [50, floorY + 84, 0]], p.neg, { width: 2.2 });
          pushSphere3D(items, ctx, camera, [24, floorY + 108, 4], 12, p.neg);
          addLabel('V', [24, floorY + 108, 18], '#ffffff', 11);
        }
        drawLoopDots(items, ctx, camera, mainLoop, 10, 0.24, t, p.neg, 3.8);
        addLabel('A em SÉRIE (0,50 A) · V em PARALELO (10 V)', [0, floorY + 46, 0], p.green);
        anchor = [-24, floorY + 84, 4];
      } else {
        // ERRO: Amperímetro em paralelo com o resistor -> curto-circuito total!
        const shortLoop: Vec3[] = [[-70, floorY + 26, 0], [-70, floorY + 84, 0], [-4, floorY + 84, 0], [-4, floorY + 56, 0], [54, floorY + 56, 0], [54, floorY + 84, 0], [70, floorY + 84, 0], [70, floorY + 26, 0], [-70, floorY + 26, 0]];
        pushPolyline3D(items, ctx, camera, [[-4, floorY + 84, 0], [-4, floorY + 56, 0], [54, floorY + 56, 0], [54, floorY + 84, 0]], p.alert, { width: 3.4 });
        pushSphere3D(items, ctx, camera, [24, floorY + 56, 4], 15, p.alert);
        addLabel('A!', [24, floorY + 56, 20], '#ffffff', 12);
        drawLoopDots(items, ctx, camera, shortLoop, 14, 0.72, t, p.alert, 4.2);
        addLabel('CURTO! Toda corrente foge pelo A paralelo!', [0, floorY + 108, 0], p.alert);
        anchor = [24, floorY + 56, 4];
      }
    } else if (kind === 'geradores') {
      const short = phase === 4 && scenario === 'alternate';
      const open = phase === 0;
      const curI = open ? 0 : short ? 12 : phase === 3 ? 6 : 3;
      const curU = 24 - 2 * curI;
      drawShadowRect(ctx, camera, 0, floorY, 92, 38, tema);
      // Bloco da bateria real à esquerda + curva característica U × i à direita
      const bx = -58;
      pushBox(items, ctx, camera, [bx, floorY + 46, 0], [56, 62, 42], short ? p.alert : p.bench);
      pushBox(items, ctx, camera, [bx - 12, floorY + 81, 0], [10, 10, 10], p.pos);
      pushBox(items, ctx, camera, [bx + 12, floorY + 81, 0], [10, 10, 10], p.neg);
      if (short) {
        const sparks = 6;
        for (let i = 0; i < sparks; i++) {
          const ang = (i / sparks) * Math.PI * 2 + t * 5;
          pushSphere3D(items, ctx, camera, [bx + Math.cos(ang) * 20, floorY + 86 + Math.sin(ang) * 10, 12], 3.8, p.accent);
        }
      }
      // Gráfico 3D U × i decrescente
      const gx = 8, gy = floorY + 18, gw = 84, gh = 72;
      pushBox(items, ctx, camera, [gx + gw / 2, gy + gh / 2, -12], [gw + 14, gh + 14, 6], p.metalDark);
      pushPolyline3D(items, ctx, camera, [[gx, gy + gh, -6], [gx, gy, -6], [gx + gw, gy, -6]], p.guide, { width: 1.8 });
      pushPolyline3D(items, ctx, camera, [[gx, gy + gh - 4, -4], [gx + gw - 4, gy + 4, -4]], p.pos, { width: 3.2 });
      const frac = curI / 12 + (still ? 0 : Math.sin(t * 2.2) * 0.04);
      const cf = Math.max(0, Math.min(1, frac));
      const dot: Vec3 = [gx + cf * (gw - 4), gy + (1 - cf) * (gh - 8) + 4, -2];
      pushSphere3D(items, ctx, camera, dot, 5.8, p.green);
      addLabel(`U = ${curU.toFixed(0)} V`, [bx, floorY + 100, 0], short ? p.alert : p.green);
      addLabel(`i = ${curI} A (i_cc = 12 A)`, [gx + gw / 2, gy + gh + 16, 0], p.accent);
      anchor = dot;
    } else if (kind === 'receptores') {
      const stalled = phase === 4 && scenario === 'alternate';
      drawShadowRect(ctx, camera, 0, floorY, 92, 38, tema);
      // Motor elétrico 3D girando (ou travado e incandescente!)
      const mx = -44, my = floorY + 52;
      pushBox(items, ctx, camera, [mx, my, 0], [54, 48, 44], stalled ? p.alert : p.metalDark);
      const spin = stalled ? 0 : t * 7.5;
      pushRope3D(items, ctx, camera, [mx + 27, my, 0], [mx + 50, my, 0], p.metal, { width: 6 });
      // Hélice girando no eixo
      for (let k = 0; k < 3; k++) {
        const a = spin + (k * Math.PI * 2) / 3;
        pushRope3D(items, ctx, camera, [mx + 48, my, 0], [mx + 48, my + Math.sin(a) * 24, Math.cos(a) * 24], stalled ? p.alert : p.green, { width: 5 });
      }
      // Curva crescente U = E' + r'i à direita
      const gx = 28, gy = floorY + 18, gw = 72, gh = 70;
      pushBox(items, ctx, camera, [gx + gw / 2, gy + gh / 2, -12], [gw + 14, gh + 14, 6], p.bench);
      pushPolyline3D(items, ctx, camera, [[gx, gy + gh, -6], [gx, gy, -6], [gx + gw, gy, -6]], p.guide, { width: 1.8 });
      pushPolyline3D(items, ctx, camera, [[gx, gy + 28, -4], [gx + gw - 4, gy + gh - 6, -4]], p.green, { width: 3.2 });
      const pt: Vec3 = [gx + 14 + u * (gw - 24), gy + 28 + (14 + u * (gw - 24)) * ((gh - 34) / (gw - 4)), -2];
      pushSphere3D(items, ctx, camera, pt, 5.6, stalled ? p.alert : p.accent);
      addLabel(stalled ? 'Eixo travado! 55 A → QUEIMA' : "U = 100 + 2×5 = 110 V (90,9%)", [0, floorY + 106, 0], stalled ? p.alert : p.green);
      anchor = [mx + 44, my, 0];
    } else if (kind === 'malhaUnica') {
      const ideal = phase === 4 && scenario === 'alternate';
      drawShadowRect(ctx, camera, 0, floorY, 94, 38, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [174, 12, 68], p.bench);
      const loop: Vec3[] = [[-74, floorY + 26, 0], [-74, floorY + 86, 0], [74, floorY + 86, 0], [74, floorY + 26, 0], [-74, floorY + 26, 0]];
      pushPolyline3D(items, ctx, camera, loop, p.wire, { width: 3.2 });
      // Bateria 12 V + resistor interno r = 0,5 Ω no ramo esquerdo; resistor externo R = 5,5 Ω em cima
      pushBox(items, ctx, camera, [-74, floorY + 44, 0], [18, 22, 18], p.pos);
      if (!ideal) pushBox(items, ctx, camera, [-74, floorY + 72, 0], [14, 14, 14], p.hot);
      pushBox(items, ctx, camera, [10, floorY + 86, 0], [46, 16, 18], p.green);
      drawLoopDots(items, ctx, camera, loop, 12, ideal ? 0.34 : 0.28, t, p.neg, 4.0);
      addLabel('12 V', [-74, floorY + 28, 16], p.pos, 10);
      if (!ideal) addLabel('r = 0,5 Ω (1 V)', [-58, floorY + 72, 14], p.hot, 9.5);
      addLabel('R = 5,5 Ω (11 V · 22 W)', [10, floorY + 106, 0], p.green);
      addLabel(ideal ? 'Ideal (r=0): i = 2,18 A' : 'Pouillet: i = 12 / 6 = 2,0 A', [10, floorY + 46, 0], p.accent);
      anchor = [10, floorY + 86, 0];
    } else if (kind === 'kirchhoff') {
      const focusLoops = phase === 2 || (phase === 4 && scenario === 'alternate');
      drawShadowRect(ctx, camera, 0, floorY, 96, 38, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [180, 12, 68], p.bench);
      const leftLoop: Vec3[] = [[-78, floorY + 24, 0], [-78, floorY + 88, 0], [0, floorY + 88, 0], [0, floorY + 24, 0], [-78, floorY + 24, 0]];
      const rightLoop: Vec3[] = [[78, floorY + 24, 0], [78, floorY + 88, 0], [0, floorY + 88, 0], [0, floorY + 24, 0], [78, floorY + 24, 0]];
      pushPolyline3D(items, ctx, camera, leftLoop, focusLoops ? p.pos : p.wire, { width: focusLoops ? 3.8 : 3 });
      pushPolyline3D(items, ctx, camera, rightLoop, focusLoops ? p.neg : p.wire, { width: focusLoops ? 3.8 : 3 });
      // Fontes 12 V (esq), 6 V (dir) e resistores 2 Ω, 3 Ω, 4 Ω (centro)
      pushBox(items, ctx, camera, [-78, floorY + 56, 0], [16, 26, 16], p.pos);
      pushBox(items, ctx, camera, [78, floorY + 56, 0], [16, 26, 16], p.neg);
      pushBox(items, ctx, camera, [-39, floorY + 88, 0], [28, 12, 14], p.accent);
      pushBox(items, ctx, camera, [39, floorY + 88, 0], [28, 12, 14], p.accent);
      pushBox(items, ctx, camera, [0, floorY + 56, 0], [14, 28, 14], p.green);
      // Nó central destacado
      pushSphere3D(items, ctx, camera, [0, floorY + 88, 4], 7.4, p.accent);
      drawLoopDots(items, ctx, camera, leftLoop, 8, 0.28, t, p.pos, 3.8);
      drawLoopDots(items, ctx, camera, rightLoop, 6, 0.18, t, p.neg, 3.6);
      addLabel('12 V', [-78, floorY + 98, 0], p.pos, 10);
      addLabel('6 V', [78, floorY + 98, 0], p.neg, 10);
      addLabel(focusLoops ? 'ΣV = 0 em cada malha' : 'Nó: i₃ = i₁ + i₂', [0, floorY + 108, 0], p.accent);
      anchor = [0, floorY + 88, 4];
    } else {
      // capacitores: placas paralelas acumulando carga + dielétrico inserido (3x mais carga!)
      const diel = phase === 3 || (phase === 4 && scenario === 'alternate');
      const fullSteady = phase === 2;
      const fill = fullSteady ? 1 : smoothStep(u);
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 8, 0], [166, 12, 68], p.bench);
      // Armaduras paralelas 3D
      pushBox(items, ctx, camera, [-36, floorY + 56, 0], [10, 72, 54], p.pos);
      pushBox(items, ctx, camera, [36, floorY + 56, 0], [10, 72, 54], p.neg);
      if (diel) {
        const insY = floorY + 56 + (1 - smoothStep(u)) * 38;
        pushBox(items, ctx, camera, [0, insY, 0], [52, 64, 46], p.dielectric, 0.56);
      }
      // Linhas de campo E entre placas
      for (const fy of [floorY + 34, floorY + 56, floorY + 78]) {
        pushVectorArrow3D(items, ctx, camera, [-26, fy, 0], [26, fy, 0], p.accent, { width: 2.4 });
      }
      // Cargas + e - acumuladas nas faces internas
      const nCh = diel ? 6 : 3;
      const shown = Math.max(1, Math.round(nCh * fill));
      for (let i = 0; i < shown; i++) {
        const cy = floorY + 28 + (i / Math.max(1, nCh - 1)) * 56;
        pushSphere3D(items, ctx, camera, [-28, cy, 12], 4.2, p.pos);
        pushSphere3D(items, ctx, camera, [28, cy, 12], 4.2, p.neg);
      }
      // Fios laterais (elétrons param quando regime permanente fullSteady!)
      pushRope3D(items, ctx, camera, [-82, floorY + 56, 0], [-42, floorY + 56, 0], p.wire, { width: 3 });
      pushRope3D(items, ctx, camera, [42, floorY + 56, 0], [82, floorY + 56, 0], p.wire, { width: 3 });
      if (!fullSteady) {
        const ex = 46 + ((t * 36) % 34);
        pushSphere3D(items, ctx, camera, [ex, floorY + 56, 6], 4.2, p.neg);
      }
      addLabel(diel ? 'Dielétrico (κ=3): C = 12 μF · Q = 144 μC' : fullSteady ? 'Carregado: i = 0 (chave aberta)' : 'C = 4 μF · U = 12 V → Q = 48 μC', [0, floorY + 106, 0], diel ? p.dielectric : p.green);
      anchor = [0, floorY + 56, 0];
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
