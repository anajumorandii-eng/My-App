import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, canto, circulo, meio, no3, poligono, polar, rumo, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, acos, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180, CHAO = -2.95;

/** A empena do modelo: 35° de cada lado, medidos na malha. `h` é a altura da casa. */
export function empenaDaCasa(v: Parameters<Lugar>[0], x: number, h: number, z = -.12) {
  const g = v.grupoVazio({ gira: [0, PI / 2, 0] }); criatura(v, 'casa-branca', h, { pai: g }, { relevo: .02, contorno: .3, lustro: .4 }); const b = new THREE.Box3().setFromObject(g); g.scale.setScalar(h / (b.max.y - b.min.y)); b.setFromObject(g); g.position.set(x - (b.min.x + b.max.x) / 2, CHAO - b.min.y, z - b.max.z); const k = h / .2655, m: P2 = [x + .006 * k, CHAO + h];
  return [[m[0] - .112 * k, m[1] - .079 * k], [m[0] + .112 * k, m[1] - .079 * k], m] as P2[];
}
const empena: Lugar = v => {
  chao(v, CHAO - .02, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), L = empenaDaCasa(v, 5.9, 2.95), F = poligono(v, 3, TA, { opaco: .4 }), S = [TB, TC, TD].map(k => setor(v, k, { z: .1 })), T = placar(v, ['35° + 35° + 110° = 180°'], .27, '#ffffff', 12); 'abc'.split('').forEach((c, i) => v.ponto(c, () => no3(L[i], .1)));
  return t => { po(t); F(L); S.forEach((s, i) => canto(s, L, i, .4 + .03 * sin(t * 1.5 + i))); T(0, v3(5.9, -2.75, .9)); };
};
const rasga: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), F = poligono(v, 3, '#8f9cff', { opaco: .3 }), S = [TB, TC, TD].map(k => setor(v, k, { opaco: .9 })), R = varetas(v, 1, '#ffffff', .026), c: P2 = [5.9, -2.5]; let L: P2[] = [[4.3, -1.5], [7.5, -1.5], [5.3, .0]]; v.ponto('v', () => no3(L[2])); v.ponto('l', () => v3(7.2, -2.5, 0));
  return t => { po(t); const u = fase(t, 10, .6), k = trecho(u, .25, .55) - trecho(u, .92, 1); L = [[4.3, -1.5], [7.5, -1.5], [5.75 + .8 * sin(t * .22 - 4), .0]]; F(L); const A: [number, number][] = L.map((p, i) => { const q = L[(i + 1) % 3], r = L[(i + 2) % 3], a = rumo(p, q); let d = rumo(p, r) - a; if (d < 0) d += 2 * PI; return [a, d]; }), o = [A[1][1] + A[2][1], 0, A[1][1]].map((x, i) => i === 0 ? x : x); L.forEach((p, i) => { const q = meio(p, c, k), a = A[i][0] + (o[i] - A[i][0]) * k; S[i]([q[0], q[1] + .5 * sin(PI * k)], .5 + .2 * k, a, a + A[i][1]); }); R(0, v3(4.6, c[1], 0), v3(7.2, c[1], 0)); };
};
const externo: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), F = poligono(v, 3, TA, { opaco: .3 }), S = [TB, TC].map(k => setor(v, k)), E = [TB, TC].map(k => setor(v, k)), R = varetas(v, 1, '#ffffff', .022), T = placar(v, ['50° + 60° = 110°'], .32, '#ffffff', 9); const A: P2 = [4.1, -2.2], B: P2 = [6.55, -2.2]; const h = 2.45 * Math.tan(50 * G) * Math.tan(70 * G) / (Math.tan(50 * G) + Math.tan(70 * G)), C: P2 = [4.1 + h / Math.tan(50 * G), -2.2 + h], L = [A, B, C]; v.ponto('a', () => no3(A)); v.ponto('c', () => no3(C)); v.ponto('e', () => no3(polar(B, .75, 55 * G)));
  return t => { po(t); F(L); canto(S[0], L, 0, .5); canto(S[1], L, 2, .5); R(0, no3(B), v3(8.3, -2.2, .05)); const k = .5 + .5 * sin(min(1, fase(t, 6, .2) * 2.2) * PI - PI / 2); E[0](B, .7, 0, 50 * G * k); E[1](B, .7, 50 * G, (50 + 60 * k) * G); T(0, v3(6.2, -2.7, .3)); };
};
const fecha: Lugar = v => {
  chao(v, -2.95, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), R = varetas(v, 1, TA, .05), Q = [TB, TC].map(k => varetas(v, 1, k, .05)), N = pontos(v, 4, '#ffffff', .075), T = placar(v, ['3, 4 e 6: fecha', '3, 4 e 7: vira reta', '3, 4 e 9: não fecha'], .28, '#ffffff', 12), e = .44, X = [6, 7, 9]; let A: P2 = [4, -2], P: P2 = [5, -1]; v.ponto('b', () => no3(meio(A, [A[0] * 2, A[1]], 0))); v.ponto('p', () => no3(P)); let l = 6;
  return t => { po(t); const u = fase(t, 12, .3) * 3, i = Math.floor(u) % 3, k = trecho(u % 1, .8, 1); l = X[i] + (X[(i + 1) % 3] - X[i]) * k; const w = l * e, y = -2.0; A = [5.95 - w / 2, y]; const B: P2 = [5.95 + w / 2, y], a = l < 7 ? acos((9 + l * l - 16) / (6 * l)) : 0, b = l < 7 ? acos((16 + l * l - 9) / (8 * l)) : 0, s = .1 * (l > 7.05 ? 1 : 0) * (1 + .4 * sin(t * 2)); P = polar(A, 3 * e, a + s * 2); const q = polar(B, 4 * e, PI - b - s * 1.6); R(0, no3(A, 0), no3(B, 0)); Q[0](0, no3(A, .06), no3(P, .06)); Q[1](0, no3(B, .06), no3(q, .06)); [A, B, P, q].forEach((p, n) => N(n, no3(p, .08))); T(k > .5 ? (i + 1) % 3 : i, v3(5.95, -2.55, .3)); };
};
const classes: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), O: P2 = [5.9, -2.2], r = 1.5; circulo(v, '#9ad8ff', r, O, { opaco: .05, fio: .012 }); const F = poligono(v, 3, TA, { opaco: .4 }), S = setor(v, TC), T = placar(v, ['acutângulo', 'retângulo', 'obtusângulo'], .3, '#ffffff', 9), A: P2 = [O[0] - r, O[1]], B: P2 = [O[0] + r, O[1]]; let C: P2 = [6, 0]; v.ponto('c', () => no3(C)); v.ponto('d', () => no3(A));
  return t => { po(t); const u = fase(t, 12, .6) * 3, i = Math.floor(u) % 3, k = trecho(u % 1, .75, 1), R = [1.52, 1, .55], q = (R[i] + (R[(i + 1) % 3] - R[i]) * k) * r, a = (62 + 18 * sin(t * .6)) * G; C = polar(O, q, a); const L = [A, B, C], m = canto(S, L, 2, .42, Math.abs(q - r) < .01); T(m < 89.6 * G ? 0 : m < 90.4 * G ? 1 : 2, v3(5.9, -2.65, .3)); F(L); };
};

export const angulosDoTriangulo: Mergulho = {
  id: 'summary-matematica-angulos-em-triangulos', materia: 'matematica', orgaos: ['casa-branca'], nome: 'A empena da casa',
  atos: [
    { trilho: 'A empena', quando: 'Ao olhar para o telhado', onde: 'Na lateral da casa', titulo: ['Três cantos.', 'Uma soma só.'], tom: 'bancada', lugar: empena, dura: 8, planos: plano, retrato: .5,
      texto: 'O telhado fecha um triângulo no alto da parede. Com 35° de cada lado, a ponta tem de medir 110°, porque os três somam 180°. Erga a cumeeira: a ponta afina e os cantos de baixo crescem na mesma conta. Casa grande ou maquete, tanto faz: a soma não depende do tamanho nem do tipo de triângulo.',
      gancho: 'Por que justamente 180°?', rotulos: [{ t: 'Canto', em: 'a', d: 4, nota: 'A inclinação do telhado deste lado da casa.' }, { t: 'O outro', em: 'b', d: 4, nota: 'Igual ao primeiro: os dois caibros têm o mesmo tamanho.' }, { t: 'Cumeeira', em: 'c', d: 4, nota: 'O que falta para 180 graus fica na ponta.' }] },
    { trilho: 'Os três cantos', quando: 'Ao rasgar e juntar', onde: 'Sobre uma linha', titulo: ['Rasgue os cantos.', 'Formam uma reta.'], tom: 'noite', lugar: rasga, dura: 10, planos: plano, retrato: .5,
      texto: 'Recorte os três cantos e encoste as pontas: eles cobrem exatamente meia volta. A prova usa uma paralela à base pelo vértice de cima. Os ângulos de baixo reaparecem lá em cima, como alternos internos, um de cada lado do terceiro. Juntos, fazem uma linha reta: 180°. O triângulo muda, e a reta continua fechando.',
      gancho: 'E do lado de fora?', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'Ele anda, os ângulos mudam, e a soma não.' }, { t: 'Meia volta', em: 'l', d: 4, nota: 'Os três encaixam aqui sem sobra nem falta.' }],
      previsao: { pergunta: 'Os ângulos de um triângulo estão na razão 2 : 3 : 4. O maior mede…', opcoes: ['80°', '90°'], certa: 0, porque: '2x + 3x + 4x = 180°, então x = 20° e 4x = 80°.' } },
    { trilho: 'O de fora', quando: 'Ao prolongar um lado', onde: 'Depois do vértice', titulo: ['O externo junta', 'os dois distantes.'], tom: 'campo', lugar: externo, dura: 6, planos: plano, retrato: .5,
      texto: 'Prolongue a base e aparece o ângulo externo. Ele completa 180° com o vizinho de dentro. Mas os outros dois internos também completam 180° com esse mesmo vizinho. Logo, o externo vale a soma dos dois que não encostam nele: 50° + 60° = 110°. Ele poupa uma conta em quase toda figura de prova.',
      gancho: 'Quaisquer três lados servem?', rotulos: [{ t: 'Não vizinho', em: 'a', d: 4, nota: 'Mede 50 graus e entra inteiro no externo.' }, { t: 'Não vizinho', em: 'c', d: 4, nota: 'Mede 60 graus e completa tudo o que faltava.' }, { t: 'Externo', em: 'e', d: 4, nota: 'Suplementar ao interno de 70, não igual a ele.' }] },
    { trilho: 'Fecha ou não', quando: 'Com três varetas', onde: 'Em volta de uma base', titulo: ['Lado comprido demais', 'não fecha.'], tom: 'aurora', lugar: fecha, dura: 12, planos: plano, retrato: .5,
      texto: 'Três varetas só fecham um triângulo se cada uma for menor que a soma das outras duas. Com 3, 4 e 6, fecha. Com 3, 4 e 7, as pequenas deitam sobre a grande: vira segmento. Com 3, 4 e 9, as pontas nem se alcançam. Basta testar o maior lado. E ele também precisa ser maior que a diferença dos outros.',
      gancho: 'Que tipos de triângulo existem?', rotulos: [{ t: 'Base', em: 'b', d: 4, nota: 'É o lado maior: é ele que decide se a figura fecha.' }, { t: 'Ponta', em: 'p', d: 4, nota: 'Tem de encontrar a ponta da outra vareta.' }],
      previsao: { pergunta: 'Dois lados medem 5 e 8. O terceiro, inteiro, pode ter quantos valores?', opcoes: ['9', '12'], certa: 0, porque: 'Tem de ficar entre 3 e 13, sem tocar nos dois: de 4 a 12 são 9 valores.' } },
    { trilho: 'Os tipos', quando: 'Ao mover o vértice', onde: 'Em torno de um círculo', titulo: ['Fora, agudo.', 'Na linha, reto.'], tom: 'ceu', lugar: classes, dura: 12, planos: plano, retrato: .5,
      texto: 'Pelos ângulos, o triângulo é acutângulo, retângulo ou obtusângulo. O círculo que tem a base como diâmetro separa os três: fora dele o ângulo de cima é agudo; em cima da linha, reto; dentro, obtuso. Pelos lados, é equilátero, isósceles ou escaleno. No isósceles, lados iguais ficam diante de ângulos iguais.',
      gancho: '', rotulos: [{ t: 'Vértice', em: 'c', d: 4, nota: 'A posição dele no círculo decide a classe.' }, { t: 'Diâmetro', em: 'd', d: 4, nota: 'A base fixa: vai de uma ponta à outra do círculo.' }] },
  ],
  fecho: 'Os três ângulos somam sempre 180°. O externo vale a soma dos dois internos distantes, e três lados só fecham se o maior for menor que a soma dos outros.',
};
