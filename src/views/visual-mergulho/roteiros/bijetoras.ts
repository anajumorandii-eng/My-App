import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, retas } from '../pecasPlano';
import { conjuntos, grafico } from '../pecasFuncao';
import { TA, TB, TC, no3, varetas, type P2 } from '../pecasPlana';

const { sin, sqrt, min, max } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const C4 = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const };

const pares: Lugar = v => {
  const y = -2.55; chao(v, y, '#7a5a3a', '#523a24'); const po = poeira(v, 70, '#fff0d8', .016), X = [4.2, 5.05, 5.9, 6.75, 7.6]; X.forEach((x, i) => { const a = v.grupoVazio({ em: [x, 0, -.55], gira: [0, i, 0] }); criatura(v, 'maca', .78, { pai: a }, { contorno: .4, lustro: .8 }); encosta(a, y); const b = v.grupoVazio({ em: [x, 0, .8], gira: [0, .5 + i * .2, 0] }); criatura(v, 'limao', .62, { pai: b }, { contorno: .4, lustro: .8 }); encosta(b, y); }); const L = varetas(v, 5, TA, .03), T = placar(v, ['um para um, sem sobras'], .34, '#ffffff', 12); v.ponto('m', () => v3(X[0], y + .5, -.55)); v.ponto('l', () => v3(X[4], y + .4, 1.0)); v.ponto('p', () => v3(X[2], y + .12, .25));
  return t => { po(t); const u = fase(t, 9, .6) * 6.2; X.forEach((x, i) => { const k = min(1, max(0, u - i)); L(i, v3(x, y + .1, -.2), v3(x, y + .1, mistura(-.2, .75, k)), k > .02 ? 1 : 0); }); T(0, v3(5.9, y + .12, 2.3)); };
};
const tresTipos: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), A: P2[] = [-.45, -1.25, -2.05].map(y => [4.5, y]), B: P2[] = [-.2, -.9, -1.6, -2.3].map(y => [7.3, y]), F = conjuntos(v, A, B, { cores: [TB, TC], raio: [.62, 1.4], flechas: 3, cor: TA }), D = [[0, 1, 3], [0, 0, 2]], T = placar(v, ['injetora: ninguém divide', 'não injetora: dois no mesmo'], .34, '#ffffff', 13); let d = D[0]; v.ponto('a', () => no3([A[0][0], A[0][1] + .1])); v.ponto('b', () => no3(B[d[1]], .1)); v.ponto('s', () => no3(B[d[2] === 3 ? 2 : 3]));
  return t => { po(t); const { i, u } = passos(t, 11, .3, 2); d = D[i]; A.forEach((a, n) => F(n, a, B[d[n]], min(1, max(0, u * 5 - n * .6)))); T(i, v3(5.9, -3.08, .5)); };
};
const deitada: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), p = cartesiano(v, C4), G = grafico(v, 110, TB, p, C4.X, C4.Y), L = retas(v, 1, TA, p, C4.X, C4.Y, .024), P = pontos(v, 2, '#ffffff', .1), T = placar(v, ['um corte: injetora', 'dois cortes: não é injetora'], .34, '#ffffff', 13); let y = 1, i0 = 0; const inv = (w: number) => Math.cbrt(w / .2); v.ponto('r', () => no3(p(-3.3, y))); v.ponto('p', () => no3(p(i0 ? sqrt((y + 2) / .5) : inv(y), y), .1)); v.ponto('g', () => no3(i0 ? p(0, -2) : p(-2.2, -2.13)));
  return t => { po(t); const { i } = passos(t, 14, .9, 2); i0 = i; y = .4 + 1.3 * sin(t * .8); G(i ? x => .5 * x * x - 2 : x => .2 * x ** 3, -3.2, 3.2); L(0, [0, 1, -y]); const x = i ? sqrt((y + 2) / .5) : inv(y); P(0, no3(p(x, y), .12)); P(1, no3(p(-x, y), .12), i); T(i, v3(5.9, -3.1, .5)); };
};
const cobre: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.9, -1.6] as P2, e: .5, X: [-4, 4] as const, Y: [-2, 4] as const }, p = cartesiano(v, K), G = grafico(v, 110, TB, p, K.X, K.Y), I = varetas(v, 1, TC, .055), S = varetas(v, 1, TA, .05), P = pontos(v, 1, '#ffffff', .1), L = varetas(v, 1, '#ffffff', .012), T = placar(v, ['reais: sobram os negativos', 'só y ≥ 0: agora cobre tudo'], .33, '#ffffff', 13), f = (x: number) => .5 * x * x; G(f, -2.8, 2.8); I(0, no3(p(0, 0), .08), no3(p(0, 4), .08)); let x = 1; v.ponto('i', () => no3(p(0, 3.6))); v.ponto('s', () => no3(p(0, -1.2))); v.ponto('p', () => no3(p(x, f(x)), .1));
  return t => { po(t); const { i } = passos(t, 11, .3, 2); x = 2.7 * sin(t * .6); P(0, no3(p(x, f(x)), .1)); L(0, no3(p(x, f(x))), no3(p(0, f(x)))); S(0, no3(p(0, -2), .08), no3(p(0, -.08), .08), 1 - i); T(i, v3(5.9, -3.08, .5)); };
};
const restringe: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [5.9, -2.2] as P2, e: .55, X: [-3, 3] as const, Y: [0, 4] as const }, p = cartesiano(v, K), A = grafico(v, 60, TB, p, K.X, K.Y), B = grafico(v, 60, TC, p, K.X, K.Y), D = retas(v, 1, TA, p, K.X, K.Y, .02), P = pontos(v, 2, '#ffffff', .1), T = placar(v, ['inteira: dois x por altura', 'metade: um x por altura'], .34, '#ffffff', 13), f = (x: number) => x * x; A(f, 0, 2); let k0 = 1; v.ponto('b', () => no3(p(-1.5, 2.25))); v.ponto('a', () => no3(p(1.5, 2.25)));
  return t => { po(t); const { i, k, q } = passos(t, 11, .3, 2, .35); k0 = i ? k : 1 - k; B(f, -2 * k0, 0, k0 > .03 ? 1 : 0); const y = 1.9 + 1.2 * sin(t * .7); D(0, [0, 1, -y]); P(0, no3(p(sqrt(y), y), .1)); P(1, no3(p(-sqrt(y), y), .1), sqrt(y) < 2 * k0 ? 1 : 0); T(q, v3(5.9, -3.05, .5)); };
};

export const bijetoras: Mergulho = {
  id: 'summary-matematica-funcoes-bijetoras', materia: 'matematica', orgaos: ['maca', 'limao'], nome: 'Um para cada um',
  atos: [
    { trilho: 'Os pares', quando: 'Antes de saber contar', onde: 'Na mesa da cozinha', titulo: ['Pares sem sobra:', 'mesma quantidade.'], tom: 'bancada', lugar: pares, dura: 10, planos: plano, retrato: .5,
      texto: 'Dá para saber se há tantas maçãs quanto limões sem contar? Junte aos pares. Se ninguém ficar sozinho e ninguém for usado duas vezes, as quantidades são iguais. Essa ligação perfeita é uma função bijetora. Ela junta duas exigências: ninguém divide o par, e ninguém sobra. Vamos ver uma de cada vez.',
      gancho: 'O que é dividir o par?', rotulos: [{ t: 'Domínio', em: 'm', d: 4, nota: 'Cada maçã aponta para exatamente um limão.' }, { t: 'Contradomínio', em: 'l', d: 4, nota: 'Cada limão é apontado por exatamente uma maçã.' }, { t: 'Par', em: 'p', d: 4, nota: 'Pode ser lido nos dois sentidos, sem nenhuma dúvida.' }] },
    { trilho: 'Ninguém divide', quando: 'Ao olhar as chegadas', onde: 'Entre dois conjuntos', titulo: ['Injetora: cada um', 'com a sua saída.'], tom: 'ceu', lugar: tresTipos, dura: 11, planos: plano, retrato: .5,
      texto: 'Injetora: entradas diferentes dão saídas diferentes. Nenhum ponto da direita recebe duas flechas. Pode sobrar gente do lado direito, sem problema. Como o CPF: cada pessoa tem o seu, e há números que ninguém usa. Já o mês de nascimento não é injetor: duas pessoas podem ter o mesmo.',
      gancho: 'E no gráfico, como ver?', rotulos: [{ t: 'Entradas', em: 'a', d: 4, nota: 'Cada uma solta uma flecha só: isso é ser função.' }, { t: 'Chegada', em: 'b', d: 4, nota: 'Se duas flechas caem aqui, deixa de ser injetora.' }, { t: 'Sobra', em: 's', d: 4, nota: 'Ficar sem flecha não atrapalha a injetora.' }],
      previsao: { pergunta: 'Três entradas e duas saídas: pode ser injetora?', opcoes: ['pode', 'não pode'], certa: 1, porque: 'Alguma saída teria de receber duas flechas.' } },
    { trilho: 'A reta deitada', quando: 'Ao varrer as alturas', onde: 'De baixo para cima', titulo: ['Dois cortes na mesma altura:', 'não é injetora.'], tom: 'noite', lugar: deitada, dura: 14, planos: plano, retrato: .5,
      texto: 'Agora a reta vai deitada. Ela representa uma saída. Se corta o gráfico duas vezes, duas entradas deram o mesmo resultado. A cúbica é cortada uma vez em qualquer altura: injetora. A parábola, duas: não é. Não confunda com a reta em pé, que só diz se é função.',
      gancho: 'E quem garante que não sobra?', rotulos: [{ t: 'Uma altura', em: 'r', d: 4, nota: 'Reúne todos os pontos que têm essa mesma saída.' }, { t: 'Corte', em: 'p', d: 4, nota: 'Uma entrada que produz exatamente essa altura.' }, { t: 'Gráfico', em: 'g', d: 4, nota: 'Só subir, ou só descer, garante que é injetora.' }] },
    { trilho: 'Ninguém sobra', quando: 'Ao escolher o alvo', onde: 'No eixo y', titulo: ['Sobrejetora: o alvo', 'fica todo coberto.'], tom: 'aurora', lugar: cobre, dura: 11, planos: plano, retrato: .5,
      texto: 'Sobrejetora: toda saída permitida é atingida. A imagem é igual ao contradomínio. A parábola só atinge do zero para cima. Se o alvo for todos os reais, os negativos sobram: não é. Mude o alvo para y ≥ 0, e a mesma conta passa a ser sobrejetora. Depende da fórmula e do alvo declarado.',
      gancho: 'Dá para consertar uma função?', rotulos: [{ t: 'Imagem', em: 'i', d: 4, nota: 'As alturas que a curva de fato alcança. Do zero em diante.' }, { t: 'Sobra', em: 's', d: 4, nota: 'Alturas permitidas que nenhum x consegue produzir.' }, { t: 'Ponto', em: 'p', d: 4, nota: 'Ao passear, pinta no eixo todas as alturas da imagem.' }] },
    { trilho: 'O conserto', quando: 'Ao cortar o domínio', onde: 'Na metade direita', titulo: ['Corte um lado,', 'e vira bijetora.'], tom: 'campo', lugar: restringe, dura: 11, planos: plano, retrato: .5,
      texto: 'Com x ≥ 0 e alvo y ≥ 0, a parábola cumpre as duas: ninguém divide e ninguém sobra. Bijetora. É assim que a raiz quadrada nasce, como volta dessa metade. Bijetora é injetora e sobrejetora ao mesmo tempo, e só ela tem inversa. Nas questões, leia antes o domínio e o contradomínio.',
      gancho: '', rotulos: [{ t: 'Metade retirada', em: 'b', d: 4, nota: 'Repetia as alturas do outro lado, uma por uma.' }, { t: 'Metade que fica', em: 'a', d: 4, nota: 'Cada altura aparece uma vez: dá para voltar.' }],
      previsao: { pergunta: 'f(x) = 2x + 1, de reais em reais, é…', opcoes: ['só injetora', 'bijetora'], certa: 1, porque: 'Nenhuma altura repete e todas são atingidas.' } },
  ],
  fecho: 'Injetora: ninguém divide a saída. Sobrejetora: ninguém sobra. Bijetora: as duas coisas, e por isso tem inversa. Confira sempre domínio e contradomínio.',
};
