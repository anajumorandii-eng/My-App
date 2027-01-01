import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { deCima, placar, solo } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { palco } from '../pecasEspaco';
import { cartesiano } from '../pecasPlano';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, sqrt, abs, cosh, sinh } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), VT = 2 * PI;
/** Curva por pontos da conta, desenhada em varetas que se emendam. */
const curva = (v: Parameters<Lugar>[0], n: number, cor: string, r = .03) => { const L = varetas(v, n, cor, r); return (f: (k: number) => P2, z = .06) => { for (let i = 0; i < n; i++) L(i, no3(f(i / n), z), no3(f((i + 1.03) / n), z)); }; };

const cortes: Lugar = v => {
  chao(v, -3.45, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), H = 1.28, kk = .62, { g, fora, leva } = palco(v, [5.9, -1.28, 0], .2), N = 200, L = [1, -1].map(() => leva(varetas(v, N, TC, .036))), F = v.malha(new THREE.BoxGeometry(2.1, .012, 2.1), { cor: TA, opaco: .3, luz: .6, contorno: .6, borda: '#fff4cc', relevo: 0, lado: THREE.DoubleSide }, { pai: g, ordem: 9 });
  for (const s of [1, -1]) v.malha(new THREE.ConeGeometry(H * kk, H, 110, 1, true), { cor: TB, opaco: .2, contorno: 1.1, borda: '#d8f6ff', lustro: 1, relevo: 0, lado: THREE.DoubleSide }, { pai: g, em: [0, s * H / 2, 0], gira: [s > 0 ? PI : 0, 0, 0], ordem: 6 });
  const Q = [[0, .72], [.75, .55], [1 / kk, .42], [6, 2.4]], T = placar(v, ['corte reto: circunferência', 'um pouco inclinado: elipse', 'paralelo à lateral: parábola', 'quase em pé: hipérbole'], .31, '#ffffff', 14); let m = .5, c = .5; const P = (s: number, a: number) => { const d = s / kk - m * cos(a); return abs(d) < .02 ? 99 : c / d; }; const em = (s: number, a: number) => { const r = P(s, a); return v3(r * cos(a), s * r / kk, r * sin(a)); }; v.ponto('p', () => fora(v3(.85, c + m * .5 > 1.2 ? .9 : c + m * .6, .6))); v.ponto('c', () => fora(v3(-.55, .98, .2))); v.ponto('b', () => fora(v3(-.5, -.95, .2)));
  return t => { po(t); const { i, j, k, q } = passos(t, 18, .03, 4, .35); m = mistura(Q[i][0], Q[j][0], k); c = mistura(Q[i][1], Q[j][1], k); g.rotation.y = .5 + .3 * sin(t * .25); const w = Math.atan(m), x0 = m > 3 ? -c / m : 0; F.position.set(x0, m > 3 ? 0 : c, 0); F.rotation.z = w; [1, -1].forEach((s, u) => { for (let n = 0; n < N; n++) { const a = n / N * VT, b = (n + 1.05) / N * VT, r0 = P(s, a), r1 = P(s, b), on = r0 > 0 && r1 > 0 && r0 < H * kk && r1 < H * kk; if (on) L[u](n, em(s, a), em(s, b)); else L[u](n, v3(), v3(0, .01, 0), 0); } }); T(q, v3(5.9, -3.12, .5)); };
};
const jardineiro: Lugar = v => {
  const y = -2.3, c = v3(5.7, y, -.1), a = 1.9, b = 1.35, f = sqrt(a * a - b * b); solo(v, y, '#6f9a3c', '#4f7a2c'); const po = poeira(v, 80, '#fff6d0', .014), E = varetas(v, 3, '#8a5a30', .05), L = varetas(v, 2, '#ffffff', .018), B = varetas(v, 120, TA, .03), T = placar(v, ['barbante sempre igual: 2a'], .29, '#ffffff', 13, 52), p = (w: number, h = 0) => v3(c.x + a * cos(w), y + h, c.z + b * sin(w)); [-1, 1].forEach((s, i) => E(i, v3(c.x + s * f, y, c.z), v3(c.x + s * f, y + .38, c.z))); let w = 1; v.ponto('a', () => v3(c.x - f, y + .38, c.z)); v.ponto('b', () => v3(c.x + f, y + .38, c.z)); v.ponto('p', () => p(w, .4));
  return t => { po(t); w = t * .4 - 1.2; E(2, p(w), p(w, .42)); [-1, 1].forEach((s, i) => L(i, v3(c.x + s * f, y + .3, c.z), p(w, .3))); for (let i = 0; i < 120; i++) B(i, p(w - i * VT / 120, .03), p(w - (i + 1.04) * VT / 120, .03)); T(0, v3(5.6, y + .1, 2.35)); };
};
const medidas: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), e = .4, o: P2 = [5.9, -1.3], p = cartesiano(v, { em: o, e, X: [-5, 5], Y: [-4, 4], grade: true, numeros: false }), C = curva(v, 120, TB), A = varetas(v, 1, TA, .042), B = varetas(v, 1, TC, .042), D = varetas(v, 1, TD, .042), F = pontos(v, 2, '#ffffff', .085), T = placar(v, ['x²/25 + y²/9 = 1', 'a = 5, b = 3, c = 4', 'a² = b² + c²: 25 = 9 + 16'], .33, '#ffffff', 13); C(k => p(5 * cos(k * VT), 3 * sin(k * VT))); D(0, no3(p(0, 0), .09), no3(p(4, 0), .09)); B(0, no3(p(0, 0), .09), no3(p(0, 3), .09)); A(0, no3(p(0, 3), .09), no3(p(4, 0), .09)); [4, -4].forEach((x, i) => F(i, no3(p(x, 0), .1))); v.ponto('b', () => no3(p(0, 3), .1)); v.ponto('f', () => no3(p(4, 0), .1)); v.ponto('a', () => no3(p(-5, 0), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -3.0, .5)); };
};
const antena: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), Y = -2.55, f = .95, h = (x: number) => x * x / (4 * f), c = 5.9, W = 1.95; v.malha(new THREE.LatheGeometry(Array.from({ length: 40 }, (_, i) => new THREE.Vector2(1e-3 + W * i / 39, h(W * i / 39))), 110), { cor: '#cfd8e0', opaco: .22, contorno: 1, borda: '#ffffff', lustro: 1.6, relevo: 0, lado: THREE.DoubleSide }, { em: [c, Y, 0], ordem: 4 }); const P = curva(v, 80, TB, .034); P(k => { const x = W * (2 * k - 1) * .985; return [c + x, Y + h(x)]; }, 0); const X = [-1.6, -1.1, -.6, .6, 1.1, 1.6], A = varetas(v, 6, TA, .013), B = varetas(v, 6, TA, .013), F = pontos(v, 1, TC, .12), Q = pontos(v, 6, '#ffffff', .05), y1 = .15, G = v3(c, Y + f, .05), T = placar(v, ['todos os raios no foco'], .34, '#ffffff', 11); F(0, G); X.forEach((x, i) => { const s = v3(c + x, Y + h(x), .05); A(i, v3(c + x, y1, .05), s); B(i, s, G); }); v.ponto('f', () => G); v.ponto('r', () => v3(c - 1.6, -.5, .05)); v.ponto('v', () => v3(c, Y, .05));
  return t => { po(t); const k = fase(t, 4, .2); X.forEach((x, i) => { const s = Y + h(x), d = y1 - s, l = sqrt(x * x + (Y + f - s) ** 2), u = k * (y1 - Y + f) * 1.02; if (u < d) Q(i, v3(c + x, y1 - u, .1)); else { const w = Math.min(1, (u - d) / l); Q(i, v3(c + x * (1 - w), mistura(s, Y + f, w), .1)); } }); T(0, v3(5.9, -3.05, .6)); };
};
const hiperbole: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), e = .24, o: P2 = [5.9, -1.3], p = cartesiano(v, { em: o, e, X: [-9, 9], Y: [-6, 6], numeros: false }), C = [1, -1].map(() => curva(v, 60, TB)), K = varetas(v, 2, '#ffffff', .01), F = pontos(v, 2, TC, .1), P = pontos(v, 1, '#ffffff', .09), A = varetas(v, 1, TA, .026), B = varetas(v, 1, TD, .026), U = Math.asinh(6 / 3), T = placar(v, ['x²/16 − y²/9 = 1', 'maior − menor = 8 = 2a'], .34, '#ffffff', 12); C.forEach((c, i) => c(k => { const u = U * (2 * k - 1) * .99; return p((i ? -1 : 1) * 4 * cosh(u), 3 * sinh(u)); })); [1, -1].forEach((s, i) => { K(i, no3(p(-8, -6 * s), .02), no3(p(8, 6 * s), .02)); F(i, no3(p(5 * s, 0), .08)); }); let q: P2 = o; v.ponto('p', () => no3(q, .1)); v.ponto('f', () => no3(p(-5, 0), .1)); v.ponto('k', () => no3(p(-6.6, 4.95), .1));
  return t => { po(t); const u = .95 * U * sin(t * .5 + .3); q = p(4 * cosh(u), 3 * sinh(u)); P(0, no3(q, .1)); A(0, no3(p(-5, 0), .07), no3(q, .07)); B(0, no3(p(5, 0), .07), no3(q, .07)); T(passos(t, 10, .2, 2).i, v3(5.9, -3.1, .5)); };
};

export const conicas: Mergulho = {
  id: 'summary-matematica-introducao-ao-estudo-analitico-das-conicas', materia: 'matematica', orgaos: [], nome: 'Quatro cortes num cone',
  atos: [
    { trilho: 'O cone', quando: 'Ao inclinar a folha', onde: 'Num cone duplo', titulo: ['Um cone.', 'Quatro curvas.'], tom: 'ceu', lugar: cortes, dura: 18, planos: plano, retrato: .5,
      texto: 'Corte um cone duplo com uma folha e olhe a borda do corte. Folha deitada: circunferência. Um pouco inclinada: elipse. Paralela à lateral do cone: parábola, que não fecha mais. Mais em pé ainda, ela corta os dois lados: hipérbole, com dois ramos. Um objeto só, e o ângulo escolhe a curva.',
      gancho: 'Como se desenha uma elipse?', rotulos: [{ t: 'Folha', em: 'p', d: 4, nota: 'O plano do corte. Só a inclinação dele muda.' }, { t: 'Cone de cima', em: 'c', d: 4, nota: 'Recebe o corte em todos os quatro casos da cena.' }, { t: 'Cone de baixo', em: 'b', d: 4, nota: 'Só é cortado quando a curva vira hipérbole.' }] },
    { trilho: 'O canteiro', quando: 'Ao marcar o chão', onde: 'Com duas estacas', titulo: ['Dois pregos,', 'um barbante.'], tom: 'campo', lugar: jardineiro, dura: 16, planos: deCima(52), retrato: .5,
      texto: 'Jardineiros fazem canteiros assim: duas estacas, um barbante preso nelas e uma vareta que o mantém esticado. A vareta anda, e o chão ganha uma elipse. O barbante não muda de tamanho: a soma das distâncias até as duas estacas é sempre a mesma. As estacas são os focos. Junte-as, e vira circunferência.',
      gancho: 'E os números da elipse?', rotulos: [{ t: 'Foco', em: 'a', d: 4, nota: 'Uma das estacas, onde o barbante está preso.' }, { t: 'Outro foco', em: 'b', d: 4, nota: 'Quanto mais longe do primeiro, mais achatada.' }, { t: 'Vareta', em: 'p', d: 4, nota: 'Um pedaço do barbante diminui, o outro aumenta.' }] },
    { trilho: 'A elipse', quando: 'Ao ler a equação', onde: 'Em x²/25 + y²/9 = 1', titulo: ['O maior número', 'manda no eixo.'], tom: 'noite', lugar: medidas, dura: 12, planos: plano, retrato: .5,
      texto: 'Tire as raízes: 5 para os lados, 3 para cima e para baixo. O maior é o a, e diz onde ficam os focos: aqui, no eixo x. A distância do centro ao foco é c. Do foco ao alto da elipse, a distância é a, e nasce um triângulo: a² = b² + c². Com 5 e 3, c = 4. A excentricidade é c/a = 0,8.',
      gancho: 'E a curva das antenas?', rotulos: [{ t: 'b = 3', em: 'b', d: 4, nota: 'A metade do eixo menor, aqui na vertical.' }, { t: 'Foco: c = 4', em: 'f', d: 4, nota: 'Fica sempre dentro da elipse, no eixo maior.' }, { t: 'Vértice: a = 5', em: 'a', d: 4, nota: 'A ponta do eixo maior, à esquerda do centro.' }],
      previsao: { pergunta: 'Em x²/9 + y²/25 = 1, os focos ficam no eixo…', opcoes: ['x', 'y'], certa: 1, porque: 'O maior denominador está embaixo do y.' } },
    { trilho: 'A antena', quando: 'Ao captar um sinal', onde: 'Numa parabólica', titulo: ['Chegam paralelos.', 'Saem para um ponto.'], tom: 'campo', lugar: antena, dura: 12, planos: plano, retrato: .5,
      texto: 'Parábola é o conjunto dos pontos à mesma distância de um foco e de uma reta, a diretriz. Disso vem um presente: todo raio que chega paralelo ao eixo reflete para o foco. Por isso a antena é parabólica, com o receptor no foco. Ao contrário, lâmpada no foco faz o facho reto do farol. Equação: x² = 4py.',
      gancho: 'E a que tem dois ramos?', rotulos: [{ t: 'Foco', em: 'f', d: 4, nota: 'Onde fica o receptor da antena ou a lâmpada.' }, { t: 'Raio', em: 'r', d: 4, nota: 'Chega paralelo ao eixo, vindo de muito longe.' }, { t: 'Vértice', em: 'v', d: 4, nota: 'A metade do caminho entre o foco e a diretriz.' }] },
    { trilho: 'A hipérbole', quando: 'Ao trocar o sinal', onde: 'Em x²/16 − y²/9 = 1', titulo: ['Na elipse, soma.', 'Aqui, diferença.'], tom: 'aurora', lugar: hiperbole, dura: 13, planos: plano, retrato: .5,
      texto: 'Um sinal de menos, e a curva se abre em duas. Agora é a diferença das distâncias aos focos que não muda: 2a = 8. Os focos ficam para fora das pontas, e a relação também troca: c² = a² + b², e c = 5. As retas brancas são as assíntotas: a curva chega cada vez mais perto, sem encostar.',
      gancho: '', rotulos: [{ t: 'Ponto da curva', em: 'p', d: 4, nota: 'A distância maior menos a menor dá sempre 8.' }, { t: 'Foco', em: 'f', d: 4, nota: 'Em −5. O outro fica em 5, dentro do outro ramo.' }, { t: 'Assíntota', em: 'k', d: 4, nota: 'A reta y = −3x/4, que guia a abertura da curva.' }],
      previsao: { pergunta: 'x² − y² = 9 é uma…', opcoes: ['circunferência', 'hipérbole'], certa: 1, porque: 'Sinais contrários entre os quadrados: hipérbole.' } },
  ],
  fecho: 'Soma de quadrados com números diferentes: elipse. Diferença: hipérbole. Só um quadrado: parábola. Na elipse, a² = b² + c²; na hipérbole, c² = a² + b².',
};
