import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Fungos, algas e plantas em escultura. Os ciclos de vida se perdem quando o
 * desenho só mostra a planta grande; aqui a fase pequena ganha a mesma escala
 * da outra, e o lugar da meiose fica à vista.
 */
const show = (from = 0) => (amount: number) => ({ opacity: stage(amount, from, 1), solid: true });
const slide = (dx: number, dy = 0) => (amount: number) => ({ dx: stage(amount, dx, 0), dy: stage(amount, dy, 0), solid: true });
const arrive = (dx: number, dy = 0) => (amount: number) => ({ ...slide(dx, dy)(amount), opacity: stage(amount, 0, 1) });

export const fungiBiology = anatomyChapter('embriologia', 'Fungos', 'Micélio', 'o fungo em corte', [
  {
    art: cellArt('cogumelo-corte'), rail: 'Corpo', title: ['O fungo', 'mora embaixo.'], number: 'Micélio', unit: 'O corpo de verdade',
    label: 'Micélio', action: 'Ver os esporos', anchor: [.52, .76],
    marks: [
      { at: [.33, .19], to: [.12, .06], text: 'Chapéu' },
      { at: [.38, .30], to: [.06, .36], text: 'Lamelas' },
      { at: [.51, .46], to: [.22, .54], text: 'Pé' },
      { at: [.70, .38], to: [.90, .30], text: 'Esporos' },
      { at: [.44, .82], to: [.30, .98], text: 'Hifas' },
    ],
    diagram: 'Cogumelo aberto sobre o solo cortado. As lamelas ficam sob o chapéu; as hifas brancas se espalham pela terra.',
    text: 'O cogumelo é só a parte que se reproduz. O corpo do fungo é o micélio, uma rede de fios finos, as hifas, espalhada pelo solo.',
    detail: 'O fungo não faz fotossíntese nem engole alimento. Ele solta enzimas, digere fora do corpo e absorve o resultado. A parede das hifas é de quitina, e a reserva é o glicogênio, como nos animais.',
    paint: plate([{ at: [.52, .76], radius: .14, tone: 'ouro' }], [], undefined, amount => ({ micelio: show()(amount), esporos: arrive(-.03, -.08)(amount) })),
    predict: { question: 'Arrancar o cogumelo mata o fungo?', options: ['Não, o micélio continua no solo', 'Sim, o cogumelo é o corpo todo'], right: 0, why: 'É como colher uma fruta: a parte que cresce e se alimenta ficou embaixo.' },
  },
  {
    art: cellArt('basidio'), rail: 'Basídio', title: ['Um basídio,', 'quatro esporos.'], number: 'n + n → 2n → n', unit: 'Fusão dos núcleos e meiose',
    label: 'Basídio', action: 'Ver a micorriza', anchor: [.545, .52],
    marks: [
      { at: [.17, .53], to: [.10, .28], text: 'Núcleo 2n' },
      { at: [.74, .54], to: [.94, .38], text: 'Quatro núcleos n' },
      { at: [.55, .27], to: [.48, .03], text: 'Esporos' },
      { at: [.43, .62], to: [.40, .98], text: 'Célula estéril' },
      { at: [.80, .84], to: [.84, .99], text: 'Hifas' },
    ],
    diagram: 'Superfície de uma lamela ampliada. Da esquerda para a direita: basídio com um núcleo, dois já com esporos e um com quatro núcleos.',
    text: 'Na lamela ficam os basídios. Em cada um, dois núcleos se fundem, sofrem meiose e formam quatro esporos na ponta. O vento os leva.',
    detail: 'O grupo tem o nome da célula que forma os esporos: basidiomicetos em basídios, ascomicetos dentro de ascos. A levedura do pão é um ascomiceto e também se divide por brotamento.',
    paint: plate([{ at: [.545, .52], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ basidios: show(.4)(amount), soltos: arrive(0, .14)(amount) })),
    predict: { question: 'Onde ocorre a meiose do cogumelo?', options: ['Nos basídios', 'Nas hifas do solo'], right: 0, why: 'O núcleo diploide só existe no basídio, e por pouco tempo.' },
  },
  {
    art: cellArt('micorriza'), rail: 'Micorriza', title: ['A raiz', 'ganha fios.'], number: 'Mutualismo', unit: 'Açúcar por água e fósforo',
    label: 'Hifas na raiz', anchor: [.50, .24],
    marks: [
      { at: [.24, .13], to: [.12, .00], text: 'Hifa no solo' },
      { at: [.60, .235], to: [.90, .10], text: 'Manto de hifas' },
      { at: [.32, .40], to: [.03, .40], text: 'Célula da raiz' },
      { at: [.88, .495], to: [.98, .40], text: 'Xilema' },
      { at: [.88, .55], to: [.98, .66], text: 'Floema' },
    ],
    diagram: 'Raiz cortada ao comprido, envolvida por hifas douradas. Elas entram entre as células e se ramificam no solo.',
    text: 'As hifas envolvem a raiz e avançam pelo solo muito além dela. Trazem água e fósforo. Em troca, a planta dá açúcar ao fungo.',
    detail: 'A maioria das plantas terrestres tem micorriza. O líquen é outra parceria: um fungo com uma alga ou cianobactéria. Sensível à poluição, ele serve de indicador da qualidade do ar.',
    paint: plate([{ at: [.50, .24], radius: .12, tone: 'ouro' }], [{ path: [[.24, .06], [.26, .20], [.27, .34], [.28, .48]], tone: 'agua' }, { path: [[.72, .55], [.70, .68], [.72, .78], [.74, .90]], tone: 'ouro' }], undefined, amount => ({ hifas: show()(amount) })),
    predict: { question: 'O que o fungo recebe da planta?', options: ['Açúcar', 'Fósforo'], right: 0, why: 'O fungo não faz fotossíntese. O fósforo vai no sentido contrário, para a planta.' },
  },
], true);

export const algaeBiology = anatomyChapter('embriologia', 'Algas', 'Talo', 'as algas', [
  {
    art: cellArt('fitoplancton'), rail: 'Fitoplâncton', title: ['Uma caixa', 'de vidro.'], number: '~50%', unit: 'Da fotossíntese do planeta',
    label: 'Diatomácea', action: 'Ver a alga parda', anchor: [.22, .47],
    marks: [
      { at: [.18, .28], to: [.08, .10], text: 'Tampa de sílica' },
      { at: [.36, .47], to: [.48, .36], text: 'Cloroplasto' },
      { at: [.24, .45], to: [.05, .84], text: 'Núcleo' },
      { at: [.82, .30], to: [.94, .10], text: 'Dinoflagelado' },
      { at: [.76, .84], to: [.62, .97], text: 'Flagelo' },
    ],
    diagram: 'Diatomácea aberta em duas metades, como uma placa de vidro com tampa, ao lado de um dinoflagelado com placas e flagelos.',
    text: 'O fitoplâncton faz cerca de metade da fotossíntese da Terra e sustenta a vida no mar. A diatomácea vive numa caixa de sílica; o dinoflagelado, sob placas de celulose.',
    detail: 'Quando certos dinoflagelados se multiplicam demais, surge a maré vermelha, com toxinas que se acumulam em mexilhões. As carapaças de diatomáceas mortas formam o diatomito, usado em filtros.',
    paint: plate([{ at: [.22, .47], radius: .12, tone: 'ouro' }], [], undefined, amount => ({ tampa: slide(0, .08)(amount), caixa: slide(0, -.08)(amount), dentro: { opacity: stage(amount, .2, 1), solid: true }, dino: slide(-.03)(amount) })),
    predict: { question: 'De onde vem boa parte do oxigênio que respiramos?', options: ['Do fitoplâncton marinho', 'Dos peixes do mar'], right: 0, why: 'São microscópicas, mas ocupam a superfície de todos os oceanos.' },
  },
  {
    art: cellArt('alga-parda'), rail: 'Talo', title: ['Só parece', 'uma planta.'], number: 'Talo', unit: 'Sem raiz, caule, folha ou vasos',
    label: 'Flutuadores', action: 'Rever o fitoplâncton', anchor: [.20, .65],
    marks: [
      { at: [.62, .30], to: [.88, .14], text: 'Lâmina' },
      { at: [.46, .20], to: [.18, .08], text: 'Flutuador' },
      { at: [.20, .66], to: [.05, .80], text: 'Flutuador aberto' },
      { at: [.48, .60], to: [.90, .58], text: 'Haste' },
      { at: [.52, .80], to: [.86, .80], text: 'Apressório' },
    ],
    diagram: 'Alga parda presa a uma rocha: apressório embaixo, haste, lâminas onduladas e bolinhas cheias de gás.',
    text: 'O corpo da alga é um talo. O apressório só prende, não absorve como raiz. Os flutuadores têm gás e erguem as lâminas até a luz. A água entra por toda a superfície.',
    detail: 'A cor vem de pigmentos que completam a clorofila. Nas pardas, a fucoxantina; nas vermelhas, a ficoeritrina, que aproveita a luz azul e verde que chega ao fundo.',
    paint: plate([{ at: [.20, .65], radius: .08, tone: 'ouro' }], [], undefined, amount => ({ laminas: { opacity: stage(amount, .3, 1), solid: true }, flutuador: arrive(.08)(amount) })),
    predict: { question: 'Qual a função do apressório?', options: ['Prender a alga à rocha', 'Absorver água e sais'], right: 0, why: 'Sem vasos, a alga absorve por toda a superfície. O apressório é só a âncora.' },
  },
], true);

export const lifeCyclesBiology = anatomyChapter('embriologia', 'Ciclos de vida', 'Alternância de gerações', 'o ciclo da samambaia', [
  {
    art: cellArt('soro-corte'), rail: 'Esporófito', title: ['A meiose', 'faz esporos.'], number: '2n → n', unit: 'Meiose no esporângio',
    label: 'Esporângio', action: 'Ver o protalo', anchor: [.37, .49],
    marks: [
      { at: [.70, .18], to: [.78, .01], text: 'Folha em corte' },
      { at: [.49, .28], to: [.40, .01], text: 'Vaso' },
      { at: [.27, .50], to: [.04, .50], text: 'Esporângio' },
      { at: [.22, .60], to: [.08, .82], text: 'Indúsio' },
      { at: [.69, .67], to: [.55, .97], text: 'Esporângio aberto' },
      { at: [.82, .77], to: [.94, .97], text: 'Esporos n' },
    ],
    diagram: 'Soro em corte, embaixo da folha: esporângios cheios de esporos sob uma capa. Um deles se abriu e lança os esporos.',
    text: 'A samambaia grande é o esporófito, diploide. As manchas marrons sob a folha são os soros, cheios de esporângios. Neles, a meiose forma esporos haploides.',
    detail: 'O anel grosso em volta do esporângio seca, abre e volta de repente, como uma catapulta. O esporo não se une a outro: cresce sozinho, por mitose.',
    paint: plate([{ at: [.37, .49], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ indusio: slide(0, .04)(amount), esporangios: show(.2)(amount), esporos: arrive(-.10, -.08)(amount) })),
    predict: { question: 'Nas plantas, a meiose produz o quê?', options: ['Esporos', 'Gametas'], right: 0, why: 'Em nós, ela produz gametas. Nas plantas, os gametas vêm depois, por mitose.' },
  },
  {
    art: cellArt('protalo'), rail: 'Gametófito', title: ['Um coração', 'de células.'], number: 'n + n → 2n', unit: 'Fecundação no protalo',
    label: 'Arquegônios', action: 'Rever o soro', anchor: [.50, .49],
    marks: [
      { at: [.45, .465], to: [.10, .30], text: 'Arquegônio' },
      { at: [.36, .59], to: [.06, .72], text: 'Anterídio' },
      { at: [.76, .44], to: [.94, .24], text: 'Protalo n' },
      { at: [.52, .20], to: [.84, .08], text: 'Novo esporófito 2n' },
      { at: [.42, .85], to: [.18, .97], text: 'Rizoides' },
    ],
    diagram: 'Protalo visto por baixo, com arquegônios rosados perto do entalhe, anterídios amarelos perto dos rizoides e uma folha nova saindo.',
    text: 'O esporo vira o protalo, o gametófito, menor que uma unha. Os anterídios soltam anterozoides, que nadam até a oosfera, no arquegônio. O zigoto cresce ali mesmo.',
    detail: 'O protalo já é haploide e faz gametas por mitose. Do musgo à flor, o gametófito encolhe: domina no musgo, é livre e pequeno na samambaia e vive dentro da flor nas angiospermas.',
    paint: plate([{ at: [.50, .49], radius: .10, tone: 'coral' }], [{ path: [[.46, .68], [.49, .62], [.50, .56], [.50, .50]], tone: 'agua' }], undefined, amount => ({ anteridios: show()(amount), arquegonios: show()(amount), esporofito: arrive(0, .08)(amount) })),
    predict: { question: 'Por que a samambaia precisa de água para se reproduzir?', options: ['O anterozoide nada até a oosfera', 'O esporo só voa na chuva'], right: 0, why: 'O gameta masculino tem flagelos e depende de uma película de água.' },
  },
], true);

export const bryophytesPteridophytesBiology = anatomyChapter('embriologia', 'Plantas terrestres I: briófitas e pteridófitas', 'Conquista da terra', 'o musgo e a samambaia', [
  {
    art: cellArt('musgo'), rail: 'Briófitas', title: ['Sem vasos,', 'pouca altura.'], number: 'n dominante', unit: 'O verde é o gametófito',
    label: 'Cápsula aberta', action: 'Ver a samambaia', anchor: [.665, .22],
    marks: [
      { at: [.37, .60], to: [.06, .44], text: 'Gametófito n' },
      { at: [.35, .40], to: [.14, .24], text: 'Esporófito 2n' },
      { at: [.665, .22], to: [.92, .32], text: 'Cápsula' },
      { at: [.76, .10], to: [.94, .08], text: 'Esporos' },
      { at: [.55, .89], to: [.70, .99], text: 'Rizoides' },
    ],
    diagram: 'Tapete de musgo verde com três hastes finas. Uma das cápsulas está aberta e solta esporos.',
    text: 'O musgo não tem xilema nem floema. A água passa de célula a célula, devagar, e por isso ele não cresce muito. O tapete verde é o gametófito.',
    detail: 'O esporófito é a haste com a cápsula. Ele depende do gametófito para se alimentar e forma os esporos por meiose. Os rizoides prendem a planta, mas não são raízes.',
    paint: plate([{ at: [.665, .22], radius: .08, tone: 'ouro' }], [], undefined, amount => ({ esporofito: arrive(0, .16)(amount), esporos: arrive(-.06, .06)(amount) })),
    predict: { question: 'Por que não existe musgo do tamanho de uma árvore?', options: ['Ele não tem vasos condutores', 'Ele não faz fotossíntese'], right: 0, why: 'Sem xilema, a água não chegaria ao alto.' },
  },
  {
    art: cellArt('samambaia'), rail: 'Pteridófitas', title: ['Com vasos,', 'mais altura.'], number: '2n dominante', unit: 'O verde é o esporófito',
    label: 'Vasos', action: 'Rever o musgo', anchor: [.73, .74],
    marks: [
      { at: [.52, .20], to: [.78, .04], text: 'Folha' },
      { at: [.55, .52], to: [.94, .62], text: 'Folha jovem enrolada' },
      { at: [.73, .74], to: [.95, .82], text: 'Xilema' },
      { at: [.25, .75], to: [.04, .66], text: 'Rizoma' },
      { at: [.38, .90], to: [.10, .97], text: 'Raiz' },
    ],
    diagram: 'Samambaia inteira: folhas divididas, folhas jovens enroladas, caule deitado com vasos no corte e raízes embaixo.',
    text: 'A samambaia tem raiz, caule e folha de verdade, com xilema e floema. A lignina dos vasos também sustenta o corpo. A planta que se vê é o esporófito.',
    detail: 'O caule é o rizoma, quase sempre deitado sob a terra. As pteridófitas formaram florestas no Carbonífero, e parte delas virou carvão mineral. Ainda dependem de água para fecundar.',
    paint: plate([{ at: [.73, .74], radius: .08, tone: 'coral' }], [{ path: [[.38, .92], [.49, .67], [.49, .42], [.53, .12]], tone: 'agua' }], undefined, amount => ({ frondes: { opacity: stage(amount, .2, 1), scale: stage(amount, .9, 1), solid: true }, baculo: arrive(0, .08)(amount) })),
    predict: { question: 'O que a samambaia tem e o musgo não?', options: ['Vasos condutores', 'Clorofila'], right: 0, why: 'Os dois são verdes. O xilema e o floema surgem nas pteridófitas.' },
  },
], true);

export const seedPlantsBiology = anatomyChapter('embriologia', 'Plantas terrestres II: gimnospermas e angiospermas', 'Semente', 'a pinha, a flor e o fruto', [
  {
    art: cellArt('pinha-corte'), rail: 'Gimnospermas', title: ['A semente', 'fica exposta.'], number: 'Sem fruto', unit: 'Semente nua',
    label: 'Semente', action: 'Ver a flor', anchor: [.90, .56],
    marks: [
      { at: [.65, .34], to: [.72, .06], text: 'Escama' },
      { at: [.44, .37], to: [.30, .08], text: 'Semente na escama' },
      { at: [.14, .26], to: [.03, .10], text: 'Grão de pólen' },
      { at: [.90, .24], to: [.96, .06], text: 'Asa' },
      { at: [.895, .56], to: [.76, .80], text: 'Embrião' },
      { at: [.94, .60], to: [.96, .82], text: 'Reserva' },
    ],
    diagram: 'Pinha cortada ao meio, com sementes sobre as escamas. À direita, uma semente ampliada, com asa, reserva e embrião.',
    text: 'O vento leva o pólen até a pinha feminina, e o tubo polínico entrega o gameta. A água deixou de ser caminho. A semente se forma sobre a escama, sem fruto.',
    detail: 'As bolsas de ar ajudam o pólen do pinheiro a flutuar. O pinhão da araucária é semente, não fruto. A semente guarda o embrião com alimento e espera a hora certa.',
    paint: plate([{ at: [.90, .56], radius: .10, tone: 'ouro' }], [{ path: [[.16, .13], [.26, .18], [.36, .28], [.44, .37]], tone: 'ouro' }], undefined, amount => ({ polen: arrive(-.06, -.04)(amount), semente: arrive(-.14, -.06)(amount) })),
    predict: { question: 'O que a gimnosperma tem de novo em relação à samambaia?', options: ['Pólen e semente', 'Flor e fruto'], right: 0, why: 'Flor e fruto só aparecem nas angiospermas.' },
  },
  {
    art: cellArt('flor-corte'), rail: 'Flor', title: ['Duas uniões', 'num óvulo.'], number: '2n + 3n', unit: 'Zigoto e endosperma',
    label: 'Óvulo', action: 'Ver o fruto', anchor: [.495, .62],
    marks: [
      { at: [.26, .28], to: [.04, .10], text: 'Antera' },
      { at: [.50, .215], to: [.36, .01], text: 'Estigma' },
      { at: [.50, .42], to: [.94, .22], text: 'Tubo polínico' },
      { at: [.53, .61], to: [.95, .52], text: 'Óvulo' },
      { at: [.41, .60], to: [.03, .58], text: 'Ovário' },
      { at: [.30, .70], to: [.06, .88], text: 'Sépala' },
    ],
    diagram: 'Flor cortada ao meio. O tubo polínico desce do estigma até o óvulo, dentro do ovário.',
    text: 'O grão de pólen cai no estigma e cresce um tubo até o óvulo. Ele leva dois gametas: um forma o zigoto; o outro se une a dois núcleos e forma o endosperma, 3n.',
    detail: 'O endosperma é a reserva da semente: é ele a parte branca do arroz e do trigo. Cor, cheiro e néctar pagam o serviço de abelhas, aves e morcegos.',
    paint: plate([{ at: [.495, .62], radius: .07, tone: 'coral' }], [{ path: [[.50, .20], [.50, .34], [.495, .48], [.495, .59]], tone: 'ouro' }], undefined, amount => ({ petalas: { scale: stage(amount, .85, 1), solid: true }, estames: slide(0, .03)(amount), tubo: show()(amount) })),
    predict: { question: 'O endosperma do milho tem quantos conjuntos de cromossomos?', options: ['3', '2'], right: 0, why: 'Um gameta masculino n se une a dois núcleos polares, cada um n.' },
  },
  {
    art: cellArt('fruto-corte'), rail: 'Fruto', title: ['O ovário', 'vira fruto.'], number: 'Fruto', unit: 'Exclusivo das angiospermas',
    label: 'Semente', anchor: [.43, .60],
    marks: [
      { at: [.15, .60], to: [.04, .20], text: 'Mesocarpo' },
      { at: [.30, .60], to: [.02, .92], text: 'Endocarpo duro' },
      { at: [.80, .45], to: [.96, .36], text: 'Epicarpo' },
      { at: [.44, .63], to: [.94, .90], text: 'Semente' },
      { at: [.43, .505], to: [.92, .62], text: 'Embrião' },
    ],
    diagram: 'Pêssego cortado ao meio: casca, polpa, caroço e, dentro do caroço, a semente.',
    text: 'Depois da fecundação, o óvulo vira semente e a parede do ovário vira fruto. No pêssego, ela tem três camadas: casca, polpa e caroço. A semente está dentro do caroço.',
    detail: 'O fruto protege e espalha a semente. Quem come a polpa a carrega longe. Na maçã e no caju, a parte suculenta não vem do ovário: são pseudofrutos.',
    paint: plate([{ at: [.43, .60], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ caroco: { scale: stage(amount, .85, 1), solid: true }, semente: show()(amount), folha: slide(0, -.02)(amount) })),
    predict: { question: 'O caroço do pêssego é a semente?', options: ['Não, a semente está dentro dele', 'Sim, é a própria semente'], right: 0, why: 'O caroço é o endocarpo endurecido, parte do fruto.' },
  },
], true);

export const plantHormonesBiology = anatomyChapter('embriologia', 'Fisiologia vegetal: hormônios vegetais', 'Hormônios', 'os hormônios em ação', [
  {
    art: cellArt('fototropismo'), rail: 'Auxina', title: ['A sombra', 'cresce mais.'], number: 'Fototropismo', unit: 'O caule se curva para a luz',
    label: 'Lado sombreado', action: 'Ver o etileno', anchor: [.555, .42],
    marks: [
      { at: [.25, .40], to: [.06, .30], text: 'Luz por igual' },
      { at: [.53, .52], to: [.42, .30], text: 'Células longas' },
      { at: [.68, .52], to: [.90, .60], text: 'Células curtas' },
      { at: [.60, .30], to: [.52, .06], text: 'Auxina' },
      { at: [.73, .26], to: [.92, .08], text: 'Ápice' },
    ],
    diagram: 'Dois caules em corte. No reto, os pontos laranja de auxina estão espalhados. No curvo, estão no lado longe da luz, onde as células são mais longas.',
    text: 'O ápice produz auxina, que desce pelo caule. Com luz de um lado só, ela vai para o lado escuro. Ali as células se alongam mais, e o caule se curva para a luz.',
    detail: 'A mesma dose que alonga o caule freia a raiz. A auxina do ápice também segura as gemas laterais; a poda tira esse freio, e a planta ramifica.',
    paint: plate([{ at: [.555, .42], radius: .10, tone: 'ouro' }], [{ path: [[1, .10], [.94, .16], [.86, .24], [.76, .32]], tone: 'ouro' }], undefined, amount => ({ reta: show(.5)(amount), curva: show()(amount) })),
    predict: { question: 'Se o ápice for cortado, o caule ainda se curva para a luz?', options: ['Não, falta a fonte de auxina', 'Sim, a raiz assume'], right: 0, why: 'É no ápice que a planta percebe a luz e produz a auxina.' },
  },
  {
    art: cellArt('etileno-frutos'), rail: 'Etileno', title: ['Um gás', 'amadurece.'], number: 'C₂H₄', unit: 'Etileno, um hormônio no ar',
    label: 'Etileno', action: 'Ver o ácido abscísico', anchor: [.605, .11],
    marks: [
      { at: [.17, .54], to: [.10, .98], text: 'Verde' },
      { at: [.62, .60], to: [.56, .99], text: 'Amadurecendo' },
      { at: [.86, .56], to: [.92, .99], text: 'Maduro' },
      { at: [.375, .11], to: [.24, .02], text: 'Etileno' },
    ],
    diagram: 'Quatro tomates, do verde ao maduro, com moléculas de etileno no ar entre eles.',
    text: 'O etileno é um gás. O fruto maduro o solta, e os vizinhos amadurecem também e soltam mais. Por isso se embrulha a banana verde em jornal: o gás fica preso.',
    detail: 'A clorofila some, o amido vira açúcar e a parede das células amolece. O frio e a retirada do gás atrasam o processo no transporte. O etileno também ajuda as folhas a cair.',
    paint: plate([{ at: [.605, .11], radius: .05, tone: 'agua' }], [], undefined, amount => ({ f0: { solid: true }, f1: show(.1)(amount), f2: show(.05)(amount), f3: show()(amount), gas: arrive(.08)(amount) })),
    predict: { question: 'Por que uma fruta madura apressa as outras na fruteira?', options: ['Ela solta etileno no ar', 'Ela esquenta as vizinhas'], right: 0, why: 'O hormônio é um gás e passa de um fruto para outro.' },
  },
  {
    art: cellArt('estomato-fechado'), rail: 'Ácido abscísico', title: ['Na seca,', 'fecha a porta.'], number: 'ABA', unit: 'O hormônio do estresse',
    label: 'Estômato fechado', anchor: [.50, .50],
    diagram: 'Estômato fechado: as duas células-guarda murcharam e a abertura entre elas sumiu.',
    text: 'Quando falta água, a raiz e a folha produzem ácido abscísico. As células-guarda perdem potássio e água, murcham, e o estômato se fecha.',
    detail: 'A planta poupa água, mas deixa de captar CO₂ e cresce menos. O ABA também mantém a semente dormente. A giberelina faz o contrário: acorda a semente e alonga o caule.',
    paint: plate([{ at: [.50, .50], radius: .10, tone: 'agua' }]),
    predict: { question: 'Fechar os estômatos tem qual custo?', options: ['Entra menos CO₂', 'Entra menos luz'], right: 0, why: 'O estômato é a mesma porta para a saída de vapor e a entrada de CO₂.' },
  },
], true);
