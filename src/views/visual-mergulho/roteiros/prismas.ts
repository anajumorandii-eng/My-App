import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { deitado, entre3, facesDoPrisma, palco, solido } from '../pecasEspaco';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';
import { abreFecha } from './cubosBlocos';

const { PI, sin, cos, floor, sqrt } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const sobe: Lugar = v => {
  chao(v, -3.4, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), { g, fora, leva } = palco(v, [5.9, -2.2, 0]), X = [3, 4, 5, 6], F = X.map((n, i) => solido(v, facesDoPrisma(n), [TA, TB, TC, TD][i], { opaco: .4, pai: g })), T = placar(v, ['triangular', 'quadrangular', 'pentagonal', 'hexagonal'].map(s => 'prisma ' + s), .32, '#ffffff', 11), A = leva(varetas(v, 1, '#ffffff', .03)); let h = 1.7, n = 3; v.ponto('b', () => fora(v3(.3, 0, .5))); v.ponto('t', () => fora(v3(0, h, 0))); v.ponto('l', () => { const d = deitado(n, 1.1, h / 2); return fora(entre3(d[0], d[n - 1])); });
  return t => { po(t); g.rotation.y = .35 + .25 * sin(t * .3); const u = fase(t, 16, .16) * 4, i = floor(u); n = X[i]; h = Math.max(.02, 1.75 * (trecho(u % 1, .05, .4) - trecho(u % 1, .9, 1))); F.forEach((f, j) => { const k = X[j]; f([...deitado(k, 1.1, 0), ...deitado(k, 1.1, j === i ? h : 1)], j === i); }); const d = deitado(n, 1.1, 0)[0]; A(0, d, d.clone().setY(h)); T(i, v3(5.9, -3.1, .8)); };
};
const pilha: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), N = 16, e = .11, y = -2.5, q = new THREE.Object3D(), { g, fora } = palco(v, [5.9, y, 0], .22), M = [TB, TC].map(c => v.muitas(new THREE.BoxGeometry(1.15, e * .8, .9), { cor: c, luz: .2, contorno: .6, borda: '#ffffff', lustro: .7, relevo: .03, grao: 4 }, N, () => {}, { pai: g })), H = varetas(v, 1, TA, .028), L = varetas(v, 1, '#ffffff', .028), T = placar(v, ['mesma base, mesma altura, mesmo volume'], .27, '#ffffff', 21); let s = .05; const X = [-1.35, .75]; v.ponto('h', () => fora(v3(X[1] + 1.05 + s * (N - 1), N * e * .5, .45))); v.ponto('a', () => fora(v3(X[1] - .575 + s * N * .5, N * e * .5, .45))); v.ponto('r', () => fora(v3(X[0], N * e, .45)));
  return t => { po(t); s = .045 + .035 * sin(t * .5 + .6); [0, 1].forEach(j => { for (let i = 0; i < N; i++) { q.position.set(X[j] + (j ? s * i : 0), (i + .5) * e, 0); q.updateMatrix(); M[j].setMatrixAt(i, q.matrix); } M[j].instanceMatrix.needsUpdate = true; }); const x = X[1] + 1.05 + s * (N - 1); H(0, fora(v3(x, 0, .45)), fora(v3(x, N * e, .45))); L(0, fora(v3(X[1] - .6, 0, .47)), fora(v3(X[1] - .6 + s * N, N * e, .47))); T(0, v3(5.8, -2.8, 1.2)); };
};
const abre: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), { G, g, fora } = palco(v, [5.9, -1.45, 0], .3), s = .56, h = .95, A = s * sqrt(3), L = Array.from({ length: 6 }, () => solido(v, [[0, 1, 2, 3]], TB, { opaco: .62, pai: g, fio: .015 })), B = [0, 1].map(() => solido(v, [[0, 1, 2, 3, 4, 5]], TA, { opaco: .66, pai: g, fio: .015 })), T = placar(v, ['lateral + 2 bases'], .3, '#ffffff', 10), X: P2[] = [[-s / 2, 0], [s / 2, 0], [s, A / 2], [s / 2, A], [-s / 2, A], [-s, A / 2]]; let c = v3(), b = v3(), d = v3(); v.ponto('l', () => fora(c)); v.ponto('b', () => fora(b)); v.ponto('d', () => fora(d));
  return t => { po(t); const k = abreFecha(t, 11, .55), w = (1 - k) * PI / 3, f = k * PI / 2; G.rotation.x = .3 * (1 - k) + .03; g.rotation.y = .4 * (1 - k); let D = [[s / 2, 0]] as [number, number][], E = [[-s / 2, 0]] as [number, number][]; for (let i = 1; i <= 3; i++) { const p = D[i - 1], q = E[i - 1]; D = [...D, [p[0] + s * cos(i * w), p[1] - s * sin(i * w)]]; E = [...E, [q[0] - s * cos(i * w), q[1] - s * sin(i * w)]]; }
    const face = (a: [number, number], z: [number, number]) => [v3(a[0], -h / 2, a[1]), v3(z[0], -h / 2, z[1]), v3(z[0], h / 2, z[1]), v3(a[0], h / 2, a[1])]; const Q = [face(E[0], D[0]), face(D[0], D[1]), face(D[1], D[2]), face(D[2], D[3]), face(E[1], E[0]), face(E[2], E[1])]; Q.forEach((q, i) => L[i](q)); const U = X.map(([x, y]) => v3(x, h / 2 + y * sin(f), -y * cos(f))), V = X.map(([x, y]) => v3(x, -h / 2 - y * sin(f), -y * cos(f))); B[0](U); B[1]([...V].reverse()); c = entre3(Q[1][0], Q[1][2]); b = entre3(U[0], U[3]); d = entre3(V[0], V[3]); T(0, v3(7.55, -2.75, .3), k > .9 ? 1 : 0); };
};
const corte: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), { g, fora } = palco(v, [5.0, -2.35, 0], .3), n = 6, r = .85, h = 2, B = deitado(n, r, 0), K = solido(v, facesDoPrisma(n), '#9fb0ff', { opaco: .16, fio: .014, pai: g }), C = solido(v, [[0, 1, 2, 3, 4, 5]], TA, { opaco: .8, pai: g, fio: .026 }), F = poligono(v, n, TA, { opaco: .6 }), W = poligono(v, n, '#ffffff', { opaco: 0, fio: .01, z: .02 }), T = placar(v, ['paralelo à base: igual', 'inclinado: esticado'], .29, '#ffffff', 13), c: P2 = [7.35, -1.2]; K([...B, ...deitado(n, r, h)]); const base = B.map(p => [c[0] + p.z, c[1] + p.x] as P2); W(base); v.ponto('c', () => fora(v3(r * .5, 1, .3))); v.ponto('f', () => no3([c[0], c[1] + r])); v.ponto('p', () => fora(v3(-r * .5, h, 0)));
  return t => { po(t); g.rotation.y = .5; const u = fase(t, 11, .1), m = .95 * (trecho(u, .3, .5) - trecho(u, .88, 1)), y = 1.02 + .5 * sin(t * .6) * (1 - m / .95); C(B.map(p => v3(p.x, y + m * p.x, p.z))); const e = sqrt(1 + m * m); F(B.map(p => [c[0] + p.z, c[1] + p.x * e] as P2)); T(m > .5 ? 1 : 0, v3(6, -2.85, .9)); };
};
const barraca: Lugar = v => {
  chao(v, -3.0, '#5a7a3a', '#40602a'); const po = poeira(v, 80, '#fff6d0', .016), { g, fora, leva } = palco(v, [5.9, -1.5, 0], .1), a = 1.5, h = 1.15, L = 2.3, K = solido(v, facesDoPrisma(3), '#e8804a', { opaco: .5, pai: g }), B = solido(v, [[0, 1, 2]], TA, { opaco: .85, pai: g, fio: .03 }), C = leva(varetas(v, 1, TC, .04)), T = placar(v, ['base: o triângulo, não o chão'], .29, '#ffffff', 15), t3: P2[] = [[-a / 2, -h / 2], [a / 2, -h / 2], [0, h / 2]]; let P: THREE.Vector3[] = []; const pos = (k: number) => { const w = k * PI / 2; return [-L / 2, L / 2].flatMap(s => t3.map(([x, y]) => v3(x, y * cos(w) + s * sin(w), y * sin(w) - s * cos(w)))); }; P = pos(0); v.ponto('b', () => fora(P[0].clone().add(P[1]).add(P[2]).divideScalar(3))); v.ponto('c', () => fora(entre3(P[1], P[4])));
  return t => { po(t); g.rotation.y = -.6 + .1 * sin(t * .3); const u = fase(t, 11, .05); P = pos(trecho(u, .45, .62) - trecho(u, .9, 1)); K(P); B(P.slice(0, 3)); C(0, P[1], P[4]); T(0, v3(5.9, -2.85, 1)); };
};

export const prismas: Mergulho = {
  id: 'summary-matematica-prismas', materia: 'matematica', orgaos: [], nome: 'A base que se repete',
  atos: [
    { trilho: 'O rastro', quando: 'Ao erguer a base', onde: 'Sobre um polígono', titulo: ['Suba a base.', 'O rastro é o prisma.'], tom: 'ceu', lugar: sobe, dura: 16, planos: plano, retrato: .5,
      texto: 'Pegue um polígono e erga sem girar nem encolher. O caminho dele é um prisma: duas bases iguais e paralelas, ligadas por faces laterais. O nome vem da base: triangular, pentagonal, hexagonal. Há uma face lateral para cada lado dela. Se afinasse até uma ponta, seria pirâmide; se fosse redondo, cilindro.',
      gancho: 'E se ele inclinar?', rotulos: [{ t: 'Base', em: 'b', d: 4, nota: 'O polígono que dá o nome e se repete em cima.' }, { t: 'Outra base', em: 't', d: 4, nota: 'Igual e paralela à de baixo, na altura final.' }, { t: 'Face lateral', em: 'l', d: 4, nota: 'Há uma para cada lado do polígono da base.' }] },
    { trilho: 'A pilha', quando: 'Ao entortar as folhas', onde: 'Em duas pilhas iguais', titulo: ['Entortou a pilha.', 'O volume ficou.'], tom: 'bancada', lugar: pilha, dura: 13, planos: plano, retrato: .5,
      texto: 'Duas pilhas com as mesmas folhas. Empurre uma de lado: nenhuma folha entrou ou saiu, então o volume é o mesmo. V = área da base × altura, reto ou inclinado. Mas a altura é a distância em pé entre as bases, a linha dourada. A aresta branca, deitada, é mais comprida: usá-la faz o volume passar do certo.',
      gancho: 'E para forrar por fora?', rotulos: [{ t: 'Altura', em: 'h', d: 4, nota: 'Medida em 90 graus com as bases. É ela que vale.' }, { t: 'Aresta lateral', em: 'a', d: 4, nota: 'Inclinada e maior: não serve para o volume.' }, { t: 'Pilha reta', em: 'r', d: 4, nota: 'Aqui, aresta e altura têm a mesma medida.' }],
      previsao: { pergunta: 'Prisma oblíquo: base de 20 cm², aresta de 10 cm e altura de 8 cm. O volume é…', opcoes: ['160 cm³', '200 cm³'], certa: 0, porque: '20 × 8 = 160. A aresta de 10 só aparece para distrair.' } },
    { trilho: 'O molde', quando: 'Ao desdobrar', onde: 'Num prisma hexagonal', titulo: ['As laterais', 'viram uma faixa.'], tom: 'campo', lugar: abre, dura: 11, planos: plano, retrato: .5,
      texto: 'Desdobre: as faces laterais formam uma faixa só. O comprimento dela é o perímetro da base, e a largura, a altura do prisma. Então área lateral = perímetro × h. Junte as duas bases e tem a área total. São duas: esquecer uma é erro comum. Se o objeto é um cano ou uma caixa aberta, veja quais bases existem.',
      gancho: 'E se eu cortar ao meio?', rotulos: [{ t: 'Faixa lateral', em: 'l', d: 4, nota: 'Seis retângulos lado a lado, no tamanho do perímetro.' }, { t: 'Uma base', em: 'b', d: 4, nota: 'O hexágono de cima, que dobra sobre a faixa.' }, { t: 'A outra', em: 'd', d: 4, nota: 'Igual à de cima: por isso a base conta duas vezes.' }] },
    { trilho: 'O corte', quando: 'Ao passar a lâmina', onde: 'Em duas inclinações', titulo: ['Corte reto repete.', 'Corte torto estica.'], tom: 'noite', lugar: corte, dura: 11, planos: plano, retrato: .5,
      texto: 'Corte em paralelo à base, em qualquer altura: sai sempre a mesma figura. Incline a lâmina, e a seção se estica numa direção; na outra, mantém a medida. Ao lado, a seção vista de frente, com o contorno da base para comparar. É o que acontece ao fatiar um pepino na diagonal: a rodela fica comprida.',
      gancho: 'E se o prisma estiver deitado?', rotulos: [{ t: 'Lâmina', em: 'c', d: 4, nota: 'A região dourada é a seção feita no sólido.' }, { t: 'Seção de frente', em: 'f', d: 4, nota: 'O contorno branco, por trás, é a base original.' }, { t: 'Base de cima', em: 'p', d: 4, nota: 'Toda seção paralela a ela tem a mesma área.' }] },
    { trilho: 'A barraca', quando: 'Ao deitar o prisma', onde: 'Num acampamento', titulo: ['O chão não é', 'sempre a base.'], tom: 'tarde', lugar: barraca, dura: 11, planos: plano, retrato: .5,
      texto: 'A barraca é um prisma deitado. Ela se apoia num retângulo, mas as bases são os dois triângulos, na frente e no fundo. A "altura" do prisma é o comprimento da barraca. Triângulo de 2 m por 1,5 m: 1,5 m². Com 3 m de comprimento, cabem 4,5 m³. Procure as duas faces iguais e paralelas antes de calcular.',
      gancho: '', rotulos: [{ t: 'Base', em: 'b', d: 4, nota: 'O triângulo da entrada, igual ao do fundo.' }, { t: 'Altura do prisma', em: 'c', d: 4, nota: 'A distância entre os triângulos, mesmo deitada.' }],
      previsao: { pergunta: 'Um telhado em prisma: triângulo de 6 m² e casa de 10 m de comprimento. O sótão tem…', opcoes: ['60 m³', '20 m³'], certa: 0, porque: '6 × 10 = 60. O terço só entra em pirâmide e cone.' } },
  ],
  fecho: 'Prisma: base repetida em paralelo. Volume é base × altura em pé, reto ou inclinado. Área lateral é perímetro × altura, e são duas bases.',
};
