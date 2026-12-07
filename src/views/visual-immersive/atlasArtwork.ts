import type { OverlayBox } from './immersiveLayout';

let focusCanvas: HTMLCanvasElement | undefined;

export function paintAtlasFocus(
  ctx: CanvasRenderingContext2D,
  { x, y, width, height }: OverlayBox,
  focus: number,
  paint: (surface: CanvasRenderingContext2D, x: number, y: number) => void,
  point: AtlasPoint,
) {
  focusCanvas ??= document.createElement('canvas');
  const scale = ctx.getTransform().a;
  const pixelWidth = Math.max(1, Math.ceil(width * scale));
  const pixelHeight = Math.max(1, Math.ceil(height * scale));
  if (focusCanvas.width !== pixelWidth) focusCanvas.width = pixelWidth;
  if (focusCanvas.height !== pixelHeight) focusCanvas.height = pixelHeight;
  const surface = focusCanvas.getContext('2d');
  if (!surface) return;
  surface.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
  surface.clearRect(0, 0, width, height);
  paint(surface, x, y);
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
