import type { Narrativa } from '../tipos';
import { cama } from '../pecasLet';
import { acervo, balao, balcao, elo, eu, frase, onibus, porta } from '../pecasLing';
import { alvo, competencias, corretor, flecha, folhao, tesoura, varal } from '../pecasRed';
import { carteira, celular } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';

export const mitos: Narrativa = {
  id: 'summary-redacao-a-dissertacao-no-vestibular-mitos-e-verdades', nome: 'Mitos e Verdades', materia: 'redacao',
  fecho: 'Antes de obedecer a uma regra, procure-a no edital. O que não está lá é só boato.',
  atos: [
    {
      trilho: 'O contrato', quando: 'Três cláusulas', onde: 'Sala da prova', titulo: ['Tema, gênero', 'e comando'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Leia a proposta como um contrato. O tema diz sobre o que escrever; o gênero, em que forma; o comando, que operação executar. Alguém escreveu com elegância sobre tecnologia quando se pediam os efeitos das telas sobre o sono de adolescentes. Respondeu a uma pergunta que ninguém fez.',
      gancho: 'E as regras que todo mundo repete?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Três cláusulas', em: [-1.6, 2.65, -.3], nota: 'Sublinhe as três antes de escrever e confira cada uma no fim.' }, { t: 'O recorte', em: [1.7, 1.7, .3], nota: 'Telas, sono, adolescentes: a proposta pedia esta cena.' }],
      cena: k => { folhao(k, [-1.6, .45, -.4], { w: 1.7, h: 1.95, linhas: 12, marcas: { 2: '#f2d27a', 5: '#a8d8c0', 8: '#f0b0a0' } }); ['tema', 'gênero', 'comando'].forEach((t, i) => { k.com('pintura', () => k.cilindro(VERM, [-.55, 1.95 - i * .42, -.3], .13, .05, .13, 24, [Math.PI / 2, 0, 0])); k.placa(t, [.05, 1.84 - i * .42, -.3], { w: .85, h: .24, fundo: [OURO, VERDE, VERM][i], tinta: PAPEL }); }); k.pessoa([-2.9, 0, .4], { ...eu(1), rot: .9, mao: 'livro' }); cama(k, 1.8, .4, { c: '#4a5a8a', rot: .15, quem: eu(0) }); celular(k, [1.45, .52, .3], .2, undefined, -1.2); },
    },
    {
      trilho: 'Os mitos', quando: 'Regras que não existem', onde: 'Beira da estrada', titulo: ['Quatro placas', 'sem lei nenhuma'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Não há número mágico de linhas por parágrafo. A primeira pessoa não zera: carta e relato a exigem. Citar autor não garante nota. E a introdução não precisa começar na Grécia Antiga: pode partir de um dado, de um conceito ou de um contraste.',
      gancho: 'Então não existe regra nenhuma?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Boatos', em: [-1.6, 2.3, -.4], nota: 'Circulam como lei. Nenhuma delas está no edital das bancas.' }, { t: 'Fora daqui', em: [2.3, 2.05, .4], nota: 'Preferência transformada em lei custa argumento bom.' }],
      cena: k => { k.rua(8, -1.5, { tipo: 'sobrado' }); k.placa('7 linhas\npor parágrafo', [-2.5, .75, -.3], { w: 1.25, h: .7, fundo: '#f0c040', tinta: '#2a2420', pes: true, rot: .12 }); k.placa('“eu” zera', [-.95, .75, -.6], { w: 1.2, h: .6, fundo: '#d8482e', tinta: PAPEL, pes: true, rot: -.08 }); k.placa('cite um filósofo', [.1, .03, .75], { w: 1.35, h: .5, fundo: '#4a7aa8', tinta: PAPEL, inclinar: -.4, rot: .15 }); k.em([1.35, .55, .15], () => k.placa('Grécia Antiga', [0, 0, 0], { w: 1.25, h: .55, fundo: '#7a5a9a', tinta: PAPEL }), -.3); k.com('madeira', () => { k.viga('#7a5236', [1.3, 0, .1], [1.35, .6, .1], .035); }); k.pessoa([2.35, 0, .4], { ...eu(0), rot: -1.2, braco: 'alto', mao: 'martelo' }); k.pessoa([-1.7, 0, .7], { ...eu(1), rot: 2.6 }); k.moita([3.1, 0, -.6], 1); k.moita([-3.2, 0, .5], .9); },
    },
    {
      trilho: 'O limite real', quando: 'Trinta e sete', onde: 'Pátio do edital', titulo: ['Trinta linhas', 'no máximo'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['vento'],
      texto: 'Alguns limites são reais e estão no edital. No Enem, o espaço tem trinta linhas; o texto com até sete é considerado insuficiente e recebe zero. Esses estão gravados na pedra. O resto é costume de cursinho e pode ser quebrado quando o argumento pede.',
      gancho: 'Quanto custa obedecer a um boato?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Até 7: zero', em: [-1.9, 2.5, -.2], nota: 'Texto insuficiente: não há o que avaliar ali.' }, { t: '30 linhas', em: [1.5, 3, -.2], nota: 'O espaço inteiro da folha oficial do Enem.' }],
      cena: k => { k.com('marmore', () => { k.bloco('#c8c0ae', [-1.8, 0, -.35], [1.7, .25, .8]); k.bloco('#c8c0ae', [1.5, 0, -.35], [2, .25, .8]); }); folhao(k, [-1.8, .25, -.3], { w: 1.2, h: 1.9, linhas: 30, cheias: 7, pes: false, marcas: { 7: '#e8604a' }, tinta: '#8a3a30' }); folhao(k, [1.5, .25, -.3], { w: 1.5, h: 2.4, linhas: 30, pes: false }); k.pessoa([-.35, 0, .4], { ...eu(0), rot: 2.7, braco: 'alto' }); k.pessoa([.15, 0, .75], { ...eu(1), rot: 2.4, mao: 'livro' }); k.coluna([-3.1, 0, -.9], 2.3); k.coluna([3.1, 0, -.9], 2.3); },
    },
    {
      trilho: 'A tesoura', quando: 'O bom exemplo', onde: 'Mesa de estudo', titulo: ['O corte', 'que doeu na nota'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Uma estudante cortou um bom exemplo porque acreditava que parágrafo de desenvolvimento não pode passar de sete linhas. A regra inventada custou justamente o desenvolvimento, que era o que a banca avaliava. A tesoura obedeceu a uma lei que não existe.',
      gancho: 'E as bancas pedem a mesma coisa?', camera: { ang: 5, alt: 16, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O exemplo', em: [1.55, 1.5, .5], nota: 'Era a prova do argumento. Foi parar no chão.' }, { t: 'O que sobrou', em: [-.9, 2.75, -.2], nota: 'Um parágrafo que afirma e não desenvolve nada.' }],
      cena: k => { folhao(k, [-.9, .75, -.3], { w: 1.8, h: 1.75, linhas: 11, cheias: 7 }); k.em([1.35, .28, .55], () => folhao(k, [0, 0, 0], { w: 1.8, h: .7, linhas: 5, pes: false, marcas: { 0: '#a8d8c0', 1: '#a8d8c0', 2: '#a8d8c0', 3: '#a8d8c0', 4: '#a8d8c0' } }), -.12); tesoura(k, [.55, 1.05, .25], 1.35, -.1); k.pessoa([2.7, 0, .1], { ...eu(1), rot: -.8 }); k.mesa([-2.9, 0, .1], .9, .7, { h: .5, papeis: 2 }); k.livro([-2.9, .52, .1], .16, VERDE, .2); for (let i = 0; i < 9; i++) k.bloco(PAPEL, [k.sorte(-.2, 2.3), .01, k.sorte(.75, 1.25)], [.09, .008, .06], [0, i, 0]); },
    },
    {
      trilho: 'Três bancas', quando: 'O mesmo parágrafo', onde: 'Diante de três portas', titulo: ['Uma chave,', 'três portas'], luz: 'dia', chao: 'cidade', fundo: 'antiga', som: ['multidao'],
      texto: 'Leve o mesmo parágrafo final, com ministério, meio e finalidade. No Enem, ele cumpre a competência 5. Na Fuvest, ocupa o lugar que deveria fechar a reflexão sobre a coletânea. Na Unicamp, se a proposta pede carta à direção da escola, ele fala com a pessoa errada.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Intervenção', em: [-2.2, 2.75, -.3], nota: 'O Enem exige proposta para o problema discutido.' }, { t: 'Reflexão', em: [0, 2.75, -.3], nota: 'A Fuvest valoriza a leitura crítica da coletânea.' }, { t: 'Interlocutor', em: [2.2, 2.75, -.3], nota: 'A Unicamp define quem escreve, para quem e com que fim.' }],
      cena: k => { k.com('reboco', () => k.bloco('#d8c8ac', [0, 0, -.75], [6.9, 2.6, .3])); porta(k, -2.2, -.55, { c: VERDE, aberta: true, w: 1.1, h: 1.75 }); porta(k, 0, -.55, { c: AZUL, w: 1.1, h: 1.75 }); porta(k, 2.2, -.55, { c: VERM, cadeado: true, w: 1.1, h: 1.75 }); ['Enem', 'Fuvest', 'Unicamp'].forEach((t, i) => k.placa(t, [(i - 1) * 2.2, 1.92, -.5], { w: 1.2, h: .36, fundo: PAPEL, tinta: [VERDE, AZUL, VERM][i] })); k.pessoa([-2.6, 0, .5], { ...eu(1), rot: 2.6, braco: 'alto' }); k.pessoa([.55, 0, .6], { ...eu(0), rot: -2.6 }); k.pessoa([2.8, 0, .6], { ...eu(3), rot: -2.5, mao: 'cartaz', corMao: PAPEL }); k.bloco('#b8b0a0', [0, 0, -.2], [6.9, .08, .6]); },
    },
  ],
};

export const avalia: Narrativa = {
  id: 'summary-redacao-o-que-se-avalia-na-dissertacao-competencias-e-habilidades', nome: 'O que se Avalia', materia: 'redacao',
  fecho: 'A soma não premia o brilho num ponto. Premia a regularidade nos cinco.',
  atos: [
    {
      trilho: 'Cinco leituras', quando: 'De 0 a 200, cinco vezes', onde: 'Sala de correção', titulo: ['Um texto,', 'cinco pares de olhos'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'O Enem lê a mesma folha cinco vezes. Norma escrita. Compreensão da proposta e uso de conhecimentos. Seleção e organização dos argumentos. Coesão. E a proposta de intervenção, com respeito aos direitos humanos. Cada leitura enxerga outra camada do mesmo parágrafo.',
      gancho: 'Uma frase pode ir bem numa e mal noutra?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A folha', em: [0, 2.8, -.5], nota: 'A mesma redação, sem mudar uma vírgula entre as leituras.' }, { t: 'As lentes', em: [2.6, 1.9, .5], nota: 'Norma, tema, projeto, coesão e intervenção.' }],
      cena: k => { folhao(k, [0, .55, -.6], { w: 1.7, h: 2, linhas: 16 }); ['norma', 'tema', 'projeto', 'coesão', 'proposta'].forEach((t, i) => { const x = (i - 2) * 1.28, z = .75 - Math.abs(i - 2) * .22; k.pessoa([x, 0, z], { ...eu(i), rot: Math.PI - x * -.28, esc: 1.45 }); k.com('metal', () => { k.anel([AZUL, OURO, VERDE, ROXO, VERM][i], [x + .33, 1.02, z - .1], .15, .025, [0, 0, 0]); k.viga('#6a4630', [x + .3, .62, z - .06], [x + .32, .88, z - .1], .025); }); k.placa(t, [x, 0, z + .38], { w: .95, h: .24, fundo: [AZUL, OURO, VERDE, ROXO, VERM][i], tinta: PAPEL }); }); },
    },
    {
      trilho: 'A frase', quando: 'Bauman e a evasão', onde: 'Banca de leitura', titulo: ['Tempos líquidos,', 'causa evaporada'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Segundo Bauman, vivemos tempos líquidos, por isso a evasão escolar aumenta.” A competência 1 não vê erro. A 2 vê um autor citado, mas não aplicado. A 3 vê uma causa sem explicação: nada mostra como vínculos fluidos produziriam abandono. Falta a ponte.',
      gancho: 'Como cada leitura vira número?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Autor citado', em: [-2.1, 2.3, 0], nota: 'Está lá, mas ainda não trabalha pelo argumento.' }, { t: 'O vão', em: [0, 1.75, .2], nota: '“Por isso” anuncia a causa que ninguém explicou.' }, { t: 'Evasão', em: [2.1, 2.3, 0], nota: 'O problema do tema, do outro lado do buraco.' }],
      cena: k => { k.com('pedra', () => { k.bloco('#a89878', [-2.1, 0, 0], [2, .7, 1.3]); k.bloco('#a89878', [2.1, 0, 0], [2, .7, 1.3]); }); k.estatua([-2.4, .7, -.1], '#8c9a9c', 1.3); k.placa('tempos\nlíquidos', [-1.5, .72, .3], { w: .85, h: .5, fundo: '#4a8aa8', tinta: PAPEL }); k.com('madeira', () => { k.bloco('#9a7048', [-.95, .66, 0], [.4, .05, .7], [0, 0, -.12]); k.bloco('#9a7048', [.95, .66, 0], [.4, .05, .7], [0, 0, .12]); }); k.placa('por isso', [0, .1, .4], { w: .95, h: .32, fundo: VERM, tinta: PAPEL }); k.em([2, .7, 0], () => carteira(k, 0, 0), 0); k.em([2.7, .7, .2], () => carteira(k, 0, 0), .3); k.pessoa([-1, .7, .45], { ...eu(1), rot: 1.4, esc: 1.35, braco: 'alto' }); },
    },
    {
      trilho: 'A soma', quando: 'Dois corretores', onde: 'Bancas separadas', titulo: ['Um não vê', 'a nota do outro'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'São seis níveis, de 40 em 40 pontos, até 200 em cada competência: a soma chega a 1000. Dois corretores leem sem saber a nota um do outro. Diferença maior que 100 pontos no total, ou que 80 numa competência, chama um terceiro.',
      gancho: 'E se quatro notas forem ótimas?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Corretor 1', em: [-1.9, 1.85, -.2], nota: 'Avalia sozinho as cinco competências, de 0 a 200.' }, { t: 'O terceiro', em: [.42, 2.35, -.9], nota: 'Só entra em cena quando os dois discordam demais.' }, { t: 'Corretor 2', em: [1.9, 1.85, -.2], nota: 'Lê a mesma redação, do outro lado do biombo.' }],
      cena: k => { corretor(k, -1.9, .5, { ...eu(2), cabelo: 'longo' }); corretor(k, 1.9, .5, eu(3)); k.com('madeira', () => { k.bloco('#8a5f3c', [0, 0, .5], [.07, 1.25, 1.5]); k.bloco('#6a4630', [0, 1.25, .5], [.12, .06, 1.56]); }); k.pessoa([.42, 0, -1], { ...eu(6), rot: 0, esc: 1.7, mao: 'livro' }); k.placa('720', [-1, 0, 1], { w: .7, h: .36, fundo: PAPEL, tinta: AZUL }); k.placa('880', [1, 0, 1], { w: .7, h: .36, fundo: PAPEL, tinta: VERM }); },
    },
    {
      trilho: 'A regularidade', quando: '200 não salva 40', onde: 'Pódio das notas', titulo: ['Nenhuma coluna', 'carrega a outra'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'Gramática impecável: a competência 1 vai a 200. Mas o segundo argumento repete o primeiro, e a intervenção diz só “o governo deve investir em educação”. A 3 e a 5 caem. As notas se somam e não se compensam: o total fica longe do máximo.',
      gancho: 'O que separa 160 de 200?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Norma', em: [-1.75, 2.35, 0], nota: 'Competência 1 no alto. Sozinha, vale um quinto.' }, { t: 'Projeto', em: [0, 1.45, 0], nota: 'Competência 3: o texto não progride e a nota desce.' }, { t: 'Intervenção', em: [1.9, 1.3, 0], nota: 'Competência 5: sem meio, finalidade nem detalhamento.' }],
      cena: k => { competencias(k, [200, 160, 80, 160, 40], 0, 0, { passo: .92, alto: 1.75 }); k.pessoa([-2.9, 0, .5], { ...eu(1), rot: .9, braco: 'alto' }); k.pessoa([2.8, 0, .5], { ...eu(0), rot: -.9 }); k.caixas(3, [2.9, -.8], .4); },
    },
    {
      trilho: 'O detalhe', quando: 'Versão A, versão B', onde: 'Portão da escola', titulo: ['O direito', 'só no papel'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Versão A: “A Constituição garante a educação, mas muitos jovens abandonam a escola.” Versão B explica: quando o jovem precisa trabalhar à tarde para completar a renda da casa, esse direito existe só no papel. A frase de ligação transforma menção em argumento.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A lei', em: [-2.1, 2.45, -.3], nota: 'Garante a educação como direito de todos.' }, { t: 'A vida', em: [1.9, 2.05, .5], nota: 'O trabalho da tarde ocupa a hora da aula.' }],
      cena: k => { porta(k, -2.1, -.6, { c: AZUL, aberta: true, placa: 'Escola', w: 1.2, h: 1.7 }); k.com('reboco', () => { k.bloco('#e0cba8', [-3.2, 0, -.7], [1, 2.1, .2]); k.bloco('#e0cba8', [-.75, 0, -.7], [1.45, 2.1, .2]); }); k.placa('educação,\ndireito de todos', [-.75, 1, -.56], { w: 1.2, h: .55, fundo: PAPEL, tinta: AZUL }); k.mercado(1, [2, -.4]); k.pessoa([1.75, 0, .6], { ...eu(0), rot: -.5, mao: 'saco' }); k.caixas(3, [2.7, .6], .3); k.pessoa([-2.6, 0, .4], { ...eu(1), rot: 2.6, mao: 'livro' }); k.pessoa([-1.5, 0, .5], { ...eu(2), rot: 2.4 }); elo(k, [-1, .06, .9], [1.3, .06, .9], '#e0a030', .5); },
    },
  ],
};

export const organizar: Narrativa = {
  id: 'summary-redacao-organizando-as-ideias-brainstorm-e-mind-maps', nome: 'Organizando as Ideias', materia: 'redacao',
  fecho: 'Dois argumentos dominados valem mais que quatro nomeados. O mapa bom cabe em quatro linhas.',
  atos: [
    {
      trilho: 'O círculo', quando: 'Sem planejar', onde: 'Descampado', titulo: ['Andar muito,', 'voltar ao começo'], luz: 'tarde', chao: 'areia', fundo: 'dunas', som: ['vento'],
      texto: 'Quem escreve sem plano decide o argumento enquanto escreve, e só descobre no terceiro parágrafo que já disse tudo no segundo. Volta à ideia mais fácil, e o texto gira em círculo. Planejar leva poucos minutos e decide quatro coisas: tese, dois argumentos, ordem e conclusão.',
      gancho: 'Como encher a página de ideias?', camera: { ang: 0, alt: 21, dist: 12.6, alvo: [0, .5, 0] },
      rotulos: [{ t: 'As pegadas', em: [1.6, .7, .5], nota: 'O segundo parágrafo já passou por aqui, e voltou.' }, { t: 'O autor', em: [-1.6, 1.75, .3], nota: 'Caminha sem mapa e pisa nas próprias marcas.' }],
      cena: k => { for (let i = 0; i < 44; i++) { const a = i / 44 * 6.28, r = 1.75 + (i % 2 ? .08 : -.08); k.com('areia', () => k.bloco('#8a6a44', [Math.cos(a) * r, .005, Math.sin(a) * r * .72], [.09, .012, .17], [0, -a, 0])); } k.vivo(() => k.pessoa([0, 0, 0], { ...eu(0), andando: true, rot: 0, mao: 'livro' }), (g, t) => { const a = t * .22 + 2.6; g.position.set(Math.cos(a) * 1.75, 0, Math.sin(a) * 1.26); g.rotation.y = -a; }); k.placa('?', [0, .55, -.05], { w: .5, h: .5, fundo: '#e8c87a', tinta: '#5a3a24', pes: true }); k.pedras(6, [2.9, -.7], .5); k.cacto([-3, 0, -.8], 1); },
    },
    {
      trilho: 'Cinco perguntas', quando: 'Brainstorm dirigido', onde: 'Estrada de terra', titulo: ['O tomate', 'da caixa de baixo'], luz: 'dia', chao: 'lama', fundo: 'campos', som: ['vento', 'maquinas'],
      texto: 'Tema: reduzir o desperdício de alimentos. Lista livre repete o senso comum; pergunta puxa matéria. Causas? Estrada ruim, caminhão sem refrigeração. Consequências? Preço alto, fome ao lado da sobra. Atores? Do produtor ao Estado. Exemplos? O tomate amassado na caixa de baixo.',
      gancho: 'Onde pendurar tudo isso?', camera: { ang: -5, alt: 15, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Causa', em: [-1.2, 2.3, -.2], nota: 'O caminhão chacoalha na estrada, sem refrigeração.' }, { t: 'Exemplo', em: [1.75, 1.5, .5], nota: 'O peso das caixas de cima esmaga o tomate de baixo.' }, { t: 'Atores', em: [2.9, 2, 0], nota: 'Produtor, transportadora, varejo, consumidor, Estado.' }],
      cena: k => { k.em([-1.3, 0, -.25], () => k.caminhao('#4a7a9a', '#a87a4a', 1.25), 0); for (let j = 0; j < 3; j++) k.com('madeira', () => { for (const s of [-1, 1]) k.bloco('#a87a4a', [1.75, j * .4, .4 + s * .27], [.95, .3, .04]); for (const s of [-1, 1]) k.bloco('#a87a4a', [1.75 + s * .46, j * .4, .4], [.04, .3, .55]); k.bloco('#8a5f3c', [1.75, j * .4, .4], [.95, .03, .55]); }); for (let i = 0; i < 27; i++) { const j = i % 3; k.com('liso', () => k.esfera(j ? '#d8402e' : '#9a2a20', [1.4 + (Math.floor(i / 3) % 5) * .175, .3 + j * .4, .27 + Math.floor(i / 15) * .24], .1, [1.05, j ? .95 : .55, 1.05], 2)); } k.com('liso', () => k.cilindro('#b83026', [1.6, .005, .95], .34, .012, .34, 26)); k.pessoa([2.9, 0, .1], { ...eu(0), chapeu: 'palha', rot: -.9 }); k.pessoa([.5, 0, .5], { ...eu(1), rot: 1.2, mao: 'livro' }); k.lavoura('milho', [-1, -1.8], 12, 2); },
    },
    {
      trilho: 'O mapa', quando: 'Um ramo por eixo', onde: 'Praça', titulo: ['A árvore', 'das ideias'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['passaros'],
      texto: 'O mapa mental prende tudo em torno do recorte: um ramo para cada eixo de análise. De repente se vê o que se liga a quê. Geografia explica a logística; Biologia, a decomposição que libera metano; Sociologia, a desigualdade no acesso à comida.',
      gancho: 'Tudo isso entra no texto?', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.3, 0] },
      rotulos: [{ t: 'O recorte', em: [0, .95, .5], nota: 'Desperdício de alimentos: tudo sai deste tronco.' }, { t: 'Os ramos', em: [2.4, 3, 0], nota: 'Cada eixo de análise segura as próprias ideias.' }],
      cena: k => { const R: [number, number, string, string][] = [[-2.5, 1.25, 'preço alto', OURO], [-1.75, 2.1, 'logística', AZUL], [0, 2.55, 'metano', VERDE], [1.75, 2.1, 'aparência', VERM], [2.5, 1.25, 'fome no mundo', ROXO]]; k.com('casca', () => { k.cilindro('#6a4a30', [0, 0, -.3], .3, 1.1, .2, 18); for (const [x, y] of R) { k.viga('#6a4a30', [0, .95, -.3], [x * .55, .75 + y * .4, -.3], .11, 9, .07); k.viga('#6a4a30', [x * .55, .75 + y * .4, -.3], [x, y + .05, -.25], .07, 8, .035); } }); for (const [x, y] of R) for (let i = 0; i < 3; i++) k.copa('#5a8a48', [x + (i - 1) * .32, y + .3 + (i % 2) * .15, -.5], .24, [1, .8, .8]); for (const [x, y, t, c] of R) k.placa(t, [x, y - .15, -.12], { w: 1.15, h: .32, fundo: c, tinta: PAPEL }); k.pessoa([-1.2, 0, .7], { ...eu(1), rot: 2.6, braco: 'alto' }); k.pessoa([1.3, 0, .6], { ...eu(0), rot: -2.6 }); },
    },
    {
      trilho: 'A poda', quando: 'Selecionar é cortar', onde: 'Praça', titulo: ['O que sai', 'do mapa'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['passaros'],
      texto: 'Corte primeiro o que é de outro recorte: “a fome no mundo” leva o tema para a escala global. Depois, o que você não sabe explicar. Por fim, a ideia repetida com roupa nova. “O consumidor deveria ter consciência” sai porque é conselho, não argumento.',
      gancho: 'E em que ordem ficam os que restam?', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Podados', em: [1.9, .9, .8], nota: 'Outro recorte e conselho moral: não entram no texto.' }, { t: 'Ficaram', em: [-1.5, 2.75, -.1], nota: 'Logística e padrão estético, com repertório próprio.' }],
      cena: k => { const R: [number, number, string, string][] = [[-1.7, 1.85, 'logística', AZUL], [.8, 2.2, 'aparência', VERM]]; k.com('casca', () => { k.cilindro('#6a4a30', [-.4, 0, -.3], .3, 1.1, .2, 18); for (const [x, y] of R) k.viga('#6a4a30', [-.4, .95, -.3], [x, y + .05, -.25], .11, 9, .05); k.viga('#6a4a30', [-.4, 1, -.3], [.5, 1.2, -.3], .09, 9, .08); k.viga('#6a4a30', [.95, .06, .95], [2.6, .1, .75], .07, 8, .04); }); for (const [x, y] of R) for (let i = 0; i < 4; i++) k.copa('#5a8a48', [x + (i - 1.5) * .3, y + .32 + (i % 2) * .16, -.5], .25, [1, .8, .8]); for (const [x, y, t, c] of R) k.placa(t, [x, y - .15, -.1], { w: 1.2, h: .34, fundo: c, tinta: PAPEL }); k.em([1.1, .1, .95], () => k.placa('fome no mundo', [0, 0, 0], { w: 1.25, h: .34, fundo: '#8a7a98', tinta: PAPEL }), .2); k.em([2.3, .06, .8], () => k.placa('conselho', [0, 0, 0], { w: .9, h: .3, fundo: '#a89a80', tinta: PAPEL }), -.3); k.pessoa([1.75, 0, .1], { ...eu(0), rot: -1 }); tesoura(k, [1.2, 1.1, .3], .9, 0); },
    },
    {
      trilho: 'Quatro linhas', quando: 'O plano pronto', onde: 'Banca do mercado', titulo: ['Do volume', 'à aparência'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Tese: o desperdício vem mais da distribuição que da casa do consumidor. Argumento 1: perdas no transporte e no varejo. Argumento 2: padrões que descartam alimento bom por estar feio. Conclusão: logística e doação. Primeiro o volume, depois a escolha econômica por trás dele.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O plano', em: [0, 2.7, -.5], nota: 'Quatro decisões à vista antes da primeira frase.' }, { t: 'Bonitos', em: [-1.9, 1.15, .5], nota: 'Vão para a gôndola do supermercado, bem iluminada.' }, { t: 'Feios', em: [1.9, 1.15, .5], nota: 'Tão bons quanto os outros, vão para o descarte.' }],
      cena: k => { varal(k, ['tese', 'transporte', 'aparência', 'doação'], -.6, 1.55, 1.5); const banca = (x: number, feio: boolean) => { k.com('madeira', () => { k.bloco('#9a7048', [x, 0, .45], [1.7, .45, .75]); k.bloco('#7a5236', [x, .45, .82], [1.7, .12, .05]); }); for (let i = 0; i < 18; i++) k.com('liso', () => k.esfera(feio ? ['#c86a4a', '#b8903a', '#8a6a3a'][i % 3] : '#d83a2a', [x - .68 + (i % 6) * .27, .56, .22 + Math.floor(i / 6) * .22], .115, feio ? [1 + (i % 3) * .2, .75 + (i % 2) * .4, .9] : [1.05, .95, 1.05], 2)); }; banca(-1.9, false); banca(1.9, true); k.pessoa([0, 0, .5], { ...eu(1), rot: .7, mao: 'saco' }); },
    },
  ],
};

export const projeto: Narrativa = {
  id: 'summary-redacao-projeto-de-texto-em-favor-da-progressao-textual', nome: 'Projeto de Texto', materia: 'redacao',
  fecho: 'Se duas frases do resumo trocam de lugar sem prejuízo, o projeto ainda não existe.',
  atos: [
    {
      trilho: 'A planta', quando: 'Antes da obra', onde: 'Canteiro', titulo: ['Cada parágrafo', 'tem uma função'], luz: 'dia', chao: 'lama', fundo: 'bairro', som: ['maquinas'],
      texto: 'Projeto de texto é a planta da casa: diz onde a tese aparece, que argumento vem primeiro, como um se apoia no outro e o que a conclusão retoma. O corretor não vê o rascunho, mas percebe a planta quando cada parágrafo faz algo diferente e necessário.',
      gancho: 'Que casa vamos levantar?', camera: { ang: 5, alt: 16, dist: 12.4, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A planta', em: [-1.9, 1.35, .6], nota: 'O plano que o leitor nunca vê, mas sente.' }, { t: 'A obra', em: [1.4, 2.85, -.3], nota: 'Tese na base, argumentos nas paredes, conclusão no teto.' }],
      cena: k => { k.com('tijolo', () => { k.bloco('#a8583c', [1.4, .2, -.75], [2.4, 1.15, .14]); k.bloco('#a8583c', [.25, .2, -.35], [.14, 1.15, .9]); k.bloco('#a8583c', [2.55, .2, -.35], [.14, 1.15, .9]); }); k.com('pedra', () => k.bloco('#b8b0a0', [1.4, 0, -.35], [2.7, .2, 1.1])); k.com('madeira', () => { for (let i = 0; i < 6; i++) { k.viga('#b8864a', [.2 + i * .48, 1.35, .15], [.2 + i * .48, 2, -.35], .035); k.viga('#b8864a', [.2 + i * .48, 1.35, -.85], [.2 + i * .48, 2, -.35], .035); } k.viga('#8a5f3c', [.05, 2.02, -.35], [2.75, 2.02, -.35], .045); }); k.placa('tese', [1.4, .02, .23], { w: 1.2, h: .19, fundo: AZUL, tinta: PAPEL }); k.placa('argumentos', [1.4, .7, -.64], { w: 1.5, h: .32, fundo: OURO, tinta: PAPEL }); k.mesa([-1.9, 0, .5], 1.5, .85, { h: .5, papeis: 0 }); k.com('liso', () => { k.bloco('#3a6a9a', [-1.9, .51, .5], [1.3, .015, .7]); for (const [x, z, w, d] of [[0, -.22, .9, .015], [0, .22, .9, .015], [-.45, 0, .015, .45], [.45, 0, .015, .45], [.1, 0, .015, .45]] as const) k.bloco('#e8f2fa', [-1.9 + x, .526, .5 + z], [w, .006, d]); }); k.pessoa([-2.4, 0, -.1], { ...eu(1), chapeu: 'capacete', rot: .2 }); k.pessoa([-1.3, 0, -.1], { ...eu(0), chapeu: 'capacete', rot: -.3, braco: 'baixo' }); },
    },
    {
      trilho: 'O trajeto', quando: 'Tema da mobilidade', onde: 'Periferia, de manhã', titulo: ['O emprego lá,', 'a casa aqui'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: 'O trabalhador da periferia gasta horas no trajeto porque a cidade concentrou empregos no centro e moradia nas bordas. Essa é a tese. O primeiro argumento cava a causa: a valorização do solo central expulsa quem tem menos renda.',
      gancho: 'O que o segundo parágrafo deve dizer?', camera: { ang: -5, alt: 17, dist: 12.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Bordas', em: [-2.5, 1.95, -.3], nota: 'A moradia que cabe na renda fica longe de tudo.' }, { t: 'Centro', em: [2.5, 3.2, -.5], nota: 'Emprego e solo caro dividem o mesmo quarteirão.' }],
      cena: k => { k.casa([-2.9, 0, -.6], { esc: .8, parede: '#c87a5a' }); k.casa([-2, 0, -.9], { esc: .75, parede: '#8aa8a0' }); k.predio([2.2, 0, -.9], 2.7, { w: .8, cor: '#8a9aa8' }); k.predio([3, 0, -.7], 2.1, { w: .7, cor: '#b8a890' }); k.predio([1.5, 0, -1.1], 1.9, { w: .6, cor: '#7a8a9a' }); k.com('calcada', () => k.bloco('#4a4a4c', [0, 0, .35], [7, .03, 1.05])); for (let i = 0; i < 9; i++) k.bloco('#e8d9a0', [-3 + i * .75, .032, .35], [.4, .006, .05]); k.percurso(() => onibus(k, '#c8502e', .62), [[-3, .03, .55], [2.6, .03, .55]], { laco: 26 }); for (let i = 0; i < 4; i++) k.pessoa([-2.9 + i * .42, 0, 1.15], { ...eu(i), rot: 1.5, esc: 1.25, mao: i % 2 ? 'mala' : undefined }); },
    },
    {
      trilho: 'E daí?', quando: 'Repetir ou avançar', onde: 'Avenida parada', titulo: ['Outro exemplo', 'não é outro passo'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['maquinas'],
      texto: 'Repete: “Além disso, o trânsito em São Paulo é caótico.” Outra cidade, mesma ideia: há demora. Avança: “Essa demora não é acaso: o investimento priorizou vias para carros, e o ônibus divide a mesma faixa congestionada.” A pergunta “e daí?” ganhou uma causa nova.',
      gancho: 'A ordem importa?', camera: { ang: 4, alt: 18, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O elo novo', em: [-.9, 1.75, .1], nota: 'O ônibus preso entre os carros: uma causa, não outro exemplo.' }, { t: 'E daí?', em: [2.5, 2.05, .9], nota: 'A pergunta que cada parágrafo faz ao seguinte.' }],
      cena: k => { k.com('calcada', () => k.bloco('#4a4a4c', [0, 0, 0], [7.4, .03, 1.7])); for (let i = 0; i < 10; i++) k.bloco('#e8d9a0', [-3.3 + i * .75, .032, -.05], [.4, .006, .05]); k.em([-.9, .03, .35], () => onibus(k, '#2f7a9a', .75)); const c = ['#a8433a', '#c9ced0', '#2f3a44', '#e3c06a', '#5b8aa8', '#7aa08a']; for (let i = 0; i < 5; i++) k.em([-3 + i * 1.45, .03, -.5], () => k.carro(c[i], .85)); k.em([.95, .03, .4], () => k.carro(c[5], .85)); k.em([2.3, .03, .4], () => k.carro(c[0], .85)); k.em([-2.9, .03, .4], () => k.carro(c[1], .85)); k.pessoa([2.4, 0, 1.1], { ...eu(1), rot: -.6, braco: 'alto', esc: 1.4 }); },
    },
    {
      trilho: 'A corrente', quando: 'Causa, escolha, saída', onde: 'Oficina', titulo: ['O segundo elo', 'puxa o terceiro'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'O segundo argumento é lido à luz do primeiro. Do solo caro à prioridade do carro: da causa estrutural à escolha política. Invertida, a sequência ainda faz sentido, mas pede outro conectivo. O que não se justifica é a ordem em que as ideias apareceram na cabeça.',
      gancho: 'E a conclusão, de onde vem?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Estrutural', em: [-1.75, 2.45, 0], nota: 'Solo valorizado empurra a moradia para longe.' }, { t: 'Política', em: [0, 2.45, 0], nota: 'O investimento público escolheu o automóvel.' }, { t: 'Saída', em: [1.75, 2.45, 0], nota: 'Ataca as duas causas, na mesma ordem em que vieram.' }],
      cena: k => { const t = ['solo caro', 'vez do carro', 'intervenção'], c = [AZUL, OURO, VERDE]; k.com('madeira', () => { k.viga('#6a4630', [-3, 2.05, -.3], [3, 2.05, -.3], .09); for (const s of [-1, 1]) k.cilindro('#6a4630', [s * 3, 0, -.3], .1, 2.1, .1, 14); }); t.forEach((x, i) => { k.com('metal', () => { k.anel(c[i], [-1.75 + i * 1.75, 1.42, 0], .56, .1, [0, 0, 0]); if (i < 2) k.anel('#9aa0a4', [-.87 + i * 1.75, 1.42, 0], .42, .08, [Math.PI / 2, 0, 0]); k.viga('#8a9298', [-1.75 + i * 1.75, 2, -.25], [-1.75 + i * 1.75, 2.02, 0], .03); }); k.placa(x, [-1.75 + i * 1.75, .42, .1], { w: 1.4, h: .34, fundo: c[i], tinta: PAPEL }); }); k.pessoa([-2.8, 0, .6], { ...eu(0), rot: 1, mao: 'martelo', braco: 'alto' }); k.pessoa([2.8, 0, .6], { ...eu(1), rot: -1 }); },
    },
    {
      trilho: 'A chegada', quando: 'O fecho natural', onde: 'Corredor de ônibus', titulo: ['O fim já estava', 'no começo'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: 'Se o último argumento é a escolha política, a intervenção chega como consequência: aproximar emprego e moradia, dar prioridade ao transporte coletivo. Nada de assunto novo. O projeto preparou, a conclusão retoma, e o ônibus enfim tem a faixa só para ele.',
      gancho: '', camera: { ang: -4, alt: 17, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Faixa própria', em: [-.6, 1.8, .2], nota: 'Responde à causa apontada no segundo parágrafo.' }, { t: 'Emprego perto', em: [2.4, 2.5, -.6], nota: 'Responde à causa apontada no primeiro parágrafo.' }],
      cena: k => { k.com('calcada', () => { k.bloco('#4a4a4c', [0, 0, 0], [7.4, .03, 1.6]); k.bloco('#a8483a', [0, .031, .35], [7.4, .004, .7]); }); k.percurso(() => onibus(k, '#2f7a5a', .75), [[-2.6, .03, .35], [1.6, .03, .35]], { laco: 22 }); for (let i = 0; i < 3; i++) k.em([-2.4 + i * 2, .03, -.45], () => k.carro(['#c9ced0', '#5b8aa8', '#e3c06a'][i], .8)); k.casa([-2.6, 0, -1.4], { esc: .8, parede: '#d8b088' }); k.predio([2.4, 0, -1.4], 1.7, { w: 1.2, cor: '#b8a890' }); for (let i = 0; i < 4; i++) k.pessoa([1.5 + i * .5, 0, 1.15], { ...eu(i + 1), rot: Math.PI - .3, esc: 1.3 }); k.arvore([.2, 0, -1.4], .9); },
    },
  ],
};

export const repertorio: Narrativa = {
  id: 'summary-redacao-repertorio-o-diferencial-de-redacoes-de-sucesso', nome: 'Repertório', materia: 'redacao',
  fecho: 'Apague a referência. Se o argumento não sente falta dela, ela era enfeite.',
  atos: [
    {
      trilho: 'O que conta', quando: 'Lei, dado, obra, conceito', onde: 'Biblioteca', titulo: ['Conhecimento', 'que trabalha'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Repertório é o que você traz de fora para sustentar o argumento: dados, fatos, leis, conceitos, obras. A origem importa menos que duas condições: ser pertinente ao recorte e vir explicado. É conhecimento que trabalha, não conhecimento que aparece.',
      gancho: 'O que serve ao tema da inclusão no trabalho?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'De muitas áreas', em: [0, 2.65, -1.2], nota: 'No Enem, o repertório pontua na competência 2.' }, { t: 'Pertinente', em: [1.9, 1.9, .4], nota: 'Ilumina o mecanismo do problema, não só o assunto.' }],
      cena: k => { acervo(k, -1.5, 4); k.mesa([0, 0, .3], 2.2, .9, { h: .5, papeis: 2 }); k.livro([-.6, .52, .3], .17, VERM, .2); k.livro([.6, .52, .3], .17, AZUL, -.2); k.globo([0, .5, .1], .24); k.pessoa([-1.9, 0, .4], { ...eu(1), rot: .9, mao: 'livro' }); k.pessoa([1.9, 0, .4], { ...eu(0), rot: -.9 }); },
    },
    {
      trilho: 'A lei', quando: 'Lei 8.213, de 1991', onde: 'Portaria da empresa', titulo: ['De 2% a 5%', 'das vagas'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'A Lei de Cotas obriga empresas com cem ou mais empregados a reservar de 2% a 5% das vagas para pessoas com deficiência. Serve ao tema porque deixa discutir uma distância: a que existe entre a obrigação escrita e a contratação real.',
      gancho: 'E se a frase de Aristóteles vier no lugar?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A rampa', em: [1.5, 1.6, .5], nota: 'A lei abre a entrada. Falta ver o que acontece depois.' }, { t: 'A empresa', em: [-1.2, 3.1, -.8], nota: 'Cem empregados ou mais: a reserva é obrigatória.' }],
      cena: k => { k.predio([-1.2, 0, -1], 2.7, { w: 3, d: .8, cor: '#8aa0b0' }); porta(k, -1.2, -.5, { c: AZUL, aberta: true, w: 1.2, h: 1.4 }); k.com('pedra', () => { k.bloco('#c8c0b0', [-1.2, 0, -.15], [2.2, .22, .8]); k.chapa('#c8c0b0', [[-.1, 0], [2.3, 0], [-.1, .22]], [0, 0, .1], 0, .75); }); k.com('metal', () => { k.viga('#8a9298', [-.1, .95, .5], [2.1, .72, .5], .025); for (let i = 0; i < 4; i++) k.viga('#8a9298', [-.05 + i * .7, .2 - i * .06, .5], [-.05 + i * .7, .94 - i * .075, .5], .02); }); k.em([1.35, .1, .05], () => { k.pessoa([0, .06, 0], { ...eu(1), rot: 0, sentada: true, esc: 1.35 }); k.com('metal', () => { for (const s of [-1, 1]) { k.anel('#2a2e32', [s * .28, .28, 0], .26, .03, [0, Math.PI / 2, 0]); k.cilindro('#8a9298', [s * .28, .26, 0], .03, .04, .03, 12); } }); k.com('pano', () => k.bloco('#2f3a5a', [0, .3, -.24], [.46, .34, .05])); }, -.55); k.pessoa([-1.7, .22, 0], { ...eu(0), rot: .5 }); k.pessoa([2.8, 0, .3], { ...eu(3), rot: -1.2, mao: 'mala' }); },
    },
    {
      trilho: 'O enfeite', quando: 'Aristóteles na vitrine', onde: 'Salão', titulo: ['A estátua', 'que não ajuda'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: '“Como dizia Aristóteles, o homem é um animal político. Muitas empresas não contratam pessoas com deficiência.” Duas frases lado a lado, sem nada que as una. Troque Aristóteles por qualquer outro pensador e o parágrafo continua igual. É enfeite.',
      gancho: 'Como fazer a referência segurar o teto?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Decorativo', em: [-1.6, 2.75, -.2], nota: 'Aparece no começo do parágrafo e some depois.' }, { t: 'Sem ligação', em: [.2, 1.35, .5], nota: 'Nenhuma frase diz o que a citação demonstra.' }],
      cena: k => { k.estatua([-1.6, 0, -.2], '#d8d4c8', 1.9, { barba: true, tunica: true }); k.com('metal', () => { for (const [a, b] of [[-2.4, .6], [-.8, .6]] as const) { k.cilindro('#c8a050', [a, 0, b], .1, .04, .1, 20); k.cilindro('#c8a050', [a, 0, b], .03, .75, .03, 12); } k.viga('#8a2430', [-2.4, .7, .6], [-1.6, .58, .62], .035); k.viga('#8a2430', [-1.6, .58, .62], [-.8, .7, .6], .035); }); folhao(k, [1.7, .55, -.2], { w: 1.5, h: 1.6, linhas: 11, marcas: { 0: '#f2d27a', 1: '#f2d27a' } }); k.pessoa([.5, 0, .7], { ...eu(0), rot: -2.4 }); k.pessoa([2.8, 0, .6], { ...eu(1), rot: -2.4 }); },
    },
    {
      trilho: 'A coluna', quando: 'A entrada, não a carreira', onde: 'Escada da empresa', titulo: ['A referência', 'que sustenta'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A contratação feita só para cumprir a cota pode se concentrar em cargos sem perspectiva de promoção. “A obrigação garante a entrada, não a carreira, e é por isso que a inclusão continua formal.” Aqui o dado sustenta a tese. Retire a lei, e o argumento cai.',
      gancho: 'Como guardar isso para outros temas?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Entrada', em: [-2.2, 2.35, .1], nota: 'A lei garante que a porta se abra para quem chega.' }, { t: 'Sem degrau', em: [.9, 1.6, .3], nota: 'O degrau que falta: promoção, carreira, permanência.' }],
      cena: k => { porta(k, -2.6, -.5, { c: VERDE, aberta: true, w: 1.1, h: 1.6 }); k.com('madeira', () => { for (const [i, h] of [[0, .28], [3, 1.12], [4, 1.4]] as const) k.bloco('#a87a4a', [-.7 + i * .72, 0, -.2], [.7, h, 1]); }); k.com('metal', () => { for (const i of [1, 2]) for (const s of [-.45, .45]) k.viga('#c8a040', [-.7 + i * .72 - .3, .01, -.2 + s], [-.7 + i * .72 + .3, .01, -.2 + s], .015); }); k.placa('entrada', [-.7, .02, .32], { w: .65, h: .22, fundo: VERDE, tinta: PAPEL }); k.placa('carreira', [2.18, 1, .32], { w: .7, h: .26, fundo: OURO, tinta: PAPEL }); k.pessoa([-.7, .28, -.1], { ...eu(1), rot: 1.3 }); k.pessoa([2.18, 1.4, -.2], { ...eu(3), rot: -.4, esc: 1.35 }); k.pessoa([-1.9, 0, .5], { ...eu(0), rot: .9 }); },
    },
    {
      trilho: 'A ficha', quando: 'Dez bem entendidas', onde: 'Fichário', titulo: ['Guarde', 'o mecanismo'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Na ficha vão quatro coisas: o que é, quem ou quando, em que contexto e que mecanismo explica. “A lei garante a entrada, não a condição” serve ao trabalho e também à Lei de Cotas no ensino superior. Dez fichas assim valem mais que cinquenta citações decoradas pela metade.',
      gancho: '', camera: { ang: -3, alt: 16, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O mecanismo', em: [0, 2.65, 0], nota: 'O campo mais importante: é ele que viaja entre temas.' }, { t: 'O banco', em: [-2.3, 2.15, -.2], nota: 'Poucos itens dominados, separados por eixo.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#7a5236', [-2.3, 0, -.4], [1.5, 1.75, .7]); for (let i = 0; i < 12; i++) k.bloco('#9a7048', [-2.75 + (i % 3) * .45, .12 + Math.floor(i / 3) * .4, -.03], [.4, .34, .05]); }); k.com('metal', () => { for (let i = 0; i < 12; i++) k.esfera('#d8b050', [-2.75 + (i % 3) * .45, .28 + Math.floor(i / 3) * .4, .02], .03, [1, 1, 1], 2); }); ['Lei 8.213', '1991', 'reserva de vagas', 'entra, mas não fica'].forEach((t, i) => k.placa(t, [.35, 1.95 - i * .4, 0], { w: 2.1, h: .34, fundo: [PAPEL, PAPEL, PAPEL, VERM][i], tinta: i === 3 ? PAPEL : AZUL })); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [.35 + s * 1, 0, -.08], [.35 + s * 1, 2.35, -.08], .04); }); k.pessoa([2.3, 0, .4], { ...eu(1), rot: -1, braco: 'alto' }); k.pessoa([-1.25, 0, .6], { ...eu(0), rot: -1.9 }); },
    },
  ],
};

export const eixos: Narrativa = {
  id: 'summary-redacao-qual-sera-o-tema-deste-ano-grandes-eixos-tematicos', nome: 'Grandes Eixos Temáticos', materia: 'redacao',
  fecho: 'Prepare o mecanismo, não a manchete. O recorte muda; o que explica o problema fica.',
  atos: [
    {
      trilho: 'A bola de cristal', quando: 'Adivinhar o tema', onde: 'Tenda', titulo: ['Ninguém acerta', 'a frase'], luz: 'noite', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'Todo ano alguém promete adivinhar o tema. As bancas preferem problemas estruturais, a certa distância do noticiário. Em 2021, a prova trouxe a invisibilidade e o registro civil. Ninguém acertaria a frase; quem tinha repertório sobre cidadania encontrou com que trabalhar.',
      gancho: 'Então, o que dá para prever?', camera: { ang: 0, alt: 14, dist: 11.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O palpite', em: [0, 1.75, .3], nota: 'Prever a frase é sorte. Preparar o campo é método.' }, { t: 'A manchete', em: [-2, 1.95, .2], nota: 'O tema do ano raramente é a notícia do ano.' }],
      cena: k => { k.com('pano', () => { for (let i = 0; i < 9; i++) k.viga(i % 2 ? '#6a3a6a' : '#8a4a5a', [-3.3 + i * .82, 0, -1.3], [-1 + i * .25, 3.1, -1.1], .22, 6, .06); }); k.com('pano', () => k.cilindro('#6a2f4a', [0, 0, .3], .8, .55, .62, 34)); k.com('metal', () => k.cilindro('#c8a050', [0, .55, .3], .2, .09, .15, 26)); k.com('vidro', () => k.esfera('#9fb8e0', [0, .9, .3], .29, [1, 1, 1], 4)); k.vivo(() => k.luzinha('#e8e0ff', [0, 0, 0], .07), (g, t) => g.position.set(Math.sin(t) * .1, .92 + Math.cos(t * 1.3) * .06, .5)); k.pessoa([0, 0, -.55], { ...eu(6), chapeu: 'lenco', rot: 0, esc: 1.65 }); k.pessoa([-1.9, 0, .4], { ...eu(0), rot: 1, mao: 'cartaz', corMao: PAPEL }); k.pessoa([1.8, 0, .4], { ...eu(1), rot: -1 }); k.foco = { em: [0, 1.4, 1.2], forca: 9, cor: '#c8b0ff' }; },
    },
    {
      trilho: 'Os eixos', quando: 'Oito campos', onde: 'Mesa giratória', titulo: ['O assunto', 'é previsível'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'As propostas circulam por campos conhecidos: educação e trabalho, saúde e corpo, meio ambiente, violência e direitos, cidadania, mídia e tecnologia, cultura, desigualdades. Preparar-se por eixo rende mais que tentar adivinhar, porque o tema será sempre um recorte dentro de um deles.',
      gancho: 'O que levar para cada campo?', camera: { ang: 0, alt: 18, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Oito eixos', em: [0, 2.75, 0], nota: 'Campos amplos. A prova sorteia um pedaço de um deles.' }, { t: 'O ponteiro', em: [2.5, 1.6, .5], nota: 'Ninguém escolhe onde ele para. Dá para estar pronto.' }],
      cena: k => { const T = ['trabalho', 'saúde', 'ambiente', 'direitos', 'cidadania', 'mídia', 'cultura', 'classe e raça'], c = [AZUL, VERM, VERDE, ROXO, OURO, '#3a7a9a', '#a8583c', '#5a5a8a']; k.com('madeira', () => k.cilindro('#6a4630', [0, 0, 0], .55, .35, .4, 30)); k.girar(() => { k.com('pintura', () => k.cilindro('#e8dcc0', [0, .35, 0], 2.15, .1, 2.15, 48)); T.forEach((t, i) => { const a = i / 8 * 6.283; k.em([Math.sin(a) * 1.72, .45, Math.cos(a) * 1.72], () => { k.placa(t, [0, 0, .12], { w: 1.15, h: .36, fundo: c[i], tinta: PAPEL }); k.pessoa([0, 0, -.25], { ...eu(i), rot: 0, esc: 1.05 }); }, a); }); }, [0, 0, 0], .13); k.com('metal', () => { k.cilindro('#c8a050', [0, .45, 0], .12, .75, .08, 20); k.viga('#c8302a', [0, 1.2, 0], [.75, 1.2, .4], .05, 5, .01); }); },
    },
    {
      trilho: 'O estreito', quando: 'Do eixo ao recorte', onde: 'Bilheteria', titulo: ['Não é cinema:', 'é acesso ao cinema'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Em 2019, o tema foi “Democratização do acesso ao cinema no Brasil”. O eixo era cultura, mas a prova pedia acesso, não o valor da arte. Em 2023, o trabalho de cuidado realizado pela mulher cruzou trabalho e gênero. O tema é sempre mais estreito que o assunto.',
      gancho: 'Que marcas tem um recorte?', camera: { ang: -4, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Cultura', em: [0, 2.95, -.6], nota: 'O eixo: amplo, conhecido, fácil de generalizar.' }, { t: 'Acesso', em: [1.9, 1.75, .5], nota: 'O recorte: quem entra e quem fica do lado de fora.' }],
      cena: k => { k.com('reboco', () => k.bloco('#7a3a40', [0, 0, -1], [5.6, 2.5, .5])); k.placa('CINEMA', [0, 1.95, -.7], { w: 2.6, h: .6, fundo: '#2a1a20', tinta: '#ffd870' }); for (let i = 0; i < 22; i++) k.luzinha('#ffd870', [-1.36 + (i % 11) * .272, i < 11 ? 1.9 : 2.6, -.66], .03); porta(k, -1.3, -.7, { c: '#c8a050', aberta: true, w: 1.2, h: 1.5 }); balcao(k, 1.1, .05, eu(2), 1.1); k.com('metal', () => { for (let i = 0; i < 4; i++) k.cilindro('#c8a050', [-.3, 0, -.3 + i * .42], .04, .6, .04, 14); }); k.pessoa([-1.6, 0, .2], { ...eu(1), rot: 2.8 }); k.pessoa([-1, 0, .4], { ...eu(0), rot: 2.9 }); for (let i = 0; i < 4; i++) k.pessoa([1.1 + i * .55, 0, .95], { ...eu(i + 2), rot: Math.PI + .3, esc: 1.35 }); k.foco = { em: [0, 2.2, 1.4], forca: 9, cor: '#ffd0a0' }; },
    },
    {
      trilho: 'Três marcas', quando: 'Objeto, sujeito, operação', onde: 'Casa, às seis da manhã', titulo: ['O cuidado', 'que ninguém vê'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Todo recorte traz marcas. O objeto: trabalho de cuidado, e não trabalho em geral. O sujeito e o lugar: realizado pela mulher, no Brasil. A operação: desafios para o enfrentamento. Ignorar a operação troca a análise por mera descrição.',
      gancho: 'E como o recorte vira discussão?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Objeto', em: [-1.9, 1.95, .2], nota: 'O cuidado de quem precisa: cama, banho, remédio.' }, { t: 'Sujeito', em: [-.4, 2.05, .4], nota: 'Quem realiza esse trabalho, quase sempre sem ser vista.' }, { t: 'Operação', em: [1.9, 2.45, -.3], nota: '“Desafios para”: a prova pede análise do obstáculo.' }],
      cena: k => { cama(k, -1.9, .1, { c: '#8aa0b8', rot: .1, quem: eu(6) }); k.pessoa([-.5, 0, .5], { ...eu(1), rot: -1.3, braco: 'baixo' }); frase(k, [['cuidado', AZUL], ['da mulher', OURO], ['desafios', VERM]], [1.2, 1.65, -.8], { h: .32 }); k.mesa([1.7, 0, .4], 1.4, .7, { h: .5, papeis: 0 }); k.com('metal', () => { k.cilindro('#c85a3a', [1.35, .5, .4], .16, .16, .17, 24); k.cilindro('#e8e0d0', [1.9, .5, .45], .13, .03, .16, 24); }); k.jarro([2.2, .5, .25], .35, '#5a8aa8'); k.cadeira([2.75, 0, .5], -1.4, 1); k.fumaca([1.35, .7, .4], '#f0f0f0', .3, 3); },
    },
    {
      trilho: 'A tensão', quando: 'Entrar e permanecer', onde: 'Portão da universidade', titulo: ['Entrou.', 'E agora?'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'Recorte: a permanência de estudantes de baixa renda nas universidades públicas. Tensão: as cotas ampliaram o ingresso, mas bolsa, moradia e alimentação não cresceram no mesmo ritmo. Quem entra pode sair por não conseguir se manter. Sem a tensão, o texto só descreve.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O ingresso', em: [-1.9, 2.2, .1], nota: 'As cotas alargaram a porta de entrada do ensino.' }, { t: 'A saída', em: [2, 2.2, .1], nota: 'Sem bolsa, moradia e comida, o curso se interrompe.' }],
      cena: k => { k.palacio([0, 0, -1.4], { w: 5, esc: .85, cor: '#d8c8a8' }); for (let i = 0; i < 4; i++) k.pessoa([-2.7 + i * .5, 0, .25 + (i % 2) * .3], { ...eu(i), rot: 1.9, andando: true, mao: 'livro', esc: 1.45 }); k.pessoa([1.6, 0, .4], { ...eu(1), rot: 1.4, andando: true, mao: 'mala' }); k.pessoa([2.4, 0, .6], { ...eu(0), rot: 1.3, andando: true, mao: 'mala' }); ['bolsa', 'moradia', 'comida'].forEach((t, i) => k.placa(t, [-.35 + i * .02, .04 + i * .3, .75 - i * .02], { w: .95 - i * .12, h: .27, fundo: [OURO, AZUL, VERDE][i], tinta: PAPEL })); },
    },
  ],
};

export const adequacao: Narrativa = {
  id: 'summary-redacao-diferentes-graus-de-adequacao-a-proposta', nome: 'Graus de Adequação', materia: 'redacao',
  fecho: 'Adequação não é repetir o tema. É fazer cada parágrafo depender dele.',
  atos: [
    {
      trilho: 'O alvo', quando: 'Telas e sono', onde: 'Campo de tiro com arco', titulo: ['Fora, na borda,', 'no centro'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'O tema é o impacto do uso excessivo de telas sobre o sono de adolescentes. “A violência nas escolas cresce”: fuga. “A tecnologia transformou a sociedade”: tangência. “A luz das telas e as notificações noturnas atrasam o sono dos adolescentes”: no centro.',
      gancho: 'O que a terceira tese tem de diferente?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Adequação', em: [.1, 2.75, -.2], nota: 'Acerta o objeto, o sujeito e o efeito pedido.' }, { t: 'Tangência', em: [-1.75, 1.7, .1], nota: 'Mesmo assunto, longe do núcleo da pergunta.' }, { t: 'Fuga', em: [2.4, 1.15, .3], nota: 'Outro assunto. No Enem, a fuga total zera.' }],
      cena: k => { alvo(k, [0, 1.35, -.4], 1.05); flecha(k, [.04, 1.36, -.36], VERDE, [.2, .15, .85]); flecha(k, [-.86, 1.5, -.42], OURO, [-.25, .15, .8]); flecha(k, [2.2, .04, .2], VERM, [.35, .6, .35]); k.pessoa([-2.7, 0, .7], { ...eu(1), rot: 2.2, braco: 'alto' }); k.com('madeira', () => k.anel('#7a4a2a', [-2.25, 1.05, .65], .42, .022, [0, .9, -1.2], 2.5)); k.arvore([3.2, 0, -1.1], 1.1); k.moita([-3.2, 0, -.6], 1); },
    },
    {
      trilho: 'O núcleo', quando: 'Objeto, sujeito, efeito', onde: 'Quarto, meia-noite', titulo: ['A tela acesa,', 'o sono atrasado'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: 'Objeto: telas. Sujeito: adolescentes. Efeito: o sono. A luz reduz a produção de melatonina e retarda o adormecer. Aplicativos desenhados para prender a atenção esticam a noite. Dois mecanismos diferentes, o biológico e o social, e nenhum sai do quarto.',
      gancho: 'E quando o recorte some no meio?', camera: { ang: 5, alt: 14, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Biológico', em: [-1.5, 1.7, .3], nota: 'A luz avisa ao corpo que ainda não é noite.' }, { t: 'Social', em: [1.7, 2.15, .1], nota: 'O aplicativo foi feito para segurar o olhar.' }],
      cena: k => { cama(k, -1.3, .1, { c: '#3a4a7a', rot: .1, quem: eu(0) }); celular(k, [-.75, .6, .3], .24, undefined, -.9); celular(k, [1.7, .1, -.1], 1.05); for (let i = 0; i < 6; i++) k.vivo(() => k.luzinha(['#ff6a5a', '#6ab8ff', '#ffd05a'][i % 3], [0, 0, 0], .05), (g, t) => { const f = (t * .22 + i / 6) % 1; g.position.set(1.6 - f * 2.6, 1.5 + Math.sin(f * 3.1) * .5 - f * .5, .3 + Math.sin(i * 2) * .2); }); k.relogio([-2.8, 1.8, -1], .34, 0); k.foco = { em: [-.4, 1.1, 1.2], forca: 9, cor: '#8ab8ff' }; },
    },
    {
      trilho: 'O escorregão', quando: 'Três sinais', onde: 'Ladeira', titulo: ['Começa no tema,', 'termina no mundo'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento'],
      texto: 'Três sinais avisam. O texto serviria a outra proposta com poucas trocas. O recorte aparece na introdução e some nos parágrafos seguintes. Um dos dois elementos do enunciado foi esquecido. Reler perguntando onde está o recorte em cada parágrafo é o controle mais barato.',
      gancho: 'E se os dois elementos estiverem lá, soltos?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Introdução', em: [-2.2, 2.75, 0], nota: 'Aqui o recorte ainda está inteiro, no alto.' }, { t: 'Desenvolvimento', em: [.1, 1.95, .2], nota: 'A cada frase, um passo a mais para o geral.' }, { t: 'Conclusão', em: [2.4, 1.35, .4], nota: '“O uso consciente da tecnologia”: serve a qualquer tema.' }],
      cena: k => { k.com('relva', () => k.chapa('#7a9a54', [[-3.4, 0], [3.2, 0], [1.6, .15], [-.2, .75], [-1.6, 1.35], [-3.4, 1.4]], [0, 0, -.5], 0, 1.5)); k.placa('telas e sono', [-2.35, 1.75, -.3], { w: 1.3, h: .36, fundo: VERDE, tinta: PAPEL, pes: false }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [-2.35 + s * .45, 1.38, -.33], [-2.35 + s * .45, 1.8, -.33], .03); }); k.percurso(() => { k.pessoa([0, 0, 0], { ...eu(1), rot: Math.PI / 2, sentada: false, braco: 'alto' }); }, [[-1.5, 1.33, .1], [-.2, .76, .1], [1.6, .16, .1], [2.2, .06, .1]], { laco: 9 }); k.placa('tecnologia', [2.5, .5, -.1], { w: 1.2, h: .34, fundo: VERM, tinta: PAPEL, pes: true }); k.pessoa([.6, 0, .9], { ...eu(0), rot: -2.4, esc: 1.35 }); },
    },
    {
      trilho: 'O vínculo', quando: 'Boato e vacina', onde: 'Posto de saúde', titulo: ['Dois assuntos', 'vizinhos'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Tema: a relação entre desinformação e queda da cobertura vacinal. Um texto explica como o boato circula; noutro parágrafo mostra a vacinação em queda. Faltou dizer como um produz a outra: o boato chega antes da informação oficial e transforma medo em adiamento da vacina.',
      gancho: 'Quanto custa errar o alvo?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O boato', em: [-2.1, 2.75, 0], nota: 'Corre de tela em tela antes da nota oficial.' }, { t: 'A ligação', em: [0, 1.75, .4], nota: 'Medo vira adiamento: esta frase é o núcleo.' }, { t: 'A fila vazia', em: [2.1, 1.45, .4], nota: 'A cobertura vacinal cai, cadeira por cadeira.' }],
      cena: k => { for (let i = 0; i < 3; i++) k.pessoa([-2.8 + i * .7, 0, .3 + (i % 2) * .35], { ...eu(i), rot: .8 - i * .5, esc: 1.45 }); celular(k, [-2.1, 1.2, -.3], .8); balcao(k, 2.1, .1, { ...eu(1), cor: '#eef0ee', saia: undefined, calca: '#4a5058' }, 1.5); k.placa('Vacinação', [2.1, 1.95, -.9], { w: 1.5, h: .36, fundo: VERDE, tinta: PAPEL }); for (let i = 0; i < 3; i++) k.cadeira([1.4 + i * .6, 0, .95], Math.PI, 1); elo(k, [-1, .55, .6], [1.1, .55, .4], '#e0503a', .5); },
    },
    {
      trilho: 'O preço', quando: 'Rebaixar ou zerar', onde: 'Mesa da banca', titulo: ['A nota que cai', 'e a que zera'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'A fuga total leva a zero. O tangenciamento rebaixa a competência 2 e arrasta as que dependem dela: a argumentação e a intervenção. Por isso “investir em educação” não salva o sono de ninguém. A proposta deve agir no problema delimitado, como orientar famílias sobre o uso noturno.',
      gancho: '', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Fuga', em: [-2.3, 1.35, .3], nota: 'Nada a avaliar em relação à proposta: zero.' }, { t: 'Tangência', em: [.2, 1.9, .1], nota: 'A queda da competência 2 derruba as vizinhas.' }, { t: 'Adequação', em: [2.4, 2.15, .3], nota: 'O recorte mantido sustenta as cinco leituras.' }],
      cena: k => { const col = (n: readonly number[], x: number, c: string) => n.forEach((v, i) => k.com('pintura', () => { k.cilindro('#d8d0be', [x + (i - 2) * .34, 0, .2], .16, .05, .16, 26); if (v) k.cilindro(c, [x + (i - 2) * .34, .05, .2], .12, v / 200 * 1.4, .12, 26); })); col([0, 0, 0, 0, 0], -2.3, VERM); col([160, 80, 80, 160, 40], .1, OURO); col([200, 200, 160, 200, 200], 2.4, VERDE); ['zero', 'rebaixada', 'inteira'].forEach((t, i) => k.placa(t, [[-2.3, .1, 2.4][i], 0, .75], { w: 1.3, h: .28, fundo: [VERM, OURO, VERDE][i], tinta: PAPEL })); k.pessoa([-2.3, 0, -.6], { ...eu(0), rot: 0 }); k.pessoa([-1.05, 0, .6], { ...eu(2), rot: .9, mao: 'livro' }); k.pessoa([1.25, 0, -.6], { ...eu(1), rot: .4 }); },
    },
  ],
};

export const tangenciar: Narrativa = {
  id: 'summary-redacao-tangenciamento-e-fuga-a-fronteira-do-tema', nome: 'Tangenciamento e Fuga', materia: 'redacao',
  fecho: 'Leia só a última frase de cada parágrafo. Juntas, elas precisam responder ao enunciado.',
  atos: [
    {
      trilho: 'A cerca', quando: 'O núcleo é permanência', onde: 'Escola na divisa', titulo: ['Dentro, em volta,', 'do outro lado'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['passaros', 'vento'],
      texto: 'Tema: os desafios para a permanência de adolescentes no ensino médio. O núcleo é permanência: o que faz o jovem sair, ou ficar. Falar da qualidade da educação em geral é rodear a cerca. Falar do vestibular e do ensino superior é estar quase do outro lado do vale.',
      gancho: 'Como se sai sem perceber?', camera: { ang: 0, alt: 20, dist: 12.6, alvo: [0, .7, 0] },
      rotulos: [{ t: 'O recorte', em: [-.3, 2.2, -.2], nota: 'Trabalho precoce, currículo distante: por que se sai da escola.' }, { t: 'O entorno', em: [-2.9, 1.8, .7], nota: 'Educação em geral. Mesmo eixo, outra pergunta.' }, { t: 'Outro tema', em: [2.9, 1.9, .4], nota: 'Trocar a etapa ou o sujeito já afasta o texto.' }],
      cena: k => { k.casa([-.3, 0, -.55], { esc: 1.15, parede: '#e0c89a', teto: '#a8503a' }); k.placa('Ensino Médio', [-.3, .95, .1], { w: 1.2, h: .27, fundo: AZUL, tinta: PAPEL }); k.cerca([-1.9, .75], [1.3, .75], false); k.cerca([-1.9, .75], [-1.9, -1.3], false); k.cerca([1.3, .75], [1.3, -1.3], false); for (let i = 0; i < 3; i++) k.pessoa([-1.1 + i * .7, 0, .4], { ...eu(i), rot: .4 - i * .3, esc: 1.3 }); k.pessoa([-2.8, 0, .7], { ...eu(6), rot: 1.4, andando: true }); k.templo([2.8, 0, -.6], { esc: .5 }); k.pessoa([2.6, 0, .6], { ...eu(3), rot: 1.2 }); },
    },
    {
      trilho: 'A subida', quando: 'Do recorte ao eixo', onde: 'Balão solto', titulo: ['Cada frase', 'um pouco mais alta'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['vento'],
      texto: '“Muitos adolescentes abandonam o ensino médio. A educação é fundamental para o país. Países desenvolvidos investem mais. Por isso, o Brasil precisa valorizar o ensino.” A primeira frase está no chão do recorte. A última já é só paisagem.',
      gancho: 'E o movimento contrário?', camera: { ang: -4, alt: 12, dist: 12.8, alvo: [0, 1.6, 0] },
      rotulos: [{ t: 'Frase 1', em: [-1.9, 1.3, 0], nota: 'Adolescentes, abandono, ensino médio: no tema.' }, { t: 'Frase 4', em: [1, 3.65, 0], nota: '“Valorizar o ensino”: serve a qualquer proposta.' }],
      cena: k => { k.vivo(() => { k.com('pano', () => { k.esfera('#c8503a', [0, 1.35, 0], .72, [1, 1.12, 1], 4); for (let i = 0; i < 4; i++) k.anel(i % 2 ? '#f0d080' : PAPEL, [0, 1.35, 0], .725, .02, [0, i * .785, 0]); }); k.com('palha', () => k.cilindro('#a87a44', [0, 0, 0], .2, .3, .25, 20)); for (const a of [0, 1.57, 3.14, 4.71]) k.viga('#8a7a5a', [Math.cos(a) * .22, .3, Math.sin(a) * .22], [Math.cos(a) * .5, .85, Math.sin(a) * .5], .01); k.pessoa([0, .1, 0], { ...eu(1), rot: 0, esc: .8, braco: 'alto' }); }, (g, t) => g.position.set(1 + Math.sin(t * .5) * .12, 1.35 + Math.sin(t * .7) * .1, 0)); ['no tema', 'o país', 'o mundo'].forEach((x, i) => { k.com('madeira', () => k.cilindro('#7a5236', [-1.9 + i * .95, 0, -.45], .04, .55 + i * .6, .04, 12)); k.placa(x, [-1.9 + i * .95, .5 + i * .6, -.38], { w: .95, h: .3, fundo: [VERDE, OURO, VERM][i], tinta: PAPEL }); }); k.pessoa([-2.8, 0, .5], { ...eu(0), rot: .8, braco: 'alto' }); k.moita([3, 0, -.5], 1); k.moita([-3.1, 0, -.2], .8); },
    },
    {
      trilho: 'A descida', quando: 'O caso que engole', onde: 'Lanchonete, à noite', titulo: ['A história', 'que não volta'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'grilos'],
      texto: 'O outro desvio desce ao exemplo: um parágrafo inteiro sobre a rotina do aluno que trabalha à noite, com cheiro, horário e nome do patrão, e nenhuma frase final que diga o que o caso revela sobre a evasão. O exemplo sustenta o argumento; não pode ocupar o lugar dele.',
      gancho: 'Como segurar o texto no lugar?', camera: { ang: 4, alt: 14, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O caso', em: [-.6, 1.95, .2], nota: 'Vivo e cheio de detalhes. Sozinho, é só história.' }, { t: 'A pergunta', em: [2.1, 1.95, .5], nota: 'O que este caso revela sobre deixar a escola?' }],
      cena: k => { k.com('reboco', () => k.bloco('#c88a5a', [-.6, 0, -1], [3.6, 2, .3])); k.placa('LANCHES', [-.6, 1.6, -.8], { w: 1.7, h: .38, fundo: '#a8302a', tinta: '#ffe08a' }); k.pessoa([-.7, 0, -.4], { ...eu(0), chapeu: 'boina', rot: 0 }); k.com('madeira', () => { k.bloco('#8a5f3c', [-.6, 0, .1], [2.4, .52, .5]); k.bloco('#c99a64', [-.6, .52, .1], [2.5, .05, .62]); }); for (let i = 0; i < 4; i++) k.com('liso', () => { k.cilindro('#e0a050', [-.5 + i * .32, .57, .15], .1, .05, .1, 22); k.cilindro('#7a3a20', [-.5 + i * .32, .62, .15], .105, .03, .105, 22); k.esfera('#e0a050', [-.5 + i * .32, .65, .15], .1, [1, .6, 1], 2); }); k.com('metal', () => k.cilindro('#5a5e62', [-1.4, .56, .1], .2, .05, .22, 24)); k.fumaca([-1.4, .65, .1], '#e0dcd4', .5, 4); for (let i = 0; i < 2; i++) k.pessoa([-1 + i * .8, 0, .9], { ...eu(i + 2), rot: Math.PI, esc: 1.4 }); k.em([2.2, 0, .3], () => carteira(k, 0, 0), -.3); k.lampiao([2.95, 0, -.6]); k.foco = { em: [-.6, 1.7, 1.1], forca: 11, cor: '#ffc080' }; },
    },
    {
      trilho: 'A âncora', quando: 'Termos do enunciado', onde: 'Cais', titulo: ['A última frase', 'volta ao tema'], luz: 'tarde', chao: 'mar', fundo: 'costa', som: ['mar'],
      texto: 'Escreva o recorte no topo do rascunho. Ao fim de cada parágrafo, duas perguntas: ele responde a isso? A última frase volta a isso? Retome os termos do enunciado como âncora. “Continuidade dos estudos” segura o barco; trocar permanência por “educação” solta a corda.',
      gancho: 'E o parágrafo que subiu demais?', camera: { ang: -5, alt: 14, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Preso', em: [-1.4, 1.8, .1], nota: 'Permanência, continuidade dos estudos, conclusão da etapa.' }, { t: 'À deriva', em: [2.2, 1.3, -.7], nota: '“Educação” é sinônimo vago: muda o objeto.' }],
      cena: k => { k.com('madeira', () => { for (let i = 0; i < 9; i++) k.bloco('#8a6a48', [-3.4 + i * .2, .16, .5], [.18, .07, 1.5]); for (const z of [-.1, 1.1]) for (const x of [-3.2, -1.9]) k.cilindro('#6a4c30', [x, -.5, z], .08, .95, .08, 14); }); k.vivo(() => k.canoa(1.25, '#a8583c', 1), (g, t) => { g.position.set(-.75, .08 + Math.sin(t) * .025, .35); g.rotation.z = Math.sin(t * .8) * .02; }); k.viga('#d8c090', [-1.9, .42, .35], [-1.5, .3, .35], .02); k.com('metal', () => { k.viga('#5a6066', [.75, .12, .75], [.75, .75, .75], .045); k.anel('#5a6066', [.75, .82, .75], .09, .025, [0, 0, 0]); k.anel('#5a6066', [.75, .4, .75], .3, .045, [0, 0, Math.PI], Math.PI); k.viga('#5a6066', [.5, .66, .75], [1, .66, .75], .03); }); k.vivo(() => k.canoa(.8, '#7a6a58', 0), (g, t) => { g.position.set(2.2 + Math.sin(t * .3) * .3, .06, -.8); g.rotation.y = t * .12; }); k.pessoa([-2.6, .23, .5], { ...eu(1), rot: 1.2 }); },
    },
    {
      trilho: 'O conserto', quando: 'O mesmo parágrafo', onde: 'Cozinha de casa', titulo: ['Estudo', 'ou sustento'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Fica a primeira frase; as outras viram mecanismo. Para o jovem de família pobre, o trabalho à tarde completa a renda, e a escola sem horário flexível obriga a escolher. “A permanência depende, portanto, de conciliar estudo e sustento.” A palavra voltou, e o parágrafo fechou dentro do tema.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Estudo', em: [-1.7, 1.75, .3], nota: 'A escola oferece um horário só: o da tarde.' }, { t: 'Sustento', em: [1.7, 1.75, .3], nota: 'O trabalho também tem um só, e é o mesmo.' }, { t: 'Permanência', em: [0, 2.7, 0], nota: 'A palavra do enunciado volta na última frase.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#6a4630', [0, 0, -.1], .3, .1, .22, 28); k.cilindro('#6a4630', [0, .1, -.1], .06, 1.85, .05, 16); }); k.vivo(() => { k.com('madeira', () => k.viga('#8a5f3c', [-1.75, 0, 0], [1.75, 0, 0], .05)); for (const s of [-1, 1]) { for (const d of [-.45, .45]) k.viga('#c8a868', [s * 1.7, 0, 0], [s * 1.7 + d, -.95, 0], .012); k.com('metal', () => k.cilindro('#c8a050', [s * 1.7, -1, 0], .5, .05, .56, 34)); } for (let i = 0; i < 3; i++) k.com('pintura', () => k.bloco([AZUL, VERDE, VERM][i], [-1.7 + (i % 2) * .05, -.95 + i * .1, 0], [.5, .09, .36])); k.com('pano', () => k.bloco('#d8a040', [1.7, -.95, 0], [.5, .36, .34])); k.moedas([1.35, -.95, .25], 5, '#e0b040', .08); }, (g, t) => { g.position.set(0, 1.92, -.1); g.rotation.z = Math.sin(t * .5) * .05; }); k.pessoa([0, 0, .55], { ...eu(0), rot: 0, esc: 1.6 }); k.pessoa([-2.9, 0, .3], { ...eu(2), rot: .9, mao: 'livro' }); k.pessoa([2.9, 0, .3], { ...eu(6), rot: -.9 }); },
    },
  ],
};
