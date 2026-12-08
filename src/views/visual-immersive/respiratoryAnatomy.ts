import { BIOLOGY_INSTRUMENTS, oxygenGradient } from '../../lib/biologyInstrumentLab';
import { anatomyChapter } from './anatomyChapters';
import { atlasFlow, paintAtlasRows, type AtlasCurve, type AtlasPoint } from './atlasArtwork';
import { drawAtlasPieces, stage } from './atlasPieces';
import { easeBetween } from './cardiacCycle';
import type { AnatomyFrame } from './AnatomyImmersion';

const bronchi: readonly AtlasCurve[] = [
  [[.497, .04], [.51, .36], [.29, .39], [.213, .66]],
  [[.506, .04], [.49, .36], [.7, .4], [.8, .65]],
];
const oxygen: readonly AtlasCurve[] = [
  [[.38, .52], [.39, .64], [.40, .78], [.49, .85]],
  [[.62, .51], [.61, .62], [.62, .76], [.60, .87]],
];
const carbon: AtlasCurve = [[.75, .83], [.75, .75], [.71, .63], [.68, .54]];
const control = BIOLOGY_INSTRUMENTS.respiration.control;
const alveolarRegion: AtlasPoint = [.27, .64];
const ink = (dark: boolean) => dark ? '#97e7ff' : '#155b79';

function pump(frame: AnatomyFrame, oneWay?: 'out') {
  const { ctx, image, progress, dark, still } = frame;
  const t = oneWay === 'out' ? .5 + progress / 2 : progress;
  const inhaling = t < .5;
  const expansion = .5 - .5 * Math.cos(t * 2 * Math.PI);
  paintAtlasRows(ctx, image, y => {
    const lower = easeBetween(y, .25, .78) * (1 - .9 * easeBetween(y, .86, 1));
    const spread = 1 + .049 * expansion * lower;
    const movement = .054 * expansion * lower * (1 - easeBetween(y, .86, 1));
    return { x: .5 * (1 - spread), y: y + movement, width: spread };
  });
  if (oneWay === 'out') {
    ctx.save();
    ctx.strokeStyle = ink(dark);
    ctx.lineWidth = .006;
    ctx.setLineDash([.012, .008]);
    ctx.beginPath();
    ctx.arc(...alveolarRegion, .052, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  const amount = Math.sin(Math.PI * (t * 2 % 1));
  if (amount > .17 || still) {
    for (const curve of bronchi) atlasFlow(ctx, curve, t * 3, ink(dark), 3, still, !inhaling);
  }
}

/** Trecho que cada hemácia desliza no capilar, no sentido do fluxo (do lado venoso, azul, ao arterial). */
const capillaryGlide = {
  cell1: [.034, .03],
  cell2: [.044, -.011],
  cell3: [.039, -.023],
} as const;

function exchange(frame: AnatomyFrame, compare = false) {
  const { ctx, progress, still, dark, value } = frame;
  // As hemácias andam no capilar: cada uma desliza um trecho no sentido do
  // fluxo e o ciclo dissolve para o começo. O trecho é curto de propósito: o
  // vaso é curvo e listrado, e o lugar de onde a hemácia sai só tem cor
  // chapada, que a própria hemácia cobre quase todo o tempo. Os marcadores que
  // corriam pelo vaso saíram, porque passavam por cima das hemácias.
  const { layout } = drawAtlasPieces(frame, 'reset', amount => Object.fromEntries(
    Object.entries(capillaryGlide).map(([name, [dx, dy]]) => [name, { dx: stage(amount, 0, dx), dy: stage(amount, 0, dy), solid: true }]),
  ));
  const gradient = compare ? oxygenGradient(value) : 60;
  if (gradient > 0) {
    for (const path of oxygen) atlasFlow(ctx, path, progress, ink(dark), Math.max(1, Math.ceil(gradient / 22)), still);
  }
  if (!compare) atlasFlow(ctx, carbon, progress, dark ? '#ffb599' : '#942c2e', 3, still);
  return layout;
}

export const respiratoryAnatomy = anatomyChapter('respiratorio', 'Fisiologia da Respiração', 'Sistema respiratório', 'pulmões', [
  {
    art: 'lungs', rail: 'Ventilação', title: ['Os pulmões', 'em movimento.'],
    text: 'Na inspiração, o diafragma contrai e desce. O tórax ganha volume, a pressão dentro dos pulmões cai e o ar entra.',
    number: '↓', unit: 'Diafragma na inspiração', label: 'Diafragma', anchor: [.5, .87],
    detail: 'O diafragma forma uma cúpula em repouso. Na inspiração ele fica mais plano. O pulmão acompanha a expansão da caixa torácica pelo acoplamento entre as pleuras.',
    diagram: 'Pulmões inteiros com brônquios em corte. O diafragma desce e volta a subir no ciclo respiratório.',
    paint: frame => pump(frame), duration: 6.4, snapshot: .27,
    predict: { question: 'Quando o tórax volta a diminuir de volume, para onde o ar vai?', options: ['Sai dos pulmões', 'Entra nos pulmões'], right: 0, why: 'O volume pulmonar diminui e a pressão interna fica temporariamente acima da atmosférica.' },
  },
  {
    art: 'lungs', rail: 'Expiração', action: 'Ampliar o alvéolo', title: ['O ar sai', 'na expiração.'],
    text: 'Na expiração tranquila, o diafragma relaxa, volta a subir e os pulmões diminuem de volume. O ar percorre os brônquios no sentido da saída.',
    number: '↑', unit: 'Diafragma na expiração', label: 'Região ampliada', anchor: alveolarRegion,
    detail: 'A região marcada indica o fim das ramificações das vias aéreas, onde ficam os alvéolos. Na expiração tranquila, a retração elástica ajuda a empurrar o ar para fora.',
    diagram: 'Pulmões em corte e marcadores do ar que sobem pelos brônquios rumo à traqueia. Um círculo marca a região que será ampliada na etapa Alvéolo.',
    paint: frame => pump(frame, 'out'), duration: 4, snapshot: .47,
  },
  {
    art: 'alveolus', object: 'alvéolo', rail: 'Alvéolo', title: ['O ar encontra', 'o sangue.'],
    text: 'No fim das ramificações pulmonares, o O₂ atravessa a parede fina em direção ao sangue, enquanto o CO₂ passa do sangue para o ar alveolar.',
    number: 'O₂', unit: 'Do alvéolo ao sangue', label: 'Parede alvéolo-capilar', anchor: [.56, .77],
    detail: 'O alvéolo é um espaço cheio de ar. O capilar encosta na superfície externa. A pequena distância entre os dois compartimentos favorece a difusão.',
    diagram: 'Alvéolo ampliado em corte acima do capilar. O oxigênio desce para o sangue e o dióxido de carbono segue em sentido oposto.',
    paint: frame => exchange(frame),
    predict: { question: 'Se a PO₂ for igual nos dois lados, o que acontece com a passagem líquida de O₂?', options: ['Ela zera', 'Ela aumenta'], right: 0, why: 'A troca líquida depende da diferença de pressão parcial.' },
  },
  {
    art: 'alveolus', object: 'alvéolo', rail: 'Gradiente', title: ['Quanto O₂', 'passa?'],
    text: 'Compare a PO₂ do alvéolo com os 40 mmHg do sangue que chega. A diferença indica a tendência de passagem líquida de O₂ do alvéolo para o sangue.',
    number: '60', unit: 'mmHg · diferença de PO₂', label: 'Capilar pulmonar', anchor: [.63, .87],
    detail: 'PO₂ significa pressão parcial de oxigênio. Nesta comparação, o sangue que chega começa em 40 mmHg. Na altitude, a PO₂ alveolar tende a ser menor.',
    diagram: 'Alvéolo e capilar em corte. A quantidade de marcadores de oxigênio muda com o gradiente de pressão parcial.',
    paint: frame => exchange(frame, true),
    control: { ...control, label: 'PO₂ do alvéolo', reading: value => ({ number: String(oxygenGradient(value)), unit: 'mmHg de diferença em relação ao sangue (40 mmHg)' }) },
  },
], true);
