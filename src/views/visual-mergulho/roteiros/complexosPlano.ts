import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { roda } from './circunferenciaAnalitica';
import { TA, TB, TC, TD, no3, poligono, regular, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, atan2, hypot, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), VT = 2 * PI, G = PI / 180;
/** Flecha do centro até o ponto: haste e duas farpas. */
const flecha = (v: Parameters<Lugar>[0], cor: string, r = .036) => { const L = varetas(v, 3, cor, r); return (a: P2, b: P2, z = .07) => { const w = atan2(b[1] - a[1], b[0] - a[0]), d = hypot(b[0] - a[0], b[1] - a[1]), h = min(.2, d * .4); L(0, no3(a, z), no3(b, z), d > .02 ? 1 : 0); [2.6, -2.6].forEach((s, i) => L(i + 1, no3(b, z), no3([b[0] + h * cos(w + s), b[1] + h * sin(w + s)], z), d > .02 ? 1 : 0)); }; };

const endereco: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, { em: [5.3, -1.6], e: .46, X: [-3, 5], Y: [-2, 4] }), Z = flecha(v, TA), A = varetas(v, 1, TB, .03), B = varetas(v, 1, TC, .03), D: P2[] = [[4, 3], [-2, 2], [3, -1]], T = placar(v, ['4 + 3i: módulo 5', '−2 + 2i: módulo 2,8', '3 − i: módulo 3,2'], .35, '#ffffff', 10); let q: P2 = D[0]; v.ponto('z', () => no3(p(...q), .1)); v.ponto('a', () => no3(p(q[0] * .5, 0))); v.ponto('b', () => no3(p(q[0], q[1] * .5)));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 12, .9, 3, .35); q = [mistura(D[i][0], D[j][0], k), mistura(D[i][1], D[j][1], k)]; Z(p(0, 0), p(...q)); A(0, no3(p(0, 0)), no3(p(q[0], 0))); B(0, no3(p(q[0], 0)), no3(p(...q))); T(w, v3(5.9, -3.05, .5)); };
};
const soma: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), p = cartesiano(v, { em: [4.55, -2.3], e: .58, X: [0, 6], Y: [0, 4] }), A = flecha(v, TB), B = flecha(v, TC), S = flecha(v, TA), F = poligono(v, 4, '#ffffff', { opaco: .12, fio: .01 }), T = placar(v, ['z = 3 + i   e   w = 1 + 2i', 'z + w = 4 + 3i'], .34, '#ffffff', 12), o = p(0, 0); let k0 = 1; F([o, p(3, 1), p(4, 3), p(1, 2)]); v.ponto('z', () => no3(p(1.6, .55))); v.ponto('w', () => no3(p(.5 + 3 * k0, 1 + k0))); v.ponto('s', () => no3(p(4, 3), .1));
  return t => { po(t); const { i, k, q } = passos(t, 10, .25, 2, .4); k0 = i ? 1 - k : k; A(o, p(3, 1)); B(p(3 * k0, k0), p(1 + 3 * k0, 2 + k0), .09); S(o, k0 > .97 ? p(4, 3) : o, .11); T(q, v3(5.9, -3.0, .5)); };
};
const giro: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [5.9, -1.3] as P2, e: .5, X: [-3, 3] as const, Y: [-3, 3] as const, numeros: false }, p = cartesiano(v, K), C = roda(v, '#ffffff', .01), Z = flecha(v, TA, .042), F = [0, 1, 2, 3].map(() => flecha(v, '#ffffff', .012)), S = setor(v, TD), a0 = atan2(1, 2), R = Math.sqrt(5), T = placar(v, ['z = 2 + i', 'iz = −1 + 2i', 'i²z = −2 − i', 'i³z = 1 − 2i'], .36, '#ffffff', 8), o = p(0, 0), q = (a: number) => p(R * cos(a), R * sin(a)); C(o, R * K.e, .02); F.forEach((f, i) => f(o, q(a0 + i * PI / 2), .04)); let a = a0; v.ponto('z', () => no3(q(a0))); v.ponto('m', () => no3(q(a), .1)); v.ponto('o', () => no3(o, .1));
  return t => { po(t); const { i, k, q: w } = passos(t, 14, .15, 4, .4); a = a0 + (i + k) * PI / 2; Z(o, q(a), .09); S(o, .42, a0, a + .001); T(w, v3(5.9, -3.1, .5)); };
};
const produto: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), p = cartesiano(v, { em: [4.9, -2.3], e: .72, X: [-1, 4], Y: [0, 3] }), A = flecha(v, TB), B = flecha(v, TC), M = flecha(v, TA, .044), S = [setor(v, TB), setor(v, TC)], T = placar(v, ['módulos: 2 × 1,5 = 3', 'ângulos: 20° + 45° = 65°'], .34, '#ffffff', 12), o = p(0, 0), q = (r: number, a: number) => p(r * cos(a * G), r * sin(a * G)); let k0 = 1; A(o, q(2, 20)); B(o, q(1.5, 45)); v.ponto('a', () => no3(q(2, 20), .1)); v.ponto('b', () => no3(q(1.5, 45), .1)); v.ponto('m', () => no3(q(mistura(2, 3, k0), mistura(20, 65, k0)), .1));
  return t => { po(t); const u = ((t / 9 + .2) % 1); k0 = min(1, u / .35); k0 = k0 * k0 * (3 - 2 * k0); M(o, q(mistura(2, 3, k0), mistura(20, 65, k0)), .1); S[0](o, .55, 0, 20 * G); S[1](o, .72, 20 * G, mistura(20.1, 65, k0) * G); T(passos(t, 9, .2, 2).i, v3(5.9, -3.0, .5)); };
};
const raizes: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.9, -1.3] as P2, e: .68, X: [-2, 2] as const, Y: [-2, 2] as const }, p = cartesiano(v, { ...K, numeros: false }), C = roda(v, '#ffffff', .014), F = [3, 4, 6].map((n, i) => ({ n, f: poligono(v, n, [TA, TB, TC][i], { opaco: .3, fio: .022 }), L: Array.from({ length: n }, () => flecha(v, [TA, TB, TC][i], .03)) })), P = pontos(v, 6, '#ffffff', .085), T = placar(v, ['z³ = 8: três raízes', 'z⁴ = 16: quatro raízes', 'z⁶ = 64: seis raízes'], .35, '#ffffff', 10), o = p(0, 0), R = 2 * K.e, N = [3, 4, 6]; C(o, R, .02); let n = 3; v.ponto('a', () => no3(p(2, 0), .1)); v.ponto('b', () => no3([o[0] + R * cos(VT / n), o[1] + R * sin(VT / n)], .1)); v.ponto('c', () => no3(o, .1));
  return t => { po(t); const { i, u } = passos(t, 13, .9, 3), k = min(1, u / .25); n = N[i]; F.forEach((x, m) => { const L = regular(o, m === i ? R : .001, x.n, 0); x.f(L, m === i && k >= 1); x.L.forEach((f, j) => f(o, m === i ? [o[0] + R * cos(VT * j / x.n * k), o[1] + R * sin(VT * j / x.n * k)] : o, .07)); }); for (let j = 0; j < 6; j++) P(j, no3([o[0] + R * cos(VT * j / n * k), o[1] + R * sin(VT * j / n * k)], .1), j < n ? 1 : 0); T(i, v3(5.9, -3.1, .5)); };
};

export const complexosPlano: Mergulho = {
  id: 'summary-matematica-a-geometria-dos-numeros-complexos', materia: 'matematica', orgaos: [], nome: 'Multiplicar é girar',
  atos: [
    { trilho: 'O endereço', quando: 'Ao sair da reta', onde: 'No plano de Argand-Gauss', titulo: ['Um número', 'com dois eixos.'], tom: 'ceu', lugar: endereco, dura: 12, planos: plano, retrato: .5,
      texto: 'Os reais cabem numa reta. Os complexos precisam do plano: z = a + bi fica no ponto (a, b). A parte real anda para o lado; a imaginária, para cima. O comprimento da flecha é o módulo, e sai de Pitágoras: √(4² + 3²) = 5. Atenção: a parte imaginária de 4 + 3i é 3, e não 3i.',
      gancho: 'E como se somam duas flechas?', rotulos: [{ t: 'z', em: 'z', d: 4, nota: 'O número inteiro: um ponto, ou a flecha até ele.' }, { t: 'Parte real', em: 'a', d: 4, nota: 'Quanto se anda na horizontal, com sinal e tudo.' }, { t: 'Parte imaginária', em: 'b', d: 4, nota: 'Quanto se sobe ou desce: o número que vem com o i.' }] },
    { trilho: 'A soma', quando: 'Ao emendar flechas', onde: 'Ponta com começo', titulo: ['Leve uma flecha', 'até a ponta da outra.'], tom: 'campo', lugar: soma, dura: 10, planos: plano, retrato: .5,
      texto: 'Somar é juntar real com real e imaginário com imaginário: (3 + i) + (1 + 2i) = 4 + 3i. No desenho, leve a segunda flecha até a ponta da primeira. Onde terminar, está a soma: a diagonal do paralelogramo. O módulo não se soma: 3,2 + 2,2 passa de 5, porque o caminho reto é mais curto.',
      gancho: 'E multiplicar por i?', rotulos: [{ t: 'z', em: 'z', d: 4, nota: 'A primeira flecha: três para o lado, uma para cima.' }, { t: 'w', em: 'w', d: 4, nota: 'Desliza sem girar: direção e tamanho se mantêm.' }, { t: 'z + w', em: 's', d: 4, nota: 'O ponto onde as duas flechas emendadas terminam.' }] },
    { trilho: 'O giro', quando: 'Ao multiplicar por i', onde: 'Quatro vezes', titulo: ['Cada i', 'é um quarto de volta.'], tom: 'noite', lugar: giro, dura: 14, planos: plano, retrato: .5,
      texto: 'Multiplique 2 + i por i: 2i + i² = −1 + 2i. A flecha girou 90° e manteve o tamanho. Outra vez: 180°, que é trocar os sinais. Por isso i² = −1: dois quartos de volta dão meia-volta. Com quatro, ela volta ao início: i⁴ = 1. Para i³⁰, divida 30 por 4 e use o resto, 2: vale −1.',
      gancho: 'E por um número qualquer?', rotulos: [{ t: 'Início: 2 + i', em: 'z', d: 4, nota: 'Para onde ela volta depois de quatro giros.' }, { t: 'Flecha', em: 'm', d: 4, nota: 'Sempre com o mesmo módulo, que é raiz de 5.' }, { t: 'Centro', em: 'o', d: 4, nota: 'O zero. Tudo gira em torno dele, para a esquerda.' }],
      previsao: { pergunta: 'Quanto vale i⁵¹?', opcoes: ['i', '−i'], certa: 1, porque: '51 = 4 × 12 + 3, e i³ = −i.' } },
    { trilho: 'O produto', quando: 'Ao multiplicar dois', onde: 'Na forma polar', titulo: ['Tamanhos se multiplicam.', 'Ângulos se somam.'], tom: 'bancada', lugar: produto, dura: 9, planos: plano, retrato: .5,
      texto: 'Todo complexo tem tamanho e direção: módulo e argumento. Escreva z = |z|(cos θ + i·sen θ). Para multiplicar, multiplique os módulos e some os ângulos: 2 × 1,5 = 3 e 20° + 45° = 65°. Na divisão, divida e subtraia. Na potência, |z|ⁿ e n·θ: é a fórmula de De Moivre.',
      gancho: 'E voltando, da potência à raiz?', rotulos: [{ t: 'Módulo 2, 20°', em: 'a', d: 4, nota: 'O primeiro número, mais perto do eixo real.' }, { t: 'Módulo 1,5, 45°', em: 'b', d: 4, nota: 'O segundo: é ele quem gira e estica o primeiro.' }, { t: 'Produto', em: 'm', d: 4, nota: 'Módulo 3 e argumento 65 graus, sem fazer distributiva.' }] },
    { trilho: 'As raízes', quando: 'Ao dividir a volta', onde: 'Em partes iguais', titulo: ['n raízes,', 'n pontas iguais.'], tom: 'aurora', lugar: raizes, dura: 13, planos: plano, retrato: .5,
      texto: 'Que números ao cubo dão 8? Nos reais, só o 2. Nos complexos, três, todos com módulo 2 e separados por 120°: 360° ÷ 3. Triplique qualquer um desses ângulos e você cai em 0°. Quatro raízes formam um quadrado; seis, um hexágono. Achou uma? Gire e ache as outras. Não pare na primeira.',
      gancho: '', rotulos: [{ t: 'A raiz real: 2', em: 'a', d: 4, nota: 'A mais óbvia, e a única que muita gente lembra.' }, { t: 'A seguinte', em: 'b', d: 4, nota: 'Mesmo módulo, girada de 360 graus dividido por n.' }, { t: 'Centro', em: 'c', d: 4, nota: 'As flechas se anulam: a soma das raízes é zero.' }],
      previsao: { pergunta: 'As 5 raízes de z⁵ = 32 estão separadas por…', opcoes: ['72°', '60°'], certa: 0, porque: '360° ÷ 5 = 72°, todas com módulo 2.' } },
  ],
  fecho: 'z = a + bi é um ponto do plano. Somar é emendar flechas; multiplicar gira e estica. As n raízes dividem a volta em partes iguais.',
};
