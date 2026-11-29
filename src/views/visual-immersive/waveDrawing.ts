import { dopplerGeometry } from '../../lib/wavesLab';
import { positionImmersiveLabel } from './immersiveLayout';
import { paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { WaveKey } from './waveChapters';

type Point = [x: number, y: number, depth?: number];
type Curve = (t: number) => Point;

function surface(frame: ImmersiveFrame, centerX: number, centerY: number, scale: number) {
  const { ctx, pal } = frame;
  const yaw = Math.sin(frame.rotation);
  const project = ([x, y, z = 0]: Point) => ({
    x: centerX + (x * (1 - .14 * Math.abs(yaw)) + z * yaw * .44) * scale,
    y: centerY + (y + x * yaw * .10 + z * (.33 + .1 * Math.cos(frame.tilt))) * scale,
  });
  const dark = frame.tema === 'noite';
  const ink = { water: dark ? '#8CD9DD' : '#24636E', pulse: pal.acento, support: dark ? '#BDA278' : '#866138', gray: pal.guia, text: pal.texto };
  function path(points: Point[], color: string, width = 2, dashed = false) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dashed ? [4, 4] : []);
    ctx.beginPath();
    points.forEach((point, index) => {
      const p = project(point);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function shape(points: Point[], color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach((point, index) => {
      const p = project(point);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fill();
  }
  function curve(fn: Curve, color: string, width = 2, dashed = false) {
    path(Array.from({ length: 81 }, (_, i) => fn(i / 80)), color, width, dashed);
  }
  function dot(point: Point, radius: number, color: string) {
    const p = project(point);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }
  function label(value: string, point: Point, color = ink.text) {
    const p = project(point);
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = pal.fundo;
    ctx.lineWidth = 3;
    ctx.strokeText(value, p.x, p.y);
    ctx.fillStyle = color;
    ctx.fillText(value, p.x, p.y);
  }
  function arrow(start: Point, end: Point, color: string, dashed = false) {
    const a = project(start), b = project(end);
    path([start, end], color, 1.8, dashed);
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(b.x - 7 * Math.cos(angle - .48), b.y - 7 * Math.sin(angle - .48));
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(b.x - 7 * Math.cos(angle + .48), b.y - 7 * Math.sin(angle + .48));
    ctx.stroke();
  }
  return { ink, path, shape, curve, dot, label, arrow, project };
}

type Surface = ReturnType<typeof surface>;
type Model = (scene: Surface, value: number, t: number) => Point;

const sound: Model = (s, multiple, t) => {
  const { ink, shape, path, dot, label, arrow } = s;
  const phase = 2 * Math.PI * t * multiple;
  const wavelength = 156 / multiple;
  shape([[-226,-45,30],[225,-45,30],[225,48,30],[-226,48,30]], ink.water + '17');
  for (const y of [-49, 49]) path([[-226,y,20],[225,y,20],[225,y,-25],[-226,y,-25]], ink.water, 1.3);
  const membrane = -225 + 5 * Math.sin(phase);
  shape([[membrane,-47,31],[membrane,-47,-29],[membrane,47,-29],[membrane,47,31]], ink.support + '88');
  for (const y of [-29,-10,10,29]) {
    for (let index = 0; index < 28; index++) {
      const x = -205 + index * 15;
      const displacement = 8 * Math.sin(phase - 2 * Math.PI * (x + 205) / wavelength);
      dot([x + displacement, y, y * .65], 2.2, ink.water);
    }
  }
  arrow([-164,69],[166,69],ink.pulse);
  label('propagação', [0,88]);
  label('membrana', [-211,-70]);
  const compression = -205 + wavelength * (1 + ((t * multiple) % 1));
  return [compression, 0];
};

const echo: Model = (s, distance, t) => {
  const { ink, path, shape, dot, label, arrow } = s;
  const start = -210, wall = start + distance * 11.7;
  shape([[wall,-70,28],[wall+18,-62,28],[wall+18,54,28],[wall,50,-35],[wall,-70,-35]], ink.support + 'AA');
  for (let y = -52; y <= 36; y += 22) path([[wall,y,-35],[wall,y,28]], ink.support, 1);
  const end = wall - 9;
  arrow([start, -17], [end, -17], ink.pulse);
  arrow([end, 14], [start, 14], ink.water);
  dot([start,-17], 5.5, ink.pulse);
  dot([start,14], 5.5, ink.water);
  const cycle = (t * (34 / distance) / 3) % 1;
  const out = cycle < .5;
  const x = out ? start + (end - start) * 2 * cycle : end - (end - start) * (cycle * 2 - 1);
  dot([x, out ? -17 : 14], 4.5, out ? ink.pulse : ink.water);
  label('parede', [wall,-87]);
  label('emissão e escuta', [start + 36,42]);
  path([[-210,77],[195,77]],ink.gray,1);
  const returned = -210 + 360 * distance / 34;
  dot([-210,77], 3.6, ink.pulse);
  dot([returned,77], 3.6, ink.water);
  label('0', [-210,97]);
  label(distance === 34 ? '0,20 s' : '0,05 s', [returned,97]);
  return [wall, -12, 0];
};

const ropePulse: Model = (s, mode, t) => {
  const { ink, shape, path, curve, dot, label, arrow } = s;
  const end = 205, going = mode === 0;
  const center = going ? -117 + 240 * ((t * .32) % 1) : 114 - 232 * ((t * .32) % 1);
  const up = mode === 1 ? 1 : -1;
  path([[-222,13],[end,13]],ink.gray,1,true);
  if (mode === 2) {
    path([[end,-70],[end,72]], ink.support, 4);
    curve(u => [end + 10 * Math.cos(2 * Math.PI * u), 13 + 10 * Math.sin(2 * Math.PI * u)], ink.support, 2);
  } else {
    shape([[end,-58],[end+19,-65,23],[end+19,67,23],[end,61]], ink.support + 'CC');
    for (let y = -48; y < 61; y += 15) path([[end,y],[end+19,y-7,23]],ink.support,1);
  }
  curve(u => {
    const x = -222 + (end + 222) * u;
    const z = (x - center) / 38;
    return [x, 13 + (Math.abs(z) < 1 ? up * 57 * Math.cos(Math.PI * z / 2) ** 2 : 0)];
  }, ink.water, 3);
  dot([end,13],4,ink.pulse);
  arrow(going ? [-84,83] : [84,83], going ? [84,83] : [-84,83], ink.pulse);
  label(going ? 'incidente' : 'refletido', [0,101]);
  return mode === 1 ? [center, 70] : [end,13];
};

const diffraction: Model = (s, opening, t) => {
  const { ink, shape, path, curve, label } = s;
  shape([[-228,-81,0],[220,-81,0],[220,79,0],[-228,79,0]], ink.water + '17');
  path([[-228,-81],[220,-81],[220,79],[-228,79],[-228,-81]],ink.water,1);
  const gap = opening * 15;
  for (const side of [-1,1]) {
    shape([[-14,side*gap],[7,side*gap],[7,side*81,15],[-14,side*81,15]], ink.support + 'DD');
    path([[-14,side*gap],[-14,side*81,15]],ink.support,2.5);
  }
  const spacing = 30;
  const progression = ((t * .6) % 1) * spacing;
  for (let x = -223 + progression; x < -21; x += spacing) path([[x,-70],[x,69]],ink.water,1.9);
  const spread = opening === 1 ? 1.14 : .34;
  for (let radius = spacing + progression; radius < 225; radius += spacing) {
    curve(u => {
      const theta = spread * (2 * u - 1);
      return [8 + radius * Math.cos(theta), Math.max(-76, Math.min(76, radius * Math.sin(theta)))];
    }, ink.pulse, 1.8);
  }
  label('onda incidente', [-138,100]);
  label('após a fenda', [133,100]);
  return [0, gap];
};

const interference: Model = (s, degrees, t) => {
  const { ink, curve, path, label } = s;
  const relative = degrees * Math.PI / 180;
  const first = (u: number) => 14 * Math.sin(2 * Math.PI * (u * 2.2 - t * .4));
  const second = (u: number) => 14 * Math.sin(2 * Math.PI * (u * 2.2 - t * .4) + relative);
  const signals = [first, second, (u: number) => first(u) + second(u)];
  for (let row = 0; row < 3; row++) {
    const y = -62 + row * 63;
    const color = row === 0 ? ink.water : row === 1 ? ink.support : ink.pulse;
    path([[-179,y],[222,y]],ink.gray,1,true);
    curve(u => [-179 + 401 * u, y - signals[row](u)],color,2.6);
    label(['Onda 1', 'Onda 2', 'Soma'][row],[-220,y]);
  }
  return [80, 64 - signals[2](259 / 401)];
};

const stringMode: Model = (s, harmonic, t) => {
  const { ink, curve, shape, path, dot, label } = s;
  const mode = (u: number) => 52 * Math.sin(Math.PI * harmonic * u);
  const oscillation = Math.cos(2 * Math.PI * (t * .45 * harmonic));
  for (const x of [-208,208]) {
    shape([[x-10,41],[x+10,41],[x+10,-14,26],[x-10,-14,26]],ink.support + 'CD');
    path([[x,0],[x,36]],ink.support,3);
  }
  path([[-208,0],[208,0]],ink.gray,1,true);
  curve(u => [-208 + 416*u, mode(u)],ink.gray,1,true);
  curve(u => [-208 + 416*u, -mode(u)],ink.gray,1,true);
  curve(u => [-208 + 416*u, -mode(u) * oscillation],ink.water,3);
  for (let n = 0; n <= harmonic; n++) {
    const x = -208 + 416 * n / harmonic;
    dot([x,0],4.2,ink.pulse);
    label('nó',[x,73]);
  }
  return [harmonic === 2 ? 0 : -208,0];
};

const airTube: Model = (s, capped, t) => {
  const { ink, shape, path, curve, dot, label } = s;
  const x = (u: number) => -211 + 422 * u;
  const mode = (u: number) => capped ? Math.sin(Math.PI * u / 2) : Math.cos(Math.PI * u);
  const time = Math.cos(2 * Math.PI * t * .55);
  shape([[-211,-43,24],[211,-43,24],[211,43,24],[-211,43,24]],ink.water + '1A');
  for (const y of [-36,36]) path([[-211,y,-24],[211,y,-24],[211,y,24],[-211,y,24]],ink.water,1.6);
  for (const end of [-211,211]) curve(u => [end,38 * Math.sin(2*Math.PI*u),28*Math.cos(2*Math.PI*u)],ink.water,1.6);
  if (capped) {
    shape(Array.from({length:36},(_,i) => [-211,37 * Math.sin(i*Math.PI/18),28*Math.cos(i*Math.PI/18)] as Point), ink.support + 'C8');
  }
  for (const y of [-15,0,15]) {
    for (let i = 1; i < 19; i++) {
      const u = i / 19;
      dot([x(u) + 12*mode(u)*time,y,y*.7],2.4,ink.water);
    }
  }
  path([[-211,70],[211,70]],ink.gray,1,true);
  curve(u => [x(u),70 - 18 * mode(u)*time],ink.pulse,2.1);
  const node: Point = [capped ? -211 : 0,70];
  dot(node,3.8,ink.pulse);
  label(capped ? 'tampa · nó' : 'boca · ventre',[-177,-68]);
  label('boca · ventre',[167,-68]);
  label('nó',[node[0],100]);
  return capped ? [-211,0] : [211,0];
};

const doppler: Model = (s, speed, t) => {
  const { ink, curve, dot, label, arrow, path } = s;
  const geometry = dopplerGeometry(speed);
  const offset = (t * .7) % 1;
  const distancePerPeriod = speed / 500 * geometry.pixelsPerMeter;
  const source = -54 + (offset - .5) * distancePerPeriod * 1.62;
  const listener = 98;
  path([[-222,0],[224,0]],ink.gray,1,true);
  for (const front of geometry.fronts) {
    const radius = (front.r + offset * 340 / 500 * geometry.pixelsPerMeter) * 1.62;
    const cx = source + (front.cx - geometry.source.x - offset * distancePerPeriod) * 1.62;
    curve(u => [cx + Math.cos(2*Math.PI*u)*radius, Math.sin(2*Math.PI*u)*radius*.57], ink.water, 1.7);
  }
  dot([source,0],6,ink.pulse);
  dot([listener,0],5,ink.support);
  if (speed !== 0) arrow([source,78],[source+Math.sign(speed)*62,78],ink.pulse);
  label('fonte', [source,99]);
  label('observador', [listener + 42,30]);
  return speed === 0 ? [source,0] : [listener,0];
};

const models: Record<WaveKey, Model> = { som: sound, eco: echo, pulsos: ropePulse, difracao: diffraction, interferencia: interference, corda: stringMode, tubo: airTube, doppler };

export function paintWave(frame: ImmersiveFrame, key: WaveKey, value: number, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null) {
  if (!shell) return;
  const { ctx, width, pal } = frame;
  paintBackdrop(frame, []);
  const narrow = matchMedia('(max-width: 640px)').matches;
  const box = shell.getBoundingClientRect();
  const edge = (selector: string, property: 'bottom' | 'right') => {
    const node = shell.querySelector(selector)?.getBoundingClientRect();
    return node ? node[property] - (property === 'right' ? box.left : box.top) : 0;
  };
  const left = narrow ? 14 : Math.max(width * .29, edge('.cr-temp','right') + 22);
  const right = width - (narrow ? 14 : 26);
  const top = Math.ceil((narrow ? Math.max(edge('.cr-intro','bottom'),edge('.cr-temp','bottom'),edge('.cr-tools','bottom')) : edge('.cr-intro','bottom')) + 17);
  const height = narrow ? 150 : 218;
  const centerX = (left + right) / 2;
  const scale = Math.min((right - left) / 520, height / 256) * (.88 + (frame.zoom - 1)*.4);
  const s = surface(frame, centerX, top + height / 2, scale);
  const anchor = s.project(models[key](s, value, frame.still ? 0 : frame.elapsed));
  const position = positionImmersiveLabel(shell, hotspot, { x: centerX - 70, y: top + height + 31 }, [
    { x: left - 4, y: top - 7, width: right - left + 8, height: height + 14 },
  ], true);
  ctx.strokeStyle = pal.guia;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(anchor.x, anchor.y);
  ctx.lineTo(position.x, position.y);
  ctx.stroke();
  ctx.fillStyle = pal.ponto;
  ctx.beginPath();
  ctx.arc(anchor.x, anchor.y, 3, 0, 2*Math.PI);
  ctx.fill();
}
