import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { ciclo, passos } from '../pecasCiclo';
import { abreFecha } from './cubosBlocos';
import { TA, TB, TC, TD, no3, poligono, polar, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
const cx = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const empilha: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), o: P2 = [4.35, -2.4], R = 2.5, a = 32 * G, F = [poligono(v, 3, TB, { opaco: .45 }), poligono(v, 3, TA, { opaco: .45, z: .03 })], A = varetas(v, 1, TC, .055), B = varetas(v, 1, TD, .055), N = varetas(v, 16, '#ffffff', .012), S = [setor(v, TB), setor(v, TA)], T = placar(v, ['sen(a + b) = sen a cos b + cos a sen b'], .29, '#ffffff', 20); let P: P2 = o, Q: P2 = o; v.ponto('a', () => no3([P[0], (o[1] + Q[1]) / 2], .1)); v.ponto('b', () => no3([P[0], (P[1] + Q[1]) / 2], .1)); v.ponto('p', () => no3(P, .1));
  return t => { po(t); const b = (30 + 8 * sin(t * .45)) * G; P = polar(o, R, a + b); Q = polar(o, R * cos(b), a); F[0]([o, [Q[0], o[1]], Q]); F[1]([o, Q, P]); A(0, no3([P[0], o[1]], .12), no3([P[0], Q[1]], .12)); B(0, no3([P[0], Q[1]], .12), no3(P, .12)); for (let i = 0; i < 16; i++) { const x = (k: number) => mistura(P[0], Q[0], k); N(i, no3([x(i / 16), Q[1]], .12), no3([x((i + .55) / 16), Q[1]], .12)); } S[0](o, .6, 0, a); S[1](o, .75, a, a + b); T(0, v3(5.9, -3.05, .5)); };
};
const esquadros: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), o: P2 = [4.7, -2.5], L = 1.65, M = 2.05, F = [poligono(v, 3, TB, { opaco: .42 }), poligono(v, 3, TC, { opaco: .42, z: .06 })], S = setor(v, TA, { z: .16 }), R = varetas(v, 1, TA, .04), T = placar(v, ['45° + 30° = 75°: seno 0,97', '45° − 30° = 15°: seno 0,26'], .32, '#ffffff', 14); F[0]([o, [o[0] + L, o[1]], [o[0] + L, o[1] + L]]); const u: P2 = [cos(PI / 4), sin(PI / 4)], n: P2 = [-u[1], u[0]], H = M * Math.tan(30 * G); let p: P2 = o, k0 = 1; v.ponto('a', () => no3([o[0] + L * .75, o[1] + .3], .1)); v.ponto('b', () => no3([o[0] + u[0] * M * .7 + n[0] * H * .3 * k0, o[1] + u[1] * M * .7 + n[1] * H * .3 * k0], .1)); v.ponto('c', () => no3(polar(o, 2.1, (45 + 30 * k0) * G), .1));
  return t => { po(t); const { i, k, q } = passos(t, 10, .15, 2, .3); k0 = cos(PI * (i ? 1 - k : k)); const b: P2 = [o[0] + u[0] * M, o[1] + u[1] * M]; p = [b[0] + n[0] * H * k0, b[1] + n[1] * H * k0]; F[1]([o, b, p]); S(o, .55, 0, (45 + Math.atan(Math.tan(30 * G) * k0) / G) * G); R(0, no3(o, .12), no3(p, .12)); T(q, v3(5.9, -3.05, .5)); };
};
const dobro: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), R = 2.15, a = 35 * G, w = R * sin(a), h = R * cos(a), A: P2 = [5.9, -.5], y = A[1] - h, F = [poligono(v, 3, TB, { opaco: .55 }), poligono(v, 3, TC, { opaco: .55 })], S = setor(v, TA), T = placar(v, ['área = ½ × sen 2a', 'área = sen a × cos a'], .33, '#ffffff', 11); F[0]([A, [A[0] - w, y], [A[0], y]]); let m = v3(); v.ponto('a', () => no3([A[0], A[1] - .1])); v.ponto('l', () => no3([A[0] - w * .55, A[1] - h * .55])); v.ponto('m', () => m);
  return t => { po(t); const k = abreFecha(t, 11, .55), x = A[0] - w * k, c = A[1] - h / 2, s = cos(PI * k), P: P2[] = [[x, c + h / 2 * s], [x, c - h / 2 * s], [x + w, c - h / 2 * s]], z = .05 + .5 * sin(PI * k), Q: P2[] = k > .999 ? [[A[0] - w, y], [A[0] - w, A[1]], [A[0], A[1]]] : P; F[1](Math.abs(s) < .01 ? P.map(([e, f], i) => [e, f + (i ? -.01 : .01)] as P2) : Q); F[1].M.position.z = z; m = v3((Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3, z + .1); S(A, .42, -PI / 2 - a, -PI / 2 + (k < .02 ? a : 0)); T(k > .5 ? 1 : 0, v3(5.6, -2.95, .5)); };
};
const diferenca: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), s = 2.15, a = 30 * G, c = s * cos(a), d = s * sin(a), o: P2 = [4.3, -2.45], F = [poligono(v, 6, TB, { opaco: .55 }), poligono(v, 4, TC, { opaco: .6, z: .04 })], T = placar(v, ['cos 2a = cos²a − sen²a', 'cos 2a = 2cos²a − 1', 'cos 2a = 1 − 2sen²a', 'a = 30°: 0,75 − 0,25 = 0,5'], .33, '#ffffff', 13); let x = 0; v.ponto('b', () => v3(o[0] + c * .3, o[1] + c * .45, .1)); v.ponto('s', () => v3(o[0] + c - d / 2 + x, o[1] + c - d / 2, .1)); v.ponto('v', () => v3(o[0] + c - d * .25, o[1] + c - d * .9, .05)); F[0]([o, [o[0] + c, o[1]], [o[0] + c, o[1] + c - d], [o[0] + c - d, o[1] + c - d], [o[0] + c - d, o[1] + c], [o[0], o[1] + c]]);
  return t => { po(t); x = 1.45 * abreFecha(t, 12, .5); F[1](cx(o[0] + c - d + x, o[1] + c - d, d, d)); T(passos(t, 16, .05, 4).q, v3(5.9, -3.0, .5)); };
};
const metade: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), c: P2 = [5.8, -1.35], R = 1.4, p = ciclo(v, c, R), A = varetas(v, 1, TA, .034), B = varetas(v, 1, TC, .034), K = varetas(v, 1, TB, .055), S = [setor(v, TA, { opaco: .45 }), setor(v, TC)], X = [80, 160, 240, 320], T = placar(v, ['a = 80°: metade 40°, cos +', 'a = 160°: metade 80°, cos +', 'a = 240°: metade 120°, cos −', 'a = 320°: metade 160°, cos −'], .31, '#ffffff', 15); let w: P2 = c, m: P2 = c; v.ponto('a', () => no3(w)); v.ponto('m', () => no3(m)); v.ponto('k', () => no3([(m[0] + c[0]) / 2, c[1]]));
  return t => { po(t); const { i, j, k, q } = passos(t, 16, .25, 4, .3), a = mistura(X[i], X[j], k) * G; w = p(a); m = p(a / 2); A(0, no3(c, .06), no3(w, .06)); B(0, no3(c, .07), no3(m, .07)); K(0, no3(c, .09), no3([m[0], c[1]], .09)); S[0](c, .62, 0, a); S[1](c, .4, 0, a / 2); T(q, v3(5.8, -3.05, .5)); };
};

export const transformacoesTrigo: Mergulho = {
  id: 'summary-matematica-transformacoes-trigonometricas', materia: 'matematica', orgaos: [], nome: 'Somar ângulos tem preço',
  atos: [
    { trilho: 'A soma', quando: 'Ao empilhar triângulos', onde: 'Sobre o mesmo canto', titulo: ['Um ângulo em cima', 'do outro.'], tom: 'ceu', lugar: empilha, dura: 14, planos: plano, retrato: .5,
      texto: 'Apoie o triângulo do ângulo b sobre o lado inclinado do triângulo de a. A ponta está a 1 do canto, no ângulo a + b: a altura dela é sen(a + b). Essa altura tem dois pedaços: sen a·cos b embaixo e cos a·sen b em cima. Some, e está pronta a fórmula. Por isso sen(a + b) não é sen a + sen b.',
      gancho: 'Dá para usar com os esquadros?', rotulos: [{ t: 'sen a · cos b', em: 'a', d: 4, nota: 'A altura até onde o segundo triângulo se apoia.' }, { t: 'cos a · sen b', em: 'b', d: 4, nota: 'O que ainda falta subir, do apoio até a ponta.' }, { t: 'Ponta', em: 'p', d: 4, nota: 'Está a 1 do canto, no ângulo somado a + b.' }],
      previsao: { pergunta: 'sen 90° é igual a sen 60° + sen 30°?', opcoes: ['sim', 'não'], certa: 1, porque: '0,87 + 0,5 dá 1,37, e seno nenhum passa de 1.' } },
    { trilho: 'Os esquadros', quando: 'Ao virar um deles', onde: 'Sobre a mesa', titulo: ['Para cima, 75.', 'Para baixo, 15.'], tom: 'bancada', lugar: esquadros, dura: 10, planos: plano, retrato: .5,
      texto: 'Um esquadro de 45° e outro de 30°. Encoste o segundo por cima: 75°. Vire-o por baixo: 15°. São ângulos fora da tabela, mas feitos de ângulos que estão nela. sen 15° = sen 45°·cos 30° − cos 45°·sen 30° = (√6 − √2)/4, perto de 0,26. No seno, o sinal do meio acompanha; no cosseno, inverte.',
      gancho: 'E se os dois forem iguais?', rotulos: [{ t: 'Esquadro de 45', em: 'a', d: 4, nota: 'Fica parado e serve de apoio para o outro.' }, { t: 'Esquadro de 30', em: 'b', d: 4, nota: 'Por cima, soma; virado por baixo, subtrai.' }, { t: 'Resultado', em: 'c', d: 4, nota: 'O lado que fecha o ângulo de 75 ou de 15 graus.' }] },
    { trilho: 'O dobro', quando: 'Ao abrir o isósceles', onde: 'Com lados iguais a 1', titulo: ['Corte ao meio,', 'vire e encaixe.'], tom: 'campo', lugar: dobro, dura: 11, planos: plano, retrato: .5,
      texto: 'Um triângulo com dois lados 1 e ângulo 2a entre eles tem área ½·sen 2a. Corte pelo meio e vire uma metade: sai um retângulo de lados sen a e cos a. A área é a mesma, então sen 2a = 2·sen a·cos a. Dobrar o ângulo não dobra o seno: sen 60° é 0,87, e não 1.',
      gancho: 'E o cosseno do dobro?', rotulos: [{ t: 'Ângulo no topo', em: 'a', d: 4, nota: 'Vale 2a no triângulo inteiro e a em cada metade.' }, { t: 'Lado 1', em: 'l', d: 4, nota: 'Igual dos dois lados: por isso o corte divide ao meio.' }, { t: 'Metade solta', em: 'm', d: 4, nota: 'Vira de ponta-cabeça e completa o retângulo.' }] },
    { trilho: 'A diferença', quando: 'Ao tirar um quadrado', onde: 'De outro quadrado', titulo: ['Três fórmulas,', 'um mesmo valor.'], tom: 'noite', lugar: diferenca, dura: 16, planos: plano, retrato: .5,
      texto: 'cos 2a é o quadrado do cosseno menos o quadrado do seno. Com a = 30°: 0,75 − 0,25 = 0,5, que é cos 60°. Como sen² + cos² = 1, dá para trocar um pelo outro: 2cos²a − 1, ou 1 − 2sen²a. Escolha pela informação que você tem. Só o seno? Use a última. Só o cosseno? A do meio.',
      gancho: 'E voltando, do inteiro à metade?', rotulos: [{ t: 'O que sobra', em: 'b', d: 4, nota: 'A área azul é o valor de cos 2a, quando a < 45°.' }, { t: 'Seno ao quadrado', em: 's', d: 4, nota: 'O quadrado retirado do canto: aqui vale 0,25.' }, { t: 'Canto', em: 'v', d: 4, nota: 'O quadrado grande, com o canto, é cos²: 0,75.' }],
      previsao: { pergunta: 'Se sen a = 0,6, então cos 2a vale…', opcoes: ['0,28', '0,8'], certa: 0, porque: '1 − 2 × 0,36 = 0,28. O 0,8 é o cosseno de a, não do dobro.' } },
    { trilho: 'A metade', quando: 'Ao atrasar um raio', onde: 'No mesmo círculo', titulo: ['O sinal é', 'o da metade.'], tom: 'aurora', lugar: metade, dura: 16, planos: plano, retrato: .5,
      texto: 'Da fórmula do dobro sai a da metade: cos²(a/2) = (1 + cos a)/2. Na raiz aparece ±. O sinal vem do quadrante de a/2, não do de a. Com a = 240°, no 3º quadrante, a metade é 120°, no 2º: cosseno negativo, seno positivo. Ache primeiro a metade do ângulo; só depois olhe o quadrante.',
      gancho: '', rotulos: [{ t: 'Ângulo a', em: 'a', d: 4, nota: 'Corre na frente, com o dobro da rapidez do outro.' }, { t: 'Metade', em: 'm', d: 4, nota: 'É o quadrante deste raio que decide o sinal.' }, { t: 'Cosseno da metade', em: 'k', d: 4, nota: 'À direita do centro, positivo; à esquerda, negativo.' }] },
  ],
  fecho: 'Seno da soma cruza os dois: sen·cos + cos·sen. Dobro do seno é 2·sen·cos. Dobro do cosseno tem três formas. Na metade, o sinal é o do quadrante dela.',
};
