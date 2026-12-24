import type { Kit } from '../cenario';
import type { Narrativa } from '../tipos';
import { tela } from '../pecasLet';
import { acervo, balao, balcao, elo, eu, frase, porta, praca } from '../pecasLing';

/** Folhas secas que o vento empurra pelo chão. */
function folhas(k: Kit) { for (let i = 0; i < 8; i++) k.vivo(() => k.bloco(['#c87a30', '#a85a2a', '#d8a040'][i % 3], [0, 0, 0], [.1, .008, .07]), (g, t) => { const f = (t * .07 + i / 8) % 1; g.position.set(-3.5 + f * 7, .06 + Math.abs(Math.sin(f * 20 + i)) * .14, .9 + (i % 3) * .2); g.rotation.set(f * 12, i, f * 9); }); }
const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#c08a2a';

export const textualidade: Narrativa = {
  id: 'summary-entendimento-de-texto-fatores-de-textualidade', nome: 'Fatores de Textualidade', materia: 'entendimento',
  fecho: 'Um texto fica de pé quando as partes se ligam, a ideia avança e a situação sustenta tudo isso.',
  atos: [
    {
      trilho: 'O reservatório', quando: 'Coesão', onde: 'Represa seca', titulo: ['Por isso,', 'a torneira secou'], luz: 'tarde', chao: 'lama', fundo: 'serra', som: ['vento'],
      texto: '“O reservatório esvaziou. Por isso, o fornecimento foi interrompido.” O “por isso” é uma peça de coesão: liga os dois períodos e avisa que vem uma consequência. Retomar com pronome, omitir o que já se sabe e usar conectivo fazem o mesmo trabalho.',
      gancho: 'E se a peça certa ligar ideias erradas?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Por isso', em: [0, 2.5, .3], nota: 'Conectivo: explicita que o segundo fato decorre do primeiro.' }, { t: 'A torneira', em: [2.7, 1.75, .5], nota: 'A consequência. A ligação funciona porque água e fornecimento se relacionam.' }],
      cena: k => { k.com('pedra', () => { for (let i = 0; i < 9; i++) k.bloco(i % 2 ? '#a8a49a' : '#b4b0a6', [-3.6 + i * .5, 0, -1.7], [.5, 1.5 + (i % 2) * .08, .4]); }); k.agua([-1.6, .03, -.9], 2.4, 1, false, '#6a9aa0'); for (let i = 0; i < 16; i++) k.viga('#5a4030', [-3.4 + (i * .53) % 4, .02, -.7 + (i % 5) * .3], [-3.1 + (i * .53) % 4, .02, -.55 + (i % 4) * .33], .014); const [a, , c] = frase(k, ['esvaziou', ['Por isso', VERM], 'interrompido'], [0, 1.35, .1]); elo(k, [a, 1.8, .2], [c, 1.8, .2], '#e0a030', .45); k.com('metal', () => { k.viga('#7a848a', [2.7, 0, .4], [2.7, .95, .4], .05); k.viga('#7a848a', [2.7, .92, .4], [2.7, .92, .78], .045); k.viga('#7a848a', [2.7, .92, .76], [2.7, .78, .78], .04); k.bloco('#a83a30', [2.7, 1, .5], [.24, .04, .05]); }); k.vivo(() => k.esfera('#8ac8dc', [0, 0, 0], .035, [1, 1.4, 1], 2), (g, t) => { const f = (t * .35) % 1; g.position.set(2.7, .74 - f * f * .7, .78); g.scale.setScalar(f < .95 ? 1 : .01); }); k.pessoa([3.25, 0, .35], { ...eu(1), rot: -1.3, mao: 'saco' }); k.pessoa([-2.7, 0, .5], { ...eu(3), braco: 'alto', rot: .5 }); k.pedras(8, [-1.5, -.2], 1.5, '#8a7a66'); },
    },
    {
      trilho: 'O portão', quando: 'Coerência', onde: 'Escola, de manhã', titulo: ['Sem conectivo,', 'com sentido'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['passaros', 'multidao'],
      texto: '“Portão quebrado. Entrada pelos fundos.” Nenhum conectivo, e você entendeu na hora. Coerência é a unidade de sentido que se monta com as informações e a situação. O inverso também vale: “Por isso, o fornecimento aumentou” tem ligação, mas pede uma explicação que falta.',
      gancho: 'E quem está do outro lado do aviso?', camera: { ang: 5, alt: 15, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O aviso', em: [-.7, 2.55, .2], nota: 'Duas frases soltas, uma orientação só: a relação ficou implícita.' }, { t: 'A outra entrada', em: [2.6, 2.4, -.6], nota: 'A leitora infere o caminho sem ninguém escrever “portanto”.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#e8d8b8', [-2.9, 0, -.4], [1.8, 1.9, .3]); k.bloco('#e8d8b8', [1, 0, -.4], [1.6, 1.9, .3]); }); k.com('metal', () => { for (const [x, r] of [[-1.55, -.05], [-.35, .22]] as const) for (let i = 0; i < 5; i++) k.bloco('#4a5a62', [x + i * .2, 0, -.3 + i * r * .2], [.04, 1.6 - Math.abs(r) * i * .3, .04], [0, 0, r]); k.viga('#4a5a62', [-1.6, 1.3, -.3], [-.7, 1.35, -.3], .03); }); k.placa('Portão quebrado.\nEntrada pelos fundos', [-.7, 1.1, .1], { w: 2, h: .8, fundo: '#fbf5e6', tinta: '#2a2430' }); k.em([0, 0, 0], () => porta(k, 2.6, -.6, { c: '#3f7a6a', aberta: true })); for (let i = 0; i < 4; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...eu(i), andando: true, rot: 1.4, esc: 1.35 }), (g, t) => { const f = (t * .06 + i / 4) % 1; g.position.set(-3 + f * 5.4, 0, .75 - f * .7); g.scale.setScalar(Math.min(1, (1 - f) * 8)); }); k.arvore([-3.7, 0, .3], 1.4); for (let i = 0; i < 5; i++) k.moita([1.5 + i * .5, 0, .35], .22, undefined, '#e85a6a'); },
    },
    {
      trilho: 'A situação', quando: 'Os outros fatores', onde: 'Duas portas', titulo: ['“Não entre”:', 'onde está escrito?'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Não entre” numa porta interditada é instrução; solto numa página, diz pouco. Isso é situacionalidade. Conta também a intenção de quem escreve, a disposição de quem lê, o quanto há de novo para aquele público e os textos que ele retoma. Aceitar como texto não é concordar.',
      gancho: 'E como a ideia anda para a frente?', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Na porta', em: [-1.9, 2.4, -.4], nota: 'Lugar, risco e leitor dão sentido imediato à ordem.' }, { t: 'Na folha', em: [2, 1.75, .3], nota: 'As mesmas palavras, sem situação: entrar onde?' }],
      cena: k => { porta(k, -1.9, -.6, { c: '#7a6a58', placa: 'Não entre' }); for (let i = 0; i < 6; i++) k.bloco(i % 2 ? '#1f1f22' : '#f0c030', [-2.75 + i * .34, .82, -.3], [.34, .1, .02], [0, 0, .12]); k.com('metal', () => { for (const x of [-2.9, -.85]) { k.cilindro('#e8642c', [x, 0, .1], .17, .04, .17, 20); k.cone('#e8642c', [x, .04, .1], .12, .45, 20); k.cilindro('#f8f4ea', [x, .18, .1], .088, .09, .066, 20); } }); k.fumaca([-1.3, .1, -.5], '#b8b4ac', .4); k.pessoa([-1.2, 0, .6], { ...eu(0), chapeu: 'capacete', cor: '#f08030', braco: 'alto', rot: .6 }); k.mesa([2, 0, .2], 1.5, .8, { h: .55, papeis: 0 }); k.placa('Não entre', [2, .6, .2], { w: .9, h: .6, fundo: '#fffdf6', tinta: '#2a2430', inclinar: -.5 }); k.pessoa([2, 0, -.5], { ...eu(1), rot: 0, braco: 'alto' }); k.pessoa([3, 0, .4], { ...eu(2), rot: -1.2 }); k.caixas(5, [.3, -1.2], .6); },
    },
    {
      trilho: 'A rampa', quando: 'Progressão', onde: 'Biblioteca nova', titulo: ['Cada frase', 'sobe um degrau'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: '“A biblioteca mudou de endereço. O novo prédio tem rampa. Esse acesso permite a entrada de cadeirantes.” Cada frase segura a anterior e acrescenta algo. Se a terceira fosse “As baleias são mamíferos”, seria verdade e não teria nada a ver com a linha do texto.',
      gancho: 'Como revisar um parágrafo assim?', camera: { ang: 6, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O novo prédio', em: [.9, 3, -.8], nota: 'Retoma a biblioteca: é a continuidade do tema.' }, { t: 'Esse acesso', em: [-1.6, 1.7, .5], nota: 'Retoma a rampa e avança para a consequência: é a progressão.' }],
      cena: k => { k.predio([1.2, 0, -1.2], 2.3, { w: 3, d: 1, cor: '#e8d8b8' }); k.em([.9, .32, -.62], () => porta(k, 0, 0, { c: '#3f7a6a', w: .9, h: 1.3 })); k.placa('Biblioteca', [1.2, 1.85, -.62], { w: 1.7, h: .36, fundo: VERDE, tinta: '#fffaf0' }); k.com('pedra', () => { k.bloco('#c8c0ae', [1, 0, -.1], [2.6, .32, .95]); for (let i = 0; i < 12; i++) k.bloco('#d4ccba', [-.4 - i * .2, 0, .1], [.2, .32 - i * .026, .7]); }); k.com('metal', () => { k.viga('#5a7078', [-2.6, .5, .48], [-.3, .85, .48], .022); for (let i = 0; i < 5; i++) k.viga('#5a7078', [-2.6 + i * .57, 0, .48], [-2.6 + i * .57, .5 + i * .087, .48], .018); }); k.vivo(() => { k.pessoa([0, .02, 0], { ...eu(1), saia: undefined, calca: '#3a4a6a', sentada: true, rot: 1.5, esc: 1.35 }); k.com('metal', () => { for (const s of [-.2, .2]) { k.anel('#2a2e34', [-.05, .24, s], .22, .025, [0, 0, 0]); for (let i = 0; i < 4; i++) k.viga('#9aa4aa', [-.05 - Math.cos(i * .785) * .2, .24 - Math.sin(i * .785) * .2, s], [-.05 + Math.cos(i * .785) * .2, .24 + Math.sin(i * .785) * .2, s], .007); } k.bloco('#2f5a78', [-.24, .35, 0], [.05, .45, .36]); }); }, (g, t) => { const f = Math.min(1, ((t * .08) % 1.25)); g.position.set(-2.6 + f * 2.7, f * .32, .12); g.rotation.z = f > .02 && f < .85 ? .12 : 0; }); k.pessoa([2.4, 0, .8], { ...eu(2), mao: 'livro', rot: -.7 }); k.pessoa([3, 0, .5], { ...eu(4), rot: -1 }); k.arvore([-3.5, 0, -.9], 1.6); },
    },
    {
      trilho: 'A revisão', quando: 'O teste das duas perguntas', onde: 'Mesa de leitura', titulo: ['A que se liga?', 'O que acrescenta?'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Em cada frase, faça duas perguntas: a que ela se liga, e o que ela acrescenta. Contar conectivos não resolve: “portanto” não prova conclusão nenhuma, e texto longo pode repetir o que todos sabem. Diga onde está o problema: referente perdido, salto de tema, relação sem apoio.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Liga', em: [-1.55, 2.35, -.2], nota: 'Continuidade: a frase retoma algo que já estava no texto.' }, { t: 'Acrescenta', em: [1.6, 2.35, -.2], nota: 'Progressão: a informação nova pertence à mesma linha.' }],
      cena: k => { const a = frase(k, ['rampa', ['esse acesso', AZUL], 'entrada', ['baleias', '#8a8a8a']], [0, 1.25, -.3]); elo(k, [a[1], 1.68, -.2], [a[0], 1.68, -.2], '#5ab0d8', .35); elo(k, [a[1], 1.68, -.2], [a[2], 1.68, -.2], '#e0a030', .35); k.mesa([0, 0, .7], 2, .7, { h: .5, papeis: 3 }); k.pessoa([-1.6, 0, .75], { ...eu(1), mao: 'livro', rot: 1.4 }); k.pessoa([1.7, 0, .7], { ...eu(2), braco: 'alto', rot: -1.7 }); k.velas(2, [.7, .52, .7], .1); k.livro([-.4, .52, .75], .3, VERM, .1); k.foco = { em: [0, 2.2, 1.4], forca: 15, cor: '#ffd8a0' }; },
    },
  ],
};

export const doisNiveis: Narrativa = {
  id: 'summary-entendimento-de-texto-os-dois-niveis-da-leitura', nome: 'Os Dois Níveis da Leitura', materia: 'entendimento',
  fecho: 'Primeiro confira o que foi dito. Depois explique, com pista na mão, o que aquilo permite concluir.',
  atos: [
    {
      trilho: 'O aviso', quando: 'Terça, oito horas', onde: 'Biblioteca', titulo: ['O que está', 'escrito'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“A biblioteca abrirá às oito na terça, mas a sala de estudo permanecerá fechada.” Compreender é recuperar isso com exatidão: dia, hora e a exceção. Quem resume como “tudo abrirá às oito” não interpretou mal; contradisse uma informação que estava na frente dele.',
      gancho: 'E o que não está escrito?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Aberta', em: [-1.9, 2.3, -.6], nota: 'O dito: dia e horário aparecem explícitos no aviso.' }, { t: 'Fechada', em: [1.9, 2.3, -.6], nota: 'O “mas” introduz a exceção. Uma boa paráfrase conserva a sala.' }],
      cena: k => { acervo(k, -1.9, 4); porta(k, -1.9, -.6, { c: '#3f7a6a', aberta: true }); porta(k, 1.9, -.6, { c: '#7a4a30', placa: 'Sala de estudo', cadeado: true }); k.relogio([0, 2.2, -.7], .34, 8); k.placa('Terça', [0, 1.35, -.6], { w: .9, h: .3, fundo: AZUL, tinta: '#fffaf0' }); for (let i = 0; i < 3; i++) k.pessoa([-2.6 + i * .75, 0, .5 + (i % 2) * .3], { ...eu(i), mao: i === 1 ? 'livro' : undefined, rot: Math.PI - .2 }); k.pessoa([1.7, 0, .4], { ...eu(4), braco: 'alto', rot: Math.PI }); k.mesa([3.1, 0, .7], .9, .6, { h: .5 }); },
    },
    {
      trilho: 'O calor', quando: 'Interpretação', onde: 'Sala abafada', titulo: ['“Está calor aqui”', 'e um olhar'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Alguém entra na sala abafada, olha para a janela e diz: “Está calor aqui”. Ninguém escreveu “abra”, mas a situação e o olhar autorizam o pedido. Interpretar é isso: juntar pista e contexto. Sem a janela e sem o olhar, talvez seja só um comentário.',
      gancho: 'Até onde a conclusão pode ir?', camera: { ang: 5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O dito', em: [-1.1, 2.8, .4], nota: 'Uma frase sobre temperatura, nada além disso.' }, { t: 'A pista', em: [1.9, 2.65, -.8], nota: 'A janela fechada torna o pedido pertinente. Irritação ou insulto, não.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#e8c8a0', [1.9, 0, -1.1], [2.9, 2.6, .12]); }); k.em([1.9, .95, -.98], () => { k.bloco('#f8d890', [0, 0, 0], [1.3, 1.2, .03]); k.com('madeira', () => { for (const s of [-1, 0, 1]) k.bloco('#f4ecda', [s * .64, 0, .03], [.07, 1.24, .05]); for (const y of [0, .58, 1.18]) k.bloco('#f4ecda', [0, y, .03], [1.34, .06, .05]); }); }); k.pessoa([-1.3, 0, .4], { ...eu(0), braco: 'alto', rot: 1.1 }); balao(k, 'Está calor aqui', [-1.1, 1.75, .4]); k.pessoa([.7, 0, .2], { ...eu(1), sentada: true, rot: -1.1 }); k.pessoa([2.9, 0, .4], { ...eu(3), rot: -1.9 }); k.mesa([1.8, 0, .7], 1, .6, { h: .45 }); k.com('metal', () => { k.cilindro('#5a6670', [-2.8, 0, -.3], .22, .05, .2, 24); k.viga('#5a6670', [-2.8, .05, -.3], [-2.8, 1.1, -.3], .025); k.anel('#5a6670', [-2.8, 1.35, -.26], .27, .015, [0, 0, 0]); }); k.vivo(() => { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; k.bloco('#8ab0c0', [Math.cos(a) * .13, Math.sin(a) * .13 - .06, 0], [.2, .12, .015], [0, 0, a]); } }, g => { g.position.set(-2.8, 1.35, -.24); }); },
    },
    {
      trilho: 'Voltou a', quando: 'Pressuposto', onde: 'Porta da escola', titulo: ['Maria voltou', 'a estudar'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'sino'],
      texto: '“Maria voltou a estudar.” O “voltou a” carrega uma história inteira: ela estudava e tinha parado. Isso é pressuposto, preso à palavra. Negue a frase, “Maria não voltou a estudar”, e a base continua lá. Procure gatilhos assim: “voltar a”, “deixar de”, “ainda”.',
      gancho: 'E quando a palavra não garante nada?', camera: { ang: -6, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O gatilho', em: [0, 2.35, -.2], nota: 'Marca linguística: sem “voltou a”, o passado de estudo some.' }, { t: 'Maria', em: [1.9, 2, .7], nota: 'Atividade anterior, interrupção e retomada, tudo numa locução.' }],
      cena: k => { k.predio([2.6, 0, -1.8], 2.2, { w: 2.6, d: .8, cor: '#f0d8a8' }); k.placa('Escola', [2.6, 1.7, -1.3], { w: 1.3, h: .34, fundo: AZUL, tinta: '#fffaf0' }); const a = frase(k, ['Maria', ['voltou a', VERM], 'estudar'], [0, 1.2, -.3]); elo(k, [a[1], 1.62, -.2], [-2.7, 1.5, .5], '#e08050', .4); k.pessoa([1.9, 0, .7], { ...eu(1), pele: '#8a5a3c', mao: 'mala', andando: true, rot: 1.1 }); k.pessoa([-2.8, 0, .5], { ...eu(1), pele: '#8a5a3c', cor: '#b8b0a4', saia: '#a8a094', mao: 'livro', rot: .8, esc: 1.25 }); k.vivo(() => k.anel('#e8d8b0', [0, 0, 0], .55, .015, [Math.PI / 2, 0, 0]), (g, t) => { g.position.set(-2.8, .03, .5); g.scale.setScalar(.85 + Math.sin(t) * .1); }); for (let i = 0; i < 3; i++) k.pessoa([2.7 + i * .5, 0, -.3 + i * .3], { ...eu(i + 2), rot: -1.2, esc: 1.35 }); k.arvore([-3.5, 0, -1], 1.7); },
    },
    {
      trilho: 'O que se nega', quando: 'Subentendido', onde: 'A mesma sala, depois', titulo: ['“Eu só falei', 'do calor”'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Quem disse “Está calor aqui” pode negar o pedido sem se contradizer: “Só comentei”. Essa é a marca do subentendido: nasce da situação, não da palavra. Já quem diz “Maria voltou a estudar” não consegue negar tão fácil que ela estudava antes.',
      gancho: 'Então, qual é a ordem na prova?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Negável', em: [-1.5, 2.85, .4], nota: 'Subentendido: sugerido pela cena, pode ser recusado por quem falou.' }, { t: 'Preso à palavra', em: [1.9, 2.2, -.2], nota: 'Pressuposto: a expressão o carrega, até na negação.' }],
      cena: k => { k.pessoa([-1.7, 0, .4], { ...eu(0), braco: 'alto', rot: .5 }); balao(k, 'Só comentei', [-1.5, 1.8, .4]); k.pessoa([-.5, 0, .5], { ...eu(1), rot: -1 }); frase(k, ['não', ['voltou a', VERM]], [1.9, 1.15, -.3]); k.com('metal', () => { for (let i = 0; i < 6; i++) k.anel('#8a9298', [1.95 + Math.sin(i) * .02, 1 - i * .14, -.1], .07, .02, [0, i % 2 ? Math.PI / 2 : 0, 0]); k.cilindro('#3a4046', [1.95, 0, -.1], .26, .16, .22, 24); }); k.pessoa([3, 0, .5], { ...eu(2), rot: -1.4, mao: 'livro' }); acervo(k, -1.9, 4); },
    },
    {
      trilho: 'Os degraus', quando: 'Na prova', onde: 'Escadaria de leitura', titulo: ['Dito, pressuposto,', 'sugerido'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Pergunta que pede informação explícita se responde localizando. Pergunta que pede conclusão exige três coisas: a pista, o que liga a pista à conclusão e o limite da leitura. Interpretação não é opinião livre. O texto afirma, pressupõe e sugere; diga sempre de qual andar veio a resposta.',
      gancho: '', camera: { ang: -5, alt: 17, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Afirma', em: [-2.1, 1.6, .6], nota: 'Localize antes de concluir.O dito é o chão da resposta.' }, { t: 'Pressupõe', em: [0, 2.35, .1], nota: 'Aponte a palavra que carrega a informação de base.' }, { t: 'Sugere', em: [2.1, 3.05, -.4], nota: 'Mostre a situação que autoriza, e até onde ela autoriza.' }],
      cena: k => { k.com('marmore', () => { for (let i = 0; i < 3; i++) k.bloco(['#d8e4e0', '#c4d8d4', '#aecac6'][i], [-2.1 + i * 2.1, 0, -.2], [2.1, .22 + i * .62, 1.7]); for (let i = 0; i < 2; i++) for (let j = 1; j < 3; j++) k.bloco('#e8efec', [-1.3 + i * 2.1 + j * .17, .22 + i * .62, .2], [.17, j * .2, .7]); }); k.pessoa([-2.4, .22, 0], { ...eu(1), mao: 'livro', rot: .6 }); k.pessoa([.1, .84, -.1], { ...eu(0), rot: .5, braco: 'alto' }); k.pessoa([2.3, 1.46, -.2], { ...eu(2), rot: -.3, mao: 'livro' }); k.mesa([-1.6, .22, -.5], .7, .5, { h: .4 }); k.com('metal', () => { k.anel('#8a9298', [3.05, 2.2, .3], .2, .03, [0, 0, 0]); k.viga('#6a4630', [3.05, 2, .3], [2.85, 1.66, .3], .03); }); for (let i = 0; i < 4; i++) k.livro([-2.9 + (i % 2) * .3, .24, .4 + Math.floor(i / 2) * .3], .16, [VERM, AZUL, OURO, VERDE][i], i); },
    },
  ],
};

export const intertexto: Narrativa = {
  id: 'summary-entendimento-de-texto-intertextualidade-e-interdiscursividade', nome: 'Intertextualidade e Interdiscursividade', materia: 'entendimento',
  fecho: 'Aponte a pista, mostre o que mudou e diga para que serve. Reconhecer a referência é só o começo.',
  atos: [
    {
      trilho: 'O provérbio', quando: 'O texto de origem', onde: 'Banco da praça', titulo: ['Quem espera', 'sempre alcança'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['passaros'],
      texto: 'Você já ouviu alguém dizer: quem espera sempre alcança. A fórmula mora na memória de muita gente, e é isso que permite retomá-la. Intertextualidade é um texto que chama outro de modo reconhecível: palavras, estrutura, cena. Só o mesmo tema não basta.',
      gancho: 'E se trocarem o final?', camera: { ang: -5, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A fórmula', em: [.3, 2.4, .3], nota: 'O texto de origem precisa ser demonstrável, não só parecido no assunto.' }, { t: 'Quem espera', em: [-2, 1.75, .4], nota: 'Na promessa do provérbio, a espera é uma virtude recompensada.' }],
      cena: k => { praca(k); k.pessoa([-2, 0, .3], { ...eu(0), barba: true, chapeu: 'boina', sentada: true, rot: .8 }); k.pessoa([-.9, 0, .7], { ...eu(1), sentada: true, rot: -.9, esc: 1.15 }); balao(k, 'Quem espera\nsempre alcança', [-.5, 1.5, .2], { lado: -1 }); k.pessoa([2, 0, .6], { ...eu(2), andando: true, rot: -1.2, mao: 'saco' }); k.poste([1.2, 0, -.4], 2.2); for (let i = 0; i < 7; i++) k.esfera('#d8c8b0', [.4 + (i % 4) * .22, .05, .9 + Math.floor(i / 4) * .2], .05, [1.5, .9, 1], 2); },
    },
    {
      trilho: 'A virada', quando: 'Paródia', onde: 'Balcão da biblioteca', titulo: ['Quem espera', 'perde o prazo'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Quem espera perde o prazo de devolver.” A campanha mantém o começo e troca o fim. A espera deixa de ser virtude e vira atraso: o sentido se desloca, com humor e crítica. Isso é paródia. Se a ideia central continuasse a mesma com outras palavras, seria paráfrase.',
      gancho: 'Toda citação concorda com o original?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O que ficou', em: [-1.6, 2.6, -.4], nota: 'O começo idêntico faz o leitor lembrar do provérbio.' }, { t: 'O que mudou', em: [1.4, 2.6, -.4], nota: 'A troca subverte a promessa e reforça o pedido de devolução.' }],
      cena: k => { acervo(k, -1.95, 4); frase(k, ['Quem espera', ['perde o prazo', VERM]], [0, 1.55, -.6], { h: .42 }); balcao(k, -.1, .35, eu(1)); k.pessoa([1.7, 0, .7], { ...eu(0), andando: true, mao: 'livro', rot: -1.4 }); for (let i = 0; i < 7; i++) k.bloco([VERM, AZUL, OURO, VERDE][i % 4], [-2.3, i * .09, .5], [.5, .085, .36], [0, i * .2, 0]); k.pessoa([-3, 0, .6], { ...eu(3), rot: 1.2 }); k.relogio([2.9, 1.9, -1], .32, 6); },
    },
    {
      trilho: 'As aspas', quando: 'Citação e alusão', onde: 'Tribuna', titulo: ['Citar', 'não é concordar'], luz: 'noite', chao: 'palco', fundo: 'nave', som: ['multidao'],
      texto: 'Citação vem com fonte; alusão só pisca para quem reconhece; epígrafe abre o texto e orienta a leitura. E atenção: o autor pode citar para apoiar, contestar ou ironizar. As aspas mostram de quem é a voz, não de que lado ela está. Leia a avaliação que acompanha.',
      gancho: 'Dá para retomar sem citar ninguém?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Quem cita', em: [-1.3, 2.35, .1], nota: 'Traz a voz do outro para sustentar ou para refutar.' }, { t: 'A voz citada', em: [1.5, 2.75, -.5], nota: 'As aspas separam as vozes; a adesão está nas palavras em volta.' }],
      cena: k => { k.palanque([-1.3, 0, 0], 1.3); k.pessoa([-1.3, .4, -.1], { ...eu(0), braco: 'alto', rot: .5 }); tela(k, [1.5, .75, -.8], 1.7, 1.7, q => { q.bloco('#efe4cc', [0, 0, 0], [1.7, 1.7, .006]); for (const s of [-1, 1]) for (const d of [0, .17]) { q.esfera('#1f6a64', [s * .6 + d - .08, s < 0 ? 1.35 : .28, .02], .075, [1, 1, .3], 3); q.viga('#1f6a64', [s * .6 + d - .08 + (s < 0 ? -.05 : .05), s < 0 ? 1.38 : .25, .02], [s * .6 + d - .08 + (s < 0 ? .03 : -.03), s < 0 ? 1.53 : .1, .02], .025); } for (let i = 0; i < 4; i++) q.bloco('#4a4038', [0, 1.05 - i * .17, .01], [1.1 - (i % 2) * .25, .045, .006]); }, { ouro: true }); for (let i = 0; i < 7; i++) k.pessoa([-2.8 + i * .9, 0, 1.1 + (i % 2) * .25], { ...eu(i), rot: Math.PI, esc: 1.2 }); k.foco = { em: [0, 2.6, 1.3], forca: 15, cor: '#ffe0b0' }; },
    },
    {
      trilho: 'O decreto', quando: 'Interdiscursividade', onde: 'Pátio, no recreio', titulo: ['Fica estabelecido:', 'alegria'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'sino'],
      texto: '“Fica estabelecido que a alegria deverá comparecer ao recreio.” Nenhuma lei foi citada, mas você ouviu a voz da lei. Interdiscursividade é isso: um modo social de dizer, jurídico, religioso, científico, entra em outra situação. Aqui a autoridade vira brincadeira.',
      gancho: 'E quando as duas coisas aparecem juntas?', camera: { ang: 5, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O tom da lei', em: [-1.5, 2.7, 0], nota: 'Passiva, obrigação, solenidade: marcas de um discurso, não de um texto.' }, { t: 'O recreio', em: [1.7, 1.75, .7], nota: 'A autoridade foi transferida para o cotidiano. O efeito é leve.' }],
      cena: k => { k.placa('Fica estabelecido\nque a alegria deverá\ncomparecer', [-1.5, .95, -.2], { w: 2, h: 1.25, fundo: '#f4e6c4', tinta: '#4a2a20', pes: true }); k.com('metal', () => k.cilindro('#a82a2a', [-.75, 1.1, -.12], .13, .04, .13, 22, [Math.PI / 2, 0, 0])); k.pessoa([-2.9, 0, .3], { ...eu(0), chapeu: 'cartola', cor: '#2f3440', mao: 'livro', rot: .7 }); for (let i = 0; i < 6; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...eu(i), braco: i % 2 ? 'alto' : undefined, andando: true, esc: 1.15 }), (g, t) => { const a = t * .6 + i * 1.047; g.position.set(1.7 + Math.cos(a) * 1.2, Math.abs(Math.sin(t * 3 + i)) * .06, .4 + Math.sin(a) * .7); g.rotation.y = -a; }); k.vivo(() => k.esfera('#e8503a', [0, 0, 0], .12, [1, 1, 1], 3), (g, t) => { g.position.set(1.7, .12 + Math.abs(Math.sin(t * 2)) * .8, .4); }); k.predio([1.8, 0, -2.2], 1.9, { w: 3.6, d: .7, cor: '#f0d8a8' }); k.arvore([-3.6, 0, -1.1], 1.6); },
    },
    {
      trilho: 'O caminho', quando: 'Pista, comparação, efeito', onde: 'Mesa de leitura', titulo: ['Um texto', 'ou um modo de falar?'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Pergunte: a referência aponta para um enunciado específico ou para um jeito social de falar? As duas podem conviver: um anúncio cita um provérbio e ainda usa a linguagem da eficiência. Depois explique em três passos: a pista, a mudança de sentido e a função.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Texto', em: [-1.8, 2.2, -.3], nota: 'Intertextualidade: há um enunciado de origem que se pode apontar.' }, { t: 'Discurso', em: [1.8, 2.2, -.3], nota: 'Interdiscursividade: há vocabulário, tom e organização de uma esfera.' }],
      cena: k => { k.mesa([0, 0, .5], 2.5, .9, { h: .5 }); k.livro([-.6, .52, .5], .42, VERM, .1); k.livro([.6, .52, .5], .42, AZUL, -.1); elo(k, [-.6, .75, .5], [.6, .75, .5], '#e0a030', .5); frase(k, [['texto', VERM]], [-1.8, 1.3, -.5], { h: .42 }); frase(k, [['discurso', AZUL]], [1.8, 1.3, -.5], { h: .42 }); k.pessoa([0, 0, -.2], { ...eu(1), rot: 0 }); k.pessoa([-2.3, 0, .6], { ...eu(0), rot: 1.2, mao: 'livro' }); k.pessoa([2.3, 0, .6], { ...eu(2), rot: -1.2, braco: 'alto' }); k.velas(3, [1.05, .52, .35], .1); k.foco = { em: [0, 2.1, 1.3], forca: 15, cor: '#ffd8a0' }; },
    },
  ],
};

export const generos: Narrativa = {
  id: 'summary-entendimento-de-texto-generos-textuais', nome: 'Gêneros Textuais', materia: 'entendimento',
  fecho: 'Não olhe só para a forma nem só para o suporte. Pergunte quem fala, a quem e para fazer o quê.',
  atos: [
    {
      trilho: 'A receita', quando: 'Um conjunto de marcas', onde: 'Cozinha', titulo: ['Título, ingredientes,', 'preparo'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['fogo'],
      texto: 'Título de prato, lista de ingredientes, sequência de preparo: reunidas, essas marcas orientam uma atividade na cozinha, e você reconhece a receita. Gênero é forma relativamente estável, ligada a uma prática social. Mas nem todo texto que fala de comida é receita.',
      gancho: 'A internet é um gênero?', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A receita', em: [1.7, 2.55, -.7], nota: 'O conjunto identifica; um traço isolado engana.' }, { t: 'A prática', em: [-.62, 2.05, .1], nota: 'Texto que existe para alguém fazer alguma coisa.' }],
      cena: k => { k.com('marmore', () => k.bloco('#efeae0', [-.4, .55, .5], [2.8, .07, .8])); k.com('madeira', () => { for (let i = 0; i < 4; i++) k.bloco('#7fa59a', [-1.45 + i * .7, 0, .5], [.68, .55, .72]); }); k.pessoa([-.62, 0, .02], { ...eu(1), cor: '#f4f0e6', chapeu: 'lenco', rot: .2, esc: 1.85 }); k.com('metal', () => k.cilindro('#c8ccd0', [-.1, .62, .58], .16, .16, .27, 28)); k.vivo(() => { k.esfera('#f0dca8', [0, 0, 0], .2, [1, .35, 1], 3); k.viga('#8a5f3c', [.05, .05, 0], [.22, .45, 0], .02); }, (g, t) => { g.position.set(-.1, .76, .58); g.rotation.y = t * 1.6; }); for (let i = 0; i < 4; i++) k.esfera('#f4e2cc', [.35 + i * .15, .68, .45 + (i % 2) * .12], .065, [1, 1.25, 1], 3); k.sacos(1, [-1.4, .5], .1); k.jarro([-1.45, .62, .5], .55, '#f4f0e6'); k.placa('Bolo\n\n3 ovos\n2 xícaras de farinha\nMisture. Asse.', [1.7, .85, -.8], { w: 1.4, h: 1.4, fundo: '#fff8e6', tinta: '#5a3a28', pes: true }); k.com('metal', () => { k.bloco('#d8dcde', [-2.9, 0, -.3], [.95, .95, .8]); k.bloco('#23262c', [-2.9, .2, .11], [.7, .45, .02]); }); k.bloco('#f0a040', [-2.9, .28, .125], [.5, .25, .01]); k.pessoa([2.9, 0, .6], { ...eu(2), rot: -1.2, esc: 1.2 }); },
    },
    {
      trilho: 'O suporte', quando: 'Onde o texto circula', onde: 'Banca e tela', titulo: ['O jornal', 'não é o gênero'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'A mesma página de jornal ou de site abriga notícia, anúncio, editorial, receita. Suporte é onde o texto mora; gênero é o que ele faz na vida social. Saudação, pedido e despedida podem ser carta ou e-mail, conforme circulam. E nem tudo no jornal é a opinião do jornal.',
      gancho: 'E tipo de texto, é a mesma coisa?', camera: { ang: 5, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O suporte', em: [-1.6, 2.6, -.3], nota: 'Papel, tela, muro: meio de circulação, não gênero.' }, { t: 'Vários gêneros', em: [1.6, 2.95, -.6], nota: 'Observe propósito, público e organização de cada bloco.' }],
      cena: k => { k.com('metal', () => { k.bloco('#2f6a5a', [-1.6, 0, -.6], [2, 1.9, .9]); k.bloco('#255548', [-1.6, 1.9, -.4], [2.3, .1, 1.5]); }); k.bloco('#1f2a28', [-1.6, .75, -.14], [1.6, .95, .02]); k.pessoa([-1.6, .2, -.02], { ...eu(0), rot: 0, esc: 1.4 }); k.bloco('#255548', [-1.6, 0, .16], [2, .78, .1]); k.placa('JORNAIS', [-1.6, 1.66, .3], { w: 1.4, h: .24, fundo: '#fbf5e6', tinta: '#255548' }); for (let i = 0; i < 10; i++) { const x = -2.45 + (i % 5) * .42, y = .12 + Math.floor(i / 5) * .34; k.bloco('#f4eee0', [x, y, .24], [.34, .3, .02], [-.12, 0, 0]); k.bloco('#2a2a2c', [x, y + .22, .27], [.28, .035, .01]); k.bloco([VERM, OURO, AZUL][i % 3], [x, y + .06, .27], [.2, .12, .01]); } k.placa('notícia', [1.6, 2.15, -.6], { w: 2, h: .34, fundo: '#fffdf6', tinta: '#2a2430' }); k.placa('editorial', [1.1, 1.3, -.6], { w: .96, h: .8, fundo: '#efe6d0', tinta: '#2a2430' }); k.placa('anúncio', [2.12, 1.3, -.6], { w: .96, h: .8, fundo: '#e8b040', tinta: '#7a2a1a' }); k.placa('receita', [1.6, .85, -.6], { w: 2, h: .4, fundo: '#dcebe0', tinta: '#2f5a4a' }); k.com('madeira', () => { for (const s of [-1, 1]) k.bloco('#6a4630', [1.6 + s * 1.06, 0, -.62], [.08, 2.6, .1]); }); k.pessoa([.3, 0, .5], { ...eu(1), rot: Math.PI - .5, mao: 'livro', corMao: '#f4eee0' }); k.pessoa([2.4, 0, .6], { ...eu(3), rot: Math.PI + .3 }); },
    },
    {
      trilho: 'O tipo', quando: 'Cinco modos', onde: 'Oficina de textos', titulo: ['Narrar, descrever,', 'expor, argumentar, instruir'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Receita é gênero; instruir é tipo. Numa receita, “a massa deve ficar lisa” descreve, e “misture até eliminar os grumos” orienta. Num editorial, contar o fechamento de uma sala pode preparar o argumento. Os tipos se misturam; pergunte qual função ocupa o centro.',
      gancho: 'E o tom, quem decide?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Os tipos', em: [0, 2.6, -.5], nota: 'Modos de organizar sequências: narração, descrição, exposição, argumentação, injunção.' }, { t: 'O gênero', em: [0, .95, .95], nota: 'Combina vários tipos e dá destaque a um deles.' }],
      cena: k => { const T = ['narração', 'descrição', 'exposição', 'argumento', 'injunção'], C = ['#8a4a6a', '#3f7a6a', AZUL, VERM, OURO]; T.forEach((t, i) => { const x = -2.8 + i * 1.4; k.com('metal', () => { k.cilindro(C[i], [x, .85, -.7], .42, .85, .42, 28); k.cone(C[i], [x, .62, -.7], .16, .2, 20); k.cilindro('#5a6066', [x, .45, -.7], .1, .42, .14, 18); for (const s of [-1, 1]) k.viga('#5a6066', [x + s * .36, 0, -.7], [x + s * .36, .9, -.7], .025); }); k.placa(t, [x, 1.15, -.27], { w: .78, h: .24, fundo: '#fffaf0', tinta: C[i] }); k.vivo(() => k.bloco(C[i], [0, 0, 0], [.2, .015, .14]), (g, t2) => { const f = (t2 * .3 + i * .2) % 1; g.position.set(x + (0 - x) * f * f, .42 - f * .05, -.6 + f * 1.05); g.rotation.set(f * 4, f * 3, 0); }); }); k.com('madeira', () => k.bloco('#7a5638', [0, 0, .55], [1.7, .32, .7])); k.livro([0, .34, .55], .5, '#2f5a4a', 0); k.pessoa([-1.6, 0, .7], { ...eu(0), rot: 1.2, braco: 'alto' }); k.pessoa([1.6, 0, .7], { ...eu(1), rot: -1.2 }); },
    },
    {
      trilho: 'O tom', quando: 'Registro e situação', onde: 'Corredor da faculdade', titulo: ['“Oi, a sala mudou”', 'serve para quem?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Oi, a sala mudou; vamos para o bloco B?” cai bem no grupo de colegas. Um comunicado institucional precisa dizer quem avisa, o quê e a partir de quando. Informalidade não é erro: é adequada ou não ao interlocutor, à situação e ao objetivo.',
      gancho: 'E se um poema se vestir de receita?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Entre colegas', em: [-1.7, 2.75, .4], nota: 'Curto e íntimo: cumpre o objetivo naquele grupo.' }, { t: 'No mural', em: [1.9, 2.55, -.5], nota: 'Público diverso pede identificação e informação organizada.' }],
      cena: k => { for (let i = 0; i < 3; i++) k.pessoa([-2.5 + i * .8, 0, .4 + (i % 2) * .35], { ...eu(i), rot: [.9, 0, -.9][i], mao: i === 1 ? undefined : 'livro' }); balao(k, 'Oi, a sala mudou', [-1.7, 1.75, .4]); k.placa('COMUNICADO\n\nA turma passa ao bloco B\na partir de hoje.\nA Secretaria', [1.9, .95, -.6], { w: 1.9, h: 1.3, fundo: '#fffdf6', tinta: '#2a2430', pes: true }); k.com('madeira', () => { k.bloco('#6a4630', [1.9, .88, -.64], [2.05, .07, .08]); k.bloco('#6a4630', [1.9, 2.25, -.64], [2.05, .07, .08]); }); k.pessoa([1.2, 0, .6], { ...eu(3), rot: Math.PI - .4 }); k.pessoa([2.6, 0, .5], { ...eu(4), rot: Math.PI + .3 }); porta(k, -.2, -1.2, { c: '#3f7a6a', placa: 'Bloco B' }); },
    },
    {
      trilho: 'A mistura', quando: 'Gêneros em movimento', onde: 'Cozinha do poeta', titulo: ['Duas doses', 'de saudade'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['fogo'],
      texto: 'Se a lista pede “duas doses de saudade”, a forma é de receita e a finalidade é literária. Gênero não é molde imutável: um poema pode vestir a roupa de outro para falar de afeto. Reúna pistas que apontem na mesma direção antes de dar o nome.',
      gancho: '', camera: { ang: -5, alt: 15, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A forma', em: [-1.6, 2.45, -.4], nota: 'Lista e imperativo: roupa de receita.A aparência levanta a hipótese.' }, { t: 'O propósito', em: [.9, 1.95, .2], nota: 'Falar de afeto: o sentido figurado revela o poema.' }],
      cena: k => { k.placa('Receita\n\n2 doses de saudade\nMisture devagar', [-1.6, .85, -.5], { w: 1.6, h: 1.25, fundo: '#fff4dc', tinta: '#8a2d3a', pes: true }); k.mesa([.8, 0, .6], 1.8, .8, { h: .5, papeis: 1 }); k.pessoa([.9, 0, -.05], { ...eu(0), rot: 0, braco: 'alto' }); k.com('metal', () => k.cilindro('#c8864a', [.8, .52, .6], .17, .22, .24, 28)); for (let i = 0; i < 6; i++) k.vivo(() => { for (const s of [-1, 1]) k.esfera('#e8606a', [s * .035, .03, 0], .048, [1, 1, .6], 2); k.chapa('#e8606a', [[-.08, .02], [.08, .02], [0, -.09]], [0, 0, 0], 0, .05); }, (g, t) => { const f = (t * .18 + i / 6) % 1; g.position.set(.8 + Math.sin(f * 6 + i) * .18, .75 + f * 1.4, .6); g.scale.setScalar(Math.sin(f * Math.PI) + .01); }); k.velas(2, [1.45, .52, .5], .08); k.jarro([.15, .52, .55], .5, '#3f6a8a'); k.pessoa([2.7, 0, .5], { ...eu(1), rot: -1, sentada: true, mao: 'livro' }); k.foco = { em: [.8, 2, 1.4], forca: 14, cor: '#ffc890' }; },
    },
  ],
};

export const generosNarrativos: Narrativa = {
  id: 'summary-entendimento-de-texto-generos-narrativos-e-niveis-de-compreensao', nome: 'Gêneros Narrativos', materia: 'entendimento',
  fecho: 'Quem conta escolhe o que mostrar, em que ordem e com que voz. Ler bem é enxergar essas escolhas.',
  atos: [
    {
      trilho: 'Lia', quando: 'O enredo', onde: 'Biblioteca fechada', titulo: ['Lia encontra', 'a porta fechada'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['vento', 'passaros'],
      texto: 'Lia encontra a biblioteca fechada, descobre um aviso escondido e sai à procura de outro lugar para estudar. O fechamento cria o obstáculo; a descoberta muda o que ela sabe; a busca leva a ação adiante. Personagem, tempo, espaço, narrador: os elementos já estão todos aqui.',
      gancho: 'Quem está contando isso?', camera: { ang: -5, alt: 15, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O obstáculo', em: [.3, 2.5, -.5], nota: 'É a complicação que põe o enredo em movimento.' }, { t: 'O aviso', em: [2, 1.5, .1], nota: 'Localizar que ela leu é explícito; o que ela sentiu, só com indício.' }],
      cena: k => { k.predio([.5, 0, -1.4], 2.6, { w: 4.4, d: 1, cor: '#e8d8b8' }); k.em([.3, 0, -.78], () => porta(k, 0, 0, { c: '#7a4a30', cadeado: true, w: 1.1, h: 1.6 })); k.placa('Biblioteca', [.3, 1.85, -.75], { w: 1.9, h: .34, fundo: VERDE, tinta: '#fffaf0' }); k.pessoa([-.5, 0, .4], { ...eu(1), cor: '#e8a030', saia: undefined, calca: '#3a4a6a', mao: 'mala', rot: 2.5 }); for (let i = 0; i < 4; i++) k.moita([1.5 + i * .4, 0, -.1 + (i % 2) * .2], .34); k.placa('AVISO', [2, .55, -.05], { w: .6, h: .4, fundo: '#fffdf6', tinta: '#a83228' }); k.arvore([-3.1, 0, -.6], 1.7); k.poste([3.3, 0, .3], 2.2); k.bancos(1, [-2.2, .6], 1); },
    },
    {
      trilho: 'O foco', quando: 'Quem vê', onde: 'A mesma porta, três vezes', titulo: ['Parou', 'ou temia?'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Lia parou diante da porta” mostra uma ação, como uma câmera. “Lia temia perder o lugar” entra na cabeça dela. Se fosse “Eu parei”, só saberíamos o que Lia sabe. Uma frase não basta para chamar o narrador de onisciente, e narrador não é o autor.',
      gancho: 'Dá para confiar em quem narra?', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'De fora', em: [-2.2, 2.45, .2], nota: 'Terceira pessoa que registra apenas ações observáveis.' }, { t: 'Por dentro', em: [0, 3, .2], nota: 'Terceira pessoa com acesso ao pensamento da personagem.' }, { t: 'Eu', em: [2.2, 2.45, .2], nota: 'Primeira pessoa: participa e só conta o que consegue conhecer.' }],
      cena: k => { for (let i = 0; i < 3; i++) { const x = -2.2 + i * 2.2; porta(k, x + .35, -.8, { c: ['#5a6a78', '#8a5a7a', '#3f7a6a'][i], w: .8, h: 1.55, cadeado: true }); k.pessoa([x - .2, 0, .3], { ...eu(1), cor: '#e8a030', saia: undefined, calca: '#3a4a6a', rot: i === 2 ? .2 : 2.4 }); if (i < 2) k.bloco('#c8d0d0', [x + 1.1, 0, -.4], [.05, 1.9, 1.6]); } k.com('metal', () => { k.bloco('#2a2e34', [-3, 1.05, .8], [.34, .26, .24], [0, .7, 0]); k.cilindro('#1a1c20', [-2.8, 1.1, .68], .08, .16, .1, 18, [Math.PI / 2, .7, 0]); for (const a of [0, 2.1, 4.2]) k.viga('#4a5056', [-3, 1.05, .8], [-3 + Math.cos(a) * .3, 0, .8 + Math.sin(a) * .3], .018); }); balao(k, 'E se eu perder\no lugar?', [0, 1.75, .3], { pensa: true, fundo: '#efe4f4' }); balao(k, 'Eu parei', [2.2, 1.75, .3], { lado: -1 }); },
    },
    {
      trilho: 'Os três atrasos', quando: 'Confiabilidade', onde: 'Ponto de encontro', titulo: ['“Nunca chego', 'atrasado”'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'O narrador garante: “Nunca chego atrasado”. Páginas depois, conta três atrasos seus. Alguma coisa não fecha. Pode ser memória, autoimagem, informação parcial. Primeira pessoa não garante verdade nem prova mentira: confronte a voz com os fatos que ela mesma mostra.',
      gancho: 'E a ordem dos fatos, é a verdadeira?', camera: { ang: 5, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O que ele diz', em: [-1.4, 2.8, .4], nota: 'A versão do narrador, com interesse próprio.' }, { t: 'O que o relato mostra', em: [1.6, 2.6, -.3], nota: 'Três atrasos: a discrepância pede interpretação, não sentença.' }],
      cena: k => { k.pessoa([-1.6, 0, .4], { ...eu(0), braco: 'alto', rot: .5 }); balao(k, 'Nunca chego atrasado', [-1.3, 1.8, .4]); for (let i = 0; i < 3; i++) { const x = .7 + i * 1; k.com('metal', () => { k.viga('#3a4a46', [x, 0, -.4], [x, 1.5, -.4], .04); k.cilindro('#3a4a46', [x, 0, -.4], .18, .08, .1, 20); }); k.relogio([x, 1.85, -.36], .32, 8.4 + i * .35); } for (let i = 0; i < 3; i++) k.pessoa([.9 + i * .85, 0, .7], { ...eu(i + 2), rot: -1.1 + i * .15, esc: 1.45 }); k.arvore([-3.4, 0, -.9], 1.6); k.rua(4, -2.6, { tipo: 'sobrado', lado: 1, x: -1.5 }); },
    },
    {
      trilho: 'A ordem', quando: 'História e discurso', onde: 'Trilho do tempo', titulo: ['Primeiro o fim,', 'depois a manhã'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['trem', 'vento'],
      texto: 'O relato pode abrir com Lia já em outra biblioteca e só então voltar à manhã da porta fechada: é a analepse, o flashback. Adiantar um fato é prolepse. “Meses depois” salta um intervalo: elipse. Tempo da história é a ordem dos fatos; tempo do discurso, a ordem em que você os recebe.',
      gancho: 'E a voz da personagem, onde fica?', camera: { ang: -4, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Volta', em: [-1.2, 2.65, -.2], nota: 'Analepse: o discurso recua para um momento anterior da história.' }, { t: 'Salto', em: [1.8, 2.45, -.2], nota: 'Elipse: o tempo passa na história e nada é narrado.' }],
      cena: k => { k.trilhos([-6, .3], [6, .3]); k.vivo(() => k.trem(2, .62, '#2f5a78'), (g, t) => { g.position.set(-1 + Math.sin(t * .25) * 2, .02, .3); }); const P = [['manhã', -2.5, OURO], ['aviso', -.1, VERM], ['outra biblioteca', 2.3, AZUL]] as const; for (const [t, x, c] of P) { k.placa(t, [x, 1.05, -.6], { w: t.length > 8 ? 1.5 : .95, h: .34, fundo: c, tinta: '#fffaf0', pes: true }); k.com('pedra', () => k.bloco('#b8b0a0', [x, 0, -.75], [1.5, .14, .6])); } elo(k, [2.3, 1.5, -.55], [-2.5, 1.5, -.55], '#e08050', .75); k.pessoa([-2.1, .14, -.85], { ...eu(1), cor: '#e8a030', saia: undefined, calca: '#3a4a6a', rot: .4, esc: 1.25 }); k.pessoa([2.8, .14, -.9], { ...eu(1), cor: '#e8a030', saia: undefined, calca: '#3a4a6a', mao: 'livro', rot: -.4, esc: 1.25 }); k.arvore([-3.7, 0, -1.4], 1.4); },
    },
    {
      trilho: 'As vozes', quando: 'Direto, indireto, livre', onde: 'Degraus da biblioteca', titulo: ['Voltaria', 'amanhã?'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['vento'],
      texto: '“Lia disse que voltaria” é indireto: o narrador integra a fala. Com aspas ou travessão, é direto. E em “A porta continuava fechada. Voltaria amanhã? Que desperdício de manhã!” as vozes se misturam: indireto livre. Falta de travessão, sozinha, não prova. Procure a emoção dela.',
      gancho: '', camera: { ang: 5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O narrador', em: [-2, 2.1, .4], nota: 'Conduz a frase e o tempo verbal do indireto livre.' }, { t: 'Lia', em: [1.5, 1.85, .3], nota: 'A pergunta e a exclamação trazem a perspectiva da personagem.' }],
      cena: k => { k.com('pedra', () => { for (let i = 0; i < 3; i++) k.bloco('#c8c0ae', [1.2, i * .16, -.5 - i * .3], [3.4, .16, 1.3 - i * .1]); }); k.em([1.2, .48, -1.25], () => porta(k, 0, 0, { cadeado: true, w: 1.1, h: 1.6 })); k.pessoa([1.5, .16, .05], { ...eu(1), cor: '#e8a030', saia: undefined, calca: '#3a4a6a', sentada: true, rot: -.3 }); k.pessoa([-2, 0, .4], { ...eu(0), mao: 'livro', rot: .9 }); elo(k, [-1.8, 1.25, .4], [1.4, 1.35, .1], '#e0a030', .9); k.placa('Voltaria amanhã?', [-.1, 2.35, .1], { w: 1.8, h: .36, fundo: '#efe4f4', tinta: '#5a3a6a' }); k.arvore([-3.4, 0, -.9], 1.7); k.poste([3.4, 0, .2], 2.3); folhas(k); },
    },
  ],
};

export const naoVerbais: Narrativa = {
  id: 'summary-entendimento-de-texto-generos-nao-verbais-fundamentos-de-leitura', nome: 'Gêneros não Verbais', materia: 'entendimento',
  fecho: 'Primeiro diga o que se vê. Depois mostre a relação entre as partes. Só então conclua.',
  atos: [
    {
      trilho: 'A mesa', quando: 'Ler a composição', onde: 'Dentro do desenho', titulo: ['Mesa enorme,', 'cadeiras longe'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Uma mesa enorme ocupa o centro; as cadeiras, pequenas, ficam afastadas nas bordas. Descrever é dizer isso. Interpretar é propor que a cena fala de distância entre as pessoas e a decisão, se houver pistas de reunião. Tamanho e cor não têm significado fixo.',
      gancho: 'E o que ficou fora do quadro?', camera: { ang: -5, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O centro', em: [0, 2, .1], nota: 'Marca observável: posição e proporção chamam o olhar.' }, { t: 'A borda', em: [2.9, 1.35, .7], nota: 'A distância sustenta uma leitura de desigualdade, com outras evidências.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#7a4a2c', [0, 1.05, -.1], 1.75, .16, 1.8, 44); k.cilindro('#5f3822', [0, 0, -.1], .5, 1.05, .3, 28); }); for (let i = 0; i < 5; i++) k.bloco('#fbf8f0', [-.8 + i * .4, 1.22, .1 + (i % 2) * .3], [.24, .012, .32], [0, i, 0]); for (let i = 0; i < 7; i++) { const a = -.35 + i * .64, x = Math.cos(a) * 3, z = .1 + Math.sin(a) * 1.4; k.cadeira([x, 0, z], Math.atan2(-x, .1 - z), .75); if (i % 2 === 0) k.pessoa([x * .98, 0, z + .42], { ...eu(i), rot: Math.atan2(-x, .1 - z), esc: .85 }); } },
    },
    {
      trilho: 'O recorte', quando: 'Fotografia', onde: 'Praça cheia ou vazia?', titulo: ['O que a foto', 'não mostra'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Toda fotografia é um recorte: o enquadramento mostra uma parte e deixa o resto de fora. A mesma praça parece cheia ou vazia conforme o ângulo. Leitura rigorosa examina o visível, reconhece o limite e não preenche o espaço ausente com suposição.',
      gancho: 'E quando o desenho comenta a notícia?', camera: { ang: 5, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O quadro', em: [1.2, 2.45, .2], nota: 'Dentro da moldura, a praça parece lotada.' }, { t: 'Fora dele', em: [-2.4, 1.3, .3], nota: 'O vazio ao lado não aparece na foto; ela não prova o todo.' }],
      cena: k => { praca(k, -1.2); for (let i = 0; i < 8; i++) k.pessoa([.5 + (i % 4) * .48, 0, -.35 - Math.floor(i / 4) * .4], { ...eu(i), rot: 0, esc: 1.3 }); k.com('madeira', () => { for (const x of [.2, 2.25]) k.bloco('#23262c', [x, .15, .3], [.08, 1.8, .08]); for (const y of [.15, 1.9]) k.bloco('#23262c', [1.22, y, .3], [2.1, .08, .08]); }); k.pessoa([-.6, 0, 1.1], { ...eu(2), rot: 2.4, braco: 'alto' }); k.com('metal', () => { k.bloco('#2a2e34', [-.3, .8, .8], [.22, .16, .12], [0, 2.4, 0]); k.cilindro('#17191d', [-.23, .84, .72], .05, .1, .06, 16, [Math.PI / 2, 0, 0]); }); k.pessoa([-2.9, 0, .4], { ...eu(4), sentada: true, rot: .8, esc: 1.3 }); },
    },
    {
      trilho: 'A charge', quando: 'Um fato datado', onde: 'Portão da praça', titulo: ['Aberto a todos,', 'com cadeado'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['vento'],
      texto: 'Anunciam o fechamento de uma praça. No desenho, o portão leva a placa “Espaço aberto a todos”, e um cadeado. A charge comenta um acontecimento reconhecível, com exagero e contraste. O traço não decide o gênero: a ligação com o fato, sim.',
      gancho: 'E se não houver notícia nenhuma?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A promessa', em: [0, 2.85, .1], nota: 'A placa garante que qualquer pessoa pode entrar.' }, { t: 'O cadeado', em: [.65, 1.35, .3], nota: 'A imagem diz o contrário: a crítica nasce do choque.' }],
      cena: k => { k.com('pedra', () => { for (const s of [-1, 1]) { k.bloco('#c0b8a8', [s * 1.75, 0, 0], [.4, 2.1, .4]); k.esfera('#c0b8a8', [s * 1.75, 2.25, 0], .2, [1, 1, 1], 3); k.bloco('#b0a898', [s * 2.9, 0, 0], [1.9, .8, .25]); } }); k.com('metal', () => { for (let i = 0; i < 12; i++) k.viga('#2f4a44', [-1.45 + i * .264, .1, 0], [-1.45 + i * .264, 1.75 + Math.sin(i / 11 * Math.PI) * .3, 0], .025); for (const y of [.25, 1.5]) k.viga('#2f4a44', [-1.5, y, 0], [1.5, y, 0], .03); for (let i = 0; i < 10; i++) k.anel('#a8b0b6', [-.42 + i * .1, .95 - Math.sin(i / 9 * Math.PI) * .1, .08], .06, .016, [0, i % 2 ? 1.57 : 0, 0]); k.bloco('#d8a838', [.12, .6, .1], [.32, .28, .1]); k.anel('#a8b0b6', [.12, .9, .1], .1, .025, [0, 0, 0]); k.bloco('#2a2420', [.12, .68, .155], [.04, .1, .01]); }); k.placa('Espaço aberto a todos', [0, 2.12, .08], { w: 2.7, h: .42, fundo: '#3f7a4a', tinta: '#fffaf0' }); k.pessoa([-1.1, 0, .8], { ...eu(1), rot: 2.7 }); k.pessoa([-.35, 0, .95], { ...eu(0), rot: Math.PI, esc: 1.1, braco: 'alto' }); k.pessoa([1.3, 0, .8], { ...eu(3), rot: -2.8 }); for (const x of [-2.2, 0, 2.2]) k.arvore([x, 0, -1.7], 1.5); k.bancos(1, [.9, -1], 1); },
    },
    {
      trilho: 'O cartum', quando: 'Qualquer dia', onde: 'Mesa de café', titulo: ['Um fala,', 'o outro rola a tela'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'Uma pessoa tenta conversar; a outra só olha para o celular. Não é preciso saber de notícia nenhuma: a convivência é o tema. O cartum trata de situações gerais e envelhece devagar. Sem referência segura, não atribua a cena a ninguém famoso.',
      gancho: 'E quando a palavra briga com a imagem?', camera: { ang: 4, alt: 15, dist: 11.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Quem fala', em: [-1.1, 2.6, .3], nota: 'O gesto aberto mostra a tentativa de contato.' }, { t: 'Quem não ouve', em: [1.2, 1.95, .3], nota: 'A direção do olhar conta a história sem uma palavra.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#8a5f3c', [0, .55, .3], .62, .05, .62, 32); k.cilindro('#5a3a26', [0, 0, .3], .2, .55, .06, 18); }); for (const s of [-1, 1]) { k.cilindro('#f4f0e6', [s * .3, .6, .35], .06, .09, .08, 20); k.cilindro('#f4f0e6', [s * .3, .6, .35], .12, .012, .12, 22); k.fumaca([s * .3, .72, .35], '#f0ece4', .15); } k.pessoa([-1.1, 0, .3], { ...eu(0), sentada: true, braco: 'alto', rot: 1.4 }); k.pessoa([1.1, 0, .3], { ...eu(1), sentada: true, rot: -.7 }); k.com('metal', () => k.bloco('#17181c', [.88, .72, .55], [.14, .24, .02], [-.5, -.7, 0])); k.luzinha('#a8d8f0', [.86, .86, .5], .03); balao(k, '. . .', [-.9, 1.7, .3], { w: .8, h: .36 }); for (const s of [-1, 1]) { k.com('madeira', () => { k.cilindro('#8a5f3c', [s * 2.8, .5, -.7], .45, .04, .45, 28); k.cilindro('#5a3a26', [s * 2.8, 0, -.7], .15, .5, .05, 16); }); k.pessoa([s * 2.8, 0, -1.25], { ...eu(s + 3), sentada: true, rot: 0, esc: 1.35 }); } k.lampiao([0, 0, -1.4], 2); },
    },
    {
      trilho: 'O corredor', quando: 'Multimodalidade', onde: 'Corredor do prédio', titulo: ['“Caminho livre”', 'e as caixas'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'O cartaz promete “Caminho livre”. O corredor está cheio de caixas. Palavra e imagem se contradizem, e daí sai a crítica. Elas também podem se confirmar ou se completar. Descreva as marcas de cada modo e diga como interagem; só listar objetos não é ler.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A palavra', em: [0, 2.8, -.6], nota: 'O texto verbal afirma passagem.Sozinho, pareceria só um aviso.' }, { t: 'A cena', em: [1.5, 1.6, .5], nota: 'O obstáculo visível desmente a frase: tensão entre modos.' }],
      cena: k => { k.com('reboco', () => { for (const s of [-1, 1]) k.bloco('#d8e0dc', [s * 2.7, 0, -.6], [.14, 2.4, 2.4], [0, s * -.2, 0]); }); k.placa('Caminho livre', [0, 1.95, -.7], { w: 2.4, h: .5, fundo: VERDE, tinta: '#fffaf0' }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#4a3a2c', [s * 1.25, 0, -.72], [s * 1.25, 2.5, -.72], .04); }); for (let i = 0; i < 11; i++) k.com('madeira', () => k.bloco(i % 2 ? '#c89a64' : '#b8854f', [-1.4 + (i % 4) * .85 + (i > 7 ? .4 : 0), Math.floor(i / 4) * .52, -.2 + (i % 3) * .16], [.78, .5, .6], [0, (i % 3 - 1) * .12, 0])); for (let i = 0; i < 4; i++) k.bloco('#e8d8b0', [-1.4 + i * .85, .22, .13 + (i % 3) * .16], [.5, .05, .01]); k.pessoa([-1.9, 0, .9], { ...eu(1), mao: 'mala', rot: 2.2 }); k.pessoa([2, 0, .8], { ...eu(0), braco: 'alto', rot: -2.3 }); },
    },
  ],
};
