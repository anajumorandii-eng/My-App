import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, regiao } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
/** Reta numérica com marcas e números. Devolve a posição de cada valor. */
export function reta(v: Vivo, x0: number, e: number, y: number, de: number, ate: number, numeros = true) {
  const x = (n: number) => x0 + n * e, L = varetas(v, 1, '#ffffff', .022), M = varetas(v, ate - de + 1, '#ffffff', .015); L(0, v3(x(de - .6), y, 0), v3(x(ate + .6), y, 0)); for (let n = de; n <= ate; n++) M(n - de, v3(x(n), y - .08, .01), v3(x(n), y + .08, .01));
  if (numeros) letreiros(v, Array.from({ length: ate - de + 1 }, (_, i) => [`${de + i}`.replace('-', '−'), x(de + i), y - .3, .05] as [string, number, number, number]), .21, '#ffffff', {}, 2); return x;
}
/** Ponta de intervalo: cheia quando o número entra, vazada quando não entra. */
export function ponta(v: Vivo, cor: string, fundo: string, r = .13) { const P = pontos(v, 1, cor, r), F = pontos(v, 1, fundo, r * .62); return (x: number, y: number, fechada: boolean, k = 1) => { P(0, v3(x, y, .1), k); F(0, v3(x, y, .1 + r * .8), fechada ? 0 : k); }; }

const giro: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), y = -1.4, x = reta(v, 5.9, .36, y, -6, 6), A = pontos(v, 1, TB, .15), B = pontos(v, 1, TC, .15), R = varetas(v, 2, '#ffffff', .012), T = placar(v, ['2 < 5', '−2 > −5: virou'], .42, '#ffffff', 8); let k0 = 0; const em = (n: number, h: number) => { const g = k0 * Math.PI; return v3(5.9 + n * .36 * Math.cos(g), y + h * Math.sin(g), .1); }; v.ponto('a', () => em(2, .6)); v.ponto('b', () => em(5, 1.2)); v.ponto('z', () => v3(x(0), y, .05));
  return t => { po(t); const { i, k, q } = passos(t, 10, .25, 2, .4); k0 = i ? 1 - k : k; A(0, em(2, .6)); B(0, em(5, 1.2)); R(0, v3(x(0), y, .05), em(2, .6)); R(1, v3(x(0), y, .05), em(5, 1.2)); T(q, v3(5.9, -2.75, .5)); };
};
const pontas: Lugar = v => {
  const F = '#30261f'; chao(v, -3.3, '#4c4038', F); const po = poeira(v, 80, '#ffe8c8', .016), y = -1.35, x = reta(v, 4.4, .44, y, -1, 7), B = varetas(v, 1, TA, .06), P = ponta(v, TA, F, .16), Q = ponta(v, TA, F, .16), T = placar(v, ['1 ≤ x ≤ 5   [1, 5]', '1 < x ≤ 5   ]1, 5]', '1 ≤ x < 5   [1, 5['], .38, '#ffffff', 10); B(0, v3(x(1), y, .05), v3(x(5), y, .05)); v.ponto('a', () => v3(x(1), y + .1, .1)); v.ponto('b', () => v3(x(5), y + .1, .1)); v.ponto('m', () => v3(x(3), y, .05));
  return t => { po(t); const { i } = passos(t, 12, .6, 3); P(x(1), y, i !== 1); Q(x(5), y, i !== 2); T(i, v3(5.8, -2.75, .5)); };
};
const ligas: Lugar = v => {
  const F = '#24243e'; chao(v, -3.3, '#3a3a5a', F); const po = poeira(v, 80, '#e4e0ff', .016), Y = [-.55, -1.3, -2.15], e = .42, x = reta(v, 4.55, e, Y[2], 0, 8), A = varetas(v, 1, TB, .05), B = varetas(v, 1, TC, .05), R = varetas(v, 2, TD, .07), D = varetas(v, 20, '#ffffff', .009), PA = ponta(v, TB, F), PB = ponta(v, TC, F), P1 = ponta(v, TD, F, .15), P2 = ponta(v, TD, F, .15), T = placar(v, ['x > 2 e x < 6: só o meio', 'x < 2 ou x > 6: as pontas'], .34, '#ffffff', 12); let i0 = 0; [2, 6].forEach((n, m) => { for (let s = 0; s < 10; s++) D(m * 10 + s, v3(x(n), Y[2] + s * .17, -.02), v3(x(n), Y[2] + (s + .5) * .17, -.02)); }); v.ponto('a', () => v3(x(i0 ? 1 : 7), Y[0], .05)); v.ponto('b', () => v3(x(i0 ? 7 : 1), Y[1], .05)); v.ponto('r', () => v3(x(i0 ? 7.3 : 4), Y[2], .05));
  return t => { po(t); const { i } = passos(t, 11, .1, 2); i0 = i; A(0, v3(x(2), Y[0], 0), v3(x(i ? -.6 : 8.6), Y[0], 0)); B(0, v3(x(6), Y[1], 0), v3(x(i ? 8.6 : -.6), Y[1], 0)); PA(x(2), Y[0], false); PB(x(6), Y[1], false); if (i) { R(0, v3(x(-.6), Y[2], .05), v3(x(2), Y[2], .05)); R(1, v3(x(6), Y[2], .05), v3(x(8.6), Y[2], .05)); } else { R(0, v3(x(2), Y[2], .05), v3(x(6), Y[2], .05)); R(1, v3(), v3(0, .01, 0), 0); } P1(x(2), Y[2], false); P2(x(6), Y[2], false); T(i, v3(5.9, -3.02, .5)); };
};
const escondido: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.9, -1.35] as P2, e: .48, X: [-4, 4] as const, Y: [-3, 3] as const }, p = cartesiano(v, K), G = grafico(v, 150, TB, p, K.X, K.Y, .036), U = varetas(v, 1, TA, .026), A = regiao(v, TD, p, K.X, K.Y, { opaco: .28, z: -.06 }), B = regiao(v, TD, p, K.X, K.Y, { opaco: .28, z: -.06 }), T = placar(v, ['1/x < 1', 'quem multiplica por x: x > 1', 'faltou a esquerda: x < 0'], .34, '#ffffff', 12); G(x => Math.abs(x) < .06 ? NaN : 1 / x); U(0, no3(p(-4, 1), .07), no3(p(4, 1), .07)); v.ponto('a', () => no3(p(2.5, .4), .1)); v.ponto('b', () => no3(p(-2, -.5), .1)); v.ponto('u', () => no3(p(3.4, 1), .1));
  return t => { po(t); const { i } = passos(t, 13, .9, 3); A([[1, 0, -1]], i > 0); B([[-1, 0, 0]], i > 1); T(i, v3(5.9, -3.1, .55)); };
};
const teto: Lugar = v => {
  const y = -2.75; chao(v, y, '#7a5a3a', '#523a24'); const po = poeira(v, 60, '#fff0d8', .014), h = .4, g = Array.from({ length: 5 }, (_, i) => { const q = v.grupoVazio({ em: [5.2, y + .24 + i * h, 0] }), b = criatura(v, 'caixa', .78, { pai: q }, { contorno: .4, lustro: .3 }); encosta(b, 0); return q; }), L = varetas(v, 3, TC, .05), M = varetas(v, 2, TA, .03), B = varetas(v, 3, '#8a6a44', .1), T = placar(v, ['20 + 45n ≤ 260', 'n ≤ 5,33', 'cabem 5 caixas'], .36, '#ffffff', 9); [-.55, 0, .55].forEach((d, i) => B(i, v3(5.2 + d, y + .1, -.45), v3(5.2 + d, y + .1, .45))); L(0, v3(4.0, y + 2.42, 0), v3(7.6, y + 2.42, 0)); M(0, v3(6.9, y, 0), v3(6.9, y + 2.38, 0)); v.ponto('t', () => v3(7.3, y + 2.42, 0)); v.ponto('c', () => v3(5.6, y + 1.2, .3)); v.ponto('b', () => v3(4.5, y + .1, .3));
  return t => { po(t); const { i, u } = passos(t, 14, .9, 2), n = i ? 5 : Math.min(5, Math.floor(u * 7)); g.forEach((q, m) => { q.visible = m < n; }); T(passos(t, 12, .9, 3).i, v3(5.75, y - .1, 1.2)); };
};

export const desigualdades: Mergulho = {
  id: 'summary-matematica-desigualdades', materia: 'matematica', orgaos: ['caixa'], nome: 'Maior, menor e as pontas',
  atos: [
    { trilho: 'O giro', quando: 'Ao trocar o sinal', onde: 'Em volta do zero', titulo: ['Vezes menos um:', 'a ordem inverte.'], tom: 'ceu', lugar: giro, dura: 11, planos: plano, retrato: .5,
      texto: 'O 2 está à esquerda do 5: 2 < 5. Multiplique os dois por −1. Eles giram em volta do zero e caem do outro lado: agora o −2 está à direita do −5. Então −2 > −5. Por isso o sinal da desigualdade vira quando se multiplica ou divide por número negativo. Somar e subtrair não gira nada.',
      gancho: 'E como se escreve a resposta?', rotulos: [{ t: 'O 2', em: 'a', d: 4, nota: 'Perto do zero: depois do giro, continua perto.' }, { t: 'O 5', em: 'b', d: 4, nota: 'Mais longe do zero: depois do giro, é o menor.' }, { t: 'Eixo do giro', em: 'z', d: 4, nota: 'O zero não sai do lugar quando se troca o sinal.' }],
      previsao: { pergunta: '−3x < 12 dá…', opcoes: ['x < −4', 'x > −4'], certa: 1, porque: 'Dividiu por −3, o sinal virou. Teste x = 0: 0 < 12.' } },
    { trilho: 'As pontas', quando: 'Ao marcar o intervalo', onde: 'Na reta dos reais', titulo: ['Cheia, entra.', 'Vazada, fica fora.'], tom: 'bancada', lugar: pontas, dura: 12, planos: plano, retrato: .5,
      texto: 'De 1 a 5, mas as pontas entram? Com ≤, a bolinha é cheia e o colchete abraça o número: [1, 5]. Com <, a bolinha é vazada e o colchete dá as costas: ]1, 5]. Entre as pontas há infinitos números, não só 2, 3 e 4. Se a questão pedir inteiros, aí sim você conta um por um.',
      gancho: 'E com duas condições?', rotulos: [{ t: 'Ponta esquerda', em: 'a', d: 4, nota: 'Cheia se o 1 satisfaz a condição; senão, vazada.' }, { t: 'Ponta direita', em: 'b', d: 4, nota: 'Infinito nunca tem ponta cheia: não é um número.' }, { t: 'Dentro', em: 'm', d: 4, nota: 'Inclui 2,7 e raiz de 5, e não apenas os inteiros.' }] },
    { trilho: 'E, ou', quando: 'Ao juntar condições', onde: 'Uma linha embaixo da outra', titulo: ['"E" é o que sobra.', '"Ou" é tudo que vale.'], tom: 'noite', lugar: ligas, dura: 11, planos: plano, retrato: .5,
      texto: 'Desenhe cada condição numa linha. "x > 2 e x < 6": só vale onde as duas barras existem ao mesmo tempo, entre 2 e 6. "x < 2 ou x > 6": vale onde existir pelo menos uma, e saem dois pedaços. Nunca escreva 6 < x < 2 para o segundo caso: nenhum número é maior que 6 e menor que 2.',
      gancho: 'Posso multiplicar por x?', rotulos: [{ t: 'Primeira', em: 'a', d: 4, nota: 'A condição de cima, desenhada sozinha na linha dela.' }, { t: 'Segunda', em: 'b', d: 4, nota: 'A outra condição, na mesma escala, logo abaixo.' }, { t: 'Resposta', em: 'r', d: 4, nota: 'Leia em pé, coluna por coluna: aqui vale ou não?' }] },
    { trilho: 'O escondido', quando: 'Ao multiplicar por x', onde: 'Em 1/x < 1', titulo: ['O x tem sinal,', 'e você não viu.'], tom: 'aurora', lugar: escondido, dura: 13, planos: plano, retrato: .5,
      texto: '1/x < 1. Quem multiplica por x conclui x > 1 e para aí. Mas x = −2 também serve: −0,5 é menor que 1. O erro foi multiplicar sem saber se x é positivo. O certo: traga tudo para um lado, (1 − x)/x < 0, e faça o quadro de sinais. Resposta: x < 0 ou x > 1.',
      gancho: 'E num problema de verdade?', rotulos: [{ t: 'x > 1', em: 'a', d: 4, nota: 'A parte que todo mundo encontra na primeira conta.' }, { t: 'x < 0', em: 'b', d: 4, nota: 'A parte esquecida: aqui a fração é negativa.' }, { t: 'Altura 1', em: 'u', d: 4, nota: 'A resposta são os x em que a curva está abaixo dela.' }] },
    { trilho: 'O teto', quando: 'Ao empilhar', onde: 'No depósito', titulo: ['Deu 5,33?', 'Cabem cinco.'], tom: 'campo', lugar: teto, dura: 14, planos: plano, retrato: .5,
      texto: 'O teto tem 260 cm. O estrado, 20. Cada caixa, 45. Quantas cabem? 20 + 45n ≤ 260, então n ≤ 5,33. Caixa não se corta: cabem 5. Arredonde para baixo quando há limite, e para cima quando é preciso cobrir todo mundo, como ônibus numa excursão. "No máximo" é ≤; "pelo menos" é ≥.',
      gancho: '', rotulos: [{ t: 'Teto', em: 't', d: 4, nota: 'O limite: a soma não pode passar de 260 cm.' }, { t: 'Caixas', em: 'c', d: 4, nota: 'Cada uma soma 45 cm: a parte que depende de n.' }, { t: 'Estrado', em: 'b', d: 4, nota: 'Os 20 cm fixos, mesmo sem nenhuma caixa em cima.' }],
      previsao: { pergunta: '130 alunos, ônibus de 40 lugares. Quantos ônibus?', opcoes: ['3', '4'], certa: 1, porque: '130/40 = 3,25, e ninguém pode ficar de fora.' } },
  ],
  fecho: 'Multiplicou por negativo, virou o sinal. Não multiplique por x sem saber o sinal dele. "E" é interseção, "ou" é união. E pense se a ponta entra.',
};
