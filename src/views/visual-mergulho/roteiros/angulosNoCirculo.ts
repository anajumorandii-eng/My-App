import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, canto, circulo, no3, poligono, polar, rumo, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180, O: P2 = [5.9, -1.3], R = 1.35;
/** Arco grosso sobre a circunferência. */
const arco = (S: ReturnType<typeof varetas>, c: P2, r: number, a: number, b: number, n: number, de = 0, z = .06) => { for (let i = 0; i < n; i++) S(de + i, no3(polar(c, r, a + (b - a) * i / n), z), no3(polar(c, r, a + (b - a) * (i + 1) / n), z)); };

const fatia: Lugar = v => {
  chao(v, -3.35, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), g = v.grupoVazio({ em: [O[0], O[1], -.35], gira: [PI / 2, 0, 0] }); criatura(v, 'pizza', 4.0, { pai: g }, { relevo: .02, contorno: .3, lustro: .7 }); const S = setor(v, TA, { opaco: .55, z: .03 }), A = varetas(v, 30, TB, .05), Q = varetas(v, 2, '#ffffff', .028), T = placar(v, ['ângulo 60°, arco 60°', 'ângulo 90°, arco 90°', 'ângulo 120°, arco 120°'], .28, '#ffffff', 13), X = [60, 90, 120]; let a = 60; v.ponto('o', () => no3(O, .1)); v.ponto('a', () => no3(polar(O, R, (20 + a / 2) * G), .1));
  return t => { po(t); const u = fase(t, 10, .25) * 3, i = floor(u) % 3, k = trecho(u % 1, .8, 1); a = X[i] + (X[(i + 1) % 3] - X[i]) * k; S(O, .62, 20 * G, (20 + a) * G); arco(A, O, R + .06, 20 * G, (20 + a) * G, 30, 0, .05); [20, 20 + a].forEach((x, j) => Q(j, no3(O, .04), no3(polar(O, R, x * G), .04))); T(k > .5 ? (i + 1) % 3 : i, v3(5.9, -2.95, .5)); };
};
const inscrito: Lugar = v => {
  chao(v, -3.05, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016); circulo(v, '#9fb0ff', R, O); const A = varetas(v, 26, TB, .045), Q = varetas(v, 4, '#ffffff', .022), C = setor(v, TA), I = setor(v, TC), P = pontos(v, 1, TC, .09), a = -140 * G, b = -40 * G, T = placar(v, ['100°'], .26, TA, 4), U = placar(v, ['50°'], .26, TC, 4); let p: P2 = [6, 0]; v.ponto('p', () => no3(p)); v.ponto('o', () => no3(O)); v.ponto('a', () => no3(polar(O, R, -90 * G), .1));
  return t => { po(t); p = polar(O, R, (90 + 55 * sin(t * .55 + .6)) * G); const q = polar(O, R, a), r = polar(O, R, b); arco(A, O, R, a, b, 26); [[O, q], [O, r], [p, q], [p, r]].forEach(([m, n], i) => Q(i, no3(m), no3(n))); C(O, .42, a, b); canto(I, [p, q, r], 0, .5); P(0, no3(p, .08)); T(0, v3(O[0], O[1] - .62, .15)); U(0, no3([p[0] + (O[0] - p[0]) * .58, p[1] + (-2.0 - p[1]) * .45], .15)); };
};
const diametro: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016); circulo(v, '#9df5c0', R, O, { opaco: .1 }); const F = poligono(v, 3, TA, { opaco: .4 }), S = setor(v, TC), P = pontos(v, 1, TC, .09), A = polar(O, R, PI), B = polar(O, R, 0); let p: P2 = [6, 0]; v.ponto('p', () => no3(p)); v.ponto('d', () => no3(A)); return t => { po(t); p = polar(O, R, (90 + 58 * sin(t * .5 + .4)) * G); const L = [A, B, p]; F(L); canto(S, L, 2, .36, true); P(0, no3(p, .08)); };
};
const cordas: Lugar = v => {
  chao(v, -3.05, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), D: P2 = [4.85, -1.2], E: P2 = [7.75, -1.2], r = .88; circulo(v, '#ffb0dc', r, D, { opaco: .1 }); circulo(v, '#ffb0dc', r, E, { opaco: .1 }); const Q = varetas(v, 4, '#ffffff', .02), A = varetas(v, 44, TB, .038), S = [setor(v, TC), setor(v, TC)], N = pontos(v, 2, TC, .07), T = [placar(v, ['(100° + 40°)/2 = 70°'], .2, '#ffffff', 11), placar(v, ['(110° − 30°)/2 = 40°'], .2, '#ffffff', 11)]; let x: P2 = D, y: P2 = [6.2, -1]; v.ponto('i', () => no3(x)); v.ponto('e', () => no3(y)); const cruza = (a: P2, b: P2, c: P2, d: P2): P2 => { const k = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / ((b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  return t => { po(t); const w = 10 * sin(t * .5) * G, p = [-50, 50, 160, 200].map(g => polar(D, r, g * G + w)), q = [-55, 55, 165, 195].map(g => polar(E, r, g * G)); x = cruza(p[0], p[2], p[1], p[3]); Q(0, no3(p[0]), no3(p[2])); Q(1, no3(p[1]), no3(p[3])); S[0](x, .34, rumo(x, p[0]), rumo(x, p[1])); arco(A, D, r, -50 * G + w, 50 * G + w, 14); arco(A, D, r, 160 * G + w, 200 * G + w, 8, 14); y = cruza(q[1], q[2], q[0], q[3]); Q(2, no3(q[1]), no3(y)); Q(3, no3(q[0]), no3(y)); S[1](y, .42, rumo(y, q[0]), rumo(y, q[1])); arco(A, E, r, -55 * G, 55 * G, 14, 22); arco(A, E, r, 165 * G, 195 * G, 8, 36); N(0, no3(x, .1)); N(1, no3(y, .1)); T[0](0, v3(4.8, -2.55, .2)); T[1](0, v3(7.3, -2.55, .2)); };
};
const quatro: Lugar = v => {
  chao(v, -3.35, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016); circulo(v, '#9ad8ff', R, O, { opaco: .08 }); const F = poligono(v, 4, '#e8f6ff', { opaco: .22 }), S = [TA, TB, TA, TB].map(k => setor(v, k)), T = placar(v, ['opostos: 180°'], .3, '#ffffff', 9); let L: P2[] = [[5, 0], [5, 0], [5, 0], [5, 0]]; v.ponto('a', () => no3(L[0])); v.ponto('b', () => no3(L[2])); v.ponto('c', () => no3(L[1]));
  return t => { po(t); L = [118 + 16 * sin(t * .4 + 2), 205, 300 + 14 * cos(t * .5), 388].map(g => polar(O, R, g * G)); F(L); S.forEach((s, i) => canto(s, L, i, .36)); T(0, v3(5.9, -2.95, .4)); };
};

export const angulosNoCirculo: Mergulho = {
  id: 'summary-matematica-angulos-e-circunferencias', materia: 'matematica', orgaos: ['pizza'], nome: 'Quem vê o arco',
  atos: [
    { trilho: 'Do centro', quando: 'Ao cortar a pizza', onde: 'Com a ponta no meio', titulo: ['A fatia abre', 'o que o arco mede.'], tom: 'bancada', lugar: fatia, dura: 10, planos: plano, retrato: .5,
      texto: 'O ângulo central tem o vértice no centro. Ele mede, em graus, o mesmo que o arco da borda: fatia de 60°, arco de 60°. A volta toda vale 360°. Pizza grande ou brotinho, seis fatias iguais têm sempre 60°. O que muda com o raio é o comprimento da borda em centímetros, não a medida em graus.',
      gancho: 'E se o vértice sair do centro?', rotulos: [{ t: 'Centro', em: 'o', d: 4, nota: 'O vértice do ângulo central fica sempre aqui.' }, { t: 'Arco', em: 'a', d: 4, nota: 'Pedaço da borda, medido em graus como a fatia.' }] },
    { trilho: 'Da borda', quando: 'Ao olhar da circunferência', onde: 'Para o mesmo arco', titulo: ['De longe,', 'vê-se a metade.'], tom: 'noite', lugar: inscrito, dura: 11, planos: plano, retrato: .5,
      texto: 'Agora o vértice está na borda: é o ângulo inscrito. Ele enxerga o mesmo arco e mede a metade. Arco de 100°, central de 100°, inscrito de 50°. Ande com o vértice pela borda: a figura entorta, e o ângulo continua em 50°. Todos os inscritos que olham o mesmo arco, do mesmo lado, são iguais.',
      gancho: 'E se o arco for meia volta?', rotulos: [{ t: 'Inscrito', em: 'p', d: 4, nota: 'Metade do arco, em qualquer ponto deste lado.' }, { t: 'Central', em: 'o', d: 4, nota: 'Igual ao arco: o dobro do que está na borda.' }, { t: 'Arco', em: 'a', d: 4, nota: 'É o mesmo para os dois ângulos: 100 graus.' }],
      previsao: { pergunta: 'Um inscrito e um central olham o mesmo arco e somam 120°. O central mede…', opcoes: ['80°', '60°'], certa: 0, porque: 'O central é o dobro: x + 2x = 120°, então x = 40° e 2x = 80°.' } },
    { trilho: 'O diâmetro', quando: 'Com meia volta', onde: 'Sobre o diâmetro', titulo: ['Em qualquer ponto,', 'um ângulo reto.'], tom: 'campo', lugar: diametro, dura: 12, planos: plano, retrato: .5,
      texto: 'Se o arco é de 180°, o inscrito mede 90°. Logo, todo triângulo inscrito que tem o diâmetro como lado é retângulo, e o diâmetro é a hipotenusa. Vale ao contrário: todo triângulo retângulo cabe num círculo cujo raio é metade da hipotenusa. Quando a prova diz "diâmetro", procure o ângulo reto.',
      gancho: 'E fora da borda?', rotulos: [{ t: 'Ângulo reto', em: 'p', d: 4, nota: 'Anda pela borda inteira sem deixar os 90 graus.' }, { t: 'Diâmetro', em: 'd', d: 4, nota: 'A hipotenusa: passa pelo centro do círculo.' }] },
    { trilho: 'Dentro e fora', quando: 'Com duas cordas', onde: 'Longe do centro', titulo: ['Dentro, a média.', 'Fora, a diferença.'], tom: 'aurora', lugar: cordas, dura: 12, planos: plano, retrato: .5,
      texto: 'Se as cordas se cruzam dentro do círculo, o ângulo é a média dos dois arcos: (100 + 40)/2 = 70°. Se as retas se encontram fora, é metade da diferença: (110 − 30)/2 = 40°. Para não trocar, pense na distância: quem está dentro vê mais aberto, quem está fora vê mais fechado. Por isso um soma e o outro subtrai.',
      gancho: 'E quatro pontos na borda?', rotulos: [{ t: 'Interno', em: 'i', d: 4, nota: 'Soma os dois arcos que estão na frente e atrás.' }, { t: 'Externo', em: 'e', d: 4, nota: 'Do arco maior tira-se o menor, e divide-se por dois.' }],
      previsao: { pergunta: 'De um ponto externo, duas retas cortam arcos de 130° e 50°. O ângulo é…', opcoes: ['90°', '40°'], certa: 1, porque: 'Fora do círculo vale a semidiferença: (130 − 50)/2 = 40°.' } },
    { trilho: 'Os quatro', quando: 'Ao fechar um quadrilátero', onde: 'Com vértices na borda', titulo: ['Um abre,', 'o oposto fecha.'], tom: 'ceu', lugar: quatro, dura: 12, planos: plano, retrato: .5,
      texto: 'Num quadrilátero inscrito, dois ângulos opostos olham dois arcos que, juntos, dão a volta toda. A metade de 360° é 180°: os opostos são suplementares. A volta também vale: se os opostos somam 180°, existe um círculo que passa pelos quatro vértices. Retângulo sempre tem; losango, só se for quadrado.',
      gancho: '', rotulos: [{ t: 'Um ângulo', em: 'a', d: 4, nota: 'Olha o arco do outro lado, sem passar por ele.' }, { t: 'O oposto', em: 'b', d: 4, nota: 'Olha o arco que sobrou: juntos, 360 graus.' }, { t: 'O outro par', em: 'c', d: 4, nota: 'Também soma 180 graus com o seu próprio oposto.' }] },
  ],
  fecho: 'No centro, o ângulo é igual ao arco; na borda, é a metade. Diâmetro dá ângulo reto. Dentro, média dos arcos; fora, metade da diferença.',
};
