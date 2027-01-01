import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { corpo, estrada, placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { abs } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Reta numérica: devolve a posição de cada valor. */
const reta = (v: Parameters<Lugar>[0], y: number, m: number, e: number, numeros = true) => { const x = (n: number) => 5.85 + n * e, L = varetas(v, 2 * m + 2, '#ffffff', .018); L(0, v3(x(-m - .4), y, 0), v3(x(m + .4), y, 0)); for (let n = -m; n <= m; n++) L(n + m + 1, v3(x(n), y - .07, 0), v3(x(n), y + .07, 0)); if (numeros) letreiros(v, Array.from({ length: 2 * m + 1 }, (_, i) => [`${i - m}`.replace('-', '−'), x(i - m), y - .26, .05] as [string, number, number, number]), .22, '#ffffff', {}, 1.6); return x; };

const distancia: Lugar = v => {
  const y = -2.35; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014); estrada(v, y + .02, 0, 1.0); const C = corpo(v, 'carro', 1.1, [5, y + .25, 0], { contorno: .4, lustro: .8 }), x = reta(v, -.95, 5, .37), L = varetas(v, 2, TA, .06), P = pontos(v, 2, TC, .1), T = placar(v, ['|−4| = 4', '|4| = 4', 'distância não tem sinal'], .36, '#ffffff', 11); L(0, v3(x(0), -.95, .06), v3(x(-4), -.95, .06)); L(1, v3(x(0), -.95, .06), v3(x(4), -.95, .06)); P(0, v3(x(-4), -.95, .1)); P(1, v3(x(4), -.95, .1)); v.ponto('a', () => v3(x(-4), -.85, .1)); v.ponto('b', () => v3(x(4), -.85, .1)); v.ponto('o', () => v3(x(0), -.85, .1));
  return t => { po(t); C.position.x = x(4 * Math.sin(t * .35)); T(passos(t, 12, .9, 3).i, v3(5.8, y + .2, 1.6)); };
};
const dobra: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), K = { em: [5.8, -1.45] as P2, e: .34, X: [-5, 5] as const, Y: [-3, 4] as const, numeros: false }, p = cartesiano(v, K), G = grafico(v, 60, TB, p, K.X, K.Y, .04), H = grafico(v, 30, TC, p, K.X, K.Y, .022, .04), T = placar(v, ['y = x − 1', 'o que era negativo sobe', 'y = |x − 1|'], .38, '#ffffff', 10), P = pontos(v, 1, TA, .12); let k = 1; P(0, no3(p(1, 0), .1)); v.ponto('v', () => no3(p(1, 0), .1)); v.ponto('d', () => no3(p(4, 3), .1)); v.ponto('e', () => no3(p(-2, 3 * (2 * k - 1)), .1));
  return t => { po(t); const s = passos(t, 12, .9, 3, .5), w = [0, .5, 1]; k = s.i === 2 && s.j === 0 ? mistura(1, 0, s.k) : mistura(w[s.i], w[s.j], s.k); G(x => x >= 1 ? x - 1 : (x - 1) * (1 - 2 * k)); H(x => x - 1, -2, 1); T(s.i, v3(5.9, -2.95, .6)); };
};
const equacao: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), y = -1.3, x = reta(v, y, 8, .245), P = pontos(v, 3, TA, .12), A = varetas(v, 40, TB, .028), T = placar(v, ['|x − 2| = 5', 'x − 2 = 5: x = 7', 'x − 2 = −5: x = −3'], .38, '#ffffff', 10); P(0, v3(x(2), y, .08)); [7, -3].forEach((n, i) => P(i + 1, v3(x(n), y, .08), 1)); v.ponto('c', () => v3(x(2), y + .1, .1)); v.ponto('a', () => v3(x(-3), y + .1, .1)); v.ponto('b', () => v3(x(7), y + .1, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); [1, -1].forEach((s, j) => { for (let n = 0; n < 20; n++) { const f = (u: number) => v3(x(2 + s * 5 * u), y + .75 * Math.sin(Math.PI * u), .05); A(j * 20 + n, f(n / 20), f((n + 1) / 20), i === 0 || i === j + 1 ? 1 : .35); } }); T(i, v3(5.9, -2.55, .6)); };
};
const faixa: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), Y = [-.65, -1.95], X = Y.map(y => reta(v, y, 5, .37)), x = X[0], D = varetas(v, 1, TA, .075), F = varetas(v, 2, TC, .075), O = pontos(v, 4, '#ffffff', .1), I = pontos(v, 4, '#24443a', .062), T = placar(v, ['|x| < 3: entre −3 e 3', '|x| > 3: abaixo de −3 ou acima de 3', '"menor" é e; "maior" é ou'], .33, '#ffffff', 14); D(0, v3(x(-3), Y[0], .05), v3(x(3), Y[0], .05)); F(0, v3(x(-5.4), Y[1], .05), v3(x(-3), Y[1], .05)); F(1, v3(x(3), Y[1], .05), v3(x(5.4), Y[1], .05)); Y.forEach((y, r) => [-3, 3].forEach((n, i) => { O(r * 2 + i, v3(x(n), y, .08)); I(r * 2 + i, v3(x(n), y, .14)); })); v.ponto('d', () => v3(x(-.8), Y[0] + .05, .1)); v.ponto('e', () => v3(x(-4.4), Y[1] + .05, .1)); v.ponto('f', () => v3(x(4.4), Y[1] + .05, .1)); v.ponto('v', () => v3(x(3), Y[0] + .08, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -2.85, .6)); };
};
const erro: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), N = [500, 496, 503, 508, 499, 491, 502], e = .085, m = -1.1, X = (i: number) => 4.3 + i * .5, P = [pontos(v, 7, TD, .12), pontos(v, 7, TC, .12)], L = varetas(v, 2, TA, .022), M = varetas(v, 1, '#ffffff', .016), H = varetas(v, 7, '#ffffff', .014), T = placar(v, ['pacote de 500 g, erro de até 5 g', '|x − 500| ≤ 5', 'de 495 a 505: passa'], .34, '#ffffff', 13); poligono(v, 4, TA, { opaco: .14, fio: 0, z: -.05 })(ret(3.95, m - 5 * e, 3.75, 10 * e)); [5, -5].forEach((d, i) => L(i, v3(3.95, m + d * e, 0), v3(7.7, m + d * e, 0))); M(0, v3(3.95, m, 0), v3(7.7, m, 0)); letreiros(v, [['505', 8.0, m + 5 * e, 0], ['500', 8.0, m, 0], ['495', 8.0, m - 5 * e, 0]], .22, '#ffffff', {}, 2); N.forEach((n, i) => { const ok = abs(n - 500) <= 5; P[ok ? 0 : 1](i, v3(X(i), m + (n - 500) * e, .08)); P[ok ? 1 : 0](i, v3(), 0); H(i, v3(X(i), m, .03), v3(X(i), m + (n - 500) * e, .03)); }); v.ponto('a', () => v3(X(3), m + 8 * e, .1)); v.ponto('b', () => v3(X(5), m - 9 * e + .05, .1)); v.ponto('c', () => v3(X(2), m + 3 * e, .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.75, .6)); };
};

export const moduloReal: Mergulho = {
  id: 'summary-matematica-modulo-de-um-numero-real', materia: 'matematica', orgaos: ['carro'], nome: 'Só a distância',
  atos: [
    { trilho: 'A distância', quando: 'Ao sair do zero', onde: 'Na estrada', titulo: ['Para lá ou para cá,', 'quatro é quatro.'], tom: 'campo', lugar: distancia, dura: 12, planos: plano, retrato: .5,
      texto: 'O carro andou 4 para a direita ou 4 para a esquerda do zero. Nos dois casos está a 4 de distância. Isso é o módulo: |4| = 4 e |−4| = 4. Distância nunca é negativa. A regra |x| = −x quando x é negativo parece estranha, mas −(−4) é 4: o menos ali desfaz o sinal, não cria um.',
      gancho: 'Como fica o gráfico?', rotulos: [{ t: '−4', em: 'a', d: 4, nota: 'O sinal diz o lado; o módulo esquece o lado.' }, { t: '4', em: 'b', d: 4, nota: 'Está à mesma distância do zero que o −4. Só muda o lado.' }, { t: 'Origem', em: 'o', d: 4, nota: 'O único número de módulo zero é o próprio zero.' }] },
    { trilho: 'A dobra', quando: 'Ao levantar a reta', onde: 'No gráfico', titulo: ['O que estava embaixo', 'vira para cima.'], tom: 'ceu', lugar: dobra, dura: 12, planos: plano, retrato: .5,
      texto: 'Desenhe y = x − 1. À esquerda do 1, ela passa por baixo do eixo. O módulo não aceita valor negativo: espelhe essa parte para cima. Surge o V de y = |x − 1|, com a ponta onde a conta de dentro dá zero, x = 1. Repare: o V anda para a direita, embora apareça o sinal de menos.',
      gancho: 'E quando |x − 2| = 5?', rotulos: [{ t: 'A ponta', em: 'v', d: 4, nota: 'Onde a conta x − 1 dá zero: ali a reta dobra.' }, { t: 'Não mudou', em: 'd', d: 4, nota: 'Já era positivo: o módulo deixa como estava.' }, { t: 'Espelhado', em: 'e', d: 4, nota: 'Era negativo: trocou de sinal e foi para cima.' }] },
    { trilho: 'As duas', quando: 'A cinco passos do 2', onde: 'Na reta', titulo: ['Uma distância,', 'dois lugares.'], tom: 'bancada', lugar: equacao, dura: 12, planos: plano, retrato: .5,
      texto: '|x − 2| é a distância de x até o 2. Quem está a 5 do 2? O 7, de um lado, e o −3, do outro. Na conta: x − 2 = 5 ou x − 2 = −5. Duas equações, duas respostas. Se fosse |x − 2| = 0, só o 2. E |x − 2| = −1 não tem solução: nenhuma distância é negativa. Veja isso antes de calcular.',
      gancho: 'E com menor ou maior?', rotulos: [{ t: 'Centro: 2', em: 'c', d: 4, nota: 'O número que aparece subtraído dentro do módulo.' }, { t: '−3', em: 'a', d: 4, nota: 'Cinco passos para a esquerda do 2: 2 − 5 = −3.' }, { t: '7', em: 'b', d: 4, nota: 'Cinco passos para a direita do 2: 2 + 5 = 7.' }],
      previsao: { pergunta: '|x + 1| = 4 tem soluções…', opcoes: ['3 e −5', '3 e −3'], certa: 0, porque: 'O centro é −1: quatro para cada lado.' } },
    { trilho: 'O e e o ou', quando: 'Ao comparar com 3', onde: 'Em duas retas', titulo: ['Perto: um trecho.', 'Longe: dois.'], tom: 'aurora', lugar: faixa, dura: 12, planos: plano, retrato: .5,
      texto: '|x| < 3 quer dizer perto do zero: um trecho só, de −3 a 3. É "maior que −3 e menor que 3". |x| > 3 quer dizer longe: dois trechos separados, abaixo de −3 ou acima de 3. Trocar o "e" pelo "ou" é o erro mais comum. Desenhe a reta antes e a resposta aparece.',
      gancho: 'Onde isso é usado?', rotulos: [{ t: 'Um trecho: e', em: 'd', d: 4, nota: 'As duas condições valem ao mesmo tempo aqui.' }, { t: 'Abaixo de −3', em: 'e', d: 4, nota: 'Abaixo de −3: a distância também passa de 3.' }, { t: 'Acima de 3', em: 'f', d: 4, nota: 'Nenhum número está nos dois trechos de uma vez.' }, { t: 'Aberta', em: 'v', d: 4, nota: 'Bolinha vazia: o 3 fica de fora com < e com >.' }],
      previsao: { pergunta: '|x − 1| < 2 é o trecho…', opcoes: ['−1 < x < 3', 'x < −1 ou x > 3'], certa: 0, porque: 'Perto do 1, a menos de 2 passos.' } },
    { trilho: 'A tolerância', quando: 'No controle do peso', onde: 'Na fábrica', titulo: ['Errar um pouco', 'para cada lado.'], tom: 'tarde', lugar: erro, dura: 12, planos: plano, retrato: .5,
      texto: 'O pacote marca 500 g, com erro de até 5 g. Tanto faz se for a mais ou a menos. Uma frase basta: |x − 500| ≤ 5, que é de 495 a 505. Os pontos rosas saíram da faixa. Ao ver "no máximo tanto para mais ou para menos", escreva |x − valor certo| ≤ erro. Essa tradução cai muito no Enem.',
      gancho: '', rotulos: [{ t: '508 g', em: 'a', d: 4, nota: 'Passou 8 gramas do certo: fica fora da faixa.' }, { t: '491 g', em: 'b', d: 4, nota: 'Faltaram 9 gramas: também fica fora da faixa.' }, { t: '503 g', em: 'c', d: 4, nota: 'A 3 do valor certo: está dentro do limite.' }] },
  ],
  fecho: 'Leia o módulo como distância: igual dá dois pontos, menor dá um trecho, maior dá dois trechos.',
};
