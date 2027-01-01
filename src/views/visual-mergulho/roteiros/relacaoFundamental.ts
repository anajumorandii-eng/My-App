import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { ciclo, passos } from '../pecasCiclo';
import { corda, pontos } from '../pecasOnda';
import { abreFecha } from './cubosBlocos';
import { TA, TB, TC, TD, gira, no3, poligono, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
const cx = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const coluna: Lugar = v => {
  chao(v, -3.2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.05, -1.35], R = 1.15, p = ciclo(v, c, R), A = varetas(v, 1, TA, .03), K = varetas(v, 1, TB, .05), S = varetas(v, 1, TC, .05), Q = setor(v, '#ffffff'), F = [TB, TC].map(k => poligono(v, 4, k, { opaco: .6, fio: .014 })), M = poligono(v, 4, '#ffffff', { opaco: 0, fio: .02, z: -.08 }), T = placar(v, ['cos² + sen² = 1'], .34, '#ffffff', 9), x = 7.05, y = -2.5, h = 2.3; M(cx(x, y, .62, h)); let w: P2 = c, k = .5; v.ponto('p', () => no3(w)); v.ponto('c', () => v3(x + .5, y + h * k / 2, .1)); v.ponto('s', () => v3(x + .5, y + h * (1 + k) / 2, .1));
  return t => { po(t); const a = t * .36 + .95; w = p(a); k = cos(a) ** 2; const q: P2 = [w[0], c[1]]; A(0, no3(c, .05), no3(w, .05)); K(0, no3(c, .07), no3(q, .07)); S(0, no3(q, .07), no3(w, .07)); const C = cos(a) > 0, d = sin(a) > 0 ? (C ? PI / 2 : 0) : (C ? PI : 1.5 * PI); Q(q, .14, d, d + PI / 2, true); F[0](cx(x, y, .62, Math.max(.001, h * k))); F[1](cx(x, y + h * k, .62, Math.max(.001, h * (1 - k)))); T(0, v3(5.8, -3.0, .5)); };
};
const doisSinais: Lugar = v => {
  chao(v, -3.2, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), c: P2 = [5.8, -1.3], R = 1.4, p = ciclo(v, c, R), a = Math.asin(.6), H = varetas(v, 24, TC, .016), A = varetas(v, 1, TA, .034), K = varetas(v, 1, TB, .055), S = varetas(v, 1, TC, .04), T = placar(v, ['1º quadrante: cos = +0,8', '2º quadrante: cos = −0,8'], .33, '#ffffff', 13), B = pontos(v, 2, '#ffffff', .07); for (let i = 0; i < 24; i++) H(i, v3(c[0] - 1.8 + i * .15, c[1] + .6 * R, .02), v3(c[0] - 1.8 + (i + .55) * .15, c[1] + .6 * R, .02)); B(0, no3(p(a), .05)); B(1, no3(p(PI - a), .05)); v.ponto('a', () => no3(p(a))); v.ponto('b', () => no3(p(PI - a))); v.ponto('h', () => v3(c[0], c[1] + .6 * R, .05));
  return t => { po(t); const { i, j, k, q } = passos(t, 9, .25, 2, .3), w = mistura([a, PI - a][i], [a, PI - a][j], k), z = p(w); A(0, no3(c, .06), no3(z, .06)); K(0, no3(c, .08), no3([z[0], c[1]], .08)); S(0, no3([z[0], c[1]], .08), no3(z, .08)); T(q, v3(5.8, -3.0, .5)); };
};
const fatora: Lugar = v => {
  chao(v, -3.25, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), s = 1.75, k0 = .62, o: P2 = [4.25, -2.45], F = [poligono(v, 4, TB, { opaco: .25, fio: .012 }), poligono(v, 4, TC, { opaco: .6 }), poligono(v, 4, TC, { opaco: .6 })], T = placar(v, ['1 − cos² = sen²', '= (1 + cos)(1 − cos)'], .36, '#ffffff', 11), c = k0 * s, d = s - c; F[0](cx(o[0], o[1], c, c)); F[1](cx(o[0], o[1] + c, s, d)); let P = cx(o[0] + c, o[1], d, c); v.ponto('c', () => v3(o[0] + c * .5, o[1] + c * .45, .1)); v.ponto('t', () => v3(o[0] + s * .45, o[1] + c + d * .6, .1)); v.ponto('m', () => v3((P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2, .1));
  return t => { po(t); const k = abreFecha(t, 10, .5), m: P2 = [o[0] + c + d / 2, o[1] + c / 2], n: P2 = [o[0] + s + c / 2, o[1] + c + d / 2], b: P2 = [mistura(m[0], n[0], k), mistura(m[1], n[1], k)]; P = cx(b[0] - d / 2, b[1] - c / 2, d, c).map(q => gira(q, b, -PI / 2 * k)); F[2](P); T(k > .5 ? 1 : 0, v3(5.8, -2.98, .4)); };
};
const paraTodos: Lugar = v => {
  chao(v, -3.2, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), x0 = 3.95, w = 4.1, y0 = -2.3, h = 1.75, g = (x: number) => ((x - x0) / w * 720 - 180) * G, K = corda(v, x0, x0 + w, { cor: TB, r: .03 }), S = corda(v, x0, x0 + w, { cor: TC, r: .03 }), E = varetas(v, 2, '#ffffff', .014), A = varetas(v, 1, TB, .06), B = varetas(v, 1, TC, .06), T = placar(v, ['de −180° a 540°: a soma é 1'], .32, '#ffffff', 14), M = ['−180°', '0°', '180°', '360°', '540°'].map((s, i) => { const p = placar(v, [s], .17, '#ffffff', 4); return () => p(0, v3(x0 + i * w / 4, y0 - .2, .05)); }); K(x => y0 + h * cos(g(x)) ** 2); S(x => y0 + h * sin(g(x)) ** 2); E(0, v3(x0 - .1, y0, 0), v3(x0 + w + .1, y0, 0)); E(1, v3(x0 - .1, y0 + h, 0), v3(x0 + w + .1, y0 + h, 0)); let x = 5; v.ponto('a', () => v3(x, y0 + h * cos(g(x)) ** 2 * .5, .1)); v.ponto('b', () => v3(x, y0 + h, .1)); v.ponto('n', () => v3(x0 + .15, y0 + h * .5, .05));
  return t => { po(t); x = x0 + w * (.5 + .42 * sin(t * .28 + .4)); const c = cos(g(x)) ** 2; A(0, v3(x, y0, .09), v3(x, y0 + h * c, .09)); B(0, v3(x, y0 + h * c, .09), v3(x, y0 + h, .09)); M.forEach(f => f()); T(0, v3(5.9, -2.98, .6)); };
};
const semQuadrado: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), y = -2.35, h = 1.5, X = [4.5, 6.6], F = X.map(() => [TC, TB].map(k => poligono(v, 4, k, { opaco: .62, fio: .014 }))), L = varetas(v, 24, '#ffffff', .014), A = [30, 45, 60], T = placar(v, ['30°: soma 1,37', '45°: soma 1,41', '60°: soma 1,37'], .27, TA, 8), U = placar(v, ['quadrados: soma 1'], .27, TD, 9), a0 = { k: 0 }; for (let i = 0; i < 24; i++) L(i, v3(3.95 + i * .17, y + h, .12), v3(3.95 + (i + .55) * .17, y + h, .12)); v.ponto('a', () => v3(X[0] + .4, y + h * a0.k, .1)); v.ponto('b', () => v3(X[1] + .4, y + h * .72, .1)); v.ponto('u', () => v3(5.95, y + h, .12));
  return t => { po(t); const { i, j, k, q } = passos(t, 10, .4, 3, .35), a = mistura(A[i], A[j], k) * G, s = sin(a), c = cos(a); a0.k = s + c; F[0][0](cx(X[0], y, .8, h * s)); F[0][1](cx(X[0], y + h * s, .8, h * c)); F[1][0](cx(X[1], y, .8, h * s * s)); F[1][1](cx(X[1], y + h * s * s, .8, h * c * c)); T(q, v3(X[0] + .4, -2.75, .3)); U(0, v3(X[1] + .45, -2.75, .3)); };
};

export const relacaoFundamental: Mergulho = {
  id: 'summary-matematica-a-relacao-fundamental-da-trigonometria', materia: 'matematica', orgaos: [], nome: 'A soma que não muda',
  atos: [
    { trilho: 'A coluna', quando: 'Ao girar o ponto', onde: 'No círculo de raio 1', titulo: ['Um cede.', 'O outro completa.'], tom: 'ceu', lugar: coluna, dura: 17, planos: plano, retrato: .5,
      texto: 'O raio vale 1 e é a hipotenusa. Os catetos são o cosseno, deitado, e o seno, em pé. Pitágoras: cos² + sen² = 1. Veja a coluna ao lado: quando a parte azul diminui, a rosa cresce, e a altura total não muda. Não é uma fórmula a mais: é o teorema de Pitágoras dentro do círculo.',
      gancho: 'Para que isso serve numa prova?', rotulos: [{ t: 'Ponto', em: 'p', d: 4, nota: 'Está sempre a 1 do centro, em qualquer ângulo.' }, { t: 'Cosseno ao quadrado', em: 'c', d: 4, nota: 'A parte de baixo: cheia em 0°, vazia em 90°.' }, { t: 'Seno ao quadrado', em: 's', d: 4, nota: 'Completa o que falta até 1, em todo ângulo.' }] },
    { trilho: 'Os dois sinais', quando: 'Ao saber só o seno', onde: 'Na linha de 0,6', titulo: ['Mesma altura,', 'dois lugares.'], tom: 'bancada', lugar: doisSinais, dura: 9, planos: plano, retrato: .5,
      texto: 'O enunciado dá sen = 0,6. Então cos² = 1 − 0,36 = 0,64, e cos é 0,8 ou −0,8. A linha de altura 0,6 corta o círculo em dois pontos: um à direita, outro à esquerda. A conta não escolhe; quem escolhe é o quadrante. Se o texto diz "ângulo obtuso", é o da esquerda: −0,8.',
      gancho: 'E se aparecer 1 − cos²?', rotulos: [{ t: 'Primeiro quadrante', em: 'a', d: 4, nota: 'Ângulo agudo: aqui o cosseno é positivo, 0,8.' }, { t: 'Segundo quadrante', em: 'b', d: 4, nota: 'Ângulo obtuso: o cosseno é negativo, −0,8.' }, { t: 'Seno 0,6', em: 'h', d: 4, nota: 'A linha reúne todos os pontos com essa altura.' }],
      previsao: { pergunta: 'x está no 2º quadrante e sen x = 5/13. Então cos x é…', opcoes: ['12/13', '−12/13'], certa: 1, porque: '1 − 25/169 = 144/169. A raiz é 12/13, com sinal negativo no 2º.' } },
    { trilho: 'A troca', quando: 'Ao recortar o quadrado', onde: 'De lado 1', titulo: ['Tire cos².', 'Sobra sen².'], tom: 'noite', lugar: fatora, dura: 10, planos: plano, retrato: .5,
      texto: 'Um quadrado de lado 1 menos um de lado cos: sobra um L de área sen². Corte o L e encaixe: vira um retângulo de lados (1 + cos) e (1 − cos). Por isso sen²x ÷ (1 − cos x) = 1 + cos x. Viu sen² e cos na mesma expressão? Troque sen² por 1 − cos², e a conta fica com uma função só.',
      gancho: 'Vale só para ângulo agudo?', rotulos: [{ t: 'Cosseno ao quadrado', em: 'c', d: 4, nota: 'É o pedaço retirado do quadrado de lado 1.' }, { t: 'Faixa de cima', em: 't', d: 4, nota: 'Tem lado 1 e altura igual a 1 menos o cosseno.' }, { t: 'Faixa do lado', em: 'm', d: 4, nota: 'Mesma largura da outra: por isso encaixa na ponta.' }] },
    { trilho: 'Todo ângulo', quando: 'Ao sair do triângulo', onde: 'De negativo a mais de uma volta', titulo: ['Duas ondas', 'e um teto só.'], tom: 'campo', lugar: paraTodos, dura: 20, planos: plano, retrato: .5,
      texto: 'Aqui estão cos² e sen² de −180° a 540°. Em cada ângulo, empilhe os dois: a pilha chega ao teto, 1. Vale para obtuso, negativo e maior que uma volta. Só há uma exigência: o ângulo tem de ser o mesmo. sen²(20°) + cos²(50°) não dá 1, e essa troca aparece nas alternativas.',
      gancho: 'E sem o quadrado?', rotulos: [{ t: 'Cosseno ao quadrado', em: 'a', d: 4, nota: 'O trecho azul da pilha no ângulo escolhido.' }, { t: 'Teto: 1', em: 'b', d: 4, nota: 'A pilha encosta aqui em qualquer ponto da linha.' }, { t: 'Negativos', em: 'n', d: 4, nota: 'Ângulo negativo também tem quadrado positivo.' }] },
    { trilho: 'Sem o quadrado', quando: 'Ao esquecer o expoente', onde: 'Em duas pilhas', titulo: ['Seno mais cosseno', 'passa de 1.'], tom: 'aurora', lugar: semQuadrado, dura: 10, planos: plano, retrato: .5,
      texto: 'À esquerda, seno mais cosseno, sem quadrado. Em 30°, dá 1,37; em 45°, 1,41, que é √2. Passa do teto. À direita, os quadrados: sempre 1. Outra confusão: sen²x é (sen x)², o quadrado do resultado. Não é sen(x²). Em 30°, sen² vale 0,25: primeiro o seno, depois o quadrado.',
      gancho: '', rotulos: [{ t: 'Seno + cosseno', em: 'a', d: 4, nota: 'Muda com o ângulo: não existe valor fixo para ela.' }, { t: 'Com quadrados', em: 'b', d: 4, nota: 'As partes mudam de tamanho, a soma nunca.' }, { t: 'Linha do 1', em: 'u', d: 4, nota: 'Só a pilha da direita termina exatamente aqui.' }],
      previsao: { pergunta: 'sen x + cos x = 1,2. Então 2·sen x·cos x é…', opcoes: ['0,44', '0,2'], certa: 0, porque: 'Eleve ao quadrado: 1,44 = 1 + 2·sen·cos. Sobra 0,44.' } },
  ],
  fecho: 'No mesmo ângulo, sen² + cos² = 1, sempre. Ela dá o tamanho; o quadrante dá o sinal. E serve para trocar sen² por 1 − cos² e simplificar.',
};
