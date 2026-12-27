import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/** Bioquímica esculpida: origem da vida, água e sais, reservas, proteínas e enzimas. */
export const originOfLifeBiology = anatomyChapter('citologia', 'Origem das primeiras células', 'Primeiros compartimentos', 'o compartimento em corte', [
  {
    art: cellArt('coacervado'), rail: 'Gota', title: ['Uma gota', 'reúne.'], number: 'Oparin', unit: 'Coacervado, sem membrana',
    label: 'Interior concentrado', action: 'Ver a bicamada', anchor: [.48, .52],
    marks: [
      { at: [.30, .28], to: [.30, .03], text: 'Limite entre líquidos' },
      { at: [.57, .60], to: [.80, .97], text: 'Moléculas reunidas' },
      { at: [.93, .40], to: [.90, .16], text: 'Meio diluído' },
    ],
    diagram: 'Gota aberta em corte. Moléculas se concentram dentro dela e ficam raras no meio ao redor. Não há membrana.',
    text: 'Na hipótese de Oparin, moléculas orgânicas se juntaram em gotas dentro da água, os coacervados. Dentro delas a concentração era maior que fora.',
    detail: 'O coacervado cresce ao incorporar moléculas e pode se partir em dois, mas não tem controle genético. É um modelo de como surgiram regiões separadas do meio.',
    paint: plate([{ at: [.48, .52], radius: .16, tone: 'ouro' }]),
    predict: { question: 'Onde existe uma bicamada delimitando o interior?', options: ['Na gota deste modelo', 'Na vesícula de lipídios'], right: 1, why: 'A vesícula tem uma bicamada lipídica. O coacervado é uma gota delimitada pelo contato entre dois líquidos.' },
  },
  {
    art: cellArt('protocelula'), rail: 'Vesícula', title: ['Um limite', 'de lipídios.'], number: '2', unit: 'Camadas de lipídios',
    label: 'Bicamada', anchor: [.20, .30],
    marks: [
      { at: [.17, .55], to: [.10, .97], text: 'Bicamada lipídica' },
      { at: [.48, .46], to: [.52, .02], text: 'Moléculas informativas' },
      { at: [.70, .20], to: [.90, .05], text: 'Face externa' },
    ],
    diagram: 'Vesícula aberta em corte, com duas camadas de lipídios em volta de água e de moléculas em forma de fita.',
    text: 'Lipídios em água se fecham sozinhos em vesículas. A bicamada separa o interior e seleciona parte do que passa.',
    detail: 'O salto para a vida exigiria também uma molécula capaz de guardar informação e se copiar. A hipótese do mundo de RNA propõe que o RNA fez esse papel. A sequência exata ainda é pesquisada.',
    paint: plate([{ at: [.48, .46], radius: .13, tone: 'coral' }]),
  },
]);

export const waterSaltsBiology = anatomyChapter('bioquimica', 'Água e sais minerais', 'Compostos inorgânicos', 'as moléculas ao redor do íon', [
  {
    art: cellArt('agua-cation'), rail: 'Cátion', title: ['A água', 'se orienta.'], number: 'O', unit: 'Lado parcialmente negativo',
    label: 'Cátion', action: 'Trocar por um ânion', anchor: [.49, .49],
    marks: [
      { at: [.49, .49], to: [.14, .72], text: 'Cátion' },
      { at: [.595, .43], to: [.88, .30], text: 'Oxigênio perto do íon' },
      { at: [.575, .635], to: [.66, .94], text: 'Hidrogênio para fora' },
    ],
    diagram: 'Seis moléculas de água cercam um íon positivo, com o oxigênio voltado para ele.',
    text: 'A molécula de água é polar. Perto de um íon positivo, o lado do oxigênio se volta para ele. As águas mais distantes ficam em qualquer posição.',
    detail: 'O oxigênio atrai mais os elétrons e fica parcialmente negativo; os hidrogênios ficam parcialmente positivos. A água cerca os íons e os separa: por isso dissolve sais.',
    paint: plate([{ at: [.49, .49], radius: .12, tone: 'ouro' }]),
    predict: { question: 'Que parte da água tende a se voltar para um ânion?', options: ['O lado dos hidrogênios', 'O lado do oxigênio'], right: 0, why: 'Os hidrogênios têm carga parcial positiva e se orientam em direção ao íon com carga negativa.' },
  },
  {
    art: cellArt('agua-anion'), rail: 'Ânion', title: ['O outro', 'lado encosta.'], number: 'H', unit: 'Lado parcialmente positivo',
    label: 'Ânion', action: 'Ver o sal no osso', anchor: [.49, .49],
    marks: [
      { at: [.46, .47], to: [.14, .70], text: 'Ânion' },
      { at: [.612, .425], to: [.88, .28], text: 'Hidrogênio perto do íon' },
      { at: [.61, .665], to: [.62, .96], text: 'Oxigênio para fora' },
    ],
    diagram: 'Seis moléculas de água cercam um íon negativo, cada uma com um hidrogênio voltado para ele.',
    text: 'Perto de um íon negativo, são os hidrogênios que se aproximam. A mesma molécula acomoda os dois tipos de carga.',
    detail: 'Dissolvidos assim, os íons trabalham na célula: Na⁺ e K⁺ participam do impulso nervoso, e o Ca²⁺ dispara a contração muscular.',
    paint: plate([{ at: [.49, .49], radius: .14, tone: 'verde' }]),
  },
  {
    art: cellArt('osso'), rail: 'Osso', title: ['Sal que', 'sustenta.'], number: 'Cálcio', unit: 'Fosfato que endurece o osso',
    label: 'Osso esponjoso', anchor: [.52, .36],
    marks: [
      { at: [.86, .42], to: [.90, .72], text: 'Osso compacto' },
      { at: [.52, .30], to: [.16, .05], text: 'Osso esponjoso' },
      { at: [.48, .82], to: [.86, .93], text: 'Medula óssea' },
    ],
    diagram: 'Cabeça de um osso longo serrada ao meio: casca compacta por fora, malha esponjosa por dentro e medula na haste.',
    text: 'Nem todo sal está dissolvido. No osso, o fosfato de cálcio forma cristais entre fibras de colágeno e dá rigidez à peça.',
    detail: 'O osso também é reserva: quando falta cálcio no sangue, parte dele sai daqui. O carbonato de cálcio faz papel parecido nas conchas.',
    paint: plate([{ at: [.52, .34], radius: .2, tone: 'ouro' }]),
  },
]);

export const energyReservesBiology = anatomyChapter('bioquimica', 'Carboidratos e lipídios', 'Reserva e estrutura', 'a estrutura ampliada', [
  {
    art: cellArt('glicogenio'), rail: 'Glicogênio', title: ['Reserva', 'em ramos.'], number: 'Glicose', unit: 'Unidade que se repete',
    label: 'Centro do grânulo', action: 'Ver a celulose', anchor: [.48, .50],
    marks: [
      { at: [.475, .50], to: [.10, .60], text: 'Proteína central' },
      { at: [.84, .53], to: [.92, .84], text: 'Cadeia de glicose' },
      { at: [.52, .26], to: [.36, .00], text: 'Ramificação' },
    ],
    diagram: 'Grânulo de glicogênio: cadeias de glicose saem do centro e se dividem muitas vezes.',
    text: 'O glicogênio guarda glicose no fígado e nos músculos. A cadeia se divide muitas vezes, e a glicose pode ser retirada de várias pontas ao mesmo tempo.',
    detail: 'O amido, reserva das plantas, também é feito de glicose, com menos ramos. No centro do grânulo fica a proteína que inicia a cadeia.',
    paint: plate([{ at: [.48, .50], radius: .16, tone: 'ouro' }]),
    predict: { question: 'Amido e celulose são feitos de qual unidade?', options: ['Ambos de glicose', 'Só o amido é de glicose'], right: 0, why: 'Os dois são polímeros de glicose. O que muda é o tipo de ligação, e com ela a forma da cadeia.' },
  },
  {
    art: cellArt('celulose'), rail: 'Celulose', title: ['A mesma', 'glicose, reta.'], number: 'β', unit: 'Ligação que alinha as cadeias',
    label: 'Cadeias paralelas', action: 'Ver a reserva de gordura', anchor: [.24, .62],
    marks: [
      { at: [.20, .55], to: [.14, .06], text: 'Cadeias de glicose' },
      { at: [.52, .30], to: [.44, .03], text: 'Microfibrila' },
      { at: [.80, .45], to: [.84, .95], text: 'Fibra da parede' },
    ],
    diagram: 'Fibra de celulose aberta na ponta. Dela saem microfibrilas e, de cada uma, cadeias retas de glicose lado a lado.',
    text: 'Na celulose, a ligação entre as glicoses deixa a cadeia reta. Muitas cadeias se prendem lado a lado e formam fibras resistentes, na parede da célula vegetal.',
    detail: 'Nossas enzimas quebram a ligação α do amido, mas não a β da celulose. Por isso ela atravessa o intestino como fibra alimentar.',
    paint: plate([{ at: [.22, .60], radius: .13, tone: 'ouro' }]),
  },
  {
    art: cellArt('adiposo'), rail: 'Gordura', title: ['Reserva', 'em gotas.'], number: '9 kcal', unit: 'Por grama; carboidrato rende 4',
    label: 'Gota de gordura', anchor: [.50, .50],
    marks: [
      { at: [.46, .42], to: [.50, .03], text: 'Triglicerídeos' },
      { at: [.20, .62], to: [.10, .95], text: 'Núcleo na borda' },
      { at: [.52, .86], to: [.66, .97], text: 'Citoplasma fino' },
    ],
    diagram: 'Célula de gordura aberta: uma gota enorme ocupa quase tudo e empurra o núcleo para a borda.',
    text: 'A célula de gordura guarda triglicerídeos numa gota que ocupa quase todo o espaço. O citoplasma vira uma camada fina e o núcleo vai para a borda.',
    detail: 'Cada triglicerídeo reúne glicerol e três ácidos graxos. A gordura rende mais que o dobro de energia por grama e não retém água, o que deixa a reserva leve.',
    paint: plate([{ at: [.50, .48], radius: .18, tone: 'ouro' }]),
  },
]);

export const proteinStructureBiology = anatomyChapter('bioquimica', 'Estrutura das proteínas', 'Dobramento', 'a proteína', [
  {
    art: cellArt('proteina-cadeia'), rail: 'Cadeia', title: ['Uma fila', 'se dobra.'], number: '20', unit: 'Tipos de aminoácidos',
    label: 'Mesma cadeia', action: 'Ver as peças do dobramento', anchor: [.80, .50],
    marks: [
      { at: [.30, .17], to: [.24, .36], text: 'Sequência' },
      { at: [.86, .48], to: [.62, .48], text: 'Hélice' },
      { at: [.22, .84], to: [.12, .97], text: 'Forma dobrada' },
    ],
    diagram: 'A mesma cadeia de aminoácidos aparece esticada, enrolada em hélice e dobrada numa forma compacta.',
    text: 'A sequência de aminoácidos é a estrutura primária. Ela define como a cadeia se enrola em hélices ou folhas e, depois, como se dobra por inteiro.',
    detail: 'Cada ligação peptídica libera uma molécula de água: uma cadeia de n aminoácidos se forma com n − 1 ligações.',
    paint: plate([{ at: [.86, .48], radius: .14, tone: 'agua' }]),
    predict: { question: 'O que define todos os outros níveis da estrutura?', options: ['A sequência de aminoácidos', 'A quantidade de cadeias'], right: 0, why: 'As dobras dependem de quais radicais estão presentes e em que ordem, e isso é a sequência.' },
  },
  {
    art: cellArt('proteina-dobrada'), rail: 'Dobra', title: ['Hélices', 'e folhas.'], number: '3D', unit: 'Forma que define a função',
    label: 'Folha beta', action: 'Juntar quatro cadeias', anchor: [.55, .50],
    marks: [
      { at: [.25, .62], to: [.08, .97], text: 'Hélice alfa' },
      { at: [.65, .50], to: [.56, 1], text: 'Folha beta' },
      { at: [.66, .125], to: [.92, .03], text: 'Alça' },
    ],
    diagram: 'Proteína dobrada em desenho de fitas: hélices vermelhas em volta de uma folha de setas douradas, ligadas por alças verdes.',
    text: 'Hélices e folhas se mantêm por ligações de hidrogênio. O conjunto se dobra e assume a forma que a proteína usa para trabalhar.',
    detail: 'Calor e pH extremo desfazem as dobras: é a desnaturação. A sequência continua lá, mas sem a forma a proteína perde a função.',
    paint: plate([{ at: [.55, .50], radius: .16, tone: 'ouro' }]),
  },
  {
    art: cellArt('hemoglobina'), rail: 'Heme', title: ['Quatro', 'em uma.'], number: '4', unit: 'Cadeias e quatro grupos heme',
    label: 'Ferro do heme', action: 'Ver o colágeno', anchor: [.62, .385],
    marks: [
      { at: [.25, .30], to: [.10, .05], text: 'Cadeia alfa' },
      { at: [.80, .25], to: [.90, .05], text: 'Cadeia beta' },
      { at: [.62, .81], to: [.90, .97], text: 'Grupo heme' },
    ],
    diagram: 'Hemoglobina com quatro cadeias encaixadas. Cada uma guarda um grupo heme com um átomo de ferro no centro.',
    text: 'A hemoglobina junta duas cadeias alfa e duas beta: isso é estrutura quaternária. Em cada cadeia, o ferro do heme prende uma molécula de O₂.',
    detail: 'Na anemia falciforme, a troca de um único aminoácido na cadeia beta muda a forma da hemácia. Um erro na sequência aparece na função.',
    paint: plate([{ at: [.63, .38], radius: .09, tone: 'coral' }]),
  },
  {
    art: cellArt('colageno'), rail: 'Colágeno', title: ['Uma corda', 'de três.'], number: '3', unit: 'Cadeias por molécula',
    label: 'Hélice tripla', anchor: [.40, .72],
    marks: [
      { at: [.40, .74], to: [.52, .97], text: 'Hélice tripla' },
      { at: [.55, .22], to: [.30, .04], text: 'Fibra de colágeno' },
    ],
    diagram: 'Três cadeias trançadas formam uma molécula de colágeno. Atrás, muitas moléculas lado a lado formam a fibra.',
    text: 'No colágeno, três cadeias se trançam como corda. Muitas moléculas lado a lado formam fibras que resistem a puxões, na pele, nos tendões e nos ossos.',
    detail: 'A vitamina C é necessária para estabilizar essa hélice. Sem ela surge o escorbuto, com gengivas que sangram e feridas que não fecham.',
    paint: plate([{ at: [.40, .74], radius: .16, tone: 'coral' }]),
  },
]);

export const enzymesBiology = anatomyChapter('bioquimica', 'Enzimas', 'Encaixe induzido', 'a enzima em corte', [
  {
    art: cellArt('enzima-aberta'), rail: 'Encontro', title: ['O substrato', 'chega.'], number: 'Sítio', unit: 'Região onde ocorre a reação',
    label: 'Sítio ativo', action: 'Ver o ajuste', anchor: [.52, .64],
    marks: [
      { at: [.58, .13], to: [.92, .06], text: 'Substrato' },
      { at: [.52, .64], to: [.20, .99], text: 'Sítio ativo' },
      { at: [.80, .64], to: [.92, .94], text: 'Enzima' },
    ],
    diagram: 'Enzima feita de aminoácidos, com uma fenda no centro forrada pelos aminoácidos do sítio ativo. O substrato se aproxima por cima.',
    text: 'O substrato entra numa cavidade da enzima, o sítio ativo. Só moléculas de forma compatível se encaixam ali: é a especificidade.',
    detail: 'Quase toda enzima é proteína. Algumas moléculas de RNA também aceleram reações: são as ribozimas.',
    // O substrato desce até a fenda; a etapa seguinte mostra o encaixe.
    paint: plate([{ at: [.50, .60], radius: .16, tone: 'ouro' }], [], undefined, amount => ({
      coral: { dy: stage(amount, 0, .20), solid: true }, ouro: { dy: stage(amount, 0, .20), solid: true },
    })),
    predict: { question: 'O que a enzima diminui?', options: ['A energia de ativação', 'A energia dos produtos'], right: 0, why: 'Ela baixa a barreira para a reação começar. A energia de reagentes e produtos continua a mesma.' },
  },
  {
    art: cellArt('enzima-ajustada'), rail: 'Ajuste', title: ['A enzima', 'se molda.'], number: 'Eₐ ↓', unit: 'Menor energia de ativação',
    label: 'Encaixe', action: 'Soltar os produtos', anchor: [.50, .36],
    marks: [
      { at: [.45, .33], to: [.50, .00], text: 'Substrato encaixado' },
      { at: [.82, .28], to: [.94, .94], text: 'Lado que se fechou' },
    ],
    diagram: 'A enzima se fecha sobre o substrato, que fica ajustado dentro do sítio ativo.',
    text: 'Ao tocar o substrato, a enzima muda um pouco de forma e o abraça. Esse encaixe induzido facilita a reação e diminui a energia de ativação.',
    detail: 'O modelo antigo, de chave e fechadura, supunha um sítio rígido. O encaixe induzido explica melhor o que se observa.',
    paint: plate([{ at: [.50, .42], radius: .13, tone: 'coral' }]),
  },
  {
    art: cellArt('enzima-produtos'), rail: 'Produtos', title: ['Sai inteira', 'e recomeça.'], number: 'Intacta', unit: 'A mesma enzima, muitas vezes',
    label: 'Enzima livre', action: 'Aquecer demais', anchor: [.50, .60],
    marks: [
      { at: [.33, .19], to: [.10, .04], text: 'Produto' },
      { at: [.70, .12], to: [.88, .04], text: 'Produto' },
      { at: [.50, .78], to: [.26, .97], text: 'Enzima intacta' },
    ],
    diagram: 'Dois produtos se afastam da enzima, que volta a ficar aberta.',
    text: 'Os produtos saem e a enzima volta à forma aberta, pronta para outro substrato. Ela participa da reação sem ser consumida.',
    detail: 'Por isso pouca enzima processa muito substrato. Quando todos os sítios estão ocupados, pôr mais substrato já não acelera a reação.',
    paint: plate([{ at: [.50, .60], radius: .14, tone: 'verde' }], [], undefined, amount => ({
      coral: { dx: stage(amount, .06, 0), dy: stage(amount, .24, 0), solid: true },
      ouro: { dx: stage(amount, -.13, 0), dy: stage(amount, .30, 0), solid: true },
    })),
    predict: { question: 'Por que o calor excessivo para a enzima?', options: ['Ela perde a forma', 'Ela vira substrato'], right: 0, why: 'O calor desfaz as dobras da proteína e destrói o formato do sítio ativo.' },
  },
  {
    art: cellArt('enzima-desnaturada'), rail: 'Calor', title: ['Sem forma,', 'sem função.'], number: '≈ 37 °C', unit: 'Temperatura ótima usual no corpo',
    label: 'Sítio desfeito', anchor: [.42, .42],
    marks: [
      { at: [.42, .42], to: [.50, .03], text: 'Partes do sítio ativo' },
      { at: [.80, .45], to: [.84, .95], text: 'Cadeia aberta' },
    ],
    diagram: 'A enzima perdeu as dobras e virou uma cadeia solta. Os aminoácidos do sítio ativo ficaram espalhados.',
    text: 'Com calor demais, as dobras se desfazem e os aminoácidos do sítio ativo se separam. A cadeia continua inteira, mas não trabalha mais.',
    detail: 'No frio a enzima só fica lenta e volta ao normal quando aquece. O pH também conta: a pepsina age em pH 2, no estômago; a tripsina, em pH alcalino, no intestino.',
    paint: plate([{ at: [.42, .42], radius: .1, tone: 'ouro' }]),
  },
]);
