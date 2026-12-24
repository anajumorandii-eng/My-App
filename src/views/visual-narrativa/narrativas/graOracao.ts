import type { Narrativa } from '../tipos';
import { parede, tela } from '../pecasLet';
import { balao, elo, eu, frase, porta, praca } from '../pecasLing';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a';

export const funcoesNominais: Narrativa = {
  id: 'summary-gramatica-funcoes-sintaticas-nominais-e-vocativo', nome: 'Funções Nominais e Vocativo', materia: 'gramatica',
  fecho: 'Pergunte a quem o termo se prende e o que ele faz ali. A preposição sozinha não responde.',
  atos: [
    {
      trilho: 'As duas análises', quando: 'Do técnico, do material', onde: 'Laboratório', titulo: ['A análise do técnico,', 'do material'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“A análise do técnico”: ele fez a análise. “A análise do material”: o material foi analisado. Mesma preposição, relações opostas. Quem age é adjunto adnominal; quem sofre a ação do nome é complemento nominal. O “de” não decide: quem decide é a relação.',
      gancho: 'E “o medo do técnico”?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Quem analisa', em: [-1.7, 2.3, .2], nota: '“Do técnico”: agente. Adjunto adnominal. Ele faz.' }, { t: 'O analisado', em: [1.7, 2.3, .2], nota: '“Do material”: alvo da análise. Complemento nominal.' }],
      cena: k => { k.mesa([-1.7, 0, .5], 1.7, .8, { h: .55, papeis: 2 }); k.pessoa([-1.7, 0, 0], { ...eu(0), cor: '#f0f2f0', rot: 0, esc: 1.75 }); k.com('madeira', () => k.bloco('#d8d4c8', [1.7, 0, .3], [1.6, .55, .9])); k.em([1.62, .55, .3], () => { k.pedra('#8a7a5a', [0, .16, 0], .34); k.pedra('#7a8a6a', [.3, .08, .2], .16); }); k.com('metal', () => { k.bloco('#3a4046', [2.2, .55, .1], [.3, .06, .3]); k.viga('#3a4046', [2.28, .58, .05], [2.28, 1.45, .05], .035); k.viga('#3a4046', [2.28, 1.42, .05], [1.8, 1.55, .25], .045); k.viga('#c8ccd0', [1.8, 1.6, .25], [1.72, 1.25, .28], .06); }); k.luzinha('#fff0c0', [1.72, 1.22, .29], .05); k.com('vidro', () => { for (let i = 0; i < 3; i++) k.cilindro(['#6ac0b0', '#e0a848', '#c86a7a'][i], [-2.3 + i * .2, .57, .55], .055, .24, .055, 20); }); },
    },
    {
      trilho: 'O medo', quando: 'Leitura dupla', onde: 'Diante do painel elétrico', titulo: ['O medo', 'do técnico'], luz: 'noite', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: '“O medo do técnico”: ele sente medo? Ou alguém tem medo dele? A frase isolada não resolve, e a prova sabe disso. Já em “confiante na equipe”, não há dúvida: “na equipe” completa o adjetivo “confiante”. Complemento nominal também se liga a adjetivo e advérbio.',
      gancho: 'E quem está sendo chamado?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Ele sente', em: [-1.9, 2, .4], nota: 'Leitura 1: o técnico é quem tem medo. É o experienciador.' }, { t: 'Dele', em: [2, 2.75, .2], nota: 'Leitura 2: o técnico é quem causa o medo.' }],
      cena: k => { k.pessoa([-1.9, 0, .4], { ...eu(0), chapeu: 'capacete', braco: 'alto', rot: -.9 }); k.com('metal', () => { k.bloco('#4a545c', [-.5, 0, -.6], [1, 1.7, .4]); k.bloco('#20262c', [-.5, .25, -.39], [.8, 1.25, .02]); for (let i = 0; i < 6; i++) k.bloco('#7a868e', [-.72 + (i % 3) * .22, .5 + Math.floor(i / 3) * .5, -.37], [.13, .3, .04]); k.em([-1.02, .2, -.38], () => k.bloco('#5a666e', [-.38, 0, 0], [.8, 1.35, .04]), .9); }); for (let i = 0; i < 7; i++) k.vivo(() => k.luzinha(i % 2 ? '#ffd840' : '#fff4c0', [0, 0, 0], .035), (g, t) => { const f = (t * .9 + i / 7) % 1; g.position.set(-.5 + Math.cos(i * 2.3) * f * .8, 1.1 + Math.sin(i * 1.7) * .2 + f * .35 - f * f * 1.1, -.3 + f * .5); }); k.pessoa([2, 0, .1], { ...eu(0), chapeu: 'capacete', esc: 2.5, rot: -.7 }); for (let i = 0; i < 2; i++) k.pessoa([.8 + i * .45, 0, .85], { ...eu(i + 1), esc: 1.15, braco: 'alto', rot: 1.2 }); k.foco = { em: [-1.2, 2.4, 1.6], forca: 12, cor: '#ffd8a0' }; k.caixas(3, [-3, -.9], .5); },
    },
    {
      trilho: 'O chamado', quando: 'Aposto e vocativo', onde: 'Escritório', titulo: ['Lia, a coordenadora;', 'Lia, venha cá'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Lia, coordenadora do projeto, chegou”: o trecho entre vírgulas explica quem é Lia. Aposto. “Lia, revise o projeto”: agora estou chamando Lia. Vocativo, que não faz parte nem do sujeito nem do predicado. As vírgulas aparecem nos dois; o papel é outro.',
      gancho: 'O aposto sempre leva vírgula?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Aposto', em: [-1.9, 2.55, .3], nota: 'Retoma o nome e diz quem é: um crachá na frase.' }, { t: 'Vocativo', em: [1.3, 2.75, .3], nota: 'Interpela: marca com quem se está falando.' }],
      cena: k => { porta(k, -2.8, -.8, { c: AZUL, aberta: true }); k.pessoa([-1.9, 0, .3], { ...eu(1), rot: .2, esc: 1.8 }); k.placa('Lia\ncoordenadora', [-1.1, .75, .3], { w: 1.05, h: .55, fundo: '#fffaf0', tinta: AZUL, pes: true }); k.pessoa([.8, 0, .4], { ...eu(0), braco: 'alto', rot: 1.2, esc: 1.7 }); balao(k, 'Lia, revise o projeto', [1.3, 1.7, .4], { w: 2.1 }); k.pessoa([2.7, 0, .3], { ...eu(1), rot: -1.1, esc: 1.7 }); },
    },
    {
      trilho: 'O aposto', quando: 'Enumera e especifica', onde: 'Beira do rio', titulo: ['Três itens:', 'lápis, régua, borracha'], luz: 'dia', chao: 'grama', fundo: 'floresta', som: ['passaros', 'mar'],
      texto: 'Em “três itens: lápis, régua e borracha”, a lista é aposto enumerativo, aberto por dois-pontos. Em “o rio Amazonas”, “Amazonas” especifica qual rio, e não leva vírgula nenhuma. Aposto é relação de identidade, não sinal de pontuação.',
      gancho: 'E o adjetivo que julga o objeto?', camera: { ang: 4, alt: 17, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Enumerativo', em: [-1.7, 1.9, .5], nota: 'Abre o pacote “três itens” e mostra um por um.' }, { t: 'Especificativo', em: [1.9, 2.4, -.1], nota: '“Amazonas” individualiza “rio”, sem pausa.' }],
      cena: k => { k.mesa([-1.7, 0, .5], 2.2, .8, { h: .55, papeis: 0 }); k.com('pintura', () => { k.viga('#e8b030', [-2.55, .62, .7], [-2, .62, .35], .045); k.viga('#e8d0a8', [-2, .62, .35], [-1.93, .62, .305], .03); k.bloco('#f0e090', [-1.4, .57, .45], [.75, .025, .16]); k.bloco('#e07a8a', [-.88, .57, .62], [.24, .12, .15]); k.bloco('#4a7aa8', [-1, .57, .62], [.12, .122, .152]); }); for (let i = 0; i < 9; i++) k.bloco('#4a4030', [-1.72 + i * .08, .597, .4], [.008, .003, i % 2 ? .04 : .07]); k.com('vidro', () => { for (let i = 0; i < 6; i++) k.cilindro('#5a9a9a', [1 + i * .5, .004 + i * .001, -1 + i * .32 + Math.sin(i * 1.3) * .15], .5, .012, .5, 34); }); k.em([2.1, .06, -.1], () => k.canoa(.7), 0); k.placa('Rio Amazonas', [1.2, .9, -1], { w: 1.8, h: .42, fundo: VERDE, tinta: '#fffaf0', pes: true }); k.pessoa([-3, 0, .5], { ...eu(1), rot: 1 }); k.pessoa([.5, 0, .7], { ...eu(0), chapeu: 'palha', rot: 1.4 }); },
    },
    {
      trilho: 'O juízo', quando: 'Predicativo do objeto', onde: 'Sala de reunião', titulo: ['Consideraram', 'Lia competente'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Consideraram Lia competente.” “Competente” não descreve uma Lia entre outras: é o que concluíram sobre ela. Predicativo do objeto. Roteiro: a que termo se prende? Agente, alvo, explicação, chamado ou juízo? Cada resposta já traz o nome da função.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O objeto', em: [0, 2.85, -.2], nota: '“Lia”: quem foi avaliada pelos demais. Objeto direto.' }, { t: 'O predicativo', em: [2, 2.85, -.2], nota: '“Competente”: atribuído a Lia pelo verbo.' }],
      cena: k => { const x = frase(k, [['consideraram', VERM], ['Lia', AZUL], ['competente', VERDE]], [0, 1.65, -.6], { h: .4 }); elo(k, [x[2], 2.12, -.5], [x[1], 2.12, -.5], '#3fa08a', .35); k.com('marmore', () => k.cilindro('#e8e4d8', [0, 0, .1], .5, .2, .5, 36)); k.pessoa([0, .2, .1], { ...eu(1), rot: 0, esc: 1.65 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.pessoa([s * (1.2 + i * .65), 0, .4 + i * .12], { ...eu(i * 2 + (s > 0 ? 1 : 0)), braco: i % 2 ? undefined : 'alto', esc: 1.45, rot: -s * 1.2 }); },
    },
  ],
};

export const sujeito: Narrativa = {
  id: 'summary-gramatica-tipos-de-sujeito', nome: 'Tipos de Sujeito', materia: 'gramatica',
  fecho: 'Primeiro o sentido do verbo; depois, a concordância. O sujeito aparece, se esconde, ou não existe.',
  atos: [
    {
      trilho: 'As encomendas', quando: 'Simples e composto', onde: 'Portão de casa', titulo: ['Chegaram', 'as encomendas'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: '“Chegaram as encomendas.” O sujeito vem depois, e o plural o denuncia. Um núcleo: simples. “A carta e o pacote chegaram”: dois núcleos, composto. Sujeito não precisa ser gente nem fazer nada: em “As encomendas foram conferidas”, ele recebe a ação.',
      gancho: 'E quando ele não está escrito?', camera: { ang: -5, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Um núcleo', em: [.2, 1.9, .5], nota: '“Encomendas”: muitas caixas, mas um só núcleo.' }, { t: 'Dois núcleos', em: [2.3, 1.7, .5], nota: '“A carta e o pacote”: é o sujeito composto.' }],
      cena: k => { k.casa([-2, 0, -1], { esc: 2 }); k.caixas(6, [.2, .5], .8); k.pessoa([-1, 0, .5], { ...eu(1), rot: 1.2, braco: 'alto' }); k.pessoa([1.2, 0, .5], { ...eu(3), chapeu: 'boina', cor: '#c8a040', mao: 'saco', rot: -1.2 }); k.com('madeira', () => { k.cilindro('#6a4a30', [2.35, 0, .4], .05, .7, .05, 14); k.bloco('#a87a50', [2.35, .7, .4], [1.1, .06, .5]); }); k.bloco('#fffaf0', [2.1, .765, .4], [.36, .015, .24]); k.esfera('#a82a3a', [2.1, .79, .4], .035, [1, .4, 1], 2); k.com('madeira', () => k.bloco('#c89a60', [2.6, .76, .4], [.32, .26, .3])); k.bloco('#7a5030', [2.6, .765, .4], [.05, .262, .305]); },
    },
    {
      trilho: 'O oculto', quando: '“Conferimos”', onde: 'Depósito', titulo: ['Conferimos', 'os volumes'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Conferimos os volumes.” Quem? Nós. Ninguém escreveu, mas a terminação “-mos” entrega. É sujeito determinado, só que oculto, ou elíptico. Oculto não é o mesmo que indeterminado: aqui dá para recuperar com toda a certeza quem é.',
      gancho: 'E quando ninguém sabe?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: '-mos', em: [.1, 2.75, -.2], nota: 'A desinência é a pista: primeira pessoa do plural.' }, { t: 'Nós', em: [-2.5, 1.5, .5], nota: 'Fora da frase, mas recuperado sem dúvida.' }],
      cena: k => { frase(k, [['conferi', VERM], ['mos', OURO], 'os volumes'], [0, 1.75, -.7], { h: .4 }); for (let i = 0; i < 3; i++) k.pessoa([-2.6 + i * .7, 0, .4 + (i % 2) * .15], { ...eu(i), chapeu: 'capacete', mao: i === 1 ? 'livro' : undefined, braco: i === 2 ? 'alto' : undefined, rot: 1 }); for (let i = 0; i < 6; i++) { const X = .6 + (i % 3) * .75, Y = Math.floor(i / 3) * .56; k.com('madeira', () => k.bloco('#c89a60', [X, Y, .2], [.66, .54, .55])); k.viga(VERDE, [X - .1, Y + .28, .49], [X - .02, Y + .18, .49], .022); k.viga(VERDE, [X - .02, Y + .18, .49], [X + .15, Y + .4, .49], .022); } },
    },
    {
      trilho: 'A batida', quando: 'Indeterminado', onde: 'Casa à noite', titulo: ['Bateram', 'à porta'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Bateram à porta.” Alguém bateu, mas quem? A terceira pessoa do plural, sem ninguém citado antes, indetermina. Se o texto dissesse “Os vizinhos chegaram. Bateram à porta”, o sujeito seria oculto: os vizinhos. O contexto é que resolve.',
      gancho: 'E o “se” de “precisa-se”?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Quem?', em: [1.6, 2.75, -.5], nota: 'O sujeito existe, só não foi identificado. Atrás da porta.' }, { t: 'A dúvida', em: [-1.6, 2.6, .4], nota: 'Sem citação anterior, não há como recuperar.' }],
      cena: k => { parede(k, -1, 6.6, '#a89478', 2.5); porta(k, 1.6, -.85, { c: '#5a3a2a', w: 1.1 }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) k.vivo(() => k.anel('#ffe0a0', [0, 0, 0], .2 + i * .14, .016, [0, 0, s > 0 ? -.5 : Math.PI - .5], 1), (g, t) => { g.position.set(1.6, 1.2, -.7); g.scale.setScalar(Math.sin(t * 3) > 0 ? 1 : .01); }); k.pessoa([-1.6, 0, .4], { ...eu(1), rot: 1.1, esc: 1.7 }); balao(k, 'Quem será?', [-1.4, 1.65, .4], { pensa: true }); k.mesa([-2.9, 0, 0], .7, .6, { h: .5, papeis: 0 }); k.velas(2, [-2.9, .52, 0], .07); k.foco = { em: [.6, 2.3, 1.4], forca: 13, cor: '#ffc890' }; },
    },
    {
      trilho: 'Os técnicos', quando: 'Precisa-se, contratam-se', onde: 'Rua das placas', titulo: ['Precisa-se de,', 'contratam-se'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Precisa-se de técnicos”: “de técnicos” é complemento, o “se” indetermina o sujeito, e o verbo fica no singular. “Contratam-se técnicos”: técnicos são contratados. Aí eles são o sujeito paciente e o verbo vai ao plural. O “se” é o mesmo; o verbo é que muda tudo.',
      gancho: 'E se não houver sujeito mesmo?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Indeterminado', em: [-1.8, 2.7, .1], nota: 'Preposição “de”: “técnicos” não pode ser sujeito.' }, { t: 'Paciente', em: [1.8, 2.7, .1], nota: '“Técnicos são contratados”: sujeito simples.' }],
      cena: k => { k.placa('Precisa-se\nde técnicos', [-1.8, 1.15, -.2], { w: 1.9, h: .9, fundo: '#fff8e4', tinta: OURO, pes: true }); k.placa('Contratam-se\ntécnicos', [1.8, 1.15, -.2], { w: 1.9, h: .9, fundo: '#fff8e4', tinta: AZUL, pes: true }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.pessoa([s * 1.8 - .7 + i * .7, 0, .55 + (i % 2) * .2], { ...eu(i + (s > 0 ? 3 : 0)), chapeu: 'capacete', mao: i === 1 ? 'martelo' : i === 2 ? 'mala' : undefined, rot: i === 1 ? 0 : (1 - i) * .6, esc: 1.4 }); k.poste([0, 0, -.9], 2.4); },
    },
    {
      trilho: 'Sem sujeito', quando: 'Havia, faz, choveu', onde: 'Depósito e temporal', titulo: ['Havia caixas,', 'choveu ontem'], luz: 'inverno', chao: 'cidade', fundo: 'bairro', som: ['chuva'],
      texto: '“Havia caixas no depósito”: haver, no sentido de existir, não tem sujeito. “Faz três meses” e “Choveu ontem” também não. Mas “Choveram reclamações” tem: usado em sentido figurado, o verbo ganha sujeito. E as horas são especiais: “É uma hora”, “São duas horas”.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Choveu', em: [-1.9, 2.4, .2], nota: 'Fenômeno da natureza: ninguém faz a ação.' }, { t: 'Havia', em: [1.8, 2.5, .1], nota: '“Caixas” é complemento: o verbo fica no singular.' }],
      cena: k => { k.cair('chuva', 280, 5); k.com('vidro', () => { k.cilindro('#7a98a8', [-1.9, .004, .7], .7, .012, .7, 40); k.cilindro('#7a98a8', [-2.9, .004, .2], .4, .012, .4, 36); }); k.pessoa([-1.9, 0, .1], { ...eu(0), chapeu: 'capuz', cor: '#c8a040', andando: true, rot: 1.2 }); k.com('madeira', () => { for (const x of [.6, 3]) for (const z of [-.8, .7]) k.viga('#6a4a30', [x, 0, z], [x, 1.75, z], .05); }); k.telhado('#a85a40', [1.8, 1.75, -.05], 2.8, .5, 1.9); k.caixas(6, [1.8, 0], .9); k.poste([-.3, 0, -.6], 2.3); },
    },
  ],
};

export const vozes: Narrativa = {
  id: 'summary-gramatica-vozes-verbais', nome: 'Vozes Verbais', materia: 'gramatica',
  fecho: 'Siga três pistas: quem age, quem sofre a ação e qual dos dois ocupa o lugar de sujeito.',
  atos: [
    {
      trilho: 'A oficina', quando: 'Voz ativa', onde: 'Ateliê de restauro', titulo: ['A oficina', 'restaurou o painel'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“A oficina restaurou o painel.” Quem age está no lugar de sujeito: voz ativa. Mas cuidado com o atalho. “Lia recebeu uma notícia” também é ativa, e Lia não fez nada. Voz é organização da frase; agir ou sofrer é sentido.',
      gancho: 'E se o painel vier primeiro?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O agente', em: [-1.2, 2, .5], nota: '“A oficina”: sujeito que pratica a ação. Voz ativa.' }, { t: 'O objeto', em: [1, 2.95, -.4], nota: '“O painel”: recebe a ação, depois do verbo.' }],
      cena: k => { tela(k, [1, .75, -.6], 2.6, 1.7, q => { q.bloco('#d8c49a', [0, 0, 0], [2.6, 1.7, .006]); for (let i = 0; i < 24; i++) { const X = -1.1 + (i % 6) * .44, Y = .14 + Math.floor(i / 6) * .4; q.bloco(i % 6 > 3 && i > 11 ? '#b8ac90' : [AZUL, VERM, OURO, VERDE][(i * 3 + Math.floor(i / 6)) % 4], [X, Y, .012], [.4, .36, .015]); } }); k.com('madeira', () => { for (const x of [-.1, 2.1]) k.viga('#6a4a30', [x, 0, -.4], [x, .8, -.6], .05); }); k.pessoa([-.7, 0, .3], { ...eu(1), braco: 'alto', rot: 2.2, esc: 1.7 }); k.pessoa([1.9, 0, .4], { ...eu(0), chapeu: 'boina', braco: 'alto', rot: 3.6, esc: 1.7 }); k.mesa([-2.3, 0, .4], 1.3, .7, { h: .5, papeis: 0 }); for (let i = 0; i < 4; i++) { k.com('metal', () => k.cilindro('#c8ccd0', [-2.75 + i * .3, .52, .4], .1, .16, .1, 24)); k.cilindro([AZUL, VERM, OURO, VERDE][i], [-2.75 + i * .3, .67, .4], .085, .02, .085, 24); } },
    },
    {
      trilho: 'O painel', quando: 'Passiva analítica', onde: 'Inauguração', titulo: ['O painel', 'foi restaurado'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: '“O painel foi restaurado pela oficina.” O painel subiu ao palco: agora é sujeito, e paciente. O verbo ser guarda o tempo; o particípio concorda, como em “as portas foram restauradas”. O “pela oficina”, agente da passiva, pode até sair de cena.',
      gancho: 'E a versão com “se”?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Sujeito paciente', em: [.1, 2.9, -.5], nota: 'O painel ocupa o começo e o centro da frase.' }, { t: 'O agente', em: [-2.6, 1.95, .4], nota: '“Pela oficina”: opcional, fica de lado. Pode sumir.' }],
      cena: k => { k.com('marmore', () => k.bloco('#e8e0cc', [0, 0, -.5], [3.4, .3, .8])); tela(k, [0, .3, -.5], 2.8, 1.8, q => { q.bloco('#e8d4a4', [0, 0, 0], [2.8, 1.8, .006]); for (let i = 0; i < 24; i++) q.bloco([AZUL, VERM, OURO, VERDE][(i * 3 + Math.floor(i / 6)) % 4], [-1.17 + (i % 6) * .47, .16 + Math.floor(i / 6) * .42, .012], [.43, .38, .015]); }, { ouro: true }); for (let i = 0; i < 5; i++) k.pessoa([-1.2 + i * .6, 0, .75 + (i % 2) * .15], { ...eu(i), esc: 1.25, braco: i % 2 ? 'alto' : undefined, rot: Math.PI }); k.pessoa([-2.6, 0, .4], { ...eu(0), chapeu: 'boina', rot: 1 }); k.pessoa([-3.1, 0, .1], { ...eu(1), rot: 1 }); for (const x of [2.2, 2.9]) k.jarro([x, 0, -.4], 1.3, '#b8704a'); },
    },
    {
      trilho: 'A sintética', quando: 'Restauram-se painéis', onde: 'Fachada da oficina', titulo: ['Restauram-se', 'painéis'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: '“Restauram-se painéis”: painéis são restaurados. O “se” apassiva, e o verbo concorda com o sujeito paciente. Já “Precisa-se de técnicos” não é passiva: há preposição, e “técnicos são precisados” não existe. O teste da paráfrase separa os dois.',
      gancho: 'E quando age sobre si?', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Plural', em: [-1, 2.7, -.4], nota: '“Restauram” concorda com “painéis”, o sujeito.' }, { t: 'A paráfrase', em: [2.2, 2.2, .3], nota: '“Painéis são restaurados”: o teste funciona.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e0c8a0', [-1, 0, -1], [3.6, 2.5, .5])); k.placa('Restauram-se\npainéis', [-1, 1.5, -.7], { w: 2.4, h: .8, fundo: VERM, tinta: '#fffaf0' }); porta(k, -2.1, -.72, { c: AZUL, aberta: true, w: .85, h: 1.35 }); k.janela([-.3, .5, -.72], .9, .8, 0, '#f0d8a0'); for (let i = 0; i < 3; i++) k.em([1.4 + i * .75, 0, -.2 + (i % 2) * .4], () => { k.com('madeira', () => k.bloco('#6a4630', [0, 0, 0], [.65, 1.15, .06], [-.12, 0, 0])); k.em([0, 0, .05], () => { for (let j = 0; j < 6; j++) k.bloco([AZUL, VERM, OURO, VERDE][(j + i) % 4], [-.13 + (j % 2) * .26, .15 + Math.floor(j / 2) * .31, .03 - Math.floor(j / 2) * .035], [.23, .28, .02], [-.12, 0, 0]); }); }); k.pessoa([.5, 0, .7], { ...eu(0), chapeu: 'boina', rot: 1.2, braco: 'alto' }); k.pessoa([-1.5, 0, .7], { ...eu(1), rot: 2.8, mao: 'mala' }); },
    },
    {
      trilho: 'O espelho', quando: 'Reflexiva', onde: 'Quarto', titulo: ['Lia', 'se penteou'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['passaros'],
      texto: '“Lia se penteou.” Quem penteia e quem é penteada são a mesma pessoa: voz reflexiva. Mais um “se”, e um terceiro valor. Teste com “a si mesma”: Lia penteou a si mesma. Funcionou. Em “restauram-se painéis”, os painéis não restauram a si mesmos.',
      gancho: 'E por que escolher a passiva?', camera: { ang: 4, alt: 15, dist: 11.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Agente', em: [-1, 2.2, .4], nota: 'Lia passa o pente: pratica a ação. É o sujeito.' }, { t: 'Paciente', em: [1, 2.6, -.4], nota: 'Lia é penteada: a mesma pessoa, vista no espelho.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#7a4a30', [.7, 0, -.4], [2, .7, .55]); for (let i = 0; i < 3; i++) k.bloco('#94603e', [.05 + i * .65, .1, -.11], [.58, .5, .03]); }); k.com('metal', () => { for (let i = 0; i < 3; i++) k.esfera('#d0a848', [.05 + i * .65, .36, -.08], .035, [1, 1, 1], 2); k.anel('#d0a848', [.7, 1.45, -.5], .7, .06, [0, 0, 0]); }); k.com('vidro', () => k.cilindro('#c8dce4', [.7, 1.45, -.55], .67, .03, .67, 48, [Math.PI / 2, 0, 0])); k.em([.7, .9, -.42], () => k.pessoa([0, 0, 0], { ...eu(1), esc: 1.2, braco: 'alto', rot: -.3 }), 0, 1.3); k.pessoa([-.8, 0, .5], { ...eu(1), braco: 'alto', rot: 2, esc: 1.75 }); k.jarro([1.45, .7, -.35], .6, '#6a8aa8'); k.com('pano', () => k.cilindro('#c88a8a', [-2.5, 0, .1], .35, .4, .35, 30)); },
    },
    {
      trilho: 'O aviso', quando: 'Efeito de sentido', onde: 'Sala de servidores', titulo: ['Os arquivos', 'foram apagados'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: '“Os arquivos foram apagados durante a manutenção.” Por quem? O aviso não diz. Pode ser foco nos arquivos, desconhecimento ou jeito de não apontar culpa. Só a forma não prova intenção de esconder. Compare com “A equipe apagou os arquivos”: o agente aparece logo.',
      gancho: '', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O aviso', em: [-1.5, 2.85, -.3], nota: 'Arquivos no centro; quem apagou ficou de fora.' }, { t: 'A equipe', em: [2.3, 2.1, .4], nota: 'Agente omitido: o contexto pode trazê-lo de volta.' }],
      cena: k => { k.placa('Os arquivos\nforam apagados', [-1.5, 1.45, -.5], { w: 2.4, h: .95, fundo: '#22324a', tinta: '#f4ecd0', pes: true }); for (let i = 0; i < 3; i++) { const X = .6 + i * .85; k.com('metal', () => k.bloco('#2a3038', [X, 0, -.8], [.75, 1.9, .5])); for (let j = 0; j < 7; j++) { k.bloco('#3f4852', [X, .15 + j * .24, -.54], [.64, .17, .02]); k.vivo(() => k.luzinha(j % 3 ? '#5adc8a' : '#e0604a', [0, 0, 0], .02), (g, t) => { g.position.set(X + .25, .23 + j * .24, -.51); g.scale.setScalar(Math.sin(t * 3 + i * 2 + j) > -.3 ? 1 : .01); }); } } k.pessoa([2, 0, .4], { ...eu(0), rot: 2.4 }); k.pessoa([2.7, 0, .5], { ...eu(1), mao: 'livro', rot: -2.6 }); k.pessoa([-1.2, 0, .6], { ...eu(3), rot: 3.3, braco: 'alto' }); k.foco = { em: [-.2, 2.6, 1.6], forca: 12, cor: '#c8dcf4' }; },
    },
  ],
};

export const substantivas: Narrativa = {
  id: 'summary-gramatica-oracoes-substantivas', nome: 'Orações Substantivas', materia: 'gramatica',
  fecho: 'Troque a oração por “isso”. O lugar em que o “isso” cair é o nome da classificação.',
  atos: [
    {
      trilho: 'O “isso”', quando: 'A oração vira nome', onde: 'Sala de espera', titulo: ['Espero uma resposta,', 'espero isso'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Espero uma resposta.” “Espero que a equipe responda.” Nos dois, o verbo recebe um objeto; no segundo, uma oração inteira faz esse serviço. Troque por “isso”: “Espero isso”. Coube? É substantiva: a oração ocupa um lugar que é de substantivo.',
      gancho: 'E em que lugares ela cabe?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O verbo', em: [-2, 2.5, -.2], nota: '“Espero” pede algo: abre uma vaga à direita.' }, { t: 'A vaga', em: [1, 2.5, -.2], nota: 'Cabe um nome, um “isso” ou uma oração inteira.' }],
      cena: k => { frase(k, [['Espero', VERM]], [-2, 1.7, -.5], { h: .42 }); k.vivo(() => k.placa('que a equipe responda', [0, 0, 0], { w: 3, h: .42, fundo: AZUL, tinta: '#fffaf0' }), (g, t) => { g.position.set(1, 1.75, -.5); g.scale.setScalar(Math.sin(t * .8) > 0 ? 1 : .001); }); k.vivo(() => k.placa('isso', [0, 0, 0], { w: 1.1, h: .42, fundo: OURO, tinta: '#fffaf0' }), (g, t) => { g.position.set(1, 1.75, -.5); g.scale.setScalar(Math.sin(t * .8) > 0 ? .001 : 1); }); k.com('metal', () => { k.viga('#8a9298', [-.6, 1.66, -.5], [2.6, 1.66, -.5], .025); for (const x of [-.6, 2.6]) k.viga('#8a9298', [x, 0, -.5], [x, 1.66, -.5], .025); }); for (let i = 0; i < 4; i++) k.cadeira([-.9 + i * .75, 0, .2], 0, 1.1); k.pessoa([-2, 0, .5], { ...eu(1), rot: .8 }); k.pessoa([1.5, 0, .75], { ...eu(0), mao: 'livro', rot: -1.1 }); k.relogio([2.9, 2.2, -1.2], .33, 3); },
    },
    {
      trilho: 'Sujeito e objeto', quando: 'Isso convém, desejo isso', onde: 'Estação de trem', titulo: ['É provável que', 'o trem atrase'], luz: 'inverno', chao: 'cidade', fundo: 'metropole', som: ['trem'],
      texto: '“É provável que o trem atrase”: isso é provável. O “isso” caiu no sujeito: subjetiva, mesmo vindo depois. “A coordenadora afirmou que o trem atrasaria”: afirmou isso. Objetiva direta. A ordem na frase engana; a troca, não.',
      gancho: 'E com preposição?', camera: { ang: -5, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Subjetiva', em: [-1.9, 2.85, -.1], nota: '“Isso é provável”: a oração ocupa o sujeito.' }, { t: 'Objetiva direta', em: [1.8, 2.75, .4], nota: '“Afirmou isso”: a oração completa o verbo.' }],
      cena: k => { k.com('metal', () => { for (const z of [-.95, -.5]) k.viga('#7a7a7c', [-3.8, .05, z], [3.8, .05, z], .03); }); k.com('madeira', () => { for (let i = 0; i < 14; i++) k.bloco('#6a4a32', [-3.6 + i * .55, 0, -.72], [.16, .04, .8]); }); k.com('pedra', () => k.bloco('#b8b0a0', [0, 0, .45], [7.4, .18, 1.2])); k.placa('ATRASADO', [-1.9, 1.75, -.1], { w: 1.9, h: .5, fundo: '#22262c', tinta: '#ffc84a' }); k.com('metal', () => { for (const s of [-1, 1]) k.viga('#4a5056', [-1.9 + s * .8, .18, -.1], [-1.9 + s * .8, 1.75, -.1], .035); }); for (let i = 0; i < 3; i++) k.pessoa([-2.7 + i * .75, .18, .5], { ...eu(i), mao: 'mala', rot: [.8, 2.9, -.6][i] }); k.pessoa([1.2, .18, .5], { ...eu(1), cor: '#2f4a6a', saia: '#2a3f58', chapeu: 'quepe', braco: 'alto', rot: .3 }); balao(k, 'O trem vai atrasar', [1.6, 1.8, .5], { w: 1.95 }); k.pessoa([2.7, .18, .6], { ...eu(3), rot: -1.2 }); k.relogio([.2, 2.1, -.2], .3, 7); k.com('metal', () => k.viga('#4a5056', [.2, .18, -.25], [.2, 1.8, -.25], .03)); },
    },
    {
      trilho: 'A reserva', quando: 'Verbo ou nome', onde: 'Recepção do hotel', titulo: ['Necessito de que,', 'necessidade de que'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: '“Necessito de que confirmem a reserva”: necessito disso. Completa um verbo: objetiva indireta. “Tenho necessidade de que confirmem”: necessidade disso. Completa um nome: completiva nominal. O “de” está nos dois! Olhe quem o pediu.',
      gancho: 'Faltam duas. Quais?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Pelo verbo', em: [-1.75, 2.6, -.2], nota: '“Necessito” pede o “de”: objetiva indireta.' }, { t: 'Pelo nome', em: [1.75, 2.6, -.2], nota: '“Necessidade” pede o “de”: completiva nominal.' }],
      cena: k => { frase(k, [['necessito', VERM], ['de que', OURO]], [-1.75, 1.75, -.8], { h: .35 }); frase(k, [['necessidade', AZUL], ['de que', OURO]], [1.75, 1.75, -.8], { h: .35 }); k.com('madeira', () => { k.bloco('#7a4a30', [0, 0, .1], [3, .75, .55]); k.bloco('#5a3422', [0, .75, .1], [3.15, .06, .65]); }); k.pessoa([0, 0, -.4], { ...eu(1), cor: '#8a2f3a', saia: '#6a2430', rot: 0, esc: 1.8 }); k.com('metal', () => { k.esfera('#d8b048', [.7, .84, .2], .09, [1, .7, 1], 3); k.cilindro('#7a5a24', [.7, .81, .2], .11, .02, .11, 24); }); k.livro([-.6, .82, .15], .16, VERM); k.pessoa([-1.2, 0, .85], { ...eu(0), mao: 'mala', rot: 2.4 }); k.pessoa([1.3, 0, .85], { ...eu(3), mao: 'mala', rot: -2.4 }); k.com('madeira', () => { k.bloco('#a87a50', [2.7, 0, .5], [.55, .7, .3]); k.bloco('#8a5a38', [2.7, .7, .5], [.4, .35, .25]); }); },
    },
    {
      trilho: 'O desejo', quando: 'Predicativa e apositiva', onde: 'Festa na praça', titulo: ['O desejo é que', 'todos participem'], luz: 'tarde', chao: 'grama', fundo: 'casario', som: ['multidao'],
      texto: '“O desejo é que todos participem”: depois do verbo ser, a oração diz o que o sujeito é. Predicativa. “Havia um desejo: que todos participassem”: os dois-pontos abrem a explicação de “desejo”. Apositiva. Com elas, são seis: seis lugares de substantivo.',
      gancho: 'Todo “que” serve?', camera: { ang: -4, alt: 17, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Predicativa', em: [-1.7, 2.7, -.3], nota: '“O desejo é isso”: o lugar do predicativo.' }, { t: 'Apositiva', em: [1.8, 2.7, -.3], nota: '“Um desejo: isso”: explica o nome anterior.' }],
      cena: k => { frase(k, [['O desejo', AZUL], ['é', VERM], ['que…', OURO]], [-1.7, 1.75, -.8], { h: .37 }); frase(k, [['um desejo', AZUL], [':', VERM], ['que…', OURO]], [1.8, 1.75, -.8], { h: .37 }); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; k.pessoa([Math.cos(a) * 1.7, 0, .35 + Math.sin(a) * .55], { ...eu(i), esc: 1.3, braco: i % 2 ? 'alto' : undefined, rot: -a - 1.57 }); } k.fogo([0, 0, .3], .22, true); for (let i = 0; i < 18; i++) k.luzinha(['#ffd860', '#ff9a5a', '#fff0c0'][i % 3], [-3.2 + i * .376, 2.45 - Math.sin((i % 6) / 5 * Math.PI) * .18, -1], .035); },
    },
    {
      trilho: 'O falso “que”', quando: 'Conjunção ou relativo', onde: 'Mesa de correção', titulo: ['A resposta que', 'a equipe enviou'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“A resposta que a equipe enviou chegou.” Tente o “isso”: não encaixa. Esse “que” retoma “resposta”, então a oração é adjetiva. Na substantiva, “que” e “se” só ligam, como em “Minha dúvida é se haverá vaga”. Delimite a oração, troque e ache o lugar.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Retoma', em: [-1.2, 2.95, -.2], nota: '“Que” aponta para “resposta”: é pronome relativo.' }, { t: 'O teste', em: [2.9, 1.4, .5], nota: 'Se “isso” não cabe, não é substantiva. Procure outra.' }],
      cena: k => { const x = frase(k, [['a resposta', AZUL], ['que', OURO], 'a equipe enviou'], [0, 1.65, -.5], { h: .4 }); elo(k, [x[1], 2.13, -.4], [x[0], 2.13, -.4], '#e0a840', .35); k.mesa([0, 0, .5], 2, .8, { h: .5, papeis: 3 }); k.pessoa([0, 0, 0], { ...eu(1), rot: 0 }); k.pessoa([-1.7, 0, .6], { ...eu(0), rot: 1.2 }); k.placa('isso?', [2.2, .55, .5], { w: .95, h: .5, fundo: OURO, tinta: '#fffaf0', pes: true }); k.com('metal', () => { k.viga('#c02a24', [1.8, .6, .6], [2.6, 1, .6], .03); }); k.estante([-2.7, 0, -1.3], 1.4, 1.9, 0); },
    },
  ],
};

export const adjetivas: Narrativa = {
  id: 'summary-gramatica-oracoes-adjetivas', nome: 'Orações Adjetivas', materia: 'gramatica',
  fecho: 'Ache o nome que o “que” retoma. Depois pergunte: a oração escolhe alguns ou comenta todos?',
  atos: [
    {
      trilho: 'O mural', quando: 'Oração como adjetivo', onde: 'Escola', titulo: ['Desenhos que as', 'crianças pintaram'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O mural recebeu desenhos coloridos.” Agora: “desenhos que as crianças pintaram”. A oração faz o serviço do adjetivo. E o “que” trabalha dobrado: liga as orações e fica no lugar de “desenhos”. Separando: “As crianças pintaram os desenhos”.',
      gancho: 'E as vírgulas, mudam algo?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O nome', em: [0, 2.95, -.6], nota: '“Desenhos”: o antecedente, que está no mural.' }, { t: 'A oração', em: [2.3, 1, .9], nota: '“Que as crianças pintaram”: caracteriza o nome.' }],
      cena: k => { tela(k, [0, .85, -.9], 4.6, 1.75, q => { q.bloco('#c89a68', [0, 0, 0], [4.6, 1.75, .006]); for (let i = 0; i < 8; i++) { const X = -1.75 + (i % 4) * 1.16, Y = .1 + Math.floor(i / 4) * .82; q.bloco('#fffdf6', [X, Y, .012], [.95, .7, .008]); if (i % 4 === 0) { q.bloco('#e8a040', [X, Y + .12, .02], [.36, .28, .008]); q.bloco(VERM, [X, Y + .4, .02], [.46, .1, .008]); } else if (i % 4 === 1) { q.esfera('#f0c030', [X, Y + .38, .02], .14, [1, 1, .1], 3); q.bloco('#6aa84a', [X, Y + .04, .02], [.8, .12, .008]); } else if (i % 4 === 2) { q.bloco('#6a4a30', [X, Y + .08, .02], [.08, .28, .008]); q.esfera('#4a8a4a', [X, Y + .45, .02], .16, [1.2, 1, .1], 3); } else { q.bloco('#4a8ab8', [X, Y + .06, .02], [.8, .16, .008]); q.bloco(VERM, [X, Y + .22, .02], [.4, .1, .008]); } } }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#5a3a26', [s * 2, 0, -.9], [s * 2, .9, -.9], .045); }); k.mesa([.6, 0, .5], 1.7, .7, { h: .35, papeis: 3 }); for (let i = 0; i < 4; i++) k.pessoa([-.6 + i * .8, 0, i % 3 ? .02 : .6], { ...eu(i), esc: 1.05, braco: i === 3 ? 'alto' : undefined, rot: i === 0 ? 1.2 : i === 3 ? -1.2 : 0 }); for (let i = 0; i < 4; i++) k.com('pintura', () => k.cilindro([VERM, AZUL, OURO, VERDE][i], [.2 + i * .25, .37, .72], .05, .09, .05, 18)); k.pessoa([-2.4, 0, .4], { ...eu(1), braco: 'alto', rot: 1.6 }); },
    },
    {
      trilho: 'Os projetos', quando: 'Restritiva', onde: 'Feira de projetos', titulo: ['Os que receberam', 'financiamento'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“Os projetos que receberam financiamento começaram.” Sem vírgulas, a oração recorta: falo só dos financiados. E os outros? A frase não diz que existem nem o que houve com eles. Não vá além: “logo, há projetos sem verba” é inferência que o texto não garante.',
      gancho: 'E com duas vírgulas?', camera: { ang: 0, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O recorte', em: [-1.4, 2.4, .2], nota: 'A oração delimita de quais projetos se fala.' }, { t: 'O silêncio', em: [2.2, 2, .2], nota: 'Sobre qualquer outro, a frase se cala. Não conclua.' }],
      cena: k => { const mesa = (x: number, on: boolean, i: number) => { k.mesa([x, 0, .2], .95, .7, { h: .5, papeis: 0 }); if (i % 2) k.com('madeira', () => { k.bloco(on ? '#d8a868' : '#a8a49c', [x, .52, .2], [.4, .26, .3]); k.bloco(on ? VERM : '#8a867e', [x, .78, .2], [.46, .06, .36]); }); else k.com('metal', () => { k.viga(on ? '#e8ecee' : '#a8a49c', [x, .52, .2], [x, 1.15, .2], .025); for (let j = 0; j < 3; j++) k.viga(on ? '#e8ecee' : '#a8a49c', [x, 1.15, .22], [x + Math.cos(j * 2.09 + .5) * .24, 1.15 + Math.sin(j * 2.09 + .5) * .24, .22], .02); }); if (on) k.moedas([x + .32, .52, .42], 4); k.pessoa([x, 0, .85], { ...eu(i), ...(on ? {} : { cor: '#8a8a88', calca: '#6a6a68', saia: undefined }), esc: 1.25, rot: on ? Math.PI : 2.6 }); }; mesa(-2.5, true, 0); mesa(-1.4, true, 1); mesa(-.3, true, 2); mesa(1.7, false, 3); mesa(2.8, false, 4); k.com('madeira', () => { for (const x of [-3.05, .3]) for (const z of [-.5, 1.1]) k.cilindro(OURO, [x, 0, z], .04, .55, .04, 14); }); k.com('pano', () => { for (const z of [-.5]) k.viga(VERM, [-3.05, .5, z], [.3, .5, z], .025); for (const x of [-3.05, .3]) k.viga(VERM, [x, .5, -.5], [x, .5, 1.1], .025); }); },
    },
    {
      trilho: 'O comentário', quando: 'Explicativa', onde: 'A mesma feira', titulo: ['Todos eles,', 'entre vírgulas'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“Os projetos, que receberam financiamento, começaram.” Agora a verba é informação extra sobre todos os projetos de que se fala. Tire a oração e o conjunto continua o mesmo. Restritiva e explicativa têm a mesma função sintática; o que muda é a referência.',
      gancho: 'E a preposição antes do “que”?', camera: { ang: 4, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Todos', em: [0, 2.3, .1], nota: 'A informação vale para o conjunto inteiro. Sem recorte.' }, { t: 'O teste', em: [-2.4, 2, .3], nota: 'Retire a oração: ainda se fala dos mesmos projetos.' }],
      cena: k => { for (let i = 0; i < 5; i++) { const x = -2.4 + i * 1.2; k.mesa([x, 0, .2], .95, .7, { h: .5, papeis: 0 }); if (i % 2) k.com('madeira', () => { k.bloco('#d8a868', [x, .52, .2], [.4, .26, .3]); k.bloco(VERM, [x, .78, .2], [.46, .06, .36]); }); else k.com('metal', () => { k.viga('#e8ecee', [x, .52, .2], [x, 1.15, .2], .025); for (let j = 0; j < 3; j++) k.viga('#e8ecee', [x, 1.15, .22], [x + Math.cos(j * 2.09 + .5) * .24, 1.15 + Math.sin(j * 2.09 + .5) * .24, .22], .02); }); k.moedas([x + .32, .52, .42], 4); k.pessoa([x, 0, .85], { ...eu(i), esc: 1.25, braco: i % 2 ? 'alto' : undefined, rot: Math.PI }); } k.placa('que receberam financiamento', [0, 1.65, -.7], { w: 4, h: .42, fundo: VERDE, tinta: '#fffaf0', pes: true }); },
    },
    {
      trilho: 'O “cujo”', quando: 'Posse e preposição', onde: 'Livraria', titulo: ['A autora', 'cujos livros li'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“A autora cujos livros li”: li os livros da autora. “Cujo” liga dona e coisa possuída, concorda com a coisa e não aceita artigo depois. Com “gostar de”, o “de” sobe: “a autora de cujos livros gosto”. É a regência de sempre, dentro da oração.',
      gancho: 'E o “onde”?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A dona', em: [-1.7, 2.1, .4], nota: '“Autora”: o antecedente, quem possui. Vem antes.' }, { t: 'O possuído', em: [1.4, 1.9, .4], nota: '“Livros”: com ele “cujos” concorda, no plural.' }],
      cena: k => { k.estante([-2.4, 0, -1.3], 1.6, 2.2, 0); k.estante([0, 0, -1.5], 1.6, 2.2, 0); k.estante([2.4, 0, -1.3], 1.6, 2.2, 0); k.mesa([.6, 0, .4], 2.4, .8, { h: .5, papeis: 0 }); for (let i = 0; i < 12; i++) k.em([-.2 + Math.floor(i / 4) * .6, .52 + (i % 4) * .1, .4], () => { k.com('pano', () => k.bloco([VERM, AZUL, VERDE][Math.floor(i / 4)], [0, 0, 0], [.44, .09, .32])); k.bloco('#f8f2e0', [.012, .015, .012], [.43, .06, .32]); }, (i % 3 - 1) * .1); k.pessoa([-1.7, 0, .4], { ...eu(1), mao: 'livro', rot: .9, esc: 1.7 }); k.pessoa([2.4, 0, .5], { ...eu(0), mao: 'livro', rot: -1, esc: 1.6 }); },
    },
    {
      trilho: 'O “onde”', quando: 'Só para lugar', onde: 'Praça', titulo: ['A praça onde', 'brincamos'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['multidao', 'passaros'],
      texto: '“A praça onde brincamos”: onde retoma lugar. Para tempo, situação ou ideia, use “em que”: “a hipótese em que trabalhamos”. E “a cidade aonde iremos” leva “a”, porque se vai a. Roteiro: antecedente, frase interna, preposição, e só então a vírgula.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Onde', em: [0, 2.6, .1], nota: 'A praça é um lugar de fato: “onde” cabe bem.' }, { t: 'Em que', em: [2.5, 1.9, .5], nota: 'Hipótese não é lugar: “em que trabalhamos”.' }],
      cena: k => { praca(k, -1.4); k.com('metal', () => { for (const x of [-1.6, .4]) for (const s of [-1, 1]) k.viga('#c83a30', [x, 1.75, .1], [x, 0, .1 + s * .5], .035); k.viga('#c83a30', [-1.6, 1.75, .1], [.4, 1.75, .1], .035); }); for (const [x, f] of [[-1.05, 0], [-.15, 1.6]]) k.vivo(() => { for (const s of [-1, 1]) k.viga('#8a8a88', [s * .15, 0, 0], [s * .15, -1.3, 0], .01); k.com('madeira', () => k.bloco('#a87a50', [0, -1.33, 0], [.4, .04, .22])); k.pessoa([0, -1.36, .02], { ...eu(f ? 1 : 0), esc: 1, rot: 0, braco: 'alto' }); }, (g, t) => { g.position.set(x, 1.75, .1); g.rotation.x = Math.sin(t * 1.8 + f) * .4; }); k.pessoa([-2.6, 0, .6], { ...eu(2), esc: 1.05, andando: true, rot: 1.2 }); k.pessoa([2.4, 0, .4], { ...eu(6), sentada: true, mao: 'livro', rot: -.7 }); },
    },
  ],
};

export const adverbiais: Narrativa = {
  id: 'summary-gramatica-oracoes-adverbiais', nome: 'Orações Adverbiais', materia: 'gramatica',
  fecho: 'Diga a relação com as suas palavras antes de olhar a conjunção. O conectivo é pista, não sentença.',
  atos: [
    {
      trilho: 'A biblioteca', quando: 'Porque, quando, se', onde: 'Prédio sem luz', titulo: ['Fechou porque', 'faltou energia'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['vento'],
      texto: 'A biblioteca fechou porque faltou energia: causa. Fechou quando faltou energia: tempo. Fechará se faltar energia: condição. O fato quase não muda; muda o vínculo que o conectivo constrói. A oração adverbial faz o papel de adjunto adverbial da principal.',
      gancho: 'E uma mesma palavra em três papéis?', camera: { ang: -4, alt: 15, dist: 12.2, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'A principal', em: [0, 3, -.8], nota: '“A biblioteca fechou”: o fato central da frase.' }, { t: 'A circunstância', em: [2.5, 2.5, .2], nota: 'Falta de energia: causa, tempo ou condição.' }],
      cena: k => { k.com('marmore', () => { k.bloco('#8a8c98', [0, 0, -1.2], [4, 1.9, .7]); k.bloco('#a0a2ac', [0, 0, -.7], [4.3, .16, .7]); }); for (let i = 0; i < 5; i++) k.coluna([-1.6 + i * .8, .16, -.6], 1.5); k.com('marmore', () => { k.bloco('#a0a2ac', [0, 1.72, -.75], [4.2, .22, .8]); k.chapa('#9698a4', [[-2.1, 0], [2.1, 0], [0, .65]], [0, 1.94, -.5], 0, .3); }); k.placa('BIBLIOTECA', [0, 1.72, -.33], { w: 1.8, h: .2, fundo: '#3a3c4a', tinta: '#d8d4c4' }); k.placa('FECHADA', [.6, .3, .35], { w: .95, h: .32, fundo: VERM, tinta: '#fffaf0', pes: true }); k.poste([2.6, 0, .1], 2.2); k.com('metal', () => k.viga('#1c1c1e', [2.3, 1.95, .1], [2.05, .9, .25], .014)); k.vivo(() => k.luzinha('#ffe060', [0, 0, 0], .07), (g, t) => { g.position.set(2.05, .88, .25); g.scale.setScalar(Math.sin(t * 13) > .5 ? 1.3 : .01); }); k.pessoa([-.9, 0, .6], { ...eu(1), mao: 'livro', rot: 2.9 }); k.pessoa([-1.7, 0, .7], { ...eu(0), rot: 2.6 }); },
    },
    {
      trilho: 'O “como”', quando: 'Três valores', onde: 'Três cenas', titulo: ['Como estava escuro,', 'como o irmão'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: '“Como estava escuro, acendi a luz”: causa. “Ele canta como o irmão canta”: comparação. “Fiz como você orientou”: conformidade. A mesma palavrinha, três relações. Quem decora “como é comparativa” erra duas das três.',
      gancho: 'E quando o resultado vem no fim?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Causa', em: [-2.2, 2.4, .2], nota: 'Teste: “já que estava escuro, acendi a luz”.' }, { t: 'Comparação', em: [0, 2.4, .2], nota: 'Teste: “do mesmo jeito que o irmão canta”.' }, { t: 'Conformidade', em: [2.2, 2.4, .2], nota: 'Teste: “conforme você orientou”. Segue o modelo.' }],
      cena: k => { k.pessoa([-2.5, 0, .4], { ...eu(1), braco: 'alto', rot: .9 }); k.com('madeira', () => { k.cilindro('#5a3a26', [-1.8, 0, .2], .18, .05, .16, 24); k.viga('#5a3a26', [-1.8, 0, .2], [-1.8, 1.35, .2], .025); }); k.com('pano', () => k.cilindro('#f0d090', [-1.8, 1.3, .2], .27, .3, .16, 30)); k.luzinha('#ffe8a0', [-1.8, 1.32, .2], .09); for (let i = 0; i < 2; i++) { k.pessoa([-.3 + i * .6, 0, .4], { ...eu(0), esc: i ? 1.65 : 1.35, braco: 'alto', rot: 0 }); } for (let i = 0; i < 4; i++) k.vivo(() => { k.esfera('#e8c860', [0, 0, 0], .055, [1.2, .9, .6], 3); k.viga('#e8c860', [.05, .02, 0], [.05, .28, 0], .012); }, (g, t) => { const f = (t * .3 + i / 4) % 1; g.position.set(-.45 + (i % 2) * .85 + Math.sin(f * 6) * .08, 1.15 + f * .8, .4); }); k.mesa([2.2, 0, .5], 1.4, .7, { h: .5, papeis: 2 }); k.pessoa([1.85, 0, 0], { ...eu(3), rot: .2 }); k.pessoa([2.6, 0, 0], { ...eu(1), braco: 'alto', rot: -.6 }); k.foco = { em: [-1.2, 2.2, 1.4], forca: 13, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'A chuva', quando: 'Causa e consequência', onde: 'Rua alagada', titulo: ['Choveu tanto', 'que alagou'], luz: 'inverno', chao: 'cidade', fundo: 'bairro', som: ['chuva'],
      texto: '“Ficamos porque chovia”: a chuva é o motivo. “Choveu tanto que alagou”: agora a oração do “que” traz o resultado, e o “tanto” avisa. Causa e consequência são as duas pontas do mesmo fio. Pergunte sempre qual delas está dentro da subordinada.',
      gancho: 'E sair mesmo com chuva?', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Causa', em: [-1.9, 2.7, 0], nota: 'Chuva intensa: o “tanto” marca a intensidade.' }, { t: 'Consequência', em: [1.7, 1.8, .4], nota: 'Rua alagada: a oração introduzida por “que”.' }],
      cena: k => { k.cair('chuva', 340, 5); k.nuvem([-2, 2.6, -1], 1.2); k.com('vidro', () => { for (let i = 0; i < 6; i++) k.cilindro('#6a8a98', [-.6 + i * .75, .03, .5 + Math.sin(i * 2) * .3], .75, .02, .75, 40); }); k.casa([-2.2, 0, -.7], { esc: 1.8 }); k.em([1.5, -.12, .5], () => k.carro('#c85a4a', 1), .1); k.pessoa([-1, 0, .5], { ...eu(1), chapeu: 'capuz', rot: 1.1 }); k.pessoa([-.3, 0, .7], { ...eu(0), chapeu: 'capuz', braco: 'alto', rot: 1.2 }); k.poste([3, 0, -.4], 2.3); },
    },
    {
      trilho: 'A concessão', quando: 'Embora chovesse', onde: 'Caminho aberto', titulo: ['Embora chovesse,', 'saímos'], luz: 'inverno', chao: 'grama', fundo: 'colinas', som: ['chuva', 'vento'],
      texto: '“Embora chovesse, saímos.” A chuva seria motivo para ficar, mas não impediu. Concessão é expectativa contrariada. “Apesar de chover, saímos” guarda a relação. Trocar por “porque chovia” diria outra coisa: que saímos por causa da chuva!',
      gancho: 'E as outras relações?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O obstáculo', em: [1.9, 2.5, -.3], nota: 'A chuva deveria segurar todo mundo em casa.' }, { t: 'Mesmo assim', em: [-.9, 2.3, .5], nota: 'O obstáculo existe e não basta para impedir.' }],
      cena: k => { k.cair('chuva', 260, 5); k.nuvem([1.9, 2.5, -1], 1.3); k.casa([-2.7, 0, -.8], { esc: 1.6 }); for (let i = 0; i < 3; i++) { const X = -1.3 + i * 1.05; k.pessoa([X, 0, .5], { ...eu(i), andando: true, rot: 1.25, esc: 1.55 }); const c = [VERM, OURO, AZUL][i]; k.com('pano', () => k.cone(c, [X + .12, 1.3, .55], .55, .28, 10)); k.com('madeira', () => k.viga('#3a2a20', [X + .12, .62, .55], [X + .12, 1.6, .55], .014)); } k.com('terra', () => k.bloco('#8a7052', [0, .003, .6], [7.4, .012, .7])); k.arvore([3.1, 0, -.9], 1.4); },
    },
    {
      trilho: 'O mapa', quando: 'As nove relações', onde: 'Mesa de estudo', titulo: ['Nove relações,', 'uma pergunta'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['passaros'],
      texto: 'Ainda há a comparativa (“lê mais do que eu”), a conformativa (“conforme o guia orienta”), a final (“para que não me atrasasse”) e a proporcional (“à medida que lia, entendia melhor”). E a forma reduzida: “Ao chegar, avisou” é “quando chegou”. Escreva a relação e prove.',
      gancho: '', camera: { ang: -4, alt: 17, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'As nove', em: [0, 3, -.5], nota: 'Causa, consequência, condição, concessão e mais cinco.' }, { t: 'A reduzida', em: [2.7, 1.4, .5], nota: '“Ao chegar”: sem conjunção, com infinitivo.' }],
      cena: k => { ['causa', 'tempo', 'condição', 'concessão', 'consequência', 'finalidade', 'comparação', 'conformidade', 'proporção'].forEach((t, i) => k.placa(t, [-1.65 + (i % 3) * 1.65, 2.3 - Math.floor(i / 3) * .45, -.7], { w: 1.58, h: .38, fundo: [VERM, AZUL, VERDE, OURO, ROXO][i % 5], tinta: '#fffaf0' })); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#5a3a26', [s * 2.5, 0, -.75], [s * 2.5, 2.75, -.75], .045); for (const y of [2.72, 1.32]) k.viga('#5a3a26', [-2.5, y, -.78], [2.5, y, -.78], .03); }); k.mesa([0, 0, .5], 2.2, .8, { h: .5, papeis: 3 }); for (const x of [-.55, .55]) k.pessoa([x, 0, 0], { ...eu(x > 0 ? 1 : 0), rot: 0, esc: 1.45 }); k.pessoa([2.4, 0, .5], { ...eu(3), braco: 'alto', rot: -1 }); },
    },
  ],
};

export const coordenadas: Narrativa = {
  id: 'summary-gramatica-oracoes-coordenadas', nome: 'Orações Coordenadas', materia: 'gramatica',
  fecho: 'Independentes na sintaxe, não no sentido. Pergunte o que uma oração diz da outra.',
  atos: [
    {
      trilho: 'A sessão', quando: 'Em fila, sem encaixe', onde: 'Cinema', titulo: ['A porta abriu,', 'o público entrou'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“A porta abriu, o público entrou e a sessão começou.” Três orações, e nenhuma é sujeito ou objeto da outra: coordenação. As primeiras só se encostam, sem conjunção: assindéticas. A última traz o “e”: sindética. Compare “Desejou que a porta abrisse”, em que há encaixe.',
      gancho: 'E que relações o “e” não dá conta?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Abriu', em: [-2.2, 2.35, -.3], nota: 'Primeira oração: completa na sintaxe. Sem conjunção.' }, { t: 'Entrou', em: [0, 2.05, .4], nota: 'Segunda: ligada só por vírgula, justaposta.' }, { t: 'Começou', em: [2.1, 2.75, -.3], nota: 'Terceira: ligada por “e”, sindética aditiva.' }],
      cena: k => { porta(k, -2.2, -.6, { c: VERM, aberta: true, w: 1.1 }); for (let i = 0; i < 5; i++) k.pessoa([-1.3 + i * .55, 0, .3 + (i % 2) * .4], { ...eu(i), andando: true, esc: 1.35, rot: 1.3 }); tela(k, [2.1, .85, -.7], 2.1, 1.35, q => { q.bloco('#e8ecf4', [0, 0, 0], [2.1, 1.35, .006]); q.bloco('#5a7aa8', [0, 0, .01], [2.1, .5, .006]); q.esfera('#f8d860', [.5, .95, .015], .18, [1, 1, .1], 3); q.chapa('#3a4a5a', [[-.8, 0], [.3, 0], [-.25, .6]], [0, .45, .015], 0, .01); }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#2a2a2c', [2.1 + s * .8, 0, -.7], [2.1 + s * .8, .9, -.7], .04); }); for (let i = 0; i < 3; i++) k.cadeira([1.5 + i * .6, 0, .5], Math.PI, 1.05); },
    },
    {
      trilho: 'Os cinco tipos', quando: 'Lia desenha e Rui pinta', onde: 'Ateliê', titulo: ['E, mas, ou,', 'portanto, porque'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: '“Lia desenha e Rui pinta”: aditiva. “Treinou, mas perdeu”: adversativa. “Ou revisamos hoje, ou adiamos”: alternativa. “O prazo acabou; portanto, encerraremos”: conclusiva. “Feche a janela, porque está ventando”: explicativa. São cinco jeitos de pôr orações lado a lado.',
      gancho: 'E se o “e” disser mais que soma?', camera: { ang: -4, alt: 17, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Lia desenha', em: [-1.6, 1.6, .4], nota: 'Uma oração inteira, com seu verbo e seu sujeito.' }, { t: 'Rui pinta', em: [2.2, 1.55, .5], nota: 'Outra, no mesmo nível: o “e” apenas soma.' }],
      cena: k => { ['e', 'mas', 'ou', 'portanto', 'porque'].forEach((t, i) => k.placa(t, [-2.4 + i * 1.2, 2.15, -.9], { w: 1.12, h: .4, fundo: [VERDE, VERM, OURO, AZUL, ROXO][i], tinta: '#fffaf0' })); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#5a3a26', [s * 3.05, 0, -.95], [s * 3.05, 2.6, -.95], .04); k.viga('#5a3a26', [-3.05, 2.12, -.95], [3.05, 2.12, -.95], .03); }); k.mesa([-1.6, 0, .5], 1.5, .7, { h: .5, papeis: 2 }); k.pessoa([-1.6, 0, 0], { ...eu(1), rot: 0 }); tela(k, [1.1, .6, .1], 1, .85, q => { q.bloco('#fffdf6', [0, 0, 0], [1, .85, .006]); q.bloco(AZUL, [0, .05, .012], [.9, .28, .006]); q.esfera(OURO, [.2, .6, .012], .13, [1, 1, .1], 3); q.bloco(VERDE, [-.2, .33, .014], [.4, .15, .006]); }, { rot: .25 }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#8a5f3c', [1.1 + s * .35, 0, .25], [1.1 + s * .1, 1.6, 0], .03); }); k.pessoa([2, 0, .5], { ...eu(0), braco: 'alto', rot: -1.6 }); },
    },
    {
      trilho: 'O “e” que conclui', quando: 'Insistiu e venceu', onde: 'Corrida na serra', titulo: ['Insistiu', 'e venceu'], luz: 'dia', chao: 'grama', fundo: 'serra', som: ['multidao', 'vento'],
      texto: '“Insistiu e venceu.” Pela tradição, o “e” é aditivo. No sentido, sugere consequência: venceu porque insistiu. A prova pode perguntar uma coisa ou outra! Leia o comando: quer o tipo da oração ou o efeito de sentido?',
      gancho: 'E o “pois”, justifica ou conclui?', camera: { ang: 5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Insistiu', em: [-1.7, 1.7, .6], nota: 'A subida longa: o primeiro acontecimento.' }, { t: 'Venceu', em: [1.9, 3, -.2], nota: 'O topo: soma na forma, resultado no sentido.' }],
      cena: k => { k.com('rocha', () => { for (let i = 0; i < 7; i++) k.bloco(i % 2 ? '#8a8274' : '#948c7c', [-1.3 + i * .56, 0, 0], [.62, .2 + i * .21, 1.1 + (i % 2) * .15]); }); for (let i = 0; i < 3; i++) k.pessoa([-2.4 + i * 1.65, i ? (i === 1 ? .62 : 1.25) : 0, .2], { ...eu(0), andando: true, rot: 1.3, esc: 1.3 }); k.pessoa([2.1, 1.46, .1], { ...eu(0), braco: 'alto', mao: 'bandeira', corMao: VERM, rot: 0, esc: 1.45 }); k.pedras(7, [-1.6, .9], 1.4, '#8a8274'); },
    },
    {
      trilho: 'O “pois”', quando: 'Antes e depois do verbo', onde: 'Porta de casa', titulo: ['Pois a', 'temperatura caiu'], luz: 'inverno', chao: 'neve', fundo: 'bairro', som: ['vento'],
      texto: '“Leve um casaco, pois a temperatura caiu”: antes do verbo, justifica o pedido. Explicativa. “A temperatura caiu; convém, pois, levar um casaco”: depois do verbo, entre vírgulas, conclui. Teste com “porque” e com “portanto”. A posição ajuda; a relação decide.',
      gancho: 'E a causa, onde fica?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Explica', em: [-1.3, 2.75, .4], nota: '“Leve, porque caiu”: razão do conselho. Pois = porque.' }, { t: 'Conclui', em: [2.4, 2.5, .1], nota: '“Portanto, convém levar”: o dado leva à conclusão.' }],
      cena: k => { k.casa([-2.4, 0, -.9], { esc: 1.9 }); k.cair('neve', 150, 5); k.pessoa([-1.3, 0, .4], { ...eu(6), braco: 'baixo', rot: 1.2 }); balao(k, 'Leve um casaco', [-1, 1.65, .4]); k.pessoa([.4, 0, .5], { ...eu(0), rot: -1.2 }); k.com('pano', () => { k.bloco('#a8603a', [-.88, .3, .55], [.3, .42, .1]); for (const s of [-1, 1]) k.viga('#a8603a', [-.88 + s * .15, .68, .55], [-.88 + s * .22, .38, .57], .045); }); k.com('madeira', () => k.bloco('#f0e8d8', [2.4, .35, .1], [.45, 1.75, .08])); k.com('vidro', () => k.cilindro('#e8f0f4', [2.4, .6, .17], .05, 1.35, .05, 20)); k.luzinha('#d83a30', [2.4, .6, .2], .1); k.cilindro('#d83a30', [2.4, .62, .2], .035, .32, .035, 18); for (let i = 0; i < 9; i++) k.bloco('#3a3a3c', [2.52, .75 + i * .14, .145], [i % 3 ? .06 : .11, .012, .006]); k.com('madeira', () => k.viga('#5a3a26', [2.4, 0, .05], [2.4, .4, .05], .05)); },
    },
    {
      trilho: 'Causa ou razão', quando: 'A janela bateu', onde: 'Sala com vento', titulo: ['A janela bateu,', 'feche a janela'], luz: 'inverno', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“A janela bateu porque ventava”: o vento causou o fato. Adverbial causal. “Feche a janela, porque ventava muito”: o vento justifica a ordem. Coordenada explicativa. Motivo do acontecido, ou razão para dizer? A fronteira às vezes é fina: exponha a diferença.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Causa do fato', em: [-1.6, 2.75, -.5], nota: 'O vento bateu a janela: relação entre dois fatos.' }, { t: 'Razão da ordem', em: [1.7, 2.7, .4], nota: 'O vento explica por que faço esse pedido agora.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#c8b898', [-1.6, 0, -.9], [2.6, 2.4, .1]); }); k.bloco('#8ab0c8', [-1.6, .85, -.83], [1.2, 1.2, .03]); k.com('madeira', () => { for (const s of [-1, 1]) k.vivo(() => { k.bloco('#f0ece0', [-s * .3, 0, 0], [.6, .06, .04]); k.bloco('#f0ece0', [-s * .3, 1.14, 0], [.6, .06, .04]); k.bloco('#f0ece0', [-s * .57, 0, 0], [.06, 1.2, .04]); k.bloco('#f0ece0', [-s * .03, 0, 0], [.06, 1.2, .04]); }, (g, t) => { g.position.set(-1.6 + s * .6, .85, -.78); g.rotation.y = s * (.7 + Math.sin(t * 4) * .55); }); }); for (let i = 0; i < 9; i++) k.vivo(() => k.bloco('#fbf4e2', [0, 0, 0], [.2, .006, .27]), (g, t) => { const f = (t * .3 + i / 9) % 1; g.position.set(-1.5 + f * 4.2, 1.5 - f * .9 + Math.sin(f * 9 + i) * .2, -.5 + f * 1.1); g.rotation.set(f * 9, i, f * 6); }); k.pessoa([1.2, 0, .4], { ...eu(1), braco: 'alto', rot: -.9, esc: 1.7 }); balao(k, 'Feche a janela!', [1.5, 1.7, .4]); k.pessoa([-.4, 0, .2], { ...eu(0), andando: true, rot: -2.2, esc: 1.6 }); k.mesa([2.7, 0, .2], .9, .7, { h: .5, papeis: 3 }); },
    },
  ],
};
