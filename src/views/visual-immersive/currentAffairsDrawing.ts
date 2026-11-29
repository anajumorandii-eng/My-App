import { positionImmersiveLabel } from './immersiveLayout';
import { paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { CurrentAffairsSceneId } from './currentAffairsChapters';

type Point = [x: number, y: number, depth?: number];
const along = (first: Point, last: Point, progress: number): Point => [
  first[0] + (last[0] - first[0]) * progress, first[1] + (last[1] - first[1]) * progress,
];

function drawing(frame: ImmersiveFrame, centerX: number, centerY: number, scale: number) {
  const { ctx, pal, tema, rotation, tilt } = frame;
  const yaw = Math.sin(rotation);
  const colors = tema === 'noite' ? {
    water: '#8ed6e0', warm: '#f4ae78', soil: '#b79475', land: '#91c689', route: '#f2d692', shade: '#273e36',
  } : {
    water: '#256575', warm: '#9c4127', soil: '#816046', land: '#37684d', route: '#735019', shade: '#e3d6b9',
  };
  const project = ([x, y, depth = 0]: Point) => ({
    x: centerX + scale * (x * (1 - .12 * Math.abs(yaw)) + depth * yaw * .52),
    y: centerY + scale * (y + x * yaw * .08 + depth * (.39 + .13 * Math.cos(tilt))),
  });
  function path(points: Point[], stroke: string, width = 2, dashed = false) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.setLineDash(dashed ? [5, 4] : []);
    ctx.beginPath();
    points.forEach((point, index) => {
      const p = project(point);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function face(points: Point[], fill: string) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    points.forEach((point, index) => {
      const p = project(point);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fill();
  }
  function rectangle(x: number, y: number, width: number, height: number, fill: string, depth = 0) {
    face([[x,y,depth], [x+width,y,depth], [x+width,y+height,depth], [x,y+height,depth]], fill);
  }
  function dot(point: Point, radius: number, fill: string) {
    const p = project(point);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }
  function arrow(first: Point, last: Point, stroke: string, width = 2, dashed = false) {
    path([first, last], stroke, width, dashed);
    const a = project(first), b = project(last);
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(b.x - 7 * Math.cos(angle - .5), b.y - 7 * Math.sin(angle - .5));
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(b.x - 7 * Math.cos(angle + .5), b.y - 7 * Math.sin(angle + .5));
    ctx.stroke();
  }
  function label(value: string, point: Point, ink: string = pal.texto) {
    const p = project(point);
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = pal.fundo;
    ctx.lineWidth = 3;
    ctx.strokeText(value, p.x, p.y);
    ctx.fillStyle = ink;
    ctx.fillText(value, p.x, p.y);
  }
  function house(x: number, ground: number, fill: string, height = 21) {
    rectangle(x - 12, ground - height, 24, height, fill);
    face([[x - 16, ground - height], [x, ground - height - 13], [x + 16, ground - height]], colors.soil);
    rectangle(x - 3, ground - 9, 6, 9, pal.fundo);
  }
  return { colors, pal, path, face, rectangle, dot, arrow, label, project, house };
}

type Drawing = ReturnType<typeof drawing>;
type Scene = (d: Drawing, model: number, elapsed: number) => Point;

const basin: Scene = (d, model, elapsed) => {
  const { colors, face, path, dot, label, arrow, house } = d;
  const paved = model === 1;
  const outline: Point[] = [[-225,-9],[-179,-35],[-121,-24],[-67,14],[10,35],[93,35],[130,59],[183,57],[225,34]];
  face([...outline,[225,91],[-225,91]], colors.soil + '58');
  face([[-225,50],[-123,45],[-59,60],[45,72],[118,85],[225,79],[225,94],[-225,94]], colors.soil + '63');
  path(outline, paved ? d.pal.texto : colors.land, 3);
  const flood: Point[] = paved ? [[67,35],[225,35],[183,57],[130,59],[93,37]] : [[112,48],[201,48],[183,57],[130,59]];
  face(flood, colors.water + '83');
  path([flood[0], flood[1]], colors.water, 2.6);
  house(-166,-32,colors.route);
  house(77,35,colors.warm);
  for (let index = 0; index < 15; index++) {
    const x = -204 + index * 28;
    const y = -103 + ((index * 13 + elapsed * 42) % 37);
    path([[x,y],[x-4,y+9]],colors.water,1.3);
  }
  const seepage: Point = paved ? [-127,-19] : [-127,25];
  if (!paved) {
    arrow([-127,-16],seepage,colors.water,2,true);
    arrow([-24,24],[-24,67],colors.water,2,true);
  }
  arrow([-97,-7],[-48,21],colors.water,paved ? 4 : 1.8);
  arrow([-41,23],[45,32],colors.water,paved ? 4 : 1.8);
  dot(along([-40,23],[44,32],(elapsed * (paved ? .7 : .35)) % 1),3,colors.water);
  label('encosta',[-171,17]);
  label('várzea',[52,61]);
  label('rio',[164,82]);
  return [paved ? 77 : -127, paved ? 35 : 25];
};

const pacific: Scene = (d, model, elapsed) => {
  const { colors, face, path, arrow, dot, label } = d;
  const eastDepth = [4, 43, -10][model];
  const westDepth = [48, 48, 58][model];
  const surface = -41;
  const edge = model === 1 ? 225 : model === 2 ? 10 : 74;
  face([[-223,surface],[225,surface],[225,83],[-223,83]], colors.water + '53');
  face([[-223,surface],[edge,surface],[225,eastDepth],[14,(westDepth+eastDepth)/2],[-223,westDepth]], colors.warm + '55');
  path([[-223,surface],[225,surface]], colors.water, 2.2);
  path([[-223,westDepth],[14,(westDepth+eastDepth)/2],[225,eastDepth]], colors.route, 2.1, true);
  const tradeStart: Point = [model === 1 ? 115 : 180,-74];
  const tradeEnd: Point = [model === 1 ? -4 : -132,-74];
  arrow(tradeStart,tradeEnd,colors.land,model === 2 ? 4 : 2.2);
  dot(along(tradeStart,tradeEnd,(elapsed * (model === 1 ? .25 : .54)) % 1),3,colors.land);
  const convectionX = [-150,53,-168][model];
  arrow([convectionX,-44],[convectionX,-68],colors.warm,2.1);
  if (model !== 1) arrow([169,36],[169,-45],colors.water,model === 2 ? 4 : 2.4);
  label('alísios',[46,-93]);
  label('Oeste',[-186,108]);
  label('Leste',[188,108]);
  label('termoclina',[-1,67]);
  return model === 1 ? [130,-38] : [169,eastDepth];
};

const ground: Scene = (d, model, elapsed) => {
  const { colors, path, face, house, arrow, dot, label } = d;
  if (model === 2) {
    const bank: Point[] = [[-225,0],[-141,-21],[-77,-8],[-34,13],[47,29],[125,45],[225,50]];
    face([...bank,[225,102],[-225,102]], colors.soil + '69');
    path(bank, colors.soil, 2.5);
    face([[-221,-14],[-125,-15],[-100,-51],[-82,-44],[-100,-6],[-221,0]], colors.warm + '77');
    path([[-100,-51],[-82,-44],[-91,-26]], colors.soil, 3);
    path([[-88,-11],[-100,2]], colors.soil, 3);
    face([[-93,-13],[-22,4],[48,23],[115,39],[191,48],[152,57],[51,39],[-31,22]], colors.warm + 'A5');
    arrow([-45,9],[116,47],colors.warm,2.4);
    dot(along([-45,9],[116,47],(elapsed * .55) % 1),4,colors.warm);
    house(163,47,colors.route);
    label('barragem',[-142,-41]);
    label('jusante',[140,76]);
    return [115,45];
  }
  const drop = model === 1 ? 25 : 0;
  const profile: Point[] = [[-225,-24],[-118,-28],[-58,-27+drop*.35],[0,-29+drop],[60,-27+drop*.6],[121,-27],[225,-24]];
  face([...profile,[225,98],[-225,98]], colors.soil + '72');
  face([[-225,48],[-57,40],[52,49],[225,54],[225,83],[-225,83]], colors.route + '39');
  path(profile,colors.soil,3);
  for (const x of [-110,0,101]) {
    face([[x-18,57],[x-12,42],[x+10,39],[x+19,48],[x+16,72],[x-12,74]],d.pal.fundo);
    path([[x,41],[x,-23+drop/3]],colors.soil,1.3,true);
  }
  house(-155,-27,colors.route);
  house(-29,-29+drop*.79,colors.warm);
  house(91,-27+drop*.28,colors.route);
  if (drop) {
    path([[-71,-28],[62,-28]],colors.land,1.3,true);
    arrow([26,-63],[26,-10],colors.warm);
    dot(along([26,-63],[26,-10],(elapsed * .42) % 1),3,colors.warm);
  }
  label('cavidades',[-1,93]);
  return model === 0 ? [0,56] : [1,-29+drop];
};

const offshore: Scene = (d, model, elapsed) => {
  const { colors, face, path, rectangle, dot, label, arrow } = d;
  if (model === 1) {
    const seabed: Point[] = [[-225,2],[-139,12],[-62,10],[28,19],[119,26],[225,25]];
    face([[-225,-60],[225,-60],...[...seabed].reverse()],colors.water + '50');
    face([...seabed,[225,109],[-225,109]],colors.soil + '57');
    face([[-225,30],[-82,44],[55,54],[225,47],[225,64],[55,77],[-225,51]],colors.route + '65');
    path(seabed, colors.soil, 2);
    rectangle(-32,-73,70,10,colors.route);
    path([[-24,-74],[0,-108],[24,-74]],colors.soil,2.5);
    path([[0,-73],[0,71]],colors.warm,3);
    dot([0,70],5,colors.warm);
    dot(along([0,-57],[0,63],(elapsed * .52) % 1),3,colors.route);
    label('fundo marinho',[134,7]);
    label('subsolo',[-135,82]);
    return [0,70];
  }
  const coast: Point[] = [[-225,-95],[-141,-91],[-95,-68],[-118,-21],[-87,-5],[-84,23],[-32,54],[-23,104],[-225,104]];
  face([[-225,-95],[225,-95],[225,104],[-225,104]],colors.water + '35');
  face(coast,colors.land + '90');
  path(coast.slice(1,-1),colors.land,2.8);
  path([[-224,52],[-173,29],[-137,17],[-87,-5]],colors.water,6);
  dot([111,-43],6,colors.warm);
  label('poço',[111,-64]);
  label('foz',[-142,66]);
  label('oceano',[157,78]);
  if (model === 2) {
    face([[-136,-73],[-95,-68],[-118,-21],[-86,-7],[-120,9],[-146,-17]],colors.route + 'A5');
    arrow([62,-25],[-40,-25],colors.route,2.4,true);
    dot(along([62,-25],[-40,-25],(elapsed * .4) % 1),3.5,colors.route);
    label('costa sensível',[-119,-44]);
  }
  return model === 0 ? [111,-43] : [-105,-23];
};

const supply: Scene = (d, model, elapsed) => {
  const { colors, face, path, arrow, dot, label } = d;
  const coordinated = model === 0 ? 34 : 14;
  face([[-221,-64],[-101,-64],[5,-35],[82,-35],[82,-35+coordinated],[5,-35+coordinated],[-101,-64+coordinated],[-221,-64+coordinated]],colors.land + 'A0');
  face([[-221,40],[-107,40],[5,11],[82,11],[82,34],[5,34],[-107,63],[-221,63]],colors.water + 'A0');
  path([[85,-48],[85,50]],colors.route,2);
  arrow([94,1],[220,1],colors.route,4);
  path([[96,-19],[220,-19]],colors.route,1.5,true);
  path([[96,22],[220,22]],colors.route,1.5,true);
  const pulse = (elapsed * .45) % 1;
  dot(along([5,-35+coordinated/2],[78,-35+coordinated/2],pulse),3,colors.land);
  label('coordenados',[-148,-89]);
  label('outros produtores',[-140,87]);
  label('demanda fixa',[159,43]);
  if (model === 1) arrow([137,-49],[137,-84],colors.warm,2.3);
  label(model === 1 ? 'pressão de alta' : 'mercado',[160,-105]);
  return [80,-35+coordinated/2];
};

const conference: Scene = (d, model, elapsed) => {
  const { colors, face, path, dot, rectangle, label, arrow } = d;
  const document = (x: number, y: number, ink: string) => {
    face([[x-22,y-26,18],[x+13,y-26,18],[x+22,y-17,18],[x+22,y+26,18],[x-22,y+26,18]],ink + '79');
    path([[x-22,y-26,18],[x+13,y-26,18],[x+22,y-17,18],[x+22,y+26,18],[x-22,y+26,18],[x-22,y-26,18]], ink, 2);
    for (const row of [-8,1,10]) path([[x-12,y+row,18],[x+10,y+row,18]],ink,1.3);
  };
  const official = model !== 2;
  for (const x of [-157,0,157]) {
    rectangle(x-51,-20,102,47,colors.soil + '55',28);
    path([[x-51,27,28],[x+51,27,28]],colors.soil,2);
  }
  arrow([-109,-8],[-45,-8],official ? colors.land : d.pal.guia,2.2,!official);
  arrow([47,-8],[104,-8],official ? colors.land : d.pal.guia,2.2,!official);
  const x = model === 0 ? -157 : 0;
  const y = official ? -28 : 62;
  document(x,y,official ? colors.land : colors.warm);
  if (!official) arrow([35,74],[132,17],colors.warm,2.2,true);
  if (model === 1) dot(along([47,-8],[103,-8],(elapsed*.56) % 1),3,colors.land);
  label('negociação',[-156,-87]);
  label('decisão',[0,-87]);
  label('acompanhar',[155,-87]);
  label(official ? (model === 0 ? 'proposta' : 'Mutirão') : 'anúncio didático',[x,official ? 64 : 110]);
  return [x,y,18];
};

const territory: Scene = (d, model, elapsed) => {
  const { colors, face, path, dot, label, house } = d;
  const boundary: Point[] = [[-191,-76],[83,-84],[109,-30],[107,81],[-133,88],[-203,31],[-191,-76]];
  face(boundary,colors.land + '4A');
  path(boundary,colors.land,1.7,true);
  path([[202,-102],[174,-67],[185,-21],[163,18],[191,60],[172,103]],colors.water,11);
  house(-142,-4,colors.route);
  house(-111,14,colors.route);
  house(-154,31,colors.route);
  face([[-60,-64],[28,-70],[50,-32],[-40,-26]],colors.soil + '52');
  for (const x of [-38,-12,14]) path([[x,-60],[x+16,-34]],colors.soil,1.2);
  const from: Point = [-99,14], fork: Point = [15,28], to: Point = [168,19];
  path([from,fork],colors.route,3.4);
  if (model === 0) {
    path([fork,to],colors.route,3.4);
    dot(along(fork,to,(elapsed * .44) % 1),4,colors.route);
  } else {
    path([fork,[57,25]],colors.route,3.4);
    path([[87,23],to],colors.route,2,true);
    path([[63,12],[81,36]],colors.warm,3);
    path([[81,12],[63,36]],colors.warm,3);
  }
  label('roça',[-3,-49]);
  label('casas',[-144,59]);
  label('rio',[176,83]);
  label('limite',[-117,-96]);
  return model === 0 ? [168,19] : [72,24];
};

const labour: Scene = (d, model, elapsed) => {
  const { colors, path, dot, label, rectangle } = d;
  const review = model === 1;
  const trajectory = (y: number, registered: boolean) => {
    const ink = registered ? colors.land : colors.water;
    path([[-206,y],[-11,y]],ink,3.3);
    for (const x of [-164,-126,-88,-50]) path([[x,y-7],[x,y+7]],ink,2);
    dot([-206,y],4,ink);
    if (review) {
      path([[5,y],[193,y]],ink,2.6,!registered);
      const progress = (elapsed * .44) % 1;
      dot(along([5,y],[184,y],progress),3,ink);
      dot([193,y],5,colors.route);
    } else {
      path([[-11,y],[193,y]],ink,1.5,true);
      rectangle(143,y-10,18,20,ink + '70');
    }
  };
  trajectory(-34,true);
  trajectory(48,false);
  if (review) path([[-3,-70],[-3,80]],colors.warm,2,true);
  label('vínculo registrado',[-122,-66]);
  label('trabalho informal',[-122,79]);
  label(review ? 'avaliar cobertura' : 'jornada igual',[124,-83]);
  label(review ? 'verificar outras vias' : 'as mesmas horas',[119,92]);
  return review ? [193,-34] : [-88,-34];
};

const scenes: Record<CurrentAffairsSceneId, Scene> = {
  'atu-desastres-socioclimaticos': basin,
  'atu-enso': pacific,
  'atu-desastres-antropicos': ground,
  'atu-foz-amazonas': offshore,
  'atu-petroleo-opep': supply,
  'atu-cop30-belem': conference,
  'atu-povos-tradicionais': territory,
  'atu-trabalho-america-latina': labour,
};

export function paintCurrentAffairs(frame: ImmersiveFrame, id: CurrentAffairsSceneId, model: number, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null) {
  if (!shell) return;
  const { width, ctx, pal } = frame;
  paintBackdrop(frame, []);
  const narrow = matchMedia('(max-width: 640px)').matches;
  const box = shell.getBoundingClientRect();
  const edge = (selector: string, property: 'bottom' | 'right') => {
    const node = shell.querySelector(selector)?.getBoundingClientRect();
    return node ? node[property] - (property === 'right' ? box.left : box.top) : 0;
  };
  const left = narrow ? 14 : Math.max(width * .29, edge('.cr-temp','right') + 22);
  const right = width - (narrow ? 14 : 26);
  const top = Math.ceil((narrow ? Math.max(edge('.cr-intro','bottom'), edge('.cr-temp','bottom'), edge('.cr-tools','bottom')) : edge('.cr-intro','bottom')) + 17);
  const height = narrow ? 153 : 224;
  const centerX = (left + right) / 2;
  const scale = Math.min((right - left) / 510, height / 258) * (.89 + (frame.zoom - 1) * .39);
  const d = drawing(frame, centerX, top + height / 2, scale);
  const anchor = d.project(scenes[id](d, model, frame.elapsed));
  const position = positionImmersiveLabel(shell, hotspot, { x: centerX - 70, y: top + height + 32 }, [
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
  ctx.arc(anchor.x, anchor.y, 3, 0, 2 * Math.PI);
  ctx.fill();
}
