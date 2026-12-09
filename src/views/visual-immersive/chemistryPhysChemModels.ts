import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryPhysChemKey } from './chemistryPhysChemChapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  shadeHex, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Físico-Química pura e renderizador 3D volumétrico do Bloco Q4:
 * - Dispersões e Efeito Tyndall (`dispersoes`)
 * - Efeitos Coligativos, Osmose e van't Hoff (`coligativos`)
 * - Termoquímica I: Exo/Endo e Lei de Hess (`termoquimicaI`)
 * - Termoquímica II: Energia de Ligação, Entropia e Gibbs (`termoquimicaII`)
 * - Cinética Química: Colisões, Temperatura e Catalisador (`cinetica`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; benchSide: string;
  water: string; waterTop: string; glass: string; laser: string; colloid: string; sand: string;
  soluteA: string; soluteB: string; exo: string; endo: string; green: string; accent: string;
  guide: string; grid: string;
}> = {
  noite: {
    metal: '#8ea3be', metalDark: '#485b74', bench: '#2c3d57', benchSide: '#1c293d',
    water: '#3b8fe0', waterTop: '#7cc4ff', glass: '#c9d9f0', laser: '#ff5252', colloid: '#f7c962', sand: '#c9884a',
    soluteA: '#f0b84f', soluteB: '#7ee0ae', exo: '#ff784f', endo: '#6bc4ff', green: '#7ee0ae', accent: '#f7c962',
    guide: '#c9d7f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#404e60', bench: '#8a9aad', benchSide: '#68798c',
    water: '#4d97d9', waterTop: '#246fb5', glass: '#3f5368', laser: '#d42020', colloid: '#c97d06', sand: '#9c5f28',
    soluteA: '#c27912', soluteB: '#1d7d52', exo: '#c93e18', endo: '#1b6fc2', green: '#1e7a52', accent: '#b86c08',
    guide: '#3a3026', grid: '#2a55a51c',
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

/** Energia livre de Gibbs em kJ/mol: ΔG = ΔH − T·ΔS (ΔH em kJ/mol, ΔS em kJ/(mol·K)). */
export const gibbsDeltaG = (dHkJ: number, dSkJPerK: number, tempK: number) => dHkJ - tempK * dSkJPerK;

/** Concentração efetiva de partículas (mol/L): M_ef = i · M. */
export const effectiveParticleConc = (molarity: number, vantHoffI: number) => molarity * vantHoffI;

export function chemistryPhysChemMetricsAt(
  key: ChemistryPhysChemKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still, 2.9, 0.85, 0.4, 0.72);
  if (key === 'dispersoes') {
    const tyndall = phase === 2 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: tyndall ? 1 : 0, tertiaryValue: phase === 3 ? 2000 : tyndall ? 150 : 0.4 };
  }
  if (key === 'coligativos') {
    const isCaCl2 = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: effectiveParticleConc(0.2, isCaCl2 ? 3 : 1), tertiaryValue: isCaCl2 ? 3 : 1 };
  }
  if (key === 'termoquimicaI') {
    if (phase === 3) return { primaryCoord: u, secondaryValue: -60, tertiaryValue: -20 };
    const isEndo = phase === 1 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isEndo ? 45 : -45, tertiaryValue: isEndo ? 1 : -1 };
  }
  if (key === 'termoquimicaII') {
    const temp = phase === 3 || (phase === 4 && scenario === 'alternate') ? 500 : 300;
    return { primaryCoord: u, secondaryValue: gibbsDeltaG(40, 0.1, temp), tertiaryValue: temp };
  }
  // cinetica
  const cat = phase === 3 || (phase === 4 && scenario === 'alternate');
  return { primaryCoord: u, secondaryValue: cat ? 35 : 80, tertiaryValue: -40 };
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

export function makeChemistryPhysChemPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: ChemistryPhysChemKey,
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
    const camera: Camera3D = fitCamera(stage, [[-104, -68, -42], [104, -68, 42], [-104, 80, 42], [104, 80, -42]], rot, tilt, zoom);
    let hotspotAnchor: Vec3 = [0, 12, 0];

    const pushBench = (halfW = 96, halfD = 34) => {
      paintFloorGrid(ctx, camera, { xMin: -halfW - 14, xMax: halfW + 14, zMin: -halfD - 14, zMax: halfD + 14, y: baseY - 8 }, cor.grid);
      paintGroundShadow(ctx, camera, [[-halfW, baseY - 7, -halfD], [halfW, baseY - 7, -halfD], [halfW, baseY - 7, halfD], [-halfW, baseY - 7, halfD]], tema);
      pushOrientedBox(items, ctx, camera, [0, baseY - 7, 0], UX, UY, UZ, halfW * 2, 7, halfD * 2,
        { top: cor.bench, front: cor.benchSide, side: shadeHex(cor.benchSide, -0.18) }, { zBias: 24 });
    };

    const pushFluidBox = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, col = cor.water, topCol = cor.waterTop, op = 0.28) => {
      const c = boxCorners(x0, x1, y0, y1, z0, z1);
      const faces = [
        { idx: [4, 5, 6, 7], fill: topCol, a: op + 0.28, b: 6 },
        { idx: [0, 1, 5, 4], fill: col, a: op, b: 0 },
        { idx: [3, 2, 6, 7], fill: col, a: op, b: 0 },
        { idx: [0, 3, 7, 4], fill: shadeHex(col, -0.1), a: op, b: 0 },
        { idx: [1, 2, 6, 5], fill: shadeHex(col, -0.1), a: op, b: 0 },
      ];
      for (const f of faces) {
        const pts = f.idx.map(i => project3D(c[i], camera));
        const z = pts.reduce((s, p) => s + p.z, 0) / pts.length + f.b;
        items.push({
          z,
          draw: () => {
            ctx.save();
            ctx.fillStyle = hexRgba(f.fill, f.a);
            ctx.strokeStyle = hexRgba(topCol, 0.45);
            ctx.lineWidth = 1;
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

    const pushBeakerGlass = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
      const c = boxCorners(x0, x1, y0, y1, z0, z1);
      const opt = { width: 1.6, zBias: -30 };
      pushPolyline3D(items, ctx, camera, [c[0], c[1], c[2], c[3], c[0]], cor.glass, opt);
      pushPolyline3D(items, ctx, camera, [c[4], c[5], c[6], c[7], c[4]], cor.glass, opt);
      for (let i = 0; i < 4; i++) pushPolyline3D(items, ctx, camera, [c[i], c[i + 4]], cor.glass, opt);
    };

    // ─────────────────────────────────────────────────────────────────────────
    // 1. DISPERSÕES E EFEITO TYNDALL (`dispersoes`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'dispersoes') {
      pushBench(100, 34);
      const t = still ? 0.7 : localElapsed;

      if (phase === 0) {
        // Três frascos lado a lado mostrando a escala de tamanho!
        const xs = [-62, 0, 62];
        const names = ['Solução (< 1 nm)', 'Coloide (1–1000)', 'Susp. (> 1000)'];
        xs.forEach((x, idx) => {
          pushFluidBox(x - 20, x + 20, baseY, baseY + 56, -16, 16, idx === 1 ? cor.colloid : idx === 2 ? cor.sand : cor.water, cor.waterTop, idx === 0 ? 0.22 : 0.3);
          pushBeakerGlass(x - 20, x + 20, baseY, baseY + 66, -16, 16);
          const count = idx === 0 ? 10 : idx === 1 ? 8 : 7;
          for (let i = 0; i < count; i++) {
            const px = x - 12 + (i % 3) * 12 + Math.sin(t * 2 + i) * 2;
            const py = idx === 2 ? baseY + 8 + (i % 2) * 8 : baseY + 12 + Math.floor(i / 3) * 14 + Math.cos(t * 2 + i) * 3;
            const rad = idx === 0 ? 2.2 : idx === 1 ? 4.4 : 6.4;
            pushSphere3D(items, ctx, camera, [px, py, ((i % 2) - 0.5) * 10], rad, idx === 0 ? cor.waterTop : idx === 1 ? cor.colloid : cor.sand, { zBias: -14 });
          }
          addLabel(names[idx], [x, baseY + 78, 0], idx === 1 ? cor.colloid : idx === 2 ? cor.sand : cor.waterTop, camera);
        });
        registerBox([[-82, baseY, -18], [82, baseY + 68, 18]], camera);
        hotspotAnchor = [0, baseY + 40, 0];
      } else {
        // Frasco grande central + caneta laser disparando feixe vermelho à esquerda!
        const isColloid = phase === 2 || (phase === 4 && scenario === 'alternate');
        const isSusp = phase === 3;
        const { u } = resetCycle(localElapsed, still, 3.2, 1.0, 0.4, 0.78);

        pushFluidBox(-34, 42, baseY, baseY + 72, -24, 24, isColloid ? cor.colloid : isSusp ? cor.sand : cor.water, cor.waterTop, isColloid ? 0.24 : 0.22);
        pushBeakerGlass(-34, 42, baseY, baseY + 84, -24, 24);

        if (!isSusp) {
          // Ponteiro laser 3D à esquerda + feixe atravessando o frasco!
          pushOrientedBox(items, ctx, camera, [-82, baseY + 32, 0], UX, UY, UZ, 26, 9, 9,
            { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -10 });
          pushPolyline3D(items, ctx, camera, [[-68, baseY + 36, 0], [-34, baseY + 36, 0]], cor.laser, { width: 3.4, zBias: -36 });
          pushPolyline3D(items, ctx, camera, [[42, baseY + 36, 0], [88, baseY + 36, 0]], cor.laser, { width: 3.4, zBias: -36 });
          if (isColloid) {
            // EFEITO TYNDALL: feixe intenso iluminado dentro do coloide + micelas brilhando no trajeto!
            pushPolyline3D(items, ctx, camera, [[-34, baseY + 36, 0], [42, baseY + 36, 0]], cor.laser, { width: 8.5, alpha: 0.42, zBias: -34 });
            pushPolyline3D(items, ctx, camera, [[-34, baseY + 36, 0], [42, baseY + 36, 0]], '#ffdede', { width: 2.8, zBias: -36 });
            for (let i = 0; i < 10; i++) {
              const px = -26 + ((i * 8 + t * 8) % 62);
              const py = baseY + 36 + Math.sin(t * 2.5 + i) * 4;
              pushSphere3D(items, ctx, camera, [px, py, ((i % 3) - 1) * 5], 4.2, cor.laser, { glowColor: cor.colloid, zBias: -38 });
            }
            addLabel('Efeito Tyndall: feixe visível!', [6, baseY + 96, 0], cor.laser, camera);
          } else {
            // Solução verdadeira: feixe invisível dentro do líquido!
            for (let i = 0; i < 12; i++) {
              const px = -26 + (i % 4) * 18 + Math.sin(t * 2 + i) * 3;
              const py = baseY + 14 + Math.floor(i / 4) * 20 + Math.cos(t * 2 + i) * 3;
              pushSphere3D(items, ctx, camera, [px, py, ((i % 2) - 0.5) * 12], 2.2, cor.waterTop, { zBias: -14 });
            }
            addLabel('Solução (< 1 nm): sem rastro', [6, baseY + 96, 0], cor.waterTop, camera);
          }
        } else {
          // Suspensão: grãos > 1.000 nm caindo e formando camada de sedimento no fundo!
          const fall = smoothStep(u);
          for (let i = 0; i < 14; i++) {
            const x = -24 + (i % 5) * 14 + Math.sin(i * 3) * 3;
            const yStart = baseY + 26 + Math.floor(i / 5) * 20;
            const yEnd = baseY + 6 + (i % 3) * 5;
            const py = yStart + (yEnd - yStart) * fall;
            pushSphere3D(items, ctx, camera, [x, py, ((i % 3) - 1) * 12], 6.4, cor.sand, { zBias: -16 });
          }
          addLabel('Grãos > 1.000 nm sedimentam', [4, baseY + 96, 0], cor.sand, camera);
        }
        registerBox([[-86, baseY, -24], [86, baseY + 86, 24]], camera);
        hotspotAnchor = [4, baseY + 40, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. EFEITOS COLIGATIVOS (`coligativos`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'coligativos') {
      pushBench(98, 34);
      const t = still ? 0.7 : localElapsed;

      if (phase === 2) {
        // Osmose 3D: tanque dividido por membrana semipermeável, nível sobe no lado concentrado!
        const { u } = resetCycle(localElapsed, still, 3.2, 1.0, 0.4, 0.78);
        const rise = smoothStep(u) * 24;
        pushFluidBox(-64, 0, baseY, baseY + 54 - rise * 0.4, -22, 22, cor.water, cor.waterTop, 0.25);
        pushFluidBox(0, 64, baseY, baseY + 54 + rise, -22, 22, cor.soluteA, cor.waterTop, 0.3);
        pushBeakerGlass(-64, 64, baseY, baseY + 88, -22, 22);
        // Membrana semipermeável tracejada no meio (x = 0).
        pushShadedFace(items, ctx, camera, [[0, baseY, -22], [0, baseY + 84, -22], [0, baseY + 84, 22], [0, baseY, 22]],
          cor.green, { alpha: 0.25, strokeColor: cor.green, zBias: -20 });
        // Soluto grande retido à direita.
        for (let i = 0; i < 8; i++) {
          pushSphere3D(items, ctx, camera, [18 + (i % 3) * 16, baseY + 14 + Math.floor(i / 3) * 18, ((i % 2) - 0.5) * 12], 6.5, cor.soluteA, { zBias: -14 });
        }
        // Moléculas de água cruzando a membrana para a direita!
        for (let i = 0; i < 4; i++) {
          const f = ((t * 0.55 + i * 0.25) % 1);
          pushSphere3D(items, ctx, camera, [-36 + f * 72, baseY + 22 + i * 10, 0], 4.2, cor.waterTop, { glowColor: cor.waterTop, zBias: -24 });
        }
        pushVectorArrow3D(items, ctx, camera, [-24, baseY + 70, 0], [26, baseY + 70, 0], cor.green, { width: 3.8, zBias: -92 });
        addLabel('Água cruza → nível sobe', [0, baseY + 98, 0], cor.green, camera);
        registerBox([[-66, baseY, -22], [66, baseY + 90, 22]], camera);
        hotspotAnchor = [0, baseY + 54, 0];
      } else {
        // Superfície líquida + soluto bloqueando vapor / gelo ou comparação Glicose (i=1) × CaCl₂ (i=3)!
        const isCaCl2 = phase === 3 || (phase === 4 && scenario === 'alternate');
        const isIce = phase === 1;
        pushFluidBox(-56, 56, baseY, baseY + 58, -24, 24, isIce ? cor.endo : cor.water, cor.waterTop, 0.26);
        pushBeakerGlass(-56, 56, baseY, baseY + 76, -24, 24);

        const count = isCaCl2 ? 12 : 4;
        for (let i = 0; i < count; i++) {
          const px = -42 + (i % 4) * 28 + Math.sin(t * 2 + i) * 4;
          const py = baseY + 16 + Math.floor(i / 4) * 18 + Math.cos(t * 2.2 + i) * 3;
          const col = isCaCl2 && i % 3 === 0 ? cor.soluteA : isCaCl2 ? cor.soluteB : cor.soluteA;
          pushSphere3D(items, ctx, camera, [px, py, ((i % 3) - 1) * 12], isCaCl2 && i % 3 === 0 ? 7.2 : 5.4, col, { zBias: -16 });
        }
        // Moléculas de vapor tentando escapar da superfície (menos escapes com CaCl₂!).
        const vapCount = isCaCl2 ? 2 : 5;
        for (let i = 0; i < vapCount; i++) {
          const f = ((t * 0.5 + i / vapCount) % 1);
          const vx = -36 + i * (72 / Math.max(1, vapCount - 1));
          pushSphere3D(items, ctx, camera, [vx, baseY + 58 + f * 34, 0], 4.2, cor.waterTop, { alpha: 1 - f * 0.65, zBias: -22 });
        }
        addLabel(isCaCl2 ? 'CaCl₂ (i = 3): 3× mais íons!' : isIce ? 'Soluto atrapalha o cristal de gelo' : 'Glicose (i = 1): 1 partícula/mol', [0, baseY + 96, 0], isCaCl2 ? cor.soluteB : cor.soluteA, camera);
        registerBox([[-58, baseY, -24], [58, baseY + 84, 24]], camera);
        hotspotAnchor = [0, baseY + 58, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. TERMOQUÍMICA I (`termoquimicaI`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'termoquimicaI') {
      pushBench(98, 34);
      const t = still ? 0.7 : localElapsed;

      if (phase === 2 || phase === 3) {
        // Diagrama 3D de Entalpia / Lei de Hess em degraus!
        const isHess = phase === 3;
        const { u } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.78);
        // Eixo H vertical à esquerda.
        pushVectorArrow3D(items, ctx, camera, [-74, baseY, 0], [-74, baseY + 96, 0], cor.guide, { width: 2.2, zBias: -40 });
        addLabel('H (kJ)', [-86, baseY + 94, 0], cor.guide, camera);
        // Patamar A (Reagentes = 0 kJ → y = baseY + 80) e B (Produtos = −60 kJ → y = baseY + 20).
        pushOrientedBox(items, ctx, camera, [-44, baseY + 76, 0], UX, UY, UZ, 36, 5, 22, { top: cor.endo, front: shadeHex(cor.endo, -0.2), side: cor.metalDark }, { zBias: -8 });
        pushOrientedBox(items, ctx, camera, [54, baseY + 18, 0], UX, UY, UZ, 36, 5, 22, { top: cor.green, front: shadeHex(cor.green, -0.2), side: cor.metalDark }, { zBias: -8 });
        addLabel('Reag. A (0 kJ)', [-44, baseY + 92, 0], cor.endo, camera);
        addLabel('Prod. B (−60 kJ)', [54, baseY + 34, 0], cor.green, camera);

        if (isHess) {
          // Degrau intermediário I (−20 kJ → y = baseY + 58)!
          pushOrientedBox(items, ctx, camera, [6, baseY + 54, 0], UX, UY, UZ, 30, 5, 22, { top: cor.accent, front: shadeHex(cor.accent, -0.2), side: cor.metalDark }, { zBias: -8 });
          pushVectorArrow3D(items, ctx, camera, [-24, baseY + 78, 0], [-8, baseY + 60, 0], cor.accent, { width: 3.6, zBias: -90 });
          pushVectorArrow3D(items, ctx, camera, [22, baseY + 56, 0], [38, baseY + 24, 0], cor.accent, { width: 3.6, zBias: -90 });
          pushVectorArrow3D(items, ctx, camera, [-44, baseY + 74, -14], [48, baseY + 24, -14], cor.exo, { width: 3.6, dashed: true, zBias: -92 });
          const bx = -44 + smoothStep(u) * 98;
          const by = bx < 6 ? baseY + 82 - ((bx + 44) / 50) * 22 : baseY + 60 - ((bx - 6) / 48) * 36;
          pushSphere3D(items, ctx, camera, [bx, by, 0], 7.5, cor.accent, { glowColor: cor.accent, zBias: -24 });
          addLabel('I (−20)', [6, baseY + 70, 0], cor.accent, camera);
          addLabel('ΔH₁ + ΔH₂ = −60 kJ', [4, baseY + 6, -14], cor.exo, camera);
          hotspotAnchor = [6, baseY + 60, 0];
        } else {
          pushVectorArrow3D(items, ctx, camera, [-22, baseY + 76, 0], [34, baseY + 24, 0], cor.exo, { width: 4, zBias: -92 });
          const s = smoothStep(u);
          pushSphere3D(items, ctx, camera, [-22 + s * 56, baseY + 76 - s * 52, 0], 8, cor.exo, { glowColor: cor.exo, zBias: -24 });
          addLabel('ΔH = Hp − Hr < 0 (exo)', [14, baseY + 64, 0], cor.exo, camera);
          hotspotAnchor = [10, baseY + 50, 0];
        }
        registerBox([[-74, baseY, -16], [76, baseY + 94, 16]], camera);
      } else {
        // Béquer 3D + termômetro subindo (Exotérmica) × caindo (Endotérmica)!
        const isEndo = phase === 1 || (phase === 4 && scenario === 'alternate');
        const col = isEndo ? cor.endo : cor.exo;
        pushFluidBox(-40, 24, baseY, baseY + 60, -24, 24, col, isEndo ? cor.waterTop : cor.accent, 0.3);
        pushBeakerGlass(-40, 24, baseY, baseY + 78, -24, 24);

        // Setas de calor saindo (exo) ou entrando (endo) em pulso contínuo!
        const pulse = (t * 0.65) % 1;
        for (const dir of [-1, 1]) {
          const r0 = isEndo ? 52 - pulse * 20 : 32 + pulse * 24;
          const r1 = isEndo ? r0 - 16 : r0 + 16;
          pushVectorArrow3D(items, ctx, camera, [-8 + dir * r0, baseY + 34, 0], [-8 + dir * r1, baseY + 34, 0], col, { width: 3.8, zBias: -92 });
        }
        // Termômetro 3D à direita!
        const mercH = isEndo ? 24 - Math.sin(t * 2) * 4 : 62 + Math.sin(t * 2) * 4;
        pushOrientedBox(items, ctx, camera, [64, baseY + 6, 0], UX, UY, UZ, 10, 78, 10, { top: cor.glass, front: cor.glass, side: cor.glass }, { alpha: 0.35, zBias: -4 });
        pushOrientedBox(items, ctx, camera, [64, baseY + 6, 0], UX, UY, UZ, 6, mercH, 6, { top: col, front: col, side: shadeHex(col, -0.2) }, { zBias: -14 });
        pushSphere3D(items, ctx, camera, [64, baseY + 6, 0], 8, col, { glowColor: col, zBias: -18 });
        addLabel(isEndo ? 'Calor entra (T ↓)' : 'Calor sai (T ↑)', [-8, baseY + 92, 0], col, camera);
        addLabel(isEndo ? 'ΔH > 0' : 'ΔH < 0', [64, baseY + 94, 0], col, camera);
        registerBox([[-66, baseY, -24], [76, baseY + 88, 24]], camera);
        hotspotAnchor = [-8, baseY + 42, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. TERMOQUÍMICA II: LIGAÇÕES, ENTROPIA E GIBBS (`termoquimicaII`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'termoquimicaII') {
      pushBench(98, 34);
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);

      if (phase === 0) {
        // Quebra (absorve +) e formação (libera −) de ligações!
        const s = smoothStep(u);
        const sep = Math.sin(s * Math.PI) * 34;
        pushSphere3D(items, ctx, camera, [-38 - sep * 0.4, 10, 0], 13, cor.endo, { alpha, zBias: -14 });
        pushSphere3D(items, ctx, camera, [-12 + sep * 0.4, 10, 0], 13, cor.endo, { alpha, zBias: -14 });
        if (sep < 16) pushRope3D(items, ctx, camera, [-38 - sep * 0.4, 10, 0], [-12 + sep * 0.4, 10, 0], cor.metal, { width: 4, alpha, zBias: -10 });
        pushSphere3D(items, ctx, camera, [28 + (1 - s) * 26, 10, 0], 13, cor.green, { alpha, zBias: -14 });
        pushSphere3D(items, ctx, camera, [58 - (1 - s) * 14, 10, 0], 13, cor.green, { alpha, zBias: -14 });
        if (s > 0.5) pushRope3D(items, ctx, camera, [28 + (1 - s) * 26, 10, 0], [58 - (1 - s) * 14, 10, 0], cor.green, { width: 4.5, alpha, zBias: -10 });
        addLabel('Quebrar (+E)', [-26, 44, 0], cor.endo, camera, alpha);
        addLabel('Formar (−E)', [46, 44, 0], cor.green, camera, alpha);
        registerBox([[-66, -12, -16], [76, 38, 16]], camera);
        hotspotAnchor = [10, 14, 0];
      } else if (phase === 1) {
        // Entropia ΔS > 0: cristal ordenado se espalhando em gás livre!
        const spread = smoothStep(u);
        for (let i = 0; i < 12; i++) {
          const gx = -54 + (i % 3) * 16;
          const gy = baseY + 12 + Math.floor(i / 3) * 16;
          const fx = -50 + ((i * 37) % 116);
          const fy = baseY + 12 + ((i * 53) % 72);
          const fz = ((i % 3) - 1) * 18 * spread;
          pushSphere3D(items, ctx, camera, [gx + (fx - gx) * spread, gy + (fy - gy) * spread, fz], 6.5, spread > 0.4 ? cor.accent : cor.endo, { alpha, zBias: -16 });
        }
        addLabel('Cristal ordenado → gás livre (ΔS > 0)', [0, baseY + 96, 0], cor.accent, camera, alpha);
        registerBox([[-66, baseY, -20], [72, baseY + 86, 20]], camera);
        hotspotAnchor = [0, baseY + 46, 0];
      } else {
        // Colunas 3D de Gibbs: ΔH = +40 kJ vs T·ΔS (30 kJ a 300 K × 50 kJ a 500 K)!
        const isHot = phase === 3 || (phase === 4 && scenario === 'alternate');
        const tempK = isHot ? 500 : 300;
        const tDs = tempK * 0.1; // 30 ou 50 kJ
        const dG = 40 - tDs; // +10 ou -10 kJ
        const scaleH = 1.45;
        const hDH = 40 * scaleH;
        const hTDS = (isHot ? 30 + smoothStep(u) * 20 : 30) * scaleH;

        pushOrientedBox(items, ctx, camera, [-44, baseY, 0], UX, UY, UZ, 24, hDH, 20,
          { top: cor.exo, front: shadeHex(cor.exo, -0.15), side: shadeHex(cor.exo, -0.3) }, { zBias: -8 });
        pushOrientedBox(items, ctx, camera, [4, baseY, 0], UX, UY, UZ, 24, hTDS, 20,
          { top: cor.endo, front: shadeHex(cor.endo, -0.15), side: shadeHex(cor.endo, -0.3) }, { zBias: -8 });
        // Coluna resultante ΔG!
        const dgCol = dG < 0 ? cor.green : cor.exo;
        const midY = baseY + 36;
        pushVectorArrow3D(items, ctx, camera, [58, midY, 0], [58, midY + (dG < 0 ? -30 : 30), 0], dgCol, { width: 4.6, zBias: -92 });
        pushPolyline3D(items, ctx, camera, [[42, midY, 0], [74, midY, 0]], cor.guide, { width: 1.6, dashed: true, zBias: -40 });
        addLabel('ΔH = +40 kJ', [-44, baseY + hDH + 14, 0], cor.exo, camera);
        addLabel(`T·ΔS = ${(hTDS / scaleH).toFixed(0)} kJ`, [4, baseY + hTDS + 14, 0], cor.endo, camera);
        addLabel(dG < 0 ? 'ΔG = −10 (espont.)' : 'ΔG = +10 (travada)', [58, midY + (dG < 0 ? -44 : 44), 0], dgCol, camera);
        registerBox([[-60, baseY, -16], [76, baseY + 86, 16]], camera);
        hotspotAnchor = [4, baseY + hTDS * 0.7, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. CINÉTICA QUÍMICA (`cinetica`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      pushBench(100, 34);
      const t = still ? 0.7 : localElapsed;

      if (phase === 0) {
        // Colisão eficaz (frontal) × ineficaz (rebate)!
        const { u, alpha } = resetCycle(localElapsed, still, 2.8, 0.9, 0.4, 0.65);
        const hit = u > 0.45;
        const d = hit ? (u - 0.45) / 0.55 : u / 0.45;
        const xA = hit ? -12 - d * 36 : -68 + d * 56;
        const xB = hit ? 12 + d * 36 : 68 - d * 56;
        // Faixa frontal (eficaz): vira produtos verdes!
        pushSphere3D(items, ctx, camera, [xA, baseY + 46, -10], 11, hit ? cor.green : cor.exo, { glowColor: hit ? cor.green : undefined, alpha, zBias: -16 });
        pushSphere3D(items, ctx, camera, [xB, baseY + 46, -10], 11, hit ? cor.green : cor.endo, { glowColor: hit ? cor.green : undefined, alpha, zBias: -16 });
        if (hit && d < 0.35) pushSphere3D(items, ctx, camera, [0, baseY + 46, -10], 16, cor.accent, { glowColor: cor.accent, alpha: 0.7, zBias: -24 });
        addLabel('Choque frontal ≥ Ea → PRODUTO', [0, baseY + 72, -10], cor.green, camera, alpha);
        // Faixa de trás (ineficaz): rebate sem reagir!
        pushSphere3D(items, ctx, camera, [xA, baseY + 14, 16], 9, cor.metal, { alpha: 0.75 * alpha, zBias: -8 });
        pushSphere3D(items, ctx, camera, [xB, baseY + 20, 16], 9, cor.metalDark, { alpha: 0.75 * alpha, zBias: -8 });
        addLabel('Sem orientação → rebate', [0, baseY + 2, 16], cor.guide, camera, alpha);
        registerBox([[-72, baseY, -16], [72, baseY + 74, 20]], camera);
        hotspotAnchor = [0, baseY + 46, -10];
      } else if (phase === 1) {
        // Superfície de contato: bloco inteiro à esquerda × pó fino à direita!
        pushOrientedBox(items, ctx, camera, [-48, baseY + 10, 0], UX, UY, UZ, 32, 32, 32,
          { top: cor.soluteA, front: shadeHex(cor.soluteA, -0.18), side: shadeHex(cor.soluteA, -0.3) }, { zBias: -10 });
        for (let i = 0; i < 16; i++) {
          const px = 22 + (i % 4) * 16 + Math.sin(t * 2 + i) * 2;
          const py = baseY + 10 + Math.floor(i / 4) * 14 + Math.cos(t * 2.5 + i) * 2;
          pushSphere3D(items, ctx, camera, [px, py, ((i % 2) - 0.5) * 16], 5.5, cor.green, { glowColor: cor.green, zBias: -14 });
        }
        addLabel('Bloco (pouca área)', [-48, baseY + 56, 0], cor.soluteA, camera);
        addLabel('Pó (choques rápidos!)', [46, baseY + 74, 0], cor.green, camera);
        registerBox([[-66, baseY, -20], [74, baseY + 72, 20]], camera);
        hotspotAnchor = [46, baseY + 34, 0];
      } else {
        // Curva 3D de Energia de Ativação Ea (Sem catalisador × Com catalisador / Temperatura)!
        const hasCat = phase === 3 || (phase === 4 && scenario === 'alternate');
        const isTemp = phase === 2;
        const curveY = (xNorm: number, peakH: number) => {
          // 0 → Reagentes (38), pico em 0.45, 1 → Produtos (14) — mesmo ΔH sempre!
          const base = 38 - xNorm * 24;
          const bump = Math.exp(-Math.pow((xNorm - 0.45) / 0.2, 2)) * peakH;
          return baseY + base + bump;
        };
        const highPts: Vec3[] = [];
        const lowPts: Vec3[] = [];
        for (let i = 0; i <= 24; i++) {
          const k = i / 24;
          const x = -80 + k * 160;
          highPts.push([x, curveY(k, 58), 0]);
          lowPts.push([x, curveY(k, 26), -6]);
        }
        pushPolyline3D(items, ctx, camera, highPts, hasCat ? cor.guide : cor.exo, { width: hasCat ? 2.2 : 4, dashed: hasCat, zBias: -14 });
        if (hasCat) {
          pushPolyline3D(items, ctx, camera, lowPts, cor.green, { width: 4.4, zBias: -22 });
          addLabel('Atalho com catalisador (Ea ↓)', [0, baseY + 62, -6], cor.green, camera);
        } else {
          addLabel(isTemp ? '+10 °C: mais moléculas cruzam Ea!' : 'Barreira Ea alta (sem catalisador)', [0, baseY + 96, 0], cor.exo, camera);
        }

        // Esferas de moléculas subindo e cruzando a barreira em fluxo contínuo!
        const speed = hasCat || isTemp ? 0.65 : 0.32;
        const mCount = hasCat || isTemp ? 5 : 2;
        for (let i = 0; i < mCount; i++) {
          const k = ((t * speed + i / mCount) % 1);
          const x = -80 + k * 160;
          const y = curveY(k, hasCat ? 26 : 58) + 6;
          pushSphere3D(items, ctx, camera, [x, y, hasCat ? -6 : 0], 6.5, hasCat ? cor.green : cor.accent, { glowColor: hasCat ? cor.green : cor.accent, zBias: -28 });
        }
        addLabel('Mesmo ΔH', [68, baseY + 34, 0], cor.endo, camera);
        registerBox([[-82, baseY, -12], [82, baseY + 94, 12]], camera);
        hotspotAnchor = [-6, baseY + (hasCat ? 52 : 84), 0];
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
