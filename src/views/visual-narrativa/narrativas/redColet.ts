import type { Narrativa } from '../tipos';
import { tela } from '../pecasLet';
import { acervo, balao, elo, eu, porta, praca } from '../pecasLing';
import { corretor, folhao, varal } from '../pecasRed';
import { carteira, celular, quadro } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';

export const generos: Narrativa = {
  id: 'summary-redacao-generos-e-sua-relacao-com-a-estrutura-do-texto', nome: 'Gêneros e Estrutura', materia: 'redacao',
  fecho: 'Antes de planejar, quatro respostas no rascunho: quem fala, para quem, para quê e em que suporte.',
  atos: [
    {
      trilho: 'A porta fechada', quando: 'Sábado de manhã', onde: 'Biblioteca do bairro', titulo: ['Uma tese', 'à espera de forma'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['passaros', 'multidao'],
      texto: 'A biblioteca do Jardim Esperança não abre aos sábados, e quem trabalha durante a semana fica do lado de fora. A tese está pronta: ela deveria abrir. Falta decidir a quem dizer, em nome de quem e com que efeito. A mesma ideia muda de corpo em cada gênero.',
      gancho: 'Como dizer isso a um leitor qualquer?', camera: { ang: 4, alt: 15, dist: 12.2, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Fechada', em: [-.8, 2.8, -.4], nota: 'Aberta só nos dias em que muita gente trabalha.' }, { t: 'Os leitores', em: [1.9, 1.75, .6], nota: 'Para muitos, o sábado é o único dia livre.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#d8c098', [-.8, 0, -.95], [4.2, 2.5, .5]); k.bloco('#b89a70', [-.8, 2.5, -.9], [4.4, .14, .7]); }); porta(k, -.8, -.65, { c: VERDE, cadeado: true, w: 1.1, h: 1.6 }); k.placa('BIBLIOTECA', [-.8, 2.02, -.66], { w: 2.2, h: .36, fundo: AZUL, tinta: PAPEL }); for (const s of [-1, 1]) { k.caixilho([-.8 + s * 1.35, .75, -.68], .75, .95); } k.placa('fechada\naos sábados', [-.05, .5, -.45], { w: .65, h: .4, fundo: '#f0c040', tinta: '#2a2420' }); for (let i = 0; i < 4; i++) k.pessoa([1.2 + i * .55, 0, .3 + (i % 2) * .4], { ...eu(i), rot: -1.8 - i * .1, mao: i % 2 ? 'livro' : undefined }); k.arvore([2.9, 0, -1], 1.1); k.poste([-3.2, 0, .3], 1.9); },
    },
    {
      trilho: 'A dissertação', quando: 'Para todos', onde: 'Auditório', titulo: ['O leitor', 'universal'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“A abertura de bibliotecas aos fins de semana amplia o acesso de quem trabalha durante a semana.” Ninguém é chamado pelo nome. A dissertação se dirige a um leitor universal, mantém a impessoalidade e segue a estrutura clássica. O repertório entra como dado ou conceito explicado.',
      gancho: 'E se houver um destinatário?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Impessoal', em: [0, 2.45, -.8], nota: 'Quem fala se apaga; a ideia fica em primeiro plano.' }, { t: 'Qualquer leitor', em: [2.4, 1.45, .8], nota: 'Não depende de quem recebe para fazer sentido.' }],
      cena: k => { quadro(k, 0, -.9, 3, 4); k.pessoa([-1.9, 0, -.4], { ...eu(1), rot: .7, braco: 'alto' }); for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) k.pessoa([(i - 2.5) * .85 + f * .2, 0, .5 + f * .65], { ...eu(i + f * 3), rot: Math.PI, esc: 1.3 }); },
    },
    {
      trilho: 'A carta aberta', quando: 'Senhora secretária', onde: 'Praça da prefeitura', titulo: ['Um pedido', 'com endereço'], luz: 'dia', chao: 'pedra', fundo: 'antiga', som: ['multidao', 'sino'],
      texto: '“Senhora secretária de Cultura, pedimos que a biblioteca do Jardim Esperança abra aos sábados, porque é o único dia livre de muitos de nós.” Vocativo, apelo e destinatária do começo ao fim. A carta que mantém a frase impessoal só ganhou uma moldura.',
      gancho: 'E se quem fala for o autor, em pessoa?', camera: { ang: -4, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Nós', em: [-1.8, 2, .5], nota: 'Quem pede tem rosto, bairro e um motivo claro.' }, { t: 'A destinatária', em: [1.9, 2.2, .1], nota: 'O argumento vira uma razão oferecida a ela.' }],
      cena: k => { k.palacio([.6, 0, -1.6], { w: 4.4, esc: .9, cor: '#e0d0b0' }); k.com('pedra', () => k.bloco('#c8c0ae', [1.9, 0, .1], [1.3, .25, 1])); k.pessoa([1.9, .25, .1], { ...eu(1), cor: '#7a3a5a', rot: -1.2, esc: 1.65 }); for (let i = 0; i < 5; i++) k.pessoa([-3 + i * .55, 0, .2 + (i % 2) * .5], { ...eu(i), rot: 1.3, mao: i === 4 ? 'livro' : i === 1 ? 'cartaz' : undefined, corMao: PAPEL }); folhao(k, [.35, .5, .35], { w: .7, h: .85, linhas: 8, rot: .1 }); },
    },
    {
      trilho: 'O artigo', quando: 'Assinado', onde: 'Banca de jornal', titulo: ['Três sábados', 'diante da porta'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Passei três sábados diante de uma porta fechada.” O artigo de opinião tem título, assinatura e a voz do autor; o leitor é o do jornal ou da revista. O repertório pode vir da experiência de quem assina, desde que sustente a opinião. Primeira pessoa não é informalidade.',
      gancho: 'E quando a prova inventa a situação inteira?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Assinado', em: [-1.6, 2.5, -.1], nota: 'O autor responde pelo que afirma, em primeira pessoa.' }, { t: 'Leitor de jornal', em: [2.1, 1.75, .6], nota: 'Escolheu comprar aquela página: já é outro público.' }],
      cena: k => { folhao(k, [-1.7, .5, -.2], { w: 1.6, h: 1.7, linhas: 12, marcas: { 0: '#e0a040' } }); k.com('metal', () => { k.bloco('#2f6a5a', [1, 0, -.6], [2.2, 1.5, .8]); k.bloco('#2f6a5a', [1, 1.5, -.4], [2.5, .1, 1.4]); }); k.placa('JORNAIS', [1, 1.6, .28], { w: 1.4, h: .3, fundo: VERM, tinta: PAPEL }); for (let i = 0; i < 12; i++) k.bloco(['#fffaf0', '#e8d8b0', '#c8d8e0'][i % 3], [.2 + (i % 6) * .32, .55 + Math.floor(i / 6) * .45, -.19], [.27, .36, .02]); k.bloco('#c8b088', [1, .3, 0], [2.1, .1, .4]); for (let i = 0; i < 5; i++) k.bloco(PAPEL, [.2 + i * .4, .4, 0], [.32, .06 + (i % 3) * .03, .3]); k.pessoa([2.4, 0, .6], { ...eu(6), rot: -.8, mao: 'livro' }); k.pessoa([-.4, 0, .6], { ...eu(0), rot: -1.8 }); },
    },
    {
      trilho: 'O discurso', quando: 'Noite de formatura', onde: 'Pátio da escola', titulo: ['Escrito', 'para a voz'], luz: 'noite', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'A Unicamp define a situação: você é estudante e vai discursar na formatura para defender o grêmio. Quem escreve: estudante. Para quem: colegas, professores e famílias. Suporte: texto lido em voz alta. Uma dissertação impecável sobre participação juvenil não cumpre nada disso.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Quem fala', em: [.95, 1.75, 0], nota: 'Estudante do ensino médio, em primeira pessoa.' }, { t: 'A quem', em: [-2.3, 1.5, .8], nota: 'Público misto e presente: a frase precisa soar falada.' }],
      cena: k => { k.palanque([0, 0, -.5], 2.6, '#8a5f3c', '#7a2f3a'); k.microfone([0, .42, -.15], .75); k.pessoa([0, .42, -.4], { ...eu(1), rot: 0, chapeu: 'quepe', cor: '#2a2f4a', saia: '#2a2f4a', braco: 'alto', esc: 1.65 }); k.placa('GRÊMIO', [0, 1.95, -1.1], { w: 2.4, h: .5, fundo: VERDE, tinta: PAPEL }); for (const s of [-1, 1]) k.viga('#6a4630', [s * 1.25, 0, -1.15], [s * 1.25, 2.5, -1.15], .04); for (let i = 0; i < 14; i++) k.pessoa([-3 + (i % 7) * 1, 0, .6 + Math.floor(i / 7) * .6], { ...eu(i), rot: Math.PI - (-3 + (i % 7)) * -.2, esc: 1.25, braco: i % 4 ? undefined : 'alto' }); k.foco = { em: [0, 2.3, 1.2], forca: 12, cor: '#ffe0b0' }; for (let i = 0; i < 18; i++) k.bloco(['#d8483a', '#e8b83a', '#3a8a6a', '#3a6aa8'][i % 4], [-3.2 + i * .38, 2.72 - Math.sin(i / 17 * 3.14) * .3, -1], [.16, .16, .01], [0, 0, .785]); },
    },
  ],
};

export const estrutura: Narrativa = {
  id: 'summary-redacao-estrutura-classica-do-texto-dissertativo', nome: 'Estrutura Clássica', materia: 'redacao',
  fecho: 'O tempo que mais falta é o terceiro: dizer o que o fato demonstra. É ali que informação vira argumento.',
  atos: [
    {
      trilho: 'A introdução', quando: 'Feriado prolongado', onde: 'Hemocentro', titulo: ['O estoque cai,', 'o acidente não'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Tema: ampliar a doação de sangue. “Os bancos de sangue enfrentam quedas de estoque em feriados e férias, quando cirurgias e acidentes continuam acontecendo.” Essa frase contextualiza. Se parasse aí, seria só notícia: falta dizer o que o texto pretende provar.',
      gancho: 'Onde entra a tese?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Estoque', em: [-1.6, 2.35, -.4], nota: 'Prateleiras quase vazias na semana do feriado.' }, { t: 'Demanda', em: [1.9, 1.85, .3], nota: 'Cirurgias e acidentes não tiram férias nunca.' }],
      cena: k => { k.com('metal', () => { k.bloco('#c8d0d4', [-1.6, 0, -.5], [2.3, 2.1, .6]); k.bloco('#e8f0f2', [-1.6, .12, -.19], [2.1, 1.86, .03]); for (let j = 0; j < 4; j++) k.bloco('#8a9aa0', [-1.6, .15 + j * .46, -.05], [2.1, .03, .3]); }); for (let i = 0; i < 6; i++) k.com('pele', () => { const x = -2.4 + [0, 1, 4, 0, 2, 5][i] * .3, y = .19 + [0, 0, 0, 2, 1, 3][i] * .46; k.bloco('#a82a30', [x, y, 0], [.2, .26, .08]); k.bloco('#f4f0e8', [x, y + .08, .042], [.13, .1, .005]); }); k.com('metal', () => { k.bloco('#e8ecee', [1.9, .38, .3], [1.7, .08, .65]); for (const a of [-.7, .7]) for (const b of [-.22, .22]) k.viga('#8a9aa0', [1.9 + a, 0, .3 + b], [1.9 + a, .4, .3 + b], .025); k.viga('#8a9aa0', [2.8, 0, 0], [2.8, 1.6, 0], .025); }); k.com('pele', () => k.bloco('#a82a30', [2.8, 1.28, 0], [.2, .28, .08])); k.viga('#a82a30', [2.8, 1.28, 0], [2.35, .6, .25], .012); k.com('pano', () => { k.bloco('#f4f4f0', [1.3, .46, .3], [.36, .1, .5]); k.bloco('#7ab0b8', [2.1, .46, .3], [1.25, .16, .62]); }); k.esfera('#b87a50', [1.32, .64, .3], .12, [1.1, .9, 1], 3); k.pessoa([.7, 0, .1], { ...eu(1), cor: '#eef0ee', saia: undefined, calca: '#4a5058', rot: 1.2 }); },
    },
    {
      trilho: 'A tese', quando: 'Dois eixos anunciados', onde: 'Recepção', titulo: ['Não falta gente:', 'falta hábito'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“O problema não está na falta de pessoas aptas, mas na doação esporádica, motivada por campanhas de emergência, e na desinformação sobre quem pode doar.” Agora há posição, e dois eixos anunciados: regularidade e informação. Quatro a seis linhas bastam.',
      gancho: 'Como provar o primeiro eixo?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Regularidade', em: [-1.75, 2.65, -.4], nota: 'Primeiro eixo: doar uma vez não enche o estoque.' }, { t: 'Informação', em: [1.75, 2.65, -.4], nota: 'Segundo eixo: muita gente apta pensa que não pode doar.' }],
      cena: k => { k.com('madeira', () => { for (const x of [-1.75, 1.75]) k.viga('#6a4630', [x, 0, -.5], [x, 1.7, -.5], .05); }); k.placa('hábito', [-1.75, 1.6, -.4], { w: 1.8, h: .6, fundo: AZUL, tinta: PAPEL }); k.placa('informação', [1.75, 1.6, -.4], { w: 1.8, h: .6, fundo: OURO, tinta: PAPEL }); for (let i = 0; i < 8; i++) k.pessoa([-2.8 + i * .8, 0, .25 + (i % 2) * .45], { ...eu(i), rot: (i % 3 - 1) * .5, esc: 1.45 }); },
    },
    {
      trilho: 'O fato', quando: 'Estoque crítico', onde: 'Calçada do hemocentro', titulo: ['A fila que cresce', 'e some'], luz: 'tarde', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Tópico frasal: “A doação no Brasil depende de campanhas emergenciais.” Fato: quando o hemocentro anuncia estoque crítico, a fila cresce por alguns dias e depois desaparece. Um exemplo explicado vale mais que três listados. Mas o fato, sozinho, ainda não fala.',
      gancho: 'O que essa fila demonstra?', camera: { ang: -5, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O alarme', em: [-2, 2.75, -.4], nota: 'A notícia de emergência põe a cidade em fila.' }, { t: 'A fila', em: [1.5, 1.75, .5], nota: 'Dura o tempo do noticiário, e depois a calçada esvazia.' }],
      cena: k => { k.com('reboco', () => k.bloco('#e4e8e6', [-2, 0, -.95], [2.6, 2.4, .5])); porta(k, -1.7, -.65, { c: '#8ab0b8', aberta: true, w: 1, h: 1.5 }); k.placa('HEMOCENTRO', [-2, 1.85, -.68], { w: 2.1, h: .36, fundo: VERM, tinta: PAPEL }); k.vivo(() => k.luzinha('#ff4030', [0, 0, 0], .09), (g, t) => { g.position.set(-2, 2.52, -.7); g.scale.setScalar(.7 + Math.abs(Math.sin(t * 3)) * .6); }); for (let i = 0; i < 9; i++) k.surgir(() => k.pessoa([-1.1 + i * .5, 0, .35 + (i % 2) * .12], { ...eu(i), rot: -1.5, esc: 1.4 }), i * .05, .2 + i * .05); k.poste([3.1, 0, -.6], 2); },
    },
    {
      trilho: 'A explicação', quando: 'O terceiro tempo', onde: 'Sala de análise', titulo: ['Urgência', 'não é hábito'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Esse padrão revela que o doador é mobilizado pela urgência, e não por hábito, e o estoque sobe e desce como o noticiário.” Fecho: “cada feriado continuará sendo uma emergência anunciada”. Retire a explicação, e o fato fica solto. É o tempo que mais pesa na nota.',
      gancho: 'E a conclusão, traz o quê?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Tópico e fato', em: [-2, 2.55, 0], nota: 'Dizem o que acontece com a doação no país.' }, { t: 'Explicação', em: [.75, 2.8, 0], nota: 'Diz o que o fato demonstra e por que importa.' }, { t: 'Retomada', em: [2.3, 2.62, 0], nota: 'Volta à tese com aquilo que acabou de provar.' }],
      cena: k => { varal(k, ['tópico', 'fato', 'explicação', 'retomada'], -.5, 1.6, 1.5, [AZUL, OURO, VERM, VERDE]); const h = [.25, 1.05, .35, .2, 1.1, .4, .18, .95, .3]; k.com('madeira', () => k.bloco('#8a5f3c', [-.3, 0, .4], [4.3, .1, .6])); h.forEach((v, i) => k.com('vidro', () => k.cilindro('#c83a40', [-2.15 + i * .46, .1, .4], .13, v, .13, 22))); k.pessoa([2.6, 0, .4], { ...eu(1), rot: -.9, braco: 'alto' }); k.pessoa([-3, 0, .5], { ...eu(0), rot: .9 }); },
    },
    {
      trilho: 'A conclusão', quando: 'Hábito informado', onde: 'Escola, dia de doação', titulo: ['Nada de novo:', 'tudo preparado'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao', 'passaros'],
      texto: '“Portanto, ampliar a doação exige convertê-la de gesto emergencial em hábito informado.” O Ministério da Saúde, com escolas e empresas, cria a doação agendada, por meio de lembretes e esclarecimento, para manter o estoque estável. As duas causas foram respondidas.',
      gancho: '', camera: { ang: -3, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Agendada', em: [-1.9, 2.7, -.4], nota: 'Lembretes periódicos ao longo do ano inteiro.' }, { t: 'Estoque estável', em: [2, 2.35, -.4], nota: 'A finalidade: prateleira cheia também no feriado.' }],
      cena: k => { k.com('madeira', () => k.bloco('#8a5f3c', [-1.9, .7, -.5], [1.9, 1.7, .06])); for (let i = 0; i < 20; i++) { const x = -2.62 + (i % 5) * .36, y = 1.98 - Math.floor(i / 5) * .36; k.bloco(PAPEL, [x, y, -.46], [.31, .31, .015]); if (i % 4 === 1) k.com('pintura', () => k.cilindro('#c83a40', [x, y + .155, -.44], .09, .01, .09, 20, [Math.PI / 2, 0, 0])); } k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#6a4630', [-1.9 + s * .8, 0, -.55], [-1.9 + s * .8, .8, -.52], .04); }); k.com('metal', () => { k.bloco('#c8d0d4', [2, 0, -.5], [1.9, 2.1, .5]); k.bloco('#e8f0f2', [2, .1, -.24], [1.7, 1.9, .03]); }); for (let i = 0; i < 20; i++) k.com('pele', () => k.bloco('#a82a30', [1.3 + (i % 5) * .35, .2 + Math.floor(i / 5) * .46, -.15], [.22, .28, .08])); for (let i = 0; i < 4; i++) k.pessoa([-1.5 + i * .75, 0, .4 + (i % 2) * .3], { ...eu(i), rot: .9 - i * .4 }); },
    },
  ],
};

export const coletanea1: Narrativa = {
  id: 'summary-redacao-lendo-a-coletanea-a-apreensao-de-sentidos-i', nome: 'Coletânea: Sentidos I', materia: 'redacao',
  fecho: 'A coletânea dá o material. A relação entre as partes é a sua contribuição.',
  atos: [
    {
      trilho: 'Três funções', quando: 'Os textos motivadores', onde: 'Mesa de prova', titulo: ['Delimita, informa,', 'tensiona'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'A coletânea delimita o tema: se todos os textos falam de permanência escolar, o assunto não é educação em geral. Oferece informações de partida. E sugere tensões, porque os textos raramente dizem a mesma coisa. Só não substitui o seu repertório nem serve de frase pronta.',
      gancho: 'Como interrogar cada texto?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Texto I', em: [-2.1, 2.45, -.2], nota: 'Um gráfico: a taxa de abandono, série por série.' }, { t: 'Texto II', em: [0, 2.6, -.4], nota: 'Um depoimento de quem deixou a escola cedo.' }, { t: 'Texto III', em: [2.1, 2.45, -.2], nota: 'Um artigo sobre o currículo e a vida do aluno.' }],
      cena: k => { tela(k, [-2.1, .7, -.3], 1.5, 1.5, w => w.em([0, 0.75, 0], () => { const q = w; [.95, .6, .4].forEach((h, i) => q.bloco([VERM, OURO, AZUL][i], [-.42 + i * .42, -.55, 0], [.28, h, .02])); q.bloco('#2a2a2a', [0, -.57, 0], [1.3, .02, .02]); }), { fundo: PAPEL, rot: .12 }); tela(k, [0, .8, -.5], 1.5, 1.6, w => w.em([0, 0.8, 0], () => { const q = w; q.bloco('#d8b890', [0, -.7, -.005], [1.4, 1.4, .01]); q.esfera('#8a5a3c', [0, .15, 0], .26, [.85, 1, .1], 3); q.bloco('#3f6c94', [0, -.7, 0], [.85, .6, .02]); q.bloco('#2a1a14', [0, .3, .02], [.42, .14, .02]); }), { fundo: PAPEL }); folhao(k, [2.1, .7, -.3], { w: 1.4, h: 1.55, linhas: 12, rot: -.12 }); for (const x of [-2.1, 0]) k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [x + s * .5, 0, -.5], [x + s * .4, .9, -.45], .035); }); k.pessoa([-1, 0, .6], { ...eu(1), rot: 2.8, mao: 'livro' }); k.pessoa([1.05, 0, .7], { ...eu(0), rot: -2.8 }); },
    },
    {
      trilho: 'Onde', quando: 'Texto I: o gráfico', onde: 'Escada das séries', titulo: ['O degrau', 'que quebra primeiro'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'O gráfico não é ilustração: costuma trazer o dado mais preciso da proposta. Aqui, a taxa de abandono é maior no 1º ano. Leia eixos, unidade e período antes de usar. Ele diz onde o problema se concentra. Não diz por quê: isso os outros textos vão disputar.',
      gancho: 'Quem conta o motivo?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: '1º ano', em: [-1.7, 1.5, .3], nota: 'O degrau em que mais gente desiste de estudar.' }, { t: '3º ano', em: [1.7, 2.65, .1], nota: 'Quem chega aqui já passou pela pior queda.' }],
      cena: k => { k.com('madeira', () => { for (let i = 0; i < 3; i++) { k.bloco('#b8864a', [-1.7 + i * 1.7, 0, -.2], [1.6, .3 + i * .45, 1.2]); } }); k.placa('1º ano', [-1.7, .02, .42], { w: 1, h: .26, fundo: VERM, tinta: PAPEL }); k.placa('2º ano', [0, .2, .42], { w: 1, h: .3, fundo: OURO, tinta: PAPEL }); k.placa('3º ano', [1.7, .5, .42], { w: 1, h: .3, fundo: AZUL, tinta: PAPEL }); for (let i = 0; i < 2; i++) k.pessoa([-1.95 + i * .55, .3, -.2], { ...eu(i), rot: 1.2, esc: 1.4 }); for (let i = 0; i < 2; i++) k.pessoa([-.3 + i * .6, .75, -.2], { ...eu(i + 2), rot: .8, esc: 1.4 }); k.pessoa([1.7, 1.2, -.2], { ...eu(1), rot: 0, mao: 'livro', esc: 1.4 }); for (let i = 0; i < 3; i++) k.pessoa([-3.2 + i * .36, 0, .95], { ...eu(i + 3), rot: -1.4, andando: true, esc: 1.35, mao: 'saco' }); },
    },
    {
      trilho: 'Por quê', quando: 'Textos II e III', onde: 'Obra e sala de aula', titulo: ['Duas causas,', 'lado a lado'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['maquinas', 'multidao'],
      texto: 'O depoimento é de um jovem que deixou a escola para trabalhar: causa econômica. O artigo fala do currículo distante da vida do aluno: causa pedagógica. Quem fala, de que lugar, o que se liga ao enunciado? Em dois minutos de anotação, você já tem os parágrafos.',
      gancho: 'E o que nenhum deles diz?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Econômica', em: [-1.9, 2.1, 0], nota: 'A renda da casa não espera o fim do curso.' }, { t: 'Pedagógica', em: [1.9, 2.3, -.2], nota: 'A aula não conversa com a vida de quem assiste.' }],
      cena: k => { k.com('tijolo', () => { for (let j = 0; j < 5; j++) for (let i = 0; i < 6 - (j > 3 ? 3 : 0); i++) k.bloco('#a8583c', [-3 + i * .36 + (j % 2) * .16, j * .19, -.6], [.33, .17, .2]); }); k.pessoa([-1.5, 0, 0], { ...eu(0), chapeu: 'capacete', mao: 'saco', rot: -.6 }); k.em([-2.5, 0, .5], () => k.com('metal', () => { k.bloco('#c8803a', [0, .22, 0], [.6, .2, .42]); k.cilindro('#2a2a2a', [.42, .02, .04], .12, .08, .12, 18, [Math.PI / 2, 0, 0]); for (const s of [-.16, .16]) k.viga('#5a5e62', [-.3, .3, s], [-.8, .42, s], .025); })); k.sacos(3, [-3, 1], .3); quadro(k, 1.9, -.75, 2, 4); k.pessoa([.75, 0, -.3], { ...eu(6), rot: .3 }); for (let i = 0; i < 3; i++) carteira(k, 1.2 + i * .8, .55, eu(i + 1), Math.PI); k.com('madeira', () => k.bloco('#6a4630', [.15, 0, .1], [.06, 1.1, 1.6])); },
    },
    {
      trilho: 'A lacuna', quando: 'O que ficou de fora', onde: 'Estrada da escola', titulo: ['O espaço', 'do seu repertório'], luz: 'dia', chao: 'lama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: 'A pergunta mais útil é a última: o que esse texto deixa de fora? Nenhum fala de transporte, nem de gravidez na adolescência. A escola a quilômetros de distância não está na coletânea. O que falta ali é justamente o espaço onde o seu repertório entra.',
      gancho: 'E quando os textos discordam?', camera: { ang: 5, alt: 16, dist: 12.6, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A distância', em: [-.6, 1.9, .6], nota: 'Transporte: uma causa que a prova não deu.' }, { t: 'A escola', em: [2.6, 2.1, -.9], nota: 'Longe assim, a permanência começa na estrada.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 12; i++) k.cilindro('#8a6a48', [-3.4 + i * .55, .003, .8 - i * .15 + Math.sin(i) * .12], .5, .015, .5, 28); }); k.casa([2.6, 0, -1.2], { esc: .75, parede: '#e8d8a8', teto: '#4a6a8a' }); k.placa('Escola', [2.6, .72, -.72], { w: .75, h: .22, fundo: AZUL, tinta: PAPEL }); k.pessoa([-.9, 0, .55], { ...eu(1), rot: 1.4, andando: true, mao: 'livro' }); k.pessoa([-.35, 0, .3], { ...eu(0), rot: 1.4, andando: true, esc: 1.3 }); k.cerca([-3.4, -.5], [1.2, -1.2]); k.arvore([-2.6, 0, -1.1], 1.1); k.lavoura('milho', [-.6, -1.8], 10, 2); k.placa('?', [-2.6, .5, .4], { w: .55, h: .5, fundo: '#e8c040', tinta: '#4a3020', pes: true }); },
    },
    {
      trilho: 'A síntese', quando: 'Convergir e divergir', onde: 'Encruzilhada', titulo: ['As duas causas', 'se reforçam'], luz: 'tarde', chao: 'grama', fundo: 'colinas', som: ['vento'],
      texto: 'Um texto culpa o trabalho precoce; outro, o currículo. “A evasão resulta da combinação entre a necessidade de renda e um currículo que não dá sentido imediato ao estudo.” A divergência virou tese. Já “como mostram os textos, a evasão é um problema grave” apenas resume.',
      gancho: '', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Renda', em: [-2.1, 1.8, -.3], nota: 'O caminho apontado pelo depoimento do jovem.' }, { t: 'Currículo', em: [2.1, 1.8, -.3], nota: 'O caminho apontado pelo artigo da coletânea.' }, { t: 'A tese', em: [0, 2.05, .6], nota: 'O ponto em que os dois caminhos se encontram.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 9; i++) for (const s of [-1, 1]) k.cilindro('#b89468', [s * (3.2 - i * .4), .004 + i * .0005, -1.1 + i * .2], .36, .015, .36, 26); for (let i = 0; i < 4; i++) k.cilindro('#b89468', [0, .01, .6 + i * .35], .42, .015, .42, 26); }); k.placa('renda', [-2.1, .75, -.6], { w: 1.1, h: .4, fundo: OURO, tinta: PAPEL, pes: true }); k.placa('currículo', [2.1, .75, -.6], { w: 1.2, h: .4, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([-1.3, 0, .1], { ...eu(0), rot: 1.1, andando: true, mao: 'saco' }); k.pessoa([1.3, 0, .1], { ...eu(2), rot: -1.1, andando: true, mao: 'livro' }); k.pessoa([0, 0, .65], { ...eu(1), rot: 0, esc: 1.7, mao: 'livro' }); k.arvore([-3.2, 0, -1.4], 1); k.arvore([3.2, 0, -1.4], 1.1); },
    },
  ],
};

export const coletanea2: Narrativa = {
  id: 'summary-redacao-lendo-a-coletanea-a-apreensao-de-sentidos-ii', nome: 'Coletânea: Sentidos II', materia: 'redacao',
  fecho: 'Apresente, interprete, relacione. Sem os dois últimos passos, o dado é enfeite.',
  atos: [
    {
      trilho: 'Ler imagens', quando: 'Gráfico, charge, foto', onde: 'Galeria', titulo: ['Cada imagem', 'pede um olhar'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['vento'],
      texto: 'O gráfico pede eixos, unidades, período e fonte. A charge critica por contraste ou exagero. A fotografia tem um recorte: importa o que está no quadro e o que ficou fora dele. Quem pula o texto não verbal costuma perder a informação mais precisa da proposta.',
      gancho: 'O que um gráfico diz de verdade?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1.15, 0] },
      rotulos: [{ t: 'Gráfico', em: [-2.1, 2.75, -.6], nota: 'Mostra em segundos uma tendência de anos.' }, { t: 'Charge', em: [0, 2.75, -.6], nota: 'A tese de um artigo inteiro numa cena só.' }, { t: 'Fotografia', em: [2.1, 2.75, -.6], nota: 'O enquadramento também é escolha de alguém.' }],
      cena: k => { tela(k, [-2.1, .95, -.7], 1.6, 1.3, w => w.em([0, 0.65, 0], () => { const q = w; const h = [.38, .34, .24, .1, -.05, -.2]; for (let i = 0; i < 5; i++) q.viga(VERM, [-.55 + i * .22, h[i], .01], [-.33 + i * .22, h[i + 1], .01], .025); q.bloco('#3a3a3a', [0, -.45, 0], [1.25, .02, .01]); q.bloco('#3a3a3a', [-.62, -.45, 0], [.02, .95, .01]); }), { fundo: PAPEL, ouro: true }); tela(k, [0, .95, -.7], 1.6, 1.3, w => w.em([0, 0.65, 0], () => { const q = w; q.bloco('#f0d8a0', [0, -.6, -.004], [1.5, 1.2, .01]); for (let i = 0; i < 3; i++) { const x = -.45 + i * .3; q.esfera('#c98f66', [x, -.1, .01], .11, [1, 1, .1], 2); q.bloco([AZUL, VERM, VERDE][i], [x, -.5, .01], [.2, .3, .01]); q.bloco('#1a1a1e', [x + .06, -.26, .02], [.09, .13, .01]); } q.esfera('#8a5a3c', [.48, .12, .01], .13, [1, 1, .1], 2); q.bloco(ROXO, [.48, -.5, .01], [.26, .5, .01]); }), { ouro: true }); tela(k, [2.1, .95, -.7], 1.6, 1.3, w => w.em([0, 0.65, 0], () => { const q = w; q.bloco('#8ab8d0', [0, -.6, -.004], [1.5, 1.2, .01]); q.bloco('#7a9a5a', [0, -.6, 0], [1.5, .45, .01]); q.bloco('#d8a070', [.35, -.3, .01], [.4, .4, .01]); q.esfera('#f8e080', [-.45, .32, .01], .12, [1, 1, .1], 2); }), { ouro: true }); for (let i = 0; i < 3; i++) k.pessoa([-2.4 + i * 2.2, 0, .5], { ...eu(i), rot: Math.PI - .2 + i * .2 }); },
    },
    {
      trilho: 'Quatro cuidados', quando: 'Unidade, período, base', onde: 'Laboratório de dados', titulo: ['30% não são', '30 mil'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Leia a unidade: 30% de abandono não é 30 mil alunos. Leia o período: um gráfico até 2019 não autoriza falar de hoje. Separe absoluto de proporção: 10% de pouca gente pode ser menos que 2% de muita. E não estenda um dado do Nordeste ao Brasil inteiro.',
      gancho: 'O que acontece quando se lê com pressa?', camera: { ang: 0, alt: 17, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: '10% de poucos', em: [-1.9, 1.7, 0], nota: 'Proporção alta numa população bem pequena.' }, { t: '2% de muitos', em: [1.7, 1.9, 0], nota: 'Proporção baixa, mas numa população enorme.' }],
      cena: k => { k.com('pintura', () => { k.cilindro('#d8e0e4', [-1.9, 0, .2], .85, .05, .85, 40); k.cilindro('#d8e0e4', [1.4, 0, 0], 1.85, .05, 1.85, 48); }); const boneco = (x: number, z: number, c: string) => { k.com('madeira', () => { k.cone(c, [x, .05, z], .075, .22, 14); k.esfera(c, [x, .3, z], .055, [1, 1, 1], 2); }); }; for (let i = 0; i < 10; i++) { const a = i * 2.4, r = .2 * Math.sqrt(i + .5); boneco(-1.9 + Math.cos(a) * r, .2 + Math.sin(a) * r, i ? '#9aa8b0' : VERM); } for (let i = 0; i < 150; i++) { const a = i * 2.4, r = .142 * Math.sqrt(i + .5); boneco(1.4 + Math.cos(a) * r, Math.sin(a) * r, i % 50 === 7 ? VERM : '#9aa8b0'); } k.placa('10%', [-1.9, .02, 1.15], { w: .8, h: .3, fundo: VERM, tinta: PAPEL }); },
    },
    {
      trilho: 'A distorção', quando: 'Sarampo, 2015 a 2021', onde: 'Sala de vacina', titulo: ['Quatro em cinco', 'se vacinaram'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'Segundo o Ministério da Saúde, a cobertura da primeira dose contra o sarampo caiu de cerca de 96% em 2015 para menos de 80% em 2021. Uso correto: a queda rompeu a barreira coletiva. Uso distorcido: “quatro em cada cinco não se vacinam”. O dado diz o oposto.',
      gancho: 'Então basta copiar o número certo?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Protegidas', em: [-.65, 1.2, .4], nota: 'São cerca de quatro em cada cinco crianças.' }, { t: 'Desprotegida', em: [2, 1.75, .3], nota: 'Uma em cinco basta para romper a barreira.' }],
      cena: k => { k.com('pintura', () => { for (let i = 0; i < 5; i++) k.cilindro(i < 4 ? '#8ac0a8' : '#e8b0a0', [-2.3 + i * 1.08, 0, .2], .42, .05, .42, 32); }); for (let i = 0; i < 5; i++) { k.pessoa([-2.3 + i * 1.08, .05, .2], { ...eu(i), rot: 0, esc: 1.2, braco: i < 4 ? 'alto' : undefined }); if (i < 4) k.com('pano', () => k.bloco('#f0d8b0', [-2.14 + i * 1.08, .5, .32], [.07, .045, .02])); } k.com('madeira', () => { for (let i = 0; i < 4; i++) k.bloco('#4a8a7a', [-2.3 + i * 1.08, 0, .85], [.85, .32, .06]); }); k.pessoa([-3.1, 0, -.4], { ...eu(1), cor: '#eef0ee', saia: undefined, calca: '#4a5058', rot: .8 }); k.placa('96%', [-1.6, 1.35, -.9], { w: .95, h: .45, fundo: VERDE, tinta: PAPEL, pes: true }); k.placa('menos de 80%', [.8, .95, -.9], { w: 1.6, h: .45, fundo: VERM, tinta: PAPEL, pes: true }); k.seta('#c8402e', [-1, 1.5, -.85], [-.15, 1.2, -.85]); },
    },
    {
      trilho: 'Três passos', quando: 'Do dado ao argumento', onde: 'Riacho', titulo: ['O dado não', 'atravessa sozinho'], luz: 'dia', chao: 'grama', fundo: 'floresta', limpo: [0, 0, 2, 2], som: ['mar', 'passaros'],
      texto: 'Apresente o dado com a fonte. Interprete: “essa queda rompe a proteção coletiva, que exige cobertura acima de 95% para o sarampo”. Relacione à tese: “por isso a hesitação vacinal deixou de ser escolha individual e se tornou problema de saúde pública”. Três pedras, um caminho.',
      gancho: 'E com uma charge?', camera: { ang: 0, alt: 18, dist: 12.2, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Dado', em: [-2.8, 1.75, .3], nota: 'O corretor já o conhece: está na coletânea.' }, { t: 'Tese', em: [2.8, 1.75, .3], nota: 'Só se chega aqui dizendo o que o dado prova.' }],
      cena: k => { k.com('vidro', () => { for (let i = 0; i < 9; i++) k.cilindro('#5a9aa8', [Math.sin(i * .8) * .2, .004 + i * .0008, -1.7 + i * .42], 1.75, .01, 1.75, 44); }); ['apresente', 'interprete', 'relacione'].forEach((t, i) => { const x = -1.35 + i * 1.35; k.com('rocha', () => k.cilindro('#8a8474', [x, 0, .25], .52, .2, .44, 12)); k.placa(t, [x, .2, .5], { w: .95, h: .25, fundo: [AZUL, OURO, VERDE][i], tinta: PAPEL }); }); k.pessoa([0, .2, .15], { ...eu(1), rot: 1.4, andando: true, mao: 'livro' }); k.pessoa([-2.8, 0, .3], { ...eu(0), rot: 1.4 }); k.pessoa([2.8, 0, .3], { ...eu(2), rot: -1.4, braco: 'alto' }); k.moita([-3, 0, -.8], 1); k.moita([3.1, 0, -.9], 1.1); },
    },
    {
      trilho: 'A charge', quando: 'Afogado em avisos', onde: 'Quarto', titulo: ['Soterrado', 'de notificações'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Apresente: a coletânea representa o usuário soterrado por alertas. Interprete: a atenção se fragmentou em interrupções constantes. Relacione: isso compromete o estudo, que exige concentração prolongada. A charge não é só humor: ela argumenta por exagero.',
      gancho: '', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O exagero', em: [0, 2.05, .2], nota: 'A pilha é absurda para que a crítica apareça.' }, { t: 'O estudo', em: [2.3, 1.5, .4], nota: 'O livro aberto que ninguém consegue mais ler.' }],
      cena: k => { for (let i = 0; i < 70; i++) { const a = i * 2.4, r = .2 * Math.sqrt(i), y = Math.max(.02, .95 - r * .58) * (.35 + (i % 4) * .2); k.com('pintura', () => { k.bloco(['#e8604a', '#4a90c8', '#f0b83a', '#5aa878', '#f4f0e8'][i % 5], [-.4 + Math.cos(a) * r * 1.05, y, .1 + Math.sin(a) * r * .7], [.4, .24, .05], [-.3 + (i % 3) * .3, a, (i % 5 - 2) * .2]); }); } k.pessoa([-.4, .5, .1], { ...eu(0), rot: 0, braco: 'alto', esc: 1.6 }); for (let i = 0; i < 6; i++) k.vivo(() => k.com('pintura', () => k.bloco(['#e8604a', '#4a90c8', '#f0b83a'][i % 3], [0, 0, 0], [.34, .2, .04])), (g, t) => { const f = (t * .16 + i / 6) % 1; g.position.set(-1.6 + i * .5, 2.7 - f * 1.9, -.1 + (i % 2) * .5); g.rotation.set(f * 3, f * 2, i); }); k.mesa([2.3, 0, .4], 1.1, .7, { h: .5, papeis: 1 }); k.livro([2.3, .52, .4], .17, VERDE); k.foco = { em: [-.4, 2, 1.4], forca: 10, cor: '#ffd8b0' }; },
    },
  ],
};

export const autoral1: Narrativa = {
  id: 'summary-redacao-lendo-a-coletanea-a-compreensao-e-o-texto-autoral-i', nome: 'Texto Autoral I', materia: 'redacao',
  fecho: 'Se o texto faz sentido para quem não recebeu a prova, há autoria.',
  atos: [
    {
      trilho: 'A cópia', quando: 'Uso ou transcrição', onde: 'Sala de prova', titulo: ['O carimbo', 'não escreve'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Usar a coletânea é tomar dela uma informação e transformá-la em material seu. Copiar é transcrever trechos como se fossem do seu texto, com ou sem aspas. Repetir “evasão escolar” é necessário: o limite está nas sequências de frases, e não nas palavras do tema.',
      gancho: 'O que a banca faz com a linha copiada?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Coletânea', em: [-1.9, 2.55, -.3], nota: 'O texto da banca, que o corretor conhece de cor.' }, { t: 'Folha copiada', em: [1.9, 2.55, -.3], nota: 'As mesmas frases, na mesma ordem, em outra letra.' }],
      cena: k => { const m = { 2: '#f2d27a', 3: '#f2d27a', 4: '#f2d27a', 5: '#f2d27a' }; folhao(k, [-1.9, .5, -.4], { w: 1.6, h: 1.8, linhas: 12, marcas: m, rot: .1 }); folhao(k, [1.9, .5, -.4], { w: 1.6, h: 1.8, linhas: 12, marcas: m, rot: -.1 }); k.mesa([0, 0, .3], 1.3, .7, { h: .5, papeis: 1 }); k.vivo(() => { k.com('madeira', () => { k.cilindro('#7a4a2a', [0, .1, 0], .07, .28, .05, 18); k.esfera('#7a4a2a', [0, .42, 0], .1, [1, 1, 1], 3); }); k.com('metal', () => k.bloco('#8a2a30', [0, 0, 0], [.36, .1, .24])); }, (g, t) => g.position.set(.38, .53 + Math.max(0, Math.sin(t * 2.4)) * .35, .3)); k.pessoa([0, 0, -.35], { ...eu(0), rot: 0 }); elo(k, [-1.05, 1.5, 0], [1.05, 1.5, 0], '#c8402e', .4); },
    },
    {
      trilho: 'O apagador', quando: 'Linhas desconsideradas', onde: 'Mesa de correção', titulo: ['Trinta escritas,', 'sete contadas'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'No Enem, linhas copiadas dos textos motivadores saem da contagem. Como textos com até sete linhas recebem zero, quem copia muito pode zerar com a folha cheia. Nos vestibulares paulistas a conta é outra, mas a autoria pesa: reproduzir mostra leitura passiva.',
      gancho: 'Como dizer o mesmo sem copiar?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Sobraram sete', em: [-1.2, 2.85, -.2], nota: 'O resto da folha foi descontado da contagem.' }, { t: 'O corretor', em: [1.9, 1.95, 0], nota: 'Tem a mesma coletânea em mãos e confere tudo.' }],
      cena: k => { folhao(k, [-1.2, .4, -.3], { w: 1.8, h: 2.2, linhas: 30, cheias: 7 }); k.com('liso', () => { for (let i = 7; i < 30; i++) k.bloco('#d8d4cc', [-1.2, .4 + 2.2 - .14 - i * .0653, -.27], [1.35 - (i % 4) * .15, .02, .008]); }); k.vivo(() => { k.com('pano', () => k.bloco('#e07a8a', [0, 0, 0], [.4, .22, .14], [0, 0, .3])); }, (g, t) => g.position.set(-1.2 + Math.sin(t * 1.4) * .6, 1.15, -.12)); corretor(k, 1.9, .5, eu(6)); k.pessoa([-2.8, 0, .5], { ...eu(0), rot: 1.2 }); },
    },
    {
      trilho: 'Reformular', quando: 'Três técnicas', onde: 'Oficina de cerâmica', titulo: ['Mesmo barro,', 'outra peça'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'Mude a classe das palavras: “os jovens abandonam” vira “o abandono entre jovens”. Inverta a ordem lógica: “a evasão tem uma de suas causas no trabalho precoce”. Ou, a mais útil, integre a informação a uma frase sua, em que ela vira premissa de um raciocínio.',
      gancho: 'Trocar por sinônimos basta?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'A informação', em: [-2.1, 1.55, .3], nota: 'O barro é o mesmo que a coletânea entregou.' }, { t: 'A sua frase', em: [0, 1.75, .3], nota: 'A forma nova nasce da mão de quem escreve.' }],
      cena: k => { k.com('terra', () => { k.esfera('#a86a48', [-2.1, .28, .4], .42, [1.2, .75, 1], 3); k.esfera('#a86a48', [-1.6, .14, .7], .2, [1.1, .8, 1], 3); }); k.com('madeira', () => { k.cilindro('#6a4630', [0, 0, .3], .5, .08, .5, 32); k.cilindro('#6a4630', [0, .08, .3], .07, .5, .07, 16); }); k.girar(() => { k.com('madeira', () => k.cilindro('#8a5f3c', [0, 0, 0], .42, .05, .42, 34)); k.com('terra', () => { k.cilindro('#b87450', [0, .05, 0], .16, .16, .27, 34); k.cilindro('#b87450', [0, .21, 0], .27, .16, .2, 34); k.cilindro('#b87450', [0, .37, 0], .2, .14, .26, 34); }); }, [0, .58, .3], 2.4); k.pessoa([.72, 0, .2], { ...eu(1), rot: -1.3, braco: 'baixo' }); k.com('madeira', () => { k.bloco('#8a5f3c', [2.1, .55, -.3], [1.6, .06, .45]); k.bloco('#8a5f3c', [2.1, 1.15, -.3], [1.6, .06, .45]); for (const s of [-1, 1]) k.bloco('#6a4630', [2.1 + s * .78, 0, -.3], [.06, 1.7, .45]); }); for (let i = 0; i < 6; i++) k.jarro([1.55 + (i % 3) * .55, i < 3 ? .61 : 1.21, -.25], 1 + (i % 2) * .25, ['#b87450', '#4a7a8a', '#c8a050'][i % 3]); k.jarro([1.7, 0, .5], 1.6, '#a8583c'); },
    },
    {
      trilho: 'O disfarce', quando: 'Três versões', onde: 'Camarim', titulo: ['Bigode postiço', 'não é autoria'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Cópia disfarçada: “Vários alunos saem da escola porque precisam ajudar na renda.” Com autoria: “Quando a renda familiar depende do trabalho do filho adolescente, a escola sem horário flexível impõe uma escolha que quase sempre se resolve contra o estudo.” Há mecanismo e ponto de vista.',
      gancho: 'Onde mais a autoria aparece?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Original', em: [-2, 2.1, .3], nota: 'A frase tal como veio na coletânea da prova.' }, { t: 'Disfarçada', em: [0, 2.1, .3], nota: 'Sinônimos na mesma frase: reconhece-se na hora.' }, { t: 'Autoral', em: [2, 2.1, .3], nota: 'Outra estrutura, com causa e consequência.' }],
      cena: k => { k.pessoa([-2, 0, .3], { ...eu(0), rot: 0, esc: 1.75 }); k.pessoa([0, 0, .3], { ...eu(0), rot: 0, esc: 1.75, chapeu: 'cartola' }); k.com('pano', () => { for (const s of [-1, 1]) k.viga('#1a1410', [0, .955, .47], [s * .12, .93, .44], .025, 5, .008); }); k.pessoa([2, 0, .3], { ...eu(1), rot: 0, esc: 1.75, mao: 'livro' }); k.com('madeira', () => { for (const x of [-2, 0, 2]) { k.bloco('#8a5f3c', [x, .2, -.75], [1.35, 2.1, .06]); k.bloco('#c8dce4', [x, .3, -.71], [1.15, 1.9, .02]); } }); for (const x of [-2, 0, 2]) for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.luzinha('#ffe8b0', [x + s * .62, .45 + i * .4, -.69], .035); },
    },
    {
      trilho: 'Quatro lugares', quando: 'Texto que se sustenta', onde: 'Correio', titulo: ['O leitor', 'que não viu a prova'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'A autoria aparece na tese, na escolha dos argumentos, no repertório e na proposta. Teste: o texto faz sentido para quem não conhece a coletânea? “Como mostra o texto II” depende dela. Diga o conteúdo: “a queda da cobertura vacinal registrada no gráfico”.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Sem coletânea', em: [1.8, 1.95, .4], nota: 'Recebe só a sua redação, e precisa entender tudo.' }, { t: 'O texto', em: [-.2, 2.05, .2], nota: 'Leva consigo cada informação de que precisa.' }],
      cena: k => { k.pessoa([-2.2, 0, .4], { ...eu(1), rot: 1.2, braco: 'alto' }); folhao(k, [-.2, .55, .1], { w: .95, h: 1.2, linhas: 10 }); k.pessoa([1.8, 0, .4], { ...eu(6), rot: -1.2 }); k.casa([2.6, 0, -1.1], { esc: .9, parede: '#d8b890' }); k.com('metal', () => { k.cilindro('#c8302a', [-3, 0, .1], .24, .95, .24, 28); k.esfera('#c8302a', [-3, .95, .1], .25, [1, .5, 1], 3); k.bloco('#1a1a1a', [-3, .78, .33], [.28, .04, .03]); }); k.arvore([-1.6, 0, -1.2], 1); },
    },
  ],
};

export const autoral2: Narrativa = {
  id: 'summary-redacao-lendo-a-coletanea-a-compreensao-e-o-texto-autoral-ii', nome: 'Texto Autoral II', materia: 'redacao',
  fecho: 'Antes de usar um repertório, pergunte: o que isto prova sobre o meu tema?',
  atos: [
    {
      trilho: 'A mesa', quando: 'Textos como interlocutores', onde: 'Café', titulo: ['Conversar', 'com a coletânea'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['multidao'],
      texto: 'Os textos motivadores não são autoridades a repetir: são interlocutores. Um ensaio de filósofo, um trecho literário, uma reportagem, cada um com sua posição. Na Fuvest e na Unicamp, eles costumam contrastar, e a banca espera que você puxe a cadeira e tome partido.',
      gancho: 'O que se pode responder a um texto?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Os textos', em: [-1.7, 1.95, .1], nota: 'Cada um fala de um lugar e defende uma ideia.' }, { t: 'Você', em: [1.75, 1.95, .3], nota: 'Também tem voz nesta mesa, com argumentos.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#7a5236', [0, .5, .2], 1.05, .06, 1.05, 44); k.cilindro('#5a3a24', [0, 0, .2], .12, .5, .1, 20); k.cilindro('#5a3a24', [0, 0, .2], .45, .06, .4, 28); }); for (const [x, z, r, i] of [[-1.7, .3, 1.4, 6], [-.75, -.75, .5, 2], [.75, -.75, -.5, 3], [1.75, .4, -1.4, 1]] as const) k.pessoa([x, 0, z], { ...eu(i), rot: r, barba: i === 6, braco: i === 1 ? 'alto' : undefined }); k.livro([-.55, .57, .25], .15, VERM, .3); k.livro([0, .57, -.2], .15, VERDE); k.com('liso', () => { for (const [x, z] of [[.5, .3], [-.1, .75]] as const) { k.cilindro('#f0ece0', [x, .56, z], .11, .015, .12, 22); k.cilindro('#f0ece0', [x, .575, z], .05, .09, .065, 20); } }); },
    },
    {
      trilho: 'Três respostas', quando: 'Sim, em parte, não', onde: 'Bifurcação', titulo: ['O texto afirma;', 'porém…'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Concordar e aprofundar: acrescentar a causa que o texto não explicou. Concordar em parte: “o texto atribui a evasão ao trabalho precoce, mas a evasão também atinge jovens que não trabalham”. Discordar: dar razões. Arriscado não é discordar; é discordar sem fundamento.',
      gancho: 'E o que vem de fora da prova?', camera: { ang: 0, alt: 18, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Aprofundar', em: [-2.3, 1.9, -.3], nota: 'Aceita a ideia e vai ainda mais fundo que ela.' }, { t: 'Em parte', em: [0, 2.05, -.7], nota: 'Aceita a ideia e mostra até onde ela vai.' }, { t: 'Discordar', em: [2.3, 1.9, -.3], nota: 'Recusa a posição do texto, com razões à vista.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 8; i++) { for (const s of [-1, 0, 1]) k.cilindro('#b89468', [s * i * .36, .004 + i * .0005, .85 - i * .22], .34, .014, .34, 26); } k.cilindro('#b89468', [0, .003, 1.1], .42, .014, .42, 26); }); [['sim, e…', VERDE], ['sim, mas…', OURO], ['não, pois…', VERM]].forEach(([t, c], i) => k.placa(t, [(i - 1) * 2.3, .8, i === 1 ? -.95 : -.6], { w: 1.35, h: .42, fundo: c, tinta: PAPEL, pes: true })); k.pessoa([0, 0, .8], { ...eu(1), rot: Math.PI, mao: 'livro' }); k.moita([-1.2, 0, -.9], .8); k.moita([1.2, 0, -.9], .8); k.arvore([3.3, 0, -1.4], 1); },
    },
    {
      trilho: 'A analogia', quando: 'Do artesão ao aplicativo', onde: 'Duas oficinas', titulo: ['A máquina', 'e o celular'], luz: 'tarde', chao: 'cidade', fundo: 'fabricas', som: ['maquinas'],
      texto: 'Revolução Industrial num texto sobre trabalho por aplicativo: enfeite ou prova? Vira prova se você mostrar a analogia. A passagem do trabalho artesanal ao fabril também reorganizou jornadas e direitos. Sem essa frase, é repertório de bolso, e o avaliador percebe.',
      gancho: 'Como dosar os dois lados?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A fábrica', em: [-1.9, 2.5, -.4], nota: 'O relógio da fábrica reorganizou a jornada.' }, { t: 'O aplicativo', em: [2, 2.3, 0], nota: 'Agora quem organiza a jornada é uma tela acesa.' }],
      cena: k => { k.fabrica([-2.1, 0, -.9], { esc: 1, chamines: 2, fumaca: true }); for (let i = 0; i < 3; i++) k.pessoa([-2.8 + i * .6, 0, .4], { ...eu(i), chapeu: 'boina', cor: '#6a5a4a', rot: .3 }); k.relogio([-.7, 1.35, -.4], .34, 6); k.com('madeira', () => k.viga('#5a3a24', [-.7, 0, -.45], [-.7, 1.3, -.45], .05)); celular(k, [2.7, .1, -.4], 1); k.em([1.6, 0, .4], () => { k.com('metal', () => { for (const x of [-.4, .4]) k.anel('#1c1c1e', [x, .27, 0], .25, .03, [0, 0, 0]); k.viga('#c84a30', [-.4, .27, 0], [0, .3, 0], .025); k.viga('#c84a30', [0, .3, 0], [.3, .62, 0], .025); k.viga('#c84a30', [-.15, .6, 0], [.3, .6, 0], .025); k.viga('#c84a30', [0, .3, 0], [-.18, .68, 0], .025); k.viga('#c84a30', [.4, .27, 0], [.28, .75, 0], .025); }); k.bloco('#1c1c1e', [-.18, .67, 0], [.2, .04, .1]); }); k.pessoa([1.1, 0, .6], { ...eu(3), rot: .5, mao: 'saco', corMao: '#d8492f' }); elo(k, [-.7, 1.8, -.2], [1.9, 1.7, -.2], '#e0a030', .5); },
    },
    {
      trilho: 'O equilíbrio', quando: 'Coletânea e repertório', onde: 'Sala de estudo', titulo: ['Nem só da prova,', 'nem só de casa'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Peso demais na coletânea: o texto só reorganiza o que a banca deu. Peso demais no repertório: parece escrito antes da prova, para qualquer tema. No equilíbrio, a coletânea delimita o recorte e dá um ou dois dados; o repertório externo aprofunda a análise.',
      gancho: 'Como isso fica num tema real?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Coletânea', em: [-1.5, 1.95, .2], nota: 'O recorte e um dado, sempre reformulados.' }, { t: 'Repertório', em: [1.5, 1.95, .2], nota: 'A causa que a coletânea da prova não explorou.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#6a4630', [0, 0, 0], .38, .1, .28, 30); k.cone('#8a5f3c', [0, .1, 0], .24, .62, 24); }); k.vivo(() => { k.com('madeira', () => k.bloco('#a87a4a', [0, 0, 0], [3.9, .07, .75])); k.com('liso', () => { for (let i = 0; i < 6; i++) k.bloco(i % 2 ? '#fffaf0' : '#f0e6d0', [-1.5 + (i % 2) * .05, .07 + i * .05, 0], [.6, .045, .5]); }); k.com('pintura', () => { for (let i = 0; i < 4; i++) k.bloco([AZUL, VERM, VERDE, OURO][i], [1.5 + (i % 2) * .06, .07 + i * .09, 0], [.62, .085, .46]); }); }, (g, t) => { g.position.set(0, .7, 0); g.rotation.z = Math.sin(t * .6) * .045; }); k.pessoa([-2.8, 0, .4], { ...eu(0), rot: 1 }); k.pessoa([2.8, 0, .4], { ...eu(1), rot: -1 }); acervo(k, -1.7, 3); },
    },
    {
      trilho: '1904', quando: 'Hesitação vacinal', onde: 'Rio de Janeiro', titulo: ['A Revolta', 'que explica hoje'], luz: 'tarde', chao: 'cidade', fundo: 'casario', som: ['multidao', 'fogo'],
      texto: 'Primeiro desenvolvimento: o dado da coletânea sobre a queda da cobertura vacinal, reformulado e interpretado. Segundo: a Revolta da Vacina, de 1904, mostra que a desconfiança cresce quando se impõe a vacinação sem informar. O passado sustenta a proposta: comunicação pública.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Imposição', em: [2.1, 2, .2], nota: 'A vacina chegou com ordem, sem explicação.' }, { t: 'Desconfiança', em: [-1.7, 2, .3], nota: 'A rua respondeu com barricadas naquele 1904.' }],
      cena: k => { k.rua(8, -1.5, { tipo: 'sobrado' }); k.barricada([-1.1, 0, .35], 2.4); for (let i = 0; i < 5; i++) k.pessoa([-2.6 + i * .6, 0, -.25 - (i % 2) * .25], { ...eu(i), chapeu: i % 2 ? 'boina' : 'palha', cor: ['#8a7a62', '#6a6458', '#a08a68'][i % 3], rot: 1.2, braco: i % 2 ? 'alto' : undefined }); k.fogo([-.2, .1, .75], .22); k.pessoa([2.1, 0, .2], { ...eu(3), cor: '#e8e4d8', barba: true, rot: -1.2, mao: 'mala' }); for (let i = 0; i < 2; i++) k.pessoa([2.6 + i * .45, 0, -.2 + i * .4], { ...eu(i + 4), farda: true, cor: '#3a4a6a', calca: '#3a4a6a', chapeu: 'quepe', rot: -1.3 }); },
    },
  ],
};

export const ambienteRep: Narrativa = {
  id: 'summary-redacao-incrementando-o-repertorio-meio-ambiente', nome: 'Repertório: Meio Ambiente', materia: 'redacao',
  fecho: 'Escolha o conceito pelo mecanismo, ancore num caso brasileiro e diga o que ele explica.',
  atos: [
    {
      trilho: 'Externalidade', quando: 'Quem paga a conta', onde: 'Rio abaixo', titulo: ['O lucro fica,', 'a sujeira desce'], luz: 'tarde', chao: 'grama', fundo: 'fabricas', som: ['maquinas', 'mar'],
      texto: 'A fábrica despeja efluente no rio, e a cidade de baixo paga o tratamento da água. Externalidade negativa é isso: o custo de uma atividade pago por quem não a pratica. O lucro fica com um, a conta com outro. Não é sinônimo de qualquer poluição.',
      gancho: 'E quando o recurso é de todos?', camera: { ang: 0, alt: 18, dist: 12.6, alvo: [0, .8, 0] },
      rotulos: [{ t: 'Quem lucra', em: [-2.3, 2.45, -.5], nota: 'Produz, vende e devolve o que sobra ao rio.' }, { t: 'Quem paga', em: [2.4, 1.8, .1], nota: 'Não participou da atividade e recebeu a conta.' }],
      cena: k => { k.com('vidro', () => { for (let i = 0; i < 17; i++) k.cilindro(i < 5 ? '#5a8a98' : ['#7a6a48', '#84704c', '#6f6a50'][i % 3], [-3.4 + i * .42, .004 + i * .0006, .35 + Math.sin(i * .5) * .18], .48, .01, .48, 32); }); k.fabrica([-2.4, 0, -.95], { esc: 1, chamines: 2, fumaca: true }); k.com('metal', () => { k.cilindro('#5a6066', [-1.35, .22, -.35], .13, .5, .13, 22, [Math.PI / 2, 0, 0]); }); k.com('vidro', () => k.viga('#8a7a40', [-1.35, .2, -.1], [-1.35, .02, .12], .09, 10)); k.casa([1.9, 0, -.9], { esc: .8, parede: '#d8b088' }); k.casa([2.9, 0, -1.1], { esc: .75, parede: '#a8b8a0' }); k.pessoa([1.7, 0, 1], { ...eu(1), rot: Math.PI - .3 }); k.jarro([2.2, 0, 1], 1.3, '#4a7a9a'); k.pessoa([2.7, 0, .95], { ...eu(0), rot: Math.PI + .4 }); k.moita([-.2, 0, -.7], .8); },
    },
    {
      trilho: 'Os comuns', quando: 'Hardin, 1968', onde: 'Poço da vila', titulo: ['Cada um tira', 'só um pouco'], luz: 'dia', chao: 'lama', fundo: 'sertao', som: ['vento'],
      texto: 'Garrett Hardin formulou em 1968 a tragédia dos comuns: um recurso de todos, como um aquífero, tende ao esgotamento quando cada usuário age só pelo próprio ganho. Ninguém quis secar o poço. Cada balde fazia sentido; a soma deles, não.',
      gancho: 'E o dano, cai sobre quem?', camera: { ang: 4, alt: 17, dist: 12, alvo: [0, .85, 0] },
      rotulos: [{ t: 'De todos', em: [0, 2.1, 0], nota: 'Sem dono e sem nenhuma regra combinada de uso.' }, { t: 'De cada um', em: [2.3, 1.65, .4], nota: 'O ganho é individual, a perda é repartida.' }],
      cena: k => { k.com('tijolo', () => { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; k.bloco('#a88a68', [Math.cos(a) * .62, 0, Math.sin(a) * .62], [.26, .5, .16], [0, -a + 1.57, 0]); } }); k.cilindro('#1a1a18', [0, .02, 0], .54, .02, .54, 34); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#7a5236', [s * .68, 0, 0], [s * .68, 1.5, 0], .05); k.viga('#7a5236', [-.75, 1.45, 0], [.75, 1.45, 0], .06); }); k.viga('#c8b088', [0, 1.4, 0], [0, .35, 0], .012); for (let i = 0; i < 7; i++) { const a = -.5 + i * .7, x = Math.cos(a) * 1.95, z = .1 + Math.sin(a) * .85; k.pessoa([x, 0, z], { ...eu(i), rot: Math.atan2(-x, -z), esc: 1.45, chapeu: i % 2 ? 'palha' : undefined }); k.com('metal', () => k.cilindro(['#8a9298', '#4a7a9a', '#b86a3a'][i % 3], [x * .82 + .15, 0, z * .82 + .15], .1, .2, .14, 20)); } k.com('terra', () => { for (let i = 0; i < 16; i++) k.bloco('#5a4430', [k.sorte(-3, 3), .004, k.sorte(.9, 1.6)], [.4, .006, .02], [0, i, 0]); }); },
    },
    {
      trilho: 'A encosta', quando: 'Justiça ambiental', onde: 'Morro, depois da chuva', titulo: ['O dano', 'tem endereço'], luz: 'inverno', chao: 'lama', fundo: 'serra', som: ['chuva'],
      texto: 'Os danos ambientais não se distribuem por acaso: recaem mais sobre populações pobres, negras, indígenas e periféricas. É o que o conceito de justiça ambiental mostra. Nas enchentes, a encosta escorre sobre quem só encontrou moradia ali. A chuva é a mesma; o risco, não.',
      gancho: 'Que caso brasileiro prova isso?', camera: { ang: -4, alt: 16, dist: 12.6, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Área de risco', em: [1.6, 2.9, -.6], nota: 'A moradia possível fica onde o morro desce.' }, { t: 'Área segura', em: [-2.4, 2, -.3], nota: 'Mesma cidade, mesma chuva, outro terreno.' }],
      cena: k => { k.com('terra', () => k.chapa('#8a5f42', [[-.4, 0], [3.8, 0], [3.8, 2.1], [2.6, 1.7], [1.2, .95]], [0, 0, -.9], 0, 1.3)); k.em([1.35, 1, -.45], () => k.casa([0, 0, 0], { esc: .55, parede: '#c86a4a' }), 0); k.em([2.25, 1.5, -.45], () => k.casa([0, 0, 0], { esc: .55, parede: '#d8a868' }), 0); k.em([3.1, 1.84, -.45], () => k.casa([0, 0, 0], { esc: .5, parede: '#8a9a8a' }), 0); k.com('terra', () => { for (let i = 0; i < 7; i++) k.cilindro('#6a4630', [.9 - i * .1, .01 + i * .002, .2 + i * .13], .55 - i * .03, .03, .5, 28); }); k.com('reboco', () => k.bloco('#e8e0d0', [-2.4, 0, -.8], [1.6, 1.35, .9])); k.bloco('#c8b898', [-2.4, 1.35, -.8], [1.75, .1, 1.05]); for (const s of [-.4, .4]) k.caixilho([-2.4 + s, .5, -.33], .42, .5, { luz: true }); for (let i = 0; i < 3; i++) k.pessoa([-.7 + i * .55, 0, .8], { ...eu(i), rot: -1.4, andando: true, mao: 'saco', esc: 1.4 }); k.cair('chuva', 80, 5); },
    },
    {
      trilho: 'A lama', quando: 'Mariana 2015, Brumadinho 2019', onde: 'Vale da barragem', titulo: ['Uma escolha', 'mais barata'], luz: 'tarde', chao: 'lama', fundo: 'serra', som: ['vento'],
      texto: 'Mariana, 2015: rompe-se a barragem de Fundão. Brumadinho, 2019: 270 mortes. Citar só como tragédia não argumenta. A barragem era do tipo a montante, de menor custo e maior risco, e a lama atingiu primeiro o refeitório da própria empresa. Aí aparece a escolha econômica.',
      gancho: 'Dá para levar isso a outro tema?', camera: { ang: 0, alt: 18, dist: 12.8, alvo: [0, .9, 0] },
      rotulos: [{ t: 'A montante', em: [-2.2, 2.35, -.7], nota: 'Cada degrau se apoia no rejeito do anterior.' }, { t: 'O refeitório', em: [1.7, 1.75, .3], nota: 'Estava logo abaixo, bem no caminho da lama.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 4; i++) k.bloco('#9a7048', [-2.6 - i * .22, i * .38, -.6], [2.2 - i * .3, .38, 2.2]); k.bloco('#6a4028', [-3.4, 1.52, -.6], [.7, .04, 2.1]); }); k.com('terra', () => { for (let i = 0; i < 12; i++) k.cilindro('#7a4a30', [-1.6 + i * .3, .02 + Math.sin(i) * .004, .35 + Math.sin(i * .7) * .2], .62, .05, .56, 30); }); k.com('reboco', () => k.bloco('#e0d8c4', [1.7, 0, -.35], [1.9, 1, .8], [0, 0, -.04])); k.com('telha', () => k.bloco('#a8583c', [1.7, 1, -.35], [2.1, .1, 1], [0, 0, -.04])); for (let i = 0; i < 3; i++) k.caixilho([1.15 + i * .55, .45, .06], .36, .4); for (let i = 0; i < 3; i++) k.em([1 + i * .6, .06, .65 + (i % 2) * .2], () => k.cadeira([0, 0, 0], i, .9), i * .8); k.pessoa([2.9, 0, .8], { ...eu(1), rot: -1.3 }); k.pessoa([3.2, 0, .3], { ...eu(6), rot: -1.3 }); k.moita([.2, 0, -1], .9); },
    },
    {
      trilho: 'A adaptação', quando: 'Transição energética', onde: 'Litoral do Nordeste', titulo: ['O mesmo par,', 'outro problema'], luz: 'dia', chao: 'areia', fundo: 'dunas', som: ['vento', 'mar'],
      texto: 'O tema pede a transição energética no Brasil. O par se reajusta: a externalidade agora é a emissão do combustível fóssil; a justiça ambiental aparece nas comunidades afetadas por parques eólicos no Nordeste. Repertório é ponto de partida, não texto pronto.',
      gancho: '', camera: { ang: 4, alt: 14, dist: 13, alvo: [0, 1.4, 0] },
      rotulos: [{ t: 'Energia limpa', em: [1.6, 3.5, -.8], nota: 'Emite menos e, ainda assim, ocupa território.' }, { t: 'A comunidade', em: [-2, 1.7, .3], nota: 'Vive ao pé das torres e sente os efeitos.' }],
      cena: k => { for (const [x, z, h] of [[.6, -1, 2.6], [2.5, -.7, 2.9], [-1.6, -1.6, 2.3]] as const) { k.com('pintura', () => { k.cilindro('#f0f0ec', [x, 0, z], .1, h, .055, 20); k.bloco('#e4e4e0', [x, h - .03, z + .03], [.13, .13, .32]); }); k.girar(() => k.com('pintura', () => { k.esfera('#f0f0ec', [0, 0, 0], .08, [1, 1, 1], 2); for (let i = 0; i < 3; i++) { const a = i * 2.094; k.viga('#f4f4f0', [0, 0, 0], [Math.cos(a) * .95, Math.sin(a) * .95, 0], .05, 6, .012); } }), [x, h + .04, z + .23], .9, 'z'); } k.casa([-2.6, 0, -.4], { esc: .7, parede: '#e8c890' }); for (let i = 0; i < 3; i++) k.pessoa([-1.9 + i * .55, 0, .5 + (i % 2) * .3], { ...eu(i), rot: 1.8, chapeu: i === 1 ? undefined : 'palha' }); k.palmeira([3.2, 0, .3], .8); k.em([.8, .03, .8], () => k.canoa(.75, '#3a7a8a', 0), .2); },
    },
  ],
};

export const ambienteTema: Narrativa = {
  id: 'summary-redacao-analisando-tema-de-redacao-meio-ambiente', nome: 'Tema: Meio Ambiente', materia: 'redacao',
  fecho: 'Cada causa que o texto acusou precisa receber uma ação. O que sobra é promessa.',
  atos: [
    {
      trilho: 'O núcleo', quando: 'Ler a frase temática', onde: 'Montanha de eletrônicos', titulo: ['Descarte,', 'e de eletrônicos'], luz: 'dia', chao: 'lama', fundo: 'metropole', som: ['maquinas'],
      texto: '“Desafios para o descarte adequado de resíduos eletrônicos no Brasil.” Sublinhe o núcleo. “Descarte” e “eletrônicos” excluem lixo orgânico e desmatamento. Quem escreveu sobre aquecimento global pode ter escrito bem e, ainda assim, tangenciado a proposta.',
      gancho: 'De onde vem tanta sucata?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O recorte', em: [0, 2.35, 0], nota: 'Telas, teclados e placas: só isto está em questão.' }, { t: 'Fora dele', em: [2.7, 1.5, .5], nota: 'Lixo orgânico tem outro caminho e outro texto.' }],
      cena: k => { for (let i = 0; i < 60; i++) { const a = i * 2.4, r = .2 * Math.sqrt(i), y = Math.max(0, 1.25 - r * .85) * ((i % 5 + 1) / 5); k.em([Math.cos(a) * r * 1.1, y, -.1 + Math.sin(a) * r * .6], () => { if (i % 4 === 0) k.com('metal', () => { k.bloco('#3a4046', [0, 0, 0], [.55, .42, .3], [0, 0, (i % 3 - 1) * .3]); k.bloco('#7aa0a8', [0, .06, .155], [.42, .3, .01], [0, 0, (i % 3 - 1) * .3]); }); else if (i % 4 === 1) k.com('pintura', () => k.bloco('#d8d0c0', [0, 0, 0], [.55, .05, .2], [.3, 0, .2])); else if (i % 4 === 2) k.com('pintura', () => { k.bloco('#2f7a4a', [0, 0, 0], [.35, .03, .28], [.5, 0, .2]); k.bloco('#c8a040', [.05, .05, .02], [.08, .03, .08]); }); else k.com('metal', () => k.bloco('#1c1e22', [0, 0, 0], [.16, .3, .03], [.4, 0, .5])); }, a); } k.pessoa([-2.6, 0, .5], { ...eu(1), rot: 1.1, mao: 'livro' }); k.pessoa([2, 0, .8], { ...eu(0), rot: -1.2 }); k.cesto([2.7, 0, .5], 1.3); k.com('liso', () => { for (let i = 0; i < 5; i++) k.esfera(['#d8a030', '#8a4a2a', '#c84a3a'][i % 3], [2.6 + (i % 3) * .1, .38 + (i % 2) * .06, .45 + (i % 2) * .12], .08, [1, .9, 1], 2); }); },
    },
    {
      trilho: 'A causa', quando: 'Obsolescência programada', onde: 'Linha de montagem', titulo: ['Feito', 'para durar pouco'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Primeiro argumento, a causa estrutural. Produtos projetados para durar pouco aceleram a troca e multiplicam o resíduo. A logística reversa, prevista na Política Nacional de Resíduos Sólidos, ainda tem baixa cobertura: a esteira só anda num sentido.',
      gancho: 'E no fim da esteira, quem está?', camera: { ang: -4, alt: 17, dist: 12.2, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Nasce', em: [-2.6, 1.75, .1], nota: 'Já sai da fábrica com um prazo para falhar.' }, { t: 'Cai', em: [2.7, 1.5, .2], nota: 'Pouco depois, vira resíduo, e ninguém o busca.' }],
      cena: k => { k.com('metal', () => { k.bloco('#3a4046', [-.2, .42, .1], [5, .1, .8]); for (let i = 0; i < 6; i++) k.viga('#5a6066', [-2.5 + i * .92, 0, .1], [-2.5 + i * .92, .44, .1], .04); k.bloco('#c98a2e', [-.2, .52, .5], [5, .04, .04]); k.bloco('#6a7a84', [-2.9, 0, -.1], [.8, 1.5, 1.1]); k.bloco('#1a1e22', [-2.49, .52, .1], [.03, .5, .7]); }); for (let i = 0; i < 6; i++) k.vivo(() => k.com('metal', () => { k.bloco('#1c1e22', [0, 0, 0], [.2, .36, .04], [-1.1, 0, 0]); k.bloco('#7ac0d8', [0, .02, .02], [.17, .3, .04], [-1.1, 0, 0]); }), (g, t) => { const f = (t * .05 + i / 6) % 1, x = -2.4 + f * 4.9; g.position.set(x, x > 2.3 ? .55 - (x - 2.3) * 2.4 : .55, .15); }); for (let i = 0; i < 14; i++) k.com('metal', () => k.bloco(i % 2 ? '#1c1e22' : '#5a6a74', [2.75 + k.sorte(-.35, .35), .02 + (i % 4) * .07, .2 + k.sorte(-.4, .4)], [.18, .04, .32], [0, i, 0])); for (let i = 0; i < 3; i++) k.pessoa([-1.4 + i * 1.2, 0, -.65], { ...eu(i), rot: 0, chapeu: 'capacete' }); },
    },
    {
      trilho: 'A consequência', quando: 'Quem recebe', onde: 'Beira do lixão', titulo: ['Chumbo e mercúrio', 'na porta de casa'], luz: 'tarde', chao: 'lama', fundo: 'devastado', som: ['vento'],
      texto: 'Segundo argumento, a consequência desigual. Quem recebe o descarte irregular são catadores e moradores de áreas próximas a lixões, expostos a metais pesados como chumbo e mercúrio. Outra dimensão do problema, e não a mesma ideia com outras palavras.',
      gancho: 'Basta pedir consciência?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, .95, 0] },
      rotulos: [{ t: 'Quem cata', em: [-1.2, 1.95, .5], nota: 'Trabalha sem proteção com o que outros largaram.' }, { t: 'Quem mora', em: [2.2, 1.95, -.3], nota: 'O metal pesado chega ao solo e à água da casa.' }],
      cena: k => { for (let i = 0; i < 40; i++) { const a = i * 2.4, r = .19 * Math.sqrt(i); k.com(i % 3 ? 'metal' : 'pano', () => k.bloco(['#5a6066', '#8a7a62', '#3a4046', '#a8583c', '#c8c0b0'][i % 5], [-2.3 + Math.cos(a) * r, Math.max(0, .8 - r * .7) * ((i % 4 + 1) / 4), -.4 + Math.sin(a) * r * .7], [.3, .2, .26], [i % 2 * .4, a, i % 3 * .3])); } k.pessoa([-1.2, 0, .5], { ...eu(0), rot: -1.2, chapeu: 'boina', mao: 'saco' }); k.pessoa([-.4, 0, .8], { ...eu(1), rot: -1.4, chapeu: 'lenco' }); k.em([.55, 0, .3], () => k.com('madeira', () => { k.bloco('#7a5236', [0, .28, 0], [.9, .06, .55]); for (const s of [-1, 1]) { k.bloco('#7a5236', [0, .34, s * .27], [.9, .22, .03]); k.anel('#2a2a2a', [0, .2, s * .32], .19, .03, [0, 0, 0]); } k.viga('#7a5236', [.45, .34, .2], [1, .5, .2], .025); }), .2); k.casa([2.3, 0, -.8], { esc: .75, parede: '#a88a70' }); k.pessoa([2.8, 0, .4], { ...eu(2), rot: -.9, esc: 1.1 }); k.com('vidro', () => k.cilindro('#5a6a48', [1.5, .005, .95], .5, .012, .5, 34)); },
    },
    {
      trilho: 'A frase vazia', quando: 'Conscientizar', onde: 'Praça', titulo: ['O megafone', 'sem ninguém'], luz: 'dia', chao: 'grama', fundo: 'bairro', som: ['vento'],
      texto: '“A população deve se conscientizar” não tem agente, meio nem finalidade. E não responde a nada: se o texto acusou o fabricante e a coleta, por que a conta vai para o consumidor? Escola não fiscaliza indústria; prefeitura não legisla sobre importação. O agente precisa poder agir.',
      gancho: 'Como fica a proposta inteira?', camera: { ang: 0, alt: 15, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A frase', em: [-1.2, 2.15, .2], nota: 'Soa bem e não diz quem faz, como nem para quê.' }, { t: 'O alvo', em: [2, 1.35, .3], nota: 'Bancos vazios: ninguém foi nomeado na frase.' }],
      cena: k => { praca(k); k.pessoa([-1.9, 0, .3], { ...eu(0), rot: 1.2, braco: 'alto' }); k.com('pintura', () => { k.cilindro('#e8e4d8', [-1.45, 1.05, .38], .06, .45, .2, 26, [0, 0, -Math.PI / 2]); }); balao(k, 'conscientize-se!', [-.1, 1.4, .4], { w: 1.6, h: .4 }); for (let i = 0; i < 3; i++) k.com('madeira', () => { k.bloco('#9a7048', [1.3 + i * .85, .26, .5 + (i % 2) * .3], [.75, .05, .3]); for (const s of [-1, 1]) k.bloco('#5a5e62', [1.3 + i * .85 + s * .3, 0, .5 + (i % 2) * .3], [.05, .27, .26]); }); },
    },
    {
      trilho: 'A proposta', quando: 'Agente, ação, meio, fim', onde: 'Loja com ponto de coleta', titulo: ['O caminho', 'de volta'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O Ministério do Meio Ambiente, com fabricantes, amplia pontos de coleta obrigatórios em lojas, por meio de metas anuais fiscalizadas, a fim de reduzir a contaminação do solo. O detalhamento pode fixar a meta. Agora a esteira anda nos dois sentidos.',
      gancho: '', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Na loja', em: [-1.7, 2.6, -.5], nota: 'Quem vende o aparelho também o recebe de volta.' }, { t: 'Para a fábrica', em: [2, 1.95, .3], nota: 'Logística reversa: o resíduo volta a ser matéria.' }],
      cena: k => { k.com('reboco', () => k.bloco('#c8d4d8', [-1.7, 0, -.95], [3, 2.2, .5])); k.placa('ELETRÔNICOS', [-1.7, 1.7, -.68], { w: 2.4, h: .4, fundo: AZUL, tinta: PAPEL }); porta(k, -2.5, -.66, { c: '#5a7a8a', aberta: true, w: .9, h: 1.4 }); k.caixilho([-1.1, .5, -.68], 1.2, .9); k.com('pintura', () => { k.bloco('#2f8a5a', [-.9, 0, .15], [.7, .95, .5]); k.bloco('#1a1a1a', [-.9, .72, .405], [.42, .08, .01]); }); k.placa('coleta', [-.9, .3, .42], { w: .6, h: .24, fundo: PAPEL, tinta: VERDE }); k.pessoa([-1.7, 0, .5], { ...eu(1), rot: 1.2, mao: 'livro' }); k.com('calcada', () => k.bloco('#4a4a4c', [0, 0, 1], [7.4, .02, .7])); k.em([2, 0, .3], () => k.caminhao('#2f7a5a', '#8a9aa0', 1.25)); k.pessoa([.45, 0, .5], { ...eu(0), rot: 1.4, chapeu: 'quepe' }); k.caixas(2, [.9, .8], .15); },
    },
  ],
};
