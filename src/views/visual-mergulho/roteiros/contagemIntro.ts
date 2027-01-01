import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { floor, sin, PI, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];

const lanche: Lugar = v => {
  const y = -3.1; chao(v, y, '#8a5a30', '#5e3a1c'); const po = poeira(v, 70, '#fff0d8', .016), X1 = [4.6, 7.1], F = ['maca', 'banana', 'limao'] as const, L = varetas(v, 8, '#ffffff', .022), B = ['pao-fatiado', 'ovo-inteiro'] as const; B.forEach((n, i) => criatura(v, n, i ? .5 : .62, { em: [X1[i], -.55, 0], gira: [0, i ? 0 : .5, 0] }, { contorno: .4, lustro: .6 })); const X2 = (i: number, j: number) => X1[i] + (j - 1) * .78; B.forEach((_, i) => F.forEach((n, j) => criatura(v, n, n === 'banana' ? .5 : .36, { em: [X2(i, j), -1.95, 0] }, { contorno: .4, lustro: .7 }))); const T = placar(v, ['2 salgados', '× 3 frutas', '2 × 3 = 6 lanches'], .38, '#ffffff', 9), N = escritos(v, ['1', '2', '3', '4', '5', '6'], .26, '#ffffff', {}, 1.5); let m = 6; v.ponto('a', () => v3(X1[0], -.25, .1)); v.ponto('b', () => v3(X2(1, 2), -1.7, .1)); v.ponto('c', () => v3((X1[0] + X2(0, 2)) / 2, -1.25, .05));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 3); m = i === 0 ? 0 : i === 1 ? floor(min(6, u * 8)) : 6; for (let a = 0; a < 2; a++) { L(6 + a, v3(5.85, .15, 0), v3(X1[a], -.2, 0)); for (let b = 0; b < 3; b++) { const n = a * 3 + b, on = n < m ? 1 : 0; L(n, v3(X1[a], -.88, 0), v3(X2(a, b), -1.68, 0), on); N(n, v3(X2(a, b), -2.4, .05), on); } } T(i, v3(5.85, y + .24, .9)); };
};
const cadeado: Lugar = v => {
  const y = -2.9; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), g = v.grupoVazio({ em: [5.8, -1.25, -.2] }); criatura(v, 'cadeado', 3.0, { pai: g }, { contorno: .4, lustro: .9, relevo: .02 }); const T = placar(v, ['1 roda: 10 senhas', '2 rodas: 100', '3 rodas: 1 000', '4 rodas: 10 000', '5 rodas: 100 000'], .42, '#ffffff', 8), S = varetas(v, 5, TA, .03); let n = 4; const x = (i: number) => 5.8 + (i - 2) * .245; v.ponto('r', () => v3(x(0), -1.55, .6)); v.ponto('u', () => v3(x(4), -1.55, .6));
  return t => { po(t); const { i, u } = passos(t, 15, .3, 5); n = i; for (let k = 0; k < 5; k++) S(k, v3(x(k) - .09, -2.22, .6), v3(x(k) + .09, -2.22, .6), k <= n ? 1 : 0); g.rotation.y = .12 * sin(t * .4); g.position.y = -1.25 + (u < .1 ? .04 * sin(u * 10 * PI) : 0); T(i, v3(5.85, y + .27, .8)); };
};
const ouOuE: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), A = v3(3.95, -.75, 0), M = v3(5.8, -.75, 0), B = v3(7.65, -.75, 0), arco = (a: typeof A, b: typeof A, h: number, u: number) => v3(a.x + (b.x - a.x) * u, a.y + h * sin(PI * u), 0), C = varetas(v, 5 * 16, '#ffffff', .02), D = varetas(v, 5 * 16, TD, .02), R = varetas(v, 32, TA, .035), Y = -2.05, a2 = v3(4.4, Y, 0), b2 = v3(7.2, Y, 0), H1 = [.45, 0, -.45], H2 = [.3, -.3], T = placar(v, ['ônibus E depois barco: 3 × 2 = 6', 'ônibus OU barco: 3 + 2 = 5'], .34, '#ffffff', 13); let c = 0; [A, M, B, a2, b2].forEach(p => poligono(v, 24, TB, { opaco: .95, z: .05 })(Array.from({ length: 24 }, (_, i): P2 => [p.x + .15 * Math.cos(i / 24 * 2 * PI), p.y + .15 * sin(i / 24 * 2 * PI)]))); H1.forEach((h, k) => { for (let s = 0; s < 16; s++) C(k * 16 + s, arco(A, M, h, s / 16), arco(A, M, h, (s + 1.03) / 16)); }); H2.forEach((h, k) => { for (let s = 0; s < 16; s++) C((3 + k) * 16 + s, arco(M, B, h, s / 16), arco(M, B, h, (s + 1.03) / 16)); }); [.5, .28, .05, -.2, -.45].forEach((h, k) => { for (let s = 0; s < 16; s++) D(k * 16 + s, arco(a2, b2, h, s / 16), arco(a2, b2, h, (s + 1.03) / 16)); }); v.ponto('e', () => v3(5.8, -.6, .1)); v.ponto('o', () => v3(5.8, Y + .48, .1));
  return t => { po(t); const { i, u } = passos(t, 12, .15, 2); c = floor(u * 5.99); for (let s = 0; s < 32; s++) { const k = s % 16; if (i === 0) { const [p, q, h] = s < 16 ? [A, M, H1[floor(c / 2)]] : [M, B, H2[c % 2]]; R(s, arco(p, q, h, k / 16).setZ(.04), arco(p, q, h, (k + 1.05) / 16).setZ(.04)); } else { const h = [.5, .28, .05, -.2, -.45][c % 5]; R(s, arco(a2, b2, h, s / 32).setZ(.04), arco(a2, b2, h, (s + 1.05) / 32).setZ(.04)); } } T(i, v3(5.8, -3.05, .55)); };
};
const restricao: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), X = [4.5, 5.85, 7.2], N = escritos(v, ['4', '3', '2'], .8, '#ffffff', {}, 1.4), S = poligono(v, 4, TA, { opaco: .2, fio: .04, z: .08 }), T = placar(v, ['a última decide o par: 2 ou 4', 'a primeira: sobraram 4', 'a do meio: sobraram 3', '4 × 3 × 2 = 24'], .34, '#ffffff', 12); X.forEach((x, i) => poligono(v, 4, [TB, TD, TC][i], { opaco: .35 })(ret(x, -1.1, 1.1, 1.3))); letreiros(v, [['centena', X[0], -2.0, .1], ['dezena', X[1], -2.0, .1], ['unidade', X[2], -2.0, .1]], .24, '#ffffff', {}, 4); let q = 2; v.ponto('u', () => no3([X[2], -.45], .1)); v.ponto('c', () => no3([X[0], -.45], .1)); v.ponto('d', () => no3([X[1], -.45], .1));
  return t => { po(t); const { i } = passos(t, 14, .9, 4); q = i; N(2, v3(X[2], -1.1, .15), 1); N(0, v3(X[0], -1.1, .15), i > 0 ? 1 : 0); N(1, v3(X[1], -1.1, .15), i > 1 ? 1 : 0); S(ret(X[[2, 0, 1, 1][q]], -1.1, 1.2, 1.4), q < 3); T(i, v3(5.85, -2.65, .6)); };
};
const complemento: Lugar = v => {
  const y = -3.0; chao(v, y - .2, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), e = .33, x0 = 4.2, y0 = .1, tem = (n: number) => floor(n / 10) === 7 || n % 10 === 7, C = [false, true].map(k => Array.from({ length: 100 }, (_, n) => n).filter(n => tem(n) === k).map(n => ({ n, P: poligono(v, 4, k ? TA : TB, { opaco: k ? .9 : .5, fio: .008 }) }))), c = (n: number): P2 => [x0 + (n % 10) * e, y0 - floor(n / 10) * e * .8], T = placar(v, ['de 00 a 99: 100 senhas', 'sem nenhum 7: 9 × 9 = 81', 'com algum 7: 100 − 81 = 19'], .32, '#ffffff', 11); C.flat().forEach(({ n, P }) => P(ret(...c(n), e * .9, e * .7))); v.ponto('l', () => no3(c(72), .1)); v.ponto('c', () => no3(c(17), .1)); v.ponto('s', () => no3(c(41), .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); C[1].forEach(({ n, P }) => P(ret(...c(n), e * .9, e * .7), i !== 1)); T(i, v3(5.75, y + .06, .9)); };
};

export const contagemIntro: Mergulho = {
  id: 'summary-matematica-introducao-as-tecnicas-de-contagem', materia: 'matematica', orgaos: ['pao-fatiado', 'ovo-inteiro', 'maca', 'banana', 'limao', 'cadeado'], nome: 'Contar sem listar',
  atos: [
    { trilho: 'O lanche', quando: 'Ao montar o prato', onde: 'Galho por galho', titulo: ['Cada escolha', 'abre outras.'], tom: 'bancada', lugar: lanche, dura: 12, planos: plano, retrato: .5,
      texto: 'Pão ou ovo, e depois uma fruta entre três. Quantos lanches? De cada salgado saem três galhos. Com dois salgados, seis pontas. Não precisa listar: multiplique o número de opções de cada etapa. É o princípio multiplicativo, e quase toda a contagem do vestibular sai dele.',
      gancho: 'E com muitas etapas?', rotulos: [{ t: '1ª etapa', em: 'a', d: 4, nota: 'Duas opções de salgado: dois galhos principais.' }, { t: '2ª etapa', em: 'b', d: 4, nota: 'Três frutas, sempre três, para qualquer salgado.' }, { t: 'Um caminho', em: 'c', d: 4, nota: 'Do começo até a ponta: um lanche completo.' }],
      previsao: { pergunta: '4 camisetas e 3 calças. Quantas roupas?', opcoes: ['7', '12'], certa: 1, porque: 'Cada camiseta combina com as 3 calças: 4 × 3.' } },
    { trilho: 'A senha', quando: 'Roda por roda', onde: 'No cadeado', titulo: ['Mais uma roda,', 'dez vezes mais.'], tom: 'noite', lugar: cadeado, dura: 15, planos: plano, retrato: .5,
      texto: 'Uma roda tem 10 dígitos. Duas têm 10 × 10 = 100 senhas. Cada roda nova multiplica por 10, não soma. Com cinco, 100 mil. Aqui o número pode repetir, então toda roda continua com 10 opções. Se não pudesse, seriam 10 × 9 × 8 × 7 × 6. Leia se o enunciado diz "distintos".',
      gancho: 'Sempre se multiplica?', rotulos: [{ t: 'Uma roda', em: 'r', d: 4, nota: 'Dez opções, e não nove: o zero também conta.' }, { t: 'A quinta', em: 'u', d: 4, nota: 'Sozinha, ela multiplica todo o resto por dez.' }] },
    { trilho: 'O ou e o e', quando: 'Ao escolher a rota', onde: 'No mapa', titulo: ['"E" multiplica.', '"Ou" soma.'], tom: 'campo', lugar: ouOuE, dura: 12, planos: plano, retrato: .5,
      texto: 'Três ônibus até a cidade do meio, e depois dois barcos até o fim: 3 × 2 = 6 viagens, porque você faz as duas etapas. Agora outro caso: para a mesma travessia, três ônibus ou dois barcos. Você usa só um: 3 + 2 = 5. Pergunte: faço as duas coisas, ou escolho uma delas?',
      gancho: 'E quando há uma exigência?', rotulos: [{ t: 'E depois', em: 'e', d: 4, nota: 'Todos passam por aqui: a viagem só acaba com as duas.' }, { t: 'Ou', em: 'o', d: 4, nota: 'Cinco linhas lado a lado: cada uma já é a viagem toda.' }],
      previsao: { pergunta: 'Um livro entre 5 romances ou 4 contos. Há…', opcoes: ['9 opções', '20 opções'], certa: 0, porque: 'É um livro só: 5 + 4.' } },
    { trilho: 'A exigência', quando: 'Com 1, 2, 3, 4 e 5', onde: 'Em três casas', titulo: ['Comece por quem', 'tem regra.'], tom: 'ceu', lugar: restricao, dura: 14, planos: plano, retrato: .5,
      texto: 'Números pares de três algarismos diferentes, com 1, 2, 3, 4 e 5. Comece pela casa que tem regra: a última, com 2 ou 4, duas opções. Sobram 4 para a primeira e 3 para a do meio: 24. Se você começar pela primeira, não sabe se gastou um par, e a conta trava. Se houver zero, ele não pode abrir o número.',
      gancho: 'E "pelo menos um"?', rotulos: [{ t: 'Primeiro', em: 'u', d: 4, nota: 'É a casa que tem regra: só serve o 2 ou o 4.' }, { t: 'Segundo', em: 'c', d: 4, nota: 'Cinco números, menos o que já foi usado na última.' }, { t: 'Terceiro', em: 'd', d: 4, nota: 'Cinco números, menos os dois que já foram usados.' }] },
    { trilho: 'O contrário', quando: 'Com "pelo menos"', onde: 'Em cem senhas', titulo: ['Conte o que', 'não serve.'], tom: 'aurora', lugar: complemento, dura: 12, planos: plano, retrato: .5,
      texto: 'Senhas de dois dígitos com pelo menos um 7. Dá para contar por casos, mas é fácil repetir o 77. Melhor contar o contrário: sem nenhum 7 são 9 × 9 = 81. O total é 100. Então 100 − 81 = 19. Quando ler "pelo menos um", pense no total menos nenhum.',
      gancho: '', rotulos: [{ t: 'Começa com 7', em: 'l', d: 4, nota: 'Dez senhas em linha, e a 77 está entre elas.' }, { t: 'Termina com 7', em: 'c', d: 4, nota: 'Mais dez, mas a 77 já tinha sido contada.' }, { t: 'Sem 7', em: 's', d: 4, nota: 'Nove opções em cada casa: 81 senhas ao todo.' }] },
  ],
  fecho: '"E" multiplica, "ou" soma. Comece pela casa que tem regra, e troque "pelo menos um" pelo total menos nenhum.',
};
