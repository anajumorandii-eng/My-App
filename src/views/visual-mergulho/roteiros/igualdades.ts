import type { Lugar, Mergulho } from '../tipos';
import * as THREE from 'three';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sqrt, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const barras: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .335, x0 = 3.95, U = [-1.05, -2.0], X = [0, 1].map(() => poligono(v, 4, TC, { opaco: .85 })), I = Array.from({ length: 3 }, () => poligono(v, 4, TB, { opaco: .85 })), N = Array.from({ length: 11 }, () => poligono(v, 4, TB, { opaco: .85 })), R = [0, 1].map(() => placar(v, ['x'], .34, '#3a1030', 1.6)), T = placar(v, ['2x + 3 = 11', '2x = 8', 'x = 4'], .42, '#ffffff', 7); let s0 = 0; v.ponto('e', () => no3([x0 + 2 * e, U[0] + .5])); v.ponto('d', () => no3([x0 + 2 * e, U[1] + .5])); v.ponto('t', () => no3([x0 + (s0 > 1 ? 4 : s0 ? 8 : 11) * e, U[0] + .5]));
  return t => { po(t); const { i } = passos(t, 12, .6, 3); s0 = i; X.forEach((P, n) => { const on = n === 0 || i < 2; P(ret(x0 + n * 4 * e + .01, U[0], 4 * e - .03, .5), on); R[n](0, v3(x0 + (n * 4 + 2) * e, U[0] + .12, .06), on ? 1 : 0); }); I.forEach((P, n) => P(ret(x0 + (8 + n) * e, U[0], e - .03, .5), i === 0)); N.forEach((P, n) => P(ret(x0 + n * e, U[1], e - .03, .5), n < [11, 8, 4][i])); T(i, v3(5.8, -2.85, .5)); };
};
const fantasma: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.9, -1.5] as P2, e: .46, X: [-4, 4] as const, Y: [-3, 4] as const }, p = cartesiano(v, K), A = grafico(v, 120, TB, p, K.X, K.Y, .036), B = grafico(v, 120, TC, p, K.X, K.Y, .022), R = grafico(v, 30, TA, p, K.X, K.Y, .03), P = pontos(v, 1, TD, .13), Q = pontos(v, 1, TC, .12), T = placar(v, ['√(x + 6) = x', 'x + 6 = x²: 3 ou −2', 'só 3 confere'], .37, '#ffffff', 10); A(x => sqrt(x + 6)); R(x => x, -3, 4); P(0, no3(p(3, 3), .1)); v.ponto('a', () => no3(p(3, 3), .1)); v.ponto('b', () => no3(p(-2, -2), .1)); v.ponto('r', () => no3(p(-2.6, sqrt(3.4)), .1));
  return t => { po(t); const { i } = passos(t, 12, .6, 3); B(x => -sqrt(x + 6), -4, 4, i ? 1 : 0); Q(0, no3(p(-2, -2), .1), i ? 1 : 0); T(i, v3(5.9, -3.12, .55)); };
};
const perdida: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [5.0, -2.3] as P2, e: .44, X: [-2, 5] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), A = grafico(v, 120, TB, p, K.X, K.Y, .036), R = grafico(v, 60, TA, p, K.X, K.Y, .03), P = pontos(v, 2, '#ffffff', .12), T = placar(v, ['x² = 3x', 'dividiu por x: só 3', 'x(x − 3) = 0: 0 e 3'], .37, '#ffffff', 10); A(x => x * x / 2.2); R(x => 3 * x / 2.2, 0, 3.66); v.ponto('z', () => no3(p(0, 0), .1)); v.ponto('t', () => no3(p(3, 9 / 2.2), .1)); v.ponto('c', () => no3(p(-1.9, 1.64), .1));
  return t => { po(t); const { i } = passos(t, 12, .3, 3); P(0, no3(p(0, 0), .1), i === 1 ? 0 : 1); P(1, no3(p(3, 9 / 2.2), .1)); T(i, v3(5.9, -3.05, .5)); };
};
const torneiras: Lugar = v => {
  const y = -2.6; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 70, '#ffe8c8', .016), W = 2.6, H = 1.75, c = v3(5.7, y, 0), A = v.malha(new THREE.BoxGeometry(W - .06, 1, 1.0), { cor: '#3fa8e0', opaco: .72, lustro: 1.6, relevo: .02, contorno: .5 }, {}), V = varetas(v, 12, '#e8f6ff', .022), J = varetas(v, 2, '#8fd8ff', .05), C = varetas(v, 4, '#c8ccd4', .085), T = placar(v, ['uma: 3 h. outra: 6 h', '1/3 + 1/6 = 1/2 por hora', 'juntas: 2 horas'], .34, '#ffffff', 12); const q = [[-1, -.5], [1, -.5], [1, .5], [-1, .5]].map(([a, b]) => v3(c.x + a * W / 2, y, b)); q.forEach((a, n) => { const b = q[(n + 1) % 4], up = v3(0, H, 0); V(n, a, b); V(4 + n, a.clone().add(up), b.clone().add(up)); V(8 + n, a, a.clone().add(up)); }); [-.75, .75].forEach((d, n) => { const x = c.x + d, top = y + H + .55; C(n * 2, v3(x + Math.sign(d) * .7, top, 0), v3(x, top, 0)); C(n * 2 + 1, v3(x, top, 0), v3(x, top - .2, 0)); }); let h = .5; v.ponto('a', () => v3(c.x - 1.1, y + H + .6, 0)); v.ponto('b', () => v3(c.x + 1.1, y + H + .6, 0)); v.ponto('n', () => v3(c.x - W / 2 + .4, y + h, .5));
  return t => { po(t); const u = fase(t, 8, .05); h = H * .97 * min(1, u * 1.15) + .01; A.scale.y = h; A.position.set(c.x, y + h / 2, 0); [-.75, .75].forEach((d, n) => J(n, v3(c.x + d, y + H + .35, 0), v3(c.x + d, y + h, 0), 1)); T(passos(t, 12, .6, 3).i, v3(5.7, -2.39, 1.6)); };
};
const feira: Lugar = v => {
  const y = -2.55; chao(v, y, '#6f9a3c', '#4f7a2c'); const po = poeira(v, 60, '#fff6d0', .014), g = (['maca', 'maca', 'banana', 'maca', 'banana'] as const).map((n, i) => { const q = v.grupoVazio({ em: [[4.3, 5.2, 6.3, 4.75, 6.3][i], i < 3 ? 1.2 : 0, i < 3 ? -.4 : .55] }); criatura(v, n, n === 'maca' ? .78 : 1.05, { pai: q }, { contorno: .4, lustro: .8 }); encosta(q, i < 3 ? y + 1.45 : y + .5); return q; }), A = placar(v, ['R$ 7'], .36, '#ffffff', 4), B = placar(v, ['R$ 5'], .36, '#ffffff', 4), T = placar(v, ['tire uma linha da outra', 'sobra uma maçã: R$ 2', 'banana: 5 − 2 = R$ 3'], .32, '#ffffff', 11); v.malha(new THREE.BoxGeometry(4.3, .1, .9), { cor: '#a87444', mancha: '#8a5a30', manchas: .5, relevo: .05, lustro: .5 }, { em: [5.9, y + 1.39, -.4] }); v.malha(new THREE.BoxGeometry(4.3, .1, .7), { cor: '#a87444', mancha: '#8a5a30', manchas: .5, relevo: .05, lustro: .5 }, { em: [5.9, y + .44, .55] }); A(0, v3(7.5, y + 1.7, .1)); B(0, v3(7.5, y + .72, .6)); v.ponto('a', () => v3(4.3, y + 2.15, -.4)); v.ponto('b', () => v3(6.3, y + 2.05, -.4)); v.ponto('d', () => v3(4.75, y + 1.0, .55));
  return t => { po(t); g.forEach((q, i) => { q.rotation.y = .4 * Math.sin(t * .5 + i); }); T(passos(t, 12, .6, 3).i, v3(5.7, -2.35, 1.5)); };
};

export const igualdades: Mergulho = {
  id: 'summary-matematica-igualdades', materia: 'matematica', orgaos: ['maca', 'banana'], nome: 'O mesmo dos dois lados',
  atos: [
    { trilho: 'As barras', quando: 'Ao tirar dos dois lados', onde: 'Duas barras iguais', titulo: ['Do mesmo tamanho.', 'Sempre.'], tom: 'ceu', lugar: barras, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas barras do mesmo comprimento: em cima, 2x + 3; embaixo, 11. Tire 3 das duas: continuam iguais. Corte as duas ao meio: x = 4. Resolver equação é isso, fazer o mesmo dos dois lados. Não existe "passar para o outro lado": o 3 não muda de lugar, ele é subtraído dos dois.',
      gancho: 'E se eu elevar ao quadrado?', rotulos: [{ t: 'Lado esquerdo', em: 'e', d: 4, nota: 'Duas peças de tamanho desconhecido e três unidades.' }, { t: 'Lado direito', em: 'd', d: 4, nota: 'Onze unidades, com o mesmo comprimento de cima.' }, { t: 'Mesma ponta', em: 't', d: 4, nota: 'Enquanto as pontas baterem, a igualdade é verdadeira.' }] },
    { trilho: 'O fantasma', quando: 'Ao tirar a raiz', onde: 'Em √(x + 6) = x', titulo: ['Elevou ao quadrado?', 'Apareceu mais um.'], tom: 'aurora', lugar: fantasma, dura: 12, planos: plano, retrato: .5,
      texto: 'Eleve ao quadrado: x + 6 = x², e saem 3 e −2. Teste: √9 = 3, certo. √4 = −2? Não: raiz dá 2. O −2 é falso. Ele nasceu porque o quadrado apaga o sinal: a conta também resolveu a outra metade da curva, −√(x + 6), em rosa. Com raiz, conferir faz parte da conta.',
      gancho: 'Dá para perder uma resposta?', rotulos: [{ t: 'Verdadeira: 3', em: 'a', d: 4, nota: 'A reta encontra a curva da raiz de verdade.' }, { t: 'Falsa: −2', em: 'b', d: 4, nota: 'A reta encontra a curva que ninguém perguntou.' }, { t: '√(x + 6)', em: 'r', d: 4, nota: 'Fica sempre acima do eixo: raiz nunca é negativa.' }],
      previsao: { pergunta: '√(2x) = −4 tem quantas soluções reais?', opcoes: ['nenhuma', 'uma, x = 8'], certa: 0, porque: 'A raiz quadrada nunca dá um número negativo.' } },
    { trilho: 'A perdida', quando: 'Ao cortar o x', onde: 'Em x² = 3x', titulo: ['Dividiu por x,', 'perdeu o zero.'], tom: 'noite', lugar: perdida, dura: 12, planos: plano, retrato: .5,
      texto: 'x² = 3x. A tentação é cortar um x: x = 3. Mas a curva e a reta também se encontram no zero. Ao dividir por x você supôs que ele não era zero, e jogou fora a resposta. Traga tudo para um lado e fatore: x(x − 3) = 0, logo x = 0 ou x = 3. Nunca divida por algo que pode ser zero.',
      gancho: 'E com fração?', rotulos: [{ t: 'x = 0', em: 'z', d: 4, nota: 'A solução que some quando se divide por x.' }, { t: 'x = 3', em: 't', d: 4, nota: 'A única que sobra para quem cortou o x antes.' }, { t: 'x²', em: 'c', d: 4, nota: 'Cruza a reta 3x duas vezes: são duas soluções.' }] },
    { trilho: 'As torneiras', quando: 'Enquanto enche', onde: 'Num tanque só', titulo: ['Some o que fazem', 'em uma hora.'], tom: 'bancada', lugar: torneiras, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma torneira enche o tanque em 3 horas. Outra, em 6. Juntas? Não some os tempos: juntas têm de ser mais rápidas. Some o que cada uma faz por hora: 1/3 + 1/6 = 1/2 tanque. Então 2 horas. Na equação, 1/3 + 1/6 = 1/t. Vale para impressoras, pintores e resistores em paralelo.',
      gancho: 'E com duas incógnitas?', rotulos: [{ t: 'Em 3 h', em: 'a', d: 4, nota: 'Em uma hora, enche um terço do tanque sozinha.' }, { t: 'Em 6 h', em: 'b', d: 4, nota: 'Em uma hora, enche um sexto do tanque sozinha.' }, { t: 'Nível', em: 'n', d: 4, nota: 'Recebe das duas: sobe meio tanque em cada hora.' }],
      previsao: { pergunta: 'Duas torneiras, 4 h cada uma. Juntas enchem em…', opcoes: ['8 h', '2 h'], certa: 1, porque: '1/4 + 1/4 = 1/2 por hora: 2 horas.' } },
    { trilho: 'A feira', quando: 'Ao comparar as contas', onde: 'Em duas prateleiras', titulo: ['Duas maçãs e uma banana.', 'Uma e uma.'], tom: 'campo', lugar: feira, dura: 12, planos: plano, retrato: .5,
      texto: 'Em cima, duas maçãs e uma banana: 7 reais. Embaixo, uma maçã e uma banana: 5. O que muda de uma conta para a outra? Uma maçã. Então ela custa 2, e a banana, 3. Isso é resolver um sistema por subtração: tire uma equação da outra e uma incógnita desaparece.',
      gancho: '', rotulos: [{ t: 'A maçã a mais', em: 'a', d: 4, nota: 'A única diferença entre as contas vale 2 reais.' }, { t: 'Banana', em: 'b', d: 4, nota: 'Está nas duas contas: some quando se subtrai.' }, { t: 'Maçã', em: 'd', d: 4, nota: 'Descoberta ela, volte aqui e encontre a banana.' }] },
  ],
  fecho: 'Faça o mesmo dos dois lados. Elevou ao quadrado? Confira cada resposta. Não divida por x: fatore. Em trabalho conjunto, some o que se faz por hora.',
};
