import type { Narrativa } from '../tipos';
import { cama, tela } from '../pecasLet';
import { balao, elo, eu, porta } from '../pecasLing';
import { folhao } from '../pecasRed';
import { celular, posto } from '../pecasSoc';
import { bacilo, bancada, celula, cerebro, jaleco, particula } from '../pecasIng';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0', CINZA = '#8a8078';

export const cerebroHumano: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-the-human-brain', nome: 'The Human Brain', materia: 'ingles',
  fecho: 'Associated with aproxima duas medidas. Causa é outra afirmação, e pede outra prova.',
  atos: [
    {
      trilho: 'A pergunta', quando: 'Whether', onde: 'Laboratório de memória', titulo: ['Examinou', 'não é descobriu'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“The study examined whether attention affects performance on a memory task.” Examined apresenta a investigação; whether, se, abre a pergunta. O desfecho é o desempenho numa tarefa de memória, e não toda a memória de alguém. A frase não anuncia resultado nenhum.',
      gancho: 'Quem participou, e como?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'The study', em: [-1.7, 2.65, -.3], nota: 'Olha o cérebro com uma pergunta, e não com resposta.' }, { t: 'A memory task', em: [1.8, 1.85, .2], nota: 'Uma tarefa: virar cartas e lembrar os pares.' }],
      cena: k => { k.com('marmore', () => { k.cilindro('#e0dccf', [-1.7, 0, -.4], .5, .75, .42, 36); k.cilindro('#d0ccc0', [-1.7, .75, -.4], .5, .06, .5, 36); }); k.vivo(() => cerebro(k, [0, 0, 0], 1.45), (g, t) => { g.position.set(-1.7, .95, -.4); g.rotation.y = t * .3; }); k.mesa([1.7, 0, .2], 2.1, .9, { h: .5 }); k.com('liso', () => { for (let i = 0; i < 8; i++) k.bloco(i === 2 || i === 5 ? VERM : AZUL, [1 + (i % 4) * .46, .57, .02 + Math.floor(i / 4) * .36], [.3, .015, .26]); }); k.pessoa([1.7, 0, -.4], { ...eu(0), rot: 0, braco: 'baixo' }); k.pessoa([.1, 0, .5], { ...jaleco(1, .9), mao: 'livro' }); },
    },
    {
      trilho: 'As camadas', quando: 'Participants… findings', onde: 'Ficha do estudo', titulo: ['Relataram,', 'depois recordaram'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Passagem hipotética: “Participants completed a recall task after reporting their sleep habits; the findings suggest an association, but the study did not test an intervention.” After ordena; reporting avisa que o hábito foi relatado, e não medido; did not test diz o que faltou.',
      gancho: 'Suggest autoriza que conclusão?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Reporting', em: [-1.9, 2.35, -.2], nota: 'Contaram como dormem: é relato, e não medição.' }, { t: 'Recall task', em: [1.8, 2.35, -.2], nota: 'Depois, a tarefa de lembrar. After dá a ordem.' }],
      cena: k => { k.mesa([-1.9, 0, .2], 1.5, .7, { h: .5, papeis: 2 }); k.pessoa([-1.9, 0, -.3], { ...eu(0), rot: 0 }); balao(k, 'zzz… 6 h', [-1.5, 1.5, -.3], { w: 1.1, h: .34 }); k.seta('#c8a050', [-.75, .7, .2], [.55, .7, .2], .06); k.mesa([1.8, 0, .2], 1.5, .7, { h: .5, papeis: 2 }); k.pessoa([1.8, 0, -.3], { ...eu(0), rot: 0, braco: 'baixo' }); balao(k, '…e depois?', [2.1, 1.5, -.3], { w: 1.2, h: .34, pensa: true }); k.pessoa([0, 0, .7], { ...jaleco(1, 2.9), mao: 'livro' }); },
    },
    {
      trilho: 'Lado a lado', quando: 'Is associated with', onde: 'Quarto e mesa', titulo: ['Andam juntos.', 'Quem puxa quem?'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: '“Poor sleep is associated with memory problems.” As duas medidas variam em relação uma à outra. O texto não diz que o sono ruim seja a causa, muito menos a única. A direção pode ser a outra, e um terceiro fator pode influenciar ambos. Linked to e correlated with dizem o mesmo.',
      gancho: 'Que terceiro fator?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Poor sleep', em: [-1.7, .25, 1.4], nota: 'Uma medida. Está acordado no meio da madrugada.' }, { t: 'Memory problems', em: [1.8, 2.05, 0], nota: 'Outra medida. A linha entre as duas não tem ponta.' }],
      cena: k => { cama(k, -1.9, 0, { c: '#4a5a7a', quem: eu(0) }); k.relogio([-2.6, 1.7, -.8], .3, 3); k.com('madeira', () => k.viga('#5a3e28', [-2.6, 0, -.85], [-2.6, 1.7, -.85], .04)); k.mesa([1.8, 0, .1], 1.6, .7, { h: .5, papeis: 3 }); k.pessoa([1.8, 0, -.4], { ...eu(0), rot: 0, braco: 'baixo' }); elo(k, [-1.1, 1, .3], [1.2, 1, .3], '#a8b8e0', .35); k.foco = { em: [.2, 2.1, 1.4], forca: 10, cor: '#ffe0b0' }; },
    },
    {
      trilho: 'O terceiro', quando: 'Other factors', onde: 'Sala de ensaio', titulo: ['O que mexe', 'nos dois fios'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Outro fator pode agir sobre as duas pontas ao mesmo tempo: uma rotina pesada, por exemplo, poderia piorar o sono e atrapalhar a memória. Por isso associação não indica, sozinha, causa nem direção. Quem troca linked to por cause respondeu a uma frase que não estava no texto.',
      gancho: 'E quando o texto diz cause?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Outro fator', em: [0, 2.95, -.4], nota: 'Puxa os dois fios de cima, e quase ninguém o vê.' }, { t: 'Duas pontas', em: [1.9, .3, 1], nota: 'Sobem e descem juntas sem uma causar a outra.' }],
      cena: k => { k.com('madeira', () => { k.viga('#8a5f3c', [-1.7, 2.35, -.4], [1.7, 2.35, -.4], .06); k.viga('#6a4630', [0, 2.35, -.4], [0, 2.75, -.4], .05); for (const s of [-1, 1]) k.viga('#5a3e28', [s * 2.7, 0, -.7], [s * 2.7, 2.4, -.7], .05); }); for (const s of [-1, 1]) k.vivo(() => { k.viga('#e8e0cc', [0, 0, 0], [0, 3, 0], .012, 6); k.placa(s < 0 ? 'sleep' : 'memory', [0, -.42, .04], { w: 1.15, h: .42, fundo: s < 0 ? AZUL : VERM, tinta: PAPEL }); }, (g, t) => g.position.set(s * 1.6, 1.35 + Math.sin(t * .9) * .18, -.4)); k.com('metal', () => k.bloco('#3a3e44', [0, 1.95, -.36], [1.5, .4, .1])); k.placa('?', [0, 1.98, -.29], { w: .5, h: .34, fundo: OURO, tinta: PAPEL }); k.pessoa([0, 0, .4], { ...eu(1), rot: Math.PI, braco: 'alto' }); k.foco = { em: [0, 2.6, 1.4], forca: 12, cor: '#ffe4b8' }; },
    },
    {
      trilho: 'Verbo e prova', quando: 'Lead to, cause', onde: 'Auditório', titulo: ['Cause', 'pede mais'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Cause e lead to são afirmações causais: a sustentação depende do estudo, do que se testou e do que se controlou. Ao ler um relato de pesquisa, separe pergunta, participantes, procedimento, medida, resultado e limites. A alternativa certa cabe dentro dessa moldura, e não além dela.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Linked to', em: [-1.7, 2.25, -.3], nota: 'Degrau baixo: basta que as medidas variem juntas.' }, { t: 'Cause', em: [1.7, 2.95, -.3], nota: 'Degrau alto: é preciso testar para subir até aqui.' }],
      cena: k => { k.com('marmore', () => { k.bloco('#e0dccf', [-1.7, 0, -.5], [1.7, .4, 1]); k.bloco('#d6d0c0', [0, 0, -.5], [1.7, .75, 1]); k.bloco('#e0dccf', [1.7, 0, -.5], [1.7, 1.15, 1]); }); k.placa('linked to', [-1.7, .08, .02], { w: 1.4, h: .3, fundo: AZUL, tinta: PAPEL }); k.placa('test', [0, .26, .02], { w: .8, h: .3, fundo: OURO, tinta: PAPEL }); k.placa('cause', [1.7, .6, .02], { w: 1.1, h: .34, fundo: VERM, tinta: PAPEL }); k.pessoa([-1.7, .4, -.4], { ...eu(0), rot: .8 }); k.pessoa([0, .75, -.4], { ...jaleco(1, .9), mao: 'livro' }); cerebro(k, [1.7, 1.2, -.45], 1); for (let i = 0; i < 4; i++) k.pessoa([[-2.85, -.85, .85, 2.85][i], 0, .8], { ...eu(i), rot: Math.PI, esc: 1.2 }); },
    },
  ],
};

export const contos: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-novels-short-stories', nome: 'Novels and Short Stories', materia: 'ingles',
  fecho: 'Separe três vozes: o que aconteceu, quem percebeu e quem deu nome ao que viu.',
  atos: [
    {
      trilho: 'A carta fechada', quando: 'Returned… called it', onde: 'Corredor da casa', titulo: ['Vitória', 'ou adiamento'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Lena returned the unopened letter. Her brother called it a victory; she called it a delay.” O fato é um: a carta voltou fechada. As leituras são duas, e cada uma tem dono. O pronome it retoma a devolução; o que a carta dizia, o trecho não conta.',
      gancho: 'E quando a palavra diz o contrário?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'It', em: [0, 1.35, .5], nota: 'A devolução da carta, e não o que vai dentro.' }, { t: 'Delay', em: [1.9, 2.55, .1], nota: 'É a palavra de Lena: para ela, só foi adiado.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#7a5236', [0, .55, .1], .42, .05, .42, 36); k.cilindro('#6a4630', [0, 0, .1], .2, .55, .06, 22); }); k.com('liso', () => { k.bloco('#fbf4e0', [0, .61, .1], [.5, .02, .32], [0, .2, 0]); k.cilindro(VERM, [0, .63, .1], .055, .018, .055, 22); }); k.pessoa([1.5, 0, .15], { ...eu(1), rot: -1, braco: 'baixo' }); k.pessoa([-1.5, 0, .15], { ...eu(0), rot: 1, braco: 'alto' }); balao(k, 'a victory!', [-1.9, 1.5, .1], { w: 1.2, h: .38 }); balao(k, 'a delay', [1.9, 1.5, .1], { w: 1, h: .38 }); },
    },
    {
      trilho: 'Portão trancado', quando: 'Ironia', onde: 'Frente do casarão', titulo: ['Que bela', 'recepção'], luz: 'tarde', chao: 'pedra', fundo: 'casario', som: ['vento'],
      texto: '“What a generous welcome, he thought, staring at the locked gate.” A frase diz recepção generosa; a cena mostra um portão trancado. O choque entre as duas deixa ler ironia no pensamento dele. É dele: não prova que o autor despreze a cidade inteira.',
      gancho: 'Quem está falando agora?', camera: { ang: -4, alt: 15, dist: 12.2, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Locked gate', em: [1.2, 2.6, -.3], nota: 'O que se vê: grade alta, corrente e cadeado.' }, { t: 'He thought', em: [-1.9, 2.45, .3], nota: 'O pensamento diz o contrário do que os olhos veem.' }],
      cena: k => { k.com('pedra', () => { for (const x of [-.1, 2.5]) { k.bloco('#b8b0a0', [x, 0, -.4], [.4, 2, .4]); k.bloco('#a8a090', [x, 2, -.4], [.5, .1, .5]); } }); k.com('metal', () => { for (let i = 0; i < 11; i++) { const x = .2 + i * .2, h = 1.6 + Math.sin(i / 10 * Math.PI) * .25; k.viga('#22272c', [x, .05, -.4], [x, h, -.4], .02, 8); k.cone('#c8a050', [x, h, -.4], .035, .12, 10); } for (const y of [.35, 1.35]) k.viga('#22272c', [.1, y, -.4], [2.3, y, -.4], .025, 8); for (let i = 0; i < 7; i++) k.anel('#8a9298', [1 + i * .065, .86 + Math.sin(i) * .03, -.35], .045, .013, [0, i, 0]); k.bloco('#c8a050', [1.2, .62, -.33], [.18, .18, .07]); k.anel('#8a9298', [1.2, .82, -.33], .065, .018, [0, 0, 0], Math.PI); }); k.pessoa([-1.6, 0, .4], { ...eu(0), rot: 1.2, mao: 'mala' }); balao(k, 'how generous…', [-1.7, 1.5, .3], { w: 1.6, h: .38, pensa: true }); k.arvore([-3, 0, -1], 1.1); },
    },
    {
      trilho: 'Disse e pensou', quando: 'Said, thought', onde: 'Sala dividida', titulo: ['Entre aspas', 'ou por dentro'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“I trust him,” Nora said: declaração direta, dita em voz alta; o narrador conta que ela falou, e não que foi sincera. “Nora thought she could trust him”: pensamento atribuído a ela, e could pode ser só o passado de can, sem dúvida nenhuma. Aspas, said e thought mudam a porta.',
      gancho: 'E o que ela não viu?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Said', em: [-1.6, 2.65, .1], nota: 'Todos ouvem. Se é verdade, a frase não garante.' }, { t: 'Thought', em: [1.7, 2.65, .1], nota: 'Só o leitor escuta: a porta é a da cabeça dela.' }],
      cena: k => { k.com('liso', () => k.bloco('#d8c8a0', [0, .035, 0], [.04, .012, 2.2])); k.pessoa([-1.8, 0, .2], { ...eu(1), rot: .5, braco: 'alto' }); balao(k, '“I trust him.”', [-1.7, 1.6, .1], { w: 1.65, h: .42 }); k.pessoa([-.7, 0, .5], { ...eu(6), rot: -1.2 }); k.pessoa([1.7, 0, .2], { ...eu(1), rot: -.3 }); balao(k, 'can I trust him', [1.7, 1.6, .1], { w: 1.7, h: .42, pensa: true }); k.cadeira([2.7, 0, -.2], -.6, 1.2); },
    },
    {
      trilho: 'As mãos', quando: 'Seemed to Nora', onde: 'Mesa de jantar', titulo: ['Parecia calmo', 'a quem olhava'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“He seemed calm to Nora, but she could not see his hands.” Seemed, parecia; to Nora, para ela. A impressão tem um ponto de vista e um limite, e a segunda oração mostra qual: as mãos, fora do alcance dela. Quem responde que ele estava calmo trocou aparência por certeza.',
      gancho: 'E a sala que engole?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Seemed calm', em: [1.5, 1.95, 0], nota: 'O rosto que Nora vê, do outro lado da mesa.' }, { t: 'His hands', em: [2.3, .95, .8], nota: 'Escondidas: o leitor sabe que ela não as vê.' }],
      cena: k => { k.mesa([0, 0, 0], 2.2, .9, { h: .55, pano: '#e8e0d0' }); k.com('liso', () => { for (const x of [-.7, .7]) k.cilindro('#fbfaf5', [x, .61, 0], .2, .02, .23, 32); }); k.cadeira([-1.6, 0, 0], Math.PI / 2, 1.2); k.pessoa([-1.55, .05, .02], { ...eu(1), sentada: true, rot: 1.5 }); k.cadeira([1.6, 0, 0], -Math.PI / 2, 1.2); k.pessoa([1.55, .05, .02], { ...eu(0), sentada: true, rot: -1.5 }); k.foco = { em: [0, 1.7, 1], forca: 10, cor: '#ffc880' }; },
    },
    {
      trilho: 'Engolir palavras', quando: 'Imagem e sequência', onde: 'Salão vazio', titulo: ['A sala', 'não tem boca'], luz: 'noite', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: '“The room swallowed her words” é imagem: a fala ficou sem resposta ou foi abafada. E “After she left, he cried” dá a ordem dos fatos; after não prova a causa do choro. O narrador também não é o autor. Cada conclusão precisa de uma pista que esteja de fato na página.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Her words', em: [.3, 2.35, .1], nota: 'Saem da boca e somem antes de chegar à parede.' }, { t: 'After she left', em: [2.4, 1.95, .1], nota: 'Depois que ela saiu: ordem, e não motivo.' }],
      cena: k => { k.pessoa([-1.6, 0, .2], { ...eu(1), rot: 1, braco: 'alto' }); ['words', 'words', 'words'].forEach((t, i) => k.vivo(() => k.placa(t, [0, 0, 0], { w: .8 - i * .2, h: .3 - i * .07, fundo: ['#fbf5e6', '#b8b0a8', '#6a645e'][i], tinta: '#2a2430' }), (g, n) => g.position.set(-.8 + i * .85, 1.25 + i * .22 + Math.sin(n + i) * .04, .1))); k.cadeira([2.4, 0, .1], -.7, 1.25); k.pessoa([2.4, .05, .13], { ...eu(0), sentada: true, rot: -.7 }); k.foco = { em: [-1.3, 2.2, 1.4], forca: 11, cor: '#ffe0b0' }; },
    },
  ],
};

export const bacterias: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-bacteria', nome: 'Bacteria', materia: 'ingles',
  fecho: 'Quem se tornou resistente? Procure o referente: na frase, são as bactérias.',
  atos: [
    {
      trilho: 'Uma ou muitas', quando: 'Bacterium, bacteria', onde: 'Lâmina ampliada', titulo: ['Bacterium is,', 'bacteria are'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Bacteria are single-celled organisms; their cells do not have a membrane-bound nucleus.” Bacterium é singular, com is; bacteria é plural, com are. A definição vem logo depois do termo: organismos de uma célula só, sem núcleo delimitado por membrana. Their retoma bacteria.',
      gancho: 'E se o remédio não matar todas?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Bacterium', em: [-1.9, 2.25, -.2], nota: 'Uma só: concorda com is. Repare no final -um.' }, { t: 'Bacteria', em: [1.5, 2.25, -.2], nota: 'Várias: concordam com are, embora não haja um s.' }],
      cena: k => { k.com('vidro', () => { k.bloco('#cfe4ea', [-1.9, 0, 0], [1.5, .06, 1.3]); k.bloco('#cfe4ea', [1.3, 0, 0], [3, .06, 1.3]); }); bacilo(k, '#5aa070', [-1.9, .3, 0], .65, .19, .2); for (let i = 0; i < 9; i++) bacilo(k, ['#5aa070', '#6ab080', '#4a9068'][i % 3], [.2 + (i % 3) * 1.05 + (Math.floor(i / 3) % 2) * .3, .2 + (i % 2) * .05, -.45 + Math.floor(i / 3) * .42], .36, .1, i * .9); k.placa('is', [-1.9, 1.1, -.8], { w: .8, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('are', [1.5, 1.1, -.8], { w: .9, h: .42, fundo: VERDE, tinta: PAPEL, pes: true }); k.pessoa([-.55, 0, .5], { ...jaleco(1, .7), mao: 'livro' }); },
    },
    {
      trilho: 'As que ficaram', quando: 'Survive exposure', onde: 'Dentro da placa', titulo: ['Caíram muitas,', 'sobraram estas'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Some bacteria survive antibiotic exposure.” Some: algumas. O antibiótico atua sobre alvos bacterianos específicos, e a exposição pode favorecer as variantes que resistem. Elas já eram diferentes; o remédio apenas tirou as outras do caminho. Isso é seleção.',
      gancho: 'O que as sobreviventes fazem?', camera: { ang: -4, alt: 18, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Antibiotic', em: [-2.2, 1.95, .1], nota: 'Age sobre alvos que são próprios das bactérias.' }, { t: 'Some survive', em: [1.2, 1.35, .2], nota: 'As vermelhas: poucas, e ainda de pé na placa.' }],
      cena: k => { k.com('vidro', () => { k.cilindro('#dfeaec', [.5, 0, 0], 1.95, .07, 1.95, 56); }); k.com('liso', () => { k.anel('#c8dade', [.5, .1, 0], 1.95, .05); k.cilindro('#f0e0b8', [.5, .07, 0], 1.86, .02, 1.86, 56); }); for (let i = 0; i < 20; i++) { const r = 1.6 * Math.sqrt((i + .5) / 20), a = i * 2.4, v = i === 4 || i === 9 || i === 15; bacilo(k, v ? '#c8382a' : '#b8bcb4', [.5 + Math.cos(a) * r, v ? .24 : .15, Math.sin(a) * r], v ? .36 : .28, v ? .1 : .055, i); } k.em([-2.3, 0, .1], () => { k.com('pintura', () => { k.viga('#e8e8e4', [0, .3, 0], [0, .62, 0], .2, 26); k.esfera('#e8e8e4', [0, .3, 0], .2, [1, 1, 1], 3); k.viga('#3a7ab0', [0, .62, 0], [0, .95, 0], .205, 26); k.esfera('#3a7ab0', [0, .95, 0], .205, [1, 1, 1], 3); }); }, 0, 1.1); },
    },
    {
      trilho: 'As sobreviventes', quando: 'These survivors… so', onde: 'A mesma placa, depois', titulo: ['Quem resiste', 'se multiplica'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“These survivors can reproduce, so the resistant population may increase.” These survivors retoma as que sobreviveram; so traz a consequência; may guarda a possibilidade. A população resistente pode aumentar: não diz sempre, não dá prazo, e não fala de paciente nenhum.',
      gancho: 'Então quem ficou resistente?', camera: { ang: 4, alt: 18, dist: 12, alvo: [0, .8, 0] },
      rotulos: [{ t: 'These survivors', em: [-1.7, 1.35, .1], nota: 'As três de antes: é delas que a frase fala.' }, { t: 'May increase', em: [1.7, 1.35, .1], nota: 'Agora são muitas. Pode aumentar, diz o verbo.' }],
      cena: k => { for (const x of [-1.8, 1.6]) { const r = x < 0 ? 1.05 : 1.5; k.com('vidro', () => k.cilindro('#dfeaec', [x, 0, 0], r, .07, r, 52)); k.com('liso', () => { k.anel('#c8dade', [x, .1, 0], r, .045); k.cilindro('#f0e0b8', [x, .07, 0], r - .07, .02, r - .07, 52); }); } for (let i = 0; i < 3; i++) bacilo(k, '#c8382a', [-1.8 + Math.cos(i * 2.1) * .45, .22, Math.sin(i * 2.1) * .45], .36, .1, i); for (let i = 0; i < 24; i++) { const r = 1.25 * Math.sqrt((i + .5) / 24), a = i * 2.4; bacilo(k, i % 3 ? '#c8382a' : '#d85040', [1.6 + Math.cos(a) * r, .2, Math.sin(a) * r], .28, .085, i); } k.seta('#c8a050', [-.68, .45, .1], [.02, .45, .1], .06); k.pessoa([-.33, 0, -1.7], jaleco(6, 0)); },
    },
    {
      trilho: 'O doente, não', quando: 'Referente', onde: 'Enfermaria', titulo: ['A resistência', 'não é do paciente'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'A resistência pertence às bactérias e às populações que crescem, e não ao corpo de quem está doente. Ler que o paciente ficou resistente é errar o referente. Na dúvida, volte ao sujeito: quem sobreviveu, quem se reproduziu, quem aumentou? A resposta é a mesma nas três.',
      gancho: 'E contra vírus, serve?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'The patient', em: [-1.6, 1.75, .1], nota: 'Continua o mesmo: não foi ele que mudou. Nada nele.' }, { t: 'Resistant', em: [1.8, 2.45, -.2], nota: 'O adjetivo é delas: das bactérias que ficaram.' }],
      cena: k => { cama(k, -1.6, .1, { c: '#8ab8c0', quem: eu(0) }); k.com('metal', () => { k.viga('#c4ccd0', [-2.75, 0, -.5], [-2.75, 1.7, -.5], .025, 10); k.viga('#c4ccd0', [-2.75, 1.7, -.5], [-2.5, 1.7, -.5], .02, 8); }); k.com('vidro', () => k.bloco('#d8ecf0', [-2.5, 1.3, -.5], [.2, .34, .08])); k.com('metal', () => { k.anel('#3a4046', [1.8, 1.4, -.3], .75, .06, [0, 0, 0]); k.viga('#6a4630', [1.32, .86, -.3], [.92, .4, -.25], .06, 16); }); k.com('liso', () => k.cilindro('#eef4ea', [1.8, 1.4, -.36], .74, .02, .74, 48, [Math.PI / 2, 0, 0])); k.com('pintura', () => { for (let i = 0; i < 4; i++) { const x = 1.5 + (i % 2) * .55, y = 1.15 + Math.floor(i / 2) * .45; k.viga('#c8382a', [x - .13, y, -.28], [x + .13, y + (i % 2 ? .12 : -.08), -.28], .09, 18); k.esfera('#c8382a', [x - .13, y, -.28], .09, [1, 1, 1], 2); k.esfera('#c8382a', [x + .13, y + (i % 2 ? .12 : -.08), -.28], .09, [1, 1, 1], 2); } }); k.pessoa([.35, 0, .3], jaleco(1, -1)); },
    },
    {
      trilho: 'If e may', quando: 'Recomendação', onde: 'Consultório', titulo: ['Se for bacteriana,', 'pode considerar'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“If the infection is bacterial, a clinician may consider an antibiotic; this does not apply to viruses.” If restringe; may consider não obriga. Vírus não têm os alvos bacterianos em que esses remédios atuam. E um efeito visto in vitro não se transfere direto a todas as pessoas.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Bacterial', em: [-1.7, 2.35, -.4], nota: 'A chave encaixa: há alvo para o remédio agir.' }, { t: 'Viruses', em: [1.8, 2.35, -.4], nota: 'Não há fechadura ali: does not apply. O remédio não age.' }],
      cena: k => { k.com('marmore', () => { for (const x of [-1.7, 1.8]) k.cilindro('#e0dccf', [x, 0, -.5], .55, .6, .48, 36); }); bacilo(k, '#5aa070', [-1.7, .95, -.5], .75, .27, 0); k.vivo(() => particula(k, '#8a5ac0', '#c89ae0', [0, 0, 0], .36), (g, t) => { g.position.set(1.8, 1.12, -.5); g.rotation.y = t * .4; }); k.mesa([0, 0, .2], 1.3, .7, { h: .5, papeis: 1 }); k.pessoa([0, 0, -.3], jaleco(1, 0)); k.com('pintura', () => { for (let i = 0; i < 3; i++) { k.viga('#f4f4f0', [-.35 + i * .22, .6, .3], [-.27 + i * .22, .6, .3], .035, 14); k.viga('#3a7ab0', [-.27 + i * .22, .6, .3], [-.19 + i * .22, .6, .3], .036, 14); } }); k.pessoa([.9, 0, .7], { ...eu(0), rot: -2.3 }); },
    },
  ],
};

export const virus: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-viruses', nome: 'Viruses', materia: 'ingles',
  fecho: 'Reduce severe disease não é prevent every infection. Responda pelo desfecho estudado.',
  atos: [
    {
      trilho: 'A via', quando: 'Spreads through', onde: 'Vagão cheio', titulo: ['Por onde', 'este vírus passa'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao', 'trem'],
      texto: '“The virus spreads through droplets under the conditions described in the report.” Spread é verbo, espalhar-se, ou nome, disseminação. Through indica a via: gotículas. O final limita as condições. Não descreve todos os vírus, que têm vias de transmissão diferentes.',
      gancho: 'Para onde ele vai?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Droplets', em: [-.2, 1.95, .3], nota: 'As gotículas: neste relatório, a via é esta.' }, { t: 'Host', em: [1.9, 1.95, .2], nota: 'Hospedeiro: quem recebe, e não quem convida.' }],
      cena: k => { k.com('metal', () => { k.bloco('#c8d0d4', [0, 0, -1], [6.4, 2.1, .1]); for (let i = 0; i < 5; i++) k.bloco('#bfe0ea', [-2.5 + i * 1.25, 1, -.94], [.95, .75, .02]); k.viga('#e8b030', [-3.2, 1.8, .1], [3.2, 1.8, .1], .025, 10); for (const x of [-2.6, 0, 2.6]) k.viga('#e8b030', [x, 0, .1], [x, 2.1, .1], .025, 10); k.bloco('#4a7a9a', [0, 0, -.7], [5.6, .3, .4]); }); k.pessoa([-1.5, 0, .3], { ...eu(0), rot: 1.3, braco: 'baixo' }); k.pessoa([1.7, 0, .3], { ...eu(1), rot: -1.2 }); k.pessoa([2.5, 0, .4], { ...eu(6), rot: -.6 }); k.pessoa([-2.6, 0, .5], { ...eu(3), rot: -.5 }); for (let i = 0; i < 16; i++) k.vivo(() => k.com('liso', () => k.esfera('#7ac0e0', [0, 0, 0], .025 + (i % 3) * .012, [1, 1, 1], 2)), (g, t) => { const f = (t * .3 + i / 16) % 1; g.position.set(-1.25 + f * 2.5, .87 - f * f * .25 + Math.sin(i * 2.3) * f * .28, .38 + Math.cos(i * 3) * f * .25); }); },
    },
    {
      trilho: 'Sem oficina', quando: 'Host cell', onde: 'Superfície da célula', titulo: ['Ele precisa', 'da casa dos outros'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Vírus são agentes acelulares: não têm ribossomos próprios para produzir proteínas, e a replicação depende de células hospedeiras. Bactérias são organismos celulares, com estruturas e processos próprios. Tratar as duas palavras como sinônimas desfaz toda a explicação.',
      gancho: 'Por que o antibiótico não serve?', camera: { ang: 0, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Virus', em: [-2, 2.45, 0], nota: 'Chega sem ribossomo: não fabrica nada sozinho.' }, { t: 'Host cell', em: [1.1, 2.45, 0], nota: 'Tem a oficina inteira. É dela que ele depende.' }],
      cena: k => { celula(k, '#e8b8a0', '#a85a6a', [1.1, 1.05, -.3], 1.05); k.com('liso', () => { for (let i = 0; i < 9; i++) k.esfera('#5a7ab0', [.45 + (i % 5) * .3, 1.35 + Math.sin(i * 2) * .3, .52 + Math.cos(i) * .06], .05, [1, 1, 1], 2); }); k.vivo(() => particula(k, '#8a5ac0', '#c89ae0', [0, 0, 0], .33), (g, t) => { const u = Math.min(1, (t % 7) / 4); g.position.set(-2.1 + u * 1.55, 1.55 - u * .3, .1 + u * .3); g.rotation.y = t * .6; }); },
    },
    {
      trilho: 'O alvo errado', quando: 'Do not target', onde: 'Farmácia', titulo: ['Flecha boa,', 'alvo que não há'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Antibiotics target bacterial processes; they do not target viral replication in the same way.” They retoma antibiotics; a negação marca até onde vão. Antibiótico não trata diretamente infecção viral. A palavra target é o alvo: o remédio só acerta onde existe um.',
      gancho: 'E a vacina, previne o quê?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'They', em: [-.1, 1.75, .5], nota: 'Os antibióticos: o pronome aponta para trás.' }, { t: 'Viral', em: [2, 2.35, -.3], nota: 'Sem o alvo bacteriano, a flecha passa direto.' }],
      cena: k => { bacilo(k, '#5aa070', [-2, 1.2, -.4], .8, .3, 0); k.com('metal', () => { k.anel(VERM, [-2, 1.2, -.05], .2, .035, [0, 0, 0]); k.anel(VERM, [-2, 1.2, -.05], .1, .03, [0, 0, 0]); }); k.vivo(() => particula(k, '#8a5ac0', '#c89ae0', [0, 0, 0], .42), (g, t) => { g.position.set(2, 1.3, -.4); g.rotation.y = t * .4; }); k.com('madeira', () => { for (const x of [-2, 2]) k.cilindro('#7a5236', [x, 0, -.4], .3, .7, .24, 28); }); k.seta('#e8e0cc', [-.5, .95, .1], [-1.55, 1.15, 0], .045); k.seta('#8a8680', [.5, .95, .1], [1.2, .5, .5], .045); k.pessoa([0, 0, .1], { ...jaleco(1, 0), braco: 'baixo' }); },
    },
    {
      trilho: 'O desfecho', quando: 'May reduce severe', onde: 'Posto de vacinação', titulo: ['Menos grave', 'não é nunca'], luz: 'dia', chao: 'pedra', fundo: 'bairro', som: ['multidao'],
      texto: 'Frase hipotética: “Preliminary results suggest that the vaccine may reduce severe disease, but further research is needed.” O desfecho é doença grave. Trocar por prevent every infection inventa outro. O texto pode medir hospitalização e nada dizer sobre transmissão: guarde a diferença.',
      gancho: 'Outbreak é quantos?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Vaccine', em: [-1.2, 1.95, .1], nota: 'May reduce: pode reduzir a forma grave da doença.' }, { t: 'Severe disease', em: [2.1, 2.25, -.4], nota: 'O leito vazio: foi isto que o estudo mediu.' }],
      cena: k => { k.com('pano', () => { k.bloco('#f0ece0', [-1.3, 1.75, -.7], [2.6, .08, 1.6]); for (let i = 0; i < 9; i++) k.bloco(i % 2 ? '#f0ece0' : '#3a8a9a', [-2.45 + i * .29, 1.55, .1], [.28, .24, .02]); }); k.com('metal', () => { for (const s of [-2.55, -.05]) k.viga('#8a9298', [s, 0, .08], [s, 1.75, .08], .03, 10); }); k.mesa([-1.3, 0, -.5], 1.6, .5, { h: .5, papeis: 1 }); k.pessoa([-.95, 0, .3], { ...jaleco(1, -1.2), braco: 'baixo' }); k.pessoa([-1.7, 0, .3], { ...eu(6), rot: 1.1 }); for (let i = 0; i < 3; i++) k.pessoa([.15 + i * .5, 0, .6], { ...eu(i), rot: -1.3, esc: i === 2 ? 1.1 : 1.5 }); cama(k, 2.1, -.6, { c: '#e8f0f2' }); },
    },
    {
      trilho: 'O surto', quando: 'Outbreak, mutation', onde: 'Mapa da região', titulo: ['Injury', 'não é injúria'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: 'Outbreak é surto; mutation, mutação; symptoms, sintomas; viruses, o plural. Injury é lesão, e não injúria: outro falso amigo. Um relatório pode descrever a situação de um lugar e de um período. Leve esse recorte até a alternativa, e desconfie da que fala do mundo todo.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Outbreak', em: [-.9, 2.75, -.5], nota: 'O surto está neste ponto do mapa, neste período.' }, { t: 'O relatório', em: [2.1, 1.95, .3], nota: 'Diz onde, quando e com que limite foi medido.' }],
      cena: k => { tela(k, [-.2, .55, -.75], 4.4, 1.9, w => { w.chapa('#7aa070', [[-1.9, .3], [-1.2, 1.6], [-.2, 1.75], [.7, 1.5], [1.8, 1.65], [1.95, .7], [1.1, .2], [-.4, .35]], [0, 0, .01], 0, .015); for (const [x, y, r] of [[-.75, 1.05, .3], [-.4, .75, .16], [-1.1, .75, .13]] as const) w.esfera(VERM, [x, y, .03], r, [1, 1, .08], 3); for (let i = 0; i < 6; i++) w.esfera('#f4efe2', [.3 + i * .27, .7 + Math.sin(i * 2) * .4, .035], .04, [1, 1, .4], 2); }, { fundo: '#3a6a8a' }); k.pessoa([1.9, 0, .4], { ...jaleco(1, -2.4), mao: 'livro' }); posto(k, -2.3, .5, eu(0), true); k.foco = { em: [0, 2.3, 1.6], forca: 12, cor: '#ffeacc' }; },
    },
  ],
};

export const discriminacao: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-discrimination-against-women', nome: 'Discrimination Against Women', materia: 'ingles',
  fecho: 'Quem relatou, quem avaliou, quem propôs? Cada verbo devolve a frase ao seu dono.',
  atos: [
    {
      trilho: 'A reunião', quando: 'Several women', onde: 'Porta da sala técnica', titulo: ['Do lado de fora', 'da decisão'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Several women described being excluded from technical meetings.” Several são várias, e não todas; described marca relato. O obstáculo é o acesso desigual à participação técnica. A frase não diz que toda mulher foi excluída de toda reunião: guardar o alcance não diminui o que elas contam.',
      gancho: 'O que diz o relatório?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Several women', em: [-1.9, 1.95, .5], nota: 'Várias, com nome e relato: a frase parte delas.' }, { t: 'Technical meetings', em: [1.6, 2.15, 0], nota: 'Aqui se decide, e a porta está fechada para elas.' }],
      cena: k => { k.com('reboco', () => { for (let i = 0; i < 2; i++) k.bloco('#d8dcdc', [-.35, 0, -1.25 + i * 1.75], [.1, 1.9, .75]); }); k.com('madeira', () => k.bloco('#7a5236', [-.35, 0, -.38], [.07, 1.75, .95])); k.mesa([1.6, 0, 0], 2, .85, { h: .5, papeis: 4 }); for (let i = 0; i < 4; i++) k.pessoa([.95 + (i % 2) * 1.25, 0, i < 2 ? -.6 : .65], { ...eu(i * 2), cabelo: undefined, saia: undefined, calca: '#3a4048', rot: i < 2 ? 0 : Math.PI }); for (let i = 0; i < 3; i++) k.pessoa([-2.6 + i * .65, 0, .1 + (i % 2) * .4], { ...eu([1, 3, 5][i]), cabelo: 'longo', rot: 1.3, mao: i === 1 ? 'livro' : undefined }); },
    },
    {
      trilho: 'O relatório', quando: 'Calls unfair, argues', onde: 'Mesa de leitura', titulo: ['Relatar,', 'avaliar, propor'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“The report calls this practice unfair and argues that invitation rules should be reviewed.” Unfair é juízo; argues atribui a defesa ao relatório; should be reviewed é proposta. Ainda não aconteceu. Três gestos numa frase, e a questão costuma perguntar por só um deles.',
      gancho: 'E a voz passiva?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Unfair', em: [-1.7, 2.65, -.4], nota: 'Avaliação: a opinião é do relatório, está dito.' }, { t: 'Should be reviewed', em: [1.6, 2.65, -.4], nota: 'Proposta: as regras deveriam ser revistas.' }],
      cena: k => { folhao(k, [-1.7, .4, -.5], { w: 1.3, h: 1.6, linhas: 10, marcas: { 2: '#f0a8a0', 3: '#f0a8a0' } }); folhao(k, [1.6, .4, -.5], { w: 1.3, h: 1.6, linhas: 10, marcas: { 6: '#a8d8b0', 7: '#a8d8b0' } }); k.pessoa([-.1, 0, .2], { ...eu(1), rot: .3, mao: 'livro' }); k.pessoa([2.7, 0, .4], { ...eu(6), rot: -1.2 }); k.pessoa([-2.8, 0, .4], { ...eu(3), rot: 1.1 }); },
    },
    {
      trilho: 'Mesmo currículo', quando: 'Less likely', onde: 'Escada da promoção', titulo: ['Qualificação igual,', 'chance menor'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Trecho hipotético: “Women with similar qualifications were less likely to be promoted.” Menos prováveis, e não impossibilitadas. Similar qualifications monta a comparação que importa. A diferença pede investigação; a frase, sozinha, ainda não prova a causa.',
      gancho: 'Quem analisou os pedidos?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Similar', em: [-2.2, 1.95, .5], nota: 'O mesmo currículo na mão, os mesmos anos de estudo.' }, { t: 'Less likely', em: [1.7, 2.95, -.4], nota: 'No alto, menos delas chegaram: menor chance.' }],
      cena: k => { k.com('marmore', () => { for (let i = 0; i < 4; i++) k.bloco(i % 2 ? '#e0dccf' : '#d2ccbc', [-.6 + i * .85, 0, -.5], [.85, .3 + i * .32, 1.2]); }); k.pessoa([1.95, 1.26, -.75], { ...eu(0), rot: -.2 }); k.pessoa([1.95, 1.26, -.25], { ...eu(2), esc: 1.5, rot: -.2 }); k.pessoa([1.1, .94, -.5], { ...eu(6), rot: 1.2 }); k.pessoa([-.6, .3, -.5], { ...eu(1), rot: 1.2, mao: 'livro' }); k.pessoa([-1.6, 0, .3], { ...eu(3), cabelo: 'longo', rot: 1.2, mao: 'livro' }); k.pessoa([-2.4, 0, .1], { ...eu(5), cabelo: 'longo', rot: 1.2, mao: 'livro' }); },
    },
    {
      trilho: 'By a panel', quando: 'Were reviewed', onde: 'Banca sem nomes', titulo: ['O agente aparece', 'sem rosto'], luz: 'inverno', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: '“Their applications were reviewed by a panel, although the report does not identify its members.” Were reviewed é passiva: os pedidos recebem a ação; by a panel mostra quem agiu, sem dizer quem são. Não se pode concluir, daí, a intenção de cada um. Falta a informação, e o texto avisa.',
      gancho: 'E se perguntarmos a elas?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A panel', em: [0, 2.05, -.4], nota: 'Três cadeiras ocupadas, e nenhum nome na placa.' }, { t: 'Applications', em: [1.9, 1.35, .5], nota: 'Os pedidos: sofrem a ação de ser analisados.' }],
      cena: k => { k.mesa([0, 0, -.2], 3.2, .8, { h: .55, pano: '#5a6a78', papeis: 3 }); for (let i = 0; i < 3; i++) { k.pessoa([-1.05 + i * 1.05, 0, -.75], { ...eu([0, 6, 2][i]), esc: 1.55, cor: '#6a7078', calca: '#4a5058', rot: 0 }); k.com('liso', () => k.bloco('#f4efe2', [-1.05 + i * 1.05, .62, .08], [.6, .18, .03])); } k.com('liso', () => { for (let i = 0; i < 9; i++) k.bloco('#fbf7ea', [1.95 + (i % 2) * .02, .5 + i * .022, .45], [.45, .018, .34], [0, i * .15, 0]); }); k.com('madeira', () => k.bloco('#7a5236', [1.95, 0, .45], [.55, .5, .45])); k.pessoa([-2.4, 0, .5], { ...eu(1), rot: 1.6 }); },
    },
    {
      trilho: 'O horário', quando: 'Some said, may improve', onde: 'Saída da creche', titulo: ['Reunião às seis,', 'creche às seis'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'sino'],
      texto: 'Estudo de entrevistas, hipotético: “some participants said that caregiving schedules limited their attendance”. Os autores “suggest that flexible meeting times may improve participation”. Some não é all; said é relato; may não garante. E may discourage não é o mesmo que prevents.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.4, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Caregiving', em: [-1.5, 1.75, .5], nota: 'Buscar, dar banho, jantar: o cuidado tem hora.' }, { t: 'Attendance', em: [2, 2.55, -.4], nota: 'A reunião começa na mesma hora, do outro lado.' }],
      cena: k => { k.casa([-2.4, 0, -1.1], { esc: .9, parede: '#e8c860' }); k.placa('day care', [-1.1, 1, -.9], { w: 1.1, h: .32, fundo: VERM, tinta: PAPEL, pes: true }); k.pessoa([-1.3, 0, .4], { ...eu(1), rot: 1.2, mao: 'mala', andando: true }); k.pessoa([-1.75, 0, .55], { ...eu(2), esc: .9, rot: 1.2, andando: true }); k.relogio([.35, 1.75, -.7], .36, 6); k.com('metal', () => k.viga('#3a4046', [.35, 0, -.75], [.35, 1.75, -.75], .04)); k.predio([2.2, 0, -1.6], 1.9, { w: 1.6, cor: '#8a9aa8', luz: true }); k.placa('meeting', [2, .95, -.6], { w: 1.2, h: .34, fundo: AZUL, tinta: PAPEL, pes: true }); for (let i = 0; i < 3; i++) k.pessoa([1.4 + i * .6, 0, .35], { ...eu(i * 2), rot: Math.PI, esc: 1.35 }); },
    },
  ],
};

export const autonomia: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-women-empowerment', nome: 'Women Empowerment', materia: 'ingles',
  fecho: 'Estar na sala é attendance. Decidir o que a sala faz é outra medida.',
  atos: [
    {
      trilho: 'Mais que presença', quando: 'Rather than', onde: 'Cooperativa', titulo: ['Quem segura', 'o livro-caixa'], luz: 'dia', chao: 'pedra', fundo: 'casario', som: ['multidao'],
      texto: '“The program aims to expand women’s control over financial decisions, rather than simply increase attendance at meetings.” Aims to anuncia finalidade; control over diz autonomia; rather than recusa a meta menor, a de só comparecer. Finalidade, porém, ainda não é resultado.',
      gancho: 'Treinar já resolve?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Control', em: [1.5, 1.95, 0], nota: 'Ela decide para onde vai o dinheiro do grupo.' }, { t: 'Attendance', em: [-2, 1.95, .2], nota: 'Presença: ouvir a decisão que outros já tomaram.' }],
      cena: k => { for (let i = 0; i < 4; i++) k.pessoa([-2.6 + (i % 2) * .8, 0, -.4 + Math.floor(i / 2) * .75], { ...eu([1, 3, 5, 7][i]), cabelo: 'longo', rot: 1.1 }); k.mesa([1.5, 0, .2], 2, .8, { h: .5 }); k.livro([1.45, .56, .25], .3, VERDE, 0); k.moedas([2.15, .56, .2], 7, '#e0b040', .13); k.moedas([.75, .56, .25], 4, '#e0b040', .13); k.pessoa([1.5, 0, -.35], { ...eu(1), rot: 0, braco: 'baixo' }); k.pessoa([2.7, 0, .3], { ...eu(3), cabelo: 'longo', rot: -1.3 }); k.sacos(4, [2.7, -1], .35); },
    },
    {
      trilho: 'Uma barreira fica', quando: 'If… but… may', onde: 'Duas portas', titulo: ['A primeira abriu,', 'a segunda não'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“If women gain access to training but cannot influence hiring decisions, one barrier may remain.” If põe a condição; but opõe acesso e influência; may deixa possível a barreira que sobra. A frase não despreza a formação: mostra que ela pode não bastar.',
      gancho: 'Participar é decidir?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Training', em: [-1.5, 2.65, -.5], nota: 'Aberta: o acesso à formação foi conquistado.' }, { t: 'Hiring', em: [1.5, 2.65, -.5], nota: 'Ainda trancada: quem contrata está lá dentro.' }],
      cena: k => { k.com('reboco', () => k.bloco('#dcd6c8', [0, 0, -.9], [5.6, 2.2, .3])); porta(k, -1.5, -.72, { c: VERDE, aberta: true, w: 1.1, h: 1.6 }); porta(k, 1.5, -.72, { c: VERM, cadeado: true, w: 1.1, h: 1.6 }); k.placa('training', [-1.5, 1.82, -.7], { w: 1.2, h: .3, fundo: VERDE, tinta: PAPEL }); k.placa('hiring', [1.5, 1.82, -.7], { w: 1.1, h: .3, fundo: VERM, tinta: PAPEL }); k.pessoa([-.6, 0, .2], { ...eu(1), rot: 1.3, andando: true, mao: 'livro' }); k.pessoa([.35, 0, .3], { ...eu(3), cabelo: 'longo', rot: 1.2, mao: 'livro' }); k.pessoa([2.4, 0, .3], { ...eu(5), cabelo: 'longo', rot: -2.4, braco: 'alto' }); },
    },
    {
      trilho: 'While', quando: 'Contraste', onde: 'Assembleia', titulo: ['Mais cadeiras,', 'a mesma caneta'], luz: 'tarde', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'While pode dizer enquanto ou marcar contraste: a participação aumentou, mas o poder de decidir pode não ter acompanhado. Unless vale a menos que, e traz uma negação escondida na condição. Antes de escolher a alternativa, pergunte o que cada conector está opondo.',
      gancho: 'O que o número mede?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Participation', em: [-1.4, 1.85, .5], nota: 'A plateia encheu: mais mulheres presentes na sala.' }, { t: 'Decision', em: [2, 2.35, -.4], nota: 'A caneta continua com quem já estava à mesa.' }],
      cena: k => { for (let i = 0; i < 8; i++) { const x = -2.7 + (i % 4) * .8, z = -.1 + Math.floor(i / 4) * .8; k.cadeira([x, 0, z], 1.4, 1); k.pessoa([x, .03, z], { ...eu(i * 2 + 1), cabelo: 'longo', esc: 1.3, sentada: true, rot: 1.4 }); } k.mesa([2, 0, -.2], 1.4, .8, { h: .55, papeis: 1 }); k.pessoa([2.1, 0, -.75], { ...eu(6), rot: -.2, braco: 'baixo' }); k.com('metal', () => k.viga('#c8a050', [1.85, .64, .02], [2.02, .9, .04], .018, 10, .03)); },
    },
    {
      trilho: 'Entre as ouvidas', quando: 'Among, some still', onde: 'Roda de entrevista', titulo: ['Mais treino,', 'sem mando no horário'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['passaros', 'multidao'],
      texto: 'Hipotético: “Among the women interviewed, more reported access to training, but some still lacked control over their schedules.” Among delimita quem foi ouvida; more compara; some guarda as que seguem com barreira. Sem a base anterior, não se calcula diferença alguma.',
      gancho: 'E as palavras que julgam?', camera: { ang: 4, alt: 17, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Among', em: [-1.6, 1.85, .1], nota: 'Só este círculo: o dado não fala do país inteiro.' }, { t: 'Schedules', em: [2.3, 2.35, -.5], nota: 'O horário ainda é marcado por outra pessoa.' }],
      cena: k => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .3; k.pessoa([-.5 + Math.cos(a) * 1.35, 0, Math.sin(a) * .8], { ...eu(i * 2 + 1), cabelo: 'longo', sentada: true, rot: Math.atan2(-Math.cos(a) * 1.35, -Math.sin(a) * .8) }); } k.pessoa([1.6, 0, .6], { ...eu(6), rot: -1.3, mao: 'livro' }); k.relogio([2.3, 1.6, -.7], .34, 8); k.com('metal', () => k.viga('#3a4046', [2.3, 0, -.75], [2.3, 1.6, -.75], .035)); k.arvore([-2.8, 0, -1.2], 1.2); },
    },
    {
      trilho: 'Persistent', quando: 'Linguagem avaliativa', onde: 'Praça', titulo: ['O adjetivo', 'também argumenta'], luz: 'tarde', chao: 'pedra', fundo: 'metropole', som: ['multidao'],
      texto: 'Persistent barriers avalia: procure o que sustenta, sem inventar medida. Significant pode ser só relevante, e não estatística. Em “Participants called the policy unfair”, o juízo é das participantes. E descrever a discriminação não é apoiá-la: veja a voz, os verbos e as consequências.',
      gancho: '', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Persistent', em: [1.6, 2.35, -.3], nota: 'Persistentes: o muro continua, e alguém o avalia.' }, { t: 'Participants', em: [-1.6, 2.65, .1], nota: 'Unfair é a voz delas, citada pelo autor do texto.' }],
      cena: k => { k.com('tijolo', () => { for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) if (!(j > 5 && i < 2) && !(j > 4 && i < 1)) k.bloco('#a85a3c', [.75 + i * .36 + (j % 2) * .17, j * .19, -.4], [.34, .175, .26]); }); for (let i = 0; i < 5; i++) k.pessoa([-2.6 + i * .62, 0, .15 + (i % 2) * .35], { ...eu(i * 2 + 1), cabelo: 'longo', rot: .9, mao: i === 1 ? 'cartaz' : undefined, braco: i === 3 ? 'alto' : undefined }); k.pessoa([1.2, 0, .3], { ...eu(1), rot: 2.8, mao: 'martelo' }); k.com('tijolo', () => { for (let i = 0; i < 4; i++) k.bloco('#a85a3c', [.4 + i * .3, .01, .75 + (i % 2) * .15], [.34, .17, .22], [0, i, 0]); }); },
    },
  ],
};

export const digital: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-digital-technology', nome: 'Digital Technology', materia: 'ingles',
  fecho: 'Conexão, aparelho, lugar: o texto que promete benefício também escreve a condição.',
  atos: [
    {
      trilho: 'O empréstimo', quando: 'Can… but', onde: 'Biblioteca pública', titulo: ['Emprestar', 'internet'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['multidao'],
      texto: '“A public library lends mobile hotspots to local residents. This can help them attend online classes, but access also depends on a suitable device and a quiet place to study.” This retoma o empréstimo; them, os moradores. Can é potencial; but traz o que ainda falta.',
      gancho: 'E a aula cabe no aparelho?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Lends', em: [-1.5, 2.35, -.3], nota: 'A biblioteca empresta: é o sujeito da ação toda.' }, { t: 'A quiet place', em: [1.9, 1.95, .2], nota: 'Sem mesa e sem silêncio, o sinal não basta.' }],
      cena: k => { for (let i = 0; i < 3; i++) k.estante([-2.4 + i * 1.6, 0, -1.4], 1.5, 2, 0); k.com('madeira', () => { k.bloco('#8a5f3c', [-1.5, 0, 0], [2, .55, .5]); k.bloco('#a8784a', [-1.5, .55, 0], [2.1, .05, .6]); }); k.com('liso', () => { for (let i = 0; i < 3; i++) { k.bloco('#22272c', [-2 + i * .4, .6, .08], [.24, .06, .16]); } }); for (let i = 0; i < 3; i++) k.luzinha('#60e090', [-2 + i * .4, .665, .1], .018); k.pessoa([-1.5, 0, -.45], { ...eu(6), rot: 0, braco: 'baixo' }); k.pessoa([-.6, 0, .7], { ...eu(1), rot: -2.5 }); posto(k, 1.9, .1, eu(0), true); },
    },
    {
      trilho: 'Três conectores', quando: 'However, therefore', onde: 'Escola', titulo: ['O arquivo', 'emagreceu'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“The school offers downloadable lessons; however, students must have enough storage. It therefore provides compressed files, whereas live lessons still require a stable connection.” However opõe; therefore responde; whereas compara baixar e assistir ao vivo. It é a escola.',
      gancho: 'Funcionou? Quem disse?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'However', em: [-1.9, 2.55, -.2], nota: 'A aula inteira não cabe na memória do aparelho.' }, { t: 'Therefore', em: [1.4, 1.95, 0], nota: 'Por isso a escola oferece o arquivo comprimido.' }],
      cena: k => { k.com('pintura', () => { k.bloco(VERM, [-1.9, .02, -.4], [1.5, 1.5, .8]); k.bloco('#fbf7ea', [-1.9, .55, .02], [1, .55, .02]); }); k.placa('lesson', [-1.9, .68, .04], { w: .95, h: .3, fundo: PAPEL, tinta: '#2a2420' }); k.com('metal', () => { for (const s of [-1, 1]) k.bloco('#7a868c', [.1 + s * .38, 0, -.4], [.12, 1.5, .7]); k.bloco('#5a6268', [.1, 1.5, -.4], [.95, .16, .8]); }); k.vivo(() => k.com('metal', () => { k.bloco('#8a9298', [0, 0, 0], [.62, .14, .62]); k.cilindro('#c4ccd0', [0, .14, 0], .08, .7, .08, 20); }), (g, t) => g.position.set(.1, .62 + Math.abs(Math.sin(t * .9)) * .35, -.4)); k.com('pintura', () => { k.bloco(VERDE, [.1, 0, -.4], [.5, .38, .5]); k.bloco(VERDE, [1.4, .02, 0], [.55, .5, .4]); }); k.placa('.zip', [1.4, .17, .22], { w: .45, h: .22, fundo: PAPEL, tinta: '#2a2420' }); k.pessoa([2.5, 0, .3], { ...eu(0), rot: -1.2, braco: 'baixo' }); k.pessoa([-.8, 0, .6], { ...eu(1), rot: 1 }); },
    },
    {
      trilho: 'O levantamento', quando: 'Some respondents', onde: 'Catálogo da biblioteca', titulo: ['Mais fácil', 'para quem respondeu'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Hipotético: “Some respondents reported easier searches; the authors suggest that the redesigned page may have helped.” Survey é levantamento; respondents, quem respondeu. O relato de facilidade não mede sozinho o efeito da página: prática, aparelho e seleção dos visitantes também influem.',
      gancho: 'E as palavras parecidas?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'The redesigned page', em: [-1.4, 2.6, -.5], nota: 'May have helped: pode ter ajudado, dizem os autores.' }, { t: 'Some', em: [1.6, 1.95, .3], nota: 'Mãos levantadas: algumas. As outras contam também.' }],
      cena: k => { tela(k, [-1.4, .65, -.7], 2.5, 1.45, w => { w.bloco(AZUL, [0, 1.18, .02], [2.3, .16, .015]); w.bloco('#ffffff', [0, .92, .02], [1.7, .17, .015]); w.anel('#4a5058', [.7, 1, .035], .045, .012, [0, 0, 0]); for (let i = 0; i < 3; i++) { w.bloco([VERM, VERDE, OURO][i], [-.78, .18 + i * .22, .02], [.16, .16, .015]); w.bloco('#8a949c', [.12, .23 + i * .22, .02], [1.35, .045, .015]); } }, { fundo: '#eef2f4' }); for (let i = 0; i < 6; i++) k.pessoa([.5 + (i % 3) * .85, 0, -.35 + Math.floor(i / 3) * .85], { ...eu(i), rot: -1.2, braco: i === 0 || i === 4 ? 'alto' : undefined, esc: 1.4 }); k.pessoa([-2.8, 0, .5], { ...eu(6), rot: 1.2, mao: 'livro' }); },
    },
    {
      trilho: 'Três falsos amigos', quando: 'Currently, sensible', onde: 'Escritório', titulo: ['Eventually', 'chega no fim'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Currently, some workers use shared documents. … eventually, training could make its use more sensible.” Currently é atualmente. Eventually é por fim, e não de vez em quando. Sensible é sensato, e não sensível. Os três se parecem com português, e os três mudam a resposta.',
      gancho: 'May reduce promete quanto?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Máscara', em: [0, 2.6, -.6], nota: 'Rosto conhecido, sentido outro: confira no contexto.' }, { t: 'Shared', em: [2.3, .25, 1.4], nota: 'Compartilhado: várias pessoas no mesmo documento.' }],
      cena: k => { ([['currently', 'atualmente', AZUL], ['eventually', 'por fim', ROXO], ['sensible', 'sensato', VERDE]] as const).forEach(([a, b, c], i) => { const x = -2 + i * 2; k.placa(a, [x, 1.5, -.9], { w: 1.65, h: .4, fundo: c, tinta: PAPEL, pes: true }); k.placa(b, [x, 1.03, -.88], { w: 1.4, h: .32, fundo: PAPEL, tinta: '#2a2420' }); }); k.mesa([.9, 0, .2], 1.9, .7, { h: .5, papeis: 2 }); for (let i = 0; i < 3; i++) k.pessoa([.3 + i * .62, 0, .75], { ...eu(i), rot: Math.PI, esc: 1.3 }); k.pessoa([-1.6, 0, .4], { ...eu(6), rot: 1.2, mao: 'livro' }); },
    },
    {
      trilho: 'Quem fica fora', quando: 'Benefício e condição', onde: 'Rua à noite', titulo: ['O sinal', 'pega na calçada'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['grilos'],
      texto: 'Uma discussão honesta de tecnologia liga prática, benefício e condição. May reduce é possibilidade; will eliminate inventaria certeza. Ao resumir, mantenha as três pontas: o que se oferece, o que pode melhorar, o que ainda é preciso ter. Cortar a condição transforma análise em propaganda.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Access', em: [-1.9, 2.55, -.5], nota: 'O sinal sai da biblioteca, já fechada a esta hora.' }, { t: 'Depends on', em: [1.2, 1.55, .5], nota: 'Tem conexão, falta mesa: estuda sentado na calçada.' }],
      cena: k => { k.casa([-1.9, 0, -1.1], { esc: 1.15, parede: '#c8b8a0', luz: true }); k.placa('library', [-.6, 1.05, -.8], { w: 1.05, h: .32, fundo: AZUL, tinta: PAPEL, pes: true }); for (let i = 0; i < 3; i++) k.com('liso', () => k.anel('#60c0e8', [-.05, .95, .1], .4 + i * .28, .022, [0, 0, -Math.PI / 2 + .55], 1.1)); k.com('pedra', () => k.bloco('#8a8a86', [1.4, 0, .1], [2.4, .12, .7])); k.pessoa([1.2, .1, .15], { ...eu(0), sentada: true, rot: -.4, braco: 'baixo' }); celular(k, [2.2, .14, .05], .42, ['#4a90c0', '#e8e0d0', '#4a90c0', '#e8e0d0']); k.lampiao([.3, 0, -.9]); k.foco = { em: [1.1, 1.9, 1.3], forca: 10, cor: '#ffdca0' }; },
    },
  ],
};

export const probioticos: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-health-probiotics', nome: 'Health: Probiotics', materia: 'ingles',
  fecho: 'Esta cepa, esta dose, este sintoma: o benefício vale para o que foi medido.',
  atos: [
    {
      trilho: 'A definição', quando: 'Aposto', onde: 'Cozinha', titulo: ['Vivo', 'ainda não basta'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Probiotics, live microorganisms that confer a health benefit when administered in adequate amounts…” A definição vem entre vírgulas, em aposto. São três exigências: vivos, com benefício, em quantidade adequada. Chamar de probiótico qualquer micróbio vivo apaga duas delas.',
      gancho: 'Todo produto serve?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Live', em: [1.7, 2.45, -.3], nota: 'Vistos pela lente: microrganismos vivos no copo.' }, { t: 'Adequate amounts', em: [-1.2, 1.55, .3], nota: 'A quantidade faz parte da própria definição.' }],
      cena: k => { k.mesa([-1.2, 0, .1], 2.4, .8, { h: .5 }); k.com('liso', () => { for (let i = 0; i < 3; i++) { k.cilindro('#e8f0f2', [-1.9 + i * .65, .56, .1], .14, .34, .17, 30); k.cilindro('#fdfaf0', [-1.9 + i * .65, .88, .1], .155, .02 , .155, 30); } }); k.pessoa([-2.75, 0, .4], { ...eu(1), rot: 1.1, braco: 'baixo' }); k.com('metal', () => { k.anel('#3a4046', [1.7, 1.4, -.3], .75, .06, [0, 0, 0]); k.viga('#6a4630', [1.22, .86, -.3], [.75, .35, -.2], .06, 16); }); k.com('liso', () => k.cilindro('#fdf8ea', [1.7, 1.4, -.36], .74, .02, .74, 48, [Math.PI / 2, 0, 0])); k.com('pintura', () => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .52 * Math.sqrt(i / 9), x = 1.7 + Math.cos(a) * r, y = 1.4 + Math.sin(a) * r, c = ['#5aa0b0', '#6ab080'][i % 2], u = Math.cos(i) * .09, v = Math.sin(i) * .09; k.viga(c, [x - u, y - v, -.28], [x + u, y + v, -.28], .05, 14); k.esfera(c, [x - u, y - v, -.28], .05, [1, 1, 1], 2); k.esfera(c, [x + u, y + v, -.28], .05, [1, 1, 1], 2); } }); },
    },
    {
      trilho: 'Depende da cepa', quando: 'Depend on the strain', onde: 'Coleção de cepas', titulo: ['Their effects,', 'de quem?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Their effects depend on the strain and the condition being examined.” Their retoma probiotics; depend on amarra o efeito a duas coisas: a cepa e a condição estudada. O que vale para um frasco não passa ao vizinho. Alimento fermentado também não é, por si, probiótico.',
      gancho: 'Como se testa?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'The strain', em: [-.65, 2.05, -.2], nota: 'Este frasco, e nenhum outro: foi o que se estudou.' }, { t: 'Os vizinhos', em: [2, 2.05, -.2], nota: 'Parecidos por fora. Pedem os seus próprios testes.' }],
      cena: k => { k.com('metal', () => { k.bloco('#c4ccd0', [0, 0, -.3], [5, .5, .7]); k.bloco('#e4e8ea', [0, .5, -.3], [5.1, .05, .8]); }); for (let i = 0; i < 7; i++) { const x = -2 + i * .67, s = i === 2; k.com('vidro', () => k.cilindro('#dceaee', [x, .55, -.3], .2, .5, .2, 30)); k.com('liso', () => { k.cilindro(['#5aa0b0', '#8ab070', '#d8a040', '#c87a8a', '#8a7ac0', '#6ab0a0', '#c8a878'][i], [x, .57, -.3], .205, .3, .205, 30); k.cilindro(s ? '#e8c040' : '#f0f0ea', [x, 1.05, -.3], .15, .1, .15, 26); }); if (s) k.com('metal', () => k.anel('#e8c040', [x, .58, -.3], .3, .03)); } k.pessoa([-2.9, 0, .4], { ...jaleco(1, 1.6), braco: 'baixo' }); k.pessoa([2.9, 0, .4], { ...jaleco(0, -1.5), mao: 'livro' }); },
    },
    {
      trilho: 'O sorteio', quando: 'Either… or', onde: 'Ensaio clínico', titulo: ['Cepa ou placebo,', 'quem decide é o acaso'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“In a hypothetical randomized trial, participants received either a specified probiotic strain or a placebo.” Trial é ensaio; either… or monta os dois grupos; randomized é distribuição ao acaso, que busca reduzir diferenças sistemáticas. Não garante grupos idênticos nem estudo perfeito.',
      gancho: 'O que se mediu?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Strain', em: [-2, 1.95, .1], nota: 'Um grupo recebe a cepa especificada no estudo.' }, { t: 'Placebo', em: [2, 1.95, .1], nota: 'O outro recebe o frasco igual, sem a cepa.' }],
      cena: k => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.pessoa([s * (1.3 + (i % 3) * .62), 0, -.3 + Math.floor(i / 3) * .7], { ...eu(i + (s > 0 ? 3 : 0)), cor: s < 0 ? '#5aa0b0' : '#c8b088', saia: undefined, rot: -s * .5, esc: 1.35 }); k.com('marmore', () => k.cilindro('#e0dccf', [0, 0, -.5], .36, .8, .3, 32)); k.vivo(() => k.com('metal', () => { k.cilindro('#e8c040', [0, -.02, 0], .24, .04, .24, 40); }), (g, t) => { g.position.set(0, 1.3 + Math.abs(Math.sin(t * 1.5)) * .55, -.5); g.rotation.x = t * 6; }); k.placa('A', [-1.9, 1.35, -1], { w: .6, h: .42, fundo: AZUL, tinta: PAPEL, pes: true }); k.placa('B', [1.9, 1.35, -1], { w: .6, h: .42, fundo: OURO, tinta: PAPEL, pes: true }); },
    },
    {
      trilho: 'Mixed', quando: 'Suggest, possible, but', onde: 'Mesa dos ensaios', titulo: ['Resultados', 'que não combinam'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“The findings suggest a possible benefit for this strain, but results across trials are mixed.” Suggest aponta indício; possible e this strain apertam o alcance. Mixed é que os estudos não convergem, e não que todos falharam. Further research is needed: ainda não dá para generalizar.',
      gancho: 'Então cura?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Mixed', em: [0, 2.6, -.5], nota: 'Uns para cima, um parado, outros para baixo.' }, { t: 'This strain', em: [2.3, 1.95, .3], nota: 'O indício é deste frasco: não vale para todos.' }],
      cena: k => { k.com('madeira', () => k.bloco('#7a5236', [0, .55, -.8], [4.4, 1.75, .08])); [1, 0, -1, 1, 0].forEach((s, i) => { const x = -1.7 + i * .85; k.com('liso', () => k.bloco('#fbf7ea', [x, .72, -.74], [.72, 1.4, .02])); if (s) k.seta(s > 0 ? VERDE : VERM, [x, 1.42 - s * .35, -.66], [x, 1.42 + s * .35, -.66], .05); else k.com('liso', () => k.bloco(CINZA, [x, 1.38, -.7], [.42, .08, .04])); }); k.pessoa([-1.2, 0, .3], { ...jaleco(1, 2.6), braco: 'alto' }); k.pessoa([.4, 0, .4], { ...jaleco(0, Math.PI), mao: 'livro' }); k.pessoa([2.2, 0, .3], jaleco(6, -2.4)); },
    },
    {
      trilho: 'Sem cartaz de cura', quando: 'Do not establish', onde: 'Farmácia', titulo: ['O cartaz promete,', 'a frase não'], luz: 'dia', chao: 'cidade', fundo: 'casario', som: ['multidao'],
      texto: '“This probiotic strain may improve the measured symptom; however, the findings do not establish benefits for every product.” This não é every; may improve não é guarantees a cure; o sintoma medido não é a saúde inteira. However rejeita a eficácia universal com todas as letras.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Cures all!', em: [-1.5, 2.65, -.5], nota: 'O anúncio diz o que nenhum dos estudos disse.' }, { t: 'May improve', em: [1.8, 1.95, .3], nota: 'Leu o estudo: pode melhorar um sintoma medido.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#2f6a5a', [-1.3, 0, -.9], [3, .6, .5]); for (const s of [-2.75, .15]) k.bloco('#2f6a5a', [s, 0, -.9], [.1, 2, .5]); k.bloco('#e8e0cc', [-1.3, 2, -.8], [3.3, .08, .9]); }); k.placa('cures all!', [-1.4, 1.35, -.75], { w: 1.8, h: .42, fundo: VERM, tinta: PAPEL }); k.com('liso', () => { for (let i = 0; i < 7; i++) { k.cilindro(['#5aa0b0', '#d8a040', '#c87a8a'][i % 3], [-2.4 + i * .37, .6, -.8], .11, .3, .11, 24); k.cilindro('#f0f0ea', [-2.4 + i * .37, .9, -.8], .08, .07, .08, 20); } }); k.pessoa([-1, 0, -.45], { ...eu(0), rot: .4, braco: 'alto' }); k.pessoa([1.6, 0, .3], { ...eu(1), rot: -.8, mao: 'livro', corMao: PAPEL }); k.pessoa([.6, 0, .6], { ...eu(6), rot: -2.4 }); },
    },
  ],
};

export const celulasTronco: Narrativa = {
  id: 'summary-lingua-inglesa-text-comprehension-stem-cells', nome: 'Stem Cells', materia: 'ingles',
  fecho: 'Can self-renew, may become: entre a capacidade e o tratamento há etapas, e o texto as nomeia.',
  atos: [
    {
      trilho: 'Duas propriedades', quando: 'Self-renewal', onde: 'Placa de cultura', titulo: ['Igual a si', 'ou outra coisa'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Self-renewal é autorrenovação: produzir células que continuam células-tronco. Differentiation é diferenciação: tornar-se um tipo especializado. Tissue é tecido; trial, ensaio. O capítulo inteiro anda sobre essas duas setas, uma que volta ao começo e outra que segue adiante.',
      gancho: 'Elas viram qualquer tecido?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Self-renewal', em: [-1.9, 2.25, 0], nota: 'Divide-se e continua sendo célula-tronco. Volta ao início.' }, { t: 'Differentiation', em: [1.9, 2.25, 0], nota: 'Muda de forma e de função: agora é especializada.' }],
      cena: k => { celula(k, '#f0c8a8', '#b86a5a', [0, .75, -.1], .55); for (const z of [-.45, .5]) celula(k, '#f0c8a8', '#b86a5a', [-2, .55, z], .4); k.seta('#c8a050', [-.75, .85, 0], [-1.45, .75, 0], .05); k.seta('#5a90c0', [.75, .85, 0], [1.4, .8, 0], .05); k.com('pintura', () => { k.esfera('#7a8ac8', [2, .85, -.4], .2, [1, 1, 1], 3); for (let i = 0; i < 7; i++) { const a = i * .9; k.viga('#7a8ac8', [2 + Math.cos(a) * .15, .85 + Math.sin(a) * .15, -.4], [2 + Math.cos(a) * .48, .85 + Math.sin(a) * .42, -.4 + (i % 2) * .1], .04, 10, .012); } k.viga('#7a8ac8', [2, .7, -.4], [2.35, .1, -.3], .04, 12, .025); for (let i = 0; i < 3; i++) k.esfera('#c8382a', [1.7 + i * .4, .16, .6], .17, [1, .45, 1], 3); }); },
    },
    {
      trilho: 'O potencial', quando: 'Under suitable conditions', onde: 'Estufa de células', titulo: ['Nem toda,', 'nem em todo lugar'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“The cells can self-renew, and under suitable conditions they may become specialized cells.” Can é capacidade; under suitable conditions e may restringem. Embrionárias são pluripotentes; muitas das células-tronco de tecidos têm potencial mais restrito. A frase não diz qualquer célula, qualquer tecido.',
      gancho: 'E a pergunta do estudo?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Pluripotent', em: [-1.7, 2.65, -.3], nota: 'Muitos caminhos abertos a partir de uma célula.' }, { t: 'More restricted', em: [1.8, 2.65, -.3], nota: 'A de um tecido: menos caminhos, e não nenhum.' }],
      cena: k => { ([[-1.7, 6], [1.8, 2]] as const).forEach(([x, n]) => { celula(k, '#f0c8a8', '#b86a5a', [x, .55, .3], .38); for (let i = 0; i < n; i++) { const a = n > 2 ? -1.15 + i * .46 : -.35 + i * .7, px = x + Math.sin(a) * 1.2, py = .9 + Math.cos(a) * 1.05; k.seta('#c8a050', [x + Math.sin(a) * .5, .85 + Math.cos(a) * .35, .1], [x + Math.sin(a) * .92, .88 + Math.cos(a) * .78, -.1], .03); k.com('pintura', () => k.esfera(['#c8382a', '#7a8ac8', '#5aa070', '#d8a040', '#a85a9a', '#4a9ab0'][i], [px, py, -.2], .16, [1, i % 2 ? 1 : .7, 1], 3)); } }); k.pessoa([.15, 0, .6], { ...jaleco(1, .3), mao: 'livro' }); },
    },
    {
      trilho: 'Tested whether', quando: 'Pergunta e etapa', onde: 'Laboratório', titulo: ['Testou se,', 'e não que'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: '“The researchers tested whether the cells could differentiate into the required cell type.” Whether abre pergunta: não anuncia resultado. Could delimita a capacidade em teste. E um teste in vitro, um estudo em animais e um ensaio com pessoas são etapas diferentes: uma não vale pela outra.',
      gancho: 'Todos concordam com a pesquisa?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'In vitro', em: [-1.9, 1.85, 0], nota: 'No vidro: a primeira etapa, longe do paciente.' }, { t: 'Trial', em: [2, 1.95, 0], nota: 'O ensaio com pessoas vem muito depois, se vier.' }],
      cena: k => { bancada(k, -1.9, 0, 2, ['#e0a0a8', '#f0c8a8', '#a8c8e0']); k.pessoa([-1.9, 0, -.55], jaleco(1, 0)); for (let i = 0; i < 4; i++) k.com('marmore', () => k.bloco('#e0dccf', [-.45 + i * .45, 0, .1], [.4, .1 + i * .07, .7])); k.com('madeira', () => k.bloco('#a8784a', [2.1, 0, 0], [1.5, .38, .7])); k.com('pano', () => k.bloco('#d8ecf0', [2.1, .38, 0], [1.5, .06, .7])); k.pessoa([1.9, .3, .05], { ...eu(0), sentada: true, rot: -.2 }); k.pessoa([2.75, 0, .6], { ...jaleco(6, -1.8), mao: 'livro' }); },
    },
    {
      trilho: 'O debate', quando: 'Some critics, whereas', onde: 'Mesa pública', titulo: ['Duas vozes,', 'um narrador'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: '“Some critics object to the use of embryos, whereas the team emphasizes consent and oversight.” Some limita a crítica a parte dos interlocutores; whereas contrapõe; emphasizes dá a defesa à equipe. O narrador que relata as duas falas não adere automaticamente a nenhuma.',
      gancho: 'Há outro caminho?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Some critics', em: [-1.8, 2.7, 0], nota: 'Parte dos interlocutores objeta ao uso de embriões.' }, { t: 'The team', em: [1.6, 2.7, 0], nota: 'Defende com consentimento e supervisão. É a voz dela.' }],
      cena: k => { for (const s of [-1, 1]) { k.com('madeira', () => { k.bloco('#7a5236', [s * 1.8, 0, .15], [1.1, .75, .4]); k.bloco('#94683f', [s * 1.8, .75, .15], [1.2, .05, .5]); }); k.microfone([s * 1.5, .75, .2], .25); } k.pessoa([-1.8, .4, -.25], { ...eu(6), rot: .5, braco: 'alto' }); k.pessoa([1.8, .4, -.25], { ...jaleco(1, -.5), braco: 'alto' }); balao(k, 'object', [-1.8, 1.75, -.2], { w: 1, h: .38, fundo: '#f4d8d0' }); balao(k, 'consent', [1.8, 1.75, -.2], { w: 1.1, h: .38, fundo: '#d8ecd8', lado: 1 }); k.mesa([0, 0, -.5], 1.1, .5, { h: .5, papeis: 1 }); k.pessoa([0, 0, -.95], { ...eu(0), rot: 0 }); for (let i = 0; i < 5; i++) k.pessoa([-1.8 + i * .9, 0, 1], { ...eu(i), rot: Math.PI, esc: 1.2 }); },
    },
    {
      trilho: 'Outras fontes', quando: 'Induced pluripotent', onde: 'Laboratório ao fim do dia', titulo: ['Muda a célula,', 'muda a objeção'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Obter algumas células-tronco embrionárias envolve questões sobre embriões. Células de tecidos e células pluripotentes induzidas podem evitar certas objeções. Certas, e não todas: outras perguntas éticas e científicas continuam. Ethical concerns, no texto, sempre têm dono e razão.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Induced', em: [1.2, 2.35, -.2], nota: 'Célula adulta reprogramada até ficar pluripotente.' }, { t: 'O começo', em: [-1.8, 1.95, 0], nota: 'Uma célula comum da pele de uma pessoa adulta.' }],
      cena: k => { k.pessoa([-2.6, 0, .3], { ...eu(0), rot: .9, braco: 'baixo' }); celula(k, '#c89a78', '#7a4a3a', [-1.6, .7, 0], .36); k.com('metal', () => { k.anel('#8a9298', [-.25, .85, 0], .5, .07, [0, Math.PI / 2, 0]); k.bloco('#5a6268', [-.25, 0, 0], [.4, .36, .7]); }); for (let i = 0; i < 3; i++) k.vivo(() => k.luzinha('#f0c860', [0, 0, 0], .04), (g, t) => { const a = t * 1.4 + i * 2.1; g.position.set(-.25, .85 + Math.cos(a) * .5, Math.sin(a) * .5); }); k.seta('#c8a050', [-1.05, .85, 0], [-.55, .85, 0], .04); k.seta('#c8a050', [.05, .85, 0], [.6, .85, 0], .04); celula(k, '#f0c8a8', '#b86a5a', [1.2, .75, 0], .5); k.pessoa([2.4, 0, .3], { ...jaleco(1, -1.1), mao: 'livro' }); },
    },
  ],
};
