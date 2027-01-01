import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano } from '../pecasPlano';
import { TA, TB, TC, TD, meio, no3, poligono, rumo, varetas, type P2 } from '../pecasPlana';

const { PI, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const perto = { em: [4.05, -2.45] as P2, e: .54, X: [0, 7] as const, Y: [0, 5] as const };

const mosca: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), p = cartesiano(v, perto), g = v.grupoVazio(), m = v.grupoVazio({ pai: g, gira: [PI / 2, 0, 0] }); criatura(v, 'mosca', .85, { pai: m }, { contorno: .6 }); const A = varetas(v, 1, TB, .034), B = varetas(v, 1, TC, .034), D: P2[] = [[2, 4], [4, 2], [5, 4]], T = placar(v, ['(2, 4)', '(4, 2)', '(5, 4)'], .42, '#ffffff', 4); let q: P2 = [2, 4]; v.ponto('m', () => no3(p(...q), .2)); v.ponto('x', () => no3(p(q[0], 0))); v.ponto('y', () => no3(p(q[0], q[1] * .5)));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 12, .55, 3, .4), a = D[i], b = D[j]; q = meio(a, b, k); const s = p(...q); g.position.set(s[0], s[1], .12); g.rotation.z = rumo(a, b) - PI / 2; A(0, no3(p(0, 0)), no3(p(q[0], 0))); B(0, no3(p(q[0], 0)), no3(s)); T(w, v3(5.9, -3.02, .5)); };
};
const distancia: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, perto), A = varetas(v, 1, TB, .034), B = varetas(v, 1, TC, .034), L = varetas(v, 1, TA, .045), P = pontos(v, 2, '#ffffff', .085), D: P2[] = [[5, 4], [4, 5], [6, 1]], T = placar(v, ['4² + 3² = 25: distância 5', '3² + 4² = 25: distância 5', '5² + 0² = 25: distância 5'], .31, '#ffffff', 14); let q: P2 = D[0]; P(0, no3(p(1, 1), .06)); v.ponto('a', () => no3(p(1, 1))); v.ponto('b', () => no3(p(...q))); v.ponto('d', () => no3(meio(p(1, 1), p(...q), .55)));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 12, .4, 3, .4), a = Math.atan2(D[i][1] - 1, D[i][0] - 1), b = Math.atan2(D[j][1] - 1, D[j][0] - 1), g = mistura(a, b, k); q = [1 + 5 * Math.cos(g), 1 + 5 * sin(g)]; A(0, no3(p(1, 1)), no3(p(q[0], 1))); B(0, no3(p(q[0], 1)), no3(p(...q))); L(0, no3(p(1, 1), .07), no3(p(...q), .07)); P(1, no3(p(...q), .08)); T(w, v3(5.9, -3.02, .5)); };
};
const medio: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), p = cartesiano(v, perto), L = varetas(v, 1, TB, .034), K = varetas(v, 2, '#ffffff', .012), P = pontos(v, 2, TB, .085), M = pontos(v, 1, TA, .12), D: P2[] = [[5, 4], [7, 2], [3, 5]], T = placar(v, ['(1 + 5)/2 = 3   (2 + 4)/2 = 3', '(1 + 7)/2 = 4   (2 + 2)/2 = 2', '(1 + 3)/2 = 2   (2 + 5)/2 = 3,5'], .3, '#ffffff', 15); let q = D[0], m: P2 = [3, 3]; P(0, no3(p(1, 2), .06)); v.ponto('a', () => no3(p(1, 2))); v.ponto('b', () => no3(p(...q))); v.ponto('m', () => no3(p(...m), .1));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 12, .4, 3, .35); q = meio(D[i], D[j], k); m = meio([1, 2], q); L(0, no3(p(1, 2)), no3(p(...q))); P(1, no3(p(...q), .06)); M(0, no3(p(...m), .1)); K(0, no3(p(m[0], 0)), no3(p(...m))); K(1, no3(p(0, m[1])), no3(p(...m))); T(w, v3(5.9, -3.02, .5)); };
};
const alinhados: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), p = cartesiano(v, perto), F = poligono(v, 3, TC, { opaco: .5, fio: .02 }), P = pontos(v, 3, '#ffffff', .085), T = placar(v, ['triângulo de área 6', 'triângulo de área 3', 'área 0: alinhados'], .33, '#ffffff', 11), Y = [5, 4, 3]; let y = 5; v.ponto('a', () => no3(p(1, 2))); v.ponto('b', () => no3(p(3, y))); v.ponto('c', () => no3(p(7, 5)));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .5, 3, .35); y = mistura(Y[i], Y[j], k); const A: P2 = [1, 2], C: P2 = [7, 5]; F([p(...A), p(...C), p(3, Math.max(3.01, y))]); [A, [3, y] as P2, C].forEach((s, n) => P(n, no3(p(...s), .08))); T(q, v3(5.9, -3.02, .5)); };
};
const espelhos: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), p = cartesiano(v, { em: [5.9, -1.25], e: .5, X: [-4, 4], Y: [-3, 3] }), D = varetas(v, 1, '#ffffff', .014), P = pontos(v, 2, '#ffffff', .085), S = [[-1, 1], [-1, -1], [1, -1]], T = placar(v, ['no eixo y: (1, 1) vira (−1, 1)', 'na origem: (1, 1) vira (−1, −1)', 'no eixo x: (1, 1) vira (1, −1)'], .31, '#ffffff', 15); [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b], i) => { const F = poligono(v, 3, [TA, TB, TC, TD][i], { opaco: i ? .35 : .65 }), L: P2[] = [[1, 1], [3.4, 1], [1, 2.5]]; F(L.map(([x, y]) => p(a * x, b * y))); }); let s = S[0]; P(0, no3(p(1, 1), .1)); v.ponto('o', () => no3(p(3.1, 1.15))); v.ponto('i', () => no3(p(s[0] * 1, s[1] * 1), .1)); v.ponto('e', () => no3(p(0, 2.7)));
  return t => { po(t); const { i } = passos(t, 12, .4, 3); s = S[i]; P(1, no3(p(s[0], s[1]), .1)); D(0, no3(p(1, 1), .1), no3(p(s[0], s[1]), .1)); T(i, v3(5.9, -3.08, .5)); };
};

export const planoCartesiano: Mergulho = {
  id: 'summary-matematica-introducao-a-geometria-analitica', materia: 'matematica', orgaos: ['mosca'], nome: 'Um endereço para cada ponto',
  atos: [
    { trilho: 'A mosca', quando: 'Numa manhã do século XVII', onde: 'No teto do quarto', titulo: ['Dois números', 'acham a mosca.'], tom: 'bancada', lugar: mosca, dura: 12, planos: plano, retrato: .5,
      texto: 'Conta-se que Descartes, deitado, viu uma mosca no teto e quis dizer onde ela estava. Bastavam dois números: quanto andar para o lado e quanto subir. Verdade ou lenda, é o plano cartesiano. Primeiro o x, na horizontal; depois o y, na vertical. A ordem importa: (2, 4) e (4, 2) são lugares diferentes.',
      gancho: 'E a distância entre dois pontos?', rotulos: [{ t: 'Mosca', em: 'm', d: 4, nota: 'O ponto: um par de números, nessa ordem fixa.' }, { t: 'x', em: 'x', d: 4, nota: 'Quanto se anda para o lado, a partir da origem.' }, { t: 'y', em: 'y', d: 4, nota: 'Quanto se sobe depois de ter andado até ali.' }] },
    { trilho: 'A distância', quando: 'Ao ligar dois pontos', onde: 'Sobre a grade', titulo: ['Ande de lado, suba.', 'Pitágoras encurta.'], tom: 'ceu', lugar: distancia, dura: 12, planos: plano, retrato: .5,
      texto: 'De (1, 1) a (5, 4): são 4 para o lado e 3 para cima. Forma-se um triângulo retângulo, e a distância é a hipotenusa: √(4² + 3²) = 5. Subtraia as coordenadas, eleve ao quadrado, some e tire a raiz. Os três destinos da cena ficam a 5 do ponto fixo. Diferença negativa? O quadrado resolve.',
      gancho: 'E a metade do caminho?', rotulos: [{ t: '(1, 1)', em: 'a', d: 4, nota: 'O ponto fixo, de onde saem todas as medidas.' }, { t: 'Destino', em: 'b', d: 4, nota: 'Muda de lugar, mas continua a 5 de distância.' }, { t: 'Distância', em: 'd', d: 4, nota: 'A reta entre os dois, mais curta que os 4 + 3.' }],
      previsao: { pergunta: 'A distância de (−2, 1) a (4, 9) é…', opcoes: ['10', '14'], certa: 0, porque: '6² + 8² = 100, e a raiz é 10. Somar 6 + 8 é o erro.' } },
    { trilho: 'O meio', quando: 'Ao parar na metade', onde: 'Entre duas pontas', titulo: ['O ponto médio', 'é uma média.'], tom: 'campo', lugar: medio, dura: 12, planos: plano, retrato: .5,
      texto: 'O ponto médio fica a igual distância das duas pontas. Para achá-lo, tire a média dos x e a média dos y. De (1, 2) a (5, 4): (3, 3). Mova uma ponta 2 para o lado, e o meio anda só 1. Serve para achar centro de circunferência com diâmetro dado e o cruzamento das diagonais de um paralelogramo.',
      gancho: 'Como saber se três estão em fila?', rotulos: [{ t: 'Ponta fixa', em: 'a', d: 4, nota: 'O ponto (1, 2), que não sai do lugar na cena.' }, { t: 'Ponta solta', em: 'b', d: 4, nota: 'Quando ela anda, o meio anda a metade disso.' }, { t: 'Meio', em: 'm', d: 4, nota: 'Média dos x em baixo, média dos y na lateral.' }] },
    { trilho: 'A fila', quando: 'Ao baixar um vértice', onde: 'Até a linha dos outros', titulo: ['A área some:', 'estão alinhados.'], tom: 'noite', lugar: alinhados, dura: 12, planos: plano, retrato: .5,
      texto: 'Três pontos formam um triângulo. Baixe o do meio, e a área diminui: 6, 3, zero. Área zero quer dizer três pontos na mesma reta. Na prova, há dois caminhos. O determinante dá o dobro da área: se zerar, alinhou. Ou compare inclinações: de (1, 2) a (3, 3), 1/2; de (3, 3) a (7, 5), 2/4. Iguais: mesma reta.',
      gancho: 'E se eu espelhar o ponto?', rotulos: [{ t: '(1, 2)', em: 'a', d: 4, nota: 'Uma das pontas da fila, que fica parada no lugar.' }, { t: 'O do meio', em: 'b', d: 4, nota: 'Quando chega à altura 3, entra na reta dos outros.' }, { t: '(7, 5)', em: 'c', d: 4, nota: 'A outra ponta. A reta vai de uma até a outra.' }] },
    { trilho: 'Os espelhos', quando: 'Ao trocar os sinais', onde: 'Nos quatro quadrantes', titulo: ['Trocou um sinal,', 'espelhou a figura.'], tom: 'aurora', lugar: espelhos, dura: 12, planos: plano, retrato: .5,
      texto: 'Troque só o sinal do x, e a figura se reflete no eixo y. Troque só o do y, e ela se reflete no eixo x. Troque os dois, e ela gira meia-volta em torno da origem. O nome confunde: refletir "no eixo x" muda o y. Os quadrantes contam ao contrário dos ponteiros, a partir do alto à direita.',
      gancho: '', rotulos: [{ t: 'Original', em: 'o', d: 4, nota: 'No primeiro quadrante, com x e y positivos.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'À mesma distância do espelho, do outro lado.' }, { t: 'Eixo y', em: 'e', d: 4, nota: 'Espelho em pé: inverte esquerda e direita.' }],
      previsao: { pergunta: 'O simétrico de (3, −5) em relação ao eixo x é…', opcoes: ['(−3, −5)', '(3, 5)'], certa: 1, porque: 'No eixo x, o x fica e o y troca de sinal.' } },
  ],
  fecho: 'Ponto é (x, y), nessa ordem. Distância é Pitágoras nas diferenças; meio é a média. Área zero indica alinhamento, e trocar sinais espelha.',
};
