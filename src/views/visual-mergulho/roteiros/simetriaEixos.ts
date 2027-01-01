import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, gira, no3, poligono, polar, regular, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
const dobra = (L: readonly P2[], o: P2, a: number, k: number): P2[] => L.map(p => { const q = gira(p, o, -a); return gira([q[0], o[1] + (q[1] - o[1]) * cos(PI * k)], o, a); });

const asas: Lugar = v => {
  const po = poeira(v, 150, '#ffffff', .015), g = v.grupoVazio({ em: [5.9, -1.3, -.2], gira: [0, 0, -PI / 2] }); criatura(v, 'borboleta', 4.1, { pai: g, gira: [PI / 2, 0, 0] }, { relevo: .02, contorno: .5, lustro: .5 }); const X = varetas(v, 1, TA, .02), L = varetas(v, 1, '#ffffff', .014), P = pontos(v, 3, TC, .06, { luz: 1.2 }); let y = -1, d = .8; v.ponto('x', () => v3(5.9, .05, .2)); v.ponto('p', () => v3(5.9 - d, y, .3)); v.ponto('q', () => v3(5.9 + d, y, .3));
  return t => { po(t); d = .75 + .45 * sin(t * .5 + .4); y = -1.15 + .32 * sin(t * .37 + 1); X(0, v3(5.9, -2.9, .2), v3(5.9, .15, .2)); L(0, v3(5.9 - d, y, .26), v3(5.9 + d, y, .26)); P(0, v3(5.9 - d, y, .28)); P(1, v3(5.9 + d, y, .28)); P(2, v3(5.9, y, .28), .6); };
};
const eixos: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), C: P2[] = [[4.3, -1.25], [6.0, -1.25], [7.75, -1.25]], N = [3, 4, 6], F = N.map((n, i) => poligono(v, n, [TB, TC, TD][i], { opaco: .35 })), D = N.map(n => poligono(v, n, '#ffffff', { opaco: .3, fio: .01, z: .12 })), R = varetas(v, 13, TA, .014), T = N.map((n, i) => { const p = placar(v, [n + ' eixos'], .25, '#ffffff', 5); return () => p(0, v3(C[i][0], -2.65, .2)); }); v.ponto('t', () => no3(polar(C[0], .8, PI / 2))); v.ponto('q', () => no3(polar(C[1], .8, PI / 4))); v.ponto('h', () => no3(polar(C[2], .8, PI / 2)));
  return t => { po(t); T.forEach(f => f()); let j = 0; const u = t / 3 + .6; N.forEach((n, i) => { const L = regular(C[i], .74, n, n === 4 ? PI / 4 : PI / 2); F[i](L); const e = floor(u) % n, k = trecho(u % 1, .2, .75); for (let m = 0; m < n; m++) { const a = PI / 2 + m * PI / n; R(j++, no3(polar(C[i], .98, a), .15), no3(polar(C[i], .98, a + PI), .15), m === e ? 1.9 : .7); } D[i](dobra(L, C[i], PI / 2 + e * PI / n, k)); }); };
};
const falso: Lugar = v => {
  chao(v, -3.0, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), A: P2 = [4.75, -1.2], B: P2 = [7.3, -1.2], q = (c: P2): P2[] => [[c[0] - .9, c[1] - .55], [c[0] + .9, c[1] - .55], [c[0] + .9, c[1] + .55], [c[0] - .9, c[1] + .55]], F = [A, B].map((c, i) => { const p = poligono(v, 4, [TB, TC][i], { opaco: .35 }); p(q(c)); return p; }), D = [0, 1].map(() => poligono(v, 4, '#ffffff', { opaco: .42, fio: .014, z: .12 })), R = varetas(v, 2, TA, .018), T = [placar(v, ['pelo meio: coincide'], .24, '#ffffff', 11), placar(v, ['na diagonal: sobra'], .24, '#ffffff', 11)], a = Math.atan2(.55, .9); void F; v.ponto('s', () => v3(A[0], -.35, .1)); v.ponto('n', () => no3([B[0] + .9, B[1] + .55])); let o: P2 = B; v.ponto('o', () => no3(o, .2));
  return t => { po(t); const u = fase(t, 7, .5), k = trecho(u, .1, .5) - trecho(u, .9, 1); R(0, v3(A[0], -2.1, .15), v3(A[0], -.3, .15)); R(1, no3(polar(B, 1.3, a), .15), no3(polar(B, 1.3, a + PI), .15)); D[0](dobra(q(A), A, PI / 2, k)); const L = dobra(q(B), B, a, k); D[1](L); o = L[1]; T[0](0, v3(4.75, -2.6, .2)); T[1](0, v3(7.3, -2.6, .2)); };
};
const meiaVolta: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [5.9, -1.25], L: P2[] = [[4.7, -2.0], [6.5, -2.0], [7.1, -.5], [5.3, -.5]], F = poligono(v, 4, TB, { opaco: .25, z: -.1 }), D = poligono(v, 4, TA, { opaco: .5, z: .08 }), N = pontos(v, 3, '#ffffff', .07), R = varetas(v, 1, '#ffffff', .014), T = placar(v, ['giro de 180°: coincide', 'girando'], .28, '#ffffff', 12); let p: P2 = L[2]; F(L); v.ponto('c', () => no3(c, .15)); v.ponto('p', () => no3(p, .15));
  return t => { po(t); const u = fase(t, 7, .5), k = trecho(u, .08, .55), a = PI * k; D(L.map(q => gira(q, c, a))); p = gira(L[2], c, a); N(0, no3(c, .16)); N(1, no3(p, .16)); N(2, no3(gira(p, c, PI), .16)); R(0, no3(p, .14), no3(gira(p, c, PI), .14)); T(k > .99 || k < .01 ? 0 : 1, v3(5.9, -2.65, .2)); };
};
const cinco: Lugar = v => {
  chao(v, -3.1, '#1f4a5a', '#123040'); const po = poeira(v, 90, '#cfeeff', .016), c: P2 = [5.9, -1.3], g = v.grupoVazio({ em: [c[0], c[1], -.3] }); criatura(v, 'estrela-do-mar', 2.9, { pai: g, gira: [PI / 2, 0, 0] }, { relevo: .03, contorno: .4, lustro: .6 }); const F = poligono(v, 5, '#ffffff', { opaco: .08, fio: .016, z: .2 }), N = pontos(v, 1, TA, .09, { luz: 1.3 }), T = placar(v, ['0°', '72°', '144°', '216°', '288°'], .3, TA, 4), L = regular(c, 1.62, 5); let p: P2 = L[0]; F(L); v.ponto('c', () => no3(c, .3)); v.ponto('b', () => no3(p, .3));
  return t => { po(t); const u = fase(t, 15, .0) * 5, i = floor(u), k = trecho(u % 1, .45, .95), a = -72 * G * (i + k); g.rotation.z = a; p = polar(c, 1.62, PI / 2 + a); N(0, no3(p, .28)); T((i + (k > .5 ? 1 : 0)) % 5, v3(c[0], -3.0, .5)); };
};

export const simetriaEixos: Mergulho = {
  id: 'summary-matematica-identificacao-de-simetrias-i', materia: 'matematica', orgaos: ['borboleta', 'estrela-do-mar'], nome: 'Dobrar e girar',
  atos: [
    { trilho: 'O eixo', quando: 'Ao seguir um ponto', onde: 'Nas asas da borboleta', titulo: ['Cada ponto tem', 'um par no espelho.'], tom: 'aurora', lugar: asas, dura: 9, planos: plano, retrato: .5,
      texto: 'Há simetria axial quando existe uma reta que funciona como espelho. Todo ponto de um lado tem um par do outro, à mesma distância dela, e o segmento que liga os dois cruza o eixo em ângulo reto, bem no meio. Ande com o ponto pela asa: o par acompanha, sempre oposto. Quem está no eixo não se move.',
      gancho: 'E quantos eixos pode haver?', rotulos: [{ t: 'Eixo', em: 'x', d: 4, nota: 'A dobra: um lado cai inteiro sobre o outro.' }, { t: 'Ponto', em: 'p', d: 4, nota: 'Anda pela asa, ora perto, ora longe do corpo.' }, { t: 'Par', em: 'q', d: 4, nota: 'Sempre à mesma distância do eixo, do outro lado.' }] },
    { trilho: 'Os eixos', quando: 'Ao dobrar polígonos', onde: 'Por cada linha', titulo: ['Tantos lados,', 'tantos eixos.'], tom: 'noite', lugar: eixos, dura: 9, planos: plano, retrato: .5,
      texto: 'O triângulo equilátero dobra de 3 jeitos; o quadrado, de 4; o hexágono regular, de 6. Um polígono regular de n lados tem n eixos. Se n é ímpar, cada um liga um vértice ao meio do lado oposto. Se é par, metade liga vértices opostos, e metade liga meios de lados. O círculo tem infinitos: todo diâmetro serve.',
      gancho: 'Toda diagonal serve de eixo?', rotulos: [{ t: 'Triângulo', em: 't', d: 4, nota: 'Do vértice ao meio do lado que fica em frente.' }, { t: 'Quadrado', em: 'q', d: 4, nota: 'Duas diagonais e duas linhas pelo meio dos lados.' }, { t: 'Hexágono', em: 'h', d: 4, nota: 'Três por vértices e três por meios de lados.' }],
      previsao: { pergunta: 'Quantos eixos tem um pentágono regular?', opcoes: ['5', '10'], certa: 0, porque: 'Um para cada vértice: o polígono regular de n lados tem n eixos.' } },
    { trilho: 'O falso eixo', quando: 'Ao dobrar o retângulo', onde: 'Pelo meio e na diagonal', titulo: ['Duas metades iguais', 'e não é eixo.'], tom: 'campo', lugar: falso, dura: 7, planos: plano, retrato: .5,
      texto: 'A diagonal parte o retângulo em dois triângulos congruentes. Parece eixo, mas dobre: a ponta sai para fora, e as metades não coincidem. Só as linhas pelo meio dos lados funcionam, e são 2. Metades iguais não bastam; uma precisa cair exatamente sobre a outra. No quadrado, sim, a diagonal é eixo.',
      gancho: 'Há simetria sem eixo nenhum?', rotulos: [{ t: 'Eixo de verdade', em: 's', d: 4, nota: 'A metade dobrada cobre a outra sem sobrar nada.' }, { t: 'Diagonal', em: 'n', d: 4, nota: 'Corta em partes iguais, mas não serve de espelho.' }, { t: 'O que sobra', em: 'o', d: 4, nota: 'Esta ponta cai fora: o teste da dobra falhou.' }] },
    { trilho: 'Meia volta', quando: 'Ao girar 180°', onde: 'Em torno do centro', titulo: ['Nenhum eixo.', 'Mas tem centro.'], tom: 'bancada', lugar: meiaVolta, dura: 7, planos: plano, retrato: .5,
      texto: 'O paralelogramo comum não dobra sobre si em linha alguma: zero eixos. Mas dê meia volta nele, e coincide. É a simetria central: cada ponto tem um par do lado oposto do centro, à mesma distância. Eixo e centro são coisas distintas. Uma figura pode ter um, outro, os dois ou nenhum.',
      gancho: 'E se coincidir antes da meia volta?', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'O cruzamento das diagonais: só ele fica parado.' }, { t: 'Ponto', em: 'p', d: 4, nota: 'Troca de lugar com o que está do lado oposto.' }] },
    { trilho: 'De 72 em 72', quando: 'A cada quinto de volta', onde: 'Na estrela-do-mar', titulo: ['Cinco braços,', 'cinco encaixes.'], tom: 'ceu', lugar: cinco, dura: 15, planos: plano, retrato: .5,
      texto: 'Gire a estrela 72°: um braço ocupa o lugar do vizinho, e a figura é a mesma. Isso acontece 5 vezes por volta: simetria de rotação de ordem 5. Num polígono regular, o giro mínimo é 360°/n. Repare que 180° não serve aqui: com número ímpar de braços, não há simetria central.',
      gancho: '', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'O giro todo acontece em volta deste ponto.' }, { t: 'Braço marcado', em: 'b', d: 4, nota: 'A cada 72 graus, assume o lugar do vizinho.' }],
      previsao: { pergunta: 'Qual figura tem centro de simetria?', opcoes: ['hexágono regular', 'pentágono regular'], certa: 0, porque: 'Meia volta só coincide quando o número de lados é par.' } },
  ],
  fecho: 'Eixo se testa dobrando; centro, girando 180°. O polígono regular de n lados tem n eixos e gira de 360°/n em 360°/n. Metades iguais não bastam.',
};
