import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { colunas, grafico } from '../pecasFuncao';
import { TA, TB, TC, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sin, PI } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const receita: Lugar = v => {
  const y = -2.55; chao(v, y - .2, '#5a4433', '#3a2a1e'); const po = poeira(v, 80, '#ffe8c8', .016), P = [4, 6, 8, 10, 12, 14, 16], R = (p: number) => p * (200 - 10 * p), C = colunas(v, 7, TB, .4), D = colunas(v, 1, TA, .42), e = 2.5 / 1000, X = (i: number) => 4.05 + i * .58; P.forEach((p, i) => C(i, X(i), y, R(p) * e)); letreiros(v, P.map((p, i) => [`${p}`, X(i), y + .08, .25] as [string, number, number, number]), .2, '#0e2a36', {}, 2); const g = v.grupoVazio({}); criatura(v, 'pizza', .5, { pai: g, gira: [PI / 2, 0, 0] }, { contorno: .4, lustro: .4 }); const T = placar(v, ['R$ 4: vende 160, entra 640', 'R$ 10: vende 100, entra 1000', 'R$ 16: vende 40, entra 640'], .31, '#ffffff', 13), Q = [0, 3, 6]; v.ponto('a', () => v3(X(0), y + R(4) * e, .2)); v.ponto('m', () => v3(X(3), y + R(10) * e, .2)); v.ponto('b', () => v3(X(6), y + R(16) * e, .2));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .6, 3, .35), m = mistura(Q[i], Q[j], k); D(0, X(Math.round(m)), y, R(P[Math.round(m)]) * e + .02); g.position.set(X(m), y + R(4 + 2 * m) * e + .32, .3); g.rotation.z = t * .5; T(q, v3(5.8, y - .2, 1.0)); };
};
const jardim: Lugar = v => {
  const y = -3.3; chao(v, y, '#5a7a3a', '#3c5626'); const po = poeira(v, 80, '#f4ffe0', .016), e = .36, c: P2 = [5.8, -1.3], F = poligono(v, 4, TA, { opaco: .8, z: -.04 }), J = poligono(v, 4, '#5cc46a', { opaco: .95, z: .05 }), T = placar(v, ['x = 0: 24 m²', 'x = 0,5: 35 m²', 'x = 1: 48 m²'], .36, '#ffffff', 9), N = [0, .5, 1]; let x = 1; J(ret(c[0] - 3 * e, c[1] - 2 * e, 6 * e, 4 * e)); letreiros(v, [['6', c[0], c[1] - 2 * e + .08, .16], ['4', c[0] - 3 * e + .2, c[1] - .1, .16]], .26, '#10301a', {}, 2); v.ponto('j', () => v3(c[0], c[1] + .15, .1)); v.ponto('f', () => v3(c[0] + (3 + x / 2) * e, c[1] + .3, .1)); v.ponto('c', () => v3(c[0] - (3 + x / 2) * e, c[1] + (2 + x / 2) * e, .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .2, 3, .4); x = Math.max(.02, mistura(N[i], N[j], k)); F(ret(c[0] - (3 + x) * e, c[1] - (2 + x) * e, (6 + 2 * x) * e, (4 + 2 * x) * e)); T(q, v3(5.8, -3.05, .55)); };
};
const muro: Lugar = v => {
  const y = -2.5; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), e = .21, z0 = -1.5, xc = 5.7, W = poligono(v, 4, '#b8a890', { opaco: 1, esp: .2, z: z0 - .1 }), M = varetas(v, 3, '#c98a4a', .045), E = varetas(v, 30, '#a86a32', .04), g = v.grupoVazio({}); W(ret(3.5, y, 4.6, .75)); criatura(v, 'vaca', 1.0, { pai: g }, { contorno: .3, lustro: .3 }); encosta(g, y); const T = placar(v, ['2 × 16 = 32 m²', '5 × 10 = 50 m²', '8 × 4 = 32 m²'], .34, '#ffffff', 9, 50), A = [2, 5, 8]; let x = 5; v.ponto('m', () => v3(4.0, y + .75, z0)); v.ponto('x', () => v3(xc + (20 - 2 * x) * e / 2, y + .35, z0 + x * e * .8)); v.ponto('y', () => v3(xc - .5, y + .35, z0 + x * e * 1.3));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .6, 3, .4); x = mistura(A[i], A[j], k); const w = (20 - 2 * x) * e / 2, d = x * e * 1.3, C = [v3(xc - w, y + .3, z0), v3(xc - w, y + .3, z0 + d), v3(xc + w, y + .3, z0 + d), v3(xc + w, y + .3, z0)]; for (let n = 0; n < 3; n++) { M(n, C[n], C[n + 1]); for (let s = 0; s < 10; s++) { const m = C[n].clone().lerp(C[n + 1], s / 9); E(n * 10 + s, v3(m.x, y, m.z), v3(m.x, y + .4, m.z)); } } g.position.x = xc + .2 * sin(t * .4); g.position.z = z0 + d * .55; g.rotation.y = 1.3 + .2 * sin(t * .4); T(q, v3(5.7, y + .08, 1.7)); };
};
const borda: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.1, -2.5] as P2, e: .36, X: [0, 10] as const, Y: [0, 7] as const }, p = cartesiano(v, { ...K, numeros: false }), G = grafico(v, 120, '#8a86a8', p, K.X, K.Y, .022), H = grafico(v, 80, TB, p, K.X, K.Y, .045, .03), L = varetas(v, 1, TC, .025), P = pontos(v, 1, TA, .13), O = pontos(v, 1, '#8a86a8', .1), T = placar(v, ['área = x(10 − x), só até x = 4', 'vértice x = 5: proibido', 'melhor possível: x = 4, 24 m²'], .31, '#ffffff', 13); const f = (x: number) => x * (10 - x) / 4; G(f); H(f, 0, 4); L(0, no3(p(4, 0)), no3(p(4, 6.9))); O(0, no3(p(5, f(5)), .05)); P(0, no3(p(4, f(4)), .12)); letreiros(v, [['4', p(4, 0)[0], p(0, 0)[1] - .3, .05], ['5', p(5, 0)[0], p(0, 0)[1] - .3, .05], ['10', p(10, 0)[0], p(0, 0)[1] - .3, .05]], .22, '#ffffff', {}, 2); v.ponto('b', () => no3(p(4, f(4)), .1)); v.ponto('v', () => no3(p(5.9, f(5.9)), .05)); v.ponto('d', () => no3(p(2, f(2)), .1));
  return t => { po(t); T(passos(t, 13, .9, 3).i, v3(5.9, -3.12, .55)); };
};
const inteiro: Lugar = v => {
  const y = -2.5; chao(v, y - .2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), C = colunas(v, 6, TB, .42), D = colunas(v, 2, TA, .44), X = (n: number) => 4.35 + (n - 5) * .62, f = (n: number) => n * (15 - n), h = (n: number) => .35 + (f(n) - 48) * .2, N = [5, 6, 7, 8, 9, 10]; N.forEach((n, i) => { if (n !== 7 && n !== 8) C(i, X(n), y, h(n)); else C(i, X(n), y, .01); }); D(0, X(7), y, h(7)); D(1, X(8), y, h(8)); letreiros(v, N.map(n => [`${n}`, X(n), y + .07, .26] as [string, number, number, number]), .21, '#0e2a36', {}, 2); letreiros(v, N.map(n => [`${f(n)}`, X(n), y + h(n) + .1, .1] as [string, number, number, number]), .22, '#ffffff', {}, 3); const T = placar(v, ['n(15 − n): vértice em 7,5', 'n = 7 dá 56', 'n = 8 também dá 56'], .34, '#ffffff', 11); v.ponto('a', () => v3(X(7), y + h(7) + .32, .2)); v.ponto('b', () => v3(X(8) + .25, y + h(8) + .05, .2)); v.ponto('c', () => v3(X(10), y + h(10) + .3, .2));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.8, y - .25, 1.0)); };
};

export const modelagemDois: Mergulho = {
  id: 'summary-matematica-modelagem-algebrica-de-problemas-ii', materia: 'matematica', orgaos: ['pizza', 'vaca'], nome: 'O melhor ponto possível',
  atos: [
    { trilho: 'O preço', quando: 'Ao subir o preço', onde: 'Na pizzaria', titulo: ['Mais caro vende', 'menos. E aí?'], tom: 'bancada', lugar: receita, dura: 13, planos: plano, retrato: .5,
      texto: 'A fatia custa p reais e vendem-se 200 − 10p por dia. Receita é preço vezes quantidade: p(200 − 10p). Barato demais vende muito e rende pouco. Caro demais também rende pouco. O produto de duas coisas que dependem de p dá uma parábola. O topo fica no meio das raízes, 0 e 20: R$ 10.',
      gancho: 'E quando a área aparece?', rotulos: [{ t: 'Barato', em: 'a', d: 4, nota: '160 fatias a R$ 4: muita gente e pouco dinheiro.' }, { t: 'O topo', em: 'm', d: 4, nota: '100 fatias a R$ 10: aqui entra o máximo, R$ 1.000.' }, { t: 'Caro', em: 'b', d: 4, nota: '40 fatias a R$ 16: rende o mesmo que a R$ 4.' }],
      previsao: { pergunta: 'Receita p(60 − 2p). O melhor p é…', opcoes: ['15', '30'], certa: 0, porque: 'As raízes são 0 e 30; o topo fica no meio.' } },
    { trilho: 'O jardim', quando: 'Ao abrir o caminho', onde: 'Em volta do canteiro', titulo: ['O caminho conta', 'dos dois lados.'], tom: 'campo', lugar: jardim, dura: 12, planos: plano, retrato: .5,
      texto: 'Um canteiro de 6 por 4 ganha um caminho de largura x em volta. O total passa a 48 m². Cada lado cresce 2x, não x: (6 + 2x)(4 + 2x) = 48. Abrindo: x² + 5x − 6 = 0, com raízes 1 e −6. Largura negativa não existe: x = 1 m. O erro clássico é somar o x uma vez só.',
      gancho: 'E com material limitado?', rotulos: [{ t: 'Canteiro', em: 'j', d: 4, nota: 'Continua 6 por 4, com 24 m², o tempo todo.' }, { t: 'Um x deste lado', em: 'f', d: 4, nota: 'E outro igual do lado oposto: por isso 2x.' }, { t: 'O canto', em: 'c', d: 4, nota: 'Quatro quadradinhos de x por x, fáceis de esquecer.' }] },
    { trilho: 'O muro', quando: 'Com 20 m de cerca', onde: 'No pasto', titulo: ['O muro poupa', 'um lado.'], tom: 'tarde', lugar: muro, dura: 12, planos: plano, retrato: .5,
      texto: 'São 20 m de cerca, e um lado já é muro. Dois lados medem x, o de frente fica com 20 − 2x. A área é x(20 − 2x), com raízes 0 e 10. O topo está em x = 5: um cercado de 5 por 10, com 50 m². Repare: não é quadrado. O quadrado só ganha quando os quatro lados gastam cerca.',
      gancho: 'E se o topo for proibido?', rotulos: [{ t: 'Muro', em: 'm', d: 4, nota: 'Este lado sai de graça, e por isso fica comprido.' }, { t: 'Lado x', em: 'x', d: 4, nota: 'Existem dois destes, e cada metro a mais custa dois.' }, { t: '20 − 2x', em: 'y', d: 4, nota: 'O que sobra da cerca depois dos dois lados.' }] },
    { trilho: 'A borda', quando: 'Com um limite', onde: 'Antes do vértice', titulo: ['O topo está fora.', 'Vá até a borda.'], tom: 'aurora', lugar: borda, dura: 13, planos: plano, retrato: .5,
      texto: 'Área x(10 − x), mas o terreno só permite x até 4. O vértice fica em x = 5, fora do permitido. Usar a fórmula e parar daria 25 m², impossível. Até 4, a curva só sobe; então o melhor é a borda: x = 4, 24 m². Sempre pergunte antes quais x valem, e só depois procure o topo.',
      gancho: 'E se tiver que ser inteiro?', rotulos: [{ t: 'O melhor', em: 'b', d: 4, nota: 'O ponto mais alto entre os que são permitidos.' }, { t: 'Fora', em: 'v', d: 4, nota: 'A curva existe aqui, mas o problema não chega.' }, { t: 'Permitido', em: 'd', d: 4, nota: 'De 0 a 4: neste trecho, mais x é sempre mais área.' }],
      previsao: { pergunta: 'E se x pudesse ir até 7?', opcoes: ['o melhor seria 7', 'o melhor seria 5'], certa: 1, porque: 'O vértice, 5, entraria no permitido.' } },
    { trilho: 'O inteiro', quando: 'Ao contar pessoas', onde: 'Em volta de 7,5', titulo: ['Não existe', 'meia mesa.'], tom: 'ceu', lugar: inteiro, dura: 12, planos: plano, retrato: .5,
      texto: 'O lucro é n(15 − n), e n é o número de mesas. O vértice dá 7,5. Não se abre meia mesa: teste os vizinhos. n = 7 dá 56; n = 8 também. Empatam, porque estão à mesma distância do meio. Se o vértice fosse 7,3, o 7 ganharia: vence o inteiro mais perto. E responda o que foi pedido: o n ou o lucro?',
      gancho: '', rotulos: [{ t: 'Sete', em: 'a', d: 4, nota: 'Meia unidade antes do vértice: lucro de 56.' }, { t: 'Oito', em: 'b', d: 4, nota: 'Meia unidade depois do vértice: o mesmo lucro.' }, { t: 'Longe', em: 'c', d: 4, nota: 'Quanto mais longe do 7,5, menor fica o lucro.' }] },
  ],
  fecho: 'Duas grandezas que dependem de x e se multiplicam dão parábola. O melhor está no vértice, se ele for permitido. Se não for, olhe a borda.',
};
