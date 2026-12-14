import type { OverlayBox } from './immersiveLayout';
import { placeHotspot, type ImmersiveFrame, type TemaDaCena } from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import {
  fitStageCamera, hexRgba, paintGroundShadow, project3D,
  pushOrientedBox, pushPolyline3D, pushShadedFace, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Peças comuns às cenas do Bloco Q5 (eletroquímica e equilíbrio). As duas
 * famílias de cena desenham a mesma bancada, o mesmo béquer de vidro e escrevem
 * legendas do mesmo jeito; repetir isso em cada arquivo de modelo foi o que fez
 * blocos anteriores divergirem em detalhe (halo, fonte, obstáculos).
 */

export interface Q5Paleta {
  metal: string; metalDark: string; bench: string; benchSide: string; glass: string;
  water: string; zinc: string; copper: string; copperIon: string; zincIon: string;
  electron: string; anion: string; cation: string; gas: string; chlorine: string;
  sodium: string; aluminum: string; silver: string; carbon: string; oxygen: string;
  hydrogen: string; nitrogen: string; acid: string; base: string; neutral: string;
  heat: string; green: string; accent: string; alert: string; guide: string; grid: string;
}

/**
 * Cores em HEX puro. `pushShadedFace` sombreia a partir da cor base; receber
 * `rgb(...)` de `shadeHex` ou `rgba(...)` de `hexRgba` como base faz a face
 * sair preta, então a transparência vai sempre em `{ alpha }`.
 */
export const Q5_PALETA: Record<TemaDaCena, Q5Paleta> = {
  noite: {
    metal: '#90a6c2', metalDark: '#475a73', bench: '#2b3d57', benchSide: '#1b293d', glass: '#cfe0f5',
    water: '#3d94e3', zinc: '#a9b7c9', copper: '#d67342', copperIon: '#42a5f5', zincIon: '#c7d3e3',
    electron: '#f7ca63', anion: '#7ce2ae', cation: '#ff8a65', gas: '#e8eef2', chlorine: '#9be36a',
    sodium: '#d8dde6', aluminum: '#c3ccd8', silver: '#dfe6ee', carbon: '#5d7082', oxygen: '#e86858',
    hydrogen: '#e8eef2', nitrogen: '#5da2f0', acid: '#ff6e5a', base: '#5aa6ff', neutral: '#9bd38a',
    heat: '#ff7043', green: '#7ce2ae', accent: '#f7ca63', alert: '#ff6464', guide: '#cbd9f0', grid: '#93b9ff22',
  },
  caderno: {
    metal: '#647488', metalDark: '#3f4d5f', bench: '#8a9aad', benchSide: '#68798c', glass: '#3f5368',
    water: '#3483cc', zinc: '#7c8b9c', copper: '#b85322', copperIon: '#1f78c8', zincIon: '#8e9bab',
    electron: '#b86c08', anion: '#1d7d52', cation: '#c2491d', gas: '#a9b4c0', chlorine: '#4f8f1f',
    sodium: '#8d96a3', aluminum: '#7d8897', silver: '#8f9aa6', carbon: '#465463', oxygen: '#c43e2f',
    hydrogen: '#b9b1a4', nitrogen: '#2865b0', acid: '#cc3522', base: '#1e66b8', neutral: '#3f8a2c',
    heat: '#cc3c14', green: '#1d7d52', accent: '#b86c08', alert: '#c92626', guide: '#3a3026', grid: '#2a55a51c',
  },
};

export const UX: Vec3 = [1, 0, 0];
export const UY: Vec3 = [0, 1, 0];
export const UZ: Vec3 = [0, 0, 1];

/** Ciclo de animação: entra, percorre, segura e esmaece, sempre recomeçando. */
export function resetCycle(elapsed: number, still: boolean, travelS = 2.8, holdS = 0.85, fadeS = 0.4, stillU = 0.68) {
  if (still) return { u: stillU, alpha: 1 };
  const lead = 0.18;
  const total = lead + travelS + holdS + fadeS;
  const t = ((elapsed % total) + total) % total;
  if (t < lead) return { u: 0, alpha: smoothStep(t / lead) };
  if (t < lead + travelS) return { u: (t - lead) / travelS, alpha: 1 };
  if (t < lead + travelS + holdS) return { u: 1, alpha: 1 };
  return { u: 1, alpha: 1 - smoothStep((t - lead - travelS - holdS) / fadeS) };
}

/** Caixa centrada no ponto dado (a base de `pushOrientedBox` é o canto de baixo). */
export function pushBox(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  center: Vec3, size: Vec3, color: string, alpha?: number,
) {
  const [w, h, d] = size;
  const origin: Vec3 = [center[0], center[1] - h / 2, center[2]];
  pushOrientedBox(items, ctx, camera, origin, UX, UY, UZ, w, h, d, { top: color, front: color, side: color }, alpha !== undefined ? { alpha } : undefined);
}

export function drawShadowRect(ctx: CanvasRenderingContext2D, camera: Camera3D, cx: number, y: number, hw: number, hd: number, tema: TemaDaCena) {
  paintGroundShadow(ctx, camera, [[cx - hw, y, -hd], [cx + hw, y, -hd], [cx + hw, y, hd], [cx - hw, y, hd]], tema);
}

/** Béquer de vidro: quatro faces translúcidas e a borda superior desenhada. */
export function pushGlassTank(
  items: RenderItem3D[], ctx: CanvasRenderingContext2D, camera: Camera3D,
  cx: number, yBottom: number, w: number, h: number, d: number, glassColor: string,
) {
  const hw = w / 2, hd = d / 2, yTop = yBottom + h;
  const c: Vec3[] = [
    [cx - hw, yBottom, -hd], [cx + hw, yBottom, -hd], [cx + hw, yTop, -hd], [cx - hw, yTop, -hd],
    [cx - hw, yBottom, hd], [cx + hw, yBottom, hd], [cx + hw, yTop, hd], [cx - hw, yTop, hd],
  ];
  pushShadedFace(items, ctx, camera, [c[0], c[1], c[2], c[3]], glassColor, { alpha: 0.1, strokeColor: hexRgba(glassColor, 0.45), strokeWidth: 1.1, zBias: 16 });
  pushShadedFace(items, ctx, camera, [c[0], c[4], c[7], c[3]], glassColor, { alpha: 0.1, strokeColor: hexRgba(glassColor, 0.48), strokeWidth: 1.1, zBias: 4 });
  pushShadedFace(items, ctx, camera, [c[1], c[5], c[6], c[2]], glassColor, { alpha: 0.1, strokeColor: hexRgba(glassColor, 0.48), strokeWidth: 1.1, zBias: 4 });
  pushShadedFace(items, ctx, camera, [c[4], c[5], c[6], c[7]], glassColor, { alpha: 0.08, strokeColor: hexRgba(glassColor, 0.58), strokeWidth: 1.25, zBias: -16 });
  pushPolyline3D(items, ctx, camera, [c[3], c[2], c[6], c[7], c[3]], hexRgba(glassColor, 0.78), { width: 1.7, zBias: -18 });
}

/** Ponto ao longo de uma polilinha, com `s` em [0, 1] pelo comprimento total. */
export function alongPath(points: readonly Vec3[], s: number): Vec3 {
  const lens: number[] = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    lens.push(len);
    total += len;
  }
  let d = (((s % 1) + 1) % 1) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const k = lens[i] === 0 ? 0 : Math.min(1, d / lens[i]);
      const [a, b] = [points[i], points[i + 1]];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    }
    d -= lens[i];
  }
  return points[points.length - 1];
}

/** Probes da câmera: a caixa de mundo que todas as cenas do Q5 ocupam. */
const Q5_PROBES: readonly Vec3[] = [[-110, -66, -46], [110, -66, 46], [-110, 74, 46], [110, 74, -46]];

/**
 * Abre o quadro de uma cena: câmera ajustada ao palco (com o palco alternativo
 * quando ele couber melhor) e um escritor de legendas que acumula obstáculos,
 * para que uma legenda não pouse sobre outra nem sobre a etiqueta da cena.
 */
export function beginQ5Scene(frame: ImmersiveFrame, stage: StageRect) {
  const { ctx, pal, elapsed, still, mobile, zoom } = frame;
  const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.28) * 0.08);
  const tilt = frame.tilt + (still || frame.dragging ? 0 : Math.cos(elapsed * 0.22) * 0.025);
  const camera = fitStageCamera(stage, Q5_PROBES, rot, tilt, zoom, { distance: 860, zoomGain: 0.5, padding: 0.9 });
  const items: RenderItem3D[] = [];
  const labels: (() => void)[] = [];
  const obstacles: OverlayBox[] = [];

  const addLabel = (text: string, pos: Vec3, color: string, fontSize = mobile ? 10.5 : 11.5) => {
    labels.push(() => {
      const pr = project3D(pos, camera);
      writeCanvasLabel(ctx, text, pr.x, pr.y, {
        color, haloColor: pal.fundo, bounds: stage,
        font: `700 ${fontSize}px Inter, Arial, sans-serif`,
        obstacles,
      });
    });
  };

  // Peças que a etiqueta de toque não pode cobrir, mas que as legendas podem
  // ladear: um gráfico com o próprio rótulo ao lado. Separadas dos obstáculos
  // das legendas para não empurrar esse rótulo para longe do que ele nomeia.
  const reserved: OverlayBox[] = [];
  const reserve = (points: readonly Vec3[], pad = 6) => {
    const pr = points.map(pt => project3D(pt, camera));
    const xs = pr.map(q => q.x), ys = pr.map(q => q.y);
    const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad;
    reserved.push({ x, y, width: Math.max(...xs) + pad - x, height: Math.max(...ys) + pad - y });
  };

  const finish = (anchor: Vec3, hotspot: HTMLButtonElement | null) => {
    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.draw();
    for (const draw of labels) draw();
    const projected = project3D(anchor, camera);
    placeHotspot(frame, projected, hotspot, {
      canvasObstacles: [{ x: projected.x - 24, y: projected.y - 24, width: 48, height: 48 }, ...obstacles, ...reserved],
    });
  };

  return { camera, items, addLabel, reserve, finish };
}
