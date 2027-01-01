import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { mar, pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, retas } from '../pecasPlano';
import { roda } from './circunferenciaAnalitica';
import { TA, TB, TC, TD, no3, polar, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, sqrt, max } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const K = { em: [5.9, -1.3] as P2, e: .27, X: [-7, 7] as const, Y: [-6, 6] as const, cada: 1, numeros: false };

const poente: Lugar = v => {
  const y0 = -1.55, uT = { value: 0 }, po = poeira(v, 70, '#fff0c8', .014), R = .95, S = criatura(v, 'sol', 2 * R * 1.732, {}, { luz: 1, contorno: .8, borda: '#fff0b8', relevo: 0 }); mar(v, { w: 60, d: 14, em: [5, y0 - .35, 5.4], altura: 'float altura(vec2 p) { return .03 * sin(p.x * 1.5 + uT) + .03 * sin(p.y * 2.1 + p.x * .5 - uT * .8); }', amp: .06, uniforms: { uT }, cabeca: 'uniform float uT;', cor: '#a8583a' }); const L = varetas(v, 1, '#ffffff', .026), D = varetas(v, 1, TB, .03), H = [1.55, .95, .4], T = placar(v, ['d > r: externa', 'd = r: tangente', 'd < r: secante'], .36, '#ffffff', 8), z = -.5, zf = .55; L(0, v3(3.5, y0, zf), v3(8.3, y0, zf)); let h = 1; const c = () => v3(5.9, y0 + h, z); v.ponto('c', () => c().setZ(zf)); v.ponto('d', () => v3(5.9, y0 + h * .4, zf)); v.ponto('h', () => v3(7.9, y0, zf));
  return t => { po(t); uT.value = t; const { i, j, k, q } = passos(t, 14, .9, 3, .4); h = mistura(H[i], H[j], k); S.position.copy(c()); S.rotation.y = t * .05; D(0, v3(5.9, y0, zf), v3(5.9, y0 + h, zf)); T(q, v3(5.9, -2.75, 1.6)); };
};
const comparar: Lugar = v => {
  chao(v, -3.35, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, K), C = roda(v, TB), R = retas(v, 1, TA, p, K.X, K.Y, .032), D = varetas(v, 1, TC, .038), P = pontos(v, 2, '#ffffff', .08), N = [35, 25, 15], T = placar(v, ['35/5 = 7, maior que 5: externa', '25/5 = 5, igual ao raio: tangente', '15/5 = 3, menor que 5: secante'], .29, '#ffffff', 17), o = p(0, 0); C(o, 5 * K.e); let d = 5; v.ponto('c', () => no3(o)); v.ponto('d', () => no3(p(d * .6 * .5, d * .8 * .5))); v.ponto('r', () => no3(p(d * .6 + 3.2, d * .8 - 2.4)));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .15, 3, .4); d = mistura(N[i], N[j], k) / 5; R(0, [3, 4, -5 * d]); D(0, no3(o, .07), no3(p(d * .6, d * .8), .07)); const m = sqrt(max(0, 25 - d * d)), on = d < 5.02 ? 1 : 0; [1, -1].forEach((s, n) => P(n, no3(p(d * .6 + s * m * .8, d * .8 - s * m * .6), .1), on)); T(q, v3(5.9, -3.12, .5)); };
};
const delta: Lugar = v => {
  chao(v, -3.35, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), W = { ...K, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const }, p = cartesiano(v, W), C = roda(v, TB), R = retas(v, 1, TA, p, W.X, W.Y, .034), P = pontos(v, 2, TC, .1), D = [0, 2 * sqrt(2), 3.6], T = placar(v, ['Δ > 0: dois pontos', 'Δ = 0: um ponto', 'Δ < 0: nenhum ponto'], .34, '#ffffff', 11); C(p(0, 0), 2 * W.e); let n = 0; const X = (s: number) => (n + s * sqrt(max(0, 8 - n * n))) / 2; v.ponto('a', () => no3(p(X(1), n - X(1)), .1)); v.ponto('b', () => no3(p(X(-1), n - X(-1)), .1)); v.ponto('c', () => no3(p(-1.73, -1)));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .9, 3, .4); n = mistura(D[i], D[j], k); R(0, [1, 1, -n]); const on = n < 2.84 ? 1 : 0; [1, -1].forEach((s, m) => P(m, no3(p(X(s), n - X(s)), .1), on)); T(q, v3(5.9, -3.1, .5)); };
};
const faisca: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 60, '#ffe8c8', .016), c: P2 = [5.2, -1.45], r = 1.15, a = .55, G = v.grupoVazio({ em: [c[0], c[1], -.25] }); v.malha(new THREE.CylinderGeometry(r, r, .4, 90).rotateX(PI / 2), { cor: '#a8a29a', mancha: '#7a746c', manchas: .7, grao: 9, relevo: .25, contorno: .3, lustro: .2 }, { pai: G }); v.malha(new THREE.CylinderGeometry(.14, .14, .56, 40).rotateX(PI / 2), { cor: '#5a4634', relevo: .05, lustro: .8 }, { pai: G }); const q = polar(c, r, a), u: P2 = [sin(a), -cos(a)], R = varetas(v, 1, TC, .034), L = varetas(v, 1, TB, .026), S = setor(v, TD, { z: .1 }), N = 90, F = pontos(v, N, '#ffd070', .026), T = placar(v, ['raio e tangente: 90°'], .34, '#ffffff', 11), z = .05; L(0, v3(q[0] - u[0] * 1.5, q[1] - u[1] * 1.5, z), v3(q[0] + u[0] * 2.1, q[1] + u[1] * 2.1, z)); R(0, v3(c[0], c[1], z + .03), v3(q[0], q[1], z + .03)); S(q, .22, a + PI, a + 1.5 * PI, true); v.ponto('c', () => v3(c[0], c[1], .1)); v.ponto('q', () => v3(q[0], q[1], .1)); v.ponto('t', () => v3(q[0] - u[0] * 1.35, q[1] - u[1] * 1.35, .1));
  return t => { po(t); G.rotation.z = -t * 1.6; for (let i = 0; i < N; i++) { const k = fase(t, 1.5, i / N), d = k * 2.5, w = (((i * 37) % N) / N - .5) * .3 * k; F(i, v3(q[0] + u[0] * d + cos(a) * w, q[1] + u[1] * d + sin(a) * w, .06 + w * .4), k > .97 ? 0 : 1 - .6 * k); } T(0, v3(5.5, -3.02, .5)); };
};
const cordaCena: Lugar = v => {
  chao(v, -3.35, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), o: P2 = [5.9, -1.3], e = .29, C = roda(v, TB), D = varetas(v, 1, TC, .036), H = varetas(v, 1, TA, .042), R = varetas(v, 2, '#ffffff', .02), S = setor(v, TD), N = [3, 4, 0], T = placar(v, ['d = 3: metade 4, corda 8', 'd = 4: metade 3, corda 6', 'd = 0: o diâmetro, 10'], .32, '#ffffff', 13); C(o, 5 * e); let d = 3; const m = () => sqrt(25 - d * d); v.ponto('c', () => no3(o)); v.ponto('d', () => no3([o[0], o[1] + d * e])); v.ponto('m', () => no3([o[0] + m() * e, o[1] + d * e]));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .9, 3, .35); d = mistura(N[i], N[j], k); const y = o[1] + d * e, x = m() * e; D(0, no3(o, .06), no3([o[0], y], .06), d > .1 ? 1 : 0); H(0, no3([o[0] - x, y], .07), no3([o[0] + x, y], .07)); [1, -1].forEach((s, n) => R(n, no3(o, .05), no3([o[0] + s * x, y], .05))); S([o[0], y], d > .6 ? .17 : .001, -PI / 2, 0, true); T(q, v3(5.9, -3.1, .5)); };
};

export const retaCircunferencia: Mergulho = {
  id: 'summary-matematica-posicoes-relativas-entre-uma-reta-e-uma-circunferencia', materia: 'matematica', orgaos: ['sol'], nome: 'O sol encosta no horizonte',
  atos: [
    { trilho: 'O poente', quando: 'No fim da tarde', onde: 'Sobre a linha do mar', titulo: ['Longe, encostado,', 'atravessado.'], tom: 'tarde', lugar: poente, dura: 14, planos: plano, retrato: .5,
      texto: 'O sol desce até o horizonte. Primeiro, a reta não toca o disco: externa. Por um instante, encosta num ponto só: tangente. Depois, corta em dois pontos: secante. O que decide é a distância do centro até a reta, comparada com o raio. Com o raio, e não com o diâmetro: esse é o deslize clássico.',
      gancho: 'E com números?', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'É dele que se mede a distância até a reta.' }, { t: 'd', em: 'd', d: 4, nota: 'A distância do centro ao horizonte, na vertical.' }, { t: 'Reta', em: 'h', d: 4, nota: 'O horizonte: toca o disco em 0, 1 ou 2 pontos.' }] },
    { trilho: 'A régua', quando: 'Ao aproximar a reta', onde: 'De x² + y² = 25', titulo: ['Calcule d.', 'Compare com 5.'], tom: 'ceu', lugar: comparar, dura: 13, planos: plano, retrato: .5,
      texto: 'Circunferência de raio 5 no centro do plano. A reta é 3x + 4y = k. A distância até a origem é k ÷ 5. Com k = 35, dá 7: passa longe. Com 25, dá 5: encosta. Com 15, dá 3: corta. É o caminho mais rápido na prova: uma distância, uma comparação, sem resolver sistema.',
      gancho: 'E se eu preferir o sistema?', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'A origem. Em outras contas, leia-o na equação.' }, { t: 'Distância', em: 'd', d: 4, nota: 'Sai do centro e chega à reta em ângulo reto.' }, { t: 'Reta', em: 'r', d: 4, nota: 'Mantém a mesma inclinação e só muda de lugar.' }],
      previsao: { pergunta: 'x² + y² = 9 e a reta x + y = 6: a posição é…', opcoes: ['secante', 'externa'], certa: 1, porque: 'd = 6 ÷ √2, perto de 4,2, maior que o raio 3.' } },
    { trilho: 'O delta', quando: 'Ao juntar as equações', onde: 'Numa de 2º grau', titulo: ['Cada raiz', 'é um ponto.'], tom: 'noite', lugar: delta, dura: 13, planos: plano, retrato: .5,
      texto: 'Isole o y da reta e ponha na circunferência. Sobra uma equação do 2º grau em x. Duas raízes, dois pontos de encontro. Os pontos se aproximam, viram um só, e o delta é zero: tangente. Delta negativo: nenhum encontro. Use este caminho quando a pergunta for quais são os pontos.',
      gancho: 'O que a tangente tem de especial?', rotulos: [{ t: 'Uma raiz', em: 'a', d: 4, nota: 'O x deste ponto é uma das soluções da equação.' }, { t: 'Outra raiz', em: 'b', d: 4, nota: 'Junta-se à primeira quando a reta vira tangente.' }, { t: 'x² + y² = 4', em: 'c', d: 4, nota: 'A curva que recebe o y da reta no lugar do seu.' }] },
    { trilho: 'A faísca', quando: 'Ao amolar uma faca', onde: 'Na pedra que gira', titulo: ['A faísca sai reta,', 'e reta com o raio.'], tom: 'bancada', lugar: faisca, dura: 12, planos: plano, retrato: .5,
      texto: 'As faíscas de um esmeril escapam pela tangente. Ela faz 90° com o raio no ponto de contato. Não é coincidência: ali, o raio é a menor distância do centro até a reta, e menor distância é sempre perpendicular. Com isso você acha a tangente num ponto: o m dela é o oposto do inverso do m do raio.',
      gancho: 'E quando a reta atravessa?', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'O eixo da pedra, de onde sai o raio até o contato.' }, { t: 'Contato', em: 'q', d: 4, nota: 'O único ponto comum entre a reta e a pedra.' }, { t: 'Tangente', em: 't', d: 4, nota: 'A direção em que a faísca vai quando se solta.' }] },
    { trilho: 'A corda', quando: 'Ao cortar por dentro', onde: 'Com raio 5', titulo: ['Metade da corda', 'é um cateto.'], tom: 'aurora', lugar: cordaCena, dura: 13, planos: plano, retrato: .5,
      texto: 'A secante recorta uma corda. A perpendicular do centro cai bem no meio dela. Raio, distância e meia corda formam um triângulo retângulo: 5² = 3² + 4². Meia corda 4, corda 8. Quanto mais perto do centro, maior a corda; passando por ele, é o diâmetro. Não esqueça de dobrar no fim.',
      gancho: '', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'Os dois raios até as pontas têm o mesmo tamanho.' }, { t: 'Meio da corda', em: 'd', d: 4, nota: 'Onde a perpendicular chega, dividindo ao meio.' }, { t: 'Ponta', em: 'm', d: 4, nota: 'Está na circunferência, sempre a 5 do centro.' }],
      previsao: { pergunta: 'Raio 13 e distância 5 ao centro: a corda mede…', opcoes: ['12', '24'], certa: 1, porque: '13² − 5² = 144, metade 12, corda inteira 24.' } },
  ],
  fecho: 'Compare a distância do centro à reta com o raio: maior, externa; igual, tangente; menor, secante. Na tangente, raio e reta fazem 90°.',
};
