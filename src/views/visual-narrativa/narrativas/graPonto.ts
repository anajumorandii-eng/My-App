import type { Narrativa } from '../tipos';
import { cama, tela } from '../pecasLet';
import type { Kit } from './cenario';
import { balao, elo, eu, frase, onibus, ponte, porta, praca } from '../pecasLing';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a';

/** Vírgula de madeira pintada: cabeça redonda e cauda curva, em pé. */
const virgula = (k: Kit, p: [number, number, number], e: number, c = VERM) => k.em(p, () => k.com('pintura', () => {
  k.esfera(c, [0, .62, 0], .2, [1, 1, .7], 3);
  k.viga(c, [.15, .58, 0], [.17, .38, 0], .085);
  k.viga(c, [.17, .38, 0], [.06, .16, 0], .06);
  k.viga(c, [.06, .16, 0], [-.12, .02, 0], .035);
}), 0, e);
const pontoFinal = (k: Kit, p: [number, number, number], r: number, c: string) => k.com('pintura', () => k.esfera(c, p, r, [1, 1, .7], 3));

export const pontuacaoI: Narrativa = {
  id: 'summary-gramatica-pontuacao-i-principios-para-o-uso-da-virgula', nome: 'Pontuação I: a Vírgula', materia: 'gramatica',
  fecho: 'A vírgula não marca fôlego: marca estrutura. Ache o sujeito e o verbo antes de pôr qualquer uma.',
  atos: [
    {
      trilho: 'O elo proibido', quando: 'Sujeito e verbo', onde: 'Laboratório', titulo: ['Sujeito longo', 'não pede vírgula'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“A pesquisadora responsável pelo laboratório apresentou os resultados.” Dá vontade de respirar antes de “apresentou”. Não ponha vírgula aí! Ela cortaria o sujeito do próprio verbo. O tamanho do sujeito não muda a regra. Nem a pausa da voz.',
      gancho: 'E se algo entrar no meio?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O sujeito', em: [-1.9, 2.6, -.2], nota: 'Tudo isto é uma peça só, por mais comprida que seja.' }, { t: 'O verbo', em: [1.9, 2.6, -.2], nota: 'Vem colado ao sujeito, sem sinal no meio.' }],
      cena: k => { frase(k, [['A pesquisadora do laboratório', AZUL], ['apresentou', VERM]], [0, 1.65, -.5], { h: .36 }); k.pessoa([-1.5, 0, .4], { ...eu(1), cor: '#f0f2f0', saia: '#dfe4e2', braco: 'alto', rot: .6, esc: 1.7 }); tela(k, [.9, .5, -.1], 1.5, .85, q => { q.bloco('#fffdf6', [0, 0, 0], [1.5, .85, .006]); for (let i = 0; i < 5; i++) q.bloco([AZUL, VERDE][i % 2], [-.5 + i * .25, .1, .02], [.16, .18 + i * .1, .03]); }); k.mesa([-2.7, 0, .2], .9, .6, { h: .5, papeis: 1 }); k.com('vidro', () => { k.cone('#6ac0b0', [-2.8, .52, .2], .13, .28, 24); k.cilindro('#e0a848', [-2.5, .52, .25], .06, .24, .06, 20); }); virgula(k, [2.6, 0, .5], 1.1); k.com('metal', () => { k.anel('#c02a24', [2.62, .42, .68], .52, .045, [0, 0, 0]); k.viga('#c02a24', [2.27, .8, .7], [2.98, .06, .7], .045); }); },
    },
    {
      trilho: 'A intercalada', quando: 'Entra e sai', onde: 'Rio e ponte', titulo: ['Uma vírgula abre,', 'outra fecha'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['mar', 'passaros'],
      texto: '“Os resultados, segundo o relatório, foram positivos.” O trecho do meio é uma visita: entra entre duas vírgulas, e a frase continua inteira sem ele. Se só houver uma, a estrada fica interrompida, com o verbo separado do sujeito.',
      gancho: 'E numa lista de itens?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O encaixe', em: [0, 2.75, -.1], nota: '“Segundo o relatório”: sai inteiro e nada quebra.' }, { t: 'O par', em: [-1.35, 1.5, .5], nota: 'Duas vírgulas trabalham juntas; uma sozinha corta.' }],
      cena: k => { ponte(k, 0, -.5, 5.6, '#d8c8a0'); frase(k, [['Os resultados', AZUL], ['segundo o relatório', OURO], ['foram positivos', AZUL]], [0, 1.75, -.9], { h: .34 }); virgula(k, [-1.35, .1, .65], 1); virgula(k, [1.35, .1, .65], 1); k.pessoa([0, 0, .8], { ...eu(0), mao: 'livro', rot: 0 }); k.pessoa([-2.7, 0, .7], { ...eu(1), andando: true, rot: 1.4 }); k.pessoa([2.7, 0, .7], { ...eu(3), rot: -1.2 }); },
    },
    {
      trilho: 'A enumeração', quando: 'Itens e chamado', onde: 'Papelaria', titulo: ['Papel, cola', 'e tesouras'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“Papel, cola e tesouras”: a vírgula separa itens que fazem o mesmo papel. “Pedro, confira a lista”: aqui ela isola o vocativo, quem é chamado. Sem ela, “Pedro confira” parece sujeito. Dois usos, uma ideia: mostrar o que está em cada lugar.',
      gancho: 'E quando a vírgula muda o sentido?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A lista', em: [-1.4, 1.75, .3], nota: 'Três itens da mesma função, lado a lado. Todos são objetos.' }, { t: 'O chamado', em: [2, 2.75, .3], nota: '“Pedro” é com quem se fala, fora da estrutura da oração.' }],
      cena: k => { k.mesa([-1.4, 0, .3], 3, .9, { h: .55, papeis: 0 }); for (let i = 0; i < 6; i++) k.bloco(i % 2 ? '#fffaf0' : '#f0ead8', [-2.4, .57 + i * .03, .3], [.6, .028, .45]); virgula(k, [-1.9, .57, .45], .45); k.com('pintura', () => { k.cilindro('#f4f0e4', [-1.35, .57, .3], .12, .32, .12, 26); k.cilindro(VERDE, [-1.35, .68, .3], .123, .12, .123, 26); k.cone(VERM, [-1.35, .89, .3], .08, .18, 20); }); k.com('metal', () => { for (const s of [-1, 1]) { k.viga('#c8d0d4', [-.45, .6, .3], [-.45 + s * .12, .6, 0], .022); k.viga('#c8d0d4', [-.45, .6, .3], [-.45 - s * .1, .6, .48], .018); k.anel(VERM, [-.45 - s * .13, .6, .55], .075, .022, [Math.PI / 2, 0, 0]); } }); k.pessoa([1.2, 0, .3], { ...eu(1), braco: 'alto', rot: 1.1, esc: 1.65 }); balao(k, 'Pedro, confira a lista', [1.8, 1.65, .3], { w: 2.3 }); k.pessoa([2.6, 0, .4], { ...eu(3), mao: 'livro', rot: -1.2, esc: 1.65 }); k.estante([-2.6, 0, -1.4], 1.4, 1.9, 0); },
    },
    {
      trilho: 'As encomendas', quando: 'Todas ou só algumas', onde: 'Correio', titulo: ['Que chegaram hoje,', 'com e sem'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“As encomendas que chegaram hoje serão entregues”: só essas. Outras podem esperar. “As encomendas, que chegaram hoje, serão entregues”: todas chegaram hoje, e isso é um comentário. O par de vírgulas não enfeita: muda de quais caixas se fala.',
      gancho: 'E quando o verbo some?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Sem vírgulas', em: [-1.8, 2.2, .1], nota: 'Restringe: o grupo é recortado dentro das encomendas.' }, { t: 'Com vírgulas', em: [1.8, 2.2, .1], nota: 'Explica: a informação vale para o conjunto inteiro.' }],
      cena: k => { for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const X = s * 1.8 - .75 + (i % 4) * .5, Y = Math.floor(i / 4) * .42, hoje = s > 0 || i % 4 < 2; k.com('madeira', () => k.bloco(hoje ? '#d8a868' : '#a49a8c', [X, Y, -.2], [.44, .4, .42])); k.bloco(hoje ? VERM : '#7a746a', [X, Y + .14, .02], [.2, .13, .01]); } k.com('metal', () => k.anel('#e07050', [-2.3, .42, .1], .56, .025, [0, 0, 0])); virgula(k, [.68, 0, .3], 1); virgula(k, [2.95, 0, .3], 1); k.placa('que chegaram hoje', [-1.8, 1.25, -.4], { w: 2, h: .34, fundo: AZUL, tinta: '#fffaf0' }); k.placa(', que chegaram hoje,', [1.8, 1.25, -.4], { w: 2.1, h: .34, fundo: VERM, tinta: '#fffaf0' }); k.pessoa([-1.2, 0, .8], { ...eu(0), chapeu: 'boina', rot: 3.6 }); k.pessoa([1.7, 0, .8], { ...eu(1), mao: 'livro', rot: 2.8 }); },
    },
    {
      trilho: 'O verbo omitido', quando: 'Elipse', onde: 'Feira de livros', titulo: ['Lia, os livros;', 'Pedro, os mapas'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: '“Lia trouxe os livros; Pedro, os mapas.” Cadê o verbo de Pedro? Está na vírgula: ela marca o lugar de “trouxe”. É a exceção aparente à regra do começo. Nas questões, não procure pausa: diga que termo o sinal isola, separa ou substitui.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Trouxe', em: [-1.7, 2.5, -.2], nota: 'Com Lia, o verbo está escrito. Só aparece uma vez.' }, { t: 'A vaga', em: [1.6, 2.5, -.2], nota: 'Com Pedro, a vírgula guarda o lugar do verbo.' }],
      cena: k => { frase(k, [['Lia', AZUL], ['trouxe', VERM], 'os livros'], [-1.7, 1.55, -.6], { h: .34 }); const x = frase(k, [['Pedro', AZUL], [',', VERM], 'os mapas'], [1.7, 1.55, -.6], { h: .34 }); k.luzinha('#ffd860', [x[1], 2.05, -.5], .05); k.pessoa([-2.4, 0, .5], { ...eu(1), rot: .8 }); k.mesa([-1.3, 0, .5], 1.2, .6, { h: .5, papeis: 0 }); for (let i = 0; i < 5; i++) k.livro([-1.6 + (i % 3) * .3, .52 + Math.floor(i / 3) * .08, .5], 1, [AZUL, VERM, VERDE, OURO, ROXO][i], .2 * i); k.pessoa([.9, 0, .5], { ...eu(0), rot: .8 }); k.mesa([2, 0, .5], 1.3, .7, { h: .5, papeis: 0 }); k.bloco('#e8d8b0', [2, .525, .5], [1.1, .012, .6]); for (let i = 0; i < 4; i++) k.bloco(['#7aa86a', '#c8a058', '#6a9ab8', '#a86a5a'][i], [1.7 + (i % 2) * .5, .54, .38 + Math.floor(i / 2) * .26], [.36, .006, .18], [0, i * .3, 0]); k.com('madeira', () => k.em([2.9, .06, .7], () => k.cilindro('#e8d8b0', [0, 0, 0], .06, .8, .06, 20), 0)); },
    },
  ],
};

export const pontuacaoII: Narrativa = {
  id: 'summary-gramatica-pontuacao-ii-virgula-entre-oracoes-e-outros-sinais-de-pontuacao', nome: 'Pontuação II: Outros Sinais', materia: 'gramatica',
  fecho: 'Escolha o sinal pela relação entre os trechos. Primeiro a estrutura, depois o efeito.',
  atos: [
    {
      trilho: 'O sino', quando: 'Orações em fila', onde: 'Pátio da escola', titulo: ['O sino tocou,', 'os alunos saíram'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['sino', 'multidao'],
      texto: '“O sino tocou, os alunos saíram, o pátio encheu.” Três orações coordenadas, sem conjunção: a vírgula marca a passagem de uma a outra. Com “e” ela costuma sumir: “O sino tocou e os alunos saíram”. Sujeitos diferentes podem pedi-la, por clareza.',
      gancho: 'E se a primeira for tempo?', camera: { ang: -5, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Tocou', em: [-2.5, 2.7, -.4], nota: 'Primeira oração: completa em si mesma. Não é parte de outra.' }, { t: 'Saíram', em: [-.2, 2.2, -.4], nota: 'Segunda oração: o fato que vem em seguida.' }, { t: 'Encheu', em: [2, 1.9, .4], nota: 'Terceira: outra oração coordenada, sem conjunção.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e8d8b0', [-2.5, 0, -1], [1, 2.2, .6])); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#5a3a26', [-2.5 + s * .3, 2.2, -.8], [-2.5 + s * .3, 2.75, -.8], .03); k.viga('#5a3a26', [-2.85, 2.75, -.8], [-2.15, 2.75, -.8], .035); }); k.vivo(() => k.com('metal', () => { k.cone('#d0a040', [0, -.5, 0], .2, .36, 26); k.cilindro('#d0a040', [0, -.52, 0], .22, .05, .2, 26); k.esfera('#7a5a24', [0, -.54, 0], .05, [1, 1, 1], 2); }), (g, t) => { g.position.set(-2.5, 2.74, -.8); g.rotation.z = Math.sin(t * 5) * .35; }); k.com('tijolo', () => k.bloco('#c88060', [0, 0, -1.2], [3.6, 1.8, .5])); porta(k, 0, -.92, { c: AZUL, aberta: true, w: 1, h: 1.4 }); for (const x of [-1.3, 1.3]) k.bloco('#bfe0ea', [x, .75, -.94], [.6, .6, .02]); virgula(k, [-1.55, 0, .3], .9); virgula(k, [.75, 0, .5], .9); for (let i = 0; i < 3; i++) k.pessoa([-.7 + i * .5, 0, -.1 + i * .25], { ...eu(i), andando: true, esc: 1.3, rot: .8 }); for (let i = 0; i < 6; i++) k.pessoa([1.4 + (i % 3) * .65, 0, .1 + Math.floor(i / 3) * .7], { ...eu(i + 2), esc: 1.3, braco: i % 3 === 1 ? 'alto' : undefined, rot: i * 1.3 }); },
    },
    {
      trilho: 'A anteposta', quando: 'Quando o sino tocou', onde: 'Trilhos trocados', titulo: ['Quando vem antes,', 'leva vírgula'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['trem'],
      texto: '“Quando o sino tocou, os alunos saíram”: a circunstância veio na frente, e a vírgula avisa onde a principal começa. No meio, são duas: “Os alunos, quando o sino tocou, saíram”. Depois da principal, a ligação costuma ser direta: “saíram quando o sino tocou”.',
      gancho: 'E uma lista dentro da outra?', camera: { ang: 4, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Antes', em: [-1.7, 2.45, -.3], nota: 'A oração de tempo abre o período e é separada.' }, { t: 'A principal', em: [1.7, 2.45, -.3], nota: 'O fato central: é a ela que o tempo se prende.' }],
      cena: k => { k.com('metal', () => { for (const z of [.35, .85]) k.viga('#8a8a8c', [-3.8, .08, z], [3.8, .08, z], .03); }); k.com('madeira', () => { for (let i = 0; i < 15; i++) k.bloco('#6a4a32', [-3.7 + i * .53, 0, .6], [.16, .06, .8]); }); const vagao = (x: number, c: string) => { k.com('pintura', () => { k.bloco(c, [x, .25, .6], [2.5, .4, .62]); }); for (const a of [-.8, .8]) for (const z of [.33, .87]) k.cilindro('#2a2a2c', [x + a, .16, z], .13, .06, .13, 26, [Math.PI / 2, 0, 0]); }; vagao(-1.65, OURO); vagao(1.65, AZUL); k.com('metal', () => k.viga('#5a5a5c', [-.4, .4, .6], [.4, .4, .6], .035)); frase(k, [['Quando o sino tocou', OURO]], [-1.7, 1.55, -.5], { h: .33 }); frase(k, [['os alunos saíram', AZUL]], [1.75, 1.55, -.5], { h: .33 }); virgula(k, [0, .45, .6], .85); k.pessoa([-2.2, .65, .6], { ...eu(1), rot: 1.2, esc: 1.35 }); k.pessoa([-1.2, .65, .6], { ...eu(6), rot: 1.2, esc: 1.35 }); for (let i = 0; i < 3; i++) k.pessoa([1 + i * .65, .65, .6], { ...eu(i), rot: 1.2, esc: 1.35, braco: i ? undefined : 'alto' }); },
    },
    {
      trilho: 'Ponto e vírgula', quando: 'Grupos dentro de grupos', onde: 'Mutirão de pintura', titulo: ['Duas equipes,', 'um divisor'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['multidao'],
      texto: '“A primeira equipe levará papel, cola e tinta; a segunda, pincéis e tecidos.” Já há vírgulas dentro de cada grupo. O ponto e vírgula, mais forte, separa um grupo do outro. E a vírgula depois de “a segunda” guarda o lugar de “levará”.',
      gancho: 'E para anunciar algo?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Ponto e vírgula', em: [0, 2.3, .2], nota: 'Muro baixo entre dois grupos que já têm vírgulas.' }, { t: 'Vírgulas', em: [-2.2, 1.6, .4], nota: 'Dentro do grupo, separam papel, cola e tinta.' }],
      cena: k => { pontoFinal(k, [0, 1.55, .2], .24, VERM); virgula(k, [0, .1, .2], 1.5); k.com('madeira', () => { for (let i = 0; i < 5; i++) if (i !== 2) k.bloco('#e8dcc0', [0, 0, -1.4 + i * .8], [.09, .6, .5]); }); k.mesa([-1.9, 0, .3], 2, .7, { h: .5, papeis: 0 }); for (let i = 0; i < 4; i++) k.bloco('#fffaf0', [-2.6, .52 + i * .03, .3], [.45, .028, .35]); k.cilindro('#f4f0e4', [-1.9, .52, .3], .1, .28, .1, 24); k.cone(VERM, [-1.9, .8, .3], .07, .14, 20); k.com('metal', () => { k.cilindro('#b8c0c4', [-1.25, .52, .3], .16, .26, .16, 26); }); k.cilindro(AZUL, [-1.25, .765, .3], .145, .02, .145, 26); k.mesa([1.9, 0, .3], 2, .7, { h: .5, papeis: 0 }); k.com('vidro', () => k.cilindro('#c8dce0', [1.3, .52, .3], .13, .26, .11, 24)); for (let i = 0; i < 4; i++) { const a = i * 1.5; k.viga('#c89858', [1.3, .55, .3], [1.3 + Math.cos(a) * .14, 1, .3 + Math.sin(a) * .1], .014); k.esfera([VERM, VERDE, OURO, AZUL][i], [1.3 + Math.cos(a) * .15, 1.05, .3 + Math.sin(a) * .11], .04, [1, 1.8, 1], 2); } k.com('pano', () => { for (let i = 0; i < 4; i++) k.bloco([VERM, OURO, ROXO, VERDE][i], [2.35, .52 + i * .07, .3], [.6, .065, .45]); }); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) k.pessoa([s * 1.9 - .5 + i, 0, -.25], { ...eu(s > 0 ? i + 2 : i), rot: 0 }); },
    },
    {
      trilho: 'Dois-pontos', quando: 'Anúncio e inserção', onde: 'Balcão da obra', titulo: ['Faltava um item:', 'a autorização'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Faltava um item: a autorização.” Os dois-pontos abrem a cortina para o que foi anunciado. Mas não os ponha entre verbo e complemento: “Trouxe: a autorização” está errado. Já o travessão abre um aparte: “O prazo — informou a equipe — termina amanhã”.',
      gancho: 'E o que fica suspenso?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O anúncio', em: [-1.9, 2.4, .1], nota: '“Faltava um item”: a frase cria a expectativa.' }, { t: 'O anunciado', em: [1.7, 2.4, .1], nota: '“A autorização”: o que vinha depois da cortina.' }],
      cena: k => { frase(k, [['Faltava um item', AZUL]], [-1.8, 1.6, -.4], { h: .38 }); pontoFinal(k, [0, 1.15, .1], .15, VERM); pontoFinal(k, [0, .6, .1], .15, VERM); k.com('pedra', () => k.cilindro('#a89a88', [0, 0, .1], .2, .42, .16, 26)); k.mesa([-1.8, 0, .5], 2, .7, { h: .5, papeis: 0 }); for (let i = 0; i < 4; i++) { k.bloco('#f4e8cc', [-2.5 + i * .47, .52, .5], [.36, .02, .48]); if (i < 3) { k.viga(VERDE, [-2.56 + i * .47, .555, .5], [-2.51 + i * .47, .555, .58], .016); k.viga(VERDE, [-2.51 + i * .47, .555, .58], [-2.38 + i * .47, .555, .38], .016); } } k.pessoa([-1.8, 0, 0], { ...eu(0), chapeu: 'capacete', rot: 0 }); k.com('madeira', () => { k.viga('#7a5236', [.75, 2, 0], [2.75, 2, 0], .04); for (const x of [.75, 2.75]) k.viga('#7a5236', [x, 0, 0], [x, 2, 0], .045); }); k.com('pano', () => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.cilindro('#9a2f3a', [1.75 + s * (.6 + i * .15), .02, .02], .09, 1.95, .08, 18); }); k.placa('AUTORIZAÇÃO', [1.75, .65, -.05], { w: 1, h: .75, fundo: '#fffaf0', tinta: VERM }); k.pessoa([1.15, 0, .7], { ...eu(1), braco: 'alto', rot: 2.2 }); },
    },
    {
      trilho: 'As reticências', quando: 'Suspensão e aparte', onde: 'Cais à noite', titulo: ['O que fica', 'no ar…'], luz: 'noite', chao: 'cidade', fundo: 'mar', som: ['mar'],
      texto: 'Reticências sugerem suspensão, hesitação, interrupção. Não valem por qualquer ponto. Parênteses guardam um dado extra, meio à parte do fio principal. Diante da questão, diga duas coisas: que trechos o sinal relaciona e que efeito produz ali.',
      gancho: '', camera: { ang: 5, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Suspensão', em: [.2, 2.35, .3], nota: 'Três pontos: a fala para antes de terminar.' }, { t: 'Aparte', em: [2.3, 2.1, .3], nota: 'Parênteses: informação guardada ao lado da principal.' }],
      cena: k => { k.pessoa([-1.9, 0, .4], { ...eu(1), rot: .9, esc: 1.7 }); k.pessoa([-2.8, 0, .5], { ...eu(0), rot: 1.2, esc: 1.7 }); for (let i = 0; i < 3; i++) k.vivo(() => k.luzinha('#ffe8a8', [0, 0, 0], .13 - i * .02), (g, t) => { g.position.set(-.7 + i * .85, 1.45 + i * .16 + Math.sin(t * 1.5 + i) * .05, .3); }); for (const s of [-1, 1]) k.com('pintura', () => k.anel(OURO, [2.3 - s * .35, .85, .3], 1, .06, [0, 0, s > 0 ? -.75 : Math.PI - .75], 1.5)); k.pessoa([2.3, 0, .3], { ...eu(6), mao: 'livro', rot: -.4, esc: 1.5 }); k.lampiao([-3.2, 0, -.3], 1.7); },
    },
  ],
};

export const lexico: Narrativa = {
  id: 'summary-gramatica-o-lexico-em-contexto-variadas-possibilidades-semanticas', nome: 'O Léxico em Contexto', materia: 'gramatica',
  fecho: 'Uma palavra não tem sentido parado. Olhe quem está ao lado dela e pergunte o que mudou.',
  atos: [
    {
      trilho: 'A cabeça', quando: 'Um nome, dois usos', onde: 'Praça', titulo: ['Cabeça do boneco,', 'cabeça do grupo'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: '“A cabeça do boneco” é parte do corpo. “A cabeça do grupo” é quem lidera. A segunda nasce da primeira, por semelhança: o que fica no alto e dirige. Isso é polissemia: sentidos diferentes, ligados entre si, na mesma palavra.',
      gancho: 'E uma janela sem vidro?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Do boneco', em: [-1.9, 2.5, .3], nota: 'Sentido de parte do corpo: dá para tocar.' }, { t: 'Do grupo', em: [1.2, 2.2, .5], nota: 'Sentido de liderança: aproxima “alto” e “direção”.' }],
      cena: k => { k.com('pano', () => { k.esfera('#e8d0a8', [-1.9, 1.75, .3], .36, [1, 1, .95], 3); k.bloco(VERM, [-1.9, .75, .3], [.75, .7, .42]); for (const s of [-1, 1]) { k.viga(VERM, [-1.9 + s * .36, 1.38, .3], [-1.9 + s * .85, 1.05, .35], .11); k.viga(AZUL, [-1.9 + s * .2, .78, .3], [-1.9 + s * .24, .05, .35], .14); k.esfera('#e8d0a8', [-1.9 + s * .9, 1.02, .36], .12, [1, 1, 1], 3); } }); for (const s of [-1, 1]) k.esfera('#1c1a18', [-1.9 + s * .13, 1.83, .62], .045, [1, 1, .5], 3); k.anel(VERM, [-1.9, 1.7, .63], .13, .018, [0, 0, Math.PI + .3], 2.5); k.com('palha', () => { for (let i = 0; i < 9; i++) k.viga('#c89838', [-1.9 + (i - 4) * .06, 2.05, .3], [-1.9 + (i - 4) * .1, 2.24 - Math.abs(i - 4) * .03, .32], .028); }); k.pessoa([.7, 0, .5], { ...eu(1), braco: 'alto', mao: 'bandeira', corMao: OURO, andando: true, rot: -1.3, esc: 1.75 }); for (let i = 0; i < 6; i++) k.pessoa([1.5 + Math.floor(i / 2) * .6, 0, .2 + (i % 2) * .6], { ...eu(i), andando: true, esc: 1.35, rot: -1.3 }); },
    },
    {
      trilho: 'A janela', quando: 'Janela de negociação', onde: 'Sala de acordo', titulo: ['Janela de', 'negociação'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: '“Abriu-se uma janela de negociação.” Ninguém vai abrir vidraça. A palavra agora é um intervalo em que dá para conversar, e que pode se fechar. O contexto ativa um traço, a abertura temporária, e apaga os outros: madeira, vidro, parede.',
      gancho: 'E as palavras que cabem em outras?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Abertura', em: [0, 2.85, -.4], nota: 'Traço que passa ao novo sentido: abre e fecha.' }, { t: 'O prazo', em: [2.5, 2.3, 0], nota: 'Aqui, a janela se mede em tempo. Não em centímetros.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#e8dcc0', [-1.15, 0, -.9], [1, 2.6, .12]); k.bloco('#e8dcc0', [1.15, 0, -.9], [1, 2.6, .12]); k.bloco('#e8dcc0', [0, 0, -.9], [1.3, .9, .12]); k.bloco('#e8dcc0', [0, 2.3, -.9], [1.3, .3, .12]); }); k.luzinha('#ffe8a8', [0, 1.6, -1.2], .28); k.com('madeira', () => { for (const s of [-1, 1]) k.vivo(() => { k.bloco('#7a5236', [-s * .32, 0, 0], [.64, .07, .05]); k.bloco('#7a5236', [-s * .32, 1.33, 0], [.64, .07, .05]); k.bloco('#7a5236', [-s * .61, 0, 0], [.06, 1.4, .05]); k.bloco('#7a5236', [-s * .03, 0, 0], [.06, 1.4, .05]); }, (g, t) => { g.position.set(s * .65, .9, -.8); g.rotation.y = s * (1.1 + Math.sin(t * .7) * .5); }); }); k.mesa([0, 0, .5], 2.2, .7, { h: .5, papeis: 2 }); for (const s of [-1, 1]) { k.pessoa([s * 1.5, 0, .5], { ...eu(s > 0 ? 0 : 1), rot: -s * 1.4 }); k.pessoa([s * 2.1, 0, .2], { ...eu(s > 0 ? 3 : 4), rot: -s * 1.3 }); } k.relogio([2.6, 1.7, -.6], .32, 4); },
    },
    {
      trilho: 'O hiperônimo', quando: 'O geral e o específico', onde: 'Bicicletário', titulo: ['A bicicleta', 'é um veículo'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Toda bicicleta é veículo, mas nem todo veículo é bicicleta. “Veículo” é o hiperônimo, o guarda-chuva; “bicicleta”, o hipônimo. Num texto, isso ajuda a retomar: “Comprei uma bicicleta. O veículo já chegou”. O nome geral retoma sem repetir.',
      gancho: 'E os contrários?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Hiperônimo', em: [0, 2.8, -.3], nota: '“Veículo”: o nome maior, que cobre os três.' }, { t: 'Hipônimo', em: [-2.1, 1.65, .5], nota: '“Bicicleta”: o nome específico, coberto pelo maior.' }],
      cena: k => { k.placa('VEÍCULO', [0, 1.8, -.5], { w: 5.8, h: .5, fundo: AZUL, tinta: '#fffaf0' }); k.com('metal', () => { for (const x of [-2.8, 2.8]) k.viga('#5a6670', [x, 0, -.5], [x, 2, -.5], .045); }); k.em([-2.1, 0, .5], () => { k.com('metal', () => { for (const s of [-1, 1]) { k.anel('#2a2a2c', [s * .45, .33, 0], .3, .028, [0, 0, 0]); for (let i = 0; i < 6; i++) k.viga('#b8c0c4', [s * .45, .33, 0], [s * .45 + Math.cos(i * 1.05) * .29, .33 + Math.sin(i * 1.05) * .29, 0], .005, 6); } for (const [a, b] of [[[-.45, .33], [-.15, .78]], [[-.45, .33], [0, .33]], [[0, .33], [-.17, .84]], [[-.15, .75], [.3, .78]], [[0, .33], [.32, .76]], [[.45, .33], [.28, .92]]]) k.viga(VERM, [a[0], a[1], 0], [b[0], b[1], 0], .024); k.viga('#2a2a2c', [.28, .92, -.18], [.28, .92, .18], .02); }); k.bloco('#2a2220', [-.18, .85, 0], [.24, .06, .13]); }); k.em([.1, 0, .4], () => k.carro('#c9a03a', .95)); k.em([2.2, 0, .3], () => onibus(k, VERDE, .8)); k.pessoa([-1.2, 0, .8], { ...eu(1), rot: -1 }); },
    },
    {
      trilho: 'As mangas', quando: 'Homônimos e opostos', onde: 'Feira', titulo: ['Manga de fruta,', 'manga de camisa'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: '“Manga” da fruta e “manga” da camisa: mesma forma, sentidos sem ligação evidente. É diferente da “cabeça”. Já “quente” e “frio” são opostos com degraus no meio, como “morno”. Relação de sentido se descreve; não basta dizer que as palavras se parecem.',
      gancho: 'E escolher uma palavra é inocente?', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Manga', em: [-1.8, 1.8, .4], nota: 'A fruta: nada nela lembra a roupa. Coincidência de forma.' }, { t: 'Manga', em: [.6, 2.45, 0], nota: 'Parte da camisa: outra palavra, na leitura do capítulo.' }, { t: 'Os degraus', em: [2.6, 2, .3], nota: 'Entre quente e frio há morno: oposição com graus.' }],
      cena: k => { k.mesa([-1.8, 0, .4], 1.8, .8, { h: .5, papeis: 0 }); for (let i = 0; i < 9; i++) { const X = -2.35 + (i % 5) * .27 + (i > 4 ? .13 : 0), Y = i > 4 ? .78 : .62; k.com('pintura', () => k.esfera(['#e8a838', '#d86a38', '#c8b040'][i % 3], [X, Y, .4 + (i % 2) * .08], .13, [.9, 1.15, .85], 3)); } k.com('madeira', () => { for (const x of [-.4, 1.6]) k.viga('#5a3a26', [x, 0, -.2], [x, 2, -.2], .04); k.viga('#5a3a26', [-.4, 2, -.2], [1.6, 2, -.2], .03); }); k.com('pano', () => { k.chapa('#4a7a9a', [[-.34, 0], [.34, 0], [.34, .8], [.12, .9], [-.12, .9], [-.34, .8]], [.6, 1, -.12], 0, .08); for (const s of [-1, 1]) k.viga(VERM, [.6 + s * .33, 1.78, -.08], [.6 + s * .82, 1.35, -.02], .115); }); for (let i = 0; i < 3; i++) { const x = 2.1 + i * .5; k.com('vidro', () => k.cilindro(['#8ac0e0', '#e8c070', '#e07050'][i], [x, .5, .3], .13, .35 + i * .1, .13, 24)); if (i === 2) k.fumaca([x, 1.05, .3], '#e8e4dc', .12); } k.mesa([2.6, 0, .3], 1.6, .6, { h: .48, papeis: 0 }); k.pessoa([-1.8, 0, -.1], { ...eu(0), chapeu: 'palha', rot: 0 }); k.pessoa([.5, 0, .7], { ...eu(1), rot: 2.6 }); },
    },
    {
      trilho: 'A escolha', quando: 'Declarou ou confessou', onde: 'Banca de jornais', titulo: ['Declarou', 'ou confessou?'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“O diretor declarou que conhecia o plano.” “O diretor confessou que conhecia o plano.” O fato é o mesmo; o segundo verbo sugere culpa. Escolher palavra é escolher ângulo. Na questão, prove com o trecho: que traço o contexto ativou e que efeito isso tem.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Declarou', em: [-1.7, 2.6, .2], nota: 'Verbo mais neutro: só informa que houve a fala.' }, { t: 'Confessou', em: [1.7, 2.6, .2], nota: 'Traz junto a ideia de falta que se admite.' }],
      cena: k => { for (const s of [-1, 1]) { tela(k, [s * 1.7, .6, -.2], 2, 1.5, q => { q.bloco(s < 0 ? '#fffaf0' : '#f4e4d8', [0, 0, 0], [2, 1.5, .006]); q.bloco('#6a665c', [0, .1, .01], [.8, .62, .01]); q.bloco('#d8b088', [0, .4, .02], [.22, .24, .02]); q.bloco(s < 0 ? AZUL : '#2a2428', [0, .1, .02], [.42, .28, .02]); for (const l of [-1, 1]) for (let i = 0; i < 5; i++) q.bloco('#b0a898', [l * .72, .14 + i * .11, .01], [.4, .035, .004]); }); k.placa(s < 0 ? 'Diretor declarou' : 'Diretor confessou', [s * 1.7, 1.45, -.12], { w: 1.85, h: .42, fundo: s < 0 ? '#fffaf0' : VERM, tinta: s < 0 ? '#2a2430' : '#fffaf0' }); k.com('madeira', () => { for (const l of [-1, 1]) k.viga('#5a3a26', [s * 1.7 + l * .8, 0, -.2], [s * 1.7 + l * .8, .6, -.2], .04); }); } k.pessoa([-.3, 0, .7], { ...eu(1), rot: -2.3 }); k.pessoa([.4, 0, .7], { ...eu(0), rot: 2.3, mao: 'livro' }); k.pessoa([2.9, 0, .7], { ...eu(3), rot: -2.4, braco: 'alto' }); },
    },
  ],
};

export const ambiguidade: Narrativa = {
  id: 'summary-gramatica-ambiguidade-duplicidade-no-lexico-e-na-sintaxe', nome: 'Ambiguidade', materia: 'gramatica',
  fecho: 'Escreva as duas leituras por extenso. Só depois diga de onde vem a dúvida e como resolvê-la.',
  atos: [
    {
      trilho: 'O binóculo', quando: 'Quem está com ele?', onde: 'Trilha na serra', titulo: ['Vi o guia', 'com o binóculo'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['passaros', 'vento'],
      texto: '“Vi o guia com o binóculo.” Eu usei o binóculo para ver? Ou o guia é que o carregava? As duas leituras cabem na mesma ordem de palavras. O problema não está em “binóculo”, e sim no encaixe: ele se prende a “vi” ou a “guia”. Ambiguidade sintática.',
      gancho: 'E se a dúvida for a própria palavra?', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Eu, com ele', em: [-2.6, 1.95, .5], nota: 'Leitura 1: o binóculo é o instrumento de ver.' }, { t: 'O guia, com ele', em: [2.3, 1.95, .4], nota: 'Leitura 2: o binóculo caracteriza o guia.' }],
      cena: k => { const bino = (x: number, y: number, z: number, g: number) => k.em([x, y, z], () => k.com('metal', () => { for (const s of [-1, 1]) k.viga('#1f2428', [0, 0, s * .07], [.24, 0, s * .07], .05); k.bloco('#1f2428', [.08, -.02, 0], [.08, .05, .12]); }), g); k.pessoa([-2.6, 0, .5], { ...eu(1), braco: 'alto', rot: 1.4, esc: 1.7 }); bino(-2.45, .98, .5, 0); k.pessoa([-.9, 0, .2], { ...eu(0), chapeu: 'palha', mao: 'lanca', rot: -.8, esc: 1.6 }); for (let i = 0; i < 6; i++) k.luzinha('#ffe07a', [-2 + i * .16, 1 - i * .008, .45 - i * .03], .018); k.com('madeira', () => { k.viga('#6a4a30', [.3, 0, .1], [.3, 1.3, .1], .05); }); k.placa('ou', [.3, .95, .16], { w: .6, h: .4, fundo: OURO, tinta: '#fffaf0' }); k.pessoa([1.2, 0, .5], { ...eu(1), rot: 1.4, esc: 1.7 }); k.pessoa([2.5, 0, .4], { ...eu(0), chapeu: 'palha', rot: -.6, esc: 1.6 }); bino(2.42, .62, .62, -1.2); k.pedras(6, [-.1, -1], 1.2, '#8a8478'); },
    },
    {
      trilho: 'A manga', quando: 'Ambiguidade no léxico', onde: 'Varanda', titulo: ['“A manga', 'ficou manchada”'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“A manga ficou manchada.” A fruta ou a camisa? Aqui a estrutura é uma só; quem tem dois sentidos é a palavra. Ambiguidade lexical. Basta um contexto e a dúvida some: “A manga da camisa ficou manchada”.',
      gancho: 'E com um drone no meio?', camera: { ang: -4, alt: 16, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A fruta', em: [-1.6, 1.8, .4], nota: 'Mancha escura na casca: uma leitura possível.' }, { t: 'A roupa', em: [1.6, 2.5, .1], nota: 'Mancha de molho no braço da camisa: a outra leitura.' }],
      cena: k => { k.mesa([-1.6, 0, .4], 1.7, .8, { h: .5, papeis: 0 }); k.com('pintura', () => { k.cilindro('#f4f0e8', [-1.6, .52, .4], .45, .04, .52, 40); k.esfera('#e8a030', [-1.6, .82, .4], .32, [1.15, .9, .85], 4); k.esfera('#4a3018', [-1.48, .92, .64], .09, [1.3, 1, .4], 3); k.esfera('#4a3018', [-1.72, .8, .66], .05, [1, 1, .4], 3); }); k.viga('#5a3a1a', [-1.6, 1.1, .4], [-1.55, 1.2, .4], .018); k.com('madeira', () => { k.viga('#5a3a26', [1.6, 0, 0], [1.6, 2.1, 0], .045); k.cilindro('#5a3a26', [1.6, 0, 0], .35, .06, .3, 30); k.viga('#5a3a26', [1.25, 1.95, 0], [1.95, 1.95, 0], .03); }); k.com('pano', () => { k.chapa('#f4f4ee', [[-.4, 0], [.4, 0], [.4, 1], [.14, 1.12], [-.14, 1.12], [-.4, 1]], [1.6, .85, .02], 0, .12); for (const s of [-1, 1]) k.viga('#f4f4ee', [1.6 + s * .36, 1.82, .08], [1.6 + s * .72, 1.02, .16], .12); }); k.com('pintura', () => { k.esfera('#b83a24', [2.17, 1.4, .25], .1, [1, 1.4, .4], 3); k.esfera('#b83a24', [2.26, 1.17, .26], .05, [1, 1, .4], 3); }); k.pessoa([0, 0, .5], { ...eu(1), rot: .5, braco: 'alto' }); },
    },
    {
      trilho: 'O drone', quando: 'Reescrever resolve', onde: 'Campo de pesquisa', titulo: ['Fotografei', 'com o drone'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['passaros'],
      texto: '“Fotografei a pesquisadora com o drone.” Duas cenas possíveis. Para desfazer: “Usei o drone para fotografar a pesquisadora” ou “Fotografei a pesquisadora que segurava o drone”. Repare: cada reescrita escolhe um sentido. Não existe uma que sirva às duas.',
      gancho: 'E o adjetivo no fim da frase?', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Usei o drone', em: [-1.6, 2.6, .2], nota: 'O drone é instrumento: ele tira a foto lá de cima.' }, { t: 'Segurava o drone', em: [2.2, 2, .4], nota: 'O drone está nas mãos de quem é fotografada.' }],
      cena: k => { const drone = () => { k.com('metal', () => { k.bloco('#2a3036', [0, 0, 0], [.26, .09, .2]); for (const a of [-1, 1]) for (const b of [-1, 1]) { k.viga('#2a3036', [0, .05, 0], [a * .28, .08, b * .2], .018); k.cilindro('#c8d0d4', [a * .28, .1, b * .2], .13, .008, .13, 26); } }); k.esfera('#6ac0e0', [0, -.02, .08], .04, [1, 1, 1], 2); }; k.vivo(drone, (g, t) => { g.position.set(-1.5 + Math.sin(t * .8) * .15, 1.85 + Math.sin(t * 1.9) * .06, .3); }); k.pessoa([-2.9, 0, .6], { ...eu(0), braco: 'alto', rot: 1.2 }); k.pessoa([-1.2, 0, .5], { ...eu(1), cor: '#f0f2f0', saia: '#dfe4e2', rot: -.4 }); k.pessoa([.9, 0, .6], { ...eu(0), rot: 1.3, braco: 'alto' }); k.com('metal', () => k.bloco('#24282c', [1.12, .88, .6], [.16, .13, .12])); k.pessoa([2.3, 0, .4], { ...eu(1), cor: '#f0f2f0', saia: '#dfe4e2', rot: -.7 }); k.em([2.1, .68, .65], drone); k.moita([-.1, 0, -.8], 1.1); k.arvore?.([3.1, 0, -1.4], 1.3); },
    },
    {
      trilho: 'A preocupada', quando: 'Predicativo ou adjunto', onde: 'Corredor', titulo: ['Quem estava', 'preocupada?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“A supervisora encontrou a técnica preocupada.” Preocupada quem? A técnica, no momento do encontro; ou a própria supervisora. E em “Rita avisou Luana que seu turno mudaria”, o “seu” pode ser de qualquer uma das duas. Reescreva nomeando: “o turno de Luana mudaria”.',
      gancho: 'Ambiguidade é sempre defeito?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Supervisora', em: [-1.5, 2.15, .4], nota: 'Pode ser ela: “preocupada, encontrou a técnica”.' }, { t: 'Técnica', em: [1.5, 2.15, .4], nota: 'Pode ser ela: “a técnica estava preocupada”.' }],
      cena: k => { frase(k, [['preocupada', ROXO]], [0, 1.95, -.6], { h: .42 }); k.pessoa([-1.5, 0, .4], { ...eu(1), rot: 1.2, esc: 1.75, mao: 'livro' }); k.pessoa([1.5, 0, .4], { ...eu(4), chapeu: 'capacete', rot: -1.2, esc: 1.75 }); elo(k, [-.5, 1.9, -.5], [-1.4, 1.3, .4], '#a884c8', .3); elo(k, [.5, 1.9, -.5], [1.4, 1.3, .4], '#a884c8', .3); porta(k, -2.8, -.9, { c: AZUL }); porta(k, 2.8, -.9, { c: VERDE }); },
    },
    {
      trilho: 'O contexto', quando: 'Humor e manual', onde: 'Palco e oficina', titulo: ['No humor, ganha;', 'no manual, falha'], luz: 'noite', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'No humor, o duplo sentido é o motor da graça. Num manual de segurança, ele põe alguém em risco. A mesma construção vale ou atrapalha conforme a finalidade. Resposta completa: as duas leituras, a causa (palavra ou estrutura) e o efeito naquele texto.',
      gancho: '', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Piada', em: [-1.8, 2.2, .1], nota: 'O duplo sentido é proposital: o público ri dele.' }, { t: 'Instrução', em: [1.9, 2.4, -.2], nota: 'Dupla leitura aqui é falha: precisa de reescrita.' }],
      cena: k => { k.com('madeira', () => k.bloco('#8a5a38', [-1.8, 0, -.2], [2.3, .28, 1])); k.pessoa([-1.8, .28, -.1], { ...eu(0), chapeu: 'cartola', cor: '#8a2f3a', braco: 'alto', rot: .1, esc: 1.55 }); k.com('metal', () => { k.viga('#c8ccd0', [-1.35, .28, .05], [-1.35, 1.1, .05], .015); k.esfera('#2a2a2c', [-1.35, 1.15, .05], .05, [1, 1.2, 1], 3); }); for (let i = 0; i < 4; i++) k.pessoa([-2.7 + i * .6, 0, .95], { ...eu(i), esc: 1.15, braco: i % 2 ? 'alto' : undefined, rot: Math.PI }); k.placa('Desligue\na máquina', [1.9, 1.2, -.8], { w: 1.5, h: .75, fundo: '#f0d040', tinta: '#1c1a18', pes: true }); k.com('metal', () => { k.bloco('#5a7a6a', [2.2, 0, .1], [1.2, .7, .6]); k.cilindro('#c02a24', [2.5, .7, .2], .08, .06, .08, 24); }); k.engrenagem('#c8a040', [1.95, .4, .46], .24, 0); k.pessoa([.9, 0, .5], { ...eu(3), chapeu: 'capacete', mao: 'livro', rot: 1.2 }); k.foco = { em: [-1.7, 2.7, 1.2], forca: 16, cor: '#ffe0a8' }; },
    },
  ],
};

export const regencia: Narrativa = {
  id: 'summary-gramatica-mecanismo-de-regencia', nome: 'Mecanismo de Regência', materia: 'gramatica',
  fecho: 'Refaça a frase interna: quem precisa, precisa de. A preposição aparece sozinha.',
  atos: [
    {
      trilho: 'Os encaixes', quando: 'Com ponte, sem ponte', onde: 'Duas margens', titulo: ['Precisa de,', 'elaborou o'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['mar', 'passaros'],
      texto: 'O projeto “precisa de apoio”: entre o verbo e o complemento há uma ponte, a preposição “de”. A equipe “elaborou um plano”: aqui os dois se encostam, sem ponte. Regência é isso: a palavra regente decide se quer preposição e qual.',
      gancho: 'E quando o mesmo verbo muda?', camera: { ang: -4, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'De', em: [-1.6, 1.45, .4], nota: 'A preposição pedida por “precisa”: sem ela, não passa.' }, { t: 'Direto', em: [2, 2.35, -.1], nota: '“Elaborou” encosta no plano: objeto direto.' }],
      cena: k => { ponte(k, -1.6, .2, 1.6, '#d8c8a0'); k.placa('de', [-1.6, .62, .75], { w: .5, h: .34, fundo: OURO, tinta: '#fffaf0' }); frase(k, [['precisa', VERM], ['de', OURO], ['apoio', AZUL]], [-1.6, 1.6, -.8], { h: .34 }); k.pessoa([-2.9, 0, .6], { ...eu(0), rot: 1.3 }); k.pessoa([-.3, 0, .7], { ...eu(1), rot: -1.3, braco: 'alto' }); frase(k, [['elaborou', VERM], ['um plano', AZUL]], [1.9, 1.6, -.8], { h: .34 }); k.mesa([1.9, 0, .4], 1.6, .8, { h: .5, papeis: 0 }); k.bloco('#e8f0f4', [1.9, .52, .4], [1.2, .014, .6]); for (let i = 0; i < 4; i++) k.bloco(AZUL, [1.9, .536, .2 + i * .13], [1 - i * .2, .004, .02]); for (const x of [1.4, 2.4]) k.pessoa([x, 0, -.05], { ...eu(x > 2 ? 3 : 4), rot: 0 }); },
    },
    {
      trilho: 'O “assistir”', quando: 'Ver ou ajudar', onde: 'Auditório e enfermaria', titulo: ['Assistir ao debate,', 'assistir o paciente'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Na norma tradicional, “assistir ao debate” é ver, e pede “a”. “Assistir o paciente” é prestar assistência, sem preposição. No dia a dia, muita gente diz “assistir o filme”: uso real, que a prova pode comparar com a norma. Diga de que registro você fala.',
      gancho: 'E “aspirar”?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Ao debate', em: [-1.8, 2.35, -.4], nota: 'Sentido de ver, presenciar: com preposição “a”.' }, { t: 'O paciente', em: [2, 2, .2], nota: 'Sentido de cuidar: objeto direto. Sem preposição.' }],
      cena: k => { k.palanque([-1.8, 0, -.8], 2); for (const s of [-1, 1]) k.pessoa([-1.8 + s * .5, .4, -.8], { ...eu(s > 0 ? 0 : 1), esc: 1.4, braco: s > 0 ? 'alto' : undefined, rot: -s * 1 }); for (let i = 0; i < 4; i++) { k.cadeira([-2.85 + i * .7, 0, .55], Math.PI, 1); k.pessoa([-2.85 + i * .7, 0, .72], { ...eu(i + 2), esc: 1.2, rot: Math.PI }); } k.com('metal', () => k.viga('#c8ccd0', [0, 0, .2], [0, 1.4, .2], .02)); cama(k, 2, .2, { c: '#7ab0b8', quem: { ...eu(3) } }); k.pessoa([1.3, 0, -.5], { ...eu(1), cor: '#f4f6f4', saia: '#e4e8e6', rot: .6 }); k.com('metal', () => { k.viga('#c8ccd0', [3.1, 0, -.3], [3.1, 1.6, -.3], .02); }); k.com('vidro', () => k.bloco('#c8e8f0', [3.1, 1.3, -.3], [.18, .28, .08])); },
    },
    {
      trilho: 'O “aspirar”', quando: 'Cheirar ou desejar', onde: 'Jardim e escadaria', titulo: ['Aspirar o aroma,', 'aspirar ao posto'], luz: 'tarde', chao: 'grama', fundo: 'casario', som: ['passaros'],
      texto: '“Aspirar o aroma”: puxar o ar, sem preposição. “Aspirar ao posto”: desejar, com “a”. O verbo é o mesmo; a preposição avisa que o sentido é outro. Por isso não adianta decorar “aspirar pede a”: primeiro o sentido, depois a regência.',
      gancho: 'E dentro de uma oração com “que”?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O aroma', em: [-1.6, 1.85, .4], nota: 'Inalar: o complemento é direto. O ar entra.' }, { t: 'Ao posto', em: [2.3, 2.65, -.3], nota: 'Desejar: a preposição “a” aponta para o alvo.' }],
      cena: k => { for (let i = 0; i < 16; i++) { const X = -1.9 + (i % 6) * .28, Z = .1 + Math.floor(i / 6) * .3; k.viga('#4a7a3a', [X, 0, Z], [X + .03, .42 + (i % 3) * .08, Z], .014); k.com('pintura', () => k.esfera(['#d84a5a', '#e8a0b0', '#e8c040'][i % 3], [X + .03, .47 + (i % 3) * .08, Z], .075, [1, .8, 1], 3)); } k.pessoa([-2.6, 0, .5], { ...eu(1), rot: 1.2, esc: 1.7 }); for (let i = 0; i < 5; i++) k.vivo(() => k.luzinha('#f8d0d8', [0, 0, 0], .025), (g, t) => { const f = (t * .3 + i / 5) % 1; g.position.set(-1.4 - f * .95, .65 + f * .38 + Math.sin(f * 6 + i) * .06, .45); }); k.com('marmore', () => { for (let i = 0; i < 5; i++) k.bloco('#e8e0cc', [1 + i * .42, 0, -.2], [.42, .22 * (i + 1), 1]); }); k.pessoa([.5, 0, .3], { ...eu(0), rot: 1.3, braco: 'alto' }); k.com('madeira', () => { k.em([2.7, 1.1, -.2], () => { k.bloco('#8a2f3a', [0, .22, 0], [.42, .08, .4]); k.bloco('#8a2f3a', [.18, .3, 0], [.07, .6, .4]); for (const a of [-.17, .17]) for (const b of [-.16, .16]) k.bloco('#d0a040', [a, 0, b], [.05, .22, .05]); }); }); },
    },
    {
      trilho: 'O relativo', quando: 'De que, à qual', onde: 'Arquivo', titulo: ['O relatório', 'de que precisamos'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“O relatório de que precisamos chegou.” Separe a frase interna: “precisamos do relatório”. O “de” sai do verbo e vai para antes de “que”. Assim também “a proposta à qual me referi”: quem se refere, refere-se a. A preposição não se perde na mudança.',
      gancho: 'E com “concordar”?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'De', em: [-.5, 2.95, -.2], nota: 'Vem de “precisamos”, mesmo aparecendo antes dele.' }, { t: 'O verbo', em: [1.9, 2.95, -.2], nota: '“Precisamos”: é ele quem cobra a preposição.' }],
      cena: k => { const x = frase(k, [['relatório', AZUL], ['de', OURO], 'que', ['precisamos', VERM]], [0, 1.6, -.4], { h: .4 }); elo(k, [x[3], 2.08, -.3], [x[1], 2.08, -.3], '#e0a840', .5); k.estante([-2.6, 0, -1.3], 1.5, 2, 0); k.estante([2.6, 0, -1.3], 1.5, 2, 0); k.mesa([0, 0, .5], 1.7, .7, { h: .5, papeis: 0 }); k.bloco('#d8b068', [0, .52, .5], [.55, .06, .42]); k.bloco('#fffaf0', [.02, .58, .5], [.48, .02, .38]); k.pessoa([-1.3, 0, .6], { ...eu(1), rot: 1.2, braco: 'alto' }); k.pessoa([1.3, 0, .6], { ...eu(0), rot: -1.2 }); },
    },
    {
      trilho: 'A proposta', quando: 'Com a qual', onde: 'Assembleia', titulo: ['Com a qual', 'concordamos'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: '“A proposta com a qual concordamos foi aprovada.” Quem concorda, concorda com. Dizer “a proposta que concordamos” é comum na fala, mas a escrita formal pede o “com”. Na prova: ache o regente, reconstrua a frase interna, devolva a preposição ao relativo.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Com', em: [-.9, 2.8, -.2], nota: 'Herdado de “concordar com”: sobe para o relativo.' }, { t: 'O teste', em: [2.4, 1.9, .5], nota: 'Refaça a frase: “concordamos com a proposta”.' }],
      cena: k => { const x = frase(k, [['proposta', AZUL], ['com', OURO], 'a qual', ['concordamos', VERM]], [0, 1.65, -.6], { h: .36 }); elo(k, [x[3], 2.08, -.5], [x[1], 2.08, -.5], '#e0a840', .4); k.mesa([0, 0, .2], 1.8, .7, { h: .5, papeis: 2 }); k.pessoa([0, 0, -.25], { ...eu(1), rot: 0 }); for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1; k.pessoa([s * (1.5 + Math.floor(i / 2) % 2 * .75), 0, i > 3 ? .85 : .2], { ...eu(i), braco: 'alto', esc: 1.4, rot: -s * 1.1 }); } },
    },
  ],
};

export const crase: Narrativa = {
  id: 'summary-gramatica-crase', nome: 'Crase', materia: 'gramatica',
  fecho: 'Crase é encontro de dois “a”. Prove que os dois existem e o acento se explica sozinho.',
  atos: [
    {
      trilho: 'O encontro', quando: 'a + a = à', onde: 'Balcão da secretaria', titulo: ['A preposição', 'encontra o artigo'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Entreguei a ficha à supervisora.” Entregar algo a alguém: um “a”. A supervisora: outro “a”. Os dois se fundem e o acento grave avisa: “à”. Não é acento de pronúncia nem de enfeite. É a marca de uma fusão.',
      gancho: 'Como provar que há dois?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Preposição', em: [-1.3, 2.75, .1], nota: 'Pedida por “entreguei”: entregar algo a alguém.' }, { t: 'Artigo', em: [1.3, 2.75, .1], nota: 'Vem com o nome “supervisora”: a supervisora.' }],
      cena: k => { for (const s of [-1, 1]) k.vivo(() => k.placa('a', [0, 0, 0], { w: .6, h: .6, fundo: s < 0 ? OURO : AZUL, tinta: '#fffaf0' }), (g, t) => { const f = .5 + .5 * Math.sin(t * .9); g.position.set(s * (.55 + f * .75), 1.75, .1); }); k.placa('à', [0, 1.45, -.5], { w: 1, h: 1.1, fundo: VERM, tinta: '#fffaf0' }); k.mesa([0, 0, .45], 1.7, .7, { h: .55, papeis: 0 }); k.bloco('#fff4d0', [0, .57, .45], [.5, .02, .36]); k.pessoa([-1.35, 0, .5], { ...eu(0), rot: 1.3, braco: 'baixo', esc: 1.7 }); k.pessoa([1.35, 0, .5], { ...eu(1), rot: -1.3, esc: 1.7 }); k.estante([-2.8, 0, -1.2], 1.2, 1.8, 0); },
    },
    {
      trilho: 'O teste', quando: 'Troque pelo masculino', onde: 'Duas salas', titulo: ['À supervisora,', 'ao supervisor'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Troque por um nome masculino: “Entreguei a ficha ao supervisor”. Apareceu “ao”? São mesmo dois elementos, então no feminino é “à”. Já “vi a supervisora” vira “vi o supervisor”, só “o”: sem crase. Troque só o nome, mantendo o verbo.',
      gancho: 'Toda preposição serve?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Ao', em: [1.7, 2.7, -.1], nota: 'No masculino, a preposição e o artigo ficam visíveis.' }, { t: 'À', em: [-1.7, 2.7, -.1], nota: 'No feminino, os dois “a” se fundem num só.' }],
      cena: k => { porta(k, -1.7, -.7, { c: VERM, placa: 'à', w: 1.2 }); porta(k, 1.7, -.7, { c: AZUL, placa: 'ao', w: 1.2 }); k.pessoa([-1.7, 0, .2], { ...eu(1), rot: .3, esc: 1.65 }); k.pessoa([1.7, 0, .2], { ...eu(3), rot: -.3, esc: 1.65 }); k.pessoa([0, 0, .7], { ...eu(0), mao: 'livro', rot: 3.6, esc: 1.65 }); elo(k, [-1, 1.9, -.4], [1, 1.9, -.4], '#e0a840', .4); },
    },
    {
      trilho: 'As viagens', quando: 'Vou à, volto da', onde: 'Rodoviária', titulo: ['À Bahia,', 'a Brasília'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Vou à Bahia”: volto da Bahia. O “da” denuncia o artigo, e há crase. “Vou a Brasília”: volto de Brasília. Só “de”, sem artigo, sem crase. O truque da volta funciona com lugares. Mas “à Brasília dos anos 60” ganha artigo, porque foi especificada.',
      gancho: 'E as horas?', camera: { ang: 5, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Volto da', em: [-1.7, 2.7, -.4], nota: '“Da” = de + a: o artigo existe, logo há crase.' }, { t: 'Volto de', em: [1.8, 2.7, -.4], nota: 'Só preposição: sem artigo, nada para fundir.' }],
      cena: k => { k.placa('à Bahia', [-1.7, 1.35, -.6], { w: 1.8, h: .6, fundo: VERM, tinta: '#fffaf0', pes: true }); k.placa('a Brasília', [1.8, 1.35, -.6], { w: 1.8, h: .6, fundo: AZUL, tinta: '#fffaf0', pes: true }); k.com('pedra', () => k.bloco('#4a4a4e', [0, 0, .1], [8, .02, .9])); k.em([-1.7, .02, .1], () => onibus(k, VERM, .9), 0); k.em([1.7, .02, .1], () => onibus(k, AZUL, .9), 0); k.pessoa([-2.6, 0, .9], { ...eu(1), mao: 'mala', rot: 1 }); k.pessoa([-1.2, 0, .95], { ...eu(0), mao: 'mala', andando: true, rot: 2.6 }); k.pessoa([.9, 0, .9], { ...eu(3), mao: 'mala', rot: 1.6 }); k.pessoa([2.6, 0, .95], { ...eu(4), braco: 'alto', rot: -1.6 }); },
    },
    {
      trilho: 'As horas', quando: 'Às nove, a pé', onde: 'Praça do relógio', titulo: ['Às nove,', 'a pé'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['sino'],
      texto: '“A reunião começa às nove”: hora determinada, com crase. “De duas a três horas”: só preposição, sem crase. “A pé”: pé é masculino. “A estudar”: verbo não aceita artigo. E “sobre a mesa” já tem a preposição “sobre”: o “a” ali é só artigo.',
      gancho: 'E com “aquele”?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Às nove', em: [-1.2, 3, -.4], nota: 'Preposição mais artigo de “as nove horas”.' }, { t: 'A pé', em: [1.7, 1.95, .5], nota: 'Nome masculino: não há artigo “a” para fundir.' }],
      cena: k => { praca(k, -1.3); k.com('tijolo', () => k.bloco('#c88a68', [-1.2, 0, -.8], [1, 2.55, .7])); k.relogio([-1.2, 2.1, -.4], .42, 9); k.telhado('#a85038', [-1.2, 2.55, -.8], 1.1, .5, .9); k.pessoa([1.5, 0, .6], { ...eu(0), andando: true, rot: -1.3, esc: 1.7 }); for (let i = 0; i < 4; i++) k.com('pintura', () => k.esfera('#8a7a60', [2 + i * .32, .012, .55 + (i % 2) * .14], .08, [1.5, .12, .7], 3)); k.pessoa([-2.5, 0, .5], { ...eu(1), sentada: true, mao: 'livro', rot: .6 }); k.pessoa([.2, 0, .3], { ...eu(3), rot: -1.4, braco: 'alto' }); },
    },
    {
      trilho: 'O “àquele”', quando: 'Pronome com crase', onde: 'Mural de editais', titulo: ['Referiu-se', 'àquele edital'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Referiu-se àquele edital.” Edital é masculino, e há crase! É que o segundo “a” está no próprio “aquele”. Teste: troque por “a este edital”; sobrou a preposição. Roteiro final: o termo anterior pede “a”? O seguinte traz outro “a”? Dois sim, crase.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Àquele', em: [.1, 2.85, -.3], nota: 'Preposição + “a” inicial de “aquele”: fundidos.' }, { t: 'O edital', em: [2, 1.95, -.3], nota: 'Ser masculino não impede: o “a” é do pronome.' }],
      cena: k => { frase(k, [['Referiu-se', AZUL], ['àquele', VERM], 'edital'], [0, 1.75, -.7], { h: .38 }); tela(k, [2, .55, -.5], 1.2, .95, q => { q.bloco('#fffaf0', [0, 0, 0], [1.2, .95, .006]); q.bloco(VERM, [0, .76, .01], [.9, .1, .006]); for (let i = 0; i < 5; i++) q.bloco('#a8a294', [0, .12 + i * .12, .01], [.95 - (i % 2) * .2, .035, .004]); }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#5a3a26', [2 + s * .5, 0, -.5], [2 + s * .5, .6, -.5], .035); }); k.pessoa([-.2, 0, .4], { ...eu(1), braco: 'alto', rot: 1.2, esc: 1.7 }); k.pessoa([-1.3, 0, .5], { ...eu(0), rot: 1.2, esc: 1.6 }); k.pessoa([-2.1, 0, .3], { ...eu(3), mao: 'livro', rot: 1.2, esc: 1.6 }); k.velas(2, [-2.9, 0, -.2], .06); },
    },
  ],
};

export const formacao: Narrativa = {
  id: 'summary-gramatica-processos-de-formacao-de-palavras', nome: 'Formação de Palavras', materia: 'gramatica',
  fecho: 'Desmonte a palavra e nomeie a última peça que entrou. É ela que diz o processo.',
  atos: [
    {
      trilho: 'Os afixos', quando: 'Prefixo e sufixo', onde: 'Marcenaria', titulo: ['In + feliz', '+ mente'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Parta de “feliz”. Na frente, “in”: infeliz. Atrás, “mente”: felizmente. Dos dois lados, em etapas: infelizmente. Cada etapa é uma palavra que existe. Isso é derivação prefixal e sufixal. Guarde esse “cada etapa existe”, porque há um caso em que não.',
      gancho: 'Qual peça não anda sozinha?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Prefixo', em: [-1.7, 1.95, .3], nota: '“In”: nega, e entra antes do radical. Dá “infeliz”.' }, { t: 'A base', em: [0, 1.95, .3], nota: '“Feliz”: já é palavra sem nenhuma das outras.' }, { t: 'Sufixo', em: [1.9, 1.95, .3], nota: '“Mente”: transforma o adjetivo em advérbio.' }],
      cena: k => { k.mesa([0, 0, .3], 5.4, .9, { h: .6, papeis: 0 }); const P = (x: number, w: number, c: string, t: string, amp: number) => k.vivo(() => { k.com('madeira', () => k.bloco(c, [0, 0, 0], [w, .6, .35])); k.placa(t, [0, .13, .19], { w: w - .1, h: .34, fundo: c, tinta: '#fffaf0' }); }, (g, tt) => { g.position.set(x + amp * (.5 + .5 * Math.sin(tt * .8)), .62, .3); }); P(-1.15, .7, OURO, 'in', -.6); P(0, 1.45, VERM, 'feliz', 0); P(1.5, 1.4, AZUL, 'mente', .5); k.pessoa([-1.6, 0, -.4], { ...eu(0), chapeu: 'boina', rot: .3, esc: 1.75 }); k.pessoa([1.7, 0, -.4], { ...eu(1), mao: 'martelo', rot: -.3, esc: 1.75 }); k.engrenagem('#c8a040', [0, 2.3, -1.4], .4, .3); },
    },
    {
      trilho: 'A parassíntese', quando: 'Tudo de uma vez', onde: 'Espelho do tempo', titulo: ['En + velho', '+ ecer'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Envelhecer” vem de “velho”. Tire só o prefixo: “velhecer” não existe. Tire só o sufixo: “envelho” também não. As duas peças entram juntas, de uma vez: parassíntese. Teste sempre assim: se sobrar palavra que existe, não é parassíntese.',
      gancho: 'E duas palavras inteiras?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Juntas', em: [0, 2.75, -.1], nota: '“En” e “ecer” só funcionam ao mesmo tempo.' }, { t: 'Velho', em: [1.7, 1.95, .5], nota: 'A base nominal de onde sai o verbo. É um adjetivo.' }],
      cena: k => { const x = frase(k, [['en', OURO], ['velh', VERM], ['ecer', OURO]], [0, 1.65, -.5], { h: .44 }); elo(k, [x[0], 2.16, -.4], [x[2], 2.16, -.4], '#e0a840', .35); [[-2.1, .95], [-.7, 1.35], [.6, 1.65], [1.8, 1.55]].forEach(([X, e], i) => k.pessoa([X, 0, .5], { ...eu(0), esc: e, cabelo: undefined, barba: i === 3, mao: i === 3 ? 'lanca' : undefined, andando: i < 3, rot: 1.2 })); k.relogio([2.8, 1.9, -1], .34, 10); },
    },
    {
      trilho: 'A composição', quando: 'Justapor e aglutinar', onde: 'Chuva na praça', titulo: ['Guarda-chuva,', 'planalto'], luz: 'inverno', chao: 'cidade', fundo: 'casario', som: ['chuva'],
      texto: '“Guarda-chuva” e “passatempo”: duas palavras lado a lado, sem perder som. Justaposição, com hífen ou sem. “Planalto” (plano + alto) e “aguardente” (água + ardente): na junção, um pedaço caiu. Aglutinação. O critério é o som, não o hífen.',
      gancho: 'E quando a palavra encolhe?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Justaposição', em: [-1.7, 2.45, .4], nota: '“Guarda” + “chuva”: as duas continuam inteiras.' }, { t: 'Aglutinação', em: [2, 2.2, -.2], nota: '“Plano” + “alto”: o “o” do meio desapareceu.' }],
      cena: k => { k.pessoa([-1.7, 0, .4], { ...eu(1), rot: .4, esc: 1.7 }); k.com('pano', () => { for (let i = 0; i < 8; i++) k.em([-1.5, 1.45, .5], () => k.chapa(i % 2 ? VERM : '#c85a4a', [[0, .42], [-.31, 0], [.31, 0]], [0, 0, .74], 0, .02), i * Math.PI / 4); k.cone(VERM, [-1.5, 1.45, .5], .8, .42, 8); }); k.com('madeira', () => k.viga('#5a3a26', [-1.5, .7, .5], [-1.5, 1.95, .5], .02)); k.cair('chuva', 260, 5); k.com('rocha', () => { k.cone('#8a7a62', [2, -.9, -.6], 2, 2.6, 9); k.cilindro('#8a7a62', [2, 0, -.6], 1.35, 1.1, .95, 12); }); k.com('relva', () => k.cilindro('#6a9a4a', [2, 1.1, -.6], .97, .12, .92, 14)); k.placa('plan(o) + alto', [2, .35, .75], { w: 1.8, h: .4, fundo: AZUL, tinta: '#fffaf0' }); k.pessoa([.3, 0, .7], { ...eu(0), chapeu: 'capuz', andando: true, rot: -1.2 }); },
    },
    {
      trilho: 'Encurtar e trocar', quando: 'Foto, pesca, o jantar', onde: 'Beira do lago', titulo: ['Foto, pesca,', 'o jantar'], luz: 'tarde', chao: 'grama', fundo: 'serra', som: ['passaros'],
      texto: '“Fotografia” encurta e vira “foto”: redução. Do verbo “pescar” sai “pesca”, menor que ele: derivação regressiva. E em “O jantar foi servido”, o verbo vira nome só com o artigo, sem mudar uma letra: derivação imprópria, ou conversão.',
      gancho: 'E o que veio de fora?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Foto', em: [-2.4, 1.95, .5], nota: 'Redução: um pedaço da palavra passa a valer por ela.' }, { t: 'Pesca', em: [0, 1.95, .1], nota: 'Regressiva: de “pescar”, perde o final e vira nome.' }, { t: 'O jantar', em: [2.2, 1.75, .5], nota: 'Conversão: o artigo basta para mudar a classe.' }],
      cena: k => { k.com('vidro', () => k.cilindro('#5a9ab0', [.4, .005, -.6], 1.5, .015, 1.5, 44)); k.pessoa([-2.4, 0, .5], { ...eu(1), rot: .5, braco: 'alto' }); k.com('metal', () => { k.bloco('#24282c', [-2.2, .92, .72], [.24, .16, .12]); k.cilindro('#5a6066', [-2.2, 1, .78], .06, .1, .06, 24, [Math.PI / 2, 0, 0]); }); k.pessoa([-.5, 0, .4], { ...eu(0), chapeu: 'palha', braco: 'alto', rot: 1.9 }); k.com('madeira', () => k.viga('#8a5f3c', [-.35, .75, .35], [.6, 1.35, -.2], .016)); k.viga('#e8e4d8', [.6, 1.35, -.2], [.65, .02, -.25], .005, 6); k.vivo(() => k.peixe([0, 0, 0], 1, '#c8d0d4', 1.2), (g, t) => { g.position.set(.7, .05 + Math.max(0, Math.sin(t * 1.2)) * .3, -.4); }); k.mesa([2.2, 0, .5], 1.5, .8, { h: .5, papeis: 0 }); k.com('pano', () => k.bloco('#f4ece0', [2.2, .52, .5], [1.4, .012, .7])); for (const x of [1.85, 2.55]) { k.com('pintura', () => { k.cilindro('#fffaf0', [x, .53, .5], .12, .025, .17, 30); k.esfera('#c8783a', [x, .58, .5], .08, [1, .6, 1], 3); }); } k.velas(2, [2.2, .53, .4], .05); for (const x of [1.75, 2.65]) k.pessoa([x, 0, 0], { ...eu(x > 2 ? 3 : 4), rot: 0 }); },
    },
    {
      trilho: 'De fora', quando: 'Som, sigla, empréstimo', onde: 'Rua movimentada', titulo: ['Tic-tac, futebol,', 'automóvel'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Tic-tac” imita o som: onomatopeia. “Futebol” chegou de outra língua e se adaptou: empréstimo. “Automóvel” junta raízes de línguas diferentes: hibridismo. E há as siglas, feitas de iniciais. Na prova, mostre as peças e a ordem da montagem, não só o nome.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Tic-tac', em: [-2.4, 2.8, -.1], nota: 'A palavra imita o som do relógio. Onomatopeia.' }, { t: 'Futebol', em: [-.3, 1.9, .5], nota: 'Empréstimo adaptado à grafia do português.' }, { t: 'Automóvel', em: [2.2, 1.7, .3], nota: 'Auto + móvel: peças de origens diferentes.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#7a4a30', [-2.4, 0, -.2], [.8, 2.2, .45]); k.bloco('#5a3422', [-2.4, 2.2, -.2], [.95, .1, .55]); k.bloco('#2a1a12', [-2.4, .3, .03], [.5, 1.05, .02]); }); k.relogio([-2.4, 1.78, .06], .3, 9); k.vivo(() => k.com('metal', () => { k.viga('#d8b048', [0, 0, 0], [0, -.7, 0], .014); k.cilindro('#d8b048', [0, -.78, -.01], .11, .03, .11, 30, [Math.PI / 2, 0, 0]); }), (g, t) => { g.position.set(-2.4, 1.3, .07); g.rotation.z = Math.sin(t * 3.2) * .22; }); k.pessoa([-1, 0, .5], { ...eu(0), andando: true, rot: 1.4 }); k.pessoa([.7, 0, .6], { ...eu(3), rot: -1.3, braco: 'alto' }); k.vivo(() => { k.com('pintura', () => k.esfera('#f8f6f0', [0, 0, 0], .15, [1, 1, 1], 4)); for (let i = 0; i < 6; i++) k.esfera('#1c1c1e', [Math.cos(i * 1.05) * .12, (i % 2 ? .07 : -.07), Math.sin(i * 1.05) * .12], .045, [1, 1, 1], 2); }, (g, t) => { const f = .5 + .5 * Math.sin(t * 1.3); g.position.set(-.7 + f * 1.1, .15 + Math.sin(f * Math.PI) * .25, .7); g.rotation.z = -f * 7; }); k.em([2.2, 0, .3], () => k.carro('#3f7a9a', 1.05), .1); },
    },
  ],
};
