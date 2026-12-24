import type { Narrativa } from '../tipos';
import type { Kit } from '../cenario';
import { gente, lida } from '../turma';

type Trio = readonly [number, number, number];

const VESTES = ['#e8e0cc', '#6a5a4a', '#2f4a5a', '#7a3a34', '#4a5a48', '#c8b48a', '#3a3a44'];
/** Rua árabe de hoje: jeans, camisa, véu em parte das mulheres. Sem fantasia de deserto. */
const morador = (i: number) => ({ ...gente(i), cor: VESTES[i % 7], chapeu: gente(i).saia && i % 2 ? 'lenco' as const : undefined });
/** Mesquita com arcada, cúpula e minarete de balcão. */
const mesquita = (k: Kit, [x, y, z]: Trio, esc = 1) => k.em([x, y, z], () => {
  k.com('reboco', () => { k.bloco('#e6d5b2', [0, 0, 0], [2.6, 1.2, 1.6]); k.bloco('#dcc9a2', [0, 1.2, 0], [2.7, .1, 1.7]); k.cilindro('#e6d5b2', [0, 1.3, 0], .62, .3, .62, 24); k.cilindro('#e9dabb', [1.75, 0, .2], .2, 2.3, .16, 16); k.cilindro('#d8c398', [1.75, 2.3, .2], .27, .1, .27, 16); k.cilindro('#e9dabb', [1.75, 2.4, .2], .13, .5, .12, 16); });
  k.com('telha', () => k.esfera('#5f8f8a', [0, 1.62, 0], .62, [1, 1.05, 1], 4)); k.com('metal', () => { k.cone('#5f8f8a', [1.75, 2.9, .2], .17, .34, 16); k.viga('#d9b14a', [0, 2.25, 0], [0, 2.55, 0], .02); k.anel('#d9b14a', [0, 2.62, 0], .07, .014, [0, 0, .6], 4.8); });
  for (let i = 0; i < 5; i++) { const a = -1.02 + i * .51; k.bloco('#4a3b2c', [a, .02, .805], [.28, .6, .02]); k.cilindro('#4a3b2c', [a, .62, .805], .14, .02, .14, 18, [Math.PI / 2, 0, 0]); k.com('reboco', () => k.anel('#f3e7cb', [a, .62, .82], .16, .025, [0, 0, 0], Math.PI)); }
}, 0, esc);
/** Prédio atingido: pavimentos expostos, ferragem e entulho ao pé. */
const ruina = (k: Kit, x: number, z: number, esc = 1, rot = 0) => k.em([x, 0, z], () => { k.com('reboco', () => { for (let j = 0; j < 3; j++) { k.bloco('#a99c88', [j * .1, j * .62, 0], [1.7 - j * .32, .08, 1.1]); for (const [a, b] of [[-.75, -.45], [-.75, .45], [.1, -.45], [.55 - j * .3, .45]] as const) k.bloco('#968a78', [a + j * .12, j * .62, b], [.1, .62, .1]); k.bloco('#b5a994', [-.72 + j * .12, j * .62 + .08, 0], [.06, .54, .9]); } }); k.com('tijolo', () => { for (let j = 0; j < 3; j++) { const w = 1.6 - j * .42; for (let i = 0; i < 4 - j; i++) k.bloco('#a5866c', [-.78 + j * .12 + i * .46, j * .62 + .08, -.5], [.2, .54, .08]); k.bloco('#a5866c', [-.78 + j * .12 + w / 2 - .1, j * .62 + .08, -.5], [w, .2, .07]); if (j < 2) for (let i = 0; i < 3 - j; i++) k.bloco('#b39a80', [-.6 + i * .5, j * .62 + .08, .48], [.3, .2 + ((i + j) % 3) * .15, .07]); } }); for (let i = 0; i < 6; i++) k.viga('#5a4a40', [.5 + i * .06, 1.3, -.4 + i * .15], [.72 + i * .05, 1.6 + (i % 3) * .12, -.4 + i * .17], .01); k.pedras(16, [.7, .7], .8, '#a09482'); }, rot, esc);
/** Torre de petróleo com cavalo mecânico em movimento. */
const cavaloMecanico = (k: Kit, x: number, z: number, fase = 0, c = '#a8433a') => k.em([x, 0, z], () => { k.com('metal', () => { k.bloco('#6a6e70', [0, 0, 0], [1.5, .08, .4]); for (const s of [-.14, .14]) { k.viga(c, [-.22, .08, s], [0, 1, 0], .03); k.viga(c, [.22, .08, s], [0, 1, 0], .03); } k.bloco('#4a5054', [.55, .08, 0], [.3, .3, .3]); k.vivo(() => { k.viga(c, [-.75, 0, 0], [.65, 0, 0], .05); k.bloco(c, [-.82, -.2, 0], [.14, .38, .12]); k.viga('#c8ccce', [-.84, -.2, 0], [-.84, -.75, 0], .012); }, (g, t) => { g.position.y = 1.03; g.rotation.z = Math.sin(t * 1.1 + fase) * .2; }); k.cilindro('#5a5e60', [-.84, 0, 0], .07, .2, .07, 12); }); });
const petroleiro = (k: Kit, esc = 1, c = '#3f4a52') => k.em([0, 0, 0], () => { k.com('metal', () => { k.casco(c, [[-1.9, -.12, .4, .32, .38], [0, -.14, .38, .36, .4], [1.5, -.12, .42, .26, .34], [2.05, .02, .5, .02, .05]]); k.bloco('#a8433a', [.1, .37, 0], [3.4, .03, .7]); for (const s of [-.08, .08]) k.viga('#d8d4c8', [-1, .45, s], [1.6, .45, s], .025); }); k.bloco('#efeae0', [-1.5, .4, 0], [.44, .6, .64]); k.bloco('#22303a', [-1.27, .78, 0], [.012, .1, .56]); k.cilindro('#c98a2e', [-1.65, 1, 0], .08, .26, .07, 12); }, 0, esc);
const ORIENTE = { oeste: 24, leste: 62, sul: 12, norte: 42, largura: 8.2 };

export const mundoArabe: Narrativa = {
  id: 'summary-geografia-conflitos-no-mundo-arabe', nome: 'Conflitos no Mundo Árabe', materia: 'geografia',
  fecho: 'O mesmo grito de 2011 deu em transição na Tunísia, golpe no Egito e guerra na Síria, na Líbia e no Iêmen. A diferença está no que cada país já trazia: fronteiras impostas, regimes de força, petróleo e vizinhos interessados.',
  atos: [
    {
      trilho: 'A praça cheia', quando: '2010 e 2011', onde: 'Tunísia, Egito, Líbia, Síria', titulo: ['A praça', 'perde o medo'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'vento'],
      texto: 'Regimes antigos, corrupção, desigualdade e um dado explosivo: jovens com estudo e sem emprego. Em 2010 e 2011, os protestos correm por Tunísia, Egito, Líbia, Síria e Iêmen, entre outros países árabes. É a Primavera Árabe.',
      gancho: 'O mesmo protesto, o mesmo final?', camera: { ang: -10, alt: 20, dist: 13.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Os jovens', em: [-.6, 1.7, 1.2], nota: 'Desemprego alto mesmo entre quem tinha boa formação escolar.' }, { t: 'O governo', em: [2.8, 2.6, -1.8], nota: 'Regimes autoritários de longa duração, com corrupção espalhada pelas instituições.' }],
      cena: k => { k.predio([2.8, 0, -2.2], 2.3, { w: 2.4, d: 1.1, cor: '#cdbb98' }); mesquita(k, [-2.9, 0, -2.5], .95); for (let i = 0; i < 46; i++) k.pessoa([-4 + (i % 10) * .72 + (i % 3) * .12, 0, -.6 + Math.floor(i / 10) * .62], { ...morador(i), mao: i % 6 === 0 ? 'cartaz' : i % 9 === 4 ? 'bandeira' : undefined, braco: i % 3 ? undefined : 'alto', corMao: i % 6 === 0 ? ['#f0ead8', '#e3d3a8', '#c9412c'][i % 9 / 3 | 0] : '#c9412c', rot: Math.PI - .6 + (i % 5) * .1 }); for (let i = 0; i < 6; i++) k.pessoa([1.7 + i * .5, 0, -1.3], { farda: true, chapeu: 'capacete', cor: '#2f3a44', rot: 0 }); for (let i = 0; i < 5; i++) k.cerca([1.4 + i * .6, -1], [1.9 + i * .6, -1], false, .4); k.lampiao([-4.4, 0, -1.1]); k.lampiao([.6, 0, -1.7]); },
    },
    {
      trilho: 'Três finais', quando: 'Depois de 2011', onde: 'Norte da África e Oriente Médio', titulo: ['Um começo,', 'três desfechos'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'Na Tunísia, houve transição mais estável para a democracia, com crises depois. No Egito, um governo eleito caiu por golpe militar. Na Líbia, no Iêmen e na Síria, a autoridade central desmoronou e vieram guerras civis longas. Decorar “Primavera Árabe” como coisa única é erro.',
      gancho: 'Por que a Síria virou guerra de tantos?', camera: { ang: 0, alt: 50, dist: 12.8, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Tunísia', em: [-2.75, .7, -1.55], nota: 'Transição relativamente mais estável para instituições democráticas.' }, { t: 'Egito', em: [.35, .7, -.35], nota: 'Governo eleito derrubado depois por golpe militar.' }, { t: 'Guerras civis', em: [2.7, .7, -1.35], nota: 'Síria, Iêmen e Líbia, com colapso da autoridade central.' }],
      cena: k => { k.mapa({ oeste: 4, leste: 58, sul: 10, norte: 42, largura: 8.6, terra: '#dccda8', destaque: [{ paises: ['Tunisia'], cor: '#5b8a5c', alto: .24 }, { paises: ['Egypt'], cor: '#d9a441', alto: .2 }, { paises: ['Libya', 'Syria', 'Yemen'], cor: '#a8433a', alto: .16 }] }); for (const [l, t, c] of [[9.5, 34, '#3f6a42'], [30, 27, '#a87420'], [18, 28, '#7a2b26'], [38.5, 35, '#7a2b26'], [47, 15.5, '#7a2b26']] as const) k.alfinete(l, t, c, .5); },
    },
    {
      trilho: 'A guerra síria', quando: 'Década de 2010', onde: 'Síria', titulo: ['Uma guerra civil', 'com muitos donos'], luz: 'guerra', chao: 'areia', fundo: 'devastado', som: ['vento', 'artilharia'],
      texto: 'Rússia e Irã apoiam o governo sírio. Estados Unidos, Turquia e países do Golfo apoiam, em momentos diferentes, grupos da oposição. No vácuo de poder cresce o autodenominado Estado Islâmico. E os curdos buscam autonomia, o que a Turquia teme do seu lado da fronteira.',
      gancho: 'Quem desenhou essas fronteiras?', camera: { ang: 8, alt: 18, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Quem foge', em: [-1.6, 1.4, 1.4], nota: 'A internacionalização da guerra agravou a crise humanitária.' }, { t: 'O vácuo de poder', em: [2.6, 2.6, -1.4], nota: 'Sem autoridade central, grupos armados passaram a controlar território.' }],
      cena: k => { ruina(k, 2.6, -1.4, 1.15, -.2); ruina(k, -3.4, -2, 1.05, .4); ruina(k, .1, -2.7, 1, .1); k.pedras(30, [1, -.4], 2.6, '#a09482'); k.marcha(10, [-4.4, 0, 1.4], [2, 0, 1.4], { ...morador(2), mao: 'mala', de: 0, ate: 1 }); k.em([-2.6, 0, .4], () => { k.carro('#c8c0ac', 1); for (let i = 0; i < 4; i++) k.saco(['#7a5a4a', '#5a6a5a', '#a8885a', '#6a4a4a'][i], [-.35 + i * .22, .62, 0], .13, [1.2, .7, 1]); }, .2); for (let i = 0; i < 3; i++) k.pessoa([.2 + i * .5, 0, 2], { ...morador(i + 3), mao: i === 1 ? 'mala' : 'saco', rot: 1.4, esc: i === 2 ? .7 : 1 }); k.em([4, 0, .2], () => k.tanque(.9, '#8a7a58'), -.6); k.fumaca([2.2, 1.8, -1.8], '#6f685e', 1.2); k.fumaca([-3.6, 1.6, -2.4], '#7a7368', .9); },
    },
    {
      trilho: 'Fronteira de régua', quando: 'Após a Primeira Guerra', onde: 'Reino Unido e França', titulo: ['O lápis europeu', 'corta o mapa'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Após a Primeira Guerra, Reino Unido e França traçam fronteiras sem levar em conta povos, religiões e grupos da região. Nascem Estados frágeis, muitas vezes mantidos unidos à força por regimes autoritários. Quando o controle cai, a tensão guardada aparece.',
      gancho: '', camera: { ang: -6, alt: 24, dist: 11.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A linha', em: [.1, 1.4, .3], nota: 'Fronteira artificial ignora divisões étnicas, religiosas e tribais que já existiam.' }, { t: 'As rivais', em: [2.8, 1.7, -.2], nota: 'Arábia Saudita e Irã disputam influência apoiando lados opostos: é o conflito por procuração.' }],
      cena: k => { k.mesa([0, 0, .1], 4.4, 1.9, { h: .62 }); k.com('pintura', () => { k.bloco('#e8dcba', [0, .625, .1], [3.5, .012, 1.5]); }); for (const [a, b] of [[[-1.4, -.3], [.1, .5]], [[.1, .5], [1.4, -.2]], [[-.5, -.55], [.1, .5]], [[.1, .5], [.6, .78]]] as const) k.viga('#a8332c', [a[0], .645, a[1]], [b[0], .645, b[1]], .012); k.bloco('#c9a468', [-.65, .645, .1], [1.75, .015, .13], [0, -.49, 0]); k.cilindro('#3a2a1c', [1.9, .62, .5], .07, .1, .07, 12); for (const [x, z, r, c] of [[-2.7, .1, 1.5, '#3a4048'], [2.7, .1, -1.5, '#4a3c34'], [-1.1, -1.25, 0, '#2f3440'], [.3, -1.3, 0, '#5a5040'], [1.6, -1.25, 0, '#3a3630']] as const) k.pessoa([x, 0, z], { ...gente(Math.round(x * 3) + 9), cor: c, calca: c, rot: r, esc: 1.35, barba: x > 0 }); k.estante([-3.6, 0, -2.3], 1.8, 2.2); k.estante([3.6, 0, -2.3], 1.8, 2.2); k.haste([-1.9, 0, -2], ['#22356a', '#f0ece2', '#c9412c'], 1.9, .5); k.foco = { em: [0, 3, .4], forca: 12, cor: '#ffdca8' }; },
    },
  ],
};

export const orienteMedio: Narrativa = {
  id: 'summary-geografia-geografia-do-oriente-medio', nome: 'Geografia do Oriente Médio', materia: 'geografia',
  fecho: 'Petróleo, passagem e água explicam o interesse pela região. Mas quem mora ali não é um bloco só: árabes, persas, turcos e curdos, sunitas e xiitas. Tratar tudo como igual é o erro mais comum da prova.',
  atos: [
    {
      trilho: 'O nó do mapa', quando: 'Posição estratégica', onde: 'Europa, Ásia e África', titulo: ['O nó', 'entre três continentes'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'O Oriente Médio liga Europa, Ásia e África. Ao redor do Golfo Pérsico estão as maiores reservas provadas de petróleo do mundo, em países como Arábia Saudita, Irã, Iraque, Kuwait e Emirados. Riqueza e passagem no mesmo lugar atraem disputa.',
      gancho: 'Por onde esse petróleo sai?', camera: { ang: 0, alt: 50, dist: 12.6, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Golfo Pérsico', em: [1.9, .9, .3], nota: 'Concentra as maiores reservas provadas de petróleo do mundo.' }, { t: 'Canal de Suez', em: [-2.4, .9, .2], nota: 'Liga o Mediterrâneo ao mar Vermelho e encurta a rota entre Europa e Ásia.' }],
      cena: k => { k.mapa({ ...ORIENTE, destaque: [{ paises: ['Saudi Arabia', 'Iran', 'Iraq', 'Kuwait', 'United Arab Emirates'], cor: '#c98a4a', alto: .18 }] }); for (const [l, t] of [[49, 26], [47.6, 30.4], [47.7, 29.2], [50, 31], [54, 23.6], [51, 28.6]] as const) { const [x, , z] = k.geo(l, t); k.com('metal', () => { k.cilindro('#2a2c2e', [x, .18, z], .11, .26, .11, 16); k.anel('#a8433a', [x, .31, z], .112, .012); }); } const [sx, , sz] = k.geo(32.5, 30.4); k.bloco('#5fc0e8', [sx, .12, sz], [.07, .06, .5]); k.fluxo('#fff2d0', [[49, 28], [52, 26.4], [56.4, 26.4], [58.4, 24.6], [61, 22]].map(([l, t]) => k.geo(l, t, .36)), { n: 6, r: .06, laco: 6, brilho: true }); k.fluxo('#d8f0ff', [[43.4, 12.8], [40, 17], [37, 22], [34, 27], [32.6, 30], [31, 33]].map(([l, t]) => k.geo(l, t, .36)), { n: 6, r: .06, laco: 7, brilho: true }); },
    },
    {
      trilho: 'Ormuz', quando: 'Todos os dias', onde: 'Estreito de Ormuz', titulo: ['Um quinto do petróleo', 'numa passagem estreita'], luz: 'tarde', chao: 'mar', fundo: 'nada', som: ['mar', 'maquinas'],
      texto: 'Pelo Estreito de Ormuz passa cerca de um quinto do petróleo consumido no mundo. Um bloqueio ali afeta o preço em qualquer lugar. Por isso a presença militar e diplomática dos Estados Unidos é forte desde meados do século XX: garantir o fornecimento.',
      gancho: 'E quem vive na região?', camera: { ang: -8, alt: 18, dist: 13.4, alvo: [0, .7, 0] },
      rotulos: [{ t: 'O petroleiro', em: [-.4, 1.7, .9], nota: 'Leva o petróleo do Golfo Pérsico para os mercados do mundo.' }, { t: 'O navio de guerra', em: [2.7, 1.9, -1.1], nota: 'Presença externa ligada ao acesso e à estabilidade do fornecimento.' }, { t: 'A costa', em: [-3.6, 2.4, -2.6], nota: 'O estreito separa a Península Arábica do Irã.' }],
      cena: k => { k.com('rocha', () => { for (const [x, z, r, h] of [[-4.6, -3.2, 1.6, 2.1], [-3, -3.8, 1.4, 1.4], [4.8, -4, 1.7, 2.2], [3.2, -4.4, 1.2, 1.3]] as const) k.montanha([x, -.1, z], r, h, false, '#b08d62'); }); k.percurso(() => petroleiro(k, 1.15), [[-1.4, .1, .9], [1.2, .1, .9]], { laco: 40, balanco: .01 }); k.em([2.8, .08, -1.2], () => k.encouracado(.62)); k.em([-3, .08, -1.1], () => petroleiro(k, .6, '#5a3a34')); k.em([4, .06, 2], () => k.canoa(1.1, '#8a6040', 2, { cor: '#e8e0cc' }), .5); for (const x of [-4, -1.4, 1.6, 4.2]) k.em([x, .02, 2.4 - Math.abs(x) * .1], () => { k.cilindro('#e0562e', [0, 0, 0], .11, .26, .08, 14); k.luzinha('#ffd27a', [0, .32, 0], .035); }); },
    },
    {
      trilho: 'Vários povos', quando: 'Hoje', onde: 'Cidade do Oriente Médio', titulo: ['Um mercado,', 'muitos povos'], luz: 'tarde', chao: 'cidade', fundo: 'oriente', som: ['multidao', 'passaros'],
      texto: 'Nem todo mundo ali é árabe. Persas são maioria no Irã, turcos na Turquia, e os curdos, dezenas de milhões, não têm Estado. No islã, sunitas são maioria mundial e regional; xiitas são maioria no Irã e no Iraque. Arábia Saudita e Irã disputam influência em guerras de outros.',
      gancho: 'Falta algum recurso?', camera: { ang: 12, alt: 18, dist: 12.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Os curdos', em: [-2.9, 1.7, .7], nota: 'Povo sem Estado próprio, distribuído entre Turquia, Iraque, Síria e Irã.' }, { t: 'Sunitas e xiitas', em: [.6, 3, -1.8], nota: 'Divisão que vem da sucessão do profeta Maomé.' }],
      cena: k => { mesquita(k, [.4, 0, -2.2], 1.12); k.mercado(3, [-3, -.6], { passo: 1.35, cargas: ['fruta', 'grao', 'pano'], cores: ['#a8433a', '#c98a2e', '#3f6c94'] }); k.mercado(2, [3.2, -.7], { passo: 1.35, cargas: ['jarro', 'livro'], cores: ['#5b8a5c', '#7a4a6a'] }); for (let i = 0; i < 20; i++) k.pessoa([-4 + (i % 8) * 1.1 + (i % 3) * .15, 0, .5 + Math.floor(i / 8) * .75], { ...morador(i), tunica: i % 5 === 0, mao: i % 4 === 2 ? 'saco' : undefined, rot: (i * 1.7) % 6.2 }); k.oliveira([4.4, 0, 1.4], .8); k.lampiao([-4.5, 0, .2]); },
    },
    {
      trilho: 'A água', quando: 'Projeto GAP', onde: 'Tigre, Eufrates e Jordão', titulo: ['Na terra seca,', 'a represa manda'], luz: 'dia', chao: 'areia', fundo: 'serra', som: ['mar', 'vento'],
      texto: 'Tigre e Eufrates nascem na Turquia e seguem para Síria e Iraque. As barragens turcas do projeto GAP reduziram a água que chega rio abaixo. O Jordão também é disputado, e os aquíferos da Cisjordânia são parte pouco visível do conflito israelo-palestino.',
      gancho: '', camera: { ang: -12, alt: 21, dist: 13.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A barragem', em: [-2.2, 2.4, -1.2], nota: 'O projeto GAP fica nas cabeceiras do Tigre e do Eufrates, na Turquia.' }, { t: 'Rio abaixo', em: [2.6, 1.3, 1], nota: 'Menos vazão para Síria e Iraque gera tensão diplomática recorrente.' }],
      cena: k => { k.em([-2.4, 0, -1.5], () => k.represa([0, 0, 0], 4, 1.9), .25); k.fita('#3f8fb0', [[-2, .03, -.6], [-1, .03, .1], [.4, .03, .4], [1.8, .03, 1], [3.2, .03, 1.1], [5, .03, 1.9]], .42); k.fluxo('#e6f6ff', [[-1.6, .1, -.3], [.4, .1, .45], [1.8, .1, 1], [4.6, .1, 1.7]], { n: 5, r: .05, laco: 7 }); k.lavoura('trigo', [.8, -1.2], 7, 4, .32); k.lavoura('milho', [3.2, .1], 4, 2, .34); for (let i = 0; i < 5; i++) k.pessoa([1.2 + i * .75, 0, 2.1 + (i % 2) * .3], { ...lida(i), chapeu: i % 2 ? 'lenco' : 'palha', mao: i % 2 ? 'saco' : 'enxada', rot: Math.PI + .4 * i }); k.casa([4.4, 0, -1], { esc: 1, parede: '#d8c090', rustica: true }); k.arvoreSeca([-3.8, 0, 1.6], 1); k.pedras(26, [-1.8, 2], 2, '#b49a72'); k.oliveira([2.6, 0, -1.5], .8); },
    },
  ],
};

export const palestina: Narrativa = {
  id: 'summary-geografia-questao-palestina', nome: 'Questão Palestina', materia: 'geografia',
  fecho: 'Duas comunidades, um território e datas que não se podem trocar: 1917, 1947, 1948 e 1967. Jerusalém, assentamentos e Gaza seguem sem acordo. Explique o processo e diga de quem é cada argumento.',
  atos: [
    {
      trilho: 'Dois projetos', quando: 'Até os anos 1930', onde: 'Porto na Palestina', titulo: ['Quem chega', 'e quem já estava'], luz: 'tarde', chao: 'areia', fundo: 'oriente', som: ['mar', 'multidao'],
      texto: 'Perseguidos na Europa, judeus aderem ao sionismo, que defende um Estado judeu na Palestina. A imigração cresce, ainda sob os otomanos e depois sob mandato britânico. Em 1917, a Declaração Balfour apoia um “lar nacional” judeu. A população árabe, ali há séculos, vê ameaça à sua presença.',
      gancho: 'O que a ONU propõe?', camera: { ang: -10, alt: 19, dist: 13.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Quem chega', em: [-2.4, 1.7, .6], nota: 'A imigração se intensifica com a ascensão do nazismo nos anos 1930.' }, { t: 'Quem já vivia ali', em: [2.7, 1.7, .5], nota: 'População árabe estabelecida na região há séculos.' }],
      cena: k => { k.agua([-3.6, .03, -2.4], 6, 3.4, true, '#3f8096'); k.em([-3.4, .06, -2.3], () => k.vapor(1.05, '#4a4f55'), .1); k.com('madeira', () => { for (let i = 0; i < 9; i++) k.bloco(i % 2 ? '#8a6040' : '#9a6d4a', [-3.9 + i * .25, .06, -.6], [.23, .07, 1.3]); }); for (let i = 0; i < 9; i++) k.pessoa([-4 + (i % 5) * .62, i < 5 ? .13 : 0, i < 5 ? -.5 : .8], { ...gente(i), chapeu: i % 2 ? 'boina' : 'lenco', cor: ['#5a5046', '#3f4652', '#6a5a50'][i % 3], mao: 'mala', rot: 1.3, esc: i % 4 === 3 ? .72 : 1 }); for (const [x, z] of [[2, -2], [3.6, -2.2], [4.6, -1]] as const) k.casa([x, 0, z], { esc: 1.1, parede: '#dcc79c', rustica: true, rot: x * .2 - .7 }); for (const [x, z] of [[1.4, -.9], [3, -.7], [4.4, .8], [2, 1.9]] as const) k.oliveira([x, 0, z], .8); for (let i = 0; i < 6; i++) k.pessoa([1.6 + (i % 3) * .75, 0, .4 + Math.floor(i / 3) * .8], { ...lida(i), chapeu: i % 2 ? 'turbante' : 'lenco', tunica: i % 2 === 1, mao: i % 3 === 0 ? 'saco' : undefined, rot: -1.3 }); },
    },
    {
      trilho: '1947', quando: 'Plano de partilha', onde: 'Assembleia da ONU', titulo: ['No papel,', 'dois Estados'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A ONU aprova dividir a Palestina em dois Estados, um judeu e um árabe, com Jerusalém sob administração internacional. As lideranças sionistas aceitam. A liderança palestina e os países árabes recusam: consideram injusta a parcela de terra dada à minoria judaica de então.',
      gancho: 'E no terreno, o que aconteceu?', camera: { ang: 0, alt: 18, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O plano', em: [0, 2.9, -2], nota: 'Dois Estados e Jerusalém sob regime internacional especial.' }, { t: 'Os votos', em: [-2.4, 1.6, 1], nota: 'Aprovado na ONU, aceito por um lado e recusado pelo outro.' }],
      cena: k => { k.placa('Palestina · 1947', [0, 1.3, -2.3], { w: 2.6, h: 1.2, fundo: '#2f4a5a', tinta: '#f4ead2', pes: false }); k.palanque([0, 0, -1.6], 1.8); k.microfone([.35, .42, -1.2], .6); k.pessoa([0, .42, -1.7], { cor: '#2f3440', calca: '#2f3440', esc: 1.1, rot: 0 }); k.plenario([0, 0, .4], { filas: 3, r: 2.2, cores: ['#5f6f7a'], pessoa: { cor: '#3a4048' } }); for (const [x, c] of [[-3.8, ['#6fa0c8', '#f4f0e6', '#6fa0c8']], [3.8, ['#6fa0c8', '#f4f0e6', '#6fa0c8']]] as const) k.haste([x, 0, -1.9], c, 2.2, .6); k.foco = { em: [0, 3.4, -.6], forca: 12, cor: '#ffeccc' }; },
    },
    {
      trilho: '1948', quando: 'Independência e Nakba', onde: 'Estrada, 1948', titulo: ['A chave no bolso,', 'a casa para trás'], luz: 'tarde', chao: 'areia', fundo: 'colinas', som: ['vento'],
      texto: 'Israel declara independência em 1948 e começa a primeira guerra árabe-israelense. Israel termina com mais território do que o plano previa. Centenas de milhares de palestinos são deslocados de suas terras. Eles chamam esse evento de Nakba: catástrofe, em árabe.',
      gancho: 'E em 1967?', camera: { ang: 14, alt: 17, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A Nakba', em: [-.6, 1.6, 1], nota: 'Deslocamento de centenas de milhares de palestinos, referência central da sua identidade.' }, { t: 'A casa', em: [3.2, 2, -1.6], nota: 'O território sob controle de Israel passou do previsto na partilha.' }],
      cena: k => { for (const [x, z, r] of [[3.2, -1.9, -.5], [4.6, -2.8, -.3], [1.9, -3, .1]] as const) k.casa([x, 0, z], { esc: 1.2, parede: '#d9c496', rustica: true, rot: r }); k.marcha(16, [3, 0, .9], [-4.6, 0, 1.4], { ...lida(1), chapeu: 'lenco', mao: 'saco', colunas: 2 }); for (let i = 0; i < 7; i++) k.pessoa([-3.4 + i * .95, 0, 1.9 + (i % 2) * .4], { ...lida(i), chapeu: i % 2 ? 'turbante' : 'lenco', tunica: i % 2 === 1, mao: i % 2 ? 'mala' : 'saco', rot: -1.4, esc: i % 3 === 2 ? .68 : 1 }); k.em([-1.4, 0, .1], () => { k.carroca(); }, Math.PI); for (const [x, z] of [[-4.2, -1.4], [-2.4, -2.2], [0, -1.7], [.8, -.7]] as const) k.oliveira([x, 0, z], .95); k.pedras(22, [-1, -1], 3, '#b8a07a'); },
    },
    {
      trilho: '1967', quando: 'Guerra dos Seis Dias', onde: 'Cisjordânia e Gaza', titulo: ['Seis dias,', 'décadas de ocupação'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'Na Guerra dos Seis Dias, Israel ocupa a Cisjordânia, a Faixa de Gaza e Jerusalém Oriental. Esses territórios viram o centro da disputa que segue até hoje. Muita questão troca 1948 por 1967: a primeira data é a independência e a Nakba; a segunda, a ocupação.',
      gancho: 'O que trava um acordo?', camera: { ang: 0, alt: 52, dist: 12.4, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Cisjordânia', em: [1.2, .9, -.3], nota: 'Ocupada em 1967, com Jerusalém Oriental incluída.' }, { t: 'Faixa de Gaza', em: [-1.7, .9, .55], nota: 'Também ocupada em 1967, na costa do Mediterrâneo.' }],
      cena: k => { k.mapa({ oeste: 32.6, leste: 37.2, sul: 29.4, norte: 33.4, largura: 7, terra: '#dccda8', destaque: [{ paises: ['Israel'], cor: '#8fa8b8', alto: .14 }, { paises: ['Palestine'], cor: '#c98a4a', alto: .24 }] }); k.alfinete(35.23, 31.78, '#a8332c', .7); const [gx, , gz] = k.geo(34.4, 31.42); k.bloco('#c98a4a', [gx, .1, gz], [.14, .14, .5], [0, -.7, 0]); },
    },
    {
      trilho: 'O impasse', quando: 'Hoje', onde: 'Jerusalém, Cisjordânia, Gaza', titulo: ['O território', 'em pedaços'], luz: 'inverno', chao: 'areia', fundo: 'oriente', som: ['vento'],
      texto: 'Jerusalém é reivindicada como capital pelos dois lados. Assentamentos israelenses na Cisjordânia, ilegais para a maioria da comunidade internacional, partem o território. Gaza, governada pelo Hamas desde 2007 e sob bloqueio, vive guerras com muitas vítimas civis. A solução de dois Estados perde força.',
      gancho: '', camera: { ang: -8, alt: 21, dist: 13.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O assentamento', em: [-2.9, 2.3, -1.9], nota: 'Fragmenta a área que poderia formar um Estado palestino contínuo.' }, { t: 'A barreira', em: [.1, 1.7, -.2], nota: 'Circulação controlada entre áreas vizinhas.' }, { t: 'Os civis', em: [2.8, 1.5, 1], nota: 'As escaladas recentes deixaram muitas vítimas civis e destruição.' }],
      cena: k => { k.colina('#b8a070', [-3, -.3, -2.4], 2.4, .8); for (let i = 0; i < 6; i++) k.casa([-4.2 + (i % 3) * 1.15, .42, -2.7 + Math.floor(i / 3) * 1], { esc: .8, parede: '#ece4d2', teto: '#b0553a' }); k.com('reboco', () => { for (let i = 0; i < 13; i++) k.bloco('#b9b4aa', [-.9 + i * .17, 0, -3 + i * .46], [.09, 1.25, .45], [0, .35, 0]); }); k.guarita([-.3, 0, .6], 1.7, .4); ruina(k, 3.6, -2, .95, -.2); for (const [x, z] of [[2, -1.6], [2.9, -.5], [4.5, -.4]] as const) k.casa([x, 0, z], { esc: .95, parede: '#cdb78c', rustica: true, rot: x * .2 }); for (let i = 0; i < 8; i++) k.pessoa([1.8 + (i % 4) * .7, 0, 1 + Math.floor(i / 4) * .8], { ...morador(i), mao: i % 3 === 0 ? 'saco' : undefined, rot: i * .9, esc: i % 4 === 2 ? .7 : 1 }); k.oliveira([-1.5, 0, 1.9], .6); k.oliveira([-4.6, 0, .4], .6); k.arvoreSeca([4.6, 0, 1.7], .8); },
    },
  ],
};
/** Marco de memória: espelho d’água quadrado com borda de pedra e flores. */
const memorial = (k: Kit) => { k.com('pedra', () => { for (const s of [-1, 1]) { k.bloco('#4a4d50', [s * 1.65, 0, 0], [.4, .4, 3.7]); k.bloco('#4a4d50', [0, 0, s * 1.65], [3.7, .4, .4]); } }); k.agua([0, .16, 0], 2.9, 2.9, false, '#2f4f5c'); for (let i = 0; i < 14; i++) { const s = -1.6 + i * .25; k.viga('#4a6a3a', [s, .4, 1.7], [s + .05, .58, 1.75], .008); k.esfera(['#f0ece2', '#d9a0a0', '#e8d0a0'][i % 3], [s + .05, .6, 1.76], .045, [1, .8, 1], 1); } };

export const terrorismo: Narrativa = {
  id: 'summary-geografia-terrorismo-internacional', nome: 'Terrorismo Internacional', materia: 'geografia',
  fecho: 'Não há definição única nem causa única. A boa resposta mostra a disputa pelo termo, junta vários fatores e pesa o custo da segurança sobre as liberdades. E nunca transforma um povo ou uma religião em suspeito.',
  atos: [
    {
      trilho: 'A palavra', quando: 'Direito internacional', onde: 'Sala de negociação', titulo: ['A palavra', 'que ninguém fechou'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Em geral, chama-se terrorismo a violência deliberada contra civis para espalhar medo e forçar mudança política, ideológica ou religiosa. Mas não há definição aceita por todos no direito internacional. Quem um governo chama de terrorista, outro pode chamar de resistência.',
      gancho: 'O que mudou em 2001?', camera: { ang: -6, alt: 20, dist: 12, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Sem consenso', em: [0, 1.8, 0], nota: 'O termo descreve e também serve para deslegitimar o adversário.' }, { t: 'Os civis', em: [-3, 1.9, -1.6], nota: 'O alvo civil, ou não combatente, está no centro das definições mais usadas.' }],
      cena: k => { k.com('madeira', () => { k.anel('#7a5236', [0, .38, .1], 1.75, .1); k.cilindro('#5a3c28', [0, 0, .1], 1.65, .4, 1.72, 40); }); k.bloco('#efe8d6', [0, .41, .1], [.9, .01, .6]); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = Math.sin(a) * 2.5, z = .1 + Math.cos(a) * 1.9; if (z > 1.7) continue; k.cadeira([x, 0, z], a + Math.PI); k.pessoa([x, 0, z], { ...gente(i), cor: ['#2f3440', '#4a4038', '#3a4a4a'][i % 3], sentada: true, rot: a + Math.PI, esc: 1.15 }); k.microfone([x * .7, .44, .1 + (z - .1) * .72], .2); } k.pessoa([-3.2, 0, -1.8], { ...gente(3), rot: .5, esc: 1.15 }); k.pessoa([-2.7, 0, -1.9], { ...gente(6), rot: .3, esc: 1.15 }); for (let i = 0; i < 5; i++) k.haste([-1.8 + i * 1.1, 0, -2.4], [['#6fa0c8', '#f4f0e6'], ['#c9412c', '#f4f0e6'], ['#3f8a4a', '#f4f0e6', '#c9412c'], ['#e3b83a', '#22356a'], ['#22356a', '#f4f0e6', '#c9412c']][i], 2, .5); k.foco = { em: [0, 3.2, .3], forca: 12, cor: '#ffeccc' }; },
    },
    {
      trilho: '11 de setembro', quando: '2001', onde: 'Memorial em Nova York', titulo: ['Depois da manhã', 'que mudou a segurança'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['vento'],
      texto: 'Os ataques de 11 de setembro de 2001, coordenados pela rede Al-Qaeda, atingem os Estados Unidos. A resposta é a chamada guerra ao terror: invasão do Afeganistão em 2001 e do Iraque em 2003. As consequências na região duram muito além dessas datas.',
      gancho: 'Que grupo surge do vácuo?', camera: { ang: 10, alt: 22, dist: 12.6, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A memória', em: [0, 1.4, 1.2], nota: 'Mais que uma data: um marco da agenda mundial de segurança.' }, { t: 'A guerra ao terror', em: [3.1, 1.9, -1], nota: 'Invasões do Afeganistão, em 2001, e do Iraque, em 2003.' }],
      cena: k => { memorial(k); for (let i = 0; i < 12; i++) k.pessoa([(i > 5 ? 1 : -1) * (2.5 + (i % 2) * .7 + (i % 3) * .15), 0, -1.2 + (i % 6) * .55], { ...gente(i), cor: ['#3a3f48', '#5a4a44', '#4a5a5a', '#2f3440'][i % 4], rot: i > 5 ? -1.5 : 1.5, esc: 1.08 }); for (const [x, z] of [[-3.6, -2.6], [-1.4, -3], [1.2, -3], [3.6, -2.6], [-4.6, 1.4], [4.6, 1.6]] as const) k.arvore([x, 0, z], 1, '#8a9a4a'); k.haste([2.6, 0, -2.2], ['#c9412c', '#f4f0e6', '#c9412c', '#f4f0e6', '#c9412c'], 2.2, .7); },
    },
    {
      trilho: 'O vácuo', quando: 'Década de 2010', onde: 'Iraque e Síria', titulo: ['Onde o Estado some,', 'o grupo entra'], luz: 'dia', chao: 'mapa', fundo: 'nada', som: ['vento'],
      texto: 'Na década de 2010, o Estado Islâmico cresce no vazio deixado pela guerra síria e pela instabilidade do Iraque. Chega a controlar território extenso, até ser derrotado militarmente por uma coalizão. Células continuam ativas. Hoje, muita radicalização de indivíduos ocorre pela internet.',
      gancho: 'O que explica e o que custa?', camera: { ang: 0, alt: 50, dist: 12.4, alvo: [0, 0, 0] },
      rotulos: [{ t: 'Síria e Iraque', em: [.4, .9, -.9], nota: 'Guerra civil e instabilidade depois da invasão abriram espaço ao grupo.' }, { t: 'Pela internet', em: [-2.7, 1.4, 1.5], nota: 'Atores isolados são mais difíceis de detectar do que organizações hierárquicas.' }],
      cena: k => { k.mapa({ oeste: 28, leste: 58, sul: 20, norte: 42, largura: 8, terra: '#dccda8', destaque: [{ paises: ['Syria', 'Iraq'], cor: '#a8604a', alto: .22 }] }); k.em([-2.7, .12, 1.7], () => { k.com('metal', () => { k.bloco('#8d9599', [0, 0, 0], [1.1, .05, .75]); k.bloco('#8d9599', [0, .04, -.42], [1.1, .72, .04], [-.25, 0, 0]); }); k.bloco('#1c2730', [0, .1, -.4], [1, .6, .02], [-.25, 0, 0]); for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) k.bloco('#23292d', [-.43 + i * .095, .05, -.22 + j * .11], [.075, .012, .085]); for (let i = 0; i < 4; i++) k.bloco(['#6fc3f0', '#d8dee2', '#d8dee2', '#e8806a'][i], [-.12 + (i % 2) * .1, .2 + i * .11, -.41 - i * .028], [.5 - (i % 2) * .16, .04, .02], [-.25, 0, 0]); k.luzinha('#8fd3f0', [0, .5, -.3], .03); }, .25); },
    },
    {
      trilho: 'O preço', quando: 'Consequências', onde: 'Aeroporto', titulo: ['Mais vigilância,', 'menos liberdade?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao', 'maquinas'],
      texto: 'Entre os fatores citados estão Estado frágil, desigualdade, ressentimento por intervenções externas e manipulação ideológica; não há causa única. Depois vêm o gasto com segurança, a vigilância que restringe liberdades e o preconceito contra grupos associados injustamente aos atentados.',
      gancho: '', camera: { ang: 8, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O controle', em: [.2, 2.2, -.3], nota: 'Segurança coletiva e direitos individuais entram em tensão.' }, { t: 'O preconceito', em: [-2.7, 1.8, .9], nota: 'Suspeitar de alguém pela origem ou religião é discriminação, não prevenção.' }],
      cena: k => { k.com('metal', () => { for (const x of [.2, 2.6]) { for (const s of [-.45, .45]) k.bloco('#8d979c', [x + s, 0, -.3], [.12, 1.75, .5]); k.bloco('#6d777c', [x, 1.75, -.3], [1.02, .2, .5]); } k.bloco('#5a6266', [1.4, 0, -.2], [.9, .6, 2.6]); k.bloco('#22282c', [1.4, .6, -.2], [.7, .03, 2.6]); k.bloco('#98a2a6', [1.4, .6, -.5], [.95, .75, 1]); }); for (const [z, c] of [[.7, '#a8433a'], [.25, '#3f5870']] as const) k.bloco(c, [1.4, .63, z], [.36, .26, .2]); k.luzinha('#7fe39a', [.2, 1.85, -.03], .04); k.luzinha('#7fe39a', [2.6, 1.85, -.03], .04); k.pessoa([.2, 0, -.1], { ...morador(1), rot: Math.PI, esc: 1.15 }); for (let i = 0; i < 7; i++) k.pessoa([-4 + i * .72, 0, .95 + (i % 2) * .15], { ...(i % 3 === 1 ? morador(1 + i) : gente(i)), mao: i % 2 ? 'mala' : undefined, rot: 1.4, esc: 1.1 }); k.pessoa([-.6, 0, -.7], { ...gente(5), farda: true, cor: '#2f3a4a', rot: .8, esc: 1.15 }); k.pessoa([3.5, 0, .2], { ...gente(2), farda: true, cor: '#2f3a4a', rot: -1, esc: 1.15 }); for (let i = 0; i < 6; i++) { k.cilindro('#7a8488', [-3.9 + i * .72, 0, 1.6], .03, .62, .03, 10); if (i < 5) k.viga('#a8433a', [-3.9 + i * .72, .58, 1.6], [-3.18 + i * .72, .58, 1.6], .015); } k.em([-2.2, 1.9, -1.8], () => { k.com('metal', () => k.bloco('#20262c', [0, 0, 0], [2.2, .9, .08])); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) k.bloco(j === 1 ? '#7fd0a0' : '#e8c66a', [-.72 + j * .72, .1 + i * .15, .045], [.56, .05, .01]); }); k.foco = { em: [0, 3.2, 1], forca: 8, cor: '#f0f4ff' }; },
    },
  ],
};
