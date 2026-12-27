import { anatomyChapter } from './anatomyChapters';
import type { AtlasCurve } from './atlasArtwork';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Tecidos e planos corporais em escultura. Nas pinturas anteriores destes
 * capítulos o assunto era pequeno (a bactéria ocupava um terço da largura) ou
 * plano (os vermes eram duas elipses concêntricas), e as camadas que o texto
 * cita não apareciam. Cromossomos e homólogos são peças soltas da escultura:
 * separam-se sem recorte nem remendo.
 */
const apart = (distance: number) => (amount: number) => ({
  esq: { dx: stage(amount, distance, 0), solid: true }, dir: { dx: stage(amount, -distance, 0), solid: true },
});

export const cellDivisionBiology = anatomyChapter('genetica', 'Divisão celular', 'Ploidia', 'a célula em divisão', [
  {
    art: cellArt('mitose-anafase'), rail: 'Mitose', title: ['Cópias iguais', 'se separam.'], number: '2n → 2n', unit: 'Duas células idênticas',
    label: 'Cromátides irmãs', action: 'Ver o pareamento na meiose', anchor: [.63, .31],
    marks: [
      { at: [.16, .50], to: [.04, .08], text: 'Centrossomo' },
      { at: [.26, .39], to: [.26, .00], text: 'Fibras do fuso' },
      { at: [.63, .31], to: [.90, .05], text: 'Cromátides irmãs' },
      { at: [.22, .68], to: [.08, .97], text: 'Mitocôndria' },
    ],
    diagram: 'Célula em anáfase. As fibras do fuso puxam as cromátides irmãs para polos opostos.',
    text: 'O DNA foi copiado antes, na fase S. Na anáfase, os centrômeros se dividem e as cromátides irmãs vão para polos opostos. Cada célula-filha fica com o mesmo conjunto de cromossomos.',
    detail: 'A mitose sustenta o crescimento e a renovação dos tecidos. A colchicina impede o fuso de se formar e para a divisão na metáfase, quando os cromossomos estão mais visíveis.',
    paint: plate([{ at: [.17, .50], radius: .07, tone: 'ouro' }, { at: [.83, .50], radius: .07, tone: 'ouro' }], [], undefined, apart(.15)),
    predict: { question: 'O que se separa na anáfase I da meiose?', options: ['Cromossomos homólogos', 'Cromátides irmãs'], right: 0, why: 'Na anáfase I os centrômeros não se dividem. Cada polo recebe um cromossomo inteiro do par.' },
  },
  {
    art: cellArt('meiose-pares'), rail: 'Pareamento', title: ['Homólogos', 'trocam partes.'], number: 'Quiasma', unit: 'Ponto visível da troca',
    label: 'Quiasma', action: 'Separar os homólogos', anchor: [.50, .40],
    marks: [
      { at: [.43, .24], to: [.18, .03], text: 'Homólogo materno' },
      { at: [.57, .24], to: [.84, .03], text: 'Homólogo paterno' },
      { at: [.50, .40], to: [.80, .97], text: 'Quiasma' },
    ],
    diagram: 'Dois pares de homólogos encostados. Em cada par, as cromátides vizinhas se cruzam e trocam a ponta.',
    text: 'Na prófase I, cada cromossomo encontra o seu homólogo. As cromátides vizinhas se cruzam e trocam segmentos: é o crossing-over, ou permutação.',
    detail: 'A troca acontece entre cromátides homólogas, não entre irmãs. Ela cria combinações de alelos que nenhum dos pais tinha no mesmo cromossomo.',
    // Parada, a cena fica no pareamento: é ali que o quiasma existe.
    paint: plate([{ at: [.50, .40], radius: .09, tone: 'ouro' }], [], undefined, amount => ({
      esq: { dx: stage(amount, -.07, 0), solid: true }, dir: { dx: stage(amount, .07, 0), solid: true },
    })),
  },
  {
    art: cellArt('meiose-separa'), rail: 'Redução', title: ['Metade para', 'cada lado.'], number: '2n → n', unit: 'Um cromossomo de cada par',
    label: 'Cromossomo inteiro', anchor: [.66, .28],
    marks: [
      { at: [.66, .27], to: [.90, .04], text: 'Duas cromátides juntas' },
      { at: [.345, .43], to: [.08, .06], text: 'Ponta trocada' },
    ],
    diagram: 'Cada homólogo vai inteiro para um polo, com as duas cromátides ainda unidas e a ponta trocada.',
    text: 'Na anáfase I, os homólogos se separam e cada polo fica com metade dos cromossomos. As cromátides só se separam depois, na meiose II.',
    detail: 'Cada par se orienta ao acaso. Com 23 pares, isso dá 2²³ combinações possíveis, mais de 8 milhões, antes mesmo de contar as trocas.',
    paint: plate([{ at: [.17, .50], radius: .07, tone: 'ouro' }, { at: [.83, .50], radius: .07, tone: 'ouro' }], [], undefined, apart(.09)),
  },
], true);

export const prokaryotesBiology = anatomyChapter('embriologia', 'Procariotos', 'Célula sem núcleo', 'a bactéria em corte', [
  {
    art: cellArt('bacteria'), rail: 'Nucleoide', title: ['Sem núcleo,', 'com nucleoide.'], number: '1 cromossomo', unit: 'Circular, sem carioteca',
    label: 'Nucleoide', action: 'Ver as camadas', anchor: [.43, .48],
    marks: [
      { at: [.45, .46], to: [.40, .02], text: 'Nucleoide' },
      { at: [.59, .445], to: [.68, .06], text: 'Plasmídeo' },
      { at: [.32, .60], to: [.30, .98], text: 'Ribossomos' },
    ],
    diagram: 'Bactéria com uma janela aberta. O cromossomo enovelado fica solto no citoplasma, entre ribossomos e dois plasmídeos.',
    text: 'Procariotos não têm núcleo nem organelas com membrana. O cromossomo circular fica enovelado no nucleoide, solto no citoplasma. Plasmídeos são anéis menores de DNA.',
    detail: 'Os ribossomos são 70S, menores que os 80S do citoplasma dos eucariontes. Alguns antibióticos atacam só os 70S e por isso poupam as nossas células.',
    paint: plate([{ at: [.43, .48], radius: .12, tone: 'coral' }]),
    predict: { question: 'Onde fica o DNA de uma bactéria?', options: ['No nucleoide, solto no citoplasma', 'Num núcleo com carioteca'], right: 0, why: 'Não há carioteca: o cromossomo circular ocupa uma região do citoplasma, o nucleoide.' },
  },
  {
    art: cellArt('bacteria'), rail: 'Camadas', title: ['Parede,', 'por fora.'], number: 'Peptidoglicano', unit: 'Material da parede',
    label: 'Parede celular', action: 'Ver a bipartição', anchor: [.17, .52],
    marks: [
      { at: [.105, .55], to: [.02, .10], text: 'Cápsula' },
      { at: [.152, .58], to: [.06, .96], text: 'Parede celular' },
      { at: [.175, .64], to: [.36, .99], text: 'Membrana' },
      { at: [.84, .37], to: [.80, .03], text: 'Flagelo' },
      { at: [.62, .80], to: [.68, .99], text: 'Fímbrias' },
    ],
    diagram: 'Da borda para dentro: cápsula, parede e membrana, em degraus. Fímbrias cobrem a célula e flagelos saem de uma ponta.',
    text: 'A membrana controla o que passa. Por fora dela, a parede de peptidoglicano dá forma e impede a célula de estourar. A cápsula, quando existe, dificulta a ação das defesas do corpo.',
    detail: 'Na coloração de Gram, a parede grossa retém o corante roxo: são as gram-positivas. A penicilina impede a montagem do peptidoglicano. Arqueas não têm esse material.',
    paint: plate([{ at: [.16, .52], radius: .10, tone: 'ouro' }]),
  },
  {
    art: cellArt('bacteria-divisao'), rail: 'Bipartição', title: ['Uma célula', 'vira duas.'], number: '~20 min', unit: 'Por geração, em cultura ideal',
    label: 'Septo', anchor: [.41, .46],
    marks: [
      { at: [.41, .46], to: [.44, .06], text: 'Septo' },
      { at: [.26, .47], to: [.10, .97], text: 'Uma cópia do DNA' },
      { at: [.58, .49], to: [.60, .97], text: 'A outra cópia' },
    ],
    diagram: 'A célula se estreita no meio e forma um septo. Cada lado já tem uma cópia do cromossomo.',
    text: 'Na bipartição, a bactéria duplica o cromossomo, cresce e forma um septo no meio. Cada célula-filha leva uma cópia e é geneticamente idêntica à outra.',
    detail: 'Sem meiose, a variação vem de mutação e da troca de DNA: transformação, transdução por vírus e conjugação pelo pilus.',
    paint: plate([{ at: [.41, .46], radius: .09, tone: 'ouro' }]),
    predict: { question: 'Por que uma cultura de bactérias cresce tão depressa?', options: ['Cada bipartição dobra a população', 'Cada célula libera muitos esporos'], right: 0, why: 'Uma célula vira duas a cada geração, e a população cresce em progressão geométrica.' },
  },
], true);

export const flatwormsNematodesBiology = anatomyChapter('embriologia', 'Platelmintos e nematódeos', 'Plano corporal', 'o corpo em corte', [
  {
    art: cellArt('verme-chato'), rail: 'Platelmintos', title: ['Corpo chato,', 'sem cavidade.'], number: 'Acelomado', unit: 'Espaço todo preenchido',
    label: 'Parênquima maciço', action: 'Ver o nematódeo', anchor: [.55, .74],
    marks: [
      { at: [.62, .30], to: [.80, .00], text: 'Epiderme' },
      { at: [.40, .43], to: [.16, .04], text: 'Musculatura' },
      { at: [.43, .70], to: [.36, .99], text: 'Ramo do intestino' },
      { at: [.816, .665], to: [.94, .97], text: 'Canal excretor' },
      { at: [.562, .775], to: [.64, .99], text: 'Cordão nervoso' },
      { at: [.13, .63], to: [.05, .95], text: 'Parênquima' },
    ],
    diagram: 'Corte de um verme chato. Entre a musculatura e os ramos do intestino não sobra cavidade: tudo é preenchido por células.',
    text: 'Planárias, tênias e esquistossomos são acelomados. Sem sistema circulatório nem respiratório, dependem da difusão. O corpo chato deixa toda célula perto da superfície.',
    detail: 'O intestino tem só a boca, e as tênias nem intestino têm. A excreção usa células-flama. Na esquistossomose, as cercárias saem do caramujo e entram pela pele.',
    paint: plate([{ at: [.55, .72], radius: .14, tone: 'ouro' }]),
    predict: { question: 'Por que o corpo achatado é tão importante nesses vermes?', options: ['Eles dependem da difusão direta', 'Ele forma um celoma verdadeiro'], right: 0, why: 'Sem vasos nem órgãos respiratórios, nenhuma célula pode ficar longe da superfície de troca.' },
  },
  {
    art: cellArt('verme-cilindrico'), rail: 'Nematódeos', title: ['Cilindro', 'com cavidade.'], number: 'Pseudoceloma', unit: 'Cavidade cheia de líquido',
    label: 'Pseudoceloma', anchor: [.52, .46],
    marks: [
      { at: [.80, .20], to: [.98, .02], text: 'Cutícula' },
      { at: [.62, .42], to: [.98, .30], text: 'Músculo longitudinal' },
      { at: [.36, .42], to: [.10, .04], text: 'Pseudoceloma' },
      { at: [.27, .60], to: [.02, .22], text: 'Intestino' },
      { at: [.52, .68], to: [.92, .86], text: 'Gônada' },
      { at: [.38, .93], to: [.10, .99], text: 'Cordão nervoso' },
    ],
    diagram: 'Corte de um verme cilíndrico. O intestino e as gônadas ficam soltos numa cavidade, cercada por músculo e cutícula.',
    text: 'Lombriga, ancilóstomo e oxiúro são pseudocelomados: a cavidade fica entre a mesoderme e o intestino. O líquido sob pressão dá apoio aos músculos, como um esqueleto.',
    detail: 'O tubo digestório é completo, com boca e ânus. Só há músculo longitudinal, e por isso o corpo chicoteia em vez de se esticar. A cutícula é trocada em mudas.',
    paint: plate([{ at: [.47, .52], radius: .16, tone: 'agua' }]),
  },
], true);

const light: readonly AtlasCurve[] = [.2, .42, .64].map(x => [[x, .0], [x, .08], [x, .2], [x, .42]] as const);
const carbon: readonly AtlasCurve[] = [
  [[.30, .98], [.30, .88], [.30, .78], [.31, .68]], [[.31, .70], [.36, .64], [.42, .60], [.46, .52]],
];
const guard: readonly AtlasCurve[] = [[[.12, .56], [.2, .55], [.29, .54], [.36, .53]], [[.86, .56], [.78, .55], [.7, .54], [.62, .53]]];

export const stemsLeavesBiology = anatomyChapter('embriologia', 'Morfofisiologia vegetal: caules e folhas', 'Folha', 'a folha em corte e o estômato', [
  {
    art: cellArt('folha-corte'), rail: 'Mesofilo', title: ['Luz em cima,', 'gás embaixo.'], number: 'Paliçádico', unit: 'Cloroplastos perto da luz',
    label: 'Parênquima paliçádico', action: 'Ver o estômato aberto', anchor: [.36, .37],
    marks: [
      { at: [.18, .14], to: [.06, .00], text: 'Cutícula' },
      { at: [.38, .21], to: [.40, .00], text: 'Epiderme superior' },
      { at: [.71, .37], to: [.98, .02], text: 'Paliçádico' },
      { at: [.12, .66], to: [.02, .96], text: 'Lacunoso' },
      { at: [.28, .76], to: [.30, .99], text: 'Estômato' },
      { at: [.60, .59], to: [.62, .99], text: 'Xilema' },
      { at: [.59, .71], to: [.86, .99], text: 'Floema' },
    ],
    diagram: 'Folha em corte. A luz entra por cima, no paliçádico. O gás carbônico entra pelo estômato, embaixo, e se espalha pelos espaços do lacunoso.',
    text: 'A folha é fina e larga para captar luz. Sob a epiderme superior, o paliçádico reúne muitos cloroplastos. Embaixo, o lacunoso tem espaços de ar por onde o CO₂ circula.',
    detail: 'Na nervura, o xilema fica voltado para cima e o floema para baixo. A cutícula reduz a perda de água, e os estômatos costumam ficar na face de baixo.',
    paint: plate([{ at: [.40, .37], radius: .16, tone: 'ouro' }], [...light.map((path, index) => ({ path, tone: 'ouro' as const, delay: index * .2 })), ...carbon.map(path => ({ path, tone: 'agua' as const }))]),
    predict: { question: 'Por que o paliçádico fica logo abaixo da epiderme superior?', options: ['É onde chega mais luz', 'É onde entra o CO₂'], right: 0, why: 'A luz vem de cima; o CO₂ entra pelos estômatos da face inferior.' },
  },
  {
    art: cellArt('estomato-aberto'), rail: 'Aberto', title: ['Cheias,', 'elas se curvam.'], number: 'K⁺ e água', unit: 'Entram nas células-guarda',
    label: 'Ostíolo', action: 'Fechar o estômato', anchor: [.50, .50],
    marks: [
      { at: [.50, .48], to: [.50, .00], text: 'Ostíolo' },
      { at: [.62, .46], to: [.99, .16], text: 'Célula-guarda' },
      { at: [.59, .57], to: [.99, .90], text: 'Cloroplastos' },
      { at: [.24, .62], to: [.02, .96], text: 'Célula da epiderme' },
    ],
    diagram: 'Estômato aberto. As duas células-guarda, cheias de água, se curvam e deixam um poro no meio.',
    text: 'As células-guarda acumulam potássio e a água entra por osmose. A parede voltada para o poro é mais grossa e estica menos. Por isso, quando incham, elas se curvam e o poro abre.',
    detail: 'Luz e pouco CO₂ dentro da folha favorecem a abertura. Abrir para o CO₂ sempre custa água.',
    paint: plate([{ at: [.38, .52], radius: .1, tone: 'agua' }, { at: [.61, .52], radius: .1, tone: 'agua' }], guard.map(path => ({ path, tone: 'agua' as const, count: 3 }))),
    predict: { question: 'O que faz as células-guarda incharem?', options: ['Água que entra depois do potássio', 'Gás carbônico que entra no poro'], right: 0, why: 'O potássio entra ativamente e a água segue por osmose, deixando as células túrgidas.' },
  },
  {
    art: cellArt('estomato-fechado'), rail: 'Fechado', title: ['Sem água,', 'o poro fecha.'], number: 'ABA', unit: 'Ácido abscísico, sinal de seca',
    label: 'Poro fechado', anchor: [.49, .52],
    marks: [
      { at: [.49, .52], to: [.50, .00], text: 'Poro fechado' },
      { at: [.58, .48], to: [.99, .18], text: 'Célula-guarda murcha' },
    ],
    diagram: 'Estômato fechado. As células-guarda perderam água, ficaram retas e encostaram uma na outra.',
    text: 'Quando falta água, o ácido abscísico faz o potássio sair das células-guarda. A água sai junto, elas murcham e o poro fecha.',
    detail: 'Fechar poupa água, mas corta a entrada de CO₂, e a fotossíntese cai. Plantas CAM, como os cactos, abrem à noite e guardam o CO₂ para o dia.',
    paint: plate([{ at: [.49, .52], radius: .1, tone: 'coral' }], guard.map(path => ({ path, tone: 'agua' as const, count: 3, reverse: true }))),
  },
], true);

const column: readonly AtlasCurve[] = [.145, .365, .57].map(x => [[x, .88], [x, .66], [x, .42], [x, .16]] as const);
const uptake: readonly AtlasCurve[] = [
  [[.08, .50], [.20, .51], [.27, .53], [.36, .57]], [[.30, .92], [.33, .84], [.37, .74], [.40, .64]], [[.82, .70], [.70, .66], [.58, .63], [.47, .60]],
];

export const transpirationBiology = anatomyChapter('embriologia', 'Traqueófitas: transpiração e reposição rápida de água', 'Tensão-coesão', 'os vasos e a raiz', [
  {
    art: cellArt('xilema'), rail: 'Xilema', title: ['A folha', 'puxa a água.'], number: 'Coesão', unit: 'Água presa à água',
    label: 'Coluna de água', action: 'Ver a raiz', anchor: [.365, .50],
    marks: [
      { at: [.365, .40], to: [.30, .00], text: 'Coluna de água' },
      { at: [.07, .56], to: [.02, .97], text: 'Reforço em anel' },
      { at: [.27, .62], to: [.26, .99], text: 'Reforço em espiral' },
      { at: [.635, .60], to: [.54, .99], text: 'Pontoações' },
      { at: [.78, .66], to: [.80, .99], text: 'Placa crivada' },
      { at: [.92, .25], to: [.98, .00], text: 'Célula companheira' },
    ],
    diagram: 'Três vasos de xilema abertos, com uma coluna contínua de água subindo. Ao lado, o floema, com placas crivadas e células companheiras.',
    text: 'A água que evapora nas folhas puxa a que está abaixo. As moléculas ficam presas umas às outras por coesão, e a coluna inteira sobe pelo xilema.',
    detail: 'Os vasos são células mortas e ocas. A lignina em anéis ou espiral impede que a parede desabe sob tensão. A planta não gasta ATP nesse transporte.',
    paint: plate([{ at: [.365, .50], radius: .1, tone: 'agua' }], column.map((path, index) => ({ path, tone: 'agua' as const, count: 3, delay: index * .15 }))),
    predict: { question: 'O que move a seiva bruta numa árvore alta?', options: ['A tensão criada pela transpiração', 'O bombeamento ativo das células do vaso'], right: 0, why: 'Os vasos são células mortas; a força vem da evaporação nas folhas, transmitida pela coesão.' },
  },
  {
    art: cellArt('raiz-corte'), rail: 'Raiz', title: ['Um filtro', 'na entrada.'], number: 'Endoderme', unit: 'Vedada pelas estrias de Caspary',
    label: 'Endoderme', anchor: [.41, .46],
    marks: [
      { at: [.84, .37], to: [.98, .06], text: 'Pelo absorvente' },
      { at: [.24, .72], to: [.02, .90], text: 'Epiderme' },
      { at: [.30, .35], to: [.04, .10], text: 'Córtex' },
      { at: [.41, .455], to: [.38, .00], text: 'Endoderme' },
      { at: [.405, .57], to: [.92, .92], text: 'Xilema' },
      { at: [.47, .635], to: [.58, .99], text: 'Floema' },
    ],
    diagram: 'Raiz em corte. A água entra pelos pelos, atravessa o córtex e chega ao cilindro central, cercado pela endoderme.',
    text: 'Os pelos absorventes aumentam a área de entrada. A água cruza o córtex até a endoderme. Ali as estrias de Caspary fecham os vãos, e tudo precisa passar por dentro das células.',
    detail: 'Essa passagem obrigatória deixa a raiz escolher os íons. Com pouca transpiração, a pressão da raiz empurra a coluna, e gotas saem na borda das folhas: é a gutação.',
    paint: plate([{ at: [.41, .60], radius: .12, tone: 'ouro' }], uptake.map((path, index) => ({ path, tone: 'agua' as const, count: 3, delay: index * .2 }))),
    predict: { question: 'Para que servem as estrias de Caspary?', options: ['Obrigar a água a passar pelas células', 'Armazenar amido'], right: 0, why: 'Elas bloqueiam o caminho entre as paredes, e a raiz controla o que entra no cilindro central.' },
  },
], true);

export const plantHistologyBiology = anatomyChapter('embriologia', 'Histologia e morfologia vegetal', 'Tecidos', 'o ápice e o tronco em corte', [
  {
    art: cellArt('meristema'), rail: 'Meristema', title: ['A ponta', 'que divide.'], number: 'Apical', unit: 'Crescimento em comprimento',
    label: 'Meristema apical', action: 'Ver o tronco em corte', anchor: [.49, .44],
    marks: [
      { at: [.49, .44], to: [.50, .02], text: 'Meristema apical' },
      { at: [.33, .36], to: [.05, .10], text: 'Primórdio foliar' },
      { at: [.85, .30], to: [.97, .06], text: 'Folha jovem' },
      { at: [.42, .58], to: [.06, .76], text: 'Procâmbio' },
      { at: [.50, .80], to: [.94, .84], text: 'Medula em alongamento' },
    ],
    diagram: 'Ponta do caule em corte. No alto, células pequenas e de núcleo grande se dividem. Abaixo, elas se alongam e se especializam.',
    text: 'O meristema apical é feito de células pequenas, que se dividem sem parar. As que ficam para trás crescem, se especializam e empurram a ponta para cima.',
    detail: 'As folhas nascem dos primórdios, ao lado do meristema, e o protegem. Na raiz há outro meristema apical, coberto pela coifa, que o defende do atrito com o solo.',
    paint: plate([{ at: [.49, .46], radius: .12, tone: 'ouro' }]),
    predict: { question: 'Um prego foi cravado no tronco a 1 m do chão. Anos depois, onde ele está?', options: ['Na mesma altura', 'Bem mais alto'], right: 0, why: 'A árvore cresce em altura pelas pontas. O tronco, naquele ponto, só engrossa.' },
  },
  {
    art: cellArt('tronco-aneis'), rail: 'Câmbio', title: ['Um anel', 'faz a madeira.'], number: '1 anel por ano', unit: 'Onde as estações são marcadas',
    label: 'Câmbio vascular', anchor: [.86, .47],
    marks: [
      { at: [.875, .40], to: [.98, .10], text: 'Câmbio vascular' },
      { at: [.905, .47], to: [.99, .80], text: 'Floema' },
      { at: [.20, .74], to: [.06, .97], text: 'Casca' },
      { at: [.22, .30], to: [.05, .06], text: 'Alburno' },
      { at: [.42, .31], to: [.44, .00], text: 'Cerne' },
      { at: [.70, .30], to: [.72, .01], text: 'Raio' },
    ],
    diagram: 'Tronco com uma fatia retirada. De dentro para fora: cerne, alburno, o anel verde do câmbio, floema e casca.',
    text: 'O câmbio é uma camada fina entre a madeira e a casca. Para dentro ele forma xilema, que é a madeira. Para fora, forma floema.',
    detail: 'O alburno, mais claro, ainda conduz água. O cerne já não conduz e sustenta a árvore. Mais por fora, o felogênio produz o súber da casca.',
    paint: plate([{ at: [.87, .40], radius: .07, tone: 'ouro' }, { at: [.14, .42], radius: .07, tone: 'ouro' }]),
    predict: { question: 'Para que lado o câmbio forma o xilema?', options: ['Para dentro', 'Para fora'], right: 0, why: 'O xilema se acumula para dentro. Por isso a madeira ocupa quase todo o tronco.' },
  },
], true);

const sugar: readonly AtlasCurve[] = [.44, .83].map(x => [[x, .13], [x, .34], [x, .60], [x, .86]] as const);
const intoTube: AtlasCurve = [[.22, .20], [.28, .19], [.34, .19], [.40, .22]];
const sapUp: AtlasCurve = [[.18, .84], [.175, .62], [.17, .40], [.165, .16]];

export const phloemBiology = anatomyChapter('embriologia', 'Fisiologia vegetal: transporte no floema', 'Fluxo por pressão', 'o floema em corte e o anel', [
  {
    art: cellArt('floema-tubo'), rail: 'Fluxo', title: ['A pressão', 'leva a seiva.'], number: 'Sacarose', unit: 'Muita na fonte, pouca no dreno',
    label: 'Tubo crivado', action: 'Ver o anel de Malpighi', anchor: [.44, .30],
    marks: [
      { at: [.17, .46], to: [.02, .02], text: 'Água no xilema' },
      { at: [.44, .22], to: [.38, .00], text: 'Sacarose' },
      { at: [.45, .36], to: [.30, .99], text: 'Placa crivada' },
      { at: [.645, .57], to: [.62, .99], text: 'Célula companheira' },
      { at: [.83, .30], to: [.92, .01], text: 'Tubo crivado' },
    ],
    diagram: 'Dois tubos crivados abertos, com a célula companheira entre eles e um vaso de xilema ao lado. Há mais açúcar no alto, perto da fonte.',
    text: 'Na folha, a sacarose entra no tubo com gasto de ATP. A água do xilema vem atrás, por osmose, e a pressão sobe. A seiva corre para onde o açúcar é retirado.',
    detail: 'É a hipótese de Münch. O sentido depende da fonte e do dreno, não da gravidade. Na brotação, uma raiz com reserva vira fonte e a seiva sobe. O tubo crivado não tem núcleo: a companheira o mantém vivo.',
    paint: plate([{ at: [.44, .20], radius: .13, tone: 'ouro' }], [
      ...sugar.map((path, index) => ({ path, tone: 'ouro' as const, delay: index * .3 })),
      { path: sapUp, tone: 'agua' as const }, { path: intoTube, tone: 'agua' as const, count: 1, delay: .4 },
    ]),
    predict: { question: 'Por que a água entra no tubo crivado da folha?', options: ['O açúcar atrai água por osmose', 'A raiz a empurra até lá'], right: 0, why: 'Com sacarose dentro, o tubo fica mais concentrado, a água entra e a pressão sobe.' },
  },
  {
    art: cellArt('anelamento'), rail: 'Anelamento', title: ['Sem casca,', 'sem açúcar.'], number: 'Malpighi', unit: 'O anel corta só o floema',
    label: 'Inchaço acima do anel', anchor: [.50, .53],
    marks: [
      { at: [.62, .53], to: [.92, .52], text: 'Açúcar acumulado' },
      { at: [.48, .64], to: [.10, .60], text: 'Xilema intacto' },
      { at: [.55, .685], to: [.92, .72], text: 'Floema cortado' },
      { at: [.45, .84], to: [.10, .88], text: 'Casca sem açúcar' },
      { at: [.18, .30], to: [.06, .08], text: 'Folhas: a fonte' },
    ],
    diagram: 'Caule sem um anel de casca. Acima do corte, a casca incha com o açúcar retido. A madeira, por dentro, segue inteira.',
    text: 'O anel de Malpighi retira a casca e, com ela, o floema. O açúcar que desce das folhas para ali, e a casca acima incha. A água continua subindo pelo xilema.',
    detail: 'As folhas seguem verdes por um tempo, mas a raiz gasta suas reservas, morre e leva a árvore junto. Num ramo com frutos, o anel tem outro uso: retém o açúcar e deixa os frutos maiores.',
    paint: plate([{ at: [.50, .53], radius: .10, tone: 'ouro' }], [
      { path: [[.44, .32], [.42, .40], [.41, .47], [.38, .53]], tone: 'ouro' }, { path: [[.54, .34], [.56, .42], [.58, .48], [.61, .53]], tone: 'ouro', delay: .3 },
      { path: [[.49, .90], [.49, .78], [.49, .66], [.49, .59]], tone: 'agua' },
    ]),
    predict: { question: 'O que morre primeiro numa árvore anelada?', options: ['A raiz', 'As folhas'], right: 0, why: 'As folhas ainda recebem água pelo xilema. A raiz deixa de receber açúcar.' },
  },
], true);
