import type { OverlayBox } from './immersiveLayout';
import {
  makeParticles, paintBackdrop, placeHotspot,
  type ImmersiveFrame, type TemaDaCena,
} from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { MechanicsEnergyKey } from './mechanicsEnergyChapters';
import type { MechanicsF2Metrics } from './mechanicsMomentumModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  hexRgba, paintFloorGrid, paintGroundShadow, project3D, pushDisc3D, pushHelicalSpring3D,
  pushOrientedBox, pushPolyline3D, pushRope3D, pushShadedFace, pushSphere3D, pushVectorArrow3D,
  shadeHex, vAdd, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Física pura e renderizador 3D volumétrico da Parte 2 do Bloco F2:
 * - Teorema da Energia Potencial (`teoremaEp`)
 * - Sistemas Conservativos e Dissipativos (`conservativos`)
 * - Potência, Máquina e Rendimento (`potenciaRendimento`)
 * - Obtenção de Energia Elétrica: Usinas e Solar FV (`usinasEnergia`)
 * - Equivalência Massa-Energia (`massaEnergia`)
 * - Estática e Torque (`estatica`)
 */

const PALETA: Record<TemaDaCena, {
  metal: string; metalDark: string; railTop: string; railSide: string; brass: string;
  blockA: { top: string; front: string; side: string };
  blockB: { top: string; front: string; side: string };
  water: string; steam: string; solar: string; proton: string; neutron: string;
  energy: string; force: string; vel: string; heat: string; guide: string; grid: string; area: string;
}> = {
  noite: {
    metal: '#8ea3be', metalDark: '#485b74', railTop: '#2c4263', railSide: '#1d2d47', brass: '#dfb868',
    blockA: { top: '#e0a95b', front: '#c9883b', side: '#9e6525' },
    blockB: { top: '#6ea8e5', front: '#4e86c7', side: '#38659c' },
    water: '#4ea7f0', steam: '#dce8f8', solar: '#285296', proton: '#ef6a60', neutron: '#89a0b8',
    energy: '#f7c962', force: '#f47b70', vel: '#8ce3b6', heat: '#ff7b47', guide: '#c9d7f0',
    grid: '#93b9ff22', area: '#7ac7ff',
  },
  caderno: {
    metal: '#5f6f82', metalDark: '#3f4d5e', railTop: '#8598ad', railSide: '#64778c', brass: '#9a6d1c',
    blockA: { top: '#cc8735', front: '#b06d22', side: '#8c5316' },
    blockB: { top: '#3e73b5', front: '#2c5a96', side: '#204473' },
    water: '#2472bd', steam: '#7a8ea3', solar: '#1d4482', proton: '#c9382e', neutron: '#5e7085',
    energy: '#b87006', force: '#bd3328', vel: '#1e7a52', heat: '#c94916', guide: '#3a3026',
    grid: '#2a55a51c', area: '#1c5da6',
  },
};

const UX: Vec3 = [1, 0, 0];
const UY: Vec3 = [0, 1, 0];
const UZ: Vec3 = [0, 0, 1];

function resetCycle(elapsed: number, still: boolean, travelS = 2.9, holdS = 0.9, fadeS = 0.4, stillU = 0.72) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.2;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

function pingPong(elapsed: number, still: boolean, periodS = 5.6, stillVal = 0.35) {
  if (still) return stillVal;
  const t = (elapsed % periodS) / periodS;
  return 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
}

/** Reações exatas dos apoios A e B para barra uniforme de 3 m (40 N) + bloco 60 N na posição x (m). */
export function staticBeamReactions(xMeters: number): { fa: number; fb: number; torqueA: number } {
  const x = Math.max(0, Math.min(3, xMeters));
  const torqueA = 60 * x + 40 * 1.5;
  const fb = torqueA / 3;
  const fa = 100 - fb;
  return { fa, fb, torqueA };
}

export function mechanicsEnergyMetricsAt(
  key: MechanicsEnergyKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): MechanicsF2Metrics {
  const { u } = resetCycle(elapsed, still, 2.9, 0.9, 0.4, 0.75);
  if (key === 'teoremaEp') {
    if (phase === 2) {
      const comp = pingPong(elapsed, still, 4.4, 0.85);
      const x = 0.2 * comp;
      return { primaryCoord: x, secondaryValue: 0.5 * 400 * x * x, tertiaryValue: 400 };
    }
    const usePlat = phase === 1 || (phase === 4 && scenario === 'alternate');
    const h = phase === 0 ? 8 * smoothStep(u) : usePlat ? 5 : 8;
    return { primaryCoord: h, secondaryValue: 2 * 10 * h, tertiaryValue: 100 };
  }
  if (key === 'conservativos') {
    const fric = phase === 3 || (phase === 4 && scenario === 'alternate');
    const s = phase === 0 ? 0 : smoothStep(u);
    const h = 5 * (1 - s);
    const heat = fric ? 36 * s : 0;
    const ec = Math.max(0, 100 - 20 * h - heat);
    const v = Math.sqrt(ec); // m = 2 kg → Ec = v²
    return { primaryCoord: s, secondaryValue: v, tertiaryValue: ec };
  }
  if (key === 'potenciaRendimento') {
    if (phase === 2) return { primaryCoord: u * 4, secondaryValue: 1000, tertiaryValue: 2000 };
    if (phase === 3 || phase === 4) {
      const old = phase === 4 && scenario === 'alternate';
      return { primaryCoord: u * (old ? 0.5 : 0.8), secondaryValue: old ? 1000 : 1600, tertiaryValue: old ? 50 : 80 };
    }
    return { primaryCoord: u * 4, secondaryValue: 1500, tertiaryValue: 6000 };
  }
  if (key === 'usinasEnergia') {
    const solar = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: still ? 1.2 : elapsed * 3.4, secondaryValue: solar ? 0 : 1, tertiaryValue: solar ? 1 : 0 };
  }
  if (key === 'massaEnergia') {
    const fission = phase === 3 || (phase === 4 && scenario === 'alternate');
    return { primaryCoord: u, secondaryValue: fission ? 200 : 3.726, tertiaryValue: fission ? 0.215 : 0.004 };
  }
  // estatica
  if (phase === 3) {
    const x = pingPong(elapsed, still, 5.8, 0.333) * 3;
    const { fa, fb } = staticBeamReactions(x);
    return { primaryCoord: x, secondaryValue: fa, tertiaryValue: fb };
  }
  const x = phase === 4 && scenario === 'alternate' ? 1.5 : 1.0;
  const { fa, fb } = staticBeamReactions(x);
  return { primaryCoord: x, secondaryValue: fa, tertiaryValue: fb };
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

export function makeMechanicsEnergyPainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;

  return (
    frame: ImmersiveFrame,
    key: MechanicsEnergyKey,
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
    let camera: Camera3D = fitCamera(stage, [[-104, -68, -42], [104, -68, 42], [-104, 82, 42], [104, 82, -42]], rot, tilt, zoom);
    let hotspotAnchor: Vec3 = [0, 12, 0];

    const pushFloor = (halfW = 96, halfD = 34) => {
      paintFloorGrid(ctx, camera, { xMin: -halfW - 14, xMax: halfW + 14, zMin: -halfD - 14, zMax: halfD + 14, y: baseY - 8 }, cor.grid);
      paintGroundShadow(ctx, camera, [[-halfW, baseY - 7, -halfD], [halfW, baseY - 7, -halfD], [halfW, baseY - 7, halfD], [-halfW, baseY - 7, halfD]], tema);
      pushOrientedBox(items, ctx, camera, [0, baseY - 7, 0], UX, UY, UZ, halfW * 2, 7, halfD * 2,
        { top: cor.railTop, front: cor.railSide, side: shadeHex(cor.railSide, -0.18) }, { zBias: 24 });
    };

    // ─────────────────────────────────────────────────────────────────────────
    // 1. TEOREMA DA ENERGIA POTENCIAL (`teoremaEp`)
    // ─────────────────────────────────────────────────────────────────────────
    if (key === 'teoremaEp') {
      pushFloor(96, 34);

      if (phase === 2) {
        // Mola helicoidal 3D comprimida (x = 0 → 20 cm) armazenando Ep_el = kx²/2 = 8 J!
        const comp = pingPong(localElapsed, still, 4.4, 0.85);
        const wallX = -76;
        const bx = 18 - comp * 44;
        const epEl = 8 * comp * comp;
        pushOrientedBox(items, ctx, camera, [wallX, baseY, 0], UX, UY, UZ, 12, 54, 42,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -4 });
        pushHelicalSpring3D(items, ctx, camera, [wallX + 6, baseY + 15, 0], [bx - 16, baseY + 15, 0], cor.brass, {
          coils: 9, radius: 10, wireWidth: 2.8, zBias: -12,
        });
        const bV = pushOrientedBox(items, ctx, camera, [bx, baseY, 0], UX, UY, UZ, 32, 28, 26, cor.blockA, { shininess: 0.5, zBias: -16 });
        registerBox(bV, camera);
        pushStamp(labels, ctx, camera, [bx, baseY + 14, 0], 26, '2 kg', cor.blockA.side);
        pushVectorArrow3D(items, ctx, camera, [bx - 16, baseY + 34, 0], [bx - 16 + 10 + comp * 44, baseY + 34, 0], cor.vel, { width: 3.6, zBias: -92 });
        addLabel(`x = ${(comp * 20).toFixed(0)} cm`, [(wallX + bx) / 2, baseY + 42, 0], cor.brass, camera);
        // Barra de Ep elástica crescendo quadraticamente!
        const barH = Math.max(3, (epEl / 8) * 52);
        pushOrientedBox(items, ctx, camera, [76, baseY, 14], UX, UY, UZ, 16, barH, 14,
          { top: cor.energy, front: cor.energy, side: shadeHex(cor.energy, -0.25) }, { zBias: -4 });
        addLabel(`Ep = ${epEl.toFixed(1).replace('.', ',')} J`, [76, baseY + barH + 14, 14], cor.energy, camera);
        hotspotAnchor = [(wallX + bx) / 2, baseY + 20, 0];
      } else if (phase === 3) {
        // Independência da trajetória: dois blocos descendo de 8 m até 3 m (vertical vs rampa)!
        const { u, alpha } = resetCycle(localElapsed, still, 2.8, 0.9, 0.4, 0.72);
        const s = smoothStep(u);
        const yTop = baseY + 94;
        const yPlat = baseY + 36;
        // Plataforma destino a 3 m.
        pushOrientedBox(items, ctx, camera, [0, yPlat - 6, 0], UX, UY, UZ, 156, 6, 36,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 8 });
        // Rampa à direita ligando (14, yTop) a (68, yPlat).
        const rampPts: Vec3[] = [[10, yTop, 0], [72, yPlat, 0]];
        pushPolyline3D(items, ctx, camera, rampPts, cor.brass, { width: 4.5, zBias: -4 });

        const yDrop = yTop + (yPlat - yTop) * s;
        const v1 = pushOrientedBox(items, ctx, camera, [-46, yDrop, 0], UX, UY, UZ, 22, 20, 20, cor.blockA, { alpha, shininess: 0.48, zBias: -14 });
        const rx = 14 + (66 - 14) * s;
        const ry = yTop + (yPlat - yTop) * s;
        const v2 = pushOrientedBox(items, ctx, camera, [rx, ry, 0], UX, UY, UZ, 22, 20, 20, cor.blockB, { alpha, shininess: 0.48, zBias: -14 });
        registerBox([...v1, ...v2], camera);
        pushPolyline3D(items, ctx, camera, [[-64, yTop, 0], [82, yTop, 0]], cor.guide, { width: 1.3, dashed: true, zBias: 2 });
        addLabel('Vertical: +100 J', [-46, yDrop + 30, 0], cor.blockA.top, camera, alpha);
        addLabel('Rampa: +100 J', [rx + 6, ry + 32, 0], cor.blockB.top, camera, alpha);
        addLabel('Δh = 5 m nos dois', [8, yPlat - 22, 0], cor.energy, camera);
        hotspotAnchor = [rx, ry + 18, 0];
      } else {
        // Guindaste + bloco 2 kg a 8 m + plataforma a 3 m + plano de referência h = 0!
        const { u, alpha } = phase === 0 ? resetCycle(localElapsed, still, 2.8, 0.9, 0.4, 0.85) : { u: 1, alpha: 1 };
        const usePlat = phase === 1 || (phase === 4 && scenario === 'alternate');
        const hMeters = phase === 0 ? 8 * smoothStep(u) : 8;
        const yBlock = baseY + hMeters * 11.5;
        const yPlat = baseY + 3 * 11.5;
        const yRef = usePlat ? yPlat : baseY;
        const hRel = Math.max(0, hMeters - (usePlat ? 3 : 0));
        const ep = 20 * hRel;

        // Torre do guindaste e cabo.
        pushOrientedBox(items, ctx, camera, [-64, baseY, 0], UX, UY, UZ, 10, 118, 12,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });
        pushOrientedBox(items, ctx, camera, [-30, baseY + 114, 0], UX, UY, UZ, 78, 7, 10,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });
        pushRope3D(items, ctx, camera, [-10, baseY + 114, 0], [-10, yBlock + 22, 0], cor.brass, { width: 2.5, alpha, zBias: -8 });

        // Plataforma a 3 m do solo.
        pushOrientedBox(items, ctx, camera, [28, yPlat - 5, 0], UX, UY, UZ, 52, 5, 32,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 6 });

        // Plano luminoso h = 0 (no solo ou na plataforma!).
        pushShadedFace(items, ctx, camera, [[-74, yRef + 0.5, -26], [62, yRef + 0.5, -26], [62, yRef + 0.5, 26], [-74, yRef + 0.5, 26]],
          cor.area, { alpha: 0.24, strokeColor: cor.area, zBias: 2 });
        addLabel(usePlat ? 'h = 0 (plataforma 3 m)' : 'h = 0 (solo)', [30, yRef - 16, -24], cor.area, camera);

        const bV = pushOrientedBox(items, ctx, camera, [-10, yBlock, 0], UX, UY, UZ, 24, 22, 22, cor.blockA, { alpha, shininess: 0.5, zBias: -16 });
        registerBox(bV, camera);
        pushStamp(labels, ctx, camera, [-10, yBlock + 11, 0], 22, '2 kg', cor.blockA.side, alpha);

        // Régua vertical de altura relativa.
        pushVectorArrow3D(items, ctx, camera, [-34, yRef, 0], [-34, Math.max(yRef + 6, yBlock), 0], cor.energy, { width: 2.8, alpha, zBias: -80 });
        addLabel(`h = ${hRel.toFixed(1).replace('.', ',')} m`, [-50, (yRef + yBlock) / 2, 0], cor.energy, camera, alpha);

        // Barra de Ep ao lado direito.
        const barH = Math.max(4, (ep / 160) * 86);
        pushOrientedBox(items, ctx, camera, [76, baseY, 10], UX, UY, UZ, 16, barH, 14,
          { top: cor.energy, front: cor.energy, side: shadeHex(cor.energy, -0.25) }, { alpha, zBias: -4 });
        addLabel(`Ep = ${ep.toFixed(0)} J`, [76, baseY + barH + 14, 10], cor.energy, camera, alpha);
        hotspotAnchor = [-10, yBlock + 22, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 2. SISTEMAS CONSERVATIVOS E NÃO CONSERVATIVOS (`conservativos`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'conservativos') {
      pushFloor(104, 34);
      const { u, alpha } = phase === 0 ? { u: 0, alpha: 1 } : resetCycle(localElapsed, still, 2.8, 0.9, 0.4, 0.72);
      const fric = phase === 3 || (phase === 4 && scenario === 'alternate');
      const twin = phase === 2;
      const s = phase === 0 ? 0 : smoothStep(u);

      // Curva da pista suave: x de -78 a +66, altura de h = 84 (5 m) a 0!
      const rampY = (t: number, steep = false) => {
        const k = steep ? Math.pow(1 - t, 3.2) : Math.pow(1 - t, 1.85);
        return baseY + 84 * k;
      };
      const samples = 18;
      const drawTrack = (zOff: number, steep: boolean, trackColor: string) => {
        const front: Vec3[] = [];
        const back: Vec3[] = [];
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          const x = -78 + t * 144;
          const y = rampY(t, steep);
          front.push([x, y, zOff - 10]);
          back.push([x, y, zOff + 10]);
        }
        for (let i = 0; i < samples; i++) {
          const col = fric && i >= 4 && i <= 14 ? cor.heat : trackColor;
          pushShadedFace(items, ctx, camera, [front[i], front[i + 1], back[i + 1], back[i]], col, { alpha: 0.85, strokeColor: shadeHex(col, -0.25), zBias: 4 });
        }
        pushPolyline3D(items, ctx, camera, front, shadeHex(trackColor, 0.25), { width: 2.2, zBias: 2 });
      };

      if (twin) {
        drawTrack(-14, true, cor.blockA.front);
        drawTrack(14, false, cor.blockB.front);
        const sSteep = Math.min(1, s * 1.25);
        const x1 = -78 + sSteep * 144, y1 = rampY(sSteep, true);
        const x2 = -78 + s * 144, y2 = rampY(s, false);
        const v1 = pushOrientedBox(items, ctx, camera, [x1, y1 + 1, -14], UX, UY, UZ, 18, 16, 16, cor.blockA, { alpha, shininess: 0.48, zBias: -16 });
        const v2 = pushOrientedBox(items, ctx, camera, [x2, y2 + 1, 14], UX, UY, UZ, 18, 16, 16, cor.blockB, { alpha, shininess: 0.48, zBias: -12 });
        registerBox([...v1, ...v2], camera);
        addLabel('Íngreme: 10 m/s', [x1, y1 + 28, -14], cor.blockA.top, camera, alpha);
        addLabel('Suave: 10 m/s', [x2, y2 + 28, 14], cor.blockB.top, camera, alpha);
        hotspotAnchor = [x1, y1 + 18, -14];
      } else {
        drawTrack(0, false, cor.metal);
        const bx = -78 + s * 144;
        const by = rampY(s, false);
        const hFrac = Math.pow(1 - s, 1.85);
        const ep = 100 * hFrac;
        const heat = fric ? 36 * s : 0;
        const ec = Math.max(0, 100 - ep - heat);
        const vNow = Math.sqrt(ec);

        const bV = pushOrientedBox(items, ctx, camera, [bx, by + 1, 0], UX, UY, UZ, 24, 20, 20, cor.blockA, { alpha, shininess: 0.5, zBias: -16 });
        registerBox(bV, camera);
        pushStamp(labels, ctx, camera, [bx, by + 11, 0], 20, '2 kg', cor.blockA.side, alpha);

        if (fric && s > 0.15 && s < 0.9) {
          pushSphere3D(items, ctx, camera, [bx - 8, by + 2, -6], 5.5, cor.heat, { glowColor: cor.force, alpha: 0.85 * alpha, zBias: -24 });
        }
        if (vNow > 0.5) {
          pushVectorArrow3D(items, ctx, camera, [bx, by + 26, 0], [bx + 12 + vNow * 3.8, by + 26, 0], cor.vel, { width: 3.4, alpha, zBias: -92 });
          addLabel(`v = ${vNow.toFixed(1).replace('.', ',')} m/s`, [bx + 20, by + 42, 0], cor.vel, camera, alpha);
        }

        // Três colunas de energia ao vivo (Ep + Ec + Calor = 100 J sempre!).
        const barY = baseY + 24;
        const hEp = Math.max(3, (ep / 100) * 58);
        const hEc = Math.max(3, (ec / 100) * 58);
        const hHeat = (heat / 100) * 58;
        pushPolyline3D(items, ctx, camera, [[12, barY + 58, 24], [86, barY + 58, 24]], cor.guide, { width: 1.4, dashed: true, zBias: 2 });
        pushOrientedBox(items, ctx, camera, [24, barY, 24], UX, UY, UZ, 14, hEp, 10,
          { top: cor.energy, front: cor.energy, side: shadeHex(cor.energy, -0.25) }, { alpha, zBias: 4 });
        pushOrientedBox(items, ctx, camera, [46, barY, 24], UX, UY, UZ, 14, hEc, 10,
          { top: cor.vel, front: cor.vel, side: shadeHex(cor.vel, -0.25) }, { alpha, zBias: 4 });
        if (hHeat > 1) {
          pushOrientedBox(items, ctx, camera, [68, barY, 24], UX, UY, UZ, 14, hHeat, 10,
            { top: cor.heat, front: cor.heat, side: shadeHex(cor.heat, -0.25) }, { alpha, zBias: 4 });
          addLabel(`Calor ${heat.toFixed(0)}`, [68, barY + hHeat + 12, 24], cor.heat, camera, alpha);
        }
        addLabel('Ep', [24, barY + hEp + 12, 24], cor.energy, camera, alpha);
        addLabel('Ec', [46, barY + hEc + 12, 24], cor.vel, camera, alpha);
        hotspotAnchor = [bx, by + 24, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 3. POTÊNCIA, MÁQUINA E RENDIMENTO (`potenciaRendimento`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'potenciaRendimento') {
      pushFloor(98, 34);
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.9, 0.4, 0.72);
      const twin = phase === 1;
      const showEff = phase === 3 || phase === 4;
      const oldMotor = phase === 4 && scenario === 'alternate';

      const drawHoist = (xPos: number, liftFrac: number, labelStr: string, col: { top: string; front: string; side: string }, heatLevel: number) => {
        const topY = baseY + 104;
        // Estrutura de pórtico + tambor giratório.
        pushOrientedBox(items, ctx, camera, [xPos - 26, baseY, 0], UX, UY, UZ, 7, 108, 12,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });
        pushOrientedBox(items, ctx, camera, [xPos, topY, 0], UX, UY, UZ, 62, 7, 14,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });
        pushDisc3D(items, ctx, camera, [xPos, topY - 4, -8], UZ, 11, cor.brass, { zBias: -8 });
        // Raio giratório no tambor!
        const ang = liftFrac * Math.PI * 5;
        const pA = project3D([xPos + Math.cos(ang) * 9, topY - 4 + Math.sin(ang) * 9, -9], camera);
        const pB = project3D([xPos - Math.cos(ang) * 9, topY - 4 - Math.sin(ang) * 9, -9], camera);
        items.push({ z: pA.z - 6, draw: () => { ctx.save(); ctx.strokeStyle = cor.metalDark; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke(); ctx.restore(); } });

        const yLoad = baseY + 6 + liftFrac * 56;
        pushRope3D(items, ctx, camera, [xPos, topY - 4, 0], [xPos, yLoad + 22, 0], cor.brass, { width: 2.5, alpha, zBias: -10 });
        const vL = pushOrientedBox(items, ctx, camera, [xPos, yLoad, 0], UX, UY, UZ, 26, 22, 22, col, { alpha, shininess: 0.48, zBias: -16 });
        registerBox(vL, camera);
        pushStamp(labels, ctx, camera, [xPos, yLoad + 11, 0], 22, '200 kg', col.side, alpha);
        pushVectorArrow3D(items, ctx, camera, [xPos, yLoad + 24, 0], [xPos, yLoad + 24 + 28, 0], cor.vel, { width: 3.4, alpha, zBias: -92 });
        addLabel(labelStr, [xPos, topY + 18, 0], col.top, camera, alpha);

        // Nuvem de calor dissipado subindo do motor!
        if (heatLevel > 0) {
          const count = heatLevel > 0.35 ? 5 : 2;
          for (let i = 0; i < count; i++) {
            const ph = (localElapsed * 0.9 + i / count) % 1;
            const hx = xPos - 18 + Math.sin(ph * 6 + i) * 7;
            const hy = topY + 4 + ph * 34;
            pushSphere3D(items, ctx, camera, [hx, hy, 0], 4 + (1 - ph) * 3.5, cor.heat, { glowColor: cor.force, alpha: (1 - ph) * 0.9, zBias: -24 });
          }
        }
        return [xPos, yLoad + 20, 0] as Vec3;
      };

      if (twin) {
        const a1 = drawHoist(-44, smoothStep(Math.min(1, u * 1.45)), '4 s · 1.500 W', cor.blockA, 0);
        drawHoist(44, smoothStep(u * 0.72), '8 s · 750 W', cor.blockB, 0);
        addLabel('Mesmos 6.000 J', [0, baseY + 24, 20], cor.energy, camera);
        hotspotAnchor = a1;
      } else {
        const speed = showEff ? (oldMotor ? 0.55 : 0.92) : 1.0;
        const lift = smoothStep(Math.min(1, u * speed));
        const anchor = drawHoist(showEff ? -34 : -10, lift,
          showEff ? (oldMotor ? 'Rend. 50% (1.000 W)' : 'Rend. 80% (1.600 W)') : phase === 2 ? 'P = 2.000 × 0,5 = 1.000 W' : 'P = 6.000 / 4 = 1.500 W',
          oldMotor ? cor.blockB : cor.blockA, showEff ? (oldMotor ? 0.5 : 0.2) : 0);

        if (showEff) {
          // Barras 3D de potência total (2.000 W) = útil + dissipada!
          const pUtil = oldMotor ? 1000 : 1600;
          const pHeat = 2000 - pUtil;
          const by = baseY + 12;
          pushOrientedBox(items, ctx, camera, [34, by, 12], UX, UY, UZ, 14, (pUtil / 2000) * 68, 12,
            { top: cor.vel, front: cor.vel, side: shadeHex(cor.vel, -0.25) }, { zBias: -4 });
          pushOrientedBox(items, ctx, camera, [58, by, 12], UX, UY, UZ, 14, (pHeat / 2000) * 68, 12,
            { top: cor.heat, front: cor.heat, side: shadeHex(cor.heat, -0.25) }, { zBias: -4 });
          addLabel(`Útil ${pUtil} W`, [34, by + (pUtil / 2000) * 68 + 14, 12], cor.vel, camera);
          addLabel(`Calor ${pHeat} W`, [58, by + (pHeat / 2000) * 68 + 14, 12], cor.heat, camera);
        }
        hotspotAnchor = anchor;
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 4. OBTENÇÃO DE ENERGIA ELÉTRICA (`usinasEnergia`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'usinasEnergia') {
      pushFloor(104, 34);
      const isSolar = phase === 3 || (phase === 4 && scenario === 'alternate');

      if (isSolar) {
        // Painel solar fotovoltaico 3D inclinado recebendo fótons e liberando elétrons direto (SEM turbina)!
        const tiltRad = 0.42;
        const uP: Vec3 = [Math.cos(tiltRad), Math.sin(tiltRad), 0];
        const vP: Vec3 = [-Math.sin(tiltRad), Math.cos(tiltRad), 0];
        // Suporte metálico + placa fotovoltaica 3D.
        pushOrientedBox(items, ctx, camera, [-14, baseY, 0], UX, UY, UZ, 10, 32, 10,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 6 });
        const panelV = pushOrientedBox(items, ctx, camera, [-12, baseY + 24, 0], uP, vP, UZ, 96, 7, 56,
          { top: cor.solar, front: shadeHex(cor.solar, -0.25), side: cor.metalDark }, { shininess: 0.7, zBias: -10 });
        registerBox(panelV, camera);
        // Grade de células fotovoltaicas na face superior.
        for (let i = -32; i <= 32; i += 16) {
          const p0: Vec3 = [-12 + uP[0] * i + vP[0] * 7.5, baseY + 24 + uP[1] * i + vP[1] * 7.5, -26];
          const p1: Vec3 = [-12 + uP[0] * i + vP[0] * 7.5, baseY + 24 + uP[1] * i + vP[1] * 7.5, 26];
          pushPolyline3D(items, ctx, camera, [p0, p1], cor.area, { width: 1.2, zBias: -14 });
        }
        // Fótons dourados incidindo sobre o painel!
        for (let i = 0; i < 6; i++) {
          const f = ((still ? 0.35 : localElapsed * 0.7) + i / 6) % 1;
          const fx = -52 + i * 16 + (1 - f) * 28;
          const fy = baseY + 26 + (1 - f) * 68;
          pushSphere3D(items, ctx, camera, [fx, fy, ((i % 3) - 1) * 14], 4.2, cor.energy, { glowColor: cor.energy, zBias: -26 });
        }
        // Cabo de saída conduzindo elétrons direto para a lâmpada/rede (sem nenhuma turbina!).
        pushPolyline3D(items, ctx, camera, [[26, baseY + 34, 0], [54, baseY + 34, 0], [54, baseY + 12, 0], [84, baseY + 12, 0]], cor.brass, { width: 3.2, zBias: -12 });
        for (let i = 0; i < 4; i++) {
          const f = ((still ? 0.4 : localElapsed * 0.85) + i / 4) % 1;
          const ex = 28 + f * 56;
          const ey = ex < 54 ? baseY + 34 : baseY + 12;
          pushSphere3D(items, ctx, camera, [ex, ey, -2], 3.8, cor.vel, { glowColor: cor.vel, zBias: -30 });
        }
        pushSphere3D(items, ctx, camera, [86, baseY + 18, 0], 11, cor.energy, { glowColor: cor.energy, zBias: -20 });
        addLabel('Fótons (luz solar)', [-26, baseY + 96, 0], cor.energy, camera);
        addLabel('Corrente direta (sem turbina!)', [52, baseY + 52, 0], cor.vel, camera);
        hotspotAnchor = [-12, baseY + 36, 0];
      } else {
        // Turbina 3D girando acoplada a gerador eletromagnético (Hidrelétrica / Térmica / Nuclear)!
        const mode = phase === 0 || phase === 4 ? 'hydro' : phase === 1 ? 'thermal' : 'nuclear';
        const spin = still ? 0.8 : localElapsed * 3.8;
        const turbX = -30, genX = 42, axisY = baseY + 34;

        // Fonte primária à esquerda (queda d'água / caldeira térmica / núcleo nuclear)!
        if (mode === 'hydro') {
          // Duto superior + jato azul de água caindo nas pás!
          pushOrientedBox(items, ctx, camera, [-82, baseY + 74, 0], UX, UY, UZ, 36, 14, 18,
            { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: -4 });
          for (let i = 0; i < 8; i++) {
            const f = ((still ? 0.4 : localElapsed * 1.1) + i / 8) % 1;
            const wx = -64 + f * 30;
            const wy = baseY + 76 - f * f * 48;
            pushSphere3D(items, ctx, camera, [wx, wy, ((i % 2) - 0.5) * 8], 4.8, cor.water, { glowColor: cor.area, zBias: -20 });
          }
          addLabel('Queda d’água', [-70, baseY + 96, 0], cor.water, camera);
        } else {
          // Caldeira (térmica) ou reator nuclear (urânio brilhante) gerando jato de vapor subindo na turbina!
          const vesselCol = mode === 'nuclear' ? cor.blockB : cor.blockA;
          pushOrientedBox(items, ctx, camera, [-78, baseY, 0], UX, UY, UZ, 32, 34, 28, vesselCol, { shininess: 0.5, zBias: -6 });
          if (mode === 'nuclear') {
            pushSphere3D(items, ctx, camera, [-78, baseY + 18, -12], 7, cor.vel, { glowColor: cor.vel, zBias: -18 });
          } else {
            pushSphere3D(items, ctx, camera, [-78, baseY + 8, -12], 7, cor.heat, { glowColor: cor.energy, zBias: -18 });
          }
          for (let i = 0; i < 7; i++) {
            const f = ((still ? 0.45 : localElapsed * 1.0) + i / 7) % 1;
            const sx = -76 + f * 46;
            const sy = baseY + 34 + Math.sin(f * Math.PI * 0.8) * 34;
            pushSphere3D(items, ctx, camera, [sx, sy, 0], 4.4 + f * 2.5, cor.steam, { alpha: 0.85, zBias: -20 });
          }
          addLabel(mode === 'nuclear' ? 'Reator → vapor' : 'Caldeira → vapor', [-74, baseY + 72, 0], mode === 'nuclear' ? cor.vel : cor.heat, camera);
        }

        // Roda da turbina com 6 pás girando de verdade!
        pushDisc3D(items, ctx, camera, [turbX, axisY, 0], UX, 10, cor.brass, { zBias: -10 });
        for (let i = 0; i < 6; i++) {
          const a = spin + (i * Math.PI) / 3;
          const by = Math.cos(a) * 26, bz = Math.sin(a) * 26;
          pushRope3D(items, ctx, camera, [turbX, axisY, 0], [turbX, axisY + by, bz], cor.metal, { width: 5.5, zBias: -12 });
          pushSphere3D(items, ctx, camera, [turbX, axisY + by, bz], 4.6, cor.brass, { zBias: -14 });
        }

        // Eixo acoplando turbina ao gerador eletromagnético!
        pushRope3D(items, ctx, camera, [turbX, axisY, 0], [genX, axisY, 0], cor.metal, { width: 5, zBias: -8 });

        // Gerador: Polos magnéticos N (vermelho) e S (azul) + bobina de cobre girando no meio!
        pushOrientedBox(items, ctx, camera, [genX, axisY + 20, 0], UX, UY, UZ, 28, 12, 26,
          { top: cor.force, front: shadeHex(cor.force, -0.15), side: shadeHex(cor.force, -0.3) }, { zBias: -8 });
        pushOrientedBox(items, ctx, camera, [genX, axisY - 32, 0], UX, UY, UZ, 28, 12, 26,
          cor.blockB, { zBias: -8 });
        const cy = Math.cos(spin) * 14, cz = Math.sin(spin) * 14;
        pushPolyline3D(items, ctx, camera, [
          [genX - 10, axisY + cy, cz], [genX + 10, axisY + cy, cz],
          [genX + 10, axisY - cy, -cz], [genX - 10, axisY - cy, -cz], [genX - 10, axisY + cy, cz],
        ], cor.energy, { width: 3.4, zBias: -18 });
        registerBox([[turbX - 24, baseY, -24], [genX + 24, axisY + 34, 24]], camera);

        // Pulsos elétricos saindo do gerador para a rede!
        pushPolyline3D(items, ctx, camera, [[genX + 14, axisY, 0], [90, axisY, 0]], cor.energy, { width: 3, zBias: -12 });
        for (let i = 0; i < 3; i++) {
          const f = ((still ? 0.5 : localElapsed * 1.1) + i / 3) % 1;
          pushSphere3D(items, ctx, camera, [genX + 16 + f * 32, axisY, -2], 4.2, cor.energy, { glowColor: cor.energy, zBias: -26 });
        }
        addLabel('Turbina', [turbX, axisY + 38, 0], cor.brass, camera);
        addLabel('Gerador (N/S)', [genX, axisY + 42, 0], cor.energy, camera);
        addLabel('Corrente elétrica', [78, axisY - 18, 0], cor.vel, camera);
        hotspotAnchor = [genX, axisY + 14, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 5. EQUIVALÊNCIA MASSA-ENERGIA (`massaEnergia`)
    // ─────────────────────────────────────────────────────────────────────────
    else if (key === 'massaEnergia') {
      camera = fitCamera(stage, [[-102, -62, -44], [102, -62, 44], [-102, 70, 44], [102, 70, -44]], rot, tilt, zoom);
      const { u, alpha } = resetCycle(localElapsed, still, 3.0, 0.95, 0.4, 0.68);
      const isFission = phase === 3 || (phase === 4 && scenario === 'alternate');
      const isScale = phase === 2;

      if (isScale) {
        // Balança 3D comparando 4,028 u (reagentes) > 4,024 u (produtos) + pulso Δm·c²!
        pushFloor(96, 32);
        const tiltAng = 0.14;
        pushOrientedBox(items, ctx, camera, [0, baseY, 0], UX, UY, UZ, 14, 34, 14,
          { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });
        const pL: Vec3 = [-58, baseY + 34 - Math.sin(tiltAng) * 58, 0];
        const pR: Vec3 = [58, baseY + 34 + Math.sin(tiltAng) * 58, 0];
        pushRope3D(items, ctx, camera, pL, pR, cor.brass, { width: 5.5, zBias: -6 });
        // Prato esquerdo mais pesado (4,028 u = 2 deutérios).
        pushDisc3D(items, ctx, camera, pL, UY, 22, cor.metal, { zBias: -8 });
        pushSphere3D(items, ctx, camera, [pL[0] - 8, pL[1] + 9, 0], 7.5, cor.proton, { zBias: -14 });
        pushSphere3D(items, ctx, camera, [pL[0] + 6, pL[1] + 9, 4], 7.5, cor.neutron, { zBias: -14 });
        pushSphere3D(items, ctx, camera, [pL[0] - 2, pL[1] + 19, -4], 7.5, cor.proton, { zBias: -16 });
        pushSphere3D(items, ctx, camera, [pL[0] + 9, pL[1] + 18, -3], 7.5, cor.neutron, { zBias: -16 });
        // Prato direito mais leve (4,024 u = hélio-4) + raio de energia escapando!
        pushDisc3D(items, ctx, camera, pR, UY, 22, cor.metal, { zBias: -8 });
        pushSphere3D(items, ctx, camera, [pR[0] - 5, pR[1] + 11, 0], 7.2, cor.proton, { zBias: -14 });
        pushSphere3D(items, ctx, camera, [pR[0] + 5, pR[1] + 11, 3], 7.2, cor.neutron, { zBias: -14 });
        pushSphere3D(items, ctx, camera, [pR[0], pR[1] + 19, -3], 7.2, cor.proton, { zBias: -16 });
        const pulse = still ? 0.5 : (localElapsed * 0.85) % 1;
        pushSphere3D(items, ctx, camera, [pR[0] + 24 * pulse, pR[1] + 32 + 34 * pulse, 0], 6 + (1 - pulse) * 5, cor.energy, { glowColor: cor.energy, alpha: 1 - pulse * 0.6, zBias: -24 });
        registerBox([pL, pR], camera, 24);
        addLabel('Antes: 4,028 u', [pL[0], pL[1] - 20, 0], cor.force, camera);
        addLabel('Depois: 4,024 u', [pR[0], pR[1] - 20, 0], cor.vel, camera);
        addLabel('Δm = 0,004 u → 3,73 MeV', [pR[0] - 4, pR[1] + 58, 0], cor.energy, camera);
        hotspotAnchor = [pR[0], pR[1] + 24, 0];
      } else if (isFission) {
        // Fissão do Urânio-235: nêutron lento atinge o cacho de núcleons e o parte em 2 núcleos + 3 nêutrons!
        const hitT = 0.36;
        const split = u >= hitT ? smoothStep((u - hitT) / (1 - hitT)) : 0;
        const nx = u < hitT ? -88 + (u / hitT) * 70 : -18;
        if (u < hitT) {
          pushSphere3D(items, ctx, camera, [nx, 4, 0], 6.5, cor.neutron, { glowColor: cor.area, alpha, zBias: -18 });
          pushVectorArrow3D(items, ctx, camera, [nx - 24, 4, 0], [nx - 6, 4, 0], cor.area, { width: 3, alpha, zBias: -80 });
          addLabel('Nêutron', [nx, 24, 0], cor.area, camera, alpha);
        }
        const sepX = split * 54;
        const sepY = split * 22;
        const offsetsA: Vec3[] = [[-8, 6, 4], [4, 10, -4], [-4, -8, 6], [8, -4, -6], [0, 2, 10], [-10, -2, -5]];
        const offsetsB: Vec3[] = [[8, -6, -4], [-4, -10, 4], [4, 8, -6], [-8, 4, 6], [0, -2, -10], [10, 2, 5]];
        offsetsA.forEach((o, i) => {
          pushSphere3D(items, ctx, camera, [sepX * 0.9 + o[0], sepY + o[1], o[2]], 7.2, i % 2 === 0 ? cor.proton : cor.neutron, { alpha, zBias: -14 });
        });
        offsetsB.forEach((o, i) => {
          pushSphere3D(items, ctx, camera, [-sepX * 0.35 + 24 * split + o[0], -sepY + o[1], o[2]], 7.2, i % 2 === 1 ? cor.proton : cor.neutron, { alpha, zBias: -14 });
        });
        if (split > 0.05) {
          // Pulso energético + 3 nêutrons disparando!
          const glowR = 14 + Math.sin(Math.min(1, split * 1.4) * Math.PI) * 28;
          pushSphere3D(items, ctx, camera, [4, 4, 0], glowR, cor.energy, { glowColor: cor.energy, alpha: Math.max(0, 0.72 * (1 - split)) * alpha, zBias: -24 });
          for (const dir of [[1, 0.55, 0], [1, -0.55, 0.2], [0.85, 0.05, -0.4]] as Vec3[]) {
            pushSphere3D(items, ctx, camera, [dir[0] * split * 86, dir[1] * split * 72, dir[2] * split * 40], 5.5, cor.neutron, { glowColor: cor.area, alpha, zBias: -20 });
          }
          addLabel('2 núcleos + 3 nêutrons', [40, 46, 0], cor.vel, camera, alpha);
          addLabel('≈ 200 MeV (E = Δmc²)', [4, -44, 0], cor.energy, camera, alpha);
        } else {
          addLabel('Urânio-235', [8, 36, 0], cor.proton, camera, alpha);
        }
        registerBox([[-48, -32, -16], [56, 36, 16]], camera);
        hotspotAnchor = [10, 14, 0];
      } else {
        // Fusão de 2 deutérios → Hélio-4 + pulso luminoso E = Δmc²!
        const approachOnly = phase === 0;
        const hitT = 0.48;
        const fused = !approachOnly && u >= hitT;
        const post = fused ? smoothStep((u - hitT) / (1 - hitT)) : 0;
        const d = approachOnly ? 58 - smoothStep(u) * 34 : fused ? 0 : 62 * (1 - smoothStep(u / hitT));

        if (!fused) {
          // Deutério esquerdo (p + n) e direito (p + n) aproximando-se!
          pushSphere3D(items, ctx, camera, [-d - 7, 4, 3], 10, cor.proton, { glowColor: cor.force, alpha, zBias: -16 });
          pushSphere3D(items, ctx, camera, [-d + 6, -4, -3], 10, cor.neutron, { alpha, zBias: -14 });
          pushSphere3D(items, ctx, camera, [d + 7, 4, -3], 10, cor.proton, { glowColor: cor.force, alpha, zBias: -16 });
          pushSphere3D(items, ctx, camera, [d - 6, -4, 3], 10, cor.neutron, { alpha, zBias: -14 });
          pushVectorArrow3D(items, ctx, camera, [-d - 26, 0, 0], [-d - 8, 0, 0], cor.energy, { width: 3.4, alpha, zBias: -90 });
          pushVectorArrow3D(items, ctx, camera, [d + 26, 0, 0], [d + 8, 0, 0], cor.energy, { width: 3.4, alpha, zBias: -90 });
          addLabel('Deutério (2,014 u)', [-d - 10, 28, 0], cor.force, camera, alpha);
          addLabel('Deutério (2,014 u)', [d + 10, 28, 0], cor.force, camera, alpha);
        } else {
          // Hélio-4 estável unido no centro + onda dourada de energia radiante expandindo!
          const ringR = 14 + post * 54;
          pushSphere3D(items, ctx, camera, [0, 0, 0], ringR, cor.energy, { glowColor: cor.energy, alpha: Math.max(0.08, 0.72 * (1 - post * 0.7)) * alpha, zBias: -24 });
          pushSphere3D(items, ctx, camera, [-7, 6, 4], 9.5, cor.proton, { alpha, zBias: -18 });
          pushSphere3D(items, ctx, camera, [7, -6, -4], 9.5, cor.proton, { alpha, zBias: -18 });
          pushSphere3D(items, ctx, camera, [7, 6, -3], 9.5, cor.neutron, { alpha, zBias: -16 });
          pushSphere3D(items, ctx, camera, [-7, -6, 3], 9.5, cor.neutron, { alpha, zBias: -16 });
          // Fóton/radiação saindo do núcleo fundido!
          pushVectorArrow3D(items, ctx, camera, [14, 14, 0], [14 + post * 56, 14 + post * 38, 0], cor.energy, { width: 3.8, alpha, zBias: -92 });
          addLabel('Hélio-4 (mais leve)', [-4, -30, 0], cor.vel, camera, alpha);
          addLabel('E = Δm·c² (3,73 MeV)', [32, 48, 0], cor.energy, camera, alpha);
        }
        registerBox([[-60, -26, -16], [60, 26, 16]], camera);
        hotspotAnchor = [0, 18, 0];
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // 6. ESTÁTICA E TORQUE (`estatica`)
    // ─────────────────────────────────────────────────────────────────────────
    else {
      pushFloor(106, 34);
      const xMeters = phase === 3
        ? pingPong(localElapsed, still, 5.8, 0.333) * 3
        : phase === 4 && scenario === 'alternate'
          ? 1.5
          : 1.0;
      const { fa, fb } = staticBeamReactions(xMeters);
      const xA = -75, xB = 75; // 150 unidades = 3 m (50 u/m)
      const beamY = baseY + 26;
      const blockX = xA + xMeters * 50;

      // Dois apoios triangulares / prismáticos em A e B.
      pushOrientedBox(items, ctx, camera, [xA, baseY, 0], UX, UY, UZ, 14, 26, 22,
        { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });
      pushOrientedBox(items, ctx, camera, [xB, baseY, 0], UX, UY, UZ, 14, 26, 22,
        { top: cor.metal, front: cor.metalDark, side: cor.metalDark }, { zBias: 4 });

      // Barra metálica uniforme de 3 m (40 N).
      const beamV = pushOrientedBox(items, ctx, camera, [0, beamY, 0], UX, UY, UZ, 164, 10, 20,
        { top: cor.brass, front: shadeHex(cor.brass, -0.18), side: shadeHex(cor.brass, -0.3) }, { shininess: 0.55, zBias: -8 });
      // Bloco de 60 N sobre a barra na posição xMeters!
      const blkV = pushOrientedBox(items, ctx, camera, [blockX, beamY + 10, 0], UX, UY, UZ, 26, 22, 20, cor.blockA, { shininess: 0.48, zBias: -14 });
      registerBox([...beamV, ...blkV], camera);
      pushStamp(labels, ctx, camera, [blockX, beamY + 21, 0], 20, '60 N', cor.blockA.side);

      // Pesos para baixo (bloco 60 N e centro da barra 40 N).
      const fScale = 0.62;
      pushVectorArrow3D(items, ctx, camera, [blockX, beamY + 14, -12], [blockX, beamY + 14 - 60 * fScale, -12], cor.force, { width: 3.6, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [0, beamY + 4, -12], [0, beamY + 4 - 40 * fScale, -12], cor.force, { width: 3.2, zBias: -90 });
      addLabel('40 N (barra)', [0, beamY - 34, -12], cor.force, camera);

      if (phase === 1) {
        // Destaque do pivô A e dos braços perpendiculares de 1 m e 1,5 m!
        pushSphere3D(items, ctx, camera, [xA, beamY + 5, -12], 6.5, cor.energy, { glowColor: cor.energy, zBias: -30 });
        pushPolyline3D(items, ctx, camera, [[xA, beamY + 44, 0], [blockX, beamY + 44, 0]], cor.energy, { width: 2.2, dashed: true, zBias: -60 });
        pushPolyline3D(items, ctx, camera, [[xA, beamY + 58, 0], [0, beamY + 58, 0]], cor.area, { width: 2.2, dashed: true, zBias: -60 });
        addLabel('Pivô A', [xA - 18, beamY + 20, -12], cor.energy, camera);
        addLabel('d₁ = 1,0 m', [(xA + blockX) / 2, beamY + 52, 0], cor.energy, camera);
        addLabel('d₂ = 1,5 m', [xA / 2, beamY + 68, 0], cor.area, camera);
      }

      // Reações verticais F_A e F_B crescendo/encolhendo em tempo real!
      pushVectorArrow3D(items, ctx, camera, [xA, beamY + 10, 0], [xA, beamY + 10 + fa * fScale, 0], cor.vel, { width: 4, zBias: -92 });
      pushVectorArrow3D(items, ctx, camera, [xB, beamY + 10, 0], [xB, beamY + 10 + fb * fScale, 0], cor.vel, { width: 4, zBias: -92 });
      addLabel(`F_A = ${fa.toFixed(0)} N`, [xA - 8, beamY + 24 + fa * fScale, 0], cor.vel, camera);
      addLabel(`F_B = ${fb.toFixed(0)} N`, [xB + 8, beamY + 24 + fb * fScale, 0], cor.vel, camera);
      if (phase === 3) {
        addLabel(`x = ${xMeters.toFixed(1).replace('.', ',')} m`, [blockX, beamY + 44, 0], cor.energy, camera);
      }
      hotspotAnchor = phase === 1 ? [xA, beamY + 12, 0] : [blockX, beamY + 28, 0];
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
