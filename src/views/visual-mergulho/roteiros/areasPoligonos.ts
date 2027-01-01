import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { cota } from '../pecasOtica';
import { TA, TB, TC, TD, circulo, gira, meio, no3, poligono, regular, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
/** Vai e volta: 0 parado, 1 montado, com pausa nas duas pontas. */
const monta = (t: number, T: number, f: number) => { const u = fase(t, T, f); return trecho(u, .12, .38) - trecho(u, .86, .98); };

const meioRet: Lugar = v => {
  chao(v, -3.25, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), o: P2 = [4.3, -2.35], b = 3.1, h = 1.7, A = poligono(v, 3, TB, { opaco: .55, z: .04 }), E = poligono(v, 3, TC, { opaco: .55 }), D = poligono(v, 3, TD, { opaco: .55 }), R = poligono(v, 4, '#ffffff', { opaco: .03, fio: .012, z: -.05 }), H = varetas(v, 1, TA, .024), S = setor(v, TA), C = cota(v, ['base'], '#ffffff', .24, 5), T = placar(v, ['metade do retângulo'], .28, '#ffffff', 11); let a: P2 = [5.6, o[1] + h]; R([o, [o[0] + b, o[1]], [o[0] + b, o[1] + h], [o[0], o[1] + h]]); v.ponto('a', () => no3([a[0], a[1]])); v.ponto('h', () => no3([a[0], o[1] + h * .42])); v.ponto('s', () => no3([o[0] + .25, o[1] + h * .8]));
  return t => { po(t); const x = o[0] + b * (.5 + .27 * sin(t * .5 + 2.3)), y = o[1] + h; a = [x, y]; const p: P2 = [x, o[1]], q: P2 = [o[0] + b, o[1]]; A([o, q, a]); E([o, a, [o[0], y]]); D([q, [q[0], y], a]); H(0, no3(a, .1), no3(p, .1)); S(p, .17, 0, PI / 2, true); C(o[0], q[0], o[1] - .18); T(0, v3(5.85, -3.02, .4)); };
};
const trapezio: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), y = -2.2, h = 1.35, L: P2[] = [[3.85, y], [6.15, y], [5.45, y + h], [4.2, y + h]], m = meio(L[1], L[2]), F = poligono(v, 4, TB, { opaco: .5 }), Q = poligono(v, 4, TC, { opaco: .5, z: .05 }), N = pontos(v, 1, '#ffffff', .07), C = cota(v, ['B'], TB, .26, 2), D = cota(v, ['b'], TC, .26, 2), T = placar(v, ['o trapézio', 'base B + b: dois trapézios'], .28, '#ffffff', 14); F(L); let w = L; v.ponto('g', () => no3(meio(L[0], L[1], .35))); v.ponto('p', () => no3(meio(L[2], L[3]))); v.ponto('m', () => no3(m));
  return t => { po(t); const k = monta(t, 9, .15); w = L.map(p => gira(p, m, PI * k)); Q(w, k > .01); N(0, no3(m, .1)); C(L[0][0], L[1][0], y - .16); D(L[1][0], L[1][0] + 1.25, y - .16, k > .98 ? 0 : -1); T(k > .98 ? 1 : 0, v3(5.75, -2.82, .4)); };
};
const losango: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [5.9, -1.15], p = 1.75, q = .95, Z: P2[] = [[c[0] + p, c[1]], [c[0], c[1] + q], [c[0] - p, c[1]], [c[0], c[1] - q]], F = Z.map((_, i) => poligono(v, 3, [TB, TC, TD, TA][i], { opaco: .55 })), E = Z.map((_, i) => poligono(v, 3, [TB, TC, TD, TA][i], { opaco: .22, fio: .012, z: .04 })), R = poligono(v, 4, '#ffffff', { opaco: .03, fio: .012, z: -.05 }), G = varetas(v, 2, '#ffffff', .02), S = setor(v, TA), C = cota(v, ['D'], '#ffffff', .26, 2), T = placar(v, ['metade de D × d'], .3, '#ffffff', 10); R([[c[0] - p, c[1] - q], [c[0] + p, c[1] - q], [c[0] + p, c[1] + q], [c[0] - p, c[1] + q]]); v.ponto('d', () => no3([c[0] - p * .55, c[1]])); v.ponto('e', () => no3([c[0], c[1] + q * .6])); v.ponto('l', () => no3(meio(Z[0], Z[1], .35)));
  return t => { po(t); const k = monta(t, 9, .15); Z.forEach((z, i) => { const w = Z[(i + 1) % 4], m = meio(z, w), L: P2[] = [c, z, w]; F[i](L); E[i](L.map(s => gira(s, m, PI * k)), k > .01); }); G(0, no3(Z[2], .08), no3(Z[0], .08)); G(1, no3(Z[3], .08), no3(Z[1], .08)); S(c, .17, 0, PI / 2, true); C(c[0] - p, c[0] + p, c[1] - q - .18); T(0, v3(5.9, -2.8, .4)); };
};
const regulares: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), c: P2 = [5.9, -1.15], R = 1.45, X = [5, 6, 8, 12, 24], F = X.map(n => poligono(v, n, TB, { opaco: .4 })), K = X.map(n => varetas(v, n, '#ffffff', .012)), A = varetas(v, 2, TA, .032), W = poligono(v, 3, TC, { opaco: .5, z: .05 }), T = placar(v, X.map(n => `${n} lados: ${n} triângulos`), .28, '#ffffff', 13); circulo(v, '#ffffff', R, c, { opaco: .02, fio: .01, z: -.06 }); let L = regular(c, R, 6); v.ponto('a', () => no3(meio(c, meio(L[0], L[1]), .6))); v.ponto('r', () => no3(meio(c, L[2], .7))); v.ponto('t', () => no3(meio(L[0], L[1])));
  return t => { po(t); const i = floor(fase(t, 15, .0) * 5), n = X[i]; L = regular(c, R, n, -PI / 2 - PI / n); F.forEach((f, j) => f(j === i ? L : regular(c, R, X[j]), j === i)); K.forEach((k, j) => { for (let s = 0; s < X[j]; s++) k(s, no3(c, .03), no3(j === i ? L[s] : c, .03), j === i ? 1 : 0); }); W([c, L[0], L[1]]); A(0, no3(c, .1), no3(meio(L[0], L[1]), .1)); A(1, no3(c, .1), no3(L[2], .1), .5); T(i, v3(5.9, -2.9, .4)); };
};
const coord: Lugar = v => {
  const po = poeira(v, 120, '#ffffff', .014), E = .42, O: P2 = [3.95, -2.55], p = (x: number, y: number): P2 => [O[0] + x * E, O[1] + y * E], M = varetas(v, 18, '#ffffff', .004, { opaco: .35 }), F = poligono(v, 4, TB, { opaco: .4 }), N = pontos(v, 4, TA, .08), B = varetas(v, 1, TA, .05), Q: P2[] = [[1, 1], [8, 2], [6, 5], [2, 5]], L = Q.map(q => p(q[0], q[1])); for (let i = 0; i <= 10; i++) M(i, no3(p(i, 0), -.05), no3(p(i, 6), -.05)); for (let j = 0; j <= 6; j++) M(11 + j, no3(p(0, j), -.05), no3(p(10, j), -.05));
  const par = (i: number) => Q[i][0] * Q[(i + 1) % 4][1] - Q[(i + 1) % 4][0] * Q[i][1], T = placar(v, [0, 1, 2, 3].map(i => `${Q[i][0]}×${Q[(i + 1) % 4][1]} − ${Q[(i + 1) % 4][0]}×${Q[i][1]} = ${String(par(i)).replace('-', '−')}`), .27, '#ffffff', 11), U = placar(v, ['soma 39, área 19,5'], .27, TA, 11); F(L); L.forEach((q, i) => N(i, no3(q, .1))); 'abcd'.split('').forEach((s, i) => v.ponto(s, () => no3(L[i], .1)));
  return t => { po(t); const u = fase(t, 15, .25) * 5, i = floor(u); B(0, no3(L[i % 4], .08), no3(meio(L[i % 4], L[(i + 1) % 4], trecho(u % 1, .05, .5)), .08), i < 4 ? 1 : 0); if (i < 4) { T(i, v3(5.95, -2.95, .2)); U(0, v3(0, -40, 0)); } else { U(0, v3(5.95, -2.95, .2)); T(0, v3(0, -40, 0)); } };
};

export const areasPoligonos: Mergulho = {
  id: 'summary-matematica-areas-de-poligonos', materia: 'matematica', orgaos: [], nome: 'De onde vem cada fórmula',
  atos: [
    { trilho: 'O triângulo', quando: 'Ao mover a ponta', onde: 'Dentro do retângulo', titulo: ['Ande com a ponta.', 'A área não muda.'], tom: 'bancada', lugar: meioRet, dura: 12, planos: plano, retrato: .5,
      texto: 'A altura corta o retângulo em dois, e cada lado do triângulo é a diagonal do seu pedaço. Sobra metade fora: a parte rosa e a verde, juntas, igualam a azul. Daí base vezes altura dividido por 2. Leve a ponta para qualquer lugar da linha de cima: a base e a altura são as mesmas, e a área também.',
      gancho: 'E com duas bases?', rotulos: [{ t: 'Ponta', em: 'a', d: 4, nota: 'Desliza em paralelo à base: a altura não se altera.' }, { t: 'Altura', em: 'h', d: 4, nota: 'Cai em 90 graus sobre a base. Não é o lado inclinado.' }, { t: 'O que sobra', em: 's', d: 4, nota: 'Somado ao verde, tem a mesma área do triângulo.' }] },
    { trilho: 'O trapézio', quando: 'Ao virar uma cópia', onde: 'Encaixada no lado', titulo: ['Gire uma cópia.', 'Vira paralelogramo.'], tom: 'ceu', lugar: trapezio, dura: 9, planos: plano, retrato: .5,
      texto: 'Faça uma cópia do trapézio, gire meia volta e encaixe. As duas formam um paralelogramo de base B + b e mesma altura. A área dele é (B + b)·h; a do trapézio, metade: (B + b)·h/2. É por isso que as bases são somadas antes de multiplicar. Usar só uma delas é o erro mais comum.',
      gancho: 'E se só tenho as diagonais?', rotulos: [{ t: 'Base maior', em: 'g', d: 4, nota: 'Na cópia virada, aparece do lado de cima.' }, { t: 'Base menor', em: 'p', d: 4, nota: 'Na cópia virada, continua a linha de baixo.' }, { t: 'Giro', em: 'm', d: 4, nota: 'O meio do lado inclinado: o eixo da meia volta.' }],
      previsao: { pergunta: 'Trapézio de bases 10 e 6 e altura 4. A área é…', opcoes: ['32', '64'], certa: 0, porque: '(10 + 6) × 4 / 2 = 32. O valor 64 é o do paralelogramo.' } },
    { trilho: 'O losango', quando: 'Ao cruzar as diagonais', onde: 'Dentro da moldura', titulo: ['Diagonais em cruz.', 'Metade da moldura.'], tom: 'campo', lugar: losango, dura: 9, planos: plano, retrato: .5,
      texto: 'No losango, as diagonais se cruzam em 90° e ao meio. Elas formam quatro triângulos iguais, e cada um ocupa metade do seu canto na moldura D por d. Então a área é D·d/2. Repare que nenhum lado entrou na conta. Multiplicar lado por lado é o erro: isso só funciona quando o losango é um quadrado.',
      gancho: 'E com cinco, seis, doze lados?', rotulos: [{ t: 'Diagonal maior', em: 'd', d: 4, nota: 'Tem a largura da moldura de um canto ao outro.' }, { t: 'Diagonal menor', em: 'e', d: 4, nota: 'Tem a altura da moldura, em 90 graus com a maior.' }, { t: 'Lado', em: 'l', d: 4, nota: 'É a diagonal de um canto: não entra na fórmula.' }] },
    { trilho: 'Os regulares', quando: 'Ao fatiar do centro', onde: 'Num polígono regular', titulo: ['Fatie do centro.', 'Some triângulos iguais.'], tom: 'noite', lugar: regulares, dura: 15, planos: plano, retrato: .5,
      texto: 'Ligue o centro aos vértices: n lados, n triângulos iguais. A altura de cada um é o apótema, que vai do centro ao meio do lado. Somando, área = perímetro × apótema / 2. Aumente os lados: o apótema se aproxima do raio, e o perímetro, da circunferência. No limite, 2πr × r / 2 = πr².',
      gancho: 'E numa figura torta?', rotulos: [{ t: 'Apótema', em: 'a', d: 4, nota: 'Até o meio do lado: é a altura de cada fatia.' }, { t: 'Raio', em: 'r', d: 4, nota: 'Até o vértice: maior que o apótema. Não confunda.' }, { t: 'Uma fatia', em: 't', d: 4, nota: 'Tem um lado de base e o apótema de altura.' }],
      previsao: { pergunta: 'Hexágono regular de perímetro 24 e apótema 3,46. A área é perto de…', opcoes: ['83', '41,5'], certa: 1, porque: '24 × 3,46 / 2 = 41,5. Faltou o /2 em 83.' } },
    { trilho: 'Por coordenadas', quando: 'Ao dar a volta', onde: 'No plano quadriculado', titulo: ['Dê a volta.', 'Multiplique em cruz.'], tom: 'aurora', lugar: coord, dura: 15, planos: plano, retrato: .5,
      texto: 'Com os vértices em coordenadas, percorra o contorno. Em cada lado, faça x₁·y₂ menos x₂·y₁. Aqui: −6, 28, 20 e −3. Somam 39; a metade, em módulo, é a área: 19,5. Dois cuidados: siga a ordem do contorno, sem pular vértice, e feche a volta, do último ao primeiro. Fora de ordem, o resultado não vale.',
      gancho: '', rotulos: [{ t: '(1, 1)', em: 'a', d: 4, nota: 'O ponto de partida, e também o de chegada.' }, { t: '(8, 2)', em: 'b', d: 4, nota: 'O segundo: siga o contorno, sem cortar caminho.' }, { t: '(6, 5)', em: 'c', d: 4, nota: 'O terceiro vértice, ainda na ordem da volta.' }, { t: '(2, 5)', em: 'd', d: 4, nota: 'O último: daqui se volta ao primeiro para fechar.' }] },
  ],
  fecho: 'Triângulo é meio retângulo; trapézio, meio paralelogramo; losango, meia moldura. Regular: perímetro × apótema / 2. Nenhuma fórmula nasce solta.',
};
