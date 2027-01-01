import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sqrt, max, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const encontro: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [4.5, -2.5] as P2, e: .38, X: [0, 7] as const, Y: [0, 6] as const }, p = cartesiano(v, K), A = varetas(v, 1, TB, .035), B = varetas(v, 1, TC, .035), P = pontos(v, 1, TA, .15), G = pontos(v, 1, TD, .11), T = placar(v, ['x + y = 5', 'x − y = 1', 'as duas: (3, 2)'], .38, '#ffffff', 8); A(0, no3(p(0, 5), .06), no3(p(5, 0), .06)); B(0, no3(p(1, 0), .07), no3(p(6.5, 5.5), .07)); let q: P2 = [3, 2]; v.ponto('a', () => no3(p(1, 4), .08)); v.ponto('b', () => no3(p(5.5, 4.5), .08)); v.ponto('s', () => no3(p(3, 2), .12));
  return t => { po(t); const { i, u } = passos(t, 12, .05, 3), s = min(1, u * 1.2); q = i === 0 ? [5 * s, 5 - 5 * s] : i === 1 ? [1 + 5 * s, 5 * s] : [3, 2]; G(0, no3(p(q[0], q[1]), .14), i < 2 ? 1 : 0); P(0, no3(p(3, 2), .12), i === 2 ? 1 : 0); T(i, v3(5.9, -3.05, .55)); };
};
const substitui: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .33, x0 = 3.95, Y = [-.65, -1.7], X = poligono(v, 4, TC, { opaco: .85 }), W = poligono(v, 4, TB, { opaco: .85 }), D = [0, 1].map(() => poligono(v, 4, TC, { opaco: .85 })), F = poligono(v, 4, TA, { opaco: .85 }), G = poligono(v, 4, TD, { opaco: .35, z: -.08 }), E = escritos(v, ['x', 'y', 'x', 'x', '3'], .32, '#1c2430', {}, 1.7), T = placar(v, ['x + y = 11 e y = 2x + 2', 'x + (2x + 2) = 11', '3x = 9: x = 3, y = 8'], .35, '#ffffff', 11); letreiros(v, [['11', x0 + 5.5 * e, Y[1] - .25, .1]], .3, '#ffffff', {}, 2); G(ret(x0, Y[1], 11 * e, .3)); v.ponto('x', () => v3(x0 + 1.5 * e, Y[0] + .5, .1)); v.ponto('y', () => v3(x0 + 9 * e, Y[0] + .5, .1)); v.ponto('t', () => v3(x0 + 8 * e, Y[1] + .25, .1));
  return t => { po(t); const { i } = passos(t, 12, .7, 3), a = i > 0; X(ret(x0 + .01, Y[0], 3 * e - .02, .5)); W(ret(x0 + 3 * e + .01, Y[0], 8 * e - .02, .5), !a); D.forEach((d, n) => d(ret(x0 + (3 + 3 * n) * e + .01, Y[0], 3 * e - .02, .5), a)); F(ret(x0 + 9 * e + .01, Y[0], 2 * e - .02, .5), a); const y = Y[0] + .25; E(0, v3(x0 + 1.5 * e, y, .12)); E(1, v3(x0 + 7 * e, y, .12), a ? 0 : 1); E(2, v3(x0 + 4.5 * e, y, .12), a ? 1 : 0); E(3, v3(x0 + 7.5 * e, y, .12), a ? 1 : 0); E(4, v3(x0 + 10 * e, y, .12), a ? 1 : 0); T(i, v3(5.8, -2.75, .6)); };
};
const cesta: Lugar = v => {
  const y = -2.6; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), mk = (n: 'maca' | 'banana', x: number, h: number, z: number) => { const g = v.grupoVazio({ em: [x, 0, z] }); criatura(v, n, n === 'maca' ? .5 : .7, { pai: g }, { contorno: .4, lustro: .7 }); encosta(g, h); return g; }, A = [[4.1, 0], [4.65, 0], [5.3, 1], [6.0, 1]].map(([x, k]) => mk(k ? 'banana' : 'maca', x, y + 1.35, -.3)), B = [[4.1, 0], [5.3, 1], [6.0, 1]].map(([x, k]) => mk(k ? 'banana' : 'maca', x, y + .6, 0)), N = placar(v, ['R$ 14'], .34, '#ffffff', 4), O = placar(v, ['R$ 10'], .34, '#ffffff', 4), S = poligono(v, 4, '#c98a4a', { opaco: 1, esp: .8, fio: 0, z: -.3 }), T = placar(v, ['as bananas são iguais', 'subtraia: uma maçã, R$ 4', 'banana: (10 − 4)/2 = R$ 3'], .33, '#ffffff', 11); S(ret(3.75, y + 1.25, 4.1, .1)); poligono(v, 4, '#c98a4a', { opaco: 1, esp: .8, fio: 0, z: 0 })(ret(3.75, y + .5, 4.1, .1)); N(0, v3(7.2, y + 1.65, .1)); O(0, v3(7.2, y + .85, .3)); v.ponto('m', () => v3(4.65, y + 1.85, -.3)); v.ponto('b', () => v3(5.65, y + 1.8, -.3)); v.ponto('c', () => v3(5.65, y + .85, 0));
  return t => { po(t); const { i } = passos(t, 12, .7, 3); [A[2], A[3], B[1], B[2], A[0], B[0]].forEach(g => g.scale.setScalar(i === 1 ? .55 : 1)); A[1].scale.setScalar(i === 1 ? 1.15 : 1); A[1].rotation.y = t * .5; T(i, v3(5.8, y + .2, 1.7)); };
};
const curva: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [5.7, -2.3] as P2, e: .42, X: [-3, 3] as const, Y: [-1, 5] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 120, TB, p, K.X, K.Y, .036), L = varetas(v, 1, TA, .032), P = pontos(v, 2, '#ffffff', .12), C = [2, -.25, -1], T = placar(v, ['y = x² e y = x + 2: dois', 'y = x² e y = x − 1/4: um', 'y = x² e y = x − 1: nenhum'], .33, '#ffffff', 12); G(x => x * x); let c = 2; const r = () => sqrt(max(0, 1 + 4 * c)) / 2; v.ponto('c', () => no3(p(-1.9, 3.6), .1)); v.ponto('a', () => no3(p(.5 + r(), .5 + r() + c), .1)); v.ponto('b', () => no3(p(.5 - r(), .5 - r() + c), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .5, 3, .35); c = mistura(C[i], C[j], k); const de = max(-3, -1 - c), ate = min(3, 5 - c); L(0, no3(p(de, de + c), .07), no3(p(ate, ate + c), .07)); const on = c >= -.26 ? 1 : 0; P(0, no3(p(.5 + r(), .5 + r() + c), .1), on); P(1, no3(p(.5 - r(), .5 - r() + c), .1), on); T(q, v3(5.8, -3.05, .55)); };
};
const ingressos: Lugar = v => {
  const y0 = -2.75; chao(v, y0 - .12, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), N = 20, P = [TB, TC].map(c => Array.from({ length: N }, () => poligono(v, 4, c, { opaco: .9, fio: .012 }))), c = (n: number): P2 => [4.2 + (n % 10) * .37, -.9 - Math.floor(n / 10) * .6], T = placar(v, ['20 meias: 200 reais', 'cada troca soma 10 reais', 'faltam 80: 8 inteiras e 12 meias'], .33, '#ffffff', 12); let q = 8; v.ponto('i', () => no3([c(3)[0] + .15, c(3)[1] + .42], .1)); v.ponto('m', () => no3([c(14)[0] + .15, c(14)[1] + .3], .1)); v.ponto('u', () => no3([c(9)[0] + .15, c(9)[1] + .42], .1));
  return t => { po(t); const { i, u } = passos(t, 13, .2, 3); q = i === 0 ? 0 : i === 1 ? Math.floor(min(8, u * 10)) : 8; for (let n = 0; n < N; n++) { const a = c(n), L = ret(a[0], a[1], .31, .45); P[0][n](L, n >= q); P[1][n](L, n < q); } T(i, v3(5.9, y0 + .5, .7)); };
};

export const sistemas: Mergulho = {
  id: 'summary-matematica-sistemas-de-equacoes', materia: 'matematica', orgaos: ['maca', 'banana'], nome: 'O ponto em comum',
  atos: [
    { trilho: 'O encontro', quando: 'Com duas condições', onde: 'No cruzamento', titulo: ['Vale para uma.', 'Vale para a outra?'], tom: 'ceu', lugar: encontro, dura: 12, planos: plano, retrato: .5,
      texto: 'x + y = 5 tem infinitas respostas: (1, 4), (2, 3)… Todas formam uma reta. x − y = 1 também forma a sua. Resolver o sistema é achar quem está nas duas ao mesmo tempo: o cruzamento, (3, 2). Testar só na primeira equação não basta. (1, 4) passa nela e falha na segunda.',
      gancho: 'Como achar sem desenhar?', rotulos: [{ t: 'x + y = 5', em: 'a', d: 4, nota: 'Cada ponto desta reta satisfaz a primeira equação.' }, { t: 'x − y = 1', em: 'b', d: 4, nota: 'Cada ponto desta outra satisfaz a segunda equação.' }, { t: '(3, 2)', em: 's', d: 4, nota: 'O único par que satisfaz as duas de uma vez.' }],
      previsao: { pergunta: '(4, 1) resolve esse sistema?', opcoes: ['sim', 'não'], certa: 1, porque: '4 + 1 = 5, mas 4 − 1 = 3, e não 1.' } },
    { trilho: 'A troca', quando: 'Com y isolado', onde: 'Em uma barra', titulo: ['Onde havia y,', 'ponha quem ele é.'], tom: 'bancada', lugar: substitui, dura: 12, planos: plano, retrato: .5,
      texto: 'x + y = 11, e y = 2x + 2. Então tire o y da barra e ponha 2x + 2 no lugar: mesmo comprimento. Ficou x + 2x + 2 = 11, com uma letra só. x = 3. Não pare aí: volte e ache y = 8. Use parênteses ao substituir. Em x − (2x + 2), o sinal de menos muda os dois termos.',
      gancho: 'E se nada estiver isolado?', rotulos: [{ t: 'x', em: 'x', d: 4, nota: 'Três unidades, mas isso só se descobre no fim.' }, { t: 'y, aberto', em: 'y', d: 4, nota: 'Dois pedaços iguais a x e mais duas unidades.' }, { t: 'Total 11', em: 't', d: 4, nota: 'Não muda com a troca: é o que permite a conta.' }] },
    { trilho: 'A eliminação', quando: 'Com termos iguais', onde: 'Em duas cestas', titulo: ['Tire uma cesta', 'da outra.'], tom: 'tarde', lugar: cesta, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas maçãs e duas bananas: 14 reais. Uma maçã e duas bananas: 10. A diferença entre as cestas é só uma maçã. Logo, ela custa 4. Subtrair as equações eliminou as bananas. Se os números não batem, multiplique uma equação inteira antes. Inteira: os dois lados, sem esquecer o resultado.',
      gancho: 'E quando há curva?', rotulos: [{ t: 'A diferença', em: 'm', d: 4, nota: 'A única fruta que está em uma cesta e não na outra.' }, { t: 'Se cancelam', em: 'b', d: 4, nota: 'Duas bananas em cima, que também estão embaixo.' }, { t: 'As mesmas', em: 'c', d: 4, nota: 'Ao subtrair, duas menos duas bananas dá zero.' }] },
    { trilho: 'A curva', quando: 'Com x ao quadrado', onde: 'Reta e parábola', titulo: ['Dois encontros,', 'um, ou nenhum.'], tom: 'noite', lugar: curva, dura: 13, planos: plano, retrato: .5,
      texto: 'Uma equação é parábola, a outra é reta. Iguale os dois y: x² = x + 2. É uma equação do 2º grau, com duas respostas: x = 2 e x = −1. Baixe a reta e os encontros se juntam, até ela só encostar. Mais abaixo, nenhum. Ache o y de cada x: a resposta são pares, (2, 4) e (−1, 1).',
      gancho: 'E em um problema de verdade?', rotulos: [{ t: 'A parábola', em: 'c', d: 4, nota: 'Todos os pontos em que y vale x ao quadrado.' }, { t: 'Um encontro', em: 'a', d: 4, nota: 'A raiz maior, com o y que corresponde a ela.' }, { t: 'O outro', em: 'b', d: 4, nota: 'A raiz menor: um par diferente, também válido.' }] },
    { trilho: 'Os ingressos', quando: 'Ao ler o enunciado', onde: 'Na bilheteria', titulo: ['Uma equação conta.', 'A outra paga.'], tom: 'aurora', lugar: ingressos, dura: 13, planos: plano, retrato: .5,
      texto: 'Foram 20 ingressos, meia a 10 e inteira a 20, e 280 reais. Duas frases, duas equações: i + m = 20, para a quantidade, e 20i + 10m = 280, para o dinheiro. Nunca misture as duas. De cabeça: só meias dariam 200; faltam 80, e cada troca soma 10. São 8 inteiras e 12 meias.',
      gancho: '', rotulos: [{ t: 'Inteiras', em: 'i', d: 4, nota: 'Cada uma entra com 1 na contagem e 20 no dinheiro.' }, { t: 'Meias', em: 'm', d: 4, nota: 'Cada uma entra com 1 na contagem e 10 no dinheiro.' }],
      previsao: { pergunta: 'Com 20 ingressos e 300 reais, são…', opcoes: ['10 inteiras', '15 inteiras'], certa: 0, porque: 'Faltam 100 dos 200: dez trocas de 10.' } },
  ],
  fecho: 'A solução precisa passar em todas as equações. Substitua ou elimine, volte para achar a outra letra e confira no enunciado.',
};
