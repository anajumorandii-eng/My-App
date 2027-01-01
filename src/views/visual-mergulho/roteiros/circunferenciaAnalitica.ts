import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { deCima, placar, solo } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano } from '../pecasPlano';
import { abreFecha } from './cubosBlocos';
import { TA, TB, TC, TD, meio, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, sqrt, max } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), VT = 2 * PI;
const cx = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Circunferência de varetas: muda de raio e de lugar sem engrossar o traço. */
export const roda = (v: Parameters<Lugar>[0], cor: string, r = .028) => { const N = 72, L = varetas(v, N, cor, r); return (c: P2, R: number, z = .05) => { for (let i = 0; i < N; i++) { const a = i / N * VT, b = (i + 1.04) / N * VT; L(i, no3([c[0] + R * cos(a), c[1] + R * sin(a)], z), no3([c[0] + R * cos(b), c[1] + R * sin(b)], z), R > .01 ? 1 : 0); } }; };

const vaca: Lugar = v => {
  const y = -2.3, c = v3(5.6, y, -.25), R = 1.6; solo(v, y, '#6f9a3c', '#4f7a2c'); const po = poeira(v, 80, '#fff6d0', .014), D = v.malha(new THREE.CircleGeometry(1, 90).rotateX(-PI / 2), { cor: '#b89a58', opaco: .75, denso: true, relevo: .1, grao: 5, contorno: 0, lustro: 0 }, { em: [c.x, y + .015, c.z], ordem: 3 }), g = v.grupoVazio(), m = v.grupoVazio({ pai: g, gira: [0, 0, 0] }); D.scale.setScalar(R); criatura(v, 'vaca', 1.25, { pai: m }, { contorno: .35 }); encosta(m, 0); const E = varetas(v, 1, '#8a5a30', .05), L = varetas(v, 1, '#ffffff', .016), B = varetas(v, 90, TA, .024), T = placar(v, ['todos os pontos a 5 m da estaca'], .28, '#ffffff', 16, 52); E(0, c, v3(c.x, y + .4, c.z)); let a = 1; const p = (w: number, r = R) => v3(c.x + cos(w) * r, y, c.z + sin(w) * r); v.ponto('v', () => p(a).setY(y + .7)); v.ponto('e', () => v3(c.x, y + .4, c.z)); v.ponto('c', () => p(a, R * .5).setY(y + .3));
  return t => { po(t); a = t * .3 + .4; const q = p(a, R + .05); g.position.copy(q); g.rotation.y = -a; L(0, v3(c.x, y + .35, c.z), p(a, R - .1).setY(y + .3)); for (let i = 0; i < 90; i++) { const s = a - i * VT / 90, n = a - (i + 1.05) * VT / 90; B(i, p(s).setY(y + .03), p(n).setY(y + .03)); } T(0, v3(5.6, y + .1, 1.8)); };
};
const equacao: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, { em: [5.35, -1.75], e: .5, X: [-3, 5], Y: [-2, 4] }), C = roda(v, TA), R = varetas(v, 1, TC, .03), P = pontos(v, 1, '#ffffff', .085), D = [[0, 0, 2], [3, 1, 2], [-1, 2, 1.5]], T = placar(v, ['x² + y² = 4', '(x − 3)² + (y − 1)² = 4', '(x + 1)² + (y − 2)² = 2,25'], .33, '#ffffff', 13); let c: P2 = [0, 0], r = 2; v.ponto('c', () => no3(p(...c))); v.ponto('r', () => no3(p(c[0] + r * .6, c[1] + r * .3))); v.ponto('b', () => no3(p(c[0] - r * .7, c[1] + r * .71)));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .65, 3, .35); c = [mistura(D[i][0], D[j][0], k), mistura(D[i][1], D[j][1], k)]; r = mistura(D[i][2], D[j][2], k); C(p(...c), r * .5); R(0, no3(p(...c), .06), no3(p(c[0] + r * .894, c[1] + r * .447), .06)); P(0, no3(p(...c), .08)); T(q, v3(5.9, -3.05, .5)); };
};
const completa: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), a = 1.45, b = .78, o: P2 = [4.35, -2.35], F = [poligono(v, 4, TB, { opaco: .5 }), poligono(v, 4, TC, { opaco: .55 }), poligono(v, 4, TC, { opaco: .55 }), poligono(v, 4, TA, { opaco: .7 })], T = placar(v, ['x² + 6x', 'x² + 6x + 9 = (x + 3)²'], .36, '#ffffff', 11); F[0](cx(o[0], o[1], a, a)); let m: P2 = o, n: P2 = o; v.ponto('q', () => no3([o[0] + a / 2, o[1] + a / 2])); v.ponto('t', () => no3([m[0] + b / 2, m[1] + a * .6])); v.ponto('n', () => no3([n[0] + b / 2, n[1] + b / 2], .1));
  return t => { po(t); const k = abreFecha(t, 11, .55); m = [o[0] + a + .9 * (1 - k), o[1]]; F[1](cx(m[0], m[1], b, a)); const w = 1 - k, x = o[0] + 2.45 * w, y = o[1] + a * k, W = mistura(a, b, w), H = mistura(b, a, w); F[2](cx(mistura(x, o[0] + a + .9 + b + .06, w), y, W, H)); const s = Math.min(1, max(0, (k - .55) / .4)); n = [o[0] + a + (1 - s) * .9, o[1] + a + (1 - s) * .5]; F[3](cx(n[0], n[1], b, b), k > .5); T(k > .5 ? 1 : 0, v3(5.8, -2.95, .4)); };
};
const some: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), c: P2 = [5.9, -1.2], e = .55, p = cartesiano(v, { em: c, e, X: [-4, 4], Y: [-3, 2] }), C = roda(v, TA, .034), P = pontos(v, 1, TA, .09), D = [4, 1, 0, -1], T = placar(v, ['k = 4: circunferência de raio 2', 'k = 1: circunferência de raio 1', 'k = 0: um ponto só', 'k = −1: nenhum ponto'], .32, '#ffffff', 14); let R = 2; v.ponto('c', () => no3(c, .1)); v.ponto('b', () => no3(p(R * .71, R * .71), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 14, .85, 4, .35), r = mistura(D[i], D[j], k); R = sqrt(max(0, r)); C(c, R * e); P(0, no3(c, .08), r > -.3 ? 1 : 0); T(q, v3(5.9, -3.08, .5)); };
};
const dentro: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [5.9, -1.2], e = .46, p = cartesiano(v, { em: c, e, X: [-5, 5], Y: [-3, 3] }), C = roda(v, '#ffffff', .026), P = [TD, TA, TC].map(k => pontos(v, 1, k, .1)), L = varetas(v, 1, '#ffffff', .016), D: P2[] = [[1, 2], [-1.8, 2.4], [4, 2]], T = placar(v, ['1 + 4 = 5, menor que 9: dentro', '3,24 + 5,76 = 9: na curva', '16 + 4 = 20, maior que 9: fora'], .31, '#ffffff', 15); C(c, 3 * e); D.forEach((d, i) => P[i](0, no3(p(...d), .08))); let q: P2 = D[0]; 'abc'.split('').forEach((n, i) => v.ponto(n, () => no3(p(...D[i]), .1)));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 12, .45, 3, .35); q = meio(D[i], D[j], k); L(0, no3(c, .05), no3(p(...q), .05)); T(w, v3(5.9, -3.08, .5)); };
};

export const circunferenciaAnalitica: Mergulho = {
  id: 'summary-matematica-lugar-geometrico-e-equacao-da-circunferencia', materia: 'matematica', orgaos: ['vaca'], nome: 'Todos à mesma distância',
  atos: [
    { trilho: 'A corda', quando: 'Ao pastar o dia todo', onde: 'Em volta da estaca', titulo: ['A corda estica.', 'O pasto fica redondo.'], tom: 'campo', lugar: vaca, dura: 20, planos: deCima(50), retrato: .5,
      texto: 'Prenda uma vaca a uma estaca com 5 m de corda e deixe-a andar com a corda esticada. Ela percorre todos os pontos que estão a 5 m da estaca, e só eles. Isso é lugar geométrico: o conjunto de todos os pontos que obedecem a uma regra. Distância fixa a um ponto: circunferência. O pasto de dentro é o círculo.',
      gancho: 'Como escrever isso em conta?', rotulos: [{ t: 'Vaca', em: 'v', d: 4, nota: 'Um ponto qualquer da curva, sempre a 5 m.' }, { t: 'Estaca: centro', em: 'e', d: 4, nota: 'Não faz parte da curva, mas define onde ela fica.' }, { t: 'Corda: raio', em: 'c', d: 4, nota: 'A distância que nunca muda durante o passeio.' }] },
    { trilho: 'A equação', quando: 'Ao mover o centro', onde: 'No plano', titulo: ['O centro está nela,', 'com sinal trocado.'], tom: 'ceu', lugar: equacao, dura: 12, planos: plano, retrato: .5,
      texto: 'Escreva "a distância até o centro é r" com Pitágoras e eleve ao quadrado: (x − a)² + (y − b)² = r². O centro (a, b) aparece com sinal trocado: x − 3 é centro em 3; x + 1 é centro em −1. E o número da direita é r², não r: 4 quer dizer raio 2. São os dois deslizes mais comuns.',
      gancho: 'E se vier tudo multiplicado?', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'São as coordenadas que zeram cada parêntese.' }, { t: 'Raio', em: 'r', d: 4, nota: 'A raiz quadrada do número que fica à direita.' }, { t: 'Curva', em: 'b', d: 4, nota: 'Só os pontos que tornam a igualdade verdadeira.' }],
      previsao: { pergunta: '(x + 2)² + (y − 5)² = 49 tem centro e raio…', opcoes: ['(−2, 5) e 7', '(2, −5) e 49'], certa: 0, porque: 'Troque os sinais de dentro e tire a raiz de 49.' } },
    { trilho: 'O quadrado', quando: 'Ao faltar um canto', onde: 'Com peças na mesa', titulo: ['Parta o 6x.', 'Complete o canto.'], tom: 'bancada', lugar: completa, dura: 11, planos: plano, retrato: .5,
      texto: 'A equação geral vem aberta: x² + 6x e mais coisas. Pense em peças. O x² é um quadrado. O 6x vira duas tiras de 3 por x, encostadas em dois lados. Falta um canto de 3 por 3: some 9, e o quadrado fecha: (x + 3)². Somou 9 de um lado? Some do outro também. Faça o mesmo com o y.',
      gancho: 'Sempre dá uma circunferência?', rotulos: [{ t: 'x ao quadrado', em: 'q', d: 4, nota: 'Quadrado de lado x, a peça que já estava pronta.' }, { t: 'Tira de 3x', em: 't', d: 4, nota: 'Metade do 6x: por isso se divide o número por 2.' }, { t: 'Canto: 9', em: 'n', d: 4, nota: 'A metade de 6 ao quadrado, que faltava somar.' }] },
    { trilho: 'O sumiço', quando: 'Ao diminuir o k', onde: 'Do raio 2 ao nada', titulo: ['Ela encolhe,', 'vira ponto e some.'], tom: 'noite', lugar: some, dura: 14, planos: plano, retrato: .5,
      texto: 'Depois de completar os quadrados, olhe o número da direita, k. Positivo: circunferência de raio √k. Zero: só o centro obedece, um ponto. Negativo: nada, porque soma de quadrados nunca é negativa. Antes disso, confira: x² e y² precisam ter o mesmo coeficiente, e não pode haver termo xy.',
      gancho: 'E um ponto fora da curva?', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'Com k = 0, é o único ponto que sobra na figura.' }, { t: 'Curva', em: 'b', d: 4, nota: 'O raio vale a raiz de k, e não o próprio k.' }] },
    { trilho: 'Dentro ou fora', quando: 'Ao testar três pontos', onde: 'Contra o raio 3', titulo: ['Ponha os números.', 'Compare com 9.'], tom: 'campo', lugar: dentro, dura: 12, planos: plano, retrato: .5,
      texto: 'Em x² + y² = 9, coloque as coordenadas do ponto e compare com 9. Deu 5: está a menos de 3 do centro, dentro. Deu 9: está na curva. Deu 20: fora. Nem precisa tirar a raiz. Dentro é < r²; fora, > r². E o centro não pertence à circunferência: ele está dentro do círculo.',
      gancho: '', rotulos: [{ t: '(1, 2)', em: 'a', d: 4, nota: 'Está a raiz de 5 do centro: cerca de 2,24.' }, { t: '(−1,8; 2,4)', em: 'b', d: 4, nota: 'Exatamente a 3 do centro: pertence à curva.' }, { t: '(4, 2)', em: 'c', d: 4, nota: 'Está a raiz de 20 do centro: cerca de 4,47.' }],
      previsao: { pergunta: 'O ponto (3, 3) em relação a x² + y² = 16 está…', opcoes: ['dentro', 'fora'], certa: 1, porque: '9 + 9 = 18, maior que 16.' } },
  ],
  fecho: 'Circunferência: todos os pontos à distância r do centro. Na equação, troque os sinais para achar o centro e tire a raiz para achar o raio.',
};
