import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { deCima, placar, solo } from '../pecasMecanica';
import { passos } from '../pecasCiclo';
import { TA, TB, TC, TD, canto, circulo, meio, no3, poligono, polar, regular, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;

const senos: Lugar = v => {
  chao(v, -3.2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.9, -1.3], R = 1.3, A = polar(c, R, 205 * G), B = polar(c, R, 335 * G), F = poligono(v, 3, '#8fb8ff', { opaco: .3, fio: .01 }), L = [TA, TB, TC].map(k => varetas(v, 1, k, .04)), S = [TB, TC, TA].map(k => setor(v, k)), D = varetas(v, 12, '#ffffff', .012), T = placar(v, ['lado ÷ seno do oposto = 2R'], .32, '#ffffff', 14); circulo(v, '#ffffff', R, c, { opaco: .08, fio: .016 }); const d0 = polar(c, R, 205 * G), d1 = polar(c, R, 25 * G); for (let i = 0; i < 12; i++) D(i, no3(meio(d0, d1, i / 12), -.02), no3(meio(d0, d1, (i + .55) / 12), -.02)); let C: P2 = [6, 0]; v.ponto('c', () => no3(C)); v.ponto('l', () => no3(meio(A, B))); v.ponto('d', () => no3(polar(c, R * .55, 25 * G)));
  return t => { po(t); C = polar(c, R, (95 + 45 * sin(t * .5 - .4)) * G); const P = [A, B, C]; F(P); L[0](0, no3(A, .08), no3(B, .08)); L[1](0, no3(B, .08), no3(C, .08)); L[2](0, no3(C, .08), no3(A, .08)); S.forEach((s, i) => canto(s, P, i, .32)); T(0, v3(5.9, -3.0, .4)); };
};
const compasso = (v: Parameters<Lugar>[0], o: P2, e: number) => { const F = poligono(v, 3, '#8fb8ff', { opaco: .3, fio: .01 }), L = [TB, TD].map(k => varetas(v, 1, k, .042)), S = setor(v, TA); return (a: number): P2[] => { const P: P2[] = [o, [o[0] + 4 * e, o[1]], polar(o, 3 * e, a)]; F(P); L[0](0, no3(o, .07), no3(P[1], .07)); L[1](0, no3(o, .07), no3(P[2], .07)); S(o, .4, 0, a); return P; }; };
const cossenos: Lugar = v => {
  chao(v, -3.1, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), o: P2 = [5.05, -2.15], K = compasso(v, o, .6), C = varetas(v, 1, TC, .055), T = placar(v, ['60°: 16 + 9 − 12 = 13', '90°: 16 + 9 = 25', '120°: 16 + 9 + 12 = 37'], .32, '#ffffff', 12); let P: P2[] = [o, o, o]; v.ponto('c', () => no3(meio(P[1], P[2], .45))); v.ponto('a', () => no3(meio(o, P[1], .6))); v.ponto('b', () => no3(meio(o, P[2], .7)));
  return t => { po(t); const { i, j, k, q } = passos(t, 11, .5, 3, .4), A = [60, 90, 120]; P = K(mistura(A[i], A[j], k) * G); C(0, no3(P[1], .07), no3(P[2], .07)); T(q, v3(5.9, -2.85, .4)); };
};
const area: Lugar = v => {
  chao(v, -3.1, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), o: P2 = [5.55, -2.15], K = compasso(v, o, .6), H = varetas(v, 1, TC, .034), D = varetas(v, 8, '#ffffff', .012), T = placar(v, ['30°: área 3', '90°: área 6, a maior', '150°: área 3'], .32, '#ffffff', 12); let P: P2[] = [o, o, o]; v.ponto('h', () => no3([P[2][0], (P[2][1] + o[1]) / 2])); v.ponto('b', () => no3(meio(o, P[1], .65))); v.ponto('l', () => no3(meio(o, P[2], .75))); for (let i = 0; i < 8; i++) D(i, v3(o[0] - 1.6 * (i + .5) / 8, o[1], 0), v3(o[0] - 1.6 * i / 8, o[1], 0));
  return t => { po(t); const { i, j, k, q } = passos(t, 11, .84, 3, .4), A = [150, 30, 90]; P = K(mistura(A[i], A[j], k) * G); H(0, no3([P[2][0], o[1]], .1), no3(P[2], .1)); T([2, 0, 1][q], v3(5.9, -2.85, .4)); };
};
const navio: Lugar = v => {
  const y = -2.1; solo(v, y, '#2a7fb0', '#1c6492'); const po = poeira(v, 80, '#ffffff', .014), e = .5, A = v3(4.15, y + .06, 1.25), B = v3(4.15 + 6 * e, y + .06, 1.25), d = 6 * sin(75 * G) / sin(60 * G) * e, C = v3(A.x + d * cos(45 * G), y + .06, A.z - d * sin(45 * G)), g = v.grupoVazio({ em: [C.x, 0, C.z], gira: [0, .7, 0] }); criatura(v, 'navio', 1.5, { pai: g }, { relevo: .02, contorno: .35, lustro: .6 }); encosta(g, y - .08); const L = [TA, TC].map(k => varetas(v, 1, k, .03)), b = varetas(v, 1, TB, .04), P = varetas(v, 2, '#ffffff', .05), T = placar(v, ['base: 6 km   ângulos: 45° e 75°', '6 × sen 45° ÷ sen 60° = 4,9 km'], .27, '#ffffff', 17, 52); b(0, A, B); [A, B].forEach((p, i) => P(i, p, p.clone().setY(y + .35))); v.ponto('a', () => A.clone().setY(y + .35)); v.ponto('b', () => B.clone().setY(y + .35)); v.ponto('n', () => C.clone().setY(y + .5));
  return t => { po(t); const { u, i, q } = passos(t, 10, .6, 2), k = i ? 1 : Math.min(1, u * 1.5); L[0](0, A, A.clone().lerp(C, k)); L[1](0, B, B.clone().lerp(C, k)); T(q, v3(5.6, y + .1, 1.75)); };
};
const fatias: Lugar = v => {
  chao(v, -3.2, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), c: P2 = [5.9, -1.3], R = 1.35, N = [3, 4, 6, 12], F = N.map((n, i) => poligono(v, n, [TA, TB, TC, TD][i], { opaco: .45 })), W = varetas(v, 12, '#ffffff', .014), S = setor(v, '#ffffff', { opaco: .5 }), T = placar(v, ['3 lados: 1,30 R²', '4 lados: 2,00 R²', '6 lados: 2,60 R²', '12 lados: 3,00 R²'], .34, '#ffffff', 10); circulo(v, '#ffffff', R, c, { opaco: .05, fio: .012 }); let n = 6; v.ponto('t', () => no3(polar(c, R * .6, PI / 2 + PI / n))); v.ponto('c', () => no3(c)); v.ponto('o', () => no3(polar(c, R, -.5)));
  return t => { po(t); const { i } = passos(t, 12, .9, 4); n = N[i]; F.forEach((f, j) => f(regular(c, R, N[j]), j === i)); for (let j = 0; j < 12; j++) W(j, no3(c, .07), no3(polar(c, R, PI / 2 + j * 2 * PI / n), .07), j < n ? 1 : 0); S(c, .34, PI / 2, PI / 2 + 2 * PI / n); T(i, v3(5.9, -3.0, .4)); };
};

export const leisDoTriangulo: Mergulho = {
  id: 'summary-matematica-relacoes-trigonometricas-em-poligonos', materia: 'matematica', orgaos: ['navio'], nome: 'Sem ângulo reto também dá',
  atos: [
    { trilho: 'Os senos', quando: 'Ao mover um vértice', onde: 'Sobre a circunferência', titulo: ['Lado e ângulo', 'andam em par.'], tom: 'ceu', lugar: senos, dura: 13, planos: plano, retrato: .5,
      texto: 'Todo triângulo cabe numa circunferência. Mova um vértice: dois lados mudam, e os ângulos opostos mudam junto. A divisão não muda: a/sen A = b/sen B = c/sen C = 2R, o diâmetro. É a lei dos senos. Ela pede um par completo, um lado e o ângulo em frente. As cores mostram quem faz par com quem.',
      gancho: 'E se eu não tenho um par?', rotulos: [{ t: 'Vértice solto', em: 'c', d: 4, nota: 'Anda no arco, e o ângulo dele não muda de valor.' }, { t: 'Lado fixo', em: 'l', d: 4, nota: 'Faz par com o ângulo do alto, da mesma cor.' }, { t: 'Diâmetro', em: 'd', d: 4, nota: 'É o valor comum das três divisões: dois raios.' }] },
    { trilho: 'Os cossenos', quando: 'Ao abrir o ângulo', onde: 'Entre lados 4 e 3', titulo: ['Pitágoras,', 'com uma correção.'], tom: 'bancada', lugar: cossenos, dura: 11, planos: plano, retrato: .5,
      texto: 'Duas hastes, 4 e 3, presas numa ponta. Em 90°, o terceiro lado obedece a Pitágoras: 25. Feche para 60°: desconta 12, e sobra 13. Abra para 120°: o cosseno é negativo, e o desconto vira acréscimo, 37. Lei dos cossenos: c² = a² + b² − 2ab·cos C. Serve para qualquer triângulo; Pitágoras é o caso reto.',
      gancho: 'E a área?', rotulos: [{ t: 'Lado c', em: 'c', d: 4, nota: 'Fica em frente ao ângulo que você está usando.' }, { t: 'Lado 4', em: 'a', d: 4, nota: 'Uma das hastes. Não muda enquanto o ângulo abre.' }, { t: 'Lado 3', em: 'b', d: 4, nota: 'A outra haste, que gira em torno da ponta.' }],
      previsao: { pergunta: 'Lados 5 e 8, com 60° entre eles. O terceiro lado mede…', opcoes: ['7', '9'], certa: 0, porque: '25 + 64 − 2 × 5 × 8 × 0,5 = 49, e a raiz é 7.' } },
    { trilho: 'A área', quando: 'Ao levantar a haste', onde: 'Sobre a mesma base', titulo: ['O ângulo reto', 'dá a maior área.'], tom: 'campo', lugar: area, dura: 11, planos: plano, retrato: .5,
      texto: 'A altura não foi dada, mas está ali: é b·sen C. Troque na conta de sempre, e sai área = ½·a·b·sen C. Com 4 e 3, em 30° a área é 3. Em 90°, 6, o máximo. Em 150°, volta a 3, porque sen 150° = sen 30°. O ângulo tem de ser o que fica entre os dois lados usados.',
      gancho: 'Onde isso já salvou gente?', rotulos: [{ t: 'Altura', em: 'h', d: 4, nota: 'Vale 3 vezes o seno. Pode cair fora da base.' }, { t: 'Base', em: 'b', d: 4, nota: 'O lado de 4 unidades, que fica parado no chão.' }, { t: 'Haste de 3', em: 'l', d: 4, nota: 'Quanto mais em pé, maior a altura que ela alcança.' }] },
    { trilho: 'O navio', quando: 'Ao cruzar duas visadas', onde: 'Da praia ao mar', titulo: ['Duas visadas.', 'Um ponto no mar.'], tom: 'tarde', lugar: navio, dura: 10, planos: deCima(52), retrato: .5,
      texto: 'Dois postos na praia, a 6 km um do outro, miram o navio: 45° e 75°. O terceiro ângulo é 180 − 120 = 60°. Ele faz par com a base conhecida. Lei dos senos: a distância ao segundo posto é 6 × sen 45° ÷ sen 60°, perto de 4,9 km. Isso é triangular: assim se fizeram mapas por séculos.',
      gancho: 'E com mais de três lados?', rotulos: [{ t: '45 graus', em: 'a', d: 4, nota: 'Ângulo em frente à distância que se quer achar.' }, { t: '75 graus', em: 'b', d: 4, nota: 'Daqui até o navio são cerca de 4,9 quilômetros.' }, { t: 'Navio', em: 'n', d: 4, nota: 'O ângulo daqui é 60 graus, oposto à base de 6 km.' }],
      previsao: { pergunta: 'Você tem os três lados e quer um ângulo. Use…', opcoes: ['lei dos senos', 'lei dos cossenos'], certa: 1, porque: 'Sem nenhum ângulo não há par lado e seno. Os cossenos resolvem.' } },
    { trilho: 'O polígono', quando: 'Ao ganhar lados', onde: 'Dentro do círculo', titulo: ['Fatie do centro.', 'Some os triângulos.'], tom: 'aurora', lugar: fatias, dura: 12, planos: plano, retrato: .5,
      texto: 'Do centro aos vértices, o polígono regular vira n triângulos iguais, com dois lados R e ângulo 360°/n. Cada um tem área ½·R²·sen(360°/n). No hexágono, 2,60 R². Com 12 lados, exatamente 3 R². Mais lados, mais perto de 3,14 R²: a área do círculo. Polígono difícil? Corte em triângulos.',
      gancho: '', rotulos: [{ t: 'Um triângulo', em: 't', d: 4, nota: 'Dois lados são raios, e o terceiro é o lado do polígono.' }, { t: 'Centro', em: 'c', d: 4, nota: 'Os ângulos daqui somam 360 graus, divididos por n.' }, { t: 'Círculo', em: 'o', d: 4, nota: 'O limite: a sobra encolhe quando os lados aumentam.' }] },
  ],
  fecho: 'Tem um par lado e ângulo oposto? Lei dos senos. Tem dois lados e o ângulo entre eles, ou os três lados? Lei dos cossenos. Área: metade de a·b·sen C.',
};
