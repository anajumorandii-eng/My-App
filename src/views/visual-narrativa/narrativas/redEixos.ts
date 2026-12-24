import type { Narrativa } from '../tipos';
import { cama, cortina, parede } from '../pecasLet';
import { acervo, balao, balcao, eu, porta, praca } from '../pecasLing';
import { folhao } from '../pecasRed';
import { carteira, celular, moto, ponto, posto, quadro } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';
const jaleco = { cor: '#eef0ee', saia: undefined, calca: '#4a5058' } as const;

export const educacaoRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-educacao-e-trabalho', nome: 'Repertório: Educação e Trabalho', materia: 'redacao',
  fecho: 'O mesmo autor serve a temas diferentes, desde que o mecanismo seja reescrito para o problema.',
  atos: [
    {
      trilho: 'O jantar', quando: 'Bourdieu e Passeron, 1970', onde: 'Sala de jantar', titulo: ['A herança', 'que não se vê'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['multidao'],
      texto: 'Vocabulário, livros em casa, familiaridade com museus: a família entrega tudo isso à mesa, sem perceber. Bourdieu e Passeron chamaram de capital cultural, em A reprodução. São recursos herdados que a escola depois cobra como se fossem dons naturais de cada aluno.',
      gancho: 'E o que a escola faz com essa diferença?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Debate à mesa', em: [0, 2.05, .2], nota: 'Quem cresce ouvindo argumento chega à escola já treinado.' }, { t: 'Livros em casa', em: [2.3, 2.45, -1], nota: 'Estão ali desde sempre: parecem parte da mobília.' }],
      cena: k => { k.mesa([0, 0, .4], 2.6, 1, { h: .55, papeis: 0 }); for (const [x, z, r, i] of [[-1.7, .4, 1.4, 6], [1.7, .4, -1.4, 1], [-.65, -.4, .2, 2], [.65, -.4, -.2, 0]] as const) k.pessoa([x, 0, z], { ...eu(i), rot: r, braco: i === 6 ? 'alto' : undefined, esc: i === 0 ? 1.25 : 1.55 }); k.com('liso', () => { for (const [x, z] of [[-.8, .2], [.8, .2], [-.8, .65], [.8, .65], [0, .2]] as const) k.cilindro('#f4f0e4', [x, .55, z], .15, .015, .17, 26); }); k.velas(3, [0, .55, .5], .12); k.estante([2.4, 0, -1.2], 1.6, 2, 0); k.estante([-2.4, 0, -1.2], 1.6, 2, 0); balao(k, 'por que você acha isso?', [-1.2, 1.55, .3], { w: 1.8, h: .36 }); k.foco = { em: [0, 2, 1.3], forca: 10, cor: '#ffd0a0' }; },
    },
    {
      trilho: 'Duas notas', quando: 'Mérito ou origem', onde: 'Sala de aula', titulo: ['A mesma prova,', 'partidas diferentes'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Dois alunos tiram notas diferentes na mesma redação, e só um cresceu ouvindo debates à mesa de jantar. A diferença parece mérito individual, mas tem origem social. É daí que parte a crítica à meritocracia: a corrida foi igual, a largada não.',
      gancho: 'Que aula daria voz aos dois?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Já começou antes', em: [-1.6, 2.1, .2], nota: 'Os degraus da família não aparecem no boletim.' }, { t: 'Começou aqui', em: [1.6, 1.65, .4], nota: 'Mesmo esforço, sem os degraus de baixo. Ninguém viu.' }],
      cena: k => { for (let i = 0; i < 4; i++) k.com('pintura', () => k.bloco([AZUL, VERM, OURO, VERDE][i], [-1.6, i * .13, .2], [1.35 - i * .08, .13, .95 - i * .04])); k.em([-1.6, .52, .2], () => carteira(k, 0, 0, eu(2)), 0); carteira(k, 1.6, .3, eu(0)); k.placa('9,5', [-1.6, .02, .85], { w: .7, h: .36, fundo: PAPEL, tinta: VERDE }); k.placa('5,0', [1.6, .02, .95], { w: .7, h: .36, fundo: PAPEL, tinta: VERM }); quadro(k, 0, -1, 2.6, 4); },
    },
    {
      trilho: 'Freire', quando: 'Pedagogia do Oprimido, 1968', onde: 'Dois jeitos de ensinar', titulo: ['Depositar', 'ou conversar'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'Paulo Freire chama de bancária a educação que deposita conteúdo em alunos passivos, como moeda em cofre. A libertadora constrói conhecimento pelo diálogo com a realidade do estudante. De um lado, cadeiras em fila e silêncio; do outro, uma roda em que todos falam.',
      gancho: 'A lei garante alguma dessas salas?', camera: { ang: 0, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Bancária', em: [-1.9, 2.05, -.2], nota: 'O professor deposita; o aluno guarda e devolve na prova.' }, { t: 'Libertadora', em: [1.9, 2.05, 0], nota: 'O conhecimento nasce da pergunta e da vida de cada um.' }],
      cena: k => { k.com('madeira', () => k.bloco('#6a4630', [0, 0, 0], [.08, 1.2, 2])); k.pessoa([-1.9, 0, -.8], { ...eu(6), rot: 0, mao: 'saco', corMao: '#c8a050', esc: 1.7 }); for (let i = 0; i < 6; i++) { const x = -2.7 + (i % 3) * .8, z = .1 + Math.floor(i / 3) * .7; k.com('pintura', () => { k.bloco('#8a9aa4', [x, 0, z], [.42, .36, .36]); k.bloco('#1a1a1a', [x, .36, z], [.2, .005, .03]); }); k.pessoa([x, .1, z - .25], { ...eu(i), rot: Math.PI, esc: 1.15 }); } for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + .2, x = 1.95 + Math.cos(a) * .95, z = .15 + Math.sin(a) * .62; k.pessoa([x, 0, z], { ...eu(i), rot: Math.atan2(1.95 - x, .15 - z), braco: i % 3 ? undefined : 'alto', esc: 1.3 }); } k.com('palha', () => k.cilindro('#d8b070', [1.95, 0, .15], .4, .02, .4, 34)); k.livro([1.95, .03, .15], .14, VERM); },
    },
    {
      trilho: 'A vaga e a tarde', quando: 'Direito e permanência', onde: 'Portão da escola', titulo: ['A lei garante.', 'E a renda?'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Constituição de 1988, artigo 205: educação é direito de todos e dever do Estado e da família. Mas o jovem precisa trabalhar à tarde para ajudar em casa. O direito existe; a permanência falha. O Pé-de-Meia, de 2024, paga incentivo a estudantes de baixa renda e ataca justamente essa causa.',
      gancho: 'E quando a máquina muda o emprego?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A vaga', em: [-2, 2.45, -.4], nota: 'O portão está aberto: o direito formal existe.' }, { t: 'O incentivo', em: [.3, 1.7, .6], nota: 'Um valor para que ficar na escola seja possível.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e0cba8', [-2, 0, -.95], [2.8, 2.2, .4])); porta(k, -2, -.72, { c: AZUL, aberta: true, w: 1.2, h: 1.55 }); k.placa('ESCOLA', [-2, 1.72, -.72], { w: 1.4, h: .32, fundo: AZUL, tinta: PAPEL }); k.pessoa([-.2, 0, .5], { ...eu(0), rot: -.8, mao: 'livro' }); k.com('pele', () => { k.esfera('#e08aa0', [.65, .34, .6], .3, [1.25, .95, 1], 4); k.esfera('#e08aa0', [1, .36, .62], .13, [.8, .8, .8], 3); for (const [a, b] of [[-.18, -.12], [-.18, .12], [.18, -.12], [.18, .12]]) k.cilindro('#c8708a', [.65 + a, 0, .6 + b], .05, .14, .05, 14); }); k.moedas([.6, .63, .6], 2, '#e8c040', .09); k.mercado(1, [2.4, -.2]); k.pessoa([1.75, 0, .7], { ...eu(3), rot: -1.2, mao: 'saco' }); },
    },
    {
      trilho: 'A automação', quando: 'Emprego juvenil', onde: 'Galpão automatizado', titulo: ['A vaga', 'que encolhe'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Tema: o impacto da automação sobre o emprego juvenil. Entram a requalificação e a informalidade. O jovem sem formação técnica disputa vagas que encolhem e acaba em ocupações sem proteção. Ocupações repetitivas tendem a diminuir, e requalificar vira problema público.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Repetitivo', em: [-1.6, 2.2, -.1], nota: 'A máquina assume primeiro a tarefa que se repete.' }, { t: 'Sem proteção', em: [2.2, 1.85, .4], nota: 'Do lado de fora, trabalho sem contrato nem direito.' }],
      cena: k => { k.com('metal', () => { k.bloco('#3a4046', [-1.4, .38, .3], [3.4, .1, .7]); for (let i = 0; i < 4; i++) k.viga('#5a6066', [-2.9 + i, 0, .3], [-2.9 + i, .4, .3], .045); }); for (let i = 0; i < 5; i++) k.vivo(() => k.com('madeira', () => k.bloco('#c99a64', [0, 0, 0], [.3, .24, .3])), (g, t) => { g.position.set(-3 + ((t * .25 + i * .68) % 3.4), .48, .3); }); for (const x of [-2.2, -.8]) k.em([x, 0, -.5], () => k.com('metal', () => { k.cilindro('#e08a2e', [0, 0, 0], .24, .4, .2, 26); k.vivo(() => { k.viga('#e08a2e', [0, 0, 0], [0, .85, .15], .09, 8); k.esfera('#3a4046', [0, .85, .15], .12, [1, 1, 1], 3); k.viga('#e08a2e', [0, .85, .15], [0, .55, .75], .07, 8); k.viga('#8a9298', [0, .55, .75], [0, .32, .78], .04, 8); }, (g, t) => { g.position.set(0, .4, 0); g.rotation.y = Math.sin(t * .8 + x) * .5; }); })); k.pessoa([.75, 0, .5], { ...eu(1), rot: -.8, mao: 'livro' }); k.em([2.1, 0, .35], () => moto(k, { ...eu(0) }), 0); },
    },
  ],
};

export const educacaoTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-de-redacao-educacao-e-trabalho', nome: 'Tema: Educação e Trabalho', materia: 'redacao',
  fecho: 'Transforme o tema em pergunta. A tese é a resposta, e a proposta age sobre ela.',
  atos: [
    {
      trilho: 'A pergunta', quando: 'Evasão no ensino médio', onde: 'Corredor da escola', titulo: ['Por que sai?', 'O que o faria ficar?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Caminhos para combater a evasão no ensino médio brasileiro.” Vire pergunta: por que o jovem sai, e o que o faria ficar? “Ensino médio” exclui a universidade; “brasileiro” pede instituições daqui. Nomear o fator impede que o texto vire uma lista de tudo.',
      gancho: 'Qual é a primeira resposta?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Cadeira vazia', em: [.45, 1.05, .75], nota: 'O problema não é a escola em geral: é esta ausência.' }, { t: 'A saída', em: [2.4, 2.35, -.3], nota: 'Renda, distância, violência, currículo: escolha o fator.' }],
      cena: k => { quadro(k, -.8, -1.1, 2.6, 4); for (let i = 0; i < 6; i++) { const x = -2.4 + (i % 3) * 1.25, z = -.1 + Math.floor(i / 3) * .85; carteira(k, x, z, i === 5 || i === 2 ? undefined : eu(i)); } porta(k, 2.5, -.7, { c: OURO, aberta: true, w: 1.1, h: 1.7 }); k.pessoa([2, 0, .3], { ...eu(0), rot: 2.6, andando: true, mao: 'saco' }); },
    },
    {
      trilho: 'A obra', quando: 'Argumento socioeconômico', onde: 'Canteiro, de manhã', titulo: ['Ajudante', 'de pedreiro'], luz: 'dia', chao: 'lama', fundo: 'bairro', som: ['maquinas'],
      texto: 'O jovem começa como ajudante de pedreiro para completar a renda e passa a faltar às aulas da manhã. A escola concorre com uma necessidade imediata, e a frequência cai antes do abandono. O agente deste argumento é a família que precisa do dinheiro.',
      gancho: 'E o que a escola oferece a quem fica?', camera: { ang: -5, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Renda agora', em: [-.9, 1.95, .4], nota: 'O salário da semana entra na conta da casa.' }, { t: 'Aula perdida', em: [2.4, 1.9, -.5], nota: 'A falta vem primeiro; o abandono chega depois.' }],
      cena: k => { k.com('tijolo', () => { for (let j = 0; j < 7; j++) for (let i = 0; i < 8 - Math.max(0, j - 3) * 2; i++) k.bloco('#b0603f', [-3.1 + i * .36 + (j % 2) * .17, j * .19, -.7], [.33, .17, .22]); }); k.com('madeira', () => { for (const x of [-2.6, -1]) k.viga('#a87a4a', [x, 0, -.3], [x, 1.9, -.3], .04); k.bloco('#a87a4a', [-1.8, 1.1, -.35], [2, .05, .4]); }); k.pessoa([-1.8, 1.15, -.35], { ...eu(6), chapeu: 'capacete', rot: 2.8, esc: 1.4 }); k.pessoa([-.9, 0, .4], { ...eu(0), chapeu: 'capacete', rot: -1, mao: 'saco' }); k.sacos(4, [.3, .7], .3); k.com('terra', () => k.cone('#b8a078', [.6, 0, -.4], .55, .4, 26)); k.casa([2.5, 0, -1], { esc: .85, parede: '#e8d8a8', teto: '#4a6a8a' }); k.placa('Escola', [2.5, .82, -.5], { w: .85, h: .24, fundo: AZUL, tinta: PAPEL }); k.em([2.2, 0, .5], () => carteira(k, 0, 0), .2); },
    },
    {
      trilho: 'O currículo', quando: 'Argumento institucional', onde: 'Aula da tarde', titulo: ['A aula', 'que não fala com ele'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Segundo argumento, outro agente: a escola. A educação bancária de Paulo Freire explica por que um currículo que não dialoga com a vida do estudante reduz o sentido de permanecer. Se os dois parágrafos tratassem do mesmo fator, a competência 3 empobrecia.',
      gancho: 'Quem responde a cada causa?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O conteúdo', em: [-1.4, 2.55, -.9], nota: 'Passa no quadro sem tocar na vida de ninguém.' }, { t: 'O pensamento', em: [1.6, 2.5, .2], nota: 'O estudante já está em outro lugar, no trabalho.' }],
      cena: k => { quadro(k, -1.4, -1, 2.8, 5); k.pessoa([.3, 0, -.7], { ...eu(6), rot: -2.2, braco: 'alto' }); for (let i = 0; i < 3; i++) carteira(k, -2.2 + i * 1.1, .45, eu(i + 1), Math.PI); carteira(k, 1.6, .5, eu(0)); balao(k, 'e o meu trabalho?', [1.7, 1.55, .3], { w: 1.6, h: .4, pensa: true }); },
    },
    {
      trilho: 'A busca ativa', quando: 'Cinco faltas', onde: 'Porta da família', titulo: ['Alguém', 'bate à porta'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['passaros'],
      texto: '“As secretarias estaduais devem implantar busca ativa de alunos faltosos, por meio de equipes que visitem as famílias após cinco faltas consecutivas, a fim de evitar o abandono antes que ele se consolide.” As cinco faltas são o detalhamento: tornam a ação verificável.',
      gancho: 'E a causa da renda, quem responde?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Cinco faltas', em: [-2.1, 2.1, .1], nota: 'Um número concreto dispara a visita da equipe.' }, { t: 'A visita', em: [.4, 1.85, .5], nota: 'Chega antes que a falta vire abandono de vez.' }],
      cena: k => { k.casa([2, 0, -.7], { esc: 1.25, parede: '#d8a878' }); k.pessoa([1.55, 0, .45], { ...eu(6), rot: -1.2 }); k.pessoa([2.4, 0, .55], { ...eu(0), rot: -1, esc: 1.45 }); k.pessoa([.1, 0, .5], { ...eu(1), rot: 1.3, mao: 'livro' }); k.pessoa([-.55, 0, .3], { ...eu(3), rot: 1.3 }); k.com('madeira', () => k.bloco('#6a4630', [-2.1, .55, -.2], [1.5, 1.1, .06])); for (let i = 0; i < 10; i++) { const x = -2.65 + (i % 5) * .275, y = 1.2 - Math.floor(i / 5) * .42; k.bloco(PAPEL, [x, y, -.16], [.24, .3, .015]); if (i > 4) k.com('pintura', () => { k.viga(VERM, [x - .07, y + .08, -.145], [x + .07, y + .22, -.145], .016); k.viga(VERM, [x + .07, y + .08, -.145], [x - .07, y + .22, -.145], .016); }); } k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#6a4630', [-2.1 + s * .6, 0, -.25], [-2.1 + s * .6, .6, -.22], .04); }); },
    },
    {
      trilho: 'Duas frentes', quando: 'Renda e currículo', onde: 'Escola aberta à noite', titulo: ['Trabalho local', 'na sala de aula'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Para a renda, transferência condicionada à frequência, como o Pé-de-Meia já faz, ampliada ou articulada a outra medida. Para o currículo distante, formação docente e itinerários ligados ao trabalho local. Cada causa apontada no desenvolvimento recebeu a sua ação.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Renda', em: [-2.2, 1.85, .3], nota: 'O incentivo depende da presença na aula. E a sustenta.' }, { t: 'Sentido', em: [1.2, 2.1, .2], nota: 'O ofício da região vira matéria de estudo. Faz ficar.' }],
      cena: k => { balcao(k, -2.2, .2, eu(2), 1.3); k.moedas([-1.85, .56, .3], 6, '#e8c040', .08); k.pessoa([-1.7, 0, 1], { ...eu(0), rot: Math.PI + .3, mao: 'livro' }); k.mesa([1.2, 0, .3], 2.4, .95, { h: .52, papeis: 1 }); k.com('madeira', () => { k.bloco('#c99a64', [.7, .52, .3], [.55, .4, .4]); k.cone('#a8583c', [.7, .92, .3], .42, .28, 4, .785); }); k.com('metal', () => { k.engrenagem('#c8a050', [1.7, .85, .25], .26, .5); }); for (let i = 0; i < 4; i++) k.pessoa([.2 + i * .68, 0, -.35], { ...eu(i), rot: .2 - i * .15, chapeu: i === 1 ? 'capacete' : undefined }); quadro(k, 1.2, -1.2, 2.2, 3); k.foco = { em: [.8, 2.2, 1.3], forca: 10, cor: '#ffe0b0' }; },
    },
  ],
};

export const abstratoRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-temas-abstratos', nome: 'Repertório: Temas Abstratos', materia: 'redacao',
  fecho: 'Abstração sem exemplo é vaga. Exemplo sem conceito é crônica.',
  atos: [
    {
      trilho: 'A gaiola', quando: 'Que liberdade?', onde: 'Descampado', titulo: ['Uma palavra,', 'três portas'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: 'O tema pede os limites da liberdade. Mas liberdade é ausência de impedimento? Capacidade efetiva de escolher? Autonomia moral? Cada sentido leva a uma tese diferente. Por isso o primeiro trabalho do tema abstrato é escolher um sentido e declará-lo na introdução.',
      gancho: 'O que muda quando se escolhe?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Sem impedimento', em: [-2.1, 2.45, 0], nota: 'A porta está aberta: ninguém barra a passagem.' }, { t: 'Poder escolher', em: [0, 2.7, -.2], nota: 'Porta aberta e, também, meios para atravessá-la.' }, { t: 'Autonomia', em: [2.1, 2.45, 0], nota: 'Ser a própria pessoa a dar a si a sua regra.' }],
      cena: k => { const g = (x: number, z: number, aberta: boolean) => k.em([x, 0, z], () => { k.com('metal', () => { k.cilindro('#8a7040', [0, 0, 0], .72, .06, .72, 34); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + .2; if (aberta && a > 1.1 && a < 2) continue; k.viga('#b8963c', [Math.cos(a) * .68, .05, Math.sin(a) * .68], [Math.cos(a) * .68, 1.35, Math.sin(a) * .68], .018); k.viga('#b8963c', [Math.cos(a) * .68, 1.35, Math.sin(a) * .68], [0, 1.85, 0], .018); } k.anel('#b8963c', [0, 1.35, 0], .68, .025); k.anel('#b8963c', [0, .7, 0], .68, .015, [Math.PI / 2, 0, 0], aberta ? .1 : 6.28); k.esfera('#b8963c', [0, 1.9, 0], .07, [1, 1, 1], 2); }); }); g(-2.1, 0, true); k.pessoa([-2.1, .06, 0], { ...eu(0), rot: 0, esc: 1.4 }); g(0, -.3, true); k.pessoa([.35, 0, .75], { ...eu(1), rot: .3, andando: true }); k.pessoa([2.1, 0, .1], { ...eu(6), rot: 0, mao: 'livro', esc: 1.65 }); k.com('pedra', () => k.anel('#b8b0a0', [2.1, .02, .1], .75, .05)); },
    },
    {
      trilho: 'O percurso', quando: 'Liberdade na era digital', onde: 'Praça das telas', titulo: ['A definição', 'escolhe a rua'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Quem define liberdade como ausência de regra conclui que toda moderação é censura. Quem a define como condição efetiva de escolha pode concluir que algoritmos manipuladores a reduzem. A definição da introdução não é enfeite: ela decide o percurso do texto inteiro.',
      gancho: 'Que vozes ajudam a pensar isso?', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Sem regra', em: [-2, 2.45, 0], nota: 'Desta definição, moderar já parece censurar.' }, { t: 'Escolha real', em: [2, 2.45, 0], nota: 'Desta, o algoritmo que manipula também aprisiona.' }],
      cena: k => { celular(k, [-2, .1, -.4], 1.2); celular(k, [2, .1, -.4], 1.2, ['#5a6a7a', '#5a6a7a', '#f0b83a', '#5a6a7a']); k.pessoa([-1.7, 0, .6], { ...eu(0), rot: 2.7, braco: 'alto' }); k.pessoa([1.6, 0, .6], { ...eu(1), rot: -2.7 }); k.com('metal', () => { for (let i = 0; i < 4; i++) k.viga('#c8a050', [1.55 + i * .28, 2.2, -.2], [1.45 + i * .05, .95, .55], .008); }); k.lampiao([0, 0, -.9]); k.com('calcada', () => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.bloco('#c8c0b0', [s * (.25 + i * .32), .01, 1.15 - i * .17], [.3, .015, .28], [0, s * .45, 0]); }); },
    },
    {
      trilho: 'As vozes', quando: 'Filosofia e Sociologia', onde: 'Biblioteca', titulo: ['Um autor', 'para cada função'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento', 'fogo'],
      texto: 'Berlin separou liberdade negativa e positiva em 1958. Kant: autonomia é dar a si a própria lei moral. Platão e as sombras da caverna. Sartre: estamos condenados a ser livres. Bauman e os vínculos frágeis. Escolha um por função e gaste duas ou três frases explicando.',
      gancho: 'Qual deles entende o cansaço?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A caverna', em: [-2.1, 2.35, -.4], nota: 'Aparência e conhecimento: sombras tomadas por coisas.' }, { t: 'Ler, não citar', em: [1.6, 1.95, .4], nota: 'Diga o que o autor afirma e por que isso importa aqui.' }],
      cena: k => { acervo(k, -1.6, 4); k.com('rocha', () => { k.bloco('#4a4038', [-2.1, 0, -.75], [2, 1.9, .3]); }); k.com('pintura', () => k.bloco('#e0b060', [-2.1, .5, -.58], [1.6, 1.1, .02])); for (let i = 0; i < 3; i++) k.com('pintura', () => { const x = -2.6 + i * .5; k.bloco('#2a1c12', [x, .55, -.56], [.18, .5, .01]); k.esfera('#2a1c12', [x, 1.15, -.56], .1, [1, 1, .06], 2); }); k.fogo([-2.1, 0, .55], .2); for (let i = 0; i < 2; i++) k.pessoa([-2.65 + i * 1.1, 0, .2], { ...eu(i), rot: Math.PI, esc: 1.2 }); k.mesa([1.5, 0, .4], 2, .8, { h: .52, papeis: 1 }); for (let i = 0; i < 5; i++) k.com('pintura', () => k.bloco([VERM, AZUL, OURO, VERDE, ROXO][i], [.85, .52 + i * .08, .35], [.5, .075, .36], [0, i * .12, 0])); k.livro([1.6, .54, .4], .17, ROXO); k.pessoa([1.6, 0, -.2], { ...eu(1), rot: 0 }); },
    },
    {
      trilho: 'O domingo', quando: 'Han, 2010', onde: 'Quarto de estudante', titulo: ['Doze horas', 'e culpa'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“A sociedade contemporânea transforma o descanso em culpa.” Âncora: a estudante que estuda doze horas e se sente preguiçosa no domingo. Nenhum chefe cobra; a cobrança vem dela mesma. Retorno ao conceito: é o que Han chama de autoexploração. Afirmar, ancorar, voltar.',
      gancho: 'E se faltar um dos três tempos?', camera: { ang: -4, alt: 15, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A âncora', em: [-2.7, 1.45, .3], nota: 'Uma cena concreta torna o conceito verificável.' }, { t: 'O domingo', em: [1.9, 2.55, -.8], nota: 'Lá fora é dia de descanso; aqui dentro, de culpa.' }],
      cena: k => { parede(k, -1.2, 6.6, '#c8b090', 2.5); cortina(k, 1.9, -1.15); k.mesa([-1.2, 0, .4], 1.7, .75, { h: .52, papeis: 3 }); k.pessoa([-1.2, 0, -.1], { ...eu(1), rot: 0, braco: 'baixo' }); for (const [x, n] of [[-1.85, 7], [-.6, 5]] as const) for (let i = 0; i < n; i++) k.com('pintura', () => k.bloco([VERM, AZUL, VERDE, OURO, ROXO][i % 5], [x + (i % 2) * .03, .52 + i * .075, .3], [.42, .07, .3])); k.relogio([-1.2, 1.95, -1.1], .32, 7); k.em([2.1, 0, .1], () => cama(k, 0, 0, { c: '#a8583c', rot: 0 })); },
    },
    {
      trilho: 'O par', quando: 'Trabalho e felicidade', onde: 'Escritório, tarde da noite', titulo: ['Ninguém obriga,', 'ninguém para'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Tema: a relação entre trabalho e felicidade. Han explica por que o trabalhador que se diz livre adoece: ninguém o obriga, ele próprio se cobra mais. Bauman explica a instabilidade dos vínculos de trabalho. Dois autores, duas funções, e o parágrafo sempre volta ao conceito.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Han', em: [-1.5, 1.85, .2], nota: 'O chefe desapareceu da sala e foi morar na cabeça.' }, { t: 'Bauman', em: [1.9, 1.85, .2], nota: 'A mesa ao lado já está vazia: o vínculo era provisório.' }],
      cena: k => { posto(k, -1.5, .3, eu(0)); posto(k, .3, -.5); posto(k, 1.9, .3); k.caixas(2, [2.7, .8], .2); k.pessoa([2.9, 0, -.2], { ...eu(1), rot: 1.2, andando: true, mao: 'mala' }); k.relogio([0, 2, -1.6], .4, 11); k.foco = { em: [-1.5, 1.7, 1.2], forca: 8, cor: '#a8c8ff' }; },
    },
  ],
};

export const abstratoTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-abstrato-de-redacao', nome: 'Tema Abstrato', materia: 'redacao',
  fecho: 'O conceito diz sobre o que escrever. O verbo diz o que fazer com ele.',
  atos: [
    {
      trilho: 'O verbo', quando: 'Discuta, analise', onde: 'Oficina', titulo: ['O mesmo erro,', 'duas ferramentas'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Discuta a importância do erro na formação humana” pede que se mostre por que o erro é necessário. “Analise os limites da tolerância ao erro” pede até onde ele é aceitável. O conceito é igual; o verbo muda a ferramenta. Sublinhe o verbo e transforme-o em pergunta.',
      gancho: 'E quem usou a ferramenta errada?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Discuta', em: [-1.8, 2.3, 0], nota: 'Mostrar por que o erro faz falta a quem aprende.' }, { t: 'Analise', em: [1.8, 2.3, 0], nota: 'Medir até onde o erro cabe e quando deixa de caber.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#8a5f3c', [0, .5, .1], [5.2, .1, 1]); for (const x of [-2.4, 2.4]) for (const z of [-.3, .5]) k.bloco('#6a4630', [x, 0, z], [.14, .5, .14]); }); k.com('metal', () => { k.viga('#8a9298', [-2.1, 1.3, .1], [-1.5, 1.3, .1], .13, 8); }); k.com('madeira', () => k.viga('#b8864a', [-1.8, .6, .1], [-1.8, 1.25, .1], .04, 8)); k.com('metal', () => { k.bloco('#c8a040', [1.8, .6, .1], [1.2, .16, .04]); for (let i = 0; i < 13; i++) k.bloco('#2a2a2a', [1.23 + i * .095, .68, .125], [.01, i % 3 ? .05 : .08, .004]); }); k.vivo(() => k.com('metal', () => { k.bloco('#6a7278', [0, 0, .03], [.08, .5, .05]); k.bloco('#6a7278', [.08, .02, .03], [.2, .06, .05]); }), (g, t) => g.position.set(1.75 + Math.sin(t * .8) * .35, .56, .12)); k.placa('discuta', [-1.8, .02, .7], { w: 1.2, h: .34, fundo: VERM, tinta: PAPEL }); k.placa('analise', [1.8, .02, .7], { w: 1.2, h: .34, fundo: AZUL, tinta: PAPEL }); k.pessoa([-.55, 0, -.65], { ...eu(0), rot: -.4 }); k.pessoa([.55, 0, -.65], { ...eu(1), rot: .4 }); },
    },
    {
      trilho: 'O elogio', quando: 'Compreensão parcial', onde: 'Palanque', titulo: ['Bonito,', 'e fora do pedido'], luz: 'tarde', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'O tema era “os limites da tolerância ao erro”, e o estudante elogiou o erro do começo ao fim. O texto é coerente, mas executa outra operação. A banca lê como compreensão parcial. Antes de planejar, confira: a tese responde à pergunta do verbo?',
      gancho: 'Como montar um tema sem chão?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O elogio', em: [-.9, 2.45, -.2], nota: 'Aplaude o conceito e esquece o que foi pedido.' }, { t: 'Os limites', em: [2.3, 1.95, .2], nota: 'A régua da pergunta ficou encostada, sem uso.' }],
      cena: k => { k.palanque([-.9, 0, -.4], 2.1, '#a87a4a', VERM); k.pessoa([-.9, .42, -.35], { ...eu(0), rot: 0, braco: 'alto', esc: 1.7 }); balao(k, 'viva o erro!', [-.1, 1.75, -.2], { w: 1.3, h: .4 }); for (let i = 0; i < 6; i++) k.pessoa([-2.6 + i * .7, 0, .75 + (i % 2) * .25], { ...eu(i + 1), rot: Math.PI, esc: 1.3 }); k.com('madeira', () => k.bloco('#d8b050', [2.4, 0, .1], [.26, 1.7, .06], [0, 0, -.1])); for (let i = 0; i < 15; i++) k.bloco('#3a2a1a', [2.33 + i * .011, .1 + i * .105, .135], [i % 5 ? .08 : .15, .012, .004]); k.pessoa([2.95, 0, .5], { ...eu(6), rot: -1 }); },
    },
    {
      trilho: 'O conceito', quando: 'Introdução e tese', onde: 'Praça pública', titulo: ['Falar sem', 'censura prévia'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'Tema: os limites da liberdade de expressão. A introdução define: direito de manifestar opiniões sem censura prévia. E afirma a tese: esse direito convive com responsabilidade sobre danos a terceiros. O primeiro parágrafo mostra o conceito vivo, no debate público das redes.',
      gancho: 'Onde ele encontra um limite?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O direito', em: [-1.5, 2.1, .1], nota: 'Qualquer pessoa sobe no caixote e fala. Sem pedir.' }, { t: 'O debate', em: [1.6, 1.95, .4], nota: 'Hoje a praça também cabe na tela do celular.' }],
      cena: k => { praca(k, -1.2); for (const [x, i] of [[-1.5, 1], [.3, 0], [2, 3]] as const) { k.com('madeira', () => k.bloco('#a87a4a', [x, 0, .1], [.55, .3, .45])); k.pessoa([x, .3, .1], { ...eu(i), rot: 0, braco: 'alto' }); } balao(k, 'eu acho que…', [-.8, 1.45, .1], { w: 1.05, h: .34 }); balao(k, 'discordo!', [.95, 1.5, .1], { w: .9, h: .34, fundo: '#f0d0c0' }); for (let i = 0; i < 6; i++) k.pessoa([-2.4 + i * .95, 0, .95], { ...eu(i + 2), rot: Math.PI + (i % 3 - 1) * .4, esc: 1.25 }); },
    },
    {
      trilho: 'O dano', quando: 'Mill, 1859', onde: 'Rua dividida', titulo: ['O braço livre', 'e o rosto do outro'], luz: 'tarde', chao: 'cidade', fundo: 'antiga', som: ['vento'],
      texto: 'John Stuart Mill, em Sobre a liberdade: a liberdade de um termina onde causa dano a outro. É o princípio do dano, e entra no segundo parágrafo como tensão. Do conceito à experiência, da experiência ao limite. Se os dois parágrafos dissessem o mesmo, faltaria esse movimento.',
      gancho: 'E como fechar sem repetir?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Livre', em: [-1.4, 2.05, .2], nota: 'Enquanto só diz respeito a si, ninguém interfere.' }, { t: 'A fronteira', em: [.2, 1.35, .5], nota: 'O ponto em que o ato passa a ferir outra pessoa.' }, { t: 'O outro', em: [1.8, 2.05, .2], nota: 'Também tem direitos, e eles começam aqui.' }],
      cena: k => { k.com('pintura', () => { k.cilindro('#6a9ac0', [-1.4, .005, .25], 1.45, .012, 1.45, 48); k.cilindro('#d89a80', [1.8, .008, .25], 1.45, .012, 1.45, 48); }); k.pessoa([-1.4, .02, .25], { ...eu(0), rot: 1.2, braco: 'alto', esc: 1.75 }); k.pessoa([1.8, .02, .25], { ...eu(1), rot: -1.2, esc: 1.75 }); k.com('metal', () => { for (let i = 0; i < 5; i++) k.cilindro('#c8302a', [.2, .01, -.9 + i * .5], .05, .55, .05, 16); }); for (let i = 0; i < 4; i++) k.viga('#e8d8b0', [.2, .5, -.9 + i * .5], [.2, .5, -.4 + i * .5], .018); },
    },
    {
      trilho: 'O fecho', quando: 'Com ou sem intervenção', onde: 'Tribuna', titulo: ['Proteger o debate,', 'não o dano'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Sem intervenção: “a liberdade de expressão não se mede pela ausência de limites, mas pela capacidade de proteger o debate sem proteger o dano”. Com intervenção, o conceito ganha alvo: transparência na moderação de conteúdo, com agente, meio e finalidade. Quem decide é o comando.',
      gancho: '', camera: { ang: -4, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Só reflexão', em: [-1.7, 2.6, -.2], nota: 'Retoma a tese com a tensão resolvida, sem campanha.' }, { t: 'Com proposta', em: [1.7, 2.6, -.2], nota: 'Age sobre uma manifestação concreta do conceito.' }],
      cena: k => { folhao(k, [-1.7, .6, -.3], { w: 1.4, h: 1.65, linhas: 11, marcas: { 8: '#a8c8e0', 9: '#a8c8e0', 10: '#a8c8e0' } }); folhao(k, [1.7, .6, -.3], { w: 1.4, h: 1.65, linhas: 11, marcas: { 7: '#a8d8c0', 8: '#a8d8c0', 9: '#a8d8c0', 10: '#a8d8c0' } }); k.balanca([0, 0, -.1], .08, .95); k.pessoa([-2.8, 0, .4], { ...eu(0), rot: 1 }); k.pessoa([2.8, 0, .4], { ...eu(1), rot: -1 }); },
    },
  ],
};

export const corpoRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-corpo-saude-e-sexualidade', nome: 'Repertório: Corpo e Saúde', materia: 'redacao',
  fecho: 'Prepare dois conceitos e dois marcos. A linguagem respeitosa também é parte do argumento.',
  atos: [
    {
      trilho: 'A mesma asma', quando: 'Determinantes sociais', onde: 'Dois quartos', titulo: ['Doença igual,', 'desfecho não'], luz: 'dia', chao: 'palco', fundo: 'pedra', som: ['vento'],
      texto: 'Duas crianças com a mesma asma: uma em casa ventilada, outra em cômodo úmido e sem janela. Renda, escolaridade, moradia, saneamento e acesso a serviços decidem parte do desfecho. São os determinantes sociais da saúde. Adoecer não é só questão biológica, nem de escolha.',
      gancho: 'E quando o Estado conta os corpos?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Ventilada', em: [-1.75, 2.5, -.4], nota: 'Janela aberta, ar seco, posto de saúde por perto.' }, { t: 'Úmido', em: [1.75, 2.5, -.4], nota: 'O mofo da parede entra no pulmão toda noite.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#e8dcc0', [-1.75, 0, -1], [3.2, 2.3, .1]); k.bloco('#7a7a6a', [1.75, 0, -1], [3.2, 2.3, .1]); k.bloco('#c8b898', [0, 0, -.1], [.12, 2.3, 1.9]); }); k.caixilho([-2.3, .95, -.94], 1, 1, { luz: true }); for (let i = 0; i < 16; i++) k.com('liso', () => k.esfera(i % 2 ? '#4a5a42' : '#3f4a3a', [k.sorte(.6, 3), k.sorte(.3, 2), -.94], k.sorte(.08, .22), [1.2, 1, .04], 2)); cama(k, -1.75, .1, { c: '#6aa0c0', quem: eu(1) }); cama(k, 1.75, .1, { c: '#7a6a5a', quem: eu(0) }); k.com('vidro', () => k.cilindro('#5a7a7a', [2.4, .005, .95], .5, .012, .5, 34)); k.jarro([-.5, 0, .7], 1.2, '#4a8a6a'); k.moita([-.5, .35, .7], .35); },
    },
    {
      trilho: 'As taxas', quando: 'Biopoder, em Foucault', onde: 'Repartição de saúde', titulo: ['A vida', 'em colunas'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Biopoder, em Foucault, designa a gestão estatal da vida das populações por meio de taxas, normas e campanhas. Escolha pelo mecanismo do recorte: desigualdade de acesso pede determinantes sociais; norma sobre o corpo pede Foucault. Trocar um pelo outro desfaz o argumento.',
      gancho: 'Que marcos dão chão a isso?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A norma', em: [-1.9, 2.4, -.1], nota: 'Uma régua diz que corpo está dentro do esperado.' }, { t: 'A taxa', em: [1.9, 2.55, -.5], nota: 'A população vira número, curva e campanha.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#c8a870', [-1.9, 0, -.2], [.5, 2, .06]); k.bloco('#8a5f3c', [-1.9, 0, .1], [.9, .06, .7]); k.bloco('#8a5f3c', [-1.9, 1.15, 0], [.45, .05, .4]); }); for (let i = 0; i < 19; i++) k.bloco('#2a1a10', [-2.02, .1 + i * .1, -.165], [i % 5 ? .12 : .24, .012, .004]); k.pessoa([-1.9, .06, .1], { ...eu(0), rot: 0, esc: 1.6 }); k.pessoa([-1.05, 0, .3], { ...eu(1), ...jaleco, rot: -1.2, mao: 'livro' }); k.colunas([AZUL, OURO, VERM, VERDE, ROXO], [.6, 1.1, .8, 1.5, 1.9], [1.9, -.5], .48); k.mesa([1.7, 0, .6], 1.6, .6, { h: .5, papeis: 3 }); k.estante([-3.1, 0, -1.2], 1.2, 2, 0); for (let i = 0; i < 3; i++) k.pessoa([.35 + i * .02, 0, -.7 + i * .55], { ...eu(i + 2), rot: -1.4, esc: 1.35 }); },
    },
    {
      trilho: 'O SUS', quando: '1988, 1990, 2001', onde: 'Posto e estrada', titulo: ['Universal', 'a duas horas daqui'], luz: 'dia', chao: 'lama', fundo: 'campos', som: ['vento', 'maquinas'],
      texto: 'O SUS nasce da Constituição de 1988 e da Lei 8.080/1990: universalidade, integralidade, equidade. A Reforma Psiquiátrica, de 2001, trocou manicômios por uma rede com os Caps. Mas o Caps mais próximo fica a duas horas de ônibus. O direito está escrito; o acesso falha.',
      gancho: 'E o que pesa sobre quem adoece?', camera: { ang: 4, alt: 16, dist: 12.6, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O ponto', em: [-2, 2.2, .1], nota: 'A espera do ônibus faz parte do tratamento.' }, { t: 'O Caps', em: [2.6, 1.85, -.9], nota: 'O serviço existe. O caminho até ele, quase não.' }],
      cena: k => { ponto(k, -2, .1); k.pessoa([-2.3, 0, .35], { ...eu(6), rot: .6 }); k.pessoa([-1.6, 0, .4], { ...eu(1), rot: .8, mao: 'saco' }); k.com('terra', () => { for (let i = 0; i < 13; i++) k.cilindro('#9a7a54', [-3.4 + i * .52, .003 + i * .0005, 1 - i * .13], .48 - i * .02, .012, .48 - i * .02, 28); }); k.com('reboco', () => k.bloco('#e8f0ec', [2.7, 0, -1.2], [1.2, .85, .6])); k.com('telha', () => k.bloco('#a8583c', [2.7, .85, -1.2], [1.35, .1, .75])); k.placa('CAPS', [2.7, .5, -.88], { w: .7, h: .25, fundo: VERDE, tinta: PAPEL }); k.arvore([-.3, 0, -1.2], 1); k.cerca([-1, -.6], [2, -1.5]); },
    },
    {
      trilho: 'O estigma', quando: 'Goffman', onde: 'Praça', titulo: ['A marca', 'que afasta'], luz: 'tarde', chao: 'pedra', fundo: 'bairro', som: ['multidao'],
      texto: 'Tema: o estigma associado às doenças mentais. Erving Goffman define estigma como marca social que desqualifica quem a carrega. A pessoa continua a mesma; o banco ao lado é que esvazia. Junto da Reforma Psiquiátrica, o conceito explica por que pedir ajuda ainda custa.',
      gancho: 'E a marca que o espelho impõe?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, .95, 0] },
      rotulos: [{ t: 'A pessoa', em: [-.4, 1.85, .3], nota: 'Tem nome, história e um tratamento em curso.' }, { t: 'A distância', em: [1.9, 1.95, .3], nota: 'Não vem da doença: vem do olhar dos outros.' }],
      cena: k => { praca(k, -1.3); for (const x of [-.4, 1]) k.com('madeira', () => { k.bloco('#9a7048', [x, .28, .2], [1.2, .05, .4]); k.bloco('#9a7048', [x, .5, 0], [1.2, .28, .05]); for (const s of [-1, 1]) k.bloco('#4a4e52', [x + s * .5, 0, .2], [.06, .3, .36]); }); k.pessoa([-.4, .05, .3], { ...eu(1), rot: 0, sentada: true }); for (let i = 0; i < 3; i++) k.pessoa([2 + i * .5, 0, .2 + (i % 2) * .4], { ...eu(i + 2), rot: -1.3 + i * .2 }); for (let i = 0; i < 2; i++) k.pessoa([-2.8 + i * .55, 0, .4], { ...eu(i * 3), rot: 1.2 }); k.com('pintura', () => k.cilindro('#d8a080', [-.4, .006, .35], .95, .01, .95, 42)); },
    },
    {
      trilho: 'O filtro', quando: 'Redes e autoimagem', onde: 'Quarto', titulo: ['Um corpo só', 'repetido mil vezes'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Tema: a influência das redes sobre a imagem corporal. Servem indústria cultural e padrão estético: filtros e algoritmos repetem um corpo único como norma. Se o tema for a invisibilidade da endometriose, muda o mecanismo: silenciamento de dores femininas e demora no diagnóstico.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A norma', em: [-1.2, 2.55, -.4], nota: 'A tela mostra sempre a mesma medida. É escolha, não acaso.' }, { t: 'A comparação', em: [1.5, 2.05, .5], nota: 'Um corpo real medido contra imagens editadas.' }],
      cena: k => { for (let i = 0; i < 4; i++) { const x = -2.7 + i * .95; k.com('metal', () => k.bloco('#15171c', [x, .45, -.5], [.82, 1.65, .07])); k.bloco('#e8c8d0', [x, .53, -.46], [.72, 1.49, .01]); k.com('pintura', () => { k.esfera('#d8a888', [x, 1.68, -.45], .11, [.85, 1, .1], 3); k.chapa('#8a4a7a', [[-.16, 0], [.16, 0], [.05, .42], [.14, .75], [-.14, .75], [-.05, .42]], [x, .78, -.45], 0, .01); }); } k.pessoa([1.5, 0, .5], { ...eu(1), rot: -2.1, esc: 1.7 }); k.com('madeira', () => { k.bloco('#8a5f3c', [2.6, .1, -.2], [.9, 1.8, .08]); }); k.bloco('#a8c4cc', [2.6, .18, -.15], [.76, 1.64, .01]); k.foco = { em: [-.6, 1.6, 1.2], forca: 8, cor: '#ffc8e0' }; },
    },
  ],
};

export const corpoTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-de-redacao-corpo-saude-e-sexualidade', nome: 'Tema: Corpo e Saúde', materia: 'redacao',
  fecho: 'Delimitar bem é escolher o problema certo e falar dele com respeito.',
  atos: [
    {
      trilho: 'As palavras', quando: 'Descrever ou julgar', onde: 'Roda de conversa', titulo: ['O vocabulário', 'já é posição'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Pessoas com transtornos mentais” é preciso; “loucos” estigmatiza. “Gravidez na adolescência” descreve; “irresponsabilidade das meninas” julga. Uma redação que chama a ansiedade de frescura trata como falha moral o que a proposta apresenta como problema social.',
      gancho: 'O que exatamente o tema recorta?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Descreve', em: [-1.75, 2.55, -.5], nota: 'Nomeia a situação sem rebaixar quem a vive.' }, { t: 'Julga', em: [1.75, 2.55, -.5], nota: 'Culpa a pessoa e apaga a estrutura por trás.' }],
      cena: k => { k.placa('pessoas com\ntranstornos mentais', [-1.75, 1.45, -.6], { w: 2.3, h: .75, fundo: VERDE, tinta: PAPEL, pes: true }); k.placa('frescura', [1.75, 1.45, -.6], { w: 1.9, h: .7, fundo: '#8a8078', tinta: PAPEL, pes: true }); k.com('pintura', () => k.viga(VERM, [.95, 1.5, -.52], [2.55, 2.1, -.52], .035)); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, x = Math.cos(a) * 1.6, z = .55 + Math.sin(a) * .55; k.pessoa([x, 0, z], { ...eu(i), rot: Math.atan2(-x, .55 - z), esc: 1.3 }); } },
    },
    {
      trilho: 'O recorte', quando: 'Saúde mental de jovens', onde: 'Quarto e tela', titulo: ['A vida editada', 'dos outros'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Saúde mental de jovens” não é “saúde em geral”. Primeiro argumento: pressão por desempenho e uso intensivo de redes. Han descreve o sujeito que se cobra rendimento sem fim e adoece de esgotamento; as redes somam comparação permanente com vidas editadas.',
      gancho: 'E quem percebe esse sofrimento?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Esgotamento', em: [-1.3, 1.95, .3], nota: 'A cobrança não tem chefe nem hora de acabar.' }, { t: 'Comparação', em: [1.7, 2.35, -.1], nota: 'O pior dia de um contra o melhor post do outro.' }],
      cena: k => { k.mesa([-1.3, 0, .4], 1.5, .7, { h: .5, papeis: 3 }); k.pessoa([-1.3, 0, -.1], { ...eu(0), rot: .5, braco: 'baixo' }); for (let i = 0; i < 6; i++) k.com('pintura', () => k.bloco([VERM, AZUL, VERDE, OURO][i % 4], [-1.8, .5 + i * .075, .35], [.38, .07, .28])); celular(k, [1.7, .1, -.2], 1.15); k.relogio([-2.7, 1.9, -1], .32, 2); k.foco = { em: [.8, 1.4, 1.1], forca: 9, cor: '#9ac0ff' }; },
    },
    {
      trilho: 'A fila', quando: 'Um para mil e duzentos', onde: 'Corredor da escola', titulo: ['Um orientador,', 'nenhum psicólogo'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Segundo argumento, institucional. A Reforma Psiquiátrica criou a rede de atenção psicossocial, mas a escola do exemplo tem um orientador para mil e duzentos alunos e nenhum psicólogo. O sofrimento é percebido tarde. Um argumento explica a origem; o outro, por que não se trata.',
      gancho: 'Que resposta cobre os dois?', camera: { ang: 4, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Um só', em: [-2.4, 2, -.2], nota: 'Por mais que queira, não alcança todo mundo.' }, { t: 'Todos os outros', em: [1.3, 1.95, .2], nota: 'Cada rosto da fila chegou ali com uma história.' }],
      cena: k => { k.mesa([-2.3, 0, .2], 1, .7, { h: .5, papeis: 2 }); k.pessoa([-2.5, 0, -.35], { ...eu(6), rot: .5 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) k.pessoa([-1.1 + i * .5 + (j % 2) * .2, 0, -.9 + j * .55], { ...eu(i + j * 2), rot: -1.5 + ((i + j) % 3 - 1) * .2, esc: 1.2 }); },
    },
    {
      trilho: 'A frente 1', quando: 'Lei 13.935/2019', onde: 'Sala de acolhimento', titulo: ['A porta', 'dentro da escola'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['passaros'],
      texto: 'O Ministério da Saúde, com as secretarias de educação, amplia a presença de psicólogos nas escolas públicas. O meio é a Lei 13.935/2019, que já prevê esses profissionais na rede básica, com recursos para contratá-los. A finalidade: identificar o sofrimento cedo.',
      gancho: 'E o medo de pedir ajuda?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Escuta', em: [-.6, 1.95, .3], nota: 'Alguém com formação e tempo para ouvir. Isso é cuidado.' }, { t: 'Perto', em: [2.4, 2.35, -.4], nota: 'A porta fica no caminho da sala de aula. Basta entrar.' }],
      cena: k => { parede(k, -1.2, 6.6, '#cfe0d4', 2.4); porta(k, 2.4, -.95, { c: VERDE, aberta: true, w: 1, h: 1.6, placa: 'Psicologia' }); cortina(k, -2.3, -1.15, '#7aa890'); for (const [x, r, i] of [[-1.2, 1, 1], [.2, -1, 0]] as const) { k.cadeira([x, 0, .3], r, 1.25); k.pessoa([x, .05, .3], { ...eu(i), rot: r, sentada: true }); } k.com('madeira', () => { k.cilindro('#8a5f3c', [-.5, .34, .4], .3, .04, .3, 30); k.cilindro('#6a4630', [-.5, 0, .4], .05, .35, .05, 14); }); k.jarro([-.5, .38, .4], .6, '#5a8aa8'); k.com('pano', () => k.cilindro('#c8a878', [-.5, .003, .4], 1.5, .012, 1.5, 44)); k.pessoa([2, 0, .3], { ...eu(3), rot: 2.6, mao: 'livro' }); },
    },
    {
      trilho: 'A frente 2', quando: 'Cuidado, não fraqueza', onde: 'Pátio', titulo: ['Pedir ajuda', 'sem se esconder'], luz: 'tarde', chao: 'grama', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: 'Na frente cultural, campanhas que tratem o pedido de ajuda como cuidado, não como fraqueza. O detalhamento pode fixar uma proporção de profissionais por aluno. Já proibir redes a todos os jovens restringe direitos e não toca a causa estrutural: proposta frágil.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A campanha', em: [0, 2.6, -.4], nota: 'Muda o que se pensa de quem procura ajuda.' }, { t: 'A roda', em: [-2, 1.7, .6], nota: 'Falar disso em público já diminui o peso.' }],
      cena: k => { k.placa('pedir ajuda\né cuidado', [0, 1.35, -.6], { w: 2.6, h: .95, fundo: VERDE, tinta: PAPEL, pes: true }); for (let i = 0; i < 8; i++) k.pessoa([-2.9 + i * .83, 0, .35 + Math.abs(i - 3.5) * -.05 + (i % 2) * .4], { ...eu(i), rot: (3.5 - i) * .3, braco: i % 3 === 1 ? 'alto' : undefined, esc: 1.45 }); k.arvore([-3.2, 0, -1.2], 1.1); k.arvore([3.2, 0, -1.2], 1.2); },
    },
  ],
};

export const violenciaRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-violencia-leis-e-punicao', nome: 'Repertório: Violência e Leis', materia: 'redacao',
  fecho: 'Escolher o conceito define o argumento e, mais adiante, a intervenção possível.',
  atos: [
    {
      trilho: 'Sem agressor', quando: 'Galtung', onde: 'Beco sem esgoto', titulo: ['A violência', 'que ninguém assina'], luz: 'tarde', chao: 'lama', fundo: 'bairro', som: ['vento'],
      texto: 'Johan Galtung chamou de violência estrutural o dano produzido por arranjos sociais sem um agressor identificável: a fome, a falta de saneamento, a exclusão. Não há mão erguida na cena, e ainda assim há vítimas. Procure o arranjo, não o culpado de plantão.',
      gancho: 'E quando a lei escolhe em quem pesar?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O esgoto', em: [0, .95, .8], nota: 'Corre a céu aberto pela porta de quem mora ali.' }, { t: 'As vítimas', em: [-1.9, 1.95, .2], nota: 'Adoecem sem que ninguém as tenha atacado.' }],
      cena: k => { k.casa([-2.6, 0, -.9], { esc: .85, parede: '#b87a5a' }); k.casa([-1.1, 0, -1.1], { esc: .8, parede: '#8a9a9a' }); k.casa([1.4, 0, -1], { esc: .85, parede: '#c8a070' }); k.casa([2.8, 0, -.9], { esc: .8, parede: '#9a8a7a' }); k.com('vidro', () => { for (let i = 0; i < 17; i++) k.cilindro(i % 2 ? '#4a4a38' : '#54503a', [-3.4 + i * .42, .004 + i * .0005, .75 + Math.sin(i * .7) * .12], .3, .012, .3, 28); }); k.com('madeira', () => k.bloco('#9a7048', [.5, .04, .75], [.35, .05, 1.1])); k.pessoa([-2, 0, .15], { ...eu(1), rot: .5 }); k.pessoa([-1.5, 0, .3], { ...eu(0), rot: .3, esc: 1.1 }); k.pessoa([1.9, 0, .15], { ...eu(6), rot: -.4 }); k.jarro([1.3, 0, .25], 1.2, '#4a7a9a'); },
    },
    {
      trilho: 'Dois jovens', quando: 'Seletividade penal', onde: 'Duas esquinas', titulo: ['A mesma lei,', 'dois destinos'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Dois jovens são flagrados com a mesma quantidade de maconha. Um é tratado como usuário; o outro, como traficante. A lei é a mesma, e a diferença sai do bairro, da cor e da renda. É a seletividade penal: a incidência desigual do sistema de justiça sobre certos grupos.',
      gancho: 'Para que serve punir?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Usuário', em: [-1.9, 2.25, .3], nota: 'Bairro rico: conversa, advertência e volta para casa.' }, { t: 'Traficante', em: [1.9, 2.25, .3], nota: 'Periferia: algema, processo e cela. Mesma quantidade.' }],
      cena: k => { k.predio([-2.5, 0, -1.1], 2.6, { w: 1.6, cor: '#c8d0d4', luz: true }); k.casa([1.6, 0, -1.1], { esc: .8, parede: '#b0704a', luz: true }); k.casa([2.9, 0, -1], { esc: .8, parede: '#8a6a5a', luz: true }); k.pessoa([-1.9, 0, .4], { ...eu(0), pele: '#e0b08a', rot: .3, mao: 'saco', corMao: '#4a7a9a' }); k.pessoa([1.9, 0, .4], { ...eu(0), pele: '#5a3a28', rot: -.3, mao: 'saco', corMao: '#4a7a9a' }); for (const [x, r] of [[-1, -1.2], [1.05, 1.2]] as const) k.pessoa([x, 0, .5], { ...eu(2), farda: true, cor: '#3a4660', calca: '#2f384c', chapeu: 'quepe', saia: undefined, cabelo: undefined, rot: r }); k.placa('usuário', [-1.9, .02, .95], { w: 1.1, h: .28, fundo: VERDE, tinta: PAPEL }); k.placa('traficante', [1.9, .02, .95], { w: 1.2, h: .28, fundo: VERM, tinta: PAPEL }); k.lampiao([0, 0, -.6]); k.foco = { em: [0, 2.2, 1.4], forca: 10, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'A pena', quando: 'Retribuir ou ressocializar', onde: 'Balança', titulo: ['Devolver o mal', 'ou preparar a volta'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: 'Punir serve para quê? A retribuição devolve o mal causado. A ressocialização prepara o retorno à sociedade. A Lei de Execução Penal, de 1984, aposta na segunda: seu objetivo declarado inclui a integração social do condenado. Essa tensão rende argumento em vários recortes.',
      gancho: 'E a cela, cumpre o que a lei promete?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Retribuição', em: [-1.9, 2, .2], nota: 'Olha para trás: para o crime que aconteceu.' }, { t: 'Ressocialização', em: [1.9, 2, .2], nota: 'Olha para a frente: prepara o dia da saída.' }],
      cena: k => { k.balanca([0, 0, -.1], .12, 1.35); k.com('metal', () => { for (let i = 0; i < 7; i++) k.viga('#5a6066', [-2.6 + i * .22, 0, .2], [-2.6 + i * .22, 1.4, .2], .025); for (const y of [.05, 1.4]) k.viga('#5a6066', [-2.7, y, .2], [-1.2, y, .2], .035); }); k.pessoa([-1.95, 0, -.2], { ...eu(0), cor: '#c8803a', calca: '#c8803a', rot: 0 }); carteira(k, 1.7, .2, { ...eu(3), cor: '#c8803a', calca: '#c8803a' }); k.pessoa([2.5, 0, 0], { ...eu(1), rot: -.8, mao: 'livro' }); },
    },
    {
      trilho: 'A cela', quando: 'O triplo da capacidade', onde: 'Presídio', titulo: ['A lei prevê escola,', 'a cela mal cabe'], luz: 'noite', chao: 'palco', fundo: 'pedra', som: ['multidao'],
      texto: 'A Lei de Execução Penal prevê estudo e trabalho para o preso, mas a cela do exemplo abriga o triplo da capacidade. A lei aposta na ressocialização, a prática produz o contrário, e isso ajuda a explicar a reincidência. A população carcerária do país é a terceira maior do mundo.',
      gancho: 'Serve para qualquer tema de violência?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Superlotação', em: [-.9, 2.35, .2], nota: 'Três pessoas no espaço previsto para uma. Todo dia.' }, { t: 'A promessa', em: [2.4, 1.55, .3], nota: 'Estudo e trabalho ficaram do lado de fora.' }],
      cena: k => { k.com('pedra', () => { k.bloco('#7a766c', [-.9, 0, -1.1], [3.9, 2.1, .15]); for (const x of [-2.85, 1.05]) k.bloco('#7a766c', [x, 0, -.4], [.15, 2.1, 1.5]); }); for (let i = 0; i < 15; i++) k.pessoa([-2.5 + (i % 5) * .75 + Math.floor(i / 5) * .12, 0, -.8 + Math.floor(i / 5) * .42], { ...eu(i % 2 ? 0 : 3), pele: ['#8a5a3c', '#5a3a28', '#c98f66'][i % 3], cor: '#c8803a', calca: '#c8803a', rot: (i % 3 - 1) * .4, esc: 1.35 }); k.com('metal', () => { for (let i = 0; i < 18; i++) k.viga('#4a4e52', [-2.75 + i * .22, 0, .38], [-2.75 + i * .22, 1.95, .38], .024); for (const y of [.06, 1, 1.95]) k.viga('#4a4e52', [-2.85, y, .38], [1.05, y, .38], .035); }); k.em([2.3, 0, .2], () => carteira(k, 0, 0), -.3); k.livro([2.3, .42, .2], .12, VERDE); k.foco = { em: [-.9, 2, 1.6], forca: 9, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'O encaixe', quando: 'Cada recorte, um mecanismo', onde: 'Escola e celular', titulo: ['Conceito sério', 'no lugar errado'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Um estudante usou encarceramento em massa num tema sobre cyberbullying. O conceito é sério, mas não explica a agressão digital entre adolescentes, e o parágrafo tangencia. Para reincidência, Lei de Execução Penal. Para letalidade policial, seletividade penal. A peça tem de caber.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O recorte', em: [-1.6, 2.5, -.2], nota: 'A agressão chega pela tela e acompanha até em casa.' }, { t: 'A peça errada', em: [1.9, 1.75, .3], nota: 'Pesada, importante, e não entra neste encaixe.' }],
      cena: k => { celular(k, [-2.2, .1, -.4], 1.15, ['#c83a30', '#c83a30', '#8a2a24', '#c83a30']); k.pessoa([-1, 0, .3], { ...eu(1), rot: -1, braco: 'baixo' }); for (let i = 0; i < 3; i++) k.pessoa([-.3 + i * .45, 0, -.7], { ...eu(i + 2), rot: -.6, esc: 1.4 }); k.com('madeira', () => { k.bloco('#8a5f3c', [1.6, 0, .3], [1.5, .3, .8]); }); k.com('liso', () => k.cilindro('#1a140e', [1.6, .3, .3], .28, .006, .28, 32)); k.com('metal', () => k.bloco('#8a9298', [1.6, .75, .3], [.62, .62, .62], [0, .6, .2])); k.pessoa([2.7, 0, .3], { ...eu(0), rot: -1.2, braco: 'alto' }); },
    },
  ],
};

export const violenciaTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-de-redacao-violencia-leis-e-punicao', nome: 'Tema: Violência e Leis', materia: 'redacao',
  fecho: 'A lei é necessária, mas não basta enquanto a cultura protege o agressor e a rede não alcança a vítima.',
  atos: [
    {
      trilho: 'A palavra', quando: '“Enfrentamento”', onde: 'Sala de estudo', titulo: ['Obstáculos', 'à resposta'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Desafios para o enfrentamento da violência contra a mulher no Brasil.” A palavra “enfrentamento” pede obstáculos às respostas existentes, não a história do machismo. Um texto descreveu tipos de violência por três parágrafos e só na conclusão falou do que se pedia.',
      gancho: 'Que pergunta o tema esconde?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A frase', em: [0, 2.75, -.4], nota: 'Uma palavra diz que eixo é obrigatório nesta prova.' }, { t: 'O desvio', em: [2.3, 1.9, .4], nota: 'Descrever tipos não responde por que persiste.' }],
      cena: k => { k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#6a4630', [s * 2.3, 0, -.5], [s * 2.3, 2.4, -.5], .05); }); k.placa('desafios para o', [-.9, 1.95, -.42], { w: 2.4, h: .42, fundo: PAPEL, tinta: '#3a2a20' }); k.placa('enfrentamento', [0, 1.4, -.4], { w: 3.4, h: .52, fundo: VERM, tinta: PAPEL }); k.placa('da violência contra a mulher', [.3, .95, -.42], { w: 3.8, h: .4, fundo: PAPEL, tinta: '#3a2a20' }); k.pessoa([-2.8, 0, .4], { ...eu(1), rot: 1, braco: 'alto' }); k.pessoa([2.4, 0, .5], { ...eu(0), rot: -1, mao: 'livro' }); k.mesa([0, 0, .7], 1.6, .6, { h: .45, papeis: 3 }); },
    },
    {
      trilho: 'O ditado', quando: 'Argumento cultural', onde: 'Corredor do prédio', titulo: ['A vizinha', 'que ouviu'], luz: 'noite', chao: 'palco', fundo: 'pedra', som: ['vento'],
      texto: 'A vizinha ouve os gritos e não chama a polícia, porque “em briga de marido e mulher não se mete a colher”. O ditado mostra a naturalização: a violência tratada como assunto privado. O argumento cultural explica o silêncio que protege o agressor.',
      gancho: 'E quem rompe o silêncio, encontra o quê?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A porta', em: [-1.4, 2.5, -.6], nota: 'O que acontece ali dentro diz respeito a todos.' }, { t: 'O telefone', em: [2.6, 1.55, .1], nota: 'Está ao alcance da mão, e ninguém o tira do gancho.' }],
      cena: k => { parede(k, -.9, 6.8, '#8a8478', 2.6); porta(k, -1.4, -.75, { c: '#7a3a30', w: 1.05, h: 1.7 }); porta(k, 1, -.75, { c: AZUL, aberta: true, w: 1.05, h: 1.7 }); k.luzinha('#ffb060', [-1.4, .03, -.62], .05, [9, .4, .6]); k.pessoa([.55, 0, .25], { ...eu(6), saia: '#6a5a7a', cabelo: 'longo', rot: -1.2 }); k.com('madeira', () => { k.bloco('#7a5236', [2.6, 0, -.3], [.7, .7, .45]); }); k.com('metal', () => { k.bloco('#1c1c20', [2.6, .7, -.3], [.38, .12, .28]); k.viga('#1c1c20', [2.42, .87, -.3], [2.78, .87, -.3], .045, 8); }); k.foco = { em: [-.6, 2, 1], forca: 7, cor: '#ffc890' }; },
    },
    {
      trilho: 'A delegacia', quando: 'Argumento institucional', onde: 'Sábado, onze da noite', titulo: ['Fechada na hora', 'em que se precisa'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['grilos'],
      texto: 'A Lei Maria da Penha prevê medidas protetivas e rede de atendimento. Mas delegacias da mulher se concentram nas capitais, e muitas não funcionam à noite e nos fins de semana, quando boa parte das agressões ocorre. A lei existe; a aplicação encontra obstáculos.',
      gancho: 'Que ação responde a isso?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Fechada', em: [.8, 1.05, .2], nota: 'O horário comercial não combina com a urgência.' }, { t: 'Quem chegou', em: [-1.8, 1.95, .5], nota: 'Rompeu o silêncio e encontrou o cadeado. Vai voltar?' }],
      cena: k => { k.com('reboco', () => k.bloco('#c8c4d0', [.8, 0, -.95], [4, 2.4, .5])); k.placa('DELEGACIA DA MULHER', [.8, 1.85, -.68], { w: 3.2, h: .38, fundo: ROXO, tinta: PAPEL }); porta(k, .8, -.66, { c: ROXO, cadeado: true, w: 1.2, h: 1.55 }); for (const s of [-1, 1]) k.caixilho([.8 + s * 1.4, .7, -.68], .75, .85); k.pessoa([-1.8, 0, .5], { ...eu(1), rot: 1.6, mao: 'saco' }); k.pessoa([-2.3, 0, .6], { ...eu(0), rot: 1.6, esc: 1 }); k.lampiao([-2.9, 0, -.2]); k.relogio([3.2, 1.7, -.6], .28, 11); k.com('metal', () => k.viga('#3a4046', [3.2, 0, -.65], [3.2, 1.7, -.65], .035)); },
    },
    {
      trilho: '24 horas', quando: 'Frente institucional', onde: 'A mesma delegacia', titulo: ['Luz acesa', 'de madrugada'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: '“As secretarias estaduais de segurança devem garantir funcionamento 24 horas das delegacias da mulher nas cidades com mais de cem mil habitantes, por meio de remanejamento de efetivo e plantão especializado, a fim de que a vítima seja atendida no momento da agressão.”',
      gancho: 'E o silêncio da vizinha?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Verificável', em: [-2.2, 2.15, .1], nota: '24 horas, cem mil habitantes: dá para conferir.' }, { t: 'O plantão', em: [1.9, 2.75, -.6], nota: 'Gente preparada para receber quem chega. Sem demora.' }],
      cena: k => { k.com('reboco', () => k.bloco('#d8d0e0', [.8, 0, -.95], [4, 2.4, .5])); k.placa('DELEGACIA DA MULHER', [.8, 1.85, -.68], { w: 3.2, h: .38, fundo: ROXO, tinta: PAPEL }); porta(k, .8, -.66, { c: ROXO, aberta: true, w: 1.2, h: 1.55 }); for (const s of [-1, 1]) k.janela([.8 + s * 1.4, .7, -.68], .75, .85, 0, '#ffe0a0'); k.placa('24h', [-2.2, 1.2, -.2], { w: 1, h: .6, fundo: '#ffd860', tinta: '#2a2030', pes: true }); k.pessoa([.35, 0, .45], { ...eu(1), rot: 1, mao: 'saco' }); k.pessoa([1.15, 0, .35], { ...eu(3), farda: true, cor: '#3a4660', calca: '#2f384c', rot: -1, cabelo: 'longo' }); k.pessoa([2, 0, .5], { ...eu(1), pele: '#e0b08a', cor: '#eef0ee', rot: -1.1, mao: 'livro' }); k.foco = { em: [.8, 2, 1.2], forca: 13, cor: '#ffe0a8' }; },
    },
    {
      trilho: 'A roda', quando: 'Frente cultural', onde: 'Escola', titulo: ['Antes', 'do primeiro grito'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao', 'passaros'],
      texto: 'Escolas incluem no currículo o debate sobre relações de gênero e respeito, com materiais adequados a cada idade. Repare: nenhuma das ações depende só de aumentar penas, porque os argumentos não apontaram a pena branda como causa. A proposta responde ao que foi provado.',
      gancho: '', camera: { ang: 0, alt: 17, dist: 12, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O debate', em: [0, 2.6, -.9], nota: 'Desfaz o ditado antes que ele vire regra. Muda o costume.' }, { t: 'A coerência', em: [2.3, 1.6, .5], nota: 'Causa cultural, resposta cultural, na mesma medida.' }],
      cena: k => { quadro(k, 0, -1.1, 2.8, 0); k.placa('respeito', [0, 1.15, -1.03], { w: 1.5, h: .4, fundo: '#2f5a44', tinta: PAPEL }); for (let i = 0; i < 11; i++) { const a = -.35 + i / 10 * 3.84, x = Math.cos(a) * 2.05, z = .1 + Math.sin(a) * .85; k.pessoa([x, 0, z], { ...eu(i), rot: Math.atan2(-x, -.2 - z), esc: 1.4, braco: i % 4 === 1 ? 'alto' : undefined }); } k.pessoa([0, 0, -.5], { ...eu(1), rot: 0, mao: 'livro', esc: 1.6 }); },
    },
  ],
};
