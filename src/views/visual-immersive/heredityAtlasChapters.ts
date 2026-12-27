import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Genética em escultura. As pinturas anteriores destes capítulos eram pequenas
 * e genéricas: contas coloridas no lugar do DNA, hemácias sem interior e um
 * fuso sem célula. Aqui a base que troca, a letra inserida e o par que não se
 * separa são peças soltas, e o movimento é o próprio erro que o texto explica.
 */
export const geneMutationBiology = anatomyChapter('genetica', 'Mutações gênicas', 'Sequência', 'as alterações na sequência', [
  {
    art: cellArt('dna-troca'), rail: 'Substituição', title: ['Uma base', 'é trocada.'], number: 'A → T', unit: 'Um par em toda a molécula',
    label: 'Par novo', action: 'Ver o efeito na hemácia', anchor: [.485, .64],
    marks: [
      { at: [.485, .26], to: [.70, .04], text: 'Par original A–T' },
      { at: [.485, .60], to: [.30, .98], text: 'Par novo T–A' },
      { at: [.17, .76], to: [.05, .30], text: 'Açúcar e fosfato' },
      { at: [.86, .80], to: [.86, .99], text: 'Fita complementar' },
    ],
    diagram: 'Dupla-hélice de DNA. Um par A–T sai do lugar e um par T–A ocupa a posição.',
    text: 'Na substituição, um par de bases entra no lugar de outro. O tamanho do gene não muda, mas um códon passa a ter outra letra.',
    detail: 'O efeito depende do códon. Na mutação silenciosa, o aminoácido é o mesmo. Na de sentido trocado, é outro. Na sem sentido, surge um códon de parada e a proteína sai incompleta.',
    paint: plate([{ at: [.485, .61], radius: .07, tone: 'ouro' }], [], undefined, amount => ({
      antiga: { dy: stage(amount, .33, 0), solid: true }, nova: { opacity: stage(amount, 0, 1), solid: true },
    })),
    predict: { question: 'Que alteração cria um códon de parada antes da hora?', options: ['Mutação sem sentido', 'Mutação silenciosa'], right: 0, why: 'A mutação sem sentido encerra a tradução antes do fim, e a proteína sai incompleta.' },
  },
  {
    art: cellArt('hemacia-falciforme'), rail: 'Efeito', title: ['Uma letra', 'muda a célula.'], number: 'Glu → Val', unit: 'Sexto aminoácido da cadeia beta',
    label: 'Fibras de hemoglobina S', action: 'Ver o quadro de leitura', anchor: [.73, .42],
    marks: [
      { at: [.14, .42], to: [.10, .04], text: 'Hemácia normal' },
      { at: [.36, .52], to: [.42, .96], text: 'Hemoglobina A solta' },
      { at: [.73, .42], to: [.62, .06], text: 'Fibras de hemoglobina S' },
      { at: [.93, .36], to: [.94, .84], text: 'Hemácia em foice' },
    ],
    diagram: 'Duas hemácias abertas. Na normal, a hemoglobina fica solta. Na falciforme, ela forma fibras rígidas que esticam a célula.',
    text: 'Na anemia falciforme, uma só base trocada põe valina no lugar do ácido glutâmico. Com pouco oxigênio, a hemoglobina S se junta em fibras e entorta a hemácia.',
    detail: 'A célula em foice é rígida, entope vasos finos e dura pouco. Quem tem um só alelo S costuma não ter a doença e resiste melhor à malária grave.',
    paint: plate([{ at: [.73, .42], radius: .12, tone: 'ouro' }, { at: [.36, .52], radius: .06, tone: 'coral' }], [], undefined, amount => ({
      normal: { scale: stage(amount, .96, 1), solid: true }, foice: { dx: stage(amount, -.05, 0), solid: true },
    })),
  },
  {
    art: cellArt('quadro-leitura'), rail: 'Quadro de leitura', title: ['Uma letra', 'a mais.'], number: '3 em 3', unit: 'A leitura não pula letra',
    label: 'Base inserida', anchor: [.35, .62],
    marks: [
      { at: [.13, .19], to: [.05, .02], text: 'Códon' },
      { at: [.77, .39], to: [.96, .47], text: 'Aminoácido' },
      { at: [.35, .56], to: [.37, .47], text: 'Base inserida' },
      { at: [.57, .81], to: [.62, .98], text: 'Aminoácidos trocados' },
    ],
    diagram: 'Dois RNA mensageiros. No de baixo, um A entra na quinta posição, empurra as letras seguintes e troca três aminoácidos.',
    text: 'O ribossomo lê de três em três. Uma base a mais ou a menos desloca todas as trincas seguintes, e a proteína muda a partir daquele ponto.',
    detail: 'Se entram ou saem três bases, a leitura volta ao compasso: a proteína ganha ou perde um aminoácido, e o resto continua igual.',
    paint: plate([{ at: [.35, .62], radius: .06, tone: 'ouro' }], [], undefined, amount => ({
      inserida: { dy: stage(amount, -.16, 0), opacity: stage(amount, 0, 1), solid: true }, resto: { dx: stage(amount, -.062, 0), solid: true },
    })),
    predict: { question: 'Qual perda mantém a leitura das trincas seguintes?', options: ['Três bases', 'Uma base'], right: 0, why: 'Sem três bases, falta um aminoácido, mas as outras trincas continuam alinhadas.' },
  },
], true);

export const nondisjunctionBiology = anatomyChapter('genetica', 'Mutações cromossômicas e gametogênese', 'Meiose', 'a formação de gametas', [
  {
    art: cellArt('nao-disjuncao'), rail: 'Não disjunção', title: ['Um par', 'não se separa.'], number: 'n + 1 · n − 1', unit: 'Gametas com número errado',
    label: 'Par que ficou junto', action: 'Comparar os gametas', anchor: [.63, .67],
    marks: [
      { at: [.335, .28], to: [.20, .02], text: 'Homólogo separado' },
      { at: [.63, .28], to: [.80, .02], text: 'Homólogo separado' },
      { at: [.57, .72], to: [.44, .98], text: 'Par que ficou junto' },
      { at: [.17, .49], to: [.02, .92], text: 'Centrossomo' },
    ],
    diagram: 'Célula na anáfase I. O par de cima se separa. O par de baixo vai inteiro para o polo da direita.',
    text: 'Na meiose I, cada homólogo deveria ir para um polo. Quando um par não se separa, um lado fica com um cromossomo a mais e o outro com um a menos.',
    detail: 'Se a falha é na meiose I, os quatro produtos saem alterados. Se ocorre em uma das células na meiose II, dois dos quatro saem normais.',
    paint: plate([{ at: [.62, .67], radius: .11, tone: 'ouro' }], [], undefined, amount => ({
      esq: { dx: stage(amount, .12, 0), solid: true }, dir: { dx: stage(amount, -.09, 0), solid: true }, par: { dx: stage(amount, -.13, 0), solid: true },
    })),
    predict: { question: 'O que deixa de se separar numa falha da meiose I?', options: ['Os homólogos', 'As cromátides irmãs'], right: 0, why: 'A meiose I separa homólogos. As cromátides irmãs se separam na meiose II.' },
  },
  {
    art: cellArt('gametas'), rail: 'Gametogênese', title: ['Um grande,', 'quatro leves.'], number: '1 × 4', unit: 'Gametas por meiose',
    label: 'Gameta feminino', anchor: [.30, .52],
    marks: [
      { at: [.32, .47], to: [.02, .03], text: 'Núcleo' },
      { at: [.25, .62], to: [.04, .98], text: 'Citoplasma com reservas' },
      { at: [.17, .34], to: [.44, .02], text: 'Corpúsculo polar' },
      { at: [.60, .79], to: [.54, .99], text: 'Núcleo compactado' },
      { at: [.68, .41], to: [.86, .06], text: 'Mitocôndrias' },
      { at: [.85, .80], to: [.92, .98], text: 'Flagelo' },
    ],
    diagram: 'Gameta feminino em corte, cercado por células foliculares, ao lado de quatro espermatozoides. Os tamanhos não estão em escala.',
    text: 'Na espermatogênese, uma célula origina quatro espermatozoides. Na ovogênese, a divisão é desigual: uma célula fica com quase todo o citoplasma, e as outras viram corpúsculos polares.',
    detail: 'O ovócito secundário para na metáfase II e só completa a meiose se houver fecundação. Um gameta com cromossomo a mais pode levar à trissomia do 21 ou à síndrome de Klinefelter, 47,XXY. A falta de um pode levar à de Turner, 45,X.',
    paint: plate([{ at: [.30, .50], radius: .14, tone: 'ouro' }], [], undefined, amount => ({
      ovum: { scale: stage(amount, .95, 1), solid: true }, polares: { opacity: stage(amount, 0, 1), solid: true }, sperm: { dx: stage(amount, .03, 0), solid: true },
    })),
    predict: { question: 'Em qual processo uma célula fica com quase todo o citoplasma?', options: ['Ovogênese', 'Espermatogênese'], right: 0, why: 'As divisões da ovogênese são desiguais e guardam as reservas numa só célula.' },
  },
], true);

export const aboBloodGroupsBiology = anatomyChapter('circulatorio', 'Sistema ABO e alelos múltiplos', 'Fenótipo', 'as hemácias e antígenos', [
  {
    art: cellArt('abo-antigenos'), rail: 'Antígenos', title: ['Um açúcar', 'decide o tipo.'], number: 'Iᴬ · Iᴮ · i', unit: 'Três alelos, quatro tipos',
    label: 'Hemácia AB', action: 'Ver aglutinação', anchor: [.27, .76],
    marks: [
      { at: [.27, .22], to: [.06, .02], text: 'Tipo A' },
      { at: [.73, .22], to: [.94, .02], text: 'Tipo B' },
      { at: [.27, .76], to: [.05, .98], text: 'Tipo AB' },
      { at: [.73, .76], to: [.95, .98], text: 'Tipo O' },
    ],
    diagram: 'Quatro hemácias com cadeias de açúcar na membrana. A ponta laranja é o antígeno A, a azul é o B. A AB tem as duas, e a O, nenhuma.',
    text: 'A cadeia de base é igual em todos. O alelo Iᴬ acrescenta um açúcar na ponta e o Iᴮ acrescenta outro. Quem tem os dois exibe A e B juntos: isso é codominância.',
    detail: 'O alelo i não acrescenta nada e só aparece em dose dupla. O plasma traz aglutininas contra o que falta: o tipo A tem anti-B, o B tem anti-A, o O tem as duas e o AB, nenhuma.',
    paint: plate([{ at: [.27, .76], radius: .15, tone: 'ouro' }], [], undefined, amount => ({
      a: { dx: stage(amount, .03, 0), dy: stage(amount, .03, 0), solid: true }, b: { dx: stage(amount, -.03, 0), dy: stage(amount, .03, 0), solid: true },
      ab: { dx: stage(amount, .03, 0), dy: stage(amount, -.03, 0), solid: true }, o: { dx: stage(amount, -.03, 0), dy: stage(amount, -.03, 0), solid: true },
    })),
    predict: {
      question: 'Por que o sangue O negativo é usado em emergências?',
      options: ['Suas hemácias não têm A, B nem Rh', 'Seu plasma não tem aglutininas'], right: 0,
      why: 'Sem esses antígenos, as hemácias doadas não são reconhecidas. O plasma do tipo O tem anti-A e anti-B.',
    },
  },
  {
    art: cellArt('abo-aglutinacao'), rail: 'Aglutinação', title: ['Anticorpos', 'fazem pontes.'], number: 'Antígeno + Ig', unit: 'Hemácias presas em grumos',
    label: 'Anticorpo anti-A', action: 'Rever antígenos', anchor: [.68, .36],
    marks: [
      { at: [.69, .35], to: [.90, .06], text: 'Anticorpo anti-A' },
      { at: [.665, .46], to: [.97, .24], text: 'Sítio de ligação' },
      { at: [.40, .06], to: [.14, .05], text: 'Antígeno A' },
      { at: [.50, .52], to: [.10, .92], text: 'Hemácia do doador' },
    ],
    diagram: 'Cinco hemácias do tipo A presas umas às outras por anticorpos em Y. Cada braço do anticorpo segura uma célula diferente.',
    text: 'Se uma pessoa do tipo B recebe hemácias A, suas aglutininas anti-A se ligam a elas. Cada anticorpo segura duas células, e o sangue doado forma grumos.',
    detail: 'As hemácias se rompem e a reação pode ser fatal. No fator Rh, o anti-D só aparece após contato com sangue Rh⁺. Na segunda gestação de um feto Rh⁺, ele pode causar a doença hemolítica do recém-nascido.',
    paint: plate([{ at: [.68, .37], radius: .08, tone: 'agua' }, { at: [.32, .37], radius: .08, tone: 'agua' }], [], undefined, amount => ({
      top: { dy: stage(amount, .02, 0), scale: stage(amount, .88, 1), solid: true }, bottom: { dy: stage(amount, -.02, 0), scale: stage(amount, .88, 1), solid: true },
      left: { scale: stage(amount, .88, 1), solid: true }, right: { scale: stage(amount, .88, 1), solid: true },
      abUpperLeft: { dx: stage(amount, -.08, 0), dy: stage(amount, -.08, 0), opacity: stage(amount, 0, 1), solid: true },
      abUpperRight: { dx: stage(amount, .08, 0), dy: stage(amount, -.08, 0), opacity: stage(amount, 0, 1), solid: true },
      abLowerLeft: { dx: stage(amount, -.08, 0), dy: stage(amount, .08, 0), opacity: stage(amount, 0, 1), solid: true },
      abLowerRight: { dx: stage(amount, .08, 0), dy: stage(amount, .08, 0), opacity: stage(amount, 0, 1), solid: true },
    })),
  },
], true);
