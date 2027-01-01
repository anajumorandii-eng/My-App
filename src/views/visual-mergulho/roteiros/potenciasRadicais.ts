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

const { sqrt, floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const fatores: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), B = Array.from({ length: 7 }, (_, i) => poligono(v, 4, i < 3 ? TB : TC, { opaco: .9, esp: .2 })), N = placar(v, ['2'], .36, '#0e2a36', 1.5), D = Array.from({ length: 6 }, () => placar(v, ['2'], .36, '#0e2a36', 1.5)), T = placar(v, ['2³ é 2 três vezes; 2⁴, quatro', 'juntos: sete fatores', '2³ × 2⁴ = 2⁷ = 128'], .36, '#ffffff', 12); let m = 1; const X = (i: number) => i < 3 ? 3.95 + i * .55 : 3.95 + i * .55 + (1 - m) * .5; v.ponto('a', () => v3(X(1) + .24, -.75, .2)); v.ponto('b', () => v3(X(4.5) + .24, -.75, .2));
  return t => { po(t); const { i, j, k } = passos(t, 12, .9, 3, .4), w = [0, 1, 1]; m = mistura(w[i], w[j], k); B.forEach((b, n) => { b(ret(X(n), -1.4, .48, .6)); (n ? D[n - 1] : N)(0, v3(X(n) + .24, -1.1, .3)); }); T(i, v3(5.85, -2.5, .6)); };
};
const descida: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), E = [3, 2, 1, 0, -1, -2], y = -2.25, X = (i: number) => 4.15 + i * .68, e = .26, C = E.map((n, i) => poligono(v, 4, n > 0 ? TB : n === 0 ? TA : TC, { opaco: .9, esp: .3 })), T = placar(v, ['cada passo divide por 2', '2⁰ = 1: meio caminho entre 2 e 1/2', '2⁻¹ = 1/2, e não −2'], .34, '#ffffff', 13), P = pontos(v, 1, '#ffffff', .11); E.forEach((n, i) => C[i](ret(X(i) - .24, y, .48, 2 ** n * e))); letreiros(v, E.map((_, i) => [['2³', '2²', '2¹', '2⁰', '2⁻¹', '2⁻²'][i], X(i), y - .24, .25] as [string, number, number, number]), .26, '#ffffff', {}, 2); letreiros(v, E.map((n, i) => [['8', '4', '2', '1', '1/2', '1/4'][i], X(i), y + 2 ** n * e + .24, .3] as [string, number, number, number]), .24, '#ffffff', {}, 2); let q = 3; v.ponto('z', () => v3(X(3), y + e + .5, .2)); v.ponto('n', () => v3(X(4.5), y + .5 * e + .5, .2)); v.ponto('t', () => v3(X(0), y + 8 * e + .3, .2));
  return t => { po(t); const s = passos(t, 15, .9, 6, .5); q = mistura(s.i, s.j, s.k); const a = floor(min(4.999, q)), f = q - a, h = mistura(2 ** E[a], 2 ** E[a + 1], f) * e; P(0, v3(X(q), y + h + .5 + .25 * Math.sin(Math.PI * f), .3)); T(passos(t, 12, .9, 3).i, v3(5.85, -2.98, .6)); };
};
const raiz: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), e = .42, Q = [[9, 3], [2, sqrt(2)], [16, 4]], A = poligono(v, 4, TD, { opaco: .55 }), L = varetas(v, 1, TA, .05), G = varetas(v, 6, '#ffffff', .014), T = placar(v, ['área 9: lado √9 = 3', 'área 2: lado √2 ≈ 1,41', 'área 16: lado √16 = 4'], .33, '#ffffff', 15); let l = 3; const o: P2 = [4.9, -2.3]; v.ponto('a', () => v3(o[0] + l * e / 2, o[1] + l * e / 2, .1)); v.ponto('l', () => v3(o[0] + l * e, o[1] + .05, .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .05, 3, .35); l = mistura(Q[i][1], Q[j][1], k); A(ret(o[0], o[1], l * e, l * e)); L(0, no3(o, .06), no3([o[0] + l * e, o[1]], .06)); for (let n = 0; n < 3; n++) { const q = (n + 1) * e, on = n + 1 < l - .05 ? 1 : 0; G(n, v3(o[0] + q, o[1], .04), v3(o[0] + q, o[1] + l * e, .04), on); G(3 + n, v3(o[0], o[1] + q, .04), v3(o[0] + l * e, o[1] + q, .04), on); } T(i, v3(5.85, -2.9, .6)); };
};
const racional: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), e = 1.75, K = poligono(v, 4, TB, { opaco: .8 }), J = poligono(v, 4, TC, { opaco: .8 }), T = placar(v, ['1/√2: um dividido em 1,41 partes', 'vezes √2/√2, que é vezes 1', '√2/2: metade de 1,41, perto de 0,71'], .33, '#ffffff', 15); K(ret(4.2, -.85, 1 * e, .4)); J(ret(4.2, -1.75, sqrt(2) * e, .4)); const H = varetas(v, 2, TA, .035), m = sqrt(2) / 2 * e; H(0, v3(4.2 + m, -1.95, .12), v3(4.2 + m, -.3, .12)); letreiros(v, [['1', 4.2 + e + .2, -.65, .1], ['√2', 4.2 + sqrt(2) * e + .28, -1.55, .1]], .3, '#ffffff', {}, 2); v.ponto('u', () => v3(4.45, -.5, .1)); v.ponto('r', () => v3(6.2, -1.4, .1)); v.ponto('m', () => v3(4.2 + m, -.35, .12));
  return t => { po(t); H(1, v3(4.2 + m, -1.95, .12), v3(4.2 + m, -.3, .12), .99); T(passos(t, 12, .9, 3).i, v3(5.85, -2.55, .6)); };
};
const naoSoma: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.2, -2.35] as P2, e: .36, X: [0, 10] as const, Y: [0, 6] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 60, TB, p, K.X, K.Y, .035), L = varetas(v, 3, TA, .025), P = pontos(v, 3, TA, .1), T = placar(v, ['√(9 + 16) = √25 = 5', '√9 + √16 = 3 + 4 = 7', '5 não é 7: a raiz não se reparte'], .34, '#ffffff', 13), V = [9, 16, 25]; G(x => sqrt(x * 2.6)); V.forEach((n, i) => { const x = n / 2.6, a = p(x, sqrt(n)); P(i, no3(a, .1)); L(i, no3(p(x, 0), .06), no3(a, .06)); }); letreiros(v, V.map((n, i) => [`${n}`, p(n / 2.6, 0)[0], p(0, 0)[1] - .22, .05] as [string, number, number, number]), .24, '#ffffff', {}, 2); v.ponto('a', () => no3(p(9 / 2.6, 3), .1)); v.ponto('b', () => no3(p(16 / 2.6, 4), .1)); v.ponto('c', () => no3(p(25 / 2.6, 5), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -2.98, .6)); };
};

export const potenciasRadicais: Mergulho = {
  id: 'summary-matematica-potencias-e-radicais', materia: 'matematica', nome: 'Contar fatores',
  atos: [
    { trilho: 'Os fatores', quando: 'Ao juntar duas potências', onde: 'Em sete blocos', titulo: ['Expoente conta', 'quantos fatores.'], tom: 'ceu', lugar: fatores, dura: 12, planos: plano, retrato: .5,
      texto: '2³ é 2 × 2 × 2: três fatores. 2⁴ são quatro. Multiplicar junta as filas: sete fatores, 2⁷. Por isso os expoentes somam, e a base continua 2. Não vira 4⁷. Só funciona com a mesma base: 2³ × 5⁴ não se junta. E (2³)⁴ são quatro grupos de três: aí os expoentes multiplicam, 2¹².',
      gancho: 'E com expoente zero?', rotulos: [{ t: '2³', em: 'a', d: 4, nota: 'Três fatores iguais a 2: o produto deles é 8.' }, { t: '2⁴', em: 'b', d: 4, nota: 'Quatro fatores iguais a 2: o produto é 16.' }],
      previsao: { pergunta: '(3²)³ é igual a…', opcoes: ['3⁵', '3⁶'], certa: 1, porque: 'Três grupos de dois fatores: 2 × 3 = 6.' } },
    { trilho: 'O zero', quando: 'Ao descer a escada', onde: 'De 2³ a 2⁻²', titulo: ['Cada degrau', 'divide por dois.'], tom: 'bancada', lugar: descida, dura: 15, planos: plano, retrato: .5,
      texto: 'De 2³ para 2², divida por 2. De 2² para 2¹, também. Continue: 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4. O zero e os negativos não são regras soltas: são o mesmo passo, sem parar. O sinal de menos no expoente inverte o número, não o torna negativo. 2⁻¹ é meio, não −2.',
      gancho: 'E com expoente fração?', rotulos: [{ t: '2⁰ = 1', em: 'z', d: 4, nota: 'Vem do 2 dividido por 2, e não de uma regra à parte.' }, { t: 'Negativos', em: 'n', d: 4, nota: 'Ficam cada vez menores, mas nunca abaixo de zero.' }, { t: '2³ = 8', em: 't', d: 4, nota: 'O começo da descida: oito, quatro, dois, um.' }] },
    { trilho: 'A raiz', quando: 'Do quadrado ao lado', onde: 'Em um quadrado', titulo: ['A área eu sei.', 'E o lado?'], tom: 'campo', lugar: raiz, dura: 12, planos: plano, retrato: .5,
      texto: 'Um quadrado de área 9 tem lado 3. A raiz faz esse caminho de volta. E como expoente? O lado vezes o lado dá a área, 9¹. Repartindo o expoente 1 em dois iguais, cada lado é 9 elevado a 1/2. Raiz quadrada é expoente 1/2, e raiz cúbica é 1/3. Assim as regras de potência valem para as raízes.',
      gancho: 'E uma raiz no denominador?', rotulos: [{ t: 'A área', em: 'a', d: 4, nota: 'O número que fica dentro do sinal de raiz.' }, { t: 'O lado', em: 'l', d: 4, nota: 'A raiz da área: nem sempre é um número inteiro.' }],
      previsao: { pergunta: '8 elevado a 2/3 é…', opcoes: ['4', '16/3'], certa: 0, porque: 'A raiz cúbica de 8 é 2, e 2² = 4.' } },
    { trilho: 'O denominador', quando: 'Ao limpar a fração', onde: 'Em duas barras', titulo: ['Multiplique por 1,', 'disfarçado.'], tom: 'aurora', lugar: racional, dura: 12, planos: plano, retrato: .5,
      texto: 'Dividir 1 por 1,41421… à mão é penoso. Multiplique em cima e embaixo por √2: o valor não muda, porque √2/√2 é 1. Embaixo, √2 × √2 = 2. Fica √2/2: metade de 1,41, perto de 0,71. Com soma embaixo, como 1/(3 + √2), use o par trocado, 3 − √2: o produto 9 − 2 = 7 não tem raiz.',
      gancho: 'Raiz da soma é soma das raízes?', rotulos: [{ t: 'Barra de 1', em: 'u', d: 4, nota: 'O número que queremos dividir pela raiz de 2.' }, { t: 'Barra de √2', em: 'r', d: 4, nota: 'Perto de 1,41: a diagonal do quadrado de lado 1.' }, { t: '0,71', em: 'm', d: 4, nota: 'Metade da barra de √2, e também 1 sobre √2.' }] },
    { trilho: 'A armadilha', quando: 'Com soma dentro', onde: 'Na curva da raiz', titulo: ['Some primeiro.', 'Depois, a raiz.'], tom: 'noite', lugar: naoSoma, dura: 12, planos: plano, retrato: .5,
      texto: '√(9 + 16) é √25, que dá 5. Somar as raízes, 3 + 4, dá 7. Não é a mesma coisa. A curva da raiz sobe depressa no começo e depois deita, então dois pedaços separados rendem mais que um inteiro. A raiz se reparte em produto, √(9 × 16) = 3 × 4, mas nunca em soma. O mesmo vale para (a + b)².',
      gancho: '', rotulos: [{ t: '√9 = 3', em: 'a', d: 4, nota: 'Nove unidades já bastam para chegar até 3.' }, { t: '√16 = 4', em: 'b', d: 4, nota: 'Mais sete unidades, e a raiz só sobe mais 1.' }, { t: '√25 = 5', em: 'c', d: 4, nota: 'Mais nove unidades para subir outra vez 1.' }] },
  ],
  fecho: 'Expoente conta fatores: na mesma base, some. Raiz é expoente fração. Nenhum dos dois se reparte dentro de uma soma.',
};
