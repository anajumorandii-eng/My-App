import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Invertebrados em escultura. O corpo aparece aberto, porque é por dentro que os
 * filos se distinguem: a água que atravessa a esponja, o celoma dividido da
 * minhoca, a rede hidráulica da estrela. Toda peça que se move sai do lugar que
 * ocupa no animal e volta a ele.
 */
const slide = (dx: number, dy = 0) => (amount: number) => ({ dx: stage(amount, dx, 0), dy: stage(amount, dy, 0), solid: true });
const show = (from = 0) => (amount: number) => ({ opacity: stage(amount, from, 1), solid: true });

export const poriferaCnidariaBiology = anatomyChapter('embriologia', 'Poríferos e cnidários', 'Organização', 'o corpo aberto', [
  {
    art: cellArt('esponja-corte'), rail: 'Poríferos', title: ['A água', 'atravessa.'], number: 'Óstio → ósculo', unit: 'Caminho da água na esponja',
    label: 'Coanócitos', action: 'Ver pólipo e medusa', anchor: [.48, .40],
    marks: [
      { at: [.79, .43], to: [.88, .24], text: 'Ósculo' },
      { at: [.33, .33], to: [.06, .22], text: 'Óstio' },
      { at: [.48, .28], to: [.80, .03], text: 'Coanócitos' },
      { at: [.61, .54], to: [.97, .36], text: 'Espícula' },
      { at: [.50, .74], to: [.52, .99], text: 'Átrio' },
    ],
    diagram: 'Esponja aberta. A água entra pelos poros da parede, passa pelos coanócitos azuis que forram o átrio e sai pela abertura de cima.',
    text: 'A esponja não tem tecidos verdadeiros nem órgãos. Os coanócitos batem seus flagelos, puxam água pelos óstios e capturam as partículas. A água sai pelo ósculo.',
    detail: 'A digestão é só intracelular: não há boca nem tubo digestório. Espículas de calcário ou sílica, ou fibras de espongina, sustentam o corpo.',
    paint: plate([{ at: [.48, .40], radius: .13, tone: 'agua' }], [
      { path: [[.10, .33], [.39, .43], [.56, .35], [.50, .02]], tone: 'agua' },
      { path: [[.72, .56], [.41, .60], [.52, .21], [.50, .02]], tone: 'agua' },
    ]),
    predict: { question: 'Por onde a água sai da esponja?', options: ['Pelo ósculo', 'Pelos óstios'], right: 0, why: 'Os óstios são os poros de entrada. O ósculo, no topo, é a saída.' },
  },
  {
    art: cellArt('polipo-medusa'), rail: 'Cnidários', title: ['Um plano,', 'duas poses.'], number: 'Pólipo · medusa', unit: 'Boca para cima ou para baixo',
    label: 'Cavidade gastrovascular', action: 'Rever a esponja', anchor: [.73, .35],
    marks: [
      { at: [.13, .18], to: [.03, .40], text: 'Tentáculo' },
      { at: [.24, .60], to: [.42, .78], text: 'Cavidade digestiva' },
      { at: [.73, .25], to: [.66, .03], text: 'Mesogleia' },
      { at: [.66, .36], to: [.48, .14], text: 'Gônada' },
      { at: [.73, .64], to: [.66, .98], text: 'Boca' },
    ],
    diagram: 'Pólipo e medusa em corte. Os dois têm epiderme rosa, mesogleia clara e gastroderme dourada em volta de uma cavidade com uma só abertura.',
    text: 'Vire um pólipo de cabeça para baixo e você tem o plano da medusa. Os dois têm duas camadas de tecido, mesogleia no meio e uma cavidade com uma só abertura.',
    detail: 'O que entra pela boca sai por ela. Os cnidócitos, exclusivos do filo, disparam um filamento urticante. Em muitas espécies, a medusa faz gametas e o pólipo brota: é a metagênese.',
    paint: plate([{ at: [.73, .35], radius: .10, tone: 'ouro' }, { at: [.24, .60], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ polipo: slide(.05)(amount), medusa: slide(-.05, .04)(amount) })),
    predict: { question: 'Por que se diz que o tubo digestório do cnidário é incompleto?', options: ['Há uma só abertura', 'Não há digestão'], right: 0, why: 'A mesma abertura serve de boca e de saída para os restos.' },
  },
], true);

export const molluscaBiology = anatomyChapter('embriologia', 'Moluscos', 'Plano corporal', 'o molusco aberto', [
  {
    art: cellArt('caracol-partes'), rail: 'Gastrópodes', title: ['Debaixo', 'da concha.'], number: '3 regiões', unit: 'Cabeça, pé e massa visceral',
    label: 'Manto', action: 'Ver o mexilhão', anchor: [.60, .70],
    marks: [
      { at: [.62, .20], to: [.88, .06], text: 'Concha' },
      { at: [.34, .62], to: [.06, .44], text: 'Massa visceral' },
      { at: [.64, .72], to: [.76, .52], text: 'Manto' },
      { at: [.475, .70], to: [.10, .64], text: 'Coração' },
      { at: [.40, .88], to: [.30, .99], text: 'Pé' },
      { at: [.88, .72], to: [.97, .92], text: 'Cabeça' },
    ],
    diagram: 'Caracol com a concha erguida. Embaixo dela aparecem a massa visceral em espiral e o manto rosado, com vasos azuis.',
    text: 'O corpo do molusco é mole e não segmentado. Tem cabeça, pé muscular e massa visceral, coberta pelo manto. É o manto que fabrica a concha.',
    detail: 'No caracol de terra, a cavidade do manto é cheia de vasos e funciona como pulmão. A boca tem a rádula, uma língua com dentes que raspa o alimento.',
    paint: plate([{ at: [.60, .70], radius: .10, tone: 'coral' }], [], undefined, amount => ({ concha: { dy: stage(amount, .20, 0), solid: true } })),
    predict: { question: 'Que estrutura produz a concha?', options: ['O manto', 'O pé'], right: 0, why: 'O manto é a dobra que cobre a massa visceral e secreta o calcário.' },
  },
  {
    art: cellArt('mexilhao-aberto'), rail: 'Bivalves', title: ['Um filtro', 'fechado.'], number: '2 valvas', unit: 'Sem cabeça e sem rádula',
    label: 'Brânquias', action: 'Ver a lula', anchor: [.52, .77],
    marks: [
      { at: [.72, .22], to: [.94, .12], text: 'Marca do músculo' },
      { at: [.78, .69], to: [.97, .56], text: 'Músculo adutor' },
      { at: [.55, .78], to: [.80, .96], text: 'Brânquias' },
      { at: [.40, .66], to: [.06, .55], text: 'Massa visceral' },
      { at: [.27, .75], to: [.02, .68], text: 'Pé' },
      { at: [.20, .90], to: [.46, .98], text: 'Bisso' },
    ],
    diagram: 'Mexilhão com as duas valvas abertas. Na de baixo estão as brânquias, os músculos que fecham a concha, o pé e os fios que prendem o animal.',
    text: 'A água entra, passa pelas brânquias e sai. As brânquias respiram e filtram: o alimento fica preso no muco. Os músculos adutores fecham as valvas.',
    detail: 'Por filtrar muita água, o mexilhão acumula metais e toxinas de algas. Serve de alerta de poluição, mas pode intoxicar quem o come.',
    paint: plate([{ at: [.52, .77], radius: .16, tone: 'agua' }], [{ path: [[.98, .84], [.80, .84], [.60, .80], [.44, .76]], tone: 'agua' }, { path: [[.46, .72], [.66, .70], [.86, .74], [1, .72]], tone: 'agua' }], undefined, amount => ({ cima: { dy: stage(amount, .22, 0), solid: true } })),
    predict: { question: 'Por que o mexilhão indica poluição da água?', options: ['Ele filtra e acumula substâncias', 'Ele muda de cor na água suja'], right: 0, why: 'O que está na água fica retido nas brânquias e passa aos tecidos.' },
  },
  {
    art: cellArt('lula-corte'), rail: 'Cefalópodes', title: ['Nadar', 'a jato.'], number: 'Circulação fechada', unit: 'Rara entre os moluscos',
    label: 'Sifão', anchor: [.53, .72],
    marks: [
      { at: [.11, .30], to: [.03, .02], text: 'Nadadeira' },
      { at: [.38, .40], to: [.32, .02], text: 'Brânquia' },
      { at: [.545, .48], to: [.56, .02], text: 'Olho' },
      { at: [.93, .38], to: [.95, .06], text: 'Tentáculo' },
      { at: [.22, .50], to: [.10, .98], text: 'Coração' },
      { at: [.36, .54], to: [.36, .98], text: 'Bolsa de tinta' },
      { at: [.54, .74], to: [.68, .98], text: 'Sifão' },
    ],
    diagram: 'Lula com o manto aberto: brânquias em pena, três corações vermelhos, a bolsa de tinta escura e o sifão embaixo da cabeça.',
    text: 'Na lula, o pé virou braços, tentáculos e sifão. O manto se enche de água e se contrai. O jato sai pelo sifão e empurra o animal para o lado oposto.',
    detail: 'A circulação fechada leva oxigênio depressa e sustenta a natação veloz. Dois corações mandam sangue às brânquias; o terceiro, ao corpo. O olho forma imagem, como o nosso.',
    paint: plate([{ at: [.54, .74], radius: .06, tone: 'agua' }], [{ path: [[.45, .62], [.55, .74], [.66, .88], [.78, .97]], tone: 'agua' }], undefined, amount => ({ branquias: show()(amount), sifao: slide(-.02, -.03)(amount) })),
    predict: { question: 'O jato sai para a frente. Para onde vai a lula?', options: ['Para trás', 'Para a frente'], right: 0, why: 'É ação e reação: a água vai para um lado e o corpo, para o outro.' },
  },
], true);

export const annelidaBiology = anatomyChapter('embriologia', 'Anelídeos', 'Metameria', 'a minhoca em corte', [
  {
    art: cellArt('minhoca-metameros'), rail: 'Metameria', title: ['Um corpo', 'em módulos.'], number: 'Metâmeros', unit: 'A mesma peça, repetida',
    label: 'Segmentos separados', action: 'Ver o corte transversal', anchor: [.66, .48],
    marks: [
      { at: [.32, .45], to: [.22, .02], text: 'Clitelo' },
      { at: [.44, .35], to: [.42, .02], text: 'Vaso dorsal' },
      { at: [.63, .33], to: [.68, .02], text: 'Septo' },
      { at: [.52, .52], to: [.44, .98], text: 'Corações laterais' },
      { at: [.62, .66], to: [.68, .98], text: 'Cordão nervoso' },
      { at: [.80, .60], to: [.90, .98], text: 'Nefrídio' },
    ],
    diagram: 'Minhoca com a parte da direita aberta. Em cada anel se repetem septo, gânglio nervoso e nefrídio. O intestino atravessa todos.',
    text: 'O corpo da minhoca se divide em metâmeros, separados por dentro por septos. Cada um repete gânglio, nefrídio e vasos. O intestino passa por todos eles.',
    detail: 'Com as câmaras isoladas, um trecho engrossa enquanto outro se alonga. A onda percorre o corpo e a minhoca avança. O clitelo produz o casulo dos ovos.',
    paint: plate([{ at: [.52, .50], radius: .06, tone: 'coral' }], [{ path: [[.92, .42], [.70, .33], [.50, .34], [.42, .38]], tone: 'coral' }, { path: [[.42, .62], [.60, .63], [.80, .62], [.93, .60]], tone: 'coral' }], undefined, amount => ({ intestino: show()(amount), vasos: { dy: stage(amount, -.08, 0), opacity: stage(amount, .2, 1), solid: true } })),
    predict: { question: 'O que separa uma câmara do celoma da seguinte?', options: ['O septo', 'O clitelo'], right: 0, why: 'O septo é a parede entre dois metâmeros. O clitelo é a cinta de reprodução.' },
  },
  {
    art: cellArt('minhoca-corte'), rail: 'Celoma', title: ['Um esqueleto', 'de líquido.'], number: 'Celomado', unit: 'Cavidade forrada por mesoderme',
    label: 'Celoma', action: 'Rever os metâmeros', anchor: [.30, .67],
    marks: [
      { at: [.475, .31], to: [.30, .02], text: 'Vaso dorsal' },
      { at: [.11, .42], to: [.02, .14], text: 'Músculo circular' },
      { at: [.80, .30], to: [.96, .06], text: 'Músculo longitudinal' },
      { at: [.40, .55], to: [.03, .95], text: 'Intestino' },
      { at: [.475, .745], to: [.50, .99], text: 'Cordão nervoso' },
      { at: [.76, .72], to: [.92, .97], text: 'Nefrídio' },
    ],
    diagram: 'Fatia da minhoca: por fora a cutícula e as duas camadas de músculo; no centro, o celoma com o intestino, os vasos e os nefrídios.',
    text: 'O celoma cheio de líquido trabalha como esqueleto. O músculo circular aperta e o corpo se alonga. O longitudinal encurta e o corpo engrossa.',
    detail: 'A respiração é pela pele úmida, e a hemoglobina corre dentro de vasos fechados. As cerdas prendem o corpo na terra. Ao cavar, a minhoca areja o solo.',
    paint: plate([{ at: [.30, .67], radius: .08, tone: 'agua' }], [], undefined, amount => ({ intestino: { scale: stage(amount, .85, 1), solid: true }, vasos: show()(amount), nefridios: show()(amount) })),
    predict: { question: 'Por que a minhoca morre se a pele seca?', options: ['Ela respira pela pele úmida', 'A pele guarda o alimento'], right: 0, why: 'O oxigênio precisa se dissolver na umidade para atravessar a pele.' },
  },
], true);

export const arthropodsBiology = anatomyChapter('embriologia', 'Artrópodes: insetos, crustáceos e miriápodes', 'Exoesqueleto', 'os artrópodes', [
  {
    art: cellArt('gafanhoto'), rail: 'Insetos', title: ['Três partes,', 'seis patas.'], number: '3 pares', unit: 'Todos presos ao tórax',
    label: 'Tórax', action: 'Ver crustáceo e lacraia', anchor: [.38, .40],
    marks: [
      { at: [.07, .11], to: [.03, .40], text: 'Um par de antenas' },
      { at: [.235, .35], to: [.14, .72], text: 'Olho composto' },
      { at: [.38, .30], to: [.42, .02], text: 'Tórax' },
      { at: [.80, .31], to: [.92, .06], text: 'Asa' },
      { at: [.70, .47], to: [.62, .97], text: 'Abdome' },
      { at: [.55, .44], to: [.56, .72], text: 'Fêmur do salto' },
    ],
    diagram: 'Gafanhoto de lado. A cabeça, o tórax e o abdome se separam; patas e asas saem do tórax.',
    text: 'O inseto tem cabeça, tórax e abdome, um par de antenas e três pares de patas. As patas e as asas saem sempre do tórax.',
    detail: 'O ar entra por furos no abdome e chega às células por traqueias, sem depender do sangue. O exoesqueleto de quitina não cresce: por isso o animal troca de casca, na ecdise.',
    paint: plate([{ at: [.38, .40], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ cabeca: slide(-.03)(amount), torax: slide(0)(amount), abdome: slide(.03)(amount), asas: slide(.02, -.06)(amount) })),
    predict: { question: 'Um animal com quatro pares de patas pode ser inseto?', options: ['Não', 'Sim, se tiver asas'], right: 0, why: 'Inseto tem três pares. Quatro pares indicam um aracnídeo.' },
  },
  {
    art: cellArt('lagostim-lacraia'), rail: 'Crustáceos e miriápodes', title: ['Conte', 'as antenas.'], number: '2 pares · 1 par', unit: 'Antenas do lagostim e da lacraia',
    label: 'Cefalotórax', action: 'Ver a metamorfose', anchor: [.225, .42],
    marks: [
      { at: [.27, .17], to: [.44, .03], text: 'Antena curta' },
      { at: [.04, .30], to: [.02, .58], text: 'Antena longa' },
      { at: [.24, .42], to: [.45, .34], text: 'Cefalotórax' },
      { at: [.24, .70], to: [.44, .74], text: 'Abdome' },
      { at: [.66, .14], to: [.94, .05], text: 'Garra de veneno' },
      { at: [.92, .55], to: [.94, .82], text: 'Um par por anel' },
    ],
    diagram: 'Lagostim e lacraia vistos de cima. O lagostim tem dois pares de antenas; a lacraia, um par de patas em cada segmento.',
    text: 'Crustáceos têm dois pares de antenas, cefalotórax e brânquias. Nos miriápodes, o tronco repete segmentos com patas: um par em cada na lacraia, dois no piolho-de-cobra.',
    detail: 'A lacraia caça e injeta veneno com o primeiro par de patas, que virou garra. O piolho-de-cobra come restos de plantas e se enrola quando é tocado.',
    paint: plate([{ at: [.225, .42], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ lagostim: slide(.06)(amount), lacraia: slide(-.06)(amount) })),
    predict: { question: 'Que grupo tem dois pares de antenas?', options: ['Crustáceos', 'Insetos'], right: 0, why: 'Insetos e miriápodes têm um par. Aracnídeos não têm nenhum.' },
  },
  {
    art: cellArt('metamorfose'), rail: 'Metamorfose', title: ['O corpo', 'se refaz.'], number: 'Holometábolo', unit: 'Metamorfose completa',
    label: 'Pupa', anchor: [.415, .50],
    marks: [
      { at: [.17, .42], to: [.12, .84], text: 'Larva' },
      { at: [.415, .60], to: [.41, .98], text: 'Pupa' },
      { at: [.77, .75], to: [.88, .99], text: 'Adulto' },
    ],
    diagram: 'Lagarta sobre a folha, crisálida pendurada no galho e borboleta de asas abertas.',
    text: 'Na metamorfose completa, a larva come e cresce, a pupa refaz o corpo e o adulto sai com asas. Larva e adulto comem coisas diferentes e não competem.',
    detail: 'O gafanhoto é hemimetábolo: a ninfa já lembra o adulto e não há pupa. A traça-dos-livros é ametábola: só cresce. A ecdisona dispara as mudas.',
    paint: plate([{ at: [.415, .50], radius: .08, tone: 'verde' }], [], undefined, amount => ({ lagarta: show(.6)(amount), pupa: show()(amount), adulto: { opacity: stage(amount, 0, 1), scale: stage(amount, .7, 1), solid: true } })),
    predict: { question: 'Que fase só existe na metamorfose completa?', options: ['A pupa', 'A ninfa'], right: 0, why: 'A ninfa é a fase jovem dos hemimetábolos, que não formam pupa.' },
  },
], true);

export const arachnidsBiology = anatomyChapter('embriologia', 'Artrópodes: aracnídeos', 'Quelicerados', 'a aranha e seus órgãos', [
  {
    art: cellArt('aranha'), rail: 'Quelicerados', title: ['Oito patas,', 'sem antenas.'], number: '4 pares', unit: 'Patas de andar',
    label: 'Quelíceras', action: 'Ver a respiração', anchor: [.50, .28],
    marks: [
      { at: [.525, .27], to: [.54, .02], text: 'Quelícera' },
      { at: [.41, .24], to: [.30, .02], text: 'Pedipalpo' },
      { at: [.54, .42], to: [.97, .44], text: 'Cefalotórax' },
      { at: [.55, .74], to: [.90, .92], text: 'Abdome' },
      { at: [.53, .915], to: [.32, .98], text: 'Fiandeiras' },
    ],
    diagram: 'Aranha vista de cima. Na frente estão as quelíceras escuras e os pedipalpos; quatro pares de patas saem do cefalotórax.',
    text: 'O aracnídeo tem cefalotórax e abdome, quatro pares de patas e nenhuma antena. O primeiro par de apêndices, as quelíceras, injeta veneno. O segundo são os pedipalpos.',
    detail: 'No escorpião, os pedipalpos viram pinças e o veneno está na cauda. A digestão da aranha começa fora do corpo: ela injeta enzimas na presa e suga o líquido.',
    paint: plate([{ at: [.50, .28], radius: .06, tone: 'ouro' }], [], undefined, amount => ({ patas: { scale: stage(amount, .92, 1), solid: true }, abdome: slide(0, .03)(amount), queliceras: slide(0, -.03)(amount), pedipalpos: slide(0, -.02)(amount) })),
    predict: { question: 'Que apêndice da aranha injeta veneno?', options: ['A quelícera', 'O pedipalpo'], right: 0, why: 'O pedipalpo apalpa e segura. A quelícera perfura.' },
  },
  {
    art: cellArt('pulmao-foliaceo'), rail: 'Respiração', title: ['Um livro', 'de ar.'], number: 'Pulmão foliáceo', unit: 'Também chamado filotraqueia',
    label: 'Lâminas', action: 'Rever o corpo', anchor: [.45, .44],
    marks: [
      { at: [.45, .34], to: [.40, .02], text: 'Lâmina' },
      { at: [.07, .40], to: [.03, .98], text: 'Hemolinfa' },
      { at: [.75, .46], to: [.90, .10], text: 'Câmara de ar' },
      { at: [.76, .80], to: [.80, .99], text: 'Entrada de ar' },
    ],
    diagram: 'Pulmão foliáceo em corte: lâminas empilhadas numa câmara cheia de ar, com a hemolinfa azul correndo dentro de cada uma.',
    text: 'As lâminas se empilham como páginas. O ar passa entre elas, e a hemolinfa corre por dentro. Muitas lâminas finas dão uma grande área de troca.',
    detail: 'A hemolinfa da aranha tem hemocianina, com cobre no lugar do ferro, e fica azulada com oxigênio. Muitas espécies têm também traqueias.',
    paint: plate([{ at: [.45, .44], radius: .17, tone: 'agua' }], [{ path: [[.80, 1.00], [.77, .69], [.74, .30], [.30, .43]], tone: 'agua' }], undefined, amount => ({ laminas: slide(.08)(amount) })),
    predict: { question: 'Qual a vantagem de tantas lâminas finas?', options: ['Mais área de troca de gases', 'Mais espaço para guardar seda'], right: 0, why: 'Dobrar e empilhar é a saída de pulmões, brânquias e intestinos para ganhar superfície.' },
  },
], true);

export const echinodermsBiology = anatomyChapter('embriologia', 'Equinodermos', 'Simetria', 'a estrela-do-mar aberta', [
  {
    art: cellArt('estrela-canais'), rail: 'Canais', title: ['Uma rede', 'de água.'], number: '5 canais radiais', unit: 'Um para cada braço',
    label: 'Canal circular', action: 'Ver o pé por dentro', anchor: [.50, .66],
    marks: [
      { at: [.40, .44], to: [.24, .18], text: 'Madreporito' },
      { at: [.44, .63], to: [.14, .70], text: 'Canal circular' },
      { at: [.22, .47], to: [.02, .60], text: 'Canal radial' },
      { at: [.515, .33], to: [.70, .10], text: 'Glândula digestiva' },
      { at: [.68, .49], to: [.94, .62], text: 'Gônada' },
      { at: [.50, .56], to: [.50, .99], text: 'Estômago' },
    ],
    diagram: 'Estrela-do-mar aberta por cima. O anel azul em volta do estômago manda um canal para cada braço, com pequenas bolsas dos lados.',
    text: 'O sistema ambulacrário é uma rede de canais com água do mar. A água entra pelo madreporito, dá a volta no anel e segue por cinco canais até os pés.',
    detail: 'Muitas estrelas viram o estômago para fora e digerem o mexilhão dentro da própria concha dele. Há só animais marinhos no filo.',
    paint: plate([{ at: [.40, .44], radius: .06, tone: 'ouro' }], [{ path: [[.40, .44], [.42, .85], [.60, .47], [.82, .45]], tone: 'agua' }, { path: [[.42, .54], [.35, .48], [.27, .46], [.18, .45]], tone: 'agua' }], undefined, amount => ({ canais: show()(amount), orgaos: show(.2)(amount) })),
    predict: { question: 'Por onde entra a água do sistema ambulacrário?', options: ['Pelo madreporito', 'Pela boca'], right: 0, why: 'O madreporito é a placa porosa clara, no dorso, fora do centro.' },
  },
  {
    art: cellArt('pe-ambulacrario'), rail: 'Pé ambulacrário', title: ['A bolsa', 'estica o pé.'], number: 'Hidráulico', unit: 'Move-se por pressão de água',
    label: 'Ventosa presa', action: 'Ver a larva', anchor: [.795, .75],
    marks: [
      { at: [.18, .16], to: [.04, .02], text: 'Ampola cheia' },
      { at: [.795, .20], to: [.90, .04], text: 'Ampola vazia' },
      { at: [.65, .26], to: [.62, .02], text: 'Canal radial' },
      { at: [.50, .50], to: [.32, .62], text: 'Pé' },
      { at: [.795, .75], to: [.62, .70], text: 'Ventosa' },
      { at: [.40, .80], to: [.20, .98], text: 'Rocha' },
    ],
    diagram: 'Três pés em corte. À esquerda, a ampola cheia e o pé curto. À direita, a ampola contraída e o pé longo, com a ventosa na rocha.',
    text: 'Cada pé tem uma bolsa em cima, a ampola. Quando ela se contrai, a água desce e o pé se alonga até tocar a rocha. A ventosa gruda, e o pé encurta e puxa o corpo.',
    detail: 'Um pé faz pouca força, mas são centenas. Juntos, cansam o músculo do mexilhão e abrem a concha.',
    paint: plate([{ at: [.795, .75], radius: .05, tone: 'ouro' }], [{ path: [[.795, .20], [.795, .40], [.795, .60], [.795, .74]], tone: 'agua' }], undefined, amount => ({ curto: show(.5)(amount), medio: { opacity: stage(amount, 0, 1), dy: stage(amount, -.10, 0), solid: true }, longo: { opacity: stage(amount, 0, 1), dy: stage(amount, -.22, 0), solid: true } })),
    predict: { question: 'O que faz o pé se alongar?', options: ['A ampola empurra água para ele', 'Um osso interno cresce'], right: 0, why: 'A água não se comprime: sai da ampola e estica o pé.' },
  },
  {
    art: cellArt('larva-estrela'), rail: 'Simetria', title: ['Dois lados,', 'cinco raios.'], number: 'Bilateral → 5 raios', unit: 'Larva e adulto',
    label: 'Larva bilateral', anchor: [.24, .55],
    marks: [
      { at: [.24, .35], to: [.10, .06], text: 'Larva bilateral' },
      { at: [.36, .70], to: [.44, .96], text: 'Faixa de cílios' },
      { at: [.24, .69], to: [.08, .98], text: 'Estômago' },
      { at: [.70, .30], to: [.86, .08], text: 'Adulto de cinco raios' },
      { at: [.675, .495], to: [.50, .16], text: 'Madreporito' },
    ],
    diagram: 'À esquerda, a larva transparente, igual dos dois lados, com faixas de cílios. À direita, a estrela adulta de cinco braços.',
    text: 'A larva nada e tem dois lados iguais, como nós. Só o adulto, preso ao fundo, tem cinco raios. A simetria radial veio depois, na evolução do grupo.',
    detail: 'Equinodermos são deuterostômios e têm esqueleto interno, vindo da mesoderme. Por isso são parentes mais próximos dos cordados do que os insetos ou os moluscos.',
    paint: plate([{ at: [.24, .55], radius: .14, tone: 'agua' }], [], undefined, amount => ({ larva: slide(.05)(amount), adulto: { opacity: stage(amount, 0, 1), scale: stage(amount, .6, 1), solid: true } })),
    predict: { question: 'O que aproxima a estrela-do-mar dos cordados?', options: ['O desenvolvimento deuterostômio', 'A simetria de cinco raios'], right: 0, why: 'Nos dois grupos, o blastóporo dá origem ao ânus. A simetria radial é só dos equinodermos adultos.' },
  },
], true);
