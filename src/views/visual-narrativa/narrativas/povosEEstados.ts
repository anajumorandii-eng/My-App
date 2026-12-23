import type { Narrativa } from '../tipos';
import { TINTA } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const INDIANO = { pele: '#8a5a3c', calca: '#efe6d2' } as const;
const AFRICANO = { pele: '#4d3125' } as const;
const PANOS = ['#c98a2e', '#a8433a', '#3f8a7a', '#efe6d2', '#5a3a6a'];
const OPERARIO = ['#5b5148', '#4a5560', '#6b5a48', '#7a3a34'];
const TRICOLOR = ['#efe6d2', '#2f4a8a', '#a8332c'], ITALIA = ['#3f8a5c', '#efe6d2', '#a8332c'], PRUSSIA = ['#1b1c1f', '#efe6d2', '#a8332c'];
const RUSSO = { ...RETRATO, cor: '#6b6a5a', calca: '#4a4a40', chapeu: 'boina', mao: 'fuzil' } as const;
const CHINES = { pele: '#d9a878' } as const;

export const descolonizacao: Narrativa = {
  id: 'summary-historia-descolonizacao-afro-asiatica', materia: 'historia', nome: 'Impérios recolhem a bandeira',
  fecho: 'As metrópoles saíram da guerra sem força e sem argumento. Cada colônia achou um caminho, da resistência não violenta da Índia à guerra da Argélia, e quase todas herdaram fronteira riscada e economia montada para exportar.',
  atos: [
    {
      trilho: 'Impérios exaustos', quando: '1945', onde: 'Metrópole europeia', titulo: ['Quem venceu', 'está quebrado'], luz: 'inverno', chao: 'lama', fundo: 'devastado', som: ['vento', 'sino'],
      texto: 'Reino Unido, França, Bélgica, Holanda e Portugal saem do pós-guerra com menos dinheiro e menos força militar para controlar territórios distantes. E há uma contradição que não dá mais para esconder: combateram o nazismo falando em autodeterminação dos povos, enquanto negavam isso às colônias.',
      gancho: 'Quem vai cobrar essa coerência?', camera: { ang: 16, alt: 20, dist: 15, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A cidade arrasada', em: [-3, 2.6, -1.8], nota: 'Economia e exército esgotados reduzem a capacidade de manter impérios coloniais.' }, { t: 'O cofre vazio', em: [.6, 1.4, .9], nota: 'Sem recurso, controlar vastos territórios distantes fica caro demais.' }, { t: 'O globo', em: [3.6, 2.4, .4], nota: 'O discurso aliado de autodeterminação contradiz a existência das próprias colônias.' }],
      cena: k => {
        for (const [x, z, h] of [[-4.4, -2.6, 2.6], [-2.4, -3.2, 1.7], [.4, -3.6, 2.2], [2.4, -3, 1.2]] as const) { k.predio([x, 0, z], h, { luz: false, cor: '#8a8076' }); k.pedras(6, [x + .3, z + 1], .7, '#7d746a'); } k.em([.6, 0, .4], () => { k.mesa([0, 0, 0], 1.8, .9, { papeis: 6, h: .5 }); k.bloco('#4a4d50', [1.3, 0, 0], [.6, .7, .55]); k.moedas([-.4, .5, .1], 2); k.pessoa([-.3, 0, -.7], { ...RETRATO, cor: '#2b2726', chapeu: 'cartola', esc: 1.3 }); k.pessoa([.5, 0, -.7], { ...RETRATO, cor: '#5b5f66', chapeu: 'quepe', esc: 1.3 }); });
        k.globo([3.6, 0, 0], 1); k.marcha(10, [-6.6, 0, 2.4], [-.6, 0, 2.6], { ...RETRATO, cor: '#6b6a52', calca: '#5b5a46', chapeu: 'capacete', mao: 'mala', colunas: 2, passo: .65, ate: 1 }); for (let i = 0; i < 6; i++) k.pessoa([-4 + i * .5, 0, .4], { ...RETRATO, cor: OPERARIO[i % 4], saia: i % 2 ? '#4a4038' : undefined, chapeu: i % 2 ? 'lenco' : 'boina', rot: 1.2 }); k.haste([1.9, 0, -1.2], ['#2f3f7a', '#efe6d2', '#a8332c'], 2.2, .8); k.fumaca([-3.4, 1, -2.4], '#7d766d', 1.2, 5);
      },
    },
    {
      trilho: 'A ONU', quando: '1945 em diante', onde: 'Assembleia e colônias', titulo: ['A palavra', 'está na carta'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Em 1945 nasce a ONU, e sua carta afirma a autodeterminação dos povos. Nas colônias, movimentos nacionalistas se organizam, muitos liderados por gente que estudou nas próprias metrópoles. Eles usam o vocabulário do colonizador contra o colonialismo. A pressão vem de dentro e de fora ao mesmo tempo.',
      gancho: 'E como se faz a independência?', camera: { ang: 0, alt: 24, dist: 13.5, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A tribuna', em: [0, 1.9, 1], nota: 'A carta de 1945 declara a autodeterminação. Vira argumento jurídico e político.' }, { t: 'Novas lideranças', em: [-2.4, 1.7, 1.8], nota: 'Elites locais, muitas educadas na Europa, organizam os movimentos nacionalistas.' }, { t: 'As potências', em: [2.6, 1.9, -.8], nota: 'Precisam justificar a colônia num mundo que passou a condenar a dominação.' }],
      cena: k => {
        k.plenario([0, 0, 0], { cores: ['#2f3338', '#3f5870', '#7a3a34', '#c98a2e', '#3f8a7a'] }); k.bloco('#7d5233', [0, 0, .8], [1, .7, .5]); k.bloco('#7d5233', [0, 0, .3], [1, .42, .5]); k.pessoa([0, .42, .3], { ...AFRICANO, cor: '#2f3a52', braco: 'alto', esc: 1.45 }); k.microfone([0, .7, .75], .35); for (const [x, c, p] of [[-2, '#efe6d2', INDIANO], [-2.7, '#c98a2e', AFRICANO], [-3.3, '#3f8a7a', INDIANO]] as const) k.pessoa([x, 0, 1.7], { ...p, tunica: true, cor: c, mao: 'livro', rot: 1.2, esc: 1.35 }); k.globo([0, 0, -3.6], .8); for (let i = 0; i < 8; i++) k.haste([-4.2 + i * 1.2, 0, -3.4], [PANOS[i % 5], '#efe6d2', PANOS[(i + 2) % 5]], 2.2, .5);
      },
    },
    {
      trilho: 'Índia, 1947', quando: 'Até 1947', onde: 'Índia britânica', titulo: ['A força', 'de não bater'], luz: 'dia', chao: 'areia', fundo: 'campos', som: ['multidao', 'vento', 'tambor'],
      texto: 'Mahatma Gandhi lidera décadas de resistência não violenta contra o domínio britânico. A independência vem em 1947 e chega partida: Índia, de maioria hindu, e Paquistão, de maioria muçulmana. A partição desloca milhões de pessoas e abre conflitos comunais com muitas mortes. A vitória e a tragédia são do mesmo ano.',
      gancho: 'E quando a metrópole não larga?', camera: { ang: -16, alt: 21, dist: 15.5, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Gandhi', em: [-.6, 1.8, .9], nota: 'Resistência não violenta como método político, sustentada por décadas de mobilização.' }, { t: 'A partição', em: [3.6, 1.6, 1.8], nota: 'Índia e Paquistão nascem separados. Milhões se deslocam, e a violência comunal mata muita gente.' }, { t: 'O domínio britânico', em: [2.6, 2.5, -2.4], nota: 'Enfraquecido pela guerra, o Reino Unido não sustenta mais a administração colonial.' }],
      cena: k => {
        k.palacio([2.8, 0, -3.4], { w: 4, cor: '#efe0c2', cupula: true }); k.haste([4.8, 0, -2], ['#2f3f7a', '#efe6d2', '#a8332c'], 2.4, .8); k.vivo(() => k.pessoa([0, 0, 0], { ...INDIANO, tunica: true, cor: '#f3ead2', mao: 'bandeira', descalco: true, rot: Math.PI / 2, esc: 1.4 }), (g, t) => g.position.set(-.6, Math.abs(Math.sin(t * 2)) * .02, .8)); k.marcha(34, [-9, 0, .8], [-1.4, 0, .8], { ...INDIANO, cor: '#efe6d2', chapeu: 'turbante', colunas: 5, passo: .55, ate: .8 }); for (let i = 0; i < 4; i++) k.pessoa([1.4 + i * .5, 0, -.8], { cor: '#b59a6c', calca: '#b59a6c', chapeu: 'capacete', mao: 'fuzil', rot: -.8 });
        k.trilhos([-9, 3.9], [9, 3.9]); k.percurso(() => { k.trem(3, .95, '#5a3a34'); for (let i = 0; i < 9; i++) k.pessoa([-1.4 - i * .36, .92, 0], { ...INDIANO, cor: PANOS[i % 5], sentada: true, esc: .8 }); }, [[-2, 0, 3.9], [6, 0, 3.9]], { laco: 30, balanco: 0 }); for (let i = 0; i < 8; i++) k.pessoa([2.2 + i * .45, 0, 2 + (i % 2) * .4], { ...INDIANO, cor: PANOS[i % 5], saia: i % 2 ? PANOS[(i + 2) % 5] : undefined, mao: 'saco', rot: i % 2 ? 1.4 : -1.4 }); k.palmeira([-4.6, 0, -1.8], 2); k.palmeira([.4, 0, -2.4], 1.8); k.casario(5, [-3.6, -3.4], 1.5, { parede: '#e7c9a0', teto: '#c9a77a' });
      },
    },
    {
      trilho: 'Argélia', quando: '1954–1962', onde: 'Norte da África', titulo: ['Para Paris,', 'era França'], luz: 'guerra', chao: 'areia', fundo: 'dunas', som: ['artilharia', 'vento', 'fogo'],
      texto: 'A França não vê a Argélia como colônia qualquer: considera o território parte inseparável dela mesma. Por isso resiste com muito mais força. A guerra de libertação dura de 1954 a 1962 e é extremamente violenta. Compare com a Índia: o estatuto dado pela metrópole mudou o custo da independência.',
      gancho: 'O que fica depois da festa?', camera: { ang: 18, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Os combatentes', em: [-3, 1.6, 1], nota: 'Guerra de libertação prolongada contra a França, vencida em 1962.' }, { t: 'O exército francês', em: [3.2, 1.8, .6], nota: 'Defende um território que a França tratava como parte do próprio país.' }, { t: 'A cidade', em: [-1, 2.6, -2.8], nota: 'Conflito muito mais sangrento do que descolonizações negociadas da mesma época.' }],
      cena: k => {
        for (let i = 0; i < 11; i++) k.casa([-4.4 + (i % 6) * 1.3, 0, -2.4 - Math.floor(i / 6) * 1.3], { esc: 1.05, parede: '#efe6d2', teto: '#e4d8bf' }); k.torre([-.4, 0, -4.6], 3.2, .4, '#efe6d2', '#3f8a7a'); k.muralha([-4.6, .2], [-1, -.2], .45, '#d8c08c'); for (let i = 0; i < 9; i++) k.pessoa([-4.8 + (i % 5) * .85, 0, .8 + Math.floor(i / 5) * .8], { pele: '#a8734f', cor: ['#8a7a5a', '#6b6a52', '#7a5a3a'][i % 3], chapeu: 'turbante', mao: 'fuzil', rot: 1.4 }); k.haste([-3.6, 0, -.2], ['#3f8a5c', '#efe6d2'], 2.4, .9);
        k.em([3.2, 0, .2], () => k.tanque(1.15), Math.PI); k.vivo(() => k.helicoptero(1), (g, t) => { g.position.set(2.2 + Math.sin(t * .5) * .8, 3.3 + Math.sin(t) * .1, -1); g.rotation.y = Math.PI; }); for (let i = 0; i < 9; i++) k.pessoa([3 + (i % 3) * .7, 0, 1.4 + Math.floor(i / 3) * .7], { ...RETRATO, cor: '#7a7a58', calca: '#7a7a58', chapeu: 'capacete', mao: 'fuzil', rot: -1.5 }); k.haste([5, 0, -.6], ['#a8332c', '#efe6d2', '#2f4a8a'], 2.4, .8); k.explosao([.4, 0, .6], .8, 0); k.explosao([-1.4, 0, -1.4], .6, .5); k.palmeira([5.4, 0, -2.4], 1.9); k.palmeira([-5.8, 0, -1], 1.7);
      },
    },
    {
      trilho: 'As heranças', quando: 'Décadas seguintes', onde: 'África', titulo: ['A régua ficou', 'no mapa'], luz: 'tarde', chao: 'mapa',
      texto: 'A bandeira muda, e a fronteira riscada pela Europa fica. Ela juntou povos diferentes e separou povos iguais, o que alimenta conflitos. A economia continua voltada a exportar matéria-prima. E parte das novas elites repete formas autoritárias de governar herdadas da colônia. Independência formal não apaga estrutura.',
      gancho: '', camera: { ang: 2, alt: 52, dist: 15.5, alvo: [0, .2, 0] },
      rotulos: [{ t: 'Fronteiras retas', em: [-.4, 1.2, -1.8], nota: 'Traçadas sem considerar etnia, língua ou cultura. Reuniram e separaram povos por conveniência.' }, { t: 'Exportação', em: [1.8, 1.4, 1.2], nota: 'Produção montada para mandar matéria-prima para fora, no padrão do período colonial.' }, { t: 'O poder novo', em: [-1.6, 1.6, .2], nota: 'Algumas elites reproduziram estruturas centralizadas. Generalizar para toda a África seria erro.' }],
      cena: k => {
        k.mapa({ oeste: -22, leste: 56, sul: -37, norte: 39, largura: 9.6, terra: '#d9c08a', destaque: [{ paises: ['Algeria', 'Zambia', 'Kenya', 'Senegal'], cor: '#5f9a5a', alto: .3 }, { paises: ['Nigeria', 'Angola', 'Sudan'], cor: '#c9653a', alto: .26 }, { paises: ['Ghana', 'Mozambique', 'Mali', 'Ethiopia'], cor: '#d9a441', alto: .34 }] }); for (const [a, b] of [[[-8, 27], [9, 19]], [[25, 22], [36, 22]], [[25, 22], [25, 31]], [[12, 23], [24, 16]], [[12, -17.5], [23, -17.5]]] as const) { const p = k.geo(a[0], a[1]), q = k.geo(b[0], b[1]); k.viga('#7a2b33', [p[0], .42, p[2]], [q[0], .42, q[2]], .035); }
        for (const [lo, la, i] of [[3, 28, 0], [8, 9, 1], [18, -12, 2], [38, 1, 3], [-2, 8, 4], [35, -15, 0]] as const) { const p = k.geo(lo, la); k.em([p[0], .3, p[2]], () => { k.haste([.18, 0, 0], [PANOS[i], '#efe6d2', '#3f8a5c'], 1, .4); k.pessoa([-.1, 0, 0], { ...AFRICANO, tunica: true, cor: PANOS[i], braco: 'alto', esc: 1 }); }); } const s = k.geo(27, -8); k.em([s[0], .3, s[2]], () => k.sacos(5, [0, 0], .25, '#c98a2e')); k.percurso(() => k.vapor(.5, '#33383c'), [[-3.6, .1, 2.8], [-4, .1, .2]], { laco: 22 }); k.rota('#7a2b33', [s[0], .5, s[2]], [-3.4, .3, 2.2], { alto: .7, de: .3, ate: .8 });
      },
    },
  ],
};

export const europaXIX: Narrativa = {
  id: 'summary-historia-europa-no-seculo-xix', materia: 'historia', nome: 'Reis de volta, povos em marcha',
  fecho: 'Viena tentou devolver a Europa aos reis, mas nação e classe já estavam na rua. O século termina com Itália e Alemanha unificadas, o equilíbrio de 1815 quebrado e trabalhadores organizados, divididos entre reforma e revolução.',
  atos: [
    {
      trilho: 'Viena', quando: '1814–1815', onde: 'Áustria', titulo: ['O baile', 'que quer parar o tempo'], luz: 'noite', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Napoleão abdica, e as potências se reúnem em Viena para arrumar o mapa. Duas ideias mandam: legitimidade, com as dinastias depostas de volta ao trono, e equilíbrio, para que ninguém domine o continente de novo. O chanceler Metternich quer apagar a soberania popular. Os trabalhos terminam antes de Waterloo.',
      gancho: 'Dá para desfazer uma revolução?', camera: { ang: 10, alt: 22, dist: 13.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Metternich', em: [-.8, 1.9, -.2], nota: 'Chanceler austríaco e articulador central da restauração conservadora.' }, { t: 'O mapa', em: [.6, 1.3, .8], nota: 'Fronteiras redesenhadas para equilibrar as grandes potências e conter a França.' }, { t: 'As dinastias', em: [3, 1.8, .4], nota: 'Legitimidade monárquica: devolver tronos ocupados pelo avanço napoleônico, sempre que possível.' }],
      cena: k => {
        k.mesa([.3, 0, .4], 3, 1.4, { pano: '#2f5a44', h: .55 }); k.bloco('#e9d9b0', [.3, .56, .4], [2.4, .02, 1]); for (const [x, z, c, w] of [[-.4, .3, '#7fa8c8', .5], [.3, .55, '#c98a4a', .6], [.9, .25, '#8a9a5a', .5], [.2, .15, '#a8433a', .4]] as const) k.bloco(c, [x, .585, z], [w, .015, .3], [0, w, 0]); for (const [x, z, r, c] of [[-.8, -.7, .3, '#efe6d2'], [.3, -.8, 0, '#2f4a7a'], [1.3, -.7, -.3, '#7a2b33'], [-1.8, .5, 1.6, '#3f6c5a'], [2.4, .5, -1.6, '#1f2230']] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: c, calca: '#efe4cb', rot: r, esc: 1.4 });
        for (const [x, c] of [[2.9, '#5a3a6a'], [3.7, '#7a2b33'], [-3.2, '#2f4a7a']] as const) k.pessoa([x, 0, -.2], { ...RETRATO, cor: c, calca: '#efe4cb', chapeu: 'coroa', rot: x > 0 ? -1 : 1, esc: 1.4 }); for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1; k.vivo(() => { k.pessoa([-.22, 0, 0], { ...RETRATO, cor: ['#1f2230', '#7a2b33', '#2f4a7a', '#3f6c5a'][i], calca: '#efe4cb', rot: Math.PI / 2, esc: 1.2 }); k.pessoa([.22, 0, 0], { ...RETRATO, cor: '#efe6d2', saia: ['#c98a9a', '#efe6d2', '#8fb2c4', '#d9b566'][i], cabelo: 'longo', rot: -Math.PI / 2, esc: 1.2 }); }, (g, t) => { const a = t * .3 * s + i * 1.6; g.position.set(s * 3 + Math.sin(a) * .7, 0, 2.2 + Math.cos(a) * .5); g.rotation.y = t * .9 * s; }); } for (const x of [-4.4, 4.4]) k.velas(5, [x, 1, -1.4], .22);
      },
    },
    {
      trilho: 'Itália', quando: '1861–1870', onde: 'Península Itálica', titulo: ['Mil camisas,', 'um reino'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['tambor', 'multidao', 'vento'],
      texto: 'A Itália é um quebra-cabeça de Estados, com parte sob domínio austríaco. Cavour, do Piemonte-Sardenha, conduz a política. Garibaldi e os voluntários de camisa vermelha tomam o sul. O Reino da Itália é proclamado em 1861; o Vêneto entra em 1866, e Roma, em 1870.',
      gancho: 'E do outro lado dos Alpes?', camera: { ang: -16, alt: 21, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Garibaldi', em: [-.6, 2.2, .8], nota: 'Liderança militar. Conquista territórios no sul com tropas voluntárias.' }, { t: 'Camisas vermelhas', em: [-3.6, 1.5, .4], nota: 'Voluntários do movimento de unificação. O nacionalismo mobiliza gente comum.' }, { t: 'Cavour', em: [3.2, 1.7, .4], nota: 'Primeiro-ministro do Piemonte-Sardenha, conduz o lado político e diplomático.' }],
      cena: k => {
        k.em([-.6, 0, .6], () => k.cavalo('#efe6d6', { ...RETRATO, cor: '#a8332c', calca: '#5f6b7a', barba: true, mao: 'espada', braco: 'alto' }), 0, 1.35); k.marcha(28, [-9, 0, .2], [-1.8, 0, .2], { ...RETRATO, cor: '#b8322a', calca: '#5f6b7a', chapeu: 'boina', mao: 'fuzil', colunas: 4, passo: .52, ate: .8 }); k.haste([-1.8, 0, 1.8], ITALIA, 2.8, 1); k.em([3.2, 0, 0], () => { k.mesa([0, 0, 0], 1.5, .8, { papeis: 4, h: .5 }); k.pessoa([0, 0, -.6], { ...RETRATO, cor: '#201c1b', barba: true, esc: 1.35 }); k.pessoa([1, 0, .2], { ...RETRATO, cor: '#2f4a7a', calca: '#efe4cb', chapeu: 'quepe', rot: -1.4, esc: 1.25 }); }); k.casario(8, [2.6, -3.4], 2, { parede: '#e7c9a0' }); k.torre([4.6, 0, -3], 3.2, .4, '#d8b48a', '#a8522f'); k.multidao(12, [3.2, 2.2], [3.4, 1.2], { ...RETRATO, cores: OPERARIO, braco: 'alto', olhar: [-1, .6] }); for (const x of [-5, -3.4, .4, 5.6]) k.cipreste([x, 0, -2.2], 1.4); k.oliveira([-4.2, 0, 3.4], 1.1); k.oliveira([5.6, 0, 1], 1);
      },
    },
    {
      trilho: 'Alemanha', quando: '1870–1871', onde: 'Prússia e França', titulo: ['Guerra', 'com calendário'], luz: 'guerra', chao: 'lama', fundo: 'colinas', som: ['artilharia', 'tambor', 'trem'],
      texto: 'Bismarck, chanceler da Prússia, unifica pela guerra calculada: contra a Dinamarca, contra a Áustria e, por fim, contra a França, em 1870 e 1871. O Império Alemão é proclamado em 1871. Surge no centro da Europa uma potência industrial e militar que desmonta o equilíbrio desenhado em Viena.',
      gancho: 'E quem fabrica tudo isso?', camera: { ang: 16, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Bismarck', em: [-1.4, 2.2, 1], nota: 'Conduz a unificação com diplomacia e guerras planejadas, sob liderança prussiana.' }, { t: 'O trem militar', em: [-1.8, 1.8, -2], nota: 'Indústria e guerra andam juntas. A nova Alemanha nasce como potência industrial.' }, { t: 'A França derrotada', em: [4, 1.6, .4], nota: 'A guerra de 1870–1871 é decisiva para a proclamação do Império Alemão.' }],
      cena: k => {
        k.trilhos([-9, -2.2], [9, -2.2]); k.percurso(() => { k.trem(4, 1.05, '#2b2e33', '#4a4d50'); }, [[-6.6, 0, -2.2], [2, 0, -2.2]], { ate: .8, balanco: 0 }); k.em([-1.4, 0, .8], () => k.cavalo('#33261f', { ...RETRATO, cor: '#2b3550', calca: '#4a4d58', chapeu: 'elmo', barba: true }), 0, 1.35); k.multidao(28, [-4.2, .6], [3, 2.6], { ...RETRATO, cor: '#2b3550', calca: '#4a4d58', chapeu: 'elmo', mao: 'fuzil', olhar: [4, .6] }); for (let i = 0; i < 3; i++) k.canhao([-2.6 + i * 1.2, 0, 2.8], .1, 1.3); k.haste([-2.4, 0, -.6], PRUSSIA, 2.8, 1); k.multidao(16, [4, .8], [2, 2.6], { ...RETRATO, cor: '#2f4a8a', calca: '#a8332c', chapeu: 'quepe', mao: 'fuzil', olhar: [-3, .8] }); k.haste([5, 0, -.8], TRICOLOR.slice().reverse(), 2.4, .8); k.explosao([2, 0, .2], .8, 0); k.explosao([3, 0, 2.8], .6, .5); k.casario(4, [4.8, -3.8], 1.3, { luz: true }); k.fumaca([4.6, 1, -3.6], '#5a5149', 1.6, 6);
      },
    },
    {
      trilho: 'O operariado', quando: '1848 em diante', onde: 'Cidade industrial', titulo: ['A fábrica', 'também fabrica revolta'], luz: 'inverno', chao: 'cidade', fundo: 'fabricas', som: ['maquinas', 'multidao', 'tambor'],
      texto: 'Jornada longa, trabalho precário, cidade cheia. Os trabalhadores se organizam em sindicatos e partidos socialistas. Em 1848, Marx e Engels publicam o Manifesto Comunista: a história seria uma sucessão de lutas de classe, e o capitalismo industrial criaria, com suas contradições, as condições da própria superação.',
      gancho: 'Todos querem a mesma coisa?', camera: { ang: -14, alt: 20, dist: 15, alvo: [0, .9, .1] },
      rotulos: [{ t: 'A greve', em: [-1.6, 1.7, 1.6], nota: 'Sindicatos e partidos dão representação coletiva para negociar condições de trabalho.' }, { t: 'O Manifesto', em: [3, 1.8, .9], nota: 'Marx e Engels, 1848. Interpreta a história pela luta de classes.' }, { t: 'A fábrica', em: [-1, 3, -2.8], nota: 'As condições precárias do trabalho fabril impulsionam a organização operária.' }],
      cena: k => {
        k.fabrica([-2.4, 0, -3.4], { chamines: 4, esc: 1.35 }); k.fabrica([3, 0, -4], { chamines: 3, esc: 1.1 }); k.multidao(34, [-1.8, 1], [5.6, 2.4], { ...RETRATO, cores: OPERARIO, chapeu: 'boina', braco: 'alto', olhar: [2.8, .4] }); k.multidao(5, [-2, 2.6], [4.4, .5], { ...RETRATO, cor: '#5b5148', mao: 'bandeira', olhar: [6, 2.4] }); k.placa('SINDICATO', [-1.8, 1.05, -.3], { fundo: '#a8332c', tinta: '#fff4dc' }); k.palanque([3, 0, .2], 1.4, TINTA.madeira, '#a8332c'); k.pessoa([2.8, .42, .2], { ...RETRATO, cor: '#201c1b', barba: true, mao: 'livro', braco: 'alto', rot: -.8, esc: 1.35 }); k.pessoa([3.5, .42, .2], { ...RETRATO, cor: '#4a4038', barba: true, rot: -.6, esc: 1.3 }); k.prensa([4.8, 0, 1.2], 1); k.lampiao([.8, 0, -1.2], 2); k.lampiao([-5, 0, -.8], 2); k.barris(4, [5, -.8], .5);
      },
    },
    {
      trilho: 'Reforma ou ruptura', quando: 'Fim do século XIX', onde: 'Congresso operário', titulo: ['O mesmo partido,', 'duas estradas'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['multidao'],
      texto: 'Eduard Bernstein aposta em eleições e negociação para mudar aos poucos. Outros querem a ruptura. E as duas estratégias convivem no SPD alemão: o Programa de Erfurt, de 1891, mantém o objetivo socialista de inspiração marxista e pede, já, direitos políticos e proteção ao trabalhador.',
      gancho: '', camera: { ang: 8, alt: 23, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Reforma', em: [-2.4, 1.8, .2], nota: 'Bernstein: avanço gradual por voto e instituições, sem ruptura revolucionária.' }, { t: 'Revolução', em: [2.4, 1.8, .2], nota: 'Outra ala defende a transformação revolucionária da ordem capitalista.' }, { t: 'Erfurt, 1891', em: [0, 1.7, -1], nota: 'O programa do SPD une meta socialista e exigências imediatas. Não separa o partido do marxismo.' }],
      cena: k => {
        k.mesa([0, 0, -1], 2.6, .9, { pano: '#7a2b33', papeis: 5, h: .55 }); k.livro([0, .56, -.9], .4, '#efe6d2'); for (const x of [-.9, 0, .9]) k.pessoa([x, .42, -1.6], { ...RETRATO, cor: ['#201c1b', '#3a3f4a', '#4a4038'][Math.round(x + 1)], barba: true, sentada: true, esc: 1.35 }); k.palanque([-2.5, 0, -.2], 1, TINTA.madeira); k.pessoa([-2.5, .42, -.2], { ...RETRATO, cor: '#3f5870', mao: 'livro', braco: 'alto', rot: .5, esc: 1.35 }); k.urna([-3.6, 0, .3], .9); k.palanque([2.5, 0, -.2], 1, TINTA.madeira, '#a8332c'); k.pessoa([2.5, .42, -.2], { ...RETRATO, cor: '#7a2b33', barba: true, mao: 'bandeira', rot: -.5, esc: 1.35 });
        for (const s of [-1, 1]) for (let l = 0; l < 3; l++) { k.bloco(TINTA.madeira, [s * 1.9, .1, 1.1 + l * .7], [2.6, .05, .24]); for (let i = 0; i < 6; i++) k.pessoa([s * 1.9 - 1.05 + i * .42, .11, 1.1 + l * .7], { ...RETRATO, cor: OPERARIO[(i + l) % 4], sentada: true, rot: Math.PI, braco: (i + l) % 4 === 0 ? 'alto' : undefined, esc: 1.05 }); } for (const x of [-1.6, 1.6]) k.estandarte([x, 0, -2.2], '#a8332c', 2.6, TINTA.ouro);
      },
    },
  ],
};

export const grandesRevolucoes: Narrativa = {
  id: 'summary-historia-grandes-revolucoes-do-seculo-xx', materia: 'historia', nome: 'México, Rússia, China',
  fecho: 'Três revoluções, três bases: camponeses e líderes regionais no México, operários e soldados na Rússia, o campo inteiro na China. Todas derrubaram uma ordem antiga, e nenhuma seguiu a receita da outra.',
  atos: [
    {
      trilho: 'México', quando: '1910', onde: 'Interior mexicano', titulo: ['Trinta anos', 'de um só homem'], luz: 'tarde', chao: 'areia', fundo: 'sertao', som: ['tambor', 'vento', 'multidao'],
      texto: 'Porfirio Díaz manda no México há mais de três décadas. Em 1910, uma coalizão desigual se levanta. Madero, liberal moderado, lidera a derrubada. Ao sul, Zapata quer reforma agrária: “Terra e Liberdade”. Ao norte, Pancho Villa comanda tropas populares. Estão juntos contra Díaz, mas não querem o mesmo país.',
      gancho: 'O que sobra no papel?', camera: { ang: 16, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Zapata', em: [-2.4, 2.2, .8], nota: 'Líder camponês do sul. Defende reforma agrária radical.' }, { t: 'Pancho Villa', em: [2.6, 2.2, .8], nota: 'Líder militar do norte, com base popular própria e estilo pessoal e carismático.' }, { t: 'Os camponeses', em: [-.2, 1.4, 2.4], nota: 'A terra é a questão central para quem sustenta a revolução no campo.' }],
      cena: k => {
        for (const [x, c, cv, r] of [[-2.4, '#201c1b', '#efe6d6', .2], [2.6, '#8a7a5a', '#5b3d2a', Math.PI - .2]] as const) k.em([x, 0, .6], () => k.cavalo(cv, { pele: '#a8643f', cor: c, calca: '#3a2f2a', chapeu: 'palha', barba: true, mao: 'fuzil', braco: 'alto' }), r, 1.35); for (let i = 0; i < 5; i++) { k.em([-4 - (i % 3) * .9, 0, -.4 + i * .5], () => k.cavalo(['#5b3d2a', '#8a6a4a', '#33261f'][i % 3], { pele: '#a8643f', cor: '#efe6d2', chapeu: 'palha', mao: 'fuzil' }), .1, 1.05); k.em([4.2 + (i % 3) * .8, 0, -.4 + i * .5], () => k.cavalo(['#33261f', '#5b3d2a', '#a97a4c'][i % 3], { pele: '#a8643f', cor: '#b59a6c', chapeu: 'palha', mao: 'fuzil' }), Math.PI, 1.05); }
        k.multidao(22, [0, 2.2], [4.4, 1.6], { pele: '#a8643f', cor: '#efe6d2', calca: '#efe6d2', chapeu: 'palha', mao: 'enxada', braco: 'alto', olhar: [0, 6] }); k.igreja([0, 0, -3.2], 1.5, { cor: '#e7c9a0' }); k.haste([-1, 0, -.6], ITALIA, 2.8, 1); k.casario(4, [-3.6, -3.2], 1.2, { parede: '#e0b080', teto: '#c9a77a' }); for (const [x, z] of [[4, -2.4], [5.6, -1.6], [-5.6, -1.4], [2.4, -2]] as const) k.cacto([x, 0, z], 1.6);
      },
    },
    {
      trilho: 'A Constituição', quando: '1917', onde: 'México', titulo: ['A terra', 'entra na lei'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Depois de anos de guerra, a Constituição mexicana de 1917 põe em lei reforma agrária, direitos trabalhistas e controle nacional sobre os recursos do subsolo. É avançada para a época e vira referência na América Latina. O petróleo será nacionalizado em 1938, com Lázaro Cárdenas.',
      gancho: 'No mesmo ano, o que acontece na Rússia?', camera: { ang: -10, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A Constituição', em: [0, 1.7, .4], nota: 'De 1917: reforma agrária, direitos do trabalho e recursos do subsolo.' }, { t: 'Camponeses', em: [-2.8, 1.5, 1.2], nota: 'A reforma agrária responde à demanda que Zapata levou à guerra.' }, { t: 'O petróleo', em: [3.2, 2.6, .2], nota: 'A base legal de 1917 permite a nacionalização de 1938, no governo Cárdenas.' }],
      cena: k => {
        k.bloco('#3f6c5a', [0, 0, .2], [2, .7, .9]); k.livro([0, .71, .3], .6, '#a8332c'); for (const [x, c] of [[-.9, '#201c1b'], [0, '#3a3f4a'], [.9, '#5b4a3c']] as const) k.pessoa([x, .3, -.7], { pele: '#c08a62', cor: c, barba: true, esc: 1.45 }); for (let i = 0; i < 8; i++) k.pessoa([-3.6 + (i % 4) * .6, 0, .6 + Math.floor(i / 4) * .8], { pele: '#a8643f', cor: '#efe6d2', calca: '#efe6d2', chapeu: 'palha', mao: i % 2 ? 'enxada' : undefined, rot: 1.2, esc: 1.2 }); k.em([3.2, 0, .1], () => { for (const [a, b] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]] as const) k.viga('#4a4d50', [a, 0, b], [a * .15, 2.2, b * .15], .035); for (const h of [.6, 1.2, 1.7]) { const w = .5 * (1 - h / 2.6); k.viga('#4a4d50', [-w, h, w], [w, h, w], .02); k.viga('#4a4d50', [-w, h, -w], [w, h, -w], .02); } k.vivo(() => k.viga('#2b2522', [0, 0, 0], [0, .9, 0], .04), (g, t) => { g.position.y = 1.2 + Math.sin(t * 1.4) * .22; }); k.barris(5, [1, .8], .45); }); for (let i = 0; i < 4; i++) k.pessoa([1.6 + i * .5, 0, 1.8], { pele: '#a8643f', cor: '#3f5870', calca: '#3f5870', chapeu: 'boina', mao: 'martelo', rot: -.6 - i * .2, esc: 1.2 }); k.haste([-1.8, 0, -1.6], ITALIA, 2.6, .9); k.haste([1.8, 0, -1.6], ITALIA, 2.6, .9);
      },
    },
    {
      trilho: 'Fevereiro', quando: 'Fevereiro de 1917', onde: 'Rússia', titulo: ['O czar cai,', 'a guerra não'], luz: 'inverno', chao: 'neve', fundo: 'casario', som: ['vento', 'multidao', 'sino'],
      texto: 'Fome, frio e guerra. Em fevereiro de 1917, a revolta derruba o czar Nicolau II e encerra séculos da dinastia Romanov. Assume um governo provisório, liberal. Ele comete o erro que lhe custa o poder: mantém a Rússia na Primeira Guerra Mundial, que quase ninguém mais aguenta.',
      gancho: 'Quem oferece pão, terra e paz?', camera: { ang: 14, alt: 21, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O palácio', em: [0, 2.7, -2.6], nota: 'Fim da dinastia Romanov. O poder passa a um governo provisório liberal.' }, { t: 'A fila do pão', em: [-3.2, 1.5, 1.4], nota: 'A escassez agravada pela guerra alimenta a revolta popular.' }, { t: 'Soldados', em: [3.2, 1.5, 1.4], nota: 'Exaustos. A decisão de seguir na guerra desgasta rapidamente o governo provisório.' }],
      cena: k => {
        k.cair('neve', 110, 7); k.palacio([0, 0, -3.4], { w: 6.4, cor: '#8fb09a', cupula: true }); k.tombar(() => { k.bloco('#a39a86', [0, 0, 0], [.7, .9, .7]); k.estatua([0, .9, 0], '#6b7a72', 1.8, { chapeu: 'coroa' }); }, [-.6, 0, -.6], .3, .65, 0, 78); k.multidao(30, [.2, 1.4], [5, 2], { ...RETRATO, cores: OPERARIO, chapeu: 'boina', braco: 'alto', olhar: [0, -3] }); k.casa([-4.8, 0, -.8], { esc: 1.3, luz: true }); for (let i = 0; i < 9; i++) k.pessoa([-4.8 + i * .42, 0, 1 + Math.sin(i) * .1], { ...RETRATO, cor: OPERARIO[i % 4], saia: i % 2 ? '#4a4038' : undefined, chapeu: 'lenco', mao: i % 3 ? undefined : 'saco', rot: -Math.PI / 2 }); k.marcha(12, [7, 0, 2.4], [2.6, 0, 1.8], { ...RUSSO, colunas: 3, passo: .55, ate: .7 }); for (const x of [-2.4, 2.6]) k.fogo([x, 0, 3], .28, x > 0); k.lampiao([4.2, 0, -.8], 2); k.lampiao([-2.8, 0, -1.4], 2);
      },
    },
    {
      trilho: 'Outubro', quando: '1917–1922', onde: 'Rússia', titulo: ['Pão, terra', 'e paz'], luz: 'noite', chao: 'neve', fundo: 'casario', som: ['multidao', 'tambor', 'fogo'],
      texto: 'Em outubro, os bolcheviques de Lênin tomam o poder com três promessas: pão, terra e paz. Nasce o primeiro Estado socialista. Segue-se a guerra civil, de 1918 a 1922, entre o Exército Vermelho e os “brancos”, apoiados por potências estrangeiras. A vitória vermelha dá origem à URSS, em 1922.',
      gancho: 'E num país quase todo rural?', camera: { ang: -16, alt: 20, dist: 15, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Lênin', em: [.2, 2.5, -.4], nota: 'Comanda os bolcheviques na Revolução de Outubro, contra o governo provisório.' }, { t: 'Exército Vermelho', em: [-3.6, 1.6, 1], nota: 'Vence a guerra civil e consolida o poder bolchevique.' }, { t: 'Os brancos', em: [4, 1.6, 1.2], nota: 'Contrarrevolucionários com apoio militar de potências ocidentais.' }],
      cena: k => {
        k.cair('neve', 80, 7); k.palacio([.2, 0, -3.6], { w: 6, cor: '#8fb09a', luz: true }); k.em([.2, 0, -.6], () => { k.bloco('#4a4d50', [0, 0, 0], [1.4, .8, 1]); k.pessoa([0, .8, 0], { ...RETRATO, cor: '#2b2726', calca: '#2b2726', barba: true, braco: 'alto', esc: 1.5 }); }); for (const x of [-1.4, 1.8]) k.haste([x, 0, -1], ['#a8332c'], 3, 1.1); k.multidao(34, [.2, 1.6], [5, 2.2], { ...RETRATO, cores: OPERARIO, chapeu: 'boina', braco: 'alto', olhar: [.2, -.6] }); k.multidao(12, [-4.2, 1], [1.6, 2.6], { ...RUSSO, cor: '#6b6a52', olhar: [5, 1] }); k.haste([-4.8, 0, -.4], ['#a8332c'], 2.6, .9); k.multidao(10, [4.6, 1.4], [1.2, 2.6], { ...RETRATO, cor: '#e4dfd2', calca: '#8a8a80', chapeu: 'quepe', mao: 'fuzil', olhar: [-5, 1] }); k.fogo([-2.6, 0, 3], .35); k.fogo([2.8, 0, 3.2], .35, false); k.lampiao([3.4, 0, -1.4], 2);
      },
    },
    {
      trilho: 'China, 1949', quando: '1949', onde: 'China rural', titulo: ['O campo', 'cerca a cidade'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['tambor', 'multidao', 'vento'],
      texto: 'O marxismo clássico apostava no operário. Mao Tsé-tung aposta no camponês, que é a imensa maioria da China. Em 1949, os comunistas vencem os nacionalistas do Kuomintang. Chiang Kai-shek se refugia em Taiwan e monta governo próprio, uma disputa de legitimidade que chega até hoje.',
      gancho: 'O que vem depois da vitória?', camera: { ang: 16, alt: 23, dist: 16, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Mao', em: [-.8, 2, .4], nota: 'Adapta o marxismo a um país agrário, com base no campesinato.' }, { t: 'Camponeses', em: [-3.8, 1.3, 1.8], nota: 'Maioria da população e força principal da revolução chinesa.' }, { t: 'O Kuomintang', em: [4.2, 1.7, -.4], nota: 'Nacionalistas de Chiang Kai-shek. Derrotados, recuam para Taiwan.' }],
      cena: k => {
        for (let l = 0; l < 3; l++) k.em([-3.6, l * .28, -1.6 - l * .9], () => { k.com('terra', () => k.bloco('#7a6a4a', [0, -.02, 0], [4.6 - l * .5, .28, 1])); k.agua([0, .29, 0], 4.2 - l * .5, .7, true); k.lavoura('soja', [0, 0], 1, 1, .3); }); k.lavoura('trigo', [-4, 2.8], 9, 3, .34); k.em([-.8, 0, .2], () => { k.palanque([0, 0, 0], 1.3, TINTA.madeira, '#a8332c'); k.pessoa([0, .42, 0], { ...CHINES, cor: '#5f6b5a', calca: '#5f6b5a', chapeu: 'boina', braco: 'alto', esc: 1.4 }); }); for (const x of [-1.8, .3]) k.haste([x, 0, -.4], ['#c0332a'], 2.8, 1); k.multidao(26, [-2.6, 2], [5, 1.8], { ...CHINES, cores: ['#5f6b7a', '#6b6a52', '#7a6a4a'], chapeu: 'palha', mao: 'enxada', olhar: [-.8, 0] }); k.marcha(16, [-6, 0, .2], [1.6, 0, 1], { ...CHINES, cor: '#6b7352', calca: '#6b7352', chapeu: 'boina', mao: 'fuzil', colunas: 2, passo: .5, ate: .8 }); k.marcha(12, [2.4, 0, -.6], [7, 0, -.8], { ...CHINES, cor: '#5f7a9a', calca: '#5f7a9a', chapeu: 'capacete', mao: 'mala', colunas: 2, passo: .55, ate: 1 }); k.haste([4.8, 0, -1.6], ['#2f4a8a', '#a8332c'], 2.4, .8); k.muralha([1.6, -3.4], [6.4, -2.8], 1.2, '#a39a86'); k.torre([4, 0, -3.1], 2, .5, '#a39a86', '#7f3a36'); k.casario(3, [2.2, 3], .9, { teto: '#5b5148' });
      },
    },
    {
      trilho: 'Depois da vitória', quando: '1958–1978', onde: 'China', titulo: ['O salto', 'que derrubou'], luz: 'inverno', chao: 'lama', fundo: 'fabricas', som: ['maquinas', 'vento', 'multidao'],
      texto: 'O Grande Salto Adiante, de 1958 a 1962, tenta acelerar a economia com decisões equivocadas e provoca fome massiva. A Revolução Cultural, de 1966 a 1976, persegue adversários internos. A partir de 1978, Deng Xiaoping inicia reformas de abertura ao mercado. Um só regime, três rumos muito diferentes.',
      gancho: '', camera: { ang: -14, alt: 21, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Grande Salto', em: [-3.6, 2.2, .2], nota: 'Decisões econômicas equivocadas levam a uma fome de mortalidade altíssima.' }, { t: 'Revolução Cultural', em: [0, 1.9, 1.2], nota: 'De 1966 a 1976, período de intensa perseguição política interna.' }, { t: 'Abertura', em: [4, 2.8, -1], nota: 'Deng Xiaoping, a partir de 1978: reformas de mercado sob o mesmo partido.' }],
      cena: k => {
        k.em([-3.8, 0, -.2], () => { for (const x of [-.9, .3, 1.4]) { k.com('tijolo', () => k.cilindro('#8a5a44', [x, 0, -.6], .42, 1.2, .26, 12)); k.fogo([x, 1.2, -.6], .2, x === .3); k.fumaca([x, 1.4, -.6], '#5a5149', 1.1, 4); } for (let i = 0; i < 5; i++) k.pessoa([-1.2 + i * .6, 0, .5], { ...CHINES, cor: '#5f6b7a', calca: '#5f6b7a', chapeu: 'palha', mao: i % 2 ? 'saco' : 'enxada', rot: Math.PI }); for (let i = 0; i < 4; i++) k.jarro([-1 + i * .55, 0, 1.6], .9, '#8a7a6a'); for (const x of [-.7, .5]) k.pessoa([x, 0, 2.3], { ...CHINES, cor: '#7a736a', sentada: true, rot: x }); });
        k.multidao(20, [.2, 1.6], [2.6, 2], { ...CHINES, cor: '#5b6b45', calca: '#5b6b45', chapeu: 'boina', mao: 'livro', braco: 'alto', olhar: [.2, -1] }); k.pessoa([.2, 0, -.2], { ...CHINES, cor: '#8a8378', rot: 0, esc: 1.2 }); for (const x of [-.8, 1.2]) k.haste([x, 0, -.8], ['#c0332a'], 2.6, .9); for (const [x, z, h] of [[3.4, -2.6, 3], [4.8, -3, 4.2], [6, -2.4, 3.4]] as const) k.predio([x, 0, z], h, { luz: true }); k.guindaste([3, 0, -1], 1); k.caixas(8, [4.4, .6], .8, '#3f6c94'); k.percurso(() => k.caminhao('#a8332c', '#3f8a7a'), [[2.4, 0, 2.2], [7, 0, 2]], { laco: 14, balanco: .01 });
      },
    },
  ],
};
