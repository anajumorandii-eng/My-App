import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryStructureKey } from './chemistryStructureChapters';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  shadeHex, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Química pura e renderizador 3D volumétrico do Bloco Q1:
 * - Evolução dos Modelos Atômicos (`modelosAtomicos`)
 * - Organização da Tabela Periódica (`tabelaPeriodica`)
 * - Radioatividade e Meia-Vida (`radioatividade`)
 * - Ligações Químicas e Alotropia do Carbono (`ligacoesAlotropia`)
 * - Polaridade de Ligações e Moléculas (`polaridade`)
 * - Interações Intermoleculares (`intermoleculares`)
 */

export interface ChemistryQ14Metrics {
  /** Coordenada ou progresso que varia continuamente no tempo. */
  primaryCoord: number;
  /** Grandeza principal canônica (raio pm, massa restante g, PE °C, ΔG kJ, etc.). */
  secondaryValue: number;
  /** Grandeza secundária (Z, fator i, ΔH, etc.). */
  tertiaryValue: number;
}

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; bench: string; benchSide: string;
  proton: string; neutron: string; electron: string; photon: string;
  carbon: string; oxygen: string; hydrogen: string; chlorine: string; sulfur: string; sodium: string;
  bond: string; hbond: string; dipole: string; accent: string; green: string; guide: string; grid: string;
}> = {
  noite: {
    metal: '#8ea3be', metalDark: '#485b74', bench: '#2c3d57', benchSide: '#1c293d',
    proton: '#ef6a60', neutron: '#90a4ba', electron: '#6bc4ff', photon: '#ffd166',
    carbon: '#5a687a', oxygen: '#e85d56', hydrogen: '#e8eef5', chlorine: '#56c289', sulfur: '#e8c44d', sodium: '#9b7be8',
    bond: '#b8c8dc', hbond: '#74d1ff', dipole: '#f7c962', accent: '#f7c962', green: '#7ee0ae', guide: '#c9d7f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#404e60', bench: '#8a9aad', benchSide: '#68798c',
    proton: '#c9382e', neutron: '#697c91', electron: '#1b6fc2', photon: '#c97d06',
    carbon: '#3f4b59', oxygen: '#c9342c', hydrogen: '#d8e0e8', chlorine: '#238a57', sulfur: '#b88b0e', sodium: '#6d4bc4',
    bond: '#5e6d7e', hbond: '#1875b8', dipole: '#b86c08', accent: '#b86c08', green: '#1e7a52', guide: '#3a3026', grid: '#2a55a51c',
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

/** Massa radioativa restante após k meias-vidas: m = m0 / 2^k. */
export const radioactiveRemainingG = (m0: number, elapsedDays: number, halfLifeDays: number) =>
  m0 / Math.pow(2, elapsedDays / halfLifeDays);

export function chemistryStructureMetricsAt(
  key: ChemistryStructureKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still, 2.9, 0.85, 0.4, 0.72);
  if (key === 'modelosAtomicos') {
    const isBohr = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isBohr ? 3 : 99.99, tertiaryValue: isBohr ? 2 : 1 };
  }
  if (key === 'tabelaPeriodica') {
    const isCl = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: isCl ? 99 : 186, tertiaryValue: isCl ? 17 : 11 };
  }
  if (key === 'radioatividade') {
    if (phase === 3) {
      const days = u * 24;
      return { primaryCoord: days, secondaryValue: radioactiveRemainingG(80, days, 8), tertiaryValue: 8 };
    }
    const isGamma = phase === 2 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isGamma ? 3 : 1, tertiaryValue: isGamma ? 0 : 4 };
  }
  if (key === 'ligacoesAlotropia') {
    const isGraphite = phase === 4 && scenario === 'alternate';
    return { primaryCoord: u, secondaryValue: isGraphite ? 1 : 0, tertiaryValue: isGraphite ? 3 : 4 };
  }
  if (key === 'polaridade') {
    const isPolar = phase === 0 || phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: isPolar ? 1 : 0, tertiaryValue: phase === 2 ? 4 : 2 };
  }
  // intermoleculares
  const isH2S = phase === 1 || (phase === 4 && scenario === 'alternate');
  return { primaryCoord: u, secondaryValue: isH2S ? -60 : 100, tertiaryValue: isH2S ? 34 : 18 };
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

function pushOrbitRing(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  center: Vec3, radius: number, color: string, tiltZ = 0, alpha = 0.55,
) {
  const pts: Vec3[] = [];
  const segs = 28;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius * Math.cos(tiltZ);
    const z = Math.sin(a) * radius * Math.sin(tiltZ);
    pts.push([center[0] + x, center[1] + y, center[2] + z]);
  }
  pushPolyline3D(items, ctx, camera, pts, color, { width: 1.5, alpha, zBias: 4 });
}

export function makeChemistryStructurePainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: ChemistryStructureKey,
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
    const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.25) * 0.08);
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

    let camera: Camera3D = fitCamera(stage, [[-98, -68, -48], [98, -68, 48], [-98, 72, 48], [98, 72, -48]], rot, tilt, zoom);
    let hotspotAnchor: Vec3 = [0, 12, 0];

    // ─────────────────────────────────────────────────────────────────────────
    // 1. MODELOS ATÔMICOS (`modelosAtomicos`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'modelosAtomicos') {
      const t = still ? 0.65 : localElapsed;
      if (phase === 0) {
        // Dalton: esfera maciça pulsando suavemente.
        const pulse = Math.sin(t * 2) * 2.5;
        pushSphere3D(items, ctx, camera, [0, 0, 0], 42 + pulse, cor.carbon, { zBias: -10 });
        registerBox([[-44, -44, -44], [44, 44, 44]], camera);
        addLabel('Esfera maciça e indivisível', [0, -56, 0], cor.guide, camera);
        hotspotAnchor = [22, 24, 0];
      } else if (phase === 1) {
        // Thomson: esfera positiva translúcida + elétrons negativos incrustados orbitando devagar!
        pushSphere3D(items, ctx, camera, [0, 0, 0], 44, cor.proton, { alpha: 0.35, glowColor: cor.proton, zBias: 4 });
        const offs: Vec3[] = [[24, 16, 12], [-22, 20, -14], [18, -22, -12], [-24, -14, 18], [0, 28, -4], [4, -26, 16]];
        offs.forEach((o, i) => {
          const ang = t * 0.7 + i;
          const x = o[0] * Math.cos(ang * 0.3) - o[2] * Math.sin(ang * 0.3);
          const z = o[0] * Math.sin(ang * 0.3) + o[2] * Math.cos(ang * 0.3);
          pushSphere3D(items, ctx, camera, [x, o[1], z], 7.5, cor.electron, { glowColor: cor.electron, zBias: -14 });
        });
        registerBox([[-46, -46, -46], [46, 46, 46]], camera);
        addLabel('Massa + com elétrons −', [0, -56, 0], cor.electron, camera);
        hotspotAnchor = [24, 22, 0];
      } else if (phase === 2 || (phase === 4 && scenario === 'primary')) {
        // Rutherford: folha de ouro + núcleo denso pequeno + feixes α passando reto e 1 rebatendo!
        pushShadedFace(items, ctx, camera, [[0, -56, -40], [0, 56, -40], [0, 56, 40], [0, -56, 40]],
          cor.photon, { alpha: 0.16, strokeColor: cor.photon, zBias: 6 });
        pushSphere3D(items, ctx, camera, [0, 0, 0], 9.5, cor.proton, { glowColor: cor.proton, zBias: -16 });
        pushOrbitRing(items, ctx, camera, [0, 0, 0], 48, cor.electron, 0.35, 0.25);

        const lanes = [-36, -18, 0, 18, 36];
        lanes.forEach((ly, idx) => {
          const f = ((t * 0.55 + idx * 0.19) % 1);
          let px: number, py: number;
          if (ly === 0) {
            // Partícula que mira o núcleo rebate para trás e para cima!
            if (f < 0.48) {
              px = -86 + (f / 0.48) * 70;
              py = 0;
            } else {
              const b = (f - 0.48) / 0.52;
              px = -16 - b * 68;
              py = b * 44;
            }
          } else {
            px = -86 + f * 172;
            py = ly + (Math.abs(ly) === 18 && f > 0.5 ? Math.sign(ly) * (f - 0.5) * 18 : 0);
          }
          pushSphere3D(items, ctx, camera, [px, py, 0], 5.2, ly === 0 ? cor.photon : cor.green, { glowColor: ly === 0 ? cor.photon : undefined, zBias: -20 });
          pushPolyline3D(items, ctx, camera, [[px - 14, py, 0], [px, py, 0]], ly === 0 ? cor.photon : cor.green, { width: 2, alpha: 0.65, zBias: -18 });
        });
        registerBox([[-76, -48, -20], [76, 48, 20]], camera);
        addLabel('Núcleo + (rebate α)', [14, -18, 0], cor.proton, camera);
        addLabel('99,99% passam no vazio', [44, 44, 0], cor.green, camera);
        hotspotAnchor = [0, 8, 0];
      } else {
        // Bohr: 3 camadas quantizadas + elétron saltando de n=3 para n=2 liberando fóton!
        const { u } = resetCycle(localElapsed, still, 3.0, 0.8, 0.35, 0.68);
        pushSphere3D(items, ctx, camera, [0, 0, 0], 11, cor.proton, { glowColor: cor.proton, zBias: -14 });
        const radii = [24, 44, 64];
        radii.forEach((r, i) => pushOrbitRing(items, ctx, camera, [0, 0, 0], r, cor.electron, 0.15, i === 2 ? 0.7 : 0.45));
        const jump = u > 0.35 ? smoothStep((u - 0.35) / 0.25) : 0;
        const rNow = 64 - jump * 20;
        const ang = (still ? 0.5 : t * 1.9);
        const ex = Math.cos(ang) * rNow, ey = Math.sin(ang) * rNow;
        pushSphere3D(items, ctx, camera, [ex, ey, 0], 7.5, cor.electron, { glowColor: cor.electron, zBias: -22 });
        // Outro elétron na camada n=1.
        pushSphere3D(items, ctx, camera, [Math.cos(-ang * 1.4) * 24, Math.sin(-ang * 1.4) * 24, 0], 6.5, cor.electron, { zBias: -18 });
        if (jump > 0.25) {
          const pf = Math.min(1, (u - 0.42) / 0.55);
          const px = 38 + pf * 48, py = 24 + pf * 28;
          pushVectorArrow3D(items, ctx, camera, [36, 22, 0], [px, py, 0], cor.photon, { width: 3.6, zBias: -92 });
          pushSphere3D(items, ctx, camera, [px, py, 0], 6.5, cor.photon, { glowColor: cor.photon, zBias: -24 });
          addLabel('Fóton emitido (ΔE)', [px - 6, py + 18, 0], cor.photon, camera);
        }
        registerBox([[-66, -66, -12], [66, 66, 12]], camera);
        addLabel('n = 3 → n = 2', [-54, 46, 0], cor.electron, camera);
        hotspotAnchor = [ex, ey, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. TABELA PERIÓDICA (`tabelaPeriodica`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'tabelaPeriodica') {
      const t = still ? 0.8 : localElapsed;
      const drawAtom = (cx: number, rOuter: number, zNum: number, sym: string, col: string, ejecting = false) => {
        pushSphere3D(items, ctx, camera, [cx, 0, 0], 10 + (zNum - 11) * 0.4, col, { glowColor: col, zBias: -14 });
        [rOuter * 0.42, rOuter * 0.72, rOuter].forEach((r, idx) => {
          pushOrbitRing(items, ctx, camera, [cx, 0, 0], r, cor.electron, 0.2, 0.5);
          const count = idx === 0 ? 2 : idx === 1 ? 4 : (zNum === 11 ? 1 : 7);
          for (let i = 0; i < count; i++) {
            const a = t * (1.2 - idx * 0.25) + (i * Math.PI * 2) / count;
            const pull = ejecting && idx === 2 && i === 0 ? ((t * 0.45) % 1) * 34 : 0;
            pushSphere3D(items, ctx, camera, [cx + Math.cos(a) * (r + pull), Math.sin(a) * (r + pull), 0], 4.4, cor.electron, { glowColor: pull > 4 ? cor.photon : undefined, zBias: -18 });
          }
        });
        addLabel(`${sym} (Z=${zNum})`, [cx, -rOuter - 16, 0], col, camera);
      };

      if (phase === 4) {
        const isCl = scenario === 'alternate';
        drawAtom(0, isCl ? 38 : 66, isCl ? 17 : 11, isCl ? 'Cl · 99 pm' : 'Na · 186 pm', isCl ? cor.chlorine : cor.sodium, !isCl);
        if (isCl) {
          // Setas apontando para o centro mostrando contração pela carga +17!
          for (const dir of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            pushVectorArrow3D(items, ctx, camera, [dir[0] * 60, dir[1] * 60, 0], [dir[0] * 40, dir[1] * 40, 0], cor.chlorine, { width: 3, zBias: -90 });
          }
          addLabel('+17 prótons contraem', [0, 70, 0], cor.chlorine, camera);
        } else {
          addLabel('+11 prótons: camada aberta', [0, 74, 0], cor.sodium, camera);
        }
        registerBox([[-66, -66, -12], [66, 66, 12]], camera);
        hotspotAnchor = [0, isCl ? 38 : 62, 0];
      } else {
        // Na à esquerda (raio grande 56) × Cl à direita (raio compacto 34) lado a lado!
        drawAtom(-44, 54, 11, 'Na · 186 pm', cor.sodium, phase === 2);
        drawAtom(54, 34, 17, 'Cl · 99 pm', cor.chlorine, false);
        registerBox([[-96, -56, -12], [90, 56, 12]], camera);
        if (phase === 3) {
          pushVectorArrow3D(items, ctx, camera, [-8, 12, 0], [28, 12, 0], cor.dipole, { width: 4, zBias: -92 });
          addLabel('Cl puxa e⁻ (3,16 vs 0,93)', [10, 32, 0], cor.dipole, camera);
        } else {
          pushVectorArrow3D(items, ctx, camera, [40, 50, 0], [-20, 50, 0], cor.accent, { width: 3.4, zBias: -92 });
          addLabel('Raio cresce ← no período', [10, 66, 0], cor.accent, camera);
        }
        hotspotAnchor = [54, 32, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. RADIOATIVIDADE E MEIA-VIDA (`radioatividade`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'radioatividade') {
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      if (phase === 3) {
        // Meia-vida: grade 4×4 (16 núcleos = 80 g) decaindo em 3 meias-vidas (80 → 40 → 20 → 10 g)!
        const days = u * 24;
        const activeCount = Math.max(2, Math.round((radioactiveRemainingG(80, days, 8) / 80) * 16));
        for (let r = 0; r < 4; r++) {
          for (let cIdx = 0; cIdx < 4; cIdx++) {
            const idx = r * 4 + cIdx;
            const active = idx < activeCount;
            const x = -72 + cIdx * 22;
            const y = 32 - r * 22;
            pushSphere3D(items, ctx, camera, [x, y, 0], active ? 8.2 : 6.4, active ? cor.proton : cor.neutron, {
              glowColor: active ? cor.photon : undefined, alpha: active ? 1 : 0.45, zBias: -14,
            });
          }
        }
        // Barras de decaimento à direita (80, 40, 20, 10 g).
        const masses = [80, 40, 20, 10];
        masses.forEach((m, i) => {
          const reached = days >= i * 8 - 0.5;
          const bh = (m / 80) * 64;
          const bx = 26 + i * 20;
          pushOrientedBox(items, ctx, camera, [bx, -36, 0], UX, UY, UZ, 13, bh, 12,
            { top: reached ? cor.photon : cor.metalDark, front: reached ? cor.proton : cor.metalDark, side: cor.metalDark },
            { alpha: reached ? 1 : 0.35, zBias: -6 });
          addLabel(`${m}g`, [bx, -36 + bh + 12, 0], reached ? cor.photon : cor.guide, camera);
        });
        registerBox([[-80, -40, -12], [90, 42, 12]], camera);
        addLabel(`t = ${days.toFixed(0)} dias (${(days / 8).toFixed(1).replace('.', ',')} t½)`, [-40, -52, 0], cor.accent, camera);
        hotspotAnchor = [46, 10, 0];
      } else if (phase === 4) {
        // Barreiras de penetração 3D: Papel (-24), Alumínio (18), Chumbo (62)!
        const isGamma = scenario === 'alternate';
        const baseY = -44;
        paintFloorGrid(ctx, camera, { xMin: -96, xMax: 96, zMin: -34, zMax: 34, y: baseY }, cor.grid);
        pushOrientedBox(items, ctx, camera, [-24, baseY, 0], UX, UY, UZ, 4, 68, 42, { top: '#ebe4d6', front: '#d8cfc0', side: '#bfb4a2' }, { zBias: -4 });
        pushOrientedBox(items, ctx, camera, [18, baseY, 0], UX, UY, UZ, 8, 68, 42, { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -4 });
        pushOrientedBox(items, ctx, camera, [64, baseY, 0], UX, UY, UZ, 22, 68, 42, { top: '#5a6270', front: '#3c434f', side: '#292e38' }, { zBias: -4 });
        addLabel('Papel', [-24, baseY + 78, 0], cor.guide, camera);
        addLabel('Alumínio', [18, baseY + 78, 0], cor.metal, camera);
        addLabel('Chumbo', [64, baseY + 78, 0], cor.guide, camera);

        const xEnd = isGamma ? 54 : -28;
        const px = -86 + smoothStep(u) * (xEnd - -86);
        if (isGamma) {
          const pts: Vec3[] = [];
          for (let i = 0; i <= 24; i++) {
            const x = -86 + (i / 24) * (px - -86);
            pts.push([x, baseY + 34 + Math.sin(x * 0.35 - localElapsed * 10) * 6, -4]);
          }
          pushPolyline3D(items, ctx, camera, pts, cor.photon, { width: 3.4, alpha, zBias: -30 });
          pushSphere3D(items, ctx, camera, [px, baseY + 34, -4], 6, cor.photon, { glowColor: cor.photon, alpha, zBias: -32 });
          addLabel('Gama (γ) → só o chumbo barra', [10, baseY - 14, 0], cor.photon, camera);
        } else {
          pushSphere3D(items, ctx, camera, [px, baseY + 34, -4], 8, cor.proton, { glowColor: cor.proton, alpha, zBias: -30 });
          pushSphere3D(items, ctx, camera, [px - 6, baseY + 38, -2], 6.5, cor.neutron, { alpha, zBias: -28 });
          addLabel('Alfa (α) para no papel', [-48, baseY - 14, 0], cor.proton, camera);
        }
        registerBox([[-80, baseY, -20], [76, baseY + 70, 20]], camera);
        hotspotAnchor = [isGamma ? 64 : -24, baseY + 36, 0];
      } else {
        // Etapas 1, 2, 3: Núcleo instável emitindo Alfa (2p+2n), Beta (elétron) ou Gama (onda)!
        const nucPos: Vec3 = [-42, 0, 0];
        const offs: Vec3[] = [[-8, 6, 4], [6, 8, -4], [-4, -8, 5], [8, -6, -5], [0, 2, 10], [-10, -2, -6], [2, -2, -10]];
        offs.forEach((o, i) => pushSphere3D(items, ctx, camera, [nucPos[0] + o[0], nucPos[1] + o[1], o[2]], 8, i % 2 === 0 ? cor.proton : cor.neutron, { zBias: -14 }));
        const sx = -26 + smoothStep(u) * 108;
        if (phase === 0) {
          pushSphere3D(items, ctx, camera, [sx - 5, 4, 2], 7.2, cor.proton, { glowColor: cor.proton, alpha, zBias: -20 });
          pushSphere3D(items, ctx, camera, [sx + 5, -4, -2], 7.2, cor.proton, { alpha, zBias: -20 });
          pushSphere3D(items, ctx, camera, [sx + 4, 5, -2], 7.2, cor.neutron, { alpha, zBias: -18 });
          pushSphere3D(items, ctx, camera, [sx - 4, -5, 2], 7.2, cor.neutron, { alpha, zBias: -18 });
          addLabel('Partícula α (⁴₂He)', [sx, 26, 0], cor.proton, camera, alpha);
        } else if (phase === 1) {
          pushSphere3D(items, ctx, camera, [sx, 0, 0], 6.5, cor.electron, { glowColor: cor.electron, alpha, zBias: -22 });
          pushVectorArrow3D(items, ctx, camera, [sx - 24, 0, 0], [sx - 7, 0, 0], cor.electron, { width: 3.4, alpha, zBias: -90 });
          addLabel('Partícula β⁻ (elétron)', [sx - 4, 24, 0], cor.electron, camera, alpha);
        } else {
          const pts: Vec3[] = [];
          for (let i = 0; i <= 20; i++) {
            const x = -22 + (i / 20) * (sx + 22);
            pts.push([x, Math.sin(x * 0.35 - localElapsed * 10) * 8, 0]);
          }
          pushPolyline3D(items, ctx, camera, pts, cor.photon, { width: 3.6, alpha, zBias: -24 });
          addLabel('Onda γ (sem massa/carga)', [sx - 12, 26, 0], cor.photon, camera, alpha);
        }
        registerBox([[-56, -24, -14], [74, 24, 14]], camera);
        hotspotAnchor = [sx, 10, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. LIGAÇÕES QUÍMICAS E ALOTROPIA (`ligacoesAlotropia`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'ligacoesAlotropia') {
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      if (phase === 0) {
        // Iônica: elétron sai do Na e vai para o Cl, formando Na+ e Cl- que se atraem!
        const transfer = smoothStep(Math.min(1, u / 0.55));
        const pull = smoothStep(Math.max(0, (u - 0.55) / 0.45));
        const xNa = -58 + pull * 26, xCl = 58 - pull * 26;
        pushSphere3D(items, ctx, camera, [xNa, 0, 0], 22 - transfer * 5, cor.sodium, { glowColor: cor.sodium, alpha, zBias: -14 });
        pushSphere3D(items, ctx, camera, [xCl, 0, 0], 20 + transfer * 6, cor.chlorine, { glowColor: cor.chlorine, alpha, zBias: -14 });
        const ex = xNa + 18 + transfer * (xCl - xNa - 36);
        const ey = Math.sin(transfer * Math.PI) * 32;
        if (transfer < 0.96) {
          pushSphere3D(items, ctx, camera, [ex, ey, -6], 6.5, cor.electron, { glowColor: cor.photon, alpha, zBias: -24 });
        }
        addLabel(transfer > 0.6 ? 'Na⁺ (cátion)' : 'Na', [xNa, -36, 0], cor.sodium, camera, alpha);
        addLabel(transfer > 0.6 ? 'Cl⁻ (ânion)' : 'Cl', [xCl, -36, 0], cor.chlorine, camera, alpha);
        registerBox([[-76, -30, -20], [76, 36, 20]], camera);
        hotspotAnchor = [ex, ey + 8, 0];
      } else if (phase === 1) {
        // Covalente: compartilhamento de par eletrônico entre H e Cl!
        const sep = 46 - smoothStep(u) * 16;
        pushSphere3D(items, ctx, camera, [-sep, 0, 0], 14, cor.hydrogen, { alpha, zBias: -14 });
        pushSphere3D(items, ctx, camera, [sep, 0, 0], 22, cor.chlorine, { alpha, zBias: -14 });
        pushRope3D(items, ctx, camera, [-sep, 0, 0], [sep, 0, 0], cor.bond, { width: 5, alpha, zBias: -10 });
        const ang = (still ? 0.6 : localElapsed * 3.2);
        pushSphere3D(items, ctx, camera, [Math.cos(ang) * 8, Math.sin(ang) * 10, -6], 5.5, cor.electron, { glowColor: cor.electron, alpha, zBias: -22 });
        pushSphere3D(items, ctx, camera, [-Math.cos(ang) * 8, -Math.sin(ang) * 10, 6], 5.5, cor.electron, { glowColor: cor.electron, alpha, zBias: -22 });
        addLabel('Par compartilhado (H–Cl)', [0, 34, 0], cor.electron, camera, alpha);
        registerBox([[-64, -24, -18], [64, 24, 18]], camera);
        hotspotAnchor = [0, 12, 0];
      } else if (phase === 2) {
        // Ligação metálica: grade 3×2 de cátions + mar de elétrons fluindo livremente!
        for (let r = 0; r < 2; r++) {
          for (let cIdx = 0; cIdx < 3; cIdx++) {
            pushSphere3D(items, ctx, camera, [-52 + cIdx * 52, -20 + r * 40, 0], 15, cor.sodium, { zBias: -10 });
          }
        }
        for (let i = 0; i < 10; i++) {
          const ex = -86 + (((still ? 0.4 : localElapsed * 0.45) + i * 0.13) % 1) * 172;
          const ey = Math.sin(ex * 0.06 + i) * 34;
          pushSphere3D(items, ctx, camera, [ex, ey, ((i % 2) - 0.5) * 18], 5, cor.electron, { glowColor: cor.electron, zBias: -22 });
        }
        addLabel('Mar de elétrons livres', [0, 50, 0], cor.electron, camera);
        registerBox([[-72, -36, -16], [72, 36, 16]], camera);
        hotspotAnchor = [0, 18, 0];
      } else {
        // Etapas 4 e 5: Alotropia 3D do Carbono — Diamante (sp3 tetraédrico) × Grafite (camadas hexagonais + e- π)!
        const isGraphite = phase === 4 && scenario === 'alternate';
        const spin = still ? 0.35 : localElapsed * 0.55;
        const spinPt = (p: Vec3): Vec3 => [
          p[0] * Math.cos(spin) - p[2] * Math.sin(spin),
          p[1],
          p[0] * Math.sin(spin) + p[2] * Math.cos(spin),
        ];
        if (!isGraphite) {
          // Rede tetraédrica rígida 3D do Diamante!
          const baseNodes: Vec3[] = [
            [0, 0, 0], [34, 34, 34], [-34, 34, -34], [-34, -34, 34], [34, -34, -34],
            [64, 4, 4], [-64, 4, -4], [0, 62, 0], [0, -62, 0],
          ];
          const nodes: Vec3[] = baseNodes.map(p => spinPt(p));
          const edges: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [4, 5], [2, 6], [3, 6], [1, 7], [2, 7], [3, 8], [4, 8]];
          edges.forEach(([a, b]) => pushRope3D(items, ctx, camera, nodes[a], nodes[b], cor.bond, { width: 3.4, zBias: -8 }));
          nodes.forEach(p => pushSphere3D(items, ctx, camera, p, 9.2, cor.carbon, { glowColor: cor.hbond, zBias: -14 }));
          addLabel('Diamante (sp³ · 4 lig. travadas)', [0, -68, 0], cor.hbond, camera);
          hotspotAnchor = nodes[0];
        } else {
          // Duas camadas hexagonais 3D do Grafite + elétrons π correndo entre os anéis!
          for (const ly of [-26, 26]) {
            const hex: Vec3[] = [];
            for (let i = 0; i < 6; i++) {
              const a = (i * Math.PI) / 3;
              hex.push(spinPt([Math.cos(a) * 44, ly, Math.sin(a) * 44]));
            }
            for (let i = 0; i < 6; i++) {
              pushRope3D(items, ctx, camera, hex[i], hex[(i + 1) % 6], cor.bond, { width: 3.2, zBias: -8 });
              pushSphere3D(items, ctx, camera, hex[i], 8.5, cor.carbon, { zBias: -14 });
            }
            // Elétrons π deslocalizados correndo sobre o anel hexagonal!
            for (let k = 0; k < 3; k++) {
              const ea = (still ? 0.5 : localElapsed * 2.4) + (k * Math.PI * 2) / 3;
              const ep = spinPt([Math.cos(ea) * 34, ly + 8, Math.sin(ea) * 34]);
              pushSphere3D(items, ctx, camera, ep, 4.8, cor.electron, { glowColor: cor.electron, zBias: -22 });
            }
          }
          addLabel('Grafite (sp² · elétrons π móveis)', [0, -56, 0], cor.electron, camera);
          hotspotAnchor = [0, 26, 0];
        }
        registerBox([[-66, -64, -44], [66, 64, 44]], camera);
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. POLARIDADE DAS LIGAÇÕES E DAS MOLÉCULAS (`polaridade`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'polaridade') {
      const spin = still ? 0.25 : localElapsed * 0.55;
      const rotY = (p: Vec3): Vec3 => [p[0] * Math.cos(spin) - p[2] * Math.sin(spin), p[1], p[0] * Math.sin(spin) + p[2] * Math.cos(spin)];

      if (phase === 0) {
        // H–Cl: ligação polar com vetor apontando para o cloro δ−!
        const pH: Vec3 = [-42, 0, 0], pCl: Vec3 = [34, 0, 0];
        pushRope3D(items, ctx, camera, pH, pCl, cor.bond, { width: 5, zBias: -8 });
        pushSphere3D(items, ctx, camera, pH, 13, cor.hydrogen, { zBias: -14 });
        pushSphere3D(items, ctx, camera, pCl, 24, cor.chlorine, { glowColor: cor.chlorine, zBias: -14 });
        pushVectorArrow3D(items, ctx, camera, [-34, 34, 0], [36, 34, 0], cor.dipole, { width: 4, zBias: -92 });
        addLabel('H (δ+)', [-42, -26, 0], cor.guide, camera);
        addLabel('Cl (δ−)', [34, -36, 0], cor.chlorine, camera);
        addLabel('Dipolo H → Cl', [0, 48, 0], cor.dipole, camera);
        registerBox([[-58, -32, -24], [60, 44, 24]], camera);
        hotspotAnchor = [0, 22, 0];
      } else if (phase === 1) {
        // CO₂ linear: 2 dipolos C→O opostos se anulando (apolar)!
        const pC: Vec3 = [0, 0, 0], pL: Vec3 = [-56, 0, 0], pR: Vec3 = [56, 0, 0];
        pushRope3D(items, ctx, camera, [-54, 4, 0], [54, 4, 0], cor.bond, { width: 3.5, zBias: -8 });
        pushRope3D(items, ctx, camera, [-54, -4, 0], [54, -4, 0], cor.bond, { width: 3.5, zBias: -8 });
        pushSphere3D(items, ctx, camera, pC, 16, cor.carbon, { zBias: -14 });
        pushSphere3D(items, ctx, camera, pL, 18, cor.oxygen, { zBias: -14 });
        pushSphere3D(items, ctx, camera, pR, 18, cor.oxygen, { zBias: -14 });
        pushVectorArrow3D(items, ctx, camera, [-8, 30, 0], [-56, 30, 0], cor.dipole, { width: 3.8, zBias: -92 });
        pushVectorArrow3D(items, ctx, camera, [8, 30, 0], [56, 30, 0], cor.dipole, { width: 3.8, zBias: -92 });
        addLabel('O=C=O linear → soma = 0 (apolar)', [0, -34, 0], cor.dipole, camera);
        registerBox([[-74, -26, -18], [74, 34, 18]], camera);
        hotspotAnchor = [0, 20, 0];
      } else if (phase === 2 || (phase === 4 && scenario === 'primary')) {
        // CCl₄ tetraédrico 3D girando: 4 vetores C→Cl simétricos somam ZERO!
        const cPos: Vec3 = [0, 0, 0];
        const clDirs: Vec3[] = [[1, 1, 1], [-1, 1, -1], [-1, -1, 1], [1, -1, -1]].map(v => rotY([v[0] * 34, v[1] * 34, v[2] * 34]));
        pushSphere3D(items, ctx, camera, cPos, 15, cor.carbon, { zBias: -12 });
        clDirs.forEach(p => {
          pushRope3D(items, ctx, camera, cPos, p, cor.bond, { width: 3.8, zBias: -8 });
          pushSphere3D(items, ctx, camera, p, 17, cor.chlorine, { glowColor: cor.chlorine, zBias: -16 });
          pushVectorArrow3D(items, ctx, camera, [p[0] * 0.25, p[1] * 0.25, p[2] * 0.25], [p[0] * 0.85, p[1] * 0.85, p[2] * 0.85], cor.dipole, { width: 3.2, zBias: -90 });
        });
        addLabel('CCl₄: 4 vetores simétricos = 0', [0, -64, 0], cor.chlorine, camera);
        registerBox([[-60, -60, -56], [60, 60, 56]], camera);
        hotspotAnchor = [0, 24, 0];
      } else {
        // H₂O angular 104,5°: vetores H→O somam num grande vetor resultante para cima!
        const pO: Vec3 = [0, 12, 0];
        const pH1 = rotY([-38, -22, 0]);
        const pH2 = rotY([38, -22, 0]);
        pushRope3D(items, ctx, camera, pO, pH1, cor.bond, { width: 4.5, zBias: -8 });
        pushRope3D(items, ctx, camera, pO, pH2, cor.bond, { width: 4.5, zBias: -8 });
        pushSphere3D(items, ctx, camera, pO, 20, cor.oxygen, { glowColor: cor.oxygen, zBias: -14 });
        pushSphere3D(items, ctx, camera, pH1, 12, cor.hydrogen, { zBias: -14 });
        pushSphere3D(items, ctx, camera, pH2, 12, cor.hydrogen, { zBias: -14 });
        pushVectorArrow3D(items, ctx, camera, pH1, [pO[0] * 0.6 + pH1[0] * 0.4, pO[1] * 0.6 + pH1[1] * 0.4, pH1[2] * 0.4], cor.dipole, { width: 3.2, zBias: -90 });
        pushVectorArrow3D(items, ctx, camera, pH2, [pO[0] * 0.6 + pH2[0] * 0.4, pO[1] * 0.6 + pH2[1] * 0.4, pH2[2] * 0.4], cor.dipole, { width: 3.2, zBias: -90 });
        pushVectorArrow3D(items, ctx, camera, [0, -14, -14], [0, 58, -14], cor.accent, { width: 4.4, zBias: -94 });
        addLabel('Resultante ≠ 0 (H₂O polar)', [0, 70, -14], cor.accent, camera);
        registerBox([[-50, -34, -20], [50, 62, 20]], camera);
        hotspotAnchor = [0, 26, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 6. INTERAÇÕES INTERMOLECULARES (`intermoleculares`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      const t = still ? 0.8 : localElapsed;
      const drawTri = (center: Vec3, centerCol: string, angle: number, big = false) => {
        const r = big ? 15 : 13;
        const h1: Vec3 = [center[0] + Math.cos(angle - 0.9) * 24, center[1] + Math.sin(angle - 0.9) * 24, center[2]];
        const h2: Vec3 = [center[0] + Math.cos(angle + 0.9) * 24, center[1] + Math.sin(angle + 0.9) * 24, center[2]];
        pushRope3D(items, ctx, camera, center, h1, cor.bond, { width: 3.2, zBias: -8 });
        pushRope3D(items, ctx, camera, center, h2, cor.bond, { width: 3.2, zBias: -8 });
        pushSphere3D(items, ctx, camera, center, r, centerCol, { zBias: -14 });
        pushSphere3D(items, ctx, camera, h1, 8, cor.hydrogen, { zBias: -14 });
        pushSphere3D(items, ctx, camera, h2, 8, cor.hydrogen, { zBias: -14 });
        return { h1, h2 };
      };

      if (phase === 0) {
        // London: duas nuvens apolares oscilando e induzindo dipolo momentâneo!
        const osc = Math.sin(t * 2.8) * 8;
        pushSphere3D(items, ctx, camera, [-44 + osc * 0.4, 0, 0], 22, cor.carbon, { glowColor: cor.hbond, zBias: -12 });
        pushSphere3D(items, ctx, camera, [44 + osc * 0.4, 0, 0], 22, cor.carbon, { glowColor: cor.hbond, zBias: -12 });
        pushPolyline3D(items, ctx, camera, [[-20, 0, 0], [20, 0, 0]], cor.hbond, { width: 2.2, dashed: true, zBias: -16 });
        addLabel('Dipolo instantâneo → induzido', [0, 38, 0], cor.hbond, camera);
        registerBox([[-68, -26, -22], [68, 26, 22]], camera);
        hotspotAnchor = [0, 14, 0];
      } else if (phase === 1 || (phase === 4 && scenario === 'alternate')) {
        // H₂S (enxofre amarelo): dipolo–dipolo fraco, moléculas se separam escapando para o gás!
        const drift = ((t * 0.35) % 1) * 32;
        const m1: Vec3 = [-48, -14 + Math.sin(t * 2) * 4, 0];
        const m2: Vec3 = [44, 10 + drift, 0];
        const m3: Vec3 = [-4, 24 + drift * 0.7, -14];
        drawTri(m1, cor.sulfur, -1.2, true);
        drawTri(m2, cor.sulfur, 2.0, true);
        drawTri(m3, cor.sulfur, 0.5, true);
        pushPolyline3D(items, ctx, camera, [m1, m3], cor.dipole, { width: 1.6, dashed: true, alpha: 0.45, zBias: -6 });
        addLabel('H₂S (34 g/mol): escapa a −60 °C', [0, -48, 0], cor.sulfur, camera);
        registerBox([[-70, -40, -24], [70, 56, 24]], camera);
        hotspotAnchor = m3;
      } else {
        // H₂O (oxigênio vermelho): rede tridimensional presa por pontes de hidrogênio brilhantes!
        const vib = Math.sin(t * 3.4) * 3;
        const c1: Vec3 = [-48, -10 + vib, 0];
        const c2: Vec3 = [6, 24 - vib, -8];
        const c3: Vec3 = [54, -14 + vib * 0.8, 6];
        const c4: Vec3 = [-4, -44 - vib * 0.6, 10];
        const t1 = drawTri(c1, cor.oxygen, 0.4);
        const t2 = drawTri(c2, cor.oxygen, -1.4);
        drawTri(c3, cor.oxygen, 2.6);
        const t4 = drawTri(c4, cor.oxygen, 1.4);
        // Pontes de hidrogênio H···O tracejadas fortes unindo as moléculas!
        pushPolyline3D(items, ctx, camera, [t1.h2, c2], cor.hbond, { width: 3.2, dashed: true, zBias: -20 });
        pushPolyline3D(items, ctx, camera, [t2.h1, c3], cor.hbond, { width: 3.2, dashed: true, zBias: -20 });
        pushPolyline3D(items, ctx, camera, [t4.h1, c1], cor.hbond, { width: 3.2, dashed: true, zBias: -20 });
        pushPolyline3D(items, ctx, camera, [t4.h2, c3], cor.hbond, { width: 3.2, dashed: true, zBias: -20 });
        addLabel('Pontes de H (H₂O · 100 °C)', [4, 54, 0], cor.hbond, camera);
        registerBox([[-72, -56, -20], [72, 48, 20]], camera);
        hotspotAnchor = [c2[0], c2[1] + 10, c2[2]];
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
