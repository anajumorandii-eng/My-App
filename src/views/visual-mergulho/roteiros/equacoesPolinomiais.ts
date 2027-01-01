import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sqrt } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const zero: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [5.3, -1.2] as P2, e: .44, X: [-3, 5] as const, Y: [-3, 3] as const, numeros: false }, p = cartesiano(v, K), A = grafico(v, 30, TC, p, K.X, K.Y, .026), B = grafico(v, 30, TD, p, K.X, K.Y, .026), G = grafico(v, 80, TB, p, K.X, K.Y, .045), P = pontos(v, 2, TA, .12), T = placar(v, ['(x + 1)(x − 3) = 0', 'x + 1 = 0: x = −1', 'x − 3 = 0: x = 3'], .38, '#ffffff', 10); A(x => x + 1); B(x => x - 3); G(x => .6 * (x + 1) * (x - 3)); let q = 0; v.ponto('a', () => no3(p(-1, 0), .1)); v.ponto('b', () => no3(p(3, 0), .1)); v.ponto('c', () => no3(p(1, -2.4), .1));
  return t => { po(t); q = passos(t, 12, .9, 3).i; P(0, no3(p(-1, 0), .1), q === 2 ? .7 : 1.1); P(1, no3(p(3, 0), .1), q === 1 ? .7 : 1.1); T(q, v3(5.9, -2.95, .6)); };
};
const girard: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .5, R = [1, 2, 3], K = [TB, TC, TD], x0 = 4.35; let x = x0; R.forEach((r, i) => { poligono(v, 4, K[i], { opaco: .85, esp: .12 })(ret(x, -.75, r * e - .04, .45)); x += r * e; }); poligono(v, 4, TA, { opaco: .35, fio: .03 })(ret(x0, -1.35, 6 * e - .04, .4)); letreiros(v, [['1', x0 + .24, -.52, .12], ['2', x0 + 1.0, -.52, .12], ['3', x0 + 2.25, -.52, .12], ['soma: 6', x0 + 1.5, -1.15, .1]], .28, '#14202c', {}, 4); letreiros(v, [['x³ − 6x² + 11x − 6 = 0', 5.85, -1.85, .05]], .32, '#ffffff', {}, 10); const T = placar(v, ['soma: 1 + 2 + 3 = 6', 'produto: 1 × 2 × 3 = 6', 'aos pares: 2 + 3 + 6 = 11'], .36, '#ffffff', 11), M = varetas(v, 1, TA, .03), X = [5.05, 6.95, 5.95]; v.ponto('s', () => v3(x0 + 2.6, -1.15, .1)); v.ponto('r', () => v3(x0 + 1.0, -.45, .12));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); M(0, v3(X[i] - .28, -2.08, .06), v3(X[i] + .28, -2.08, .06)); T(i, v3(5.8, -2.8, .6)); };
};
const dupla: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [5.0, -1.9] as P2, e: .46, X: [-2, 6] as const, Y: [-1, 4] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 80, TB, p, K.X, K.Y, .045), P = pontos(v, 2, TA, .12), T = placar(v, ['duas raízes: 1 e 3', 'elas se aproximam', 'raiz dupla: (x − 2)² = 0'], .36, '#ffffff', 12), D = [1, .5, 0]; let d = 0; v.ponto('t', () => no3(p(2 + d, 0), .1)); v.ponto('c', () => no3(p(3.9, 3.6), .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .9, 3, .5); d = mistura(D[i], D[j], k); G(x => (x - 2) ** 2 - d * d); P(0, no3(p(2 - d, 0), .1)); P(1, no3(p(2 + d, 0), .1)); T(i, v3(5.9, -2.9, .6)); };
};
const pares: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.5, -1.2] as P2, e: .46, X: [-1, 7] as const, Y: [-2, 2] as const, numeros: false }, p = cartesiano(v, K), P = pontos(v, 2, TC, .14), Q = pontos(v, 1, TA, .14), L = varetas(v, 1, TC, .022), T = placar(v, ['duas raízes reais', 'juntam-se em uma', 'viram 2 + i e 2 − i'], .36, '#ffffff', 12), C = [-1, 0, 1]; let c = 1; const a = () => c < 0 ? p(2 + sqrt(-c), 0) : p(2, sqrt(c)), b = () => c < 0 ? p(2 - sqrt(-c), 0) : p(2, -sqrt(c)); Q(0, no3(p(5, 0), .1)); v.ponto('a', () => no3(a(), .1)); v.ponto('b', () => { const q = b(); return no3([q[0], q[1] - (c > 0 ? .75 : 0)], .1); }); v.ponto('r', () => no3(p(5, 0), .1)); letreiros(v, [['real', p(6.6, 0)[0], p(0, 0)[1] - .22, .05], ['imaginário', p(0, 2)[0] + .55, p(0, 2)[1] + .15, .05]], .22, '#ffffff', {}, 5);
  return t => { po(t); const s = passos(t, 12, .9, 3, .5); c = mistura(C[s.i], C[s.j], s.k); P(0, no3(a(), .1)); P(1, no3(b(), .1)); L(0, no3(a(), .05), no3(b(), .05)); T(s.i, v3(5.9, -2.75, .6)); };
};
const conta: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.4, -1.3] as P2, e: .46, X: [-3, 5] as const, Y: [-3, 3] as const, numeros: false }, p = cartesiano(v, K), G = [TB, TC, TD].map(c => grafico(v, 90, c, p, K.X, K.Y, .045)), F = [(x: number) => .4 * (x + 2) * (x - 1) * (x - 3.5), (x: number) => .4 * (x + 1.5) * (x - 2) ** 2, (x: number) => .25 * (x - 1) * (x * x - 2 * x + 4)], R = [[-2, 1, 3.5], [-1.5, 2], [1]], P = pontos(v, 3, TA, .12), T = placar(v, ['três reais: 3', 'uma simples e uma dupla: 1 + 2', 'uma real e duas complexas: 1 + 2'], .33, '#ffffff', 14); let q = 2; v.ponto('r', () => no3(p(R[q][0], 0), .1)); v.ponto('f', () => no3(p(q === 1 ? 3.9 : q === 2 ? 3 : 4.1, 2.6), .1));
  return t => { po(t); q = passos(t, 12, .9, 3).i; G.forEach((g, i) => g(F[i], K.X[0], K.X[1], i === q ? 1 : 0)); for (let i = 0; i < 3; i++) P(i, i < R[q].length ? no3(p(R[q][i], 0), .1) : v3(), i < R[q].length ? 1 : 0); T(q, v3(5.9, -2.95, .6)); };
};

export const equacoesPolinomiais: Mergulho = {
  id: 'summary-matematica-equacoes-polinomiais', materia: 'matematica', nome: 'Todas as raízes',
  atos: [
    { trilho: 'O produto', quando: 'Quando dá zero', onde: 'Em duas retas', titulo: ['Produto zero:', 'algum fator é zero.'], tom: 'ceu', lugar: zero, dura: 12, planos: plano, retrato: .5,
      texto: '(x + 1)(x − 3) = 0. Um produto só dá zero se um dos fatores for zero. Então x + 1 = 0 ou x − 3 = 0: as raízes são −1 e 3. É por isso que fatorar resolve equação. No gráfico, a curva zera exatamente onde cada reta zera. Só funciona com zero do outro lado: se fosse = 5, não valeria.',
      gancho: 'As raízes se escondem nos coeficientes?', rotulos: [{ t: 'Raiz −1', em: 'a', d: 4, nota: 'Aqui a reta x + 1 passa pelo zero, e a curva também.' }, { t: 'Raiz 3', em: 'b', d: 4, nota: 'Aqui quem passa pelo zero é a reta x − 3.' }, { t: 'O produto', em: 'c', d: 4, nota: 'Entre as raízes, um fator é positivo e o outro não.' }] },
    { trilho: 'Girard', quando: 'Antes de resolver', onde: 'Nos coeficientes', titulo: ['A soma já está', 'escrita ali.'], tom: 'bancada', lugar: girard, dura: 12, planos: plano, retrato: .5,
      texto: 'Abra (x − 1)(x − 2)(x − 3) e os coeficientes contam tudo das raízes. O de x² é menos a soma: −6, logo a soma é 6. O último é menos o produto: −6, logo o produto é 6. O do meio soma os produtos aos pares: 2 + 3 + 6 = 11. Os sinais alternam, começando pelo menos. São as relações de Girard.',
      gancho: 'E se duas raízes forem iguais?', rotulos: [{ t: 'As raízes', em: 'r', d: 4, nota: 'Os três pedaços, com comprimentos 1, 2 e 3.' }, { t: 'A soma', em: 's', d: 4, nota: 'O coeficiente de x², com o sinal trocado.' }],
      previsao: { pergunta: 'Em x³ − 7x² + 2x − 4 = 0, a soma das raízes é…', opcoes: ['7', '−7'], certa: 0, porque: 'Menos o coeficiente de x²: −(−7) = 7.' } },
    { trilho: 'A dupla', quando: 'Ao juntar duas', onde: 'No eixo', titulo: ['Duas raízes', 'no mesmo lugar.'], tom: 'campo', lugar: dupla, dura: 12, planos: plano, retrato: .5,
      texto: 'Aproxime as raízes 1 e 3. A parábola sobe, e elas se encontram no 2. Agora a equação é (x − 2)² = 0. O 2 conta duas vezes: raiz de multiplicidade 2. A curva encosta no eixo e volta, sem cruzar. Com multiplicidade ímpar, ela cruza. Pelo desenho você já sabe qual dos dois casos é.',
      gancho: 'E se ela subir mais?', rotulos: [{ t: 'O encontro', em: 't', d: 4, nota: 'Quando as duas se juntam, a raiz passa a ser dupla.' }, { t: 'A curva', em: 'c', d: 4, nota: 'Encosta no eixo sem passar para o outro lado.' }] },
    { trilho: 'O par', quando: 'Ao sair da reta', onde: 'No plano complexo', titulo: ['Saem da reta', 'sempre em dupla.'], tom: 'noite', lugar: pares, dura: 12, planos: plano, retrato: .5,
      texto: 'Suba mais a parábola, e as raízes deixam a reta: vão para 2 + i e 2 − i, uma para cima e outra para baixo. Com coeficientes reais, é sempre assim: se 2 + i é raiz, o conjugado 2 − i também é. Elas vêm em par. Por isso uma equação de grau 3 com coeficientes reais tem pelo menos uma raiz real.',
      gancho: 'Então quantas são, no total?', rotulos: [{ t: 'Uma', em: 'a', d: 4, nota: 'Sobe um passo na direção do eixo imaginário.' }, { t: 'O conjugado', em: 'b', d: 4, nota: 'O reflexo da primeira no eixo real, sempre junto.' }, { t: 'A real', em: 'r', d: 4, nota: 'Sozinha na reta: o conjugado dela é ela mesma.' }],
      previsao: { pergunta: 'Grau 4, real, com raízes i e 1 + i. As outras são…', opcoes: ['−i e 1 − i', 'não dá para saber'], certa: 0, porque: 'Os conjugados completam as quatro.' } },
    { trilho: 'A contagem', quando: 'No grau três', onde: 'Em três curvas', titulo: ['Grau três,', 'três raízes.'], tom: 'aurora', lugar: conta, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma equação de grau n tem exatamente n raízes, se você contar as repetidas e as complexas. No grau 3 há três jeitos: três reais diferentes; uma simples e uma dupla; uma real e um par complexo. Há também a tripla, como (x − 1)³ = 0. Se a sua lista tem menos de n, procure uma repetida ou um par complexo.',
      gancho: '', rotulos: [{ t: 'Raiz real', em: 'r', d: 4, nota: 'Visível no gráfico: a curva cruza ou encosta.' }, { t: 'A curva', em: 'f', d: 4, nota: 'As raízes complexas não aparecem no desenho dela.' }] },
  ],
  fecho: 'Fatore e iguale cada parte a zero. Confira com a soma e o produto de Girard, e conte: grau n, n raízes, com repetidas e complexas.',
};
