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

const gather = (dx: number) => (amount: number) => ({ dx: stage(amount, dx, 0), solid: true });
const arrive = (dx: number, dy: number) => (amount: number) => ({ dx: stage(amount, dx, 0), dy: stage(amount, dy, 0), opacity: stage(amount, 0, 1), solid: true });

export const nucleicAcidsBiology = anatomyChapter('genetica', 'Ácidos nucleicos', 'Pareamento', 'a molécula em síntese', [
  {
    art: cellArt('dna-replica'), rail: 'DNA', title: ['Uma hélice', 'vira duas.'], number: 'A–T · C–G', unit: 'Replicação semiconservativa',
    label: 'Forquilha de replicação', action: 'Ver transcrição', anchor: [.40, .42],
    marks: [
      { at: [.40, .28], to: [.26, .03], text: 'Helicase' },
      { at: [.66, .16], to: [.60, .00], text: 'DNA polimerase' },
      { at: [.93, .16], to: [.92, .44], text: 'Fita nova contínua' },
      { at: [.59, .79], to: [.44, .98], text: 'Fragmentos' },
      { at: [.17, .60], to: [.06, .82], text: 'Fita antiga' },
    ],
    diagram: 'A helicase abre a hélice. Cada fita antiga, dourada ou lilás, recebe uma fita nova, verde. Uma cresce sem interrupção; a outra, em pedaços.',
    text: 'A dupla-hélice se abre, e cada fita antiga serve de molde: A pareia com T, e C com G. As duas moléculas finais têm uma fita antiga e uma nova.',
    detail: 'A DNA polimerase só monta no sentido 5′ → 3′. Por isso, uma fita nova é contínua e a outra sai em fragmentos de Okazaki, unidos depois pela ligase.',
    paint: plate([{ at: [.40, .42], radius: .09, tone: 'ouro' }], [], undefined, amount => ({ continua: arrive(.10, -.04)(amount), pedacos: arrive(.10, .06)(amount) })),
    predict: { question: 'Depois de uma replicação, quantas fitas antigas tem cada molécula?', options: ['Uma', 'Duas ou nenhuma'], right: 0, why: 'A cópia é semiconservativa: cada molécula fica com uma fita antiga e uma nova.' },
  },
  {
    art: cellArt('rna-transcreve'), rail: 'RNA', title: ['Uma fita', 'vira recado.'], number: 'A–U · C–G', unit: 'Uracila no lugar da timina',
    label: 'RNA polimerase', action: 'Rever DNA', anchor: [.50, .62],
    marks: [
      { at: [.60, .22], to: [.66, .02], text: 'RNA polimerase' },
      { at: [.38, .30], to: [.26, .04], text: 'Fita codificante' },
      { at: [.62, .55], to: [.80, .92], text: 'Fita molde' },
      { at: [.18, .75], to: [.10, .98], text: 'RNA mensageiro' },
    ],
    diagram: 'A RNA polimerase, em corte, abre um trecho do DNA. O RNA verde é montado sobre a fita molde e sai pela esquerda.',
    text: 'A RNA polimerase abre só um trecho e lê uma das fitas. Ela monta o RNA mensageiro, de fita simples, com ribose e com U no lugar de T.',
    detail: 'O RNA fica igual à fita codificante, trocando T por U. Atrás da enzima, a hélice se fecha de novo. Em eucariontes, o RNA ainda perde os íntrons antes de sair do núcleo.',
    paint: plate([{ at: [.50, .48], radius: .12, tone: 'agua' }], [], undefined, amount => ({ rna: arrive(-.06, .05)(amount) })),
    predict: { question: 'Na transcrição, qual base entra diante da adenina do molde?', options: ['Uracila', 'Timina'], right: 0, why: 'O RNA não usa timina. Diante de A, entra U.' },
  },
], true);

export const mendelFirstLawBiology = anatomyChapter('genetica', 'Primeira Lei de Mendel', 'Proporção', 'o cruzamento de ervilhas', [
  {
    art: cellArt('ervilha-cruza'), rail: 'Geração F1', title: ['Um alelo', 'de cada lado.'], number: '100% Aa', unit: 'Toda a F1 é roxa',
    label: 'Pólen levado à outra flor', action: 'Ver geração F2', anchor: [.49, .45],
    marks: [
      { at: [.17, .28], to: [.05, .03], text: 'Roxa pura AA' },
      { at: [.83, .28], to: [.95, .03], text: 'Branca pura aa' },
      { at: [.50, .43], to: [.50, .10], text: 'Pólen' },
      { at: [.71, .59], to: [.86, .95], text: 'Quilha' },
      { at: [.17, .56], to: [.06, .95], text: 'Asa' },
    ],
    diagram: 'Uma flor de ervilha roxa e uma branca. O pólen é levado de uma à outra. A quilha, no centro, guarda os estames e o ovário.',
    text: 'Mendel cruzou linhagens puras, AA e aa. Cada planta manda um só alelo no gameta. Toda a F1 é Aa e tem flor roxa, porque A domina a.',
    detail: 'A ervilha se autofecunda dentro da quilha fechada. Mendel precisou abri-la, retirar os estames e passar o pólen com um pincel. O alelo a não some: fica guardado no Aa.',
    paint: plate([{ at: [.50, .45], radius: .08, tone: 'ouro' }], [], undefined, amount => ({ roxa: gather(.02)(amount), branca: gather(-.02)(amount), polen: { dx: stage(amount, -.10, 0), opacity: stage(amount, 0, 1), solid: true } })),
    predict: { question: 'Se a F1 se autofecunda, qual proporção de flores aparece na F2?', options: ['3 roxas : 1 branca', '1 roxa : 1 branca'], right: 0, why: 'Aa × Aa dá 1 AA : 2 Aa : 1 aa. Três dos quatro têm o alelo A e são roxos.' },
  },
  {
    art: cellArt('ervilha-f2'), rail: 'Geração F2', title: ['O branco', 'reaparece.'], number: '3 : 1', unit: 'Três roxas para uma branca',
    label: 'Fenótipo recessivo aa', action: 'Rever geração F1', anchor: [.74, .67],
    marks: [
      { at: [.17, .17], to: [.02, .02], text: 'AA' },
      { at: [.82, .17], to: [.98, .02], text: 'Aa' },
      { at: [.17, .64], to: [.02, .90], text: 'Aa' },
      { at: [.82, .64], to: [.98, .90], text: 'aa' },
    ],
    diagram: 'Quatro flores da F2, três roxas e uma branca, com o genótipo de cada uma.',
    text: 'Na formação dos gametas, os alelos de Aa se separam. Metade leva A, metade leva a. Quando dois a se encontram, a flor é branca: 1 em cada 4.',
    detail: 'As roxas não são todas iguais: um terço é AA e dois terços são Aa. Quando não há dominância completa, o Aa tem aparência própria e a proporção vista passa a 1 : 2 : 1.',
    paint: plate([{ at: [.74, .67], radius: .13, tone: 'ouro' }], [], undefined, amount => ({
      f0: { scale: stage(amount, .9, 1), solid: true }, f1: { scale: stage(amount, .9, 1), solid: true }, f2: { scale: stage(amount, .9, 1), solid: true }, f3: { scale: stage(amount, .9, 1), opacity: stage(amount, 0, 1), solid: true },
    })),
    predict: { question: 'Entre as roxas da F2, qual fração é Aa?', options: ['2/3', '1/2'], right: 0, why: 'São 1 AA e 2 Aa entre as três roxas. A branca já está fora da conta.' },
  },
], true);

export const mendelSecondLawBiology = anatomyChapter('genetica', 'Segunda Lei de Mendel', 'Segregação', 'os pares de cromossomos e ervilhas', [
  {
    art: cellArt('pares-livres'), rail: 'Meiose I', title: ['Cada par', 'sorteia seu lado.'], number: '1 : 1 : 1 : 1', unit: 'Quatro tipos de gametas',
    label: 'Par independente', action: 'Ver proporção 9:3:3:1', anchor: [.75, .64],
    marks: [
      { at: [.19, .37], to: [.10, .02], text: 'VR juntos de um lado' },
      { at: [.31, .64], to: [.26, .98], text: 'vr do outro' },
      { at: [.80, .37], to: [.88, .02], text: 'Mesma posição' },
      { at: [.74, .64], to: [.76, .98], text: 'Par invertido' },
    ],
    diagram: 'Duas células em anáfase I. O par grande está igual nas duas. O par pequeno está invertido, e isso muda os gametas.',
    text: 'Na meiose I, cada par de homólogos se orienta por acaso, sem depender do outro. Um VvRr forma quatro gametas em partes iguais: VR, Vr, vR e vr.',
    detail: 'Cada célula dá só dois tipos. Os quatro aparecem no conjunto de muitas meioses. A lei vale para genes em cromossomos diferentes ou muito distantes no mesmo.',
    paint: plate([{ at: [.75, .64], radius: .09, tone: 'ouro' }, { at: [.25, .64], radius: .09, tone: 'ouro' }], [], undefined, amount => ({ esq: gather(.035)(amount), dir: gather(-.035)(amount) })),
    predict: { question: 'O que garante a segregação independente de A e B?', options: ['Estarem em pares de cromossomos diferentes', 'Serem ambos dominantes'], right: 0, why: 'A independência vem da posição dos genes, não da dominância.' },
  },
  {
    art: cellArt('ervilha-vagens'), rail: 'Di-híbrido F2', title: ['Dezesseis', 'encontros.'], number: '9 : 3 : 3 : 1', unit: 'Cor e textura da semente',
    label: 'Verde e rugosa vvrr', action: 'Rever meiose I', anchor: [.78, .81],
    marks: [
      { at: [.24, .20], to: [.04, .03], text: 'Amarela lisa: 9' },
      { at: [.42, .41], to: [.98, .29], text: 'Amarela rugosa: 3' },
      { at: [.60, .61], to: [.98, .50], text: 'Verde lisa: 3' },
      { at: [.78, .81], to: [.96, .98], text: 'Verde rugosa: 1' },
    ],
    diagram: 'Quatro vagens com quatro ervilhas cada: nove amarelas lisas, três amarelas rugosas, três verdes lisas e uma verde rugosa.',
    text: 'No cruzamento VvRr × VvRr, quatro gametas de cada lado dão 16 combinações. Nove são amarelas lisas, três amarelas rugosas, três verdes lisas e uma verde rugosa.',
    detail: 'Não é preciso montar o quadro. Resolva cada característica e multiplique: 3/4 × 3/4 = 9/16. A ervilha rugosa tem menos amido ramificado, perde água ao secar e enruga.',
    paint: plate([{ at: [.78, .81], radius: .08, tone: 'ouro' }], [], undefined, amount => ({
      al: { opacity: stage(amount, .35, 1), solid: true }, ar: { opacity: stage(amount, .2, 1), solid: true }, vl: { opacity: stage(amount, .1, 1), solid: true }, vr: { opacity: stage(amount, 0, 1), solid: true },
    })),
    predict: { question: 'Num cruzamento VvRr × VvRr, qual a chance de semente amarela e rugosa?', options: ['3/16', '9/16'], right: 0, why: 'Amarela tem chance 3/4 e rugosa, 1/4. Multiplicando, 3/16.' },
  },
], true);

export const geneticLinkageBiology = anatomyChapter('genetica', 'Ligação Gênica', 'Linkage', 'os cromossomos homólogos', [
  {
    art: cellArt('genes-ligados'), rail: 'Sem permuta', title: ['Vizinhos', 'viajam juntos.'], number: '50% · 50%', unit: 'Só gametas parentais',
    label: 'Genes próximos', action: 'Ver crossing-over', anchor: [.31, .28],
    marks: [
      { at: [.22, .21], to: [.02, .10], text: 'Alelo A' },
      { at: [.22, .35], to: [.02, .38], text: 'Alelo B' },
      { at: [.77, .21], to: [.98, .10], text: 'Alelo a' },
      { at: [.77, .35], to: [.98, .38], text: 'Alelo b' },
      { at: [.30, .52], to: [.04, .66], text: 'Centrômero' },
    ],
    diagram: 'Dois homólogos. No vermelho, os alelos A e B estão próximos. No azul, a e b ocupam as mesmas posições.',
    text: 'Genes próximos no mesmo cromossomo tendem a ir juntos para o gameta. Sem permuta, um AB/ab forma só dois tipos: metade AB, metade ab.',
    detail: 'No cruzamento-teste, a pista é a proporção: em vez de 1 : 1 : 1 : 1, aparecem duas classes grandes e duas pequenas, ou só duas.',
    paint: plate([{ at: [.31, .28], radius: .13, tone: 'ouro' }, { at: [.69, .28], radius: .13, tone: 'agua' }], [], undefined, amount => ({ materno: gather(.05)(amount), paterno: gather(-.05)(amount) })),
    predict: { question: 'Com 16% de recombinantes, qual a distância entre A e B?', options: ['16 centimorgans', '8 centimorgans'], right: 0, why: 'A distância é a soma das duas classes recombinantes: 8% Ab + 8% aB = 16.' },
  },
  {
    art: cellArt('genes-permutados'), rail: 'Recombinação', title: ['A troca', 'faz novos pares.'], number: 'Até 50%', unit: 'Limite de recombinantes',
    label: 'Cromátides recombinantes', action: 'Rever genes ligados', anchor: [.39, .30],
    marks: [
      { at: [.155, .70], to: [.06, .98], text: 'Parental AB' },
      { at: [.38, .27], to: [.34, .00], text: 'Recombinante Ab' },
      { at: [.61, .27], to: [.66, .00], text: 'Recombinante aB' },
      { at: [.845, .70], to: [.94, .98], text: 'Parental ab' },
    ],
    diagram: 'As quatro cromátides depois da permuta. As de fora continuam AB e ab. As do meio trocaram a ponta e viraram Ab e aB.',
    text: 'Quando a permuta ocorre entre os dois genes, as cromátides vizinhas trocam as pontas. Surgem gametas Ab e aB, sempre em menor número que os parentais.',
    detail: 'Quanto mais longe um gene do outro, maior a chance de troca. O teto é 50%: nesse ponto, os genes se comportam como independentes. Foi assim que se fizeram os primeiros mapas gênicos.',
    paint: plate([{ at: [.38, .27], radius: .10, tone: 'ouro' }, { at: [.61, .27], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ ab1: gather(.13)(amount), rec1: gather(.05)(amount), rec2: gather(-.05)(amount), ab2: gather(-.13)(amount) })),
  },
], true);

export const sexLinkedBiology = anatomyChapter('genetica', 'Herança Sexual', 'Cromossomos', 'os cromossomos X e Y', [
  {
    art: cellArt('par-xy'), rail: 'Par X e Y', title: ['O Y', 'é bem menor.'], number: 'XY', unit: 'Um só alelo no X',
    label: 'Região exclusiva do X', action: 'Ver transmissão', anchor: [.20, .79],
    marks: [
      { at: [.10, .28], to: [.02, .00], text: 'Cromossomo X' },
      { at: [.88, .20], to: [.98, .02], text: 'Região homóloga' },
      { at: [.70, .25], to: [.50, .06], text: 'Gene SRY' },
      { at: [.80, .48], to: [.94, .70], text: 'Cromossomo Y' },
      { at: [.28, .79], to: [.62, .88], text: 'Gene só do X' },
    ],
    diagram: 'X e Y duplicados. As pontas claras são regiões homólogas. A faixa verde é o SRY, no Y. A dourada é um gene que só existe no X.',
    text: 'O X tem centenas de genes que o Y não tem. O homem, XY, tem só um alelo de cada um. Por isso, um recessivo no X já aparece, como no daltonismo e na hemofilia.',
    detail: 'As pontas homólogas permitem que X e Y se pareiem na meiose. O gene SRY, no Y, dispara a formação dos testículos. Genes só do Y passam de pai para todos os filhos homens.',
    paint: plate([{ at: [.20, .79], radius: .13, tone: 'ouro' }], [], undefined, amount => ({ x: gather(.06)(amount), y: gather(-.06)(amount) })),
    predict: { question: 'Um pai daltônico passa esse alelo para quem?', options: ['Todas as filhas, nenhum filho', 'Metade dos filhos e das filhas'], right: 0, why: 'As filhas recebem o X do pai. Os filhos recebem o Y.' },
  },
  {
    art: cellArt('heranca-x'), rail: 'Transmissão', title: ['O X da mãe', 'decide o filho.'], number: '1 em 2', unit: 'Dos filhos homens',
    label: 'Filho afetado', action: 'Rever par X e Y', anchor: [.86, .76],
    marks: [
      { at: [.33, .36], to: [.06, .06], text: 'Mãe portadora' },
      { at: [.76, .27], to: [.96, .06], text: 'Pai sem o alelo' },
      { at: [.13, .84], to: [.08, .99], text: 'Filha' },
      { at: [.35, .82], to: [.35, .99], text: 'Filha portadora' },
      { at: [.62, .84], to: [.61, .99], text: 'Filho' },
      { at: [.835, .83], to: [.90, .99], text: 'Filho afetado' },
    ],
    diagram: 'Mãe com um X de faixa dourada e pai XY. Dos quatro tipos de filhos, só o que recebe esse X junto com o Y manifesta a condição.',
    text: 'A mãe portadora manda um X ou outro, com chance igual. A filha recebe outro X do pai, que cobre o alelo. O filho recebe o Y, e o alelo aparece.',
    detail: 'Leia bem a pergunta. Entre todos os filhos, 1/4 é menino afetado. Se já se sabe que é menino, a chance é 1/2.',
    paint: plate([{ at: [.86, .76], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ f0: arrive(.10, -.14)(amount), f1: arrive(.04, -.14)(amount), f2: arrive(-.04, -.14)(amount), f3: arrive(-.10, -.14)(amount) })),
    predict: { question: 'Mãe portadora, pai sem o alelo: qual a chance de nascer um menino afetado?', options: ['1/4', '1/2'], right: 0, why: 'É 1/2 de ser menino vezes 1/2 de receber o X com o alelo.' },
  },
], true);

export const epistasisBiology = anatomyChapter('genetica', 'Segunda Lei de Mendel e interação gênica', 'Dois genes', 'o pigmento no pelo e na pele', [
  {
    art: cellArt('pelo-pigmento'), rail: 'Epistasia', title: ['Um gene', 'esconde outro.'], number: '9 : 3 : 4', unit: 'Preto, chocolate e amarelo',
    label: 'Grãos de pigmento', action: 'Ver a soma de genes', anchor: [.78, .62],
    marks: [
      { at: [.20, .30], to: [.05, .06], text: 'Preto B_E_' },
      { at: [.50, .30], to: [.40, .02], text: 'Chocolate bbE_' },
      { at: [.80, .30], to: [.96, .06], text: 'Amarelo __ee' },
      { at: [.20, .62], to: [.03, .70], text: 'Grãos de pigmento' },
      { at: [.50, .81], to: [.40, .98], text: 'Melanócito' },
      { at: [.90, .65], to: [.97, .84], text: 'Glândula sebácea' },
    ],
    diagram: 'Três pelos de labrador em corte, com o folículo aberto. No preto e no chocolate, muitos grãos escuros. No amarelo, poucos e claros.',
    text: 'Em labradores, o gene B decide se o pigmento escuro é preto ou chocolate. O gene E decide se ele chega ao pelo. Com ee, o pelo fica amarelo, seja qual for o B.',
    detail: 'Um gene que esconde o efeito de outro é epistático. Em EeBb × EeBb, saem 9 pretos, 3 chocolates e 4 amarelos: as duas últimas classes do 9 : 3 : 3 : 1 se juntam.',
    paint: plate([{ at: [.78, .62], radius: .09, tone: 'ouro' }], [], undefined, amount => ({ preto: { dy: stage(amount, .03, 0), solid: true }, chocolate: { dy: stage(amount, .03, 0), solid: true }, amarelo: { dy: stage(amount, .03, 0), solid: true } })),
    predict: { question: 'Qual a cor de um labrador BBee?', options: ['Amarelo', 'Preto'], right: 0, why: 'Com ee, o pigmento escuro não chega ao pelo, mesmo com BB.' },
  },
  {
    art: cellArt('pele-melanina'), rail: 'Poligenia', title: ['Muitos genes', 'se somam.'], number: 'Gradação', unit: 'Herança quantitativa',
    label: 'Melanina nas células', anchor: [.68, .33],
    marks: [
      { at: [.115, .42], to: [.05, .00], text: 'Melanócito' },
      { at: [.31, .25], to: [.32, .00], text: 'Célula da epiderme' },
      { at: [.69, .30], to: [.70, .00], text: 'Grãos de melanina' },
      { at: [.49, .68], to: [.50, .99], text: 'Vaso sanguíneo' },
      { at: [.87, .70], to: [.90, .99], text: 'Derme' },
    ],
    diagram: 'Cinco blocos de pele em corte. Todos têm o mesmo número de melanócitos. Muda a quantidade de melanina que eles entregam às células.',
    text: 'A cor da pele depende de muitos genes, e o efeito de cada um se soma. Por isso há uma gradação contínua, não duas ou três classes.',
    detail: 'O número de melanócitos é parecido em todas as pessoas. O que varia é a melanina produzida e o tamanho dos grãos. O sol também aumenta a produção: genes e ambiente atuam juntos.',
    paint: plate([{ at: [.68, .33], radius: .08, tone: 'ouro' }], [], undefined, amount => ({ p0: gather(.03)(amount), p1: gather(.015)(amount), p2: { scale: 1, solid: true }, p3: gather(-.015)(amount), p4: gather(-.03)(amount) })),
    predict: { question: 'Por que uma herança poligênica gera uma gradação?', options: ['Vários genes somam efeitos', 'Um único gene tem dois alelos'], right: 0, why: 'Muitas combinações de alelos dão muitos valores próximos.' },
  },
], true);
