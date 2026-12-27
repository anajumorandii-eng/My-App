import { anatomyChapter } from './anatomyChapters';
import { atlasFlow, type AtlasCurve, type AtlasPoint } from './atlasArtwork';
import { ATLAS_CUTS, drawAtlasPieces, piecesNamed, stage, staggered, type PieceMove } from './atlasPieces';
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

function markFocusRing(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  [x, y]: AtlasPoint,
  radiusX: number,
  color: string,
  still: boolean,
  pulse: number,
) {
  const ratio = image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
  const rx = radiusX * (still ? 1 : .94 + .09 * pulse);
  const ry = rx * ratio;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = .0065;
  ctx.globalAlpha *= still ? .82 : .56 + .32 * pulse;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Divisão celular — fibras do fuso puxando cromátides irmãs (mitose) e pares homólogos (meiose I)
const mitosisLeftFibers: readonly AtlasCurve[] = [
  [[.34, .21], [.26, .24], [.19, .36], [.12, .49]],
  [[.34, .40], [.26, .42], [.19, .46], [.12, .50]],
  [[.34, .60], [.26, .58], [.19, .54], [.12, .50]],
  [[.34, .79], [.26, .76], [.19, .64], [.12, .51]],
];

const mitosisRightFibers: readonly AtlasCurve[] = [
  [[.66, .21], [.74, .24], [.81, .36], [.88, .49]],
  [[.66, .40], [.74, .42], [.81, .46], [.88, .50]],
  [[.66, .60], [.74, .58], [.81, .54], [.88, .50]],
  [[.66, .79], [.74, .76], [.81, .64], [.88, .51]],
];

function paintMitosis(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // As cromátides irmãs começam encostadas na placa equatorial e o fuso as
  // leva para polos opostos. Não voltam a se juntar: o ciclo dissolve para o
  // começo (ver `pieceLayers`).
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => ({
    left: { dx: stage(amount, .022, -.04) },
    right: { dx: stage(amount, -.022, .04) },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const pullColor = dark ? amber : '#9b5a14';
  const lineColor = dark ? blue : '#245d78';

  // Plano equatorial de separação das cromátides irmãs
  ctx.save();
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = .004;
  ctx.globalAlpha *= dark ? .45 : .38;
  ctx.setLineDash([.014, .012]);
  ctx.beginPath();
  ctx.moveTo(.50, .09);
  ctx.lineTo(.50, .91);
  ctx.stroke();
  ctx.restore();

  mitosisLeftFibers.forEach((curve, index) => {
    atlasFlow(ctx, curve, (progress + index * .14) % 1, pullColor, still ? 1 : 2, still);
  });
  mitosisRightFibers.forEach((curve, index) => {
    atlasFlow(ctx, curve, (progress + index * .14) % 1, pullColor, still ? 1 : 2, still);
  });

  highlight(ctx, [.115, .50], amber, .065, .30 + .22 * pulse);
  highlight(ctx, [.885, .50], amber, .065, .30 + .22 * pulse);
  markFocusRing(ctx, image, follow('right', [.66, .21]), .038, dark ? salmon : '#8e2d25', still, pulse);
  return layout;
}

const meiosisLeftFibers: readonly AtlasCurve[] = [
  [[.44, .27], [.34, .30], [.24, .39], [.16, .49]],
  [[.44, .68], [.34, .66], [.24, .59], [.16, .51]],
];

const meiosisRightFibers: readonly AtlasCurve[] = [
  [[.57, .27], [.67, .30], [.77, .39], [.85, .49]],
  [[.57, .68], [.67, .66], [.77, .59], [.85, .51]],
];

function paintMeiosis(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Anáfase I: os homólogos, que trocaram pedaços no quiasma, se soltam e vão
  // inteiros para polos opostos. Cada um leva consigo o segmento da outra cor
  // recebido no crossing-over, que é o que a cena precisa mostrar.
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => ({
    maternal: { dx: stage(amount, 0, -.07, .1, .9) },
    paternal: { dx: stage(amount, 0, .07, .1, .9) },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const maternalColor = dark ? salmon : '#972b24';
  const paternalColor = dark ? blue : '#1d567c';
  const chiasmaColor = dark ? amber : '#9e5d10';
  // Quanto o homólogo paterno já andou, lido da própria peça: acompanha também
  // o retorno dissolvido do fim do ciclo.
  const paired = 1 - Math.min(1, Math.max(0, (follow('paternal', [.5, .5])[0] - .5) / .035));

  meiosisLeftFibers.forEach((curve, index) => {
    atlasFlow(ctx, curve, (progress + index * .22) % 1, maternalColor, still ? 1 : 2, still);
  });
  meiosisRightFibers.forEach((curve, index) => {
    atlasFlow(ctx, curve, (progress + index * .22) % 1, paternalColor, still ? 1 : 2, still);
  });

  // O brilho do quiasma só vale enquanto os homólogos estão encostados.
  highlight(ctx, [.505, .39], amber, .07, (.36 + .28 * pulse) * paired);
  highlight(ctx, [.505, .79], amber, .06, (.24 + .22 * pulse) * paired);
  markFocusRing(ctx, image, follow('paternal', [.53, .39]), .048, chiasmaColor, still, pulse);
  return layout;
}

export const cellDivisionBiology = anatomyChapter('genetica', 'Divisão celular', 'Ploidia', 'a célula em divisão', [
  {
    art: '/visual-assets/biology-atlas/mitosis.webp',
    rail: 'Mitose',
    title: ['Separação', 'equacional.'],
    number: '2n → 2n',
    unit: 'Duas células idênticas',
    label: 'Cromátides irmãs',
    action: 'Ver meiose I',
    diagram: 'Corte de célula em anáfase mitótica com fibras do fuso puxando cromátides irmãs para polos opostos.',
    text: 'Na mitose, após a duplicação na fase S, os centrômeros se rompem e as cromátides irmãs migram para polos opostos. Cada célula-filha mantém exatamente a mesma ploidia (2n).',
    detail: 'Por conservar o conjunto cromossômico, a mitose sustenta o crescimento do organismo, a regeneração de tecidos e a clonagem celular.',
    anchor: [.66, .21],
    paint: paintMitosis,
    predict: {
      question: 'Na meiose I, o que se separa durante a anáfase I?',
      options: ['Cromossomos homólogos', 'Cromátides irmãs'],
      right: 0,
      why: 'Na anáfase I os centrômeros não se dividem: cada polo recebe um cromossomo inteiro do par homólogo, reduzindo a ploidia (2n → n).',
    },
  },
  {
    art: '/visual-assets/biology-atlas/meiosis.webp',
    rail: 'Meiose I',
    title: ['Troca entre', 'homólogos.'],
    number: '2n → n',
    unit: 'Permutação e redução',
    label: 'Crossing-over',
    action: 'Rever mitose',
    diagram: 'Corte de célula em meiose I com pares homólogos em sinapse, quiasmas de crossing-over e fibras puxando cada homólogo para um polo.',
    text: 'Na meiose I, cromossomos homólogos pareiam e trocam segmentos nos quiasmas (crossing-over). Depois, cada homólogo inteiro segue para um polo, reduzindo o número cromossômico à metade.',
    detail: 'O crossing-over na prófase I e a segregação independente dos pares na anáfase I são as duas fontes de variabilidade genética nos gametas.',
    anchor: [.505, .39],
    // Parada, a cena fica no pareamento: é ali que o quiasma, a âncora da fase, existe.
    snapshot: 0,
    paint: paintMeiosis,
  },
], true);

// Embriologia animal — clivagem/blastocele (blástula) e invaginação/folhetos (gástrula)
const blastodermArcs: readonly AtlasCurve[] = [
  [[.24, .24], [.38, .12], [.58, .13], [.72, .25]],
  [[.72, .75], [.58, .88], [.36, .88], [.22, .74]],
];

function paintBlastula({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const wallColor = dark ? amber : '#9c5218';
  const cavityColor = dark ? blue : '#25627b';

  // Pulso suave no interior da blastocele cheia de líquido
  highlight(ctx, [.48, .50], dark ? amber : '#e8a863', .21, .16 + .16 * pulse);
  markFocusRing(ctx, image, [.48, .50], .18, cavityColor, still, pulse);

  // Fluxo discreto de clivagem ao longo da blastoderme (polos animal e vegetal)
  blastodermArcs.forEach((arc, index) => {
    atlasFlow(ctx, arc, (progress + index * .5) % 1, wallColor, still ? 1 : 2, still);
  });
}

const invaginationStreams: readonly AtlasCurve[] = [
  [[.49, .94], [.47, .76], [.44, .56], [.47, .35]],
  [[.53, .94], [.55, .76], [.58, .56], [.55, .35]],
];

const mesodermMigration: readonly AtlasCurve[] = [
  [[.45, .86], [.34, .82], [.27, .72], [.25, .56]],
  [[.57, .86], [.68, .82], [.75, .72], [.77, .56]],
];

function paintGastrula({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const endoColor = dark ? salmon : '#982c22';
  const mesoColor = dark ? amber : '#9e5c0c';
  const ectoColor = dark ? blue : '#1c5478';

  // Invaginação entrando pelo blastóporo em direção ao arquêntero
  invaginationStreams.forEach((stream, index) => {
    atlasFlow(ctx, stream, (progress + index * .2) % 1, endoColor, still ? 1 : 3, still);
  });

  // Formação lateral da mesoderme entre ectoderme e endoderme
  mesodermMigration.forEach((stream, index) => {
    atlasFlow(ctx, stream, (progress + index * .3) % 1, mesoColor, still ? 1 : 2, still);
  });

  highlight(ctx, [.51, .50], salmon, .13, .18 + .18 * pulse);
  highlight(ctx, [.25, .64], amber, .065, .20 + .16 * pulse);
  highlight(ctx, [.77, .64], amber, .065, .20 + .16 * pulse);
  markFocusRing(ctx, image, [.51, .90], .062, ectoColor, still, pulse);
}

export const embryologyBiology = anatomyChapter('embriologia', 'Embriologia animal', 'Estágio', 'o embrião em corte', [
  {
    art: '/visual-assets/biology-atlas/blastula.webp',
    rail: 'Blástula',
    title: ['Cavidade', 'na blástula.'],
    number: 'Blastocele',
    unit: 'Camada única · clivagem',
    label: 'Blastocele',
    action: 'Ver gastrulação',
    diagram: 'Corte anatômico de blástula animal exibindo a camada única de blastômeros em torno da cavidade central blastocele.',
    text: 'Após sucessivas clivagens mitóticas sem aumento do volume total, os blastômeros organizam-se em uma camada periférica (blastoderme) envolvendo uma cavidade cheia de líquido: a blastocele.',
    detail: 'Na blástula ainda não há folhetos germinativos diferenciados; a polaridade entre o polo animal e o polo vegetal prepara os movimentos da gastrulação.',
    anchor: [.48, .50],
    paint: paintBlastula,
    predict: {
      question: 'Qual cavidade embrionária surge na gastrulação e forma o tubo digestório primitivo?',
      options: ['Arquêntero', 'Blastocele'],
      right: 0,
      why: 'O arquêntero (intestino primitivo) surge pela invaginação da endoderme a partir do blastóporo, enquanto a blastocele diminui.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/gastrula.webp',
    rail: 'Gástrula',
    title: ['Os três', 'folhetos.'],
    number: '3 folhetos',
    unit: 'Ecto · Meso · Endoderme',
    label: 'Blastóporo',
    action: 'Rever blástula',
    diagram: 'Corte sagital de gástrula em invaginação destacando ectoderme externa azul, mesoderme lateral dourada e endoderme interna revestindo o arquêntero a partir do blastóporo.',
    text: 'Na gastrulação, células invaginam pelo blastóporo formando o arquêntero revestido pela endoderme. Entre ela e a ectoderme externa, organizam-se as bolsas laterais da mesoderme.',
    detail: 'A ectoderme origina epiderme e sistema nervoso; a mesoderme gera músculos, ossos, derme e sistema circulatório; a endoderme reveste o tubo digestório e os pulmões.',
    anchor: [.51, .90],
    paint: paintGastrula,
  },
], true);

// Ácidos nucleicos — replicação semiconservativa do DNA e transcrição em RNAm
const dnaUpperBranch: AtlasCurve = [[.52, .45], [.66, .34], [.80, .22], [.93, .11]];
const dnaLowerBranch: AtlasCurve = [[.52, .56], [.65, .65], [.78, .77], [.91, .89]];
const dnaParentFeed: AtlasCurve = [[.07, .51], [.20, .51], [.34, .51], [.46, .51]];

function paintDnaReplication(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Os dois ramos giram em torno da forquilha: quase fechados no começo, abrem
  // até o desenho. É a fita molde se separando para cada metade receber a nova.
  const fork: AtlasPoint = [.47, .497];
  const { layout } = drawAtlasPieces(frame, 'reset', amount => ({
    upper: { rotate: stage(amount, .2, 0), pivot: fork },
    lower: { rotate: stage(amount, -.2, 0), pivot: fork },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const daughterColor = dark ? blue : '#185c82';
  const parentColor = dark ? amber : '#9b5a14';

  atlasFlow(ctx, dnaParentFeed, progress, parentColor, still ? 1 : 2, still);
  atlasFlow(ctx, dnaUpperBranch, (progress + .15) % 1, daughterColor, still ? 1 : 3, still);
  atlasFlow(ctx, dnaLowerBranch, (progress + .35) % 1, daughterColor, still ? 1 : 3, still);

  highlight(ctx, [.47, .50], amber, .075, .28 + .22 * pulse);
  markFocusRing(ctx, image, [.47, .50], .052, dark ? salmon : '#972c22', still, pulse);
  return layout;
}

const rnaInsideBubble: AtlasCurve = [[.64, .34], [.55, .42], [.44, .44], [.36, .52]];
const rnaEmergingTail: AtlasCurve = [[.36, .52], [.31, .73], [.22, .81], [.12, .91]];
const dnaTemplateSlide: AtlasCurve = [[.88, .41], [.72, .41], [.56, .58], [.38, .55]];

function paintRnaTranscription(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // O RNA sai da RNA polimerase já pronto e vai se alongando para fora da
  // bolha: a cauda cresce a partir da saída da enzima, nunca chega solta.
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => ({
    tail: { scale: stage(amount, .2, 1, 0, .85), opacity: stage(amount, 0, 1, 0, .25), pivot: [.36, .53] },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const mrnaColor = dark ? salmon : '#9a2e22';
  const enzymeColor = dark ? blue : '#1d5d7a';

  atlasFlow(ctx, dnaTemplateSlide, progress, enzymeColor, still ? 1 : 2, still);
  atlasFlow(ctx, rnaInsideBubble, progress, mrnaColor, still ? 1 : 2, still);
  // O fluxo da cauda só aparece na parte já crescida: antes, as partículas
  // corriam pelo vazio onde a cauda ainda não estava.
  const tip = rnaEmergingTail[rnaEmergingTail.length - 1];
  const grown = Math.hypot(...follow('tail', tip).map((value, axis) => value - [.36, .53][axis]) as [number, number])
    / Math.hypot(tip[0] - .36, tip[1] - .53);
  ctx.save();
  ctx.globalAlpha *= Math.max(0, (grown - .7) / .3);
  atlasFlow(ctx, rnaEmergingTail, (progress + .45) % 1, mrnaColor, still ? 1 : 2, still);
  ctx.restore();

  highlight(ctx, [.52, .41], blue, .09, .20 + .16 * pulse);
  markFocusRing(ctx, image, [.53, .41], .055, enzymeColor, still, pulse);
  return layout;
}

export const nucleicAcidsBiology = anatomyChapter('genetica', 'Ácidos nucleicos', 'Pareamento', 'a molécula em síntese', [
  {
    art: '/visual-assets/biology-atlas/dna-replication.webp',
    rail: 'DNA',
    title: ['Dupla fita', 'em cópia.'],
    number: 'A–T · C–G',
    unit: 'Replicação semiconservativa',
    label: 'Forquilha de replicação',
    action: 'Ver transcrição',
    diagram: 'Dupla hélice de DNA abrindo-se em forquilha de replicação com síntese de duas fitas complementares novas.',
    text: 'Na replicação semiconservativa, a dupla hélice se abre na forquilha e cada fita original serve de molde para uma nova fita complementar (A pareia com T; C pareia com G).',
    detail: 'Ao final, cada molécula-filha conserva uma fita parental e ganha uma fita recém-sintetizada, preservando a sequência genética antes da divisão celular.',
    anchor: [.47, .50],
    paint: paintDnaReplication,
    predict: {
      question: 'Durante a transcrição do DNA em RNAm, qual base pareia com a adenina (A) do DNA molde?',
      options: ['Uracila (U)', 'Timina (T)'],
      right: 0,
      why: 'O RNA substitui timina por uracila; assim, cada adenina da fita molde de DNA orienta a entrada de uma uracila no RNAm.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/rna-transcription.webp',
    rail: 'RNA',
    title: ['Molde para', 'o RNAm.'],
    number: 'A–U · C–G',
    unit: 'Fita simples · uracila',
    label: 'RNA polimerase',
    action: 'Rever DNA',
    diagram: 'RNA polimerase abrindo uma bolha de transcrição no DNA e sintetizando uma fita simples de RNA mensageiro.',
    text: 'Na transcrição, a RNA polimerase abre um trecho local do DNA e monta uma fita simples de RNA mensageiro com ribose e uracila (U) no lugar de timina.',
    detail: 'Apenas uma das fitas do DNA atua como molde naquele gene; ao sair da enzima, a dupla hélice se refaz e o RNAm segue para a tradução nos ribossomos.',
    anchor: [.53, .41],
    paint: paintRnaTranscription,
  },
], true);

// Genética mendeliana (1ª Lei) — polinização cruzada P → F1 e segregação 3 : 1 na F2
const pollenTransferArc: AtlasCurve = [[.38, .39], [.52, .18], [.67, .17], [.78, .28]];
const fertilizationPath: AtlasCurve = [[.78, .31], [.74, .56], [.64, .75], [.52, .85]];

function paintMendelCross(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // As duas plantas se inclinam uma para a outra (polinização cruzada) e só
  // depois a vagem da F1 aparece: a semente é consequência da junção. É um
  // vaivém porque as flores já se tocam no desenho; dissolver de volta
  // sobrepunha duas cópias de cada flor durante a troca.
  let podShown = 0;
  const { follow, layout } = drawAtlasPieces(frame, 'return', amount => {
    podShown = stage(amount, 0, 1, .6, 1);
    return {
      purple: { dx: stage(amount, 0, .014, 0, .55), rotate: stage(amount, 0, .035, 0, .55), pivot: [.2, .78] },
      white: { dx: stage(amount, 0, -.014, 0, .55), rotate: stage(amount, 0, -.035, 0, .55), pivot: [.76, .78] },
      pod: { scale: .7 + .3 * podShown, opacity: podShown },
    };
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const pollenColor = dark ? amber : '#9e5d10';
  const seedColor = dark ? blue : '#26627c';

  atlasFlow(ctx, pollenTransferArc, progress, pollenColor, still ? 1 : 3, still);
  atlasFlow(ctx, fertilizationPath, (progress + .35) % 1, seedColor, still ? 1 : 2, still);

  highlight(ctx, [.37, .40], amber, .065, .25 + .20 * pulse);
  highlight(ctx, [.50, .86], amber, .09, (.16 + .14 * pulse) * podShown);
  markFocusRing(ctx, image, follow('white', [.78, .28]), .048, pollenColor, still, pulse);
  return layout;
}

const dominantBlossoms: readonly AtlasPoint[] = [[.23, .23], [.77, .23], [.23, .73]];

function paintMendelF2({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const domColor = dark ? '#d3b8f0' : '#5f2d82';
  const recColor = dark ? amber : '#9d5a12';

  dominantBlossoms.forEach((point, index) => {
    const wave = .5 + .5 * Math.sin((progress + index * .22) * Math.PI * 2);
    highlight(ctx, point, domColor, .13, .14 + .12 * wave);
  });

  // Destaque no fenótipo recessivo (1/4 aa) que reaparece na geração F2
  highlight(ctx, [.77, .73], amber, .16, .20 + .18 * pulse);
  markFocusRing(ctx, image, [.77, .73], .145, recColor, still, pulse);
}

export const mendelFirstLawBiology = anatomyChapter('genetica', 'Primeira Lei de Mendel', 'Proporção', 'o cruzamento de ervilhas', [
  {
    art: '/visual-assets/biology-atlas/mendel-cross.webp',
    rail: 'Geração F1',
    title: ['Segregação', 'na 1ª Lei.'],
    number: '100% Aa',
    unit: 'Uniformidade na geração F1',
    label: 'Polinização cruzada',
    action: 'Ver geração F2',
    diagram: 'Prancha botânica da polinização cruzada entre ervilha púrpura e ervilha branca, originando vagem uniforme na geração F1.',
    text: 'Ao cruzar linhagens puras contrastantes (AA × aa), cada genitor envia apenas um alelo no gameta. Toda a geração F1 nasce heterozigota (Aa) e exibe o fenótipo dominante.',
    detail: 'O alelo recessivo não desaparece nem se mistura: ele permanece intacto no heterozigoto Aa e volta a se segregar na formação dos gametas da F1.',
    anchor: [.78, .28],
    paint: paintMendelCross,
    predict: {
      question: 'Na autofecundação da geração F1 (Aa × Aa) com dominância completa, qual proporção fenotípica surge na F2?',
      options: ['3 dominantes : 1 recessivo', '1 dominante : 1 recessivo'],
      right: 0,
      why: 'A segregação dos alelos produz 1 AA : 2 Aa : 1 aa. Como AA e Aa manifestam o caráter dominante, a proporção fenotípica é 3 : 1.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/mendel-f2.webp',
    rail: 'Geração F2',
    title: ['Proporção', 'na geração F2.'],
    number: '3 : 1',
    unit: '3 dominantes · 1 recessivo',
    label: 'Fenótipo recessivo (aa)',
    action: 'Rever geração F1',
    diagram: 'Prancha botânica da geração F2 exibindo três flores púrpuras dominantes para uma flor branca recessiva.',
    text: 'Na F2 (Aa × Aa), a segregação independente dos dois alelos nos gametas gera 1 AA : 2 Aa : 1 aa — o fenótipo recessivo (aa) reaparece em 1/4 da descendência.',
    detail: 'Na dominância incompleta ou codominância, o heterozigoto Aa se distingue fenotipicamente, transformando a proporção visível em 1 : 2 : 1.',
    anchor: [.77, .73],
    paint: paintMendelF2,
  },
], true);

// Ecologia — Ciclo do nitrogênio (fixação biológica, nitrificação na rizosfera e desnitrificação)
const atmFixLeft: AtlasCurve = [[.22, .08], [.19, .36], [.28, .55], [.43, .65]];
const atmFixRight: AtlasCurve = [[.78, .08], [.80, .38], [.70, .56], [.57, .65]];
const xylemUptake: AtlasCurve = [[.49, .73], [.49, .58], [.50, .45], [.51, .26]];

function paintNitrogenFixation({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const airColor = dark ? blue : '#185b7c';
  const uptakeColor = dark ? amber : '#9e5d10';

  atlasFlow(ctx, atmFixLeft, progress, airColor, still ? 1 : 3, still);
  atlasFlow(ctx, atmFixRight, (progress + .3) % 1, airColor, still ? 1 : 3, still);
  atlasFlow(ctx, xylemUptake, (progress + .5) % 1, uptakeColor, still ? 1 : 2, still);

  highlight(ctx, [.48, .73], salmon, .09, .28 + .22 * pulse);
  markFocusRing(ctx, image, [.48, .73], .062, dark ? salmon : '#9a2f22', still, pulse);
}

const noduleToXylem: AtlasCurve = [[.62, .54], [.47, .46], [.34, .54], [.22, .71]];
const rhizosphereNitrification: AtlasCurve = [[.56, .87], [.75, .83], [.91, .69], [.94, .48]];

const noduleArt = '/visual-assets/biology-atlas/nitrogen-nodule.webp';
const nitrosoRods = piecesNamed(noduleArt, 'nitroso');
const nitratoRods = piecesNamed(noduleArt, 'nitrato');

function paintNitrogenNodule(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Duas etapas, nessa ordem: os bastões laranja (Nitrosomonas, amônio em
  // nitrito) se ativam primeiro, e só depois os azuis (Nitrobacter, nitrito em
  // nitrato), que dependem do nitrito da primeira. Eles só crescem a partir do
  // próprio lugar, como as gotículas do tecido, porque o fundo arenoso
  // pontilhado não se reconstrói sem deixar fantasma.
  const { layout } = drawAtlasPieces(frame, 'reset', amount => Object.fromEntries([
    ...nitrosoRods.map((name, index) => [name, { scale: 1 + .5 * staggered(amount, index, nitrosoRods.length, 0, .55, .25) }]),
    ...nitratoRods.map((name, index) => [name, { scale: 1 + .5 * staggered(amount, index, nitratoRods.length, .45, 1, .25) }]),
  ]));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const fixColor = dark ? salmon : '#9b2e22';
  const nitrifColor = dark ? amber : '#9b5c0c';

  atlasFlow(ctx, noduleToXylem, progress, fixColor, still ? 1 : 3, still);
  atlasFlow(ctx, rhizosphereNitrification, (progress + .25) % 1, nitrifColor, still ? 1 : 3, still);

  highlight(ctx, [.65, .56], salmon, .12, .22 + .18 * pulse);
  highlight(ctx, [.89, .62], amber, .085, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.89, .62], .058, nitrifColor, still, pulse);
  return layout;
}

const denitLeft: AtlasCurve = [[.26, .84], [.17, .64], [.14, .36], [.16, .10]];
const denitRight: AtlasCurve = [[.74, .84], [.83, .64], [.86, .36], [.84, .10]];

function paintNitrogenDenitrification({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const returnColor = dark ? blue : '#165a7e';
  const soilColor = dark ? amber : '#965610';

  atlasFlow(ctx, denitLeft, progress, returnColor, still ? 1 : 3, still);
  atlasFlow(ctx, denitRight, (progress + .25) % 1, returnColor, still ? 1 : 3, still);

  highlight(ctx, [.74, .82], soilColor, .085, .22 + .18 * pulse);
  markFocusRing(ctx, image, [.74, .82], .062, returnColor, still, pulse);
}

export const nitrogenCycleBiology = anatomyChapter('ecologia', 'Ciclo do nitrogênio', 'Transformação', 'o ciclo do nitrogênio', [
  {
    art: '/visual-assets/biology-atlas/nitrogen-soil.webp',
    rail: 'Fixação',
    title: ['Fixação nos', 'nódulos.'],
    number: 'N₂ → NH₃',
    unit: 'Bactérias Rhizobium',
    label: 'Nódulos de Rhizobium',
    action: 'Ver nitrificação',
    diagram: 'Leguminosa em corte de solo com raízes repletas de nódulos de Rhizobium fixando nitrogênio atmosférico.',
    text: 'Plantas não assimilam o N₂ do ar diretamente. Bactérias fixadoras como Rhizobium, em mutualismo nos nódulos de leguminosas, convertem N₂ em amônia (NH₃), aproveitável no solo.',
    detail: 'A rotação de culturas e a adubação verde com leguminosas repõem compostos nitrogenados no solo de forma natural, reduzindo a perda de fertilidade.',
    anchor: [.48, .73],
    paint: paintNitrogenFixation,
    predict: {
      question: 'Qual forma nitrogenada é absorvida com maior facilidade pelas raízes da maioria das plantas após a nitrificação?',
      options: ['Nitrato (NO₃⁻)', 'Gás nitrogênio (N₂)'],
      right: 0,
      why: 'A nitrificação oxida amônio em nitrito (Nitrosomonas) e depois em nitrato (Nitrobacter), principal forma assimilada pelas plantas.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/nitrogen-nodule.webp',
    rail: 'Nitrificação',
    title: ['Nitrificação', 'no solo.'],
    number: 'NH₄⁺ → NO₃⁻',
    unit: 'Nitrosomonas · Nitrobacter',
    label: 'Rizosfera nitrificante',
    action: 'Ver desnitrificação',
    diagram: 'Corte ampliado de raiz com nódulo simbiótico conectado ao xilema e rizosfera com bactérias nitrificantes.',
    text: 'No solo bem aerado, bactérias quimiossintetizantes realizam a nitrificação em duas etapas: nitrosação (amônio em nitrito, por Nitrosomonas) e nitratação (nitrito em nitrato, por Nitrobacter).',
    detail: 'O nitrato (NO₃⁻) entra pelas raízes e sobe pelo xilema para a síntese de aminoácidos, proteínas e ácidos nucleicos que sustentam toda a cadeia alimentar.',
    anchor: [.89, .62],
    paint: paintNitrogenNodule,
  },
  {
    art: '/visual-assets/biology-atlas/nitrogen-soil.webp',
    rail: 'Desnitrificação',
    title: ['Retorno à', 'atmosfera.'],
    number: 'NO₃⁻ → N₂',
    unit: 'Bactérias anaeróbias',
    label: 'Desnitrificação',
    action: 'Rever fixação',
    diagram: 'Perfil de solo liberando gás nitrogênio de volta à atmosfera por desnitrificação em camadas pouco oxigenadas.',
    text: 'Em solos encharcados ou pobres em O₂, bactérias desnitrificantes (como Pseudomonas) usam nitrato na respiração anaeróbia e devolvem N₂ à atmosfera, fechando o ciclo.',
    detail: 'A aeração do solo (aragem e drenagem) reduz a desnitrificação excessiva e preserva o nitrato disponível para as plantas.',
    anchor: [.74, .82],
    paint: paintNitrogenDenitrification,
  },
], true);

// Bioenergética — Fotossíntese (fase fotoquímica nos tilacoides e Ciclo de Calvin no estroma)
const sunlightPath: AtlasCurve = [[.34, .27], [.40, .33], [.43, .41], [.45, .52]];
const waterInputPath: AtlasCurve = [[.16, .83], [.24, .81], [.29, .75], [.39, .71]];
const oxygenOutputPath: AtlasCurve = [[.68, .76], [.74, .80], [.80, .82], [.88, .84]];

function paintPhotosynthesisLight({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const lightColor = dark ? amber : '#b8680a';
  const waterColor = dark ? blue : '#165a8a';
  const o2Color = dark ? salmon : '#a32820';

  atlasFlow(ctx, sunlightPath, progress, lightColor, still ? 1 : 3, still);
  atlasFlow(ctx, waterInputPath, (progress + .2) % 1, waterColor, still ? 1 : 3, still);
  atlasFlow(ctx, oxygenOutputPath, (progress + .55) % 1, o2Color, still ? 1 : 3, still);

  highlight(ctx, [.31, .24], amber, .10, .20 + .16 * pulse);
  highlight(ctx, [.46, .56], amber, .09, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.46, .56], .068, lightColor, still, pulse);
}

const co2InputPath: AtlasCurve = [[.14, .53], [.20, .60], [.27, .62], [.37, .63]];
const stromaToGlucose: AtlasCurve = [[.68, .66], [.74, .61], [.80, .57], [.88, .56]];

function paintPhotosynthesisCalvin({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const co2Color = dark ? salmon : '#972c2a';
  const sugarColor = dark ? '#b8e89e' : '#266939';

  atlasFlow(ctx, co2InputPath, progress, co2Color, still ? 1 : 3, still);
  atlasFlow(ctx, stromaToGlucose, (progress + .45) % 1, sugarColor, still ? 1 : 3, still);

  highlight(ctx, [.46, .81], amber, .09, .22 + .18 * pulse);
  markFocusRing(ctx, image, [.46, .81], .058, sugarColor, still, pulse);
}

export const photosynthesisBiology = anatomyChapter('bioenergetica', 'Fotossíntese e quimiossíntese', 'Etapa', 'o cloroplasto em corte', [
  {
    art: '/visual-assets/photosynthesis-atlas.webp',
    rail: 'Fase clara',
    title: ['Luz e fotólise', 'nos tilacoides.'],
    number: 'H₂O → O₂',
    unit: 'Tilacoides · ATP e NADPH',
    label: 'Tilacoides · fase clara',
    action: 'Ver Ciclo de Calvin',
    diagram: 'Cloroplasto em corte recebendo luz solar e água nos tilacoides para gerar ATP, NADPH e liberar oxigênio.',
    text: 'Na fase fotoquímica, a clorofila nos tilacoides capta a luz solar, promove a fotólise da água (liberando O₂) e produz ATP e NADPH que abastecem a etapa seguinte.',
    detail: 'O O₂ liberado na fotossíntese vem exclusivamente da molécula de água (H₂O), e não do CO₂ — um ponto clássico em provas de Medicina.',
    anchor: [.46, .56],
    paint: paintPhotosynthesisLight,
    predict: {
      question: 'De qual reagente provém o gás oxigênio (O₂) liberado durante a fotossíntese?',
      options: ['Da água (H₂O)', 'Do gás carbônico (CO₂)'],
      right: 0,
      why: 'Na fotólise da água (reação de Hill), nos tilacoides, a quebra da H₂O fornece elétrons para a clorofila e libera O₂.',
    },
  },
  {
    art: '/visual-assets/photosynthesis-atlas.webp',
    rail: 'Ciclo de Calvin',
    title: ['CO₂ fixado', 'no estroma.'],
    number: 'CO₂ → Glicose',
    unit: 'Estroma · fase química',
    label: 'Estroma · Calvin',
    action: 'Rever fase clara',
    diagram: 'Estroma do cloroplasto fixando CO₂ com ATP e NADPH produzidos nos tilacoides para sintetizar compostos orgânicos.',
    text: 'No estroma, o Ciclo de Calvin usa o ATP e o NADPH da fase clara para fixar CO₂ (via enzima Rubisco) e sintetizar glicose. Na quimiossíntese, bactérias fixam CO₂ usando energia de oxidações inorgânicas, sem luz.',
    detail: 'Embora não exija luz diretamente, o Ciclo de Calvin para rapidamente no escuro porque depende do fornecimento contínuo de ATP e NADPH dos tilacoides.',
    anchor: [.46, .81],
    paint: paintPhotosynthesisCalvin,
  },
], true);

// Genética — Sistema ABO (alelos múltiplos, codominância e aglutinação)
function paintAboCodominance({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const aColor = dark ? amber : '#a45d0e';
  const bColor = dark ? blue : '#1c5a82';

  highlight(ctx, [.24, .24], aColor, .14, .14 + .10 * pulse);
  highlight(ctx, [.77, .24], bColor, .14, .14 + .10 * pulse);
  highlight(ctx, [.24, .75], salmon, .16, .20 + .16 * pulse);
  markFocusRing(ctx, image, [.24, .75], .165, dark ? amber : '#9b4a10', still, pulse);
}

const antibodyIncoming: AtlasCurve = [[.95, .50], [.89, .50], [.83, .50], [.77, .50]];
const agglutinationBridges: readonly AtlasPoint[] = [[.29, .34], [.54, .34], [.29, .66], [.54, .66]];

function paintAboAgglutination(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Os anticorpos puxam as hemácias de fora contra a do centro: a junção é a
  // aglutinação. Os anticorpos andam a metade, porque ficam entre duas células.
  const toward = (amount: number, dx: number, dy: number, share = 1) =>
    ({ dx: stage(amount, 0, dx * share), dy: stage(amount, 0, dy * share) });
  const { layout } = drawAtlasPieces(frame, 'reset', amount => ({
    top: toward(amount, 0, .04),
    bottom: toward(amount, 0, -.04),
    left: toward(amount, .034, 0),
    right: toward(amount, -.034, 0),
    abUpperLeft: toward(amount, .017, .02),
    abUpperRight: toward(amount, -.017, .02),
    abLowerLeft: toward(amount, .017, -.02),
    abLowerRight: toward(amount, -.017, -.02),
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const abColor = dark ? blue : '#1b5a82';

  atlasFlow(ctx, antibodyIncoming, progress, abColor, still ? 1 : 2, still);
  agglutinationBridges.forEach((pt, idx) => {
    const wave = .5 + .5 * Math.sin((progress + idx * .25) * Math.PI * 2);
    highlight(ctx, pt, abColor, .065, .20 + .18 * wave);
  });
  markFocusRing(ctx, image, [.54, .34], .075, abColor, still, pulse);
  return layout;
}

export const aboBloodGroupsBiology = anatomyChapter('circulatorio', 'Sistema ABO e alelos múltiplos', 'Fenótipo', 'as hemácias e antígenos', [
  {
    art: '/visual-assets/biology-atlas/abo-codominance.webp',
    rail: 'Antígenos',
    title: ['Codominância', 'na membrana.'],
    number: 'Iᴬ · Iᴮ · i',
    unit: 'Três alelos · quatro tipos',
    label: 'Hemácia AB (IᴬIᴮ)',
    action: 'Ver aglutinação',
    diagram: 'Quatro hemácias exibindo os aglutinogênios de superfície dos tipos A, B, AB (com ambos os antígenos) e O (sem antígenos).',
    text: 'No sistema ABO, três alelos (Iᴬ, Iᴮ e i) determinam os aglutinogênios na membrana das hemácias. Iᴬ e Iᴮ são codominantes entre si (a hemácia AB expressa os dois antígenos) e dominantes sobre i (tipo O, sem antígenos A ou B).',
    detail: 'O plasma produz naturalmente aglutininas contra os antígenos ausentes na própria hemácia: tipo A tem anti-B; tipo B tem anti-A; tipo AB não produz nenhuma; tipo O possui anti-A e anti-B.',
    anchor: [.24, .75],
    paint: paintAboCodominance,
    predict: {
      question: 'Por que hemácias do tipo O são usadas como doadoras de emergência no sistema ABO?',
      options: ['Não têm aglutinogênios A nem B na membrana', 'Não existem anticorpos no plasma de quem recebe'],
      right: 0,
      why: 'Sem antígenos A ou B na superfície, as hemácias O não são aglutinadas pelas aglutininas anti-A ou anti-B do plasma do receptor.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/abo-agglutination.webp',
    rail: 'Aglutinação',
    title: ['Aglutinação', 'das hemácias.'],
    number: 'Antígeno + Ig',
    unit: 'Ligação cruzada · grumos',
    label: 'Ponte de anticorpos',
    action: 'Rever antígenos',
    diagram: 'Hemácias com antígenos de superfície sendo aglutinadas por anticorpos em forma de Y formando grumos.',
    text: 'Em uma transfusão incompatível, as aglutininas do receptor ligam-se aos aglutinogênios das hemácias doadas, formando pontes que aglutinam as células em grumos e podem obstruir capilares.',
    detail: 'No fator Rh, a lógica é diferente: um indivíduo Rh⁻ só produz anti-Rh após sensibilização prévia (transfusão incompatível ou gestação de feto Rh⁺, base da eritroblastose fetal).',
    anchor: [.54, .34],
    paint: paintAboAgglutination,
  },
], true);

// Ecologia — Ciclo do carbono (captura fotossintética, respiração/decomposição e reservatórios fósseis)
const co2CaptureLeft: AtlasCurve = [[.18, .05], [.24, .14], [.31, .22], [.39, .29]];
const co2CaptureRight: AtlasCurve = [[.74, .07], [.67, .15], [.59, .23], [.51, .30]];
const organicToRoots: AtlasCurve = [[.42, .36], [.42, .50], [.42, .63], [.43, .74]];
const organicToHerbivore: AtlasCurve = [[.52, .45], [.62, .48], [.70, .52], [.76, .54]];

function paintCarbonCapture({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const co2Color = dark ? blue : '#185b7c';
  const orgColor = dark ? amber : '#9b5a14';

  atlasFlow(ctx, co2CaptureLeft, progress, co2Color, still ? 1 : 3, still);
  atlasFlow(ctx, co2CaptureRight, (progress + .25) % 1, co2Color, still ? 1 : 3, still);
  atlasFlow(ctx, organicToRoots, (progress + .45) % 1, orgColor, still ? 1 : 2, still);
  atlasFlow(ctx, organicToHerbivore, (progress + .6) % 1, orgColor, still ? 1 : 2, still);

  highlight(ctx, [.44, .26], amber, .10, .18 + .16 * pulse);
  markFocusRing(ctx, image, [.44, .26], .075, dark ? '#b8e89e' : '#266939', still, pulse);
}

const respDeer: AtlasCurve = [[.82, .47], [.85, .36], [.87, .22], [.88, .08]];
const respDecomposers: AtlasCurve = [[.55, .60], [.62, .45], [.68, .28], [.72, .10]];
const respRoots: AtlasCurve = [[.34, .74], [.27, .58], [.22, .38], [.19, .14]];

function paintCarbonRespiration({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const releaseColor = dark ? salmon : '#9a2f22';

  atlasFlow(ctx, respDeer, progress, releaseColor, still ? 1 : 3, still);
  atlasFlow(ctx, respDecomposers, (progress + .3) % 1, releaseColor, still ? 1 : 3, still);
  atlasFlow(ctx, respRoots, (progress + .6) % 1, releaseColor, still ? 1 : 2, still);

  highlight(ctx, [.54, .62], amber, .08, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.54, .62], .058, releaseColor, still, pulse);
}

const fossilExtraction: AtlasCurve = [[.73, .69], [.79, .54], [.83, .39], [.84, .25]];
const chimneyPlume: AtlasCurve = [[.84, .23], [.86, .16], [.88, .10], [.91, .04]];
const oceanSink: AtlasCurve = [[.20, .35], [.22, .48], [.24, .60], [.26, .73]];

function paintCarbonFossil({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const emitColor = dark ? salmon : '#982c22';
  const oceanColor = dark ? blue : '#185c80';

  atlasFlow(ctx, fossilExtraction, progress, emitColor, still ? 1 : 3, still);
  atlasFlow(ctx, chimneyPlume, (progress + .4) % 1, emitColor, still ? 1 : 2, still);
  atlasFlow(ctx, oceanSink, (progress + .2) % 1, oceanColor, still ? 1 : 3, still);

  highlight(ctx, [.73, .69], amber, .09, .20 + .16 * pulse);
  markFocusRing(ctx, image, [.73, .69], .068, emitColor, still, pulse);
}

export const carbonCycleBiology = anatomyChapter('ecologia', 'Ciclo do carbono', 'Fluxo', 'os reservatórios de carbono', [
  {
    art: '/visual-assets/biology-atlas/carbon-biosphere.webp',
    rail: 'Captura',
    title: ['CO₂ fixado', 'na biomassa.'],
    number: 'CO₂ → Orgânico',
    unit: 'Fotossíntese · produtores',
    label: 'Captura na copa',
    action: 'Ver respiração',
    diagram: 'Ecossistema florestal em corte capturando CO₂ atmosférico pela copa e transferindo carbono orgânico para raízes e herbívoros.',
    text: 'Produtores (plantas, algas e cianobactérias) retiram CO₂ da atmosfera pela fotossíntese e o incorporam em moléculas orgânicas, transferindo carbono ao longo das cadeias alimentares.',
    detail: 'Parte da matéria orgânica soterrada em condições anóxicas ao longo de milhões de anos forma reservatórios geológicos de longo prazo, como carvão mineral e petróleo.',
    anchor: [.44, .26],
    paint: paintCarbonCapture,
    predict: {
      question: 'Por que a queima de combustíveis fósseis desequilibra o ciclo do carbono em escala climática?',
      options: ['Libera rapidamente carbono estocado há milhões de anos', 'Impede a respiração celular nos produtores'],
      right: 0,
      why: 'O ciclo biológico (fotossíntese e respiração) oscila em anos; a queima fóssil injeta na atmosfera carbono que estava retirado de circulação em escalas geológicas.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/carbon-biosphere.webp',
    rail: 'Respiração',
    title: ['Retorno pela', 'decomposição.'],
    number: 'Orgânico → CO₂',
    unit: 'Respiração · decompositores',
    label: 'Decomposição no solo',
    action: 'Ver reservatórios',
    diagram: 'Fluxo de retorno do carbono à atmosfera pela respiração de animais, plantas e decomposição fúngica no solo.',
    text: 'Produtores, consumidores e decompositores oxidam compostos orgânicos na respiração celular e na decomposição, devolvendo CO₂ à atmosfera em um ciclo biológico contínuo.',
    detail: 'No solo, fungos e bactérias decompositoras fecham o ciclo da matéria morta; sem eles, o carbono ficaria retido na serrapilheira sem retornar aos produtores.',
    anchor: [.54, .62],
    paint: paintCarbonRespiration,
  },
  {
    art: '/visual-assets/biology-atlas/carbon-ocean-fossil.webp',
    rail: 'Reservatórios',
    title: ['Oceanos e', 'queima fóssil.'],
    number: 'Fósseis → CO₂',
    unit: 'Acidificação · efeito estufa',
    label: 'Camadas fósseis',
    action: 'Rever captura',
    diagram: 'Corte costeiro mostrando absorção de CO₂ no oceano (fitoplâncton e conchas carbonáticas) e liberação rápida pela queima de camadas fósseis.',
    text: 'Os oceanos absorvem parte do CO₂ excedente (formando ácido carbônico e reduzindo o pH marinho), enquanto a queima de carvão e petróleo transfere carbono fóssil rapidamente para a atmosfera.',
    detail: 'A acidificação oceânica reduz a disponibilidade de íons carbonato (CO₃²⁻), prejudicando a calcificação de corais, moluscos e organismos planctônicos.',
    anchor: [.73, .69],
    paint: paintCarbonFossil,
  },
], true);

// Ecologia — Eutrofização e fluxo de energia (lago equilibrado vs floração e hipóxia)
const lakeSunLeft: AtlasCurve = [[.42, .16], [.39, .32], [.37, .48], [.35, .64]];
const lakeSunRight: AtlasCurve = [[.56, .16], [.60, .32], [.64, .48], [.68, .62]];
const lakeO2Left: AtlasCurve = [[.32, .64], [.31, .50], [.30, .36], [.29, .22]];
const lakeO2Right: AtlasCurve = [[.69, .62], [.70, .48], [.71, .35], [.72, .22]];

function paintClearLake({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const sunColor = dark ? amber : '#b56c0e';
  const o2Color = dark ? blue : '#185c82';

  atlasFlow(ctx, lakeSunLeft, progress, sunColor, still ? 1 : 2, still);
  atlasFlow(ctx, lakeSunRight, (progress + .2) % 1, sunColor, still ? 1 : 2, still);
  atlasFlow(ctx, lakeO2Left, (progress + .4) % 1, o2Color, still ? 1 : 3, still);
  atlasFlow(ctx, lakeO2Right, (progress + .65) % 1, o2Color, still ? 1 : 3, still);

  highlight(ctx, [.34, .66], dark ? '#b8e89e' : '#266939', .09, .18 + .16 * pulse);
  markFocusRing(ctx, image, [.34, .66], .068, o2Color, still, pulse);
}

const runoffLeft: AtlasCurve = [[.11, .16], [.22, .20], [.34, .23], [.46, .26]];
const runoffRight: AtlasCurve = [[.88, .19], [.76, .22], [.64, .24], [.52, .26]];
const benthicDecay: AtlasCurve = [[.54, .76], [.53, .66], [.52, .56], [.51, .47]];

function paintEutrophicLake({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const nutrientColor = dark ? amber : '#a35d0c';
  const hypoxiaColor = dark ? salmon : '#9a2f22';

  atlasFlow(ctx, runoffLeft, progress, nutrientColor, still ? 1 : 3, still);
  atlasFlow(ctx, runoffRight, (progress + .25) % 1, nutrientColor, still ? 1 : 3, still);
  atlasFlow(ctx, benthicDecay, (progress + .5) % 1, hypoxiaColor, still ? 1 : 2, still);

  highlight(ctx, [.48, .26], dark ? '#c2dc8c' : '#4a6b22', .12, .20 + .16 * pulse);
  highlight(ctx, [.54, .68], hypoxiaColor, .11, .18 + .16 * pulse);
  markFocusRing(ctx, image, [.48, .26], .078, nutrientColor, still, pulse);
}

export const eutrophicationBiology = anatomyChapter('ecologia', 'Eutrofização e fluxo de energia', 'Oxigênio', 'o ecossistema aquático', [
  {
    art: '/visual-assets/biology-atlas/eutrophication-clear.webp',
    rail: 'Equilíbrio',
    title: ['Luz e O₂', 'em água limpa.'],
    number: 'O₂ alto',
    unit: 'Água transparente · DBO baixa',
    label: 'Macrófitas submersas',
    action: 'Ver eutrofização',
    diagram: 'Corte de lago oligotrófico transparente com luz atingindo plantas submersas, bolhas de oxigênio e peixes em equilíbrio.',
    text: 'Em um corpo d’água equilibrado (oligotrófico), a baixa carga de nutrientes mantém a água transparente: a luz alcança o fundo, plantas submersas realizam fotossíntese e o oxigênio dissolvido permanece alto.',
    detail: 'Com pouca matéria orgânica em excesso, a demanda bioquímica de oxigênio (DBO) pelos decompositores aeróbios é baixa, sustentando peixes e toda a cadeia trófica.',
    anchor: [.34, .66],
    paint: paintClearLake,
    predict: {
      question: 'Na eutrofização, qual processo consome diretamente a maior parte do O₂ dissolvido e causa a mortandade de peixes?',
      options: ['Proliferação de bactérias decompositoras aeróbias', 'Fotossíntese das algas na superfície'],
      right: 0,
      why: 'O excesso de algas morre e afunda; a decomposição aeróbia dessa biomassa eleva drasticamente a DBO e esgota o O₂ dissolvido na água.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/eutrophication-bloom.webp',
    rail: 'Eutrofização',
    title: ['Floração e', 'queda de O₂.'],
    number: 'DBO ↑ · O₂ ↓',
    unit: 'Excesso de N e P · hipóxia',
    label: 'Floração de algas',
    action: 'Rever equilíbrio',
    diagram: 'Corte de lago eutrofizado coberto por tapete denso de algas bloqueando a luz, água turva, decomposição no fundo e hipóxia.',
    text: 'O despejo de esgoto ou fertilizantes ricos em nitrogênio e fósforo dispara a floração de algas e cianobactérias na superfície. A turbidez bloqueia a luz, mata plantas submersas e multiplica decompositores aeróbios, esgotando o O₂.',
    detail: 'Após a exaustão do oxigênio (anóxia), predominam bactérias anaeróbias que liberam gases como H₂S e metano, agravando a degradação do ecossistema aquático.',
    anchor: [.48, .26],
    paint: paintEutrophicLake,
  },
], true);

// Genética — Segunda Lei de Mendel (segregação independente e cruzamento di-híbrido 9:3:3:1)
const mendel2PullUpperLeft: AtlasCurve = [[.35, .31], [.24, .38], [.14, .44], [.06, .49]];
const mendel2PullUpperRight: AtlasCurve = [[.66, .31], [.76, .38], [.86, .44], [.94, .49]];
const mendel2PullLowerLeft: AtlasCurve = [[.36, .77], [.26, .68], [.16, .59], [.06, .51]];
const mendel2PullLowerRight: AtlasCurve = [[.65, .77], [.75, .68], [.85, .59], [.94, .51]];

function paintMendel2Assortment(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Os homólogos de cada par começam juntos no equador e vão para polos
  // opostos. A cada volta o par menor troca de lado: o verde segue ora com o
  // vermelho, ora com o azul. É a segregação independente acontecendo, não
  // descrita (1 : 1 : 1 : 1).
  const swap = .26;
  const { follow, layout } = drawAtlasPieces(frame, 'reset', (amount, loop) => {
    const crossed = loop % 2 === 1 ? swap : 0;
    return {
      red: { dx: stage(amount, .035, -.06) },
      blue: { dx: stage(amount, -.035, .06) },
      green: { dx: crossed + stage(amount, .035, -.06) * (crossed ? -1 : 1) },
      brown: { dx: -crossed + stage(amount, -.035, .06) * (crossed ? -1 : 1) },
    };
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const pairAColor = dark ? amber : '#a45d0e';
  const pairBColor = dark ? blue : '#1c5a82';

  atlasFlow(ctx, mendel2PullUpperLeft, progress, pairAColor, still ? 1 : 2, still);
  atlasFlow(ctx, mendel2PullUpperRight, (progress + .15) % 1, pairAColor, still ? 1 : 2, still);
  atlasFlow(ctx, mendel2PullLowerLeft, (progress + .45) % 1, pairBColor, still ? 1 : 2, still);
  atlasFlow(ctx, mendel2PullLowerRight, (progress + .6) % 1, pairBColor, still ? 1 : 2, still);

  highlight(ctx, follow('red', [.37, .49]), pairAColor, .09, .16 + .14 * pulse);
  highlight(ctx, follow('green', [.38, .77]), pairBColor, .10, .20 + .16 * pulse);
  markFocusRing(ctx, image, follow('green', [.38, .77]), .095, pairBColor, still, pulse);
  return layout;
}

function paintMendel2Dihybrid({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const yellowColor = dark ? amber : '#9b5a0a';
  const greenColor = dark ? '#b8e89e' : '#266939';

  highlight(ctx, [.10, .12], yellowColor, .09, .14 + .10 * pulse);
  highlight(ctx, [.38, .38], yellowColor, .09, .14 + .10 * pulse);
  highlight(ctx, [.64, .63], greenColor, .09, .16 + .12 * pulse);
  highlight(ctx, [.91, .89], greenColor, .11, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.91, .89], .095, greenColor, still, pulse);
}

export const mendelSecondLawBiology = anatomyChapter('genetica', 'Segunda Lei de Mendel', 'Segregação', 'os pares de cromossomos e ervilhas', [
  {
    art: '/visual-assets/biology-atlas/mendel2-assortment.webp',
    rail: 'Meiose I',
    title: ['Pares livres', 'na meiose I.'],
    number: '1 : 1 : 1 : 1',
    unit: 'Quatro tipos de gametas',
    label: 'Par independente',
    action: 'Ver proporção 9:3:3:1',
    diagram: 'Dois pares distintos de cromossomos homólogos alinhados na metáfase I, cada par segregando-se independentemente para os polos.',
    text: 'Genes situados em pares de cromossomos não homólogos separam-se de forma independente na meiose I. Um duplo heterozigoto (VvRr) forma quatro gametas equiprováveis: VR, Vr, vR e vr.',
    detail: 'Essa segregação independente explica por que podemos decompor o cruzamento di-híbrido em dois cruzamentos da 1ª Lei e multiplicar as probabilidades de cada característica.',
    anchor: [.38, .77],
    paint: paintMendel2Assortment,
    predict: {
      question: 'Qual condição é indispensável para que um duplo heterozigoto AaBb produza gametas na proporção 1 : 1 : 1 : 1?',
      options: ['Os genes A e B estarem em pares de cromossomos diferentes', 'Os alelos A e B apresentarem codominância completa'],
      right: 0,
      why: 'A segregação independente ocorre quando os loci estão em cromossomos não homólogos (ou suficientemente distantes para recombinação de 50%).',
    },
  },
  {
    art: '/visual-assets/biology-atlas/mendel2-dihybrid.webp',
    rail: 'Di-híbrido F2',
    title: ['Quatro tipos', 'na geração F2.'],
    number: '9 : 3 : 3 : 1',
    unit: 'Amarela/verde · lisa/rugosa',
    label: 'Duplo recessivo (vvrr)',
    action: 'Rever meiose I',
    diagram: 'Matriz 4×4 de 16 ervilhas no cruzamento di-híbrido: 9 amarelas lisas, 3 amarelas rugosas, 3 verdes lisas e 1 verde rugosa.',
    text: 'Cruzando dois di-híbridos (VvRr × VvRr), os quatro tipos de gametas recombinam-se em 16 possibilidades: 9 amarelas lisas, 3 amarelas rugosas, 3 verdes lisas e apenas 1/16 verde rugosa (vvrr).',
    detail: 'Na prova, evite montar todo o quadro de Punnett: calcule cada característica isolada (3/4 × 3/4 = 9/16; 1/4 × 1/4 = 1/16) sempre que os genes forem independentes.',
    anchor: [.91, .89],
    paint: paintMendel2Dihybrid,
  },
], true);

// Genética — Herança Sexual (cromossomos X e Y, hemizigose e transmissão ligada ao X)
function paintSexLinkedXY(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // O Y vem parear com o X pelas pontas claras (região pseudoautossômica) e
  // volta. O vaivém é o próprio fenômeno da meiose masculina, por isso não
  // dissolve como a separação das cromátides.
  const { follow, layout } = drawAtlasPieces(frame, 'return', amount => ({
    y: { dx: stage(amount, 0, -.375) },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const xLocusColor = dark ? amber : '#a45d0e';
  const parColor = dark ? blue : '#1c5a82';
  const sryColor = dark ? salmon : '#9a2f22';

  highlight(ctx, [.17, .06], parColor, .07, .16 + .12 * pulse);
  highlight(ctx, follow('y', [.85, .06]), parColor, .06, .16 + .12 * pulse);
  highlight(ctx, follow('y', [.85, .12]), sryColor, .07, .18 + .14 * pulse);
  highlight(ctx, [.18, .72], xLocusColor, .12, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.18, .72], .115, xLocusColor, still, pulse);
  return layout;
}

const carrierXToSon: AtlasCurve = [[.28, .44], [.44, .54], [.64, .63], [.81, .73]];
const paternalYToSon: AtlasCurve = [[.78, .31], [.82, .45], [.85, .58], [.88, .71]];

function paintSexLinkedTransmission(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Os espermatozoides nadam em direção ao ovócito e os quatro filhos surgem
  // um a um: cada combinação nasce da junção de um gameta de cada lado.
  const swim = Math.sin(progress * Math.PI * 8);
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => {
    const child = (index: number) => ({
      scale: stage(amount, .6, 1, .3 + index * .14, .5 + index * .14),
      opacity: stage(amount, 0, 1, .3 + index * .14, .46 + index * .14),
    });
    return {
      spermX: { dx: stage(amount, 0, -.09, 0, .45), rotate: still ? 0 : .035 * swim, pivot: [.62, .06] },
      spermY: { dx: stage(amount, 0, -.09, 0, .45), rotate: still ? 0 : -.035 * swim, pivot: [.83, .06] },
      child1: child(0),
      child2: child(1),
      child3: child(2),
      child4: child(3),
    };
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const xCarrierColor = dark ? amber : '#a45d0e';
  const yColor = dark ? salmon : '#9a2f22';

  atlasFlow(ctx, carrierXToSon, progress, xCarrierColor, still ? 1 : 3, still);
  atlasFlow(ctx, paternalYToSon, (progress + .3) % 1, yColor, still ? 1 : 2, still);

  highlight(ctx, [.28, .38], xCarrierColor, .09, .18 + .14 * pulse);
  highlight(ctx, follow('child4', [.86, .80]), xCarrierColor, .13, .22 + .18 * pulse);
  markFocusRing(ctx, image, follow('child4', [.86, .80]), .12, xCarrierColor, still, pulse);
  return layout;
}

export const sexLinkedBiology = anatomyChapter('genetica', 'Herança Sexual', 'Cromossomos', 'os cromossomos X e Y', [
  {
    art: '/visual-assets/biology-atlas/sex-linked-xy.webp',
    rail: 'Par X e Y',
    title: ['Um X sem par', 'no homem XY.'],
    number: 'XY · hemizigoto',
    unit: 'Região exclusiva do X · SRY no Y',
    label: 'Região exclusiva do X',
    action: 'Ver transmissão',
    diagram: 'Comparação entre o cromossomo X humano, longo e rico em genes não homólogos, e o cromossomo Y muito menor com a região SRY.',
    text: 'O cromossomo X é muito maior que o Y e carrega centenas de genes sem correspondente no Y. Por ser hemizigoto (apenas um X), o homem expressa qualquer alelo recessivo ligado ao X, como no daltonismo e na hemofilia.',
    detail: 'As pontas claras no topo formam a pequena região pseudoautossômica homóloga; abaixo dela, no Y, fica a região exclusiva com o gene SRY (herança holândrica, passada apenas de pai para filho).',
    anchor: [.18, .72],
    // Parado, o par fica como o desenho o mostra: separado, o Y pequeno ao lado.
    snapshot: 0,
    paint: paintSexLinkedXY,
    predict: {
      question: 'Um homem daltônico (herança recessiva ligada ao X) transmite o alelo do daltonismo para quais filhos?',
      options: ['Para todas as filhas e nenhum filho homem', 'Para metade dos filhos homens e metade das filhas'],
      right: 0,
      why: 'O pai envia seu cromossomo Y aos filhos homens e seu único cromossomo X (com o alelo) a 100% das filhas.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/sex-linked-inheritance.webp',
    rail: 'Transmissão',
    title: ['Portadora', 'e filho XY.'],
    number: '50% dos filhos XY',
    unit: 'Mãe XᴬXᵃ × Pai XᴬY',
    label: 'Filho XY afetado',
    action: 'Rever par X e Y',
    diagram: 'Ovócito de mãe portadora (XᴬXᵃ) e espermatozoides X ou Y paternos originando filhas XX (normal e portadora) e filhos XY (normal e afetado).',
    text: 'No cruzamento entre mãe portadora (XᴬXᵃ) e pai normal (XᴬY), nenhuma filha manifesta a condição, mas 50% dos filhos homens herdam o X com o alelo recessivo (faixa dourada) junto ao Y e expressam o fenótipo.',
    detail: 'Em questões de Medicina, atenção à pergunta: a chance de nascer um filho afetado no total da prole é 1/4 (25%), mas, sabendo que é menino (XY), a probabilidade sobe para 1/2 (50%).',
    anchor: [.86, .80],
    paint: paintSexLinkedTransmission,
  },
], true);

// Genética — Ligação Gênica (genes ligados sem permuta e crossing-over com mapa genético)
const linkagePullLeft: AtlasCurve = [[.35, .35], [.26, .33], [.18, .31], [.10, .28]];
const linkagePullRight: AtlasCurve = [[.66, .35], [.75, .33], [.83, .31], [.91, .28]];

function paintLinkageCoupled(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Os homólogos se separam inteiros, cada um levando as duas faixas: os genes
  // ligados viajam juntos porque estão no mesmo cromossomo.
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => ({
    red: { dx: stage(amount, .05, -.04) },
    blue: { dx: stage(amount, -.05, .04) },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const locusColor = dark ? amber : '#a45d0e';
  const spindleColor = dark ? blue : '#1c5a82';

  atlasFlow(ctx, linkagePullLeft, progress, locusColor, still ? 1 : 2, still);
  atlasFlow(ctx, linkagePullRight, (progress + .35) % 1, spindleColor, still ? 1 : 2, still);

  highlight(ctx, follow('red', [.36, .75]), locusColor, .12, .22 + .16 * pulse);
  highlight(ctx, follow('blue', [.65, .75]), spindleColor, .11, .16 + .12 * pulse);
  markFocusRing(ctx, image, follow('red', [.36, .75]), .105, locusColor, still, pulse);
  return layout;
}

const chiasmaRedToBlue: AtlasCurve = [[.36, .34], [.45, .46], [.59, .62], [.62, .88]];
const chiasmaBlueToRed: AtlasCurve = [[.65, .34], [.56, .46], [.42, .62], [.38, .88]];

function paintLinkageRecombination({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const swapGold = dark ? amber : '#a45d0e';
  const swapBlue = dark ? blue : '#1c5a82';

  atlasFlow(ctx, chiasmaRedToBlue, progress, swapGold, still ? 1 : 3, still);
  atlasFlow(ctx, chiasmaBlueToRed, (progress + .45) % 1, swapBlue, still ? 1 : 3, still);

  highlight(ctx, [.50, .52], swapGold, .14, .24 + .18 * pulse);
  highlight(ctx, [.38, .89], swapGold, .09, .18 + .14 * pulse);
  highlight(ctx, [.62, .89], swapBlue, .09, .18 + .14 * pulse);
  markFocusRing(ctx, image, [.50, .52], .14, swapGold, still, pulse);
}

export const geneticLinkageBiology = anatomyChapter('genetica', 'Ligação Gênica', 'Linkage', 'os cromossomos homólogos', [
  {
    art: '/visual-assets/biology-atlas/linkage-coupled.webp',
    rail: 'Sem permuta',
    title: ['Genes juntos', 'no mesmo par.'],
    number: '50% · 50%',
    unit: 'Só gametas parentais',
    label: 'Loci próximos (cis)',
    action: 'Ver crossing-over',
    diagram: 'Par de cromossomos homólogos paralelos com dois loci muito próximos no mesmo braço migrando juntos sem crossing-over.',
    text: 'Quando dois genes ocupam loci próximos no mesmo cromossomo, tendem a ser herdados em bloco (ligação gênica). Sem permutação, um heterozigoto AB/ab forma apenas dois tipos de gametas parentais (50% AB e 50% ab).',
    detail: 'Em cruzamentos-teste, o desvio da proporção 1 : 1 : 1 : 1 (com duas classes muito maiores e duas menores, ou apenas duas) denuncia que os genes estão ligados no mesmo cromossomo.',
    anchor: [.36, .75],
    paint: paintLinkageCoupled,
    predict: {
      question: 'Num cruzamento-teste de AaBb (em cis, AB/ab) com 16% de recombinação, qual é a distância genética entre os genes A e B?',
      options: ['16 unidades de recombinação (16 cM)', '8 unidades de recombinação (8 cM)'],
      right: 0,
      why: 'A distância em centimorgans (UR) corresponde à soma das duas classes recombinantes minoritárias (8% Ab + 8% aB = 16 UR).',
    },
  },
  {
    art: '/visual-assets/biology-atlas/linkage-recombination.webp',
    rail: 'Recombinação',
    title: ['Quiasma e', 'recombinação.'],
    number: 'UR ≤ 50%',
    unit: 'Parentais > recombinantes',
    label: 'Quiasma (permuta)',
    action: 'Rever genes ligados',
    diagram: 'Par de homólogos formando quiasma entre dois loci distantes, gerando duas cromátides externas parentais intactas e duas internas recombinantes.',
    text: 'Se ocorre crossing-over no paquíteno entre os dois loci, as cromátides internas trocam segmentos formando gametas recombinantes (Ab e aB), enquanto as externas permanecem parentais (AB e ab) em maior proporção.',
    detail: 'Quanto maior a distância física entre dois genes no cromossomo, maior a chance de permuta entre eles — mas a taxa de recombinação nunca ultrapassa 50%, limite em que já equivale à segregação independente.',
    anchor: [.50, .52],
    paint: paintLinkageRecombination,
  },
], true);

// Ecologia — Biomagnificação (bioacumulação em tecido adiposo e amplificação ×10 por nível trófico)
const bioaccumEntry: AtlasCurve = [[.08, .55], [.20, .55], [.34, .61], [.49, .66]];
const bioaccumGill: AtlasCurve = [[.14, .46], [.21, .52], [.34, .58], [.47, .64]];

const tissueArt = '/visual-assets/biology-atlas/biomagnification-tissue.webp';
const tissueDrops = piecesNamed(tissueArt, 'drop');

function paintBiomagnificationTissue(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Bioacumulação: as gotículas de poluente incham uma a uma ao longo da vida
  // do peixe, porque entra mais do que sai. Elas só crescem a partir do próprio
  // lugar, então cobrem sempre a cópia parada da ilustração.
  const { layout } = drawAtlasPieces(frame, 'reset', amount => Object.fromEntries(tissueDrops.map((name, index) =>
    [name, { scale: 1 + .45 * staggered(amount, index, tissueDrops.length, 0, 1, .35) }])));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const toxinColor = dark ? salmon : '#a32820';
  const fatColor = dark ? amber : '#a45d0e';

  atlasFlow(ctx, bioaccumEntry, progress, toxinColor, still ? 1 : 3, still);
  atlasFlow(ctx, bioaccumGill, (progress + .4) % 1, fatColor, still ? 1 : 2, still);

  highlight(ctx, [.22, .56], salmon, .09, .14 + .12 * pulse);
  highlight(ctx, [.50, .66], toxinColor, .14, .22 + .18 * pulse);
  markFocusRing(ctx, image, [.50, .66], .11, toxinColor, still, pulse);
  return layout;
}

const trophicAscentLeft: AtlasCurve = [[.36, .87], [.39, .68], [.44, .48], [.48, .25]];
const trophicAscentRight: AtlasCurve = [[.62, .87], [.58, .68], [.53, .48], [.50, .25]];

function paintBiomagnificationChain(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Cada nível é comido pelo de cima: os peixes pequenos sobem e somem no
  // peixe predador, e ele na ave. A presa entra inteira, com o poluente dela,
  // e é isso que a concentração crescente da cadeia conta.
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => {
    const prey = stage(amount, 0, 1, 0, .5), predator = stage(amount, 0, 1, .5, 1);
    return {
      smallFish: { dy: -.19 * prey, scale: 1 - .55 * prey, opacity: 1 - stage(amount, 0, 1, .32, .5) },
      bigFish: { dy: -.27 * predator, scale: 1 - .55 * predator, opacity: 1 - stage(amount, 0, 1, .82, 1) },
    };
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const toxinColor = dark ? salmon : '#a32820';
  const planktonColor = dark ? '#b8e89e' : '#266939';

  atlasFlow(ctx, trophicAscentLeft, progress, toxinColor, still ? 1 : 3, still);
  atlasFlow(ctx, trophicAscentRight, (progress + .35) % 1, toxinColor, still ? 1 : 3, still);

  highlight(ctx, [.48, .88], planktonColor, .10, .12 + .08 * pulse);
  highlight(ctx, follow('bigFish', [.49, .48]), toxinColor, .12, .18 + .14 * pulse);
  highlight(ctx, [.49, .24], toxinColor, .11, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.49, .24], .095, toxinColor, still, pulse);
  return layout;
}

export const biomagnificationBiology = anatomyChapter('ecologia', 'Biomagnificação', 'Poluente', 'a cadeia trófica', [
  {
    art: '/visual-assets/biology-atlas/biomagnification-tissue.webp',
    rail: 'Bioacumulação',
    title: ['Retenção na', 'gordura.'],
    number: 'Absorção > saída',
    unit: 'Lipossolúvel · persistente',
    label: 'Tecido adiposo',
    action: 'Ver cadeia trófica',
    diagram: 'Corte anatômico de peixe mostrando brânquias, vísceras e tecido adiposo acumulando gotículas de poluente lipossolúvel.',
    text: 'Na bioacumulação, um organismo absorve um poluente lipossolúvel e persistente (como metilmercúrio ou DDT) mais rápido do que consegue excretá-lo, retendo-o no tecido adiposo e no fígado ao longo da vida.',
    detail: 'Substâncias hidrossolúveis (como sais minerais ou nitratos) são filtradas e excretadas na urina; apenas compostos lipossolúveis e não biodegradáveis se acumulam nos tecidos.',
    anchor: [.50, .66],
    paint: paintBiomagnificationTissue,
    predict: {
      question: 'Por que nitratos e fosfatos causam eutrofização, mas não sofrem biomagnificação ao longo da cadeia alimentar?',
      options: ['Porque são hidrossolúveis e assimilados/excretados sem se acumular na gordura', 'Porque são destruídos pela fotossíntese antes de atingir os peixes'],
      right: 0,
      why: 'Para biomagnificar, a substância precisa ser lipossolúvel, persistente e de baixa excreção — caso do metilmercúrio e dos organoclorados, não de sais solúveis.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/biomagnification-chain.webp',
    rail: 'Magnificação',
    title: ['Salto de 10×', 'por nível.'],
    number: '×10 por nível',
    unit: 'Energia ↓ · poluente ↑',
    label: 'Predador de topo',
    action: 'Rever bioacumulação',
    diagram: 'Quatro níveis tróficos empilhados (plâncton, peixes pequenos, peixe predador e ave piscívora) com concentração crescente de poluente.',
    text: 'Como só ~10% da energia passa de um nível trófico ao seguinte, cada consumidor ingere muita biomassa do nível inferior e retém quase todo o poluente: a energia cai, mas a concentração do tóxico multiplica-se até o topo.',
    detail: 'Bioacumulação ocorre dentro de um único indivíduo ao longo do tempo; biomagnificação (magnificação trófica) é o aumento da concentração entre níveis sucessivos da cadeia.',
    anchor: [.49, .24],
    paint: paintBiomagnificationChain,
    // Parada (movimento reduzido), a cena mostra o começo do ciclo: no meio ou
    // no fim, os peixes já foram comidos e a cadeia perderia dois níveis.
    snapshot: 0,
  },
], true);

// Ecologia — Sucessão Ecológica (pioneiras em rocha nua e floresta em clímax)
const lichenWeatherLeft: AtlasCurve = [[.26, .28], [.34, .32], [.41, .36], [.46, .40]];
const lichenWeatherRight: AtlasCurve = [[.74, .36], [.66, .37], [.58, .38], [.51, .41]];

const pioneerArt = '/visual-assets/biology-atlas/succession-pioneer.webp';
const pioneerWaves = [
  { names: piecesNamed(pioneerArt, 'lichen'), start: 0 },
  { names: piecesNamed(pioneerArt, 'pale'), start: .25 },
  { names: piecesNamed(pioneerArt, 'moss'), start: .55 },
];

function paintSuccessionPioneer(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Sucessão primária em ordem: a rocha começa nua, os liquens crostosos
  // colonizam primeiro, os foliosos depois, e só sobre o solo que eles formam
  // o musgo se instala.
  let mossShown = 0;
  const { layout } = drawAtlasPieces(frame, 'reset', amount => {
    const moves: Record<string, PieceMove> = {};
    for (const { names, start } of pioneerWaves) {
      names.forEach((name, index) => {
        const shown = staggered(amount, index, names.length, start, start + .45, .2);
        moves[name] = { scale: .35 + .65 * shown, opacity: shown };
      });
    }
    mossShown = Math.max(mossShown, stage(amount, 0, 1, .7, 1));
    return moves;
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const lichenColor = dark ? amber : '#a45d0e';
  const mossColor = dark ? '#b8e89e' : '#266939';

  atlasFlow(ctx, lichenWeatherLeft, progress, lichenColor, still ? 1 : 2, still);
  atlasFlow(ctx, lichenWeatherRight, (progress + .45) % 1, mossColor, still ? 1 : 2, still);

  highlight(ctx, [.34, .29], lichenColor, .11, .22 + .16 * pulse);
  highlight(ctx, [.55, .36], mossColor, .10, (.18 + .14 * pulse) * mossShown);
  markFocusRing(ctx, image, [.34, .29], .095, lichenColor, still, pulse);
  return layout;
}

const climaxRootCycle: AtlasCurve = [[.46, .84], [.36, .72], [.29, .54], [.27, .32]];
const climaxLitterCycle: AtlasCurve = [[.68, .28], [.66, .42], [.62, .54], [.57, .62]];

function paintSuccessionClimax(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Decomposição: o tronco caído se desfaz rente ao chão e deixa húmus no
  // lugar, o retorno da biomassa ao solo que sustenta o equilíbrio do clímax.
  const { layout } = drawAtlasPieces(frame, 'reset', amount => ({
    log: { scale: stage(amount, 1, .9, .1, .9), opacity: 1 - stage(amount, 0, 1, .1, .9), pivot: [.57, .68] },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const canopyColor = dark ? '#b8e89e' : '#266939';
  const humusColor = dark ? amber : '#9b5a0a';

  atlasFlow(ctx, climaxRootCycle, progress, canopyColor, still ? 1 : 3, still);
  atlasFlow(ctx, climaxLitterCycle, (progress + .5) % 1, humusColor, still ? 1 : 2, still);

  highlight(ctx, [.58, .62], humusColor, .11, .20 + .16 * pulse);
  highlight(ctx, [.50, .24], canopyColor, .12, .14 + .12 * pulse);
  markFocusRing(ctx, image, [.58, .62], .095, canopyColor, still, pulse);
  return layout;
}

export const ecologicalSuccessionBiology = anatomyChapter('ecologia', 'Sucessão ecológica', 'Comunidade', 'o bloco de sucessão', [
  {
    art: '/visual-assets/biology-atlas/succession-pioneer.webp',
    rail: 'Pioneira',
    title: ['Pioneiras', 'na rocha nua.'],
    number: 'Rocha → solo',
    unit: 'Liquens · musgos · PL alta',
    label: 'Liquens pioneiros',
    action: 'Ver comunidade clímax',
    diagram: 'Bloco de rocha basáltica nua colonizado por liquens crostosos, musgos e gramíneas pioneiras formando o primeiro solo.',
    text: 'Na sucessão primária, espécies pioneiras resistentes — como liquens e musgos — colonizam substrato estéril sem solo. Seus ácidos e restos orgânicos desagregam a rocha e abrem caminho para plantas maiores.',
    detail: 'Nos estágios iniciais, a produtividade primária líquida (PPL = PPB − R) é alta porque a biomassa acumulada ainda é pequena e a respiração total da comunidade é baixa.',
    anchor: [.34, .29],
    paint: paintSuccessionPioneer,
    predict: {
      question: 'Por que a sucessão secundária (após incêndio ou lavoura abandonada) é muito mais rápida do que a primária?',
      options: ['Porque o local já preserva solo formado, matéria orgânica e banco de sementes', 'Porque na sucessão secundária não participam espécies pioneiras'],
      right: 0,
      why: 'Na sucessão secundária já existem solo, nutrientes, micro-organismos e propágulos, dispensando séculos de intemperismo sobre rocha nua.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/succession-climax.webp',
    rail: 'Clímax',
    title: ['Floresta', 'em clímax.'],
    number: 'PPB ≈ R',
    unit: 'Solo profundo · alta riqueza',
    label: 'Dossel e húmus',
    action: 'Rever pioneiras',
    diagram: 'Bloco de floresta clímax estratificada com árvores altas, epífitas, samambaias, tronco com fungos e solo profundo com raízes.',
    text: 'Com o tempo, crescem a biodiversidade, o número de nichos, a complexidade das teias alimentares e a biomassa. No clímax, a comunidade atinge equilíbrio dinâmico: a produção bruta aproxima-se da respiração (PPL ≈ 0).',
    detail: 'Na floresta clímax, a floresta não é “pulmão do mundo” em saldo líquido anual de O₂, pois quase todo o oxigênio produzido na fotossíntese é consumido pela própria respiração da comunidade.',
    anchor: [.58, .62],
    paint: paintSuccessionClimax,
    // Parada, a floresta mostra o tronco ainda inteiro, como no desenho.
    snapshot: 0,
  },
], true);

// Ecologia — Ciclo Hidrológico e Poluição da Água (bacia preservada vs impermeabilização e esgoto)
const waterEvapPath: AtlasCurve = [[.28, .58], [.40, .44], [.52, .30], [.60, .18]];
const waterInfiltrate: AtlasCurve = [[.74, .46], [.71, .56], [.68, .66], [.64, .75]];
const waterAquiferFlow: AtlasCurve = [[.82, .67], [.68, .74], [.52, .81], [.34, .74]];

function paintWaterCycleForest(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // A nuvem nasce do vapor sobre o mar, rente à água, e o vento a leva até a
  // floresta. A chuva só cai depois de ela chegar: é a água evaporada voltando
  // ao solo, onde infiltra.
  // O brilho do vapor acompanha a nuvem e some com ela; senão ficava uma
  // mancha no céu vazio antes de a nuvem se formar.
  let cloudShown = 0;
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => {
    const drift = { dx: stage(amount, -.42, 0), dy: stage(amount, .18, 0), scale: stage(amount, .55, 1) };
    const opacity = stage(amount, 0, 1, 0, .35);
    cloudShown = Math.max(cloudShown, opacity);
    return {
      cloud: { ...drift, opacity },
      rain: { ...drift, opacity: stage(amount, 0, 1, .78, 1) },
    };
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const vaporColor = dark ? amber : '#b56c0e';
  const aquiferColor = dark ? blue : '#165a8a';

  atlasFlow(ctx, waterEvapPath, progress, vaporColor, still ? 1 : 2, still);
  atlasFlow(ctx, waterInfiltrate, (progress + .3) % 1, aquiferColor, still ? 1 : 3, still);
  atlasFlow(ctx, waterAquiferFlow, (progress + .6) % 1, aquiferColor, still ? 1 : 3, still);

  highlight(ctx, [.64, .76], aquiferColor, .12, .22 + .18 * pulse);
  highlight(ctx, follow('cloud', [.62, .16]), vaporColor, .10, (.14 + .10 * pulse) * cloudShown);
  markFocusRing(ctx, image, [.64, .76], .095, aquiferColor, still, pulse);
  return layout;
}

const urbanRunoffPath: AtlasCurve = [[.64, .34], [.56, .46], [.48, .58], [.41, .70]];
const urbanEffluentPath: AtlasCurve = [[.30, .58], [.27, .64], [.24, .70], [.34, .79]];

function paintWaterCycleUrban(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // A pluma de esgoto sai da boca do cano e se espalha pelo rio limpo: é a
  // carga orgânica que eleva a DBO a partir do ponto de lançamento.
  let plumeShown = 0;
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => {
    const opacity = stage(amount, 0, 1, 0, .3);
    plumeShown = Math.max(plumeShown, opacity);
    return { plume: { scale: stage(amount, .4, 1), opacity, pivot: [.229, .511] } };
  });
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const runoffColor = dark ? blue : '#1c5a82';
  const sewageColor = dark ? salmon : '#9a2f22';

  atlasFlow(ctx, urbanRunoffPath, progress, runoffColor, still ? 1 : 3, still);
  atlasFlow(ctx, urbanEffluentPath, (progress + .4) % 1, sewageColor, still ? 1 : 3, still);

  highlight(ctx, follow('plume', [.27, .64]), sewageColor, .12, (.22 + .18 * pulse) * plumeShown);
  highlight(ctx, [.52, .54], runoffColor, .10, .14 + .12 * pulse);
  markFocusRing(ctx, image, [.27, .64], .095, sewageColor, still, pulse);
  return layout;
}

export const waterCyclePollutionBiology = anatomyChapter('ecologia', 'Ciclo hidrológico e poluição da água', 'Bacia', 'a bacia hidrográfica', [
  {
    art: '/visual-assets/biology-atlas/water-cycle-forest.webp',
    rail: 'Ciclo natural',
    title: ['Floresta e', 'infiltração.'],
    number: 'Solo permeável',
    unit: 'Evapotranspiração · aquífero',
    label: 'Lençol freático',
    action: 'Ver solo urbano',
    diagram: 'Bacia hidrográfica florestada com chuva, evapotranspiração, solo permeável com raízes e recarga do lençol freático azul.',
    text: 'Movido pela energia solar e pela gravidade, o ciclo da água devolve umidade pelas florestas (evapotranspiração). A vegetação freia a chuva, favorece a infiltração no solo permeável e recarrega o lençol freático.',
    detail: 'O escoamento subterrâneo abastece nascentes e rios mesmo na estação seca, mantendo a água limpa pela filtração natural nas camadas de solo e rocha sedimentar.',
    anchor: [.64, .76],
    paint: paintWaterCycleForest,
    predict: {
      question: 'Qual é o efeito direto da impermeabilização urbana do solo (asfalto e concreto) sobre o ciclo hidrológico local?',
      options: ['Reduz a infiltração no aquífero e aumenta o escoamento superficial e enchentes', 'Aumenta a evapotranspiração vegetal e eleva o nível do lençol freático'],
      right: 0,
      why: 'O pavimento sela os poros do solo: menos água infiltra para recarregar o lençol freático e a enxurrada chega muito mais rápido aos córregos.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/water-cycle-urban.webp',
    rail: 'Poluição',
    title: ['Asfalto,', 'cheia e DBO.'],
    number: 'Escoamento ↑',
    unit: 'Infiltração ↓ · esgoto ↑',
    label: 'Efluente e DBO',
    action: 'Rever ciclo natural',
    diagram: 'Encosta urbana asfaltada com enxurrada superficial, lençol freático rebaixado e duto lançando esgoto orgânico em rio turvo.',
    text: 'A impermeabilização reduz a recarga subterrânea e acelera enxurradas que carregam resíduos ao rio. Sem tratamento, o esgoto doméstico eleva a carga orgânica e a DBO, consumindo o oxigênio dissolvido da água.',
    detail: 'Quanto maior a Demanda Bioquímica de Oxigênio (DBO), maior a atividade dos decompositores aeróbios sobre o esgoto lançado e menor o O₂ disponível para peixes e invertebrados.',
    anchor: [.27, .64],
    paint: paintWaterCycleUrban,
  },
], true);

// Parasitologia — Protozoários e Protozooses (Malária/Anopheles e Doença de Chagas/Triatoma)
const malariaInoculation: AtlasCurve = [[.46, .35], [.57, .39], [.67, .42], [.76, .44]];
const malariaBurst: AtlasCurve = [[.78, .68], [.84, .67], [.89, .66], [.95, .64]];

// Boca da hemácia rompida, de onde os merozoítos saem.
const malariaRupture: AtlasPoint = [.86, .665];

function paintProtozoaMalaria(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // A lise é a separação: os merozoítos soltos saem da hemácia rompida, um
  // depois do outro, e só no fim ficam onde a pintura os pôs. Não voltam para
  // dentro da célula, então o ciclo segura e dissolve.
  const { layout } = drawAtlasPieces(frame, 'reset', amount => Object.fromEntries(
    ['merozoite1', 'merozoite2', 'merozoite3', 'merozoite4', 'merozoite5'].map((name, index) => {
      const [x, y, w, h] = ATLAS_CUTS['/visual-assets/biology-atlas/protozoa-malaria.webp'].pieces[name];
      const start = index * .08;
      return [name, {
        dx: stage(amount, malariaRupture[0] - (x + w / 2), 0, start, start + .6),
        dy: stage(amount, malariaRupture[1] - (y + h / 2), 0, start, start + .6),
        scale: stage(amount, .4, 1, start, start + .6),
        opacity: stage(amount, 0, 1, start, start + .14),
      }];
    }),
  ));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const meroColor = dark ? amber : '#a45d0e';
  const bloodColor = dark ? salmon : '#9a2f22';

  atlasFlow(ctx, malariaInoculation, progress, bloodColor, still ? 1 : 2, still);
  atlasFlow(ctx, malariaBurst, (progress + .35) % 1, meroColor, still ? 1 : 3, still);

  highlight(ctx, [.76, .44], meroColor, .09, .16 + .12 * pulse);
  highlight(ctx, [.83, .67], meroColor, .13, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.83, .67], .11, meroColor, still, pulse);
  return layout;
}

const chagasEntry: AtlasCurve = [[.30, .42], [.33, .51], [.36, .60], [.39, .67]];
const chagasSwim: AtlasCurve = [[.72, .56], [.77, .46], [.83, .36], [.91, .25]];

/** Nado do tripomastigota: avança com o flagelo na frente, ondulando a membrana. */
function swim(amount: number, dx: number, dy: number) {
  return { dx: stage(amount, -dx, 0), dy: stage(amount, -dy, 0), rotate: .035 * Math.sin(amount * Math.PI * 4) };
}

function paintProtozoaChagas(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Os flagelados nadam no sangue com o flagelo à frente (o cinetoplasto, o
  // ponto escuro, fica atrás). Cada um termina onde a pintura o pôs, para a
  // cena parada ser a ilustração.
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => ({
    flagellateLeft: swim(amount, .05, -.017),
    flagellateRight: swim(amount, .026, -.045),
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const flagellateColor = dark ? blue : '#1c5a82';
  const vectorColor = dark ? amber : '#a45d0e';

  atlasFlow(ctx, chagasEntry, progress, vectorColor, still ? 1 : 2, still);
  atlasFlow(ctx, chagasSwim, (progress + .45) % 1, flagellateColor, still ? 1 : 3, still);

  highlight(ctx, follow('flagellateLeft', [.39, .68]), flagellateColor, .13, .22 + .18 * pulse);
  highlight(ctx, follow('flagellateRight', [.77, .45]), flagellateColor, .10, .16 + .12 * pulse);
  markFocusRing(ctx, image, follow('flagellateLeft', [.39, .68]), .115, flagellateColor, still, pulse);
  return layout;
}

export const protozoaDiseasesBiology = anatomyChapter('circulatorio', 'Protozoários e protozooses', 'Protozoose', 'o vetor e os protozoários', [
  {
    art: '/visual-assets/biology-atlas/protozoa-malaria.webp',
    rail: 'Malária',
    title: ['Febre e lise', 'das hemácias.'],
    number: 'Plasmodium',
    unit: 'Picada · fêmea Anopheles',
    label: 'Lise das hemácias',
    action: 'Ver Doença de Chagas',
    diagram: 'Fêmea de mosquito Anopheles acima de hemácias humanas infectadas por Plasmodium, com uma hemácia rompendo-se e liberando merozoítos.',
    text: 'Na malária, a fêmea do mosquito Anopheles inocula esporozoítos de Plasmodium pela picada. Após passar pelo fígado, o parasita multiplica-se nas hemácias e as rompe em ciclos sincronizados — causa dos acessos febris periódicos.',
    detail: 'A prevenção concentra-se no controle do vetor (mosquiteiros impregnados, telas e eliminação de criadouros) e no diagnóstico precoce, pois não há vacina de bloqueio amplo para todos os cenários.',
    anchor: [.83, .67],
    paint: paintProtozoaMalaria,
    predict: {
      question: 'O que provoca os picos periódicos de febre alta e calafrios característicos da malária?',
      options: ['O rompimento sincronizado das hemácias liberando merozoítos e toxinas', 'A penetração direta de larvas aquáticas pela pele intacta'],
      right: 0,
      why: 'Na esquizogonia eritrocitária, as hemácias infectadas sofrem lise em intervalos regulares (48 h ou 72 h conforme a espécie de Plasmodium), disparando o acesso febril.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/protozoa-chagas.webp',
    rail: 'Chagas',
    title: ['Triatoma e', 'flagelado.'],
    number: 'T. cruzi',
    unit: 'Fezes do barbeiro · mucosa',
    label: 'Trypanosoma cruzi',
    action: 'Rever malária',
    diagram: 'Inseto barbeiro (Triatoma) junto a protozoários flagelados Trypanosoma cruzi nadando entre hemácias humanas.',
    text: 'A doença de Chagas é causada pelo flagelado Trypanosoma cruzi. O barbeiro (Triatoma) não transmite o parasita pela picada em si, mas pelas fezes contaminadas depositadas junto à ferida ou por alimentos contaminados (como açaí e caldo de cana).',
    detail: 'Na fase crônica, o T. cruzi pode alojar-se em fibras do miocárdio e em plexos nervosos do esôfago e cólon, causando cardiomegalia e insuficiência cardíaca.',
    anchor: [.39, .68],
    paint: paintProtozoaChagas,
  },
], true);

// Zoologia — Arquitetura Corporal: Platelmintos (acelomado) e Nematódeos (pseudocelomado)
const flatwormDiffLeft: AtlasCurve = [[.05, .51], [.12, .51], [.19, .51], [.25, .51]];
const flatwormDiffRight: AtlasCurve = [[.47, .51], [.40, .51], [.33, .51], [.27, .51]];

function paintWormsAcoelomate({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const mesodermColor = dark ? amber : '#a45d0e';

  atlasFlow(ctx, flatwormDiffLeft, progress, mesodermColor, still ? 1 : 2, still);
  atlasFlow(ctx, flatwormDiffRight, (progress + .4) % 1, mesodermColor, still ? 1 : 2, still);

  highlight(ctx, [.26, .51], mesodermColor, .16, .22 + .16 * pulse);
  markFocusRing(ctx, image, [.26, .51], .13, mesodermColor, still, pulse);
}

const pseudoFlowTop: AtlasCurve = [[.66, .48], [.68, .28], [.86, .28], [.88, .48]];
const pseudoFlowBottom: AtlasCurve = [[.88, .54], [.86, .74], [.68, .74], [.66, .54]];

function paintWormsPseudocoelomate({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const cavityColor = dark ? blue : '#1c5a82';

  atlasFlow(ctx, pseudoFlowTop, progress, cavityColor, still ? 1 : 3, still);
  atlasFlow(ctx, pseudoFlowBottom, (progress + .5) % 1, cavityColor, still ? 1 : 3, still);

  highlight(ctx, [.77, .30], cavityColor, .12, .22 + .18 * pulse);
  highlight(ctx, [.77, .72], cavityColor, .10, .14 + .12 * pulse);
  markFocusRing(ctx, image, [.77, .30], .085, cavityColor, still, pulse);
}

export const flatwormsNematodesBiology = anatomyChapter('embriologia', 'Platelmintos e nematódeos', 'Plano corporal', 'os cortes transversais', [
  {
    art: '/visual-assets/biology-atlas/worms-body-plans.webp',
    rail: 'Platelmintos',
    title: ['Corpo plano', 'sem celoma.'],
    number: 'Acelomado',
    unit: 'Difusão direta · incompleto',
    label: 'Parênquima maciço',
    action: 'Ver nematódeo',
    diagram: 'Corte transversal achatado de platelminto acelomado à esquerda, preenchido por mesoderme maciça, ao lado de corte cilíndrico de nematódeo.',
    text: 'Platelmintos (planárias, tênias, esquistossomos) são triblásticos acelomados e achatados. Sem sistemas circulatório ou respiratório, o corpo achatado encurta a distância de difusão direta de O₂ e nutrientes até cada célula.',
    detail: 'O tubo digestório é incompleto (só boca, sem ânus — ou ausente nas tênias) e a excreção usa células-flama (protonefrídios). Na esquistossomose, cercárias de Schistosoma liberadas pelo caramujo Biomphalaria penetram ativamente pela pele.',
    anchor: [.26, .51],
    paint: paintWormsAcoelomate,
    predict: {
      question: 'Por que o corpo dorsoventralmente achatado é funcionalmente indispensável para os platelmintos?',
      options: ['Porque não têm sistema circulatório nem respiratório e dependem de difusão direta', 'Porque o achatamento forma um celoma verdadeiro capaz de bombear hemolinfa'],
      right: 0,
      why: 'Sem vasos sanguíneos nem órgãos respiratórios, nenhuma célula pode ficar distante da superfície de troca gasosa — razão fisiológica do corpo achatado.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/worms-body-plans.webp',
    rail: 'Nematódeos',
    title: ['Cilíndrico', 'com cavidade.'],
    number: 'Pseudoceloma',
    unit: 'Cutícula · boca e ânus',
    label: 'Cavidade fluida',
    action: 'Rever acelomado',
    diagram: 'Corte transversal cilíndrico de nematódeo pseudocelomado à direita com cavidade fluida entre a musculatura mesodérmica externa e o intestino endodérmico.',
    text: 'Nematódeos (lombriga, ancilóstomo, oxiúro) são cilíndricos, revestidos por cutícula e pseudocelomados: a cavidade fluida fica entre a mesoderme externa e o intestino endodérmico, atuando como esqueleto hidrostático.',
    detail: 'Trazem o primeiro sistema digestório completo (boca e ânus) na escala evolutiva, permitindo digestão sequencial em sentido único — um marco cobrado com frequência junto às profilaxias de verminoses.',
    anchor: [.77, .30],
    paint: paintWormsPseudocoelomate,
  },
], true);

// Microbiologia — Vírus (estrutura acelular/adsorção por gp120 e retrovírus RNA → DNA)
const spikeDockTop: AtlasCurve = [[.95, .36], [.90, .42], [.86, .46], [.83, .49]];
const spikeDockBottom: AtlasCurve = [[.90, .89], [.85, .85], [.81, .82], [.76, .79]];

function paintVirusAttachment(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // Mesma ilustração da transcrição reversa, com as enzimas paradas no lugar:
  // a adsorção acontece do lado de fora do vírion.
  const { layout } = drawAtlasPieces(frame, 'reset', () => ({}));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const spikeColor = dark ? amber : '#a45d0e';
  const envColor = dark ? blue : '#1c5a82';

  atlasFlow(ctx, spikeDockTop, progress, spikeColor, still ? 1 : 2, still);
  atlasFlow(ctx, spikeDockBottom, (progress + .45) % 1, spikeColor, still ? 1 : 2, still);

  highlight(ctx, [.50, .07], envColor, .08, .14 + .10 * pulse);
  highlight(ctx, [.76, .79], spikeColor, .11, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.76, .79], .09, spikeColor, still, pulse);
  return layout;
}

function paintVirusRetrovirus(frame: AnatomyFrame) {
  const { ctx, image, progress, still, dark } = frame;
  // A transcriptase reversa percorre o molde de RNA: cada esfera desce ou sobe
  // pela própria fita enquanto copia. O molde não é lido de volta, então o
  // ciclo segura e dissolve. No lugar de onde a esfera sai, o fundo é o marrom
  // do capsídeo (`fill`): o preenchimento pela vizinhança puxava a fita e
  // deixava um borrão claro. As setas que corriam pelas fitas saíram: passavam
  // por cima da esfera em movimento e a riscavam.
  const { follow, layout } = drawAtlasPieces(frame, 'reset', amount => ({
    enzymeUpper: { dx: stage(amount, 0, .012), dy: stage(amount, 0, .1), solid: true },
    enzymeLower: { dx: stage(amount, 0, .004), dy: stage(amount, 0, -.155), solid: true },
  }));
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const enzymeColor = dark ? amber : '#a45d0e';

  highlight(ctx, [.53, .48], enzymeColor, .15, .24 + .18 * pulse);
  highlight(ctx, follow('enzymeUpper', [.5575, .408]), enzymeColor, .05, .2 + .16 * pulse);
  highlight(ctx, follow('enzymeLower', [.4744, .5417]), enzymeColor, .05, .2 + .16 * pulse);
  markFocusRing(ctx, image, [.53, .48], .13, enzymeColor, still, pulse);
  return layout;
}

export const virusBiology = anatomyChapter('genetica', 'Vírus', 'Estrutura viral', 'o vírion em corte', [
  {
    art: '/visual-assets/biology-atlas/virus-retrovirus.webp',
    rail: 'Adsorção',
    title: ['Espículas', 'de encaixe.'],
    number: 'Acelular',
    unit: 'Envelope · espículas gp120',
    label: 'Espículas gp120',
    action: 'Ver transcriptase reversa',
    diagram: 'Retrovírus envelopado em corte 3D exibindo bicamada lipídica externa com espículas glicoproteicas gp120, matriz e capsídeo cônico.',
    text: 'Vírus são parasitas intracelulares obrigatórios e acelulares (sem ribossomos nem metabolismo próprio). Na adsorção, glicoproteínas de superfície — como a gp120 do HIV — reconhecem receptores específicos da célula-alvo (como o CD4 dos linfócitos T).',
    detail: 'Por não terem parede bacteriana nem ribossomos próprios, antibióticos não agem sobre vírus; a prevenção apoia-se em vacinas, barreiras e bloqueio de etapas específicas do ciclo viral.',
    anchor: [.76, .79],
    paint: paintVirusAttachment,
    predict: {
      question: 'Por que antibióticos convencionais não tratam infecções virais como gripe, dengue ou HIV?',
      options: ['Porque vírus são acelulares e não possuem parede celular nem ribossomos próprios', 'Porque vírus possuem parede de quitina impermeável a qualquer medicamento'],
      right: 0,
      why: 'Antibióticos bloqueiam estruturas exclusivas de bactérias (como síntese de parede de peptidoglicano ou ribossomos 70S), inexistentes nos vírus.',
    },
  },
  {
    art: '/visual-assets/biology-atlas/virus-retrovirus.webp',
    rail: 'Retrovírus',
    title: ['RNA viral', 'vira DNA.'],
    number: 'RNA → DNA',
    unit: 'Transcriptase reversa · HIV',
    label: 'Transcriptase reversa',
    action: 'Rever adsorção',
    diagram: 'Interior do capsídeo cônico viral aberto expondo duas fitas de RNA viral associadas às enzimas esféricas de transcriptase reversa.',
    text: 'Nos retrovírus (como o HIV), o capsídeo carrega RNA e a enzima transcriptase reversa, que sintetiza DNA a partir do molde de RNA viral. Esse DNA integra-se ao genoma da célula hospedeira para comandar a produção de novos vírions.',
    detail: 'A alta taxa de mutação da transcriptase reversa (sem revisão de erros eficiente) dificulta vacinas definitivas e explica por que a terapia antirretroviral combina múltiplos alvos (coquetel).',
    anchor: [.53, .48],
    paint: paintVirusRetrovirus,
  },
], true);

const ecologyLevelsArt = '/visual-assets/biology-atlas/ecology-levels-web.webp';
const grassToInsect: AtlasCurve = [[.39, .33], [.44, .31], [.47, .38], [.51, .42]];
const insectToFrog: AtlasCurve = [[.65, .51], [.64, .55], [.63, .59], [.62, .63]];
const litterToSoil: AtlasCurve = [[.30, .74], [.24, .70], [.22, .63], [.22, .56]];

export const ecologyLevelsBiology = anatomyChapter('ecologia', 'Introdução à Ecologia', 'Relações ecológicas', 'a comunidade do campo', [
  {
    art: ecologyLevelsArt,
    rail: 'Níveis',
    title: ['Do indivíduo', 'ao ambiente.'],
    number: '4 níveis',
    unit: 'Organismo · população · comunidade · ecossistema',
    label: 'População de gafanhotos',
    action: 'Seguir a energia',
    diagram: 'Uma gramínea, três gafanhotos da mesma espécie, uma rã e fungos na serapilheira.',
    text: 'Um gafanhoto é um organismo. Os gafanhotos da mesma espécie que vivem no campo formam uma população. As populações de espécies diferentes formam a comunidade, que interage com água, solo, ar e luz no ecossistema.',
    detail: 'A reunião de gafanhotos realça a população na prancha. Para pertencer à mesma população, os indivíduos precisam ser da mesma espécie e ocupar a mesma área no mesmo período.',
    anchor: [.70, .28],
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      grasshopperTop: { dx: -.04 * amount, dy: .06 * amount },
      grasshopperRight: { dx: -.07 * amount, dy: -.02 * amount },
      grasshopperNear: { dx: .025 * amount, dy: -.045 * amount },
    })).layout,
    predict: {
      question: 'Qual nível inclui as rãs, as gramíneas e os fatores físicos do campo?',
      options: ['População', 'Ecossistema'],
      right: 1,
      why: 'O ecossistema inclui a comunidade e suas interações com o ambiente físico.',
    },
  },
  {
    art: ecologyLevelsArt,
    rail: 'Alimentação',
    title: ['Energia', 'e matéria.'],
    number: 'Fluxo →',
    unit: 'Produtores · consumidores · decompositores',
    label: 'Gramínea, gafanhoto e rã',
    action: 'Rever os níveis',
    diagram: 'O gafanhoto se aproxima da gramínea e a rã se aproxima dele. Os fungos se destacam na serapilheira.',
    text: 'A gramínea produz matéria orgânica pela fotossíntese, o gafanhoto come a planta e a rã come insetos. Fungos e bactérias decompõem restos de organismos de diferentes níveis tróficos.',
    detail: 'A energia entra pela luz e se dissipa como calor. A decomposição devolve nutrientes ao ambiente, onde podem ser reutilizados pelos produtores.',
    anchor: [.64, .65],
    paint: frame => {
      const { ctx, progress, dark, still } = frame;
      const { layout } = drawAtlasPieces(frame, 'reset', amount => ({
        grasshopperNear: { dx: stage(amount, 0, -.11, 0, .46), dy: stage(amount, 0, -.045, 0, .46) },
        frog: { dx: stage(amount, 0, -.07, .4, .78), dy: stage(amount, 0, -.055, .4, .78) },
        litter: { scale: stage(amount, 1, 1.045, .7, 1) },
      }));
      const color = dark ? amber : '#874e15';
      atlasFlow(ctx, grassToInsect, progress, color, 1, still);
      atlasFlow(ctx, insectToFrog, progress, color, 1, still);
      atlasFlow(ctx, litterToSoil, progress, dark ? blue : '#245f75', 1, still);
      return layout;
    },
    predict: {
      question: 'O que pode voltar ao produtor após a decomposição?',
      options: ['A energia que se dissipou como calor', 'Nutrientes liberados no solo'],
      right: 1,
      why: 'Os nutrientes circulam. A energia dissipada como calor não retorna pela decomposição.',
    },
  },
], true);
const populationGrowth: AtlasCurve = [[.11, .85], [.32, .82], [.38, .20], [.76, .20]];
const bioticPotential: AtlasCurve = [[.11, .85], [.48, .86], [.62, .71], [.73, .07]];
const infraredOut: AtlasCurve = [[.36, .42], [.30, .32], [.31, .18], [.36, .07]];
const infraredBack: AtlasCurve = [[.53, .14], [.63, .17], [.63, .33], [.57, .41]];

export const populationDynamicsBiology = anatomyChapter('ecologia', 'Dinâmica de populações', 'Densidade', 'a população de lebres', [
  {
    art: '/visual-assets/biology-atlas/ecology-population-k.webp', rail: 'Crescimento',
    title: ['Crescimento', 'tem limites.'], number: 'J × S', unit: 'Capacidade de suporte',
    label: 'Lebres na área', action: 'Ver a predação', anchor: [.65, .23],
    diagram: 'Lebres na pradaria e duas curvas de crescimento esquemáticas, em J e em S.',
    text: 'O potencial biótico pode produzir uma curva em J sob condições ideais. Com recursos limitados, a resistência do meio desacelera o crescimento. No modelo logístico, a curva em S tende à capacidade de suporte K.',
    detail: 'K é a população que o ambiente pode sustentar nas condições observadas. Se alimento, espaço ou clima mudam, K também pode mudar.',
    paint: frame => {
      const { layout } = drawAtlasPieces(frame, 'reset', amount => ({
        hares: { opacity: stage(amount, .56, 1), dx: stage(amount, .04, 0) },
      }));
      const { ctx, progress, dark, still } = frame;
      atlasFlow(ctx, bioticPotential, progress, dark ? amber : '#8b4414', 1, still);
      atlasFlow(ctx, populationGrowth, progress, dark ? blue : '#235e75', 1, still);
      return layout;
    },
    predict: { question: 'O que tende a acontecer com K se o alimento diminui?', options: ['Cai', 'Aumenta'], right: 0, why: 'A área passa a sustentar menos indivíduos.' },
  },
  {
    art: '/visual-assets/biology-atlas/ecology-population-k.webp', rail: 'Interações',
    title: ['Predador', 'e presa.'], number: 'Densidade', unit: 'Predação · competição',
    label: 'Raposa e lebres', action: 'Rever o crescimento', anchor: [.75, .66],
    diagram: 'A raposa aproxima-se e o grupo de lebres se afasta.',
    text: 'O aumento de presas pode favorecer o crescimento da população de predadores. Com algum atraso, a predação exerce pressão sobre as presas. As lebres também competem entre si por alimento e espaço.',
    detail: 'Predação e competição podem regular a densidade. Os ciclos naturais também dependem de clima, recursos e outras espécies.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      fox: { dx: stage(amount, 0, -.045, 0, .55), dy: stage(amount, 0, -.085, 0, .55) },
      hares: { dx: stage(amount, 0, -.05, .42, 1), dy: stage(amount, 0, -.045, .42, 1) },
    })).layout,
    predict: { question: 'Se há mais lebres, por que pode haver mais raposas depois?', options: ['Há mais alimento disponível', 'As raposas deixam de competir'], right: 0, why: 'Mais presas aumentam a disponibilidade de alimento para as raposas.' },
  },
], true);

export const invasiveControlBiology = anatomyChapter('ecologia', 'Espécies invasoras e controle biológico', 'Invasões', 'as manchas de vegetação', [
  {
    art: '/visual-assets/biology-atlas/ecology-invasive-control.webp', rail: 'Invasão',
    title: ['A invasora', 'ganha espaço.'], number: 'Expansão', unit: 'Competição por recursos',
    label: 'Mancha de cactos', action: 'Ver o controle', anchor: [.34, .29],
    diagram: 'A mancha de cactos invasores ocupa uma área maior.',
    text: 'Uma espécie exótica é invasora quando se estabelece, se espalha e causa impactos. A ausência de inimigos naturais pode favorecer a expansão e a competição com espécies nativas.',
    detail: 'A introdução por si só não torna uma espécie invasora. O impacto depende do estabelecimento, da dispersão e das condições locais.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      infestation: { scale: stage(amount, .70, 1), pivot: [.28, .30] },
      meadow: { opacity: stage(amount, 1, .55) },
    })).layout,
    predict: { question: 'O que diferencia uma exótica invasora de uma exótica que não se espalha?', options: ['A expansão com impactos', 'A origem fora da região'], right: 0, why: 'A origem externa caracteriza ambas. A invasora se espalha e causa impactos.' },
  },
  {
    art: '/visual-assets/biology-atlas/ecology-invasive-control.webp', rail: 'Controle',
    title: ['Controle', 'biológico.'], number: 'Regulação', unit: 'Inimigos naturais',
    label: 'Colônia de cochonilhas', action: 'Rever a invasão', anchor: [.81, .43],
    diagram: 'O detalhe das cochonilhas se aproxima da mancha de cactos, que recua enquanto a vegetação nativa ganha destaque.',
    text: 'O controle biológico usa inimigos naturais para reduzir uma população-alvo. A ilustração compara uma mancha de cactos invasores com uma área onde a vegetação nativa ocupa mais espaço.',
    detail: 'A especificidade do inimigo natural importa porque espécies fora do alvo também podem sofrer impactos.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      cochineal: { dx: stage(amount, 0, -.11, 0, .48), scale: stage(amount, .88, 1, 0, .48) },
      infestation: { scale: stage(amount, 1, .74, .38, .95), opacity: stage(amount, 1, .52, .38, .95) },
      meadow: { opacity: stage(amount, .6, 1, .6, 1) },
    })).layout,
    predict: { question: 'Por que a especificidade é desejável?', options: ['Reduz a chance de atingir outras espécies', 'Elimina toda a competição'], right: 0, why: 'Um inimigo natural específico é menos propenso a afetar espécies fora do alvo.' },
  },
], true);

export const airPollutionBiology = anatomyChapter('ecologia', 'Poluição do ar', 'Atmosfera', 'a atmosfera do vale', [
  {
    art: '/visual-assets/biology-atlas/ecology-air-pollution.webp', rail: 'Inversão',
    title: ['Ar frio', 'rente ao solo'], number: 'Inversão', unit: 'Dispersão reduzida',
    label: 'Poluentes no vale', action: 'Ver a chuva ácida', anchor: [.37, .41],
    diagram: 'A camada de poluentes se concentra junto à cidade no fundo do vale.',
    text: 'Na inversão térmica, uma camada de ar mais quente fica acima de ar mais frio perto do solo. A mistura vertical diminui e os poluentes emitidos na cidade podem se acumular.',
    detail: 'A inversão é uma condição meteorológica. O aumento de poluição depende das emissões existentes e da baixa dispersão.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      smog: { dy: stage(amount, .07, .15), opacity: stage(amount, .56, 1) },
      rain: { opacity: .56 },
    })).layout,
    predict: { question: 'Por que a concentração de poluentes pode aumentar?', options: ['O ar perto do solo se mistura menos', 'A inversão cria os poluentes'], right: 0, why: 'Com menor mistura vertical, as emissões se acumulam na baixa atmosfera.' },
  },
  {
    art: '/visual-assets/biology-atlas/ecology-air-pollution.webp', rail: 'Deposição',
    title: ['Chuva', 'mais ácida.'], number: 'SO₂ e NOₓ', unit: 'Ácidos sulfúrico e nítrico',
    label: 'Precipitação sobre a mata', action: 'Rever a inversão', anchor: [.85, .39],
    diagram: 'As gotas descem da nuvem até as árvores enquanto a pluma se dispersa.',
    text: 'Na atmosfera, SO₂ e NOₓ sofrem reações de oxidação que podem formar ácido sulfúrico e ácido nítrico. Esses ácidos ou seus produtos chegam ao solo e à água por deposição úmida ou seca.',
    detail: 'A deposição pode acidificar lagos e solos e remover nutrientes da vegetação. O efeito depende da capacidade de neutralização local.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      smog: { dx: stage(amount, 0, .06, 0, .55), opacity: stage(amount, 1, .56, 0, .65) },
      rain: { dy: stage(amount, 0, .082, .38, 1), opacity: stage(amount, .56, 1, .38, 1) },
    })).layout,
    predict: { question: 'Qual par está associado à deposição ácida?', options: ['SO₂ e NOₓ', 'O₂ e N₂'], right: 0, why: 'SO₂ e NOₓ são precursores dos principais ácidos envolvidos.' },
  },
], true);

export const climateBioremediationBiology = anatomyChapter('ecologia', 'Aquecimento global, POPs e biorremediação', 'Clima e solo', 'a atmosfera e o solo', [
  {
    art: '/visual-assets/biology-atlas/ecology-climate-bioremediation.webp', rail: 'Clima',
    title: ['Calor', 'na atmosfera'], number: 'CO₂ e CH₄', unit: 'Intensificação do efeito estufa',
    label: 'Camada atmosférica', action: 'Ver a biorremediação', anchor: [.47, .13],
    diagram: 'O fluxo parte da superfície e uma trajetória esquemática retorna da atmosfera.',
    text: 'A Terra emite radiação infravermelha. Gases de efeito estufa absorvem e reemitem parte dela em várias direções. O aumento de CO₂ e CH₄ altera o balanço de energia e intensifica o aquecimento.',
    detail: 'A energia que retorna em direção à superfície é parte da radiação reemitida. O efeito estufa natural ajuda a manter a temperatura do planeta.',
    paint: frame => {
      const { layout } = drawAtlasPieces(frame, 'return', () => ({ microbes: { opacity: .62 } }));
      const { ctx, progress, dark, still } = frame;
      const color = dark ? amber : '#944b12';
      atlasFlow(ctx, infraredOut, progress, color, 2, still);
      atlasFlow(ctx, infraredBack, (progress + .5) % 1, color, 1, still);
      return layout;
    },
    predict: { question: 'Que radiação é absorvida pelos gases de efeito estufa após a emissão pela superfície?', options: ['Infravermelha', 'Raios X'], right: 0, why: 'A superfície terrestre emite principalmente no infravermelho térmico.' },
  },
  {
    art: '/visual-assets/biology-atlas/ecology-climate-bioremediation.webp', rail: 'Solo',
    title: ['Organismos', 'em ação.'], number: 'Remediação', unit: 'Óleo · poluentes persistentes',
    label: 'Micro-organismos e solo', action: 'Rever o efeito estufa', anchor: [.48, .69],
    diagram: 'O detalhe ampliado dos micro-organismos aproxima-se da área contaminada.',
    text: 'Na biorremediação, organismos podem transformar ou remover certos contaminantes. Alguns micro-organismos degradam componentes do petróleo. Poluentes orgânicos persistentes (POPs) resistem à degradação e exigem avaliação específica.',
    detail: 'A eficácia depende do contaminante, da disponibilidade de oxigênio e de outras condições ambientais. A ampliação indica a atuação microbiana na mancha de óleo.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      microbes: { dx: stage(amount, 0, -.13), dy: stage(amount, 0, -.08), scale: stage(amount, 1, .76) },
    })).layout,
    predict: { question: 'Por que um POP pode persistir após uma intervenção?', options: ['Resiste à degradação', 'É sempre um gás de efeito estufa'], right: 0, why: 'A persistência é uma característica desses compostos e dificulta sua remoção.' },
  },
], true);

const nondisjunctionArt = '/visual-assets/biology-atlas/genetics-nondisjunction.webp';
const epistasisArt = '/visual-assets/biology-atlas/genetics-epistasis.webp';
const geneMutationArt = '/visual-assets/biology-atlas/genetics-point-frameshift.webp';
const naturalSelectionArt = '/visual-assets/biology-atlas/evolution-darwin-selection.webp';
const driftSpeciationArt = '/visual-assets/biology-atlas/evolution-speciation-drift.webp';

export const nondisjunctionBiology = anatomyChapter('genetica', 'Mutações cromossômicas e gametogênese', 'Meiose', 'a formação de gametas', [
  {
    art: nondisjunctionArt, rail: 'Não disjunção', title: ['Falha na', 'separação'], number: 'n + 1 / n − 1',
    unit: 'Número de cromossomos', label: 'Cromossomos na meiose', action: 'Comparar os gametas',
    anchor: [.28, .32], diagram: 'A transferência esquemática de um cromossomo mostra como a segregação desigual deixa uma célula com uma unidade a mais e outra com uma a menos.',
    text: 'Na meiose I, os cromossomos homólogos normalmente se separam. Na meiose II, separam-se as cromátides-irmãs. Uma falha em qualquer uma das divisões pode produzir gametas com um cromossomo a mais ou a menos.',
    detail: 'Na não disjunção da meiose I, nenhum dos quatro produtos tem número normal. Se a falha ocorre em uma das células na meiose II, dois dos quatro produtos mantêm o número normal.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      extraChromosome: { dx: stage(amount, 0, .265), dy: stage(amount, 0, -.105) },
    })).layout,
    predict: { question: 'O que deixa de se separar em uma não disjunção da meiose I?', options: ['Os homólogos', 'As cromátides-irmãs'], right: 0, why: 'A separação dos homólogos ocorre na primeira divisão. As cromátides-irmãs se separam na segunda.' },
  },
  {
    art: nondisjunctionArt, rail: 'Gametogênese', title: ['Quatro ou', 'um funcional'], number: '4 × 1',
    unit: 'Espermatozoides e gameta feminino', label: 'Produtos da gametogênese', action: 'Rever a separação',
    anchor: [.72, .65], diagram: 'A formação de quatro espermatozoides contrasta com a de um gameta feminino funcional e corpúsculos polares.',
    text: 'Na espermatogênese, os quatro produtos meióticos podem se diferenciar em espermatozoides. Na ovogênese, a divisão desigual do citoplasma conserva a maior parte dele em uma célula e produz corpúsculos polares.',
    detail: 'Em humanos, o ovócito secundário completa a meiose II em geral após a fecundação. A fecundação com gametas aneuploides pode gerar alterações como trissomia 21, 45,X ou 47,XXY.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      sperm: { dx: stage(amount, -.035, .025), dy: stage(amount, -.035, .025) },
      ovum: { scale: stage(amount, .87, 1) },
    })).layout,
    predict: { question: 'Em qual processo a maior parte do citoplasma fica concentrada em uma célula?', options: ['Ovogênese', 'Espermatogênese'], right: 0, why: 'As divisões citoplasmáticas da ovogênese são desiguais.' },
  },
], true);

export const epistasisBiology = anatomyChapter('genetica', 'Segunda Lei de Mendel e interação gênica', 'Dois loci', 'a variação da pelagem', [
  {
    art: epistasisArt, rail: 'Epistasia', title: ['Um locus', 'mascara outro'], number: '9 : 3 : 4',
    unit: 'Preto · chocolate · amarelo', label: 'Pelagens dos labradores', action: 'Ver o gradiente',
    anchor: [.51, .36], diagram: 'Labradores pretos, chocolate e amarelos aparecem lado a lado.',
    text: 'Em labradores, variantes em um locus influenciam o tipo de eumelanina. O genótipo ee em outro locus impede seu depósito no pelo e produz pelagem amarela independentemente do primeiro locus.',
    detail: 'No cruzamento EeBb × EeBb, com segregação independente e dominância completa, espera-se 9 pretos, 3 chocolate e 4 amarelos dentre 16 combinações.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      darkCoat: { dx: -.035 * amount }, brownCoat: { dy: -.035 * amount }, paleCoat: { dx: .035 * amount },
    })).layout,
    predict: { question: 'Que pelagem aparece quando o genótipo é ee?', options: ['Amarela', 'Sempre preta'], right: 0, why: 'A condição ee mascara o efeito do outro locus sobre a eumelanina da pelagem.' },
  },
  {
    art: epistasisArt, rail: 'Poligenia', title: ['Efeitos', 'se somam'], number: 'Gradiente',
    unit: 'Herança quantitativa', label: 'Amostras de pigmentação', action: 'Rever a epistasia',
    anchor: [.55, .79], diagram: 'Amostras de pigmento ilustram graus de intensidade.',
    text: 'Em características poligênicas, variantes de vários genes contribuem para o fenótipo. Quando os efeitos se acumulam, muitas combinações podem produzir uma gradação de valores.',
    detail: 'A variação contínua pode refletir tanto a contribuição de muitos loci quanto efeitos ambientais. As amostras representam um gradiente didático separado das classes de pelagem dos cães.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      pigments: { scale: stage(amount, .91, 1.13), dy: -.03 * amount },
    })).layout,
    predict: { question: 'Por que um caráter poligênico pode apresentar muitos fenótipos?', options: ['Há muitas combinações de variantes contribuindo para ele', 'Cada indivíduo tem apenas um gene para o caráter'], right: 0, why: 'As contribuições de vários loci podem se somar em graus variados.' },
  },
], true);

export const geneMutationBiology = anatomyChapter('genetica', 'Mutações gênicas', 'Sequência', 'as alterações na sequência', [
  {
    art: geneMutationArt, rail: 'Substituição', title: ['Uma base', 'é trocada'], number: '1 base',
    unit: 'Sinônima · missense · nonsense', label: 'Sequência e hemácias', action: 'Ver o quadro de leitura',
    anchor: [.43, .31], diagram: 'Contas coloridas representam uma sequência esquemática junto de duas formas de hemácia.',
    text: 'Uma substituição pode manter o aminoácido, trocar o aminoácido ou introduzir um sinal de parada. Um exemplo de missense altera a cadeia beta da hemoglobina na anemia falciforme.',
    detail: 'Uma substituição sinônima pode manter o aminoácido porque mais de um códon pode codificá-lo. A mutação nonsense introduz uma parada prematura.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      strand: { scale: stage(amount, 1, 1.05) }, sickledCell: { dx: .04 * amount, dy: -.035 * amount },
    })).layout,
    predict: { question: 'Que alteração introduz um códon de parada prematuro?', options: ['Nonsense', 'Sinônima'], right: 0, why: 'A mutação nonsense pode encerrar a tradução antes do ponto usual.' },
  },
  {
    art: geneMutationArt, rail: 'Quadro de leitura', title: ['Mudança', 'na leitura'], number: '3 em 3',
    unit: 'Inserções e deleções', label: 'Agrupamento em códons', action: 'Rever as substituições',
    anchor: [.51, .47], diagram: 'O deslocamento das contas sugere o reagrupamento da sequência em trincas.',
    text: 'Quando uma inserção ou deleção em uma região codificante altera o comprimento em um valor que não é múltiplo de três, as bases passam a ser agrupadas em outros códons a partir do ponto da mudança.',
    detail: 'Uma alteração de comprimento em múltiplos de três pode acrescentar ou remover aminoácidos e preservar a leitura das trincas posteriores.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      strand: { dx: stage(amount, 0, -.07) }, shiftedStrand: { dx: stage(amount, 0, .085) },
    })).layout,
    predict: { question: 'Qual deleção preserva o quadro de leitura a jusante?', options: ['Três bases', 'Uma base'], right: 0, why: 'A perda de três bases conserva o agrupamento das trincas posteriores.' },
  },
], true);

export const historicalEvolutionBiology = anatomyChapter('ecologia', 'Evolução biológica: construção histórica', 'Seleção', 'as variantes de mariposas', [
  {
    art: naturalSelectionArt, rail: 'Variação', title: ['A população', 'já varia'], number: 'Variantes',
    unit: 'Diferenças herdáveis', label: 'Mariposas claras e escuras', action: 'Ver a seleção',
    anchor: [.50, .28], diagram: 'Mariposas claras e escuras são comparadas sobre amostras de casca.',
    text: 'A seleção natural atua sobre diferenças herdáveis entre indivíduos. As variantes podem existir antes de uma mudança ambiental.',
    detail: 'Na explicação darwiniana, a produção de descendentes difere entre variantes. Essa diferença modifica a composição da população ao longo das gerações.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      paleMoth: { dy: -.028 * amount, scale: 1 + .06 * amount }, darkMoth: { dy: -.028 * amount, scale: 1 + .06 * amount },
    })).layout,
    predict: { question: 'Quando podem surgir variantes úteis em um ambiente futuro?', options: ['Antes da mudança ambiental', 'Somente quando o organismo precisa delas'], right: 0, why: 'A seleção pode atuar sobre diversidade que já existe.' },
  },
  {
    art: naturalSelectionArt, rail: 'Seleção', title: ['O ambiente', 'filtra formas'], number: 'Gerações',
    unit: 'Camuflagem e predação', label: 'Contraste com a casca', action: 'Rever as variantes',
    anchor: [.58, .69], diagram: 'As mariposas se aproximam das cascas, onde a visibilidade de cada variante muda.',
    text: 'A camuflagem depende do fundo. Em ambientes onde uma variante é menos visível para predadores, ela pode deixar mais descendentes e se tornar mais frequente.',
    detail: 'As mariposas do exemplo não mudam individualmente de cor para se adaptar. Ao longo das gerações, muda a frequência de variantes na população.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      paleMoth: { dy: stage(amount, 0, .24), dx: stage(amount, 0, .54), scale: stage(amount, 1, .53) },
      darkMoth: { dy: stage(amount, 0, .46), dx: stage(amount, 0, .43), scale: stage(amount, 1, .53) },
    })).layout,
    predict: { question: 'O que muda ao longo das gerações por seleção natural?', options: ['A frequência das variantes', 'A cor de cada indivíduo durante a vida'], right: 0, why: 'As variantes deixam números diferentes de descendentes, alterando as frequências.' },
  },
], true);

export const evolutionaryMechanismsBiology = anatomyChapter('ecologia', 'Mecanismos da evolução biológica', 'Populações', 'os peixes e a barreira', [
  {
    art: driftSpeciationArt, rail: 'Deriva', title: ['O acaso', 'muda amostras'], number: 'Gargalo',
    unit: 'Amostragem de variantes', label: 'Grupos de peixes', action: 'Ver o isolamento',
    anchor: [.31, .29], diagram: 'Uma amostra de peixes é destacada em relação ao conjunto inicial.',
    text: 'A deriva genética altera frequências por amostragem aleatória. Em um gargalo, poucos sobreviventes podem carregar uma amostra pouco representativa da população anterior.',
    detail: 'No efeito fundador, uma nova população começa com poucos indivíduos. O pequeno tamanho inicial também favorece mudanças aleatórias de frequência.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      firstFish: { opacity: stage(amount, 1, .64), scale: stage(amount, 1, .88) },
      secondFish: { dx: stage(amount, 0, -.09), scale: stage(amount, .89, 1) },
    })).layout,
    predict: { question: 'A deriva exige vantagem adaptativa na variante que aumenta de frequência?', options: ['Não, a mudança pode ser aleatória', 'Sim, toda mudança de frequência é seleção'], right: 0, why: 'A deriva pode alterar frequências por acaso, sobretudo em populações pequenas.' },
  },
  {
    art: driftSpeciationArt, rail: 'Especiação', title: ['A barreira', 'isola grupos'], number: 'Fluxo menor',
    unit: 'Isolamento geográfico', label: 'Trechos de água separados', action: 'Rever a deriva',
    anchor: [.55, .66], diagram: 'Os grupos de peixes se afastam em direção a ambientes separados.',
    text: 'Uma barreira geográfica pode reduzir ou interromper o fluxo gênico. Com o tempo, mutação, deriva e seleção podem levar as populações a divergir.',
    detail: 'O afastamento geográfico pode iniciar a especiação alopátrica. O isolamento reprodutivo é o que impede a retomada efetiva do cruzamento quando há reencontro.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      firstFish: { dx: stage(amount, 0, -.065), dy: stage(amount, 0, .09) },
      secondFish: { dx: stage(amount, 0, .065), dy: stage(amount, 0, .09) },
    })).layout,
    predict: { question: 'O que tende a diminuir após uma barreira separar populações?', options: ['O fluxo gênico', 'A ocorrência de qualquer mutação'], right: 0, why: 'A barreira reduz encontros e cruzamentos entre populações.' },
  },
], true);

// Lote 10 — Biomas, Sistemática e Invertebrados I. As pranchas trazem cada
// animal ou bioma isolado sobre fundo transparente, então as peças são os
// próprios organismos: nada fica para trás no fundo.
const biomesArt = '/visual-assets/biology-atlas/ecology-brazilian-biomes.webp';
const cladogramArt = '/visual-assets/biology-atlas/evolution-cladogram-nodes.webp';
const poriferaArt = '/visual-assets/biology-atlas/zoology-porifera-cnidaria.webp';
const molluscaArt = '/visual-assets/biology-atlas/zoology-mollusca-cutaway.webp';
const annelidaArt = '/visual-assets/biology-atlas/zoology-annelida-cutaway.webp';
const arthropodArt = '/visual-assets/biology-atlas/zoology-arthropods-insect.webp';

const BIOMES = ['cerrado', 'caatinga', 'amazon', 'atlantic', 'pantanal', 'pampa'] as const;

/**
 * Os biomas da etapa sobem e os outros recuam. A comparação é entre grupos,
 * então nada troca de lugar: mover um quadro de bioma por cima do vizinho
 * misturaria duas paisagens.
 */
function liftBiomes(frame: AnatomyFrame, raised: readonly (typeof BIOMES)[number][]) {
  return drawAtlasPieces(frame, 'return', amount => Object.fromEntries(BIOMES.map(name => [name, raised.includes(name)
    ? { scale: 1 + .045 * amount, dy: -.012 * amount }
    : { scale: 1 - .05 * amount, opacity: 1 - .38 * amount }]))).layout;
}

export const brazilianBiomesBiology = anatomyChapter('ecologia', 'Biomas brasileiros', 'Fator limitante', 'os seis biomas', [
  {
    art: biomesArt, rail: 'Água', title: ['Chuva', 'define a mata'], number: '49% · 12%',
    unit: 'Amazônia · Mata Atlântica restante', label: 'Florestas e semiárido', action: 'Ver fogo, cheia e campo',
    anchor: [.83, .25], diagram: 'Amazônia e Mata Atlântica, florestas úmidas, aparecem ao lado da Caatinga, o semiárido.',
    text: 'A Amazônia, com cerca de 49% do território, e a Mata Atlântica são florestas úmidas, densas e perenes. A Caatinga, único bioma exclusivamente brasileiro, recebe chuvas escassas e irregulares.',
    detail: 'Na Caatinga, a vegetação perde as folhas na seca e as cactáceas armazenam água no caule. Na Amazônia, a fertilidade está na biomassa: o solo é pobre e se esgota quando a floresta sai.',
    paint: frame => liftBiomes(frame, ['caatinga', 'amazon', 'atlantic']),
    predict: { question: 'Por que o cultivo após o desmatamento esgota o solo amazônico em poucos anos?', options: ['Os nutrientes estão na biomassa, não no solo', 'O solo amazônico é o mais fértil do país'], right: 0, why: 'A serapilheira é ciclada depressa e os nutrientes ficam na vegetação. Sem ela, o solo pobre se esgota.' },
  },
  {
    art: biomesArt, rail: 'Fogo e cheia', title: ['Fogo e', 'cheia'], number: '24%',
    unit: 'Área do Cerrado', label: 'Cerrado, Pantanal e Pampa', action: 'Rever as florestas',
    anchor: [.5, .78], diagram: 'O Cerrado, o Pantanal e o Pampa ganham destaque.',
    text: 'O Cerrado é uma savana de árvores tortuosas, casca grossa e raízes profundas, adaptada ao fogo. O Pantanal é definido pela cheia sazonal da planície. O Pampa tem campos de gramíneas em clima subtropical.',
    detail: 'As raízes profundas do Cerrado alcançam o lençol freático, e as árvores ficam verdes na seca. No Pantanal, a água das chuvas do planalto escoa devagar pela baixa declividade.',
    paint: frame => liftBiomes(frame, ['cerrado', 'pantanal', 'pampa']),
    predict: { question: 'O que define o Pantanal?', options: ['O regime de cheias sazonais', 'Uma vegetação exclusiva dele'], right: 0, why: 'A identidade do Pantanal é hidrológica: a planície alaga na cheia e seca na vazante.' },
  },
], true);

export const phylogeneticSystematicsBiology = anatomyChapter('ecologia', 'Classificação biológica e sistemática filogenética', 'Clado', 'os tetrápodes', [
  {
    art: cladogramArt, rail: 'Sinapomorfia', title: ['Novidade', 'compartilhada'], number: 'Âmnio',
    unit: 'Caráter derivado', label: 'Lagarto e ave', action: 'Ver os tetrápodes',
    anchor: [.79, .3], diagram: 'O lagarto e a ave se aproximam e formam um grupo. A salamandra fica de fora.',
    text: 'A cladística agrupa por caracteres derivados compartilhados, as sinapomorfias. O ovo amniótico une lagartos e aves num mesmo clado, do qual os anfíbios ficam fora.',
    detail: 'As aves descendem de dinossauros terópodes. Por isso "répteis" sem as aves é um grupo parafilético: reúne o ancestral e só parte dos descendentes.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      salamander: { dx: stage(amount, 0, -.015) },
      lizard: { dx: stage(amount, 0, .035) },
      bird: { dx: stage(amount, 0, -.045) },
    })).layout,
    predict: { question: 'Que tipo de caráter serve para agrupar em um clado?', options: ['Derivado e compartilhado', 'Ancestral, presente em todos'], right: 0, why: 'Só a novidade herdada de um ancestral exclusivo indica parentesco mais próximo.' },
  },
  {
    art: cladogramArt, rail: 'Monofilia', title: ['O ancestral', 'e todos'], number: '4 membros',
    unit: 'Tetrapoda', label: 'Os três tetrápodes', action: 'Rever os amniotas',
    anchor: [.2, .3], diagram: 'A salamandra se junta ao lagarto e à ave, e o grupo inteiro reúne os tetrápodes.',
    text: 'Um grupo monofilético reúne um ancestral e todos os seus descendentes. Os quatro membros locomotores unem anfíbios, répteis, aves e mamíferos em Tetrapoda.',
    detail: 'Na nomenclatura de Lineu, o nome científico é binomial: gênero com maiúscula e epíteto com minúscula, em itálico, como Homo sapiens.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      salamander: { dx: stage(amount, 0, .04) },
      lizard: { dx: stage(amount, 0, .01) },
      bird: { dx: stage(amount, 0, -.025) },
    })).layout,
    predict: { question: 'Por que a coluna vertebral não aproxima peixes e humanos num clado exclusivo?', options: ['Ela é ancestral de todos os vertebrados', 'Ela surgiu duas vezes'], right: 0, why: 'Caracteres ancestrais, as plesiomorfias, estão em todo o grupo e não separam linhagens.' },
  },
], true);

const spongeInflow: readonly AtlasCurve[] = [
  [[.03, .3], [.06, .32], [.09, .35], [.115, .4]],
  [[.03, .55], [.06, .55], [.09, .55], [.115, .55]],
  [[.22, .45], [.19, .46], [.16, .48], [.135, .5]],
];
const spongeOutflow: AtlasCurve = [[.125, .62], [.125, .42], [.125, .2], [.125, .02]];

export const poriferaCnidariaBiology = anatomyChapter('embriologia', 'Poríferos e cnidários', 'Organização', 'a esponja, o pólipo e a medusa', [
  {
    art: poriferaArt, rail: 'Poríferos', title: ['A água', 'atravessa'], number: 'Óstio → ósculo',
    unit: 'Fluxo pela esponja', label: 'Esponja em corte', action: 'Ver pólipo e medusa',
    anchor: [.12, .45], diagram: 'A água entra pelos poros da esponja, passa pelo átrio e sai pelo ósculo.',
    text: 'As esponjas não têm tecidos verdadeiros. A água entra pelos óstios, impulsionada pelos flagelos dos coanócitos que revestem o átrio, e sai pelo ósculo.',
    detail: 'Os coanócitos capturam partículas por fagocitose: a digestão é intracelular. Espículas ou fibras de espongina sustentam o corpo.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = drawAtlasPieces(frame, 'return', amount => ({ sponge: { scale: 1 + .03 * amount } }));
      const color = dark ? blue : '#2f6f9a';
      spongeInflow.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .3) % 1, color, still ? 1 : 2, still));
      atlasFlow(ctx, spongeOutflow, progress, color, still ? 1 : 3, still);
      return layout;
    },
    predict: { question: 'Por onde a água sai da esponja?', options: ['Pelo ósculo', 'Pelos óstios'], right: 0, why: 'Os óstios são os poros de entrada. A abertura maior no topo, o ósculo, é a saída.' },
  },
  {
    art: poriferaArt, rail: 'Cnidários', title: ['Pólipo e', 'medusa'], number: 'Boca ↑ · boca ↓',
    unit: 'Duas formas do mesmo plano', label: 'Pólipo e medusa', action: 'Rever a esponja',
    anchor: [.83, .35], diagram: 'A medusa vira de cabeça para baixo ao lado do pólipo: as duas formas têm o mesmo plano, invertido.',
    text: 'Cnidários têm tecidos verdadeiros e uma cavidade gastrovascular com uma só abertura. O pólipo é fixo, com a boca para cima; a medusa nada livre, com a boca para baixo.',
    detail: 'Na metagênese, como em Aurelia, a medusa produz gametas, a larva plânula se fixa e vira pólipo, e o pólipo gera novas medusas por brotamento. Os cnidócitos são exclusivos do filo.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      polyp: { scale: 1 + .02 * amount },
      medusa: { rotate: Math.PI * amount, dx: -.035 * amount },
    })).layout,
    predict: { question: 'Que forma dos cnidários é séssil?', options: ['O pólipo', 'A medusa'], right: 0, why: 'O pólipo vive fixo ao substrato; a medusa é a forma livre-natante.' },
  },
], true);

const squidJet: AtlasCurve = [[.78, .5], [.74, .52], [.7, .55], [.65, .58]];

export const molluscaBiology = anatomyChapter('embriologia', 'Moluscos', 'Plano corporal', 'o caramujo, o mexilhão e a lula', [
  {
    art: molluscaArt, rail: 'Gastrópodes e bivalves', title: ['Pé, manto e', 'massa visceral'], number: '3 regiões',
    unit: 'Cabeça · pé · massa visceral', label: 'Caramujo e mexilhão', action: 'Ver a propulsão a jato',
    anchor: [.16, .45], diagram: 'O caramujo desliza sobre o pé, e o mexilhão aparece aberto entre as duas valvas.',
    text: 'Moluscos têm corpo mole, não segmentado, com cabeça, pé muscular e massa visceral coberta pelo manto. Gastrópodes rastejam sobre o pé; bivalves têm concha de duas valvas e filtram partículas com as brânquias.',
    detail: 'O manto secreta a concha, e é ele, não a concha, o caráter definidor do filo. Bivalves não têm rádula nem cabeça diferenciada.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      snail: { dx: .02 * amount },
      mussel: { scale: 1 + .035 * amount },
    })).layout,
    predict: { question: 'Que estrutura secreta a concha dos moluscos?', options: ['O manto', 'O pé'], right: 0, why: 'O manto é a dobra que cobre a massa visceral e produz a concha calcária.' },
  },
  {
    art: molluscaArt, rail: 'Cefalópodes', title: ['Jato pelo', 'sifão'], number: 'Circulação fechada',
    unit: 'Exceção no filo', label: 'Lula em corte', action: 'Rever o plano corporal',
    anchor: [.84, .45], diagram: 'A água sai pelo sifão em direção à cabeça, e a lula avança com o manto à frente.',
    text: 'Nos cefalópodes, o pé virou tentáculos ao redor da cabeça. A contração do manto expulsa água pelo sifão, e o jato empurra o animal no sentido oposto.',
    detail: 'Lulas e polvos têm circulação fechada e o sistema nervoso mais desenvolvido entre os invertebrados. A concha da lula é interna e reduzida.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout, follow } = drawAtlasPieces(frame, 'reset', amount => ({ squid: { dx: stage(amount, -.012, .012) } }));
      const [a, b, c, d] = squidJet.map(point => follow('squid', point));
      atlasFlow(ctx, [a, b, c, d], progress, dark ? blue : '#2f6f9a', still ? 1 : 3, still);
      return layout;
    },
    predict: { question: 'Para que lado a lula se move quando expulsa água pelo sifão?', options: ['Para o lado oposto ao jato', 'Para o mesmo lado do jato'], right: 0, why: 'O jato empurra a água num sentido e o corpo no outro, por ação e reação.' },
  },
], true);

const SEGMENTS = ['segment0', 'segment1', 'segment2', 'segment3', 'segment4', 'segment5'] as const;

export const annelidaBiology = anatomyChapter('embriologia', 'Anelídeos', 'Metameria', 'a minhoca em corte', [
  {
    art: annelidaArt, rail: 'Metameria', title: ['Anéis', 'repetidos'], number: 'Septos',
    unit: 'Câmaras celomáticas', label: 'Corte longitudinal', action: 'Ver o celoma',
    anchor: [.3, .72], diagram: 'Os metâmeros do corte longitudinal se separam nos septos e voltam a se juntar.',
    text: 'O corpo dos anelídeos é dividido em metâmeros. Septos internos separam as câmaras do celoma, e cada metâmero repete estruturas como nefrídios, gânglios e vasos.',
    detail: 'Com as câmaras isoladas, a musculatura circular e a longitudinal se contraem em segmentos diferentes ao mesmo tempo. É essa onda peristáltica que faz a minhoca avançar.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => Object.fromEntries(
      SEGMENTS.map((name, index) => [name, { dx: (index - 2.5) * .012 * amount }]),
    )).layout,
    predict: { question: 'O que separa as câmaras do celoma de um anelídeo?', options: ['Os septos', 'O clitelo'], right: 0, why: 'Os septos dividem o celoma em câmaras, uma por metâmero.' },
  },
  {
    art: annelidaArt, rail: 'Celoma', title: ['Esqueleto', 'hidrostático'], number: 'Triblástico',
    unit: 'Celomado', label: 'Corte transversal', action: 'Rever a metameria',
    anchor: [.81, .72], diagram: 'O corte transversal mostra o tubo digestório no celoma, e a minhoca avança.',
    text: 'O celoma cheio de líquido funciona como esqueleto hidrostático: a musculatura comprime o líquido e o segmento alonga ou encurta. O tubo digestório atravessa o celoma de ponta a ponta.',
    detail: 'A minhoca é oligoqueta: tem poucas cerdas por segmento e clitelo, que secreta o casulo. Ao escavar, aera o solo, e seus coprólitos devolvem nutrientes às plantas.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      worm: { dx: .02 * amount },
      section: { scale: 1 + .04 * amount },
    })).layout,
    predict: { question: 'Que estrutura funciona como esqueleto hidrostático na minhoca?', options: ['O celoma cheio de líquido', 'O exoesqueleto de quitina'], right: 0, why: 'O líquido incompressível do celoma transmite a força dos músculos.' },
  },
], true);

export const arthropodsBiology = anatomyChapter('embriologia', 'Artrópodes: insetos, crustáceos e miriápodes', 'Exoesqueleto', 'os artrópodes', [
  {
    art: arthropodArt, rail: 'Grupos', title: ['Apêndices', 'articulados'], number: '3 · 2 · muitos',
    unit: 'Pares de patas e antenas', label: 'Gafanhoto, lagostim e lacraia', action: 'Ver a metamorfose',
    anchor: [.5, .2], diagram: 'Inseto, crustáceo e miriápode se destacam um de cada vez.',
    text: 'Insetos têm cabeça, tórax e abdome, três pares de patas e um par de antenas. Crustáceos têm dois pares de antenas e cefalotórax. Miriápodes têm o corpo em muitos segmentos.',
    detail: 'O exoesqueleto de quitina protege e reduz a perda de água, mas não cresce: o crescimento exige mudas, as ecdises, controladas pela ecdisona. Lacraias têm um par de patas por segmento.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => Object.fromEntries(
      (['grasshopper', 'crayfish', 'centipede'] as const).map((name, index) => [name, { scale: 1 + .05 * staggered(amount, index, 3, 0, 1, .5) }]),
    )).layout,
    predict: { question: 'Que grupo tem dois pares de antenas?', options: ['Crustáceos', 'Insetos'], right: 0, why: 'Dois pares de antenas são exclusivos dos crustáceos entre os artrópodes.' },
  },
  {
    art: arthropodArt, rail: 'Metamorfose', title: ['Larva, pupa', 'e adulto'], number: 'Holometábolo',
    unit: 'Desenvolvimento completo', label: 'Lagarta, pupa e borboleta', action: 'Rever os grupos',
    anchor: [.78, .78], diagram: 'A lagarta avança até a pupa, e a borboleta abre as asas por último.',
    text: 'Na metamorfose completa, a larva se alimenta e cresce, a pupa reorganiza o corpo e o adulto emerge com asas. A borboleta é holometábola.',
    detail: 'Hemimetábolos, como o gafanhoto, têm ninfas parecidas com o adulto e não passam por pupa. Ametábolos não têm metamorfose.',
    // A larva some dentro da pupa nesta etapa: a etiqueta dela ficaria sem dono.
    marks: [
      { text: 'Pupa', at: [.45, .76], to: [.44, 1.04] },
      { text: 'Adulto', at: [.775, .70], to: [.86, 1.04] },
    ],
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      caterpillar: { dx: stage(amount, 0, .26, 0, .45), scale: stage(amount, 1, .32, 0, .45), opacity: stage(amount, 1, .56, .25, .45) },
      pupa: { scale: stage(amount, 1, 1.08, .3, .6) },
      butterfly: { scale: stage(amount, .82, 1, .5, .95), opacity: stage(amount, .6, 1, .5, .8) },
    })).layout,
    predict: { question: 'Que estágio existe só no desenvolvimento holometábolo?', options: ['A pupa', 'A ninfa'], right: 0, why: 'A pupa é o estágio de reorganização da metamorfose completa. A ninfa é dos hemimetábolos.' },
  },
], true);

// Lote 11 — Aracnídeos, Equinodermos, Peixes e Tetrápodes.
const arachnidArt = '/visual-assets/biology-atlas/zoology-arachnid-cutaway.webp';
const echinodermArt = '/visual-assets/biology-atlas/zoology-echinoderm-cutaway.webp';
const chordateArt = '/visual-assets/biology-atlas/zoology-chordates-fish.webp';
const amnioteArt = '/visual-assets/biology-atlas/zoology-amniote-egg-heart.webp';
const venous = '#4f7fb8';
const arterial = '#b8332c';

/** As peças nomeadas sobem; as outras recuam, sem trocar de lugar. */
function focusPieces(frame: AnatomyFrame, names: readonly string[], raised: readonly string[]) {
  return drawAtlasPieces(frame, 'return', amount => Object.fromEntries(names.map(name => [name, raised.includes(name)
    ? { scale: 1 + .04 * amount }
    : { scale: 1 - .04 * amount, opacity: 1 - .36 * amount }])));
}

const bookLungAir: readonly AtlasCurve[] = [
  [[.445, .77], [.5, .6], [.58, .45], [.66, .33]],
  [[.445, .77], [.52, .66], [.6, .58], [.68, .52]],
  [[.445, .77], [.5, .72], [.57, .7], [.63, .68]],
];

export const arachnidsBiology = anatomyChapter('embriologia', 'Artrópodes: aracnídeos', 'Quelicerados', 'a aranha e seus órgãos', [
  {
    art: arachnidArt, rail: 'Quelicerados', title: ['Oito patas,', 'sem antenas'], number: '4 pares',
    unit: 'Patas locomotoras', label: 'Aranha vista de cima', action: 'Ver a respiração',
    anchor: [.21, .37], diagram: 'A aranha se destaca, com o cefalotórax à frente e o abdome atrás.',
    text: 'O corpo dos aracnídeos tem cefalotórax e abdome. Não há antenas nem mandíbulas: o primeiro par de apêndices são as quelíceras, que perfuram e inoculam, e o segundo, os pedipalpos.',
    detail: 'Quatro pares de patas locomotoras são o critério mais rápido de identificação. Nos escorpiões, os pedipalpos viram pinças.',
    paint: frame => focusPieces(frame, ['spider', 'bookLung', 'spinnerets'], ['spider']).layout,
    predict: { question: 'Que par de apêndices perfura a presa e inocula veneno?', options: ['As quelíceras', 'Os pedipalpos'], right: 0, why: 'As quelíceras são o primeiro par de apêndices. Os pedipalpos manipulam e percebem.' },
  },
  {
    art: arachnidArt, rail: 'Filotraqueia', title: ['Ar entre', 'lâminas'], number: 'Pulmão foliáceo',
    unit: 'Respiração', label: 'Filotraqueia e fiandeiras', action: 'Rever o corpo',
    anchor: [.58, .5], diagram: 'O ar entra pela abertura e passa entre as lâminas da filotraqueia. As fiandeiras ficam na ponta do abdome.',
    text: 'A filotraqueia, ou pulmão foliáceo, empilha lâminas como páginas de um livro. O ar passa entre elas, e a hemolinfa circula por dentro, trocando gases pela superfície fina.',
    detail: 'Alguns aracnídeos respiram também por traqueias. A excreção usa túbulos de Malpighi e glândulas coxais, com eliminação de guanina. As fiandeiras produzem a seda.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = focusPieces(frame, ['spider', 'bookLung', 'spinnerets'], ['bookLung', 'spinnerets']);
      bookLungAir.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .33) % 1, dark ? blue : '#2f6f9a', still ? 1 : 2, still));
      return layout;
    },
    predict: { question: 'Por que a filotraqueia tem tantas lâminas?', options: ['Para ampliar a superfície de troca', 'Para guardar a seda'], right: 0, why: 'Muitas lâminas finas somam uma área grande de contato entre ar e hemolinfa.' },
  },
], true);

const STAR_CENTER: AtlasPoint = [.335, .455];
const starArms: readonly AtlasPoint[] = [[.36, .1], [.08, .34], [.6, .34], [.16, .82], [.5, .8]];
const radialCanals: readonly AtlasCurve[] = starArms.map(([x, y]) => {
  const [cx, cy] = STAR_CENTER;
  const at = (t: number): AtlasPoint => [cx + (x - cx) * t, cy + (y - cy) * t];
  return [at(.12), at(.4), at(.7), at(1)];
});

// O pé ambulacrário não é peça: recortado acima da rocha, ao girar ele abria
// uma fresta clara na linha do corte. A água descendo pelo pé mostra o mesmo
// mecanismo sem descolar a pintura.
const tubeFeet: readonly AtlasCurve[] = [
  [[.73, .6], [.73, .67], [.72, .74], [.71, .82]],
  [[.85, .6], [.85, .67], [.84, .74], [.83, .82]],
];

export const echinodermsBiology = anatomyChapter('embriologia', 'Equinodermos', 'Simetria', 'a estrela-do-mar e a larva', [
  {
    art: echinodermArt, rail: 'Ambulacrário', title: ['Água que', 'move os pés'], number: '5 canais',
    unit: 'Um por braço', label: 'Canais radiais', action: 'Ver a simetria',
    anchor: [.79, .66], diagram: 'A água corre do centro para os cinco braços e desce pelos pés ambulacrários até as ventosas.',
    text: 'O sistema ambulacrário é uma rede de canais com água do mar. A água entra pelo madreporito, passa pelo canal circular e segue por cinco canais radiais até os pés ambulacrários.',
    detail: 'Quando a ampola na base do pé se contrai, empurra água para o pé, que se estende; a ventosa adere e o pé traciona o corpo. A força somada abre as valvas de um bivalve.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = drawAtlasPieces(frame, 'return', amount => ({ star: { scale: 1 + .02 * amount } }));
      const color = dark ? blue : '#2f6f9a';
      radialCanals.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .2) % 1, color, still ? 1 : 2, still));
      tubeFeet.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .5) % 1, color, still ? 1 : 2, still));
      return layout;
    },
    predict: { question: 'O que faz o pé ambulacrário se estender?', options: ['A água empurrada pela ampola', 'A contração de um exoesqueleto'], right: 0, why: 'O sistema é hidráulico: a ampola se contrai e a água enche o pé.' },
  },
  {
    art: echinodermArt, rail: 'Pentarradial', title: ['Bilateral', 'e radial'], number: '72°',
    unit: 'Um quinto de volta', label: 'Estrela e larva', action: 'Rever os canais',
    anchor: [.8, .2], diagram: 'A estrela gira um quinto de volta e volta a coincidir consigo. A larva, ao lado, só tem um plano de simetria.',
    text: 'O adulto tem simetria pentarradial: girar a estrela um quinto de volta a deixa igual. A larva é bilateral, o que mostra que a simetria radial é secundária.',
    detail: 'O endoesqueleto calcário, de origem mesodérmica, e o desenvolvimento deuterostômio aproximam os equinodermos dos cordados. São todos marinhos.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      star: { rotate: stage(amount, 0, Math.PI * 2 / 5) },
      larva: { dy: -.02 * Math.sin(amount * Math.PI * 2) },
    })).layout,
    predict: { question: 'Que fase dos equinodermos tem simetria bilateral?', options: ['A larva', 'O adulto'], right: 0, why: 'A larva é bilateral; a simetria pentarradial aparece no adulto.' },
  },
], true);

const amphioxusWater: readonly AtlasCurve[] = [
  [[.015, .29], [.05, .29], [.09, .29], [.13, .3]],
  [[.12, .3], [.17, .33], [.22, .35], [.27, .36]],
];
const gillWater: readonly AtlasCurve[] = [.58, .66, .74, .82].map(y => [[.63, y], [.73, y], [.83, y + .01], [.93, y + .02]] as const);
const fishBlood: AtlasCurve = [[.06, .74], [.18, .7], [.3, .8], [.39, .87]];

export const chordatesFishBiology = anatomyChapter('embriologia', 'Introdução aos cordados e os peixes', 'Cordados', 'o anfioxo e o peixe', [
  {
    art: chordateArt, rail: 'Cordados', title: ['Quatro', 'marcas'], number: '4',
    unit: 'Caracteres dos cordados', label: 'Anfioxo em corte', action: 'Ver as brânquias',
    anchor: [.2, .22], diagram: 'A água entra pela boca do anfioxo e sai pelas fendas da faringe.',
    text: 'Notocorda, tubo nervoso dorsal, fendas faringianas e cauda pós-anal definem os cordados. O anfioxo mantém as quatro no adulto e filtra a água que passa pelas fendas.',
    detail: 'Nos vertebrados, a notocorda é substituída pela coluna vertebral. O tubo nervoso dos cordados é dorsal e oco, o oposto do cordão ventral e maciço de anelídeos e artrópodes.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout, follow } = drawAtlasPieces(frame, 'return', amount => ({ amphioxus: { dx: .015 * amount } }));
      amphioxusWater.forEach((path, index) => {
        const [a, b, c, d] = path.map(point => follow('amphioxus', point));
        atlasFlow(ctx, [a, b, c, d], (progress + index * .5) % 1, dark ? blue : '#2f6f9a', still ? 1 : 2, still);
      });
      return layout;
    },
    predict: { question: 'Onde fica o tubo nervoso dos cordados?', options: ['Dorsal, acima do tubo digestório', 'Ventral, abaixo do tubo digestório'], right: 0, why: 'O tubo nervoso dorsal e oco é uma das quatro marcas do filo.' },
  },
  {
    art: chordateArt, rail: 'Peixes', title: ['Brânquias e', 'coração'], number: '2 cavidades',
    unit: 'Átrio e ventrículo', label: 'Brânquias e coração', action: 'Rever os cordados',
    anchor: [.78, .7], diagram: 'A água passa pelos filamentos das brânquias, e o sangue venoso atravessa o coração de duas cavidades.',
    text: 'Nos peixes, a água passa pelos filamentos das brânquias, onde o sangue capta oxigênio. O coração tem um átrio e um ventrículo e bombeia só sangue venoso, que vai às brânquias.',
    detail: 'A circulação é simples: o sangue passa uma vez pelo coração a cada volta. Peixes ósseos têm opérculo protegendo as brânquias e bexiga natatória.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = drawAtlasPieces(frame, 'return', amount => ({ gills: { scale: 1 + .03 * amount }, fishHeart: { scale: 1 + .04 * amount } }));
      gillWater.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .25) % 1, dark ? blue : '#2f6f9a', still ? 1 : 2, still));
      atlasFlow(ctx, fishBlood, progress, dark ? '#9cc3ff' : venous, still ? 1 : 3, still);
      return layout;
    },
    predict: { question: 'Que sangue passa pelo coração de um peixe?', options: ['Venoso', 'Arterial'], right: 0, why: 'O coração recebe o sangue do corpo e o manda às brânquias, onde ele é oxigenado.' },
  },
], true);

const eggFlows: readonly AtlasCurve[] = [
  [[.3, .8], [.29, .68], [.28, .6], [.24, .52]],
  [[.33, .2], [.32, .3], [.3, .4], [.28, .5]],
];
const threeChamberBlood: readonly [AtlasCurve, string][] = [
  [[[.5, .22], [.53, .32], [.57, .48], [.6, .64]], venous],
  [[[.69, .22], [.66, .32], [.63, .48], [.61, .64]], arterial],
];
const fourChamberBlood: readonly [AtlasCurve, string][] = [
  [[[.78, .14], [.79, .3], [.8, .48], [.82, .64]], venous],
  [[[.96, .32], [.93, .4], [.91, .5], [.9, .64]], arterial],
];

export const tetrapodsBiology = anatomyChapter('embriologia', 'Cordados tetrápodes', 'Independência da água', 'o ovo amniótico e os corações', [
  {
    art: amnioteArt, rail: 'Ovo amniótico', title: ['Um lago', 'dentro da casca'], number: '4 anexos',
    unit: 'Âmnio · córion · alantoide · saco vitelino', label: 'Ovo em corte', action: 'Ver os corações',
    anchor: [.22, .45], diagram: 'O vitelo alimenta o embrião pelos vasos do saco vitelino, e a alantoide troca gases perto da casca.',
    text: 'O ovo amniótico, com casca e quatro anexos, permite o desenvolvimento fora da água. O âmnio envolve o embrião em líquido, o saco vitelino nutre, e a alantoide troca gases e guarda excretas.',
    detail: 'O ovo revestido exige fecundação interna. Répteis e aves excretam ácido úrico, insolúvel, que fica guardado na alantoide sem intoxicar o embrião.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = focusPieces(frame, ['egg', 'threeChambers', 'fourChambers'], ['egg']);
      atlasFlow(ctx, eggFlows[0], progress, dark ? amber : '#a8741a', still ? 1 : 2, still);
      atlasFlow(ctx, eggFlows[1], (progress + .5) % 1, dark ? salmon : arterial, still ? 1 : 2, still);
      return layout;
    },
    predict: { question: 'Que anexo envolve o embrião em líquido?', options: ['O âmnio', 'A alantoide'], right: 0, why: 'O âmnio forma a bolsa de líquido que protege o embrião.' },
  },
  {
    art: amnioteArt, rail: 'Coração', title: ['Três ou', 'quatro'], number: '3 · 4',
    unit: 'Cavidades: anfíbio · ave e mamífero', label: 'Corações comparados', action: 'Rever o ovo',
    anchor: [.86, .55], diagram: 'No coração de três cavidades, o sangue venoso e o arterial chegam ao mesmo ventrículo. No de quatro, o septo os mantém separados.',
    text: 'Anfíbios têm dois átrios e um ventrículo, onde o sangue venoso e o arterial podem se misturar. Aves e mamíferos têm quatro cavidades e separam totalmente as duas circulações.',
    detail: 'Na maioria dos répteis, o septo ventricular é incompleto; nos crocodilianos, o coração já tem quatro cavidades. A separação completa sustenta a endotermia de aves e mamíferos.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = focusPieces(frame, ['egg', 'threeChambers', 'fourChambers'], ['threeChambers', 'fourChambers']);
      [...threeChamberBlood, ...fourChamberBlood].forEach(([path, color], index) => atlasFlow(
        ctx, path, (progress + index * .25) % 1, dark ? (color === venous ? '#9cc3ff' : salmon) : color, still ? 1 : 2, still,
      ));
      return layout;
    },
    predict: { question: 'Em que coração o sangue venoso e o arterial chegam ao mesmo ventrículo?', options: ['No de três cavidades', 'No de quatro cavidades'], right: 0, why: 'Com um só ventrículo, as duas correntes chegam à mesma câmara.' },
  },
], true);

const prokaryoteArt = '/visual-assets/biology-atlas/micro-prokaryote-cutaway.webp';
const fungiArt = '/visual-assets/biology-atlas/micro-fungi-mycelium.webp';
const algaeArt = '/visual-assets/biology-atlas/micro-algae-diversity.webp';
const lifeCycleArt = '/visual-assets/biology-atlas/biology-life-cycles.webp';

export const prokaryotesBiology = anatomyChapter('embriologia', 'Procariotos', 'Célula sem núcleo', 'a bactéria em corte', [
  {
    art: prokaryoteArt, rail: 'Nucleoide', title: ['Sem núcleo,', 'com nucleoide'], number: '1 cromossomo',
    unit: 'Circular, sem carioteca', label: 'Bactéria em corte', action: 'Ver a bipartição',
    anchor: [.2, .5], diagram: 'A bactéria em corte se destaca: parede, membrana e o citoplasma com o nucleoide no centro e os ribossomos ao redor.',
    text: 'Procariotos não têm núcleo nem organelas membranosas. O cromossomo circular fica condensado no nucleoide, solto no citoplasma; plasmídeos são anéis menores de DNA extra.',
    detail: 'Por fora da membrana há a parede de peptidoglicano, e muitas bactérias têm flagelos e fímbrias. Os ribossomos são 70S, menores que os dos eucariontes.',
    paint: frame => focusPieces(frame, ['cell', 'daughterA', 'daughterB'], ['cell']).layout,
    predict: { question: 'Onde fica o DNA de uma bactéria?', options: ['No nucleoide, solto no citoplasma', 'Num núcleo com carioteca'], right: 0, why: 'Não há carioteca: o cromossomo circular ocupa uma região do citoplasma, o nucleoide.' },
  },
  {
    art: prokaryoteArt, rail: 'Bipartição', title: ['Uma célula,', 'duas'], number: '~20 min',
    unit: 'Por geração, em cultura ideal', label: 'Células-filhas', action: 'Rever a célula',
    anchor: [.72, .5], diagram: 'As duas células-filhas, ainda encostadas, se afastam depois do septo.',
    text: 'Na bipartição, a bactéria duplica o cromossomo, cresce e forma um septo no meio. Cada célula-filha leva uma cópia e é geneticamente idêntica à outra.',
    detail: 'Sem meiose, a variabilidade vem de mutação e de três vias de troca de DNA: transformação, transdução por vírus e conjugação pelo pilus.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      cell: { opacity: 1 - .3 * stage(amount, 0, 1, 0, .3) },
      daughterA: { dx: stage(amount, .07, 0, .1, .8), solid: true },
      daughterB: { dx: stage(amount, -.07, 0, .1, .8), solid: true },
    })).layout,
    predict: { question: 'Por que uma cultura de bactérias cresce tão depressa?', options: ['Cada bipartição dobra a população', 'Cada célula libera muitos esporos'], right: 0, why: 'Uma célula vira duas a cada geração, e a população cresce em progressão geométrica.' },
  },
], true);

const fungiSpores = piecesNamed(fungiArt, 'spore');
const hyphaFlows: readonly AtlasCurve[] = [
  [[.33, .72], [.38, .68], [.44, .64], [.49, .62]],
  [[.67, .56], [.62, .58], [.57, .6], [.52, .62]],
  [[.5, .93], [.5, .84], [.5, .74], [.5, .65]],
];
const mycorrhizaWater: readonly AtlasCurve[] = [
  [[.75, .44], [.78, .46], [.81, .48], [.84, .5]],
  [[.95, .6], [.92, .58], [.89, .58], [.86, .58]],
];
const mycorrhizaSugar: AtlasCurve = [[.85, .66], [.87, .68], [.89, .71], [.92, .74]];

export const fungiBiology = anatomyChapter('embriologia', 'Fungos', 'Micélio', 'o cogumelo, o micélio e a micorriza', [
  {
    art: fungiArt, rail: 'Esporos', title: ['Chapéu que', 'solta esporos'], number: 'Lamelas',
    unit: 'Esporos sob o chapéu', label: 'Cogumelo e esporos', action: 'Ver o micélio',
    anchor: [.18, .33], diagram: 'Os esporos saem das lamelas, sob o chapéu, e se espalham pelo ar.',
    text: 'O cogumelo é só o corpo de frutificação. Nas lamelas, os basídios formam esporos por meiose, e o vento os leva para longe.',
    detail: 'Zigomicetos formam zigósporo, ascomicetos formam esporos em ascos e basidiomicetos em basídios. A reprodução assexuada usa esporos de mitose, brotamento ou fragmentação.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => Object.fromEntries(fungiSpores.map((name, index) => {
      const out = staggered(amount, index, fungiSpores.length, 0, 1, .5);
      return [name, { dx: -.2 * (1 - out), dy: .18 * (1 - out), scale: .5 + .5 * out, opacity: .6 + .4 * out }];
    }))).layout,
    predict: { question: 'O cogumelo é o fungo inteiro?', options: ['Não, é o corpo de frutificação', 'Sim, o corpo todo é o chapéu'], right: 0, why: 'O corpo do fungo é o micélio no substrato; o cogumelo só forma e solta esporos.' },
  },
  {
    art: fungiArt, rail: 'Micorriza', title: ['Hifas que', 'trocam'], number: 'Micorriza',
    unit: 'Mutualismo com a raiz', label: 'Micélio e raiz', action: 'Rever o cogumelo',
    anchor: [.84, .55], diagram: 'No micélio, o alimento digerido corre pelas hifas. Na raiz, água e fósforo entram pelas hifas e o açúcar da planta sai para o fungo.',
    text: 'O fungo lança enzimas no substrato e absorve o que foi digerido fora do corpo. As hifas, ramificadas, dão a maior superfície de contato possível.',
    detail: 'Na micorriza, as hifas ampliam a absorção de água e de fósforo da raiz e recebem açúcares da planta. No líquen, o fungo se associa a uma alga ou cianobactéria.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = focusPieces(frame, ['mushroom', ...fungiSpores, 'mycelium', 'root'], ['mycelium', 'root']);
      const water = dark ? blue : '#2f6f9a';
      const sugar = dark ? amber : '#9a6a1c';
      hyphaFlows.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .33) % 1, sugar, still ? 1 : 2, still));
      mycorrhizaWater.forEach((path, index) => atlasFlow(ctx, path, (progress + index * .5) % 1, water, still ? 1 : 2, still));
      atlasFlow(ctx, mycorrhizaSugar, (progress + .25) % 1, sugar, still ? 1 : 2, still);
      return layout;
    },
    predict: { question: 'O que a planta ganha com a micorriza?', options: ['Mais água e fósforo', 'Açúcar produzido pelo fungo'], right: 0, why: 'O fungo não faz fotossíntese: recebe açúcar da planta e devolve água e fósforo.' },
  },
], true);

const diatoms = piecesNamed(algaeArt, 'diatom');
const dinoflagellates = piecesNamed(algaeArt, 'dino');

export const algaeBiology = anatomyChapter('embriologia', 'Algas', 'Talo', 'o fitoplâncton e a alga parda', [
  {
    art: algaeArt, rail: 'Fitoplâncton', title: ['Metade do', 'oxigênio'], number: '~50%',
    unit: 'Da produção primária do planeta', label: 'Diatomáceas e dinoflagelados', action: 'Ver a alga parda',
    anchor: [.11, .21], diagram: 'Diatomáceas, à esquerda, e dinoflagelados, à direita, flutuam enquanto a alga parda recua.',
    text: 'O fitoplâncton marinho, sobretudo diatomáceas e dinoflagelados, faz cerca de metade da fotossíntese do planeta e sustenta as cadeias alimentares do oceano.',
    detail: 'Diatomáceas têm carapaça de sílica em duas metades. Dinoflagelados têm placas de celulose e dois flagelos; sua proliferação causa a maré vermelha.',
    paint: frame => {
      const drift = [...diatoms, ...dinoflagellates];
      return drawAtlasPieces(frame, 'return', amount => ({
        kelp: { scale: 1 - .04 * amount, opacity: 1 - .36 * amount },
        ...Object.fromEntries(drift.map((name, index) => [name, {
          dy: (index % 2 ? .014 : -.014) * amount,
          rotate: (index % 3 - 1) * .08 * amount,
        }])),
      })).layout;
    },
    predict: { question: 'Por que o fitoplâncton importa para o oxigênio da atmosfera?', options: ['Faz cerca de metade da fotossíntese do planeta', 'Respira menos que as plantas'], right: 0, why: 'A produção primária marinha é comparável à terrestre, e o fitoplâncton é quase toda ela.' },
  },
  {
    art: algaeArt, rail: 'Talo', title: ['Talo, não', 'planta'], number: 'Fucoxantina',
    unit: 'Pigmento das algas pardas', label: 'Alga parda', action: 'Rever o fitoplâncton',
    anchor: [.47, .35], diagram: 'A alga parda balança presa ao fundo pelo apressório; os flutuadores mantêm as lâminas perto da luz.',
    text: 'O corpo da alga é um talo: não tem raiz, caule nem folha verdadeiros, nem tecido condutor. O apressório só fixa, e os flutuadores cheios de gás erguem as lâminas.',
    detail: 'A água absorve primeiro o vermelho. Verdes, com clorofila b, ficam no raso; pardas, com fucoxantina, no meio; vermelhas, com ficoeritrina, que absorve azul-verde, vão mais fundo.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      kelp: { rotate: .05 * Math.sin(amount * Math.PI * 2), pivot: [.45, .93] },
      ...Object.fromEntries([...diatoms, ...dinoflagellates].map(name => [name, { scale: 1 - .04 * amount, opacity: 1 - .36 * amount }])),
    })).layout,
    predict: { question: 'Por que a alga parda não é considerada planta?', options: ['Não tem tecido condutor nem órgãos verdadeiros', 'Não faz fotossíntese'], right: 0, why: 'Ela fotossintetiza, mas o talo não tem raiz, caule, folha nem vasos.' },
  },
], true);

const fernSpores = piecesNamed(lifeCycleArt, 'spore');
const spermSwim: AtlasCurve = [[.27, .8], [.26, .74], [.28, .68], [.3, .64]];

export const lifeCyclesBiology = anatomyChapter('embriologia', 'Ciclos de vida', 'Alternância de gerações', 'o ciclo da samambaia', [
  {
    art: lifeCycleArt, rail: 'Esporófito', title: ['Meiose', 'no soro'], number: '2n → n',
    unit: 'Esporos formados por meiose', label: 'Fronde com soros', action: 'Ver o protalo',
    anchor: [.33, .18], diagram: 'Os esporos saem dos soros, sob a fronde, e se espalham.',
    text: 'A samambaia que se vê é o esporófito, diploide. Nos esporângios, agrupados em soros sob a fronde, a meiose forma esporos haploides.',
    detail: 'Em planta, a meiose produz esporos, não gametas. O esporo germina sozinho e cresce por mitose até formar o gametófito.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => Object.fromEntries(fernSpores.map((name, index) => {
      const out = staggered(amount, index, fernSpores.length, 0, 1, .5);
      return [name, { dx: -.3 * (1 - out), dy: -.04 * (1 - out), scale: .4 + .6 * out, opacity: .6 + .4 * out }];
    }))).layout,
    predict: { question: 'O que a meiose produz no esporófito da samambaia?', options: ['Esporos', 'Gametas'], right: 0, why: 'Na planta, a meiose ocorre nos esporângios e forma esporos haploides.' },
  },
  {
    art: lifeCycleArt, rail: 'Gametófito', title: ['Protalo', 'haploide'], number: 'n → 2n',
    unit: 'Gameta por mitose, fecundação na água', label: 'Protalo e jovem esporófito', action: 'Rever a fronde',
    anchor: [.3, .66], diagram: 'O anterozoide nada no filme de água até a oosfera, e o novo esporófito cresce sobre o protalo.',
    text: 'O protalo é o gametófito, haploide e independente. Ele forma gametas por mitose; o anterozoide precisa de água para nadar até a oosfera.',
    detail: 'A fecundação restaura o 2n. O zigoto vira o novo esporófito, que cresce sobre o protalo até se tornar independente. Nos musgos, a dominância se inverte.',
    paint: frame => {
      const { ctx, progress, still, dark } = frame;
      const { layout } = drawAtlasPieces(frame, 'reset', amount => ({
        young: { scale: stage(amount, .6, 1, .2, 1), pivot: [.705, .88] },
        frond: { scale: 1 - .04 * amount, opacity: 1 - .36 * amount },
      }));
      atlasFlow(ctx, spermSwim, progress, dark ? blue : '#2f6f9a', still ? 1 : 2, still);
      return layout;
    },
    predict: { question: 'Como o protalo forma gametas?', options: ['Por mitose', 'Por meiose'], right: 0, why: 'O protalo já é haploide: a redução aconteceu antes, na formação do esporo.' },
  },
], true);

const bryoArt = '/visual-assets/biology-atlas/botany-bryo-pterido.webp';
const seedPlantArt = '/visual-assets/biology-atlas/botany-gymno-angio.webp';
const histologyArt = '/visual-assets/biology-atlas/botany-plant-histology.webp';
const leafSectionArt = '/visual-assets/biology-atlas/botany-leaf-cross-section.webp';
const xylemArt = '/visual-assets/biology-atlas/botany-xylem-cohesion.webp';
const phloemArt = '/visual-assets/biology-atlas/botany-phloem-munch.webp';
const hormoneArt = '/visual-assets/biology-atlas/botany-plant-hormones.webp';

/** Cada fluxo da lista passa com um deslocamento de fase próprio. */
function flows(frame: AnatomyFrame, paths: readonly AtlasCurve[], color: string) {
  const { ctx, progress, still } = frame;
  paths.forEach((path, index) => atlasFlow(ctx, path, (progress + index / paths.length) % 1, color, still ? 1 : 2, still));
}
const waterOf = (frame: AnatomyFrame) => frame.dark ? blue : '#2f6f9a';
const sugarOf = (frame: AnatomyFrame) => frame.dark ? amber : '#9a6a1c';

const BRYO_PIECES = ['moss', 'fern', 'pinna', 'prothallus', 'capsule'];
const capsuleSpores: readonly AtlasCurve[] = [
  [[.87, .31], [.86, .25], [.84, .19], [.81, .14]],
  [[.9, .31], [.92, .25], [.95, .2], [.98, .16]],
];
const fernSap: AtlasCurve = [[.345, .84], [.36, .6], [.39, .35], [.45, .05]];
const prothallusSwim: AtlasCurve = [[.69, .72], [.68, .68], [.67, .64], [.66, .6]];

export const bryophytesPteridophytesBiology = anatomyChapter('embriologia', 'Plantas terrestres I: briófitas e pteridófitas', 'Conquista da terra', 'o musgo e a samambaia', [
  {
    art: bryoArt, rail: 'Briófitas', title: ['Gametófito', 'dominante'], number: 'Sem vasos',
    unit: 'Rizoide, cauloide e filoide', label: 'Musgo e cápsula', action: 'Ver a samambaia',
    anchor: [.14, .6], diagram: 'O musgo e a cápsula se destacam; os esporos saem por entre os dentes do perístoma.',
    text: 'Nos musgos, a planta verde que se vê é o gametófito, haploide. O esporófito é a haste com a cápsula, pequeno e preso a ele.',
    detail: 'Sem xilema e floema verdadeiros, a água passa de célula a célula, o que limita o porte a poucos centímetros. Na cápsula, a meiose forma os esporos.',
    paint: frame => {
      const { layout } = focusPieces(frame, BRYO_PIECES, ['moss', 'capsule']);
      flows(frame, capsuleSpores, sugarOf(frame));
      return layout;
    },
    predict: { question: 'Por que os musgos são pequenos?', options: ['Não têm vasos condutores', 'Não fazem fotossíntese'], right: 0, why: 'Sem xilema, a água só avança por difusão de célula a célula.' },
  },
  {
    art: bryoArt, rail: 'Pteridófitas', title: ['Vasos', 'e fronde'], number: 'Xilema',
    unit: 'Esporófito dominante', label: 'Samambaia e protalo', action: 'Rever o musgo',
    anchor: [.4, .45], diagram: 'A seiva sobe pelos vasos da fronde. No protalo, o anterozoide nada até a oosfera.',
    text: 'As samambaias têm xilema e floema, raiz, caule e folha verdadeiros. A planta grande é o esporófito; o gametófito é o protalo, pequeno e independente.',
    detail: 'Musgos e samambaias ainda dependem de água para a fecundação: o anterozoide flagelado precisa de um filme líquido para chegar à oosfera.',
    paint: frame => {
      const { layout } = focusPieces(frame, BRYO_PIECES, ['fern', 'pinna', 'prothallus']);
      flows(frame, [fernSap, prothallusSwim], waterOf(frame));
      return layout;
    },
    predict: { question: 'O que musgos e samambaias ainda exigem para a fecundação?', options: ['Água líquida', 'Insetos polinizadores'], right: 0, why: 'O anterozoide é flagelado e nada até a oosfera.' },
  },
], true);

const pollination: readonly AtlasCurve[] = [
  [[.5, .3], [.52, .25], [.545, .22], [.565, .22]],
  [[.58, .38], [.58, .31], [.575, .26], [.567, .23]],
];

export const seedPlantsBiology = anatomyChapter('embriologia', 'Plantas terrestres II: gimnospermas e angiospermas', 'Semente', 'a pinha, a flor e o fruto', [
  {
    art: seedPlantArt, rail: 'Gimnospermas', title: ['Semente', 'nua'], number: 'Sem fruto',
    unit: 'Semente sobre a escama', label: 'Pinha e sementes', action: 'Ver a flor',
    anchor: [.13, .5], diagram: 'As sementes saem de entre as escamas da pinha e caem ao lado.',
    text: 'Nas gimnospermas, a semente fica exposta sobre as escamas do estróbilo, sem fruto em volta. O pólen leva o gameta masculino pelo vento, sem precisar de água.',
    detail: 'O tubo polínico entrega o gameta ao óvulo. A semente guarda o embrião com reserva, e ele espera o momento de germinar. O pinhão da araucária é uma semente.',
    paint: frame => drawAtlasPieces(frame, 'reset', amount => ({
      seedA: { dx: -.05 * (1 - staggered(amount, 0, 2, 0, 1, .6)), dy: -.35 * (1 - staggered(amount, 0, 2, 0, 1, .6)) },
      seedB: { dx: -.07 * (1 - staggered(amount, 1, 2, 0, 1, .6)), dy: -.4 * (1 - staggered(amount, 1, 2, 0, 1, .6)) },
      flower: { opacity: .7 }, apple: { opacity: .7 },
    })).layout,
    predict: { question: 'Por que o pinhão não é um fruto?', options: ['É uma semente nua, sem ovário em volta', 'Porque não tem embrião'], right: 0, why: 'Gimnosperma não forma fruto: a semente fica exposta na escama.' },
  },
  {
    art: seedPlantArt, rail: 'Angiospermas', title: ['Ovário', 'vira fruto'], number: 'Fruto',
    unit: 'Ovário desenvolvido', label: 'Flor e fruto', action: 'Rever a pinha',
    anchor: [.86, .5], diagram: 'O pólen sai das anteras e chega ao estigma. Ao lado, a maçã em corte mostra as sementes dentro do fruto.',
    text: 'Nas angiospermas, o óvulo fica dentro do ovário da flor. Depois da fecundação, o óvulo vira semente e o ovário vira fruto, que a envolve.',
    detail: 'A dupla fecundação forma o zigoto e o endosperma triploide. Na maçã, a parte carnosa vem do receptáculo; é um pseudofruto.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['cone', 'seedA', 'seedB', 'flower', 'apple'], ['flower', 'apple']);
      flows(frame, pollination, sugarOf(frame));
      return layout;
    },
    predict: { question: 'Que parte da flor forma o fruto?', options: ['O ovário', 'As pétalas'], right: 0, why: 'Depois da fecundação, a parede do ovário se desenvolve e envolve as sementes.' },
  },
], true);

const TRUNK_CENTER: AtlasPoint = [.79, .495];
const cambiumFlows: readonly AtlasCurve[] = [0, 1, 2, 3, 4, 5].flatMap(index => {
  const angle = index * Math.PI / 3 + .3;
  const at = (r: number): AtlasPoint => [TRUNK_CENTER[0] + Math.cos(angle) * r * .135, TRUNK_CENTER[1] + Math.sin(angle) * r * .32];
  return [[at(1.02), at(.92), at(.82), at(.72)], [at(1.05), at(1.1), at(1.15), at(1.2)]] as AtlasCurve[];
});

export const plantHistologyBiology = anatomyChapter('embriologia', 'Histologia e morfologia vegetal', 'Tecidos', 'o ápice, a raiz e o caule', [
  {
    art: histologyArt, rail: 'Meristemas', title: ['Pontas', 'que crescem'], number: 'Apical',
    unit: 'Crescimento em comprimento', label: 'Ápice do caule e da raiz', action: 'Ver o caule em corte',
    anchor: [.2, .2], diagram: 'O ápice do caule e a ponta da raiz se alongam a partir dos meristemas; o caule em corte recua.',
    text: 'Meristemas são tecidos de células indiferenciadas que se dividem sem parar. Os apicais, nas pontas do caule e da raiz, fazem a planta crescer em comprimento.',
    detail: 'Na raiz, a coifa protege o meristema enquanto ele empurra o solo. Os pelos absorventes surgem logo acima, na zona de maturação.',
    paint: frame => drawAtlasPieces(frame, 'return', amount => ({
      shoot: { scale: 1 + .05 * amount, pivot: [.17, .95] },
      root: { scale: 1 + .05 * amount, pivot: [.465, .03] },
      trunk: { scale: 1 - .04 * amount, opacity: 1 - .36 * amount },
    })).layout,
    predict: { question: 'Que tecido faz a raiz crescer em comprimento?', options: ['O meristema apical', 'O súber'], right: 0, why: 'O crescimento em comprimento vem das divisões no ápice, protegido pela coifa.' },
  },
  {
    art: histologyArt, rail: 'Câmbio', title: ['Anéis', 'do câmbio'], number: 'Câmbio',
    unit: 'Crescimento em espessura', label: 'Caule em corte', action: 'Rever os ápices',
    anchor: [.79, .2], diagram: 'Do anel do câmbio, o lenho se forma para dentro e o floema para fora.',
    text: 'O câmbio vascular é um meristema secundário em anel. Para dentro forma xilema, o lenho; para fora, floema. Cada estação deixa um anel no tronco.',
    detail: 'O felogênio, mais externo, forma a casca de súber. Os raios, que cruzam o lenho, levam substâncias no sentido radial.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['shoot', 'root', 'trunk'], ['trunk']);
      flows(frame, cambiumFlows, sugarOf(frame));
      return layout;
    },
    predict: { question: 'Para que lado o câmbio forma o xilema?', options: ['Para dentro', 'Para fora'], right: 0, why: 'Xilema para dentro, floema para fora: por isso o lenho ocupa quase todo o tronco.' },
  },
], true);

const stomataIn: readonly AtlasCurve[] = [
  [[.135, .92], [.135, .84], [.14, .74], [.16, .62]],
  [[.49, .92], [.49, .84], [.5, .74], [.52, .62]],
];
const sunlight: readonly AtlasCurve[] = [.2, .4, .62].map(x => [[x, .0], [x, .1], [x, .2], [x, .32]] as const);
const guardWater: readonly AtlasCurve[] = [
  [[.79, .25], [.81, .24], [.83, .24], [.85, .25]],
  [[.97, .25], [.95, .24], [.93, .24], [.91, .25]],
];

export const stemsLeavesBiology = anatomyChapter('embriologia', 'Morfofisiologia vegetal: caules e folhas', 'Folha', 'a folha em corte e os estômatos', [
  {
    art: leafSectionArt, rail: 'Mesofilo', title: ['Luz em', 'cima'], number: 'Paliçádico',
    unit: 'Cloroplastos voltados à luz', label: 'Folha em corte', action: 'Ver os estômatos',
    anchor: [.3, .32], diagram: 'A luz entra por cima, no paliçádico. O CO₂ entra pelos estômatos de baixo e se espalha pelos espaços do lacunoso.',
    text: 'O limbo é fino e largo para captar luz. Embaixo da epiderme superior, o parênquima paliçádico concentra cloroplastos; o lacunoso, com espaços de ar, distribui o CO₂.',
    detail: 'A nervura central leva xilema para cima e floema para baixo. A cutícula reduz a perda de água, e os estômatos ficam mais na face inferior.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['leaf', 'open', 'closed'], ['leaf']);
      flows(frame, sunlight, sugarOf(frame));
      flows(frame, stomataIn, waterOf(frame));
      return layout;
    },
    predict: { question: 'Por que o paliçádico fica logo abaixo da epiderme superior?', options: ['É onde chega mais luz', 'É onde entra o CO₂'], right: 0, why: 'A luz vem de cima; o CO₂ entra pelos estômatos da face inferior.' },
  },
  {
    art: leafSectionArt, rail: 'Estômatos', title: ['Abre com', 'turgor'], number: 'K⁺ e água',
    unit: 'Células-guarda túrgidas', label: 'Estômato aberto e fechado', action: 'Rever a folha',
    anchor: [.88, .5], diagram: 'A água entra nas células-guarda do estômato de cima, que fica aberto. O de baixo, murcho, fica fechado.',
    text: 'As células-guarda acumulam potássio, a água entra por osmose e elas incham. Como a parede voltada ao ostíolo é mais grossa, elas se curvam e o poro abre.',
    detail: 'Luz e pouco CO₂ abrem o estômato; falta de água e ácido abscísico o fecham. Abrir para o CO₂ sempre custa água.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['leaf', 'open', 'closed'], ['open', 'closed']);
      flows(frame, guardWater, waterOf(frame));
      return layout;
    },
    predict: { question: 'O que faz as células-guarda incharem?', options: ['Água que entra depois do potássio', 'Gás carbônico que entra no poro'], right: 0, why: 'O potássio entra ativamente e a água segue por osmose, deixando as células túrgidas.' },
  },
], true);

const VESSEL_X = [.497, .567, .613];
const vesselWater: readonly AtlasCurve[] = VESSEL_X.map(x => [[x, .93], [x, .65], [x, .38], [x, .1]] as const);
const transpiration: readonly AtlasCurve[] = [
  [[.89, .63], [.88, .55], [.86, .48], [.84, .42]],
  [[.95, .68], [.96, .6], [.97, .52], [.99, .46]],
];
const ROOT_CENTER: AtlasPoint = [.272, .5];
const rootUptake: readonly AtlasCurve[] = [0, 1, 2, 3, 4].map(index => {
  const angle = index * Math.PI * 2 / 5 + .4;
  const at = (r: number): AtlasPoint => [ROOT_CENTER[0] + Math.cos(angle) * r * .11, ROOT_CENTER[1] + Math.sin(angle) * r * .32];
  return [at(1), at(.75), at(.5), at(.25)];
});

export const transpirationBiology = anatomyChapter('embriologia', 'Traqueófitas: transpiração e reposição rápida de água', 'Tensão-coesão', 'a raiz, os vasos e a folha', [
  {
    art: xylemArt, rail: 'Xilema', title: ['A folha', 'puxa a água'], number: 'Coesão',
    unit: 'Pontes de hidrogênio na coluna', label: 'Vasos e folha', action: 'Ver a raiz',
    anchor: [.56, .5], diagram: 'O vapor sai pelos estômatos e a coluna de água sobe pelos três vasos, puxada de cima.',
    text: 'A transpiração nas folhas cria uma tensão no topo da coluna de água. Como as moléculas se mantêm unidas por coesão, a coluna inteira sobe pelo xilema.',
    detail: 'Os elementos de vaso são células mortas, ocas, com espessamento de lignina em anel ou espiral, que resiste ao colapso sob tensão. A planta não gasta ATP nesse transporte.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['root', 'vessels', 'leaf'], ['vessels', 'leaf']);
      flows(frame, [...vesselWater, ...transpiration], waterOf(frame));
      return layout;
    },
    predict: { question: 'O que move a seiva bruta numa árvore alta?', options: ['A tensão criada pela transpiração', 'O bombeamento ativo das células do vaso'], right: 0, why: 'Os vasos são células mortas; a força vem da evaporação nas folhas, transmitida pela coesão.' },
  },
  {
    art: xylemArt, rail: 'Raiz', title: ['Água entra', 'pela raiz'], number: 'Endoderme',
    unit: 'Estrias de Caspary', label: 'Raiz em corte', action: 'Rever os vasos',
    anchor: [.272, .5], diagram: 'A água entra pelos pelos absorventes e atravessa o córtex até o cilindro central.',
    text: 'Os pelos absorventes aumentam a superfície de entrada. A água cruza o córtex até a endoderme, cujas estrias de Caspary obrigam tudo a passar pelas células.',
    detail: 'Essa passagem obrigatória deixa a raiz escolher os íons. Com pouca transpiração, a pressão radicular empurra a coluna e causa a gutação.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['root', 'vessels', 'leaf'], ['root']);
      flows(frame, rootUptake, waterOf(frame));
      return layout;
    },
    predict: { question: 'Para que servem as estrias de Caspary?', options: ['Obrigar a água a passar pelas células', 'Armazenar amido'], right: 0, why: 'Elas bloqueiam o caminho entre as paredes, e a raiz controla o que entra no cilindro central.' },
  },
], true);

const leafSugar: readonly AtlasCurve[] = [
  [[.21, .08], [.2, .3], [.19, .55], [.185, .78]],
  [[.1, .45], [.13, .5], [.16, .58], [.185, .66]],
  [[.29, .4], [.26, .48], [.22, .56], [.19, .64]],
  [[.185, .78], [.175, .84], [.165, .9], [.155, .96]],
];
const stemSugar: readonly AtlasCurve[] = [.483, .508].map(x => [[x, .1], [x, .3], [x, .45], [x, .6]] as const);
const tuberSugar: AtlasCurve = [[.83, .05], [.83, .2], [.825, .35], [.82, .5]];

export const phloemBiology = anatomyChapter('embriologia', 'Fisiologia vegetal: transporte no floema', 'Fluxo por pressão', 'a folha, o caule e a raiz', [
  {
    art: phloemArt, rail: 'Fonte', title: ['Açúcar', 'entra'], number: 'Sacarose',
    unit: 'Carregada com ATP na fonte', label: 'Folha-fonte', action: 'Ver o dreno',
    anchor: [.19, .5], diagram: 'A sacarose produzida na folha corre pelas nervuras até o pecíolo.',
    text: 'Na folha, a fonte, a sacarose é carregada com gasto de ATP para o tubo crivado. O soluto baixa o potencial hídrico, a água entra do xilema e a pressão sobe.',
    detail: 'É a hipótese de Münch: o floema anda por diferença de pressão entre fonte e dreno, não por gravidade, e pode correr para cima ou para baixo.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['leaf', 'stem', 'tuber'], ['leaf']);
      flows(frame, leafSugar, sugarOf(frame));
      return layout;
    },
    predict: { question: 'Por que a água entra no tubo crivado da folha?', options: ['O açúcar carregado baixa o potencial hídrico', 'A raiz a empurra para cima'], right: 0, why: 'Com sacarose dentro, a água segue por osmose e eleva a pressão na fonte.' },
  },
  {
    art: phloemArt, rail: 'Dreno', title: ['Pressão', 'leva ao dreno'], number: 'Anelamento',
    unit: 'O açúcar para acima do anel', label: 'Caule anelado e raiz', action: 'Rever a fonte',
    anchor: [.82, .55], diagram: 'O açúcar desce pela casca do caule e para no anel, onde o caule incha. Na raiz tuberosa, ele chega e é guardado.',
    text: 'No dreno, a raiz tuberosa, a sacarose sai do floema e a pressão cai. A diferença de pressão empurra a seiva elaborada da fonte para o dreno.',
    detail: 'O anel de Malpighi remove a casca com o floema: o açúcar se acumula acima do corte e a raiz, sem receber, acaba morrendo. O xilema, mais interno, continua intacto.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['leaf', 'stem', 'tuber'], ['stem', 'tuber']);
      flows(frame, [...stemSugar, tuberSugar], sugarOf(frame));
      return layout;
    },
    predict: { question: 'Por que a casca incha acima de um anel de Malpighi?', options: ['O açúcar do floema para ali', 'A água do xilema vaza ali'], right: 0, why: 'O anel corta o floema, e a seiva elaborada que desce se acumula logo acima.' },
  },
], true);

const sideLight: readonly AtlasCurve[] = [
  [[.17, .14], [.19, .17], [.21, .2], [.23, .23]],
  [[.17, .3], [.19, .3], [.21, .29], [.23, .28]],
];
const shadedAuxin: AtlasCurve = [[.27, .22], [.31, .27], [.34, .36], [.34, .5]];
const ethylene: AtlasCurve = [[.6, .45], [.56, .45], [.52, .46], [.49, .47]];

export const plantHormonesBiology = anatomyChapter('embriologia', 'Fisiologia vegetal: hormônios vegetais', 'Hormônios', 'as plântulas, os frutos e o estômato', [
  {
    art: hormoneArt, rail: 'Auxina', title: ['Luz de', 'um lado'], number: 'Fototropismo',
    unit: 'A auxina migra para a sombra', label: 'Plântula curvada', action: 'Ver o amadurecimento',
    anchor: [.3, .4], diagram: 'A luz chega pela esquerda. A auxina desce pelo lado sombreado, que cresce mais e curva a plântula para a luz.',
    text: 'A auxina é feita no ápice e desce do ápice para a base. Sob luz lateral, ela se acumula no lado escuro, que se alonga mais, e o caule se curva para a luz.',
    detail: 'A mesma dose que alonga o caule inibe a raiz. A auxina do ápice também inibe as gemas laterais: é a dominância apical, quebrada pela poda.',
    paint: frame => {
      const { layout } = focusPieces(frame, ['upright', 'bent', 'green', 'ripe', 'stoma'], ['upright', 'bent']);
      flows(frame, sideLight, sugarOf(frame));
      flows(frame, [shadedAuxin], frame.dark ? salmon : '#8e2d25');
      return layout;
    },
    predict: { question: 'Para que lado da plântula a auxina migra sob luz lateral?', options: ['Para o lado sombreado', 'Para o lado iluminado'], right: 0, why: 'O lado escuro, com mais auxina, se alonga mais e curva o caule para a luz.' },
  },
  {
    art: hormoneArt, rail: 'Etileno e ABA', title: ['Gás que', 'amadurece'], number: 'Etileno',
    unit: 'O único hormônio gasoso', label: 'Frutos e estômato', action: 'Rever a plântula',
    anchor: [.66, .55], diagram: 'O etileno sai do fruto maduro e chega ao verde. O estômato fechado mostra a ação do ácido abscísico.',
    text: 'O etileno é um gás: difunde-se pelo ar e faz os frutos vizinhos amadurecerem. Como o fruto maduro produz mais etileno, o processo se acelera sozinho.',
    detail: 'O ácido abscísico é o hormônio do estresse: fecha os estômatos na seca e mantém a dormência de sementes e gemas.',
    paint: frame => {
      const { layout } = drawAtlasPieces(frame, 'return', amount => ({
        upright: { scale: 1 - .04 * amount, opacity: 1 - .36 * amount },
        bent: { scale: 1 - .04 * amount, opacity: 1 - .36 * amount },
        ripe: { scale: 1 + .04 * amount },
        green: { scale: 1 + .02 * amount },
      }));
      flows(frame, [ethylene], sugarOf(frame));
      return layout;
    },
    predict: { question: 'Por que um fruto maduro faz os vizinhos amadurecerem?', options: ['Libera etileno, que é um gás', 'Libera auxina pelas raízes'], right: 0, why: 'O etileno se espalha pelo ar e dispara o amadurecimento nos frutos próximos.' },
  },
], true);
