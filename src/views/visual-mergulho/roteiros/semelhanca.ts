import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { cota } from '../pecasOtica';
import { TA, TB, TC, TD, canto, meio, no3, poligono, setor, varetas, type P2 } from '../pecasPlana';

const { sin, tan, round, PI } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
/** Triângulo de base `b` a partir de `o`, com os ângulos da base em graus. */
const tri = (o: P2, b: number, a: number, c: number): P2[] => { const h = b * tan(a * G) * tan(c * G) / (tan(a * G) + tan(c * G)); return [o, [o[0] + b, o[1]], [o[0] + h / tan(a * G), o[1] + h]]; };
const V = ['1,0', '1,1', '1,2', '1,3', '1,4', '1,5', '1,6', '1,7', '1,8'];

/** Onde marcar no primeiro plano (z = 1.6) para ficar debaixo do ponto `x` do fundo. */
const perto = (x: number) => 5.1 + (x - 5.1) / 1.18;

const dois: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), A = poligono(v, 3, TB, { opaco: .45 }), B = poligono(v, 3, TA, { opaco: .45 }), S = [0, 1, 2, 3].map(i => setor(v, i % 2 ? TC : TD)), T = placar(v, V.map(k => 'k = ' + k), .3, '#ffffff', 5), L = tri([3.75, -2.3], 1.4, 50, 65); let M = L; v.ponto('a', () => no3(L[2])); v.ponto('b', () => no3(M[2])); v.ponto('l', () => no3(meio(M[0], M[1])));
  return t => { po(t); const i = round(4 + 4 * sin(t * .45 + 1.2)), k = 1 + i * .1; M = tri([5.65, -2.3], 1.4 * k, 50, 65); A(L); B(M); canto(S[0], L, 0, .28); canto(S[1], L, 1, .28); canto(S[2], M, 0, .28); canto(S[3], M, 1, .28); T(i, v3(5.6, -2.75, .3)); };
};
const dentro: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), A = poligono(v, 3, TB, { opaco: .22 }), B = poligono(v, 3, TA, { opaco: .5, z: .1 }), S = [0, 1, 2, 3].map(i => setor(v, i % 2 ? TC : TD, { z: .16 })), K = ['40%', '50%', '60%', '70%', '80%'], T = placar(v, K.map(k => 'todos os lados: ' + k), .26, '#ffffff', 12), L = tri([4.3, -2.3], 3.3, 55, 50); let M = L; v.ponto('a', () => no3(L[2])); v.ponto('d', () => no3(meio(M[0], M[1], .7), .15)); v.ponto('c', () => no3(meio(L[0], L[1], .8)));
  return t => { po(t); const i = round(2 + 2 * sin(t * .5 + .7)), k = .4 + .1 * i; M = [meio(L[2], L[0], k), meio(L[2], L[1], k), L[2]]; A(L); B(M); canto(S[0], L, 0, .32); canto(S[1], L, 1, .32); canto(S[2], M, 0, .26); canto(S[3], M, 1, .26); T(i, v3(5.9, -2.75, .3)); };
};
const ampulheta: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), A = poligono(v, 3, TB, { opaco: .45 }), B = poligono(v, 3, TA, { opaco: .45 }), S = [TC, TC, TD, TD].map(k => setor(v, k)), R = varetas(v, 2, '#ffffff', .014), o: P2 = [5.9, -.95], T = placar(v, ['alternos internos iguais'], .26, '#ffffff', 13); let p: P2[] = [[5, 0], [7, 0]], q: P2[] = [[5, -2], [7, -2]]; v.ponto('o', () => no3(o)); v.ponto('c', () => no3(p[0])); v.ponto('b', () => no3(q[1])); R(0, v3(3.8, -.1, -.02), v3(8.1, -.1, -.02)); R(1, v3(3.8, -2.35, -.02), v3(8.1, -2.35, -.02));
  return t => { po(t); const m = .55 * sin(t * .5), h = .85, H = 1.4; p = [[o[0] - .75 + m * h * .6, -.1], [o[0] + .65 + m * h * .6, -.1]]; q = p.map(x => [o[0] - (x[0] - o[0]) * H / h, -2.35] as P2); A([p[0], p[1], o]); B([q[0], q[1], o]); canto(S[0], [p[0], p[1], o], 0, .24); canto(S[1], [q[0], q[1], o], 0, .3); canto(S[2], [p[0], p[1], o], 1, .24); canto(S[3], [q[0], q[1], o], 1, .3); T(0, v3(5.9, -2.85, .4)); };
};
const arvore: Lugar = v => {
  chao(v, -2.75, '#5a7a3a', '#40602a'); const po = poeira(v, 120, '#fff6d0', .016), planta = (n: 'arvore' | 'astronauta', x: number, h: number, z: number) => { const g = v.grupoVazio({ em: [x, 0, z] }); criatura(v, n, h, { pai: g, ...(n === 'astronauta' ? { gira: [0, .5, 0] as [number, number, number] } : {}) }, { relevo: .02, contorno: .3 }); let b = new THREE.Box3().setFromObject(g); g.scale.setScalar(h / (b.max.y - b.min.y)); b = new THREE.Box3().setFromObject(g); g.position.y = -2.75 - b.min.y; }; planta('arvore', 4.5, 2.7, -.3); planta('astronauta', 7.35, .72, .1); const F = poligono(v, 3, TA, { opaco: .2, fio: .014 }), f = poligono(v, 3, TB, { opaco: .35, fio: .014, z: .3 }), C = cota(v, ['8 m'], TA, .22, 4), D = cota(v, ['2 m'], TB, .22, 4), T = placar(v, ['x / 8 = 1,80 / 2'], .28, '#ffffff', 10); v.ponto('a', () => v3(4.5, -.35, 0)); v.ponto('p', () => v3(7.35, -2.1, .3)); v.ponto('s', () => v3(6.3, -2.7, .1));
  return t => { po(t); const s = .83, y = -2.72; F([[4.5, y], [4.5 + 2.7 * s, y], [4.5, y + 2.7]]); f([[7.35, y], [7.35 + .72 * s, y], [7.35, y + .72]]); C(perto(4.5), perto(4.5 + 2.7 * s), -2.38, 0, 1.6); D(perto(7.35), perto(7.35 + .72 * s), -2.38, 0, 1.6); T(0, v3(6.9, -.75, 0)); };
};
const escala: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), L = tri([3.85, -2.3], 1.35, 62, 48), M = tri([5.6, -2.3], 2.7, 62, 48), A = poligono(v, 3, TB, { opaco: .4 }), B = poligono(v, 3, TA, { opaco: .3 }), F = [0, 1, 2, 3].map(() => poligono(v, 3, TB, { opaco: .32, fio: .012, z: .08 })), R = varetas(v, 2, TC, .028), S = [setor(v, TC), setor(v, TC)], T = placar(v, ['altura: 2 vezes', 'área: 4 vezes'], .3, '#ffffff', 9), pe = (q: P2[]): P2 => [q[2][0], q[0][1]]; A(L); B(M); v.ponto('h', () => no3(meio(L[2], pe(L)))); v.ponto('k', () => no3(meio(M[2], pe(M), .35))); v.ponto('b', () => no3(meio(M[0], M[1], .75)));
  const m = [meio(M[0], M[1]), meio(M[1], M[2]), meio(M[2], M[0])], Q: P2[][] = [[M[0], m[0], m[2]], [m[0], M[1], m[1]], [m[2], m[1], M[2]], [m[0], m[1], m[2]]];
  return t => { po(t); const u = ((t / 8 + .2) % 1 + 1) % 1, alt = u < .5; R(0, no3(L[2], .12), no3(pe(L), .12), alt ? 1 : 0); R(1, no3(M[2], .12), no3(pe(M), .12), alt ? 1 : 0); S.forEach((s, i) => s(pe(i ? M : L), alt ? .2 : 0, 0, PI / 2, true)); F.forEach((f, i) => f(Q[i], !alt && u > .5 + i * .07)); T(alt ? 0 : 1, v3(5.9, -2.75, .3)); };
};

export const semelhanca: Mergulho = {
  id: 'summary-matematica-semelhanca-de-triangulos', materia: 'matematica', orgaos: ['arvore', 'astronauta'], nome: 'Mesma forma, outro tamanho',
  atos: [
    { trilho: 'Dois ângulos', quando: 'Ao ampliar', onde: 'Com a mesma abertura', titulo: ['Dois ângulos iguais.', 'Já basta.'], tom: 'bancada', lugar: dois, dura: 9, planos: plano, retrato: .5,
      texto: 'Triângulos semelhantes têm a mesma forma: ângulos iguais e lados na mesma razão k. Não é preciso conferir as seis medidas. Com dois ângulos iguais, o terceiro já está decidido, pois a soma é 180°. É o critério AA, o mais usado. Os outros: LAL, dois lados proporcionais e o ângulo entre eles igual; e LLL.',
      gancho: 'Onde eles se escondem?', rotulos: [{ t: 'Referência', em: 'a', d: 4, nota: 'Os dois ângulos da base medem 50 e 65 graus.' }, { t: 'Ampliado', em: 'b', d: 4, nota: 'Os mesmos ângulos, com todos os lados vezes k.' }, { t: 'Lado', em: 'l', d: 4, nota: 'Fica diante do mesmo ângulo que o lado azul.' }] },
    { trilho: 'Um no outro', quando: 'Ao riscar uma paralela', onde: 'Dentro do triângulo', titulo: ['Corte em paralelo.', 'Nasce um igual, menor.'], tom: 'campo', lugar: dentro, dura: 9, planos: plano, retrato: .5,
      texto: 'Uma paralela à base corta o triângulo e cria outro, menor, com a mesma ponta. Os ângulos da base se repetem, por correspondência. Logo, são semelhantes: se o lado esquerdo ficou com 60%, os outros dois também. Cuidado: compare o lado pequeno com o lado inteiro, não com o pedaço que sobrou embaixo.',
      gancho: 'E de cabeça para baixo?', rotulos: [{ t: 'Ângulo comum', em: 'a', d: 4, nota: 'Pertence aos dois triângulos: não precisa provar.' }, { t: 'Paralela', em: 'd', d: 4, nota: 'É este o lado que corresponde à base inteira.' }, { t: 'Base', em: 'c', d: 4, nota: 'Compare com ela, e não com a faixa do meio.' }],
      previsao: { pergunta: 'A paralela corta um lado de 10 a 4 da ponta. A base mede 15. A paralela mede…', opcoes: ['6', '10'], certa: 0, porque: 'A razão é 4/10. Então 15 × 0,4 = 6.' } },
    { trilho: 'A ampulheta', quando: 'Ao cruzar duas retas', onde: 'Entre paralelas', titulo: ['Um de ponta', 'contra o outro.'], tom: 'noite', lugar: ampulheta, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas retas se cruzam entre paralelas e formam uma ampulheta. Os ângulos do meio são opostos pelo vértice; os das pontas, alternos internos. Tudo igual: os triângulos são semelhantes, mas invertidos. O canto de cima à esquerda corresponde ao de baixo à direita. Ligue pelas cores, não pela posição.',
      gancho: 'E fora do papel?', rotulos: [{ t: 'Cruzamento', em: 'o', d: 4, nota: 'Opostos pelo vértice: iguais nos dois triângulos.' }, { t: 'Canto de cima', em: 'c', d: 4, nota: 'O seu par está embaixo, do lado contrário.' }, { t: 'O par dele', em: 'b', d: 4, nota: 'Alterno interno: mesma cor, mesma abertura.' }] },
    { trilho: 'A árvore', quando: 'Na mesma hora do dia', onde: 'Com a sombra no chão', titulo: ['A sombra mede', 'o que não alcanço.'], tom: 'tarde', lugar: arvore, dura: 9, planos: plano, retrato: .5,
      texto: 'O Sol faz o mesmo ângulo com a árvore e com a pessoa, e os dois estão em pé. Dois ângulos iguais: triângulos semelhantes. Se quem mede 1,80 m faz 2 m de sombra, e a árvore faz 8 m, então x/8 = 1,80/2, e x = 7,20 m. Vale para prédio, poste e torre, desde que as sombras sejam da mesma hora.',
      gancho: 'O que mais cresce junto?', rotulos: [{ t: 'Árvore', em: 'a', d: 4, nota: 'A altura que se quer saber, sem subir nela.' }, { t: 'Pessoa', em: 'p', d: 4, nota: 'A altura conhecida: serve de régua para a conta.' }, { t: 'Sombra', em: 's', d: 4, nota: 'É fácil de medir no chão com uma trena comum.' }] },
    { trilho: 'O que escala', quando: 'Ao dobrar os lados', onde: 'De um para outro', titulo: ['Altura, o dobro.', 'Área, o quádruplo.'], tom: 'ceu', lugar: escala, dura: 8, planos: plano, retrato: .5,
      texto: 'A razão k vale para tudo que é comprimento: altura, mediana, bissetriz, perímetro. Dobrou o lado, dobrou a altura. A área é base vezes altura, e as duas dobraram: k² = 4. Dá para ver: quatro triângulos pequenos cobrem o grande. Se a prova dá a razão das áreas, tire a raiz antes de usar nos lados.',
      gancho: '', rotulos: [{ t: 'Altura', em: 'h', d: 4, nota: 'No triângulo menor, serve de medida inicial.' }, { t: 'O dobro dela', em: 'k', d: 4, nota: 'Cresceu na mesma razão que cada um dos lados.' }, { t: 'Cabe quatro', em: 'b', d: 4, nota: 'Três na posição normal e um de cabeça para baixo.' }],
      previsao: { pergunta: 'Dois triângulos semelhantes têm áreas 9 e 25. A razão entre os lados é…', opcoes: ['9/25', '3/5'], certa: 1, porque: 'A razão das áreas é k². Então k = √(9/25) = 3/5.' } },
  ],
  fecho: 'Dois ângulos iguais bastam para a semelhança. Ligue os cantos de mesma abertura, não de mesma posição. Comprimentos seguem k; áreas, k².',
};
