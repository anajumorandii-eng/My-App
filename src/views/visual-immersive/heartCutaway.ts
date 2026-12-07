import { easeBetween, type CycleSample } from './cardiacCycle';
import { CIRCULATION_WARP, warpPoint, warpRow as reliefWarpRow } from './heartRelief';

export type HeartView = 'chambers' | 'lungs' | 'tissues' | 'valves' | 'wideBed' | 'narrowBed';
type Point = readonly [number, number];
export interface Landmark { label: string; point: Point; detail: string }

export const chambers: readonly Landmark[] = [
  { label: 'Átrio direito', point: [.36, .46], detail: 'Recebe pelas veias cavas o sangue que volta do corpo e o encaminha ao ventrículo direito.' },
  { label: 'Ventrículo direito', point: [.39, .67], detail: 'Envia sangue ao tronco pulmonar. Na vista de frente, aparece do lado esquerdo da imagem.' },
  { label: 'Átrio esquerdo', point: [.70, .44], detail: 'Recebe o sangue oxigenado pelas veias pulmonares e o encaminha ao ventrículo esquerdo.' },
  { label: 'Ventrículo esquerdo', point: [.67, .73], detail: 'Envia sangue à aorta. Observe a parede muscular espessa em volta da cavidade.' },
];

export const valves: readonly Landmark[] = [
  { label: 'Tricúspide', point: [.36, .55], detail: 'Separa o átrio e o ventrículo direitos. Fecha na contração do ventrículo para impedir o retorno ao átrio.' },
  { label: 'Mitral', point: [.67, .54], detail: 'Separa o átrio e o ventrículo esquerdos. As cordas tendíneas ajudam a impedir que seus folhetos se invertam durante a contração.' },
  { label: 'Cordas tendíneas', point: [.67, .62], detail: 'Ligam os folhetos das valvas atrioventriculares aos músculos papilares. Ao tensionar as cordas, os músculos ajudam a manter a vedação.' },
];

const pins: Record<HeartView, Point> = {
  chambers: [.55, .70],
  lungs: [.69, .268],
  tissues: [.55, .16],
  valves: valves[0].point,
  wideBed: [.785, .805],
  narrowBed: [.785, .805],
};

const blue = '#ade9ff';
const red = '#ffbfaa';

// Pontos normalizados da ilustração em corte. Cada trajeto termina no vaso da prancha.
const rightFill: readonly Point[] = [[.359,.15],[.344,.32],[.337,.43],[.375,.50],[.365,.57],[.382,.66],[.407,.72]];
const leftFill: readonly Point[] = [[.824,.345],[.756,.382],[.687,.433],[.675,.493],[.676,.553],[.686,.659],[.670,.744]];
const pulmonary: readonly Point[] = [[.415,.714],[.435,.631],[.466,.547],[.507,.488],[.552,.415],[.596,.341],[.684,.277],[.789,.240],[.85,.229]];
const arterial: readonly Point[] = [[.663,.744],[.634,.634],[.590,.552],[.547,.466],[.493,.371],[.488,.283],[.528,.196],[.594,.144],[.624,.09]];

// A deformação mora em `heartRelief.ts` porque o relevo 3D precisa dela no
// shader e no cálculo dos rótulos; uma cópia aqui divergiria em silêncio.
function warpRow(y: number, beat: CycleSample) {
  return reliefWarpRow(y, CIRCULATION_WARP, beat);
}

function warp(point: Point, beat: CycleSample): Point {
  return warpPoint(point, CIRCULATION_WARP, beat);
}

function drawTissue(ctx: CanvasRenderingContext2D, image: HTMLImageElement, beat: CycleSample) {
  if (beat.ventricular === 0 && beat.atrial === 0) {
    ctx.drawImage(image, 0, 0, 1, 1);
    return;
  }
  const { naturalWidth: width, naturalHeight: height } = image;
  // Fatias curtas deformam a textura do músculo. A base dos grandes vasos
  // quase não se move, enquanto a ponta e as paredes ventriculares encurtam.
  const rows = 128;
  for (let index = 0; index < rows; index++) {
    const start = index / rows;
    const end = (index + 1) / rows;
    const top = warpRow(start, beat);
    const middle = warpRow((start + end) / 2, beat);
    const bottom = warpRow(end, beat);
    const overlap = index === rows - 1 ? 0 : 1.4 / height;
    ctx.drawImage(image, 0, start * height, width, (end - start + overlap) * height,
      .51 * (1 - middle.width), top.y, middle.width, bottom.y - top.y + overlap);
  }
}

function strokePath(ctx: CanvasRenderingContext2D, points: readonly Point[]) {
  const [start, ...rest] = points;
  ctx.beginPath();
  ctx.moveTo(...start);
  for (const point of rest) ctx.lineTo(...point);
  ctx.stroke();
}

function pointAlong(path: readonly Point[], fraction: number): Point {
  const position = fraction * (path.length - 1);
  const index = Math.min(path.length - 2, Math.floor(position));
  const progress = position - index;
  const a = path[index], b = path[index + 1];
  return [a[0] + (b[0] - a[0]) * progress, a[1] + (b[1] - a[1]) * progress];
}

function drawFlow(ctx: CanvasRenderingContext2D, path: readonly Point[], color: string, beat: CycleSample, opacity: number) {
  if (opacity === 0) return;
  const warped = path.map(point => warp(point, beat));
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = opacity * .58;
  ctx.strokeStyle = color;
  ctx.lineWidth = .007;
  strokePath(ctx, warped);
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  for (let index = 0; index < 4; index++) {
    const progress = beat.progress * 1.52 - index * .14;
    if (progress <= .01 || progress >= .99) continue;
    const [x, y] = pointAlong(warped, progress);
    ctx.beginPath();
    ctx.arc(x, y, index === 0 ? .012 : .008, 0, 2 * Math.PI);
    ctx.fill();
  }
  // A seta permanece legível quando a estudante pausa ou usa movimento reduzido.
  const destination = warped[warped.length - 1];
  const before = warped[warped.length - 2];
  const angle = Math.atan2(destination[1] - before[1], destination[0] - before[0]);
  ctx.translate(...destination);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(.008, 0);
  ctx.lineTo(-.021, -.013);
  ctx.lineTo(-.021, .013);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawValve(ctx: CanvasRenderingContext2D, [x, y]: Point, opening: number, beat: CycleSample, strong: boolean, direction = 1) {
  const spread = .015 * opening + .0015;
  const depth = (.016 + .028 * opening) * direction;
  const hinge = .034;
  ctx.save();
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const hingePoint = warp([x + hinge * side, y - .012 * direction], beat);
    const bend = warp([x + (.02 + .008 * opening) * side, y + .019 * direction], beat);
    const tip = warp([x + spread * side, y + depth], beat);
    ctx.beginPath();
    ctx.moveTo(...hingePoint);
    ctx.quadraticCurveTo(...bend, ...tip);
    ctx.strokeStyle = '#56372f';
    ctx.globalAlpha = strong ? .88 : .55;
    ctx.lineWidth = .015;
    ctx.stroke();
    ctx.strokeStyle = '#ffe9ba';
    ctx.lineWidth = strong ? .009 : .006;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCutaway(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  size: number,
  view: HeartView,
  selected: Landmark | undefined,
  beat: CycleSample,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  drawTissue(ctx, image, beat);

  const right = view === 'tissues' ? .25 : 1;
  const left = view === 'lungs' ? .25 : 1;
  const compare = view === 'wideBed' || view === 'narrowBed';
  if (!compare && beat.moment.id === 'filling') {
    drawFlow(ctx, rightFill, blue, beat, right);
    drawFlow(ctx, leftFill, red, beat, left);
  }
  if (!compare && beat.moment.id === 'ejection') {
    drawFlow(ctx, pulmonary, blue, beat, right);
    drawFlow(ctx, arterial, red, beat, left);
  }
  if (view !== 'wideBed' && view !== 'narrowBed') {
    drawValve(ctx, valves[0].point, beat.av, beat, view === 'valves');
    drawValve(ctx, valves[1].point, beat.av, beat, view === 'valves');
    drawValve(ctx, [.552, .413], beat.outlet, beat, view === 'valves', -1);
    if (view === 'valves') drawValve(ctx, [.487, .344], beat.outlet, beat, true, -1);
  }
  ctx.restore();
  const [anchorX, anchorY] = warp(selected?.point ?? pins[view], beat);
  return { x: x + anchorX * size, y: y + anchorY * size };
}
