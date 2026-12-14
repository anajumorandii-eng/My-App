import data from './atlasPieces.data.json';
import type { AtlasPoint } from './atlasArtwork';
import type { PieceMask, ReliefLayout, ReliefPiece } from './atlasRelief';

/**
 * Peças móveis das ilustrações de atlas.
 *
 * A pintura é uma imagem só, então nada nela se move sozinho: as fibras e os
 * brilhos andavam por cima de cromossomos parados. `scripts/recortar-pecas-atlas.py`
 * separa cada peça (cromátide, hemácia, flor, ramo da forquilha) num recorte
 * próprio e deixa um fundo sem ela, com o buraco preenchido quando havia
 * pintura atrás. A cena desenha o fundo e põe as peças por cima, cada uma com o
 * deslocamento da etapa: é isso que deixa a separação e a junção acontecerem
 * na própria ilustração, como as fitas na PCR.
 */

/** Caixa do recorte na ilustração: x, y, largura e altura, de 0 a 1. */
export type PieceBox = readonly [number, number, number, number];

export interface AtlasCut {
  plate: string | null;
  pieces: Readonly<Record<string, PieceBox>>;
}

// O JSON tipa cada caixa como `number[]`; o teste confere que são quatro números.
export const ATLAS_CUTS: Readonly<Record<string, AtlasCut>> = data as unknown as Record<string, AtlasCut>;

export function pieceUrl(art: string, name: string) {
  const slash = art.lastIndexOf('/');
  const stem = art.slice(slash + 1).replace(/\.webp$/, '');
  return `${art.slice(0, slash)}/pieces/${stem}/${name}.webp`;
}

export interface PieceMove {
  dx?: number;
  dy?: number;
  /** Radianos, no sentido horário da tela. */
  rotate?: number;
  scale?: number;
  opacity?: number;
  /** Centro do giro e da escala; por padrão, o centro da peça. */
  pivot?: AtlasPoint;
  /** O relevo da peça tapa o de baixo em vez de se somar (ver `ReliefPiece.solid`). */
  solid?: boolean;
}

export type PieceMoves = Readonly<Record<string, PieceMove | undefined>>;

/** Um estado do movimento desenhado com certa opacidade. */
export interface PieceLayer {
  amount: number;
  opacity: number;
  loop: number;
}

/**
 * `reset`: a separação não volta atrás (cromátides não se reúnem depois da
 * anáfase). O ciclo segura o fim e dissolve para o começo, em vez de
 * desfazer o movimento, que ensinaria o processo ao contrário.
 * `return`: o vaivém faz parte do fenômeno (o par X e Y pareia e se separa).
 */
export type PieceTimeline = 'reset' | 'return';

export function easeInOut(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
}

export function pieceLayers(progress: number, loop: number, timeline: PieceTimeline): PieceLayer[] {
  const p = ((progress % 1) + 1) % 1;
  if (timeline === 'return') {
    const amount = p < .1 ? 0 : p < .42 ? easeInOut((p - .1) / .32) : p < .62 ? 1 : p < .92 ? 1 - easeInOut((p - .62) / .3) : 0;
    return [{ amount, opacity: 1, loop }];
  }
  if (p < .12) return [{ amount: 0, opacity: 1, loop }];
  if (p < .56) return [{ amount: easeInOut((p - .12) / .44), opacity: 1, loop }];
  if (p < .86) return [{ amount: 1, opacity: 1, loop }];
  const fade = easeInOut((p - .86) / .14);
  return [{ amount: 1, opacity: 1 - fade, loop }, { amount: 0, opacity: fade, loop: loop + 1 }];
}

/** Valor de `from` a `to` conforme `amount`, restrito a um trecho do movimento. */
export function stage(amount: number, from: number, to: number, start = 0, end = 1) {
  return from + (to - from) * easeInOut((amount - start) / (end - start));
}

/**
 * As peças `<prefixo>0`, `<prefixo>1`, ... de uma ilustração, na ordem do
 * recorte (da esquerda para a direita). O número de manchas sai do recorte
 * (`split` em `scripts/pecas-atlas.json`), e a cena não precisa repeti-lo.
 */
export function piecesNamed(art: string, prefix: string): string[] {
  const names = Object.keys(ATLAS_CUTS[art]?.pieces ?? {}).filter(name => /^\d+$/.test(name.slice(prefix.length)) && name.startsWith(prefix));
  return names.sort((a, b) => Number(a.slice(prefix.length)) - Number(b.slice(prefix.length)));
}

/** Entrada escalonada: a peça `index` de `count` chega entre `start` e `end`, cada uma num trecho `span`. */
export function staggered(amount: number, index: number, count: number, start: number, end: number, span: number) {
  const begin = start + (end - start - span) * (count > 1 ? index / (count - 1) : 0);
  return stage(amount, 0, 1, begin, begin + span);
}

function centerOf([x, y, w, h]: PieceBox): AtlasPoint {
  return [x + w / 2, y + h / 2];
}

/**
 * Leva um ponto da ilustração para onde a peça o carrega. `ratio` é largura
 * sobre altura da ilustração: o giro é feito em pixels, não nas coordenadas
 * 0..1, que esticariam a peça numa ilustração que não é quadrada.
 */
export function movePiecePoint(point: AtlasPoint, box: PieceBox, move: PieceMove | undefined, ratio: number): AtlasPoint {
  if (!move) return point;
  const [px, py] = move.pivot ?? centerOf(box);
  const scale = move.scale ?? 1;
  const angle = move.rotate ?? 0;
  const u = (point[0] - px) * scale;
  const v = (point[1] - py) * scale / ratio;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return [px + u * cos - v * sin + (move.dx ?? 0), py + (u * sin + v * cos) * ratio + (move.dy ?? 0)];
}

/** O caminho inverso de `movePiecePoint`: de onde, na ilustração parada, veio um ponto da tela. */
export function unmovePiecePoint(point: AtlasPoint, box: PieceBox, move: PieceMove | undefined, ratio: number): AtlasPoint {
  if (!move) return point;
  const [px, py] = move.pivot ?? centerOf(box);
  const scale = move.scale ?? 1;
  const angle = move.rotate ?? 0;
  const u = point[0] - px - (move.dx ?? 0);
  const v = (point[1] - py - (move.dy ?? 0)) / ratio;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return [px + (u * cos + v * sin) / scale, py + (-u * sin + v * cos) / scale * ratio];
}

/**
 * Borda macia da máscara: alarga dois pixels e esfuma outros três, para o
 * volume da peça entrar no fundo em rampa, não em degrau.
 */
export function softenMask(alpha: Uint8Array, width: number, height: number, grow = 2, blur = 3) {
  const pass = (source: Uint8Array, radius: number, reduce: (values: number[]) => number) => {
    const horizontal = new Uint8Array(source.length);
    const result = new Uint8Array(source.length);
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const values: number[] = [];
      for (let k = -radius; k <= radius; k++) values.push(source[y * width + Math.min(width - 1, Math.max(0, x + k))]);
      horizontal[y * width + x] = reduce(values);
    }
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const values: number[] = [];
      for (let k = -radius; k <= radius; k++) values.push(horizontal[Math.min(height - 1, Math.max(0, y + k)) * width + x]);
      result[y * width + x] = reduce(values);
    }
    return result;
  };
  const grown = pass(alpha, grow, values => Math.max(...values));
  return pass(grown, blur, values => Math.round(values.reduce((sum, value) => sum + value, 0) / values.length));
}

const STEP = .004;

function snap(value: number | undefined) {
  return Math.round((value ?? 0) / STEP) * STEP;
}

/** A peça como o relevo a usa: o inverso do movimento como afim e o retângulo que ela ocupa. */
export function reliefPiece(box: PieceBox, move: PieceMove | undefined, ratio: number, mask: PieceMask): ReliefPiece {
  // O movimento é afim; três pontos bastam para ler os coeficientes do inverso.
  const [c, f] = unmovePiecePoint([0, 0], box, move, ratio);
  const [ua, ud] = unmovePiecePoint([1, 0], box, move, ratio);
  const [ub, ue] = unmovePiecePoint([0, 1], box, move, ratio);
  // A máscara tem margem: a caixa que ela cobre é a do recorte alargada.
  const pad = mask.pad ?? 0;
  const padX = box[2] * pad / Math.max(1, mask.width - 2 * pad);
  const padY = box[3] * pad / Math.max(1, mask.height - 2 * pad);
  const covered = [box[0] - padX, box[1] - padY, box[2] + 2 * padX, box[3] + 2 * padY] as const;
  const [x, y, w, h] = covered;
  const corners = ([[x, y], [x + w, y], [x, y + h], [x + w, y + h]] as const).map(corner => movePiecePoint(corner, box, move, ratio));
  const xs = corners.map(point => point[0]), ys = corners.map(point => point[1]);
  return {
    box: covered, mask,
    inverse: [ua - c, ub - c, c, ud - f, ue - f, f],
    bounds: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
    solid: move?.solid,
  };
}

const masks = new WeakMap<HTMLImageElement, PieceMask | null>();

/** Margem da máscara, em células, além da caixa do recorte: cabe o alargamento e o esfumado. */
const MASK_PAD = 6;

/**
 * Máscara da peça a partir do alfa do recorte, em até 96 px, lida uma vez só.
 * A caixa do recorte termina rente à pintura; sem margem, a borda esfumada era
 * cortada na beira da caixa e o degrau voltava ali.
 */
function maskOf(image: HTMLImageElement): PieceMask | null {
  const cached = masks.get(image);
  if (cached !== undefined) return cached;
  let mask: PieceMask | null = null;
  try {
    const scale = Math.min(1, 96 / Math.max(image.naturalWidth, image.naturalHeight));
    const inner = [Math.max(1, Math.round(image.naturalWidth * scale)), Math.max(1, Math.round(image.naturalHeight * scale))];
    const width = inner[0] + 2 * MASK_PAD, height = inner[1] + 2 * MASK_PAD;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      ctx.drawImage(image, MASK_PAD, MASK_PAD, inner[0], inner[1]);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const alpha = new Uint8Array(width * height);
      for (let index = 0; index < alpha.length; index++) alpha[index] = pixels[index * 4 + 3] > 127 ? 255 : 0;
      mask = { data: softenMask(alpha, width, height), width, height, pad: MASK_PAD };
    }
  } catch {
    mask = null;
  }
  masks.set(image, mask);
  return mask;
}

export interface LoadedCut {
  plate: HTMLImageElement | null;
  pieces: ReadonlyMap<string, { image: HTMLImageElement; box: PieceBox }>;
}

export function loadAtlasCut(art: string): LoadedCut | undefined {
  const cut = ATLAS_CUTS[art];
  if (!cut) return undefined;
  const load = (src: string) => {
    const image = new Image();
    image.src = src;
    return image;
  };
  return {
    plate: cut.plate ? load(cut.plate) : null,
    pieces: new Map(Object.entries(cut.pieces).map(([name, box]) => [name, { image: load(pieceUrl(art, name)), box }])),
  };
}

function ready(image: HTMLImageElement) {
  return image.complete && image.naturalWidth > 0;
}

export interface PieceFrame {
  ctx: CanvasRenderingContext2D;
  image: HTMLImageElement;
  pieces?: LoadedCut;
  progress: number;
  loop: number;
}

export interface DrawnPieces {
  /** Leva um ponto de uma peça para onde ela está agora. */
  follow: (name: string, point: AtlasPoint) => AtlasPoint;
  /** As peças no quadro, para o relevo acompanhá-las; a cena devolve isto de `paint`. */
  layout?: ReliefLayout;
}

/**
 * Desenha a ilustração com as peças no lugar da etapa. Os brilhos e anéis usam
 * `follow` para acompanhar o que destacam. Enquanto os recortes não chegam,
 * desenha a ilustração inteira parada: nunca a cena vazia.
 */
export function drawAtlasPieces(
  { ctx, image, pieces, progress, loop }: PieceFrame,
  timeline: PieceTimeline,
  moves: (amount: number, loop: number) => PieceMoves,
): DrawnPieces {
  const parts = pieces && [...pieces.pieces.values()];
  if (!pieces || !parts?.every(part => ready(part.image)) || (pieces.plate && !ready(pieces.plate))) {
    ctx.drawImage(image, 0, 0, 1, 1);
    return { follow: (_name, point) => point };
  }
  const ratio = image.naturalWidth / image.naturalHeight;
  if (pieces.plate) ctx.drawImage(pieces.plate, 0, 0, 1, 1);
  const layers = pieceLayers(progress, loop, timeline);
  let main = layers[0];
  let mainMoves: PieceMoves = {};
  for (const layer of layers) {
    const current = moves(layer.amount, layer.loop);
    if (layer.opacity >= main.opacity) { main = layer; mainMoves = current; }
    if (layer.opacity <= 0) continue;
    for (const [name, { image: part, box }] of pieces.pieces) {
      const move = current[name];
      const opacity = layer.opacity * (move?.opacity ?? 1);
      if (opacity <= .002) continue;
      const [x, y, w, h] = box;
      ctx.save();
      ctx.globalAlpha *= opacity;
      if (move) {
        const [px, py] = move.pivot ?? centerOf(box);
        const scale = move.scale ?? 1;
        ctx.translate(px + (move.dx ?? 0), py + (move.dy ?? 0));
        ctx.scale(1, ratio);
        ctx.rotate(move.rotate ?? 0);
        ctx.scale(scale, scale / ratio);
        ctx.translate(-px, -py);
      }
      ctx.drawImage(part, x, y, w, h);
      ctx.restore();
    }
  }
  const follow = (name: string, point: AtlasPoint) => {
    const part = pieces.pieces.get(name);
    return part ? movePiecePoint(point, part.box, mainMoves[name], ratio) : point;
  };

  // O relevo segue o estado mais visível; no instante da dissolução ele troca
  // de uma vez, o que some sob a troca de opacidade. As posições vão em passos
  // de 0,004 (uns 2 px no mapa): o relevo só é refeito quando uma peça anda
  // um passo, e não a cada quadro.
  const relief: ReliefPiece[] = [];
  const key: string[] = [];
  for (const [name, { image: part, box }] of pieces.pieces) {
    const exact = mainMoves[name];
    if ((exact?.opacity ?? 1) * main.opacity < .5) continue;
    const mask = maskOf(part);
    if (!mask) return { follow };
    const move = exact && {
      dx: snap(exact.dx), dy: snap(exact.dy), rotate: snap(exact.rotate), scale: exact.scale === undefined ? 1 : snap(exact.scale), pivot: exact.pivot, solid: exact.solid,
    };
    relief.push(reliefPiece(box, move, ratio, mask));
    key.push(`${name}:${move ? [move.dx, move.dy, move.rotate, move.scale].join(',') : ''}`);
  }
  return { follow, layout: { key: key.join('|'), pieces: relief } };
}
