import type { OverlayBox } from './immersiveLayout';
import type { ImmersiveFrame, TemaDaCena } from './immersiveStage';

/**
 * Motor 3D volumétrico em Canvas 2D para cenas de Física (Blocos F1–F6).
 *
 * Projeta sólidos facetados com iluminação direcional (difusa + especular),
 * arestas chanfradas, sombras de contato e vetores 3D com ponta cônica e
 * ordenação por profundidade (z-buffer), compartilhando a casca e a medição de
 * palco de `immersiveStage.tsx`.
 */

export type Vec3 = readonly [number, number, number];

export interface StageRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface Projected3D {
  x: number;
  y: number;
  z: number;
  scale: number;
}

export interface Camera3D {
  cx: number;
  cy: number;
  scale: number;
  rotation: number;
  tilt: number;
  distance?: number;
}

export interface RenderItem3D {
  z: number;
  draw: () => void;
}

export const vAdd = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const vSub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const vScale = (a: Vec3, k: number): Vec3 => [a[0] * k, a[1] * k, a[2] * k];
export const vMix = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
export const vDot = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const vCross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const vLen = (a: Vec3): number => Math.hypot(a[0], a[1], a[2]);
export const vNorm = (a: Vec3): Vec3 => {
  const n = vLen(a) || 1;
  return [a[0] / n, a[1] / n, a[2] / n];
};

/** Mede a área livre do palco sem sobrepor título, leitura numérica, ferramentas ou rodapé. */
export function measureVolumetricStage(
  shell: HTMLDivElement | null,
  frame: Pick<ImmersiveFrame, 'width' | 'mobile'>,
): StageRect {
  const { width, mobile } = frame;
  if (!shell) return { left: 18, right: width - 18, top: 240, bottom: 450 };
  const origin = shell.getBoundingClientRect();
  const rect = (selector: string) => shell.querySelector(selector)?.getBoundingClientRect();
  const intro = rect('.cr-intro');
  const tools = rect('.cr-tools');
  const reading = rect('.cr-temp');
  const bottomHeight = rect('.cr-bottom')?.height ?? 320;
  const top = mobile
    ? Math.max((intro?.bottom ?? origin.top) + 12, (reading?.bottom ?? origin.top) + 6, (tools?.bottom ?? origin.top) + 6) - origin.top
    : 98;
  // No desktop, o palco ocupa o centro-direita livre do título e da leitura.
  const left = mobile
    ? 12
    : Math.max(width * .32, Math.min(width * .42, (intro?.right ?? origin.left + width * .38) - origin.left + 4));
  const right = mobile
    ? width - 12
    : Math.min(width - 24, (tools?.left ?? origin.right - 22) - origin.left - 8);
  const minimumStage = mobile ? 220 : 310;
  const required = Math.ceil(Math.max(mobile ? 820 : 820, top + minimumStage + 12 + bottomHeight));
  if (shell.style.minHeight !== `${required}px`) shell.style.minHeight = `${required}px`;
  return {
    left,
    right: Math.max(left + 120, right),
    top,
    bottom: Math.min(required - bottomHeight - 10, top + (mobile ? 260 : 390)),
  };
}

/** Rotaciona um ponto do mundo para coordenadas da câmera (y cresce para cima). */
export function rotateToCamera(p: Vec3, rotation: number, tilt: number): Vec3 {
  const cosR = Math.cos(rotation);
  const sinR = Math.sin(rotation);
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const rx = p[0] * cosR + p[2] * sinR;
  const rz = -p[0] * sinR + p[2] * cosR;
  const ry = p[1] * cosT - rz * sinT;
  const z = p[1] * sinT + rz * cosT;
  return [rx, ry, z];
}

export function project3D(p: Vec3, camera: Camera3D): Projected3D {
  const [rx, ry, z] = rotateToCamera(p, camera.rotation, camera.tilt);
  const dist = camera.distance ?? 820;
  const perspective = dist / Math.max(120, dist + z);
  const scale = camera.scale * perspective;
  return {
    x: camera.cx + rx * scale,
    y: camera.cy - ry * scale,
    z,
    scale,
  };
}

/** Mistura um hex com branco (>0) ou preto (<0) para iluminação realista de faces 3D. */
export function shadeHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const mixChannel = (c: number) => {
    const target = amount >= 0 ? 255 : 0;
    const t = Math.min(1, Math.abs(amount));
    return Math.round(c + (target - c) * t);
  };
  return `rgb(${mixChannel(r)}, ${mixChannel(g)}, ${mixChannel(b)})`;
}

export function hexRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

// Luz principal de estúdio (topo-frente-esquerda) no espaço da câmera.
const KEY_LIGHT: Vec3 = vNorm([-0.42, 0.72, -0.56]);
const RIM_LIGHT: Vec3 = vNorm([0.65, 0.25, 0.72]);

/**
 * Adiciona uma face poligonal 3D sombreada (difusa + especular suave + borda)
 * à fila de z-buffer. `outward` garante orientação consistente de iluminação.
 */
export function pushShadedFace(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  corners: readonly Vec3[],
  baseColor: string,
  options?: {
    alpha?: number;
    strokeColor?: string;
    strokeWidth?: number;
    shininess?: number;
    cullBackface?: boolean;
    zBias?: number;
  },
) {
  if (corners.length < 3) return;
  const camPts = corners.map(c => rotateToCamera(c, camera.rotation, camera.tilt));
  const e1 = vSub(camPts[1], camPts[0]);
  const e2 = vSub(camPts[2], camPts[0]);
  const normal = vNorm(vCross(e1, e2));
  // Em coordenadas de câmera com +z entrando na tela, faces voltadas ao observador têm normal.z < 0.
  const facing = -normal[2];
  if (options?.cullBackface && facing < -0.05) return;

  const orientedNormal: Vec3 = facing >= 0 ? normal : vScale(normal, -1);
  const diffuse = Math.max(0, vDot(orientedNormal, KEY_LIGHT));
  const rim = Math.max(0, vDot(orientedNormal, RIM_LIGHT));
  const shininess = options?.shininess ?? 0.28;
  // Half-vector para brilho especular direcional no espaço da câmera (observador em [0,0,-1]).
  const halfVec = vNorm(vAdd(KEY_LIGHT, [0, 0, -1]));
  const spec = Math.pow(Math.max(0, vDot(orientedNormal, halfVec)), 14) * shininess;
  // Mapeia iluminação para ajuste de cor entre sombra (-0.42) e destaque (+0.32).
  const shade = -0.36 + diffuse * 0.56 + rim * 0.1 + spec * 0.45;
  const fill = shadeHex(baseColor, shade);

  const projected = corners.map(c => project3D(c, camera));
  const avgZ = projected.reduce((sum, p) => sum + p.z, 0) / projected.length + (options?.zBias ?? 0);
  const alpha = options?.alpha ?? 1;
  const strokeColor = options?.strokeColor ?? shadeHex(baseColor, shade > 0 ? 0.24 : -0.35);
  const strokeWidth = options?.strokeWidth ?? 0.9;

  items.push({
    z: avgZ,
    draw: () => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fill;
      ctx.beginPath();
      projected.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.fill();
      if (strokeWidth > 0) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
      ctx.restore();
    },
  });
}

/**
 * Adiciona uma caixa 3D orientada em um referencial ortonormal `(origin, u, v, w)`
 * com dimensões `(sizeU, sizeV, sizeW)` e iluminação realista em todas as 6 faces.
 */
export function pushOrientedBox(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  origin: Vec3,
  u: Vec3,
  v: Vec3,
  w: Vec3,
  sizeU: number,
  sizeV: number,
  sizeW: number,
  colors: { top: string; front: string; side: string; bottom?: string },
  options?: { alpha?: number; shininess?: number; zBias?: number },
): Vec3[] {
  const p = (du: number, dv: number, dw: number): Vec3 =>
    vAdd(origin, vAdd(vScale(u, du * sizeU), vAdd(vScale(v, dv * sizeV), vScale(w, dw * sizeW))));
  const v000 = p(-0.5, 0, -0.5);
  const v100 = p(0.5, 0, -0.5);
  const v110 = p(0.5, 1, -0.5);
  const v010 = p(-0.5, 1, -0.5);
  const v001 = p(-0.5, 0, 0.5);
  const v101 = p(0.5, 0, 0.5);
  const v111 = p(0.5, 1, 0.5);
  const v011 = p(-0.5, 1, 0.5);

  const faces: [Vec3[], string][] = [
    [[v010, v110, v111, v011], colors.top],
    [[v000, v001, v101, v100], colors.bottom ?? colors.side],
    [[v000, v100, v110, v010], colors.front],
    [[v101, v001, v011, v111], colors.front],
    [[v001, v000, v010, v011], colors.side],
    [[v100, v101, v111, v110], colors.side],
  ];
  for (const [corners, color] of faces) {
    pushShadedFace(items, ctx, camera, corners, color, {
      alpha: options?.alpha ?? 1,
      shininess: options?.shininess ?? 0.34,
      zBias: options?.zBias,
    });
  }
  return [v000, v100, v110, v010, v001, v101, v111, v011];
}

/**
 * Desenha uma seta vetorial 3D cilíndrica com brilho especular e ponta cheia.
 */
export function pushVectorArrow3D(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  from: Vec3,
  to: Vec3,
  color: string,
  options?: {
    width?: number;
    headSize?: number;
    alpha?: number;
    dashed?: boolean;
    zBias?: number;
  },
) {
  const p = project3D(from, camera);
  const q = project3D(to, camera);
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const screenLen = Math.hypot(dx, dy);
  if (screenLen < 3) return;

  const alpha = options?.alpha ?? 1;
  const width = (options?.width ?? 3.4) * ((p.scale + q.scale) / 2);
  const head = (options?.headSize ?? 11) * Math.max(0.75, Math.min(1.25, q.scale));
  const avgZ = (p.z + q.z) / 2 + (options?.zBias ?? -8);
  const angle = Math.atan2(dy, dx);
  const shaftEnd = {
    x: q.x - Math.cos(angle) * Math.min(head * 0.72, screenLen * 0.45),
    y: q.y - Math.sin(angle) * Math.min(head * 0.72, screenLen * 0.45),
  };

  items.push({
    z: avgZ,
    draw: () => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = 'round';
      if (options?.dashed) ctx.setLineDash([5, 5]);
      // Sombra sutil sob o vetor para leitura limpa em fundo claro e escuro.
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.lineWidth = Math.max(2, width) + 1.8;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y + 1.2);
      ctx.lineTo(shaftEnd.x, shaftEnd.y + 1.2);
      ctx.stroke();

      // Corpo cilíndrico do vetor.
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.8, width);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(shaftEnd.x, shaftEnd.y);
      ctx.stroke();

      // Filete especular dando volume ao bastão.
      if (!options?.dashed) {
        ctx.strokeStyle = shadeHex(color, 0.48);
        ctx.lineWidth = Math.max(0.8, width * 0.28);
        ctx.beginPath();
        ctx.moveTo(p.x - Math.sin(angle) * width * 0.2, p.y + Math.cos(angle) * width * 0.2);
        ctx.lineTo(shaftEnd.x - Math.sin(angle) * width * 0.2, shaftEnd.y + Math.cos(angle) * width * 0.2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Ponta triangular chanfrada (duas metades com iluminação distinta).
      const leftWing = {
        x: q.x - head * Math.cos(angle - 0.42),
        y: q.y - head * Math.sin(angle - 0.42),
      };
      const rightWing = {
        x: q.x - head * Math.cos(angle + 0.42),
        y: q.y - head * Math.sin(angle + 0.42),
      };
      const midBase = {
        x: q.x - head * 0.8 * Math.cos(angle),
        y: q.y - head * 0.8 * Math.sin(angle),
      };
      ctx.fillStyle = shadeHex(color, 0.16);
      ctx.beginPath();
      ctx.moveTo(q.x, q.y);
      ctx.lineTo(leftWing.x, leftWing.y);
      ctx.lineTo(midBase.x, midBase.y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = shadeHex(color, -0.18);
      ctx.beginPath();
      ctx.moveTo(q.x, q.y);
      ctx.lineTo(midBase.x, midBase.y);
      ctx.lineTo(rightWing.x, rightWing.y);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    },
  });
}

/** Escreve legenda nítida no canvas com contorno da cor do fundo e registra obstáculo. */
export function writeCanvasLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  rawX: number,
  rawY: number,
  options: {
    color: string;
    haloColor: string;
    bounds: StageRect;
    font?: string;
    alpha?: number;
    obstacles?: OverlayBox[];
  },
) {
  ctx.save();
  ctx.font = options.font ?? '700 13px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = options.alpha ?? 1;
  const measured = typeof ctx.measureText === 'function' ? ctx.measureText(text).width : text.length * 7;
  const half = measured / 2 + 6;
  const x = Math.max(options.bounds.left + half, Math.min(options.bounds.right - half, rawX));
  const y = Math.max(options.bounds.top + 12, Math.min(options.bounds.bottom - 12, rawY));
  ctx.lineJoin = 'round';
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = options.haloColor;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = options.color;
  ctx.fillText(text, x, y);
  ctx.restore();
  options.obstacles?.push({ x: x - half, y: y - 11, width: half * 2, height: 22 });
}

/** Sombra suave projetada no plano horizontal (y = baseY) para ancorar o aparato 3D. */
export function paintGroundShadow(
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  corners: readonly Vec3[],
  tema: TemaDaCena,
) {
  const pts = corners.map(c => project3D(c, camera));
  ctx.save();
  ctx.fillStyle = tema === 'noite' ? 'rgba(2, 6, 14, 0.48)' : 'rgba(42, 33, 24, 0.14)';
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
