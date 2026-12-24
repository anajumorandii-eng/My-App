import type { Narrativa } from '../tipos';
import type { Kit } from '../cenario';
import { cama, tela } from '../pecasLet';
import { acervo, balao, elo, eu, porta } from '../pecasLing';
import { corretor, folhao, varal } from '../pecasRed';
import { celular, posto, quadro } from '../pecasSoc';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a', PAPEL = '#fffaf0';

/** Ferramenta de entrega: a bicicleta parada diz o ofício sem precisar de legenda. */
const bicicleta = (k: Kit, x: number, z: number, cor: string) => k.em([x, 0, z], () => k.com('metal', () => {
  for (const s of [-.45, .45]) k.anel('#1c1c1e', [s, .28, 0], .26, .03, [0, 0, 0]);
  k.viga(cor, [-.45, .28, 0], [0, .32, 0], .025); k.viga(cor, [0, .32, 0], [.35, .66, 0], .025); k.viga(cor, [-.15, .64, 0], [.35, .64, 0], .025);
  k.viga(cor, [0, .32, 0], [-.18, .72, 0], .025); k.viga(cor, [.45, .28, 0], [.32, .8, 0], .025);
  k.bloco('#1c1c1e', [-.18, .71, 0], [.22, .05, .11]); k.viga('#1c1c1e', [.32, .8, -.14], [.32, .8, .14], .02);
}));

export const ressalva: Narrativa = {
  id: 'summary-redacao-ressalvando-o-ponto-de-vista-contrario', nome: 'Ressalvando o Ponto Contrário', materia: 'redacao',
  fecho: 'É verdade que X; no entanto, Y. Conceda o ponto forte, marque o limite e siga com a tese.',
  atos: [
    {
      trilho: 'O aceno', quando: 'Concessão', onde: 'Mesa de debate', titulo: ['“Você tem razão', 'nisso”'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: 'Ressalvar é reconhecer que a posição contrária tem algum fundamento antes de reafirmar a própria tese. Refutar mostra que o argumento oposto falha; conceder admite que ele é parcialmente válido, mas insuficiente. O movimento é: “é verdade que X; no entanto, Y”.',
      gancho: 'Que palavra abre a porta?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'É verdade que…', em: [-1.4, 2.05, .3], nota: 'Estende a mão ao que o outro lado tem de certo.' }, { t: 'No entanto…', em: [1.4, 2.05, .3], nota: 'E mostra por que isso não muda a conclusão.' }],
      cena: k => { k.mesa([0, 0, .1], 1.8, .9, { h: .55, papeis: 2 }); k.pessoa([-1.3, 0, .2], { ...eu(1), rot: 1.4, braco: 'baixo', esc: 1.65 }); k.pessoa([1.3, 0, .2], { ...eu(0), rot: -1.4, braco: 'baixo', esc: 1.65 }); for (let i = 0; i < 8; i++) k.pessoa([-2.8 + i * .8, 0, -1.1], { ...eu(i), esc: 1.35, rot: (3.5 - i) * .12 }); k.balanca([0, .56, .1], .15, .35); },
    },
    {
      trilho: 'Embora', quando: 'Oração subordinada', onde: 'Escadaria', titulo: ['A concessão embaixo,', 'a tese em cima'], luz: 'tarde', chao: 'pedra', fundo: 'antiga', som: ['vento'],
      texto: 'Embora, ainda que, mesmo que, apesar de, conquanto: esses conectivos põem a ideia admitida na oração subordinada e deixam a tese na principal. A hierarquia da sintaxe já comunica a hierarquia da importância. O leitor sente quem manda antes de saber por quê.',
      gancho: 'Que ponto vale a pena admitir?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Subordinada', em: [-1.9, 1.95, .5], nota: 'O que se admite fica no degrau de baixo. Está dito, e não manda.' }, { t: 'Principal', em: [1.6, 3.05, -.3], nota: 'A tese ocupa o alto: é ela que fecha a frase.' }],
      cena: k => { k.com('marmore', () => { for (let i = 0; i < 4; i++) k.bloco('#d8d0c0', [.4 + i * .45, 0, -.3], [4 - i * .9, .3 + i * .3, 1.5 - i * .1]); }); k.placa('embora…', [-1.9, .05, .95], { w: 1.3, h: .36, fundo: '#8a8078', tinta: PAPEL }); k.placa('tese', [1.7, .1, .52], { w: 1.3, h: .5, fundo: VERM, tinta: PAPEL }); k.pessoa([-1.95, 0, .3], { ...eu(6), rot: .8 }); k.pessoa([1.6, 1.2, -.3], { ...eu(1), rot: -.2, braco: 'alto', esc: 1.65 }); },
    },
    {
      trilho: 'O ponto forte', quando: 'Inteligência artificial na educação', onde: 'Quarto de estudo', titulo: ['A qualquer hora,', 'uma explicação'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Embora ferramentas de inteligência artificial possam personalizar o estudo e oferecer explicações a qualquer hora…” A concessão admite um benefício real. Conceder algo trivial pareceria manobra. Quem lê e discorda precisa reconhecer, aqui, o seu melhor argumento.',
      gancho: 'E onde esse benefício termina?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'O benefício', em: [.3, 1.9, -.1], nota: 'Meia-noite, uma dúvida, e alguém responde. É real.' }, { t: 'A hora', em: [-2.2, 2.6, -.5], nota: 'A escola fechou há muito tempo; a tela, não.' }],
      cena: k => { k.mesa([.3, 0, 0], 2.2, .8, { h: .56, papeis: 2 }); k.em([.85, .57, .05], () => k.com('metal', () => { k.bloco('#2a2c30', [0, 0, 0], [.5, .03, .35]); k.bloco('#2a2c30', [0, .02, -.2], [.5, .36, .03]); k.bloco('#bfe0f0', [0, .05, -.18], [.44, .29, .01]); })); k.pessoa([.15, 0, -.55], { ...eu(0), rot: .5 }); k.luzinha('#bfe0ff', [.3, .9, .2], .02); k.relogio([-2.2, 1.85, -.7], .38, 12); k.com('madeira', () => k.viga('#6a4630', [-2.2, 0, -.75], [-2.2, 1.85, -.75], .05)); cama(k, 2.4, -.2, { c: AZUL, rot: 0 }); k.foco = { em: [.3, 1.7, .9], forca: 8, cor: '#cfe4ff' }; },
    },
    {
      trilho: 'O limite', quando: 'Onde deixa de valer', onde: 'Sala de aula', titulo: ['Apoio,', 'e não atalho'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“…seu uso sem orientação tende a substituir o esforço de elaboração que consolida o aprendizado. A tecnologia, portanto, só melhora a educação quando a escola ensina a usá-la.” A concessão foi delimitada, e a tese volta mais forte, já com a ressalva dentro.',
      gancho: 'E se eu admitir demais?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Sem orientação', em: [-2, 1.95, .3], nota: 'A resposta chega pronta, e nada foi elaborado.' }, { t: 'Com orientação', em: [1.7, 2.05, .3], nota: 'A tela pergunta, a pessoa pensa e responde.' }],
      cena: k => { k.com('madeira', () => k.bloco('#a8987a', [-.6, 0, 0], [.07, .9, 2])); k.pessoa([-2, 0, .3], { ...eu(3), rot: 1.2 }); celular(k, [-1.3, .1, .1], .55, ['#6ab0d8', '#6ab0d8', '#6ab0d8', '#6ab0d8'], -.6); k.livro([-2.6, 0, .8], .3, '#8a8078', .4); quadro(k, 1.7, -1, 2.4, 4); for (let i = 0; i < 3; i++) posto(k, .7 + i, .1, eu(i), true); k.pessoa([.2, 0, .4], { ...eu(6), rot: 1.2, braco: 'alto' }); },
    },
    {
      trilho: 'A medida', quando: 'Uma por texto', onde: 'Praça da balança', titulo: ['Conceder tudo', 'é trocar de lado'], luz: 'tarde', chao: 'pedra', fundo: 'antiga', som: ['multidao'],
      texto: 'Se o texto admite muitos pontos do outro lado, o leitor conclui que o outro lado é mais forte. “Embora a evasão não seja causada pela pobreza, a renda é sua principal causa” é contradição, não concessão. Medida segura: uma por texto, seguida da razão que mantém a tese de pé.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Concessões', em: [-2, 2.05, .3], nota: 'Uma pesa bem; cinco viram a balança contra você.' }, { t: 'A tese', em: [1.9, 2.05, .3], nota: 'Ficou no ar, leve demais para convencer. Dose.' }],
      cena: k => { k.balanca([0, 0, -.2], -.3, 1.45); for (let i = 0; i < 5; i++) k.pessoa([-2.7 + i * .42, 0, .75 + (i % 2) * .25], { ...eu(i), rot: -.2 + i * .1, mao: 'saco', corMao: '#8a8078' }); k.pessoa([1.9, 0, .6], { ...eu(1), rot: -.6, braco: 'alto' }); },
    },
  ],
};

export const refuta: Narrativa = {
  id: 'summary-redacao-refutando-o-ponto-contrario', nome: 'Refutando o Ponto Contrário', materia: 'redacao',
  fecho: 'Apresente a melhor versão do outro lado, mostre onde ela falha e volte à sua tese.',
  atos: [
    {
      trilho: 'A objeção', quando: 'Trabalho por aplicativo', onde: 'Esquina movimentada', titulo: ['“Mas oferece', 'flexibilidade”'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao', 'maquinas'],
      texto: 'Há quem defenda que o trabalho por aplicativo dispensa regulação porque oferece flexibilidade. Apresentar a posição contrária de forma justa é o primeiro tempo da refutação. Quem lê talvez pense isso; ouvir a própria objeção no seu texto já desarma metade dela.',
      gancho: 'E o que essa defesa deixa de ver?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'A posição', em: [-1.5, 2.65, .1], nota: 'Dita com justiça, como quem a defende diria.' }, { t: 'O trabalho', em: [1.4, 1.85, .4], nota: 'Hora livre para começar: isso é verdade. É o ponto forte.' }],
      cena: k => { k.pessoa([-2, 0, .2], { ...eu(6), cor: '#3a4a5a', rot: .7, braco: 'alto' }); balao(k, 'trabalha quando quer', [-1.5, 1.55, .1], { w: 2.1, h: .46 }); bicicleta(k, 1.6, .2, '#2f7a9a'); k.pessoa([.75, 0, .35], { ...eu(0), chapeu: 'capacete', mao: 'saco', corMao: '#d8492f', rot: -.8, esc: 1.6 }); k.pessoa([2.7, 0, -.4], { ...eu(1), rot: -.6 }); },
    },
    {
      trilho: 'O que ela ignora', quando: 'O problema da posição', onde: 'Avenida molhada', titulo: ['A flexibilidade', 'não freia o carro'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['chuva', 'maquinas'],
      texto: 'A flexibilidade não elimina os riscos: quem entrega continua exposto a acidentes e sem cobertura previdenciária. Regular, portanto, não é eliminar a flexibilidade, mas garantir proteção mínima a quem a exerce. Terceiro tempo: a tese volta, respondendo à objeção.',
      gancho: 'Que outros caminhos existem?', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O risco', em: [-.2, 1.9, .7], nota: 'Asfalto molhado, prazo curto e nenhum seguro.' }, { t: 'A proteção', em: [-2.4, 2.05, 0], nota: 'Não tira a bicicleta da rua: põe amparo nela.' }],
      cena: k => { k.com('calcada', () => k.bloco('#3a3a3e', [0, 0, .2], [7.5, .015, 1.9])); for (let i = 0; i < 7; i++) k.bloco('#d8d0b0', [-3.2 + i * 1.05, .016, .2], [.5, .006, .06]); k.em([1.6, .02, -.2], () => k.carro('#8a3a30', 1.15), Math.PI); k.em([2.2, 0, -.2], () => { k.luzinha('#fff0c0', [-1.45, .3, .2], .05); k.luzinha('#fff0c0', [-1.45, .3, -.2], .05); }); bicicleta(k, -.4, .65, '#2f7a9a'); k.pessoa([-.95, 0, .75], { ...eu(0), chapeu: 'capacete', mao: 'saco', corMao: '#d8492f', rot: 1 }); k.pessoa([-2.4, 0, -.1], { ...eu(1), rot: 1, mao: 'livro' }); k.lampiao([-3, 0, -.6]); k.cair('chuva', 80, 5); k.foco = { em: [-.6, 2.2, 1.6], forca: 12, cor: '#ffe0b0' }; },
    },
    {
      trilho: 'Cinco caminhos', quando: 'Estratégias', onde: 'Oficina', titulo: ['Onde o argumento', 'quebra'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['vento'],
      texto: 'Premissa falsa: parte de um fato incorreto. Consequência indesejável: leva aonde ninguém quer. Contraexemplo: um caso derruba o “sempre”. Correlação tomada por causa. Fator ignorado: contexto, escala ou grupo afetado. Procure a peça frágil antes de empurrar o conjunto.',
      gancho: 'Como fica num tema difícil?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A peça frágil', em: [1, 1.95, .3], nota: 'Basta uma premissa ruim para a torre ceder.' }, { t: 'Quem examina', em: [-1.6, 1.95, .4], nota: 'Testa uma por uma, sem atacar quem montou.' }],
      cena: k => { const c = [AZUL, OURO, VERDE, ROXO]; k.com('madeira', () => { for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { if (j === 4 && i !== 1) continue; k.bloco(j === 4 ? VERM : c[(j + i) % 4], j % 2 ? [.7 + i * .22, j * .17, 0] : [.92, j * .17, -.22 + i * .22], j % 2 ? [.2, .16, .66] : [.66, .16, .2]); } }); k.bloco(VERM, [1.75, .01, .55], [.66, .16, .2], [0, .5, 0]); k.pessoa([-1.6, 0, .4], { ...eu(1), rot: 1.2, braco: 'baixo' }); k.pessoa([2.6, 0, -.1], { ...eu(6), rot: -1.2 }); k.mesa([-2.2, 0, -.9], 1.8, .6, { h: .5, papeis: 3 }); },
    },
    {
      trilho: 'A maioridade', quando: 'Fator ignorado', onde: 'Portão', titulo: ['A porta', 'que gira'], luz: 'inverno', chao: 'pedra', fundo: 'bairro', som: ['vento'],
      texto: 'Defende-se a redução da maioridade penal para diminuir a violência. A proposta ignora que adolescentes respondem por parcela pequena dos crimes violentos, e que o sistema prisional, com alta reincidência, tende a aprofundar o envolvimento. Atinge o elo frágil sem alterar as causas.',
      gancho: 'E se eu exagerar a posição alheia?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Reincidência', em: [1.3, 2.75, -.3], nota: 'Quem sai costuma voltar: o ciclo continua.' }, { t: 'A causa', em: [-2, 1.95, .4], nota: 'Ficou do lado de fora, exatamente como estava.' }],
      cena: k => { k.com('tijolo', () => { k.bloco('#8a8078', [.05, 0, -.5], [1.1, 2.2, .35]); k.bloco('#8a8078', [2.6, 0, -.5], [1.2, 2.2, .35]); k.bloco('#8a8078', [1.32, 1.95, -.5], [1.5, .25, .35]); }); k.vivo(() => k.com('metal', () => { for (let i = 0; i < 7; i++) k.viga('#4a5056', [-.6 + i * .2, 0, 0], [-.6 + i * .2, 1.9, 0], .025); for (const y of [.1, 1, 1.85]) k.viga('#4a5056', [-.62, y, 0], [.62, y, 0], .025); }), (g, t) => { g.position.set(1.3, 0, -.45); g.rotation.y = t * .35; }); k.pessoa([1.2, 0, .6], { ...eu(0), esc: 1.35, rot: .3 }); k.pessoa([-2, 0, .4], { ...eu(2), esc: 1.25, rot: 1 }); k.casa([-2.6, 0, -1.1], { esc: .7, parede: '#a87a5a' }); k.pessoa([-1.3, 0, .5], { ...eu(1), rot: 1, mao: 'livro' }); },
    },
    {
      trilho: 'O espantalho', quando: 'Falácia', onde: 'Milharal', titulo: ['Bater no boneco', 'não vence o debate'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: '“Os defensores da regulação das redes querem censurar a internet.” A maioria propõe transparência e responsabilidade. Refutar a caricatura não refuta a posição real. Apresente a melhor versão do outro lado; dirija-se ao argumento, nunca à pessoa; e um parágrafo basta.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A caricatura', em: [-1.2, 2.4, .1], nota: 'De palha: cai fácil, e a vitória não vale nada.' }, { t: 'A posição real', em: [1.8, 2, .1], nota: 'Está ali do lado, inteira, esperando resposta.' }],
      cena: k => { k.lavoura('milho', [0, -1.5], 9, 2); k.com('madeira', () => { k.viga('#7a5236', [-1.2, 0, .1], [-1.2, 1.55, .1], .045); k.viga('#7a5236', [-1.9, 1.35, .1], [-.5, 1.35, .1], .035); }); k.com('palha', () => { k.esfera('#d8b050', [-1.2, 1.62, .1], .2, [1, 1.1, 1], 2); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.viga('#d8b050', [-1.2 + s * .62, 1.35, .1], [-1.2 + s * .85, 1.25 + i * .07, .1 + (i - 1.5) * .05], .015); k.cone('#c89a3a', [-1.2, 1.75, .1], .32, .3, 18); }); k.com('pintura', () => { k.bloco(VERM, [-1.2, .75, .1], [.5, .65, .26]); k.bloco(VERM, [-1.62, 1.28, .1], [.6, .16, .2]); k.bloco(VERM, [-.78, 1.28, .1], [.6, .16, .2]); }); k.pessoa([-2.4, 0, .5], { ...eu(0), rot: 1.2, braco: 'alto' }); k.pessoa([1.8, 0, .1], { ...eu(1), rot: -.5, mao: 'livro', esc: 1.65 }); },
    },
  ],
};

export const intertexto: Narrativa = {
  id: 'summary-redacao-recursos-argumentativos-interdiscursividade-e-intertextualidade', nome: 'Intertextualidade e Interdiscursividade', materia: 'redacao',
  fecho: 'Apresente em uma oração, explique em duas, ligue à tese. Se pedir mais, a obra está longe demais.',
  atos: [
    {
      trilho: 'Duas portas', quando: 'Texto e discurso', onde: 'Biblioteca', titulo: ['Citar uma obra', 'ou pensar como um campo'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Intertextualidade é a relação explícita com um texto específico: um verso, um trecho, um filme pelo nome. Interdiscursividade é a relação com um modo de ver o mundo, sem citar texto preciso: o discurso jurídico, o científico, o econômico. As duas valem quando viram argumento.',
      gancho: 'Qual delas dispensa memória?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Intertexto', em: [-1.8, 1.75, .3], nota: 'Tem título e autoria: qualquer um confere.' }, { t: 'Interdiscurso', em: [1.7, 2.1, .2], nota: 'Lentes de um campo: muda o modo de olhar.' }],
      cena: k => { acervo(k, -1.6, 4); k.com('madeira', () => k.bloco('#8a5f3c', [-1.8, 0, .2], [1, .6, .6])); k.livro([-1.8, .62, .25], .55, VERM); k.pessoa([-2.7, 0, .4], { ...eu(1), rot: 1.2 }); k.com('madeira', () => k.bloco('#8a5f3c', [1.7, 0, .2], [1.8, .6, .6])); k.com('metal', () => { [AZUL, VERDE, OURO].forEach((c, i) => { const x = 1.1 + i * .6; k.anel('#c8a050', [x, 1, .25], .2, .03, [0, 0, 0]); k.viga('#6a4630', [x, .6, .25], [x, .8, .25], .03); k.com('vidro', () => k.em([x, 1, .25], () => k.esfera(c, [0, 0, 0], .18, [1, 1, .12], 3))); }); }); k.pessoa([2.8, 0, .3], { ...eu(0), rot: -1.2, braco: 'alto' }); },
    },
    {
      trilho: 'A lente', quando: 'Desperdício e economia', onde: 'Armazém', titulo: ['O tomate visto', 'como recurso'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Num texto sobre desperdício, adote o discurso da economia: “o alimento perdido é recurso produzido e não consumido, com custo de terra, água e energia já pago”. Nenhum autor foi citado, e o problema aparece sob nova luz. É o recurso mais flexível, porque não exige memorizar trechos.',
      gancho: 'E se eu quiser citar um romance?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O que se vê', em: [-1.7, 1.45, .4], nota: 'Fruta amassada no chão: um descuido, talvez.' }, { t: 'O que a lente vê', em: [1.7, 1.95, 0], nota: 'Terra, água e energia que já foram pagas. Perdidas.' }],
      cena: k => { k.caixas(4, [-2.4, -.6], .4); k.com('liso', () => { for (let i = 0; i < 26; i++) k.esfera(i % 5 ? '#d83a2a' : '#a86a2a', [-1.7 + k.sorte(-.7, .7), .09 + (i > 18 ? .14 : 0), .4 + k.sorte(-.4, .4)], .11, [1, .8, 1], 2); }); k.com('metal', () => k.anel('#8a6a3a', [.1, 1.15, .3], .42, .05, [0, 0, 0])); k.viga('#6a4630', [-.2, .84, .3], [-.55, .48, .32], .05); k.pessoa([-.8, 0, .2], { ...eu(6), rot: .6, braco: 'baixo' }); [['#8a5a34', 'terra'], ['#4a90b0', 'água'], ['#e8c040', 'energia']].forEach(([c, t], i) => { const x = 1 + i * .8; k.com('pedra', () => k.bloco('#c8c0b0', [x, 0, 0], [.7, .4, .6])); k.placa(t, [x, .06, .32], { w: .66, h: .24, fundo: VERDE, tinta: PAPEL }); if (i === 0) k.cone(c, [x, .4, 0], .25, .32, 20); else if (i === 1) k.com('vidro', () => k.cilindro(c, [x, .4, 0], .16, .4, .2, 24)); else k.esfera(c, [x, .65, 0], .2, [1, 1, 1], 3); }); },
    },
    {
      trilho: 'Fabiano', quando: 'Vidas secas, 1938', onde: 'Sertão', titulo: ['Sem a palavra,', 'sem o protesto'], luz: 'tarde', chao: 'areia', fundo: 'sertao', som: ['vento'],
      texto: 'Num tema sobre linguagem e poder, Graciliano Ramos é produtivo se o texto explicar: Fabiano não consegue nomear a injustiça que sofre, e por isso não consegue contestá-la. A referência vira argumento porque mostra, numa situação concreta, o mecanismo que a tese afirma.',
      gancho: 'E a citação que só enfeita?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Fabiano', em: [-1, 2.55, .3], nota: 'Sente que há erro na conta e não acha a palavra.' }, { t: 'O patrão', em: [1.6, 1.95, .1], nota: 'Tem os números, o papel e o vocabulário. Manda.' }],
      cena: k => { k.casa([2.7, 0, -1], { esc: .85, parede: '#d8c09a' }); k.mesa([1.5, 0, .4], 1.1, .6, { h: .52, papeis: 2 }); k.pessoa([1.6, 0, -.1], { ...eu(6), cor: '#e8e0cc', chapeu: 'palha', rot: -.7, barba: true }); k.pessoa([-1, 0, .3], { cor: '#a07a4a', calca: '#6a5a44', pele: '#a8704a', chapeu: 'palha', descalco: true, barba: true, rot: 1.1, esc: 1.65 }); balao(k, '…', [-.85, 1.6, .3], { w: .7, h: .36, pensa: true }); k.pessoa([-1.9, 0, .1], { ...eu(1), chapeu: 'lenco', rot: 1.1, descalco: true }); for (let i = 0; i < 2; i++) k.pessoa([-2.4 - i * .4, 0, .4], { ...eu(i * 2), rot: 1.1, esc: .9, descalco: true }); k.cacto([-3, 0, -1]); k.cacto([.3, 0, -1.6]); },
    },
    {
      trilho: 'A pedra', quando: 'Uso decorativo', onde: 'Estrada', titulo: ['O verso', 'na frente do tema'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['vento', 'passaros'],
      texto: 'Citar o verso da pedra no caminho e concluir que “assim, a evasão escolar é um obstáculo” não explica nada sobre a evasão. O verso foi forçado. A referência cultural sozinha apenas mostra que o candidato conhece uma obra; articulada, mostra que entende o problema por ela.',
      gancho: 'Como é a citação que ilumina?', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, .95, 0] },
      rotulos: [{ t: 'A pedra', em: [0, 1.55, .4], nota: 'Grande, famosa e sem nada a dizer da escola.' }, { t: 'A escola', em: [2.4, 2.35, -.7], nota: 'O tema ficou lá atrás, sem uma linha própria.' }],
      cena: k => { k.com('terra', () => { for (let i = 0; i < 13; i++) k.cilindro('#c8a070', [-3.2 + i * .45, .004 + i * .0006, .55 - i * .09], .42, .01, .42, 26); }); k.com('rocha', () => k.esfera('#8a8680', [0, .4, .3], .62, [1.2, .85, .9], 2)); k.pessoa([-1.5, 0, .45], { ...eu(0), rot: 1.3, mao: 'livro' }); k.com('reboco', () => k.bloco('#e8d8b0', [2.3, 0, -1.1], [1.9, 1.35, .7])); k.com('telha', () => k.telhado('#b8603c', [2.3, 1.35, -1.1], 2.1, .5, .95)); k.placa('ESCOLA', [2.3, .95, -.73], { w: 1, h: .24, fundo: AZUL, tinta: PAPEL }); k.com('madeira', () => k.bloco('#6a4630', [2.3, 0, -.73], [.4, .8, .04])); },
    },
    {
      trilho: 'O diário', quando: 'Quarto de despejo, 1960', onde: 'Barraco no Canindé', titulo: ['Papel para vender', 'ou para escrever'], luz: 'noite', chao: 'lama', fundo: 'bairro', som: ['vento', 'grilos'],
      texto: 'Carolina Maria de Jesus registra que a fome a obrigava a escolher entre catar papel e escrever; o diário mostra, de dentro, como a urgência da sobrevivência consome o tempo que o estudo exigiria. A obra ilumina o mecanismo: a pobreza disputa o tempo da formação.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O papel', em: [-1.7, 1.85, .4], nota: 'Vendido por peso, paga o pão do dia seguinte.' }, { t: 'O caderno', em: [1.1, 1.95, .4], nota: 'Do mesmo papel, roubado ao sono. Virou livro.' }],
      cena: k => { k.com('madeira', () => { for (let i = 0; i < 15; i++) k.bloco(['#8a6a4a', '#7a5a3e', '#9a7a58'][i % 3], [-2.1 + i * .3, 0, -.9], [.28, 1.8 + (i % 4) * .05, .07]); k.bloco('#6a5a50', [0, 1.9, -.6], [4.8, .06, 1.1], [.12, 0, 0]); }); k.sacos(5, [-2.3, .3], .4); k.pessoa([-1.45, 0, .45], { ...eu(1), pele: '#5c3a26', chapeu: 'lenco', mao: 'saco', corMao: '#d8d0b8', rot: .4 }); k.mesa([1.1, 0, .35], 1.2, .65, { h: .5, papeis: 1 }); k.pessoa([1.1, 0, -.12], { ...eu(1), pele: '#5c3a26', chapeu: 'lenco', rot: 0 }); k.livro([1.1, .52, .4], .28, '#8a8078'); k.luzinha('#ffcf80', [1.6, .68, .3], .05); k.foco = { em: [1.2, 1.7, 1], forca: 9, cor: '#ffc880' }; },
    },
  ],
};

export const temasFeitos: Narrativa = {
  id: 'summary-redacao-recursos-argumentativos-temas-de-redacao-ja-analisados', nome: 'Temas de Redação já Analisados', materia: 'redacao',
  fecho: 'Não decore redações: guarde raciocínios. O dado é o mesmo, a pergunta é que mudou.',
  atos: [
    {
      trilho: 'O cinema', quando: 'Enem 2019', onde: 'Rua do centro', titulo: ['Quem mora longe', 'vê o cartaz'], luz: 'noite', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'O Enem 2019 pediu “democratização do acesso ao cinema no Brasil”. Um problema concreto, um recorte específico e a pergunta implícita sobre como enfrentá-lo. As bancas trabalham com eixos que voltam: educação, saúde, trabalho, meio ambiente, tecnologia, cidadania, cultura.',
      gancho: 'O tema de 2023 tinha o mesmo formato?', camera: { ang: 0, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A sala', em: [-1.1, 2.75, -.4], nota: 'Fica no centro, onde já há muitas outras salas.' }, { t: 'O caminho', em: [2.1, 1.95, .5], nota: 'O último ônibus sai antes do filme acabar.' }],
      cena: k => { k.com('reboco', () => { k.bloco('#6a2f3a', [-1.1, 0, -.95], [3.6, 2.2, .5]); k.bloco('#e8c878', [-1.1, 1.45, -.5], [3.7, .1, .5]); }); k.placa('CINEMA', [-1.1, 1.6, -.67], { w: 2.4, h: .5, fundo: VERM, tinta: '#fff0c0' }); for (let i = 0; i < 13; i++) k.luzinha('#ffe090', [-2.85 + i * .29, 1.5, -.23], .035); porta(k, -1.1, -.68, { c: '#8a3a30', aberta: true, w: 1, h: 1.35 }); for (const s of [-1, 1]) k.com('pintura', () => k.bloco(s < 0 ? AZUL : OURO, [-1.1 + s * 1.2, .5, -.68], [.6, .8, .03])); for (let i = 0; i < 4; i++) k.pessoa([-2.5 + i * .55, 0, .3 + (i % 2) * .2], { ...eu(i), rot: 2.6 }); for (let i = 0; i < 2; i++) k.pessoa([1.8 + i * .55, 0, .5], { ...eu(i + 1), rot: -2, esc: i ? 1.1 : 1.5 }); k.foco = { em: [-1, 2.2, 1], forca: 11, cor: '#ffd090' }; },
    },
    {
      trilho: 'O cuidado', quando: 'Enem 2023', onde: 'Cozinha', titulo: ['Trabalho', 'que ninguém conta'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Em 2023: “desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil”. Diante de uma proposta antiga, pergunte: qual era o recorte? Que causas a coletânea sugeria? Que repertórios seriam pertinentes? Que agentes seriam compatíveis?',
      gancho: 'Para que guardar essas respostas?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Depois do turno', em: [0, 1.95, .3], nota: 'Panela, criança e remédio na mesma hora. Sem salário.' }, { t: 'A espera', em: [2, 1.8, .4], nota: 'Quem depende dela não entra em estatística.' }],
      cena: k => { k.com('metal', () => { k.bloco('#d8dcd8', [-1.1, 0, -.4], [1.2, .72, .6]); for (const x of [-1.35, -.85]) k.anel('#2a2c30', [x, .74, -.35], .13, .02, [Math.PI / 2, 0, 0]); k.cilindro('#8a9298', [-1.35, .75, -.35], .16, .22, .16, 26); }); k.fumaca([-1.35, 1, -.35], '#f0f0f0', .25, 4); k.pessoa([-.05, 0, .25], { ...eu(1), rot: .5, esc: 1.65, mao: 'livro', corMao: PAPEL }); for (let i = 0; i < 2; i++) k.pessoa([-2.2 + i * .5, 0, .6], { ...eu(i * 2), esc: .85, rot: 1 }); k.cadeira([2, 0, .3], -.4, 1.25); k.pessoa([2, .05, .33], { ...eu(6), sentada: true, rot: -.4 }); k.mesa([.95, 0, -.5], 1.1, .6, { h: .5, papeis: 0 }); k.com('liso', () => { for (let i = 0; i < 4; i++) k.cilindro(i % 2 ? '#e8e4d8' : VERM, [.65 + i * .2, .52, -.5], .06, .15, .06, 18); }); },
    },
    {
      trilho: 'O banco', quando: 'Banco de raciocínios', onde: 'Fichário', titulo: ['Cada gaveta', 'guarda um porquê'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Sobrecarga das mulheres na família: serve ao trabalho de cuidado e ao envelhecimento. Concentração dos equipamentos culturais nas regiões centrais: serve ao cinema e à leitura. O que se transfere é o mecanismo. O banco não guarda frases prontas; guarda explicações.',
      gancho: 'O mesmo dado cabe em outro tema?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Sobrecarga', em: [-1.5, 2.35, .1], nota: 'Abre para dois temas: cuidado e envelhecimento.' }, { t: 'Concentração', em: [1.5, 2.35, .1], nota: 'Abre para dois temas: cinema e leitura. Um porquê.' }],
      cena: k => { for (const x of [-1.5, 1.5]) { k.com('madeira', () => { k.bloco('#7a5236', [x, 0, -.5], [1.7, 1.9, .7]); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const ab = j === 2 && i === 1; k.bloco('#a8784a', [x - .54 + i * .54, .12 + j * .44, ab ? .05 : -.13], [.48, .38, ab ? .5 : .05]); k.com('metal', () => k.esfera('#c8a050', [x - .54 + i * .54, .3 + j * .44, ab ? .32 : -.08], .035)); } }); for (let i = 0; i < 5; i++) k.bloco([PAPEL, '#f0d890'][i % 2], [x, 1.2, -.12 + i * .08], [.4, .34, .015]); } k.pessoa([-.15, 0, .5], { ...eu(0), rot: 2.4, mao: 'livro', corMao: PAPEL }); },
    },
    {
      trilho: 'A nova pergunta', quando: 'Transferência', onde: 'Sala de casa', titulo: ['Quem lava a louça', 'cuidará de quem?'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'A pesquisa por amostra de domicílios sobre afazeres domésticos mostrava a desigualdade de gênero no tema do cuidado. No envelhecimento, pode mostrar quem vai cuidar dos idosos. O dado é o mesmo; a pergunta mudou. Sem reinterpretar, o repertório responde à pergunta antiga.',
      gancho: 'E como treinar tudo isso?', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O mesmo dado', em: [0, 2.35, 0], nota: 'Horas de casa: quem faz e quanto faz. Uma pesquisa só.' }, { t: 'Antes', em: [-2.2, 1.95, .4], nota: 'Respondia: por que o cuidado é invisível?' }, { t: 'Agora', em: [2.2, 1.95, .4], nota: 'Responde: quem vai amparar quem envelhece?' }],
      cena: k => { folhao(k, [0, .45, -.2], { w: 1.2, h: 1.5, linhas: 9, marcas: { 2: '#f0d060', 5: '#f0d060' } }); k.pessoa([-2.2, 0, .4], { ...eu(1), rot: .6, mao: 'saco', corMao: '#d8d0b8' }); k.pessoa([-1.6, 0, .6], { ...eu(2), esc: .85, rot: -.6 }); k.pessoa([1.75, 0, .3], { ...eu(1), rot: .8 }); k.cadeira([2.5, 0, .35], -.5, 1.25); k.pessoa([2.5, .05, .38], { ...eu(6), sentada: true, rot: -.5 }); elo(k, [-1.6, 1.55, .1], [-.7, 1.75, .05], OURO, .2); elo(k, [.7, 1.75, .05], [1.6, 1.55, .1], OURO, .2); },
    },
    {
      trilho: 'O ciclo', quando: 'Escrever, corrigir, reescrever', onde: 'Mesa de treino', titulo: ['A segunda versão', 'é que ensina'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: 'Escrever muitas redações sem reescrever nenhuma repete os mesmos erros. Uma por semana, com tempo cronometrado; correção por critério da banca; reescrita no dia seguinte, focada nos dois defeitos mais graves. Entre elas, planeje propostas antigas em quinze minutos, sem escrever.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Primeira', em: [-2, 2.45, -.2], nota: 'Duas marcas vermelhas: os defeitos mais graves.' }, { t: 'Reescrita', em: [2, 2.45, -.2], nota: 'Os mesmos trechos, agora enfrentados e resolvidos.' }],
      cena: k => { folhao(k, [-2, .5, -.3], { w: 1.2, h: 1.5, linhas: 10, marcas: { 3: '#e88a80', 7: '#e88a80' } }); folhao(k, [2, .5, -.3], { w: 1.2, h: 1.5, linhas: 10, marcas: { 3: '#a0d0a8', 7: '#a0d0a8' } }); corretor(k, 0, .1, eu(6), 1.6); k.pessoa([1.15, 0, .6], { ...eu(1), rot: 1, mao: 'livro', corMao: PAPEL }); k.pessoa([-1.15, 0, .6], { ...eu(1), rot: .6, mao: 'livro', corMao: PAPEL }); },
    },
  ],
};

export const atualidade: Narrativa = {
  id: 'summary-redacao-recursos-argumentativos-fatos-da-atualidade', nome: 'Fatos da Atualidade', materia: 'redacao',
  fecho: 'Descreva o processo e o que ele revela. É no porquê, e não no número, que mora a explicação.',
  atos: [
    {
      trilho: 'A enchente', quando: 'Rio Grande do Sul, 2024', onde: 'Cidade alagada', titulo: ['A água', 'onde era rua'], luz: 'guerra', chao: 'cidade', fundo: 'metropole', som: ['chuva', 'mar'],
      texto: 'Fato da atualidade é um acontecimento recente, verificável e relevante: uma lei, uma decisão judicial, uma catástrofe ambiental, uma pesquisa. As enchentes de 2024 no Rio Grande do Sul mostram que o problema discutido é concreto e presente, e não uma abstração.',
      gancho: 'Basta lembrar que aconteceu?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, .8, 0] },
      rotulos: [{ t: 'O telhado', em: [-1.7, 1.95, -.3], nota: 'O lugar mais seco de uma casa inteira. Dali se acena.' }, { t: 'O barco', em: [1.2, 1.65, .7], nota: 'Chega pela avenida, entre placas submersas.' }],
      cena: k => { k.com('vidro', () => k.bloco('#8a7a5a', [0, .3, 3], [26, .03, 17])); k.em([-1.7, -.55, -.5], () => k.casa([0, 0, 0], { esc: 1.15, parede: '#c8b090' })); k.em([2.6, -.6, -1.1], () => k.casa([0, 0, 0], { esc: 1.1, parede: '#a8b8b0' })); k.pessoa([-1.95, .88, -.45], { ...eu(1), rot: .4, braco: 'alto', esc: 1.2 }); k.vivo(() => { k.canoa(1.1, '#b87a3a', 2, { chapeu: 'capacete', cor: '#d8602a' }); }, (g, t) => { g.position.set(1 + Math.sin(t * .4) * .15, .3 + Math.sin(t) * .02, .6); }); k.com('metal', () => { k.viga('#8a9298', [-.1, 0, -.4], [-.1, 1.2, -.4], .03); }); k.placa('PARE', [-.1, .95, -.37], { w: .5, h: .3, fundo: VERM, tinta: PAPEL }); k.cair('chuva', 70, 5); },
    },
    {
      trilho: 'O dique', quando: 'O que o fato revela', onde: 'Barreira do rio', titulo: ['Feito para', 'outra chuva'], luz: 'inverno', chao: 'lama', fundo: 'metropole', som: ['mar', 'chuva'],
      texto: 'A infraestrutura urbana foi dimensionada para um regime de chuvas que já não existe: diques e sistemas de bombeamento projetados décadas atrás falharam diante de volumes extremos. O fato vira prova de que a adaptação climática é urgente, porque o texto explica o que ele demonstra.',
      gancho: 'Cito o número de vítimas?', camera: { ang: 4, alt: 16, dist: 12.2, alvo: [0, .95, 0] },
      rotulos: [{ t: 'O projeto', em: [2, 1.95, -.6], nota: 'A marca antiga ficou muito abaixo da água.' }, { t: 'O volume', em: [-2, 1.75, 0], nota: 'Passou por cima do que era para sempre. E não foi.' }],
      cena: k => { k.com('vidro', () => k.bloco('#7a7a5a', [-2.7, 0, -.3], [4.6, 1.02, 3.2])); k.com('pedra', () => { for (let i = 0; i < 6; i++) k.bloco('#a8a49a', [-.2, 0, -1.7 + i * .55], [.5, 1, .54]); }); k.com('vidro', () => { k.bloco('#8a8a6a', [.12, .1, -.1], [.2, .95, .8], [0, 0, -.2]); for (let i = 0; i < 6; i++) k.cilindro('#7a7a5a', [.5 + i * .4, .005 + i * .0006, -.05 + Math.sin(i) * .15], .5, .012, .5, 28); }); k.placa('cota do projeto', [1.75, 1.15, -.8], { w: 1.8, h: .4, fundo: OURO, tinta: PAPEL, pes: true }); k.pessoa([1.5, 0, .5], { ...eu(6), chapeu: 'capacete', rot: -1.2, braco: 'alto' }); k.pessoa([2.5, 0, .3], { ...eu(1), chapeu: 'capacete', rot: -1.2, mao: 'livro' }); k.sacos(6, [.75, .75], .3); },
    },
    {
      trilho: 'O número', quando: 'Precisão', onde: 'Banca de jornais', titulo: ['O detalhe', 'que ainda muda'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: 'Informações do calor do acontecimento às vezes são revistas depois. Total de vítimas e valor de prejuízo são os pontos mais arriscados. “Deixaram centenas de milhares de desabrigados e paralisaram por meses o aeroporto de Porto Alegre” é verdadeiro e suficiente.',
      gancho: 'Onde guardo o que li?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'O número', em: [-1.6, 2.5, -.2], nota: 'Três edições, três valores: qual ficou? Arriscado.' }, { t: 'O processo', em: [1.8, 2.5, -.3], nota: 'Aeroporto parado por meses: disso ninguém duvida.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#2f5a4a', [-1.6, 0, -.6], [2.3, 1.9, .5]); k.bloco('#c8a050', [-1.6, 1.9, -.4], [2.5, .08, .95]); }); for (let i = 0; i < 3; i++) { const x = -2.3 + i * .7; k.com('liso', () => { k.bloco(PAPEL, [x, .7, -.33], [.58, .8, .03]); k.bloco('#2a2c30', [x, 1.32, -.31], [.48, .07, .01]); k.bloco('#a8a498', [x, .78, -.31], [.48, .22, .01]); }); k.placa(['?', '??', '???'][i], [x, 1.03, -.31], { w: .42, h: .24, fundo: VERM, tinta: PAPEL }); } k.pessoa([-.2, 0, .4], { ...eu(0), rot: -1.8, mao: 'livro', corMao: PAPEL }); tela(k, [1.8, .75, -.4], 1.9, 1.3, w => w.em([0, .65, 0], () => { w.bloco('#b8c8cc', [0, -.6, 0], [1.8, 1.2, .01]); w.bloco('#8a7a5a', [0, -.6, .006], [1.8, .4, .01]); w.viga('#c0392b', [-.62, -.05, .04], [.5, -.05, .04], .11, 20); w.esfera('#c0392b', [.52, -.05, .04], .11, [1.7, 1, 1], 3); w.chapa('#8a2a20', [[0, 0], [.3, 0], [-.08, .36]], [-.62, .02, .04], 0, .03); w.chapa('#e8ecee', [[0, 0], [.3, 0], [-.12, -.3], [-.28, -.3]], [-.1, -.06, .16], 0, .02); for (let i = 0; i < 6; i++) w.esfera('#22272c', [-.4 + i * .15, -.01, .14], .028); }), {}); k.pessoa([2.8, 0, .4], { ...eu(1), rot: -2.4 }); },
    },
    {
      trilho: 'O caderno', quando: 'Rotina semanal', onde: 'Mesa de domingo', titulo: ['O que houve,', 'quando, por quê'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: 'Uma vez por semana, um resumo de notícias de fonte confiável, separado por eixos: saúde, educação, ambiente, tecnologia, trabalho, direitos. Para cada fato, três anotações: o que aconteceu, quando aproximadamente e que mecanismo ilustra. Antes da prova, teste as ligações.',
      gancho: 'Serve para qualquer tema?', camera: { ang: 0, alt: 16, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'Seis eixos', em: [0, 2.65, -.5], nota: 'Cada notícia vai para a sua corda, e não para a pilha.' }, { t: 'Três notas', em: [1.75, .85, .9], nota: 'O fato, a época e o mecanismo que ele mostra.' }],
      cena: k => { varal(k, ['saúde', 'educação', 'ambiente'], -.7, 1.7, 1.5, [VERDE, AZUL, OURO]); varal(k, ['tecnologia', 'trabalho', 'direitos'], -.6, .98, 1.5, [ROXO, VERM, '#4a6a3a']); k.mesa([0, 0, .55], 2.4, .8, { h: .48, papeis: 3 }); k.livro([.5, .5, .6], .32, VERM); k.pessoa([0, 0, .05], { ...eu(1), rot: 0 }); },
    },
    {
      trilho: 'A ponte longa', quando: 'Repertório de bolso', onde: 'Duas margens', titulo: ['Frases demais', 'para chegar lá'], luz: 'dia', chao: 'grama', fundo: 'colinas', som: ['mar', 'passaros'],
      texto: 'As enchentes de 2024 servem a temas de clima, urbanização, desigualdade e defesa civil. Não servem, sem esforço artificial, a um tema sobre leitura entre jovens. Se você precisa de mais de uma frase de ponte para justificar a ligação, o fato não pertence àquele texto.',
      gancho: '', camera: { ang: 4, alt: 17, dist: 12.4, alvo: [0, .9, 0] },
      rotulos: [{ t: 'Clima', em: [-1.7, 2, .3], nota: 'Um passo só: o fato já está na margem certa.' }, { t: 'Leitura', em: [2.5, 2.05, -.2], nota: 'Tábua sobre tábua, e a ligação balança. Force menos.' }],
      cena: k => { k.com('vidro', () => { for (let i = 0; i < 10; i++) k.cilindro('#5a9aa8', [.4 + Math.sin(i * .8) * .2, .004 + i * .0006, -2 + i * .42], 1.35, .012, 1.35, 38); }); k.com('madeira', () => { for (let i = 0; i < 12; i++) k.bloco(i % 2 ? '#a8784a' : '#8a5f3c', [-1.15 + i * .27, .22 + Math.sin(i / 11 * Math.PI) * .35 + (i % 3) * .03, 0], [.25, .05, .6], [0, 0, k.sorte(-.12, .12)]); for (const x of [-.6, .4, 1.4]) for (const z of [-.25, .25]) k.viga('#7a5236', [x, 0, z], [x + .05, .5, z], .03); }); k.pessoa([-1.6, 0, .1], { ...eu(0), rot: 1.4, mao: 'mala' }); k.pessoa([-2.3, 0, .6], { ...eu(1), rot: .8, mao: 'livro' }); k.placa('clima', [-2.6, 1.05, -.7], { w: 1.1, h: .4, fundo: AZUL, tinta: PAPEL, pes: true }); k.pessoa([2.3, 0, .2], { ...eu(2), sentada: true, esc: 1.2, rot: -.5, mao: 'livro' }); k.pessoa([2.8, 0, -.1], { ...eu(3), sentada: true, esc: 1.2, rot: -.6, mao: 'livro' }); },
    },
  ],
};

export const dominios: Narrativa = {
  id: 'summary-redacao-recursos-argumentativos-multiplos-dominios-do-saber', nome: 'Múltiplos Domínios do Saber', materia: 'redacao',
  fecho: 'De onde vem? Onde se concentra? Como funciona? Uma área para cada pergunta.',
  atos: [
    {
      trilho: 'A mesa', quando: 'Interdisciplinaridade', onde: 'Sala redonda', titulo: ['O mesmo problema,', 'quatro cadeiras'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['multidao'],
      texto: 'Os problemas reais não pertencem a uma única disciplina: a evasão escolar é ao mesmo tempo econômica, pedagógica, social e de saúde. Duas áreas que explicam duas dimensões do mesmo problema valem mais que cinco referências que não conversam entre si.',
      gancho: 'Que pergunta cada área responde?', camera: { ang: 0, alt: 19, dist: 12, alvo: [0, .85, 0] },
      rotulos: [{ t: 'O problema', em: [0, 1.75, 0], nota: 'Uma carteira vazia, no centro de todas as falas.' }, { t: 'As áreas', em: [2, 2, -.2], nota: 'Cada uma vê um lado; juntas, dão a volta.' }],
      cena: k => { k.com('madeira', () => { k.cilindro('#8a5f3c', [0, 0, 0], .3, .5, .4, 24); k.cilindro('#a8784a', [0, .5, 0], 1.25, .07, 1.25, 48); }); k.em([0, .57, 0], () => { k.com('madeira', () => { k.bloco('#e0b070', [0, .3, 0], [.5, .04, .35]); for (const x of [-.2, .2]) for (const z of [-.13, .13]) k.viga('#4a4e52', [x, 0, z], [x, .3, z], .015); }); }); for (let i = 0; i < 6; i++) { const a = -2.3 + i * .92, x = Math.sin(a) * 1.9, z = -Math.cos(a) * 1.05 - .1; k.pessoa([x, 0, z], { ...eu(i), rot: Math.atan2(-x, -z) }); } k.globo([-1, .57, -.1], .2); k.balanca([.95, .57, -.1], 0, .3); },
    },
    {
      trilho: 'História', quando: 'De onde vem?', onde: 'Cerca de fazenda, 1850', titulo: ['A terra', 'atrás da cerca'], luz: 'tarde', chao: 'grama', fundo: 'campos', som: ['vento', 'passaros'],
      texto: 'Tema: insegurança alimentar. A História responde de onde vem: a concentração fundiária herdada do período colonial e da Lei de Terras de 1850 dificultou o acesso dos pobres à terra. A primeira pergunta do rascunho puxa o fio até a origem.',
      gancho: 'E onde o problema se concentra?', camera: { ang: 4, alt: 16, dist: 12.4, alvo: [0, .95, 0] },
      rotulos: [{ t: 'A propriedade', em: [1.7, 2.25, -1.1], nota: 'Comprada em dinheiro: a lei fechou o resto.' }, { t: 'De fora', em: [-1.6, 2.35, .4], nota: 'Tem enxada, tem braço, e não tem chão. Desde então.' }],
      cena: k => { k.lavoura('cafe', [1.4, -.9], 7, 3); k.palacio([2.3, 0, -2], { w: 1.8, cor: '#e8e0cc', esc: .6 }); k.cerca([-3.4, .25], [3.6, .25], true, .7); for (let i = 0; i < 3; i++) k.pessoa([-2.2 + i * .6, 0, .75], { ...eu(i), chapeu: 'palha', mao: i % 2 ? 'saco' : 'enxada', descalco: true, rot: 2.6 }); k.pessoa([1.2, 0, 0], { ...eu(6), cor: '#e8e0cc', chapeu: 'cartola', rot: -.4 }); k.placa('Lei de Terras', [-1.6, 1.15, -.35], { w: 1.6, h: .42, fundo: '#6a4630', tinta: PAPEL, pes: true }); },
    },
    {
      trilho: 'Geografia', quando: 'Onde se concentra?', onde: 'Estrada e periferia', titulo: ['O caminhão cheio,', 'o prato vazio'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['mar', 'maquinas'],
      texto: 'A Geografia mostra a distribuição: a fome se concentra em regiões e periferias com menor renda, mesmo num país que é grande exportador de alimentos. A comida existe; o que falta é ela chegar. Onde, e em quem, é a segunda pergunta.',
      gancho: 'E o que a fome faz no corpo?', camera: { ang: -4, alt: 16, dist: 12.4, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Exporta', em: [-1.9, 2.05, -.2], nota: 'Sacas e mais sacas a caminho do mundo. Aqui mesmo.' }, { t: 'Falta', em: [2, 1.95, .4], nota: 'A poucos quilômetros, a panela está no fim.' }],
      cena: k => { k.em([-2, 0, -.2], () => k.caminhao('#3a6a8a', '#d8b050', 1.05), 0); k.sacos(9, [-2.6, .8], .5); k.pessoa([-.9, 0, .5], { ...eu(0), mao: 'saco', rot: -1.4, andando: true }); k.casa([1.5, 0, -1.1], { esc: .75, parede: '#b87a5a' }); k.casa([2.7, 0, -1.2], { esc: .7, parede: '#a89a80' }); k.pessoa([1.6, 0, .3], { ...eu(1), rot: .3 }); k.pessoa([2.15, 0, .5], { ...eu(2), esc: .9, rot: -.4 }); k.pessoa([2.6, 0, .35], { ...eu(0), esc: .8, rot: -.6 }); k.com('metal', () => { k.cilindro('#8a9298', [1.05, 0, .65], .2, .22, .2, 26); k.cilindro('#3a3a3c', [1.05, .2, .65], .18, .015, .18, 26); }); },
    },
    {
      trilho: 'Biologia', quando: 'Como funciona?', onde: 'Posto de saúde', titulo: ['O nutriente', 'que não veio'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: 'A deficiência de nutrientes na primeira infância compromete o desenvolvimento cognitivo de modo duradouro, o que perpetua a desigualdade na geração seguinte. Origem, distribuição, consequência: as três áreas se encadeiam. Nenhuma sobra, e nenhuma repete a outra.',
      gancho: 'Dá para levar qualquer autor?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Na infância', em: [-.9, 1.55, .4], nota: 'A medida que falta aqui aparece anos depois.' }, { t: 'O neurônio', em: [1.8, 2.45, -.3], nota: 'Precisa de matéria-prima para fazer ligações.' }],
      cena: k => { k.com('madeira', () => { k.bloco('#c8a070', [-1.6, 0, -.3], [.35, 1.8, .06]); for (let i = 0; i < 9; i++) k.bloco('#2a2c30', [-1.52, .2 + i * .18, -.265], [i % 2 ? .1 : .18, .015, .01]); }); k.pessoa([-1.05, 0, .15], { ...eu(2), esc: .95, rot: .2 }); k.pessoa([-2.4, 0, .2], { ...eu(1), cor: '#eef0ee', saia: '#e4e8ea', rot: 1.2, braco: 'baixo' }); k.pessoa([-.2, 0, .3], { ...eu(6), rot: -1.1 }); k.com('liso', () => { k.esfera('#d88a9a', [1.8, 1.45, -.3], .3, [1, .9, .9], 3); k.esfera('#8a3a5a', [1.8, 1.47, -.12], .12, [1, 1, .8], 3); for (let i = 0; i < 6; i++) { const a = .6 + i * .9, x = 1.8 + Math.cos(a) * .62, y = 1.45 + Math.sin(a) * .5; k.viga('#d88a9a', [1.8 + Math.cos(a) * .24, 1.45 + Math.sin(a) * .22, -.3], [x, y, -.3], .06, 12, .025); for (const s of [-.35, .35]) k.viga('#d88a9a', [x, y, -.3], [x + Math.cos(a + s) * .25, y + Math.sin(a + s) * .22, -.3], .025, 10, .008); } }); k.com('marmore', () => k.bloco('#d8d4cc', [1.8, 0, -.3], [1.2, .5, .7])); k.com('metal', () => k.viga('#8a9298', [1.8, .5, -.32], [1.8, 1.2, -.32], .025)); },
    },
    {
      trilho: 'O conceito preciso', quando: 'Hannah Arendt, 1963', onde: 'Repartição', titulo: ['O carimbo', 'que não pensa'], luz: 'inverno', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'A Filosofia rende quando o conceito é preciso. A banalidade do mal, de Eichmann em Jerusalém, descreve o mal cometido por quem cumpre funções sem refletir sobre elas: serve a violência burocrática e obediência a ordens. Num tema sobre lixo eletrônico, seria apenas decoração.',
      gancho: '', camera: { ang: 0, alt: 15, dist: 11.8, alvo: [0, 1.05, 0] },
      rotulos: [{ t: 'A função', em: [-1.5, 1.95, 0], nota: 'Cumpre a ordem e não pergunta o que ela faz.' }, { t: 'Fora do lugar', em: [2.2, 1.6, .3], nota: 'Aqui a citação enfeita, mas nada explica. Troque.' }],
      cena: k => { for (let i = 0; i < 2; i++) { const x = -2.2 + i * 1.5; k.mesa([x, 0, .3], 1.3, .7, { h: .52, papeis: 1 }); k.pessoa([x, 0, -.2], { ...eu(i * 2), cor: '#5a6068', calca: '#4a5058', rot: 0 }); k.com('madeira', () => { k.cilindro('#6a3a24', [x + .35, .54, .35], .07, .05, .07, 20); k.cilindro('#6a3a24', [x + .35, .59, .35], .035, .14, .035, 16); }); k.com('liso', () => { for (let j = 0; j < 8; j++) k.bloco(PAPEL, [x - .4, .54 + j * .03, .3], [.32, .025, .4], [0, j * .05, 0]); }); } k.com('metal', () => { k.bloco('#6a6e74', [1.9, 0, .2], [.7, .5, .5], [0, .3, 0]); k.bloco('#2a2c30', [2.5, 0, .4], [.6, .4, .45], [0, -.4, .1]); k.bloco('#3a5a48', [2.2, .5, .25], [.5, .06, .4], [.1, .5, .1]); k.bloco('#4a4e54', [2.05, .56, .25], [.55, .36, .05], [-.4, .2, 0]); }); k.livro([1.55, 0, .75], .35, VERM, .3); k.estante([.5, 0, -1.2], 1.4, 2, 0); },
    },
  ],
};
