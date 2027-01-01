import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { corpo, estrada, placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { passos } from '../pecasCiclo';
import { pontos } from '../pecasOnda';
import { cartesiano, retas } from '../pecasPlano';
import { TA, TB, TC, TD, no3, polar, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, cos } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;
const J = { em: [4.05, -2.45] as P2, e: .54, X: [0, 7] as const, Y: [0, 5] as const }, C4 = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const };

const degraus: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, J), R = retas(v, 1, TA, p, J.X, J.Y, .036), H = varetas(v, 1, TB, .045), V = varetas(v, 1, TC, .045), D = [[0, 2], [2, 6], [4, 6]], f = (x: number) => 1 + .5 * x, T = placar(v, ['anda 2, sobe 1: m = 1/2', 'anda 4, sobe 2: m = 1/2', 'anda 2, sobe 1: m = 1/2'], .33, '#ffffff', 13); R(0, [.5, -1, 1]); let a = 2, b = 4; v.ponto('r', () => no3(p(6.5, f(6.5)))); v.ponto('h', () => no3(p((a + b) / 2, f(a)))); v.ponto('v', () => no3(p(b, (f(a) + f(b)) / 2)));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .6, 3, .35); a = mistura(D[i][0], D[j][0], k); b = mistura(D[i][1], D[j][1], k); H(0, no3(p(a, f(a)), .07), no3(p(b, f(a)), .07)); V(0, no3(p(b, f(a)), .07), no3(p(b, f(b)), .07)); T(q, v3(5.9, -3.05, .5)); };
};
const reduzida: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), p = cartesiano(v, C4), R = retas(v, 1, TA, p, C4.X, C4.Y, .036), N = pontos(v, 1, TC, .1), D = [[.5, 1], [2, 1], [-1, 1], [-1, -2]], T = placar(v, ['y = 0,5x + 1', 'y = 2x + 1', 'y = −x + 1', 'y = −x − 2'], .36, '#ffffff', 9); let m = 1, n = 1; v.ponto('n', () => no3(p(0, n), .1)); v.ponto('r', () => no3(p(-.9, -.9 * m + n)));
  return t => { po(t); const { i, j, k, q } = passos(t, 14, .9, 4, .35); m = mistura(D[i][0], D[j][0], k); n = mistura(D[i][1], D[j][1], k); R(0, [m, -1, n]); N(0, no3(p(0, n), .09)); T(q, v3(5.9, -3.08, .5)); };
};
const doisPontos: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [4.6, -2.05] as P2, e: .48, X: [-1, 7] as const, Y: [-1, 5] as const }, p = cartesiano(v, K), R = retas(v, 1, TA, p, K.X, K.Y, .034), P = pontos(v, 3, '#ffffff', .09), H = varetas(v, 1, TB, .034), V = varetas(v, 1, TC, .034), T = placar(v, ['m = (5 − 1) ÷ (3 − 1) = 2', 'y − 1 = 2(x − 1)', 'y = 2x − 1'], .35, '#ffffff', 11); P(0, no3(p(1, 1), .08)); P(1, no3(p(3, 5), .08)); H(0, no3(p(1, 1), .06), no3(p(3, 1), .06)); V(0, no3(p(3, 1), .06), no3(p(3, 5), .06)); v.ponto('a', () => no3(p(1, 1))); v.ponto('b', () => no3(p(3, 5))); v.ponto('c', () => no3(p(0, -1)));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); R(0, [2, -1, -1], i ? 1 : 0); P(2, no3(p(0, -1), .08), i === 2 ? 1 : 0); T(i, v3(5.9, -3.05, .5)); };
};
const corrida: Lugar = v => {
  const y = -2.62; chao(v, y - .03, '#5a5a62', '#3c3c44'); estrada(v, y - .01, .55, 1.0); const po = poeira(v, 80, '#ffffff', .016), e = .5, K = { em: [4.05, -2.0] as P2, e, X: [0, 8] as const, Y: [0, 5] as const, cada: 1, numeros: false }, p = cartesiano(v, K), A = corpo(v, 'carro', .8), R = varetas(v, 1, TA, .034), L = varetas(v, 1, '#ffffff', .012), P = pontos(v, 2, '#ffffff', .085), f = (k: number) => (6 + 3 * k) / 6, T = placar(v, ['0 km: R$ 6', '2 km: R$ 12', '4 km: R$ 18', '6 km: R$ 24', '8 km: R$ 30'], .32, '#ffffff', 8); let k = 4; P(0, no3(p(0, 1), .06)); v.ponto('n', () => no3(p(0, 1))); v.ponto('p', () => no3(p(k, f(k)))); v.ponto('c', () => v3(p(k, 0)[0], y + .25, .55));
  return t => { po(t); k = Math.min(8, fase(t, 14, .95) * 9.4); const q = p(k, f(k)); A.position.set(q[0], y, .55); R(0, no3(p(0, 1)), no3(q)); L(0, no3([q[0], y + .2], .1), no3(q, .04)); P(1, no3(q, .07)); T(Math.round(k / 2), v3(4.75, .05, .1), 1); };
};
const emPe: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), p = cartesiano(v, C4), R = retas(v, 1, TA, p, C4.X, C4.Y, .036), S = setor(v, TD), D = [0, 45, 80, 90, 135], T = placar(v, ['0°: m = 0', '45°: m = 1', '80°: m = 5,7', '90°: m não existe', '135°: m = −1'], .36, '#ffffff', 10); let a = 0; v.ponto('r', () => no3([C4.em[0] + 1.15 * cos(a), C4.em[1] + 1.15 * sin(a)])); v.ponto('a', () => no3(polar(C4.em, .5, a / 2)));
  return t => { po(t); const { i, j, k, q } = passos(t, 16, .33, 5, .35); a = (j ? mistura(D[i], D[j], k) : mistura(135, 180, k)) * G; R(0, [sin(a), -cos(a), 0]); S(C4.em, .5, 0, a); T(q, v3(5.9, -3.08, .5)); };
};

export const retaAnalitica: Mergulho = {
  id: 'summary-matematica-estudo-analitico-da-reta', materia: 'matematica', orgaos: ['carro'], nome: 'Quanto sobe, de onde parte',
  atos: [
    { trilho: 'O degrau', quando: 'Ao subir pela reta', onde: 'Em qualquer trecho', titulo: ['Degrau grande ou pequeno,', 'a mesma subida.'], tom: 'ceu', lugar: degraus, dura: 12, planos: plano, retrato: .5,
      texto: 'Escolha dois pontos da reta e monte um degrau: quanto anda e quanto sobe. Divida a subida pelo avanço: é o coeficiente angular, m. Aqui, 1 por 2 ou 2 por 4, sempre 1/2. É isso que faz dela uma reta: a inclinação é igual em todo trecho. Subida em cima, avanço embaixo; inverter é erro comum.',
      gancho: 'E onde ela começa?', rotulos: [{ t: 'Reta', em: 'r', d: 4, nota: 'Sobe meia unidade para cada uma que avança.' }, { t: 'Avanço', em: 'h', d: 4, nota: 'A diferença dos x: vai embaixo na divisão.' }, { t: 'Subida', em: 'v', d: 4, nota: 'A diferença dos y: vai em cima na divisão.' }] },
    { trilho: 'Os botões', quando: 'Ao mexer em m e n', onde: 'Em y = mx + n', titulo: ['m gira a reta.', 'n ergue a reta.'], tom: 'noite', lugar: reduzida, dura: 14, planos: plano, retrato: .5,
      texto: 'Na forma y = mx + n, cada número faz uma coisa. O m inclina: positivo sobe, negativo desce, maior fica mais em pé. O n diz onde ela corta o eixo y, porque ali x = 0. Mude m, e ela gira presa em n. Mude n, e ela sobe ou desce sem girar. Veio 2x + 3y − 6 = 0? Isole o y antes de ler m e n.',
      gancho: 'E se eu só tiver dois pontos?', rotulos: [{ t: 'n', em: 'n', d: 4, nota: 'O ponto (0, n): onde a reta cruza o eixo y.' }, { t: 'Reta', em: 'r', d: 4, nota: 'Da esquerda para a direita: sobe se m > 0.' }],
      previsao: { pergunta: 'Em 2x + y − 5 = 0, o coeficiente angular é…', opcoes: ['2', '−2'], certa: 1, porque: 'Isolando: y = −2x + 5.' } },
    { trilho: 'Dois pontos', quando: 'Ao montar a equação', onde: 'De (1, 1) a (3, 5)', titulo: ['Ache o m.', 'Use um dos pontos.'], tom: 'campo', lugar: doisPontos, dura: 12, planos: plano, retrato: .5,
      texto: 'Por dois pontos passa uma reta só. Primeiro, a inclinação: subiu 4 e andou 2, m = 2. Depois, escolha um dos pontos e escreva y − 1 = 2(x − 1). Arrume: y = 2x − 1. Confira com o outro ponto: 2 × 3 − 1 = 5. Bateu. Tanto faz qual ponto você usa: a equação final é a mesma.',
      gancho: 'E na vida, onde está essa reta?', rotulos: [{ t: '(1, 1)', em: 'a', d: 4, nota: 'O ponto usado na equação, mas poderia ser o outro.' }, { t: '(3, 5)', em: 'b', d: 4, nota: 'Serve para conferir se a equação está certa.' }, { t: '(0, −1)', em: 'c', d: 4, nota: 'O n apareceu sozinho: a reta corta o eixo em −1.' }] },
    { trilho: 'A corrida', quando: 'Ao ligar o taxímetro', onde: 'No trânsito', titulo: ['Parte de 6.', 'Sobe 3 por quilômetro.'], tom: 'tarde', lugar: corrida, dura: 14, planos: plano, retrato: .5,
      texto: 'Entrou no táxi: 6 reais, antes de andar. Cada quilômetro, mais 3. O preço é y = 3x + 6. O n é a bandeirada, o que se paga parado. O m é o preço do quilômetro, e tem unidade: reais por km. Em problemas, pergunte: o que existe quando x é zero? E quanto muda a cada 1 de x?',
      gancho: 'E as retas em pé?', rotulos: [{ t: 'Bandeirada: n', em: 'n', d: 4, nota: 'Seis reais com zero quilômetro: o ponto de partida.' }, { t: 'Preço', em: 'p', d: 4, nota: 'Sobe 3 reais a cada quilômetro rodado: é o m.' }, { t: 'Táxi', em: 'c', d: 4, nota: 'A distância percorrida por ele é o x da função.' }],
      previsao: { pergunta: 'Nessa tarifa, uma corrida de R$ 36 teve…', opcoes: ['10 km', '12 km'], certa: 0, porque: '36 − 6 = 30, e 30 ÷ 3 = 10. Dividir direto esquece a bandeirada.' } },
    { trilho: 'Em pé', quando: 'Ao girar até 90°', onde: 'Em torno da origem', titulo: ['Deitada, zero.', 'Em pé, não existe.'], tom: 'aurora', lugar: emPe, dura: 16, planos: plano, retrato: .5,
      texto: 'O m é a tangente do ângulo com o eixo x. Deitada, 0°, m = 0. Em 45°, 1. Em 80°, 5,7. Em 90°, o avanço é zero, e não se divide por zero: m não existe. A reta em pé se escreve x = número, sem y. A deitada, y = número. Passou de 90°, m fica negativo: a reta desce.',
      gancho: '', rotulos: [{ t: 'Reta', em: 'r', d: 4, nota: 'Gira em torno da origem, sem parar em 90 graus.' }, { t: 'Ângulo', em: 'a', d: 4, nota: 'Medido do eixo x até a reta, para o alto.' }] },
  ],
  fecho: 'Em y = mx + n, m é subida ÷ avanço e n é onde a reta corta o eixo y. Dois pontos bastam para achar os dois. Reta em pé é x = número.',
};
