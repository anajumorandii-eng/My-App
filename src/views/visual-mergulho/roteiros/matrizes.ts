import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { matriz } from '../pecasMatriz';
import { cartesiano } from '../pecasPlano';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];

const estoque: Lugar = v => {
  const y = -2.9; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), X = [5.0, 6.2, 7.4], F = ['maca', 'banana', 'limao'] as const; F.forEach((n, j) => { const g = v.grupoVazio({ em: [X[j], 0, 0] }); criatura(v, n, n === 'banana' ? .8 : .55, { pai: g }, { contorno: .4, lustro: .7 }); encosta(g, -.35); }); const M = matriz(v, [[12, 7, 5], [3, 9, 8]], [6.2, -1.15], 1.2), C = poligono(v, 4, TA, { opaco: .3, z: -.05 }); letreiros(v, [['loja 1', 3.95, M.c(0, 0)[1], .1], ['loja 2', 3.95, M.c(1, 0)[1], .1]], .27, '#ffffff', {}, 3); const T = placar(v, ['a₁₁ = 12: loja 1, maçã', 'a₁₃ = 5: loja 1, limão', 'a₂₁ = 3: loja 2, maçã'], .34, '#ffffff', 11), Q: P2[] = [[0, 0], [0, 2], [1, 0]]; let q: P2 = [1, 0]; v.ponto('a', () => v3(M.c(q[0], q[1])[0] + .78, M.c(q[0], q[1])[1] - .35, .15)); v.ponto('l', () => v3(3.95, M.c(1, 0)[1] + .05, .1)); v.ponto('c', () => v3(7.4, -.1, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); q = Q[i]; M.risca(q[0], q[1]); const c = M.c(q[0], q[1]); C(ret(c[0], c[1], .8, .6)); T(i, v3(6.0, -2.45, .7)); };
};
const pixels: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), D = ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000'], e = .33, x0 = 4.75, y0 = -.35, c = (i: number, j: number): P2 => [x0 + j * e, y0 - i * e], G = D.flatMap((l, i) => [...l].map((k, j) => ({ i, j, P: poligono(v, 4, k === '1' ? TC : '#33405e', { opaco: .9, fio: 0 }) }))), T = placar(v, ['7 linhas, 8 colunas: 56 casas', 'aᵢⱼ = 1 acende, 0 apaga', 'mudar um número muda um ponto'], .32, '#ffffff', 13); letreiros(v, D.flatMap((l, i) => [...l].map((k, j) => [k, ...c(i, j), .07] as [string, number, number, number])), .2, '#ffffff', {}, 1.5); let p = 0; v.ponto('u', () => no3([c(1, 3)[0], c(1, 3)[1] + .1], .1)); v.ponto('z', () => no3([c(6, 0)[0], c(6, 0)[1] + .1], .1));
  return t => { po(t); p = floor(min(56, ((t / 9 + .4) % 1) * 75)); G.forEach(({ i, j, P }) => P(ret(...c(i, j), e * .92, e * .92), i * 8 + j < p)); T(passos(t, 12, .6, 3).i, v3(5.85, -3.05, .55)); };
};
const especiais: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), A = matriz(v, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [4.85, -1.35], .58), B = matriz(v, [[0, 0, 0], [0, 0, 0], [0, 0, 0]], [7.0, -1.35], .58), T = placar(v, ['5 × 1 = 5: identidade não muda', '5 + 0 = 5: nula não muda', 'A × I = A    A + O = A'], .33, '#ffffff', 13); [0, 1, 2].forEach(i => poligono(v, 4, TA, { opaco: .55, fio: 0, z: -.03 })(ret(...A.c(i, i), .46, .4))); letreiros(v, [['I', 4.85, -2.45, .1], ['O', 7.0, -2.45, .1]], .34, '#ffffff', {}, 2); v.ponto('d', () => no3(A.c(1, 1), .1)); v.ponto('f', () => no3(A.c(0, 2), .1)); v.ponto('o', () => no3(B.c(0, 1), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -3.05, .55)); };
};
const somas: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), a = [[2, 5], [1, 4]], b = [[3, 1], [6, 2]], A = matriz(v, a, [4.4, -.85], .55), B = matriz(v, b, [5.95, -.85], .55), R = matriz(v, a.map((l, i) => l.map((x, j) => x + b[i][j])), [7.5, -.85], .55), K = [TA, TB, TC, TD], C = [A, B, R].map((_, k) => poligono(v, 4, K[k], { opaco: .35, z: -.03 })), T = placar(v, ['2 + 3 = 5', '5 + 1 = 6', '1 + 6 = 7', '4 + 2 = 6'], .4, '#ffffff', 7); letreiros(v, [['+', 5.17, -.85, .1], ['=', 6.72, -.85, .1], ['sábado', 4.4, -1.6, .1], ['domingo', 5.95, -1.6, .1], ['total', 7.5, -1.6, .1]], .3, '#ffffff', {}, 3.2); let q: P2 = [0, 0]; v.ponto('a', () => no3(A.c(q[0], q[1]), .1)); v.ponto('b', () => no3(B.c(q[0], q[1]), .1)); v.ponto('r', () => no3(R.c(q[0], q[1]), .1));
  return t => { po(t); const { i, u } = passos(t, 13, .68, 4); q = [floor(i / 2), i % 2]; [A, B, R].forEach((m, k) => { const c = m.c(q[0], q[1]); C[k](ret(c[0], c[1], .5, .42), k < 2 || u > .25); for (let n = 0; n < 4; n++) if (k === 2) m.poe(floor(n / 2), n % 2, n < i || (n === i && u > .25) ? 1 : 0); }); T(i, v3(5.9, -2.55, .6)); };
};
const escala: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.7, -2.45] as P2, e: .36, X: [0, 7] as const, Y: [0, 6] as const, numeros: false }, p = cartesiano(v, K), L: P2[] = [[1, 1], [3, 1], [2, 2.6]], A = poligono(v, 3, TB, { opaco: .6 }), B = poligono(v, 3, TC, { opaco: .35, z: -.06 }), R = varetas(v, 3, TA, .014), T = placar(v, ['k = 1: a figura original', 'k = 2: toda entrada dobra', 'k = 1/2: toda entrada cai à metade'], .32, '#ffffff', 14), V = [1, 2, .5]; let k0 = 2; v.ponto('a', () => no3(p(2, 1.5), .1)); v.ponto('b', () => no3(p(2 * k0, 2.6 * k0), .1)); v.ponto('o', () => no3(p(0, 0), .1)); A(L.map(q => p(q[0], q[1])));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .7, 3, .35); k0 = mistura(V[i], V[j], k); B(L.map(s => p(s[0] * k0, s[1] * k0))); L.forEach((s, n) => R(n, no3(p(0, 0), .02), no3(p(s[0] * 2.25, s[1] * 2.25), .02))); T(q, v3(5.9, -3.05, .55)); };
};

export const matrizes: Mergulho = {
  id: 'summary-matematica-tabelas-e-matrizes', materia: 'matematica', orgaos: ['maca', 'banana', 'limao'], nome: 'A tabela que faz conta',
  atos: [
    { trilho: 'O estoque', quando: 'Ao contar frutas', onde: 'Em duas lojas', titulo: ['Primeiro a linha,', 'depois a coluna.'], tom: 'bancada', lugar: estoque, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas lojas, três frutas: uma tabela de 2 linhas e 3 colunas. É uma matriz 2 × 3. Cada número tem um endereço. a₂₁ é linha 2, coluna 1: a loja 2 tem 3 maçãs. a₁₂ é outro lugar: a loja 1 tem 7 bananas. A ordem é sempre linha, depois coluna. Trocar os dois lê o número errado.',
      gancho: 'E uma imagem?', rotulos: [{ t: 'O endereço', em: 'a', d: 4, nota: 'O cruzamento de uma linha com uma coluna, e só ele.' }, { t: 'Linha: a loja', em: 'l', d: 4, nota: 'O primeiro índice, i, conta de cima para baixo.' }, { t: 'Coluna: a fruta', em: 'c', d: 4, nota: 'O segundo índice, j, conta da esquerda para a direita.' }],
      previsao: { pergunta: 'Uma matriz 2 × 3 tem quantas colunas?', opcoes: ['2', '3'], certa: 1, porque: 'Linhas primeiro, colunas depois: 2 linhas, 3 colunas.' } },
    { trilho: 'Os pontos', quando: 'Em cada tela', onde: 'Casa por casa', titulo: ['Toda imagem', 'é uma matriz.'], tom: 'ceu', lugar: pixels, dura: 12, planos: plano, retrato: .5,
      texto: 'A tela do celular é uma matriz. Cada casa guarda um número, e o número diz a luz daquele ponto. Aqui, 1 acende e 0 apaga: 7 linhas por 8 colunas, 56 casas. Uma foto faz o mesmo com milhões de casas. Editar a foto é fazer conta com a matriz: somar clareia, trocar colunas espelha.',
      gancho: 'Há matrizes famosas?', rotulos: [{ t: 'Vale 1', em: 'u', d: 4, nota: 'Ponto aceso: a casa da linha 2, coluna 4.' }, { t: 'Vale 0', em: 'z', d: 4, nota: 'Apagado, mas a casa existe e ocupa o seu lugar.' }] },
    { trilho: 'As neutras', quando: 'Quando nada muda', onde: 'Lado a lado', titulo: ['Uma é o um.', 'A outra é o zero.'], tom: 'noite', lugar: especiais, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas matrizes que não mudam nada, cada uma na sua conta. A identidade I tem 1 na diagonal e 0 no resto: multiplicar por ela devolve a mesma matriz. A nula O só tem zeros: somar com ela devolve a mesma matriz. Não confunda. A identidade só existe quadrada; a nula pode ter qualquer formato.',
      gancho: 'Como se somam duas?', rotulos: [{ t: 'Diagonal', em: 'd', d: 4, nota: 'Linha e coluna iguais: i = j. É onde moram os uns.' }, { t: 'Fora dela', em: 'f', d: 4, nota: 'Linha e coluna diferentes: tudo zero na identidade.' }, { t: 'A nula', em: 'o', d: 4, nota: 'Zero em todas as casas, inclusive na diagonal.' }] },
    { trilho: 'A soma', quando: 'No fim de semana', onde: 'Casa com casa', titulo: ['Cada casa soma', 'com a sua.'], tom: 'tarde', lugar: somas, dura: 13, planos: plano, retrato: .5,
      texto: 'Vendas de sábado, vendas de domingo. Para o total, some casa com casa: a de cima à esquerda com a de cima à esquerda, e assim por diante. Por isso as duas precisam ter o mesmo formato. Com uma 2 × 2 e uma 2 × 3, sobra casa sem par: a soma não existe. Não é zero, é impossível.',
      gancho: 'E multiplicar por um número?', rotulos: [{ t: 'Sábado', em: 'a', d: 4, nota: 'Uma casa da primeira matriz, em um endereço.' }, { t: 'Domingo', em: 'b', d: 4, nota: 'A casa de mesmo endereço na segunda matriz.' }, { t: 'Total', em: 'r', d: 4, nota: 'O resultado fica no mesmo endereço das duas.' }],
      previsao: { pergunta: 'Dá para somar uma 2 × 3 com uma 3 × 2?', opcoes: ['sim', 'não'], certa: 1, porque: 'Ambas têm 6 números, mas em formatos diferentes.' } },
    { trilho: 'A escala', quando: 'Vezes um número', onde: 'No plano', titulo: ['Dobre tudo.', 'A figura cresce.'], tom: 'aurora', lugar: escala, dura: 12, planos: plano, retrato: .5,
      texto: 'Guarde os vértices de um triângulo em uma matriz: uma linha para x, outra para y. Multiplique por 2. Todas as entradas dobram, e a figura se afasta da origem com o dobro do tamanho e a mesma forma. Por 1/2, encolhe. Multiplicar por um número alcança todas as casas, sem esquecer nenhuma.',
      gancho: '', rotulos: [{ t: 'Original', em: 'a', d: 4, nota: 'Três vértices, seis números: uma matriz 2 × 3.' }, { t: 'Vezes k', em: 'b', d: 4, nota: 'Cada vértice anda na reta que o liga à origem.' }, { t: 'Origem', em: 'o', d: 4, nota: 'O único ponto parado: zero vezes k continua zero.' }] },
  ],
  fecho: 'Linha antes, coluna depois. Soma só com formatos iguais, casa com casa; multiplicar por um número alcança todas as entradas.',
};
