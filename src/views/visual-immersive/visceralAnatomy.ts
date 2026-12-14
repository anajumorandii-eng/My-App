import { anatomyChapter } from './anatomyChapters';
import { atlasFlow, pointOnAtlasCurve, type AtlasCurve, type AtlasPoint } from './atlasArtwork';
import type { AnatomyFrame } from './AnatomyImmersion';

const esophagus: AtlasCurve = [[.555, .02], [.524, .14], [.677, .124], [.66, .26]];
const stomach: AtlasCurve = [[.74, .196], [.82, .33], [.545, .375], [.393, .332]];
const bile: AtlasCurve = [[.302, .285], [.39, .25], [.33, .34], [.374, .414]];
const pancreas: AtlasCurve = [[.7, .405], [.62, .406], [.46, .401], [.392, .429]];
const urinary: AtlasCurve = [[.664, .533], [.847, .537], [.785, .797], [.827, .985]];

function markRegion({ ctx, dark }: AnatomyFrame, center: AtlasPoint, radius: number) {
  ctx.save();
  ctx.strokeStyle = dark ? '#e3ef9c' : '#194938';
  ctx.lineWidth = .008;
  ctx.setLineDash([.018, .01]);
  ctx.beginPath();
  ctx.arc(...center, radius, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function foodBolus({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const t = still ? .56 : .1 + progress * .85;
  const [x, y] = pointOnAtlasCurve(esophagus, t);
  const [aboveX, aboveY] = pointOnAtlasCurve(esophagus, Math.max(0, t - .11));
  ctx.fillStyle = dark ? '#ffdb8d' : '#ffd395';
  ctx.strokeStyle = '#6e362a';
  ctx.lineWidth = .004;
  ctx.beginPath();
  ctx.ellipse(x, y, .012, .021, -.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = dark ? '#ffc3a9' : '#703824';
  ctx.lineWidth = .008;
  ctx.beginPath();
  ctx.moveTo(aboveX - .022, aboveY - .006);
  ctx.quadraticCurveTo(aboveX, aboveY + .024, aboveX + .022, aboveY - .006);
  ctx.stroke();
  if (still) atlasFlow(ctx, esophagus, 0, '#ffe3ac', 2, true);
}

function paintGut(frame: AnatomyFrame, action: 'mix' | 'secretions') {
  const { ctx, image, progress, still } = frame;
  ctx.drawImage(image, 0, 0, 1, 1);
  if (action === 'mix') {
    atlasFlow(ctx, stomach, progress, '#ffe0aa', 9, still);
    atlasFlow(ctx, [[.46, .332], [.48, .25], [.68, .236], [.755, .268]], progress + .24, '#fbac8c', 4, still);
  } else {
    atlasFlow(ctx, bile, progress, '#e0f08a', 6, still);
    atlasFlow(ctx, pancreas, progress, '#ffe09c', 6, still);
    markRegion(frame, [.52, .65], .10);
  }
}

function paintVillus({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.save();
  ctx.globalAlpha *= .14;
  ctx.drawImage(image, 0, 0, 1, 1);
  ctx.restore();

  const outline = new Path2D('M .24 .87 C .32 .81 .30 .59 .32 .39 C .34 .18 .39 .10 .50 .10 C .61 .10 .66 .20 .67 .39 C .68 .61 .67 .80 .76 .87 Z');
  const pigment = ctx.createLinearGradient(.29, 0, .70, 0);
  pigment.addColorStop(0, '#ad554a');
  pigment.addColorStop(.18, '#e9a894');
  pigment.addColorStop(.5, '#f6d5b5');
  pigment.addColorStop(.9, '#d98d78');
  pigment.addColorStop(1, '#8e493d');
  ctx.fillStyle = pigment;
  ctx.fill(outline);
  ctx.strokeStyle = '#925349';
  ctx.lineWidth = .007;
  ctx.stroke(outline);

  ctx.save();
  ctx.clip(outline);
  for (let line = 0; line < 58; line++) {
    const y = .11 + line * .013;
    ctx.strokeStyle = line % 3 === 0 ? '#844e4234' : '#fff0dc50';
    ctx.lineWidth = .0017;
    ctx.beginPath();
    ctx.moveTo(.28, y);
    ctx.bezierCurveTo(.39, y - .06, .61, y - .07, .72, y - .024);
    ctx.stroke();
  }
  const vessel = (d: string, color: string, width: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke(new Path2D(d));
  };
  vessel('M .39 .905 C .425 .73 .397 .57 .405 .42 C .412 .29 .437 .216 .493 .2 C .535 .185 .565 .253 .576 .326', '#b65055', .029);
  vessel('M .576 .326 C .585 .447 .592 .647 .605 .741 L .637 .905', '#496d91', .031);
  vessel('M .505 .912 C .509 .748 .507 .584 .503 .493 Q .504 .401 .509 .325', '#798c5c', .043);
  vessel('M .505 .898 C .509 .748 .507 .584 .503 .493 Q .504 .402 .509 .331', '#c1cc90', .022);
  ctx.restore();

  atlasFlow(ctx, [[.18, .35], [.287, .36], [.367, .383], [.405, .431]], progress, dark ? '#a8e8ff' : '#1e6177', 5, still);
  atlasFlow(ctx, [[.81, .46], [.699, .443], [.592, .457], [.505, .489]], progress + .18, dark ? '#e3ef9c' : '#3f642d', 5, still);
}

function urine(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  ctx.drawImage(image, 0, 0, 1, 1);
  atlasFlow(ctx, urinary, progress, dark ? '#ffdc84' : '#96642c', 9, still);
  markRegion(frame, [.345, .13], .045);
}

function nephron({ ctx, image, progress, still, dark }: AnatomyFrame, action: 'filter' | 'adjust') {
  ctx.drawImage(image, 0, 0, 1, 1);
  if (action === 'filter') {
    atlasFlow(ctx, [[.209, .228], [.25, .219], [.29, .225], [.336, .242]], progress, dark ? '#ffe091' : '#97612b', 6, still);
  } else {
    atlasFlow(ctx, [[.518, .633], [.51, .638], [.489, .639], [.471, .642]], progress, dark ? '#9ee5ff' : '#155674', 5, still);
    atlasFlow(ctx, [[.672, .474], [.664, .463], [.649, .461], [.625, .457]], progress + .25, dark ? '#ffc8b6' : '#943727', 5, still);
  }
}

export const digestiveAnatomy = anatomyChapter('digestorio', 'Fisiologia da Digestão', 'Sistema digestório', 'sistema digestório', [
  {
    art: 'digestion', rail: 'Deglutição', title: ['O caminho', 'do alimento.'],
    text: 'Depois da deglutição, uma onda de contração avança atrás do bolo alimentar. O esôfago o empurra até o estômago.',
    number: '↓', unit: 'Bolo alimentar', label: 'Esôfago', anchor: [.568, .14],
    detail: 'Esse movimento é o peristaltismo. A contração que avança empurra o bolo mesmo quando a pessoa está deitada.',
    diagram: 'Trato digestório inteiro. Uma onda de contração segue o bolo alimentar pelo esôfago.',
    paint: foodBolus,
  },
  {
    art: 'digestion', rail: 'Estômago', title: ['Misturar', 'e digerir.'],
    text: 'As contrações misturam o alimento com o conteúdo ácido do estômago. A pepsina começa a digerir proteínas.',
    number: 'H⁺', unit: 'Meio ácido', label: 'Estômago', anchor: [.696, .29],
    detail: 'O estômago libera o quimo aos poucos pelo piloro. A digestão continua no duodeno.',
    diagram: 'Partículas percorrem o estômago enquanto seu conteúdo é misturado.',
    paint: frame => paintGut(frame, 'mix'),
    predict: { question: 'Em que órgão desembocam a bile e o suco pancreático?', options: ['Estômago', 'Duodeno'], right: 1, why: 'As secreções chegam ao início do intestino delgado.' },
  },
  {
    art: 'digestion', rail: 'Secreções', action: 'Ampliar a vilosidade', title: ['O duodeno', 'recebe ajuda.'],
    text: 'A bile emulsifica gorduras. O suco pancreático traz enzimas e bicarbonato, que contribui para neutralizar a acidez do quimo. O círculo marca uma região do intestino delgado para ampliar.',
    number: 'pH', unit: 'O quimo perde acidez', label: 'Duodeno', anchor: [.395, .431],
    detail: 'O fígado produz bile e a vesícula a armazena. O pâncreas produz enzimas que atuam sobre carboidratos, proteínas e lipídios.',
    diagram: 'Marcadores de bile e de suco pancreático seguem por trajetos distintos para o duodeno. Um círculo marca uma região do intestino delgado.',
    paint: frame => paintGut(frame, 'secretions'),
  },
  {
    art: 'digestion', rail: 'Absorção', object: 'vilosidade', title: ['Da vilosidade', 'à circulação.'],
    text: 'A parede do intestino delgado forma vilosidades. As setas azuis mostram açúcares e aminoácidos entrando nos capilares sanguíneos. As verdes mostram o caminho de grande parte dos lipídios para a linfa.',
    number: '↑', unit: 'Área de absorção', label: 'Vilosidade intestinal', anchor: [.51, .44],
    detail: 'A superfície ampliada favorece a absorção. O vaso linfático central recebe quilomícrons produzidos pelas células intestinais.',
    diagram: 'Vilosidade intestinal ampliada com dois trajetos para nutrientes, pelo sangue e pela linfa.',
    paint: paintVillus,
  },
], true);

export const urinaryAnatomy = anatomyChapter('urinario', 'Fisiologia da Excreção', 'Sistema urinário', 'rim', [
  {
    art: 'kidney', rail: 'Rim', action: 'Ampliar o néfron', title: ['Por dentro', 'de um rim.'],
    text: 'A urina formada nos néfrons converge para os cálices renais. Da pelve, ela entra no ureter e segue até a bexiga. O círculo marca o córtex, onde começa a filtração.',
    number: '↓', unit: 'Urina para o ureter', label: 'Pelve renal', anchor: [.65, .55],
    detail: 'O córtex abriga os glomérulos. Na medula, os ductos coletores conduzem a urina para os cálices.',
    diagram: 'Rim inteiro em corte frontal. A urina passa da pelve renal para o ureter. Um círculo marca uma região do córtex renal.',
    paint: urine,
  },
  {
    art: 'nephron', rail: 'Filtração', object: 'néfron', title: ['Do sangue', 'ao néfron.'],
    text: 'A pressão nos capilares glomerulares leva água e moléculas pequenas à cápsula de Bowman. O filtrado começa seu percurso pelo túbulo.',
    number: '01', unit: 'Filtração glomerular', label: 'Glomérulo', anchor: [.22, .285],
    detail: 'Células do sangue e a maior parte das proteínas plasmáticas permanecem nos vasos. A presença de uma substância no filtrado ainda não determina se ela sairá na urina.',
    diagram: 'Néfron com glomérulo e cápsula de Bowman. A filtração é indicada dos vasos para o início do túbulo.',
    paint: frame => nephron(frame, 'filter'),
    predict: { question: 'Como uma parte da água filtrada volta ao sangue?', options: ['Por reabsorção', 'Por secreção'], right: 0, why: 'A reabsorção transfere substâncias do túbulo para o sangue.' },
  },
  {
    art: 'nephron', rail: 'Ajuste', object: 'néfron', title: ['O túbulo', 'ajusta o filtrado.'],
    text: 'A seta azul mostra a reabsorção, do túbulo para o sangue. A seta alaranjada mostra a secreção de substâncias como H⁺, do sangue para o túbulo.',
    number: '02', unit: 'Reabsorção e secreção', label: 'Túbulo renal', anchor: [.62, .58],
    detail: 'Na desidratação, o ADH aumenta a permeabilidade do ducto coletor à água. Isso permite reabsorver mais água e reduzir o volume de urina.',
    diagram: 'Néfron e vasos com fluxos em sentidos opostos durante a reabsorção e a secreção.',
    paint: frame => nephron(frame, 'adjust'),
  },
], true);
