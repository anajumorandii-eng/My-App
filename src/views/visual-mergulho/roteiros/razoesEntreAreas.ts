import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, canto, meio, no3, poligono, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
/** Os k² triângulos pequenos que cobrem o grande, na ordem de baixo para cima. */
function malhaTri(L: readonly P2[], k: number): P2[][] {
  const [a, b, c] = L, q = (i: number, j: number): P2 => [a[0] + (b[0] - a[0]) * i / k + (c[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * i / k + (c[1] - a[1]) * j / k], R: P2[][] = [];
  for (let j = 0; j < k; j++) for (let i = 0; i < k - j; i++) { R.push([q(i, j), q(i + 1, j), q(i, j + 1)]); if (i < k - j - 1) R.push([q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)]); }
  return R;
}

const quadrado: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), y = -2.2, e = .76, X = [3.75, 4.75, 6.5], C = [TA, TB, TC], A = X.map((x, i) => { const k = i + 1, L: P2[] = [[x, y], [x + k * e, y], [x + k * e * .42, y + k * e * .95]]; return malhaTri(L, k).map(f => { const p = poligono(v, 3, C[i], { opaco: .6, fio: .012 }); return (on: boolean) => p(f, on); }); }), F = X.map((x, i) => poligono(v, 3, C[i], { opaco: .08, fio: .024, z: -.04 })), T = ['1', '4', '9'].map((s, i) => { const p = placar(v, [s], .36, C[i], 2); return () => p(0, v3(X[i] + (i + 1) * e / 2, y - .35, .2)); }); X.forEach((x, i) => { const k = i + 1; F[i]([[x, y], [x + k * e, y], [x + k * e * .42, y + k * e * .95]]); v.ponto('abc'[i], () => v3(x + k * e * .42, y + k * e * .95, .1)); });
  return t => { po(t); const u = fase(t, 8, .3); T.forEach(f => f()); A.forEach(l => l.forEach((f, j) => f(u > .06 + j * .05 && u < .96))); };
};
const mesmaAltura: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), y = -2.2, x = 4.1, b = 3.5, h = 1.75, A = poligono(v, 3, TB, { opaco: .6 }), B = poligono(v, 3, TC, { opaco: .6 }), H = varetas(v, 1, TA, .022), S = setor(v, TA), N = pontos(v, 6, '#ffffff', .045), T = placar(v, ['bases 1 e 4: áreas 1 e 4', 'bases 2 e 3: áreas 2 e 3', 'bases 3 e 2: áreas 3 e 2', 'bases 4 e 1: áreas 4 e 1'], .28, '#ffffff', 14), c: P2 = [x + 1.5, y + h]; let d: P2 = [x + 2, y]; for (let i = 0; i < 6; i++) N(i, v3(x + b * i / 5, y, .1)); v.ponto('c', () => no3(c)); v.ponto('d', () => no3(d)); v.ponto('h', () => no3([c[0], y + h * .55]));
  return t => { po(t); const f = (sin(t * .45 + 1.9) * .5 + .5) * 3, i = Math.round(f); d = [x + b * (i + 1) / 5, y]; A([[x, y], d, c]); B([d, [x + b, y], c]); H(0, no3(c, .1), no3([c[0], y], .1)); S([c[0], y], .16, 0, PI / 2, true); T(i, v3(5.85, -2.75, .4)); };
};
const mesmoAngulo: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), L: P2[] = [[4.2, -2.3], [7.7, -2.3], [5.4, -.1]], F = poligono(v, 3, TB, { opaco: .25 }), G = poligono(v, 3, TA, { opaco: .6, z: .06 }), S = setor(v, TC, { z: .14 }), P = [[1, 2, 2, 3], [1, 2, 1, 2], [2, 3, 1, 2], [3, 4, 2, 3]], R = ['1/2 × 2/3 = 1/3', '1/2 × 1/2 = 1/4', '2/3 × 1/2 = 1/3', '3/4 × 2/3 = 1/2'], T = placar(v, R, .32, '#ffffff', 9); F(L); let d: P2 = L[1], e: P2 = L[2]; v.ponto('a', () => no3(L[0])); v.ponto('d', () => no3(d, .1)); v.ponto('e', () => no3(e, .1));
  return t => { po(t); const u = fase(t, 14, .15) * 4, i = floor(u), k = trecho(u % 1, .75, 1), p = P[i], q = P[(i + 1) % 4], m = p[0] / p[1] + (q[0] / q[1] - p[0] / p[1]) * k, n = p[2] / p[3] + (q[2] / q[3] - p[2] / p[3]) * k; d = meio(L[0], L[1], m); e = meio(L[0], L[2], n); G([L[0], d, e]); canto(S, L, 0, .4); T(k > .5 ? (i + 1) % 4 : i, v3(5.9, -2.75, .4)); };
};
const medianas: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), F = Array.from({ length: 6 }, (_, i) => poligono(v, 3, [TA, TB, TC, TD, '#ffb080', '#b8a8ff'][i], { opaco: .6, fio: .014 })), T = placar(v, ['6 partes de mesma área'], .3, '#ffffff', 12); let L: P2[] = [[4, -2], [7.8, -2], [5.5, 0]], g: P2 = [5.9, -1.5]; v.ponto('g', () => no3(g, .1)); v.ponto('a', () => no3(L[2])); v.ponto('m', () => no3(meio(L[1], L[2])));
  return t => { po(t); L = [[4.2, -2.35], [7.75, -2.25 + .25 * sin(t * .33 + 1)], [5.9 + 1.1 * sin(t * .5 + 1.7), -.1]]; g = [(L[0][0] + L[1][0] + L[2][0]) / 3, (L[0][1] + L[1][1] + L[2][1]) / 3]; const c: P2[] = [L[0], meio(L[0], L[1]), L[1], meio(L[1], L[2]), L[2], meio(L[2], L[0])], e = .07 * (trecho(fase(t, 8, .5), .1, .4) - trecho(fase(t, 8, .5), .85, 1)); F.forEach((f, i) => { const a = c[i], b = c[(i + 1) % 6], o: P2 = [(a[0] + b[0] + g[0]) / 3 - g[0], (a[1] + b[1] + g[1]) / 3 - g[1]], s = e / Math.hypot(o[0], o[1]) * 2; f([g, a, b].map(p => [p[0] + o[0] * s, p[1] + o[1] * s] as P2)); }); T(0, v3(5.9, -2.8, .4)); };
};
const trapezio: Lugar = v => {
  chao(v, -3.0, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), y = -2.25, h = 1.95, A: P2 = [4.2, y], B: P2 = [7.8, y], C: P2 = [6.9, y + h], D: P2 = [5.1, y + h], O = meio(A, C, 2 / 3), F = [[A, B, O], [B, C, O], [C, D, O], [D, A, O]], K = [TB, TA, TC, TA], P = F.map((_, i) => poligono(v, 3, K[i], { opaco: .6 })), T = ['4', '2', '1', '2'].map((s, i) => { const p = placar(v, [s], .34, '#ffffff', 2), c: P2 = [(F[i][0][0] + F[i][1][0] + O[0]) / 3, (F[i][0][1] + F[i][1][1] + O[1]) / 3]; return () => p(0, no3(c, .25)); }), U = placar(v, ['bases 2 para 1'], .28, '#ffffff', 9); P.forEach((p, i) => p(F[i])); v.ponto('b', () => no3(meio(A, B, .78))); v.ponto('t', () => no3(meio(C, D))); v.ponto('l', () => no3(meio(B, C)));
  return t => { po(t); const i = floor(fase(t, 8, .1) * 4); P.forEach((p, j) => { const e = j === i ? .05 : 0, f = F[j], c: P2 = [(f[0][0] + f[1][0] + O[0]) / 3, (f[0][1] + f[1][1] + O[1]) / 3]; p(f.map(q => [q[0] + (c[0] - O[0]) * e * 2, q[1] + (c[1] - O[1]) * e * 2] as P2)); }); T.forEach(f => f()); U(0, v3(6, -2.7, .4)); };
};

export const razoesEntreAreas: Mergulho = {
  id: 'summary-matematica-razoes-entre-areas-de-figuras-planas', materia: 'matematica', orgaos: [], nome: 'Comparar sem calcular',
  atos: [
    { trilho: 'Ao quadrado', quando: 'Ao ampliar a figura', onde: 'Com peças iguais', titulo: ['Lado triplo.', 'Nove peças.'], tom: 'bancada', lugar: quadrado, dura: 8, planos: plano, retrato: .5,
      texto: 'Cubra os triângulos maiores com cópias do menor. Lado dobrado: quatro cópias. Lado triplicado: nove. Largura e altura crescem juntas, e a área cresce k vezes k. Vale para qualquer forma, do triângulo ao mapa, desde que a figura maior seja ampliação fiel da menor. Responder 3 no lugar de 9 é o erro clássico.',
      gancho: 'E se as formas forem diferentes?', rotulos: [{ t: 'Lado 1', em: 'a', d: 4, nota: 'A peça que serve de medida para as outras.' }, { t: 'Lado 2', em: 'b', d: 4, nota: 'Três cópias em pé e uma virada: quatro peças.' }, { t: 'Lado 3', em: 'c', d: 4, nota: 'Seis em pé e três viradas: nove peças no total.' }],
      previsao: { pergunta: 'Num mapa, o lado do terreno foi reduzido a 1/5. A área ficou…', opcoes: ['1/25', '1/5'], certa: 0, porque: 'A área segue k²: (1/5)² = 1/25 da original.' } },
    { trilho: 'Mesma altura', quando: 'Ao mover o corte', onde: 'Sobre a mesma base', titulo: ['Altura igual.', 'A base decide.'], tom: 'campo', lugar: mesmaAltura, dura: 12, planos: plano, retrato: .5,
      texto: 'Corte o triângulo a partir da ponta. As duas partes têm a mesma altura, a que desce da ponta até a base. Na divisão das áreas, ela se cancela: sobra a razão entre as bases. Se a base foi cortada em 2 e 3, as áreas estão em 2 para 3. Não precisa saber a altura. Corte no meio, e as áreas são iguais.',
      gancho: 'E com um ângulo em comum?', rotulos: [{ t: 'Ponta comum', em: 'c', d: 4, nota: 'Os dois triângulos partem daqui até a base.' }, { t: 'Corte', em: 'd', d: 4, nota: 'Divide a base: as áreas seguem essa divisão.' }, { t: 'Altura', em: 'h', d: 4, nota: 'Serve aos dois: por isso some da comparação.' }] },
    { trilho: 'Mesmo ângulo', quando: 'Ao encurtar os lados', onde: 'A partir de um canto', titulo: ['Metade de um lado,', 'dois terços do outro.'], tom: 'noite', lugar: mesmoAngulo, dura: 14, planos: plano, retrato: .5,
      texto: 'O triângulo dourado e o inteiro têm o mesmo canto. A área é a·b·sen θ/2, e o seno é igual nos dois: some. Sobra o produto das razões dos lados que formam o canto. Metade de um e dois terços do outro: 1/2 × 2/3 = 1/3 da área. Só vale se o ângulo for o mesmo, e não apenas parecido.',
      gancho: 'E com vários pedaços?', rotulos: [{ t: 'Canto comum', em: 'a', d: 4, nota: 'O ângulo que os dois triângulos compartilham.' }, { t: 'No lado de baixo', em: 'd', d: 4, nota: 'Diz qual é a fração da base que o triângulo usa.' }, { t: 'No outro lado', em: 'e', d: 4, nota: 'Diz qual fração do lado esquerdo ele usa.' }],
      previsao: { pergunta: 'De um canto, tomam-se 3/5 de um lado e 1/3 do outro. A área do pedaço é…', opcoes: ['1/5', '14/15'], certa: 0, porque: 'Multiplique: 3/5 × 1/3 = 1/5. Somar não faz sentido aqui.' } },
    { trilho: 'Seis partes', quando: 'Ao riscar as medianas', onde: 'Num triângulo qualquer', titulo: ['Formatos diferentes.', 'Áreas iguais.'], tom: 'ceu', lugar: medianas, dura: 12, planos: plano, retrato: .5,
      texto: 'As três medianas cortam o triângulo em seis pedaços. Parecem diferentes, mas têm a mesma área: 1/6 cada. Os dois vizinhos de um mesmo lado têm base igual e altura igual. E cada mediana divide o todo em duas metades, o que iguala os três pares. Mexa na ponta: as formas mudam, a igualdade fica.',
      gancho: 'E num trapézio?', rotulos: [{ t: 'Baricentro', em: 'g', d: 4, nota: 'A ponta que os seis pedaços têm em comum.' }, { t: 'Vértice', em: 'a', d: 4, nota: 'Ao andar, muda as formas, mas não a igualdade.' }, { t: 'Meio do lado', em: 'm', d: 4, nota: 'Dá bases iguais aos dois pedaços vizinhos.' }] },
    { trilho: 'O trapézio', quando: 'Ao cruzar diagonais', onde: 'Com bases 2 e 1', titulo: ['Quatro pedaços.', 'Uma conta só.'], tom: 'aurora', lugar: trapezio, dura: 8, planos: plano, retrato: .5,
      texto: 'Junte as ideias. O pedaço de baixo e o de cima são semelhantes, na razão 2: áreas 4 e 1. Os dos lados dividem a altura com o de cima, e a diagonal foi cortada em 2 para 1: área 2 cada. No total, 9. O de cima é 1/9 do trapézio. Decomponha, compare um par por vez e só então junte.',
      gancho: '', rotulos: [{ t: 'De baixo', em: 'b', d: 4, nota: 'Semelhante ao de cima, com lados duas vezes maiores.' }, { t: 'De cima', em: 't', d: 4, nota: 'O menor: serve de unidade para os outros três.' }, { t: 'Do lado', em: 'l', d: 4, nota: 'Igual em área ao da esquerda, em todo trapézio.' }] },
  ],
  fecho: 'Semelhantes: k². Mesma altura: razão das bases. Mesmo ângulo: produto das razões dos lados. Em figura composta, compare um par de cada vez.',
};
