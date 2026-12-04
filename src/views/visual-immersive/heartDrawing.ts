import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';

export type HeartView = 'chambers' | 'lungs' | 'tissues' | 'valves' | 'wideBed' | 'narrowBed';
type Point = readonly [number, number];
type Vessel = readonly [Point, Point, Point, Point];
const particles = makeParticles(48);

const veins: Vessel = [[-8, 109], [-151, 117], [-160, -53], [-50, -31]];
const rightInlet: Vessel = [[-38, -29], [-38, -15], [-39, -4], [-36, 26]];
const pulmonaryArtery: Vessel = [[-28, 26], [-115, 31], [-121, -88], [-28, -98]];
const pulmonaryVeins: Vessel = [[28, -98], [105, -99], [113, -42], [49, -29]];
const leftInlet: Vessel = [[37, -27], [37, -15], [44, -2], [36, 29]];
const aorta: Vessel = [[42, 29], [141, 26], [139, 104], [8, 109]];

const circulation = [
  { vessel: veins, oxygenated: false },
  { vessel: rightInlet, oxygenated: false },
  { vessel: pulmonaryArtery, oxygenated: false },
  { vessel: pulmonaryVeins, oxygenated: true },
  { vessel: leftInlet, oxygenated: true },
  { vessel: aorta, oxygenated: true },
];

const activeVessels = {
  chambers: [rightInlet, leftInlet],
  lungs: [pulmonaryArtery, pulmonaryVeins],
  tissues: [aorta, veins],
  valves: [pulmonaryArtery, aorta],
};

const anchors: Record<HeartView, Point> = {
  chambers: [0, 17], lungs: [0, -93], tissues: [0, 109],
  valves: [23, -5], wideBed: [70, 15], narrowBed: [70, 15],
};

function curvePoint([a, b, c, d]: Vessel, t: number): Point {
  const u = 1 - t;
  return [
    u ** 3 * a[0] + 3 * u ** 2 * t * b[0] + 3 * u * t ** 2 * c[0] + t ** 3 * d[0],
    u ** 3 * a[1] + 3 * u ** 2 * t * b[1] + 3 * u * t ** 2 * c[1] + t ** 3 * d[1],
  ];
}

function arrow(ctx: CanvasRenderingContext2D, [x, y]: Point, angle: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(5, 0);
  ctx.lineTo(-4, -4);
  ctx.lineTo(-4, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function mark(ctx: CanvasRenderingContext2D, [x, y]: Point, color: string, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
}

function caption(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, ink: string) {
  ctx.fillStyle = ink;
  ctx.font = '600 13px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

function drawCircuit(frame: ImmersiveFrame, model: keyof typeof activeVessels, blue: string, red: string) {
  const { ctx, pal, still, elapsed } = frame;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    const lung = ctx.createLinearGradient(7, -106, 58, -67);
    lung.addColorStop(0, red + '48');
    lung.addColorStop(1, red + '0C');
    ctx.fillStyle = lung;
    ctx.strokeStyle = red + '85';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(7, -91);
    ctx.bezierCurveTo(20, -122, 48, -119, 60, -77);
    ctx.bezierCurveTo(56, -63, 22, -64, 7, -76);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -90);
    ctx.quadraticCurveTo(28, -90, 43, -80);
    ctx.moveTo(28, -86);
    ctx.lineTo(40, -96);
    ctx.stroke();
    ctx.restore();
  }

  const exchange = ctx.createLinearGradient(-32, 0, 32, 0);
  exchange.addColorStop(0, blue);
  exchange.addColorStop(1, red);
  ctx.strokeStyle = exchange;
  ctx.lineWidth = 1.7;
  for (const center of [-98, 109]) {
    for (const gap of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(-28, center);
      ctx.bezierCurveTo(-14, center + gap, 14, center + gap, 28, center);
      ctx.stroke();
    }
  }

  // Paredes do coração e câmaras em corte, com a ponta voltada para o lado esquerdo anatômico.
  ctx.beginPath();
  ctx.moveTo(0, -42);
  ctx.bezierCurveTo(-33, -77, -79, -56, -75, -16);
  ctx.bezierCurveTo(-72, 30, -27, 66, 18, 77);
  ctx.bezierCurveTo(55, 57, 87, 15, 80, -23);
  ctx.bezierCurveTo(75, -58, 26, -69, 0, -42);
  ctx.closePath();
  const muscle = ctx.createLinearGradient(-70, -40, 70, 64);
  muscle.addColorStop(0, blue + '55');
  muscle.addColorStop(.53, red + '2A');
  muscle.addColorStop(1, red + '78');
  ctx.fillStyle = muscle;
  ctx.strokeStyle = pal.guia;
  ctx.lineWidth = 1.5;
  ctx.fill();
  ctx.stroke();

  const chambers = [
    { x: -37, y: -30, rx: 27, ry: 18, angle: -.15, color: blue, name: 'AD' },
    { x: -31, y: 25, rx: 23, ry: 30, angle: -.56, color: blue, name: 'VD' },
    { x: 38, y: -30, rx: 27, ry: 18, angle: .15, color: red, name: 'AE' },
    { x: 34, y: 26, rx: 23, ry: 35, angle: .4, color: red, name: 'VE' },
  ];
  for (const { x, y, rx, ry, angle, color } of chambers) {
    const fill = ctx.createRadialGradient(x - 9, y - 11, 1, x, y, ry + 14);
    fill.addColorStop(0, color + '50');
    fill.addColorStop(1, color + 'BD');
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
    ctx.fillStyle = fill;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.fill();
    ctx.stroke();
  }

  ctx.strokeStyle = pal.guia;
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.quadraticCurveTo(-6, 14, 17, 67);
  ctx.stroke();

  for (const { vessel, oxygenated } of circulation) {
    const active = activeVessels[model].includes(vessel);
    const inlet = vessel === rightInlet || vessel === leftInlet;
    // Na sístole, as valvas AV estão fechadas.
    if (inlet && model === 'valves') continue;
    const color = oxygenated ? red : blue;
    const [[x, y], [x1, y1], [x2, y2], [x3, y3]] = vessel;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
    if (!inlet) {
      ctx.strokeStyle = pal.fundo;
      ctx.lineWidth = 8;
      ctx.stroke();
    }
    ctx.strokeStyle = active ? color : color + '90';
    ctx.lineWidth = active ? 4 : 2;
    ctx.stroke();
    if (active) {
      const t = .36;
      const [ax, ay] = curvePoint(vessel, t);
      const [bx, by] = curvePoint(vessel, t + .02);
      arrow(ctx, [ax, ay], Math.atan2(by - ay, bx - ax), color);
      const bead = curvePoint(vessel, still ? .68 : (elapsed * .45) % 1);
      mark(ctx, bead, pal.fundo, 5.1);
      mark(ctx, bead, color, 3.8);
    }
  }

  ctx.strokeStyle = model === 'valves' ? pal.texto : pal.guia;
  ctx.lineWidth = model === 'valves' ? 3 : 1.5;
  for (const x of [-38, 38]) {
    const drop = model === 'valves' ? 1 : 9;
    ctx.beginPath();
    ctx.moveTo(x - 14, -7);
    ctx.quadraticCurveTo(x - 7, -7, x - 2, -7 + drop);
    ctx.moveTo(x + 14, -7);
    ctx.quadraticCurveTo(x + 7, -7, x + 2, -7 + drop);
    ctx.stroke();
  }

  for (const { x, y, name } of chambers) {
    caption(ctx, name, x + (x < 0 ? -15 : 15), y, pal.texto);
  }
  caption(ctx, 'Pulmões', 0, -124, pal.texto);
  caption(ctx, 'Tecidos', 0, 131, pal.texto);
}

function drawCapillaries(frame: ImmersiveFrame, count: number, blue: string, red: string) {
  const { ctx, pal, elapsed, still } = frame;
  const spacing = 16;
  const first = -(count - 1) * spacing / 2;
  const transition = ctx.createLinearGradient(-114, 0, 114, 0);
  transition.addColorStop(0, red);
  transition.addColorStop(1, blue);
  // Mesmo comprimento e calibre em cada canal. Só muda a quantidade em paralelo.
  for (let i = 0; i < count; i++) {
    const y = first + i * spacing;
    const channel: Vessel = [[-120, 0], [-53, y * 1.8], [53, y * 1.8], [120, 0]];
    ctx.beginPath();
    ctx.moveTo(-120, 0);
    ctx.bezierCurveTo(-53, y * 1.8, 53, y * 1.8, 120, 0);
    ctx.strokeStyle = transition;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    arrow(ctx, curvePoint(channel, .55), 0, pal.texto);
    const t = still ? .33 : (elapsed * .32 * 8 / count + i * .16) % 1;
    mark(ctx, curvePoint(channel, t), t < .5 ? red : blue, 3.8);
  }
  caption(ctx, `${count} canais em paralelo`, 0, -98, pal.texto);
  caption(ctx, 'Mesma vazão', 0, 92, pal.texto);
}

export function paintHeart(frame: ImmersiveFrame, model: HeartView, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null) {
  paintBackdrop(frame, particles);
  if (!shell) return;
  const { ctx, width, rotation, tilt, zoom, tema, pal } = frame;
  const diagram = measureProjectedDiagram(shell, width, 272, 350);
  const scale = Math.min(diagram.width / 300, diagram.height / 288) * (.92 + (zoom - 1) * .48);
  const x = diagram.x + diagram.width / 2;
  const y = diagram.y + diagram.height / 2;
  const yaw = Math.sin(rotation);
  const stretch = 1 - .22 * Math.abs(yaw);
  const shear = yaw * .15;
  const pitch = Math.cos(tilt);
  const [blue, red] = tema === 'noite' ? ['#88CDE7', '#EDA8AF'] : ['#28688C', '#A13D57'];

  ctx.save();
  ctx.transform(scale * stretch, scale * shear, 0, scale * pitch, x, y);
  if (model === 'wideBed' || model === 'narrowBed') drawCapillaries(frame, model === 'wideBed' ? 8 : 4, blue, red);
  else drawCircuit(frame, model, blue, red);
  ctx.restore();

  const [ax, ay] = anchors[model];
  connectProjectedLabel(ctx, pal, shell, hotspot, diagram, { x: x + ax * scale * stretch, y: y + (ax * shear + ay * pitch) * scale }, 13);
}
