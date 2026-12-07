import { anatomyChapter } from './anatomyChapters';
import { atlasFlow, type AtlasCurve, type AtlasPoint } from './atlasArtwork';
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

function paintMitosis({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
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
  markFocusRing(ctx, image, [.66, .21], .038, dark ? salmon : '#8e2d25', still, pulse);
}

const meiosisLeftFibers: readonly AtlasCurve[] = [
  [[.44, .27], [.34, .30], [.24, .39], [.16, .49]],
  [[.44, .68], [.34, .66], [.24, .59], [.16, .51]],
];

const meiosisRightFibers: readonly AtlasCurve[] = [
  [[.57, .27], [.67, .30], [.77, .39], [.85, .49]],
  [[.57, .68], [.67, .66], [.77, .59], [.85, .51]],
];

function paintMeiosis({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const maternalColor = dark ? salmon : '#972b24';
  const paternalColor = dark ? blue : '#1d567c';
  const chiasmaColor = dark ? amber : '#9e5d10';

  meiosisLeftFibers.forEach((curve, index) => {
    atlasFlow(ctx, curve, (progress + index * .22) % 1, maternalColor, still ? 1 : 2, still);
  });
  meiosisRightFibers.forEach((curve, index) => {
    atlasFlow(ctx, curve, (progress + index * .22) % 1, paternalColor, still ? 1 : 2, still);
  });

  // Destaque dos quiasmas (crossing-over entre cromátides não-irmãs)
  highlight(ctx, [.505, .39], amber, .07, .36 + .28 * pulse);
  highlight(ctx, [.505, .79], amber, .06, .24 + .22 * pulse);
  markFocusRing(ctx, image, [.505, .39], .048, chiasmaColor, still, pulse);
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

function paintDnaReplication({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const daughterColor = dark ? blue : '#185c82';
  const parentColor = dark ? amber : '#9b5a14';

  atlasFlow(ctx, dnaParentFeed, progress, parentColor, still ? 1 : 2, still);
  atlasFlow(ctx, dnaUpperBranch, (progress + .15) % 1, daughterColor, still ? 1 : 3, still);
  atlasFlow(ctx, dnaLowerBranch, (progress + .35) % 1, daughterColor, still ? 1 : 3, still);

  highlight(ctx, [.47, .50], amber, .075, .28 + .22 * pulse);
  markFocusRing(ctx, image, [.47, .50], .052, dark ? salmon : '#972c22', still, pulse);
}

const rnaInsideBubble: AtlasCurve = [[.64, .34], [.55, .42], [.44, .44], [.36, .52]];
const rnaEmergingTail: AtlasCurve = [[.36, .52], [.31, .73], [.22, .81], [.12, .91]];
const dnaTemplateSlide: AtlasCurve = [[.88, .41], [.72, .41], [.56, .58], [.38, .55]];

function paintRnaTranscription({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const mrnaColor = dark ? salmon : '#9a2e22';
  const enzymeColor = dark ? blue : '#1d5d7a';

  atlasFlow(ctx, dnaTemplateSlide, progress, enzymeColor, still ? 1 : 2, still);
  atlasFlow(ctx, rnaInsideBubble, progress, mrnaColor, still ? 1 : 2, still);
  atlasFlow(ctx, rnaEmergingTail, (progress + .45) % 1, mrnaColor, still ? 1 : 2, still);

  highlight(ctx, [.52, .41], blue, .09, .20 + .16 * pulse);
  markFocusRing(ctx, image, [.53, .41], .055, enzymeColor, still, pulse);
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

function paintMendelCross({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const pollenColor = dark ? amber : '#9e5d10';
  const seedColor = dark ? blue : '#26627c';

  atlasFlow(ctx, pollenTransferArc, progress, pollenColor, still ? 1 : 3, still);
  atlasFlow(ctx, fertilizationPath, (progress + .35) % 1, seedColor, still ? 1 : 2, still);

  highlight(ctx, [.37, .40], amber, .065, .25 + .20 * pulse);
  highlight(ctx, [.50, .86], amber, .09, .16 + .14 * pulse);
  markFocusRing(ctx, image, [.78, .28], .048, pollenColor, still, pulse);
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

function paintNitrogenNodule({ ctx, image, progress, still, dark }: AnatomyFrame) {
  ctx.drawImage(image, 0, 0, 1, 1);
  const pulse = .5 + .5 * Math.sin(progress * Math.PI * 2);
  const fixColor = dark ? salmon : '#9b2e22';
  const nitrifColor = dark ? amber : '#9b5c0c';

  atlasFlow(ctx, noduleToXylem, progress, fixColor, still ? 1 : 3, still);
  atlasFlow(ctx, rhizosphereNitrification, (progress + .25) % 1, nitrifColor, still ? 1 : 3, still);

  highlight(ctx, [.65, .56], salmon, .12, .22 + .18 * pulse);
  highlight(ctx, [.89, .62], amber, .085, .24 + .18 * pulse);
  markFocusRing(ctx, image, [.89, .62], .058, nitrifColor, still, pulse);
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
