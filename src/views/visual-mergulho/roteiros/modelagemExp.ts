import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { colunas, grafico } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, varetas, type P2 } from '../pecasPlana';

const { sin, log2, PI } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);

const salarios: Lugar = v => {
  const y = -2.75; chao(v, y, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), A = colunas(v, 8, TB, .2), B = colunas(v, 8, TC, .2), X = Array.from({ length: 8 }, (_, i) => 3.95 + i * .52), T = placar(v, ['ano 0: 100 e 100', 'ano 7: 170 e 195', 'ano 14: 240 e 380', 'ano 21: 310 e 740'], .33, '#ffffff', 11), e = 2.75 / 740; v.ponto('a', () => v3(X[6] - .11, y + (100 + 180) * e, .1)); v.ponto('b', () => v3(X[7] + .11, y + 740 * e, .1)); v.ponto('z', () => v3(X[0], y + 100 * e, .1));
  return t => { po(t); const { i } = passos(t, 14, .9, 4); X.forEach((x, n) => { const k = n * 3 <= i * 7 ? 1 : 0; A(n, x - .11, y, k * (100 + 30 * n) * e); B(n, x + .11, y, k * 100 * 1.1 ** (3 * n) * e); }); T(i, v3(5.75, y - .12, 1.1)); };
};
const meiaVida: Lugar = v => {
  const y = -2.7; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), n = 160, A = pontos(v, n, TA, .05), C = pontos(v, n, '#5a5a78', .05), T = placar(v, ['0 h: 80 mg', '6 h: 40 mg', '12 h: 20 mg', '18 h: 10 mg', '24 h: 5 mg'], .36, '#ffffff', 8), L = Array.from({ length: n }, (_, i) => v3(4.1 + (i % 16) * .235, y + .5 + Math.floor(i / 16) * .235, 0)), ordem = L.map((_, i) => (i * 97) % n); v.ponto('a', () => L[ordem.indexOf(0)]); v.ponto('b', () => L[ordem.indexOf(n - 1)]);
  return t => { po(t); const { i, j, k, q } = passos(t, 15, .5, 5, .4), viva = n * (j ? .5 ** (i + (j - i) * k) : mistura(.5 ** 4, 1, k)); L.forEach((s, m) => { const on = ordem[m] < viva ? 1 : 0; A(m, v3(s.x, s.y + on * .012 * sin(t * 3 + m), s.z), on); C(m, s, 1 - on); }); T(q, v3(5.85, y + .08, .9)); };
};
const carroCai: Lugar = v => {
  const y = -2.75; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 70, '#ffe8c8', .016), C = colunas(v, 5, TC, .5), X = [4.1, 4.95, 5.8, 6.65, 7.5], V = [50, 40, 32, 25.6, 20.5], e = 1.95 / 50, g = v.grupoVazio({}), b = criatura(v, 'carro', .9, { pai: g }, { contorno: .4, lustro: 1.1 }); encosta(b, 0); X.forEach((x, i) => C(i, x, y, V[i] * e)); letreiros(v, X.map((x, i) => [`${Math.round(V[i])} mil`, x, y + V[i] * e / 2, .28] as [string, number, number, number]), .17, '#3a1424', {}, 4); const T = placar(v, ['−20% ao ano', '5 anos: 16 mil', 'vezes 0,8 por ano'], .36, '#ffffff', 10); v.ponto('c', () => v3(g.position.x, g.position.y + .45, 0)); v.ponto('z', () => v3(X[4], y + V[4] * e + .05, .2));
  return t => { po(t); const { i, j, k } = passos(t, 15, .05, 5, .35), h = (n: number) => y + V[n] * e; g.position.set(mistura(X[i], X[j], k), mistura(h(i), h(j), k) + (j ? 0 : .6 * sin(k * PI)), 0); g.rotation.y = .3; T(passos(t, 12, .6, 3).i, v3(5.8, y - .12, 1.1)); };
};
const quando: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [4.3, -2.35] as P2, e: .44, X: [0, 8.4] as const, Y: [0, 5] as const, numeros: false }, p = cartesiano(v, K), F = (h: number) => 4.6 * .5 ** (h / 6), G = grafico(v, 120, TB, p, K.X, K.Y, .038), H = varetas(v, 2, TA, .026), P = pontos(v, 1, TA, .11), T = placar(v, ['80 · (1/2)^(t/6) = 16', '(1/2)^(t/6) = 1/5', 't = 6 · log₂ 5', 't = 13,9 horas'], .37, '#ffffff', 11), h1 = 6 * log2(5); G(x => F(3 * x)); H(0, no3(p(0, F(h1)), .08), no3(p(h1 / 3, F(h1)), .08)); H(1, no3(p(h1 / 3, F(h1)), .08), no3(p(h1 / 3, 0), .08)); P(0, no3(p(h1 / 3, F(h1)), .1)); letreiros(v, [6, 12, 18, 24].map(h => [`${h} h`, p(h / 3, 0)[0], p(h / 3, 0)[1] - .2, .05] as [string, number, number, number]), .18, '#ffffff', {}, 3); v.ponto('a', () => no3(p(0, 4.6), .1)); v.ponto('c', () => no3(p(h1 / 3, F(h1)), .1));
  return t => { po(t); T(passos(t, 14, .9, 4).i, v3(5.9, -3.1, .55)); };
};
const dobra: Lugar = v => {
  const y = -2.75; chao(v, y, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), C = colunas(v, 4, TD, .5), X = [4.3, 5.35, 6.4, 7.45], T = placar(v, ['7% ao ano: 10 anos', '2% ao mês: 35 meses', '1% ao mês: 70 meses'], .35, '#ffffff', 11), N = placar(v, ['70/7 = 10', '70/2 = 35', '70/1 = 70'], .32, TA, 6); X.forEach((x, i) => C(i, x, y, .29 * 2 ** i)); letreiros(v, X.map((x, i) => [`${2 ** i} mil`, x, y + .29 * 2 ** i / 2, .28] as [string, number, number, number]), .18, '#123020', {}, 3); v.ponto('a', () => v3(X[0], y + .3, .2)); v.ponto('b', () => v3(X[1], y + .6, .2)); v.ponto('c', () => v3(X[3], y + 2.35, .2));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); N(i, v3(4.9, -.7, .1)); T(i, v3(5.85, y - .12, 1.1)); };
};

export const modelagemExp: Mergulho = {
  id: 'summary-matematica-modelagem-exponencial-de-problemas', materia: 'matematica', orgaos: ['carro'], nome: 'Ler a conta na história',
  atos: [
    { trilho: 'Mais 10 ou 10%?', quando: 'Ano após ano', onde: 'Em duas propostas', titulo: ['Somar 10.', 'Ou somar 10%.'], tom: 'ceu', lugar: salarios, dura: 14, planos: plano, retrato: .5,
      texto: 'Duas grandezas começam em 100. A azul ganha 10 por ano. A rosa ganha 10% por ano. Em 7 anos, 170 contra 195. Em 21 anos, 310 contra 740. A palavra que decide é a porcentagem: número fixo pede 100 + 10t; porcentagem fixa pede 100 · 1,1ᵗ. Grife isso no enunciado antes de montar.',
      gancho: 'E quando diminui?', rotulos: [{ t: 'Começo igual', em: 'z', d: 4, nota: 'No ano zero, as duas valem 100: não há diferença.' }, { t: 'Mais 10', em: 'a', d: 4, nota: 'Degraus iguais: progressão aritmética, uma reta.' }, { t: 'Mais 10%', em: 'b', d: 4, nota: 'Degraus crescentes: progressão geométrica.' }] },
    { trilho: 'A meia-vida', quando: 'A cada seis horas', onde: 'No exame de imagem', titulo: ['Metade some.', 'Depois, metade do resto.'], tom: 'noite', lugar: meiaVida, dura: 15, planos: plano, retrato: .5,
      texto: 'O tecnécio-99m, usado em exames, tem meia-vida de 6 horas. De 80 mg, sobram 40 em 6 h, 20 em 12 h, 10 em 18 h. Não zera em 12 h: a metade é sempre do que restou. A fórmula: m = m₀ · (1/2) elevado a t/6. O expoente é o número de meias-vidas que já passaram.',
      gancho: 'Serve para dinheiro?', rotulos: [{ t: 'Ativo', em: 'a', d: 4, nota: 'Ainda não decaiu: pode decair a qualquer momento.' }, { t: 'Já decaiu', em: 'b', d: 4, nota: 'Ninguém prevê qual átomo será, só quantos serão.' }],
      previsao: { pergunta: 'Depois de 3 meias-vidas, sobra…', opcoes: ['1/8', '1/6'], certa: 0, porque: '1/2 · 1/2 · 1/2 = 1/8, ou 12,5%.' } },
    { trilho: 'O carro', quando: 'A cada aniversário', onde: 'Na garagem', titulo: ['Perde 20% ao ano.', 'Nunca a mesma quantia.'], tom: 'bancada', lugar: carroCai, dura: 15, planos: plano, retrato: .5,
      texto: 'Um carro de 50 mil perde 20% ao ano. No primeiro ano, perde 10 mil. No segundo, só 8 mil, porque 20% agora é sobre 40. Em cada ano, multiplique por 0,8: V = 50 · 0,8ᵗ. Em 5 anos, 16 mil. Quem desconta 20% cinco vezes do valor inicial conclui que o carro vale zero.',
      gancho: 'E se perguntarem quando?', rotulos: [{ t: 'Carro', em: 'c', d: 4, nota: 'Desce um degrau por ano, e cada degrau é menor.' }, { t: 'Ano 4', em: 'z', d: 4, nota: '50 × 0,8 × 0,8 × 0,8 × 0,8: cerca de 20,5 mil.' }] },
    { trilho: 'O quando', quando: 'Com t no expoente', onde: 'Ao cruzar a linha', titulo: ['O t está lá em cima?', 'Chame o logaritmo.'], tom: 'aurora', lugar: quando, dura: 14, planos: plano, retrato: .5,
      texto: 'Em quanto tempo os 80 mg viram 16? Divida por 80: a potência vale 1/5. Entre 2 e 3 meias-vidas, então. O valor exato é t/6 = log₂ 5 = 2,32, e t = 13,9 h. O logaritmo tira a incógnita do expoente. Faça sempre a estimativa antes: se a conta der 50 h, você percebe o erro.',
      gancho: 'E sem calculadora?', rotulos: [{ t: '80 mg', em: 'a', d: 4, nota: 'O valor inicial: em t = 0, a potência vale 1.' }, { t: '16 mg', em: 'c', d: 4, nota: 'Trace da altura até a curva e desça até o tempo.' }],
      previsao: { pergunta: '100 · 2ᵗ = 800. Então t é…', opcoes: ['3', '4'], certa: 0, porque: '2ᵗ = 8, e 8 é 2 elevado a 3.' } },
    { trilho: 'A regra do 70', quando: 'De cabeça', onde: 'Numa aplicação', titulo: ['70 dividido pela taxa:', 'o tempo de dobrar.'], tom: 'campo', lugar: dobra, dura: 12, planos: plano, retrato: .5,
      texto: 'Quanto tempo leva para dobrar? Divida 70 pela taxa em porcentagem. A 7% ao ano, perto de 10 anos. A 2% ao mês, 35 meses. É uma aproximação, boa para taxas pequenas, que vem de ln 2 = 0,69. Use para conferir, não para a resposta final. Dívida de cartão a 14% ao mês? Dobra em 5 meses.',
      gancho: '', rotulos: [{ t: 'Hoje', em: 'a', d: 4, nota: 'O valor aplicado no começo de tudo: 1 mil reais.' }, { t: 'Primeira dobra', em: 'b', d: 4, nota: 'Chega depois de 70 dividido pela taxa do período.' }, { t: 'Terceira dobra', em: 'c', d: 4, nota: 'O mesmo intervalo três vezes, e oito vezes o valor.' }] },
  ],
  fecho: 'Número fixo por período é reta; porcentagem fixa é exponencial. Meia-vida: o expoente conta quantas passaram. Incógnita no expoente? Logaritmo.',
};
