import type { Narrativa } from '../tipos';
import { tela } from '../pecasLet';
import { carteira, celular, quadro } from '../pecasSoc';
import { acervo, balao, balcao, elo, eu, frase, ima, onibus, ponte, porta, praca } from '../pecasLing';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a';

export const lingua: Narrativa = {
  id: 'summary-gramatica-lingua-um-sistema-complexo', nome: 'Língua: um Sistema Complexo', materia: 'gramatica',
  fecho: 'Antes de julgar uma forma, pergunte que regra ela segue e em que situação aparece.',
  atos: [
    {
      trilho: 'Dois pedidos', quando: 'A mesma pessoa', onde: 'Balcão e calçada', titulo: ['“Poderia informar”', 'e “Que horas abre?”'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'No atendimento, você diz “Você poderia me informar o horário?”. Para um amigo, “Que horas abre?”. O pedido é um só, e as formas mudam com quem ouve, com a finalidade e com o lugar. Isso não é perder competência: é usar bem o que você tem.',
      gancho: 'E de onde saem todas essas formas?', camera: { ang: -5, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Atendimento', em: [-1.9, 2.85, .1], nota: 'Mais cerimônia: o interlocutor pede outra escolha.' }, { t: 'Amizade', em: [2, 2.6, .5], nota: 'Direto e curto, com o mesmo objetivo de saber a hora.' }],
      cena: k => { k.com('madeira', () => { for (const x of [-3.1, -.75]) k.bloco('#6a4630', [x, 0, -.5], [.09, 1.6, .09]); }); k.com('pano', () => { for (let i = 0; i < 8; i++) k.bloco(i % 2 ? '#f4ecd8' : VERDE, [-3.02 + i * .315, 1.58, -.2], [.315, .05, 1], [.22, 0, 0]); }); balcao(k, -2, 0, eu(0), 1.7); k.pessoa([-1.05, 0, .8], { ...eu(1), rot: 2.5 }); balao(k, 'Você poderia me\ninformar o horário?', [-1.6, 1.75, .6], { lado: 1 }); k.pessoa([1.6, 0, .6], { ...eu(1), rot: 1.2 }); k.pessoa([2.7, 0, .6], { ...eu(3), rot: -1.3 }); balao(k, 'Que horas abre?', [1.8, 1.65, .6]); k.arvore([3.6, 0, -1], 1.7); k.poste([.4, 0, -.5], 2.2); },
    },
    {
      trilho: 'O sistema', quando: 'Língua e fala', onde: 'Oficina das palavras', titulo: ['Um estoque comum,', 'muitas falas'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Língua é o sistema: um conjunto histórico e social de recursos e de relações entre eles. Fala é o que alguém faz com isso num momento. Todos aqui pegam peças da mesma estante, e cada um monta a sua frase. Escrever também realiza a língua, com mais tempo para planejar.',
      gancho: 'Todo mundo monta igual?', camera: { ang: 4, alt: 17, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Língua', em: [0, 2.75, -1.2], nota: 'O sistema compartilhado, maior que qualquer falante.' }, { t: 'Fala', em: [1.9, 1.7, .6], nota: 'A realização concreta, feita por alguém numa situação.' }],
      cena: k => { const P = ['casa', 'hora', 'que', 'abre', 'não', 'nós', 'bem', 'já', 'rua', 'vem', 'de', 'sol'], C = [AZUL, VERM, OURO, VERDE, ROXO]; k.com('madeira', () => { for (let j = 0; j < 4; j++) k.bloco('#7a5236', [0, .1 + j * .62, -1.35], [4.6, .06, .5]); for (const s of [-1, 1]) k.bloco('#6a4630', [s * 2.3, 0, -1.35], [.09, 2.1, .5]); }); P.forEach((w, i) => k.placa(w, [-1.68 + (i % 4) * 1.12, .17 + Math.floor(i / 4) * .62, -1.12], { w: .92, h: .42, fundo: C[i % 5], tinta: '#fffaf0' })); for (let i = 0; i < 3; i++) { const x = -2 + i * 2; k.mesa([x, 0, .5], 1.3, .6, { h: .48, papeis: 0 }); k.pessoa([x, 0, .02], { ...eu(i), rot: 0 }); frase(k, i === 0 ? ['que', 'hora'] : i === 1 ? ['já', 'abre'] : ['não', 'vem'], [x, .52, .72], { h: .24, solta: true }); } },
    },
    {
      trilho: 'A variação', quando: 'Região, grupo, época', onde: 'Feira', titulo: ['O mesmo alimento,', 'outros nomes'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: 'Na feira, um mesmo alimento atende por nomes diferentes conforme a região. A língua varia também por grupo social, por época e por situação, e esses eixos se cruzam. Só não vale o caminho inverso: um traço de fala não revela a identidade inteira de alguém.',
      gancho: 'E existe um jeito “certo”?', camera: { ang: -5, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Três nomes', em: [0, 2.5, .1], nota: 'Aipim, mandioca, macaxeira: a mesma raiz, em regiões diferentes.' }, { t: 'Os falantes', em: [2.4, 1.85, .7], nota: 'Idade, profissão e origem participam juntas da variação.' }],
      cena: k => { ['aipim', 'mandioca', 'macaxeira'].forEach((n, i) => { const x = -2.2 + i * 2.2; k.com('madeira', () => { k.bloco('#a87a50', [x, 0, 0], [1.7, .5, .7]); for (const s of [-1, 1]) k.bloco('#6a4630', [x + s * .8, 0, -.4], [.06, 1.85, .06]); }); k.com('pano', () => { for (let j = 0; j < 6; j++) k.bloco(j % 2 ? '#f8f0dc' : [VERM, VERDE, AZUL][i], [x - .73 + j * .292, 1.82, -.1], [.292, .04, 1], [.24, 0, 0]); }); k.placa(n, [x, 1.28, -.38], { w: 1.3, h: .36, fundo: '#fffdf4', tinta: [VERM, VERDE, AZUL][i] }); k.com('casca', () => { for (let j = 0; j < 9; j++) k.viga('#7a5238', [x - .62 + (j % 5) * .28, .56 + Math.floor(j / 5) * .11, .2], [x - .5 + (j % 5) * .28, .56 + Math.floor(j / 5) * .11, -.2], .062, 12); }); k.pessoa([x - .2, 0, -.6], { ...eu(i * 2), chapeu: i === 1 ? 'palha' : undefined, rot: 0 }); }); k.pessoa([-1.1, 0, .9], { ...eu(1), rot: 2.7 }); k.pessoa([2.4, 0, .95], { ...eu(3), rot: -2.8, mao: 'saco' }); k.cesto([.9, 0, .9]); },
    },
    {
      trilho: 'As normas', quando: 'Uso e modelo', onde: 'Rua e gabinete', titulo: ['Norma culta', 'não é o padrão'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Norma culta costuma ser o que se observa: usos reais de falantes escolarizados em situações monitoradas. Norma-padrão é o modelo escrito nas gramáticas, referência para usos formais. São vizinhas, não gêmeas, e nenhuma das duas cobre a língua inteira.',
      gancho: 'E quando a norma vira arma?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O que se fala', em: [-1.8, 2.7, 0], nota: 'Norma culta: descrição de usos efetivos, que também variam.' }, { t: 'O modelo', em: [1.9, 2.7, -.2], nota: 'Norma-padrão: referência codificada para situações formais.' }],
      cena: k => { frase(k, [['norma culta', VERDE]], [-1.8, 1.75, -.7], { h: .4 }); for (let i = 0; i < 3; i++) k.pessoa([-2.7 + i * .85, 0, .2 + (i % 2) * .4], { ...eu(i), braco: i === 1 ? 'alto' : undefined, rot: [1, -.2, -1][i] }); frase(k, [['norma-padrão', AZUL]], [1.9, 1.75, -.7], { h: .4 }); k.com('marmore', () => { k.bloco('#e4ddcc', [1.9, 0, .1], [1.3, .55, .7]); k.bloco('#f0eadc', [1.9, .55, .1], [1.5, .08, .85]); }); k.em([1.9, .66, .12], () => { k.livro([0, 0, 0], .5, AZUL, 0); }); k.com('madeira', () => k.bloco('#e0b860', [1.9, .1, .52], [1.2, .14, .03])); for (let i = 0; i < 13; i++) k.bloco('#3a2a20', [1.36 + i * .09, .1, .54], [.01, i % 3 ? .05 : .09, .012]); k.pessoa([3, 0, .4], { ...eu(4), mao: 'livro', rot: -1 }); },
    },
    {
      trilho: 'O preconceito', quando: 'Ensinar sem humilhar', onde: 'Sala de aula', titulo: ['Corrigir o texto,', 'respeitar a pessoa'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A professora mostra que o texto formal pede “nós fomos”, explica a concordância e trabalha a reescrita. Ninguém vira piada por falar de outro jeito em casa. Ajustar o texto à situação é uma coisa; medir a inteligência de alguém pela fala é preconceito linguístico.',
      gancho: '', camera: { ang: -5, alt: 18, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A forma pedida', em: [-.9, 2.6, -.8], nota: 'Adequação formal, com o critério explicado.' }, { t: 'O repertório', em: [1.6, 1.6, .7], nota: 'A escola soma uma variedade; não apaga a que a pessoa trouxe.' }],
      cena: k => { quadro(k, -.9, -1.1, 2.8, 0); k.placa('nós fomos', [-.9, 1.02, -1.04], { w: 1.9, h: .55, fundo: '#2f5a48', tinta: '#fbf6e4' }); k.pessoa([1.1, 0, -.6], { ...eu(1), braco: 'alto', rot: -.6 }); for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) carteira(k, -2.3 + i * 1.5, .25 + f * .85, eu(i + f * 4)); k.estante([3, 0, -1.2], 1, 1.5, -.3); },
    },
  ],
};

export const variacao: Narrativa = {
  id: 'summary-gramatica-variacao-linguistica', nome: 'Variação Linguística', materia: 'gramatica',
  fecho: 'Cite a marca linguística, ligue à situação e diga o que ela realiza ali. Só depois proponha outra versão.',
  atos: [
    {
      trilho: 'O caderno', quando: 'Dois registros', onde: 'Pátio e guichê', titulo: ['“Me passa', 'o caderno?”'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Para o amigo: “Me passa o caderno?”. No requerimento: “Solicito o envio do documento”. Você não trocou de língua. O repertório de uma língua já vem com escolhas ligadas a situações e a grupos, e quem fala circula entre elas o dia inteiro.',
      gancho: 'Em que mais uma língua varia?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Com o amigo', em: [-2, 2.55, .5], nota: 'Proximidade e pedido direto. Rotina entre colegas.' }, { t: 'No papel', em: [1.9, 2.75, -.3], nota: 'Gênero formal: requerimento tem leitor e finalidade próprios.' }],
      cena: k => { k.pessoa([-2.6, 0, .5], { ...eu(0), sentada: true, rot: .9 }); k.pessoa([-1.3, 0, .5], { ...eu(1), rot: -1.2, mao: 'livro' }); balao(k, 'Me passa\no caderno?', [-2.3, 1.6, .5]); k.placa('Solicito o envio\ndo documento', [1.9, 1.3, -.6], { w: 2, h: .95, fundo: '#fffdf4', tinta: AZUL, pes: true }); k.mesa([1.9, 0, .45], 1.4, .7, { h: .5, papeis: 2 }); k.pessoa([1.9, 0, -.05], { ...eu(4), cor: '#2f3440', rot: 0 }); k.pessoa([.5, 0, .7], { ...eu(0), mao: 'livro', rot: 1.3 }); k.jarro([-3.2, 0, -.4], 1.1, '#a85a3a'); },
    },
    {
      trilho: 'Os eixos', quando: 'Quatro dimensões', onde: 'Encruzilhada', titulo: ['Lugar, grupo,', 'época, situação'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Uma língua varia por região, por grupo social, por época e por registro. Os meios também contam: um áudio informal mistura oralidade, intimidade e marcas da comunidade. A abreviação que voa na mensagem pode atrapalhar quem lê um aviso público.',
      gancho: 'E quem decide o prestígio?', camera: { ang: 5, alt: 17, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Os eixos', em: [0, 3.05, -.2], nota: 'Regional, social, histórico e de registro: eles se combinam.' }, { t: 'O áudio', em: [2.5, 1.9, .6], nota: 'O meio também participa da escolha das formas.' }],
      cena: k => { k.com('madeira', () => k.cilindro('#6a4630', [0, 0, -.3], .08, 2.6, .06, 16)); ([['região', VERDE, 1, 2.15], ['grupo', VERM, -1, 1.8], ['época', OURO, 1, 1.45], ['registro', AZUL, -1, 1.1]] as const).forEach(([t, c, s, y]) => { k.placa(t, [s * .72, y, -.2], { w: 1.3, h: .3, fundo: c, tinta: '#fffaf0' }); k.chapa(c, [[0, 0], [s * .2, .15], [0, .3]], [s * 1.36, y, -.215], 0, .03); }); k.com('terra', () => { k.bloco('#c8a070', [0, .005, .4], [7.4, .02, .8]); k.bloco('#c8a070', [0, .006, .4], [.9, .02, 3.6]); }); k.pessoa([2.4, 0, .6], { ...eu(1), braco: 'alto', rot: -.5 }); celular(k, [2.62, 1.05, .72], .12); for (let i = 0; i < 9; i++) k.vivo(() => k.bloco('#5aa878', [0, 0, 0], [.035, .2, .03]), (g, t) => { g.position.set(2.95 + i * .07, .95, .7); g.scale.y = .3 + Math.abs(Math.sin(t * 4 + i * 1.3)); }); k.pessoa([-2, 0, .7], { ...eu(6), andando: true, mao: 'mala', rot: 1.4 }); k.pessoa([-2.9, 0, .5], { ...eu(4), chapeu: 'palha', rot: 1 }); k.arvore([-3.4, 0, -1.3], 1.8); k.casa([3.2, 0, -1.6], { esc: 1.2 }); },
    },
    {
      trilho: 'O prestígio', quando: 'História, não talento', onde: 'O pedestal', titulo: ['Prestígio', 'se constrói'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Por que uma variedade fica no pedestal? Por processos históricos e relações sociais, não porque quem a fala seja mais inteligente. A construção popular também tem regularidade e pode ser descrita. Três perguntas separadas: como funciona, onde circula, o que a tarefa espera.',
      gancho: 'Dá para ver a regra em ação?', camera: { ang: -5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O pedestal', em: [0, 3.05, -.3], nota: 'Foi montado socialmente, tijolo por tijolo.' }, { t: 'No mesmo chão', em: [2.3, 1.9, .5], nota: 'Outras variedades têm organização própria e menos prestígio.' }],
      cena: k => { k.com('marmore', () => { k.bloco('#d8ccb0', [0, 0, -.3], [1.7, .3, 1.2]); k.bloco('#e4dac2', [0, .3, -.3], [1.35, .55, .95]); k.bloco('#f0e8d4', [0, .85, -.3], [1.55, .1, 1.1]); }); k.pessoa([0, .95, -.3], { ...eu(2), cor: '#2f3440', rot: 0 }); k.coluna([-1.4, 0, -.8], 2); k.coluna([1.4, 0, -.8], 2); for (let i = 0; i < 3; i++) { const x = -2.8 + i * .75; k.pessoa([x, 0, .6], { ...eu(i * 2 + 1), chapeu: i === 1 ? 'palha' : undefined, rot: .7 }); } for (let i = 0; i < 2; i++) k.pessoa([2 + i * .8, 0, .6], { ...eu(i * 3), chapeu: i ? 'boina' : undefined, rot: -.7 }); k.caixas(2, [1.5, .7], .2); },
    },
    {
      trilho: 'A gente', quando: 'Às oito horas', onde: 'Ponto de encontro', titulo: ['A gente chega,', 'nós chegamos'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“A gente chega às oito.” O sentido é “nós”, mas o verbo vai para a terceira pessoa do singular. Troque por “nós” e ele muda: “Nós chegamos às oito”. Sentido e concordância são contas diferentes. Se o plano é para amanhã, “chegaremos” deixa isso explícito.',
      gancho: 'E quando a variedade vira charge?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Singular', em: [-1.7, 2.45, .2], nota: '“A gente” pede “chega”, embora aponte para várias pessoas.' }, { t: 'Plural', em: [1.7, 2.45, .2], nota: '“Nós” pede primeira pessoa do plural: “chegamos”.' }],
      cena: k => { frase(k, [['a gente', VERDE], 'chega'], [-1.7, 1.5, -.3], { h: .4 }); frase(k, [['nós', AZUL], 'chegamos'], [1.8, 1.5, -.3], { h: .4 }); for (let i = 0; i < 4; i++) { k.pessoa([-2.7 + i * .55, 0, .5 + (i % 2) * .3], { ...eu(i), esc: 1.4, andando: true, rot: 1.2 }); k.pessoa([1 + i * .55, 0, .5 + (i % 2) * .3], { ...eu(i), esc: 1.4, braco: i % 2 ? 'alto' : undefined, rot: -.2 }); } k.com('metal', () => k.cilindro('#2f3a40', [0, 0, -.5], .06, 1.9, .05, 16)); k.relogio([0, 2.2, -.45], .36, 8); },
    },
    {
      trilho: 'A charge', quando: 'Quem é o alvo?', onde: 'Página de jornal', titulo: ['Olhe quem', 'está errado'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Uma charge põe uma personagem corrigindo a outra com deboche. O alvo é quem fala diferente? Talvez seja o preconceito de quem corrige. Olhe imagem, resposta e contraste antes de decidir. Oralidade tem regra, e nem toda forma serve em todo lugar: as duas coisas são verdade.',
      gancho: '', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Quem corrige', em: [.75, 2.85, -.4], nota: 'O deboche pode ser justamente o que a charge critica.' }, { t: 'Quem lê', em: [-2.3, 1.95, .6], nota: 'Procura as pistas visuais antes de apontar o alvo.' }],
      cena: k => { tela(k, [0, .8, -.7], 3, 1.8, q => { q.bloco('#fffaf0', [0, 0, 0], [3, 1.8, .006]); q.bloco('#d8c8a8', [0, 0, .008], [3, .35, .006]); for (const [x, c, h] of [[-.75, VERDE, .85], [.75, '#2f3440', 1.05]] as const) { q.cone(c, [x, .3, .04], .27, h * .7, 20); q.esfera(x < 0 ? '#9a6844' : '#e8bc98', [x, .3 + h * .85, .06], .17, [1, 1.1, .4], 3); } q.viga('#2f3440', [.62, .78, .1], [.15, .95, .1], .035); q.esfera('#ffffff', [-.75, 1.52, .04], .2, [1.9, .7, .1], 4); q.esfera('#ffe0d8', [.35, 1.52, .03], .2, [1.5, .7, .1], 4); for (let i = 0; i < 3; i++) q.bloco(VERM, [.18 + i * .16, 1.48, .06], [.05, .1, .01]); q.bloco('#2a2430', [-.75, 1.5, .07], [.45, .03, .01]); }); k.pessoa([-2.4, 0, .6], { ...eu(1), rot: 2.3 }); k.pessoa([2.3, 0, .6], { ...eu(0), mao: 'livro', rot: -2.3 }); k.pessoa([-1.2, 0, .95], { ...eu(3), rot: 2.8, esc: 1.35 }); },
    },
  ],
};

export const substantivo: Narrativa = {
  id: 'summary-gramatica-substantivo-os-nomes-e-a-visao-do-enunciador', nome: 'Substantivo: Nomes e Ponto de Vista', materia: 'gramatica',
  fecho: 'Classifique o nome e depois faça a pergunta melhor: por que este, e não outro?',
  atos: [
    {
      trilho: 'O cerco', quando: 'Multidão ou turba', onde: 'Diante do prédio', titulo: ['Quem cercou', 'o prédio?'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Uma multidão cercou o prédio.” “Uma turba cercou o prédio.” As pessoas são as mesmas; o segundo nome já traz uma avaliação. Substantivo dá nome a seres, lugares, ações, estados e qualidades. “Cerco”, por exemplo, transforma uma ação em algo de que se pode falar.',
      gancho: 'Fada é nome concreto?', camera: { ang: -5, alt: 18, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Multidão', em: [-2.3, 2.6, .3], nota: 'Nomeia o conjunto de gente sem condenar ninguém.' }, { t: 'Turba', em: [2.3, 2.6, .3], nota: 'Nomeia e já avalia: sugere desordem e ameaça.' }],
      cena: k => { k.predio([0, 0, -1.3], 2.9, { w: 2.2, d: 1.1, cor: '#c8b898' }); for (let i = 0; i < 22; i++) { const a = -.25 + i / 21 * (Math.PI + .5), r = 1.9 + (i % 3) * .42; k.pessoa([Math.cos(a) * r * 1.15, 0, -.75 + Math.sin(a) * r * .72], { ...eu(i), esc: 1.25, braco: i % 3 === 0 ? 'alto' : undefined, rot: Math.PI + (Math.PI / 2 - a) * -1 }); } frase(k, [['multidão', VERDE]], [-2.4, 1.8, -.5], { h: .4 }); frase(k, [['turba', VERM]], [2.4, 1.8, -.5], { h: .4 }); },
    },
    {
      trilho: 'A fada', quando: 'Concreto e abstrato', onde: 'Clareira', titulo: ['Fada é concreto,', 'coragem é abstrato'], luz: 'noite', chao: 'mata', fundo: 'floresta', som: ['grilos', 'mata'],
      texto: '“Fada” é concreto: na classificação tradicional, vale para seres concebidos como independentes, reais ou imaginários. “Coragem” é abstrato: qualidade que depende de alguém para existir, mesmo quando rende atos visíveis. Não confunda concreto com “dá para pegar na mão”.',
      gancho: 'E se a escolha do nome for um lado?', camera: { ang: 5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Fada', em: [-1.5, 2.65, .3], nota: 'Ser imaginário, pensado como independente: concreto.' }, { t: 'Coragem', em: [1.6, 2.2, .5], nota: 'Não anda sozinha: precisa de quem a tenha. Abstrato.' }],
      cena: k => { k.vivo(() => { k.pessoa([0, 0, 0], { ...eu(1), cor: '#b8a0e0', saia: '#c8b4f0', cabelo: 'longo', braco: 'alto', esc: 1.3 }); for (const s of [-1, 1]) { k.com('vidro', () => { k.esfera('#d8f0ff', [s * .3, .72, -.16], .3, [.85, 1.25, .08], 4); k.esfera('#d8f0ff', [s * .24, .38, -.16], .2, [.85, 1.1, .08], 4); }); } k.luzinha('#fff0a0', [.3, 1.12, .1], .07); }, (g, t) => { g.position.set(-1.5, .65 + Math.sin(t * 1.3) * .1, .3); g.rotation.y = .4; }); for (let i = 0; i < 16; i++) k.vivo(() => k.luzinha('#ffe890', [0, 0, 0], .028), (g, t) => { const f = (t * .2 + i / 16) % 1; g.position.set(-1.5 + Math.sin(i * 2.2 + t) * .7, 1.6 - f * 1.5, .3 + Math.cos(i * 1.7) * .5); }); k.pessoa([1.5, 0, .5], { ...eu(0), mao: 'tocha', rot: .6, esc: 1.65 }); k.com('rocha', () => { k.esfera('#3a4038', [3, .3, -.4], .9, [1.2, 1, .9], 3); k.esfera('#08080c', [2.75, .35, .25], .42, [1, 1.1, .5], 3); }); for (const s of [-.12, .12]) k.luzinha('#f0c030', [2.75 + s, .5, .46], .04); k.arvore([-3.3, 0, -.8], 1.9); k.arvore([.2, 0, -1.7], 2); k.moita([-2.6, 0, .9], .7); k.foco = { em: [1.6, 1.8, 1.2], forca: 10, cor: '#ffb060' }; },
    },
    {
      trilho: 'Três nomes', quando: 'O mesmo fato', onde: 'Terreno e três câmeras', titulo: ['Ocupação, invasão', 'ou mobilização'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['multidao'],
      texto: 'O mesmo acontecimento, três manchetes: “ocupação”, “invasão”, “mobilização”. Cada nome recorta de um ângulo. A palavra sozinha não prova a intenção de quem escreveu. Com “invasores” entre aspas, o jornal pode estar só atribuindo a avaliação a uma fonte.',
      gancho: 'E quando só o artigo muda tudo?', camera: { ang: -4, alt: 18, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O fato', em: [0, 2.2, -.8], nota: 'Um só acontecimento diante de todas as câmeras.' }, { t: 'O recorte', em: [2.4, 1.6, .9], nota: 'Confira contexto, modificadores e quem assume a palavra.' }],
      cena: k => { for (let i = 0; i < 4; i++) { const x = -2.1 + i * 1.4; k.com('pano', () => { k.cone([OURO, AZUL, VERM, VERDE][i], [x, 0, -1.1], .62, .85, 4, Math.PI / 4); }); k.pessoa([x + .55, 0, -.6], { ...eu(i), esc: 1.35, mao: i % 2 ? 'cartaz' : undefined, rot: 0 }); } (['ocupação', 'invasão', 'mobilização'] as const).forEach((t, i) => { const x = -2.3 + i * 2.3; k.com('metal', () => { for (const s of [-1, 0, 1]) k.viga('#2a2e34', [x, .62, .75], [x + s * .22, 0, .75 + (s ? .12 : -.2)], .018); }); k.bloco('#1c1f24', [x, .62, .75], [.26, .2, .36]); k.cilindro('#3a4048', [x, .72, .5], .08, .12, .07, 18, [Math.PI / 2, 0, 0]); k.placa(t, [x, .95, .8], { w: 1.55, h: .34, fundo: [VERDE, VERM, AZUL][i], tinta: '#fffaf0' }); }); },
    },
    {
      trilho: 'A capital', quando: 'O gênero distingue', onde: 'Praça e cofre', titulo: ['A capital recebe,', 'o capital financia'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'sino'],
      texto: '“A capital recebeu os visitantes”: cidade sede de um governo. “O capital financiou a obra”: dinheiro. O gênero ajuda a separar dois sentidos. Já em “o artista” e “a artista”, o nome fica igual e o artigo marca o gênero de quem é nomeado.',
      gancho: 'E o diminutivo, é só tamanho?', camera: { ang: 4, alt: 17, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A capital', em: [-1.8, 2.75, -.2], nota: 'Feminino: a cidade onde fica a sede do governo.' }, { t: 'O capital', em: [1.9, 2.3, .2], nota: 'Masculino: recursos econômicos aplicados na obra.' }],
      cena: k => { k.palacio([-1.9, 0, -1.1], { esc: .95 }); frase(k, [['a', VERM], 'capital'], [-1.9, 1.75, .1], { h: .34, solta: true }); for (let i = 0; i < 3; i++) k.pessoa([-2.9 + i * .75, 0, .8], { ...eu(i), esc: 1.35, mao: i === 1 ? 'mala' : undefined, rot: 2.8 }); frase(k, [['o', AZUL], 'capital'], [1.9, 1.75, .1], { h: .34, solta: true }); k.com('metal', () => { k.bloco('#5a646c', [1.5, 0, -.2], [1, 1, .8]); k.cilindro('#c8ccd0', [1.5, .5, .24], .18, .05, .18, 26, [Math.PI / 2, 0, 0]); for (let i = 0; i < 3; i++) k.viga('#e4e8ea', [1.5 - Math.cos(i * 1.047) * .24, .525 - Math.sin(i * 1.047) * .24, .3], [1.5 + Math.cos(i * 1.047) * .24, .525 + Math.sin(i * 1.047) * .24, .3], .018); }); k.moedas([2.35, 0, .55]); k.com('metal', () => { for (let i = 0; i < 4; i++) k.viga('#c98a2e', [2.7 + (i % 2) * .7, 0, -.9 + Math.floor(i / 2) * .5], [2.7 + (i % 2) * .7, 1.5, -.9 + Math.floor(i / 2) * .5], .03); for (const y of [.7, 1.45]) k.bloco('#a87a50', [3.05, y, -.65], [.85, .05, .6]); }); k.pessoa([3.05, 1.5, -.65], { ...eu(3), chapeu: 'capacete', esc: 1.2, rot: -.5 }); },
    },
    {
      trilho: 'A casinha', quando: 'Tamanho ou afeto', onde: 'Volta para casa', titulo: ['Voltei para', 'minha casinha'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['passaros'],
      texto: '“Comprei uma casinha de vinte metros”: aqui conta o tamanho. “Voltei para minha casinha”: aqui pode contar o carinho, mesmo que ela seja grande. “Livreco” pode depreciar um livro. O sufixo sozinho não resolve: junte a forma, os acompanhantes e a situação.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Vinte metros', em: [-2.2, 1.9, -.1], nota: 'A medida ao lado do nome favorece a leitura de tamanho.' }, { t: 'Minha casinha', em: [1.8, 2.95, -.6], nota: 'Grande e querida: o diminutivo pode expressar afeto.' }],
      cena: k => { k.casa([-2.2, 0, -.4], { esc: .85, parede: '#f0d8a0', teto: '#a8543a' }); for (let i = 0; i <= 10; i++) k.bloco('#fffaf0', [-2.8 + i * .12, .02, .3], [.015, .01, i % 5 ? .07 : .14]); k.viga('#fffaf0', [-2.8, .025, .3], [-1.6, .025, .3], .01); k.casa([1.8, 0, -1.1], { esc: 2.3, parede: '#e8c8b0', teto: '#8a4434' }); k.pessoa([.4, 0, .7], { ...eu(1), mao: 'mala', andando: true, rot: 1.7 }); k.pessoa([2.4, 0, .5], { ...eu(6), braco: 'alto', rot: -1.3 }); k.pessoa([-1.2, 0, .5], { ...eu(0), rot: -1.8 }); k.cerca([2.9, .9], [3.9, .9], false, .45); k.moita([1, 0, -.1], .5, undefined, '#d86a7a'); k.moita([2.9, 0, .1], .5, undefined, '#e8b040'); k.arvore([-3.7, 0, -1.4], 1.8); },
    },
  ],
};

export const tiposTexto: Narrativa = {
  id: 'summary-gramatica-tipos-de-texto-explorando-elementos-concretos-e-conceitos-abstratos', nome: 'Tipos de Texto: do Concreto ao Abstrato', materia: 'gramatica',
  fecho: 'Mostre o caso, nomeie o conceito e escreva a ponte entre os dois. É ela que a banca procura.',
  atos: [
    {
      trilho: 'O ponto', quando: 'Quarenta minutos', onde: 'Ponto de ônibus', titulo: ['Um passageiro', 'espera'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: '“Um passageiro esperando quarenta minutos no ponto.” Você vê a cena. “A desigualdade no acesso ao transporte.” Você pensa numa relação geral. Concreto e abstrato, aqui, são níveis do texto: até o relato mais concreto pode usar “espera”, que é nome abstrato.',
      gancho: 'E que tipo de texto é esse?', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A cena', em: [-.6, 2.5, .1], nota: 'Experiência situada: alguém, um lugar, um tempo.' }, { t: 'O conceito', em: [2.3, 2.7, -.3], nota: 'Relação geral, que vale para além deste ponto.' }],
      cena: k => { k.com('metal', () => { for (const x of [-1.8, .6]) k.viga('#5a6670', [x, 0, -.4], [x, 1.7, -.4], .035); k.bloco('#4a7a9a', [-.6, 1.7, -.15], [2.7, .07, .9]); }); k.com('madeira', () => { k.bloco('#a87a50', [-.6, .4, -.3], [1.9, .06, .35]); for (const s of [-1, 1]) k.bloco('#5a4030', [-.6 + s * .8, 0, -.3], [.07, .4, .3]); }); k.pessoa([-.6, .1, -.02], { ...eu(0), rot: .2, mao: 'mala' }); k.relogio([-1.5, 1.35, -.32], .2, 6); k.com('pedra', () => k.bloco('#4a4a4e', [0, 0, 1.1], [8, .02, 1.1])); for (let i = 0; i < 8; i++) k.bloco('#e8d9a0', [-3.5 + i, .022, 1.1], [.5, .006, .05]); frase(k, [['desigualdade', ROXO]], [2.3, 1.75, -.6], { h: .38 }); k.pessoa([-2.8, 0, .2], { ...eu(6), rot: 1.2 }); k.poste([1.3, 0, -.3], 2.2); },
    },
    {
      trilho: 'Os três modos', quando: 'O que o trecho faz', onde: 'Três mesas', titulo: ['Narrar, descrever,', 'dissertar'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Narração põe acontecimentos em sequência. Descrição mostra características. Dissertação articula ideias e argumentos. Um texto pode misturar: a redação abre com uma cena e depois explica o sentido social dela. Se a cena só ilustra a tese, o texto continua argumentativo.',
      gancho: 'Como o caso vira conceito?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Narrar', em: [-2.2, 2.7, -.4], nota: 'Uma coisa depois da outra, no tempo. Há mudança.' }, { t: 'Descrever', em: [0, 2.7, -.4], nota: 'Como é: forma, cor, lugar, situação. O tempo para.' }, { t: 'Dissertar', em: [2.2, 2.7, -.4], nota: 'O que se pensa e por quê: ideias ligadas entre si.' }],
      cena: k => { tela(k, [-2.2, .85, -.6], 1.8, 1.4, q => { q.bloco('#f4e8c8', [0, 0, 0], [1.8, 1.4, .006]); for (let i = 0; i < 3; i++) { q.bloco(['#e8c878', '#d8a868', '#6a6a9a'][i], [-.58 + i * .58, .15, .01], [.52, 1.1, .006]); q.cone(VERM, [-.7 + i * .7, .2, .05], .09, .35, 14); q.esfera('#c98f66', [-.7 + i * .7, .6, .05], .07, [1, 1, .4], 2); } }); tela(k, [0, .85, -.6], 1.8, 1.4, q => { q.bloco('#a8d0e0', [0, 0, 0], [1.8, 1.4, .006]); q.bloco('#6a9a5a', [0, 0, .01], [1.8, .45, .006]); q.bloco('#f0dcb0', [.2, .35, .02], [.7, .45, .02]); q.chapa(VERM, [[-.45, 0], [.45, 0], [0, .3]], [.2, .8, .02], 0, .03); q.esfera('#3f7a44', [-.55, .75, .03], .25, [1, 1.1, .2], 3); q.bloco('#6a4630', [-.55, .35, .02], [.06, .3, .02]); q.esfera('#f8d040', [.65, 1.2, .02], .1, [1, 1, .2], 2); }); tela(k, [2.2, .85, -.6], 1.8, 1.4, q => { q.bloco('#fffdf6', [0, 0, 0], [1.8, 1.4, .006]); q.bloco(ROXO, [-.4, .95, .02], [.6, .26, .02]); q.bloco(AZUL, [.4, .95, .02], [.6, .26, .02]); q.bloco(VERDE, [0, .3, .02], [.8, .28, .02]); q.viga('#5a5a5a', [-.4, .95, .04], [-.15, .58, .04], .018); q.viga('#5a5a5a', [.4, .95, .04], [.15, .58, .04], .018); }); for (let i = 0; i < 3; i++) { k.mesa([-2.2 + i * 2.2, 0, .5], 1.1, .6, { h: .48, papeis: 2 }); k.pessoa([-2.2 + i * 2.2, 0, .05], { ...eu(i), rot: 0, esc: 1.4 }); } },
    },
    {
      trilho: 'Dois bairros', quando: 'Dez e cinquenta', onde: 'Um lado e o outro', titulo: ['Dez minutos', 'ou cinquenta'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Num bairro, ônibus a cada dez minutos. No outro, a cada cinquenta. A comparação permite dizer “oferta desigual de transporte”. Para ir além, mostre o mecanismo: menos ônibus, mais espera, menos deslocamento. Generalizar não é dar a todos o que você viu em um.',
      gancho: 'Diferença e desigualdade dão no mesmo?', camera: { ang: 0, alt: 18, dist: 12.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A cada dez', em: [-1.9, 2.5, -.2], nota: 'Oferta frequente: quase ninguém no ponto.' }, { t: 'A cada cinquenta', em: [2, 2.5, -.2], nota: 'Oferta rara: a espera cresce e o passeio encolhe.' }],
      cena: k => { k.com('pedra', () => { for (const s of [-1, 1]) k.bloco('#4a4a4e', [s * 1.95, 0, .6], [3.6, .02, 1.3]); }); for (let i = 0; i < 2; i++) k.vivo(() => onibus(k, '#3f8a6a', .62), (g, t) => { const f = (t * .06 + .12 + i / 2) % 1; g.position.set(-3.6 + f * 3, .03, .6); g.scale.setScalar(Math.min(1, f * 12, (1 - f) * 12)); }); k.vivo(() => onibus(k, '#b8603a', .62), (g, t) => { const f = (t * .06 + .55) % 1; g.position.set(.6 + f * 2.9, .03, .6); g.scale.setScalar(Math.min(1, f * 12, (1 - f) * 12)); }); k.placa('10 min', [-1.9, 1.7, -.6], { w: 1.2, h: .42, fundo: VERDE, tinta: '#fffaf0', pes: true }); k.placa('50 min', [2, 1.7, -.6], { w: 1.2, h: .42, fundo: VERM, tinta: '#fffaf0', pes: true }); k.pessoa([-2.6, 0, -.3], { ...eu(0), esc: 1.35, rot: .2 }); for (let i = 0; i < 8; i++) k.pessoa([.9 + (i % 5) * .5, 0, -.35 - Math.floor(i / 5) * .4], { ...eu(i + 1), esc: 1.35, rot: -.3 }); k.predio([-3, 0, -1.8], 2.8, { w: 1.2, d: .8 }); k.casa([3.1, 0, -1.7], { esc: 1.2 }); },
    },
    {
      trilho: 'A palavra exata', quando: 'Diferença não basta', onde: 'Duas torneiras', titulo: ['Diferença', 'ou desigualdade?'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: 'Dois bairros com festas diferentes: diferença. Um com água todo dia e outro com torneira que falha: aí cabe desigualdade, porque há acesso injusto a um serviço. Outro par que se troca à toa: criminalidade conta crimes; violência pode abranger bem mais que isso.',
      gancho: 'E como escrever a ligação?', camera: { ang: 5, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Regular', em: [-1.3, 2.1, .3], nota: 'Água todos os dias: serviço garantido. Direito cumprido.' }, { t: 'Intermitente', em: [1.8, 2.1, .3], nota: 'Falha no acesso: o termo “desigualdade” precisa disso.' }],
      cena: k => { for (const [x, ok] of [[-1.3, true], [1.8, false]] as const) { k.com('tijolo', () => k.bloco(ok ? '#d8a878' : '#b89878', [x, 0, -.5], [1.9, 1.4, .16])); k.com('metal', () => { k.viga('#8a9298', [x, .95, -.4], [x, .95, .05], .05); k.viga('#8a9298', [x, .95, .05], [x, .8, .05], .045); k.bloco('#c83a30', [x, 1.02, -.12], [.22, .04, .05]); k.cilindro('#7a8a94', [x, 0, .15], .26, .34, .32, 28); }); if (ok) { k.vivo(() => k.cilindro('#7ac0e0', [0, 0, 0], .03, .5, .03, 12), (g, t) => { g.position.set(x, .3, .05); g.scale.x = 1 + Math.sin(t * 9) * .12; }); k.cilindro('#5aa8d0', [x, .3, .15], .29, .02, .29, 28); } else k.vivo(() => k.esfera('#7ac0e0', [0, 0, 0], .035, [1, 1.4, 1], 2), (g, t) => { const f = (t * .35) % 1; g.position.set(x, .78 - f * f * .7, .05); g.scale.setScalar(f < .95 ? 1 : .01); }); } k.pessoa([-2.3, 0, .5], { ...eu(1), rot: 1.2 }); for (let i = 0; i < 4; i++) { k.pessoa([2.6 + (i % 2) * .5, 0, .1 + i * .28], { ...eu(i), esc: 1.35, rot: -1.5 }); } k.com('metal', () => { for (let i = 0; i < 3; i++) k.cilindro(['#c8603a', '#3f7a9a', '#c8a03a'][i], [2.25 + i * .02, 0, .5 + i * .3], .1, .22, .13, 20); }); },
    },
    {
      trilho: 'A passagem', quando: 'Exemplo e conceito', onde: 'Sobre o rio', titulo: ['Escreva', 'a ponte'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['passaros', 'vento'],
      texto: 'De um lado, o exemplo. Do outro, o conceito. Palavra abstrata jogada depois do caso não atravessa sozinha: declare a relação. Dá para fazer o caminho inverso, da definição ao caso. Três movimentos: delimite o conceito, confronte com o exemplo, reescreva a ligação.',
      gancho: '', camera: { ang: -5, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Exemplo', em: [-2.4, 2.3, .1], nota: 'Evidência situada: um caso, observado. Não vale por todos.' }, { t: 'Explicação', em: [0, 1.95, .2], nota: 'A ponte: por que este caso revela aquela ideia.' }, { t: 'Conceito', em: [2.4, 2.3, .1], nota: 'Reúne as propriedades que importam para a tese.' }],
      cena: k => { k.agua([0, .02, 0], 2.9, 4.2, true, '#5a9ab8'); ponte(k, 0, .1, 2.9); k.pessoa([-.3, .69, .1], { ...eu(1), esc: 1.35, andando: true, mao: 'livro', rot: 1.4 }); frase(k, [['exemplo', OURO]], [-2.5, 1.35, -.6], { h: .4 }); frase(k, [['conceito', ROXO]], [2.5, 1.35, -.6], { h: .4 }); k.pessoa([-2.4, 0, .5], { ...eu(0), rot: 1 }); k.pessoa([2.5, 0, .5], { ...eu(3), braco: 'alto', rot: -1 }); k.arvore([-3.6, 0, -1.5], 1.7); k.arvore([3.6, 0, -1.6], 1.8); k.pedras(6, [-1.7, 1], .5); },
    },
  ],
};

export const sintagma: Narrativa = {
  id: 'summary-gramatica-artigo-numeral-e-adjetivo-no-sintagma-nominal', nome: 'Artigo, Numeral e Adjetivo', materia: 'gramatica',
  fecho: 'Ache o núcleo e pergunte a cada vizinho: você identifica, conta ou caracteriza?',
  atos: [
    {
      trilho: 'Três pontes', quando: 'O núcleo', onde: 'Rio da cidade velha', titulo: ['As três', 'pontes antigas'], luz: 'tarde', chao: 'grama', fundo: 'casario', som: ['passaros'],
      texto: '“As três pontes antigas.” O núcleo é “pontes”. “As” diz de quais se fala, “três” conta, “antigas” caracteriza. O grupo todo é um sintagma nominal, e muda de função sem se desmontar: em “resistiram”, é sujeito; em “visitamos”, é objeto direto.',
      gancho: 'O que o artigo sabe que eu não sei?', camera: { ang: -5, alt: 20, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O núcleo', em: [.5, 2.95, .5], nota: 'Substantivo em torno do qual os outros se organizam.' }, { t: 'As pontes', em: [-2.2, 1.2, -.5], nota: 'Sem acompanhantes também vale: “Pontes conectam margens”.' }],
      cena: k => { k.agua([0, .02, -.8], 7.6, 1.5, true, '#5a9ab8'); for (let i = 0; i < 3; i++) k.em([-2.3 + i * 2.3, 0, -.8], () => ponte(k, 0, 0, 1.5, ['#b8a888', '#a89a84', '#c0b090'][i]), Math.PI / 2); const x = frase(k, [['As', VERDE], ['três', OURO], ['pontes', VERM], ['antigas', AZUL]], [0, 1.75, .4], { h: .4 }); for (const i of [0, 1, 3]) elo(k, [x[i], 2.2, .45], [x[2], 2.2, .45], ['#3fa08a', '#e0a840', '', '#5a9ac8'][i], .28 + (i === 0 ? .15 : 0)); k.pessoa([-2.6, 0, .8], { ...eu(1), rot: 2.4 }); k.pessoa([2.7, 0, .8], { ...eu(0), rot: -2.4 }); },
    },
    {
      trilho: 'A interdição', quando: 'Uma, depois a', onde: 'Obra na ponte', titulo: ['Uma ponte.', 'A ponte.'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['maquinas'],
      texto: '“Uma ponte foi interditada. A ponte passa por reparos.” “Uma” apresenta; “a” retoma o que você já conhece. A situação também basta: “Feche a porta”, sem falar dela antes. Cuidado com “Uma baleia é um mamífero”: ali se fala da espécie, não de um bicho recém-chegado.',
      gancho: 'E os números, contam sempre?', camera: { ang: 5, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Uma', em: [-1.9, 2.25, .5], nota: 'Indefinido: introduz o referente no texto.' }, { t: 'A', em: [1.9, 2.25, .5], nota: 'Definido: trata o referente como já identificável.' }],
      cena: k => { k.agua([0, .02, -.4], 3.2, 4, true, '#5a9ab8'); ponte(k, 0, -.3, 3.2); const x = frase(k, [['Uma', OURO], 'ponte'], [-1.9, 1.5, .5], { h: .38 }), y = frase(k, [['A', VERDE], 'ponte'], [1.9, 1.5, .5], { h: .38 }); elo(k, [x[1], 1.95, .5], [y[0], 1.95, .5], '#e0a030', .5); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#f0f0ec', [-.7 + s * .4, .69, .1], [-.7 + s * .4, 1.2, .1], .03); }); for (let i = 0; i < 6; i++) k.bloco(i % 2 ? '#f4f0e6' : '#d8402a', [-1.12 + i * .17, 1.02, .13], [.17, .14, .04]); k.pessoa([.5, .69, -.3], { ...eu(0), chapeu: 'capacete', cor: '#f08030', mao: 'martelo', esc: 1.3, rot: .6 }); for (const s of [0, 1]) k.cone('#e8602a', [-1.6 + s * .4, 0, 1], .12, .3, 18); k.pessoa([3, 0, .9], { ...eu(1), rot: -2 }); },
    },
    {
      trilho: 'Os numerais', quando: 'Contar e ordenar', onde: 'Linha de chegada', titulo: ['Três, terceira,', 'metade'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['multidao'],
      texto: '“Três” conta, “terceira” põe em ordem, “metade” divide. E “um”? Em “um relatório”, costuma ser artigo. Em “um relatório, não dois”, o contraste liga a contagem: é numeral. A forma é a mesma; quem decide é a função na frase, não uma lista decorada.',
      gancho: 'E se eu mudar o adjetivo de lugar?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Terceira', em: [1.35, 2, -.3], nota: 'Ordinal: posição numa série, não quantidade.' }, { t: 'Metade', em: [-2.4, 1.6, .5], nota: 'Fracionário: uma parte do todo. Aqui, meia laranja.' }],
      cena: k => { k.com('marmore', () => { k.bloco('#f0e8d4', [.3, 0, -.4], [.95, .75, .8]); k.bloco('#e4dac2', [-.7, 0, -.4], [.95, .5, .8]); k.bloco('#d8ccb0', [1.3, 0, -.4], [.95, .3, .8]); }); ([['1ª', .3, .22], ['2ª', -.7, .06], ['3ª', 1.3, 0]] as const).forEach(([t, x, y]) => k.placa(t, [x, y, .02], { w: .6, h: .28, fundo: x === 1.3 ? VERM : '#8a7a5a', tinta: '#fffaf0' })); k.pessoa([.3, .75, -.4], { ...eu(1), braco: 'alto', rot: 0, esc: 1.4 }); k.pessoa([-.7, .5, -.4], { ...eu(4), rot: 0, esc: 1.4 }); k.pessoa([1.3, .3, -.4], { ...eu(7), braco: 'alto', rot: 0, esc: 1.4 }); k.mesa([-2.4, 0, .5], 1, .6, { h: .5, papeis: 0 }); k.esfera('#f08a2a', [-2.4, .67, .5], .16, [1, 1, .55], 4); k.esfera('#ffd080', [-2.4, .67, .585], .14, [1, 1, .1], 4); for (let i = 0; i < 6; i++) k.viga('#f08a2a', [-2.4, .67, .6], [-2.4 + Math.cos(i * 1.047) * .13, .67 + Math.sin(i * 1.047) * .13, .6], .006, 5); for (let i = 0; i < 3; i++) k.livro([2.5 + i * .04, .02 + i * .09, .7], .3, [AZUL, VERM, VERDE][i], i * .2); for (const x of [-1.6, 2.2]) k.com('madeira', () => k.cilindro('#e8e0cc', [x, 0, -1], .04, 2, .04, 14)); k.com('pano', () => { for (let i = 0; i < 12; i++) k.chapa([VERM, OURO, AZUL, VERDE][i % 4], [[0, 0], [.24, 0], [.12, -.26]], [-1.5 + i * .3, 1.98 - Math.sin(i / 11 * Math.PI) * .15, -1], 0, .015); }); },
    },
    {
      trilho: 'O velho amigo', quando: 'Antes ou depois', onde: 'Banco da praça', titulo: ['Velho amigo,', 'amigo velho'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['passaros'],
      texto: '“Um velho amigo” tende a falar de amizade antiga. “Um amigo velho” tende a falar de idade. A posição pode mudar a leitura, mas não é lei: em “a próxima reunião”, o adjetivo vem antes e só situa no tempo. Não decore “antes é subjetivo, depois é objetivo”.',
      gancho: 'E como saber a quem o termo se prende?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Velho amigo', em: [-1.7, 2.5, .2], nota: 'Amizade de longa data, em qualquer idade.' }, { t: 'Amigo velho', em: [1.7, 2.5, .2], nota: 'O amigo tem muitos anos de vida; a amizade pode ser nova.' }],
      cena: k => { praca(k, -1.5); frase(k, [['velho', VERM], 'amigo'], [-1.7, 1.6, -.2], { h: .36 }); frase(k, ['amigo', ['velho', VERM]], [1.7, 1.6, -.2], { h: .36 }); k.pessoa([-2.1, 0, .55], { ...eu(0), braco: 'alto', rot: 1.1 }); k.pessoa([-1.3, 0, .55], { ...eu(3), braco: 'alto', rot: -1.1 }); k.pessoa([1.4, 0, .55], { ...eu(0), rot: 1.1 }); k.pessoa([2.2, 0, .55], { ...eu(6), barba: true, chapeu: 'boina', cor: '#6a6258', rot: -1.1 }); k.com('madeira', () => k.viga('#5a3a26', [1.95, 0, .72], [2, .62, .68], .018)); },
    },
    {
      trilho: 'Os documentos', quando: 'Selecionar ou valorizar', onde: 'Arquivo', titulo: ['Os rasgados', 'e os preciosos'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Os documentos rasgados” separa: só aqueles. “Os preciosos documentos” pode mostrar o valor que alguém lhes dá. Locução também caracteriza: “ponte de madeira”. Mas em “trabalhou de manhã”, a expressão se prende ao verbo e vira adverbial. Pergunte sempre: modifica quem?',
      gancho: '', camera: { ang: -5, alt: 17, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Rasgados', em: [-1.5, 1.75, .5], nota: 'A propriedade seleciona uma parte do conjunto.' }, { t: 'Preciosos', em: [1.6, 2.1, .4], nota: 'A avaliação é de quem fala, e o vidro a encena.' }],
      cena: k => { acervo(k, -1.9, 4); k.mesa([-1.5, 0, .5], 1.9, .8, { h: .5, papeis: 0 }); for (let i = 0; i < 4; i++) k.bloco('#f8f0dc', [-2.2 + i * .28, .515 + i * .004, .55], [.26, .01, .36], [0, i * .2, 0]); for (let i = 0; i < 5; i++) k.chapa('#f0e0b8', [[0, 0], [.16, .03], [.13, .1], [.17, .2], [.02, .22]], [-1.05 + (i % 3) * .22, .53, .35 + Math.floor(i / 3) * .28], i, .008); k.pessoa([-1.5, 0, -.05], { ...eu(1), rot: 0 }); k.com('marmore', () => k.bloco('#e4ddcc', [1.6, 0, .3], [.9, .75, .6])); k.com('pano', () => k.bloco('#8c2430', [1.6, .75, .3], [.7, .06, .45])); k.bloco('#f8ecc8', [1.6, .82, .3], [.4, .02, .3], [.2, 0, 0]); k.com('metal', () => { for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]] as const) k.viga('#d0a848', [1.6 + a * .42, .75, .3 + b * .27], [1.6 + a * .42, 1.4, .3 + b * .27], .018); for (const b of [-1, 1]) k.viga('#d0a848', [1.18, 1.4, .3 + b * .27], [2.02, 1.4, .3 + b * .27], .018); }); k.luzinha('#ffe0a0', [1.6, 1.35, .3], .05); k.pessoa([2.7, 0, .6], { ...eu(0), rot: -1.3 }); k.foco = { em: [1.4, 2.3, 1.3], forca: 13, cor: '#ffd8a0' }; },
    },
  ],
};

export const pronomes: Narrativa = {
  id: 'summary-gramatica-pronomes', nome: 'Pronomes', materia: 'gramatica',
  fecho: 'Todo pronome aponta para alguém ou para algo. Se o dedo ficar no ar, troque pelo nome.',
  atos: [
    {
      trilho: 'O convite', quando: 'Quem é “ela”?', onde: 'Sala de festas', titulo: ['Nina, Clara', 'e “ela”'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: '“Nina disse a Clara que ela receberia o convite.” Ela quem? O pronome evita repetir o nome, mas você precisa saber a quem ele aponta. Não vale pegar o nome mais próximo e pronto. Se as duas servem, escreva o nome da destinatária e acabou a dúvida.',
      gancho: 'E quando o dedo aponta para coisas?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Nina', em: [-2, 1.95, .5], nota: 'Pode ser ela a receber: a frase permite a leitura.' }, { t: 'Clara', em: [2, 1.95, .5], nota: 'Também pode ser. Só o contexto ou o nome resolvem.' }],
      cena: k => { const x = frase(k, [['ela', VERM]], [0, 1.75, -.2], { h: .5 }); elo(k, [x[0] - .3, 1.95, -.1], [-2, 1.4, .5], '#e0a030', .35); elo(k, [x[0] + .3, 1.95, -.1], [2, 1.4, .5], '#e0a030', .35); k.pessoa([-2, 0, .5], { ...eu(1), rot: .9 }); k.pessoa([2, 0, .5], { ...eu(1), pele: '#edc4a2', cor: '#a8433a', saia: '#7a2f3a', rot: -.9 }); k.vivo(() => { k.bloco('#fffaf0', [0, 0, 0], [.6, .4, .03]); k.viga('#d8c8a0', [-.3, .4, .02], [0, .18, .02], .008); k.viga('#d8c8a0', [.3, .4, .02], [0, .18, .02], .008); k.esfera('#a82a3a', [0, .19, .03], .06, [1, 1, .4], 3); }, (g, t) => { g.position.set(Math.sin(t * .7) * .9, .7, .6); g.rotation.z = Math.sin(t * .7) * .12; }); for (const s of [-1, 1]) k.coluna([s * 3, 0, -1], 2.2); },
    },
    {
      trilho: 'Este, esse', quando: 'Aquele também', onde: 'Três livros', titulo: ['Perto de mim,', 'de você, de ninguém'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Este” costuma apontar para perto de quem fala; “esse”, para perto de quem ouve; “aquele”, para longe dos dois. No texto formal, “isto” anuncia o que vem e “isso” retoma o que já foi dito. O uso real varia, então confira sempre o contexto.',
      gancho: 'E para apontar dentro do texto?', camera: { ang: -4, alt: 17, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Este', em: [-2, 2.05, .6], nota: 'Junto de quem fala: primeira pessoa. Livro na mão.' }, { t: 'Esse', em: [.1, 2.05, .6], nota: 'Junto do interlocutor: segunda pessoa do discurso.' }, { t: 'Aquele', em: [2.6, 2.3, -1], nota: 'Afastado de ambos: por isso o braço aponta longe.' }],
      cena: k => { k.pessoa([-2.4, 0, .6], { ...eu(0), mao: 'livro', corMao: VERM, rot: 1.1, esc: 1.65 }); k.pessoa([-.3, 0, .6], { ...eu(1), mao: 'livro', corMao: AZUL, rot: -1.1, esc: 1.65 }); k.com('marmore', () => k.bloco('#e4ddcc', [2.6, 0, -1], [.7, .9, .6])); k.livro([2.6, .92, -1], .36, VERDE, .2); k.placa('este', [-2.2, 0, 1.15], { w: .8, h: .3, fundo: VERM, tinta: '#fffaf0' }); k.placa('esse', [-.2, 0, 1.15], { w: .8, h: .3, fundo: AZUL, tinta: '#fffaf0' }); k.placa('aquele', [2.6, .28, -.66], { w: .66, h: .28, fundo: VERDE, tinta: '#fffaf0' }); for (let i = 0; i < 9; i++) k.bloco('#c8b890', [.4 + i * .22, .004, .45 - i * .16], [.12, .006, .05], [0, .63, 0]); k.estante([-2.6, 0, -1.6], 1.6, 1.8, 0); },
    },
    {
      trilho: 'O fio do texto', quando: 'Para trás, para frente', onde: 'Varal de frases', titulo: ['O convite chegou.', 'Ele…'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: '“O convite chegou. Ele estava assinado.” “Ele” volta ao que já foi dito: anáfora. “Só desejo isto: que todos participem.” “Isto” aponta para o que ainda vem: catáfora. E “você” fala com a segunda pessoa, mas pede verbo na terceira: “Você chegou”.',
      gancho: 'E o “que”, retoma o quê?', camera: { ang: 5, alt: 16, dist: 12.2, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Anáfora', em: [-1.7, 3, .1], nota: 'O fio corre para trás, até “convite”. Retoma.' }, { t: 'Catáfora', em: [1.8, 3, .1], nota: 'O fio corre para a frente, até a oração anunciada.' }],
      cena: k => { k.com('madeira', () => { for (const x of [-3.4, 0, 3.4]) k.cilindro('#6a4630', [x, 0, 0], .07, 2.1, .06, 14); }); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const y = (f: number) => 2.05 - Math.sin(f * Math.PI) * .12; k.viga('#d8d0c0', [s * i / 12 * 3.4, y(i / 12), 0], [s * (i + 1) / 12 * 3.4, y((i + 1) / 12), 0], .012, 6); } const a = frase(k, [['convite', AZUL], ['ele', VERM]], [-1.7, 1.5, .05], { h: .42, solta: true, vao: .5 }), b = frase(k, [['isto', VERM], ['que todos participem', AZUL]], [1.75, 1.6, .05], { h: .255, solta: true, vao: .16 }); elo(k, [a[1], 2.02, .1], [a[0], 2.02, .1], '#e0a030', .4); elo(k, [b[0], 1.95, .1], [b[1], 1.95, .1], '#3fa08a', .45); k.pessoa([-2.2, 0, .8], { ...eu(1), braco: 'alto', rot: 2.6 }); k.pessoa([2.2, 0, .8], { ...eu(0), rot: -2.6 }); k.cesto([-.8, 0, .9]); k.arvore([3.7, 0, -1.6], 1.8); },
    },
    {
      trilho: 'O livro sumiu', quando: 'Pronome relativo', onde: 'Estante com vão', titulo: ['O livro que li', 'sumiu'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: '“O livro que li sumiu.” Este “que” faz duas coisas: retoma “livro” e abre uma oração. Dentro dela, é objeto de “li”: li o livro. Por isso classe e função andam juntas. “Eu” e “ele” costumam ser sujeito; “me”, “o”, “lhe” e “mim” ocupam outros lugares.',
      gancho: 'E onde pôr o “me”?', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O vão', em: [1.75, 2.05, -.9], nota: 'O antecedente é “livro”: é dele que o “que” fala.' }, { t: 'O “que”', em: [-.9, 2.85, .1], nota: 'Retoma o nome e ainda completa o verbo “li”.' }],
      cena: k => { k.com('madeira', () => { for (let j = 0; j < 4; j++) k.bloco('#7a5236', [1.75, .08 + j * .58, -1.1], [2.6, .06, .42]); for (const s of [-1, 1]) k.bloco('#6a4630', [1.75 + s * 1.3, 0, -1.1], [.07, 1.95, .42]); }); for (let j = 0; j < 3; j++) for (let i = 0; i < 15; i++) if (!(j === 1 && i >= 6 && i <= 8)) k.bloco([VERM, AZUL, OURO, VERDE, ROXO][(i * 7 + j * 3) % 5], [.6 + i * .162, .14 + j * .58, -1.05], [.12, .38 + ((i * 5 + j) % 4) * .03, .28]); const x = frase(k, ['o livro', ['que', VERM], 'li'], [-1.3, 1.75, -.1], { h: .42 }); elo(k, [x[1], 2.25, 0], [x[0], 2.25, 0], '#e0a030', .35); k.pessoa([.9, 0, .3], { ...eu(1), braco: 'alto', rot: 2.4 }); k.foco = { em: [1.4, 2.3, .8], forca: 12, cor: '#ffd8a0' }; k.velas(3, [-2.6, 0, .6], .14); },
    },
    {
      trilho: 'O ímã', quando: 'Colocação pronominal', onde: 'Oficina', titulo: ['Não me', 'avisaram'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Não me avisaram”: a negação puxa o pronome para antes do verbo. Relativos e conjunções subordinativas também atraem. No início da frase, a tradição pede “Avisaram-me”, embora “Me avisaram” seja comum na fala. No futuro sem atração: “Enviar-lhe-ei”.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A atração', em: [-1.6, 2.75, .2], nota: 'Próclise: “não” traz o “me” para perto de si.' }, { t: 'Sem ímã', em: [1.8, 2.3, .2], nota: 'Ênclise: nada atrai, e o pronome fica depois do verbo.' }],
      cena: k => { frase(k, [['não', VERM]], [-2.7, 1.35, .1], { h: .4 }); ima(k, [-2, 1.55, .15], .2, Math.PI / 2); k.vivo(() => k.placa('me', [0, 0, 0], { w: .5, h: .4, fundo: OURO, tinta: '#fffaf0' }), (g, t) => { g.position.set(-1.45 + Math.max(0, Math.cos(t * .8)) * .18, 1.35, .14); }); frase(k, ['avisaram'], [-.35, 1.35, .1], { h: .4 }); frase(k, ['avisaram', ['me', OURO]], [2.05, 1.35, .1], { h: .4, vao: .02 }); k.pessoa([-2.2, 0, .8], { ...eu(0), braco: 'alto', rot: 2.8 }); k.pessoa([.8, 0, .8], { ...eu(1), rot: 1.6 }); k.pessoa([3, 0, .8], { ...eu(3), rot: -2.4 }); k.engrenagem('#8a9298', [3, 2.1, -1.2], .45, .3); k.engrenagem('#c08a3a', [2.35, 1.65, -1.2], .3, -.45); },
    },
  ],
};
