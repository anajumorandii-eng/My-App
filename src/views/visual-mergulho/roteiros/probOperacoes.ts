import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { moeda } from '../pecasSorte';
import { TA, TB, TC, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const moedas: Lugar = v => {
  const y = -2.9; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), M = Array.from({ length: 24 }, () => moeda(v, .36)), c = (n: number, j: number) => v3(4.35 + floor(n / 4) * 1.85 + j * .46, .0 - (n % 4) * .58, 0), T = placar(v, ['3 moedas: 8 resultados', 'nenhuma cara: 1 em 8', 'pelo menos uma cara: 1 − 1/8', '7/8'], .36, '#ffffff', 12), S = poligono(v, 4, TC, { opaco: .3, z: -.12 }); const R: boolean[][] = Array.from({ length: 8 }, (_, n) => [0, 1, 2].map(j => !((n >> j) & 1))); S(ret(c(7, 0).x - .26, c(7, 0).y - .26, 1.44, .52)); v.ponto('n', () => c(7, 1).setY(c(7, 1).y - .75)); v.ponto('a', () => c(0, 1).add(v3(0, .15, 0)));
  return t => { po(t); const r = passos(t, 14, .05, 4); R.forEach((l, n) => l.forEach((k, j) => M[n * 3 + j](k, c(n, j), 0, r.i === 1 && n !== 7 ? .7 : 1))); T(r.i, v3(5.9, y + .24, .9)); };
};
const urna: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), R = pontos(v, 3, TC, .17), A = pontos(v, 2, TB, .17), U = poligono(v, 4, '#ffffff', { opaco: .12, fio: .03, z: -.25 }), T = placar(v, ['1ª rosa: 3 em 5', 'sobram 4, e 2 são rosas', '2ª rosa: 2 em 4', '3/5 × 2/4 = 3/10'], .36, '#ffffff', 11), P: P2[] = [[4.5, -2.15], [4.95, -2.15], [5.4, -2.15], [4.72, -1.75], [5.18, -1.75]], F = placar(v, ['3/5', '2/4'], .4, TC, 3), F2 = placar(v, ['3/5', '2/4'], .4, TC, 3); U([[4.2, -2.4], [5.7, -2.4], [5.85, -1.0], [4.05, -1.0]]); A(0, v3(P[1][0], P[1][1], 0)); A(1, v3(P[4][0], P[4][1], 0)); R(2, v3(P[0][0], P[0][1], 0)); let k = [1, 1]; const em = (n: number) => v3(6.6 + n * .85, -1.15, .05); v.ponto('u', () => v3(4.95, -1.0, .1)); v.ponto('a', () => em(0).add(v3(0, .15, 0))); v.ponto('b', () => em(1).add(v3(0, .15, 0)));
  return t => { po(t); const { i, u } = passos(t, 14, .05, 4), q = (a: P2, n: number, s: number) => { const b = em(n); return v3(a[0] + (b.x - a[0]) * s, a[1] + (b.y - a[1]) * s + 1.2 * Math.sin(Math.PI * s), .05); }; k = [i === 0 ? Math.min(1, u * 1.5) : 1, i < 2 ? 0 : i === 2 ? Math.min(1, u * 1.5) : 1]; R(0, q(P[2], 0, k[0])); R(1, q(P[3], 1, k[1])); F(0, v3(6.6, -1.65, .1), k[0] === 1 ? 1 : 0); F2(1, v3(7.45, -1.65, .1), k[1] === 1 ? 1 : 0); T(i, v3(5.85, -2.9, .6)); };
};
const exame: Lugar = v => {
  const y = -3.1; chao(v, y - .1, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), D = pontos(v, 10, TC, .045), F = pontos(v, 99, TA, .045, {}, 8), S = pontos(v, 891, '#7fa8c8', .03, {}, 3), e = .0935, c = (n: number): P2 => [3.95 + (n % 40) * e, .1 - floor(n / 40) * e], T = placar(v, ['mil pessoas: 10 têm a doença', 'o exame acusa 9 das 10', 'e acusa por engano 99 das 990', '9 em 108: só 8%'], .34, '#ffffff', 12); let q = 3; for (let i = 0; i < 10; i++) D(i, no3(c(i), .05)); for (let i = 0; i < 99; i++) F(i, no3(c(40 + i), .05)); { let m = 0; for (let i = 10; i < 1000; i++) { if (i >= 40 && i < 139) continue; S(m++, no3(c(i), 0)); } } v.ponto('d', () => no3(c(4), .05)); v.ponto('f', () => no3(c(115), .05)); v.ponto('s', () => no3(c(500), .05));
  return t => { po(t); q = passos(t, 14, .9, 4).i; for (let i = 0; i < 10; i++) D(i, no3(c(i), .05), q > 0 && i === 9 ? .6 : 1.15); for (let i = 0; i < 99; i++) F(i, no3(c(40 + i), .05), q > 1 ? 1 : .55); T(q, v3(5.8, y + .2, .9)); };
};
const arvore: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), O: P2 = [4.1, -1.15], A: P2[] = [[5.6, -.55], [5.6, -1.9]], B: P2[] = [[7.1, -.2], [7.1, -.9], [7.1, -1.55], [7.1, -2.25]], L = varetas(v, 6, '#ffffff', .022), R = varetas(v, 4, TA, .035), P = pontos(v, 7, '#ffffff', .09), E = escritos(v, ['chove: 0,3', 'não: 0,7', 'atrasa: 0,5', 'não: 0,5', 'atrasa: 0,1', 'não: 0,9'], .22, '#ffffff', {}, 5), F = placar(v, ['0,15', '0,07'], .3, TA, 3), F2 = placar(v, ['0,15', '0,07'], .3, TA, 3), T = placar(v, ['no mesmo galho, multiplique', '0,3 × 0,5 = 0,15', '0,7 × 0,1 = 0,07', 'entre galhos, some: 0,22'], .34, '#ffffff', 12); const m = (a: P2, b: P2, d = .2): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + d]; A.forEach((a, i) => { L(i, no3(O, 0), no3(a, 0)); E(i, v3(...m(O, a, i ? -.25 : .28), .06)); }); B.forEach((b, i) => { L(2 + i, no3(A[i >> 1], 0), no3(b, 0)); E(2 + i, v3(...m(A[i >> 1], b, i % 2 ? -.2 : .2), .06)); }); [O, ...A, ...B].forEach((p, i) => P(i, no3(p, .03))); v.ponto('c', () => no3(A[0], .1)); v.ponto('a', () => no3(B[0], .1)); v.ponto('b', () => no3([B[2][0] + .1, B[2][1]], .1));
  return t => { po(t); const { i } = passos(t, 14, .05, 4), x = i !== 2 ? 1 : 0, y = i > 1 ? 1 : 0; R(0, no3(O, .03), no3(A[0], .03), x); R(1, no3(A[0], .03), no3(B[0], .03), x); R(2, no3(O, .03), no3(A[1], .03), y); R(3, no3(A[1], .03), no3(B[2], .03), y); F(0, v3(7.65, B[0][1], .1), i > 0 ? 1 : 0); F2(1, v3(7.65, B[2][1], .1), i > 1 ? 1 : 0); T(i, v3(5.8, -3.05, .55)); };
};
const aniversario: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.2, -2.4] as P2, e: .36, X: [0, 10] as const, Y: [0, 6] as const, numeros: false }, p = cartesiano(v, K), f = (n: number) => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; }, P = pontos(v, 51, TB, .05), L = varetas(v, 2, TA, .022), M = pontos(v, 1, TA, .12), T = placar(v, [10, 23, 40].map(n => `${n} pessoas: ${Math.round(f(n) * 100)}%`), .38, '#ffffff', 9), V = [10, 23, 40]; for (let n = 0; n <= 50; n++) P(n, no3(p(n / 5, f(n) * 6), .05)); let n = 23; letreiros(v, [['50%', p(0, 3)[0] - .32, p(0, 3)[1] - .1, .05], ['50 pessoas', p(9, 0)[0], p(9, 0)[1] - .3, .05]], .22, '#ffffff', {}, 4); v.ponto('m', () => no3(p(n / 5, f(n) * 6), .1)); v.ponto('z', () => no3(p(9.5, f(48) * 6), .05));
  return t => { po(t); const { i } = passos(t, 12, .7, 3); n = V[i]; const q = p(n / 5, f(n) * 6); M(0, no3(q, .1)); L(0, no3(p(n / 5, 0), .06), no3(q, .06)); L(1, no3(p(0, f(n) * 6), .06), no3(q, .06)); T(i, v3(5.8, -3.02, .55)); };
};

export const probOperacoes: Mergulho = {
  id: 'summary-matematica-operacoes-com-probabilidades', materia: 'matematica', orgaos: ['moeda'], nome: 'Somar, multiplicar, inverter',
  atos: [
    { trilho: 'O contrário', quando: 'Com três moedas', onde: 'Em oito trios', titulo: ['Pelo menos uma?', 'Conte nenhuma.'], tom: 'noite', lugar: moedas, dura: 14, planos: plano, retrato: .5,
      texto: 'Três moedas, oito resultados. Qual a chance de sair pelo menos uma cara? Não some 1/2 três vezes: daria 1,5, e chance maior que 1 não existe. Olhe o contrário: nenhuma cara é um trio só, 1/8. Todo o resto serve: 1 − 1/8 = 7/8. "Pelo menos um" pede 1 menos nenhum.',
      gancho: 'E quando se tira sem devolver?', rotulos: [{ t: 'Nenhuma cara', em: 'n', d: 4, nota: 'O único trio que não serve é o de três coroas.' }, { t: 'Três caras', em: 'a', d: 4, nota: 'Também serve: três caras são "pelo menos uma".' }],
      previsao: { pergunta: 'Com 2 moedas, pelo menos uma cara?', opcoes: ['3/4', '1'], certa: 0, porque: '1 − 1/2 × 1/2 = 3/4.' } },
    { trilho: 'A urna', quando: 'Sem repor a bola', onde: 'Da urna à mesa', titulo: ['A primeira muda', 'a segunda.'], tom: 'bancada', lugar: urna, dura: 14, planos: plano, retrato: .5,
      texto: 'Três bolas rosas e duas azuis. Tire duas, sem devolver. A primeira rosa: 3 em 5. Agora restam quatro bolas, e só duas rosas: 2 em 4. As duas rosas: 3/5 × 2/4 = 3/10. O segundo fator já conta com o primeiro. Se a bola voltasse para a urna, seria 3/5 × 3/5. Procure no enunciado: com ou sem reposição?',
      gancho: 'E um exame médico?', rotulos: [{ t: 'A urna', em: 'u', d: 4, nota: 'O total encolhe a cada bola: 5, depois 4.' }, { t: '1ª bola', em: 'a', d: 4, nota: 'Três rosas entre cinco: nada mudou ainda.' }, { t: '2ª bola', em: 'b', d: 4, nota: 'Duas rosas entre quatro: já sabe da primeira.' }] },
    { trilho: 'O exame', quando: 'Com resultado positivo', onde: 'Entre mil pessoas', titulo: ['Deu positivo.', 'Estou doente?'], tom: 'ceu', lugar: exame, dura: 14, planos: plano, retrato: .5,
      texto: 'Uma doença atinge 1 em cada 100. O exame acerta 90% das vezes. Deu positivo: a chance é 90%? Conte em mil pessoas. Das 10 doentes, acusa 9. Das 990 saudáveis, acusa 99 por engano. Positivos: 108, e só 9 doentes: 8%. Por isso, em doença rara, um positivo pede outro exame.',
      gancho: 'Há um desenho para isso?', rotulos: [{ t: 'Doentes: 10', em: 'd', d: 4, nota: 'Poucos: mesmo acertando 9, são só 9 positivos.' }, { t: 'Enganos: 99', em: 'f', d: 4, nota: 'Um décimo de muita gente ainda é muita gente.' }, { t: 'Negativos', em: 's', d: 4, nota: 'Pessoas saudáveis que o exame liberou, e acertou.' }] },
    { trilho: 'A árvore', quando: 'Com duas etapas', onde: 'Galho a galho', titulo: ['No galho, multiplique.', 'Entre galhos, some.'], tom: 'campo', lugar: arvore, dura: 14, planos: plano, retrato: .5,
      texto: 'Chove com chance 0,3. Se chove, o ônibus atrasa com 0,5; se não, com 0,1. Qual a chance de atrasar? Siga cada galho e multiplique: 0,3 × 0,5 = 0,15 e 0,7 × 0,1 = 0,07. São dois jeitos separados de atrasar: some, 0,22. Em cada bifurcação, as chances dos galhos somam 1. Use isso para conferir.',
      gancho: 'E em uma sala de aula?', rotulos: [{ t: 'Choveu', em: 'c', d: 4, nota: 'A partir daqui, as chances mudam de valor.' }, { t: 'Chove e atrasa', em: 'a', d: 4, nota: 'As duas coisas: o produto do galho inteiro.' }, { t: 'Seco e atrasa', em: 'b', d: 4, nota: 'O outro jeito de atrasar, sem nenhuma chuva.' }] },
    { trilho: 'O aniversário', quando: 'Em uma sala cheia', onde: 'Na curva', titulo: ['Vinte e três', 'já bastam.'], tom: 'aurora', lugar: aniversario, dura: 12, planos: plano, retrato: .5,
      texto: 'Quantas pessoas para que duas façam aniversário no mesmo dia, com chance maior que metade? Parece precisar de 183. Bastam 23. Calcule o contrário: todas em dias diferentes, 365/365 × 364/365 × 363/365… O produto cai depressa, porque 23 pessoas formam 253 pares. Cada par é uma nova chance de coincidir.',
      gancho: '', rotulos: [{ t: 'Neste ponto', em: 'm', d: 4, nota: 'A chance de pelo menos uma coincidência na sala.' }, { t: 'Quase certo', em: 'z', d: 4, nota: 'Perto de 50 pessoas, passa de 96 em cada 100.' }],
      previsao: { pergunta: 'Com 40 pessoas, a chance é perto de…', opcoes: ['11%', '89%'], certa: 1, porque: 'São 780 pares: quase sempre há coincidência.' } },
  ],
  fecho: 'Multiplique no mesmo galho, some entre galhos, e para "pelo menos um" calcule 1 menos nenhum.',
};
