import { connectProjectedLabel, focusedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, plateCamera, seed, type ImmersiveFrame } from './immersiveStage';
import type { CellSceneId } from './cellChapters';

type Point = [number, number, number?];
const TAU = 2 * Math.PI;

function plate(frame: ImmersiveFrame, centerX: number, centerY: number, scale: number) {
  const { ctx, pal, tema } = frame;
  const camera = plateCamera(frame, 245 * scale);
  const yaw = camera.yaw;
  const hues = tema === 'noite'
    ? { water: '#8FD6DF', lipid: '#E9BC72', carbon: '#A5D190', protein: '#E9A79E', organelle: '#B2ACE4' }
    : { water: '#245D6D', lipid: '#946018', carbon: '#356349', protein: '#9C4552', organelle: '#60548C' };
  const point = ([x, y, z = 0]: Point) => camera.depth(centerX, centerY, {
    x: centerX + scale * (x * (1 - .11 * Math.abs(yaw)) + z * yaw * .46),
    y: centerY + scale * (y + x * yaw * .1 + z * (.36 + .14 * Math.cos(camera.tilt))),
  }, x * scale);
  const trace = (points: Point[]) => {
    ctx.beginPath();
    points.forEach((v, index) => {
      const p = point(v);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
  };
  const line = (points: Point[], ink: string, width = 2, dashed = false) => {
    trace(points);
    ctx.strokeStyle = ink;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.setLineDash(dashed ? [4, 4] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const face = (points: Point[], ink: string) => {
    trace(points);
    ctx.closePath();
    ctx.fillStyle = ink;
    ctx.fill();
  };
  const curve = (fn: (u: number) => Point, ink: string, width = 2, dashed = false) =>
    line(Array.from({ length: 81 }, (_, index) => fn(index / 80)), ink, width, dashed);
  const ellipse = (x: number, y: number, rx: number, ry: number, z = 0): Point[] =>
    Array.from({ length: 51 }, (_, index) => {
      const a = TAU * index / 50;
      return [x + rx * Math.cos(a), y + ry * Math.sin(a), z];
    });
  const oval = (x: number, y: number, rx: number, ry: number, fill: string, rim: string, z = 0) => {
    const edge = ellipse(x, y, rx, ry, z);
    face(edge, fill);
    line(edge, rim, 1.8);
  };
  const bead = (where: Point, radius: number, ink: string) => {
    const p = point(where);
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, TAU);
    ctx.fillStyle = ink;
    ctx.fill();
  };
  const arrow = (from: Point, to: Point, ink: string, dashed = false) => {
    line([from, to], ink, 2, dashed);
    const a = point(from), b = point(to), angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(b.x - 8 * Math.cos(angle - .47), b.y - 8 * Math.sin(angle - .47));
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(b.x - 8 * Math.cos(angle + .47), b.y - 8 * Math.sin(angle + .47));
    ctx.stroke();
  };
  const label = (value: string, where: Point, ink: string = pal.texto) => {
    const p = point(where);
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = pal.fundo;
    ctx.strokeText(value, p.x, p.y);
    ctx.fillStyle = ink;
    ctx.fillText(value, p.x, p.y);
  };
  return { hues, pal, point, line, face, curve, ellipse, oval, bead, arrow, label };
}

type Plate = ReturnType<typeof plate>;
type Scene = (board: Plate, model: number, elapsed: number) => Point;
const mix = (a: Point, b: Point, u: number): Point => [
  a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (a[2] ?? 0) + ((b[2] ?? 0) - (a[2] ?? 0)) * u,
];

const origins: Scene = (s, model, time) => {
  const { hues, pal, oval, bead, arrow, label } = s;
  oval(-18, 0, 138, 79, hues.water + '28', model ? hues.lipid : hues.water);
  if (model) {
    for (let i = 0; i < 44; i++) {
      const a = TAU * i / 44;
      const outer: Point = [-18 + 142 * Math.cos(a), 84 * Math.sin(a)];
      const inner: Point = [-18 + 126 * Math.cos(a), 68 * Math.sin(a)];
      s.line([outer, inner], hues.lipid, 1);
      bead(outer, 2, hues.lipid);
      bead(inner, 2, hues.lipid);
    }
  }
  for (let i = 0; i < 28; i++) {
    const a = seed(i) * TAU + time * .12 * (i % 2 ? -1 : 1);
    const r = Math.sqrt(seed(i + 47)) * 59;
    bead([-18 + r * 1.78 * Math.cos(a), r * Math.sin(a), seed(i + 6) * 9], 2.7, hues.carbon);
  }
  for (const pos of [[-204,-70],[-192,20],[157,-52],[199,61],[175,5]] as Point[]) bead(pos, 2.2, hues.water);
  arrow([197,-25],[128,-20], model ? hues.lipid : hues.water, true);
  label('água', [186, -67]);
  label(model ? 'bicamada' : 'interface', [-18, -105]);
  label('interior', [-18, 101], pal.texto);
  return [120,-18];
};

const hydration: Scene = (s, model, time) => {
  const { hues, oval, bead, line, arrow, label } = s;
  const negative = model === 1;
  oval(0,0,45,40, hues.organelle + '55', hues.organelle);
  label(negative ? '−' : '+', [0,0]);
  for (let index = 0; index < 8; index++) {
    const angle = index * TAU / 8;
    const ox = 125 * Math.cos(angle), oy = 76 * Math.sin(angle);
    const theta = angle + (negative ? Math.PI : 0) + .12 * Math.sin(time * 1.25 + index);
    const center: Point = [ox, oy];
    const hydrogens: Point[] = [-.91,.91].map(wing => [ox + 25 * Math.cos(theta + wing), oy + 25 * Math.sin(theta + wing)]);
    for (const h of hydrogens) { line([center, h], hues.water, 2); bead(h,3,hues.lipid); }
    bead(center,6,hues.water);
  }
  arrow([196,0],negative ? [111,0] : [127,0],hues.organelle,true);
  label(negative ? 'lado H' : 'lado O',[181,25]);
  label('hidratação',[-12,111]);
  return [negative ? 110 : 125,0];
};

const reserve: Scene = (s, model, time) => {
  const { hues, oval, bead, line, curve, label } = s;
  if (model === 1) {
    oval(-12,7,175,89,hues.lipid + '35',hues.lipid);
    for (const [x,y] of [[-133,-29],[-75,22],[18,-27]] as Point[]) {
      line([[x,y-8],[x,y+32]],hues.protein,3.5);
      for (let wing = 0; wing < 3; wing++) {
        const base = y - 8 + 19 * wing;
        curve(u => [x + 74 * u, base + 4 * Math.sin(u * TAU * 1.4 + .65 * time) * u],hues.lipid,2.2);
      }
    }
    label('gotícula', [117,72]);
    label('três cadeias',[40,-85]);
    return [54,-9];
  }
  const trunk: Point[] = [[-186,23],[-146,27],[-107,20],[-65,25],[-21,18],[18,24],[56,15],[96,18],[139,11],[176,16]];
  const branches: Point[][] = [
    [trunk[2],[-95,-13],[-66,-46],[-24,-59],[11,-68]],
    [trunk[4],[-20,52],[18,68],[61,71],[85,89]],
    [trunk[6],[47,-15],[66,-43],[109,-49],[145,-67]],
    [[66,-43],[55,-67],[26,-82]],
    [trunk[8],[150,48],[182,61]],
  ];
  for (const chain of [trunk, ...branches]) {
    line(chain,hues.carbon,2.8);
    chain.forEach(pos => bead(pos,4.3,hues.carbon));
  }
  bead(mix(trunk[5],trunk[6],(time * .52) % 1),4.2,hues.lipid);
  label('glicose',[-151,-7]);
  label('ramificação',[-111,75]);
  return [-21,18];
};

const proteins: Scene = (s, model, time) => {
  const { hues, curve, bead, label, line } = s;
  const helix = (u: number, index: number): Point => {
    const phase = TAU * (3.18 * u + index / 3) + .65 * time;
    return [-208 + 416 * u, 37 * Math.sin(phase), 43 * Math.cos(phase)];
  };
  const ink = [hues.water, hues.protein, hues.lipid];
  line([[-210,0],[212,0]],s.pal.guia,1.2,true);
  for (const [i,color] of ink.slice(0, model === 1 ? 3 : 1).entries()) {
    curve(u => helix(u,i),color,3,i === 1);
    for (let j = 0; j < 13; j++) bead(helix((j+i*.15)/13,i),3.1,color);
  }
  label(model === 1 ? 'hélice tripla' : 'uma cadeia',[0,89]);
  return helix(.66, model === 1 ? 1 : 0);
};

const traffic: Scene = (s, model, time) => {
  const { hues, curve, oval, bead, arrow, line, label } = s;
  if (model === 2) {
    oval(-95,-7,52,36,hues.organelle+'61',hues.organelle);
    oval(-95,18,64,21,hues.organelle+'82',hues.organelle);
    line([[-194,11],[-139,5],[-53,4],[-16,-3]],hues.water,2.6);
    curve(u => [-45+151*u,12+21*Math.sin(u*TAU*1.6 + time*.7)*u],hues.protein,3);
    label('ribossomo livre',[-95,-75]);
    label('citosol',[106,54]);
    return [-83,11];
  }
  for (let index = 0; index < 3; index++) {
    const y = -52 + index * 29;
    curve(u => [-205 + u * 135,y + Math.sin(u * TAU + index) * 9],hues.water,5);
    for (let i = 0; i < 6; i++) bead([-199 + 22*i,y + Math.sin((i/6) * TAU + index) * 9 - 8],2.3,hues.organelle);
  }
  for (let index = 0; index < 4; index++) curve(u => [33 + 92*u, -50+index*22+13*Math.sin(Math.PI*u)],hues.lipid,4);
  line([[187,-90],[199,-45],[195,9],[207,67]],hues.water,3);
  if (model === 1) {
    const a: Point = [-59,-11], b: Point = [25,-11];
    arrow(a,b,hues.protein,true);
    bead(mix(a,b,(time*.45)%1),6,hues.protein);
    arrow([129,22],[185,14],hues.protein,true);
  }
  label('retículo',[-144,77]);
  label('Golgi',[73,77]);
  label('membrana',[184,100]);
  return model === 0 ? [-148,-48] : [-23,-11];
};

const digestive: Scene = (s, model, time) => {
  const { hues, bead, oval, arrow, line, label } = s;
  oval(25,0,137,83,hues.organelle+'35',hues.organelle);
  if (model === 2) {
    label('2 H₂O₂',[-53,0]);
    arrow([-15,0],[22,0],hues.lipid);
    bead(mix([-15,0],[22,0],(time*.46)%1),3.1,hues.lipid);
    label('2 H₂O + O₂',[91,0]);
    label('catalase',[14,-34],hues.organelle);
    label('peroxissomo',[36,102]);
    return [8,0];
  }
  const center = model === 0 ? -172 : 25;
  if (model === 0) {
    oval(center,0,31,28,hues.protein+'44',hues.protein);
    arrow([-130,0],[-99,0],hues.protein,true);
  }
  const radius = model === 0 ? 15 : 45 + 13 * Math.sin(time * .9);
  for (let i = 0; i < 7; i++) {
    const a = TAU * i / 7;
    const pos: Point = [center + Math.cos(a)*radius, Math.sin(a)*radius*.71];
    if (model === 0 && i > 0) line([[center,0],pos],hues.protein,1.6);
    bead(pos,3.6,hues.protein);
  }
  label('lisossomo',[31,103]);
  if (!model) label('carga',[-169,-48]);
  return [center,0];
};

const nucleus: Scene = (s, model, time) => {
  const { hues, oval, bead, curve, line, arrow, label } = s;
  oval(0,0,195,88,hues.water+'20',hues.organelle);
  line(s.ellipse(0,0,184,79),hues.organelle,1.4);
  for (const theta of [-2.66,-1.47,-.33,.85,2.17]) bead([189*Math.cos(theta),83*Math.sin(theta)],3.4,hues.organelle);
  const spacing = model ? 46 : 26;
  const left = -spacing * 3;
  curve(u => {
    const x = left + spacing * 6 * u;
    return [x,35 * Math.sin(TAU * 3 * u) * (model ? .58 : .9) + 2 * Math.sin(time + 5*u)];
  },hues.carbon,2.5);
  for (let i = 0; i < 7; i++) bead([left + spacing * i,0],6,hues.protein);
  if (model) arrow([75,-63],[75,-20],hues.lipid,true);
  label('cromatina',[-15,57]);
  label('envoltório',[-173,-82]);
  return [spacing,0];
};

const enzyme: Scene = (s, model, time) => {
  const { hues, arrow, curve, bead, label, line } = s;
  const profile = (u: number, height: number): Point => {
    const peak = u < .5 ? Math.sin(Math.PI*u) ** 2 : Math.sin(Math.PI*u) ** 3;
    return [-183 + 375*u,36 + 26*u - height * peak];
  };
  arrow([-201,80],[-201,-105],s.pal.texto);
  arrow([-201,80],[213,80],s.pal.texto);
  line([[-196,36],[-141,36]],s.pal.guia,1.2,true);
  curve(u => profile(u,147), model ? s.pal.guia : hues.protein, model ? 1.7 : 3.1,Boolean(model));
  if (model) curve(u => profile(u,92),hues.water,3.1);
  const height = model ? 92 : 147;
  bead(profile((time*.33)%1,height),3.9,model ? hues.water : hues.protein);
  const peak = profile(.5,height);
  arrow([peak[0]-21,36],[peak[0]-21,peak[1]+3],model ? hues.water : hues.protein);
  label('energia',[-169,-111]);
  label('progresso da reação',[73,105]);
  label('reagentes',[-140,54]);
  label('produtos',[164,51]);
  return peak;
};

const metabolism: Scene = (s, model, time) => {
  const { hues, line, arrow, bead, oval, label } = s;
  const group = (x: number, y: number, count: number, color: string) => {
    const parts: Point[] = Array.from({length: count}, (_, i) => [x + 10 * (i-(count-1)/2), y + 6*(i%2)]);
    line(parts,color,1.8);
    parts.forEach(p => bead(p,3.6,color));
  };
  group(-168,8,6,hues.carbon);
  arrow([-128,10],[-64,10],hues.lipid);
  group(-20,-20,3,hues.carbon);
  group(-20,39,3,hues.carbon);
  label('glicose',[-169,42]);
  label('piruvato',[-23,69]);
  label('ATP',[-92,-21],hues.lipid);
  if (model === 1) {
    arrow([5,-15],[120,-17],hues.carbon);
    arrow([5,43],[120,37],hues.carbon);
    group(151,-18,3,hues.carbon);
    group(151,33,3,hues.carbon);
    arrow([110,-68],[-99,-61],hues.water,true);
    bead(mix([110,-68],[-99,-61],(time*.44)%1),3.1,hues.water);
    label('NAD⁺',[-1,-88],hues.water);
    label('lactato',[151,72]);
  } else if (model === 2) {
    oval(115,12,78,51,hues.organelle+'37',hues.organelle);
    arrow([10,9],[60,10],hues.carbon);
    arrow([123,-36],[157,-78],hues.carbon);
    bead(mix([123,-36],[157,-78],(time*.42)%1),3.2,hues.carbon);
    label('CO₂',[176,-89]);
    label('cadeia respiratória',[118,98]);
    label('O₂',[172,10],hues.water);
  } else {
    bead(mix([-128,10],[-64,10],(time*.45)%1),3.2,hues.lipid);
  }
  return model === 1 ? [149,-17] : model === 2 ? [146,-64] : [-91,10];
};

const carbon: Scene = (s, model, time) => {
  const { hues, oval, label, arrow, line, bead, curve } = s;
  const photo = model === 0;
  if (photo) {
    for (let i=0; i<7; i++) {
      const a=TAU*i/7;
      line([[-182+19*Math.cos(a),-59+19*Math.sin(a)],[-182+28*Math.cos(a),-59+28*Math.sin(a)]],hues.lipid,2);
    }
    bead([-182,-59],9,hues.lipid);
    oval(-54,-57,48,31,hues.organelle+'40',hues.organelle);
    for (const y of [-69,-57,-45]) line([[-78,y],[-32,y]],hues.water,2.6);
  } else {
    for (const x of [-205,-178,-150]) oval(x,-60,9,9,hues.organelle+'36',hues.organelle);
    arrow([-191,-60],[-188,-60],hues.organelle);
    arrow([-164,-60],[-160,-60],hues.organelle);
    oval(-54,-57,48,31,hues.protein+'44',hues.protein);
    label('oxidação',[-54,-57]);
  }
  arrow([-144,-58],[-104,-58],hues.lipid);
  arrow([-1,-58],[87,-7],hues.lipid,true);
  bead(mix([-1,-58],[87,-7],(time*.43)%1),3.3,hues.lipid);
  arrow([-147,46],[77,37],hues.carbon);
  label('CO₂',[-177,45],hues.carbon);
  oval(129,15,58,54,hues.carbon+'3B',hues.carbon);
  curve(u => [129 + 37*Math.cos(TAU*u), 15+24*Math.sin(TAU*u)],hues.carbon,2);
  label('fixação',[129,14]);
  label(photo ? 'luz' : 'energia química',[-179,-103]);
  label('matéria orgânica',[131,91]);
  return [-54,-57];
};

const scenes: Record<CellSceneId, Scene> = {
  'summary-biologia-origem-da-vida-e-as-primeiras-celulas': origins,
  'summary-biologia-composicao-quimica-celular-compostos-inorganicos': hydration,
  'summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios': reserve,
  'summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural': proteins,
  'summary-biologia-citoplasma-estrutura-e-componentes-i': traffic,
  'summary-biologia-citoplasma-estrutura-e-componentes-ii': digestive,
  'summary-biologia-nucleo-celular': nucleus,
  'summary-biologia-proteinas-enzimas': enzyme,
  'summary-biologia-bioenergetica-fermentacao-e-respiracao': metabolism,
  'summary-biologia-bioenergetica-fotossintese-e-quimiossintese': carbon,
};

export function paintCellScene(frame: ImmersiveFrame, id: CellSceneId, model: number, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null) {
  if (!shell) return;
  paintBackdrop(frame, PLATE_PARTICLES);
  const { diagram, scale } = focusedDiagram(shell, frame.width, frame.zoom, 156, 226, 490, 258);
  const art = plate(frame, diagram.x + diagram.width / 2, diagram.y + diagram.height / 2, scale);
  const anchor = art.point(scenes[id](art, model, frame.elapsed));
  connectProjectedLabel(frame.ctx, frame.pal, shell, hotspot, diagram, anchor, 32, frame);
}
