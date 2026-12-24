import type { Narrativa } from '../tipos';
import type { Kit } from '../cenario';
import { cama, tela } from '../pecasLet';
import { balao, elo, eu, onibus, porta } from '../pecasLing';
import { jaleco, lousa, ondas } from '../pecasIng';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0', CINZA = '#8a8078';

/** Morcego em pleno voo: corpo, orelhas e asa membranosa em dedos. */
const morcego = (k: Kit, e = 1) => k.em([0, 0, 0], () => k.com('pintura', () => {
  k.esfera('#5a4636', [0, 0, 0], .13, [.85, 1.2, .9], 3); k.esfera('#6a5442', [0, .17, .04], .085, [1, 1, 1], 3); for (const s of [-1, 1]) { k.cone('#6a5442', [s * .05, .22, .03], .035, .11, 12); k.chapa('#3e3028', [[0, .08], [s * .28, .22], [s * .62, .1], [s * .55, -.04], [s * .42, .02], [s * .32, -.12], [s * .2, -.02], [s * .06, -.12]], [s * .06, 0, 0], 0, .012); k.viga('#5a4636', [s * .06, .07, .01], [s * .34, .21, .01], .014, 8); k.viga('#5a4636', [s * .34, .21, .01], [s * .66, .1, .01], .012, 8); }
}), 0, e);
const boi = (k: Kit, x: number, z: number, c = '#8a5f3c', rot = 0) => k.em([x, 0, z], () => k.com('pintura', () => {
  k.esfera(c, [0, .42, 0], .22, [1.65, .95, .9], 3); k.esfera(c, [.42, .55, 0], .13, [1.2, .95, .85], 3); for (const s of [-1, 1]) { k.cone('#e8e0cc', [.42, .64, s * .07], .025, .12, 10); for (const a of [-.24, .22]) k.viga(c, [a, .34, s * .1], [a, 0, s * .1], .045, 12, .032); } k.viga(c, [-.36, .5, 0], [-.42, .18, 0], .016, 8);
}), rot, 1.05);
const mar = (k: Kit, z = -.6, d = 4, c = '#4a8a9a') => k.com('vidro', () => k.bloco(c, [0, .05, z - d / 2], [26, .08, d]));

export const taxonomia: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-taxonomy-and-terminology', nome: 'Taxonomy and Terminology', materia: 'ingles',
  fecho: 'Antes de traduzir, pergunte quem está dentro de quem: grupo maior, grupo menor, exemplo.',
  atos: [
    {
      trilho: 'Caixas de caixas', quando: 'Belong to', onde: 'Museu natural', titulo: ['O morcego', 'dentro do grupo'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Mammals are vertebrates; bats belong to the mammal group.” Três caixas, uma dentro da outra: vertebrates é a mais ampla; mammals, a do meio; bats, o subconjunto citado. Belong to diz pertencimento. A leitura reconstrói a inclusão que o trecho afirma, e não a que a palavra lembra.',
      gancho: 'Family é família de quem?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Vertebrates', em: [-2.3, 2.75, -.5], nota: 'A caixa maior: cabe nela muito mais que mamífero.' }, { t: 'Bats', em: [.4, 2.35, .3], nota: 'O exemplo citado: está dentro das duas caixas.' }],
      cena: k => { ([[4.6, 2.4, -.9, AZUL], [3, 1.75, -.6, VERDE], [1.5, 1.15, -.3, OURO]] as const).forEach(([w, h, z, c]) => k.com('madeira', () => { for (const s of [-1, 1]) k.bloco(c, [s * w / 2, 0, z], [.09, h, .7]); k.bloco(c, [0, h, z], [w + .09, .09, .7]); })); k.placa('vertebrates', [-1.4, 2.02, -.7], { w: 1.4, h: .3, fundo: AZUL, tinta: PAPEL }); k.placa('mammals', [-.8, 1.4, -.35], { w: 1.05, h: .28, fundo: VERDE, tinta: PAPEL }); k.vivo(() => morcego(k, .95), (g, t) => g.position.set(0, .7 + Math.sin(t * 2) * .06, .05)); k.pessoa([2.8, 0, .4], { ...eu(1), rot: -1, braco: 'alto' }); k.pessoa([-2.8, 0, .4], { ...eu(2), esc: 1.1, rot: 1 }); },
    },
    {
      trilho: 'A escada', quando: 'Family, genus, species', onde: 'Arquivo da coleção', titulo: ['Family', 'não tem tia nem avó'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Na hierarquia tradicional, a family reúne gêneros, e o genus é mais amplo que a species. Species, organism e classification ajudam como cognatos; family, aqui, é categoria taxonômica, e não parentes na sala. O texto pode adotar outro recorte: títulos e subtítulos mostram em que nível se está.',
      gancho: 'E se um gênero tiver uma espécie só?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Mais amplo', em: [-1.9, 2.5, -.3], nota: 'A gaveta grande, que guarda vários gêneros dentro.' }, { t: 'Mais restrito', em: [2, 1.55, .5], nota: 'A menor das três: a espécie que o trecho descreve.' }],
      cena: k => { ([['family', -1.8, 1.7, VERM, 1.7], ['genus', 0, 1.2, AZUL, 1.45], ['species', 1.65, .75, VERDE, 1.3]] as const).forEach(([t, x, h, c, w]) => { k.com('madeira', () => { k.bloco('#7a5236', [x, 0, -.5], [w, h, .75]); for (let i = 0; i < Math.round(h / .42); i++) { k.bloco('#94683f', [x, .06 + i * .41, -.11], [w - .14, .34, .03]); } }); k.com('metal', () => { for (let i = 0; i < Math.round(h / .42); i++) k.esfera('#c8a050', [x, .22 + i * .41, -.08], .035, [1, 1, 1], 2); }); k.placa(t, [x, h + .03, -.2], { w: w * .85, h: .32, fundo: c, tinta: PAPEL }); }); k.pessoa([.75, 0, .6], { ...eu(6), rot: -2.4, mao: 'livro' }); k.pessoa([2.8, 0, .3], { ...eu(0), rot: -1.3 }); },
    },
    {
      trilho: 'Dois gêneros', quando: 'Whereas e described', onde: 'Estufa', titulo: ['Várias aqui,', 'uma só ali'], luz: 'dia', chao: 'grama', fundo: 'floresta', som: ['mata', 'passaros'],
      texto: '“This genus includes several species, whereas that genus contains only one described species.” Includes e contains marcam inclusão; whereas contrasta os dois. Described limita: uma espécie descrita até agora. Não conclua que o segundo gênero jamais terá outra reconhecida.',
      gancho: 'Como saber o que é definição?', camera: { ang: 4, alt: 17, dist: 12.2, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Several species', em: [-1.6, 1.95, 0], nota: 'Muitos vasos, todos na mesma bancada: um gênero.' }, { t: 'Only one described', em: [1.8, 1.95, 0], nota: 'Um vaso só, com espaço de sobra ao lado dele.' }],
      cena: k => { for (const [x, w] of [[-1.6, 2.6], [1.8, 1.9]] as const) k.com('madeira', () => { k.bloco('#a8784a', [x, .5, -.1], [w, .07, .7]); for (const s of [-1, 1]) k.bloco('#8a5f3c', [x + s * (w / 2 - .1), 0, -.1], [.09, .5, .6]); }); const vaso = (x: number, c: string, i: number) => { k.com('reboco', () => k.cilindro('#b8603c', [x, .57, -.1], .1, .18, .14, 24)); k.com('folha', () => { k.viga('#4a7a3a', [x, .72, -.1], [x, 1.02 + (i % 3) * .1, -.1], .018, 8); for (let q = 0; q < 6; q++) { const a = q * 1.05; k.esfera('#5a9a40', [x + Math.cos(a) * .1, .84 + (q % 3) * .07, -.1 + Math.sin(a) * .1], .07, [1.4, .4, .8], 2); } for (let q = 0; q < 6; q++) { const a = q * 1.05; k.esfera(c, [x + Math.cos(a) * .06, 1.06 + (i % 3) * .1, -.1 + Math.sin(a) * .06], .05, [1, .6, 1], 2); } k.esfera('#f0d060', [x, 1.09 + (i % 3) * .1, -.1], .035, [1, 1, 1], 2); }); }; ['#d85a7a', '#e8a040', '#8a5ac0', '#e8e0f0', '#d84030'].forEach((c, i) => vaso(-2.6 + i * .5, c, i)); vaso(1.3, '#4a80c8', 1); k.pessoa([0, 0, .3], { ...jaleco(1, .8), mao: 'livro' }); k.pessoa([2.9, 0, .6], { ...eu(0), rot: -1.2 }); },
    },
    {
      trilho: 'A definição', quando: 'Whose females…', onde: 'Fazenda', titulo: ['Grupo maior', 'mais o traço'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['passaros', 'vento'],
      texto: '“Mammals are vertebrates whose females produce milk for their young.” Vertebrates dá o grupo; a oração com whose dá a característica que delimita. Já “Bats are mammals” só situa: não define mamífero algum. Definir pede categoria ampla e traço próprio, os dois juntos.',
      gancho: 'Então todo mamífero voa?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Whose', em: [.6, 2.4, -.7], nota: 'Cujas fêmeas: liga o grupo ao traço que o separa.' }, { t: 'Their young', em: [-.35, .2, 1.4], nota: 'Filhotes. Their retoma os mamíferos da frase.' }],
      cena: k => { lousa(k, ['mammals', ['vertebrates', AZUL], ['whose…', VERM], ['milk', VERDE]], 1.55); boi(k, -1.7, .2, '#e8dcc8'); k.em([-1.2, 0, .75], () => boi(k, 0, 0, '#a87850'), 0, .6); k.cerca([-3.2, -.45], [3.2, -.45], false, .5); k.pessoa([1.4, 0, .4], { ...eu(1), chapeu: 'palha', rot: -1 }); k.com('metal', () => { k.cilindro('#c4ccd0', [.8, 0, .55], .13, .26, .16, 28); k.cilindro('#f4f4f0', [.8, .25, .55], .15, .012, .15, 28); k.cilindro('#b4bcc0', [2.2, 0, .3], .18, .42, .18, 28); k.cilindro('#b4bcc0', [2.2, .42, .3], .18, .1, .09, 28); }); },
    },
    {
      trilho: 'Só o exemplo voa', quando: 'For example, that can', onde: 'Bosque à noite', titulo: ['O que vale', 'para um só'], luz: 'noite', chao: 'mata', fundo: 'floresta', som: ['grilos', 'mata'],
      texto: '“Bats, for example, are mammals that can fly.” For example marca exemplificação; that can fly qualifica os morcegos, e não o grupo inteiro. Nada ali autoriza dizer que todo mamífero voa. Separe definição, inclusão e propriedade do subconjunto, e a alternativa exagerada cai sozinha.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Can fly', em: [.8, 2.85, 0], nota: 'Propriedade dos morcegos: não sobe para o grupo.' }, { t: 'Também mamífero', em: [-1.8, 1.35, .5], nota: 'Está na mesma caixa e continua com os pés no chão.' }],
      cena: k => { for (let i = 0; i < 4; i++) k.vivo(() => morcego(k, .8 + (i % 2) * .25), (g, t) => { g.position.set(-.4 + i * .85 + Math.sin(t * .7 + i) * .25, 2 + Math.sin(t * 1.3 + i * 2) * .18 - (i % 2) * .3, -.3); g.rotation.y = Math.sin(t * .5 + i) * .3; }); boi(k, -1.8, .3, '#7a5236'); k.pessoa([1.9, 0, .5], { ...eu(0), rot: -.8, braco: 'alto' }); k.pessoa([2.5, 0, .3], { ...eu(2), esc: 1.1, rot: -.9 }); k.lampiao([.6, 0, -.6]); k.foco = { em: [1.2, 1.9, 1.3], forca: 9, cor: '#ffdca0' }; },
    },
  ],
};

export const poemas: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-songs-and-poems', nome: 'Songs and Poems', materia: 'ingles',
  fecho: 'Toda leitura de poema volta ao verso: que palavra, exatamente, autoriza o que você disse?',
  atos: [
    {
      trilho: 'A manhã no bolso', quando: 'Imagem', onde: 'Rua ao amanhecer', titulo: ['Dobrar', 'o que não se dobra'], luz: 'tarde', chao: 'pedra', fundo: 'casario', som: ['passaros', 'vento'],
      texto: '“I fold the morning into my pocket / and walk where yesterday still waits.” Ninguém dobra a manhã. Fold, pocket e waits aproximam o tempo de objetos e gestos: alguém tenta guardar algo, e o passado ainda está ali. A imagem sugere isso; não conta que fato da vida a motivou.',
      gancho: 'Quem fala é quem escreveu?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'The morning', em: [-1.4, 2.6, -.2], nota: 'Vira pano: algo que se dobra e se leva consigo.' }, { t: 'Yesterday', em: [2, 2.05, .1], nota: 'Still waits: ainda espera, sentado no banco.' }],
      cena: k => { k.com('pano', () => { for (let i = 0; i < 16; i++) k.bloco(['#f0b060', '#f0c078', '#f4d29a'][i % 3], [-2.5 + i * .13, .75 + Math.sin(i * .7) * .06, -.1 + Math.cos(i * .7) * .08], [.14, 1.35 - i * .035, .02]); k.esfera('#f8e0a0', [-1.7, 1.75, -.06], .22, [1, 1, .12], 3); }); k.pessoa([-.35, 0, .25], { ...eu(0), rot: -1.2, braco: 'baixo' }); k.com('madeira', () => { k.bloco('#8a5f3c', [2, .34, -.1], [1.3, .06, .42]); k.bloco('#8a5f3c', [2, .5, -.32], [1.3, .3, .05]); for (const s of [-.55, .55]) k.bloco('#5a3e28', [2 + s, 0, -.1], [.07, .34, .4]); }); k.pessoa([2, .06, 0], { ...eu(6), cor: '#a8a49a', calca: '#8a867c', cabelo: undefined, sentada: true, rot: -.5 }); k.lampiao([.9, 0, -.8]); },
    },
    {
      trilho: 'Eu e você', quando: 'Eu lírico', onde: 'Duas metades da casa', titulo: ['A mesma sala,', 'dois nomes'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“You call it home; I call it a borrowed room.” You e I marcam dois olhares; borrowed, emprestado, sugere vínculo provisório. O eu lírico não é automaticamente o autor: descubra quem fala, a quem se dirige e que tensão organiza as imagens. Só depois traduza.',
      gancho: 'E quando o verso volta?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Home', em: [-1.8, 2.45, -.3], nota: 'You: poltrona, estante, raiz. Aqui se fica.' }, { t: 'A borrowed room', em: [1.7, 2.45, -.3], nota: 'I: a mala no chão, pronta. Aqui se passa.' }],
      cena: k => { k.com('liso', () => k.bloco('#e8c040', [0, .035, .1], [.05, .012, 2])); k.estante([-2.7, 0, -.8], 1.1, 1.9, 0); k.placa('home', [-1.45, 1.35, -.8], { w: 1, h: .38, fundo: VERDE, tinta: PAPEL, pes: true }); k.cadeira([-1.9, 0, .1], .4, 1.25); k.pessoa([-1.9, .05, .13], { ...eu(1), sentada: true, rot: .4 }); k.placa('borrowed', [1.5, 1.35, -.8], { w: 1.3, h: .38, fundo: CINZA, tinta: PAPEL, pes: true }); k.pessoa([1.4, 0, .3], { ...eu(0), rot: -.6, mao: 'mala' }); k.com('madeira', () => { k.bloco('#7a4a30', [2.4, 0, .1], [.7, .42, .3]); k.bloco('#5a3420', [2.4, .42, .1], [.2, .05, .05]); }); },
    },
    {
      trilho: 'O refrão', quando: 'Repetição', onde: 'Farol na estrada', titulo: ['A luz', 'pedida três vezes'], luz: 'noite', chao: 'grama', fundo: 'costa', som: ['mar', 'vento'],
      texto: 'Refrão autoral: “Keep a light for me.” Repetido, concentra um pedido de acolhimento. Se a estrofe diz “I no longer know the road”, a luz ganha relação com orientação e retorno. Repetir não resume sozinho o poema: veja se o refrão confirma as estrofes ou as tensiona.',
      gancho: 'E as palavras que o dicionário não tem?', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'A light', em: [-1.7, 3, -.4], nota: 'Volta a cada refrão, como a luz do farol volta.' }, { t: 'The road', em: [1.7, 1.75, .5], nota: 'No longer know: já não conhece o caminho.' }],
      cena: k => { k.com('reboco', () => { for (let i = 0; i < 6; i++) k.cilindro(i % 2 ? '#f0ebe0' : VERM, [-1.7, i * .32, -.5], .36 - i * .025, .32, .335 - i * .025, 32); }); k.com('metal', () => { k.cilindro('#2a2c30', [-1.7, 1.92, -.5], .32, .05, .32, 32); k.cone('#2a2c30', [-1.7, 2.3, -.5], .24, .22, 28); }); k.luzinha('#fff0b0', [-1.7, 2.12, -.5], .15); k.vivo(() => { for (const s of [-1, 1]) k.luzinha('#fff0b0', [s * 1.1, 0, 0], .05, [18, 1, 1]); }, (g, t) => { g.position.set(-1.7, 2.12, -.5); g.rotation.y = t * .5; }); k.com('terra', () => { for (let i = 0; i < 15; i++) k.cilindro('#8a7050', [3.4 - i * .3, .004 + i * .0005, .75 - Math.sin(i * .35) * .35], .28, .01, .28, 22); }); k.pessoa([1.5, 0, .55], { ...eu(0), rot: -1.3, mao: 'saco', andando: true }); k.foco = { em: [.6, 1.9, 1.4], forca: 10, cor: '#ffe6b0' }; },
    },
    {
      trilho: 'Gonna, wanna', quando: 'Oralidade', onde: 'Palco pequeno', titulo: ['A canção', 'escreve como fala'], luz: 'noite', chao: 'palco', fundo: 'galpao', som: ['multidao', 'tambor'],
      texto: 'Gonna é going to; wanna é want to; ain’t faz as vezes de várias negativas, conforme a construção. São usos coloquiais, e não palavras sem sentido. “Who hears a promise in an empty hall?” pergunta sem querer resposta: a interrogação retórica diz que ninguém escuta.',
      gancho: 'E as palavras que enganam?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Gonna', em: [-1.6, 2.35, -.4], nota: 'Going to dito depressa, como se canta mesmo.' }, { t: 'An empty hall', em: [2, 1.5, .8], nota: 'Cadeiras vazias: a pergunta já traz a resposta.' }],
      cena: k => { k.com('madeira', () => { for (let i = 0; i < 9; i++) k.bloco(['#a8784a', '#98693f'][i % 2], [-2.7 + i * .31, 0, -.35], [.3, .28, 1.3]); }); k.placa('gonna', [-2.3, 1.3, -.95], { w: 1.05, h: .34, fundo: ROXO, tinta: PAPEL, pes: true }); k.placa('wanna', [-.7, 1.3, -.95], { w: 1.05, h: .34, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([-1.5, .28, -.3], { ...eu(1), rot: .35, braco: 'alto' }); k.microfone([-1.2, .28, -.05], .8); for (let i = 0; i < 6; i++) k.cadeira([.9 + (i % 3) * .75, 0, -.1 + Math.floor(i / 3) * .8], -1.4, 1); k.foco = { em: [-1.4, 2.4, 1.2], forca: 14, cor: '#ffd890' }; },
    },
    {
      trilho: 'Conta os passos', quando: 'Falsos cognatos', onde: 'Quarto escuro', titulo: ['Pretend', 'não é pretender'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: '“I pretend to sleep; actually, I count the steps.” Pretend é fingir; actually, na verdade; eventually, por fim. O eu finge dormir e, de fato, conta os passos. “I used to wait; now I leave the door unlocked”: o hábito mudou, mas porta destrancada não prova reconciliação.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Pretend to sleep', em: [-1.5, 1.7, .1], nota: 'Finge: quem lesse pretender mudaria o gesto.' }, { t: 'Unlocked', em: [1.9, 2.45, -.4], nota: 'Destrancada, só isso. Quem entrou? O verso cala.' }],
      cena: k => { cama(k, -1.5, .1, { c: '#4a6a8a', quem: eu(1) }); porta(k, 1.9, -.6, { c: '#7a5236', aberta: true, w: 1, h: 1.6 }); k.com('liso', () => { for (let i = 0; i < 6; i++) k.esfera('#e8d8a0', [1.7 - i * .32, .035, .2 + (i % 2) * .18], .075, [1.5, .12, .7], 2); }); balao(k, '1, 2, 3…', [.35, 1.6, .1], { w: 1.1, h: .36, pensa: true }); k.foco = { em: [1.7, 1.6, .8], forca: 8, cor: '#ffd890' }; },
    },
  ],
};

export const calorias: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-calories-and-energy', nome: 'Calories and Energy', materia: 'ingles',
  fecho: 'Número sem base não responde nada: por porção, por grama ou pela embalagem inteira?',
  atos: [
    {
      trilho: 'Entra e sai', quando: 'Intake, expenditure', onde: 'Cozinha e pista', titulo: ['Ingerida', 'e gasta'], luz: 'dia', chao: 'pedra', fundo: 'bairro', som: ['multidao'],
      texto: 'Intake é a energia que entra, com alimentos e bebidas; expenditure, a que se gasta para manter as funções do corpo e se mover. Burn pode nomear esse gasto. “Energy intake exceeded expenditure”: a entrada foi maior. Trocar os termos de lado inverte a relação inteira.',
      gancho: 'Um dia assim já basta para concluir?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Intake', em: [-1.9, 2.45, -.3], nota: 'O prato: tudo o que se come e se bebe no dia.' }, { t: 'Expenditure', em: [1.8, 2.45, -.3], nota: 'O corpo em marcha, e também o corpo parado.' }],
      cena: k => { k.placa('intake', [-1.9, 1.4, -.7], { w: 1.3, h: .4, fundo: VERDE, tinta: PAPEL, pes: true }); k.placa('expenditure', [1.8, 1.4, -.7], { w: 1.8, h: .4, fundo: VERM, tinta: PAPEL, pes: true }); k.mesa([-1.9, 0, .15], 1.6, .7, { h: .5, pano: '#f0ebe0' }); k.com('liso', () => { k.cilindro('#fbfaf5', [-1.9, .56, .2], .28, .03, .32, 36); k.esfera('#f0ead8', [-2, .6, .18], .12, [1.2, .5, 1], 3); k.esfera('#7a4a30', [-1.78, .6, .22], .1, [1.2, .5, 1], 3); for (let i = 0; i < 4; i++) k.esfera('#5a9a40', [-1.95 + i * .06, .62, .36], .05, [1, .6, 1], 2); }); k.pessoa([-1.9, 0, -.3], { ...eu(1), rot: 0 }); k.vivo(() => k.pessoa([0, 0, 0], { ...eu(0), rot: 1.5, andando: true }), (g, t) => g.position.set(1.75 + Math.sin(t * .6) * .35, Math.abs(Math.sin(t * 5)) * .05, .35)); k.arvore([3, 0, -1.2], 1.1); },
    },
    {
      trilho: 'A ressalva', quando: 'Therefore… however', onde: 'Calendário', titulo: ['Um dia', 'não é um padrão'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Intake exceeded expenditure. Therefore, energy was available for storage; however, one day does not establish a long-term pattern.” Therefore liga diferença e consequência; however freia a conclusão. O peso de um dia também varia por água: não prova mudança de gordura.',
      gancho: 'E os números do rótulo?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'One day', em: [-1.7, 2.55, -.5], nota: 'Um quadrinho marcado, no meio de tantos vazios.' }, { t: 'Long-term', em: [1.5, 2.75, -.5], nota: 'O mês todo: só ele poderia mostrar um padrão.' }],
      cena: k => { k.com('madeira', () => k.bloco('#7a5236', [0, .55, -.75], [4.4, 1.8, .08])); k.com('liso', () => { for (let i = 0; i < 28; i++) k.bloco(i === 8 ? VERM : '#f4efe2', [-1.86 + (i % 7) * .62, 1.92 - Math.floor(i / 7) * .42, -.7], [.55, .36, .02]); }); k.com('metal', () => { k.bloco('#c4ccd0', [-2.3, 0, .4], [.65, .08, .5]); k.cilindro('#f0f0ea', [-2.3, .08, .22], .12, .02, .12, 28); }); k.pessoa([-2.3, .08, .42], { ...eu(0), rot: .5 }); k.pessoa([2.2, 0, .4], { ...jaleco(1, -.9), mao: 'livro' }); },
    },
    {
      trilho: 'O rótulo', quando: 'Per serving', onde: 'Mercado', titulo: ['Trinta gramas', 'ou o pacote?'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'Rótulo inventado para treino: 120 kcal por porção de 30 g. Duas porções são 240 kcal. O número só vale com a sua base: energia por 100 g não é energia da embalagem. Rótulos usam quilocalorias, no dia a dia chamadas de calorias. Antes de calcular, confira unidade e porção.',
      gancho: 'Up to é quanto?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'One serving', em: [-.4, 1.55, .5], nota: 'Trinta gramas: 120 kcal no rótulo do exercício.' }, { t: 'O pacote', em: [-2, 2.65, -.3], nota: 'Muitas porções lá dentro: outra conta, outra base.' }],
      cena: k => { k.com('pano', () => { k.bloco('#d8a040', [-2, 0, -.4], [1.2, 1.9, .5]); k.bloco('#c88a30', [-2, 1.9, -.4], [1.1, .1, .3]); }); k.placa('120 kcal\n30 g', [-2, .75, -.13], { w: .95, h: .65, fundo: PAPEL, tinta: '#2a2420' }); k.mesa([.5, 0, .2], 2.4, .8, { h: .5 }); for (let i = 0; i < 2; i++) { const x = -.2 + i * 1.3; k.com('liso', () => { k.cilindro('#fbfaf5', [x, .56, .2], .22, .12, .32, 36); for (let q = 0; q < 14; q++) k.anel('#d8a860', [x + Math.cos(q * 2.4) * .2 * Math.sqrt(q / 14), .7, .2 + Math.sin(q * 2.4) * .2 * Math.sqrt(q / 14)], .045, .018); }); } k.placa('240 kcal', [2.3, 1.35, -.6], { w: 1.4, h: .42, fundo: VERM, tinta: PAPEL, pes: true }); k.pessoa([.5, 0, -.35], { ...eu(1), rot: 0 }); k.pessoa([2.5, 0, .4], { ...eu(0), rot: -1.1 }); },
    },
    {
      trilho: 'Teto e chão', quando: 'Up to, at least', onde: 'Salão das medidas', titulo: ['O máximo', 'não é promessa'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'At least põe um chão: no mínimo isso. Up to põe um teto: “This container provides up to 300 kcal, depending on the portion”, e uma porção menor fornece menos. Twice as much é o dobro da base indicada; more energy diz apenas que é mais, sem dizer quanto.',
      gancho: 'E se a base for diferente?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Up to', em: [1.6, 2.65, -.3], nota: 'A tábua de cima: pode chegar até ali, ou não.' }, { t: 'At least', em: [-1.6, 1.75, -.3], nota: 'A tábua de baixo: menos que isso não pode ser.' }],
      cena: k => { for (const [x, y, c] of [[-1.6, .55, VERDE], [1.6, 1.65, VERM]] as const) { k.com('madeira', () => { for (const s of [-.75, .75]) k.bloco('#7a5236', [x + s, 0, -.4], [.09, 2.1, .3]); k.bloco(c, [x, y, -.4], [1.6, .08, .5]); }); } k.com('liso', () => { k.cilindro('#e0a040', [-1.6, .63, -.4], .28, .8, .28, 32); k.cilindro('#e0a040', [1.6, 0, -.4], .28, 1.05, .28, 32); }); k.placa('at least', [-1.6, .12, .05], { w: 1.25, h: .34, fundo: VERDE, tinta: PAPEL }); k.placa('up to', [1.6, 1.78, -.1], { w: 1.05, h: .34, fundo: VERM, tinta: PAPEL }); k.seta(VERM, [2.15, .5, -.1], [2.15, 1.55, -.1], .04); k.pessoa([0, 0, .4], { ...eu(1), rot: .4, mao: 'livro' }); },
    },
    {
      trilho: 'A ou B', quando: 'Por grama', onde: 'Balança da feira', titulo: ['O número maior', 'perdeu a conta'], luz: 'dia', chao: 'pedra', fundo: 'casario', som: ['multidao'],
      texto: 'Exemplo inventado: A tem 100 kcal em 25 g; B tem 150 kcal em 50 g. B vence por porção. Por grama, A vence: 4 contra 3 kcal. A alternativa que cita o número maior pode ter trocado a base da comparação. Reescreva sempre: quanto, de quê, por quanto de quê.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A', em: [-1.9, 2.55, -.3], nota: '100 kcal em 25 g: quatro quilocalorias por grama.' }, { t: 'B', em: [1.9, 2.55, -.3], nota: '150 kcal em 50 g: três quilocalorias por grama.' }],
      cena: k => { k.mercado(2, [0, -1.6], {}); k.colunas([VERDE], [1.45], [-1.9, -.4], .6); k.colunas([OURO], [1.1], [1.9, -.4], .6); k.placa('4 kcal/g', [-1.9, 1.6, -.4], { w: 1.3, h: .38, fundo: VERDE, tinta: PAPEL }); k.placa('3 kcal/g', [1.9, 1.6, -.4], { w: 1.3, h: .38, fundo: OURO, tinta: PAPEL }); k.pessoa([0, 0, .1], { ...eu(6), chapeu: 'palha', rot: 0 }); k.pessoa([-1.1, 0, .6], { ...eu(1), rot: 2.6, mao: 'saco' }); k.pessoa([1, 0, .6], { ...eu(0), rot: -2.6 }); },
    },
  ],
};

export const terremotos: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-earthquakes', nome: 'Earthquakes', materia: 'ingles',
  fecho: 'Can, may e some são o sismógrafo da frase: medem até onde a afirmação chega.',
  atos: [
    {
      trilho: 'A ruptura', quando: 'Fault', onde: 'Costa', titulo: ['Fault', 'não é culpa'], luz: 'tarde', chao: 'pedra', fundo: 'costa', som: ['vento', 'mar'],
      texto: '“The earthquake ruptured a fault beneath the coast. Aftershocks followed, and inspectors checked damaged buildings.” Fault é a falha geológica, e não o erro de alguém. Aftershocks são os tremores que vêm depois do principal. Damaged diz danificados: não informa que caíram.',
      gancho: 'De onde vem o tremor?', camera: { ang: 4, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Fault', em: [0, .55, 1.1], nota: 'A fenda: dois blocos de rocha que se deslocaram.' }, { t: 'Damaged', em: [2, 2.45, -.5], nota: 'Rachou e continua de pé. Collapsed seria outra palavra.' }],
      cena: k => { k.com('rocha', () => { for (let i = 0; i < 9; i++) { const z = -1.7 + i * .42, x = Math.sin(i * 1.3) * .16; k.bloco('#7a6a58', [x - .75, 0, z], [1.2, .2 + (i % 2) * .03, .46], [0, 0, .05]); k.bloco('#6a5a4a', [x + .72, 0, z], [1.1, .07, .46]); k.bloco('#1e1814', [x, .005, z], [.3, .02, .46]); } }); k.casa([-2.4, 0, -.7], { esc: .85, parede: '#e0cba8' }); k.em([2.2, 0, -.7], () => { k.casa([0, 0, 0], { esc: .85, parede: '#d8b890' }); k.com('liso', () => { for (const [a, b, c, d] of [[-.3, .75, -.12, .55], [-.12, .55, -.25, .35], [-.25, .35, -.08, .1]] as const) k.viga('#2a201a', [a, b, .47], [c, d, .47], .014, 6); }); }, 0); k.pessoa([1.5, 0, .5], { ...eu(0), chapeu: 'capacete', rot: 2.2, mao: 'livro' }); k.pessoa([2.6, 0, .6], { ...eu(1), chapeu: 'capacete', rot: -2.6 }); },
    },
    {
      trilho: 'A cadeia', quando: 'As a result', onde: 'Corte da crosta', titulo: ['Acumula, desliza,', 'propaga, treme'], luz: 'dia', chao: 'areia', fundo: 'serra', som: ['vento'],
      texto: '“Stress accumulates along a fault. When the rocks slip, energy travels as seismic waves; as a result, the ground shakes.” When marca a ocasião da ruptura; as a result liga as ondas ao efeito. É um processo comum, ligado ao movimento tectônico: a frase não diz que todos são iguais.',
      gancho: 'Todo tremor no mar vira tsunami?', camera: { ang: -4, alt: 17, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Slip', em: [-.1, 1.85, .2], nota: 'O deslizamento: aqui a energia presa se solta.' }, { t: 'Seismic waves', em: [2.2, 1.2, .8], nota: 'Saem do ponto e correm em todas as direções.' }],
      cena: k => { k.vivo(() => k.com('rocha', () => { ['#8a6a4a', '#a88860', '#c0a078'].forEach((c, i) => k.bloco(c, [-1.45, i * .36, -.2], [2.6, .36, 1.3])); }), (g, t) => { const u = t % 5; g.position.set(u < .25 ? Math.sin(u * 50) * .03 : 0, u < 2.5 ? .16 : .02, 0); }); k.com('rocha', () => { ['#8a6a4a', '#a88860', '#c0a078'].forEach((c, i) => k.bloco(c, [1.25, i * .36 - .12 + (i ? 0 : .06), -.2], [2.6, .36, 1.3])); }); for (let i = 0; i < 4; i++) k.vivo(() => k.com('liso', () => k.anel('#e85a30', [0, 0, 0], 1, .012, [0, 0, 0])), (g, t) => { const u = (t * .3 + i / 4) % 1; g.position.set(-.1, .55, .48); g.scale.setScalar(.12 + u * 1.5); g.visible = u < .92; }); k.casa([2, .96, -.3], { esc: .55 }); },
    },
    {
      trilho: 'Some, may, if', quando: 'Tsunami', onde: 'Mar aberto', titulo: ['Só se o fundo', 'se mexer'], luz: 'guerra', chao: 'areia', fundo: 'mar', som: ['mar', 'vento'],
      texto: '“Some undersea earthquakes may trigger a tsunami if they displace the seafloor.” Três freios numa frase: some, alguns; may, podem; if, se deslocarem o fundo do mar. A alternativa que diz que qualquer tremor gera tsunami apagou os três de uma vez.',
      gancho: 'Dá para prever o dia?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Tsunami', em: [.8, 2.6, -1], nota: 'Consequência possível, e com condição escrita.' }, { t: 'A praia', em: [-1.8, 1.55, .7], nota: 'O aviso só serve a quem entende o que ele diz.' }],
      cena: k => { mar(k, -.5, 6, '#3a7080'); k.com('vidro', () => { for (let i = 0; i < 40; i++) { const x = -5 + i * .26; k.cilindro(['#3a7a8a', '#4a8a98'][i % 2], [x, .05, -1.2 + Math.sin(i * .5) * .06], .34, 1.15 + Math.sin(i * .33) * .25, .16, 18); } }); k.com('liso', () => { for (let i = 0; i < 44; i++) k.esfera('#eef4f4', [-5 + i * .235, 1.24 + Math.sin(i * .3) * .25, -1.12 + (i % 3) * .06], .12 + (i % 4) * .025, [1.2, .8, 1], 2); }); k.placa('tsunami →', [2, 1.05, .1], { w: 1.4, h: .4, fundo: AZUL, tinta: PAPEL, pes: true }); for (let i = 0; i < 4; i++) k.pessoa([-2.6 + i * .62, 0, .5 + (i % 2) * .25], { ...eu(i), rot: 1.4, andando: true }); },
    },
    {
      trilho: 'O que se estima', quando: 'Cannot… exactly', onde: 'Estação sismológica', titulo: ['O perigo, sim;', 'o dia, não'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: '“Scientists cannot predict exactly when a damaging earthquake will occur in this region, but they can estimate seismic hazard from geological records.” Cannot e exactly negam uma coisa só: dizer quando. Can estimate afirma outra: avaliar o perigo com base em registros.',
      gancho: 'Então o que é o alerta?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Records', em: [-1.5, 2.75, -.5], nota: 'O passado gravado na linha: base da estimativa.' }, { t: 'When', em: [2, 2.45, -.4], nota: 'O relógio sem ponteiro: essa hora ninguém tem.' }],
      cena: k => { tela(k, [-1.3, .65, -.7], 2.9, 1.5, w => { const p: [number, number][] = []; for (let i = 0; i < 44; i++) { const a = i > 16 && i < 28 ? .5 * Math.exp(-Math.abs(i - 21) * .22) : .035; p.push([-1.3 + i * .06, .72 + Math.sin(i * 2.4) * a]); } for (let i = 1; i < p.length; i++) w.viga(VERM, [p[i - 1][0], p[i - 1][1], .03], [p[i][0], p[i][1], .03], .012, 6); for (const y of [.3, .72, 1.14]) w.bloco('#d8d0bc', [0, y, .012], [2.7, .008, .006]); }, { fundo: '#fbf7ea' }); k.com('metal', () => { k.cilindro('#3a4046', [2, 0, -.5], .06, 1.4, .06, 18); k.anel('#3a4046', [2, 1.75, -.5], .4, .05, [0, 0, 0]); }); k.com('liso', () => { k.cilindro('#fbfaf5', [2, 1.75, -.53], .38, .02, .38, 40, [Math.PI / 2, 0, 0]); for (let i = 0; i < 12; i++) k.esfera('#2a2c30', [2 + Math.sin(i * .5236) * .31, 1.75 + Math.cos(i * .5236) * .31, -.49], .022, [1, 1, 1], 1); }); k.pessoa([.75, 0, .4], jaleco(1, -2.4)); k.pessoa([-2.6, 0, .5], { ...jaleco(6, 2.5), mao: 'livro' }); },
    },
    {
      trilho: 'O alerta', quando: 'After a rupture begins', onde: 'Escola na região', titulo: ['O aviso corre', 'na frente da onda'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['sino', 'multidao'],
      texto: '“An early warning system may give nearby communities a brief alert after a rupture begins.” After: o terremoto já começou. O alerta antecipa a chegada do tremor, e não o seu início. May e brief completam: pode dar, e será curto; depende da distância e do sistema.',
      gancho: '', camera: { ang: 4, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Rupture', em: [-2.5, 1.35, .3], nota: 'Já começou aqui, longe da escola: esse é o after.' }, { t: 'Early warning', em: [1.2, 2.65, -.3], nota: 'Chega antes do tremor. Alguns segundos valem muito.' }],
      cena: k => { ondas(k, '#d84a30', [-2.6, .3], 6, .3, .38); k.com('rocha', () => { for (let i = 0; i < 5; i++) k.bloco('#2a201a', [-2.6 + Math.sin(i * 1.4) * .08, .01, -.1 + i * .2], [.12, .02, .22]); }); k.com('metal', () => { k.cilindro('#5a6268', [1.2, 0, -.6], .05, 1.95, .05, 18); for (const s of [-1, 1]) k.em([1.2, 1.9, -.6], () => k.cilindro('#e8b030', [0, 0, 0], .05, .32, .19, 28, [0, 0, s * -Math.PI / 2])); }); k.com('reboco', () => k.bloco('#e8d8b0', [2.5, 0, -1.1], [1.7, 1.55, .7])); k.placa('school', [2.5, 1.12, -.73], { w: 1, h: .28, fundo: AZUL, tinta: PAPEL }); porta(k, 2.5, -.73, { c: VERDE, aberta: true, w: .7, h: 1 }); for (let i = 0; i < 5; i++) k.pessoa([.3 + i * .55, 0, .35 + (i % 2) * .25], { ...eu(i), esc: i === 4 ? 1.55 : 1.15, rot: i === 4 ? -1.2 : .2, braco: i === 4 ? 'alto' : undefined }); },
    },
  ],
};

export const furacoes: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-hurricanes', nome: 'Hurricanes', materia: 'ingles',
  fecho: 'Marque três camadas na frase: o que já houve, o que se prevê e o que depende de um se.',
  atos: [
    {
      trilho: 'Água quente', quando: 'Supplies energy', onde: 'Oceano tropical', titulo: ['O mar', 'alimenta a tempestade'], luz: 'tarde', chao: 'mar', fundo: 'nada', som: ['mar', 'vento'],
      texto: '“Warm ocean water supplies energy to a developing tropical cyclone. Moist air rises, and condensation releases heat.” Água quente fornece energia, o ar úmido sobe, a condensação libera calor. Hurricane é o nome do ciclone tropical em certas regiões, quando atinge a intensidade correspondente.',
      gancho: 'Basta o mar estar quente?', camera: { ang: 4, alt: 17, dist: 12.6, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Moist air rises', em: [-2, 1.9, .3], nota: 'O ar úmido sobe: as setas saem da superfície.' }, { t: 'Condensation', em: [.6, 3, -.4], nota: 'O vapor vira gota na nuvem e devolve calor.' }],
      cena: k => { k.vivo(() => { for (let i = 0; i < 26; i++) { const a = i * .62, r = .5 + i * .06; k.nuvem([Math.cos(a) * r, 0, Math.sin(a) * r * .8], .42 + (i % 3) * .06, { cor: i % 2 ? '#c4ccd2' : '#9aa6b0' }); } }, (g, t) => { g.position.set(.4, 2.05, -.8); g.rotation.y = -t * .18; }); for (let i = 0; i < 5; i++) { const x = -2.4 + i * 1.2; k.seta('#e0784a', [x, .35, .1 - (i % 2) * .4], [x * .8 + .1, 1.35, -.1 - (i % 2) * .4], .045); } },
    },
    {
      trilho: 'O vento contrário', quando: 'However', onde: 'Céu cortado', titulo: ['A condição', 'que desarruma'], luz: 'guerra', chao: 'mar', fundo: 'nada', som: ['vento', 'mar'],
      texto: '“However, strong vertical wind shear can disrupt the storm’s organization.” However abre a ressalva: quando o vento muda muito com a altura, a tempestade perde a forma. Água quente, sozinha, não garante furacão. Can diz que pode desorganizar, e não que sempre desorganiza.',
      gancho: 'O que chega à costa?', camera: { ang: -4, alt: 16, dist: 12.6, alvo: [0, 1.3, 0] },
      rotulos: [{ t: 'Em cima', em: [1.9, 2.85, -.3], nota: 'O vento empurra o topo da nuvem para um lado.' }, { t: 'Embaixo', em: [-2, 1.35, .3], nota: 'E a base segue para outro: a torre se inclina.' }],
      cena: k => { for (let i = 0; i < 7; i++) k.nuvem([-1.1 + i * .36, .7 + i * .27, -.7], .85 - Math.abs(i - 3) * .06, { cor: ['#b4bcc4', '#c8d0d6', '#dfe4e8'][i % 3], chuva: i < 2 }); k.seta('#e8b040', [.6, 2.7, .1], [2.6, 2.7, .1], .06); k.seta('#4a90c0', [-.6, .95, .3], [-2.7, .95, .3], .06); },
    },
    {
      trilho: 'A maré que sobe', quando: 'Storm surge', onde: 'Vila costeira', titulo: ['Surge', 'não é tsunami'], luz: 'guerra', chao: 'areia', fundo: 'costa', som: ['mar', 'vento', 'chuva'],
      texto: '“The forecast warns of heavy rainfall and storm surge near the coast. Officials advise evacuation before roads flood.” Storm surge é a elevação da água causada pela tempestade, acima da maré prevista. Warns avisa; advise recomenda; before mostra que a retirada é preventiva.',
      gancho: 'Quem foi avisado saiu?', camera: { ang: 4, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Storm surge', em: [-2.1, 1.9, -.3], nota: 'A tempestade empurra o mar: o nível sobe na costa.' }, { t: 'Evacuation', em: [1.8, 2.05, .5], nota: 'A retirada das pessoas, e não o rumo do furacão.' }],
      cena: k => { k.com('vidro', () => k.bloco('#4a7a88', [-3.6, .1, -1], [5, .34, 7])); k.com('liso', () => { for (let i = 0; i < 24; i++) k.esfera('#eef4f4', [-1.12 + Math.sin(i) * .1, .3, -3 + i * .24], .11, [1, .5, 1.2], 2); }); k.com('madeira', () => { for (const [a, b] of [[-2.6, -.9], [-1.6, -.9], [-2.6, -1.6], [-1.6, -1.6]]) k.cilindro('#6a4a30', [a, 0, b], .06, .9, .06, 12); }); k.casa([-2.1, .85, -1.25], { esc: .7, parede: '#8ab0b0' }); k.cair('chuva', 90, 6); k.em([1.4, 0, -.7], () => onibus(k, '#c87a2a', .95)); k.placa('evacuation →', [2.2, 1.45, -1.3], { w: 1.8, h: .36, fundo: VERM, tinta: PAPEL, pes: true }); for (let i = 0; i < 4; i++) k.pessoa([.2 + i * .62, 0, .35 + (i % 2) * .2], { ...eu(i), mao: i % 2 ? 'mala' : 'saco', rot: 1.3, andando: true, esc: i === 2 ? 1.1 : 1.5 }); },
    },
    {
      trilho: 'Três tempos', quando: 'Yesterday, tonight, if', onde: 'Centro de previsão', titulo: ['Danificou,', 'pode virar'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: '“The hurricane damaged the harbor yesterday. Forecasters say it may turn north tonight.” Damaged é fato passado; may turn, possibilidade. “It will reach the coast if the current track holds”: tem will, mas o if condiciona. Forecasters say informa de quem é a previsão.',
      gancho: 'E a faixa do mapa, o que cobre?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Yesterday', em: [-2.2, 2.75, -.5], nota: 'Traço cheio: por aqui ele já passou de fato.' }, { t: 'May turn', em: [1.7, 2.9, -.5], nota: 'O cone alarga: quanto mais adiante, mais dúvida.' }],
      cena: k => { tela(k, [0, .6, -.75], 5, 1.9, w => { w.chapa('#6a9a5a', [[.9, .05], [2.35, .05], [2.35, 1.8], [1.8, 1.7], [1.5, 1.3], [1.7, .9], [1.2, .6]], [0, 0, .01], 0, .015); for (let i = 1; i < 6; i++) w.viga('#fffaf0', [-2.2 + (i - 1) * .32, .35 + (i - 1) * .06, .04], [-2.2 + i * .32, .35 + i * .06, .04], .025, 8); w.chapa('#f0ead8', [[-.55, .62], [1.5, 1.7], [1.95, .95], [1.6, .55]], [0, 0, .035], 0, .008); w.anel(VERM, [-.6, .65, .06], .14, .045, [0, 0, 0]); for (const s of [0, Math.PI]) w.viga(VERM, [-.6 + Math.cos(s) * .14, .65, .06], [-.6 + Math.cos(s) * .2, .65 + (s ? -.18 : .18), .06], .035, 8, .008); }, { fundo: '#3a6a8a' }); k.pessoa([-1.6, 0, .35], { ...eu(1), rot: 2.5, braco: 'alto' }); k.pessoa([1.3, 0, .4], { ...eu(6), rot: -2.6 }); k.foco = { em: [0, 2.2, 1.6], forca: 12, cor: '#ffe8c0' }; },
    },
    {
      trilho: 'Dois bairros', quando: 'Hazard e disaster', onde: 'Depois do vento', titulo: ['Vento parecido,', 'perda diferente'], luz: 'dia', chao: 'lama', fundo: 'costa', som: ['vento', 'multidao'],
      texto: '“Two districts faced similar winds but suffered different losses.” Hazard é o perigo físico; disaster, os efeitos graves sobre quem estava exposto. A categoria do vento não resume chuva, inundação e vulnerabilidade. E “were advised to leave” é recomendação: não prova que todos saíram.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'De um lado', em: [-2, 2.45, -.5], nota: 'Casa firme, em terreno alto: perdeu telhas.' }, { t: 'Do outro', em: [1.8, 1.95, -.2], nota: 'O mesmo vento encontrou tábua e várzea aberta.' }],
      cena: k => { k.com('terra', () => k.bloco('#8a7050', [-2.1, 0, -1], [2.6, .35, 1.9])); k.casa([-2.1, .35, -1], { esc: 1, parede: '#e8d8b0' }); k.com('telha', () => { for (let i = 0; i < 5; i++) k.bloco('#b8603c', [-2.7 + i * .3, .01, .35 + (i % 2) * .15], [.2, .04, .14], [0, i, 0]); }); k.com('madeira', () => { for (let i = 0; i < 20; i++) k.bloco(['#8a6a4a', '#9a7a58', '#6a4e34'][i % 3], [.9 + k.sorte(0, 1.9), .02 + (i % 6) * .05, -1 + k.sorte(0, .9)], [.95, .05, .15], [k.sorte(-.2, .2), i * .8, k.sorte(-.25, .25)]); for (const x of [1, 2.7]) k.bloco('#7a5a3e', [x, 0, -1.1], [.08, 1.05, .08], [0, 0, x > 2 ? -.2 : .12]); }); k.pessoa([.75, 0, .4], { ...eu(1), rot: 1.1, braco: 'baixo' }); k.pessoa([2.5, 0, .5], { ...eu(0), rot: -1.2, braco: 'baixo' }); k.pessoa([-1.2, 0, .45], { ...eu(6), rot: 1.3, mao: 'saco', andando: true }); },
    },
  ],
};

export const estufa: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-ecology-greenhouse-gases', nome: 'Ecology: Greenhouse Gases', materia: 'ingles',
  fecho: 'Emit envia, absorb retira. Siga o verbo, e a seta do carbono aponta para o lado certo.',
  atos: [
    {
      trilho: 'O cobertor', quando: 'Absorb and emit', onde: 'Planeta', titulo: ['A energia', 'demora a sair'], luz: 'espaco', chao: 'espaco', fundo: 'nada', som: ['vento'],
      texto: '“Greenhouse gases absorb outgoing infrared radiation and emit radiation in different directions, reducing the rate at which energy escapes to space.” Não bloqueiam tudo nem criam calor do nada: mudam o balanço. O efeito natural mantém a Terra habitável; mais gás intensifica o aquecimento.',
      gancho: 'De onde vem o gás a mais?', camera: { ang: 4, alt: 14, dist: 9.6, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Outgoing', em: [1.75, 2.35, .3], nota: 'A energia que a superfície devolve, rumo ao espaço.' }, { t: 'Greenhouse gases', em: [-1.5, 2.55, .3], nota: 'Absorvem a energia e reemitem para todos os lados.' }],
      cena: k => { k.globo([0, .55, -.4], .85, .12); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; k.com('liso', () => { const x = Math.cos(a) * 1.35, y = 1.4 + Math.sin(a) * 1.35; if (y > .35) { k.esfera('#d85a40', [x, y, -.35], .05, [1, 1, 1], 2); for (const s of [-1, 1]) k.esfera('#4a90c0', [x + s * .075, y + .015, -.35], .037, [1, 1, 1], 2); } }); } k.seta('#ff9a40', [.95, 1.5, .2], [2.5, 1.75, .2], .035); k.seta('#ff9a40', [.8, 2, .2], [1.25, 2.4, .2], .035); k.seta('#ffc070', [1.3, 2.1, .25], [.75, 1.8, .25], .03); k.seta('#ffc070', [-1.3, 1.9, .25], [-.8, 1.6, .25], .03); },
    },
    {
      trilho: 'A fonte', quando: 'Burning fossil fuels', onde: 'Usina', titulo: ['Quem emite', 'é o sujeito'], luz: 'tarde', chao: 'pedra', fundo: 'fabricas', som: ['maquinas'],
      texto: '“Burning fossil fuels adds carbon dioxide to the atmosphere.” O sujeito é o processo inteiro, burning fossil fuels; adds é o que ele faz; carbon dioxide, o que acrescenta. Antes de resumir, sublinhe agente e objeto de cada verbo. É assim que a cadeia fonte, gás e efeito fica de pé.',
      gancho: 'E quem retira?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Burning', em: [-1.5, 1.35, .6], nota: 'O carvão vai ao forno: aqui começa a frase.' }, { t: 'Adds', em: [.35, 2.7, -.6], nota: 'Acrescenta: o gás sai e fica na atmosfera.' }],
      cena: k => { k.fabrica([1.4, 0, -1.1], { esc: 1.15, chamines: 2, fumaca: true }); k.com('pedra', () => { for (let i = 0; i < 34; i++) { const a = i * 2.4, r = .8 * Math.sqrt(i / 34); k.pedra('#24221f', [-1.9 + Math.cos(a) * r, .02 + (1 - r / .8) * .42, .1 + Math.sin(a) * r * .7], .14, [1, .9, 1.1]); } }); k.pessoa([-.75, 0, .3], { ...eu(0), chapeu: 'capacete', rot: -1.2, mao: 'enxada' }); k.em([-2.5, 0, -1], () => k.caminhao('#5a6a72', '#24221f', .9), .3); k.pessoa([.2, 0, .55], { ...eu(1), chapeu: 'capacete', rot: .8, mao: 'livro' }); },
    },
    {
      trilho: 'Duas setas', quando: 'Whereas', onde: 'Floresta e queimada', titulo: ['Uma capta,', 'a outra libera'], luz: 'tarde', chao: 'mata', fundo: 'floresta', som: ['mata', 'fogo'],
      texto: '“Forests take up carbon dioxide through photosynthesis, whereas burning vegetation releases stored carbon.” Take up absorve; releases libera; stored é o que estava guardado. Desenhe duas setas: da atmosfera para a planta e, na queima, do estoque para a atmosfera. O estudo examina both.',
      gancho: 'Basta observar para saber a causa?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Take up', em: [-1.7, 2.9, -.2], nota: 'Desce para a folha: a fotossíntese retira do ar.' }, { t: 'Releases', em: [2.4, 2.6, -.2], nota: 'Sobe com a fumaça o carbono que estava guardado.' }],
      cena: k => { k.arvore([-2.4, 0, -.7], 1.35); k.arvore([-1.2, 0, -.9], 1.15); k.seta('#4aa060', [-1.75, 2.6, .1], [-1.75, 1.45, .1], .06); k.com('casca', () => { for (let i = 0; i < 5; i++) k.cilindro('#2a221c', [.8 + i * .5, 0, -.8 + (i % 2) * .5], .09, .55 + (i % 3) * .3, .05, 14, [0, 0, (i % 2 ? .12 : -.1)]); }); k.fogo([1.3, 0, -.2], .28, true); k.fogo([2.2, 0, -.4], .24, false); k.fumaca([1.8, .8, -.6], '#6a645c', 1.1, 5); k.seta('#e0683a', [1.75, 1.1, .2], [1.75, 2.4, .2], .06); k.pessoa([0, 0, .5], { ...eu(1), rot: .5, mao: 'livro' }); },
    },
    {
      trilho: 'A amostra', quando: 'Suggest, may contribute', onde: 'Campo de pesquisa', titulo: ['O solo úmido', 'e a cautela'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: 'Estudo hipotético: “plots with wetter soil released more methane during the sampling period. They suggest that local soil conditions may contribute to the difference.” A primeira frase descreve uma associação, ali e naquele período. A segunda interpreta. Temperatura e vegetação também contam.',
      gancho: 'Can store é para sempre?', camera: { ang: 4, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Wetter soil', em: [-1.6, 1.45, .3], nota: 'Mais metano aqui, no período em que se mediu.' }, { t: 'Outros fatores', em: [1.8, 1.75, .3], nota: 'O que cresce e o calor do dia também variam.' }],
      cena: k => { for (let i = 0; i < 4; i++) { const x = -2.4 + i * 1.55, u = i < 2; k.com('madeira', () => { for (const s of [-1, 1]) { k.bloco('#a8784a', [x + s * .6, 0, -.1], [.06, .14, 1.1]); k.bloco('#a8784a', [x, 0, -.1 + s * .55], [1.25, .14, .06]); } }); k.com('terra', () => k.bloco(u ? '#3e2e20' : '#a88458', [x, 0, -.1], [1.16, .09, 1.06])); if (u) k.com('vidro', () => { for (let q = 0; q < 3; q++) k.cilindro('#7ab0c0', [x - .3 + q * .3, .09, -.25 + (q % 2) * .35], .13, .008, .13, 24); }); k.com('metal', () => k.cilindro('#c4ccd0', [x, .09, -.15], .16, .22, .16, 28)); for (let q = 0; q < (u ? 5 : 2); q++) k.vivo(() => k.com('liso', () => k.esfera('#e8c060', [0, 0, 0], .045, [1, 1, 1], 2)), (g, t) => { const f = (t * .25 + q / 5 + i * .1) % 1; g.position.set(x + Math.sin(q * 2 + f * 4) * .15, .35 + f * .9, -.15); g.scale.setScalar(1 - f * .6); }); } k.pessoa([-.85, 0, .8], { ...jaleco(1, 2.6), mao: 'livro' }); k.pessoa([2.3, 0, .8], jaleco(0, -2.8)); },
    },
    {
      trilho: 'Sem atalho', quando: 'Although', onde: 'Parque eólico', titulo: ['Renovável', 'também tem impacto'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['vento'],
      texto: '“Some wetlands emit methane, while forests can store carbon. Renewable energy may reduce emissions, although each project has environmental impacts.” Some não é toda; can store não é para sempre; may reduce não elimina; although traz o impacto. Natural não quer dizer inofensivo.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.6, alvo: [0, 1.3, 0] },
      rotulos: [{ t: 'May reduce', em: [-1.6, 3, -.5], nota: 'Pode diminuir as emissões: não promete zerá-las.' }, { t: 'Although', em: [1.9, 1.75, .4], nota: 'A clareira aberta para a obra também entra na frase.' }],
      cena: k => { for (const [x, z, e] of [[-2.1, -.7, 1], [-.3, -1.1, .85], [1.2, -.9, .95]] as const) { k.com('metal', () => k.cilindro('#eef0f0', [x, 0, z], .085 * e, 2.1 * e, .045 * e, 24)); k.vivo(() => k.com('metal', () => { k.esfera('#eef0f0', [0, 0, 0], .08, [1, 1, 1], 3); for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3; k.viga('#f4f6f6', [0, 0, 0], [Math.cos(a) * .8, Math.sin(a) * .8, 0], .055, 12, .015); } }), (g, t) => { g.position.set(x, 2.1 * e, z + .12); g.rotation.z = t * 1.2; g.scale.setScalar(e); }); } k.com('casca', () => { for (let i = 0; i < 4; i++) k.cilindro('#7a5a3a', [1.5 + (i % 2) * .7, 0, .1 + Math.floor(i / 2) * .5], .13, .16, .15, 18); }); k.pessoa([2.7, 0, .2], { ...eu(1), rot: -1.1, mao: 'livro' }); k.pessoa([-1.2, 0, .6], { ...eu(0), chapeu: 'capacete', rot: 2.7 }); },
    },
  ],
};

export const poluicao: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-pollution', nome: 'Pollution', materia: 'ingles',
  fecho: 'Could require ainda não é required: confira se a solução foi proposta ou se já aconteceu.',
  atos: [
    {
      trilho: 'Plant', quando: 'Vocabulário no contexto', onde: 'Margem do rio', titulo: ['Esta plant', 'não tem folhas'], luz: 'tarde', chao: 'grama', fundo: 'fabricas', som: ['maquinas', 'mar'],
      texto: '“The plant releases untreated wastewater into the river.” Plant, aqui, é a instalação industrial. Releases liga o agente ao lançamento; untreated wastewater é água residual sem tratamento. Pollutant é o poluente; emissions, o que se emite; waste, resíduo; landfill, aterro.',
      gancho: 'Por que a fábrica parou?', camera: { ang: 4, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Plant', em: [-1.6, 2.95, -.7], nota: 'O verbo releases entrega: é fábrica, e não folha.' }, { t: 'Wastewater', em: [.8, 1.35, .5], nota: 'Untreated: sai do cano como veio da máquina.' }],
      cena: k => { k.fabrica([-1.7, 0, -1.2], { esc: 1.05, chamines: 2, fumaca: true }); k.com('vidro', () => { for (let i = 0; i < 14; i++) k.cilindro(i > 4 ? '#6a7050' : '#4a8a98', [1.7 + Math.sin(i * .6) * .2, .004 + i * .0006, -2.6 + i * .36], .95, .012, .95, 36); }); k.com('metal', () => { k.viga('#5a6268', [-.7, .42, -.3], [.75, .42, -.1], .13, 24); k.cilindro('#3a4046', [.75, .42, -.1], .15, .06, .15, 24, [0, 0, -Math.PI / 2]); }); k.com('vidro', () => k.viga('#6a6a40', [.8, .42, -.09], [1.1, .04, -.05], .1, 18, .16)); k.pessoa([-.5, 0, .6], { ...eu(1), rot: 1, mao: 'livro' }); k.moita([2.9, 0, .5], .7); },
    },
    {
      trilho: 'O filtro', quando: 'Because… therefore', onde: 'Sala de máquinas', titulo: ['Quebrou, escapou,', 'parou'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Because the filter was damaged, particles escaped; therefore, the plant paused production.” Because dá a razão; therefore, a decisão. Três elos: filtro danificado, partículas no ar, produção suspensa. O trecho não diz que toda parada industrial tem esse motivo.',
      gancho: 'E a prefeitura, agiu?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Because', em: [-2, 2.45, -.4], nota: 'O filtro rasgado: primeiro elo de toda a cadeia.' }, { t: 'Therefore', em: [2, 2.45, -.4], nota: 'Produção pausada: consequência, e não castigo.' }],
      cena: k => { k.com('metal', () => { for (const s of [-1, 1]) k.bloco('#5a6268', [-2 + s * .6, .1, -.4], [.09, 1.5, .5]); k.bloco('#5a6268', [-2, 1.55, -.4], [1.3, .1, .5]); k.bloco('#5a6268', [-2, .1, -.4], [1.3, .09, .5]); for (let i = 0; i < 9; i++) if (i < 4 || i > 5) k.viga('#c4ccd0', [-2.5 + i * .125, .2, -.35], [-2.5 + i * .125, 1.55, -.35], .015, 8); k.viga('#c4ccd0', [-2, 1.55, -.35], [-1.85, 1, -.1], .015, 8); }); for (let i = 0; i < 18; i++) k.vivo(() => k.com('liso', () => k.esfera(i % 2 ? '#4a4540' : '#7a6a5a', [0, 0, 0], .035 + (i % 3) * .015, [1, 1, 1], 2)), (g, t) => { const f = (t * .16 + i / 18) % 1; g.position.set(-1.85 + f * 2.1, .85 + Math.sin(f * 6 + i) * .28 + f * .35, -.15 + Math.cos(i * 2) * .25); }); k.engrenagem('#7a868c', [2, 1, -.6], .5, 0); k.engrenagem('#c8a050', [2.65, .62, -.55], .3, 0); k.com('metal', () => k.bloco('#4a5258', [2.2, 0, -.7], [1.6, .42, .5])); k.pessoa([1.2, 0, .4], { ...eu(0), chapeu: 'capacete', rot: 1.8, braco: 'alto' }); k.pessoa([.2, 0, .6], { ...eu(1), chapeu: 'capacete', rot: -1.4 }); },
    },
    {
      trilho: 'Poderia exigir', quando: 'Could require', onde: 'Câmara da cidade', titulo: ['A proposta', 'e o que se fez'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Compare: “The council could require cleaner equipment” e “The council required cleaner equipment”. A primeira levanta uma possibilidade; a segunda relata a exigência feita. Uma única palavra separa proposta de resultado, e a alternativa que promete solução pronta costuma apagá-la.',
      gancho: 'E os dados?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Could require', em: [-1.7, 2.6, -.5], nota: 'Mão levantada: alguém ainda está sugerindo.' }, { t: 'Required', em: [1.7, 2.6, -.5], nota: 'Papel assinado: a exigência já foi feita.' }],
      cena: k => { k.placa('could require', [-1.7, 1.5, -.8], { w: 1.9, h: .42, fundo: OURO, tinta: PAPEL, pes: true }); k.placa('required', [1.7, 1.5, -.8], { w: 1.5, h: .42, fundo: VERDE, tinta: PAPEL, pes: true }); for (let i = 0; i < 3; i++) k.pessoa([-2.4 + i * .7, 0, 0], { ...eu(i), rot: .2, braco: i === 1 ? 'alto' : undefined }); k.mesa([1.7, 0, .35], 1.7, .7, { h: .5, papeis: 2 }); k.pessoa([1.7, 0, -.15], { ...eu(6), rot: 0 }); k.com('madeira', () => { k.cilindro('#6a4630', [2.2, .56, .35], .06, .12, .05, 20); }); },
    },
    {
      trilho: 'Most, na amostra', quando: 'Quantificadores', onde: 'Triagem', titulo: ['A maioria', 'desta amostra'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Passagem didática: “Most discarded plastic in the sample was not recycled.” Most é a maior parte; in the sample restringe à amostra; was põe no passado. “Plastic is never recycled” apaga as três marcas de uma vez e transforma um relato local em lei para sempre.',
      gancho: 'O número diz o quê, por quem?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Most', em: [-1.3, 1.75, .2], nota: 'O monte maior: a parte que não foi reciclada.' }, { t: 'O resto', em: [2, 1.75, .2], nota: 'Também existe, e a frase com never o apagou.' }],
      cena: k => { const garrafa = (x: number, y: number, z: number, c: string, i: number) => k.com('liso', () => { const a = i * 1.7, dx = Math.cos(a) * .15, dz = Math.sin(a) * .15; k.viga(c, [x - dx, y, z - dz], [x + dx, y, z + dz], .075, 18); k.viga(c, [x + dx, y, z + dz], [x + dx * 1.7, y, z + dz * 1.7], .07, 16, .028); k.viga('#f4f4f0', [x + dx * 1.7, y, z + dz * 1.7], [x + dx * 1.95, y, z + dz * 1.95], .032, 14); }); for (let i = 0; i < 42; i++) { const r = Math.sqrt(i / 42), a = i * 2.4; garrafa(-1.3 + Math.cos(a) * r * 1.15, .08 + (1 - r) * .75, -.1 + Math.sin(a) * r * .7, ['#6ab0c8', '#8ac08a', '#d8dfe2', '#5a90c0'][i % 4], i); } k.com('metal', () => { for (const s of [-1, 1]) { k.bloco('#3a7a4a', [2 + s * .5, 0, 0], [.05, .5, .75]); k.bloco('#3a7a4a', [2, 0, s * .37], [1, .5, .05]); } }); for (let i = 0; i < 7; i++) garrafa(1.7 + (i % 4) * .2, .5 + (i % 2) * .06, -.15 + (i % 3) * .15, '#6ab0c8', i); k.pessoa([.7, 0, .4], { ...eu(1), rot: 1, braco: 'baixo' }); k.pessoa([2.9, 0, .5], { ...eu(0), rot: -1.3 }); k.pessoa([-2.9, 0, .5], { ...eu(6), rot: 1.2, mao: 'livro' }); },
    },
    {
      trilho: 'A unidade', quando: 'Unidade e denominador', onde: 'Cidade e balança', titulo: ['Por ano', 'ou por pessoa'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Diante de um número, procure unidade, denominador, lugar e período. Toneladas por ano não são toneladas por pessoa; concentração não é volume total. A cidade grande pode somar mais resíduo e gerar menos por habitante: são perguntas diferentes, com respostas diferentes.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Per year', em: [-1.8, 2.6, -.3], nota: 'O total do lugar: soma todo mundo, o ano todo.' }, { t: 'Per person', em: [1.9, 2.35, -.3], nota: 'O total dividido: quanto cabe a cada morador.' }],
      cena: k => { k.placa('per year', [-1.8, 1.55, -.9], { w: 1.4, h: .38, fundo: VERM, tinta: PAPEL, pes: true }); k.placa('per person', [1.9, 1.35, -.9], { w: 1.6, h: .38, fundo: AZUL, tinta: PAPEL, pes: true }); k.com('pano', () => { for (let i = 0; i < 22; i++) { const r = Math.sqrt(i / 22), a = i * 2.4; k.esfera(['#2a2c30', '#3a3e44'][i % 2], [-1.8 + Math.cos(a) * r * .95, .16 + (1 - r) * .65, -.1 + Math.sin(a) * r * .55], .2, [1, .95, 1], 3); } }); for (let i = 0; i < 3; i++) { k.pessoa([1.2 + i * .75, 0, 0], { ...eu(i), rot: .1 }); k.com('pano', () => k.esfera('#2a2c30', [1.4 + i * .75, .1, .35], .12, [1, .95, 1], 3)); } k.pessoa([0, 0, .6], { ...eu(6), rot: 2.8, mao: 'livro' }); },
    },
  ],
};

export const aquecimento: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-global-warming', nome: 'Global Warming', materia: 'ingles',
  fecho: 'Tendência observada é registro; projeção depende do que ainda vamos escolher.',
  atos: [
    {
      trilho: 'A cadeia', quando: 'Leading to', onde: 'Cidade e céu', titulo: ['Atividade, gás,', 'balanço, calor'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['maquinas', 'multidao'],
      texto: '“Human activities increase the concentration of greenhouse gases. These gases change Earth’s energy balance, leading to long-term warming.” These gases retoma greenhouse gases; leading to introduz a consequência. Fonte, mecanismo e efeito, na ordem em que o trecho os põe.',
      gancho: 'E o que vem pela frente?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Human activities', em: [-2, 2.15, .2], nota: 'O começo da cadeia: motores, usinas, queima.' }, { t: 'Warming', em: [2.1, 2.6, -.3], nota: 'O fim da cadeia, e de longo prazo: long-term.' }],
      cena: k => { for (let i = 0; i < 2; i++) k.em([-2.4 + i * 1.3, 0, .15 + i * .3], () => k.carro([VERM, AZUL][i], .9)); k.fumaca([-1.4, .6, -.5], '#7a746c', .9, 5); elo(k, [-1.2, 1.1, .1], [.2, 1.3, .1], '#e0a030', .5); k.com('liso', () => { for (let i = 0; i < 12; i++) k.esfera(['#d85a40', '#4a90c0'][i % 2], [.35 + (i % 4) * .22, 1.15 + Math.floor(i / 4) * .22, -.2], .08, [1, 1, 1], 2); }); elo(k, [1.2, 1.3, .1], [1.9, 1.3, .1], '#e0a030', .3); k.com('liso', () => { k.cilindro('#f4f0e8', [2.2, .35, -.3], .13, 1.6, .13, 28); k.esfera('#f4f0e8', [2.2, .3, -.3], .24, [1, 1, 1], 3); k.esfera(VERM, [2.2, .3, -.14], .15, [1, 1, .7], 3); k.bloco(VERM, [2.2, .4, -.165], [.09, 1.15, .02]); for (let i = 0; i < 6; i++) k.bloco('#2a2420', [2.29, .7 + i * .2, -.17], [.07, .015, .01]); }); k.pessoa([.6, 0, .6], { ...eu(1), rot: .8 }); },
    },
    {
      trilho: 'Visto e previsto', quando: 'Trends, projections', onde: 'Mirante', titulo: ['O que se mediu', 'e o que se estima'], luz: 'dia', chao: 'pedra', fundo: 'serra', som: ['vento'],
      texto: '“Observed trends inform projections, but future emissions depend on choices.” Observed trends é evidência já medida; projections, estimativa do futuro. O but acrescenta a condição: o que virá depende do que se decidir. A mesma linha tem um trecho cheio e um trecho que se abre.',
      gancho: 'O que se pode fazer?', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Observed', em: [-1.6, 1.95, -.4], nota: 'Linha cheia: já aconteceu e já foi registrado.' }, { t: 'Projections', em: [1.9, 3, -.5], nota: 'Vários caminhos: cada um supõe uma escolha.' }],
      cena: k => { tela(k, [0, .55, -.8], 5, 1.95, w => { const p = [.4, .46, .43, .53, .5, .6, .66]; for (let i = 1; i < p.length; i++) w.viga(AZUL, [-2.1 + (i - 1) * .34, p[i - 1], .04], [-2.1 + i * .34, p[i], .04], .035, 10); for (const [y, c] of [[1.65, VERM], [1.15, OURO], [.75, VERDE]] as const) for (let i = 0; i < 7; i++) { const f = i / 7, g = (i + .6) / 7; w.viga(c, [-.06 + f * 2.1, .66 + (y - .66) * f, .04], [-.06 + g * 2.1, .66 + (y - .66) * g, .04], .028, 8); } w.bloco('#4a4438', [0, .18, .02], [4.5, .015, .01]); }, { fundo: '#fbf7ea' }); k.pessoa([-1.2, 0, .4], { ...jaleco(1, 2.6), braco: 'alto' }); for (let i = 0; i < 3; i++) k.pessoa([.9 + i * .75, 0, .5], { ...eu(i), rot: -2.8, esc: 1.35 }); },
    },
    {
      trilho: 'Sombra e corte', quando: 'Adaptation, mitigation', onde: 'Rua quente', titulo: ['Proteger-se', 'e cortar a causa'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: '“Cities adapt to heat by increasing shade, whereas mitigation addresses warming by reducing greenhouse gas emissions.” Adaptação reduz a exposição aos efeitos; mitigação limita as causas. Whereas compara os dois sem os tornar inimigos. A sombra não corta gás; o corte não dispensa a sombra.',
      gancho: 'E a porcentagem?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Adaptation', em: [-1.8, 2.5, -.2], nota: 'Debaixo da árvore o calor pesa menos, já hoje.' }, { t: 'Mitigation', em: [1.9, 2.5, -.3], nota: 'Ônibus elétrico: menos emissão na origem.' }],
      cena: k => { k.arvore([-2.6, 0, -.8], 1.5); k.arvore([-1.2, 0, -.9], 1.35); k.com('madeira', () => { k.bloco('#8a5f3c', [-1.8, .32, 0], [1.5, .06, .4]); for (const s of [-.6, .6]) k.bloco('#5a3e28', [-1.8 + s, 0, 0], [.07, .32, .36]); }); k.pessoa([-2.1, .04, .08], { ...eu(6), sentada: true, rot: .2 }); k.pessoa([-1.4, .04, .08], { ...eu(1), sentada: true, rot: -.2 }); k.em([1.8, 0, -.5], () => onibus(k, '#3a9a6a', 1.05)); k.com('metal', () => { k.bloco('#e8ecee', [.35, 0, -.4], [.22, .8, .22]); k.viga('#22272c', [.46, .6, -.4], [.8, .45, -.4], .025, 8); }); k.luzinha('#60e090', [.35, .7, -.28], .04); k.pessoa([1.4, 0, .5], { ...eu(0), rot: .8, andando: true }); k.pessoa([2.6, 0, .5], { ...eu(2), esc: 1.1, rot: -.8 }); },
    },
    {
      trilho: 'De 20% a 30%', quando: 'Pontos percentuais', onde: 'Pontos de ônibus', titulo: ['Dez pontos,', 'cinquenta por cento'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: 'Plano hipotético: “the share of shaded bus stops rises from 20% to 30%.” São 10 pontos percentuais a mais; em relação aos 20 iniciais, 50% de aumento. A base são os pontos de ônibus do plano. Mede-se sombra, e não temperatura: nada ali diz que a cidade esfriou.',
      gancho: 'Um dia frio desmente tudo?', camera: { ang: 0, alt: 18, dist: 12.6, alvo: [0, .95, 0] },
      rotulos: [{ t: '20%', em: [-2.4, 2.1, -.5], nota: 'Dois em cada dez pontos já tinham cobertura.' }, { t: 'Mais um', em: [.1, 1.45, .6], nota: 'O terceiro em dez: dez pontos percentuais.' }],
      cena: k => { for (let i = 0; i < 10; i++) { const x = -2.5 + (i % 5) * 1.25, z = -.9 + Math.floor(i / 5) * 1.35, s = i < 2 || i === 7; k.com('metal', () => { k.cilindro('#5a6268', [x - .35, 0, z], .03, 1, .03, 14); k.bloco(AZUL, [x - .35, .82, z + .02], [.24, .24, .03]); }); k.com('madeira', () => { k.bloco('#a8784a', [x + .1, .2, z], [.65, .05, .24]); for (const q of [-.25, .25]) k.bloco('#6a4a30', [x + .1 + q, 0, z], [.05, .2, .2]); }); if (s) k.com('metal', () => { for (const q of [-.4, .4]) k.cilindro('#3a4046', [x + .1 + q, 0, z - .16], .025, .95, .025, 12); k.bloco(i === 7 ? '#e0a030' : '#3a8a5a', [x + .1, .95, z], [1, .06, .55]); }); } for (const [x, z, i] of [[-2.3, -.6, 6], [.2, .8, 1], [2.4, .8, 0]] as const) k.pessoa([x, 0, z], { ...eu(i), esc: 1.15, rot: .2 }); },
    },
    {
      trilho: 'O dia frio', quando: 'Weather e climate', onde: 'Rua gelada', titulo: ['Tempo de hoje,', 'clima de décadas'], luz: 'inverno', chao: 'neve', fundo: 'casario', som: ['vento'],
      texto: '“A cold day occurred” fala de weather, o curto prazo; não refuta climate, o padrão de longo prazo. “Average temperatures rose” trata de média: nem todo lugar aqueceu igual, todo dia. E descrever uma enchente costeira não prova que o autor apoie certa política, sem marcas como recommends.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Weather', em: [-1.9, 1.95, .5], nota: 'Hoje fez frio: é verdade, e é um dia apenas.' }, { t: 'Climate', em: [1.5, 2.7, -.5], nota: 'Décadas lado a lado: aqui se enxerga o padrão.' }],
      cena: k => { k.cair('neve', 80, 6); k.pessoa([-2, 0, .4], { ...eu(0), chapeu: 'capuz', rot: .6 }); k.pessoa([-1.3, 0, .5], { ...eu(1), chapeu: 'capuz', rot: -.4 }); const cs = ['#3a6a9a', '#5a8ab0', '#4a7aa4', '#8ab0c8', '#d8c8a0', '#6a9ab8', '#e8b070', '#e09050', '#d87040', '#c84a30']; k.com('madeira', () => k.bloco('#6a4a30', [1.4, .35, -.75], [3.2, 1.7, .08])); k.com('liso', () => cs.forEach((c, i) => k.bloco(c, [.05 + i * .3, .45, -.69], [.29, 1.5, .02]))); k.pessoa([.9, 0, .4], { ...eu(6), chapeu: 'capuz', rot: 2.7, braco: 'alto' }); },
    },
  ],
};
