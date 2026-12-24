import type { Narrativa } from '../tipos';
import { TINTA } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const NATIVO = { cor: '#a8643f', calca: '#8a6a4a', pele: '#a8643f' } as const;
const ESCRAVIZADO = { cor: '#e4d8bf', calca: '#cbbd9f', pele: '#4d3125' } as const;
const PATRIOTA = { cor: '#2f4a7a', calca: '#efe4cb', chapeu: 'quepe', mao: 'fuzil' } as const;
const REALISTA = { ...RETRATO, cor: '#efe4cb', calca: '#7a2b33', chapeu: 'quepe', mao: 'fuzil' } as const;
const ESPANHA = ['#a8332c', '#e3b83a', '#a8332c'], GRAN = ['#e3b83a', '#3f5f9a', '#a8332c'], PRATA = ['#5a9bd0', '#efe6d2', '#5a9bd0'];
const EUA = ['#a8332c', '#efe6d2', '#a8332c', '#efe6d2', '#a8332c'];
const POVO = ['#8a6a4a', '#3f5870', '#7a3a34', '#6b7352', '#c98a2e'];

export const americaXIX: Narrativa = {
  id: 'summary-historia-america-no-seculo-xix', materia: 'historia', nome: 'Livres, divididos e dependentes',
  fecho: 'A América Latina expulsou a Espanha e se partiu em repúblicas; os Estados Unidos cresceram sobre terra indígena e saíram unidos da guerra civil. Independência política e econômica são coisas diferentes: essa é a chave do século.',
  atos: [
    {
      trilho: 'O vazio de poder', quando: 'Início do século XIX', onde: 'Cidade hispano-americana', titulo: ['O rei', 'está longe demais'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino'],
      texto: 'Napoleão invade a Península Ibérica, e a autoridade das Coroas enfraquece. Nas colônias, abre-se um vácuo de poder. Quem obedece a um trono que balança? Elites locais, que já tinham riqueza e queriam comando, percebem a chance. A crise da Europa atravessa o oceano.',
      gancho: 'Quem pega em armas?', camera: { ang: 16, alt: 21, dist: 15, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O anúncio', em: [-.6, 2, .1], nota: 'As invasões napoleônicas enfraquecem temporariamente a autoridade ibérica nas colônias.' }, { t: 'Elites locais', em: [2.6, 1.6, .9], nota: 'Têm terra e dinheiro. Querem também o poder político, cada uma na sua região.' }, { t: 'O palácio', em: [-.4, 2.8, -2.8], nota: 'O representante do rei perde respaldo quando a própria Coroa está em crise.' }],
      cena: k => {
        k.palacio([-.4, 0, -3.4], { w: 5, cor: '#e7c9a0' }); k.igreja([4.4, 0, -3.4], 1.4); k.haste([1.6, 0, -1.8], ESPANHA, 2.8, .9); k.palanque([-.6, 0, -.2], 1.8, TINTA.madeiraClara, '#7a2b33'); k.pessoa([-.6, .42, -.2], { ...RETRATO, cor: '#2f3f5c', calca: '#efe4cb', chapeu: 'tricornio', mao: 'livro', braco: 'alto', esc: 1.35 }); k.multidao(26, [-1, 2], [6, 2], { cores: POVO, chapeu: 'palha', olhar: [-.6, 0] }); k.em([2.8, 0, .6], () => { for (const [x, z, r] of [[0, 0, .6], [.7, .1, -.7], [.3, .8, 2.9]] as const) k.pessoa([x, 0, z], { ...RETRATO, cor: x ? '#6b2f3a' : '#3f6c5a', calca: '#efe4cb', chapeu: 'cartola', rot: r, esc: 1.25 }); }); k.em([4.6, 0, 1.6], () => k.cavalo('#33261f'), -1.7, 1.1); k.fonte([-4, 0, .6], .9); k.palmeira([-5.2, 0, -1.4], 1.9); k.palmeira([5.6, 0, -.6], 1.8); k.cair('papel', 24, 5);
      },
    },
    {
      trilho: 'Bolívar', quando: 'Guerras de independência', onde: 'Andes', titulo: ['A guerra', 'sobe a montanha'], luz: 'tarde', chao: 'pedra', fundo: 'andes', som: ['vento', 'tambor', 'artilharia'],
      texto: 'Simón Bolívar e José de San Martín lideram guerras longas e sangrentas contra as forças leais à Espanha. Bolívar sonha com a América hispânica unida num grande projeto continental. No Brasil foi diferente: a dinastia e a monarquia continuaram, embora também tenha havido guerra na Bahia, no Maranhão e no Pará.',
      gancho: 'O continente fica unido?', camera: { ang: -18, alt: 20, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Bolívar', em: [-1, 2, 1], nota: 'Defende a integração política da América hispânica, projeto que não se concretiza plenamente.' }, { t: 'Os patriotas', em: [-4, 1.6, .4], nota: 'Tropas das independências. San Martín é outra liderança central do processo.' }, { t: 'Os realistas', em: [3.8, 1.7, -.2], nota: 'Forças leais à Coroa espanhola. A guerra foi prolongada, ao contrário da ideia de ruptura rápida.' }],
      cena: k => {
        k.em([-1, 0, .8], () => k.cavalo('#efe6d6', { ...RETRATO, cor: '#2f4a7a', calca: '#efe4cb', chapeu: 'tricornio', mao: 'espada', braco: 'alto' }), 0, 1.35); k.marcha(24, [-8, 0, 0], [-1.8, 0, -.4], { ...PATRIOTA, colunas: 4, passo: .5, ate: .8 }); k.haste([-2.4, 0, 1.6], GRAN, 2.6, .9); k.haste([-4.4, 0, 1.8], PRATA, 2.4, .8); for (let i = 0; i < 3; i++) k.em([-4.4 + i, 0, 3], () => k.cavalo(['#5b3d2a', '#33261f', '#8a6a4a'][i], { ...PATRIOTA, mao: 'lanca' }), 0, 1.1);
        k.multidao(20, [4, -.4], [2.4, 2.4], { ...REALISTA, olhar: [-2, .4] }); k.haste([4.8, 0, 1.2], ESPANHA, 2.6, .9); k.canhao([2.6, 0, 1.6], -Math.PI / 2 - .4, 1.2); k.explosao([1.2, 0, -1.8], .6, 0); k.explosao([-3.4, 0, -2], .5, .5); k.rebanho(4, [5, 3.4], .8, 'lhama'); k.pedras(12, [.6, 3.4], 3);
      },
    },
    {
      trilho: 'Fragmentação', quando: 'Primeiras décadas do século XIX', onde: 'América hispânica', titulo: ['Um sonho,', 'muitas repúblicas'], luz: 'tarde', chao: 'mapa',
      texto: 'A Espanha sai, e o território se parte. Elites regionais preferem mandar em unidades menores, que conseguem controlar, a se submeter a um governo continental. O projeto de Bolívar perde para as rivalidades locais. Compare com o Brasil, que atravessou o mesmo período mantendo a unidade sob uma monarquia.',
      gancho: 'E mais ao norte?', camera: { ang: 4, alt: 48, dist: 16, alvo: [-.2, .2, 0] },
      rotulos: [{ t: 'Repúblicas', em: [-1.4, 1.5, .8], nota: 'Muitas unidades independentes, moldadas por rivalidades entre elites locais.' }, { t: 'Brasil', em: [1.4, 1.5, .2], nota: 'Mantém unidade e monarquia, com continuidade dinástica. Também houve guerras provinciais.' }, { t: 'México', em: [-3.6, 1.5, -2.6], nota: 'A América hispânica do Norte também se torna independente e segue rumo próprio.' }],
      cena: k => {
        k.mapa({ oeste: -116, leste: -30, sul: -52, norte: 32, largura: 10.5, terra: '#c9b788', destaque: [{ paises: ['Brazil'], cor: '#5f9a5a', alto: .2 }, { paises: ['Mexico'], cor: '#c98a4a', alto: .3 }, { paises: ['Colombia'], cor: '#e0b040', alto: .34 }, { paises: ['Venezuela'], cor: '#b8604a', alto: .26 }, { paises: ['Ecuador'], cor: '#8a6aa8', alto: .4 }, { paises: ['Peru'], cor: '#d07a5a', alto: .28 }, { paises: ['Bolivia'], cor: '#6b8a4a', alto: .36 }, { paises: ['Chile'], cor: '#a8433a', alto: .3 }, { paises: ['Argentina'], cor: '#4f94cc', alto: .26 }, { paises: ['Paraguay'], cor: '#c9a0a4', alto: .38 }, { paises: ['Uruguay'], cor: '#5f8fa8', alto: .34 }] });
        for (const [lo, la, c] of [[-74, 4, GRAN], [-66, 7.5, GRAN], [-76, -9, ['#a8332c', '#efe6d2', '#a8332c']], [-65, -34, PRATA], [-71, -30, ['#efe6d2', '#a8332c']], [-102, 24, ['#3f8a5c', '#efe6d2', '#a8332c']], [-64, -17, ['#a8332c', '#e3b83a', '#3f8a5c']]] as const) { const p = k.geo(lo, la); k.em([p[0], .3, p[2]], () => { k.haste([.12, 0, 0], c, .95, .36); k.pessoa([-.12, 0, 0], { ...PATRIOTA, esc: .85 }); }); } const b = k.geo(-47, -13); k.em([b[0], .2, b[2]], () => { k.trono([0, 0, 0], 0, .75, '#3f8a5c'); k.pessoa([.6, 0, .1], { ...RETRATO, cor: '#2f5a44', calca: '#efe4cb', chapeu: 'coroa', esc: 1.1 }); });
      },
    },
    {
      trilho: 'Rumo ao Oeste', quando: '1803–1848', onde: 'Estados Unidos', titulo: ['A terra', 'tinha dono'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento', 'trem', 'multidao'],
      texto: 'Os Estados Unidos crescem para o oeste com uma ideia: o Destino Manifesto, a missão de ocupar o continente. Compram a Louisiana da França em 1803, anexam o Texas em 1845 e tomam vastas terras do México na guerra de 1846 a 1848. O avanço desloca, com violência, povos indígenas de seus territórios ancestrais.',
      gancho: 'O país cabe nele mesmo?', camera: { ang: 16, alt: 21, dist: 16, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Os colonos', em: [-2.4, 1.8, 1.8], nota: 'Avançam apoiados na crença de uma missão providencial. É ideologia, e não fato natural.' }, { t: 'Os expulsos', em: [3.8, 1.4, 1.4], nota: 'Povos indígenas são deslocados à força. A expansão custou território e vidas.' }, { t: 'A ferrovia', em: [-1, 1.6, -2], nota: 'Povoamento e integração do território acompanham a expansão ao longo do século.' }],
      cena: k => {
        k.trilhos([-9, -2.4], [9, -2.4]); k.percurso(() => k.trem(3, 1.05, '#33383c', TINTA.madeira), [[-7, 0, -2.4], [6, 0, -2.4]], { laco: 26, balanco: 0 }); for (let i = 0; i < 4; i++) k.percurso(() => { k.em([.9, 0, 0], () => k.cavalo(['#5b3d2a', '#8a6a4a'][i % 2])); k.bloco(TINTA.madeira, [-.5, .3, 0], [1.4, .28, .7]); k.com('pano', () => k.esfera('#efe6d2', [-.5, .62, 0], .5, [1.5, 1, .8], 3)); for (const x of [-1, 0]) for (const z of [-.4, .4]) k.anel(TINTA.madeira, [x, .24, z], .23, .03, [0, 0, 0]); }, [[-7, 0, 1.4], [6, 0, 1.6]], { laco: 48, fase: i * .13 });
        k.tenda([4.6, 0, -.2], 1.3, '#e4d3ae'); k.tenda([5.8, 0, .6], 1.1, '#d8c49a'); k.marcha(9, [2.6, 0, 3], [7, 0, 3.4], { ...NATIVO, saia: '#8a6a4a', mao: 'saco', colunas: 2, passo: .6, ate: 1 }); for (const [x, z] of [[3.4, 1.2], [4.4, 1.6]] as const) k.pessoa([x, 0, z], { ...NATIVO, chapeu: 'cocar', rot: -1.6, esc: 1.25 }); for (const x of [1.4, 2]) k.em([x, 0, .4], () => k.cavalo('#33261f', { ...RETRATO, cor: '#2f4a7a', chapeu: 'palha', mao: 'fuzil' }), 0, 1.05); k.haste([-4.4, 0, 0], EUA, 2.4, .9); k.rebanho(7, [-3.4, 4], 1.3, 'boi'); k.casa([-5.4, 0, -.4], { rustica: true, esc: 1.1, parede: '#8a6a4a' });
      },
    },
    {
      trilho: 'Guerra Civil', quando: '1861–1865', onde: 'Estados Unidos', titulo: ['Casa', 'partida ao meio'], luz: 'guerra', chao: 'lama', fundo: 'devastado', som: ['artilharia', 'tambor', 'fogo'],
      texto: 'O Norte industrial e o Sul agrário e escravista entram em guerra. O conflito, de 1861 a 1865, termina com a abolição da escravidão, a integridade do território e a supremacia do governo federal sobre os estados. É a base sobre a qual virá a industrialização acelerada das décadas seguintes.',
      gancho: 'E a América Latina, também decola?', camera: { ang: -14, alt: 21, dist: 16, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O Norte', em: [-3.8, 2.2, -.8], nota: 'Industrializado. Vence e consolida o poder do governo federal sobre os estados.' }, { t: 'O Sul', em: [3.8, 1.9, -1], nota: 'Agrário e escravista. A economia se apoiava no trabalho de pessoas escravizadas.' }, { t: 'Abolição', em: [-.6, 1.1, 3.4], nota: 'Resultado da guerra. A escravidão acaba nos Estados Unidos com o conflito.' }],
      cena: k => {
        k.fabrica([-4.8, 0, -3.2], { chamines: 3 }); k.multidao(20, [-3.4, .4], [2.2, 2.6], { ...RETRATO, cor: '#2f4a7a', calca: '#5f7a9a', chapeu: 'quepe', mao: 'fuzil', olhar: [3, .4] }); k.haste([-2.2, 0, -1.4], EUA, 2.6, .9); k.canhao([-1.6, 0, 1.6], .1, 1.2); k.multidao(20, [3.4, .2], [2.2, 2.6], { ...RETRATO, cor: '#8f8f88', calca: '#6b6a60', chapeu: 'quepe', mao: 'fuzil', olhar: [-3, .4] }); k.canhao([1.8, 0, .6], Math.PI + .1, 1.2); k.palacio([4.8, 0, -3.4], { w: 3, cor: '#efe6d2' }); k.lavoura('algodao', [2.6, -2.4], 6, 3, .34); k.explosao([0, 0, -.6], .8, 0); k.explosao([.4, 0, -2.6], .6, .5); k.marcha(8, [3.6, 0, 3.2], [-1.4, 0, 3.4], { ...ESCRAVIZADO, braco: 'alto', colunas: 2, passo: .6, ate: .9 }); k.cerca([-.6, 2.4], [2.4, 2.4], false, .5);
      },
    },
    {
      trilho: 'Dependência', quando: 'Século XIX', onde: 'Porto latino-americano', titulo: ['Bandeira nova,', 'dívida nova'], luz: 'dia', chao: 'mar', fundo: 'costa', som: ['mar', 'maquinas', 'trem'],
      texto: 'As repúblicas são livres no papel, mas vivem de exportar café, açúcar, minério e carne. Ferrovias e portos nascem com dinheiro estrangeiro, sobretudo britânico, e ligam a mina ao navio, não cidade a cidade. Sem governador nem soldado estrangeiro, a influência vem por empréstimo e comércio. É o neocolonialismo.',
      gancho: '', camera: { ang: 16, alt: 22, dist: 16, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A ferrovia', em: [-2.4, 1.9, -1], nota: 'Feita para escoar exportações. O traçado mostra para quem a economia trabalha.' }, { t: 'Exportação', em: [.4, 1.4, 1], nota: 'Matérias-primas: café, açúcar, minérios e carne. O padrão colonial continua com nova forma.' }, { t: 'Capital britânico', em: [4, 2.4, 2.4], nota: 'Empréstimos, ferrovias e portos. Domínio econômico sem controle político direto.' }],
      cena: k => {
        k.porto([-.8, -.8], 11, { fundo: 4.6 }); k.em([0, .1, 0], () => { k.trilhos([-6, -1.4], [3.6, -1.4]); k.percurso(() => k.trem(3, .95, '#33383c', '#cdb78e'), [[-5.4, 0, -1.4], [1.4, 0, -1.4]], { ate: .8, balanco: 0 }); k.sacos(12, [.2, .2], .8, '#cdb78e'); k.barris(6, [1.8, .3], .6); k.caixas(6, [-1.6, .4], .6); k.guindaste([2.8, 0, -.4], 1.15); }); for (let i = 0; i < 6; i++) k.vivo(() => k.pessoa([0, 0, 0], { cor: POVO[i % 5], mao: 'saco', chapeu: 'palha', rot: Math.PI / 2 }), (g, t) => { const u = (t * .06 + i / 6) % 1; g.position.set(-1 + u * 4, .1, 1.1); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 12) + .001); });
        k.em([-3.6, .1, .6], () => { k.mesa([0, 0, 0], 1.5, .8, { papeis: 3, h: .5 }); k.moedas([.4, .5, 0], 7); k.pessoa([-.3, 0, -.6], { ...RETRATO, cor: '#2b2726', chapeu: 'cartola', esc: 1.3 }); k.pessoa([.3, 0, .8], { ...RETRATO, cor: '#6b2f3a', chapeu: 'cartola', rot: Math.PI, esc: 1.25 }); }); k.vivo(() => k.vapor(1.7, '#33383c'), (g, t) => { g.position.set(4.6, Math.sin(t * .8) * .05, 2.8); }); k.haste([5.4, 1.2, 2.8], ['#2f3f7a', '#efe6d2', '#a8332c', '#efe6d2', '#2f3f7a'], 1.2, .6); k.rua(5, -4.2, { x: -1 }); k.palmeira([-5.8, 0, -2], 1.9);
      },
    },
  ],
};

export const americaLatinaXX: Narrativa = {
  id: 'summary-historia-america-latina-no-seculo-xx', materia: 'historia', nome: 'Do balcão ao tanque, do tanque às urnas',
  fecho: 'O populismo ampliou direitos em nome de um líder, as ditaduras calaram em nome da ordem, e a democracia voltou devendo respostas. O século mostra que direito conquistado também pode ser retirado.',
  atos: [
    {
      trilho: 'Populismos', quando: 'Décadas de 1930 a 1960', onde: 'Praça latino-americana', titulo: ['Eu falo', 'por vocês'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'tambor'],
      texto: 'Vargas no Brasil, Perón na Argentina, Cárdenas no México: líderes que se dizem voz direta do povo, sobretudo do trabalhador urbano. Ampliam direitos trabalhistas e sociais e mobilizam multidões. Ao mesmo tempo, contornam partidos e instituições. O direito é real, e o vínculo é com a pessoa do líder.',
      gancho: 'E a economia desses governos?', camera: { ang: 14, alt: 20, dist: 15, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O líder', em: [0, 3, -1.8], nota: 'Carisma e contato direto com a massa, enfraquecendo intermediários como os partidos.' }, { t: 'Trabalhadores', em: [-3, 1.4, 1.8], nota: 'Classe urbana que cresce com a industrialização e conquista direitos nesse período.' }, { t: 'O rádio', em: [3.4, 1.9, .2], nota: 'A voz do líder chega à massa. Mobilização e propaganda andam juntas.' }],
      cena: k => {
        k.palacio([0, 0, -3.8], { w: 5.4, cor: '#e8c4b0' }); k.bloco('#efe6d2', [0, 1.3, -2.2], [2.4, .12, 1]); for (const x of [-1, 1]) k.cilindro('#efe6d2', [x, 0, -2], .1, 1.3, .1, 12); k.cerca([-1.15, -1.74], [1.15, -1.74], false, .1); k.pessoa([0, 1.42, -2], { ...RETRATO, cor: '#2f3a52', braco: 'alto', esc: 1.4 }); k.pessoa([.7, 1.42, -2.2], { ...RETRATO, cor: '#5b4a3c', chapeu: 'quepe', esc: 1.2 }); k.microfone([0, 1.42, -1.72], .5);
        k.multidao(46, [0, 1.6], [9, 3], { cores: POVO, chapeu: 'boina', braco: 'alto', olhar: [0, -2] }); k.multidao(8, [-.4, 3.4], [8, .6], { cores: POVO, mao: 'cartaz', olhar: [0, -2] }); k.radio([3.6, 0, -.6], 1.5, -.4); for (const x of [-4, 4.6]) k.poste([x, 0, -1.4], 2.4); k.predio([-5, 0, -4.6], 3.2); k.predio([5.6, 0, -4.8], 3.8); k.cair('papel', 40, 6);
      },
    },
    {
      trilho: 'Desenvolvimentismo', quando: 'Meados do século XX', onde: 'Polo industrial', titulo: ['Fabricar aqui', 'o que vinha de fora'], luz: 'dia', chao: 'grama', fundo: 'fabricas', som: ['maquinas', 'trem'],
      texto: 'A região exportava matéria-prima e comprava produto pronto desde a colônia. O desenvolvimentismo quer quebrar esse ciclo com substituição de importações: indústria acelerada, com o Estado investindo nos setores estratégicos. É uma tentativa de deixar para trás uma dependência muito antiga.',
      gancho: 'O que a Guerra Fria faz com isso?', camera: { ang: -16, alt: 21, dist: 16, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A indústria', em: [-2.6, 2.9, -2], nota: 'Substituir importações: produzir no país o que antes se comprava pronto no exterior.' }, { t: 'O Estado', em: [3.6, 2.2, -1.4], nota: 'Intervém e investe diretamente em setores estratégicos, como energia e indústria de base.' }, { t: 'O velho padrão', em: [3.4, 1.2, 2.6], nota: 'Sacas para exportar: a dependência de matérias-primas vinha do período colonial.' }],
      cena: k => {
        k.fabrica([-3.2, 0, -2.6], { chamines: 4, esc: 1.3 }); k.fabrica([.6, 0, -3.8], { chamines: 2 }); k.guindaste([1.4, 0, -1.2], 1.2); k.palacio([4, 0, -2.4], { w: 2.8, cor: '#e7ddc6' }); k.bloco('#4a4d50', [-1.4, .22, .8], [6.4, .1, .7]); for (let i = 0; i < 6; i++) k.cilindro('#33383c', [-4.2 + i * 1.12, 0, .8], .06, .22); for (let i = 0; i < 5; i++) k.percurso(() => k.carro(['#a8332c', '#3f6c94', '#efe6d2', '#c98a2e', '#5f8a4a'][i], .7), [[-4.4, .32, .8], [1.6, .32, .8]], { laco: 18, fase: i / 5, balanco: 0 }); for (let i = 0; i < 6; i++) k.pessoa([-4 + i * 1.05, 0, 1.6], { cor: '#3f5870', calca: '#3f5870', chapeu: 'boina', mao: i % 2 ? 'martelo' : undefined, rot: Math.PI }); k.engrenagem('#8a9197', [-5.2, 1, .2], .6, .5, 12); k.engrenagem('#c98a2e', [-4.4, .5, .3], .4, -.75, 9); k.sacos(9, [3.6, 2.2], .7, '#cdb78e'); k.pessoa([2.6, 0, 2.4], { cor: '#8a6a4a', chapeu: 'palha', mao: 'saco', rot: 1 }); k.poste([2.6, 0, .4], 2.4); k.poste([-5.6, 0, 1.8], 2.4); k.fios([2.6, 2.3, .4], [-5.6, 2.3, 1.8], 2);
      },
    },
    {
      trilho: 'O medo de Cuba', quando: '1959–1961', onde: 'Caribe', titulo: ['Uma ilha', 'assusta o continente'], luz: 'dia', chao: 'areia', fundo: 'costa', som: ['mar', 'multidao', 'tambor'],
      texto: 'Em 1959, a Revolução Cubana derruba Batista. Só em 1961 o novo governo declara seu caráter socialista e se aproxima da União Soviética. No auge da Guerra Fria, o exemplo entusiasma a esquerda e alarma os Estados Unidos, que passam a apoiar, com política externa e ajuda militar, quem prometa contê-la.',
      gancho: 'Quem promete conter?', camera: { ang: 18, alt: 21, dist: 15.5, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Revolucionários', em: [-1.2, 1.8, .8], nota: 'Derrubam Batista em 1959. A declaração socialista vem depois, em 1961.' }, { t: 'O navio', em: [3.6, 2, 4.4], nota: 'A aproximação com a União Soviética coloca o Caribe no centro da Guerra Fria.' }, { t: 'A cidade em festa', em: [2.6, 1.8, -.4], nota: 'O exemplo inspira movimentos de esquerda em toda a região e provoca reação.' }],
      cena: k => {
        k.agua([.6, .03, 5.4], 16, 3); k.rua(6, -3, {}); for (const x of [-5.2, -2.4, 3.4, 5.6]) k.palmeira([x, 0, -1.4], 2); k.percurso(() => { k.caminhao('#5a6b4a', TINTA.madeira); for (let i = 0; i < 4; i++) k.pessoa([-.9 + i * .28, .62, (i % 2) * .3 - .15], { ...RETRATO, cor: '#5b6b45', calca: '#4a5a3a', chapeu: 'boina', barba: true, mao: 'fuzil', braco: 'alto', rot: Math.PI / 2, esc: .95 }); }, [[-6, 0, 1], [-.4, 0, 1]], { ate: .6, balanco: .02 }); k.marcha(12, [-7.6, 0, 2.2], [-1.4, 0, 2.2], { cor: '#5b6b45', calca: '#4a5a3a', chapeu: 'boina', mao: 'fuzil', colunas: 2, passo: .55, ate: .75 }); k.haste([1.2, 0, -.6], ['#2f4f8a', '#efe6d2', '#2f4f8a', '#efe6d2', '#2f4f8a'], 2.8, 1); k.multidao(26, [2.8, 1], [4.4, 2.4], { cores: ['#efe6d2', '#c98a2e', '#a8433a', '#3f8a7a'], braco: 'alto', olhar: [-3, 1.4] }); k.vivo(() => k.vapor(1.2, '#33383c'), (g, t) => { g.position.set(3.4, Math.sin(t * .8) * .04, 5.2); }); k.cair('papel', 26, 5); k.em([4.8, 0, 2.2], () => k.carro('#3f8a9a', .9), .4);
      },
    },
    {
      trilho: 'Ditaduras', quando: '1964–1990', onde: 'Capital sul-americana', titulo: ['O tanque', 'na porta do palácio'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['maquinas', 'vento', 'chuva'],
      texto: 'Brasil em 1964, Chile, Uruguai, Argentina: militares tomam o poder em vários países. Prisões arbitrárias, tortura, desaparecimentos forçados e censura viram método. Pela Operação Condor, os serviços de inteligência das ditaduras sul-americanas se aliam em segredo para perseguir opositores até fora do país deles.',
      gancho: 'E como se sai disso?', camera: { ang: -14, alt: 20, dist: 15, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O golpe', em: [-1.4, 1.6, 1], nota: 'Brasil (1964–1985), Chile (1973–1990), Uruguai (1973–1985) e Argentina (1976–1983).' }, { t: 'Censura', em: [3.6, 1.8, .4], nota: 'Imprensa e cultura controladas. Opositores são presos, torturados e desaparecem.' }, { t: 'Operação Condor', em: [2.4, 2.6, -2], nota: 'Aliança secreta entre ditaduras para perseguir opositores além das fronteiras.' }],
      cena: k => {
        k.cair('chuva', 70, 6); k.palacio([-.4, 0, -3.4], { w: 5, cor: '#c9c2b4', cupula: true, luz: true }); for (const [x, z] of [[-2.2, .6], [.4, .9]] as const) k.em([x, 0, z], () => k.tanque(1.15), -Math.PI / 2 + .2); k.percurso(() => k.caminhao('#4a5a44', '#4a4a3c'), [[-7, 0, 2.8], [-1.6, 0, 2.8]], { ate: .6, balanco: .01 }); for (let i = 0; i < 9; i++) k.pessoa([-3 + i * .65, 0, -1.4], { cor: '#4f5a44', calca: '#4f5a44', chapeu: 'capacete', mao: 'fuzil', farda: true });
        k.em([3.6, 0, .6], () => { k.mesa([0, 0, -.2], 1.5, .8, { papeis: 4, h: .5 }); k.pessoa([0, 0, -.8], { ...RETRATO, cor: '#4f5a44', chapeu: 'quepe', esc: 1.25 }); for (let i = 0; i < 4; i++) { k.bloco('#efe6d2', [-.55 + i * .36, .505, -.1], [.28, .012, .36]); k.bloco('#17130f', [-.55 + i * .36, .519, -.1 + (i % 2) * .08], [.24, .008, .1]); } }); k.percurso(() => k.carro('#1b1c1f', 1), [[7, 0, 2.6], [2.4, 0, 2.6]], { ate: .5, balanco: 0 }); for (const s of [0, 1]) k.pessoa([1.4 + s * .9, 0, 3.4], { ...RETRATO, cor: '#2b2726', chapeu: 'boina', rot: s ? -1.4 : 1.4, esc: 1.2 }); k.pessoa([1.85, 0, 3.4], { cor: '#8a4a3c', rot: Math.PI, esc: 1.15 }); k.haste([2.4, 0, -2.2], ['#4a4d50', '#2b2726'], 2.6, .8); for (const x of [-4.4, 4.8]) k.lampiao([x, 0, -.4], 2); k.predio([-5.4, 0, -4], 3.6); k.predio([5.4, 0, -4.2], 4.2);
      },
    },
    {
      trilho: 'A volta às urnas', quando: 'Década de 1980', onde: 'Brasil e Argentina', titulo: ['Um país negocia,', 'outro desaba'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'tambor'],
      texto: 'No Brasil, a transição é negociada e lenta, conduzida em parte pelos próprios militares: eleição direta para presidente, só em 1989. Na Argentina, a junta cai de forma mais abrupta, desmoralizada pela derrota para o Reino Unido na Guerra das Malvinas, em 1982. Mesmo destino, caminhos muito diferentes.',
      gancho: 'O que a democracia herda?', camera: { ang: 14, alt: 21, dist: 15.5, alvo: [0, .9, .1] },
      rotulos: [{ t: 'Brasil', em: [-3, 1.9, .4], nota: 'Transição gradual e controlada. O voto direto para presidente volta em 1989.' }, { t: 'Argentina', em: [3.4, 1.9, .4], nota: 'Colapso mais abrupto, precipitado pela derrota nas Malvinas em 1982.' }, { t: 'O voto', em: [0, 1.4, 1.6], nota: 'Eleições e instituições voltam, com marcas do regime anterior ainda por resolver.' }],
      cena: k => {
        k.multidao(28, [-3.2, 1.2], [3.8, 3], { cores: ['#e3b83a', '#3f8a5c', '#efe6d2', '#3f5870'], braco: 'alto', olhar: [0, 0] }); k.multidao(5, [-3.2, 2.8], [3, .6], { mao: 'cartaz', cor: '#e3b83a', olhar: [0, 6] }); k.haste([-4.2, 0, -.6], ['#3f8a5c', '#e3b83a', '#3f8a5c'], 2.8, 1); k.multidao(28, [3.4, 1.2], [3.8, 3], { cores: ['#8fb8d8', '#efe6d2', '#5b4a3c', '#3f5870'], braco: 'alto', olhar: [0, 0] }); k.haste([4.4, 0, -.6], PRATA, 2.8, 1); k.palanque([0, 0, -1.2], 2.6, TINTA.madeiraClara, '#efe6d2'); for (const x of [-.8, 0, .8]) k.pessoa([x, .42, -1.2], { ...RETRATO, cor: x ? '#3f5870' : '#7a2b33', braco: 'alto', esc: 1.3 }); k.microfone([0, .42, -.85], .7);
        k.mesa([0, 0, 1.2], 1.3, .7, { h: .45 }); k.urna([0, .45, 1.2], .5, '#efe6d2'); for (let i = 0; i < 5; i++) k.pessoa([0, 0, 2 + i * .5], { cor: POVO[i], saia: i % 2 ? '#5b4a3c' : undefined, rot: Math.PI }); k.predio([-5.2, 0, -4], 3.8); k.predio([-2.6, 0, -4.6], 4.6); k.predio([2.4, 0, -4.4], 3.6); k.predio([5, 0, -4.2], 4.4); k.cair('papel', 50, 6);
      },
    },
    {
      trilho: 'A herança', quando: 'Anos 1980 e 1990', onde: 'América Latina', titulo: ['Memória aberta,', 'preço subindo'], luz: 'inverno', chao: 'cidade', fundo: 'casario', som: ['multidao', 'vento', 'sino'],
      texto: 'A democracia volta com contas a acertar. O que fazer com os crimes das ditaduras? Alguns países aprovam anistias amplas; outros abrem processos contra responsáveis por violações. Ao mesmo tempo, vêm dívida externa e hiperinflação. Governos de orientações diferentes se alternam, e a disputa segue pelo voto.',
      gancho: '', camera: { ang: -16, alt: 20, dist: 14.5, alvo: [0, .9, .1] },
      rotulos: [{ t: 'Quem procura', em: [-2.8, 1.8, 1.2], nota: 'Famílias cobram respostas sobre desaparecidos. É o centro da justiça de transição.' }, { t: 'O tribunal', em: [-.6, 2.7, -2.4], nota: 'Respostas variaram: anistias amplas em uns países, processos judiciais em outros.' }, { t: 'Hiperinflação', em: [3.4, 1.8, 1.2], nota: 'Vários países sofrem nos anos 1980 e 1990, junto com a crise da dívida externa.' }],
      cena: k => {
        k.templo([-.8, 0, -3.4], { esc: 1.5 }); k.balanca([1.6, 0, -1.6], .1, 1.1); for (let i = 0; i < 9; i++) { const a = i * .698; k.vivo(() => k.pessoa([0, 0, 0], { cor: '#5b5663', saia: '#3f3a48', chapeu: 'lenco', mao: 'cartaz', esc: 1.15 }), (g, t) => { const b = a + t * .12; g.position.set(-2.8 + Math.sin(b) * 1.5, 0, 1.2 + Math.cos(b) * 1.2); g.rotation.y = b + Math.PI / 2; }); } k.obelisco([-2.8, 0, 1.2], 1.7, '#d8cdb4'); k.velas(6, [-2.8, .02, 1.2], .5);
        k.em([3.4, 0, .4], () => { k.mercado(2, [0, 0], { cargas: ['fruta', 'grao'], passo: 1.7 }); k.colunas(['#d9a441', '#d58a3a', '#c9653a', '#a8332c'], [.5, .95, 1.6, 2.6], [-.1, -2], .6, .1); }); for (let i = 0; i < 7; i++) k.pessoa([2.2 + (i % 4) * .7, 0, 1.6 + Math.floor(i / 4) * .6], { cor: POVO[i % 5], saia: i % 3 === 0 ? '#5b4a3c' : undefined, mao: i % 2 ? 'saco' : undefined, rot: Math.PI }); k.passantes(6, [0, 3.6], [9, .7], { cores: POVO }); k.lampiao([.6, 0, .4], 1.9); k.rua(3, -3.6, { x: 5 });
      },
    },
  ],
};
