import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, regiao } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { log2, sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const teia: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [4.05, -2.3] as P2, e: .44, X: [0, 8.6] as const, Y: [-1, 4] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 150, TB, p, K.X, K.Y, .038), P = pontos(v, 4, TA, .1), L = varetas(v, 8, TA, .016), T = placar(v, ['de 1 para 2: sobe 1', 'de 2 para 4: sobe 1', 'de 4 para 8: sobe 1'], .35, '#ffffff', 10), X = [1, 2, 4, 8]; G(x => log2(x), .5); X.forEach((x, i) => P(i, no3(p(x, i), .1))); letreiros(v, X.map(x => [`${x}`, p(x, 0)[0], p(x, 0)[1] - .2, .05] as [string, number, number, number]), .2, '#ffffff', {}, 2); v.ponto('u', () => no3(p(1, 0), .1)); v.ponto('f', () => no3(p(8, 3), .1)); v.ponto('m', () => no3(p(4, 2), .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); X.slice(0, 3).forEach((x, n) => { const on = n === i ? 1 : 0; L(n * 2, no3(p(x, n), .08), no3(p(2 * x, n), .08), on); L(n * 2 + 1, no3(p(2 * x, n), .08), no3(p(2 * x, n + 1), .08), on); }); T(i, v3(5.9, -3.08, .5)); };
};
const existe: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), y = -1.35, x = (n: number) => 5.3 + n * .48, L = varetas(v, 1, '#ffffff', .024), M = varetas(v, 9, '#ffffff', .016), B = varetas(v, 1, TD, .06), R = varetas(v, 1, TC, .05), P = pontos(v, 2, TD, .16), O = pontos(v, 1, '#2c1f2c', .09), O2 = pontos(v, 1, TD, .14), T = placar(v, ['log₂ x + log₂ (x − 2) = 3', 'x(x − 2) = 8: x = 4 ou −2', 'existe só se x > 2', '−2 é descartado'], .35, '#ffffff', 12); L(0, v3(x(-3.2), y, 0), v3(x(5.8), y, 0)); for (let i = 0; i < 9; i++) M(i, v3(x(i - 3), y - .08, .02), v3(x(i - 3), y + .08, .02)); letreiros(v, Array.from({ length: 9 }, (_, i) => [`${i - 3}`.replace('-', '−'), x(i - 3), y - .3, .05] as [string, number, number, number]), .22, '#ffffff', {}, 2); v.ponto('a', () => v3(x(4), y + .1, .1)); v.ponto('b', () => v3(x(-2), y + .1, .1)); v.ponto('c', () => v3(x(2), y + .1, .1));
  return t => { po(t); const { i } = passos(t, 15, .6, 4); B(0, v3(x(2), y, .04), v3(x(5.8), y, .04), i >= 2 ? 1 : 0); O2(0, v3(x(2), y, .1), i >= 2 ? 1 : 0); O(0, v3(x(2), y, .22), i >= 2 ? 1 : 0); P(0, v3(x(4), y, .12), i >= 1 ? 1 : 0); P(1, v3(x(-2), y, .12), i >= 1 && i < 3 ? 1 : 0); R(0, v3(x(-2) - .22, y - .22, .24), v3(x(-2) + .22, y + .22, .24), i === 3 ? 1 : 0); T(i, v3(5.9, -2.75, .5)); };
};
const duas: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.2, -1.4] as P2, e: .46, X: [0, 8] as const, Y: [-3, 3] as const, numeros: false }, p = cartesiano(v, K), A = grafico(v, 150, TB, p, K.X, K.Y, .034), B = grafico(v, 150, TC, p, K.X, K.Y, .034), P = pontos(v, 1, TA, .11), Q = pontos(v, 2, '#ffffff', .1), T = placar(v, ['base 2: cresce', 'base 1/2: decresce'], .36, '#ffffff', 9); A(x => log2(x), .12); B(x => -log2(x), .12); P(0, no3(p(1, 0), .1)); let x = 4; v.ponto('a', () => no3(p(6, log2(6)), .1)); v.ponto('b', () => no3(p(6, -log2(6)), .1)); v.ponto('u', () => no3(p(1, 0), .1));
  return t => { po(t); x = 3.6 + 2.6 * sin(t * .5); Q(0, no3(p(x, log2(x)), .1)); Q(1, no3(p(x, -log2(x)), .1)); T(passos(t, 10, .4, 2).i, v3(5.9, -3.1, .55)); };
};
const sentido: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [4.2, -1.55] as P2, e: .46, X: [0, 8] as const, Y: [-3, 3] as const, numeros: false }, p = cartesiano(v, K), A = grafico(v, 150, TB, p, K.X, K.Y, .034), R = regiao(v, TD, p, K.X, K.Y, { opaco: .3, z: -.06 }), H = varetas(v, 1, TA, .026), D = varetas(v, 1, TA, .016), P = pontos(v, 1, TA, .1), T = placar(v, ['log₂ x < 2: de 0 até 4', 'base 1/2, log < −2: x > 4'], .34, '#ffffff', 12); let i0 = 0; letreiros(v, [['4', p(4, 0)[0] + .16, p(4, 0)[1] - .2, .08]], .24, '#ffffff', {}, 2); v.ponto('c', () => no3(p(4, i0 ? -2 : 2), .1)); v.ponto('r', () => no3(i0 ? p(6, .9) : p(2, -1.8))); v.ponto('h', () => no3(p(7.4, i0 ? -2 : 2)));
  return t => { po(t); const { i } = passos(t, 11, .3, 2); i0 = i; const s = i ? -1 : 1; A(x => s * log2(x), .12); R(i ? [[1, 0, -4]] : [[-1, 0, 4]]); H(0, no3(p(0, 2 * s), .05), no3(p(8, 2 * s), .05)); D(0, no3(p(4, 0), .07), no3(p(4, 2 * s), .07)); P(0, no3(p(4, 2 * s), .1)); T(i, v3(5.9, -3.12, .55)); };
};
const isolar: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), g = v.grupoVazio({ em: [5.9, -1.75, -.3], gira: [0, Math.PI / 2, 0] }); criatura(v, 'balanca', 2.9, { pai: g }, { relevo: .02, contorno: .35, lustro: 1 }); const T = placar(v, ['log₃ (x − 1) = 2', 'x − 1 = 3²', 'x = 10', 'confere: log₃ 9 = 2'], .4, '#ffffff', 10); v.ponto('b', () => v3(5.9, -.4, .2)); v.ponto('x', () => v3(4.85, -1.9, .4)); v.ponto('n', () => v3(6.95, -1.9, .4));
  return t => { po(t); T(passos(t, 14, .9, 4).i, v3(5.8, -3.05, .9)); };
};

export const funcaoLog: Mergulho = {
  id: 'summary-matematica-equacoes-e-funcoes-logaritmicas', materia: 'matematica', orgaos: ['balanca'], nome: 'A curva que sobe cansada',
  atos: [
    { trilho: 'A escada', quando: 'Ao dobrar o x', onde: 'Em log₂ x', titulo: ['Dobrou embaixo,', 'subiu um degrau.'], tom: 'ceu', lugar: teia, dura: 12, planos: plano, retrato: .5,
      texto: 'De 1 para 2, a altura sobe 1. De 2 para 4, sobe 1. De 4 para 8, sobe 1 de novo. Cada degrau tem a mesma altura, mas o dobro da largura. Por isso a curva do logaritmo sobe cada vez mais devagar, sem nunca parar. Para chegar à altura 20 seria preciso x = 1 milhão.',
      gancho: 'Existe log de qualquer número?', rotulos: [{ t: '(1, 0)', em: 'u', d: 4, nota: 'Toda curva de logaritmo passa aqui, em qualquer base.' }, { t: 'log₂ 4 = 2', em: 'm', d: 4, nota: 'A altura responde a pergunta: 2 elevado a quanto?' }, { t: 'log₂ 8 = 3', em: 'f', d: 4, nota: 'O dobro do anterior no x, só um a mais no y.' }] },
    { trilho: 'O filtro', quando: 'Antes de responder', onde: 'Na reta dos números', titulo: ['Duas respostas na conta.', 'Uma passa no filtro.'], tom: 'aurora', lugar: existe, dura: 15, planos: plano, retrato: .5,
      texto: 'log₂ x + log₂ (x − 2) = 3. Junte: log₂ [x(x − 2)] = 3, então x(x − 2) = 8. A conta dá 4 e −2. Mas o que está dentro de um log tem de ser positivo: x > 0 e x − 2 > 0, ou seja, x > 2. O −2 cai. Escreva a condição na primeira linha, antes de qualquer conta.',
      gancho: 'A base muda o desenho?', rotulos: [{ t: 'Serve: 4', em: 'a', d: 4, nota: 'log₂ 4 + log₂ 2 = 2 + 1 = 3. Confere na original.' }, { t: 'Não serve: −2', em: 'b', d: 4, nota: 'Daria log de número negativo, que não existe nos reais.' }, { t: 'x > 2', em: 'c', d: 4, nota: 'Bolinha aberta: com x = 2, um dos logs seria de zero.' }],
      previsao: { pergunta: 'Para log (x − 5) existir, é preciso…', opcoes: ['x > 0', 'x > 5'], certa: 1, porque: 'Quem tem de ser positivo é o conjunto x − 5.' } },
    { trilho: 'As duas bases', quando: 'Ao trocar 2 por 1/2', onde: 'Dos dois lados do eixo', titulo: ['Base maior que 1, sobe.', 'Entre 0 e 1, desce.'], tom: 'noite', lugar: duas, dura: 12, planos: plano, retrato: .5,
      texto: 'Com base 2, a curva sobe. Com base 1/2, desce: uma é o espelho da outra no eixo x. As duas passam por (1, 0) e nenhuma toca o eixo y, que é a assíntota. Lá perto do zero, a azul despenca e a rosa dispara. O x é sempre positivo; o y pode ser qualquer número.',
      gancho: 'E numa desigualdade?', rotulos: [{ t: 'Base 2', em: 'a', d: 4, nota: 'Número maior, logaritmo maior: a ordem se mantém.' }, { t: 'Base 1/2', em: 'b', d: 4, nota: 'Número maior, logaritmo menor: a ordem se inverte.' }, { t: '(1, 0)', em: 'u', d: 4, nota: 'O único ponto em que as duas curvas se encontram.' }] },
    { trilho: 'O sentido', quando: 'Ao tirar o log', onde: 'De uma desigualdade', titulo: ['Base pequena', 'vira o sinal.'], tom: 'campo', lugar: sentido, dura: 11, planos: plano, retrato: .5,
      texto: 'log₂ x < 2: a curva sobe, então x < 4. Mas não esqueça o filtro: 0 < x < 4. Com base 1/2, log x < −2 dá x > 4: o sinal virou, porque a curva desce. Na dúvida, desenhe a curva, trace a altura e veja de que lado ela está abaixo. O desenho não erra o sinal.',
      gancho: 'E uma equação simples?', rotulos: [{ t: 'Cruza em 4', em: 'c', d: 4, nota: 'A fronteira: aqui o logaritmo é exatamente o valor.' }, { t: 'Resposta', em: 'r', d: 4, nota: 'A faixa de x em que a curva está abaixo da linha.' }, { t: 'Altura', em: 'h', d: 4, nota: 'O valor com que se compara o logaritmo de x.' }],
      previsao: { pergunta: 'log₃ x < 1 tem solução…', opcoes: ['x < 3', '0 < x < 3'], certa: 1, porque: 'O x também precisa ser positivo para o log existir.' } },
    { trilho: 'A balança', quando: 'Ao desfazer o log', onde: 'Dos dois lados', titulo: ['Log de um lado?', 'Vire potência.'], tom: 'bancada', lugar: isolar, dura: 14, planos: plano, retrato: .5,
      texto: 'log₃ (x − 1) = 2. Pergunte: 3 elevado a 2 dá quanto? 9. Então x − 1 = 9 e x = 10. Se houver log de mesma base dos dois lados, iguale o que está dentro. Se as bases forem diferentes, mude para uma só. No fim, volte à equação original e teste: log₃ 9 = 2. Confere.',
      gancho: '', rotulos: [{ t: 'Igualdade', em: 'b', d: 4, nota: 'O que se faz de um lado precisa ser feito do outro.' }, { t: 'Com o log', em: 'x', d: 4, nota: 'A base vai para o outro lado como base da potência.' }, { t: 'Com o número', em: 'n', d: 4, nota: 'O 2 vira expoente: 3 elevado a 2 é igual a 9.' }] },
  ],
  fecho: 'Dentro do log, só positivo: escreva a condição antes. Base maior que 1 mantém o sinal; entre 0 e 1, inverte. E teste toda solução na original.',
};
