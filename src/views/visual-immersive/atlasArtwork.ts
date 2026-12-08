import type { OverlayBox } from './immersiveLayout';

let focusCanvas: HTMLCanvasElement | undefined;

/** Devolve o que `paint` devolver (as peças móveis do quadro, para o relevo). */
export function paintAtlasFocus<T>(
  ctx: CanvasRenderingContext2D,
  { x, y, width, height }: OverlayBox,
  focus: number,
  paint: (surface: CanvasRenderingContext2D, x: number, y: number) => T,
  point: AtlasPoint,
): T | undefined {
  focusCanvas ??= document.createElement('canvas');
  const scale = ctx.getTransform().a;
  const pixelWidth = Math.max(1, Math.ceil(width * scale));
  const pixelHeight = Math.max(1, Math.ceil(height * scale));
  if (focusCanvas.width !== pixelWidth) focusCanvas.width = pixelWidth;
  if (focusCanvas.height !== pixelHeight) focusCanvas.height = pixelHeight;
  const surface = focusCanvas.getContext('2d');
  if (!surface) return undefined;
  surface.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
  surface.clearRect(0, 0, width, height);
  const result = paint(surface, x, y);
  surface.save();
  surface.globalCompositeOperation = 'destination-in';
  surface.scale(width, height);
  // A máscara acompanha a ilustração inteira, inclusive quando o palco muda de tamanho.
  const [anchorX, anchorY] = point;
  const gradient = surface.createRadialGradient(anchorX, anchorY, .21, anchorX, anchorY, .83);
  gradient.addColorStop(0, 'black');
  gradient.addColorStop(.3, 'black');
  gradient.addColorStop(.68, `rgba(0, 0, 0, ${1 - .47 * focus})`);
  gradient.addColorStop(1, `rgba(0, 0, 0, ${1 - .69 * focus})`);
  surface.fillStyle = gradient;
  surface.fillRect(0, 0, 1, 1);
  surface.restore();
  ctx.drawImage(focusCanvas, x, y, width, height);
  return result;
}

export type AtlasPoint = readonly [number, number];
export type AtlasCurve = readonly [AtlasPoint, AtlasPoint, AtlasPoint, AtlasPoint];

export function pointOnAtlasCurve([a, b, c, d]: AtlasCurve, t: number): AtlasPoint {
  const m = 1 - t;
  return [
    m ** 3 * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * c[0] + t ** 3 * d[0],
    m ** 3 * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * c[1] + t ** 3 * d[1],
  ];
}

export function atlasFlow(
  ctx: CanvasRenderingContext2D, path: AtlasCurve, time: number, color: string,
  count: number, still: boolean, reverse = false,
) {
  if (count < 1) return;
  const opacity = ctx.globalAlpha;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = .007;
  ctx.lineCap = 'round';
  for (let k = 0; k < count; k++) {
    const step = (time + (k + .35) / count) % 1;
    const t = reverse ? 1 - step : step;
    const [x, y] = pointOnAtlasCurve(path, t);
    const previous = pointOnAtlasCurve(path, Math.max(0, Math.min(1, t + (reverse ? .075 : -.075))));
    ctx.globalAlpha = opacity * Math.min(1, 8 * step, 8 * (1 - step));
    ctx.beginPath();
    ctx.moveTo(...previous);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, .0055, 0, 2 * Math.PI);
    ctx.fill();
  }
  if (still) {
    const t = reverse ? .24 : .76;
    const [x, y] = pointOnAtlasCurve(path, t);
    const [x0, y0] = pointOnAtlasCurve(path, t + (reverse ? .035 : -.035));
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(y - y0, x - x0));
    ctx.beginPath();
    ctx.moveTo(.006, 0);
    ctx.lineTo(-.018, -.009);
    ctx.lineTo(-.018, .009);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function paintAtlasRows(
  ctx: CanvasRenderingContext2D, image: HTMLImageElement,
  transform: (at: number) => { x: number; y: number; width: number },
) {
  const sw = image.naturalWidth, sh = image.naturalHeight;
  const rows = 88;
  for (let i = 0; i < rows; i++) {
    const start = i / rows, end = (i + 1) / rows;
    const top = transform(start), bottom = transform(end);
    const margin = i < rows - 1 ? 1.6 / sh : 0;
    ctx.drawImage(image, 0, start * sh, sw, (end - start + margin) * sh,
      top.x, top.y, top.width, bottom.y - top.y + margin);
  }
}

let turnCanvas: HTMLCanvasElement | undefined;

/**
 * A ilustração do atlas como lâmina em perspectiva, girando em torno do eixo
 * vertical. É a profundidade da molécula da PCR aplicada a uma imagem: a arte
 * não muda, muda o plano em que ela está. A imagem é pintada inteira fora da
 * tela e redesenhada em tiras verticais, cada uma com a escala da sua
 * profundidade, porque o canvas 2D só tem transformação afim e perspectiva não
 * é afim.
 *
 * O giro fica limitado: a lâmina tem frente, e de lado a ilustração deixaria
 * de ser lida. `fit` desconta o que a perspectiva acrescenta na borda que se
 * aproxima, para a lâmina não sair do palco medido.
 */
export function atlasTurn(yaw: number, box: OverlayBox) {
  const distance = 800, half = box.width / 2;
  const fit = 1 + Math.abs(Math.sin(yaw)) * half / distance;
  const cx = box.x + half, cy = box.y + box.height / 2;
  const at = (u: number) => {
    const local = (u - .5) * box.width;
    const k = distance / (distance + local * Math.sin(yaw)) / fit;
    return { x: cx + local * Math.cos(yaw) * k, k };
  };
  /** Onde um ponto da ilustração (0 a 1 nos dois eixos) cai depois do giro. */
  const point = ([u, v]: AtlasPoint) => {
    const { x, k } = at(u);
    return { x, y: cy + (v - .5) * box.height * k };
  };
  return { at, point, cx, cy };
}

export function paintAtlasTurned(
  ctx: CanvasRenderingContext2D,
  box: OverlayBox,
  yaw: number,
  draw: (surface: CanvasRenderingContext2D) => void,
) {
  if (Math.abs(yaw) < .002) { draw(ctx); return; }
  turnCanvas ??= document.createElement('canvas');
  const ratio = ctx.getTransform().a;
  const pixelWidth = Math.max(1, Math.ceil(box.width * ratio));
  const pixelHeight = Math.max(1, Math.ceil(box.height * ratio));
  if (turnCanvas.width !== pixelWidth) turnCanvas.width = pixelWidth;
  if (turnCanvas.height !== pixelHeight) turnCanvas.height = pixelHeight;
  const surface = turnCanvas.getContext('2d');
  if (!surface) { draw(ctx); return; }
  surface.setTransform(pixelWidth / box.width, 0, 0, pixelHeight / box.height, -box.x * pixelWidth / box.width, -box.y * pixelHeight / box.height);
  surface.clearRect(box.x, box.y, box.width, box.height);
  draw(surface);
  const turn = atlasTurn(yaw, box);
  const strips = 56;
  for (let i = 0; i < strips; i++) {
    const a = turn.at(i / strips), b = turn.at((i + 1) / strips);
    const k = (a.k + b.k) / 2, height = box.height * k;
    const sx = i / strips * pixelWidth, sw = pixelWidth / strips;
    // As bordas caem em pixel inteiro do dispositivo, e cada tira começa onde a
    // anterior acabou. Com meio pixel de sobra, a faixa sobreposta dobrava a
    // opacidade e virava listra na vista aproximada, em que a máscara deixa a
    // ilustração translúcida; sem sobra e sem arredondar, ficavam frestas.
    const left = Math.round(Math.min(a.x, b.x) * ratio) / ratio, right = Math.round(Math.max(a.x, b.x) * ratio) / ratio;
    if (right > left) ctx.drawImage(turnCanvas, sx, 0, sw, pixelHeight, left, turn.cy - height / 2, right - left, height);
  }
}
