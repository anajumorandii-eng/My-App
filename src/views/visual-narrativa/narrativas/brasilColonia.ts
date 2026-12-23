import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

const ESCRAVIZADO = { cor: '#e4d8bf', calca: '#cbbd9f', pele: '#4d3125' } as const;
const INDIGENA = { cor: '#a8643f', calca: '#a8643f', pele: '#a8643f' } as const;

export const historiaEBrasil: Narrativa = {
  id: 'summary-historia-a-historia-e-o-brasil', materia: 'historia', nome: 'Quem conta a história do Brasil',
  fecho: 'O passado chega por vestígios, e cada fonte mostra um lado. Cruzar documento, arqueologia e história oral é o que permite ver povos com agência, e não figurantes de um "descobrimento".',
  atos: [
    {
      trilho: 'Muitos povos', quando: 'Antes de 1500', onde: 'Litoral e interior', titulo: ['Um continente', 'já habitado'], luz: 'dia', chao: 'mata', som: ['mata', 'tambor'],
      texto: 'Antes de qualquer caravela, centenas de povos vivem aqui, com línguas e costumes diferentes. Há grupos que se deslocam caçando e coletando, e há sociedades que plantam e moram em aldeias grandes. Quantas pessoas eram? As estimativas vão de alguns milhões a mais de dez milhões, e o número segue em debate.',
      gancho: 'A floresta guarda marcas de quem a cultivou', camera: { ang: 20, alt: 24, dist: 16 },
      rotulos: [{ t: 'Casa coletiva', em: [-3, 1.7, -1.6], nota: 'Muitas famílias sob o mesmo teto. A aldeia tem organização, trabalho dividido e regras próprias.' }, { t: 'Roça', em: [3.8, 1, 1.4], nota: 'Agricultura feita por povos sedentários. Nem todos viviam só de caça e coleta.' }, { t: 'Rio', em: [-1.6, .7, 4], nota: 'Caminho, pesca e encontro: pelos rios circulavam pessoas, objetos e notícias entre povos diferentes.' }],
      cena: k => {
        k.agua([0, .02, 4.2], 13, 1.5); k.oca([-3, 0, -1.8], 1.5); k.oca([.4, 0, -3], 1.6); k.oca([3.5, 0, -2], 1.35);
        k.fogo([0, 0, .1], .26); k.pedras(9, [0, .1], .42); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; k.vivo(() => k.pessoa([0, 0, 0], { ...INDIGENA, chapeu: i % 3 ? 'cocar' : undefined, braco: i % 2 ? 'alto' : 'baixo' }), (g, t) => { const b = a + t * .16; g.position.set(Math.sin(b) * 1.55, Math.abs(Math.sin(t * 4 + i)) * .05, .1 + Math.cos(b) * 1.55); g.rotation.y = b + Math.PI / 2; }); }
        k.lavoura('cana', [3.9, 1.5], 6, 5, .32); for (const [x, z] of [[2.7, 1], [4, 2.7], [5.2, .6]] as const) k.pessoa([x, 0, z], { ...INDIGENA, mao: 'enxada', rot: 1 });
        for (let i = 0; i < 6; i++) k.jarro([-4.3 + (i % 3) * .3, 0, .4 + Math.floor(i / 3) * .3], 1.1, '#a5613c'); k.pessoa([-3.7, 0, 1.3], { ...INDIGENA, sentada: true, rot: 2.4 });
        k.percurso(() => k.canoa(1.05, TINTA.madeira, 2, INDIGENA), [[-7, .05, 4.4], [0, .05, 4], [7, .05, 4.4]], { laco: 22, balanco: .02 }); k.percurso(() => k.canoa(.9, '#8a5a38', 1, INDIGENA), [[7, .05, 3.8], [-7, .05, 3.9]], { laco: 30, fase: .4, balanco: .02 });
        k.bosque(7, [-5.4, -3.6], 1.4); k.bosque(7, [5.8, -3.6], 1.4); k.palmeira([-5.2, 0, 2.4], 1.5); k.foco = { em: [0, .8, .1], forca: 7, cor: '#ff9a48' };
      },
    },
    {
      trilho: 'Terra preta', quando: 'Séculos de manejo', onde: 'Amazônia', titulo: ['A floresta', 'também é obra'], luz: 'tarde', chao: 'mata', limpo: [0, 1, 4.4, 3.2], som: ['mata', 'vento'],
      texto: 'Debaixo da mata, a arqueologia encontra terra preta de índio: um solo enriquecido por gerações de cultivo. Encontra também sistemas de terraplenagem. A ideia de uma Amazônia intocada e quase vazia não resiste a essas camadas. Parte da floresta que parece só natureza foi manejada por gente.',
      gancho: 'E o que ficou escrito sobre esses povos?', camera: { ang: 14, alt: 26, dist: 15.5, alvo: [0, .5, 0] },
      rotulos: [{ t: 'Terra preta', em: [0, .8, 2.3], nota: 'Solo escuro e fértil, formado por restos orgânicos e carvão. É obra humana, não acaso da natureza.' }, { t: 'Arqueólogos', em: [2.6, 1.2, 1.2], nota: 'O vestígio material não traz o olhar do colonizador, mas exige técnica para ser lido e nunca está completo.' }, { t: 'Terraplenagem', em: [-3.6, 1.3, -2], nota: 'Valas e aterros planejados indicam trabalho coletivo e ocupação duradoura do lugar.' }],
      cena: k => {
        // Corte do terreno: as camadas são o documento.
        ['#7a5a3c', '#2b211b', '#3a2a20', '#a8794c'].forEach((c, i) => k.bloco(c, [0, 1.02 - i * .32, .9 + i * .01], [5.2, .32, .5])); k.bloco('#6b4a31', [0, -.02, 2.4], [5.4, .05, 2.6]);
        for (const [x, y] of [[-1.7, .5], [-.4, .62], [1.1, .4], [2, .7]] as const) { k.jarro([x, y, 1.2], .8, '#b5603a'); k.esfera('#e9dcc0', [x + .4, y + .1, 1.2], .07, [2, .6, .6], 0); }
        for (const x of [-2.6, 2.6]) for (const z of [1.3, 3.6]) k.cilindro(TINTA.madeiraClara, [x, 0, z], .025, .4); for (const z of [1.3, 3.6]) k.viga('#f1e6cd', [-2.6, .36, z], [2.6, .36, z], .008, 3);
        for (const [x, z, r] of [[-1.2, 2.2, 0], [.6, 2.6, 2.8], [2, 2, -1.2]] as const) k.pessoa([x, 0, z], { cor: '#5d7a72', chapeu: 'palha', sentada: true, rot: r + Math.PI }); k.pessoa([3.2, 0, 2.4], { cor: '#c98a4a', chapeu: 'palha', mao: 'livro', rot: -1.2 }); k.mesa([4, 0, .9], 1.2, .6, { papeis: 2 }); k.jarro([4.3, .36, .9], .7);
        for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; k.esfera('#6f8a4c', [-3.7 + Math.cos(a) * 1.9, 0, -2.3 + Math.sin(a) * 1.4], .5, [1, .55, 1]); } k.oca([-3.7, 0, -2.3], .8);
        k.bosque(10, [3.6, -3.2], 2); k.bosque(5, [0, -4.8], 1.2, 'palmeira'); k.barracaDeCampanha([5.4, 0, -.6], .9, '#c9b27a', .5);
      },
    },
    {
      trilho: 'A carta', quando: 'A partir de 1500', onde: 'Mesa de um cronista', titulo: ['O papel', 'tem um dono'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['fogo', 'vento'],
      texto: 'As cartas e os relatos de viajantes são as fontes escritas mais antigas. Quem segura a pena, porém, é o europeu: ele descreve os povos com as suas categorias e os seus julgamentos. O historiador não joga a carta fora. Ele separa o que ela informa daquilo que ela supõe.',
      gancho: 'E quem ficou de fora do papel?', camera: { ang: 24, alt: 22, dist: 13, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O cronista', em: [0, 1.8, -.9], nota: 'Escreve para leitores da Europa. O que estranha, o que omite e o que elogia já são interpretação.' }, { t: 'O relato', em: [.3, .9, .5], nota: 'Informa datas, lugares e costumes, mas mistura fato com preconceito. Pede leitura crítica.' }, { t: 'O que ele imagina', em: [3.4, 2.7, -1.2], nota: 'A cena existe na cabeça de quem escreve. Os retratados não puderam corrigir o texto.' }],
      cena: k => {
        k.mesa([0, 0, 0], 3.2, 1.5, { papeis: 0, h: .62 }); k.bloco(TINTA.papel, [.2, .62, .2], [1.3, .015, .9], [0, .1, 0]); for (let i = 0; i < 7; i++) k.surgir(() => k.bloco('#4a3a2c', [.12, .636, -.1 + i * .1], [.95 - (i % 3) * .16, .006, .025]), .1 + i * .08, .18 + i * .08);
        k.pessoa([0, .18, -.95], { cor: '#3f3a52', chapeu: 'boina', barba: true, sentada: true, esc: 1.7 }); k.vivo(() => { k.viga('#f4ecd8', [0, 0, 0], [.16, .6, -.1], .03, 5, .005); }, (g, t) => g.position.set(.1 + Math.sin(t * 2.4) * .34, .66, .05 + Math.sin(t * .4) * .2));
        k.velas(3, [-1.2, .62, 0], .14); k.livro([1.35, .62, -.2], .42, '#7a2b33', -.3); k.globo([-2.9, 0, .8], .5, .3); k.caixas(3, [2.8, 1.6], .4); k.estante([-3.6, 0, -2.4], 1.8, 2.6, .4); k.trono([-1.9, 0, -2.6], .3, .7, '#5b4a3c');
        // O quadro que ele pinta: cena pequena, moldura grande.
        k.em([3.4, .9, -1.4], () => { k.bloco(TINTA.ouro, [0, 0, 0], [2.5, 2, .1]); k.bloco('#9fc0c4', [0, .12, .03], [2.26, 1.76, .1]); k.bloco('#7d9a5c', [0, .12, .06], [2.26, .55, .1]); k.oca([-.6, .5, .35], .42); for (let i = 0; i < 3; i++) k.pessoa([.1 + i * .3, .5, .3], { ...INDIGENA, chapeu: 'cocar', esc: .85 }); for (const s of [-1, 1]) k.cilindro(TINTA.madeira, [s * .9, -.9, 0], .04, .9); }, -.35);
      },
    },
    {
      trilho: 'A voz', quando: 'De geração em geração', onde: 'Comunidade indígena', titulo: ['A memória', 'que se fala'], luz: 'noite', chao: 'mata', som: ['fogo', 'grilos'],
      texto: 'A história oral atravessa gerações dentro das comunidades indígenas até hoje. Ela traz uma perspectiva de dentro, que o documento do colonizador não consegue registrar. Às vezes completa o arquivo; às vezes o contesta. Fonte não é só o que está escrito.',
      gancho: 'Com fontes novas, a narrativa muda', camera: { ang: -16, alt: 20, dist: 13.5, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Quem lembra', em: [-1.1, 1.3, -1], nota: 'A pessoa mais velha guarda e transmite. A memória tem método: repetição, lugar e ocasião certa.' }, { t: 'Quem aprende', em: [1.5, 1, 1.2], nota: 'As crianças de hoje são as fontes de amanhã. Por isso a história oral é viva, e não um arquivo fechado.' }, { t: 'Gravador', em: [1.9, .9, -1], nota: 'O pesquisador registra com a comunidade, que passa a ser autora do relato, e não só assunto dele.' }],
      cena: k => {
        k.fogo([0, 0, 0], .34); k.pedras(10, [0, 0], .5); for (let i = 0; i < 3; i++) k.viga(TINTA.madeira, [Math.cos(i * 2) * .5, .06, Math.sin(i * 2) * .5], [-Math.cos(i * 2) * .3, .16, -Math.sin(i * 2) * .3], .06);
        k.pessoa([-1.1, .1, -1.2], { ...INDIGENA, chapeu: 'cocar', sentada: true, braco: 'alto', rot: .7, esc: 1.25 }); k.cilindro(TINTA.madeira, [-1.1, 0, -1.2], .25, .22);
        for (let i = 0; i < 9; i++) { const a = -.6 + i * .42; k.pessoa([Math.sin(a) * 1.9, 0, Math.cos(a) * 1.7], { ...INDIGENA, sentada: true, rot: a + Math.PI, esc: i % 2 ? .72 : .9 }); }
        k.pessoa([1.8, .1, -1.1], { cor: '#5d7a92', sentada: true, rot: -1, mao: 'livro' }); k.bloco('#3b3f45', [1.35, 0, -.75], [.24, .12, .16]); k.luzinha('#ff6a5a', [1.35, .14, -.67], .025);
        k.oca([-3.7, 0, -2.4], 1.7); k.oca([3.6, 0, -2.8], 1.6); k.bosque(8, [0, -5], 2.4); k.palmeira([-5.4, 0, 1.4], 1.7); k.palmeira([5.2, 0, 1.2], 1.5); k.viga('#c9b38a', [3.2, .7, 1.8], [4.9, .7, .6], .09); for (const [x, z] of [[3.1, 1.9], [5, .5]] as const) k.cilindro(TINTA.madeira, [x, 0, z], .05, 1.1);
        // A fala vira forma no ar, e sobe junto com a faísca.
        for (let i = 0; i < 9; i++) k.vivo(() => k.luzinha(['#ffd98a', '#f59a5a', '#9fd8c2'][i % 3], [0, 0, 0], .05), (g, t) => { const u = (t * .1 + i / 9) % 1; g.position.set(-1.1 + Math.sin(u * 7 + i) * .5 + u * 1.6, 1 + u * 2.6, -1.1 + Math.cos(u * 6) * .4); g.scale.setScalar(Math.sin(u * Math.PI) + .01); });
      },
    },
    {
      trilho: 'O debate', quando: 'Hoje', onde: 'Sala de aula', titulo: ['De "descoberta"', 'a disputa'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Livros mais antigos contavam a colonização como uma linha reta: descobrimento, depois civilização. Diminuíam a violência e a escravização. Pesquisas recentes, com historiadores indígenas e afrodescendentes, mostram resistência, negociação e contribuição. A pergunta por trás é política: quem tem autoridade para narrar?',
      gancho: '', camera: { ang: 16, alt: 24, dist: 15.5 },
      rotulos: [{ t: 'Versão antiga', em: [-3.6, 2.2, -1.6], nota: 'A tela mostra só o navio chegando. O verbo "descobrir" apaga quem já estava em terra.' }, { t: 'Versão revista', em: [3.4, 2.2, -1.6], nota: 'O mesmo encontro visto da praia. Povos colonizados aparecem agindo, e não apenas sofrendo a ação.' }, { t: 'Quem pesquisa', em: [0, 1.4, -.2], nota: 'Historiadores indígenas e afrodescendentes trazem perguntas que o olhar eurocêntrico não fazia.' }],
      cena: k => {
        const tela = (x: number, r: number, fn: () => void) => k.em([x, .8, -2.2], () => { k.bloco('#6d4d33', [0, 0, 0], [3, 2.1, .1]); k.bloco('#8fbac0', [0, .1, .03], [2.8, 1.9, .1]); k.bloco('#4d8ba0', [0, .1, .05], [2.8, .6, .1]); fn(); for (const s of [-1.1, 1.1]) k.cilindro('#6d4d33', [s, -.8, 0], .05, .8); }, r);
        tela(-3.6, .35, () => k.vivo(() => k.caravela(.62), (g, t) => g.position.set(-.2 + Math.sin(t * .3) * .3, .52 + Math.sin(t) * .02, .45)));
        tela(3.6, -.35, () => { k.bloco('#d8bd84', [.4, .1, .25], [2, .28, .5]); for (let i = 0; i < 4; i++) k.pessoa([-.2 + i * .36, .38, .3], { ...INDIGENA, chapeu: 'cocar', mao: i % 2 ? 'lanca' : undefined, rot: -.8 }); k.vivo(() => k.caravela(.3), (g, t) => g.position.set(-1, .62 + Math.sin(t) * .02, .3)); });
        k.mesa([0, 0, -.9], 2.4, .8, { papeis: 4, h: .5 }); ([['#a8643f', '#a8643f', 'cocar'], ['#c98a2e', '#4d3125', 'lenco'], ['#4b6a7a', '#c08a62', undefined]] as const).forEach(([c, p, h], i) => k.pessoa([-.8 + i * .8, 0, -1.6], { cor: c, pele: p, chapeu: h, mao: i === 1 ? 'livro' : undefined, esc: 1.2 }));
        k.bancos(3, [-1.9, 2.2], 2.8, .75, {}); k.bancos(3, [1.9, 2.2], 2.8, .75, {}); k.livro([0, .5, -.75], .32, '#55694a'); k.globo([-1.6, 0, -2.8], .45);
      },
    },
  ],
};

export const montagem: Narrativa = {
  id: 'summary-historia-a-montagem-da-colonizacao', materia: 'historia', nome: 'Como se monta uma colônia',
  fecho: 'Capitanias, governo-geral, engenho e missões são peças do mesmo projeto: ocupar a terra e produzir açúcar para fora. O preço foi o trabalho forçado de indígenas e africanos.',
  atos: [
    {
      trilho: 'Capitanias', quando: '1534', onde: 'Litoral do Brasil', titulo: ['A costa', 'em fatias'], luz: 'dia', chao: 'mapa',
      texto: 'Portugal precisa ocupar uma costa imensa e não quer pagar por isso. A partir de 1534, a Coroa reparte o litoral em capitanias hereditárias. Cada donatário recebe amplos poderes e assume a conta: colonizar, defender e explorar por conta própria. Falta dinheiro, falta gente, há resistência indígena, e a maioria não vai adiante.',
      gancho: 'Quem vai coordenar tudo isso?', camera: { ang: 6, alt: 48, dist: 16, alvo: [.6, .2, 0] },
      rotulos: [{ t: 'Faixas de terra', em: [1.2, 1.1, -.4], nota: 'Linhas retas traçadas de longe, da costa para o interior, sem considerar os povos que viviam ali.' }, { t: 'Pernambuco', em: [3.8, 1.2, -1.6], nota: 'Uma das poucas capitanias que prosperaram, puxada pela produção de açúcar.' }, { t: 'Caravelas', em: [4.9, .8, .9], nota: 'Tudo dependia da travessia do Atlântico: gente, ferramenta, ordem e dinheiro vinham do outro lado.' }],
      cena: k => {
        k.mapa({ oeste: -64, leste: -26, sul: -31, norte: 3, largura: 11, terra: '#c9b788', destaque: [{ paises: ['Brazil'], cor: '#8fa863', alto: .2 }] });
        const f = [[-1.5, -45], [-3.6, -40], [-6, -36], [-8.2, -35.4], [-10.8, -37.4], [-13.4, -39.4], [-16.2, -39.6], [-19, -40.2], [-21.6, -41.4], [-23.4, -45.4], [-25.6, -48.8]] as const;
        f.forEach(([la, lo], i) => { const a = k.geo(lo, la), b = k.geo(-49, la); k.em([0, 0, 0], () => k.surgir(() => { k.viga('#8c2f3b', [a[0], .3, a[2]], [Math.min(b[0], a[0] - .1), .3, b[2]], .022, 4); }, i * .05, i * .05 + .2)); if (i % 2 === 0) k.pessoa([a[0] - .35, .22, a[2] + .25], { cor: ['#7a2b33', '#3f5870', '#4b5a3c'][i % 3], chapeu: 'boina', esc: .8 }); });
        const p = k.geo(-35.6, -8); k.haste([p[0], .2, p[2]], [TINTA.branco, '#8c2f3b'], 1, .45); k.em([p[0] - .5, .2, p[2] + .1], () => k.engenho([0, 0, 0], .3));
        for (const [i, la] of [-4, -11, -18, -25].entries()) { const a = k.geo(-27, la), b = k.geo(-35 - i * 3, la - 1); k.percurso(() => k.caravela(.42), [[a[0] + .4, .02, a[2]], [b[0] + .5, .02, b[2]]], { laco: 19 + i * 3, fase: i * .27, balanco: .015 }); }
      },
    },
    {
      trilho: 'Governo-geral', quando: '1549', onde: 'Salvador', titulo: ['Uma capital', 'para a colônia'], luz: 'tarde', chao: 'grama', fundo: 'costa', som: ['mar', 'multidao', 'maquinas'],
      texto: 'Com as capitanias isoladas e frágeis, a Coroa cria em 1549 o governo-geral. Tomé de Sousa chega com a missão de coordenar a defesa e a administração, e funda Salvador, a primeira capital. As capitanias continuam existindo, mas agora há um centro que representa o rei na colônia.',
      gancho: 'O centro existe. Falta o produto que paga a conta', camera: { ang: -18, alt: 25, dist: 17 },
      rotulos: [{ t: 'Tomé de Sousa', em: [.5, 1.7, 1], nota: 'Primeiro governador-geral. Representa a autoridade do rei acima dos donatários dispersos pela costa.' }, { t: 'Cidade em obra', em: [-2.6, 2.1, -1.6], nota: 'Muralha, igreja e casa de governo: Salvador nasce planejada para mandar e para se defender.' }, { t: 'Frota', em: [3.6, 1.9, 3.8], nota: 'Trouxe soldados, funcionários, artesãos e jesuítas. O Estado português desembarca junto.' }],
      cena: k => {
        k.agua([0, .03, 5.6], 13, 3.6); k.porto([2.4, 3.2], 5); k.percurso(() => k.caravela(1.15), [[9, .05, 5.6], [5.6, .05, 5], [3.4, .05, 4.9]], { de: 0, ate: .5, balanco: .02, virar: false }); k.vivo(() => k.caravela(.9), (g, t) => { g.position.set(-3, .05 + Math.sin(t) * .02, 5.8); g.rotation.y = .3; });
        k.surgir(() => { k.muralha([-5, -4], [2.4, -4], 1.1, '#cbb48a'); k.muralha([-5, -4], [-5, .6], 1.1, '#cbb48a'); }, .1, .55); k.torre([-5, 0, -4], 1.7, .42, '#cbb48a'); k.torre([-5, 0, .7], 1.6, .4, '#cbb48a'); k.torre([2.5, 0, -4], 1.7, .42, '#cbb48a');
        k.em([-2.6, 0, -2.2], () => k.surgir(() => k.igreja([0, 0, 0], .95), .2, .7)); k.casa([-3.9, 0, -.6], { esc: 1, rot: .5 }); k.casa([-1, 0, -2.8], { esc: 1.1 }); k.casa([.7, 0, -2.5], { esc: .95, rot: -.3 }); k.casa([-3.6, 0, 1], { rot: .9, esc: .9 });
        for (const x of [-3.2, -2, -2.6]) { k.viga(TINTA.madeiraClara, [x, 0, -1], [x, 2, -1], .03); } for (const y of [.7, 1.4]) k.viga(TINTA.madeiraClara, [-3.3, y, -1], [-1.9, y, -1], .03); k.pessoa([-2.6, .72, -1], { cor: '#8a6a4a', mao: 'martelo' });
        k.pessoa([.5, 0, 1], { pele: '#e0b08a', cor: '#7a2b33', calca: '#2f3338', chapeu: 'boina', barba: true, esc: 1.3 }); k.haste([.1, 0, .7], [TINTA.branco], 1.9, .7); k.multidao(7, [2.4, 1.4], [2, 1.2], { chapeu: 'capacete', cor: '#5b6672', mao: 'lanca', olhar: [.5, 1] }); k.multidao(3, [-.8, 1.6], [.9, .6], { tunica: true, cor: '#2f2a2a', mao: 'cruz', olhar: [.5, 1] });
        k.passantes(6, [-1, .1], [6, .8], { mao: 'saco', cor: '#a98a5a' }); k.canhao([4.4, .09, 3], .4, 1); k.palmeira([5, 0, .6], 1.6); k.palmeira([-6, 0, 2.6], 1.7); k.bosque(8, [5.2, -2.6], 1.6);
      },
    },
    {
      trilho: 'Engenho', quando: 'Séculos XVI e XVII', onde: 'Nordeste', titulo: ['O açúcar', 'organiza tudo'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['maquinas', 'fogo', 'vento'],
      texto: 'A resposta econômica é a cana. O solo de massapê ajuda e a Europa compra. O modelo se chama plantation: terra enorme, um só produto, venda para fora e trabalho escravizado. O engenho junta tudo no mesmo lugar: canavial, moenda, fornalha, casa-grande, capela e senzala.',
      gancho: 'Quem fazia a roda girar?', camera: { ang: 22, alt: 26, dist: 17.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Moenda', em: [.4, 1.7, .4], nota: 'A água ou os animais giram os cilindros que esmagam a cana. O caldo segue para ferver nas caldeiras.' }, { t: 'Casa-grande', em: [-4, 2.2, -2.2], nota: 'Moradia do senhor, no ponto alto. De lá se vigia o trabalho e se manda também na política local.' }, { t: 'Senzala', em: [4.3, 1.2, -1.8], nota: 'Moradia coletiva e precária das pessoas escravizadas. A distância até a casa-grande mostra a hierarquia.' }, { t: 'Canavial', em: [-3.6, 1, 3], nota: 'Um só produto até onde a vista alcança. A monocultura voltada para fora define a plantation.' }],
      cena: k => {
        k.engenho([.6, 0, 0], 1.55); k.em([3, 0, 1.6], () => { k.bloco('#8d6b52', [0, 0, 0], [1.7, .6, 1]); for (let i = 0; i < 3; i++) { k.cilindro('#4a3a30', [-.5 + i * .5, .6, 0], .2, .16, .23, 12); k.cilindro('#c98a3e', [-.5 + i * .5, .73, 0], .19, .02, .19, 12); k.fumaca([-.5 + i * .5, .8, 0], '#efe6d6', .6, 4); } k.fogo([0, .02, .52], .16); k.bloco('#7c5a45', [.95, 0, -.2], [.4, 2.4, .4]); k.fumaca([.95, 2.4, -.2], '#8a8078', 1); });
        k.em([-4.1, .35, -2.5], () => { k.bloco('#8a9a62', [0, -.35, 0], [3.2, .35, 2.4]); k.palacio([0, 0, 0], { w: 2.4, cor: '#f2ead8', teto: TINTA.telha, esc: .95 }); }); k.igreja([-1.4, 0, -3.8], .75);
        k.em([4.4, 0, -2], () => { k.bloco('#b59a78', [0, 0, 0], [3, .7, .9]); k.telhado('#8b6a48', [0, .7, 0], 3.2, .4, 1.2); for (let i = 0; i < 5; i++) k.bloco('#3b2c22', [-1.2 + i * .6, 0, .45], [.2, .42, .03]); }, -.25);
        k.lavoura('cana', [-3.6, 3], 13, 7, .32); k.lavoura('cana', [1.4, 4.4], 9, 3, .32); for (const [x, z] of [[-5.4, 1.6], [-3.4, 1.7], [-1.2, 3.2], [-2.2, 1.6], [0, 3.6]] as const) k.pessoa([x, 0, z], { ...ESCRAVIZADO, mao: 'enxada', rot: -.6 });
        k.marcha(4, [-1.8, 0, 2], [.2, 0, .9], { ...ESCRAVIZADO, mao: 'saco', colunas: 1, ate: .7 }); k.pessoa([-1, 0, -1.6], { cor: '#f1e6cd', chapeu: 'palha', mao: 'espada' }); k.percurso(() => k.carroca('#8fae4e', .95), [[-6, 0, .6], [-.8, 0, 1.2]], { ate: .8 }); k.agua([0, .02, -5.6], 13, 1);
      },
    },
    {
      trilho: 'Trabalho forçado', quando: 'Séculos XVI a XIX', onde: 'Porto do Atlântico', titulo: ['Gente tratada', 'como carga'], luz: 'guerra', chao: 'areia', fundo: 'costa', som: ['mar', 'vento'],
      texto: 'A escravização indígena e a africana convivem. No Nordeste do açúcar, o tráfico atlântico traz cada vez mais africanos, arrancados de suas terras e vendidos aqui. Em São Vicente, o cativeiro indígena segue intenso no século XVII, apesar das fugas, revoltas e epidemias. O tráfico também dava lucro a comerciantes e à Coroa. O engenho funciona sobre essa violência.',
      gancho: 'E a Igreja, onde entra nesse projeto?', camera: { ang: -14, alt: 22, dist: 16 },
      rotulos: [{ t: 'Navio do tráfico', em: [2.6, 2.5, 3.6], nota: 'A travessia, em porões superlotados, matava parte das pessoas embarcadas. Era um negócio organizado e lucrativo.' }, { t: 'Desembarque', em: [0, 1.2, 1.2], nota: 'Separadas de família, língua e nome, as pessoas eram vendidas. Ainda assim, resistiam desde a chegada.' }, { t: 'Quem lucra', em: [-3.6, 1.6, .2], nota: 'Comerciantes e Coroa ganham com o próprio tráfico, e não só com o açúcar que ele ajuda a produzir.' }],
      cena: k => {
        k.agua([0, .03, 5], 13, 4.6); k.porto([1.4, 2.5], 6, { carga: false }); k.vivo(() => { k.caravela(1.55, null); }, (g, t) => { g.position.set(2.6, .02 + Math.sin(t * .9) * .03, 4.6); g.rotation.z = Math.sin(t * .7) * .015; });
        k.viga(TINTA.madeiraClara, [1.5, .75, 4.1], [1.1, .12, 3], .08, 4); k.marcha(10, [1, .08, 2.7], [-1.6, 0, .4], { ...ESCRAVIZADO, colunas: 1, passo: .5, ate: .95 });
        k.multidao(8, [2.6, .1], [2.2, 1.2], { ...ESCRAVIZADO, olhar: [2.6, 5] }); for (const [x, z] of [[-.6, 2.4], [.6, .4], [4.4, .9]] as const) k.pessoa([x, .05, z], { cor: '#4b5563', chapeu: 'tricornio', mao: 'fuzil', rot: 1 });
        k.mesa([-3.6, 0, .4], 1.5, .7, { papeis: 2, h: .44 }); k.pessoa([-3.6, 0, -.2], { cor: '#3f3a52', chapeu: 'tricornio', esc: 1.1 }); k.pessoa([-2.9, 0, -.2], { cor: '#7a5a2a', chapeu: 'cartola' }); k.moedas([-4, .44, .4], 7, TINTA.ouro, .09); k.moedas([-3.7, .44, .55], 4, TINTA.ouro, .09); k.livro([-3.2, .44, .42], .24);
        k.em([-.4, 0, -2.6], () => { k.bloco('#d9c7a2', [0, 0, 0], [6.4, 1.3, 1.2]); k.telhado(TINTA.telha, [0, 1.3, 0], 6.6, .55, 1.5); for (let i = 0; i < 7; i++) k.bloco('#3b2c22', [-2.7 + i * .9, 0, .61], [.42, .8, .03]); }); k.palmeira([-5.6, 0, 1.4], 1.7); k.palmeira([5.4, 0, -.6], 1.6); k.barris(4, [-5, -.8], .5);
      },
    },
    {
      trilho: 'Missões', quando: 'Séculos XVI a XVIII', onde: 'Aldeamento', titulo: ['Proteger', 'e transformar'], luz: 'tarde', chao: 'mata', som: ['sino', 'mata'],
      texto: 'Os jesuítas reúnem indígenas em aldeamentos para catequizar. Ali eles ficam menos expostos à escravização direta, e por isso os colonos reclamam. Só que a proteção tem um preço: outra fé, outra língua, outro ritmo de trabalho. A missão defende e, ao mesmo tempo, desfaz modos de vida.',
      gancho: '', camera: { ang: 18, alt: 25, dist: 16.5 },
      rotulos: [{ t: 'Catequese', em: [-.2, 1.4, .8], nota: 'Aprender a rezar e a cantar era também abandonar crenças próprias. A conversão mudava a vida inteira.' }, { t: 'Igreja', em: [0, 3.1, -2.8], nota: 'No centro da aldeia, organiza o espaço e as horas do dia. Antes, o centro era o pátio da aldeia.' }, { t: 'Colonos', em: [4.8, 1.4, 2], nota: 'Queriam braços para a lavoura e viam nos jesuítas um obstáculo. Daí os conflitos entre os dois grupos.' }],
      cena: k => {
        k.igreja([0, 0, -3], 1.25); for (let i = 0; i < 4; i++) { k.casa([-4, 0, -2.6 + i * 1.35], { rot: Math.PI / 2, teto: TINTA.palha, parede: '#c9a97a' }); if (i < 3) k.casa([4, 0, -2.6 + i * 1.3], { rot: -Math.PI / 2, teto: TINTA.palha, parede: '#c9a97a' }); }
        k.viga(TINTA.madeira, [0, 0, -.8], [0, 2, -.8], .05); k.viga(TINTA.madeira, [-.5, 1.5, -.8], [.5, 1.5, -.8], .05); k.pessoa([-.2, 0, .1], { tunica: true, cor: '#2b2726', mao: 'cruz', esc: 1.2 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) k.pessoa([-1.5 + j * .6, 0, 1.3 + i * .55], { cor: '#efe4cb', calca: '#efe4cb', pele: '#a8643f', sentada: true, rot: Math.PI, esc: .9 });
        k.pessoa([-2.4, 0, .4], { tunica: true, cor: '#2b2726', mao: 'livro', rot: 1.8 }); k.lavoura('trigo', [-3.8, 3.8], 7, 4, .32); for (const x of [-4.6, -3.2]) k.pessoa([x, 0, 2.7], { ...INDIGENA, mao: 'enxada', cor: '#efe4cb' });
        for (let i = 0; i < 3; i++) k.pessoa([4.6 + i * .4, 0, 2.2 + i * .3], { cor: ['#7a4a2a', '#5b5a3a', '#6b3a34'][i], chapeu: 'palha', mao: 'fuzil', rot: -2 }); k.oca([-5.6, 0, 1.6], 1); k.poco([2.4, 0, -.6]); k.rebanho(3, [3.2, 4], .9, 'boi'); k.bosque(8, [5.6, -3.4], 1.4); k.bosque(8, [-5.8, -3.6], 1.3);
      },
    },
  ],
};

export const interiorizacao: Narrativa = {
  id: 'summary-historia-a-interiorizacao-da-colonizacao', materia: 'historia', nome: 'Para além de Tordesilhas',
  fecho: 'A colônia saiu do litoral por caminhos diferentes: captura de indígenas, ouro, gado e drogas do sertão. A ocupação de fato deixou a linha de Tordesilhas para trás.',
  atos: [
    {
      trilho: 'A linha', quando: '1494', onde: 'Tordesilhas', titulo: ['Um risco', 'no mapa'], luz: 'dia', chao: 'mapa',
      texto: 'Pelo Tratado de Tordesilhas, de 1494, uma linha imaginária separa o que é de Portugal e o que é da Espanha na América. No papel, a parte portuguesa é uma faixa perto do litoral. Nos dois séculos seguintes, gente atrás de cativos, ouro, pasto e plantas vai atravessar esse risco sem olhar para ele.',
      gancho: 'Quem cruza primeiro parte de uma vila pobre', camera: { ang: 4, alt: 50, dist: 16.5, alvo: [0, .2, .2] },
      rotulos: [{ t: 'Linha de Tordesilhas', em: [1.6, 1.4, .4], nota: 'Traçada antes de se conhecer o território. Ninguém no interior sabia dizer onde ela passava.' }, { t: 'Lado português', em: [3.6, 1, .2], nota: 'Uma faixa costeira. O Brasil de hoje é muito maior porque a ocupação avançou para oeste.' }, { t: 'Lado espanhol', em: [-1.6, 1, .8], nota: 'Aqui ficavam as missões jesuíticas do Guairá e do Paraguai, alvo das primeiras bandeiras.' }],
      cena: k => {
        k.mapa({ oeste: -80, leste: -32, sul: -35, norte: 8, largura: 11, terra: '#cdb98c', destaque: [{ paises: ['Brazil'], cor: '#8fa863', alto: .2 }] });
        const a = k.geo(-48.7, -1), b = k.geo(-48.7, -28); k.surgir(() => { for (let i = 0; i < 15; i++) k.bloco('#a8332c', [a[0], .2, a[2] + (b[2] - a[2]) * i / 14], [.07, .5, .2]); }, 0, .3);
        const sp = k.geo(-46.6, -23.5); k.alfinete(-46.6, -23.5, '#a8332c', .7); for (const [lo, la, d] of [[-54, -24, .3], [-56, -15.6, .42], [-49, -16, .5], [-60, -3, .58], [-43.5, -20, .36]] as const) { const p = k.geo(lo, la); k.rota('#ffb14e', [sp[0], .35, sp[2]], [p[0], .3, p[2]], { alto: .45, de: d, ate: d + .3, r: .035 }); }
        for (const [lo, la] of [[-54.6, -25.6], [-56, -27]] as const) { const p = k.geo(lo, la); k.em([p[0], .1, p[2]], () => k.igreja([0, 0, 0], .28)); } const t = k.geo(-35, -10); k.em([t[0] + .6, 0, t[2]], () => k.vivo(() => k.caravela(.5), (g, u) => { g.position.y = Math.sin(u) * .02; }));
        const g = k.geo(-60, -3); for (let i = 0; i < 12; i++) k.em([g[0] + (i % 4) * .4 - .6, .18, g[2] + Math.floor(i / 4) * .35 - .3], () => k.arvore([0, 0, 0], .42));
      },
    },
    {
      trilho: 'Bandeiras', quando: 'Séculos XVII e XVIII', onde: 'De São Paulo ao sertão', titulo: ['A expedição', 'que caça gente'], luz: 'tarde', chao: 'mata', som: ['mata', 'tambor'],
      texto: 'De São Paulo, vila pobre e distante do açúcar, partem as bandeiras. No começo o objetivo é capturar indígenas para escravizar, e as missões espanholas viram alvo: ali há muita gente reunida. Há também o sertanismo de contrato, pago por autoridades para combater quilombos, como Palmares.',
      gancho: 'No fim do século XVII, a busca muda de cor', camera: { ang: 28, alt: 22, dist: 16 },
      rotulos: [{ t: 'Bandeirantes', em: [-1.8, 1.4, 1.4], nota: 'Muitos eram mestiços e falavam língua indígena. Dependiam do saber indígena para andar no mato.' }, { t: 'Missão atacada', em: [3.6, 2.6, -2], nota: 'Aldeamentos jesuíticos do Guairá e do Paraguai concentravam população, e isso os tornava alvo.' }, { t: 'Cativos', em: [-4.4, 1.2, 3.4], nota: 'Indígenas capturados eram levados à força para trabalhar. Foi este o primeiro motor das bandeiras.' }],
      cena: k => {
        k.marcha(12, [-3.6, 0, 2.4], [1.4, 0, .2], { cor: '#7a5a34', calca: '#4b3a2a', chapeu: 'palha', mao: 'fuzil', barba: true, ate: .9 }); k.haste([-1.6, 0, 2.2], ['#a8332c', '#f1e6cd'], 1.6, .5); k.em([3.8, 0, -2.4], () => { k.igreja([0, 0, 0], 1.1); k.casa([-1.6, 0, .8], { teto: TINTA.palha, rot: .3 }); k.casa([1.6, 0, 1], { teto: TINTA.palha, rot: -.4 }); k.fogo([-1.6, .7, .8], .32); k.fumaca([-1.6, 1.2, .8], '#5b514a', 1.6, 6); k.fumaca([1.6, .9, 1], '#5b514a', 1.2, 5); });
        k.multidao(6, [3, .4], [2.4, .8], { ...INDIGENA, cor: '#efe4cb', braco: 'alto', olhar: [-1, 1] }); k.pessoa([4.6, 0, .4], { tunica: true, cor: '#2b2726', mao: 'cruz', rot: -1 });
        k.marcha(7, [-2.4, 0, 3.8], [-6, 0, 3], { ...INDIGENA, colunas: 1, passo: .5 }); k.viga('#cbb48a', [-2.6, .4, 3.8], [-5.8, .4, 3.1], .012, 3); k.pessoa([-2, 0, 4.3], { cor: '#7a5a34', chapeu: 'palha', mao: 'fuzil', rot: -1.4 });
        k.agua([0, .02, 5.6], 13, 1.1, false, '#6d8f78'); k.percurso(() => k.canoa(1, TINTA.madeira, 3, { cor: '#7a5a34', chapeu: 'palha' }), [[-7, .05, 5.6], [7, .05, 5.6]], { laco: 24 }); k.bosque(16, [-4, -3], 2.4); k.palmeira([5.8, 0, 2.6], 1.7); k.pedras(8, [0, 3], 2);
      },
    },
    {
      trilho: 'Ouro', quando: 'Fim do século XVII', onde: 'Minas', titulo: ['O interior', 'vira o centro'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['multidao', 'passaros', 'vento'],
      texto: 'Aparece ouro nas serras do interior e tudo se desloca para lá. Chegam portugueses, gente de outras capitanias e muitos escravizados vindos das áreas de açúcar. Em pouco tempo surgem Vila Rica, Mariana e Sabará. Em 1763, a capital sai de Salvador e vai para o Rio de Janeiro, mais perto das minas e do sul em disputa.',
      gancho: 'Quem alimenta essa gente toda?', camera: { ang: -20, alt: 25, dist: 17 },
      rotulos: [{ t: 'Vila Rica', em: [-2.8, 3, -2.4], nota: 'Hoje Ouro Preto. Igrejas e casario subindo a encosta, pagos pela riqueza que saía da terra.' }, { t: 'Lavra', em: [2.6, 1, 2.6], nota: 'O ouro dos rios era separado com bateia, em trabalho feito sobretudo por pessoas escravizadas.' }, { t: 'Quem chega', em: [-4.6, 1.3, 2.4], nota: 'Uma das maiores migrações internas da América colonial. Aventureiros, proprietários e escravizados pelo mesmo caminho.' }],
      cena: k => {
        for (let i = 0; i < 4; i++) k.bloco('#7f9a5c', [-2.6, 0, -4.2 + i * .75], [6.4 - i * .3, 1.6 - i * .4, .8]); k.igreja([-2.8, 1.6, -4.2], .8); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) if (i || j !== 2) k.casa([-4.9 + j * 1.15 + (i % 2) * .3, 1.2 - i * .4, -3.4 + i * .75], { esc: .72, parede: '#f3ecdc', luz: true });
        k.agua([1.5, .03, 3.4], 13, 1.9, false, '#7fa39a', -.12); for (let i = 0; i < 9; i++) k.vivo(() => { k.pessoa([0, -.06, 0], { ...ESCRAVIZADO, rot: i % 2 ? 0 : Math.PI }); k.cilindro('#8a6a44', [0, .3, i % 2 ? .22 : -.22], .06, .05, .2, 12); k.luzinha('#ffd35a', [.04, .36, i % 2 ? .22 : -.22], .025); }, (g, t) => { g.position.set(-1 + i * .62, 0, 3.4 + (i % 3 - 1) * .5); g.rotation.y = Math.sin(t * 1.6 + i) * .3; });
        k.pessoa([1.2, 0, 1.7], { cor: '#3f5870', chapeu: 'tricornio', mao: 'fuzil' }); k.marcha(9, [-6.4, 0, 3], [-2, 0, .6], { cor: '#7a5a3a', chapeu: 'palha', mao: 'mala', colunas: 1, passo: .55 }); k.percurso(() => k.carroca('#a98a5a'), [[-7, 0, 1.4], [-1, 0, -.4]], { ate: .9 });
        k.mina([4.4, 0, -2], .95, { brilho: '#ffd35a' }); k.multidao(5, [1, -.6], [2.4, .8], { cores: ['#7a2b33', '#3f5870', '#e4d8bf'] }); k.bosque(6, [5.8, .8], 1.1);
      },
    },
    {
      trilho: 'Gado', quando: 'Séculos XVII e XVIII', onde: 'Sertão nordestino e Sul', titulo: ['O boi abre', 'caminho'], luz: 'tarde', chao: 'areia', fundo: 'sertao', som: ['vento', 'sino'],
      texto: 'Onde não cabe cana, entra boi. A pecuária extensiva ocupa o sertão semiárido do Nordeste e os campos do Sul. Ela fornece carne, couro e animais de tração para engenhos e minas. Pede pouco capital e usa, em proporção, menos trabalho escravizado do que o açúcar. O gado anda, e a colônia anda atrás dele.',
      gancho: 'No norte, o caminho é de água', camera: { ang: 16, alt: 23, dist: 16.5 },
      rotulos: [{ t: 'Boiada', em: [.4, 1.2, 1.6], nota: 'A mercadoria caminha até o comprador. Os trajetos da boiada viraram estradas e pousos.' }, { t: 'Vaqueiro', em: [-3, 1.7, 1.4], nota: 'Roupa de couro contra a caatinga. O couro servia para quase tudo: porta, cama, corda, calçado.' }, { t: 'Curral', em: [3.9, 1.3, -2.2], nota: 'Ponto de reunião do rebanho. Em volta de currais e pousos nasceram povoados do sertão.' }],
      cena: k => {
        k.vivo(() => { for (let i = 0; i < 17; i++) k.em([(i % 6) * .85 - 2.2 + (i % 2) * .2, 0, Math.floor(i / 6) * .75 + .6], () => k.boi(['#e6dccb', '#8a5a3c', '#c9b38a', '#5b4636'][i % 4])); }, (g, t, p) => { g.position.set(-2.6 + p * 3, Math.abs(Math.sin(t * 3)) * .02, 0); });
        for (const [x, z, f] of [[-4.6, 1.4, 0], [-3.4, 3.2, .4], [3.4, -.2, .7]] as const) k.vivo(() => k.cavalo('#6e4a30', { cor: '#8a5a34', calca: '#6b4428', chapeu: 'palha' }), (g, t, p) => { g.position.set(x + p * 2.4, Math.abs(Math.sin(t * 5 + f * 9)) * .04, z); });
        k.em([4, 0, -2.8], () => { k.cerca([-1.7, -1.2], [1.7, -1.2], false); k.cerca([-1.7, 1.2], [.6, 1.2], false); k.cerca([-1.7, -1.2], [-1.7, 1.2], false); k.cerca([1.7, -1.2], [1.7, 1.2], false); k.rebanho(5, [0, 0], 1, 'boi'); }); k.casa([-3.6, 0, -2.8], { teto: TINTA.palha, parede: '#c9a97a', esc: 1.3 }); k.poco([-1.5, 0, -2.4], 1.1); k.pessoa([-2.2, 0, -1.8], { cor: '#a8433a', saia: '#5b4a5f', chapeu: 'lenco' });
        for (let i = 0; i < 4; i++) k.bloco('#a9764a', [-5.6 + i * .5, .7, -1.2], [.42, .5, .02], [0, 0, .06 * (i % 2 ? 1 : -1)]); k.viga(TINTA.madeira, [-5.9, 1.2, -1.2], [-3.8, 1.2, -1.2], .025); for (const x of [-5.9, -3.8]) k.cilindro(TINTA.madeira, [x, 0, -1.2], .035, 1.25);
        for (const [x, z, h] of [[5.6, 1.4, 1.2], [-6, 3.4, 1.5], [1, -4.6, 1.3], [6, 3.6, .9]] as const) k.cacto([x, 0, z], h);
      },
    },
    {
      trilho: 'Drogas do sertão', quando: 'Séculos XVII e XVIII', onde: 'Amazônia', titulo: ['A mata', 'como mercado'], luz: 'dia', chao: 'mata', som: ['mata', 'mar'],
      texto: 'Na Amazônia, coletam-se cacau, canela, cravo e guaraná: são as drogas do sertão, vendidas na Europa como alternativa mais barata às especiarias da Ásia. Rendem bem menos que o comércio oriental, mas bastam para levar missões, fortes e canoas rio acima. No fim, o que vale não é a linha do tratado: é quem ocupou.',
      gancho: '', camera: { ang: -14, alt: 22, dist: 16 },
      rotulos: [{ t: 'Coleta', em: [-3.4, 1.3, -.6], nota: 'O conhecimento da mata é indígena. Sem ele, o colonizador não saberia o que colher, nem onde.' }, { t: 'Carga para a Europa', em: [2.4, 1.1, 1.2], nota: 'Cacau, canela, cravo e guaraná. Produtos extrativos: a floresta em pé é a fonte.' }, { t: 'Forte', em: [4.4, 1.8, -2.4], nota: 'Garante o rio contra rivais. Comércio e defesa sobem o Amazonas juntos.' }],
      cena: k => {
        k.agua([0, .03, 4], 13, 3.2, false, '#6d8f78'); k.porto([1.6, 2], 4.4, { fundo: 1.4, carga: false }); k.em([1.6, .09, 1.9], () => { k.sacos(7, [-.9, 0], .6, '#a97a4c'); k.caixas(5, [.9, 0], .6); }); for (let i = 0; i < 5; i++) k.em([.5 + i * .5, .1, 2.4], () => { k.cilindro('#c9a06a', [0, 0, 0], .15, .13, .19, 10); for (let j = 0; j < 6; j++) k.esfera(['#8a4a2a', '#b5703a', '#c23b2c', '#5b3a24', '#d9822b'][i], [Math.cos(j) * .09, .16, Math.sin(j) * .09], .055, [1, 1, 1], 0); });
        k.percurso(() => { k.canoa(1.5, TINTA.madeira, 4, INDIGENA); k.sacos(3, [0, 0], .3); }, [[-7, .06, 4.6], [-1, .06, 3.8], [1, .06, 3.4]], { ate: .75, balanco: .02 }); k.percurso(() => k.canoa(1.1, '#7a4f31', 2, INDIGENA), [[7, .06, 5], [-7, .06, 5.1]], { laco: 26, balanco: .02 });
        for (let i = 0; i < 5; i++) { const x = -5 + i * .95, z = -1.4 + (i % 2) * .9; k.arvore([x, 0, z], 1.8, '#4f7a45'); for (let j = 0; j < 4; j++) k.esfera('#b5602c', [x + Math.cos(j * 1.6) * .28, .7 + j * .12, z + Math.sin(j * 1.6) * .28], .07, [.8, 1.4, .8], 0); } for (const [x, z] of [[-4.4, .3], [-2.9, .6], [-1.8, -.6]] as const) k.pessoa([x, 0, z], { ...INDIGENA, braco: 'alto', rot: 2.6 }); for (const x of [-3.7, -2.3]) { k.cilindro('#c9a06a', [x, 0, .9], .15, .2, .2, 10); k.esfera('#b5602c', [x, .22, .9], .15, [1, .5, 1]); }
        k.forte([4.4, 0, -2.6], .95); k.haste([4.4, .9, -2.6], [TINTA.branco], 1.2, .5); k.igreja([.7, 0, -2.6], .8); k.pessoa([.6, 0, -.6], { tunica: true, cor: '#2b2726', mao: 'cruz' }); k.pessoa([3.4, 0, .6], { cor: '#7a2b33', chapeu: 'tricornio', mao: 'livro' }); k.oca([-1.4, 0, -3.4], 1.1);
      },
    },
  ],
};

export const mineracao: Narrativa = {
  id: 'summary-historia-a-mineracao-no-brasil-colonial', materia: 'historia', nome: 'O ouro e quem o cobra',
  fecho: 'O ouro criou cidades, deslocou o centro da colônia e financiou o barroco. Também trouxe o fisco para dentro de cada casa e se ergueu sobre o trabalho escravizado.',
  atos: [
    {
      trilho: 'Aluvião', quando: 'Fim do século XVII', onde: 'Rios de Minas', titulo: ['O brilho', 'no fundo da água'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['mar', 'passaros'],
      texto: 'Nas primeiras décadas, o ouro é de aluvião: está solto no leito dos rios e nos depósitos rasos. Para achá-lo bastam bateia, água e muito trabalho. Diferente do engenho, que prende todos a uma fazenda, a mineração espalha gente pelas serras. Onde alguém encontra, nasce um arraial.',
      gancho: 'O arraial cresce rápido demais', camera: { ang: 24, alt: 22, dist: 14.5, alvo: [0, .7, .6] },
      rotulos: [{ t: 'Bateia', em: [-.6, 1, 2], nota: 'Girando na água, a terra leve sai e o ouro, mais pesado, fica no fundo. É uma separação por densidade.' }, { t: 'Canal', em: [3.2, 1, .4], nota: 'Desviar o rio expõe o leito. A técnica exigia saber, e muitos africanos dominavam a mineração.' }, { t: 'Arraial', em: [-3.8, 1.5, -2.2], nota: 'Barracos hoje, vila amanhã. A população acompanha a jazida e muda quando ela acaba.' }],
      cena: k => {
        k.agua([0, .03, 2.4], 13, 2.8, false, '#7fa9a4', .08); k.pedras(26, [0, 2.4], 3.2, '#a39a86'); for (let i = 0; i < 12; i++) k.luzinha('#ffd35a', [-3 + i * .55, .07, 1.6 + (i * .7 % 1.6)], .03);
        for (let i = 0; i < 8; i++) k.vivo(() => { k.pessoa([0, -.08, 0], { ...ESCRAVIZADO, chapeu: i % 3 ? undefined : 'palha', esc: 1.15 }); k.cilindro('#7d5a38', [0, .28, .27], .07, .06, .25, 14); k.cilindro('#8fb0a8', [0, .33, .27], .2, .01, .2, 12); k.luzinha('#ffd35a', [.05, .35, .3], .03); }, (g, t) => { g.position.set(-3.2 + i * .85, 0, 2 + (i % 3) * .55); g.rotation.y = (i % 2 ? .4 : 2.7) + Math.sin(t * 1.8 + i) * .28; });
        for (const s of [-.28, .28]) k.viga(TINTA.madeiraClara, [1, .75, -.9 + s], [5, .2, 1 + s], .05, 4); k.viga('#8fc0c8', [1, .72, -.9], [5, .2, 1], .16, 4); for (const u of [.1, .4, .7]) k.cilindro(TINTA.madeira, [1 + 4 * u, 0, -.9 + 1.9 * u], .05, .75 - .5 * u);
        for (const [x, z] of [[-4.6, -2.6], [-3.2, -3], [-2, -2.2], [-5.2, -1]] as const) k.tenda([x, 0, z], .85, '#dcc9a0', x); k.fogo([-3.4, 0, -1.2], .2); k.multidao(5, [-3.4, -.6], [2, .7], { cores: ['#7a5a3a', '#5b5a3a'], chapeu: 'palha' }); k.mina([3.8, 0, -3], .9, { brilho: '#ffd35a' }); k.pessoa([.4, 0, .2], { cor: '#5b3a34', chapeu: 'tricornio', barba: true, esc: 1.15 }); k.bosque(7, [0, -4.6], 1.8); k.rebanho(2, [-1, -1], .5, 'cavalo');
      },
    },
    {
      trilho: 'Cidade', quando: 'Século XVIII', onde: 'Vila Rica', titulo: ['Uma sociedade', 'de rua'], luz: 'tarde', chao: 'cidade', fundo: 'serra', som: ['multidao', 'sino'],
      texto: 'Diferente do mundo fechado do engenho, a vida aqui é urbana. Há comerciantes, artesãos, padres, soldados e aventureiros. Tropas de mulas trazem comida de longe, porque quase todos mineram e pouca gente planta. A sociedade é mais móvel, mas a escravidão continua sendo a base de tudo.',
      gancho: 'A Coroa também quer a sua parte', camera: { ang: -18, alt: 21, dist: 15.5 },
      rotulos: [{ t: 'Mercado', em: [-2.8, 1.8, 1], nota: 'Comida cara e disputada. O abastecimento ligou Minas a São Paulo, ao Sul, à Bahia e ao Rio.' }, { t: 'Tropa', em: [2.6, 1.3, 2.6], nota: 'Fileiras de mulas cruzavam a serra com sal, carne, tecido e ferramenta. Sem elas, a cidade parava.' }, { t: 'Casario', em: [0, 2.6, -2.6], nota: 'Moradia e comércio no mesmo sobrado. O núcleo urbano cresce ao redor da jazida, e não do engenho.' }],
      cena: k => {
        k.rua(7, -2.8); k.igreja([4.9, 0, -3.6], 1.15); k.mercado(3, [-2.9, .6], { cargas: ['grao', 'pano', 'fruta'], dono: { pele: '#4d3125', chapeu: 'lenco' } }); k.vivo(() => { for (let i = 0; i < 6; i++) k.em([-i * .95, 0, 0], () => { k.cavalo('#7a6248'); k.com('pano', () => { for (const s of [-.17, .17]) k.esfera('#c9b38a', [-.03, .43, s], .13, [1.15, 1, .7], 2); k.bloco('#a98a5a', [-.03, .57, 0], [.3, .06, .26]); }); }); k.pessoa([.7, 0, .1], { cor: '#5b4a34', chapeu: 'palha', rot: Math.PI / 2 }); }, (g, t, p) => { g.position.set(-1.4 + p * 5, Math.abs(Math.sin(t * 4)) * .02, 2.7); });
        k.fonte([1.6, 0, .2], .8); k.passantes(9, [0, -1.1], [10, 1.2], { cores: ['#7a2b33', '#3f5870', '#e4d8bf', '#5b5a3a'] }); k.passantes(5, [0, 4.2], [10, 1], { ...ESCRAVIZADO, mao: 'saco' }); k.pessoa([3.4, 0, .6], { cor: '#3f5870', chapeu: 'tricornio', mao: 'fuzil' }); k.pessoa([3.6, 0, -1.4], { tunica: true, cor: '#2b2726', mao: 'livro' }); k.oficina([-5.4, 0, -.6], 'ferreiro', { pele: '#4d3125' });
        for (const x of [-4.2, -1, 2.6]) k.lampiao([x, 0, -1.8], 1.5); k.multidao(4, [2, 1.4], [1.4, .5], { cores: ['#c98a2e', '#8c4a3f'], saia: '#efe4cb' });
      },
    },
    {
      trilho: 'O quinto', quando: 'Século XVIII', onde: 'Casa de Fundição', titulo: ['Um em', 'cada cinco'], luz: 'noite', chao: 'palco', fundo: 'pedra', som: ['fogo', 'maquinas'],
      texto: 'De todo ouro extraído, um quinto pertence ao rei: 20%. Para garantir, a Coroa cria as Casas de Fundição. O ouro em pó entra, o imposto é separado e o resto sai em barra com selo oficial. Circular com ouro em pó vira crime. O selo é o recibo, e o controle entra na vida de todos.',
      gancho: 'E quando a conta não fecha?', camera: { ang: 18, alt: 23, dist: 14, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Forno', em: [-3, 2, -1.2], nota: 'O pó, fácil de esconder, vira barra numerada. Fundir era uma forma de fiscalizar.' }, { t: 'A parte do rei', em: [2.6, 1.4, .2], nota: 'Uma barra em cada cinco. O quinto era cobrado sobre o ouro extraído, e não sobre o lucro.' }, { t: 'Contrabando', em: [4.6, 1.1, 2.8], nota: 'Parte do ouro escapava por atalhos e esconderijos. A fuga do fisco era tão antiga quanto o próprio fisco.' }],
      cena: k => {
        k.em([-3, 0, -1.6], () => { k.bloco('#7c5a45', [0, 0, 0], [2.2, 1.5, 1.3]); k.bloco('#6b4c3a', [0, 1.5, -.2], [1.1, 2.4, .8]); k.bloco('#1c1210', [0, .3, .64], [1, .7, .05]); k.fogo([0, .32, .6], .34); }); k.vivo(() => { k.cilindro('#4a4440', [0, 0, 0], .16, .26, .2, 12); k.luzinha('#ffc04a', [0, .24, 0], .16, [1, .3, 1]); }, (g, t) => { g.position.set(-1.2, .9 + Math.sin(t * 1.2) * .05, .1); g.rotation.z = -.5 - Math.sin(t * 1.2) * .35; }); k.pessoa([-1.7, 0, -.1], { ...ESCRAVIZADO, braco: 'alto', rot: 1.4, esc: 1.25 }); k.viga('#ffb03a', [-1, .9, .1], [-.95, .5, .1], .025);
        k.mesa([1.2, 0, .1], 4.2, 1.1, { h: .46, papeis: 0 }); for (let i = 0; i < 5; i++) k.vivo(() => { k.bloco(i === 4 ? '#ffcf4a' : '#d9a441', [0, 0, 0], [.46, .15, .24]); k.bloco('#8c6a22', [0, .15, 0], [.16, .012, .12]); }, (g, _t, p) => { const u = i === 4 ? trecho(p, .5, .85) : 0; g.position.set(-.3 + i * .66 + u * .5, .46 + Math.sin(u * Math.PI) * .7 + u * .22, .1 - u * .3); });
        k.em([2.9, .46, -.2], () => { k.bloco('#7a2b33', [0, 0, 0], [.8, .2, .5]); k.cilindro(TINTA.ouro, [.24, .5, 0], .1, .1, .14, 8); }); k.pessoa([1.2, 0, -.8], { cor: '#3f3a52', chapeu: 'tricornio', mao: 'livro', esc: 1.25 }); k.pessoa([2.8, 0, -.9], { cor: '#7a2b33', chapeu: 'tricornio', esc: 1.25 }); k.balanca([-.1, .46, -.2], .16, .42);
        k.marcha(5, [-3.6, 0, 3.2], [.6, 0, 1.4], { cor: '#7a5a3a', chapeu: 'palha', mao: 'saco', colunas: 1, passo: .6 }); for (const x of [-4.6, 4]) k.pessoa([x, 0, 1.2], { cor: '#3f5870', chapeu: 'tricornio', mao: 'fuzil', esc: 1.2 }); k.vivo(() => k.pessoa([0, 0, 0], { cor: '#3b332c', chapeu: 'capuz', mao: 'saco', rot: Math.PI / 2, esc: 1.1 }), (g, t, p) => g.position.set(3.6 + p * 2.6, Math.abs(Math.sin(t * 6)) * .03, 3)); k.barris(4, [-5, -.4], .5); k.caixas(4, [5.2, -.8], .6);
      },
    },
    {
      trilho: 'Derrama', quando: 'Segunda metade do XVIII', onde: 'Casas de Minas', titulo: ['A cobrança', 'bate à porta'], luz: 'noite', chao: 'cidade', fundo: 'casario', som: ['tambor', 'grilos'],
      texto: 'A Coroa fixa uma cota mínima por ano. O ouro começa a rarear, mas a cota não baixa. Quando falta, vem a ameaça da derrama: cobrar a diferença de toda a população, à força. Paga quem minera e quem não minera. É a cobrança coletiva que transforma aperto econômico em revolta política.',
      gancho: 'Quem carregava esse mundo nas costas?', camera: { ang: 30, alt: 20, dist: 14.5 },
      rotulos: [{ t: 'Soldados da Coroa', em: [-1.8, 1.5, 1.6], nota: 'O fisco com arma na mão. O medo da derrama está na origem da Inconfidência Mineira, de 1789.' }, { t: 'Moradores', em: [2.6, 1.4, -.6], nota: 'A dívida é do território inteiro. A culpa individual não conta, e por isso todos se sentem injustiçados.' }, { t: 'Cota não cumprida', em: [-4.2, 1.9, -.6], nota: 'As jazidas rasas se esgotam. A arrecadação cai porque há menos ouro, e não só por sonegação.' }],
      cena: k => {
        k.rua(6, -2.4, { x: .6 }); k.marcha(10, [-5.4, 0, 3.4], [.2, 0, .6], { cor: '#3f5870', calca: '#e4d8bf', chapeu: 'tricornio', mao: 'fuzil', ate: .7 }); k.pessoa([1, 0, .2], { cor: '#7a2b33', chapeu: 'tricornio', mao: 'cartaz', esc: 1.25, rot: .6 });
        k.multidao(8, [3, -.9], [3, .8], { cores: ['#efe4cb', '#7a5a3a', '#5b4a5f'], braco: 'alto', olhar: [0, 2] }); k.vivo(() => { k.bloco('#7a5238', [0, 0, 0], [.7, .4, .4]); k.bloco(TINTA.ferro, [0, .4, 0], [.74, .06, .44]); }, (g, _t, p) => g.position.set(1.8 + trecho(p, .5, .9) * -1.2, 0, 1.4)); k.moedas([2.6, 0, 1.7], 4); k.jarro([3, 0, 1.6], 1); k.bloco(TINTA.madeira, [3.6, 0, 1.5], [.4, .3, .4], [0, .4, .5]);
        // Cota (contorno) e o que foi arrecadado: a falta é visível.
        k.em([-4.2, 0, -.9], () => { k.parede('#f0c95a', [0, 0, 0], [1.1, 1.7, 1.1]); k.afundar(() => k.bloco(TINTA.ouro, [0, 0, 0], [1, 1.6, 1]), .1, .7, .45); }); for (const x of [-2.4, .4, 3.4]) k.lampiao([x, 0, -1.4], 1.6); k.pessoa([-2.8, 0, .4], { cor: '#5b4636', mao: 'tocha' }); k.pessoa([-.8, 0, 2.8], { cor: '#5b4636', mao: 'tocha' }); k.foco = { em: [0, 1.4, 1], forca: 9, cor: '#ffad5a' };
      },
    },
    {
      trilho: 'Alforria', quando: 'Século XVIII', onde: 'Ladeira de Vila Rica', titulo: ['Trabalho, ganho', 'e pedra-sabão'], luz: 'tarde', chao: 'cidade', fundo: 'serra', som: ['multidao', 'sino', 'maquinas'],
      texto: 'Na cidade, parte dos escravizados trabalha "ao ganho": vende e presta serviço na rua e entrega a renda ao senhor. Alguns juntam o bastante para comprar a alforria, e o número de libertos cresce mais do que em outras regiões. Livres, ainda enfrentam a discriminação. A riqueza também paga a arte de Aleijadinho.',
      gancho: '', camera: { ang: -24, alt: 21, dist: 15.5 },
      rotulos: [{ t: 'Trabalho ao ganho', em: [-3, 1.4, 1.6], nota: 'A pessoa circula pela cidade, mas a maior parte do que recebe vai para quem a escraviza.' }, { t: 'Carta de alforria', em: [.4, 1.4, 2.2], nota: 'Comprada com anos de economia ou concedida. Libertava no papel; o preconceito continuava na rua.' }, { t: 'Aleijadinho', em: [3.4, 1.9, .2], nota: 'Antônio Francisco Lisboa. Esculturas e igrejas do barroco mineiro, financiadas pelo ouro.' }],
      cena: k => {
        k.em([1.8, 0, -3.2], () => { k.igreja([0, 0, 0], 1.7, { cor: '#f5efe0' }); for (const s of [-1.05, 1.05]) { k.cilindro('#f5efe0', [s, 0, 1.6], .42, 2.4, .42, 14); k.esfera('#b5a58a', [s, 2.4, 1.6], .44, [1, .8, 1]); } }); k.rua(4, -3, { x: -3.8 });
        for (let i = 0; i < 4; i++) { k.bloco('#b7a88c', [2.4 + i * .9, 0, -.2 + (i % 2) * .7], [.5, .4, .5]); k.pessoa([2.4 + i * .9, .4, -.2 + (i % 2) * .7], { cor: '#a9b0a2', calca: '#a9b0a2', pele: '#a9b0a2', tunica: true, braco: i % 2 ? 'alto' : 'baixo', barba: true, esc: 1.5 }); } k.vivo(() => k.pessoa([0, 0, 0], { cor: '#5b4a34', pele: '#7a4f36', mao: 'martelo', braco: 'alto', chapeu: 'boina', rot: -.6, esc: 1.15 }), (g, t) => { g.position.set(3.3, 0, 1.1); g.rotation.z = Math.max(0, Math.sin(t * 5)) * .1; }); k.pedras(9, [3.4, 1.4], .7, '#a9b0a2');
        for (let i = 0; i < 5; i++) k.em([-4.6 + i * .85, 0, 1.4 + (i % 2) * .6], () => { k.pessoa([0, 0, 0], { ...ESCRAVIZADO, cor: ['#c98a2e', '#efe4cb', '#8c4a3f'][i % 3], saia: '#efe4cb', chapeu: 'lenco', corMao: '#f4ecd8' }); k.cilindro('#b98a54', [0, .68, 0], .14, .07, .2, 12); for (let j = 0; j < 4; j++) k.esfera(['#d9822b', '#7f9a3f'][j % 2], [Math.cos(j * 1.6) * .09, .78, Math.sin(j * 1.6) * .09], .05, [1, 1, 1], 0); });
        k.pessoa([.1, 0, 2.2], { cor: '#4b6a7a', pele: '#4d3125', braco: 'alto', esc: 1.2 }); k.bloco(TINTA.papel, [.38, .76, 2.3], [.3, .22, .012], [0, .3, 0]); k.multidao(4, [.9, 3], [1.2, .5], { pele: '#4d3125', cores: ['#efe4cb', '#c98a2e'], olhar: [.1, 2.2], braco: 'alto' }); k.passantes(6, [-1, -1], [9, .8], { cores: ['#7a2b33', '#3f5870', '#2f3338'], chapeu: 'tricornio' }); k.moedas([-.4, 0, 2.7], 6); k.jarro([-2.2, 0, 3], 1.3);
      },
    },
  ],
};

export const criseColonial: Narrativa = {
  id: 'summary-historia-a-crise-do-antigo-sistema-colonial', materia: 'historia', nome: 'O pacto que se rompe',
  fecho: 'O pacto colonial cedeu por fora e por dentro: ideias novas, indústria inglesa e elites locais descontentes. Com a Corte no Rio e os portos abertos, a colônia já tinha aparato de Estado.',
  atos: [
    {
      trilho: 'O pacto', quando: 'Séculos XVI a XVIII', onde: 'Entre Brasil e Portugal', titulo: ['Vender barato,', 'comprar caro'], luz: 'dia', chao: 'mapa',
      texto: 'A regra do pacto colonial é a exclusividade: a colônia só comercia com a sua metrópole. Vende açúcar, algodão e ouro por pouco e compra manufaturados por muito. O lucro fica em Lisboa. Funciona enquanto ninguém dentro da colônia tem força, nem ideia, para perguntar por quê.',
      gancho: 'No século XVIII, a pergunta aparece', camera: { ang: 0, alt: 48, dist: 16, alvo: [0, .2, .1] },
      rotulos: [{ t: 'Portugal', em: [3.6, 1.2, -3], nota: 'Intermediário obrigatório. Compra da colônia e revende à Europa com lucro.' }, { t: 'Brasil', em: [-2.8, 1.1, 2], nota: 'Proibido de negociar com outros países. O enriquecimento das elites locais esbarra nesse limite.' }, { t: 'Inglaterra', em: [3.4, 1.2, -4.4], nota: 'A indústria produz mais do que vende em casa e quer mercados sem atravessador.' }],
      cena: k => {
        k.mapa({ oeste: -76, leste: 18, sul: -34, norte: 60, largura: 11, destaque: [{ paises: ['Brazil'], cor: '#7f9a4f', alto: .24 }, { paises: ['Portugal'], cor: '#a8332c', alto: .36 }, { paises: ['United Kingdom'], cor: '#3f6c94', alto: .28 }] });
        const b = k.geo(-38, -11), p = k.geo(-9.4, 38.8), g = k.geo(-1.5, 52); k.rota('#e0b04a', [b[0], .35, b[2]], [p[0], .4, p[2]], { alto: 1, de: .05, ate: .4 }); k.rota('#8c2f3b', [p[0] - .2, .4, p[2] + .1], [b[0] - .5, .35, b[2]], { alto: .4, de: .35, ate: .7 }); k.rota('#6fa3d0', [g[0], .35, g[2]], [k.geo(-45, 8)[0], .3, k.geo(-45, 8)[2]], { alto: .6, de: .6, ate: .95 });
        k.moedas([p[0] - .15, .36, p[2]], 9, TINTA.ouro, .12); const s = k.geo(-47, -9); k.em([s[0], .24, s[2]], () => { k.lavoura('cana', [0, 0], 5, 4, .2); k.sacos(3, [.8, .3], .2); }); k.em([g[0], .28, g[2]], () => k.fabrica([0, 0, 0], { esc: .28, chamines: 2 }));
        // A barreira que fecha o caminho direto entre a fábrica e a colônia.
        const m = k.geo(-42, 12); k.em([m[0], 0, m[2]], () => { for (let i = 0; i < 6; i++) k.bloco('#a8332c', [-.9 + i * .36, .02, 0], [.28, .5, .1]); }, .5); for (const [i, u] of [[0, .2], [1, .55], [2, .85]] as const) k.vivo(() => k.caravela(.4), (q, t) => { const v = (t / 26 + u) % 1; q.position.set(b[0] + .5 + (p[0] - b[0] - .7) * v, .03, b[2] + (p[2] - b[2]) * v + .3 * Math.sin(v * 3) + i * .1); q.rotation.y = .9; });
      },
    },
    {
      trilho: 'Inconfidência', quando: '1789', onde: 'Vila Rica', titulo: ['Conspirar', 'à luz de vela'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['fogo', 'grilos'],
      texto: 'Em Minas, a elite endividada teme a derrama, a cobrança forçada dos impostos atrasados. Inspirada na independência dos Estados Unidos, planeja romper com Portugal. O plano é denunciado antes de sair da sala. A Coroa prende os envolvidos e escolhe um exemplo: Tiradentes é executado.',
      gancho: 'Na Bahia, a conspiração tem outro rosto', camera: { ang: 20, alt: 21, dist: 13, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Inconfidentes', em: [-.6, 1.8, -.9], nota: 'Proprietários, padres, militares e letrados. Queriam autonomia, mas não havia consenso sobre abolir a escravidão.' }, { t: 'Livros proibidos', em: [-3.4, 1.6, -1], nota: 'Ideias iluministas e notícias da América do Norte circulavam escondidas entre leitores.' }, { t: 'O delator', em: [4, 1.6, 1.6], nota: 'A denúncia chega antes da revolta. O movimento foi reprimido sem ter saído do planejamento.' }],
      cena: k => {
        k.cilindro('#6b4128', [0, .5, 0], 1.7, .1, 1.7, 26); k.cilindro(TINTA.madeira, [0, 0, 0], .3, .5, .22); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .4; k.pessoa([Math.sin(a) * 2.05, .1, Math.cos(a) * 2.05], { cor: ['#3f3a52', '#7a2b33', '#4b5a3c', '#2b2726', '#3f5870'][i % 5], sentada: i % 3 !== 0, tunica: i === 3, rot: a + Math.PI, esc: 1.35, mao: i === 0 ? 'livro' : undefined, braco: i === 5 ? 'alto' : undefined }); }
        k.velas(5, [0, .6, 0], .3); k.bloco(TINTA.papel, [.7, .6, .5], [.7, .012, .5], [0, .4, 0]); k.bloco(TINTA.papel, [-.7, .6, -.4], [.5, .012, .4], [0, -.3, 0]); k.em([-.75, .6, .5], () => { k.bloco('#f4efe2', [0, .01, 0], [.8, .012, .5]); k.chapa('#a8332c', [[-.16, 0], [.16, 0], [0, .26]], [0, .03, .1], 0, .01); }, .3);
        k.estante([-3.6, 0, -1.8], 1.8, 2.4, .6); k.livro([-2.9, 0, -.4], .4, '#3f5870', .8); k.caixas(3, [-4.2, 1.4], .5); k.haste([2.9, 0, -2.2], [TINTA.branco, '#a8332c'], 2.2, .8);
        k.em([4, 0, 1.2], () => { k.bloco('#5a3c26', [0, 0, -.5], [1.4, 2.5, .1]); k.bloco('#1a1411', [0, 0, -.44], [.95, 2.1, .05]); k.vivo(() => k.pessoa([0, 0, 0], { cor: '#2b2726', chapeu: 'capuz', rot: -1.2, esc: 1.4 }), (g, t, p) => { g.position.set(-.2 + trecho(p, .6, 1) * .5, 0, -.2 - trecho(p, .6, 1) * .5); g.rotation.y = trecho(p, .55, .75) * 3; }); }, -.6);
      },
    },
    {
      trilho: 'Conjuração', quando: '1798', onde: 'Salvador', titulo: ['A revolta', 'dos alfaiates'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'tambor', 'mar'],
      texto: 'Em Salvador, a Conjuração Baiana junta artesãos, soldados, libertos e escravizados. As pautas vão além do imposto: fim da escravidão e igualdade entre brancos, negros e mestiços. É isso que assusta as autoridades e as próprias elites. A comparação cai em prova: Minas foi articulada por elites, a Bahia teve base popular.',
      gancho: 'O golpe seguinte vem da Europa', camera: { ang: -20, alt: 21, dist: 15.5 },
      rotulos: [{ t: 'Cartazes nas ruas', em: [-3.2, 1.9, -1.2], nota: 'Papéis colados em lugares públicos levavam as ideias a quem não frequentava salão de elite.' }, { t: 'Artesãos e soldados', em: [.4, 1.5, 1.2], nota: 'Entre os envolvidos havia alfaiates, e o movimento também é chamado de Revolta dos Alfaiates.' }, { t: 'Oficina', em: [4, 1.3, .6], nota: 'O lugar de trabalho é também lugar de conversa política. A base social explica a radicalidade da pauta.' }],
      cena: k => {
        k.rua(8, -3); k.igreja([-5.4, 0, -4.4], 1.2); for (const [x, y] of [[-4, .8], [-3.2, .9], [-2.4, .75]] as const) k.bloco(TINTA.papel, [x, y, -2.42], [.4, .5, .02], [0, 0, .05]); k.multidao(5, [-3.2, -1.4], [1.8, .6], { cores: ['#c98a2e', '#4b6a7a', '#8c4a3f'], pele: '#4d3125', olhar: [-3.2, -4] });
        k.vivo(() => k.multidao(18, [0, 0], [4.4, 1.8], { cores: ['#c98a2e', '#efe4cb', '#4b6a7a', '#8c4a3f', '#5b5a3a'], pele: '#5e3b28', braco: 'alto' }), (g, t, p) => g.position.set(-.4 + p * .6, Math.abs(Math.sin(t * 3)) * .02, 1.4)); k.haste([-.6, 0, 1.2], ['#3f6c94', TINTA.branco, '#a8332c'], 2.1, .8); k.pessoa([.4, .35, .1], { cor: '#efe4cb', pele: '#4d3125', braco: 'alto', mao: 'cartaz', esc: 1.25 }); k.bloco(TINTA.madeiraClara, [.4, 0, .1], [.7, .35, .6]);
        for (const x of [2.8, 3.7]) k.pessoa([x, 0, 1.9], { cor: '#3f5870', chapeu: 'tricornio', mao: 'fuzil', pele: '#5e3b28', rot: -.8 }); k.em([4.4, 0, .2], () => { k.mesa([0, 0, 0], 1.6, .7, { h: .42, papeis: 0, pano: '#6b4128' }); k.bloco('#3f6c94', [-.3, .42, 0], [.6, .05, .5]); k.bloco('#a8433a', [.4, .42, .05], [.4, .1, .4]); k.pessoa([-.3, 0, -.6], { cor: '#efe4cb', pele: '#4d3125' }); k.pessoa([.5, 0, -.6], { cor: '#7a5a3a', pele: '#8a5a3c' }); }, -.4);
        k.passantes(5, [0, 3.6], [10, .8], { cores: ['#7a2b33', '#3f5870'], chapeu: 'cartola' }); k.lampiao([2.2, 0, -1.8], 1.6); k.lampiao([-1.6, 0, -1.8], 1.6); k.barris(3, [5.4, 2.2], .5);
      },
    },
    {
      trilho: 'A Corte foge', quando: '1808', onde: 'Do Tejo à Guanabara', titulo: ['O rei muda', 'de continente'], luz: 'dia', chao: 'mar', fundo: 'costa', som: ['mar', 'sino', 'multidao'],
      texto: 'Napoleão invade Portugal e a Corte inteira embarca para o Brasil. Nunca tinha acontecido: a metrópole se instala dentro da própria colônia. Nos navios vêm nobres, arquivos, livros e o tesouro. Ao chegar, dom João abre os portos às nações amigas. O pacto colonial, na prática, acaba ali.',
      gancho: 'Uma colônia com biblioteca, banco e rei', camera: { ang: 16, alt: 20, dist: 17, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Frota real', em: [-1.4, 3, 2.2], nota: 'A transferência evita que o rei caia nas mãos de Napoleão e salva a Coroa, com apoio naval inglês.' }, { t: 'Rio de Janeiro', em: [2.6, 2.6, -3.4], nota: 'Uma cidade colonial vira sede do império português quase de um dia para o outro.' }, { t: 'Navio inglês', em: [5, 1.9, 1.6], nota: 'Com os portos abertos, a Inglaterra vende direto. Era o mercado sem intermediário que ela queria.' }],
      cena: k => {
        for (const [x, z, s, v] of [[-1.4, 2.2, 1.7, 0], [-4, 3.6, 1.2, .3], [-3.8, .6, 1.1, .6], [.8, 4.4, 1, .8]] as const) k.vivo(() => { k.caravela(s, null); k.em([-.66 * s, 1.5 * s, 0], () => k.haste([0, 0, 0], [TINTA.branco], .5, .4)); }, (g, t, p) => { g.position.set(x + p * 1.3, Math.sin(t + v * 9) * .05, z); g.rotation.z = Math.sin(t * .8 + v * 5) * .02; }); k.vivo(() => { k.caravela(1.1, null); k.em([-.7, 1.6, 0], () => k.haste([0, 0, 0], ['#3f6c94', '#a8332c'], .5, .4)); }, (g, t) => { g.position.set(5, Math.sin(t * .9) * .05, 1.4); g.rotation.y = Math.PI - .3; });
        k.bloco('#c9b184', [1.6, -.4, -4], [12, .7, 3.6]); k.em([1.6, .3, 0], () => { k.rua(7, -3.4, { x: .2 }); k.palacio([-4.4, 0, -3.2], { w: 2.6, cor: '#f0e4c6', teto: TINTA.telha, esc: .9 }); }); k.morro('#6f8f5a', [-1, .2, -7], 2.4, 3.4); k.morro('#5f7f4e', [6, .2, -6.6], 1.6, 4.4); k.morro('#7a9a62', [3, .2, -7.4], 2.6, 2.4);
        k.em([.6, .3, -2.6], () => { k.multidao(16, [0, 0], [6, .7], { cores: ['#7a2b33', '#3f5870', '#efe4cb', '#c98a2e'], olhar: [-1, 6], braco: 'alto' }); k.canhao([3.8, 0, 0], .1, 1); }); k.vivo(() => k.canoa(1.1, TINTA.madeira, 3, { cor: '#7a2b33', chapeu: 'tricornio' }), (g, t, p) => g.position.set(-.4 + p * 1.4, .02 + Math.sin(t * 1.4) * .03, .8 - p * 2)); k.fumaca([4.4, .9, -2.2], '#efe6d6', 1, 4);
      },
    },
    {
      trilho: 'Sede do império', quando: '1808–1815', onde: 'Rio de Janeiro', titulo: ['A colônia', 'ganha Estado'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'maquinas', 'passaros'],
      texto: 'Surgem o Banco do Brasil, a Biblioteca Real, a Academia Militar e a imprensa oficial, coisas que uma colônia não podia ter. Em 1815, o Brasil vira Reino Unido a Portugal e Algarves, igual à metrópole no direito. Quando a independência chegar, boa parte do Estado já estará montada no Rio.',
      gancho: '', camera: { ang: -16, alt: 23, dist: 17 },
      rotulos: [{ t: 'Imprensa', em: [-3.8, 1.9, .8], nota: 'Antes proibida na colônia. Começa como voz oficial, mas abre caminho para os jornais da independência.' }, { t: 'Biblioteca Real', em: [0, 2.8, -2.4], nota: 'Os livros atravessaram o oceano. Deram origem à atual Biblioteca Nacional.' }, { t: 'Banco do Brasil', em: [4.2, 2, -.8], nota: 'Emite dinheiro e financia a Corte. É peça de Estado, e não de fazenda.' }],
      cena: k => {
        k.palacio([0, 0, -3], { w: 4.6, cor: '#f0e4c6', cupula: true, luz: true, esc: 1.15 }); k.em([4.6, 0, -1.4], () => { k.palacio([0, 0, 0], { w: 2.4, cor: '#d9c7a2', esc: .95 }); k.moedas([-.6, .1, 1.4], 8); k.moedas([-.2, .1, 1.5], 5); k.caixas(3, [.6, 1.4], .3); }, -.5);
        k.em([-4, 0, .2], () => { for (const [i, j] of [[-1.1, -.8], [1.1, -.8], [-1.1, .9], [1.1, .9]] as const) k.cilindro(TINTA.madeira, [i, 0, j], .05, 2); k.telhado(TINTA.telha, [0, 2, 0], 2.6, .5, 2.2); k.prensa([0, 0, 0], .95); k.pessoa([.75, 0, .6], { cor: '#5b4636', rot: -2 }); for (let i = 0; i < 5; i++) k.vivo(() => k.bloco(TINTA.papel, [0, 0, 0], [.32, .012, .24]), (g, t) => { const u = (t * .12 + i / 5) % 1; g.position.set(.5 + u * 3, 1 + Math.sin(u * 3.1) * 1.6, .6 + u * 1.6); g.rotation.set(u * 5, u * 3, 0); g.scale.setScalar(Math.sin(u * Math.PI) + .01); }); }, .4);
        k.marcha(8, [-2.2, 0, 3.8], [3.6, 0, 2.6], { cor: '#3f5870', calca: '#efe4cb', chapeu: 'quepe', mao: 'fuzil' }); k.percurso(() => { k.em([-.9, 0, 0], () => { k.bloco('#7a2b33', [0, .26, 0], [.7, .5, .5]); k.bloco(TINTA.ouro, [0, .76, 0], [.76, .05, .56]); for (const x of [-.28, .28]) for (const s of [-.28, .28]) k.anel(TINTA.madeira, [x, .18, s], .16, .025, [0, 0, 0]); }); k.cavalo('#efe6d6'); }, [[-5, 0, 2.2], [0, 0, 1], [5, 0, 1.8]], { ate: .95 });
        k.pessoa([.2, .16, -.9], { cor: '#7a2b33', chapeu: 'coroa', calca: '#efe4cb', esc: 1.35 }); k.pessoa([-.5, .16, -.9], { cor: '#e8dcc4', saia: '#c98a9a', chapeu: 'coroa', esc: 1.25 }); k.bloco('#a8433a', [0, 0, -.6], [1.6, .16, 1.4]); k.multidao(12, [-.2, 1.9], [4.4, .8], { cores: ['#3f3a52', '#7a5a3a', '#c98a9a', '#4b6a7a'], olhar: [0, -1] }); k.fonte([2.4, 0, .6], .7); for (const x of [-2.2, 2.4]) k.lampiao([x, 0, -1.4], 1.7); k.palmeira([5.8, 0, 2.4], 1.8); k.palmeira([-5.8, 0, 3], 1.6);
      },
    },
  ],
};

export const independencia: Narrativa = {
  id: 'summary-historia-a-independencia-do-brasil', materia: 'historia', nome: 'Romper sem mudar tudo',
  fecho: 'A independência rompeu o laço político com Portugal, com guerra em várias províncias. A escravidão, o latifúndio e a dinastia de Bragança continuaram de pé.',
  atos: [
    {
      trilho: 'Cortes de Lisboa', quando: '1820–1821', onde: 'Lisboa', titulo: ['Tragam o rei', 'de volta'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'A Revolução Liberal do Porto exige o retorno do rei, e dom João VI volta em 1821. Em Lisboa, as Cortes querem mais: que o Brasil perca o que ganhou desde 1808 e volte a obedecer. O filho do rei, dom Pedro, ficou no Rio como regente. Também a ele chega a ordem de voltar.',
      gancho: 'A ordem atravessa o oceano', camera: { ang: 14, alt: 23, dist: 15.5, alvo: [0, 1, -.2] },
      rotulos: [{ t: 'Deputados', em: [0, 2.2, -2.6], nota: 'Liberais em Portugal, recolonizadores quanto ao Brasil. As duas posições conviviam na mesma sala.' }, { t: 'Dom João VI', em: [-1.4, 1.7, .8], nota: 'Volta pressionado e deixa o filho no Rio. A família real passa a ter um pé em cada continente.' }, { t: 'Ordem ao príncipe', em: [1.8, 1.3, .8], nota: 'Exige o retorno de dom Pedro. Sem ele, o Rio deixaria de ser centro de decisão.' }],
      cena: k => {
        k.plenario([0, 0, .4], { filas: 4, r: 2.6, cores: ['#2f3338', '#3f3a52', '#4b3a2c', '#5b4636'], cor: '#6b4128' }); k.palanque([1.8, 0, .5], 1.3, '#7a4f31', '#7a2b33'); k.pessoa([1.8, 0, -.1], { cor: '#2f3338', braco: 'alto', esc: 1.25 }); k.vivo(() => { k.bloco(TINTA.papel, [0, 0, 0], [.6, .4, .012]); k.esfera('#a8332c', [.2, .08, .02], .05, [1, 1, .4], 0); }, (g, t) => { g.position.set(1.85, .95 + Math.sin(t * 1.4) * .05, 1); g.rotation.y = Math.sin(t * .6) * .3; });
        k.bloco('#7a2b33', [-1.5, 0, .4], [1.6, .12, 1.5]); k.trono([-1.5, .12, .1], 0, .9); k.pessoa([-1.4, .12, .75], { pele: '#e0b08a', cor: '#3f5870', chapeu: 'coroa', calca: '#efe4cb', esc: 1.35 }); for (const x of [-3, 3.4]) k.pessoa([x, 0, 1.4], { cor: '#7a2b33', chapeu: 'tricornio', mao: 'lanca', esc: 1.2 }); k.estandarte([-3.6, 0, -.8], TINTA.branco, 2.8, '#3f6c94'); k.estandarte([3.9, 0, -.8], TINTA.branco, 2.8, '#3f6c94'); k.bancos(2, [0, 3.4], 4, .7, { cor: '#4b3a2c' });
      },
    },
    {
      trilho: 'Fico', quando: 'Janeiro de 1822', onde: 'Rio de Janeiro', titulo: ['“Diga ao povo', 'que fico”'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino'],
      texto: 'Dom Pedro recusa a ordem. O Dia do Fico rompe, na política, o que ainda faltava romper no papel. Atrás da varanda há interesses bem concretos: proprietários rurais e comerciantes enriqueceram com os portos abertos e temem perder tudo se o Brasil voltar a ser colônia. Eles apostam no príncipe.',
      gancho: 'Do gesto à proclamação, oito meses', camera: { ang: -14, alt: 18, dist: 15, alvo: [0, 1.5, 0] },
      rotulos: [{ t: 'Dom Pedro', em: [0, 3, -1.9], nota: 'Herdeiro português que lidera a separação do Brasil. A ruptura vem de dentro da própria dinastia.' }, { t: 'Povo na praça', em: [-1.4, 1.2, 1.6], nota: 'Houve petições e apoio nas ruas, mas o arranjo final foi decidido por poucos.' }, { t: 'Elites econômicas', em: [3.6, 1.4, .4], nota: 'Defendem o comércio livre conquistado em 1808. É esse interesse que dá força ao Fico.' }],
      cena: k => {
        k.palacio([0, 0, -3], { w: 6.4, cor: '#f3ead2', teto: TINTA.telha, luz: true, esc: 1.35 }); k.bloco('#e6d6b8', [0, 1.55, -1.75], [2.2, .1, .8]); for (let i = 0; i < 9; i++) k.cilindro('#f7f3ea', [-1 + i * .25, 1.65, -1.38], .03, .3); k.bloco('#f7f3ea', [0, 1.95, -1.38], [2.2, .05, .08]); k.bloco('#a8332c', [0, 1.3, -1.33], [1.2, .6, .02]);
        k.vivo(() => k.pessoa([0, 0, 0], { pele: '#e0b08a', cor: '#3f5870', calca: '#efe4cb', braco: 'alto', esc: 1.4 }), (g, t) => { g.position.set(0, 1.65, -1.7); g.rotation.y = Math.sin(t * .7) * .35; }); for (const x of [-.7, .7]) k.pessoa([x, 1.65, -1.85], { cor: '#7a2b33', esc: 1.2 }); k.haste([-3.6, 0, -1.4], [TINTA.branco], 3, .8); k.haste([3.6, 0, -1.4], [TINTA.branco], 3, .8);
        k.multidao(34, [-1.4, 1.6], [6, 2.8], { cores: ['#efe4cb', '#7a5a3a', '#4b6a7a', '#c98a2e', '#8c4a3f'], olhar: [0, -3], braco: 'alto' }); k.multidao(7, [3.9, .5], [1.6, 1.2], { cores: ['#2f3338', '#3f3a52', '#5b3a34'], chapeu: 'cartola', olhar: [0, -3] }); k.percurso(() => k.carroca('#a98a5a'), [[-7, 0, 4.2], [7, 0, 4]], { laco: 26 }); k.pessoa([4.9, 0, 2.4], { ...ESCRAVIZADO, mao: 'saco' }); k.pessoa([5.3, 0, 2.8], { ...ESCRAVIZADO, mao: 'saco' }); k.sacos(5, [5.4, 1.4], .4, '#b98d5c'); k.palmeira([-5.4, 0, -.6], 2); k.cair('papel', 26, 4);
      },
    },
    {
      trilho: 'Ipiranga', quando: '7 de setembro de 1822', onde: 'Às margens do Ipiranga', titulo: ['O dia', 'que virou data'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: 'Em viagem por São Paulo, dom Pedro recebe novas exigências de Lisboa e declara a separação. É um pequeno grupo em viagem, montado para uma estrada ruim, longe da cena grandiosa que as pinturas criaram depois. O dia vira símbolo. A independência, porém, ainda precisa ser aceita pelas províncias.',
      gancho: 'Nem todas aceitam sem luta', camera: { ang: 22, alt: 18, dist: 14, alvo: [0, .9, .3] },
      rotulos: [{ t: 'Dom Pedro', em: [0, 1.7, .2], nota: 'Proclama a independência e se torna imperador. O país nasce monarquia, com um Bragança no trono.' }, { t: 'O mensageiro', em: [2.4, 1.5, 1.6], nota: 'As cartas trazem as ordens das Cortes e os conselhos do Rio. A decisão responde a elas.' }, { t: 'Riacho', em: [-3.4, .7, 3.2], nota: 'Um córrego modesto na estrada entre Santos e São Paulo. O nome cresceu mais do que a água.' }],
      cena: k => {
        k.agua([-1, .02, 3.6], 13, .9, false, '#7fa9a4', .14); k.em([0, 0, .2], () => { k.vivo(() => { k.cavalo('#7a5a3e', { pele: '#e0b08a', cor: '#3f5870', calca: '#efe4cb', chapeu: 'tricornio', mao: 'espada', braco: 'alto' }); }, (g, t) => { g.scale.setScalar(1.35); g.rotation.z = Math.max(0, Math.sin(t * .8)) * .06; }); });
        for (let i = 0; i < 9; i++) k.em([-2.8 - (i % 3) * .95, 0, -1.2 + Math.floor(i / 3) * .95], () => k.vivo(() => k.cavalo(['#5b3d2a', '#8a6a4a', '#3d2c22'][i % 3], { cor: '#e8dcc4', calca: '#3f5870', chapeu: 'quepe', mao: i % 2 ? 'espada' : undefined, braco: 'alto' }), (g, t) => { g.rotation.z = Math.sin(t * .9 + i) * .02; }), .15); k.vivo(() => k.cavalo('#a97a4c', { cor: '#7a5a3a', chapeu: 'palha' }), (g, t, p) => { g.position.set(6.4 - trecho(p, 0, .5) * 4, Math.abs(Math.sin(t * 6)) * .06 * (p < .5 ? 1 : 0), 1.6); g.rotation.y = Math.PI; }); k.bloco(TINTA.papel, [1.2, .9, .9], [.3, .2, .012], [0, .5, .2]);
        k.casa([3.8, 0, -3], { esc: 1.7, parede: '#efe4cb' }); k.pessoa([2.8, 0, -1.6], { cor: '#c98a2e', saia: '#7a5a3a', chapeu: 'lenco' }); k.percurso(() => { k.em([0, 0, 0], () => k.boi()); k.em([-.95, 0, 0], () => k.boi('#8a5a3c')); }, [[5.6, 0, -.6], [1.8, 0, -1]], { ate: 1 }); k.pessoa([4.6, 0, .2], { cor: '#5b4a34', chapeu: 'palha', mao: 'lanca', rot: -1.4 }); k.bosque(8, [-4.6, -3.8], 1.8); k.cerca([1.6, -4.4], [6, -4.2], false); k.pedras(9, [-1, 3.3], 3);
      },
    },
    {
      trilho: 'Guerra na Bahia', quando: 'Até 2 de julho de 1823', onde: 'Salvador', titulo: ['A independência', 'também teve guerra'], luz: 'guerra', chao: 'grama', fundo: 'costa', som: ['artilharia', 'tambor', 'fogo'],
      texto: 'Na Bahia, no Maranhão, no Pará e no Piauí, tropas portuguesas resistem por meses. Salvador só é libertada em 2 de julho de 1823, depois de combates com soldados e voluntários civis, entre eles muita gente negra e mestiça. A ideia de uma independência pacífica apagou essa participação por muito tempo.',
      gancho: 'Portugal saiu. O que ficou no lugar?', camera: { ang: -26, alt: 21, dist: 16 },
      rotulos: [{ t: 'Voluntários', em: [-2.2, 1.4, 1.8], nota: 'Gente comum pegou em armas. Só há pouco a historiografia reconhece melhor a participação negra e mestiça.' }, { t: 'Tropas portuguesas', em: [3.4, 1.8, -1], nota: 'Controlavam Salvador e tinham apoio por mar. Por isso o cerco à cidade durou meses.' }, { t: 'Embarque', em: [4.6, 1.8, 4.2], nota: 'Em 2 de julho os portugueses deixam a cidade. A data é até hoje a grande festa cívica da Bahia.' }],
      cena: k => {
        k.agua([0, .03, 5.6], 13, 3.2); k.forte([3.8, 0, -1.8], 1.3); k.haste([3.8, 1, -1.8], [TINTA.branco], 1.5, .7); k.multidao(8, [2.4, .5], [1, 2.6], { cor: '#3f5870', calca: '#efe4cb', chapeu: 'quepe', mao: 'fuzil', olhar: [-4, 1] });
        k.marcha(16, [-5.4, 0, 1.8], [-1, 0, 1], { cor: '#efe4cb', pele: '#5e3b28', chapeu: 'palha', mao: 'fuzil', colunas: 4, ate: .8 }); k.marcha(6, [-5.6, 0, 3.4], [-1.4, 0, 2.6], { cor: '#4f7f58', calca: '#efe4cb', chapeu: 'quepe', mao: 'fuzil', colunas: 2, ate: .8 }); k.haste([-2.6, 0, .6], ['#4f7f58', '#d9a441'], 2.1, .8); k.pessoa([-2, 0, 2.2], { cor: '#8c4a3f', saia: '#5b4a34', pele: '#5e3b28', mao: 'espada', braco: 'alto', esc: 1.15, rot: 1.4 });
        k.explosao([1, .2, .4], .7, .1); k.explosao([.2, .2, -1.6], .6, .5); k.explosao([2.8, 1, -1.2], .5, .75); k.fumaca([.6, .2, -.6], '#8f8378', 1.6, 6); k.canhao([-1.6, 0, -.6], 1.5, 1.2); k.canhao([-1.8, 0, .4], 1.5, 1.2); k.barricada([-.4, 0, 1.9], 2, 1.4);
        k.vivo(() => k.caravela(1.3, null), (g, t, p) => { g.position.set(4 + trecho(p, .5, 1) * 2.4, .04 + Math.sin(t) * .03, 5); }); k.casario(5, [-1.6, -3.6], 1.6, { luz: true }); k.igreja([-4.2, 0, -3.4], .95); k.palmeira([-6, 0, -1], 1.8); k.palmeira([6, 0, 1.6], 1.6);
      },
    },
    {
      trilho: 'O que continua', quando: 'Depois de 1822', onde: 'Império do Brasil', titulo: ['Nova bandeira,', 'velha estrutura'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'sino', 'passaros'],
      texto: 'Há um novo país, com bandeira e imperador. Na lavoura, nada mudou: a escravidão só acaba em 1888, mais de seis décadas depois. A terra continua concentrada, como nas sesmarias. E, enquanto os vizinhos viram repúblicas, o Brasil segue monarquia com a mesma dinastia. Ruptura política, continuidade social.',
      gancho: '', camera: { ang: 18, alt: 24, dist: 16.5 },
      rotulos: [{ t: 'A coroa', em: [-3.2, 2.6, -1.4], nota: 'Dom Pedro I é um Bragança. A forma de governo garante continuidade em vez de recomeço.' }, { t: 'A lavoura', em: [2.4, 1.1, 2.2], nota: 'O trabalho escravizado sustenta a economia antes e depois de 1822. A liberdade política não chegou aqui.' }, { t: 'A cerca', em: [.2, 1.1, .1], nota: 'Nenhuma terra foi redistribuída. O latifúndio colonial atravessa a independência intacto.' }],
      cena: k => {
        k.em([-3.4, 0, -2], () => { k.bloco('#d9c7a2', [0, 0, 0], [3.4, .3, 2.6]); k.trono([0, .3, -.3], 0, 1.1, '#4f7f58'); k.pessoa([0, .42, .35], { cor: '#4f7f58', chapeu: 'coroa', calca: '#efe4cb', esc: 1.4, braco: 'alto' }); for (const s of [-1.2, 1.2]) k.pessoa([s, .3, .4], { cor: '#3f3a52', chapeu: 'cartola', esc: 1.1 }); }, .3); k.em([-5.2, 0, -1], () => { k.afundar(() => k.haste([0, 0, 0], [TINTA.branco], 2, .9), .05, .35); k.surgir(() => k.haste([0, 0, .1], ['#4f7f58', '#d9a441', '#4f7f58'], 3, 1.1), .35, .7); });
        k.cerca([-1.6, .4], [6.4, -.6], false, .7); k.cerca([-1.6, .4], [-1.6, 5.4], false, .7); k.lavoura('cana', [2.6, 3], 17, 9, .36); for (let i = 0; i < 9; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...ESCRAVIZADO, mao: 'enxada', chapeu: i % 3 ? undefined : 'lenco', rot: Math.PI }), (g, t) => { g.position.set(-.8 + (i % 5) * 1.35, 0, 1 + Math.floor(i / 5) * 2.2); g.rotation.x = Math.max(0, Math.sin(t * 2.2 + i)) * .16; });
        k.vivo(() => k.cavalo('#3d2c22', { cor: '#efe4cb', chapeu: 'palha' }), (g, t) => g.position.set(1.6 + Math.sin(t * .15) * 2.4, 0, .3)); k.palacio([3.6, 0, -2.6], { w: 3, cor: '#f2ead8', teto: TINTA.telha }); k.percurso(() => k.carroca('#8fae4e'), [[5.8, 0, 4.9], [-1, 0, 5]], { laco: 28 }); k.bosque(5, [0, -4.4], 1.4); k.palmeira([5.9, 0, -2], 1.9);
      },
    },
  ],
};
