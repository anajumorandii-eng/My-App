import type { Lugar, Mergulho } from '../tipos';
import * as THREE from 'three';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, meio, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sin, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), E = .42, O: P2 = [3.95, -2.55];
/** Coordenada inteira do plano desenhado para a posição da cena. */
const p = (x: number, y: number): P2 => [O[0] + x * E, O[1] + y * E];
function malha(v: Parameters<Lugar>[0], X = 10, Y = 6) { const M = varetas(v, X + Y + 2, '#ffffff', .004, { opaco: .35 }), A = varetas(v, 2, '#ffffff', .016); for (let i = 0; i <= X; i++) M(i, no3(p(i, 0), -.05), no3(p(i, Y), -.05)); for (let j = 0; j <= Y; j++) M(X + 1 + j, no3(p(0, j), -.05), no3(p(X, j), -.05)); A(0, no3(p(-.3, 0), -.03), no3(p(X + .4, 0), -.03)); A(1, no3(p(0, -.3), -.03), no3(p(0, Y + .4), -.03)); }
const bari = (L: readonly P2[]): P2 => [(L[0][0] + L[1][0] + L[2][0]) / 3, (L[0][1] + L[1][1] + L[2][1]) / 3];

const medio: Lugar = v => {
  const po = poeira(v, 120, '#ffffff', .014); malha(v); const S = varetas(v, 1, TA, .026), D = varetas(v, 4, '#ffffff', .009), N = pontos(v, 2, TB, .09), M = pontos(v, 1, TC, .1, { luz: 1.2 }), C = [[1, 1, 9, 5], [1, 5, 7, 1], [3, 0, 9, 6], [2, 2, 8, 4]], T = placar(v, C.map(c => `(${c[0]} + ${c[2]})/2 = ${(c[0] + c[2]) / 2}   (${c[1]} + ${c[3]})/2 = ${(c[1] + c[3]) / 2}`), .22, '#ffffff', 20); let a: P2 = p(1, 1), b: P2 = p(9, 5), m: P2 = a; v.ponto('a', () => no3(a)); v.ponto('b', () => no3(b)); v.ponto('m', () => no3(m));
  return t => { po(t); const u = fase(t, 16, .7) * 4, i = floor(u), k = trecho(u % 1, .78, 1), q = C[i].map((x, j) => x + (C[(i + 1) % 4][j] - x) * k); a = p(q[0], q[1]); b = p(q[2], q[3]); m = meio(a, b); S(0, no3(a), no3(b)); N(0, no3(a, .08)); N(1, no3(b, .08)); M(0, no3(m, .1)); D(0, no3(m), no3([m[0], O[1]])); D(1, no3(m), no3([O[0], m[1]])); D(2, no3(a), no3([a[0], O[1]])); D(3, no3(b), no3([b[0], O[1]])); T(k > .5 ? (i + 1) % 4 : i, v3(5.95, -2.95, .2)); };
};
const tres: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), F = poligono(v, 3, TB, { opaco: .3 }), R = varetas(v, 3, TA, .02), M = pontos(v, 3, '#ffffff', .06), B = pontos(v, 1, TC, .11, { luz: 1.3 }); let L: P2[] = [[4, -2], [7.8, -2], [5.5, 0]]; v.ponto('v', () => no3(L[2])); v.ponto('m', () => no3(meio(L[0], L[1]))); v.ponto('g', () => no3(bari(L)));
  return t => { po(t); L = [[4.2 + .2 * sin(t * .4), -2.45], [7.7, -2.2 + .3 * sin(t * .33 + 1)], [5.9 + 1.2 * sin(t * .5 + 1.7), .0]]; F(L); L.forEach((q, i) => { const m = meio(L[(i + 1) % 3], L[(i + 2) % 3]); R(i, no3(q, .08), no3(m, .08)); M(i, no3(m, .09)); }); B(0, no3(bari(L), .12)); };
};
const razao: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), F = poligono(v, 3, TB, { opaco: .22 }), R = varetas(v, 3, TA, .034), N = pontos(v, 2, '#ffffff', .07), B = pontos(v, 1, TC, .11, { luz: 1.3 }), U = placar(v, ['mediana de 6: 4 e 2', 'mediana de 9: 6 e 3', 'mediana de 12: 8 e 4'], .27, '#ffffff', 11); let L: P2[] = [[4, -2], [7.8, -2], [5.5, 0]]; v.ponto('v', () => no3(L[2])); v.ponto('g', () => no3(bari(L))); v.ponto('m', () => no3(meio(L[0], L[1])));
  return t => { po(t); const i = floor(fase(t, 12, .5) * 3), h = [1.55, 2.0, 2.45][i]; L = [[4.3, -2.35], [7.5, -2.35], [6.4, -2.35 + h]]; F(L); const m = meio(L[0], L[1]), q = L[2]; for (let j = 0; j < 3; j++) R(j, no3(meio(q, m, j / 3 + .012), .08), no3(meio(q, m, (j + 1) / 3 - .012), .08)); N(0, no3(q, .09)); N(1, no3(m, .09)); B(0, no3(bari(L), .12)); U(i, v3(5.9, -2.75, .3)); };
};
const equilibrio: Lugar = v => {
  chao(v, -2.95, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), x0 = 5.9, y0 = -1.35, G = v.grupoVazio({ em: [x0, y0, 0] }), L: P2[] = [[-1.7, -.9], [1.75, -.6], [-.2, 1.5]], g = v.grupoVazio({ pai: G, gira: [-Math.PI / 2, 0, 0] }), f = new THREE.ExtrudeGeometry(new THREE.Shape(L.map(q => new THREE.Vector2(q[0], q[1]))), { depth: .09, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }); v.malha(f, { cor: '#d8a860', mancha: '#a87838', manchas: .6, relevo: .2, grao: 3, contorno: .4, borda: '#fff0d0', lustro: .5 }, { pai: g }); const R = varetas(v, 3, '#ffffff', .016), C = pontos(v, 1, TC, .07, { luz: 1.3 }); R.M.removeFromParent(); g.add(R.M); L.forEach((q, i) => R(i, v3(q[0], q[1], .13), no3(meio(L[(i + 1) % 3], L[(i + 2) % 3]), .13))); v.malha(new THREE.ConeGeometry(.26, 1.45, 40), { cor: '#8fa8d8', contorno: .7, borda: '#ffffff', lustro: 1, relevo: .02 }, { em: [x0, y0 - .76, 0] }); const T = placar(v, ['apoio no baricentro: fica', 'apoio fora: tomba'], .27, '#ffffff', 13), b = bari(L); v.ponto('g', () => v3(x0, y0 + .1, 0)); v.ponto('v', () => { g.updateWorldMatrix(true, false); return g.localToWorld(v3(L[1][0], L[1][1], .1)); }); v.ponto('a', () => v3(x0, y0 - 1.0, .2));
  return t => { po(t); const u = fase(t, 9, .45), d = .75 * (trecho(u, .5, .62) - trecho(u, .92, 1)), c = trecho(u, .62, .74) - trecho(u, .88, .92); g.position.set(-b[0] - d, .03, b[1]); G.rotation.set(.03 * sin(t * 1.7), 0, .42 * c + .02 * sin(t * 2.1)); C(0, v3(x0 - d, y0 + .2, 0), d < .05 ? 1 : 0); T(d < .05 ? 0 : 1, v3(x0, -2.72, 1.7)); };
};
const media: Lugar = v => {
  const po = poeira(v, 120, '#ffffff', .014); malha(v); const F = poligono(v, 3, TB, { opaco: .25 }), B = pontos(v, 1, TC, .11, { luz: 1.3 }), N = pontos(v, 3, TD, .08), D = varetas(v, 2, TC, .01), C = [[1, 1, 8, 2, 3, 6], [0, 2, 9, 1, 6, 6], [2, 0, 9, 3, 1, 6]], T = placar(v, C.map(c => `x: ${c[0] + c[2] + c[4]}/3 = ${(c[0] + c[2] + c[4]) / 3}   y: ${c[1] + c[3] + c[5]}/3 = ${(c[1] + c[3] + c[5]) / 3}`), .24, '#ffffff', 15); let L: P2[] = [p(1, 1), p(8, 2), p(3, 6)]; 'abc'.split('').forEach((n, i) => v.ponto(n, () => no3(L[i]))); v.ponto('g', () => no3(bari(L)));
  return t => { po(t); const u = fase(t, 15, .0) * 3, i = floor(u), k = trecho(u % 1, .78, 1), q = C[i].map((x, j) => x + (C[(i + 1) % 3][j] - x) * k); L = [p(q[0], q[1]), p(q[2], q[3]), p(q[4], q[5])]; F(L); L.forEach((z, j) => N(j, no3(z, .08))); const g = bari(L); B(0, no3(g, .12)); D(0, no3(g), no3([g[0], O[1]])); D(1, no3(g), no3([O[0], g[1]])); T(k > .5 ? (i + 1) % 3 : i, v3(5.95, -2.95, .2)); };
};

export const baricentro: Mergulho = {
  id: 'summary-matematica-o-ponto-medio-e-o-baricentro-de-um-triangulo', materia: 'matematica', orgaos: [], nome: 'O ponto de equilíbrio',
  atos: [
    { trilho: 'O meio', quando: 'Entre dois pontos', onde: 'No plano quadriculado', titulo: ['A média dos dois', 'é o meio do caminho.'], tom: 'ceu', lugar: medio, dura: 16, planos: plano, retrato: .5,
      texto: 'O ponto médio fica na metade do caminho, na horizontal e na vertical. Metade do caminho é média: some os dois x e divida por 2; faça o mesmo com os y. Entre (1, 1) e (9, 5), dá (5, 3). É soma, não subtração: subtrair dá o tamanho do passo, não o lugar. Para achar a ponta que falta, use 2M menos a ponta conhecida.',
      gancho: 'E num triângulo?', rotulos: [{ t: 'A', em: 'a', d: 4, nota: 'Uma ponta do segmento, com as suas coordenadas.' }, { t: 'B', em: 'b', d: 4, nota: 'A outra ponta. A ordem das duas não importa.' }, { t: 'Médio', em: 'm', d: 4, nota: 'À mesma distância das duas pontas, sobre o segmento.' }] },
    { trilho: 'As medianas', quando: 'Ao ligar vértice e meio', onde: 'Dentro do triângulo', titulo: ['Três linhas.', 'Um encontro só.'], tom: 'campo', lugar: tres, dura: 12, planos: plano, retrato: .5,
      texto: 'Mediana liga um vértice ao meio do lado oposto. Todo triângulo tem três, e elas se cruzam num único ponto: o baricentro. Isso não é óbvio. Três linhas quaisquer costumam se cruzar duas a duas, em pontos diferentes. Puxe os vértices: a figura muda inteira, e o encontro continua único, sempre do lado de dentro.',
      gancho: 'Em que altura da mediana?', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'Daqui parte uma das três medianas do triângulo.' }, { t: 'Meio do lado', em: 'm', d: 4, nota: 'Divide o lado em dois pedaços de mesma medida.' }, { t: 'Baricentro', em: 'g', d: 4, nota: 'O encontro das três, para qualquer formato.' }] },
    { trilho: 'Dois para um', quando: 'Ao medir a mediana', onde: 'Do vértice ao lado', titulo: ['Dois terços de cá.', 'Um terço de lá.'], tom: 'bancada', lugar: razao, dura: 12, planos: plano, retrato: .5,
      texto: 'O baricentro não fica no meio da mediana. Ele a divide em 2 para 1, com a parte maior do lado do vértice. Mediana de 6: são 4 do vértice até ele, e 2 dele até o lado. Vale para as três medianas de qualquer triângulo. Dividir ao meio é a pegadinha preferida do capítulo.',
      gancho: 'Por que esse ponto é especial?', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'Deste lado ficam duas das três partes iguais.' }, { t: 'Baricentro', em: 'g', d: 4, nota: 'A dois terços do vértice, contando pela mediana.' }, { t: 'Meio do lado', em: 'm', d: 4, nota: 'Deste lado sobra apenas uma das três partes.' }],
      previsao: { pergunta: 'Do baricentro ao lado são 5 cm pela mediana. Ela inteira mede…', opcoes: ['10 cm', '15 cm'], certa: 1, porque: '5 cm é um terço da mediana. A inteira é 3 × 5 = 15 cm.' } },
    { trilho: 'O equilíbrio', quando: 'Ao apoiar a placa', onde: 'Na ponta de um cone', titulo: ['Aqui ela para.', 'Ao lado, tomba.'], tom: 'noite', lugar: equilibrio, dura: 9, planos: plano, retrato: .5,
      texto: 'Recorte o triângulo numa placa de madeira uniforme e apoie numa ponta só. Ele só para na horizontal se o apoio estiver no baricentro: é o centro de massa da placa. Cada mediana parte o triângulo em duas áreas iguais, e no cruzamento delas os pesos se compensam. Saiu dali, um lado vence e a placa tomba.',
      gancho: 'E sem régua nem placa?', rotulos: [{ t: 'Apoio certo', em: 'g', d: 4, nota: 'O cruzamento das medianas, riscado na madeira.' }, { t: 'Canto', em: 'v', d: 4, nota: 'Desce ou sobe quando o apoio sai do lugar.' }, { t: 'Cone', em: 'a', d: 4, nota: 'Sustenta todo o peso da placa num ponto só.' }] },
    { trilho: 'A média de três', quando: 'Com as coordenadas', onde: 'No plano quadriculado', titulo: ['Some os três.', 'Divida por três.'], tom: 'aurora', lugar: media, dura: 15, planos: plano, retrato: .5,
      texto: 'Em coordenadas, o baricentro é a média dos três vértices: some os x e divida por 3; some os y e divida por 3. Com (1, 1), (8, 2) e (3, 6), dá 12/3 = 4 e 9/3 = 3: o ponto (4, 3). Não precisa traçar mediana alguma. Esquecer um vértice, ou dividir por 2, é usar a fórmula errada.',
      gancho: '', rotulos: [{ t: 'A', em: 'a', d: 4, nota: 'Entra na soma com o mesmo peso dos outros.' }, { t: 'B', em: 'b', d: 4, nota: 'Se ele anda 3 casas, o baricentro anda só 1.' }, { t: 'C', em: 'c', d: 4, nota: 'O terceiro vértice: não pode ficar fora da conta.' }, { t: 'Baricentro', em: 'g', d: 4, nota: 'A média dos três, na horizontal e na vertical.' }],
      previsao: { pergunta: 'A(0, 0), B(6, 0) e baricentro (3, 2). O vértice C é…', opcoes: ['(3, 6)', '(3, 4)'], certa: 0, porque: 'x: 0 + 6 + c = 9, então 3. y: 0 + 0 + c = 6, então 6.' } },
  ],
  fecho: 'Ponto médio é a média de dois; baricentro, a média de três. Ele corta cada mediana em 2 para 1, a partir do vértice, e é onde a placa se equilibra.',
};
