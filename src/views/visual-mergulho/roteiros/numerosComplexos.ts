import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { cos, sin, PI, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const suspensa: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [5.8, -2.2] as P2, e: .36, X: [-5, 5] as const, Y: [-1, 6] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 70, TB, p, K.X, K.Y, .04), P = pontos(v, 2, TA, .12), T = placar(v, ['x² = 4: duas respostas', 'x² = 0: uma resposta', 'x² = −1: nenhuma na reta'], .36, '#ffffff', 12), C = [-4, 0, 1]; let c = 1; v.ponto('v', () => no3(p(0, c > -1 ? c : -1), .1)); v.ponto('e', () => no3(p(-4, 0), .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .35, 3, .35); c = mistura(C[i], C[j], k); G(x => x * x + c); const r = c <= 0 ? Math.sqrt(-c) : -1; P(0, no3(p(-Math.max(0, r), 0), .1), r >= 0 ? 1 : 0); P(1, no3(p(Math.max(0, r), 0), .1), r > .05 ? 1 : 0); T(i, v3(5.9, -2.98, .6)); };
};
const giro: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), c: P2 = [5.8, -1.2], R = .95, L = varetas(v, 2, '#ffffff', .018), A = varetas(v, 1, TA, .05), P = pontos(v, 1, TA, .14), Q = pontos(v, 4, '#ffffff', .07), D = varetas(v, 48, TB, .018), T = placar(v, ['1 × i = i', 'i × i = i² = −1', 'i³ = −i', 'i⁴ = 1: volta completa'], .38, '#ffffff', 11); L(0, v3(c[0] - 1.35, c[1], 0), v3(c[0] + 1.35, c[1], 0)); L(1, v3(c[0], c[1] - 1.3, 0), v3(c[0], c[1] + 1.3, 0)); for (let i = 0; i < 48; i++) D(i, v3(c[0] + R * cos(i / 48 * 2 * PI), c[1] + R * sin(i / 48 * 2 * PI), 0), v3(c[0] + R * cos((i + 1) / 48 * 2 * PI), c[1] + R * sin((i + 1) / 48 * 2 * PI), 0)); for (let i = 0; i < 4; i++) Q(i, v3(c[0] + R * cos(i * PI / 2), c[1] + R * sin(i * PI / 2), .05)); letreiros(v, [['1', c[0] + R + .22, c[1] + .2, .05], ['i', c[0] + .2, c[1] + R + .2, .05], ['−1', c[0] - R - .25, c[1] + .2, .05], ['−i', c[0] + .25, c[1] - R - .18, .05]], .32, '#ffffff', {}, 1.6); let a = PI; v.ponto('z', () => v3(c[0] + R * cos(a) * .55, c[1] + R * sin(a) * .55, .1)); v.ponto('r', () => v3(c[0] + 1.35, c[1] - .2, .05)); v.ponto('y', () => v3(c[0] - .1, c[1] + 1.3, .05));
  return t => { po(t); const { i, k } = passos(t, 14, .05, 4, .4), b = i + k; a = (b + 1) * PI / 2; const q = v3(c[0] + R * cos(a), c[1] + R * sin(a), .1); A(0, v3(c[0], c[1], .08), q); P(0, q); T(i, v3(5.85, -2.9, .6)); };
};
const soma: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [4.4, -2.3] as P2, e: .4, X: [0, 8] as const, Y: [0, 5] as const, numeros: true }, p = cartesiano(v, K), A = varetas(v, 2, TB, .045), B = varetas(v, 2, TC, .045), S = varetas(v, 1, TA, .055), P = pontos(v, 3, '#ffffff', .1), T = placar(v, ['(3 + i) + (2 + 3i)', 'reais: 3 + 2 = 5', 'imaginárias: 1 + 3 = 4', 'soma: 5 + 4i'], .36, '#ffffff', 11), o = p(0, 0); A(0, no3(o, .06), no3(p(3, 1), .06)); B(0, no3(o, .06), no3(p(2, 3), .06)); P(0, no3(p(3, 1), .08)); P(1, no3(p(2, 3), .08)); P(2, no3(p(5, 4), .08)); S(0, no3(o, .05), no3(p(5, 4), .05)); v.ponto('a', () => no3(p(3, 1), .1)); v.ponto('b', () => no3(p(2, 3), .1)); v.ponto('s', () => no3(p(5, 4), .1));
  return t => { po(t); const { i, u } = passos(t, 14, .9, 4), k = i === 0 ? Math.min(1, u * 1.5) : 1; B(1, no3(p(3, 1), .05), no3(p(3 + 2 * k, 1 + 3 * k), .05), .7); A(1, no3(p(2, 3), .05), no3(p(2 + 3 * k, 3 + k), .05), .7); T(i, v3(5.9, -2.98, .6)); };
};
const conjugado: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.5, -1.15] as P2, e: .36, X: [-1, 8] as const, Y: [-3, 3] as const, numeros: false }, p = cartesiano(v, K), L = varetas(v, 2, TB, .045), M = varetas(v, 1, TC, .045), P = pontos(v, 3, '#ffffff', .1), D = varetas(v, 1, TA, .02), H = varetas(v, 1, TA, .06), T = placar(v, ['z = 2 + i', 'conjugado: 2 − i', '(2 + i)(2 − i) = 4 + 1 = 5'], .36, '#ffffff', 12), o = p(0, 0); L(0, no3(o), no3(p(2, 1))); M(0, no3(o), no3(p(2, -1))); H(0, no3(o, .02), no3(p(5, 0), .02)); D(0, no3(p(2, 1)), no3(p(2, -1))); P(0, no3(p(2, 1), .08)); P(1, no3(p(2, -1), .08)); P(2, no3(p(5, 0), .08)); v.ponto('z', () => no3(p(2, 1), .1)); v.ponto('c', () => no3([p(2, -1)[0], p(2, -1)[1] - .75], .1)); v.ponto('m', () => no3(p(5, 0), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.75, .6)); };
};
const ciclo: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), K = [TA, TB, TC, TD], N = ['1', 'i', '−1', '−i'], X = (n: number) => 4.3 + (n % 4) * .95, Y = (n: number) => -.35 - floor(n / 4) * .7, H = poligono(v, 4, '#ffffff', { opaco: .9, fio: .03, z: -.05 }), T = placar(v, ['2027 dividido por 4: resto 3', 'então i²⁰²⁷ = i³', 'i²⁰²⁷ = −i'], .36, '#ffffff', 12); for (let n = 0; n < 12; n++) poligono(v, 4, K[n % 4], { opaco: .85, fio: .016 })([[X(n) - .4, Y(n) - .28], [X(n) + .4, Y(n) - .28], [X(n) + .4, Y(n) + .28], [X(n) - .4, Y(n) + .28]]); letreiros(v, Array.from({ length: 12 }, (_, n) => [`${n}`, X(n) - .25, Y(n) + .12, .08] as [string, number, number, number]), .15, '#3a2a14', {}, 1.5); letreiros(v, Array.from({ length: 12 }, (_, n) => [N[n % 4], X(n) + .08, Y(n) - .04, .08] as [string, number, number, number]), .32, '#14202c', {}, 1.6); v.ponto('u', () => v3(X(0), Y(0) + .2, .1)); v.ponto('c', () => v3(X(3), Y(0) + .2, .1)); v.ponto('q', () => v3(X(8), Y(8) - .8, .1));
  return t => { po(t); const { i } = passos(t, 24, .72, 12), x = X(i), y = Y(i); H([[x - .47, y - .35], [x + .47, y - .35], [x + .47, y + .35], [x - .47, y + .35]]); T(passos(t, 12, .9, 3).i, v3(5.8, -2.85, .6)); };
};

export const numerosComplexos: Mergulho = {
  id: 'summary-matematica-numeros-complexos', materia: 'matematica', nome: 'Sair da reta',
  atos: [
    { trilho: 'A falta', quando: 'Quando x² = −1', onde: 'Na parábola', titulo: ['A curva não toca', 'o chão.'], tom: 'ceu', lugar: suspensa, dura: 12, planos: plano, retrato: .5,
      texto: 'x² = 4 tem duas respostas, 2 e −2. x² = 0 tem uma. E x² = −1? Nenhum número da reta, ao quadrado, dá negativo. A parábola y = x² + 1 fica suspensa sobre o eixo. Em vez de desistir, criou-se um número novo: i, com i² = −1. Assim x² + 1 = 0 passa a ter duas soluções, i e −i.',
      gancho: 'Onde fica esse número?', rotulos: [{ t: 'O fundo', em: 'v', d: 4, nota: 'Acima do eixo: a curva nunca chega a zero.' }, { t: 'O eixo', em: 'e', d: 4, nota: 'Cruzar aqui é ter uma solução na reta real.' }] },
    { trilho: 'O giro', quando: 'Ao multiplicar por i', onde: 'No plano', titulo: ['Vezes i,', 'um quarto de volta.'], tom: 'noite', lugar: giro, dura: 14, planos: plano, retrato: .5,
      texto: 'Multiplicar por −1 leva o 1 ao −1: meia-volta. Então o que faz metade disso? Um quarto de volta. Esse é o i. Ele não está na reta: fica acima dela. Vezes i outra vez, meia-volta: i² = −1. De novo, −i. E na quarta vez, volta ao 1. O i não é um mistério; é um giro de 90 graus.',
      gancho: 'E somar complexos?', rotulos: [{ t: 'A seta', em: 'z', d: 4, nota: 'Gira 90 graus a cada multiplicação por i.' }, { t: 'Eixo real', em: 'r', d: 4, nota: 'A reta que você já conhece, com todos os reais.' }, { t: 'Eixo imaginário', em: 'y', d: 4, nota: 'Os múltiplos de i, em pé sobre a reta real.' }],
      previsao: { pergunta: 'i × i é…', opcoes: ['1', '−1'], certa: 1, porque: 'Dois quartos de volta são meia-volta.' } },
    { trilho: 'A soma', quando: 'Ao juntar dois', onde: 'Lado a lado', titulo: ['Real com real.', 'i com i.'], tom: 'campo', lugar: soma, dura: 14, planos: plano, retrato: .5,
      texto: 'O número 3 + i é um ponto: 3 para o lado, 1 para cima. Somar 2 + 3i é andar mais 2 para o lado e 3 para cima: 5 + 4i. Cada parte cuida da sua. Por isso dois complexos só são iguais quando as duas partes são iguais: a + bi = 5 + 4i obriga a = 5 e b = 4. Uma igualdade vale por duas equações.',
      gancho: 'E para dividir?', rotulos: [{ t: '3 + i', em: 'a', d: 4, nota: 'Parte real 3 e parte imaginária 1, sem o i.' }, { t: '2 + 3i', em: 'b', d: 4, nota: 'Parte real 2 e parte imaginária 3, sem o i.' }, { t: '5 + 4i', em: 's', d: 4, nota: 'A diagonal do paralelogramo formado pelos dois.' }] },
    { trilho: 'O espelho', quando: 'Para tirar o i de baixo', onde: 'No eixo real', titulo: ['O reflexo', 'apaga o i.'], tom: 'aurora', lugar: conjugado, dura: 12, planos: plano, retrato: .5,
      texto: 'O conjugado de 2 + i é 2 − i: o reflexo no eixo real. Multiplique os dois: 4 − i² = 4 + 1 = 5. O i sumiu, e sobrou um real. É assim que se divide: para 1/(2 + i), multiplique em cima e embaixo por 2 − i, e dá (2 − i)/5. Atenção ao sinal: −i² é +1, e é aí que mais se erra.',
      gancho: 'E i elevado a 2027?', rotulos: [{ t: '2 + i', em: 'z', d: 4, nota: 'O número original, um passo acima da reta.' }, { t: '2 − i', em: 'c', d: 4, nota: 'O conjugado: só a parte imaginária troca de sinal.' }, { t: 'Produto: 5', em: 'm', d: 4, nota: 'Cai sempre na reta real, e vale 2² + 1² = 5.' }],
      previsao: { pergunta: '(3 + 2i)(3 − 2i) é…', opcoes: ['5', '13'], certa: 1, porque: '9 − 4i² = 9 + 4 = 13.' } },
    { trilho: 'O ciclo', quando: 'Com expoente enorme', onde: 'Em quatro colunas', titulo: ['De quatro em quatro,', 'tudo se repete.'], tom: 'bancada', lugar: ciclo, dura: 12, planos: plano, retrato: .5,
      texto: 'As potências de i dão voltas: 1, i, −1, −i, e de novo 1. Repetem-se de quatro em quatro. Para i²⁰²⁷, divida o expoente por 4: 2027 = 4 × 506 + 3. As 506 voltas não mudam nada; vale o resto. i³ = −i. Resto 0 dá 1, resto 1 dá i, resto 2 dá −1, resto 3 dá −i.',
      gancho: '', rotulos: [{ t: 'Resto 0', em: 'u', d: 4, nota: 'Na primeira coluna, toda potência de i vale 1.' }, { t: 'Resto 3', em: 'c', d: 4, nota: 'A coluna dos expoentes 3, 7, 11… e também do 2027.' }, { t: 'O expoente', em: 'q', d: 4, nota: 'O número pequeno em cada ficha é o expoente.' }] },
  ],
  fecho: 'O i é um quarto de volta: duas vezes dá −1, quatro vezes dá 1. Some parte com parte e use o conjugado para dividir.',
};
