import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Vírus, protozoários e embrião em escultura. O vírion anterior repetia a mesma
 * pintura nas duas etapas, e a gástrula não chegava ao tubo neural, que é onde
 * os folhetos ganham sentido. Cada etapa agora tem a sua cena.
 */
const fadeIn = (dx: number, dy = 0) => (amount: number) => ({ dx: stage(amount, dx, 0), dy: stage(amount, dy, 0), opacity: stage(amount, 0, 1), solid: true });

export const virusBiology = anatomyChapter('genetica', 'Vírus', 'Estrutura viral', 'o vírion em corte', [
  {
    art: cellArt('hiv-corte'), rail: 'Estrutura', title: ['Cápsula,', 'gene e chave.'], number: 'Acelular', unit: 'Sem ribossomos nem metabolismo',
    label: 'Espícula', action: 'Ver transcriptase reversa', anchor: [.93, .32],
    marks: [
      { at: [.93, .32], to: [.99, .06], text: 'Espícula' },
      { at: [.17, .34], to: [.02, .06], text: 'Envelope' },
      { at: [.22, .60], to: [.02, .90], text: 'Matriz' },
      { at: [.59, .58], to: [.98, .74], text: 'Capsídeo' },
      { at: [.46, .64], to: [.40, .99], text: 'RNA viral' },
      { at: [.58, .48], to: [.98, .92], text: 'Transcriptase reversa' },
    ],
    diagram: 'HIV aberto. Por fora, o envelope com espículas. Dentro, o capsídeo em cone guarda o RNA e as enzimas.',
    text: 'Um vírus não é célula: é material genético dentro de proteína. Alguns têm ainda um envelope, tirado da célula que os produziu. Só se multiplicam dentro de uma célula.',
    detail: 'As espículas funcionam como chave. A gp120 do HIV encaixa no receptor CD4, e por isso ele ataca linfócitos T auxiliares. Sabão desmancha o envelope de lipídios.',
    paint: plate([{ at: [.93, .32], radius: .09, tone: 'ouro' }, { at: [.13, .27], radius: .08, tone: 'ouro' }]),
    predict: { question: 'Por que antibiótico não trata gripe?', options: ['Vírus não têm as estruturas que ele ataca', 'O vírus é grande demais para ele'], right: 0, why: 'Antibióticos agem em estruturas de bactérias, como a parede e os ribossomos 70S. Vírus não têm nenhuma das duas.' },
  },
  {
    art: cellArt('transcriptase'), rail: 'Retrovírus', title: ['O RNA', 'vira DNA.'], number: 'RNA → DNA', unit: 'O caminho inverso',
    label: 'Transcriptase reversa', anchor: [.35, .24],
    marks: [
      { at: [.35, .24], to: [.24, .00], text: 'Transcriptase reversa' },
      { at: [.10, .39], to: [.04, .12], text: 'RNA viral' },
      { at: [.72, .65], to: [.78, .97], text: 'DNA novo' },
      { at: [.82, .47], to: [.92, .12], text: 'Uracila com adenina' },
    ],
    diagram: 'A transcriptase reversa, aberta na frente, percorre o RNA verde e monta sobre ele uma fita dourada de DNA.',
    text: 'Nos retrovírus, a transcriptase reversa lê o RNA e monta DNA. A integrase cola esse DNA no cromossomo da célula, que passa a fabricar vírus.',
    detail: 'A enzima erra muito e não corrige, então o vírus muda depressa. Por isso o tratamento do HIV combina remédios que bloqueiam etapas diferentes. Com carga viral indetectável, a pessoa não transmite por via sexual.',
    paint: plate([{ at: [.40, .55], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ dna: fadeIn(.04, .06)(amount), enzima: { dx: stage(amount, .10, 0), solid: true } })),
    predict: { question: 'O que faz a transcriptase reversa?', options: ['Monta DNA a partir de RNA', 'Monta proteína a partir de DNA'], right: 0, why: 'Ela inverte o sentido da transcrição: o molde é RNA e o produto é DNA.' },
  },
], true);

export const protozoaDiseasesBiology = anatomyChapter('circulatorio', 'Protozoários e protozooses', 'Protozoose', 'o parasita dentro da célula', [
  {
    art: cellArt('malaria-hemacias'), rail: 'Malária', title: ['A hemácia', 'vira abrigo.'], number: 'Plasmodium', unit: 'Picada da fêmea de Anopheles',
    label: 'Hemácia rompida', action: 'Ver Doença de Chagas', anchor: [.71, .55],
    marks: [
      { at: [.19, .53], to: [.10, .02], text: 'Parasita em anel' },
      { at: [.47, .50], to: [.42, .02], text: 'Muitos merozoítos' },
      { at: [.71, .60], to: [.66, .98], text: 'Hemácia rompida' },
      { at: [.88, .40], to: [.86, .02], text: 'Merozoítos livres' },
    ],
    diagram: 'Três momentos: o parasita em anel dentro da hemácia, a hemácia cheia de merozoítos e a célula rompida, com os merozoítos soltos.',
    text: 'O mosquito injeta o parasita, que passa pelo fígado e chega às hemácias. Lá ele se multiplica até a célula romper. Os merozoítos soltos invadem outras hemácias.',
    detail: 'As hemácias se rompem quase juntas, a cada 48 ou 72 horas, e daí vêm os acessos de febre e calafrio. O Anopheles é o hospedeiro definitivo: a fase sexuada se completa nele. Mosquiteiros e eliminação de criadouros previnem.',
    paint: plate([{ at: [.71, .52], radius: .08, tone: 'ouro' }], [], undefined, amount => ({
      anel: { dx: stage(amount, .02, 0), solid: true }, cheia: { scale: stage(amount, .85, 1), solid: true }, rompe: fadeIn(-.05)(amount), soltos: fadeIn(-.12)(amount),
    })),
    predict: { question: 'Por que a febre da malária vai e volta em intervalos regulares?', options: ['As hemácias se rompem quase ao mesmo tempo', 'O mosquito pica no mesmo horário'], right: 0, why: 'Cada rompimento em massa solta parasitas e resíduos no sangue, e a febre sobe.' },
  },
  {
    art: cellArt('chagas-coracao'), rail: 'Chagas', title: ['Um ninho', 'no coração.'], number: 'T. cruzi', unit: 'Entra pelas fezes do barbeiro',
    label: 'Ninho de amastigotas', action: 'Rever malária', anchor: [.44, .54],
    marks: [
      { at: [.52, .22], to: [.40, .00], text: 'Forma do sangue' },
      { at: [.93, .13], to: [.97, .00], text: 'Flagelo' },
      { at: [.44, .54], to: [.38, .99], text: 'Ninho de amastigotas' },
      { at: [.79, .52], to: [.98, .76], text: 'Fibra do coração' },
    ],
    diagram: 'Fibra do músculo do coração em corte, com um ninho de amastigotas. Por fora, as formas alongadas com flagelo, que circulam no sangue.',
    text: 'O barbeiro pica e deixa fezes com o Trypanosoma cruzi. Ao coçar, a pessoa leva o parasita à ferida ou à mucosa. Dentro das células, ele perde o flagelo e se multiplica.',
    detail: 'Anos depois, a destruição das fibras pode dilatar o coração, o esôfago e o intestino grosso. Hoje, no Brasil, pesa a transmissão oral, por açaí e caldo de cana contaminados com o inseto triturado.',
    paint: plate([{ at: [.44, .54], radius: .13, tone: 'ouro' }], [], undefined, amount => ({ ninho: { opacity: stage(amount, 0, 1), solid: true }, soltos: { dx: stage(amount, -.03, 0), solid: true } })),
    predict: { question: 'A picada do barbeiro, sozinha, transmite Chagas?', options: ['Não, o parasita vem nas fezes', 'Sim, ele vem na saliva'], right: 0, why: 'O T. cruzi sai nas fezes do inseto e entra pela ferida, pela mucosa ou por alimento contaminado.' },
  },
], true);

export const embryologyBiology = anatomyChapter('embriologia', 'Embriologia animal', 'Estágio', 'o embrião em corte', [
  {
    art: cellArt('blastula-corte'), rail: 'Blástula', title: ['Uma esfera', 'oca.'], number: 'Blastocele', unit: 'Cavidade cheia de líquido',
    label: 'Blastocele', action: 'Ver gastrulação', anchor: [.50, .45],
    marks: [
      { at: [.50, .42], to: [.90, .03], text: 'Blastocele' },
      { at: [.24, .16], to: [.06, .03], text: 'Células menores' },
      { at: [.27, .85], to: [.06, .98], text: 'Células com vitelo' },
      { at: [.92, .55], to: [.99, .90], text: 'Blastoderme' },
    ],
    diagram: 'Blástula aberta. Uma camada de células cerca a cavidade. Embaixo, no polo vegetal, as células são maiores e têm vitelo.',
    text: 'O zigoto se divide várias vezes sem crescer: as células só ficam menores. Elas se arrumam em volta de uma cavidade, a blastocele.',
    detail: 'O vitelo atrapalha a divisão. No ovo do anfíbio, as células do polo vegetal, mais carregadas, dividem-se menos e ficam maiores. Nas aves, só um disco sobre a gema se divide.',
    paint: plate([{ at: [.50, .42], radius: .22, tone: 'agua' }]),
    predict: { question: 'Durante a clivagem, o embrião aumenta de tamanho?', options: ['Não, só o número de células', 'Sim, dobra a cada divisão'], right: 0, why: 'As divisões são rápidas e sem crescimento. O volume total quase não muda.' },
  },
  {
    art: cellArt('gastrula-corte'), rail: 'Gástrula', title: ['Três folhas', 'se formam.'], number: '3 folhetos', unit: 'Ectoderme, mesoderme, endoderme',
    label: 'Blastóporo', action: 'Ver o tubo neural', anchor: [.50, .92],
    marks: [
      { at: [.07, .50], to: [.02, .10], text: 'Ectoderme' },
      { at: [.20, .55], to: [.02, .92], text: 'Mesoderme' },
      { at: [.66, .55], to: [.98, .92], text: 'Endoderme' },
      { at: [.50, .50], to: [.88, .04], text: 'Arquêntero' },
      { at: [.50, .91], to: [.52, .99], text: 'Blastóporo' },
    ],
    diagram: 'Gástrula aberta: ectoderme azul por fora, endoderme amarela em volta do arquêntero e mesoderme vermelha entre as duas.',
    text: 'Células entram por uma abertura, o blastóporo, e forram uma nova cavidade, o arquêntero, futuro intestino. Entre a camada de fora e a de dentro surge a mesoderme.',
    detail: 'O destino do blastóporo divide os animais: vira boca nos protostômios, como insetos e moluscos, e ânus nos deuterostômios, como equinodermos e cordados.',
    paint: plate([{ at: [.50, .90], radius: .09, tone: 'ouro' }], [], undefined, amount => ({ endoderme: { dy: stage(amount, .10, 0), solid: true }, mesoderme: { opacity: stage(amount, 0, 1), solid: true } })),
    predict: { question: 'Nos seres humanos, o blastóporo dá origem a quê?', options: ['Ao ânus', 'À boca'], right: 0, why: 'Somos deuterostômios: a boca é a segunda abertura a se formar.' },
  },
  {
    art: cellArt('neurula-corte'), rail: 'Nêurula', title: ['O tubo', 'vira cérebro.'], number: 'Tubo neural', unit: 'Vem da ectoderme',
    label: 'Tubo neural', anchor: [.50, .26],
    marks: [
      { at: [.42, .19], to: [.24, .00], text: 'Tubo neural' },
      { at: [.49, .45], to: [.99, .28], text: 'Notocorda' },
      { at: [.28, .33], to: [.01, .16], text: 'Somito' },
      { at: [.24, .60], to: [.01, .93], text: 'Celoma' },
      { at: [.41, .75], to: [.36, .99], text: 'Intestino' },
      { at: [.93, .60], to: [.98, .93], text: 'Ectoderme' },
    ],
    diagram: 'Embrião em corte transversal: tubo neural em cima, notocorda abaixo dele, somitos dos lados, celomas nas laterais e intestino no centro.',
    text: 'A notocorda induz a ectoderme acima dela a dobrar e fechar um tubo. Ele dará origem ao cérebro e à medula. Dos lados, a mesoderme forma somitos e celoma.',
    detail: 'Os somitos originam vértebras, músculos e derme. Se o tubo não fecha, surgem espinha bífida ou anencefalia; o ácido fólico, tomado desde antes da gravidez, reduz esse risco.',
    paint: plate([{ at: [.50, .26], radius: .12, tone: 'ouro' }], [], undefined, amount => ({ tubo: fadeIn(0, -.08)(amount), mesoderme: { opacity: stage(amount, .2, 1), solid: true }, intestino: { opacity: stage(amount, .2, 1), solid: true } })),
    predict: { question: 'De qual folheto vem o sistema nervoso?', options: ['Ectoderme', 'Mesoderme'], right: 0, why: 'O tubo neural é ectoderme que se dobrou para dentro.' },
  },
], true);
