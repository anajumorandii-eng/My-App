import type { Narrativa } from '../tipos';
import { cama, cortina, tela } from '../pecasLet';
import { balao, elo, eu, frase, onibus, porta } from '../pecasLing';

const AZUL = '#2f5a78', VERM = '#a83a30', VERDE = '#2f6a5a', OURO = '#b8802a', ROXO = '#6a4a8a';

export const verbo: Narrativa = {
  id: 'summary-gramatica-verbo', nome: 'Verbo', materia: 'gramatica',
  fecho: 'Não traduza o tempo verbal por uma etiqueta: diga onde ele põe a ação e como a mostra.',
  atos: [
    {
      trilho: 'A carta', quando: 'Escreveu, escrevia', onde: 'Três mesas de Nina', titulo: ['Escreveu,', 'escrevia, escreverá'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Nina escreveu a carta”: fato fechado no passado. “Nina escrevia”: você a vê no meio da ação, ou num hábito. “Nina escreverá”: ainda não aconteceu. A ação é a mesma. O tempo diz quando; o aspecto diz como ela aparece: concluída, em curso, repetida.',
      gancho: 'E se for só uma possibilidade?', camera: { ang: 0, alt: 17, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Escreveu', em: [-2.2, 2.3, .1], nota: 'A carta está pronta e lacrada: evento delimitado.' }, { t: 'Escrevia', em: [0, 2.3, .1], nota: 'A caneta ainda corre: ação em desenvolvimento.' }, { t: 'Escreverá', em: [2.2, 2.3, .1], nota: 'Folha em branco: a ação fica adiante da fala.' }],
      cena: k => { ['escreveu', 'escrevia', 'escreverá'].forEach((t, i) => { const x = -2.2 + i * 2.2; frase(k, [[t, [AZUL, VERM, VERDE][i]]], [x, 1.55, -.7], { h: .38 }); k.mesa([x, 0, .5], 1.4, .7, { h: .5, papeis: 0 }); k.pessoa([x, 0, .02], { ...eu(1), rot: 0 }); if (i === 0) { k.bloco('#fffaf0', [x + .1, .52, .6], [.5, .015, .32]); k.esfera('#a82a3a', [x + .1, .545, .6], .05, [1, .4, 1], 3); } if (i === 1) { k.bloco('#fffaf0', [x, .52, .6], [.4, .012, .3]); for (let j = 0; j < 4; j++) k.bloco('#2a3a6a', [x - .04, .534, .5 + j * .05], [.26 - (j === 3 ? .12 : 0), .003, .012]); k.vivo(() => k.viga('#2a2430', [0, 0, 0], [.09, .26, -.05], .014), (g, t) => { g.position.set(x - .15 + ((t * .3) % 1) * .2, .535, .65); }); } if (i === 2) { k.bloco('#fffaf0', [x, .52, .6], [.4, .012, .3]); k.viga('#2a2430', [x + .3, .535, .5], [x + .38, .535, .74], .014); } }); },
    },
    {
      trilho: 'Os modos', quando: 'Atitude de quem fala', onde: 'Três portas', titulo: ['Escreve, talvez', 'escreva, escreva!'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Talvez Nina escreva”: possibilidade, no subjuntivo. “Escreva a carta”: pedido ou ordem, no imperativo. O modo mostra a atitude de quem fala. Só não exagere: indicativo não garante verdade, e subjuntivo não quer dizer impossível.',
      gancho: 'E quando dois tempos se cruzam?', camera: { ang: -4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Talvez', em: [0, 2.6, -.2], nota: 'Porta entreaberta: hipótese, não negação. Subjuntivo.' }, { t: 'Escreva!', em: [2.2, 2.75, .3], nota: 'Imperativo: ordem, conselho ou pedido, conforme a cena.' }],
      cena: k => { porta(k, -2.2, -.6, { c: VERDE, aberta: true }); porta(k, 0, -.6, { c: OURO }); porta(k, 2.2, -.6, { c: VERM }); k.pessoa([-2.2, 0, .5], { ...eu(1), mao: 'livro', rot: .3 }); k.pessoa([0, 0, .6], { ...eu(1), rot: 2.8 }); k.placa('?', [.62, .35, .1], { w: .4, h: .5, fundo: '#fff4cc', tinta: OURO, pes: true }); k.pessoa([1.6, 0, .6], { ...eu(0), braco: 'alto', rot: 1.2 }); balao(k, 'Escreva!', [1.8, 1.7, .5]); k.pessoa([2.9, 0, .6], { ...eu(1), rot: -1.2 }); },
    },
    {
      trilho: 'O telefone', quando: 'Fundo e corte', onde: 'Sala de Nina, à noite', titulo: ['O telefone tocou,', 'Nina escrevia'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['chuva'],
      texto: '“Quando o telefone tocou, Nina escrevia.” O imperfeito estende o fundo; o perfeito corta com um fato pontual. Troque o contexto e o efeito muda: “Nina escrevia aos domingos” é hábito. A forma sozinha não fecha a leitura, quem fecha é a frase inteira.',
      gancho: 'E o “teria assinado” do jornal?', camera: { ang: 5, alt: 15, dist: 11.6, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Escrevia', em: [-1.1, 2.05, .2], nota: 'Imperfeito: a cena em andamento, sem começo nem fim marcados.' }, { t: 'Tocou', em: [1.6, 1.85, .4], nota: 'Perfeito: o acontecimento que interrompe a cena.' }],
      cena: k => { k.mesa([-1, 0, .5], 1.8, .8, { h: .5, papeis: 2 }); k.pessoa([-1, 0, 0], { ...eu(1), rot: .3 }); k.velas(2, [-1.7, .52, .4], .08); k.mesa([1.6, 0, .4], .8, .6, { h: .55, papeis: 0 }); k.vivo(() => { k.com('metal', () => { k.bloco('#1c1f24', [0, 0, 0], [.42, .14, .34]); k.cilindro('#e8e0cc', [0, .14, .04], .12, .02, .12, 26); k.bloco('#1c1f24', [0, .17, -.08], [.1, .08, .06]); k.viga('#1c1f24', [-.24, .27, -.08], [.24, .27, -.08], .035); for (const s of [-1, 1]) k.esfera('#1c1f24', [s * .25, .24, -.08], .065, [1, 1, 1], 3); }); }, (g, t) => { const a = Math.sin(t * 1.4) > 0 ? 1 : 0; g.position.set(1.6 + Math.sin(t * 50) * .012 * a, .58, .4); g.rotation.z = Math.sin(t * 44) * .03 * a; }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) k.vivo(() => k.anel('#ffd060', [0, 0, 0], .22 + i * .1, .014, [0, 0, s > 0 ? -.5 : Math.PI - .5], 1), (g, t) => { g.position.set(1.6 + s * .16, .85, .45); g.scale.setScalar(Math.sin(t * 1.4) > 0 ? 1 : .01); }); cortina(k, .2, -1.4, '#5a3a5a', '#5a7098'); k.foco = { em: [-.4, 2.3, 1.4], forca: 13, cor: '#ffd0a0' }; },
    },
    {
      trilho: 'O condicional', quando: 'Futuro do pretérito', onde: 'Redação do jornal', titulo: ['“Teria assinado”,', 'segundo quem?'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['maquinas'],
      texto: '“Ela prometeu que escreveria”: futuro visto do passado. “Você revisaria a carta?”: pedido suave. “A diretora teria assinado o acordo, segundo uma fonte”: o jornal não assume a confirmação. A dúvida vem do gênero e da fonte citada, não da forma sozinha.',
      gancho: 'E os que nem parecem verbo?', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Teria assinado', em: [.2, 2.85, -.6], nota: 'O jornal informa e, ao mesmo tempo, guarda distância.' }, { t: 'A fonte', em: [-2.5, 2, .5], nota: 'Quem responde pela informação é ela, não o repórter.' }],
      cena: k => { tela(k, [.2, 1.1, -.9], 3, 1.35, q => { q.bloco('#fffaf0', [0, 0, 0], [3, 1.35, .006]); q.bloco('#2a2430', [0, 1.14, .01], [2.7, .1, .006]); for (let i = 0; i < 5; i++) for (const s of [-1, 0, 1]) q.bloco('#a8a294', [s * .92, .16 + i * .09, .01], [.78, .03, .004]); }); k.placa('Diretora teria\nassinado acordo', [.2, 1.72, -.82], { w: 2.6, h: .48, fundo: '#fffaf0', tinta: '#2a2430' }); k.pessoa([-2.5, 0, .5], { ...eu(6), chapeu: 'capuz', cor: '#3a3f4a', rot: 1.2 }); k.pessoa([-1.5, 0, .5], { ...eu(0), mao: 'livro', rot: -1.2 }); for (const x of [.7, 2.3]) { k.mesa([x, 0, .5], 1.2, .7, { h: .5, papeis: 2 }); k.pessoa([x, 0, .02], { ...eu(x > 1 ? 3 : 1), rot: 0 }); } },
    },
    {
      trilho: 'As nominais', quando: 'Infinitivo, gerúndio, particípio', onde: 'Bastidores da frase', titulo: ['Revisar, sorrindo,', 'revisado'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['multidao'],
      texto: 'Três formas que fazem outros papéis. “Revisar exige atenção”: infinitivo no sujeito. “Saiu sorrindo”: gerúndio como circunstância. “O texto revisado”: particípio que caracteriza. Com auxiliar, voltam a ser verbo: “está revisando”, “foi revisado”.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Como nome', em: [-2.2, 2.45, -.2], nota: '“Revisar” ocupa o lugar de um substantivo.' }, { t: 'Circunstância', em: [0, 2.45, -.2], nota: '“Sorrindo” mostra o modo como a pessoa saiu.' }, { t: 'Caracteriza', em: [2.2, 2.45, -.2], nota: '“Revisado” acompanha “texto”, como um adjetivo.' }],
      cena: k => { ['revisar', 'sorrindo', 'revisado'].forEach((t, i) => frase(k, [[t, [AZUL, OURO, VERDE][i]]], [-2.2 + i * 2.2, 1.6, -.5], { h: .4 })); k.mesa([-2.2, 0, .6], 1.2, .7, { h: .5, papeis: 2 }); k.pessoa([-2.2, 0, .1], { ...eu(1), rot: 0 }); k.com('metal', () => k.anel('#8a9298', [-1.9, .62, .66], .11, .018, [-1.1, 0, 0])); k.pessoa([0, 0, .6], { ...eu(0), braco: 'alto', andando: true, rot: .7, esc: 1.75 }); k.placa('texto', [2.2, .25, .5], { w: 1, h: 1, fundo: '#fffdf4', tinta: '#2a2430', inclinar: -.2 }); k.viga(VERDE, [2.42, .42, .62], [2.52, .3, .66], .025); k.viga(VERDE, [2.52, .3, .66], [2.74, .62, .56], .025); k.pessoa([3.1, 0, .5], { ...eu(3), rot: -1 }); },
    },
  ],
};

export const adverbio: Narrativa = {
  id: 'summary-gramatica-adverbio-e-locucoes-adverbiais-circunstanciadores', nome: 'Advérbio e Locuções Adverbiais', materia: 'gramatica',
  fecho: 'Marque a palavra que o advérbio alcança. Mude-a de lugar e veja o sentido mudar junto.',
  atos: [
    {
      trilho: 'O relatório', quando: 'Como e quando', onde: 'Mesa de revisão', titulo: ['Revisou', 'cuidadosamente ontem'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“A equipe revisou o relatório.” Acrescente “cuidadosamente” e aparece o modo; “ontem”, e surge o tempo. O advérbio também se prende a adjetivo, “muito extenso”, e a outro advérbio, “bastante cedo”. Várias palavras fazem o mesmo: “com atenção” é locução adverbial.',
      gancho: 'E quando “pouco” não é advérbio?', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O verbo', em: [-1.2, 2.75, .1], nota: 'O centro da frase: é nele que as circunstâncias se prendem.' }, { t: 'As circunstâncias', em: [1.5, 2.75, .1], nota: 'Modo e tempo: tire as duas e a ação continua de pé.' }],
      cena: k => { const x = frase(k, [['revisou', VERM], ['cuidadosamente', AZUL], ['ontem', VERDE]], [0, 1.65, -.5], { h: .4 }); elo(k, [x[1], 2.12, -.4], [x[0], 2.12, -.4], '#5a9ac8', .28); elo(k, [x[2], 2.12, -.4], [x[0], 2.12, -.4], '#3fa08a', .55); k.mesa([0, 0, .5], 2.6, .8, { h: .5, papeis: 3 }); for (let i = 0; i < 3; i++) k.pessoa([-.85 + i * .85, 0, 0], { ...eu(i), rot: 0 }); k.com('metal', () => k.anel('#8a9298', [.35, .64, .6], .14, .022, [-1, 0, 0])); k.com('pano', () => k.bloco('#fffaf0', [2.7, 1, -.6], [.8, .85, .04])); k.bloco(VERM, [2.7, 1.68, -.57], [.8, .18, .03]); for (let i = 0; i < 12; i++) k.bloco(i === 6 ? VERM : '#c8c0b0', [2.42 + (i % 4) * .19, 1.5 - Math.floor(i / 4) * .18, -.56], [.12, .1, .02]); },
    },
    {
      trilho: 'Pouco e pouco', quando: 'Quem é modificado', onde: 'Quarto e estação', titulo: ['Pouco tempo,', 'dormiu pouco'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: '“Pouco tempo”: “pouco” acompanha um nome e indica quantidade. “Dormiu pouco”: agora se prende ao verbo e vira advérbio. A forma é idêntica. Por isso não classifique pela aparência: ache o termo modificado e pergunte que informação ele ganhou.',
      gancho: 'E os que falam da minha opinião?', camera: { ang: 4, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Pouco tempo', em: [-1.9, 2.3, .1], nota: 'Junto do substantivo “tempo”: quantidade.' }, { t: 'Dormiu pouco', em: [1.6, 2.3, .1], nota: 'Junto do verbo “dormiu”: duração da ação.' }],
      cena: k => { k.com('madeira', () => { for (const y of [.5, 1.5]) k.cilindro('#7a5236', [-1.9, y, .2], .38, .07, .38, 30); for (const a of [0, 2.1, 4.2]) k.viga('#7a5236', [-1.9 + Math.cos(a) * .32, .5, .2 + Math.sin(a) * .32], [-1.9 + Math.cos(a) * .32, 1.5, .2 + Math.sin(a) * .32], .025); }); k.com('vidro', () => { k.cone('#d8eef4', [-1.9, .57, .2], .27, .48, 26); k.em([-1.9, 1.5, .2], () => k.cilindro('#d8eef4', [0, -.47, 0], .03, .46, .27, 26)); }); k.cone('#e0b060', [-1.9, .58, .2], .24, .3, 26); k.vivo(() => k.cilindro('#e0b060', [0, 0, 0], .008, .4, .008, 8), (g, t) => { g.position.set(-1.9 + Math.sin(t * 20) * .002, .65, .2); }); k.mesa([-1.9, 0, .2], 1.1, .7, { h: .45, papeis: 0 }); cama(k, 1.8, .3, { c: '#4a6a8a', quem: eu(0) }); k.relogio([.4, 1.9, -1], .3, 3); k.foco = { em: [-1.4, 2.2, 1.3], forca: 12, cor: '#ffd8a0' }; },
    },
    {
      trilho: 'A atitude', quando: 'Modalização', onde: 'Porta da reunião', titulo: ['Provavelmente,', 'certamente, infelizmente'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Provavelmente a reunião terminará cedo”: hipótese. “Certamente”: aposta mais alta. “Infelizmente a reunião terminou cedo”: avaliação de um fato. Esses advérbios cobrem a oração toda e mostram quem fala. E “certamente” não prova nada: só mostra compromisso.',
      gancho: 'E se eu mexer no “só”?', camera: { ang: -4, alt: 15, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'Hipótese', em: [-2.2, 2.6, .4], nota: '“Provavelmente”: plausível, sem garantia. Certeza média.' }, { t: 'Convicção', em: [0, 2.6, .4], nota: '“Certamente”: o falante se compromete mais.' }, { t: 'Lamento', em: [2.2, 2.6, .4], nota: '“Infelizmente”: o fato está dado; a palavra o avalia.' }],
      cena: k => { ['Provavelmente', 'Certamente', 'Infelizmente'].forEach((t, i) => { const x = -2.2 + i * 2.2; k.pessoa([x, 0, .4], { ...eu(i), braco: i === 1 ? 'alto' : undefined, rot: [.4, 0, -.4][i], esc: 1.7 }); balao(k, t, [x, 1.65, .3], { w: 1.75, tinta: [OURO, VERDE, ROXO][i] }); k.com('metal', () => k.cilindro('#3a4046', [x + .62, 0, .5], .09, .05, .07, 20)); k.bloco('#d8d4c8', [x + .62, .05, .5], [.12, .9, .1]); k.bloco([OURO, VERDE, ROXO][i], [x + .62, .06, .555], [.08, [.5, .82, .3][i], .02]); }); porta(k, 0, -1.4, { c: AZUL, placa: 'Reunião', w: 1.1 }); },
    },
    {
      trilho: 'O “só”', quando: 'Posição e alcance', onde: 'Sala de gráficos', titulo: ['Só Lia,', 'só os gráficos'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Só Lia corrigiu os gráficos”: e ninguém mais. “Lia corrigiu só os gráficos”: e nada mais. “Lia só corrigiu os gráficos”: em geral, não fez outra coisa. Uma palavrinha muda de lugar e muda o recorte. Teste com a paráfrase antes de responder.',
      gancho: 'E “quase”, onde encosta?', camera: { ang: 5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Só Lia', em: [-1.8, 2.2, .4], nota: 'O foco cai na pessoa: os outros não corrigiram.' }, { t: 'Só os gráficos', em: [1.9, 2.75, -.4], nota: 'O foco cai no objeto: o texto ficou sem correção.' }],
      cena: k => { k.com('vidro', () => k.cilindro('#ffe9a0', [-1.8, .005, .4], .6, .012, .6, 40)); k.pessoa([-1.8, 0, .4], { ...eu(1), braco: 'alto', rot: .4, esc: 1.7 }); for (const x of [-3.1, -.6]) k.pessoa([x, 0, -.2], { ...eu(3), cor: '#8a8a88', calca: '#6a6a68', rot: x < -2 ? 1 : -1 }); tela(k, [1.15, 1, -.7], 1.3, 1.3, q => { q.bloco('#fffdf6', [0, 0, 0], [1.3, 1.3, .006]); for (let i = 0; i < 4; i++) q.bloco([AZUL, VERM, OURO, VERDE][i], [-.42 + i * .28, .15, .02], [.2, .3 + [.2, .6, .35, .75][i], .03]); }); tela(k, [2.7, 1, -.7], 1.2, 1.3, q => { q.bloco('#d8d4cc', [0, 0, 0], [1.2, 1.3, .006]); for (let i = 0; i < 7; i++) q.bloco('#a8a49c', [0, .2 + i * .14, .01], [.95, .04, .004]); }); k.viga(VERDE, [1.45, 1, -.55], [1.6, .84, -.55], .035); k.viga(VERDE, [1.6, .84, -.55], [1.95, 1.3, -.55], .035); k.foco = { em: [-1.6, 3, 1.2], forca: 14, cor: '#ffe8a8' }; },
    },
    {
      trilho: 'O “quase”', quando: 'O limite', onde: 'Linha de chegada', titulo: ['Quase venceu,', 'venceu quase todas'], luz: 'tarde', chao: 'grama', fundo: 'bairro', som: ['multidao'],
      texto: '“Quase venceu”: não venceu. “Venceu quase todas as partidas”: venceu, só que não todas. No primeiro, o limite recai na vitória; no segundo, na quantidade. Para resolver a questão, marque o elemento alcançado e reescreva com o contexto na mão.',
      gancho: '', camera: { ang: -4, alt: 16, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Quase venceu', em: [-2, 2.2, .5], nota: 'A fita está inteira: a vitória não se completou.' }, { t: 'Quase todas', em: [2.1, 2.1, -.2], nota: 'Quatro taças em cinco lugares: o limite é a quantidade.' }],
      cena: k => { k.com('terra', () => k.bloco('#c8744a', [-1.6, .004, .4], [4, .02, 1.5])); for (const z of [-.1, .4, .9]) k.bloco('#fffaf0', [-1.6, .026, z], [4, .004, .03]); k.com('madeira', () => { for (const z of [-.3, 1.1]) k.cilindro('#e8e0cc', [-.9, 0, z], .04, 1.25, .04, 14); }); k.com('pano', () => k.bloco(VERM, [-.9, .72, .4], [.02, .07, 1.4])); k.pessoa([-1.35, 0, .55], { ...eu(0), andando: true, braco: 'alto', rot: 1.5 }); k.pessoa([-2.3, 0, .1], { ...eu(3), andando: true, rot: 1.5 }); k.com('madeira', () => { k.bloco('#7a5236', [2.1, .85, -.3], [2.4, .07, .4]); for (const s of [-1, 1]) k.bloco('#5a3a26', [2.1 + s * 1, 0, -.3], [.08, .85, .3]); }); for (let i = 0; i < 5; i++) { const x = 1.2 + i * .45; if (i < 4) k.com('metal', () => { k.cilindro('#e0b048', [x, .92, -.3], .09, .04, .07, 20); k.cilindro('#e0b048', [x, .96, -.3], .02, .14, .02, 12); k.cilindro('#e0b048', [x, 1.1, -.3], .05, .2, .13, 24); for (const s of [-1, 1]) k.anel('#e0b048', [x + s * .13, 1.21, -.3], .055, .012, [0, 0, 0]); }); else k.anel('#e8d8b0', [x, .925, -.3], .09, .008, [Math.PI / 2, 0, 0]); } k.pessoa([2.2, 0, .5], { ...eu(1), braco: 'alto', rot: .2 }); },
    },
  ],
};

export const sintaxeVerbo: Narrativa = {
  id: 'summary-gramatica-verbo-e-sintaxe-da-oracao', nome: 'Verbo e Sintaxe da Oração', materia: 'gramatica',
  fecho: 'Comece pelo verbo. Ele diz quem precisa entrar na frase e quem só veio de visita.',
  atos: [
    {
      trilho: 'A chegada', quando: 'Fato e estado', onde: 'Porta do laboratório', titulo: ['Chegou, ficou,', 'chegou satisfeita'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“A pesquisadora chegou”: um acontecimento. “A pesquisadora ficou satisfeita”: um estado, ligado a ela pelo verbo. “A pesquisadora chegou satisfeita”: os dois juntos. A diferença não está em decorar o verbo, e sim em ver o que ele faz naquela frase.',
      gancho: 'O verbo sempre pede companhia?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Fato', em: [-2.2, 2.35, .3], nota: '“Chegou”: o verbo traz sozinho a informação.' }, { t: 'Estado', em: [0, 2.35, .3], nota: '“Ficou satisfeita”: o verbo liga; o adjetivo informa.' }, { t: 'Os dois', em: [2.2, 2.35, .3], nota: '“Chegou satisfeita”: acontecimento e estado de uma vez.' }],
      cena: k => { const P = (x: number, m: object) => k.pessoa([x, 0, .4], { ...eu(1), cor: '#f0f2f0', saia: '#dfe4e2', esc: 1.65, ...m }); porta(k, -2.7, -.6, { c: AZUL, aberta: true }); P(-2, { andando: true, rot: 1.1 }); P(0, { braco: 'alto', rot: 0 }); porta(k, 1.6, -.6, { c: AZUL, aberta: true }); P(2.3, { andando: true, braco: 'alto', rot: .8 }); for (const x of [0, 2.3]) for (let i = 0; i < 7; i++) k.vivo(() => k.luzinha('#ffd860', [0, 0, 0], .035), (g, t) => { const a = i * .9 + t * .6; g.position.set(x + Math.cos(a) * .55, 1.35 + Math.sin(a * 1.7) * .3, .4 + Math.sin(a) * .3); }); for (const x of [-1.1, 1]) k.com('metal', () => k.viga('#c8ccd0', [x, 0, .1], [x, 1.7, .1], .015)); },
    },
    {
      trilho: 'Os encaixes', quando: 'Transitividade', onde: 'Oficina de encaixe', titulo: ['Preparou o quê?', 'Precisa de quê?'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: 'Alguns verbos se bastam: “chegou cedo” só ganha uma circunstância. Outros têm encaixe. “Preparou o relatório”: objeto direto. “Precisa de apoio”: objeto indireto, com preposição. “Enviou o relatório ao coordenador”: os dois. E “vive bem” não é “vive uma aventura”.',
      gancho: 'E o predicado, tem tipo?', camera: { ang: 5, alt: 17, dist: 12, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Direto', em: [-1.7, 2.3, .1], nota: 'O complemento encaixa sem preposição exigida.' }, { t: 'Indireto', em: [1.7, 2.3, .1], nota: 'A preposição é a peça que permite o encaixe.' }],
      cena: k => { const peca = (x: number, y: number, z: number, w: number, c: string, dente: boolean, furo: boolean) => { k.com('madeira', () => { k.bloco(c, [x, y, z], [w, .55, .3]); if (dente) k.cilindro(c, [x + w / 2 + .02, y + .2, z], .12, .3, .12, 24, [Math.PI / 2, 0, 0]); if (furo) k.cilindro('#2a1c14', [x - w / 2 + .06, y + .2, z + .012], .13, .3, .13, 24, [Math.PI / 2, 0, 0]); }); }; peca(-2.35, .62, .2, 1, VERM, true, false); k.vivo(() => peca(0, 0, 0, 1, AZUL, false, true), (g, t) => { g.position.set(-1.15 + Math.max(0, Math.sin(t * .8)) * .3, .62, .2); }); k.placa('preparou', [-2.35, .72, .36], { w: .92, h: .3, fundo: VERM, tinta: '#fffaf0' }); k.placa('o relatório', [-1.1, 1.3, .2], { w: 1.1, h: .28, fundo: AZUL, tinta: '#fffaf0' }); peca(.95, .62, .2, .95, VERM, true, false); peca(1.75, .62, .2, .4, OURO, true, true); peca(2.6, .62, .2, .95, AZUL, false, true); k.placa('precisa', [.95, .72, .36], { w: .85, h: .3, fundo: VERM, tinta: '#fffaf0' }); k.placa('de', [1.75, 1.22, .2], { w: .42, h: .3, fundo: OURO, tinta: '#fffaf0' }); k.placa('apoio', [2.68, .72, .36], { w: .7, h: .3, fundo: AZUL, tinta: '#fffaf0' }); k.mesa([-1.75, 0, .2], 2.4, .8, { h: .6, papeis: 0 }); k.mesa([1.75, 0, .2], 2.8, .8, { h: .6, papeis: 0 }); k.pessoa([-3.2, 0, .5], { ...eu(0), chapeu: 'capacete', rot: 1.3 }); k.pessoa([0, 0, .7], { ...eu(1), mao: 'martelo', rot: 1 }); },
    },
    {
      trilho: 'Os predicados', quando: 'Verbal, nominal, os dois', onde: 'Três vitrines', titulo: ['Onde está', 'o núcleo?'], luz: 'dia', chao: 'palco', fundo: 'palacio', som: ['multidao'],
      texto: '“A equipe preparou o relatório”: núcleo no verbo, predicado verbal. “A equipe estava confiante”: o que informa é “confiante”, predicado nominal. “A equipe entregou o relatório satisfeita”: dois núcleos, a entrega e o estado, predicado verbo-nominal.',
      gancho: 'E o adjetivo, fala de quem?', camera: { ang: 0, alt: 16, dist: 12.2, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Verbal', em: [-2.2, 2.75, .1], nota: 'A luz cai na ação: “preparou”. O verbo é o núcleo.' }, { t: 'Nominal', em: [0, 2.75, .1], nota: 'A luz cai no estado: “confiante”. O verbo só liga.' }, { t: 'Verbo-nominal', em: [2.2, 2.75, .1], nota: 'Duas luzes: “entregou” e “satisfeita”. Dois núcleos.' }],
      cena: k => { const N: [string, boolean][][] = [[['preparou', true]], [['estava', false], ['confiante', true]], [['entregou', true], ['satisfeita', true]]]; N.forEach((p, i) => { const x = -2.4 + i * 2.35; const xs = frase(k, p.map(([t, n]) => n ? [t, i === 1 || t === 'satisfeita' ? VERDE : VERM] as const : [t, '#cfc8b8', '#5a5448'] as const), [x, 1.75, -.5], { h: .28, vao: .05 }); p.forEach(([, n], j) => { if (n) k.vivo(() => k.luzinha('#ffd860', [0, 0, 0], .07), (g, t) => { g.position.set(xs[j], 2.28 + Math.sin(t * 2 + j) * .03, -.4); }); }); k.com('marmore', () => k.bloco('#e4dac2', [x, 0, .3], [1.7, .16, 1])); for (let j = 0; j < 2; j++) k.pessoa([x - .35 + j * .7, .16, .3], { ...eu(i * 2 + j), esc: 1.4, mao: i !== 1 && j === 0 ? 'livro' : undefined, braco: i > 0 && j === 1 ? 'alto' : undefined, rot: j ? -.5 : .5 }); }); },
    },
    {
      trilho: 'O aparelho', quando: 'Qual aparelho? Como ficou?', onde: 'Assistência técnica', titulo: ['O aparelho', 'consertado'], luz: 'tarde', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“Os técnicos entregaram o aparelho consertado.” Uma leitura: “consertado” identifica qual aparelho. Outra: diz como ele estava na entrega, predicativo do objeto. Só o contexto decide. Já em “consideraram o aparelho seguro”, a segurança é a própria avaliação.',
      gancho: 'E em “chegaram cansados”?', camera: { ang: -5, alt: 16, dist: 11.8, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Qual?', em: [-1.9, 1.85, .4], nota: 'Dentro do grupo: escolhe um aparelho entre vários.' }, { t: 'Como ficou?', em: [1.6, 2.1, .4], nota: 'Fora do grupo: estado do aparelho no momento da entrega.' }],
      cena: k => { const radio = (x: number, y: number, z: number, ok: boolean) => k.em([x, y, z], () => { k.com('madeira', () => k.bloco(ok ? '#a86a3a' : '#6a5a4c', [0, 0, 0], [.55, .36, .2])); k.cilindro('#2a2420', [-.13, .12, .105], .1, .02, .1, 24, [Math.PI / 2, 0, 0]); k.bloco('#f0e4c0', [.13, .2, .105], [.2, .08, .012]); k.com('metal', () => k.viga('#c8ccd0', [.2, .36, 0], ok ? [.34, .72, 0] : [.42, .42, 0], .01)); if (ok) k.luzinha('#6adc7a', [.16, .1, .115], .025); }); k.mesa([-1.9, 0, .4], 2.4, .8, { h: .5, papeis: 0 }); radio(-2.7, .52, .4, false); radio(-1.9, .52, .4, true); radio(-1.1, .52, .4, false); k.pessoa([-1.9, 0, -.15], { ...eu(0), chapeu: 'boina', rot: 0 }); k.pessoa([1, 0, .4], { ...eu(3), rot: 1.3, braco: 'baixo' }); radio(1.6, .55, .55, true); k.pessoa([2.3, 0, .4], { ...eu(1), rot: -1.3 }); k.mesa([1.6, 0, .55], .7, .5, { h: .53, papeis: 0 }); k.engrenagem('#c08a3a', [.2, 2, -1.2], .35, .4); k.estante([-3.1, 0, -1.4], 1.1, 1.8, 0); },
    },
    {
      trilho: 'O roteiro', quando: 'Análise passo a passo', onde: 'Fim do expediente', titulo: ['Os técnicos', 'chegaram cansados'], luz: 'noite', chao: 'cidade', fundo: 'bairro', som: ['grilos'],
      texto: '“Os técnicos chegaram cansados.” Verbo: “chegaram”, com sujeito no plural. “Cansados” fala dos técnicos e soma um estado ao evento: predicativo do sujeito. O roteiro é esse: verbo, sujeito, complementos, e só então procure a quem o termo que caracteriza se refere.',
      gancho: '', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O sujeito', em: [-1.6, 2.85, -.1], nota: 'Concorda com o verbo: “técnicos chegaram”.' }, { t: 'O predicativo', em: [1.7, 2.85, -.1], nota: '“Cansados” volta para o sujeito, e o plural confirma.' }],
      cena: k => { const x = frase(k, [['técnicos', AZUL], ['chegaram', VERM], ['cansados', VERDE]], [0, 1.6, -.4], { h: .4 }); elo(k, [x[2], 2.08, -.3], [x[0], 2.08, -.3], '#3fa08a', .5); for (let i = 0; i < 3; i++) k.pessoa([-1.6 + i * .9, 0, .6], { ...eu(i * 2), chapeu: 'capacete', cor: '#3f6c94', calca: '#35506a', mao: 'mala', andando: true, rot: 1.2 }); k.casa([3, 0, -1], { esc: 1.7 }); k.poste([-2.9, 0, .1], 2.3); k.lampiao([3.2, 0, .6], 1.5); },
    },
  ],
};

export const concordancia: Narrativa = {
  id: 'summary-gramatica-concordancia', nome: 'Concordância', materia: 'gramatica',
  fecho: 'Ache o núcleo antes de olhar o vizinho. Quem manda no verbo é o sujeito, não a palavra mais perto.',
  atos: [
    {
      trilho: 'A entrega', quando: 'O núcleo manda', onde: 'Depósito', titulo: ['A entrega dos', 'equipamentos atrasou'], luz: 'dia', chao: 'palco', fundo: 'galpao', som: ['maquinas'],
      texto: '“A entrega dos equipamentos atrasou.” Muitas caixas, um verbo no singular: o núcleo é “entrega”. O plural ao lado não controla nada. E sujeito depois do verbo continua sujeito: “Chegaram os documentos”. Dois núcleos antes pedem plural: “A pesquisadora e o técnico chegaram”.',
      gancho: 'E “a maioria”?', camera: { ang: -5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O núcleo', em: [-2, 2.95, -.1], nota: '“Entrega”, singular: é dela que sai o fio do verbo.' }, { t: 'O vizinho', em: [.3, 2.2, -.1], nota: '“Equipamentos” está mais perto, mas é só parte do grupo.' }],
      cena: k => { const x = frase(k, [['entrega', VERM], 'dos equipamentos', ['atrasou', VERM]], [0, 1.6, -.3], { h: .4 }); elo(k, [x[0], 2.08, -.2], [x[2], 2.08, -.2], '#e07050', .5); k.caixas(6, [.2, .5], .8); k.caixas(4, [-2.4, -1], .6); k.pessoa([-1.9, 0, .6], { ...eu(0), mao: 'livro', rot: .8 }); k.pessoa([2, 0, .6], { ...eu(3), braco: 'alto', rot: -1 }); k.relogio([2.9, 1.9, -.9], .35, 6); },
    },
    {
      trilho: 'A maioria', quando: 'Duas portas', onde: 'Auditório', titulo: ['Chegou ou', 'chegaram?'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“A maioria dos participantes chegou”: o verbo olha para “maioria”. “A maioria dos participantes chegaram”: olha para “participantes”. A norma prevê as duas. Isso não abre a porteira: é uma construção específica, com um nome de quantidade e um especificador no plural.',
      gancho: 'E quando não há sujeito nenhum?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Chegou', em: [-1.9, 2.5, -.4], nota: 'Concorda com “maioria”, o grupo como um todo.' }, { t: 'Chegaram', em: [1.9, 2.5, -.4], nota: 'Concorda com “participantes”, as pessoas do grupo.' }],
      cena: k => { frase(k, [['chegou', VERM]], [-1.9, 1.7, -.6], { h: .42 }); frase(k, [['chegaram', AZUL]], [1.9, 1.7, -.6], { h: .42 }); k.com('metal', () => k.anel('#e07050', [-1.9, .03, .5], 1.15, .03, [Math.PI / 2, 0, 0])); for (let i = 0; i < 6; i++) { const a = i * 1.047, X = Math.cos(a) * .72, Z = .5 + Math.sin(a) * .5; k.pessoa([-1.9 + X, 0, Z], { ...eu(i), esc: 1.3, rot: 0 }); k.pessoa([1.9 + X, 0, Z], { ...eu(i), esc: 1.3, rot: 0 }); k.com('metal', () => k.anel('#5a9ac8', [1.9 + X, .03, Z], .22, .018, [Math.PI / 2, 0, 0])); } },
    },
    {
      trilho: 'O “haver”', quando: 'Verbo sem sujeito', onde: 'Sala com cadeiras', titulo: ['Havia,', 'existiam'], luz: 'tarde', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Havia participantes na sala.” Com sentido de existir, haver não tem sujeito e fica no singular, mesmo com gente até a porta. Troque por existir e tudo muda: “Existiam participantes”. O auxiliar segue a regra: “Deve haver vagas”, “Devem existir vagas”.',
      gancho: 'E os adjetivos, concordam com quem?', camera: { ang: 5, alt: 18, dist: 12.2, alvo: [0, 1, 0] },
      rotulos: [{ t: 'Havia', em: [-1.8, 2.6, -.6], nota: 'Impessoal: “participantes” não é o sujeito dele.' }, { t: 'Existiam', em: [1.8, 2.6, -.6], nota: 'Pessoal: “participantes” é sujeito e leva ao plural.' }],
      cena: k => { frase(k, [['havia', OURO], 'participantes'], [-1.8, 1.75, -.9], { h: .34 }); const x = frase(k, [['existiam', VERM], 'participantes'], [1.8, 1.75, -.9], { h: .34 }); elo(k, [x[1], 2.15, -.8], [x[0], 2.15, -.8], '#e07050', .25); for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) { const X = -2.6 + i * 1.04; k.cadeira([X, 0, .1 + f * .8], Math.PI, 1); if ((i + f * 2) % 5 !== 3) k.pessoa([X, 0, .3 + f * .8], { ...eu(i + f * 6), esc: 1.25, rot: Math.PI }); } },
    },
    {
      trilho: 'Os acompanhantes', quando: 'Concordância nominal', onde: 'Fichário', titulo: ['Estas duas', 'fichas revisadas'], luz: 'dia', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Estas duas fichas revisadas”: todo mundo se ajusta a “fichas”. “Cópias anexas” varia; “em anexo” não. “Obrigada” concorda com quem agradece. “Menos páginas”, sempre “menos”. E em “ela está meio preocupada”, “meio” é advérbio e não se mexe.',
      gancho: 'E o “se”, em que time joga?', camera: { ang: -4, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Fichas', em: [.6, 2.95, -.1], nota: 'O nome dita feminino e plural aos acompanhantes.' }, { t: 'Meio', em: [2.6, 1.95, .6], nota: 'Advérbio: modifica “preocupada” e fica parado.' }],
      cena: k => { const x = frase(k, [['estas', VERDE], ['duas', OURO], ['fichas', VERM], ['revisadas', AZUL]], [0, 1.6, -.4], { h: .4 }); for (const i of [0, 1, 3]) elo(k, [x[2], 2.08, -.3], [x[i], 2.08, -.3], ['#3fa08a', '#e0a840', '', '#5a9ac8'][i], i === 0 ? .5 : .28); k.mesa([-.3, 0, .5], 1.9, .8, { h: .5, papeis: 0 }); for (let i = 0; i < 2; i++) { k.bloco('#fff4d0', [-.65 + i * .75, .52, .55], [.6, .02, .42]); for (let j = 0; j < 4; j++) k.bloco(j ? '#8ab0c8' : VERM, [-.65 + i * .75, .542, .42 + j * .08], [.5, .003, .012]); } k.pessoa([-.3, 0, -.02], { ...eu(1), rot: 0 }); k.pessoa([2.5, 0, .6], { ...eu(4), rot: -1 }); k.com('madeira', () => { k.bloco('#8a5f3c', [-2.7, 0, 0], [1, 1.2, .6]); for (let i = 0; i < 6; i++) k.bloco('#a87a50', [-2.93 + (i % 2) * .46, .1 + Math.floor(i / 2) * .37, .31], [.4, .3, .03]); }); k.com('metal', () => { for (let i = 0; i < 6; i++) k.esfera('#d0a848', [-2.93 + (i % 2) * .46, .25 + Math.floor(i / 2) * .37, .34], .03, [1, 1, 1], 2); }); },
    },
    {
      trilho: 'O “se”', quando: 'Aluga-se ou alugam-se', onde: 'Rua do comércio', titulo: ['Alugam-se salas,', 'precisa-se de salas'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Alugam-se salas”: salas são alugadas, então o plural é delas. “Precisa-se de salas”: não dá para dizer “salas são precisadas”; há preposição, e o verbo fica no singular. O teste é a paráfrase passiva: se ela mantém a estrutura, o nome é sujeito e manda.',
      gancho: '', camera: { ang: 4, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Passa no teste', em: [-1.8, 2.55, .2], nota: '“Salas são alugadas”: sujeito paciente, verbo no plural.' }, { t: 'Não passa', em: [1.8, 2.55, .2], nota: '“De salas” é complemento preposicionado: singular.' }],
      cena: k => { k.predio([-1.8, 0, -1.2], 2.6, { w: 2.2, d: .9, cor: '#e0c8a0' }); k.predio([1.8, 0, -1.2], 2.6, { w: 2.2, d: .9, cor: '#c8d0c8' }); k.placa('Alugam-se\nsalas', [-1.8, .95, .1], { w: 1.7, h: .85, fundo: '#fff8e4', tinta: VERM, pes: true }); k.placa('Precisa-se\nde salas', [1.8, .95, .1], { w: 1.7, h: .85, fundo: '#fff8e4', tinta: AZUL, pes: true }); k.pessoa([-.5, 0, .7], { ...eu(1), rot: -2.3, mao: 'mala' }); k.pessoa([.4, 0, .8], { ...eu(0), rot: 2.3 }); k.pessoa([-3, 0, .6], { ...eu(3), rot: 2, braco: 'alto' }); k.poste([3.2, 0, .2], 2.3); },
    },
  ],
};

export const implicitos: Narrativa = {
  id: 'summary-gramatica-significados-implicitos', nome: 'Significados Implícitos', materia: 'gramatica',
  fecho: 'Pressuposto mora numa palavra. Subentendido mora na situação. Mostre o endereço.',
  atos: [
    {
      trilho: 'A oficina', quando: 'Voltou a abrir', onde: 'Rua num sábado', titulo: ['Voltou a abrir', 'aos sábados'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao', 'maquinas'],
      texto: '“A oficina voltou a abrir aos sábados.” A frase conta a retomada e deixa como fundo que ela já abria antes. Quem aciona isso é “voltou a”. É o pressuposto. Outras pistas: “continuar”, “parar de”, “de novo”, sempre lidas no contexto.',
      gancho: 'E se eu negar a frase?', camera: { ang: -5, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O dito', em: [1.2, 2.75, -.4], nota: 'A oficina abre de novo aos sábados. Está na frase.' }, { t: 'O fundo', em: [-2.4, 2.4, .3], nota: 'Ela já abria antes: ninguém disse, a expressão trouxe.' }],
      cena: k => { k.com('tijolo', () => { k.bloco('#c87a58', [1.2, 0, -1.1], [3.4, 2, .5]); }); k.placa('OFICINA', [1.2, 1.62, -.82], { w: 2, h: .34, fundo: AZUL, tinta: '#fffaf0' }); k.com('metal', () => { k.bloco('#2a2a2c', [1.2, 0, -.84], [2, 1.4, .04]); for (let i = 0; i < 3; i++) k.bloco('#9aa4aa', [1.2, 1.38 - i * .08, -.8], [2, .07, .05]); }); k.em([1.3, 0, -.1], () => k.carro('#c9a03a', .95), .1); k.pessoa([.1, 0, .3], { ...eu(0), cor: '#3f6c94', mao: 'martelo', rot: 1 }); k.pessoa([2.7, 0, .5], { ...eu(3), rot: -1.2 }); tela(k, [-2.4, .75, -.2], 1.6, 1.15, q => { q.bloco('#d8c8a0', [0, 0, 0], [1.6, 1.15, .006]); q.bloco('#a88a68', [0, .2, .01], [1.2, .65, .01]); q.bloco('#5a4a38', [0, .2, .02], [.75, .45, .01]); q.bloco('#7a6248', [0, .72, .02], [.7, .12, .01]); }); k.com('madeira', () => { for (const s of [-1, 1]) k.viga('#5a3a26', [-2.4 + s * .6, 0, -.2], [-2.4 + s * .6, .75, -.2], .035); }); },
    },
    {
      trilho: 'A negação', quando: 'O teste', onde: 'Dois cartazes', titulo: ['“Não voltou”', 'e o fundo ficou'], luz: 'inverno', chao: 'cidade', fundo: 'bairro', som: ['vento'],
      texto: '“A oficina não voltou a abrir aos sábados.” Caiu a retomada. Mas continua valendo que ela abria antes! Esse é o teste da negação: o que sobrevive costuma ser pressuposto. É tendência, não lei: “Ela não parou de reclamar, porque nunca reclamou” contesta o fundo.',
      gancho: 'E o que nem a palavra diz?', camera: { ang: 5, alt: 16, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Negado', em: [.9, 2.6, -.3], nota: 'O “não” derruba o conteúdo afirmado. A porta fechou.' }, { t: 'De pé', em: [-1.9, 1.75, .3], nota: 'A abertura antiga resiste: é o alicerce da frase.' }],
      cena: k => { k.com('tijolo', () => k.bloco('#a88a78', [.9, 0, -1.1], [3.4, 2, .5])); k.placa('OFICINA', [.9, 1.62, -.82], { w: 2, h: .34, fundo: '#5a646c', tinta: '#e8e4d8' }); k.com('metal', () => { for (let i = 0; i < 17; i++) k.bloco(i % 2 ? '#8a949a' : '#9aa4aa', [.9, i * .082, -.82], [2, .08, .05]); k.bloco('#d0a848', [.9, .1, -.76], [.16, .18, .06]); }); k.com('pedra', () => { k.bloco('#c8b890', [-1.9, 0, .3], [2, .45, .8]); }); k.placa('abria antes', [-1.9, .08, .72], { w: 1.5, h: .3, fundo: '#c8b890', tinta: '#4a3820' }); k.pessoa([-1.9, .45, .3], { ...eu(1), rot: .5 }); k.pessoa([2.4, 0, .5], { ...eu(0), mao: 'mala', rot: -2.4 }); const x = frase(k, [['não', VERM]], [.9, .75, .1], { h: .4 }); k.luzinha('#e05040', [x[0], 1.25, .1], .05); k.cair('papel', 8, 3); },
    },
    {
      trilho: 'A janela', quando: 'Subentendido', onde: 'Sala fria', titulo: ['“Está', 'frio aqui”'], luz: 'inverno', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Está frio aqui”, diz alguém diante da janela aberta. Pode ser um pedido para fechar. Pode ser só um comentário. Quem falou ainda consegue recuar: “não estou pedindo nada”. Isso é subentendido: nasce da situação e pode ser cancelado sem negar a frase.',
      gancho: 'E quando a pergunta já vem carregada?', camera: { ang: -4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A pista', em: [1.6, 2.5, -.6], nota: 'A janela aberta torna o pedido plausível.' }, { t: 'A fala', em: [-1.6, 2.65, .4], nota: 'Ao pé da letra, só informa a temperatura da sala.' }],
      cena: k => { k.com('reboco', () => k.bloco('#c8d4d8', [1.6, 0, -.9], [2.6, 2.5, .1])); k.bloco('#9ab8c8', [1.6, .8, -.84], [1.1, 1.2, .03]); k.com('madeira', () => { for (const s of [-1, 1]) k.em([1.6 + s * .55, .8, -.82], () => { k.bloco('#f0ece0', [s * .27, 0, 0], [.55, .06, .04]); k.bloco('#f0ece0', [s * .27, 1.14, 0], [.55, .06, .04]); k.bloco('#f0ece0', [s * .52, 0, 0], [.06, 1.2, .04]); }, s * -1); }); k.com('pano', () => { for (const s of [-1, 1]) k.chapa('#e8d8d0', [[0, 0], [s * .4, .05], [s * .28, 1.3], [0, 1.3]], [1.6 + s * .45, .75, -.7], 0, .03); }); for (let i = 0; i < 12; i++) k.vivo(() => k.viga('#e8f4f8', [0, 0, 0], [-.3, 0, 0], .009, 6), (g, t) => { const f = (t * .35 + i / 12) % 1; g.position.set(1.5 - f * 3.2, .9 + (i % 5) * .22 + Math.sin(f * 7 + i) * .08, -.6 + f * 1.1); }); k.pessoa([-1.8, 0, .4], { ...eu(0), chapeu: 'lenco', rot: .8, esc: 1.7 }); balao(k, 'Está frio aqui', [-1.5, 1.65, .4]); k.pessoa([.3, 0, .7], { ...eu(1), rot: -1.2 }); },
    },
    {
      trilho: 'A pergunta', quando: 'Uso argumentativo', onde: 'Coletiva', titulo: ['“Quando deixará', 'de esconder?”'], luz: 'noite', chao: 'palco', fundo: 'moderno', som: ['multidao'],
      texto: '“Quando a empresa deixará de esconder os dados?” A pergunta já dá como certo que ela esconde. Responder só com uma data é aceitar o pacote. Dá para contestar a premissa: “A empresa não esconde os dados”. Perceber o encaixe é metade da defesa, e da questão.',
      gancho: 'E a propaganda, insinua como?', camera: { ang: 4, alt: 16, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'A armadilha', em: [-1.6, 2.7, .5], nota: '“Deixará de” pressupõe a ocultação em curso.' }, { t: 'A resposta', em: [1.7, 2.35, -.3], nota: 'Contestar a premissa vem antes de dar qualquer data.' }],
      cena: k => { k.palanque([1.7, 0, -.4], 1.5); k.pessoa([1.7, .4, -.45], { ...eu(1), cor: '#2f3440', saia: '#2f3440', braco: 'alto', rot: -.4 }); for (let i = 0; i < 5; i++) k.pessoa([-2.8 + i * .75, 0, .5 + (i % 2) * .4], { ...eu(i), esc: 1.35, braco: i === 1 ? 'alto' : undefined, mao: i % 2 ? undefined : 'livro', rot: 1.9 }); balao(k, 'Quando deixará\nde esconder?', [-1.7, 1.65, .5]); k.com('metal', () => { k.bloco('#5a646c', [2.9, 0, .1], [.6, .75, .5]); for (let i = 0; i < 3; i++) k.bloco('#7a868e', [2.9, .06 + i * .23, .36], [.5, .19, .03]); }); k.com('metal', () => { for (const x of [.4, .95]) { k.viga('#2a2e34', [x, 0, .1], [x, .85, 0], .02); k.esfera('#17181c', [x, .9, -.01], .05, [1, 1.3, 1], 2); } }); k.foco = { em: [1.4, 2.6, 1.1], forca: 14, cor: '#f4ecd8' }; },
    },
    {
      trilho: 'O anúncio', quando: 'Explícito, marca, efeito', onde: 'Avenida', titulo: ['“Nossa entrega', 'chega na hora”'], luz: 'dia', chao: 'cidade', fundo: 'metropole', som: ['multidao'],
      texto: '“Nossa entrega chega na hora.” Numa propaganda comparativa, pode sugerir que a do concorrente atrasa. Mas isso depende das imagens e do contexto; a frase isolada não impõe. Na resposta, escreva três coisas: o que está dito, a marca ou a pista, o que se infere.',
      gancho: '', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'O dito', em: [-.8, 3.05, -.7], nota: 'Fala só da própria entrega, e é tudo o que afirma.' }, { t: 'A pista', em: [2.4, 1.9, .5], nota: 'A van parada do outro lado é que sugere a comparação.' }],
      cena: k => { k.com('metal', () => { for (const s of [-1, 1]) k.viga('#4a5056', [-.8 + s * 1.2, 0, -.8], [-.8 + s * 1.2, 2.6, -.8], .05); }); k.placa('Nossa entrega\nchega na hora', [-.8, 1.5, -.74], { w: 3, h: 1.1, fundo: VERM, tinta: '#fffaf0' }); k.vivo(() => { k.com('metal', () => k.bloco('#e8e4d8', [0, .16, 0], [1.3, .7, .6])); k.com('metal', () => k.bloco('#e8e4d8', [.82, .16, 0], [.4, .42, .58])); k.bloco('#bfe0ea', [.74, .58, 0], [.2, .24, .54]); k.bloco('#e8e4d8', [.72, .82, 0], [.18, .04, .58]); k.bloco(VERM, [0, .4, .305], [1.3, .12, .012]); for (const a of [-.4, .75]) for (const s of [-1, 1]) k.cilindro('#1c1c1e', [a, .05, s * .27], .14, .1, .14, 24, [Math.PI / 2, 0, 0]); }, (g, t) => { g.position.set(-2.9 + ((t * .12 + .35) % 1) * 3.2, 0, .5); }); k.com('metal', () => k.bloco('#8a949a', [2.5, .16, .5], [1.2, .7, .6])); k.com('metal', () => k.em([3.15, .75, .5], () => k.bloco('#7a848a', [0, 0, 0], [.5, .04, .56], [0, 0, 1]))); for (const a of [2.1, 2.9]) k.cilindro('#1c1c1e', [a, .05, .77], .14, .1, .14, 24, [Math.PI / 2, 0, 0]); k.fumaca([3.1, .8, .5], '#8a8a88', .25); k.pessoa([1.5, 0, .9], { ...eu(0), rot: 2 }); k.pessoa([.6, 0, -.3], { ...eu(1), braco: 'alto', rot: -1 }); },
    },
  ],
};

export const discursos: Narrativa = {
  id: 'summary-gramatica-tipos-de-discurso', nome: 'Tipos de Discurso', materia: 'gramatica',
  fecho: 'Pergunte de quem é a voz e o que provou isso. Sem prova no texto, não é indireto livre.',
  atos: [
    {
      trilho: 'A fala', quando: 'Discurso direto', onde: 'Janela para a rua', titulo: ['“O ônibus', 'já passou!”'], luz: 'dia', chao: 'cidade', fundo: 'bairro', som: ['multidao'],
      texto: 'Lia abriu a janela e disse: “O ônibus já passou!”. As aspas separam a voz dela da voz de quem narra. O “já” pertence ao momento da fala, e a exclamação vem inteira. É o discurso direto: dá presença. Mas presença não garante que a citação seja fiel aos fatos.',
      gancho: 'E se quem conta absorver a fala?', camera: { ang: -5, alt: 15, dist: 12, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Lia', em: [-1.6, 2.95, .1], nota: 'A voz da personagem, com as palavras e o tom dela.' }, { t: 'O fato', em: [2.4, 1.75, .8], nota: 'O ônibus se afasta: é o momento a que o “já” se refere.' }],
      cena: k => { k.casa([-2, 0, -.9], { esc: 2 }); k.pessoa([-1.1, 0, .3], { ...eu(1), braco: 'alto', rot: .9 }); balao(k, 'O ônibus já passou!', [-1, 1.75, .3]); k.com('pedra', () => k.bloco('#4a4a4e', [0, 0, 1], [8, .02, 1])); for (let i = 0; i < 8; i++) k.bloco('#e8d9a0', [-3.5 + i, .022, 1], [.5, .006, .05]); k.vivo(() => onibus(k, VERDE, .85), (g, t) => { g.position.set(1.9 + ((t * .1) % 1) * 1.6, .03, .85); }); k.pessoa([.3, 0, .2], { ...eu(0), mao: 'mala', rot: 1.4 }); k.poste([1.2, 0, -.2], 2.2); },
    },
    {
      trilho: 'O relato', quando: 'Discurso indireto', onde: 'Conversa na sala', titulo: ['Lia disse', 'que chegaria cedo'], luz: 'tarde', chao: 'palco', fundo: 'gabinete', som: ['vento'],
      texto: '“Lia disse que chegaria cedo.” Agora quem fala é o narrador, e o recado dela entra encaixado depois do “que”. Pergunta vira “perguntou se a loja abria”. As aspas somem e o conteúdo fica, sob a responsabilidade de quem relata.',
      gancho: 'E o “aqui”, e o “amanhã”?', camera: { ang: 4, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'O narrador', em: [-1.6, 2.8, .4], nota: 'Uma só voz conta e carrega a fala da outra pessoa.' }, { t: 'O “que”', em: [1.6, 2.5, -.4], nota: 'A dobradiça: encaixa o que foi dito na oração.' }],
      cena: k => { k.pessoa([-1.7, 0, .4], { ...eu(0), sentada: true, braco: 'alto', rot: .8 }); balao(k, 'Lia disse que\nchegaria cedo', [-1.4, 1.65, .4]); k.pessoa([-.2, 0, .5], { ...eu(3), sentada: true, rot: -.8 }); frase(k, [['disse', AZUL], ['que', OURO], ['chegaria', VERM]], [1.7, 1.55, -.6], { h: .34 }); k.mesa([1.7, 0, .4], 1.1, .6, { h: .45, papeis: 1 }); k.velas(1, [2, .47, .4], .05); k.relogio([2.9, 2, -1.2], .33, 5); },
    },
    {
      trilho: 'Os ponteiros', quando: 'Eu, aqui, amanhã', onde: 'Dois dias, dois lugares', titulo: ['Aqui vira ali,', 'amanhã muda'], luz: 'dia', chao: 'palco', fundo: 'moderno', som: ['vento'],
      texto: '“Eu volto aqui amanhã.” Contado no dia seguinte e de outro lugar: “Ela disse que voltaria ali no dia seguinte”. “Eu”, “aqui” e “amanhã” dependem de quem fala, de onde e de quando. Não é tabela cega: se o lugar é o mesmo, “aqui” pode ficar.',
      gancho: 'E quando as vozes se misturam?', camera: { ang: 0, alt: 17, dist: 12.4, alvo: [0, 1.2, 0] },
      rotulos: [{ t: 'A fala', em: [-1.9, 2.95, -.2], nota: 'Ponto de vista de Lia, no lugar e no dia dela.' }, { t: 'O relato', em: [1.9, 2.95, -.2], nota: 'Outro dia, outro lugar: as referências se realinham.' }],
      cena: k => { const L = [['eu', 'aqui', 'amanhã'], ['ela', 'ali', 'dia seguinte']]; for (let j = 0; j < 3; j++) { const a = -1.9, b = 1.9, y = 2.15 - j * .5; k.placa(L[0][j], [a, y, -.7], { w: 1.3, h: .38, fundo: [VERM, VERDE, AZUL][j], tinta: '#fffaf0' }); k.placa(L[1][j], [b, y, -.7], { w: 1.6, h: .38, fundo: [VERM, VERDE, AZUL][j], tinta: '#fffaf0' }); elo(k, [a + .72, y + .19, -.65], [b - .88, y + .19, -.65], ['#e07050', '#3fa08a', '#5a9ac8'][j], .1); } k.pessoa([-1.9, 0, .5], { ...eu(1), rot: .5 }); k.pessoa([1.9, 0, .5], { ...eu(0), mao: 'livro', rot: -.5 }); k.com('madeira', () => k.bloco('#c8a878', [0, 0, .3], [.04, .5, 1.6])); },
    },
    {
      trilho: 'A mistura', quando: 'Indireto livre', onde: 'Ponto vazio, sol forte', titulo: ['Que azar!', 'Uma hora de calor'], luz: 'tarde', chao: 'cidade', fundo: 'bairro', som: ['vento'],
      texto: '“Lia conferiu o relógio. O ônibus tinha partido. Que azar! Teria de esperar uma hora naquele calor.” Não há aspas nem “ela pensou que”. A terceira pessoa continua, mas a irritação é de Lia. Narrador e personagem falam pela mesma boca: indireto livre.',
      gancho: 'Uma exclamação já prova?', camera: { ang: -5, alt: 15, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'De quem é?', em: [-.3, 2.95, .3], nota: '“Que azar!”: a emoção é dela, sem marca de citação.' }, { t: 'O narrador', em: [2.4, 1.95, .5], nota: 'Segue em terceira pessoa: “Lia conferiu”.' }],
      cena: k => { k.com('metal', () => { for (const x of [-1.6, .5]) k.viga('#5a6670', [x, 0, -.5], [x, 1.55, -.5], .035); k.bloco('#4a7a9a', [-.55, 1.55, -.3], [2.4, .06, .8]); }); k.pessoa([-.5, 0, .3], { ...eu(1), rot: .2, esc: 1.7 }); balao(k, 'Que azar!', [-.2, 1.8, .4], { pensa: true, fundo: '#fff0d8', tinta: VERM }); k.pessoa([2.4, 0, .5], { ...eu(6), mao: 'livro', rot: -1.2 }); elo(k, [2.2, 1.15, .5], [.5, 1.9, .4], '#e0a030', .25); k.com('pedra', () => k.bloco('#4a4a4e', [0, 0, 1.1], [8, .02, .8])); k.relogio([-1.3, 1.25, -.42], .17, 2); k.poste([3.3, 0, -.4], 2.2); },
    },
    {
      trilho: 'A prova', quando: 'Três versões', onde: 'Mesa de comparação', titulo: ['Indireto, direto', 'ou livre?'], luz: 'noite', chao: 'palco', fundo: 'gabinete', som: ['grilos'],
      texto: '“Lia pensou que teria de esperar”: indireto, o pensamento vem subordinado. “Lia pensou: ‘Terei de esperar’”: direto. Exclamação solta não prova indireto livre, porque o narrador também comenta. Junte as pistas: quem sente, o que a frase avalia, onde a perspectiva passa.',
      gancho: '', camera: { ang: 4, alt: 17, dist: 11.8, alvo: [0, 1.1, 0] },
      rotulos: [{ t: 'Indireto', em: [-2.1, 2.4, -.3], nota: 'Tem conectivo: o “que” subordina o pensamento.' }, { t: 'Direto', em: [0, 2.4, -.3], nota: 'Tem delimitação: dois-pontos e aspas isolam a voz.' }, { t: 'Livre', em: [2.1, 2.4, -.3], nota: 'Não tem nenhum dos dois; a emoção denuncia a personagem.' }],
      cena: k => { (['teria de\nesperar', '“Terei de\nesperar”', 'Que azar!\nEsperar…'] as const).forEach((t, i) => k.placa(t, [-2.1 + i * 2.1, 1.15, -.6], { w: 1.7, h: .85, fundo: ['#e4ecf4', '#fff4dc', '#f8e4dc'][i], tinta: [AZUL, OURO, VERM][i], pes: true })); k.mesa([0, 0, .5], 2.4, .8, { h: .5, papeis: 3 }); k.pessoa([0, 0, 0], { ...eu(1), rot: 0 }); k.velas(2, [.85, .52, .4], .08); k.pessoa([-2.3, 0, .6], { ...eu(0), rot: 2.4 }); k.pessoa([2.3, 0, .6], { ...eu(3), mao: 'livro', rot: -2.4 }); k.foco = { em: [0, 2.4, 1.4], forca: 15, cor: '#ffd8a8' }; },
    },
  ],
};
