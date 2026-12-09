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
  /**
   * Segundo palco possível no desktop: mais largo e mais baixo, abaixo do
   * título e à direita da leitura numérica. `fitStageCamera` escolhe entre os
   * dois conforme o formato do aparato.
   */
  alternate?: StageRect;
  /** Palco principal original, guardado na primeira escolha (ver fitStageCamera). */
  main?: StageRect;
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
  if (mobile) {
    return {
      left,
      right: Math.max(left + 120, right),
      top,
      bottom: Math.min(required - bottomHeight - 10, top + 260),
    };
  }
  // O rodapé começa com uns 120 px de degradê transparente antes do texto; o
  // palco avança 30 px nele. Antes parava 10 px acima e o aparato ficava num
  // retângulo de ~346 × 312 numa cena de 728 × 881.
  const bottom = Math.min(required - bottomHeight + 30, top + 420);
  const main: StageRect = { left, right: Math.max(left + 120, right), top, bottom };
  // A faixa abaixo do título, à direita da leitura numérica, ficava vazia. Ela
  // vira um segundo palco, largo e baixo, para aparato deitado (pista,
  // trajetória, mola).
  const altTop = Math.max(top, (intro?.bottom ?? origin.top + 200) - origin.top + 10);
  const altLeft = Math.max(24, (reading?.right ?? origin.left + 200) - origin.left + 18);
  if (bottom - altTop >= 160 && main.right - altLeft > main.right - main.left + 40) {
    main.alternate = { left: altLeft, right: main.right, top: altTop, bottom };
  }
  return main;
}

const stageChoice = new Map<string, 'main' | 'alternate'>();

/**
 * Enquadra os pontos de sonda no melhor dos dois palcos e estreita `stage` para
 * o escolhido, de modo que as legendas presas a `stage` fiquem no mesmo espaço
 * que o aparato; vale a última chamada do quadro. A troca de palco exige 8% de
 * ganho: o balanço ocioso da câmera muda as projeções a cada quadro, e sem essa
 * folga a cena pulava de um retângulo para o outro quando os dois davam escala
 * parecida.
 */
export function fitStageCamera(
  stage: StageRect,
  probePts: readonly Vec3[],
  rot: number,
  tilt: number,
  zoom: number,
  options: { distance: number; zoomGain: number; padding?: number },
): Camera3D {
  const probeCam: Camera3D = { cx: 0, cy: 0, scale: 1, rotation: rot, tilt, distance: options.distance };
  const projected = probePts.map(p => project3D(p, probeCam));
  const minPx = Math.min(...projected.map(p => p.x));
  const maxPx = Math.max(...projected.map(p => p.x));
  const minPy = Math.min(...projected.map(p => p.y));
  const maxPy = Math.max(...projected.map(p => p.y));
  const spanX = Math.max(120, maxPx - minPx);
  const spanY = Math.max(110, maxPy - minPy);
  const pad = options.padding ?? 0.9;
  const scaleIn = (r: StageRect) => Math.min(((r.right - r.left) * pad) / spanX, ((r.bottom - r.top) * pad) / spanY);
  if (stage.alternate) {
    // Os dois retângulos originais ficam guardados: há pintores que enquadram
    // duas vezes no mesmo quadro (sondas genéricas, depois as do aparato da
    // etapa), e a primeira escolha não pode consumir o palco que a segunda
    // precisaria.
    const main = stage.main ?? { left: stage.left, right: stage.right, top: stage.top, bottom: stage.bottom };
    stage.main = main;
    // Chave arredondada e mapa limitado: as sondas do plano inclinado dependem
    // do ângulo, que anima entre cenários e geraria uma chave nova por quadro.
    const key = probePts.map(p => p.map(Math.round).join(',')).join(';');
    if (stageChoice.size > 64 && !stageChoice.has(key)) stageChoice.clear();
    const previous = stageChoice.get(key) ?? 'main';
    const mainScale = scaleIn(main), altScale = scaleIn(stage.alternate);
    const pick = previous === 'main'
      ? (altScale > mainScale * 1.08 ? 'alternate' : 'main')
      : (mainScale > altScale * 1.08 ? 'main' : 'alternate');
    stageChoice.set(key, pick);
    const { left, right, top, bottom } = pick === 'alternate' ? stage.alternate : main;
    Object.assign(stage, { left, right, top, bottom });
  }
  const fitScale = scaleIn(stage) * (0.94 + (zoom - 1) * options.zoomGain);
  return {
    cx: (stage.left + stage.right) / 2 - ((minPx + maxPx) / 2) * fitScale,
    cy: (stage.top + stage.bottom) / 2 - ((minPy + maxPy) / 2) * fitScale,
    scale: fitScale,
    rotation: rot,
    tilt,
    distance: options.distance,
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

const LABEL_BOXES = new WeakSet<OverlayBox>();
/** Tentativas, da mais perto à mais longe: acima, abaixo, depois ao lado (dx em meias larguras). */
const LABEL_NUDGES: readonly (readonly [number, number])[] = [
  [0, -18], [0, 18], [0, -34], [0, 34], [1.1, 0], [-1.1, 0], [1.1, -18], [-1.1, -18], [1.1, 18], [-1.1, 18],
];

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
  const clampX = (v: number) => Math.max(options.bounds.left + half, Math.min(options.bounds.right - half, v));
  const clampY = (v: number) => Math.max(options.bounds.top + 12, Math.min(options.bounds.bottom - 12, v));
  // Legenda não pousa em cima de outra legenda. As cenas posicionam cada uma à
  // mão, perto do que nomeia, e em várias etapas duas caíam no mesmo lugar
  // ("F = 20 N" sobre "W = +42 J", "Ec_i" sobre "Ec"). Só as caixas de legenda
  // contam aqui: as do aparato servem para a etiqueta da cena, e fugir delas
  // levaria o texto para longe do que ele nomeia.
  const labels = (options.obstacles ?? []).filter(box => LABEL_BOXES.has(box));
  const hits = (cx: number, cy: number) => labels.some(box =>
    cx - half < box.x + box.width && cx + half > box.x && cy - 10 < box.y + box.height && cy + 10 > box.y);
  let x = clampX(rawX), y = clampY(rawY);
  if (hits(x, y)) {
    const spot = LABEL_NUDGES
      .map(([dx, dy]) => [clampX(rawX + dx * half), clampY(rawY + dy)] as const)
      .find(([cx, cy]) => !hits(cx, cy));
    if (spot) [x, y] = spot;
  }
  ctx.lineJoin = 'round';
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = options.haloColor;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = options.color;
  ctx.fillText(text, x, y);
  ctx.restore();
  const box = { x: x - half, y: y - 11, width: half * 2, height: 22 };
  LABEL_BOXES.add(box);
  options.obstacles?.push(box);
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

/** Grade de bancada em perspectiva sobre o plano horizontal `y` para ancorar cenas 3D. */
export function paintFloorGrid(
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  bounds: { xMin: number; xMax: number; zMin: number; zMax: number; y: number; stepX?: number; stepZ?: number },
  color: string,
) {
  const stepX = bounds.stepX ?? 28;
  const stepZ = bounds.stepZ ?? 24;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let x = bounds.xMin; x <= bounds.xMax + 0.5; x += stepX) {
    const a = project3D([x, bounds.y, bounds.zMin], camera);
    const b = project3D([x, bounds.y, bounds.zMax], camera);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  for (let z = bounds.zMin; z <= bounds.zMax + 0.5; z += stepZ) {
    const a = project3D([bounds.xMin, bounds.y, z], camera);
    const b = project3D([bounds.xMax, bounds.y, z], camera);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  ctx.restore();
}

/** Constrói base ortonormal `(axis, u, v)` ao longo do vetor `dir`. */
function orthonormalBasis(dir: Vec3): { axis: Vec3; u: Vec3; v: Vec3 } {
  const axis = vNorm(dir);
  const ref: Vec3 = Math.abs(axis[1]) < 0.85 ? [0, 1, 0] : [1, 0, 0];
  const u = vNorm(vCross(axis, ref));
  const v = vNorm(vCross(axis, u));
  return { axis, u, v };
}

/** Fio ou cabo tensionado 3D com sombreamento cilíndrico e filete especular. */
export function pushRope3D(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  from: Vec3,
  to: Vec3,
  color: string,
  options?: { width?: number; alpha?: number; zBias?: number },
) {
  const a = project3D(from, camera);
  const b = project3D(to, camera);
  const w = (options?.width ?? 2.8) * ((a.scale + b.scale) / 2);
  const alpha = options?.alpha ?? 1;
  items.push({
    z: (a.z + b.z) / 2 + (options?.zBias ?? -4),
    draw: () => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.24)';
      ctx.lineWidth = Math.max(2, w + 1.4);
      ctx.beginPath(); ctx.moveTo(a.x, a.y + 1); ctx.lineTo(b.x, b.y + 1); ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, w);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.strokeStyle = shadeHex(color, 0.45);
      ctx.lineWidth = Math.max(0.7, w * 0.28);
      ctx.beginPath(); ctx.moveTo(a.x - 0.8, a.y - 0.6); ctx.lineTo(b.x - 0.8, b.y - 0.6); ctx.stroke();
      ctx.restore();
    },
  });
}

/**
 * Mola helicoidal 3D real entre `from` e `to`: à medida que a distância muda,
 * o passo de cada espira alonga ou comprime com profundidade e brilho metálico.
 */
export function pushHelicalSpring3D(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  from: Vec3,
  to: Vec3,
  color: string,
  options?: { coils?: number; radius?: number; wireWidth?: number; alpha?: number; zBias?: number },
) {
  const span = vSub(to, from);
  const totalLen = vLen(span);
  if (totalLen < 4) return;
  const coils = options?.coils ?? 8;
  const radius = options?.radius ?? 10;
  const wireW = options?.wireWidth ?? 2.5;
  const alpha = options?.alpha ?? 1;
  const zBias = options?.zBias ?? -8;
  const { axis, u, v } = orthonormalBasis(span);

  const lead = Math.min(10, totalLen * 0.14);
  const bodyLen = Math.max(4, totalLen - lead * 2);
  const samples = coils * 10;
  const pts: Vec3[] = [from, vAdd(from, vScale(axis, lead * 0.7))];
  for (let i = 0; i <= samples; i++) {
    const f = i / samples;
    const angle = f * coils * Math.PI * 2;
    const envelope = Math.sin(Math.min(1, f * 8) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - f) * 8) * Math.PI * 0.5);
    const r = radius * envelope;
    const along = lead + f * bodyLen;
    pts.push(
      vAdd(
        from,
        vAdd(vScale(axis, along), vAdd(vScale(u, Math.cos(angle) * r), vScale(v, Math.sin(angle) * r))),
      ),
    );
  }
  pts.push(vAdd(from, vScale(axis, totalLen - lead * 0.7)), to);

  const proj = pts.map(p => project3D(p, camera));
  for (let i = 0; i < proj.length - 1; i++) {
    const p0 = proj[i];
    const p1 = proj[i + 1];
    const avgZ = (p0.z + p1.z) / 2;
    const w = Math.max(1.4, wireW * ((p0.scale + p1.scale) / 2));
    // Espiras de frente recebem brilho metálico; espiras de trás escurecem para dar volume real.
    const frontFactor = i > 1 && i < proj.length - 3 ? Math.sin(((i - 2) / samples) * coils * Math.PI * 2) : 0;
    const segColor = shadeHex(color, frontFactor < 0 ? 0.22 : -0.22);
    items.push({
      z: avgZ + zBias,
      draw: () => {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.lineWidth = w + 1.2;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y + 0.8); ctx.lineTo(p1.x, p1.y + 0.8); ctx.stroke();
        ctx.strokeStyle = segColor;
        ctx.lineWidth = w;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
        ctx.restore();
      },
    });
  }
}

/** Disco circular 3D orientado (para pratos de balança, polias, órbitas e anéis). */
export function pushDisc3D(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  center: Vec3,
  normalDir: Vec3,
  radius: number,
  color: string,
  options?: { segments?: number; alpha?: number; strokeColor?: string; shininess?: number; zBias?: number },
) {
  const segs = options?.segments ?? 20;
  const { u, v } = orthonormalBasis(normalDir);
  const corners: Vec3[] = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    corners.push(vAdd(center, vAdd(vScale(u, Math.cos(a) * radius), vScale(v, Math.sin(a) * radius))));
  }
  pushShadedFace(items, ctx, camera, corners, color, {
    alpha: options?.alpha ?? 1,
    strokeColor: options?.strokeColor,
    shininess: options?.shininess ?? 0.36,
    zBias: options?.zBias,
  });
}

/** Esfera 3D com gradiente especular e halo opcional (planetas, satélites, pêndulos, projéteis, cargas). */
export function pushSphere3D(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  center: Vec3,
  radius: number,
  color: string,
  options?: { alpha?: number; glowColor?: string; glowRadiusScale?: number; zBias?: number },
) {
  const p = project3D(center, camera);
  const r = Math.max(2.5, radius * p.scale);
  const alpha = options?.alpha ?? 1;
  const z = p.z + (options?.zBias ?? -6);

  if (options?.glowColor) {
    const gr = r * (options.glowRadiusScale ?? 2.1);
    items.push({
      z: z + 2,
      draw: () => {
        ctx.save();
        ctx.globalAlpha = alpha * 0.45;
        const grad = ctx.createRadialGradient(p.x, p.y, r * 0.35, p.x, p.y, gr);
        grad.addColorStop(0, hexRgba(options.glowColor!, 0.9));
        grad.addColorStop(0.55, hexRgba(options.glowColor!, 0.25));
        grad.addColorStop(1, hexRgba(options.glowColor!, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, gr, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
    });
  }

  items.push({
    z,
    draw: () => {
      ctx.save();
      ctx.globalAlpha = alpha;
      const grad = ctx.createRadialGradient(p.x - r * 0.32, p.y - r * 0.34, r * 0.08, p.x, p.y, r);
      grad.addColorStop(0, shadeHex(color, 0.52));
      grad.addColorStop(0.45, color);
      grad.addColorStop(1, shadeHex(color, -0.48));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
  });
}

/** Curva 3D (órbitas elípticas, trilho de loop vertical, trajetórias parabólicas e círculos). */
export function pushPolyline3D(
  items: RenderItem3D[],
  ctx: CanvasRenderingContext2D,
  camera: Camera3D,
  points: readonly Vec3[],
  color: string,
  options?: { width?: number; alpha?: number; dashed?: boolean; closed?: boolean; zBias?: number },
) {
  if (points.length < 2) return;
  const proj = points.map(pt => project3D(pt, camera));
  const avgZ = proj.reduce((s, p) => s + p.z, 0) / proj.length + (options?.zBias ?? 0);
  const w = options?.width ?? 2;
  const alpha = options?.alpha ?? 1;
  items.push({
    z: avgZ,
    draw: () => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (options?.dashed) ctx.setLineDash([5, 5]);
      ctx.beginPath();
      proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      if (options?.closed) ctx.closePath();
      ctx.stroke();
      ctx.restore();
    },
  });
}
