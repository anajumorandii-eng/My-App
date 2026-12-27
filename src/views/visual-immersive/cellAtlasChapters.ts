import { anatomyChapter } from './anatomyChapters';
import { atlasFlow, type AtlasCurve, type AtlasPoint } from './atlasArtwork';
import { drawAtlasPieces, type PieceMoves } from './atlasPieces';
import type { AnatomyFrame } from './AnatomyImmersion';

/**
 * Citologia em corte. Estes cinco capítulos eram riscos planos (três curvas
 * para o retículo, uma elipse para o núcleo) ao lado de órgãos pintados. As
 * peças são esculpidas em `scripts/blender/`, e a profundidade do relevo é a
 * medida na escultura, não a estimada da pintura.
 */
export const cellArt = (name: string) => `/visual-assets/cell-atlas/${name}.webp`;

interface Glow { at: AtlasPoint; radius: number; tone: keyof typeof TONES }
interface Flow { path: AtlasCurve; tone: keyof typeof TONES; count?: number; delay?: number; reverse?: boolean }
const TONES = {
  ouro: ['#ffd76a', '#8a5200'], agua: ['#9fe9ff', '#0f5a78'], coral: ['#ffab95', '#a3321c'], verde: ['#b4f0a8', '#2b6b2a'],
} as const;

/** Brilho no que a etapa comenta e o trajeto do que se move. `active` desliga o trajeto quando falta energia; `moves` leva as peças soltas da escultura. */
export function plate(glows: readonly Glow[], flows: readonly Flow[] = [], active: (value: number) => boolean = () => true, moves?: (amount: number) => PieceMoves) {
  return (frame: AnatomyFrame) => {
    const { ctx, image, progress, still, dark, value } = frame;
    const layout = moves && drawAtlasPieces(frame, 'reset', moves).layout;
    if (!moves) ctx.drawImage(image, 0, 0, 1, 1);
    const pulse = still ? .5 : .5 + .5 * Math.sin(progress * Math.PI * 2);
    const ratio = image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
    for (const { at: [x, y], radius, tone } of glows) {
      const color = TONES[tone][0];
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      ctx.globalAlpha *= .16 + .2 * pulse;
      ctx.translate(x, y);
      ctx.scale(1, ratio);
      const light = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      light.addColorStop(0, color);
      light.addColorStop(1, color + '00');
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (active(value)) for (const { path, tone, count = 2, delay = 0, reverse } of flows) {
      atlasFlow(ctx, path, (progress + delay) % 1, TONES[tone][dark ? 0 : 1], still ? 1 : count, still, reverse);
    }
    return layout;
  };
}

export const nucleusBiology = anatomyChapter('genetica', 'Núcleo celular', 'Cromatina', 'o núcleo em corte', [
  {
    art: cellArt('nucleo'), rail: 'Núcleo', title: ['O núcleo', 'por dentro.'], number: '2', unit: 'Membranas no envoltório',
    label: 'Nucléolo', action: 'Ver a cromatina compacta', anchor: [.50, .52],
    marks: [
      { at: [.17, .36], to: [.10, .06], text: 'Envoltório duplo' },
      { at: [.36, .85], to: [.14, .96], text: 'Poro nuclear' },
      { at: [.63, .28], to: [.88, .07], text: 'Cromatina' },
    ],
    diagram: 'Núcleo aberto em corte. O envoltório tem duas membranas atravessadas por poros. Dentro, fios de cromatina cercam o nucléolo.',
    text: 'O envoltório nuclear tem duas membranas, contínuas com o retículo rugoso. Os poros controlam o que passa: entram proteínas, saem RNA mensageiro e subunidades dos ribossomos.',
    detail: 'O poro é um complexo de proteínas que seleciona a passagem. O nucléolo não tem membrana: é a região onde se produz RNA ribossômico e se montam as subunidades dos ribossomos.',
    paint: plate([{ at: [.50, .52], radius: .13, tone: 'ouro' }]),
    predict: { question: 'O que envolve o nucléolo?', options: ['Uma membrana própria', 'Nenhuma membrana'], right: 1, why: 'O nucléolo é uma região do núcleo sem membrana. Quem tem membranas é o envoltório nuclear.' },
  },
  {
    art: cellArt('cromatina-compacta'), rail: 'Compacta', title: ['DNA', 'enrolado.'], number: '≈ 147', unit: 'Pares de bases por nucleossomo',
    label: 'Nucleossomos juntos', action: 'Ver a cromatina aberta', anchor: [.5, .5],
    marks: [
      { at: [.40, .30], to: [.18, .05], text: 'Histonas' },
      { at: [.62, .72], to: [.80, .95], text: 'DNA enrolado' },
    ],
    diagram: 'Nucleossomos empilhados numa espiral apertada. Em cada um, o DNA dá voltas em torno de um conjunto de histonas.',
    text: 'O DNA se enrola em oito histonas e forma o nucleossomo. Com os nucleossomos juntos, o trecho fica pouco acessível às enzimas que leem o DNA.',
    detail: 'A heterocromatina é a forma muito condensada e em geral inativa. A condensação aumenta até a metáfase, quando os cromossomos ficam mais visíveis.',
    paint: plate([{ at: [.5, .5], radius: .22, tone: 'coral' }]),
    predict: { question: 'Em que configuração o trecho fica mais acessível à leitura?', options: ['Mais aberta', 'Mais compacta'], right: 0, why: 'Com os nucleossomos afastados, as proteínas que leem o DNA alcançam o trecho.' },
  },
  {
    art: cellArt('cromatina-aberta'), rail: 'Aberta', title: ['O trecho', 'fica livre.'], number: 'Colar', unit: 'Nucleossomos afastados',
    label: 'DNA entre nucleossomos', anchor: [.5, .5],
    marks: [
      { at: [.27, .30], to: [.22, .04], text: 'Nucleossomo' },
      { at: [.49, .56], to: [.36, .94], text: 'DNA exposto' },
    ],
    diagram: 'Os nucleossomos se afastam como contas de um colar. O DNA entre eles fica exposto.',
    text: 'Na eucromatina, os nucleossomos ficam mais afastados e o DNA pode ser transcrito. É o mesmo DNA do trecho compacto: muda só o empacotamento.',
    detail: 'Estar acessível é uma condição, e não uma ordem: a expressão do gene ainda depende de proteínas reguladoras.',
    paint: plate([{ at: [.5, .5], radius: .2, tone: 'verde' }]),
  },
]);

export const cytoplasmSynthesisBiology = anatomyChapter('citologia', 'Citoplasma e síntese celular', 'Via de secreção', 'a célula em corte', [
  {
    art: cellArt('celula'), rail: 'Célula', title: ['A célula', 'por dentro.'], number: 'Citosol', unit: 'Onde as organelas ficam',
    label: 'Citosol', action: 'Ver o RNA ser lido', anchor: [.64, .78],
    marks: [
      { at: [.28, .58], to: [.10, .97], text: 'Retículo rugoso' },
      { at: [.50, .52], to: [.62, .05], text: 'Núcleo' },
      { at: [.80, .73], to: [.86, .96], text: 'Golgi' },
      { at: [.13, .21], to: [.13, .03], text: 'Mitocôndria' },
    ],
    diagram: 'Célula animal cortada ao meio, com núcleo, retículo rugoso em volta dele, complexo golgiense, mitocôndrias e vesículas.',
    text: 'Uma proteína de secreção percorre a célula: ribossomo, retículo rugoso, Golgi e superfície. Siga o caminho a partir do retículo, que envolve o núcleo.',
    detail: 'O citosol é a solução aquosa entre as organelas, com íons e enzimas. Na ilustração, cores e tamanhos foram ajustados para separar as peças.',
    paint: plate([{ at: [.35, .46], radius: .12, tone: 'agua' }], [{ path: [[.36, .60], [.46, .82], [.66, .84], [.77, .74]], tone: 'ouro' }]),
  },
  {
    art: cellArt('ribossomos'), rail: 'Ribossomos', title: ['O RNA', 'é lido.'], number: 'RNAm', unit: 'Vários ribossomos na mesma fita',
    label: 'Cadeia em crescimento', action: 'Entrar no retículo', anchor: [.82, .30],
    marks: [
      { at: [.93, .86], to: [.90, .60], text: 'RNA mensageiro' },
      { at: [.10, .50], to: [.10, .12], text: 'Subunidade maior' },
      { at: [.33, .87], to: [.55, .98], text: 'Subunidade menor' },
      { at: [.56, .22], to: [.52, .03], text: 'Proteína' },
    ],
    diagram: 'Quatro ribossomos leem a mesma fita de RNA mensageiro. A cadeia de aminoácidos é mais longa nos que estão mais adiante.',
    text: 'Cada ribossomo lê o RNA mensageiro e une aminoácidos. Os que estão mais adiante na fita já montaram uma cadeia maior.',
    detail: 'Ribossomos livres fazem as proteínas que ficam no citosol. Os que se prendem ao retículo fazem as de exportação, de membrana e dos lisossomos. Nenhum deles tem membrana.',
    paint: plate([{ at: [.82, .30], radius: .1, tone: 'ouro' }], [{ path: [[.03, .74], [.3, .88], [.62, .74], [.97, .88]], tone: 'coral', count: 3 }]),
  },
  {
    art: cellArt('reticulo'), rail: 'Retículo', title: ['A proteína', 'entra.'], number: 'RER', unit: 'Ribossomos na face externa',
    label: 'Ribossomos aderidos', action: 'Seguir para o Golgi', anchor: [.30, .22],
    marks: [
      { at: [.24, .20], to: [.14, .03], text: 'Ribossomo aderido' },
      { at: [.45, .62], to: [.30, .97], text: 'Interior do retículo' },
      { at: [.945, .27], to: [.86, .06], text: 'Vesícula' },
    ],
    diagram: 'Lâminas do retículo rugoso cobertas de ribossomos. Vesículas saem de uma das pontas.',
    text: 'O ribossomo se prende à face externa do retículo e a cadeia entra no interior dele. Depois, a proteína sai numa vesícula.',
    detail: 'O retículo liso não tem ribossomos: produz lipídios, participa da desintoxicação e armazena cálcio.',
    paint: plate([{ at: [.95, .30], radius: .07, tone: 'ouro' }], [{ path: [[.55, .45], [.7, .4], [.84, .4], [.94, .32]], tone: 'ouro' }]),
    predict: { question: 'Para onde a vesícula leva a proteína de secreção?', options: ['Complexo golgiense', 'Interior do núcleo'], right: 0, why: 'A vesícula se funde ao Golgi, onde a proteína é modificada e recebe um destino.' },
  },
  {
    art: cellArt('golgi'), rail: 'Golgi', title: ['Modifica', 'e endereça.'], number: 'Golgi', unit: 'Modificação e distribuição',
    label: 'Vesículas de saída', anchor: [.80, .30],
    marks: [
      { at: [.10, .72], to: [.14, .96], text: 'Vesículas que chegam' },
      { at: [.50, .55], to: [.52, .97], text: 'Cisternas empilhadas' },
      { at: [.905, .17], to: [.78, .03], text: 'Vesículas que saem' },
    ],
    diagram: 'Pilha de cisternas do Golgi. Vesículas chegam por uma face e saem pela face oposta.',
    text: 'As vesículas do retículo chegam por uma face. A proteína passa pelas cisternas, é modificada e sai pela outra face, em vesículas com destino certo.',
    detail: 'A modificação mais comum é a adição de açúcares, a glicosilação. O Golgi também origina os lisossomos.',
    paint: plate([{ at: [.80, .30], radius: .12, tone: 'coral' }], [{ path: [[.10, .72], [.3, .8], [.6, .6], [.86, .14]], tone: 'ouro', count: 3 }]),
  },
]);

export const cytoplasmDegradationBiology = anatomyChapter('citologia', 'Organelas de degradação e energia', 'Organelas', 'a organela em corte', [
  {
    art: cellArt('celula'), rail: 'Célula', title: ['Quem digere,', 'quem oxida.'], number: '3', unit: 'Organelas nesta visita',
    label: 'Lisossomo', action: 'Abrir o lisossomo', anchor: [.17, .60],
    marks: [
      { at: [.165, .565], to: [.10, .94], text: 'Lisossomo' },
      { at: [.205, .235], to: [.18, .04], text: 'Peroxissomo' },
      { at: [.33, .74], to: [.48, .97], text: 'Mitocôndria' },
      { at: [.72, .43], to: [.90, .14], text: 'Centríolos' },
    ],
    diagram: 'Célula animal cortada ao meio com lisossomos, peroxissomos, mitocôndrias e centríolos em destaque.',
    text: 'Vesículas parecidas fazem trabalhos diferentes. O lisossomo digere; o peroxissomo oxida. A mitocôndria usa oxigênio para obter energia.',
    detail: 'As cores ajudam a separar as organelas e não são as cores reais. Os tamanhos também foram ajustados.',
    paint: plate([{ at: [.17, .60], radius: .06, tone: 'coral' }, { at: [.205, .235], radius: .05, tone: 'verde' }]),
  },
  {
    art: cellArt('lisossomo'), rail: 'Lisossomo', title: ['A carga', 'se desfaz.'], number: 'pH 5', unit: 'Interior ácido, aproximadamente',
    label: 'Material em digestão', action: 'Abrir o peroxissomo', anchor: [.48, .47],
    marks: [
      { at: [.30, .42], to: [.12, .06], text: 'Material que chegou' },
      { at: [.73, .42], to: [.88, .07], text: 'Enzima digestiva' },
      { at: [.70, .58], to: [.88, .94], text: 'Partes menores' },
    ],
    diagram: 'Lisossomo aberto. À esquerda, blocos grandes de material; à direita, fragmentos pequenos entre as enzimas.',
    text: 'As enzimas do lisossomo quebram o material que chega em partes menores, que a célula reaproveita. Elas funcionam bem no interior ácido.',
    detail: 'Se vazassem para o citosol, de pH próximo de 7, essas enzimas quase não agiriam. O lisossomo também digere organelas velhas, na autofagia.',
    paint: plate([{ at: [.70, .52], radius: .14, tone: 'verde' }], [{ path: [[.28, .45], [.45, .32], [.6, .42], [.74, .55]], tone: 'ouro' }]),
    predict: { question: 'Qual organela produz e neutraliza peróxido de hidrogênio?', options: ['Lisossomo', 'Peroxissomo'], right: 1, why: 'O peroxissomo tem enzimas oxidativas que geram H₂O₂ e a catalase, que o decompõe.' },
  },
  {
    art: cellArt('peroxissomo'), rail: 'Peroxissomo', title: ['Gera', 'e neutraliza.'], number: 'H₂O₂', unit: 'Vira água e oxigênio',
    label: 'Miolo de enzimas', action: 'Abrir a mitocôndria', anchor: [.50, .52],
    marks: [
      { at: [.50, .52], to: [.16, .95], text: 'Miolo de enzimas' },
      { at: [.68, .41], to: [.86, .06], text: 'H₂O₂' },
      { at: [.10, .40], to: [.14, .06], text: 'Membrana única' },
    ],
    diagram: 'Peroxissomo aberto, com um miolo compacto de enzimas cercado por moléculas de peróxido de hidrogênio.',
    text: 'As enzimas do peroxissomo oxidam ácidos graxos e substâncias tóxicas e geram peróxido de hidrogênio. A catalase transforma esse peróxido em água e oxigênio.',
    detail: '2 H₂O₂ → 2 H₂O + O₂. É a mesma reação que faz a água oxigenada borbulhar num machucado.',
    paint: plate([{ at: [.50, .52], radius: .15, tone: 'agua' }]),
  },
  {
    art: cellArt('mitocondria'), rail: 'Mitocôndria', title: ['Dobras', 'que rendem.'], number: '2', unit: 'Membranas: lisa por fora, pregueada por dentro',
    label: 'Crista', anchor: [.50, .45],
    marks: [
      { at: [.21, .70], to: [.16, .97], text: 'Membrana externa' },
      { at: [.52, .32], to: [.52, .03], text: 'Cristas' },
      { at: [.66, .62], to: [.80, .96], text: 'Matriz' },
    ],
    diagram: 'Mitocôndria aberta ao comprido. A membrana externa é lisa e a interna forma cristas para dentro da matriz.',
    text: 'A membrana interna se dobra em cristas e ganha área para a cadeia respiratória. No espaço de dentro, a matriz, ocorre o ciclo de Krebs.',
    detail: 'A mitocôndria tem DNA circular e ribossomos próprios. Isso apoia a ideia de que descende de uma bactéria que passou a viver dentro de outra célula.',
    paint: plate([{ at: [.50, .45], radius: .2, tone: 'ouro' }]),
  },
]);

const lipidsPath: AtlasCurve = [[.45, .02], [.46, .3], [.44, .6], [.45, .97]];
const channelPath: AtlasCurve = [[.21, .06], [.215, .3], [.22, .5], [.225, .84]];
const sodiumOut: AtlasCurve = [[.56, .98], [.55, .7], [.55, .4], [.52, .04]];
const potassiumIn: AtlasCurve = [[.66, .04], [.62, .3], [.63, .6], [.64, .98]];
const membraneArt = cellArt('membrana');

export const membraneBiology = anatomyChapter('citologia', 'Membranas celulares', 'Transporte pela membrana', 'a membrana em corte', [
  {
    art: membraneArt, rail: 'Barreira', title: ['Uma barreira', 'seletiva.'], number: '2', unit: 'Camadas de fosfolipídios',
    label: 'Bicamada', action: 'Ver a passagem de O₂', anchor: [.42, .55],
    marks: [
      { at: [.33, .42], to: [.36, .05], text: 'Cabeça hidrofílica' },
      { at: [.36, .62], to: [.24, .97], text: 'Caudas hidrofóbicas' },
      { at: [.58, .72], to: [.56, .98], text: 'Proteína integral' },
      { at: [.92, .16], to: [.84, .03], text: 'Glicocálix' },
    ],
    diagram: 'Corte da bicamada. As cabeças voltam-se para a água e as caudas para o interior. Proteínas atravessam a membrana e açúcares saem da face externa.',
    text: 'As cabeças dos fosfolipídios ficam em contato com a água dos dois lados. As caudas se voltam para o interior da bicamada, onde íons quase não passam.',
    detail: 'As proteínas deslizam na bicamada: por isso o modelo se chama mosaico fluido. Os açúcares da face externa formam o glicocálix, que ajuda no reconhecimento entre células.',
    paint: plate([{ at: [.42, .55], radius: .14, tone: 'ouro' }]),
    predict: { question: 'Qual pode cruzar diretamente a bicamada?', options: ['O₂', 'Na⁺'], right: 0, why: 'O₂ é pequeno e apolar. Um íon como Na⁺ precisa de uma via proteica.' },
  },
  {
    art: membraneArt, rail: 'O₂', title: ['O oxigênio', 'atravessa.'], number: 'O₂', unit: 'Passagem direta',
    label: 'Difusão simples', action: 'Ver a passagem pelo canal', anchor: [.45, .55],
    marks: [{ at: [.45, .36], to: [.62, .04], text: 'Entre os lipídios' }],
    diagram: 'O oxigênio cruza diretamente a bicamada. O fluxo líquido aponta para o citoplasma.',
    text: 'O O₂ atravessa a bicamada diretamente. Há passagens nos dois sentidos, com saldo do lado mais concentrado para o menos concentrado.',
    detail: 'Quando as concentrações se igualam, as moléculas continuam se movendo. O que se anula é o fluxo líquido.',
    paint: plate([{ at: [.45, .5], radius: .1, tone: 'agua' }], [{ path: lipidsPath, tone: 'agua', count: 4 }]),
    predict: { question: 'Um íon passa por um canal a favor do gradiente. Isso gasta ATP diretamente?', options: ['Sim', 'Não'], right: 1, why: 'A proteína abre o caminho, mas não empurra. O gradiente já favorece a passagem.' },
  },
  {
    art: membraneArt, rail: 'Canal', title: ['O íon', 'tem uma via.'], number: '0 ATP', unit: 'Gasto direto na difusão facilitada',
    label: 'Poro do canal', action: 'Ver a bomba', anchor: [.21, .45],
    marks: [
      { at: [.215, .40], to: [.34, .04], text: 'Poro' },
      { at: [.28, .62], to: [.36, .95], text: 'Hélices da proteína' },
    ],
    diagram: 'Canal proteico aberto em corte, com íons passando pelo poro em direção ao lado menos concentrado.',
    text: 'O canal abre um poro por onde o íon atravessa sem tocar nas caudas dos lipídios. O saldo segue o gradiente, do lado mais concentrado para o menos concentrado.',
    detail: 'A glicose usa outro tipo de proteína: um transportador que a prende, muda de forma e a solta do outro lado. Também é difusão facilitada, sem gasto direto de ATP.',
    paint: plate([{ at: [.21, .45], radius: .1, tone: 'agua' }], [{ path: channelPath, tone: 'agua', count: 3 }]),
    predict: { question: 'O que fornece energia diretamente à bomba de Na⁺ e K⁺?', options: ['A hidrólise de ATP', 'A difusão de O₂'], right: 0, why: 'A bomba usa energia da hidrólise de ATP para transportar íons contra seus gradientes eletroquímicos.' },
  },
  {
    art: membraneArt, rail: 'Bomba', title: ['A bomba', 'troca íons.'], number: '3 : 2', unit: 'Na⁺ sai · K⁺ entra',
    label: 'Bomba Na⁺/K⁺', action: 'Tirar o ATP', anchor: [.60, .55],
    marks: [
      { at: [.565, .46], to: [.76, .04], text: '2 K⁺ encaixados' },
      { at: [.61, .80], to: [.80, .97], text: 'Bomba Na⁺/K⁺' },
    ],
    diagram: 'A bomba exporta três íons sódio e importa dois íons potássio por ciclo. Aqui ela está aberta para fora, com dois potássios encaixados.',
    text: 'A cada ciclo, a bomba usa um ATP para levar três Na⁺ para fora e dois K⁺ para dentro, contra seus gradientes eletroquímicos.',
    detail: 'A proteína muda de forma: aberta para dentro, recebe Na⁺; aberta para fora, solta o Na⁺ e recebe K⁺. O saldo é de uma carga positiva para fora a cada ciclo.',
    paint: plate([{ at: [.60, .5], radius: .12, tone: 'ouro' }], [{ path: sodiumOut, tone: 'coral', count: 3 }, { path: potassiumIn, tone: 'ouro', count: 2, delay: .4 }]),
  },
  {
    art: membraneArt, rail: 'ATP', title: ['E se faltar', 'ATP?'], number: '3 : 2', unit: 'Na⁺ sai · K⁺ entra',
    label: 'Bomba e ATP', action: 'Rever a bicamada', anchor: [.60, .55],
    marks: [
      { at: [.52, .10], to: [.40, .03], text: 'Lado de fora' },
      { at: [.61, .80], to: [.80, .97], text: 'Bomba Na⁺/K⁺' },
    ],
    diagram: 'A mesma bomba com e sem ATP. Sem ATP os ciclos param, e os gradientes que já existem continuam presentes.',
    text: 'Mova o controle e compare. Sem ATP, a bomba deixa de completar ciclos, mas a diferença de concentração entre os lados não some na hora.',
    detail: 'Sem a bomba, as diferenças diminuem com o tempo, conforme a permeabilidade da membrana. Enquanto existem, elas ainda sustentam fluxos passivos por outras vias.',
    paint: plate([{ at: [.60, .5], radius: .12, tone: 'ouro' }], [{ path: sodiumOut, tone: 'coral', count: 3 }, { path: potassiumIn, tone: 'ouro', count: 2, delay: .4 }], value => value > 0),
    control: {
      label: 'ATP disponível', min: 0, max: 1, step: 1, initial: 1,
      display: value => value ? 'Com ATP' : 'Sem ATP',
      reading: value => value ? { number: '3 : 2', unit: 'Na⁺ sai · K⁺ entra' } : { number: '0', unit: 'ciclos completos' },
    },
  },
]);

export const respirationBiology = anatomyChapter('bioenergetica', 'Fermentação e respiração', 'Obtenção de ATP', 'a mitocôndria em corte', [
  {
    art: cellArt('celula'), rail: 'Glicólise', title: ['Começa', 'no citosol.'], number: '2 ATP', unit: 'Saldo da glicólise, por glicose',
    label: 'Citosol', action: 'Ver sem oxigênio', anchor: [.62, .74],
    marks: [
      { at: [.62, .76], to: [.56, .97], text: 'Citosol: glicólise' },
      { at: [.33, .74], to: [.16, .95], text: 'Mitocôndria' },
    ],
    diagram: 'Célula em corte. A glicólise acontece no citosol, fora da mitocôndria.',
    text: 'No citosol, uma glicose vira dois piruvatos, com saldo de 2 ATP e 2 NADH. Isso acontece fora da mitocôndria, com ou sem oxigênio.',
    detail: 'A etapa gasta 2 ATP no começo e produz 4 depois. Para continuar, ela precisa de NAD⁺ livre.',
    paint: plate([{ at: [.62, .74], radius: .09, tone: 'ouro' }]),
    predict: { question: 'O que a fermentação resolve para a glicólise continuar?', options: ['Regenera NAD⁺', 'Produz ATP extra'], right: 0, why: 'As etapas da fermentação não produzem ATP. Elas devolvem o NAD⁺ que a glicólise usa.' },
  },
  {
    art: cellArt('celula'), rail: 'Sem O₂', title: ['O NAD⁺', 'volta.'], number: 'NAD⁺', unit: 'Regenerado sem oxigênio',
    label: 'Ciclo no citosol', action: 'Entrar na mitocôndria', anchor: [.62, .74],
    marks: [{ at: [.62, .76], to: [.60, .97], text: 'Piruvato → lactato' }],
    diagram: 'Sem oxigênio, o piruvato vira lactato no citosol e o NAD⁺ volta para a glicólise.',
    text: 'Sem oxigênio, o piruvato recebe os elétrons do NADH e vira lactato. O NAD⁺ fica livre e a glicólise segue, rendendo só os seus 2 ATP.',
    detail: 'Nas leveduras, o piruvato perde CO₂ e vira etanol: é a fermentação alcoólica. O CO₂ faz a massa do pão crescer.',
    paint: plate([{ at: [.62, .74], radius: .09, tone: 'coral' }], [
      { path: [[.56, .72], [.56, .62], [.68, .62], [.68, .72]], tone: 'ouro', count: 1 },
      { path: [[.68, .74], [.68, .84], [.56, .84], [.56, .74]], tone: 'coral', count: 1, delay: .5 },
    ]),
  },
  {
    art: cellArt('mitocondria'), rail: 'Mitocôndria', title: ['Com O₂,', 'vai além.'], number: 'CO₂', unit: 'Destino do carbono da glicose',
    label: 'Matriz', action: 'Ampliar a crista', anchor: [.60, .58],
    marks: [
      { at: [.66, .62], to: [.80, .96], text: 'Matriz: Krebs' },
      { at: [.52, .32], to: [.52, .03], text: 'Crista: cadeia' },
      { at: [.10, .55], to: [.12, .06], text: 'Espaço entre membranas' },
    ],
    diagram: 'Mitocôndria aberta ao comprido, com a matriz, as cristas e o espaço entre as duas membranas.',
    text: 'Com oxigênio, o piruvato entra na mitocôndria. Na matriz, o carbono é oxidado e sai como CO₂. Os elétrons seguem com NADH e FADH₂ até as cristas.',
    detail: 'O CO₂ vem do piruvato e do ciclo de Krebs, e não do oxigênio que respiramos. O oxigênio só entra no fim e vira água.',
    paint: plate([{ at: [.60, .58], radius: .16, tone: 'coral' }]),
    predict: { question: 'Em que o oxigênio se transforma?', options: ['Em CO₂', 'Em água'], right: 1, why: 'O oxigênio recebe os elétrons no fim da cadeia e, com H⁺, forma água.' },
  },
  {
    art: cellArt('crista'), rail: 'Crista', title: ['Prótons', 'em queda.'], number: 'H⁺', unit: 'Gradiente que move a ATP sintase',
    label: 'ATP sintase', anchor: [.73, .75],
    marks: [
      { at: [.32, .45], to: [.22, .97], text: 'Cadeia respiratória' },
      { at: [.47, .19], to: [.50, .02], text: 'H⁺ acumulado' },
      { at: [.73, .82], to: [.88, .96], text: 'ATP sintase' },
    ],
    diagram: 'Membrana da crista ampliada. Complexos proteicos levam prótons para o espaço entre as membranas, e a ATP sintase os deixa voltar para a matriz.',
    text: 'Os elétrons passam pelos complexos, que bombeiam H⁺ para o espaço entre as membranas. Na volta para a matriz, os prótons atravessam a ATP sintase e ela produz ATP.',
    detail: 'O caminho completo rende de 30 a 38 ATP por glicose, conforme a estimativa. O oxigênio é o último a receber os elétrons e forma água.',
    paint: plate([{ at: [.73, .78], radius: .12, tone: 'ouro' }], [
      { path: [[.14, .85], [.14, .6], [.15, .3], [.16, .08]], tone: 'coral', count: 2 },
      { path: [[.48, .75], [.48, .55], [.48, .3], [.49, .08]], tone: 'coral', count: 2, delay: .3 },
      { path: [[.74, .08], [.74, .3], [.74, .6], [.74, .96]], tone: 'ouro', count: 3 },
    ]),
  },
]);
