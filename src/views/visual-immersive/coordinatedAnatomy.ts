import { anatomyChapter } from './anatomyChapters';
import { atlasFlow, paintAtlasRows, pointOnAtlasCurve, type AtlasCurve, type AtlasPoint } from './atlasArtwork';
import type { AnatomyFrame } from './AnatomyImmersion';

const amber = '#ffe2a4';
const blue = '#a9e4ff';
const salmon = '#ffad99';

function highlight(ctx: CanvasRenderingContext2D, [x, y]: AtlasPoint, color: string, radius: number, intensity: number) {
  ctx.save();
  ctx.globalAlpha *= intensity;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, color);
  glow.addColorStop(1, color + '00');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintArm({ ctx, image, progress, still }: AnatomyFrame, extending = false) {
  const phase = .5 - .5 * Math.cos(progress * 2 * Math.PI);
  const bend = extending ? 1 - phase : phase;
  paintAtlasRows(ctx, image, y => {
    const forearm = Math.max(0, (y - .55) / .45) ** 1.4;
    return { x: .14 * bend * forearm, y: y - .16 * bend * forearm, width: 1 - .14 * bend * forearm };
  });
  const fibers: AtlasCurve = extending
    ? [[.103, .11], [.135, .29], [.18, .52], [.30, .626]]
    : [[.438, .135], [.489, .29], [.482, .47], [.497, .636]];
  atlasFlow(ctx, fibers, progress, amber, 5, still);
  highlight(ctx, [.36, .59], amber, .10, .45);
}

const axon: AtlasCurve = [[.19, .502], [.399, .503], [.654, .504], [.873, .502]];
const nodes = [.363, .464, .565, .659, .752];
const endings: readonly AtlasCurve[] = [
  [[.866, .505], [.910, .49], [.93, .33], [.974, .305]],
  [[.866, .505], [.926, .503], [.943, .494], [.984, .49]],
  [[.866, .505], [.919, .56], [.947, .62], [.969, .68]],
];

function paintNeuron({ ctx, image, progress, still, dark }: AnatomyFrame, synapse = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const color = dark ? blue : '#175c82';
  if (synapse) {
    for (const path of endings) atlasFlow(ctx, path, progress, color, 4, still);
    for (const path of endings) highlight(ctx, path[3], amber, .046, .49 + .29 * Math.sin(progress * 3.14));
  } else {
    const active = Math.min(nodes.length - 1, Math.floor(progress * nodes.length));
    ctx.save();
    ctx.fillStyle = color;
    const opacity = ctx.globalAlpha;
    nodes.forEach((x, index) => {
      ctx.globalAlpha = opacity * (still || index === active ? 1 : .25);
      ctx.beginPath();
      ctx.ellipse(x, .51, .007, .021, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
    atlasFlow(ctx, axon, progress, color, still ? 1 : 2, still);
  }
}

const afferent: readonly AtlasCurve[] = [
  [[.969, .385], [.905, .42], [.88, .59], [.82, .605]],
  [[.82, .605], [.72, .60], [.61, .29], [.486, .316]],
];
const efferent: readonly AtlasCurve[] = [
  [[.356, .647], [.46, .60], [.52, .88], [.69, .58]],
  [[.69, .58], [.84, .60], [.865, .62], [.961, .875]],
];
function paintReflex({ ctx, image, progress, still, dark }: AnatomyFrame, outgoing = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const color = outgoing ? (dark ? salmon : '#8d2d20') : dark ? blue : '#165978';
  const route = outgoing ? efferent : afferent;
  route.forEach((segment, index) => atlasFlow(ctx, segment, progress - index * .5 + 1, color, 3, still));
  if (outgoing) highlight(ctx, [.34, .56], amber, .13, .57);
}

const hypothalamus: AtlasPoint = [.41, .612];
const pituitary: AtlasPoint = [.38, .747];
const stalkDown: AtlasCurve = [hypothalamus, [.395, .66], [.386, .705], [.38, .745]];
const pituitaryCirculation: AtlasCurve = [[.38, .762], [.392, .835], [.42, .895], [.455, .945]];
const feedbackToHypothalamus: AtlasCurve = [[.364, .736], [.322, .695], [.332, .64], [.388, .612]];

function markFocusRing(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  [x, y]: AtlasPoint,
  color: string,
  radius: number,
  spread = 1,
) {
  const ratio = image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = .005;
  ctx.beginPath();
  ctx.ellipse(x, y, (radius * spread) / ratio, radius, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function paintPituitary({ ctx, image, progress, still, dark }: AnatomyFrame, feedback = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const commandColor = dark ? amber : '#9b5312';
  const bloodColor = dark ? blue : '#165a7b';
  if (feedback) {
    ctx.save();
    ctx.globalAlpha *= .28;
    atlasFlow(ctx, stalkDown, progress, commandColor, 1, still);
    ctx.restore();
    atlasFlow(ctx, pituitaryCirculation, progress, bloodColor, 4, still, true);
    atlasFlow(ctx, feedbackToHypothalamus, progress + .22, bloodColor, 3, still);
    markFocusRing(ctx, image, pituitary, bloodColor, .042);
    markFocusRing(ctx, image, hypothalamus, bloodColor, .048, 1.35);
    if (dark) highlight(ctx, hypothalamus, blue, .072, .45);
  } else {
    atlasFlow(ctx, stalkDown, progress, commandColor, 3, still);
    atlasFlow(ctx, pituitaryCirculation, progress, bloodColor, 4, still);
    markFocusRing(ctx, image, hypothalamus, commandColor, .044, 1.35);
    markFocusRing(ctx, image, pituitary, commandColor, .042);
    if (dark) highlight(ctx, pituitary, amber, .064, .52);
  }
}

const islets: readonly AtlasPoint[] = [[.52, .41], [.58, .39], [.66, .36], [.73, .33], [.81, .29]];
const insulinPaths: readonly AtlasCurve[] = [
  [[.60, .42], [.62, .56], [.66, .68], [.72, .76]],
  [[.74, .37], [.77, .50], [.82, .62], [.89, .70]],
];
const glucagonPaths: readonly AtlasCurve[] = [
  [[.73, .33], [.65, .21], [.54, .16], [.41, .14]],
  [[.56, .35], [.52, .25], [.47, .19], [.41, .14]],
];

function paintPancreas({ ctx, image, progress, still, dark }: AnatomyFrame, fasting = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const color = fasting ? (dark ? '#ffcd8a' : '#8f4c12') : (dark ? blue : '#135d7d');
  const ratio = image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : 2;
  const active = Math.min(islets.length - 1, Math.floor(progress * islets.length));
  ctx.save();
  ctx.fillStyle = color;
  const opacity = ctx.globalAlpha;
  islets.forEach(([x, y], index) => {
    ctx.globalAlpha = opacity * (still || index === active ? .95 : .42);
    ctx.beginPath();
    ctx.ellipse(x, y, .016 / ratio, .016, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
  const paths = fasting ? glucagonPaths : insulinPaths;
  paths.forEach((path, index) => atlasFlow(ctx, path, progress + index * .2, color, 4, still));
}

const spermUp: AtlasCurve = [[.50, .92], [.50, .74], [.50, .56], [.53, .40]];
const spermTube: AtlasCurve = [[.53, .40], [.59, .26], [.71, .21], [.84, .20]];
const fertilizationSite: AtlasPoint = [.84, .20];
const embryo: AtlasCurve = [[.84, .20], [.72, .20], [.62, .27], [.565, .39]];

function paintUterus({ ctx, image, progress, still, dark }: AnatomyFrame, afterFertilization = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pathColor = dark ? amber : '#8b4a16';
  const focusColor = dark ? blue : '#165a7b';
  if (!afterFertilization) {
    atlasFlow(ctx, spermUp, progress, pathColor, 4, still);
    atlasFlow(ctx, spermTube, progress + .45, pathColor, 4, still);
    markFocusRing(ctx, image, fertilizationSite, focusColor, .042);
    if (dark) highlight(ctx, fertilizationSite, amber, .062, .52);
    return;
  }
  ctx.save();
  ctx.strokeStyle = pathColor;
  ctx.globalAlpha *= .55;
  ctx.lineWidth = .0045;
  ctx.setLineDash([.014, .01]);
  ctx.beginPath();
  ctx.moveTo(...embryo[0]);
  ctx.bezierCurveTo(...embryo[1], ...embryo[2], ...embryo[3]);
  ctx.stroke();
  ctx.restore();
  atlasFlow(ctx, embryo, progress, pathColor, 3, still);
  const [x, y] = pointOnAtlasCurve(embryo, still ? .88 : .12 + .84 * progress);
  ctx.save();
  ctx.fillStyle = dark ? '#ffedb9' : '#fff6d8';
  ctx.strokeStyle = dark ? '#915c45' : '#7b391a';
  ctx.lineWidth = .005;
  ctx.beginPath();
  ctx.arc(x, y, .021, 0, 2 * Math.PI);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  markFocusRing(ctx, image, [.565, .39], focusColor, .036);
}

const lymphAfferent: readonly AtlasCurve[] = [
  [[.095, .20], [.22, .32], [.44, .47], [.68, .73]],
  [[.36, .08], [.42, .28], [.52, .50], [.68, .73]],
  [[.66, .08], [.61, .28], [.58, .50], [.68, .73]],
];
const lymphEfferent: AtlasCurve = [[.68, .73], [.73, .81], [.79, .88], [.85, .94]];
const lymphFollicles: readonly AtlasPoint[] = [[.44, .22], [.62, .21], [.29, .30]];

function paintLymph({ ctx, image, progress, still, dark }: AnatomyFrame, memory?: 'first' | 'again') {
  ctx.drawImage(image, 0, 0, 1, 1);
  if (!memory) {
    const flowColor = dark ? '#9ee2f5' : '#165a7b';
    lymphAfferent.forEach((curve, index) => atlasFlow(ctx, curve, progress + index * .22, flowColor, 3, still));
    atlasFlow(ctx, lymphEfferent, progress + .4, dark ? amber : '#8b4a16', 3, still);
    return;
  }
  const activeFollicles = memory === 'again' ? lymphFollicles : [lymphFollicles[0]];
  const ringColor = memory === 'again' ? (dark ? amber : '#8b4a16') : (dark ? blue : '#165a7b');
  activeFollicles.forEach(point => markFocusRing(ctx, image, point, ringColor, .055));
  const total = memory === 'again' ? 12 : 4;
  const density = total * Math.min(1, (still ? 1 : progress) * (memory === 'again' ? 4.2 : 1.7));
  ctx.save();
  ctx.strokeStyle = dark ? blue : '#134958';
  ctx.lineWidth = .0075;
  ctx.lineCap = 'round';
  for (let index = 0; index < Math.floor(density); index++) {
    const theta = index * 2.399 + progress * .4;
    const radius = memory === 'again' ? .05 + .021 * index : .045 + .032 * index;
    const x = .50 + radius * Math.cos(theta);
    const y = .46 + radius * .86 * Math.sin(theta);
    ctx.beginPath();
    ctx.moveTo(x, y + .02);
    ctx.lineTo(x, y);
    ctx.lineTo(x - .012, y - .013);
    ctx.moveTo(x, y);
    ctx.lineTo(x + .012, y - .013);
    ctx.stroke();
  }
  ctx.restore();
}

const earCanal: AtlasCurve = [[.18, .515], [.27, .512], [.36, .51], [.44, .505]];
const earOssicles: AtlasCurve = [[.47, .46], [.50, .37], [.58, .40], [.655, .455]];
const earCochlea: AtlasCurve = [[.68, .46], [.76, .37], [.89, .41], [.84, .48]];
const retinaFocus: AtlasPoint = [.745, .49];
const cochleaCenter: AtlasPoint = [.84, .47];

function paintSenses({ ctx, image, progress, still, dark }: AnatomyFrame, hearing = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const ink = dark ? blue : '#165675';
  const warm = dark ? amber : '#9b5312';
  if (hearing) {
    atlasFlow(ctx, earCanal, progress, ink, 4, still);
    atlasFlow(ctx, earOssicles, progress + .32, warm, 3, still);
    atlasFlow(ctx, earCochlea, progress + .62, warm, 3, still);
    markFocusRing(ctx, image, [.45, .51], ink, .045);
    markFocusRing(ctx, image, cochleaCenter, warm, .068);
    if (dark) highlight(ctx, cochleaCenter, amber, .085, .48);
    return;
  }
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.lineWidth = .003;
  for (const y of [.38, .49, .60]) {
    ctx.beginPath();
    ctx.moveTo(.02, y);
    ctx.lineTo(.24, y);
    ctx.lineTo(...retinaFocus);
    ctx.stroke();
    atlasFlow(ctx, [[.02, y], [.09, y], [.17, y], [.24, y]], progress, ink, 2, still);
    atlasFlow(ctx, [
      [.24, y],
      [.41, y + (retinaFocus[1] - y) * .33],
      [.58, y + (retinaFocus[1] - y) * .67],
      retinaFocus,
    ], progress + .45, ink, 3, still);
  }
  markFocusRing(ctx, image, retinaFocus, warm, .036);
  if (dark) highlight(ctx, retinaFocus, amber, .08, .55);
  ctx.restore();
}

export const movementAnatomy = anatomyChapter('locomotor', 'Fisiologia da Sustentação e da Locomoção', 'Sistema locomotor', 'cotovelo', [
  {
    art: 'elbow', rail: 'Flexão', action: 'Comparar com a extensão', title: ['A articulação', 'se dobra.'],
    text: 'Para flexionar o cotovelo, músculos como o bíceps e o braquial se contraem. Seus tendões puxam os ossos do antebraço.',
    number: 'Bíceps', unit: 'Flexor do cotovelo', label: 'Bíceps braquial', anchor: [.40, .26],
    detail: 'A articulação é o fulcro. A contração muscular aplica força ao osso por meio do tendão.',
    diagram: 'Cotovelo em vista anatômica. O antebraço sobe na flexão e a região dos flexores é destacada.',
    paint: frame => paintArm(frame),
  },
  {
    art: 'elbow', rail: 'Extensão', title: ['O cotovelo', 'se estende.'],
    text: 'O tríceps puxa a ulna e estende o cotovelo. O par antagonista permite controlar o movimento nos dois sentidos.',
    number: 'Tríceps', unit: 'Extensor do cotovelo', label: 'Tríceps braquial', anchor: [.15, .26],
    detail: 'O tendão do tríceps transmite a força à ulna. Os ligamentos estabilizam a articulação ligando os ossos entre si.',
    diagram: 'O antebraço se afasta do braço na extensão e a região do tríceps é destacada.',
    paint: frame => paintArm(frame, true),
  },
], true);

export const neuralAnatomy = anatomyChapter('nervoso', 'Fisiologia da Coordenação Nervosa I', 'Sistema nervoso', 'neurônio', [
  {
    art: 'neuron', rail: 'Condução', action: 'Ver as terminações', title: ['Condução', 'no axônio.'],
    text: 'Depois de atingir o limiar, o potencial de ação se propaga. Nos axônios mielinizados, ele é regenerado nos nós entre as bainhas de mielina, marcados pelos pontos azuis.',
    number: 'Na⁺', unit: 'Despolarização', label: 'Nó entre as bainhas', anchor: [.565, .51],
    detail: 'A entrada de Na⁺ despolariza a membrana e a saída de K⁺ contribui para a repolarização. A mielina ajuda a acelerar a condução.',
    diagram: 'Neurônio com um sinal que avança do corpo celular para as terminações, destacando os nós da mielina.',
    paint: frame => paintNeuron(frame),
  },
  {
    art: 'neuron', rail: 'Sinapse', title: ['O sinal chega', 'à terminação.'],
    text: 'Ao chegar à terminação, o potencial de ação favorece a entrada de Ca²⁺. Isso desencadeia a liberação de neurotransmissores na sinapse química.',
    number: 'Ca²⁺', unit: 'Sinal para a liberação', label: 'Terminações do axônio', anchor: [.923, .49],
    detail: 'O neurotransmissor atravessa a fenda sináptica e liga-se a receptores na célula seguinte, o que pode estimular ou inibir essa célula.',
    diagram: 'Sinal chega aos ramos terminais de um axônio. As terminações se iluminam para indicar liberação de neurotransmissor.',
    paint: frame => paintNeuron(frame, true),
  },
], true);

export const reflexAnatomy = anatomyChapter('nervoso', 'Coordenação Nervosa II', 'Sistema nervoso', 'medula espinal', [
  {
    art: 'reflex', rail: 'Entrada', action: 'Ver a resposta motora', title: ['O estímulo', 'chega à medula.'],
    text: 'Num arco reflexo espinal, um neurônio sensitivo leva a informação em direção à medula pela raiz dorsal.',
    number: '←', unit: 'Via sensitiva aferente', label: 'Raiz dorsal', anchor: [.61, .358],
    detail: 'O gânglio na raiz dorsal abriga corpos celulares de neurônios sensitivos.',
    diagram: 'Medula em corte e nervo espinal. O trânsito do sinal vai do ramo periférico à raiz dorsal.',
    paint: frame => paintReflex(frame),
  },
  {
    art: 'reflex', rail: 'Resposta', title: ['Da medula', 'ao músculo.'],
    text: 'O neurônio motor leva o sinal pela raiz ventral até o músculo. A resposta espinal pode começar antes da percepção consciente do estímulo.',
    number: '→', unit: 'Via motora eferente', label: 'Raiz ventral', anchor: [.58, .63],
    detail: 'Um reflexo pode envolver interneurônios. No reflexo patelar, a via de ativação do músculo estirado inclui uma sinapse direta entre o neurônio sensitivo e o motor.',
    diagram: 'O sinal sai da medula pela raiz ventral rumo ao nervo periférico.',
    paint: frame => paintReflex(frame, true),
  },
], true);

export const endocrineAxisAnatomy = anatomyChapter('endocrino', 'Coordenação Endócrina I', 'Sistema endócrino', 'encéfalo', [
  {
    art: 'brain', rail: 'Comando', action: 'Ver o feedback negativo', title: ['Hipotálamo', 'e hipófise.'],
    text: 'O hipotálamo envia sinais pela haste até a hipófise anterior (em âmbar). A hipófise libera hormônios tróficos na circulação (em azul) até a glândula-alvo.',
    number: 'TSH ↑', unit: 'Comando à glândula-alvo', label: 'Hipófise', anchor: pituitary,
    detail: 'No eixo da tireoide, o hipotálamo libera TRH. A hipófise anterior responde com TSH, que segue pelo sangue e estimula a tireoide.',
    diagram: 'Encéfalo em corte sagital. Marcadores descem do hipotálamo à hipófise pela haste e seguem da hipófise para a circulação abaixo da base do crânio.',
    paint: frame => paintPituitary(frame),
  },
  {
    art: 'brain', rail: 'Feedback', title: ['O retorno', 'do sinal.'],
    text: 'Quando sobem os hormônios tireoidianos no sangue, o retorno em azul alcança a hipófise e o hipotálamo, reduzindo a liberação de TRH e TSH.',
    number: 'TSH ↓', unit: 'Freio por feedback negativo', label: 'Hipotálamo', anchor: hypothalamus,
    detail: 'Esse retorno é o feedback negativo. Ele limita o estímulo à tireoide quando já existe hormônio suficiente em circulação, mantendo o eixo em equilíbrio.',
    diagram: 'Encéfalo em corte sagital com sinal de retorno subindo da circulação até a hipófise e o hipotálamo, enquanto o comando descendente diminui.',
    paint: frame => paintPituitary(frame, true),
  },
], true);

export const bloodSugarAnatomy = anatomyChapter('endocrino', 'Coordenação Endócrina II', 'Sistema endócrino', 'pâncreas', [
  {
    art: 'pancreas', rail: 'Refeição', action: 'Comparar com o jejum', title: ['A glicemia', 'subiu.'],
    text: 'Depois de uma refeição, as células beta das ilhotas liberam insulina no sangue (setas azuis divergentes), favorecendo a captação de glicose pelos tecidos.',
    number: 'Insulina', unit: 'Células beta · reduz a glicemia', label: 'Células beta (insulina)', anchor: [.56, .39],
    detail: 'A insulina estimula a entrada de glicose em músculos e tecido adiposo e o armazenamento como glicogênio no fígado, trazendo a glicemia de volta ao nível basal.',
    diagram: 'Pâncreas em vista anatômica com ilhotas destacadas em azul e duas trajetórias divergentes indicando a insulina rumo aos tecidos periféricos.',
    paint: frame => paintPancreas(frame),
  },
  {
    art: 'pancreas', rail: 'Jejum', title: ['A glicemia', 'caiu.'],
    text: 'No jejum, as células alfa liberam glucagon (setas âmbar subindo rumo ao fígado), que responde liberando glicose na circulação.',
    number: 'Glucagon', unit: 'Células alfa · eleva a glicemia', label: 'Células alfa (glucagon)', anchor: [.73, .33],
    detail: 'O glucagon atua principalmente no fígado, estimulando a quebra de glicogênio (glicogenólise) e a produção de glicose para manter o suprimento entre as refeições.',
    diagram: 'Pâncreas em vista anatômica com ilhotas destacadas em âmbar e trajetórias subindo rumo ao fígado, indicando a ação do glucagon no jejum.',
    paint: frame => paintPancreas(frame, true),
  },
], true);

export const reproductionAnatomy = anatomyChapter('reprodutor', 'Reprodução Humana e Métodos Contraceptivos', 'Sistema reprodutor', 'útero', [
  {
    art: 'reproductive', rail: 'Fecundação', action: 'Ver a implantação', title: ['Encontro', 'na tuba.'],
    text: 'Após a ovulação, o ovócito é captado pela tuba uterina. Os marcadores acompanham a subida pelo útero até a ampola da tuba, local habitual da fecundação.',
    number: 'Ampola', unit: 'Local da fecundação', label: 'Tuba uterina', anchor: fertilizationSite,
    detail: 'Métodos de barreira reduzem a chance de encontro dos gametas. Entre eles, preservativos também ajudam a prevenir infecções sexualmente transmissíveis.',
    diagram: 'Útero, tubas e ovários em corte. Marcadores sobem pela cavidade uterina e entram na luz da tuba até a ampola destacada.',
    paint: frame => paintUterus(frame),
  },
  {
    art: 'reproductive', rail: 'Implantação', title: ['Da tuba', 'ao útero.'],
    text: 'O embrião inicial percorre a tuba enquanto se divide (trilha tracejada) e se implanta no endométrio alguns dias depois da fecundação.',
    number: 'Nidação', unit: 'Implantação no endométrio', label: 'Endométrio', anchor: [.565, .39],
    detail: 'A prevenção da gestação depende do método. Contraceptivos hormonais combinados atuam principalmente inibindo a ovulação.',
    diagram: 'Útero e tuba em corte. A trilha e o marcador mostram o deslocamento do embrião inicial da tuba até o endométrio.',
    paint: frame => paintUterus(frame, true),
  },
], true);

export const immuneAnatomy = anatomyChapter('linfatico', 'Sangue e Imunologia', 'Sistema linfático e imunidade', 'linfonodo', [
  {
    art: 'lymph', rail: 'Linfa', action: 'Ver a resposta primária', title: ['A linfa', 'no linfonodo.'],
    text: 'A linfa entra pelos vasos aferentes superiores (em azul) e sai pelo vaso eferente no hilo (em âmbar). Nesse trajeto, células de defesa encontram antígenos.',
    number: 'Filtração', unit: 'Aferentes ao eferente', label: 'Linfonodo', anchor: [.52, .48],
    detail: 'Linfonodos são locais de encontro entre antígenos e células do sistema imune. As células podem ser ativadas e coordenar uma resposta adaptativa.',
    diagram: 'Linfonodo em corte. Marcadores entram pelos vasos aferentes superiores, atravessam o interior e saem pelo vaso eferente no hilo.',
    paint: frame => paintLymph(frame),
  },
  {
    art: 'lymph', rail: 'Resposta', action: 'Comparar com a memória', title: ['A defesa', 'se organiza.'],
    text: 'No primeiro contato, a resposta adaptativa é mais lenta. Linfócitos B ativados no folículo originam plasmócitos que secretam os primeiros anticorpos (em Y).',
    number: '1º contato', unit: 'Resposta lenta · gera memória', label: 'Resposta primária', anchor: lymphFollicles[0],
    detail: 'Vacinas estimulam a formação de memória imune. Soros fornecem anticorpos prontos, que agem por tempo limitado.',
    diagram: 'Linfonodo em corte com um folículo destacado e poucos símbolos em Y representando anticorpos na resposta primária.',
    paint: frame => paintLymph(frame, 'first'),
  },
  {
    art: 'lymph', rail: 'Memória', title: ['Resposta', 'mais rápida.'],
    text: 'Num novo contato com o mesmo antígeno, células de memória ativam vários folículos e produzem muito mais anticorpos (em Y) em menos tempo.',
    number: '2º contato', unit: 'Rápida e intensa · memória', label: 'Memória imune', anchor: lymphFollicles[1],
    detail: 'A velocidade e a intensidade dependem do antígeno, do intervalo e do tipo de resposta. Os símbolos ilustram a diferença qualitativa entre os dois contatos.',
    diagram: 'Linfonodo com múltiplos folículos ativados e grande quantidade de anticorpos em Y na resposta secundária.',
    paint: frame => paintLymph(frame, 'again'),
  },
], true);

export const sensoryAnatomy = anatomyChapter('sensorial', 'Sistemas Sensoriais: Visão e Audição', 'Sistemas sensoriais', 'olho e ouvido', [
  {
    art: 'eye', rail: 'Visão', action: 'Ver a audição', title: ['A luz', 'na retina.'],
    text: 'A córnea e o cristalino desviam os raios luminosos para que convirjam exatamente sobre a retina, onde cones e bastonetes iniciam o sinal nervoso.',
    number: 'Retina', unit: 'Foco dos raios luminosos', label: 'Retina', anchor: retinaFocus,
    detail: 'Na acomodação para perto, o cristalino fica mais curvo. O foco nítido depende de os raios convergirem sobre a retina, e não antes ou depois dela.',
    diagram: 'Olho em corte. Raios luminosos refratam no cristalino e convergem exatamente sobre a camada da retina.',
    paint: frame => paintSenses(frame),
  },
  {
    art: 'ear', rail: 'Audição', title: ['O som', 'na cóclea.'],
    text: 'A onda sonora percorre o canal auditivo (em azul) até o tímpano. Os ossículos transmitem a vibração (em âmbar) à cóclea, onde começa o sinal nervoso.',
    number: 'Cóclea', unit: 'Transdução sonora', label: 'Cóclea', anchor: cochleaCenter,
    detail: 'A cóclea participa da audição. Os canais semicirculares detectam rotações da cabeça e contribuem para o equilíbrio.',
    diagram: 'Ouvido em corte. Marcadores percorrem o canal auditivo até o tímpano, atravessam os ossículos e chegam à espiral da cóclea.',
    paint: frame => paintSenses(frame, true),
  },
], true);
