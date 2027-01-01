import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { TA, TB, TC, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const tres: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), C: P2[] = [[4.45, -1.2], [5.9, -1.2], [7.35, -1.2]], F = C.map(() => poligono(v, 4, '#ffffff', { opaco: .08, fio: .016, z: -.08 })), A = varetas(v, 3, TB, .035), B = varetas(v, 3, TC, .03), P = pontos(v, 1, TA, .13), R = .55, a = .6, T = placar(v, ['cruzam: uma solução', 'a mesma reta: infinitas', 'paralelas: nenhuma'], .36, '#ffffff', 10); C.forEach(([x, y], i) => { F[i]([[x - .64, y - .64], [x + .64, y - .64], [x + .64, y + .64], [x - .64, y + .64]]); const d = i === 2 ? .2 : 0; A(i, v3(x - R, y - R * a + d, .03), v3(x + R, y + R * a + d, .03)); if (i === 0) B(i, v3(x - R, y + R * a, .05), v3(x + R, y - R * a, .05)); else B(i, v3(x - R, y - R * a - d, .05), v3(x + R, y + R * a - d, .05)); }); P(0, v3(C[0][0], C[0][1], .08)); letreiros(v, [['uma', C[0][0], -2.1, .1], ['infinitas', C[1][0], -2.1, .1], ['nenhuma', C[2][0], -2.1, .1]], .25, '#ffffff', {}, 4); C.forEach((c, i) => v.ponto('abc'[i], () => v3(c[0], c[1] + .64, .1)));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 3); P(0, v3(C[0][0], C[0][1], .08), i === 0 ? 1 + .3 * Math.sin(u * 20) : 1); T(i, v3(5.9, -2.75, .6)); };
};
const criterio: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), K = { em: [4.3, -2.35] as P2, e: .42, X: [0, 7] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), A = varetas(v, 1, TB, .035), B = varetas(v, 1, TC, .035), P = pontos(v, 1, TA, .13), M = [-1, .2, .5], T = placar(v, ['inclinações diferentes: det ≠ 0', 'quase iguais: cruzam longe', 'iguais: det = 0'], .34, '#ffffff', 12), Y = (x: number) => 1 + .5 * x; A(0, no3(p(0, 1), .06), no3(p(7, 4.5), .06)); let m = -1; const B0 = 3.4, x = () => (B0 - 1) / (.5 - m); v.ponto('a', () => no3(p(.8, 1.4), .08)); v.ponto('b', () => no3(p(.7, B0 + m * .7), .08)); v.ponto('s', () => { const q = min(6.8, x()); return no3(p(q, Y(q)), .1); });
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .8, 3, .4); m = mistura(M[i], M[j], k); const ate = m > 0 ? min(7, (5 - B0) / m) : min(7, B0 / -m); B(0, no3(p(0, B0), .07), no3(p(ate, B0 + m * ate), .07)); const c = m < .49 ? x() : 99; P(0, no3(p(c, Y(c)), .1), c < 7 ? 1 : 0); T(q, v3(5.8, -2.95, .55)); };
};
const duvida: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.5, -2.4] as P2, e: .42, X: [0, 6] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), A = varetas(v, 1, TB, .04), B = varetas(v, 1, TC, .03), T = placar(v, ['x + y = 2 e 2x + 2y = 7: nenhuma', 'x + y = 2 e 2x + 2y = 4: infinitas', 'nos dois casos, det = 0'], .32, '#ffffff', 14), D = [3.5, 2, 2]; A(0, no3(p(0, 2), .06), no3(p(2, 0), .06)); let d = 3.5; v.ponto('a', () => no3(p(.3, 1.7), .08)); v.ponto('b', () => no3(p(d * .6, d * .4), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .5, 3, .4); d = mistura(D[i], D[j], k); B(0, no3(p(0, d), .09), no3(p(d, 0), .09)); T(q, v3(5.8, -3.0, .55)); };
};
const degraus: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), M = [[['x', '+ y', '+ z', '= 6'], ['x', '+ 2y', '+ 3z', '= 14'], ['x', '+ 4y', '+ 9z', '= 36']], [['x', '+ y', '+ z', '= 6'], ['', 'y', '+ 2z', '= 8'], ['', '3y', '+ 8z', '= 30']], [['x', '+ y', '+ z', '= 6'], ['', 'y', '+ 2z', '= 8'], ['', '', '2z', '= 6']]], E = M.map(m => escritos(v, m.flat().map(s => s || ' '), .4, '#ffffff', {}, 2.2)), X = [4.25, 5.2, 6.3, 7.4], Y = [-.45, -1.15, -1.85], S = [0, 1, 2].map(() => poligono(v, 4, TA, { opaco: .22, fio: 0, z: -.06 })), T = placar(v, ['três letras em cada linha', 'sem x nas linhas de baixo', 'z = 3, y = 2, x = 1'], .36, '#ffffff', 11); let q = 2; v.ponto('z', () => v3(X[2] + .35, Y[2] + .12, .1)); v.ponto('y', () => v3(X[1] - .25, Y[1] + .12, .1)); v.ponto('x', () => v3(X[0], Y[0] + .1, .1));
  return t => { po(t); const { i } = passos(t, 13, .9, 3); q = i; E.forEach((e, n) => { for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) e(a * 4 + b, v3(X[b], Y[a], .1), n === q ? 1 : 0); }); S.forEach((s, a) => { const x = X[q === 0 ? 0 : q === 1 ? min(1, a) : a] - .42; s([[x, Y[a] - .3], [7.85, Y[a] - .3], [7.85, Y[a] + .3], [x, Y[a] + .3]]); }); T(i, v3(5.9, -2.7, .6)); };
};
const terceira: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [4.4, -2.4] as P2, e: .42, X: [0, 6] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), A = varetas(v, 2, TB, .03), C = varetas(v, 1, TC, .035), P = pontos(v, 1, TA, .14), T = placar(v, ['a terceira passa no ponto: uma solução', 'a terceira não passa: nenhuma'], .32, '#ffffff', 15), D = [4, 5.2]; A(0, no3(p(0, 0), .05), no3(p(5, 5), .05)); A(1, no3(p(0, 2), .06), no3(p(6, 2), .06)); let d = 5.2; v.ponto('s', () => no3(p(2, 2), .1)); v.ponto('c', () => no3(p(d - .8, .8), .1)); v.ponto('a', () => no3(p(4.4, 4.4), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .4, 2, .4); d = mistura(D[i], D[j], k); C(0, no3(p(d > 5 ? d - 5 : 0, min(5, d)), .08), no3(p(d, 0), .08)); P(0, no3(p(2, 2), .1), 1); T(q, v3(5.8, -3.0, .55)); };
};

export const discussaoSistemas: Mergulho = {
  id: 'summary-matematica-discussao-de-sistemas-lineares', materia: 'matematica', orgaos: [], nome: 'Uma, nenhuma ou infinitas',
  atos: [
    { trilho: 'Os três casos', quando: 'Antes de resolver', onde: 'Em três quadros', titulo: ['Cruzam, coincidem', 'ou nunca se tocam.'], tom: 'ceu', lugar: tres, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas retas só podem fazer três coisas. Cruzar em um ponto: o sistema é determinado. Ser a mesma reta: indeterminado, com infinitas soluções. Ficar paralelas: impossível. Exatamente duas soluções, nunca: retas não se cruzam duas vezes. Discutir um sistema é dizer em qual caso ele cai, sem precisar resolver.',
      gancho: 'Dá para saber só pelos números?', rotulos: [{ t: 'Determinado', em: 'a', d: 4, nota: 'Um cruzamento: um par de valores e nenhum outro.' }, { t: 'Indeterminado', em: 'b', d: 4, nota: 'Duas equações que dizem exatamente a mesma coisa.' }, { t: 'Impossível', em: 'c', d: 4, nota: 'Duas exigências que se contradizem: nada serve.' }],
      previsao: { pergunta: 'Um sistema linear pode ter exatamente 2 soluções?', opcoes: ['sim', 'não'], certa: 1, porque: 'Zero, uma ou infinitas. Não existe outro caso.' } },
    { trilho: 'O critério', quando: 'Ao inclinar a reta', onde: 'No cruzamento', titulo: ['Inclinações diferentes', 'sempre se cruzam.'], tom: 'tarde', lugar: criterio, dura: 13, planos: plano, retrato: .5,
      texto: 'Olhe só os coeficientes, sem os resultados. Se as inclinações são diferentes, as retas se cruzam, nem que seja longe: determinante diferente de zero, solução única. Quando as inclinações ficam iguais, o cruzamento foge para o infinito, e o determinante é zero. Esse critério exige o mesmo número de equações e letras.',
      gancho: 'E zero quer dizer impossível?', rotulos: [{ t: 'Fixa', em: 'a', d: 4, nota: 'A primeira equação: não muda durante a cena.' }, { t: 'Móvel', em: 'b', d: 4, nota: 'A segunda: só a inclinação dela vai mudando.' }, { t: 'Cruzamento', em: 's', d: 4, nota: 'Foge para longe quando as inclinações se igualam.' }] },
    { trilho: 'A dúvida', quando: 'Com det = 0', onde: 'Entre dois casos', titulo: ['Zero não diz', 'que é impossível.'], tom: 'noite', lugar: duvida, dura: 13, planos: plano, retrato: .5,
      texto: 'x + y = 2 e 2x + 2y = 7. O determinante é zero. Dobre a primeira: 2x + 2y = 4. Mas a outra diz 7: contradição, nenhuma solução. Troque o 7 por 4 e a segunda vira cópia da primeira: infinitas. O determinante é zero nos dois casos. Ele só avisa que não há solução única. Quem decide são os resultados.',
      gancho: 'E com três letras?', rotulos: [{ t: 'x + y = 2', em: 'a', d: 4, nota: 'A primeira reta, parada durante toda a cena.' }, { t: 'A segunda', em: 'b', d: 4, nota: 'Mesma inclinação: ou é paralela, ou é a mesma.' }],
      previsao: { pergunta: 'det = 0 garante sistema impossível?', opcoes: ['sim', 'não'], certa: 1, porque: 'Pode ser indeterminado. Falta olhar os resultados.' } },
    { trilho: 'A escada', quando: 'Com três equações', onde: 'Linha a linha', titulo: ['Uma letra a menos', 'em cada degrau.'], tom: 'aurora', lugar: degraus, dura: 13, planos: plano, retrato: .5,
      texto: 'Tire a primeira linha das outras: o x some. Agora tire três vezes a segunda da terceira: o y some. Sobrou 2z = 6, e z = 3. Suba os degraus: y = 2, x = 1. Se a última linha virar 0 = 5, é impossível. Se virar 0 = 0, sobrou liberdade: infinitas. O escalonamento resolve e discute de uma vez.',
      gancho: 'E com equações de sobra?', rotulos: [{ t: '3ª linha', em: 'z', d: 4, nota: 'O último degrau: quando sobra só o z, resolve-se na hora.' }, { t: '2ª linha', em: 'y', d: 4, nota: 'Com z já conhecido, aqui sobra apenas o y.' }, { t: '1ª linha', em: 'x', d: 4, nota: 'A última a ser usada: com y e z, sai o x.' }] },
    { trilho: 'A terceira', quando: 'Com uma a mais', onde: 'No mesmo ponto', titulo: ['Três retas.', 'Um ponto só?'], tom: 'campo', lugar: terceira, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas letras e três equações. As duas primeiras já se cruzam em um ponto. A terceira pode passar bem ali, e tudo continua certo. Ou pode desviar um pouco, e nenhum ponto serve às três. Ter mais equações que letras não garante impossível: resolva com duas e teste na terceira.',
      gancho: '', rotulos: [{ t: 'O ponto', em: 's', d: 4, nota: 'Solução das duas primeiras: falta testar na terceira.' }, { t: 'A terceira', em: 'c', d: 4, nota: 'Basta sair um pouco do ponto para estragar tudo.' }, { t: 'Uma das duas', em: 'a', d: 4, nota: 'Junto com a horizontal, ela já decide o ponto.' }] },
  ],
  fecho: 'Zero, uma ou infinitas. Determinante diferente de zero garante uma só; se for zero, escalone e leia a última linha.',
};
