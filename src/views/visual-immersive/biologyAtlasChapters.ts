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
