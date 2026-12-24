import type { Narrativa } from '../tipos';
import { tela } from '../pecasLet';
import { acervo, balao, eu, onibus, porta, praca } from '../pecasLing';
import { corretor, folhao, varal } from '../pecasRed';
import { carteira, celular, ponto, quadro } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';
const jaleco = { cor: '#eef0ee', saia: undefined, calca: '#4a5058' } as const;

export const auditorio: Narrativa = {
  id: 'summary-redacao-argumentacao-auditorio-particular-e-universal', nome: 'Auditório Particular e Universal', materia: 'redacao',
  fecho: 'Para cada afirmação central, pergunte: meu leitor aceitaria isso sem prova?',
  atos: [
    {
      trilho: 'Quem escuta', quando: 'Perelman e Olbrechts-Tyteca, 1958', onde: 'Duas plateias', titulo: ['O bairro', 'e o mundo razoável'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Auditório é o conjunto de pessoas que se quer convencer. O particular é um grupo definido: os moradores de um bairro, os leitores de um jornal. O universal é uma construção: pessoas razoáveis e informadas, sem pertencer a grupo algum. Toda argumentação se ajusta a quem a recebe.',
      gancho: 'O que serve para um serve para o outro?', camera: { ang: 0, alt: 18, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Particular', em: [-1.9, 1.95, .3], nota: 'Tem endereço, valores e informações em comum.' }, { t: 'Universal', em: [1.8, 1.95, .3], nota: 'Não se conhecem: só partilham a razão. E o que se verifica.' }],
      cena: k => { k.pessoa([0, 0, -.8], { ...eu(1), rot: 0, braco: 'alto', esc: 1.7 }); for (let i = 0; i < 8; i++) k.pessoa([-3 + (i % 4) * .65, 0, .1 + Math.floor(i / 4) * .6], { ...eu(i), cor: VERM, saia: undefined, rot: Math.PI - .6, esc: 1.3 }); const cha = [undefined, 'quepe', undefined, 'turbante', 'boina', undefined, 'palha', undefined] as const; for (let i = 0; i < 8; i++) k.pessoa([.75 + (i % 4) * .7, 0, .1 + Math.floor(i / 4) * .6], { ...eu(i), chapeu: cha[i], rot: Math.PI + .6, esc: 1.3 }); k.com('madeira', () => k.bloco('#8a5f3c', [0, 0, .5], [.06, .35, 1.6])); },
    },
    {
      trilho: 'Todo mundo sabe', quando: 'Explicitar a premissa', onde: 'Ponto de ônibus', titulo: ['“O transporte', 'é péssimo”'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: '“Todo mundo sabe que o transporte é péssimo” supõe a experiência do leitor. “O tempo médio de deslocamento nas regiões metropolitanas reduz as horas disponíveis para estudo” constrói o acordo com algo verificável. A segunda convence até quem nunca andou de ônibus.',
      gancho: 'E quando se apela aos bons costumes?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Já concorda', em: [-2, 2.45, .2], nota: 'Está na fila todo dia: não precisa de prova.' }, { t: 'Precisa de razão', em: [2.4, 1.95, .5], nota: 'Nunca esperou ali: só o argumento o leva.' }],
      cena: k => { ponto(k, -2, -.1); for (let i = 0; i < 5; i++) k.pessoa([-2.9 + i * .45, 0, .35 + (i % 2) * .2], { ...eu(i), rot: .8, esc: 1.45 }); k.em([.9, 0, -.6], () => onibus(k, AZUL, .8), 0); k.pessoa([2.4, 0, .5], { ...eu(2), rot: -1.2, mao: 'livro' }); k.relogio([-.35, 1.9, -.3], .3, 7); k.com('metal', () => k.viga('#3a4046', [-.35, 0, -.35], [-.35, 1.9, -.35], .035)); },
    },
    {
      trilho: 'O artigo 227', quando: 'Valores compartilhados', onde: 'Praça', titulo: ['Costume muda.', 'A regra se lê.'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: '“Como mandam os bons costumes” pressupõe acordo sobre quais são os bons. “Como garante o artigo 227 da Constituição, que assegura prioridade absoluta à criança” apoia-se num valor compartilhado e verificável. Um chão é de quem fala; o outro é de todos.',
      gancho: 'E o tom, muda também?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Costumes', em: [-1.9, 2.05, .2], nota: 'Cada pessoa olha para um lado diferente. Não há acordo.' }, { t: 'Constituição', em: [1.5, 2.2, 0], nota: 'Aberta na página: qualquer um pode conferir.' }],
      cena: k => { [0, 2.2, 4.3].forEach((r, i) => k.pessoa([-2.5 + i * .6, 0, .3 + (i % 2) * .3], { ...eu([6, 1, 3][i]), rot: r, braco: 'alto' })); k.com('marmore', () => { k.bloco('#d8d0c0', [1.5, 0, 0], [1.1, .6, .8]); }); k.em([1.5, .62, .1], () => k.com('liso', () => { for (const s of [-1, 1]) { k.bloco('#2f6a3a', [s * .3, 0, 0], [.6, .04, .75], [0, 0, s * .12]); k.bloco(PAPEL, [s * .29, .045, 0], [.55, .05, .68], [0, 0, s * .12]); } })); k.placa('art. 227', [1.5, .12, .42], { w: .8, h: .28, fundo: VERDE, tinta: PAPEL }); k.pessoa([.6, 0, .5], { ...eu(2), esc: .95, rot: 2 }); k.pessoa([2.5, 0, .4], { ...eu(0), esc: 1.05, rot: -1.6 }); k.pessoa([2.7, 0, -.3], { ...eu(1), rot: -1 }); },
    },
    {
      trilho: 'O registro', quando: 'O corretor como leitor', onde: 'Sala de correção', titulo: ['Ele não é', 'da sua turma'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'A dissertação do vestibular se dirige ao auditório universal. O corretor é qualificado, mas não partilha por força suas crenças, seu partido ou sua experiência. Daí o registro formal e impessoal, sem gíria e sem ironia de grupo. Dados, mecanismos e princípios atravessam a mesa.',
      gancho: 'E se a prova der nome ao destinatário?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Fica de fora', em: [-2.1, 1.95, .5], nota: 'A piada interna e a gíria param na porta.' }, { t: 'Chega à mesa', em: [1, 1.95, -.1], nota: 'O que qualquer pessoa razoável aceitaria. Com prova.' }],
      cena: k => { corretor(k, 1, .3, eu(6), 2); acervo(k, -1.6, 3); k.com('madeira', () => k.bloco('#6a4630', [-.9, 0, .4], [.08, 1, 1.4])); for (let i = 0; i < 3; i++) k.pessoa([-2.7 + i * .55, 0, .35 + (i % 2) * .3], { ...eu(i), rot: (i - 1) * -1, braco: i === 1 ? 'alto' : undefined }); balao(k, 'saca?', [-1.9, 1.35, .6], { w: .7, h: .32 }); },
    },
    {
      trilho: 'Senhor prefeito', quando: 'Quando o gênero nomeia', onde: 'Gabinete', titulo: ['Aqui o leitor', 'conhece a rua'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: 'A Unicamp propõe com frequência cartas, falas e artigos com interlocutor definido. Ao prefeito, cite o bairro, a linha de ônibus, a escola, e termine com um pedido dentro da competência municipal. Repetir o que o destinatário já sabe soaria condescendente.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A carta', em: [-.55, 1.95, .5], nota: 'Traz nomes de ruas, e não teorias gerais. Pede algo possível.' }, { t: 'O prefeito', em: [1.5, 2, -.3], nota: 'Conhece a cidade e tem poder de decidir. Fale com ele.' }],
      cena: k => { k.mesa([1.4, 0, .3], 2, .85, { h: .54, papeis: 2 }); k.pessoa([1.4, 0, -.3], { ...eu(6), cor: '#2a3040', calca: '#2a3040', rot: -.4, esc: 1.65 }); k.pessoa([-.55, 0, .5], { ...eu(1), rot: 1.3, mao: 'livro', corMao: PAPEL }); k.pessoa([-1.3, 0, .6], { ...eu(0), rot: 1.3 }); tela(k, [-2.2, .9, -.7], 1.7, 1.2, w => w.em([0, .6, 0], () => { w.bloco('#e8e0c8', [0, -.55, -.004], [1.6, 1.1, .01]); for (let i = 0; i < 4; i++) w.bloco('#b8a888', [-.6 + i * .4, -.55, 0], [.05, 1.1, .01]); for (let i = 0; i < 3; i++) w.bloco('#b8a888', [0, -.35 + i * .33, .001], [1.6, .05, .01]); w.esfera(VERM, [.25, .12, .02], .08, [1, 1, .3], 2); }), { ouro: true }); k.estante([3, 0, -1.2], 1.2, 2, 0); },
    },
  ],
};

export const quaseLogica: Narrativa = {
  id: 'summary-redacao-argumentacao-quase-logica-e-efeito-de-verdade', nome: 'Argumentação Quase-Lógica', materia: 'redacao',
  fecho: 'Explicite a premissa, reconheça o limite e dê a cada elo a sua própria prova.',
  atos: [
    {
      trilho: 'O figurino', quando: 'Tratado da argumentação, 1958', onde: 'Lousa', titulo: ['Vestido', 'de matemática'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Educação é investimento, logo deve ter retorno.” Parece conta: premissa, igual, resultado. Argumentos quase-lógicos emprestam a aparência da lógica formal para parecer necessários. O efeito de verdade nasce daí. Mas, ao contrário do teorema, a premissa é sempre discutível.',
      gancho: 'E a ideia de tratar iguais como iguais?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Parece conta', em: [0, 2.7, -.5], nota: 'O “logo” faz a conclusão soar obrigatória.' }, { t: 'A premissa', em: [-2.3, 1.05, .5], nota: 'Educação é só investimento? Aqui se discute.' }],
      cena: k => { k.placa('educação', [-2, 1.4, -.6], { w: 1.6, h: .6, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('investimento', [0, 1.4, -.6], { w: 1.9, h: .6, fundo: OURO, tinta: PAPEL, pes: true }); k.placa('retorno', [2, 1.4, -.6], { w: 1.5, h: .6, fundo: VERDE, tinta: PAPEL, pes: true }); k.com('pintura', () => { for (const y of [1.62, 1.78]) k.bloco(VERM, [-1.09, y, -.55], [.17, .05, .04]); k.viga(VERM, [.98, 1.7, -.55], [1.2, 1.7, -.55], .025); }); k.pessoa([-2.4, 0, .4], { ...eu(0), cor: '#1c1c22', chapeu: 'cartola', rot: .6, braco: 'alto' }); k.pessoa([1, 0, .6], { ...eu(1), rot: -2.6 }); k.pessoa([1.8, 0, .5], { ...eu(6), rot: 2.7 }); },
    },
    {
      trilho: 'Regra de justiça', quando: 'Capital e zona rural', onde: 'Duas estradas', titulo: ['Casos iguais,', 'tratamento igual'], luz: 'dia', chao: 'lama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: '“Se o Estado garante transporte gratuito ao estudante da capital, deve garanti-lo ao da zona rural, cuja situação é a mesma: precisa chegar à escola.” Convence porque pede coerência. Seria contestado por uma diferença relevante, como custo ou distância. Dizer “iguais” já é escolher.',
      gancho: 'E a Finlândia, é igual ao Brasil?', camera: { ang: 4, alt: 16, dist: 12.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Capital', em: [-1.9, 2.15, .2], nota: 'O ônibus passa, a tarifa é zero, a aula começa.' }, { t: 'Zona rural', em: [2.2, 1.85, .5], nota: 'A mesma necessidade, e quilômetros de barro.' }],
      cena: k => { k.com('calcada', () => k.bloco('#4a4a4c', [-2, 0, .1], [3.4, .02, 1.3])); k.em([-2, .02, .05], () => onibus(k, OURO, .95)); k.pessoa([-.75, 0, .75], { ...eu(0), rot: -1.2, mao: 'livro' }); k.predio([-3.1, 0, -1.6], 2.2, { w: .9, cor: '#b8b0a4' }); k.pessoa([1.9, 0, .5], { ...eu(1), rot: 1.3, andando: true, mao: 'livro' }); k.pessoa([2.5, 0, .3], { ...eu(2), rot: 1.3, andando: true, esc: 1.15 }); k.casa([1.3, 0, -1.3], { esc: .7, parede: '#e0c8a0' }); k.cerca([.4, -.5], [3.4, -.7]); k.com('madeira', () => k.bloco('#c8b088', [-.05, 0, .2], [.05, .5, 1.6])); },
    },
    {
      trilho: 'A cópia', quando: 'Causalidade por analogia', onde: 'Duas salas', titulo: ['Deu certo lá.', 'Daria aqui?'], luz: 'inverno', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“A Finlândia reduziu a evasão com tutoria individual; o Brasil reduziria do mesmo modo.” Persuasivo, mas supõe o mesmo número de alunos por professor, a mesma formação docente e o mesmo financiamento. Conte as carteiras antes de copiar a solução.',
      gancho: 'E quando cada passo leva ao outro?', camera: { ang: 0, alt: 19, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Lá', em: [-2, 2.1, -.2], nota: 'Uma tutora para cada estudante que precisa.' }, { t: 'Aqui', em: [1.7, 2.35, -.7], nota: 'Outra proporção: a transposição não é automática.' }],
      cena: k => { k.com('madeira', () => k.bloco('#a8987a', [-.75, 0, 0], [.08, 1.1, 2.4])); carteira(k, -2.2, .2, eu(2)); k.pessoa([-1.45, 0, .2], { ...eu(1), rot: -1.3, mao: 'livro' }); k.pessoa([1.6, 0, -1.05], { ...eu(6), rot: 0, braco: 'alto' }); for (let f = 0; f < 4; f++) for (let i = 0; i < 5; i++) carteira(k, -.15 + i * .78, -.45 + f * .48, eu(i + f * 2)); },
    },
    {
      trilho: 'A corrente', quando: 'Transitividade', onde: 'Sala de imunização', titulo: ['A leva a B,', 'B leva a C'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“A desinformação reduz a confiança nas vacinas; menos confiança reduz a cobertura; logo, a desinformação reduz a cobertura.” Cada elo tem prova própria: a queda da cobertura de sarampo desde 2016 é registrada pelo Ministério da Saúde. A corrente não depende só da forma.',
      gancho: 'Que cuidado evita a falácia?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Elo com prova', em: [0, 1.75, .3], nota: 'Se um elo cede, a corrente inteira cai. Prove cada um.' }, { t: 'A conclusão', em: [2.3, 2, .2], nota: 'Só chega aqui se os dois passos aguentarem.' }],
      cena: k => { const t = ['desinformação', 'menos confiança', 'menos cobertura']; t.forEach((w, i) => { const x = -2.25 + i * 2.25; k.com('pedra', () => k.bloco('#c8c0b0', [x, 0, 0], [1.7, .35, .8])); k.placa(w, [x, .04, .42], { w: 1.6, h: .28, fundo: [VERM, OURO, AZUL][i], tinta: PAPEL }); }); k.com('metal', () => { for (const c of [-1.12, 1.12]) for (let i = 0; i < 5; i++) k.anel('#8a9298', [c - .5 + i * .25, .62 - Math.sin(i / 4 * Math.PI) * .12, 0], .13, .035, [i % 2 ? Math.PI / 2 : 0, 0, 0]); }); celular(k, [-2.25, .36, 0], .5, ['#d83a30', '#d83a30', '#d83a30', '#d83a30']); k.pessoa([0, .35, 0], { ...eu(1), rot: .2, esc: 1.35 }); k.com('metal', () => k.bloco('#e4e8ea', [2.25, .35, 0], [.8, .3, .4])); for (let i = 0; i < 2; i++) k.com('vidro', () => k.cilindro('#7ab0c0', [2.05 + i * .2, .65, 0], .05, .18, .05, 18)); k.pessoa([2.45, .35, -.3], { ...eu(2), ...jaleco, rot: -.3 }); },
    },
    {
      trilho: 'O mecanismo', quando: 'Portugal, 2001', onde: 'Posto de tratamento', titulo: ['Copiar a forma', 'e perder a rede'], luz: 'tarde', chao: 'pedra', fundo: 'casario', som: ['mar', 'multidao'],
      texto: '“Se a lei funcionou em Portugal, funcionará no Brasil.” Reescreva: a descriminalização do porte para uso pessoal, em 2001, veio com rede de tratamento; adotá-la sem essa rede repetiria a forma e perderia o mecanismo. A comparação ficou mais modesta e muito mais forte.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A lei', em: [-1.9, 2.35, 0], nota: 'O texto se copia numa tarde, em qualquer país.' }, { t: 'A rede', em: [1.7, 2.35, -.3], nota: 'Gente, lugar e cuidado: foi isto que funcionou.' }],
      cena: k => { folhao(k, [-1.9, .5, -.1], { w: 1.1, h: 1.4, linhas: 9 }); k.com('reboco', () => k.bloco('#e8e4d4', [1.7, 0, -.95], [3, 2, .5])); k.com('telha', () => k.bloco('#b8603c', [1.7, 2, -.9], [3.2, .12, .75])); porta(k, 1.1, -.68, { c: AZUL, aberta: true, w: .95, h: 1.4 }); k.caixilho([2.4, .55, -.68], .9, .8, { luz: true }); k.placa('tratamento', [1.7, 1.55, -.68], { w: 1.6, h: .3, fundo: VERDE, tinta: PAPEL }); k.pessoa([.9, 0, .3], { ...eu(1), ...jaleco, rot: .6, mao: 'livro' }); k.pessoa([1.6, 0, .4], { ...eu(0), rot: -.8 }); k.pessoa([2.4, 0, .3], { ...eu(6), rot: -.6 }); k.pessoa([-2.8, 0, .5], { ...eu(3), rot: 1 }); },
    },
  ],
};

export const interna: Narrativa = {
  id: 'summary-redacao-argumentacao-e-coerencia-interna', nome: 'Coerência Interna', materia: 'redacao',
  fecho: 'Tese numa linha, um tópico por parágrafo, e uma pergunta: a proposta ataca a causa que o texto apontou?',
  atos: [
    {
      trilho: 'O “portanto”', quando: 'Coesão e coerência', onde: 'Ponte sobre o rio', titulo: ['Conectivo', 'não faz ponte'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['mar', 'passaros'],
      texto: 'Coesão são as marcas que ligam frases; coerência é o sentido que essas ligações sustentam. Um texto pode ter conectivos em toda parte e continuar incoerente, se “portanto” liga uma premissa a uma conclusão que dela não decorre. A placa diz ponte. Falta a ponte.',
      gancho: 'Onde a contradição costuma morar?', camera: { ang: 0, alt: 17, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Premissa', em: [-2.3, 1.95, .2], nota: 'O que se afirmou de um lado da margem. Firme.' }, { t: 'Conclusão', em: [2.3, 1.95, .2], nota: 'O que se quer provar do outro lado do rio.' }],
      cena: k => { k.com('vidro', () => { for (let i = 0; i < 10; i++) k.cilindro('#5a9aa8', [Math.sin(i * .9) * .18, .004 + i * .0006, -1.8 + i * .42], 1.1, .012, 1.1, 38); }); k.com('madeira', () => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.bloco('#9a7048', [s * (1.55 - i * .24), .18, .25], [.21, .06, .9]); for (const s of [-1, 1]) for (const z of [-.18, .68]) { k.viga('#7a5236', [s * 1.6, 0, z], [s * 1.6, .7, z], .045); k.viga('#7a5236', [s * 1.6, .62, z], [s * .75, .62, z], .025); } }); k.placa('portanto', [0, 1.25, -.35], { w: 1.4, h: .45, fundo: OURO, tinta: PAPEL }); k.viga('#c8b088', [-1.6, 1.75, -.35], [1.6, 1.75, -.35], .012); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [s * 1.6, 0, -.35], [s * 1.6, 1.8, -.35], .045); }); k.pessoa([-1.35, .24, .25], { ...eu(0), rot: 1.4 }); k.pessoa([2.4, 0, .3], { ...eu(1), rot: -1.4, braco: 'alto' }); },
    },
    {
      trilho: 'A contradição', quando: 'Introdução e 3º parágrafo', onde: 'Biblioteca digital', titulo: ['Aberta aqui,', 'fechada ali'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'A introdução afirma que a tecnologia democratiza o acesso à informação. O terceiro parágrafo diz que ela apenas concentra poder, sem nenhuma articulação entre as duas ideias. Lidas separadas, as frases parecem razoáveis. O defeito só aparece quando se põem lado a lado.',
      gancho: 'E quando a conclusão troca de assunto?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Introdução', em: [-1.6, 2.65, -.3], nota: 'A porta está aberta para todo mundo entrar.' }, { t: '3º parágrafo', em: [1.6, 2.65, -.3], nota: 'A mesma porta, trancada, sem explicação. Qual das duas?' }],
      cena: k => { porta(k, -1.6, -.6, { c: VERDE, aberta: true, w: 1.3, h: 1.7 }); porta(k, 1.6, -.6, { c: VERDE, cadeado: true, w: 1.3, h: 1.7 }); k.placa('democratiza', [-1.6, 1.98, -.55], { w: 1.8, h: .4, fundo: AZUL, tinta: PAPEL }); k.placa('concentra', [1.6, 1.98, -.55], { w: 1.8, h: .4, fundo: VERM, tinta: PAPEL }); for (let i = 0; i < 3; i++) k.pessoa([-2.5 + i * .55, 0, .3 + (i % 2) * .3], { ...eu(i), rot: 2.8, andando: true, mao: i === 1 ? 'livro' : undefined }); for (let i = 0; i < 2; i++) k.pessoa([1.3 + i * .6, 0, .4], { ...eu(i + 3), rot: Math.PI }); },
    },
    {
      trilho: 'A solução errada', quando: 'Conclusão desconectada', onde: 'Rua sem saneamento', titulo: ['Falta cano,', 'chega cartaz'], luz: 'dia', chao: 'lama', fundo: 'bairro', som: ['vento'],
      texto: 'O desenvolvimento trata da falta de saneamento, e a proposta sugere campanhas de conscientização sobre higiene. O problema era infraestrutura; a solução ataca comportamento. Há ainda o círculo: “a leitura é importante porque ler tem grande importância”.',
      gancho: 'Dá para testar antes de escrever?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O problema', em: [-.6, 1.05, .9], nota: 'Esgoto a céu aberto: falta obra, e não aviso.' }, { t: 'A proposta', em: [2, 2.3, 0], nota: 'Manda lavar as mãos onde não há água. Não responde.' }],
      cena: k => { k.casa([-2.5, 0, -.9], { esc: .9, parede: '#b87a5a' }); k.casa([-.9, 0, -1.1], { esc: .85, parede: '#a89a80' }); k.com('vidro', () => { for (let i = 0; i < 17; i++) k.cilindro(i % 2 ? '#4a4a38' : '#54503a', [-3.4 + i * .42, .004 + i * .0005, .75 + Math.sin(i * .7) * .12], .3, .012, .3, 28); }); k.placa('lave as mãos', [2, 1.25, -.2], { w: 1.8, h: .55, fundo: '#e8f0f4', tinta: AZUL, pes: true }); k.pessoa([1.2, 0, .25], { ...eu(0), rot: -.8, braco: 'alto' }); k.pessoa([-1.8, 0, .2], { ...eu(1), rot: .9 }); k.pessoa([-1.2, 0, .3], { ...eu(2), rot: .9, esc: 1.1 }); k.com('metal', () => { k.viga('#8a9298', [2.9, 0, .5], [2.9, .5, .5], .035); k.viga('#8a9298', [2.9, .5, .5], [2.7, .5, .5], .03); }); },
    },
    {
      trilho: 'O teste', quando: 'No rascunho', onde: 'Mesa de estudo', titulo: ['Três perguntas', 'num varal'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Escreva a tese numa linha. Extraia o tópico de cada parágrafo e pergunte: isto é razão para a tese ser verdadeira? Leia a proposta: ela ataca a causa apontada? Se alguma resposta for não, o problema está no projeto, e não na redação das frases.',
      gancho: 'Como fica um plano que passa no teste?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Tese', em: [-1.9, 2.7, -.4], nota: 'Uma linha só: o que o texto inteiro sustenta.' }, { t: 'Proposta', em: [2, 2.7, -.4], nota: 'O último da corda responde aos do meio. Confira.' }],
      cena: k => { varal(k, ['tese', 'razão 1', 'razão 2', 'proposta'], -.5, 1.65, 1.35, [VERM, AZUL, OURO, VERDE]); k.mesa([0, 0, .5], 2, .8, { h: .5, papeis: 3 }); k.pessoa([-.3, 0, -.05], { ...eu(1), rot: 0, braco: 'baixo' }); k.pessoa([2.4, 0, .5], { ...eu(6), rot: -1.1 }); },
    },
    {
      trilho: 'O plano inteiro', quando: 'Estudo e renda', onde: 'Escola e trabalho', titulo: ['A mesma causa', 'do começo ao fim'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Tese: a permanência no ensino médio depende de conciliar estudo e renda. Tópicos: o trabalho precoce disputa o horário; o currículo distante reduz o sentido da escola. Proposta: bolsas condicionadas à frequência. Uma “campanha sobre a importância de estudar” quebraria o plano.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Horário', em: [-2.1, 2.05, .2], nota: 'O turno e a aula puxam a mesma pessoa. Ao mesmo tempo.' }, { t: 'Bolsa', em: [.4, 1.95, .5], nota: 'Tira um peso da balança para que ela fique.' }, { t: 'Escola', em: [2.2, 2.55, -.5], nota: 'Permanece quem consegue pagar para permanecer.' }],
      cena: k => { k.com('tijolo', () => { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) k.bloco('#b0603f', [-3.1 + i * .36 + (j % 2) * .17, j * .19, -.7], [.33, .17, .22]); }); k.sacos(3, [-2.9, .4], .25); k.pessoa([-1.9, 0, .1], { ...eu(6), chapeu: 'capacete', rot: 1.2 }); k.pessoa([.3, 0, .5], { ...eu(0), rot: 1.2, andando: true, mao: 'livro' }); k.moedas([-.4, 0, .65], 7, '#e8c040', .13); k.com('reboco', () => k.bloco('#e0cba8', [2.2, 0, -.95], [2.4, 2.1, .4])); porta(k, 2.2, -.72, { c: AZUL, aberta: true, w: 1.1, h: 1.45 }); k.placa('ESCOLA', [2.2, 1.65, -.72], { w: 1.3, h: .3, fundo: AZUL, tinta: PAPEL }); k.pessoa([1.35, 0, .2], { ...eu(1), rot: -1.2 }); },
    },
  ],
};

export const externa: Narrativa = {
  id: 'summary-redacao-argumentacao-e-coerencia-externa', nome: 'Coerência Externa', materia: 'redacao',
  fecho: 'Cite só o que sabe com segurança, no detalhe que domina. O inventado não soma: subtrai.',
  atos: [
    {
      trilho: 'O SUS de 1950', quando: 'Erro de data', onde: 'Posto de saúde', titulo: ['Tudo encaixa,', 'menos o mundo'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Um texto pode ser impecável por dentro, cada parágrafo decorrendo do anterior, e ainda assim afirmar que o SUS foi criado em 1950. Coerência externa é a compatibilidade com fatos, datas e leis que o leitor conhece. Um erro assim faz desconfiar de todo o resto.',
      gancho: 'E se eu não lembrar do número?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A data', em: [-1.7, 2.35, .1], nota: 'A Constituição de 1988 é que o previu. Trinta e oito anos depois.' }, { t: 'O leitor', em: [2.2, 1.95, .5], nota: 'Parou nesta linha e passou a duvidar das outras.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e4ece8', [.7, 0, -.95], [3, 2.1, .5])); k.placa('POSTO DE SAÚDE', [.7, 1.65, -.68], { w: 2.2, h: .32, fundo: AZUL, tinta: PAPEL }); porta(k, .7, -.68, { c: '#7ab0b8', aberta: true, w: 1, h: 1.45 }); for (const s of [-1, 1]) k.caixilho([.7 + s * 1.05, .6, -.68], .6, .7); k.placa('desde 1950', [-1.8, 1.2, 0], { w: 1.5, h: .5, fundo: OURO, tinta: PAPEL, pes: true }); k.com('pintura', () => k.viga(VERM, [-2.4, 1.3, .06], [-1.2, 1.62, .06], .035)); k.pessoa([2.2, 0, .5], { ...eu(6), rot: -1.3 }); k.pessoa([.1, 0, .3], { ...eu(1), rot: .4 }); },
    },
    {
      trilho: 'A medida certa', quando: 'Precisão de repertório', onde: 'Arquivo', titulo: ['Diga até onde', 'você sabe'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Lembra que a Lei Maria da Penha é de 2006? Cite o ano. Não lembra? Diga só o nome da lei. Sabe que a saúde é direito de todos, mas não o artigo, que é o 196? Descreva e omita. O detalhe inventado é a pior escolha: transforma um acerto em erro.',
      gancho: 'Vale também para porcentagem?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Sei o ano', em: [-1.9, 2.15, .1], nota: 'Lei Maria da Penha, de 2006: cite completo.' }, { t: 'Sei a lei', em: [0, 2.15, .1], nota: 'Só o nome da lei já é verdadeiro e já sustenta.' }, { t: 'Inventei', em: [1.9, 2.15, .1], nota: 'Um número errado derruba o que estava certo.' }],
      cena: k => { acervo(k, -1.6, 4); [['Maria da\nPenha, 2006', VERDE], ['Maria da\nPenha', AZUL], ['Maria da\nPenha, 1996', '#8a8078']].forEach(([t, c], i) => { const x = -1.9 + i * 1.9; k.com('madeira', () => k.bloco('#8a5f3c', [x, 0, -.1], [1.4, .6, .5])); k.placa(t, [x, .62, -.05], { w: 1.45, h: .75, fundo: c, tinta: PAPEL }); }); k.com('pintura', () => { k.viga(VERM, [1.3, .75, .02], [2.5, 1.25, .02], .04); k.viga(VERM, [2.5, .75, .02], [1.3, 1.25, .02], .04); }); k.pessoa([-.95, 0, .7], { ...eu(1), rot: 2.8, mao: 'livro' }); },
    },
    {
      trilho: 'O censo', quando: '2010 e 2022', onde: 'Praça', titulo: ['O número certo', 'ou a tendência'], luz: 'dia', chao: 'grama', fundo: 'metropole', som: ['passaros', 'multidao'],
      texto: 'Segundo o IBGE, a população com 65 anos ou mais passou de 7,4% em 2010 para 10,9% em 2022. Só escreva se tiver esses números. Sem eles, “o Censo de 2022 confirmou o envelhecimento acelerado da população” é verdadeiro e suficiente. Porcentagem irreal se percebe na hora.',
      gancho: 'E a proposta, precisa caber no mundo?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: '2010', em: [-1.7, 1.55, .1], nota: 'Neste ano, 7,4% da população tinha 65 anos ou mais.' }, { t: '2022', em: [1.6, 1.95, .1], nota: 'Subiu a 10,9%, pouco mais de uma década depois.' }],
      cena: k => { praca(k, -1.4); k.com('pedra', () => { k.bloco('#c8c0b0', [-1.7, 0, 0], [1.4, .37, .8]); k.bloco('#c8c0b0', [1.6, 0, 0], [1.4, .545, .8]); }); k.placa('7,4%', [-1.7, .03, .42], { w: .9, h: .3, fundo: AZUL, tinta: PAPEL }); k.placa('10,9%', [1.6, .1, .42], { w: 1, h: .32, fundo: VERM, tinta: PAPEL }); k.pessoa([-1.7, .37, 0], { ...eu(6), rot: 0 }); for (const s of [-1, 1]) k.pessoa([1.6 + s * .32, .545, 0], { ...eu(6), saia: s > 0 ? '#6a4a6a' : undefined, cabelo: s > 0 ? 'longo' : undefined, rot: -s * .3 }); k.pessoa([-.1, 0, .6], { ...eu(0), rot: 1, mao: 'livro' }); },
    },
    {
      trilho: 'O agente', quando: 'Lei 15.100, de 2025', onde: 'Escola', titulo: ['Quem pode', 'mandar aqui?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O MEC deve proibir celulares em todas as escolas particulares” esbarra no limite do ministério. “As secretarias estaduais devem regular o uso nas redes que administram” respeita a divisão de competências. Em 2025, uma lei restringiu os celulares nas escolas: a medida é viável com o agente certo.',
      gancho: 'E a promessa grandiosa?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A caixa', em: [-.4, 1.55, .6], nota: 'O celular fica guardado até o fim da aula.' }, { t: 'O agente', em: [-2.2, 2, .2], nota: 'Administra esta rede e pode baixar a regra.' }],
      cena: k => { quadro(k, 1.4, -1, 2.6, 4); k.com('madeira', () => { k.bloco('#b8864a', [-.4, 0, .4], [1.1, .5, .55]); }); for (let i = 0; i < 8; i++) celular(k, [-.8 + (i % 4) * .26, .45, .28 + Math.floor(i / 4) * .22], .2); k.pessoa([-2.2, 0, .2], { ...eu(6), cor: '#2f3a4a', rot: 1, mao: 'livro' }); k.pessoa([-1.35, 0, .5], { ...eu(0), rot: 1.2, braco: 'baixo' }); for (let i = 0; i < 6; i++) carteira(k, .75 + (i % 3) * .95, 0 + Math.floor(i / 3) * .75, eu(i)); },
    },
    {
      trilho: 'A escala', quando: 'Implausível e possível', onde: 'Refeitório nas férias', titulo: ['Um ano para tudo,', 'férias para começar'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O governo deve acabar com a fome em um ano” é implausível. “Ampliar a cobertura do Programa Nacional de Alimentação Escolar nas férias” tem agente, meio e efeito verificáveis. Quem propõe assim mostra que sabe como o problema é enfrentado de fato.',
      gancho: '', camera: { ang: 4, alt: 17, dist: 11.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'O calendário', em: [-2.4, 2.45, -.7], nota: 'Janeiro sem aula: é nesse mês que o prato some.' }, { t: 'O prato', em: [.6, 1.35, .8], nota: 'Menor que a promessa, e está servido na mesa.' }],
      cena: k => { k.placa('férias', [-2.4, 1.35, -.8], { w: 1.3, h: .5, fundo: OURO, tinta: PAPEL, pes: true }); for (const z of [-.3, .75]) k.mesa([.6, 0, z], 4, .5, { h: .42, papeis: 0 }); for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) { const x = -1.05 + i * .66, z = -.3 + f * 1.05; k.pessoa([x, 0, z - .38], { ...eu(i + f), rot: 0, esc: 1.1 }); k.com('liso', () => { k.cilindro('#f4f0e4', [x, .44, z], .13, .015, .15, 24); k.esfera('#d8a050', [x - .04, .47, z], .05, [1, .6, 1], 2); k.esfera('#7a3a2a', [x + .05, .465, z], .045, [1, .5, 1], 2); }); } k.pessoa([-1.9, 0, .4], { ...eu(1), chapeu: 'lenco', cor: '#f0f0ea', rot: 1 }); k.com('metal', () => { k.cilindro('#a8b0b4', [-2.6, 0, .4], .3, .42, .3, 30); k.anel('#8a9298', [-2.6, .42, .4], .3, .02); }); k.fumaca([-2.6, .5, .4], '#f0f0f0', .3, 5); },
    },
  ],
};

export const dados: Narrativa = {
  id: 'summary-redacao-recursos-argumentativos-dados-numericos-e-exemplos', nome: 'Dados e Exemplos', materia: 'redacao',
  fecho: 'Tópico, prova, interpretação. O dado dá a escala, o exemplo dá o mecanismo, e você diz o que revelam.',
  atos: [
    {
      trilho: 'A escala', quando: 'Censo de 2022', onde: 'Praça cheia', titulo: ['“Muitos”', 'vira 15,6%'], luz: 'dia', chao: 'pedra', fundo: 'metropole', som: ['multidao'],
      texto: '“Muitos idosos vivem sozinhos” é uma afirmação. “O Censo de 2022 contou cerca de 32 milhões de pessoas com 60 anos ou mais, 15,6% da população” é evidência: mostra o tamanho do problema. O dado transforma impressão em fato mensurável.',
      gancho: 'E se o número for sobre outra coisa?', camera: { ang: 0, alt: 19, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: '15,6%', em: [-1.9, 1.95, 0], nota: 'Cerca de 32 milhões de pessoas, no Censo de 2022.' }, { t: 'A população', em: [1.6, 1.95, 0], nota: 'Quase uma em cada seis tem 60 anos ou mais.' }],
      cena: k => { for (let i = 0; i < 32; i++) { const v = i % 8 < 1 || i === 17; k.pessoa([-3 + (i % 8) * .85 + (Math.floor(i / 8) % 2) * .3, 0, -.9 + Math.floor(i / 8) * .62], { ...eu(v ? 6 : i), cor: v ? VERM : '#8a949c', saia: v ? undefined : i % 2 ? '#7a848c' : undefined, rot: (i % 5 - 2) * .2, esc: 1.25 }); } },
    },
    {
      trilho: 'Fora do recorte', quando: 'Verdadeiro, e inútil', onde: 'Sala de prova', titulo: ['O número certo', 'no tema errado'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Num tema sobre evasão no ensino médio, a taxa de analfabetismo adulto pode ser verdadeira e não provar nada. O dado precisa ser verdadeiro, pertinente e interpretado. Um número errado, por sua vez, compromete tudo. Na dúvida, descreva a tendência sem número.',
      gancho: 'E quando não há número, há o quê?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O encaixe', em: [-1.4, 1.75, .2], nota: 'O tema pede uma peça sobre o ensino médio.' }, { t: 'A peça', em: [1.4, 2.05, .2], nota: 'Correta, bem feita e de outro quebra-cabeça.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#8a5f3c', [-1.4, 0, 0], [2.2, .5, 1.1]); k.bloco('#c99a64', [-1.4, .5, 0], [2.2, .05, 1.1]); }); k.com('liso', () => { k.bloco('#2a1a10', [-1.4, .552, 0], [.7, .006, .5]); k.cilindro('#2a1a10', [-1.05, .552, 0], .17, .007, .17, 24); }); k.vivo(() => k.com('pintura', () => { k.cilindro(AZUL, [0, 0, 0], .42, .14, .42, 34); k.bloco(PAPEL, [0, .14, 0], [.4, .01, .12]); }), (g, t) => { g.position.set(1.1, .95 + Math.sin(t) * .08, .2); g.rotation.x = .5; }); k.pessoa([1.9, 0, .1], { ...eu(0), rot: -1.2, braco: 'alto' }); k.pessoa([.2, 0, -.7], { ...eu(6), rot: -.2 }); },
    },
    {
      trilho: 'O exemplo', quando: 'Revolta da Vacina, 1904', onde: 'Rio de Janeiro', titulo: ['Um caso', 'que mostra como'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'fogo'],
      texto: '“Em 1904, a vacinação obrigatória, imposta sem explicação à população pobre do Rio de Janeiro, produziu resistência em vez de adesão.” O dado mostra quanto; o exemplo mostra como. O mecanismo, imposição sem comunicação, pode ser aplicado ao presente.',
      gancho: 'Um caso basta para dizer “sempre”?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A ordem', em: [-2.2, 2, .4], nota: 'Bate à porta com a seringa e sem conversa.' }, { t: 'A resistência', em: [1.6, 2, .3], nota: 'Não nasce da vacina: nasce da imposição. É o mecanismo.' }],
      cena: k => { k.rua(8, -1.5, { tipo: 'sobrado' }); k.pessoa([-2, 0, .4], { ...eu(0), pele: '#e0b08a', ...jaleco, barba: true, rot: 1.3, mao: 'mala' }); for (let i = 0; i < 2; i++) k.pessoa([-2.7 + i * .2, 0, -.1 + i * .9], { ...eu(i * 2), farda: true, cor: '#3a4a6a', calca: '#3a4a6a', chapeu: 'quepe', rot: 1.3 }); k.barricada([.9, 0, .3], 1.8); for (let i = 0; i < 5; i++) k.pessoa([1.1 + i * .5, 0, -.3 + (i % 2) * .5], { ...eu(i), chapeu: i % 2 ? 'boina' : 'lenco', rot: -1.4, braco: i % 2 ? 'alto' : undefined }); },
    },
    {
      trilho: 'O limite', quando: 'Um caso só', onde: 'Lagoa', titulo: ['Ilustra,', 'não prova'], luz: 'dia', chao: 'grama', fundo: 'floresta', limpo: [0, 0, 2.2, 1.2], som: ['mar', 'passaros'],
      texto: 'O exemplo torna plausível, mas não demonstra que sempre será assim. Ver um cisne branco não prova que todos são brancos. Para generalizar, acompanhe o caso de dado, de uma série de casos ou da explicação do mecanismo que o torna representativo.',
      gancho: 'Como o dado entra no parágrafo?', camera: { ang: 4, alt: 17, dist: 12, alvo: [0, .85, 0] },
      rotulos: [{ t: 'O que se viu', em: [-.8, 1.4, .1], nota: 'Um caso, verdadeiro e muito bem descrito.' }, { t: 'O que faltou ver', em: [1.4, 1.5, -.5], nota: 'O contraexemplo que a pressa deixou de fora.' }],
      cena: k => { k.com('vidro', () => { for (let i = 0; i < 6; i++) k.cilindro('#5a98a4', [-1.2 + i * .5, .004 + i * .0005, Math.sin(i) * .12], 1.15, .012, .9, 42); }); const cisne = (c: string, b: string, e: number) => k.em([0, 0, 0], () => k.com('pintura', () => { k.esfera(c, [0, .14, 0], .22, [1.5, .75, .9], 3); k.esfera(c, [-.24, .22, 0], .13, [1.4, .7, .6], 3); k.viga(c, [.24, .18, 0], [.34, .42, 0], .055, 12); k.viga(c, [.34, .42, 0], [.27, .6, 0], .045, 12); k.esfera(c, [.31, .64, 0], .075, [1.2, 1, 1], 3); k.viga(b, [.37, .63, 0], [.5, .6, 0], .03, 10, .008); }), 0, e); k.vivo(() => cisne('#f8f6f0', '#e08a2a', 1.3), (g, t) => g.position.set(-.8 + Math.sin(t * .3) * .3, .01, .25)); k.vivo(() => cisne('#22222a', '#c83a30', 1.1), (g, t) => g.position.set(1.3 + Math.sin(t * .25 + 2) * .25, .01, -.45)); k.pessoa([-2.8, 0, .5], { ...eu(1), rot: 1.2, braco: 'alto' }); k.moita([2.2, 0, .5], 1); k.moita([2.8, 0, .2], 1.2); },
    },
    {
      trilho: 'O encadeado', quando: 'Tópico, prova, interpretação', onde: 'Casa de família', titulo: ['O que o salto', 'quer dizer'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Tópico: o envelhecimento avança mais rápido que o sistema de cuidado. Prova: de 10,8% em 2010 para 15,6% em 2022 com 60 anos ou mais. Interpretação: famílias menores cuidarão de mais idosos, e isso torna urgente uma política pública que não dependa só da família.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A prova', em: [-2, 2.6, -.4], nota: 'Doze anos separam uma coluna da outra. Censo, IBGE.' }, { t: 'O que revela', em: [1.3, 1.95, .4], nota: 'Uma pessoa só para cuidar de quem sempre cuidou.' }],
      cena: k => { k.colunas(['#8aa0ac', VERM], [1.08, 1.56], [-2, -.4], .75); k.placa('10,8%', [-2.38, .02, .2], { w: .72, h: .26, fundo: AZUL, tinta: PAPEL }); k.placa('15,6%', [-1.62, .02, .2], { w: .72, h: .26, fundo: VERM, tinta: PAPEL }); for (const x of [.6, 2]) { k.cadeira([x, 0, .3], 0, 1.25); k.pessoa([x, .05, .33], { ...eu(6), saia: x > 1 ? '#6a4a6a' : undefined, cabelo: x > 1 ? 'longo' : undefined, sentada: true, rot: 0 }); } k.pessoa([1.3, 0, .4], { ...eu(1), rot: -.4, mao: 'saco', corMao: '#8ab0c0' }); k.estante([3, 0, -1.1], 1, 1.8, 0); },
    },
  ],
};

export const vozes: Narrativa = {
  id: 'summary-redacao-recursos-argumentativos-vozes-prestigiadas', nome: 'Vozes Prestigiadas', materia: 'redacao',
  fecho: 'A autoridade sustenta uma premissa. A conclusão continua sendo sua.',
  atos: [
    {
      trilho: 'A credencial', quando: 'Argumento de autoridade', onde: 'Conferência de saúde', titulo: ['A palavra', 'de quem estudou'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A Organização Mundial da Saúde afirma que a cobertura vacinal precisa passar de 95% para interromper a circulação do sarampo. O leitor aceita o número sem que você o demonstre: a credibilidade se transfere. A voz prestigiada economiza demonstração.',
      gancho: 'Serve qualquer pessoa famosa?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A voz', em: [-1.2, 2.45, -.2], nota: 'Reconhecida exatamente no assunto de que fala.' }, { t: 'O dado', em: [1.7, 2.65, -.6], nota: 'Aceito sem refazer a conta: economia de prova.' }],
      cena: k => { k.palanque([-1.2, 0, -.4], 1.7, '#c8d0d4', AZUL); k.pessoa([-1.2, .42, -.35], { ...eu(1), ...jaleco, rot: .1, braco: 'alto', esc: 1.65 }); k.placa('mais de 95%', [1.7, 1.45, -.7], { w: 2.3, h: .65, fundo: AZUL, tinta: PAPEL, pes: true }); for (let i = 0; i < 10; i++) k.pessoa([-2.6 + (i % 5) * 1.25 + Math.floor(i / 5) * .3, 0, .5 + Math.floor(i / 5) * .55], { ...eu(i), rot: Math.PI, esc: 1.25 }); },
    },
    {
      trilho: 'Fora do campo', quando: 'Apelo à autoridade', onde: 'Banco Central imaginário', titulo: ['O médico', 'e a moeda'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Um médico tem autoridade sobre epidemiologia, não necessariamente sobre política fiscal. Aceitar algo só porque alguém famoso disse é falácia: o apelo à autoridade. E atribuir a alguém o que essa pessoa não disse é erro factual. O campo da voz tem de ser o do argumento.',
      gancho: 'Como apresentar quem fala?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Fora de campo', em: [-1.1, 2.05, .2], nota: 'O jaleco impressiona, mas a pergunta era outra.' }, { t: 'O assunto', em: [1.6, 1.8, .2], nota: 'Imposto e gasto: quem estudou isto? Procure essa voz.' }],
      cena: k => { k.pessoa([-1.1, 0, .2], { ...eu(0), ...jaleco, rot: .8, braco: 'alto', esc: 1.7 }); k.mesa([1.6, 0, .2], 2.1, .9, { h: .52, papeis: 1 }); k.moedas([1, .54, .2], 12, '#e8c040', .12); k.moedas([1.6, .54, .1], 8, '#e8c040', .12); k.moedas([2.2, .54, .25], 5, '#e8c040', .12); k.pessoa([2.9, 0, -.2], { ...eu(6), rot: -1 }); balao(k, 'cortem impostos!', [-.6, 1.6, .2], { w: 1.6, h: .4 }); },
    },
    {
      trilho: 'A apresentação', quando: 'Três passos', onde: 'Sala de seminário', titulo: ['Quem é, o que diz,', 'o que muda'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Primeiro, o mínimo de contexto: “a socióloga Heleieth Saffioti, que estudou a violência de gênero no Brasil”. Segundo, a ideia, de preferência por paráfrase. Terceiro, como ela se aplica ao tema e sustenta a tese. O terceiro passo é que transforma citação em argumento.',
      gancho: 'Como fica num tema inteiro?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Quem é', em: [-2, 1.7, .3], nota: 'Só o contexto que justifica ouvi-la. Uma oração.' }, { t: 'O que muda', em: [2, 2.55, 0], nota: 'Sem este degrau, sobra uma informação solta.' }],
      cena: k => { ['voz', 'ideia', 'aplicação'].forEach((t, i) => { const x = -2 + i * 2, h = .3 + i * .35; k.com('madeira', () => k.bloco('#a8784a', [x, 0, 0], [1.95, h, 1.1])); k.placa(t, [x, .03, .58], { w: 1.3, h: .25 + (i ? .05 : 0), fundo: [ROXO, AZUL, VERDE][i], tinta: PAPEL }); }); k.pessoa([-2, .3, 0], { ...eu(1), rot: .2, mao: 'livro' }); k.livro([0, .7, .1], .24, AZUL); k.pessoa([2, 1, 0], { ...eu(0), rot: -.3, braco: 'alto' }); acervo(k, -1.7, 3); },
    },
    {
      trilho: 'O entregador', quando: 'Ricardo Antunes, 2018', onde: 'Esquina, dez da noite', titulo: ['Livre', 'para não desligar'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['chuva', 'maquinas'],
      texto: 'Em O privilégio da servidão, Ricardo Antunes descreve um trabalho intermitente e sem direitos, apresentado como autonomia. Aplicação: quem entrega por aplicativo escolhe o horário, mas precisa ficar conectado por longas jornadas para a renda mínima. A autonomia é mais aparente que real.',
      gancho: 'E a frase exata, vale citar?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O conceito', em: [2.3, 2.3, -.3], nota: 'Vem do livro: trabalho sem direitos, com outro nome.' }, { t: 'A aplicação', em: [-.9, 1.95, .4], nota: 'É sua: liga o conceito à esquina desta noite.' }],
      cena: k => { k.em([-1, 0, .3], () => k.pessoa([0, 0, 0], { ...eu(0), chapeu: 'capacete', rot: .4, mao: 'saco', corMao: '#d8492f', esc: 1.6 })); k.em([.3, 0, .3], () => k.com('metal', () => { for (const x of [-.45, .45]) k.anel('#1c1c1e', [x, .28, 0], .26, .03, [0, 0, 0]); k.viga('#2f7a9a', [-.45, .28, 0], [0, .32, 0], .025); k.viga('#2f7a9a', [0, .32, 0], [.35, .66, 0], .025); k.viga('#2f7a9a', [-.15, .64, 0], [.35, .64, 0], .025); k.viga('#2f7a9a', [0, .32, 0], [-.18, .72, 0], .025); k.viga('#2f7a9a', [.45, .28, 0], [.32, .8, 0], .025); k.bloco('#1c1c1e', [-.18, .71, 0], [.22, .05, .11]); k.viga('#1c1c1e', [.32, .8, -.14], [.32, .8, .14], .02); })); celular(k, [2.3, .1, -.4], 1.05, ['#f0b83a', '#f0b83a', '#f0b83a', '#f0b83a']); k.relogio([-2.6, 1.9, -.6], .34, 10); k.com('metal', () => k.viga('#3a4046', [-2.6, 0, -.65], [-2.6, 1.9, -.65], .035)); k.cair('chuva', 60, 5); k.foco = { em: [-.3, 2, 1.2], forca: 10, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'O mosaico', quando: 'Paráfrase e autoria', onde: 'Ateliê', titulo: ['Só cacos', 'de outras vozes'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'Paráfrase costuma ser mais segura: a memória de frases exatas falha, e explicar com suas palavras mostra que entendeu. Uma redação feita só de citações vira mosaico de vozes alheias, sem autoria. Uma por parágrafo, bem escolhida e bem aplicada, basta.',
      gancho: '', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Cacos', em: [-1.6, 2.65, -.3], nota: 'Muitas vozes, e nenhuma é a de quem assina.' }, { t: 'Uma peça', em: [1.7, 2.35, -.2], nota: 'Uma citação no meio do seu próprio desenho.' }],
      cena: k => { k.com('madeira', () => { for (const x of [-1.6, 1.7]) { for (const s of [-1, 1]) k.viga('#7a5236', [x + s * .7, 0, -.5], [x + s * .6, 2.1, -.45], .045); } }); k.com('liso', () => { k.bloco('#d8d0c0', [-1.6, .6, -.4], [1.9, 1.7, .05]); for (let i = 0; i < 56; i++) k.bloco([VERM, AZUL, OURO, VERDE, ROXO, '#c8b8a0'][(i * 5) % 6], [-2.42 + (i % 8) * .235, .68 + Math.floor(i / 8) * .23, -.365], [.19, .18, .02], [0, 0, k.sorte(-.25, .25)]); k.bloco(PAPEL, [1.7, .6, -.4], [1.8, 1.5, .05]); k.chapa('#8ab0c0', [[-.8, 0], [.8, 0], [.8, .5], [.3, .8], [-.2, .55], [-.8, .75]], [1.7, .68, -.37], 0, .02); k.esfera('#e8b850', [2.15, 1.75, -.36], .16, [1, 1, .15], 3); k.bloco(VERM, [1.35, .85, -.345], [.24, .24, .02], [0, 0, .1]); }); k.pessoa([-.1, 0, .4], { ...eu(1), rot: 2.4, braco: 'alto' }); for (let i = 0; i < 12; i++) k.bloco([VERM, AZUL, OURO, VERDE][i % 4], [-2.4 + k.sorte(0, 1.6), .01, .3 + k.sorte(0, .6)], [.16, .03, .14], [0, i, 0]); },
    },
  ],
};
