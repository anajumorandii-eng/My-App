import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

/** Retratado conhecido não sorteia aparência. */
const RETRATO = { pele: '#e0b08a' } as const;
const SOLDADO = { cor: '#3a4a63', calca: '#7a2b33', chapeu: 'quepe', mao: 'fuzil' } as const;
const BANDEIRA = ['#2f7a4a', '#e3b83a', '#2f7a4a'];
const URBANOS = ['#3f3a36', '#5b4a3c', '#6a6258', '#42505c'];

export const republicaDaEspada: Narrativa = {
  id: 'summary-historia-a-republica-da-espada', materia: 'historia', nome: 'Marechais no comando',
  fecho: 'A República nasceu sob comando militar e atravessou crise no Congresso, revolta naval e guerra no Sul. Quando os civis assumem, quem ganha espaço são as oligarquias, e as Forças Armadas seguem por perto.',
  atos: [
    {
      trilho: 'Deodoro', quando: '1889–1891', onde: 'Rio de Janeiro', titulo: ['Um regime novo,', 'uma farda no topo'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'tambor', 'sino'],
      texto: 'A monarquia caiu e o Brasil é uma República sem nenhuma experiência republicana. Quem assume é um militar, o marechal Deodoro da Fonseca. Ele precisa montar instituições do zero, com setores monarquistas ainda influentes ao redor. Governa de forma autoritária e centralizadora, e o choque com o Legislativo não demora.',
      gancho: 'E quando o Congresso discorda?', camera: { ang: 18, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Deodoro da Fonseca', em: [0, 2.2, -1.2], nota: 'Marechal e primeiro presidente. Governa concentrando poder, num país que nunca tinha sido república.' }, { t: 'A tropa', em: [-3.2, 1.4, 1.8], nota: 'O Exército sustenta o novo governo. Vem daí o nome República da Espada.' }, { t: 'Monarquistas', em: [4, 1.6, 1.6], nota: 'Perderam o trono, mas não a influência. No início, resistem ao regime que acabou de nascer.' }],
      cena: k => {
        k.palacio([0, 0, -3.4], { w: 5, cor: '#e7d6b4', cupula: true }); k.bloco('#c9b78f', [0, 0, -1.3], [2.6, .32, 1.3]); k.bloco('#b7a47c', [0, 0, -.5], [2, .16, .5]);
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#2f3f5c', calca: '#efe4cb', chapeu: 'quepe', barba: true, mao: 'espada', braco: 'alto', esc: 1.4 }), (g, t) => { g.position.set(0, .32, -1.2); g.rotation.y = Math.sin(t * .5) * .2; });
        for (const x of [-2, 2]) k.haste([x, 0, -1.4], BANDEIRA, 2.6, .9); for (const x of [-1, 1]) k.pessoa([x, .32, -1.4], { ...RETRATO, cor: '#2b2726', chapeu: 'cartola', barba: true, esc: 1.15 });
        k.marcha(12, [-6, 0, 2], [-2.2, 0, 1.2], { ...SOLDADO, colunas: 3, ate: .6 }); k.marcha(8, [-6.4, 0, 3.8], [-1.6, 0, 3], { ...SOLDADO, colunas: 2, ate: .7 });
        k.vivo(() => k.cavalo('#4a3325', { cor: '#2f3f5c', chapeu: 'quepe', mao: 'espada', braco: 'alto' }), (g, t) => { g.position.set(-.6, Math.abs(Math.sin(t * 1.4)) * .02, 1.4); g.rotation.y = -.4; });
        k.em([4, 0, 1.4], () => { k.multidao(7, [0, 0], [1.8, 1.4], { ...RETRATO, cores: ['#2b2726', '#4a3a52', '#3f3a36'], chapeu: 'cartola', olhar: [-4, -2] }); }); k.passantes(8, [1, 4.6], [10, 1], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a'] });
        k.rua(6, -5.6, { x: 0 }); for (const x of [-3.6, 3.4]) k.lampiao([x, 0, -.4], 1.8); k.palmeira([5.6, 0, -1.6], 2); k.palmeira([-5.4, 0, -1.6], 1.9);
      },
    },
    {
      trilho: 'Congresso fechado', quando: 'Novembro de 1891', onde: 'Capital federal', titulo: ['Vinte dias', 'para cair'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Em 3 de novembro de 1891, em conflito com os parlamentares, Deodoro dissolve o Congresso Nacional. Em vez de resolver a disputa, o ato abre uma crise institucional. A pressão cresce e, em 23 de novembro, vinte dias depois, ele renuncia. Assume o vice, Floriano Peixoto, outro marechal, com problemas ainda maiores pela frente.',
      gancho: 'A Marinha não aceita Floriano', camera: { ang: 12, alt: 25, dist: 15, alvo: [0, .9, -.2] },
      rotulos: [{ t: 'Cadeiras vazias', em: [0, 1.8, -2.6], nota: 'Dissolver o Legislativo tira do governo o único espaço em que o conflito podia ser negociado.' }, { t: 'A renúncia', em: [1.7, 1.4, 1.4], nota: 'Só vinte dias separam o fechamento do Congresso da saída de Deodoro.' }, { t: 'Floriano Peixoto', em: [3.4, 1.7, 1.6], nota: 'O vice assume até 1894. Enfrentará uma revolta naval e uma guerra civil no Sul.' }],
      cena: k => {
        k.bloco('#7a3a34', [0, .005, 0], [8, .02, 5]); k.plenario([0, 0, .8], { filas: 3, r: 2.6, vazio: true, cor: '#6b4630' });
        k.marcha(6, [-5, 0, 3.6], [-1.6, 0, 1.4], { ...SOLDADO, colunas: 2, ate: .45 }); for (const x of [-3.2, 3.2]) k.pessoa([x, 0, -.6], { ...SOLDADO, rot: x < 0 ? .8 : -.8 });
        k.marcha(8, [0, 0, .8], [5.6, 0, 3.8], { ...RETRATO, cor: '#2f3338', chapeu: 'cartola', barba: true, mao: 'mala', colunas: 2, de: .2, ate: .95 });
        k.mesa([1.8, 0, 1.2], 1.6, .8, { papeis: 4, h: .5 }); k.pessoa([1.6, 0, .5], { ...RETRATO, cor: '#2f3f5c', calca: '#efe4cb', barba: true, esc: 1.25 }); k.pessoa([3.4, 0, 1.4], { ...RETRATO, cor: '#2f3f5c', calca: '#2f3f5c', chapeu: 'quepe', esc: 1.25, rot: -1 });
        k.vivo(() => k.bloco(TINTA.papel, [0, 0, 0], [.34, .012, .26]), (g, t, p) => { const u = trecho(p, .5, .8); g.position.set(1.8 + u * 1.3, .56 + Math.sin(u * 3.14) * .5, 1.2); g.rotation.y = t * .1; });
        for (const x of [-4.6, 4.8]) k.haste([x, 0, -1.8], BANDEIRA, 2.4, .8); k.cair('papel', 24, 4);
      },
    },
    {
      trilho: 'Revolta da Armada', quando: '1893–1894', onde: 'Baía de Guanabara', titulo: ['Canhões', 'virados para casa'], luz: 'guerra', chao: 'mar', fundo: 'costa', som: ['mar', 'artilharia', 'fogo'],
      texto: 'Oficiais da Marinha se levantam contra a centralização de poder de Floriano Peixoto. Entre alguns, resta também simpatia pela monarquia. Os navios ameaçam bombardear o Rio de Janeiro, a própria capital do país. O governo resiste em terra, com apoio popular e de setores do Exército, e a revolta acaba contida.',
      gancho: 'No Sul, a guerra é a pé e a cavalo', camera: { ang: -20, alt: 19, dist: 17, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Navios rebelados', em: [-2.6, 2, 2], nota: 'A oficialidade naval contesta a centralização. Parte dela guarda simpatia pelo antigo regime.' }, { t: 'O Rio na mira', em: [3.6, 2.2, -2.4], nota: 'A capital federal vira alvo da própria frota brasileira.' }, { t: 'Defesa em terra', em: [3, 1.3, .6], nota: 'Exército e apoio popular sustentam Floriano. É o que impede a queda do governo.' }],
      cena: k => {
        for (const [x, z, f] of [[-3, 2.4, 0], [-4.6, -.6, 2], [-1, 4.4, 4]] as const) k.vivo(() => { k.encouracado(1.05); k.haste([-1.5, .5, 0], ['#2f7a4a', '#e3b83a'], .8, .3); }, (g, t) => { g.position.set(x + Math.sin(t * .12 + f) * .3, Math.sin(t + f) * .05, z); g.rotation.set(Math.sin(t * .8 + f) * .03, .35, 0); });
        k.em([4, 0, -2.2], () => { k.bloco('#a99a78', [0, -.4, 0], [6, .6, 4.6]); k.em([0, .2, 0], () => { k.casario(7, [.6, -.6], 1.8, { luz: true }); k.igreja([-.6, 0, -1.6], .9); k.palacio([1.6, 0, .3], { w: 2.2, cor: '#e7d6b4', esc: .8 }); for (const x of [-2.3, -1.4, -.5]) k.canhao([x, 0, 1.6], -2, 1.1); k.multidao(10, [-1.2, 1], [2.6, .8], { ...SOLDADO, olhar: [-6, 4] }); k.barricada([-1.4, 0, 2.1], 3, 0); }); });
        k.explosao([1.4, .1, 1.2], .8, .1); k.explosao([.4, .1, -1], .7, .55); k.explosao([2.6, .7, -2.6], .6, .8); k.fumaca([4.6, 1.2, -2.6], '#6f655c', 1.5, 6); for (const [x, z] of [[-1.8, 2.2], [-3.4, -.8]] as const) k.fumaca([x, .8, z], '#c9c2b6', .8, 4);
        k.morro('#5e6a52', [-2.6, -.6, -9], 3.2, 3.8); k.morro('#55624c', [5, -.6, -10], 2.4, 5);
      },
    },
    {
      trilho: 'Federalistas', quando: '1893–1895', onde: 'Rio Grande do Sul', titulo: ['A guerra', 'dentro do estado'], luz: 'inverno', chao: 'grama', fundo: 'campos', som: ['vento', 'tambor', 'artilharia'],
      texto: 'No Rio Grande do Sul, os federalistas enfrentam o governo de Júlio de Castilhos. Querem parlamentarismo e revisão das constituições estaduais. Do outro lado estão os republicanos locais, aliados de Floriano. Vira um dos conflitos internos mais sangrentos da República, com execuções sumárias praticadas pelos dois lados.',
      gancho: 'Como os marechais saem de cena?', camera: { ang: 16, alt: 18, dist: 16, alvo: [0, .8, .3] },
      rotulos: [{ t: 'Federalistas', em: [-3.2, 1.8, .6], nota: 'Defendem o parlamentarismo. Alguns setores têm simpatia pela monarquia, mas não é essa a pauta de todos.' }, { t: 'Republicanos', em: [3.4, 1.8, .4], nota: 'Apoiam Júlio de Castilhos no estado e Floriano Peixoto no governo federal.' }, { t: 'Campo sem trégua', em: [0, 1.1, 2.6], nota: 'A brutalidade dos dois lados marcou por décadas a memória política gaúcha.' }],
      cena: k => {
        const linha = (lado: number, pano: string, lenco: string) => { for (let i = 0; i < 9; i++) k.vivo(() => k.cavalo(['#5b3d2a', '#8a6a4a', '#33261f'][i % 3], { cor: pano, calca: '#d9cbb0', chapeu: 'palha', mao: i % 3 ? 'lanca' : 'espada', braco: i % 3 ? undefined : 'alto' }), (g, t, p) => { const u = trecho(p, 0, .7); g.position.set(lado * (5.6 - u * 2.9 - (i % 3) * -.7), Math.abs(Math.sin(t * 5 + i)) * .06 * (p < .7 ? 1 : .15), -1.7 + Math.floor(i / 3) * 1.35 + (i % 3) * .25); g.rotation.y = lado > 0 ? Math.PI : 0; }); k.haste([lado * 4.4, 0, -2.2], [lenco, lenco], 2.4, .8); };
        linha(-1, '#8a5a3c', '#a8332c'); linha(1, '#3a4a63', '#efe4cb'); k.multidao(8, [-5, 2.8], [1.6, 1.8], { cor: '#7a5a3a', chapeu: 'palha', mao: 'lanca', olhar: [6, 0] }); k.multidao(8, [5, 2.8], [1.6, 1.8], { ...SOLDADO, olhar: [-6, 0] });
        k.explosao([.2, .1, -1.4], .6, .2); k.explosao([-.4, .1, 1.4], .6, .7); k.fumaca([.8, .1, -2.4], '#8d8880', 1.4, 5); k.cerca([-6, -3.4], [6, -3.8], false, .6); k.casa([3.8, 0, -5], { esc: 1.5, parede: '#d9cbb0' }); k.fogo([4.6, 1, -5], .4, false); k.fumaca([4.4, 1.4, -5], '#5a534b', 1.5, 5);
        k.rebanho(7, [-3, -5], 1.6, 'boi'); k.bosque(5, [-6, -4.8], 1.2, 'pinheiro'); k.pedras(8, [0, 2.6], 2.6);
      },
    },
    {
      trilho: 'Civis no poder', quando: '1894', onde: 'Rio de Janeiro', titulo: ['Sai a farda,', 'entra o café'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino', 'passaros'],
      texto: 'Prudente de Morais é eleito em 1894, o primeiro presidente civil do Brasil. A fase militar direta termina, mas a Primeira República continua. Cresce agora a influência das oligarquias de São Paulo e Minas Gerais. O Exército deixa a Presidência sem deixar a política: vai sustentar governos e, décadas depois, contestá-los com o tenentismo.',
      gancho: '', camera: { ang: -14, alt: 21, dist: 16, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Prudente de Morais', em: [0, 2.1, -1], nota: 'Primeiro civil na Presidência. A eleição dele encerra a República da Espada, não a Primeira República.' }, { t: 'Oligarquias', em: [3.6, 1.7, .8], nota: 'Elites paulistas e mineiras ganham peso. A aliança ficará conhecida como política do café com leite.' }, { t: 'O Exército observa', em: [-3.8, 1.5, 1], nota: 'Fora da Presidência, segue como força de sustentação e, às vezes, de contestação.' }],
      cena: k => {
        k.palacio([0, 0, -3.4], { w: 5.2, cor: '#efe2c2', cupula: true, luz: true }); k.bloco('#a8433a', [0, .005, .4], [1.4, .02, 4.4]); k.bloco('#c9b78f', [0, 0, -1.5], [2.8, .3, 1.4]);
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', barba: true, andando: true, esc: 1.35 }), (g, _t, p) => { const u = trecho(p, 0, .55); g.position.set(0, u > .85 ? .3 : 0, 3 - u * 4.2); g.rotation.y = u < 1 ? Math.PI : 0; });
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.pessoa([s * 1.1, 0, 2.4 - i * .8], { ...SOLDADO, rot: -s * Math.PI / 2, esc: 1.05 }); k.marcha(8, [-2.6, 0, 1], [-6, 0, 2.4], { ...SOLDADO, colunas: 2, de: .4, ate: 1 });
        k.em([3.6, 0, .6], () => { k.multidao(7, [0, 0], [1.8, 1.4], { ...RETRATO, cores: ['#26282b', '#4b3a2c', '#3c4650'], chapeu: 'palha', barba: true, olhar: [-4, -1] }); k.sacos(9, [1.5, -.6], .8, '#cdb78e'); }); k.multidao(14, [-2.8, 3.8], [4, 1], { cores: URBANOS, chapeu: 'cartola', olhar: [3, -3] }); k.passantes(6, [2, 4.6], [7, .8], { cores: ['#7a5a3a', '#4b6a7a', '#c98a9a'] });
        for (const x of [-2.2, 2.2]) k.haste([x, 0, -1.6], BANDEIRA, 2.6, .9); for (const x of [-3, 3]) k.lampiao([x, 0, -.8], 1.8); k.palmeira([5.8, 0, -1.4], 2); k.palmeira([-5.8, 0, -1.4], 2); k.cair('papel', 40, 5);
      },
    },
  ],
};

export const oligarquias: Narrativa = {
  id: 'summary-historia-ascensao-e-dominio-das-oligarquias', materia: 'historia', nome: 'A pirâmide do voto',
  fecho: 'Do coronel ao presidente, cada degrau trocava apoio por poder. O voto aberto alimentava a base, o Congresso filtrava a oposição e o café pagava a conta, com custos que caíam também sobre quem não o plantava.',
  atos: [
    {
      trilho: 'O pacto', quando: '1898–1902', onde: 'Palácio presidencial', titulo: ['Você me apoia,', 'eu te reconheço'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: [],
      texto: 'Campos Sales chega à Presidência e precisa de um Congresso que vote com ele. A saída é um acordo que ninguém assina: o governo federal apoia a oligarquia que manda em cada estado, e ela entrega votos e apoio às políticas federais. É a política dos governadores, que atravessa quase toda a Primeira República.',
      gancho: 'E se a oposição vencer a eleição?', camera: { ang: 14, alt: 24, dist: 11.8, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Campos Sales', em: [0, 1.8, -1.2], nota: 'Presidente de 1898 a 1902. É no governo dele que o acordo com os estados se consolida.' }, { t: 'Chefes estaduais', em: [-2.6, 1.6, .8], nota: 'Oligarquias ligadas a grandes proprietários rurais. Ganham liberdade para mandar no próprio estado.' }, { t: 'Acordo sem papel', em: [.6, 1, .5], nota: 'Nada disso está na Constituição. É um entendimento informal, e por isso difícil de contestar.' }],
      cena: k => {
        k.bloco('#7a3a34', [0, .005, 0], [7.4, .02, 4.4]); k.mesa([0, 0, 0], 3.6, 1.5, { papeis: 7, h: .5 }); k.pessoa([0, 0, -1.2], { ...RETRATO, cor: '#26282b', barba: true, esc: 1.35 });
        for (const [x, z, r] of [[-2.4, -.4, 1.4], [-2.4, .6, 1.7], [2.4, -.4, -1.4], [2.4, .6, -1.7], [-1.2, 1.4, 2.8], [0, 1.5, 3.14], [1.2, 1.4, -2.8]] as const) k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: ['#4b3a2c', '#3c4650', '#26282b'][Math.abs(Math.round(x * 3 + z)) % 3], barba: true, rot: r, esc: 1.25 }), (g, t) => { g.position.set(x, 0, z); g.rotation.x = Math.max(0, Math.sin(t * .7 + x * 2 + z)) * .06 * Math.sign(-z || 1); });
        k.em([-.7, .5, .1], () => k.moedas([0, 0, 0], 6)); k.livro([.9, .5, .1], .22); k.globo([3.8, .7, -1.8], .5, .2); k.estante([-3.6, 0, -2.6], 2, 2.6); k.estante([3.6, 0, -2.6], 2, 2.6); for (const x of [-1.5, 1.5]) k.haste([x, 0, -2.4], BANDEIRA, 2.3, .7); k.velas(3, [.2, .5, -.4], .14);
        for (const [x, z] of [[-4.6, 1.8], [4.6, 1.8]] as const) k.pessoa([x, 0, z], { ...SOLDADO, rot: x < 0 ? 1.2 : -1.2 });
      },
    },
    {
      trilho: 'Verificação', quando: 'Primeira República', onde: 'Câmara dos Deputados', titulo: ['Eleito,', 'mas não reconhecido'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Ganhar nas urnas não basta. A Comissão de Verificação de Poderes, dentro da Câmara, decide quem é deputado de verdade. Ela reconhece os alinhados às oligarquias estaduais e barra os opositores, mesmo quando vencem na sua região. A fraude não está só no dia do voto: há um segundo filtro, com carimbo oficial.',
      gancho: 'De onde vêm esses votos?', camera: { ang: -12, alt: 25, dist: 15, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A comissão', em: [0, 1.8, 1.2], nota: 'Confere os diplomas dos eleitos. Na prática, é a peça que garante só aliados no Congresso.' }, { t: 'Aliados entram', em: [-2.6, 1.7, -1.2], nota: 'Reconhecidos, sustentam o governo federal. O ciclo se repete a cada eleição.' }, { t: 'Oposição barrada', em: [4, 1.5, 2.6], nota: 'Vencer na região não garantia a cadeira. A representação já saía filtrada.' }],
      cena: k => {
        k.bloco('#40594b', [0, .005, 0], [8.4, .02, 5.4]); k.plenario([0, 0, .2], { filas: 3, r: 2.6, pessoa: { ...RETRATO }, cores: ['#2f3338', '#4b3a2c', '#3c4650'], cor: '#6b4630' });
        k.mesa([0, 0, 1.4], 2.6, .8, { pano: '#7a2b33', papeis: 6, h: .5 }); for (const x of [-.8, 0, .8]) k.pessoa([x, 0, .8], { ...RETRATO, cor: '#26282b', barba: true, esc: 1.2 });
        k.vivo(() => { k.cilindro(TINTA.madeira, [0, 0, 0], .07, .1); k.cilindro('#3b2c20', [0, .1, 0], .03, .16); }, (g, t) => g.position.set(-.3, .5 + Math.abs(Math.sin(t * 1.8)) * .28, 1.6));
        k.marcha(4, [-5, 0, 3.8], [-1.4, 0, 2.4], { ...RETRATO, cor: '#3c4650', chapeu: 'cartola', mao: 'livro', colunas: 2, ate: .6 }); k.marcha(4, [1.4, 0, 2.4], [5.2, 0, 3.8], { ...RETRATO, cor: '#7a5a3a', chapeu: 'palha', mao: 'livro', colunas: 2, de: .25, ate: .9 }); for (const z of [2.2, 3.6]) k.pessoa([3.4, 0, z], { ...SOLDADO, rot: -1.6 });
        for (const x of [-4.4, 4.4]) k.haste([x, 0, -2], BANDEIRA, 2.4, .8);
      },
    },
    {
      trilho: 'Voto de cabresto', quando: 'Até 1932', onde: 'Interior do Brasil', titulo: ['O voto', 'tem dono'], luz: 'tarde', chao: 'grama', fundo: 'sertao', limpo: [0, .6, 4.6, 2.6], som: ['vento', 'passaros', 'multidao'],
      texto: 'No interior, manda o coronel. O título vem da Guarda Nacional, mas agora nomeia qualquer grande proprietário com poder local. Quem mora e trabalha na terra dele vota como ele quer, ou perde emprego, moradia e roça. O voto é aberto, dito diante de todos, e a fiscalização costuma ser feita por aliados. O sigilo só vem em 1932.',
      gancho: 'O que paga essa máquina?', camera: { ang: 20, alt: 20, dist: 15, alvo: [0, .8, .4] },
      rotulos: [{ t: 'O coronel', em: [-2.4, 1.8, .4], nota: 'Grande proprietário que controla terra, trabalho e favor. Por isso controla também o voto.' }, { t: 'A mesa de votação', em: [.8, 1.4, .8], nota: 'Sem cabine nem sigilo, todos sabem em quem cada um votou. A coerção funciona porque o voto é visto.' }, { t: 'Os eleitores', em: [3.6, 1.4, 1.8], nota: 'Trabalhadores e pequenos agricultores. Desobedecer podia custar a casa e o sustento.' }],
      cena: k => {
        k.casa([-3.6, 0, -2.6], { esc: 2.1, parede: '#efe4cb', w: 1.5 }); k.igreja([3.2, 0, -3.6], 1); k.mesa([.8, 0, .4], 1.8, .8, { papeis: 5, h: .5 }); k.em([1.2, .5, .4], () => k.urna([0, 0, 0], .42)); for (const x of [.2, .9]) k.pessoa([x, 0, -.3], { ...RETRATO, cor: '#4b3a2c', chapeu: 'palha', barba: true, esc: 1.15 });
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#efe8d6', calca: '#cbbd9f', chapeu: 'palha', barba: true, esc: 1.45 }), (g, t) => { g.position.set(-1.5, 0, .3); g.rotation.y = 1.3 + Math.sin(t * .4) * .3; }); for (const [x, z] of [[-2.3, -.5], [-2.4, 1.2]] as const) k.pessoa([x, 0, z], { cor: '#5b4a34', chapeu: 'palha', mao: 'fuzil', rot: 1.4, esc: 1.15 });
        for (let i = 0; i < 9; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: ['#a98a5a', '#7a6a4a', '#8a5a3c'][i % 3], calca: '#5b4a34', chapeu: 'palha', descalco: true, rot: -Math.PI / 2 }), (g, t) => { const u = ((t * .035 + i / 9) % 1); g.position.set(5.6 - u * 4.4, Math.abs(Math.sin(t * 4 + i)) * .02, 1.3 + Math.sin(u * 5) * .3); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); });
        k.cavalo('#4a3325'); k.em([-4.6, 0, 1.6], () => k.cavalo('#7a5a3e')); k.cerca([-6, -4], [6, -4.6], false, .6); k.rebanho(6, [5, -2.4], 1.1, 'boi'); k.lavoura('algodao', [-4, 4], 8, 3, .36); k.poco([4.4, 0, 3.4], .9); for (const [x, z] of [[-6, -1], [6, 0]] as const) k.cacto([x, 0, z], 1.5); k.haste([1.9, 0, -.5], BANDEIRA, 2, .7);
      },
    },
    {
      trilho: 'O preço do café', quando: '1906', onde: 'Convênio de Taubaté', titulo: ['Comprar para', 'não vender'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['trem', 'maquinas', 'passaros'],
      texto: 'O país exporta café para pagar o que importa e manter as contas do governo. Mas a colheita é grande demais e o preço cai. Em 1906, em Taubaté, São Paulo, Minas Gerais e Rio de Janeiro propõem comprar e estocar o excedente. O café guardado segura o preço. O ganho fica com os produtores, e o custo pode cair sobre outros setores.',
      gancho: 'Quem decide essa política?', camera: { ang: -22, alt: 22, dist: 16.5, alvo: [0, .7, .2] },
      rotulos: [{ t: 'O cafezal', em: [-3.4, 1.2, 2.6], nota: 'Principal produto de exportação do país. Quando o preço oscila lá fora, a economia inteira sente.' }, { t: 'O estoque', em: [3.4, 2.2, -1.2], nota: 'Tirar sacas do mercado reduz a oferta e segura o preço. É a chamada valorização do café.' }, { t: 'A ferrovia', em: [.4, 1.3, .6], nota: 'Leva o café da fazenda ao porto. A receita da exportação paga manufaturados trazidos de fora.' }],
      cena: k => {
        k.lavoura('cafe', [-3, 3.2], 17, 6, .42); for (let i = 0; i < 7; i++) k.pessoa([-5.6 + i * .9, 0, 2.2 + (i % 3) * .85], { cor: ['#a98a5a', '#4b6a7a', '#8c4a3f'][i % 3], saia: i % 2 ? '#6b5a48' : undefined, chapeu: i % 2 ? 'lenco' : 'palha', braco: 'alto', rot: i });
        k.trilhos([-7, .4], [7, .4]); k.percurso(() => k.trem(4, 1.05, '#2f3338', '#c9b38a'), [[-7.5, .02, .4], [-.4, .02, .4], [7.5, .02, .4]], { laco: 22 });
        k.em([3.4, 0, -2], () => { for (const [i, j] of [[-1.8, -1], [1.8, -1], [-1.8, 1.1], [1.8, 1.1], [0, 1.1]] as const) k.cilindro(TINTA.madeira, [i, 0, j], .06, 1.7); k.telhado(TINTA.telha, [0, 1.7, 0], 4.2, .8, 2.8); for (let l = 0; l < 4; l++) k.surgir(() => { for (let i = 0; i < 9 - l; i++) k.sacos(3, [-1.4 + i * .34 + l * .15, -.3], .26, i % 2 ? '#cdb78e' : '#bfa67a'); }, l * .15, l * .15 + .2); }); k.caixas(5, [1, -1], .5); for (let i = 0; i < 4; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: '#7a6a4a', chapeu: 'boina', mao: 'saco', rot: Math.PI / 2 }), (g, t) => { const u = (t * .08 + i / 4) % 1; g.position.set(-1 + u * 3, 0, -.6); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 10) + .001); });
        k.em([-3.4, 0, -2.6], () => { k.palacio([0, 0, 0], { w: 3, cor: '#f2ead8', teto: TINTA.telha }); for (const x of [-.5, .5]) k.pessoa([x, 0, 1.5], { ...RETRATO, cor: '#efe8d6', chapeu: 'palha', barba: true, esc: 1.2 }); }); k.bosque(6, [0, -5], 1.6); k.palmeira([-5.8, 0, -1.6], 2);
      },
    },
    {
      trilho: 'Café com leite', quando: 'Até 1930', onde: 'São Paulo e Minas', titulo: ['Dois estados,', 'um arranjo'], luz: 'tarde', chao: 'mapa',
      texto: 'São Paulo tem o maior café do país. Minas tem peso político, muita gente e uma economia mais variada. Juntas, suas oligarquias influenciam fortemente a escolha dos presidentes. Mas não é revezamento de calendário: a alternância é informal e nunca foi automática. O sistema fecha: coronel, governador, Congresso, presidente, café.',
      gancho: '', camera: { ang: 8, alt: 46, dist: 14, alvo: [.4, .2, 0] },
      rotulos: [{ t: 'São Paulo', em: [.4, 1.7, 2.6], nota: 'Maior produtor e exportador de café. É a base econômica mais importante da exportação nacional.' }, { t: 'Minas Gerais', em: [2.4, 1.7, .4], nota: 'Peso político e população numerosa, com base econômica mais diversificada que a paulista.' }, { t: 'Capital federal', em: [4.4, 1.3, 1.9], nota: 'No Rio, o presidente depende dos estados, e os estados dependem dele. Um segura o outro.' }],
      cena: k => {
        k.mapa({ oeste: -58, leste: -34, sul: -29, norte: -10, largura: 11, terra: '#c9b788', destaque: [{ paises: ['Brazil'], cor: '#8fa863', alto: .2 }] });
        const sp = k.geo(-49, -22.2), mg = k.geo(-44.6, -18.6), rj = k.geo(-43.2, -22.5);
        k.em([sp[0], .2, sp[2]], () => { k.sacos(12, [-.5, -.1], .55, '#a9794a'); k.pessoa([.35, 0, .2], { ...RETRATO, cor: '#4b3a2c', chapeu: 'palha', barba: true, esc: 1.4 }); k.lavoura('cafe', [-.4, .7], 5, 2, .3); });
        k.em([mg[0], .2, mg[2]], () => { k.em([-.6, 0, 0], () => k.boi(), .4); k.em([-.2, 0, -.6], () => k.boi('#8a5a3c'), -.5); k.jarro([.1, 0, .35], .9, '#d8d4c8'); k.pessoa([.5, 0, .1], { ...RETRATO, cor: '#3c4650', chapeu: 'cartola', barba: true, esc: 1.4 }); });
        k.em([rj[0], .2, rj[2]], () => { k.palacio([.2, 0, 0], { w: 1.8, esc: .6, cor: '#efe2c2', cupula: true }); }); k.rota('#7a3a24', [sp[0], .4, sp[2]], [rj[0], .5, rj[2]], { alto: 1, de: .1, ate: .45 }); k.rota('#e8dcc4', [mg[0], .4, mg[2]], [rj[0], .5, rj[2]], { alto: 1, de: .35, ate: .7 }); k.rota('#a8332c', [sp[0], .4, sp[2]], [mg[0], .4, mg[2]], { alto: .8, de: .6, ate: .95 });
        const v = k.geo(-37, -25); k.vivo(() => k.vapor(.5), (g, t) => { g.position.set(v[0] + Math.sin(t * .2) * .6, .06 + Math.sin(t) * .02, v[2]); g.rotation.y = .5; });
      },
    },
  ],
};

export const declinioOligarquico: Narrativa = {
  id: 'summary-historia-a-primeira-republica-o-declinio-oligarquico-1889-1930', materia: 'historia', nome: 'A República que racha',
  fecho: 'Operários, artistas e tenentes contestaram a ordem por caminhos diferentes. Quem a derrubou foi a soma da queda do café com o racha entre as próprias elites, aproveitada pela oposição de 1930.',
  atos: [
    {
      trilho: 'Greve geral', quando: '1917', onde: 'São Paulo', titulo: ['A cidade', 'para as máquinas'], luz: 'tarde', chao: 'cidade', fundo: 'fabricas', som: ['multidao', 'tambor', 'sino'],
      texto: 'A indústria ainda é pequena, mas cresce, e com ela cresce o operariado. Em 1917, uma greve geral toma São Paulo. Pede salário melhor, jornada menor e condições dignas. Muitas lideranças são imigrantes europeus, com forte influência anarquista e, em menor medida, socialista. A República dos fazendeiros ganha um problema urbano.',
      gancho: 'A arte também quer romper', camera: { ang: 18, alt: 20, dist: 15.5, alvo: [0, .9, .3] },
      rotulos: [{ t: 'Operários', em: [0, 1.6, 1.4], nota: 'Homens e mulheres das fábricas pedem salário, menos horas e condições dignas de trabalho.' }, { t: 'O orador', em: [-2.6, 2.1, .4], nota: 'As ideias anarquistas chegam com imigrantes europeus e circulam nos sindicatos.' }, { t: 'Fábricas paradas', em: [3, 2.8, -3], nota: 'A industrialização ainda é incipiente, mas já basta para reunir milhares de trabalhadores.' }],
      cena: k => {
        k.fabrica([-3, 0, -4], { chamines: 2, esc: 1.25, fumaca: false }); k.fabrica([2.8, 0, -4.2], { chamines: 3, esc: 1.3, cor: '#9d5f48', fumaca: false }); k.bloco('#4a4540', [0, 0, -2.4], [2, 1.5, .1]); k.multidao(38, [.6, 1.6], [6.4, 3], { cores: ['#5b4a3c', '#6a6258', '#42505c', '#7a5a3a'], chapeu: 'boina', braco: 'alto', olhar: [-2.6, .2] });
        for (let i = 0; i < 6; i++) k.pessoa([-1 + i * .8, 0, .2 + (i % 2) * .3], { cor: '#8c6a5a', saia: '#4a4540', chapeu: i % 2 ? 'lenco' : undefined, braco: 'alto', rot: -1.4 }); k.caixas(4, [-2.6, .3], .45); k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#3f3a36', barba: true, braco: 'alto', esc: 1.25 }), (g, t) => { g.position.set(-2.6, .48, .3); g.rotation.y = .9 + Math.sin(t * .9) * .35; });
        k.placa('8 HORAS', [.2, 1.55, 1], { w: 1.5, h: .5, pes: true, fundo: '#efe4cb', tinta: '#8c2f3b' }); k.placa('GREVE', [2.8, 1.6, 1.6], { w: 1.4, h: .5, pes: true, fundo: '#8c2f3b', tinta: '#fff3df' }); for (const x of [-4.4, 4.6]) k.haste([x, 0, .8], ['#1f1d1d', '#a8332c'], 2.2, .8); k.marcha(8, [6, 0, -1], [3.8, 0, -1], { ...SOLDADO, colunas: 2, de: .4, ate: .9 });
        for (const x of [-5, 0, 5]) k.poste([x, 0, -2], 2.4); k.fios([-5, 2.3, -2], [5, 2.3, -2], 2); k.lampiao([-4, 0, 3], 1.7);
      },
    },
    {
      trilho: 'Semana de 22', quando: 'Fevereiro de 1922', onde: 'São Paulo', titulo: ['Nem cópia,', 'nem academia'], luz: 'noite', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'A Semana de Arte Moderna reúne em São Paulo artistas cansados do academicismo. Eles querem uma cultura brasileira original, menos presa ao padrão europeu. O palco não derruba governo nenhum. Mas a inquietação é parente da que corre nos quartéis e nas fábricas: em cada campo, alguém está dizendo que o velho modelo não serve mais.',
      gancho: 'Nos quartéis, a crítica vira tiro', camera: { ang: 10, alt: 21, dist: 14.5, alvo: [0, 1, -.4] },
      rotulos: [{ t: 'O palco', em: [0, 2, -1.4], nota: 'A Semana virou o marco simbólico do modernismo, que buscava identidade cultural própria.' }, { t: 'Telas novas', em: [-3.6, 2.2, -1], nota: 'Forma e cor quebram a regra acadêmica. O alvo é o padrão artístico tradicional que dominava.' }, { t: 'A plateia', em: [1.4, 1.3, 2.4], nota: 'Quem assiste é gente da cidade que cresce. A renovação artística acompanha tensões sociais e políticas.' }],
      cena: k => {
        k.bloco('#6b4630', [0, 0, -1.8], [6.4, .5, 2.2]); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.com('pano', () => k.cilindro('#7a2330', [s * (3 + i * .2), .4, -1.3 - i * .2], .13, 3, .16)); k.com('pano', () => k.bloco('#7a2330', [0, 3.1, -1.4], [6.8, .5, .2]));
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#26282b', mao: 'livro', braco: 'alto', esc: 1.3 }), (g, t) => { g.position.set(.2, .5, -1.4); g.rotation.y = Math.sin(t * .6) * .4; }); k.em([-1.6, .5, -1.9], () => { k.com('madeira', () => { k.bloco('#1d1a19', [0, .35, 0], [1.2, .3, .8]); k.bloco('#efe8d6', [0, .4, .46], [1, .06, .16]); for (const x of [-.5, .5]) k.bloco('#1d1a19', [x, 0, 0], [.07, .36, .07]); k.chapa('#1d1a19', [[-.6, 0], [.6, 0], [.4, .7], [-.6, .5]], [0, .66, -.35], 0, .04); }); k.pessoa([0, 0, .85], { cor: '#26282b', rot: Math.PI, esc: 1.05 }); });
        const quadro = (x: number, z: number, c: readonly string[]) => { k.em([x, 0, z], () => { for (const s of [-.4, .4]) k.viga(TINTA.madeira, [s, 0, .1], [s * .3, 1.9, -.1], .03); k.bloco('#efe4cb', [0, .7, .02], [1.3, 1, .05]); k.esfera(c[0], [-.2, 1.25, .06], .26, [1, 1, .12], 2); k.bloco(c[1], [.25, .85, .05], [.4, .5, .03], [0, 0, .5]); k.cone(c[2], [-.3, .75, .06], .2, .5, 3); k.bloco(c[3], [.1, 1.4, .05], [.7, .1, .03], [0, 0, -.3]); }, x < 0 ? .5 : -.5); };
        quadro(-3.9, -.4, ['#d9772e', '#3f6c94', '#4f7f58', '#8c2f3b']); quadro(4, -.4, ['#4f7f58', '#d9a441', '#8c2f3b', '#3f6c94']); quadro(-4.8, 1.4, ['#8c2f3b', '#d9a441', '#3f6c94', '#4f7f58']);
        k.bancos(4, [0, 2.4], 5, .75, { cor: '#3f3a36' }); k.passantes(4, [0, .3], [7, .3], { cores: ['#7a5a3a', '#c98a9a', '#4b6a7a'] });
      },
    },
    {
      trilho: 'Os tenentes', quando: 'Julho de 1922', onde: 'Forte de Copacabana', titulo: ['Oficiais', 'contra a fraude'], luz: 'guerra', chao: 'areia', fundo: 'costa', som: ['mar', 'artilharia', 'tambor'],
      texto: 'O tenentismo junta jovens oficiais de baixa e média patente. Eles criticam a corrupção eleitoral, o mando das oligarquias e um Exército a serviço da elite cafeeira. Em 1922, levantam-se no Forte de Copacabana. A revolta é derrotada, mas mostra que o regime perdeu parte dos que deviam defendê-lo.',
      gancho: 'E se o protesto andar pelo país?', camera: { ang: -24, alt: 18, dist: 15.5, alvo: [0, .8, .2] },
      rotulos: [{ t: 'O forte', em: [-3.2, 2.2, -1.4], nota: 'Primeiro levante armado do tenentismo, em 1922. Militarmente, durou pouco.' }, { t: 'Jovens oficiais', em: [-.6, 1.5, 1], nota: 'Baixa e média patente, sem poder no topo. Criticam fraude, corrupção e concentração oligárquica.' }, { t: 'Tropas do governo', em: [3.8, 1.5, 1], nota: 'O governo federal reage com força maior. A derrota não encerra o movimento.' }],
      cena: k => {
        k.agua([0, .03, 5.4], 15, 3.4); k.forte([-3.6, 0, -1.6], 1.5); k.haste([-3.6, 1.2, -1.6], BANDEIRA, 1.7, .8); for (const z of [-.6, .3]) k.canhao([-2, 0, z], 1.5, 1.3);
        k.marcha(9, [-2.4, 0, 1.8], [.4, 0, 1.4], { cor: '#8a7f5c', calca: '#8a7f5c', chapeu: 'quepe', mao: 'fuzil', colunas: 3, passo: .55, ate: .6 }); for (const z of [-.6, .2, 1, 1.8, 2.6]) k.pessoa([3.6 + Math.abs(z - 1) * .2, 0, z], { cor: '#5c6472', calca: '#5c6472', chapeu: 'quepe', mao: 'fuzil', rot: -Math.PI / 2 }); k.multidao(12, [5, 1], [1.4, 3.4], { cor: '#5c6472', chapeu: 'quepe', mao: 'fuzil', olhar: [-6, 0] }); k.barricada([3.1, 0, 1], 3.4, Math.PI / 2);
        k.explosao([1.8, .1, .2], .6, .1); k.explosao([1.4, .1, 2.8], .5, .5); k.explosao([-2.2, .8, -1.6], .6, .75); k.fumaca([-3.4, 1.3, -1.8], '#7a7168', 1.5, 6); k.rua(6, -4.6, { x: 2 }); for (const x of [.6, 2.4, 4.2]) k.palmeira([x, 0, -2.8], 1.9); k.serra([-7, 0, -10], 3, 4.4, null, '#5b6850'); k.vivo(() => k.encouracado(1), (g, t) => { g.position.set(3 + Math.sin(t * .1) * .4, Math.sin(t) * .04, 6.2); g.rotation.y = .1; });
      },
    },
    {
      trilho: 'Coluna Prestes', quando: '1925–1927', onde: 'Interior do Brasil', titulo: ['Milhares de', 'quilômetros a pé'], luz: 'tarde', chao: 'areia', fundo: 'sertao', som: ['vento', 'tambor'],
      texto: 'Uma coluna de rebeldes atravessa o interior por milhares de quilômetros, tentando levantar a população contra o governo. Não vence pelas armas e não consegue a adesão que esperava. O efeito é outro: a marcha expõe a fragilidade da Primeira República para uma parcela crescente da opinião pública.',
      gancho: 'O golpe seguinte vem de Nova York', camera: { ang: 24, alt: 17, dist: 15, alvo: [0, .8, .2] },
      rotulos: [{ t: 'A coluna', em: [-1, 1.7, 1], nota: 'Marcha longa pelo interior do país, entre 1925 e 1927. Buscava apoio popular contra as oligarquias.' }, { t: 'O povoado', em: [3.8, 1.8, -2], nota: 'A mobilização esperada não veio com força. O impacto foi mais simbólico e político do que militar.' }, { t: 'O caminho', em: [-4.6, .9, 2.8], nota: 'São milhares de quilômetros sem sucesso militar direto, mas com grande repercussão nacional.' }],
      cena: k => {
        k.bloco('#b08e5e', [0, .004, 1.3], [16, .012, 1.8]); k.vivo(() => { for (let i = 0; i < 6; i++) k.em([-i * 1.15, 0, (i % 2) * .6 - .3], () => k.cavalo(['#5b3d2a', '#8a6a4a', '#33261f'][i % 3], { cor: '#8a7f5c', calca: '#6b6248', chapeu: i ? 'palha' : 'quepe', barba: true, mao: i % 2 ? 'fuzil' : undefined })); }, (g, t, p) => g.position.set(-1 + p * 3.8, Math.abs(Math.sin(t * 3.4)) * .03, 1.1));
        k.marcha(18, [-6.4, 0, 1.5], [-2.8, 0, 1.4], { cor: '#8a7f5c', calca: '#6b6248', chapeu: 'palha', mao: 'fuzil', barba: true, colunas: 3, passo: .55, ate: 1 }); k.percurso(() => k.carroca('#a98a5a'), [[-7.5, 0, 2.6], [-1.6, 0, 2.6]], { ate: 1 }); k.haste([-.4, 0, .1], BANDEIRA, 2, .7);
        for (const [x, z, r] of [[3, -2.4, .2], [4.6, -1.6, -.4], [5.4, -3, .1]] as const) k.casa([x, 0, z], { esc: 1.25, rot: r, parede: '#d9c3a0' }); k.multidao(8, [3.8, -.5], [2.4, .7], { cores: ['#a98a5a', '#8c4a3f', '#7a6a4a'], chapeu: 'palha', olhar: [-3, 2] }); k.pessoa([2.3, 0, -.6], { cor: '#c98a9a', saia: '#7a5a3a', chapeu: 'lenco', rot: -.6 });
        for (const [x, z, h] of [[-5.4, -1.6, 1.8], [-3, -2.6, 1.4], [.4, -3, 1.7], [5.8, 3.6, 1.5], [-2.6, 4, 1.2]] as const) k.cacto([x, 0, z], h); k.pedras(12, [-1, -2.4], 3.4, '#a58c68'); k.pedras(8, [2, 4], 2.6, '#a58c68'); k.rebanho(4, [-4.6, -3.6], .9, 'boi');
      },
    },
    {
      trilho: 'O café despenca', quando: '1929', onde: 'Porto do café', titulo: ['A bolsa cai,', 'o café afunda'], luz: 'inverno', chao: 'mar', fundo: 'costa', som: ['mar', 'sino', 'vento'],
      texto: 'Em 1929, a bolsa de Nova York quebra e o preço internacional do café desaba. É o principal produto de exportação do Brasil e a base econômica de quem comanda o sistema. Ao mesmo tempo, racha a política: Washington Luís, paulista, apoia outro paulista, Júlio Prestes, e contraria os aliados de Minas Gerais.',
      gancho: 'Quem une os descontentes?', camera: { ang: -16, alt: 23, dist: 16, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Sacas encalhadas', em: [-1.6, 1.7, -.4], nota: 'Sem preço, o café fica no porto. A elite cafeeira perde a renda que sustentava seu poder.' }, { t: 'O preço', em: [3.4, 2.6, -1], nota: 'A crise vem de fora, mas acerta em cheio um país dependente de um só produto.' }, { t: 'Aliança rompida', em: [.8, 1.5, 1.2], nota: 'São Paulo insiste em sucessor paulista. Parte dos dirigentes mineiros passa à oposição.' }],
      cena: k => {
        k.porto([0, -.6], 10, { fundo: 3.6 }); for (let l = 0; l < 4; l++) for (let i = 0; i < 9 - l * 2; i++) k.em([-3.6 + i * .5 + l * .5, .1 + l * .24, -.9], () => k.sacos(4, [0, 0], .3, i % 2 ? '#cdb78e' : '#b99c6c'));
        [2.5, 2.1, 1.5, .9, .4].forEach((h, i) => k.em([1.9 + i * .62, .1, -1.2], () => k.afundar(() => k.bloco(['#7a4a2c', '#8a5634', '#9a623c', '#a8332c', '#a8332c'][i], [0, 0, 0], [.42, h, .42]), .1 + i * .08, .5 + i * .08, i < 2 ? .8 : .55)));
        k.em([.6, .1, .5], () => { for (const s of [-1, 1]) k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: s < 0 ? '#4b3a2c' : '#3c4650', chapeu: s < 0 ? 'palha' : 'cartola', barba: true, esc: 1.3, rot: s * Math.PI / 2 }), (g, _t, p) => g.position.set(s * (.4 + trecho(p, .4, .9) * 1.1), 0, 0)); });
        for (let i = 0; i < 6; i++) k.pessoa([-4 + i * .55, .1, .6 + (i % 2) * .3], { cor: ['#7a6a4a', '#5b4a3c'][i % 2], chapeu: 'boina', sentada: i % 3 === 0, rot: i }); k.vivo(() => k.vapor(1.4), (g, t) => { g.position.set(1.4, Math.sin(t * .9) * .05, 3); g.rotation.z = Math.sin(t * .7) * .015; }); k.vivo(() => k.vapor(1), (g, t) => { g.position.set(-5, Math.sin(t) * .05, 4.6); g.rotation.y = .3; });
        k.guindaste([4.4, .1, .4], 1.1); k.rua(7, -3.6, { x: 0 }); k.cair('papel', 40, 6);
      },
    },
    {
      trilho: 'Outubro de 1930', quando: '1930', onde: 'Do Sul ao Rio', titulo: ['A eleição', 'não encerra nada'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['trem', 'multidao', 'tambor'],
      texto: 'A Aliança Liberal lança Getúlio Vargas, do Rio Grande do Sul. Ele perde numa eleição tida como fraudada. Depois, seu vice, João Pessoa, é morto por João Dantas, em meio a conflitos pessoais e disputas da Paraíba, e a oposição usa o crime contra o governo. Civis e militares se armam, depõem Washington Luís e impedem a posse de Júlio Prestes.',
      gancho: '', camera: { ang: 20, alt: 20, dist: 16, alvo: [0, .9, .2] },
      rotulos: [{ t: 'Getúlio Vargas', em: [-.4, 2.1, 1.2], nota: 'Candidato derrotado da Aliança Liberal. Chega ao poder pela revolta, não pela urna.' }, { t: 'Civis e militares', em: [3.4, 1.6, 1.8], nota: 'A frente é ampla: oligarquias dissidentes, tenentes e civis. O que os une é o governo a derrubar.' }, { t: 'O palácio', em: [-1, 3, -3], nota: 'Washington Luís é deposto e Júlio Prestes não toma posse. Acaba a Primeira República.' }],
      cena: k => {
        k.palacio([-.6, 0, -4], { w: 5, cor: '#e7d6b4', luz: true }); k.trilhos([-7, .2], [7, .2]); k.percurso(() => k.trem(3, 1.2, '#2f3338'), [[-8, .02, .2], [2.4, .02, .2]], { ate: .5 }); k.bloco('#a99a80', [0, 0, 1.15], [9, .2, .9]);
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#7c7350', calca: '#7c7350', chapeu: 'palha', braco: 'alto', esc: 1.35 }), (g, t) => { g.position.set(-.4, .2, 1.1); g.rotation.y = Math.sin(t * .7) * .35; }); for (const [x, c] of [[-1.4, '#7c7350'], [.5, '#26282b'], [1.3, '#7c7350']] as const) k.pessoa([x, .2, 1.1], { ...RETRATO, cor: c, chapeu: c === '#26282b' ? 'cartola' : 'quepe', esc: 1.15 });
        k.multidao(32, [0, 3.3], [8, 2.2], { cores: ['#5b4a3c', '#6a6258', '#42505c', '#c98a9a', '#7a5a3a'], chapeu: 'palha', braco: 'alto', olhar: [-.4, 1] }); k.marcha(12, [6.4, 0, -1.4], [1.6, 0, -1.6], { cor: '#7c7350', calca: '#7c7350', chapeu: 'palha', mao: 'fuzil', colunas: 3, de: .3, ate: .95 }); for (let i = 0; i < 4; i++) k.em([4.4 + (i % 2) * .9, 0, 1.9 + Math.floor(i / 2) * .9], () => k.cavalo(['#5b3d2a', '#8a6a4a'][i % 2], { cor: '#7c7350', chapeu: 'palha', mao: 'lanca' }), 2.4);
        for (const x of [-3, 3]) k.haste([x, 0, 1.8], ['#a8332c', '#a8332c'], 2.4, .8); k.haste([-.6, 2.6, -4], BANDEIRA, 1.4, .8); for (const x of [-4.6, 4.6]) k.lampiao([x, 0, -1.2], 1.8); k.cair('papel', 40, 5);
      },
    },
  ],
};
