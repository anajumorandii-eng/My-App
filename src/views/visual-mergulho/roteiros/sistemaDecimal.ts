import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, poligono, varetas, type P2 } from '../pecasPlana';

const { floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const posicao: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .105, y = -2.1, C = poligono(v, 4, TA, { opaco: .85 }), L = varetas(v, 18, '#8a6a20', .006), D = [0, 1, 2].map(() => poligono(v, 4, TB, { opaco: .9 })), U = [0, 1, 2].map(() => poligono(v, 4, TC, { opaco: .95, fio: .012 })); const x = 4.1; C(ret(x, y, 10 * e, 10 * e)); for (let i = 1; i < 10; i++) { L(i - 1, v3(x + i * e, y, .03), v3(x + i * e, y + 10 * e, .03)); L(8 + i, v3(x, y + i * e, .03), v3(x + 10 * e, y + i * e, .03)); } D.forEach((d, i) => d(ret(5.75 + i * .2, y, e, 10 * e))); U.forEach((u, i) => u(ret(7.15 + i * .2, y, e, e))); letreiros(v, [['1', 4.62, -.2, .1], ['3', 5.99, -.2, .1], ['3', 7.4, -.2, .1]], .62, '#ffffff', {}, 1.3); const T = placar(v, ['o primeiro 3 vale 30', 'o segundo 3 vale 3', '133 = 100 + 30 + 3'], .36, '#ffffff', 11); v.ponto('c', () => v3(4.62, y + .55, .1)); v.ponto('d', () => v3(5.99, y + .55, .1)); v.ponto('u', () => v3(7.4, y + .15, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.75, .6)); };
};
const binario: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), W = [16, 8, 4, 2, 1], X = (i: number) => 4.2 + i * .82, B = pontos(v, 5, TA, .27), O = pontos(v, 5, '#3b4670', .27), M = Array.from({ length: 5 }, () => escritos(v, ['0', '1'], .34, '#ffffff', {}, 1.3)), V = [13, 22, 5, 31], T = placar(v, V.map(n => `${n} = ${W.filter(w => n & w).join(' + ')}`), .36, '#ffffff', 11); letreiros(v, W.map((w, i) => [`${w}`, X(i), -1.45, .05] as [string, number, number, number]), .3, '#cfd6ff', {}, 2); v.ponto('a', () => v3(X(0), -.55, .1)); v.ponto('u', () => v3(X(4), -.55, .1)); v.ponto('l', () => v3(X(2), -.55, .1));
  return t => { po(t); const { i } = passos(t, 14, .05, 4); W.forEach((w, n) => { const on = (V[i] & w) > 0, p = v3(X(n), -.9, 0); B(n, p, on ? 1 : 0); O(n, p, on ? 0 : 1); M[n](on ? 1 : 0, v3(X(n), -2.0, .1), 1); M[n](on ? 0 : 1, v3(X(n), -2.0, .1), 0); }); T(i, v3(5.85, -2.75, .6)); };
};
const cientifica: Lugar = v => {
  const y = -2.0; chao(v, -3.3, '#0e1a34', '#0a1226'); const po = poeira(v, 120, '#ffffff', .014), x = (n: number) => 4.0 + (n + 7) * .255, L = varetas(v, 1, '#ffffff', .022), K = varetas(v, 9, '#ffffff', .016); L(0, v3(x(-7), y, 0), v3(x(8), y, 0)); const E = [-6, -4, -2, 0, 2, 4, 6, 8]; E.forEach((n, i) => K(i, v3(x(n), y - .08, 0), v3(x(n), y + .08, 0))); const sup = (n: number) => `${n}`.split('').map(c => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' } as Record<string, string>)[c]).join(''); letreiros(v, E.map(n => [n ? `10${sup(n)}` : '1', x(n), y - .28, .05] as [string, number, number, number]), .2, '#ffffff', {}, 3); const terra = v.grupoVazio({ em: [x(7.1), y + .75, 0] }); criatura(v, 'terra', .85, { pai: terra }, { contorno: .3, lustro: .3 }); const col = v.grupoVazio({ em: [x(.2), y + .6, 0] }); criatura(v, 'ovelha', .8, { pai: col }, { contorno: .35, lustro: .3 }); const H = pontos(v, 1, TC, .16); const T = placar(v, ['hemácia: 7 × 10⁻⁶ m', 'ovelha: 1 m, que é 10⁰', 'Terra: 1,3 × 10⁷ m'], .36, '#ffffff', 11); v.ponto('h', () => v3(x(-5.2), y + .65, .1)); v.ponto('o', () => v3(x(.2), y + 1.0, .1)); v.ponto('t', () => v3(x(7.1), y + 1.1, .1));
  return t => { po(t); H(0, v3(x(-5.2), y + .45, 0)); terra.rotation.y = t * .3; col.rotation.y = .3 * Math.sin(t * .4); T(passos(t, 12, .9, 3).i, v3(5.85, -2.9, .6)); };
};
const virgula: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), F = ['4', '5', '6'], N = F.map(f => escritos(v, [f], .6, '#ffffff', {}, 1.3)), P = pontos(v, 1, TC, .07), X = (c: number) => 5.2 + c * .58, T = placar(v, ['4,56', '4,56 × 10 = 45,6', '4,56 × 100 = 456'], .42, '#ffffff', 10), C = Array.from({ length: 5 }, () => poligono(v, 4, '#ffffff', { opaco: .1, fio: .015 })); C.forEach((c, i) => c(ret(X(i - 2) - .27, -1.6, .54, .8))); letreiros(v, [['centena', X(-2), -1.8, .1], ['dezena', X(-1), -1.8, .1], ['unidade', X(0), -1.8, .1], ['décimo', X(1), -1.8, .1], ['centésimo', X(2), -1.8, .1]], .14, '#ffffff', {}, 5); let s = 2; v.ponto('v', () => v3(X(.5), -.8, .1)); v.ponto('q', () => v3(X(-s), -.95, .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .9, 3, .35); s = i + (j - i) * k; N.forEach((n, c) => n(0, v3(X(c - s), -1.2, .1))); P(0, v3(X(.5), -1.45, .12)); T(i, v3(5.5, -2.65, .6)); };
};
const ordem: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), y = -2.3, A = poligono(v, 4, TC, { opaco: .8 }), T = placar(v, ['10³ + 10² não é 10⁵', '1000 + 100 = 1100', '10³ × 10² = 10⁵: aí sim'], .36, '#ffffff', 12), Q = Array.from({ length: 10 }, () => poligono(v, 4, TB, { opaco: .8 })); Q.forEach((q, i) => q(ret(4.1 + (i % 5) * .45, y + floor(i / 5) * .62 + .2, .4, .55))); A(ret(6.9, y + .2, .4, .55)); letreiros(v, [['+', 6.6, y + .5, .1]], .5, '#ffffff', {}, 1.3); v.ponto('m', () => v3(5.2, y + 1.35, .1)); v.ponto('c', () => v3(7.1, y + .75, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.9, .6)); };
};

export const sistemaDecimal: Mergulho = {
  id: 'summary-matematica-o-sistema-de-numeracao-decimal', materia: 'matematica', orgaos: ['terra', 'ovelha'], nome: 'O lugar vale',
  atos: [
    { trilho: 'O lugar', quando: 'Ao escrever 133', onde: 'Em placas e barras', titulo: ['O mesmo 3,', 'dois valores.'], tom: 'ceu', lugar: posicao, dura: 12, planos: plano, retrato: .5,
      texto: 'Em 133 há dois algarismos 3. Um vale trinta, o outro vale três. O que muda é o lugar. Cada casa para a esquerda vale dez vezes mais: 1 × 100 + 3 × 10 + 3 × 1. Por isso o zero é tão útil: em 103 ele não soma nada, mas segura o lugar das dezenas. Sem ele, 103 viraria 13.',
      gancho: 'Por que dez?', rotulos: [{ t: 'Uma centena', em: 'c', d: 4, nota: 'Uma placa de dez por dez: cem quadradinhos.' }, { t: 'Três dezenas', em: 'd', d: 4, nota: 'Três barras de dez: o primeiro 3 vale trinta.' }, { t: 'Três unidades', em: 'u', d: 4, nota: 'Três quadradinhos soltos: o último 3 vale três.' }] },
    { trilho: 'O binário', quando: 'Com dois algarismos', onde: 'Em cinco lâmpadas', titulo: ['Ligado ou', 'desligado.'], tom: 'noite', lugar: binario, dura: 14, planos: plano, retrato: .5,
      texto: 'Contamos de dez em dez porque temos dez dedos. Um computador tem ligado e desligado: base dois. A ideia é igual, só que cada casa vale o dobro da anterior: 1, 2, 4, 8, 16. Some as acesas: 01101 é 8 + 4 + 1 = 13. Com cinco lâmpadas dá para escrever de 0 a 31, que são 2⁵ = 32 números.',
      gancho: 'E números gigantes?', rotulos: [{ t: 'Vale 16', em: 'a', d: 4, nota: 'A casa da esquerda vale o dobro da vizinha.' }, { t: 'Vale 4', em: 'l', d: 4, nota: 'Acesa, soma 4 ao total. Apagada, não soma nada.' }, { t: 'Vale 1', em: 'u', d: 4, nota: 'Acesa, o número é ímpar: é a única casa ímpar.' }],
      previsao: { pergunta: 'O binário 110 é igual a…', opcoes: ['6', '3'], certa: 0, porque: '4 + 2 + 0 = 6.' } },
    { trilho: 'A potência', quando: 'Da célula ao planeta', onde: 'Na régua de dez', titulo: ['Cada passo,', 'dez vezes.'], tom: 'aurora', lugar: cientifica, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma hemácia tem 0,000007 metro. A Terra, 13 000 000 metros de diâmetro. Zeros demais. Na notação científica, escreva um número de 1 a 10 vezes uma potência de dez: 7 × 10⁻⁶ e 1,3 × 10⁷. O expoente diz quantas casas a vírgula andou. Nesta régua, de uma marca à outra são cem vezes.',
      gancho: 'Para que lado a vírgula anda?', rotulos: [{ t: 'Hemácia', em: 'h', d: 4, nota: 'Expoente negativo: menor que 1, não menor que zero.' }, { t: 'Ovelha', em: 'o', d: 4, nota: 'Perto de 1 metro, que é 10⁰: o meio da régua.' }, { t: 'Terra', em: 't', d: 4, nota: 'Mais de doze passos de dez acima da hemácia.' }] },
    { trilho: 'A vírgula', quando: 'Ao multiplicar por 10', onde: 'Nas casas', titulo: ['Os algarismos', 'mudam de casa.'], tom: 'bancada', lugar: virgula, dura: 12, planos: plano, retrato: .5,
      texto: 'Vezes 10, e cada algarismo sobe uma casa: o 4 das unidades vira dezena. A vírgula fica parada, entre a unidade e o décimo. Por isso 4,56 × 10 = 45,6, e não 4,560: pôr um zero no fim não muda nada depois da vírgula. Dividir por 10 é o caminho de volta, uma casa para a direita.',
      gancho: 'E somar potências de dez?', rotulos: [{ t: 'A vírgula', em: 'v', d: 4, nota: 'Marca o ponto onde acabam as unidades inteiras.' }, { t: 'O 4', em: 'q', d: 4, nota: 'Foi unidade, depois dezena, e agora é centena.' }],
      previsao: { pergunta: '0,35 × 1000 é…', opcoes: ['350', '35'], certa: 0, porque: 'Três casas para a esquerda: 0,35 → 3,5 → 35 → 350.' } },
    { trilho: 'A soma', quando: 'Ao juntar potências', onde: 'Em blocos de cem', titulo: ['Somar não soma', 'o expoente.'], tom: 'campo', lugar: ordem, dura: 12, planos: plano, retrato: .5,
      texto: '10³ + 10² não é 10⁵. São mil mais cem: 1100. Cada bloco aqui vale cem: dez blocos e mais um. Expoente só se soma na multiplicação: 1000 × 100 = 100 000 = 10⁵. Para somar em notação científica, iguale as potências antes: 3 × 10⁴ + 5 × 10³ = 3 × 10⁴ + 0,5 × 10⁴ = 3,5 × 10⁴.',
      gancho: '', rotulos: [{ t: 'Mil: 10³', em: 'm', d: 4, nota: 'Dez blocos de cem, arrumados em duas fileiras.' }, { t: 'Cem: 10²', em: 'c', d: 4, nota: 'Só um bloco a mais: quase não muda o total.' }] },
  ],
  fecho: 'O algarismo diz quantos; o lugar diz de quê. Cada casa vale dez vezes a seguinte, e a potência de dez só dá nome a essa casa.',
};
