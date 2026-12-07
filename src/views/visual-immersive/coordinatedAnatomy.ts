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

const hypothalamus: AtlasPoint = [.41, .617];
const pituitary: AtlasPoint = [.38, .747];
function paintPituitary({ ctx, image, progress, still, dark }: AnatomyFrame, feedback = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  atlasFlow(ctx, [hypothalamus, [.396, .662], [.372, .678], pituitary], progress, amber, 3, still);
  atlasFlow(ctx, [pituitary, [.43, .89], [.565, .91], [.66, .88]], progress, dark ? blue : '#1a6385', 5, still, feedback);
  highlight(ctx, pituitary, amber, .072, .75);
  if (feedback) highlight(ctx, hypothalamus, blue, .089, .75);
}

const endocrinePath: AtlasCurve = [[.63, .45], [.54, .60], [.62, .71], [.703, .76]];
function paintPancreas({ ctx, image, progress, still, dark }: AnatomyFrame, fasting = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  highlight(ctx, [.638, .448], fasting ? amber : blue, .17, .72);
  atlasFlow(ctx, endocrinePath, progress, fasting ? (dark ? '#ffcd8a' : '#835322') : dark ? blue : '#135d7d', 7, still);
}

const sperm: AtlasCurve = [[.493, .94], [.445, .55], [.576, .205], [.824, .24]];
const embryo: AtlasCurve = [[.823, .242], [.69, .185], [.553, .267], [.57, .391]];
function paintUterus({ ctx, image, progress, still }: AnatomyFrame, afterFertilization = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const path = afterFertilization ? embryo : sperm;
  if (!afterFertilization) {
    atlasFlow(ctx, path, progress, amber, 6, still);
    highlight(ctx, [.824, .24], amber, .066, .74);
    return;
  }
  const [x, y] = pointOnAtlasCurve(path, still ? .86 : .12 + .84 * progress);
  ctx.fillStyle = '#ffedb9';
  ctx.strokeStyle = '#915c45';
  ctx.lineWidth = .004;
  ctx.beginPath();
  ctx.arc(x, y, .022, 0, 2 * Math.PI);
  ctx.fill();
  ctx.stroke();
}

const lymph: AtlasCurve = [[.196, .21], [.24, .53], [.55, .56], [.81, .889]];
function paintLymph({ ctx, image, progress, still, dark }: AnatomyFrame, memory?: 'first' | 'again') {
  ctx.drawImage(image, 0, 0, 1, 1);
  if (!memory) {
    atlasFlow(ctx, lymph, progress, dark ? '#e6ef9c' : '#4a652b', 7, still);
    return;
  }
  const density = (memory === 'again' ? 10 : 5) * Math.min(1, (still ? .8 : progress) * (memory === 'again' ? 5 : 2.1));
  ctx.save();
  ctx.strokeStyle = dark ? blue : '#134958';
  ctx.lineWidth = .007;
  ctx.lineCap = 'round';
  for (let index = 0; index < Math.floor(density); index++) {
    const theta = index * 2.4 + progress * .5;
    const x = .50 + (.035 + .022 * index) * Math.cos(theta);
    const y = .46 + (.035 + .022 * index) * Math.sin(theta);
    ctx.beginPath();
    ctx.moveTo(x, y + .021);
    ctx.lineTo(x, y);
    ctx.lineTo(x - .012, y - .014);
    ctx.moveTo(x, y);
    ctx.lineTo(x + .012, y - .014);
    ctx.stroke();
  }
  ctx.restore();
}

function paintSenses({ ctx, image, progress, still, dark }: AnatomyFrame, hearing = false) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const ink = dark ? blue : '#165675';
  if (hearing) {
    atlasFlow(ctx, [[.135, .573], [.26, .56], [.38, .568], [.465, .547]], progress, ink, 6, still);
    highlight(ctx, [.465, .537], amber, .077, .61 + .29 * Math.sin(2 * Math.PI * progress));
    highlight(ctx, [.836, .409], amber, .09, .69);
    return;
  }
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.lineWidth = .003;
  for (const y of [.393, .49, .592]) {
    ctx.beginPath();
    ctx.moveTo(.02, y);
    ctx.lineTo(.25, y);
    ctx.lineTo(.696, .49);
    ctx.stroke();
    atlasFlow(ctx, [[.02, y], [.20, y], [.44, y], [.696, .49]], progress, ink, 3, still);
  }
  highlight(ctx, [.696, .49], amber, .10, .68);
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
    art: 'brain', rail: 'Comando', title: ['Do hipotálamo', 'à hipófise.'],
    text: 'O hipotálamo libera sinais que regulam a hipófise anterior. Hormônios hipofisários podem seguir pelo sangue até uma glândula-alvo.',
    number: '↓', unit: 'Sinal de comando', label: 'Hipófise', anchor: pituitary,
    detail: 'No eixo da tireoide, o hipotálamo libera TRH. A hipófise anterior responde com TSH, que estimula a tireoide.',
    diagram: 'Encéfalo sagital. Marcadores percorrem a região entre hipotálamo e hipófise e partem da hipófise para a circulação.',
    paint: frame => paintPituitary(frame),
  },
  {
    art: 'brain', rail: 'Feedback', title: ['O sinal', 'também retorna.'],
    text: 'Quando sobe a concentração de hormônios tireoidianos, o sinal de retorno ajuda a reduzir a liberação de TRH e TSH.',
    number: '↓', unit: 'Estímulo após feedback', label: 'Hipotálamo', anchor: hypothalamus,
    detail: 'Esse retorno é o feedback negativo. Ele limita o estímulo à tireoide quando já existe hormônio suficiente em circulação.',
    diagram: 'Encéfalo sagital com sinal de retorno pelo sangue e destaque no hipotálamo e na hipófise.',
    paint: frame => paintPituitary(frame, true),
  },
]);

export const bloodSugarAnatomy = anatomyChapter('endocrino', 'Coordenação Endócrina II', 'Sistema endócrino', 'pâncreas', [
  {
    art: 'pancreas', rail: 'Refeição', title: ['A glicemia', 'subiu.'],
    text: 'Depois de uma refeição, a glicemia sobe. As células beta das ilhotas pancreáticas liberam insulina no sangue.',
    number: '↓', unit: 'Efeito sobre a glicemia', label: 'Pâncreas endócrino', anchor: [.62, .45],
    detail: 'A insulina favorece a captação de glicose por músculo e tecido adiposo e o armazenamento de energia.',
    diagram: 'Pâncreas em vista anatômica com marcadores da secreção de insulina para a circulação.',
    paint: frame => paintPancreas(frame),
  },
  {
    art: 'pancreas', rail: 'Jejum', title: ['A glicemia', 'caiu.'],
    text: 'No jejum, a queda da glicemia favorece a liberação de glucagon pelas células alfa. O fígado responde disponibilizando glicose.',
    number: '↑', unit: 'Efeito sobre a glicemia', label: 'Ilhotas pancreáticas', anchor: [.62, .45],
    detail: 'O glucagon estimula a produção de glicose e a quebra de glicogênio no fígado, ajudando a manter o suprimento entre as refeições.',
    diagram: 'Pâncreas em vista anatômica com marcadores da secreção de glucagon.',
    paint: frame => paintPancreas(frame, true),
  },
]);

export const reproductionAnatomy = anatomyChapter('reprodutor', 'Reprodução Humana e Métodos Contraceptivos', 'Sistema reprodutor', 'útero', [
  {
    art: 'reproductive', rail: 'Fecundação', title: ['O encontro', 'acontece na tuba.'],
    text: 'Após a ovulação, o ovócito é captado pela tuba uterina. Se houver fecundação, ela geralmente ocorre na região mais larga da tuba.',
    number: '01', unit: 'Da ovulação à fecundação', label: 'Tuba uterina', anchor: [.82, .24],
    detail: 'Métodos de barreira reduzem a chance de encontro dos gametas. Entre eles, preservativos também ajudam a prevenir infecções sexualmente transmissíveis.',
    diagram: 'Útero, tubas e ovários em corte. O trajeto esquemático segue do colo à região provável da fecundação.',
    paint: frame => paintUterus(frame),
  },
  {
    art: 'reproductive', rail: 'Implantação', title: ['Da tuba', 'ao útero.'],
    text: 'O embrião inicial percorre a tuba enquanto se divide. A implantação ocorre no endométrio, alguns dias depois da fecundação.',
    number: '02', unit: 'Implantação no endométrio', label: 'Endométrio', anchor: [.57, .39],
    detail: 'A prevenção da gestação depende do método. Contraceptivos hormonais combinados atuam principalmente inibindo a ovulação.',
    diagram: 'Útero e tuba em corte. Um marcador segue o percurso do embrião inicial até o endométrio.',
    paint: frame => paintUterus(frame, true),
  },
]);

export const immuneAnatomy = anatomyChapter('linfatico', 'Sangue e Imunologia', 'Sistema linfático e imunidade', 'linfonodo', [
  {
    art: 'lymph', rail: 'Linfa', title: ['A linfa', 'cruza o linfonodo.'],
    text: 'A linfa chega pelos vasos aferentes e sai pelo vaso eferente. Nesse trajeto, células de defesa podem encontrar antígenos vindos dos tecidos.',
    number: '→', unit: 'Encontro com o antígeno', label: 'Linfonodo', anchor: [.49, .48],
    detail: 'Linfonodos são locais de encontro entre antígenos e células do sistema imune. As células podem ser ativadas e coordenar uma resposta adaptativa.',
    diagram: 'Linfonodo em corte. Marcadores percorrem os vasos de entrada, o interior e o vaso de saída.',
    paint: frame => paintLymph(frame),
  },
  {
    art: 'lymph', rail: 'Resposta', title: ['A defesa', 'se organiza.'],
    text: 'No primeiro contato, a resposta adaptativa leva tempo. Linfócitos ativados se multiplicam e parte dos linfócitos B origina células que secretam anticorpos.',
    number: '1º', unit: 'Contato com o antígeno', label: 'Resposta primária', anchor: [.51, .39],
    detail: 'Vacinas estimulam a formação de memória imune. Soros fornecem anticorpos prontos, que agem por tempo limitado.',
    diagram: 'Linfonodo em corte com símbolos de anticorpos surgindo durante uma resposta primária esquemática.',
    paint: frame => paintLymph(frame, 'first'),
  },
  {
    art: 'lymph', rail: 'Memória', title: ['A resposta', 'fica mais rápida.'],
    text: 'Num novo contato com o mesmo antígeno, as células de memória ajudam a produzir uma resposta mais rápida e intensa.',
    number: '2º', unit: 'Contato com o mesmo antígeno', label: 'Memória imune', anchor: [.51, .39],
    detail: 'A velocidade e a intensidade dependem do antígeno, do intervalo e do tipo de resposta. Os símbolos ilustram a diferença qualitativa entre os dois contatos.',
    diagram: 'Linfonodo com mais símbolos de anticorpos aparecendo em menos tempo na resposta secundária.',
    paint: frame => paintLymph(frame, 'again'),
  },
]);

export const sensoryAnatomy = anatomyChapter('sensorial', 'Sistemas Sensoriais: Visão e Audição', 'Sistemas sensoriais', 'olho e ouvido', [
  {
    art: 'eye', rail: 'Visão', title: ['A luz', 'encontra a retina.'],
    text: 'A córnea e o cristalino desviam a luz e ajudam a focalizá-la na retina. Ali, cones e bastonetes iniciam a transformação da luz em sinal nervoso.',
    number: '→', unit: 'Luz em foco', label: 'Retina', anchor: [.696, .49],
    detail: 'Na acomodação para perto, o cristalino fica mais curvo. O foco nítido depende de os raios convergirem na retina.',
    diagram: 'Olho em corte. Raios luminosos convergem para a retina.',
    paint: frame => paintSenses(frame),
  },
  {
    art: 'ear', rail: 'Audição', title: ['A vibração', 'chega à cóclea.'],
    text: 'O som viaja pelo canal auditivo e faz o tímpano vibrar. Os ossículos transmitem a vibração à cóclea, onde células sensoriais iniciam o sinal nervoso.',
    number: '≈', unit: 'Vibração em trânsito', label: 'Cóclea', anchor: [.836, .409],
    detail: 'A cóclea participa da audição. Os canais semicirculares detectam rotações da cabeça e contribuem para o equilíbrio.',
    diagram: 'Ouvido em corte. Marcadores percorrem o canal auditivo e destacam tímpano e cóclea.',
    paint: frame => paintSenses(frame, true),
  },
]);
