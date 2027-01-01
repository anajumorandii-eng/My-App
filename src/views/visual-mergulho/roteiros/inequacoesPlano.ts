import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano, naJanela, regiao, retas } from '../pecasPlano';
import { roda } from './circunferenciaAnalitica';
import { TA, TB, TC, TD, meio, no3, poligono, regular, varetas, type P2 } from '../pecasPlana';

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), { min } = Math;
const C4 = { em: [5.9, -1.25] as P2, e: .5, X: [-4, 4] as const, Y: [-3, 3] as const }, J = { em: [4.35, -2.4] as P2, e: .55, X: [0, 6] as const, Y: [0, 5] as const };
type R3 = readonly [number, number, number];
/** Reta tracejada: a fronteira que não pertence à região. */
const tracejada = (v: Parameters<Lugar>[0], cor: string, p: (x: number, y: number) => P2, W: typeof C4 | typeof J) => { const L = varetas(v, 26, cor, .024); return (q: R3, k = 1) => { const s = naJanela(q, W.X, W.Y); for (let i = 0; i < 26; i++) if (s && k) L(i, no3(p(...meio(s[0], s[1], i / 26))), no3(p(...meio(s[0], s[1], (i + .58) / 26)))); else L(i, v3(), v3(0, .01, 0), 0); }; };

const metade: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, C4), r: R3 = [-1, 2, -2], F = regiao(v, TB, p, C4.X, C4.Y, { opaco: .34 }), R = retas(v, 1, TA, p, C4.X, C4.Y, .034), P = pontos(v, 1, '#ffffff', .11), T = placar(v, ['(0, 0): 0 ≥ 2 é falso', '(0, 2): 4 ≥ 2 é verdade'], .34, '#ffffff', 12), D: P2[] = [[0, 0], [0, 2]]; F([r]); R(0, r); let q = D[0]; v.ponto('q', () => no3(p(...q), .1)); v.ponto('r', () => no3(p(3, 2.5))); v.ponto('b', () => no3(p(-2.8, 1.6)));
  return t => { po(t); const { i, j, k, q: w } = passos(t, 9, .15, 2, .35); q = meio(D[i], D[j], k); P(0, no3(p(...q), .1)); T(w, v3(5.9, -3.08, .5)); };
};
const fronteira: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), p = cartesiano(v, C4), r: R3 = [1, 1, -1], F = regiao(v, TC, p, C4.X, C4.Y, { opaco: .32 }), R = retas(v, 1, TA, p, C4.X, C4.Y, .036), D = tracejada(v, TA, p, C4), P = pontos(v, 1, '#ffffff', .11), T = placar(v, ['x + y ≥ 1: a reta entra', 'x + y > 1: a reta fica fora'], .33, '#ffffff', 13); F([r]); P(0, no3(p(2, -1), .1)); v.ponto('p', () => no3(p(2, -1), .1)); v.ponto('b', () => no3(p(2.2, 1.8))); v.ponto('f', () => no3(p(-1.5, 2.5)));
  return t => { po(t); const { i } = passos(t, 9, .15, 2); R(0, r, i ? 0 : 1); D(r, i); T(i, v3(5.9, -3.08, .5)); };
};
const sistema: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), W = { em: [4.9, -2.05] as P2, e: .5, X: [-1, 6] as const, Y: [-1, 5] as const }, p = cartesiano(v, W), C: R3[] = [[1, 0, 0], [0, 1, 0], [-1, -1, 5], [-1, 0, 3]], F = regiao(v, TD, p, W.X, W.Y, { opaco: .42 }), R = [TB, TC, TA, '#ffffff'].map(c => retas(v, 1, c, p, W.X, W.Y, .03)), T = placar(v, ['x ≥ 0', 'x ≥ 0 e y ≥ 0', '… e x + y ≤ 5', '… e x ≤ 3'], .36, '#ffffff', 8); v.ponto('f', () => no3(p(1.3, 1.5))); v.ponto('a', () => no3(p(.8, 4.2))); v.ponto('v', () => no3(p(3, 2), .1));
  return t => { po(t); const { i } = passos(t, 14, .33, 4); F(C.slice(0, i + 1)); C.forEach((c, n) => R[n](0, c, n <= i ? 1 : 0)); T(i, v3(5.9, -3.05, .5)); };
};
const curvas: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), p = cartesiano(v, C4), A = regiao(v, TB, p, C4.X, C4.Y, { opaco: .36 }), L = [0, 1].map(() => tracejada(v, TB, p, C4)), D = poligono(v, 72, TC, { opaco: .4, fio: 0, esp: .02, z: -.03 }), O = roda(v, TC, .026), N = 29, B = poligono(v, N, TD, { opaco: .4, fio: 0, esp: .02, z: -.03 }), Q = varetas(v, N - 1, TD, .026), s3 = Math.sqrt(3), cx = regular(p(0, 0), 2 * C4.e, 72), T = placar(v, ['|x| < 2: uma faixa', 'x² + y² ≤ 4: um disco', 'y ≥ x²: dentro da parábola'], .33, '#ffffff', 13); const U = Array.from({ length: N }, (_, i) => { const x = s3 * (2 * i / (N - 1) - 1); return p(x, x * x); }); B(U); D(cx); let w = 0; v.ponto('b', () => no3(p(2, w === 1 ? 0 : 1.2))); v.ponto('d', () => no3(p(0, w === 2 ? 1.6 : .6))); v.ponto('f', () => no3(p(-3.1, -1.8)));
  return t => { po(t); const { i } = passos(t, 13, .05, 3); w = i; A([[1, 0, 2], [-1, 0, 2]], i === 0); L[0]([1, 0, 2], i ? 0 : 1); L[1]([1, 0, -2], i ? 0 : 1); D(cx, i === 1); O(p(0, 0), i === 1 ? 2 * C4.e : 0); B(U, i === 2); U.slice(1).forEach((u, n) => Q(n, no3(U[n]), no3(u), i === 2 ? 1 : 0)); T(i, v3(5.9, -3.08, .5)); };
};
const melhor: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), p = cartesiano(v, J), F = regiao(v, TD, p, J.X, J.Y, { opaco: .42 }), R = retas(v, 1, TA, p, J.X, J.Y, .036), P = pontos(v, 5, '#ffffff', .085), G = pontos(v, 1, TC, .13), V: P2[] = [[0, 0], [3, 0], [3, 2], [1, 4], [0, 4]], K = [6, 11, 13], T = placar(v, ['lucro 6: dá para subir', 'lucro 11: ainda dá', 'lucro 13: última ponta'], .33, '#ffffff', 11); F([[1, 0, 0], [0, 1, 0], [-1, -1, 5], [-1, 0, 3], [0, -1, 4]]); V.forEach((q, i) => P(i, no3(p(...q), .08))); let l = 6; v.ponto('m', () => no3(p(3, 2), .12)); v.ponto('f', () => no3(p(1.1, 1.2))); v.ponto('l', () => no3(p(min(5.5, l / 3), (l - 3 * min(5.5, l / 3)) / 2)));
  return t => { po(t); const { i, j, k, q } = passos(t, 12, .9, 3, .45); l = mistura(K[i], K[j], k); R(0, [3, 2, -l]); G(0, no3(p(3, 2), .12), l > 12.9 ? 1 : 0); T(q, v3(5.9, -3.05, .5)); };
};

export const inequacoesPlano: Mergulho = {
  id: 'summary-matematica-representacao-geometrica-de-inequacoes', materia: 'matematica', orgaos: [], nome: 'A região que obedece',
  atos: [
    { trilho: 'O teste', quando: 'Ao pintar um lado', onde: 'Da reta 2y = x + 2', titulo: ['A reta divide.', 'Um ponto decide.'], tom: 'ceu', lugar: metade, dura: 9, planos: plano, retrato: .5,
      texto: 'Uma equação desenha uma reta. Uma inequação pinta meio plano. Qual metade? Teste um ponto. Em 2y − x ≥ 2, a origem dá 0 ≥ 2: falso, então é o outro lado. Um ponto basta, porque todos do mesmo lado respondem igual. A origem é o teste mais fácil, desde que a reta não passe por ela.',
      gancho: 'E a própria reta, entra?', rotulos: [{ t: 'Ponto de teste', em: 'q', d: 4, nota: 'Troque x e y por ele e veja se a frase é verdade.' }, { t: 'Fronteira', em: 'r', d: 4, nota: 'Onde os dois lados da conta ficam iguais.' }, { t: 'Região', em: 'b', d: 4, nota: 'Todos os pontos que tornam a frase verdadeira.' }] },
    { trilho: 'A fronteira', quando: 'Ao ler o sinal', onde: 'Entre ≥ e >', titulo: ['Linha cheia entra.', 'Tracejada, não.'], tom: 'bancada', lugar: fronteira, dura: 9, planos: plano, retrato: .5,
      texto: 'Com ≥ ou ≤, os pontos da reta também servem: linha cheia. Com > ou <, não servem: tracejada. O ponto (2, −1) está na reta: soma exatamente 1. Ele obedece a x + y ≥ 1 e não a x + y > 1. Ao isolar, cuidado: multiplicar por número negativo vira o sinal. −y > x vira y < −x.',
      gancho: 'E com várias ao mesmo tempo?', rotulos: [{ t: '(2, −1)', em: 'p', d: 4, nota: 'Está bem em cima da fronteira: depende do sinal.' }, { t: 'Região', em: 'b', d: 4, nota: 'O lado em que a soma passa de 1, igual nos dois.' }, { t: 'Linha', em: 'f', d: 4, nota: 'Cheia quando a igualdade vale; tracejada se não.' }],
      previsao: { pergunta: '−2y < 6 é o mesmo que…', opcoes: ['y < −3', 'y > −3'], certa: 1, porque: 'Dividir por −2 inverte o sinal da desigualdade.' } },
    { trilho: 'O sistema', quando: 'Ao somar exigências', onde: 'Uma de cada vez', titulo: ['Cada regra', 'corta um pedaço.'], tom: 'campo', lugar: sistema, dura: 14, planos: plano, retrato: .5,
      texto: 'Um sistema pede todas as condições juntas. Comece com x ≥ 0: meio plano. Junte y ≥ 0: um quarto. Mais x + y ≤ 5: triângulo. Mais x ≤ 3: o canto sai, e sobra um quadrilátero. A resposta é só o que restou, a interseção. Se não restar nada, o sistema não tem solução.',
      gancho: 'E se a borda for curva?', rotulos: [{ t: 'O que sobrou', em: 'f', d: 4, nota: 'Obedece a todas as regras ligadas até aqui.' }, { t: 'x + y = 5', em: 'a', d: 4, nota: 'A terceira regra corta o quarto de plano na diagonal.' }, { t: '(3, 2)', em: 'v', d: 4, nota: 'Vértice: o encontro de duas das fronteiras.' }] },
    { trilho: 'As curvas', quando: 'Ao trocar a borda', onde: 'Por faixa, disco e taça', titulo: ['Mesma ideia,', 'outra borda.'], tom: 'noite', lugar: curvas, dura: 13, planos: plano, retrato: .5,
      texto: '|x| < 2 é estar a menos de 2 do eixo y: uma faixa em pé. Não são dois pontos, porque o y é livre. x² + y² ≤ 4 é estar a no máximo 2 da origem: o disco, com a borda. y ≥ x² é ficar acima da parábola, dentro da taça. O método é o mesmo: desenhe a borda e teste um ponto.',
      gancho: 'Para que serve na vida?', rotulos: [{ t: 'Borda', em: 'b', d: 4, nota: 'Na faixa ela fica fora; no disco e na taça, entra.' }, { t: 'Dentro', em: 'd', d: 4, nota: 'Um teste aqui torna verdadeira a desigualdade.' }, { t: 'Fora', em: 'f', d: 4, nota: 'Este ponto não obedece a nenhuma das três.' }] },
    { trilho: 'O melhor', quando: 'Ao planejar a fornada', onde: 'Com 5 horas de forno', titulo: ['O melhor resultado', 'mora numa ponta.'], tom: 'aurora', lugar: melhor, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma confeitaria faz x bolos e y tortas: até 3 bolos, até 4 tortas, 5 ao todo. Bolo dá 3 de lucro; torta, 2. A reta 3x + 2y = lucro sobe sem girar. Enquanto toca a região, dá para aumentar. O último contato é uma ponta: 3 bolos e 2 tortas, lucro 13. Então basta testar os vértices.',
      gancho: '', rotulos: [{ t: '3 bolos, 2 tortas', em: 'm', d: 4, nota: 'O último ponto da região que a reta do lucro toca.' }, { t: 'O que é possível', em: 'f', d: 4, nota: 'Todas as combinações que cabem nos limites.' }, { t: 'Reta do lucro', em: 'l', d: 4, nota: 'Todos os pontos dela dão exatamente o mesmo lucro.' }],
      previsao: { pergunta: 'Se bolo e torta dessem 1 e 3 de lucro, o melhor seria…', opcoes: ['3 bolos e 2 tortas', '1 bolo e 4 tortas'], certa: 1, porque: '1 + 12 = 13, contra 3 + 6 = 9.' } },
  ],
  fecho: 'Desenhe a borda, teste um ponto e pinte o lado certo. Num sistema, fica só o que obedece a tudo. Dividir por negativo inverte o sinal.',
};
