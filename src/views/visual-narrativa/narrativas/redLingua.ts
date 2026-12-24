import type { Narrativa } from '../tipos';
import type { Kit } from '../cenario';
import { balao, elo, eu, ponte, porta } from '../pecasLing';
import { folhao, varal } from '../pecasRed';
import { carteira, celular } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0', CINZA = '#8a8078';

const rio = (k: Kit, x: number, r: number, cor = '#5a9aa8') => k.com('vidro', () => {
  for (let i = 0; i < 11; i++) k.cilindro(cor, [x + Math.sin(i * .8) * .16, .004 + i * .0006, -2.2 + i * .4], r, .012, r, 36);
});

/** Vagão com a palavra pintada no lado: a coesão é o engate, e o engate precisa aparecer. */
const vagao = (k: Kit, x: number, z: number, t: string, c: string) => {
  k.com('madeira', () => k.bloco(c, [x, .28, z], [1.35, .62, .75])); k.com('metal', () => { k.bloco('#3a4046', [x, .2, z], [1.45, .08, .8]); for (const a of [-.42, .42]) for (const s of [-.4, .4]) k.em([x + a, .16, z + s], () => k.anel('#22272c', [0, 0, 0], .13, .045, [0, 0, 0])); });
  k.placa(t, [x, .42, z + .385], { w: 1.2, h: .34, fundo: PAPEL, tinta: '#2a2420' });
};

export const referencial: Narrativa = {
  id: 'summary-redacao-recursos-de-coesao-referencial-no-texto-dissertativo', nome: 'Coesão Referencial', materia: 'redacao',
  fecho: 'Cada retomada aponta para uma pessoa só. Se a seta tem dois destinos, repita o nome.',
  atos: [
    {
      trilho: 'A corrente', quando: 'Cadeia referencial', onde: 'Rua da entrega', titulo: ['A mesma pessoa,', 'quatro nomes'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: '“O trabalho por aplicativo… essa modalidade… ela… o fenômeno.” Cada elo remete ao mesmo referente, e o texto avança sem repetir a palavra. A coesão referencial faz o leitor saber sempre de que se fala, evitando dois defeitos opostos: a repetição que cansa e a ambiguidade que confunde.',
      gancho: 'Dá para apontar também para a frente?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O referente', em: [-2.3, 2.45, .1], nota: 'Apresentado por inteiro, uma vez, no começo.' }, { t: 'As retomadas', em: [1.4, 2.45, 0], nota: 'Nomes diferentes, e sempre a mesma coisa.' }],
      cena: k => { ['trabalho por app', 'essa modalidade', 'ela', 'o fenômeno'].forEach((t, i) => { const x = -2.5 + i * 1.67; k.placa(t, [x, 1.25, -.4], { w: 1.5, h: .4, fundo: [VERM, AZUL, VERDE, OURO][i], tinta: PAPEL, pes: true }); k.pessoa([x, 0, .25], { ...eu(0), chapeu: 'capacete', mao: 'saco', corMao: '#d8492f', rot: 1.2, andando: true }); if (i < 3) elo(k, [x + .3, 1, .3], [x + 1.35, 1, .3], '#e8c040', .18); }); },
    },
    {
      trilho: 'Atrás e adiante', quando: 'Anáfora e catáfora', onde: 'Encruzilhada', titulo: ['Já dito', 'ou ainda por dizer'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Anáfora retoma o que já foi dito: “os entregadores… eles”. Catáfora antecipa: “o problema é este: a ausência de proteção previdenciária”. Na dissertação, a anáfora é muito mais frequente. Pela norma, “este” anuncia o que vem; “esse” retoma o que já passou.',
      gancho: 'Que palavras fazem esse trabalho?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Anáfora', em: [-1.8, 2.45, .2], nota: 'Vira o rosto e aponta para quem já passou.' }, { t: 'Catáfora', em: [1.8, 2.45, .2], nota: 'Aponta adiante: a palavra vem logo depois.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 16; i++) k.cilindro('#c8a070', [-3.6 + i * .48, .004 + i * .0005, .5 + Math.sin(i * .5) * .08], .38, .01, .38, 24); }); k.placa('esse', [-1.8, 1.25, -.3], { w: 1.1, h: .45, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('este', [1.8, 1.25, -.3], { w: 1.1, h: .45, fundo: VERM, tinta: PAPEL, pes: true }); k.seta(AZUL, [-1.2, 1, .1], [-2.6, 1, .1], .05); k.seta(VERM, [1.2, 1, .1], [2.6, 1, .1], .05); k.pessoa([0, 0, .5], { ...eu(1), rot: .2, mao: 'livro' }); for (let i = 0; i < 2; i++) k.pessoa([-2.35 - i * .4, 0, .5], { ...eu(i * 2), chapeu: 'capacete', rot: -1.4, andando: true, esc: 1.35 }); },
    },
    {
      trilho: 'A chapelaria', quando: 'Recursos de retomada', onde: 'Loja de chapéus', titulo: ['O sarampo', 'vira “a doença”'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Pronome: ele, este, cujo. Sinônimo: evasão, abandono escolar. Hiperônimo, a categoria mais ampla: o sarampo retomado por “a doença”. Nominalização: “o governo cortou verbas; esse corte…”. E a elipse, que omite o termo recuperável. A pessoa é uma; os chapéus mudam.',
      gancho: 'Um chapéu pode dar opinião?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Os recursos', em: [-1.2, 2.35, -.4], nota: 'Cinco modos de trocar o nome sem trocar o ser.' }, { t: 'Elipse', em: [2.4, 1.85, .2], nota: 'Nenhum chapéu: o contexto já diz quem é a pessoa.' }],
      cena: k => { k.com('madeira', () => { for (const y of [.55, 1.25]) k.bloco('#8a5f3c', [-1.1, y, -.7], [3.6, .06, .5]); for (const x of [-2.85, .65]) k.bloco('#7a5236', [x, 0, -.7], [.08, 1.95, .5]); }); const cs = ['#c89a3a', '#2a2c30', VERM, AZUL, VERDE, '#8a5a34']; cs.forEach((c, i) => { const x = -2.35 + (i % 3) * 1.25, y = .61 + Math.floor(i / 3) * .7; k.com('palha', () => { k.cilindro(c, [x, y, -.6], .27, .025, .27, 32); k.cilindro(c, [x, y + .02, -.6], .15, i % 2 ? .3 : .16, .17, 28); }); }); ['palha', 'cartola', 'boina'].forEach((c, i) => k.pessoa([-1.9 + i * .95, 0, .45], { ...eu(0), chapeu: c as 'palha', rot: .3 })); k.pessoa([2.4, 0, .2], { ...eu(0), rot: -.4 }); k.pessoa([1.4, 0, .1], { ...eu(6), rot: -.9, mao: 'livro' }); },
    },
    {
      trilho: 'O nome que julga', quando: 'Retomada avaliativa', onde: 'Laboratório', titulo: ['“Essa redução”', 'ou “esse retrocesso”'], luz: 'inverno', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“O governo reduziu a verba das universidades; essa redução afetou a pesquisa.” Agora: “esse retrocesso afetou a pesquisa”. A segunda já opina enquanto retoma. É a retomada mais argumentativa. Use-a quando o juízo estiver sustentado, e não como adjetivação gratuita.',
      gancho: 'E quando ninguém sabe de quem se fala?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Constata', em: [-1.7, 2.65, -.4], nota: 'Diz o que houve, sem tomar partido do fato.' }, { t: 'Avalia', em: [1.7, 2.65, -.4], nota: 'Diz o que houve e já mostra o que pensa disso.' }],
      cena: k => { k.placa('essa redução', [-1.7, 1.5, -.6], { w: 2, h: .5, fundo: CINZA, tinta: PAPEL, pes: true }); k.placa('esse retrocesso', [1.7, 1.5, -.6], { w: 2.2, h: .5, fundo: VERM, tinta: PAPEL, pes: true }); k.com('metal', () => k.bloco('#c8d0d4', [0, 0, .2], [2.6, .52, .65])); k.com('vidro', () => { for (let i = 0; i < 4; i++) { const x = -1 + i * .35; k.cilindro(['#7ab0c0', '#c87a5a', '#8ab07a', '#d8d8dc'][i], [x, .52, .15], .1, .16, .05, 24); k.cilindro('#dfe8ea', [x, .68, .15], .035, .14, .035, 18); } }); k.com('metal', () => { k.cilindro('#2a2c30', [.8, .52, .2], .16, .04, .16, 26); k.viga('#2a2c30', [.92, .54, .2], [.92, .95, .2], .03); k.viga('#2a2c30', [.92, .92, .2], [.72, .72, .24], .045); }); k.pessoa([-.3, 0, -.35], { ...eu(1), cor: '#eef0ee', saia: '#e4e8ea', rot: 0 }); k.cadeira([2.2, 0, .5], -.5, 1.15); k.cadeira([-2.3, 0, .5], .5, 1.15); },
    },
    {
      trilho: 'De quem?', quando: 'Um só antecedente', onde: 'Corredor da escola', titulo: ['“Suas notas”', 'as de quem?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O professor conversou com o aluno sobre suas notas.” As notas de quem? “O Estado e as famílias devem agir, mas eles nem sempre têm recursos.” Repita o termo ou identifique: “o poder público, porém”. Repetir os substantivos é mais claro que acertar a regra e confundir o leitor.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Quem ensina', em: [-1.6, 1.95, .2], nota: 'A seta pode chegar aqui: as notas que deu.' }, { t: 'Quem estuda', em: [1.6, 1.75, .2], nota: 'Ou pode chegar aqui: as notas que ele tirou.' }],
      cena: k => { folhao(k, [0, .45, -.4], { w: 1.1, h: 1.35, linhas: 7, marcas: { 1: '#f0d060' } }); elo(k, [-.55, 1.5, -.3], [-1.5, 1.35, .1], VERM, .25); elo(k, [.55, 1.5, -.3], [1.5, 1.2, .1], VERM, .25); k.pessoa([-1.6, 0, .3], { ...eu(6), rot: 1, mao: 'livro' }); k.pessoa([1.6, 0, .3], { ...eu(0), rot: -1, esc: 1.35 }); for (const x of [-2.8, 2.7]) k.com('metal', () => { for (let i = 0; i < 2; i++) { k.bloco('#5a8a9a', [x + i * .42 - .2, 0, -1], [.4, 1.6, .4]); k.bloco('#3a6a7a', [x + i * .42 - .08, .8, -.79], [.04, .12, .02]); } }); },
    },
  ],
};

export const sequencial: Narrativa = {
  id: 'summary-redacao-recursos-de-coesao-sequencial-no-texto-dissertativo', nome: 'Coesão Sequencial', materia: 'redacao',
  fecho: 'Primeiro descubra a relação entre as ideias; só depois escolha a palavra que a diz.',
  atos: [
    {
      trilho: 'O engate', quando: 'Conectivos e relações', onde: 'Estação', titulo: ['O texto anda', 'porque engata'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['trem'],
      texto: 'Coesão sequencial é o que faz o texto progredir: liga orações, períodos e parágrafos e diz qual é a relação entre eles. Adição, oposição, concessão, causa, consequência, conclusão, condição, finalidade. Cada conectivo é um engate de um tipo, e não serve em qualquer vagão.',
      gancho: 'E se o engate for do tipo errado?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Uma ideia', em: [-1.75, 1.75, .2], nota: 'Sozinha fica parada, por melhor que seja.' }, { t: 'O engate', em: [0, 1.75, .4], nota: '“Por isso”: afirma que uma ideia puxa a outra.' }],
      cena: k => { k.com('metal', () => { for (const z of [-.3, .3]) k.bloco('#6a6e74', [0, .01, z], [9, .04, .05]); }); k.com('madeira', () => { for (let i = 0; i < 15; i++) k.bloco('#6a4a30', [-4.2 + i * .6, 0, 0], [.2, .02, 1]); }); vagao(k, -1.75, 0, 'chove pouco', AZUL); vagao(k, 1.75, 0, 'falta água', VERM); k.com('metal', () => { k.viga('#c8a050', [-1, .28, 0], [1, .28, 0], .045); k.anel('#c8a050', [0, .28, 0], .13, .04, [Math.PI / 2, 0, 0]); }); k.placa('por isso', [0, .5, .1], { w: 1, h: .32, fundo: OURO, tinta: PAPEL }); k.pessoa([-2.6, 0, .95], { ...eu(0), chapeu: 'quepe', rot: .8, braco: 'alto' }); k.pessoa([.95, 0, 1], { ...eu(1), rot: -2.6, esc: 1.3 }); },
    },
    {
      trilho: 'O falso portanto', quando: 'Relação que não existe', onde: 'Desvio', titulo: ['A placa diz sim,', 'o trilho diz não'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['trem', 'vento'],
      texto: '“Portanto” diz que o que vem depois é consequência do que veio antes. Se não for, o texto fica incoerente, mesmo com aparência coesa. A escolha começa pelo conteúdo: identifique a relação entre as ideias, depois procure a palavra que a expressa.',
      gancho: 'Então basta decorar uma lista?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Causa', em: [-1.9, 1.85, .2], nota: 'A linha sai daqui e segue para outro lado.' }, { t: 'Conclusão', em: [2.1, 1.85, -.8], nota: 'Está noutro trilho: a palavra não a alcança.' }],
      cena: k => { k.com('metal', () => { for (const z of [.1, .7]) k.viga('#6a6e74', [-4.5, .03, z], [.6, .03, z], .03); for (const z of [-1.1, -.55]) k.viga('#6a6e74', [.9, .03, z], [4.8, .03, z], .03); }); k.com('madeira', () => { for (let i = 0; i < 9; i++) k.bloco('#6a4a30', [-4.2 + i * .6, 0, .4], [.18, .02, .9]); for (let i = 0; i < 7; i++) k.bloco('#6a4a30', [1.1 + i * .6, 0, -.83], [.18, .02, .9]); }); vagao(k, -1.9, .4, 'causa', AZUL); vagao(k, 2.1, -.83, 'conclusão', VERM); k.placa('portanto →', [.2, 1.35, -.6], { w: 1.6, h: .45, fundo: OURO, tinta: PAPEL, pes: true }); k.pessoa([.3, 0, .8], { ...eu(6), rot: 2.4, braco: 'baixo' }); },
    },
    {
      trilho: 'A oficina', quando: 'Variedade', onde: 'Bancada de ferramentas', titulo: ['Poucas', 'e bem conhecidas'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Repetir “além disso” em todo parágrafo empobrece; trocar “mas” por “não obstante” só porque soa formal produz erro. Conheça bem três ou quatro de cada relação. “Embora” exige subjuntivo: “embora o governo invista”. “Apesar de” pede infinitivo ou substantivo: “apesar do investimento”.',
      gancho: 'E a vírgula, onde fica?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Painel', em: [-.8, 2.6, -.6], nota: 'Cada ferramenta tem lugar, encaixe e função.' }, { t: 'Só pela pose', em: [2.3, 1.7, .4], nota: 'Brilha muito, e quem a comprou não sabe usar.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#a8845a', [-.8, .75, -.8], [3.6, 1.35, .08]); k.bloco('#8a5f3c', [-.8, 0, -.4], [3.6, .6, .7]); }); ['mas', 'porém', 'embora', 'porque', 'logo', 'para que'].forEach((t, i) => k.placa(t, [-2 + (i % 3) * 1.2, 1.55 - Math.floor(i / 3) * .45, -.73], { w: 1.05, h: .3, fundo: [VERM, VERM, ROXO, AZUL, OURO, VERDE][i], tinta: PAPEL })); k.pessoa([-.9, 0, .4], { ...eu(1), rot: 2.8, braco: 'alto' }); k.com('marmore', () => k.bloco('#e0dccf', [2.3, 0, 0], [1, .5, .6])); k.com('metal', () => { k.viga('#e8c040', [1.95, .62, .05], [2.6, .8, .05], .06); k.engrenagem('#e8c040', [2.62, .85, .05], .2, .5); }); k.pessoa([2.9, 0, .6], { ...eu(0), rot: -1 }); k.pessoa([.6, 0, .5], { ...eu(6), rot: -2.6, mao: 'martelo' }); },
    },
    {
      trilho: 'A vírgula', quando: 'Posição e pontuação', onde: 'Sala de aula', titulo: ['O conectivo', 'no meio da frase'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Deslocado para o meio da oração, o conectivo fica entre vírgulas: “a medida, entretanto, não foi suficiente”. No início do período, “no entanto” e “portanto” costumam levar vírgula depois. “Mas” e “porém” pedem vírgula antes ao ligar orações. O desvio pesa na competência 1.',
      gancho: 'E entre um parágrafo e outro?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Entre vírgulas', em: [0, 2.65, -.6], nota: 'Duas, como dois braços: uma só derruba a frase.' }, { t: 'A turma', em: [-1.9, .2, 1.4], nota: 'Lê em voz alta e ouve onde a voz se quebra.' }],
      cena: k => { k.placa('a medida', [-2.05, 1.4, -.75], { w: 1.4, h: .5, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('entretanto', [0, 1.4, -.75], { w: 1.6, h: .5, fundo: OURO, tinta: PAPEL, pes: true }); k.placa('não bastou', [2.1, 1.4, -.75], { w: 1.6, h: .5, fundo: AZUL, tinta: PAPEL, pes: true }); for (const x of [-1.08, 1.05]) k.com('pintura', () => { k.esfera(VERM, [x, 1.45, -.7], .1, [1, 1, 1], 3); k.viga(VERM, [x + .04, 1.42, -.7], [x - .08, 1.18, -.7], .06, 14, .015); }); for (let i = 0; i < 8; i++) carteira(k, -2.4 + (i % 4) * 1.2, .2 + Math.floor(i / 4) * .65, eu(i)); k.pessoa([2.6, 0, .4], { ...eu(6), rot: -1.2, braco: 'alto' }); },
    },
    {
      trilho: 'A passagem', quando: 'Entre parágrafos', onde: 'Ponte', titulo: ['Um pé no que foi dito,', 'outro no que vem'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['mar', 'passaros'],
      texto: '“Além disso, a desinformação…” liga. “Além da falta de acesso à informação de qualidade, a desinformação ativa também…” liga e retoma: mostra exatamente como os dois argumentos se somam. O conectivo sozinho é uma opção; combinado com a retomada do conteúdo, é melhor.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Parágrafo 1', em: [-2.4, 2.5, -.4], nota: 'A falta de acesso já foi provada deste lado.' }, { t: 'Além de…', em: [0, 2.05, .2], nota: 'Leva a ideia anterior nas costas ao atravessar.' }, { t: 'Parágrafo 2', em: [2.4, 2.5, -.4], nota: 'A desinformação ativa entra como acréscimo.' }],
      cena: k => { rio(k, 0, 1.05); ponte(k, 0, 0, 2.6); k.placa('acesso', [-2.4, 1.35, -.6], { w: 1.2, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('boato', [2.4, 1.35, -.6], { w: 1.2, h: .42, fundo: VERM, tinta: PAPEL, pes: true }); k.pessoa([-2.2, 0, .5], { ...eu(0), rot: 1.3, mao: 'saco', andando: true }); k.pessoa([2.3, 0, .5], { ...eu(1), rot: -1, braco: 'alto' }); },
    },
  ],
};

export const problemas: Narrativa = {
  id: 'summary-redacao-coesao-no-texto-dissertativo-analise-de-problemas', nome: 'Problemas de Coesão', materia: 'redacao',
  fecho: 'Procure um defeito de cada vez. Entre parágrafos, leia só a última frase e a primeira.',
  atos: [
    {
      trilho: 'O eco', quando: 'Repetição', onde: 'Vale', titulo: ['A violência, a violência,', 'a violência'], luz: 'dia', chao: 'pedra', fundo: 'montanhas', som: ['vento'],
      texto: 'O mesmo substantivo em frases seguidas cansa e não avança. É o primeiro dos cinco defeitos mais frequentes. A correção: sinônimo preciso, hiperônimo, “a violência” vira “esse fenômeno”, ou elipse, quando o sujeito já está claro. Três ocorrências em frases seguidas pedem variação.',
      gancho: 'E se eu trocar por “ele”?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O grito', em: [-2.3, 2.1, .5], nota: 'Disse uma vez, e estava claro para todos.' }, { t: 'O eco', em: [1.8, 2.75, -.7], nota: 'Volta igual, só mais fraco: nada de novo.' }],
      cena: k => { k.pessoa([-2.3, 0, .5], { ...eu(0), rot: 1.1, braco: 'alto' }); [1.7, 1.35, 1.05].forEach((w, i) => k.placa('a violência', [-1 + i * 1.65, .75 + i * .35, 0 - i * .4], { w, h: w * .28, fundo: i ? (i > 1 ? '#c8b0a8' : '#b87a70') : VERM, tinta: PAPEL, pes: true })); k.pedras(5, [1.4, .6], .3); },
    },
    {
      trilho: 'Dois alvos', quando: 'Referência ambígua', onde: 'Reunião na escola', titulo: ['“Ele não tem', 'recursos”'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O governo e a escola devem agir, mas ele não tem recursos.” Circule cada pronome e trace uma seta até o antecedente. Se a seta pode ir para dois lugares, há ambiguidade. Corrija com o nome: “o poder público, porém, não tem recursos”.',
      gancho: 'E a palavra que mente?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O governo', em: [-1.8, 2.55, -.3], nota: 'A seta aponta para cá, talvez. Quem garante?' }, { t: 'A escola', em: [1.8, 2.55, -.3], nota: 'Ou para cá: o leitor é que terá de adivinhar.' }],
      cena: k => { k.placa('governo', [-1.8, 1.5, -.6], { w: 1.4, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('escola', [1.8, 1.5, -.6], { w: 1.4, h: .42, fundo: VERDE, tinta: PAPEL, pes: true }); k.pessoa([-1.8, 0, 0], { ...eu(6), cor: '#2a3040', calca: '#2a3040', rot: .5 }); k.pessoa([1.8, 0, 0], { ...eu(1), rot: -.5, mao: 'livro' }); k.placa('ele', [0, .75, .2], { w: .8, h: .42, fundo: VERM, tinta: PAPEL, pes: true }); k.seta(VERM, [-.45, 1, .25], [-1.4, 1, .15], .05); k.seta(VERM, [.45, 1, .25], [1.4, 1, .15], .05); for (let i = 0; i < 4; i++) k.pessoa([-1.2 + i * .8, 0, 1], { ...eu(i), rot: Math.PI, esc: 1.15 }); },
    },
    {
      trilho: 'A palavra errada', quando: 'Conectivo inadequado', onde: 'Cruzamento', titulo: ['Seta de “portanto”,', 'rua sem saída'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: 'Sublinhe cada conectivo e diga em voz baixa a relação que ele indica: adição, oposição, causa, consequência, conclusão. Confira se o conteúdo tem essa relação. Se não tem, troque pela palavra certa; às vezes basta retirá-la, porque não há relação a explicitar.',
      gancho: 'E quando não há placa nenhuma?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A promessa', em: [-1.4, 2.75, -.2], nota: 'Anuncia uma consequência a quem vem lendo.' }, { t: 'O muro', em: [1.7, 2.1, -.3], nota: 'Não havia consequência alguma: fim da rua.' }],
      cena: k => { k.placa('portanto →', [-1.4, 1.55, -.4], { w: 1.8, h: .5, fundo: OURO, tinta: PAPEL, pes: true }); k.com('tijolo', () => { for (let j = 0; j < 8; j++) for (let i = 0; i < 7; i++) k.bloco('#a85a3c', [.75 + i * .36 + (j % 2) * .17, j * .19, -.4], [.34, .175, .24]); }); k.pessoa([.35, 0, .3], { ...eu(0), rot: 1.6, mao: 'mala' }); k.pessoa([-.6, 0, .6], { ...eu(1), rot: 1.4, andando: true }); k.pessoa([-1.5, 0, .7], { ...eu(3), rot: 1.4, andando: true }); },
    },
    {
      trilho: 'O salto', quando: 'Ausência de transição', onde: 'Creche e trabalho', titulo: ['Última frase,', 'primeira frase'], luz: 'tarde', chao: 'grama', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: 'Leia só a última frase de um parágrafo e a primeira do seguinte. Se nada as liga, falta transição. Parágrafo 1: a falta de vagas em creches. Parágrafo 2: “Além da falta de vagas, a distância entre a creche e o trabalho das mães também limita o acesso”. A ponte está nas primeiras palavras.',
      gancho: 'E frases curtas demais?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A vaga', em: [-2.2, 2.5, -.5], nota: 'Primeira barreira: conseguir lugar na creche.' }, { t: 'A distância', em: [.8, 1.95, .5], nota: 'Segunda barreira: levar e buscar todo dia.' }],
      cena: k => { k.casa([-2.3, 0, -1], { esc: .95, parede: '#e8c860' }); k.placa('creche', [-1.2, .85, -.4], { w: 1, h: .34, fundo: VERM, tinta: PAPEL, pes: true }); k.com('terra', () => { for (let i = 0; i < 12; i++) k.cilindro('#c8a070', [-2 + i * .42, .004 + i * .0006, .5 + Math.sin(i * .6) * .12], .34, .01, .34, 24); }); k.pessoa([.5, 0, .5], { ...eu(1), rot: 1.3, andando: true, mao: 'mala' }); k.pessoa([.05, 0, .65], { ...eu(2), rot: 1.3, andando: true, esc: .85 }); k.fabrica([2.7, 0, -1.2], { esc: .7, chamines: 1 }); k.relogio([1.6, 1.4, -.7], .28, 7); k.com('metal', () => k.viga('#3a4046', [1.6, 0, -.74], [1.6, 1.4, -.74], .035)); },
    },
    {
      trilho: 'Os degraus soltos', quando: 'Fragmentação', onde: 'Quintal', titulo: ['Junte as frases,', 'e elas explicam'], luz: 'dia', chao: 'grama', fundo: 'casario', som: ['passaros'],
      texto: '“A creche é cara. Muitas mães não trabalham.” Duas frases curtas, sem relação explicitada: o leitor monta sozinho, e pode montar outra coisa. Subordine: “Como a creche particular é cara, muitas mães deixam o emprego”. A causa apareceu, e o texto voltou a andar.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Soltas', em: [-1.9, 1.85, .4], nota: 'Tábuas no chão: ninguém consegue subir por elas.' }, { t: 'Subordinadas', em: [1.6, 2.75, 0], nota: 'As mesmas tábuas, agora uma escada: levam a algum lugar.' }],
      cena: k => { k.com('madeira', () => { for (let i = 0; i < 5; i++) k.bloco('#c89a64', [-2.6 + k.sorte(0, 1.4), .02 + i * .03, .3 + k.sorte(0, .5)], [.85, .06, .16], [0, k.sorte(-.8, .8), 0]); for (const s of [-.35, .35]) k.viga('#8a5f3c', [.7, 0, s], [2.4, 1.5, s], .05); for (let i = 0; i < 6; i++) k.bloco('#c89a64', [.88 + i * .28, .17 + i * .247, 0], [.26, .05, .75]); k.bloco('#a8784a', [2.75, 1.45, 0], [.75, .08, .9]); for (const s of [-.4, .4]) k.viga('#8a5f3c', [3, 0, s], [3, 1.45, s], .05); }); k.pessoa([-1.9, 0, -.2], { ...eu(0), rot: .5, braco: 'baixo' }); k.pessoa([1.45, .66, 0], { ...eu(1), rot: 1.4, andando: true, esc: 1.35 }); k.placa('como', [.3, .5, .65], { w: .8, h: .32, fundo: OURO, tinta: PAPEL, pes: true }); },
    },
  ],
};

export const linguisticos: Narrativa = {
  id: 'summary-redacao-recursos-linguisticos-norma-clareza-e-expressividade', nome: 'Norma, Clareza e Expressividade', materia: 'redacao',
  fecho: 'O recurso explica melhor ou só enfeita? Se a frase fica mais precisa sem ele, retire-o.',
  atos: [
    {
      trilho: 'O traje', quando: 'Norma-padrão', onde: 'Provador', titulo: ['A roupa certa', 'para esta festa'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'A norma-padrão é a variedade usada em textos formais e descrita pelas gramáticas normativas. A redação a exige porque o gênero pertence à esfera formal. A competência 1 avalia convenções de escrita, gramática e escolha de registro. Não é a única língua: é a deste lugar.',
      gancho: 'Onde mais se tropeça?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Em casa', em: [-1.5, 1.95, .3], nota: 'A fala do dia a dia: viva, e certa no seu lugar.' }, { t: 'Na prova', em: [1.4, 2.35, .1], nota: 'O registro formal: acordo entre quem escreve e lê.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#8a5f3c', [0, 0, -.8], [1.3, 1.9, .1]); }); k.com('metal', () => k.bloco('#c8d8dc', [0, .1, -.74], [1.1, 1.7, .02])); k.pessoa([-1.5, 0, .3], { ...eu(0), rot: .8, descalco: true }); k.pessoa([1.4, 0, .2], { ...eu(0), cor: '#1c1c22', calca: '#1c1c22', chapeu: 'cartola', rot: -.6, esc: 1.6 }); k.com('madeira', () => { k.viga('#7a5236', [-2.9, 1.5, -.6], [-1.6, 1.5, -.6], .03); for (const x of [-2.9, -1.6]) k.viga('#7a5236', [x, 0, -.6], [x, 1.5, -.6], .035); }); [VERM, AZUL, VERDE, OURO].forEach((c, i) => k.com('pano', () => k.bloco(c, [-2.7 + i * .3, .8, -.6], [.07, .68, .4]))); k.estante([2.7, 0, -.9], 1.3, 1.9, 0); },
    },
    {
      trilho: 'Cinco tropeços', quando: 'Revisão dirigida', onde: 'Pista de obstáculos', titulo: ['Os mesmos', 'cinco degraus'], luz: 'dia', chao: 'grama', fundo: 'campos', som: ['multidao', 'vento'],
      texto: 'Poucos e previsíveis: concordância com sujeito posposto, “faltam recursos”; crase antes de feminino regido por “a”; vírgula entre sujeito e verbo; regência de assistir, visar, implicar; “onde” para o que não é lugar. Não releia procurando “erros”: procure estes cinco.',
      gancho: 'Sem erro, já está claro?', camera: { ang: 4, alt: 17, dist: 12.6, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Já conhecidos', em: [-.5, 1.95, 0], nota: 'Estão sempre no mesmo lugar da pista. Treine cada salto.' }, { t: 'Quem revisa', em: [-2.7, 1.95, .7], nota: 'Olha um por vez, na ordem, com a lista na mão.' }],
      cena: k => { ['concordância', 'crase', 'vírgula', 'regência', 'onde'].forEach((t, i) => { const x = -1.85 + i * 1.08, z = .15 - (i % 2) * .5; k.com('madeira', () => { for (const s of [-.45, .45]) k.viga('#e8e0d0', [x + s, 0, z], [x + s, .62, z], .03); }); k.placa(t, [x, .42, z + .02], { w: 1, h: .24, fundo: [VERM, AZUL, VERDE, OURO, ROXO][i], tinta: PAPEL }); }); k.pessoa([-2.7, 0, .7], { ...eu(6), rot: 1.1, mao: 'livro' }); k.pessoa([-2.35, 0, .1], { ...eu(0), rot: 1.5, andando: true }); k.vivo(() => k.pessoa([0, 0, 0], { ...eu(1), saia: undefined, rot: 1.5, andando: true, esc: 1.35 }), (g, t) => { const u = (t * .22) % 1; g.position.set(-1.3 + u * 1.1, Math.sin(u * Math.PI) * .75, .55); }); },
    },
    {
      trilho: 'O novelo', quando: 'Clareza', onde: 'Sala de costura', titulo: ['Desenrole', 'antes de entregar'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“A questão da evasão escolar, que, apesar dos programas que o governo, que tem responsabilidade constitucional, criou, persiste, é grave.” Reescrita: “A evasão escolar persiste apesar dos programas criados pelo governo”. Período controlado, ordem direta, referência inequívoca.',
      gancho: 'Claro, mas sem graça?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Encaixada', em: [-1.6, 1.95, .2], nota: 'O verbo se perde no meio de tantos “que”.' }, { t: 'Direta', em: [1.4, 1.75, .2], nota: 'Sujeito, verbo, complemento: entende-se de primeira.' }],
      cena: k => { k.com('pano', () => { for (let i = 0; i < 16; i++) k.em([-1.6, .62, .2], () => k.anel(i % 3 ? VERM : '#c85a50', [0, 0, 0], .58 - (i % 4) * .03, .045, [i * .7, i * .5, i * .3])); }); k.com('pano', () => { for (let i = 0; i < 7; i++) k.viga(VERM, [-1 + i * .52, .06 + (i < 2 ? .2 - i * .1 : 0), .4], [-.48 + i * .52, .06 + (i < 1 ? .1 : 0), .4], .04); }); k.mesa([1.6, 0, -.4], 1.8, .6, { h: .5, papeis: 1 }); k.com('madeira', () => { for (let i = 0; i < 3; i++) { k.cilindro('#c89a64', [1.1 + i * .45, .52, -.4], .1, .03, .1, 22); k.cilindro([VERM, AZUL, OURO][i], [1.1 + i * .45, .55, -.4], .09, .2, .09, 22); k.cilindro('#c89a64', [1.1 + i * .45, .75, -.4], .1, .03, .1, 22); } }); k.pessoa([.1, 0, .1], { ...eu(1), rot: -.8, braco: 'baixo' }); k.pessoa([2.6, 0, .4], { ...eu(6), rot: -1.2 }); },
    },
    {
      trilho: 'O foco', quando: 'Vocabulário preciso', onde: 'Fila do emprego', titulo: ['“Os jovens”', 'têm idade'], luz: 'inverno', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“O desemprego atinge os jovens” é correto. “Atinge desproporcionalmente os jovens de 18 a 24 anos” é preciso. O advérbio e o recorte dizem mais que um sinônimo pomposo. “Hodiernamente” e “outrossim” soam artificiais e às vezes entram com o sentido errado.',
      gancho: 'E a metáfora, pode?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O recorte', em: [-.9, 2.05, .3], nota: 'A luz cai só em quem tem de 18 a 24 anos.' }, { t: 'A pompa', em: [2.4, 1.95, .5], nota: 'Muita cartola e nenhuma informação a mais.' }],
      cena: k => { for (let i = 0; i < 11; i++) { const j = i > 1 && i < 6; k.pessoa([-3 + i * .43, 0, .1 + (i % 2) * .15], { ...eu(j ? [0, 1, 2, 3][i % 4] : 6), cor: j ? OURO : '#7a848c', saia: undefined, calca: j ? '#4a3a24' : '#5a646c', rot: 1.3, esc: 1.35 }); } k.placa('vagas', [2, 1.35, -.6], { w: 1.2, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([2.5, 0, .6], { ...eu(6), cor: '#1c1c22', calca: '#1c1c22', chapeu: 'cartola', rot: -1.1, braco: 'alto' }); k.foco = { em: [-1.4, 2.6, 1.2], forca: 18, cor: '#fff0c0' }; },
    },
    {
      trilho: 'O filtro', quando: 'Metáfora explicativa', onde: 'Portão da escola', titulo: ['A imagem', 'que mostra como'], luz: 'tarde', chao: 'pedra', fundo: 'bairro', som: ['multidao'],
      texto: '“A escola funciona como um filtro que retém primeiro os mais pobres.” A metáfora é legítima porque ilumina um mecanismo. Também valem a enumeração crescente, que organiza consequências, e a pergunta retórica, com moderação. O critério é sempre funcional.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O filtro', em: [0, 2.6, -.1], nota: 'Não escolhe pelo saber: escolhe pela renda.' }, { t: 'Retidos', em: [-2, 1.95, .4], nota: 'Param aqui antes de qualquer prova começar.' }],
      cena: k => { k.com('metal', () => { for (const x of [-.75, .75]) k.viga('#4a5056', [x, 0, 0], [x, 2.1, 0], .06); k.viga('#4a5056', [-.75, 2.1, 0], [.75, 2.1, 0], .06); for (let i = 0; i < 7; i++) k.viga('#8a9298', [-.6 + i * .2, .05, 0], [-.6 + i * .2, 2.05, 0], .015); for (let i = 0; i < 9; i++) k.viga('#8a9298', [-.72, .2 + i * .22, 0], [.72, .2 + i * .22, 0], .015); }); for (let i = 0; i < 6; i++) k.pessoa([-2.8 + (i % 3) * .75, 0, -.2 + Math.floor(i / 3) * .65], { ...eu(i), descalco: i % 2 === 0, cor: ['#8a6a4a', '#7a6a5a', '#9a7a5a'][i % 3], rot: 1.3, esc: 1.3 }); k.com('reboco', () => k.bloco('#e0cba8', [2.4, 0, -1.1], [1.8, 1.9, .4])); porta(k, 2.4, -.88, { c: AZUL, aberta: true, w: 1, h: 1.35 }); for (let i = 0; i < 2; i++) k.pessoa([1.4 + i * .65, 0, .3], { ...eu(i + 1), mao: 'livro', rot: 1.6, andando: true, esc: 1.3 }); },
    },
  ],
};

export const primeira: Narrativa = {
  id: 'summary-redacao-os-direitos-humanos-de-1-geracao-direitos-individuais', nome: 'Direitos de 1ª Geração', materia: 'redacao',
  fecho: 'Liberdade se garante quando o Estado não invade, e quando ele mantém quem o impeça de invadir.',
  atos: [
    {
      trilho: 'A batida na porta', quando: 'Século XVIII', onde: 'Casa de burguês', titulo: ['O rei podia', 'prender sem julgar'], luz: 'noite', chao: 'pedra', fundo: 'antiga', som: ['tambor', 'vento'],
      texto: 'O poder absoluto prendia sem julgamento, confiscava bens e censurava. A burguesia em ascensão queria limitá-lo. O contexto explica o conteúdo: os primeiros direitos humanos são proteções do indivíduo contra o Estado. A porta da casa vira a primeira fronteira.',
      gancho: 'Quando isso foi escrito?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A guarda', em: [-1.6, 2.35, .4], nota: 'Traz uma ordem do rei e nenhuma acusação.' }, { t: 'O morador', em: [1.7, 1.95, .1], nota: 'Não há nenhum juiz a quem perguntar o motivo.' }],
      cena: k => { k.com('reboco', () => k.bloco('#c8b090', [1.4, 0, -.9], [3.4, 2.1, .5])); k.com('madeira', () => { for (const x of [-.2, 1.4, 3]) k.bloco('#5a3e2a', [x, 0, -.63], [.1, 2.1, .05]); k.bloco('#5a3e2a', [1.4, 1.75, -.63], [3.3, .1, .05]); }); porta(k, .85, -.63, { c: '#5a3a24', aberta: true, w: 1, h: 1.45 }); k.caixilho([2.25, .7, -.63], .7, .75, { luz: true }); for (let i = 0; i < 3; i++) k.pessoa([-2.4 + i * .65, 0, .2 + (i % 2) * .4], { ...eu(i * 2), pele: '#e0b08a', farda: true, cor: '#3a4a7a', calca: '#e8e0cc', chapeu: 'tricornio', mao: i === 1 ? 'tocha' : 'fuzil', rot: 1.3, saia: undefined, cabelo: undefined }); k.pessoa([1.2, 0, .1], { ...eu(6), cor: '#e8e0d0', rot: -1.1, braco: 'alto' }); k.pessoa([1.75, 0, -.2], { ...eu(1), pele: '#e0b08a', chapeu: 'lenco', rot: -1 }); k.foco = { em: [-1.3, 1.9, 1], forca: 10, cor: '#ffb060' }; },
    },
    {
      trilho: 'As declarações', quando: '1776 e 1789', onde: 'Praça da revolução', titulo: ['A liberdade', 'posta no papel'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao', 'tambor'],
      texto: 'Declaração de Direitos da Virgínia, 1776. Declaração dos Direitos do Homem e do Cidadão, 1789. Vida, liberdade, propriedade, igualdade perante a lei, expressão, crença, locomoção, voto e devido processo. Em 1979, Karel Vasak associou cada geração a um lema da Revolução: a primeira é a liberdade.',
      gancho: 'O que o Estado precisa fazer?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O texto', em: [0, 2.85, -.5], nota: 'Lido em voz alta: agora há a quem cobrar.' }, { t: 'A praça', em: [2, 1.95, .6], nota: 'Quem era súdito ouve pela primeira vez “cidadão”.' }],
      cena: k => { k.com('marmore', () => { for (const x of [-.52, .52]) { k.bloco('#e8e0cc', [x, .45, -.6], [.95, 1.45, .12]); k.cilindro('#e8e0cc', [x, 1.9, -.66], .475, .12, .475, 36, [Math.PI / 2, 0, 0]); } k.bloco('#c8c0b0', [0, 0, -.6], [2.4, .45, .7]); }); k.com('liso', () => { for (const x of [-.52, .52]) for (let i = 0; i < 7; i++) k.bloco('#4a4438', [x, .65 + i * .16, -.535], [.68 - (i % 3) * .1, .035, .01]); }); k.pessoa([-1.7, 0, -.3], { ...eu(0), pele: '#e0b08a', cor: AZUL, chapeu: 'tricornio', rot: .8, mao: 'livro', corMao: PAPEL }); for (let i = 0; i < 10; i++) k.pessoa([-2.5 + (i % 5) * 1.25, 0, .45 + Math.floor(i / 5) * .5], { ...eu(i), chapeu: i % 3 ? 'tricornio' : 'lenco', mao: i === 9 ? 'bandeira' : undefined, corMao: AZUL, rot: Math.PI, braco: i % 4 === 1 ? 'alto' : undefined, esc: 1.35 }); },
    },
    {
      trilho: 'Não fazer', quando: 'Caráter negativo', onde: 'Praça de hoje', titulo: ['Basta', 'não calar'], luz: 'dia', chao: 'grama', fundo: 'metropole', som: ['multidao', 'passaros'],
      texto: 'São direitos negativos porque pedem, sobretudo, uma abstenção: para haver liberdade de expressão, basta que o Estado não censure; de locomoção, que não prenda arbitrariamente. Realizam-se pelo não fazer. Saúde e educação, ao contrário, exigem hospitais, escolas, servidores.',
      gancho: 'Então liberdade sai de graça?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Fala', em: [-.8, 2.05, .3], nota: 'Critica o governo em voz alta, no meio da praça.' }, { t: 'Abstenção', em: [2.3, 2.05, -.2], nota: 'Vê, ouve e não interrompe: é o que se pede.' }],
      cena: k => { k.com('madeira', () => k.bloco('#a8784a', [-.8, 0, .1], [.7, .3, .6])); k.pessoa([-.8, .3, .1], { ...eu(1), braco: 'alto', rot: .5 }); for (let i = 0; i < 6; i++) { const a = -.9 + i * .5; k.pessoa([-.8 + Math.sin(a) * 1.5, 0, .1 + Math.cos(a) * .85], { ...eu(i), rot: Math.PI + a, mao: i === 4 ? 'cartaz' : undefined, esc: 1.35 }); } k.pessoa([2.3, 0, -.3], { ...eu(0), farda: true, cor: '#3a4a6a', calca: '#3a4a6a', chapeu: 'quepe', rot: -1, braco: 'baixo' }); k.arvore([-2.8, 0, -.9], 1.1); k.arvore([1.2, 0, -1.5], 1); },
    },
    {
      trilho: 'O custo', quando: 'A nuance', onde: 'Tribunal', titulo: ['Quem guarda', 'a liberdade?'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Para o devido processo legal, o Estado mantém tribunais e defensoria pública; para o voto, organiza eleições. Mesmo os direitos negativos têm custo. Dizer que a expressão “não custa nada” ignora que ela depende de um Judiciário independente. Perceber isso é dominar o conceito.',
      gancho: 'E quando quem ameaça é uma empresa?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O juiz', em: [0, 2.6, -.6], nota: 'Independente: pode dizer não ao próprio governo.' }, { t: 'A defensora', em: [1.7, 1.95, .5], nota: 'Paga pelo Estado para quem não pode pagar.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#6a4630', [0, 0, -.7], [2.8, 1, .7]); k.bloco('#7a5236', [0, 1, -.7], [2.95, .07, .8]); }); k.pessoa([0, .5, -1.1], { ...eu(6), cor: '#1c1c22', calca: '#1c1c22', rot: 0, esc: 1.6 }); k.balanca([.95, 1.07, -.6], 0, .4); k.mesa([1.7, 0, .45], 1.3, .6, { h: .48, papeis: 2 }); k.pessoa([1.45, 0, .02], { ...eu(1), cor: '#1c1c22', saia: '#1c1c22', rot: -.5, braco: 'alto' }); k.pessoa([2.1, 0, .02], { ...eu(2), rot: -.4 }); k.mesa([-1.8, 0, .45], 1.3, .6, { h: .48, papeis: 2 }); k.pessoa([-1.8, 0, .02], { ...eu(0), cor: '#1c1c22', rot: .5 }); k.urna([-2.7, 0, -.8], .4); },
    },
    {
      trilho: 'Os dados', quando: 'LGPD, 2018', onde: 'Rua do celular', titulo: ['A porta agora', 'cabe no bolso'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O artigo 5º protege a intimidade e a vida privada. Quando aplicativos coletam a localização sem consentimento claro, a ameaça não vem mais do Estado, mas de empresas: é preciso estender a proteção, tarefa da Lei Geral de Proteção de Dados. Direito, fato que o ameaça, consequência.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O caminho', em: [-1, .2, 1.4], nota: 'Cada passo do dia vira um ponto no mapa alheio.' }, { t: 'O aplicativo', em: [2, 2.55, -.4], nota: 'Sabe onde você mora e não perguntou nada.' }],
      cena: k => { for (let i = 0; i < 9; i++) { const x = -2.9 + i * .45, z = .55 + Math.sin(i * .8) * .25; k.com('liso', () => { k.cilindro(VERM, [x, .005, z], .09, .012, .09, 20); }); if (i % 2 === 0) k.com('pintura', () => { k.cone(VERM, [x, .02, z], .07, .22, 16, Math.PI); k.esfera(VERM, [x, .28, z], .09, [1, 1, 1], 2); }); } k.pessoa([.95, 0, .5], { ...eu(0), rot: 1.2, andando: true }); celular(k, [2.1, .1, -.5], 1.2, ['#4a90c0', '#d84a3a', '#4a90c0', '#d84a3a']); k.casa([-2.4, 0, -1.2], { esc: .85, parede: '#c8b090', luz: true }); k.lampiao([-.7, 0, -.7]); k.foco = { em: [.4, 2.1, 1.4], forca: 11, cor: '#ffe0b0' }; },
    },
  ],
};

export const segundaTerceira: Narrativa = {
  id: 'summary-redacao-os-direitos-humanos-de-2-e-3-geracao-direitos-sociais-coletivos-e-difusos', nome: 'Direitos de 2ª e 3ª Geração', materia: 'redacao',
  fecho: 'Norma, realidade, lacuna: diga o que a lei promete, o que existe e onde a proposta entra.',
  atos: [
    {
      trilho: 'Quatorze horas', quando: 'Século XIX', onde: 'Portão da fábrica', titulo: ['Iguais na lei,', 'exaustos no turno'], luz: 'tarde', chao: 'pedra', fundo: 'fabricas', som: ['maquinas', 'sino'],
      texto: 'A igualdade formal perante a lei convivia com jornadas de quatorze horas, trabalho infantil e nenhuma proteção em caso de doença ou velhice. Os direitos sociais nasceram como resposta. No lema da Revolução, são a igualdade: não bastava mais que o Estado apenas não interferisse.',
      gancho: 'Quem escreveu isso primeiro?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O turno', em: [-1.6, 2.75, -.5], nota: 'Entra com o escuro e sai com o escuro. Todo dia.' }, { t: 'As crianças', em: [1.5, 1.45, .6], nota: 'Cabem entre as máquinas, e por isso são chamadas.' }],
      cena: k => { k.fabrica([-1.7, 0, -1.3], { esc: 1, chamines: 2, fumaca: true }); k.relogio([.6, 1.7, -.7], .34, 5); k.com('metal', () => k.viga('#3a4046', [.6, 0, -.74], [.6, 1.7, -.74], .04)); for (let i = 0; i < 6; i++) k.pessoa([-2.4 + i * .62, 0, .35 + (i % 2) * .3], { ...eu(i), pele: '#e0b08a', cor: '#5a5650', calca: '#4a463f', chapeu: i % 2 ? 'boina' : 'lenco', rot: -1.3, andando: true }); for (let i = 0; i < 3; i++) k.pessoa([1.35 + i * .45, 0, .55 + (i % 2) * .15], { ...eu(i), pele: '#e0b08a', cor: '#6a6050', chapeu: 'boina', rot: -1.3, andando: true, esc: .9 }); k.barris(2, [2.7, -.5], .3); },
    },
    {
      trilho: 'No papel', quando: 'México 1917, Weimar 1919', onde: 'Assembleia', titulo: ['Construir,', 'e não só permitir'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'As constituições mexicana, de 1917, e de Weimar, de 1919, foram as primeiras a inscrevê-los. Eles exigem prestação positiva: escolas, hospitais, aposentadorias. Na de 1988, o artigo 6º lista educação, saúde, trabalho, moradia… Alimentação entrou em 2010; transporte, em 2015.',
      gancho: 'A lista bastou?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Artigo 6º', em: [0, 2.7, -.6], nota: 'A lista cresceu: alimentação e transporte vieram depois.' }, { t: 'Prestação', em: [2.2, 1.2, .3], nota: 'Tijolo e salário: este direito alguém tem de erguer.' }],
      cena: k => { varal(k, ['saúde', 'escola', 'trabalho'], -.8, 1.7, 1.4, [VERM, AZUL, OURO]); k.palanque([-.9, 0, -.3], 1.6, '#c8c0b0', VERDE); k.pessoa([-.9, .42, -.25], { ...eu(6), rot: .1, mao: 'livro' }); k.com('tijolo', () => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (j < 3 || i < 2) k.bloco('#b0603f', [1.35 + i * .36 + (j % 2) * .17, j * .19, 0], [.34, .175, .26]); }); k.pessoa([1.6, 0, .55], { ...eu(0), chapeu: 'capacete', rot: 2.8, braco: 'baixo' }); k.pessoa([2.7, 0, .4], { ...eu(2), chapeu: 'capacete', rot: -2.4, mao: 'martelo' }); for (let i = 0; i < 4; i++) k.pessoa([-2.7 + i * .7, 0, .7], { ...eu(i), rot: 2.8, esc: 1.35 }); },
    },
    {
      trilho: 'A lacuna', quando: 'Moradia', onde: 'Encosta', titulo: ['A promessa', 'e seis milhões'], luz: 'tarde', chao: 'lama', fundo: 'bairro', som: ['vento', 'multidao'],
      texto: '“O artigo 6º assegura a moradia como direito social, mas o déficit habitacional, estimado em cerca de seis milhões de domicílios pela Fundação João Pinheiro, mostra que a prestação estatal não acompanhou a promessa.” Norma, realidade, lacuna: a proposta entra na lacuna.',
      gancho: 'E o que não é de ninguém em particular?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O que há', em: [-1.8, 1.95, -.2], nota: 'Tábua e lona: a casa que a família conseguiu.' }, { t: 'O que falta', em: [1.8, 2.45, -.4], nota: 'Fundação pronta, obra parada, chave nenhuma.' }],
      cena: k => { for (let c = 0; c < 2; c++) k.com('madeira', () => { const x = -2.5 + c * 1.35; for (let i = 0; i < 6; i++) k.bloco(['#8a6a4a', '#9a7a58', '#7a5a3e'][i % 3], [x - .45 + i * .18, 0, -.5], [.17, .95 + (i % 2) * .05, .06]); k.bloco('#7a8a8e', [x, 1, -.75], [1.25, .05, .85], [.12, 0, 0]); k.bloco('#4a3624', [x + .1, 0, -.46], [.32, .75, .04]); }); k.pessoa([-2, 0, .25], { ...eu(1), rot: .8 }); k.pessoa([-1.5, 0, .4], { ...eu(2), rot: .8, esc: .9 }); k.pessoa([-2.6, 0, .5], { ...eu(0), rot: .9 }); k.com('pedra', () => { k.bloco('#b8b4a8', [1.8, 0, -.6], [2.3, .15, 1.2]); for (const x of [.8, 2.8]) for (const z of [-1.1, -.1]) k.bloco('#a8a49a', [x, .15, z], [.18, 1.5, .18]); }); k.com('metal', () => { for (const x of [.8, 2.8]) for (const z of [-1.1, -.1]) for (const s of [-.05, .05]) k.viga('#8a4a2a', [x + s, 1.65, z], [x + s, 1.95, z], .01); }); k.moita([1.6, .1, -.5], .6); k.placa('obra parada', [1.8, .5, .1], { w: 1.5, h: .38, fundo: OURO, tinta: PAPEL, pes: true }); },
    },
    {
      trilho: 'O ar', quando: 'Terceira geração', onde: 'Rio e cidade', titulo: ['De todos', 'os que respiram'], luz: 'dia', chao: 'grama', fundo: 'metropole', som: ['mar', 'passaros'],
      texto: 'Fraternidade: direitos cujo titular é a coletividade ou a humanidade. Meio ambiente, paz, patrimônio cultural, desenvolvimento. Coletivos têm grupo determinável, como os trabalhadores de uma categoria. Difusos, titulares indeterminados: todos os que respiram o ar de uma cidade.',
      gancho: 'E quem ainda não nasceu?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Coletivo', em: [-2.1, 2.05, .3], nota: 'Uma categoria: dá para fazer a lista de nomes.' }, { t: 'Difuso', em: [1.7, 2.05, .4], nota: 'Quem passa e respira: impossível contar todos.' }],
      cena: k => { rio(k, 0, .75); for (let i = 0; i < 4; i++) k.pessoa([-2.8 + i * .5, 0, .2 + (i % 2) * .3], { ...eu(i), chapeu: 'capacete', cor: OURO, saia: undefined, rot: .8 }); k.pessoa([1.2, 0, .3], { ...eu(6), rot: -.5 }); k.pessoa([1.75, 0, .6], { ...eu(2), esc: .9, rot: -.8 }); k.pessoa([2.3, 0, .2], { ...eu(1), rot: 1.3, andando: true }); k.pessoa([2.8, 0, .6], { ...eu(3), rot: -1.3, andando: true }); k.arvore([1.5, 0, -1.3], 1.3); k.arvore([-1.5, 0, -1.4], 1.1); k.nuvem([2.2, 2.6, -1.8], .5); },
    },
    {
      trilho: 'Os que virão', quando: 'Artigo 225', onde: 'Borda da mata', titulo: ['Ausentes', 'com direito a voto?'], luz: 'tarde', chao: 'grama', fundo: 'floresta', som: ['mata', 'vento'],
      texto: 'O artigo 225 protege o meio ambiente para as presentes e futuras gerações. Daí a vantagem no argumento: “o desmatamento compromete um bem difuso, e seus custos recairão sobre gerações que não participaram da decisão”. Use a classificação para explicar, nunca para exibir a nomenclatura.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Hoje', em: [-1.9, 1.55, .5], nota: 'A decisão foi tomada: a árvore já está no chão.' }, { t: 'Amanhã', em: [1.7, 1.85, .4], nota: 'Vai herdar o toco ou a muda. Não foi consultado.' }],
      cena: k => { k.com('casca', () => { for (let i = 0; i < 6; i++) { const x = -3 + (i % 3) * .85, z = -.5 + Math.floor(i / 3) * .8; k.cilindro('#6a4a30', [x, 0, z], .2, .22, .25, 20); } k.viga('#6a4a30', [-2.6, .2, .1], [-.9, .2, -.1], .17, 20); }); k.com('madeira', () => { for (let i = 0; i < 6; i++) k.cilindro('#d8b080', [-3 + (i % 3) * .85, .22, -.5 + Math.floor(i / 3) * .8], .18, .01, .18, 24); }); k.pessoa([1.2, 0, .3], { ...eu(6), rot: .7, braco: 'baixo' }); k.pessoa([2, 0, .4], { ...eu(2), esc: .95, rot: -.8, braco: 'baixo' }); k.com('terra', () => k.esfera('#6a4a30', [1.6, -.02, .55], .2, [1, .5, 1], 2)); k.com('folha', () => { k.viga('#4a7a3a', [1.6, .05, .55], [1.6, .42, .55], .018); for (let i = 0; i < 5; i++) { const a = i * 1.257; k.esfera('#5a9a40', [1.6 + Math.cos(a) * .1, .36 + (i % 2) * .08, .55 + Math.sin(a) * .1], .08, [1.3, .4, .8], 2); } }); k.arvore([2.8, 0, -.9], 1.3); k.arvore([.6, 0, -1.4], 1.2); },
    },
  ],
};

export const nota1000: Narrativa = {
  id: 'summary-redacao-redacoes-nota-1000-trunfos-a-inspirar', nome: 'Redações Nota 1000', materia: 'redacao',
  fecho: 'Leve o método, deixe a frase. O que se aprende é como foi construída.',
  atos: [
    {
      trilho: 'Cinco iguais', quando: 'O que têm em comum', onde: 'Salão', titulo: ['Nenhuma brilha,', 'nenhuma falha'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Tese explícita e específica; dois argumentos com repertório aplicado; progressão sem repetição; coesão variada; proposta completa e articulada às causas. Cada traço corresponde ao nível 200 de uma competência. A regularidade entre as cinco é mais decisiva que qualquer brilho isolado.',
      gancho: 'Como isso aparece num trecho?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Cinco de 200', em: [0, 2.7, -.2], nota: 'Uma coluna baixa derrubaria todo o telhado.' }, { t: 'O telhado', em: [2.4, 2.35, 0], nota: 'Mil pontos: só se apoia se as cinco chegarem.' }],
      cena: k => { k.com('marmore', () => { for (let i = 0; i < 5; i++) { const x = -1.8 + i * .9; k.cilindro('#e8e2d4', [x, .1, -.3], .17, 1.5, .2, 28); k.bloco('#e0dac8', [x, 1.6, -.3], [.48, .1, .48]); } k.bloco('#d8d2c0', [0, 0, -.3], [4.6, .1, 1]); k.bloco('#e8e2d4', [0, 1.7, -.3], [4.6, .22, .7]); }); k.com('telha', () => k.telhado('#b8603c', [0, 1.92, -.3], 4.7, .5, .8)); [VERM, AZUL, VERDE, OURO, ROXO].forEach((c, i) => k.placa(`C${i + 1}`, [-1.8 + i * .9, 1.05, -.08], { w: .42, h: .3, fundo: c, tinta: PAPEL })); for (let i = 0; i < 4; i++) k.pessoa([-2.4 + i * 1.6, 0, .75], { ...eu(i), rot: 2.8, esc: 1.35 }); },
    },
    {
      trilho: 'O trecho', quando: 'Federici, 1975', onde: 'Casa à noite', titulo: ['Aquilo que chamam', 'de amor'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Trecho autoral: “O trabalho de cuidado, embora sustente a vida econômica, permanece invisível porque não é pago nem contado”. Silvia Federici, em Salários contra o trabalho doméstico, descreve quem cuida dos filhos e dos pais idosos depois do expediente. Tese, repertório e aplicação em sequência.',
      gancho: 'Como se lê um texto assim?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O expediente', em: [-1.9, 2.35, -.3], nota: 'O primeiro acabou às seis. O segundo começa agora.' }, { t: 'O invisível', em: [.8, 1.95, .3], nota: 'Sustenta a casa inteira e não aparece na conta.' }],
      cena: k => { k.relogio([-1.9, 1.65, -.6], .36, 9); k.com('madeira', () => k.viga('#6a4630', [-1.9, 0, -.65], [-1.9, 1.65, -.65], .045)); k.pessoa([.7, 0, .3], { ...eu(1), rot: .6, braco: 'baixo', esc: 1.65 }); k.cadeira([1.7, 0, .25], -.5, 1.25); k.pessoa([1.7, .05, .28], { ...eu(6), sentada: true, rot: -.5 }); k.com('madeira', () => { k.bloco('#c8a070', [-.6, .2, .1], [1, .08, .6]); for (const x of [-1.05, -.15]) for (const z of [-.15, .35]) k.viga('#a8784a', [x, 0, z], [x, .75, z], .03); for (let i = 0; i < 8; i++) k.viga('#c8a070', [-1 + i * .115, .25, .36], [-1 + i * .115, .7, .36], .012); k.viga('#a8784a', [-1.05, .72, .36], [-.15, .72, .36], .025); }); k.com('pano', () => k.esfera('#e8d8c0', [-.6, .36, .1], .2, [1.6, .6, 1], 3)); k.estante([2.9, 0, -.9], 1, 1.8, 0); k.foco = { em: [.6, 1.9, 1.1], forca: 9, cor: '#ffd090' }; },
    },
    {
      trilho: 'Quatro marcas', quando: 'Leitura analítica', onde: 'Mesa de estudo', titulo: ['Sublinhe, numere,', 'circule, ligue'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Sublinhe a tese. Numere os tempos de cada parágrafo: tópico, repertório, explicação, fechamento. Circule os conectivos. Ligue com uma seta cada repertório ao argumento que ele sustenta. Depois, confira a intervenção elemento por elemento. A redação vira mapa.',
      gancho: 'O que dali serve para outro tema?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'A tese', em: [1.35, 2.25, -.3], nota: 'Sublinhada na introdução, e só depois o resto.' }, { t: 'Os tempos', em: [-1.4, 1.75, -.3], nota: 'Quatro por parágrafo: falta algum? Descubra.' }],
      cena: k => { folhao(k, [0, .45, -.5], { w: 1.8, h: 1.9, linhas: 13, marcas: { 2: '#f0d060', 6: '#a0c8e0', 10: '#a8d8a8' } }); k.com('pintura', () => { k.anel(VERM, [-.35, 1.55, -.42], .13, .018, [0, 0, 0]); k.anel(VERM, [.4, .95, -.42], .13, .018, [0, 0, 0]); k.viga(VERM, [-.7, 2, -.43], [.6, 2, -.43], .018); }); for (let i = 0; i < 4; i++) k.placa(String(i + 1), [-1.12, 1.5 - i * .25, -.42], { w: .22, h: .2, fundo: AZUL, tinta: PAPEL }); k.pessoa([1.5, 0, .1], { ...eu(1), rot: -1, braco: 'alto' }); k.mesa([-2.2, 0, .4], 1.2, .7, { h: .5, papeis: 2 }); k.pessoa([-2.2, 0, -.1], { ...eu(0), rot: .6 }); },
    },
    {
      trilho: 'O molde', quando: 'Procedimentos transferíveis', onde: 'Ateliê de cerâmica', titulo: ['Outra argila,', 'a mesma mão'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'A tese tem contraste interno: embora sustente, permanece invisível. O repertório é aplicado a um caso. “Por sua vez” anuncia uma consequência. Nada disso depende do tema: um texto sobre mobilidade pode usar o mesmo procedimento sem uma palavra em comum com o original.',
      gancho: 'E se eu levar a frase inteira?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O gesto', em: [-.9, 1.95, .1], nota: 'O modo de girar é o mesmo em todas as peças.' }, { t: 'As peças', em: [1.7, 2, -.3], nota: 'Cuidado, mobilidade, clima: nenhuma igual.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#8a5f3c', [-.9, 0, .45], .28, .45, .32, 26); k.bloco('#8a5f3c', [1.7, .62, -.5], [2.2, .07, .6]); k.bloco('#8a5f3c', [1.7, 0, -.5], [2.2, .06, .6]); for (const x of [.65, 2.75]) k.bloco('#7a5236', [x, 0, -.5], [.08, .65, .6]); }); k.vivo(() => k.com('reboco', () => { k.cilindro('#c87a50', [0, 0, 0], .2, .16, .13, 30); k.cilindro('#c87a50', [0, .16, 0], .13, .16, .2, 30); k.anel('#b86a42', [0, .32, 0], .13, .02); }), (g, t) => { g.position.set(-.9, .46, .45); g.rotation.y = t * 3; }); k.pessoa([-.9, 0, -.05], { ...eu(1), rot: 0, braco: 'baixo' }); for (let i = 0; i < 4; i++) k.jarro([.95 + i * .5, .69, -.45], .55 + (i % 3) * .18, [VERDE, AZUL, OURO, VERM][i]); k.pessoa([-2.3, 0, .3], { ...eu(0), rot: 1.2 }); k.pessoa([2.7, 0, .5], { ...eu(6), rot: -2.2 }); },
    },
    {
      trilho: 'O Leviatã', quando: 'O que não copiar', onde: 'Estrada do caminhão', titulo: ['Um monstro', 'na feira de tomates'], luz: 'dia', chao: 'cidade', fundo: 'campos', som: ['maquinas', 'multidao'],
      texto: 'A estudante decorou uma abertura premiada, com o Leviatã de Hobbes, e a usou num tema sobre desperdício de alimentos. A frase estava correta, mas o pacto social nada explicava sobre caminhões sem refrigeração. A tese chegou espremida na última linha. Copiar é reproduzir, não aprender.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A abertura', em: [-1.5, 3, -.7], nota: 'Grande e correta: só que é de outra redação.' }, { t: 'O tema', em: [1.8, 1.75, .3], nota: 'Espera atrás do gigante a sua vez de aparecer.' }],
      cena: k => { k.em([-1.5, 0, -.8], () => k.pessoa([0, 0, 0], { cor: '#7a6a5a', calca: '#5a4a3a', pele: '#e0b08a', chapeu: 'coroa', mao: 'espada', tunica: true, barba: true, rot: .3, esc: 3.8 })); k.em([1.7, 0, .1], () => k.caminhao('#c87a2a', '#c83a2a', 1.1)); k.com('liso', () => { for (let i = 0; i < 9; i++) k.esfera('#c8382a', [.6 + k.sorte(0, 1.8), .08, .85 + k.sorte(0, .35)], .09, [1.2, .7, 1.1], 2); }); k.pessoa([.05, 0, .6], { ...eu(1), rot: -.7, mao: 'livro', corMao: PAPEL }); k.pessoa([2.9, 0, .7], { ...eu(0), rot: -1.2, braco: 'alto' }); },
    },
  ],
};

export const naMidia: Narrativa = {
  id: 'summary-redacao-redacoes-na-midia-como-aprimorar', nome: 'Redações na Mídia', materia: 'redacao',
  fecho: 'Escrever, receber a correção, reescrever. É na terceira etapa que a correção vira aprendizagem.',
  atos: [
    {
      trilho: 'O comentário', quando: 'Ler com a correção', onde: 'Banca de jornal', titulo: ['O texto e, ao lado,', 'o porquê da nota'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: 'Todos os anos, redações nota mil saem em jornais, cursinhos e na cartilha do Inep. Lidas como modelo para copiar, levam a textos artificiais. Lidas com o comentário de correção, ensinam os critérios: por que cada competência recebeu a nota máxima.',
      gancho: 'O que procurar no comentário?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A redação', em: [-1.4, 2.45, -.2], nota: 'Sozinha, mostra o resultado e esconde o caminho.' }, { t: 'O comentário', em: [.9, 2.45, -.2], nota: 'Diz o que o corretor viu, linha por linha.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#2f5a4a', [-.25, 0, -.75], [4.4, .5, .5]); for (const x of [-2.4, 1.9]) k.bloco('#2f5a4a', [x, 0, -.75], [.12, 2.1, .5]); k.bloco('#c8a050', [-.25, 2.1, -.6], [4.7, .08, .95]); }); folhao(k, [-1.4, .5, -.45], { w: 1.2, h: 1.45, linhas: 10, pes: false }); folhao(k, [.9, .5, -.45], { w: 1.2, h: 1.45, linhas: 10, pes: false, marcas: { 1: '#f0d060', 4: '#a0c8e0', 7: '#a8d8a8' } }); k.pessoa([-.3, 0, .5], { ...eu(1), rot: 2.6, mao: 'livro', corMao: PAPEL }); k.pessoa([2.5, 0, .5], { ...eu(0), rot: -1.8, mao: 'livro', corMao: PAPEL }); k.lampiao([-3, 0, -.6]); },
    },
    {
      trilho: 'Três pistas', quando: 'O que faz a diferença', onde: 'Sala de investigação', titulo: ['Um desvio passa,', 'o recorte não'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Procure: como o texto manteve o recorte, como o repertório se ligou a cada argumento, como a proposta retomou o desenvolvimento. Textos nota mil têm, às vezes, pequenos desvios gramaticais. O que nunca têm é recorte perdido, argumento sem interpretação ou proposta solta.',
      gancho: 'Consigo avaliar o meu próprio texto?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O fio', em: [0, 2.7, -.5], nota: 'Recorte, repertório, proposta: tudo amarrado.' }, { t: 'Quem lê', em: [1.9, 1.95, .4], nota: 'Investiga o porquê da nota, e não a nota.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#b8905a', [0, .6, -.8], [4.4, 1.7, .08]); for (const x of [-2, 2]) k.viga('#7a5236', [x, 0, -.85], [x, .7, -.85], .05); }); ['recorte', 'repertório', 'proposta'].forEach((t, i) => k.placa(t, [-1.45 + i * 1.45, [1.55, .95, 1.55][i], -.74], { w: 1.2, h: .38, fundo: [VERM, AZUL, VERDE][i], tinta: PAPEL })); k.com('pano', () => { k.viga('#d83a30', [-1.45, 1.52, -.69], [0, 1.32, -.69], .015); k.viga('#d83a30', [0, 1.32, -.69], [1.45, 1.52, -.69], .015); }); k.pessoa([1.9, 0, .3], { ...eu(6), rot: -2.4, chapeu: 'boina', braco: 'alto' }); k.mesa([-1.8, 0, .4], 1.4, .7, { h: .5, papeis: 3 }); k.pessoa([-.6, 0, .4], { ...eu(1), rot: 2.7 }); },
    },
    {
      trilho: 'O espelho', quando: 'Autoavaliação', onde: 'Quarto', titulo: ['“Ficou bom”', 'não é critério'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Use uma lista por competência: norma; recorte em todos os parágrafos; tópico, prova e interpretação; transição; os cinco elementos da proposta. Se você deu nota alta onde o corretor deu baixa, é exatamente nessa competência que o seu olhar precisa ser treinado.',
      gancho: 'Quando reler?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O que eu vi', em: [-1.6, 2.55, -.4], nota: 'As cinco altas: pareceu ótimo a quem escreveu.' }, { t: 'O que o corretor viu', em: [1.6, 2.55, -.4], nota: 'Uma ficou baixa: é ali que o treino começa.' }],
      cena: k => { k.colunas([VERM, AZUL, VERDE, OURO, ROXO], [1.5, 1.45, 1.5, 1.4, 1.5], [-1.7, -.5], .36); k.colunas([VERM, AZUL, VERDE, OURO, ROXO], [1.45, 1.4, .55, 1.35, 1.45], [1.7, -.5], .36); k.com('metal', () => { k.bloco('#8a6a3a', [0, 0, -.6], [.95, 1.95, .08]); k.bloco('#b8ccd4', [0, .1, -.55], [.8, 1.75, .02]); }); k.pessoa([0, 0, .5], { ...eu(1), rot: Math.PI, mao: 'livro', corMao: PAPEL }); k.pessoa([2.8, 0, .5], { ...eu(6), rot: -1.2 }); k.foco = { em: [0, 2.2, 1.3], forca: 12, cor: '#ffe4b8' }; },
    },
    {
      trilho: 'A distância', quando: 'Reler depois', onde: 'Varanda', titulo: ['Em voz alta,', 'horas depois'], luz: 'tarde', chao: 'pedra', fundo: 'casario', som: ['passaros', 'vento'],
      texto: 'Reler logo depois de escrever faz a memória completar o que falta. Esperar algumas horas, ou ler em voz alta, revela frases ambíguas e saltos entre parágrafos. A autoavaliação funciona melhor com distância: quem relê já não é exatamente quem escreveu.',
      gancho: 'E que rotina sustenta isso?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A voz', em: [-.8, 2.45, .3], nota: 'Tropeça onde a frase tropeça: ali falta algo.' }, { t: 'O tempo', em: [1.9, 2.45, -.4], nota: 'Horas entre uma leitura e outra. O olhar esfria.' }],
      cena: k => { k.com('madeira', () => { for (const x of [-2.9, -.2, 2.9]) k.viga('#7a5236', [x, 0, -.9], [x, 2, -.9], .06); k.viga('#7a5236', [-3, 1, -.9], [3, 1, -.9], .04); for (let i = 0; i < 19; i++) k.viga('#9a7048', [-2.8 + i * .31, .05, -.9], [-2.8 + i * .31, 1, -.9], .018); }); k.pessoa([-1.3, 0, .3], { ...eu(1), rot: .4, mao: 'livro', corMao: PAPEL }); balao(k, 'mas ela… quem?', [-.8, 1.5, .3], { w: 1.6, h: .42 }); k.relogio([1.9, 1.7, -.6], .34, 6); k.com('metal', () => k.viga('#3a4046', [1.9, 0, -.65], [1.9, 1.7, -.65], .035)); k.mesa([1.3, 0, .4], 1, .6, { h: .48, papeis: 1 }); k.cadeira([2.2, 0, .4], -1.4, 1.15); k.jarro([-2.6, 0, .4], 1, '#b8603c'); },
    },
    {
      trilho: 'A espiral', quando: 'Rotina de treino', onde: 'Escada em caracol', titulo: ['Uma por semana,', 'reescrita'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'Uma por semana, cronometrada, corrigida e reescrita, produz mais evolução que três sem reescrita. E não corrija só a gramática: é uma competência entre cinco. Ao reescrever, comece pelo projeto, tese, tópicos e proposta, e só depois revise a forma.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Reescrita', em: [1.7, 1.75, .6], nota: 'Volta ao mesmo ponto, mas um andar acima.' }, { t: 'No alto', em: [-.4, 3.05, -.3], nota: 'Não chegou de um salto: subiu reescrevendo.' }],
      cena: k => { k.com('madeira', () => k.cilindro('#7a5236', [0, 0, -.2], .13, 2, .15, 24)); k.com('madeira', () => { for (let i = 0; i < 17; i++) { const a = -.6 + i * .42; k.bloco(['#c89a64', '#b8864e'][i % 2], [Math.sin(a) * .62, .08 + i * .11, -.2 + Math.cos(a) * .62], [.36, .06, 1], [0, a, 0]); } }); const em = (i: number) => { const a = -.6 + i * .42; return [Math.sin(a) * .85, .14 + i * .11, -.2 + Math.cos(a) * .85] as const; }; const p = em(2), q = em(16); k.pessoa([p[0], p[1], p[2]], { ...eu(1), rot: 1.6, mao: 'livro', corMao: PAPEL, esc: 1.2 }); k.pessoa([q[0], q[1], q[2]], { ...eu(1), rot: .2, braco: 'alto', esc: 1.2 }); k.mesa([-2.2, 0, .2], 1.4, .7, { h: .5, papeis: 3 }); k.pessoa([-2.2, 0, -.3], { ...eu(6), rot: .5 }); k.placa('semana 1', [1.9, .75, -.6], { w: 1.2, h: .36, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([2.3, 0, .4], { ...eu(0), rot: -1, mao: 'livro', corMao: PAPEL }); },
    },
  ],
};
