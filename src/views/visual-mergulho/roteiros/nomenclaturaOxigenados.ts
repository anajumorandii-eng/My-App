import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { mol, numera, realca } from '../pecasOrganica';

const { sin } = Math, VERM = '#ff6a5a', AZUL = '#5a9aff';

/** Dois carbonos (três na cetona) e quatro finais. */
const finais: Lugar = v => {
  const po = poeira(v, 140, '#ffe8d0', .02), L = [['etanol', 4.75, .08, [2, 8], 'etan', 'ol', .85], ['etanal', 7.2, .02, [1, 2, 6], 'etan', 'al', .85], ['propanona', 4.75, -1.85, [1, 3], 'propan', 'ona', .72], ['acido-acetico', 7.2, -1.85, [1, 2, 3, 7], 'ácido etan', 'oico', .72]] as const;
  const M = L.map(([m, x, y, l, a, b, k]) => { const q = mol(v, m, { em: [x, y, 0], escala: k }), w = a.length * .075, z = b.length * .075; realca(v, m, l, VERM, q.G); letreiros(v, [[a, x - z, y - .86, .3]], .27, '#ffffff', {}, 6); letreiros(v, [[b, x + w, y - .86, .3]], .27, '#ff8a7a', {}, 6); v.ponto(m, () => q.meio(l, .3)); return q; }); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i * 1.3); }); };
};

/** Carbonila na ponta e no meio, com o removedor de esmalte de exemplo. */
const ponta: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a2c48', '#1e0c18'); const po = poeira(v, 120, '#ffdcf0', .018), E = v.grupoVazio({ em: [4.1, 0, .3] }); criatura(v, 'esmalte', 2.5, { pai: E }, { contorno: .5, borda: '#ffffff', lustro: 1.3 }); encosta(E, Y - .02); const A = mol(v, 'propanal', { em: [6.5, -.3, 0], escala: .84 }), B = mol(v, 'propanona', { em: [6.5, -2.0, 0], escala: .84 }); realca(v, 'propanal', [2, 3, 9], VERM, A.G); realca(v, 'propanona', [1, 3], VERM, B.G);
  v.ponto('a', () => A.meio([2, 3], .35)); v.ponto('b', () => B.onde(3, .15)); v.ponto('e', () => v3(4.1, Y + .8, .8)); return t => { po(t); [A, B].forEach((q, i) => { q.G.rotation.y = .4 * sin(t * .4 + i); }); };
};

/** O éster que cheira a banana. */
const banana: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#5a4a1c', '#1e1808'); const po = poeira(v, 120, '#fff4c0', .018), B = v.grupoVazio({ em: [5.9, 0, .2], gira: [0, .35, 0] }); criatura(v, 'banana', 2.7, { pai: B }, { contorno: .4, borda: '#fff6b0', lustro: .7 }); encosta(B, Y - .02); const M = mol(v, 'acetato-de-isoamila', { em: [5.95, -.7, 0], escala: 1.0 }); realca(v, 'acetato-de-isoamila', [1, 2, 3], VERM, M.G);
  v.ponto('e', () => M.meio([1, 2, 3], .45)); v.ponto('c', () => M.onde(6, .3)); v.ponto('b', () => v3(5.2, Y + .55, .9)); return t => { po(t); M.G.rotation.x = .5 * sin(t * .35); M.G.position.y = -.7 + .05 * sin(t * .9); };
};

/** Um, dois ou três grupos no nitrogênio. */
const aminas: Lugar = v => {
  const Y = -2.9, L = [['metilamina', 4.15, 1, 'primária'], ['dimetilamina', 5.95, 1, 'secundária'], ['trimetilamina', 7.8, 1, 'terciária']] as const; chao(v, Y, '#2a4a68', '#0e1a28'); const po = poeira(v, 120, '#d8ecff', .018), M = L.map(([m, x, n]) => { const q = mol(v, m, { em: [x, -.4, 0], escala: .66 }); realca(v, m, [n], AZUL, q.G, 1.5); v.ponto(m, () => q.onde(n, .4)); return q; }); letreiros(v, L.map(([, x, , s]) => [s, x, -1.35, .3] as const), .28, '#ffffff', {}, 5);
  const P = v.grupoVazio({ em: [6, 0, .2], gira: [0, -.3, 0] }); criatura(v, 'pargo', 2.9, { pai: P }, { contorno: .5, borda: '#e0f4ff', lustro: 1 }); encosta(P, Y); return t => { po(t); M.forEach((q, i) => { q.G.rotation.y = .5 * sin(t * .4 + i); }); };
};

/** Paracetamol: amida de um lado, fenol do outro. */
const remedio: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#34506a', '#101c28'); const po = poeira(v, 120, '#e4f2ff', .018), C = v.grupoVazio({ em: [5.0, 0, .3], gira: [Math.PI - 1.0, .3, 0] }), C2 = v.grupoVazio({ em: [6.6, 0, -.1], gira: [-1.35, 0, .6] }); for (const g of [C, C2]) { criatura(v, 'comprimido', 1.7, { pai: g }, { contorno: .4, borda: '#ffffff', lustro: .6 }); encosta(g, Y - .02); }
  const M = mol(v, 'paracetamol', { em: [5.95, -.75, 0], escala: .98 }); realca(v, 'paracetamol', [1, 2, 3, 14], AZUL, M.G); realca(v, 'paracetamol', [8, 17], VERM, M.G); v.ponto('a', () => M.meio([1, 2, 3], .5)); v.ponto('f', () => M.onde(8, .4)); v.ponto('c', () => v3(5, Y + .35, .8)); return t => { po(t); M.G.rotation.x = .45 * sin(t * .35); };
};

/** Quando há duas funções, uma vira sufixo e a outra, prefixo. */
const prioridade: Lugar = v => {
  const Y = -2.95; chao(v, Y, '#2e5038', '#0f2014'); const po = poeira(v, 120, '#e0ffdc', .018), M = mol(v, 'lactico-r', { em: [5.95, -.75, 0], escala: 1.15 }); realca(v, 'lactico-r', [3, 4, 5, 11], VERM, M.G); realca(v, 'lactico-r', [2, 10], '#ffd24a', M.G); numera(v, M, [['3', 0, 0, 0], ['2', 1, 0, 0], ['1', 3, 0, 0]], .36, '#ffffff');
  letreiros(v, [['ácido', 4.35, -2.35, .3]], .38, '#ff8a7a', {}, 3); letreiros(v, [['2-hidroxi', 5.55, -2.35, .3]], .38, '#ffd24a', {}, 4); letreiros(v, [['propan', 6.8, -2.35, .3]], .38, '#ffffff', {}, 4); letreiros(v, [['oico', 7.68, -2.35, .3]], .38, '#ff8a7a', {}, 3); v.ponto('c', () => M.onde(4, .35)); v.ponto('h', () => M.onde(2, .35)); return t => { po(t); M.G.rotation.x = .1 * sin(t * .5); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const nomenclaturaOxigenados: Mergulho = {
  id: 'summary-quimica-nomenclatura-de-compostos-organicos-oxigenados-e-nitrogenados', materia: 'quimica', orgaos: ['esmalte', 'banana', 'pargo', 'comprimido'], nome: 'O final do nome entrega a função',
  atos: [
    { trilho: 'Os finais', quando: 'Lendo a última sílaba', onde: 'Em quatro oxigenados', titulo: ['Ol, al, ona, oico:', 'quatro famílias.'], tom: 'torax', lugar: finais, dura: 12,
      texto: 'Olhe o fim do nome. Ol é álcool: OH em carbono saturado. Al é aldeído: a carbonila está na ponta. Ona é cetona: a carbonila está entre carbonos. Ácido e oico andam juntos: carboxila. O começo do nome não muda de regra: et são dois carbonos, prop são três.',
      gancho: 'Aldeído ou cetona?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Álcool', em: 'etanol', d: 4, nota: 'Etanol é o álcool das bebidas e do combustível.' }, { t: 'Aldeído', em: 'etanal', d: 4, nota: 'Etanal: é nele que o fígado transforma o etanol.' }, { t: 'Cetona', em: 'propanona', d: 4, nota: 'Propanona: no comércio, chama-se acetona.' }, { t: 'Ácido', em: 'acido-acetico', d: 4, nota: 'Ácido etanoico, ou acético: o do vinagre.' }] },
    { trilho: 'Ponta ou meio', quando: 'Ao tirar o esmalte', onde: 'Em dois C₃H₆O', titulo: ['O mesmo grupo.', 'O lugar decide.'], tom: 'nucleo', lugar: ponta, dura: 12,
      texto: 'As duas moléculas têm C=O e três carbonos. No propanal, a carbonila está na ponta e carrega um H. Na propanona, está no meio, com um carbono de cada lado. Por isso não existe etanona: com dois carbonos, a carbonila só cabe na ponta.',
      gancho: 'E quando o oxigênio liga duas partes?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Na ponta: aldeído', em: 'a', d: 4, nota: 'É sempre o carbono 1, e nem se escreve o número.' }, { t: 'No meio: cetona', em: 'b', d: 4, nota: 'A partir de cinco carbonos, o número é obrigatório.' }, { t: 'Esmalte', em: 'e', d: 4, nota: 'A propanona dissolve o esmalte, por isso é removedor.' }],
      previsao: { pergunta: 'Qual é a cetona de menor cadeia?', opcoes: ['Etanona', 'Propanona'], certa: 1, porque: 'Cetona precisa de um carbono de cada lado: no mínimo, três.' } },
    { trilho: 'Ésteres', quando: 'Sentindo o cheiro', onde: 'Sobre uma banana', titulo: ['Cheiro de banana', 'tem nome e sobrenome.'], tom: 'seiva', lugar: banana, dura: 12,
      texto: 'O éster nasce de um ácido e um álcool, e o nome conta os dois. O pedaço com C=O dá o ato: etanoato. O outro, preso ao oxigênio, dá o ila: de 3-metilbutila. É o principal cheiro da banana. No éter também há um O entre carbonos, mas sem a carbonila.',
      gancho: 'E as que têm nitrogênio?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Grupo éster', em: 'e', d: 4, nota: 'C=O com outro O no mesmo carbono, e carbono depois.' }, { t: 'Lado do álcool', em: 'c', d: 4, nota: 'Vem do 3-metilbutan-1-ol, um álcool de cinco carbonos.' }, { t: 'Banana', em: 'b', d: 4, nota: 'O aroma real mistura este éster com vários outros.' }] },
    { trilho: 'Aminas', quando: 'Na banca do peixe', onde: 'Em três aminas', titulo: ['Um, dois ou três', 'no lugar do H.'], tom: 'agua', lugar: aminas, dura: 12,
      texto: 'Troque um H da amônia por carbono: amina primária. Troque dois: secundária. Troque os três: terciária. Conte os carbonos ligados ao nitrogênio, e não os da cadeia. A trimetilamina se forma no peixe que envelhece, e o limão, ácido, a neutraliza.',
      gancho: 'E com uma carbonila ao lado do N?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Metilamina', em: 'metilamina', d: 4, nota: 'Um carbono no nitrogênio, e ainda restam dois H.' }, { t: 'Dimetilamina', em: 'dimetilamina', d: 4, nota: 'Dois carbonos no nitrogênio, e resta um H.' }, { t: 'Trimetilamina', em: 'trimetilamina', d: 4, nota: 'Três carbonos: não sobra H no nitrogênio.' }] },
    { trilho: 'Amidas', quando: 'Na hora do remédio', onde: 'No paracetamol', titulo: ['N ao lado do C=O:', 'já não é amina.'], tom: 'bancada', lugar: remedio, dura: 12,
      texto: 'No paracetamol, o nitrogênio está preso a uma carbonila: isso é uma amida, e não uma amina. Do outro lado, o OH está direto no anel: é um fenol, e não um álcool. Na nitrila, o nitrogênio faz uma tripla com o carbono. Olhe sempre o vizinho antes de dar o nome.',
      gancho: 'E se a molécula tiver duas funções?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Amida', em: 'a', d: 4, nota: 'C=O com N no mesmo carbono. É também o elo das proteínas.' }, { t: 'Fenol', em: 'f', d: 4, nota: 'OH em carbono de anel aromático: mais ácido que álcool.' }, { t: 'Comprimido', em: 'c', d: 4, nota: 'Contém também amido e outros componentes sem ação.' }],
      previsao: { pergunta: 'CH₃–CO–NH₂ é uma…', opcoes: ['amina', 'amida'], certa: 1, porque: 'O nitrogênio está ligado ao carbono da carbonila: etanamida.' } },
    { trilho: 'Prioridade', quando: 'Com duas funções', onde: 'No ácido lático', titulo: ['Uma manda no final.', 'A outra vira prefixo.'], tom: 'linfa', lugar: prioridade, dura: 12,
      texto: 'O ácido lático tem carboxila e hidroxila. A carboxila tem prioridade: fica com o carbono 1 e com o final oico. O OH vira só um prefixo, hidroxi, com seu número. A fila é: ácido, amida, nitrila, aldeído, cetona, álcool, amina. Um nome, um único sufixo de função.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Manda no nome', em: 'c', d: 4, nota: 'O carbono da carboxila é sempre o número 1.' }, { t: 'Vira hidroxi', em: 'h', d: 4, nota: 'Se fosse uma amina no lugar, o prefixo seria amino.' }] },
  ],
  fecho: 'O final diz a função, o vizinho confirma, e a prioridade escolhe quem fica no fim do nome.',
};
