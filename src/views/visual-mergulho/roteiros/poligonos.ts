import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { trecho } from '../pecasGas';
import { fase } from '../pecasCarga';
import { TA, TB, TC, TD, canto, meio, no3, poligono, polar, regular, rumo, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, floor, min, max } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180, K = [TA, TB, TC, TD, '#c8b0ff', '#ffb08a'];

const fatias: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), F = [0, 1, 2, 3].map(i => poligono(v, 3, K[i], { opaco: .55 })), T = placar(v, ['4 lados: 2 × 180° = 360°', '5 lados: 3 × 180° = 540°', '6 lados: 4 × 180° = 720°'], .28, '#ffffff', 14), c: P2 = [5.9, -1.2]; v.ponto('v', () => no3(polar(c, 1.15, PI / 2))); v.ponto('f', () => no3(polar(c, .75, -PI / 2.6)));
  return t => { po(t); const u = fase(t, 12, .7) * 3, i = floor(u) % 3, n = 4 + i, k = trecho(u % 1, .05, .3) * (1 - trecho(u % 1, .85, 1)), L = regular(c, 1.15, n); F.forEach((f, j) => { const on = j < n - 2, a = L[0], b = L[min(j + 1, n - 2)], d = L[min(j + 2, n - 1)], g = meio(meio(a, b), d, 1 / 3), q: P2 = [(g[0] - c[0]) * .22 * k, (g[1] - c[1]) * .22 * k]; f([a, b, d].map(p => [p[0] + q[0], p[1] + q[1]] as P2), on); }); T(i, v3(5.9, -2.75, .2)); };
};
const volta: Lugar = v => {
  chao(v, -3.0, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), F = poligono(v, 5, '#e8fff0', { opaco: .18 }), R = varetas(v, 5, '#ffffff', .014), S = K.slice(0, 5).map(k => setor(v, k)), Q: P2[] = [[4.5, -2.2], [6.5, -2.45], [7.5, -1.2], [6.1, -.1], [4.5, -.65]], c: P2 = [5.9, -1.35], T = placar(v, ['somam 360°'], .3, '#ffffff', 8); v.ponto('a', () => no3(Q[1])); v.ponto('b', () => no3(Q[3])); let d = 0;
  return t => { po(t); const u = fase(t, 10, .15), k = trecho(u, .3, .62) - trecho(u, .93, 1), L = Q.map(p => meio(p, c, k)); F(L, k < .94); d = 0; Q.forEach((p, i) => { const e = rumo(Q[(i + 4) % 5], p), s = rumo(p, Q[(i + 1) % 5]); let g = s - e; while (g < 0) g += 2 * PI; S[i](L[i], .5 + .35 * k, e, e + g); R(i, no3(L[i], .03), no3(polar(L[i], .85 * (1 - k * .9), e), .03), k < .94 ? 1 : 0); d += g; }); T(0, v3(5.9, -2.85, .2), k > .9 ? 1 : 0); };
};
const regulares: Lugar = v => {
  chao(v, -3.0, '#3a3a5a', '#24243e'); const po = poeira(v, 90, '#e4e0ff', .016), C: P2[] = [[4.5, -.65], [6.1, -.65], [7.7, -.95], [4.5, -2.15], [6.1, -2.15], [7.7, -2.35]], N = [3, 4, 5, 6, 8, 12], A = ['60°', '90°', '108°', '120°', '135°', '150°'], F = N.map((n, i) => poligono(v, n, K[i], { opaco: .42, fio: .016 })), S = N.map((_, i) => setor(v, K[i])), T = A.map(a => placar(v, [a], .22, '#ffffff', 3)); v.ponto('t', () => no3(polar(C[0], .62, PI / 2))); v.ponto('q', () => no3(polar(C[2], .62, PI / 2))); v.ponto('d', () => no3(polar(C[5], .6, PI / 2)));
  return t => { po(t); N.forEach((n, i) => { const L = regular(C[i], .6, n, PI / 2 + (n === 4 || n === 8 ? PI / n : 0) + .06 * sin(t * .6 + i)); F[i](L); canto(S[i], L, n === 3 ? 1 : floor(n / 2) + 1, .26); T[i](0, v3(C[i][0], C[i][1], .2)); }); };
};
const encaixe: Lugar = v => {
  chao(v, -3.0, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), H = [0, 1, 2].map(i => poligono(v, 6, K[i], { opaco: .5, fio: .018 })), F = [0, 1, 2].map(i => poligono(v, 5, K[i], { opaco: .5, fio: .018 })), S = setor(v, '#ff6a6a'), g = v.grupoVazio({ em: [8.0, 0, .2] }); criatura(v, 'futebol', .85, { pai: g }, { contorno: .4, relevo: .02, lustro: .8 }); encosta(g, -2.9); const a: P2 = [4.65, -1.15], b: P2 = [6.95, -1.15], l = .6, T = placar(v, ['3 × 120° = 360°'], .22, '#ffffff', 9), U = placar(v, ['3 × 108° = 324°'], .22, '#ffffff', 9); v.ponto('h', () => no3([a[0], a[1] + .85])); v.ponto('g', () => no3(polar(b, .5, -18 * G))); v.ponto('b', () => v3(8.0, -2.05, .2));
  const faz = (c: P2, n: number, i: number, q: number) => { const A = (n - 2) * PI / n, r = l / (2 * sin(PI / n)), e = 90 * G - A / 2 + i * A * 1 + 0, m = e + A / 2; return regular(polar(c, r + q, m), r, n, m + PI); };
  return t => { po(t); const q = .35 * max(0, sin(t * .6 - 1.4)) ** 3; H.forEach((h, i) => h(faz(a, 6, i, q))); F.forEach((h, i) => h(faz(b, 5, i, q))); const A = 108 * G, e = 90 * G - A / 2 + 3 * A; S(b, .55, e, e + 36 * G * (q < .02 ? 1 : 0)); g.rotation.y = t * .3; T(0, v3(a[0], -2.6, .3)); U(0, v3(6.75, -2.6, .3)); };
};
const diagonais: Lugar = v => {
  chao(v, -3.0, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.9, -1.15], L = regular(c, 1.25, 6), F = poligono(v, 6, '#9ad8ff', { opaco: .2, fio: .026 }), R = varetas(v, 9, TA, .022), D: [number, number, number][] = []; for (let i = 0; i < 6; i++) for (let j = i + 2; j < 6; j++) if (!(i === 0 && j === 5)) D.push([i, j, i]); const T = placar(v, ['de um vértice: 3', 'no total: 9'], .28, '#ffffff', 10); v.ponto('v', () => no3(L[0])); v.ponto('n', () => no3(L[1])); v.ponto('d', () => no3(meio(L[0], L[3], .62)));
  return t => { po(t); F(L); const u = fase(t, 10, .6); D.forEach(([a, b, o], i) => { const k = trecho(u, .05 + o * .14 + (i % 3) * .03, .15 + o * .14 + (i % 3) * .03) * (1 - trecho(u, .94, 1)); R(i, no3(L[a]), no3(meio(L[a], L[b], k)), k > .01 ? 1 : 0); }); T(u < .2 ? 0 : 1, v3(5.9, -2.75, .2)); };
};

export const poligonos: Mergulho = {
  id: 'summary-matematica-angulos-em-poligonos', materia: 'matematica', orgaos: ['futebol'], nome: 'Quantos triângulos cabem',
  atos: [
    { trilho: 'Em fatias', quando: 'Ao cortar por um vértice', onde: 'Num polígono convexo', titulo: ['Conte triângulos.', 'Multiplique por 180.'], tom: 'bancada', lugar: fatias, dura: 12, planos: plano, retrato: .5,
      texto: 'De um vértice saem cortes que partem o polígono em triângulos. Quatro lados dão dois; cinco dão três; seis dão quatro: sempre dois a menos que o número de lados. Cada um leva 180°. Daí a fórmula: S = (n − 2)·180°. O pentágono soma 540° mesmo torto. Subtrair 1 em vez de 2 é o erro clássico.',
      gancho: 'E os ângulos de fora?', rotulos: [{ t: 'Um vértice só', em: 'v', d: 4, nota: 'Todos os cortes partem daqui, sem se cruzar.' }, { t: 'Triângulo', em: 'f', d: 4, nota: 'Cada fatia contribui com os seus 180 graus.' }] },
    { trilho: 'A volta', quando: 'Ao andar pela borda', onde: 'Em torno da figura', titulo: ['Cinco viradas.', 'Uma volta inteira.'], tom: 'campo', lugar: volta, dura: 10, planos: plano, retrato: .5,
      texto: 'Caminhe pela borda. Em cada canto você vira um pouco: é o ângulo externo. Ao voltar ao ponto de partida, deu uma volta completa. Por isso os externos de qualquer polígono convexo somam 360°, com três lados ou com trinta. Encolha a figura até um ponto, e eles fecham um círculo na sua frente.',
      gancho: 'E se todos forem iguais?', rotulos: [{ t: 'Uma virada', em: 'a', d: 4, nota: 'Externo: o quanto se muda de rumo neste canto.' }, { t: 'Outra virada', em: 'b', d: 4, nota: 'Canto mais fechado por dentro, virada maior por fora.' }],
      previsao: { pergunta: 'Cada ângulo externo de um polígono regular mede 24°. Quantos lados?', opcoes: ['15', '24'], certa: 0, porque: '360° ÷ 24° = 15. O caminho pelo externo evita a equação do interno.' } },
    { trilho: 'Os regulares', quando: 'Com lados iguais', onde: 'De três a doze', titulo: ['Mais lados,', 'cantos mais abertos.'], tom: 'noite', lugar: regulares, dura: 8, planos: plano, retrato: .5,
      texto: 'No polígono regular a soma se divide por igual. O externo é 360°/n, e o interno é o que falta para 180°. Triângulo, 60°; quadrado, 90°; pentágono, 108°; hexágono, 120°; octógono, 135°; dodecágono, 150°. O interno cresce e nunca chega a 180°: se chegasse, não haveria canto, e sim um círculo.',
      gancho: 'Quais deles cobrem um piso?', rotulos: [{ t: 'Triângulo', em: 't', d: 4, nota: 'O canto mais fechado de todos os regulares.' }, { t: 'Pentágono', em: 'q', d: 4, nota: 'Externo de 72 graus, interno de 108 graus.' }, { t: 'Dodecágono', em: 'd', d: 4, nota: 'Com 12 lados, já se confunde com um círculo.' }] },
    { trilho: 'O encaixe', quando: 'Ao juntar três cantos', onde: 'Em volta de um ponto', titulo: ['O favo fecha.', 'A bola dobra.'], tom: 'aurora', lugar: encaixe, dura: 10, planos: plano, retrato: .5,
      texto: 'Para cobrir o chão, os cantos em volta de um ponto precisam somar 360°. Três hexágonos somam, e por isso o favo da abelha não deixa buraco. Três pentágonos dão 324°: sobra um vão de 36°. Feche esse vão à força, e a superfície se curva. É assim que pentágonos e hexágonos viram uma bola.',
      gancho: 'E o que se liga por dentro?', rotulos: [{ t: 'Hexágonos', em: 'h', d: 4, nota: 'Três vezes 120 graus: o chão fecha sem sobra.' }, { t: 'O vão', em: 'g', d: 4, nota: 'Faltam 36 graus para completar a volta toda.' }, { t: 'Bola', em: 'b', d: 4, nota: 'São 12 pentágonos e 20 hexágonos costurados.' }],
      previsao: { pergunta: 'Que regulares, sozinhos, cobrem o plano?', opcoes: ['triângulo, quadrado e hexágono', 'todos até o octógono'], certa: 0, porque: 'O ângulo interno precisa dividir 360°: só 60°, 90° e 120° conseguem.' } },
    { trilho: 'As diagonais', quando: 'Ao ligar os vértices', onde: 'Dentro do hexágono', titulo: ['Cada um liga três.', 'Conte uma vez só.'], tom: 'ceu', lugar: diagonais, dura: 10, planos: plano, retrato: .5,
      texto: 'De cada vértice saem n − 3 diagonais: ele não se liga a si mesmo nem aos dois vizinhos. No hexágono são 3 por vértice, e 6 × 3 dá 18. Mas cada diagonal tem duas pontas e foi contada duas vezes. Daí D = n(n − 3)/2, que dá 9. O triângulo não tem nenhuma, e a fórmula confirma.',
      gancho: '', rotulos: [{ t: 'Vértice', em: 'v', d: 4, nota: 'Alcança três outros por dentro da figura.' }, { t: 'Vizinho', em: 'n', d: 4, nota: 'A ligação com ele já é um lado, não diagonal.' }, { t: 'Diagonal', em: 'd', d: 4, nota: 'Passa pelo centro: o hexágono tem três assim.' }] },
  ],
  fecho: 'Os internos somam (n − 2)·180° e os externos, sempre 360°. No regular, o externo é 360°/n. Diagonais: n(n − 3)/2, cada uma contada uma vez.',
};
