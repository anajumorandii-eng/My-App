import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, poligono, varetas, type P2 } from '../pecasPlana';

const { sqrt } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Empilha valores repetidos: devolve a altura de cada ponto na sua coluna. */
const pilha = (V: number[]) => V.map((x, i) => V.slice(0, i).filter(y => y === x).length);

const ordena: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), V = [7, 3, 9, 5, 7, 2, 8, 5, 7, 6, 4], O = [...V].map((x, i) => [x, i] as const).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(a => a[1]), C = V.map((_, i) => colunas(v, 1, i === O[5] ? TA : TB, .28)), X = (k: number) => 4.0 + k * .385, y = -2.35, T = placar(v, ['11 notas, fora de ordem', 'em ordem: a do meio é a 6ª', 'mediana: 6'], .36, '#ffffff', 12); let m = 1; v.ponto('m', () => v3(X(mistura(O[5], 5, m)), y + V[O[5]] * .22, .1)); v.ponto('a', () => v3(X(mistura(O[0], 0, m)), y + V[O[0]] * .22, .1)); v.ponto('z', () => v3(X(mistura(O[10], 10, m)), y + V[O[10]] * .22, .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .9, 3, .4), w = [0, 1, 1]; m = mistura(w[i], w[j], k); V.forEach((h, n) => C[n](0, X(mistura(n, O.indexOf(n), m)), y, h * .22)); T(i, v3(5.9, -2.95, .6)); };
};
const frequencia: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), F = [3, 7, 12, 6, 2], y = -2.25, X = (i: number) => 4.3 + i * .76, B = colunas(v, 5, TB, .75), D = colunas(v, 1, TA, .75), T = placar(v, ['30 pessoas em 5 faixas', '12 em 30: 40% têm de 20 a 30', 'até 30 anos: 3 + 7 + 12 = 22'], .34, '#ffffff', 12); letreiros(v, [...[0, 10, 20, 30, 40, 50].map((n, i) => [`${n}`, X(i) - .38, y - .2, .2] as [string, number, number, number]), ...F.map((f, i) => [`${f}`, X(i), y + Math.max(.16, f * .16 - .2), .42] as [string, number, number, number])], .24, '#ffffff', {}, 1.5); F.forEach((f, i) => i === 2 ? D(0, X(i), y, f * .16) : B(i, X(i), y, f * .16)); v.ponto('m', () => v3(X(2), y + 12 * .16, .1)); v.ponto('f', () => v3(X(4) + .1, y + 2 * .16 + .05, .1)); v.ponto('l', () => v3(X(1) - .05, y + 7 * .16, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); F.forEach((f, n) => { const g = f * .16; if (n === 2) D(0, X(n), y, g); else B(n, X(n), y, i === 1 ? g * .999 : g); }); T(i, v3(5.85, -2.95, .6)); };
};
const extremo: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), x0 = 4.0, e = .195, y = -1.9, V = [2, 3, 3, 4, 4, 4, 5, 5, 6], h = pilha(V), P = pontos(v, 10, TB, .11), M = pontos(v, 1, TC, .13), L = varetas(v, 1, '#ffffff', .025), A = varetas(v, 2, TA, .04), Z = [6, 20], T = placar(v, ['média 4,2 e mediana 4', 'um valor vira 20: média 5,6', 'a mediana continua 4'], .36, '#ffffff', 12); L(0, v3(x0, y, 0), v3(x0 + 21 * e, y, 0)); letreiros(v, [0, 5, 10, 15, 20].map(n => [`${n}`, x0 + n * e, y - .25, 0] as [string, number, number, number]), .22, '#ffffff', {}, 2); V.forEach((x, i) => P(i, v3(x0 + x * e, y + .15 + h[i] * .23, .05))); let k = 1; const md = () => (36 + mistura(6, 20, k)) / 10; v.ponto('z', () => v3(x0 + mistura(Z[0], Z[1], k) * e, y + .25 + (1 - k) * .25, .1)); v.ponto('m', () => v3(x0 + md() * e, y + 1.55, .1)); v.ponto('d', () => v3(x0 + 4 * e, y - .95, .1));
  return t => { po(t); const s = passos(t, 12, .9, 3, .4), w = [0, 1, 1]; k = mistura(w[s.i], w[s.j], s.k); M(0, v3(x0 + mistura(6, 20, k) * e, y + .15 + .23 * (1 - k), .08)); A(0, v3(x0 + 4 * e, y - .05, .06), v3(x0 + 4 * e, y - .55, .06)); A(1, v3(x0 + md() * e, y, .1), v3(x0 + md() * e, y + 1.5, .1)); T(s.i, v3(5.9, -2.95, .6)); };
};
const espalha: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), x0 = 4.1, e = .36, Y = [-.95, -2.15], V = [[4, 5, 5, 5, 6], [1, 3, 5, 7, 9]], L = varetas(v, 2, '#ffffff', .022), R = varetas(v, 2, TA, .05), P = [pontos(v, 5, TB, .12), pontos(v, 5, TC, .12)], dp = V.map(a => sqrt(a.reduce((s, x) => s + (x - 5) ** 2, 0) / 5)), T = placar(v, ['as duas têm média 5', 'distâncias ao 5: 1, 0, 0, 0, 1', 'distâncias ao 5: 4, 2, 0, 2, 4', 'desvio padrão: 0,6 e 2,8'], .34, '#ffffff', 12); V.forEach((a, r) => { const h = pilha(a); L(r, v3(x0, Y[r], 0), v3(x0 + 10 * e, Y[r], 0)); a.forEach((x, i) => P[r](i, v3(x0 + x * e, Y[r] + .16 + h[i] * .25, .05))); }); varetas(v, 1, '#ffffff', .018)(0, v3(x0 + 5 * e, Y[1] - .1, -.05), v3(x0 + 5 * e, Y[0] + 1.0, -.05)); v.ponto('a', () => v3(x0 + 7.6 * e, Y[0] + .1, .1)); v.ponto('b', () => v3(x0 + 9 * e, Y[1] + .25, .1)); v.ponto('m', () => v3(x0 + 5 * e, Y[0] + 1.0, .1)); v.ponto('d', () => v3(x0 + (5 - dp[1]) * e, Y[1], .1));
  return t => { po(t); const { i } = passos(t, 14, .9, 4); [0, 1].forEach(r => R(r, v3(x0 + (5 - dp[r]) * e, Y[r], .08), v3(x0 + (5 + dp[r]) * e, Y[r], .08), i === 3 || i === r + 1 ? 1 : .4)); T(i, v3(5.9, -2.98, .6)); };
};
const caixa: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), x0 = 3.95, e = .37, y = -1.35, V = [1, 2, 3, 3, 4, 5, 6, 6, 7, 9, 10], h = pilha(V), P = pontos(v, 11, '#ffffff', .085), L = varetas(v, 5, '#ffffff', .03), X = (n: number) => x0 + n * e, T = placar(v, ['corte ao meio: mediana 5', 'metade de baixo: Q1 = 3', 'metade de cima: Q3 = 7', 'a caixa guarda o miolo'], .36, '#ffffff', 12), M = varetas(v, 1, TA, .05); poligono(v, 4, TC, { opaco: .55, esp: .1 })(ret(X(3), y - .3, 4 * e, .6)); L(0, v3(X(1), y, 0), v3(X(3), y, 0)); L(1, v3(X(7), y, 0), v3(X(10), y, 0)); L(2, v3(X(1), y - .2, 0), v3(X(1), y + .2, 0)); L(3, v3(X(10), y - .2, 0), v3(X(10), y + .2, 0)); L(4, v3(X(0), y - 1.05, 0), v3(X(11), y - 1.05, 0)); M(0, v3(X(5), y - .3, .1), v3(X(5), y + .3, .1)); V.forEach((x, i) => P(i, v3(X(x), y - .93 + h[i] * .18, .03))); v.ponto('a', () => v3(X(3), y + .3, .1)); v.ponto('m', () => v3(X(5), y + .55, .1)); v.ponto('c', () => v3(X(7), y + .3, .1)); v.ponto('z', () => v3(X(10), y + .2, .1));
  return t => { po(t); const { i } = passos(t, 14, .9, 4); V.forEach((x, n) => P(n, v3(X(x), y - .93 + h[n] * .18, .03), (i === 0 && n === 5) || (i === 1 && n === 2) || (i === 2 && n === 8) || (i === 3 && n > 1 && n < 9) ? 1.45 : .9)); T(i, v3(5.9, -2.95, .6)); };
};

export const estatDescritiva: Mergulho = {
  id: 'summary-matematica-estatistica-descritiva', materia: 'matematica', nome: 'O retrato dos dados',
  atos: [
    { trilho: 'A ordem', quando: 'Ao receber as notas', onde: 'Em onze colunas', titulo: ['Ponha em ordem', 'antes de tudo.'], tom: 'ceu', lugar: ordena, dura: 12, planos: plano, retrato: .5,
      texto: 'Onze notas soltas dizem pouco. Coloque em ordem: a menor, a maior e a do meio aparecem. A mediana é o valor central: com 11 dados, o 6º, e aqui vale 6. Com número par de dados, tire a média dos dois do meio. O erro mais comum é pegar o do meio sem ordenar antes.',
      gancho: 'E com muitos dados?', rotulos: [{ t: 'Mediana: 6', em: 'm', d: 4, nota: 'Cinco notas de um lado dela e cinco do outro.' }, { t: 'Mínimo: 2', em: 'a', d: 4, nota: 'O menor valor: com o máximo, dá a amplitude.' }, { t: 'Máximo: 9', em: 'z', d: 4, nota: 'A amplitude é 9 − 2 = 7, e só olha as pontas.' }] },
    { trilho: 'As faixas', quando: 'Com trinta pessoas', onde: 'No histograma', titulo: ['Conte por faixa,', 'leia pela altura.'], tom: 'bancada', lugar: frequencia, dura: 12, planos: plano, retrato: .5,
      texto: 'Trinta idades viram cinco faixas. A altura é quantas pessoas caem em cada uma: a frequência absoluta. Doze em trinta é 40%: a frequência relativa. Somando da esquerda para a direita, você tem a acumulada: 22 pessoas até 30 anos. Três leituras do mesmo desenho. Veja qual delas a pergunta pede.',
      gancho: 'Um só valor muda o quê?', rotulos: [{ t: 'Mais comum', em: 'm', d: 4, nota: 'A faixa com mais gente, chamada de classe modal.' }, { t: 'De 40 a 50', em: 'f', d: 4, nota: 'Só duas pessoas em trinta, perto de 7% do total.' }, { t: 'De 10 a 20', em: 'l', d: 4, nota: 'Sete aqui; com a faixa anterior, são dez.' }] },
    { trilho: 'O extremo', quando: 'Quando um dispara', onde: 'Na reta', titulo: ['Um puxa a média.', 'A mediana fica.'], tom: 'noite', lugar: extremo, dura: 12, planos: plano, retrato: .5,
      texto: 'Dez valores, média 4,2 e mediana 4. Mude um só: o 6 vira 20. A média sobe para 5,6 e passa de quase todos os valores. A mediana nem se mexe, porque só importa quem está no centro da fila. Por isso renda e preço de imóvel costumam vir com a mediana: poucos valores enormes enganam a média.',
      gancho: 'A média conta tudo?', rotulos: [{ t: 'O extremo', em: 'z', d: 4, nota: 'Sozinho, levou a média 1,4 para a direita.' }, { t: 'Média', em: 'm', d: 4, nota: 'O ponto de equilíbrio: sente cada distância.' }, { t: 'Mediana', em: 'd', d: 4, nota: 'Conta posições, não distâncias: fica no 4.' }],
      previsao: { pergunta: 'Entra um salário altíssimo. Qual muda mais?', opcoes: ['a média', 'a mediana'], certa: 0, porque: 'A média soma todos os valores, inclusive o enorme.' } },
    { trilho: 'O espalhamento', quando: 'Com a mesma média', onde: 'Em duas turmas', titulo: ['Média igual.', 'Turmas diferentes.'], tom: 'campo', lugar: espalha, dura: 14, planos: plano, retrato: .5,
      texto: 'Duas turmas com média 5. Na de cima, todos perto do 5; na de baixo, de 1 a 9. O que muda é o espalhamento. Meça as distâncias até a média, eleve ao quadrado, tire a média: é a variância. A raiz dela é o desvio padrão: 0,6 e 2,8. Desvio menor quer dizer dados mais regulares.',
      gancho: 'E sem usar a média?', rotulos: [{ t: 'Juntos', em: 'a', d: 4, nota: 'Ninguém aqui fica a mais de 1 ponto da média.' }, { t: 'Espalhados', em: 'b', d: 4, nota: 'Este está a 4 pontos: pesa 16 na variância.' }, { t: 'Média 5', em: 'm', d: 4, nota: 'A mesma linha vertical atravessa as duas turmas.' }],
      previsao: { pergunta: 'Some 2 a todas as notas. O desvio padrão…', opcoes: ['aumenta 2', 'não muda'], certa: 1, porque: 'Todos andam juntos: as distâncias até a média ficam iguais.' } },
    { trilho: 'A caixa', quando: 'Ao cortar em quatro', onde: 'No diagrama', titulo: ['Quatro partes,', 'um desenho.'], tom: 'aurora', lugar: caixa, dura: 14, planos: plano, retrato: .5,
      texto: 'Corte a fila ordenada ao meio: mediana 5. Corte cada metade ao meio: Q1 = 3 e Q3 = 7. A caixa vai de Q1 a Q3 e guarda a metade central dos dados; as hastes vão até o menor e o maior. Caixa larga não quer dizer mais gente, e sim dados mais espalhados: cada trecho tem perto de um quarto deles.',
      gancho: '', rotulos: [{ t: 'Q1 = 3', em: 'a', d: 4, nota: 'Perto de um quarto dos dados fica abaixo daqui.' }, { t: 'Mediana 5', em: 'm', d: 4, nota: 'O traço de dentro nem sempre fica no centro da caixa.' }, { t: 'Q3 = 7', em: 'c', d: 4, nota: 'Q3 − Q1 = 4: a distância entre os quartis.' }, { t: 'Máximo', em: 'z', d: 4, nota: 'A haste termina no maior valor observado.' }] },
  ],
  fecho: 'Ordene, conte por faixa e escolha a medida: a média sente os extremos, a mediana não, e o desvio padrão diz o quanto tudo se espalha.',
};
