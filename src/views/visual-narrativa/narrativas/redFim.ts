import type { Narrativa } from '../tipos';
import type { Kit } from '../cenario';
import { cama, tela } from '../pecasLet';
import { acervo, elo, eu, porta } from '../pecasLing';
import { corretor, folhao } from '../pecasRed';
import { carteira, celular, posto, quadro } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';

/** Tomate com a tortura à mostra: a imagem que o capítulo constrói e retoma no fim. */
const tomate = (k: Kit, x: number, y: number, z: number, r: number, torto = false) => k.com('liso', () => {
  k.esfera('#d8392a', [x, y + r * .8, z], r, torto ? [1.25, .75, .9] : [1, .85, 1], 3);
  if (torto) k.esfera('#d8392a', [x + r * .7, y + r * 1.15, z], r * .55, [1, .9, .9], 3);
  for (let i = 0; i < 5; i++) { const a = i * 1.257; k.viga('#3f7a3a', [x, y + r * 1.62, z], [x + Math.cos(a) * r * .55, y + r * 1.58, z + Math.sin(a) * r * .55], r * .09, 8, r * .02); }
});

const bicicleta = (k: Kit, x: number, z: number, cor: string) => k.em([x, 0, z], () => k.com('metal', () => {
  for (const s of [-.45, .45]) k.anel('#1c1c1e', [s, .28, 0], .26, .03, [0, 0, 0]);
  k.viga(cor, [-.45, .28, 0], [0, .32, 0], .025); k.viga(cor, [0, .32, 0], [.35, .66, 0], .025); k.viga(cor, [-.15, .64, 0], [.35, .64, 0], .025);
  k.viga(cor, [0, .32, 0], [-.18, .72, 0], .025); k.viga(cor, [.45, .28, 0], [.32, .8, 0], .025);
  k.bloco('#1c1c1e', [-.18, .71, 0], [.22, .05, .11]); k.viga('#1c1c1e', [.32, .8, -.14], [.32, .8, .14], .02);
}));

export const sintese: Narrativa = {
  id: 'summary-redacao-conclusao-por-sintese-ou-retomada-da-tese', nome: 'Conclusão por Síntese', materia: 'redacao',
  fecho: 'Na introdução a tese é promessa; na conclusão, resultado. A frase precisa mostrar a diferença.',
  atos: [
    {
      trilho: 'A partida', quando: 'Introdução', onde: 'Sala de aula', titulo: ['Salário baixo,', 'pouco prestígio'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Tema: a valorização do professor da educação básica. A introdução afirmou que salário pouco atrativo e desprestígio social afastam talentos da docência. É uma promessa. Os argumentos ainda não foram demonstrados, e a conclusão terá de dizer algo que aqui não cabia.',
      gancho: 'O que o primeiro argumento mostra?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A promessa', em: [-1.4, 2.55, -.6], nota: 'Duas causas anunciadas, nenhuma provada ainda.' }, { t: 'A cadeira', em: [1.9, 1.8, .2], nota: 'Vazia: quem ensinaria aqui escolheu outra vida.' }],
      cena: k => { quadro(k, -1.4, -.9, 2.6, 4); k.mesa([1.7, 0, -.2], 1.4, .7, { h: .54, papeis: 2 }); k.cadeira([1.8, 0, -.75], 0, 1.25); for (let i = 0; i < 8; i++) carteira(k, -2.6 + (i % 4) * .95, .15 + Math.floor(i / 4) * .7, eu(i)); k.com('liso', () => { k.esfera('#c83a30', [1.3, .6, -.1], .07); }); },
    },
    {
      trilho: 'A comparação', quando: 'Primeiro argumento', onde: 'Feira de profissões', titulo: ['O bom aluno', 'faz as contas'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'O jovem com bom desempenho compara salários e escolhe outra carreira. O primeiro desenvolvimento provou a primeira causa. Sozinho, ele diz apenas que a profissão paga mal. Guarde esta peça: ela vai se encaixar em outra antes do fim.',
      gancho: 'E a segunda causa?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Docência', em: [-2, 2.45, -.3], nota: 'A banca tem lugar, e quase ninguém para nela.' }, { t: 'Outra carreira', em: [1.7, 2.45, -.3], nota: 'Paga melhor: é para cá que a fila caminha.' }],
      cena: k => { [[-2, 'docência', VERDE, 2], [1.7, 'outra carreira', AZUL, 11]].forEach(([x, t, c, n]) => { const X = x as number; k.com('madeira', () => k.bloco('#a8784a', [X, 0, -.4], [1.9, .6, .6])); k.com('tijolo', () => { for (const s of [-1, 1]) k.viga('#7a5236', [X + s * .95, 0, -.6], [X + s * .95, 1.95, -.6], .04); }); k.placa(t as string, [X, 1.5, -.58], { w: 1.95, h: .42, fundo: c as string, tinta: PAPEL }); k.moedas([X + .5, .6, -.3], n as number, '#e8c040', .12); k.pessoa([X - .3, 0, -.95], { ...eu(6), rot: 0 }); }); for (let i = 0; i < 6; i++) k.pessoa([.4 + (i % 3) * .75, 0, .35 + Math.floor(i / 3) * .5], { ...eu(i), rot: 2.7, mao: i % 2 ? 'livro' : undefined }); k.pessoa([-1.2, 0, .6], { ...eu(2), rot: 1.5, andando: true }); },
    },
    {
      trilho: 'O desrespeito', quando: 'Segundo argumento', onde: 'Aula interrompida', titulo: ['A autoridade', 'posta em dúvida'], luz: 'inverno', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A autoridade do professor é questionada em sala e nas redes. O segundo desenvolvimento provou a segunda causa. As duas partes estão prontas, lado a lado. Uma conclusão que apenas as repetisse seria memória do que foi escrito, não compreensão do conjunto.',
      gancho: 'O que as duas revelam juntas?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Em sala', em: [-.6, 2.05, -.2], nota: 'Fala, e metade da turma olha para outro lado.' }, { t: 'Nas redes', em: [2.4, 2.4, -.2], nota: 'O julgamento continua depois que a aula acaba.' }],
      cena: k => { quadro(k, -1.2, -1, 2.6, 3); k.pessoa([-.6, 0, -.45], { ...eu(6), rot: .3, mao: 'livro' }); for (let i = 0; i < 6; i++) carteira(k, -2.4 + (i % 3) * 1.1, .3 + Math.floor(i / 3) * .7, eu(i), i % 2 ? 1.2 : 0); celular(k, [2.4, .1, -.3], 1.1, ['#d84a3a', '#d84a3a', '#888e94', '#d84a3a']); k.pessoa([1.5, 0, .3], { ...eu(0), braco: 'alto', rot: -1.4 }); },
    },
    {
      trilho: 'O ciclo', quando: 'Síntese que articula', onde: 'Oficina de engrenagens', titulo: ['Um alimenta', 'o outro'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Os salários são baixos e o professor é desvalorizado” lista. “O salário baixo e o desprestígio se alimentam: a profissão mal paga perde status, e a profissão sem status não pressiona por salário” articula. Aparece a circularidade que nenhum parágrafo havia dito sozinho.',
      gancho: 'Como dizer a tese outra vez?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Salário', em: [-1.1, 2.75, 0], nota: 'Mal pago, o ofício perde o prestígio que tinha.' }, { t: 'Prestígio', em: [1.1, 2.55, 0], nota: 'Sem prestígio, falta força para pedir salário.' }],
      cena: k => { k.engrenagem(OURO, [-.82, 1.35, 0], .85, .35); k.engrenagem(AZUL, [.92, 1.35, 0], .78, -.38); k.com('madeira', () => { for (const x of [-.82, .92]) { k.viga('#6a4630', [x, 0, -.25], [x, 1.35, -.25], .07); k.bloco('#6a4630', [x, 0, -.25], [.9, .08, .7]); } }); k.placa('salário', [-1.9, .1, .75], { w: 1.2, h: .36, fundo: OURO, tinta: PAPEL }); k.placa('prestígio', [1.9, .1, .75], { w: 1.3, h: .36, fundo: AZUL, tinta: PAPEL }); k.pessoa([-2.6, 0, .2], { ...eu(1), rot: 1.2, braco: 'alto' }); k.pessoa([2.6, 0, .1], { ...eu(0), rot: -1.2 }); },
    },
    {
      trilho: 'A chegada', quando: 'Retomada transformada', onde: 'Fim da estrada', titulo: ['Romper o ciclo,', 'não escolher um lado'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['passaros', 'vento'],
      texto: 'Retomada fraca: a mesma frase com “assim” na frente. Transformada: “Valorizar o professor, portanto, não é escolher entre salário e reconhecimento, mas romper o ciclo que faz de um a justificativa para a falta do outro”. A posição é a mesma; o leitor percebe que houve percurso.',
      gancho: '', camera: { ang: 4, alt: 17, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Partida', em: [-2.4, 1.85, .7], nota: 'Aqui a tese era só uma afirmação a provar.' }, { t: 'Chegada', em: [.9, 2.35, -.9], nota: 'A mesma tese, vista de mais alto e mais longe.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 15; i++) k.cilindro('#c8a070', [-2.9 + i * .34, .004 + i * .0006, .85 - i * .09 + Math.sin(i * .7) * .16], .36, .01, .36, 26); }); k.com('relva', () => k.esfera('#7a9a50', [2, -.1, -1], 1.35, [1.2, .85, .8], 3)); k.placa('tese', [-2.6, .55, .2], { w: 1, h: .38, fundo: '#8a8078', tinta: PAPEL, pes: true }); k.pessoa([-1.2, 0, .55], { ...eu(6), rot: 1.4, andando: true, mao: 'livro' }); for (let i = 0; i < 3; i++) k.pessoa([-.3 + i * .55, 0, .35 - i * .1], { ...eu(i), rot: 1.4, andando: true, esc: 1.2 }); k.pessoa([1.9, 1.03, -.9], { ...eu(1), rot: -.3, mao: 'bandeira', corMao: VERM }); },
    },
  ],
};

export const sumariza: Narrativa = {
  id: 'summary-redacao-conclusao-sumarizacao-focalizacao-e-expressividade', nome: 'Sumarizar, Focalizar, Expressar', materia: 'redacao',
  fecho: 'A imagem do fim só funciona se apareceu antes, trabalhando dentro do argumento.',
  atos: [
    {
      trilho: 'Sumarizar', quando: 'Desperdício de alimentos', onde: 'Da lavoura à loja', titulo: ['O caminho inteiro', 'numa frase'], luz: 'dia', chao: 'cidade', fundo: 'campos', som: ['maquinas', 'vento'],
      texto: '“Perdas no transporte e descarte por aparência mostram que o desperdício nasce antes de o alimento chegar à mesa.” A sumarização recupera os pontos de forma articulada e mostra o percurso: a frase refaz a viagem do tomate, da caixa até a prateleira.',
      gancho: 'E se um ponto pesar mais?', camera: { ang: 4, alt: 17, dist: 12.6, alvo: [0, .95, 0] },
      rotulos: [{ t: 'No transporte', em: [-1.4, 1.95, .1], nota: 'Horas de sol sem refrigeração na carroceria.' }, { t: 'Na loja', em: [2, 2.5, -.4], nota: 'O que é torto nem chega a ser oferecido. Vai fora.' }],
      cena: k => { k.em([-1.4, 0, 0], () => k.caminhao('#c87a2a', '#c83a2a', 1.15)); for (let i = 0; i < 7; i++) tomate(k, -2.4 + k.sorte(-.5, .7), 0, .75 + k.sorte(0, .3), .1); k.com('reboco', () => k.bloco('#e8e0cc', [2, 0, -1.1], [2.3, 1.9, .4])); k.placa('mercado', [2, 1.45, -.88], { w: 1.6, h: .34, fundo: VERDE, tinta: PAPEL }); k.com('madeira', () => k.bloco('#a8784a', [2, 0, -.55], [1.9, .5, .55])); for (let i = 0; i < 12; i++) tomate(k, 1.25 + (i % 6) * .3, .5, -.68 + Math.floor(i / 6) * .26, .12); k.pessoa([2.8, 0, .1], { ...eu(0), rot: -2.4 }); k.com('metal', () => k.cilindro('#5a6a5a', [.75, 0, -.2], .24, .5, .28, 26)); tomate(k, .75, .5, -.2, .13, true); },
    },
    {
      trilho: 'Focalizar', quando: 'Hierarquia', onde: 'Bancada de seleção', titulo: ['Comida boa', 'jogada por escolha'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Das duas causas, o padrão estético é a mais reveladora, porque descarta comida boa por escolha, não por acidente.” A focalização escolhe um aspecto e o destaca como decisivo. O leitor sai sabendo não só o que foi dito, mas o que pesa mais.',
      gancho: 'E como deixar isso na memória?', camera: { ang: -4, alt: 15, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Aprovados', em: [-1.6, 1.65, .1], nota: 'Redondos, iguais, prontos para a vitrine.' }, { t: 'O recusado', em: [1.5, 1.95, .2], nota: 'O mesmo gosto, a forma errada: aqui se decide.' }],
      cena: k => { k.com('metal', () => { k.bloco('#4a4e54', [-.4, .5, 0], [4.4, .08, .75]); for (const x of [-2.4, -.4, 1.6]) for (const z of [-.3, .3]) k.viga('#3a3e44', [x, 0, z], [x, .5, z], .04); }); for (let i = 0; i < 6; i++) tomate(k, -2.4 + i * .48, .58, .05, .19); k.com('marmore', () => k.cilindro('#e8e4dc', [1.5, .58, .05], .34, .12, .38, 32)); tomate(k, 1.45, .7, .05, .25, true); k.pessoa([.2, 0, -.6], { ...eu(1), chapeu: 'lenco', cor: '#e8ecee', rot: .4, braco: 'baixo' }); k.pessoa([-1.6, 0, -.6], { ...eu(0), chapeu: 'boina', cor: '#e8ecee', rot: 0 }); k.pessoa([2.6, 0, .3], { ...eu(6), rot: -1.2 }); k.foco = { em: [1.5, 2.6, 1], forca: 16, cor: '#fff0c8' }; },
    },
    {
      trilho: 'Expressar', quando: 'Imagem com lastro', onde: 'Aterro ao anoitecer', titulo: ['Dois tomates,', 'o mesmo lugar'], luz: 'noite', chao: 'lama', fundo: 'bairro', som: ['vento'],
      texto: '“O tomate que viajou sem refrigeração e o tomate recusado por ser torto acabam no mesmo lugar: no lixo de um país que ainda conhece a fome.” Contraste e imagem condensam os dois argumentos. Nada ali é enfeite: cada tomate veio de um parágrafo.',
      gancho: 'Cabe também a proposta?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Um amassou', em: [-.75, 1.75, .5], nota: 'Primeiro parágrafo: perdeu-se no caminho.' }, { t: 'Outro era torto', em: [.75, 1.45, .5], nota: 'Segundo parágrafo: perdeu-se na prateleira.' }, { t: 'Quem espera', em: [2.4, 1.85, .2], nota: 'A fome fica a poucos passos do desperdício.' }],
      cena: k => { k.com('terra', () => { k.esfera('#6a5a48', [0, -.15, -.5], 1.6, [1.3, .55, .7], 2); }); for (let i = 0; i < 16; i++) k.bloco(['#8a8078', '#5a6a72', '#a89070', '#d8d0c0'][i % 4], [k.sorte(-1.8, 1.8), .25 + k.sorte(0, .35), -.6 + k.sorte(-.2, .3)], [k.sorte(.15, .35), .12, k.sorte(.15, .3)], [k.sorte(-.4, .4), i, k.sorte(-.4, .4)]); k.com('liso', () => k.esfera('#b8382a', [-.6, .44, .45], .32, [1.25, .5, 1.1], 3)); tomate(k, .6, .28, .45, .3, true); for (let i = 0; i < 3; i++) k.pessoa([2 + i * .45, 0, .2 + (i % 2) * .2], { ...eu([1, 2, 0][i]), rot: -1, esc: [1.5, .9, 1.45][i] }); k.lampiao([-2.8, 0, -.2]); k.foco = { em: [0, 2.1, 1.6], forca: 13, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'Combinar', quando: 'Modelo do Enem', onde: 'Central de abastecimento', titulo: ['Câmara fria,', 'banco de alimentos'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas', 'multidao'],
      texto: 'Uma frase sumariza e focaliza. O meio do parágrafo traz a intervenção: câmaras frias em centrais, por linhas de crédito a cooperativas; e o varejo, com incentivo fiscal, destina alimentos fora do padrão a bancos de alimentos. A última frase retoma a imagem e fecha.',
      gancho: 'Um ditado não faria o mesmo efeito?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Câmara fria', em: [-1.8, 2.45, -.4], nota: 'Responde ao primeiro parágrafo: o transporte.' }, { t: 'Banco de alimentos', em: [1.7, 2.55, -.4], nota: 'Responde ao segundo: o torto vai para a mesa.' }],
      cena: k => { k.com('metal', () => { k.bloco('#c8d8e0', [-1.8, 0, -.7], [1.9, 1.95, .7]); k.bloco('#e8f0f4', [-1.8, .1, -.33], [1.1, 1.7, .05]); k.viga('#5a6a74', [-1.4, .8, -.28], [-1.4, 1.15, -.28], .03); }); for (let i = 0; i < 3; i++) k.anel('#8ac0e0', [-2.55 + i * .1, 1.75, -.33], .05, .012); k.caixas(3, [-2.6, .5], .3); k.placa('banco de alimentos', [1.7, 1.55, -.65], { w: 2.2, h: .42, fundo: VERDE, tinta: PAPEL, pes: true }); k.com('madeira', () => k.bloco('#a8784a', [1.7, 0, -.2], [2, .5, .6])); for (let i = 0; i < 6; i++) tomate(k, .95 + i * .3, .5, -.15, .14, i % 2 === 0); k.pessoa([1.7, 0, -.55], { ...eu(1), rot: 0 }); for (let i = 0; i < 3; i++) k.pessoa([.9 + i * .75, 0, .6], { ...eu(i + 2), rot: Math.PI, mao: 'saco' }); k.pessoa([-1.1, 0, .4], { ...eu(0), chapeu: 'boina', rot: -1, mao: 'saco' }); },
    },
    {
      trilho: 'Sem lastro', quando: 'Frase importada', onde: 'Mesa posta', titulo: ['“A esperança', 'é a última…”'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['multidao'],
      texto: 'O ditado não pertence ao texto do desperdício: serviria a qualquer redação e não condensa nenhum argumento. O tomate torto funciona porque apareceu antes, como exemplo do padrão estético. “Só assim deixará de ser lixo para virar refeição.” Com lastro, é síntese em forma de imagem.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 11.6, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O tomate torto', em: [0, 1.55, .5], nota: 'O leitor o reconhece, e o texto inteiro volta.' }, { t: 'O ditado', em: [2.4, 2.25, -.4], nota: 'Bordado na parede: serve a qualquer sala.' }],
      cena: k => { k.mesa([0, 0, .2], 3, 1, { h: .52, papeis: 0 }); k.com('liso', () => { k.cilindro('#f4f0e4', [0, .55, .3], .42, .03, .48, 40); }); tomate(k, 0, .58, .3, .22, true); for (let i = 0; i < 4; i++) { const x = -1.05 + i * .7; if (i < 4) k.pessoa([x, 0, -.5], { ...eu(i), rot: 0, esc: i === 2 ? 1.15 : 1.45 }); } for (const x of [-1.1, 1.1]) k.com('liso', () => k.cilindro('#f4f0e4', [x, .55, .3], .24, .02, .28, 32)); tela(k, [2.4, 1, -.7], 1.3, .9, w => w.em([0, .45, 0], () => { w.bloco('#f0e4d0', [0, -.4, -.004], [1.2, .8, .01]); for (let i = 0; i < 5; i++) for (const y of [-.32, .32]) w.esfera([VERM, VERDE][i % 2], [-.44 + i * .22, y, .015], .05, [1, 1, .3], 2); w.placa('esperança…', [0, -.14, .01], { w: .95, h: .28, fundo: '#f0e4d0', tinta: VERM }); }), { ouro: true }); },
    },
  ],
};

export const atores: Narrativa = {
  id: 'summary-redacao-proposta-de-intervencao-atores-sociais-e-cidadania', nome: 'Atores Sociais e Cidadania', materia: 'redacao',
  fecho: 'Esse agente tem poder legal? Tem meios práticos? Só depois das duas respostas, escreva o nome dele.',
  atos: [
    {
      trilho: 'O elenco', quando: 'Quem pode agir', onde: 'Praça dos poderes', titulo: ['“O governo”', 'não é um só'], luz: 'dia', chao: 'pedra', fundo: 'metropole', som: ['multidao'],
      texto: 'União, estados e municípios; Legislativo, Judiciário e Ministério Público; escolas e universidades; mídia; empresas e plataformas; organizações não governamentais; família; cidadãos em conselhos e associações. O governo federal é o mais lembrado e raramente o mais adequado para tudo.',
      gancho: 'Como saber quem escolher?', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Os poderes', em: [-1.8, 2.75, -.8], nota: 'Cada um faz uma coisa: legisla, executa ou julga.' }, { t: 'A sociedade', em: [1.8, 1.95, .5], nota: 'Escola, imprensa, empresa e família também agem.' }],
      cena: k => { k.palacio([-1.8, 0, -1.3], { w: 3, cor: '#e8e4d8', esc: .9 }); const o = [{ mao: 'livro' }, { mao: 'cartaz' }, { mao: 'mala' }, { chapeu: 'capacete' }, { mao: 'saco' }, {}] as const; o.forEach((m, i) => k.pessoa([.3 + (i % 3) * .95, 0, .15 + Math.floor(i / 3) * .6], { ...eu(i), ...m, rot: -.5 })); for (let i = 0; i < 3; i++) k.pessoa([-2.6 + i * .8, 0, .3], { ...eu(6), cor: ['#2a3040', '#1c1c22', '#3a4a3a'][i], calca: '#2a3040', rot: .5 }); },
    },
    {
      trilho: 'Escola legisla?', quando: 'Primeira pergunta', onde: 'Pátio', titulo: ['O sino', 'não faz lei'], luz: 'dia', chao: 'pedra', fundo: 'bairro', som: ['sino', 'multidao'],
      texto: '“As escolas devem criar leis sobre o uso de celular” falha na primeira pergunta: o agente tem poder legal para isso? Escolas não legislam. “As escolas devem incluir educação financeira em projetos interdisciplinares, com apoio das secretarias” passa nas duas.',
      gancho: 'E a segunda pergunta?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Não pode', em: [-1.7, 2.35, .3], nota: 'O papel que a direção ergue não obriga ninguém.' }, { t: 'Pode', em: [1.5, 1.95, .5], nota: 'O projeto em sala é exatamente o seu ofício.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e0cba8', [0, 0, -1.2], [5, 2, .4])); k.placa('ESCOLA', [0, 1.55, -.98], { w: 1.8, h: .36, fundo: AZUL, tinta: PAPEL }); porta(k, 0, -.98, { c: VERDE, aberta: true, w: 1, h: 1.4 }); for (const s of [-1.7, 1.7]) k.caixilho([s, .6, -.98], .9, .7); k.pessoa([-1.7, 0, .3], { ...eu(6), rot: .3, braco: 'alto' }); k.placa('lei?', [-1.7, 1.35, .35], { w: .8, h: .36, fundo: '#8a8078', tinta: PAPEL, pes: true }); k.mesa([1.5, 0, .3], 1.5, .7, { h: .46, papeis: 2 }); k.moedas([1.2, .48, .35], 6, '#e8c040', .1); k.moedas([1.6, .48, .35], 3, '#e8c040', .1); for (let i = 0; i < 3; i++) k.pessoa([.95 + i * .55, 0, -.2], { ...eu(i), rot: 0, esc: 1.15 }); k.pessoa([2.6, 0, .4], { ...eu(1), rot: -1.2 }); },
    },
    {
      trilho: 'O Congresso', quando: 'Segunda pergunta', onde: 'Bairro distante', titulo: ['Quem vota a lei', 'não dá a aula'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: '“O Congresso Nacional deve oferecer cursos de educação financeira nos bairros” falha nos meios: o Legislativo não executa programas. Regra rápida: legislar cabe ao Legislativo; executar, ao Executivo do nível adequado; informar, à mídia e à escola.',
      gancho: 'E entre município e estado?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Longe', em: [-1.9, 2.75, -.9], nota: 'Ali se vota. Não há quem saia para dar curso.' }, { t: 'O bairro', em: [1.8, 1.85, .4], nota: 'Cadeiras postas, e o agente errado não virá.' }],
      cena: k => { k.com('marmore', () => { k.bloco('#e8e6de', [-1.9, 0, -1.2], [3, .5, .9]); for (const s of [-.14, .14]) k.bloco('#e8e6de', [-1.9 + s, .5, -1.3], [.2, 1.7, .4]); k.esfera('#e8e6de', [-2.85, .5, -1.1], .42, [1, .6, 1], 3); k.cilindro('#e8e6de', [-.95, .5, -1.1], .25, .28, .45, 36); }); for (let i = 0; i < 6; i++) k.cadeira([1 + (i % 3) * .75, 0, .05 + Math.floor(i / 3) * .6], Math.PI, 1); quadro(k, 1.75, -1, 1.6, 0); k.pessoa([.35, 0, .5], { ...eu(1), rot: -1 }); k.pessoa([-.3, 0, .6], { ...eu(0), rot: -1.2 }); },
    },
    {
      trilho: 'A federação', quando: 'Quem cuida do quê', onde: 'Três balcões', titulo: ['O posto é daqui,', 'a polícia é de lá'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A gestão da educação básica cabe sobretudo a estados e municípios; a atenção primária à saúde é municipal; o policiamento ostensivo, sobretudo estadual. A guarda municipal pode patrulhar, como o STF admitiu em 2025, mas investigar é da polícia civil.',
      gancho: 'Só o Estado resolve?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Município', em: [-2.1, 2.65, -.4], nota: 'O posto de saúde do bairro se resolve aqui.' }, { t: 'Estado', em: [0, 2.65, -.4], nota: 'Polícias e boa parte das escolas ficam neste.' }, { t: 'União', em: [2.1, 2.65, -.4], nota: 'Financia e coordena: não administra cada sala.' }],
      cena: k => { ['município', 'estado', 'União'].forEach((t, i) => { const x = -2.1 + i * 2.1; k.com('madeira', () => k.bloco('#a8784a', [x, 0, -.3], [1.7, .62, .5])); k.placa(t, [x, 1.5, -.7], { w: 1.6, h: .42, fundo: [VERDE, AZUL, OURO][i], tinta: PAPEL, pes: true }); k.pessoa([x, 0, -.72], { ...eu(6), cor: [VERDE, AZUL, OURO][i], rot: 0 }); for (let j = 0; j < 2 - (i > 1 ? 1 : 0); j++) k.pessoa([x - .3 + j * .6, 0, .4 + j * .15], { ...eu(i + j * 2), rot: Math.PI }); }); },
    },
    {
      trilho: 'Juntos', quando: 'Corresponsabilidade', onde: 'Aula de Ciências', titulo: ['Cada um', 'com a sua parte'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Desinformação em saúde: o Ministério da Saúde mantém um canal de checagem de boatos sobre vacinas; as plataformas o divulgam com rótulos; as escolas trabalham a leitura crítica de notícias. O artigo 205 já dizia: educação é dever do Estado e da família, com a colaboração da sociedade.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Ministério', em: [-2.3, 1.95, .3], nota: 'Checa o boato e publica a resposta certa.' }, { t: 'Plataforma', em: [-.5, 2.55, -.2], nota: 'Põe o rótulo e leva até quem já compartilhou.' }, { t: 'Escola', em: [1.8, 2.45, -.5], nota: 'Ensina a verificar a fonte antes de mandar.' }],
      cena: k => { k.pessoa([-2.3, 0, .2], { ...eu(6), cor: '#eef0ee', calca: '#4a5058', rot: .8, mao: 'livro' }); celular(k, [-.5, .1, -.3], 1.15, ['#d84a3a', '#3a9a5a', '#3a9a5a', '#3a9a5a']); quadro(k, 1.9, -.9, 2, 4); for (let i = 0; i < 6; i++) carteira(k, 1 + (i % 3) * .85, .2 + Math.floor(i / 3) * .65, eu(i)); k.pessoa([.45, 0, .1], { ...eu(1), rot: 1, braco: 'alto' }); elo(k, [-2.1, 1.45, .2], [-1, 1.3, -.1], OURO, .25); elo(k, [0, 1.3, -.1], [.6, 1.5, .1], OURO, .2); },
    },
  ],
};

export const viavel: Narrativa = {
  id: 'summary-redacao-proposta-de-intervencao-viabilizacao-e-inovacao', nome: 'Viabilização e Inovação', materia: 'redacao',
  fecho: 'Se o leitor consegue ver a medida acontecendo, com quem, onde e como, ela convence.',
  atos: [
    {
      trilho: 'Cinco peças', quando: 'Competência 5', onde: 'Bancada', titulo: ['Quem, o quê, como,', 'para quê e mais um'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'Agente: quem executa. Ação: o que será feito. Meio: como. Finalidade: para quê. Detalhamento: uma informação a mais sobre qualquer um dos outros. A cartilha usa exatamente esses elementos para dar a nota: os 200 pontos exigem proposta completa, detalhada e articulada.',
      gancho: 'Como fica com as cinco no lugar?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Quatro básicas', em: [-1, 2.35, 0], nota: 'Se falta uma delas, a proposta não fica de pé.' }, { t: 'O detalhe', em: [2.3, 2.35, 0], nota: 'Não é enfeite: explica melhor uma das outras.' }],
      cena: k => { ['agente', 'ação', 'meio', 'finalidade', 'detalhe'].forEach((t, i) => { const x = -2.4 + i * 1.2; const c = [AZUL, VERDE, OURO, VERM, ROXO][i]; k.com('madeira', () => k.bloco('#8a5f3c', [x, 0, 0], [1.12, .65, .7])); k.placa(t, [x, .18, .37], { w: 1.06, h: .3, fundo: c, tinta: PAPEL }); k.com('pintura', () => { if (i === 0) k.esfera(c, [x, .95, 0], .28, [1, 1, 1], 3); else if (i === 1) k.engrenagem(c, [x, .98, 0], .3, .4); else if (i === 2) { k.viga(c, [x - .25, .7, 0], [x + .22, 1.15, 0], .05); k.anel(c, [x + .28, 1.2, 0], .1, .035, [0, 0, 0]); } else if (i === 3) { k.cilindro(c, [x, .65, 0], .025, .7, .025); k.chapa(c, [[0, 0], [.4, .13], [0, .28]], [x, 1.05, 0], 0, .02); } else { k.anel(c, [x - .05, 1.02, 0], .2, .035, [0, 0, 0]); k.viga(c, [x + .09, .87, 0], [x + .25, .68, 0], .035); } }); }); k.pessoa([-1.8, 0, .85], { ...eu(1), rot: 2.6, esc: 1.35 }); },
    },
    {
      trilho: 'Completa', quando: 'Envelhecimento populacional', onde: 'Unidade básica de saúde', titulo: ['O curso', 'de quem já cuida'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'O Ministério da Saúde deve ampliar a formação de cuidadores de idosos por meio de cursos gratuitos nas unidades básicas, com prioridade para familiares que já cuidam, a fim de reduzir internações evitáveis por quedas e erros na medicação. Dá para ver a sala.',
      gancho: 'Que detalhe vale a linha que ocupa?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O meio', em: [-.6, 1.95, .1], nota: 'Aula prática, de graça, no posto do bairro.' }, { t: 'O detalhe', em: [1.9, 1.75, .5], nota: 'Prioridade a quem já cuida da mãe em casa.' }],
      cena: k => { cama(k, -1.5, -.1, { c: '#7ab0c0', rot: 0, quem: { ...eu(6) } }); k.pessoa([-.35, 0, .45], { ...eu(1), cor: '#eef0ee', saia: '#dfe6e8', rot: -1.3, braco: 'baixo' }); for (let i = 0; i < 4; i++) k.pessoa([.7 + i * .65, 0, .1 + (i % 2) * .45], { ...eu(i), rot: -1.3, mao: i % 2 ? 'livro' : undefined }); quadro(k, 1.7, -1, 1.9, 4); k.com('metal', () => { k.viga('#8a9298', [-2.5, 0, -.5], [-2.5, 1.4, -.5], .02); k.viga('#8a9298', [-2.65, 1.4, -.5], [-2.35, 1.4, -.5], .015); }); },
    },
    {
      trilho: 'A checagem', quando: 'Detalhar a ação', onde: 'Oficina', titulo: ['De onde veio', 'esta foto?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Bom detalhamento acrescenta informação útil, e não palavras. O agente: “o Ministério Público, responsável pela fiscalização dos direitos coletivos”. A ação: “oficinas de checagem de notícias, como a busca reversa de imagens”. O exemplo concreto faz a medida acontecer diante do leitor.',
      gancho: 'E se a finalidade for grande demais?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A imagem', em: [-1.6, 2.6, -.4], nota: 'Circula hoje como se tivesse sido feita ontem.' }, { t: 'A busca', em: [1.4, 1.95, .1], nota: 'Mostra a origem e a data de verdade. Em segundos.' }],
      cena: k => { tela(k, [-1.6, .85, -.5], 1.8, 1.4, w => w.em([0, .7, 0], () => { w.bloco('#a8c0d0', [0, -.65, 0], [1.7, 1.3, .01]); w.bloco('#7a7050', [0, -.65, .006], [1.7, .4, .01]); w.chapa('#5a6a74', [[-.8, 0], [-.3, .5], [.1, .15], [.45, .6], [.85, 0]], [0, -.25, .01], 0, .01); w.esfera('#e8a040', [.5, .4, .02], .12, [1, 1, .2], 2); }), {}); k.com('metal', () => { k.anel('#3a4046', [-1.2, 1.5, .05], .3, .04, [0, 0, 0]); k.viga('#6a4630', [-.98, 1.28, .05], [-.68, .95, .1], .045); }); k.pessoa([-.55, 0, .1], { ...eu(1), rot: -.9, braco: 'alto' }); for (let i = 0; i < 3; i++) posto(k, .7 + i * .95, .15, eu(i), true); },
    },
    {
      trilho: 'O tamanho', quando: 'Viabilidade', onde: 'Portal da prefeitura', titulo: ['Acabar com tudo', 'ou abrir as contas'], luz: 'dia', chao: 'pedra', fundo: 'casario', som: ['multidao'],
      texto: '“Acabar com a corrupção” não é viável como finalidade; “aumentar a transparência dos gastos municipais por meio de portais de dados abertos” é. Viabilidade não significa timidez: significa que se consegue imaginar a medida acontecendo.',
      gancho: 'E propor o que já existe?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Contas abertas', em: [1.1, 2.55, 0], nota: 'Qualquer morador lê quanto custou a ponte.' }, { t: 'Quem fiscaliza', em: [-1.4, 1.95, .5], nota: 'Agora pode perguntar com o número na mão.' }],
      cena: k => { k.palacio([-1.9, 0, -1.4], { w: 2.4, cor: '#e8dcc0', esc: .8 }); k.com('metal', () => { k.bloco('#22272c', [1.1, .55, -.3], [2.5, 1.55, .1]); k.viga('#3a4046', [1.1, 0, -.3], [1.1, .6, -.3], .08); }); k.com('liso', () => { k.bloco('#f0f4f4', [1.1, .62, -.24], [2.36, 1.4, .01]); for (let i = 0; i < 5; i++) { k.bloco('#8aa0ac', [.4, 1.75 - i * .24, -.23], [.7, .08, .01]); k.bloco([AZUL, VERDE, OURO, VERM, ROXO][i], [1.0 + [.8, .5, .95, .35, .65][i] / 2, 1.73 - i * .24, -.23], [[.8, .5, .95, .35, .65][i], .13, .01]); } }); for (let i = 0; i < 4; i++) k.pessoa([-1.7 + i * .85, 0, .5 + (i % 2) * .2], { ...eu(i), rot: 2.2 - i * .1, braco: i === 1 ? 'alto' : undefined, mao: i === 2 ? 'livro' : undefined }); },
    },
    {
      trilho: 'A lacuna', quando: 'Lei 10.639, de 2003', onde: 'Estante da escola', titulo: ['Existe no papel,', 'falta na sala'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['tambor', 'multidao'],
      texto: 'A lei tornou obrigatório o ensino de história e cultura afro-brasileira, mas a aplicação é desigual. Proposta: incluí-la na avaliação dos materiais didáticos e oferecer formação continuada. Inovar é citar a medida e atacar a lacuna: alcance, fiscalização, integração ou financiamento.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A lei', em: [-2.3, 2.35, -.5], nota: 'Vale desde 2003, e em muita escola ficou na gaveta.' }, { t: 'A aula', em: [1, 2.05, .2], nota: 'Com formação, deixa de depender da iniciativa de um só.' }],
      cena: k => { k.estante([-2.3, 0, -.9], 1.5, 1.95, 0); k.pessoa([.9, 0, -.5], { ...eu(6), pele: '#5c3a26', cor: OURO, rot: 0, braco: 'alto' }); for (const [x, h] of [[.25, .55], [1.55, .7]]) k.com('madeira', () => { k.cilindro('#8a4a2a', [x, 0, -.4], .15, h, .2, 26); k.cilindro('#f0e4cc', [x, h, -.4], .2, .02, .2, 26); }); for (let i = 0; i < 7; i++) { const a = -1.3 + i * .43; k.pessoa([.9 + Math.sin(a) * 1.75, 0, .05 + Math.cos(a) * .65], { ...eu(i), esc: 1.15, rot: Math.PI + a }); } quadro(k, .9, -1.2, 2.2, 0); tela(k, [2.7, .8, -.9], .9, .9, w => w.em([0, .45, 0], () => { w.bloco('#f0d8a0', [0, -.4, 0], [.8, .8, .01]); for (let i = 0; i < 4; i++) w.bloco([VERM, VERDE, '#1c1c22', OURO][i], [0, -.32 + i * .18, .01], [.7, .09, .01], [0, 0, i % 2 ? .12 : -.12]); }), {}); },
    },
  ],
};

export const coerente: Narrativa = {
  id: 'summary-redacao-proposta-de-intervencao-coerencia-argumentativa', nome: 'Coerência da Proposta', materia: 'redacao',
  fecho: 'Duas causas, duas ações, nenhuma solta. E uma completa vale mais que duas pela metade.',
  atos: [
    {
      trilho: 'A causa', quando: 'Evasão escolar', onde: 'Rua cedo', titulo: ['Saiu da escola', 'para trabalhar'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'maquinas'],
      texto: 'Se o texto atribuiu o abandono à necessidade de renda, a proposta tem de atacar a renda. Ao explicar o mecanismo do problema, o desenvolvimento já indica onde intervir. A solução nasce ali, e não na última linha, tirada de uma estrutura decorada.',
      gancho: 'Uma campanha resolveria?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A escola', em: [-2, 2.45, -.6], nota: 'O portão está aberto; não é isso que falta.' }, { t: 'O trabalho', em: [1.6, 1.95, .4], nota: 'Chamou mais cedo e paga na mão, no fim do dia.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e0cba8', [-2, 0, -1], [2.4, 2, .4])); k.placa('ESCOLA', [-2, 1.55, -.78], { w: 1.4, h: .32, fundo: AZUL, tinta: PAPEL }); porta(k, -2, -.78, { c: VERDE, aberta: true, w: 1.1, h: 1.4 }); k.pessoa([.1, 0, .4], { ...eu(0), rot: 1.4, andando: true, mao: 'saco' }); k.caixas(7, [2.3, -.3], .6); k.pessoa([1.55, 0, .3], { ...eu(2), mao: 'saco', rot: 1 }); k.pessoa([2.7, 0, .6], { ...eu(6), rot: -1.2, mao: 'livro' }); k.moedas([1.95, 0, .85], 4, '#e8c040', .1); },
    },
    {
      trilho: 'A que não ouve', quando: 'Campanha publicitária', onde: 'O mesmo portão', titulo: ['Um cartaz', 'para quem já sabe'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'A campanha sobre a importância de estudar supõe que o jovem desconhece o valor da escola, hipótese que o texto não defendeu. A bolsa de permanência é coerente. Uma proposta perfeita na forma, que ataca uma causa jamais mencionada, perde força.',
      gancho: 'Como não me perder no caminho?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O cartaz', em: [-1.6, 2.65, -.3], nota: 'Diz o que ninguém ali duvidava. Passa batido.' }, { t: 'A bolsa', em: [1.7, 2.3, -.4], nota: 'Responde ao motivo real, e o portão se enche.' }],
      cena: k => { k.placa('estudar é bom!', [-1.6, 1.45, -.4], { w: 2.1, h: .65, fundo: OURO, tinta: PAPEL, pes: true }); k.pessoa([-1.2, 0, .5], { ...eu(0), rot: -1.4, andando: true, mao: 'saco' }); k.pessoa([-2.2, 0, .6], { ...eu(2), rot: -1.4, andando: true, mao: 'saco' }); k.com('madeira', () => k.bloco('#a8784a', [1.7, 0, -.1], [1.5, .58, .5])); k.placa('bolsa', [1.7, 1.2, -.75], { w: 1.2, h: .4, fundo: VERDE, tinta: PAPEL, pes: true }); k.moedas([1.3, .58, -.05], 5, '#e8c040', .1); k.pessoa([1.7, 0, -.55], { ...eu(6), rot: 0 }); for (let i = 0; i < 3; i++) k.pessoa([1 + i * .7, 0, .6 + (i % 2) * .15], { ...eu(i + 1), rot: Math.PI, mao: 'livro' }); },
    },
    {
      trilho: 'As anotações', quando: 'Plano como roteiro', onde: 'Mesa de rascunho', titulo: ['D1 e D2', 'ditam o fim'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Ao escrever cada parágrafo, anote a causa ou o efeito que ele demonstra. Antes da conclusão, releia e formule uma ação para cada anotação, ou ao menos para a principal. Se o D1 tratou da jornada exaustiva, a finalidade pode ser reduzir acidentes ligados à pressa.',
      gancho: 'O corretor vai notar a ligação?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'A causa', em: [-1.6, 2.6, -.4], nota: 'Anotada à margem, no próprio rascunho do D1.' }, { t: 'A ação', em: [1.6, 2.6, -.4], nota: 'Puxada pelo fio: sai daquela causa, e não do nada.' }],
      cena: k => { acervo(k, -1.8, 3); folhao(k, [-1.6, .5, -.5], { w: 1.3, h: 1.6, linhas: 10, marcas: { 2: '#e8a090', 6: '#90b8d8' } }); folhao(k, [1.6, .5, -.5], { w: 1.3, h: 1.6, linhas: 10, marcas: { 2: '#e8a090', 6: '#90b8d8' } }); elo(k, [-.9, 1.75, -.4], [.9, 1.75, -.4], VERM, .15); elo(k, [-.9, 1.2, -.4], [.9, 1.2, -.4], AZUL, .15); k.pessoa([0, 0, .5], { ...eu(1), rot: 2.7, mao: 'livro', corMao: PAPEL }); },
    },
    {
      trilho: 'O eco', quando: 'Retomar termos', onde: 'Sede da plataforma', titulo: ['A mesma palavra,', 'de propósito'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: 'Se o D2 falou em “algoritmo de recompensa por velocidade”, a proposta pode dizer: “as plataformas devem rever o algoritmo de recompensa por velocidade, sob regulação do Ministério do Trabalho”. A repetição intencional não é falha de coesão: mostra que a solução responde àquele mecanismo.',
      gancho: 'Uma proposta basta ou preciso de duas?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O algoritmo', em: [1.2, 2.75, -.3], nota: 'Paga mais a quem corre mais: foi o que o D2 mostrou.' }, { t: 'A regulação', em: [-1.4, 1.95, .3], nota: 'Aponta para esta peça, chamando-a pelo nome.' }],
      cena: k => { k.com('metal', () => { k.bloco('#22272c', [1.2, .5, -.5], [2.9, 1.85, .12]); k.viga('#3a4046', [1.2, 0, -.5], [1.2, .6, -.5], .1); }); k.com('liso', () => { k.bloco('#16324a', [1.2, .57, -.43], [2.74, 1.7, .01]); }); k.com('metal', () => { k.anel('#e8a040', [.65, 1.35, -.41], .42, .05, [0, 0, 0], Math.PI); k.viga('#e84a3a', [.65, 1.35, -.4], [.95, 1.62, -.4], .025); }); k.colunas(['#4a90c0', '#4ab0a0', '#e8a040', '#e84a3a'], [.25, .45, .7, 1], [1.6, -.38], .24); k.pessoa([-1.4, 0, .3], { ...eu(6), cor: '#2f3a4a', rot: 1.2, braco: 'alto' }); k.pessoa([-2.2, 0, .1], { ...eu(1), rot: 1.2, mao: 'livro' }); bicicleta(k, -2.3, .85, '#2f7a9a'); k.foco = { em: [-1.2, 2, 1.2], forca: 9, cor: '#cfe0f0' }; },
    },
    {
      trilho: 'Duas ações', quando: 'Trabalho por aplicativo', onde: 'Ponto de apoio', titulo: ['O relógio', 'e o seguro'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: 'O Enem não exige mais de uma. Primeiro, uma completa: limites de jornada por registro de horas conectadas, para reduzir a exaustão. Só se couber, a segunda: contribuição simplificada ao INSS, descontada por corrida, para proteger em caso de acidente. Cada uma responde a um parágrafo.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Jornada', em: [-1.7, 2.75, -.3], nota: 'Vem do D1: o registro para antes da exaustão.' }, { t: 'Previdência', em: [1.8, 2.45, -.3], nota: 'Vem do D2: cada corrida deixa uma proteção.' }],
      cena: k => { k.relogio([-1.7, 1.9, -.4], .48, 6); k.com('metal', () => k.viga('#3a4046', [-1.7, 0, -.46], [-1.7, 1.9, -.46], .05)); k.com('madeira', () => k.bloco('#a8784a', [1.8, 0, -.2], [1.6, .6, .5])); k.placa('INSS', [1.8, 1.35, -.65], { w: 1.2, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([1.8, 0, -.6], { ...eu(6), rot: 0 }); bicicleta(k, -.7, .4, '#2f7a9a'); k.pessoa([-1.5, 0, .5], { ...eu(0), chapeu: 'capacete', rot: .4 }); k.pessoa([-2.3, 0, .4], { ...eu(2), chapeu: 'capacete', rot: .8, mao: 'saco', corMao: '#d8492f' }); k.pessoa([1.35, 0, .5], { ...eu(1), chapeu: 'capacete', rot: 2.8 }); k.pessoa([2.4, 0, .6], { ...eu(3), chapeu: 'capacete', rot: Math.PI }); },
    },
  ],
};

export const dignidade: Narrativa = {
  id: 'summary-redacao-proposta-de-intervencao-respeito-aos-direitos-humanos', nome: 'Respeito aos Direitos Humanos', materia: 'redacao',
  fecho: 'A pergunta não é se a medida é dura, mas se respeita a dignidade de todas as pessoas envolvidas.',
  atos: [
    {
      trilho: 'A régua', quando: '1948 e 1988', onde: 'Assembleia', titulo: ['A dignidade', 'de cada pessoa'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'O critério nasce da Declaração Universal dos Direitos Humanos, de 1948, e da Constituição de 1988: dignidade, igualdade, vedação a penas cruéis, devido processo legal. Não pune opinião política nem punição firme pela via legal. Pune suprimir a dignidade de alguém como meio.',
      gancho: 'O desrespeito ainda zera a redação?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A Declaração', em: [0, 2.75, -.4], nota: 'Aprovada depois da guerra, para valer a todos.' }, { t: 'Todos', em: [2, 1.95, .5], nota: 'Inclusive quem errou: a régua não abre exceção.' }],
      cena: k => { k.globo([0, .9, -.6], .62); k.com('marmore', () => k.bloco('#d8d4cc', [0, 0, -.6], [1.2, .5, .9])); const cha = ['turbante', undefined, 'palha', 'lenco', undefined, 'boina', undefined, 'cocar', undefined] as const; for (let i = 0; i < 9; i++) { const a = -1.5 + i * .375; k.pessoa([Math.sin(a) * 2.6, 0, .1 + Math.cos(a) * .65], { ...eu(i), chapeu: cha[i], rot: Math.PI + a * .8 }); } },
    },
    {
      trilho: '2016 e 2017', quando: 'A regra do Enem', onde: 'Sala de correção', titulo: ['Não zera tudo,', 'mas custa caro'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Até 2016, a redação que desrespeitasse os direitos humanos recebia zero. Desde a edição de 2017, por decisão judicial mantida pelo STF, o desrespeito é penalizado na competência 5. O critério continua valendo: a proposta não pode defender tortura, execução sumária ou discriminação.',
      gancho: 'Quem escreveria algo assim?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Antes', em: [-1.9, 2.5, -.3], nota: 'Até 2016, a folha inteira era anulada. Zero.' }, { t: 'Depois', em: [1.9, 2.5, -.3], nota: 'Desde 2017, a perda recai na competência 5.' }],
      cena: k => { folhao(k, [-1.9, .5, -.4], { w: 1.2, h: 1.5, linhas: 10, marcas: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i, '#e8a090'])) }); folhao(k, [1.9, .5, -.4], { w: 1.2, h: 1.5, linhas: 10, marcas: { 8: '#e8a090', 9: '#e8a090' } }); corretor(k, 0, .1, eu(6), 2); k.pessoa([-.95, 0, .7], { ...eu(0), rot: -1 }); },
    },
    {
      trilho: 'A armadilha', quando: 'Parece razoável', onde: 'Centro da cidade', titulo: ['Boa intenção', 'não absolve o meio'], luz: 'inverno', chao: 'cidade', fundo: 'metropole', som: ['vento', 'multidao'],
      texto: 'As violações mais comuns parecem razoáveis: internar compulsoriamente todos os usuários de drogas, proibir pessoas em situação de rua no centro, expor o rosto de suspeitos. O critério avalia o que a medida faz, e não o que o candidato pretendia.',
      gancho: 'Que filtro me protege?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, .95, 0] },
      rotulos: [{ t: 'A placa', em: [1.6, 2.4, -.2], nota: 'Tira a pessoa de vista. Não tira ninguém da rua.' }, { t: 'A pessoa', em: [-1.2, 1.55, .5], nota: 'Tem nome, história e o mesmo direito à cidade.' }],
      cena: k => { k.com('pedra', () => k.bloco('#a8a49a', [-1.6, 0, -.9], [3, 1.5, .4])); k.com('palha', () => { k.bloco('#b89a6a', [-1.6, .01, .1], [1.7, .04, .75]); k.bloco('#a8885a', [-2.35, .05, -.05], [.4, .4, .5], [0, .3, 0]); }); k.pessoa([-1.3, .03, .2], { ...eu(6), barba: true, sentada: true, rot: .3, chapeu: 'quepe', cor: '#6a6458' }); k.pessoa([-1.95, .03, .25], { ...eu(1), sentada: true, rot: .2, chapeu: 'lenco' }); k.placa('proibido\npermanecer', [1.6, 1, -.3], { w: 1.6, h: .75, fundo: VERM, tinta: PAPEL, pes: true }); k.pessoa([.5, 0, .5], { ...eu(0), mao: 'mala', rot: 1.4, andando: true }); k.pessoa([2.6, 0, .5], { ...eu(2), rot: -1.4, andando: true }); },
    },
    {
      trilho: 'Três filtros', quando: 'Antes de escrever', onde: 'Portais', titulo: ['Lei, dignidade,', 'igualdade'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['vento'],
      texto: 'Primeiro: a medida atua pela via legal e institucional? Segundo: trata todos como sujeitos de direitos? Reinserção, tratamento, educação e acolhimento passam. Terceiro: respeita a igualdade, sem atingir um grupo por origem, religião, raça, gênero ou orientação sexual?',
      gancho: 'Como fica a proposta reescrita?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Os filtros', em: [0, 2.75, -.3], nota: 'A proposta precisa atravessar os três, em ordem.' }, { t: 'A proposta', em: [-2.7, 1.9, .5], nota: 'Se travar num deles, troque o meio e não o alvo.' }],
      cena: k => { ['lei', 'dignidade', 'igualdade'].forEach((t, i) => { const x = -1.55 + i * 1.75; k.com('marmore', () => { for (const s of [-.58, .58]) k.bloco('#e0dccf', [x + s, 0, -.3], [.26, 1.75, .4]); k.bloco('#e0dccf', [x, 1.75, -.3], [1.6, .3, .5]); }); k.placa(t, [x, 1.78, -.03], { w: 1.3, h: .26, fundo: [AZUL, VERM, VERDE][i], tinta: PAPEL }); }); k.pessoa([-2.7, 0, .4], { ...eu(1), rot: 1.2, mao: 'livro', corMao: PAPEL }); k.pessoa([.2, 0, -.2], { ...eu(0), rot: .2, mao: 'livro', corMao: PAPEL, andando: true }); },
    },
    {
      trilho: 'A chave', quando: 'Versão segura', onde: 'Porta de casa', titulo: ['Primeiro', 'a moradia'], luz: 'tarde', chao: 'pedra', fundo: 'bairro', som: ['passaros', 'multidao'],
      texto: 'Em vez de “retirar à força os moradores de rua”: as prefeituras, por meio dos Centros POP, devem ampliar vagas de acolhimento e programas de moradia primeiro, que oferecem habitação antes de exigir tratamento. É mais forte como argumento: ataca a causa, em vez de deslocar o problema.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A porta', em: [1.2, 2.6, -.6], nota: 'Abre antes de cobrar qualquer condição. É casa.' }, { t: 'A chave', em: [-.6, 1.95, .5], nota: 'Passa da mão da prefeitura para a de quem vai morar.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e8c8a0', [1.2, 0, -1], [3.4, 2, .5])); k.com('telha', () => k.bloco('#b8603c', [1.2, 2, -.9], [3.6, .12, .8])); porta(k, 1.2, -.73, { c: AZUL, aberta: true, w: 1.1, h: 1.55 }); for (const s of [-1.05, 1.05]) k.caixilho([1.2 + s, .65, -.73], .65, .7, { luz: true }); k.pessoa([-1.3, 0, .4], { ...eu(1), rot: 1.3, braco: 'baixo' }); k.pessoa([.05, 0, .4], { ...eu(6), barba: true, cor: '#6a6458', rot: -1.3, braco: 'baixo' }); k.com('metal', () => { k.anel('#e8c040', [-.62, .98, .5], .09, .022, [0, 0, 0]); k.viga('#e8c040', [-.62, .9, .5], [-.62, .66, .5], .018); k.bloco('#e8c040', [-.58, .67, .5], [.07, .03, .02]); k.bloco('#e8c040', [-.58, .73, .5], [.05, .03, .02]); }); k.pessoa([.7, 0, .5], { ...eu(1), chapeu: 'lenco', rot: -.6 }); k.moita([2.8, 0, -.4], 1); },
    },
  ],
};
