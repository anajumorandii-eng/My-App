import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, gira, no3, poligono, polar, regular, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
const ELE: readonly P2[] = [[-.3, -.45], [.3, -.45], [.3, -.18], [-.03, -.18], [-.03, .45], [-.3, .45]];
const em = (c: P2, k = 1): P2[] => ELE.map(p => [c[0] + p[0] * k, c[1] + p[1] * k]);
const vira = (L: readonly P2[], o: P2, a: number, k: number): P2[] => L.map(p => { const q = gira(p, o, -a); return gira([q[0], o[1] + (q[1] - o[1]) * cos(PI * k)], o, a); });
const espelho = (v: Parameters<Lugar>[0]) => varetas(v, 1, '#cfe8ff', .02, { luz: 1 });

const paralelos: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), F = [TA, TB, TC].map((k, i) => poligono(v, 6, k, { opaco: .55, z: i * .04, fio: .016 })), E = [espelho(v), espelho(v)], x1 = 5.1, x2 = 6.6, A = em([4.3, -1.3]), B = vira(A, [x1, 0], PI / 2, 1), T = placar(v, ['anda 2 vezes a distância'], .26, '#ffffff', 13), S = varetas(v, 2, TD, .018); E[0](0, v3(x1, -2.3, 0), v3(x1, -.25, 0)); E[1](0, v3(x2, -2.3, 0), v3(x2, -.25, 0)); v.ponto('a', () => v3(4.25, -.95, .1)); v.ponto('b', () => v3(6.0, -.95, .1)); v.ponto('c', () => v3(7.25, -.95, .1));
  return t => { po(t); const u = fase(t, 9, .35), p = trecho(u, .05, .3), q = trecho(u, .38, .63), s = 1 - trecho(u, .94, 1); F[0](A); F[1](vira(A, [x1, 0], PI / 2, p * s), p > 0); F[2](vira(B, [x2, 0], PI / 2, q), q > 0 && s > .5); S(0, v3(4.0, -2.45, .1), v3(4.0 + 3.0 * q * s, -2.45, .1), q > 0 ? 1 : 0); S(1, v3(x1, -2.25, .1), v3(x2, -2.25, .1)); T(0, v3(5.9, -2.85, .2)); };
};
const cruzados: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), o: P2 = [5.2, -2.3], F = [TA, TB, TC].map((k, i) => poligono(v, 6, k, { opaco: .55, z: i * .04, fio: .016 })), E = [espelho(v), espelho(v)], a1 = 35 * G, a2 = 80 * G, A = em([7.15, -1.95], .85), B = vira(A, o, a1, 1), S = setor(v, TD, { opaco: .4 }), T = placar(v, ['espelhos a 45°, giro de 90°'], .26, '#ffffff', 14); E[0](0, no3(polar(o, .2, a1)), no3(polar(o, 2.9, a1))); E[1](0, no3(polar(o, .2, a2)), no3(polar(o, 2.6, a2))); v.ponto('a', () => v3(7.15, -1.6, .1)); v.ponto('o', () => no3(o)); v.ponto('c', () => v3(4.85, -.45, .1));
  return t => { po(t); const u = fase(t, 9, .35), p = trecho(u, .05, .3), q = trecho(u, .38, .63), s = u < .96; F[0](A); F[1](vira(A, o, a1, p), p > 0 && s); F[2](vira(B, o, a2, q), q > 0 && s); S(o, .8, 10 * G, (10 + 90 * q) * G); T(0, v3(6.1, -2.85, .3)); };
};
const favo: Lugar = v => {
  const po = poeira(v, 60, '#ffe8b0', .016), r = .5, H: P2[] = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const p: P2 = [5.9 + r * Math.sqrt(3) * (i + j / 2), -1.3 + r * 1.5 * j]; if (p[0] > 3.5 && p[0] < 8.4 && p[1] > -3.1 && p[1] < .35) H.push(p); } const F = H.map((_, i) => poligono(v, 6, ['#f0b030', '#e89a1c', '#f6c455'][i % 3], { opaco: .6, fio: .02, borda: '#fff0c0', z: -.1 })), D = H.map(() => poligono(v, 6, '#ffffff', { opaco: .14, fio: .012, z: .1 })), T = placar(v, ['desloca: coincide', 'gira 60°: coincide'], .3, '#ffffff', 11); let d: P2 = [0, 0]; const c: P2 = [5.9, -1.3]; H.forEach((h, i) => F[i](regular(h, r * .96, 6))); v.ponto('h', () => no3(c, .15)); v.ponto('v', () => no3([c[0] + d[0] + r * Math.sqrt(3), c[1] + d[1]], .15));
  return t => { po(t); const u = fase(t, 12, .55), a = trecho(u, .08, .34), b = trecho(u, .58, .84), g = u >= .5 ? 60 * G * b : 0; d = u < .5 ? [r * Math.sqrt(3) * a, 0] : [0, 0]; D.forEach((f, i) => f(regular(H[i], r * .96, 6).map(p => gira([p[0] + d[0], p[1] + d[1]], c, g)))); T(u < .5 ? 0 : 1, v3(5.9, -3.0, .6)); };
};
const sinais: Lugar = v => {
  chao(v, -3.05, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), o: P2 = [5.9, -1.25], e = .5, X = varetas(v, 2, '#ffffff', .016), P = [TA, TB, TC, TD].map(k => pontos(v, 1, k, .09, { luz: 1.3 })), R = varetas(v, 4, '#ffffff', .009), F = [TA, TB, TC, TD].map(k => poligono(v, 3, k, { opaco: .4, fio: .014 })), T = ['(x, y)', '(−x, y)', '(−x, −y)', '(x, −y)'].map((s, i) => placar(v, [s], .24, [TA, TB, TC, TD][i], 5)); let x = 2.4, y = 1.5; const Q = (i: number): P2 => [o[0] + e * x * [1, -1, -1, 1][i], o[1] + e * y * [1, 1, -1, -1][i]]; 'abcd'.split('').forEach((c, i) => v.ponto(c, () => no3(Q(i)))); X(0, v3(3.7, o[1], 0), v3(8.2, o[1], 0)); X(1, v3(o[0], -2.8, 0), v3(o[0], .25, 0));
  return t => { po(t); x = 2.3 + .7 * sin(t * .5); y = 1.5 + .45 * sin(t * .37 + 1); for (let i = 0; i < 4; i++) { const q = Q(i), s = [1, -1, -1, 1][i], w = [1, 1, -1, -1][i]; P[i](0, no3(q, .08)); F[i]([q, [q[0] - .55 * s, q[1]], [q[0] - .2 * s, q[1] - .42 * w]]); R(i, no3(q), no3(Q((i + 1) % 4))); T[i](0, v3(q[0] + .42 * s, q[1] + .22 * w, .15)); } };
};
const vitral: Lugar = v => {
  const po = poeira(v, 120, '#ffe8ff', .016), c: P2 = [5.9, -1.3], g = v.grupoVazio({ em: [c[0], c[1], -.3] }); criatura(v, 'rosacea', 4.2, { pai: g }, { relevo: .02, contorno: .3, luz: .55, lustro: .6 }); const S = setor(v, '#ffffff', { opaco: .22, z: .12 }), N = pontos(v, 1, TA, .07, { luz: 1.3 }); let a = 90; v.ponto('c', () => no3(c, .2)); v.ponto('p', () => no3(polar(c, 1.1, a * G), .2));
  return t => { po(t); const i = floor(t / 1.6), k = trecho((t / 1.6) % 1, .5, .95); a = 90 - 45 * (i + k); S(c, 1.6, (a - 22.5) * G, (a + 22.5) * G); N(0, no3(polar(c, 1.1, a * G), .16)); };
};

export const simetriaComposta: Mergulho = {
  id: 'summary-matematica-identificacao-de-simetrias-ii', materia: 'matematica', orgaos: ['rosacea'], nome: 'Um espelho, depois outro',
  atos: [
    { trilho: 'Dois paralelos', quando: 'Ao espelhar duas vezes', onde: 'Entre espelhos paralelos', titulo: ['Espelhe duas vezes.', 'Ela só andou.'], tom: 'campo', lugar: paralelos, dura: 9, planos: plano, retrato: .5,
      texto: 'O primeiro espelho inverte o L. O segundo desinverte. No fim, a peça está como começou, só que mais adiante: duas reflexões em eixos paralelos valem uma translação. E o quanto ela anda não depende de onde estava: é sempre o dobro da distância entre os espelhos. Duas reflexões nunca dão uma reflexão.',
      gancho: 'E se os espelhos se cruzarem?', rotulos: [{ t: 'Começo', em: 'a', d: 4, nota: 'A peça original, antes de qualquer espelho.' }, { t: 'Invertida', em: 'b', d: 4, nota: 'Depois do primeiro: virou um L ao contrário.' }, { t: 'De volta', em: 'c', d: 4, nota: 'O segundo desfaz a inversão e deixa só o avanço.' }] },
    { trilho: 'Cruzados', quando: 'Ao cruzar os espelhos', onde: 'Em volta do cruzamento', titulo: ['Espelhe duas vezes.', 'Ela girou.'], tom: 'noite', lugar: cruzados, dura: 9, planos: plano, retrato: .5,
      texto: 'Agora os dois eixos se cruzam. O resultado das duas reflexões é um giro em torno do cruzamento, com o dobro do ângulo entre eles: espelhos a 45°, giro de 90°. É o segredo do caleidoscópio, que repete uma cena entre espelhos inclinados e forma uma estrela de cópias.',
      gancho: 'E quando o padrão cobre tudo?', rotulos: [{ t: 'Começo', em: 'a', d: 4, nota: 'A peça original, ao lado do primeiro espelho.' }, { t: 'Cruzamento', em: 'o', d: 4, nota: 'O centro do giro: é o único ponto que não anda.' }, { t: 'Girada', em: 'c', d: 4, nota: 'Rodou 90 graus no total, sem ficar invertida.' }],
      previsao: { pergunta: 'Dois espelhos se cruzam a 30°. A composição é um giro de…', opcoes: ['30°', '60°'], certa: 1, porque: 'O giro tem sempre o dobro do ângulo entre os eixos.' } },
    { trilho: 'O favo', quando: 'Ao mover o padrão todo', onde: 'Num piso de hexágonos', titulo: ['Desloque ou gire.', 'O favo é o mesmo.'], tom: 'tarde', lugar: favo, dura: 12, planos: plano, retrato: .5,
      texto: 'Um ladrilhamento cobre o plano sem buraco nem sobreposição. O do favo volta a coincidir de vários jeitos: deslocado de uma célula, girado 60° no centro de um hexágono, espelhado. Com todos os jeitos possíveis de repetir, existem exatamente 17 tipos de padrão no plano. Nem um a mais, e isso está provado.',
      gancho: 'E com números?', rotulos: [{ t: 'Centro do giro', em: 'h', d: 4, nota: 'Aqui, a cada 60 graus o padrão se repete.' }, { t: 'Vizinha', em: 'v', d: 4, nota: 'Um passo até ela, e o piso inteiro coincide.' }] },
    { trilho: 'Os sinais', quando: 'Ao trocar o sinal', onde: 'No plano cartesiano', titulo: ['Trocar um sinal', 'é olhar no espelho.'], tom: 'bancada', lugar: sinais, dura: 12, planos: plano, retrato: .5,
      texto: 'No plano, espelhar é trocar sinal. No eixo y, muda o x: (−x, y). No eixo x, muda o y: (x, −y). Troque os dois e dá (−x, −y), a simetria em relação à origem: dois espelhos perpendiculares, meia volta. Na reta y = x, as coordenadas trocam de lugar. O eixo que dá nome ao espelho é o que não muda.',
      gancho: 'E onde isso vira arte?', rotulos: [{ t: 'Original', em: 'a', d: 4, nota: 'Os dois sinais positivos, no primeiro quadrante.' }, { t: 'Espelho em y', em: 'b', d: 4, nota: 'A altura continua a mesma; só o lado mudou.' }, { t: 'Origem', em: 'c', d: 4, nota: 'Os dois sinais trocados: meia volta completa.' }, { t: 'Espelho em x', em: 'd', d: 4, nota: 'O lado continua o mesmo; só a altura mudou.' }],
      previsao: { pergunta: 'O simétrico de (3, −5) em relação ao eixo x é…', opcoes: ['(3, 5)', '(−3, −5)'], certa: 0, porque: 'No eixo x, o x se mantém e o y troca de sinal.' } },
    { trilho: 'A rosácea', quando: 'Ao girar o olhar', onde: 'Diante do vitral', titulo: ['Um setor só.', 'O resto é repetição.'], tom: 'aurora', lugar: vitral, dura: 12, planos: plano, retrato: .5,
      texto: 'O artesão da rosácea desenha um setor e o repete em volta do centro. Com 8 repetições, cada uma ocupa 45°, e a armação coincide consigo a cada passo. As cores dos vidros mudam, então a simetria vale para a armação, não para o vitral pintado. Antes de responder na prova, veja o que está sendo contado.',
      gancho: '', rotulos: [{ t: 'Centro', em: 'c', d: 4, nota: 'Todos os giros da armação acontecem aqui.' }, { t: 'Um setor', em: 'p', d: 4, nota: 'A parte que basta conhecer para montar o todo.' }] },
  ],
  fecho: 'Dois espelhos paralelos deslocam o dobro da distância; cruzados, giram o dobro do ângulo. No plano, espelhar é trocar o sinal da outra coordenada.',
};
