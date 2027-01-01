import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { cota } from '../pecasOtica';
import { entre3, facesDaPiramide, facesDoPrisma, palco, solido } from '../pecasEspaco';
import { TA, TB, TC, TD, varetas } from '../pecasPlana';
import { abreFecha } from './cubosBlocos';

const { sin, cos, acos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const quad = (l: number, y: number) => [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([i, j]) => v3(i * l / 2, y, j * l / 2));

const gize: Lugar = v => {
  chao(v, -2.8, '#c8a468', '#a8824a'); const po = poeira(v, 140, '#fff0d0', .018), g = v.grupoVazio({ em: [5.9, 0, -1.7] }); criatura(v, 'piramides', 7.4, { pai: g }, { relevo: .04, contorno: .2, lustro: .1 }); const b = new THREE.Box3().setFromObject(g); g.position.y = -2.85 - b.min.y; const T = placar(v, ['147 m'], .3, '#5a2c0c', 5), C = cota(v, ['230 m'], '#5a2c0c', .28, 5), L = varetas(v, 12, '#7a3c10', .024), y = b.max.y - b.min.y - 2.85; v.ponto('p', () => v3(5.9, y, -1.7)); v.ponto('h', () => v3(5.9, y * .5 - 1.4, -.1)); v.ponto('b', () => v3(6.9, -2.6, .1));
  return t => { po(t); const z = .1, top = y * .9 + .05, k = trecho(fase(t, 9, .6), .05, .4); for (let i = 0; i < 12; i++) L(i, v3(5.8, -2.6 + (top + 2.6) * (i + .1) / 12, z), v3(5.8, -2.6 + (top + 2.6) * (i + .7) / 12, z), i / 12 < k ? 1 : 0); T(0, v3(6.25, -1.6, .3)); C(4.45, 7.15, -2.42, 0, 1.3); };
};
const tres: Lugar = v => {
  chao(v, -3.4, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), { g, fora } = palco(v, [5.9, -1.25, 0], .38), l = 1.65, c = (x: number, y: number, z: number) => v3((x - .5) * l, (y - .5) * l, (z - .5) * l), O = [0, 0, 0] as const, B = [[[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], D = [v3(1, -.25, -.25), v3(-.25, 1, -.25), v3(-.25, -.25, 1)], F = [TA, TB, TC].map(k => solido(v, facesDaPiramide(4), k, { opaco: .62, pai: g })), T = placar(v, ['um cubo', 'três pirâmides iguais'], .32, '#ffffff', 12); let M = D.map(() => v3()); 'abc'.split('').forEach((n, i) => v.ponto(n, () => fora(M[i])));
  return t => { po(t); g.rotation.y = -.55 + .3 * sin(t * .3); const k = abreFecha(t, 10, .3); M = B.map((f, i) => { const d = D[i].clone().multiplyScalar(.55 * k), P = [...f.map(p => c(p[0], p[1], p[2]).add(d)), c(...O).add(d)]; F[i](P); return entre3(P[0], P[2]); }); T(k > .5 ? 1 : 0, v3(5.9, -3.1, .8)); };
};
const apotema: Lugar = v => {
  chao(v, -3.45, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), { g, fora, leva } = palco(v, [5.9, -2.1, 0], .2), e = .5, B = quad(6 * e, 0), P = v3(0, 4 * e, 0), K = solido(v, facesDaPiramide(4), TB, { opaco: .18, fio: .016, pai: g }), m = v3(0, 0, 3 * e), O = v3(), H = leva(varetas(v, 1, TA, .038)), R = leva(varetas(v, 1, TD, .038)), A = leva(varetas(v, 1, TC, .038)), F = solido(v, [[0, 1, 2]], '#ffffff', { opaco: .22, fio: 0, pai: g }), T = placar(v, ['4² + 3² = 5²'], .34, '#ffffff', 8); K([...B, P]); H(0, O, P); R(0, O, m); A(0, m, P); F([O, m, P]); v.ponto('h', () => fora(P.clone().multiplyScalar(.62))); v.ponto('r', () => fora(m.clone().multiplyScalar(.5))); v.ponto('a', () => fora(entre3(m, P, .55)));
  return t => { po(t); g.rotation.y = .95 + .3 * sin(t * .35); T(0, v3(5.9, -3.12, .9)); };
};
const estrela: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), { G, g, fora } = palco(v, [5.9, -1.4, 0], .5), l = 1.15, ap = 1.0, B = solido(v, [[0, 1, 2, 3]], TA, { opaco: .7, pai: g }), F = [0, 1, 2, 3].map(() => solido(v, [[0, 1, 2]], TB, { opaco: .6, pai: g })), L = varetas(v, 1, TC, .03), T = placar(v, ['lateral = perímetro × apótema / 2'], .28, '#ffffff', 17), f0 = acos(-l / 2 / ap); g.add(L.M); let A: THREE.Vector3[] = []; v.ponto('b', () => fora(v3(0, 0, .03))); v.ponto('f', () => fora(A[0].clone().multiplyScalar(.75))); v.ponto('a', () => fora(A[3].clone().multiplyScalar(.72)));
  return t => { po(t); const k = abreFecha(t, 10, .3), f = f0 * (1 - k); G.rotation.x = -.95 * (1 - k) - .04; g.rotation.z = .35 * (1 - k); const q = (i: number) => v3(l / 2 * (i === 0 || i === 3 ? 1 : -1), l / 2 * (i < 2 ? 1 : -1), 0), c = [0, 1, 2, 3].map(q); B([c[0], c[1], c[2], c[3]]); A = [0, 1, 2, 3].map(i => { const a = c[i], b = c[(i + 1) % 4], m = entre3(a, b), o = m.clone().normalize(), p = m.clone().addScaledVector(o, ap * cos(f)).add(v3(0, 0, ap * sin(f))); F[i]([b, a, p]); if (i === 3) L(0, m.clone().add(v3(0, 0, .02)), p.clone().add(v3(0, 0, .02))); return p; }); T(0, v3(5.9, -3.1, .5)); };
};
const tronco: Lugar = v => {
  chao(v, -3.45, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), { g, fora } = palco(v, [5.9, -2.2, 0], .28), l = 2.1, h = 2.0, K = solido(v, facesDoPrisma(4), TB, { opaco: .5, pai: g }), P = solido(v, facesDaPiramide(4), TA, { opaco: .65, pai: g }), T = placar(v, ['inteira: 8 partes', 'ponta: 1    tronco: 7'], .32, '#ffffff', 12); K([...quad(l, 0), ...quad(l / 2, h / 2)]); let s = 0; v.ponto('p', () => fora(v3(0, h * .75 + s, 0))); v.ponto('t', () => fora(v3(0, h * .25, l * .4))); v.ponto('c', () => fora(v3(l / 4, h / 2, l / 4)));
  return t => { po(t); g.rotation.y = .45 + .2 * sin(t * .3); const k = abreFecha(t, 10, .3); s = .45 * k; P([...quad(l / 2, h / 2 + s), v3(0, h + s, 0)]); T(k > .5 ? 1 : 0, v3(5.9, -3.12, .9)); };
};

export const piramidesSolidos: Mergulho = {
  id: 'summary-matematica-piramides', materia: 'matematica', orgaos: ['piramides'], nome: 'Um terço do bloco',
  atos: [
    { trilho: 'Gizé', quando: 'Há uns 4.500 anos', onde: 'Na margem do Nilo', titulo: ['Base de 230 metros.', 'Ponta a 147.'], tom: 'tarde', lugar: gize, dura: 9, planos: plano, retrato: .5,
      texto: 'A pirâmide de Quéops nasceu com base quadrada de 230 m e uns 147 m de altura. Um bloco com essas medidas teria 7,8 milhões de metros cúbicos. A pirâmide tem um terço: 2,6 milhões. Ela afina até uma ponta só, e por isso cabe muito menos do que parece. De onde vem esse terço?',
      gancho: 'Dá para ver o terço?', rotulos: [{ t: 'Vértice', em: 'p', d: 4, nota: 'A ponta em que as quatro faces se encontram.' }, { t: 'Altura', em: 'h', d: 4, nota: 'Desce da ponta ao centro da base, por dentro.' }, { t: 'Base', em: 'b', d: 4, nota: 'Um quadrado de 230 por 230 m: 52.900 m² de chão.' }] },
    { trilho: 'O terço', quando: 'Ao desmontar o cubo', onde: 'A partir de um canto', titulo: ['Três pirâmides', 'fazem um cubo.'], tom: 'noite', lugar: tres, dura: 10, planos: plano, retrato: .5,
      texto: 'Abra o cubo a partir de um canto: saem três pirâmides iguais. Cada uma tem uma face inteira como base e a aresta como altura. Juntas, enchem o cubo sem sobra. Logo, cada uma é 1/3 de base × altura. A regra vale para qualquer base, e também para o cone. Sem o terço, a resposta sai três vezes maior.',
      gancho: 'Que altura usar na face?', rotulos: [{ t: 'Primeira', em: 'a', d: 4, nota: 'Base na face direita do cubo, ponta no canto comum.' }, { t: 'Segunda', em: 'b', d: 4, nota: 'Base na tampa, com a ponta no mesmo canto.' }, { t: 'Terceira', em: 'c', d: 4, nota: 'Base na face da frente, igual às outras duas.' }],
      previsao: { pergunta: 'Pirâmide de base 36 cm² e altura 10 cm. O volume é…', opcoes: ['120 cm³', '360 cm³'], certa: 0, porque: '36 × 10/3 = 120. O 360 é o do prisma.' } },
    { trilho: 'O apótema', quando: 'Ao olhar por dentro', onde: 'Numa base de lado 6', titulo: ['Altura por dentro.', 'Apótema na face.'], tom: 'campo', lugar: apotema, dura: 18, planos: plano, retrato: .5,
      texto: 'Por dentro, a altura: 4. No chão, do centro ao meio do lado: 3, o apótema da base. Os dois são catetos. A hipotenusa sobe pela face: 5, o apótema da pirâmide. Volume usa o 4; área lateral usa o 5. Quando a prova dá um e pede a conta do outro, este triângulo é a ponte entre eles.',
      gancho: 'E quanto papel cobre as faces?', rotulos: [{ t: 'Altura', em: 'h', d: 4, nota: 'Do vértice ao centro da base: entra no volume.' }, { t: 'Apótema da base', em: 'r', d: 4, nota: 'Do centro ao meio do lado: metade do lado 6.' }, { t: 'Apótema da face', em: 'a', d: 4, nota: 'Altura do triângulo lateral: entra na área.' }] },
    { trilho: 'A estrela', quando: 'Ao abrir as faces', onde: 'Sobre a mesa', titulo: ['Quatro triângulos', 'em volta da base.'], tom: 'ceu', lugar: estrela, dura: 10, planos: plano, retrato: .5,
      texto: 'Abertas, as faces formam uma estrela. Cada triângulo tem um lado da base e o apótema como altura. Somando os quatro: perímetro × apótema / 2. Com lado 6 e apótema 5, são 24 × 5/2 = 60. Mais a base, 36, a área total é 96. Aqui não há terço: ele é só do volume.',
      gancho: 'E se cortarem a ponta?', rotulos: [{ t: 'Base', em: 'b', d: 4, nota: 'O quadrado do centro: só entra na área total.' }, { t: 'Face', em: 'f', d: 4, nota: 'Um dos quatro triângulos iguais da lateral.' }, { t: 'Apótema', em: 'a', d: 4, nota: 'A altura de cada triângulo, medida na face.' }] },
    { trilho: 'O tronco', quando: 'Ao cortar na metade', onde: 'Em paralelo à base', titulo: ['Cortou no meio.', 'Saiu só um oitavo.'], tom: 'aurora', lugar: tronco, dura: 10, planos: plano, retrato: .5,
      texto: 'Corte a pirâmide na metade da altura. A ponta é uma miniatura da inteira, na razão 1/2, e seu volume é (1/2)³ = 1/8. O tronco fica com 7/8. Para achar qualquer tronco, faça a inteira menos a ponta. A razão compara a altura da ponta com a da pirâmide inteira, e não com a do tronco.',
      gancho: '', rotulos: [{ t: 'Ponta', em: 'p', d: 4, nota: 'Semelhante à inteira, com todas as medidas pela metade.' }, { t: 'Tronco', em: 't', d: 4, nota: 'Duas bases paralelas de tamanhos diferentes.' }, { t: 'Corte', em: 'c', d: 4, nota: 'Paralelo à base: um quadrado com 1/4 da área.' }],
      previsao: { pergunta: 'Corta-se a 1/3 da altura, a partir da ponta. A ponta tem que parte do volume?', opcoes: ['1/3', '1/27'], certa: 1, porque: 'Razão 1/3, volume (1/3)³ = 1/27.' } },
  ],
  fecho: 'Volume da pirâmide é um terço de base × altura. Área lateral é perímetro × apótema / 2. Tronco é a inteira menos a ponta.',
};
