import { connectProjectedLabel, focusedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, plateCamera, type ImmersiveFrame } from './immersiveStage';
import type { ArithmeticKey } from './arithmeticChapters';

type Point = [number, number, number?];
const TAU = 2 * Math.PI;

function paper(frame: ImmersiveFrame, center: Point, scale: number) {
  const { ctx, pal, tema } = frame;
  const camera = plateCamera(frame, 248 * scale);
  const yaw = camera.yaw;
  const colors = tema === 'noite'
    ? { blue: '#9BDDDC', gold: '#EACB84', coral: '#F0AA9B', green: '#A9D59C' }
    : { blue: '#236675', gold: '#845D17', coral: '#A13B57', green: '#3E6848' };
  const project = ([x, y, z = 0]: Point) => camera.depth(center[0], center[1], {
    x: center[0] + (x * (1 - .12 * Math.abs(yaw)) + z * yaw * .43) * scale,
    y: center[1] + (y + x * yaw * .09 + z * (.36 + .14 * Math.cos(camera.tilt))) * scale,
  }, x * scale);
  function trace(points: Point[]) {
    ctx.beginPath();
    points.forEach((point, index) => {
      const p = project(point);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
  }
  function line(points: Point[], ink: string, width = 2, dashed = false) {
    trace(points);
    ctx.strokeStyle = ink;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(dashed ? [4, 4] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function tile(x: number, y: number, width: number, height: number, fill: string, outline?: string, depth = 0) {
    const points: Point[] = [[x,y,depth],[x+width,y,depth],[x+width,y+height,depth],[x,y+height,depth],[x,y,depth]];
    trace(points);
    ctx.fillStyle = fill;
    ctx.fill();
    if (outline) line(points,outline,1.3);
  }
  function dot(point: Point, radius: number, fill: string) {
    const p = project(point);
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function arrow(start: Point, end: Point, ink: string, dashed = false) {
    line([start,end],ink,2,dashed);
    const a = project(start), b = project(end);
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(b.x - 7 * Math.cos(angle - .47), b.y - 7 * Math.sin(angle - .47));
    ctx.lineTo(b.x,b.y);
    ctx.lineTo(b.x - 7 * Math.cos(angle + .47), b.y - 7 * Math.sin(angle + .47));
    ctx.stroke();
  }
  function label(value: string, point: Point, ink: string = pal.texto, size = 12) {
    const p = project(point);
    ctx.font = '600 ' + size + 'px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = pal.fundo;
    ctx.strokeText(value,p.x,p.y);
    ctx.fillStyle = ink;
    ctx.fillText(value,p.x,p.y);
  }
  return { colors, pal, project, line, tile, dot, arrow, label };
}

type Paper = ReturnType<typeof paper>;
type Scene = (d: Paper, model: number, time: number) => Point;

const decimal: Scene = (d, model, time) => {
  const { colors, pal, dot, tile, line, arrow, label } = d;
  const columns = [-144, 0, 144];
  const highlighted = model === 1 || model === 3 ? 1 : 2;
  for (const [index,x] of columns.entries()) {
    tile(x-63,-64,126,132, index === highlighted ? colors.gold+'22' : colors.blue+'13', index === highlighted ? colors.gold : pal.guia,5);
    label(['Centenas','Dezenas','Unidades'][index],[x,-92]);
  }
  if (model < 2) {
    for (let item=0;item<10;item++) {
      if (model === 0) tile(101 + 19*(item%5),-33 + 26*Math.floor(item/5),13,13,colors.blue+'79',colors.blue);
      else tile(-13 + 13*Math.floor(item/5),-43 + 17*(item%5),12,16,colors.gold+'77',colors.gold);
    }
    arrow([97,52],[36,52],colors.coral,true);
    dot([97 - 61*((time*.5)%1),52],3,colors.coral);
    label(model === 0 ? '10 peças' : '1 dezena',[columns[highlighted],96]);
  } else {
    const values = model === 2 ? ['2','0','4'] : ['2','4','0'];
    columns.forEach((x,index)=>{
      label(values[index],[x,-10],index===highlighted?colors.gold:pal.texto,24);
      line([[x-36,21],[x+36,21]],pal.guia,1);
      label(['200',model===2?'0':'40',model===2?'4':'0'][index],[x,48]);
    });
    dot([columns[highlighted]+36,24*Math.sin(time*.9)],2.8,colors.coral);
  }
  return [columns[highlighted], model < 2 ? 9 : -10];
};

const integers: Scene = (d, model, time) => {
  const { colors, pal, tile, dot, label } = d;
  for (const [index,x] of [-170,-66,38,142].entries()) {
    tile(x-40,-45,80,87,colors.blue+'19',pal.guia,3);
    for (let i=0;i<6;i++) dot([x-20+20*(i%3),-24+26*Math.floor(i/3)],4.1,colors.blue);
    label(String(index+1),[x,58],pal.texto);
  }
  if (model) {
    dot([202,-8],5,colors.coral);
    label('resto 1',[196,20],colors.coral);
  }
  dot([-170 + 312*((time*.28)%1),28],3,colors.gold);
  label('quatro grupos de seis',[-45,98]);
  return model ? [202,-8] : [142,14];
};

const mixture: Scene = (d, model, time) => {
  const { colors, line, tile, label, dot } = d;
  const count = model ? 6 : 3;
  const start = count === 6 ? -199 : -99;
  for(let i=0;i<count;i++) {
    const x=start+i*67;
    const pigment = i===0 || (model===1 && i===3);
    const ink = pigment ? colors.coral : colors.blue;
    tile(x,-39,59,98,ink+'12',ink,5);
    tile(x+4,-2,51,58,ink+'5E',ink);
    label(pigment?'P':'B',[x+30,24],ink);
  }
  if (model === 1) line([[0,-57],[0,78]],colors.gold,1.4,true);
  dot([start+29+67*(count-1)*((time*.35)%1),-56],3,colors.gold);
  label('P · pigmento',[-105,97]);
  label('B · base',[106,97]);
  return [model===1 ? 30 : model===2 ? 162 : -70,18];
};

const percentages: Scene = (d, model, time) => {
  const { colors, pal, tile, line, dot, label } = d;
  const x = -166, unit = 2.46;
  const result = model === 1 ? 96 : 100;
  tile(x,-65,100*unit,25,colors.blue+'77',colors.blue);
  label('100',[x-45,-52]);
  tile(x,-15,100*unit,25,colors.blue+'77',colors.blue);
  tile(x+100*unit,-15,20*unit,25,colors.green+'79',colors.green);
  label('120',[x-45,-2]);
  if (model) {
    tile(x,36,result*unit,25,colors.blue+'79',colors.blue);
    tile(x+result*unit,36,(120-result)*unit,25,colors.coral+'2F',colors.coral);
    label(String(result),[x-45,48]);
    label('−'+String(120-result),[x+(result+120)/2*unit,88],colors.coral);
    line([[x+result*unit,63],[x+result*unit,75],[x+120*unit,75],[x+120*unit,63]],colors.coral,1.4);
  }
  line([[x,-78],[x,70]],pal.guia,1);
  dot([x+100*unit+20*unit*((time*.48)%1),-27],3.3,colors.gold);
  return [x+(model ? (result+120)/2 : 110)*unit,model ? 49 : -2];
};

const square: Scene = (d, model, time) => {
  const { colors, tile, line, label, dot } = d;
  const side = model ? 6 : 3;
  const cell = 28, origin = -side*cell/2, top = -81;
  for(let row=0;row<side;row++) for(let col=0;col<side;col++) {
    const ink = (row<3) === (col<3) ? colors.blue : colors.green;
    tile(origin+col*cell,top+row*cell,cell,cell,ink+'45',ink,3);
  }
  if (model) {
    line([[0,top],[0,top+side*cell]],colors.gold,2.5);
    line([[origin,top+3*cell],[origin+side*cell,top+3*cell]],colors.gold,2.5);
  }
  const current = (time*4) % (side*side);
  dot([origin+(current%side)*cell,top+(Math.floor(current/side)+.5)*cell],3.2,colors.gold);
  label('lado '+side,[origin-55,top+side*cell/2]);
  label('área '+side**2,[origin+side*cell+56,top+side*cell/2]);
  return [origin+side*cell,top+side*cell/2];
};

const indexCards: Scene = (d, model, time) => {
  const { colors, pal, tile, label, dot } = d;
  const points = [-175,-87,0,87,175];
  for(const [index,x] of points.entries()) {
    const ink = index===4 ? colors.coral : colors.blue;
    tile(x-35,-28,70,73,ink+'43',ink,4);
    label('n = '+(index+1),[x,-61]);
    label(index===4 ? ['?','10','12'][model] : String((index+1)*2),[x,11],pal.texto,17);
  }
  dot([points[0]+350*((time*.38)%1),64],3.3,colors.gold);
  label(model===2?'2n até a quarta':'2, 4, 6, 8…',[0,98]);
  return [175,11];
};

const recurrence: Scene = (d, model, time) => {
  const { colors, pal, tile, arrow, label, dot } = d;
  if (model === 2) {
    const values = ['n = 5','2n + 1','11'];
    const points = [-160,0,160];
    points.forEach((x,i)=>{
      tile(x-49,-33,98,69,colors.blue+'31',colors.blue,5);
      label(values[i],[x,1],pal.texto,15);
      if (i<2) arrow([x+49,1],[x+110,1],colors.coral);
    });
    dot([-109 + 59*((time*.52)%1),1],3.1,colors.gold);
    label('índice',[-160,77]);label('termo',[160,77]);
    return [160,1];
  }
  for(let i=0;i<5;i++) {
    const x=-192+96*i;
    tile(x-27,-23,54,61,colors.green+'39',colors.green,4);
    label(i===0||model?String(3+2*i):'…',[x,8],pal.texto,16);
    label(String(i+1),[x,63]);
    if(i<4) {arrow([x+30,7],[x+66,7],colors.coral);label('+2',[x+48,-36],colors.coral);}
  }
  dot([-192+384*((time*.35)%1),-53],3.2,colors.gold);
  return model ? [192,8] : [-192,8];
};

const arithmeticProgression: Scene = (d, model, time) => {
  const { colors, pal, tile, line, dot, label } = d;
  const difference = model === 2 ? 1 : 2, count = model ? 5 : 4;
  for (let i=0;i<count;i++) {
    const x=-163+82*i, value=3+difference*i;
    const top=59-11*value;
    tile(x-24,top,48,59-top,colors.blue+'72',colors.blue,5);
    label(String(i+1),[x,82]);
    label(String(value),[x,top-19]);
    if(i>0) line([[x-63,top+11*difference],[x-34,top+11*difference],[x-34,top]],colors.gold,1.3,true);
  }
  dot([-163+82*(count-1)*((time*.33)%1),67],3,colors.coral);
  label('posição do termo',[0,106]);
  return [-163+82*(count-1),59-11*(3+difference*(count-1))];
};

const geometricProgression: Scene = (d, model, time) => {
  const { colors, pal, line, dot, label } = d;
  const factor = model === 2 ? 3 : 2, levels = model ? 4 : 3;
  for(let level=0;level<levels;level++){
    const count=factor**level, previous=factor**(level-1), y=-90+58*level;
    const xAt=(i:number,countAtLevel:number)=>-199+(i+.5)*368/countAtLevel;
    for(let i=0;i<count;i++){
      const x=xAt(i,count);
      if(level) line([[xAt(Math.floor(i/factor),previous),y-58],[x,y]],pal.guia,1.1);
      dot([x,y], count>12?2.6:4, colors.blue);
    }
    label(String(count),[193,y],colors.gold);
  }
  dot([-212,-90+58*(levels-1)*((time*.4)%1)],3.2,colors.coral);
  label('gerações',[190,-119]);
  return [41,-90+58*(levels-1)];
};

const matrices: Scene = (d, model, time) => {
  const { colors, pal, line, tile, label, dot } = d;
  const a = model === 2 ? 1 : 5;
  const tables = [[1,2,0,a],[3,1,4,2],[4,3,4,a+2]];
  for(const [i,values] of tables.entries()){
    const x=-151+i*151;
    label(['A','B','A + B'][i],[x,-74]);
    line([[x-34,-40],[x-45,-40],[x-45,60],[x-34,60]],colors.blue,1.6);
    line([[x+34,-40],[x+45,-40],[x+45,60],[x+34,60]],colors.blue,1.6);
    tile(x+1,12,37,40,colors.coral+'36',colors.coral,3);
    values.forEach((value,index)=>{
      label(!model&&i===2?'?':String(value),[x+(index%2?20:-20),index<2?-14:32],pal.texto,15);
    });
  }
  label('+',[-73,10]);label('=',[73,10]);
  dot([-131 + 302*((time*.38)%1),71],3.2,colors.gold);
  label('linha 2, coluna 2',[0,105]);
  return model ? [171,32] : [-131,32];
};

const systems: Scene = (d, model, time) => {
  const { colors, pal, line, arrow, dot, label } = d;
  const p=(x:number,y:number): Point => [-142+22*x,89-13*y];
  arrow(p(0,0),p(13.5,0),pal.texto);arrow(p(0,0),p(0,15),pal.texto);
  line([p(0,10),p(10,0)],colors.blue,2.8);
  if (model===2) line([p(0,14),p(12,2)],colors.coral,2.8,true);
  else line([p(2,0),p(12,10)],colors.coral,2.8,true);
  label('x',[176,91]);label('y',[-160,-103]);
  label('x + y = 10',[8,70],colors.blue);
  label(model===2?'x + y = 14':'x − y = 2',[116,-67],colors.coral);
  if(model===1){dot(p(6,4),5,colors.gold);label('(6, 4)',[p(6,4)[0]+30,p(6,4)[1]-20],colors.gold);}
  dot(p(2+6*((time*.46)%1),8-6*((time*.46)%1)),3.5,colors.blue);
  return model===1 ? p(6,4) : p(5,model===2?9:5);
};

const painters: Record<ArithmeticKey,Scene> = {
  decimal, inteiros: integers, razao: mixture, porcentagem: percentages, potencias: square,
  primeirosTermos: indexCards, recorrencia: recurrence, pa: arithmeticProgression, pg: geometricProgression,
  matrizes: matrices, sistemas: systems,
};

export function paintArithmetic(frame: ImmersiveFrame, key: ArithmeticKey, model: number, shell: HTMLDivElement | null, hotspot: HTMLButtonElement | null) {
  if (!shell) return;
  paintBackdrop(frame, PLATE_PARTICLES);
  const { diagram, scale } = focusedDiagram(shell, frame.width, frame.zoom, 156, 224, 496, 263);
  const board = paper(frame,[diagram.x+diagram.width/2,diagram.y+diagram.height/2],scale);
  const anchor = board.project(painters[key](board,model,frame.elapsed));
  connectProjectedLabel(frame.ctx, frame.pal, shell, hotspot, diagram, anchor, 32, frame);
}
