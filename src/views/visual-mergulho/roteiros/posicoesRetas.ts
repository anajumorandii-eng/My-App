import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { corpo, estrada, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano, retas } from '../pecasPlano';
import { TA, TB, TC, TD, gira, no3, poligono, setor, varetas, type P2 } from '../pecasPlana';

const { PI, atan, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const C4 = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const };

const casos: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, C4), A = retas(v, 1, TA, p, C4.X, C4.Y, .036), B = retas(v, 1, TC, p, C4.X, C4.Y, .036, .1), P = pontos(v, 1, '#ffffff', .1), D = [[.5, 2], [.5, -1], [-1, 2]], T = placar(v, ['mesmo m, outro n: paralelas', 'mesmo m, mesmo n: coincidentes', 'outro m: concorrentes em (2, 0)'], .3, '#ffffff', 15); A(0, [.5, -1, -1]); let m = 1, n = 1; v.ponto('a', () => no3(p(3.4, .7))); v.ponto('b', () => no3(p(1, m + n), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .9, 3, .35); m = mistura(D[i][0], D[j][0], k); n = mistura(D[i][1], D[j][1], k); B(0, [m, -1, n]); P(0, no3(p(2, 0), .12), i === 2 && k < .02 ? 1 : 0); T(q, v3(5.9, -3.08, .5)); };
};
const encontro: Lugar = v => {
  const y = -2.62; chao(v, y - .03, '#5a5a62', '#3c3c44'); estrada(v, y - .01, .55, 1.0); const po = poeira(v, 80, '#ffffff', .016), K = { em: [4.05, -2.0] as P2, e: .5, X: [0, 8] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), c = corpo(v, 'carro', .8), A = varetas(v, 1, TA, .034), B = varetas(v, 1, TC, .034), L = varetas(v, 1, '#ffffff', .012), P = pontos(v, 1, '#ffffff', .1), f = (x: number) => (6 + 3 * x) / 7, g = (x: number) => (14 + x) / 7, T = placar(v, ['2 km: 12 contra 16', '4 km: 18 contra 18', '6 km: 24 contra 20', '8 km: 30 contra 22'], .31, '#ffffff', 11); let x = 4; v.ponto('a', () => no3(p(x, f(x)))); v.ponto('b', () => no3(p(x * .35, g(x * .35)))); v.ponto('p', () => no3(p(4, f(4)), .1));
  return t => { po(t); x = min(8, fase(t, 14, .9) * 9.4); const q = p(x, f(x)); c.position.set(q[0], y, .55); A(0, no3(p(0, f(0))), no3(q)); B(0, no3(p(0, g(0))), no3(p(x, g(x)))); L(0, no3([q[0], y + .2], .1), no3(q, .04)); P(0, no3(p(4, f(4)), .09), x > 4 ? 1 : 0); T(Math.max(0, Math.min(3, Math.round(x / 2) - 1)), v3(6.1, -3.0, 1.2)); };
};
const reto: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [5.9, -2.1] as P2, e: .6, X: [-3, 3] as const, Y: [-1, 3] as const }, p = cartesiano(v, K), A = retas(v, 1, TA, p, K.X, K.Y, .03), B = retas(v, 1, TC, p, K.X, K.Y, .03), F = [poligono(v, 3, TA, { opaco: .5 }), poligono(v, 3, TC, { opaco: .6, z: .04 })], S = setor(v, '#ffffff'), T = placar(v, ['anda 2, sobe 1: m = 1/2', 'anda −1, sobe 2: m = −2'], .32, '#ffffff', 13), o = p(0, 0), D: P2[] = [o, p(2, 0), p(2, 1)]; A(0, [.5, -1, 0]); F[0](D); S(o, .24, atan(.5), atan(.5) + PI / 2, true); let w: P2 = D[2]; v.ponto('a', () => no3(p(2, 1))); v.ponto('b', () => no3(w, .1)); v.ponto('o', () => no3(o));
  return t => { po(t); const { i, k, q } = passos(t, 9, .15, 2, .4), g = (i ? 1 - k : k) * PI / 2; const L = D.map(d => gira(d, o, g)); w = L[2]; F[1](L); B(0, [2, 1, 0], g > 1.5 ? 1 : 0); T(q, v3(5.9, -3.05, .5)); };
};
const angulo: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.6, -2.3] as P2, e: .55, X: [-1, 5] as const, Y: [-1, 4] as const }, p = cartesiano(v, K), A = retas(v, 1, TA, p, K.X, K.Y, .034), B = retas(v, 1, TC, p, K.X, K.Y, .034), S = setor(v, TD), T = placar(v, ['m = 3   e   m = 1/2', '(3 − 1/2)/(1 + 3 · 1/2) = 1', 'tan θ = 1: 45°'], .32, '#ffffff', 14), o = p(0, 0); A(0, [.5, -1, 0]); B(0, [3, -1, 0]); v.ponto('a', () => no3(p(4, 2))); v.ponto('b', () => no3(p(1.2, 3.6))); v.ponto('o', () => no3([o[0] + .6, o[1] + .62]));
  return t => { po(t); const { i } = passos(t, 12, .9, 3), k = .9 + .06 * Math.sin(t * 2); S(o, k, atan(.5), atan(3)); T(i, v3(5.9, -3.08, .5)); };
};
const feixe: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), p = cartesiano(v, C4), L = [TA, TB, TC].map(c => retas(v, 1, c, p, C4.X, C4.Y, .032)), P = pontos(v, 1, '#ffffff', .1), M = [-.5, .5, 1.5], N = [-1.5, 0, 1.5], T = placar(v, ['mesmo n: todas passam em (0, 1)', 'mesmo m: nunca se encontram'], .31, '#ffffff', 15); let k0 = 0; v.ponto('n', () => no3(p(0, 1), .1)); v.ponto('b', () => no3(p(-1.6, -1.6 * mistura(1.5, .5, k0) + mistura(1, 1.5, k0)))); v.ponto('a', () => no3(p(-3, -3 * mistura(-.5, .5, k0) + mistura(1, -1.5, k0))));
  return t => { po(t); const { i, k, q } = passos(t, 10, .25, 2, .35); k0 = i ? 1 - k : k; L.forEach((l, n) => l(0, [mistura(M[n], .5, k0), -1, mistura(1, N[n], k0)])); P(0, no3(p(0, 1), .09), k0 < .05 ? 1 : 0); T(q, v3(5.9, -3.08, .5)); };
};

export const posicoesRetas: Mergulho = {
  id: 'summary-matematica-posicoes-relativas-entre-duas-retas', materia: 'matematica', orgaos: ['carro'], nome: 'Duas retas se encaram',
  atos: [
    { trilho: 'Os três casos', quando: 'Ao mover uma delas', onde: 'No mesmo plano', titulo: ['Nunca, sempre', 'ou uma só vez.'], tom: 'ceu', lugar: casos, dura: 12, planos: plano, retrato: .5,
      texto: 'Duas retas no plano só têm três saídas. Mesma inclinação e alturas diferentes: paralelas, nunca se tocam. Mesma inclinação e mesma altura: são a mesma reta, escrita de dois jeitos. Inclinações diferentes: cruzam uma vez, e só uma. Para decidir, isole o y nas duas e compare primeiro o m, depois o n.',
      gancho: 'E onde elas se cruzam?', rotulos: [{ t: 'Reta fixa', em: 'a', d: 4, nota: 'A de equação y = x/2 − 1, que não se move.' }, { t: 'Reta que muda', em: 'b', d: 4, nota: 'Troca de n e depois de m, para passar pelos casos.' }],
      previsao: { pergunta: 'x + 2y = 4 e 2x + 4y = 8 são…', opcoes: ['paralelas distintas', 'a mesma reta'], certa: 1, porque: 'A segunda é a primeira multiplicada por 2.' } },
    { trilho: 'O encontro', quando: 'Ao comparar dois preços', onde: 'Dentro do carro', titulo: ['O ponto comum', 'resolve as duas.'], tom: 'tarde', lugar: encontro, dura: 14, planos: plano, retrato: .5,
      texto: 'Um aplicativo cobra 6 reais mais 3 por km. Outro, 14 mais 1 por km. Qual é melhor? Depende da distância. Iguale: 6 + 3x = 14 + x, e x = 4. Aos 4 km, os dois custam 18. Antes disso, o primeiro é mais barato; depois, o segundo. O cruzamento das retas é a solução do sistema.',
      gancho: 'Quando o cruzamento é perfeito?', rotulos: [{ t: 'Primeiro', em: 'a', d: 4, nota: 'Começa embaixo, mas sobe 3 reais a cada km.' }, { t: 'Segundo', em: 'b', d: 4, nota: 'Começa em 14 e sobe devagar, 1 real por km.' }, { t: 'Empate', em: 'p', d: 4, nota: 'Em 4 km e 18 reais, as duas contas dão igual.' }] },
    { trilho: 'O ângulo reto', quando: 'Ao girar o degrau', onde: 'Um quarto de volta', titulo: ['O avanço vira subida.', 'O sinal troca.'], tom: 'campo', lugar: reto, dura: 9, planos: plano, retrato: .5,
      texto: 'Pegue o degrau da reta: anda 2, sobe 1. Gire-o 90°. O que era avanço virou subida, e o que era subida virou recuo: anda −1, sobe 2. De 1/2 passou a −2. Inverteu a fração e trocou o sinal: é o oposto do inverso. Por isso, em retas perpendiculares, o produto dos m dá −1.',
      gancho: 'E se o ângulo não for reto?', rotulos: [{ t: 'Degrau original', em: 'a', d: 4, nota: 'Dois para o lado e um para cima: m = 1/2.' }, { t: 'Degrau girado', em: 'b', d: 4, nota: 'Os mesmos lados, trocados de lugar: m = −2.' }, { t: '90 graus', em: 'o', d: 4, nota: 'O produto 1/2 × (−2) dá −1, como tem de ser.' }] },
    { trilho: 'A abertura', quando: 'Ao medir o cruzamento', onde: 'Entre m = 3 e m = 1/2', titulo: ['Dois coeficientes,', 'um ângulo.'], tom: 'noite', lugar: angulo, dura: 12, planos: plano, retrato: .5,
      texto: 'Cada m é a tangente de um ângulo. O ângulo entre as retas é a diferença dos dois, e a tangente da diferença tem fórmula: (m₁ − m₂) ÷ (1 + m₁·m₂), em módulo. Com 3 e 1/2: 2,5 ÷ 2,5 = 1, ou seja, 45°. E se o produto der −1? O divisor zera, a tangente não existe: são 90°.',
      gancho: 'Qual é a confusão mais comum?', rotulos: [{ t: 'm = 1/2', em: 'a', d: 4, nota: 'Faz cerca de 27 graus com o eixo x: a mais baixa.' }, { t: 'm = 3', em: 'b', d: 4, nota: 'Faz cerca de 72 graus com o eixo x: bem mais em pé.' }, { t: 'Entre elas', em: 'o', d: 4, nota: 'A diferença: 72 − 27, perto de 45 graus exatos.' }] },
    { trilho: 'A confusão', quando: 'Ao trocar m por n', onde: 'No eixo y', titulo: ['Mesmo n é encontro.', 'Mesmo m é fuga.'], tom: 'aurora', lugar: feixe, dura: 10, planos: plano, retrato: .5,
      texto: 'Mesmo n não quer dizer paralela. Quer dizer que as retas cortam o eixo y no mesmo ponto: elas se cruzam ali. Paralela é mesmo m. Outro cuidado: reta em pé não tem m. Duas em pé, x = 1 e x = 4, são paralelas; uma em pé e uma deitada são perpendiculares, mesmo sem dar para multiplicar os m.',
      gancho: '', rotulos: [{ t: 'n = 1', em: 'n', d: 4, nota: 'Três inclinações diferentes saindo do mesmo ponto.' }, { t: 'Uma delas', em: 'b', d: 4, nota: 'Ao igualar o m, ela se afasta e não volta a cruzar.' }, { t: 'Outra', em: 'a', d: 4, nota: 'Inclinada para o outro lado, até o m ficar igual.' }],
      previsao: { pergunta: 'y = 2x + 3 e y = −x/2 + 3 são…', opcoes: ['paralelas', 'perpendiculares'], certa: 1, porque: '2 × (−1/2) = −1. O n igual só diz onde se cruzam.' } },
  ],
  fecho: 'Compare os m: diferentes, cruzam; iguais, olhe o n. Produto −1 é ângulo reto. O ponto de encontro resolve as duas equações.',
};
