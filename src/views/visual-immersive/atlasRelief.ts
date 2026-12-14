import { easeBetween } from './cardiacCycle';

/**
 * Relevo 3D das ilustrações do atlas: a mesma pintura, deslocada em
 * profundidade por um mapa calculado a partir dela (Depth Anything V2 Small,
 * Apache-2.0; ver `public/visual-assets/RELEVO.md`). No coração, vasos ficam à
 * frente, paredes no meio e cavidades ao fundo; no pulmão, a traqueia sai da
 * frente dos lobos. A cena gira de verdade em vez de inclinar uma lâmina plana.
 *
 * Este módulo é só a geometria, sem WebGL, para rodar em teste: o shader e o
 * cálculo dos rótulos usam as mesmas fórmulas, e é isso que mantém a etiqueta
 * e a área de toque em cima da estrutura com a ilustração girada.
 *
 * O desenho só tem frente. O giro fica em torno de ±0,5 rad: além disso
 * apareceriam as laterais esticadas de uma superfície que ninguém desenhou.
 */

/** Deformação do batimento do coração; as outras ilustrações usam `NO_WARP`. */
export type ReliefWarp = {
  /** Faixa vertical que encurta com a sístole ventricular. */
  ventricle: readonly [number, number];
  /** Faixa dos átrios: sobe em `atrium` e desce em `atriumEnd`. */
  atrium: readonly [number, number];
  atriumEnd: readonly [number, number];
  /** Estreitamento: ventrículo, átrio na sístole ventricular, átrio na atrial. */
  narrow: readonly [number, number, number];
  /** Deslocamento vertical: ápice sobe, átrio desce. */
  shift: readonly [number, number];
};

export const HEART_WARP: ReliefWarp = {
  ventricle: [.43, .94], atrium: [.255, .365], atriumEnd: [.40, .50],
  narrow: [.22, 0, .036], shift: [.113, .012],
};

/** Ilustração que não se deforma: as faixas existem, os coeficientes são zero. */
export const NO_WARP: ReliefWarp = {
  ventricle: [0, 1], atrium: [0, 1], atriumEnd: [0, 1], narrow: [0, 0, 0], shift: [0, 0],
};

export const REST_BEAT: ReliefBeat = { ventricular: 0, atrial: 0 };

export type ReliefBeat = { ventricular: number; atrial: number };
export type ReliefPose = { yaw: number; pitch: number };
export type ReliefPoint = readonly [number, number];

/**
 * Profundidade em unidades da altura da ilustração. 0,36 foi o que o
 * protótipo aprovado usou: menos que isso o giro volta a parecer lâmina, mais
 * que isso as paredes entre vaso e câmara esticam a pintura.
 */
export const RELIEF_DEPTH = .36;
/** Valor do mapa que fica no plano do quadro: o miocárdio, não os vasos. */
export const RELIEF_REST = .45;
/** Distância da câmera, a mesma perspectiva suave das outras cenas. */
export const RELIEF_DISTANCE = 3.2;
/** Folga em volta do quadro, para o que se aproxima da câmera não ser cortado. */
export const RELIEF_MARGIN = .1;
/** Escala que desconta a ampliação da perspectiva e mantém a peça no palco medido. */
export const RELIEF_FIT = .93;

export function warpRow(y: number, warp: ReliefWarp, beat: ReliefBeat) {
  const ventricle = easeBetween(y, ...warp.ventricle);
  const atrium = easeBetween(y, ...warp.atrium) * (1 - easeBetween(y, ...warp.atriumEnd));
  const [nv, na, nb] = warp.narrow;
  return {
    width: 1 - (nv * ventricle + na * atrium) * beat.ventricular - nb * atrium * beat.atrial,
    y: y - warp.shift[0] * ventricle * beat.ventricular + warp.shift[1] * atrium * beat.atrial,
  };
}

/** Do ponto da ilustração em repouso ao ponto na fase atual do batimento. */
export function warpPoint([x, y]: ReliefPoint, warp: ReliefWarp, beat: ReliefBeat): ReliefPoint {
  const row = warpRow(y, warp, beat);
  return [.51 + (x - .51) * row.width, row.y];
}

/**
 * Caminho inverso, para achar no mapa a profundidade de um ponto já
 * deformado. A deformação desloca no máximo 13% da altura, de forma suave, e
 * a iteração de ponto fixo converge em poucas voltas.
 */
export function unwarpPoint([x, y]: ReliefPoint, warp: ReliefWarp, beat: ReliefBeat): ReliefPoint {
  let source = y;
  for (let step = 0; step < 6; step++) source += y - warpRow(source, warp, beat).y;
  return [.51 + (x - .51) / warpRow(source, warp, beat).width, source];
}

/** Giro em torno do eixo vertical e depois do horizontal: linhas da matriz. */
export function reliefRotation({ yaw, pitch }: ReliefPose) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  return [
    [cy, 0, sy],
    [sp * sy, cp, -sp * cy],
    [-cp * sy, sp, cp * cy],
  ] as const;
}

/**
 * Posição na tela, em alturas da ilustração a partir do centro do quadro
 * (y para cima), de um ponto já deformado com a profundidade `depth` do mapa.
 */
export function projectRelief(point: ReliefPoint, depth: number, aspect: number, pose: ReliefPose) {
  const [u, v] = point;
  const p = [(u - .5) * aspect, .5 - v, (depth - RELIEF_REST) * RELIEF_DEPTH];
  const [a, b, c] = reliefRotation(pose);
  const x = a[0] * p[0] + a[1] * p[1] + a[2] * p[2];
  const y = b[0] * p[0] + b[1] * p[1] + b[2] * p[2];
  const z = c[0] * p[0] + c[1] * p[1] + c[2] * p[2];
  const k = RELIEF_DISTANCE / (RELIEF_DISTANCE - z) * RELIEF_FIT;
  return { x: x * k, y: y * k, z };
}

/** Amostra bilinear do mapa de profundidade, de 0 a 1 nos dois eixos. */
export function sampleDepth(depth: Float32Array, width: number, height: number, [u, v]: ReliefPoint) {
  const x = Math.max(0, Math.min(width - 1, u * (width - 1)));
  const y = Math.max(0, Math.min(height - 1, v * (height - 1)));
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const x1 = Math.min(width - 1, x0 + 1), y1 = Math.min(height - 1, y0 + 1);
  const fx = x - x0, fy = y - y0;
  const top = depth[y0 * width + x0] * (1 - fx) + depth[y0 * width + x1] * fx;
  const bottom = depth[y1 * width + x0] * (1 - fx) + depth[y1 * width + x1] * fx;
  return top * (1 - fy) + bottom * fy;
}

export interface DepthGrid {
  depth: Float32Array;
  width: number;
  height: number;
}

/** Máscara de uma peça em baixa resolução: de 0 (fundo) a 255 (peça), com borda esfumada. */
export interface PieceMask {
  data: Uint8Array;
  width: number;
  height: number;
  /** Células de margem em cada lado, além da caixa do recorte. */
  pad?: number;
}

/** Transformação afim: (u, v) → (a·u + b·v + c, d·u + e·v + f). */
export type ReliefAffine = readonly [number, number, number, number, number, number];

/** Uma peça no quadro atual: onde ela fica e de onde cada ponto dela veio. */
export interface ReliefPiece {
  /** Caixa que a máscara cobre na ilustração parada (x, y, largura, altura). */
  box: readonly [number, number, number, number];
  mask: PieceMask;
  /** Leva um ponto da tela de volta ao ponto da ilustração parada. */
  inverse: ReliefAffine;
  /** Retângulo que a peça ocupa na tela agora: x0, y0, x1, y1. */
  bounds: readonly [number, number, number, number];
  /**
   * A peça tapa o relevo de baixo em vez de se somar a ele. A enzima do vírus
   * anda por cima das fitas de RNA: somado, o volume dela herdava as cristas
   * das fitas e a malha riscava a esfera.
   */
  solid?: boolean;
}

/** Peças móveis do quadro; `key` muda quando alguma peça muda de lugar. */
export interface ReliefLayout {
  key: string;
  pieces: readonly ReliefPiece[];
}

const resampled = new WeakMap<Float32Array, { width: number; height: number; depth: Float32Array }>();

/** O fundo na resolução do quadro, uma vez só por tamanho: ele não se move. */
function plateAt(plate: DepthGrid, width: number, height: number) {
  const cached = resampled.get(plate.depth);
  if (cached && cached.width === width && cached.height === height) return cached.depth;
  const depth = new Float32Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      depth[y * width + x] = sampleDepth(plate.depth, plate.width, plate.height, [x / (width - 1), y / (height - 1)]);
    }
  }
  resampled.set(plate.depth, { width, height, depth });
  return depth;
}

/**
 * Relevo de um quadro com peças móveis: o fundo sem as peças e, somado a ele,
 * o relevo de cada peça levado até onde ela está.
 *
 * A peça leva o próprio volume, não a altura absoluta: a diferença entre o mapa
 * original e o fundo no lugar de onde ela saiu. Levar a altura absoluta para
 * um fundo de outra altura criava um degrau na borda, e a malha esticava a
 * pintura ali em riscos escuros.
 *
 * Cada peça só percorre o retângulo que ocupa. Percorrer o quadro inteiro uma
 * vez por peça custava uns 45 ms na aglutinação (oito peças), mais que um
 * quadro inteiro de animação.
 */
export function composeDepth(original: DepthGrid, plate: DepthGrid, layout: ReliefLayout, width: number, height: number): DepthGrid {
  const depth = plateAt(plate, width, height).slice();
  const { depth: source, width: sw, height: sh } = original;
  for (const { box, mask, inverse: [a, b, c, d, e, f], bounds, solid } of layout.pieces) {
    const x0 = Math.max(0, Math.floor(bounds[0] * (width - 1)));
    const x1 = Math.min(width - 1, Math.ceil(bounds[2] * (width - 1)));
    const y0 = Math.max(0, Math.floor(bounds[1] * (height - 1)));
    const y1 = Math.min(height - 1, Math.ceil(bounds[3] * (height - 1)));
    const mw = mask.width, mh = mask.height, data = mask.data;
    for (let y = y0; y <= y1; y++) {
      const v = y / (height - 1);
      for (let x = x0; x <= x1; x++) {
        const u = x / (width - 1);
        const su = a * u + b * v + c, sv = d * u + e * v + f;
        // Máscara com borda esfumada, em leitura bilinear: a borda vira rampa.
        const mx = (su - box[0]) / box[2] * mw - .5, my = (sv - box[1]) / box[3] * mh - .5;
        if (mx <= -1 || my <= -1 || mx >= mw || my >= mh) continue;
        const mx0 = Math.floor(mx), my0 = Math.floor(my), fx = mx - mx0, fy = my - my0;
        const m = (cx: number, cy: number) => cx < 0 || cy < 0 || cx >= mw || cy >= mh ? 0 : data[cy * mw + cx];
        const weight = ((m(mx0, my0) * (1 - fx) + m(mx0 + 1, my0) * fx) * (1 - fy)
          + (m(mx0, my0 + 1) * (1 - fx) + m(mx0 + 1, my0 + 1) * fx) * fy) / 255;
        if (weight <= 0) continue;
        const index = y * width + x;
        const height = sampleDepth(source, sw, sh, [su, sv]);
        if (solid) {
          depth[index] += (height - depth[index]) * weight;
          continue;
        }
        const bump = height - sampleDepth(plate.depth, plate.width, plate.height, [su, sv]);
        depth[index] += bump * weight;
      }
    }
  }
  return { depth, width, height };
}
