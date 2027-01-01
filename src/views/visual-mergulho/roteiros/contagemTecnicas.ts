import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { TA, TB, TC, poligono, polar, varetas, type P2 } from '../pecasPlana';

const { sin, cos, PI, floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
/** Todos os caminhos de 3 passos à direita e 3 para cima: as posições dos passos à direita. */
const ROTAS = Array.from({ length: 64 }, (_, i) => Array.from({ length: 6 }, (_, b) => (i >> b) & 1)).filter(r => r.reduce((a, b) => a + b, 0) === 3);

const quarteirao: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), e = .68, x0 = 4.75, y0 = -2.4, G = varetas(v, 8, '#ffffff', .016), R = varetas(v, 6, TA, .045), P = pontos(v, 2, TC, .14), n = placar(v, ROTAS.map((_, i) => `caminho ${i + 1} de 20`), .34, '#ffffff', 9); for (let i = 0; i < 4; i++) { G(i, v3(x0 + i * e, y0, 0), v3(x0 + i * e, y0 + 3 * e, 0)); G(4 + i, v3(x0, y0 + i * e, 0), v3(x0 + 3 * e, y0 + i * e, 0)); } P(0, v3(x0, y0, .06)); P(1, v3(x0 + 3 * e, y0 + 3 * e, .06)); const S = Array.from({ length: 6 }, () => escritos(v, ['D', 'C'], .3, '#ffffff', {}, 1.2)).map((f, i) => (k: number) => { f(0, v3(7.35 + (i % 2) * .35, -.6 - floor(i / 2) * .45, .1), k); f(1, v3(7.35 + (i % 2) * .35, -.6 - floor(i / 2) * .45, .1), 1 - k); }); v.ponto('a', () => v3(x0, y0 + .1, .1)); v.ponto('b', () => v3(x0 + 3 * e, y0 + 3 * e + .05, .1)); v.ponto('l', () => v3(7.52, -.4, .1));
  return t => { po(t); const { i } = passos(t, 30, .7, 20), r = ROTAS[i * 7 % 20]; let x = 0, y = 0; r.forEach((d, k) => { const a = v3(x0 + x * e, y0 + y * e, .04); if (d) x++; else y++; R(k, a, v3(x0 + x * e, y0 + y * e, .04)); S[k](d ? 1 : 0); }); n(i, v3(5.9, -3.0, .6)); };
};
const casos: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), X = [4.45, 5.95, 7.35], V = [[2, 1], [1, 2], [0, 3]], K = [TC, TB], P = K.map(c => pontos(v, 9, c, .16)), F = X.map(() => poligono(v, 4, '#ffffff', { opaco: .1 })), T = placar(v, ['2 médicos e 1 enfermeiro', '1 médico e 2 enfermeiros', '3 enfermeiros, nenhum médico', 'pelo menos 1 médico'], .34, '#ffffff', 12); letreiros(v, [['2 e 1', X[0], -1.85, .1], ['1 e 2', X[1], -1.85, .1], ['0 e 3', X[2], -1.85, .1]], .28, '#ffffff', {}, 3); let q = 0; X.forEach((x, i) => v.ponto('abc'[i], () => v3(x, -.5, .1))); const c = [0, 0]; V.forEach(([m], g) => { for (let j = 0; j < 3; j++) { const k = j < m ? 0 : 1; P[k](c[k]++, v3(X[g] + (j - 1) * .4, -1.1, .1)); } });
  return t => { po(t); q = passos(t, 14, .9, 4).i; F.forEach((f, i) => f(ret(X[i], -1.1, 1.3, .8), i === q || (q === 3 && i < 2))); T(q, v3(5.85, -2.65, .6)); };
};
const mesa: Lugar = v => {
  const y = -2.35; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), g = v.grupoVazio({ em: [5.8, 0, 0] }), D = 4, A = ([['galinha', .95, .9], ['porco', 1.15, 0], ['ovelha', 1.15, 0], ['coelho', 1.0, 0]] as const).map(([n, d], i) => { const a = i * 2 * PI / D + .5, p = v.grupoVazio({ pai: g, em: [1.55 * cos(a), 0, 1.0 * sin(a)] }); criatura(v, n, d, { pai: p }, { contorno: .35, lustro: .3 }); encosta(p, y); return { p, a }; }), M = v.grupoVazio({ em: [5.8, y + .32, 0], escala: [1, 1, .65] }); criatura(v, 'maca', .4, { em: [5.8, y + .6, 0] }, { contorno: .4, lustro: .8 }); poligonoDeitado(v, M); const T = placar(v, ['em fila: 4! = 24', 'girar a roda não muda nada', 'divida pelas 4 voltas: 6'], .35, '#ffffff', 11); v.ponto('f', () => A[0].p.getWorldPosition(v3()).setY(y + 1.05)); v.ponto('o', () => A[2].p.getWorldPosition(v3()).setY(y + 1.15));
  return t => { po(t); const w = t * .18; A.forEach(({ p, a }, i) => { const b = a + w; p.position.x = 1.55 * cos(b); p.position.z = 1.0 * sin(b); p.rotation.y = [.7, .2, .1, .2][i]; }); T(passos(t, 12, .9, 3).i, v3(5.8, y + .22, 2.3)); };
};
const poligonoDeitado = (v: Parameters<Lugar>[0], g: ReturnType<Parameters<Lugar>[0]['grupoVazio']>) => { const t = v.grupoVazio({ pai: g, gira: [-PI / 2, 0, 0] }); const P = poligono(v, 40, '#c98a4a', { opaco: 1, esp: .1, fio: 0 }); P(Array.from({ length: 40 }, (_, i) => polar([0, 0], .85, i / 40 * 2 * PI))); t.add(P.M); };
const caixas: Lugar = v => {
  const y = -2.4; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), R: [number, number, number][] = []; for (let a = 0; a <= 5; a++) for (let b = 0; a + b <= 5; b++) R.push([a, b, 5 - a - b]); const M = Array.from({ length: 5 }, () => { const g = v.grupoVazio({}); criatura(v, 'maca', .46, { pai: g }, { contorno: .4, lustro: .9 }); return g; }), B = varetas(v, 2, TC, .05), T = placar(v, ['5 maçãs e 2 divisórias', '7 lugares: escolha 2 para as divisórias', '7 × 6/2 = 21 divisões'], .34, '#ffffff', 14), X = (i: number) => 3.95 + i * .6; let r = R[8]; v.ponto('b', () => v3(X(r[0]), y + 1.1, .1)); v.ponto('m', () => v3(X(r[0] + r[1] + 1), y + 1.1, .1)); const N = [0, 1, 2].map(i => placar(v, [0, 1, 2, 3, 4, 5].map(k => `${['Ana', 'Bia', 'Caio'][i]}: ${k}`), .28, '#ffffff', 4));
  return t => { po(t); const { i } = passos(t, 21, .9, 21); r = R[i * 8 % 21]; let m = 0; for (let s = 0; s < 7; s++) { if (s === r[0]) B(0, v3(X(s), y, 0), v3(X(s), y + .95, 0)); else if (s === r[0] + r[1] + 1) B(1, v3(X(s), y, 0), v3(X(s), y + .95, 0)); else { M[m].position.set(X(s), y + .22, 0); m++; } } N.forEach((n, k) => n(r[k], v3(4.5 + k * 1.3, y + .2, 1.1))); T(passos(t, 12, .9, 3).i, v3(5.8, -.35, .0)); };
};
const dobro: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), A: P2 = [5.15, -1.15], B: P2 = [6.55, -1.15], r = 1.12, D = pontos(v, 14, '#ffffff', .07), X = pontos(v, 4, TA, .11), T = placar(v, ['12 fazem xadrez, 10 fazem dança', '12 + 10 = 22, mas 4 fazem os dois', '22 − 4 = 18 pessoas'], .33, '#ffffff', 13); [A, B].forEach((c, i) => poligono(v, 64, [TB, TC][i], { opaco: .3, z: -.05 * i })(Array.from({ length: 64 }, (_, k) => polar(c, r, k / 64 * 2 * PI)))); for (let i = 0; i < 8; i++) { const p = polar([A[0] - .38, A[1]], .2 + .36 * (i % 2), i * 2.4); D(i, v3(p[0], p[1], .1)); } for (let i = 0; i < 6; i++) { const p = polar([B[0] + .4, B[1]], .18 + .36 * (i % 2), i * 2.4); D(8 + i, v3(p[0], p[1], .1)); } for (let i = 0; i < 4; i++) X(i, v3(5.85 + (i % 2 ? .12 : -.12), A[1] - .36 + i * .24, .12)); v.ponto('a', () => v3(4.75, -.3, .1)); v.ponto('b', () => v3(7.0, -.3, .1)); v.ponto('x', () => v3(5.85, -.75, .15));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 3); for (let n = 0; n < 4; n++) X(n, v3(5.85 + (n % 2 ? .12 : -.12), A[1] - .36 + n * .24, .12), i === 1 ? 1 + .35 * sin(min(1, u) * PI * 6) ** 2 : 1); T(i, v3(5.85, -2.8, .6)); };
};

export const contagemTecnicas: Mergulho = {
  id: 'summary-matematica-tecnicas-de-contagem', materia: 'matematica', orgaos: ['galinha', 'porco', 'ovelha', 'coelho', 'maca'], nome: 'Trocar a pergunta',
  atos: [
    { trilho: 'O caminho', quando: 'Ao cruzar a cidade', onde: 'Em 3 × 3 quarteirões', titulo: ['Um caminho', 'é uma palavra.'], tom: 'campo', lugar: quarteirao, dura: 15, planos: plano, retrato: .5,
      texto: 'Ir de um canto ao outro, só para a direita ou para cima. Todo caminho tem 6 passos: 3 D e 3 C. Muda só a ordem. Então contar caminhos é contar as palavras com DDDCCC: 6!/(3! × 3!) = 20. Ou escolher em quais 3 dos 6 passos você vai à direita. Duas contas, a mesma resposta.',
      gancho: 'E quando há mais de um tipo?', rotulos: [{ t: 'Saída', em: 'a', d: 4, nota: 'Daqui só valem passos para a direita ou para cima.' }, { t: 'Chegada', em: 'b', d: 4, nota: 'Sempre depois de 3 D e 3 C, em qualquer ordem.' }, { t: 'A palavra', em: 'l', d: 4, nota: 'D é direita e C é cima: lê-se o caminho inteiro.' }] },
    { trilho: 'Os casos', quando: 'Com 4 e 5 pessoas', onde: 'Em equipes de três', titulo: ['Separe em caixas', 'que não se misturam.'], tom: 'ceu', lugar: casos, dura: 14, planos: plano, retrato: .5,
      texto: 'São 4 médicos e 5 enfermeiros, e a equipe tem 3 pessoas, com 1 ou 2 médicos. Separe. Dois médicos e um enfermeiro: 6 × 5 = 30. Um médico e dois enfermeiros: 4 × 10 = 40. Some: 70. Dentro de cada caso, multiplique; entre os casos, some. Nenhuma equipe pode cair em duas caixas.',
      gancho: 'E em volta da mesa?', rotulos: [{ t: 'Caso 1: 30', em: 'a', d: 4, nota: 'Seis duplas de médicos vezes cinco enfermeiros.' }, { t: 'Caso 2: 40', em: 'b', d: 4, nota: 'Quatro médicos vezes dez duplas de enfermeiros.' }, { t: 'Fora: 10', em: 'c', d: 4, nota: 'Sem nenhum médico: não atende ao que foi pedido.' }] },
    { trilho: 'A roda', quando: 'Em volta da mesa', onde: 'No sítio', titulo: ['Gire a roda.', 'É a mesma.'], tom: 'tarde', lugar: mesa, dura: 12, planos: plano, retrato: .5,
      texto: 'Quatro em volta da mesa. Em fila seriam 24 ordens. Mas na roda não há primeiro lugar: se todos andarem uma cadeira, os vizinhos continuam os mesmos. Cada roda foi contada 4 vezes. 24/4 = 6, ou (n − 1)!. Outro jeito de ver: fixe um, e arrume os outros três à volta dele.',
      gancho: 'E repartir coisas iguais?', rotulos: [{ t: 'Fixe um', em: 'f', d: 4, nota: 'Ele vira a referência: o giro deixa de contar.' }, { t: 'Arrume três', em: 'o', d: 4, nota: 'À volta do primeiro, sobram 3! = 6 ordens.' }],
      previsao: { pergunta: '5 amigos em uma mesa redonda. Há…', opcoes: ['120', '24'], certa: 1, porque: '(5 − 1)! = 24. Girar não conta.' } },
    { trilho: 'As divisórias', quando: 'Com maçãs iguais', onde: 'Entre três pessoas', titulo: ['Duas divisórias', 'fazem três partes.'], tom: 'bancada', lugar: caixas, dura: 12, planos: plano, retrato: .5,
      texto: 'Cinco maçãs iguais para Ana, Bia e Caio, e alguém pode ficar sem. Ponha duas divisórias entre as maçãs: o que vem antes é da Ana, no meio é da Bia, depois é do Caio. São 7 lugares, e você escolhe 2 para as divisórias: 7 × 6/2 = 21. Repartir virou escolher. É o mesmo que x + y + z = 5.',
      gancho: 'E se alguém for contado em dobro?', rotulos: [{ t: 'Divisória 1', em: 'b', d: 4, nota: 'Separa as maçãs que são da Ana das que são da Bia.' }, { t: 'Divisória 2', em: 'm', d: 4, nota: 'Separa a parte da Bia da parte que cabe ao Caio.' }] },
    { trilho: 'Os repetidos', quando: 'Com dois cursos', onde: 'Em dois círculos', titulo: ['Somou duas vezes?', 'Tire uma.'], tom: 'aurora', lugar: dobro, dura: 12, planos: plano, retrato: .5,
      texto: 'Doze alunos fazem xadrez, dez fazem dança, quatro fazem os dois. Quantos são? Somar dá 22, mas os quatro do meio foram contados nas duas listas. Tire-os uma vez: 18. Sempre que os casos se misturam, a soma passa do certo. Ou você separa melhor as caixas, ou desconta o que se repetiu.',
      gancho: '', rotulos: [{ t: 'Só xadrez: 8', em: 'a', d: 4, nota: 'Os doze do xadrez menos os quatro do meio.' }, { t: 'Só dança: 6', em: 'b', d: 4, nota: 'Os dez da dança, menos os mesmos quatro do meio.' }, { t: 'Os dois: 4', em: 'x', d: 4, nota: 'Entraram nas duas somas: desconte uma vez.' }],
      previsao: { pergunta: 'De 1 a 20, múltiplos de 2 ou de 5: são…', opcoes: ['14', '12'], certa: 1, porque: '10 + 4 = 14, menos o 10 e o 20, que repetem.' } },
  ],
  fecho: 'Traduza o problema em uma palavra, em casos separados ou em vagas para escolher, e confira se nada foi contado duas vezes.',
};
