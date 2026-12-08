import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { DynamicsChapterKey } from './dynamicsChapters';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D, pushHelicalSpring3D,
  pushOrientedBox, pushRope3D, pushShadedFace, pushVectorArrow3D, vAdd, vScale, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico do Lote F1a de Física (Dinâmica):
 * - Força e seus Tipos (Peso, Normal, Tração, Mola helicoidal 3D F=kx, Massa vs Peso g=10 vs g=4)
 * - Resultante de um Sistema de Forças (Opostas 50 vs 20 N, Paralelogramo 3D 90°, Equilíbrio Estático vs MRU)
 * - As Leis de Newton (Inércia, F=m·a, 3ª Lei com 2 blocos e mola, Elevador 3D com balança N=840 vs 560 N)
 * - A Força de Contato (R → N + fat, autoajuste estático 0→30 N, ruptura 40→30 N, deslizamento cinético)
 */

export type DynamicsScenarioSlot = 'primary' | 'alternate';

export interface DynamicsMetrics {
  /** Posição principal do bloco ou cabine em unidades do mundo (para provas unitárias de movimento). */
  displacement: number;
  /** Segundo deslocamento (ex.: segundo bloco na 3ª Lei ou planeta alternativo). */
  secondaryDisplacement?: number;
  /** Força principal exibida (N). */
  primaryForceN: number;
  /** Força secundária ou de resposta (N): normal, atrito ou elástica. */
  responseForceN: number;
  /** Deformação elástica em cm (quando há mola). */
  springExtensionCm?: number;
  /** Aceleração instantânea (m/s²). */
  accelMs2: number;
}

const PALETA: Record<TemaDaCena, {
  tableTop: string;
  tableSide: string;
  metal: string;
  metalDark: string;
  brass: string;
  blockA: { top: string; front: string; side: string };
  blockB: { top: string; front: string; side: string };
  pad: string;
  padGroove: string;
  ice: string;
  iceEdge: string;
  weight: string;
  normal: string;
  drive: string;
  resultant: string;
  friction: string;
  spring: string;
  guide: string;
  grid: string;
  heat: string;
  cabinGlass: string;
}> = {
  noite: {
    tableTop: '#2c4263',
    tableSide: '#1d2d47',
    metal: '#8ea3be',
    metalDark: '#4e617a',
    brass: '#d8b46c',
    blockA: { top: '#e0a95b', front: '#c9883b', side: '#9e6525' },
    blockB: { top: '#6ea8e5', front: '#4e86c7', side: '#38659c' },
    pad: '#52342c',
    padGroove: '#7a493c',
    ice: '#72b8e8',
    iceEdge: '#c5e8ff',
    weight: '#f47b70',
    normal: '#7ac7ff',
    drive: '#8ce3b6',
    resultant: '#f7c962',
    friction: '#ff8e53',
    spring: '#cfdbe8',
    guide: '#c9d7f088',
    grid: '#93b9ff22',
    heat: '#ff964f',
    cabinGlass: '#4a6b94',
  },
  caderno: {
    tableTop: '#8598ad',
    tableSide: '#64778c',
    metal: '#5f6f82',
    metalDark: '#445261',
    brass: '#9a6d1c',
    blockA: { top: '#cc8735', front: '#b06d22', side: '#8c5316' },
    blockB: { top: '#3e73b5', front: '#2c5a96', side: '#204473' },
    pad: '#73483c',
    padGroove: '#4f2f26',
    ice: '#8bc3e8',
    iceEdge: '#2a55a5',
    weight: '#bd3328',
    normal: '#1c5da6',
    drive: '#1e7a52',
    resultant: '#b26808',
    friction: '#c44a14',
    spring: '#4d5c6d',
    guide: '#3a302680',
    grid: '#2a55a51c',
    heat: '#d95b16',
    cabinGlass: '#68829e',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

/** Ciclo reset de movimento físico (acelera ou desloca, segura um instante e dissolve para recomeçar). */
function resetCycle(elapsed: number, still: boolean, travelS = 2.6, holdS = 0.65, fadeS = 0.5, stillU = 0.72) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.25;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

/** Onda ida-e-volta suave para transições reversíveis (ex.: troca de gravidade ou crescimento de força). */
function returnWave(elapsed: number, still: boolean, cycleS = 5.2, stillVal = 0.85) {
  if (still) return stillVal;
  const p = (((elapsed % cycleS) + cycleS) % cycleS) / cycleS;
  if (p < 0.14) return 0;
  if (p < 0.5) return smoothStep((p - 0.14) / 0.36);
  if (p < 0.8) return 1;
  return 1 - smoothStep((p - 0.8) / 0.2);
}

/** Estado físico puro de cada capítulo do Lote F1a (usado tanto pelo canvas quanto por testes unitários). */
export function dynamicsMetricsAt(
  key: DynamicsChapterKey,
  phase: number,
  scenario: DynamicsScenarioSlot,
  elapsed: number,
  still: boolean,
): DynamicsMetrics {
  if (key === 'forcaTipos') {
    if (phase === 0) {
      return { displacement: 0, primaryForceN: 80, responseForceN: 80, accelMs2: 0 };
    }
    if (phase === 1) {
      const sway = still ? 0.08 : Math.sin(elapsed * 1.8) * 0.12;
      return { displacement: sway * 40, primaryForceN: 80, responseForceN: 80, accelMs2: 0 };
    }
    if (phase === 2) {
      // Mola k = 400 N/m com 8 kg na Terra: estica de 0 até x = 20 cm com amortecimento real!
      const stretch = returnWave(elapsed, still, 5.0, 1);
      const extCm = stretch * 20;
      return {
        displacement: -extCm * 1.9,
        primaryForceN: 80,
        responseForceN: 4 * extCm,
        springExtensionCm: extCm,
        accelMs2: 0,
      };
    }
    if (phase === 3) {
      // Transição Terra (g=10, P=80 N, x=20 cm) → Outro planeta (g=4, P=32 N, x=8 cm).
      const w = returnWave(elapsed, still, 5.4, 1);
      const g = 10 - w * 6;
      const extCm = (8 * g) / 4; // 8*g/400 * 100
      return {
        displacement: -extCm * 1.9,
        primaryForceN: 8 * g,
        responseForceN: 8 * g,
        springExtensionCm: extCm,
        accelMs2: 0,
      };
    }
    // Etapa 05: comparação Terra (80 N, 20 cm) vs Planeta g=4 (32 N, 8 cm).
    const g = scenario === 'alternate' ? 4 : 10;
    const extCm = (8 * g) / 4;
    return {
      displacement: -extCm * 1.9,
      secondaryDisplacement: scenario === 'alternate' ? -20 * 1.9 : -8 * 1.9,
      primaryForceN: 8 * g,
      responseForceN: 8 * g,
      springExtensionCm: extCm,
      accelMs2: 0,
    };
  }

  if (key === 'resultante') {
    if (phase === 0) {
      const { u } = resetCycle(elapsed, still, 2.6, 0.55, 0.45, 0.72);
      return { displacement: -56 + u * u * 116, primaryForceN: 50, responseForceN: 30, accelMs2: 6 };
    }
    if (phase === 1) {
      const grow = returnWave(elapsed, still, 4.6, 1);
      return { displacement: grow * 14.14, primaryForceN: 10, responseForceN: 14.14 * grow, accelMs2: 0 };
    }
    if (phase === 2) {
      const { u } = resetCycle(elapsed, still, 2.7, 0.55, 0.45, 0.72);
      return { displacement: u * u * 96, primaryForceN: 14.14, responseForceN: 14.14, accelMs2: 2.83 };
    }
    if (phase === 3) {
      const f3In = returnWave(elapsed, still, 5.0, 1);
      return { displacement: 0, primaryForceN: 14.14, responseForceN: 14.14 * (1 - f3In), accelMs2: 0 };
    }
    // Etapa 05: equilíbrio estático (v=0) vs equilíbrio dinâmico (MRU: x linear em u!).
    if (scenario === 'alternate') {
      const { u } = resetCycle(elapsed, still, 2.8, 0.35, 0.45, 0.62);
      return { displacement: -64 + u * 128, primaryForceN: 30, responseForceN: 0, accelMs2: 0 };
    }
    return { displacement: 0, primaryForceN: 30, responseForceN: 0, accelMs2: 0 };
  }

  if (key === 'leisNewton') {
    if (phase === 0) {
      // 1ª Lei: MRU (linear em u).
      const { u } = resetCycle(elapsed, still, 2.7, 0.35, 0.45, 0.62);
      return { displacement: -66 + u * 132, primaryForceN: 0, responseForceN: 100, accelMs2: 0 };
    }
    if (phase === 1) {
      // 2ª Lei: MRUV (u² com a = 4 m/s²).
      const { u } = resetCycle(elapsed, still, 2.5, 0.5, 0.45, 0.72);
      return { displacement: -66 + u * u * 132, primaryForceN: 40, responseForceN: 40, accelMs2: 4 };
    }
    if (phase === 2) {
      // 3ª Lei: mA=5 kg e mB=10 kg se separam! Mesmo módulo 40 N, aA = 8 m/s² (dobro de aB = 4 m/s²).
      const { u } = resetCycle(elapsed, still, 2.5, 0.65, 0.45, 0.76);
      const snap = smoothStep(Math.min(1, u / 0.25));
      const run = Math.max(0, (u - 0.18) / 0.82);
      const dispLight = -(18 + run * 68);
      const dispHeavy = 18 + run * 34;
      return {
        displacement: dispLight,
        secondaryDisplacement: dispHeavy,
        primaryForceN: snap > 0.05 && run < 0.45 ? 40 : 40,
        responseForceN: 40,
        accelMs2: 8,
      };
    }
    // Etapas 04 e 05: Elevador 3D com pessoa de 70 kg sobre balança.
    const goingDown = phase === 4 && scenario === 'alternate';
    const accel = goingDown ? -2 : 2;
    const normalN = 70 * (10 + accel); // 840 N subindo, 560 N descendo.
    const { u } = resetCycle(elapsed, still, 3.0, 1.2, 0.35, 0.68);
    const travel = u * u * 54;
    const cabinY = goingDown ? 26 - travel : -26 + travel;
    return {
      displacement: cabinY,
      primaryForceN: 700,
      responseForceN: normalN,
      accelMs2: accel,
    };
  }

  // forcaContato: bloco de 10 kg (N = 100 N), μe = 0,40 (máx 40 N), μc = 0,30 (30 N).
  if (phase === 0) {
    return { displacement: 0, primaryForceN: 30, responseForceN: 30, accelMs2: 0 };
  }
  if (phase === 1) {
    // Autoajuste estático: F sobe 0 → 30 N e fat = F (bloco permanece travado!).
    const w = returnWave(elapsed, still, 4.8, 1);
    const f = w * 30;
    return { displacement: 0, primaryForceN: f, responseForceN: f, accelMs2: 0 };
  }
  if (phase === 2) {
    // Ruptura: F sobe 0 → 50 N. Até 40 N (u < 0.42), travado (fat = F); depois rompe → fat = 30 N e acelera!
    const { u } = resetCycle(elapsed, still, 3.2, 0.7, 0.4, 0.78);
    if (u < 0.42) {
      const f = (u / 0.42) * 40;
      return { displacement: -48, primaryForceN: f, responseForceN: f, accelMs2: 0 };
    }
    const slideU = (u - 0.42) / 0.58;
    return {
      displacement: -48 + slideU * slideU * 108,
      primaryForceN: 50,
      responseForceN: 30,
      accelMs2: 2,
    };
  }
  if (phase === 3) {
    const { u } = resetCycle(elapsed, still, 2.6, 0.5, 0.45, 0.72);
    return { displacement: -56 + u * u * 116, primaryForceN: 50, responseForceN: 30, accelMs2: 2 };
  }
  // Etapa 05: F = 30 N (travado, fat = 30 N) vs F = 50 N (desliza, fat = 30 N, a = 2 m/s²).
  if (scenario === 'alternate') {
    const { u } = resetCycle(elapsed, still, 2.6, 0.5, 0.45, 0.72);
    return { displacement: -56 + u * u * 116, primaryForceN: 50, responseForceN: 30, accelMs2: 2 };
  }
  return { displacement: -10, primaryForceN: 30, responseForceN: 30, accelMs2: 0 };
}

/** Constrói câmera autoenquadrada a partir de pontos-guia no mundo 3D. */
function fitCamera(stage: StageRect, probePts: readonly Vec3[], rot: number, tilt: number, zoom: number): Camera3D {
  const probeCam: Camera3D = { cx: 0, cy: 0, scale: 1, rotation: rot, tilt, distance: 860 };
  const projected = probePts.map(p => project3D(p, probeCam));
  const minPx = Math.min(...projected.map(p => p.x));
  const maxPx = Math.max(...projected.map(p => p.x));
  const minPy = Math.min(...projected.map(p => p.y));
  const maxPy = Math.max(...projected.map(p => p.y));
  const spanX = Math.max(120, maxPx - minPx);
  const spanY = Math.max(110, maxPy - minPy);
  const stageW = stage.right - stage.left;
  const stageH = stage.bottom - stage.top;
  const fitScale = Math.min((stageW * 0.9) / spanX, (stageH * 0.9) / spanY) * (0.94 + (zoom - 1) * 0.52);
  return {
    cx: (stage.left + stage.right) / 2 - ((minPx + maxPx) / 2) * fitScale,
    cy: (stage.top + stage.bottom) / 2 - ((minPy + maxPy) / 2) * fitScale,
    scale: fitScale,
    rotation: rot,
    tilt,
    distance: 860,
  };
}

/** Desenha etiqueta de massa gravada na face frontal (-z) de um bloco 3D. */
function pushBlockMassStamp(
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

/** Desenha pegadas estroboscópicas no piso horizontal y = baseY. */
function pushStrobeFootprints(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  positions: readonly Vec3[],
  sizeX: number,
  sizeZ: number,
  fill: string,
  stroke: string,
  alpha: number,
) {
  for (const pos of positions) {
    const corners: Vec3[] = [
      [pos[0] - sizeX * 0.44, pos[1] + 0.8, pos[2] - sizeZ * 0.44],
      [pos[0] + sizeX * 0.44, pos[1] + 0.8, pos[2] - sizeZ * 0.44],
      [pos[0] + sizeX * 0.44, pos[1] + 0.8, pos[2] + sizeZ * 0.44],
      [pos[0] - sizeX * 0.44, pos[1] + 0.8, pos[2] + sizeZ * 0.44],
    ];
    const screen = corners.map(p => project3D(p, camera));
    items.push({
      z: screen.reduce((s, p) => s + p.z, 0) / 4 - 2,
      draw: () => {
        ctx.save();
        ctx.globalAlpha = 0.36 * alpha;
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        screen.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      },
    });
  }
}

export function makeDynamicsPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: DynamicsChapterKey,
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
    const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.26) * 0.055);
    const tilt = frame.tilt;

    const metrics = dynamicsMetricsAt(key, phase, scenario, localElapsed, still);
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

    const registerBox = (pts: readonly Vec3[], camera: Camera3D, pad = 5) => {
      const s = pts.map(p => project3D(p, camera));
      const x0 = Math.min(...s.map(p => p.x)) - pad;
      const y0 = Math.min(...s.map(p => p.y)) - pad;
      const x1 = Math.max(...s.map(p => p.x)) + pad;
      const y1 = Math.max(...s.map(p => p.y)) + pad;
      canvasObstacles.push({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 });
    };

    let camera: Camera3D;
    let hotspotAnchor: Vec3 = [0, 12, 0];

    // ─────────────────────────────────────────────────────────────────────────
    // 1. FORÇA E SEUS TIPOS
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'forcaTipos') {
      const baseY = -56;
      camera = fitCamera(stage, [[-98, -68, -42], [98, -68, 42], [-98, 92, 42], [98, 92, -42]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -108, xMax: 108, zMin: -54, zMax: 54, y: baseY }, cor.grid);

      if (phase === 0) {
        // Bloco de 8 kg sobre mesa 3D: P (vertical ↓) e N (vertical ↑) + reação -N na mesa.
        paintGroundShadow(ctx, camera, [[-76, baseY, -34], [76, baseY, -34], [76, baseY, 34], [-76, baseY, 34]], tema);
        const tableTopY = -16;
        for (const [lx, lz] of [[-62, -24], [62, -24], [-62, 24], [62, 24]] as const) {
          pushOrientedBox(items, ctx, camera, [lx, baseY, lz], UX, UY, UZ, 9, tableTopY - baseY - 10, 9, {
            top: cor.tableSide, front: cor.tableSide, side: cor.metalDark,
          }, { zBias: 14 });
        }
        const topVerts = pushOrientedBox(items, ctx, camera, [0, tableTopY - 10, 0], UX, UY, UZ, 146, 10, 62, {
          top: cor.tableTop, front: cor.tableSide, side: cor.tableSide,
        }, { zBias: 6 });
        registerBox(topVerts, camera);

        const blockH = 28;
        const bVerts = pushOrientedBox(items, ctx, camera, [0, tableTopY + 0.5, 0], UX, UY, UZ, 38, blockH, 32, cor.blockA, { shininess: 0.44, zBias: -8 });
        registerBox(bVerts, camera);
        const cm: Vec3 = [0, tableTopY + blockH * 0.52, 0];
        pushBlockMassStamp(labels, ctx, camera, cm, 32, '8 kg', cor.blockA.side);

        const tipP: Vec3 = [0, cm[1] - 54, 0];
        const tipN: Vec3 = [0, cm[1] + 54, 0];
        pushVectorArrow3D(items, ctx, camera, cm, tipP, cor.weight, { width: 3.6, zBias: -88 });
        pushVectorArrow3D(items, ctx, camera, cm, tipN, cor.normal, { width: 3.6, zBias: -88 });
        addLabel('P = 80 N (Terra → bloco)', [14, tipP[1] - 12, 0], cor.weight, camera);
        addLabel('N = 80 N (mesa → bloco)', [10, tipN[1] + 13, 0], cor.normal, camera);
        hotspotAnchor = tipN;
      } else if (phase === 1) {
        // Bloco de 8 kg suspenso por fio 3D sob tração T.
        const beamY = 80;
        const pillarX = -76;
        pushOrientedBox(items, ctx, camera, [pillarX, baseY, 0], UX, UY, UZ, 11, beamY - baseY + 6, 12, {
          top: cor.metal, front: cor.metalDark, side: cor.metalDark,
        }, { zBias: 8 });
        pushOrientedBox(items, ctx, camera, [-14, beamY, 0], UX, UY, UZ, 138, 9, 14, {
          top: cor.metal, front: cor.metalDark, side: cor.metalDark,
        }, { zBias: 6 });
        const sway = still ? 0.08 : Math.sin(localElapsed * 1.8) * 0.12;
        const anchorTop: Vec3 = [12, beamY, 0];
        const ropeLen = 68;
        const hookPos: Vec3 = [12 + Math.sin(sway) * ropeLen, beamY - Math.cos(sway) * ropeLen, 0];
        pushRope3D(items, ctx, camera, anchorTop, hookPos, cor.brass, { width: 3.0, zBias: -12 });
        registerBox([[anchorTop[0] - 8, anchorTop[1], 0], [hookPos[0] + 8, hookPos[1], 0]], camera, 6);

        const blockH = 28;
        const bCenter: Vec3 = [hookPos[0], hookPos[1] - blockH * 0.5, 0];
        const bVerts = pushOrientedBox(items, ctx, camera, [hookPos[0], hookPos[1] - blockH, 0], UX, UY, UZ, 36, blockH, 30, cor.blockA, { shininess: 0.44, zBias: -10 });
        registerBox(bVerts, camera);
        pushBlockMassStamp(labels, ctx, camera, bCenter, 30, '8 kg', cor.blockA.side);
        paintGroundShadow(ctx, camera, [
          [hookPos[0] - 16, baseY, -14], [hookPos[0] + 16, baseY, -14],
          [hookPos[0] + 16, baseY, 14], [hookPos[0] - 16, baseY, 14],
        ], tema);

        const dirRope: Vec3 = [-Math.sin(sway), Math.cos(sway), 0];
        const tipT = vAdd(hookPos, vScale(dirRope, 48));
        const tipP: Vec3 = [bCenter[0], bCenter[1] - 48, 0];
        pushVectorArrow3D(items, ctx, camera, hookPos, tipT, cor.drive, { width: 3.5, zBias: -90 });
        pushVectorArrow3D(items, ctx, camera, bCenter, tipP, cor.weight, { width: 3.5, zBias: -90 });
        addLabel('T = 80 N (puxa ao longo do fio)', [tipT[0] + 24, tipT[1] + 6, 0], cor.drive, camera);
        addLabel('P = 80 N', [tipP[0] + 24, tipP[1] - 6, 0], cor.weight, camera);
        hotspotAnchor = [hookPos[0], hookPos[1] - blockH, 0];
      } else if (phase === 2 || phase === 3) {
        // Mola helicoidal 3D real esticando (Etapa 03: x 0 → 20 cm; Etapa 04: Terra 20 cm ↔ Planeta g=4 8 cm).
        const beamY = 82;
        pushOrientedBox(items, ctx, camera, [-78, baseY, 0], UX, UY, UZ, 11, beamY - baseY + 6, 12, {
          top: cor.metal, front: cor.metalDark, side: cor.metalDark,
        }, { zBias: 10 });
        pushOrientedBox(items, ctx, camera, [-14, beamY, 0], UX, UY, UZ, 138, 9, 14, {
          top: cor.metal, front: cor.metalDark, side: cor.metalDark,
        }, { zBias: 8 });

        const extCm = metrics.springExtensionCm ?? 20;
        const naturalLen = 34;
        const springEndY = beamY - naturalLen - extCm * 2.1;
        const anchorTop: Vec3 = [8, beamY, 0];
        const hookPos: Vec3 = [8, springEndY, 0];

        pushHelicalSpring3D(items, ctx, camera, anchorTop, hookPos, cor.spring, {
          coils: 8, radius: 10, wireWidth: 2.6, zBias: -14,
        });
        registerBox([[-4, beamY, -10], [20, springEndY, 10]], camera, 8);

        // Régua de latão ao lado marcando posição natural (x = 0) e deformação atual x.
        const rX = 48;
        const yZero = beamY - naturalLen;
        const p0 = project3D([rX, yZero, 0], camera);
        const p1 = project3D([rX, springEndY, 0], camera);
        items.push({
          z: (p0.z + p1.z) / 2 - 20,
          draw: () => {
            ctx.save();
            ctx.strokeStyle = cor.brass;
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 3]);
            ctx.beginPath(); ctx.moveTo(p0.x - 24, p0.y); ctx.lineTo(p0.x + 8, p0.y); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(p1.x - 24, p1.y); ctx.lineTo(p1.x + 8, p1.y); ctx.stroke();
            ctx.setLineDash([]);
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
            ctx.restore();
          },
        });
        addLabel(`x = ${Math.round(extCm)} cm`, [rX + 26, (yZero + springEndY) / 2, 0], cor.brass, camera);

        const blockH = 26;
        const cm: Vec3 = [8, springEndY - blockH * 0.5, 0];
        const bVerts = pushOrientedBox(items, ctx, camera, [8, springEndY - blockH, 0], UX, UY, UZ, 34, blockH, 28, cor.blockA, { shininess: 0.44, zBias: -10 });
        registerBox(bVerts, camera);
        pushBlockMassStamp(labels, ctx, camera, cm, 28, '8 kg', cor.blockA.side);
        paintGroundShadow(ctx, camera, [[-8, baseY, -12], [24, baseY, -12], [24, baseY, 12], [-8, baseY, 12]], tema);

        const fScale = 0.56;
        const tipP: Vec3 = [8, cm[1] - metrics.primaryForceN * fScale, 0];
        const tipFel: Vec3 = [8, hookPos[1] + metrics.responseForceN * fScale, 0];
        pushVectorArrow3D(items, ctx, camera, cm, tipP, cor.weight, { width: 3.5, zBias: -92 });
        if (metrics.responseForceN > 4) {
          pushVectorArrow3D(items, ctx, camera, hookPos, tipFel, cor.drive, { width: 3.5, zBias: -92 });
          addLabel(`Fel = ${Math.round(metrics.responseForceN)} N`, [-30, tipFel[1], 0], cor.drive, camera);
        }
        addLabel(`P = ${Math.round(metrics.primaryForceN)} N`, [-30, tipP[1], 0], cor.weight, camera);
        hotspotAnchor = [8, springEndY - blockH, 0];
      } else {
        // Etapa 05: dois sistemas lado a lado — Terra (80 N, x=20 cm) vs Planeta g=4 (32 N, x=8 cm)!
        const beamY = 82;
        pushOrientedBox(items, ctx, camera, [0, beamY, 0], UX, UY, UZ, 178, 9, 14, {
          top: cor.metal, front: cor.metalDark, side: cor.metalDark,
        }, { zBias: 8 });
        const isAlt = scenario === 'alternate';
        const setups = [
          { x: -46, g: 10, extCm: 20, weight: 80, active: !isAlt, tag: 'Terra (g=10)', palette: cor.blockA },
          { x: 46, g: 4, extCm: 8, weight: 32, active: isAlt, tag: 'Planeta (g=4)', palette: cor.blockB },
        ];
        for (const s of setups) {
          const alpha = s.active ? 1 : 0.42;
          const endY = beamY - 34 - s.extCm * 2.1;
          const hook: Vec3 = [s.x, endY, 0];
          pushHelicalSpring3D(items, ctx, camera, [s.x, beamY, 0], hook, cor.spring, {
            coils: 7, radius: 9, wireWidth: 2.4, alpha, zBias: -14,
          });
          registerBox([[s.x - 14, beamY + 12, -10], [s.x + 14, endY, 10]], camera, 8);
          const blockH = 25;
          const cm: Vec3 = [s.x, endY - blockH * 0.5, 0];
          const verts = pushOrientedBox(items, ctx, camera, [s.x, endY - blockH, 0], UX, UY, UZ, 32, blockH, 26, s.palette, { alpha, shininess: 0.42, zBias: -10 });
          registerBox(verts, camera, 6);
          pushBlockMassStamp(labels, ctx, camera, cm, 26, '8 kg', s.palette.side, alpha);
          const tipP: Vec3 = [s.x, cm[1] - s.weight * 0.52, 0];
          const tipEl: Vec3 = [s.x, hook[1] + s.weight * 0.52, 0];
          pushVectorArrow3D(items, ctx, camera, cm, tipP, cor.weight, { width: 3.2, alpha, zBias: -90 });
          pushVectorArrow3D(items, ctx, camera, hook, tipEl, cor.drive, { width: 3.2, alpha, zBias: -90 });
          addLabel(s.tag, [s.x, beamY + 18, 0], s.active ? cor.resultant : cor.metal, camera, alpha);
          addLabel(`P=${s.weight} N · ${s.extCm} cm`, [s.x, tipP[1] - 12, 0], cor.weight, camera, alpha);
          if (s.active) hotspotAnchor = [s.x, tipP[1] - 10, 0];
        }
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. RESULTANTE DE UM SISTEMA DE FORÇAS
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'resultante') {
      const baseY = -44;
      camera = fitCamera(stage, [[-110, -52, -62], [110, -52, 62], [-110, 62, 62], [110, 62, -62]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -112, xMax: 112, zMin: -66, zMax: 66, y: baseY }, cor.grid);

      const deckVerts = pushOrientedBox(items, ctx, camera, [0, baseY - 8, 0], UX, UY, UZ, 210, 8, 118, {
        top: cor.tableTop, front: cor.tableSide, side: cor.tableSide,
      }, { zBias: 14 });
      registerBox(deckVerts, camera, 2);

      if (phase === 0 || phase === 4) {
        const isMRU = phase === 4 && scenario === 'alternate';
        const isStatic = phase === 4 && scenario === 'primary';
        const { u, alpha } = isStatic ? { u: 0, alpha: 1 } : resetCycle(localElapsed, still, phase === 0 ? 2.6 : 2.8, 0.45, 0.45, 0.7);
        const bx = metrics.displacement;
        if (!isStatic) {
          const marks: Vec3[] = [];
          for (const mk of [0.22, 0.44, 0.66]) {
            if (u >= mk + 0.04) {
              const mx = isMRU ? -64 + mk * 128 : -56 + mk * mk * 116;
              marks.push([mx, baseY, 0]);
            }
          }
          pushStrobeFootprints(items, ctx, camera, marks, 34, 28, cor.blockA.top, pal.texto, alpha);
        }

        const blockH = 24;
        const cm: Vec3 = [bx, baseY + blockH * 0.52, 0];
        paintGroundShadow(ctx, camera, [[bx - 20, baseY + 0.5, -16], [bx + 20, baseY + 0.5, -16], [bx + 20, baseY + 0.5, 16], [bx - 20, baseY + 0.5, 16]], tema);
        const bVerts = pushOrientedBox(items, ctx, camera, [bx, baseY + 0.6, 0], UX, UY, UZ, 36, blockH, 28, cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
        registerBox(bVerts, camera);
        pushBlockMassStamp(labels, ctx, camera, cm, 28, '5 kg', cor.blockA.side, alpha);

        const fRight = phase === 0 ? 50 : 30;
        const fLeft = phase === 0 ? 20 : 30;
        const fScale = 1.25;
        const tipR: Vec3 = [cm[0] + fRight * fScale, cm[1], 0];
        const tipL: Vec3 = [cm[0] - fLeft * fScale, cm[1], 0];
        pushVectorArrow3D(items, ctx, camera, cm, tipR, cor.drive, { width: 3.4, alpha, zBias: -88 });
        pushVectorArrow3D(items, ctx, camera, cm, tipL, cor.weight, { width: 3.4, alpha, zBias: -88 });
        addLabel(`F₁ = ${fRight} N`, [tipR[0] + 6, cm[1] + 15, 0], cor.drive, camera, alpha);
        addLabel(`F₂ = ${fLeft} N`, [tipL[0] - 6, cm[1] + 15, 0], cor.weight, camera, alpha);

        if (phase === 0) {
          const tipFR: Vec3 = [cm[0] + 30 * fScale, cm[1] + 24, 0];
          pushVectorArrow3D(items, ctx, camera, [cm[0], cm[1] + 24, 0], tipFR, cor.resultant, { width: 3.8, alpha, zBias: -92 });
          addLabel('FR = 30 N', [tipFR[0] + 4, tipFR[1] + 14, 0], cor.resultant, camera, alpha);
          hotspotAnchor = tipFR;
        } else {
          addLabel(isMRU ? 'FR = 0 · v constante (MRU)' : 'FR = 0 · repouso (v = 0)', [bx, cm[1] + 38, 0], cor.resultant, camera, alpha);
          hotspotAnchor = [bx, cm[1] + 26, 0];
        }
      } else {
        // Etapas 02, 03 e 04: Paralelogramo 3D aberto em (+x, +z) para separar visualmente F₁, F₂ e FR!
        const grow = phase === 1 ? returnWave(localElapsed, still, 4.6, 1) : 1;
        const f3Alpha = phase === 3 ? returnWave(localElapsed, still, 5.0, 1) : 0;
        const { u, alpha } = phase === 2 ? resetCycle(localElapsed, still, 2.7, 0.65, 0.45, 0.7) : { u: 0, alpha: 1 };
        const dist = phase === 2 ? u * u * 66 : 0;
        const diagDir: Vec3 = [Math.SQRT1_2, 0, Math.SQRT1_2];
        const bx = (phase === 2 ? -36 : -14) + diagDir[0] * dist;
        const bz = (phase === 2 ? -32 : -14) + diagDir[2] * dist;

        if (phase === 2) {
          const marks: Vec3[] = [];
          for (const mk of [0.25, 0.5, 0.75]) {
            if (u >= mk + 0.04) {
              const md = mk * mk * 66;
              marks.push([-36 + diagDir[0] * md, baseY, -32 + diagDir[2] * md]);
            }
          }
          pushStrobeFootprints(items, ctx, camera, marks, 30, 26, cor.blockA.top, pal.texto, alpha);
        }

        const blockH = 22;
        const cm: Vec3 = [bx, baseY + blockH * 0.52, bz];
        const bVerts = pushOrientedBox(items, ctx, camera, [bx, baseY + 0.6, bz], UX, UY, UZ, 32, blockH, 26, cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
        registerBox(bVerts, camera);
        pushBlockMassStamp(labels, ctx, camera, cm, 26, '5 kg', cor.blockA.side, alpha);

        const len = 54;
        const tipF1: Vec3 = [cm[0] + len, cm[1], cm[2]];
        const tipF2: Vec3 = [cm[0], cm[1], cm[2] + len];
        const tipFR: Vec3 = [cm[0] + len * grow, cm[1], cm[2] + len * grow];
        pushVectorArrow3D(items, ctx, camera, cm, tipF1, cor.drive, { width: 3.3, alpha, zBias: -86 });
        pushVectorArrow3D(items, ctx, camera, cm, tipF2, cor.normal, { width: 3.3, alpha, zBias: -86 });
        addLabel('F₁ = 10 N', [tipF1[0] + 14, tipF1[1] - 10, tipF1[2]], cor.drive, camera, alpha);
        addLabel('F₂ = 10 N', [tipF2[0] - 16, tipF2[1] + 10, tipF2[2]], cor.normal, camera, alpha);

        const frVis = phase === 3 ? Math.max(0, 1 - f3Alpha * 0.72) : grow;
        if (frVis > 0.06) {
          const p1 = project3D(tipF1, camera);
          const p2 = project3D(tipF2, camera);
          const pr = project3D([cm[0] + len, cm[1], cm[2] + len], camera);
          items.push({
            z: Math.min(p1.z, p2.z, pr.z) - 80,
            draw: () => {
              ctx.save();
              ctx.globalAlpha = alpha * frVis * 0.7;
              ctx.strokeStyle = cor.guide;
              ctx.setLineDash([4, 4]);
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y); ctx.lineTo(pr.x, pr.y);
              ctx.moveTo(p2.x, p2.y); ctx.lineTo(pr.x, pr.y);
              ctx.stroke();
              ctx.restore();
            },
          });
          pushVectorArrow3D(items, ctx, camera, cm, tipFR, cor.resultant, { width: 3.8, alpha: alpha * frVis, zBias: -92 });
          if (phase !== 3) addLabel('FR = 14,1 N', [tipFR[0] + 16, tipFR[1] + 14, tipFR[2]], cor.resultant, camera, alpha * frVis);
        }

        if (phase === 3 && f3Alpha > 0.06) {
          const tipF3: Vec3 = [cm[0] - len * f3Alpha, cm[1], cm[2] - len * f3Alpha];
          pushVectorArrow3D(items, ctx, camera, cm, tipF3, cor.weight, { width: 3.8, alpha: f3Alpha, zBias: -92 });
          addLabel('F₃ = 14,1 N (equilibrante)', [tipF3[0] - 8, tipF3[1] - 14, tipF3[2]], cor.weight, camera, f3Alpha);
          if (f3Alpha > 0.65) addLabel('ΣF = 0 (equilíbrio)', [cm[0] + 22, cm[1] + 34, cm[2]], cor.resultant, camera, f3Alpha);
          hotspotAnchor = tipF3;
        } else {
          hotspotAnchor = tipFR;
        }
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. AS LEIS DE NEWTON (1ª Inércia, 2ª F=ma, 3ª Dois blocos, Elevador 3D!)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'leisNewton') {
      if (phase <= 2) {
        const baseY = -44;
        camera = fitCamera(stage, [[-114, -52, -46], [114, -52, 46], [-114, 62, 46], [114, 62, -46]], rot, tilt, zoom);
        paintFloorGrid(ctx, camera, { xMin: -116, xMax: 116, zMin: -54, zMax: 54, y: baseY }, cor.grid);

        const trackVerts = pushOrientedBox(items, ctx, camera, [0, baseY - 8, 0], UX, UY, UZ, 214, 8, 68, {
          top: phase === 0 ? cor.ice : cor.tableTop,
          front: phase === 0 ? cor.iceEdge : cor.tableSide,
          side: cor.tableSide,
        }, { alpha: phase === 0 ? 0.88 : 1, shininess: phase === 0 ? 0.65 : 0.3, zBias: 12 });
        registerBox(trackVerts, camera, 2);

        if (phase === 0 || phase === 1) {
          const { u, alpha } = resetCycle(localElapsed, still, phase === 0 ? 2.7 : 2.5, 0.45, 0.45, phase === 0 ? 0.62 : 0.72);
          const bx = metrics.displacement;
          const marks: Vec3[] = [];
          for (const mk of [0.22, 0.44, 0.66]) {
            if (u >= mk + 0.04) {
              const mx = phase === 0 ? -66 + mk * 132 : -66 + mk * mk * 132;
              marks.push([mx, baseY, 0]);
            }
          }
          pushStrobeFootprints(items, ctx, camera, marks, 34, 28, cor.blockA.top, pal.texto, alpha);

          const blockH = 24;
          const cm: Vec3 = [bx, baseY + blockH * 0.52, 0];
          const bVerts = pushOrientedBox(items, ctx, camera, [bx, baseY + 0.6, 0], UX, UY, UZ, 36, blockH, 28, cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
          registerBox(bVerts, camera);
          pushBlockMassStamp(labels, ctx, camera, cm, 28, '10 kg', cor.blockA.side, alpha);

          pushVectorArrow3D(items, ctx, camera, cm, [cm[0], cm[1] + 40, 0], cor.normal, { width: 3.0, alpha, zBias: -86 });
          pushVectorArrow3D(items, ctx, camera, cm, [cm[0], cm[1] - 40, 0], cor.weight, { width: 3.0, alpha, zBias: -86 });
          if (phase === 0) {
            pushVectorArrow3D(items, ctx, camera, [cm[0], cm[1] + 22, 0], [cm[0] + 42, cm[1] + 22, 0], cor.drive, { width: 2.8, dashed: true, alpha, zBias: -90 });
            addLabel('v = constante (FR = 0)', [cm[0] + 18, cm[1] + 44, 0], cor.drive, camera, alpha);
            hotspotAnchor = [cm[0] + 22, cm[1] + 22, 0];
          } else {
            const tipF: Vec3 = [cm[0] + 56, cm[1], 0];
            pushVectorArrow3D(items, ctx, camera, cm, tipF, cor.resultant, { width: 3.8, alpha, zBias: -92 });
            addLabel('F = 40 N → a = 4,0 m/s²', [tipF[0] - 4, cm[1] + 26, 0], cor.resultant, camera, alpha);
            hotspotAnchor = tipF;
          }
        } else {
          const { u, alpha } = resetCycle(localElapsed, still, 2.5, 0.65, 0.45, 0.76);
          const xA = metrics.displacement;
          const xB = metrics.secondaryDisplacement ?? 36;
          const hA = 22, wA = 28;
          const hB = 28, wB = 38;
          const cmA: Vec3 = [xA, baseY + hA * 0.52, 0];
          const cmB: Vec3 = [xB, baseY + hB * 0.52, 0];

          const vA = pushOrientedBox(items, ctx, camera, [xA, baseY + 0.6, 0], UX, UY, UZ, wA, hA, 24, cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
          const vB = pushOrientedBox(items, ctx, camera, [xB, baseY + 0.6, 0], UX, UY, UZ, wB, hB, 30, cor.blockB, { alpha, shininess: 0.44, zBias: -10 });
          registerBox([...vA, ...vB], camera);
          pushBlockMassStamp(labels, ctx, camera, cmA, 24, '5 kg', cor.blockA.side, alpha);
          pushBlockMassStamp(labels, ctx, camera, cmB, 30, '10 kg', cor.blockB.side, alpha);

          const spRight = Math.min(xB - wB * 0.5, xA + wA * 0.5 + 44);
          pushHelicalSpring3D(items, ctx, camera, [xA + wA * 0.5, baseY + 12, 0], [spRight, baseY + 12, 0], cor.spring, {
            coils: 6, radius: 7, wireWidth: 2.2, alpha, zBias: -14,
          });

          const fLen = u < 0.1 ? 30 : 48;
          const tipFA: Vec3 = [cmA[0] - fLen, cmA[1], 0];
          const tipFB: Vec3 = [cmB[0] + fLen, cmB[1], 0];
          pushVectorArrow3D(items, ctx, camera, cmA, tipFA, cor.resultant, { width: 3.6, alpha, zBias: -92 });
          pushVectorArrow3D(items, ctx, camera, cmB, tipFB, cor.resultant, { width: 3.6, alpha, zBias: -92 });
          addLabel('F = 40 N (a = 8 m/s²)', [cmA[0] - 8, cmA[1] + 28, 0], cor.resultant, camera, alpha);
          addLabel('F = 40 N (a = 4 m/s²)', [cmB[0] + 10, cmB[1] + 32, 0], cor.normal, camera, alpha);
          hotspotAnchor = [0, baseY + 26, 0];
        }
      } else {
        // Etapas 04 e 05: ELEVADOR 3D METÁLICO COM BALANÇA DE MOLA E PASSAGEIRO 70 kg!
        camera = fitCamera(stage, [[-82, -88, -44], [82, -88, 44], [-82, 108, 44], [82, 108, -44]], rot, tilt, zoom);
        const { alpha } = resetCycle(localElapsed, still, 3.0, 1.2, 0.35, 0.68);
        const goingDown = phase === 4 && scenario === 'alternate';
        const cabY = metrics.displacement;
        const cabW = 84, cabH = 92, cabD = 62;

        for (const gx of [-56, 56]) {
          pushOrientedBox(items, ctx, camera, [gx, -84, 24], UX, UY, UZ, 5, 190, 6, {
            top: cor.metalDark, front: cor.metalDark, side: cor.metalDark,
          }, { alpha: 0.55, zBias: 22 });
        }
        pushRope3D(items, ctx, camera, [0, 114, 0], [0, cabY + cabH, 0], cor.brass, { width: 3.2, alpha, zBias: -6 });

        pushOrientedBox(items, ctx, camera, [0, cabY, 0], UX, UY, UZ, cabW, 7, cabD, {
          top: cor.tableTop, front: cor.tableSide, side: cor.tableSide,
        }, { alpha, zBias: 4 });
        pushOrientedBox(items, ctx, camera, [0, cabY + cabH - 6, 0], UX, UY, UZ, cabW, 6, cabD, {
          top: cor.metal, front: cor.metalDark, side: cor.metalDark,
        }, { alpha, zBias: 2 });
        pushShadedFace(items, ctx, camera, [
          [-cabW / 2, cabY + 7, cabD / 2],
          [cabW / 2, cabY + 7, cabD / 2],
          [cabW / 2, cabY + cabH - 6, cabD / 2],
          [-cabW / 2, cabY + cabH - 6, cabD / 2],
        ], cor.cabinGlass, { alpha: 0.45 * alpha, zBias: 16 });
        for (const [cx, cz] of [[-cabW / 2 + 2.5, -cabD / 2 + 2.5], [cabW / 2 - 2.5, -cabD / 2 + 2.5], [-cabW / 2 + 2.5, cabD / 2 - 2.5], [cabW / 2 - 2.5, cabD / 2 - 2.5]] as const) {
          pushOrientedBox(items, ctx, camera, [cx, cabY + 7, cz], UX, UY, UZ, 5, cabH - 13, 5, {
            top: cor.metal, front: cor.metal, side: cor.metalDark,
          }, { alpha, zBias: cz < 0 ? -16 : 12 });
        }
        // Registra toda a cabine 3D como obstáculo para a etiqueta nunca cobrir a cabine ou a seta a.
        registerBox([
          [-cabW / 2 - 8, cabY, -cabD / 2],
          [cabW / 2 + 8, cabY + cabH + 6, cabD / 2],
        ], camera, 8);

        const scaleH = goingDown ? 9.5 : 6.5;
        pushOrientedBox(items, ctx, camera, [0, cabY + 7, 0], UX, UY, UZ, 44, scaleH, 34, {
          top: cor.brass, front: cor.metalDark, side: cor.metalDark,
        }, { alpha, zBias: -2 });
        pushDisc3D(items, ctx, camera, [0, cabY + 7 + scaleH + 0.5, 0], UY, 15, cor.metal, { alpha, zBias: -4 });

        const riderBaseY = cabY + 7 + scaleH + 0.8;
        const riderH = 34;
        const cm: Vec3 = [0, riderBaseY + riderH * 0.5, 0];
        pushOrientedBox(items, ctx, camera, [0, riderBaseY, 0], UX, UY, UZ, 32, riderH, 26, goingDown ? cor.blockB : cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
        pushBlockMassStamp(labels, ctx, camera, cm, 26, '70 kg', goingDown ? cor.blockB.side : cor.blockA.side, alpha);

        const fScale = 0.068;
        const tipN: Vec3 = [0, cm[1] + metrics.responseForceN * fScale, 0];
        const tipP: Vec3 = [0, cm[1] - 700 * fScale, 0];
        pushVectorArrow3D(items, ctx, camera, cm, tipN, cor.normal, { width: 3.8, alpha, zBias: -94 });
        pushVectorArrow3D(items, ctx, camera, cm, tipP, cor.weight, { width: 3.5, alpha, zBias: -94 });
        const aX = 68;
        const aFrom: Vec3 = [aX, cabY + cabH * 0.5 + (goingDown ? 18 : -18), 0];
        const aTo: Vec3 = [aX, cabY + cabH * 0.5 + (goingDown ? -22 : 22), 0];
        pushVectorArrow3D(items, ctx, camera, aFrom, aTo, cor.resultant, { width: 3.4, alpha, zBias: -90 });

        addLabel(`N = ${Math.round(metrics.responseForceN)} N`, [-48, tipN[1], 0], cor.normal, camera, alpha);
        addLabel('P = 700 N', [-48, tipP[1], 0], cor.weight, camera, alpha);
        addLabel(goingDown ? 'a = −2 m/s² ↓' : 'a = +2 m/s² ↑', [aX + 6, aTo[1] + (goingDown ? -14 : 14), 0], cor.resultant, camera, alpha);
        hotspotAnchor = [0, cabY - 4, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. A FORÇA DE CONTATO (R → N + fat, Autoajuste 0→30 N, Ruptura 40→30 N)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      const baseY = -44;
      camera = fitCamera(stage, [[-112, -52, -48], [112, -52, 48], [-112, 74, 48], [112, 74, -48]], rot, tilt, zoom);
      paintFloorGrid(ctx, camera, { xMin: -116, xMax: 116, zMin: -54, zMax: 54, y: baseY }, cor.grid);

      const deckVerts = pushOrientedBox(items, ctx, camera, [0, baseY - 8, 0], UX, UY, UZ, 214, 8, 72, {
        top: cor.tableTop, front: cor.tableSide, side: cor.tableSide,
      }, { zBias: 14 });
      registerBox(deckVerts, camera, 2);

      pushShadedFace(items, ctx, camera, [
        [-98, baseY + 0.5, 24], [98, baseY + 0.5, 24],
        [98, baseY + 0.5, -24], [-98, baseY + 0.5, -24],
      ], cor.pad, { shininess: 0.08, strokeColor: cor.padGroove, zBias: 8 });
      for (let i = -4; i <= 4; i++) {
        const gx = i * 21;
        const a = project3D([gx, baseY + 0.8, -22], camera);
        const b = project3D([gx, baseY + 0.8, 22], camera);
        items.push({
          z: (a.z + b.z) / 2 + 6,
          draw: () => {
            ctx.save();
            ctx.strokeStyle = cor.padGroove;
            ctx.lineWidth = 1.2;
            ctx.globalAlpha = 0.7;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            ctx.restore();
          },
        });
      }

      const sliding = metrics.accelMs2 > 0.1;
      const { u, alpha } = (phase === 2 || phase === 3 || (phase === 4 && scenario === 'alternate'))
        ? resetCycle(localElapsed, still, phase === 2 ? 3.2 : 2.6, 0.7, 0.4, 0.75)
        : { u: 0, alpha: 1 };

      const jitter = !sliding && !still && metrics.primaryForceN > 15 ? Math.sin(localElapsed * 28) * 0.65 : 0;
      const bx = metrics.displacement + jitter;

      if (sliding) {
        const marks: Vec3[] = [];
        const startX = phase === 2 ? -48 : -56;
        const spanX = phase === 2 ? 108 : 116;
        const effU = phase === 2 ? Math.max(0, (u - 0.42) / 0.58) : u;
        for (const mk of [0.25, 0.5, 0.75]) {
          if (effU >= mk + 0.04) marks.push([startX + mk * mk * spanX, baseY + 0.6, 0]);
        }
        pushStrobeFootprints(items, ctx, camera, marks, 34, 26, cor.blockA.top, pal.texto, alpha);
      }

      const shPts: Vec3[] = [
        [bx - 21, baseY + 1.0, -15], [bx + 21, baseY + 1.0, -15],
        [bx + 21, baseY + 1.0, 15], [bx - 21, baseY + 1.0, 15],
      ];
      const shScreen = shPts.map(p => project3D(p, camera));
      items.push({
        z: shScreen.reduce((s, p) => s + p.z, 0) / 4 - 2,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = alpha * (sliding ? 0.68 : 0.35);
          ctx.fillStyle = sliding ? hexRgba(cor.heat, 0.65) : tema === 'noite' ? '#040812' : '#2a2118';
          ctx.beginPath();
          shScreen.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        },
      });

      const blockH = 26;
      const cm: Vec3 = [bx, baseY + 1.1 + blockH * 0.5, 0];
      const bVerts = pushOrientedBox(items, ctx, camera, [bx, baseY + 1.1, 0], UX, UY, UZ, 38, blockH, 28, cor.blockA, { alpha, shininess: 0.44, zBias: -10 });
      registerBox(bVerts, camera);
      pushBlockMassStamp(labels, ctx, camera, cm, 28, '10 kg', cor.blockA.side, alpha);

      const fScale = 1.15;
      const nLen = 58;
      const fLen = metrics.primaryForceN * fScale;
      const fatLen = metrics.responseForceN * fScale;

      if (phase === 0) {
        const contactPt: Vec3 = [bx, baseY + 1.4, 0];
        const tipN: Vec3 = [contactPt[0], contactPt[1] + nLen, 0];
        const tipFat: Vec3 = [contactPt[0] - fatLen, contactPt[1], 0];
        const tipR: Vec3 = [contactPt[0] - fatLen, contactPt[1] + nLen, 0];
        pushVectorArrow3D(items, ctx, camera, contactPt, tipN, cor.normal, { width: 3.4, zBias: -88 });
        pushVectorArrow3D(items, ctx, camera, contactPt, tipFat, cor.friction, { width: 3.4, zBias: -88 });
        pushVectorArrow3D(items, ctx, camera, contactPt, tipR, cor.resultant, { width: 3.8, zBias: -92 });
        const pN = project3D(tipN, camera);
        const pF = project3D(tipFat, camera);
        const pR = project3D(tipR, camera);
        items.push({
          z: Math.min(pN.z, pF.z, pR.z) - 82,
          draw: () => {
            ctx.save();
            ctx.strokeStyle = cor.guide;
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(pN.x, pN.y); ctx.lineTo(pR.x, pR.y);
            ctx.moveTo(pF.x, pF.y); ctx.lineTo(pR.x, pR.y);
            ctx.stroke();
            ctx.restore();
          },
        });
        addLabel('N = 100 N', [tipN[0] + 28, tipN[1] + 6, 0], cor.normal, camera);
        addLabel('R (contato)', [tipR[0] - 28, tipR[1] + 8, 0], cor.resultant, camera);
        addLabel('fat = 30 N', [tipFat[0] - 18, tipFat[1] - 16, 0], cor.friction, camera);
        hotspotAnchor = tipR;
      } else {
        const tipF: Vec3 = [cm[0] + fLen, cm[1], 0];
        const baseContact: Vec3 = [bx, baseY + 4, 0];
        const tipFat: Vec3 = [baseContact[0] - fatLen, baseContact[1], 0];
        if (fLen > 3) {
          pushVectorArrow3D(items, ctx, camera, cm, tipF, cor.drive, { width: 3.6, alpha, zBias: -90 });
          addLabel(`F = ${Math.round(metrics.primaryForceN)} N`, [tipF[0] + 10, cm[1] + 16, 0], cor.drive, camera, alpha);
        }
        if (fatLen > 3) {
          pushVectorArrow3D(items, ctx, camera, baseContact, tipFat, cor.friction, { width: 3.6, alpha, zBias: -90 });
          const fatKind = sliding ? 'cin.' : 'est.';
          addLabel(`fat (${fatKind}) = ${Math.round(metrics.responseForceN)} N`, [tipFat[0] - 32, baseContact[1] + 16, 0], cor.friction, camera, alpha);
        }
        addLabel(
          sliding ? 'Rompeu 40 N · desliza (a = 2 m/s²)' : 'Abaixo do limite (40 N) · parado',
          [bx, cm[1] + 40, 0],
          sliding ? cor.resultant : cor.normal,
          camera,
          alpha,
        );
        hotspotAnchor = sliding ? tipF : tipFat;
      }
    }

    // Ordenação z-buffer e pintura das legendas nítidas por cima.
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
