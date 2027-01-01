import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, poligono, varetas } from '../pecasPlana';

const { log2, min, max, PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
type V = Parameters<Lugar>[0];
/** Um salto em arco de x0 a x1, com a seta na chegada. */
const saltos = (v: V, n: number, cor: string, r = .022) => { const L = varetas(v, n * 14, cor, r); return (i: number, a: number, b: number, y: number, h: number, k = 1) => { for (let s = 0; s < 14; s++) { const q = (u: number) => v3(a + (b - a) * (1 - cos(u * PI)) / 2, y + h * sin(u * PI), .1); L(i * 14 + s, q(s / 14), q((s + 1.05) / 14), s / 14 < k ? 1 : 0); } }; };

const pergunta: Lugar = v => {
  const y = -2.7; chao(v, y, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), C = colunas(v, 4, TB, .5), X = [4.2, 5.35, 6.5, 7.65], S = saltos(v, 3, TA), N = placar(v, ['× 2'], .26, TA, 3), N2 = placar(v, ['× 2'], .26, TA, 3), N3 = placar(v, ['× 2'], .26, TA, 3), T = placar(v, ['2 elevado a quê dá 8?', 'a 3: log₂ 8 = 3'], .36, '#ffffff', 11); X.forEach((x, i) => C(i, x, y, .24 * 2 ** i)); letreiros(v, X.map((x, i) => [`${2 ** i}`, x, y + .24 * 2 ** i / 2, .3] as [string, number, number, number]), .24, '#12303a', {}, 2); v.ponto('b', () => v3(X[0], y + .3, .2)); v.ponto('r', () => v3(X[3], y + 1.95, .2)); v.ponto('e', () => v3(X[1] + .55, y + 1.5, .1));
  return t => { po(t); const { i, u } = passos(t, 12, .6, 2), w = i ? 3 : u * 3.6; [N, N2, N3].forEach((M, n) => { const k = min(1, max(0, w - n)), a = X[n], b = X[n + 1], base = y + .24 * 2 ** (n + 1); S(n, a + .1, b - .3, base - .1, .55, k); M(0, v3((a + b) / 2 - .1, base + .68, .1), k > .5 ? 1 : 0); }); T(i, v3(5.9, -2.48, 1.6)); };
};
const regua: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = 1.0, x0 = 4.0, A = v.grupoVazio({ em: [x0, -1.45, 0] }), B = v.grupoVazio({ em: [x0, -.75, .06] }); const tira = (g: ReturnType<V['grupoVazio']>, cor: string) => { const P = poligono(Object.assign(Object.create(v) as V, { malha: (ge, o, p = {}) => v.malha(ge, o, { ...p, pai: g }), muitas: (ge, o, n, f, p = {}) => v.muitas(ge, o, n, f, { ...p, pai: g }) } satisfies Partial<V>), 4, cor, { esp: .1, fio: .016, z: -.05 }); P([[-.25, -.32], [4.25, -.32], [4.25, .32], [-.25, .32]]); };
  tira(A, '#e8d2a0'); tira(B, '#cfe6d8'); const M = varetas(v, 32, '#3a2410', .012), NA = [1, 2, 4, 8, 16].map(n => placar(v, [`${n}`], .2, '#3a2410', 2.4)), NB = [1, 2, 4, 8].map(n => placar(v, [`${n}`], .2, '#14382a', 2.4)), D = varetas(v, 2, TC, .05), R = pontos(v, 1, TC, .09), T = placar(v, ['2 × 4 = 8', 'log 2 + log 4 = log 8', '4 × 4 = 16', 'log 4 + log 4 = log 16'], .36, '#ffffff', 11), Q = [[1, 2], [1, 2], [2, 2], [2, 2]]; let d = 1, f = 2; v.ponto('a', () => v3(x0 + d * e / 2, -1.78, .2)); v.ponto('b', () => v3(x0 + (d + f / 2) * e, -.42, .2)); v.ponto('r', () => v3(x0 + (d + f) * e, -2.3, .2));
  return t => { po(t); const { i, j, k, q } = passos(t, 15, .05, 4, .35); d = mistura(Q[i][0], Q[j][0], k); f = mistura(Q[i][1], Q[j][1], k); B.position.x = x0 + d * e; let m = 0; for (let n = 1; n <= 16; n++) { const a = x0 + log2(n) * e, b = x0 + (d + log2(min(n, 8))) * e, g = [1, 2, 4, 8, 16].includes(n) ? .18 : .1; M(m++, v3(a, -1.13, .08), v3(a, -1.13 - g, .08)); M(m++, v3(b, -1.07, .14), v3(b, -1.07 + g, .14), n <= 8 ? 1 : 0); } NA.forEach((P, n) => P(0, v3(x0 + n * e, -1.55, .1))); NB.forEach((P, n) => P(0, v3(x0 + (d + n) * e, -.66, .16))); D(0, v3(x0, -1.86, .15), v3(x0 + d * e, -1.86, .15)); D(1, v3(x0 + d * e, -.34, .15), v3(x0 + (d + f) * e, -.34, .15)); R(0, v3(x0 + (d + f) * e, -1.1, .2)); T(q, v3(5.9, -2.75, .5)); };
};
const bases: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), x0 = 4.35, e = .6, Y = [-.75, -1.6, -2.45], C = [TB, TC, TD], J = Y.map((_, i) => saltos(v, [6, 3, 2][i], C[i], .026)), L = varetas(v, 3, '#ffffff', .018), P = pontos(v, 21, '#ffffff', .05), N = [2, 4, 8].map((b, i) => placar(v, [`base ${b}`], .23, C[i], 5)), R = ['6', '3', '2'].map((b, i) => placar(v, [b], .34, C[i], 2)), T = placar(v, ['64 = 2⁶ = 4³ = 8²'], .36, '#ffffff', 11); let m = 0; Y.forEach((y, i) => { L(i, v3(x0, y, .02), v3(x0 + 6 * e, y, .02)); for (let k = 0; k <= 6; k++) P(m++, v3(x0 + k * e, y, .04)); N[i](0, v3(x0 - .62, y, .05)); R[i](0, v3(x0 + 6 * e + .3, y, .05)); }); v.ponto('a', () => v3(x0 + .5 * e, Y[0] + .3, .1)); v.ponto('b', () => v3(x0 + e, Y[1] + .4, .1)); v.ponto('c', () => v3(x0 + 1.5 * e, Y[2] + .45, .1));
  return t => { po(t); const { u, i } = passos(t, 12, .7, 2), w = i ? 1 : u; [1, 2, 3].forEach((q, n) => { const M = 6 / q; for (let s = 0; s < M; s++) J[n](s, x0 + s * q * e, x0 + (s + 1) * q * e, Y[n] + .04, [.28, .38, .44][n], min(1, max(0, w * 7 / q - s))); }); T(0, v3(5.9, -3.12, .5)); };
};
const acidez: Lugar = v => {
  const y = -2.6; chao(v, y, '#2f4a3a', '#1c3024'); const po = poeira(v, 70, '#dcffe8', .016), x = (p: number) => 3.95 + (p - 1) * .6, L = varetas(v, 9, '#ffffff', .016); letreiros(v, Array.from({ length: 8 }, (_, i) => [`${i + 1}`, x(i + 1), y + .16, .62] as [string, number, number, number]), .24, '#ffffff', {}, 2); for (let i = 0; i < 8; i++) L(i, v3(x(i + 1), y + .34, .6), v3(x(i + 1), y + .46, .6)); L(8, v3(x(1), y + .4, .6), v3(x(8), y + .4, .6)); const g = ([['limao', 2, .75], ['banana', 5, .95], ['ovo-inteiro', 8, .5]] as const).map(([n, p, d]) => { const q = v.grupoVazio({ em: [x(p), 0, -.1] }); criatura(v, n, d, { pai: q }, { contorno: .4, lustro: .7 }); encosta(q, y + .42); return q; }), S = saltos(v, 3, TA), T = placar(v, ['3 pontos no pH', '10 × 10 × 10 = 1 000 vezes'], .33, '#ffffff', 13); v.ponto('l', () => v3(x(2), y + 1.0, 0)); v.ponto('b', () => v3(x(5), y + 1.1, 0)); v.ponto('o', () => v3(x(8), y + 1.05, 0));
  return t => { po(t); g.forEach((q, i) => { q.rotation.y = .4 * sin(t * .5 + i); }); const { i, u } = passos(t, 11, .6, 2), w = i ? 3 : u * 4; [2, 3, 4].forEach((p, n) => S(n, x(p), x(p + 1), y + .5, .4, min(1, max(0, w - n)))); T(i, v3(5.9, -2.39, 1.6)); };
};
const soma: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), x0 = 3.95, e = .6, B = (y: number, a: number, b: number, cor: string) => poligono(v, 4, cor, { esp: .12, fio: .018, z: -.04 })([[x0 + a * e, y - .24], [x0 + b * e, y - .24], [x0 + b * e, y + .24], [x0 + a * e, y + .24]]); B(-.75, 0, 3, TB); B(-.75, 3, 6, TC); B(-2.0, 0, 4, TD); const L = varetas(v, 7, '#ffffff', .012); for (let i = 0; i <= 6; i++) L(i, v3(x0 + i * e, -2.34, -.1), v3(x0 + i * e, -.38, -.1)); letreiros(v, [['log₂ 8', x0 + 1.5 * e, -.75, .1], ['log₂ 8', x0 + 4.5 * e, -.75, .1], ['log₂ (8 + 8)', x0 + 2 * e, -2.0, .1]], .26, '#1c2430', {}, 7); const T = placar(v, ['somar logs: 3 + 3 = 6, log₂ 64', 'log da soma: log₂ 16 = 4'], .33, '#ffffff', 14); v.ponto('a', () => v3(x0 + 6 * e, -.5, .1)); v.ponto('b', () => v3(x0 + 4 * e, -1.76, .1));
  return t => { po(t); T(passos(t, 11, .6, 2).i, v3(5.9, -3.0, .55)); };
};

export const logaritmos: Mergulho = {
  id: 'summary-matematica-introducao-aos-logaritmos', materia: 'matematica', orgaos: ['limao', 'banana', 'ovo-inteiro'], nome: 'Qual é o expoente?',
  atos: [
    { trilho: 'A pergunta', quando: 'Ao contar as dobras', onde: 'De 1 até 8', titulo: ['Quantas vezes', 'foi preciso dobrar?'], tom: 'ceu', lugar: pergunta, dura: 12, planos: plano, retrato: .5,
      texto: 'De 1 até 8, dobrando: 2, 4, 8. Três vezes. Logaritmo é essa resposta. log₂ 8 = 3, porque 2³ = 8. Sempre que vir um log, leia como pergunta: a base elevada a quanto dá este número? log₁₀ 1 000 = 3. log de 1 é sempre zero, porque qualquer base elevada a zero dá 1.',
      gancho: 'Para que alguém inventou isso?', rotulos: [{ t: 'Começa em 1', em: 'b', d: 4, nota: 'Nenhuma dobra ainda: o logaritmo de 1 é zero.' }, { t: 'Três passos', em: 'e', d: 4, nota: 'O logaritmo conta os passos, e não o tamanho.' }, { t: 'Chega a 8', em: 'r', d: 4, nota: 'O logaritmando: o número que se quer alcançar.' }],
      previsao: { pergunta: 'log₃ 81 é…', opcoes: ['4', '27'], certa: 0, porque: '3 · 3 · 3 · 3 = 81: quatro fatores. 27 seria 81/3.' } },
    { trilho: 'A régua', quando: 'Antes da calculadora', onde: 'Na mesa do engenheiro', titulo: ['Somou comprimentos,', 'multiplicou números.'], tom: 'bancada', lugar: regua, dura: 15, planos: plano, retrato: .5,
      texto: 'Por séculos se multiplicou com uma régua assim. Cada número fica na posição do seu logaritmo. Ponha o 1 da de cima sobre o 2 da de baixo: o 4 de cima aponta o 8. Somou os comprimentos, multiplicou os números. log(a · b) = log a + log b. Na divisão, subtrai. Na potência, o expoente desce multiplicando.',
      gancho: 'E se a base for outra?', rotulos: [{ t: 'Primeiro', em: 'a', d: 4, nota: 'O comprimento até o primeiro número: seu logaritmo.' }, { t: 'Segundo', em: 'b', d: 4, nota: 'Começa onde o primeiro parou: é aqui que se soma.' }, { t: 'Produto', em: 'r', d: 4, nota: 'Leia na régua de baixo o resultado da multiplicação.' }] },
    { trilho: 'As bases', quando: 'Ao ir de 1 a 64', onde: 'Com três passadas', titulo: ['Passo maior,', 'menos passos.'], tom: 'noite', lugar: bases, dura: 12, planos: plano, retrato: .5,
      texto: 'De 1 a 64: dobrando, 6 passos; de 4 em 4 vezes, 3; de 8 em 8 vezes, 2. Um passo de base 8 vale três de base 2, então log₈ 64 = 6/3. É a mudança de base: log de b na base a é log b dividido por log a, na base que você quiser. Embaixo vai sempre a base antiga.',
      gancho: 'Onde a base 10 aparece?', rotulos: [{ t: 'Vezes 2', em: 'a', d: 4, nota: 'A passada mais curta: precisa de seis para chegar.' }, { t: 'Vezes 4', em: 'b', d: 4, nota: 'Cada salto vale dois saltos da linha de cima.' }, { t: 'Vezes 8', em: 'c', d: 4, nota: 'Cada salto vale três saltos da primeira linha.' }] },
    { trilho: 'O pH', quando: 'Ao medir a acidez', onde: 'Na cozinha', titulo: ['Três pontos.', 'Mil vezes.'], tom: 'campo', lugar: acidez, dura: 12, planos: plano, retrato: .5,
      texto: 'O pH é um logaritmo de base 10 com o sinal trocado. Cada ponto a menos quer dizer dez vezes mais ácido. Limão, perto de 2; banana, perto de 5: são 3 pontos, ou mil vezes. A escala encolhe números enormes para caberem na mão. Terremotos e decibéis usam o mesmo truque.',
      gancho: 'E qual é o erro clássico?', rotulos: [{ t: 'Limão: 2', em: 'l', d: 4, nota: 'pH baixo: muitos íons de hidrogênio na água.' }, { t: 'Banana: 5', em: 'b', d: 4, nota: 'Ácida também, mas cerca de mil vezes menos.' }, { t: 'Clara de ovo: 8', em: 'o', d: 4, nota: 'Acima de 7: levemente básica, já do outro lado.' }],
      previsao: { pergunta: 'De pH 4 para pH 6, a acidez fica…', opcoes: ['100 vezes menor', '20 vezes menor'], certa: 0, porque: 'São dois pontos: 10 × 10 = 100.' } },
    { trilho: 'A soma', quando: 'Na hora da pressa', onde: 'Dentro do parêntese', titulo: ['Log da soma', 'não é soma de logs.'], tom: 'aurora', lugar: soma, dura: 11, planos: plano, retrato: .5,
      texto: 'log₂ 8 + log₂ 8 = 3 + 3 = 6, que é log₂ 64: a soma de logs junta um produto. Já log₂ (8 + 8) = log₂ 16 = 4. Não existe atalho para o log de uma soma: some antes, depois tire o log. E lembre: só há log de número positivo, com base positiva e diferente de 1.',
      gancho: '', rotulos: [{ t: 'Chega a 6', em: 'a', d: 4, nota: 'Dois logs somados: o mesmo que o log de 8 × 8.' }, { t: 'Chega a 4', em: 'b', d: 4, nota: 'A conta do parêntese é feita antes do logaritmo.' }] },
  ],
  fecho: 'Log é expoente: a base elevada a quanto dá o número? Produto vira soma, divisão vira subtração, potência vira multiplicação. Soma não vira nada.',
};
