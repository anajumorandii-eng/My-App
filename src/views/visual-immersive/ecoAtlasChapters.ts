import { anatomyChapter } from './anatomyChapters';
import { stage } from './atlasPieces';
import { cellArt, plate } from './cellAtlasChapters';

/**
 * Fotossíntese, ecologia e evolução em maquete. O solo aparece sempre cortado,
 * porque é nele que está metade da explicação: raiz, nódulo, lençol, carvão.
 * Onde o capítulo compara dois estados, as duas maquetes têm a mesma forma, e
 * a diferença que se vê é a que importa.
 */
const show = (from = 0) => (amount: number) => ({ opacity: stage(amount, from, 1), solid: true });
const slide = (dx: number, dy = 0) => (amount: number) => ({ dx: stage(amount, dx, 0), dy: stage(amount, dy, 0), solid: true });
const arrive = (dx: number, dy = 0) => (amount: number) => ({ ...slide(dx, dy)(amount), opacity: stage(amount, 0, 1) });
const grow = (from = .85) => (amount: number) => ({ scale: stage(amount, from, 1), opacity: stage(amount, .3, 1), solid: true });

export const photosynthesisBiology = anatomyChapter('bioenergetica', 'Fotossíntese e quimiossíntese', 'Etapa', 'o cloroplasto em corte', [
  {
    art: cellArt('cloroplasto-corte'), rail: 'Cloroplasto', title: ['Uma fábrica', 'em dois setores.'], number: '2 etapas', unit: 'Tilacoide e estroma',
    label: 'Granum', action: 'Ver a fase clara', anchor: [.455, .54],
    marks: [
      { at: [.30, .42], to: [.16, .03], text: 'Tilacoides' },
      { at: [.455, .60], to: [.36, .98], text: 'Granum' },
      { at: [.66, .22], to: [.70, .02], text: 'Estroma' },
      { at: [.74, .69], to: [.90, .94], text: 'Amido' },
      { at: [.22, .71], to: [.06, .92], text: 'DNA próprio' },
      { at: [.94, .42], to: [.97, .14], text: 'Membrana externa' },
    ],
    diagram: 'Cloroplasto aberto ao meio: duas membranas em volta e pilhas de discos verdes no líquido interno.',
    text: 'O cloroplasto separa o trabalho. Nos tilacoides, discos cheios de clorofila, a luz vira ATP e NADPH. No estroma, o líquido em volta, essa energia monta açúcar com o CO₂.',
    detail: 'Ele tem DNA, ribossomos e membrana dupla, como a mitocôndria: são pistas da origem por endossimbiose. A clorofila absorve azul e vermelho e reflete o verde.',
    paint: plate([{ at: [.455, .54], radius: .10, tone: 'ouro' }], [], undefined, amount => ({ grana: grow(.9)(amount), estroma: show()(amount) })),
    predict: { question: 'Por que a folha é verde?', options: ['A clorofila reflete a luz verde', 'A clorofila absorve a luz verde'], right: 0, why: 'A cor que vemos é a que sobra. O azul e o vermelho são os mais absorvidos.' },
  },
  {
    art: cellArt('tilacoide-membrana'), rail: 'Fase clara', title: ['A luz', 'quebra a água.'], number: 'H₂O → O₂', unit: 'Fotólise da água',
    label: 'Fotossistema II', action: 'Ver o ciclo de Calvin', anchor: [.19, .49],
    marks: [
      { at: [.17, .40], to: [.10, .10], text: 'Fotossistema II' },
      { at: [.38, .46], to: [.34, .08], text: 'Citocromo' },
      { at: [.57, .46], to: [.57, .10], text: 'Fotossistema I' },
      { at: [.80, .22], to: [.95, .08], text: 'ATP sintase' },
      { at: [.09, .73], to: [.05, .97], text: 'Água' },
      { at: [.25, .81], to: [.26, .99], text: 'O₂' },
      { at: [.62, .73], to: [.66, .98], text: 'Prótons' },
    ],
    diagram: 'Membrana do tilacoide em corte, com quatro complexos. Água e O₂ do lado de dentro; a cabeça da ATP sintase do lado do estroma.',
    text: 'A luz arranca elétrons da clorofila. A água é quebrada para repor esses elétrons, e o O₂ sai como sobra. Os elétrons seguem pela membrana e terminam no NADPH.',
    detail: 'No caminho, os prótons se acumulam dentro do tilacoide. Ao sair pela ATP sintase, eles a fazem girar, e ela monta ATP. O oxigênio que respiramos vem da água, não do CO₂.',
    paint: plate([{ at: [.19, .49], radius: .08, tone: 'ouro' }], [{ path: [[.20, .46], [.50, .65], [.53, .69], [.68, .30]], tone: 'ouro' }, { path: [[.55, .80], [.82, .74], [.82, .46], [.80, .24]], tone: 'coral' }], undefined, amount => ({ foto: show(.2)(amount), sintase: slide(0, -.05)(amount), eletrons: arrive(-.04)(amount), agua: arrive(-.03, .04)(amount), protons: arrive(0, -.08)(amount) })),
    predict: { question: 'De onde vem o O₂ da fotossíntese?', options: ['Da água', 'Do gás carbônico'], right: 0, why: 'Quando se marca o oxigênio da água, é ele que aparece no gás liberado.' },
  },
  {
    art: cellArt('cloroplasto-corte'), rail: 'Ciclo de Calvin', title: ['O ar', 'vira açúcar.'], number: 'CO₂ → açúcar', unit: 'No estroma, com ATP e NADPH',
    label: 'Estroma', anchor: [.61, .80],
    marks: [
      { at: [.61, .80], to: [.70, .98], text: 'Estroma' },
      { at: [.435, .28], to: [.40, .02], text: 'Amido' },
      { at: [.30, .42], to: [.13, .05], text: 'ATP e NADPH' },
    ],
    diagram: 'O mesmo cloroplasto, com destaque para o líquido entre as pilhas de tilacoides.',
    text: 'No estroma, a enzima rubisco prende o CO₂ a um açúcar de cinco carbonos. O ATP e o NADPH da fase clara pagam a conta. O produto forma glicose, sacarose e amido.',
    detail: 'O ciclo não usa luz direto, mas para no escuro, sem ATP nem NADPH. Na quimiossíntese, certas bactérias fixam CO₂ com a energia de reações inorgânicas, como a oxidação da amônia.',
    paint: plate([{ at: [.61, .80], radius: .08, tone: 'agua' }], [{ path: [[1, .50], [.86, .66], [.74, .76], [.62, .80]], tone: 'agua' }, { path: [[.62, .60], [.67, .67], [.67, .73], [.62, .80]], tone: 'ouro' }], undefined, amount => ({ estroma: show(.2)(amount) })),
    predict: { question: 'O ciclo de Calvin continua a noite toda?', options: ['Não, faltam ATP e NADPH', 'Sim, ele não precisa de luz'], right: 0, why: 'Ele depende do que a fase clara fabrica, e o estoque acaba logo.' },
  },
], true);

export const nitrogenCycleBiology = anatomyChapter('ecologia', 'Ciclo do nitrogênio', 'Transformação', 'o ciclo do nitrogênio', [
  {
    art: cellArt('leguminosa-nodulos'), rail: 'Fixação', title: ['Muito no ar,', 'pouco à mão.'], number: '78%', unit: 'Do ar é nitrogênio (N₂)',
    label: 'Nódulos', action: 'Abrir um nódulo', anchor: [.50, .68],
    marks: [
      { at: [.24, .175], to: [.10, .06], text: 'N₂ do ar' },
      { at: [.52, .28], to: [.80, .06], text: 'Leguminosa' },
      { at: [.37, .70], to: [.10, .60], text: 'Nódulo' },
      { at: [.62, .72], to: [.92, .64], text: 'Raiz' },
    ],
    diagram: 'Pé de leguminosa sobre o solo cortado. As raízes têm bolinhas rosadas, os nódulos, e há moléculas de N₂ no ar.',
    text: 'O nitrogênio entra em proteínas e no DNA. Quase quatro quintos do ar são N₂, mas a planta não consegue usá-lo assim. Feijão e soja abrigam nos nódulos bactérias que conseguem.',
    detail: 'Por isso se planta leguminosa entre duas safras: é a adubação verde. Ao apodrecer, ela deixa nitrogênio no solo. Relâmpagos e a indústria de adubo também fixam N₂.',
    paint: plate([{ at: [.50, .68], radius: .13, tone: 'coral' }], [{ path: [[.16, .32], [.28, .48], [.38, .60], [.46, .68]], tone: 'agua' }], undefined, amount => ({ nodulos: show()(amount), gas: arrive(0, -.05)(amount) })),
    predict: { question: 'Uma planta de milho aproveita o N₂ do ar sozinha?', options: ['Não, falta a enzima para quebrá-lo', 'Sim, pelos estômatos'], right: 0, why: 'A ligação tripla do N₂ é muito forte. Só alguns procariontes têm a enzima.' },
  },
  {
    art: cellArt('nodulo-corte'), rail: 'Nódulo', title: ['Casa', 'por adubo.'], number: 'N₂ → NH₃', unit: 'Bactérias Rhizobium',
    label: 'Célula com bactérias', action: 'Ver o solo', anchor: [.49, .45],
    marks: [
      { at: [.17, .21], to: [.06, .08], text: 'N₂' },
      { at: [.82, .23], to: [.94, .08], text: 'Amônio' },
      { at: [.44, .50], to: [.08, .58], text: 'Bactérias' },
      { at: [.745, .48], to: [.95, .60], text: 'Vaso' },
      { at: [.50, .78], to: [.46, .99], text: 'Raiz' },
    ],
    diagram: 'Nódulo cortado ao meio, preso à raiz. As células rosadas estão cheias de bactérias; vasos azuis abraçam o nódulo.',
    text: 'Dentro das células do nódulo vivem bactérias do gênero Rhizobium. Elas transformam N₂ em amônia, e a planta a usa. Em troca, recebem açúcar. É um mutualismo.',
    detail: 'O rosa vem da leg-hemoglobina, parente da nossa hemoglobina. Ela segura o oxigênio, que estragaria a enzima fixadora. No solo e na água, há fixadoras livres, como as cianobactérias.',
    paint: plate([{ at: [.49, .45], radius: .13, tone: 'coral' }], [{ path: [[.17, .21], [.23, .27], [.30, .34], [.36, .40]], tone: 'agua' }, { path: [[.62, .42], [.68, .35], [.75, .29], [.82, .23]], tone: 'ouro' }], undefined, amount => ({ vasos: show(.4)(amount), gas: show()(amount) })),
    predict: { question: 'O que a bactéria ganha com a parceria?', options: ['Açúcar e abrigo', 'Nitrogênio da planta'], right: 0, why: 'Fixar N₂ gasta muito ATP. A planta paga essa energia com açúcar.' },
  },
  {
    art: cellArt('solo-bacterias'), rail: 'No solo', title: ['Com ar, sobe.', 'Sem ar, foge.'], number: 'NH₄⁺ → NO₃⁻ → N₂', unit: 'Nitrificação e desnitrificação',
    label: 'Desnitrificantes', anchor: [.76, .60],
    marks: [
      { at: [.28, .70], to: [.04, .98], text: 'Nitrosomonas' },
      { at: [.26, .85], to: [.32, .99], text: 'Nitrobacter' },
      { at: [.24, .36], to: [.18, .04], text: 'Solo com ar' },
      { at: [.88, .55], to: [.98, .20], text: 'Solo encharcado' },
      { at: [.72, .70], to: [.72, .99], text: 'Pseudomonas' },
      { at: [.71, .06], to: [.50, .04], text: 'N₂' },
    ],
    diagram: 'Dois solos ampliados. No da esquerda há ar entre os grãos; no da direita, água. As bactérias mudam de um para o outro.',
    text: 'No solo arejado, Nitrosomonas faz nitrito com o amônio, e Nitrobacter faz nitrato, a forma mais absorvida pelas raízes. No solo encharcado, outras bactérias devolvem N₂ ao ar.',
    detail: 'As nitrificantes são quimiossintetizantes e precisam de O₂. As desnitrificantes respiram nitrato quando o O₂ falta. Já os decompositores soltam amônia dos restos e da urina: é a amonificação.',
    paint: plate([{ at: [.76, .60], radius: .10, tone: 'coral' }], [{ path: [[.72, .50], [.74, .34], [.72, .20], [.71, .08]], tone: 'agua' }], undefined, amount => ({ nitro: show()(amount), nitra: show()(amount), desni: show()(amount), gas: arrive(0, .16)(amount) })),
    predict: { question: 'O que um solo encharcado faz com o nitrato?', options: ['Perde nitrogênio para o ar', 'Acumula nitrato'], right: 0, why: 'Sem O₂, as desnitrificantes usam o nitrato e soltam N₂.' },
  },
], true);

export const carbonCycleBiology = anatomyChapter('ecologia', 'Ciclo do carbono', 'Fluxo', 'os reservatórios de carbono', [
  {
    art: cellArt('floresta-carbono'), rail: 'Entrada', title: ['Madeira', 'feita de ar.'], number: 'CO₂ → açúcar', unit: 'Fotossíntese',
    label: 'Copa', action: 'Ver a volta', anchor: [.34, .22],
    marks: [
      { at: [.08, .09], to: [.05, .01], text: 'CO₂' },
      { at: [.40, .14], to: [.42, .01], text: 'Folha' },
      { at: [.34, .46], to: [.08, .44], text: 'Tronco' },
      { at: [.34, .74], to: [.08, .78], text: 'Raiz' },
      { at: [.68, .44], to: [.94, .34], text: 'Consumidor' },
    ],
    diagram: 'Árvore, veado e cogumelos sobre o solo cortado, com moléculas de CO₂ em volta.',
    text: 'O carbono do tronco veio do ar. A folha capta CO₂ e o prende em açúcares, que viram madeira, raiz e fruto. Quem come a planta passa a carregar esse carbono.',
    detail: 'Uma floresta em crescimento guarda mais carbono do que devolve. A floresta madura fica perto do equilíbrio, mas é um estoque enorme: queimá-la solta tudo de uma vez.',
    paint: plate([{ at: [.34, .22], radius: .16, tone: 'verde' }], [{ path: [[.06, .10], [.12, .13], [.18, .16], [.24, .20]], tone: 'agua' }, { path: [[.34, .32], [.34, .50], [.33, .66], [.28, .78]], tone: 'ouro' }], undefined, amount => ({ arvore: grow(.9)(amount), cervo: show(.3)(amount), fungos: show(.3)(amount), gas: arrive(0, -.04)(amount) })),
    predict: { question: 'De onde vem a maior parte da massa seca de uma árvore?', options: ['Do CO₂ do ar', 'Da terra'], right: 0, why: 'Do solo vêm água e sais. O carbono da madeira entrou pelas folhas.' },
  },
  {
    art: cellArt('floresta-carbono'), rail: 'Volta', title: ['Todos', 'devolvem.'], number: 'Açúcar → CO₂', unit: 'Respiração e decomposição',
    label: 'Decompositores', action: 'Ver os fósseis', anchor: [.78, .56],
    marks: [
      { at: [.80, .56], to: [.96, .66], text: 'Fungo' },
      { at: [.77, .70], to: [.96, .82], text: 'Hifas' },
      { at: [.70, .46], to: [.52, .30], text: 'Respiração' },
      { at: [.86, .26], to: [.96, .10], text: 'CO₂' },
    ],
    diagram: 'A mesma cena, com destaque para o veado e os cogumelos sobre um tronco caído.',
    text: 'Planta, bicho, fungo e bactéria respiram e devolvem CO₂. A planta também, dia e noite. Os decompositores fecham a conta: sem eles, o carbono ficaria preso nos restos.',
    detail: 'Sem O₂, em pântanos, aterros e no estômago do boi, a decomposição solta metano. Ele aquece mais que o CO₂, molécula por molécula, mas dura menos no ar.',
    paint: plate([{ at: [.78, .56], radius: .09, tone: 'ouro' }], [{ path: [[.80, .54], [.86, .44], [.88, .34], [.87, .24]], tone: 'coral' }, { path: [[.55, .38], [.60, .28], [.62, .16], [.66, .07]], tone: 'coral' }], undefined, amount => ({ arvore: { solid: true }, cervo: { solid: true }, fungos: grow(.8)(amount), gas: arrive(0, .08)(amount) })),
    predict: { question: 'As plantas respiram?', options: ['Sim, dia e noite', 'Só à noite'], right: 0, why: 'De dia, a fotossíntese costuma superar a respiração e esconde o CO₂ que ela solta.' },
  },
  {
    art: cellArt('costa-fossil'), rail: 'Fósseis', title: ['Eras', 'num século.'], number: 'Fóssil → CO₂', unit: 'Queima de carvão e petróleo',
    label: 'Petróleo', anchor: [.70, .80],
    marks: [
      { at: [.76, .10], to: [.94, .05], text: 'CO₂ da queima' },
      { at: [.11, .60], to: [.03, .30], text: 'Plâncton calcário' },
      { at: [.24, .87], to: [.05, .98], text: 'Calcário' },
      { at: [.78, .68], to: [.98, .60], text: 'Carvão' },
      { at: [.72, .80], to: [.96, .98], text: 'Petróleo' },
      { at: [.385, .47], to: [.40, .28], text: 'CO₂ no mar' },
    ],
    diagram: 'Corte da costa: mar com plâncton, camadas de calcário, carvão e petróleo, e uma usina soltando fumaça.',
    text: 'Carvão e petróleo são restos de seres vivos enterrados há milhões de anos. Queimá-los devolve em décadas o carbono que levou eras para sair do ar.',
    detail: 'O mar absorve cerca de um quarto desse CO₂. Ele forma ácido carbônico e deixa a água menos alcalina, o que dificulta a vida de corais e conchas de calcário.',
    paint: plate([{ at: [.70, .80], radius: .09, tone: 'ouro' }], [{ path: [[.61, .78], [.61, .54], [.65, .31], [.76, .10]], tone: 'coral' }, { path: [[.23, .44], [.21, .51], [.22, .59], [.24, .66]], tone: 'agua' }], undefined, amount => ({ usina: show(.4)(amount), fumaca: arrive(-.05, .10)(amount), poco: show(.3)(amount), mar: show(.2)(amount) })),
    predict: { question: 'O que mais CO₂ faz com a água do mar?', options: ['Baixa o pH', 'Aumenta o pH'], right: 0, why: 'O CO₂ reage com a água e forma ácido carbônico, que solta H⁺.' },
  },
], true);

export const eutrophicationBiology = anatomyChapter('ecologia', 'Eutrofização e fluxo de energia', 'Oxigênio', 'o ecossistema aquático', [
  {
    art: cellArt('lago-limpo'), rail: 'Lago limpo', title: ['A luz', 'chega ao fundo.'], number: 'O₂ alto', unit: 'Poucos nutrientes, água clara',
    label: 'Plantas submersas', action: 'Ver o lago com esgoto', anchor: [.68, .50],
    marks: [
      { at: [.24, .42], to: [.08, .08], text: 'Bolhas de O₂' },
      { at: [.44, .43], to: [.42, .08], text: 'Peixe' },
      { at: [.72, .52], to: [.94, .08], text: 'Planta submersa' },
      { at: [.50, .69], to: [.50, .97], text: 'Fundo iluminado' },
    ],
    diagram: 'Lago em corte, com água azul e transparente, plantas até o fundo, bolhas e peixes.',
    text: 'Com pouco nitrogênio e fósforo, crescem poucas algas, e a água fica clara. A luz chega ao fundo, as plantas fazem fotossíntese e o O₂ sobra para os peixes.',
    detail: 'A energia entra pela luz e diminui a cada nível: em média, cerca de 10% passa ao seguinte. O resto sai como calor, fezes e partes não comidas. Por isso a energia não se recicla.',
    paint: plate([{ at: [.68, .50], radius: .10, tone: 'verde' }], [{ path: [[.56, .02], [.60, .20], [.64, .36], [.67, .50]], tone: 'ouro' }], undefined, amount => ({ plantas: show(.2)(amount), peixes: slide(-.03)(amount), bolhas: arrive(0, .08)(amount) })),
    predict: { question: 'Por que o lago limpo tem tanto O₂?', options: ['As plantas do fundo recebem luz', 'As algas cobrem a superfície'], right: 0, why: 'A água transparente deixa a fotossíntese acontecer até o fundo.' },
  },
  {
    art: cellArt('lago-eutrofizado'), rail: 'Eutrofização', title: ['Comida', 'que sufoca.'], number: 'DBO ↑ · O₂ ↓', unit: 'Os decompositores gastam o O₂',
    label: 'Tapete de algas', action: 'Rever o lago limpo', anchor: [.48, .26],
    marks: [
      { at: [.90, .21], to: [.95, .05], text: 'Esgoto' },
      { at: [.30, .26], to: [.20, .05], text: 'Tapete de algas' },
      { at: [.30, .60], to: [.05, .97], text: 'Bactérias' },
      { at: [.42, .62], to: [.42, .98], text: 'Peixe morto' },
      { at: [.70, .43], to: [.70, .98], text: 'Água sem luz' },
    ],
    diagram: 'O mesmo lago coberto de algas, com água verde e escura, bactérias no fundo e peixes mortos.',
    text: 'Esgoto e adubo trazem nitrogênio e fósforo, e as algas cobrem a superfície. Embaixo falta luz, e as plantas morrem. Bactérias decompõem tudo e gastam o O₂. Os peixes sufocam.',
    detail: 'A DBO mede quanto O₂ os micróbios gastam para decompor a matéria orgânica: quanto maior, mais poluída a água. Sem O₂, a decomposição segue sem ar e solta gás de cheiro ruim.',
    paint: plate([{ at: [.48, .26], radius: .16, tone: 'verde' }], [{ path: [[.88, .24], [.80, .34], [.70, .46], [.60, .58]], tone: 'coral' }], undefined, amount => ({ algas: arrive(.06, -.02)(amount), peixes: slide(0, .06)(amount), bacterias: show()(amount) })),
    predict: { question: 'O que mata os peixes na eutrofização?', options: ['A falta de O₂', 'A falta de alimento'], right: 0, why: 'O consumo de O₂ pelas bactérias passa da reposição.' },
  },
], true);

export const biomagnificationBiology = anatomyChapter('ecologia', 'Biomagnificação', 'Poluente', 'a cadeia trófica', [
  {
    art: cellArt('adiposo'), rail: 'Bioacumulação', title: ['Entra fácil,', 'não sai.'], number: 'Entrada > saída', unit: 'O poluente se dissolve na gordura',
    label: 'Gordura', action: 'Ver a cadeia', anchor: [.50, .50],
    diagram: 'Tecido adiposo ampliado: células grandes, cada uma com uma gota de gordura.',
    text: 'DDT e outros poluentes persistentes se dissolvem em gordura e quase não se quebram. O corpo não consegue mandá-los embora pela urina. Eles se guardam no tecido adiposo, ano após ano.',
    detail: 'Isso é bioacumulação: acontece dentro de um só indivíduo. O metilmercúrio também se acumula, mas fica preso às proteínas do músculo. Peixe velho costuma ter mais que peixe novo.',
    paint: plate([{ at: [.50, .50], radius: .14, tone: 'coral' }]),
    predict: { question: 'Por que o DDT não sai pela urina?', options: ['Ele quase não se dissolve em água', 'Ele é grande demais'], right: 0, why: 'A urina é água com solutos. O DDT fica na gordura.' },
  },
  {
    art: cellArt('cadeia-toxica'), rail: 'Biomagnificação', title: ['O topo', 'paga a conta.'], number: '↑ a cada nível', unit: 'Concentração do poluente',
    label: 'Predador de topo', action: 'Rever a bioacumulação', anchor: [.70, .30],
    marks: [
      { at: [.70, .30], to: [.94, .16], text: 'Garça' },
      { at: [.42, .56], to: [.12, .38], text: 'Peixe grande' },
      { at: [.17, .67], to: [.04, .54], text: 'Peixe pequeno' },
      { at: [.50, .80], to: [.36, .97], text: 'Plâncton' },
      { at: [.665, .23], to: [.40, .10], text: 'Poluente' },
    ],
    diagram: 'Coluna de água com plâncton, peixes pequenos e um peixe grande, e uma garça em cima. Os pontos vermelhos aumentam a cada nível.',
    text: 'O peixe pequeno come muito plâncton. O peixe grande come muitos peixes pequenos. A comida é gasta, mas o poluente fica. A cada nível, ele se concentra mais.',
    detail: 'A energia diminui ao subir a cadeia, e o poluente aumenta. O DDT afinou a casca dos ovos de aves de rapina. Em Minamata, no Japão, o mercúrio chegou às pessoas pelo peixe.',
    paint: plate([{ at: [.70, .30], radius: .09, tone: 'coral' }], [{ path: [[.45, .78], [.32, .58], [.59, .52], [.66, .36]], tone: 'coral' }], undefined, amount => ({ plancton: { solid: true }, pequenos: show(.05)(amount), grande: arrive(-.06)(amount), ave: arrive(.06)(amount) })),
    predict: { question: 'Onde o poluente está mais concentrado?', options: ['Na garça', 'No plâncton'], right: 0, why: 'Ela reúne o que estava espalhado por milhares de presas.' },
  },
], true);

export const ecologicalSuccessionBiology = anatomyChapter('ecologia', 'Sucessão ecológica', 'Comunidade', 'o bloco de sucessão', [
  {
    art: cellArt('rocha-liquens'), rail: 'Pioneiras', title: ['Da pedra', 'ao chão.'], number: 'Rocha → solo', unit: 'Sucessão primária',
    label: 'Liquens', action: 'Ver a floresta', anchor: [.24, .38],
    marks: [
      { at: [.24, .38], to: [.10, .12], text: 'Liquens' },
      { at: [.62, .40], to: [.52, .12], text: 'Musgo' },
      { at: [.88, .28], to: [.94, .06], text: 'Arbusto' },
      { at: [.44, .64], to: [.36, .97], text: 'Rocha rachada' },
      { at: [.88, .47], to: [.96, .72], text: 'Solo novo' },
    ],
    diagram: 'Bloco de rocha: à esquerda, liquens; no meio, musgo e rachaduras; à direita, solo fino com capim e um arbusto.',
    text: 'Na rocha nua, só os liquens aguentam sol, vento e falta de solo. Seus ácidos soltam grãos da pedra. Com os restos deles, forma-se o primeiro solo, e o musgo e o capim podem entrar.',
    detail: 'As pioneiras mudam o lugar e abrem caminho para as que vão tomar o espaço delas. Se já existe solo, como num pasto abandonado, a sucessão é secundária e bem mais rápida.',
    paint: plate([{ at: [.24, .38], radius: .11, tone: 'ouro' }], [{ path: [[.20, .30], [.42, .30], [.66, .34], [.86, .36]], tone: 'verde' }], undefined, amount => ({ liquens: show()(amount), solo: show(.1)(amount), musgo: show()(amount), frag: arrive(0, -.05)(amount) })),
    predict: { question: 'Uma mata queimada que volta a crescer é sucessão de que tipo?', options: ['Secundária', 'Primária'], right: 0, why: 'O solo e parte das sementes continuam ali.' },
  },
  {
    art: cellArt('floresta-climax'), rail: 'Clímax', title: ['Cresceu', 'e estabilizou.'], number: 'Saldo ≈ 0', unit: 'Biomassa alta e estável',
    label: 'Dossel', action: 'Rever as pioneiras', anchor: [.40, .18],
    marks: [
      { at: [.40, .14], to: [.14, .04], text: 'Dossel' },
      { at: [.50, .45], to: [.56, .30], text: 'Sub-bosque' },
      { at: [.62, .62], to: [.98, .56], text: 'Samambaias' },
      { at: [.62, .77], to: [.98, .72], text: 'Raízes' },
      { at: [.29, .70], to: [.02, .84], text: 'Solo profundo' },
    ],
    diagram: 'Floresta madura sobre solo profundo: árvores altas, árvores baixas, samambaias, cipós e raízes.',
    text: 'Com o tempo aumentam a biomassa, o número de espécies e as relações entre elas. No clímax, a floresta produz quase tudo o que consome. O saldo fica perto de zero.',
    detail: 'No começo da sucessão, a produção supera a respiração, e a mata cresce e acumula carbono. A Amazônia madura não é o "pulmão do mundo": o que ela tem é um enorme estoque de carbono.',
    paint: plate([{ at: [.40, .18], radius: .15, tone: 'verde' }]),
    predict: { question: 'Qual mata retira mais CO₂ por ano, em saldo?', options: ['A que ainda está crescendo', 'A que já chegou ao clímax'], right: 0, why: 'Quem cresce guarda carbono novo. No clímax, a respiração devolve quase tudo.' },
  },
], true);

export const waterCyclePollutionBiology = anatomyChapter('ecologia', 'Ciclo hidrológico e poluição da água', 'Bacia', 'a bacia hidrográfica', [
  {
    art: cellArt('bacia-mata'), rail: 'Com mata', title: ['A chuva', 'entra no chão.'], number: 'Infiltra', unit: 'O lençol freático se enche',
    label: 'Lençol freático', action: 'Ver a encosta com asfalto', anchor: [.40, .80],
    marks: [
      { at: [.28, .17], to: [.08, .03], text: 'Nuvem' },
      { at: [.50, .32], to: [.76, .14], text: 'Transpiração' },
      { at: [.24, .60], to: [.03, .40], text: 'Infiltração' },
      { at: [.62, .80], to: [.70, .99], text: 'Lençol freático' },
      { at: [.80, .64], to: [.97, .42], text: 'Rio' },
    ],
    diagram: 'Encosta com mata, chuva, gotas descendo pelo solo e um lençol de água largo embaixo, ligado ao rio.',
    text: 'A copa freia a chuva, e as raízes abrem caminho no solo. A água entra devagar e enche o lençol freático, que abastece o rio mesmo na seca. As folhas devolvem parte dela ao ar.',
    detail: 'O Sol move o ciclo, pela evaporação e pela transpiração. A umidade que sai da Amazônia viaja nos "rios voadores" e ajuda a chover no Centro-Oeste e no Sudeste.',
    paint: plate([{ at: [.40, .80], radius: .15, tone: 'agua' }], [{ path: [[.24, .20], [.24, .40], [.25, .56], [.28, .74]], tone: 'agua' }, { path: [[.60, .40], [.64, .31], [.62, .23], [.56, .16]], tone: 'agua' }], undefined, amount => ({ nuvem: slide(-.06)(amount), chuva: arrive(0, -.06)(amount), infiltra: arrive(0, -.08)(amount) })),
    predict: { question: 'De onde vem a água do rio na seca?', options: ['Do lençol freático', 'Das nuvens do dia'], right: 0, why: 'O solo guardou a chuva de meses antes e a solta aos poucos.' },
  },
  {
    art: cellArt('bacia-asfalto'), rail: 'Com asfalto', title: ['A chuva', 'corre por cima.'], number: 'Escorre', unit: 'Enchente e lençol baixo',
    label: 'Enxurrada', action: 'Rever a mata', anchor: [.58, .52],
    marks: [
      { at: [.56, .51], to: [.76, .26], text: 'Enxurrada' },
      { at: [.30, .70], to: [.05, .82], text: 'Solo seco' },
      { at: [.52, .875], to: [.60, .99], text: 'Lençol baixo' },
      { at: [.70, .65], to: [.62, .80], text: 'Cano de esgoto' },
      { at: [.80, .66], to: [.97, .44], text: 'Rio poluído' },
    ],
    diagram: 'A mesma encosta coberta de asfalto e prédios. A água corre pela superfície, o lençol é fino e o rio recebe esgoto.',
    text: 'O asfalto não deixa a água entrar. Ela desce de uma vez, leva o lixo e alaga as ruas. Sem recarga, o lençol baixa. O esgoto sem tratamento leva matéria orgânica ao rio e gasta seu O₂.',
    detail: 'O esgoto também leva germes de cólera, hepatite A e leptospirose. O tratamento usa decantação e bactérias que digerem a matéria orgânica antes de devolver a água ao rio.',
    paint: plate([{ at: [.58, .52], radius: .08, tone: 'coral' }], [{ path: [[.14, .46], [.38, .43], [.58, .56], [.80, .62]], tone: 'coral' }], undefined, amount => ({ nuvem: { solid: true }, chuva: { solid: true }, casas: show(.2)(amount), enxurrada: arrive(-.06, -.02)(amount), esgoto: show()(amount) })),
    predict: { question: 'Por que a cidade alaga mais que a mata com a mesma chuva?', options: ['A água não entra no solo', 'Chove com mais força no asfalto'], right: 0, why: 'Toda a chuva chega ao rio quase ao mesmo tempo.' },
  },
], true);

export const ecologyLevelsBiology = anatomyChapter('ecologia', 'Introdução à Ecologia', 'Relações ecológicas', 'a comunidade do campo', [
  {
    art: cellArt('campo-niveis'), rail: 'Níveis', title: ['Do bicho', 'ao ambiente.'], number: '4 níveis', unit: 'Organismo, população, comunidade, ecossistema',
    label: 'População', action: 'Ver quem come quem', anchor: [.41, .40],
    marks: [
      { at: [.52, .26], to: [.60, .04], text: 'Organismo' },
      { at: [.36, .36], to: [.28, .04], text: 'População' },
      { at: [.70, .44], to: [.88, .10], text: 'Outra espécie' },
      { at: [.50, .68], to: [.50, .98], text: 'Solo: parte do ambiente' },
    ],
    diagram: 'Campo em corte: capim, três gafanhotos, uma rã, cogumelos e o solo embaixo.',
    text: 'Um gafanhoto é um organismo. Os gafanhotos do campo formam uma população. Somados à rã, ao capim e aos fungos, formam a comunidade. Com solo, ar, água e luz, o ecossistema.',
    detail: 'Habitat é onde a espécie vive; nicho é o modo como ela vive: o que come, quando é ativa, quem a come. Duas espécies com o mesmo nicho competem, e uma tende a sair ou mudar.',
    paint: plate([{ at: [.41, .40], radius: .12, tone: 'ouro' }], [], undefined, amount => ({ capim: { solid: true }, gafanhotos: grow(.85)(amount), ra: show(.4)(amount), fungos: show(.4)(amount) })),
    predict: { question: 'Os três gafanhotos juntos são o quê?', options: ['Uma população', 'Uma comunidade'], right: 0, why: 'São da mesma espécie. Comunidade junta espécies diferentes.' },
  },
  {
    art: cellArt('campo-niveis'), rail: 'Teia', title: ['A energia vai.', 'A matéria volta.'], number: 'Fluxo e ciclo', unit: 'Produtor, consumidores, decompositor',
    label: 'Decompositores', action: 'Rever os níveis', anchor: [.86, .50],
    marks: [
      { at: [.16, .36], to: [.08, .04], text: 'Produtor' },
      { at: [.40, .43], to: [.36, .04], text: 'Consumidor 1º' },
      { at: [.70, .44], to: [.64, .04], text: 'Consumidor 2º' },
      { at: [.86, .44], to: [.92, .08], text: 'Decompositor' },
    ],
    diagram: 'O mesmo campo, com o caminho do capim ao gafanhoto, à rã e aos fungos.',
    text: 'O capim fabrica o próprio alimento com a luz. O gafanhoto come o capim, e a rã come o gafanhoto. Fungos e bactérias decompõem os restos de todos e devolvem sais ao solo.',
    detail: 'A seta da cadeia aponta para quem come: ela segue a energia. A cada passagem, a maior parte se perde como calor. Por isso há menos rãs que gafanhotos e quase nunca há mais de cinco níveis.',
    paint: plate([{ at: [.86, .50], radius: .08, tone: 'coral' }], [{ path: [[.18, .38], [.26, .31], [.33, .34], [.40, .42]], tone: 'ouro' }, { path: [[.46, .44], [.51, .38], [.57, .36], [.64, .40]], tone: 'ouro' }, { path: [[.76, .44], [1.08, .68], [.32, .80], [.20, .62]], tone: 'verde' }], undefined, amount => ({ capim: { solid: true }, gafanhotos: slide(.03)(amount), ra: slide(.04)(amount), fungos: { solid: true } })),
    predict: { question: 'O que volta ao solo no fim da cadeia?', options: ['Os sais minerais', 'A energia da luz'], right: 0, why: 'A matéria circula. A energia sai como calor e precisa entrar de novo pela luz.' },
  },
], true);

export const populationDynamicsBiology = anatomyChapter('ecologia', 'Dinâmica de populações', 'Densidade', 'a população de lebres', [
  {
    art: cellArt('lebres-campo'), rail: 'Crescimento', title: ['Dobra', 'até faltar.'], number: 'J → S', unit: 'O limite é a capacidade de suporte',
    label: 'População', action: 'Ver a raposa', anchor: [.60, .34],
    marks: [
      { at: [.16, .34], to: [.10, .06], text: 'Começo: poucas' },
      { at: [.48, .34], to: [.44, .04], text: 'Crescem depressa' },
      { at: [.84, .36], to: [.88, .06], text: 'Falta espaço' },
      { at: [.32, .49], to: [.30, .96], text: 'Alimento' },
    ],
    diagram: 'Onze lebres num campo pequeno, mais juntas à direita.',
    text: 'Com comida e espaço de sobra, a população dobra e dobra de novo: é a curva em J. Quando a comida e o abrigo rareiam, o crescimento freia. A curva vira um S.',
    detail: 'O S se estabiliza perto da capacidade de suporte, o K. A população muda por nascimentos e chegadas, menos mortes e saídas. Fome, doença e predação são a resistência do meio.',
    paint: plate([{ at: [.60, .34], radius: .14, tone: 'ouro' }], [], undefined, amount => ({ a: { solid: true }, b: show(.05)(Math.max(0, amount * 2 - .4)), c: show(.05)(Math.max(0, amount * 2 - 1)) })),
    predict: { question: 'O que faz a curva em J virar S?', options: ['A resistência do meio', 'O potencial biótico'], right: 0, why: 'O potencial biótico empurra para cima. O ambiente limita.' },
  },
  {
    art: cellArt('raposa-lebres'), rail: 'Predação', title: ['Uma sobe,', 'a outra segue.'], number: 'Ciclos', unit: 'Presa primeiro, predador depois',
    label: 'Predador', action: 'Rever o crescimento', anchor: [.68, .32],
    marks: [
      { at: [.68, .31], to: [.76, .05], text: 'Raposa' },
      { at: [.34, .37], to: [.24, .05], text: 'Lebres' },
      { at: [.28, .56], to: [.14, .96], text: 'Raiz do pasto' },
    ],
    diagram: 'Raposa caminhando atrás de três lebres que fogem.',
    text: 'Mais lebres, mais comida para a raposa, que tem mais filhotes. Com mais raposas, as lebres diminuem. Falta comida, e as raposas diminuem também. Então as lebres voltam.',
    detail: 'O pico do predador vem um pouco depois do pico da presa. Sem predador, a presa pode crescer demais e acabar com o pasto. Controlar as duas populações é parte do equilíbrio.',
    paint: plate([{ at: [.68, .32], radius: .12, tone: 'coral' }], [], undefined, amount => ({ raposa: arrive(.10)(amount), lebres: slide(.08)(amount) })),
    predict: { question: 'Num gráfico com as duas curvas, qual pico vem primeiro?', options: ['O das lebres', 'O das raposas'], right: 0, why: 'O predador só aumenta depois que a comida aumentou.' },
  },
], true);

export const invasiveControlBiology = anatomyChapter('ecologia', 'Espécies invasoras e controle biológico', 'Invasões', 'as manchas de vegetação', [
  {
    art: cellArt('cactos-invasores'), rail: 'Invasão', title: ['Sem inimigos,', 'avança.'], number: 'Exótica invasora', unit: 'Veio de fora e se espalhou',
    label: 'Cacto invasor', action: 'Ver o controle', anchor: [.33, .32],
    marks: [
      { at: [.36, .26], to: [.20, .04], text: 'Cacto invasor' },
      { at: [.57, .28], to: [.56, .04], text: 'Fruto' },
      { at: [.80, .30], to: [.92, .06], text: 'Planta nativa' },
      { at: [.33, .62], to: [.16, .97], text: 'Raiz que toma a água' },
    ],
    diagram: 'Campo em corte: cactos ocupam quase tudo, e a vegetação nativa resta num canto.',
    text: 'Uma espécie levada para outro lugar pode deixar para trás seus predadores e parasitas. Sem esse freio, ela cresce, toma água, luz e espaço, e as nativas recuam.',
    detail: 'Foi o que houve com cactos do gênero Opuntia na Austrália. No Brasil, são exemplos o mexilhão-dourado, o caramujo-africano, o javali e o capim-braquiária.',
    paint: plate([{ at: [.33, .32], radius: .16, tone: 'coral' }], [], undefined, amount => ({ cactos: { ...slide(-.05)(amount), scale: stage(amount, .8, 1) }, nativa: slide(-.03)(amount) })),
    predict: { question: 'Por que a invasora cresce mais fora de casa?', options: ['Faltam seus inimigos naturais', 'O clima é sempre melhor'], right: 0, why: 'Os predadores e parasitas dela não vieram junto.' },
  },
  {
    art: cellArt('cochonilhas-cacto'), rail: 'Controle biológico', title: ['Um inimigo', 'bem escolhido.'], number: 'Inimigo natural', unit: 'Reduz a praga, não a elimina',
    label: 'Cochonilha', action: 'Rever a invasão', anchor: [.40, .49],
    marks: [
      { at: [.41, .48], to: [.10, .10], text: 'Cochonilha' },
      { at: [.70, .47], to: [.94, .14], text: 'Capa de cera' },
      { at: [.36, .73], to: [.10, .94], text: 'Estilete' },
      { at: [.88, .42], to: [.98, .64], text: 'Espinho' },
      { at: [.60, .82], to: [.72, .98], text: 'Polpa do cacto' },
    ],
    diagram: 'Pedaço de cacto ampliado, com cochonilhas vermelhas, algumas cobertas de cera. Embaixo, a polpa em corte.',
    text: 'O controle biológico usa um inimigo natural da praga. A cochonilha enfia o estilete no cacto e suga a seiva, e a mancha recua. É menos veneno no solo e na água.',
    detail: 'O inimigo precisa ser específico e testado antes, ou vira outra invasora: o sapo-cururu, solto na Austrália contra besouros, foi um desastre. No Brasil, vespinhas controlam a broca da cana.',
    paint: plate([{ at: [.40, .49], radius: .10, tone: 'coral' }], [{ path: [[.36, .86], [.35, .76], [.36, .64], [.39, .52]], tone: 'verde' }], undefined, amount => ({ colonia: show()(amount), estilete: arrive(0, -.05)(amount) })),
    predict: { question: 'O que se exige do inimigo natural antes de soltá-lo?', options: ['Que ataque só a praga', 'Que coma de tudo'], right: 0, why: 'Um predador sem preferência atacaria as nativas.' },
  },
], true);

export const airPollutionBiology = anatomyChapter('ecologia', 'Poluição do ar', 'Atmosfera', 'a atmosfera do vale', [
  {
    art: cellArt('vale-inversao'), rail: 'Inversão térmica', title: ['Uma tampa', 'de ar quente.'], number: 'Inversão', unit: 'O ar frio fica preso embaixo',
    label: 'Ar quente', action: 'Ver a chuva ácida', anchor: [.50, .25],
    marks: [
      { at: [.30, .13], to: [.10, .03], text: 'Ar frio' },
      { at: [.72, .27], to: [.90, .10], text: 'Ar quente' },
      { at: [.37, .36], to: [.12, .20], text: 'Fumaça presa' },
      { at: [.57, .54], to: [.86, .60], text: 'Cidade' },
      { at: [.43, .59], to: [.30, .82], text: 'Ar frio junto ao solo' },
    ],
    diagram: 'Vale com uma cidade no fundo. A fumaça está presa sob uma faixa de ar quente; acima dela, ar frio.',
    text: 'O normal é o ar perto do chão ser mais quente, subir e levar a fumaça. Em noites frias e sem vento, o chão esfria o ar de baixo. Ele fica pesado e parado sob uma camada quente.',
    detail: 'A inversão é natural e mais comum no inverno. O problema é o que se solta debaixo dela: aumentam crises de asma e bronquite. O monóxido de carbono ainda ocupa o lugar do O₂ na hemoglobina.',
    paint: plate([{ at: [.50, .25], radius: .14, tone: 'coral' }], [{ path: [[.53, .50], [.48, .40], [.40, .36], [.34, .38]], tone: 'ouro' }], undefined, amount => ({ cidade: { solid: true }, quente: arrive(-.06)(amount), frio: arrive(.06)(amount), fumaca: arrive(0, .08)(amount) })),
    predict: { question: 'Por que a fumaça não sobe na inversão?', options: ['O ar de baixo é frio e denso', 'O ar de cima é frio e denso'], right: 0, why: 'Ar denso não sobe. A camada quente acima funciona como tampa.' },
  },
  {
    art: cellArt('chuva-acida'), rail: 'Chuva ácida', title: ['Sai aqui,', 'cai longe.'], number: 'SO₂ e NOₓ', unit: 'Viram ácido sulfúrico e nítrico',
    label: 'Mata atingida', action: 'Rever a inversão', anchor: [.84, .38],
    marks: [
      { at: [.53, .57], to: [.36, .30], text: 'SO₂ e NOₓ' },
      { at: [.78, .13], to: [.58, .06], text: 'Nuvem' },
      { at: [.88, .23], to: [.98, .16], text: 'Chuva ácida' },
      { at: [.86, .38], to: [.97, .56], text: 'Mata doente' },
      { at: [.11, .38], to: [.12, .20], text: 'Mata sadia' },
    ],
    diagram: 'A mesma cidade. A fumaça sobe até a nuvem, e a chuva cai sobre pinheiros secos do outro lado do vale.',
    text: 'A queima de carvão e diesel solta SO₂ e NOₓ. Com a água e o oxigênio do ar, eles formam ácidos fortes. O vento os leva, e a chuva pode cair a centenas de quilômetros.',
    detail: 'Toda chuva é um pouco ácida, com pH perto de 5,6, por causa do CO₂. A chuva ácida fica abaixo disso. Ela lava nutrientes do solo, solta alumínio tóxico e corrói mármore.',
    paint: plate([{ at: [.84, .38], radius: .11, tone: 'coral' }], [{ path: [[.53, .60], [.56, .44], [.66, .32], [.76, .18]], tone: 'ouro' }], undefined, amount => ({ cidade: { solid: true }, mata: show(.4)(amount), fumaca: arrive(-.06, .08)(amount), nuvem: show(.3)(amount), chuva: arrive(0, -.08)(amount) })),
    predict: { question: 'A chuva sem poluição tem pH 7?', options: ['Não, fica perto de 5,6', 'Sim, é neutra'], right: 0, why: 'O CO₂ do ar já forma um ácido fraco na água.' },
  },
], true);

export const climateBioremediationBiology = anatomyChapter('ecologia', 'Aquecimento global, POPs e biorremediação', 'Clima e solo', 'a atmosfera e o solo', [
  {
    art: cellArt('terra-estufa'), rail: 'Efeito estufa', title: ['Um cobertor', 'mais grosso.'], number: 'CO₂ e CH₄', unit: 'Seguram parte do calor',
    label: 'Gases de efeito estufa', action: 'Ver a limpeza do solo', anchor: [.80, .24],
    marks: [
      { at: [.80, .24], to: [.97, .06], text: 'CO₂' },
      { at: [.08, .30], to: [.02, .08], text: 'Atmosfera' },
      { at: [.42, .24], to: [.36, .02], text: 'Gelo' },
      { at: [.50, .68], to: [.10, .96], text: 'Oceano' },
      { at: [.40, .36], to: [.04, .56], text: 'Continente' },
    ],
    diagram: 'A Terra com continentes, nuvens e gelo, rodeada por moléculas de CO₂ e por um anel que representa a atmosfera, fora de escala.',
    text: 'A luz do Sol atravessa o ar e aquece o chão. O chão devolve calor, em infravermelho. CO₂, metano e vapor de água seguram parte dele. Sem isso, a Terra seria congelada.',
    detail: 'O problema é o excesso: mais CO₂ e metano, mais calor preso, menos gelo, mar mais alto. O buraco na camada de ozônio é outro assunto: lá o que muda é a entrada de ultravioleta.',
    paint: plate([{ at: [.80, .24], radius: .07, tone: 'coral' }], [{ path: [[.00, .52], [.07, .50], [.13, .49], [.20, .50]], tone: 'ouro' }, { path: [[.72, .38], [.86, .14], [.96, .29], [.76, .42]], tone: 'coral' }], undefined, amount => ({ nuvens: { solid: true }, atmosfera: show()(amount), gases: show()(amount) })),
    predict: { question: 'O efeito estufa em si é ruim?', options: ['Não, ele torna a Terra habitável', 'Sim, sem ele seria melhor'], right: 0, why: 'Sem ele, a média da Terra seria de cerca de 18 °C negativos. O problema é o aumento.' },
  },
  {
    art: cellArt('solo-petroleo'), rail: 'Biorremediação', title: ['Bactérias', 'comem o óleo.'], number: 'Óleo → CO₂', unit: 'Seres vivos limpam o solo',
    label: 'Bactérias', action: 'Rever o efeito estufa', anchor: [.62, .60],
    marks: [
      { at: [.48, .36], to: [.30, .04], text: 'Petróleo' },
      { at: [.65, .54], to: [.95, .40], text: 'Bactéria' },
      { at: [.79, .09], to: [.94, .04], text: 'CO₂' },
      { at: [.62, .80], to: [.70, .98], text: 'Grão de solo' },
    ],
    diagram: 'Solo ampliado com uma mancha preta de petróleo, rodeada por bactérias que a atacam pelas bordas.',
    text: 'Algumas bactérias usam o petróleo como alimento e o quebram até CO₂ e água. Para apressar, dá-se a elas O₂, nitrogênio e fósforo. É a biorremediação.',
    detail: 'Os poluentes orgânicos persistentes, os POPs, como o DDT, resistem a esse ataque por décadas e se acumulam na gordura. Algumas plantas retiram metais do solo: é a fitorremediação.',
    paint: plate([{ at: [.62, .60], radius: .09, tone: 'verde' }], [{ path: [[.60, .42], [.62, .33], [.63, .25], [.60, .16]], tone: 'coral' }], undefined, amount => ({ oleo: { scale: stage(amount, 1.12, 1), solid: true }, bacterias: show()(amount), gas: arrive(0, .10)(amount) })),
    predict: { question: 'Por que se põe adubo numa praia com óleo?', options: ['Para as bactérias se multiplicarem', 'Para dissolver o óleo'], right: 0, why: 'O óleo tem carbono de sobra, mas quase nada de nitrogênio e fósforo.' },
  },
], true);

export const historicalEvolutionBiology = anatomyChapter('ecologia', 'Evolução biológica: construção histórica', 'Seleção', 'as variantes de mariposas', [
  {
    art: cellArt('mariposas-claro'), rail: 'Variação', title: ['Já eram', 'diferentes.'], number: 'Variação', unit: 'Herdada e anterior à mudança',
    label: 'Mariposa escura', action: 'Ver o tronco escuro', anchor: [.42, .79],
    marks: [
      { at: [.23, .20], to: [.03, .06], text: 'Mariposa clara' },
      { at: [.42, .80], to: [.10, .96], text: 'Mariposa escura' },
      { at: [.58, .60], to: [.97, .58], text: 'Líquen' },
      { at: [.14, .72], to: [.02, .60], text: 'Casca clara' },
    ],
    diagram: 'Tronco claro com liquens. Cinco mariposas claras se confundem com ele; uma escura se destaca.',
    text: 'Antes das fábricas, os troncos ingleses eram claros e cheios de liquens. As mariposas claras passavam despercebidas. As escuras existiam, mas eram raras: os pássaros as viam logo.',
    detail: 'Para Lamarck, o uso mudava o corpo, e a mudança passava aos filhos. Para Darwin e Wallace, a variação já existe e o ambiente seleciona. Darwin não sabia de onde ela vinha: a genética explicou depois.',
    paint: plate([{ at: [.42, .79], radius: .10, tone: 'coral' }], [], undefined, amount => ({ claras: show(.3)(amount), escuras: show(.1)(amount) })),
    predict: { question: 'As mariposas escuras surgiram por causa da fuligem?', options: ['Não, já existiam na população', 'Sim, para se esconder'], right: 0, why: 'A mutação é ao acaso. O ambiente não cria a variante de que o ser vivo precisa.' },
  },
  {
    art: cellArt('mariposas-escuro'), rail: 'Seleção', title: ['Tronco novo,', 'conta nova.'], number: 'Seleção natural', unit: 'Quem se esconde deixa mais filhos',
    label: 'Mariposa clara', action: 'Rever o tronco claro', anchor: [.42, .78],
    marks: [
      { at: [.27, .21], to: [.03, .08], text: 'Mariposa escura' },
      { at: [.42, .79], to: [.08, .96], text: 'Mariposa clara' },
      { at: [.55, .62], to: [.97, .56], text: 'Casca com fuligem' },
    ],
    diagram: 'O mesmo tronco, escuro de fuligem e sem liquens. Agora as escuras se escondem e a clara se destaca.',
    text: 'A fuligem escureceu os troncos e matou os liquens. As claras passaram a ser comidas, e as escuras deixaram mais filhotes. Em poucas décadas, eram a maioria.',
    detail: 'Nenhuma mariposa mudou de cor: mudou a proporção na população. Quando o ar ficou mais limpo, no século XX, as claras voltaram a crescer. O mesmo raciocínio explica bactérias resistentes a antibiótico.',
    paint: plate([{ at: [.42, .78], radius: .11, tone: 'ouro' }], [], undefined, amount => ({ escuras: show()(amount), claras: show(.3)(amount) })),
    predict: { question: 'Quem evolui?', options: ['A população', 'Cada mariposa'], right: 0, why: 'O indivíduo nasce e morre com a mesma cor. O que muda é a frequência ao longo das gerações.' },
  },
], true);

export const evolutionaryMechanismsBiology = anatomyChapter('ecologia', 'Mecanismos da evolução biológica', 'Populações', 'o gargalo e a barreira', [
  {
    art: cellArt('gargalo-besouros'), rail: 'Deriva genética', title: ['Sobrou', 'quem deu sorte.'], number: 'Gargalo', unit: 'O acaso muda a população',
    label: 'Sobreviventes', action: 'Ver a barreira', anchor: [.50, .50],
    marks: [
      { at: [.48, .17], to: [.03, .10], text: '4 cores' },
      { at: [.50, .48], to: [.10, .50], text: 'Poucos passam' },
      { at: [.56, .78], to: [.97, .64], text: '2 cores' },
    ],
    diagram: 'Ampulheta de vidro. Em cima, besouros de quatro cores; no gargalo, dois; embaixo, só azuis e amarelos.',
    text: 'Uma seca ou um incêndio mata quase todos. Quem sobra não é o mais apto, e sim o que teve sorte. Os descendentes repetem só as cores dos sobreviventes. As outras sumiram.',
    detail: 'Isso é deriva genética, mais forte em populações pequenas. Vale também para poucos indivíduos que fundam uma população nova: é o efeito fundador. A diversidade perdida deixa a espécie frágil.',
    paint: plate([{ at: [.50, .50], radius: .11, tone: 'coral' }], [], undefined, amount => ({ antes: { solid: true }, passam: arrive(0, -.10)(amount), depois: arrive(0, -.06)(amount) })),
    predict: { question: 'Os besouros vermelhos sumiram por serem piores?', options: ['Não, foi por acaso', 'Sim, eram menos aptos'], right: 0, why: 'Na deriva, a sobrevivência não depende da característica.' },
  },
  {
    art: cellArt('lagos-separados'), rail: 'Especiação', title: ['Separados,', 'cada um muda.'], number: '1 → 2 espécies', unit: 'Isolamento geográfico',
    label: 'Barreira', action: 'Rever o gargalo', anchor: [.50, .52],
    marks: [
      { at: [.50, .50], to: [.70, .06], text: 'Barreira' },
      { at: [.17, .59], to: [.10, .10], text: 'Peixe fino' },
      { at: [.73, .60], to: [.92, .16], text: 'Peixe alto' },
      { at: [.11, .64], to: [.06, .97], text: 'Fundo com plantas' },
      { at: [.80, .77], to: [.90, .98], text: 'Fundo de pedra' },
    ],
    diagram: 'Dois lagos separados por uma elevação. Num há peixes finos e alaranjados; no outro, altos e amarelos.',
    text: 'Um lago se dividiu em dois. Os peixes de um lado não cruzam mais com os do outro. Cada grupo acumula suas mutações e passa por sua própria seleção.',
    detail: 'Se, reunidos, eles não gerarem mais filhos férteis, já são duas espécies: é a especiação alopátrica. Mutação e recombinação criam variedade; seleção, deriva e migração mudam as proporções.',
    paint: plate([{ at: [.50, .52], radius: .08, tone: 'ouro' }], [], undefined, amount => ({ esquerda: slide(.05)(amount), direita: slide(-.05)(amount) })),
    predict: { question: 'O que mostra que viraram duas espécies?', options: ['Não terem filhos férteis entre si', 'Terem cores diferentes'], right: 0, why: 'Cor varia dentro da mesma espécie. O isolamento reprodutivo é o critério biológico.' },
  },
], true);

export const brazilianBiomesBiology = anatomyChapter('ecologia', 'Biomas brasileiros', 'Fator limitante', 'os seis biomas', [
  {
    art: cellArt('biomas-umidos'), rail: 'Florestas úmidas', title: ['Muita chuva,', 'mata fechada.'], number: '≈ 49% e 13%', unit: 'Do território: Amazônia e Mata Atlântica',
    label: 'Amazônia', action: 'Ver os biomas secos', anchor: [.24, .36],
    marks: [
      { at: [.33, .12], to: [.16, .02], text: 'Amazônia' },
      { at: [.09, .73], to: [.02, .52], text: 'Área alagada' },
      { at: [.44, .75], to: [.30, .98], text: 'Raiz rasa' },
      { at: [.82, .18], to: [.90, .03], text: 'Mata Atlântica' },
      { at: [.84, .80], to: [.98, .72], text: 'Serra' },
    ],
    diagram: 'Duas maquetes: à esquerda, floresta alta com um trecho alagado; à direita, mata numa encosta de serra.',
    text: 'As duas são florestas densas e sempre verdes. A Amazônia cobre quase metade do país. A Mata Atlântica acompanha a costa e as serras, e dela resta uma pequena parte.',
    detail: 'O solo amazônico é, em geral, pobre: os nutrientes estão na mata e na serapilheira, que se decompõe depressa. Sem a floresta, a chuva leva o que sobrou.',
    paint: plate([{ at: [.24, .36], radius: .16, tone: 'verde' }], [], undefined, amount => ({ amazonia: slide(-.03)(amount), atlantica: arrive(.05)(amount) })),
    predict: { question: 'A mata exuberante prova que o solo amazônico é rico?', options: ['Não, os nutrientes circulam na mata', 'Sim, é o mais fértil do país'], right: 0, why: 'A decomposição rápida e as raízes rasas reaproveitam quase tudo.' },
  },
  {
    art: cellArt('biomas-secos'), rail: 'Seca e fogo', title: ['Água', 'bem guardada.'], number: '≈ 10% e 23%', unit: 'Do território: Caatinga e Cerrado',
    label: 'Raiz profunda', action: 'Ver os campos', anchor: [.79, .70],
    marks: [
      { at: [.14, .30], to: [.05, .15], text: 'Mandacaru' },
      { at: [.27, .24], to: [.32, .03], text: 'Sem folhas na seca' },
      { at: [.28, .54], to: [.12, .82], text: 'Solo raso' },
      { at: [.71, .34], to: [.60, .03], text: 'Tronco torto' },
      { at: [.79, .70], to: [.97, .88], text: 'Raiz profunda' },
    ],
    diagram: 'À esquerda, Caatinga com cactos e arbustos sem folhas em solo raso; à direita, Cerrado com árvores tortas e raízes muito fundas.',
    text: 'Na Caatinga chove pouco. O cacto guarda água, e muitas plantas perdem as folhas. No Cerrado, a água está no fundo: a raiz desce metros, e a casca grossa protege do fogo.',
    detail: 'O Cerrado parece seco, mas o que entorta suas árvores é sobretudo o solo ácido, com alumínio, e o fogo. Nele nascem rios de várias bacias. A Caatinga só existe no Brasil.',
    paint: plate([{ at: [.79, .70], radius: .10, tone: 'agua' }], [{ path: [[.79, .84], [.80, .70], [.79, .56], [.78, .38]], tone: 'agua' }], undefined, amount => ({ caatinga: slide(-.03)(amount), cerrado: arrive(.05)(amount) })),
    predict: { question: 'O Cerrado tem árvore torta por falta de água?', options: ['Não, pesam o solo e o fogo', 'Sim, como na Caatinga'], right: 0, why: 'As raízes alcançam água funda. O solo é ácido e pobre, e o fogo mata os brotos da ponta.' },
  },
  {
    art: cellArt('biomas-abertos'), rail: 'Campos e cheia', title: ['Planície', 'e coxilha.'], number: '≈ 2% cada', unit: 'Do território: Pantanal e Pampa',
    label: 'Pantanal', anchor: [.23, .54],
    marks: [
      { at: [.27, .42], to: [.18, .04], text: 'Tuiuiú' },
      { at: [.22, .54], to: [.05, .97], text: 'Planície alagada' },
      { at: [.43, .24], to: [.52, .04], text: 'Palmeira' },
      { at: [.64, .37], to: [.72, .06], text: 'Pasto natural' },
      { at: [.68, .60], to: [.60, .97], text: 'Raiz de capim' },
    ],
    diagram: 'À esquerda, Pantanal alagado com um tuiuiú e palmeiras; à direita, Pampa ondulado, com capim e gado.',
    text: 'O Pantanal é uma planície que enche na época das chuvas e seca depois. A cheia aduba o solo e traz peixes e aves. O Pampa, no Sul, é um campo de capins em clima com inverno frio.',
    detail: 'O capim do Pampa guarda muito carbono no solo, pelas raízes. A troca do campo por lavoura e pinus é sua maior ameaça. No Pantanal, pesam o fogo e as secas mais fortes.',
    paint: plate([{ at: [.23, .54], radius: .11, tone: 'agua' }], [], undefined, amount => ({ pantanal: slide(-.03)(amount), pampa: arrive(.05)(amount) })),
    predict: { question: 'O que define o Pantanal?', options: ['A cheia que vem e vai', 'A chuva o ano todo'], right: 0, why: 'O pulso de inundação organiza a vida de peixes, aves e plantas.' },
  },
], true);

export const phylogeneticSystematicsBiology = anatomyChapter('ecologia', 'Classificação biológica e sistemática filogenética', 'Clado', 'os tetrápodes', [
  {
    art: cellArt('cladograma-tetrapodes'), rail: 'Clado', title: ['Um ancestral', 'e todos.'], number: 'Grupo monofilético', unit: 'O ancestral e todos os descendentes',
    label: 'Nó: ancestral comum', action: 'Ver quem é parente', anchor: [.45, .76],
    marks: [
      { at: [.45, .76], to: [.72, .92], text: 'Quatro membros' },
      { at: [.58, .60], to: [.88, .74], text: 'Ovo com âmnio' },
      { at: [.13, .20], to: [.10, .02], text: 'Rã' },
      { at: [.37, .20], to: [.36, .02], text: 'Rato' },
      { at: [.60, .22], to: [.58, .02], text: 'Lagarto' },
      { at: [.86, .18], to: [.94, .02], text: 'Ave' },
    ],
    diagram: 'Galho que se divide em três nós dourados, com uma rã, um rato, um lagarto e uma ave nas pontas.',
    text: 'Cada nó é um ancestral comum. Quem sai dele herdou uma novidade: quatro membros no primeiro nó, ovo com âmnio no segundo. O ancestral com todos os seus descendentes forma um clado.',
    detail: 'A novidade herdada em comum é a sinapomorfia. Os répteis sem as aves não formam um clado, porque deixam um descendente de fora. O nome científico tem gênero e espécie: Homo sapiens.',
    paint: plate([{ at: [.45, .76], radius: .06, tone: 'ouro' }], [{ path: [[.38, .90], [.48, .67], [.68, .49], [.86, .32]], tone: 'ouro' }], undefined, amount => ({ raiz: { solid: true }, amniota: show(.2)(amount), nos: show()(amount), ra: { solid: true }, rato: show(.2)(amount), lagarto: show(.2)(amount), ave: show(.2)(amount) })),
    predict: { question: '"Répteis" sem as aves é um clado?', options: ['Não, falta um descendente', 'Sim, todos têm escamas'], right: 0, why: 'As aves descendem do mesmo ancestral. Deixá-las de fora quebra o grupo.' },
  },
  {
    art: cellArt('cladograma-tetrapodes'), rail: 'Parentesco', title: ['Leia os nós,', 'não as pontas.'], number: 'Nó mais recente', unit: 'É ele que mede o parentesco',
    label: 'Nó do lagarto e da ave', action: 'Rever o clado', anchor: [.735, .44],
    marks: [
      { at: [.735, .44], to: [.92, .60], text: 'Nó mais recente' },
      { at: [.60, .22], to: [.56, .02], text: 'Lagarto' },
      { at: [.86, .18], to: [.94, .02], text: 'Ave' },
      { at: [.13, .20], to: [.12, .02], text: 'Rã' },
    ],
    diagram: 'O mesmo galho, com destaque para o nó que une o lagarto e a ave.',
    text: 'O lagarto parece mais com a rã do que com a ave. Mas o ancestral que ele divide com a ave é mais recente. Por isso o lagarto e a ave são parentes mais próximos.',
    detail: 'Os galhos podem girar em torno do nó sem mudar nada: a ordem das pontas não diz quem é mais evoluído. Nenhuma espécie atual é ancestral da outra.',
    paint: plate([{ at: [.735, .44], radius: .06, tone: 'coral' }], [{ path: [[.61, .30], [.66, .46], [.80, .45], [.86, .30]], tone: 'coral' }], undefined, amount => ({ raiz: { solid: true }, amniota: { solid: true }, nos: { solid: true }, ra: { opacity: stage(amount, 1, .7), solid: true }, rato: { opacity: stage(amount, 1, .7), solid: true }, lagarto: slide(0, -.02)(amount), ave: slide(0, -.02)(amount) })),
    predict: { question: 'O lagarto é parente mais próximo de quem?', options: ['Da ave', 'Da rã'], right: 0, why: 'O nó que une lagarto e ave é o mais recente dos três.' },
  },
], true);
