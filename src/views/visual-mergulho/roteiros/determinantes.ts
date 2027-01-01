import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { matriz } from '../pecasMatriz';
import { cartesiano } from '../pecasPlano';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { abs } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const U: P2[] = [[0, 0], [1, 0], [1, 1], [0, 1]], leva = (w: number[][], s: P2): P2 => [w[0][0] * s[0] + w[0][1] * s[1], w[1][0] * s[0] + w[1][1] * s[1]];

const area: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [4.1, -2.5] as P2, e: .46, X: [0, 5] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), W = [[3, 1], [1, 2]], I = [[1, 0], [0, 1]], A = poligono(v, 4, TB, { opaco: .6 }), Q = poligono(v, 4, TA, { opaco: .75, z: .05 }), i1 = varetas(v, 2, TC, .035), T = placar(v, ['quadrado de área 1', '3 × 2 − 1 × 1 = 5', 'a área virou 5'], .36, '#ffffff', 9); matriz(v, W, [7.45, -1.1], .55); Q(U.map(s => p(s[0], s[1]))); let w = W; v.ponto('q', () => no3(p(.5, .5), .1)); v.ponto('a', () => no3(p(...leva(w, [.72, .72])), .1)); v.ponto('m', () => v3(7.45, -.8, .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .9, 3, .35), f = (n: number) => n ? 1 : 0, u = mistura(f(i), f(j), k); w = W.map((l, a) => l.map((x, b) => mistura(I[a][b], x, u))); A(U.map(s => p(...leva(w, s)))); i1(0, no3(p(0, 0), .1), no3(p(w[0][0], w[1][0]), .1)); i1(1, no3(p(0, 0), .1), no3(p(w[0][1], w[1][1]), .1)); T(q, v3(5.9, -3.05, .55)); };
};
const diagonais: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), m = [[1, 2, 3], [0, 4, 5], [1, 0, 6]], A = matriz(v, m.map(l => [...l, l[0], l[1]]), [5.9, -1.05], .72), D = [0, 1, 2].map(j => [[0, j], [1, j + 1], [2, j + 2]]), E = [0, 1, 2].map(j => [[0, j + 2], [1, j + 1], [2, j]]), L = varetas(v, 3, TD, .035), N = varetas(v, 3, TC, .035), C = poligono(v, 4, TB, { opaco: .14, fio: 0, z: -.06 }), T = placar(v, ['1·4·6 + 2·5·1 + 3·0·0 = 34', '3·4·1 + 1·5·0 + 2·0·6 = 12', 'det = 34 − 12 = 22'], .36, '#ffffff', 12); const a = A.c(0, 3), b = A.c(2, 4); C([[a[0] - .33, b[1] - .28], [b[0] + .33, b[1] - .28], [b[0] + .33, a[1] + .28], [a[0] - .33, a[1] + .28]]); v.ponto('d', () => no3(A.c(0, 0), .1)); v.ponto('e', () => no3(A.c(2, 0), .1)); v.ponto('r', () => no3([A.c(0, 4)[0], A.c(0, 4)[1] + .15], .1));
  return t => { po(t); const { i } = passos(t, 13, .9, 3); D.forEach((d, n) => L(n, no3(A.c(d[0][0], d[0][1]), .04), no3(A.c(d[2][0], d[2][1]), .04), i !== 1 ? 1 : 0)); E.forEach((d, n) => N(n, no3(A.c(d[0][0], d[0][1]), .04), no3(A.c(d[2][0], d[2][1]), .04), i !== 0 ? 1 : 0)); T(i, v3(5.9, -2.6, .6)); };
};
const troca: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.35, -2.1] as P2, e: .46, X: [-.5, 4] as const, Y: [0, 4] as const, numeros: false }, p = cartesiano(v, K), A = poligono(v, 4, TB, { opaco: .6 }), B = poligono(v, 4, TC, { opaco: .6 }), a1 = varetas(v, 1, TA, .035), a2 = varetas(v, 1, TD, .035), M = [[[3, 1], [1, 2]], [[1, 2], [3, 1]]].map(m => matriz(v, m, [7.35, -1.0], .55)), W = [[[3, 1], [1, 2]], [[1, 2], [3, 1]]], T = placar(v, ['3·2 − 1·1 = 5', 'linhas trocadas: 1·1 − 2·3 = −5'], .36, '#ffffff', 13); let w = W[1]; v.ponto('a', () => no3(p(w[0][0], w[1][0]), .1)); v.ponto('b', () => no3(p(w[0][1], w[1][1]), .1)); v.ponto('c', () => no3(p(...leva(w, [.5, .5])), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .4, 2, .35); w = W[i].map((l, a) => l.map((x, b) => mistura(x, W[j][a][b], k))); const d = w[0][0] * w[1][1] - w[0][1] * w[1][0], L = U.map(s => p(...leva(w, s))); A(L, d >= 0); B(L, d < 0); a1(0, no3(p(0, 0), .1), no3(p(w[0][0], w[1][0]), .1)); a2(0, no3(p(0, 0), .1), no3(p(w[0][1], w[1][1]), .1)); M.forEach((m, n) => { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) m.poe(a, b, n === q ? 1 : 0); }); T(q, v3(5.9, -2.75, .6)); };
};
const nulo: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.15, -2.5] as P2, e: .46, X: [0, 6] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), A = poligono(v, 4, TC, { opaco: .7 }), R = varetas(v, 1, '#ffffff', .016), a1 = varetas(v, 1, TA, .035), a2 = varetas(v, 1, TD, .05), T = placar(v, ['colunas (2, 1) e (1, 2): det 3', 'colunas (2, 1) e (4, 2): det 0', 'achatou: não há como voltar'], .34, '#ffffff', 12), V: P2[] = [[1, 2], [4, 2], [4, 2]]; R(0, no3(p(0, 0), .02), no3(p(6, 3), .02)); let b = V[1]; v.ponto('a', () => no3(p(1.0, .5), .1)); v.ponto('b', () => no3(p(b[0], b[1]), .1)); v.ponto('r', () => no3(p(5.6, 2.8), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .35, 3, .4); b = [mistura(V[i][0], V[j][0], k), mistura(V[i][1], V[j][1], k)]; const w = [[2, b[0]], [1, b[1]]], d = abs(2 * b[1] - b[0]); A(U.map(s => p(...leva(w, s))), d > .02); a1(0, no3(p(0, 0), .12), no3(p(2, 1), .12)); a2(0, no3(p(0, 0), .08), no3(p(b[0], b[1]), .08)); T(q, v3(5.9, -3.05, .55)); };
};
const cisalha: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), B = 1.9, H = 1.4, x0 = 4.3, y0 = -2.4, A = poligono(v, 4, TB, { opaco: .7 }), F = Array.from({ length: 8 }, () => poligono(v, 4, TD, { opaco: .35, fio: .01, z: -.06 })), L = varetas(v, 2, '#ffffff', .014), T = placar(v, ['det = 6', 'coluna 2 + coluna 1: det = 6', 'zerou embaixo: 2 × 3 = 6'], .34, '#ffffff', 12); [0, H].forEach((h, i) => L(i, v3(3.9, y0 + h, 0), v3(7.9, y0 + h, 0))); letreiros(v, [['base', x0 + B / 2, y0 - .22, .1]], .26, '#ffffff', {}, 3); let s = .6; v.ponto('b', () => v3(x0 + B, y0, .1)); v.ponto('t', () => v3(x0 + s * H + .2, y0 + H, .1)); v.ponto('a', () => v3(x0 + B / 2 + s * H / 2, y0 + H * .45, .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .5, 3, .45), S = [0, .75, 0]; s = mistura(S[i], S[j], k) * 1.3; A([[x0, y0], [x0 + B, y0], [x0 + B + s * H, y0 + H], [x0 + s * H, y0 + H]]); F.forEach((P, n) => { const y = n / 8 * H, h = H / 8, d = s * (y + h / 2); P([[x0 + d, y0 + y], [x0 + d + B, y0 + y], [x0 + d + B, y0 + y + h], [x0 + d, y0 + y + h]]); }); T(q, v3(5.9, -3.05, .55)); };
};

export const determinantes: Mergulho = {
  id: 'summary-matematica-determinantes', materia: 'matematica', orgaos: [], nome: 'O número que mede a área',
  atos: [
    { trilho: 'A área', quando: 'Ao esticar o plano', onde: 'No quadrado de lado 1', titulo: ['Quanto a área', 'cresceu?'], tom: 'ceu', lugar: area, dura: 12, planos: plano, retrato: .5,
      texto: 'A matriz leva o quadrado amarelo, de área 1, até o paralelogramo azul. Por quanto a área foi multiplicada? O determinante responde: diagonal principal menos a secundária, ad − bc. Aqui, 3 × 2 − 1 × 1 = 5. Não é um número tirado do nada: é o fator de aumento de qualquer área do plano.',
      gancho: 'E com três linhas?', rotulos: [{ t: 'Antes: 1', em: 'q', d: 4, nota: 'O quadrado feito pelas setas (1, 0) e (0, 1).' }, { t: 'Depois: 5', em: 'a', d: 4, nota: 'Os lados dele são as duas colunas da matriz.' }, { t: 'ad − bc', em: 'm', d: 4, nota: 'Produto de uma diagonal menos o da outra.' }],
      previsao: { pergunta: 'O determinante de [4 2; 1 3] é…', opcoes: ['10', '14'], certa: 0, porque: '4 × 3 − 2 × 1 = 12 − 2 = 10.' } },
    { trilho: 'As diagonais', quando: 'Na matriz 3 × 3', onde: 'Com duas repetidas', titulo: ['Três descem.', 'Três sobem.'], tom: 'tarde', lugar: diagonais, dura: 13, planos: plano, retrato: .5,
      texto: 'Na 3 × 3, repita as duas primeiras colunas ao lado. Três diagonais descem: multiplique e some. Três sobem: multiplique e subtraia. 34 − 12 = 22. É a regra de Sarrus, e agora o número mede volume. Ela só vale para ordem 3. Para 4 × 4, desenvolva por uma linha: escolha a que tem mais zeros.',
      gancho: 'E se eu trocar as linhas?', rotulos: [{ t: 'Descem: +', em: 'd', d: 4, nota: 'Três produtos de três números cada, com sinal de mais.' }, { t: 'Sobem: −', em: 'e', d: 4, nota: 'Outros três produtos, agora com sinal de menos.' }, { t: 'Repetidas', em: 'r', d: 4, nota: 'Cópias das colunas 1 e 2, só para completar.' }] },
    { trilho: 'O sinal', quando: 'Ao trocar linhas', onde: 'No avesso', titulo: ['A mesma área,', 'do avesso.'], tom: 'noite', lugar: troca, dura: 12, planos: plano, retrato: .5,
      texto: 'Troque as duas linhas. A área continua 5, mas o determinante vira −5. O sinal conta o lado: a figura foi virada do avesso, como uma luva. Antes, girava-se da seta amarela para a verde em um sentido; agora, no outro. Cada troca muda o sinal uma vez. Duas trocas devolvem o original.',
      gancho: 'E quando dá zero?', rotulos: [{ t: '1ª coluna', em: 'a', d: 4, nota: 'Ao trocar as linhas, seu x e seu y se invertem.' }, { t: '2ª coluna', em: 'b', d: 4, nota: 'Passou para o outro lado da seta amarela.' }, { t: 'Área 5', em: 'c', d: 4, nota: 'O tamanho da área é o módulo do determinante.' }] },
    { trilho: 'O achatado', quando: 'Quando dá zero', onde: 'Sobre uma reta', titulo: ['Achatou.', 'Não tem volta.'], tom: 'aurora', lugar: nulo, dura: 12, planos: plano, retrato: .5,
      texto: 'Se uma coluna é múltipla da outra, as duas setas apontam na mesma direção. O paralelogramo fecha e a área é zero. O plano inteiro foi esmagado em uma reta, e vários pontos caíram no mesmo lugar. Não dá para desfazer. Por isso: determinante zero, a matriz não tem inversa; diferente de zero, tem.',
      gancho: 'Dá para fazer menos conta?', rotulos: [{ t: '(2, 1)', em: 'a', d: 4, nota: 'A primeira coluna, que não se mexe nesta cena.' }, { t: '2ª coluna', em: 'b', d: 4, nota: 'Ao chegar em (4, 2), é o dobro exato da primeira.' }, { t: 'Tudo aqui', em: 'r', d: 4, nota: 'Todos os pontos do plano caem nesta mesma reta.' }],
      previsao: { pergunta: 'Duas linhas iguais. O determinante é…', opcoes: ['zero', 'um'], certa: 0, porque: 'As direções coincidem: não sobra área.' } },
    { trilho: 'O atalho', quando: 'Antes de calcular', onde: 'Como um baralho', titulo: ['Empurre de lado.', 'A área fica.'], tom: 'campo', lugar: cisalha, dura: 12, planos: plano, retrato: .5,
      texto: 'Empurre um baralho de lado: a base e a altura não mudam, nem a área. Somar a uma linha um múltiplo de outra faz isso, e o determinante não se altera. Use para criar zeros. Quando tudo abaixo da diagonal é zero, basta multiplicar a diagonal. E cuidado: em uma matriz n × n, dobrar tudo multiplica por 2ⁿ.',
      gancho: '', rotulos: [{ t: 'A base', em: 'b', d: 4, nota: 'A linha que não muda: o lado de baixo do baralho.' }, { t: 'O topo', em: 't', d: 4, nota: 'Desliza na mesma altura, sem subir nem descer.' }, { t: 'Mesma área', em: 'a', d: 4, nota: 'As cartas são as mesmas, só mudaram de lugar.' }] },
  ],
  fecho: 'O determinante é o fator de área, com sinal. Zero significa achatado e sem inversa; trocar linhas muda o sinal; somar linhas não muda nada.',
};
