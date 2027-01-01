import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const divisao: Lugar = v => {
  const y = -2.45; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), X = (q: number) => 3.95 + q * 1.05, G = Array.from({ length: 17 }, (_, n) => { const g = v.grupoVazio({}), q = floor(n / 5), r = n % 5, [a, b] = q < 3 ? [X(q) + (r % 2) * .42, floor(r / 2) * .5] : [7.35 + r * .45, 0]; criatura(v, 'maca', .42, { pai: g }, { contorno: .4, lustro: .8 }); encosta(g, y + b); g.position.x = a; return g; }), T = placar(v, ['17 maçãs em grupos de 5', '3 grupos, e sobram 2', '17 = 5 × 3 + 2'], .36, '#ffffff', 11); [0, 1, 2].forEach(i => poligono(v, 4, TB, { opaco: .16, z: -.3, fio: .03 })(ret(X(i) - .28, y + .02, .96, 1.5))); v.ponto('g', () => v3(4.15, y + 1.45, 0)); v.ponto('q', () => v3(6.25, y + 1.45, 0)); v.ponto('r', () => v3(7.57, y + .4, 0));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 3); G.forEach((g, n) => g.scale.setScalar(i === 1 && n > 14 ? 1 + .18 * Math.sin(u * 9) ** 2 : 1)); T(i, v3(5.8, y + .22, 1.6)); };
};
const crivo: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), e = .46, c = (n: number): P2 => [4.05 + ((n - 1) % 10) * .41, -.15 - floor((n - 1) / 10) * e], N = Array.from({ length: 50 }, (_, i) => i + 1), primo = (n: number) => n > 1 && ![2, 3, 5, 7].some(p => n % p === 0 && n !== p), F = [2, 3, 5, 7], K = ['#5b6ba8', '#7a5b98', '#5b8a8a', '#98705b'], W = N.map(n => F.findIndex(p => n % p === 0 && n !== p)), A = N.map((_, i) => poligono(v, 4, primo(i + 1) ? TA : W[i] < 0 ? '#444a66' : K[W[i]], { opaco: .9, fio: .008 })), D = N.map(() => poligono(v, 4, '#aab4d8', { opaco: .5, fio: .008 })), L = escritos(v, N.map(n => `${n}`), .2, '#1a2036', {}, 1.5), T = placar(v, ['corte os múltiplos de 2', 'corte os múltiplos de 3', 'corte os múltiplos de 5', 'corte os de 7: sobram os primos'], .34, '#ffffff', 13); v.ponto('u', () => no3([c(1)[0], c(1)[1] + .15], .1)); v.ponto('d', () => no3([c(4)[0], c(4)[1] + .15], .1)); v.ponto('p', () => no3(c(47), .1));
  return t => { po(t); const { i } = passos(t, 16, .9, 4); N.forEach((n, k) => { const r = ret(c(n)[0] - .18, c(n)[1] - .2, .37, .4), feito = W[k] >= 0 ? W[k] <= i : i === 3; A[k](r, feito); D[k](r, !feito); L(k, no3(c(n), .08)); }); T(i, v3(5.9, -2.75, .6)); };
};
const fatores: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), P: [string, number, number, string, number][] = [['60', 5.0, -.1, '#dfe6ee', .3], ['6', 4.4, -.95, '#dfe6ee', .26], ['10', 5.6, -.95, '#dfe6ee', .26], ['2', 4.1, -1.8, TB, .24], ['3', 4.7, -1.8, TC, .24], ['2', 5.3, -1.8, TB, .24], ['5', 5.9, -1.8, TD, .24]], L = varetas(v, 6, '#ffffff', .022), E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]; E.forEach(([a, b], i) => L(i, v3(P[a][1], P[a][2], 0), v3(P[b][1], P[b][2], 0))); P.forEach(([, x, y, c, r]) => pontos(v, 1, c, r)(0, v3(x, y, .02))); letreiros(v, P.map(([s, x, y, , r]) => [s, x, y, r + .06] as [string, number, number, number]), .28, '#14202c', {}, 1.5); const T = placar(v, ['60 = 6 × 10', '60 = 2² × 3 × 5', '(2 + 1)(1 + 1)(1 + 1) = 12 divisores'], .33, '#ffffff', 14), Q = [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60]; letreiros(v, Q.map((n, i) => [`${n}`, 6.9 + (i % 3) * .5, -.55 - floor(i / 3) * .45, .05] as [string, number, number, number]), .24, '#ffffff', {}, 1.5); v.ponto('t', () => v3(5.0, .15, .1)); v.ponto('f', () => v3(6.55, -1.55, .2)); v.ponto('d', () => v3(7.4, -.4, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.75, .6)); };
};
const encontro: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), x = (n: number) => 3.95 + n * .155, Y = [-.75, -1.65], M = [6, 8], K = [TB, TC], L = varetas(v, 2, '#ffffff', .02), S = M.map((m, i) => varetas(v, 12 * 8, K[i], .028)), P = M.map((_, i) => pontos(v, 1, K[i], .13)), V = varetas(v, 1, TA, .03), T = placar(v, ['um ônibus a cada 6 minutos', 'outro a cada 8 minutos', 'juntos de novo em 24 minutos'], .34, '#ffffff', 13); M.forEach((m, i) => { L(i, v3(x(0), Y[i], 0), v3(x(26), Y[i], 0)); let n = 0; for (let a = 0; a < 24; a += m) for (let s = 0; s < 12; s++) { const f = (q: number) => v3(x(a + m * q), Y[i] + .38 * Math.sin(Math.PI * q), .04); S[i](n++, f(s / 12), f((s + 1) / 12)); } }); V(0, v3(x(24), Y[1] - .25, .02), v3(x(24), Y[0] + .5, .02)); letreiros(v, [...[6, 12, 18].map(n => [`${n}`, x(n), Y[0] - .2, .05] as [string, number, number, number]), ...[8, 16].map(n => [`${n}`, x(n), Y[1] - .2, .05] as [string, number, number, number]), ['24', x(24) + .25, Y[1] - .25, .05]], .2, '#ffffff', {}, 1.5); v.ponto('a', () => v3(x(3), Y[0] + .38, .1)); v.ponto('b', () => v3(x(20), Y[1] + .38, .1)); v.ponto('m', () => v3(x(24), Y[0] + .45, .1));
  return t => { po(t); const q = (t * 1.5 + 16.5) % 30, m = Math.min(24, q); M.forEach((w, i) => { const f = (m % w) / w; P[i](0, v3(x(m), Y[i] + .38 * Math.sin(Math.PI * f), .1)); }); T(passos(t, 12, .9, 3).i, v3(5.85, -2.65, .6)); };
};
const azulejos: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), y = -2.2, u = .058, V = [12, 6, 12], T = placar(v, ['parede de 48 por 36', 'azulejo de 6: cabe, mas são 48', 'azulejo de 12: 4 × 3 = 12 peças'], .33, '#ffffff', 14), G = [12, 6].map(m => Array.from({ length: (48 / m) * (36 / m) }, (_, n) => { const p = poligono(v, 4, (n % (48 / m) + floor(n / (48 / m))) % 2 ? TB : TA, { opaco: .85, fio: .012 }), a = n % (48 / m), b = floor(n / (48 / m)); return (on: boolean) => p(ret(4.4 + a * m * u, y + b * m * u, m * u, m * u), on); })); v.ponto('l', () => v3(4.4 + 24 * u, y + 36 * u, .1)); v.ponto('h', () => v3(4.4 + 48 * u + .1, y + 18 * u, .1)); v.ponto('p', () => v3(4.4 + 6 * u, y + 8 * u, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); G.forEach((g, n) => g.forEach(f => f(V[i] === [12, 6][n]))); T(i, v3(5.85, -2.8, .6)); };
};

export const numerosInteiros: Mergulho = {
  id: 'summary-matematica-introducao-a-teoria-dos-numeros-inteiros', materia: 'matematica', orgaos: ['maca'], nome: 'O que divide o quê',
  atos: [
    { trilho: 'A sobra', quando: 'Ao repartir maçãs', onde: 'Em grupos de cinco', titulo: ['Três grupos,', 'e sobram duas.'], tom: 'bancada', lugar: divisao, dura: 12, planos: plano, retrato: .5,
      texto: 'Dezessete maçãs em grupos de cinco: três grupos cheios e duas de sobra. Escreva assim: 17 = 5 × 3 + 2. Toda divisão de inteiros cabe nesse molde. A sobra é sempre menor que o divisor; se fosse 5 ou mais, daria outro grupo. Quando a sobra é zero, dizemos que 5 divide o número.',
      gancho: 'Há números que ninguém divide?', rotulos: [{ t: 'Divisor: 5', em: 'g', d: 4, nota: 'O tamanho de cada grupo que estamos formando.' }, { t: 'Quociente: 3', em: 'q', d: 4, nota: 'Quantos grupos ficaram completos no final.' }, { t: 'Resto: 2', em: 'r', d: 4, nota: 'O que não completa um grupo: aqui, de 0 a 4.' }],
      previsao: { pergunta: 'Hoje é segunda. Que dia será em 100 dias?', opcoes: ['quarta', 'quinta'], certa: 0, porque: '100 = 7 × 14 + 2: avance só dois dias.' } },
    { trilho: 'O crivo', quando: 'De 1 a 50', onde: 'Na tabela', titulo: ['Corte os múltiplos.', 'Sobram os primos.'], tom: 'noite', lugar: crivo, dura: 16, planos: plano, retrato: .5,
      texto: 'Primo tem exatamente dois divisores: 1 e ele mesmo. Para achar todos até 50, corte os múltiplos de 2, menos o 2. Depois os de 3, de 5 e de 7. O que sobra é primo. Pode parar no 7, porque 8 × 8 já passa de 50. E o 1? Tem um divisor só, então não é primo.',
      gancho: 'Para que servem os primos?', rotulos: [{ t: 'O 1', em: 'u', d: 4, nota: 'Nem primo, nem composto: só tem um divisor.' }, { t: 'O 4', em: 'd', d: 4, nota: 'Caiu logo no primeiro corte: é múltiplo de 2.' }, { t: 'O 47', em: 'p', d: 4, nota: 'Passou por todos os cortes: é número primo.' }] },
    { trilho: 'Os tijolos', quando: 'Ao abrir o 60', onde: 'Na árvore', titulo: ['Todo número', 'tem uma receita.'], tom: 'campo', lugar: fatores, dura: 12, planos: plano, retrato: .5,
      texto: 'Abra o 60 até só restarem primos: 2² × 3 × 5. Comece por 6 × 10 ou por 4 × 15, tanto faz: os primos do fim são sempre os mesmos. Com a receita você conta os divisores. O 2 entra 0, 1 ou 2 vezes; o 3, 0 ou 1; o 5, 0 ou 1. São 3 × 2 × 2 = 12 divisores, sem listar nenhum.',
      gancho: 'E com dois números?', rotulos: [{ t: 'O número', em: 't', d: 4, nota: 'Qualquer começo serve: a chegada é a mesma.' }, { t: 'Um primo', em: 'f', d: 4, nota: 'Não abre mais: é aqui que o galho termina.' }, { t: '12 divisores', em: 'd', d: 4, nota: 'Cada um usa parte da receita do número 60.' }] },
    { trilho: 'O encontro', quando: 'A cada 6 e a cada 8', onde: 'No ponto de ônibus', titulo: ['Quando os dois', 'chegam juntos?'], tom: 'ceu', lugar: encontro, dura: 12, planos: plano, retrato: .5,
      texto: 'Um ônibus passa a cada 6 minutos, outro a cada 8. Saíram juntos. O próximo encontro está no primeiro número que é múltiplo dos dois: 24. É o MMC. Pela receita: 6 = 2 × 3 e 8 = 2³. Pegue cada primo com o maior expoente: 2³ × 3 = 24. Multiplicar 6 × 8 = 48 acha um encontro, mas não o primeiro.',
      gancho: 'E para cortar em partes iguais?', rotulos: [{ t: 'De 6 em 6', em: 'a', d: 4, nota: 'Quatro saltos até o encontro: 6, 12, 18, 24.' }, { t: 'De 8 em 8', em: 'b', d: 4, nota: 'São três saltos até o encontro: 8, 16 e 24.' }, { t: 'MMC: 24', em: 'm', d: 4, nota: 'O menor múltiplo comum; depois vêm 48, 72…' }],
      previsao: { pergunta: 'Dois sinais piscam a cada 10 s e 15 s. Juntos em…', opcoes: ['30 s', '150 s'], certa: 0, porque: 'O primeiro múltiplo comum de 10 e 15 é 30.' } },
    { trilho: 'O azulejo', quando: 'Sem cortar nenhum', onde: 'Na parede', titulo: ['O maior quadrado', 'que cabe certo.'], tom: 'aurora', lugar: azulejos, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma parede de 48 por 36, com azulejos quadrados iguais, sem cortar. O lado tem de dividir 48 e 36. O 6 serve, mas o maior é 12: o MDC. São 4 × 3 = 12 peças. Pela receita: primos comuns com o menor expoente, 2² × 3. Confira: MDC × MMC é igual ao produto dos dois números, 12 × 144 = 48 × 36.',
      gancho: '', rotulos: [{ t: 'Largura: 48', em: 'l', d: 4, nota: 'Cabem quatro peças de 12, sem nenhuma sobra.' }, { t: 'Altura: 36', em: 'h', d: 4, nota: 'Cabem três peças de 12, sem nenhuma sobra.' }, { t: 'A peça', em: 'p', d: 4, nota: 'O lado divide as duas medidas: é divisor comum.' }] },
  ],
  fecho: 'Reencontro pede MMC; corte em partes iguais pede MDC. Os dois saem da receita de primos, que é única para cada número.',
};
