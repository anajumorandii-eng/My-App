import { vectorSpatial } from '../../lib/vectorSpatial';
import { connectProjectedLabel, focusedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, plateCamera, type ImmersiveFrame } from './immersiveStage';
import type { MotionSceneId } from './motionChapters';

type Point = [number, number, number?];
const TAU = Math.PI * 2;
const at = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function sheet(frame: ImmersiveFrame, center: Point, scale: number) {
  const { ctx, pal, tema } = frame;
  const camera = plateCamera(frame, 248 * scale);
  const yaw = camera.yaw;
  const colors = tema === 'noite'
    ? { path: '#94DEDF', speed: '#EED189', force: '#E9A69C', marker: '#A9D89B', body: '#ABC8D8' }
    : { path: '#266672', speed: '#875219', force: '#983749', marker: '#37694B', body: '#4F7081' };
  const project = ([x, y, z = 0]: Point) => camera.depth(center[0], center[1], {
    x: center[0] + (x * (1 - .13 * Math.abs(yaw)) + z * yaw * .46) * scale,
    y: center[1] + (y + x * yaw * .1 + z * (.35 + .14 * Math.cos(camera.tilt))) * scale,
  }, x * scale);
  function trace(points: Point[]) {
    ctx.beginPath();
    points.forEach((vertex, i) => {
      const position = project(vertex);
      if (i === 0) ctx.moveTo(position.x, position.y);
      else ctx.lineTo(position.x, position.y);
    });
  }
  function line(points: Point[], color: string, width = 2, dash = false) {
    trace(points);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash ? [5, 4] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function colorArea(points: Point[], color: string) {
    trace(points);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  function curve(position: (t: number) => Point, color: string, width = 2) {
    line(Array.from({ length: 61 }, (_, i) => position(i / 60)), color, width);
  }
  function dot(where: Point, radius: number, color: string) {
    const position = project(where);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(position.x, position.y, radius, 0, TAU);
    ctx.fill();
  }
  function arrow(from: Point, to: Point, color: string, dash = false) {
    line([from, to], color, 2, dash);
    const a = project(from), b = project(to);
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(b.x - 8 * Math.cos(angle - .5), b.y - 8 * Math.sin(angle - .5));
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(b.x - 8 * Math.cos(angle + .5), b.y - 8 * Math.sin(angle + .5));
    ctx.stroke();
  }
  function label(value: string, where: Point, color: string = pal.texto) {
    const position = project(where);
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = pal.fundo;
    ctx.lineWidth = 3;
    ctx.strokeText(value, position.x, position.y);
    ctx.fillStyle = color;
    ctx.fillText(value, position.x, position.y);
  }
  function vehicle(x: number, surface: number, heading = 1) {
    colorArea([[x-21,surface-7],[x-21,surface-23],[x+heading*12,surface-25],[x+21,surface-17],[x+21,surface-7]], colors.body);
    colorArea([[x-14,surface-21],[x-7,surface-33],[x+7,surface-33],[x+13,surface-21]], colors.body + 'B0');
    dot([x-12,surface-6],4,pal.texto);
    dot([x+12,surface-6],4,pal.texto);
  }
  return { colors, pal, project, line, colorArea, curve, dot, arrow, label, vehicle };
}

type Sheet = ReturnType<typeof sheet>;
type Scene = (d: Sheet, model: number, time: number) => Point;

const ruler: Scene = (d, model, time) => {
  const { colors, pal, arrow, line, dot, label, vehicle } = d;
  const toX = (position: number) => position * 29 - 22;
  const start = toX(-4), end = toX(2), turn = toX(6);
  arrow([-211,56],[215,56],pal.texto);
  for (const mark of [-6,-4,-2,0,2,4,6,8]) {
    const x = toX(mark);
    line([[x,50],[x,62]],pal.texto,1.6);
    if ([-4,0,2,6].includes(mark)) label(String(mark).replace('-','−'),[x,79]);
  }
  label('posição (m)',[148,104]);
  dot([start,56],4.5,colors.path);
  dot([end,56],4.5,colors.force);
  const progress = (time * .34) % 1;
  let x = start;
  if (model === 1) {
    arrow([start,-37],[turn,-37],colors.path);
    arrow([turn,-9],[end,-9],colors.speed);
    line([[turn,-36],[turn,-10]],colors.path,1.4,true);
    label('ida',[15,-62]);
    label('volta',[98,11]);
    const travel = progress * 14;
    x = toX(travel <= 10 ? -4 + travel : 6 - (travel - 10));
  } else if (model === 2) {
    arrow([start,-24],[end,-24],colors.path);
    label('trajeto direto',[(start + end)/2,-51]);
    x = toX(-4 + progress * 6);
  } else {
    label('partida',[start,-18]);
    label('chegada',[end,-18]);
  }
  vehicle(x,53);
  return model === 1 ? [turn,-9] : model === 2 ? [end,-24] : [start,56];
};

const uniform: Scene = (d, model, time) => {
  const { colors, pal, arrow, line, label, dot, vehicle } = d;
  const sign = model === 2 ? -1 : 1;
  const limit = model === 0 ? 1 : 3;
  const s0 = 4, final = s0 + 2 * sign * limit;
  const plot = (seconds: number): Point => [-108 + 77*seconds,-40-7*(s0 + 2*sign*seconds)];
  const track = (position: number) => position * 27 - 99;
  arrow([-122,-18],[-122,-119],pal.texto);
  arrow([-122,-40],[157,-40],pal.texto);
  line([plot(0),plot(limit)],colors.path,2.7);
  line([plot(0),[plot(limit)[0],plot(0)[1]],plot(limit)],colors.speed,1.2,true);
  dot(plot(0),3.7,colors.path);
  dot(plot(limit),3.7,colors.path);
  const elapsed = (time * .92) % limit;
  dot(plot(elapsed),4.1,colors.speed);
  label('posição',[-165,-110]);
  label('tempo',[180,-40]);
  label(limit+' s',[plot(limit)[0],-13]);
  arrow([-205,77],[214,77],pal.texto);
  for (let i=0;i<=limit;i++) {
    const x=track(s0 + 2 * sign * i);
    line([[x,70],[x,82]],pal.texto,1.5);
  }
  label('4 m',[track(s0),98]);
  label(final < 0 ? '−2 m' : final+' m',[track(final),98]);
  vehicle(track(s0 + 2*sign*elapsed),74,sign);
  return plot(limit);
};

const braking: Scene = (d, model, time) => {
  const { colors, pal, arrow, line, label, dot, colorArea, vehicle } = d;
  const deceleration = model === 2 ? 1 : 2;
  const stop = 6 / deceleration;
  const limit = model === 0 ? 1 : stop;
  const timeX = (seconds: number) => -160 + 45*seconds;
  const roadX = (meters: number) => -167 + 18*meters;
  const start: Point = [timeX(0),-78], end: Point = [timeX(limit),25-103*(1-limit/stop)];
  arrow([-160,25],[-160,-111],pal.texto);
  arrow([-160,25],[164,25],pal.texto);
  if (model) colorArea([[timeX(0),25],start,end],colors.path+'40');
  line([start,end],colors.path,2.5);
  const fraction = (time*.47)%1;
  dot(at(start,end,fraction),4,colors.speed);
  label('velocidade',[-151,-118]);
  label('6 m/s',[-200,-79]);
  label(limit+' s',[end[0],46]);
  label('tempo',[178,25]);
  arrow([-192,83],[209,83],pal.texto);
  const t = fraction * limit;
  vehicle(roadX(6*t - .5*deceleration*t*t),80);
  if (model) {
    dot([roadX(18/deceleration),83],4.5,colors.force);
    label(model === 1 ? '9 m' : '18 m',[roadX(18/deceleration),105]);
  }
  return model ? [timeX(stop/3),4] : end;
};

const belt: Scene = (d, model, time) => {
  const { colors, pal, colorArea, line, dot, label } = d;
  const driver = -114, driven = 72, small = 42, large = model ? small*2 : small;
  const circle = (x: number, radius: number, z = 0): Point[] =>
    Array.from({ length: 61 }, (_, i) => [x+radius*Math.cos(TAU*i/60), 4+radius*Math.sin(TAU*i/60), z]);
  const normalX = -(large-small)/(driven-driver);
  const normalY = Math.sqrt(1-normalX*normalX);
  for (const [x,radius] of [[driver,small],[driven,large]]) {
    colorArea(circle(x,radius,16),colors.body+'49');
    colorArea(circle(x,radius),colors.body+'6C');
    line(circle(x,radius),colors.body,2.4);
    const angle = time*1.7*small/radius;
    for (const spoke of [0, Math.PI/2, Math.PI, Math.PI*1.5]) {
      const end: Point = [x+.8*radius*Math.cos(angle+spoke),4+.8*radius*Math.sin(angle+spoke)];
      line([[x,4],end],spoke === 0 ? colors.speed : pal.guia,spoke === 0 ? 3.2 : 1.8);
    }
    dot([x,4],4,pal.texto);
  }
  for (const direction of [-1,1]) {
    const a: Point = [driver+small*normalX,4+direction*small*normalY];
    const b: Point = [driven+large*normalX,4+direction*large*normalY];
    line([a,b],colors.path,3.2);
    const phase = (time*.55)%1;
    dot(at(a,b,direction<0 ? phase : 1-phase),3.6,colors.speed);
  }
  label('correia',[0,-91]);
  label('10 cm',[driver,67]);
  label(model ? '20 cm' : '10 cm',[driven,model ? 105 : 67]);
  return [driven,model ? -63 : -28];
};

const vectors: Scene = (d, model, time) => {
  const { colors, pal, line, arrow, dot, label } = d;
  const { a, resultant } = vectorSpatial('vetores',model === 2 ? -4 : 4);
  const origin: Point = [0,45], corner: Point = [a[0]*34,45], end: Point = [resultant[0]*34,45-resultant[1]*34];
  arrow([-200,57],[206,57],pal.guia);
  arrow([0,67],[0,-97],pal.guia);
  arrow(origin,corner,colors.path);
  arrow(corner,end,colors.speed);
  if (model) {
    arrow(origin,end,colors.force);
    dot(at(origin,end,(time*.44)%1),3.7,colors.force);
  }
  line([[corner[0]*.89,45],[corner[0]*.89,33],[corner[0],33]],pal.guia,1.2);
  label('4 u',[corner[0]/2,74]);
  label('3 u',[corner[0]+(model === 2 ? -34 : 34),-5]);
  label('norte',[0,-111]);
  label('leste',[191,86]);
  return model ? at(origin,end,.65) : corner;
};

const velocity: Scene = (d, model, time) => {
  const { colors, arrow, curve, dot, label } = d;
  const track = (u: number): Point => [-188 + 337 * u, 66 - 144 * u * u];
  const begin = .1, finish = .74;
  const a = track(begin), b = track(finish);
  curve(track,colors.path,2.7);
  dot(a,4.5,colors.speed);
  dot(b,4.8,colors.speed);
  dot(track(begin + (finish-begin)*((time*.48)%1)),3.5,colors.marker);
  label('A',[a[0]-18,a[1]+23]);
  label('B',[b[0]-12,b[1]-23]);
  if (model === 1) {
    const outgoing: Point = [b[0]+99, b[1]-99*288*finish/337];
    arrow(b,outgoing,colors.force);
    label('tangente',[outgoing[0]+16,outgoing[1]-13]);
    return b;
  }
  arrow(a,b,colors.force,true);
  const center = at(a,b,.48);
  label('secante',[center[0]-6,center[1]-29]);
  return center;
};

const river: Scene = (d, model, time) => {
  const { colors, colorArea, line, arrow, label, dot } = d;
  const x0 = -126, shore = 61, opposite = -66;
  const stream = model === 2 ? 0 : 3;
  const travel = vectorSpatial('composicao',stream,3);
  const finish: Point = [x0 + travel.position[0]*(shore-opposite)/12,opposite];
  const start: Point = [x0,shore];
  colorArea([[-208,opposite],[209,opposite],[209,shore],[-208,shore]],colors.path+'3E');
  line([[-208,opposite],[209,opposite]],colors.marker,3);
  line([[-208,shore],[209,shore]],colors.marker,3);
  if (stream) {
    for (const [x,y] of [[-66,-40],[67,-15],[-49,26],[129,37]]) {
      arrow([x,y],[x+47,y],colors.path);
      dot([x+47*((time*.37)%1),y],2.6,colors.path);
    }
  }
  line([[x0,shore],[x0,opposite]],d.pal.guia,1.3,true);
  if (model) arrow(start,finish,colors.force,true);
  const position = model ? at(start,finish,(time*.37)%1) : start;
  const [x,y] = position;
  colorArea([[x,y-15],[x+10,y+6],[x,y+10],[x-10,y+6]],colors.speed);
  label('partida',[x0,92]);
  if (model) {
    dot(finish,5,colors.force);
    label('chegada',[finish[0],-94]);
  }
  label(stream ? 'correnteza' : 'água parada',[126,89]);
  return model ? finish : start;
};

const acceleration: Scene = (d, model, time) => {
  const { colors, pal, curve, arrow, dot, label, vehicle } = d;
  if (model === 2) {
    const xs = [-158,-74,35], lengths = [31,58,83];
    arrow([-202,65],[202,65],pal.texto);
    for (const [i,x] of xs.entries()) {
      dot([x,65],4,colors.path);
      arrow([x,-4],[x+lengths[i],-4],colors.speed);
    }
    arrow([11,-61],[108,-61],colors.force);
    label('aceleração',[65,-86]);
    label('vetores velocidade',[-56,25]);
    vehicle(-172+331*((time*.35)%1)**2,62);
    return [72,-61];
  }
  const theta = (u: number) => -2.86 + 2.55*u;
  const center: Point = [-20,54];
  const track = (u: number): Point => [center[0]+117*Math.cos(theta(u)),center[1]+117*Math.sin(theta(u))];
  curve(track,colors.path,2.8);
  for (const u of [.18,.74]) {
    const a = track(u), t = theta(u);
    arrow(a,[a[0]-68*Math.sin(t),a[1]+68*Math.cos(t)],colors.speed);
    dot(a,3.5,colors.speed);
  }
  const a = track(.5);
  if (model) arrow(a,center,colors.force);
  dot(track((time*.4)%1),4.3,colors.path);
  dot(center,4,colors.marker);
  label('centro',[-20,84]);
  label('velocidade',[131,-87]);
  if (model) label('aceleração',[-65,9]);
  return model ? at(a,center,.64) : a;
};

const scenes: Record<MotionSceneId, Scene> = {
  'summary-fisica-cinematica-escalar-conceitos-fundamentais': ruler,
  'summary-fisica-movimento-uniforme': uniform,
  'summary-fisica-movimento-uniformemente-variado': braking,
  'summary-fisica-o-movimento-circular': belt,
  'summary-fisica-grandezas-fisicas-e-operacoes-com-vetores': vectors,
  'summary-fisica-velocidade-vetorial': velocity,
  'summary-fisica-composicao-de-movimentos': river,
  'summary-fisica-aceleracao-vetorial': acceleration,
};

export function paintMotion(frame: ImmersiveFrame, id: MotionSceneId, model: number, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null) {
  if (!shell) return;
  paintBackdrop(frame, PLATE_PARTICLES);
  const { diagram, scale } = focusedDiagram(shell, frame.width, frame.zoom, 156, 224, 495, 262);
  const board = sheet(frame,[diagram.x+diagram.width/2,diagram.y+diagram.height/2],scale);
  const anchor = board.project(scenes[id](board,model,frame.elapsed));
  connectProjectedLabel(frame.ctx, frame.pal, shell, hotspot, diagram, anchor, 32, frame);
}
