import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Cordados em escultura: o anfioxo com as quatro marcas do filo, o peixe aberto,
 * o ovo e os três corações. A cor do sangue dentro das câmaras é a informação:
 * azul é pobre em oxigênio, vermelho é rico, roxo é a mistura.
 */
const show = (from = 0) => (amount: number) => ({ opacity: stage(amount, from, 1), solid: true });
const drop = (dy: number) => (amount: number) => ({ dy: stage(amount, dy, 0), opacity: stage(amount, 0, 1), solid: true });

export const chordatesFishBiology = anatomyChapter('embriologia', 'Introdução aos cordados e os peixes', 'Cordados', 'o anfioxo e o peixe', [
  {
    art: cellArt('anfioxo'), rail: 'Cordados', title: ['Um corpo,', 'quatro marcas.'], number: '4', unit: 'Marcas do filo dos cordados',
    label: 'Notocorda', action: 'Ver o peixe', anchor: [.40, .46],
    marks: [
      { at: [.60, .37], to: [.58, .02], text: 'Tubo nervoso dorsal' },
      { at: [.24, .46], to: [.20, .02], text: 'Notocorda' },
      { at: [.28, .60], to: [.24, .98], text: 'Fendas na faringe' },
      { at: [.90, .50], to: [.90, .14], text: 'Cauda depois do ânus' },
      { at: [.60, .57], to: [.62, .98], text: 'Intestino' },
    ],
    diagram: 'Anfioxo aberto. De cima para baixo: o tubo nervoso lilás, a notocorda dourada e a faringe verde, cheia de fendas.',
    text: 'Todo cordado tem, em alguma fase da vida, notocorda, tubo nervoso dorsal, fendas na faringe e cauda depois do ânus. O anfioxo guarda as quatro no adulto.',
    detail: 'Em nós, as marcas aparecem no embrião. A notocorda dá lugar à coluna, e dela resta o miolo dos discos. Nos invertebrados com cordão nervoso, ele costuma ser ventral e maciço.',
    paint: plate([{ at: [.40, .46], radius: .07, tone: 'ouro' }], [], undefined, amount => ({ notocorda: show()(amount), tubo: drop(-.15)(amount), faringe: drop(.15)(amount) })),
    predict: { question: 'Você tem notocorda?', options: ['Teve, quando era embrião', 'Não, ela é só do anfioxo'], right: 0, why: 'Nos vertebrados, a coluna toma o lugar da notocorda durante o desenvolvimento.' },
  },
  {
    art: cellArt('peixe-corte'), rail: 'Peixes', title: ['Uma volta,', 'uma passagem.'], number: '2 câmaras', unit: 'Um átrio e um ventrículo',
    label: 'Coração', action: 'Rever o anfioxo', anchor: [.24, .69],
    marks: [
      { at: [.22, .47], to: [.14, .03], text: 'Brânquias' },
      { at: [.44, .44], to: [.56, .03], text: 'Bexiga natatória' },
      { at: [.24, .69], to: [.14, .96], text: 'Coração' },
      { at: [.32, .58], to: [.38, .98], text: 'Fígado' },
      { at: [.62, .38], to: [.78, .08], text: 'Coluna' },
      { at: [.50, .66], to: [.62, .97], text: 'Intestino' },
    ],
    diagram: 'Peixe ósseo aberto de lado: brânquias vermelhas atrás da cabeça, coração logo abaixo, bexiga natatória branca sob a coluna.',
    text: 'O coração recebe sangue pobre em oxigênio e o empurra para as brânquias. De lá, ele segue direto para o corpo. A cada volta, passa uma só vez pelo coração.',
    detail: 'Nas brânquias, água e sangue correm em sentidos opostos, e isso aproveita melhor o oxigênio. A bexiga natatória regula a flutuação dos peixes ósseos. Tubarões não têm bexiga: contam com o fígado cheio de óleo.',
    paint: plate([{ at: [.24, .69], radius: .06, tone: 'coral' }], [{ path: [[.34, .67], [.14, .76], [.17, .51], [.24, .40]], tone: 'agua' }, { path: [[.26, .38], [.40, .36], [.60, .38], [.80, .50]], tone: 'coral' }], undefined, amount => ({ branquias: show()(amount), coracao: show()(amount), bexiga: drop(-.08)(amount), visceras: drop(.08)(amount) })),
    predict: { question: 'Que sangue passa pelo coração do peixe?', options: ['Só o pobre em oxigênio', 'Só o rico em oxigênio'], right: 0, why: 'O sangue só recebe oxigênio depois do coração, nas brânquias, e de lá vai ao corpo.' },
  },
], true);

export const tetrapodsBiology = anatomyChapter('embriologia', 'Cordados tetrápodes', 'Independência da água', 'o ovo e os corações', [
  {
    art: cellArt('ovo-amniotico'), rail: 'Ovo amniótico', title: ['Um lago', 'com casca.'], number: '4 anexos', unit: 'Âmnio, saco vitelino, alantoide, cório',
    label: 'Âmnio', action: 'Ver os corações', anchor: [.32, .42],
    marks: [
      { at: [.25, .46], to: [.12, .04], text: 'Âmnio' },
      { at: [.44, .30], to: [.42, .02], text: 'Embrião' },
      { at: [.70, .22], to: [.88, .04], text: 'Alantoide' },
      { at: [.76, .62], to: [.97, .92], text: 'Saco vitelino' },
      { at: [.11, .52], to: [.02, .84], text: 'Câmara de ar' },
      { at: [.28, .74], to: [.24, .98], text: 'Clara' },
    ],
    diagram: 'Ovo aberto: o embrião dentro do âmnio azul, a gema com vasos e a alantoide rosada.',
    text: 'O embrião se desenvolve num líquido próprio, dentro do âmnio. O saco vitelino alimenta. A alantoide guarda a excreta e troca gases com ajuda do cório.',
    detail: 'Com casca, a fecundação tem de vir antes, dentro da fêmea. A excreta é o ácido úrico, que quase não se dissolve e não intoxica o embrião. Nos mamíferos com placenta, os anexos continuam lá, com outras funções.',
    paint: plate([{ at: [.32, .42], radius: .12, tone: 'agua' }], [], undefined, amount => ({ embriao: { scale: stage(amount, .85, 1), solid: true }, vitelo: { opacity: stage(amount, .4, 1), solid: true }, alantoide: show()(amount) })),
    predict: { question: 'Por que o ovo com casca libertou os répteis da água?', options: ['O embrião leva o líquido consigo', 'O embrião não precisa de água'], right: 0, why: 'Ele ainda se desenvolve na água, mas é a do âmnio, não a do rio.' },
  },
  {
    art: cellArt('coracoes'), rail: 'Coração', title: ['Do misturado', 'ao separado.'], number: '2 · 3 · 4', unit: 'Câmaras do coração',
    label: 'Ventrículo com mistura', action: 'Rever o ovo', anchor: [.465, .65],
    marks: [
      { at: [.15, .74], to: [.14, .98], text: 'Peixe: 2' },
      { at: [.465, .74], to: [.44, .98], text: 'Anfíbio: 3' },
      { at: [.80, .68], to: [.68, .98], text: 'Mamífero: 4' },
      { at: [.53, .38], to: [.62, .03], text: 'Átrio esquerdo' },
      { at: [.855, .72], to: [.93, .98], text: 'Ventrículo esquerdo' },
    ],
    diagram: 'Três corações em corte. Azul é sangue pobre em oxigênio; vermelho, rico; roxo, a mistura no ventrículo único do anfíbio.',
    text: 'No anfíbio, dois átrios desembocam num só ventrículo, e os sangues podem se misturar. Em aves e mamíferos, uma parede separa tudo: um lado manda ao pulmão, o outro ao corpo.',
    detail: 'A separação total leva mais oxigênio aos tecidos e sustenta a temperatura constante. Na maioria dos répteis, a parede é incompleta; os crocodilianos já têm quatro câmaras.',
    paint: plate([{ at: [.465, .65], radius: .06, tone: 'ouro' }], [], undefined, amount => ({ peixe: show(.5)(amount), anfibio: show()(amount), mamifero: show()(amount) })),
    predict: { question: 'Em qual coração os dois sangues chegam ao mesmo ventrículo?', options: ['No do anfíbio', 'No da ave'], right: 0, why: 'Com um ventrículo só, os dois átrios despejam na mesma câmara.' },
  },
], true);
