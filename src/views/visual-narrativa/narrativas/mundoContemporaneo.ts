import type { Narrativa } from '../tipos';
import { TINTA, trecho } from '../kit';

export const primeiraGuerra: Narrativa = {
  id: 'summary-historia-primeira-guerra-mundial-1914-1918', materia: 'historia', nome: 'A guerra que ninguém conseguiu parar',
  fecho: 'As alianças abriram o caminho, mas foram decisões de governo que transformaram Sarajevo em guerra continental. A paz de Versalhes encerrou um conflito e deixou aberto o ressentimento.',
  atos: [
    {
      trilho: 'Alianças', quando: 'Antes de 1914', onde: 'Europa', titulo: ['Um continente', 'em duas metades'], luz: 'tarde', chao: 'mapa',
      texto: 'De um lado, a Tríplice Aliança: Alemanha, Áustria-Hungria e Itália. Do outro, a Entente: França, Reino Unido e Rússia. Disputam colônias, mercados e quem tem a maior marinha. A aliança não obriga ninguém a lutar, mas torna mais fácil que uma briga local vire guerra de todos.',
      gancho: 'Falta só uma faísca', camera: { ang: 0, alt: 50, dist: 16, alvo: [0, 0, .6] },
      rotulos: [{ t: 'Tríplice Aliança', nota: 'Alemanha, Áustria-Hungria e Itália prometiam apoio mútuo. Um ataque a um arrastava os outros.', em: [.2, .9, .4] }, { t: 'Entente', nota: 'França, Reino Unido e Rússia formavam o outro lado. A Alemanha se via cercada a oeste e a leste.', em: [-3.3, .9, .6] }, { t: 'Rússia', nota: 'Mobilizar um exército deste tamanho levava tempo, e cada dia de espera pressionava os governos a decidir antes.', em: [4.4, .9, -1.6] }],
      cena: k => {
        k.mapa({ oeste: -12, leste: 45, sul: 35, norte: 62, destaque: [{ paises: ['Germany', 'Austria', 'Hungary', 'Italy', 'Czechia', 'Slovakia', 'Slovenia', 'Croatia', 'Bosnia and Herz.'], cor: '#a8433a', alto: .34 }, { paises: ['France', 'United Kingdom', 'Ireland', 'Russia', 'Ukraine', 'Belarus', 'Lithuania', 'Latvia', 'Estonia', 'Finland', 'Moldova'], cor: '#3f6c94', alto: .34 }] });
        const [ax, , az] = k.geo(10, 52), [fx, , fz] = k.geo(2, 47), [rx, , rz] = k.geo(37, 55);
        k.em([ax, .34, az], () => k.multidao(5, [0, 0], [1, .5], { cor: '#5b5f57', chapeu: 'capacete', mao: 'fuzil', esc: .8 })); k.em([fx, .34, fz], () => k.multidao(4, [0, 0], [.8, .5], { cor: '#3f5f8c', chapeu: 'quepe', mao: 'fuzil', esc: .8 })); k.em([rx, .34, rz], () => k.multidao(6, [0, 0], [1.4, .7], { cor: '#7b7350', chapeu: 'quepe', mao: 'fuzil', esc: .8 }));
        const n = k.geo(3, 56.5); k.percurso(() => k.encouracado(.42), [[n[0] - 1, .02, n[2] - .6], [n[0], .02, n[2]], [n[0] + .5, .02, n[2] - .9]], { ate: 1, balanco: .02 });
      },
    },
    {
      trilho: 'Sarajevo', quando: 'Junho de 1914', onde: 'Sarajevo', titulo: ['O tiro', 'na esquina'], luz: 'dia', chao: 'cidade', som: ['multidao', 'sino'],
      texto: 'O carro do arquiduque Francisco Ferdinando, herdeiro austríaco, atravessa Sarajevo. Um nacionalista sérvio atira. É o estopim, e não a causa inteira: a crise de julho só vira guerra porque governos mobilizam exércitos e escolhem não recuar. A Itália, aliada no papel, fica neutra e em 1915 entra do outro lado.',
      gancho: 'As tropas marcham para o oeste', camera: { ang: 32, alt: 22, dist: 14.5, alvo: [0, .7, .6] },
      rotulos: [{ t: 'Francisco Ferdinando', nota: 'Herdeiro do trono austro-húngaro. Sua morte foi o estopim, não a causa única da guerra.', em: [.6, 1.5, 1] }, { t: 'O atirador', nota: 'Um nacionalista sérvio. O tiro dá à Áustria-Hungria o pretexto para o ultimato à Sérvia.', em: [2.4, 1.5, 2.6] }],
      cena: k => {
        k.bloco('#a79a84', [0, .005, 1], [13, .02, 1.7]); k.bloco('#a79a84', [3.4, .006, 0], [1.6, .02, 12]);
        for (let i = 0; i < 5; i++) k.predio([-5 + i * 1.65, 0, -1.2 - (i % 2) * .2], 1.7 + (i % 3) * .5, { w: 1.3, cor: ['#d9c09a', '#c9a583', '#e3d3b2'][i % 3] }); k.predio([5.3, 0, -1.4], 2.3, { w: 1.4, cor: '#cfae88' }); k.igreja([-4.6, 0, -3.6], .9);
        k.percurso(() => { k.carroAberto('#3a4038'); k.pessoa([-.5, .4, .17], { cor: '#5e7fa8', pele: '#e0b08a', chapeu: 'quepe', sentada: true, rot: Math.PI / 2 }); k.pessoa([-.5, .4, -.17], { cor: '#f2ead8', pele: '#e0b08a', saia: '#f2ead8', chapeu: 'palha', sentada: true, rot: Math.PI / 2 }); k.pessoa([.12, .36, .17], { cor: '#2f3338', pele: '#e0b08a', chapeu: 'quepe', sentada: true, rot: Math.PI / 2 }); }, [[-5.6, .02, 1], [.7, .02, 1]], { ate: .5 });
        k.multidao(12, [-2.6, 2.5], [5.4, .7], { cores: ['#6d5a49', '#8a6f55', '#50616d'], chapeu: 'cartola', olhar: [0, 1] });
        k.pessoa([2.4, 0, 2.5], { cor: '#3a3634', pele: '#e0b08a', braco: 'alto', rot: -2.4, chapeu: 'boina' });
        k.vivo(() => { k.luzinha('#ffd27a', [0, 0, 0], .22); }, (g, _t, p) => { const u = Math.sin(trecho(p, .56, .68) * Math.PI); g.position.set(2.15, .72, 2.25); g.scale.setScalar(Math.max(.001, u)); g.visible = u > .01; });
        k.haste([-6, 0, .1], ['#c0392b', '#f4efe2', '#c0392b'], 1.9);
      },
    },
    {
      trilho: 'Trincheiras', quando: '1914–1918', onde: 'Frente Ocidental', titulo: ['A guerra', 'que não anda'], luz: 'guerra', chao: 'lama',
      texto: 'Nos primeiros meses a frente para. Os exércitos cavam, e entre as duas linhas sobra a terra de ninguém: arame farpado, lama e metralhadora. Atacar correndo, como antes, custa milhares de vidas por poucos metros. O impasse dura anos.',
      gancho: 'Cada lado busca a arma que rompa o impasse', camera: { ang: 58, alt: 20, dist: 14, alvo: [0, .5, 0] },
      rotulos: [{ t: 'Terra de ninguém', nota: 'A faixa entre as linhas. Atravessá-la sob metralhadora custava milhares de vidas por poucos metros.', em: [0, 1.4, 0] }, { t: 'Trincheira', nota: 'Lama, frio e espera. A defesa era mais forte que o ataque, e por isso a frente quase não se movia.', em: [-2.4, 1, 3.2] }, { t: 'Linha inimiga', nota: 'Do outro lado, a mesma lama e a mesma espera. Quem saía para atacar ficava exposto no meio do caminho.', em: [-2.4, 1, -3.2] }],
      cena: k => {
        for (const s of [-1, 1]) { k.trincheira(s * 3.2, 10); for (let i = 0; i < 9; i++) k.pessoa([-4.2 + i * 1.05, -.12, s * 3.15], { cor: s > 0 ? '#5b6f86' : '#6b6a55', chapeu: 'capacete', mao: 'fuzil', rot: s > 0 ? Math.PI : 0 }); k.cerca([-5, s * 1.9], [5, s * 1.9]); k.cerca([-4.6, s * 1.6], [4.8, s * 1.7], true, .45); }
        for (let i = 0; i < 7; i++) k.cilindro('#4a3b2c', [k.sorte(-4.4, 4.4), .006, k.sorte(-1.1, 1.1)], k.sorte(.3, .6), .015, k.sorte(.3, .5), 9);
        for (const [x, z] of [[-3.4, .2], [2.4, -.5], [4.6, .6]] as const) { k.viga('#4a3a2c', [x, 0, z], [x + .1, 1.4, z], .07, 5, .03); k.viga('#4a3a2c', [x + .06, .9, z], [x + .4, 1.25, z + .1], .03, 4, .01); }
        k.explosao([-1.6, .1, .3], .8, 0); k.explosao([2.9, .1, -.2], .7, .4); k.explosao([.6, .1, .8], .6, .72); k.foco = { em: [0, 1.2, 0], forca: 6, cor: '#ff8c42' };
        k.fumaca([-3, .1, -.6], '#8a7f70', 1.4, 5); k.fumaca([3.6, .1, .8], '#7d7365', 1.2, 5);
      },
    },
    {
      trilho: 'Verdun e Somme', quando: '1916', onde: 'Verdun e Somme', titulo: ['A indústria', 'chega ao front'], luz: 'guerra', chao: 'lama',
      texto: 'Artilharia pesada, gás venenoso, depois tanques e aviões de combate: a fábrica passa a produzir morte em série. Só em 1916, Verdun e Somme deixam centenas de milhares de mortos cada uma, quase sem mudar a linha no mapa. A tecnologia mudou a guerra mais depressa que os generais.',
      gancho: 'Quem paga a conta em 1919?', camera: { ang: -30, alt: 21, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Gás venenoso', nota: 'A química da indústria usada como arma. A guerra passa a depender do que as fábricas conseguem produzir.', em: [-3.4, 1.5, -1] }, { t: 'Tanque', nota: 'Uma tentativa de atravessar arame e trincheira. A máquina entra em cena para romper o impasse.', em: [.4, 1.6, 1.4] }, { t: 'Artilharia', nota: 'Canhões produzidos em série bombardeavam por dias. O solo revirado é o retrato da guerra total.', em: [4.3, 1.2, 2.6] }],
      cena: k => {
        for (let i = 0; i < 2; i++) k.percurso(() => k.tanque(1.35), [[4 + i * 1.2, .02, 1.3 - i * 1.9], [-.2 + i * 1.3, .02, 1.3 - i * 1.9]], { ate: .95 });
        for (let i = 0; i < 3; i++) k.canhao([4.4 + (i % 2) * .5, 0, 2.6 + i * .8], -Math.PI / 2, 1.5);
        for (let i = 0; i < 9; i++) k.vivo(() => k.esfera('#b9b85a', [0, 0, 0], .62, [1.4, .55, 1]), (g, t) => { g.position.set(-5 + (i % 3) * 1.2 + Math.sin(t * .5 + i) * .25, .3 + (i % 2) * .2, -2.4 + Math.floor(i / 3) * 1.2); g.scale.setScalar(.85 + .2 * Math.sin(t * .8 + i * 2)); });
        k.percurso(() => k.aviao(.8, '#8c4a3a', true), [[-6, 4, -3], [0, 3.3, -1.4], [6, 4.2, -3]], { laco: 9 }); k.percurso(() => k.aviao(.8, '#6f7d8a', true), [[6, 4.6, -4], [0, 4, -2.4], [-6, 4.7, -3.6]], { laco: 11, fase: .3 });
        k.trincheira(-3.6, 8); for (let i = 0; i < 6; i++) k.cilindro('#4a3b2c', [k.sorte(-3, 3), .006, k.sorte(-2, 3)], k.sorte(.3, .7), .015, .4, 9);
        k.explosao([-1.8, .1, -.4], .9, .15); k.explosao([-3.4, .1, 2.2], .8, .6); k.foco = { em: [-1.8, 1.2, 0], forca: 6, cor: '#ff8c42' };
        // Cruzes ao fundo: o saldo aparece antes da próxima cena.
        for (let i = 0; i < 24; i++) k.em([-3.4 + (i % 8) * .5, 0, 3.6 + Math.floor(i / 8) * .6], () => { k.bloco('#e6dcc6', [0, 0, 0], [.05, .42, .04]); k.bloco('#e6dcc6', [0, .26, 0], [.22, .05, .04]); });
      },
    },
    {
      trilho: 'Versalhes', quando: '1919', onde: 'Versalhes', titulo: ['A paz que', 'guarda rancor'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: 'Na mesa, o Tratado de Versalhes. O artigo 231 responsabiliza a Alemanha e seus aliados pelos danos; vêm as reparações, a perda de territórios e o limite ao exército. Os impérios Austro-Húngaro, Otomano e Russo já não existem, e novos países ocupam o mapa. A assinatura fecha a guerra e deixa um ressentimento que o nazismo saberá usar.',
      gancho: '', camera: { ang: 16, alt: 24, dist: 14.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Vencedores', nota: 'As potências vencedoras definem os termos. A Alemanha não participa da negociação.', em: [-1.6, 1.8, -1.2] }, { t: 'Alemanha assina', nota: 'O artigo 231 atribui a responsabilidade à Alemanha e a seus aliados. Muitos alemães leem isso como humilhação.', em: [.9, 1.6, 1.6] }, { t: 'Impérios que caem', nota: 'Austro-Húngaro, Otomano e Russo deixam de existir, e novos países surgem no lugar deles.', em: [3.8, 2.4, -.4] }],
      cena: k => {
        k.mesa([0, 0, 0], 4.4, 1.2, { pano: '#5e2a2e', papeis: 5, h: .5 }); for (let i = 0; i < 6; i++) k.pessoa([-2 + i * .8, 0, -1.1], { cor: ['#2f3338', '#3d3a4a', '#4a3f38'][i % 3], chapeu: i % 2 ? undefined : 'cartola', rot: 0 });
        k.pessoa([.9, 0, 1.2], { cor: '#5b5f57', rot: Math.PI }); k.pessoa([1.5, 0, 1.3], { cor: '#4c5049', rot: Math.PI });
        ['#c9a43c', '#a8433a', '#6b7f5a'].forEach((c, i) => { k.bloco('#a79c88', [3.7, 0, -1.6 + i * 1.3], [.8, .4, .8]); k.tombar(() => { k.cilindro(TINTA.marmore, [0, 0, 0], .16, 1.3, .13, 10); k.em([0, 1.3, 0], () => k.cilindro(c, [0, 0, 0], .16, .16, .22, 8)); }, [3.7, .4, -1.6 + i * 1.3], .35 + i * .14, .62 + i * .14, 0, 84); });
        k.placa('Art. 231', [-3.9, .9, 1.2], { w: 1.5, h: .6, pes: true, rot: .4 }); k.moedas([-3.6, 0, 2.4], 9); k.moedas([-3.1, 0, 2.7], 6); k.moedas([-4.1, 0, 2.7], 4);
      },
    },
  ],
};

export const guerraFria: Narrativa = {
  id: 'summary-historia-guerra-fria', materia: 'historia', nome: 'Dois gigantes que nunca se tocam',
  fecho: 'As duas superpotências nunca lutaram diretamente entre si: com armas capazes de destruir os dois lados, disputaram influência em terceiros países, no espaço e na propaganda.',
  atos: [
    {
      trilho: 'Dois blocos', quando: 'A partir de 1947', onde: 'Europa', titulo: ['A Europa', 'escolhe um lado'], luz: 'tarde', chao: 'mapa',
      texto: 'A guerra mundial acabou e sobraram dois modelos de mundo: o capitalismo liberal dos Estados Unidos e o socialismo de Estado da União Soviética. A Otan nasce em 1949. Em 1955, a Alemanha Ocidental entra nela e a resposta vem no mesmo ano: o Pacto de Varsóvia. Washington chama sua política de contenção: impedir que o outro avance.',
      gancho: 'A fronteira passa no meio de uma cidade', camera: { ang: 0, alt: 48, dist: 15.5, alvo: [0, 0, .5] },
      rotulos: [{ t: 'Otan', nota: 'Aliança militar de 1949: Estados Unidos e países ocidentais se comprometem a defender uns aos outros.', em: [-3, 1.2, .2] }, { t: 'Pacto de Varsóvia', nota: 'A resposta soviética, de 1955, depois da entrada da Alemanha Ocidental na Otan.', em: [2.6, 1.2, -.4] }, { t: 'Alemanha dividida', nota: 'O país derrotado vira a fronteira entre os dois sistemas, com uma metade em cada bloco.', em: [-1.6, .8, -.2] }],
      cena: k => {
        k.mapa({ oeste: -12, leste: 45, sul: 35, norte: 62, destaque: [{ paises: ['France', 'United Kingdom', 'Belgium', 'Netherlands', 'Luxembourg', 'Italy', 'Portugal', 'Norway', 'Denmark', 'Iceland', 'Turkey', 'Greece'], cor: '#3f6c94', alto: .3 }, { paises: ['Russia', 'Poland', 'Czechia', 'Slovakia', 'Hungary', 'Romania', 'Bulgaria', 'Ukraine', 'Belarus', 'Lithuania', 'Latvia', 'Estonia', 'Moldova', 'Albania'], cor: '#a8332c', alto: .3 }] });
        const o = k.geo(9, 51.4), l = k.geo(12.6, 52); k.cilindro('#3f6c94', [o[0], .1, o[2]], .42, .26, .42, 7); k.cilindro('#a8332c', [l[0], .1, l[2]], .24, .26, .24, 7);
        k.surgir(() => { const pts = [[12.6, 55.2], [11, 53.2], [11.2, 50.6], [13, 48.8], [16.5, 47.6], [15.4, 45.6]] as const; for (let i = 0; i < pts.length - 1; i++) { const a = k.geo(pts[i][0], pts[i][1]), b = k.geo(pts[i + 1][0], pts[i + 1][1]); k.viga('#4a4440', [a[0], .45, a[2]], [b[0], .45, b[2]], .06, 5); k.cilindro('#4a4440', [a[0], .1, a[2]], .05, .55, .05, 5); } }, .2, .6);
        const f = k.geo(2.5, 47), r = k.geo(37, 55); k.haste([f[0], .3, f[2]], ['#3f6c94', '#f7f3ea', '#3f6c94'], 1.3, .6); k.haste([r[0], .3, r[2]], ['#a8332c'], 1.3, .6);
      },
    },
    {
      trilho: 'Muro', quando: '1961', onde: 'Berlim', titulo: ['Uma cidade', 'cortada ao meio'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['vento', 'multidao'],
      texto: 'Bloco sobre bloco, o muro sobe. De um lado, o setor ocidental, capitalista; do outro, o oriental, socialista. Famílias, ruas e janelas ficam separadas pela mesma parede. A divisão do mundo, que era política e abstrata, agora pode ser tocada com a mão.',
      gancho: 'E no resto do mundo, a guerra é quente', camera: { ang: 38, alt: 24, dist: 15, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Setor ocidental', nota: 'O lado capitalista de Berlim, encravado dentro da Alemanha Oriental. Repare em quem acena para o outro lado.', em: [-4, 3.1, .4] }, { t: 'Setor oriental', nota: 'O lado socialista. Torres e cercas ficam voltadas para impedir a saída da própria população.', em: [4, 3.1, -.6] }],
      cena: k => {
        for (let i = 0; i < 12; i++) k.em([0, 0, -5.5 + i], () => k.surgir(() => { k.bloco('#b9b3a6', [0, 0, 0], [.22, 1.25, .97]); k.viga('#a59f92', [0, 1.3, -.49], [0, 1.3, .49], .13, 8); }, i * .055, .2 + i * .055));
        for (let i = 0; i < 4; i++) { k.predio([-4.6, 0, -4 + i * 2.1], 2 + (i % 2) * .7, { w: 1.3, d: 1.1, luz: true, cor: '#cdb99a', rot: Math.PI / 2 }); k.predio([4.6, 0, -4 + i * 2.1], 2.2, { w: 1.3, d: 1.1, luz: i % 2 === 0, cor: '#a7a399', rot: -Math.PI / 2 }); }
        k.cerca([1.5, -5.4], [1.5, 5.4], true, .7); k.com('reboco', () => k.torre([2.3, 0, -1.6], 2.1, .26, '#8d8a80', '#5b5f61')); k.com('reboco', () => k.torre([2.3, 0, 3.2], 2.1, .26, '#8d8a80', '#5b5f61'));
        for (const z of [-1.6, 3.2]) k.luzinha('#ffe9a0', [2.05, 2, z], .12);
        k.multidao(6, [-1.7, 1], [1, 3.6], { cores: ['#5b4a3c', '#7a5a4a', '#3f5870'], olhar: [3, 1], braco: 'alto' }); k.multidao(5, [3.1, 1], [.6, 4], { cores: ['#6b6456', '#54585c'], olhar: [-3, 1] }); for (const z of [-3, .2]) k.pessoa([1, 0, z], { cor: '#6d7258', chapeu: 'capacete', mao: 'fuzil', rot: -Math.PI / 2 });
        k.foco = { em: [2, 2.2, .8], forca: 8, cor: '#ffe2a0' };
      },
    },
    {
      trilho: 'Por procuração', quando: '1950–1975', onde: 'Coreia e Vietnã', titulo: ['Quem luta', 'são os outros'], luz: 'guerra', chao: 'mata',
      texto: 'As superpotências evitam trocar tiros entre si, porque isso poderia virar guerra nuclear. Então o choque acontece na casa dos outros: Coreia, de 1950 a 1953, e Vietnã, de 1955 a 1975. Cada uma financia e arma um lado. É guerra por procuração.',
      gancho: 'Quando a guerra não cabe na Terra, ela sobe', camera: { ang: -26, alt: 23, dist: 15.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Armas dos EUA', nota: 'Dinheiro, armas e soldados chegam de um lado. O confronto entre potências acontece sem tiro direto entre elas.', em: [-4.3, 2, 1.4] }, { t: 'Armas da URSS', nota: 'Do outro lado, armas e apoio soviético. As duas caixas alimentam a mesma guerra.', em: [4.4, 2, 1.4] }, { t: 'Aldeia no meio', nota: 'Quem mora ali não escolheu a disputa, mas é sobre a sua casa que ela acontece.', em: [0, 1.3, .2] }],
      cena: k => {
        k.agua([0, .02, 2.6], 13, 1.3); k.bosque(14, [-3.6, -3], 2.1, 'palmeira'); k.bosque(14, [3.8, -3.2], 2.1, 'palmeira'); k.montanha([0, 0, -5], 2.2, 2.4, false, '#54724e');
        for (const [x, z] of [[-.8, -.4], [.7, -.8], [.1, .7]] as const) k.em([x, 0, z], () => { k.bloco('#b08a4e', [0, .1, 0], [.8, .4, .6]); k.telhado(TINTA.palha, [0, .5, 0], 1, .42, .9); }); k.multidao(6, [0, 1.5], [2.4, .5], { cor: '#4b5a4a', chapeu: 'palha' });
        k.lavoura('cana', [-2.6, 1.2], 6, 3, .3); k.percurso(() => k.helicoptero(.95), [[-6, 3.6, -1], [-2.4, 2.7, .6], [-1.6, 3.1, -1.8], [-6, 3.6, -1]], { laco: 12, virar: true });
        k.em([-4.4, 0, 1.1], () => { k.caixas(6, [0, 0], .7, '#5f6b4c'); k.haste([.9, 0, -.5], ['#3f6c94', '#f7f3ea', '#a8332c'], 1.6); k.multidao(4, [0, .9], [1.6, .4], { cor: '#5f6b4c', chapeu: 'capacete', mao: 'fuzil', olhar: [4, 0] }); });
        k.em([4.4, 0, 1.1], () => { k.caixas(6, [0, 0], .7, '#7d5a45'); k.haste([-.9, 0, -.5], ['#a8332c'], 1.6); k.multidao(4, [0, .9], [1.6, .4], { cor: '#7a6c4c', chapeu: 'palha', mao: 'fuzil', olhar: [-4, 0] }); });
        k.explosao([1.9, .1, -1.6], .8, .1); k.explosao([-1.9, .1, -1.4], .7, .55); k.fumaca([1.9, .1, -1.6], '#5f574e', 1.4, 5);
      },
    },
    {
      trilho: 'Corrida espacial', quando: '1957–1969', onde: 'Da órbita à Lua', titulo: ['O céu vira', 'vitrine'], luz: 'noite', chao: 'areia', som: ['multidao', 'vento'],
      texto: 'Em 1957, a União Soviética põe o Sputnik em órbita: o primeiro objeto feito por mãos humanas a circular a Terra. Em 1969, a Apollo 11 leva os americanos à Lua. Há ciência ali, e há recado: cada lançamento diz ao mundo inteiro qual sistema é mais capaz.',
      gancho: 'O mesmo foguete pode levar uma bomba', camera: { ang: 12, alt: 17, dist: 21, alvo: [0, 2, .4] },
      rotulos: [{ t: 'Sputnik, 1957', nota: 'O primeiro satélite artificial. Se um foguete leva isto ao espaço, também leva uma bomba a outro continente.', em: [-2.4, 5.3, -.6] }, { t: 'Apollo 11, 1969', nota: 'A resposta americana: astronautas na Lua, com transmissão para o mundo. Ciência e propaganda no mesmo voo.', em: [2.6, 1, 1.2] }, { t: 'Lua', nota: 'O alvo da corrida. Chegar primeiro valia como prova de superioridade tecnológica.', em: [4.7, 6.8, -3] }],
      cena: k => {
        k.vivo(() => { k.esfera('#d8d3c4', [0, 0, 0], 1, [1, 1, 1], 3); for (const [a, b, r] of [[.5, .3, .22], [-.3, .5, .16], [.1, -.4, .27], [-.5, -.2, .13]] as const) k.esfera('#bdb7a6', [a, b, .72], r, [1, 1, .55], 1); }, (g) => { g.position.set(4.7, 5.6, -3); });
        k.vivo(() => { k.satelite(1); }, (g, t) => { g.position.set(-2.4 + Math.cos(t * .5) * 1.7, 4.8 + Math.sin(t * .7) * .2, -.6 + Math.sin(t * .5) * 1.7); g.rotation.y = -t * .5; });
        k.cilindro('#8d8a82', [2.6, 0, 1], 1.1, .18, 1); k.em([3.7, 0, .9], () => { for (let i = 0; i < 9; i++) { k.viga('#a8332c', [-.16, i * .36, 0], [.16, (i + 1) * .36, 0], .025); k.viga('#a8332c', [.16, i * .36, 0], [-.16, (i + 1) * .36, 0], .025); } for (const s of [-.17, .17]) k.bloco('#a8332c', [s, 0, 0], [.05, 3.3, .05]); });
        k.vivo(() => { k.foguete(1.25); for (let i = 0; i < 3; i++) k.luzinha(['#ffb04a', '#ffd98a', '#fff3cf'][i], [0, .16 - i * .02, 0], .3 - i * .07, [1, 2.4 - i * .3, 1]); }, (g, _t, p) => { const u = trecho(p, .25, 1); g.position.set(2.6 + u * 1.2, .2 + u * u * 5.6, 1 - u * 3); g.rotation.z = -u * .3; g.scale.setScalar(1 - u * .62); });
        for (let i = 0; i < 6; i++) k.vivo(() => k.esfera('#d9d1c3', [0, 0, 0], .5), (g, t, p) => { const u = trecho(p, .22, .5), a = i / 6 * 6.28; g.position.set(2.6 + Math.cos(a) * u * 1.7, .25, 1 + Math.sin(a) * u * 1.7); g.scale.setScalar(Math.max(.001, u * (1 - .7 * trecho(p, .6, 1)) * (1 + .1 * Math.sin(t * 2 + i)))); });
        k.multidao(18, [-3, 2.6], [3.8, 1.9], { cores: ['#7a5a4a', '#3f5870', '#8a7a55'], olhar: [2.6, 1], braco: 'alto' }); k.tv([-3.2, 0, .4], .9, .3); k.foco = { em: [2.6, 1, 1.4], forca: 12, cor: '#ffb45a' };
      },
    },
    {
      trilho: 'Mísseis', quando: '1962', onde: 'Cuba', titulo: ['A beira', 'do abismo'], luz: 'noite', chao: 'mapa',
      texto: 'Mísseis nucleares soviéticos são instalados em Cuba, ao lado da costa americana. É o momento de maior tensão da Guerra Fria: os dois têm arsenal para se destruir mutuamente. Por isso mesmo não há combate entre eles. A crise se resolve pela diplomacia, na mesa e não no campo de batalha.',
      gancho: 'E quem não queria lado nenhum?', camera: { ang: -8, alt: 42, dist: 15, alvo: [0, .2, 0] },
      rotulos: [{ t: 'Mísseis soviéticos', nota: 'Armas nucleares ao lado da costa americana. O arsenal dos dois lados tornava qualquer erro irreversível.', em: [1.9, 1.7, 1.6] }, { t: 'Estados Unidos', nota: 'Ao alcance dos mísseis. A saída veio pela negociação, porque o combate destruiria os dois.', em: [-1.4, .9, -2.2] }],
      cena: k => {
        k.mapa({ oeste: -98, leste: -64, sul: 14, norte: 38, terra: '#a3977c', destaque: [{ paises: ['United States of America'], cor: '#3f6c94', alto: .26 }, { paises: ['Cuba'], cor: '#a8332c', alto: .3 }] });
        for (const [lo, la] of [[-82.4, 22.7], [-80, 22.4], [-77.6, 21]] as const) { const [x, , z] = k.geo(lo, la); k.em([x, .3, z], () => k.brotar(() => k.missil(.62), [0, 0, 0], .08, .4)); }
        const h = k.geo(-80, 22), us = [k.geo(-77, 38), k.geo(-84, 34), k.geo(-95, 30)]; us.forEach((p, i) => k.rota('#ff8f6a', [h[0], .8, h[2]], [p[0], .35, p[2]], { alto: 1.3, de: .35 + i * .08, ate: .85, r: .04 }));
        for (const [a, b, f] of [[-74, 26, 0], [-71, 23.5, .3], [-73.5, 20, .6]] as const) { const [x, , z] = k.geo(a, b); k.vivo(() => k.encouracado(.42), (g, t) => { g.position.set(x, .04 + Math.sin(t * 1.4 + f * 9) * .02, z); g.rotation.y = 1.9 + f * .5; }); }
        for (const s of [1, 2, 3]) k.vivo(() => k.anel('#ffb27a', [0, 0, 0], 1, .02), (g, t) => { const u = (t * .22 + s / 3) % 1; g.position.set(h[0], .34, h[2]); g.scale.set(.4 + u * 4, 1, .4 + u * 4); g.visible = u < .94; });
        k.foco = { em: [h[0], 1.2, h[2]], forca: 5, cor: '#ff7a4a' };
      },
    },
    {
      trilho: 'Não alinhados', quando: '1955–1961', onde: 'Bandung e Belgrado', titulo: ['Um terceiro', 'caminho'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Em Bandung, em 1955, líderes africanos e asiáticos de países recém-independentes se reúnem: Nehru, da Índia; Sukarno, da Indonésia; Nasser, do Egito. Em 1961, em Belgrado, nasce o Movimento dos Não Alinhados. A ideia é não obedecer a nenhum bloco. Na prática, muitos aceitaram dinheiro e armas de um dos lados: a autonomia tinha limite.',
      gancho: '', camera: { ang: 14, alt: 27, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Países recém-independentes', nota: 'Nações africanas e asiáticas que acabavam de sair do domínio colonial e não queriam trocar de tutor.', em: [0, 1.9, -.4] }, { t: 'Ajuda dos EUA', nota: 'Dinheiro e armas com expectativa de alinhamento. A neutralidade tinha preço.', em: [-4.8, 1.8, 1] }, { t: 'Ajuda da URSS', nota: 'O outro bloco também oferecia apoio. Muitos aceitaram, e a autonomia ficou limitada.', em: [4.8, 1.8, 1] }],
      cena: k => {
        k.cilindro('#8a5a35', [0, .34, -.3], 1.9, .09, 1.9, 28); k.cilindro(TINTA.madeira, [0, 0, -.3], .5, .34); k.globo([0, .43, -.3], .42, .5);
        const f = [['#e08a3c', '#f7f3ea', '#4f7f58'], ['#a8332c', '#f7f3ea'], ['#a8332c', '#f7f3ea', '#2c2a2b'], ['#4f7f58', '#d9a441'], ['#3f6c94', '#d9a441'], ['#4f7f58', '#f7f3ea', '#a8332c'], ['#d9a441', '#4f7f58', '#a8332c']];
        for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283; k.pessoa([Math.sin(a) * 2.45, 0, -.3 + Math.cos(a) * 2.45], { cor: ['#f0e6d0', '#3a4a5a', '#7a5a3a', '#e9e2d2'][i % 4], chapeu: ([undefined, 'boina', 'turbante', undefined] as const)[i % 4], rot: a + Math.PI, pele: ['#8a5a3c', '#5e3b28', '#c08a62'][i % 3], tunica: i % 4 === 0 }); }
        f.forEach((c, i) => k.haste([-4.5 + i * 1.5, 0, -3.6], c, 2.2, .72));
        for (const [s, c] of [[-1, '#3f6c94'], [1, '#a8332c']] as const) { k.caixas(5, [s * 4.9, 1.2], .5, c); k.rota(c, [s * 4.6, .7, 1], [s * 2.2, .7, .2], { alto: .7, de: .5, ate: .85 }); }
        k.palmeira([-5.6, 0, -1.6], 1.3); k.palmeira([5.6, 0, -1.6], 1.3);
      },
    },
  ],
};
