import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const VARGAS = { pele: '#e0b08a', cor: '#2b2d31', esc: 1.4 } as const;
const SOLDADO = { cor: '#7c7350', calca: '#7c7350', chapeu: 'quepe', mao: 'fuzil' } as const;
const BANDEIRA = ['#2f7a4a', '#e3b83a', '#2f7a4a'];
const RUA = ['#5b4a3c', '#6a6258', '#42505c', '#c98a9a', '#7a5a3a'];

export const governoProvisorio: Narrativa = {
  id: 'summary-historia-a-era-vargas', materia: 'historia', nome: 'Provisório por quatro anos',
  fecho: 'Vargas chegou por um movimento armado, governou por decreto e só saiu do provisório com a Constituição de 1934. Os direitos do trabalho foram conquista real e também instrumento: o Estado reconhecia o trabalhador e controlava o sindicato.',
  atos: [
    {
      trilho: 'Revolução de 1930', quando: '1930', onde: 'Rio de Janeiro', titulo: ['O poder', 'troca de mãos'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'tambor', 'sino'],
      texto: 'Júlio Prestes venceu a eleição, contestada por fraude, mas não vai tomar posse. Um movimento armado depõe o presidente Washington Luís e põe Getúlio Vargas no comando. Termina ali a chamada política do café com leite, o predomínio das elites de São Paulo e Minas, que nunca teve alternância automática.',
      gancho: 'Quem governa sem ter sido eleito?', camera: { ang: 20, alt: 19, dist: 15.5, alvo: [0, .9, .2] },
      rotulos: [{ t: 'Getúlio Vargas', em: [0, 2.3, -.8], nota: 'Assume de forma provisória, sem mandato direto das urnas. A posse vem da força do movimento.' }, { t: 'Tenentes', em: [-3.2, 1.6, 1.4], nota: 'Oficiais reformistas que apoiaram a revolta. Querem mais intervenção do Estado na economia e na sociedade.' }, { t: 'Governo deposto', em: [4.4, 1.6, .8], nota: 'Washington Luís sai antes do fim do mandato, e Júlio Prestes, o eleito, não assume.' }],
      cena: k => {
        k.palacio([0, 0, -3.6], { w: 5.2, cor: '#e7d6b4', cupula: true, luz: true }); k.bloco('#c9b78f', [0, 0, -1.1], [3, .36, 1.3]);
        k.vivo(() => k.pessoa([0, 0, 0], { ...VARGAS, cor: '#7c7350', calca: '#7c7350', braco: 'alto' }), (g, t) => { g.position.set(0, .36, -1); g.rotation.y = Math.sin(t * .6) * .3; }); for (const x of [-1, 1]) k.pessoa([x, .36, -1.2], { ...RETRATO, ...SOLDADO, mao: undefined, esc: 1.2 });
        k.marcha(12, [-6.4, 0, 2.2], [-2.2, 0, .8], { ...SOLDADO, colunas: 3, ate: .7 }); k.percurso(() => { k.caminhao('#66704f'); for (let i = 0; i < 4; i++) k.pessoa([-.9 + i * .32, .62, 0], { ...SOLDADO, esc: .9 }); }, [[-7, 0, 4], [-.6, 0, 3.8]], { ate: .8 });
        k.multidao(28, [1.8, 2.2], [5.6, 2.2], { cores: RUA, chapeu: 'palha', braco: 'alto', olhar: [0, -2] }); k.percurso(() => { k.carroAberto('#26282b'); k.pessoa([-.5, .4, 0], { ...RETRATO, cor: '#26282b', chapeu: 'cartola', sentada: true, rot: Math.PI / 2 }); }, [[2.6, .02, .2], [4.6, .02, .4], [7.6, .02, 1.6]], { de: .1, ate: 1 });
        for (const x of [-1.8, 1.8]) k.haste([x, 0, -1.2], BANDEIRA, 2.7, .9); for (const x of [-3.4, 3.4]) k.lampiao([x, 0, -1], 1.8); k.palmeira([-5.6, 0, -1.6], 2); k.palmeira([5.8, 0, -1.8], 2); k.cair('papel', 40, 5);
      },
    },
    {
      trilho: 'Decretos', quando: '1930–1932', onde: 'Gabinete presidencial', titulo: ['Uma caneta', 'no lugar da lei'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['chuva'],
      texto: 'No Governo Provisório, Vargas concentra o poder Executivo e governa por decretos. Enquanto assina, negocia com as forças regionais que o levaram até ali. Os tenentes puxam por reforma e Estado forte. Do outro lado, cresce a cobrança: se o governo é provisório, onde está a Constituição?',
      gancho: 'São Paulo decide cobrar com armas', camera: { ang: 14, alt: 23, dist: 13.5, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Decretos', em: [0, 1.4, .1], nota: 'Sem Congresso e sem Constituição nova, a decisão do governo vira norma direto da mesa.' }, { t: 'Tenentes', em: [-2.4, 1.7, .6], nota: 'Pedem intervenção estatal e criticam a volta rápida das antigas oligarquias.' }, { t: 'Forças regionais', em: [2.5, 1.7, .6], nota: 'Apoiaram a revolução e agora disputam espaço. Vargas governa equilibrando esses grupos.' }],
      cena: k => {
        k.bloco('#5c2e30', [0, .005, 0], [7, .02, 4.6]); k.mesa([0, 0, 0], 2.8, 1.1, { papeis: 8, h: .52 }); k.pessoa([0, 0, -.85], { ...VARGAS }); k.em([-1, .52, .1], () => k.livro([0, 0, 0], .2)); k.velas(1, [1.1, .52, -.2], .1);
        for (let i = 0; i < 7; i++) k.vivo(() => k.bloco(TINTA.papel, [0, 0, 0], [.32, .012, .24]), (g, t) => { const u = (t * .1 + i / 7) % 1; g.position.set(.2 + u * 1.6, .54 + Math.sin(u * 3.14) * .9, .1 + u * 1.9); g.rotation.set(u * 4, u * 2, 0); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 10) + .001); });
        for (const [x, z, r] of [[-2.2, .1, 1.5], [-2.5, 1, 2], [-1.6, 1.6, 2.6]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: '#7c7350', calca: '#7c7350', chapeu: 'quepe', rot: r, esc: 1.25 }); for (const [x, z, r] of [[2.2, .1, -1.5], [2.5, 1, -2], [1.6, 1.6, -2.6]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: x > 2.3 ? '#4b3a2c' : '#3c4650', rot: r, barba: true, esc: 1.25 });
        k.estante([-3.6, 0, -2.4], 2, 2.6); k.estante([3.6, 0, -2.4], 2, 2.6); k.haste([-1.7, 0, -2.2], BANDEIRA, 2.3, .7); k.globo([4.2, .7, 0], .5, .15); k.foco = { em: [.6, 1.6, .2], forca: 7, cor: '#ffd9a0' };
      },
    },
    {
      trilho: 'São Paulo, 1932', quando: 'Julho de 1932', onde: 'Frente paulista', titulo: ['Armas por', 'uma Constituição'], luz: 'guerra', chao: 'lama', fundo: 'colinas', som: ['artilharia', 'tambor', 'vento'],
      texto: 'Em julho de 1932, a oposição paulista vai à revolta armada. Exige o fim do Governo Provisório e a volta da ordem constitucional. Um detalhe que cai em prova: a eleição da Constituinte já estava marcada desde maio, antes do levante. A pressão paulista pesou, mas a Constituinte não nasceu só dela.',
      gancho: 'E a Constituição, enfim, vem', camera: { ang: -20, alt: 18, dist: 15.5, alvo: [0, .7, .2] },
      rotulos: [{ t: 'Constitucionalistas', em: [-2.4, 1.5, 1.6], nota: 'Movimento paulista contra o governo provisório. Pede reconstitucionalização do país.' }, { t: 'Tropas federais', em: [3.4, 1.5, -1.4], nota: 'Leais a Vargas, enfrentam o levante. No campo militar, o governo prevalece.' }, { t: 'Maio veio antes', em: [-4.2, 1.9, -1.4], nota: 'A data da eleição constituinte foi fixada em maio de 1932, dois meses antes da revolta.' }],
      cena: k => {
        k.trincheira(1.6, 8); for (let i = 0; i < 8; i++) k.pessoa([-3.4 + i * .95, 0, 1.6], { cor: '#8a7f5c', calca: '#8a7f5c', chapeu: 'capacete', mao: 'fuzil', rot: Math.PI }); k.haste([-3.8, 0, 2.6], ['#1f1d1d', '#efe8d6', '#1f1d1d', '#efe8d6'], 2.3, .9);
        k.barricada([2.4, 0, -1.8], 4, .1); for (let i = 0; i < 7; i++) k.pessoa([.8 + i * .7, 0, -2.4], { ...SOLDADO, chapeu: 'capacete' }); k.haste([4.8, 0, -2.6], BANDEIRA, 2.2, .8); k.canhao([5, 0, -1.4], -2.4, 1.3); k.cerca([-3, .2], [4, -.3], true, .5);
        k.explosao([.4, .1, .2], .7, .1); k.explosao([-2.2, .1, -.6], .6, .5); k.explosao([3, .1, .6], .6, .78); k.fumaca([-1, .1, -1], '#8a8176', 1.5, 6); k.vivo(() => k.aviao(.8, '#6d7560', true), (g, t) => { const a = t * .28; g.position.set(Math.sin(a) * 5, 3.7 + Math.sin(t) * .15, -2 + Math.cos(a) * 2.6); g.rotation.y = a; });
        k.em([-4.4, 0, -1.8], () => k.placa('MAIO', [0, 1.1, 0], { w: 1.2, h: .5, pes: true, fundo: '#efe4cb', tinta: '#8c2f3b' })); k.casa([-1.6, 0, -4], { esc: 1.4, parede: '#d9c3a0' }); k.barracaDeCampanha([-5.2, 0, 3], 1); k.caixas(6, [-4.4, 3.4], .6); k.bosque(5, [2, -5], 1.6);
      },
    },
    {
      trilho: 'A Carta de 1934', quando: '1934', onde: 'Assembleia Constituinte', titulo: ['Direitos', 'com data marcada'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao', 'sino'],
      texto: 'A nova Constituição prevê jornada de oito horas, salário mínimo e férias remuneradas. Confirma o voto secreto e o voto feminino, já instituídos pelo Código Eleitoral de 1932 depois de décadas de luta das mulheres. A própria Constituinte elege Vargas, de forma indireta, com mandato até 1938. Um prazo que ele não vai cumprir.',
      gancho: 'E o trabalhador, entra como?', camera: { ang: 12, alt: 25, dist: 15, alvo: [0, .8, .1] },
      rotulos: [{ t: 'A Constituição', em: [0, 1.5, 1.2], nota: 'Junta liberalismo e proteção social, num mundo abalado pela crise de 1929.' }, { t: 'Voto feminino', em: [3.4, 1.7, 2], nota: 'Conquista de movimentos brasileiros organizados havia décadas. O Código Eleitoral de 1932 já o previa.' }, { t: 'Eleição indireta', em: [-2.6, 1.8, -1.2], nota: 'Quem escolhe o presidente é a Assembleia. A eleição direta fica prometida para 1938.' }],
      cena: k => {
        k.bloco('#7a3a34', [0, .005, .4], [8.4, .02, 5.4]); k.plenario([0, 0, .4], { filas: 4, r: 2.4, pessoa: { ...RETRATO }, cores: ['#2f3338', '#4b3a2c', '#3c4650'], cor: '#6b4630' }); k.mesa([0, 0, 1.4], 2.2, .9, { pano: '#40594b', papeis: 0, h: .5 }); k.livro([0, .5, 1.4], .42, '#2f7a4a'); k.pessoa([0, 0, .5], { ...VARGAS });
        k.em([3.6, 0, 2.2], () => { k.urna([0, 0, 0], .9); for (let i = 0; i < 6; i++) k.pessoa([.9 + (i % 3) * .5, 0, -.5 + Math.floor(i / 3) * .8], { cor: ['#c98a9a', '#4b6a7a', '#8c4a3f', '#efe4cb', '#5a6b4a', '#7a5a8a'][i], saia: ['#5b4a3c', '#3f3a52', '#4a4540'][i % 3], cabelo: 'longo', mao: 'livro', rot: -1.5, esc: 1.15 }); });
        k.marcha(6, [-5.6, 0, 3.6], [-2, 0, 2.4], { cor: '#5b4a3c', chapeu: 'boina', colunas: 2, ate: .7 }); for (const x of [-4.8, 4.8]) k.haste([x, 0, -2], BANDEIRA, 2.5, .8); k.cair('papel', 24, 4);
      },
    },
    {
      trilho: 'Trabalhismo', quando: 'Década de 1930', onde: 'Ministério e fábrica', titulo: ['O direito', 'e a coleira'], luz: 'tarde', chao: 'cidade', fundo: 'fabricas', som: ['maquinas', 'multidao'],
      texto: 'O Ministério do Trabalho nasce em 1930. No ano seguinte, a Lei de Sindicalização liga os sindicatos oficiais ao governo. Os direitos melhoram de fato a vida do trabalhador urbano. Em troca, o Estado quer disciplina e tira espaço dos sindicatos autônomos, muitos anarquistas ou comunistas. Os historiadores chamam isso de corporativismo.',
      gancho: '', camera: { ang: -18, alt: 21, dist: 16, alvo: [0, .9, .2] },
      rotulos: [{ t: 'Ministério do Trabalho', em: [-3.2, 2.9, -2], nota: 'Criado em 1930. Regula direitos e, ao mesmo tempo, coloca os sindicatos sob a vista do Estado.' }, { t: 'Sindicato oficial', em: [0, 1.7, 1.2], nota: 'Reconhecido pelo governo desde a lei de 1931. Ganha existência legal e perde autonomia.' }, { t: 'Sindicato autônomo', em: [4.2, 1.6, 2.6], nota: 'Mais combativo, de tradição anarquista ou comunista. Fica fora do reconhecimento e perde terreno.' }],
      cena: k => {
        k.palacio([-3.4, 0, -3], { w: 3.6, cor: '#e7d6b4', luz: true }); k.placa('TRABALHO', [-3.4, 2.15, -2], { w: 2, h: .4, fundo: '#efe4cb', tinta: '#2f3338' }); k.fabrica([3, 0, -4], { chamines: 3, esc: 1.35, luz: true });
        k.mesa([-1.4, 0, 0], 1.8, .8, { papeis: 6, h: .5 }); for (const x of [-1.8, -1]) k.pessoa([x, 0, -.7], { ...RETRATO, cor: '#2f3338', esc: 1.15 }); for (let i = 0; i < 12; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: ['#5b6a78', '#7a6a4a', '#6a6258'][i % 3], chapeu: 'boina', saia: i % 4 === 1 ? '#4a4540' : undefined }), (g, t) => { const u = (t * .03 + i / 12) % 1, a = u * Math.PI; g.position.set(4 - u * 5.4, Math.abs(Math.sin(t * 5 + i)) * .02, 1 + Math.sin(a) * .5); g.rotation.y = -Math.PI / 2; g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); });
        k.haste([-.2, 0, -.5], BANDEIRA, 2.2, .8); k.em([4.2, 0, 2.8], () => { k.multidao(10, [0, 0], [2, 1.4], { cores: ['#5b4a3c', '#42505c', '#6a6258'], chapeu: 'boina', braco: 'alto', olhar: [-3, -2] }); k.haste([.9, 0, -.4], ['#1f1d1d', '#a8332c'], 1.9, .7); }); for (const z of [1.8, 2.6, 3.4]) k.pessoa([2.7, 0, z], { ...SOLDADO, rot: Math.PI / 2 }); k.multidao(8, [-3.6, 2.6], [2.4, 1.2], { cores: RUA, chapeu: 'boina', olhar: [2, -2] });
        for (const x of [-5.4, .8, 5.6]) k.poste([x, 0, -1.8], 2.4); k.fios([-5.4, 2.3, -1.8], [5.6, 2.3, -1.8], 2); k.caixas(5, [5, .4], .5);
      },
    },
  ],
};

export const governoConstitucional: Narrativa = {
  id: 'summary-historia-a-era-vargas-o-governo-constitucional-1934-1937', materia: 'historia', nome: 'O medo como argumento',
  fecho: 'A polarização era real, mas o levante de 1935 já estava derrotado quando um plano falso virou prova de emergência. O medo do comunismo e a disputa pela sucessão deram ao golpe de 1937 a justificativa de que ele precisava.',
  atos: [
    {
      trilho: 'Dois extremos', quando: '1934–1935', onde: 'Ruas do Brasil', titulo: ['O mundo racha,', 'a rua também'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'tambor'],
      texto: 'Depois da crise de 1929, a democracia liberal perde força no mundo, entre o fascismo europeu e o comunismo soviético. No Brasil, a Ação Integralista, de Plínio Salgado, tem inspiração fascista. A Aliança Nacional Libertadora junta comunistas, socialistas e progressistas, com Luís Carlos Prestes como nome de frente. Os confrontos chegam à rua.',
      gancho: 'Um levante vai mudar tudo', camera: { ang: 4, alt: 23, dist: 16, alvo: [0, .8, .4] },
      rotulos: [{ t: 'Integralistas (AIB)', em: [-3, 1.7, 1], nota: 'Nacionalismo extremado, hierarquia autoritária e combate ao comunismo. Movimento fundado em 1932.' }, { t: 'Aliancistas (ANL)', em: [3, 1.7, 1], nota: 'Frente de esquerda que pede reforma agrária e nacionalização de empresas estrangeiras.' }, { t: 'O governo assiste', em: [0, 2.6, -2.8], nota: 'A instabilidade servirá a Vargas, mais tarde, como justificativa para medidas de exceção.' }],
      cena: k => {
        k.marcha(24, [-7, 0, 1.2], [-2, 0, 1.2], { cor: '#4f7350', calca: '#d9cbb0', chapeu: 'quepe', colunas: 4, passo: .55, ate: .6 }); for (const z of [-.2, 2.6]) k.percurso(() => { k.pessoa([0, 0, 0], { cor: '#4f7350', rot: Math.PI / 2 }); k.haste([.1, 0, .2], ['#2f4f8a', '#efe8d6'], 2.1, .8); }, [[-6, 0, z], [-1.7, 0, z]], { ate: .6 });
        k.vivo(() => { k.multidao(26, [0, 0], [3, 3], { cores: ['#5b4a3c', '#6a6258', '#8c4a3f', '#42505c'], chapeu: 'boina', braco: 'alto', olhar: [-6, 0] }); for (const z of [-1.2, 1.2]) k.haste([-1.5, 0, z], ['#a8332c'], 2.1, .9); }, (g, t, p) => g.position.set(5 - trecho(p, 0, .6) * 1.6, Math.abs(Math.sin(t * 4)) * .02, 1.2));
        k.placa('TERRA', [2.2, 1.5, 3], { w: 1.2, h: .45, pes: true, fundo: '#a8332c', tinta: '#fff3df' }); for (const x of [-.45, .45]) for (const z of [0, 1, 2]) k.pessoa([x, 0, z], { ...SOLDADO, rot: x < 0 ? -1.57 : 1.57 }); k.palacio([0, 0, -4], { w: 4.6, cor: '#e7d6b4', luz: true }); k.pessoa([0, .1, -2.4], { ...VARGAS }); k.fumaca([.2, .1, 3], '#b0a89c', .9, 4);
        for (const x of [-4, 4]) k.lampiao([x, 0, -1.2], 1.8); k.cair('papel', 50, 5);
      },
    },
    {
      trilho: 'Levante de 1935', quando: 'Novembro de 1935', onde: 'Natal, Recife e Rio', titulo: ['Poucos dias', 'de quartel tomado'], luz: 'noite', chao: 'cidade', fundo: 'casario', som: ['artilharia', 'fogo', 'sino'],
      texto: 'Em novembro de 1935, militares ligados ao Partido Comunista se levantam em guarnições de Natal, Recife e Rio de Janeiro. É a chamada Intentona Comunista. O levante é derrotado em poucos dias. A consequência política, porém, vai muito além do tamanho militar do episódio.',
      gancho: 'O que o governo faz com esse susto?', camera: { ang: -22, alt: 20, dist: 15.5, alvo: [0, .8, .1] },
      rotulos: [{ t: 'O quartel', em: [-2.4, 2.4, -1.6], nota: 'O levante começa dentro das próprias guarnições, e não como revolta popular ampla.' }, { t: 'Reação do governo', em: [3, 1.6, 1.4], nota: 'As forças leais sufocam a revolta em poucos dias. A derrota militar é completa.' }, { t: 'O impacto', em: [.4, 1.4, .6], nota: 'O efeito político foi desproporcional: o episódio alimentou anos de medidas de exceção.' }],
      cena: k => {
        k.muralha([-5, -.8], [.4, -.8], 1.3, '#a99a78'); k.torre([-5, 0, -.8], 2.2, .5, '#a99a78'); k.torre([.4, 0, -.8], 2.2, .5, '#a99a78'); k.palacio([-2.4, 0, -3], { w: 4.2, cor: '#d9c7a2', luz: true }); for (let i = 0; i < 7; i++) k.pessoa([-4.4 + i * .7, 0, -.2], { ...SOLDADO }); k.haste([-2.4, 1.2, -.8], ['#a8332c'], 1.5, .8);
        k.barricada([1.4, 0, .6], 2.6, 1.2); k.marcha(14, [6.6, 0, 2.8], [2.6, 0, 1.6], { ...SOLDADO, chapeu: 'capacete', colunas: 3, ate: .7 }); k.percurso(() => k.caminhao('#5a6350'), [[7, 0, .2], [3.6, 0, .4]], { ate: .6 }); k.canhao([3, 0, 2.8], -2.3, 1.3);
        k.explosao([-.8, .3, -.4], .7, .1); k.explosao([-3.6, .9, -1.4], .6, .5); k.explosao([.8, .1, 1.4], .5, .8); k.fogo([-3.6, 1.6, -3], .4); k.fumaca([-3.4, 2, -3], '#5f574f', 1.6, 6); for (const x of [-5.4, 4.6]) k.lampiao([x, 0, 3.4], 1.8); k.rua(4, -4.4, { x: 4.4 });
      },
    },
    {
      trilho: 'Repressão', quando: '1935–1937', onde: 'Prisão e porto', titulo: ['A exceção', 'vira regra'], luz: 'inverno', chao: 'mar', fundo: 'costa', som: ['mar', 'chuva', 'vento'],
      texto: 'Vem o estado de sítio. Em 1936, a comoção interna é equiparada ao estado de guerra, e as garantias seguem suspensas. As prisões arbitrárias e a tortura atingem também opositores sem ligação com o levante. Olga Benário, militante comunista alemã, grávida, é deportada para a Alemanha nazista, onde será assassinada.',
      gancho: 'Falta só um pretexto maior', camera: { ang: 18, alt: 20, dist: 15, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Olga Benário', em: [1.2, 1.5, .4], nota: 'Companheira de Prestes. Foi entregue grávida ao regime nazista e morta em campo de concentração.' }, { t: 'Os presos', em: [-3, 1.5, -.6], nota: 'A acusação genérica de subversão alcança opositores de orientações muito diferentes.' }, { t: 'O navio', em: [2.6, 2.2, 2.8], nota: 'A deportação virou símbolo da violência do período. O Estado brasileiro sabia para onde a enviava.' }],
      cena: k => {
        k.porto([-.6, -.8], 10, { fundo: 3.8, carga: false }); k.em([-3.2, .1, -1.8], () => { k.muralha([-1.8, 0], [1.8, 0], 1.7, '#8f897c'); for (const x of [-1, 0, 1]) { k.bloco('#1b1d20', [x, .9, .14], [.5, .4, .03]); for (let i = 0; i < 4; i++) k.viga('#54585c', [x - .18 + i * .12, .88, .18], [x - .18 + i * .12, 1.32, .18], .015); } });
        k.marcha(8, [-5, .1, -.4], [-2.2, .1, -.3], { cor: '#6a6258', calca: '#4a4540', colunas: 2, ate: .8 }); for (const [x, z] of [[-4.6, .5], [-3.2, .6], [-1.6, .5]] as const) k.pessoa([x, .1, z], { ...SOLDADO, rot: 3 });
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#5a5f68', saia: '#3f434a', andando: true, esc: 1.25 }), (g, t, p) => { g.position.set(-.2 + trecho(p, 0, .8) * 1.7, .1, .1 + trecho(p, .4, .8) * .5); g.rotation.y = 1.1; }); for (const z of [-.6, .9]) k.pessoa([.3, .1, z], { ...RETRATO, ...SOLDADO, rot: 1.3, esc: 1.15 }); k.viga(TINTA.madeira, [1.7, .12, .7], [2.2, .7, 2], .16);
        k.vivo(() => k.vapor(1.8, '#33383c'), (g, t) => { g.position.set(2.4, Math.sin(t * .8) * .05, 2.9); g.rotation.z = Math.sin(t * .6) * .012; }); k.cair('chuva', 90, 6); k.lampiao([3.8, .1, -.4], 1.8); k.rua(6, -4, { x: 1 });
      },
    },
    {
      trilho: 'Plano Cohen', quando: '1937', onde: 'Gabinete militar', titulo: ['Um plano', 'que não existia'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: [],
      texto: 'Surge um documento assustador: um plano comunista para tomar o país. É falso. O capitão integralista Olímpio Mourão Filho o escreveu como simulação de uma insurreição, e o comando militar o apresenta como autêntico. A manobra fabrica a emergência que faltava, com a eleição de 1938 se aproximando.',
      gancho: 'Pretexto pronto, tropa na rua', camera: { ang: -14, alt: 23, dist: 13, alvo: [0, .8, .1] },
      rotulos: [{ t: 'O documento', em: [0, 1.4, .1], nota: 'Texto simulado, divulgado como prova. O perigo comunista armado já estava derrotado desde 1935.' }, { t: 'O capitão', em: [-1.6, 1.8, -.4], nota: 'Mourão Filho, integralista, redigiu o texto como exercício de simulação.' }, { t: 'O rádio e a imprensa', em: [3.2, 1.8, .6], nota: 'A divulgação espalha o medo e prepara a opinião pública para aceitar a exceção.' }],
      cena: k => {
        k.bloco('#3f4a40', [0, .005, 0], [6.8, .02, 4.4]); k.mesa([0, 0, 0], 3, 1.2, { papeis: 4, h: .52 }); k.vivo(() => { k.bloco(TINTA.papel, [0, 0, 0], [.5, .015, .66]); for (let i = 0; i < 7; i++) k.bloco('#8f8674', [0, .016, -.22 + i * .07], [.36 - (i % 3) * .06, .004, .02]); }, (g, t) => { g.position.set(0, .62 + Math.sin(t * .9) * .04, .1); g.rotation.set(.35, Math.sin(t * .4) * .12, 0); });
        k.pessoa([-1.5, 0, -.5], { ...RETRATO, cor: '#7c7350', calca: '#7c7350', rot: .9, esc: 1.35 }); for (const [x, z, r] of [[0, -1, 0], [1.1, -.9, -.4], [2, .1, -1.4]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: '#5e6547', calca: '#5e6547', chapeu: 'quepe', rot: r, esc: 1.3 });
        k.mesa([3.2, 0, .8], 1.2, .7, { papeis: 0, h: .5 }); k.radio([3.2, .5, .8], .8, -.7); for (let i = 0; i < 3; i++) k.vivo(() => k.anel('#e3b83a', [0, 0, 0], .5, .014, [0, 0, 0]), (g, t) => { const u = (t * .3 + i / 3) % 1; g.position.set(3 - u * .8, 1 + u * .2, 1.1 + u); g.rotation.y = -.7; g.scale.setScalar(.3 + u * 1.1); });
        for (let i = 0; i < 9; i++) k.vivo(() => k.bloco(TINTA.papel, [0, 0, 0], [.4, .012, .3]), (g, t) => { const u = (t * .08 + i / 9) % 1; g.position.set(-1 + (i % 3) * 1.2 + Math.sin(t + i) * .2, 2.6 - u * 2.5, 1.4 + (i % 2) * .8); g.rotation.set(u * 5 + i, u * 3, 0); });
        k.estante([-3.6, 0, -2.4], 2, 2.6); k.haste([2.2, 0, -2.2], BANDEIRA, 2.3, .7); k.globo([-3.8, .7, .4], .45, .15); k.foco = { em: [0, 1.7, .3], forca: 8, cor: '#ffdca6' };
      },
    },
    {
      trilho: 'O golpe', quando: '10 de novembro de 1937', onde: 'Rio de Janeiro', titulo: ['A eleição', 'que não veio'], luz: 'inverno', chao: 'cidade', fundo: 'casario', som: ['tambor', 'vento', 'multidao'],
      texto: 'Em 10 de novembro de 1937, o Congresso é fechado. Vargas outorga uma nova Constituição, sem constituinte e com inspiração em modelos autoritários, como a carta polonesa de 1935. O apoio das Forças Armadas é decisivo. A eleição prevista para 1938 não acontece. Começa o Estado Novo.',
      gancho: '', camera: { ang: 20, alt: 20, dist: 16, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Congresso fechado', em: [0, 3, -3], nota: 'Sem Legislativo, desaparece o freio institucional ao Executivo.' }, { t: 'Nova Constituição', em: [-2.8, 1.9, .6], nota: 'Outorgada, ou seja, imposta. A de 1934 havia passado por uma Assembleia Constituinte.' }, { t: 'Forças Armadas', em: [3.4, 1.6, 1.4], nota: 'Veem no Executivo forte um modo de conter o comunismo e a disputa sucessória.' }],
      cena: k => {
        k.palacio([0, 0, -3.8], { w: 5.8, cor: '#d8cbb0', cupula: true }); for (let i = 0; i < 11; i++) k.pessoa([-2.8 + i * .56, 0, -1.5], { ...SOLDADO, chapeu: 'capacete' }); k.em([0, .1, -2.2], () => { k.viga('#3a3f43', [-.8, .2, 0], [.8, .9, 0], .035); k.viga('#3a3f43', [-.8, .9, 0], [.8, .2, 0], .035); });
        k.marcha(18, [6.8, 0, 2.6], [1.6, 0, 1.2], { ...SOLDADO, chapeu: 'capacete', colunas: 3, ate: .8 }); for (const x of [3.4, 5]) k.em([x, 0, -.6], () => k.caminhao('#5a6350'), 2.9); k.em([-3, 0, .6], () => { k.palanque([0, 0, 0], 1.8, '#7a5a3c', '#2f7a4a'); k.pessoa([0, .42, -.1], { ...VARGAS, mao: 'livro' }); k.microfone([.3, .42, .4], .85); for (const x of [-1.2, 1.2]) k.haste([x, 0, -.2], BANDEIRA, 2.4, .8); });
        k.multidao(18, [-3, 3], [4.4, 1.8], { cores: RUA, chapeu: 'cartola', olhar: [0, -3] }); k.em([.6, 0, .4], () => k.tombar(() => k.urna([0, 0, 0], .9), [0, 0, 0], .3, .55)); for (const x of [-4.8, 4.8]) k.lampiao([x, 0, -1.4], 1.8); k.passantes(5, [2, 4.6], [8, .6], { cores: RUA });
      },
    },
  ],
};

export const estadoNovo: Narrativa = {
  id: 'summary-historia-a-era-vargas-o-estado-novo', materia: 'historia', nome: 'Pai, patrão e censor',
  fecho: 'O Estado Novo deu direitos e tirou liberdades com a mesma mão. Centralizou o país, calou a oposição, criou a CLT e a grande siderurgia. Entender o período é sustentar as duas coisas ao mesmo tempo.',
  atos: [
    {
      trilho: 'Sem Congresso', quando: '1937–1945', onde: 'Palácio do governo', titulo: ['Oito anos', 'sem Parlamento'], luz: 'inverno', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: 'O Congresso fica fechado durante todo o Estado Novo. Vargas legisla por decretos-leis, sem controle parlamentar efetivo. Poderes que antes se dividiam entre esferas e instituições agora se concentram numa pessoa só. É ditadura no sentido pleno: quem escreve a lei é quem a executa.',
      gancho: 'E os estados, quem controla?', camera: { ang: 12, alt: 25, dist: 15, alvo: [0, .8, -.1] },
      rotulos: [{ t: 'Plenário vazio', em: [0, 1.8, -2.4], nota: 'Fechado de 1937 a 1945. Não há deputado para debater, emendar ou barrar um ato do governo.' }, { t: 'Decreto-lei', em: [1, 1.4, 1.5], nota: 'Norma feita pelo Executivo com força de lei. Era o modo normal de legislar no período.' }, { t: 'Getúlio Vargas', em: [0, 2, .8], nota: 'Concentra na Presidência funções que a República repartia entre Poderes e estados.' }],
      cena: k => {
        k.bloco('#4a4f56', [0, .005, .2], [8.4, .02, 5.4]); k.plenario([0, 0, .2], { filas: 4, r: 2.4, vazio: true, cor: '#6b4630' }); k.mesa([0, 0, 1.5], 2.4, .9, { papeis: 7, h: .52 }); k.pessoa([0, 0, .7], { ...VARGAS });
        for (let i = 0; i < 6; i++) k.vivo(() => k.bloco(TINTA.papel, [0, 0, 0], [.32, .012, .24]), (g, t) => { const u = (t * .09 + i / 6) % 1; g.position.set(.5 + u * 3.4, .56 + Math.sin(u * 3.14) * .8, 1.5 + u * 1.4); g.rotation.set(u * 4, u * 3, 0); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 10) + .001); }); k.caixas(4, [4, 2.9], .4);
        for (const x of [-4, 4]) k.pessoa([x, 0, .6], { ...SOLDADO, rot: x < 0 ? 1.2 : -1.2, esc: 1.15 }); for (const x of [-1.6, 1.6]) k.pessoa([x, 0, 1], { ...RETRATO, cor: '#2f3338', esc: 1.2, rot: -x * .5 }); for (const x of [-4.8, 4.8]) k.haste([x, 0, -2], BANDEIRA, 2.5, .8);
      },
    },
    {
      trilho: 'Interventores', quando: 'A partir de 1937', onde: 'Estados do Brasil', titulo: ['Um só nome', 'para todo o mapa'], luz: 'tarde', chao: 'mapa',
      texto: 'Na Primeira República, cada estado tinha sua oligarquia no comando e boa margem de autonomia. No Estado Novo, Vargas nomeia interventores federais para governar os estados. A autonomia regional praticamente some. O projeto é quebrar o poder das velhas oligarquias e erguer um Estado nacional forte, obediente ao centro.',
      gancho: 'Como fazer o país concordar?', camera: { ang: 6, alt: 48, dist: 15.5, alvo: [.4, .2, 0] },
      rotulos: [{ t: 'Rio de Janeiro', em: [3, 1.7, 2.7], nota: 'Capital federal e origem das nomeações. Tudo passa a depender do Executivo central.' }, { t: 'Interventor', em: [2.8, 1.5, -1.6], nota: 'Governa o estado por nomeação de Vargas, não por eleição nem por acordo com a elite local.' }, { t: 'Oligarquia local', em: [-.4, 1.2, 1], nota: 'Dominava a política desde 1889. Perde o controle automático do governo estadual.' }],
      cena: k => {
        k.mapa({ oeste: -76, leste: -30, sul: -34, norte: 6, largura: 11, terra: '#c9b788', destaque: [{ paises: ['Brazil'], cor: '#8fa863', alto: .2 }] }); const rj = k.geo(-43.2, -22.6); k.em([rj[0], .2, rj[2]], () => { k.palacio([-.2, 0, -.2], { w: 1.6, esc: .55, cor: '#efe2c2', cupula: true }); k.pessoa([.35, 0, .3], { ...VARGAS, esc: 1.2 }); });
        ([[-46.6, -20], [-51.2, -29.6], [-38.5, -12.6], [-35.4, -8.2], [-39, -4.6], [-49, -3], [-60, -4], [-55, -14], [-49, -16]] as const).forEach(([lo, la], i) => { const p = k.geo(lo, la); k.rota('#a8332c', [rj[0], .5, rj[2]], [p[0], .4, p[2]], { alto: .9 + (i % 3) * .2, de: i * .05, ate: .3 + i * .06 }); k.em([p[0], .2, p[2]], () => { k.brotar(() => k.pessoa([0, 0, 0], { ...RETRATO, cor: '#2f3338' }), [0, 0, 0], .25 + i * .05, .45 + i * .05); k.haste([.22, 0, 0], BANDEIRA, .85, .35); }); });
        const o = k.geo(-53, -20); k.em([o[0], .2, o[2]], () => k.afundar(() => { k.casa([0, 0, 0], { esc: .6 }); k.pessoa([.5, 0, .2], { ...RETRATO, cor: '#4b3a2c', chapeu: 'palha', barba: true }); }, .5, 1, .4));
      },
    },
    {
      trilho: 'A voz do DIP', quando: 'A partir de 1939', onde: 'Estúdio e praça', titulo: ['O rádio fala,', 'o censor corta'], luz: 'noite', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: 'O Departamento de Imprensa e Propaganda nasce em 1939. Controla jornal, rádio e produção cultural, corta o que contraria o regime e exalta Vargas como pai dos pobres. Constrói também uma brasilidade única, que esconde diferenças e conflitos. Imigrantes alemães, italianos e japoneses têm sua cultura restringida e são perseguidos durante a guerra.',
      gancho: 'E no trabalho, o que muda?', camera: { ang: -16, alt: 20, dist: 15, alvo: [0, .9, .2] },
      rotulos: [{ t: 'O rádio', em: [0, 2.7, -.8], nota: 'Meio de massa em plena expansão. Leva a voz do governo para dentro das casas.' }, { t: 'A censura', em: [-3.6, 1.6, .8], nota: 'O DIP decide o que pode circular em jornais, rádio e arte. Crítica ao regime não passa.' }, { t: 'Imigrantes', em: [4, 1.6, 1.6], nota: 'Comunidades de origem alemã, italiana e japonesa sofrem restrição cultural e suspeita durante a guerra.' }],
      cena: k => {
        k.bloco('#6b4630', [0, 0, -1], [2.8, .7, 1.4]); k.radio([0, .7, -1], 1.7); for (let i = 0; i < 4; i++) k.vivo(() => k.anel('#e3b83a', [0, 0, 0], 1, .02, [0, 0, 0]), (g, t) => { const u = (t * .22 + i / 4) % 1; g.position.set(0, 1.5 + u * .3, -.4 + u * 2.6); g.scale.setScalar(.4 + u * 1.9); });
        k.multidao(30, [.2, 2.5], [5, 2], { cores: RUA, chapeu: 'boina', olhar: [0, -4] }); k.em([2, 0, -.6], () => { k.palanque([0, 0, 0], 1.4, '#7a5a3c', '#2f7a4a'); k.pessoa([0, .42, 0], { ...VARGAS, braco: 'alto' }); k.microfone([.25, .42, .4], .85); });
        k.em([-3.7, 0, .7], () => { k.mesa([0, 0, 0], 1.7, .8, { papeis: 5, h: .5 }); for (const x of [-.5, .4]) k.pessoa([x, 0, -.6], { ...RETRATO, cor: '#2f3338', esc: 1.15 }); k.prensa([-1.5, 0, -.8], .85); k.vivo(() => { k.bloco('#a8332c', [0, 0, 0], [.3, .08, .2]); k.cilindro(TINTA.madeira, [0, .08, 0], .04, .16); }, (g, t) => g.position.set(.1, .53 + Math.abs(Math.sin(t * 1.6)) * .32, .1)); });
        k.em([4.2, 0, 1.4], () => { k.casa([.9, 0, -1.6], { esc: 1.4, parede: '#efe4cb', luz: true }); for (const [x, z, s] of [[0, 0, 0], [.5, .3, 1], [-.4, .5, 0], [.2, .9, 1]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: s ? '#8c6a5a' : '#5b6a78', saia: s ? '#4a4540' : undefined, chapeu: s ? 'lenco' : 'boina', rot: -.6 }); k.pessoa([-1.1, 0, .2], { ...SOLDADO, mao: undefined, rot: 1.5 }); });
        k.rua(7, -3.8, { x: 0 }); for (const x of [-2.2, 3.4]) k.haste([x, 0, -1.6], BANDEIRA, 2.8, 1); for (const x of [-5.4, 5.8]) k.lampiao([x, 0, -1], 1.8); k.foco = { em: [0, 2.2, .4], forca: 8, cor: '#ffd59a' };
      },
    },
    {
      trilho: 'CLT', quando: '1943', onde: 'Portão da fábrica', titulo: ['Carteira', 'na mão'], luz: 'dia', chao: 'cidade', fundo: 'fabricas', som: ['maquinas', 'multidao'],
      texto: 'Em 1943, a Consolidação das Leis do Trabalho reúne num só código normas que estavam espalhadas. Estão lá a carteira assinada, a jornada de oito horas e as férias remuneradas, base do direito do trabalho até hoje. O sindicato oficial continua preso ao Ministério, como desde 1931. O direito chega junto com a tutela.',
      gancho: 'E a indústria de base?', camera: { ang: 18, alt: 20, dist: 15, alvo: [0, .9, .3] },
      rotulos: [{ t: 'Carteira de trabalho', em: [0, 1.6, .8], nota: 'O registro formaliza o vínculo. É por ele que o trabalhador prova e cobra seus direitos.' }, { t: 'O código', em: [-3.2, 2, .4], nota: 'Consolidar é juntar: a CLT sistematizou leis que já existiam, dispersas, e acrescentou outras.' }, { t: 'Sindicato tutelado', em: [3.8, 1.7, 1.4], nota: 'Reconhecido e vigiado. O corporativismo troca autonomia por proteção legal.' }],
      cena: k => {
        k.fabrica([-2.6, 0, -4], { chamines: 3, esc: 1.35, luz: true }); k.fabrica([3, 0, -4.4], { chamines: 2, esc: 1.2, cor: '#9d5f48' }); k.mesa([0, 0, 0], 2.4, .8, { papeis: 5, h: .5 }); for (const x of [-.7, .1, .8]) k.pessoa([x, 0, -.7], { ...RETRATO, cor: '#2f3338', esc: 1.15 });
        for (let i = 0; i < 12; i++) k.vivo(() => { k.pessoa([0, 0, 0], { cor: ['#5b6a78', '#7a6a4a', '#8c6a5a'][i % 3], chapeu: 'boina', saia: i % 3 === 2 ? '#4a4540' : undefined }); k.bloco('#2f4f8a', [.16, .42, .16], [.13, .17, .025]); }, (g, t) => { const u = (t * .03 + i / 12) % 1; g.position.set(-5 + u * 10, Math.abs(Math.sin(t * 5 + i)) * .02, .95 + Math.abs(u - .5) * 1.6); g.rotation.y = Math.PI / 2; g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); });
        k.em([-3.4, 0, .1], () => { k.bloco('#c9b78f', [0, 0, 0], [1.8, .6, 1.2]); k.livro([0, .6, 0], .62, '#2f4f8a'); }); k.em([3.8, 0, 1], () => { k.casa([.6, 0, -1.3], { esc: 1.5, parede: '#e7d6b4' }); k.multidao(8, [0, .5], [1.8, 1], { cores: ['#5b6a78', '#7a6a4a'], chapeu: 'boina', olhar: [-3, 0] }); k.haste([-.8, 0, -.4], BANDEIRA, 2.1, .7); k.pessoa([1.3, 0, .4], { ...RETRATO, cor: '#2f3338', mao: 'livro', rot: -1.4, esc: 1.15 }); });
        k.multidao(12, [-1, 3.8], [6, 1], { cores: RUA, chapeu: 'boina', olhar: [0, -4] }); for (const x of [-5, .8, 5.6]) k.poste([x, 0, -1.8], 2.4); k.fios([-5, 2.3, -1.8], [5.6, 2.3, -1.8], 2);
      },
    },
    {
      trilho: 'Volta Redonda', quando: '1940–1941', onde: 'Vale do Paraíba', titulo: ['O país', 'faz seu aço'], luz: 'tarde', chao: 'grama', fundo: 'serra', limpo: [0, 0, 5.6, 3], som: ['maquinas', 'trem', 'fogo'],
      texto: 'O Estado investe direto em setores que considera estratégicos. Em 1940, os Estados Unidos aprovam financiamento para uma usina. Em 1941, nasce a Companhia Siderúrgica Nacional, em Volta Redonda. O Brasil, que dependia de aço importado, passa a ter siderurgia de grande porte. A indústria de base começa pelo Estado.',
      gancho: 'O que esse acordo tem a ver com a guerra?', camera: { ang: -18, alt: 21, dist: 16.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A usina', em: [-2.4, 3.4, -1.8], nota: 'Marco da siderurgia nacional. Sem aço, não há máquina, trilho nem construção pesada.' }, { t: 'Aço líquido', em: [1.6, 1.4, .4], nota: 'Produzir aqui reduz a dependência histórica da importação.' }, { t: 'Financiamento', em: [4.4, 1.8, 1.6], nota: 'Aprovado em 1940, antes da entrada na guerra. Mostra a aproximação com os Estados Unidos.' }],
      cena: k => {
        k.fabrica([-3.2, 0, -2.6], { chamines: 4, esc: 1.7, luz: true }); for (const [x, h] of [[0, 2.8], [1.4, 2.4]] as const) k.em([x, 0, -2.6], () => { k.com('metal', () => { k.cilindro('#5a4a42', [0, 0, 0], .62, h, .4, 20); k.cilindro('#6b5a50', [0, h, 0], .28, .7, .28, 16); for (let i = 1; i < 4; i++) k.anel('#3f3833', [0, h * i / 4, 0], .6 - i * .05, .04); k.viga('#4a4540', [.3, h + .5, 0], [1.1, .4, .6], .07); }); k.fogo([0, h + .7, 0], .28, false); k.fumaca([0, h + 1, 0], '#7d746b', 1.4, 6); });
        k.bloco('#3b3632', [1.4, .04, -.1], [3.4, .1, .44]); k.vivo(() => { for (let i = 0; i < 9; i++) k.luzinha('#ff9a3c', [-1.5 + i * .37, .16, 0], .17, [1.3, .22, .9]); }, (g, t) => { g.position.set(1.4 + Math.sin(t * .8) * .05, 0, -.1); g.scale.y = 1 + Math.sin(t * 5) * .08; }); k.vivo(() => { k.cilindro('#4a4540', [0, 0, 0], .34, .5, .42, 16); k.luzinha('#ffb04e', [0, .5, 0], .34, [1, .15, 1]); }, (g, t) => g.position.set(Math.sin(t * .3) * 1.6 + 1.2, 1.4, .1)); k.guindaste([3.8, 0, -2.4], 1.3);
        for (let i = 0; i < 9; i++) k.pessoa([-2.4 + i * .75, 0, .8 + (i % 3) * .35], { cor: ['#5b6a78', '#7a6a4a'][i % 2], chapeu: 'capacete', mao: i % 2 ? 'martelo' : undefined, rot: Math.PI + (i % 3) * .5 }); k.trilhos([-7, 2.6], [7, 2.6]); k.percurso(() => k.trem(4, 1, '#2f3338', '#8a8f90'), [[-7.6, .02, 2.6], [7.6, .02, 2.6]], { laco: 20 });
        k.em([4.4, 0, 1.2], () => { k.mesa([0, 0, 0], 1.2, .7, { papeis: 3, h: .5 }); k.pessoa([-.5, 0, -.6], { ...VARGAS, esc: 1.25 }); k.pessoa([.5, 0, -.6], { ...RETRATO, cor: '#5a6b7c', esc: 1.25 }); k.haste([-1, 0, -.7], BANDEIRA, 1.9, .6); k.haste([1, 0, -.7], ['#a8332c', '#efe8d6', '#2f4f8a'], 1.9, .6); }); k.agua([0, .02, 4.8], 14, 1.6); k.foco = { em: [1.4, 1, .2], forca: 10, cor: '#ff9a48' };
      },
    },
    {
      trilho: 'A guerra', quando: '1942–1944', onde: 'Nordeste e Itália', titulo: ['Longe de casa,', 'contra o Eixo'], luz: 'inverno', chao: 'neve', fundo: 'montanhas', som: ['artilharia', 'vento'],
      texto: 'O Brasil cede bases no Nordeste, entra na guerra em 1942 e manda a Força Expedicionária Brasileira à Itália em 1944. Cuidado com a ordem: o empréstimo da siderúrgica é de 1940, e a entrada na guerra não era condição já acertada para ele. São etapas de uma aproximação, e não uma troca única.',
      gancho: '', camera: { ang: 22, alt: 18, dist: 15.5, alvo: [0, .8, .2] },
      rotulos: [{ t: 'A FEB', em: [-1.4, 1.5, 1.2], nota: 'A Força Expedicionária Brasileira segue para a Itália em 1944, dois anos depois da entrada na guerra.' }, { t: 'A cooperação', em: [3.4, 3.4, -1.6], nota: 'O uso de bases no Nordeste fez parte da cooperação estratégica com os Estados Unidos.' }, { t: 'O povoado', em: [-3.8, 2, -2.4], nota: 'Cada data é uma etapa: 1940, crédito; 1941, usina; 1942, guerra; 1944, tropa na Itália.' }],
      cena: k => {
        k.marcha(14, [-5.8, 0, 2.4], [.6, 0, .8], { cor: '#6b7352', calca: '#6b7352', chapeu: 'capacete', mao: 'fuzil', colunas: 2, passo: .6, ate: 1 }); k.percurso(() => k.caminhao('#5a6350'), [[-7.4, 0, 3.8], [1, 0, 3.4]], { ate: 1 }); k.haste([1.4, 0, .2], BANDEIRA, 2.3, .8); k.canhao([2.6, 0, .4], .3, 1.4); for (const [x, z] of [[2, .9], [3.1, 1]] as const) k.pessoa([x, 0, z], { cor: '#6b7352', calca: '#6b7352', chapeu: 'capacete', rot: 2.6 });
        for (const [x, z, r] of [[-4.6, -2.4, .2], [-3.2, -3, -.2], [-5.4, -3.8, .4]] as const) k.casa([x, 0, z], { esc: 1.25, rot: r, parede: '#cfc3ae', luz: true }); k.igreja([-1.8, 0, -3.8], .95, { cor: '#cfc3ae' }); k.barracaDeCampanha([4.6, 0, 2.6], 1.1); k.barracaDeCampanha([5.8, 0, 1.4], 1.1); k.caixas(6, [3.8, 3.6], .6);
        k.vivo(() => { for (const [x, z] of [[0, 0], [-1.4, 1], [-1.4, -1]] as const) k.em([x, 0, z], () => k.aviao(.75, '#7d8579')); }, (g, t) => { const u = (t * .05) % 1; g.position.set(-9 + u * 18, 3.7, -2); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 8) + .001); }); k.explosao([3.4, .8, -4.4], .7, .2); k.explosao([1, .4, -5], .6, .7); k.fumaca([2.6, .6, -4.6], '#7d766d', 1.4, 5);
        k.bosque(9, [4, -3.4], 1.8, 'pinheiro'); k.bosque(5, [-6.2, 0], .9, 'pinheiro'); k.cerca([-6, 1.2], [-1, .2], false, .5); k.cair('neve', 90, 6);
      },
    },
  ],
};
