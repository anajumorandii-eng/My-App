import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import type { PhysicsWavesQuantumKey } from './physicsWavesQuantumChapters';
import type { PhysicsF36Metrics } from './physicsThermoModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  paintFloorGrid, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  shadeHex, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico do Bloco F6 (Ondulatória Complementar & Quântica):
 * - Conceitos Básicos: Transversal × Longitudinal (`ondaBasico`)
 * - Equação Fundamental v = λ·f e Refração (`eqOndulatoria`)
 * - Ondas Eletromagnéticas 3D (E ⊥ B ⊥ v) (`ondasEM`)
 * - Intensidade Sonora 1/r² e Decibéis (`intensidadeSonora`)
 * - Onda Estacionária: Harmônicos, Nós e Ventres (`ondaEstacionaria`)
 * - Física Quântica: Efeito Fotoelétrico (`fisicaQuantica`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; benchSide: string;
  fieldE: string; fieldB: string; wave: string; water: string;
  accent: string; green: string; violet: string; red: string; electron: string;
  guide: string; grid: string;
}> = {
  noite: {
    metal: '#8ea3be', metalDark: '#485b74', bench: '#2c4263', benchSide: '#1d2d47',
    fieldE: '#ff6f61', fieldB: '#66b8ff', wave: '#7ec8ff', water: '#3b8fe0',
    accent: '#f7c962', green: '#8ce3b6', violet: '#b97aff', red: '#ff5c5c', electron: '#70e0ff',
    guide: '#c9d7f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#404e60', bench: '#8598ad', benchSide: '#64778c',
    fieldE: '#c93326', fieldB: '#1c63b8', wave: '#1c63b8', water: '#347cc4',
    accent: '#b86c08', green: '#1e7a52', violet: '#6d30c4', red: '#c92a2a', electron: '#0e7490',
    guide: '#3a3026', grid: '#2a55a51c',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

/** Nível sonoro em decibéis: β = 10 · log10(I / 10⁻¹²). */
export const soundLevelDb = (intensityWm2: number) => 10 * Math.log10(intensityWm2 / 1e-12);

/** Energia cinética máxima (em unidades de 10⁻¹⁹ J) no efeito fotoelétrico. */
export const photoelectricEc19 = (photonE19: number, workFn19: number) => Math.max(0, photonE19 - workFn19);

export function physicsWavesQuantumMetricsAt(
  key: PhysicsWavesQuantumKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): PhysicsF36Metrics {
  const t = still ? 0.8 : elapsed;
  if (key === 'ondaBasico') {
    const isLong = phase === 2 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: t, secondaryValue: 3.0, tertiaryValue: isLong ? 0 : 90 };
  }
  if (key === 'eqOndulatoria') {
    const isDouble = phase === 1 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: t, secondaryValue: isDouble ? 2 : 4, tertiaryValue: 200 };
  }
  if (key === 'ondasEM') {
    const isX = phase === 4 && scenario === 'alternate';
    return { primaryCoord: t, secondaryValue: isX ? 0.1 : 500, tertiaryValue: 3e8 };
  }
  if (key === 'intensidadeSonora') {
    const isFar = phase === 1 || (phase === 4 && scenario === 'alternate');
    const I = isFar ? 2.5e-7 : 1e-6;
    return { primaryCoord: t, secondaryValue: soundLevelDb(I), tertiaryValue: isFar ? 20 : 10 };
  }
  if (key === 'ondaEstacionaria') {
    const isFund = phase === 4 && scenario === 'alternate';
    return { primaryCoord: t, secondaryValue: isFund ? 3.0 : 1.0, tertiaryValue: isFund ? 1 : 3 };
  }
  // fisicaQuantica
  const isRed = phase === 1 || (phase === 4 && scenario === 'alternate');
  return { primaryCoord: t, secondaryValue: isRed ? 0 : photoelectricEc19(5.3, 3.2), tertiaryValue: isRed ? 0 : 1 };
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

export function makePhysicsWavesQuantumPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: PhysicsWavesQuantumKey,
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
    const t = still ? 0.85 : localElapsed;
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

    const baseY = -52;
    const camera: Camera3D = fitCamera(stage, [[-106, -64, -44], [106, -64, 44], [-106, 74, 44], [106, 74, -44]], rot, tilt, zoom);
    let hotspotAnchor: Vec3 = [0, 12, 0];

    const pushFloor = (halfW = 98) => {
      paintFloorGrid(ctx, camera, { xMin: -halfW - 14, xMax: halfW + 14, zMin: -38, zMax: 38, y: baseY }, cor.grid);
    };

    // ─────────────────────────────────────────────────────────────────────────
    // 1. CONCEITOS BÁSICOS DE ONDULATÓRIA (`ondaBasico`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'ondaBasico') {
      pushFloor(100);
      const isLong = phase === 2 || (phase === 4 && scenario === 'alternate');

      if (isLong) {
        // Onda longitudinal 3D: 22 anéis/esferas oscilando paralelamente ao eixo x (compressões/rarefações)!
        for (let i = 0; i < 22; i++) {
          const x0 = -84 + i * 8;
          const dx = Math.sin(i * 0.65 - t * 4.2) * 5.4;
          const isMark = i === 10;
          const dense = Math.cos(i * 0.65 - t * 4.2) < -0.3;
          pushSphere3D(items, ctx, camera, [x0 + dx, 8, 0], isMark ? 9 : 6.2,
            isMark ? cor.accent : dense ? cor.fieldE : cor.wave, { glowColor: isMark ? cor.accent : undefined, zBias: -14 });
        }
        pushVectorArrow3D(items, ctx, camera, [-32, 34, 0], [32, 34, 0], cor.green, { width: 3.4, zBias: -90 });
        addLabel('Compressão e rarefação (som)', [0, 48, 0], cor.green, camera);
        addLabel('Conta vai e volta no lugar', [0, -22, 0], cor.accent, camera);
        registerBox([[-86, -12, -14], [86, 40, 14]], camera);
        hotspotAnchor = [0, 18, 0];
      } else {
        // Corda 3D transversal: 28 contas + conta dourada central subindo/descendo no mesmo x!
        const pts: Vec3[] = [];
        for (let i = 0; i <= 28; i++) {
          const x = -86 + (i / 28) * 172;
          const y = 8 + Math.sin(x * 0.095 - t * 4.0) * 28;
          pts.push([x, y, 0]);
          if (i % 2 === 0) {
            const isMark = i === 14;
            pushSphere3D(items, ctx, camera, [x, y, 0], isMark ? 8.5 : 4.2, isMark ? cor.accent : cor.wave, { glowColor: isMark ? cor.accent : undefined, zBias: -16 });
          }
        }
        pushPolyline3D(items, ctx, camera, pts, cor.wave, { width: 3.6, zBias: -12 });
        pushPolyline3D(items, ctx, camera, [[-86, 8, 0], [86, 8, 0]], cor.guide, { width: 1.3, dashed: true, zBias: 4 });
        // Linha vertical guia provando que a conta central x = 0 NUNCA avança horizontalmente!
        pushPolyline3D(items, ctx, camera, [[0, -24, 0], [0, 42, 0]], cor.accent, { width: 1.8, dashed: true, zBias: -4 });
        if (phase === 1) {
          pushPolyline3D(items, ctx, camera, [[-34, 44, 0], [32, 44, 0]], cor.green, { width: 2.6, zBias: -80 });
          addLabel('λ = 15 cm (crista a crista)', [0, 56, 0], cor.green, camera);
        } else {
          pushVectorArrow3D(items, ctx, camera, [-32, 46, 0], [34, 46, 0], cor.green, { width: 3.4, zBias: -90 });
          addLabel('Energia avança →', [0, 60, 0], cor.green, camera);
          addLabel('Matéria só sobe/desce', [0, -32, 0], cor.accent, camera);
        }
        registerBox([[-86, -24, -12], [86, 48, 12]], camera);
        hotspotAnchor = [0, 8 + Math.sin(-t * 4.0) * 28, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. EQUAÇÃO FUNDAMENTAL v = λ·f E REFRAÇÃO (`eqOndulatoria`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'eqOndulatoria') {
      pushFloor(100);
      const isRefract = phase === 2 || phase === 3;
      const isDouble = phase === 1 || (phase === 4 && scenario === 'alternate');

      if (isRefract) {
        // Fronteira ar → água em x = -6: frequência fixa, mas λ estica abruptamente na água!
        pushShadedFace(items, ctx, camera, [[-6, -30, -24], [90, -30, -24], [90, 48, -24], [-6, 48, -24]],
          cor.water, { alpha: 0.2, strokeColor: cor.water, zBias: 6 });
        pushPolyline3D(items, ctx, camera, [[-6, -30, 0], [-6, 48, 0]], cor.accent, { width: 2.2, dashed: true, zBias: -4 });
        const pts: Vec3[] = [];
        let phaseAcc = 0;
        for (let i = 0; i <= 48; i++) {
          const x = -88 + (i / 48) * 176;
          const stepK = x < -6 ? 0.16 : 0.065; // λ estica na água (som mais rápido!)
          phaseAcc += stepK * (176 / 48);
          pts.push([x, 10 + Math.sin(phaseAcc - t * 4.5) * 24, 0]);
        }
        pushPolyline3D(items, ctx, camera, pts, cor.wave, { width: 3.8, zBias: -14 });
        addLabel('Ar (340 m/s · λ curto)', [-50, 52, 0], cor.guide, camera);
        addLabel('Água (1.500 m/s · λ longo!)', [44, 52, 0], cor.water, camera);
        addLabel('f = 500 Hz não muda!', [0, -36, 0], cor.accent, camera);
        registerBox([[-88, -28, -20], [90, 50, 20]], camera);
        hotspotAnchor = [-6, 20, 0];
      } else {
        // Mesmo meio (v = 200 m/s): 50 Hz (λ = 4 m) × 100 Hz (λ = 2 m)!
        const freqK = isDouble ? 0.15 : 0.075;
        const speedW = isDouble ? 6.4 : 3.2; // v = speedW / freqK = constante!!
        const pts: Vec3[] = [];
        for (let i = 0; i <= 44; i++) {
          const x = -88 + (i / 44) * 176;
          pts.push([x, 8 + Math.sin(x * freqK - t * speedW) * 26, 0]);
        }
        pushPolyline3D(items, ctx, camera, pts, isDouble ? cor.accent : cor.wave, { width: 4, zBias: -14 });
        pushPolyline3D(items, ctx, camera, [[-88, 8, 0], [88, 8, 0]], cor.guide, { width: 1.3, dashed: true, zBias: 4 });
        addLabel(isDouble ? '100 Hz · λ = 2 m (v = 200 m/s)' : '50 Hz · λ = 4 m (v = 200 m/s)', [0, 52, 0], isDouble ? cor.accent : cor.wave, camera);
        registerBox([[-88, -22, -12], [88, 42, 12]], camera);
        hotspotAnchor = [0, 22, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. ONDAS ELETROMAGNÉTICAS 3D: E ⊥ B ⊥ v (`ondasEM`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'ondasEM') {
      pushFloor(102);
      const isX = phase === 4 && scenario === 'alternate';
      const freqK = isX ? 0.17 : 0.078;
      const omega = isX ? 7.0 : 3.2; // mesma velocidade c = omega / freqK!
      const amp = 32;

      // Eixo de propagação central + seta da velocidade c!
      pushVectorArrow3D(items, ctx, camera, [-90, 8, 0], [92, 8, 0], cor.accent, { width: 2.4, zBias: 2 });

      const ePts: Vec3[] = [];
      const bPts: Vec3[] = [];
      const nSeg = 36;
      for (let i = 0; i <= nSeg; i++) {
        const x = -84 + (i / nSeg) * 168;
        const val = Math.sin(x * freqK - t * omega) * amp;
        ePts.push([x, 8 + val, 0]);       // Campo E oscila na VERTICAL (eixo Y)!
        bPts.push([x, 8, val]);           // Campo B oscila na HORIZONTAL (eixo Z), a 90° de E!
        if (i % 2 === 0 && Math.abs(val) > 5) {
          pushVectorArrow3D(items, ctx, camera, [x, 8, 0], [x, 8 + val, 0], cor.fieldE, { width: 2.2, headSize: 7, zBias: -14 });
          pushVectorArrow3D(items, ctx, camera, [x, 8, 0], [x, 8, val], cor.fieldB, { width: 2.2, headSize: 7, zBias: -14 });
        }
      }
      pushPolyline3D(items, ctx, camera, ePts, cor.fieldE, { width: 3.4, zBias: -18 });
      pushPolyline3D(items, ctx, camera, bPts, cor.fieldB, { width: 3.4, zBias: -18 });
      addLabel('Campo Elétrico E (vertical)', [-36, 54, 0], cor.fieldE, camera);
      addLabel('Campo Magnético B (90°)', [38, -28, 22], cor.fieldB, camera);
      addLabel(isX ? 'Raios X · c = 3×10⁸ m/s' : 'λ = 500 nm · c = 3×10⁸ m/s', [0, -44, 0], cor.green, camera);
      registerBox([[-86, -34, -34], [86, 46, 34]], camera);
      hotspotAnchor = [0, 32, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. INTENSIDADE SONORA 1/r² E DECIBÉIS (`intensidadeSonora`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'intensidadeSonora') {
      pushFloor(102);
      const isFar = phase === 1 || (phase === 4 && scenario === 'alternate');
      const src: Vec3 = [-78, 8, 0];
      pushSphere3D(items, ctx, camera, src, 11, cor.accent, { glowColor: cor.accent, zBias: -18 });

      // Frentes sonoras esféricas expandindo da fonte à esquerda!
      for (let i = 0; i < 4; i++) {
        const rad = 22 + (((t * 28 + i * 38) % 150));
        const arcPts: Vec3[] = [];
        for (let j = -5; j <= 5; j++) {
          const a = j * 0.1;
          arcPts.push([src[0] + Math.cos(a) * rad, src[1] + Math.sin(a) * rad, 0]);
        }
        pushPolyline3D(items, ctx, camera, arcPts, cor.wave, { width: 2.2, alpha: Math.max(0.15, 1 - rad / 160), zBias: -10 });
      }

      // Cone de raios + painel de área A em r = 10 m e painel 4A (2×2) em 2r = 20 m!
      const x1 = -16, h1 = 16;
      const x2 = 46, h2 = 32;
      pushPolyline3D(items, ctx, camera, [src, [x2, 8 + h2, -h2]], cor.guide, { width: 1.2, dashed: true, zBias: 4 });
      pushPolyline3D(items, ctx, camera, [src, [x2, 8 - h2, h2]], cor.guide, { width: 1.2, dashed: true, zBias: 4 });
      pushShadedFace(items, ctx, camera, [[x1, 8 - h1, -h1], [x1, 8 + h1, -h1], [x1, 8 + h1, h1], [x1, 8 - h1, h1]],
        cor.green, { alpha: isFar ? 0.25 : 0.6, strokeColor: cor.green, zBias: -16 });
      pushShadedFace(items, ctx, camera, [[x2, 8 - h2, -h2], [x2, 8 + h2, -h2], [x2, 8 + h2, h2], [x2, 8 - h2, h2]],
        cor.fieldE, { alpha: isFar ? 0.55 : 0.22, strokeColor: cor.fieldE, zBias: -14 });
      // Grade 2×2 no painel 2r provando 4× a área!
      pushPolyline3D(items, ctx, camera, [[x2, 8, -h2], [x2, 8, h2]], cor.fieldE, { width: 1.6, zBias: -18 });
      pushPolyline3D(items, ctx, camera, [[x2, 8 - h2, 0], [x2, 8 + h2, 0]], cor.fieldE, { width: 1.6, zBias: -18 });

      addLabel('r = 10 m (A · 60 dB)', [x1, 8 + h1 + 18, 0], cor.green, camera);
      addLabel('2r = 20 m (4A · I/4 · 54 dB)', [x2 + 4, 8 + h2 + 16, 0], cor.fieldE, camera);
      registerBox([[-86, -32, -32], [76, 52, 32]], camera);
      hotspotAnchor = isFar ? [x2, 8 + h2, 0] : [x1, 8 + h1, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. ONDA ESTACIONÁRIA (`ondaEstacionaria`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'ondaEstacionaria') {
      pushFloor(102);
      const nHarm = phase === 4 && scenario === 'alternate' ? 1 : 3;
      const xL = -82, xR = 82;
      // Dois postes fixos nas extremidades (nós obrigatórios!).
      pushOrientedBox(items, ctx, camera, [xL, baseY, 0], UX, UY, UZ, 8, 72, 14, { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -4 });
      pushOrientedBox(items, ctx, camera, [xR, baseY, 0], UX, UY, UZ, 8, 72, 14, { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -4 });

      const envUp: Vec3[] = [];
      const envDn: Vec3[] = [];
      const livePts: Vec3[] = [];
      const cosT = Math.cos(t * 4.5);
      for (let i = 0; i <= 42; i++) {
        const f = i / 42;
        const x = xL + f * (xR - xL);
        const s = Math.sin(nHarm * Math.PI * f);
        envUp.push([x, 10 + Math.abs(s) * 32, 0]);
        envDn.push([x, 10 - Math.abs(s) * 32, 0]);
        livePts.push([x, 10 + s * cosT * 32, 0]);
      }
      pushPolyline3D(items, ctx, camera, envUp, cor.guide, { width: 1.4, dashed: true, alpha: 0.55, zBias: -6 });
      pushPolyline3D(items, ctx, camera, envDn, cor.guide, { width: 1.4, dashed: true, alpha: 0.55, zBias: -6 });
      pushPolyline3D(items, ctx, camera, livePts, cor.wave, { width: 4.4, zBias: -18 });

      // Nós dourados perfeitamente imóveis!
      for (let k = 0; k <= nHarm; k++) {
        const nx = xL + (k / nHarm) * (xR - xL);
        pushSphere3D(items, ctx, camera, [nx, 10, -2], 6.4, cor.accent, { glowColor: cor.accent, zBias: -24 });
      }
      addLabel(nHarm === 3 ? '3 ventres (L = 1,5 m → λ = 1,0 m)' : '1 ventre (L = 1,5 m → λ = 3,0 m)', [0, 56, 0], cor.wave, camera);
      addLabel('Nós imóveis (amplitude = 0)', [0, -34, 0], cor.accent, camera);
      registerBox([[xL - 6, baseY, -12], [xR + 6, 52, 12]], camera);
      hotspotAnchor = [0, 10 + Math.sin(nHarm * Math.PI * 0.5) * cosT * 32, 0];
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 6. FÍSICA QUÂNTICA: EFEITO FOTOELÉTRICO (`fisicaQuantica`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      pushFloor(100);
      paintGroundShadow(ctx, camera, [[-76, baseY, -28], [76, baseY, -28], [76, baseY, 28], [-76, baseY, 28]], tema);
      const isRed = phase === 1 || (phase === 4 && scenario === 'alternate');
      const photonCol = isRed ? cor.red : cor.violet;

      // Placa metálica 3D emissora à esquerda e placa coletora à direita!
      pushOrientedBox(items, ctx, camera, [-46, baseY + 6, 0], UX, UY, UZ, 10, 68, 44,
        { top: cor.metal, front: shadeHex(cor.metal, -0.15), side: cor.metalDark }, { shininess: 0.72, zBias: -10 });
      pushOrientedBox(items, ctx, camera, [68, baseY + 6, 0], UX, UY, UZ, 10, 68, 44,
        { top: cor.bench, front: cor.metalDark, side: cor.metalDark }, { zBias: -10 });

      // Fótons incidindo em diagonal sobre a placa metálica!
      const nPhot = isRed || phase === 3 ? 7 : 5;
      for (let i = 0; i < nPhot; i++) {
        const f = ((t * 0.8 + i / nPhot) % 1);
        const px = -92 + f * 48;
        const py = baseY + 86 - f * (34 + (i % 3) * 14);
        pushSphere3D(items, ctx, camera, [px, py, ((i % 3) - 1) * 10], 5.4, photonCol, { glowColor: photonCol, zBias: -24 });
        pushPolyline3D(items, ctx, camera, [[px - 10, py + 7, ((i % 3) - 1) * 10], [px, py, ((i % 3) - 1) * 10]], photonCol, { width: 2.2, zBias: -22 });
      }

      // Elétrons ejetados da placa metálica SOMENTE quando f > f₀ (luz violeta)!
      if (!isRed) {
        const nElec = phase === 3 ? 6 : 4;
        for (let i = 0; i < nElec; i++) {
          const f = ((t * 0.95 + i / nElec) % 1);
          const ex = -38 + f * 100;
          const ey = baseY + 24 + (i % 3) * 18;
          pushSphere3D(items, ctx, camera, [ex, ey, ((i % 2) - 0.5) * 14], 5.6, cor.electron, { glowColor: cor.electron, zBias: -26 });
          pushVectorArrow3D(items, ctx, camera, [ex - 14, ey, 0], [ex - 2, ey, 0], cor.electron, { width: 2.4, headSize: 7, zBias: -24 });
        }
        addLabel('Violeta (f > f₀): ejeta e⁻!', [12, baseY + 84, 0], cor.electron, camera);
        addLabel('Ec = 2,1×10⁻¹⁹ J', [14, baseY + 6, 0], cor.green, camera);
      } else {
        addLabel('Vermelho (f < f₀): 0 elétrons!', [12, baseY + 84, 0], cor.red, camera);
        addLabel('Fótons abaixo de φ', [14, baseY + 28, 0], cor.red, camera);
      }
      registerBox([[-90, baseY, -24], [76, baseY + 82, 24]], camera);
      hotspotAnchor = [-42, baseY + 46, 0];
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
