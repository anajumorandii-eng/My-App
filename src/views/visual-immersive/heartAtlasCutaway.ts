import { easeBetween, type CycleSample } from './cardiacCycle';
import { HEART_WARP, warpPoint, warpRow as reliefWarpRow } from './atlasRelief';
import { paintAtlasFocus } from './atlasArtwork';
import { atlasReliefPoint, paintAtlasRelief, type AtlasRelief } from './atlasReliefRenderer';
import type { ReliefPose } from './atlasRelief';
import { mitralPoint, type HeartView, type Landmark } from './heartCutaway';

type Point = readonly [number, number];
type Path = readonly [Point, Point, Point, Point];
type Bounds = { x: number; y: number; width: number; height: number };

const mitral = mitralPoint;

/**
 * Onde cada etapa aponta quando nenhuma estrutura foi escolhida. São pontos
 * conferidos na pintura: o tronco pulmonar é o vaso azul que cruza à frente da
 * aorta, e o arco é o vermelho acima dele. A ilustração não desenha as
 * coronárias, então a etapa dos capilares aponta o miocárdio que elas irrigam
 * em vez de um vaso que não está lá.
 */
const viewTargets: Record<HeartView, Point> = {
  chambers: mitral,
  valves: mitral,
  lungs: [.555, .30],
  tissues: [.45, .14],
  wideBed: [.86, .68],
  narrowBed: [.86, .68],
};

// A deformação mora em `heartRelief.ts` porque o relevo 3D precisa dela no
// shader e no cálculo dos rótulos; uma cópia aqui divergiria em silêncio.
function warpRow(y: number, beat: CycleSample) {
  return reliefWarpRow(y, HEART_WARP, beat);
}

function warp(point: Point, beat: CycleSample): Point {
  return warpPoint(point, HEART_WARP, beat);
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

export function paintAtlasCutaway(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  bounds: Bounds,
  focus: number,
  selected: Landmark | undefined,
  beat: CycleSample,
  still: boolean,
  relief: AtlasRelief | null | undefined = null,
  pose: ReliefPose = { yaw: 0, pitch: 0 },
  view: HeartView = 'chambers',
) {
  const { x, y, width, height } = bounds;
  const aspect = image.naturalWidth / image.naturalHeight;
  const margin = 8;
  const h = Math.min(height - 13, (width - margin * 2) / aspect);
  const w = h * aspect;
  const centerX = x + width * .5;
  const centerY = y + height * .5;
  const target = selected?.point ?? viewTargets[view];
  // Em Pulmões o lado esquerdo fica em segundo plano, em Tecidos o direito; na
  // comparação dos capilares o fluxo pelas câmaras não é o assunto.
  const compare = view === 'wideBed' || view === 'narrowBed';
  const sides = [view === 'tissues' ? .25 : 1, view === 'lungs' ? .25 : 1];
  const alignedLeft = centerX - w * (.5 + (target[0] - .5) * focus);
  const left = Math.min(x + width - margin - w, Math.max(x + margin, alignedLeft));
  const top = centerY - h * .5;
  const paint = (surface: CanvasRenderingContext2D, offsetX: number, offsetY: number) => {
    surface.save();
    surface.translate(left - offsetX, top - offsetY);
    surface.scale(w, h);
    paintMuscle(surface, image, beat);
    paintMitral(surface, beat);
    for (const [index, color] of (compare ? [] : ['#a6e6ff', '#ffb193']).entries()) {
      const side = sides[index];
      if (beat.av > 0) {
        paintFlow(surface, fills[index], color, beat, beat.av * side, beat.progress * 1.43, still);
      }
      if (beat.outlet > 0) {
        const [chamber, vessel] = exits[index];
        paintFlow(surface, chamber, color, beat, beat.outlet * side, beat.progress * 1.64, still);
        paintFlow(surface, vessel, color, beat, beat.outlet * side, beat.progress * 1.64 + .09, still);
      }
    }
    surface.restore();
  };

  const box = { x: left, y: top, width: w, height: h };
  paintAtlasRelief(ctx, box, relief, pose, beat, surface => {
    if (focus > .01) paintAtlasFocus(surface, box, focus, paint, target);
    else paint(surface, 0, 0);
  });
  // Etiqueta e área de toque da mitral acompanham o relevo girado: sem isso,
  // tocar na valva com o coração de lado caía ao lado dela.
  const mitralCenter = atlasReliefPoint(box, relief, pose, beat, warp(mitral, beat));
  return {
    label: atlasReliefPoint(box, relief, pose, beat, warp(target, beat)),
    mitral: { ...mitralCenter, width: w * .13 * Math.cos(pose.yaw), height: h * .075 * Math.cos(pose.pitch) },
  };
}
