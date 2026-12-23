import type { Narrativa } from '../tipos';
import { TINTA } from '../kit';

const RETRATO = { pele: '#e0b08a' } as const;
const INDIGENA = { cor: '#a8643f', calca: '#a8643f', pele: '#a8643f' } as const;
const BURGUES = ['#7a2b33', '#3f5870', '#6b7352', '#c98a2e', '#5a3a6a'];
const PORTUGAL = ['#efe6d2', '#3f6c94', '#efe6d2'];

export const reforma: Narrativa = {
  id: 'summary-historia-reforma-religiosa', materia: 'historia', nome: 'A fé se divide',
  fecho: 'Lutero mexeu na salvação, Calvino na predestinação, Henrique VIII na obediência ao papa. Roma respondeu em Trento: corrigiu abusos, manteve os dogmas e mandou os jesuítas para as escolas e para as colônias.',
  atos: [
    {
      trilho: 'Indulgências', quando: 'Antes de 1517', onde: 'Terras alemãs', titulo: ['O perdão', 'tem caixinha'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino'],
      texto: 'Na praça, um pregador oferece indulgências: a remissão da pena temporal de pecados já perdoados. Campanhas de arrecadação prometem benefício espiritual para vivos e mortos em troca de contribuição. Há fé sincera na fila. Há também quem ache que estão cobrando pelo que não se vende.',
      gancho: 'Quem vai reclamar em voz alta?', camera: { ang: 16, alt: 20, dist: 14, alvo: [0, .8, .1] },
      rotulos: [{ t: 'O pregador', em: [-.4, 1.9, .2], nota: 'Promete benefício espiritual associado à contribuição. A prática alimenta o descontentamento.' }, { t: 'O cofre', em: [.9, 1.2, .8], nota: 'Recebe a arrecadação das campanhas. Lutero a considerava exploração da fé popular.' }, { t: 'A fila', em: [3.4, 1.3, 1.6], nota: 'A indulgência trata da pena de pecado já perdoado. Não é “comprar o perdão” do pecado em si.' }],
      cena: k => {
        k.rua(8, -3, { tipo: 'medieval' }); k.igreja([-4, 0, -2.6], 1.5, { gotica: true }); k.palanque([-.4, 0, 0], 1.8, TINTA.madeiraClara, '#7a2b33'); k.pessoa([-.4, .42, 0], { ...RETRATO, tunica: true, cor: '#efe6d2', mao: 'livro', braco: 'alto', esc: 1.35 }); k.estandarte([-1.6, 0, -.3], '#7a2b33', 2.4, TINTA.ouro);
        k.em([.9, 0, .8], () => { k.bloco('#5a3c26', [0, 0, 0], [.8, .42, .5]); k.moedas([-.15, .42, 0], 5); k.moedas([.2, .42, .05], 3); }); k.vivo(() => k.com('metal', () => k.cilindro(TINTA.ouro, [0, 0, 0], .07, .02, .07, 14)), (g, t) => { const u = (t * .5) % 1; g.position.set(1.5 - u * .6, 1.05 + Math.sin(u * 3.14) * .5 - u * .5, .9); g.rotation.x = t * 5; });
        for (let i = 0; i < 9; i++) k.pessoa([1.7 + i * .55, 0, 1 + Math.sin(i * .8) * .4], { ...RETRATO, cor: BURGUES[i % 5], saia: i % 3 === 1 ? '#6b5a48' : undefined, chapeu: i % 3 === 1 ? 'lenco' : 'boina', rot: -Math.PI / 2 }); k.multidao(12, [-2.2, 2.2], [3, 1.4], { ...RETRATO, cores: BURGUES, olhar: [-.4, 0] }); k.mercado(2, [3.4, -1.2], { cargas: ['pano', 'fruta'] }); for (const x of [-3.2, 2]) k.velas(4, [x, .3, -1.6], .2); k.fonte([-3.6, 0, .8], .7);
      },
    },
    {
      trilho: 'As 95 teses', quando: '1517', onde: 'Lutero, terras alemãs', titulo: ['Noventa e cinco', 'argumentos'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['sino', 'multidao', 'vento'],
      texto: 'Martinho Lutero, monge agostiniano, publica 95 teses contra a venda de indulgências. Para ele, a salvação vem da fé, e não de obras ou pagamentos: é a justificação pela fé. E cada cristão deve ler a Bíblia por si, na própria língua. A hierarquia da Igreja deixa de ser intermediária obrigatória.',
      gancho: 'Como a ideia se espalha?', camera: { ang: -14, alt: 18, dist: 12.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Lutero', em: [.5, 1.9, .3], nota: 'Monge agostiniano alemão. Critica as indulgências e acaba questionando a autoridade de Roma.' }, { t: 'As teses', em: [-.6, 2.2, -.6], nota: 'Publicadas em 1517. Marcam formalmente o começo da Reforma protestante.' }, { t: 'O príncipe', em: [3.6, 1.7, .8], nota: 'Fatores políticos e econômicos tornam a ruptura atrativa também para grupos poderosos.' }],
      cena: k => {
        k.em([-.4, 0, -1.4], () => { k.com('pedra', () => k.bloco('#a39a86', [0, 0, 0], [5, 3.6, .5])); k.telhado('#7f3a36', [0, 3.6, -.6], 5.2, 1.1, 1.8); k.bloco('#4e3524', [0, 0, .28], [1.5, 2.3, .1]); k.arco([0, 0, .3], { w: 1.9, h: 2.6 } as never); for (const x of [-.5, .5]) k.com('metal', () => k.bloco('#2b2522', [x, 1.1, .35], [.7, .06, .03])); for (const x of [-1.8, 1.8]) k.janela([x, 1.6, .28], .4, 1.1); });
        k.vivo(() => { k.bloco('#f3ead2', [0, 0, 0], [.72, 1, .02]); for (let i = 0; i < 12; i++) k.bloco('#5b5148', [-.02, .08 + i * .07, .015], [.52 - (i % 3) * .06, .014, .01]); }, (g, t) => { g.position.set(-.4, .95, -1.02); g.rotation.x = Math.sin(t * 1.2) * .015; });
        k.vivo(() => k.pessoa([0, 0, 0], { ...RETRATO, tunica: true, cor: '#3a2f2a', mao: 'martelo', braco: 'alto', rot: Math.PI * .85, esc: 1.45 }), (g, t) => { g.position.set(.45, 0, -.1); g.rotation.z = Math.max(0, Math.sin(t * 3)) * .04; }); k.multidao(14, [-1.6, 2], [4.4, 1.6], { ...RETRATO, cores: BURGUES, chapeu: 'boina', olhar: [-.4, -1] }); k.em([3.6, 0, .6], () => { k.pessoa([0, 0, 0], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, rot: -1.6, esc: 1.35 }); for (const z of [-.7, .7]) k.pessoa([.5, 0, z], { ...RETRATO, cor: '#7c8288', chapeu: 'elmo', mao: 'lanca', rot: -1.6, esc: 1.15 }); }); k.cipreste([-4.6, 0, -1], 1.3); k.casario(4, [5, -3], 1.4); k.casario(4, [-5.4, -3], 1.4);
      },
    },
    {
      trilho: 'A Bíblia na mão', quando: 'Século XVI', onde: 'Oficina e casa', titulo: ['O latim', 'perde o cadeado'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['maquinas', 'fogo'],
      texto: 'O livre exame pede uma Bíblia que o povo entenda. Em vez de só latim erudito, vêm traduções para as línguas locais. Ler deixa de ser tarefa exclusiva do clero. É uma mudança teológica com efeito político: se cada um interpreta, quem perde a palavra final é a hierarquia da Igreja.',
      gancho: 'E em outros lugares da Europa?', camera: { ang: 14, alt: 20, dist: 12, alvo: [0, .9, .1] },
      rotulos: [{ t: 'A tradução', em: [-1.8, 1.5, .6], nota: 'Do latim às línguas faladas. O acesso direto ao texto é um princípio luterano.' }, { t: 'As folhas', em: [1.6, 1.9, -.2], nota: 'Cópias do texto em língua local. A leitura sai do círculo do clero.' }, { t: 'A família lê', em: [.6, 1.1, 2.2], nota: 'O crente se relaciona com a escritura sem depender da hierarquia como intermediária.' }],
      cena: k => {
        k.mesa([-1.8, 0, .2], 1.8, .9, { papeis: 4, h: .55 }); k.livro([-2.1, .56, .2], .45, '#7a2b33'); k.pessoa([-1.8, 0, -.5], { ...RETRATO, tunica: true, cor: '#3a2f2a', mao: 'livro', esc: 1.4 }); k.velas(3, [-1.2, .56, .1], .12); k.prensa([1.6, 0, -.6], 1.3); k.pessoa([.6, 0, -.3], { ...RETRATO, cor: '#6b4a32', rot: 1.2, esc: 1.3 }); k.pessoa([2.8, 0, -.2], { ...RETRATO, cor: '#3f5870', chapeu: 'boina', rot: -1.2, esc: 1.3 });
        for (let i = 0; i < 6; i++) k.vivo(() => { k.bloco('#f3ead2', [0, 0, 0], [.34, .46, .012]); for (let j = 0; j < 5; j++) k.bloco('#5b5148', [0, .08 + j * .07, .01], [.24, .012, .006]); }, (g, t) => { const u = (t * .06 + i / 6) % 1; g.position.set(2 - u * 1.5, 1.2 + Math.sin(u * 3.14) * .8 - u * .3, -.2 + u * 2.1); g.rotation.set(Math.sin(t + i) * .5, t * .4 + i, 0); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 8) + .001); });
        k.em([.6, 0, 2.2], () => { k.bloco(TINTA.madeira, [0, 0, 0], [1.3, .24, .4]); k.pessoa([-.35, .1, 0], { ...RETRATO, cor: '#6b7352', sentada: true, mao: 'livro', barba: true, esc: 1.25 }); k.pessoa([.3, .1, 0], { ...RETRATO, cor: '#8c6a5a', saia: '#5b4a3c', chapeu: 'lenco', sentada: true, rot: -.5, esc: 1.2 }); for (const x of [-.4, .35]) k.pessoa([x, 0, .8], { ...RETRATO, cor: '#c98a2e', sentada: true, rot: Math.PI, esc: .8 }); }); k.estante([-3.8, 0, -1.8], 1.7, 2.3); k.estante([3.9, 0, -1.6], 1.5, 2.1, -.3);
      },
    },
    {
      trilho: 'Calvino', quando: 'A partir da década de 1530', onde: 'Suíça', titulo: ['Trabalho', 'como sinal'], luz: 'inverno', chao: 'cidade', fundo: 'montanhas', som: ['sino', 'maquinas', 'multidao'],
      texto: 'Na Suíça, João Calvino defende a predestinação: Deus já decidiu quem será salvo, e nada do que a pessoa faça muda isso. Trabalho duro, disciplina e vida simples podem ser sinal de graça, sem garantia. Séculos depois, Max Weber ligaria essa ética ao desenvolvimento do capitalismo.',
      gancho: 'E se o motivo for um casamento?', camera: { ang: -16, alt: 20, dist: 14, alvo: [0, .8, .1] },
      rotulos: [{ t: 'Calvino', em: [-2.8, 1.9, .4], nota: 'Desenvolve a doutrina da predestinação: a salvação não depende das ações da pessoa.' }, { t: 'A oficina', em: [1, 1.8, .6], nota: 'Trabalho disciplinado e vida frugal como sinais possíveis, nunca garantidos, da graça.' }, { t: 'O livro de contas', em: [3.8, 1.5, 1.4], nota: 'Max Weber, sociólogo, faria séculos depois a ligação entre essa ética e o capitalismo.' }],
      cena: k => {
        k.igreja([-4, 0, -3], 1.35, { gotica: true }); k.rua(6, -3.2, { tipo: 'medieval', x: 1.6 }); k.palanque([-2.8, 0, .1], 1.2, TINTA.madeira); k.pessoa([-2.8, .42, .1], { ...RETRATO, tunica: true, cor: '#201c1b', chapeu: 'boina', barba: true, mao: 'livro', esc: 1.4 }); for (let i = 0; i < 12; i++) k.pessoa([-4.2 + (i % 4) * .8, 0, 1.4 + Math.floor(i / 4) * .65], { ...RETRATO, cor: '#2f2c2b', saia: i % 3 === 0 ? '#2b2726' : undefined, chapeu: i % 3 === 0 ? 'lenco' : undefined, rot: Math.PI });
        k.oficina([1, 0, .2], 'tecelao', { ...RETRATO, cor: '#4a5560' } as never); k.oficina([2.6, 0, -.8], 'sapateiro', { ...RETRATO, cor: '#5b4a3c' } as never); k.em([3.9, 0, 1.2], () => { k.mesa([0, 0, 0], 1.3, .7, { papeis: 2, h: .5 }); k.moedas([.35, .5, 0], 6); k.balanca([-.35, .5, 0], .1, .32); k.pessoa([0, 0, -.6], { ...RETRATO, cor: '#201c1b', chapeu: 'boina', mao: 'livro', esc: 1.25 }); }); k.caixas(5, [1.8, 2.4], .5); k.passantes(6, [1.4, 3.4], [7, .8], { ...RETRATO, cores: ['#2f2c2b', '#4a4540', '#5b5148'], mao: 'saco' });
      },
    },
    {
      trilho: 'Henrique VIII', quando: '1534', onde: 'Inglaterra', titulo: ['O rei', 'vira chefe da Igreja'], luz: 'noite', chao: 'palco', fundo: 'nave', som: ['sino', 'fogo'],
      texto: 'Henrique VIII quer anular o casamento com Catarina de Aragão, e o papa recusa. Em 1534 o rei rompe com Roma e cria uma Igreja nacional sob a própria autoridade. A liturgia e a hierarquia mudam pouco. O anglicanismo começa menos por teologia e mais por política.',
      gancho: 'O que Roma faz diante disso tudo?', camera: { ang: 10, alt: 21, dist: 13, alvo: [0, 1, -.2] },
      rotulos: [{ t: 'Henrique VIII', em: [0, 2.2, -1], nota: 'Rompe com Roma e assume autoridade direta sobre a Igreja inglesa.' }, { t: 'Catarina de Aragão', em: [-2.8, 1.7, 1], nota: 'O papa recusou anular o casamento dela com o rei. Foi o estopim político da ruptura.' }, { t: 'O clero', em: [2.8, 1.7, .6], nota: 'Boa parte da liturgia e da hierarquia católica foi mantida. As mudanças doutrinárias foram graduais.' }],
      cena: k => {
        k.altar([0, 0, -3], 1.4); k.bloco('#8d8574', [0, 0, -1.3], [2.6, .3, 1.6]); k.bloco('#7a2b33', [0, .005, 1], [1.5, .02, 5]); k.trono([0, .3, -1.7], 0, 1.25, '#7a2b33'); k.pessoa([0, .3, -1], { ...RETRATO, cor: '#7a2b33', calca: '#efe4cb', chapeu: 'coroa', barba: true, mao: 'espada', esc: 1.55 }); k.pessoa([-2.8, 0, .7], { ...RETRATO, cor: '#2f3a52', saia: '#2f3a52', chapeu: 'lenco', rot: .5, esc: 1.35 }); k.pessoa([-3.4, 0, 1.2], { ...RETRATO, cor: '#4a4038', saia: '#4a4038', chapeu: 'lenco', rot: .6, esc: 1.2 });
        for (let i = 0; i < 4; i++) k.pessoa([2.2 + (i % 2) * .8, 0, -.2 + Math.floor(i / 2) * .9], { ...RETRATO, tunica: true, cor: i ? '#efe6d2' : '#5a3a6a', chapeu: i ? undefined : 'mitra', mao: i === 0 ? 'cruz' : 'livro', rot: -1.2, esc: 1.3 }); k.tombar(() => { k.cilindro('#efe6d2', [0, 0, 0], .05, 1.1, .05, 8); k.com('metal', () => { k.bloco(TINTA.ouro, [0, 1.1, 0], [.06, .42, .06]); k.bloco(TINTA.ouro, [0, 1.3, 0], [.3, .06, .06]); k.bloco(TINTA.ouro, [0, 1.42, 0], [.2, .05, .05]); }); }, [1.2, 0, 1.5], .3, .6, .6); for (const x of [-1.8, 1.8]) k.velas(6, [x, .02, -2], .3); for (const x of [-3, 3]) k.bancos(2, [x, 2.9], 2.2, .75, { cor: '#4a4038' }); k.foco = { em: [0, 2.4, -.2], forca: 9, cor: '#ffc98a' };
      },
    },
    {
      trilho: 'Contrarreforma', quando: '1540–1563', onde: 'Trento e colônias', titulo: ['Roma se corrige', 'e contra-ataca'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['sino', 'mata', 'passaros'],
      texto: 'O Concílio de Trento, de 1545 a 1563, reafirma a autoridade papal, os sacramentos e as obras junto da fé. Também corrige abusos: ataca os ganhos com indulgências, que seguem válidas, e a má formação do clero. A Companhia de Jesus, aprovada em 1540, abre colégios e catequiza indígenas nas colônias.',
      gancho: '', camera: { ang: 16, alt: 22, dist: 15.5, alvo: [0, .8, .1] },
      rotulos: [{ t: 'O concílio', em: [-3, 1.9, .2], nota: 'Mantém os dogmas contestados e reforma abusos. As duas coisas ao mesmo tempo.' }, { t: 'O colégio', em: [1.2, 2.4, -2.4], nota: 'Rede jesuíta que educa elites católicas europeias. Ensino como estratégia religiosa.' }, { t: 'A catequese', em: [3.8, 1.4, 1.6], nota: 'Jesuítas atuam na América, incluindo o Brasil português, junto a povos indígenas.' }],
      cena: k => {
        k.em([-3, 0, .2], () => { k.bloco('#c9b99a', [0, 0, 0], [3.8, .1, 3]); k.mesa([0, .1, 0], 2, .8, { papeis: 5, h: .5 }); for (let i = 0; i < 9; i++) { const a = -2.4 + i * .6; k.pessoa([Math.sin(a) * 1.5, .1, -Math.cos(a) * 1.1], { ...RETRATO, tunica: true, cor: ['#a8332c', '#5a3a6a', '#efe6d2'][i % 3], chapeu: i % 2 ? 'mitra' : undefined, sentada: true, rot: -a, esc: 1.15 }); } k.estandarte([-1.8, .1, -1.2], '#efe6d2', 2.3, TINTA.ouro); }); k.igreja([-4.6, 0, -3.6], 1.4);
        k.palacio([1.4, 0, -3.4], { w: 3.4, cor: '#efe2c2' }); for (let i = 0; i < 5; i++) k.pessoa([.3 + i * .5, 0, -1.6], { ...RETRATO, cor: '#3f5870', mao: 'livro', esc: 1 }); k.pessoa([1.2, 0, -.9], { ...RETRATO, tunica: true, cor: '#201c1b', mao: 'livro', rot: Math.PI, esc: 1.25 }); k.oca([5, 0, -.8], 1.2); k.em([3.6, 0, 1.5], () => { k.pessoa([0, 0, -.4], { ...RETRATO, tunica: true, cor: '#201c1b', mao: 'cruz', esc: 1.3 }); for (let i = 0; i < 7; i++) k.pessoa([-1 + i * .34, 0, .7 + (i % 2) * .4], { ...INDIGENA, sentada: true, rot: Math.PI }); }); k.palmeira([5.8, 0, 1.2], 1.8); k.palmeira([4.8, 0, 3.6], 1.5); k.bosque(4, [5.6, -3], 1.1);
      },
    },
  ],
};

export const renascimento: Narrativa = {
  id: 'summary-historia-vida-urbana-e-renascimento-cultural', materia: 'historia', nome: 'Florença redescobre o olhar',
  fecho: 'Dinheiro de banco, texto antigo e observação do mundo se juntaram nas cidades italianas. O Renascimento valorizou o ser humano sem abandonar a fé, e a Idade Média, que parecia o oposto, já tinha parte do caminho andado.',
  atos: [
    {
      trilho: 'O dinheiro', quando: 'Século XIV em diante', onde: 'Cidades italianas', titulo: ['O banco', 'paga a beleza'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao', 'sino', 'mar'],
      texto: 'Florença, Veneza e Milão enriquecem com o comércio do Mediterrâneo e com as primeiras formas de capitalismo bancário. Quem ganha dinheiro quer prestígio. A família Médici, em Florença, financia artistas, arquitetos e pensadores. O mecenas compra arte, e com ela mostra poder.',
      gancho: 'De onde vêm as ideias?', camera: { ang: 16, alt: 21, dist: 15, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O banqueiro', em: [-2.4, 1.6, 1], nota: 'Comércio e banco enriquecem as cidades italianas. Sem esse capital, não há mecenato.' }, { t: 'O mecenas', em: [1.6, 1.8, .9], nota: 'Os Médici, em Florença, patrocinam obras. A arte também é política e propaganda pessoal.' }, { t: 'A cúpula', em: [2, 3.6, -3], nota: 'A cidade vira vitrine. Obras públicas mostram o prestígio de quem as paga.' }],
      cena: k => {
        k.em([2, 0, -3.6], () => { k.bloco('#efe2c8', [0, 0, 0], [3.6, 1.6, 2]); k.cilindro('#efe2c8', [0, 1.6, 0], 1.1, .5, 1.1, 8); k.com('telha', () => k.esfera('#b0522f', [0, 2.1, 0], 1.12, [1, 1.05, 1], 3)); k.cilindro('#efe2c8', [0, 3.2, 0], .16, .36, .1, 8); for (const x of [-1.2, 0, 1.2]) k.janela([x, .8, 1.01], .3, .6); k.torre([-2.5, 0, .3], 3, .4, '#efe2c8', '#b0522f'); }); k.rua(4, -2.8, { tipo: 'medieval', x: -4 });
        k.em([-2.4, 0, .7], () => { k.mesa([0, 0, 0], 1.7, .8, { papeis: 3, h: .5 }); k.moedas([.5, .5, 0], 9); k.moedas([.2, .5, .1], 6); k.balanca([-.5, .5, 0], .15, .36); k.pessoa([0, 0, -.6], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', esc: 1.3 }); for (const x of [-.4, .4]) k.pessoa([x, 0, .8], { ...RETRATO, cor: x < 0 ? '#3f5870' : '#6b7352', chapeu: 'boina', rot: Math.PI, esc: 1.2 }); });
        k.pessoa([1.6, 0, .6], { ...RETRATO, tunica: true, cor: '#7a2b33', chapeu: 'boina', mao: 'livro', rot: .5, esc: 1.45 }); k.pessoa([2.6, 0, .9], { ...RETRATO, cor: '#6b5a48', rot: -.9, esc: 1.25 }); k.em([3.2, 0, .2], () => { k.bloco('#d8cdb4', [0, 0, 0], [.7, .4, .7]); k.estatua([0, .4, 0], '#efe9dc', 1.5); }); k.passantes(9, [0, 2.8], [10, 1.2], { ...RETRATO, cores: BURGUES, chapeu: 'boina' }); k.percurso(() => k.carroca('#a8433a'), [[-7, 0, 3.9], [7, 0, 4]], { laco: 30 }); k.fonte([-.2, 0, 1.6], .6);
      },
    },
    {
      trilho: 'Os antigos', quando: 'Séculos XIV e XV', onde: 'Biblioteca', titulo: ['Grécia e Roma', 'em árabe e grego'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['fogo'],
      texto: 'Textos gregos e romanos voltam ao centro do estudo. Muitos foram preservados e transmitidos, por séculos, por estudiosos do mundo islâmico e bizantino. Não caíram do céu: vieram por gente e por rotas. Artistas e pensadores buscam ali modelos de beleza e de pensamento.',
      gancho: 'O que se faz com esses livros?', camera: { ang: -14, alt: 20, dist: 12.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O erudito', em: [-1.6, 1.8, .2], nota: 'Estudiosos islâmicos e bizantinos guardaram e transmitiram parte dos clássicos.' }, { t: 'Os manuscritos', em: [.2, 1.3, .7], nota: 'Redescobertos e valorizados. Dão base intelectual e estética ao Renascimento.' }, { t: 'O busto antigo', em: [3, 2.1, -.8], nota: 'A Antiguidade vira modelo a recuperar, e não só ruína a contemplar.' }],
      cena: k => {
        k.mesa([0, 0, .4], 3.2, 1.1, { papeis: 6, h: .55 }); k.livro([-.7, .56, .4], .55, '#3f6c8a'); k.livro([.6, .56, .4], .55, '#7a2b33', .2); for (let i = 0; i < 4; i++) k.com('liso', () => k.bloco(['#7a2b33', '#3f5870', '#6b7352', '#c98a2e'][i], [1.3, .56 + i * .07, .3], [.4, .065, .3], [0, i * .3, 0])); k.pessoa([-1.6, 0, -.3], { pele: '#b07a52', tunica: true, cor: '#efe6d2', chapeu: 'turbante', barba: true, mao: 'livro', rot: .4, esc: 1.45 }); k.pessoa([-.3, 0, -.5], { ...RETRATO, tunica: true, cor: '#3a2f52', barba: true, chapeu: 'lenco', esc: 1.4 }); k.pessoa([1, 0, -.4], { ...RETRATO, tunica: true, cor: '#7a2b33', chapeu: 'boina', rot: -.5, esc: 1.4 });
        k.bloco('#d8cdb4', [3, 0, -.8], [.7, .8, .7]); k.com('marmore', () => { k.esfera('#efe9dc', [3, 1.25, -.8], .22, [.9, 1.15, .95], 4); k.cilindro('#efe9dc', [3, .8, -.8], .24, .26, .1, 14); }); k.coluna([4, 0, -2], 2.2); k.coluna([-4, 0, -2], 1.2, TINTA.marmore, true); k.estante([-2.6, 0, -2.4], 1.8, 2.5); k.estante([1.4, 0, -2.6], 1.8, 2.5); k.velas(4, [.1, .56, .2], .14); k.jarro([-3.4, 0, .8], 1.6, '#3a2f2a');
      },
    },
    {
      trilho: 'Leonardo', quando: 'Séculos XV e XVI', onde: 'Ateliê', titulo: ['Um homem,', 'muitos ofícios'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['maquinas', 'passaros'],
      texto: 'O humanismo destaca a razão, a dignidade e o potencial criativo do ser humano, muitas vezes em convivência com a fé cristã. Leonardo da Vinci é o ideal do “homem universal”: pinta, projeta máquinas, estuda o corpo e a natureza. Mas a Idade Média também teve reflexão racional e estudo dos clássicos.',
      gancho: 'E se a Terra não estiver no centro?', camera: { ang: 14, alt: 20, dist: 12.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Leonardo', em: [-.4, 1.9, .6], nota: 'Pintura, engenharia, anatomia e ciências naturais em uma pessoa: o uomo universale.' }, { t: 'A máquina', em: [2.6, 2.5, -.6], nota: 'Observar a natureza para projetar. Arte e técnica não eram mundos separados.' }, { t: 'O retrato', em: [-2.6, 2, -.3], nota: 'A pessoa e sua expressão ganham atenção. O naturalismo vem do estudo do corpo.' }],
      cena: k => {
        k.pessoa([-.5, 0, .3], { ...RETRATO, tunica: true, cor: '#7a3a4a', barba: true, cabelo: 'longo', rot: -.8, esc: 1.5 }); k.em([-2.6, 0, -.3], () => { for (const [a, b] of [[-.4, -.5], [.4, .5]] as const) k.viga(TINTA.madeira, [a, 0, .2], [b * .15, 2.1, 0], .035); k.viga(TINTA.madeira, [0, 0, -.5], [0, 2, 0], .035); k.bloco(TINTA.ouro, [0, .7, .13], [1, 1.2, .05]); k.bloco('#6b7a5a', [0, .77, .16], [.86, 1.06, .02]); k.bloco('#3a3a2e', [0, .77, .175], [.5, .42, .02]); k.com('liso', () => { k.esfera('#e0b08a', [0, 1.36, .18], .13, [.9, 1.15, .25], 3); k.esfera('#3a2a20', [0, 1.4, .172], .18, [.95, 1.2, .16], 3); }); }, .5);
        k.vivo(() => { for (const s of [-1, 1]) { k.chapa('#e4d3ae', [[0, 0], [1.4 * s, .25], [1.7 * s, -.05], [1 * s, -.28], [.4 * s, -.3]], [0, 0, 0], 0, .03); k.viga(TINTA.madeira, [0, 0, 0], [1.6 * s, .1, 0], .03); k.viga(TINTA.madeira, [.5 * s, .05, 0], [1 * s, -.26, 0], .02); } k.viga(TINTA.madeira, [0, .1, -.4], [0, .1, .6], .035); }, (g, t) => { g.position.set(2.5, 2.1 + Math.sin(t * .8) * .06, -.8); g.rotation.set(-1.15, 0, Math.sin(t * 1.6) * .08); }); k.viga('#6b5a48', [2.5, 2.2, -.8], [2.5, 4.4, -.8], .012);
        k.mesa([1.4, 0, .9], 1.9, .9, { papeis: 7, h: .55 }); k.engrenagem(TINTA.madeiraClara, [1.1, .85, .9], .24, .7, 10); k.engrenagem(TINTA.madeira, [1.55, .85, .9], .2, -.85, 8); k.globo([3.9, 0, 1.4], .5); k.estante([-4, 0, -1.8], 1.4, 2.2, .3); k.pessoa([3, 0, .7], { ...RETRATO, cor: '#6b7352', rot: -1.2, esc: 1.2 }); for (let i = 0; i < 5; i++) k.jarro([-1.6 + i * .16, 0, 1.4 + (i % 2) * .18], .55, BURGUES[i]);
      },
    },
    {
      trilho: 'Copérnico', quando: 'Século XVI', onde: 'Céu europeu', titulo: ['O Sol', 'toma o meio'], luz: 'noite', chao: 'pedra', fundo: 'colinas', som: ['grilos', 'vento'],
      texto: 'Nicolau Copérnico propõe o modelo heliocêntrico: o Sol no centro, a Terra girando em volta. Contraria o geocentrismo aceito e sustentado pela autoridade da Igreja. Não é ainda a Revolução Científica. É o terreno dela: observar, calcular e desconfiar do que sempre se disse.',
      gancho: 'E como a arte acompanha?', camera: { ang: -10, alt: 18, dist: 13.5, alvo: [0, 1.5, 0] },
      rotulos: [{ t: 'O Sol no centro', em: [.4, 3.2, -.4], nota: 'Modelo heliocêntrico. Troca o centro do sistema e desafia o modelo tradicional.' }, { t: 'Copérnico', em: [-2.8, 1.8, 1.4], nota: 'Astrônomo que propõe o heliocentrismo com base em cálculo e raciocínio.' }, { t: 'A Terra', em: [2.4, 2.4, .6], nota: 'Deixa de ser o centro. O modelo anterior tinha apoio da autoridade eclesiástica.' }],
      cena: k => {
        const C: [number, number, number] = [.4, 2.2, -.4]; k.com('liso', () => k.esfera('#ffe0a0', C, .55, [1, 1, 1], 4)); for (let i = 0; i < 14; i++) k.luzinha('#ffd98a', [C[0] + Math.sin(i * .449) * .74, C[1] + Math.cos(i * .449) * .74, C[2]], .035); k.foco = { em: [.4, 2.6, 1.3], forca: 16, cor: '#ffcf7a' }; k.vivo(() => {
        ([[.95, .09, '#c9b08a', .9], [1.45, .13, '#e0a860', .62], [2.1, .17, '#4d86b0', .45], [2.75, .12, '#b8553a', .32], [3.5, .28, '#d8b48a', .18]] as const).forEach(([r, e, c, v], i) => { k.anel('#c9a85a', [0, 0, 0], r, .012); k.vivo(() => { k.com('liso', () => k.esfera(c, [r, 0, 0], e, [1, 1, 1], 3)); if (i === 2) k.vivo(() => k.com('liso', () => k.esfera('#e4e0d6', [.3, 0, 0], .045, [1, 1, 1], 2)), (g, t) => { g.position.set(r, 0, 0); g.rotation.y = t * 2; }); }, (g, t) => { g.rotation.y = t * v + i * 1.3; }); }); }, g => { g.position.set(...C); g.rotation.x = .42; });
        k.pessoa([-2.8, 0, 1.2], { ...RETRATO, tunica: true, cor: '#7a2b33', cabelo: 'longo', braco: 'alto', rot: 1.6, esc: 1.45 }); k.mesa([-3.8, 0, 1.8], 1.2, .8, { papeis: 4, h: .55 }); k.velas(2, [-3.6, .56, 1.8], .08); k.muralha([-5, -4], [5, -4], .5, '#8d8574'); k.torre([-4.8, 0, -4], 2.4, .6, '#8d8574', '#5b3a36'); k.livro([-4.1, .56, 1.8], .35, '#3f5870');
      },
    },
    {
      trilho: 'A perspectiva', quando: 'Século XV', onde: 'Praça de Florença', titulo: ['A parede', 'ganha fundo'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao', 'sino'],
      texto: 'Filippo Brunelleschi sistematiza a perspectiva linear: linhas que correm para um ponto de fuga criam profundidade numa superfície plana. Temas religiosos continuam predominando, agora com corpo, peso e emoção, como em Michelangelo. A mitologia antiga ganha mais espaço, embora a arte medieval também tivesse temas seculares.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 13, alvo: [0, 1.5, -.2] },
      rotulos: [{ t: 'Ponto de fuga', em: [0, 2.5, -1.4], nota: 'Todas as linhas de profundidade convergem ali. É técnica matemática aplicada à pintura.' }, { t: 'O corpo estudado', em: [-3.4, 2.7, .2], nota: 'Anatomia e naturalismo humanizam figuras bíblicas e clássicas. Michelangelo é exemplo.' }, { t: 'Brunelleschi', em: [2.6, 1.8, .9], nota: 'Arquiteto que sistematiza a perspectiva linear. Ela vira padrão da pintura ocidental.' }],
      cena: k => {
        k.em([0, .5, -1.6], () => { k.bloco(TINTA.ouro, [0, 0, 0], [4.6, 3, .1]); k.bloco('#a9c4cf', [0, 1.4, .06], [4.3, 1.45, .02]); k.bloco('#d9c49a', [0, .14, .06], [4.3, 1.27, .02]); const f: [number, number] = [0, 1.45]; for (let i = -6; i <= 6; i++) k.viga('#8a6a4a', [i * .355, .15, .08], [f[0] + i * .02, f[1], .08], .009, 4); for (const y of [.35, .62, .85, 1.03, 1.17]) k.viga('#8a6a4a', [-2.12, y, .08], [2.12, y, .08], .008, 4);
          for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const e = [1, .66, .44, .3][i], x = s * [1.85, 1.22, .82, .56][i], b = 1.45 - 1.15 * e; k.bloco('#efe2c8', [x, b, .1], [.34 * e, 2.1 * e, .02]); k.bloco('#b0522f', [x, b + 2.1 * e, .11], [.44 * e, .1 * e, .03]); k.bloco('#5b4a3c', [x, b + .1, .115], [.14 * e, .8 * e, .01]); } k.bloco('#efe2c8', [0, 1.4, .09], [.4, .34, .02]); k.bloco('#b0522f', [0, 1.74, .1], [.48, .06, .03]); });
        k.vivo(() => { for (const x of [-2.15, 2.15]) for (const y of [.62, 3.3]) k.viga('#a8332c', [x, y, -1.45], [0, 1.95, -1.44], .009, 4); }, (g, t) => g.scale.setScalar(1 + Math.sin(t) * .0005)); k.bloco('#d8cdb4', [-3.4, 0, .2], [.9, .6, .9]); k.estatua([-3.4, .6, .2], '#efe9dc', 2.3); k.pessoa([2.6, 0, .6], { ...RETRATO, tunica: true, cor: '#3f5870', chapeu: 'boina', braco: 'alto', rot: -2.4, esc: 1.45 }); k.pessoa([1.2, 0, 1.6], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', rot: Math.PI, esc: 1.3 }); k.pessoa([-1.4, 0, 1.8], { ...RETRATO, cor: '#6b7352', saia: '#4a5a48', chapeu: 'lenco', rot: Math.PI, esc: 1.3 }); k.mesa([3.9, 0, 1.4], 1, .7, { papeis: 4, h: .5 });
      },
    },
  ],
};

export const grandesNavegacoes: Narrativa = {
  id: 'summary-historia-grandes-navegacoes-e-conquista-colonial', materia: 'historia', nome: 'Portugal chega primeiro',
  fecho: 'Posição no Atlântico, experiência e investimento da Coroa explicam o pioneirismo português. Tordesilhas partiu no papel um mundo mal conhecido, e o Brasil esperou trinta anos, com pau-brasil e escambo, até virar prioridade.',
  atos: [
    {
      trilho: 'A técnica', quando: 'Século XV', onde: 'Costa de Portugal', titulo: ['A vela', 'que vira o jogo'], luz: 'dia', chao: 'mar', fundo: 'costa', som: ['mar', 'maquinas', 'passaros'],
      texto: 'Portugal olha para o Atlântico e já navega pela costa há séculos. A Coroa e o infante dom Henrique investem em técnica. A caravela, com a vela latina, aproveita melhor o vento. Cuidado com um mito: não há consenso de que tenha existido uma escola formal em Sagres. A atividade náutica, sim, está documentada.',
      gancho: 'Até onde dá para descer a África?', camera: { ang: 16, alt: 21, dist: 15.5, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Vela latina', em: [3.6, 3, 2.4], nota: 'Triangular, dá mais flexibilidade em relação ao vento do que a vela redonda.' }, { t: 'Dom Henrique', em: [-1.2, 1.8, .6], nota: 'O infante patrocina a navegação. A “Escola de Sagres” formal é controversa entre historiadores.' }, { t: 'O estaleiro', em: [-4, 1.8, 1], nota: 'Investimento sistemático da Coroa em embarcações, cartas e técnicas de orientação.' }],
      cena: k => {
        k.porto([-1.4, -.6], 10, { fundo: 4 }); k.rua(6, -3.8, { x: -1.6 }); k.torre([4.2, 0, -2.2], 2.8, .7, '#d8c8a4'); k.em([-4, .1, .4], () => { k.viga(TINTA.madeira, [-1.3, .2, 0], [1.3, .2, 0], .09, 8); for (let i = 0; i < 7; i++) { const x = -1.05 + i * .35, h = .8 + Math.abs(i - 3) * .06; for (const s of [-1, 1]) { k.viga(TINTA.madeiraClara, [x, .2, 0], [x, .45, s * .42], .035); k.viga(TINTA.madeiraClara, [x, .45, s * .42], [x, h, s * .5], .035); } } for (const x of [-1.5, 1.5]) k.pessoa([x, 0, .5], { ...RETRATO, cor: '#6b5a48', mao: 'martelo', rot: x < 0 ? 1 : -1 }); });
        k.mesa([-1.2, .1, .1], 1.6, .8, { papeis: 4, h: .5 }); k.pessoa([-1.2, .1, -.5], { ...RETRATO, tunica: true, cor: '#201c1b', chapeu: 'boina', esc: 1.4 }); for (const [x, r] of [[-2.1, 1], [-.2, -1]] as const) k.pessoa([x, .1, .2], { ...RETRATO, cor: '#3f5870', chapeu: 'boina', barba: true, rot: r, esc: 1.2 }); k.haste([.6, .1, -.6], PORTUGAL, 2.6, .8); k.sacos(5, [1.6, .4], .4); k.barris(5, [2.4, -.6], .5); k.vivo(() => k.caravela(1.6), (g, t) => { g.position.set(4.8, Math.sin(t * .8) * .05, 2.5); g.rotation.z = Math.sin(t * .6) * .015; });
      },
    },
    {
      trilho: 'O Cabo', quando: '1488', onde: 'Sul da África', titulo: ['A esquina', 'do mundo'], luz: 'guerra', chao: 'mar', fundo: 'mar', som: ['mar', 'vento', 'chuva'],
      texto: 'Durante o século XV, os portugueses descem a costa africana trecho a trecho. Em 1488, a expedição de Bartolomeu Dias contorna o Cabo da Boa Esperança. É a prova de que existe passagem do Atlântico para o Índico. A rota das especiarias por mar deixa de ser hipótese.',
      gancho: 'Quem completa o caminho?', camera: { ang: -18, alt: 15, dist: 13.5, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Bartolomeu Dias', em: [-.6, 3, .8], nota: 'Comanda a expedição que contorna o Cabo da Boa Esperança em 1488.' }, { t: 'O Cabo', em: [3.4, 3, -2.6], nota: 'Liga dois oceanos na navegação portuguesa. Abre a possibilidade de chegar à Índia por mar.' }, { t: 'A segunda nau', em: [-4, 2, -1.4], nota: 'A exploração foi progressiva, viagem após viagem, ao longo do século.' }],
      cena: k => {
        k.cair('chuva', 90, 7); k.vivo(() => { k.caravela(1.9); k.pessoa([.7, .95, 0], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, braco: 'alto', rot: Math.PI / 2, esc: .9 }); }, (g, t) => { g.position.set(-.6, Math.sin(t * 1.1) * .16, .8); g.rotation.z = Math.sin(t * 1.1 + 1) * .09; g.rotation.x = Math.sin(t * .8) * .05; }); k.vivo(() => k.caravela(1.25), (g, t) => { g.position.set(-4.2, Math.sin(t * 1.2 + 2) * .16, -1.6); g.rotation.z = Math.sin(t * 1.2) * .1; });
        k.montanha([4.4, -.2, -4], 2.6, 3.2, false, '#7d7466'); k.montanha([6.6, -.2, -5], 2.6, 2.6, false, '#8c8172'); for (const [x, z, r] of [[2.4, -1.8, .5], [3.2, -1.2, .7], [4.4, -.8, .4], [1.7, -2.6, .35]] as const) k.pedra('#5f584e', [x, .05, z], r, [1, 1.2, 1]); for (let i = 0; i < 9; i++) k.vivo(() => k.com('liso', () => k.esfera('#e4edf0', [0, 0, 0], .28, [1.8, .35, .8], 2)), (g, t) => { const u = (t * .35 + i * .37) % 1; g.position.set(1.6 + (i % 5) * .7, .02 + u * .25, -1.6 + (i % 3) * .6); g.scale.setScalar(.3 + Math.sin(u * 3.14) * .8); });
      },
    },
    {
      trilho: 'A Índia', quando: '1498', onde: 'Costa da Índia', titulo: ['Pimenta', 'sem intermediário'], luz: 'tarde', chao: 'mar', fundo: 'costa', som: ['mar', 'multidao', 'passaros'],
      texto: 'Vasco da Gama alcança a Índia por mar em 1498. Pela primeira vez, Portugal acessa o comércio direto com a Ásia. O lucro das especiarias passa a dominar a atenção da Coroa. Por décadas, o reino fica à frente das outras potências europeias nessa disputa.',
      gancho: 'Castela aceita ficar de fora?', camera: { ang: 18, alt: 21, dist: 15.5, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Vasco da Gama', em: [.8, 1.7, .8], nota: 'Chega em 1498 pela rota aberta no Cabo. Consolida o pioneirismo português.' }, { t: 'O mercado', em: [-2.8, 1.7, .2], nota: 'Especiarias valem muito na Europa. O comércio já existia, e Portugal passa a acessá-lo diretamente.' }, { t: 'As naus', em: [4.2, 2.8, 2.6], nota: 'O lucro asiático explica por que o Brasil ficou em segundo plano nas primeiras décadas.' }],
      cena: k => {
        const LOCAL = { pele: '#8a5a3c', calca: '#efe6d2' } as const; k.porto([-1.4, -.6], 10, { fundo: 4 }); k.mercado(4, [-2.8, -.4], { cargas: ['grao', 'pano', 'grao', 'jarro'], dono: { ...LOCAL, cor: '#efe6d2', chapeu: 'turbante' } }); k.sacos(8, [-2.4, .9], .6, '#c98a2e'); k.templo([-3, 0, -3.8], { esc: 1.2, cor: '#d8a878' }); k.casario(5, [1.4, -3.4], 1.4, { parede: '#e7c9a0', teto: '#c9a77a' });
        k.pessoa([.8, .1, .5], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, rot: -1.2, esc: 1.4 }); for (const z of [-.2, 1]) k.pessoa([1.6, .1, z], { ...RETRATO, cor: '#5b5f66', calca: '#6b4a32', chapeu: 'elmo', mao: 'lanca', rot: -1.4, esc: 1.15 }); k.pessoa([-.3, .1, .5], { ...LOCAL, tunica: true, cor: '#c98a2e', chapeu: 'turbante', barba: true, rot: 1.2, esc: 1.35 }); k.passantes(8, [-1.4, 1], [8, .5], { ...LOCAL, cores: ['#efe6d2', '#a8433a', '#c98a2e', '#3f8a7a'], chapeu: 'turbante', mao: 'saco' }); k.haste([1.9, .1, -.8], PORTUGAL, 2.4, .8); for (const x of [-5.4, 3, 4.2]) k.palmeira([x, 0, -2.2], 1.9); k.vivo(() => k.caravela(1.5), (g, t) => { g.position.set(4.9, Math.sin(t * .8) * .05, 2.6); }); k.vivo(() => k.caravela(1), (g, t) => { g.position.set(-3.8, Math.sin(t * .9) * .05, 4.4); g.rotation.y = .3; });
      },
    },
    {
      trilho: 'Tordesilhas', quando: '1494', onde: 'Atlântico', titulo: ['Uma linha', 'no desconhecido'], luz: 'tarde', chao: 'mapa',
      texto: 'Para evitar conflito, Portugal e Castela dividem o que ainda nem conhecem. O Tratado de Tordesilhas traça uma linha a 370 léguas a oeste de Cabo Verde: leste para Portugal, oeste para Castela. O papa só confirma em 1506. A linha dá a Portugal um pedaço do atual Brasil, mas os bandeirantes a atravessariam.',
      gancho: 'E a terra que ficou desse lado?', camera: { ang: 4, alt: 50, dist: 16, alvo: [-.2, .2, 0] },
      rotulos: [{ t: 'A linha', em: [-1.5, 1.6, .4], nota: '370 léguas a oeste de Cabo Verde. Negociada entre as Coroas depois das bulas de 1493.' }, { t: 'Castela', em: [-4, 1.2, .8], nota: 'Fica com as terras a oeste. Em 1494 ninguém sabia o tamanho real do continente.' }, { t: 'Portugal', em: [.6, 1.2, 1.8], nota: 'Fica com o leste, o que inclui a porção oriental do atual Brasil, alcançada em 1500.' }],
      cena: k => {
        k.mapa({ oeste: -92, leste: 24, sul: -40, norte: 46, largura: 12.5, terra: '#c9b788', destaque: [{ paises: ['Portugal'], cor: '#3f8a5c', alto: .34 }, { paises: ['Spain'], cor: '#a8332c', alto: .34 }] }); const n = k.geo(-48, 44), s = k.geo(-48, -38), cv = k.geo(-24, 16), pt = k.geo(-9, 39), br = k.geo(-39, -16); for (let i = 0; i < 26; i++) { const u = i / 25; k.com('metal', () => k.bloco(TINTA.ouro, [n[0], .26, n[2] + (s[2] - n[2]) * u], [.09, .12, .2])); }
        k.rota('#efe6d2', [cv[0], .3, cv[2]], [n[0], .3, cv[2]], { alto: .3, de: .05, ate: .3 }); k.alfinete(-24, 16, '#3f8a5c', .6); k.percurso(() => k.caravela(.6), [[pt[0] - .2, .12, pt[2]], [cv[0], .12, cv[2] + .3], [br[0] + .5, .12, br[2]]], { de: .3, ate: .85 }); k.em([-4.6, .16, 1.8], () => { k.pessoa([0, 0, 0], { ...RETRATO, cor: '#a8332c', chapeu: 'coroa', rot: .9, esc: 1.5 }); k.haste([-.5, 0, 0], ['#a8332c', '#e3b83a', '#a8332c'], 1.5, .5); }); k.em([1.6, .16, 2.2], () => { k.pessoa([0, 0, 0], { ...RETRATO, cor: '#3f6c94', chapeu: 'coroa', barba: true, rot: -.9, esc: 1.5 }); k.haste([.5, 0, 0], PORTUGAL, 1.5, .5); });
      },
    },
    {
      trilho: 'Pau-brasil', quando: '1500–1534', onde: 'Litoral do Brasil', titulo: ['Machado por', 'madeira vermelha'], luz: 'dia', chao: 'areia', fundo: 'floresta', som: ['mar', 'mata', 'passaros'],
      texto: 'Cabral chega em 1500, mas a Coroa está de olho na Ásia. No Brasil, por três décadas, quase só se tira pau-brasil, de tinta vermelha valiosa na Europa. É escambo: indígenas cortam e entregam a madeira em troca de ferramentas de metal e outros objetos, sem moeda. A ameaça de invasores muda tudo, e a colonização começa a partir de 1530.',
      gancho: '', camera: { ang: -16, alt: 21, dist: 15.5, alvo: [0, .8, .1] },
      rotulos: [{ t: 'O escambo', em: [.2, 1.5, 1], nota: 'Troca direta, sem moeda. Os povos indígenas fornecem a madeira e recebem objetos europeus.' }, { t: 'Pau-brasil', em: [-2.8, 1.75, .8], nota: 'Dá corante vermelho para tecidos. Foi o principal interesse econômico no início.' }, { t: 'Navio à vista', em: [4.4, 2.2, 4], nota: 'A cobiça de outras potências leva a Coroa a ocupar de fato a terra a partir da década de 1530.' }],
      cena: k => {
        k.agua([1, .03, 5.4], 16, 3); k.bosque(9, [-3.8, -2.6], 2.2); k.palmeira([4.8, 0, -.6], 2); k.palmeira([5.6, 0, .8], 1.7); k.oca([1.6, 0, -3], 1.4); for (let l = 0; l < 3; l++) for (let i = 0; i < 5 - l; i++) k.com('casca', () => k.cilindro('#8a2f22', [-3.4 + i * .3 + l * .15, .14 + l * .25, .8], .14, 1.8, .14, 12, [Math.PI / 2, 0, 0])); for (const [x, z, r] of [[-4.6, -.4, .6], [-3.4, -.6, -.4]] as const) k.pessoa([x, 0, z], { ...INDIGENA, mao: 'enxada', rot: r, esc: 1.2 });
        for (let i = 0; i < 3; i++) k.vivo(() => { for (const x of [-.6, .6]) k.pessoa([x, 0, 0], { ...INDIGENA, rot: Math.PI / 2, esc: 1.15 }); k.com('casca', () => k.viga('#8a2f22', [-.75, .9, .1], [.75, .9, .1], .06, 10)); }, (g, t) => { const u = (t * .045 + i / 3) % 1; g.position.set(-2.6 + u * 5, 0, 2.7 + Math.sin(u * 3) * .3); g.scale.setScalar(Math.min(1, Math.min(u, 1 - u) * 10) + .001); });
        k.em([.3, 0, .6], () => { k.com('pano', () => k.bloco('#a8433a', [0, .005, 0], [1.5, .02, .9])); for (let i = 0; i < 4; i++) k.em([-.5 + i * .3, .04, 0], () => { k.viga(TINTA.madeira, [0, 0, -.2], [0, 0, .2], .02); k.com('metal', () => k.bloco('#aab2b8', [.04, 0, .18], [.14, .04, .1])); }); k.pessoa([-1, 0, 0], { ...INDIGENA, chapeu: 'cocar', rot: 1.4, esc: 1.35 }); k.pessoa([-1.2, 0, .7], { ...INDIGENA, rot: 1.6, esc: 1.2 }); k.pessoa([1.1, 0, 0], { ...RETRATO, cor: '#7a2b33', chapeu: 'boina', barba: true, rot: -1.4, esc: 1.3 }); k.pessoa([1.4, 0, .7], { ...RETRATO, cor: '#6b5a48', rot: -1.6, esc: 1.15 }); }); k.vivo(() => k.caravela(1.2), (g, t) => { g.position.set(3.4, Math.sin(t * .8) * .04, 4.9); }); k.vivo(() => k.caravela(.7, null), (g, t) => { g.position.set(-4.6 + Math.sin(t * .1) * .4, Math.sin(t) * .03, 6); });
      },
    },
  ],
};
