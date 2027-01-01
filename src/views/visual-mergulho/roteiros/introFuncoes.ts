import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, regiao, retas } from '../pecasPlano';
import { conjuntos, grafico } from '../pecasFuncao';
import { roda } from './circunferenciaAnalitica';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { sin, sqrt, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const C4 = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const }, J = { em: [4.4, -2.3] as P2, e: .52, X: [0, 7] as const, Y: [0, 5] as const };
const colina = (x: number) => 2.6 + 1.5 * sin((x - 1) * .95 - .6) + .22 * (x - 1);

const feira: Lugar = v => {
  chao(v, -3.3, '#6a5238', '#46341f'); const po = poeira(v, 80, '#ffe8c8', .016), A: P2[] = [[4.5, -.35], [4.5, -1.3], [4.5, -2.25]], B: P2[] = [[7.4, -.35], [7.4, -1.3], [7.4, -2.25]], F = conjuntos(v, A, B, { cores: [TB, TC], raio: [.72, 1.5], flechas: 3, cor: TA, bolas: false }), g = (['banana', 'maca', 'limao'] as const).map((n, i) => { const q = v.grupoVazio({ em: [A[i][0], A[i][1], .1] }); criatura(v, n, [1.05, .74, .62][i], { pai: q }, { contorno: .4, lustro: .7 }); return q; }), T = placar(v, ['uma fruta, uma massa'], .34, '#ffffff', 11); letreiros(v, [['120 g', B[0][0], B[0][1], .1], ['150 g', B[1][0], B[1][1], .1], ['70 g', B[2][0], B[2][1], .1]], .25, '#ffffff', {}, 4); v.ponto('a', () => no3([A[0][0], A[0][1] + .25])); v.ponto('b', () => no3([B[0][0], B[0][1] + .2])); v.ponto('f', () => no3([5.95, A[1][1]]));
  return t => { po(t); g.forEach((q, i) => { q.rotation.y = t * .35 + i; }); const u = fase(t, 9, .6) * 4.2; A.forEach((a, i) => F(i, a, B[i], min(1, Math.max(0, u - i * .8)), .48)); T(0, v3(5.9, -3.12, .5)); };
};
const reta: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, C4), G = grafico(v, 90, TB, p, C4.X, C4.Y), O = roda(v, TC), L = retas(v, 1, TA, p, C4.X, C4.Y, .024), P = pontos(v, 2, '#ffffff', .1), T = placar(v, ['um corte: é função', 'dois cortes: não é'], .36, '#ffffff', 10), f = (x: number) => .4 * x * x - 1.5; let x = 0, y = 0; v.ponto('r', () => no3(p(x, 2.7))); v.ponto('p', () => no3(p(x, y), .1)); v.ponto('g', () => no3(p(-2.1, i0 ? .9 : f(-2.1)))); let i0 = 0;
  return t => { po(t); const { i } = passos(t, 14, .9, 2); i0 = i; x = 1.5 * sin(t * .9); G(f, -3.3, 3.3, i ? 0 : 1); O(p(0, 0), i ? 2.3 * C4.e : 0); L(0, [1, 0, -x]); const w = sqrt(2.3 * 2.3 - x * x); y = i ? w : f(x); P(0, no3(p(x, y), .12)); P(1, no3(p(x, -w), .12), i); T(i, v3(5.9, -3.1, .5)); };
};
const sombras: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), p = cartesiano(v, J), G = grafico(v, 90, TA, p, J.X, J.Y), D = varetas(v, 1, TB, .05), I = varetas(v, 1, TC, .05), L = varetas(v, 2, '#ffffff', .012), P = pontos(v, 1, '#ffffff', .1), T = placar(v, ['domínio: de 1 a 6', 'imagem: de 1,8 a 4,5'], .35, '#ffffff', 11); G(colina, 1, 6); let lo = 9, hi = 0; for (let i = 0; i <= 200; i++) { const y = colina(1 + i / 40); lo = min(lo, y); hi = Math.max(hi, y); } D(0, no3(p(1, 0), .07), no3(p(6, 0), .07)); I(0, no3(p(0, lo), .07), no3(p(0, hi), .07)); let x = 2; v.ponto('d', () => no3(p(4.9, 0))); v.ponto('i', () => no3(p(0, hi))); v.ponto('p', () => no3(p(x, colina(x)), .1));
  return t => { po(t); x = 3.5 + 2.5 * sin(t * .55); const y = colina(x); P(0, no3(p(x, y), .1)); L(0, no3(p(x, y)), no3(p(x, 0))); L(1, no3(p(x, y)), no3(p(0, y))); T(passos(t, 10, .2, 2).i, v3(5.9, -3.02, .5)); };
};
const proibidos: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.65, -1.75] as P2, e: .5, X: [-1, 7] as const, Y: [-1, 4] as const }, p = cartesiano(v, K), G = grafico(v, 110, TB, p, K.X, K.Y), F = regiao(v, TC, p, K.X, K.Y, { opaco: .3 }), L = varetas(v, 18, TC, .018), P = pontos(v, 1, TA, .11), T = placar(v, ['√(x − 2): só x ≥ 2', '1/(x − 2): x ≠ 2'], .36, '#ffffff', 11); let i0 = 0; v.ponto('f', () => no3(p(i0 ? 3 : 5, i0 ? 1 : sqrt(3)))); v.ponto('b', () => no3(p(i0 ? 2 : .5, i0 ? 3.3 : 1.6)));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 2); i0 = i; if (i) G(x => 1 / (x - 2), -1, 7); else G(x => sqrt(x - 2), 2, 2 + 5 * min(1, u / .5)); F([[-1, 0, 2]], i === 0); for (let n = 0; n < 18; n++) L(n, no3(p(2, -1 + n * 5 / 18)), no3(p(2, -1 + (n + .55) * 5 / 18)), i); P(0, no3(p(2, 0), .1), 1 - i); T(i, v3(5.9, -3.05, .5)); };
};
const sobra: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), A: P2[] = [-.45, -1.25, -2.05].map(y => [4.5, y]), B: P2[] = [-.2, -.9, -1.6, -2.3].map(y => [7.3, y]), F = conjuntos(v, A, B, { cores: [TB, TC], raio: [.66, 1.45], flechas: 3, cor: TA }), T = placar(v, ['contradomínio: 2, 4, 6, 8', 'imagem: 2, 4, 6'], .34, '#ffffff', 12); letreiros(v, [...A.map((a, i) => [`${i + 1}`, a[0] - .28, a[1], .05] as [string, number, number, number]), ...B.map((b, i) => [`${2 * i + 2}`, b[0] + .28, b[1], .05] as [string, number, number, number])], .26, '#ffffff', {}, 2); v.ponto('a', () => no3([4.5, A[0][1] + .1])); v.ponto('b', () => no3([7.3, B[3][1]])); v.ponto('f', () => no3([5.9, (A[1][1] + B[1][1]) / 2]));
  return t => { po(t); const u = fase(t, 10, .6) * 4.2; A.forEach((a, i) => F(i, a, B[i], min(1, Math.max(0, u - i * .7)))); T(passos(t, 10, .6, 2).i, v3(5.9, -3.08, .5)); };
};

export const introFuncoes: Mergulho = {
  id: 'summary-matematica-introducao-as-funcoes', materia: 'matematica', orgaos: ['banana', 'maca', 'limao'], nome: 'Uma entrada, uma saída',
  atos: [
    { trilho: 'A feira', quando: 'Ao pôr na balança', onde: 'Na banca de frutas', titulo: ['Cada fruta', 'tem uma massa.'], tom: 'bancada', lugar: feira, dura: 10, planos: plano, retrato: .5,
      texto: 'Ponha uma fruta na balança e sai um número. A banana não pesa 120 g e 200 g ao mesmo tempo: é uma saída só. Isso é função: cada entrada tem exatamente uma saída. Duas frutas podem ter a mesma massa, sem problema. O que não pode é uma fruta com duas massas, ou uma sem nenhuma.',
      gancho: 'Dá para ver isso num gráfico?', rotulos: [{ t: 'Entradas: domínio', em: 'a', d: 4, nota: 'Tudo o que pode ser posto na balança. Nada sobra.' }, { t: 'Saídas', em: 'b', d: 4, nota: 'O número que a regra devolve para cada entrada.' }, { t: 'Regra', em: 'f', d: 4, nota: 'De cada entrada sai uma flecha, e só uma. Sempre.' }] },
    { trilho: 'A reta em pé', quando: 'Ao varrer o gráfico', onde: 'Da esquerda à direita', titulo: ['Cortou duas vezes?', 'Não é função.'], tom: 'ceu', lugar: reta, dura: 14, planos: plano, retrato: .5,
      texto: 'Passe uma reta em pé pelo gráfico. Ela representa um x. Se cortar o desenho uma vez, aquele x tem um y só. Na parábola, é sempre assim: função. Na circunferência, um mesmo x dá dois y: não é. Basta um lugar com dois cortes para reprovar. Reta em pé, e não deitada: a deitada testa outra coisa.',
      gancho: 'E de onde até onde vai o gráfico?', rotulos: [{ t: 'Um valor de x', em: 'r', d: 4, nota: 'A reta vertical reúne todos os pontos com esse x.' }, { t: 'Corte', em: 'p', d: 4, nota: 'O y que corresponde ao x escolhido na reta.' }, { t: 'Gráfico', em: 'g', d: 4, nota: 'Cada ponto dele é um par: entrada e saída.' }],
      previsao: { pergunta: 'x = y² define y como função de x?', opcoes: ['sim', 'não'], certa: 1, porque: 'x = 4 daria y = 2 e y = −2.' } },
    { trilho: 'As sombras', quando: 'Ao iluminar a curva', onde: 'De cima e de lado', titulo: ['Embaixo, domínio.', 'Ao lado, imagem.'], tom: 'campo', lugar: sombras, dura: 12, planos: plano, retrato: .5,
      texto: 'Imagine uma luz vinda de cima: a sombra da curva no eixo x é o domínio, todos os x usados. Agora a luz vem de lado: a sombra no eixo y é a imagem, todos os y atingidos. Leia nessa ordem: esquerda e direita para o domínio, mais baixo e mais alto para a imagem. O máximo pode estar no meio da curva.',
      gancho: 'E quando a conta não deixa?', rotulos: [{ t: 'Domínio', em: 'd', d: 4, nota: 'A sombra no eixo x. Vai da ponta à outra ponta.' }, { t: 'Imagem', em: 'i', d: 4, nota: 'A sombra no eixo y, do ponto mais baixo ao mais alto.' }, { t: 'Ponto', em: 'p', d: 4, nota: 'Desce até o seu x e vai de lado até o seu y.' }] },
    { trilho: 'Os proibidos', quando: 'Ao procurar o domínio', onde: 'Em raiz e em fração', titulo: ['Raiz não aceita negativo.', 'Fração não aceita zero.'], tom: 'aurora', lugar: proibidos, dura: 12, planos: plano, retrato: .5,
      texto: 'Se ninguém disser o domínio, ele é tudo que a conta permite. Raiz quadrada: o de dentro tem de ser maior ou igual a zero. Em √(x − 2), x ≥ 2. Fração: o de baixo não pode zerar. Em 1/(x − 2), só o 2 fica fora. Raiz no denominador junta as duas: o de dentro tem de ser maior que zero.',
      gancho: 'E as saídas que ninguém usa?', rotulos: [{ t: 'Função', em: 'f', d: 4, nota: 'Só existe onde a conta pode ser feita. Nada além.' }, { t: 'Proibido', em: 'b', d: 4, nota: 'Nenhum ponto do gráfico pode ter esse x. Nenhum.' }],
      previsao: { pergunta: 'O domínio de 1/√(x − 5) é…', opcoes: ['x ≥ 5', 'x > 5'], certa: 1, porque: 'Com x = 5, a raiz dá zero, e zero não divide.' } },
    { trilho: 'A sobra', quando: 'Ao ver quem ficou só', onde: 'Do lado das saídas', titulo: ['Contradomínio é a lista.', 'Imagem é a usada.'], tom: 'noite', lugar: sobra, dura: 10, planos: plano, retrato: .5,
      texto: 'A regra é dobrar. As entradas são 1, 2 e 3. A lista de saídas permitidas, o contradomínio, traz 2, 4, 6 e 8. O 8 não recebe flecha: está no contradomínio, mas fora da imagem. A imagem é só o que foi atingido. Do lado das entradas, sobrar não pode; do lado das saídas, pode.',
      gancho: '', rotulos: [{ t: 'Domínio', em: 'a', d: 4, nota: 'Todo elemento daqui precisa soltar uma flecha.' }, { t: '8: sem flecha', em: 'b', d: 4, nota: 'Permitido na lista, mas nenhuma entrada chega nele.' }, { t: 'f(x) = 2x', em: 'f', d: 4, nota: 'A regra que leva cada entrada à sua saída. Uma só.' }] },
  ],
  fecho: 'Função: cada entrada, exatamente uma saída. No gráfico, a reta em pé corta uma vez só. Domínio é o que entra; imagem é o que de fato sai.',
};
