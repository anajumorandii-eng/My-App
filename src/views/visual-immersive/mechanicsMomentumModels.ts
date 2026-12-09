import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { MechanicsMomentumKey } from './mechanicsMomentumChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D, pushHelicalSpring3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  shadeHex, vAdd, vScale, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico da Parte 1 do Bloco F2:
 * - Impulso e Quantidade de Movimento (`impulso`)
 * - Sistemas Isolados e Recuo (`conservacaoQ`)
 * - Colisões Elástica e Inelástica (`colisoes`)
 * - Trabalho de uma Força (`trabalhoForca`)
 * - Teorema da Energia Cinética (`teoremaEc`)
 */

export interface MechanicsF2Metrics {
  /** Coordenada ou posição física principal variando continuamente no tempo. */
  primaryCoord: number;
  /** Grandeza secundária canônica (impulso, recuo, velocidade final, trabalho, Ec). */
  secondaryValue: number;
  /** Grandeza complementar (força de pico, energia dissipada, momento total). */
  tertiaryValue: number;
}

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; railTop: string; railSide: string; brass: string;
  blockA: { top: string; front: string; side: string };
  blockB: { top: string; front: string; side: string };
  cushion: { top: string; front: string; side: string };
  ball: string; fire: string; force: string; vel: string; resist: string; accent: string;
  guide: string; grid: string; area: string;
}> = {
  noite: {
    metal: '#8ea3be', metalDark: '#485b74', railTop: '#2c4263', railSide: '#1d2d47', brass: '#dfb868',
    blockA: { top: '#e0a95b', front: '#c9883b', side: '#9e6525' },
    blockB: { top: '#6ea8e5', front: '#4e86c7', side: '#38659c' },
    cushion: { top: '#69c9a8', front: '#49a889', side: '#337d65' },
    ball: '#f0b84f', fire: '#ff8a4c', force: '#f47b70', vel: '#8ce3b6', resist: '#ff7066',
    accent: '#f7c962', guide: '#c9d7f0', grid: '#93b9ff22', area: '#7ac7ff',
  },
  caderno: {
    metal: '#5f6f82', metalDark: '#3f4d5e', railTop: '#8598ad', railSide: '#64778c', brass: '#9a6d1c',
    blockA: { top: '#cc8735', front: '#b06d22', side: '#8c5316' },
    blockB: { top: '#3e73b5', front: '#2c5a96', side: '#204473' },
    cushion: { top: '#389677', front: '#287a5f', side: '#1c5945' },
    ball: '#c97b18', fire: '#d64e18', force: '#bd3328', vel: '#1e7a52', resist: '#c23428',
    accent: '#b26808', guide: '#3a3026', grid: '#2a55a51c', area: '#1c5da6',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

function resetCycle(elapsed: number, still: boolean, travelS = 2.8, holdS = 0.9, fadeS = 0.4, stillU = 0.72) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.2;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

export function mechanicsMomentumMetricsAt(
  key: MechanicsMomentumKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): MechanicsF2Metrics {
  const { u } = resetCycle(elapsed, still, 2.9, 0.9, 0.4, 0.72);
  if (key === 'impulso') {
    if (phase === 0) return { primaryCoord: -68 + u * 136, secondaryValue: 10, tertiaryValue: 20 };
    if (phase === 4) {
      const soft = scenario === 'alternate';
      return { primaryCoord: -68 + smoothStep(u) * 108, secondaryValue: 10, tertiaryValue: soft ? 40 : 200 };
    }
    const launch = smoothStep(Math.max(0, (u - 0.34) / 0.66));
    return { primaryCoord: -32 + launch * 116, secondaryValue: 10, tertiaryValue: 20 };
  }
  if (key === 'conservacaoQ') {
    if (phase === 0) return { primaryCoord: 0, secondaryValue: 0, tertiaryValue: 0 };
    const fire = phase === 1 ? smoothStep(u) * 0.25 : smoothStep(Math.max(0, (u - 0.16) / 0.84));
    if (phase === 4 && scenario === 'alternate') {
      return { primaryCoord: fire * 62, secondaryValue: 4, tertiaryValue: 0 };
    }
    return { primaryCoord: fire * 108, secondaryValue: -2, tertiaryValue: 0 };
  }
  if (key === 'colisoes') {
    const hitT = 0.42;
    const isElastic = phase === 2 || (phase === 4 && scenario === 'alternate');
    const isPartial = phase === 3;
    if (u <= hitT) {
      return { primaryCoord: -86 + (u / hitT) * 68, secondaryValue: 12, tertiaryValue: 36 };
    }
    const post = (u - hitT) / (1 - hitT);
    if (isElastic) {
      return { primaryCoord: -18 - post * 22, secondaryValue: 4.8, tertiaryValue: 36 };
    }
    if (isPartial) {
      return { primaryCoord: -18 + post * 12, secondaryValue: 3.6, tertiaryValue: 22.8 };
    }
    return { primaryCoord: -18 + post * 54, secondaryValue: 2.4, tertiaryValue: 14.4 };
  }
  if (key === 'trabalhoForca') {
    const s = smoothStep(u);
    const dMeters = s * 5;
    if (phase === 2 || (phase === 4 && scenario === 'alternate')) {
      return { primaryCoord: -68 + s * 136, secondaryValue: 0, tertiaryValue: dMeters };
    }
    if (phase === 3) {
      return { primaryCoord: -68 + s * 136, secondaryValue: -30, tertiaryValue: dMeters };
    }
    return { primaryCoord: -68 + s * 136, secondaryValue: 50, tertiaryValue: dMeters };
  }
  // teoremaEc
  const s = smoothStep(u);
  const braking = phase === 3 || (phase === 4 && scenario === 'alternate');
  if (phase === 0) return { primaryCoord: -68 + s * 136, secondaryValue: 24, tertiaryValue: 4 };
  if (braking) {
    const ec = 24 * (1 - s);
    return { primaryCoord: -72 + (2 * s - s * s) * 126, secondaryValue: ec, tertiaryValue: Math.sqrt((2 * ec) / 3) };
  }
  const ec = 24 + 60 * s;
  return { primaryCoord: -74 + (0.45 * s + 0.55 * s * s) * 148, secondaryValue: ec, tertiaryValue: Math.sqrt((2 * ec) / 3) };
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
  labels: (() => void)[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  center: Vec3, depthW: number, text: string, strokeColor: string, alpha = 1,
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

export function makeMechanicsMomentumPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: MechanicsMomentumKey,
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

    const baseY = -48;
    let camera: Camera3D = fitCamera(stage, [[-106, -64, -44], [106, -64, 44], [-106, 74, 44], [106, 74, -44]], rot, tilt, zoom);
    let hotspotAnchor: Vec3 = [0, 10, 0];

    const pushBench = (halfW = 98, halfD = 34) => {
      paintFloorGrid(ctx, camera, { xMin: -halfW - 14, xMax: halfW + 14, zMin: -halfD - 14, zMax: halfD + 14, y: baseY - 10 }, cor.grid);
      paintGroundShadow(ctx, camera, [[-halfW, baseY - 9, -halfD], [halfW, baseY - 9, -halfD], [halfW, baseY - 9, halfD], [-halfW, baseY - 9, halfD]], tema);
      pushOrientedBox(items, ctx, camera, [0, baseY - 9, 0], UX, UY, UZ, halfW * 2, 9, halfD * 2,
        { top: cor.railTop, front: cor.railSide, side: shadeHex(cor.railSide, -0.18) }, { zBias: 24 });
    };

    // ─────────────────────────────────────────────────────────────────────────
    // 1. IMPULSO E QUANTIDADE DE MOVIMENTO (`impulso`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'impulso') {
      const { u, alpha } = resetCycle(localElapsed, still, 2.9, 0.9, 0.4, 0.68);
      pushBench(98, 34);

      if (phase === 0) {
        // Duas esferas em pistas paralelas com o MESMO momento Q = 10 kg·m/s!
        const xFast = -76 + smoothStep(u) * 150;
        const xSlow = -76 + smoothStep(u) * 62;
        const pFast: Vec3 = [xFast, baseY + 11, -14];
        const pSlow: Vec3 = [xSlow, baseY + 17, 14];
        pushSphere3D(items, ctx, camera, pFast, 11, cor.ball, { glowColor: cor.accent, alpha, zBias: -14 });
        pushSphere3D(items, ctx, camera, pSlow, 17, cor.blockB.top, { alpha, zBias: -10 });
        registerBox([pFast, pSlow], camera, 14);
        pushVectorArrow3D(items, ctx, camera, pFast, [pFast[0] + 54, pFast[1], pFast[2]], cor.vel, { width: 3.4, alpha, zBias: -90 });
        pushVectorArrow3D(items, ctx, camera, pSlow, [pSlow[0] + 54, pSlow[1], pSlow[2]], cor.vel, { width: 3.4, alpha, zBias: -90 });
        addLabel('0,5 kg · 20 m/s → Q = 10', [xFast, baseY + 34, -14], cor.accent, camera, alpha);
        addLabel('2 kg · 5 m/s → Q = 10', [xSlow, baseY + 46, 14], cor.blockB.top, camera, alpha);
        hotspotAnchor = [xFast, baseY + 18, -14];
      } else if (phase === 4) {
        // Comparação: parede rígida (0,05 s · 200 N) × almofada deformável (0,25 s · 40 N)!
        const soft = scenario === 'alternate';
        const hitStart = 0.45;
        const wallX = 54;
        let bx: number;
        let squish = 0;
        let cushionIndent = 0;
        if (u < hitStart) {
          bx = -76 + (u / hitStart) * (wallX - 18 - -76);
        } else {
          const k = (u - hitStart) / (1 - hitStart);
          if (soft) {
            const p = Math.sin(Math.min(1, k * 1.15) * Math.PI);
            cushionIndent = p * 22;
            bx = wallX - 18 + cushionIndent - (k > 0.85 ? (k - 0.85) * 40 : 0);
            squish = p * 0.2;
          } else {
            const p = Math.sin(Math.min(1, k * 3.8) * Math.PI);
            bx = wallX - 16 - (k > 0.26 ? Math.min(1, (k - 0.26) / 0.74) * 44 : 0);
            squish = k < 0.26 ? p : 0;
          }
        }
        // Barreira à direita (aço rígido vs almofada verde que deforma de verdade!).
        const barW = soft ? Math.max(12, 32 - cushionIndent * 0.78) : 14;
        const barX = soft ? wallX + 16 - barW / 2 : wallX + 6;
        pushOrientedBox(items, ctx, camera, [barX, baseY, 0], UX, UY, UZ, barW, 56, 46,
          soft ? cor.cushion : { top: cor.metal, front: cor.metalDark, side: cor.metalDark },
          { alpha, shininess: soft ? 0.28 : 0.65, zBias: -8 });
        if (soft) {
          pushHelicalSpring3D(items, ctx, camera, [barX + barW / 2, baseY + 28, 0], [wallX + 32, baseY + 28, 0], cor.metal, { coils: 6, radius: 7, wireWidth: 2, alpha, zBias: -6 });
          pushOrientedBox(items, ctx, camera, [wallX + 34, baseY, 0], UX, UY, UZ, 8, 56, 46,
            { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { alpha, zBias: -4 });
        }

        const ballPos: Vec3 = [bx, baseY + 16, 0];
        pushSphere3D(items, ctx, camera, ballPos, 15 * (1 - squish * 0.14), cor.ball, {
          glowColor: squish > 0.1 ? (soft ? cor.vel : cor.fire) : undefined, alpha, zBias: -18,
        });
        registerBox([ballPos, [wallX, baseY + 28, 0]], camera, 14);
        if (squish > 0.08) {
          const fLen = soft ? 26 : 68;
          pushVectorArrow3D(items, ctx, camera, [bx + 12, baseY + 16, 0], [bx + 12 - fLen, baseY + 16, 0],
            soft ? cor.vel : cor.force, { width: soft ? 3.2 : 4.4, alpha, zBias: -92 });
          addLabel(soft ? 'F = 40 N (Δt = 0,25 s)' : 'Pico F = 200 N (0,05 s)', [bx - 26, baseY + 48, 0], soft ? cor.vel : cor.force, camera, alpha);
        } else {
          addLabel(soft ? 'Almofada cede e estica Δt' : 'Parede rígida: Δt minúsculo', [wallX - 18, baseY + 68, 0], soft ? cor.vel : cor.force, camera, alpha);
        }
        hotspotAnchor = [barX, baseY + 46, 0];
      } else {
        // Etapas 2, 3 e 4: Taco 3D golpeando a bola 0,5 kg + gráfico F×t se preenchendo!
        const contactStart = 0.22;
        const contactEnd = 0.44;
        const swingU = Math.min(1, u / contactEnd);
        const angle = -1.05 + smoothStep(swingU) * 1.25; // gira até atingir a bola
        const inContact = u >= contactStart && u <= contactEnd;
        const contactFrac = Math.max(0, Math.min(1, (u - contactStart) / (contactEnd - contactStart)));
        const launchU = Math.max(0, (u - contactEnd) / (1 - contactEnd));
        const bx = -24 + contactFrac * 12 + launchU * 102;

        // Taco articulado no pivô superior.
        const pivot: Vec3 = [-48, baseY + 76, 0];
        const batLen = 62;
        const tip: Vec3 = [pivot[0] + Math.sin(angle) * batLen, pivot[1] - Math.cos(angle) * batLen, 0];
        pushSphere3D(items, ctx, camera, pivot, 5, cor.metal, { alpha, zBias: -6 });
        pushRope3D(items, ctx, camera, pivot, tip, cor.blockA.front, { width: 8, alpha, zBias: -14 });
        pushSphere3D(items, ctx, camera, tip, 7, cor.blockA.top, { alpha, zBias: -16 });

        // Bola 0,5 kg com pulso luminoso durante o golpe.
        const ballPos: Vec3 = [bx, baseY + 15, 0];
        pushSphere3D(items, ctx, camera, ballPos, 14, cor.ball, {
          glowColor: inContact ? cor.fire : undefined, alpha, zBias: -20,
        });
        registerBox([ballPos, pivot], camera, 12);

        if (inContact || phase === 1) {
          pushVectorArrow3D(items, ctx, camera, [bx - 4, baseY + 15, -10], [bx + 54, baseY + 15, -10], cor.force, { width: 4, alpha, zBias: -92 });
          addLabel('F = 200 N', [bx + 30, baseY + 34, -10], cor.force, camera, alpha);
        }
        if (launchU > 0.04) {
          pushVectorArrow3D(items, ctx, camera, ballPos, [bx + 56, baseY + 15, 0], cor.vel, { width: 3.6, alpha, zBias: -90 });
          addLabel('v = 20 m/s', [bx + 36, baseY + 38, 0], cor.vel, camera, alpha);
        }

        // Painel 3D do gráfico F × t atrás da bancada (especialmente vivo na etapa 3!).
        if (phase === 2 || phase === 3) {
          const gx0 = -64, gx1 = 44, gy0 = baseY + 34, gy1 = baseY + 90, gz = 26;
          pushPolyline3D(items, ctx, camera, [[gx0, gy1, gz], [gx0, gy0, gz], [gx1, gy0, gz]], cor.guide, { width: 1.8, alpha, zBias: 2 });
          const fillW = (phase === 2 ? Math.max(0.18, contactFrac > 0 ? contactFrac : (launchU > 0 ? 1 : 0.15)) : 1) * 74;
          pushShadedFace(items, ctx, camera, [
            [gx0 + 12, gy0, gz - 1], [gx0 + 12 + fillW, gy0, gz - 1],
            [gx0 + 12 + fillW, gy0 + 42, gz - 1], [gx0 + 12, gy0 + 42, gz - 1],
          ], cor.area, { alpha: 0.45 * alpha, strokeColor: cor.area, zBias: 1 });
          addLabel('Área = J = 10 N·s', [gx0 + 50, gy0 + 54, gz], cor.area, camera, alpha);
        }
        hotspotAnchor = inContact ? ballPos : [bx, baseY + 26, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. SISTEMAS ISOLADOS E CONSERVAÇÃO DE Q (`conservacaoQ`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'conservacaoQ') {
      const { u, alpha } = phase === 0 ? { u: 0, alpha: 1 } : resetCycle(localElapsed, still, 2.9, 1.0, 0.4, 0.7);
      pushBench(104, 32);
      const isSym = phase === 4 && scenario === 'alternate';

      if (isSym) {
        // Dois blocos iguais de 50 kg separados por uma mola central: recuo simétrico ±4 m/s!
        const sep = smoothStep(Math.max(0, (u - 0.15) / 0.85)) * 58;
        const xL = -16 - sep;
        const xR = 16 + sep;
        pushHelicalSpring3D(items, ctx, camera, [xL + 14, baseY + 15, 0], [xR - 14, baseY + 15, 0], cor.metal, {
          coils: 8, radius: 7, wireWidth: 2.2, alpha: Math.max(0.25, 1 - sep / 75) * alpha, zBias: -8,
        });
        const vL = pushOrientedBox(items, ctx, camera, [xL, baseY, 0], UX, UY, UZ, 28, 28, 26, cor.blockA, { alpha, shininess: 0.46, zBias: -14 });
        const vR = pushOrientedBox(items, ctx, camera, [xR, baseY, 0], UX, UY, UZ, 28, 28, 26, cor.blockB, { alpha, shininess: 0.46, zBias: -14 });
        registerBox([...vL, ...vR], camera);
        pushStamp(labels, ctx, camera, [xL, baseY + 14, 0], 26, '50 kg', cor.blockA.side, alpha);
        pushStamp(labels, ctx, camera, [xR, baseY + 14, 0], 26, '50 kg', cor.blockB.side, alpha);
        if (sep > 4) {
          pushVectorArrow3D(items, ctx, camera, [xL, baseY + 34, 0], [xL - 36, baseY + 34, 0], cor.force, { width: 3.6, alpha, zBias: -92 });
          pushVectorArrow3D(items, ctx, camera, [xR, baseY + 34, 0], [xR + 36, baseY + 34, 0], cor.vel, { width: 3.6, alpha, zBias: -92 });
          addLabel('v = −4 m/s', [xL - 22, baseY + 52, 0], cor.force, camera, alpha);
          addLabel('v = +4 m/s', [xR + 22, baseY + 52, 0], cor.vel, camera, alpha);
        }
        hotspotAnchor = [0, baseY + 24, 0];
      } else {
        // Canhão 3D de 500 kg disparando projétil de 5 kg a +200 m/s e recuando a −2 m/s!
        const fire = phase === 0 ? 0 : smoothStep(Math.max(0, (u - 0.16) / 0.84));
        const flash = phase >= 1 && u >= 0.14 && u <= 0.34 ? Math.sin(((u - 0.14) / 0.2) * Math.PI) : 0;
        const cannonX = -22 - fire * 24; // recuo real visível para a esquerda!
        const shellX = cannonX + 26 + fire * 106; // projétil veloz para a direita!

        // Carruagem e rodas do canhão (rodas giram conforme recua!).
        const baseV = pushOrientedBox(items, ctx, camera, [cannonX, baseY + 7, 0], UX, UY, UZ, 44, 14, 26, cor.blockA, { alpha, shininess: 0.35, zBias: -10 });
        for (const wx of [-14, 14]) {
          pushDisc3D(items, ctx, camera, [cannonX + wx, baseY + 8, -14], UZ, 8.5, cor.metalDark, { alpha, zBias: -16 });
          pushDisc3D(items, ctx, camera, [cannonX + wx, baseY + 8, -14.6], UZ, 3.5, cor.brass, { alpha, zBias: -17 });
        }
        // Cano do canhão 3D.
        const barrelV = pushOrientedBox(items, ctx, camera, [cannonX + 4, baseY + 21, 0], UX, UY, UZ, 54, 15, 16,
          { top: cor.metal, front: cor.metalDark, side: shadeHex(cor.metalDark, -0.2) }, { alpha, shininess: 0.65, zBias: -14 });
        registerBox([...baseV, ...barrelV], camera);
        pushStamp(labels, ctx, camera, [cannonX, baseY + 14, 0], 26, '500 kg', cor.blockA.side, alpha);

        // Clarão interno da explosão na boca do cano.
        if (flash > 0.05) {
          pushSphere3D(items, ctx, camera, [cannonX + 34, baseY + 28, 0], 9 + flash * 12, cor.fire, { glowColor: cor.accent, alpha: flash * 0.9, zBias: -24 });
        }
        // Projétil de 5 kg disparando para a direita!
        if (phase > 0 || still) {
          const pPos: Vec3 = [shellX, baseY + 28, 0];
          pushSphere3D(items, ctx, camera, pPos, 7.5, cor.brass, { glowColor: cor.accent, alpha, zBias: -22 });
          if (fire > 0.05) {
            pushPolyline3D(items, ctx, camera, [[cannonX + 32, baseY + 28, 0], pPos], cor.accent, { width: 1.8, dashed: true, alpha: 0.7 * alpha, zBias: -18 });
          }
        }

        if (phase === 1) {
          // Forças internas opostas (+F e −F) se cancelando!
          pushVectorArrow3D(items, ctx, camera, [cannonX + 28, baseY + 46, 0], [cannonX + 68, baseY + 46, 0], cor.vel, { width: 3.8, alpha, zBias: -92 });
          pushVectorArrow3D(items, ctx, camera, [cannonX + 24, baseY + 46, 0], [cannonX - 16, baseY + 46, 0], cor.force, { width: 3.8, alpha, zBias: -92 });
          addLabel('+F no projétil', [cannonX + 54, baseY + 62, 0], cor.vel, camera, alpha);
          addLabel('−F no canhão', [cannonX - 8, baseY + 62, 0], cor.force, camera, alpha);
        } else if (fire > 0.06) {
          const qLen = phase === 3 ? 52 : 34;
          pushVectorArrow3D(items, ctx, camera, [cannonX - 18, baseY + 44, 0], [cannonX - 18 - qLen, baseY + 44, 0], cor.force, { width: 3.8, alpha, zBias: -92 });
          pushVectorArrow3D(items, ctx, camera, [shellX, baseY + 44, 0], [shellX + qLen, baseY + 44, 0], cor.vel, { width: 3.8, alpha, zBias: -92 });
          addLabel(phase === 3 ? 'Q = −1.000' : 'Recuo −2 m/s', [cannonX - 30, baseY + 62, 0], cor.force, camera, alpha);
          addLabel(phase === 3 ? 'Q = +1.000' : '5 kg · +200 m/s', [shellX + 12, baseY + 62, 0], cor.vel, camera, alpha);
        } else {
          addLabel('Q_antes = 0', [0, baseY + 56, 0], cor.accent, camera, alpha);
        }
        hotspotAnchor = [cannonX - 8, baseY + 32, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. COLISÕES (`colisoes`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'colisoes') {
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      pushBench(104, 34);
      const hitT = 0.4;
      const isElastic = phase === 2 || (phase === 4 && scenario === 'alternate');
      const isPartial = phase === 3;
      const isBefore = phase === 0;
      const hit = !isBefore && u >= hitT;
      const post = hit ? (u - hitT) / (1 - hitT) : 0;

      let x1: number;
      let x2: number;
      if (isBefore) {
        x1 = -78 + u * 54;
        x2 = 10;
      } else if (!hit) {
        const k = u / hitT;
        x1 = -78 + k * 60;
        x2 = 10;
      } else if (isElastic) {
        x1 = -18 - post * 26;
        x2 = 10 + post * 72;
      } else if (isPartial) {
        x1 = -18 + post * 16;
        x2 = 10 + post * 54;
      } else {
        // Inelástica: seguem acoplados juntos!
        x1 = -18 + post * 56;
        x2 = 10 + post * 56;
      }

      const b1 = pushOrientedBox(items, ctx, camera, [x1, baseY, 0], UX, UY, UZ, 26, 24, 24, cor.blockA, { alpha, shininess: 0.48, zBias: -14 });
      const b2 = pushOrientedBox(items, ctx, camera, [x2, baseY, 0], UX, UY, UZ, 30, 28, 26, cor.blockB, { alpha, shininess: 0.48, zBias: -14 });
      registerBox([...b1, ...b2], camera);
      pushStamp(labels, ctx, camera, [x1, baseY + 12, 0], 24, '2 kg', cor.blockA.side, alpha);
      pushStamp(labels, ctx, camera, [x2, baseY + 14, 0], 26, '3 kg', cor.blockB.side, alpha);

      // Flash térmico na junção quando há perda de Ec!
      if (hit && !isElastic && post < 0.45) {
        const p = Math.sin((post / 0.45) * Math.PI);
        pushSphere3D(items, ctx, camera, [(x1 + x2) / 2, baseY + 16, -6], 8 + p * 10, cor.fire, { glowColor: cor.force, alpha: p * 0.9, zBias: -26 });
      }

      // Vetores de velocidade antes e depois do impacto.
      if (!hit) {
        pushVectorArrow3D(items, ctx, camera, [x1, baseY + 34, 0], [x1 + 42, baseY + 34, 0], cor.vel, { width: 3.6, alpha, zBias: -92 });
        addLabel('6 m/s', [x1 + 22, baseY + 48, 0], cor.vel, camera, alpha);
        addLabel('0 m/s', [x2, baseY + 42, 0], cor.guide, camera, alpha);
      } else if (isElastic) {
        pushVectorArrow3D(items, ctx, camera, [x1, baseY + 34, 0], [x1 - 24, baseY + 34, 0], cor.force, { width: 3.4, alpha, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [x2, baseY + 38, 0], [x2 + 44, baseY + 38, 0], cor.vel, { width: 3.8, alpha, zBias: -92 });
        addLabel('−1,2 m/s', [x1 - 14, baseY + 50, 0], cor.force, camera, alpha);
        addLabel('+4,8 m/s', [x2 + 24, baseY + 54, 0], cor.vel, camera, alpha);
      } else if (isPartial) {
        pushVectorArrow3D(items, ctx, camera, [x1, baseY + 34, 0], [x1 + 16, baseY + 34, 0], cor.accent, { width: 3.2, alpha, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [x2, baseY + 38, 0], [x2 + 34, baseY + 38, 0], cor.vel, { width: 3.5, alpha, zBias: -92 });
        addLabel('e = 0,5 (afastam 3 m/s)', [(x1 + x2) / 2, baseY + 56, 0], cor.accent, camera, alpha);
      } else {
        pushVectorArrow3D(items, ctx, camera, [(x1 + x2) / 2, baseY + 38, 0], [(x1 + x2) / 2 + 34, baseY + 38, 0], cor.accent, { width: 3.8, alpha, zBias: -92 });
        addLabel('Juntos · 2,4 m/s', [(x1 + x2) / 2 + 16, baseY + 54, 0], cor.accent, camera, alpha);
      }

      // Barras 3D vivas ao fundo: Q (sempre constante!) vs Ec (conservada ou com perda em calor!).
      const ecAfter = isElastic ? 36 : isPartial ? 22.8 : 14.4;
      const ecNow = hit ? ecAfter : 36;
      const heatNow = hit ? 36 - ecAfter : 0;
      const barY = baseY + 20;
      pushOrientedBox(items, ctx, camera, [-66, barY, 24], UX, UY, UZ, 14, 42, 10,
        { top: cor.area, front: cor.area, side: shadeHex(cor.area, -0.25) }, { alpha, zBias: 4 });
      pushOrientedBox(items, ctx, camera, [-44, barY, 24], UX, UY, UZ, 14, Math.max(4, (ecNow / 36) * 42), 10,
        { top: cor.vel, front: cor.vel, side: shadeHex(cor.vel, -0.25) }, { alpha, zBias: 4 });
      if (heatNow > 0.5) {
        pushOrientedBox(items, ctx, camera, [-22, barY, 24], UX, UY, UZ, 14, (heatNow / 36) * 42, 10,
          { top: cor.fire, front: cor.fire, side: shadeHex(cor.fire, -0.25) }, { alpha, zBias: 4 });
        addLabel('Calor', [-22, barY + (heatNow / 36) * 42 + 11, 24], cor.fire, camera, alpha);
      }
      addLabel('Q = 12', [-66, barY + 53, 24], cor.area, camera, alpha);
      addLabel(`Ec ${ecNow.toFixed(0)} J`, [-44, barY + (ecNow / 36) * 42 + 11, 24], cor.vel, camera, alpha);
      hotspotAnchor = [(x1 + x2) / 2, baseY + 26, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. TRABALHO DE UMA FORÇA (`trabalhoForca`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'trabalhoForca') {
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      pushBench(104, 34);
      const s = smoothStep(u);
      const bx = -66 + s * 124;
      const isPerp = phase === 2 || (phase === 4 && scenario === 'alternate');
      const isResist = phase === 3;

      const bV = pushOrientedBox(items, ctx, camera, [bx, baseY, 0], UX, UY, UZ, 32, 26, 26, cor.blockA, { alpha, shininess: 0.46, zBias: -14 });
      registerBox(bV, camera);
      const cm: Vec3 = [bx, baseY + 13, 0];

      // Seta de deslocamento d = 5 m no chão.
      pushVectorArrow3D(items, ctx, camera, [-66, baseY + 2, -20], [bx + 12, baseY + 2, -20], cor.area, { width: 2.8, alpha, zBias: -60 });
      addLabel(`d = ${(s * 5).toFixed(1).replace('.', ',')} m`, [(-66 + bx) / 2, baseY - 18, -20], cor.area, camera, alpha);

      if (isPerp) {
        // Força a 90° (Normal ↑ e Peso ↓): ângulo reto marcado em 3D!
        pushVectorArrow3D(items, ctx, camera, [bx, baseY + 26, 0], [bx, baseY + 76, 0], cor.area, { width: 3.8, alpha, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, cm, [bx, baseY - 28, 0], cor.force, { width: 3.4, alpha, zBias: -90 });
        pushPolyline3D(items, ctx, camera, [[bx + 12, baseY + 26, 0], [bx + 12, baseY + 38, 0], [bx, baseY + 38, 0]], cor.accent, { width: 2, alpha, zBias: -80 });
        addLabel('90° → W = 0 J', [bx + 26, baseY + 62, 0], cor.accent, camera, alpha);
      } else {
        // Cabo puxando a 60° (F = 20 N, Fx = 10 N, Fy = 17,3 N).
        const fTip: Vec3 = [bx + 16 + 56 * Math.cos(Math.PI / 3), baseY + 20 + 56 * Math.sin(Math.PI / 3), 0];
        pushVectorArrow3D(items, ctx, camera, [bx + 16, baseY + 20, 0], fTip, cor.vel, { width: 4, alpha, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [bx + 16, baseY + 20, 0], [fTip[0], baseY + 20, 0], cor.accent, { width: 3, dashed: true, alpha, zBias: -90 });
        addLabel('F = 20 N (60°)', [fTip[0] + 10, fTip[1] + 10, 0], cor.vel, camera, alpha);
        addLabel('Fx = 10 N', [fTip[0] + 18, baseY + 12, 0], cor.accent, camera, alpha);

        if (isResist) {
          pushVectorArrow3D(items, ctx, camera, [bx - 16, baseY + 6, 0], [bx - 56, baseY + 6, 0], cor.resist, { width: 3.8, alpha, zBias: -92 });
          pushSphere3D(items, ctx, camera, [bx - 12, baseY + 3, -10], 5.5, cor.fire, { glowColor: cor.resist, alpha: 0.85 * alpha, zBias: -24 });
          addLabel('Atrito 180° → −30 J', [bx - 38, baseY + 28, 0], cor.resist, camera, alpha);
        }
      }

      // Barra 3D do trabalho acumulado ao fundo.
      const wVal = isPerp ? 0 : isResist ? -30 * s : 50 * s;
      const barH = Math.max(3, (Math.abs(wVal) / 50) * 46);
      const barCol = wVal < 0 ? cor.resist : wVal > 0 ? cor.vel : cor.guide;
      pushOrientedBox(items, ctx, camera, [82, baseY + 14, 22], UX, UY, UZ, 14, barH, 12,
        { top: barCol, front: barCol, side: shadeHex(barCol, -0.25) }, { alpha, zBias: 2 });
      addLabel(`W = ${wVal >= 0 ? '+' : ''}${wVal.toFixed(0)} J`, [82, baseY + 14 + barH + 12, 22], barCol, camera, alpha);
      hotspotAnchor = [bx + 14, baseY + 32, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. TEOREMA DA ENERGIA CINÉTICA (`teoremaEc`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      const { u, alpha } = resetCycle(localElapsed, still, 2.9, 0.9, 0.4, 0.72);
      pushBench(104, 34);
      const s = smoothStep(u);
      const braking = phase === 3 || (phase === 4 && scenario === 'alternate');
      const isInitial = phase === 0;
      const bx = isInitial ? -68 + s * 136 : braking ? -72 + (2 * s - s * s) * 124 : -72 + (0.42 * s + 0.58 * s * s) * 140;
      const ec = isInitial ? 24 : braking ? 24 * (1 - s) : 24 + 60 * s;
      const vNow = Math.sqrt(Math.max(0, (2 * ec) / 3));

      // Faixa de pista áspera na frenagem!
      if (braking || phase === 2) {
        pushOrientedBox(items, ctx, camera, [0, baseY + 0.4, 0], UX, UY, UZ, 176, 1.4, 32,
          { top: cor.resist, front: cor.resist, side: cor.resist }, { alpha: 0.35 * alpha, zBias: 16 });
      }

      const bV = pushOrientedBox(items, ctx, camera, [bx, baseY + 1, 0], UX, UY, UZ, 32, 26, 26, cor.blockB, { alpha, shininess: 0.48, zBias: -14 });
      registerBox(bV, camera);
      pushStamp(labels, ctx, camera, [bx, baseY + 14, 0], 26, '3 kg', cor.blockB.side, alpha);

      if (vNow > 0.3) {
        pushVectorArrow3D(items, ctx, camera, [bx, baseY + 34, 0], [bx + 14 + vNow * 6.2, baseY + 34, 0], cor.vel, { width: 3.6, alpha, zBias: -92 });
        addLabel(`v = ${vNow.toFixed(1).replace('.', ',')} m/s`, [bx + 26, baseY + 50, 0], cor.vel, camera, alpha);
      } else {
        addLabel('Parou (v = 0)', [bx, baseY + 46, 0], cor.resist, camera, alpha);
      }

      if (!isInitial) {
        if (braking) {
          pushVectorArrow3D(items, ctx, camera, [bx - 16, baseY + 10, 0], [bx - 52, baseY + 10, 0], cor.resist, { width: 3.8, alpha, zBias: -92 });
          addLabel('W_freio = −24 J', [bx - 36, baseY - 16, 0], cor.resist, camera, alpha);
        } else {
          pushVectorArrow3D(items, ctx, camera, [bx + 16, baseY + 14, 0], [bx + 64, baseY + 14, 0], cor.accent, { width: 3.8, alpha, zBias: -92 });
          if (phase === 2) {
            pushVectorArrow3D(items, ctx, camera, [bx - 16, baseY + 10, 0], [bx - 42, baseY + 10, 0], cor.resist, { width: 3.2, alpha, zBias: -92 });
            addLabel('+90 J − 30 J = +60 J', [bx + 12, baseY - 18, 0], cor.accent, camera, alpha);
          }
        }
      }

      // Colunas 3D vivas de Ec_i (24 J) e Ec_atual!
      const barY = baseY + 16;
      const hInit = (24 / 84) * 56;
      const hNow = Math.max(3, (ec / 84) * 56);
      pushOrientedBox(items, ctx, camera, [-74, barY, 24], UX, UY, UZ, 14, hInit, 12,
        { top: cor.area, front: cor.area, side: shadeHex(cor.area, -0.25) }, { alpha: 0.75 * alpha, zBias: 4 });
      pushOrientedBox(items, ctx, camera, [-52, barY, 24], UX, UY, UZ, 14, hNow, 12,
        { top: braking ? cor.resist : cor.vel, front: braking ? cor.resist : cor.vel, side: shadeHex(braking ? cor.resist : cor.vel, -0.25) }, { alpha, zBias: 4 });
      addLabel('Ec_i 24 J', [-74, barY + hInit + 12, 24], cor.area, camera, alpha);
      addLabel(`Ec ${ec.toFixed(0)} J`, [-52, barY + hNow + 12, 24], braking ? cor.resist : cor.vel, camera, alpha);
      hotspotAnchor = [bx, baseY + 28, 0];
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
