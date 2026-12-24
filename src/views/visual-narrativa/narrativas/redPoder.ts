import type { Narrativa } from '../tipos';
import type { Kit } from '../cenario';
import { parede, tela } from '../pecasLet';
import { balao, balcao, elo, eu, onibus, porta } from '../pecasLing';
import { folhao } from '../pecasRed';
import { carteira, celular, ponto, posto, quadro } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';

/** Cadeira de rodas com a pessoa sentada. */
function rodas(k: Kit, x: number, z: number, i: number, rot = 0) {
  k.em([x, 0, z], () => {
    k.com('metal', () => {
      for (const s of [-1, 1]) {
        k.anel('#2a2c30', [s * .27, .3, 0], .28, .028, [0, Math.PI / 2, 0]);
        k.anel('#2a2c30', [s * .2, .09, .38], .08, .02, [0, Math.PI / 2, 0]);
        k.viga('#8a9298', [s * .24, .42, -.2], [s * .24, .95, -.26], .02);
        k.viga('#8a9298', [s * .24, .42, .22], [s * .2, .12, .42], .02);
      }
      k.bloco('#8a9298', [0, .1, .46], [.4, .03, .16]);
    });
    k.com('pano', () => { k.bloco('#2f4a6a', [0, .4, 0], [.46, .05, .44]); k.bloco('#2f4a6a', [0, .45, -.23], [.46, .46, .04]); });
    k.pessoa([0, .12, .02], { ...eu(i), saia: undefined, rot: 0, sentada: true, esc: 1.7 });
  }, rot);
}

export const cidadaniaRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-cidadania-e-poder', nome: 'Repertório: Cidadania e Poder', materia: 'redacao',
  fecho: 'Um bom autor no recorte errado não prova nada. Pergunte primeiro o que o tema quer explicar.',
  atos: [
    {
      trilho: 'A escada', quando: 'Marshall, 1950', onde: 'Inglaterra', titulo: ['Primeiro civis,', 'depois o resto'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'Em Cidadania e classe social, T. H. Marshall descreve a sequência inglesa: direitos civis, depois políticos, depois sociais. Cada degrau se apoia no anterior. É uma escada pensada para aquele país, e não uma lei que valha para todos os lugares.',
      gancho: 'E no Brasil, a ordem foi essa?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Civis', em: [-1.8, 1.75, .2], nota: 'A liberdade pessoal vem no primeiro degrau.' }, { t: 'Sociais', em: [1.8, 2.75, 0], nota: 'Chegam por último, apoiados nos outros dois.' }],
      cena: k => { [['civis', AZUL], ['políticos', OURO], ['sociais', VERDE]].forEach(([t, c], i) => { const x = -1.8 + i * 1.8, h = .4 + i * .45; k.com('pedra', () => k.bloco('#c8c0ae', [x, 0, -.1], [1.75, h, 1.2])); k.placa(t, [x, h - .34, .52], { w: 1.3, h: .3, fundo: c, tinta: PAPEL }); k.pessoa([x - .3, h, -.1], { ...eu(i), chapeu: i === 1 ? 'cartola' : undefined, rot: 1.2 }); k.pessoa([x + .3, h, -.2], { ...eu(i + 3), rot: .4 }); }); },
    },
    {
      trilho: 'A ordem trocada', quando: 'José Murilo de Carvalho, 2001', onde: 'Brasil', titulo: ['O direito', 'na carteira'], luz: 'tarde', chao: 'cidade', fundo: 'fabricas', som: ['maquinas', 'multidao'],
      texto: 'Aqui a ordem foi invertida, mostra José Murilo de Carvalho: direitos sociais vieram antes da consolidação dos civis e políticos. Wanderley Guilherme dos Santos chamou de cidadania regulada: o direito social dependia da carteira assinada. Quem não tinha emprego formal ficava de fora.',
      gancho: 'E quando a lei já inclui todo mundo?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Com carteira', em: [-.9, 1.95, .4], nota: 'O registro abre o guichê e, com ele, o direito.' }, { t: 'Sem carteira', em: [2.3, 1.95, .4], nota: 'Trabalha igual, mas fica do lado de fora.' }],
      cena: k => { k.fabrica([-2.6, 0, -1.1], { esc: .9, chamines: 1, fumaca: true }); balcao(k, -.1, -.2, eu(2), 1.6); for (let i = 0; i < 3; i++) k.pessoa([-1.5 + i * .55, 0, .5], { ...eu(i), chapeu: 'boina', rot: 1.4, mao: 'livro', corMao: '#2a4a7a' }); k.cerca([1.2, -1], [1.2, 1]); for (let i = 0; i < 3; i++) k.pessoa([1.8 + i * .55, 0, .2 + (i % 2) * .4], { ...eu(i + 3), chapeu: i % 2 ? 'lenco' : 'palha', rot: -1.3, mao: i ? undefined : 'saco' }); },
    },
    {
      trilho: 'Três horas', quando: 'Igualdade formal e material', onde: 'Rio, a caminho da urna', titulo: ['O voto escrito', 'e o voto possível'], luz: 'dia', chao: 'mata', fundo: 'floresta', limpo: [0, .3, 3.2, 1], som: ['mata', 'mar'],
      texto: 'A lei garante o voto, mas a seção eleitoral fica a três horas da aldeia. Igualdade formal é todos terem o mesmo direito escrito. Material é terem condições reais de exercê-lo. Entre uma e outra, um rio inteiro. A Constituição de 1988 escreveu; falta a travessia.',
      gancho: 'Que ferramentas a lei entrega ao cidadão?', camera: { ang: -4, alt: 17, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A aldeia', em: [-2.5, 2, -.4], nota: 'Aqui o direito é o mesmo de qualquer cidade.' }, { t: 'A urna', em: [2.6, 1.75, -.2], nota: 'Só que ela está a três horas de remo daqui.' }],
      cena: k => { k.com('vidro', () => { for (let i = 0; i < 17; i++) k.cilindro(i % 2 ? '#4f8a8a' : '#548f8c', [-3.4 + i * .42, .004 + i * .0006, .55 + Math.sin(i * .5) * .15], .62, .012, .6, 34); }); k.oca([-2.6, 0, -.8], .8); k.vivo(() => { k.canoa(1, '#7a5236', 0); k.pessoa([-.3, .06, 0], { ...eu(1), pele: '#a06a48', cabelo: 'longo', rot: 1.57, sentada: true, esc: 1.25 }); k.pessoa([.35, .06, 0], { ...eu(0), pele: '#a06a48', rot: 1.57, sentada: true, esc: 1.25 }); }, (g, t) => g.position.set(-.9 + ((t * .12) % 1.8), .04 + Math.sin(t * 1.5) * .015, .55)); k.com('reboco', () => k.bloco('#e8e0cc', [2.7, 0, -.95], [1.2, .95, .6])); k.com('telha', () => k.bloco('#a8583c', [2.7, .95, -.95], [1.35, .1, .75])); k.placa('VOTAÇÃO', [2.7, .6, -.63], { w: .95, h: .22, fundo: AZUL, tinta: PAPEL }); k.urna([1.95, 0, -.45], .38); },
    },
    {
      trilho: 'Vinte dias', quando: 'Lei 12.527/2011', onde: 'Protocolo da prefeitura', titulo: ['O pedido', 'que fiscaliza'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'O morador pede, pela Lei de Acesso à Informação, os contratos da coleta de lixo do bairro e recebe a resposta em vinte dias. A lei vira fiscalização. A Ficha Limpa, de 2010, nasceu de iniciativa popular com mais de um milhão de assinaturas. O canal existe e funciona.',
      gancho: 'E a cota, basta estar na regra?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O pedido', em: [-1.3, 1.95, .5], nota: 'Não precisa ser advogado: basta ser cidadão.' }, { t: 'Assinaturas', em: [2.1, 2.05, -.1], nota: 'Mais de um milhão, e um projeto virou lei.' }],
      cena: k => { balcao(k, -.6, -.1, eu(2), 1.9); k.pessoa([-1.2, 0, .75], { ...eu(6), rot: 2.7, mao: 'livro', corMao: PAPEL }); for (let j = 0; j < 4; j++) k.com('liso', () => { for (let i = 0; i < 14 + j * 5; i++) k.bloco(i % 2 ? PAPEL : '#ece4d0', [1.45 + (j % 2) * .75 + (i % 3) * .015, i * .055, -.35 + Math.floor(j / 2) * .65], [.55, .05, .42]); }); k.pessoa([2.9, 0, .3], { ...eu(1), rot: -1 }); k.placa('acesso à\ninformação', [-2.5, 1.25, -.7], { w: 1.5, h: .7, fundo: AZUL, tinta: PAPEL, pes: true }); },
    },
    {
      trilho: 'Trinta por cento', quando: 'Sub-representação', onde: 'Plenário', titulo: ['A regra', 'e as cadeiras'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'A lei exige ao menos 30% de candidatas por partido, mas a presença feminina nas casas legislativas segue bem abaixo disso. Igualdade formal e material explicam a distância entre regra e resultado. Já Marshall, num tema sobre acesso à informação, seria bom autor no lugar errado.',
      gancho: '', camera: { ang: 0, alt: 19, dist: 12.6, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Na lista', em: [-2.4, 2.35, -.5], nota: 'Trinta por cento de candidatas, por exigência da lei.' }, { t: 'No plenário', em: [.6, 2.3, -.4], nota: 'Conte as cadeiras: a proporção não se repetiu.' }],
      cena: k => { folhao(k, [-2.6, .5, -.5], { w: 1.1, h: 1.5, linhas: 10, marcas: { 0: '#e0a8c0', 4: '#e0a8c0', 8: '#e0a8c0' }, rot: .2 }); k.palanque([.6, 0, -1.1], 1.4, '#8a5f3c', VERM); for (let f = 0; f < 3; f++) for (let i = 0; i < 6 + f; i++) { const n = 6 + f, a = -1 + i / (n - 1) * 2, r = 1.15 + f * .55, x = .6 + Math.sin(a) * r * 1.15, z = -.75 + Math.cos(a) * r; const m = (f * 7 + i) % 9 === 4; k.com('madeira', () => k.bloco('#7a5236', [x, 0, z], [.42, .3, .2], [0, a, 0])); k.pessoa([x, 0, z + .24], { ...eu(m ? 1 : (i % 2) * 2), cor: m ? '#b8406a' : ['#2f3a4a', '#4a4a50', '#3a3f3a'][i % 3], rot: Math.PI + a, esc: 1.2 }); } },
    },
  ],
};

export const cidadaniaTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-de-redacao-cidadania-e-poder', nome: 'Tema: Cidadania e Poder', materia: 'redacao',
  fecho: 'Nenhuma ação pede que o jovem “se interesse mais”: todas removem a barreira que o texto apontou.',
  atos: [
    {
      trilho: 'O vizinho', quando: 'Ler o recorte', onde: 'Duas ruas', titulo: ['Corrupção mora', 'ao lado do tema'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: '“Desafios para a participação política dos jovens no Brasil.” Uma redação passou dois parágrafos criticando a corrupção. O assunto é vizinho, mas a pergunta era outra: por que o jovem participa pouco? Corrupção só serviria se explicada como causa da descrença juvenil.',
      gancho: 'O que falta a quem quer participar?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O tema', em: [-1.7, 2.6, -.5], nota: 'Jovens e desafios: quem e o que se pergunta.' }, { t: 'O vizinho', em: [1.7, 2.6, -.5], nota: 'Porta ao lado: parecida, e é outro endereço.' }],
      cena: k => { for (const [x, c, t, p] of [[-1.7, '#d8b890', 'jovens', AZUL], [1.7, '#b8b0a4', 'corrupção', '#6a6460']] as const) { k.com('reboco', () => k.bloco(c, [x, 0, -.95], [3, 2.2, .5])); k.com('telha', () => k.bloco('#a8583c', [x, 2.2, -.9], [3.2, .12, .75])); porta(k, x, -.68, { c: p, aberta: x < 0, w: 1.05, h: 1.45 }); k.placa(t, [x, 1.75, -.68], { w: 1.8, h: .36, fundo: p, tinta: PAPEL }); for (const s of [-1, 1]) k.caixilho([x + s * 1.05, .65, -.68], .55, .7); } k.pessoa([.9, 0, .5], { ...eu(0), rot: 2.6, andando: true, mao: 'livro' }); for (let i = 0; i < 3; i++) k.pessoa([-2.6 + i * .6, 0, .4 + (i % 2) * .3], { ...eu(i + 1), rot: .6, esc: 1.45, braco: i === 1 ? 'alto' : undefined }); },
    },
    {
      trilho: 'O título', quando: 'Argumento da formação', onde: 'Escola', titulo: ['Dezesseis anos,', 'uma dúvida'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'A estudante de dezesseis anos tirou o título, mas não sabe o que faz um vereador. O direito existe; falta a formação para exercê-lo. A esfera pública de Habermas ajuda: a democracia depende de cidadãos capazes de debater razões, e isso se aprende.',
      gancho: 'E quem já sabe, consegue entrar?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O título', em: [-1.75, 2.05, .2], nota: 'O documento está na mão, novinho em folha.' }, { t: 'A dúvida', em: [.95, 2.5, .2], nota: 'Ninguém explicou o que fazer com ele. A escola pode.' }],
      cena: k => { quadro(k, 1.9, -1, 2.1, 1); k.pessoa([-.3, 0, .3], { ...eu(1), rot: -.2, esc: 1.75 }); k.com('liso', () => { k.bloco('#d8e8d0', [-1.7, .7, .2], [1.35, .85, .04], [0, .15, 0]); k.bloco('#2f6a5a', [-1.7, 1.36, .23], [1.35, .19, .045], [0, .15, 0]); for (let i = 0; i < 4; i++) k.bloco('#4a5a4a', [-1.55, .85 + i * .12, .24], [.7 - i * .06, .03, .01], [0, .15, 0]); }); k.com('madeira', () => k.viga('#8a5f3c', [-1.7, 0, .15], [-1.7, .75, .15], .04)); balao(k, 'o que faz um vereador?', [.5, 1.6, .2], { w: 1.9, h: .4, pensa: true }); for (let i = 0; i < 2; i++) carteira(k, 1.4 + i * 1, .6, eu(i + 2)); },
    },
    {
      trilho: 'Terça, 14h', quando: 'Argumento institucional', onde: 'Câmara municipal', titulo: ['Audiência pública,', 'público ausente'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: 'Audiências públicas marcadas às 14h de uma terça-feira, em linguagem técnica, selecionam quem tem tempo e vocabulário. A Constituição de 1988 criou conselhos e conferências, mas o formato pode excluir quem trabalha ou estuda. O outro lado do problema é a instituição.',
      gancho: 'Quem abre essa porta?', camera: { ang: -4, alt: 17, dist: 12, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O horário', em: [-2.4, 2.5, -.9], nota: 'Duas da tarde: a hora do turno e da aula.' }, { t: 'As cadeiras', em: [.6, 1.35, .6], nota: 'O convite era público, e ninguém pôde vir.' }],
      cena: k => { k.relogio([-2.4, 1.85, -1], .42, 2); k.com('madeira', () => k.viga('#5a3a24', [-2.4, 0, -1.05], [-2.4, 1.8, -1.05], .05)); k.mesa([.4, 0, -.7], 2.6, .6, { h: .52, papeis: 3 }); for (let i = 0; i < 3; i++) k.pessoa([-.4 + i * .8, 0, -1.15], { ...eu(i * 2), cor: '#2f3a4a', rot: 0, esc: 1.4 }); for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) k.cadeira([-1.6 + i * .78, 0, .25 + f * .65], Math.PI, 1); k.pessoa([2.7, 0, .9], { ...eu(6), rot: Math.PI + .5 }); },
    },
    {
      trilho: 'A visita', quando: 'Frente da formação', onde: 'Plenário, com a turma', titulo: ['A lei', 'por um dia'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'O Ministério da Educação, com os tribunais regionais eleitorais, inclui no ensino médio oficinas sobre as instituições, por meio de visitas às câmaras e simulações de sessões legislativas, a fim de aproximar os jovens do processo político. A dúvida da estudante tem resposta.',
      gancho: 'E a audiência das duas da tarde?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A simulação', em: [0, 2.35, -.5], nota: 'Quem nunca viu uma sessão agora preside a sua.' }, { t: 'A votação', em: [2.1, 1.6, .7], nota: 'Mãos ao alto: entender por ter feito. Fica na memória.' }],
      cena: k => { k.palanque([0, 0, -.7], 2, '#8a5f3c', AZUL); k.pessoa([0, .42, -.6], { ...eu(1), rot: 0, braco: 'alto' }); k.balanca([-1.7, 0, -1], 0, .8); for (let i = 0; i < 12; i++) k.pessoa([-2.5 + (i % 6) * 1 + Math.floor(i / 6) * .3, 0, .35 + Math.floor(i / 6) * .6], { ...eu(i), rot: Math.PI, braco: i % 3 ? 'alto' : undefined, esc: 1.35 }); },
    },
    {
      trilho: 'A audiência', quando: 'Frente dos canais', onde: 'Câmara, oito da noite', titulo: ['Portas abertas', 'depois do turno'], luz: 'noite', chao: 'pedra', fundo: 'metropole', som: ['multidao'],
      texto: 'Câmaras municipais realizam audiências noturnas e transmitidas, com consulta digital aberta por quinze dias. Simulações, horário noturno, quinze dias: o detalhamento deixa a proposta verificável. Duas causas, duas frentes, e a barreira sai do caminho.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'À noite', em: [-.6, 2.85, -.8], nota: 'Agora quem trabalha e quem estuda consegue vir.' }, { t: 'Pela tela', em: [2.4, 2, .1], nota: 'Consulta aberta por quinze dias, de onde estiver.' }],
      cena: k => { k.palacio([-.9, 0, -1.5], { w: 4, esc: .9, cor: '#d8d0c0' }); k.foco = { em: [-.9, 1.6, .6], forca: 14, cor: '#ffe0a8' }; for (let i = 0; i < 9; i++) k.pessoa([-2.8 + (i % 5) * .75 + Math.floor(i / 5) * .35, 0, .3 + Math.floor(i / 5) * .6], { ...eu(i), rot: Math.PI, andando: i % 2 === 0, mao: i % 3 === 0 ? 'saco' : undefined, esc: 1.4 }); celular(k, [2.4, .1, -.1], .95, ['#2f8a5a', '#4a90c8', '#2f8a5a', '#4a90c8']); k.pessoa([1.75, 0, .7], { ...eu(1), rot: 2.4, braco: 'alto' }); },
    },
  ],
};

export const arteRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-arte-cultura-e-relacoes-sociais', nome: 'Repertório: Arte e Cultura', materia: 'redacao',
  fecho: 'Prepare dois conceitos e dois marcos, e reescreva-os para cada proposta.',
  atos: [
    {
      trilho: 'A fórmula', quando: 'Adorno e Horkheimer, 1947', onde: 'Fábrica de canções', titulo: ['Arte', 'em série'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Em Dialética do esclarecimento, indústria cultural é a produção de cultura em série, com fórmulas repetidas para o consumo. O disco muda de capa e não muda de receita. Hoje o conceito ganha forma atual: algoritmos que recomendam o que já faz sucesso.',
      gancho: 'E quem não se sente convidado?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Capas novas', em: [.6, 1.75, .3], nota: 'Cores diferentes para parecer novidade na vitrine.' }, { t: 'A mesma receita', em: [-2.6, 2.35, 0], nota: 'A máquina repete a fórmula que já vendeu.' }],
      cena: k => { k.com('metal', () => { k.bloco('#3a4046', [.3, .42, .2], [4.6, .1, .85]); for (let i = 0; i < 5; i++) k.viga('#5a6066', [-1.8 + i * 1.05, 0, .2], [-1.8 + i * 1.05, .44, .2], .045); k.bloco('#7a3a3a', [-2.6, 0, .1], [1.1, 1.75, 1.2]); k.bloco('#1a1a1e', [-2.04, .55, .2], [.03, .6, .8]); }); k.engrenagem('#c8a050', [-2.6, 1.15, .74], .32, .8); for (let i = 0; i < 6; i++) k.vivo(() => { k.com('liso', () => k.bloco(['#d8483a', '#3a7ab0', '#e0a83a', '#3a8a6a', '#8a5aa0', '#d8783a'][i], [0, 0, 0], [.56, .03, .56])); k.com('metal', () => k.cilindro('#15151a', [0, .03, 0], .25, .015, .25, 36)); k.cilindro('#e8d8b0', [0, .046, 0], .08, .006, .08, 20); }, (g, t) => g.position.set(-2 + ((t * .2 + i * .77) % 4.6), .53, .2)); for (let i = 0; i < 3; i++) k.pessoa([-.6 + i * 1.3, 0, -.7], { ...eu(i), chapeu: 'boina', cor: '#5a6a7a', rot: 0 }); },
    },
    {
      trilho: 'O turbante', quando: 'Apropriação cultural', onde: 'Vitrine e calçada', titulo: ['Tendência ali,', 'desconfiança aqui'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'A grife vende como tendência o turbante que, na rua, ainda rende olhares de desconfiança à mulher negra. O que define a apropriação é a relação de poder, não o objeto: um grupo dominante lucra, e o grupo de origem segue desvalorizado. Intercâmbio é troca sem essa assimetria.',
      gancho: 'Que instituição cuida do que é de um povo?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Na vitrine', em: [-1.5, 2.55, -.5], nota: 'O mesmo pano, com etiqueta, dá prestígio e lucro.' }, { t: 'Na rua', em: [1.7, 2.05, .5], nota: 'Em quem o herdou, ainda atrai olhar atravessado.' }],
      cena: k => { k.com('marmore', () => k.bloco('#e8e0d8', [-1.5, 0, -.95], [3.4, 2.4, .3])); k.bloco('#2a2024', [-1.5, .25, -.79], [2.8, 1.5, .02]); k.placa('NOVA COLEÇÃO', [-1.5, 1.95, -.78], { w: 2.2, h: .32, fundo: '#1c1a1e', tinta: '#e8c880' }); for (const x of [-2.3, -1.5, -.7]) { k.com('marmore', () => { k.cilindro('#d8d0c8', [x, .25, -.5], .2, .55, .14, 24); k.esfera('#e8e0d8', [x, 1, -.5], .17, [.85, 1.1, .9], 3); }); k.com('pano', () => { const c = x === -1.5 ? '#e0a02a' : x < -2 ? '#b8406a' : '#2a7a8a'; k.esfera(c, [x, 1.17, -.5], .2, [1, .62, 1], 3); k.esfera(c, [x + .04, 1.33, -.45], .11, [1.2, .8, 1], 3); }); k.luzinha('#fff0d0', [x, 1.72, -.6], .04); } k.pessoa([1.7, 0, .5], { ...eu(1), pele: '#5a3a28', chapeu: 'turbante', cor: '#c84a3a', saia: '#d8a040', rot: .1, esc: 1.7 }); for (let i = 0; i < 2; i++) k.pessoa([2.7 + i * .4, 0, .1 + i * .3], { ...eu(i * 2), pele: '#e0b08a', rot: -1.2 }); },
    },
    {
      trilho: 'O registro', quando: 'Iphan, 1937 e 2000', onde: 'Galpão das paneleiras', titulo: ['Tombar a pedra,', 'registrar o gesto'], luz: 'dia', chao: 'lama', fundo: 'campos', som: ['fogo', 'passaros'],
      texto: 'O Iphan, criado em 1937, tomba bens materiais. Desde o Decreto 3.551, de 2000, registra o patrimônio imaterial: o frevo, o ofício das paneleiras de Goiabeiras. O que se protege aqui não é a panela, é o saber de quem a faz com a mão, a argila e o fogo.',
      gancho: 'Registrar basta para que continue?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O ofício', em: [-1.2, 1.95, .3], nota: 'O bem imaterial mora na mão de quem sabe fazer.' }, { t: 'As panelas', em: [2.2, 1.25, .5], nota: 'São o resultado visível de um saber invisível.' }],
      cena: k => { k.com('madeira', () => { for (const x of [-3, 0, 3]) k.viga('#6a4630', [x, 0, -1], [x, 1.9, -1], .06); }); k.com('palha', () => k.bloco('#c8a060', [0, 1.9, -.75], [6.6, .1, 1.3], [.16, 0, 0])); for (let i = 0; i < 3; i++) { const x = -2.2 + i * 1.1; k.pessoa([x, 0, .15], { ...eu(1), pele: ['#6a4230', '#8a5a3c', '#5a3a28'][i], cor: ['#c84a3a', '#e0b040', '#3a7a6a'][i], chapeu: 'lenco', sentada: true, rot: .3, esc: 1.5 }); k.com('terra', () => { k.cilindro('#5a3a2a', [x + .15, .02, .75], .24, .2, .16, 30); k.anel('#5a3a2a', [x + .15, .22, .75], .23, .03); }); } k.fogo([1.05, .05, .4], .32); k.com('metal', () => { for (let i = 0; i < 7; i++) k.cilindro('#26221f', [1.8 + (i % 3) * .5, Math.floor(i / 3) * .26, .4 + (i % 2) * .15 - Math.floor(i / 3) * .1], .25, .2, .19, 30); }); },
    },
    {
      trilho: 'Sem aprendizes', quando: 'Samba de roda', onde: 'Terreiro', titulo: ['O papel guarda', 'o que o tempo leva'], luz: 'tarde', chao: 'areia', fundo: 'costa', som: ['tambor', 'mar'],
      texto: 'O samba de roda é registrado como patrimônio imaterial, mas os mestres envelhecem sem aprendizes. O registro reconhece o bem e não garante sua transmissão. Usar o marco com a sua contradição mostra domínio, e não apenas memória de datas.',
      gancho: 'Que política chega a quem já faz?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Os mestres', em: [-1.4, 1.95, 0], nota: 'Sabem de cor o que nenhum livro ensina inteiro.' }, { t: 'Lugar vago', em: [2.1, 1.3, .5], nota: 'O tambor espera por alguém mais novo. Ainda vazio.' }],
      cena: k => { const tambor = (x: number, z: number) => k.com('madeira', () => { k.cilindro('#8a4a2a', [x, 0, z], .15, .62, .2, 26); k.cilindro('#e8d8b8', [x, .62, z], .2, .02, .2, 26); k.anel('#c8a050', [x, .5, z], .19, .015); }); for (let i = 0; i < 4; i++) { const x = -2.6 + i * .85; k.pessoa([x, 0, -.25 + (i % 2) * .1], { ...eu(6), pele: ['#5a3a28', '#6a4230'][i % 2], cor: '#f4f0e4', calca: '#e8e0d0', chapeu: 'palha', rot: .3, braco: 'baixo' }); tambor(x + .1, .2 + (i % 2) * .1); } k.pessoa([.9, 0, .6], { ...eu(1), pele: '#5a3a28', cor: '#fff', saia: '#e8e0f0', chapeu: 'lenco', rot: -.4, braco: 'alto' }); tambor(2.1, .4); tambor(2.8, .1); k.palmeira([-3.2, 0, -1.2], .9); k.palmeira([3.1, 0, -1.2], .8); },
    },
    {
      trilho: 'O ponto', quando: 'Cultura Viva', onde: 'Periferia', titulo: ['Dinheiro', 'para quem já faz'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'tambor'],
      texto: 'A Lei Rouanet deduz do imposto o que se investe em cultura, mas quem escolhe é a empresa, que tende aos projetos visíveis dos grandes centros. Os Pontos de Cultura financiam grupos já atuantes nas comunidades. Para valorizar a cultura periférica, é este o marco que explica.',
      gancho: '', camera: { ang: -4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O ponto', em: [-1.9, 2.6, -.5], nota: 'O grupo já existia; o edital chegou até ele.' }, { t: 'A roda', em: [1.5, 1.85, .4], nota: 'Arte da comunidade, vista pela comunidade.' }],
      cena: k => { k.com('reboco', () => k.bloco('#c86a4a', [-1.9, 0, -.95], [2.9, 2.2, .5])); porta(k, -2.5, -.68, { c: OURO, aberta: true, w: .95, h: 1.4 }); k.placa('PONTO DE CULTURA', [-1.9, 1.72, -.68], { w: 2.5, h: .34, fundo: ROXO, tinta: PAPEL }); k.janela([-1.1, .55, -.68], .8, .75, 0, '#ffe0a0'); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, x = 1.3 + Math.cos(a) * 1.5, z = .2 + Math.sin(a) * .7; k.pessoa([x, 0, z], { ...eu(i), rot: Math.atan2(1.3 - x, .2 - z), esc: 1.35, braco: i % 3 ? undefined : 'alto' }); } k.vivo(() => k.pessoa([0, 0, 0], { ...eu(0), cor: '#e8c040', braco: 'alto', esc: 1.4 }), (g, t) => { g.position.set(1.3, Math.abs(Math.sin(t * 2.6)) * .12, .2); g.rotation.y = t * 1.2; }); for (let i = 0; i < 20; i++) k.luzinha(['#ffd060', '#ff8060', '#80d0a0'][i % 3], [-.3 + i * .18, 2.2 - Math.sin(i / 19 * Math.PI) * .25, -.6], .035); k.viga('#2a2a2a', [3.15, 0, -.6], [3.15, 2.2, -.6], .035); k.foco = { em: [1.3, 2.1, 1], forca: 12, cor: '#ffd8a0' }; },
    },
  ],
};

export const arteTema: Narrativa = {
  id: 'summary-redacao-analisando-o-tema-de-redacao-arte-cultura-e-relacoes-sociais', nome: 'Tema: Arte e Cultura', materia: 'redacao',
  fecho: 'Um prédio novo encurta a distância. Só a familiaridade abre a porta que não se vê.',
  atos: [
    {
      trilho: 'O elogio', quando: 'Democratizar o acesso', onde: 'Museu', titulo: ['Dizer que é belo', 'não explica'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: '“Caminhos para democratizar o acesso à cultura no Brasil.” Uma redação dedicou dois parágrafos à beleza da arte e ao seu poder de transformar vidas. Concorda com o tema e não diz por que o acesso é desigual. “Democratizar” supõe que hoje ele é. O que impede o acesso?',
      gancho: 'Qual é a primeira porta fechada?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Que lindo', em: [-.75, 1.05, .8], nota: 'O elogio é sincero e não responde à pergunta.' }, { t: 'Quem falta', em: [1.2, .95, .7], nota: 'A sala quase vazia já é parte do problema.' }],
      cena: k => { tela(k, [-2, .9, -.7], 1.7, 1.35, w => w.em([0, .67, 0], () => { w.bloco('#f0c878', [0, -.62, -.005], [1.6, 1.24, .01]); w.esfera('#d8583a', [.3, .15, 0], .22, [1, 1, .1], 3); w.chapa('#3a6a5a', [[-.75, -.6], [.75, -.6], [.75, -.2], [.2, .05], [-.3, -.25], [-.75, 0]], [0, 0, .005], 0, .01); }), { ouro: true }); tela(k, [.4, .9, -.7], 1.5, 1.35, w => w.em([0, .67, 0], () => { w.bloco('#e8dcc8', [0, -.62, -.005], [1.4, 1.24, .01]); [[-.4, .1, VERM], [.1, -.2, AZUL], [.35, .25, OURO]].forEach(([x, y, c]) => w.bloco(c as string, [x as number, y as number, .01], [.42, .3, .01], [0, 0, .2])); }), { ouro: true }); k.estatua([2.3, .55, -.6], '#e8e2d4', 1.35); k.com('marmore', () => k.bloco('#d8d0c0', [2.3, 0, -.6], [.7, .55, .7])); k.pessoa([-1.3, 0, .5], { ...eu(0), rot: 2.8, braco: 'alto' }); k.com('metal', () => { for (let i = 0; i < 6; i++) k.cilindro('#c8a050', [-2.7 + i * 1, 0, .05], .03, .5, .03, 14); }); for (let i = 0; i < 5; i++) k.viga('#a83a40', [-2.7 + i, .46, .05], [-1.7 + i, .46, .05], .018); },
    },
    {
      trilho: 'Duas conduções', quando: 'Barreira material', onde: 'Ponto de ônibus', titulo: ['Uma hora e meia', 'até o quadro'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'maquinas'],
      texto: 'O museu mais próximo do bairro fica a duas conduções e uma hora e meia de distância. A barreira é material: tempo e passagem. Museus, teatros e bibliotecas se concentram em centros urbanos e bairros de renda alta, longe de quem mora aqui.',
      gancho: 'E quando a entrada é de graça?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A espera', em: [-2.1, 2.4, .2], nota: 'O passeio começa com uma hora e meia de ida.' }, { t: 'Mais uma', em: [1.4, 2.3, .5], nota: 'Esta condução ainda é a primeira das duas.' }],
      cena: k => { ponto(k, -2.1, -.1); for (let i = 0; i < 4; i++) k.pessoa([-2.8 + i * .5, 0, .35], { ...eu([6, 1, 0, 3][i]), rot: 1, esc: i === 2 ? 1.15 : 1.5 }); k.em([1.4, 0, .4], () => onibus(k, AZUL, 1), 0); k.com('calcada', () => k.bloco('#3f4144', [0, 0, 1], [7.4, .015, .8])); k.poste([-3.2, 0, -.7], 2); },
    },
    {
      trilho: 'O aplauso', quando: 'Barreira simbólica', onde: 'Teatro gratuito', titulo: ['Pode bater', 'palma agora?'], luz: 'noite', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'A família entra pela primeira vez num teatro gratuito e não sabe se pode aplaudir entre os movimentos. O constrangimento afasta mesmo com a entrada livre. Bourdieu explica: quem não cresceu ali não domina os códigos, e não pertencer funciona como porta fechada.',
      gancho: 'Uma solução só resolve as duas?', camera: { ang: 0, alt: 17, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Os códigos', em: [0, 2.65, -.7], nota: 'Todos parecem saber a hora certa. Ninguém a explicou.' }, { t: 'A família', em: [2.1, 1.7, .8], nota: 'Mãos no ar, em dúvida: a porta que não se vê.' }],
      cena: k => { k.com('madeira', () => k.bloco('#8a5f3c', [0, 0, -.9], [5, .35, 1])); k.com('pano', () => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.cilindro(i % 2 ? '#8a2430' : '#a02c3a', [s * (2.4 - i * .14), .35, -1.2 + i * .02], .1, 2, .1, 14); for (let i = 0; i < 25; i++) k.cilindro(i % 2 ? '#8a2430' : '#a02c3a', [-2.4 + i * .2, 2.1, -1.1], .11, .35, .1, 14); }); for (let i = 0; i < 4; i++) { const x = -1.2 + i * .8; k.pessoa([x, .35, -.75], { ...eu(i), cor: '#1c1c22', calca: '#1c1c22', saia: i === 1 ? '#1c1c22' : undefined, rot: 0, esc: 1.3 }); k.com('madeira', () => { k.esfera('#a85a2a', [x + .16, .82, -.55], .09, [.8, 1.2, .4], 3); k.viga('#3a2014', [x + .16, .9, -.55], [x + .22, 1.12, -.55], .014); }); } for (let f = 0; f < 2; f++) for (let i = 0; i < 7; i++) { const x = -2.7 + i * .68; k.com('pano', () => k.bloco('#7a2430', [x, 0, .35 + f * .6], [.5, .5, .1])); k.pessoa([x, .05, .2 + f * .6], { ...eu(i + f), cor: ['#2a2a30', '#3a3040'][i % 2], rot: Math.PI, esc: 1.15 }); } for (let i = 0; i < 3; i++) k.pessoa([2 + i * .45, 0, .75], { ...eu([1, 0, 6][i]), rot: Math.PI + (i - 1) * .4, braco: i === 1 ? undefined : 'alto', esc: i === 1 ? 1.1 : 1.5 }); k.foco = { em: [0, 2.4, .5], forca: 13, cor: '#ffe0b0' }; },
    },
    {
      trilho: 'A itinerância', quando: 'Resposta material', onde: 'Escola do bairro', titulo: ['O museu', 'pega a estrada'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'maquinas'],
      texto: 'As secretarias municipais de cultura levam a programação de museus e teatros aos bairros periféricos, por meio de exposições itinerantes em escolas e centros comunitários, a fim de reduzir a distância física entre o público e a obra. O caminho se inverteu.',
      gancho: 'E a porta que não se vê?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O caminhão', em: [-2, 1.85, .3], nota: 'Traz a obra até onde o público já está hoje.' }, { t: 'No pátio', em: [1.6, 2.35, -.3], nota: 'A primeira exposição da rua, sem passagem a pagar.' }],
      cena: k => { k.em([-2, 0, .2], () => k.caminhao(OURO, '#a86a3a', 1.35)); for (let i = 0; i < 3; i++) { const x = .4 + i * 1.15; tela(k, [x, .7, -.4], .95, 1, w => w.em([0, .5, 0], () => { w.bloco(['#f0d090', '#a8c8d8', '#e8b0a0'][i], [0, -.45, -.005], [.88, .9, .01]); w.esfera([VERM, OURO, VERDE][i], [0, .05, 0], .2, [1, 1, .1], 3); }), { ouro: true }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [x + s * .35, 0, -.5], [x + s * .25, .8, -.45], .03); }); } for (let i = 0; i < 7; i++) k.pessoa([.1 + i * .48, 0, .4 + (i % 2) * .4], { ...eu(i), rot: Math.PI + (i % 3 - 1) * .3, esc: i % 3 === 1 ? 1.1 : 1.4, braco: i % 4 === 2 ? 'alto' : undefined }); },
    },
    {
      trilho: 'A mediação', quando: 'Resposta simbólica', onde: 'O mesmo teatro', titulo: ['Uma visita', 'por semestre'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'Secretarias de educação, com o Ministério da Cultura, põem visitas mediadas no calendário escolar, com transporte gratuito e mediadores preparados, para criar familiaridade desde a infância. Detalhe: uma visita por semestre a cada turma. Quem já entrou uma vez volta.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Quem media', em: [-.4, 2, .4], nota: 'Conta os códigos em voz alta, sem constranger.' }, { t: 'O teatro', em: [-1.4, 2.95, -.9], nota: 'O mesmo prédio, agora também deles. Desde a infância.' }],
      cena: k => { k.templo([-1.4, 0, -1.4], { esc: 1.05 }); k.pessoa([-.4, 0, .3], { ...eu(1), rot: 1, braco: 'alto' }); for (let i = 0; i < 9; i++) k.pessoa([.5 + (i % 5) * .45, 0, .3 + Math.floor(i / 5) * .5], { ...eu(i), rot: -1.2 + (i % 3) * .15, esc: 1.1, mao: i % 4 === 1 ? 'livro' : undefined }); k.em([2.5, 0, -.8], () => onibus(k, OURO, .8), -.25); },
    },
  ],
};

export const midiaRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-midia-e-sociedade', nome: 'Repertório: Mídia e Sociedade', materia: 'redacao',
  fecho: 'Escolha o conceito que descreve o mecanismo cobrado: destaque, eco, atenção ou dado.',
  atos: [
    {
      trilho: 'O holofote', quando: 'McCombs e Shaw, 1972', onde: 'Redação de jornal', titulo: ['Não o que pensar,', 'mas sobre o quê'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['multidao', 'maquinas'],
      texto: 'Agenda-setting: a mídia não diz o que pensar, mas sobre o que pensar, ao escolher o que ganha destaque. Uma pauta recebe a luz; as outras acontecem no escuro. Maxwell McCombs e Donald Shaw deram nome a isso em 1972. O conceito fala de destaque, não de dados pessoais.',
      gancho: 'E quando só se ouve a própria voz?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Em destaque', em: [0, 2.6, -.2], nota: 'A pauta que amanhã todo mundo vai comentar.' }, { t: 'No escuro', em: [2.2, 2.2, -.3], nota: 'Também aconteceu hoje, e ninguém vai saber.' }],
      cena: k => { for (let i = 0; i < 5; i++) { const x = -2.6 + i * 1.3, meio = i === 2; folhao(k, [x, .5, meio ? -.2 : -.5], { w: meio ? 1.35 : .95, h: meio ? 1.7 : 1.2, linhas: 9, marcas: meio ? { 0: '#ffd860', 1: '#ffd860' } : {} }); } k.com('metal', () => { k.viga('#2a2c30', [0, 0, 1.5], [0, .5, 1.5], .04); k.cilindro('#2a2c30', [0, .5, 1.4], .16, .3, .22, 24, [-1.1, 0, 0]); }); k.foco = { em: [0, 1.6, 1.1], forca: 12, cor: '#fff0c0' }; k.pessoa([-1.2, 0, .6], { ...eu(6), rot: 2.6, braco: 'alto' }); k.pessoa([1.2, 0, .6], { ...eu(1), rot: -2.6, mao: 'livro' }); },
    },
    {
      trilho: 'A câmara', quando: 'Bolha e eco', onde: 'Sala redonda', titulo: ['Cem vozes,', 'uma opinião'], luz: 'tarde', chao: 'palco', fundo: 'pedra', som: ['multidao'],
      texto: 'Câmara de eco: o ambiente em que a pessoa só encontra opiniões semelhantes às suas, reforçadas pela recomendação algorítmica. Todos em volta concordam, e o acordo parece prova. Serve a um tema sobre algoritmos e formação de opinião.',
      gancho: 'Quem lucra com isso?', camera: { ang: 4, alt: 18, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'A pessoa', em: [0, 1.15, 1], nota: 'Fala e escuta de volta a própria frase. Sente-se certa.' }, { t: 'O eco', em: [-1.8, 2.2, -.2], nota: 'Rostos diferentes, sempre a mesma resposta.' }],
      cena: k => { for (let i = 0; i < 11; i++) { const a = 2.75 + i / 10 * 3.93, x = Math.cos(a) * 2.5, z = .25 + Math.sin(a) * 1.35; k.com('metal', () => k.bloco('#15171c', [x, .35, z], [.62, 1.15, .06], [0, Math.atan2(-x, .25 - z), 0])); k.em([x, .35, z], () => { k.bloco('#d8e4ec', [0, .06, .035], [.54, 1.03, .01]); k.com('pintura', () => { k.esfera(['#8a5a3c', '#e0b08a', '#5a3a28', '#c98f66'][i % 4], [0, .75, .045], .13, [.9, 1, .1], 3); k.bloco(['#3f6c94', '#a5614a', '#4c7a54'][i % 3], [0, .15, .04], [.36, .42, .01]); }); }, Math.atan2(-x, .25 - z)); } k.pessoa([0, 0, .35], { ...eu(0), rot: 0, braco: 'alto', esc: 1.6 }); balao(k, 'é isso mesmo!', [-1, 1.65, -.3], { w: 1.15, h: .32 }); balao(k, 'é isso mesmo!', [.95, 1.65, -.3], { w: 1.15, h: .32 }); },
    },
    {
      trilho: 'Dez para um', quando: 'Economia da atenção', onde: 'Praça das telas', titulo: ['A raiva corre,', 'a correção anda'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O vídeo indignado tem dez vezes mais visualizações que a correção publicada no dia seguinte. A receita depende do tempo de permanência, e isso favorece o conteúdo intenso. Pós-verdade, palavra do ano do Oxford em 2016: emoções e crenças pesam mais que fatos.',
      gancho: 'E de graça, o que se paga?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O vídeo', em: [-1.4, 2.5, -.3], nota: 'Dez vezes mais gente parou para assistir.' }, { t: 'A correção', em: [2.3, 1.85, -.1], nota: 'Saiu no dia seguinte e quase ninguém viu.' }],
      cena: k => { celular(k, [-1.4, .1, -.6], 1.3, ['#d83a30', '#d83a30', '#e86a3a', '#d83a30']); celular(k, [2.3, .1, -.3], .8, ['#6a8aa0', '#6a8aa0', '#6a8aa0', '#6a8aa0']); for (let i = 0; i < 20; i++) k.pessoa([-3.1 + (i % 10) * .4 + Math.floor(i / 10) * .2, 0, .4 + Math.floor(i / 10) * .5], { ...eu(i), rot: Math.PI, esc: 1.15, braco: i % 5 ? undefined : 'alto' }); for (let i = 0; i < 2; i++) k.pessoa([2.1 + i * .45, 0, .6], { ...eu(i + 1), rot: Math.PI, esc: 1.15 }); },
    },
    {
      trilho: 'A lanterna', quando: 'LGPD, 2018', onde: 'Dentro do aplicativo', titulo: ['Luz grátis,', 'agenda em troca'], luz: 'noite', chao: 'palco', fundo: 'pedra', som: ['vento'],
      texto: 'O aplicativo gratuito de lanterna pede acesso à agenda de contatos. A Lei Geral de Proteção de Dados exige finalidade e necessidade na coleta. Para acender uma luz, ninguém precisa saber quem são seus amigos. O pedido excessivo revela que o produto é o dado do usuário.',
      gancho: 'Que regra vale para as plataformas?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O serviço', em: [-1.9, 1.95, .2], nota: 'Uma lanterna simples, que não custou nada.' }, { t: 'O preço', em: [1.8, 1.95, .2], nota: 'Nomes e telefones de todo mundo que você conhece.' }],
      cena: k => { k.com('metal', () => { k.viga('#c8302a', [-2.7, .55, .3], [-1.85, .55, .3], .13, 26); k.viga('#2a2c30', [-1.86, .55, .3], [-1.52, .55, .3], .14, 28, .23); k.bloco('#6a6e74', [-2.3, 0, .3], [.12, .44, .12]); }); k.com('vidro', () => k.viga('#fff0b8', [-1.5, .55, .3], [-.25, .55, .3], .2, 34, .46)); k.com('pintura', () => { k.bloco(AZUL, [1.8, .25, .2], [1.5, 1.2, .08]); k.bloco(PAPEL, [1.8, .3, .25], [1.4, 1.1, .04]); for (let i = 0; i < 5; i++) { k.esfera(['#8a5a3c', '#e0b08a', '#5a3a28', '#c98f66', '#a06a48'][i], [1.28, 1.25 - i * .2, .28], .07, [1, 1, .3], 2); k.bloco('#4a4a50', [1.75, 1.22 - i * .2, .275], [.6, .035, .005]); k.bloco('#a8a8a8', [2.25, 1.22 - i * .2, .275], [.28, .025, .005]); } }); k.pessoa([.2, 0, -.4], { ...eu(0), rot: .8 }); k.vivo(() => k.com('metal', () => { k.anel('#d8a030', [0, 0, 0], .1, .03, [0, 0, 0]); }), (g, t) => g.position.set(1.8 - ((t * .3) % 1) * 1.2, .75, .45)); k.foco = { em: [.6, 1.6, 1.3], forca: 8, cor: '#ffe8b8' }; },
    },
    {
      trilho: 'A tensão', quando: '2014 e 2025', onde: 'Supremo Tribunal Federal', titulo: ['Dois valores', 'na mesma balança'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'O Marco Civil da Internet, de 2014, fixou princípios como neutralidade de rede e privacidade. Em 2025, o STF reviu a regra de responsabilidade das plataformas prevista no artigo 19. De um lado, liberdade de expressão; do outro, proteção contra danos. Usar o marco com a tensão mostra domínio.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Expressão', em: [-2, 2.1, .2], nota: 'Falar sem medo é um valor que a lei protege.' }, { t: 'Proteção', em: [2, 2.1, .2], nota: 'Não ser ferido pelo que circula também é.' }],
      cena: k => { k.templo([0, 0, -1.7], { esc: 1.1 }); k.balanca([0, 0, .1], 0, 1.3); k.pessoa([-2, 0, .4], { ...eu(0), rot: .8, braco: 'alto' }); k.pessoa([-2.7, 0, .5], { ...eu(3), rot: .9, mao: 'cartaz', corMao: PAPEL }); k.pessoa([2, 0, .4], { ...eu(1), rot: -.8 }); k.pessoa([2.7, 0, .5], { ...eu(6), rot: -.9, mao: 'livro' }); },
    },
  ],
};

export const midiaTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-de-redacao-midia-e-sociedade', nome: 'Tema: Mídia e Sociedade', materia: 'redacao',
  fecho: 'Nenhuma das ações remove opinião: elas tornam visível o critério e fortalecem o leitor.',
  atos: [
    {
      trilho: 'A definição', quando: 'Impactos na saúde pública', onde: 'Sala de prova', titulo: ['Três parágrafos', 'de dicionário'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'O tema pedia os impactos da desinformação na saúde pública. A redação definiu fake news por três parágrafos. A definição está correta, mas a proposta pedia consequências. Pergunte: que danos a desinformação causa à saúde, e por quê?',
      gancho: 'Como a mentira chega tão longe?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O que se escreveu', em: [-1.6, 2.7, -.3], nota: 'Correto do começo ao fim, e fora do pedido.' }, { t: 'O que se pediu', em: [1.7, 2.3, -.2], nota: 'Danos: recusa vacinal, automedicação, doença.' }],
      cena: k => { folhao(k, [-1.6, .5, -.4], { w: 1.8, h: 1.95, linhas: 14, marcas: Object.fromEntries(Array.from({ length: 12 }, (_, i) => [i, '#d8d0e8'])) }); k.placa('impactos', [1.7, 1.35, -.4], { w: 1.8, h: .55, fundo: VERM, tinta: PAPEL, pes: true }); k.pessoa([0, 0, .4], { ...eu(0), rot: 1.1, mao: 'livro' }); k.com('metal', () => k.bloco('#e4e8ea', [2.4, 0, .5], [.6, .5, .4])); for (let i = 0; i < 4; i++) k.com('vidro', () => k.cilindro('#7ab0c0', [2.2 + i * .13, .5, .5], .045, .16, .045, 16)); },
    },
    {
      trilho: 'O áudio', quando: 'Cem grupos antes do almoço', onde: 'Bairro inteiro', titulo: ['O medo', 'engaja mais'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O áudio alarmista sobre a vacina chega a cem grupos antes do almoço. A plataforma recompensa o engajamento, e o medo engaja mais que a explicação técnica. É o primeiro argumento: a economia da atenção explica por que o falso circula mais.',
      gancho: 'E por que se acredita nele?', camera: { ang: 4, alt: 19, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'A origem', em: [-2.6, 1.85, 0], nota: 'Um único celular, às sete da manhã. Um toque.' }, { t: 'Os grupos', em: [1.5, 1.95, -.3], nota: 'Cada um repassa a todos que conhece. Sem checar.' }],
      cena: k => { const p: [number, number][] = [[-2.6, .3], [-1.2, -.6], [-1.1, .3], [-1.2, 1.05], [.3, -.9], [.4, -.2], [.4, .5], [.3, 1.1], [1.8, -1], [1.9, -.4], [2, .2], [2, .8], [3, -.6], [3.1, .1], [3.1, .8]]; p.forEach(([x, z], i) => k.pessoa([x, 0, z], { ...eu(i), rot: i ? -.6 : 1.2, esc: 1.25, braco: 'baixo' })); const L: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [4, 8], [5, 9], [6, 10], [7, 11], [8, 12], [9, 12], [10, 13], [11, 14]]; L.forEach(([a, b], i) => k.surgir(() => elo(k, [p[a][0], .85, p[a][1]], [p[b][0], .85, p[b][1]], '#d8402e', .28), i * .03, .15 + i * .04)); },
    },
    {
      trilho: 'A confiança', quando: 'Quem enviou', onde: 'Mesa da cozinha', titulo: ['“Foi minha tia', 'que mandou”'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Segundo argumento: sem formação para checar a origem, o leitor confia em quem enviou, e não na fonte. A Base Nacional Comum Curricular já prevê textos de mídia em Língua Portuguesa, mas a verificação raramente vira rotina escolar. Dois lados: o sistema e o leitor.',
      gancho: 'Como tornar visível o critério?', camera: { ang: -4, alt: 16, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Quem enviou', em: [-1.35, 1.95, .1], nota: 'O afeto faz o papel que a fonte deveria fazer.' }, { t: 'A pergunta', em: [1.3, 2.45, .2], nota: 'Fonte, data, autoria, contexto: ninguém perguntou.' }],
      cena: k => { parede(k, -1.2, 6.4, '#e0c8a0', 2.3); k.mesa([0, 0, .35], 1.9, .9, { h: .52, papeis: 0 }); k.pessoa([-1.35, 0, .3], { ...eu(1), rot: 1.3, braco: 'baixo' }); k.pessoa([1.35, 0, .3], { ...eu(0), rot: -1.3 }); k.pessoa([0, 0, -.5], { ...eu(6), rot: 0 }); celular(k, [-.4, .56, .4], .24, ['#d83a30', '#d83a30', '#d83a30', '#d83a30']); balao(k, 'de onde veio?', [1.1, 1.6, .2], { w: 1.25, h: .36, pensa: true }); k.com('liso', () => { k.cilindro('#f4f0e4', [.45, .55, .4], .09, .12, .11, 24); }); k.jarro([.1, .54, .15], .6, '#4a8a9a'); k.estante([-2.6, 0, -.95], 1.1, 1.7, 0); },
    },
    {
      trilho: 'O relatório', quando: 'Frente da circulação', onde: 'Congresso', titulo: ['Abrir a caixa', 'do algoritmo'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'O Congresso Nacional exige das plataformas relatórios sobre os critérios de recomendação e a remoção de conteúdo, por meio de lei de transparência fiscalizada por órgão regulador, a fim de permitir o controle público. Detalhe: relatórios semestrais.',
      gancho: 'E a cozinha, quem ensina a checar?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A caixa', em: [-1.4, 1.95, 0], nota: 'Decidia o que cada um vê, e ninguém sabia como.' }, { t: 'O critério', em: [1.5, 2.55, -.2], nota: 'Agora está escrito, com data, para todos lerem.' }],
      cena: k => { k.com('metal', () => { k.bloco('#1c1e24', [-1.4, 0, -.1], [1.5, .06, 1.1]); k.bloco('#1c1e24', [-1.4, 0, -.63], [1.5, 1.15, .05]); for (const s of [-1, 1]) k.bloco('#1c1e24', [-1.4 + s * .73, 0, -.1], [.05, 1.15, 1.1]); k.bloco('#1c1e24', [-1.4, 1.35, -.65], [1.5, .05, 1.1], [-1, 0, 0]); }); k.engrenagem('#e0a83a', [-1.65, .6, -.1], .32, .6); k.engrenagem('#c85a3a', [-1.12, .4, -.05], .22, -.85); k.engrenagem('#4a90a8', [-1.1, .85, -.15], .18, .9); folhao(k, [1.5, .5, -.4], { w: 1.4, h: 1.7, linhas: 12, marcas: { 0: '#a8d8c0' } }); k.pessoa([.15, 0, .5], { ...eu(1), rot: -1, braco: 'alto' }); k.pessoa([2.7, 0, .4], { ...eu(6), rot: -1 }); k.pessoa([-2.7, 0, .5], { ...eu(0), rot: 1.1, mao: 'livro' }); },
    },
    {
      trilho: 'A oficina', quando: 'Frente da formação', onde: 'Escola', titulo: ['Checar', 'antes de mandar'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao', 'passaros'],
      texto: 'As secretarias estaduais de educação incluem oficinas de verificação de informação no ensino médio, com professores formados por agências de checagem, a fim de desenvolver o hábito de checar antes de compartilhar. A pergunta que faltou na cozinha vira rotina.',
      gancho: '', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Quatro perguntas', em: [0, 2.7, -.9], nota: 'Fonte, data, autoria e contexto, nesta ordem.' }, { t: 'O hábito', em: [2.75, 1.35, .6], nota: 'O dedo para um instante antes do botão. É o bastante.' }],
      cena: k => { quadro(k, 0, -1.1, 4.4, 0); ['fonte', 'data', 'autoria', 'contexto'].forEach((t, i) => k.placa(t, [-1.62 + i * 1.08, 1.25, -1.03], { w: 1, h: .42, fundo: [VERM, OURO, AZUL, VERDE][i], tinta: PAPEL })); k.pessoa([-2.8, 0, -.3], { ...eu(1), rot: .8, braco: 'alto' }); for (let i = 0; i < 4; i++) posto(k, -1.8 + i * 1.25, .5, eu(i + 1), true); },
    },
  ],
};

export const introTese: Narrativa = {
  id: 'summary-redacao-paragrafo-de-introducao-delimitando-a-opiniao', nome: 'Introdução: a Opinião', materia: 'redacao',
  fecho: 'Teste a sua frase: se ninguém razoável pode discordar, ainda não há tese.',
  atos: [
    {
      trilho: 'A constatação', quando: 'Primeira tentativa', onde: 'Lanchonete da escola', titulo: ['Todo mundo', 'concorda'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Tema: os desafios do combate à obesidade infantil no Brasil. “É um problema que afeta muitas crianças e preocupa especialistas, famílias e governos.” A frase descreve e para. Ninguém discorda, e por isso não há o que defender. O leitor fica à espera da posição.',
      gancho: 'E se for uma pergunta?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A frase', em: [-1.2, 2.55, .1], nota: 'Verdadeira, bem escrita e sem nada a provar.' }, { t: 'Todos dizem sim', em: [1.7, 1.95, .3], nota: 'Se nenhuma cabeça balança, não há debate.' }],
      cena: k => { k.pessoa([-2, 0, .3], { ...eu(0), rot: .9, braco: 'alto' }); balao(k, 'é um problema…', [-1.3, 1.65, .2], { w: 1.5, h: .4 }); for (let i = 0; i < 8; i++) k.vivo(() => k.pessoa([0, 0, 0], { ...eu(i + 1), rot: -1.1, esc: 1.4 }), (g, t) => { g.position.set(.2 + (i % 4) * .75 + Math.floor(i / 4) * .3, 0, -.2 + Math.floor(i / 4) * .7); g.rotation.x = Math.max(0, Math.sin(t * 2 + i * .1)) * .06; }); k.com('madeira', () => { k.bloco('#c86a3a', [1.2, 0, -1.2], [3.4, .65, .5]); k.bloco('#e8d0a8', [1.2, .65, -1.2], [3.5, .06, .6]); }); for (let i = 0; i < 6; i++) k.com('liso', () => k.bloco(['#e84a3a', '#f0b83a', '#4a90c8'][i % 3], [-.1 + i * .5, .71, -1.2], [.26, .3, .12])); },
    },
    {
      trilho: 'A pergunta', quando: 'Segunda tentativa', onde: 'Mesa do corretor', titulo: ['Quem devia', 'responder?'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Será que as crianças comem mal?” A pergunta transfere ao leitor a posição que cabia ao autor. A tese é uma afirmação, não uma pergunta nem uma constatação. Quem corrige abre a folha para encontrar uma posição, e recebe de volta a dúvida.',
      gancho: 'Então, como se afirma?', camera: { ang: -4, alt: 15, dist: 11.6, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O autor', em: [-1.8, 2, .3], nota: 'Passou adiante a parte que era sua. Sem perceber.' }, { t: 'O leitor', em: [1.7, 2, 0], nota: 'Queria uma posição e ganhou uma tarefa. Desiste.' }],
      cena: k => { k.pessoa([-1.8, 0, .3], { ...eu(0), rot: 1.2 }); k.com('pintura', () => { k.anel(VERM, [-.1, 1.25, .1], .36, .09, [0, 0, -.7], 4.3); k.viga(VERM, [-.02, .92, .1], [-.02, .68, .1], .09, 14); k.esfera(VERM, [-.02, .42, .1], .11, [1, 1, 1], 3); }); k.mesa([1.8, 0, .5], 1.5, .7, { h: .52, papeis: 2 }); k.pessoa([1.7, 0, 0], { ...eu(6), rot: -.7 }); k.estante([2.7, 0, -1.2], 1.3, 2, 0); },
    },
    {
      trilho: 'A tese', quando: 'Terceira tentativa', onde: 'Rua sem praça', titulo: ['Uma promessa', 'verificável'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: '“A obesidade infantil cresce menos por falta de informação das famílias que pela combinação entre ultraprocessados baratos e cidades sem espaço seguro para brincar.” Delimita, afirma e indica dois eixos. Agora o leitor pode cobrar alguma coisa do texto.',
      gancho: 'Quantos parágrafos cabem aí?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Barato', em: [-1.9, 2.15, -.2], nota: 'O pacote colorido custa menos que a fruta.' }, { t: 'Sem espaço', em: [2, 1.85, .3], nota: 'A bola espera na calçada, e o asfalto é dos carros.' }],
      cena: k => { k.com('madeira', () => { for (let j = 0; j < 3; j++) k.bloco('#8a5f3c', [-1.9, .35 + j * .5, -.4], [2.1, .05, .45]); for (const s of [-1, 1]) k.bloco('#6a4630', [-1.9 + s * 1.05, 0, -.4], [.06, 1.85, .45]); }); for (let i = 0; i < 24; i++) k.com('liso', () => k.bloco(['#e84a3a', '#f0b83a', '#4a90c8', '#e87ab0', '#5aa878'][i % 5], [-2.75 + (i % 8) * .24, .4 + Math.floor(i / 8) * .5, -.35], [.19, .32, .12])); k.placa('oferta', [-1.9, .02, .05], { w: .8, h: .28, fundo: '#ffd840', tinta: VERM }); k.pessoa([-.55, 0, .3], { ...eu(2), rot: -1.2, esc: 1.1 }); k.com('calcada', () => k.bloco('#3f4144', [2, 0, -.6], [3, .015, 1])); k.em([1.6, 0, -.65], () => k.carro('#8a3a3a', .85)); k.em([3, 0, -.45], () => k.carro('#3a5a7a', .85)); k.pessoa([1.6, 0, .5], { ...eu(0), rot: 2.8, esc: 1.1 }); k.com('pele', () => k.esfera('#f0f0ec', [2.05, .11, .6], .11, [1, 1, 1], 3)); },
    },
    {
      trilho: 'Os dois eixos', quando: 'Anunciar', onde: 'Início do caminho', titulo: ['Publicidade', 'e cantina'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Explícito: “Esse quadro decorre de dois fatores: a publicidade dirigida às crianças e a ausência de regras para as cantinas escolares.” Embutido: a tese já nomeia os dois. Em ambos os casos, o primeiro desenvolvimento trata da publicidade e o segundo, das cantinas.',
      gancho: 'E se o texto mudar de rota?', camera: { ang: 0, alt: 18, dist: 12.4, alvo: [0, .85, 0] },
      rotulos: [{ t: 'Primeira parada', em: [-.6, 2.05, -.3], nota: 'Publicidade: anunciada antes, tratada antes.' }, { t: 'Segunda parada', em: [1.9, 2.05, -.8], nota: 'Cantinas: na ordem em que foram prometidas.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 15; i++) k.cilindro('#b89468', [-3 + i * .42, .004 + i * .0004, .9 - i * .11], .36 - i * .008, .014, .36 - i * .008, 28); }); k.placa('1. publicidade', [-.6, .8, -.35], { w: 1.75, h: .42, fundo: VERM, tinta: PAPEL, pes: true }); k.placa('2. cantinas', [1.9, .85, -1], { w: 1.5, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([-2.6, 0, .85], { ...eu(1), rot: 1.4, andando: true, mao: 'livro' }); k.pessoa([-1.9, 0, .7], { ...eu(6), rot: 1.4, andando: true }); k.arvore([3.2, 0, -.2], 1); k.arvore([-3, 0, -1.1], 1.1); },
    },
    {
      trilho: 'O desvio', quando: 'Anúncio descumprido', onde: 'Mesa de correção', titulo: ['O projeto', 'abandonado'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Anunciou publicidade e cantinas; desenvolveu sedentarismo e genética. O corretor percebe que o projeto foi abandonado no caminho, e a competência que lê o projeto cai junto com a confiança. Anúncio é compromisso: cumpra o que prometeu, na ordem prometida.',
      gancho: '', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Prometido', em: [-1.7, 2.75, -.3], nota: 'O que a introdução disse que viria a seguir.' }, { t: 'Entregue', em: [1.4, 2.75, -.3], nota: 'Outro texto, que talvez fosse bom em outra folha.' }],
      cena: k => { for (const [x, a, b, ca, cb] of [[-1.7, 'publicidade', 'cantinas', VERM, AZUL], [1.4, 'sedentarismo', 'genética', '#7a7468', '#5a5650']] as const) { k.placa(a, [x, 1.7, -.4], { w: 2.1, h: .5, fundo: ca, tinta: PAPEL }); k.placa(b, [x, 1.05, -.4], { w: 2.1, h: .5, fundo: cb, tinta: PAPEL }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#6a4630', [x + s * 1.1, 0, -.45], [x + s * 1.1, 2.3, -.45], .045); }); } k.mesa([.1, 0, .6], 1.4, .65, { h: .48, papeis: 2 }); k.pessoa([-.2, 0, .1], { ...eu(6), rot: .4 }); k.pessoa([2.8, 0, .5], { ...eu(0), rot: -1.1 }); k.foco = { em: [0, 2, 1.4], forca: 11, cor: '#ffd8a0' }; },
    },
  ],
};

export const introContexto: Narrativa = {
  id: 'summary-redacao-paragrafo-de-introducao-como-contextualizar', nome: 'Introdução: o Contexto', materia: 'redacao',
  fecho: 'Quanto mais a primeira frase depender do recorte, mais pertinente ela é.',
  atos: [
    {
      trilho: 'O degrau', quando: 'Porta factual', onde: 'Calçada quebrada', titulo: ['Três quarteirões', 'por um degrau'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'maquinas'],
      texto: 'Tema: os desafios da acessibilidade urbana para pessoas com deficiência no Brasil. Contextualizar é escolher uma porta de entrada. A factual parte de uma cena: a pessoa cadeirante que contorna três quarteirões porque a calçada termina num degrau.',
      gancho: 'Que outras portas existem?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O degrau', em: [.9, 1.25, .5], nota: 'Para uns, um passo. Para outros, o fim da rua.' }, { t: 'O desvio', em: [-1.5, 1.95, .3], nota: 'Voltar, contornar, chegar atrasado ao trabalho.' }],
      cena: k => { k.com('calcada', () => { k.bloco('#b8b0a2', [-1.3, 0, .25], [4.2, .02, 1.3]); k.bloco('#a8a092', [2.2, 0, .25], [2.4, .34, 1.3]); k.bloco('#8a8276', [.98, 0, .25], [.06, .35, 1.3]); }); rodas(k, -1.1, .35, 1, 1.3); k.pessoa([1.7, .34, .2], { ...eu(0), rot: 1.3, andando: true, mao: 'mala' }); k.pessoa([2.5, .34, .4], { ...eu(6), rot: -1.2 }); k.casa([-2.6, 0, -1.1], { esc: .9, parede: '#d8a878' }); k.casa([-.8, 0, -1.2], { esc: .9, parede: '#a8b8b0' }); k.casa([2.2, .1, -1.2], { esc: .95, parede: '#c8b088' }); k.poste([.5, 0, -.45], 2); },
    },
    {
      trilho: 'As cinco portas', quando: 'Tipos de contexto', onde: 'Fachada', titulo: ['Cinco entradas,', 'o mesmo recorte'], luz: 'tarde', chao: 'palco', fundo: 'pedra', som: ['vento'],
      texto: 'Histórica: a Lei Brasileira de Inclusão, de 2015. Conceitual: acessibilidade é usar o espaço com autonomia. Comparativa: a rampa que serve à cadeira serve ao carrinho de bebê. Factual: a cena do degrau. Alusiva: o direito à cidade, de Lefebvre, 1968.',
      gancho: 'Quanto espaço a porta pode ocupar?', camera: { ang: 0, alt: 14, dist: 12.4, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Escolha uma', em: [0, 2.75, -.4], nota: 'A que leva mais depressa ao recorte do tema.' }, { t: 'Quem lê', em: [.55, .95, 1.1], nota: 'Só atravessa uma porta: não mostre as cinco.' }],
      cena: k => { parede(k, -.85, 6.9, '#d8cdb8', 2.4); ['história', 'conceito', 'contraste', 'fato', 'alusão'].forEach((t, i) => { const x = -2.6 + i * 1.3; porta(k, x, -.7, { c: [VERM, AZUL, OURO, VERDE, ROXO][i], aberta: i === 3, w: .85, h: 1.45 }); k.placa(t, [x, 1.72, -.72], { w: 1.12, h: .32, fundo: [VERM, AZUL, OURO, VERDE, ROXO][i], tinta: PAPEL }); }); k.pessoa([0, 0, .6], { ...eu(0), rot: 2.6, mao: 'livro' }); rodas(k, 1.3, .55, 1, Math.PI); },
    },
    {
      trilho: 'A desproporção', quando: 'Desde a Antiguidade…', onde: 'Folha de prova', titulo: ['Tudo história,', 'uma linha de tese'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Desde a Antiguidade, as pessoas com deficiência foram excluídas. Ao longo dos séculos… Hoje, a acessibilidade é um desafio.” Quase todo o parágrafo é história, e a frase final não afirma nada. O contexto deve ocupar no máximo metade: duas ou três linhas bastam.',
      gancho: 'Como fica na medida?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Contexto demais', em: [-1.4, 2.65, -.2], nota: 'Cinco linhas para chegar ao dia de hoje. É muito.' }, { t: 'Tese espremida', em: [1.6, 1.95, .4], nota: 'Sobrou um fio de papel para a sua opinião.' }],
      cena: k => { folhao(k, [-1.4, .5, -.3], { w: 2.1, h: 1.85, linhas: 6, cheias: 6, marcas: { 0: '#e8d090', 1: '#e8d090', 2: '#e8d090', 3: '#e8d090', 4: '#e8d090', 5: '#e8a098' } }); k.com('marmore', () => { k.coluna([.45, 0, -.8], 1.7); k.coluna([3, 0, -.9], 1.2); }); k.estatua([2.4, 0, -.7], '#e4ddd0', 1.4); k.pessoa([1.6, 0, .4], { ...eu(0), rot: -1 }); },
    },
    {
      trilho: 'A medida', quando: 'Uma frase, uma tese', onde: 'Rua desenhada para poucos', titulo: ['O direito', 'virou promessa'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“A Lei Brasileira de Inclusão, de 2015, garantiu o direito à acessibilidade, mas a cidade continua desenhada para quem anda. Calçadas irregulares e transporte sem adaptação transformam esse direito em promessa.” Uma frase de contexto, uma tese, dois eixos, espaço sobrando.',
      gancho: 'E a frase que serve para tudo?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Eixo 1: calçada', em: [-2.2, 1.55, .5], nota: 'Buraco e raiz onde a roda deveria passar.' }, { t: 'Eixo 2: ônibus', em: [1.4, 2.35, 0], nota: 'Sem elevador, a porta aberta continua fechada.' }],
      cena: k => { k.com('calcada', () => { for (let i = 0; i < 26; i++) k.bloco(i % 3 ? '#b8b0a2' : '#a49c8e', [-3.2 + (i % 13) * .3, 0, .55 + Math.floor(i / 13) * .33], [.27, .03 + k.sorte(0, .08), .3], [k.sorte(-.12, .12), 0, k.sorte(-.12, .12)]); }); k.em([1.5, 0, -.35], () => onibus(k, VERDE, 1.05)); rodas(k, .5, .85, 0, 2.6); k.pessoa([2.4, 0, .85], { ...eu(1), rot: 2.8 }); k.arvore([-2.7, 0, .1], .95); },
    },
    {
      trilho: 'A frase coringa', quando: 'Teste da troca', onde: 'Vitrine de aberturas', titulo: ['Abre tudo,', 'não abre nada'], luz: 'noite', chao: 'palco', fundo: 'pedra', som: ['vento'],
      texto: '“Vivemos em uma sociedade cada vez mais globalizada e tecnológica” abriria textos sobre mobilidade, saúde ou cultura sem mudar uma vírgula. É enchimento. Troque o tema: se a frase continua servindo, ela não era sua. E confira datas: erro na primeira linha custa a confiança.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A coringa', em: [-1.9, 1.95, .3], nota: 'Entra em qualquer fechadura e não gira nenhuma.' }, { t: 'A certa', em: [1.9, 1.95, .3], nota: 'Só serve nesta porta, e por isso ela a abre.' }],
      cena: k => { const chave = (x: number, c: string, cheia: boolean) => k.com('metal', () => { k.anel(c, [x, 1.2, .3], .26, .06, [0, 0, 0]); k.viga(c, [x, .95, .3], [x, .15, .3], .055, 12); if (cheia) { k.bloco(c, [x + .13, .16, .3], [.22, .1, .07]); k.bloco(c, [x + .1, .34, .3], [.16, .08, .07]); } }); chave(-1.9, '#8a8f94', false); chave(1.9, '#e0b040', true); for (let i = 0; i < 3; i++) porta(k, -2.7 + i * 1.15, -.85, { c: '#6a5a4a', w: .85, h: 1.45 }); porta(k, 1.9, -.85, { c: VERDE, aberta: true, w: 1, h: 1.6 }); k.pessoa([.55, 0, .5], { ...eu(1), rot: 1.1 }); k.pessoa([-.8, 0, .6], { ...eu(0), rot: -1 }); k.foco = { em: [0, 1.9, 1.6], forca: 11, cor: '#ffe0b0' }; },
    },
  ],
};
