import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { mar, pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sin } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
type V = Parameters<Lugar>[0];
const K0 = { em: [5.9, -1.35] as P2, e: .48, X: [-4, 4] as const, Y: [-3, 3] as const };
/** Curva em duas cores: verde onde a saída é positiva, rosa onde é negativa. */
const duasCores = (v: V, p: (x: number, y: number) => P2, X: readonly [number, number], Y: readonly [number, number]) => { const A = grafico(v, 130, TD, p, X, Y, .038), B = grafico(v, 130, TC, p, X, Y, .038); return (f: (x: number) => number) => { A(x => f(x) >= 0 ? f(x) : NaN); B(x => f(x) < 0 ? f(x) : NaN); }; };
/** Linha do quadro de sinais: um fio, as marcas das raízes e os sinais de cada trecho. */
function quadro(v: V, y: number, nome: string, marcas: readonly number[], sinais: readonly string[], some = -1) {
  const xs = [4.65, ...marcas, 8.0], L = varetas(v, xs.length - 1, '#ffffff', .024), S = xs.slice(1).map((_, i) => placar(v, ['+', '−'], .5, sinais[i] === '+' ? TD : TC, 1.6)), P = pontos(v, marcas.length || 1, TA, .1);
  placar(v, [nome], .25, '#ffffff', 4.4)(0, v3(3.95, y, .05)); marcas.forEach((m, i) => { P(i, v3(m, y, .06), i === some ? 0 : 1); });
  return (ate = 9) => { xs.slice(1).forEach((x, i) => { const on = ate > i ? 1 : 0; L(i, v3(xs[i], y, .02), v3(x, y, .02)); S[i](sinais[i] === '+' ? 0 : 1, v3((xs[i] + x) / 2, y + .24, .06), on); }); };
}
const nivel: Lugar = v => {
  const y0 = -1.7, uT = { value: 0 }, po = poeira(v, 70, '#ffffff', .014); chao(v, -3.35, '#3a6a7a', '#1f4456'); poligono(v, 4, '#1a6f9a', { opaco: .34, fio: 0, z: -.3 })([[-6, -3.4], [20, -3.4], [20, y0], [-6, y0]]); mar(v, { w: 60, d: 14, em: [5, y0, -7.35], altura: 'float altura(vec2 p) { return .03 * sin(p.x * 1.4 + uT) + .02 * sin(p.y * 2.1 - uT * .8); }', amp: .05, uniforms: { uT }, cabeca: 'uniform float uT;', cor: '#1a5f86' }); const p = (x: number, y: number): P2 => [5.9 + x * .55, y0 + y * .62], f = (x: number) => 1.55 * sin(x * .85 + .5), C = duasCores(v, p, [-4, 4], [-2.2, 2.2]), E = varetas(v, 1, '#ffffff', .026), P = pontos(v, 1, '#ffffff', .12), T = placar(v, ['acima: positiva', 'na linha: zero', 'abaixo: negativa'], .36, '#ffffff', 9); C(f); E(0, no3(p(-4, 0), .03), no3(p(4, 0), .03)); let x = 0; v.ponto('a', () => no3(p(1.26, 1.55), .1)); v.ponto('b', () => no3(p(-2.44, -1.55), .1)); v.ponto('z', () => no3(p(3.11, 0), .1));
  return t => { po(t); uT.value = t; x = 3.6 * sin(t * .35 + .9); const y = f(x); P(0, no3(p(x, y), .12)); T(y > .12 ? 0 : y < -.12 ? 2 : 1, v3(5.9, -3.05, .7)); };
};
const reta: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), p = cartesiano(v, K0), C = duasCores(v, p, K0.X, K0.Y), Z = pontos(v, 1, TA, .12), T = placar(v, ['x − 1: negativa, depois positiva', '−x + 1: positiva, depois negativa'], .32, '#ffffff', 15); let i0 = 0; Z(0, no3(p(1, 0), .1)); v.ponto('z', () => no3(p(1, 0), .1)); v.ponto('e', () => no3(p(-1, i0 ? 2 : -2), .1)); v.ponto('d', () => no3(p(3, i0 ? -2 : 2), .1));
  return t => { po(t); const { i } = passos(t, 11, .3, 2); i0 = i; C(x => (i ? -1 : 1) * (x - 1)); T(i, v3(5.9, -3.1, .55)); };
};
const entre: Lugar = v => {
  chao(v, -3.3, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), K = { em: [4.9, -1.35] as P2, e: .48, X: [-1, 6] as const, Y: [-3, 3] as const }, p = cartesiano(v, K), C = duasCores(v, p, K.X, K.Y), Z = pontos(v, 2, TA, .12), T = placar(v, ['a > 0: negativa entre as raízes', 'a < 0: positiva entre as raízes'], .32, '#ffffff', 15); let i0 = 0; [1, 4].forEach((x, i) => Z(i, no3(p(x, 0), .1))); const f = (x: number) => .8 * (x - 1) * (x - 4); v.ponto('m', () => no3(p(2.5, i0 ? 1.8 : -1.8), .1)); v.ponto('f', () => no3(p(5, i0 ? -2.9 : 2.9), .1)); v.ponto('z', () => no3(p(1, 0), .1));
  return t => { po(t); const { i } = passos(t, 11, .3, 2); i0 = i; C(x => (i ? -1 : 1) * f(x)); T(i, v3(5.9, -3.1, .55)); };
};
const produto: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), a = 5.75, b = 6.9, A = quadro(v, -.45, 'x − 1', [a, b], ['−', '+', '+'], 1), B = quadro(v, -1.25, 'x − 4', [a, b], ['−', '−', '+'], 0), C = quadro(v, -2.15, 'produto', [a, b], ['+', '−', '+']), L = varetas(v, 20, '#ffffff', .01); [a, b].forEach((x, n) => { for (let i = 0; i < 10; i++) L(n * 10 + i, v3(x, -2.35 + i * .23, -.02), v3(x, -2.35 + (i + .5) * .23, -.02)); }); const N = placar(v, ['1', '4'], .26, TA, 1.6), N2 = placar(v, ['1', '4'], .26, TA, 1.6), T = placar(v, ['menos com menos: mais', 'menos com mais: menos', 'mais com mais: mais'], .33, '#ffffff', 11); N(0, v3(a, .1, .05)); N2(1, v3(b, .1, .05)); v.ponto('a', () => v3(3.95, -.3, .05)); v.ponto('b', () => v3(3.95, -1.1, .05)); v.ponto('c', () => v3(3.95, -2.0, .05));
  return t => { po(t); A(); B(); const { i } = passos(t, 12, .9, 3); C(i + 1); T(i, v3(5.9, -3.0, .6)); };
};
const quociente: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.0, -1.35] as P2, e: .46, X: [-2, 6] as const, Y: [-3, 3] as const }, p = cartesiano(v, K), C = duasCores(v, p, K.X, K.Y), D = varetas(v, 18, '#ffffff', .016), Z = pontos(v, 2, TA, .12), O = pontos(v, 1, '#2c1f2c', .075), T = placar(v, ['(x − 1)/(x − 3) ≤ 0', '1 entra: dá zero', '3 não entra: não existe'], .34, '#ffffff', 11); C(x => Math.abs(x - 3) < .05 ? NaN : (x - 1) / (x - 3)); for (let i = 0; i < 18; i++) D(i, no3(p(3, -3 + i / 3)), no3(p(3, -3 + (i + .5) / 3))); Z(0, no3(p(1, 0), .1)); Z(1, no3(p(3, 0), .1)); O(0, no3(p(3, 0), .18)); v.ponto('a', () => no3(p(1, 0), .1)); v.ponto('b', () => no3(p(3, 0), .1)); v.ponto('n', () => no3(p(2.45, -2.64), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -3.1, .55)); };
};

export const sinalFuncoes: Mergulho = {
  id: 'summary-matematica-estudo-do-sinal-de-funcoes', materia: 'matematica', orgaos: [], nome: 'Acima ou abaixo da linha',
  atos: [
    { trilho: 'A linha', quando: 'Ao olhar a altura', onde: 'No nível do mar', titulo: ['Acima, positiva.', 'Abaixo, negativa.'], tom: 'ceu', lugar: nivel, dura: 14, planos: plano, retrato: .5,
      texto: 'Pense no eixo x como o nível do mar. Curva acima da linha: saída positiva. Abaixo: negativa. Na linha: zero. Estudar o sinal é dizer para quais x a curva está acima e para quais está abaixo. Cuidado: negativa não é decrescente. Uma curva pode subir e ainda estar debaixo da linha.',
      gancho: 'Numa reta, quantos trechos há?', rotulos: [{ t: 'Positiva', em: 'a', d: 4, nota: 'Aqui f(x) é maior que zero, mesmo se estiver caindo.' }, { t: 'Negativa', em: 'b', d: 4, nota: 'Aqui f(x) é menor que zero, mesmo se estiver subindo.' }, { t: 'Zero', em: 'z', d: 4, nota: 'A raiz: só aqui o sinal pode trocar na curva.' }] },
    { trilho: 'A reta', quando: 'Ao passar pela raiz', onde: 'Em x = 1', titulo: ['Uma raiz,', 'duas metades.'], tom: 'noite', lugar: reta, dura: 11, planos: plano, retrato: .5,
      texto: 'A reta cruza o eixo uma vez, e ali troca de sinal. Se cresce, vem de baixo: negativa antes da raiz, positiva depois. Se decresce, é o contrário. Ache a raiz, olhe o sinal de a, pronto. Regra rápida: à direita da raiz, a função tem o mesmo sinal de a.',
      gancho: 'E com duas raízes?', rotulos: [{ t: 'Raiz: 1', em: 'z', d: 4, nota: 'O ponto de troca: de um lado mais, do outro menos.' }, { t: 'À esquerda', em: 'e', d: 4, nota: 'O sinal aqui é o contrário do sinal de a. Sempre.' }, { t: 'À direita', em: 'd', d: 4, nota: 'O sinal aqui é igual ao sinal de a. Vale para toda reta.' }],
      previsao: { pergunta: '−2x + 6 é positiva para…', opcoes: ['x < 3', 'x > 3'], certa: 0, porque: 'A raiz é 3, e a função decresce: positiva antes.' } },
    { trilho: 'O meio', quando: 'Ao cruzar duas vezes', onde: 'Entre 1 e 4', titulo: ['No meio,', 'o sinal contrário.'], tom: 'campo', lugar: entre, dura: 11, planos: plano, retrato: .5,
      texto: 'A parábola com raízes 1 e 4 tem três trechos. Entre as raízes, o sinal é o contrário do de a. Fora delas, é o mesmo. Para cima, negativa no meio; para baixo, positiva no meio. E sem raiz? Nunca cruza a linha, então tem o sinal de a em todo lugar. Não decore: desenhe a curva e olhe.',
      gancho: 'E um produto de duas?', rotulos: [{ t: 'Entre', em: 'm', d: 4, nota: 'De 1 a 4: aqui o sinal é sempre oposto ao de a.' }, { t: 'Fora', em: 'f', d: 4, nota: 'Antes de 1 ou depois de 4: mesmo sinal de a.' }, { t: 'Raiz', em: 'z', d: 4, nota: 'Só entra na resposta se houver o sinal de igual.' }],
      previsao: { pergunta: 'x² − 9 < 0 quando…', opcoes: ['x < 3', '−3 < x < 3'], certa: 1, porque: 'Com a positivo, é negativa entre as raízes −3 e 3.' } },
    { trilho: 'O quadro', quando: 'Ao multiplicar sinais', onde: 'Linha por linha', titulo: ['Uma linha para cada.', 'A última multiplica.'], tom: 'bancada', lugar: produto, dura: 12, planos: plano, retrato: .5,
      texto: '(x − 1)(x − 4): estude cada fator numa linha. Marque as raízes, uma embaixo da outra, e escreva os sinais. Na última linha, multiplique em coluna. Menos com menos dá mais; menos com mais, menos. Nunca passe o fator dividindo para o outro lado: você não sabe o sinal dele.',
      gancho: 'E se for uma divisão?', rotulos: [{ t: 'Primeiro fator', em: 'a', d: 4, nota: 'Negativo antes de 1 e positivo depois. Uma reta.' }, { t: 'Segundo fator', em: 'b', d: 4, nota: 'Negativo antes de 4 e positivo depois. Outra reta.' }, { t: 'Produto', em: 'c', d: 4, nota: 'Cada coluna junta os dois sinais de cima em um só.' }] },
    { trilho: 'O furo', quando: 'Ao ter x embaixo', onde: 'Em x = 3', titulo: ['Zero em cima, entra.', 'Zero embaixo, nunca.'], tom: 'aurora', lugar: quociente, dura: 12, planos: plano, retrato: .5,
      texto: 'Na divisão, a regra de sinais é a mesma do produto. A diferença está nas pontas. (x − 1)/(x − 3) ≤ 0: o 1 zera em cima, e zero serve. O 3 zera embaixo, e a conta não existe: bolinha aberta, sempre. Resposta: 1 ≤ x < 3. Na prova, muita gente erra só essa bolinha.',
      gancho: '', rotulos: [{ t: '1: fechada', em: 'a', d: 4, nota: 'A fração vale zero aqui, e a questão aceita o zero.' }, { t: '3: aberta', em: 'b', d: 4, nota: 'Divisão por zero: fora, mesmo com o sinal de igual.' }, { t: 'Negativa', em: 'n', d: 4, nota: 'O trecho entre 1 e 3, em que os sinais discordam.' }] },
  ],
  fecho: 'Ache as raízes, marque na linha e olhe cada trecho. Produto e quociente: um quadro de sinais. O que zera embaixo fica sempre de fora.',
};
