import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { campo, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { passos } from '../pecasCiclo';
import { corda, mar, pontos } from '../pecasOnda';
import { TA, TB, TC, varetas } from '../pecasPlana';
import { rodaGigante } from './movimentoCircular';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), VT = 2 * PI;
const X0 = 3.95, W = 4.1;
const tracejada = (v: Parameters<Lugar>[0], cor: string) => { const L = varetas(v, 24, cor, .012); return (y: number) => { for (let i = 0; i < 24; i++) L(i, v3(X0 + i * W / 24, y, .02), v3(X0 + (i + .55) * W / 24, y, .02)); }; };

const desenha: Lugar = v => {
  const Y = -2.9, C = campo(v, Y, 13, true, 'cerejeira'), R = rodaGigante(v, 3.5, [4.55, Y, -.6]), c = R.centro(), x0 = c.x + R.R + .25, x1 = 8.25, L = corda(v, x0, x1, { cor: TC, r: .034, z: c.z }), H = varetas(v, 1, '#ffffff', .014), E = varetas(v, 1, '#ffffff', .012), A = varetas(v, 1, TA, .026); let a = 1; E(0, v3(c.x - R.R, c.y, c.z), v3(x1, c.y, c.z)); const p = () => v3(c.x + cos(a) * R.R, c.y + sin(a) * R.R, c.z); v.ponto('p', p); v.ponto('l', () => v3(x0 + 1.05, c.y + R.R * sin(a - 1.05 * 2.6), c.z)); v.ponto('e', () => v3(x1 - .15, c.y, c.z));
  return t => { C.passo(t); a = .5 * t + .3; R.gira(PI - a - R.a0); L(x => c.y + R.R * sin(a - (x - x0) * 2.6)); const q = p(); H(0, q, v3(x0, q.y, c.z)); A(0, c, q); };
};
const altura: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .55, y0 = -1.75, L = corda(v, X0, X0 + W, { cor: TB, r: .034 }), Z = varetas(v, 1, '#ffffff', .014), M = tracejada(v, TA), C = tracejada(v, TC), B = tracejada(v, TC), D = [[1, 0], [2, 0], [2, 1]], T = placar(v, ['sen x: de −1 a 1', '2 sen x: de −2 a 2', '2 sen x + 1: de −1 a 3'], .34, '#ffffff', 12); Z(0, v3(X0 - .1, y0, 0), v3(X0 + W + .1, y0, 0)); let A = 1, d = 0; v.ponto('m', () => v3(X0 + W, y0 + d * e, .05)); v.ponto('t', () => v3(X0 + W / 8 * 1, y0 + (d + A) * e, .05)); v.ponto('b', () => v3(X0 + W / 8 * 3, y0 + (d - A) * e, .05));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .15, 3, .35); A = mistura(D[i][0], D[j][0], k); d = mistura(D[i][1], D[j][1], k); L(x => y0 + e * (d + A * sin((x - X0) / W * 2 * VT))); M(y0 + d * e); C(y0 + (d + A) * e); B(y0 + (d - A) * e); T(q, v3(5.9, -3.08, .5)); };
};
const periodo: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), y0 = -1.25, e = .8, L = corda(v, X0, X0 + W, { cor: TC, r: .034, n: 220 }), Z = varetas(v, 1, '#ffffff', .014), C = cota(v, ['2π', 'π', '4π'], TA, .28, 3), T = placar(v, ['sen x: período 2π', 'sen 2x: período π', 'sen(x ÷ 2): período 4π'], .34, '#ffffff', 12), B = [1, 2, .5]; Z(0, v3(X0 - .1, y0, 0), v3(X0 + W + .1, y0, 0)); let b = 1; v.ponto('c', () => v3(X0 + W / 4 / b, y0 - .05, .05)); v.ponto('o', () => v3(X0, y0, .05)); v.ponto('f', () => v3(X0 + W / 2 / b, y0, .05));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .15, 3, .35); b = mistura(B[i], B[j], k); L(x => y0 + e * sin((x - X0) / W * 2 * VT * b)); C(X0, X0 + W / 2 / b, y0 - e - .15, q); T(q, v3(5.9, -3.05, .5)); };
};
const desloca: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), y0 = -1.25, e = .85, S = corda(v, X0, X0 + W, { cor: TC, r: .026 }), L = corda(v, X0, X0 + W, { cor: TB, r: .036, z: .08 }), Z = varetas(v, 2, '#ffffff', .014), P = pontos(v, 2, '#ffffff', .08), K = varetas(v, 1, TA, .03), T = placar(v, ['sen x', 'sen(x + 90°) = cos x'], .35, '#ffffff', 11); S(x => y0 + e * sin((x - X0) / W * 2 * VT)); Z(0, v3(X0 - .1, y0, 0), v3(X0 + W + .1, y0, 0)); Z(1, v3(X0, y0 - 1.05, 0), v3(X0, y0 + 1.1, 0)); let s = 0; const u = W / 8; v.ponto('s', () => v3(X0 + u * 5, y0 + e, .05)); v.ponto('c', () => v3(X0 + u * 5 - s * u, y0 + e - .02, .1)); v.ponto('o', () => v3(X0, y0 + e * s, .1));
  return t => { po(t); const { i, k, q } = passos(t, 10, .35, 2, .4); s = i ? 1 - k : k; L(x => y0 + e * sin((x - X0) / W * 2 * VT + s * PI / 2)); P(0, v3(X0 + u * 5, y0 + e, .05)); P(1, v3(X0 + u * 5 - s * u, y0 + e, .12)); K(0, v3(X0 + u * 5, y0 + e, .1), v3(X0 + u * 5 - s * u, y0 + e, .1), s > .05 ? 1 : 0); T(q, v3(5.9, -2.85, .5)); };
};
const mare: Lugar = v => {
  const y0 = -2.0, e = .42, uT = { value: 0 }, po = poeira(v, 80, '#ffffff', .016), M = mar(v, { w: 34, d: 22, em: [5, y0, -3], altura: 'float altura(vec2 p) { return .035 * sin(p.x * 1.7 + uT) + .025 * sin(p.y * 2.3 + p.x * .6 - uT * .8); }', amp: .06, uniforms: { uT }, cabeca: 'uniform float uT;', cor: '#1f7fb0' }), N = v.grupoVazio({ em: [6.15, 0, -.6], gira: [0, .35, 0] }); criatura(v, 'navio', 3.1, { pai: N }, { relevo: .02, contorno: .35, borda: '#ffffff', lustro: .6 }); encosta(N, y0 - .22); const ny = N.position.y, R = varetas(v, 1, '#e8d8c0', .05), K = varetas(v, 3, '#ffffff', .024), x = 3.95, z = 1.0, H = [3, 2, 1].map((n, i) => { const p = placar(v, [`${n} m`], .22, '#ffffff', 4); const y = y0 + (n - 2) * e; K(i, v3(x - .12, y, z + .05), v3(x + .12, y, z + .05)); return () => p(0, v3(x + .42, y + .02, z + .05)); }), T = placar(v, ['0 h: 2 m', '3 h: 3 m', '6 h: 2 m', '9 h: 1 m'], .36, '#ffffff', 7); R(0, v3(x, y0 - 1.2, z), v3(x, y0 + .85, z)); v.ponto('a', () => v3(x, y0 + e, z)); v.ponto('b', () => v3(x, y0 - e, z)); v.ponto('n', () => v3(6.2, y0 + .9 + e * d0, -.3)); let d0 = 0;
  return t => { po(t); uT.value = t * 1.3; const h = fase(t, 20, .2) * 12; d0 = sin(h / 12 * VT); M.position.y = y0 + e * d0; N.position.y = ny + e * d0; N.rotation.z = .015 * sin(t * .9); H.forEach(f => f()); T(Math.round(h / 3) % 4, v3(6.3, y0 + .1 + e * d0, 1.9)); };
};

export const funcoesTrigo: Mergulho = {
  id: 'summary-matematica-funcoes-trigonometricas', materia: 'matematica', orgaos: ['roda-gigante', 'cerejeira', 'navio'], nome: 'A roda vira onda',
  atos: [
    { trilho: 'O traço', quando: 'Ao girar a roda', onde: 'Com uma caneta na cabine', titulo: ['A roda gira.', 'A onda sai.'], tom: 'tarde', lugar: desenha, dura: 13, planos: plano, retrato: .6,
      texto: 'Siga a altura de uma cabine e anote, lado a lado, a cada instante. Sai uma onda: é o gráfico do seno. Ela vai de −1 a 1, passa pelo zero no meio da roda e chega ao máximo no topo, em 90°. Depois de uma volta, 360° ou 2π, tudo se repete. Giro igual vira onda que se repete.',
      gancho: 'E se a roda for maior?', rotulos: [{ t: 'Cabine', em: 'p', d: 4, nota: 'A altura dela é o valor do seno naquele instante.' }, { t: 'Gráfico', em: 'l', d: 4, nota: 'Guarda as alturas passadas, na ordem em que vieram.' }, { t: 'Linha do meio', em: 'e', d: 4, nota: 'A altura do centro, onde o seno vale zero.' }] },
    { trilho: 'A altura', quando: 'Ao mudar A e D', onde: 'Em A·sen x + D', titulo: ['Um estica.', 'O outro ergue.'], tom: 'ceu', lugar: altura, dura: 12, planos: plano, retrato: .5,
      texto: 'O número que multiplica o seno é a amplitude: quanto a onda sobe e desce a partir do meio. O que soma por fora ergue a onda inteira. Em 2·sen x + 1, o meio está em 1, e ela vai de −1 a 3. A amplitude é 2, não 3: metade da distância entre o máximo e o mínimo.',
      gancho: 'E para apertar a onda?', rotulos: [{ t: 'Meio', em: 'm', d: 4, nota: 'A média entre máximo e mínimo: é o valor de D.' }, { t: 'Máximo', em: 't', d: 4, nota: 'É o meio mais a amplitude, ou seja, D + A.' }, { t: 'Mínimo', em: 'b', d: 4, nota: 'É o meio menos a amplitude, ou seja, D − A.' }],
      previsao: { pergunta: 'Uma onda vai de 4 a 10. A amplitude é…', opcoes: ['3', '6'], certa: 0, porque: '(10 − 4) ÷ 2 = 3, e o meio fica em 7.' } },
    { trilho: 'O período', quando: 'Ao multiplicar o x', onde: 'Em sen(Bx)', titulo: ['B maior,', 'onda mais curta.'], tom: 'noite', lugar: periodo, dura: 12, planos: plano, retrato: .5,
      texto: 'O número que multiplica o x age ao contrário do que parece. Em sen 2x, o ângulo corre duas vezes mais rápido, e a onda fecha na metade do espaço: período π. Em sen(x/2), demora o dobro: 4π. A conta é T = 2π ÷ B. Amplitude e meio não mudam: só aperta ou estica para os lados.',
      gancho: 'E se eu somar dentro?', rotulos: [{ t: 'Um ciclo', em: 'c', d: 4, nota: 'Uma subida, uma descida e a volta ao meio.' }, { t: 'Começo', em: 'o', d: 4, nota: 'Parte do zero, subindo. Serve de referência.' }, { t: 'Recomeço', em: 'f', d: 4, nota: 'Passa pelo meio de novo, e também subindo.' }] },
    { trilho: 'A fase', quando: 'Ao empurrar a onda', onde: 'Um quarto de ciclo', titulo: ['O cosseno é', 'um seno adiantado.'], tom: 'campo', lugar: desloca, dura: 10, planos: plano, retrato: .5,
      texto: 'Some 90° dentro do seno, e a onda anda para a esquerda. O máximo chega antes: no zero, ela já vale 1. Essa é a onda do cosseno. Seno e cosseno têm a mesma forma, com partidas diferentes. Somar dentro desliza para a esquerda; subtrair, para a direita. Somar fora é que ergue.',
      gancho: 'Onde isso aparece de verdade?', rotulos: [{ t: 'Seno', em: 's', d: 4, nota: 'A onda de referência, que fica parada no lugar.' }, { t: 'A que anda', em: 'c', d: 4, nota: 'Mesma altura e mesmo período, só que antes.' }, { t: 'No zero', em: 'o', d: 4, nota: 'O seno parte de 0, e o cosseno parte de 1.' }] },
    { trilho: 'A maré', quando: 'Ao longo de doze horas', onde: 'No porto', titulo: ['O mar sobe', 'e desce em seno.'], tom: 'aurora', lugar: mare, dura: 20, planos: plano, retrato: .5,
      texto: 'No porto, a água vai de 1 m a 3 m e se repete a cada 12 horas. Meio: 2. Amplitude: 1. B = 2π ÷ 12 = π/6. Então h(t) = 2 + sen(πt/6), com a água subindo a partir do meio em t = 0. Às 3 h, máximo; às 9 h, mínimo. Com máximo, mínimo e período, você monta a função de qualquer coisa que vai e volta.',
      gancho: '', rotulos: [{ t: 'Maré alta: 3 m', em: 'a', d: 4, nota: 'Acontece às 3 horas, um quarto do período.' }, { t: 'Maré baixa: 1 m', em: 'b', d: 4, nota: 'Acontece às 9 horas, seis horas depois da alta.' }, { t: 'Navio', em: 'n', d: 4, nota: 'Só entra quando a água passa da altura que ele pede.' }],
      previsao: { pergunta: 'Nesse porto, qual é a altura da água às 15 h?', opcoes: ['3 m', '1 m'], certa: 0, porque: '15 − 12 = 3: repete a altura das 3 h, o máximo.' } },
  ],
  fecho: 'Em A·sen(Bx + C) + D: A é a amplitude, D é o meio, o período é 2π ÷ B e C desliza a onda. Com máximo, mínimo e período, a função está montada.',
};
