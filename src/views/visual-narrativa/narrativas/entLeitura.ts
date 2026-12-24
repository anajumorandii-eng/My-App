import type { Narrativa } from '../tipos';
import { tela } from '../pecasLet';
import { celular, monitor } from '../pecasSoc';
import { acervo, balao, balcao, elo, eu, frase, porta, praca } from '../pecasLing';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#c08a2a', ROXO = '#6a4a8a';

export const funcoes: Narrativa = {
  id: 'summary-entendimento-de-texto-funcoes-da-linguagem', nome: 'Funções da Linguagem', materia: 'entendimento',
  fecho: 'Ache a marca, ligue ao elemento que ela destaca e diga onde o trecho pôs a ênfase.',
  atos: [
    {
      trilho: 'O balcão', quando: 'Informar e pedir', onde: 'Biblioteca, fim de tarde', titulo: ['Fecha às 18h.', 'Devolva os livros'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“A biblioteca fecha às 18h. Devolva os livros no balcão.” Duas frases, duas funções. A primeira informa sobre o assunto: referencial. A segunda quer mover você: conativa. O modelo de Jakobson liga cada função a um elemento da comunicação, e elas convivem no mesmo texto.',
      gancho: 'E quando a fala é sobre quem fala?', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O assunto', em: [-1.4, 2.95, -.5], nota: 'Função referencial: o contexto, aquilo de que se fala.' }, { t: 'Você', em: [1.6, 2.15, .6], nota: 'Função conativa: “devolva” se dirige ao receptor.' }],
      cena: k => { acervo(k, -1.95, 4); k.relogio([-1.4, 2.35, -.75], .36, 6); k.placa('Fecha às 18h', [-1.4, 1.35, -.6], { w: 1.6, h: .4, fundo: AZUL, tinta: '#fffaf0' }); balcao(k, .2, .2, eu(1)); balao(k, 'Devolva os livros', [.4, 1.7, -.2]); k.pessoa([1.7, 0, .7], { ...eu(0), mao: 'livro', rot: -1.6 }); k.pessoa([2.6, 0, .8], { ...eu(2), mao: 'livro', rot: -1.6 }); k.pessoa([-2.7, 0, .5], { ...eu(4), rot: 1.2, mao: 'mala' }); },
    },
    {
      trilho: 'O eu', quando: 'Função emotiva', onde: 'Quarto, véspera de viagem', titulo: ['“Estou', 'preocupado”'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['chuva'],
      texto: '“Estou preocupado com a viagem.” O centro é o emissor e o que ele sente: função emotiva. Só que primeira pessoa não basta como prova. “Medimos a temperatura”, num relato científico, descreve um procedimento. A marca é pista; quem decide é a finalidade.',
      gancho: 'E se a linha cair?', camera: { ang: 4, alt: 15, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O emissor', em: [-.9, 2.85, .3], nota: 'A atitude de quem fala ocupa o centro da mensagem.' }, { t: 'O relato', em: [2.1, 1.75, .2], nota: 'Primeira pessoa também informa: “medimos” não expressa emoção.' }],
      cena: k => { k.pessoa([-1.1, 0, .3], { ...eu(0), sentada: true, rot: .4 }); balao(k, 'Estou preocupado\ncom a viagem', [-.8, 1.6, .3]); k.com('pano', () => { k.bloco('#a85a3a', [-2.2, 0, .5], [.75, .5, .32]); }); k.com('metal', () => { k.bloco('#d0a848', [-2.2, .38, .67], [.12, .08, .02]); k.anel('#5a3a28', [-2.2, .55, .5], .12, .02, [0, 0, 0]); }); k.mesa([2, 0, .3], 1.3, .7, { h: .55, papeis: 2 }); k.com('vidro', () => { k.cilindro('#a8d8e0', [1.75, .57, .3], .1, .26, .06, 24); k.cilindro('#a8d8e0', [2.2, .57, .35], .07, .3, .07, 24); }); k.com('metal', () => k.viga('#c8ccd0', [2.2, .6, .35], [2.28, 1.1, .33], .012)); k.esfera('#d83a2a', [2.2, .62, .35], .035, [1, 1, 1], 2); k.pessoa([2, 0, -.25], { ...eu(1), cor: '#f4f6f4', saia: '#e8ecea', rot: 0 }); k.foco = { em: [.9, 2.9, 1.8], forca: 16, cor: '#ffd8a8' }; },
    },
    {
      trilho: 'O canal', quando: 'Função fática', onde: 'Ligação com falhas', titulo: ['“Você ainda', 'me ouve?”'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['chuva', 'multidao'],
      texto: '“Alô? Você ainda me ouve?” Ninguém quer uma informação sobre audição. A frase testa o canal: função fática. Mas a mesma frase, numa aula sobre o ouvido, teria outro papel. E “certo?” mantém contato na conversa, enquanto “certo” num gabarito avalia a resposta.',
      gancho: 'E falar da própria palavra, dá?', camera: { ang: -4, alt: 15, dist: 12.4, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'De um lado', em: [-2.3, 2.95, .4], nota: 'A pergunta verifica se o contato continua.' }, { t: 'O fio', em: [0, 2.9, .3], nota: 'O canal é o elemento em destaque; aqui, ele falha.' }],
      cena: k => { k.pessoa([-2.5, 0, .4], { ...eu(0), braco: 'alto', rot: .8 }); k.pessoa([2.5, 0, .4], { ...eu(1), braco: 'alto', rot: -.8 }); balao(k, 'Você ainda\nme ouve?', [-2.2, 1.75, .4]); balao(k, 'Alô?', [2.3, 1.75, .4], { lado: 1 }); for (let i = 0; i < 18; i++) if (i % 6 !== 4 && i % 6 !== 5) k.vivo(() => k.luzinha('#8ad8f0', [0, 0, 0], .05), (g, t) => { const f = i / 17; g.position.set(-1.7 + f * 3.4, 1.2 + Math.sin(f * 14 - t * 5) * .16 + Math.sin(f * Math.PI) * .5, .4); g.scale.setScalar(.5 + Math.abs(Math.sin(t * 3 + i * 2.3))); }); k.com('metal', () => { for (const s of [-.35, .35]) k.viga('#5a646c', [s, 0, -1], [0, 2.6, -1], .035); for (let i = 1; i < 6; i++) k.viga('#5a646c', [-.35 + i * .058, i * .43, -1], [.35 - i * .058, i * .43, -1], .02); }); k.luzinha('#ff5040', [0, 2.68, -1], .06); k.predio([-3, 0, -2], 2.6, { w: 1.4, d: .8, cor: '#5a6478' }); k.predio([3, 0, -2], 3, { w: 1.4, d: .8, cor: '#6a6070' }); k.cair('chuva', 120, 5); },
    },
    {
      trilho: 'O código', quando: 'Função metalinguística', onde: 'Dentro do dicionário', titulo: ['“Ouvir é', 'perceber sons”'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Ouvir é perceber sons.” A língua explica a própria língua: função metalinguística. Dicionário vive disso, e o poema também pode: “Chamo de verso esta linha que interrompo” fala do código e, ao mesmo tempo, exibe a própria forma. Não classifique só pelo rótulo do gênero.',
      gancho: 'E quando a forma chama atenção?', camera: { ang: 5, alt: 17, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O verbete', em: [0, 2.3, -.1], nota: 'O código em foco: uma palavra explicada com outras palavras.' }, { t: 'O verso', em: [2.6, 1.95, .4], nota: 'Metalinguística e poética podem coexistir.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#6a4630', [0, 0, -.1], [2.6, .5, 1.3]); }); k.em([0, .78, -.1], () => { k.com('madeira', () => k.bloco('#7a2d3a', [0, -.05, 0], [2.7, .05, 1.35], [.38, 0, 0])); }, 0); k.placa('ouvir', [-.66, .75, .1], { w: 1.24, h: .95, fundo: '#fffdf4', tinta: VERM, inclinar: -.45 }); k.placa('perceber\nsons', [.66, .75, .1], { w: 1.24, h: .95, fundo: '#fffdf4', tinta: '#2a2430', inclinar: -.45 }); k.pessoa([-2.2, 0, .5], { ...eu(1), braco: 'alto', rot: 1.2 }); k.pessoa([2.6, 0, .4], { ...eu(0), mao: 'livro', rot: -1 }); k.livro([-2.9, .02, .9], .3, AZUL, .4); k.foco = { em: [0, 2.6, 1.4], forca: 10, cor: '#ffe8c0' }; },
    },
    {
      trilho: 'A mensagem', quando: 'Função poética', onde: 'Rua molhada', titulo: ['A rua rima', 'com a chuva'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['chuva'],
      texto: '“A rua rima com a chuva.” O jeito de dizer virou parte do que se diz: função poética, com foco na mensagem. Vale para slogan e provérbio também. Na questão, compare as partes, veja a finalidade do conjunto e, se houver duas funções, reconheça as duas e mostre qual pesa mais.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'rua', em: [-1.5, 2.2, .1], nota: 'A escolha das palavras aproxima os sons finais.' }, { t: 'chuva', em: [1.5, 2.2, .1], nota: 'A própria forma chama atenção: é o foco na mensagem.' }],
      cena: k => { frase(k, [['rua', AZUL]], [-1.5, 1.25, -.1], { h: .46 }); frase(k, [['chuva', AZUL]], [1.5, 1.25, -.1], { h: .46 }); elo(k, [-1.5, 1.8, 0], [1.5, 1.8, 0], '#8ad0f0', .55); for (const [x, z, w] of [[-1, .9, 1.4], [1.6, 1.1, 1.1], [2.8, .3, .8]] as const) k.com('vidro', () => k.esfera('#7a9ab0', [x, .005, z], w / 2, [1, .03, .45], 4)); k.pessoa([0, 0, .5], { ...eu(1), rot: .2, braco: 'alto' }); k.com('pano', () => { k.cone('#d8483a', [-.1, 1.22, .55], .52, .26, 20, 0); }); k.viga('#3a2a20', [-.1, .8, .55], [-.1, 1.42, .55], .014); k.rua(5, -2.2, { tipo: 'sobrado', lado: 1, x: -3.6 }); k.cair('chuva', 150, 5); k.pessoa([-2.8, 0, .6], { ...eu(2), andando: true, rot: 1.2 }); },
    },
  ],
};

export const poetica: Narrativa = {
  id: 'summary-entendimento-de-texto-funcao-poetica-e-linguagem-literaria', nome: 'Função Poética e Linguagem Literária', materia: 'entendimento',
  fecho: 'Troque o verso por uma paráfrase e veja o que se perdeu. É ali que a forma estava trabalhando.',
  atos: [
    {
      trilho: 'A chuva', quando: 'O verso', onde: 'Rua de pedra', titulo: ['A chuva risca a rua;', 'a rua guarda a chuva'], luz: 'inverno', chao: 'cidade', fundo: 'casario', som: ['chuva'],
      texto: '“A chuva risca a rua; a rua guarda a chuva.” A frase vai e volta, e os dois elementos passam a agir um sobre o outro. Agora diga “Choveu e a rua ficou molhada”. A informação continua; a reciprocidade sumiu. Função poética é isso: a organização participa do sentido.',
      gancho: 'E que ferramentas fazem isso?', camera: { ang: -5, alt: 17, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Risca', em: [-1.7, 2.6, -.2], nota: 'A chuva age sobre a rua. Metáfora de quem desenha no chão.' }, { t: 'Guarda', em: [1.4, 1.2, .8], nota: 'A inversão devolve a ação: a rua conserva os vestígios.' }],
      cena: k => { k.cair('chuva', 220, 5); for (const [x, z, w] of [[-1.6, .9, 1.6], [1.4, .8, 1.9], [0, .2, 1], [2.9, -.1, .9]] as const) { k.com('vidro', () => k.esfera('#6a8a9c', [x, .005, z], w / 2, [1, .03, .42], 4)); for (let i = 0; i < 2; i++) k.vivo(() => k.anel('#c8e0ea', [0, 0, 0], .2, .008, [Math.PI / 2, 0, 0]), (g, t) => { const f = (t * .6 + i / 2 + x) % 1, u = f < 0 ? f + 1 : f; g.position.set(x + (i - .5) * w * .4, .04, z); g.scale.setScalar(.2 + u); }); } k.rua(6, -1.7, { tipo: 'sobrado', lado: 1, x: -4 }); k.poste([-2.9, 0, .1], 2.3); k.pessoa([.3, 0, -.2], { ...eu(0), chapeu: 'capuz', rot: .3 }); },
    },
    {
      trilho: 'O vento', quando: 'Som e repetição', onde: 'Varanda', titulo: ['Vento varre', 'a varanda'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento'],
      texto: '“Vento varre a varanda”: o /v/ que volta é aliteração e pode destacar o movimento. Repetir vogal é assonância. “Aqui cabe o medo. Aqui cabe o sonho” repete o começo: anáfora. Nenhum som tem sentido fixo; o efeito depende das palavras e da cena.',
      gancho: 'Toda palavra quer dizer uma coisa só?', camera: { ang: 5, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O som', em: [0, 3, .5], nota: 'Aliteração repete som de consoante, não apenas a letra.' }, { t: 'O movimento', em: [2.2, 1.45, .8], nota: 'O som ganha função porque a cena fala de vento.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#a87a50', [0, 0, -.2], [5.4, .22, 1.7]); for (let i = 0; i < 5; i++) k.bloco('#e8dcc4', [-2.5 + i * 1.25, .22, .55], [.1, 1.9, .1]); k.bloco('#e8dcc4', [0, 2.05, .55], [5.2, .1, .12]); for (let i = 0; i < 26; i++) if (i < 9 || i > 16) k.bloco('#e8dcc4', [-2.5 + i * .2, .22, .55], [.035, .5, .035]); for (const s of [-1, 1]) k.bloco('#e8dcc4', [s * 1.7, .72, .55], [1.65, .06, .09]); }); frase(k, [['Vento', VERDE], ['varre', VERDE], 'a', ['varanda', VERDE]], [0, 2.17, .55], { h: .4, solta: true }); k.casa([-3.5, 0, -1.8], { esc: 1.5 }); k.pessoa([-1.7, .22, 0], { ...eu(1), cabelo: 'longo', rot: .8 }); for (let i = 0; i < 14; i++) k.vivo(() => k.bloco(['#c87a30', '#8a9a3a', '#d8a040'][i % 3], [0, 0, 0], [.13, .01, .08]), (g, t) => { const f = (t * .16 + i / 14) % 1; g.position.set(-3.6 + f * 7.2, .4 + Math.sin(f * 9 + i) * .3 + (i % 4) * .28, .2 + (i % 5) * .2); g.rotation.set(f * 15, i, f * 11); }); k.cadeira([1.7, .22, -.1], -.5, 1.05); k.arvore([3.6, 0, -.8], 1.8); },
    },
    {
      trilho: 'A chave', quando: 'Denotação e conotação', onde: 'Porta de uma casa antiga', titulo: ['Guardei a chave,', 'a casa ficou em mim'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['passaros', 'vento'],
      texto: '“Guardei a chave, mas a casa ficou em mim.” A chave pode ser de metal mesmo. A casa que fica na pessoa é memória e afeto. O literal e o figurado convivem no mesmo verso: não existem duas gavetas de palavras. Quem ativa o sentido é o contexto.',
      gancho: 'Então vale qualquer interpretação?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A chave', em: [-.6, 2.25, .6], nota: 'Leitura denotativa possível: um objeto na mão.' }, { t: 'A casa em mim', em: [1.6, 2.95, -.2], nota: 'Leitura conotativa: pertencimento, memória, vínculo.' }],
      cena: k => { k.casa([-2.5, 0, -1], { esc: 1.7, parede: '#e8cfa0', teto: '#a8543a' }); k.pessoa([-.7, 0, .5], { ...eu(0), braco: 'alto', rot: .7, esc: 1.7 }); k.em([-.3, 1.15, .72], () => k.com('metal', () => { k.anel('#e0b048', [0, .1, 0], .09, .025, [0, 0, 0]); k.bloco('#e0b048', [0, -.25, 0], [.035, .28, .03]); k.bloco('#e0b048', [.05, -.25, 0], [.08, .035, .03]); k.bloco('#e0b048', [.05, -.17, 0], [.06, .035, .03]); }), 0, 1.1); k.vivo(() => { k.em([0, 0, 0], () => k.casa([0, 0, 0], { esc: .85, parede: '#f4e0b0', teto: '#c87a50' })); for (let i = 0; i < 7; i++) k.esfera('#fbf4e8', [Math.cos(i * .9) * .55, -.08, Math.sin(i * .9) * .35], .3, [1.2, .5, 1], 3); }, (g, t) => { g.position.set(1.6, 1.45 + Math.sin(t * .7) * .07, -.3); }); elo(k, [-.4, 1.3, .5], [1.1, 1.6, -.2], '#e0b048', .4); k.cerca([-3.8, .9], [-1.6, .9], false, .5); k.arvore([3.5, 0, -1], 1.7); },
    },
    {
      trilho: 'A ambiguidade', quando: 'Riqueza ou defeito', onde: 'Dois lugares', titulo: ['O lugar', 'que me faltava'], luz: 'noite', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Voltei para o lugar que me faltava”: um endereço ou um pertencimento? No poema, os dois sentidos enriquecem. Num manual, não saber qual etapa executar atrapalha. Ambiguidade literária não libera tudo: a leitura precisa apontar palavras que a sustentem.',
      gancho: 'E a forma mais fora de ordem?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'No poema', em: [-1.8, 2.2, .2], nota: 'Sentidos coexistem e constroem experiência.' }, { t: 'No manual', em: [1.9, 2.2, .2], nota: 'A mesma abertura impede a finalidade: executar a etapa certa.' }],
      cena: k => { k.pessoa([-1.8, 0, .3], { ...eu(1), sentada: true, mao: 'livro', rot: .5 }); k.velas(2, [-2.6, 0, .6], .1); porta(k, -2.8, -.9, { c: '#7a4a70', aberta: true }); k.mesa([1.9, 0, .4], 1.6, .8, { h: .5, papeis: 1 }); k.engrenagem('#8a9298', [1.6, 1.05, .35], .3, .5); k.engrenagem('#c08a3a', [2.15, 1.05, .35], .24, -.62); k.pessoa([2, 0, -.2], { ...eu(0), chapeu: 'capacete', cor: '#f08030', braco: 'alto', rot: 0 }); k.placa('?', [2.9, 1.2, -.3], { w: .5, h: .6, fundo: '#f0c030', tinta: '#2a2430', pes: true }); k.foco = { em: [-.6, 2.4, 1.4], forca: 16, cor: '#ffd8a8' }; },
    },
    {
      trilho: 'A troca', quando: 'O teste da paráfrase', onde: 'Mesa do poeta', titulo: ['Tire o recurso', 'e veja o que some'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['fogo'],
      texto: 'Hipérbato muda a ordem esperada; elipse omite o que se recupera; metáfora aproxima por semelhança; metonímia troca por vizinhança; antítese aproxima opostos. Para achar a função, reescreva sem o recurso e compare: sumiu ritmo, destaque, tensão? Rima, sozinha, não define nada.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Verso', em: [-1.75, 2.35, -.3], nota: 'Forma e assunto trabalham juntos: a rua devolve a chuva.' }, { t: 'Paráfrase', em: [1.75, 2.35, -.3], nota: 'Conserva a informação básica e mostra, na perda, o papel da forma.' }],
      cena: k => { k.placa('A chuva risca a rua;\na rua guarda a chuva', [-1.75, 1, -.5], { w: 2, h: .85, fundo: '#fff4dc', tinta: ROXO, pes: true }); k.placa('Choveu e a rua\nficou molhada', [1.75, 1, -.5], { w: 2, h: .85, fundo: '#e8e8e4', tinta: '#5a5a5a', pes: true }); k.balanca([0, .5, .5], .28, .55); k.mesa([0, 0, .5], 1.5, .7, { h: .5, papeis: 0 }); k.pessoa([-1.3, 0, .8], { ...eu(0), rot: 1.6, mao: 'livro' }); k.pessoa([1.4, 0, .8], { ...eu(1), rot: -1.6 }); k.velas(2, [.6, .52, .4], .08); k.foco = { em: [0, 2.3, 1.4], forca: 15, cor: '#ffd0a0' }; },
    },
  ],
};

export const figuras: Narrativa = {
  id: 'summary-entendimento-de-texto-figuras-de-linguagem', nome: 'Figuras de Linguagem', materia: 'entendimento',
  fecho: 'O nome da figura vale pouco sozinho. Cite a palavra, explique a relação e diga o efeito.',
  atos: [
    {
      trilho: 'A serpente', quando: 'Metáfora', onde: 'Fila no corredor', titulo: ['A fila era', 'uma serpente'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“A fila era uma serpente que dobrava o corredor.” Ninguém viu bicho nenhum. A fila ganhou a forma sinuosa do animal, e a espera ficou visível: metáfora. “Parecia uma serpente” diria a semelhança às claras: comparação. Três passos: a expressão, a relação, o efeito.',
      gancho: 'E quando a troca é por vizinhança?', camera: { ang: -5, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A fila', em: [-1.4, 1.75, .2], nota: 'O literal: gente esperando, corredor cheio.' }, { t: 'A serpente', em: [2.2, 1.75, -.7], nota: 'O figurado: extensão, curva, lentidão. É isso que a imagem ressalta.' }],
      cena: k => { const P = (f: number) => [-3 + f * 6, .15 + Math.sin(f * 9.5) * .95] as const; for (let i = 0; i < 70; i++) { const [x, z] = P(i / 69); k.esfera(i % 6 < 3 ? '#5a9a6a' : '#3f7a54', [x, .04, z], .19 * Math.min(1, .25 + i / 12), [1.1, .28, 1.1], 3); } k.esfera('#4a8a5c', [3.15, .09, P(1)[1] + .02], .27, [1.35, .4, 1], 4); for (const s of [-1, 1]) k.esfera('#f0c030', [3.3, .19, P(1)[1] + s * .12], .04, [1, 1, 1], 2); for (let i = 0; i < 13; i++) { const [x, z] = P(.04 + i * .073); k.pessoa([x, .09, z], { ...eu(i), rot: 1.4, esc: 1.25, mao: i % 4 === 1 ? 'mala' : undefined }); } k.em([3.4, 0, -1.2], () => porta(k, 0, 0, { c: '#3f7a6a', placa: 'Senha' }), -.4); },
    },
    {
      trilho: 'O copo', quando: 'Metonímia', onde: 'Cozinha', titulo: ['Bebi', 'o copo inteiro'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“Bebi o copo inteiro.” Bebeu a água, não o vidro: o recipiente entra no lugar do conteúdo porque os dois vivem juntos. É contiguidade, metonímia. “A direção assinou o aviso” pode fazer o mesmo com o órgão e as pessoas. Metáfora aproxima por semelhança; metonímia, por vizinhança.',
      gancho: 'E quando as ideias se chocam?', camera: { ang: 5, alt: 14, dist: 11.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Recipiente', em: [.35, 2.4, .5], nota: 'O que a frase diz ao pé da letra: bebeu o copo.' }, { t: 'Conteúdo', em: [1.7, 1.5, .8], nota: 'O que ela quer dizer: a água. A relação é de proximidade.' }],
      cena: k => { k.mesa([.6, 0, .5], 2.6, .8, { h: .5, papeis: 0 }); k.com('vidro', () => { k.cilindro('#d8eef4', [.35, .52, .5], .3, 1.2, .38, 34); }); k.vivo(() => k.cilindro('#5aa8d0', [0, 0, 0], .305, 1, .362, 34), (g, t) => { const f = .5 + Math.cos(t * .5) * .42; g.position.set(.35, .56, .5); g.scale.set(1, f, 1); }); k.vivo(() => k.esfera('#5aa8d0', [0, 0, 0], .14, [1, 1.25, 1], 3), (g, t) => { g.position.set(1.7, .95 + Math.sin(t) * .05, .5); }); k.cone('#5aa8d0', [1.7, 1.03, .5], .115, .26, 18); k.pessoa([-1.6, 0, .4], { ...eu(0), braco: 'alto', rot: 1.2, esc: 1.7 }); k.com('vidro', () => k.cilindro('#d8eef4', [-1.27, .98, .62], .05, .17, .065, 18)); k.jarro([-.4, .52, .5], .7, '#c87a50'); k.pessoa([2.9, 0, .3], { ...eu(1), rot: -1.2 }); },
    },
    {
      trilho: 'O contraste', quando: 'Antítese e paradoxo', onde: 'Praça e casa', titulo: ['Na praça, festa;', 'em casa, silêncio'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'tambor'],
      texto: '“Na praça havia festa; em casa, silêncio.” Dois ambientes opostos lado a lado: antítese. Já “um silêncio ensurdecedor” junta o que parece impossível na mesma coisa: paradoxo, e pede interpretação. Talvez a falta de resposta doa tanto quanto um barulho.',
      gancho: 'E se eu aumentar um pouquinho?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Festa', em: [-1.9, 2.75, .2], nota: 'Um polo do contraste: movimento, som, gente.' }, { t: 'Silêncio', em: [2, 2.45, -.2], nota: 'O outro polo. Os termos se opõem sem se anular.' }],
      cena: k => { for (let i = 0; i < 6; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...eu(i), braco: 'alto', esc: 1.35 }), (g, t) => { const a = t * .5 + i * 1.047; g.position.set(-1.9 + Math.cos(a) * 1.05, Math.abs(Math.sin(t * 3 + i)) * .07, .35 + Math.sin(a) * .7); g.rotation.y = -a; }); for (let i = 0; i < 12; i++) k.luzinha(['#ffd060', '#ff8060', '#80d0f0', '#a0e080'][i % 4], [-3.6 + i * .3, 2.15 - Math.sin((i % 6) / 5 * Math.PI) * .22, .1], .05); for (const x of [-3.6, -.3]) k.viga('#4a3a2c', [x, 0, .1], [x, 2.2, .1], .03); k.fogo([-1.9, .02, .35], .16); k.com('reboco', () => { k.bloco('#5a6070', [2.1, 0, -.75], [2.6, 1.9, .1]); k.bloco('#4a5060', [3.4, 0, 0], [.1, 1.9, 1.5]); k.bloco('#4a5060', [.8, 0, 0], [.1, 1.9, 1.5]); k.bloco('#3a3430', [2.1, 0, 0], [2.6, .04, 1.5]); }); k.telhado('#7a4a3a', [2.1, 1.9, -.05], 3, 1.6, .4); k.pessoa([2.2, .04, .1], { ...eu(1), sentada: true, rot: -.2 }); k.mesa([1.4, .04, .1], .7, .5, { h: .4 }); k.velas(1, [1.4, .46, .1], .05); },
    },
    {
      trilho: 'O exagero', quando: 'Hipérbole e sinestesia', onde: 'Mesa de estudo', titulo: ['Revisei', 'mil vezes'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Revisei esse parágrafo mil vezes.” Ninguém contou; o exagero mostra insistência: hipérbole. “Uma voz áspera” leva o tato para dentro do ouvido: sinestesia. Em cada caso, diga o vínculo que autoriza o salto e o que ele acrescenta ao trecho.',
      gancho: 'E quando a frase diz o contrário?', camera: { ang: 4, alt: 16, dist: 11.6, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Mil vezes', em: [-1.9, 2.85, .1], nota: 'A pilha cresce além da medida real: é ênfase, não conta.' }, { t: 'Voz áspera', em: [2.1, 2.3, .4], nota: 'Som descrito com qualidade do tato: dois sentidos cruzados.' }],
      cena: k => { for (let p = 0; p < 3; p++) for (let i = 0; i < 32 - p * 9; i++) k.bloco(i % 2 ? '#fbf6ea' : '#efe6d2', [-2.5 + p * .72, i * .075, .1 + p * .12], [.55, .07, .42], [0, Math.sin(i * 1.7 + p) * .14, 0]); k.mesa([.3, 0, .5], 1.3, .7, { h: .5, papeis: 2 }); k.pessoa([.3, 0, -.05], { ...eu(1), rot: 0 }); k.pessoa([2, 0, .4], { ...eu(0), braco: 'alto', rot: -.8 }); for (let i = 0; i < 5; i++) k.vivo(() => { for (let j = 0; j < 9; j++) k.cone('#c87a50', [Math.cos(j * .7) * .3, Math.sin(j * .7) * .3, 0], .035, .1, 5, j); }, (g, t) => { const f = (t * .25 + i / 5) % 1; g.position.set(1.75 - f * 1, 1.15 + f * .35, .55); g.scale.setScalar(.25 + f * .9); g.rotation.y = .9; }); k.velas(2, [.75, .52, .4], .08); k.foco = { em: [0, 2.3, 1.4], forca: 14, cor: '#ffd0a0' }; },
    },
    {
      trilho: 'A ironia', quando: 'O contexto decide', onde: 'Sala de reunião', titulo: ['“Uma revisão', 'impecável!”'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'O relatório está cheio de erros, e ela comenta: “Uma revisão impecável!”. O elogio não combina com o que se vê; por isso critica. Se o texto estivesse perfeito, seria elogio mesmo. Ironia não mora na palavra: mostre os dois planos, o dito e a situação.',
      gancho: '', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O dito', em: [-1.2, 2.95, .4], nota: 'Avaliação positiva, tomada ao pé da letra.' }, { t: 'A situação', em: [1.5, 2.5, -.4], nota: 'Os erros visíveis desmentem o elogio e apontam a crítica.' }],
      cena: k => { k.pessoa([-1.5, 0, .4], { ...eu(1), braco: 'alto', rot: .9 }); balao(k, 'Uma revisão\nimpecável!', [-1.1, 1.75, .4]); tela(k, [1.5, .75, -.6], 1.5, 1.6, q => { q.bloco('#fffdf6', [0, 0, 0], [1.5, 1.6, .006]); for (let i = 0; i < 8; i++) q.bloco('#4a4650', [-.02 * (i % 3), 1.35 - i * .16, .01], [1.15 - (i % 3) * .2, .04, .005]); for (let i = 0; i < 7; i++) { const x = -.45 + (i * .37) % 1, y = 1.3 - i * .16; q.anel('#d02a20', [x, y + .06, .02], .1, .012, [0, 0, 0]); if (i % 2) for (const s of [-1, 1]) q.viga('#d02a20', [x - .06, y + .06 - s * .06, .02], [x + .06, y + .06 + s * .06, .02], .01); } }); k.pessoa([2.8, 0, .4], { ...eu(0), rot: -1.3 }); k.pessoa([.3, 0, .8], { ...eu(3), rot: 2.6 }); k.mesa([-2.9, 0, .4], .9, .7, { h: .5, papeis: 2 }); },
    },
  ],
};

export const modelos: Narrativa = {
  id: 'summary-entendimento-de-texto-modelos-de-leitura-e-distorcoes-interpretativas', nome: 'Modelos de Leitura e Distorções', materia: 'entendimento',
  fecho: 'Sua hipótese pode vir da cabeça. A permissão para mantê-la vem sempre do texto.',
  atos: [
    {
      trilho: 'De baixo', quando: 'Modelo ascendente', onde: 'Escada de palavras', titulo: ['Letra, palavra,', 'frase, sentido'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Um jeito de descrever a leitura começa no chão: letras formam palavras, palavras formam construções, e o sentido sobe. É o modelo ascendente. A atenção parte do que está impresso. Ninguém lê só assim, mas pular este degrau custa caro numa questão.',
      gancho: 'E o que você já sabia antes de ler?', camera: { ang: -5, alt: 16, dist: 12, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'As letras', em: [-2.3, 1.25, .5], nota: 'O ponto de partida: as marcas gráficas do texto.' }, { t: 'O sentido', em: [2.3, 3.2, -.2], nota: 'Unidade maior, construída a partir das menores.' }],
      cena: k => { k.com('marmore', () => { for (let i = 0; i < 4; i++) k.bloco(['#dfe8e4', '#cfdedb', '#bcd2ce', '#a8c6c1'][i], [-2.3 + i * 1.53, 0, -.1], [1.53, .2 + i * .45, 1.5]); }); 'hora'.split('').forEach((l, i) => k.placa(l, [-2.8 + i * .33, .22, .15], { w: .3, h: .32, fundo: [VERM, AZUL, OURO, VERDE][i], tinta: '#fffaf0' })); k.placa('horário', [-.77, .67, .15], { w: 1.15, h: .36, fundo: '#fffdf6' }); k.placa('ampliou\no horário', [.76, 1.12, .15], { w: 1.2, h: .55, fundo: '#fffdf6' }); k.pessoa([2.4, 1.55, 0], { ...eu(1), mao: 'livro', rot: -.4 }); k.pessoa([-1.7, .2, -.4], { ...eu(0), andando: true, rot: 1.3, esc: 1.3 }); acervo(k, -1.95, 4); },
    },
    {
      trilho: 'De cima', quando: 'Modelo descendente', onde: 'Antes de abrir o livro', titulo: ['A expectativa', 'lê primeiro'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Outro jeito começa na cabeça: o que você sabe sobre bibliotecas cria hipóteses antes da primeira linha. É o modelo descendente. Ajuda muito, porque ninguém lê do zero. Mas conhecimento prévio não autoriza ignorar o que está escrito na página.',
      gancho: 'E quando a hipótese bate num “mas”?', camera: { ang: 4, alt: 15, dist: 11.6, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O que eu sei', em: [-.4, 3.05, .1], nota: 'Conhecimentos e expectativas orientam a primeira hipótese.' }, { t: 'O texto', em: [1.5, 1.45, .6], nota: 'Ainda fechado: vai confirmar ou resistir ao palpite.' }],
      cena: k => { k.pessoa([-1.2, 0, .4], { ...eu(1), sentada: true, rot: .9, esc: 1.75 }); k.vivo(() => { for (const [x, y, r] of [[-.5, 0, .42], [0, .14, .52], [.5, 0, .42], [.1, -.12, .45]] as const) k.esfera('#fbf6ec', [x, y, 0], r, [1.15, .8, .5], 4); k.em([-.5, -.1, .3], () => k.estante([0, 0, 0], .55, .6, 0)); k.em([.15, -.15, .32], () => k.relogio([0, .22, 0], .17, 9)); k.esfera('#f0c040', [.65, .1, .3], .09, [1, 1, 1], 2); }, (g, t) => { g.position.set(-.2, 2.2 + Math.sin(t * .7) * .04, .1); }); for (let i = 0; i < 3; i++) k.esfera('#fbf6ec', [-1 + i * .16, 1.35 + i * .14, .3], .05 + i * .025, [1, 1, .7], 2); k.mesa([1.5, 0, .5], 1.3, .8, { h: .5, papeis: 0 }); k.com('pano', () => { k.bloco('#2f6a5a', [1.5, .52, .5], [.6, .12, .45], [0, .15, 0]); }); k.bloco('#f4eee0', [1.51, .54, .52], [.6, .08, .43], [0, .15, 0]); k.velas(1, [2, .52, .4], .06); k.foco = { em: [0, 2.3, 1.5], forca: 12, cor: '#ffd8a8' }; },
    },
    {
      trilho: 'O “mas”', quando: 'Modelo interacional', onde: 'Porta da biblioteca', titulo: ['Ampliou o horário,', 'mas'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: '“A biblioteca ampliou o horário, mas o acesso ainda é limitado.” Na primeira oração você prevê elogio. O “mas” obriga a rever. Hipótese, conferência, ajuste: no modelo interacional, cabeça e texto conversam o tempo todo. A leitura boa aceita ser corrigida.',
      gancho: 'E se eu não corrigir?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O previsto', em: [-2.1, 2.3, .1], nota: 'A primeira oração cria a expectativa positiva.' }, { t: 'O ajuste', em: [1.7, 2.3, .1], nota: 'O conectivo traz a restrição e muda a avaliação.' }],
      cena: k => { k.predio([0, 0, -1.7], 2.8, { w: 5, d: .9, cor: '#e8d8b8' }); k.em([0, 0, -1.2], () => porta(k, 0, 0, { aberta: true, w: 1, h: 1.6 })); const a = frase(k, [['ampliou', VERDE], ['mas', VERM], ['limitado', AZUL]], [0, 1.25, .1], { vao: .5 }); elo(k, [a[0], 1.68, .2], [a[2], 1.68, .2], '#e0a030', .45); k.pessoa([-2.6, 0, .7], { ...eu(1), braco: 'alto', rot: 1 }); k.pessoa([2.7, 0, .7], { ...eu(0), rot: -1 }); k.com('metal', () => { for (const x of [-.6, .6]) { k.cilindro('#d0a848', [x, 0, .8], .14, .05, .14, 20); k.viga('#d0a848', [x, 0, .8], [x, .75, .8], .03); k.esfera('#d0a848', [x, .8, .8], .05, [1, 1, 1], 2); } }); for (let i = 0; i < 8; i++) k.viga('#a82a3a', [-.6 + i * .15, .72 - Math.sin(i / 8 * Math.PI) * .16, .8], [-.45 + i * .15, .72 - Math.sin((i + 1) / 8 * Math.PI) * .16, .8], .03); },
    },
    {
      trilho: 'As distorções', quando: 'Quatro jeitos de errar', onde: 'Sala dos espelhos', titulo: ['Parte melhorou.', 'Todos?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Parte dos estudantes melhorou após a mudança; o texto não determina a causa.” Dizer “todos melhoraram” generaliza. Dizer “por causa da mudança” extrapola. Resumir em “o horário mudou” reduz. Afirmar que ninguém melhorou contradiz. “Parte”, “após” e “pode” não são detalhes.',
      gancho: 'E como conferir na hora da prova?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O texto', em: [-2.4, 2.15, .4], nota: 'Dois em cinco avançaram no desenho: só uma parte.' }, { t: 'A distorção', em: [1.4, 2.95, -.3], nota: 'O espelho mostra todos no alto: o grupo foi ampliado.' }],
      cena: k => { for (let i = 0; i < 5; i++) { const s = i === 1 || i === 3, x = -3.1 + i * .62; k.com('pedra', () => k.bloco(s ? '#5a9a7a' : '#b8b4a8', [x, 0, .3], [.5, s ? .5 : .12, .5])); k.pessoa([x, s ? .5 : .12, .3], { ...eu(i), esc: 1.15, rot: .3, braco: s ? 'alto' : undefined }); } k.em([1.6, 0, -.6], () => { k.com('madeira', () => { for (const s of [-1, 1]) k.bloco('#c79a45', [s * 1.6, .1, .1], [.12, 2.35, .12]); for (const y of [.1, 2.4]) k.bloco('#c79a45', [0, y, .1], [3.3, .12, .12]); }); k.bloco('#a8c8d0', [0, .15, -.45], [3.1, 2.25, .02]); for (let i = 0; i < 5; i++) { k.com('pedra', () => k.bloco('#c87a6a', [-1.2 + i * .6, .15, -.15], [.5, .62, .4])); k.pessoa([-1.2 + i * .6, .77, -.15], { ...eu(i), esc: 1.15, rot: 0, braco: 'alto' }); } }); k.pessoa([.1, 0, .9], { ...eu(6), mao: 'livro', rot: 2.4 }); },
    },
    {
      trilho: 'A conferência', quando: 'Estratégia', onde: 'Mesa de prova', titulo: ['Volte ao trecho', 'antes de marcar'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Num editorial, a objeção citada não vira tese do autor: “segundo os críticos”, “porém” e “portanto” separam as vozes. Achou uma alternativa bonita? Localize a passagem que autoriza o termo mais forte dela. Se trocaram “experiência limitada” por “mudança definitiva”, o salto aparece.',
      gancho: '', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O trecho', em: [-1.75, 2.35, -.4], nota: 'O texto fala em experiência limitada, ainda em avaliação.' }, { t: 'A alternativa', em: [1.75, 2.35, -.4], nota: 'O termo mais forte não tem passagem que o autorize.' }],
      cena: k => { k.placa('experiência\nlimitada', [-1.75, 1.05, -.6], { w: 1.8, h: .8, fundo: '#fffdf6', tinta: VERDE, pes: true }); k.placa('mudança\ndefinitiva', [1.75, 1.05, -.6], { w: 1.8, h: .8, fundo: '#fffdf6', tinta: VERM, pes: true }); for (const s of [-1, 1]) k.viga('#d02a20', [1.75 - .75, 1.45 - s * .32, -.52], [1.75 + .75, 1.45 + s * .32, -.52], .018); k.mesa([0, 0, .6], 1.6, .8, { h: .5, papeis: 1 }); k.com('metal', () => k.anel('#8a9298', [.1, .68, .62], .17, .025, [-1, 0, 0])); k.com('madeira', () => k.viga('#6a4630', [.22, .58, .74], [.45, .55, .9], .025)); k.pessoa([0, 0, .02], { ...eu(1), rot: 0 }); for (let i = 0; i < 4; i++) k.pessoa([[-3, -2.2, 2.3, 3.1][i], 0, .6 + (i % 2) * .3], { ...eu(i + 2), mao: 'livro', rot: i < 2 ? 1 : -1, esc: 1.4 }); },
    },
  ],
};

export const comicos: Narrativa = {
  id: 'summary-entendimento-de-texto-leitura-de-textos-comicos', nome: 'Leitura de Textos Cômicos', materia: 'entendimento',
  fecho: 'Diga o que você esperava, o que quebrou a espera e quem saiu criticado. Aí a piada vira resposta.',
  atos: [
    {
      trilho: 'O gelo', quando: 'Quebra de expectativa', onde: 'Lanchonete', titulo: ['Água,', 'sem complicação'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“Quero um copo de água, sem complicação.” No quadro seguinte, vem um copo cheio de gelo. No último, a pessoa espera ao lado do relógio. Você previu alguém bebendo; o fecho obrigou a rever tudo. O humor está nessa volta, e a imagem termina a piada.',
      gancho: 'E se um gato fosse funcionário?', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A previsão', em: [-2.2, 2.75, .3], nota: 'O pedido simples cria a expectativa de beber logo.' }, { t: 'A quebra', em: [0, 2.3, .3], nota: 'O copo de gelo desvia o caminho que você previu.' }, { t: 'O fecho', em: [2.2, 2.75, .1], nota: 'A espera transforma o pedido em tarefa demorada.' }],
      cena: k => { for (const x of [-1.1, 1.1]) k.com('madeira', () => k.bloco('#2a2430', [x, 0, -.1], [.05, 2.2, 2])); k.pessoa([-2.4, 0, .3], { ...eu(0), braco: 'alto', rot: .7 }); balao(k, 'Água, sem\ncomplicação', [-2.1, 1.65, .3], { w: 1.2 }); k.mesa([0, 0, .4], 1.3, .7, { h: .5, papeis: 0 }); k.com('vidro', () => k.cilindro('#d8eef4', [0, .52, .4], .26, .85, .33, 32)); for (let i = 0; i < 14; i++) k.com('vidro', () => k.bloco(i % 2 ? '#c8e8f4' : '#e4f4fa', [Math.cos(i * 2.4) * .13, .56 + Math.floor(i / 3) * .17, .4 + Math.sin(i * 2.4) * .13], [.16, .16, .16], [i, i * .7, 0])); k.pessoa([2, 0, .4], { ...eu(0), sentada: true, rot: .2 }); k.relogio([2.7, 1.9, -.3], .38, 4); k.mesa([2.8, 0, .4], .6, .5, { h: .45, papeis: 0 }); k.com('vidro', () => k.cilindro('#c8e8f4', [2.8, .47, .4], .1, .3, .12, 24)); },
    },
    {
      trilho: 'O gato', quando: 'Incongruência', onde: 'Gabinete do gato', titulo: ['Ata sobre', 'a falta de ração'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Um gato redige uma ata sobre a falta de ração. O bicho faz papel de gente, e a linguagem burocrática não combina com o problema: incongruência. Exagero, inversão de papéis e anacronismo funcionam parecido. Diga qual combinação é estranha e por quê.',
      gancho: 'E quando a graça cabe numa palavra?', camera: { ang: 4, alt: 14, dist: 11.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O secretário', em: [0, 2.35, 0], nota: 'Comportamento humano num animal: a expectativa se rompe.' }, { t: 'O problema', em: [1.7, 1.25, .8], nota: 'Tigela vazia, tratada com solenidade de repartição.' }],
      cena: k => { k.mesa([0, 0, .5], 2, .8, { h: .5, papeis: 2 }); k.com('pele', () => { const c = '#d88a3a', b = '#f4e4cc'; k.esfera(c, [0, .82, -.05], .3, [1, 1.35, .85], 4); k.esfera(b, [0, .8, .14], .19, [1, 1.35, .5], 4); k.esfera(c, [0, 1.42, .02], .27, [1.1, .95, .95], 4); for (const s of [-1, 1]) { k.cone(c, [s * .17, 1.58, .02], .1, .2, 4); k.viga(c, [s * .22, .95, .05], [s * .28, .6, .4], .065, 12); k.esfera(b, [s * .28, .58, .42], .075, [1, .7, 1.2], 3); k.esfera(b, [s * .07, 1.35, .25], .08, [1, .8, .7], 3); } k.viga(c, [.2, .6, -.2], [.6, .45, -.3], .06, 12); k.viga(c, [.6, .45, -.3], [.75, .85, -.3], .055, 12); }); for (const s of [-1, 1]) { k.esfera('#9ac83a', [s * .1, 1.47, .235], .05, [1, 1, .5], 3); k.esfera('#17171a', [s * .1, 1.47, .262], .025, [.6, 1.4, .5], 2); for (let i = 0; i < 3; i++) k.viga('#f8f4ec', [s * .1, 1.36, .3], [s * .38, 1.32 + i * .05, .28], .004, 4); } k.esfera('#e87a7a', [0, 1.4, .315], .025, [1.2, .8, .6], 2); k.com('pano', () => { k.chapa('#a82a3a', [[-.13, .06], [0, 0], [-.13, -.06]], [0, 1.12, .27], 0, .04); k.chapa('#a82a3a', [[.13, .06], [0, 0], [.13, -.06]], [0, 1.12, .27], 0, .04); }); k.viga('#f4f0e4', [.28, .6, .46], [.42, .95, .42], .014); k.com('metal', () => k.cilindro('#c84a3a', [1.6, 0, .8], .2, .13, .26, 28)); k.cilindro('#3a2420', [1.6, .125, .8], .22, .01, .22, 28); k.placa('ATA', [-1.6, .85, -.3], { w: 1, h: .7, fundo: '#fff8e6', tinta: '#4a2a20', pes: true }); k.pessoa([2.6, 0, .1], { ...eu(1), rot: -1 }); },
    },
    {
      trilho: 'O reservado', quando: 'Polissemia', onde: 'Balcão de empréstimo', titulo: ['“Não conversa', 'com ninguém”'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O livro está reservado?”, pergunta alguém. “Muito; não conversa com ninguém.” A biblioteca ativa um sentido, separado para um usuário; a resposta puxa outro, discreto, e o livro ganha personalidade. Não diga só “duplo sentido”: escreva os dois.',
      gancho: 'E dá para criticar rindo?', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Sentido 1', em: [1.6, 2.6, .5], nota: 'Reservado: separado para empréstimo. A situação leva a este.' }, { t: 'Sentido 2', em: [-1.6, 2.75, -.1], nota: 'Reservado: de poucas palavras. A resposta reorganiza a cena.' }],
      cena: k => { acervo(k, -1.95, 4); balcao(k, -1.2, .2, eu(0), 1.7); balao(k, 'Não conversa\ncom ninguém', [-1.3, 1.65, -.1], { w: 1.4 }); k.pessoa([1.6, 0, .6], { ...eu(1), rot: -1.5 }); balao(k, 'Está reservado?', [1.5, 1.6, .5], { lado: 1 }); k.vivo(() => { k.com('pano', () => k.bloco('#2f5a78', [0, 0, 0], [.42, .56, .14])); k.bloco('#f4eee0', [.02, .02, .01], [.4, .52, .11]); k.bloco('#2f5a78', [0, 0, .065], [.42, .56, .012]); for (const s of [-1, 1]) { k.bloco('#fffaf0', [s * .09, .36, .075], [.08, .015, .01], [0, 0, s * -.15]); } k.bloco('#fffaf0', [0, .2, .075], [.11, .015, .01]); }, (g, t) => { g.position.set(-.75, .57, .3); g.rotation.y = .3 - Math.max(0, Math.sin(t * .5)) * .9; }); k.pessoa([2.7, 0, .8], { ...eu(3), mao: 'livro', rot: -1.4 }); },
    },
    {
      trilho: 'A escuta', quando: 'Humor e crítica', onde: 'Reunião “aberta”', titulo: ['Escuta aberta,', 'cartão pronto'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A reunião se chama “escuta aberta”. Quem coordena distribui cartões com uma resposta só: “Concordo”. O título promete fala; o cartão permite adesão. O alvo é a participação de fachada, e a cena prova isso sem citar instituição nenhuma. Técnica é uma coisa, alvo é outra.',
      gancho: 'Todo riso é ironia?', camera: { ang: 5, alt: 17, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A promessa', em: [0, 2.85, -.7], nota: 'O título anuncia espaço para vozes diferentes.' }, { t: 'O cartão', em: [1.9, 1.75, .6], nota: 'A única resposta possível desmente o título.' }],
      cena: k => { k.placa('Escuta aberta', [0, 1.95, -.9], { w: 2.4, h: .5, fundo: AZUL, tinta: '#fffaf0' }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#4a3a2c', [s * 1.3, 0, -.92], [s * 1.3, 2.5, -.92], .04); }); k.palanque([0, 0, -.4], 1.3); k.pessoa([0, .4, -.45], { ...eu(0), cor: '#2f3440', braco: 'alto', rot: 0 }); for (let i = 0; i < 6; i++) { const x = -2.6 + i * 1.04, z = .75 + (i % 2) * .35; k.pessoa([x, 0, z], { ...eu(i + 1), rot: Math.PI + (2.5 - i) * -.12, esc: 1.35 }); k.placa('Concordo', [x + .02, 1.02, z - .1], { w: .66, h: .26, fundo: '#fffdf6', tinta: VERM }); k.viga('#8a6a4a', [x + .02, .7, z - .1], [x + .02, 1.05, z - .1], .014); } k.com('metal', () => { k.cilindro('#5a6066', [2.8, 0, -.4], .3, .7, .3, 26); k.bloco('#17181c', [2.8, .7, -.4], [.3, .01, .06]); }); },
    },
    {
      trilho: 'A resposta', quando: 'Na prova', onde: 'Três quadros', titulo: ['Esperado, quebrado,', 'criticado'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Monte a resposta em três peças: a previsão que as primeiras pistas criaram, o detalhe que a rompeu e a nova leitura que ele impôs. Se houver crítica, nomeie o alvo e a contradição que o revela. Nem toda surpresa é engraçada, e humor existe sem ironia.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Pista', em: [-2.1, 2.9, -.5], nota: 'O que a cena fazia esperar. Descreva antes de explicar.' }, { t: 'Quebra', em: [0, 2.9, -.5], nota: 'O elemento concreto que rompe a expectativa.' }, { t: 'Alvo', em: [2.1, 2.9, -.5], nota: 'Quem ou o que a contradição expõe, se houver crítica.' }],
      cena: k => { const Q = ['#f4e4b8', '#f0c8b8', '#c8dce4']; Q.forEach((c, i) => tela(k, [-2.1 + i * 2.1, .95, -.7], 1.75, 1.5, q => { q.bloco(c, [0, 0, 0], [1.75, 1.5, .006]); q.bloco('#8a7a68', [0, 0, .01], [1.75, .3, .006]); if (i === 0) { q.cone(AZUL, [-.35, .25, .04], .22, .6, 18); q.esfera('#d8a880', [-.35, .95, .05], .14, [1, 1.1, .4], 3); q.esfera('#fffdf6', [.3, 1.1, .04], .3, [1.2, .7, .1], 4); q.cilindro('#5aa8d0', [.3, .98, .08], .06, .2, .08, 16); } if (i === 1) { q.cilindro('#a8d8e8', [0, .25, .1], .26, .85, .33, 28); for (let j = 0; j < 7; j++) q.bloco('#f0fafc', [-.12 + (j % 3) * .13, .4 + Math.floor(j / 3) * .22, .4], [.15, .15, .03], [0, 0, j]); } if (i === 2) { q.cone(AZUL, [-.35, .25, .04], .22, .5, 18); q.esfera('#d8a880', [-.35, .85, .05], .14, [1, 1.1, .4], 3); q.esfera('#fffdf6', [.35, .95, .04], .3, [1, 1, .12], 4); q.viga('#2a2430', [.35, .95, .09], [.35, 1.15, .09], .018); q.viga('#2a2430', [.35, .95, .09], [.5, .9, .09], .018); } })); k.pessoa([-1.05, 0, .6], { ...eu(1), braco: 'alto', rot: 2.6 }); k.pessoa([1.05, 0, .6], { ...eu(0), mao: 'livro', rot: -2.6 }); k.pessoa([2.6, 0, .9], { ...eu(3), rot: -2.8, esc: 1.35 }); },
    },
  ],
};

export const tdic: Narrativa = {
  id: 'summary-entendimento-de-texto-tecnologias-digitais-da-informacao-e-comunicacao-tdic-impactos-sociais', nome: 'Tecnologias Digitais e Sociedade', materia: 'entendimento',
  fecho: 'O que aparece na sua tela foi escolhido. Antes de repassar ou concluir, pergunte por quem e como.',
  atos: [
    {
      trilho: 'O post', quando: 'Novas práticas', onde: 'Dentro do celular', titulo: ['Imagem, legenda', 'e link'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A biblioteca muda de horário e avisa num post: a imagem chama, a legenda resume, o link leva ao aviso completo. Quem lê só um pedaço pode perder a exceção. Hipertexto permite caminhos não lineares, mas ligar as partes continua sendo trabalho seu. Curto não quer dizer simples.',
      gancho: 'E se o link levar a outra coisa?', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'O post', em: [-1.2, 3.05, -.3], nota: 'Vários modos juntos: cada um oferece uma parte da informação.' }, { t: 'O link', em: [1.8, 2.35, -.4], nota: 'Amplia o contexto. A exceção costuma morar aqui.' }],
      cena: k => { k.com('metal', () => k.bloco('#17181c', [-1.2, .12, -.45], [1.6, 2.65, .12])); k.bloco('#f8f8f6', [-1.2, .28, -.385], [1.44, 2.32, .012]); k.em([-1.2, 1.35, -.36], () => { k.bloco('#a8d0e0', [0, 0, 0], [1.3, .95, .01]); k.bloco('#e8d0a0', [0, .08, .02], [.8, .5, .02]); k.chapa('#b8553a', [[-.48, 0], [.48, 0], [0, .28]], [0, .58, .02], 0, .03); k.bloco('#7a4a30', [0, .08, .035], [.16, .3, .01]); k.esfera('#f8d040', [.48, .8, .02], .09, [1, 1, .2], 3); }); k.placa('Novo horário', [-1.2, .95, -.36], { w: 1.25, h: .28, fundo: '#f8f8f6', tinta: '#2a2430' }); k.placa('ver aviso', [-1.2, .55, -.36], { w: .95, h: .27, fundo: VERDE, tinta: '#fffaf0' }); elo(k, [-.7, .7, -.2], [1.15, 1.35, -.4], '#3fa08a', .5); k.placa('Aviso completo\n\nAberta às oito.\nSala de estudo: fechada.', [1.8, .8, -.5], { w: 1.7, h: 1.25, fundo: '#fffdf6', tinta: '#2a2430', pes: true }); k.pessoa([.3, 0, .7], { ...eu(1), rot: 2.8 }); celular(k, [.45, .62, .5], .14); k.pessoa([2.9, 0, .6], { ...eu(0), rot: -2 }); k.pessoa([-2.8, 0, .6], { ...eu(3), rot: 1.6 }); },
    },
    {
      trilho: 'A imagem', quando: 'Verificar', onde: 'Bancada de checagem', titulo: ['“Biblioteca', 'fecha hoje”'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A imagem grita “Biblioteca fecha hoje”. O link abre um aviso antigo, de manutenção numa única sala. As palavras até vieram do documento; a data e o recorte enganam. Confira autoria, data, fonte original e trecho completo antes de acreditar.',
      gancho: 'E se dez páginas disserem o mesmo?', camera: { ang: 5, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A manchete', em: [-1.6, 2.55, -.4], nota: 'Diz “hoje” e “biblioteca”: duas trocas de alcance.' }, { t: 'O documento', em: [1.6, 2.55, -.4], nota: 'Data antiga, uma sala só. A comparação revela o deslocamento.' }],
      cena: k => { k.placa('Biblioteca\nfecha HOJE', [-1.6, 1.1, -.6], { w: 1.8, h: 1, fundo: VERM, tinta: '#fffaf0', pes: true }); k.placa('Manutenção\nem uma sala\n(aviso antigo)', [1.6, 1.1, -.6], { w: 1.8, h: 1, fundo: '#f0e6cc', tinta: '#5a4a38', pes: true }); k.mesa([0, 0, .5], 1.8, .8, { h: .5, papeis: 2 }); monitor(k, .1, .52, .35, Math.PI); k.pessoa([0, 0, -.1], { ...eu(1), rot: 0 }); k.em([1.35, 1.55, .1], () => { k.com('metal', () => k.anel('#8a9298', [0, 0, 0], .26, .035, [0, 0, 0])); k.com('madeira', () => k.viga('#6a4630', [.18, -.2, 0], [.42, -.5, 0], .035)); }); k.pessoa([2, 0, .6], { ...eu(0), braco: 'alto', rot: -2.4 }); k.pessoa([-2.4, 0, .6], { ...eu(2), rot: 2.4 }); k.foco = { em: [0, 2.4, 1.4], forca: 15, cor: '#e8f0ff' }; },
    },
    {
      trilho: 'As cópias', quando: 'Compartilhe agora', onde: 'Rua à noite', titulo: ['Muitas repetições,', 'uma origem'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Várias páginas repetindo a mesma mensagem não são várias apurações: é uma origem copiada. “Compartilhe agora” tenta encurtar a verificação, mas pressa não prova falsidade. E conteúdo falso circula também sem má intenção; desinformação costuma supor a intenção de enganar.',
      gancho: 'E por que aquilo chegou até mim?', camera: { ang: -4, alt: 18, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A origem', em: [-2.7, 2.1, .4], nota: 'Procure a fonte primeira, não a quantidade de cópias.' }, { t: 'As cópias', em: [1.5, 2.35, .2], nota: 'Confirmação independente exige outra apuração.' }],
      cena: k => { k.pessoa([-2.7, 0, .4], { ...eu(0), rot: 1.2 }); celular(k, [-2.4, .75, .5], .16); for (let i = 0; i < 9; i++) { const x = -.6 + (i % 3) * 1.45, z = -.7 + Math.floor(i / 3) * .75; k.pessoa([x, 0, z], { ...eu(i + 1), rot: -.7 + (i % 3) * .3, esc: 1.35 }); k.bloco('#fff4e4', [x + .02, 1.05, z + .1], [.42, .26, .03]); k.bloco(VERM, [x + .02, 1.17, z + .12], [.32, .05, .01]); k.vivo(() => k.luzinha('#ff9060', [0, 0, 0], .045), (g, t) => { const f = (t * .3 + i * .11) % 1; g.position.set(-2.4 + (x + 2.4) * f, 1 + Math.sin(f * Math.PI) * .8, .5 + (z - .5) * f); }); } k.poste([3.4, 0, .4], 2.3); k.predio([-3.4, 0, -2.2], 2.8, { w: 1.3, d: .8, cor: '#5a6478' }); k.predio([3.2, 0, -2.4], 2.4, { w: 1.3, d: .8, cor: '#6a6070' }); },
    },
    {
      trilho: 'A bolha', quando: 'Seleção e reforço', onde: 'Dentro do feed', titulo: ['Só elogio', 'no meu feed'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Um perfil segue só páginas a favor de um projeto da escola. O feed repete elogios, e ele conclui: todo mundo concorda. Bolha é a falta de perspectivas diferentes; câmara de eco, a repetição que reforça. O algoritmo seleciona, e suas escolhas também.',
      gancho: 'E quem ficou do lado de fora?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Dentro', em: [-1.2, 3, .1], nota: 'O que ele vê foi selecionado: amostra, não comunidade.' }, { t: 'Fora', em: [2.4, 2.3, .3], nota: 'Outras posições existem, mas não chegaram ao feed.' }],
      cena: k => { k.pessoa([-1.2, 0, .3], { ...eu(0), rot: .3 }); celular(k, [-1, .68, .55], .16); for (let i = 0; i < 9; i++) { const a = i * .7; k.vivo(() => { k.bloco('#e4f4ec', [0, 0, 0], [.46, .3, .03]); k.bloco(VERDE, [0, .18, .02], [.32, .05, .01]); k.bloco(VERDE, [-.04, .08, .02], [.22, .05, .01]); }, (g, t) => { const b = a + t * .3; g.position.set(-1.2 + Math.cos(b) * 1.2, .55 + (i % 3) * .55, .2 + Math.sin(b) * .75); }); } for (let i = 0; i < 3; i++) k.com('metal', () => k.anel('#8ad0c8', [-1.2, 1.25, .15], 1.62, .022, [0, i * 1.047, 0])); k.com('metal', () => k.anel('#8ad0c8', [-1.2, 1.25, .15], 1.62, .022, [Math.PI / 2, 0, 0])); for (let i = 0; i < 4; i++) { const x = 1.4 + (i % 2) * 1.1, z = -.4 + Math.floor(i / 2) * 1; k.pessoa([x, 0, z], { ...eu(i + 2), rot: -1.1, braco: i % 2 ? 'alto' : undefined, esc: 1.45 }); k.bloco([VERM, OURO, AZUL, ROXO][i], [x, 1.12, z], [.46, .28, .04]); } },
    },
    {
      trilho: 'A saída', quando: 'Ler o conjunto', onde: 'Praça de leitura', titulo: ['Diversidade', 'com evidência'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: 'Separe três coisas: o que você viu, como aquilo foi selecionado e sobre quem você quer concluir. Buscar fontes diferentes abre a janela, mas não dispensa conferir evidências: nem toda afirmação se sustenta igual. Publicar ficou fácil; acesso e visibilidade ainda são desiguais.',
      gancho: '', camera: { ang: -5, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Comparar', em: [0, 2, .5], nota: 'Fontes com perspectivas diversas, lidas com o mesmo critério.' }, { t: 'Quem não publica', em: [2.9, 1.95, .3], nota: 'Diferenças de acesso e visibilidade continuam existindo.' }],
      cena: k => { praca(k, -1.2); k.com('madeira', () => { k.cilindro('#a87a50', [-.3, .52, .5], .85, .05, .85, 36); k.cilindro('#6a4630', [-.3, 0, .5], .2, .52, .08, 18); }); for (let i = 0; i < 5; i++) { const a = i * 1.257 + .6; const x = -.3 + Math.cos(a) * 1.4, z = .5 + Math.sin(a) * .85; k.pessoa([x, 0, z], { ...eu(i), sentada: true, rot: Math.atan2(-.3 - x, .5 - z), esc: 1.35 }); } k.livro([-.6, .57, .45], .26, VERM, .3); k.livro([.05, .57, .65], .26, AZUL, -.4); k.bloco('#f4eee0', [-.2, .57, .3], [.36, .015, .26], [0, .3, 0]); celular(k, [.25, .57, .35], .13); k.pessoa([2.9, 0, .3], { ...eu(6), rot: -1.2 }); },
    },
  ],
};
