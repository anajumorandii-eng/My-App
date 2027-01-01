import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { mar, pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { exp, abs } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const C4 = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const, numeros: true };
/** Uma serra de dois morros desiguais: dá para ver quem virou, subiu ou apertou. */
const serra = (x: number) => 1.5 * exp(-((x + .7) ** 2) * 1.5) + .75 * exp(-((x - .9) ** 2) * 2.2);
type V = Parameters<Lugar>[0];
const base = (v: V, cor: string) => { const p = cartesiano(v, C4), S = grafico(v, 110, '#ffffff', p, C4.X, C4.Y, .012, .02), G = grafico(v, 130, cor, p, C4.X, C4.Y, .036); return { p, S, G }; };

const sobe: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), { p, S, G } = base(v, TB), D = varetas(v, 1, TA, .026), K = [0, 1.2, -2], T = placar(v, ['f(x)', 'f(x) + 1,2: sobe', 'f(x) − 2: desce'], .36, '#ffffff', 9); S(serra); let k = 0; v.ponto('o', () => no3(p(.95, .75))); v.ponto('m', () => no3(p(-.7, 1.5 + k), .1));
  return t => { po(t); const { i, j, k: w, q } = passos(t, 12, .6, 3, .35); k = mistura(K[i], K[j], w); G(x => serra(x) + k); D(0, no3(p(-.7, 1.52), .1), no3(p(-.7, 1.52 + k), .1), abs(k) > .1 ? 1 : 0); T(q, v3(5.9, -3.12, .5)); };
};
const anda: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), { p, S, G } = base(v, TD), D = varetas(v, 1, TA, .026), P = pontos(v, 2, '#ffffff', .09), K = [0, 2, -2], T = placar(v, ['f(x)', 'f(x − 2): vai à direita', 'f(x + 2): vai à esquerda'], .35, '#ffffff', 12); S(serra); let k = 0; v.ponto('o', () => no3(p(-.7, 1.5))); v.ponto('m', () => no3(p(-.7 + k, 1.5), .1));
  return t => { po(t); const { i, j, k: w, q } = passos(t, 12, .6, 3, .35); k = mistura(K[i], K[j], w); G(x => serra(x - k)); P(0, no3(p(-.7, 1.5), .08)); P(1, no3(p(-.7 + k, 1.5), .1)); D(0, no3(p(-.7, 1.5), .09), no3(p(-.7 + k, 1.5), .09), abs(k) > .1 ? 1 : 0); T(q, v3(5.9, -3.12, .5)); };
};
const espelho: Lugar = v => {
  const y0 = -1.55, uT = { value: 0 }, po = poeira(v, 70, '#ffffff', .014); mar(v, { w: 60, d: 16, em: [5, y0, 2.4], altura: 'float altura(vec2 p) { return .012 * sin(p.x * 2.5 + uT) + .012 * sin(p.y * 3.1 + p.x * .5 - uT * .8); }', amp: .03, uniforms: { uT }, cabeca: 'uniform float uT;', cor: '#1d4f74' }); const M = v.grupoVazio({ em: [5.9, 0, -2.2], gira: [0, .5, 0] }); criatura(v, 'montanha', 5.4, { pai: M }, { relevo: .02, contorno: .2, borda: '#ffffff' }); encosta(M, y0 - .1); const p = (x: number, y: number): P2 => [5.9 + x * .75, y0 + y * .75], A = grafico(v, 110, '#ffffff', p, [-3, 3], [-3, 3], .026, .6), B = grafico(v, 110, TC, p, [-3, 3], [-3, 3], .036, .62), W = varetas(v, 110, TC, .036), agua = (x: number) => v3(5.9 + x * .75, y0 + .07, .6 + serra(x) * 1.15), T = placar(v, ['−f(x): espelho no eixo x', 'f(−x): espelho no eixo y'], .34, '#ffffff', 13); A(serra, -2.7, 2.7); let i0 = 0; v.ponto('o', () => no3(p(-.7, 1.5), .6)); v.ponto('m', () => i0 ? no3(p(.75, 1.5), .65) : agua(-.7));
  return t => { po(t); uT.value = t; const { i } = passos(t, 11, .25, 2); i0 = i; B(x => serra(-x), -2.7, 2.7, i); for (let n = 0; n < 110; n++) { const a = -2.7 + n * 5.4 / 110; W(n, agua(a), agua(a + 5.5 / 110), 1 - i); } T(i, v3(5.9, y0 + .2, 3.2)); };
};
const estica: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), { p, S, G } = base(v, TA), Q = [[1, 1], [1.9, 1], [1, 2], [1, .5]], T = placar(v, ['f(x)', '1,9 · f(x): mais alto', 'f(2x): mais estreito', 'f(x/2): mais largo'], .35, '#ffffff', 11); S(serra); let a = 1, b = 1; v.ponto('o', () => no3(p(.95, .75))); v.ponto('m', () => no3(p(-.7 / b, 1.5 * a), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 15, .9, 4, .35); a = mistura(Q[i][0], Q[j][0], k); b = mistura(Q[i][1], Q[j][1], k); G(x => a * serra(b * x)); T(q, v3(5.9, -3.12, .5)); };
};
const dobra: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), { p, S, G } = base(v, TC), f = (x: number) => .35 * x * x - 1.8, R = Math.sqrt(1.8 / .35), P = pontos(v, 2, TA, .09), T = placar(v, ['f(x)', '|f(x)|: o de baixo sobe'], .35, '#ffffff', 12); S(f, -3.7, 3.7); [R, -R].forEach((x, i) => P(i, no3(p(x, 0), .1))); let k0 = 1; v.ponto('r', () => no3(p(R, 0), .1)); v.ponto('b', () => no3(p(0, -1.8))); v.ponto('m', () => no3(p(0, mistura(-1.8, 1.8, k0)), .1));
  return t => { po(t); const { i, k, q } = passos(t, 10, .25, 2, .4); k0 = i ? 1 - k : k; G(x => { const y = f(x); return y < 0 ? y * (1 - 2 * k0) : y; }, -3.7, 3.7); T(q, v3(5.9, -3.12, .5)); };
};

export const transformaGraficos: Mergulho = {
  id: 'summary-matematica-transformacoes-em-graficos-de-funcoes', materia: 'matematica', orgaos: ['montanha'], nome: 'O gráfico se mexe inteiro',
  atos: [
    { trilho: 'Subir', quando: 'Ao somar por fora', onde: 'Em f(x) + k', titulo: ['Somou fora,', 'subiu tudo.'], tom: 'ceu', lugar: sobe, dura: 12, planos: plano, retrato: .5,
      texto: 'Não refaça o gráfico ponto a ponto. Somar um número por fora, f(x) + k, aumenta todas as saídas: a curva inteira sobe k. Subtrair, desce. A forma não muda, só a altura. O que era zero deixa de ser; o máximo continua no mesmo x. Por fora, tudo age no y e faz o que parece.',
      gancho: 'E somar por dentro?', rotulos: [{ t: 'Original', em: 'o', d: 4, nota: 'A linha fina fica parada para você comparar.' }, { t: 'Nova curva', em: 'm', d: 4, nota: 'Cada ponto andou a mesma distância na vertical.' }] },
    { trilho: 'Andar', quando: 'Ao somar por dentro', onde: 'Em f(x − h)', titulo: ['Menos 2,', 'e vai à direita.'], tom: 'campo', lugar: anda, dura: 12, planos: plano, retrato: .5,
      texto: 'Por dentro, engana. Em f(x − 2), para a função receber o que recebia em zero, x precisa valer 2. O mesmo desenho acontece 2 depois: vai à direita. f(x + 2) vai à esquerda. Pense em atraso: quem subtrai 2 chega 2 mais tarde. Por dentro, tudo age no x e faz o contrário do que parece.',
      gancho: 'E trocar o sinal?', rotulos: [{ t: 'Antes', em: 'o', d: 4, nota: 'O pico em que a função recebia −0,7 na entrada.' }, { t: 'Depois', em: 'm', d: 4, nota: 'O mesmo pico, com a mesma altura, em outro x.' }],
      previsao: { pergunta: 'O vértice de y = (x + 3)² + 1 fica em…', opcoes: ['(3, 1)', '(−3, 1)'], certa: 1, porque: 'Mais 3 por dentro leva à esquerda.' } },
    { trilho: 'O reflexo', quando: 'Ao olhar o lago', onde: 'Ao pé da montanha', titulo: ['Menos fora, na água.', 'Menos dentro, de lado.'], tom: 'aurora', lugar: espelho, dura: 12, planos: plano, retrato: .5,
      texto: 'O lago troca o sinal da altura: −f(x) é o reflexo no eixo x, de cabeça para baixo. Já f(−x) troca a esquerda pela direita: reflexo no eixo y. Se f(−x) é igual a f(x), a função é par, como x². Se f(−x) = −f(x), é ímpar, como x³. Repare no morro menor para saber qual espelho foi usado.',
      gancho: 'E multiplicar por 2?', rotulos: [{ t: 'f(x)', em: 'o', d: 4, nota: 'O perfil da serra, com o morro alto à esquerda.' }, { t: 'Refletida', em: 'm', d: 4, nota: 'Nenhuma medida mudou, só o lado para onde aponta.' }] },
    { trilho: 'Esticar', quando: 'Ao multiplicar', onde: 'Por fora e por dentro', titulo: ['Fora, mais alto.', 'Dentro, mais fino.'], tom: 'bancada', lugar: estica, dura: 15, planos: plano, retrato: .5,
      texto: 'Multiplicar por fora estica na vertical: 2f(x) dobra cada altura, e os zeros ficam onde estão. Por dentro, de novo o contrário: f(2x) chega às coisas na metade do caminho, então a curva aperta pela metade. f(x/2) alarga. Foi assim que o período do seno caiu quando o B cresceu.',
      gancho: 'E o módulo?', rotulos: [{ t: 'Morro menor', em: 'o', d: 4, nota: 'Da curva original, para servir de comparação.' }, { t: 'Pico', em: 'm', d: 4, nota: 'Por fora, muda de altura; por dentro, de posição.' }] },
    { trilho: 'Dobrar', quando: 'Ao pôr o módulo', onde: 'Em |f(x)|', titulo: ['O que era negativo', 'dobra para cima.'], tom: 'noite', lugar: dobra, dura: 10, planos: plano, retrato: .5,
      texto: 'O módulo não deixa saída negativa. Tudo que estava abaixo do eixo x dobra para cima, como papel na linha; o que estava acima não se mexe. As raízes ficam no lugar, e ali aparece um bico. Cuidado com f(|x|), que é outra coisa: apaga o lado esquerdo e copia o direito nele.',
      gancho: '', rotulos: [{ t: 'Dobra', em: 'r', d: 4, nota: 'Na raiz, o valor é zero e não sai do lugar.' }, { t: 'Antes', em: 'b', d: 4, nota: 'A parte que ficava abaixo do eixo, com y negativo.' }, { t: 'Depois', em: 'm', d: 4, nota: 'A mesma distância até o eixo, do lado de cima.' }],
      previsao: { pergunta: 'Se f(3) = −5, então |f(3)| vale…', opcoes: ['5', '−5'], certa: 0, porque: 'O módulo troca o sinal do que é negativo.' } },
  ],
  fecho: 'Por fora mexe no y e faz o que parece. Por dentro mexe no x e faz o contrário. Menos fora: eixo x. Menos dentro: eixo y.',
};
