import type { Kit } from '../cenario';
import type { Pessoa } from '../kit';
import { esteira, executivo, jaleco, operario, orbital, robo, torre } from '../pecas';
import { burgues, dama, escrivaninha, frade, pilha, vela } from '../pecasFil';
import { carteira, celular, forum, hoje, moto, ponteiros, ponto, posto, quadro, tear } from '../pecasSoc';
import type { Narrativa } from '../tipos';
import { gente, lida } from '../turma';

/* Clássicos e método, Estado, movimentos e as formas recentes de trabalho. */
const aldeao = (i: number): Partial<Pessoa> => ({ pele: ['#c98f66', '#e0b08a', '#b57a50'][i % 3], cor: '#b89a6a', calca: '#7a6244', saia: i % 2 ? '#8a7048' : undefined, chapeu: i % 2 ? 'lenco' : 'palha' });
/** Mapa de papel sobre a mesa. */
const papel = (k: Kit, x: number, y: number, z: number) => { k.com('pintura', () => { k.bloco('#e8dcb8', [x, y, z], [1.1, .012, .7]); k.esfera('#7a9a5a', [x - .2, y + .012, z], .16, [1.2, .06, .9], 3); k.esfera('#b8863a', [x + .22, y + .012, z + .08], .13, [1, .06, 1.2], 3); }); k.viga('#a8433a', [x - .2, y + .025, z], [x + .22, y + .025, z + .08], .008); };

export const movimentos: Narrativa = {
  id: 'summary-sociologia-movimentos-sociais-classicos-e-contemporaneos', nome: 'Movimentos Sociais', materia: 'sociologia',
  fecho: 'Encher a rua é um dia. Movimento é quem continua na segunda-feira: um nós, um adversário e um projeto que duram.',
  atos: [
    {
      trilho: 'Tarde ou anos', quando: 'O conceito', onde: 'Avenida e associação', titulo: ['Uma tarde na rua', 'ainda não é movimento'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Centenas protestam uma tarde contra a passagem e voltam para casa. Já a associação se reúne toda semana e acompanha o orçamento do transporte por anos. Só ela tem os três princípios de Alain Touraine: identidade, adversário e totalidade, o projeto de sociedade em disputa.',
      gancho: 'Por que causas se organiza?', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O protesto', em: [-2.4, 2.4, .2], nota: 'Pode ser o começo de um movimento, mas ainda não é um.' }, { t: 'A associação', em: [2.4, 2.1, .1], nota: 'Identidade, organização e projeto que atravessam os anos.' }],
      cena: k => { for (let i = 0; i < 15; i++) k.pessoa([-4 + (i % 5) * .75, 0, -.5 + Math.floor(i / 5) * .6], { ...hoje(i), mao: i % 4 === 1 ? 'cartaz' : undefined, braco: i % 3 === 0 ? 'alto' : undefined, andando: true, rot: .5, esc: 1.08 }); k.parede('#dfe8ec', [.3, 0, -.4], [.05, 1.2, 1.8]); k.casa([2.6, 0, -2], { esc: 1.2, parede: '#efd8a8' }); k.mesa([2.4, 0, .2], 1.9, .8, { h: .46, papeis: 6 }); for (let i = 0; i < 6; i++) k.pessoa([1.6 + (i % 3) * .78, 0, i < 3 ? -.45 : .9], { ...hoje(i + 3), rot: i < 3 ? 0 : Math.PI, esc: 1.1 }); },
    },
    {
      trilho: 'Salário', quando: 'Clássicos', onde: 'Portão da fábrica', titulo: ['Param as máquinas,', 'param o lucro'], luz: 'inverno', chao: 'cidade', fundo: 'fabricas', som: ['multidao', 'sino'],
      texto: 'Os clássicos, sobretudo operários, giram em torno de trabalho e salário: base de classe, sindicato, partido, greve. No Brasil, a greve geral de 1917 e, no fim dos anos 1970, o novo sindicalismo do ABC. O objetivo é a transformação econômica.',
      gancho: 'E quando a causa não é salário?', camera: { ang: -6, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A greve', em: [-1.4, 2.2, .4], nota: 'Uma classe definida pela produção usa sua força: parar o trabalho.' }, { t: 'O sindicato', em: [2.3, 2.5, -.2], nota: 'Forma típica de organização dos movimentos clássicos.' }],
      cena: k => { k.fabrica([-1.2, 0, -2.4], { chamines: 3, esc: 1.2, fumaca: false }); for (let i = 0; i < 18; i++) k.pessoa([-4 + (i % 9) * .62, 0, .1 + Math.floor(i / 9) * .65], { ...operario(i), saia: undefined, chapeu: i % 2 ? 'boina' : undefined, mao: i % 6 === 2 ? 'bandeira' : undefined, corMao: '#b8332a', braco: i % 4 === 0 ? 'alto' : undefined, rot: .5, esc: 1.12 }); k.palanque([2.5, 0, -.5], 1.4, '#8a6240'); k.pessoa([2.5, .42, -.55], { ...operario(1), chapeu: 'boina', braco: 'alto', rot: -.3, esc: 1.3 }); k.placa('GREVE', [2.5, 1.6, -1.2], { w: 1.4, h: .45, fundo: '#efe0b8', tinta: '#a82a24' }); },
    },
    {
      trilho: 'Identidade', quando: 'Desde os anos 1960', onde: 'Uma praça', titulo: ['Rendas diferentes,', 'a mesma árvore'], luz: 'dia', chao: 'grama', fundo: 'metropole', som: ['multidao', 'passaros'], limpo: [0, .5, 4, 1],
      texto: 'Vizinhos de bairros e rendas diferentes defendem a praça. Os novos movimentos juntam identidade, reconhecimento e qualidade de vida: feminismo, movimento negro, LGBTQIA+, ambientalismo. A diferença é de tipo, não de data: sindicatos seguem ativos.',
      gancho: 'E no Brasil de hoje?', camera: { ang: 0, alt: 20, dist: 12.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A praça', em: [0, 3, -.3], nota: 'Causa que atravessa classes: qualidade de vida e uso da cidade.' }, { t: 'Muitas pautas', em: [2.9, 2.2, .4], nota: 'Reconhecimento e cultura entram na política do cotidiano.' }],
      cena: k => { k.arvore([0, 0, -.5], 2.1); for (let i = 0; i < 12; i++) { const a = Math.PI * (.0 + i / 11); k.pessoa([Math.cos(a) * 2.6, 0, -.3 + Math.sin(a) * 1.15], { ...(i % 4 === 2 ? executivo(i) : hoje(i)), braco: i % 2 ? 'alto' : undefined, rot: -a + Math.PI / 2 + Math.PI * 0, esc: 1.12 }); } k.em([3.4, 0, -1.5], () => { k.com('metal', () => { k.bloco('#e8b83a', [0, .3, 0], [1.3, .55, .7]); k.bloco('#d8a82a', [-.25, .85, 0], [.6, .55, .6]); k.viga('#e8b83a', [.6, .6, 0], [1.15, 1.25, 0], .06); k.viga('#e8b83a', [1.15, 1.25, 0], [1.4, .5, 0], .05); k.bloco('#6a6f74', [1.4, .25, 0], [.35, .3, .5]); for (const z of [-.36, .36]) k.bloco('#2a2c30', [0, 0, z], [1.4, .32, .2]); }); }, Math.PI); for (let i = 0; i < 9; i++) k.com('pano', () => k.bloco(['#e85a5a', '#f0a03a', '#f0d84a', '#5ab86a', '#4a90d8', '#8a5ac0'][i % 6], [-3.7 + i * .16, 1.2, -.9], [.16, .6, .02])); for (const x of [-3.8, -2.35]) k.viga('#8a6240', [x, 0, -.9], [x, 1.85, -.9], .025); },
    },
    {
      trilho: 'Terra e rede', quando: '1984 a 2013', onde: 'Acampamento e avenida', titulo: ['Vinte centavos', 'e depois tudo'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O MST, de 1984, luta pela terra; indígenas e quilombolas, por território. Em Junho de 2013, o protesto começa por vinte centavos e, em uma semana, junta saúde, corrupção e educação, sem líder. A rede dá alcance rápido, mas ninguém fala pelo conjunto na hora de negociar.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Pela terra', em: [-2.7, 2, .2], nota: 'Organização estável, demanda definida e longa duração.' }, { t: 'Em rede', em: [2.2, 2.6, .1], nota: 'Muitas pautas ao mesmo tempo, formato pouco centralizado.' }],
      cena: k => { k.com('terra', () => k.esfera('#8a5a3a', [-2.9, -.03, 0], 1.6, [1, .04, .9], 4)); for (let i = 0; i < 3; i++) k.tenda([-3.8 + i * .95, 0, -1.2 + (i % 2) * .2], .85, '#23262a', .2); k.fogo([-2.7, 0, .3], .4); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .3; k.pessoa([-2.7 + Math.cos(a) * 1.05, 0, .35 + Math.sin(a) * .65], { ...lida(i), mao: i === 1 ? 'enxada' : undefined, rot: -a - Math.PI / 2, esc: 1.1 }); } const p = ['SAÚDE', '20 CENTAVOS', 'EDUCAÇÃO']; for (let i = 0; i < 15; i++) k.pessoa([.3 + (i % 5) * .8, 0, -.6 + Math.floor(i / 5) * .62], { ...hoje(i), braco: i % 2 ? 'alto' : undefined, andando: true, rot: .2, esc: 1.08 }); p.forEach((t, i) => k.placa(t, [.55 + i * 1.18, 1.15 + (i % 2) * .3, -1], { w: 1.1, h: .32, fundo: '#fbf6ea' })); k.foco = { em: [2, 2.6, 1], forca: 16, cor: '#ffe2b0' }; },
    },
  ],
};

export const multicultural: Narrativa = {
  id: 'summary-sociologia-multiculturalismo-e-relativismo-cultural', nome: 'Multiculturalismo e Relativismo', materia: 'sociologia',
  fecho: 'Compreender não é calar, e celebrar não é repartir. Reconhecer o outro muda quem conta a história e quem se senta à mesa.',
  atos: [
    {
      trilho: 'Perguntar antes', quando: 'Relativismo', onde: 'Uma cerimônia', titulo: ['Primeiro a pergunta,', 'depois o juízo'], luz: 'tarde', chao: 'areia', fundo: 'floresta', som: ['tambor', 'mata'],
      texto: 'A pesquisadora chega à cerimônia e, em vez de classificar, pergunta: quais são as regras, quem participa, o que significa? É o relativismo metodológico: suspender o juízo para compreender a lógica interna. É uma ferramenta contra o etnocentrismo.',
      gancho: 'Então nada pode ser criticado?', camera: { ang: -6, alt: 21, dist: 12.6, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A pesquisadora', em: [2.3, 2.1, .4], nota: 'Investiga sentidos, relações e condições históricas.' }, { t: 'A cerimônia', em: [-1.2, 2.1, .1], nota: 'Tem regras próprias, explicadas por quem participa.' }],
      cena: k => { k.fogo([-1.2, 0, .1], .45); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; k.pessoa([-1.2 + Math.cos(a) * 1.75, 0, .2 + Math.sin(a) * .95], { pele: ['#a8683f', '#8a5230', '#b57a50'][i % 3], cor: ['#c9703a', '#d8a24a', '#8a3a34'][i % 3], calca: '#6a4a34', saia: i % 2 ? '#8a5a3a' : undefined, cabelo: 'longo', chapeu: i % 3 === 0 ? 'cocar' : undefined, braco: i % 3 === 1 ? 'alto' : undefined, descalco: true, rot: -a - Math.PI / 2, esc: 1.12 }); } k.pessoa([2.2, 0, .5], { ...hoje(1), cor: '#e8dcc0', mao: 'livro', corMao: '#7a5236', rot: -1, esc: 1.32 }); k.pessoa([1.55, 0, -.1], { pele: '#a8683f', cor: '#d8a24a', calca: '#6a4a34', cabelo: 'longo', chapeu: 'cocar', descalco: true, braco: 'alto', rot: 1.1, esc: 1.25 }); k.em([-3.3, 0, -2], () => k.oca([0, 0, 0], 1.3)); k.em([.3, 0, -2.3], () => k.oca([0, 0, 0], 1.3)); },
    },
    {
      trilho: 'Voz de dentro', quando: 'O limite', onde: 'A mesma aldeia', titulo: ['Tradição explica.', 'Não encerra a conversa'], luz: 'noite', chao: 'areia', fundo: 'floresta', som: ['grilos', 'fogo'],
      texto: 'Compreender não é abdicar de avaliar. O relativismo moral radical diria que nenhum juízo entre culturas é possível, e com isso dificulta defender direitos. A saída é ouvir também quem contesta por dentro: nenhum grupo é um bloco, e tradição não silencia o dano.',
      gancho: 'E dentro de um mesmo país?', camera: { ang: 0, alt: 20, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Quem contesta', em: [.2, 2.3, 0], nota: 'Há conflito e debate dentro de qualquer grupo.' }, { t: 'Quem mantém', em: [-2.4, 2, .3], nota: 'O costume tem razões, que precisam ser compreendidas e discutidas.' }],
      cena: k => { k.fogo([0, 0, .75], .4); k.pessoa([.2, 0, -.1], { pele: '#a8683f', cor: '#d8a24a', saia: '#8a5a3a', cabelo: 'longo', descalco: true, braco: 'alto', rot: 0, esc: 1.42 }); for (let i = 0; i < 4; i++) k.pessoa([-3.2 + i * .72, 0, .2 + Math.abs(i - 1.5) * .15], { pele: '#96603a', cor: '#8a3a34', calca: '#6a4a34', cabelo: 'longo', chapeu: 'cocar', descalco: true, sentada: i % 2 === 0, rot: 1.2, esc: 1.15 }); for (let i = 0; i < 4; i++) k.pessoa([1.4 + i * .68, 0, .2 + (i % 2) * .4], { pele: '#b57a50', cor: ['#c9703a', '#5a8a7a'][i % 2], saia: '#7a4a3a', cabelo: 'longo', descalco: true, rot: -1.2, esc: i === 2 ? .85 : 1.12 }); k.em([-2.4, 0, -2], () => k.oca([0, 0, 0], 1.3)); k.em([2.4, 0, -2.1], () => k.oca([0, 0, 0], 1.3)); },
    },
    {
      trilho: 'Um só enredo', quando: 'Multiculturalismo', onde: 'Escola', titulo: ['Todos na sala,', 'uma só história no quadro'], luz: 'dia', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'A escola recebe alunos de muitas origens e ensina uma única trajetória como se fosse a de todos. Há diversidade, falta reconhecimento. Multiculturalismo são políticas que reconhecem a pluralidade no mesmo Estado: línguas, memórias, currículos, direitos.',
      gancho: 'O que mudou no Brasil?', camera: { ang: 0, alt: 24, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O currículo', em: [0, 2.7, -1.2], nota: 'Uma única experiência apresentada como a história de todos.' }, { t: 'A turma', em: [-2.2, 1.8, .3], nota: 'Presença de diversidade não garante reconhecimento.' }],
      cena: k => { quadro(k, 0, -1.7, 4, 0); k.em([0, .75, -1.6], () => { k.em([-.9, .15, 0], () => k.caravela(), 0, .28); k.com('pintura', () => { k.bloco('#e8dcb8', [.8, .1, 0], [1, .65, .03]); k.bloco('#8a6240', [.8, .06, -.01], [1.1, .74, .02]); }); k.esfera('#e0b08a', [.8, .52, .02], .11, [.85, 1.1, .2], 3); k.bloco('#6a2f34', [.8, .14, .02], [.34, .27, .02]); }); k.pessoa([-2.4, 0, -1.1], { ...executivo(0), mao: 'livro', rot: .4, esc: 1.25 }); for (let i = 0; i < 5; i++) for (let f = 0; f < 2; f++) carteira(k, -2.7 + i * 1.35, -.15 + f * .95, { ...gente(i * 2 + f), chapeu: undefined }); },
    },
    {
      trilho: 'Duas leis', quando: '2003 e 2008', onde: 'A sala reescrita', titulo: ['Não é um dia no ano,', 'é o ano inteiro'], luz: 'tarde', chao: 'pedra', fundo: 'moderno', som: ['multidao', 'tambor'],
      texto: 'A Lei 10.639, de 2003, torna obrigatório o ensino de história e cultura afro-brasileira e africana. A 11.645, de 2008, inclui a indígena. Não é uma festa anual, é currículo. Cotas e território são outras políticas: atacam acesso e condições materiais.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 12.6, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Novos sujeitos', em: [-1.3, 2.3, -.3], nota: 'Trajetórias, conhecimentos e conflitos entram no currículo.' }, { t: 'O acesso', em: [2.9, 2, .3], nota: 'Cotas enfrentam barreiras de entrada, e não são celebração.' }],
      cena: k => { quadro(k, -1.2, -1.7, 4, 5); k.pessoa([-1.3, 0, -.9], { ...gente(1), pele: '#5a3a28', cor: '#c98a2e', cabelo: 'longo', chapeu: undefined, mao: 'livro', braco: 'alto', rot: 0, esc: 1.38 }); k.pessoa([-2.5, 0, -.8], { pele: '#a8683f', cor: '#c9503a', calca: '#5a4634', cabelo: 'longo', chapeu: 'cocar', rot: .3, esc: 1.32 }); for (let i = 0; i < 9; i++) { const a = Math.PI * (.05 + .9 * i / 8); k.pessoa([-1.6 + Math.cos(a) * 2.05, 0, -.1 + Math.sin(a) * 1], { ...gente(i), chapeu: undefined, sentada: true, rot: -a - Math.PI / 2, esc: 1 }); } k.com('madeira', () => { k.bloco('#7a5236', [2.8, 0, -1], [1.7, .06, .4]); for (let j = 1; j < 4; j++) k.bloco('#7a5236', [2.8, j * .48, -1], [1.7, .05, .4]); for (const s of [-1, 1]) k.bloco('#6a4630', [2.8 + s * .85, 0, -1], [.06, 1.5, .4]); }); for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) k.com('pano', () => k.bloco(['#a8433a', '#3f6c94', '#c98a2e', '#5b8a5c', '#7a5aa0'][(i * 2 + j) % 5], [2.15 + i * .18, .06 + j * .48, -.95], [.13, .34 + (i % 3) * .04, .26])); for (let i = 0; i < 2; i++) k.pessoa([2.4 + i * .8, 0, .35], { ...gente(i * 3 + 1), chapeu: undefined, mao: 'livro', rot: i ? -.6 : .6, esc: 1.2 }); },
    },
  ],
};

export const contexto: Narrativa = {
  id: 'summary-sociologia-o-contexto-historico-do-surgimento-da-sociologia', nome: 'Surgimento da Sociologia', materia: 'sociologia',
  fecho: 'A sociologia nasce quando a sociedade deixa de parecer óbvia. Uma fábrica, três perguntas: o que une, quem lucra, que sentido tem.',
  atos: [
    {
      trilho: 'Duas revoluções', quando: 'Séculos XVIII e XIX', onde: 'Praça e fábrica', titulo: ['Nem o rei nem a roça', 'explicavam mais o mundo'], luz: 'tarde', chao: 'pedra', fundo: 'casario', som: ['multidao', 'maquinas'],
      texto: 'A Revolução Francesa contesta privilégios e o poder fundado na tradição. A Industrial junta trabalho assalariado, fábrica e cidade, produzindo riqueza e pobreza no mesmo processo. A própria ordem social vira problema a investigar.',
      gancho: 'O que muda numa cidade só?', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Política', em: [-2.4, 2.4, .2], nota: 'Direitos e soberania popular entram em debate.' }, { t: 'Economia', em: [2.4, 2.6, -.7], nota: 'Trabalho assalariado e concentração fabril mudam os vínculos.' }],
      cena: k => { for (let i = 0; i < 10; i++) k.pessoa([-4 + (i % 5) * .72, 0, -.1 + Math.floor(i / 5) * .7], { pele: ['#e0b08a', '#c98f66'][i % 2], cor: ['#3f5a8a', '#a8433a', '#e8dcc4', '#6a5a48'][i % 4], calca: '#d8ccb0', saia: i % 4 === 2 ? '#8a5a4a' : undefined, chapeu: i % 4 === 2 ? 'lenco' : i % 3 === 0 ? 'tricornio' : undefined, mao: i % 5 === 1 ? 'bandeira' : undefined, corMao: '#3f5a8a', braco: i % 3 === 1 ? 'alto' : undefined, rot: .4, esc: 1.12 }); k.fabrica([2.4, 0, -1.9], { chamines: 3, esc: 1.05 }); for (let i = 0; i < 6; i++) k.pessoa([.9 + i * .58, 0, .3 + (i % 2) * .45], { ...operario(i), chapeu: i % 2 ? 'boina' : undefined, andando: true, rot: 2.6, esc: i === 3 ? .78 : 1.1 }); },
    },
    {
      trilho: 'A cidade muda', quando: 'Chega a fábrica', onde: 'Bairro operário', titulo: ['O costume já não', 'explicava a rua'], luz: 'inverno', chao: 'cidade', fundo: 'fabricas', som: ['maquinas', 'trem'],
      texto: 'Imagine a cidade que recebe uma fábrica. Jornadas, moradias, conflitos: nada disso se explica só pelos costumes do lugar. Para entender como instituições e relações organizam a mudança, é preciso criar conceitos e reunir evidências. E isso é outro ofício.',
      gancho: 'Quem deu nome a esse ofício?', camera: { ang: -6, alt: 22, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'As moradias', em: [-2.7, 2.2, -.8], nota: 'Vínculos de vizinhança se refazem em casas coladas umas às outras.' }, { t: 'A jornada', em: [2.2, 2.2, .3], nota: 'O relógio da fábrica passa a organizar o dia do bairro.' }],
      cena: k => { for (let i = 0; i < 4; i++) k.em([-4 + i * 1, 0, -1.4], () => { k.com('tijolo', () => k.bloco(['#9a5a42', '#8a5040', '#a0624a'][i % 3], [0, 0, 0], [.98, 1.35, .9])); k.telhado('#4a4244', [0, 1.35, 0], 1, .42, .95); k.com('madeira', () => k.bloco('#3a2a20', [-.22, 0, .46], [.26, .68, .03])); k.bloco('#d8b870', [.2, .3, .46], [.26, .32, .02]); k.bloco('#d8b870', [0, .9, .46], [.26, .28, .02]); }); k.com('tijolo', () => k.bloco('#7a4a3a', [2.3, 0, -1.5], [1, 2.2, .9])); ponteiros(k, 2.3, 1.7, -1.02, .32, 6); k.fabrica([4.1, 0, -2.6], { chamines: 2, esc: .8 }); for (let i = 0; i < 9; i++) k.pessoa([-3.4 + i * .82, 0, .3 + (i % 3) * .32], { ...operario(i), chapeu: i % 2 ? 'boina' : undefined, andando: true, rot: 1.4, esc: i % 4 === 3 ? .78 : 1.12 }); k.lampiao([.6, 0, -.7]); },
    },
    {
      trilho: 'Comte', quando: 'Lei dos três estados', onde: 'Três tempos do saber', titulo: ['Deuses, essências,', 'observação'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['sino', 'vento'],
      texto: 'Auguste Comte adota o nome sociologia e quer estudá-la com método, para conciliar ordem e progresso. Sua lei dos três estados vai do teológico ao metafísico e ao positivo. É uma tese sobre o conhecimento, e não licença para chamar algum povo de inferior.',
      gancho: 'E depois dele?', camera: { ang: 0, alt: 20, dist: 14.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Teológico', em: [-3, 2.3, .1], nota: 'Explica os fenômenos pela ação de agentes divinos.' }, { t: 'Metafísico', em: [0, 2.3, .1], nota: 'Explica os fenômenos por entidades abstratas.' }, { t: 'Positivo', em: [3, 2.3, .1], nota: 'Busca relações observáveis entre os fenômenos.' }],
      cena: k => { for (let i = 0; i < 3; i++) k.com('marmore', () => k.cilindro('#e4dcc8', [-3 + i * 3, 0, -.1], 1.15, .12 + i * .1, 1.1, 44)); k.altar([-3, .12, -.6], .75, { pano: '#8a2f34' }); k.pessoa([-3, .12, .2], { ...frade(0), braco: 'alto', rot: Math.PI, esc: 1.25 }); k.pessoa([0, .22, .1], { ...burgues(2), chapeu: undefined, cor: '#3a4a5a', mao: 'livro', braco: 'alto', rot: 0, esc: 1.3 }); k.vivo(() => { k.com('vidro', () => k.esfera('#b8d0ea', [0, 0, 0], .2, [1, 1, 1], 1)); }, (g, t) => { g.position.set(.55, 1.45 + Math.sin(t) * .05, .1); g.rotation.y = t * .5; }); k.mesa([3, .32, .35], 1.1, .5, { h: .44, papeis: 2 }); k.pessoa([3, .32, -.2], { ...burgues(0), chapeu: undefined, rot: 0, esc: 1.25 }); k.com('metal', () => { k.cilindro('#3a3632', [3.3, .79, .35], .08, .02, .08, 20); k.viga('#c9a24a', [3.36, .8, .35], [3.36, 1.02, .35], .016); k.viga('#c9a24a', [3.24, .88, .35], [3.36, 1.05, .35], .032); }); k.seta('#c9a24a', [-1.75, .5, .3], [-1.25, .5, .3], .035); k.seta('#c9a24a', [1.25, .5, .3], [1.75, .5, .3], .035); },
    },
    {
      trilho: 'Uma greve', quando: 'Três clássicos', onde: 'A mesma fábrica', titulo: ['Três pessoas olham.', 'Nenhuma vê o mesmo'], luz: 'tarde', chao: 'cidade', fundo: 'fabricas', som: ['multidao'],
      texto: 'Diante da mesma greve, Durkheim pergunta que normas coletivas unem o grupo. Marx pergunta quem possui os meios e quem se apropria do excedente. Weber pergunta que sentido cada participante dá ao que faz. Não são opiniões trocáveis: cada um constrói seus conceitos.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Durkheim', em: [-3, 2.1, .6], nota: 'Fatos sociais: normas e instituições que exercem coerção e coesão.' }, { t: 'Marx', em: [0, 2.7, .1], nota: 'Relações de produção, excedente e conflito de classes.' }, { t: 'Weber', em: [3, 2.1, .6], nota: 'Ação social: conduta com sentido, orientada pelos outros.' }],
      cena: k => { k.fabrica([0, 0, -2.6], { chamines: 3, esc: 1.15, fumaca: false }); for (let i = 0; i < 11; i++) k.pessoa([-2.5 + i * .5, 0, -.75 + (i % 2) * .35], { ...operario(i), chapeu: i % 2 ? 'boina' : undefined, braco: i % 3 === 0 ? 'alto' : undefined, mao: i % 5 === 2 ? 'cartaz' : undefined, rot: 0, esc: 1.05 }); for (let i = 0; i < 3; i++) k.pessoa([-3 + i * 3, 0, .9 - (i === 1 ? .1 : 0)], { pele: '#e0b08a', cor: ['#3a4250', '#4a3a34', '#3f4a42'][i], calca: '#2a2c32', barba: true, cabelo: i === 1 ? 'longo' : undefined, mao: 'livro', corMao: ['#7a2b33', '#a8332a', '#2f5a4a'][i], rot: [2.4, Math.PI, -2.4][i], esc: 1.4 }); },
    },
  ],
};

export const estadoNacao: Narrativa = {
  id: 'summary-sociologia-o-estado-nacao-na-era-global', nome: 'O Estado-Nação na Era Global', materia: 'sociologia',
  fecho: 'Nem extinto nem onipotente. Cada problema pede uma escala: há crise que o país resolve e há vírus que não lê placa de fronteira.',
  atos: [
    {
      trilho: 'Mãos atadas', quando: 'Soberania', onde: 'Gabinete', titulo: ['A caneta é nossa,', 'a pressa é deles'], luz: 'inverno', chao: 'cidade', fundo: 'palacio', som: ['vento'],
      texto: 'O país quer baixar os juros para criar empregos. Investidores ameaçam tirar o capital em horas, e o acordo com o FMI exige cortes. A decisão continua nacional, o leque encolheu. Soberania relativizada não é soberania extinta: decide-se, sob custos que não se controlam.',
      gancho: 'Então o Estado acabou?', camera: { ang: 0, alt: 20, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O governo', em: [0, 2.2, -.4], nota: 'Decide formalmente, entre opções cada vez mais caras.' }, { t: 'O mercado', em: [-2.7, 2.1, .3], nota: 'Capital que pode sair do país em poucas horas.' }, { t: 'O acordo', em: [2.7, 2.1, .3], nota: 'Organismo multilateral que condiciona o gasto público.' }],
      cena: k => { k.mesa([0, 0, .1], 2, .85, { h: .5, papeis: 5 }); k.trono([0, 0, -.75], 0, .75, '#5a3a24'); k.pessoa([0, 0, -.4], { ...executivo(1), rot: 0, esc: 1.32 }); for (let i = 0; i < 2; i++) { k.pessoa([-2.9 + i * .75, 0, .4], { ...executivo(i), saia: undefined, mao: 'mala', corMao: '#4a3426', braco: i ? 'alto' : undefined, rot: 1.2, esc: 1.25 }); k.pessoa([2.2 + i * .75, 0, .4], { ...executivo(i + 2), mao: 'livro', corMao: '#f4ecdc', rot: -1.2, esc: 1.25 }); } for (let i = 0; i < 3; i++) k.moedas([-3.7 + i * .3, 0, .95], 14 - i * 4, '#d9ae42', .13); for (const s of [-1, 1]) k.haste([s * 1.3, 0, -1.1], ['#3f7a5a', '#e8c84a'], 2, .55); k.foco = { em: [0, 2.6, .8], forca: 14, cor: '#ffe6c0' }; },
    },
    {
      trilho: 'Socorro', quando: '2008 e 2020', onde: 'Banco e fila', titulo: ['“Menos Estado!”', 'Até faltar crédito'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'A empresa que pedia menos Estado pede socorro quando o crédito some. Em 2008, governos salvaram bancos com dinheiro público. Na covid, fecharam fronteiras, compraram vacinas e pagaram auxílio a dezenas de milhões no Brasil. Perder autonomia não é perder função.',
      gancho: 'E como as pessoas reagem?', camera: { ang: -6, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O socorro', em: [-2.2, 2.7, -.6], nota: 'O mercado critica a regra e recorre ao Estado na crise.' }, { t: 'O auxílio', em: [2.4, 2.1, .2], nota: 'Moeda, tributo, vacina e renda: funções que seguem estatais.' }],
      cena: k => { forum(k, -2.2, -1.5, 3); k.placa('BANCO', [-2.2, 1.36, -.6], { w: 1.1, h: .26, pes: false }); k.pessoa([-2.8, 0, .4], { ...executivo(0), braco: 'alto', rot: .9, esc: 1.25 }); k.pessoa([-1.6, 0, .4], { ...executivo(2), mao: 'saco', corMao: '#d9ae42', rot: -.9, esc: 1.25 }); k.moedas([-2.2, 0, .75], 9, '#d9ae42', .14); k.com('madeira', () => { k.bloco('#e8e4da', [2.4, 0, -.7], [2.4, .52, .5]); k.bloco('#3f7a5a', [2.4, .52, -.7], [2.5, .05, .56]); }); k.placa('AUXÍLIO', [2.4, 1.45, -1.3], { w: 1.4, h: .36 }); k.pessoa([1.9, 0, -1.2], { ...hoje(1), rot: 0, esc: 1.18 }); k.pessoa([2.9, 0, -1.2], { ...jaleco(1), rot: 0, esc: 1.18 }); for (let i = 0; i < 6; i++) k.pessoa([.7 + i * .58, 0, .4 + (i % 2) * .4], { ...hoje(i + 2), rot: 2.8, esc: i === 3 ? .78 : 1.12 }); },
    },
    {
      trilho: 'Retomar', quando: 'Brexit, 2016', onde: 'Canal da Mancha', titulo: ['Milhões que nunca se viram', 'e se dizem “nós”'], luz: 'inverno', chao: 'mar', fundo: 'costa', som: ['mar', 'multidao'],
      texto: '“Retomar o controle”: com esse lema, o referendo de 2016 aprova a saída britânica da União Europeia. Benedict Anderson chama a nação de comunidade imaginada: um vínculo entre milhões que nunca se conhecerão, mobilizado quando a insegurança cresce.',
      gancho: 'Fechar a porta resolve?', camera: { ang: 0, alt: 20, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: '“Nós”', em: [-2.2, 2.2, .3], nota: 'Nação: vínculo construído, forte o bastante para decidir votos.' }, { t: 'O bloco', em: [2.8, 2.2, 0], nota: 'Protecionismo e migração restrita respondem à perda de controle.' }],
      cena: k => { k.com('calcada', () => { k.bloco('#b8b0a0', [-2.3, 0, .1], [3.9, .22, 2.4]); k.bloco('#a8a294', [3, 0, .1], [2.5, .22, 2.4]); }); k.mesa([-2.9, .22, -.3], 1, .6, { h: .44 }); k.urna([-2.9, .68, -.3], .45); for (let i = 0; i < 9; i++) k.pessoa([-3.8 + (i % 5) * .72, .22, .35 + Math.floor(i / 5) * .5], { ...hoje(i), mao: i % 4 === 1 ? 'bandeira' : undefined, corMao: '#2f4a8a', braco: i % 3 === 2 ? 'alto' : undefined, rot: .3, esc: 1.12 }); for (let i = 0; i < 4; i++) k.pessoa([2.3 + (i % 2) * .8, .22, .1 + Math.floor(i / 2) * .6], { ...executivo(i), rot: -1.2, esc: 1.14 }); for (let i = 0; i < 2; i++) k.haste([2.6 + i * .9, .22, -.7], [['#2f4a9a', '#e8c84a'], ['#f4f0e6', '#a8433a']][i], 1.9, .55); k.em([.7, .05, -1.8], () => k.vapor(), .3, .6); },
    },
    {
      trilho: 'Três continentes', quando: 'Covid e clima', onde: 'O planeta', titulo: ['A fronteira fecha,', 'o insumo vem de fora'], luz: 'espaco', chao: 'espaco', fundo: 'nada', som: ['vento'],
      texto: 'O país fecha a fronteira para conter o vírus, mas a vacina depende de insumos de outros três continentes. A resposta nacional é necessária e insuficiente. O Acordo de Paris, de 2015, tenta o equilíbrio: metas definidas por cada país, para um problema de todos.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Interdependência', em: [0, 3.2, 0], nota: 'Clima, pandemia e dados atravessam qualquer fronteira.' }, { t: 'O insumo', em: [2.8, 2.1, .4], nota: 'A produção da vacina depende de fornecedores de três continentes.' }],
      cena: k => { k.terra([0, 1.35, 0], 1.45); for (let i = 0; i < 3; i++) { const a = i * 2.1; k.fluxo(['#7fe0ff', '#ffd070', '#9affb0'][i], Array.from({ length: 9 }, (_, j) => { const b = j / 8 * Math.PI * 2 + a; return [Math.cos(b) * 2, 1.35 + Math.sin(b) * (.5 + i * .35) * (i % 2 ? 1 : -1), Math.sin(b) * 1.7] as [number, number, number]; }), { n: 8, r: .05, laco: 9, brilho: true }); } k.vivo(() => { k.com('vidro', () => k.cilindro('#cfe8f4', [0, 0, 0], .16, .5, .16, 26)); k.com('metal', () => k.cilindro('#a8b0b8', [0, .5, 0], .11, .1, .11, 24)); k.cilindro('#5ac0a0', [0, .08, 0], .165, .22, .165, 26); }, (g, t) => { g.position.set(2.8, 1 + Math.sin(t * .7) * .08, .5); g.rotation.z = .2; }); k.vivo(() => orbital(k, .55), (g, t) => { g.position.set(-2.9, 2.1 + Math.sin(t * .5) * .1, -.4); g.rotation.y = t * .2; }); },
    },
  ],
};

export const fatoSocial: Narrativa = {
  id: 'summary-sociologia-o-que-e-o-fato-social', nome: 'O que é o Fato Social', materia: 'sociologia',
  fecho: 'Exterior, coercitivo e geral. Esqueça a regra por um dia e ela aparece: na advertência, na multa ou no riso dos outros.',
  atos: [
    {
      trilho: 'O uniforme', quando: 'Durkheim, 1895', onde: 'Portão da escola', titulo: ['Lia esqueceu o uniforme.', 'A regra não esqueceu Lia'], luz: 'dia', chao: 'pedra', fundo: 'bairro', som: ['multidao'],
      texto: 'O uniforme já existia antes de Lia chegar: exterioridade. Ela veio sem ele e levou advertência: coercitividade. Todos os alunos usam: generalidade. Os três traços juntos fazem o fato social, como a língua, a moeda, a moda, as leis.',
      gancho: 'Todo costume é fato social?', camera: { ang: 0, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Lia', em: [.3, 1.9, .5], nota: 'Sem o uniforme, sente a força da regra que já estava ali.' }, { t: 'Generalidade', em: [-2.5, 1.8, .3], nota: 'Todos os alunos usam o uniforme: é comum ao grupo.' }, { t: 'Coerção', em: [2, 2.3, .1], nota: 'A advertência é uma sanção formal pela transgressão.' }],
      cena: k => { k.em([0, 0, -1.7], () => { k.com('reboco', () => k.bloco('#f0dcae', [0, 0, 0], [6.6, 1.8, .9])); k.telhado('#a8543c', [0, 1.8, 0], 6.8, .55, 1); for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) k.bloco('#a8d0e0', [-2.75 + i * 1.1, .7, .46], [.7, .65, .02]); k.com('madeira', () => k.bloco('#4a7a9a', [0, 0, .46], [1.2, 1.2, .04])); }); k.placa('ESCOLA', [0, 1.42, -1.2], { w: 1.2, h: .28, pes: false }); for (let i = 0; i < 8; i++) k.pessoa([-3.8 + (i % 4) * .75, 0, .1 + Math.floor(i / 4) * .65], { ...hoje(i), cor: '#f4f4f0', saia: i % 2 ? '#2f4a7a' : undefined, calca: '#2f4a7a', rot: .5, esc: .98 }); k.pessoa([.3, 0, .55], { pele: '#a06c48', cor: '#e8503a', calca: '#5a6a8a', cabelo: 'longo', rot: .8, esc: 1.08 }); k.pessoa([1.7, 0, .3], { ...executivo(1), mao: 'livro', corMao: '#f4ecdc', braco: 'alto', rot: -1, esc: 1.35 }); for (let i = 0; i < 2; i++) k.pessoa([2.9 + i * .7, 0, .5], { ...hoje(i + 1), cor: '#f4f4f0', saia: undefined, calca: '#2f4a7a', rot: -1, esc: .98 }); },
    },
    {
      trilho: 'O boné azul', quando: 'O contraexemplo', onde: 'Rua do bairro', titulo: ['Hábito de um,', 'regra de todos'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Se só Lia usa um boné azul às sextas, sem regra nem sanção, é hábito individual. Já entrar numa cerimônia com a roupa errada rende olhares e riso: sanção difusa, sem papel nem carimbo. Para classificar, confira os três traços, e não só se é comum.',
      gancho: 'Como estudar o que não se vê?', camera: { ang: -6, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Hábito individual', em: [-2.6, 2, .4], nota: 'Sem regra nem sanção: ninguém cobra o boné das sextas.' }, { t: 'Sanção difusa', em: [2, 2.1, .3], nota: 'Riso e reprovação também obrigam, mesmo sem punição oficial.' }],
      cena: k => { k.pessoa([-2.6, 0, .4], { pele: '#a06c48', cor: '#e8c05a', calca: '#5a6a8a', cabelo: 'longo', chapeu: 'quepe', corMao: '#2f6ab8', rot: .4, esc: 1.35 }); for (let i = 0; i < 2; i++) k.pessoa([-3.7 + i * 2, 0, -.5], { ...hoje(i + 1), andando: true, rot: i ? 1.5 : -1.5, esc: 1.12 }); k.pessoa([1.9, 0, .55], { ...hoje(3), cor: '#f0803a', calca: '#e8d05a', rot: .2, esc: 1.32 }); for (let i = 0; i < 6; i++) { const a = Math.PI * (1 + i / 5); k.pessoa([1.9 + Math.cos(a) * 1.55, 0, .45 + Math.sin(a) * .95], { ...executivo(i), braco: i % 2 ? 'alto' : undefined, rot: -a - Math.PI / 2, esc: 1.14 }); } k.igreja([2.3, 0, -2.6], .75); k.arvore([-3.8, 0, -1.5], 1.2); },
    },
    {
      trilho: 'Como coisa', quando: 'A regra do método', onde: 'Mesa do pesquisador', titulo: ['Não pergunte ao noivo.', 'Conte os casamentos'], luz: 'tarde', chao: 'pedra', fundo: 'gabinete', som: ['sino'],
      texto: 'Explicar a taxa de casamentos pelo humor de cada noivo reduz o social ao individual. Tratar os fatos sociais como coisas é afastar pré-noções e observar de fora: idade média, renda, religião, leis; comparar grupos e épocas. O social se explica pelo social.',
      gancho: 'E o crime, também é social?', camera: { ang: 0, alt: 20, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Os registros', em: [-1.4, 2.1, .1], nota: 'Indicadores observáveis no lugar de impressões pessoais.' }, { t: 'O casal', em: [2.7, 2, .3], nota: 'A motivação de cada um não explica a taxa da cidade.' }],
      cena: k => { escrivaninha(k, -1.3, .1, { pele: '#e0b08a', cor: '#3a4250', calca: '#2a2c32', barba: true }, 2.4); pilha(k, -2.1, .52, .1, 5); vela(k, -.4, .52, .1); k.estante([-3.4, 0, -1.2], 1.5, 2); for (let i = 0; i < 5; i++) k.com('madeira', () => k.bloco(i % 2 ? '#a87a4c' : '#8a5e38', [.65 + i * .16, 0, -.9], [.12, .35 + [.2, .55, .4, .75, .6][i], .12])); k.pessoa([2.4, 0, .4], { pele: '#d8a884', cor: '#2a2c34', calca: '#2a2c34', rot: .4, esc: 1.28 }); k.pessoa([3, 0, .4], { pele: '#e0b08a', cor: '#f8f4ea', saia: '#f8f4ea', cabelo: 'longo', rot: -.4, esc: 1.25 }); k.esfera('#e89aa8', [2.75, .5, .65], .06, [1.2, 1, 1], 3); },
    },
    {
      trilho: 'O crime normal', quando: 'Normal e patológico', onde: 'Atenas, cela de Sócrates', titulo: ['Condenado hoje,', 'mestre amanhã'], luz: 'noite', chao: 'pedra', fundo: 'antiga', som: ['fogo'],
      texto: 'Toda sociedade teve transgressões punidas. Por isso Durkheim chama o crime de normal: geral, e não bom. A punição reafirma o que o grupo valoriza. E às vezes o desvio antecipa a moral seguinte: Sócrates foi condenado por ideias depois valorizadas. Patológico é o excesso.',
      gancho: '', camera: { ang: -6, alt: 19, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Sócrates', em: [-.4, 2.3, 0], nota: 'Transgrediu a consciência coletiva do seu tempo e antecipou outra.' }, { t: 'A punição', em: [2.4, 2.1, .3], nota: 'Reafirma em público os valores que o grupo compartilha.' }],
      cena: k => { k.com('pedra', () => { k.bloco('#8a8070', [0, 0, -1.5], [7.4, 2.2, .3]); k.bloco('#a09684', [-.4, 0, -.4], [1.8, .4, .7]); }); k.pessoa([-.4, .15, -.2], { pele: '#d8a884', cor: '#f0e8d4', tunica: true, barba: true, descalco: true, sentada: true, braco: 'alto', rot: .2, esc: 1.38 }); for (let i = 0; i < 4; i++) k.pessoa([-3 + i * .62, 0, .4 + (i % 2) * .35], { pele: '#c98f66', cor: ['#8a4a3a', '#5a6a7a', '#a8864a', '#6a7a5a'][i], tunica: true, sentada: i % 2 === 0, rot: 1.1, esc: 1.14 }); k.pessoa([1.6, 0, .25], { pele: '#b57a50', cor: '#7a6a54', tunica: true, rot: -1.2, esc: 1.28 }); k.com('metal', () => k.cilindro('#c9a24a', [1.3, .6, .4], .045, .1, .075, 20)); for (let i = 0; i < 2; i++) k.pessoa([2.6 + i * .7, 0, .3], { pele: '#c98f66', cor: '#8a2f2a', calca: '#5a4a3a', chapeu: 'elmo', mao: 'lanca', rot: -.8, esc: 1.28 }); k.fogo([3.3, .75, -.8], .28); k.com('pedra', () => k.cilindro('#6a6256', [3.3, 0, -.8], .2, .75, .16, 20)); k.foco = { em: [-.2, 2.4, .9], forca: 18, cor: '#ffd090' }; },
    },
  ],
};

export const precarizacao: Narrativa = {
  id: 'summary-sociologia-precarizacao-e-uberizacao-do-trabalho', nome: 'Precarização e Uberização', materia: 'sociologia',
  fecho: 'O patrão perdeu o rosto e continuou mandando. Pergunte sempre: quem fixa o preço, quem paga a moto e quem cai quando ela cai?',
  atos: [
    {
      trilho: 'A mesma peça', quando: 'Precarização', onde: 'Fábrica e quarto', titulo: ['A costura é igual.', 'O risco mudou de lado'], luz: 'tarde', chao: 'pedra', fundo: 'bairro', som: ['maquinas'],
      texto: 'Dez anos registrada na fábrica. Hoje, a costureira faz a mesma peça em casa, para a mesma marca, com máquina própria e sem carteira. Se faltar encomenda ou a máquina quebrar, o prejuízo é dela. Ricardo Antunes fala em corrosão de direitos conquistados.',
      gancho: 'E quando o chefe é um aplicativo?', camera: { ang: 0, alt: 20, dist: 12.6, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Antes', em: [-2.5, 2, .1], nota: 'Carteira, férias, décimo terceiro e máquina paga pela empresa.' }, { t: 'Agora', em: [2, 2, .1], nota: 'Por produção, com máquina, luz e risco por conta dela.' }],
      cena: k => { const maq = (x: number, z: number, c: string) => { k.com('madeira', () => k.bloco('#a88a60', [x, .42, z], [.95, .05, .5])); k.com('metal', () => { for (const s of [-1, 1]) k.bloco('#4a4f54', [x + s * .42, 0, z], [.04, .42, .4]); k.bloco(c, [x, .47, z], [.42, .05, .16]); k.bloco(c, [x + .16, .52, z], [.1, .2, .12]); k.bloco(c, [x, .7, z], [.4, .08, .11]); }); k.com('pano', () => k.bloco('#3f6c94', [x - .25, .475, z + .08], [.4, .02, .36])); }; for (let i = 0; i < 3; i++) { maq(-3.6 + i * 1.12, 0, '#e8ecee'); k.pessoa([-3.6 + i * 1.12, 0, -.5], { ...gente(i * 3 + 1), chapeu: undefined, cor: '#5a8ab0', cabelo: 'longo', rot: 0, esc: 1.16 }); } k.com('metal', () => { for (let i = 0; i < 3; i++) k.bloco('#8a969c', [-3.6 + i * .7, 0, -1.4], [.62, 1.5, .4]); }); k.com('madeira', () => k.bloco('#a87a52', [2.1, .004, -.2], [3.7, .02, 2.2])); k.em([2.1, 0, -1.3], () => { k.com('reboco', () => { k.bloco('#e8c89a', [0, 0, 0], [3.7, 2, .12]); k.bloco('#dcb98a', [-1.85, 0, .85], [.12, 2, 1.7]); }); k.bloco('#2f4058', [1, .85, .07], [.7, .65, .02]); }); maq(2, 0, '#2a2c30'); k.pessoa([2, 0, -.5], { ...gente(1), chapeu: undefined, cor: '#c98a2e', cabelo: 'longo', rot: 0, esc: 1.25 }); k.com('pano', () => { for (let i = 0; i < 9; i++) k.bloco(i % 2 ? '#3f6c94' : '#4f7ca4', [3.2, i * .07, .1], [.55, .065, .42], [0, (i % 3) * .08, 0]); }); k.pessoa([1.1, 0, .75], { ...hoje(1), rot: -.4, esc: .7 }); k.foco = { em: [2, 2.1, .8], forca: 11, cor: '#ffdca0' }; },
    },
    {
      trilho: 'O algoritmo', quando: 'Uberização', onde: 'Noite de entregas', titulo: ['Parceiro autônomo,', 'preço decidido por outro'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['maquinas', 'chuva'],
      texto: 'O entregador não escolhe quanto cobra nem quanto ganha por quilômetro. O algoritmo distribui as corridas, dá estrelas e pode bloquear; quem recusa recebe menos ofertas. É subordinação por software, sem rosto. A liberdade de horário convive com doze horas logado.',
      gancho: 'E enquanto não toca?', camera: { ang: -6, alt: 19, dist: 12.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O aplicativo', em: [-2.3, 3, -.4], nota: 'Preço, tarefa, nota e bloqueio: poder de patrão em forma de código.' }, { t: 'O entregador', em: [1.6, 2, .3], nota: 'Paga moto, combustível e celular para poder trabalhar.' }],
      cena: k => { celular(k, [-2.4, .05, -.6], 1.2, ['#e8a24a', '#c9d0d6', '#5ab87a', '#c9d0d6'], .25); k.em([1.4, 0, .4], () => moto(k, hoje(1), '#e8503a', '#2f3a44'), -.35, 1.25); k.em([3.3, 0, -.7], () => moto(k, hoje(4), '#e8b83a', '#a8332a'), -.35, 1.05); k.fluxo('#ffd070', [[-1.7, 1.8, -.3], [-.4, 2.2, .1], [.9, 1.5, .4]], { n: 7, r: .05, laco: 3, brilho: true }); k.lampiao([.2, 0, -1.1]); k.placa('NOTA ★★★★☆', [-.3, .55, .2], { w: 1.4, h: .32, tinta: '#a8641a' }); },
    },
    {
      trilho: 'Só na demanda', quando: 'Just-in-time', onde: 'Calçada', titulo: ['Espera sentado.', 'Espera não paga'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['grilos', 'multidao'],
      texto: 'Ludmila Abílio chama de trabalhador just-in-time: usado só quando há demanda. O tempo parado na calçada não conta. Equipamento, combustível e manutenção saem do bolso dele. E, se vier um acidente, falta a proteção que o emprego formal traria.',
      gancho: 'O que se pode mudar?', camera: { ang: 0, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A espera', em: [-1.6, 1.8, .4], nota: 'Horas logadas sem remuneração, à disposição do aplicativo.' }, { t: 'O custo', em: [2.6, 1.9, 0], nota: 'Manutenção e risco que antes eram da empresa.' }],
      cena: k => { k.com('calcada', () => k.bloco('#8a8a86', [0, 0, .1], [8.4, .12, 1.8])); for (let i = 0; i < 4; i++) { k.pessoa([-3.2 + i * .95, .12, .35 + (i % 2) * .25], { ...hoje(i), cor: ['#e8503a', '#e8b83a'][i % 2], saia: undefined, calca: '#2f3440', sentada: true, rot: (1.5 - i) * .25, esc: 1.2 }); k.bloco('#bfe8ff', [-3.08 + i * .95, .4, .72 + (i % 2) * .25], [.09, .15, .015]); } for (let i = 0; i < 2; i++) k.em([-2.6 + i * 2, 0, -1.2], () => moto(k, null, ['#e8503a', '#e8b83a'][i], '#2f3a44'), -.2, .95); k.em([2.6, .12, -.1], () => moto(k, null, '#e8503a', '#a8332a'), .3, 1.1); k.pessoa([3.3, .12, .65], { ...hoje(5), saia: undefined, calca: '#2f3440', cor: '#e8503a', mao: 'martelo', rot: -2.2, esc: 1.2 }); k.lampiao([.7, .1, -.5]); k.casa([3.4, 0, -2.3], { esc: 1, luz: true }); },
    },
    {
      trilho: 'Bloqueado', quando: 'Respostas, 2021', onde: 'Tribunal e rua', titulo: ['Desligado por quê?', 'O sistema não diz'], luz: 'dia', chao: 'pedra', fundo: 'metropole', som: ['multidao'],
      texto: 'O motorista foi bloqueado após uma nota baixa e não sabe qual regra descumpriu. Em 2021, a Espanha aprova a Ley Rider, que presume vínculo, e a Suprema Corte britânica reconhece direitos a motoristas. Vínculo trata a subordinação; transparência, o controle; piso, o preço.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O bloqueio', em: [-2.8, 2.4, .1], nota: 'Perda de renda sem explicação: critério opaco e sem defesa.' }, { t: 'O tribunal', em: [1.7, 2.8, -.8], nota: 'No Brasil, a disputa segue, com decisões divergentes.' }],
      cena: k => { celular(k, [-3.2, .05, -.7], .95, ['#e8503a', '#8a9098', '#8a9098', '#8a9098'], .3); k.pessoa([-2, 0, .4], { ...hoje(2), braco: 'alto', rot: -.7, esc: 1.32 }); forum(k, 1.7, -1.6, 3.6); for (let i = 0; i < 9; i++) k.pessoa([-.2 + (i % 5) * .85, 0, .2 + Math.floor(i / 5) * .6], { ...hoje(i), saia: undefined, calca: '#2f3440', cor: i % 2 ? '#e8503a' : '#e8b83a', mao: i % 3 === 1 ? 'cartaz' : undefined, braco: i % 4 === 0 ? 'alto' : undefined, rot: 2.8, esc: 1.12 }); },
    },
  ],
};

export const sensoComum: Narrativa = {
  id: 'summary-sociologia-sociologia-e-senso-comum', nome: 'Sociologia e Senso Comum', materia: 'sociologia',
  fecho: 'O senso comum responde rápido. A sociologia pergunta de onde veio a resposta, mostra o caminho e deixa que outros confiram.',
  atos: [
    {
      trilho: '“É preguiça”', quando: 'O senso comum', onde: 'Portão, depois das 7', titulo: ['Chegou tarde.', 'A culpa já estava pronta'], luz: 'dia', chao: 'pedra', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: '“Quem chega tarde não se esforça.” A frase ignora distância, turno, irmão menor e ônibus. Senso comum não é ignorância: a família sabe quais trajetos atrasam antes de qualquer estudo. O limite aparece quando o saber de um lugar vira regra universal sem exame.',
      gancho: 'Como conferir?', camera: { ang: 0, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O julgamento', em: [-1.8, 2.3, .1], nota: 'Conclusão aceita na convivência, sem investigação sistemática.' }, { t: 'O atraso', em: [1.7, 1.9, .5], nota: 'Um fato que pode ter muitas causas além da vontade.' }],
      cena: k => { k.em([-2.6, 0, -1.6], () => { k.com('reboco', () => k.bloco('#f0dcae', [0, 0, 0], [3, 1.6, .9])); k.telhado('#a8543c', [0, 1.6, 0], 3.1, .5, 1); k.com('madeira', () => k.bloco('#4a7a9a', [.5, 0, .46], [.7, 1.1, .04])); k.bloco('#a8d0e0', [-.7, .6, .46], [.8, .6, .02]); }); ponteiros(k, -3.3, 1.42, -1.1, .2, 7); for (let i = 0; i < 3; i++) k.pessoa([-2.6 + i * .75, 0, .1 + (i % 2) * .35], { ...executivo(i), braco: i === 1 ? 'alto' : undefined, rot: 1.2, esc: 1.25 }); k.pessoa([1.5, 0, .55], { ...hoje(1), mao: 'mala', corMao: '#e8604a', andando: true, rot: -1.4, esc: 1.12 }); k.pessoa([2.3, 0, .5], { ...hoje(4), mao: 'mala', corMao: '#4a90c8', andando: true, rot: -1.4, esc: 1.08 }); ponto(k, 3.4, -.7); k.arvore([1.5, 0, -1.7], 1.2); },
    },
    {
      trilho: 'A ruptura', quando: 'Método', onde: 'Ponto de ônibus', titulo: ['Definir, medir,', 'comparar bairros'], luz: 'inverno', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'maquinas'],
      texto: 'Ruptura epistemológica: examinar a pré-noção em vez de usá-la. Primeiro, definir: minutos de atraso não são falta nem abandono. Depois, hipótese, fontes, coleta. Comparar bairros liga transporte e pontualidade, com cuidado na amostra e em outros fatores, como o turno.',
      gancho: 'Só número serve?', camera: { ang: -6, alt: 21, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A pesquisadora', em: [-.5, 2.1, .6], nota: 'Define conceitos, registra e busca explicações alternativas.' }, { t: 'O ônibus', em: [2.6, 2.1, -.5], nota: 'A oferta de transporte muda de um bairro para outro.' }],
      cena: k => { ponto(k, -2.6, -.7); for (let i = 0; i < 6; i++) k.pessoa([-3.7 + i * .52, 0, -.1 + (i % 2) * .4], { ...hoje(i + 1), mao: i % 2 ? 'mala' : undefined, corMao: '#4a90c8', rot: 1, esc: 1.05 }); k.pessoa([-.4, 0, .6], { ...executivo(1), cabelo: 'longo', cor: '#7a4a6a', mao: 'livro', corMao: '#f4ecdc', rot: -1, esc: 1.35 }); k.em([2.3, 0, -.9], () => k.onibus('#e8b83a', '#3f6c94', 1.15), Math.PI); k.mesa([2.6, 0, .75], 1.3, .6, { h: .44, papeis: 3 }); for (let i = 0; i < 5; i++) k.com('madeira', () => k.bloco(i < 3 ? '#c9703a' : '#3f7a8a', [2.1 + i * .22, .47, .75], [.15, [.5, .42, .36, .2, .14][i], .15])); },
    },
    {
      trilho: 'Ouvir também', quando: 'Evidência', onde: 'Entrevista em casa', titulo: ['O número mostra quanto,', 'a conversa mostra como'], luz: 'tarde', chao: 'pedra', fundo: 'bairro', som: ['multidao'],
      texto: 'Entrevista e observação também são evidência, com critérios claros. Números podem repetir classificações erradas; relatos precisam de contexto. O que conta é que outros possam entender como se chegou à conclusão e contestá-la. Não há neutralidade perfeita.',
      gancho: 'E o que já parece natural?', camera: { ang: 0, alt: 20, dist: 12, alvo: [0, .7, 0] },
      rotulos: [{ t: 'O relato', em: [1, 1.9, .2], nota: 'Experiência pessoal é ponto de partida, não amostra de todos.' }, { t: 'O registro', em: [-1.1, 1.9, .2], nota: 'Critérios explícitos permitem que outros confiram e contestem.' }],
      cena: k => { k.com('madeira', () => k.bloco('#a87a52', [0, .004, -.1], [8.4, .02, 2.7])); k.com('reboco', () => k.bloco('#e8cfa0', [0, 0, -1.4], [7.6, 2, .14])); k.bloco('#a8d0e0', [-2.4, .9, -1.32], [1.1, .7, .02]); k.com('madeira', () => { k.bloco('#7a5236', [-2.4, .84, -1.32], [1.25, .06, .08]); k.bloco('#6a4630', [2.9, 0, -1.3], [.9, 1.55, .06]); }); k.mesa([0, 0, .2], 1.5, .8, { h: .44, pano: '#e8dcc4', papeis: 2 }); k.pessoa([-1.1, 0, .2], { ...executivo(1), cabelo: 'longo', cor: '#7a4a6a', mao: 'livro', corMao: '#f4ecdc', sentada: true, rot: 1.4, esc: 1.35 }); k.pessoa([1.1, 0, .2], { ...gente(1), chapeu: 'lenco', sentada: true, braco: 'alto', rot: -1.4, esc: 1.35 }); k.pessoa([2, 0, .5], { ...hoje(1), rot: -1.2, esc: .85 }); k.pessoa([2.5, 0, .1], { ...hoje(4), rot: -1.2, esc: .68 }); k.cilindro('#f4ecdc', [.3, .48, .3], .06, .09, .07, 20); k.estante([-3.6, 0, -1.1], .9, 1.4); },
    },
    {
      trilho: 'Só a mãe?', quando: 'Desnaturalizar', onde: 'Reunião da escola', titulo: ['Por que a escola', 'só chama a mãe?'], luz: 'noite', chao: 'pedra', fundo: 'moderno', som: ['multidao'],
      texto: 'A escola espera a mãe e raramente chama o pai. Ser comum não faz da rotina uma lei da natureza. Estranhar o familiar é perguntar como o hábito nasceu, quem o sustenta, que alternativa já existiu. Instituições reproduzem desigualdade mesmo sem plano secreto.',
      gancho: '', camera: { ang: 0, alt: 22, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'As mães', em: [-1.2, 1.9, .4], nota: 'Horários e expectativas de gênero distribuem o cuidado.' }, { t: 'A cadeira vazia', em: [2.6, 1.6, .5], nota: 'Quem não foi chamado também faz parte do problema.' }],
      cena: k => { quadro(k, 0, -1.6, 3.2, 2); k.pessoa([-.8, 0, -1], { ...executivo(3), rot: 0, esc: 1.28 }); for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) { const x = -3 + i * 1.12, z = .05 + f * .75; if (i < 4) k.pessoa([x, 0, z], { ...gente(i * 3 + 1 + f), chapeu: undefined, saia: i % 2 ? '#6a4a5a' : undefined, cabelo: 'longo', sentada: true, rot: Math.PI, esc: 1.12 }); else k.cadeira([x, 0, z], Math.PI); } },
    },
  ],
};

export const solidariedade: Narrativa = {
  id: 'summary-sociologia-solidariedade-mecanica-e-solidariedade-organica', nome: 'Solidariedade Mecânica e Orgânica', materia: 'sociologia',
  fecho: 'Na aldeia, une o que é igual. Na cidade, une o que falta em cada um. O pão da manhã prova: ninguém o faz sozinho.',
  atos: [
    {
      trilho: 'Todos iguais', quando: 'Durkheim, 1893', onde: 'A aldeia', titulo: ['Plantam, rezam, festejam', 'do mesmo jeito'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['sino', 'passaros'], limpo: [-.6, .3, 3.2, 1.2],
      texto: 'Na aldeia, todos plantam, rezam e festejam do mesmo jeito. A coesão vem da semelhança: consciência coletiva forte, pouco espaço para o diferente. É a solidariedade mecânica, nome tirado das partes iguais de um corpo inorgânico, presas umas às outras.',
      gancho: 'E quando ninguém é parecido?', camera: { ang: -6, alt: 21, dist: 12.8, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A semelhança', em: [-.6, 2, .3], nota: 'Mesmas crenças e tarefas: une porque todos se parecem.' }, { t: 'O campo', em: [2.8, 1.6, .2], nota: 'Pouca divisão do trabalho: cada um sabe fazer o que todos fazem.' }],
      cena: k => { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; k.pessoa([-.8 + Math.cos(a) * 2.1, 0, .3 + Math.sin(a) * 1.05], { ...aldeao(i), braco: 'alto', rot: -a - Math.PI / 2, esc: 1.1 }); } k.fogo([-.8, 0, .3], .5); k.igreja([-2.6, 0, -2.3], .85); k.casa([-.2, 0, -2.3], { esc: .9, rustica: true }); k.casa([1.5, 0, -2.2], { esc: .9, rustica: true }); k.lavoura('trigo', [3.2, -.1], 6, 6, .24); },
    },
    {
      trilho: 'O pão da padaria', quando: 'Divisão do trabalho', onde: 'Rua da padaria', titulo: ['Um pãozinho,', 'quatro ofícios'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: 'O pão depende do moinho, do caminhoneiro e da eletricista. A padeira não sabe moer, dirigir o caminhão nem consertar o forno. É a solidariedade orgânica: diferentes como órgãos de um corpo, ligados pelo que falta em cada um. Mais gente e contato, mais divisão.',
      gancho: 'Sempre funciona?', camera: { ang: 0, alt: 21, dist: 14.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O moinho', em: [-3.2, 2.7, -.8], nota: 'Alguém mói o trigo que a padeira não sabe moer.' }, { t: 'A padeira', em: [2, 2.2, .1], nota: 'Depende de quem planta, mói, transporta e conserta.' }, { t: 'A eletricista', em: [3.2, 1.7, .7], nota: 'Sem o forno funcionando, não há pão para ninguém.' }],
      cena: k => { k.com('reboco', () => k.cilindro('#efe4cc', [-3.3, 0, -1.2], .7, 1.7, .5, 34)); k.cone('#7a4a32', [-3.3, 1.7, -1.2], .6, .5, 30); k.vivo(() => { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; k.viga('#6a4630', [0, 0, 0], [Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0], .025); k.com('pano', () => k.bloco('#f0e6d0', [Math.cos(a) * .62 - Math.sin(a) * .1, Math.sin(a) * .62 + Math.cos(a) * .1 - .08, .01], [Math.abs(Math.cos(a)) * .7 + .2, Math.abs(Math.sin(a)) * .7 + .18, .015])); } }, (g, t) => { g.position.set(-3.3, 1.6, -.62); g.rotation.z = t * .5; }); k.pessoa([-3.1, 0, .3], { ...lida(0), mao: 'saco', rot: 1.2, esc: 1.2 }); k.em([-.9, 0, -.5], () => k.caminhao('#3f7a8a', '#e8dcc0', 1), 0, .9); k.pessoa([-1, 0, .75], { ...operario(2), chapeu: 'quepe', mao: 'saco', rot: 1.4, esc: 1.2 }); k.casa([2.3, 0, -1.9], { esc: 1.15, parede: '#f0d8a0', teto: '#a8543c' }); k.placa('PADARIA', [2.3, 1.2, -1.1], { w: 1.1, h: .28, pes: false }); k.com('madeira', () => { k.bloco('#a87a4c', [1.9, 0, -.3], [1.6, .5, .45]); }); for (let i = 0; i < 6; i++) k.com('pele', () => k.esfera('#d89a4a', [1.3 + i * .24, .56, -.3], .1, [.8, .6, 1.2], 3)); k.pessoa([1.9, 0, -.8], { ...gente(1), chapeu: 'lenco', cor: '#f8f4ea', rot: 0, esc: 1.22 }); k.pessoa([3.1, 0, .5], { ...hoje(3), cor: '#e8703a', calca: '#3a4a5a', saia: undefined, chapeu: 'capacete', cabelo: 'longo', mao: 'mala', corMao: '#a8332a', rot: -1, esc: 1.22 }); },
    },
    {
      trilho: 'Quando falha', quando: 'Formas anormais', onde: 'Linha sem regra', titulo: ['Dividir sem regra', 'ou sem escolha'], luz: 'inverno', chao: 'pedra', fundo: 'galpao', som: ['maquinas'],
      texto: 'Para Durkheim, a divisão do trabalho tem função moral: produz coesão, e não só eficiência, como em Adam Smith. Mas há formas anormais. A anômica, quando falta regra entre as funções. A forçada, quando a pessoa ocupa um lugar que não escolheu.',
      gancho: 'Dá para medir a solidariedade?', camera: { ang: -6, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Anômica', em: [-2, 2, .2], nota: 'Funções sem regulação: ninguém sabe quem responde pelo quê.' }, { t: 'Forçada', em: [2.4, 2, .2], nota: 'A posição não corresponde a uma escolha livre da pessoa.' }],
      cena: k => { k.caixas(12, [-2.2, -.6], .9); for (let i = 0; i < 6; i++) k.pessoa([-3.6 + i * .62, 0, .35 + (i % 2) * .4], { ...operario(i), braco: i % 2 ? 'alto' : undefined, mao: i % 3 === 0 ? 'saco' : undefined, rot: [1.4, -1.3, 1.2, -1.5, .8, -2][i], esc: 1.14 }); esteira(k, -.1, 2.2, (q, i) => q.com('madeira', () => q.bloco(i % 2 ? '#a87a4c' : '#c09a64', [0, 0, 0], [.3, .24, .26])), 2, 8); for (let i = 0; i < 3; i++) k.pessoa([1.6 + i * .85, 0, .35], { ...operario(i + 1), chapeu: undefined, rot: Math.PI - .3, esc: 1.15 }); k.com('metal', () => { k.bloco('#7a858c', [2.4, 0, -.7], [2.6, .5, .5]); }); k.pessoa([3.5, 0, .5], { ...executivo(0), braco: 'alto', rot: -1.3, esc: 1.28 }); },
    },
    {
      trilho: 'Tabu e contrato', quando: 'O direito mostra', onde: 'Aldeia e fórum', titulo: ['Um é expulso,', 'o outro paga o conserto'], luz: 'tarde', chao: 'pedra', fundo: 'colinas', som: ['multidao', 'vento'],
      texto: 'Quem quebra o tabu é expulso; quem quebra o contrato paga o conserto. O direito repressivo castiga a ofensa à consciência coletiva; o restitutivo repara a relação. Durkheim usa o direito como indicador, porque a solidariedade não se mede direto. É predominância, não regra absoluta.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 13, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Repressivo', em: [-2.6, 2, .3], nota: 'Castigo que reafirma a crença de todos: solidariedade mecânica.' }, { t: 'Restitutivo', em: [2.3, 2.1, .3], nota: 'Reparação do dano entre as partes: solidariedade orgânica.' }],
      cena: k => { for (let i = 0; i < 7; i++) k.pessoa([-4 + (i % 4) * .55, 0, .05 + Math.floor(i / 4) * .55], { ...aldeao(i), braco: i % 2 ? 'alto' : undefined, rot: 1.3, esc: 1.1 }); k.pessoa([-1.1, 0, .55], { ...aldeao(2), chapeu: undefined, mao: 'saco', andando: true, rot: 1.3, esc: 1.2 }); k.casa([-3.2, 0, -1.8], { esc: 1, rustica: true }); forum(k, 2.4, -1.7, 2.8); k.mesa([2.3, 0, .15], 1.4, .7, { h: .46, papeis: 3 }); k.pessoa([1.3, 0, .2], { ...hoje(1), rot: 1.3, esc: 1.2 }); k.pessoa([3.3, 0, .2], { ...hoje(4), braco: 'alto', rot: -1.3, esc: 1.2 }); k.pessoa([2.3, 0, -.5], { ...executivo(0), cor: '#1f1f26', tunica: true, rot: 0, esc: 1.2 }); k.moedas([2.6, .47, .2], 6, '#d9ae42', .09); },
    },
  ],
};

export const acaoSocial: Narrativa = {
  id: 'summary-sociologia-tipos-de-acao-social', nome: 'Tipos de Ação Social', materia: 'sociologia',
  fecho: 'O gesto não basta. Para Weber, compreender é achar o sentido: por quem, por quê e para que alguém fez o que fez.',
  atos: [
    {
      trilho: 'Guarda-chuvas', quando: 'Weber', onde: 'Calçada na chuva', titulo: ['Abriu pela chuva', 'ou pelo vizinho?'], luz: 'inverno', chao: 'cidade', fundo: 'metropole', som: ['chuva'],
      texto: 'Começa a chover e dois guarda-chuvas se abrem juntos. Se cada um reagiu à chuva, não é ação social. Se um abriu porque viu o outro e não quis parecer desprevenido, é. Ação social: conduta com sentido, orientada pela conduta de outros. O gesto é o mesmo.',
      gancho: 'Que sentidos existem?', camera: { ang: 0, alt: 19, dist: 12.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Reação à chuva', em: [-2.4, 2.3, .3], nota: 'Há ação, mas não social: cada um responde ao tempo.' }, { t: 'Reação ao outro', em: [2, 2.3, .3], nota: 'A conduta se orienta por quem está ao lado.' }],
      cena: k => { const guarda = (x: number, z: number, c: string) => { k.viga('#3a3a40', [x, .55, z], [x, 1.32, z], .014); k.com('pano', () => k.cone(c, [x, 1.22, z], .62, .26, 10)); }; const P = [[-3, .35, '#3f6c94', .2], [-1.8, .35, '#a8433a', -.2], [1.4, .35, '#c98a2e', 0], [2.6, .35, '#5b8a5c', -1.3]] as const; P.forEach(([x, z, c, r], i) => { k.pessoa([x, 0, z], { ...hoje(i + 1), rot: r, esc: 1.32 }); guarda(x + .26, z + .1, c); }); for (let i = 0; i < 46; i++) k.vivo(() => k.viga('#b8d4e4', [0, 0, 0], [-.03, .3, 0], .006), (g, t) => { const f = ((t * 1.6 + i * .137) % 1); g.position.set(-4.2 + (i * 1.37) % 8.4, 3.2 - f * 3.2, -1.3 + (i * .73) % 2.6); }); k.lampiao([-.2, 0, -.8]); for (let i = 0; i < 3; i++) k.com('vidro', () => k.esfera('#7a94a4', [-2.6 + i * 2.4, .005, 1], .4, [1.3, .02, .5], 3)); },
    },
    {
      trilho: 'Fins e valores', quando: 'Duas racionais', onde: 'Banco de sangue', titulo: ['Pela folga', 'ou pelo dever'], luz: 'dia', chao: 'cidade', fundo: 'moderno', som: ['multidao'],
      texto: 'Quem doa sangue porque ganha folga e calculou que vale a pena age racionalmente com relação a fins: meio certo, objetivo escolhido, consequências pesadas. Quem doa por dever, mesmo perdendo o dia, age com relação a valores: importa a convicção, não o resultado.',
      gancho: 'E quem não calculou nada?', camera: { ang: 0, alt: 20, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Relação a fins', em: [-2.1, 2, .2], nota: 'Meios calculados para um objetivo: a folga no trabalho.' }, { t: 'Relação a valores', em: [2.1, 2, .2], nota: 'Dever de ajudar desconhecidos, seja qual for o custo.' }],
      cena: k => { for (const s of [-1, 1]) { const x = s * 2; k.com('pano', () => { k.bloco('#5a9ab0', [x, .1, 0], [.62, .22, .75]); k.bloco('#6aaac0', [x, .3, -.42], [.62, .62, .16], [-.2, 0, 0]); for (const q of [-1, 1]) k.bloco('#4a8aa0', [x + q * .36, .1, 0], [.12, .36, .65]); }); k.pessoa([x, .06, .05], { ...hoje(s > 0 ? 3 : 1), saia: undefined, calca: '#4a5060', sentada: true, rot: 0, esc: 1.25 }); k.com('metal', () => { k.viga('#a8b0b8', [x + s * .75, 0, -.2], [x + s * .75, 1.55, -.2], .02); k.cilindro('#a8b0b8', [x + s * .75, 0, -.2], .2, .03, .2, 24); }); k.com('vidro', () => k.bloco('#a82a2a', [x + s * .75, 1.15, -.14], [.2, .3, .07])); k.pessoa([x - s * .85, 0, .2], { ...jaleco(s > 0 ? 1 : 2), rot: s * 1.1, esc: 1.22 }); } ponteiros(k, 0, 1.75, -1.2, .32, 5); k.com('madeira', () => k.bloco('#d8dce0', [0, 0, -1.3], [1, 1.35, .15])); k.parede('#dfeef4', [0, 0, .1], [.04, 1.1, 1.4]); },
    },
    {
      trilho: 'Choro e costume', quando: 'Afetiva, tradicional', onde: 'Corredor do hospital', titulo: ['Por susto', 'ou porque “sempre se fez”'], luz: 'tarde', chao: 'cidade', fundo: 'moderno', som: ['multidao'],
      texto: 'Quem doa chorando, logo depois de ver o irmão acidentado, age pela emoção do momento: ação afetiva. Quem doa todo mês porque na família sempre se fez assim age por costume, quase sem pensar: ação tradicional. O ato é igual nos quatro casos; o sentido muda o tipo.',
      gancho: 'E se for tudo ao mesmo tempo?', camera: { ang: 0, alt: 20, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Afetiva', em: [-1.6, 2.1, .4], nota: 'Movida pela emoção do momento, sem cálculo.' }, { t: 'Tradicional', em: [2.2, 2.1, .3], nota: 'Guiada pelo costume arraigado, quase sem reflexão.' }],
      cena: k => { k.com('metal', () => { k.bloco('#c4ccd2', [-3, .34, -.1], [1.7, .06, .7]); for (const s of [-1, 1]) for (const q of [-1, 1]) k.viga('#8a9298', [-3 + s * .78, 0, -.1 + q * .28], [-3 + s * .78, .34, -.1 + q * .28], .02); }); k.com('pano', () => { k.bloco('#f4f6f6', [-3, .4, -.1], [1.7, .1, .68]); k.bloco('#ffffff', [-3.6, .5, -.1], [.35, .09, .5]); }); k.em([-3.55, .54, -.1], () => k.vivo(() => k.pessoa([0, 0, 0], { ...hoje(2), cor: '#a8d0d8', saia: undefined, calca: '#a8d0d8', rot: Math.PI / 2, esc: 1.25 }), g => { g.position.set(1.05, 0, 0); g.rotation.z = Math.PI / 2; })); k.pessoa([-1.6, 0, .45], { ...hoje(4), braco: 'alto', rot: -1.1, esc: 1.32 }); k.pessoa([-1.1, 0, -.4], { ...jaleco(1), rot: -.6, esc: 1.22 }); const F: [number, string, number][] = [[1.3, '#a8a49c', 1.28], [1.95, '#5b8a5c', 1.32], [2.6, '#c98a2e', 1.2], [3.15, '#4a90c8', .85]]; F.forEach(([x, c, e], i) => k.pessoa([x, 0, .35 + (i % 2) * .15], { pele: '#b57a50', cor: c, calca: '#4a4a50', saia: i === 2 ? '#6a4a3a' : undefined, chapeu: i === 0 ? 'boina' : undefined, cabelo: i === 2 ? 'longo' : undefined, rot: -.2, esc: e })); k.placa('DOAÇÃO DE SANGUE', [2.2, 1.35, -1.1], { w: 2, h: .36, tinta: '#a82a2a' }); },
    },
    {
      trilho: 'Bolo de fubá', quando: 'Tipo ideal', onde: 'Cozinha da avó', titulo: ['Costume, carinho', 'e um pouco de conta'], luz: 'tarde', chao: 'pedra', fundo: 'bairro', som: ['passaros'],
      texto: 'A avó faz bolo de fubá todo domingo: costume, afeto pelos netos e talvez economia. A ação real mistura tipos. O tipo ideal acentua traços até formar um quadro que não existe puro: é régua para comparar, e não modelo perfeito nem retrato da realidade.',
      gancho: '', camera: { ang: -6, alt: 20, dist: 11.6, alvo: [0, .7, 0] },
      rotulos: [{ t: 'A ação real', em: [-.6, 2, 0], nota: 'Tradição, afeto e cálculo no mesmo gesto de domingo.' }, { t: 'A régua', em: [2.7, 1.9, .3], nota: 'O tipo ideal mede quanto há de cada sentido; não existe puro.' }],
      cena: k => { k.com('madeira', () => k.bloco('#a87a52', [0, .004, -.1], [8.4, .02, 2.7])); k.com('reboco', () => k.bloco('#f0d8a8', [0, 0, -1.4], [7.4, 2, .14])); k.com('tijolo', () => k.bloco('#a8603f', [-2.7, 0, -.95], [1.5, .55, .6])); k.com('metal', () => k.cilindro('#3a3634', [-2.9, .56, -.95], .2, .22, .22, 28)); k.fumaca([-2.9, .8, -.95], '#eee8e0', .35); k.mesa([-.5, 0, .2], 2, .85, { h: .46, pano: '#d8503f' }); k.com('pele', () => { k.anel('#e0b040', [-.5, .6, .2], .2, .1, [Math.PI / 2, 0, 0]); }); k.cilindro('#f4f0e6', [-.5, .5, .2], .34, .02, .36, 34); k.pessoa([-.6, 0, -.5], { pele: '#a06c48', cor: '#8a6aa8', saia: '#6a4a6a', chapeu: 'lenco', rot: 0, esc: 1.32 }); for (let i = 0; i < 3; i++) k.pessoa([[-1.7, .6, 1.15][i], 0, [.75, .85, .2][i]], { ...hoje(i + 1), braco: i === 1 ? 'alto' : undefined, rot: [2.2, -2.7, -1.5][i], esc: [.85, .78, .9][i] }); k.com('madeira', () => { k.bloco('#e8c87a', [2.8, .02, -.4], [.22, 1.7, .05]); for (let i = 0; i < 17; i++) k.bloco('#4a3420', [2.74, .1 + i * .095, -.37], [i % 4 ? .07 : .13, .012, .01]); }); for (let i = 0; i < 3; i++) k.com('vidro', () => k.cilindro(['#c98a2e', '#c9503a', '#3f7a8a'][i], [2.2 + i * .6, 0, .35], .17, [.8, .6, .3][i], .17, 26)); k.bloco('#a8d0e0', [1.1, .9, -1.32], [.9, .7, .02]); },
    },
  ],
};

export const transformacoes: Narrativa = {
  id: 'summary-sociologia-transformacoes-no-mundo-do-trabalho', nome: 'Transformações no Trabalho', materia: 'sociologia',
  fecho: 'Máquina nenhuma decide sozinha. A cada novidade, três perguntas: quem escolheu a mudança, quem ganhou com ela e quem ficou com o risco?',
  atos: [
    {
      trilho: 'Estoque zero', quando: 'Anos 1970', onde: 'Fábrica flexível', titulo: ['A peça chega na hora.', 'O salário também oscila'], luz: 'dia', chao: 'pedra', fundo: 'galpao', som: ['maquinas'],
      texto: 'Com a crise dos anos 1970 vem a acumulação flexível: volumes ajustados, terceirização, just in time. Reduz-se o estoque, liga-se a produção à demanda. Para a empresa, é adaptação. Para quem trabalha, pode ser renda e horário incertos. O fordismo não some: convive.',
      gancho: 'E quando entra o robô?', camera: { ang: -6, alt: 20, dist: 12.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Just in time', em: [2.8, 2.2, -.4], nota: 'O caminhão entrega o necessário; se atrasa, a linha para.' }, { t: 'Polivalência', em: [-1.8, 2, .2], nota: 'Mais tarefas para cada um, nem sempre com mais autonomia.' }],
      cena: k => { esteira(k, -.1, 4.6, (q, i) => q.com('metal', () => { q.bloco(['#4a90c8', '#c9703a', '#5b8a5c'][i % 3], [0, 0, 0], [.36, .22, .3]); q.cilindro('#c4ccd2', [0, .22, 0], .07, .08, .07, 18); }), 6, 11); for (let i = 0; i < 3; i++) { k.pessoa([-2.2 + i * 1.5, 0, .75], { ...operario(i), mao: i === 1 ? 'livro' : 'martelo', rot: Math.PI, esc: 1.22 }); } k.em([3.1, 0, -.9], () => k.caminhao('#a8433a', '#c09a64', 1), .5, .95); k.pessoa([2.4, 0, .5], { ...operario(3), mao: 'saco', rot: -1.4, esc: 1.2 }); k.com('metal', () => { for (let j = 0; j < 3; j++) k.bloco('#c98a2e', [-3.2, .1 + j * .55, -1.4], [2, .05, .45]); for (const s of [-1, 1]) k.bloco('#3f6c94', [-3.2 + s, 0, -1.4], [.06, 1.6, .45]); }); k.caixas(2, [-3.2, -.9], .3); },
    },
    {
      trilho: 'Caixa sem gente', quando: 'Automação', onde: 'Supermercado', titulo: ['Sumiram os caixas,', 'surgiu um técnico'], luz: 'dia', chao: 'cidade', fundo: 'moderno', som: ['multidao', 'maquinas'],
      texto: 'A loja automatiza os caixas e contrata suporte técnico. Quantos postos sumiram, quantos surgiram e onde estão as pessoas dispensadas? Sem dados, não se sabe. Ocupação nova não garante lugar a quem perdeu a antiga: faltam formação, distância, condição.',
      gancho: 'A tecnologia decide isso?', camera: { ang: 0, alt: 20, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Os terminais', em: [-1.5, 2.1, -.1], nota: 'Operações substituídas por máquina, não a loja inteira.' }, { t: 'Quem saiu', em: [2.9, 2, .5], nota: 'O destino dos dispensados exige dados e políticas de qualificação.' }],
      cena: k => { for (let i = 0; i < 4; i++) { const x = -3.4 + i * 1.15; k.com('metal', () => { k.bloco('#e4e8ea', [x, 0, -.3], [.5, .6, .45]); k.bloco('#2a2e34', [x, .6, -.4], [.42, .42, .06], [-.15, 0, 0]); }); k.bloco('#5ab8e8', [x, .63, -.355], [.36, .34, .02], [-.15, 0, 0]); k.luzinha('#5affa0', [x, 1.35, -.45], .045); k.viga('#c4ccd2', [x, 1, -.45], [x, 1.32, -.45], .015); if (i !== 1) k.pessoa([x, 0, .4], { ...hoje(i), rot: Math.PI, esc: 1.15 }); } k.pessoa([-2.05, 0, .35], { ...operario(1), cor: '#3f7a8a', chapeu: undefined, mao: 'martelo', rot: 2.7, esc: 1.2 }); k.com('madeira', () => { for (let j = 0; j < 3; j++) k.bloco('#e0dccf', [-.4, .3 + j * .5, -1.5], [6.4, .05, .4]); for (let i = 0; i < 5; i++) k.bloco('#c4c0b4', [-3.6 + i * 1.6, 0, -1.62], [.06, 1.65, .1]); }); for (let j = 0; j < 3; j++) for (let i = 0; i < 20; i++) k.com('pintura', () => k.bloco(['#e8503a', '#e8b83a', '#4a90c8', '#5aa878'][(i + j * 3) % 4], [-3.4 + i * .31, .35 + j * .5, -1.45], [.2, .22 + (i % 3) * .05, .2])); for (let i = 0; i < 3; i++) k.pessoa([2.1 + i * .65, 0, .4 + (i % 2) * .3], { ...hoje(i + 3), cor: '#a8332a', saia: undefined, calca: '#2f3440', mao: 'mala', corMao: '#a88a60', andando: true, rot: 1.2, esc: 1.2 }); },
    },
    {
      trilho: 'Quem decide', quando: 'Tecnologia e poder', onde: 'Sala e linha', titulo: ['O robô não escolheu', 'nada disso'], luz: 'tarde', chao: 'pedra', fundo: 'galpao', som: ['maquinas'],
      texto: 'Tecnologia não determina um futuro único, nem é neutra nos efeitos: sua aplicação sai de decisões e relações de poder. Contam a escala, o ritmo, a divisão dos ganhos e a proteção. Nem todo posto vai sumir, nem toda perda será compensada.',
      gancho: 'E o trabalho em casa?', camera: { ang: 0, alt: 20, dist: 12.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A decisão', em: [0, 3.2, -.9], nota: 'Pessoas escolhem onde automatizar e quem fica com o ganho.' }, { t: 'A linha', em: [2.6, 1.9, .3], nota: 'Tarefa, ocupação e saldo de empregos são coisas distintas.' }],
      cena: k => { k.com('metal', () => { k.bloco('#6a757c', [0, 1.3, -1.2], [4, .1, 1]); for (const s of [-1, 1]) k.bloco('#5a646a', [s * 1.9, 0, -1.2], [.12, 1.3, .12]); }); k.parede('#bfe0ea', [0, 1.4, -.72], [4, .45, .04]); k.mesa([0, 1.4, -1.15], 1.8, .5, { h: .38, papeis: 3 }); for (let i = 0; i < 4; i++) k.pessoa([-1.35 + i * .9, 1.4, -1.45], { ...executivo(i), braco: i === 1 ? 'alto' : undefined, rot: 0, esc: 1.05 }); esteira(k, .15, 7, (q, i) => q.com('metal', () => q.bloco(['#4a90c8', '#c9703a'][i % 2], [0, 0, 0], [.4, .24, .3])), 8, 10); for (let i = 0; i < 3; i++) robo(k, -2.8 + i * 2.7, -.45, 1, i * 1.3); for (let i = 0; i < 3; i++) k.pessoa([-1.6 + i * 2, 0, .9], { ...operario(i), mao: i === 1 ? 'livro' : undefined, rot: Math.PI, esc: 1.18 }); },
    },
    {
      trilho: 'Novos vínculos', quando: 'Remoto e plataforma', onde: 'Três endereços', titulo: ['Pela tela não se vê', 'se há direitos'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Remoto, por projeto, por plataforma: o formato digital não diz se há emprego ou proteção. Há carteira assinada à distância e há autônomo de renda incerta. Empreender por falta de saída não é o mesmo que escolher autonomia. E a seguridade alcança pouco quem não contribui.',
      gancho: '', camera: { ang: 0, alt: 21, dist: 12.8, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Remoto formal', em: [-2.8, 2.1, 0], nota: 'Emprego com vínculo, exercido à distância e também controlado.' }, { t: 'Por necessidade', em: [.1, 2.1, .2], nota: 'Vender na rua porque faltou alternativa não é sinônimo de autonomia.' }, { t: 'Plataforma', em: [3, 2, .3], nota: 'Escolhe-se o horário; preço e oportunidades, nem sempre.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#e8cfa8', [-2.9, 0, -1.1], [2.5, 1.9, .12]); k.bloco('#dcc09a', [-1.68, 0, -.4], [.1, 1.9, 1.5]); }); posto(k, -2.9, -.2, hoje(1)); k.barraca([.1, 0, -.4], { cor: '#e8703a', carga: 'fruta', rot: 0 }); k.pessoa([.8, 0, .55], { ...hoje(3), rot: -2.5, esc: 1.15 }); k.em([2.9, 0, .3], () => moto(k, hoje(4), '#e8503a', '#2f3a44'), -.3, 1.1); k.lampiao([1.6, 0, -.9]); k.foco = { em: [-1.4, 2.2, 1], forca: 14, cor: '#ffdca8' }; },
    },
  ],
};

export const eticaProtestante: Narrativa = {
  id: 'summary-sociologia-etica-protestante-e-o-espirito-do-capitalismo', nome: 'Ética Protestante e Capitalismo', materia: 'sociologia',
  fecho: 'Os puritanos quiseram trabalhar por vocação. Nós somos obrigados a fazê-lo, e a jaula continua de pé sem a fé que a ergueu.',
  atos: [
    {
      trilho: 'Loja aberta', quando: 'Weber, 1904-1905', onde: 'Rua de comércio', titulo: ['Já ganhou o bastante.', 'E não fechou a porta'], luz: 'tarde', chao: 'pedra', fundo: 'casario', som: ['multidao', 'sino'],
      texto: 'O comerciante poderia fechar ao meio-dia: já ganhou o suficiente. Continua aberto e reinveste. Isso não é ganância, que existe em toda época. É o espírito do capitalismo: o ganho legítimo e metódico como dever, com contabilidade, disciplina e cálculo.',
      gancho: 'De onde vem um dever assim?', camera: { ang: -6, alt: 20, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Só o necessário', em: [-2.7, 2, .4], nota: 'Tradicionalismo: trabalhar até ter o suficiente e parar.' }, { t: 'O reinvestimento', em: [1.5, 2.2, 0], nota: 'Acumular como fim em si, sem gastar em prazer.' }],
      cena: k => { k.casa([1.6, 0, -1.9], { esc: 1.35, parede: '#e8d4a8', teto: '#6a4038' }); k.com('madeira', () => { k.bloco('#7a5236', [1.6, 0, -.2], [2.3, .52, .5]); k.bloco('#8a6240', [1.6, .52, -.2], [2.4, .05, .58]); }); k.pessoa([1.5, 0, -.7], { pele: '#e0b08a', cor: '#23262c', calca: '#23262c', chapeu: 'cartola', rot: 0, esc: 1.32 }); k.livro([1.4, .57, -.15], .22, '#5a3a24', 0); for (let i = 0; i < 3; i++) k.moedas([2.1 + i * .22, .57, -.2], 5 + i * 3, '#d9ae42', .08); k.com('pano', () => { for (let i = 0; i < 4; i++) k.viga(['#7a2b33', '#2f4a6a', '#c9a24a', '#4a6a4a'][i], [.65, .64 + (i > 2 ? .12 : 0), -.35 + (i % 3) * .14], [1.05, .64 + (i > 2 ? .12 : 0), -.35 + (i % 3) * .14], .065); }); k.pessoa([.6, 0, .7], { ...dama(1), rot: 2.5, esc: 1.2 }); k.casa([-2.4, 0, -2], { esc: 1.15, parede: '#d8c49a' }); k.com('madeira', () => { for (let i = 0; i < 5; i++) k.bloco('#5a3a24', [-2.9 + i * .22, 0, -.8], [.2, 1.1, .05]); }); k.pessoa([-2.7, 0, .4], { ...burgues(1), chapeu: 'boina', andando: true, rot: -1.3, esc: 1.25 }); k.barris(3, [3.6, -.3], .35); },
    },
    {
      trilho: 'A angústia', quando: 'Predestinação', onde: 'Capela calvinista', titulo: ['Deus já escolheu.', 'E eu, estou na lista?'], luz: 'noite', chao: 'pedra', fundo: 'pedra', som: ['sino'],
      texto: 'Calvino ensina: Deus já escolheu os salvos, e nada muda isso. Fica a angústia: como saber? O êxito no trabalho, entendido como vocação, Beruf, passa a ser lido como possível sinal da graça. Não causa a salvação: seria apenas um indício dela.',
      gancho: 'O que se faz com o lucro?', camera: { ang: 0, alt: 19, dist: 12, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O pregador', em: [0, 2.8, -.8], nota: 'Nada que se faça altera a escolha divina.' }, { t: 'O fiel', em: [-1.6, 1.9, .5], nota: 'Procura na vida metódica um indício de que foi escolhido.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#5a3a24', [0, 0, -1], .5, .85, .42, 8); k.cilindro('#6a4630', [0, .85, -1], .58, .1, .58, 8); }); k.pessoa([0, .6, -1], { pele: '#e0b08a', cor: '#1f2126', tunica: true, barba: true, braco: 'alto', rot: 0, esc: 1.4 }); k.livro([0, 1.02, -.55], .2, '#4a2a1c', 0); for (let f = 0; f < 2; f++) for (const s of [-1, 1]) { k.com('madeira', () => { k.bloco('#6a4630', [s * 1.9, .2, .15 + f * .85], [2.4, .05, .3]); k.bloco('#5a3a24', [s * 1.9, .25, .3 + f * .85], [2.4, .3, .05]); for (const q of [-1, 1]) k.bloco('#5a3a24', [s * 1.9 + q * 1.1, 0, .15 + f * .85], [.07, .2, .3]); }); for (let i = 0; i < 4; i++) k.pessoa([s * 1.9 - .85 + i * .56, .02, .02 + f * .85], { pele: ['#e0b08a', '#d8a884'][i % 2], cor: ['#2a2c32', '#3a3632', '#33383f'][i % 3], calca: '#23262c', saia: i % 2 ? '#2a2c32' : undefined, chapeu: i % 2 ? 'lenco' : undefined, rot: Math.PI, esc: 1.08 }); } for (const s of [-1, 1]) vela(k, s * 1, .02, -.8); k.foco = { em: [0, 2.8, .2], forca: 22, cor: '#ffd9a0' }; },
    },
    {
      trilho: 'O tecelão', quando: 'Ascese no mundo', onde: 'Oficina', titulo: ['Anota cada gasto,', 'não compra roupa nova'], luz: 'noite', chao: 'pedra', fundo: 'casario', som: ['maquinas'],
      texto: 'O tecelão puritano trabalha do amanhecer ao anoitecer, anota cada gasto e não compra roupa nova. A ascese intramundana condena luxo e ócio: o lucro não vira consumo, vira poupança e reinvestimento. Ninguém ali queria criar o capitalismo. Foi efeito não intencional.',
      gancho: 'Então foi a religião que o criou?', camera: { ang: -6, alt: 20, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O trabalho', em: [-1.9, 2.2, -.2], nota: 'Vocação cumprida com método, do amanhecer ao anoitecer.' }, { t: 'O livro de contas', em: [1.6, 2, .1], nota: 'Cada gasto anotado; sem luxo, o lucro se acumula.' }],
      cena: k => { tear(k, -1.9, -.4, '#c9b48a'); k.pessoa([-1.9, 0, .5], { pele: '#e0b08a', cor: '#33383f', calca: '#23262c', rot: Math.PI, esc: 1.3 }); escrivaninha(k, 1.5, .1, { pele: '#d8a884', cor: '#2a2c32', saia: '#2a2c32', chapeu: 'lenco' }, 1.8); vela(k, 2.1, .52, .1); for (let i = 0; i < 5; i++) k.moedas([2.8 + (i % 3) * .3, 0, .3 + Math.floor(i / 3) * .35], 16 - i * 2, '#d9ae42', .12); k.com('pano', () => { for (let i = 0; i < 6; i++) k.viga(['#7a6a5a', '#4a5a6a', '#8a7a5a'][i % 3], [-3.8, .12 + Math.floor(i / 3) * .2, -.3 + (i % 3) * .24], [-3.2, .12 + Math.floor(i / 3) * .2, -.3 + (i % 3) * .24], .11); }); k.casa([-.2, 0, -2.4], { esc: 1.2, rustica: true, luz: true }); k.foco = { em: [0, 2.3, .9], forca: 18, cor: '#ffce8a' }; },
    },
    {
      trilho: 'A jaula', quando: 'O bisneto', onde: 'Escritório de hoje', titulo: ['A fé foi embora,', 'o relógio ficou'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['maquinas', 'multidao'],
      texto: 'O bisneto trabalha doze horas sem acreditar em predestinação: o mercado não deixa saída. É a jaula de ferro. Weber não diz que a religião causou sozinha o capitalismo, fala em afinidade eletiva: ética e economia se reforçaram, ao lado de comércio, técnica e Estado.',
      gancho: '', camera: { ang: 0, alt: 19, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O bisneto', em: [0, 2.7, 0], nota: 'A disciplina permanece e o sentido religioso desapareceu.' }, { t: 'O tecelão', em: [-2.7, 2, .4], nota: 'Origem de uma conduta não é o que a mantém depois.' }],
      cena: k => { posto(k, 0, .1, executivo(0)); k.com('metal', () => { for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; if (Math.sin(a) > .75 && i % 2) continue; k.viga('#5a626a', [Math.cos(a) * 1.45, 0, .1 + Math.sin(a) * 1], [Math.cos(a) * 1.45, 2, .1 + Math.sin(a) * 1], .02); } for (const y of [.03, 2]) for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, b = (i + 1) / 30 * Math.PI * 2; k.viga('#5a626a', [Math.cos(a) * 1.45, y, .1 + Math.sin(a)], [Math.cos(b) * 1.45, y, .1 + Math.sin(b)], .03); } }); k.pessoa([-2.7, 0, .5], { pele: '#e0b08a', cor: '#33383f', calca: '#23262c', mao: 'livro', corMao: '#5a3a24', rot: 1.1, esc: 1.35 }); torre(k, 3.3, -1.3, 2.7, 1.1); torre(k, -2.6, -1.7, 2.3, 1); k.com('metal', () => k.viga('#4a4f54', [2.6, 0, .4], [2.6, 1.25, .4], .05)); ponteiros(k, 2.6, 1.55, .4, .34, 9); k.foco = { em: [0, 2.6, 1.2], forca: 18, cor: '#e8f0ff' }; },
    },
  ],
};
