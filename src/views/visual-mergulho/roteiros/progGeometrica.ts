import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, poligono, varetas, type P2 } from '../pecasPlana';

const { min, abs, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const quique: Lugar = v => {
  const y = -2.7, H = 2.5, x0 = 4.0, D = [.35, .95, .7, .5, .36, .26]; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), g = v.grupoVazio({}); criatura(v, 'basquete', .42, { pai: g }, { contorno: .4, lustro: .8, relevo: .03 }); const f = (s: number): P2 => { let x = x0, h = H, r = s; for (let n = 0; n < 6; n++) { const w = D[n]; if (r <= 1 || n === 5) { const u = min(1, r); return n === 0 ? [x + w * u, y + .2 + H * (1 - u * u)] : [x + w * u, y + .2 + 4 * h * u * (1 - u)]; } x += w; h *= .5; r -= 1; } return [x, y]; }, R = varetas(v, 120, '#ffffff', .014), M = varetas(v, 4, TA, .025); for (let i = 0; i < 120; i += 2) R(i, v3(...f(i / 20), .02), v3(...f((i + 1) / 20), .02)); let x = x0 + D[0]; const X = [x0, 0, 0, 0]; for (let n = 1; n < 4; n++) { X[n] = x + D[n] / 2; x += D[n]; } X.forEach((a, n) => M(n, v3(a, y, 0), v3(a, y + .2 + H * .5 ** n, 0))); letreiros(v, [['160', X[0] + .38, y + 1.9, .1], ['80', X[1], y + 1.6, .1], ['40', X[2], y + .95, .1], ['20', X[3], y + .66, .1]], .25, '#ffffff', {}, 3); const T = placar(v, ['cada quique: metade', 'q = 80/160 = 1/2', '160, 80, 40, 20, 10…'], .34, '#ffffff', 11); v.ponto('b', () => g.position.clone()); v.ponto('h', () => v3(X[1], y + .75, .05));
  return t => { po(t); const s = ((t / 7 + .3) % 1) * 6, p = f(s); g.position.set(p[0], p[1] + .02, .1); g.rotation.z = -t * 3; T(passos(t, 12, .9, 3).i, v3(5.8, -2.49, 1.6)); };
};
const galhos: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), L = varetas(v, 39, '#ffffff', .018), P = [1, 3, 9, 27].map((n, i) => pontos(v, n, [TA, TB, TC, TD][i], [.16, .13, .1, .07][i])), Y = [.1, -.75, -1.6, -2.45], w = 3.9, x = (k: number, i: number) => 5.75 - w / 2 + w * (i + .5) / 3 ** k, T = placar(v, ['1', '1 × 3 = 3', '1 × 3 × 3 = 9', '3³ = 27: três saltos'], .36, '#ffffff', 10); let q = 3; v.ponto('a', () => v3(x(0, 0), Y[0], .05)); v.ponto('b', () => v3(x(1, 2), Y[1], .05)); v.ponto('d', () => v3(x(3, 24), Y[3], .05));
  return t => { po(t); const { i, u } = passos(t, 12, .15, 4); q = i; let m = 0; for (let k = 0; k < 4; k++) for (let n = 0; n < 3 ** k; n++) { const on = k < q || (k === q && u > .1) ? 1 : 0, c = v3(x(k, n), Y[k], .05); P[k](n, c, on); if (k > 0) L(m++, v3(x(k - 1, floor(n / 3)), Y[k - 1], 0), v3(x(k, n), Y[k], 0), on); } T(q, v3(5.75, -3.05, .55)); };
};
const metades: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), W = 2.5, K = [TA, TB, TC, TD, '#ffb37a', '#c7b0ff', '#8fe0d0', '#f4f0a0'], F = poligono(v, 4, '#ffffff', { opaco: .08, fio: .03, z: -.14 }), x0 = 4.55, y0 = -2.6, R: [number, number, number, number][] = []; F(ret(x0, y0, W, W)); let [x, y, w, h] = [x0, y0, W, W]; for (let n = 0; n < 8; n++) { if (n % 2 === 0) { R.push([x, y, w / 2, h]); x += w / 2; w /= 2; } else { R.push([x, y, w, h / 2]); y += h / 2; h /= 2; } } const P = R.map((_, n) => poligono(v, 4, K[n], { opaco: .92, fio: .014 })), T = placar(v, ['1/2', '1/2 + 1/4', '1/2 + 1/4 + 1/8', 'somando sem parar: 1'], .36, '#ffffff', 10); letreiros(v, [['1/2', R[0][0] + R[0][2] / 2, R[0][1] + R[0][3] / 2, .12], ['1/4', R[1][0] + R[1][2] / 2, R[1][1] + R[1][3] / 2, .12]], .28, '#1c2430', {}, 3); v.ponto('m', () => v3(x0 + .3, y0 + W - .2, .1)); v.ponto('f', () => v3(x0 + W - .12, y0 + W - .1, .1));
  return t => { po(t); const { i } = passos(t, 12, .15, 4); P.forEach((p, n) => p(ret(...R[n]), i === 3 || n <= i)); T(i, v3(5.8, -3.1, .55)); };
};
const truque: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .245, x0 = 3.95, V = [1, 2, 4, 8], K = [TA, TB, TC, TD], Y = [-.75, -1.75], A = V.map((_, i) => poligono(v, 4, K[i], { opaco: .9 })), B = V.map((_, i) => poligono(v, 4, [TB, TC, TD, '#ffb37a'][i], { opaco: .9 })), T = placar(v, ['S = 1 + 2 + 4 + 8', '2S = 2 + 4 + 8 + 16', '2S − S = 16 − 1 = 15'], .36, '#ffffff', 11); let a = 0; const pos = V.map(n => { const q = a; a += n; return q; }); letreiros(v, V.flatMap((n, i) => [[`${n}`, x0 + (pos[i] + n / 2) * e, Y[0] + .2, .1]] as [string, number, number, number][]), .25, '#1c2430', {}, 3); letreiros(v, [['S', x0 - .3, Y[0] + .2, .1], ['2S', x0 - .3, Y[1] + .2, .1]], .3, '#ffffff', {}, 3); v.ponto('u', () => v3(x0 + .5 * e, Y[0] + .4, .1)); v.ponto('m', () => v3(x0 + 5 * e, Y[1] + .4, .1)); v.ponto('z', () => v3(x0 + 15.5 * e, Y[1] + .4, .1));
  return t => { po(t); const { i, k } = passos(t, 13, .2, 3, .35), s = i === 2 ? 1 : i === 1 ? k : 0; V.forEach((n, q) => { A[q](ret(x0 + pos[q] * e + .01, Y[0], n * e - .02, .42)); const m = 2 * n, c = n * 2 - 1, w = q === 3 ? 16 : m, livre = x0 + c * e; B[q](ret(livre + .01, Y[1], min(w, 15.9 - c) * e - .02, .42), i > 0 || s > 0); }); T(i, v3(5.8, -2.85, .55)); };
};
const alterna: Lugar = v => {
  const y = -1.35; chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), L = varetas(v, 1, '#ffffff', .018), C = colunas(v, 6, TB, .34), D = colunas(v, 6, TC, .34), X = (n: number) => 4.3 + n * .6, Q = [[-.5, 1.3], [-1.4, .24]], T = placar(v, ['q = −1/2: troca de sinal e some', 'q = −1,4: troca de sinal e cresce'], .32, '#ffffff', 13); L(0, v3(3.8, y, .1), v3(7.8, y, .1)); let q: number[] = Q[0]; v.ponto('a', () => v3(X(0), y + q[1], .1)); v.ponto('z', () => v3(X(5), y + .15, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 2); q = Q[i]; for (let n = 0; n < 6; n++) { const h = q[1] * q[0] ** n; C(n, X(n), y, h > 0 ? h : 0); D(n, X(n), y - abs(h), h < 0 ? -h : 0); } T(i, v3(5.8, -3.08, .55)); };
};

export const progGeometrica: Mergulho = {
  id: 'summary-matematica-progressao-geometrica', materia: 'matematica', orgaos: ['basquete'], nome: 'Sempre a mesma proporção',
  atos: [
    { trilho: 'O quique', quando: 'A cada batida', onde: 'Na quadra', titulo: ['Não perde 80.', 'Perde metade.'], tom: 'bancada', lugar: quique, dura: 12, planos: plano, retrato: .5,
      texto: 'A bola cai de 160 cm e volta a 80, depois 40, 20, 10. A queda muda: 80, 40, 20. O que não muda é a divisão: cada altura é metade da anterior. Essa é uma progressão geométrica, e a razão é q = 1/2. Ache q dividindo um termo pelo anterior. Entre 0 e 1, a PG encolhe sem nunca chegar a zero.',
      gancho: 'E quando multiplica por 3?', rotulos: [{ t: 'A bola', em: 'b', d: 4, nota: 'Guarda a mesma fração da altura em cada batida.' }, { t: '80 cm', em: 'h', d: 4, nota: 'Metade de 160: o segundo termo da sequência.' }],
      previsao: { pergunta: 'Na PG 54, 18, 6… a razão é…', opcoes: ['3', '1/3'], certa: 1, porque: '18/54 = 1/3: segundo dividido pelo primeiro.' } },
    { trilho: 'Os saltos', quando: 'Ao ramificar', onde: 'Galho por galho', titulo: ['Quarto andar,', 'três vezes o três.'], tom: 'campo', lugar: galhos, dura: 12, planos: plano, retrato: .5,
      texto: 'Um galho vira 3, cada um vira 3, e de novo. 1, 3, 9, 27. No quarto nível você multiplicou por 3 três vezes, não quatro. Como na PA, o primeiro termo já está pronto: aₙ = a₁ × qⁿ⁻¹. Na PA a razão se repete somando e vira (n − 1)r. Na PG se repete multiplicando e vira expoente.',
      gancho: 'E somar infinitos termos?', rotulos: [{ t: 'a₁ = 1', em: 'a', d: 4, nota: 'O ponto de partida: nenhum salto foi dado ainda.' }, { t: 'a₂ = 3', em: 'b', d: 4, nota: 'Depois de um salto: uma multiplicação por 3.' }, { t: 'a₄ = 27', em: 'd', d: 4, nota: 'Três saltos abaixo: 3 elevado à terceira.' }] },
    { trilho: 'O infinito', quando: 'Ao somar sem parar', onde: 'Dentro do quadrado', titulo: ['Infinitos pedaços.', 'Um quadrado só.'], tom: 'ceu', lugar: metades, dura: 12, planos: plano, retrato: .5,
      texto: 'Pinte metade do quadrado. Depois metade do que sobrou. E de novo, para sempre. 1/2 + 1/4 + 1/8… Nunca passa do quadrado, e a sobra fica tão pequena quanto você quiser. A soma é 1. A fórmula é S = a₁/(1 − q), e só vale se q estiver entre −1 e 1. Com q = 2, ela devolve um número sem sentido.',
      gancho: 'E uma soma que acaba?', rotulos: [{ t: 'Metade', em: 'm', d: 4, nota: 'O primeiro termo: 1/2 da área do quadrado inteiro.' }, { t: 'A sobra', em: 'f', d: 4, nota: 'Sempre igual ao último pedaço que foi pintado.' }],
      previsao: { pergunta: '9 + 3 + 1 + 1/3 + … soma…', opcoes: ['13,5', 'infinito'], certa: 0, porque: '9/(1 − 1/3) = 9 × 3/2 = 13,5.' } },
    { trilho: 'O truque', quando: 'Ao multiplicar por 2', onde: 'Em duas faixas', titulo: ['Quase tudo', 'se cancela.'], tom: 'tarde', lugar: truque, dura: 13, planos: plano, retrato: .5,
      texto: 'S = 1 + 2 + 4 + 8. Multiplique tudo por 2: 2S = 2 + 4 + 8 + 16. As duas somas têm o 2, o 4 e o 8. Subtraia: sobram só as pontas. S = 16 − 1 = 15. Com letras, é S = a₁(qⁿ − 1)/(q − 1). Aqui o expoente é n, e não n − 1, porque o 16 é o termo que viria depois do último.',
      gancho: 'E com razão negativa?', rotulos: [{ t: 'Sobra o 1', em: 'u', d: 4, nota: 'Só existe em S: não há par para ele embaixo.' }, { t: 'Cancelam', em: 'm', d: 4, nota: 'O 2, o 4 e o 8 aparecem iguais nas duas linhas.' }, { t: 'Sobra o 16', em: 'z', d: 4, nota: 'Só existe em 2S: é o termo seguinte ao último.' }] },
    { trilho: 'O sinal', quando: 'Com q negativo', onde: 'Em cima e embaixo', titulo: ['Ora em cima,', 'ora embaixo.'], tom: 'aurora', lugar: alterna, dura: 12, planos: plano, retrato: .5,
      texto: 'Se a razão é negativa, o sinal alterna. 8, −4, 2, −1: q = −1/2, e os termos somem. 1, −2, 4, −8: q = −2, e crescem de tamanho. Não é crescente nem decrescente: é alternada. Lembre dos parênteses: (−2)⁴ = 16. E para três termos seguidos, o do meio ao quadrado é o produto dos vizinhos.',
      gancho: '', rotulos: [{ t: 'Positivo', em: 'a', d: 4, nota: 'Posições ímpares: o sinal do primeiro termo volta.' }, { t: 'O tamanho', em: 'z', d: 4, nota: 'Decide-se pelo módulo de q: menor que 1, encolhe.' }] },
  ],
  fecho: 'Divida para achar q. O expoente do termo é n − 1, o da soma é n, e a soma infinita só existe quando o módulo de q é menor que 1.',
};
