import type { Narrativa } from '../tipos';
import { TINTA } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const CAMPONES = ['#8a6a4a', '#6b7352', '#7a5a3a', '#8c7a5a'];
const TOGA = ['#efe6d2', '#e4d8bf', '#d9cbb0'];
const LEGIAO = { ...RETRATO, cor: '#a8332c', calca: '#8c5a3c', chapeu: 'elmo', mao: 'lanca' } as const;

export const mundoRomano: Narrativa = {
  id: 'summary-historia-antiguidade-classica-o-mundo-romano', materia: 'historia', nome: 'Do Senado às ruínas',
  fecho: 'Roma repartiu o poder, concentrou-o num só homem e viveu do trabalho escravizado. O Ocidente caiu aos poucos, o Oriente durou até 1453, e você ainda fala uma língua que veio dela.',
  atos: [
    {
      trilho: 'A República', quando: '509–27 a.C.', onde: 'Fórum de Roma', titulo: ['Dois cônsules,', 'nenhum rei'], luz: 'dia', chao: 'pedra', fundo: 'casario', som: ['multidao', 'vento'],
      texto: 'A República divide o poder para que ninguém o tenha inteiro. O Senado, da elite, pesa na política externa e nas finanças. As assembleias reúnem mais gente, plebeus incluídos, e a plebe conquista um defensor: o tribuno. Os magistrados são eleitos todo ano, e os cônsules mandam em dupla, um freando o outro.',
      gancho: 'E quando um general fica forte demais?', camera: { ang: 16, alt: 21, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Senado', em: [-2.4, 3, -2.4], nota: 'Elite patrícia e, depois, plebeus que chegavam às magistraturas. Forte em finanças e política externa.' }, { t: 'Os cônsules', em: [.2, 1.8, .4], nota: 'Eleitos por um ano e sempre em par, para que nenhum concentre autoridade.' }, { t: 'Tribuno da plebe', em: [3.4, 1.7, 1], nota: 'Cargo conquistado pelos plebeus. Mostra que as instituições mudaram por pressão política.' }],
      cena: k => {
        k.templo([-2.4, 0, -2.8], { esc: 1.5 }); k.templo([3, 0, -4], { esc: 1.1 }); k.bloco('#d8cdb4', [.2, 0, .1], [2.2, .3, 1.2]); for (const s of [-1, 1]) k.pessoa([.2 + s * .5, .3, .1], { ...RETRATO, tunica: true, cor: '#efe6d2', mao: 'livro', braco: s > 0 ? 'alto' : undefined, esc: 1.35 });
        for (const x of [-1.4, 1.8]) k.pessoa([x, 0, .4], { ...LEGIAO, esc: 1.15 }); for (let i = 0; i < 8; i++) k.pessoa([-4.2 + (i % 4) * .6, 0, .2 + Math.floor(i / 4) * .7], { ...RETRATO, tunica: true, cor: TOGA[i % 3], rot: 1.3, esc: 1.15 });
        k.bloco('#c9b58f', [3.4, 0, .6], [.9, .34, .8]); k.pessoa([3.4, .34, .6], { ...RETRATO, tunica: true, cor: '#8a6a4a', braco: 'alto', esc: 1.3 }); k.multidao(20, [2.8, 2.6], [3.6, 1.6], { tunica: true, cores: CAMPONES, olhar: [3.4, .6] }); for (const x of [-5.2, 5.6]) k.coluna([x, 0, -1], 2.6); k.cipreste([5, 0, -2.4], 1.3); k.cipreste([-5.4, 0, -3], 1.3); k.passantes(6, [-1.6, 3.8], [8, .8], { tunica: true, cores: TOGA }); k.fonte([-1.6, 0, 2.4], .8);
      },
    },
    {
      trilho: 'Guerra civil', quando: 'Século I a.C.', onde: 'Território romano', titulo: ['Romano', 'contra romano'], luz: 'guerra', chao: 'lama', fundo: 'colinas', som: ['tambor', 'fogo', 'vento'],
      texto: 'No século I a.C., generais com tropas próprias disputam o Estado. Júlio César enfrenta Pompeu. As guerras civis se repetem, e as regras feitas para repartir o poder já não seguram quem comanda exércitos. A República não cai num dia: vai sendo esvaziada por dentro.',
      gancho: 'Quem sai vencedor de tudo isso?', camera: { ang: -16, alt: 20, dist: 15.5, alvo: [0, .8, .2] },
      rotulos: [{ t: 'Tropas de César', em: [-3, 1.7, 1.2], nota: 'A lealdade ao general pesa tanto quanto a lealdade ao Estado. Esse é o nó da crise.' }, { t: 'Tropas de Pompeu', em: [3.2, 1.7, 1], nota: 'Também são romanas. Guerra civil quer dizer disputa interna pelo poder.' }, { t: 'O campo arrasado', em: [0, 1.2, -1.6], nota: 'Conflitos seguidos desgastam as instituições republicanas ao longo do século.' }],
      cena: k => {
        k.marcha(24, [-7, 0, 1.2], [-1.4, 0, 1], { ...LEGIAO, colunas: 4, passo: .5, ate: .8 }); k.marcha(24, [7, 0, .8], [1.6, 0, 1], { ...LEGIAO, cor: '#3f5f8a', colunas: 4, passo: .5, ate: .8 }); for (const [s, c] of [[-1, '#a8332c'], [1, '#3f5f8a']] as const) { k.estandarte([s * 3.6, 0, -.6], c, 2.6, TINTA.ouro); k.em([s * 2.6, 0, 3], () => k.cavalo(s < 0 ? '#efe6d6' : '#33261f', { ...RETRATO, cor: c, chapeu: 'elmo', mao: 'espada', braco: 'alto' }), s < 0 ? 0 : Math.PI, 1.2); }
        for (let i = 0; i < 7; i++) k.em([-.9 + k.sorte(0, 1.8), .06, -.9 + k.sorte(0, 1.4)], () => { k.com('metal', () => k.cilindro('#8a6a3a', [0, 0, 0], .2, .03, .2, 16)); k.viga(TINTA.madeira, [-.4, .03, .2], [.4, .05, .3], .018); }, k.sorte(0, 6)); k.casa([-.4, 0, -2.4], { esc: 1.3, luz: true }); k.fogo([-.3, .9, -2], .4); k.fumaca([-.3, 1.4, -2.2], '#5a5149', 1.8, 7); k.barracaDeCampanha([-5.4, 0, -2.4], 1.2, '#c9a77a'); k.barracaDeCampanha([5.4, 0, -2.6], 1.2, '#c9a77a'); k.pedras(10, [0, 3.6], 3);
      },
    },
    {
      trilho: 'Augusto', quando: '27 a.C.', onde: 'Roma', titulo: ['A fachada', 'continua de pé'], luz: 'tarde', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'Otávio Augusto, herdeiro político de César, faz o que os outros não conseguiram. Não fecha o Senado nem se diz rei: mantém as instituições republicanas funcionando como fachada. Por trás, junta na própria pessoa a autoridade militar, política e religiosa. Em 27 a.C. começa o Império.',
      gancho: 'Quem sustenta tanta grandeza?', camera: { ang: 0, alt: 23, dist: 13.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Augusto', em: [0, 2.4, -1.6], nota: 'Sobrinho-neto e herdeiro de César. Concentra exército, política e religião.' }, { t: 'O Senado', em: [-3, 1.6, .8], nota: 'Continua se reunindo. Mantém a forma da República, mas já não decide o essencial.' }, { t: 'As legiões', em: [3, 1.6, .8], nota: 'A base real do poder imperial. Quem controla o exército controla Roma.' }],
      cena: k => {
        // Sem trono nem coroa: a cena é a do texto, ele não se diz rei. Cadeira curul, toga e templo no Fórum.
        k.templo([0, 0, -4.2], { esc: 1.5, cor: '#efe6d2' }); k.com('marmore', () => { for (let l = 0; l < 3; l++) k.bloco('#e4dcc6', [0, l * .13, -1.9], [3.4 - l * .4, .13, 2 - l * .4]); });
        k.em([0, .39, -2.05], () => { k.com('madeira', () => { for (const z of [-.16, .16]) for (const q of [-1, 1]) k.viga('#7a5230', [q * .24, 0, z], [-q * .24, .42, z], .03); k.bloco('#8a5f38', [0, .42, 0], [.6, .05, .42]); }); k.com('pano', () => k.bloco('#7a2b33', [0, .47, 0], [.5, .05, .36])); });
        k.pessoa([0, .39, -1.5], { ...RETRATO, tunica: true, cor: '#efe6d2', braco: 'alto', esc: 1.5 }); k.estatua([-1.9, 0, -2.4], '#d8d0bd', 1.3, { tunica: true });
        k.em([-3, 0, .6], () => { for (let l = 0; l < 3; l++) { k.bloco('#e4dcc6', [-l * .7, 0, 0], [.68, .16 + l * .22, 3.4]); for (let i = 0; i < 5; i++) k.pessoa([-l * .7, .16 + l * .22, -1.3 + i * .65], { ...RETRATO, tunica: true, cor: TOGA[(i + l) % 3], sentada: true, rot: Math.PI / 2, esc: 1.15 }); } }); for (let l = 0; l < 3; l++) for (let i = 0; i < 5; i++) k.pessoa([2.6 + l * .65, 0, -.8 + i * .65], { ...LEGIAO, rot: -Math.PI / 2, esc: 1.15 }); k.estandarte([2.2, 0, -1.8], '#a8332c', 2.4, TINTA.ouro); k.foco = { em: [0, 2.8, -.4], forca: 9, cor: '#ffd58e' };
      },
    },
    {
      trilho: 'Escravidão', quando: 'República e Império', onde: 'Latifúndio itálico', titulo: ['A conquista', 'vira trabalho'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros', 'multidao'],
      texto: 'Povos conquistados são escravizados e postos a trabalhar em grandes propriedades, os latifúndios, e também nas casas, no ensino e na administração. A escravidão romana não se baseava em raça: vinha da guerra, do comércio ou do nascimento. A alforria tinha regras próprias, e o liberto podia obter direitos e até prosperar.',
      gancho: 'Por que um império tão rico cai?', camera: { ang: 18, alt: 22, dist: 15.5, alvo: [0, .7, .2] },
      rotulos: [{ t: 'Latifúndio', em: [-2.6, 1.1, 1.2], nota: 'Grandes propriedades que crescem com as conquistas e o trabalho de pessoas escravizadas.' }, { t: 'O mestre grego', em: [2.4, 1.7, .4], nota: 'Muitos escravizados gregos ensinavam e administravam, às vezes mais instruídos que o proprietário.' }, { t: 'A alforria', em: [4.2, 1.7, 2], nota: 'Dava origem aos libertos: socialmente abaixo dos nascidos livres, mas com certos direitos.' }],
      cena: k => {
        k.lavoura('trigo', [-3, .8], 13, 9, .34); for (let i = 0; i < 9; i++) k.pessoa([-5 + (i % 5), 0, -.6 + Math.floor(i / 5) * 2.4], { ...RETRATO, tunica: true, cor: '#a89a80', mao: 'enxada', descalco: true, rot: i }); k.pessoa([-.4, 0, .8], { ...RETRATO, tunica: true, cor: '#7a5a3a', rot: -1.4, esc: 1.15 });
        k.em([3, 0, -2.4], () => { k.palacio([0, 0, 0], { w: 3.6, cor: '#efe2c2' }); }); k.em([2.4, 0, .2], () => { k.pessoa([0, 0, 0], { ...RETRATO, tunica: true, cor: '#8fa2ac', barba: true, mao: 'livro', esc: 1.25 }); for (const x of [-.5, 0, .5]) k.pessoa([x, 0, .9], { ...RETRATO, tunica: true, cor: '#efe6d2', sentada: true, rot: Math.PI, esc: .85 }); }); k.em([4.2, 0, 1.8], () => { k.mesa([0, 0, 0], 1, .6, { papeis: 2, h: .5 }); k.pessoa([-.2, 0, -.5], { ...RETRATO, tunica: true, cor: '#efe6d2', esc: 1.2 }); k.pessoa([.2, 0, .6], { ...RETRATO, tunica: true, cor: '#a89a80', braco: 'alto', rot: Math.PI, esc: 1.2 }); });
        for (let i = 0; i < 6; i++) k.jarro([1 + (i % 3) * .3, 0, 2.8 + Math.floor(i / 3) * .32], 1.3, '#b0633c'); k.sacos(6, [-.4, 3.4], .45, '#d9b566'); k.cipreste([1, 0, -2.4], 1.4); k.cipreste([5.6, 0, -1.6], 1.4); k.cipreste([.4, 0, -3], 1.2); k.em([1.2, 0, 4.2], () => { k.boi('#8a5a3c'); k.em([-1.4, 0, 0], () => k.carroca('#cdb78e')); });
      },
    },
    {
      trilho: 'A longa crise', quando: 'Antes de 476', onde: 'Fronteira do Império', titulo: ['Muro grande,', 'cofre vazio'], luz: 'inverno', chao: 'grama', fundo: 'serra', som: ['vento', 'tambor', 'fogo'],
      texto: 'Não foi um tombo só. Povos germânicos e hunos pressionam as fronteiras. O exército e a burocracia crescem, e o imposto não cobre a conta. Imperadores são derrubados pela força. No fim do século IV, o Império se divide em Ocidental e Oriental, e cada metade segue seu rumo.',
      gancho: 'E as duas metades, como terminam?', camera: { ang: -18, alt: 21, dist: 16, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A fronteira', em: [-.4, 2, -.4], nota: 'Extensa e cara. Defender tudo exigia tropa que a arrecadação já não pagava.' }, { t: 'Povos germânicos', em: [-4, 1.5, 1.8], nota: '“Bárbaro” era o nome romano para o estrangeiro. A pressão externa é uma causa entre várias.' }, { t: 'O cofre', em: [3.4, 1.4, 1.4], nota: 'Crise fiscal: exército e burocracia caros, receita insuficiente. Soma-se à disputa pelo trono.' }],
      cena: k => {
        k.muralha([-.8, -5], [-.4, 1], 1.5, '#a39a86'); k.muralha([-.2, 2.6], [.2, 6], 1.5, '#a39a86'); k.torre([-.4, 0, 1], 2.4, .5, '#a39a86'); k.torre([-.2, 0, 2.6], 2.4, .5, '#a39a86'); k.multidao(22, [-4, 1.6], [3.6, 3], { ...RETRATO, cores: ['#6b5a48', '#5b6350', '#7a5a3a'], calca: '#4a4038', barba: true, cabelo: 'longo', mao: 'lanca', olhar: [2, 1.6] }); for (let i = 0; i < 3; i++) k.em([-5 + i * .9, 0, -1.2 - (i % 2) * .8], () => k.cavalo(['#5b3d2a', '#33261f', '#8a6a4a'][i], { ...RETRATO, cor: '#5b4a3c', barba: true, mao: 'lanca' }), .2);
        for (let i = 0; i < 6; i++) k.pessoa([.8 + (i % 2) * .5, 0, .4 + Math.floor(i / 2) * 1.1], { ...LEGIAO, rot: -Math.PI / 2, esc: 1.1 }); k.em([3.4, 0, 1.2], () => { k.bloco('#5a3c26', [0, 0, 0], [1.1, .42, .7]); k.moedas([-.2, .42, 0], 2); k.pessoa([0, 0, -.8], { ...RETRATO, tunica: true, cor: '#efe6d2', esc: 1.2 }); for (const x of [-.6, .6]) k.pessoa([x, 0, .9], { ...LEGIAO, rot: Math.PI }); }); k.templo([3.8, 0, -3.2], { esc: 1.1 }); for (const [x, z] of [[2, -1.6], [5.4, -.6]] as const) k.coluna([x, 0, z], 1.3, TINTA.marmore, true); k.fogo([-5.4, 0, 3.6], .4); k.bosque(6, [-5, -3.6], 1.3, 'pinheiro');
      },
    },
    {
      trilho: 'O legado', quando: '476, 1453 e hoje', onde: 'Ocidente e Oriente', titulo: ['Cai a metade,', 'fica a língua'], luz: 'dia', chao: 'mapa',
      texto: 'O Ocidente termina em 476. O Oriente, que chamamos de Império Bizantino, dura quase mil anos a mais, até 1453. E Roma não some: o direito romano inspira leis de hoje, sua engenharia e suas cidades fazem escola, e o latim vira português, espanhol, francês e italiano. Você está lendo uma herança.',
      gancho: '', camera: { ang: 4, alt: 50, dist: 16, alvo: [0, .2, .2] },
      rotulos: [{ t: 'Ocidente, 476', em: [-2.2, 1.5, .2], nota: 'Fim formal do Império Romano do Ocidente, depois de um longo processo de crise.' }, { t: 'Oriente, 1453', em: [2.8, 1.7, .2], nota: 'O Império Bizantino sobrevive por quase um milênio, com capital em Constantinopla.' }, { t: 'Línguas românicas', em: [-3.6, 1, 1.4], nota: 'Português, espanhol, francês e italiano vêm do latim falado nas terras do Império.' }],
      cena: k => {
        k.mapa({ oeste: -13, leste: 42, sul: 28, norte: 54, largura: 12, terra: '#cdbf98', destaque: [{ paises: ['Portugal', 'Spain', 'France', 'Italy', 'United Kingdom', 'Belgium', 'Switzerland', 'Tunisia', 'Algeria', 'Morocco'], cor: '#b8604a', alto: .2 }, { paises: ['Greece', 'Turkey', 'Bulgaria', 'Syria', 'Egypt', 'Israel', 'Lebanon', 'Albania', 'Macedonia', 'Cyprus'], cor: '#8a6aa8', alto: .28 }] });
        const ro = k.geo(12.5, 42), co = k.geo(29, 40.8), pt = k.geo(-8, 39.5), fr = k.geo(2.5, 47), es = k.geo(-4, 40); k.em([ro[0], .22, ro[2]], () => { for (const [x, q] of [[-.3, true], [0, false], [.35, true]] as const) k.em([x, 0, 0], () => k.coluna([0, 0, 0], q ? .8 : 1.6, TINTA.marmore, q), 0, .5); k.pedras(5, [0, .2], .4); }); k.em([co[0], .3, co[2] - .1], () => { k.igreja([0, 0, 0], .55); k.muralha([-.6, .5], [.6, .5], .3); }); for (const [p, c] of [[pt, '#3f8a5c'], [es, '#d9a441'], [fr, '#3f6c94']] as const) { k.livro([p[0], .24, p[2]], .55, c); k.rota('#efe6d2', [ro[0], .6, ro[2]], [p[0], .4, p[2]], { alto: .7, de: .2, ate: .7 }); } k.percurso(() => k.caravela(.5, null), [[-1, .12, 1.9], [2, .12, 2.4]], { laco: 24 });
      },
    },
  ],
};

export const baixaIdadeMedia: Narrativa = {
  id: 'summary-historia-baixa-idade-media', materia: 'historia', nome: 'A cidade volta, a peste chega',
  fecho: 'O arado encheu o celeiro, o celeiro encheu a cidade, e as rotas trouxeram seda, livros e também a peste. No aperto do século XIV, quem sobreviveu passou a valer mais, e o feudalismo começou a ceder.',
  atos: [
    {
      trilho: 'O arado', quando: 'A partir do século XI', onde: 'Campos europeus', titulo: ['Sobra pão,', 'sobra gente'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros', 'sino'],
      texto: 'O arado pesado de aiveca corta o solo argiloso que o antigo não vencia. A rotação trienal divide a terra em três e deixa menos chão parado. A colheita cresce, a população cresce, e aparece excedente. Pela primeira vez em séculos, há comida para quem não planta.',
      gancho: 'Para onde vai essa gente?', camera: { ang: 14, alt: 25, dist: 16, alvo: [0, .5, .2] },
      rotulos: [{ t: 'Arado de aiveca', em: [-1.4, 1.3, 2.8], nota: 'Vira o solo pesado e argiloso da Europa. Mais eficiente, aumenta a área que dá para cultivar.' }, { t: 'Rotação trienal', em: [0, 1, -.6], nota: 'Dois campos produzem enquanto o terceiro descansa. Reduz a parte da terra em pousio.' }, { t: 'O celeiro', em: [4.4, 2, -1.6], nota: 'O excedente sustenta população urbana que não trabalha diretamente na lavoura.' }],
      cena: k => {
        k.lavoura('trigo', [-3.9, -.4], 9, 9, .34); k.lavoura('soja', [0, -.4], 9, 9, .34); k.com('terra', () => k.bloco('#8a6a4a', [3.4, .004, .3], [3, .03, 3.2])); for (const x of [-2, 1.9]) k.cerca([x, -2.2], [x, 1.6], false, .5);
        k.percurso(() => { k.boi('#8a5a3c'); k.em([0, 0, .5], () => k.boi()); k.viga(TINTA.madeira, [-.5, .32, .25], [-1.5, .2, .25], .04); k.com('metal', () => k.chapa('#6b7076', [[0, 0], [.4, .05], [.1, .34]], [-1.7, .02, .25], 0, .06)); k.bloco('#6b4e33', [-1.6, 0, .25], [.5, .06, .4]); k.pessoa([-2.1, 0, .25], { cor: '#7a5a3a', chapeu: 'palha', rot: Math.PI / 2, esc: 1.1 }); }, [[-5, 0, 2.6], [4.8, 0, 2.7]], { laco: 30, fase: .4 });
        for (let i = 0; i < 8; i++) k.pessoa([-5.2 + i * 1.05, 0, -1.8 + (i % 3) * 1.2], { cor: CAMPONES[i % 4], saia: i % 3 === 1 ? '#6b5a48' : undefined, chapeu: i % 2 ? 'palha' : 'lenco', mao: i % 2 ? 'enxada' : 'saco', rot: i }); k.em([4.4, 0, -2.4], () => { k.casa([0, 0, 0], { esc: 2.1, teto: TINTA.palha }); k.sacos(9, [-.2, 1.6], .5, '#d9b566'); }); k.casario(5, [-3.6, -4], 1.4, { teto: TINTA.palha }); k.igreja([0, 0, -4.2], .9); k.rebanho(7, [2.6, 4.2], 1.2);
      },
    },
    {
      trilho: 'A cidade', quando: 'Séculos XI a XIII', onde: 'Burgo medieval', titulo: ['Oficina aberta,', 'regra na porta'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'maquinas', 'sino'],
      texto: 'As cidades renascem como centros de comércio e artesanato. Cada profissão tem sua corporação de ofício, que controla qualidade, preço e formação dos novos mestres. O ferreiro não faz como quer: faz como a corporação manda. É proteção para quem está dentro e barreira para quem está fora.',
      gancho: 'E de onde vêm os produtos raros?', camera: { ang: -16, alt: 20, dist: 14, alvo: [0, .8, .1] },
      rotulos: [{ t: 'A oficina', em: [-2.4, 1.8, .4], nota: 'Mestre e aprendizes no mesmo lugar. Aprender o ofício passa pela corporação.' }, { t: 'A corporação', em: [2.8, 1.9, .2], nota: 'Associação por profissão que regula qualidade, preço e entrada de novos artesãos.' }, { t: 'A feira da cidade', em: [.6, 1.9, -.9], nota: 'A cidade vive do que troca. O campo abastece, o artesão transforma, o mercador leva.' }],
      cena: k => {
        k.rua(8, -3, { tipo: 'medieval' }); k.em([-2.4, 0, 0], () => { k.fogo([-.9, .45, -.3], .28); k.com('tijolo', () => k.bloco('#7a6a5c', [-.9, 0, -.3], [.8, .44, .7])); k.com('metal', () => { k.bloco('#4a4f55', [.1, .34, .2], [.46, .16, .2]); }); k.bloco(TINTA.madeira, [.1, 0, .2], [.28, .34, .26]); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#6b4a32', mao: 'martelo', braco: 'alto', barba: true, esc: 1.25 }), (g, t) => { g.position.set(.1, 0, -.4); g.rotation.x = Math.max(0, Math.sin(t * 4)) * .14; }); k.pessoa([.9, 0, .5], { ...RETRATO, cor: '#8a7a5a', rot: -1.4, esc: 1 }); for (let i = 0; i < 5; i++) k.com('metal', () => k.viga('#9aa1a7', [-.6 + i * .22, .9, -.9], [-.6 + i * .22, 1.4, -.9], .02)); });
        k.em([2.8, 0, -.2], () => { k.mesa([0, 0, 0], 1.7, .8, { papeis: 3, h: .5 }); k.balanca([.55, .5, 0], .15, .4); for (const x of [-.5, .1]) k.pessoa([x, 0, -.6], { ...RETRATO, cor: x < 0 ? '#7a2b33' : '#3f5870', chapeu: 'boina', barba: true, esc: 1.2 }); k.pessoa([0, 0, .8], { ...RETRATO, cor: '#8a7a5a', mao: 'saco', rot: Math.PI, esc: 1.1 }); k.estandarte([1.2, 0, -.7], '#3f5870', 2, TINTA.ouro); }); k.mercado(2, [.6, -.9], { cargas: ['pano', 'fruta'] }); k.passantes(12, [0, 2.6], [11, 1.4], { cores: ['#7a2b33', '#6b7352', '#3f5870', '#c98a2e'] }); k.torre([5.2, 0, -1.4], 2.6, .5, '#b8ab92', '#7f3a36');
      },
    },
    {
      trilho: 'Feiras', quando: 'Séculos XII e XIII', onde: 'Champagne, França', titulo: ['A Europa', 'marca encontro'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['multidao', 'sino', 'vento'],
      texto: 'Nas feiras de Champagne, na França, mercadores de várias regiões se encontram em datas regulares. Tecidos, especiarias e metais trocam de mão, e o comércio de longa distância volta a funcionar. A feira não é festa: é o nó que amarra rotas que antes não se cruzavam.',
      gancho: 'E as rotas para o Oriente?', camera: { ang: 18, alt: 23, dist: 16, alvo: [0, .7, .2] },
      rotulos: [{ t: 'Tecidos', em: [-3, 1.6, .8], nota: 'Um dos produtos que mais circulam entre as regiões europeias.' }, { t: 'Especiarias', em: [.2, 1.6, 1.8], nota: 'Vêm de longe e valem muito. Mostram que a feira está ligada a rotas distantes.' }, { t: 'Caravana', em: [4, 1.5, 3.2], nota: 'Mercadores de várias regiões chegam em datas combinadas, com carga e notícia.' }],
      cena: k => {
        for (const [x, z, c] of [[-4.6, -1.6, '#a8433a'], [-2.4, -2, '#efe0b8'], [0, -2.2, '#3f6c8a'], [2.4, -2, '#c98a2e'], [4.6, -1.6, '#efe0b8']] as const) { k.barracaDeCampanha([x, 0, z], 1.5, c, Math.PI / 2); k.haste([x + .1, 1.4, z], [c, '#efe6d2'], .7, .35); } k.mercado(4, [-1.6, .4], { cargas: ['pano', 'grao', 'pano', 'jarro'], passo: 1.7 }); k.mercado(3, [-.2, 2.4], { cargas: ['grao', 'fruta', 'pano'], passo: 1.7 }); k.multidao(18, [0, 1.4], [9, 1], { ...RETRATO, cores: ['#7a2b33', '#6b7352', '#3f5870', '#c98a2e', '#5a3a6a'], chapeu: 'boina', olhar: [0, -1] });
        for (let i = 0; i < 2; i++) k.percurso(() => { k.carroca('#cdb78e'); k.em([-1.4, 0, .5], () => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#6b5a48', chapeu: 'boina', mao: 'saco', rot: Math.PI / 2 })); }, [[7, 0, 4], [-7, 0, 4.4]], { laco: 30, fase: i * .5 }); k.em([3.6, 0, .6], () => { k.mesa([0, 0, 0], 1.3, .7, { papeis: 1, h: .5 }); k.moedas([.3, .5, 0], 9); k.moedas([0, .5, .1], 6); k.pessoa([0, 0, -.6], { ...RETRATO, cor: '#2f3f5c', chapeu: 'boina', barba: true, esc: 1.2 }); }); k.castelo([-5.6, 0, -5], .9); k.bosque(5, [5.4, -4], 1.3); k.barris(5, [5, 1.8], .5);
      },
    },
    {
      trilho: 'Cruzadas', quando: '1099 e depois', onde: 'Jerusalém', titulo: ['Foram pela cruz,', 'voltaram com seda'], luz: 'tarde', chao: 'areia', fundo: 'dunas', som: ['tambor', 'vento', 'multidao'],
      texto: 'Entre os séculos XI e XIII, expedições cristãs partem para tomar Jerusalém. Conquistam a cidade em 1099 e a perdem de vez ao longo do século XIII. O efeito maior é outro: cresce o contato com o mundo islâmico e bizantino, de onde chegam especiarias, tecidos finos e saberes técnicos e científicos.',
      gancho: 'O que mais viaja pelas rotas?', camera: { ang: -18, alt: 21, dist: 16, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Jerusalém', em: [2.6, 3, -2.4], nota: 'Conquistada em 1099. O controle cristão da região termina definitivamente no século XIII.' }, { t: 'Os cruzados', em: [-3.4, 1.6, 1.4], nota: 'O objetivo declarado é religioso e militar. O sucesso foi limitado e temporário.' }, { t: 'A troca', em: [3, 1.5, 1.8], nota: 'Produtos de luxo e conhecimentos preservados e desenvolvidos no mundo islâmico chegam à Europa.' }],
      cena: k => {
        k.muralha([.2, -1.6], [6, -1.6], 1.3, '#d8c08c'); for (const x of [.2, 3, 6]) k.torre([x, 0, -1.6], 1.9, .42, '#d8c08c'); k.casario(7, [3.4, -3.4], 1.7, { parede: '#e7d6b4', teto: '#d0b98a' }); k.em([3, 0, -3.6], () => { k.cilindro('#e7d6b4', [0, 0, 0], .9, 1.8, .9, 16); k.com('metal', () => k.esfera(TINTA.ouro, [0, 1.8, 0], .88, [1, .85, 1], 4)); });
        k.marcha(20, [-8, 0, 1.4], [-1.6, 0, 1.2], { ...RETRATO, cor: '#efe6d2', calca: '#7c8288', chapeu: 'elmo', mao: 'lanca', colunas: 4, passo: .55, ate: .85 }); for (const x of [-3.8, -2]) k.em([x, 0, 3], () => k.cavalo('#efe6d6', { ...RETRATO, cor: '#efe6d2', chapeu: 'elmo', mao: 'espada' }), 0, 1.15); k.estandarte([-4.8, 0, 0], '#efe6d2', 2.6, '#a8332c'); k.estandarte([-2.8, 0, -.2], '#efe6d2', 2.6, '#a8332c');
        k.em([3.2, 0, 1.6], () => { k.mesa([0, 0, 0], 1.7, .8, { h: .5 }); k.livro([-.4, .5, .1], .3, '#3f6c8a'); k.com('pano', () => { for (let i = 0; i < 3; i++) k.bloco(['#a8433a', '#3f8a7a', '#c98a2e'][i], [.4, .5 + i * .09, 0], [.55, .09, .4]); }); k.pessoa([0, 0, -.7], { pele: '#b07a52', tunica: true, cor: '#efe6d2', chapeu: 'turbante', barba: true, esc: 1.25 }); k.pessoa([-.3, 0, .8], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', rot: Math.PI, esc: 1.2 }); k.sacos(5, [1.4, .3], .4, '#c98a2e'); }); k.palmeira([.2, 0, .2], 1.7); k.palmeira([5.8, 0, .4], 1.9);
      },
    },
    {
      trilho: 'A Peste', quando: '1347–1351', onde: 'Cidade europeia', titulo: ['O navio trouxe', 'mais que carga'], luz: 'noite', chao: 'lama', fundo: 'casario', som: ['sino', 'vento', 'fogo'],
      texto: 'A Peste Negra chega provavelmente pelas rotas comerciais vindas da Ásia Central. Em poucos anos, mata entre um terço e metade dos europeus. A mesma cidade cheia e conectada que enriqueceu a Europa facilita o contágio. Casas fecham, campos ficam vazios, e a sociedade inteira se desorganiza.',
      gancho: 'E quem sobrou para trabalhar?', camera: { ang: 14, alt: 20, dist: 14, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Rua vazia', em: [-2.6, 1.7, .4], nota: 'Entre um terço e metade da população europeia morreu entre 1347 e 1351.' }, { t: 'A carroça', em: [.8, 1.3, 1.6], nota: 'O volume de mortes ultrapassa a capacidade das cidades. É ruptura, não um surto comum.' }, { t: 'As rotas', em: [4.6, 2, .6], nota: 'A doença provavelmente veio com o comércio desde a Ásia Central. Conexão também espalha epidemia.' }],
      cena: k => {
        k.rua(8, -2.6, { tipo: 'medieval' }); k.percurso(() => { k.carroca('#6b5a48'); }, [[-5, 0, 1.5], [3, 0, 1.6]], { ate: 1, balanco: .02 }); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, tunica: true, cor: '#2b2726', chapeu: 'lenco', mao: 'tocha', esc: 1.2 }), (g, _t, p) => { g.position.set(-6.4 + p * 8, 0, 1.5); g.rotation.y = Math.PI / 2; });
        for (const [x, z, r] of [[-3.4, .2, 1], [-2.4, 0, -.6], [2.2, -.2, .4]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: '#5b5148', saia: x < -3 ? '#4a4038' : undefined, sentada: true, rot: r }); k.pessoa([-1.2, 0, .2], { ...RETRATO, tunica: true, cor: '#6b4a32', mao: 'cruz', esc: 1.2 }); for (const [x, z] of [[-4.4, 2.8], [2, 3], [4, 2.4]] as const) k.fogo([x, 0, z], .3, x === 2); k.fumaca([2, .5, 3], '#4a4540', 1.4, 6); k.agua([5.8, .02, 1], 2.4, 8, true, undefined, .1); k.vivo(() => k.caravela(1), (g, t) => { g.position.set(5.6, Math.sin(t * .8) * .04, .4); g.rotation.y = 1.4; }); k.barris(4, [4, .4], .5); k.igreja([0, 0, -5], 1.2);
      },
    },
    {
      trilho: 'O preço do braço', quando: '1337–1453', onde: 'França e Inglaterra', titulo: ['Menos gente,', 'mais voz'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['multidao', 'tambor', 'fogo'],
      texto: 'Com poucos braços vivos, o trabalho vale mais. Camponeses exigem melhores condições e às vezes conseguem, o que abala a servidão. Ao mesmo tempo, França e Inglaterra travam a Guerra dos Cem Anos. Senhores enfraquecidos, guerra cara, laços feudais frouxos: abre-se caminho para reis mais fortes.',
      gancho: '', camera: { ang: -14, alt: 21, dist: 16, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Camponeses', em: [-2.8, 1.5, 1.6], nota: 'A escassez de mão de obra aumenta o poder de barganha de quem sobreviveu.' }, { t: 'O senhor', em: [-.4, 1.8, -.6], nota: 'Precisa negociar para não perder quem trabalha. As estruturas senhoriais se enfraquecem.' }, { t: 'Cem Anos', em: [4, 1.8, .6], nota: 'De 1337 a 1453, França e Inglaterra disputam territórios e sucessão. O conflito agrava a crise.' }],
      cena: k => {
        k.castelo([-1.6, 0, -4], 1.2); k.pessoa([-.5, 0, -.6], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, rot: -.8, esc: 1.35 }); for (const x of [-1.1, .1]) k.pessoa([x, 0, -1], { ...RETRATO, cor: '#7c8288', chapeu: 'elmo', mao: 'lanca', rot: -.8, esc: 1.15 }); k.multidao(18, [-3, 1.8], [4, 2], { cores: CAMPONES, chapeu: 'palha', mao: 'enxada', braco: 'alto', olhar: [-.5, -.6] }); k.lavoura('trigo', [-4.4, -1.4], 7, 4, .34); k.casa([-5.4, 0, .2], { esc: 1.2, teto: TINTA.palha }); k.com('terra', () => k.bloco('#7a5f45', [-3, .004, 4], [5, .02, 1.2]));
        k.multidao(14, [2.6, 1.4], [1.2, 3], { ...RETRATO, cor: '#3f5f9a', calca: '#7c8288', chapeu: 'elmo', mao: 'lanca', olhar: [6, 1] }); k.multidao(14, [5.4, 1.2], [1.2, 3], { ...RETRATO, cor: '#a8332c', calca: '#7c8288', chapeu: 'elmo', mao: 'lanca', olhar: [0, 1] }); k.estandarte([2.4, 0, -.6], '#3f5f9a', 2.6, TINTA.ouro); k.estandarte([5.6, 0, -.8], '#a8332c', 2.6, TINTA.ouro); k.fogo([4, 0, -1.6], .35); k.fumaca([4, .5, -1.6], '#6b625a', 1.6, 6); k.bosque(4, [5, -3.8], 1.2);
      },
    },
  ],
};
