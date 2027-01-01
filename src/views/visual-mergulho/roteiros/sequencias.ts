import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { min, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const CORES = [TA, TB, TC, TD, '#ffb37a', '#c7b0ff'];

const espiral: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), k = .275, c: P2 = [4.05, -2.45], B: [number, number, number][] = [[3, 2, 1], [4, 2, 1], [3, 0, 2], [0, 0, 3], [0, 3, 5], [5, 0, 8]], P = B.map((_, i) => poligono(v, 4, CORES[i], { opaco: .9 })), x = (a: number) => c[0] + a * k, y = (b: number) => c[1] + b * k, T = placar(v, ['1', '1, 1', '1 + 1 = 2', '1 + 2 = 3', '2 + 3 = 5', '3 + 5 = 8'], .36, '#ffffff', 7); letreiros(v, B.slice(2).map(([a, b, s]) => [`${s}`, x(a + s / 2), y(b + s / 2) - .12, .1] as [string, number, number, number]), .3, '#1c2430', {}, 2.5); let q = 5; v.ponto('n', () => v3(x(B[q][0] + B[q][2] * .75), y(B[q][1] + B[q][2] * .8), .1)); v.ponto('u', () => v3(x(3.5), y(2.6), .1));
  return t => { po(t); const { i } = passos(t, 15, .5, 6); q = i; P.forEach((p, n) => p([[x(B[n][0]) + .01, y(B[n][1]) + .01], [x(B[n][0] + B[n][2]) - .01, y(B[n][1]) + .01], [x(B[n][0] + B[n][2]) - .01, y(B[n][1] + B[n][2]) - .01], [x(B[n][0]) + .01, y(B[n][1] + B[n][2]) - .01]], n <= i)); T(i, v3(5.85, -3.0, .55)); };
};
const diferenca: Lugar = v => {
  const y = -2.55; chao(v, y - .2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .098, X = (n: number) => 4.15 + (n - 1) * .8, C = colunas(v, 5, TB, .55), D = colunas(v, 5, TA, .55), T = placar(v, ['S₁ = 1', 'S₂ − S₁ = 4 − 1 = 3', 'S₃ − S₂ = 9 − 4 = 5', 'S₄ − S₃ = 16 − 9 = 7', 'S₅ − S₄ = 25 − 16 = 9'], .34, '#ffffff', 11); letreiros(v, [1, 2, 3, 4, 5].map(n => [`S${'₁₂₃₄₅'[n - 1]}`, X(n), y + n * n * e + .34, 0] as [string, number, number, number]), .25, '#ffffff', {}, 3); let q = 3; [1, 2, 3, 4, 5].forEach((n, i) => { C(i, X(n), y, (n - 1) ** 2 * e); D(i, X(n), y + (n - 1) ** 2 * e, (2 * n - 1) * e); }); v.ponto('s', () => v3(X(q + 1) - .2, y + q * q * e * .5, .3)); v.ponto('a', () => v3(X(q + 1) + .2, y + (q * q + q + .5) * e, .3));
  return t => { po(t); q = passos(t, 14, .15, 5).i; T(q, v3(5.75, -2.54, 1.6)); };
};
const aproxima: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.05, -2.5] as P2, e: .345, X: [0, 11] as const, Y: [0, 7] as const, numeros: false }, p = cartesiano(v, K), h = 6, P = pontos(v, 11, TA, .085), L = varetas(v, 22, TC, .02), V = varetas(v, 11, '#ffffff', .01), T = placar(v, ['1/2, 2/3, 3/4, 4/5…', 'chega perto de 1', 'e não passa de 1'], .35, '#ffffff', 10); for (let i = 0; i < 22; i++) L(i, no3(p(i / 2, h), .05), no3(p(i / 2 + .3, h), .05)); letreiros(v, [['1', p(0, h)[0] - .18, p(0, h)[1] - .1, .05]], .26, TC, {}, 2); let m = 10; v.ponto('l', () => no3(p(2.2, h), .05)); v.ponto('f', () => no3(p(m + .0, h * m / (m + 1)), .1)); v.ponto('a', () => no3(p(1, h / 2), .1));
  return t => { po(t); m = min(11, 1 + floor(((t / 10 + .7) % 1) * 14)); for (let n = 1; n <= 11; n++) { const q = p(n, h * n / (n + 1)), on = n <= m ? 1 : 0; P(n - 1, no3(q, .08), on); V(n - 1, no3(q, .04), no3(p(n, h), .04), on); } T(passos(t, 12, .9, 3).i, v3(5.9, -3.05, .55)); };
};
const destinos: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), Y = [-.45, -1.45, -2.5], F = [(n: number) => .62 * .6 ** n, (n: number) => .07 * 1.28 ** n, (n: number) => .28 * (-1) ** n], K = [TB, TC, TA], X = (n: number) => 4.35 + n * .3, L = varetas(v, 3, '#ffffff', .014), S = varetas(v, 30, '#ffffff', .012), P = K.map(k => pontos(v, 11, k, .075)), N = ['converge', 'diverge', 'oscila'].map((s, i) => placar(v, [s], .24, K[i], 5)); Y.forEach((y, i) => { L(i, v3(X(0) - .15, y, 0), v3(X(10) + .15, y, 0)); N[i](0, v3(7.95, y + .05, .05)); }); v.ponto('a', () => v3(X(6), Y[0] + .05, .05)); v.ponto('b', () => v3(X(8), Y[1] + F[1](8), .05)); v.ponto('c', () => v3(X(4), Y[2] + .28, .05));
  return t => { po(t); const m = min(10, floor(((t / 9 + .5) % 1) * 13)); Y.forEach((y, i) => { for (let n = 0; n <= 10; n++) { const on = n <= m ? 1 : 0; P[i](n, v3(X(n), y + F[i](n), .06), on); if (n < 10) S(i * 10 + n, v3(X(n), y + F[i](n), .03), v3(X(n + 1), y + F[i](n + 1), .03), n < m ? 1 : 0); } }); };
};
const harmonica: Lugar = v => {
  const y = -2.55; chao(v, y - .2, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), e = .78, G = [[1], [2], [3, 4], [5, 6, 7, 8], [9, 10, 11, 12, 13, 14, 15, 16]], X = (g: number) => 4.15 + g * .82, C = Array.from({ length: 16 }, (_, i) => colunas(v, 1, CORES[i % 6], .5)), L = varetas(v, 1, TA, .03), T = placar(v, ['1 + 1/2 + 1/3 + 1/4 + …', 'cada grupo passa de 1/2', 'infinitos grupos: não para'], .34, '#ffffff', 12); L(0, v3(X(.6), y + .5 * e, .3), v3(X(4.5), y + .5 * e, .3)); letreiros(v, [['1', X(0), y + 1.0, .1], ['1/2', X(1), y + 1.0, .1], ['1/3 + 1/4', X(2), y + 1.0, .1], ['4 termos', X(3), y + 1.0, .1], ['8 termos', X(4), y + 1.0, .1]], .2, '#ffffff', {}, 5); v.ponto('m', () => v3(X(4.5), y + .5 * e, .3)); v.ponto('g', () => v3(X(4), y + 1.1, .1));
  return t => { po(t); const u = ((t / 10 + .7) % 1) * 7; G.forEach((g, k) => { let h = y; g.forEach(n => { const a = e / n; C[n - 1](0, X(k), h, k < u ? a - .008 : 0); h += a; }); }); T(passos(t, 12, .9, 3).i, v3(5.75, -2.54, 1.55)); };
};

export const sequencias: Mergulho = {
  id: 'summary-matematica-sequencias', materia: 'matematica', orgaos: [], nome: 'Para onde ela vai',
  atos: [
    { trilho: 'Os dois últimos', quando: 'Desde 1202', onde: 'De quadrado em quadrado', titulo: ['Some os dois', 'que vieram antes.'], tom: 'bancada', lugar: espiral, dura: 15, planos: plano, retrato: .5,
      texto: '1, 1, 2, 3, 5, 8. Cada termo é a soma dos dois anteriores. É a sequência de Fibonacci. Veja nos quadrados: o lado do novo cabe exatamente nos dois últimos juntos. A recorrência olha para trás, e por isso precisa de dois termos iniciais. Nem PA, nem PG: nem a diferença nem a divisão são fixas.',
      gancho: 'E se só derem a soma?', rotulos: [{ t: 'O novo', em: 'n', d: 4, nota: 'O lado dele é a soma dos lados dos dois anteriores.' }, { t: 'O começo', em: 'u', d: 4, nota: 'Dois quadrados de lado 1: sem eles nada começa.' }],
      previsao: { pergunta: 'Depois de 5 e 8, vem…', opcoes: ['13', '11'], certa: 0, porque: 'A regra soma os dois últimos: 5 + 8.' } },
    { trilho: 'A soma dada', quando: 'Com Sₙ = n²', onde: 'De uma soma à outra', titulo: ['O que entrou', 'é a diferença.'], tom: 'ceu', lugar: diferenca, dura: 14, planos: plano, retrato: .5,
      texto: 'O enunciado dá a soma dos n primeiros: Sₙ = n². E pede o 4º termo. Não é 16: 16 é a soma dos quatro. O que o quarto trouxe de novo foi S₄ − S₃ = 16 − 9 = 7. Em geral, aₙ = Sₙ − Sₙ₋₁. Só o primeiro é diferente: a₁ = S₁, porque não havia soma antes dele.',
      gancho: 'E se ela for muito longa?', rotulos: [{ t: 'Já havia', em: 's', d: 4, nota: 'A soma até o termo anterior: a parte azul.' }, { t: 'O termo', em: 'a', d: 4, nota: 'A parte amarela: só o que entrou desta vez.' }] },
    { trilho: 'O alvo', quando: 'Com n enorme', onde: 'Perto de uma linha', titulo: ['Cada vez mais perto.', 'Nunca em cima.'], tom: 'noite', lugar: aproxima, dura: 12, planos: plano, retrato: .5,
      texto: '1/2, 2/3, 3/4, 4/5… O termo é n/(n + 1). Falta sempre 1/(n + 1) para chegar a 1, e essa falta encolhe. Com n = 99, falta um centésimo. Dizemos que a sequência converge para 1. Convergir não exige alcançar: exige ficar tão perto quanto se queira e não sair mais dali.',
      gancho: 'Toda sequência tem um alvo?', rotulos: [{ t: 'O alvo: 1', em: 'l', d: 4, nota: 'O limite: nenhum termo desta sequência o atinge.' }, { t: 'O que falta', em: 'f', d: 4, nota: 'O tracinho até a linha, menor a cada passo.' }, { t: 'a₁ = 1/2', em: 'a', d: 4, nota: 'O começo é o ponto mais distante de todos.' }] },
    { trilho: 'Os destinos', quando: 'Ao olhar de longe', onde: 'Em três trilhas', titulo: ['Assenta, dispara', 'ou balança.'], tom: 'aurora', lugar: destinos, dura: 12, planos: plano, retrato: .5,
      texto: 'Três destinos. A primeira encolhe e assenta em zero: converge. A segunda cresce sem teto: diverge. A terceira fica pulando entre dois valores, para sempre: oscila, e também não tem limite. Em uma PG, quem decide é a razão: módulo menor que 1, assenta; maior, dispara; igual a −1, balança.',
      gancho: 'Se os termos somem, a soma para?', rotulos: [{ t: 'Assenta', em: 'a', d: 4, nota: 'Razão entre 0 e 1: cada termo é uma fração do anterior.' }, { t: 'Dispara', em: 'b', d: 4, nota: 'Razão maior que 1: passa de qualquer número.' }, { t: 'Balança', em: 'c', d: 4, nota: 'Razão −1: os mesmos dois valores, sem fim.' }] },
    { trilho: 'A que não para', quando: 'Ao somar frações', onde: 'Em grupos', titulo: ['Os termos somem.', 'A soma cresce.'], tom: 'campo', lugar: harmonica, dura: 12, planos: plano, retrato: .5,
      texto: '1 + 1/2 + 1/3 + 1/4 + … Os termos vão a zero. A soma para? Não. Junte em grupos: 1/3 + 1/4 passa de 1/2. De 1/5 a 1/8, quatro termos, também. De 1/9 a 1/16, idem. Há infinitos grupos, e cada um passa de meio: a soma cresce sem limite. Termos indo a zero é necessário, mas não basta.',
      gancho: '', rotulos: [{ t: 'Meio', em: 'm', d: 4, nota: 'A linha amarela: nenhum grupo fica abaixo dela.' }, { t: 'Oito termos', em: 'g', d: 4, nota: 'Pedaços pequenos, mas em quantidade dobrada.' }],
      previsao: { pergunta: 'E 1/2 + 1/4 + 1/8 + …?', opcoes: ['também cresce sem fim', 'para em 1'], certa: 1, porque: 'É uma PG de razão 1/2: os termos somem rápido.' } },
  ],
  fecho: 'A recorrência olha para trás, a soma parcial entrega o termo pela diferença, e termos que vão a zero não garantem soma finita.',
};
