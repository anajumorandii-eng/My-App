import { easeBetween, type CycleSample } from './cardiacCycle';
import type { Landmark } from './heartCutaway';

type Point = readonly [number, number];
type Path = readonly [Point, Point, Point, Point];
type Bounds = { x: number; y: number; width: number; height: number };

const mitral: Point = [.703, .475];
const landmarkPoints: Record<string, Point> = {
  'Átrio direito': [.225, .425],
  'Ventrículo direito': [.315, .678],
  'Átrio esquerdo': [.705, .358],
  'Ventrículo esquerdo': [.706, .706],
  'Tricúspide': [.272, .547],
  'Mitral': mitral,
  'Cordas tendíneas': [.712, .619],
};

function warpRow(y: number, beat: CycleSample) {
  const ventricle = easeBetween(y, .43, .94) * beat.ventricular;
  const atrium = easeBetween(y, .255, .365) * (1 - easeBetween(y, .40, .50)) * beat.atrial;
  return { width: 1 - .22 * ventricle - .036 * atrium, y: y - .113 * ventricle + .012 * atrium };
}

function warp([x, y]: Point, beat: CycleSample): Point {
  const row = warpRow(y, beat);
  return [.51 + (x - .51) * row.width, row.y];
}

function paintMuscle(ctx: CanvasRenderingContext2D, image: HTMLImageElement, beat: CycleSample) {
  const sw = image.naturalWidth;
  const sh = image.naturalHeight;
  const rows = 96;
  const overlap = 1.7 / sh;
  for (let index = 0; index < rows; index++) {
    const top = index / rows;
    const bottom = (index + 1) / rows;
    const start = warpRow(top, beat);
    const end = warpRow(bottom, beat);
    const middle = warpRow((top + bottom) / 2, beat);
    const margin = index < rows - 1 ? overlap : 0;
    ctx.drawImage(image, 0, top * sh, sw, (bottom - top + margin) * sh,
      .51 * (1 - middle.width), start.y, middle.width, end.y - start.y + margin);
  }
}

function paintMitral(ctx: CanvasRenderingContext2D, beat: CycleSample) {
  const open = beat.av;
  for (const side of [-1, 1]) {
    const anterior = side === -1;
    const hinge = warp(anterior ? [.583, .451] : [.812, .436], beat);
    const tip = warp([.704 + side * (.003 + .060 * open), .482 + open * (anterior ? .091 : .078)], beat);
    const belly = warp([.704 + side * .081, .481 + open * .04], beat);
    const root = warp(anterior ? [.646, .693] : [.767, .674], beat);

    ctx.lineCap = 'round';
    for (let index = 0; index < 5; index++) {
      const f = index / 4;
      const edge = [tip[0] + f * (hinge[0] - tip[0]) * .72, tip[1] - f * .02];
      ctx.beginPath();
      ctx.moveTo(root[0] + (f - .5) * .014, root[1] - f * .016);
      ctx.quadraticCurveTo(root[0] + (edge[0] - root[0]) * .6, (edge[1] + root[1]) / 2, edge[0], edge[1]);
      ctx.strokeStyle = index % 2 ? '#e3b89e9c' : '#f8dec6c9';
      ctx.lineWidth = index % 2 ? .0019 : .003;
      ctx.stroke();
    }

    const pigment = ctx.createLinearGradient(hinge[0], hinge[1], tip[0], tip[1]);
    pigment.addColorStop(0, '#976853');
    pigment.addColorStop(.4, '#d7ad92');
    pigment.addColorStop(.76, '#f4d8b5');
    pigment.addColorStop(1, '#a9745e');
    ctx.beginPath();
    ctx.moveTo(...hinge);
    ctx.quadraticCurveTo(belly[0], belly[1] + .019, ...tip);
    ctx.quadraticCurveTo(belly[0] - side * .021, belly[1] - .027, ...hinge);
    ctx.fillStyle = pigment;
    ctx.fill();
    ctx.strokeStyle = '#5c3328';
    ctx.lineWidth = .0035;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(...hinge);
    ctx.quadraticCurveTo(belly[0], belly[1] + .019, ...tip);
    ctx.strokeStyle = '#f7dab5';
    ctx.lineWidth = .0035;
    ctx.stroke();
  }
}

const fills: readonly Path[] = [
  [[.263, .13], [.187, .39], [.24, .52], [.337, .68]],
  [[.931, .344], [.696, .295], [.699, .495], [.704, .711]],
];

const exits: readonly [Path, Path][] = [
  [
    [[.336, .684], [.413, .625], [.353, .522], [.46, .445]],
    [[.469, .414], [.516, .283], [.585, .177], [.829, .197]],
  ],
  [
    [[.704, .718], [.638, .631], [.613, .518], [.578, .473]],
    [[.382, .323], [.346, .16], [.484, .104], [.581, .156]],
  ],
];

function onPath([a, b, c, d]: Path, fraction: number, beat: CycleSample): Point {
  const t = fraction;
  const m = 1 - t;
  return warp([
    m ** 3 * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * c[0] + t ** 3 * d[0],
    m ** 3 * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * c[1] + t ** 3 * d[1],
  ], beat);
}

function paintFlow(ctx: CanvasRenderingContext2D, path: Path, color: string, beat: CycleSample, opacity: number, phase: number, still: boolean) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let index = 0; index < 6; index++) {
    const t = still ? .17 + index * .133 : (phase + index / 6) % 1;
    const [x, y] = onPath(path, t, beat);
    const [tailX, tailY] = onPath(path, Math.max(0, t - .057), beat);
    const fade = easeBetween(t, 0, .1) * (1 - easeBetween(t, .895, 1));
    ctx.globalAlpha = opacity * fade * .75;
    ctx.lineWidth = .006;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.globalAlpha = opacity * fade;
    ctx.beginPath();
    ctx.arc(x, y, .0058, 0, Math.PI * 2);
    ctx.fill();
  }
  if (still) {
    const [x, y] = onPath(path, .785, beat);
    const [a, b] = onPath(path, .74, beat);
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(y - b, x - a));
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-.019, -.009);
    ctx.lineTo(-.019, .009);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

let focusCanvas: HTMLCanvasElement | undefined;

function paintFocus(
  ctx: CanvasRenderingContext2D,
  { x, y, width, height }: Bounds,
  paint: (surface: CanvasRenderingContext2D, x: number, y: number) => void,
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
  // Suaviza o recorte onde a ampliação leva o tecido até a borda do palco.
  for (const [endX, endY, feather] of [[width, 0, 14 / width], [0, height, 19 / height]]) {
    const edge = Math.min(.24, feather);
    const gradient = surface.createLinearGradient(0, 0, endX, endY);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(edge, 'black');
    gradient.addColorStop(1 - edge, 'black');
    gradient.addColorStop(1, 'transparent');
    surface.fillStyle = gradient;
    surface.fillRect(0, 0, width, height);
  }
  surface.restore();
  ctx.drawImage(focusCanvas, x, y, width, height);
}

export function paintAtlasCutaway(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  bounds: Bounds,
  magnification: number,
  selected: Landmark | undefined,
  beat: CycleSample,
  still: boolean,
) {
  const { x, y, width, height } = bounds;
  const focus = Math.max(0, (magnification - 1) * 4);
  const zoom = 1 + focus * .63;
  const fittedHeight = Math.min(height - 13, (width - 16) * image.naturalHeight / image.naturalWidth);
  const h = fittedHeight * zoom;
  const w = h * image.naturalWidth / image.naturalHeight;
  const centerX = x + width * .5;
  const centerY = y + height * .5;
  const left = centerX - w * (.5 + (mitral[0] - .5) * focus);
  const top = centerY - h * (.5 + (mitral[1] - .5) * focus);
  const paint = (surface: CanvasRenderingContext2D, offsetX: number, offsetY: number) => {
    surface.save();
    surface.translate(left - offsetX, top - offsetY);
    surface.scale(w, h);
    paintMuscle(surface, image, beat);
    paintMitral(surface, beat);
    for (const [index, color] of ['#a6e6ff', '#ffb193'].entries()) {
      if (beat.av > 0) {
        paintFlow(surface, fills[index], color, beat, beat.av, beat.progress * 1.43, still);
      }
      if (beat.outlet > 0) {
        const [chamber, vessel] = exits[index];
        paintFlow(surface, chamber, color, beat, beat.outlet, beat.progress * 1.64, still);
        paintFlow(surface, vessel, color, beat, beat.outlet, beat.progress * 1.64 + .09, still);
      }
    }
    surface.restore();
  };

  if (focus > .01) {
    paintFocus(ctx, bounds, paint);
  } else {
    paint(ctx, 0, 0);
  }
  const [ax, ay] = warp(landmarkPoints[selected?.label ?? ''] ?? mitral, beat);
  const [mx, my] = warp(mitral, beat);
  return {
    label: { x: left + ax * w, y: top + ay * h },
    mitral: { x: left + mx * w, y: top + my * h, width: w * .13, height: h * .075 },
  };
}
