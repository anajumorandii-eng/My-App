import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const INDIGENA = { cor: '#a8643f', calca: '#a8643f', pele: '#a8643f' } as const;
const ANDINO = { cor: '#a8433a', calca: '#d9cbb0', pele: '#a8643f' } as const;
const ESCRAVIZADO = { cor: '#e4d8bf', calca: '#cbbd9f', pele: '#4d3125' } as const;
const ESPANHOL = { pele: '#e0b08a', cor: '#5b5f66', calca: '#7a2b33', chapeu: 'elmo', barba: true } as const;
const ESPANHA = ['#a8332c', '#e3b83a', '#a8332c'];
const CAMPONES = ['#8a6a4a', '#6b7352', '#7a5a3a', '#8c7a5a'];

export const primeiraGlobalizacao: Narrativa = {
  id: 'summary-historia-a-primeira-globalizacao', materia: 'historia', nome: 'O mundo se conecta, à força',
  fecho: 'A primeira conexão global juntou técnica, comércio e fé, espalhou batata, trigo e cavalo pelo planeta e cobrou o preço em epidemia, conquista e trabalho forçado. Troca não quer dizer troca justa.',
  atos: [
    {
      trilho: 'Por que partir', quando: 'Século XV', onde: 'Península Ibérica', titulo: ['Vento contra,', 'lucro à frente'], luz: 'dia', chao: 'mar', fundo: 'costa', som: ['mar', 'multidao', 'sino'],
      texto: 'Especiarias da Ásia chegam à Europa caras, encarecidas por intermediários árabes e italianos. Portugal e Espanha querem outra rota. Têm a caravela, que avança mesmo com vento contrário, a bússola e o astrolábio. E têm um impulso herdado da Reconquista: expandir a cristandade para além do mar.',
      gancho: 'Para que lado fica a Índia?', camera: { ang: 18, alt: 21, dist: 15, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Caravela', em: [3.6, 2.8, 2.6], nota: 'Navega contra o vento. Foi essa capacidade técnica que tornou possíveis as viagens longas de volta.' }, { t: 'Especiarias', em: [-3.2, 1.4, .4], nota: 'Vinham da Ásia por rotas controladas por intermediários. Cada mão no caminho aumentava o preço.' }, { t: 'Instrumentos', em: [.2, 1.5, .4], nota: 'Bússola dá a direção, astrolábio ajuda na latitude. Sem eles, o alto-mar era aposta.' }],
      cena: k => {
        k.porto([-.8, -.7], 10, { fundo: 3.8 }); k.mercado(2, [-3.4, -.6], { cargas: ['grao', 'fruta'] }); k.sacos(6, [-3.2, .6], .5, '#c98a2e'); k.barris(5, [-1.8, -1.2], .6); k.mesa([.2, .1, 0], 1.7, .8, { papeis: 2, h: .5 });
        k.em([-.2, .62, .05], () => { k.cilindro(TINTA.ouro, [0, 0, 0], .17, .04, .17, 24); k.girar(() => k.bloco('#a8332c', [0, .045, 0], [.26, .01, .03]), [0, 0, 0], .5); }); k.vivo(() => { k.anel(TINTA.ouro, [0, 0, 0], .2, .02, [0, 0, 0]); k.viga(TINTA.ouro, [-.18, 0, 0], [.18, 0, 0], .012); k.viga(TINTA.ouro, [0, -.18, 0], [0, .18, 0], .012); }, (g, t) => { g.position.set(.6, .9, .05); g.rotation.set(0, Math.sin(t * .6) * .6, 0); });
        for (const [x, c] of [[-.2, '#7a2b33'], [.7, '#3f5870']] as const) k.pessoa([x, .1, -.6], { ...RETRATO, cor: c, chapeu: 'boina', barba: true, esc: 1.25 }); k.pessoa([1.5, .1, -.2], { ...RETRATO, tunica: true, cor: '#efe4cb', mao: 'cruz', rot: -.6, esc: 1.2 });
        for (let i = 0; i < 4; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: CAMPONES[i], mao: 'saco', rot: Math.PI / 2 }), (g, t) => { const u = (t * .07 + i / 4) % 1; g.position.set(-2.6 + u * 5.4, .1, .75); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 10) + .001); });
        k.vivo(() => k.caravela(1.6), (g, t) => { g.position.set(4.8, Math.sin(t * .8) * .05, 2.4); g.rotation.z = Math.sin(t * .6) * .015; }); k.vivo(() => k.caravela(1.1), (g, t) => { g.position.set(-4.6, Math.sin(t * .9 + 1) * .05, 4.4); g.rotation.y = .3; }); k.rua(7, -3.8, { x: -1 }); k.torre([5.4, 0, -1.6], 2.8, .7, '#d8c8a4');
      },
    },
    {
      trilho: 'Duas rotas', quando: '1492 e 1498', onde: 'Atlântico e Índico', titulo: ['Um contorna,', 'o outro atravessa'], luz: 'tarde', chao: 'mapa',
      texto: 'Portugal contorna a África, passo a passo, até Vasco da Gama chegar à Índia em 1498. A Espanha banca o plano de Colombo: ir ao Oriente pelo Ocidente. Em 1492, ele encontra um continente no meio do caminho, e não era a Índia. O erro terá consequências muito maiores que o lucro esperado.',
      gancho: 'O que os navios levam e trazem?', camera: { ang: 4, alt: 52, dist: 16.5, alvo: [.8, .2, .2] },
      rotulos: [{ t: 'Rota de Colombo', em: [-2.6, 1.4, -1.8], nota: 'Patrocinada pela Espanha em 1492. Alcança a América tentando chegar às Índias.' }, { t: 'Rota de Vasco da Gama', em: [1.8, 1.3, 1.9], nota: 'Contorna a África e chega à Índia em 1498. Dá a Portugal um caminho marítimo próprio.' }, { t: 'Índia', em: [4.6, 1.4, -1], nota: 'O objetivo dos dois: especiarias sem intermediários árabes e italianos.' }],
      cena: k => {
        k.mapa({ oeste: -100, leste: 95, sul: -42, norte: 56, largura: 13, terra: '#c9b788', destaque: [{ paises: ['Portugal'], cor: '#3f8a5c', alto: .34 }, { paises: ['Spain'], cor: '#a8332c', alto: .34 }, { paises: ['India'], cor: '#d9a441', alto: .3 }] });
        const es = k.geo(-7, 37), am = k.geo(-75, 23), pt = k.geo(-10, 38), cb = k.geo(-22, 8), bo = k.geo(16, -37), mo = k.geo(44, -8), ind = k.geo(74, 11); const y = (p: readonly number[]): [number, number, number] => [p[0], .3, p[2]];
        k.rota('#a8332c', y(es), y(am), { alto: .25, de: .05, ate: .5 }); k.rota('#3f8a5c', y(pt), y(cb), { alto: .1, de: .15, ate: .35 }); k.rota('#3f8a5c', y(cb), y(bo), { alto: .15, de: .35, ate: .6 }); k.rota('#3f8a5c', y(bo), y(mo), { alto: .15, de: .6, ate: .78 }); k.rota('#3f8a5c', y(mo), y(ind), { alto: .15, de: .78, ate: .95 });
        k.percurso(() => k.caravela(.55), [y(es), [(es[0] + am[0]) / 2, .12, es[2] + .5], [am[0] + .5, .12, am[2]]].map(p => [p[0], .12, p[2]] as [number, number, number]), { ate: .5 }); k.percurso(() => k.caravela(.55), [pt, cb, bo, mo, ind].map(p => [p[0], .12, p[2]] as [number, number, number]), { de: .15, ate: .95 });
        k.em([ind[0] + .3, .3, ind[2] - .5], () => { k.templo([0, 0, 0], { esc: .4 } as never); k.sacos(4, [.4, .5], .25, '#c98a2e'); }); k.em([am[0] - .3, .2, am[2] + .6], () => k.palmeira([0, 0, 0], .7));
      },
    },
    {
      trilho: 'Intercâmbio', quando: 'Depois de 1492', onde: 'Os dois lados do Atlântico', titulo: ['O prato do mundo', 'muda'], luz: 'dia', chao: 'areia', fundo: 'costa', som: ['mar', 'multidao', 'passaros'],
      texto: 'O historiador Alfred Crosby deu nome a isso: intercâmbio colombiano. Da América saem batata, milho, tomate e cacau. Para cá vêm trigo, cana, cavalo e boi, que não existiam no continente. Em poucas gerações, a comida e a paisagem mudam em escala mundial. Nunca tinha havido troca biológica desse tamanho.',
      gancho: 'E o que viajou sem ninguém ver?', camera: { ang: -4, alt: 24, dist: 15.5, alvo: [0, .7, .2] },
      rotulos: [{ t: 'Da América', em: [-3.2, 1.4, 1], nota: 'Batata, milho, tomate e cacau. Cultivos criados por povos indígenas viram base alimentar pelo mundo.' }, { t: 'Para a América', em: [3.2, 1.6, 1], nota: 'Trigo, cana-de-açúcar, cavalos e bois. A criação e a monocultura transformam o território.' }, { t: 'Os navios', em: [0, 2.7, 4.4], nota: 'Ligam continentes que estavam separados. Com carga e gente, viajam também doenças.' }],
      cena: k => {
        k.agua([0, .03, 5], 15, 3.4); k.vivo(() => k.caravela(1.25), (g, t) => { g.position.set(Math.sin(t * .15) * 1.2, Math.sin(t) * .04, 5.2); });
        k.em([-3.2, 0, .6], () => { k.lavoura('milho', [-.8, -1.6], 6, 3, .3); for (const [x, c, r] of [[-1.2, '#b08a5a', .11], [-.4, '#c43a2c', .1], [.4, '#6b3a22', .12], [1.2, '#e3b83a', .08]] as const) k.em([x, 0, .5], () => { k.bloco(TINTA.madeira, [0, 0, 0], [.66, .26, .56]); for (let i = 0; i < 10; i++) k.com('liso', () => k.esfera(c, [k.sorte(-.24, .24), .29 + k.sorte(0, .07), k.sorte(-.18, .18)], r, c === '#e3b83a' ? [.8, 2, .8] : [1.15, .9, 1], 2)); }); for (const x of [-1, .1, 1]) k.pessoa([x, 0, -.3], { ...INDIGENA, esc: 1.2 }); k.oca([-1.4, 0, -3.6], 1.3); });
        k.em([3.2, 0, .6], () => { k.lavoura('cana', [1, -1.8], 6, 4, .3); k.em([-.6, 0, .4], () => k.cavalo('#5b3d2a'), .3); k.em([1, 0, .7], () => k.boi('#8a5a3c'), -.4); k.em([1.7, 0, -.4], () => k.boi(), .5); k.sacos(5, [-1.4, -.6], .4, '#d9b566'); k.pessoa([-.4, 0, -.7], { ...RETRATO, cor: '#7a2b33', chapeu: 'palha', esc: 1.2 }); k.casa([-.6, 0, -3.4], { esc: 1.3 }); });
        k.rota('#5f8a4a', [-2, .6, 1.4], [1.8, .6, 4.4], { alto: 1.4, de: .1, ate: .6 }); k.rota('#c98a2e', [2, .6, 1.4], [-1.8, .6, 4.4], { alto: 1.4, de: .3, ate: .8 }); k.palmeira([-5.8, 0, 1.8], 2); k.palmeira([5.9, 0, 2], 1.9);
      },
    },
    {
      trilho: 'O colapso', quando: 'Séculos XVI e XVII', onde: 'Povos da América', titulo: ['A doença não', 'veio sozinha'], luz: 'noite', chao: 'mata', fundo: 'floresta', som: ['mata', 'vento', 'fogo'],
      texto: 'Varíola, sarampo e gripe atingem povos sem imunidade prévia. O colapso demográfico é imenso, mas varia de região para região. E a epidemia não explica tudo: guerra, fome, deslocamento e trabalho forçado se somam a ela. Cuidado com respostas que dão uma porcentagem única ou uma causa só.',
      gancho: 'Quem lucra com esse sistema?', camera: { ang: 16, alt: 20, dist: 14, alvo: [0, .7, .2] },
      rotulos: [{ t: 'A aldeia', em: [-2.4, 1.8, -1.6], nota: 'O impacto variou no tempo e no espaço. Não há um número único que sirva para toda a América.' }, { t: 'Os que cuidam', em: [0, 1.2, 1], nota: 'A doença desorganiza a roça, a família e a defesa. Uma crise puxa a outra.' }, { t: 'Os que partem', em: [3.6, 1.3, 1.6], nota: 'Guerra, deslocamento e trabalho compulsório agravam a mortalidade. As causas se combinam.' }],
      cena: k => {
        k.oca([-2.6, 0, -1.8], 1.5); k.oca([.6, 0, -2.8], 1.4); k.oca([3.4, 0, -2], 1.2); k.fogo([0, 0, .2], .3); for (const [x, z, r] of [[-1.2, 1, 1], [-.4, 1.7, 2], [.9, 1.3, 3.6], [1.2, .3, 4.4]] as const) k.pessoa([x, 0, z], { ...INDIGENA, sentada: true, rot: r }); for (const [x, z] of [[-1.9, .2], [-2.8, 1.1], [1.9, -.6]] as const) k.em([x, .05, z], () => { k.com('palha', () => k.bloco('#b08a4e', [0, 0, 0], [.95, .05, .4])); k.com('pano', () => k.esfera('#8c5a44', [0, .1, 0], .2, [2, .5, .9], 2)); }, .4);
        k.pessoa([-1.6, 0, .7], { ...INDIGENA, saia: '#a8834c', cabelo: 'longo', rot: -2.2 }); k.marcha(8, [1.6, 0, 1.8], [6, 0, 2.8], { ...INDIGENA, mao: 'saco', colunas: 1, passo: .6, de: .1, ate: 1 }); k.fumaca([0, .4, .2], '#8d8880', 1, 5); k.jarro([-3.8, 0, .4], 1.1, '#a5613c'); k.jarro([-4.1, 0, .8], .9, '#a5613c'); k.bosque(6, [-5.6, -3.4], 1.4);
      },
    },
    {
      trilho: 'Mercantilismo', quando: 'Séculos XVI a XVIII', onde: 'Metrópole e colônia', titulo: ['Riqueza', 'num cofre só'], luz: 'tarde', chao: 'mar', fundo: 'costa', som: ['mar', 'maquinas', 'sino'],
      texto: 'Para o mercantilismo, rico é o reino que acumula ouro e prata, e o ganho de um é a perda do outro. A colônia existe para vender barato e comprar caro, só da metrópole: é o pacto colonial. Quem sustenta a conta é o trabalho compulsório. A escravização indígena e o tráfico de africanos coexistem, com pesos diferentes em cada lugar e época.',
      gancho: '', camera: { ang: -6, alt: 24, dist: 16, alvo: [0, .7, 0] },
      rotulos: [{ t: 'A metrópole', em: [-3.8, 2.4, -.8], nota: 'Compra matéria-prima barata, vende manufatura com exclusividade e acumula metal.' }, { t: 'A colônia', em: [3.8, 1.9, -.8], nota: 'Plantation e mineração voltadas para fora. A balança comercial precisa favorecer a metrópole.' }, { t: 'Trabalho compulsório', em: [3.4, 1.2, 1.4], nota: 'Pessoas indígenas e africanas escravizadas. As duas formas coexistiram, conforme a região e o período.' }],
      cena: k => {
        k.em([-4, 0, -.8], () => { k.com('terra', () => k.bloco('#b59a6c', [0, -.4, 0], [4, .6, 4.6])); k.em([0, .2, 0], () => { k.palacio([0, 0, -1.2], { w: 3, cor: '#e7d6b4', esc: .9 }); k.bloco('#5a3c26', [.2, 0, .8], [1.1, .42, .7]); for (let i = 0; i < 4; i++) k.moedas([-.15 + (i % 2) * .5, .42, .62 + Math.floor(i / 2) * .3], 5 + i); k.pessoa([-.8, 0, .9], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, esc: 1.2 }); k.pessoa([1.2, 0, .7], { ...RETRATO, cor: '#2f3f5c', chapeu: 'boina', rot: -1, esc: 1.2 }); }); });
        k.em([4, 0, -.6], () => { k.com('terra', () => k.bloco('#b59a6c', [0, -.4, 0], [4.2, .6, 5])); k.em([0, .2, 0], () => { k.lavoura('cana', [.6, -1.2], 8, 5, .32); for (let i = 0; i < 5; i++) k.pessoa([-.8 + i * .55, 0, .6 + (i % 2) * .5], { ...(i % 2 ? INDIGENA : ESCRAVIZADO), mao: i % 2 ? 'saco' : 'enxada', rot: i }); k.sacos(6, [-1.4, 1.6], .45, '#efe4cb'); k.pessoa([-1.5, 0, .2], { ...RETRATO, cor: '#7a5a3a', chapeu: 'palha', mao: 'fuzil', rot: 1.4 }); }); });
        k.percurso(() => k.caravela(1), [[1.4, 0, 3], [-1.6, 0, 3.4]], { laco: 16, balanco: .04 }); k.percurso(() => k.caravela(.9), [[-1.4, 0, 1], [1.4, 0, .6]], { laco: 19, fase: .4, balanco: .04 }); k.rota(TINTA.ouro, [2.2, .8, 0], [-2.2, .9, 0], { alto: 1.7, de: .1, ate: .6 }); k.rota('#3f6c94', [-2.2, .7, -1], [2.2, .7, -1], { alto: 1, de: .4, ate: .85 });
      },
    },
  ],
};

export const absolutismo: Narrativa = {
  id: 'summary-historia-absolutismo', materia: 'historia', nome: 'O rei e seus limites',
  fecho: 'O absolutismo concentrou exército, imposto e corte na mão do rei, com Deus ou com um pacto como justificativa. Mas nenhum rei governou sozinho: negociava, encontrava resistência e nem sempre era obedecido longe do palácio.',
  atos: [
    {
      trilho: 'O exército do rei', quando: 'Séculos XVI a XVIII', onde: 'Europa moderna', titulo: ['O castelo', 'perde a guerra'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['tambor', 'vento', 'multidao'],
      texto: 'Na Idade Média, cada senhor tinha sua tropa. Agora a guerra pede exércitos permanentes, maiores e mais caros, e só um cobrador forte os paga: o rei, com impostos centralizados. O poder militar do nobre local vai perdendo peso. O Estado absolutista cresce onde a autonomia feudal encolhe.',
      gancho: 'Quem mais ganha com isso?', camera: { ang: 20, alt: 20, dist: 16, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Exército permanente', em: [-1.6, 1.5, 1.4], nota: 'Pago pelo Estado, em paz e em guerra. Exige imposto regular e administração central.' }, { t: 'Castelo do senhor', em: [3.6, 3, -2.6], nota: 'O poder militar e econômico local perde relevância diante do novo aparato do Estado.' }, { t: 'Coletor de impostos', em: [-4.6, 1.6, -1.2], nota: 'Sem fisco eficiente não há exército. A centralização começa pela arrecadação.' }],
      cena: k => {
        k.castelo([3.8, 0, -3], 1.2); k.marcha(35, [-7, 0, 1.8], [1.4, 0, 1.2], { cor: '#3f5f9a', calca: '#efe4cb', chapeu: 'tricornio', mao: 'fuzil', colunas: 5, passo: .5, ate: .8 }); for (let i = 0; i < 3; i++) k.canhao([-.4 + i * 1.1, 0, 3.6], .9, 1.3); for (const x of [-2.6, .8]) k.haste([x, 0, .2], ['#3f5f9a', '#efe4cb', '#3f5f9a'], 2.6, .9);
        k.vivo(() => k.cavalo('#efe6d6', { ...RETRATO, cor: '#7a2b33', chapeu: 'tricornio', mao: 'espada', braco: 'alto' }), (g, t, p) => { g.position.set(-3.4 + p * 4.4, Math.abs(Math.sin(t * 3)) * .03, 0); g.scale.setScalar(1.15); }); k.multidao(5, [3.4, -.6], [1.6, .6], { cor: '#7c8288', chapeu: 'elmo', mao: 'lanca', olhar: [-4, 2] });
        k.em([-4.2, 0, -1.2], () => { k.mesa([0, 0, 0], 1.6, .8, { papeis: 3, h: .5 }); k.em([.3, .5, 0], () => k.moedas([0, 0, 0], 8)); k.em([.6, .5, .1], () => k.moedas([0, 0, 0], 5)); k.pessoa([0, 0, -.6], { ...RETRATO, cor: '#2b2726', chapeu: 'tricornio', esc: 1.2 }); for (let i = 0; i < 5; i++) k.pessoa([-.4 - i * .45, 0, .8 + (i % 2) * .2], { cor: CAMPONES[i % 4], chapeu: 'palha', rot: 2.4 }); }); k.bosque(6, [-1, -4.6], 1.8); k.barracaDeCampanha([5.4, 0, 2.4], 1.1, '#e4d3ae');
      },
    },
    {
      trilho: 'A burguesia', quando: 'Séculos XVI a XVIII', onde: 'Cidade mercantil', titulo: ['O comércio', 'quer ordem'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino', 'maquinas'],
      texto: 'Para o comerciante, cada senhor com sua lei, sua moeda e sua cobrança é custo e risco. Um rei que centraliza oferece estabilidade e regra mais previsível. Por isso a burguesia comercial apoia a centralização. A nobreza perde autonomia, e o mercado ganha um território maior para negociar.',
      gancho: 'E quem disse que o rei pode tudo?', camera: { ang: -16, alt: 20, dist: 15, alvo: [0, .8, .2] },
      rotulos: [{ t: 'Mercadores', em: [-1.4, 1.6, 1.2], nota: 'Apoiam o rei porque a fragmentação feudal encarece e atrapalha o comércio.' }, { t: 'Lei e registro', em: [3, 1.5, .6], nota: 'Regra única e autoridade central dão segurança jurídica mais previsível ao negócio.' }, { t: 'Nobre sem tropa', em: [4.4, 1.6, 2.2], nota: 'A nobreza tradicional perde peso militar e econômico, embora mantenha privilégios.' }],
      cena: k => {
        k.rua(8, -3, { tipo: 'medieval' }); k.mercado(4, [-1.6, .4], { cargas: ['pano', 'grao', 'jarro', 'peixe'] }); k.passantes(14, [-.6, 2.2], [10, 1.6], { cores: ['#7a2b33', '#3f5870', '#6b7352', '#c98a2e'], chapeu: 'boina' }); k.em([3, 0, .2], () => { k.mesa([0, 0, 0], 1.6, .8, { papeis: 5, h: .5 }); k.pessoa([0, 0, -.6], { ...RETRATO, cor: '#2b2726', chapeu: 'tricornio', mao: 'livro', esc: 1.2 }); for (const x of [-.5, .3]) k.pessoa([x, 0, .8], { ...RETRATO, cor: x < 0 ? '#7a2b33' : '#3f5870', chapeu: 'boina', barba: true, rot: Math.PI, esc: 1.2 }); k.balanca([.9, .5, 0], .2, .4); });
        k.em([4.6, 0, 2.2], () => k.cavalo('#33261f', { ...RETRATO, cor: '#5a3a6a', chapeu: 'tricornio' }), -1.6, 1.1); k.percurso(() => k.carroca('#cdb78e'), [[-7, 0, 3.6], [7, 0, 3.8]], { laco: 28 }); k.caixas(5, [-4.6, 1.4], .6); k.barris(5, [1.2, -.8], .5); k.haste([1, 0, -1.8], ['#3f5f9a', '#efe4cb', '#3f5f9a'], 2.6, .9); k.fonte([-4.4, 0, 3.2], .9);
      },
    },
    {
      trilho: 'Direito divino', quando: 'Século XVII', onde: 'França', titulo: ['Contestar o rei', 'é contestar Deus'], luz: 'noite', chao: 'palco', fundo: 'nave', som: ['sino'],
      texto: 'Um poder tão grande precisa de explicação. Para Jacques Bossuet, na França, ela é religiosa: o poder do rei vem diretamente de Deus. Quem o desafia desafia a ordem divina. É a teoria do direito divino dos reis. Note o efeito prático: a oposição política vira pecado.',
      gancho: 'E sem usar Deus, dá para justificar?', camera: { ang: 12, alt: 21, dist: 13, alvo: [0, 1, -.4] },
      rotulos: [{ t: 'O rei', em: [0, 1.9, -.6], nota: 'Recebe o poder de Deus, segundo a teoria. Não deve explicações aos súditos.' }, { t: 'Bossuet', em: [-1.8, 1.8, -.4], nota: 'Pensador francês do direito divino. A base do argumento é religiosa.' }, { t: 'Os súditos', em: [2.6, .9, 3.4], nota: 'Nessa lógica, obedecer ao rei é dever de fé, e não resultado de um acordo.' }],
      cena: k => {
        k.altar([0, 0, -2.8], 1.4); k.bloco('#7a2b33', [0, .005, .8], [1.5, .02, 6.4]); k.bloco('#b9a98a', [0, 0, -1.2], [2.4, .22, 1.4]); k.pessoa([0, .22, -1], { ...RETRATO, cor: '#2f4a8a', calca: '#efe4cb', chapeu: 'coroa', mao: 'espada', esc: 1.45 }); k.com('pano', () => k.chapa('#2f4a8a', [[-.3, 0], [.3, 0], [.5, -.02], [-.5, -.02]], [0, .3, -1.6], 0, 1));
        k.vivo(() => { k.anel(TINTA.ouro, [0, 0, 0], .15, .03); for (let i = 0; i < 6; i++) k.cone(TINTA.ouro, [Math.sin(i * 1.047) * .15, .07, Math.cos(i * 1.047) * .15], .03, .11, 4); }, (g, t) => { g.position.set(0, 2.5 + Math.sin(t * .7) * .08, -1); g.rotation.y = t * .4; }); for (let i = 0; i < 8; i++) k.luzinha('#ffe6a8', [Math.sin(i * .785) * .4, 2.55, -1 + Math.cos(i * .785) * .4], .025);
        k.pessoa([-1.7, 0, -.6], { ...RETRATO, tunica: true, cor: '#6a3a6a', chapeu: 'mitra', mao: 'livro', braco: 'alto', rot: .8, esc: 1.35 }); k.pessoa([1.7, 0, -.8], { ...RETRATO, tunica: true, cor: '#efe4cb', mao: 'cruz', rot: -.8, esc: 1.25 }); for (const x of [-2.6, 2.6]) k.bancos(4, [x, 2.6], 2.6, .75, { cor: '#5b4a3c' }); k.velas(7, [-1.3, .4, -2.4], .3); k.velas(7, [1.3, .4, -2.4], .3); k.foco = { em: [0, 2.6, -.6], forca: 12, cor: '#ffd58e' };
      },
    },
    {
      trilho: 'Hobbes', quando: '1651', onde: 'Inglaterra', titulo: ['Medo', 'por contrato'], luz: 'guerra', chao: 'grama', fundo: 'colinas', som: ['vento', 'tambor', 'fogo'],
      texto: 'Thomas Hobbes, no Leviatã, dispensa o argumento divino. Sem autoridade comum, há insegurança e disposição para a guerra de todos contra todos. Por um pacto entre si, as pessoas autorizam um soberano, que pode ser um rei ou uma assembleia, a garantir a paz. E ninguém renuncia a defender a própria vida.',
      gancho: 'Como fica isso num palácio?', camera: { ang: 0, alt: 22, dist: 15.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Sem autoridade', em: [-3.6, 1.5, 1.4], nota: 'Não é preciso haver batalha o tempo todo: basta a disposição permanente para ela.' }, { t: 'O soberano', em: [0, 3.7, -1.6], nota: 'Uma pessoa ou uma assembleia. Hobbes prefere a monarquia, mas a teoria não a exige.' }, { t: 'O pacto', em: [3, 1.4, 1.6], nota: 'É feito entre os indivíduos. O poder é indiviso, mas resistir a ameaça direta à vida continua possível.' }],
      cena: k => {
        k.bloco('#8d8574', [0, 0, -2], [2.6, .8, 1.8]); k.bloco('#a39a86', [0, .8, -2], [2, .3, 1.4]); k.pessoa([0, 1.1, -1.9], { ...RETRATO, cor: '#4a3a52', calca: '#3a3040', chapeu: 'coroa', mao: 'espada', barba: true, esc: 2.7 });
        for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; k.vivo(() => k.pessoa([0, 0, 0], { cor: CAMPONES[i % 4], mao: i % 2 ? 'espada' : 'lanca', braco: 'alto', rot: a + Math.PI + (i % 3) * .6 }), (g, t) => g.position.set(-3.6 + Math.sin(a) * 1.3 + Math.sin(t * 3 + i) * .06, 0, 1.2 + Math.cos(a) * 1.1)); } k.fogo([-4.6, 0, -1], .45); k.casa([-4.8, 0, -1.6], { esc: 1.2, luz: true }); k.fumaca([-4.6, .9, -1.2], '#5f574f', 1.6, 6);
        for (let l = 0; l < 3; l++) for (let i = 0; i < 6; i++) k.pessoa([1.7 + i * .55, 0, .6 + l * .75], { cor: CAMPONES[(i + l) % 4], saia: (i + l) % 3 === 0 ? '#6b5a48' : undefined, rot: -2.5, braco: l ? undefined : 'alto' }); k.mesa([2.9, 0, -.4], 1.4, .7, { papeis: 1, h: .5 }); k.casario(4, [4.6, -2.8], 1.2); k.lavoura('trigo', [3, 4.4], 10, 2, .34);
      },
    },
    {
      trilho: 'Versalhes', quando: '1643–1715', onde: 'França de Luís XIV', titulo: ['Uma prisão', 'de espelhos'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Luís XIV, o Rei Sol, transforma Versalhes em instrumento de governo. Atrai os nobres para a corte, longe das terras onde tinham poder próprio, e os submete a uma etiqueta rígida. Ali, a carreira depende de um olhar do rei. O nobre dança, disputa favor e perde autonomia política.',
      gancho: 'Então ele podia tudo?', camera: { ang: -12, alt: 22, dist: 13.5, alvo: [0, 1, -.2] },
      rotulos: [{ t: 'Luís XIV', em: [0, 2.3, -1.4], nota: 'O exemplo mais acabado do absolutismo europeu. Reinou de 1643 a 1715.' }, { t: 'Os cortesãos', em: [-2.6, 1.6, 1], nota: 'Trocam poder regional por privilégio e favor. Ficam ocupados e ficam à vista.' }, { t: 'Etiqueta', em: [2.6, 1.6, 1], nota: 'Quem se aproxima, quem fala, quem espera: a regra de salão organiza a hierarquia política.' }],
      cena: k => {
        k.bloco('#7a2b33', [0, .005, .6], [2, .02, 5.4]); k.bloco('#d8c9a4', [0, 0, -1.8], [3.4, .4, 1.9]); k.trono([0, .4, -2.2], 0, 1.4, '#2f4a8a'); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#2f4a8a', calca: '#efe4cb', cabelo: 'longo', chapeu: 'tricornio', esc: 1.45 }), (g, t) => { g.position.set(0, .4, -1.25); g.rotation.y = Math.sin(t * .5) * .5; });
        for (let i = 0; i < 12; i++) k.em([Math.sin(i * .5236) * .55, 3, -2.7 + Math.cos(i * .5236) * .02], () => k.com('metal', () => k.viga(TINTA.ouro, [-Math.sin(i * .5236) * .15, Math.cos(i * .5236) * .4, 0], [Math.sin(i * .5236) * .35, Math.cos(i * .5236) * .8, 0], .025))); k.com('metal', () => k.esfera(TINTA.ouro, [0, 3, -2.7], .34, [1, 1, .3], 3));
        for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const a = i * 1.257; k.vivo(() => { k.pessoa([-.22, 0, 0], { ...RETRATO, cor: ['#7a4a8a', '#3f6c5a', '#8c4a3f', '#4b6a9a', '#a8783a'][i], calca: '#efe4cb', cabelo: 'longo', rot: Math.PI / 2, esc: 1.2 }); k.pessoa([.22, 0, 0], { ...RETRATO, cor: '#e8d0c0', saia: ['#c98a9a', '#8fb2c4', '#d9b566', '#a8c08a', '#c9a0c4'][i], cabelo: 'longo', rot: -Math.PI / 2, esc: 1.2 }); }, (g, t) => { const b = a + t * .22 * s; g.position.set(s * 2.7 + Math.sin(b) * .95, 0, 1 + Math.cos(b) * .95); g.rotation.y = t * .6 * s; }); }
        for (const x of [-4.6, 4.6]) for (const z of [-1.8, 0, 1.8]) { k.com('metal', () => k.bloco('#cfdde2', [x, .5, z], [.08, 2.2, 1])); k.bloco(TINTA.ouro, [x + Math.sign(-x) * -.03, .4, z], [.06, 2.4, 1.2]); }
      },
    },
    {
      trilho: 'Os limites', quando: 'Séculos XVI a XVIII', onde: 'Longe da corte', titulo: ['Absoluto', 'até onde?'], luz: 'inverno', chao: 'grama', fundo: 'serra', som: ['vento', 'multidao'],
      texto: 'Na teoria, poder sem limite. Na prática, o rei negocia o tempo todo com nobreza, clero e burguesia. Enfrenta parlamentos regionais e costumes jurídicos com séculos de idade. E uma ordem que sai do palácio pode chegar tarde, ou não ser cumprida, no canto mais distante do reino. Absoluto não quer dizer onipotente.',
      gancho: '', camera: { ang: 18, alt: 21, dist: 15.5, alvo: [0, .8, .2] },
      rotulos: [{ t: 'O mensageiro', em: [0, 1.6, 1.8], nota: 'A ordem depende de estrada, funcionário e papel. A burocracia real nem sempre dava conta.' }, { t: 'Parlamento regional', em: [3.4, 2.4, -1.4], nota: 'Tribunais e assembleias locais podiam resistir a medidas do rei, apoiados em tradição jurídica.' }, { t: 'O palácio, ao longe', em: [-4.6, 2.2, -3.4], nota: 'Quanto maior a distância, menor o controle efetivo. O poder real variava dentro do próprio reino.' }],
      cena: k => {
        k.palacio([-4.8, 0, -4], { w: 3.4, cor: '#efe2c2', cupula: true, luz: true }); k.bloco('#b59a6c', [0, .004, 1.8], [16, .012, 1]); k.percurso(() => k.cavalo('#5b3d2a', { ...RETRATO, cor: '#2f4a8a', chapeu: 'tricornio', mao: 'livro' }), [[-6.4, 0, 1.6], [-1, 0, 1.8], [2.4, 0, 1.4]], { ate: .75, balanco: .08 });
        k.em([3.6, 0, -1.6], () => { k.palacio([0, 0, -1], { w: 3.2, cor: '#c9b99a' }); k.mesa([0, 0, 1], 2.2, .7, { papeis: 4, h: .5 }); for (let i = 0; i < 5; i++) k.pessoa([-1 + i * .5, 0, .45], { ...RETRATO, cor: '#2b2726', chapeu: i % 2 ? 'tricornio' : undefined, esc: 1.15 }); }); for (const [x, c, tunica] of [[2.2, '#5a3a6a', false], [3.2, '#efe4cb', true], [4.2, '#7a2b33', false]] as const) k.pessoa([x, 0, 1], { ...RETRATO, cor: c, tunica, chapeu: tunica ? 'mitra' : 'boina', rot: -1.6, esc: 1.25 });
        k.multidao(12, [4.4, 3], [2.4, 1.2], { cores: CAMPONES, chapeu: 'palha', mao: 'enxada', olhar: [-3, -1] }); k.casario(5, [.2, -2.8], 1.4); k.rebanho(7, [-2.4, 3.8], 1.2); k.lavoura('trigo', [-2, -.6], 9, 3, .34); k.bosque(5, [-5.6, .2], .9, 'pinheiro');
      },
    },
  ],
};

export const feudalismo: Narrativa = {
  id: 'summary-historia-alta-idade-media-e-feudalismo', materia: 'historia', nome: 'Proteção tem preço',
  fecho: 'Quando o Estado romano ruiu, a proteção virou local e a terra virou poder. Servo e senhor, vassalo e suserano são laços diferentes, e nada disso foi igual em toda a Europa.',
  atos: [
    {
      trilho: 'Roma cai', quando: '476 d.C.', onde: 'Europa Ocidental', titulo: ['A estrada', 'que ninguém conserta'], luz: 'guerra', chao: 'grama', fundo: 'colinas', som: ['vento', 'fogo', 'tambor'],
      texto: 'Em 476, o Império Romano do Ocidente deixa de existir. Estradas, comércio distante e cobrança única de impostos entram em declínio. Povos germânicos se deslocam e se instalam, e já não há autoridade central que garanta segurança em larga escala. O mundo de cada pessoa encolhe para o que dá para defender por perto.',
      gancho: 'Quem protege agora?', camera: { ang: 18, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O aqueduto', em: [2.6, 2.9, -2.6], nota: 'Obra de um Estado que tinha engenheiros, imposto e tropa. Sem ele, a manutenção acaba.' }, { t: 'Povos germânicos', em: [-3, 1.5, 1.4], nota: 'Migram, combatem e também se instalam. Chefes germânicos estarão entre os novos senhores.' }, { t: 'A estrada', em: [1, .8, 2.2], nota: 'Menos segurança, menos viagem, menos comércio de longa distância. A economia fica local.' }],
      cena: k => {
        k.aqueduto([-1.6, -2.8], [6, -3.4], 2.3); for (const [x, z, q] of [[-2.6, -1.8, true], [-1.4, -1.6, false], [.2, -1.4, true], [4.4, .2, true]] as const) k.coluna([x, 0, z], q ? 1.2 : 2.1, TINTA.marmore, q); k.bloco('#a39a86', [0, .004, 2], [16, .015, 1.2]); k.pedras(16, [1.6, 1.8], 2.6); for (let i = 0; i < 5; i++) k.cilindro(TINTA.marmore, [1.2 + i * .5, .12, -.6 + (i % 2) * .4], .16, .5, .16, 14, [Math.PI / 2, 0, i]);
        k.marcha(12, [-7, 0, 1.2], [-1.8, 0, 1.4], { ...RETRATO, cor: '#6b5a48', calca: '#4a4038', barba: true, cabelo: 'longo', mao: 'lanca', colunas: 3, passo: .55, ate: .9 }); k.percurso(() => { k.carroca('#8a6a4a'); k.pessoa([-1.5, 0, .2], { ...RETRATO, cor: '#8c6a5a', saia: '#5b4a3c', chapeu: 'lenco', rot: Math.PI / 2 }); }, [[-7.6, 0, 3], [-1.2, 0, 3]], { ate: 1 }); k.casa([3.6, 0, 1], { esc: 1.2, luz: true }); k.fogo([3.8, .8, .8], .45); k.fumaca([3.8, 1.3, .8], '#5f574f', 1.6, 6); k.marcha(5, [2.8, 0, 2.6], [6.6, 0, 3], { cor: '#8a6a4a', mao: 'saco', colunas: 1, passo: .55, ate: 1 }); k.cipreste([-4.6, 0, -2.4], 1.2); k.cipreste([5.8, 0, -1.4], 1.2); k.bosque(4, [-5.8, -3], 1);
      },
    },
    {
      trilho: 'O senhor', quando: 'Alta Idade Média', onde: 'Um domínio local', titulo: ['Muro,', 'torre e lei'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros', 'sino'],
      texto: 'Aristocratas romanos, antigos generais e chefes germânicos ocupam o vazio. Protegem, organizam a produção e julgam, cada um no seu território. Não aconteceu igual em toda parte: na França o modelo é mais consolidado; em áreas da Alemanha ou da Península Ibérica, menos rígido. O feudalismo “clássico” é um caso, e não a regra.',
      gancho: 'E quem trabalha a terra?', camera: { ang: -20, alt: 21, dist: 16, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O castelo', em: [.4, 3.6, -2.4], nota: 'Defesa e sede do poder. É dali que se julga, se cobra e se manda na vizinhança.' }, { t: 'O senhor', em: [-1.6, 1.8, 1], nota: 'Assume funções que eram do Estado romano: segurança, justiça e organização da economia.' }, { t: 'Outro domínio', em: [5, 1.9, -3.8], nota: 'Vizinho com regras próprias. A diversidade regional é parte da resposta em prova.' }],
      cena: k => {
        k.castelo([.2, 0, -2.6], 1.7); k.torre([5.4, 0, -4.6], 1.9, .5, '#a39a86', '#5b4a3c'); k.casario(3, [4.6, -3.6], .9); k.vivo(() => k.cavalo('#efe6d6', { ...RETRATO, cor: '#7a2b33', chapeu: 'elmo', mao: 'lanca' }), (g, t) => { g.position.set(-1.6, Math.abs(Math.sin(t * 1.4)) * .015, .8); g.rotation.y = .3; g.scale.setScalar(1.2); }); for (let i = 0; i < 4; i++) k.em([-3.2 - (i % 2) * 1, 0, .2 + Math.floor(i / 2) * 1.1], () => k.cavalo(['#5b3d2a', '#33261f'][i % 2], { cor: '#7c8288', chapeu: 'elmo', mao: 'lanca' }), .2);
        k.multidao(12, [1.8, 1.6], [2.6, 1.6], { cores: CAMPONES, chapeu: 'palha', olhar: [-4, -1] }); for (const x of [-1.2, 1.6]) k.estandarte([x, 0, -.8], '#7a2b33', 2.2, TINTA.ouro); k.casario(5, [-4.6, -2.8], 1.4); k.lavoura('trigo', [3.8, 3.6], 9, 5, .34); k.rebanho(8, [-3.6, 3.8], 1.2); k.agua([0, .02, 5.6], 15, 1); k.bosque(5, [2.8, -4.8], 1);
      },
    },
    {
      trilho: 'O senhorio', quando: 'Idade Média', onde: 'Campos do domínio', titulo: ['De graça', 'para o senhor'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros', 'sino'],
      texto: 'A terra se divide. O domínio produz só para o senhor. Os mansos são cedidos aos camponeses, livres ou servos, em troca de obrigações. O servo deve a corveia, trabalho gratuito em certos dias, e entrega parte da própria colheita. Está preso à terra, mas não é escravizado: não é propriedade pessoal do senhor.',
      gancho: 'E ainda há taxa para moer o trigo', camera: { ang: 16, alt: 25, dist: 16, alvo: [0, .6, .2] },
      rotulos: [{ t: 'O domínio', em: [-3, 1.1, .8], nota: 'Explorado diretamente para o senhor. É aqui que se cumpre a corveia, sem pagamento.' }, { t: 'O manso', em: [3.2, 1.1, 1.6], nota: 'Parcela cedida ao camponês. Sustenta a família e ainda paga parte da colheita.' }, { t: 'O servo', em: [.2, 1.3, 1], nota: 'Tem mobilidade restrita e dependência jurídica. Nem todo camponês era servo: havia livres também.' }],
      cena: k => {
        k.lavoura('trigo', [-3.2, .8], 14, 9, .34); k.lavoura('trigo', [3, 2.6], 6, 4, .34); k.lavoura('soja', [3.2, .6], 7, 4, .34); k.cerca([.6, -1.4], [.6, 4.6], false, .5); for (let i = 0; i < 9; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: CAMPONES[i % 4], saia: i % 4 === 2 ? '#6b5a48' : undefined, chapeu: i % 2 ? 'palha' : 'lenco', mao: 'enxada', rot: i % 2 ? 2 : -1 }), (g, t) => { g.position.set(-5.2 + (i % 5) * 1, 0, -.4 + Math.floor(i / 5) * 2.2); g.rotation.x = Math.max(0, Math.sin(t * 2 + i)) * .15; });
        k.percurso(() => { k.boi('#8a5a3c'); k.em([0, 0, .5], () => k.boi()); k.viga(TINTA.madeira, [-.5, .3, .25], [-1.4, .15, .25], .035); k.pessoa([-1.7, 0, .25], { cor: '#7a5a3a', chapeu: 'palha', rot: Math.PI / 2 }); }, [[-.2, 0, 3.8], [-5.4, 0, 3.9]], { laco: 26 }); for (const [x, z] of [[1.8, 1.8], [4.2, 3.4], [2.4, .2]] as const) k.pessoa([x, 0, z], { cor: '#8c6a5a', saia: '#5b4a3c', chapeu: 'lenco', mao: 'enxada', rot: x }); k.casa([4.4, 0, -1.2], { rustica: true, esc: 1.2, teto: TINTA.palha }); k.casa([2.4, 0, -1.8], { rustica: true, esc: 1.1, teto: TINTA.palha }); k.castelo([-3.6, 0, -4], .95); k.pessoa([-.2, 0, 2], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', mao: 'livro', rot: -1.4, esc: 1.15 }); k.sacos(6, [1.4, 3.6], .4, '#d9b566'); k.bosque(4, [5.8, .8], .8);
      },
    },
    {
      trilho: 'Taxas', quando: 'Idade Média', onde: 'Moinho senhorial', titulo: ['O pão paga', 'pedágio'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['mar', 'passaros', 'maquinas'],
      texto: 'O trigo está colhido, mas o moinho é do senhor. O forno também. O camponês é obrigado a usá-los e paga por isso, mesmo quando teria alternativa. O senhor ainda julga as disputas e comanda a defesa. O poder dele é amplo, mas não sem freio: há costumes, obrigações recíprocas e outros poderes em volta.',
      gancho: 'E os nobres, a quem obedecem?', camera: { ang: -18, alt: 20, dist: 14, alvo: [0, .8, .2] },
      rotulos: [{ t: 'O moinho', em: [-1.6, 2.6, -1], nota: 'Uso obrigatório e pago. É renda para o senhor sem que ele plante um grão.' }, { t: 'O forno', em: [2.4, 1.6, .2], nota: 'Outra instalação senhorial com taxa. O controle passa pela comida do dia a dia.' }, { t: 'O julgamento', em: [3.8, 1.6, 2.4], nota: 'O senhor também julga conflitos locais, dentro de costumes que limitam sua decisão.' }],
      cena: k => {
        k.agua([-3.6, .02, 1.4], 2, 9, false, undefined, .1); k.casa([-1.4, 0, -1.4], { esc: 1.9 }); k.vivo(() => k.com('madeira', () => { for (const z of [-.17, .17]) { k.anel(TINTA.madeira, [0, 0, z], .95, .035, [0, 0, 0]); k.anel(TINTA.madeira, [0, 0, z], .72, .022, [0, 0, 0]); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; k.viga('#6b4a31', [0, 0, z], [Math.cos(a) * .95, Math.sin(a) * .95, z], .024, 6); } } k.viga('#4d3524', [0, 0, -.45], [0, 0, .3], .07, 14); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; k.viga('#7a5a3a', [Math.cos(a) * .74, Math.sin(a) * .74, 0], [Math.cos(a) * 1.04, Math.sin(a) * 1.04, 0], .17, 4); } }), (g, t) => { g.position.set(-3.1, .85, -.5); g.rotation.set(0, .5, -t * .6); });
        k.em([2.4, 0, -.4], () => { k.com('tijolo', () => { k.esfera('#a8745a', [0, .3, 0], .75, [1, .9, 1], 3); k.bloco('#8d6b52', [0, 0, .2], [1.5, .34, 1.4]); }); k.bloco('#1d1512', [0, .36, .68], [.42, .34, .1]); k.fogo([0, .38, .72], .16); k.fumaca([0, 1.1, 0], '#b0a89c', .9, 5); }); k.pessoa([1.6, 0, .8], { cor: '#8c6a5a', saia: '#5b4a3c', chapeu: 'lenco', rot: 1, esc: 1.15 });
        for (let i = 0; i < 7; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: CAMPONES[i % 4], mao: 'saco', chapeu: 'palha' }), (g, t) => { const u = (t * .04 + i / 7) % 1; g.position.set(4.6 - u * 5.6, 0, 1.8 + Math.sin(u * 5) * .3); g.rotation.y = -Math.PI / 2; g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); }); k.mesa([-.4, 0, .6], 1.1, .6, { papeis: 1, h: .5 }); k.pessoa([-.4, 0, .1], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', esc: 1.2 }); k.sacos(8, [-1, 1.8], .5, '#d9b566');
        k.em([3.9, 0, 2.6], () => { k.pessoa([0, 0, -.7], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, esc: 1.35 }); for (const x of [-.6, .6]) k.pessoa([x, 0, .4], { cor: CAMPONES[x > 0 ? 1 : 2], rot: Math.PI, esc: 1.15 }); k.pessoa([1, 0, -.6], { cor: '#7c8288', chapeu: 'elmo', mao: 'lanca', rot: -.4 }); }); k.castelo([3.4, 0, -4.6], .9); k.bosque(5, [-5.6, -2.8], 1.2);
      },
    },
    {
      trilho: 'Vassalagem', quando: 'Idade Média', onde: 'Salão do suserano', titulo: ['De joelhos,', 'mas nobre'], luz: 'noite', chao: 'palco', fundo: 'nave', som: ['fogo'],
      texto: 'Vassalagem é laço entre nobres, bem diferente da servidão. O vassalo jura fidelidade ao suserano, deve serviço militar e conselho, e recebe um feudo, em geral terra. E um nobre pode ser vassalo de vários e suserano de outros ao mesmo tempo. Nessa teia de lealdades, um rei pode ter menos força que seus grandes vassalos.',
      gancho: '', camera: { ang: 14, alt: 21, dist: 13, alvo: [0, .9, -.2] },
      rotulos: [{ t: 'O suserano', em: [0, 2.2, -1.5], nota: 'Concede o feudo e recebe lealdade, tropa e conselho. Pode ele mesmo ser vassalo de outro.' }, { t: 'O vassalo', em: [0, 1.2, .5], nota: 'Presta homenagem. É nobre e administra o feudo com muita autonomia. Não é servo.' }, { t: 'Outros senhores', em: [2.8, 1.7, .6], nota: 'Lealdades se cruzam. Por isso o poder do rei medieval costumava ser limitado.' }],
      cena: k => {
        k.bloco('#7a2b33', [0, .005, .6], [1.5, .02, 5.4]); k.bloco('#8d8574', [0, 0, -1.9], [3.2, .36, 1.8]); k.trono([0, .36, -2.1], 0, 1.25, '#7a2b33'); k.pessoa([0, .36, -1.35], { ...RETRATO, cor: '#7a2b33', calca: '#3a3040', chapeu: 'coroa', barba: true, mao: 'espada', esc: 1.4 });
        k.vivo(() => { k.pessoa([0, 0, 0], { ...RETRATO, cor: '#3f5870', calca: '#4a4038', barba: true, braco: 'alto', rot: Math.PI, esc: 1.35 }); }, (g, _t, p) => g.position.set(0, -.2 * trecho(p, .15, .4), .45)); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.pessoa([s * (1.6 + (i % 2) * .7), 0, -.8 + i * .75], { ...RETRATO, cor: ['#6b7352', '#7c8288', '#8c6a3a', '#4a3a52', '#7c8288'][i], chapeu: i % 2 ? 'elmo' : undefined, mao: i % 2 ? 'lanca' : undefined, barba: i % 3 === 0, rot: -s * 1.4, esc: 1.25 });
        for (const [x, c] of [[-3.4, '#7a2b33'], [-2.2, '#3f5870'], [2.2, '#6b7352'], [3.4, '#8c6a3a']] as const) k.estandarte([x, 0, -2.4], c, 2.7, TINTA.ouro); k.vivo(() => { k.com('terra', () => k.bloco('#7a6a3a', [0, 0, 0], [.7, .08, .5])); k.casa([-.12, .08, 0], { esc: .18 }); k.arvore([.2, .08, .05], .16); }, (g, t, p) => { g.position.set(0, 1.35, -.9 + trecho(p, .45, .75) * .9); g.rotation.y = t * .3; }); for (const x of [-3.8, 3.8]) k.fogo([x, .5, 1.6], .3, x < 0); for (const x of [-3.8, 3.8]) k.cilindro('#3f3833', [x, 0, 1.6], .22, .5, .34, 12); k.foco = { em: [0, 2.2, .4], forca: 10, cor: '#ffb468' };
      },
    },
  ],
};

export const americaEspanhola: Narrativa = {
  id: 'summary-historia-america-espanhola', materia: 'historia', nome: 'Prata, impérios e hierarquia',
  fecho: 'A Espanha conquistou impérios organizados e se apoiou neles para mandar e extrair prata. A resistência indígena durou décadas, e a sociedade colonial, desigual e racializada, nunca coube num código único de castas.',
  atos: [
    {
      trilho: 'Tenochtitlán', quando: '1519–1521', onde: 'México', titulo: ['Uma metrópole', 'cercada'], luz: 'tarde', chao: 'mar', fundo: 'montanhas', som: ['tambor', 'mar', 'fogo'],
      texto: 'Os espanhóis encontram no México uma civilização populosa e organizada, com grandes cidades e administração própria. Em 1521, Hernán Cortés conquista os astecas. Não é terreno vazio: é um império derrotado, e a Coroa vai aproveitar e adaptar muita coisa que já funcionava ali.',
      gancho: 'E o império dos Andes?', camera: { ang: 16, alt: 24, dist: 16.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O templo', em: [0, 3.4, -1.6], nota: 'Centro político e religioso de um império populoso, muito diferente do que os portugueses encontraram.' }, { t: 'Os astecas', em: [-1.8, 1.4, 1.2], nota: 'Governo centralizado, cidades grandes e tributo organizado. Resistem à conquista.' }, { t: 'Os espanhóis', em: [4.4, 1.6, 1.6], nota: 'Cortés conclui a conquista em 1521. Adaptarão estruturas já existentes à administração colonial.' }],
      cena: k => {
        k.com('terra', () => k.bloco('#a8946a', [-.4, -.4, -.8], [8.4, .55, 6])); k.em([-.4, .15, -.6], () => { k.piramide([0, 0, -1.4], 3.6, 2.3, { degraus: 6 }); for (const [x, z] of [[-3, -1.6], [3, -1.6], [-3.2, .6], [2.9, .2]] as const) k.casa([x, 0, z], { rustica: true, esc: 1.05, parede: '#e7d6b4', teto: TINTA.palha }); k.multidao(26, [-.6, 1.3], [5, 1.6], { pele: '#a8643f', cores: ['#efe4cb', '#a8433a', '#3f8a7a'], calca: '#a8643f', chapeu: 'cocar', mao: 'lanca', olhar: [5, 1] }); k.fogo([0, 2.4, -1.4], .3); });
        k.bloco('#b39f78', [5.6, -.05, 1.2], [4.4, .22, 1.1]); k.marcha(14, [8, .17, 1.2], [4, .17, 1.2], { ...ESPANHOL, mao: 'lanca', colunas: 2, passo: .5, ate: .7 }); k.em([4.4, .17, 1.2], () => k.cavalo('#33261f', { ...ESPANHOL, mao: 'espada', braco: 'alto' }), Math.PI); k.haste([5, .17, .8], ESPANHA, 2, .8);
        for (let i = 0; i < 5; i++) k.percurso(() => k.canoa(.85, TINTA.madeira, 2, INDIGENA), [[-7 + i * .5, 0, 3.4 + (i % 2) * .8], [3 - i, 0, 3.2 + (i % 2) * .8]], { laco: 26, fase: i * .2, balanco: .03 }); k.palmeira([-4, .15, 1.6], 1.4);
      },
    },
    {
      trilho: 'Os incas', quando: '1532–1572', onde: 'Andes', titulo: ['Quarenta anos', 'de resistência'], luz: 'dia', chao: 'pedra', fundo: 'andes', som: ['vento', 'tambor'],
      texto: 'Em 1532, Pizarro captura o imperador Atahualpa. Em 1533, toma Cusco. Parece o fim, e não é: a resistência inca continua até a queda de Vilcabamba, em 1572. São quarenta anos. Desconfie de toda frase que diga que o império acabou em um dia ou que os indígenas não reagiram.',
      gancho: 'Como mandar em tanto território?', camera: { ang: -18, alt: 21, dist: 16, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Cusco', em: [-2.4, 2.4, -1.8], nota: 'Capital inca, tomada em 1533. A queda da cidade não encerrou a guerra.' }, { t: 'Atahualpa', em: [.6, 1.9, .8], nota: 'Capturado em 1532 pelos homens de Pizarro. O golpe atinge o topo de um poder centralizado.' }, { t: 'Vilcabamba', em: [4.2, 2.7, -2.4], nota: 'Último centro da resistência inca, derrotado só em 1572.' }],
      cena: k => {
        for (let l = 0; l < 4; l++) k.bloco('#9a917f', [-2.6, l * .34, -2.2], [5.4 - l * 1, .34, 2.8 - l * .5]); k.em([-2.6, 1.36, -2.2], () => { k.casa([-.5, 0, 0], { rustica: true, esc: .9, parede: '#b3a88f', teto: TINTA.palha }); k.casa([.6, 0, 0], { rustica: true, esc: .9, parede: '#b3a88f', teto: TINTA.palha }); }); k.muralha([-5.6, -.2], [.2, -.2], .7, '#9a917f'); k.colina('#7a7a5a', [4.4, -.1, -2.8], 2.2, 1.6); k.em([4.4, 1.35, -2.8], () => { k.casa([0, 0, 0], { rustica: true, esc: .8, parede: '#b3a88f', teto: TINTA.palha }); for (const x of [-.6, .6]) k.pessoa([x, 0, .5], { ...ANDINO, mao: 'lanca', chapeu: 'cocar' }); });
        k.pessoa([.5, 0, .6], { ...ANDINO, cor: '#c98a2e', calca: '#c98a2e', chapeu: 'coroa', esc: 1.4 }); for (const [x, z, r] of [[-.3, .2, 1.4], [1.3, .2, -1.4], [.1, 1.5, 2.8], [1, 1.5, -2.8]] as const) k.pessoa([x, 0, z], { ...ESPANHOL, mao: 'lanca', rot: r, esc: 1.15 }); k.em([2.8, 0, 1.6], () => k.cavalo('#5b3d2a', { ...ESPANHOL, mao: 'espada' }), Math.PI * .9, 1.15); k.em([3.8, 0, 2.6], () => k.cavalo('#33261f', { ...ESPANHOL, mao: 'lanca' }), Math.PI * .9, 1.15); k.haste([2.2, 0, .8], ESPANHA, 2.4, .8);
        k.multidao(20, [-3, 2.2], [4, 2], { ...ANDINO, cores: ['#a8433a', '#c98a2e', '#3f6c8a', '#efe4cb'], mao: 'lanca', olhar: [4, -1] }); k.rebanho(6, [-5, 3.8], 1, 'lhama'); k.pedras(10, [2, 4], 2.4);
      },
    },
    {
      trilho: 'Vice-reinados', quando: 'Séculos XVI e XVII', onde: 'México e Lima', titulo: ['O rei', 'por procuração'], luz: 'tarde', chao: 'mapa',
      texto: 'A Coroa divide o território em vice-reinados. A Nova Espanha é governada a partir do México; o Peru, a partir de Lima. O vice-rei representa o poder real em pessoa. É um sistema mais centralizado e hierárquico que o das capitanias hereditárias, com que Portugal começou no Brasil.',
      gancho: 'O que a Coroa quer dali?', camera: { ang: 4, alt: 48, dist: 16, alvo: [-.4, .2, 0] },
      rotulos: [{ t: 'Nova Espanha', em: [-3.2, 1.7, -2.4], nota: 'Vice-reinado com centro no México, erguido sobre o antigo império asteca.' }, { t: 'Peru', em: [-.2, 1.7, 1.6], nota: 'Vice-reinado com centro em Lima. Controla a área das grandes minas de prata.' }, { t: 'Rumo à Espanha', em: [2.6, 1, -1.5], nota: 'Ordens vêm, metal vai. O vice-rei responde diretamente à Coroa.' }],
      cena: k => {
        k.mapa({ oeste: -118, leste: -28, sul: -45, norte: 34, largura: 11, terra: '#c9b788', destaque: [{ paises: ['Mexico', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica'], cor: '#c98a4a', alto: .24 }, { paises: ['Peru', 'Bolivia', 'Ecuador', 'Colombia', 'Chile', 'Argentina', 'Paraguay', 'Uruguay'], cor: '#b8604a', alto: .24 }] });
        const mx = k.geo(-99, 19.4), li = k.geo(-75, -11), es = k.geo(-42, 26); for (const p of [mx, li]) k.em([p[0], .24, p[2]], () => { k.palacio([-.2, 0, -.2], { w: 1.5, esc: .55, cor: '#efe2c2' }); k.pessoa([.35, 0, .35], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, esc: 1.3 }); k.haste([.75, 0, 0], ESPANHA, 1.3, .5); });
        k.rota('#a8332c', [es[0], .3, es[2]], [mx[0], .5, mx[2]], { alto: 1.2, de: .05, ate: .4 }); k.rota('#a8332c', [es[0], .3, es[2]], [li[0], .5, li[2]], { alto: 1.4, de: .2, ate: .6 }); k.rota('#cfd6da', [li[0], .5, li[2]], [es[0], .3, es[2]], { alto: .7, de: .55, ate: .95 }); k.percurso(() => k.caravela(.55), [[es[0], .12, es[2]], [es[0] - 2, .12, es[2] + 1], [-1, .12, -2.6]], { laco: 22 });
      },
    },
    {
      trilho: 'Potosí', quando: 'Séculos XVI e XVII', onde: 'Atual Bolívia', titulo: ['A montanha', 'que come gente'], luz: 'inverno', chao: 'lama', fundo: 'andes', som: ['vento', 'maquinas', 'tambor'],
      texto: 'Potosí vira a maior fonte de riqueza mineral da América Espanhola. O trabalho vem da mita, rodízio obrigatório que os incas usavam em obras públicas e que os espanhóis intensificam e desviam para a mina. A prata financia as guerras da Coroa. Nos túneis, em grande altitude, a mortalidade indígena é altíssima.',
      gancho: 'E fora da mina?', camera: { ang: 18, alt: 21, dist: 15, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A mina', em: [-1.8, 2.4, -1.4], nota: 'Túneis estreitos em altitude elevada. As condições extremas matavam em massa.' }, { t: 'A mita', em: [-3.6, 1.4, 2], nota: 'Trabalho rotativo de origem inca, transformado em exploração exaustiva pelos espanhóis.' }, { t: 'A prata', em: [3, 1.5, 1.2], nota: 'Paga exército e política externa da Espanha. O metal cruza o Atlântico em fluxo massivo.' }],
      cena: k => {
        k.colina('#a8765a', [-1.6, -.2, -5.4], 4.6, 4.6); k.mina([-1.8, 0, -1.6], 1.35, { trilho: true, brilho: '#dfe6ea' }); k.marcha(14, [-6.6, 0, 2.6], [-2.2, 0, .6], { ...ANDINO, mao: 'martelo', colunas: 2, passo: .5, ate: 1 }); for (let i = 0; i < 6; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...ANDINO, cor: ['#a8433a', '#8a6a4a'][i % 2], mao: 'saco', descalco: true }), (g, t) => { const u = (t * .05 + i / 6) % 1; g.position.set(-1.6 + u * 4.2, 0, -.2 + u * 1.2); g.rotation.y = 1.3; g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); });
        k.em([3.1, 0, 1], () => { k.mesa([0, 0, -.4], 1.6, .8, { papeis: 1, h: .5 }); for (let l = 0; l < 3; l++) for (let i = 0; i < 5 - l; i++) k.com('metal', () => k.bloco('#d3dadd', [-.5 + i * .26 + l * .13, l * .13, .6], [.22, .12, .5])); k.em([.3, .5, -.4], () => k.moedas([0, 0, 0], 9, '#cfd6da')); k.pessoa([0, 0, -1], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, esc: 1.2 }); }); for (const [x, z] of [[.6, 1.8], [4.6, -.4]] as const) k.pessoa([x, 0, z], { ...ESPANHOL, mao: 'lanca', rot: -1 }); k.rebanho(7, [4.6, 3.2], 1.1, 'lhama'); k.casario(6, [4.6, -2.8], 1.5, { teto: TINTA.palha }); k.igreja([2, 0, -3.4], .95); k.fumaca([4.8, .9, -2.6], '#7d766d', 1.2, 5);
      },
    },
    {
      trilho: 'Encomienda', quando: 'Século XVI em diante', onde: 'Comunidade indígena', titulo: ['Tributo em troca', 'de “proteção”'], luz: 'dia', chao: 'grama', fundo: 'andes', som: ['vento', 'sino', 'passaros'],
      texto: 'Na encomienda, a Coroa autoriza um espanhol a receber tributo de comunidades indígenas, em bens e, às vezes, em trabalho. Ele deve protegê-las e ensinar a fé cristã. No papel, não é dono das pessoas nem das terras. Na prática, o sistema sustenta abusos graves. A distância entre a lei e a vida é o ponto-chave.',
      gancho: 'Quem manda nessa sociedade?', camera: { ang: -16, alt: 21, dist: 15, alvo: [0, .8, .2] },
      rotulos: [{ t: 'O encomendero', em: [1.4, 1.8, .4], nota: 'Recebe tributo por concessão real. Formalmente, não tem propriedade sobre as pessoas.' }, { t: 'O tributo', em: [-.6, 1.2, 1.4], nota: 'Pago em bens e, em certas regiões e épocas, em serviços. É aí que o abuso cresce.' }, { t: 'A capela', em: [4, 2.6, -2], nota: 'A instrução na fé cristã era a contrapartida oficial da concessão.' }],
      cena: k => {
        k.igreja([4, 0, -2.6], 1.15); for (const [x, z] of [[-4.6, -1.8], [-3, -2.6], [-5.2, -.2]] as const) k.casa([x, 0, z], { rustica: true, esc: 1.1, parede: '#b89a74', teto: TINTA.palha }); k.pessoa([1.4, 0, .1], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, mao: 'livro', rot: -1.2, esc: 1.4 }); k.pessoa([2.4, 0, .8], { ...ESPANHOL, mao: 'lanca', rot: -1.2, esc: 1.15 }); k.pessoa([2.6, 0, -.9], { ...RETRATO, tunica: true, cor: '#6b4a32', mao: 'cruz', rot: -.9, esc: 1.25 });
        k.sacos(8, [.2, 1.2], .55, '#d9b566'); for (let i = 0; i < 4; i++) k.jarro([-.6 + i * .28, 0, 1.9], 1, '#a5613c'); k.com('pano', () => { for (let i = 0; i < 4; i++) k.bloco(['#a8433a', '#c98a2e', '#3f6c8a', '#efe4cb'][i], [.9, i * .1, 1.6], [.6, .1, .45]); });
        for (let i = 0; i < 9; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...ANDINO, cor: ['#a8433a', '#c98a2e', '#3f6c8a'][i % 3], saia: i % 3 === 1 ? '#5b4a3c' : undefined, mao: 'saco' }), (g, t) => { const u = (t * .035 + i / 9) % 1; g.position.set(-5.8 + u * 5.2, 0, 1.3 + Math.sin(u * 4) * .4); g.rotation.y = Math.PI / 2; g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); }); k.lavoura('trigo', [-2.6, 3.8], 12, 3, .34); for (const x of [-4.2, -2]) k.pessoa([x, 0, 3.2], { ...ANDINO, mao: 'enxada' }); k.rebanho(6, [4.4, 3], 1.1, 'lhama');
      },
    },
    {
      trilho: 'Quem é quem', quando: 'Séculos XVII e XVIII', onde: 'Praça colonial', titulo: ['Hierarquia,', 'não tabela'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino'],
      texto: 'Peninsulares, nascidos na Espanha, predominam nos altos cargos. Criollos, descendentes nascidos na América, são muitas vezes ricos, mas preteridos no topo. Mestiços, indígenas e africanos sofrem discriminações diversas. Não havia um código único de castas valendo igual em toda parte: riqueza, lugar e condição jurídica também contavam.',
      gancho: '', camera: { ang: 14, alt: 21, dist: 15, alvo: [0, .9, .1] },
      rotulos: [{ t: 'Peninsulares', em: [-1.4, 2.2, -1], nota: 'Ocupam muitos dos cargos mais altos, sobretudo com as reformas bourbônicas.' }, { t: 'Criollos', em: [2.6, 1.7, .4], nota: 'Ricos e influentes, mas preteridos. O descontentamento deles pesou nas independências, sem ser causa única.' }, { t: 'A maioria', em: [-2.6, 1.3, 2.8], nota: 'Mestiços, indígenas e africanos. Nem todos eram escravizados; comunidades indígenas tinham direitos, muitas vezes violados.' }],
      cena: k => {
        k.igreja([3.4, 0, -4], 1.5); k.palacio([-1.8, 0, -3.8], { w: 4.6, cor: '#e7c9a0' }); k.bloco('#c9b78f', [-1.6, 0, -1.4], [3, .36, 1.2]); for (let i = 0; i < 4; i++) k.pessoa([-2.6 + i * .65, .36, -1.2], { ...RETRATO, cor: ['#7a2b33', '#2b2726', '#5a3a6a', '#2f3f5c'][i], calca: '#efe4cb', chapeu: 'tricornio', esc: 1.25 });
        k.em([2.6, 0, .2], () => { for (const [x, z, r, s] of [[0, 0, .4, 0], [.6, .1, -.6, 1], [1.2, -.4, -1, 0], [-.4, .7, 1.4, 1]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: s ? '#c9a0a4' : '#3f6c5a', saia: s ? '#7a3a4a' : undefined, chapeu: s ? 'lenco' : 'tricornio', rot: r, esc: 1.2 }); }); k.em([4.4, 0, 1.4], () => { k.cavalo('#5b3d2a'); }, -1.8); k.fonte([.4, 0, 1.2], 1); k.mercado(3, [-3.4, 1.4], { cargas: ['fruta', 'jarro', 'pano'], dono: { ...ANDINO, chapeu: 'palha' } });
        k.passantes(9, [-.6, 3], [10, 1.4], { pele: '#a8643f', cores: ['#a8433a', '#c98a2e', '#3f6c8a', '#efe4cb'], chapeu: 'palha' }); k.passantes(5, [.6, 4], [10, .8], { ...ESCRAVIZADO, mao: 'saco' }); k.passantes(5, [0, 2.2], [9, .6], { pele: '#8a5a3c', cores: ['#7a5a3a', '#6b7352'] }); k.haste([.4, 0, -1.6], ESPANHA, 2.8, .9); for (const x of [-4.8, 5]) k.palmeira([x, 0, -1.6], 1.9);
      },
    },
  ],
};
