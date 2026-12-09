import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { PhysicsElectrostaticsKey } from './physicsElectrostaticsChapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  fitStageCamera, hexRgba, paintFloorGrid, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico do Bloco F4a (Eletrostática — 7 capítulos):
 * - Eletrização por Atrito, Contato e Indução (`eletrizacao`)
 * - Força Elétrica e Lei de Coulomb (`coulomb`)
 * - Campo Elétrico e Dipolo (`campoEletrico`)
 * - Energia Potencial e Relevo de Potencial Elétrico (`potencialEletrico`)
 * - Linhas de Força e Superfícies Equipotenciais (`equipotenciais`)
 * - Campo Elétrico Uniforme entre Placas Paralelas (`campoUniforme`)
 * - Dinâmica das Cargas e Pêndulo Eletrostático (`dinamicaCargas`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string;
  pos: string; neg: string; neutral: string;
  field: string; equip: string; force: string; accent: string; green: string;
  guide: string; grid: string;
}> = {
  noite: {
    metal: '#90a6c2', metalDark: '#475a73', bench: '#2b3d57',
    pos: '#ff6b57', neg: '#4ea8ff', neutral: '#a4b2c4',
    field: '#f7c95c', equip: '#7ce2ae', force: '#ff8a4c', accent: '#f7ca63', green: '#7ce2ae',
    guide: '#cbd9f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#3f4d5f', bench: '#8a9aad',
    pos: '#cc3522', neg: '#1c6ec4', neutral: '#6c7a89',
    field: '#c27908', equip: '#1d7d52', force: '#c94c16', accent: '#b86c08', green: '#1d7d52',
    guide: '#3a3026', grid: '#2a55a51c',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];
const K_COULOMB = 9e9;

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

/** Carga final por esfera idêntica após contato eletrostático. */
export const contactEqualCharge = (q1: number, q2: number) => (q1 + q2) / 2;

/** Módulo da força elétrica de Coulomb (N) para cargas em coulombs e distância em metros. */
export const coulombForce = (q1C: number, q2C: number, distM: number) =>
  (K_COULOMB * Math.abs(q1C * q2C)) / (distM * distM);

/** Campo elétrico de carga puntiforme (N/C). */
export const pointElectricField = (qC: number, distM: number) =>
  (K_COULOMB * Math.abs(qC)) / (distM * distM);

/** Potencial elétrico de carga puntiforme (V). */
export const pointElectricPotential = (qC: number, distM: number) =>
  (K_COULOMB * qC) / distM;

/** Campo elétrico uniforme entre placas paralelas (N/C = V/m). */
export const uniformField = (voltageV: number, distM: number) => voltageV / distM;

/** Ângulo de equilíbrio (graus) de um pêndulo eletrostático: tg θ = |q·E| / (m·g). */
export const pendulumAngleDeg = (qC: number, fieldNC: number, massKg: number, g = 10) =>
  (Math.atan(Math.abs(qC * fieldNC) / (massKg * g)) * 180) / Math.PI;

export function physicsElectrostaticsMetricsAt(
  key: PhysicsElectrostaticsKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  if (key === 'eletrizacao') {
    const isInd = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isInd ? -1 : contactEqualCharge(8, -2), tertiaryValue: isInd ? -1 : 1 };
  }
  if (key === 'coulomb') {
    const far = phase === 2 || (phase === 4 && scenario === 'alternate');
    const d = far ? 0.6 : 0.3;
    return { primaryCoord: u, secondaryValue: coulombForce(6e-6, -3e-6, d), tertiaryValue: d };
  }
  if (key === 'campoEletrico') {
    if (phase === 2) return { primaryCoord: u, secondaryValue: 2 * pointElectricField(4e-6, 0.15), tertiaryValue: 0.15 };
    const neg = phase === 1 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: pointElectricField(4e-6, 0.15), tertiaryValue: neg ? -1 : 1 };
  }
  if (key === 'potencialEletrico') {
    const v = pointElectricPotential(3e-6, 0.5);
    const neg = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: v, tertiaryValue: neg ? -1 : 1 };
  }
  if (key === 'equipotenciais') {
    const radial = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: 90, tertiaryValue: radial ? 1 : 0 };
  }
  if (key === 'campoUniforme') {
    const parab = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: uniformField(4000, 0.02), tertiaryValue: parab ? 1 : 0 };
  }
  const neg = phase === 3 || (phase === 4 && scenario === 'alternate');
  const ang = pendulumAngleDeg(5e-6, 4e3, 0.002, 10);
  return { primaryCoord: u, secondaryValue: neg ? -ang : ang, tertiaryValue: 0.02 };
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

export function makePhysicsElectrostaticsPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: PhysicsElectrostaticsKey,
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
    let anchor: Vec3 = [0, 10, 0];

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

    if (kind === 'eletrizacao') {
      const isInd = phase === 3 || (phase === 4 && scenario === 'alternate');
      const isFric = phase === 1;
      drawShadowRect(ctx, camera, 0, floorY, 88, 38, tema);

      if (isInd) {
        // Bastão indutor (+) aproximando de esfera condutora + fio-terra
        const mix = smoothStep(u);
        const rodX = -78 + mix * 28;
        pushBox(items, ctx, camera, [rodX, floorY + 52, 0], [44, 14, 14], p.pos);
        // Esfera condutora em pedestal isolante
        pushBox(items, ctx, camera, [22, floorY + 20, 0], [10, 38, 10], p.metalDark);
        pushSphere3D(items, ctx, camera, [22, floorY + 52, 0], 22, mix > 0.65 ? p.neg : p.neutral);
        // Fio-terra na direita com elétrons subindo do solo
        pushRope3D(items, ctx, camera, [44, floorY + 52, 0], [74, floorY + 52, 0], p.green, { width: 2.6 });
        pushRope3D(items, ctx, camera, [74, floorY + 52, 0], [74, floorY + 4, 0], p.green, { width: 2.6 });
        for (let i = 0; i < 4; i++) {
          const ey = floorY + 8 + ((t * 36 + i * 12) % 42);
          pushSphere3D(items, ctx, camera, [74, ey, 4], 3.4, p.neg);
        }
        addLabel('Indutor (+)', [rodX, floorY + 72, 0], p.pos);
        addLabel('Esfera fica (−)', [22, floorY + 86, 0], p.neg);
        addLabel('Terra (e⁻ sobem)', [74, floorY + 66, 0], p.green, 10);
        anchor = [12, floorY + 54, 0];
      } else if (isFric) {
        const rub = Math.sin(t * 7) * 14;
        pushBox(items, ctx, camera, [-30 + rub * 0.5, floorY + 52, 0], [56, 16, 16], p.pos);
        pushBox(items, ctx, camera, [26 - rub * 0.5, floorY + 34, 0], [56, 18, 22], p.neg);
        for (let i = 0; i < 5; i++) {
          const prog = (t * 0.9 + i * 0.2) % 1;
          pushSphere3D(items, ctx, camera, [-14 + i * 8, floorY + 50 - prog * 18, 12], 3.2, p.accent);
        }
        addLabel('Vidro (+Q) perde e⁻', [-28, floorY + 76, 0], p.pos);
        addLabel('Lã (−Q) ganha e⁻', [28, floorY + 12, 0], p.neg);
        anchor = [0, floorY + 44, 0];
      } else {
        // Contato: +8 uC e -2 uC aproximam-se, tocam no meio e separam com +3 uC cada!
        const cyc = u < 0.4 ? u / 0.4 : u < 0.65 ? 1 : 1 - (u - 0.65) / 0.35;
        const dist = 54 - smoothStep(cyc) * 34;
        const touched = u >= 0.45;
        pushBox(items, ctx, camera, [-dist, floorY + 18, 0], [10, 34, 10], p.metalDark);
        pushBox(items, ctx, camera, [dist, floorY + 18, 0], [10, 34, 10], p.metalDark);
        pushSphere3D(items, ctx, camera, [-dist, floorY + 50, 0], 20, p.pos);
        pushSphere3D(items, ctx, camera, [dist, floorY + 50, 0], 20, touched ? p.pos : p.neg);
        if (u > 0.32 && u < 0.68) {
          for (let i = 0; i < 4; i++) {
            const ex = dist - ((t * 44 + i * 10) % Math.max(12, dist * 2));
            pushSphere3D(items, ctx, camera, [ex, floorY + 50 + Math.sin(i * 2) * 5, 14], 3.4, p.accent);
          }
        }
        addLabel(touched ? '+3 μC' : '+8 μC', [-dist, floorY + 80, 0], p.pos);
        addLabel(touched ? '+3 μC' : '−2 μC', [dist, floorY + 80, 0], touched ? p.pos : p.neg);
        addLabel(touched ? 'Carga total +6 μC dividida igual!' : 'Aproximando para contato', [0, floorY + 102, 0], p.accent);
        anchor = [0, floorY + 52, 0];
      }
    } else if (kind === 'coulomb') {
      const repel = phase === 1;
      const far = phase === 2 || (phase === 4 && scenario === 'alternate');
      const dHalf = far ? 68 : 38;
      const fLen = far ? 16 : 42;
      const pulse = Math.sin(t * 3.2) * 3.5;
      drawShadowRect(ctx, camera, 0, floorY, 92, 34, tema);
      const xL = -dHalf + (repel ? -pulse : pulse);
      const xR = dHalf + (repel ? pulse : -pulse);
      const cy = floorY + 52;
      pushRope3D(items, ctx, camera, [xL, floorY + 14, 0], [xR, floorY + 14, 0], p.guide, { width: 1.5 });
      pushSphere3D(items, ctx, camera, [xL, cy, 0], 17, p.pos);
      pushSphere3D(items, ctx, camera, [xR, cy, 0], 15, repel ? p.pos : p.neg);
      const dirL = repel ? -1 : 1;
      const dirR = repel ? 1 : -1;
      pushVectorArrow3D(items, ctx, camera, [xL + dirL * 18, cy, 0], [xL + dirL * (18 + fLen), cy, 0], p.force, { width: 3.4 });
      pushVectorArrow3D(items, ctx, camera, [xR + dirR * 16, cy, 0], [xR + dirR * (16 + fLen), cy, 0], p.force, { width: 3.4 });
      addLabel('+6 μC', [xL, cy + 28, 0], p.pos);
      addLabel(repel ? '+3 μC' : '−3 μC', [xR, cy + 28, 0], repel ? p.pos : p.neg);
      addLabel(far ? 'd = 0,6 m → F = 0,45 N (F/4)' : 'd = 0,3 m → F = 1,80 N', [0, floorY + 100, 0], p.force);
      anchor = [0, cy + 6, 0];
    } else if (kind === 'campoEletrico') {
      const dipole = phase === 2 || phase === 3;
      const negOnly = phase === 1 || (phase === 4 && scenario === 'alternate');
      const cy = floorY + 52;
      drawShadowRect(ctx, camera, 0, floorY, 88, 38, tema);
      if (!dipole) {
        pushSphere3D(items, ctx, camera, [0, cy, 0], 18, negOnly ? p.neg : p.pos);
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          const rIn = 26 + ((t * 20) % 14) * (negOnly ? -1 : 1) + (negOnly ? 14 : 0);
          const rOut = rIn + 24;
          const pIn: Vec3 = [Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn * 0.78, Math.sin(ang * 2) * 14];
          const pOut: Vec3 = [Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut * 0.78, Math.sin(ang * 2) * 18];
          const from = negOnly ? pOut : pIn;
          const to = negOnly ? pIn : pOut;
          pushVectorArrow3D(items, ctx, camera, from, to, p.field, { width: 2.6 });
        }
        addLabel(negOnly ? 'Carga −Q: campo ENTRA' : 'Carga +Q: campo SAI', [0, floorY + 106, 0], negOnly ? p.neg : p.pos);
        anchor = [0, cy, 0];
      } else {
        // Dipolo +4 uC (esq) e -4 uC (dir): no ponto médio os 2 vetores somam para a direita!
        pushSphere3D(items, ctx, camera, [-66, cy, 0], 16, p.pos);
        pushSphere3D(items, ctx, camera, [66, cy, 0], 16, p.neg);
        pushVectorArrow3D(items, ctx, camera, [-4, cy + 8, 6], [28, cy + 8, 6], p.pos, { width: 3 });
        pushVectorArrow3D(items, ctx, camera, [-4, cy - 8, 6], [28, cy - 8, 6], p.neg, { width: 3 });
        pushVectorArrow3D(items, ctx, camera, [-12, cy, 12], [44, cy, 12], p.accent, { width: 4 });
        // Carga de prova deslizando no campo (fase 3)
        const px = -38 + smoothStep(u) * 76;
        pushSphere3D(items, ctx, camera, [px, cy + 28, 0], 6.4, p.green);
        addLabel('+4 μC', [-66, cy + 26, 0], p.pos);
        addLabel('−4 μC', [66, cy + 26, 0], p.neg);
        addLabel('E_total = E₊ + E₋ = 3,2×10⁶ N/C →', [0, floorY + 104, 0], p.accent);
        anchor = [0, cy, 0];
      }
    } else if (kind === 'potencialEletrico') {
      const negCharge = phase === 3 || (phase === 4 && scenario === 'alternate');
      const pushUp = phase === 1;
      drawShadowRect(ctx, camera, 0, floorY, 92, 46, tema);
      // Malha 3D de relevo de potencial V = kQ/r (pico em torno do centro!)
      const gridN = 6;
      const pts: Vec3[][] = [];
      for (let ix = 0; ix <= gridN; ix++) {
        pts[ix] = [];
        for (let iz = 0; iz <= gridN; iz++) {
          const x = -84 + (ix / gridN) * 168;
          const z = -42 + (iz / gridN) * 84;
          const r = Math.hypot(x, z) + 22;
          const y = floorY + 12 + Math.min(76, 1750 / r);
          pts[ix][iz] = [x, y, z];
        }
      }
      for (let ix = 0; ix < gridN; ix++) {
        for (let iz = 0; iz < gridN; iz++) {
          const avgY = (pts[ix][iz][1] + pts[ix + 1][iz + 1][1]) * 0.5;
          const col = avgY > floorY + 52 ? p.pos : avgY > floorY + 34 ? p.accent : p.equip;
          pushShadedFace(items, ctx, camera, [pts[ix][iz], pts[ix + 1][iz], pts[ix + 1][iz + 1], pts[ix][iz + 1]], col, { alpha: 0.42, strokeColor: hexRgba(col, 0.72), strokeWidth: 0.9 });
        }
      }
      // Carga fonte +3 uC no topo do morro
      pushSphere3D(items, ctx, camera, [0, floorY + 92, 0], 11, p.pos);
      // Carga de prova subindo ou descendo o relevo
      const rad = (negCharge || pushUp) ? 76 - smoothStep(u) * 50 : 26 + smoothStep(u) * 52;
      const py = floorY + 20 + Math.min(76, 1750 / (rad + 22));
      pushSphere3D(items, ctx, camera, [rad, py, 8], 7.4, negCharge ? p.neg : p.green);
      addLabel(negCharge ? '−q sobe para maior V!' : pushUp ? 'Empurrando +2 μC (W = 0,108 J)' : '+q rola para menor V!', [0, floorY + 112, 0], negCharge ? p.neg : p.green);
      anchor = [rad * 0.6, py + 6, 6];
    } else if (kind === 'equipotenciais') {
      const radial = phase === 4 && scenario === 'alternate';
      const cy = floorY + 52;
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      if (!radial) {
        // Campo uniforme horizontal + 4 planos equipotenciais paralelos perpendiculares (90°)
        for (let i = 0; i < 4; i++) {
          const px = -60 + i * 40;
          pushShadedFace(items, ctx, camera, [[px, floorY + 16, -34], [px, floorY + 90, -34], [px, floorY + 90, 34], [px, floorY + 16, 34]], p.equip, { alpha: 0.24, strokeColor: p.equip, strokeWidth: 1.5 });
          addLabel(`${100 - i * 25}V`, [px, floorY + 100, 0], p.equip, 9.8);
        }
        for (const ly of [floorY + 32, floorY + 52, floorY + 72]) {
          pushVectorArrow3D(items, ctx, camera, [-84, ly, 0], [84, ly, 0], p.field, { width: 2.6 });
        }
        // Partícula deslizando sobre o plano equipotencial (fase 2: W = 0!)
        const qy = floorY + 26 + ((Math.sin(t * 2.4) + 1) * 0.5) * 52;
        pushSphere3D(items, ctx, camera, [-20, qy, 10], 6.4, p.accent);
        addLabel(phase === 2 ? 'Sobre V = 75 V → W = 0 J' : 'Linhas E ⊥ Planos equipotenciais (90°)', [0, floorY + 114, 0], p.field);
        anchor = [-20, qy, 10];
      } else {
        // Carga puntiforme + anéis/cascas equipotenciais concêntricas
        pushSphere3D(items, ctx, camera, [0, cy, 0], 14, p.pos);
        for (const r of [28, 48, 68]) {
          const ring: Vec3[] = [];
          for (let k = 0; k <= 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            ring.push([Math.cos(a) * r, cy + Math.sin(a) * r * 0.72, 0]);
          }
          pushPolyline3D(items, ctx, camera, ring, p.equip, { width: 2.1 });
        }
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          pushVectorArrow3D(items, ctx, camera, [Math.cos(a) * 18, cy + Math.sin(a) * 14, 0], [Math.cos(a) * 76, cy + Math.sin(a) * 56, 0], p.field, { width: 2.2 });
        }
        const aOrb = t * 1.4;
        pushSphere3D(items, ctx, camera, [Math.cos(aOrb) * 48, cy + Math.sin(aOrb) * 34, 6], 5.8, p.accent);
        addLabel('Puntiforme: esferas equipotenciais ⊥ E', [0, floorY + 112, 0], p.equip);
        anchor = [0, cy, 0];
      }
    } else if (kind === 'campoUniforme') {
      const parab = phase === 3 || (phase === 4 && scenario === 'alternate');
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      // Placa superior positiva (+4.000 V) e placa inferior negativa (0 V)
      const yBot = floorY + 16, yTop = floorY + 90;
      pushBox(items, ctx, camera, [0, yTop, 0], [156, 8, 56], p.pos);
      pushBox(items, ctx, camera, [0, yBot, 0], [156, 8, 56], p.neg);
      for (const fx of [-52, -18, 18, 52]) {
        pushVectorArrow3D(items, ctx, camera, [fx, yTop - 8, 0], [fx, yBot + 8, 0], p.field, { width: 2.2 });
      }
      if (!parab) {
        // Elétron acelerando verticalmente em MRUV da placa negativa (baixo) até a positiva (cima)
        const s = u * u;
        const ey = yBot + 10 + s * (yTop - yBot - 20);
        pushSphere3D(items, ctx, camera, [0, ey, 10], 7.4, p.neg);
        pushVectorArrow3D(items, ctx, camera, [0, ey, 10], [0, Math.min(yTop - 6, ey + 24), 10], p.green, { width: 3 });
        addLabel('Elétron (e⁻) acelera → placa +', [0, yTop + 18, 0], p.green);
        anchor = [0, ey, 10];
      } else {
        // Trajetória parabólica horizontal entre placas!
        const trail: Vec3[] = [];
        const steps = 18;
        for (let k = 0; k <= steps; k++) {
          const f = (k / steps) * u;
          trail.push([-74 + f * 148, yBot + 14 + f * f * (yTop - yBot - 24), 8]);
        }
        if (trail.length >= 2) pushPolyline3D(items, ctx, camera, trail, p.green, { width: 3.2 });
        const tip = trail[trail.length - 1];
        pushSphere3D(items, ctx, camera, tip, 7.2, p.neg);
        addLabel('Deflexão parabólica (MRU + MRUV)', [0, yTop + 18, 0], p.green);
        anchor = tip;
      }
      addLabel('+4.000 V', [-68, yTop + 14, 0], p.pos, 9.8);
      addLabel('0 V (−)', [-68, yBot - 12, 0], p.neg, 9.8);
    } else {
      // dinamicaCargas: pêndulo eletrostático a +45° (carga +q) vs -45° (carga -q)
      const neg = phase === 3 || (phase === 4 && scenario === 'alternate');
      const targetRad = (neg ? -1 : 1) * (Math.PI / 4);
      const curAng = phase === 0 ? Math.sin(t * 2.2) * 0.12 : targetRad * smoothStep(Math.min(1, u * 1.4)) + Math.sin(t * 3.5) * 0.03;
      drawShadowRect(ctx, camera, 0, floorY, 82, 34, tema);
      const pivY = floorY + 100;
      const L = 66;
      pushBox(items, ctx, camera, [0, pivY + 4, 0], [88, 7, 22], p.metal);
      // Setas do campo horizontal E (sempre da esquerda para a direita!)
      for (const fy of [floorY + 34, floorY + 58, floorY + 82]) {
        pushVectorArrow3D(items, ctx, camera, [-82, fy, -14], [82, fy, -14], hexRgba(p.field, 0.72), { width: 2.0 });
      }
      const bob: Vec3 = [Math.sin(curAng) * L, pivY - Math.cos(curAng) * L, 0];
      pushRope3D(items, ctx, camera, [0, pivY, 0], bob, p.guide, { width: 2.4 });
      pushSphere3D(items, ctx, camera, bob, 11, neg ? p.neg : p.pos);
      // Vetores Peso (baixo), Força Elétrica (horizontal) e Tração (fio)
      pushVectorArrow3D(items, ctx, camera, bob, [bob[0], bob[1] - 34, 4], p.metal, { width: 2.8 });
      pushVectorArrow3D(items, ctx, camera, bob, [bob[0] + (neg ? -34 : 34), bob[1], 4], p.force, { width: 3.0 });
      pushVectorArrow3D(items, ctx, camera, bob, [bob[0] - Math.sin(curAng) * 38, bob[1] + Math.cos(curAng) * 38, 4], p.green, { width: 2.8 });
      addLabel(neg ? 'Carga −q: F contra E (−45°)' : 'Carga +q: F = P → θ = +45°', [0, pivY + 18, 0], neg ? p.neg : p.force);
      addLabel('E →', [74, floorY + 88, -10], p.field, 10);
      anchor = bob;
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
