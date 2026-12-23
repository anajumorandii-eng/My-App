import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const PEDRO = { pele: '#e0b08a', cor: '#2f5a44', calca: '#efe4cb', chapeu: 'coroa', esc: 1.4 } as const;
const ESCRAVIZADO = { cor: '#e4d8bf', calca: '#cbbd9f', pele: '#4d3125' } as const;
const SOLDADO = { cor: '#3a4a63', calca: '#efe4cb', chapeu: 'quepe', mao: 'fuzil' } as const;
const IMPERIO = ['#3f8a5c', '#e3b83a', '#3f8a5c'];
const ELITE = ['#26282b', '#4b3a2c', '#3c4650', '#4a3a52'];

export const primeiroReinado: Narrativa = {
  id: 'summary-historia-brasil-imperio-formacao-do-estado-nacional-brasileiro', materia: 'historia', nome: 'Um imperador acima de todos',
  fecho: 'Dom Pedro I dissolveu a Constituinte à força e só depois outorgou a Constituição de 1824, com um poder acima dos outros. Reprimiu Pernambuco, mas ficou só: a derrota na Cisplatina e a sombra de Portugal o levaram à abdicação.',
  atos: [
    {
      trilho: 'A Assembleia', quando: 'Antes de 1824', onde: 'Rio de Janeiro', titulo: ['A Constituinte', 'cercada'], luz: 'noite', chao: 'cidade', fundo: 'casario', som: ['tambor', 'multidao', 'sino'],
      texto: 'O país acabou de nascer e precisa de uma Constituição. Os deputados preparam um texto que limita o poder do imperador. Dom Pedro I considera o limite excessivo e dissolve a Assembleia Constituinte pela força. A primeira lei maior do Brasil não será votada: será entregue pronta.',
      gancho: 'O que diz a carta imposta?', camera: { ang: 20, alt: 19, dist: 15, alvo: [0, .9, .1] },
      rotulos: [{ t: 'Assembleia', em: [0, 2.9, -2.8], nota: 'Convocada para escrever a Constituição. O projeto dela restringia o poder imperial.' }, { t: 'A tropa', em: [-3.2, 1.5, 1.6], nota: 'A dissolução é feita pela força. O conflito entre Executivo e Legislativo nasce com o país.' }, { t: 'Deputados', em: [3, 1.5, 1.2], nota: 'Saem sem concluir o texto. A Constituição seguinte será outorgada, e não promulgada.' }],
      cena: k => {
        k.palacio([0, 0, -3.4], { w: 5, cor: '#e7d6b4', luz: true }); k.marcha(16, [-6.6, 0, 2.4], [-1.8, 0, .4], { ...SOLDADO, colunas: 4, ate: .6 }); for (let i = 0; i < 8; i++) k.pessoa([-2 + i * .5, 0, -1.5], { ...SOLDADO }); for (const z of [-.4, .8]) k.canhao([-3.4, 0, z], 1.3, 1.2);
        k.marcha(10, [1.2, 0, -.8], [5.4, 0, 3], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', mao: 'livro', colunas: 2, de: .25, ate: 1 }); k.vivo(() => k.cavalo('#efe6d6', { ...PEDRO, esc: 1, chapeu: 'tricornio', mao: 'espada', braco: 'alto' }), (g, t) => { g.position.set(-.6, Math.abs(Math.sin(t * 1.5)) * .02, 1.6); g.rotation.y = .5; g.scale.setScalar(1.2); });
        for (const [x, z] of [[-4.8, 1], [-1.2, 2.8], [2, 2.4], [4, .2]] as const) k.pessoa([x, 0, z], { cor: '#5b4a3c', mao: 'tocha', rot: x < 0 ? 1 : -1 }); k.multidao(12, [1.6, 4], [6, .9], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a', '#5b4a3c'], olhar: [0, -4] }); for (const x of [-3.2, 3.2]) k.haste([x, 0, -1.8], IMPERIO, 2.5, .9); for (const x of [-5.4, 5.2]) k.lampiao([x, 0, -1], 1.8); k.cair('papel', 24, 4);
      },
    },
    {
      trilho: 'Carta de 1824', quando: '1824', onde: 'Palácio imperial', titulo: ['Quatro poderes,', 'um dono'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['sino'],
      texto: 'A Constituição de 1824 é outorgada. Há Executivo, Legislativo e Judiciário, como em outras cartas, e um quarto: o Moderador, exercido pelo próprio imperador. Com ele, dom Pedro dissolve a Câmara, nomeia e demite ministros e escolhe senadores vitalícios em listas de três nomes. No papel há equilíbrio. Na prática, um pesa mais.',
      gancho: 'Quem vai aceitar isso calado?', camera: { ang: 12, alt: 23, dist: 13.5, alvo: [0, 1, -.2] },
      rotulos: [{ t: 'Poder Moderador', em: [0, 2.9, -1.4], nota: 'Intervém nos outros três. A ideia também aparece na Carta portuguesa de 1826.' }, { t: 'Os três poderes', em: [-2.4, 1.9, 1.2], nota: 'Executivo, Legislativo e Judiciário existem, mas ficam abaixo da intervenção imperial.' }, { t: 'Lista tríplice', em: [2.6, 1.5, 1.2], nota: 'O senador é vitalício e sai de três nomes. Quem dá a palavra final é o imperador.' }],
      cena: k => {
        k.bloco('#3f5a44', [0, .005, .4], [7.4, .02, 5]); k.bloco('#b9a98a', [0, 0, -1.6], [3.6, .4, 2]); k.bloco('#c9b99a', [0, 0, -.4], [2.6, .2, .6]); k.trono([0, .4, -1.9], 0, 1.35, '#2f5a44'); k.pessoa([0, .4, -1.05], { ...PEDRO, mao: 'livro', braco: 'alto', esc: 1.45 });
        ([[-2.7, '#7a2b33'], [-1.5, '#3f5870'], [-.3, '#6a5a3a']] as const).forEach(([x, c], i) => k.em([x, 0, 1], () => { k.coluna([0, 0, 0], 1); k.vivo(() => { k.livro([0, 0, 0], .28, c); }, (g, t) => { g.position.set(0, 1.08 + Math.sin(t + i) * .03, 0); }); }));
        k.mesa([2.6, 0, .9], 1.5, .8, { papeis: 0, h: .5, pano: '#7a2b33' }); for (let i = 0; i < 3; i++) k.vivo(() => { k.bloco(TINTA.papel, [0, 0, 0], [.3, .42, .02]); for (let j = 0; j < 3; j++) k.bloco(j === i ? '#8c2f3b' : '#8f8674', [0, .1 + j * .1, .013], [.2, .03, .004]); }, (g, t, p) => { g.position.set(2.15 + i * .45, .56 + (i === 1 ? trecho(p, .4, .7) * .5 : 0), .9 + Math.sin(t + i) * .01); });
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.pessoa([s * (2.3 + i * .55), 0, -.9 + i * .2], { ...RETRATO, cor: ELITE[i], chapeu: i % 2 ? 'tricornio' : undefined, rot: -s * 1.2, esc: 1.2 }); for (const x of [-1.6, 1.6]) k.pessoa([x, 0, -.1], { ...SOLDADO, mao: 'lanca', esc: 1.2 }); for (const x of [-4.4, 4.4]) k.haste([x, 0, -1.6], IMPERIO, 2.5, .8);
      },
    },
    {
      trilho: 'Pernambuco', quando: '1824', onde: 'Confederação do Equador', titulo: ['O Nordeste', 'diz não'], luz: 'tarde', chao: 'areia', fundo: 'costa', som: ['mar', 'multidao', 'tambor'],
      texto: 'Pernambuco reage à dissolução da Assembleia e à carta imposta. A Confederação do Equador, separatista, republicana e federalista, alcança outras províncias do Nordeste. Há política e há economia: o açúcar perde peso, e o Rio concentra decisões. O governo reprime com dureza. Frei Caneca, um dos articuladores, é executado.',
      gancho: 'E no Sul, outra perda', camera: { ang: -20, alt: 20, dist: 15.5, alvo: [0, .9, .2] },
      rotulos: [{ t: 'Frei Caneca', em: [-1.4, 1.9, .9], nota: 'Religioso e intelectual, articulou o movimento. A execução dele virou símbolo da repressão imperial.' }, { t: 'Os confederados', em: [-3.4, 1.4, 2.4], nota: 'Querem república e federalismo, contra a centralização no Rio de Janeiro.' }, { t: 'Forças do Império', em: [3.8, 1.8, 1.4], nota: 'Tropas e navios sufocam a revolta. O recado vale para as outras províncias.' }],
      cena: k => {
        k.agua([0, .03, 5.6], 15, 3.4); k.igreja([-3.4, 0, -2.8], 1.3); k.casario(7, [0, -4], 1.8); k.caixas(3, [-1.4, .5], .35); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, tunica: true, cor: '#6b4a32', mao: 'livro', braco: 'alto', esc: 1.35 }), (g, t) => { g.position.set(-1.4, .4, .5); g.rotation.y = Math.sin(t * .7) * .4 - .3; });
        k.multidao(24, [-2.4, 2.6], [4.4, 2], { cores: ['#a98a5a', '#7a5a3a', '#4b6a7a', '#8c4a3f'], chapeu: 'palha', braco: 'alto', olhar: [-1.4, .5] }); for (const x of [-4.6, .2]) k.haste([x, 0, 1.2], ['#3f7fae', '#efe8d6'], 2.4, .9); k.marcha(15, [6.8, 0, 3], [2.8, 0, 1.2], { ...SOLDADO, colunas: 3, ate: .9 }); for (const z of [-.4, .5]) k.canhao([3.6, 0, z], -1.6, 1.2); k.haste([4.6, 0, -.4], IMPERIO, 2.4, .8);
        for (const [x, f] of [[2, 0], [5, 2]] as const) k.vivo(() => k.caravela(1.15, null), (g, t) => { g.position.set(x, Math.sin(t * .8 + f) * .04, 5.8); g.rotation.z = Math.sin(t * .6 + f) * .02; }); k.palmeira([-5.8, 0, .4], 2.1); k.palmeira([5.8, 0, -2], 2); k.palmeira([1.6, 0, -2], 1.8); k.lavoura('cana', [4, -3.6], 8, 4, .34);
      },
    },
    {
      trilho: 'Cisplatina', quando: '1828', onde: 'Bacia do Prata', titulo: ['Uma guerra cara', 'e perdida'], luz: 'inverno', chao: 'mapa',
      texto: 'O Império disputa a província da Cisplatina com as Províncias Unidas do Rio da Prata, a atual Argentina. A guerra custa caro e termina mal: em 1828 a província sai do Brasil e vira um país independente, o Uruguai. O prestígio pessoal do imperador sai junto. Quem prometia grandeza entrega derrota.',
      gancho: 'E a cabeça dele está em Lisboa', camera: { ang: 6, alt: 46, dist: 14, alvo: [.2, .2, .2] },
      rotulos: [{ t: 'Cisplatina', em: [.9, 1.5, 1.7], nota: 'Vira o Uruguai em 1828. É a perda territorial que marca o Primeiro Reinado.' }, { t: 'Império do Brasil', em: [2.8, 1.5, -1], nota: 'Gasta dinheiro e tropa numa guerra impopular. O fracasso desgasta dom Pedro I.' }, { t: 'Províncias Unidas', em: [-2.6, 1.4, 1.6], nota: 'Futura Argentina. Também não fica com o território: nasce um terceiro país entre os dois.' }],
      cena: k => {
        k.mapa({ oeste: -68, leste: -46, sul: -39.5, norte: -24, largura: 11, terra: '#c9b788', destaque: [{ paises: ['Brazil'], cor: '#8fa863', alto: .22 }, { paises: ['Uruguay'], cor: '#d9a441', alto: .36 }, { paises: ['Argentina'], cor: '#8fb2c4', alto: .22 }] });
        const br = k.geo(-53, -28), uy = k.geo(-56, -32.8), ar = k.geo(-61, -33.5); k.em([br[0], .22, br[2]], () => { k.marcha(12, [.6, 0, -1], [-.5, 0, .3], { ...SOLDADO, colunas: 3, ate: .6 }); k.haste([1, 0, 0], IMPERIO, 1.5, .6); });
        k.em([ar[0], .22, ar[2]], () => { k.marcha(12, [-1.2, 0, -.3], [.6, 0, .1], { cor: '#5b8fb0', calca: '#efe8d6', chapeu: 'quepe', mao: 'fuzil', colunas: 3, ate: .6 }); k.haste([-.6, 0, -.6], ['#7fb2d0', '#efe8d6', '#7fb2d0'], 1.5, .6); }); k.explosao([uy[0] - .7, .4, uy[2] - .3], .45, .1); k.explosao([uy[0] + .3, .4, uy[2] - .7], .4, .55);
        k.em([uy[0], .36, uy[2]], () => k.surgir(() => { k.casa([-.2, 0, 0], { esc: .6 }); k.haste([.4, 0, .1], ['#efe8d6', '#3f7fae', '#efe8d6', '#3f7fae'], 1.3, .55); }, .6, .85)); const m = k.geo(-51, -37); k.vivo(() => k.caravela(.7, null), (g, t) => { g.position.set(m[0], .08 + Math.sin(t) * .02, m[2]); g.rotation.y = .4; });
      },
    },
    {
      trilho: 'A abdicação', quando: 'Abril de 1831', onde: 'Rio de Janeiro', titulo: ['O trono fica', 'com uma criança'], luz: 'noite', chao: 'mar', fundo: 'costa', som: ['mar', 'multidao', 'sino'],
      texto: 'Dom Pedro herda a coroa portuguesa em 1826 e a passa à filha, Maria da Glória, mas segue preso à disputa por ela. Para as elites brasileiras, ele pensa mais em Portugal do que aqui. Somam-se o autoritarismo e a derrota no Sul. Em abril de 1831, abdica em favor do filho, ainda criança. O Primeiro Reinado termina.',
      gancho: '', camera: { ang: 16, alt: 19, dist: 14.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Dom Pedro I', em: [1, 1.9, .6], nota: 'Pressionado pelas elites, abre mão do trono. Leva junto a disputa pela coroa portuguesa.' }, { t: 'O herdeiro', em: [-2, 1.5, -.8], nota: 'Dom Pedro II é criança. Sem imperador adulto, o país será governado por regentes.' }, { t: 'O navio', em: [4.4, 2.9, 2.4], nota: 'Portugal nunca saiu de cena: esse foi um dos motivos da desconfiança contra o imperador.' }],
      cena: k => {
        k.porto([-.6, -.8], 10, { fundo: 3.6, carga: false }); k.vivo(() => k.pessoa([0, 0, 0], { ...PEDRO, chapeu: 'tricornio', andando: true }), (g, _t, p) => { g.position.set(-.6 + trecho(p, .1, .8) * 2.2, .1, -.2 + trecho(p, .1, .8) * .8); g.rotation.y = 1.2; });
        k.em([-2, .1, -1.2], () => { k.pessoa([0, 0, 0], { ...RETRATO, cor: '#2f5a44', calca: '#efe4cb', esc: .85, rot: .9 }); k.pessoa([-.5, 0, -.2], { ...RETRATO, cor: '#4a3a52', saia: '#3f3a52', esc: 1.2, rot: .9 }); for (let i = 0; i < 4; i++) k.pessoa([-1 - (i % 2) * .5, 0, .4 - Math.floor(i / 2) * .9], { ...RETRATO, cor: ELITE[i], chapeu: 'cartola', rot: 1.1, esc: 1.2 }); });
        k.multidao(18, [-3, .5], [3.6, .9], { cores: ['#7a5a3a', '#5b4a3c', '#4b6a7a', '#c98a9a'], olhar: [4, 0] }); k.vivo(() => k.caravela(1.6, null), (g, t) => { g.position.set(5, Math.sin(t * .8) * .05, 2.4); g.rotation.z = Math.sin(t * .6) * .015; }); k.viga(TINTA.madeira, [2, .12, .8], [3.6, .6, 2], .14);
        k.rua(7, -3.8, { x: -1 }); for (const x of [-3.8, .4, 3.8]) k.lampiao([x, .1, -1.4], 1.8); k.haste([-1.1, .1, -1.6], IMPERIO, 2.3, .8);
      },
    },
  ],
};

export const regencia: Narrativa = {
  id: 'summary-historia-brasil-imperio-o-periodo-regencial-1831-1840', materia: 'historia', nome: 'O trono vazio',
  fecho: 'Sem imperador adulto, projetos rivais disputaram o país, e as províncias explodiram por motivos bem diferentes. A saída das elites foi coroar um adolescente e passar por cima da própria Constituição.',
  atos: [
    {
      trilho: 'Trono vazio', quando: '1831', onde: 'Palácio imperial', titulo: ['O imperador', 'tem cinco anos'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Dom Pedro I abdica quando o filho tem apenas cinco anos. Alguém precisa governar em nome dele: são as regências, primeiro com vários regentes, depois com um só. Três grupos disputam o rumo. Os moderados, os exaltados, que querem descentralizar, e os restauradores, que sonham com a volta de dom Pedro I até a morte dele, em 1834.',
      gancho: 'E longe da capital, o que acontece?', camera: { ang: 14, alt: 24, dist: 13.5, alvo: [0, .9, -.2] },
      rotulos: [{ t: 'Pedro, criança', em: [0, 2.1, -1.4], nota: 'Herdeiro de um trono que não pode exercer. Falta a figura que todos os grupos reconheçam.' }, { t: 'Os regentes', em: [1.8, 1.8, -.6], nota: 'Exercem o Executivo em nome do imperador menor. A autoridade deles é sempre contestada.' }, { t: 'Três projetos', em: [-2.4, 1.5, 1.6], nota: 'Moderados, exaltados e restauradores querem países diferentes. A disputa trava o governo.' }],
      cena: k => {
        k.bloco('#7a3a34', [0, .005, .4], [7.6, .02, 5]); k.bloco('#b9a98a', [0, 0, -1.7], [3.4, .4, 1.9]); k.trono([0, .4, -1.9], 0, 1.4, '#2f5a44'); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#2f5a44', calca: '#efe4cb', esc: .72 }), (g, t) => { g.position.set(0, .4, -1.05); g.rotation.y = Math.sin(t * .8) * .4; }); for (const x of [1.2, 1.8, 2.4]) k.pessoa([x, 0, -.8], { ...RETRATO, cor: '#26282b', barba: x > 2, rot: -.5, esc: 1.3 });
        ([[-2.6, 1.4, '#3c4650'], [0, 2.2, '#8c4a3f'], [2.6, 1.4, '#4a3a52']] as const).forEach(([x, z, c], i) => k.vivo(() => { k.multidao(7, [0, 0], [1.4, 1.1], { ...RETRATO, cor: c, chapeu: 'cartola', braco: i === 1 ? 'alto' : undefined, olhar: [-x, -z - 1] }); k.haste([i === 1 ? -1.1 : .8, 0, .3], i === 0 ? ['#3f5870', '#efe8d6'] : i === 1 ? ['#a8332c', '#e3b83a'] : IMPERIO, 1.9, .6); }, (g, t, p) => g.position.set(x * (1 - trecho(p, .2, .8) * .18), Math.abs(Math.sin(t * 2 + i)) * .01, z)));
        for (const x of [-4.6, 4.6]) k.pessoa([x, 0, -.4], { ...SOLDADO, rot: -x * .3, esc: 1.15 }); k.velas(4, [-1.4, .4, -1.2], .2);
      },
    },
    {
      trilho: 'Cabanagem', quando: '1835–1840', onde: 'Grão-Pará', titulo: ['O rio', 'se levanta'], luz: 'guerra', chao: 'mata', fundo: 'floresta', som: ['mata', 'tambor', 'fogo'],
      texto: 'No Grão-Pará, a revolta tem povo na frente: gente pobre, mestiça e indígena. A Cabanagem junta a contestação ao governo com demandas sociais mais fundas. É uma das revoltas mais sangrentas do período, com mortalidade altíssima em relação à população da província. Não é briga de elite: é a base da sociedade que se move.',
      gancho: 'No outro extremo, revolta de estancieiro', camera: { ang: -18, alt: 21, dist: 15.5, alvo: [0, .8, .2] },
      rotulos: [{ t: 'Cabanos', em: [-1.6, 1.5, 1.2], nota: 'População pobre, mestiça e indígena da região. A participação popular é a marca desta revolta.' }, { t: 'A cidade', em: [3.4, 2.4, -1.8], nota: 'Alvo da contestação política regional, que se mistura às demandas sociais.' }, { t: 'O rio', em: [-3, .8, 3.8], nota: 'Num território cortado por rios, é por canoa que gente, armas e notícias circulam.' }],
      cena: k => {
        k.agua([0, .02, 4.4], 15, 2.4); for (const [x, z] of [[-4.6, -1], [-3.2, -2], [-5.4, -2.6]] as const) k.em([x, 0, z], () => { for (const [i, j] of [[-.5, -.4], [.5, -.4], [-.5, .4], [.5, .4]] as const) k.cilindro(TINTA.madeira, [i, 0, j], .04, 1); k.bloco(TINTA.madeiraClara, [0, .4, 0], [1.2, .06, 1]); k.telhado(TINTA.palha, [0, 1, 0], 1.6, .6, 1.4); });
        for (let i = 0; i < 4; i++) k.percurso(() => k.canoa(1, TINTA.madeira, 3, { cor: '#a8643f', calca: '#8a7a58', pele: '#8a5a3c', chapeu: 'palha' }), [[-8, .04, 3.8 + (i % 2) * .8], [2.4 - i * 1.2, .04, 3.6 + (i % 2) * .8]], { ate: .6 + i * .1, balanco: .03 });
        k.marcha(20, [-4.4, 0, 2.2], [.6, 0, .4], { cor: '#a98a5a', calca: '#8a7a58', pele: '#8a5a3c', chapeu: 'palha', mao: 'lanca', descalco: true, colunas: 4, ate: .8 }); k.pessoa([-.2, 0, 1.8], { cor: '#8c4a3f', pele: '#8a5a3c', mao: 'espada', braco: 'alto', rot: 1.2, esc: 1.2 });
        k.em([3.6, 0, -1.6], () => { k.igreja([.6, 0, -1.2], 1.1); k.casario(5, [0, 0], 1.6, { luz: true }); }); k.barricada([2.2, 0, .6], 2.6, 1.3); for (let i = 0; i < 6; i++) k.pessoa([2.9 + (i % 2) * .4, 0, -.4 + i * .4], { ...SOLDADO, rot: -1.5 }); k.fogo([4, 1.1, -1.6], .5); k.fumaca([4, 1.5, -1.6], '#6b625a', 1.6, 6); k.explosao([1.6, .1, 1.8], .5, .4); k.bosque(6, [-1, -4], 1.6); k.palmeira([5.8, 0, 1.8], 2.2); k.palmeira([-6, 0, 1.4], 2);
      },
    },
    {
      trilho: 'Farroupilha', quando: '1835–1845', onde: 'Rio Grande do Sul', titulo: ['Estancieiros', 'contra o imposto'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'tambor'],
      texto: 'No Sul, quem lidera são pecuaristas ricos. Para eles, a política tarifária do Império prejudica os negócios gaúchos. A Farroupilha chega a proclamar uma república separada, de vida curta. Termina em 1845 não com massacre, mas com negociação, e a província continua no Império. Compare com a Cabanagem: outra base social, outro desfecho.',
      gancho: 'Quantas províncias mais?', camera: { ang: 20, alt: 18, dist: 15.5, alvo: [0, .8, .3] },
      rotulos: [{ t: 'Farrapos', em: [-1.4, 1.9, .8], nota: 'Liderança das elites pecuaristas. A pauta central é econômica e fiscal, com projeto separatista.' }, { t: 'A estância', em: [3.6, 2.2, -2.4], nota: 'A pecuária sustenta a economia gaúcha. A tarifa imperial pesa sobre ela.' }, { t: 'O acordo', em: [3.6, 1.4, 1.8], nota: 'A pacificação de 1845 é negociada e mantém a província dentro do Império.' }],
      cena: k => {
        k.vivo(() => { for (let i = 0; i < 12; i++) k.em([-(i % 4) * 1.15, 0, (Math.floor(i / 4) - 1) * 1.05 + (i % 2) * .2], () => k.cavalo(['#5b3d2a', '#8a6a4a', '#33261f', '#a97a4c'][i % 4], { cor: ['#8a5a3c', '#5b4a34', '#3f5870'][i % 3], calca: '#d9cbb0', chapeu: 'palha', mao: i % 3 ? 'lanca' : 'espada', braco: i % 3 ? undefined : 'alto' })); }, (g, t, p) => g.position.set(-3 + trecho(p, 0, .7) * 2.8, Math.abs(Math.sin(t * (p < .7 ? 5 : 1))) * .04, .8)); k.haste([.8, 0, -.6], ['#3f8a5c', '#a8332c', '#e3b83a'], 2.6, 1);
        k.em([3.8, 0, -2.6], () => { k.casa([0, 0, 0], { esc: 2, parede: '#efe4cb', w: 1.5 }); k.pessoa([-1, 0, 1.3], { ...RETRATO, cor: '#4b3a2c', chapeu: 'palha', barba: true, esc: 1.2 }); }); k.rebanho(14, [-2.6, -3], 2.4, 'boi'); k.cerca([-6, -1.4], [1.6, -1.6], false, .6); k.em([3.6, 0, 1.6], () => { k.surgir(() => k.mesa([0, 0, 0], 1.4, .8, { papeis: 3, h: .5 }), .55, .75); k.pessoa([-1, 0, 0], { ...RETRATO, cor: '#8a5a3c', chapeu: 'palha', rot: 1.57, esc: 1.2 }); k.pessoa([1, 0, 0], { ...RETRATO, cor: '#3a4a63', calca: '#efe4cb', chapeu: 'quepe', rot: -1.57, esc: 1.2 }); k.haste([1.4, 0, -.5], IMPERIO, 2.1, .7); });
        k.fogo([-3.6, 0, 3.4], .3); for (const [x, z] of [[-4.4, 3.2], [-3.6, 4.2], [-2.9, 3.2]] as const) k.pessoa([x, 0, z], { cor: '#5b4a34', chapeu: 'palha', sentada: true, rot: x + 4 }); k.moinho([-5.6, 0, -4.4], 1.1); k.bosque(4, [.4, -5], 1);
      },
    },
    {
      trilho: 'Bahia e Maranhão', quando: '1837–1841', onde: 'Império do Brasil', titulo: ['Um mapa', 'em chamas'], luz: 'noite', chao: 'mapa',
      texto: 'A lista cresce: a Sabinada, na Bahia, entre 1837 e 1838; a Balaiada, no Maranhão, de 1838 a 1841. Some as duas à Cabanagem e à Farroupilha e o mapa inteiro arde, do Norte ao extremo Sul. Não é um só movimento. São tensões locais diferentes que o poder central, frágil, não consegue conter.',
      gancho: 'As elites procuram uma saída', camera: { ang: 6, alt: 48, dist: 15.5, alvo: [.3, .2, 0] },
      rotulos: [{ t: 'Cabanagem', em: [2, 1.4, -2.6], nota: 'Grão-Pará, 1835 a 1840. Base popular, mestiça e indígena.' }, { t: 'Balaiada', em: [3.6, 1.4, -1.5], nota: 'Maranhão, 1838 a 1841. Começa na Regência e só acaba já no Segundo Reinado.' }, { t: 'Sabinada', em: [4.6, 1.3, .6], nota: 'Bahia, 1837 a 1838. Uma das revoltas que mostram a fragilidade do governo regencial.' }, { t: 'Farroupilha', em: [.6, 1.3, 3.6], nota: 'Rio Grande do Sul, 1835 a 1845. Elites pecuaristas e república separatista.' }],
      cena: k => {
        k.mapa({ oeste: -76, leste: -30, sul: -34, norte: 6, largura: 11, terra: '#c9b788', destaque: [{ paises: ['Brazil'], cor: '#8fa863', alto: .2 }] });
        ([[-49, -2.4, '#a98a5a', 'palha'], [-44.6, -4, '#8c4a3f', 'lenco'], [-39, -12.6, '#4b6a7a', 'cartola'], [-52.6, -30, '#8a5a3c', 'palha']] as const).forEach(([lo, la, cor, chapeu], i) => { const p = k.geo(lo, la); k.em([p[0], .2, p[2]], () => { k.brotar(() => { k.multidao(7, [0, .1], [.9, .6], { cor, chapeu, braco: 'alto', mao: i === 3 ? 'espada' : 'lanca' }); }, [0, 0, 0], i * .15, i * .15 + .2); k.fogo([.1, 0, -.4], .22, false); k.fumaca([.1, .3, -.4], '#6b625a', .9, 4); }); });
        const rj = k.geo(-43.2, -22.4); k.em([rj[0], .2, rj[2]], () => { k.palacio([-.2, 0, 0], { w: 1.5, esc: .5, cor: '#efe2c2', luz: true }); k.pessoa([.4, 0, .2], { ...RETRATO, cor: '#26282b', chapeu: 'cartola' }); });
      },
    },
    {
      trilho: 'Maioridade', quando: '1840', onde: 'Rio de Janeiro', titulo: ['Adulto', 'por decisão política'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino', 'tambor'],
      texto: 'A Constituição exige dezoito anos. Dom Pedro II tem quatorze. Em 1840, políticos cansados da instabilidade o declaram maior assim mesmo: é o Golpe da Maioridade, que contraria a própria lei. A coroação só vem depois, em 18 de julho de 1841. Começa o Segundo Reinado, que vai durar quase meio século.',
      gancho: '', camera: { ang: -16, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Dom Pedro II', em: [0, 2.3, -1], nota: 'Tem 14 anos. O governo pessoal mais direto só se firma nos anos seguintes.' }, { t: 'Articuladores', em: [2.6, 1.7, -.4], nota: 'Apostam que um imperador reconhecido encerra a crise, mesmo sem a idade legal.' }, { t: 'A Constituição', em: [-2.8, 1.6, .8], nota: 'Previa maioridade aos 18. Por isso o ato é chamado de golpe, embora tenha tido apoio.' }],
      cena: k => {
        k.palacio([0, 0, -3.6], { w: 5.2, cor: '#efe2c2', cupula: true }); k.bloco('#c9b78f', [0, 0, -1.2], [3.2, .38, 1.4]); k.bloco('#a8433a', [0, .006, 1.4], [1.3, .02, 3.8]); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#2f5a44', calca: '#efe4cb', esc: 1.12 }), (g, t) => { g.position.set(0, .38, -1.1); g.rotation.y = Math.sin(t * .6) * .25; });
        k.vivo(() => { k.anel(TINTA.ouro, [0, 0, 0], .13, .025); for (let i = 0; i < 6; i++) k.cone(TINTA.ouro, [Math.sin(i * 1.047) * .13, .06, Math.cos(i * 1.047) * .13], .03, .1, 4); }, (g, t, p) => { g.position.set(0, 2.2 - trecho(p, .3, .85) * .98, -1.1); g.rotation.y = t * .4; }); for (const [x, z] of [[1.1, -1.2], [2.2, -.6], [2.8, .1], [-1.1, -1.2]] as const) k.pessoa([x, Math.abs(x) < 1.5 ? .38 : 0, z], { ...RETRATO, cor: ELITE[Math.round(Math.abs(x)) % 4], barba: true, rot: x > 0 ? -.8 : .8, esc: 1.25 });
        k.em([-2.9, 0, .6], () => { k.coluna([0, 0, 0], .9); k.em([0, .98, 0], () => k.livro([0, 0, 0], .36, '#2f5a44')); }); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.pessoa([s * 1.05, 0, .4 + i * .6], { ...SOLDADO, rot: -s * 1.57 }); k.multidao(16, [-3.6, 3], [3.4, 1.8], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a', '#5b4a3c'], braco: 'alto', olhar: [3, -3] }); k.multidao(16, [3.8, 3], [3.4, 1.8], { cores: ELITE, chapeu: 'cartola', olhar: [-3, -3] }); for (const x of [-2.2, 2.2]) k.haste([x, 0, -1.6], IMPERIO, 2.8, 1); k.cair('papel', 50, 5); for (const x of [-4.6, 4.6]) k.lampiao([x, 0, -1.2], 1.8);
      },
    },
  ],
};

export const segundoReinado: Narrativa = {
  id: 'summary-historia-brasil-imperio-segundo-reinado-1840-1889', materia: 'historia', nome: 'Estável para quem?',
  fecho: 'A estabilidade do Império se apoiou no café e no trabalho escravizado, que o fim do tráfico deslocou em vez de acabar. A guerra no Prata deixou um Exército forte, e esse Exército cobraria seu lugar.',
  atos: [
    {
      trilho: 'Dois partidos', quando: 'A partir de 1840', onde: 'Parlamento do Império', titulo: ['Troca o partido,', 'fica a elite'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Dom Pedro II usa o Poder Moderador com mais habilidade que o pai. Alterna no governo o Partido Liberal e o Partido Conservador. Os nomes mudam, a base nem tanto: os dois representam as mesmas elites proprietárias, e as diferenças de programa são moderadas. A estabilidade vem desse revezamento arbitrado pelo imperador.',
      gancho: 'E de onde sai o dinheiro?', camera: { ang: 12, alt: 25, dist: 14.5, alvo: [0, .9, -.1] },
      rotulos: [{ t: 'Dom Pedro II', em: [0, 2.6, 1], nota: 'Arbitra a disputa com o Poder Moderador: escolhe ministério e pode dissolver a Câmara.' }, { t: 'Liberais', em: [-3, 1.8, -.6], nota: 'Um dos dois grandes partidos. As divergências com o rival existem, mas são moderadas.' }, { t: 'Conservadores', em: [3, 1.8, -.6], nota: 'Também representa proprietários rurais e urbanos. Ninguém ali questiona a base escravista.' }],
      cena: k => {
        k.bloco('#3f5a44', [0, .005, .4], [8.4, .02, 5.4]); k.plenario([0, 0, .2], { filas: 4, r: 2.6, pessoa: { ...RETRATO, barba: true }, cores: ['#7a3a34', '#7a3a34', '#2f4a63', '#2f4a63'], cor: '#6b4630' }); k.bloco('#b9a98a', [0, 0, 1.4], [2, .36, 1.4]); k.vivo(() => k.pessoa([0, 0, 0], { ...PEDRO, cor: '#26282b', chapeu: undefined, barba: true }), (g, t) => { g.position.set(0, .36, 1.4); g.rotation.y = Math.sin(t * .6) * .9; });
        k.vivo(() => { k.viga(TINTA.ouro, [-1, 0, 0], [1, 0, 0], .03, 8); for (const s of [-1, 1]) { k.viga(TINTA.ouro, [s, 0, 0], [s, -.4, 0], .012); k.cilindro(TINTA.ouro, [s, -.45, 0], .26, .05, .2, 18); k.esfera(s > 0 ? '#7a3a34' : '#2f4a63', [s, -.3, 0], .13); } }, (g, t) => { g.position.set(0, 2.9, -1.2); g.rotation.z = Math.sin(t * .6) * .22; }); k.cilindro(TINTA.ouro, [0, .72, -1.2], .04, 2.2);
        for (const x of [-4.6, 4.6]) k.haste([x, 0, -1.8], IMPERIO, 2.5, .8);
      },
    },
    {
      trilho: 'O café avança', quando: 'Século XIX', onde: 'Vale do Paraíba', titulo: ['O verde', 'que paga o Império'], luz: 'tarde', chao: 'grama', fundo: 'serra', som: ['passaros', 'vento', 'sino'],
      texto: 'O café toma do açúcar o lugar de principal exportação. Ocupa primeiro o Vale do Paraíba e, mais tarde, o oeste paulista, onde dispara no fim do século. Ele equilibra as contas do Império e concentra riqueza nos grandes fazendeiros, que ganham voz decisiva no governo. Quem planta e colhe são pessoas escravizadas.',
      gancho: 'A Inglaterra vai apertar o cerco', camera: { ang: -20, alt: 22, dist: 16, alvo: [0, .8, .2] },
      rotulos: [{ t: 'O cafezal', em: [-2.4, 1.2, 2.4], nota: 'Desloca o eixo econômico do Nordeste para o Sudeste ao longo do século XIX.' }, { t: 'A casa-grande', em: [3.4, 2.5, -2.2], nota: 'Os barões do café influenciam as decisões do governo imperial. Riqueza vira poder político.' }, { t: 'O terreiro', em: [2.6, 1, 1.4], nota: 'O grão seca ao sol antes do embarque. Todo o processo depende do trabalho escravizado.' }],
      cena: k => {
        k.lavoura('cafe', [-2.6, 2.4], 15, 8, .44); for (let i = 0; i < 10; i++) k.pessoa([-5.4 + (i % 5) * 1.3, 0, .9 + Math.floor(i / 5) * 1.9], { ...ESCRAVIZADO, saia: i % 3 === 1 ? '#a99a7a' : undefined, chapeu: i % 2 ? 'lenco' : 'palha', braco: 'alto', rot: i });
        k.palacio([3.4, 0, -3], { w: 4, cor: '#f2ead8', teto: TINTA.telha }); k.pessoa([2.8, .1, -1.4], { ...RETRATO, cor: '#efe8d6', chapeu: 'palha', barba: true, esc: 1.3 }); k.bloco('#c8a878', [3, .01, 1.4], [4, .04, 2.6]); for (let i = 0; i < 5; i++) k.com('terra', () => k.esfera('#5e3626', [1.6 + i * .7, .03, 1 + (i % 2) * .8], .34, [1, .3, 1], 2)); for (let i = 0; i < 4; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...ESCRAVIZADO, mao: 'enxada' }), (g, t) => { g.position.set(1.8 + i * .8, .04, 1.9 + Math.sin(t * .5 + i) * .4); g.rotation.y = i * .7 + 2; });
        k.em([-4, 0, -2.6], () => { k.bloco('#d9cbb0', [0, 0, 0], [4, .9, .9]); k.telhado(TINTA.telha, [0, .9, 0], 4.2, .5, 1.2); for (let i = 0; i < 5; i++) k.bloco('#4a3a2c', [-1.6 + i * .8, 0, .46], [.24, .55, .03]); }); k.percurso(() => { for (let i = 0; i < 5; i++) k.em([-i * .95, 0, 0], () => { k.cavalo('#7a6248'); k.com('pano', () => { for (const s of [-.17, .17]) k.esfera('#c9b38a', [-.03, .43, s], .13, [1.15, 1, .7], 2); }); }); }, [[-6, 0, -.8], [6, 0, -.6]], { laco: 30 }); k.palmeira([.8, 0, -3.4], 2.2); k.palmeira([6, 0, -1.6], 2.2); k.sacos(6, [4.8, .2], .5);
      },
    },
    {
      trilho: 'Fim do tráfico', quando: '1850', onde: 'Costa brasileira', titulo: ['Acaba a rota,', 'não a escravidão'], luz: 'guerra', chao: 'mar', fundo: 'costa', som: ['mar', 'artilharia', 'vento'],
      texto: 'Navios de guerra britânicos perseguem negreiros no Atlântico. Sob essa pressão, e com capital interessado em outros negócios, o Brasil aprova a Lei Eusébio de Queirós em 1850. A importação acaba. A escravidão não: cresce o comércio interno, que arranca pessoas do Nordeste e as vende para o café do Sudeste. São mais 38 anos até 1888.',
      gancho: 'Uma guerra vai mudar o Exército', camera: { ang: 18, alt: 20, dist: 16, alvo: [0, .9, .2] },
      rotulos: [{ t: 'Marinha britânica', em: [-2.8, 2.6, 2.6], nota: 'O Reino Unido já havia proibido o próprio tráfico e passou a reprimir o dos outros no mar.' }, { t: 'Navio negreiro', em: [2, 2.4, 3.4], nota: 'Interceptado. Com a lei de 1850, a entrada de africanos escravizados é encerrada.' }, { t: 'Comércio interno', em: [2.4, 1.4, -1.6], nota: 'Famílias são separadas e vendidas entre províncias. O fim do tráfico não foi o fim da escravidão.' }],
      cena: k => {
        k.vivo(() => { k.caravela(1.75, null); k.haste([-1.2, .8, 0], ['#efe8d6', '#a8332c', '#efe8d6'], 1, .5); }, (g, t, p) => { g.position.set(-5 + trecho(p, 0, .7) * 2.4, Math.sin(t * .8) * .05, 2.4); g.rotation.set(0, .12, Math.sin(t * .6) * .02); }); k.vivo(() => k.caravela(1.3, null), (g, t, p) => { g.position.set(1.4 + p * .8, Math.sin(t * .9 + 1) * .05, 3.6); g.rotation.z = Math.sin(t * .7) * .025; }); k.explosao([.2, .15, 3], .5, .2); k.explosao([.8, .15, 4.6], .45, .7); k.fumaca([-2, .8, 2.8], '#cfc8bb', 1, 4);
        k.em([1.4, 0, -2], () => { k.com('terra', () => k.bloco('#b59a6c', [0, -.4, 0], [11, .5, 3.6])); k.marcha(10, [-4.8, .1, .6], [3.6, .1, .4], { ...ESCRAVIZADO, colunas: 1, passo: .55, ate: 1 }); k.vivo(() => k.cavalo('#4a3325', { ...RETRATO, cor: '#4b3a2c', chapeu: 'palha' }), (g, t, p) => { g.position.set(-3.6 + p * 8, .1 + Math.abs(Math.sin(t * 3)) * .02, 1.2); }); k.em([0, .1, 0], () => { k.casario(6, [-1, -1], 2); k.lavoura('cafe', [3.4, -.9], 6, 3, .4); }); for (const x of [-4.4, 1.6, 5]) k.palmeira([x, .1, -.8], 1.9); });
      },
    },
    {
      trilho: 'Guerra do Paraguai', quando: '1864–1870', onde: 'Bacia do Prata', titulo: ['A maior guerra', 'da América do Sul'], luz: 'guerra', chao: 'lama', fundo: 'colinas', som: ['artilharia', 'tambor', 'fogo'],
      texto: 'Brasil, Argentina e Uruguai formam a Tríplice Aliança contra o Paraguai de Solano López. Pesam fronteiras disputadas, a navegação dos rios da região e a crise política uruguaia. São seis anos do conflito mais sangrento do continente. O Paraguai perde grande parte dos homens adultos e leva décadas para se recuperar.',
      gancho: 'Quem volta mais forte?', camera: { ang: -22, alt: 18, dist: 16, alvo: [0, .8, .2] },
      rotulos: [{ t: 'Tríplice Aliança', em: [-3.2, 1.9, 1], nota: 'Brasil, Argentina e Uruguai. Aliados na guerra, com interesses próprios na região.' }, { t: 'Paraguaios', em: [3.4, 1.7, .4], nota: 'A população masculina adulta foi drasticamente reduzida ao longo do conflito.' }, { t: 'O rio', em: [0, 1.6, 4], nota: 'Navegar pela Bacia do Prata era vital para o comércio. O controle dos rios está entre as causas.' }],
      cena: k => {
        k.agua([0, .02, 4.4], 15, 1.9); k.vivo(() => { k.vapor(1.1, '#4a4f52'); k.haste([-1.1, .5, 0], IMPERIO, .8, .35); }, (g, t) => g.position.set(-1.6 + Math.sin(t * .12) * 1.2, .04 + Math.sin(t) * .02, 4.4));
        k.marcha(24, [-6.6, 0, .9], [-1.8, 0, .7], { cor: '#3a4a63', calca: '#d9cbb0', chapeu: 'quepe', mao: 'fuzil', colunas: 5, passo: .55, ate: .7 }); ([[-4.8, -1.2, IMPERIO], [-4, -1.6, ['#7fb2d0', '#efe8d6', '#7fb2d0']], [-3.2, -1.2, ['#efe8d6', '#3f7fae', '#efe8d6', '#3f7fae']]] as const).forEach(([x, z, c]) => k.haste([x, 0, z], c, 2.4, .8));
        k.barricada([2.2, 0, .5], 3.4, 1.57); k.multidao(20, [3.8, .5], [2, 3.2], { cor: '#a8433a', calca: '#e4d8bf', chapeu: 'quepe', mao: 'fuzil', olhar: [-6, 0] }); k.haste([4.6, 0, -1.6], ['#a8332c', '#efe8d6', '#2f4f8a'], 2.4, .8); for (const z of [-1, 1.8]) { k.canhao([2.8, 0, z], -1.57, 1.3); k.canhao([-2.4, 0, z - .2], 1.57, 1.3); }
        k.explosao([.2, .1, -.2], .8, .05); k.explosao([1, .1, 1.7], .7, .4); k.explosao([-.6, .1, 1.4], .6, .75); k.fumaca([.4, .1, -1.6], '#857c72', 1.8, 7); k.em([4.4, 0, -3.2], () => { k.igreja([0, 0, 0], 1, { cor: '#b9a98a' }); k.fogo([.6, .8, .4], .35, false); }); k.barracaDeCampanha([-5.6, 0, -3], 1.1); k.barracaDeCampanha([-4.2, 0, -3.6], 1.1);
      },
    },
    {
      trilho: 'A volta da tropa', quando: 'Depois de 1870', onde: 'Rio de Janeiro', titulo: ['O Exército', 'descobre seu peso'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['tambor', 'multidao', 'sino'],
      texto: 'O Brasil vence, mas a guerra muda quem volta. O Exército retorna mais coeso, consciente da própria força e do seu lugar no país. Isso pesará no movimento abolicionista e, em 1889, na Proclamação da República. A guerra que consagrou o Império ajudou a formar a instituição que o derrubaria.',
      gancho: '', camera: { ang: 16, alt: 20, dist: 15.5, alvo: [0, .9, .1] },
      rotulos: [{ t: 'O Exército', em: [-.8, 1.6, 1.2], nota: 'Sai da guerra como instituição política: mais unido e com voz própria.' }, { t: 'O imperador', em: [0, 2.7, -2], nota: 'Vence a guerra e perde, aos poucos, a obediência automática dos militares.' }, { t: 'A cidade', em: [3.8, 1.6, 2.2], nota: 'Nas ruas, a escravidão continua. Militares e abolicionistas vão se aproximar nas décadas seguintes.' }],
      cena: k => {
        k.palacio([0, 0, -3.8], { w: 5.2, cor: '#efe2c2', cupula: true }); k.bloco('#c9b78f', [0, 0, -1.9], [2.6, .5, 1]); k.pessoa([0, .5, -1.8], { ...PEDRO, cor: '#26282b', chapeu: 'cartola', barba: true }); k.pessoa([.6, .5, -1.9], { ...RETRATO, cor: '#4a3a52', saia: '#4a3a52', esc: 1.2 });
        k.marcha(28, [-7, 0, .9], [3.4, 0, .9], { cor: '#3a4a63', calca: '#efe4cb', chapeu: 'quepe', mao: 'fuzil', colunas: 4, passo: .55, ate: 1 }); k.percurso(() => { k.cavalo('#33261f', { ...RETRATO, cor: '#2f3f5c', chapeu: 'quepe', barba: true, mao: 'espada', braco: 'alto' }); }, [[-5.6, 0, .9], [4.8, 0, .9]], { ate: 1 }); k.arco([4.8, 0, -.4], { rot: Math.PI / 2 });
        k.multidao(26, [-1, 3.4], [8, 1.6], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a', '#5b4a3c'], braco: 'alto', olhar: [0, -3] }); k.em([4, 0, 3], () => { for (let i = 0; i < 3; i++) k.pessoa([i * .5, 0, (i % 2) * .4], { ...ESCRAVIZADO, mao: 'saco', rot: -2 }); }); for (const x of [-2.4, 2.4]) k.haste([x, 0, -1.6], IMPERIO, 2.8, 1); for (const x of [-4.4, 1.6]) k.lampiao([x, 0, -.8], 1.8); k.cair('papel', 60, 6);
      },
    },
  ],
};

export const declinioImperio: Narrativa = {
  id: 'summary-historia-brasil-imperio-o-declinio-do-segundo-reinado', materia: 'historia', nome: 'Um Império sem defensores',
  fecho: 'As leis graduais adiaram a abolição, e a Lei Áurea veio sem indenizar proprietários nem libertos. Igreja, Exército e fazendeiros se afastaram um a um. Em 1889, quase ninguém saiu à rua para defender a coroa.',
  atos: [
    {
      trilho: 'Ventre Livre', quando: '1871', onde: 'Fazenda de café', titulo: ['Livre no papel,', 'preso na fazenda'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: 'A Lei do Ventre Livre declara livres os filhos de mães escravizadas nascidos a partir dali. Mas a criança fica sob tutela do senhor até os oito anos. Depois, ele escolhe: recebe indenização do Estado ou a mantém trabalhando até os 21. A lei é gradual de propósito, para não romper com os donos de escravos.',
      gancho: 'E quem já envelheceu trabalhando?', camera: { ang: 18, alt: 19, dist: 14, alvo: [0, .7, .3] },
      rotulos: [{ t: 'Mãe e filho', em: [-.8, 1.4, 1.2], nota: 'Ela continua escravizada. Ele nasce livre na lei e tutelado na prática.' }, { t: 'O proprietário', em: [2, 1.7, .4], nota: 'Aos oito anos da criança, decide entre a indenização e o trabalho dela até os 21.' }, { t: 'A senzala', em: [-4, 1.6, -2], nota: 'A lei não libertou ninguém que já fosse escravizado. O efeito imediato foi pequeno.' }],
      cena: k => {
        k.em([-4, 0, -2.2], () => { k.bloco('#d9cbb0', [0, 0, 0], [4, .9, .9]); k.telhado(TINTA.palha, [0, .9, 0], 4.3, .6, 1.4); for (let i = 0; i < 5; i++) k.bloco('#4a3a2c', [-1.6 + i * .8, 0, .46], [.24, .55, .03]); }); k.palacio([3.6, 0, -3], { w: 3.8, cor: '#f2ead8', teto: TINTA.telha });
        k.pessoa([-1, 0, .9], { ...ESCRAVIZADO, saia: '#a99a7a', chapeu: 'lenco', rot: .7, esc: 1.35 }); k.vivo(() => k.pessoa([0, 0, 0], { ...ESCRAVIZADO, descalco: true, esc: .8 }), (g, t) => { g.position.set(-.45 + Math.sin(t * .5) * .1, 0, 1.25); g.rotation.y = .8 + Math.sin(t * .7) * .3; }); k.pessoa([1.9, 0, .2], { ...RETRATO, cor: '#efe8d6', chapeu: 'palha', barba: true, rot: -1, esc: 1.4 }); k.mesa([2.9, 0, 1], 1.3, .7, { papeis: 4, h: .5 }); k.em([3.1, .5, 1], () => k.moedas([0, 0, 0], 5)); k.pessoa([3, 0, .4], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', esc: 1.25 });
        k.lavoura('cafe', [-3, 3.6], 13, 4, .44); for (let i = 0; i < 6; i++) k.pessoa([-5.4 + i * .95, 0, 2.6 + (i % 2) * 1.2], { ...ESCRAVIZADO, esc: i % 3 === 1 ? .82 : 1, chapeu: i % 2 ? 'lenco' : undefined, braco: 'alto', rot: i }); k.cerca([-6, -.6], [.6, -1.4], false, .6); k.palmeira([.4, 0, -3.6], 2.2); k.bosque(4, [6, 2.4], .9);
      },
    },
    {
      trilho: 'Sexagenários', quando: '1885', onde: 'Estrada da fazenda', titulo: ['Liberdade', 'depois dos sessenta'], luz: 'inverno', chao: 'grama', fundo: 'campos', som: ['vento', 'sino'],
      texto: 'Em 1885, a Lei dos Sexagenários liberta quem tem 60 anos ou mais. Com uma condição: prestar serviços ao antigo senhor por até três anos, com dispensa aos 65. Poucas pessoas chegavam a essa idade sob a escravidão. O alcance é pequeno, e a pressão pela abolição completa cresce.',
      gancho: 'Enquanto isso, a Igreja se afasta', camera: { ang: -20, alt: 18, dist: 13.5, alvo: [0, .8, .4] },
      rotulos: [{ t: 'O liberto', em: [-.2, 1.5, 1.2], nota: 'Livre pela lei, mas obrigado a servir por mais até três anos. Aos 65, a obrigação caía.' }, { t: 'A porteira', em: [1.6, 1.5, .4], nota: 'Depois de uma vida de trabalho forçado, a saída vem sem terra nem reparação.' }, { t: 'Os que ficam', em: [-4, 1.3, -.4], nota: 'A imensa maioria segue escravizada. Pouca gente chegava aos 60 anos naquelas condições.' }],
      cena: k => {
        k.bloco('#b59a6c', [0, .004, 1.6], [16, .012, 1.4]); k.cerca([1.6, -5], [1.6, .8], false, .8); k.cerca([1.6, 2.4], [1.6, 5], false, .8); for (const z of [.8, 2.4]) k.cilindro(TINTA.madeira, [1.6, 0, z], .09, 1.5); k.girar(() => { k.bloco(TINTA.madeira, [.6, .3, 0], [1.2, .07, .05]); k.bloco(TINTA.madeira, [.6, .7, 0], [1.2, .07, .05]); }, [1.6, 0, .8], 0); 
        k.vivo(() => { k.pessoa([0, 0, 0], { ...ESCRAVIZADO, barba: true, andando: true, esc: 1.35 }); k.viga(TINTA.madeira, [.24, 0, .3], [.2, .55, .2], .02); }, (g, _t, p) => { g.position.set(-1.6 + p * 2.6, 0, 1.6); g.rotation.y = Math.PI / 2; }); k.pessoa([-1.9, 0, .9], { ...ESCRAVIZADO, saia: '#a99a7a', chapeu: 'lenco', rot: 1.2, esc: 1.3 }); k.vivo(() => k.cavalo('#4a3325', { ...RETRATO, cor: '#efe8d6', chapeu: 'palha', barba: true }), (g, t) => { g.position.set(-.4, Math.abs(Math.sin(t * 1.3)) * .015, -.4); g.rotation.y = -1.1; g.scale.setScalar(1.2); });
        k.lavoura('cafe', [-4, -1.6], 9, 5, .44); for (let i = 0; i < 7; i++) k.pessoa([-5.6 + (i % 4) * .95, 0, -.4 - Math.floor(i / 4) * 1.4], { ...ESCRAVIZADO, chapeu: i % 2 ? 'lenco' : 'palha', mao: i % 2 ? 'enxada' : undefined, rot: i }); k.palacio([-3, 0, -5], { w: 3.4, cor: '#f2ead8', teto: TINTA.telha }); k.bosque(6, [5, -3], 1.6); k.casa([5, 0, 3.6], { esc: 1.1, parede: '#c9b08a', teto: TINTA.palha }); k.pedras(8, [4, 2.8], 1.8);
      },
    },
    {
      trilho: 'Questão Religiosa', quando: '1872–1875', onde: 'Olinda e Pará', titulo: ['Bispos', 'na prisão'], luz: 'noite', chao: 'palco', fundo: 'nave', som: ['sino'],
      texto: 'A Igreja é ligada ao Estado pelo padroado, e ordens do papa só valem com o aval do imperador, o beneplácito. Os bispos de Olinda e do Pará seguem Roma, contra a maçonaria, e mandam excluir maçons das irmandades. O imperador se opõe. Eles não recuam e são presos. A anistia vem em 1875, mas parte do clero já se afastou.',
      gancho: 'Os quartéis também reclamam', camera: { ang: 14, alt: 21, dist: 13.5, alvo: [0, .9, -.2] },
      rotulos: [{ t: 'O bispo', em: [0, 2, -.6], nota: 'Obedece ao papa e não ao beneplácito. Recusa voltar atrás e acaba preso.' }, { t: 'Os maçons', em: [2.8, 1.6, .8], nota: 'Presentes na política do Império e nas irmandades, das quais deveriam ser excluídos.' }, { t: 'A ordem imperial', em: [-2.4, 1.6, 1.2], nota: 'O Estado mandava na Igreja oficial. O conflito mostrou o custo dessa união.' }],
      cena: k => {
        k.altar([0, 0, -2.6], 1.3); k.bloco('#7a2b33', [0, .005, .6], [1.4, .02, 6]); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, tunica: true, cor: '#6a3a6a', chapeu: 'mitra', mao: 'cruz', esc: 1.45 }), (g, t) => { g.position.set(0, .02, -.9); g.rotation.y = Math.sin(t * .5) * .2; });
        for (const x of [-1, 1]) k.pessoa([x, 0, -1.2], { ...RETRATO, tunica: true, cor: '#2b2726', mao: 'livro', esc: 1.2 }); k.marcha(4, [-4.6, 0, 3.6], [-1.3, 0, .6], { ...SOLDADO, colunas: 2, ate: .7 }); k.pessoa([-1.9, 0, .5], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', mao: 'livro', rot: 2.2, esc: 1.25 }); k.marcha(6, [1.8, 0, .2], [4.8, 0, 3], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', barba: true, colunas: 2, de: .2, ate: .95 });
        for (const x of [-2.6, 2.6]) k.bancos(4, [x, 2.6], 2.6, .75, { cor: '#4a4540' }); k.velas(6, [-1.2, .4, -2.2], .3); k.velas(6, [1.2, .4, -2.2], .3); k.foco = { em: [0, 2, -1.4], forca: 9, cor: '#ffce8a' };
      },
    },
    {
      trilho: 'Questão Militar', quando: '1883–1887', onde: 'Quartel e jornal', titulo: ['Farda', 'também fala'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['tambor', 'maquinas', 'multidao'],
      texto: 'Oficiais criticam autoridades civis na imprensa e são punidos por isso. Para eles, a farda não tira o direito de falar de política. Para o governo, tira. É um Exército que se fortaleceu na Guerra do Paraguai e não aceita mais lugar de coadjuvante. A cada punição, mais um grupo de oficiais se distancia da coroa.',
      gancho: 'E então vem o 13 de maio', camera: { ang: -14, alt: 20, dist: 14.5, alvo: [0, .8, .2] },
      rotulos: [{ t: 'O jornal', em: [-3, 2, .4], nota: 'A imprensa vira campo de batalha. É nela que os oficiais criticam ministros.' }, { t: 'Oficial punido', em: [.6, 1.7, .8], nota: 'As punições geram solidariedade entre militares e aumentam o desgaste com o governo.' }, { t: 'O quartel', em: [3.6, 2.4, -2], nota: 'Desde a guerra, o Exército é mais coeso. Ideias republicanas e positivistas circulam entre os jovens.' }],
      cena: k => {
        k.em([-3.2, 0, 0], () => { k.bloco('#c9b99a', [0, 0, -1.4], [3.2, 2, .2]); for (const [i, j] of [[-1.5, 1.1], [1.5, 1.1]] as const) k.cilindro(TINTA.madeira, [i, 0, j], .06, 2); k.telhado(TINTA.telha, [0, 2, -.1], 3.6, .6, 2.8); k.prensa([-.5, 0, 0], 1); k.pessoa([.5, 0, .3], { cor: '#5b4a3c', rot: -1.6, esc: 1.2 }); k.caixas(3, [1, -.7], .3); }); k.placa('JORNAL', [-3.2, 1.75, 1.2], { w: 1.4, h: .36, fundo: '#efe4cb', tinta: '#2b2726' });
        for (let i = 0; i < 9; i++) k.vivo(() => k.bloco(TINTA.papel, [0, 0, 0], [.32, .012, .24]), (g, t) => { const u = (t * .09 + i / 9) % 1; g.position.set(-2.4 + u * 5.6, 1 + Math.sin(u * 3.1) * 1.4, .6 + Math.sin(i) * .8); g.rotation.set(u * 5, u * 3, 0); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 8) + .001); });
        k.pessoa([.6, 0, .6], { ...RETRATO, cor: '#2f3f5c', calca: '#2f3f5c', barba: true, rot: .9, esc: 1.4 }); k.pessoa([1.6, 0, 1.2], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', mao: 'livro', rot: -2, esc: 1.3 }); k.em([3.8, 0, -2.4], () => { k.palacio([0, 0, 0], { w: 4, cor: '#d9c7a2' }); for (const x of [-1.6, 1.6]) k.haste([x, 0, 1.2], IMPERIO, 2.4, .8); }); k.multidao(16, [3.6, .8], [3, 2], { cor: '#3a4a63', calca: '#3a4a63', chapeu: 'quepe', olhar: [-3, .6] }); k.passantes(9, [-.4, 3.6], [9, 1.4], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a'], mao: 'livro' }); for (const x of [-5.2, 1.2]) k.lampiao([x, 0, 2.2], 1.8);
      },
    },
    {
      trilho: 'Lei Áurea', quando: '1888', onde: 'Rio de Janeiro', titulo: ['Enfim livres,', 'e sem nada'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'tambor', 'sino'],
      texto: 'Em 1888, a Lei Áurea extingue a escravidão. É conquista de uma luta longa, e a festa toma a rua. Mas a lei não traz nenhuma medida para quem foi libertado. Os grandes cafeicultores também reclamam, por outro motivo: queriam indenização pela perda. Sentem-se traídos e largam a monarquia. A coroa perde seu último apoio de peso.',
      gancho: 'Quem ainda defende o imperador?', camera: { ang: 16, alt: 19, dist: 15, alvo: [0, .8, .4] },
      rotulos: [{ t: 'A festa', em: [0, 1.6, 1.8], nota: 'Escravizados, libertos e abolicionistas lutaram por décadas. A lei confirma o que a pressão impôs.' }, { t: 'Cafeicultores', em: [4.2, 1.6, -.2], nota: 'Contrariados pela falta de indenização, parte deles adere à causa republicana.' }, { t: 'O dia seguinte', em: [-4.2, 1.4, 1], nota: 'Sem terra, escola ou reparação prevista na lei, a liberdade começa em desvantagem.' }],
      cena: k => {
        k.palacio([0, 0, -3.8], { w: 5.2, cor: '#efe2c2', cupula: true }); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; k.vivo(() => k.pessoa([0, 0, 0], { cor: ['#c98a2e', '#8c4a3f', '#efe4cb', '#4b6a7a', '#7a5a8a'][i % 5], pele: i % 3 ? '#4d3125' : '#5e3b28', saia: i % 2 ? '#efe4cb' : undefined, braco: 'alto', esc: 1.15 }), (g, t) => { const b = a + t * .2; g.position.set(Math.sin(b) * 2.1, Math.abs(Math.sin(t * 4 + i)) * .09, 1.8 + Math.cos(b) * 1.3); g.rotation.y = b + Math.PI / 2; }); }
        for (const x of [-.4, .4]) k.em([x, 0, 1.8], () => { k.cilindro('#8a5a35', [0, 0, 0], .16, .42, .2, 16); k.cilindro('#efe4cb', [0, .42, 0], .2, .03, .2, 16); k.pessoa([0, 0, -.42], { cor: '#efe4cb', pele: '#4d3125', esc: 1.15 }); }); k.multidao(22, [0, 4], [8, 1.2], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a', '#efe4cb'], braco: 'alto', olhar: [0, -3] });
        k.em([4.4, 0, -.4], () => k.multidao(6, [0, 0], [1.6, 1], { ...RETRATO, cores: ELITE, chapeu: 'palha', barba: true, olhar: [2, -1] })); k.marcha(5, [-3.4, 0, .8], [-6.6, 0, 1.6], { ...ESCRAVIZADO, mao: 'saco', colunas: 1, passo: .6, de: .3, ate: 1 }); for (const x of [-2.4, 2.4]) k.haste([x, 0, -1.8], IMPERIO, 2.8, 1); k.cair('papel', 90, 6); for (const x of [-4.4, 3.2]) k.lampiao([x, 0, -1.2], 1.8); k.palmeira([5.8, 0, -2], 2.1);
      },
    },
    {
      trilho: '15 de novembro', quando: '1889', onde: 'Rio de Janeiro', titulo: ['A coroa cai', 'em silêncio'], luz: 'inverno', chao: 'mar', fundo: 'costa', som: ['mar', 'tambor', 'vento'],
      texto: 'Em 15 de novembro de 1889, oficiais comandados pelo marechal Deodoro depõem dom Pedro II. Quase não há resistência armada. Somam-se militares, cafeicultores contrariados e setores urbanos com ideias republicanas e positivistas. Dias depois, o imperador embarca para o exílio na Europa. Acabam quase sete décadas de Império.',
      gancho: '', camera: { ang: -18, alt: 19, dist: 14.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Dom Pedro II', em: [.8, 1.8, .7], nota: 'Deposto sem combate. O exílio na Europa começa poucos dias depois.' }, { t: 'Deodoro', em: [-2.8, 2, -.4], nota: 'Marechal que comanda a tropa e será o primeiro presidente da República.' }, { t: 'Quem não veio', em: [-.4, 1.2, -1.8], nota: 'A falta de defensores mostra o esvaziamento da monarquia. O povo pouco participou da mudança.' }],
      cena: k => {
        k.porto([-.6, -.8], 10, { fundo: 3.8, carga: false }); k.vivo(() => k.pessoa([0, 0, 0], { ...PEDRO, cor: '#26282b', calca: '#26282b', chapeu: 'cartola', barba: true, andando: true }), (g, _t, p) => { g.position.set(-.6 + trecho(p, .1, .9) * 2.2, .1, -.1 + trecho(p, .1, .9) * .8); g.rotation.y = 1.2; }); k.vivo(() => { k.pessoa([0, 0, 0], { ...RETRATO, cor: '#4a3a52', saia: '#3f3a52', chapeu: 'lenco', andando: true, esc: 1.2 }); k.pessoa([-.5, 0, -.3], { ...RETRATO, cor: '#26282b', mao: 'mala', andando: true, esc: 1.2 }); }, (g, _t, p) => { g.position.set(-1.3 + trecho(p, .1, .9) * 2, .1, -.3 + trecho(p, .1, .9) * .7); g.rotation.y = 1.2; });
        k.em([-2.9, .1, -.6], () => k.cavalo('#5b3d2a', { ...RETRATO, cor: '#2f3f5c', chapeu: 'quepe', barba: true, mao: 'espada' }), .2, 1.2); for (let i = 0; i < 8; i++) k.pessoa([-4.9 + (i % 4) * .5, .1, .3 + Math.floor(i / 4) * .5], { ...SOLDADO, rot: 1.4 }); k.vivo(() => k.vapor(1.6, '#33383c'), (g, t) => { g.position.set(5.2, Math.sin(t * .8) * .05, 2.4); g.rotation.z = Math.sin(t * .6) * .012; }); k.viga(TINTA.madeira, [2, .12, .8], [3.2, .75, 2], .14);
        k.em([-1.8, .1, -1.8], () => { k.afundar(() => k.haste([0, 0, 0], IMPERIO, 2.6, .9), .1, .45, 0); k.surgir(() => k.haste([.05, 0, 0], ['#2f7a4a', '#e3b83a', '#2f7a4a'], 2.6, .9), .5, .8); }); k.rua(7, -4, { x: -1 }); for (const x of [-3.6, .8, 3.8]) k.lampiao([x, .1, -1.8], 1.8); k.pessoa([2.8, .1, -1], { cor: '#5b4a3c', rot: .4 });
      },
    },
  ],
};
