import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const graus: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [5.8, -1.2] as P2, e: .34, X: [-5, 5] as const, Y: [-3, 4] as const, numeros: false }, p = cartesiano(v, K), G = [TB, TA, TC].map(c => grafico(v, 80, c, p, K.X, K.Y, .04)), F = [(x: number) => .7 * x - .7, (x: number) => .35 * (x + 2) * (x - 2.5), (x: number) => .16 * (x + 3.2) * x * (x - 3)], R = [[1], [-2, 2.5], [-3.2, 0, 3]], P = pontos(v, 3, '#ffffff', .1), T = placar(v, ['grau 1: cruza uma vez', 'grau 2: até duas vezes', 'grau 3: até três vezes'], .36, '#ffffff', 12); let q = 2; v.ponto('r', () => no3(p(R[q][0], 0), .1)); v.ponto('f', () => no3(p(4, Math.min(3.8, F[q](4))), .1));
  return t => { po(t); q = passos(t, 12, .9, 3).i; G.forEach((g, i) => g(F[i], K.X[0], K.X[1], i === q ? 1 : 0)); for (let i = 0; i < 3; i++) P(i, i < R[q].length ? no3(p(R[q][i], 0), .1) : v3(), i < R[q].length ? 1 : 0); T(q, v3(5.9, -2.85, .6)); };
};
const termos: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), s = 1.15, u = .32, o: P2 = [4.0, -2.0], A = poligono(v, 4, TB, { opaco: .85, esp: .1 }), B = [0, 1, 2].map(() => poligono(v, 4, TC, { opaco: .85, esp: .1 })), C = [0, 1].map(() => poligono(v, 4, TD, { opaco: .9, esp: .1 })), T = placar(v, ['x² + 3x + 2', 'encaixe: um retângulo', '(x + 1)(x + 2)'], .4, '#ffffff', 10), m = (a: number, b: number, k: number) => a + (b - a) * k; let k = 1; v.ponto('q', () => v3(o[0] + s / 2, o[1] + s * .75, .1)); v.ponto('x', () => v3(m(5.55, o[0] + s + u, k), o[1] + s * .7, .1)); v.ponto('u', () => v3(m(7.35, o[0] + s + u * 1.5, k), m(o[1] + u, o[1] + s + u, k), .1));
  return t => { po(t); const e = passos(t, 12, .9, 3, .45), w = [0, 1, 1]; k = m(w[e.i], w[e.j], e.k); A(ret(o[0], o[1], s, s)); B[0](ret(m(5.4, o[0] + s + .04, k), o[1], u, s)); B[1](ret(m(5.85, o[0] + s + u + .08, k), o[1], u, s)); B[2](k > .5 ? ret(o[0], o[1] + s + .04, s, u) : ret(6.3, o[1], u, s)); C.forEach((c, i) => c(ret(m(7.05, o[0] + s + .04 + i * (u + .04), k), m(o[1] + i * .45, o[1] + s + .04, k), u, u))); T(e.i, v3(5.8, -2.75, .6)); };
};
const divisao: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), e = .95, x0 = 4.0, A = [0, 1, 2].map(() => poligono(v, 4, TB, { opaco: .8 })), R = poligono(v, 4, TA, { opaco: .9 }), T = placar(v, ['17 = 5 × 3 + 2', 'P(x) = D(x) × Q(x) + R(x)', 'x² + 1 por x − 1: resto 2'], .34, '#ffffff', 14); A.forEach((a, i) => a(ret(x0 + i * e, -.85, e - .04, .5))); R(ret(x0 + 3 * e, -.85, .4, .5)); letreiros(v, [['D', x0 + .46, -.6, .08], ['D', x0 + e + .46, -.6, .08], ['D', x0 + 2 * e + .46, -.6, .08], ['R', x0 + 3 * e + .2, -.6, .08]], .32, '#14202c', {}, 1.4); letreiros(v, [['dividendo', 5.0, -1.45, .05], ['divisor', 6.6, -1.45, .05], ['grau do resto < grau do divisor', 5.75, -1.95, .05]], .24, '#ffffff', {}, 12); v.ponto('d', () => v3(x0 + .46, -.4, .1)); v.ponto('r', () => v3(x0 + 3 * e + .2, -.4, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.8, -2.7, .6)); };
};
const briot: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), X = [4.95, 5.75, 6.55, 7.35], L = varetas(v, 2, '#ffffff', .022), S = varetas(v, 3, TC, .025), B = ['1', '−4', '3', '0'].map((n, i) => escritos(v, [n], .4, i === 3 ? TA : TB, {}, 1.6)), T = placar(v, ['desce o 1', '1 × 2 + (−6) = −4', '−4 × 2 + 11 = 3', '3 × 2 + (−6) = 0: resto zero'], .36, '#ffffff', 13), H = poligono(v, 4, TA, { opaco: .2, fio: .025 }); letreiros(v, [['2', 4.2, -.55, .05], ...['1', '−6', '11', '−6'].map((n, i) => [n, X[i], -.55, .05] as [string, number, number, number])], .4, '#ffffff', {}, 1.6); L(0, v3(4.55, -.15, 0), v3(4.55, -1.9, 0)); L(1, v3(3.95, -1.05, 0), v3(7.75, -1.05, 0)); v.ponto('r', () => v3(4.2, -.4, .1)); v.ponto('c', () => v3(X[1], -.4, .1)); v.ponto('z', () => v3(X[3], -1.35, .1)); v.ponto('q', () => v3(X[0], -1.35, .1));
  return t => { po(t); const { i } = passos(t, 16, .55, 4); B.forEach((b, n) => b(0, v3(X[n], -1.5, .05), n <= i ? 1 : 0)); for (let n = 0; n < 3; n++) S(n, v3(X[n] + .2, -1.35, .05), v3(X[n + 1] - .2, -.75, .05), n < i ? 1 : 0); H(ret(X[i] - .34, -1.78, .68, 1.5)); T(i, v3(5.85, -2.65, .6)); };
};
const fatorado: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.5, -1.35] as P2, e: .78, X: [0, 4] as const, Y: [-1, 1.4] as const, numeros: true }, p = cartesiano(v, { ...K, Y: [-1, 1], grade: false }), G = grafico(v, 90, TB, p, K.X, K.Y, .042), P = pontos(v, 3, TA, .12), T = placar(v, ['x³ − 6x² + 11x − 6', '(x − 2)(x² − 4x + 3)', '(x − 1)(x − 2)(x − 3)'], .36, '#ffffff', 12); G(x => 2 * (x - 1) * (x - 2) * (x - 3)); let q = 2; [1, 2, 3].forEach((n, i) => { v.ponto('abc'[i], () => no3(p(n, 0), .1)); });
  return t => { po(t); q = passos(t, 12, .9, 3).i; [1, 2, 3].forEach((n, i) => P(i, no3(p(n, 0), .1), q === 2 || (q === 1 && n === 2) ? 1 : .6)); T(q, v3(5.9, -2.85, .6)); };
};

export const polinomios: Mergulho = {
  id: 'summary-matematica-polinomios', materia: 'matematica', nome: 'Somas de potências',
  atos: [
    { trilho: 'O grau', quando: 'Ao olhar a curva', onde: 'No gráfico', titulo: ['O maior expoente', 'manda na forma.'], tom: 'ceu', lugar: graus, dura: 12, planos: plano, retrato: .5,
      texto: 'Um polinômio soma potências de x: 2x³ − x + 5. O maior expoente é o grau, aqui 3. Ele diz quantas vezes a curva pode cruzar o eixo, no máximo. Grau 1, uma; grau 2, até duas; grau 3, até três. Não vale x no denominador nem dentro de raiz. E o grau ignora termo com coeficiente zero.',
      gancho: 'Dá para montar um com peças?', rotulos: [{ t: 'Raiz', em: 'r', d: 4, nota: 'Onde a curva cruza o eixo: ali P(x) vale zero.' }, { t: 'A ponta', em: 'f', d: 4, nota: 'Longe do centro, só o termo de maior grau manda.' }] },
    { trilho: 'As peças', quando: 'Ao encaixar x²', onde: 'Na mesa', titulo: ['As peças formam', 'um retângulo.'], tom: 'bancada', lugar: termos, dura: 12, planos: plano, retrato: .5,
      texto: 'O quadrado azul tem lado x: área x². Cada tira rosa tem lados x e 1: área x. Cada quadradinho verde vale 1. Com x² + 3x + 2 dá para montar um retângulo de lados x + 1 e x + 2. Fatorar é isso: trocar uma soma de áreas pelos lados do retângulo. Repare: 1 + 2 = 3 e 1 × 2 = 2.',
      gancho: 'E quando sobra peça?', rotulos: [{ t: 'x²', em: 'q', d: 4, nota: 'Um quadrado de lado x, seja qual for o valor de x.' }, { t: 'x', em: 'x', d: 4, nota: 'Uma tira de lados x e 1. Aqui elas são três.' }, { t: '1', em: 'u', d: 4, nota: 'Um quadradinho de lado 1. Aqui eles são dois.' }],
      previsao: { pergunta: 'x² + 5x + 6 é igual a…', opcoes: ['(x + 2)(x + 3)', '(x + 1)(x + 6)'], certa: 0, porque: '2 + 3 = 5 e 2 × 3 = 6.' } },
    { trilho: 'A divisão', quando: 'Ao dividir', onde: 'Em blocos', titulo: ['Igual aos inteiros,', 'com sobra menor.'], tom: 'noite', lugar: divisao, dura: 12, planos: plano, retrato: .5,
      texto: 'Com números, 17 = 5 × 3 + 2. Com polinômios, o molde é o mesmo: P = D × Q + R. Só muda o sentido de "menor": o grau do resto é menor que o do divisor. Dividindo por x − 1, o resto é um número. E há um atalho: esse número é P(1). Para x² + 1, dá 1 + 1 = 2, sem dividir nada.',
      gancho: 'Há um jeito rápido de dividir?', rotulos: [{ t: 'O divisor', em: 'd', d: 4, nota: 'Cabe Q vezes: Q é o quociente da divisão.' }, { t: 'O resto', em: 'r', d: 4, nota: 'Se ele for zero, D é um fator exato de P.' }],
      previsao: { pergunta: 'O resto de x³ − 5 por x − 2 é…', opcoes: ['3', '−13'], certa: 0, porque: 'P(2) = 8 − 5 = 3.' } },
    { trilho: 'O atalho', quando: 'Ao dividir por x − 2', onde: 'Na tabela', titulo: ['Multiplique e some,', 'casa por casa.'], tom: 'campo', lugar: briot, dura: 16, planos: plano, retrato: .5,
      texto: 'Divida x³ − 6x² + 11x − 6 por x − 2. Escreva a raiz 2 e os coeficientes. Desça o 1. Depois repita: vezes 2, mais o próximo. Dá 1, −4, 3 e resto 0. O quociente é x² − 4x + 3. É o dispositivo de Briot-Ruffini. Se faltar um termo, ponha zero no lugar: esquecer esse zero é o erro mais comum.',
      gancho: 'E o que fazer com o resto zero?', rotulos: [{ t: 'A raiz', em: 'r', d: 4, nota: 'Para x − 2 usa-se 2; para x + 2, usa-se −2.' }, { t: 'Coeficientes', em: 'c', d: 4, nota: 'Todos, na ordem, com zero se faltar algum.' }, { t: 'Quociente', em: 'q', d: 4, nota: 'Começa um grau abaixo do polinômio inicial.' }, { t: 'Resto', em: 'z', d: 4, nota: 'O último número: zero confirma que 2 é raiz.' }] },
    { trilho: 'Os fatores', quando: 'Ao achar uma raiz', onde: 'Na curva', titulo: ['Uma raiz', 'abre as outras.'], tom: 'aurora', lugar: fatorado, dura: 12, planos: plano, retrato: .5,
      texto: 'Achada a raiz 2, o polinômio de grau 3 vira (x − 2) vezes um de grau 2. E esse você já sabe resolver: 1 e 3. Pronto: (x − 1)(x − 2)(x − 3). Como achar a primeira? Teste os divisores do termo sem x, aqui o 6: 1, 2, 3, 6 e os negativos. Se houver raiz inteira, está nessa lista.',
      gancho: '', rotulos: [{ t: '1', em: 'a', d: 4, nota: 'P(1) = 1 − 6 + 11 − 6 = 0: também é raiz.' }, { t: '2', em: 'b', d: 4, nota: 'A primeira que achamos: o resto foi zero.' }, { t: '3', em: 'c', d: 4, nota: 'Veio da equação do 2º grau que tinha sobrado.' }] },
  ],
  fecho: 'Ache uma raiz entre os divisores do último termo, divida por Briot-Ruffini e repita: cada raiz baixa um grau.',
};
