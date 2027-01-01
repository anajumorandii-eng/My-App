import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { cartesiano } from '../pecasPlano';
import { grafico } from '../pecasFuncao';
import { TA, TB, TC, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { min, max, sqrt } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const quadrado: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .46, x0 = 4.5, y0 = -2.55, x = 2 * e, t3 = 3 * e, A = poligono(v, 4, TB, { opaco: .85 }), B = poligono(v, 4, TC, { opaco: .85 }), C = poligono(v, 4, TC, { opaco: .85 }), D = poligono(v, 4, TA, { opaco: .85 }), T = placar(v, ['x² + 6x = 16', 'mais 9: fecha o quadrado', '(x + 3)² = 25'], .36, '#ffffff', 11); letreiros(v, [['x²', x0 + x / 2, y0 + x / 2 - .12, .08], ['3x', x0 + x + t3 / 2, y0 + x / 2 - .12, .08], ['3x', x0 + x / 2, y0 + x + t3 / 2 - .12, .08], ['x', x0 + x / 2, y0 - .32, .05], ['3', x0 + x + t3 / 2, y0 - .32, .05]], .26, '#1c2430', {}, 2); A(ret(x0, y0, x, x)); B(ret(x0 + x, y0, t3, x)); C(ret(x0, y0 + x, x, t3)); v.ponto('q', () => v3(x0 + x + t3 / 2, y0 + x + t3 / 2, .1)); v.ponto('b', () => v3(x0 + x + t3 * .8, y0 + x * .8, .1)); v.ponto('l', () => v3(x0, y0 + x + t3 * .8, .1));
  return t => { po(t); const { i, j, k } = passos(t, 13, .9, 3, .35), s = i === 0 ? (j ? k : 0) : i === 2 && j === 0 ? 1 - k : 1; D(ret(x0 + x + (1 - s) * .9, y0 + x + (1 - s) * .5, t3, t3), s > .02); T(i, v3(5.9, -3.1, .55)); };
};
const queda: Lugar = v => {
  const y = -2.75, y1 = .15; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), g = v.grupoVazio({}), R = varetas(v, 1, '#ffffff', .016), M = varetas(v, 4, '#ffffff', .018), T = placar(v, ['5t² = 45', 't = 3 ou t = −3', 'tempo: só t = 3'], .36, '#ffffff', 9), N = placar(v, ['t = 0 s', 't = 1 s', 't = 2 s', 't = 3 s'], .26, '#ffffff', 4); criatura(v, 'maca', .46, { pai: g }, { contorno: .4, lustro: .9 }); R(0, v3(6.6, y, 0), v3(6.6, y1, 0)); [0, 5, 20, 45].forEach((h, i) => M(i, v3(6.45, y1 - (y1 - y) * h / 45, 0), v3(6.75, y1 - (y1 - y) * h / 45, 0))); letreiros(v, [['0 m', 7.15, y1 - .1, 0], ['5 m', 7.15, y1 - (y1 - y) / 9 - .1, 0], ['20 m', 7.2, y1 - (y1 - y) * 20 / 45 - .1, 0], ['45 m', 7.2, y + .1, 0]], .24, '#ffffff', {}, 3); v.ponto('m', () => g.position.clone()); v.ponto('h', () => v3(6.6, y1 - (y1 - y) * .62, 0));
  return t => { po(t); const s = min(3, ((t / 5 + .32) % 1) * 4), y2 = y1 - (y1 - y - .22) * s * s / 9; g.position.set(5.4, y2, .1); g.rotation.z = s * .8; N(Math.floor(s + .001), v3(4.15, y2 - .1, .1)); T(passos(t, 12, .9, 3).i, v3(5.8, y - .1, 1.25)); };
};
const somaProduto: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .46, Q = [[1, 6], [2, 5], [3, 4]], A = Array.from({ length: 12 }, () => poligono(v, 4, TA, { opaco: .9 })), T = placar(v, ['1 + 6 = 7, mas 1 × 6 = 6', '2 + 5 = 7, mas 2 × 5 = 10', '3 + 4 = 7 e 3 × 4 = 12'], .34, '#ffffff', 12); let w = 4, h = 3; v.ponto('b', () => v3(5.8, -2.45, .1)); v.ponto('a', () => v3(5.8 + w * e / 2, -2.45 + h * e / 2, .1)); v.ponto('n', () => v3(5.8 - w * e / 4, -2.45 + h * e * .8, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); [h, w] = Q[i]; A.forEach((P, n) => { const c = n % w, r = Math.floor(n / w), on = n < w * h; P(ret(5.8 - w * e / 2 + c * e + .02, -2.45 + r * e + .02, e - .04, e - .04), on); }); T(i, v3(5.8, -3.08, .55)); };
};
const nivel: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), K = { em: [4.9, -1.1] as P2, e: .42, X: [-1, 5] as const, Y: [-5, 2] as const }, p = cartesiano(v, { ...K, numeros: false }), G = grafico(v, 120, TB, p, K.X, K.Y, .036), L = varetas(v, 1, TA, .03), P = pontos(v, 2, '#ffffff', .11), H = [-3, -4, -4.7], T = placar(v, ['x² − 4x = −3: duas', 'x² − 4x = −4: uma só', 'x² − 4x = −4,7: nenhuma'], .34, '#ffffff', 12); let h = -3; G(x => x * x - 4 * x); v.ponto('l', () => no3(p(4.8, h), .1)); v.ponto('a', () => no3(p(2 - sqrt(max(0, 4 + h)), h), .1)); v.ponto('v', () => no3(p(2, -4), .1));
  return t => { po(t); const { i, j, k, q } = passos(t, 13, .3, 3, .35); h = mistura(H[i], H[j], k); L(0, no3(p(-1, h), .07), no3(p(5, h), .07)); const r = sqrt(max(0, 4 + h)), on = h >= -4.02 ? 1 : 0; P(0, no3(p(2 - r, h), .1), on); P(1, no3(p(2 + r, h), .1), on); T(q, v3(5.9, -3.45 + .4, .7)); };
};
const disfarce: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), K = { em: [5.9, -1.5] as P2, e: .55, X: [-3, 3] as const, Y: [-3, 3] as const }, p = cartesiano(v, K), G = grafico(v, 200, TB, p, K.X, K.Y, .036), P = pontos(v, 4, '#ffffff', .11), T = placar(v, ['x⁴ − 5x² + 4 = 0', 'troque x² por y: y = 1 ou 4', 'x = ±1 ou x = ±2'], .34, '#ffffff', 12); G(x => x ** 4 - 5 * x * x + 4); [-2, -1, 1, 2].forEach((r, i) => P(i, no3(p(r, 0), .1))); v.ponto('a', () => no3(p(1, 0), .1)); v.ponto('b', () => no3(p(2, 0), .1)); v.ponto('c', () => no3(p(-2, 0), .1));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.9, -3.1, .55)); };
};

export const equacaoSegundoGrau: Mergulho = {
  id: 'summary-matematica-equacoes-do-2-grau', materia: 'matematica', orgaos: ['maca'], nome: 'O quadrado que faltava',
  atos: [
    { trilho: 'O canto', quando: 'Antes da fórmula', onde: 'Em um quadrado', titulo: ['Falta um canto.', 'Complete-o.'], tom: 'ceu', lugar: quadrado, dura: 13, planos: plano, retrato: .5,
      texto: 'x² + 6x = 16. Desenhe: um quadrado de lado x e dois retângulos de 3 por x. Falta só o canto, de 3 por 3. Some 9 dos dois lados: (x + 3)² = 25. Então x + 3 = 5 ou −5, e x = 2 ou −8. A fórmula de Bhaskara é esta mesma conta, feita uma vez com letras para nunca mais repetir.',
      gancho: 'E a resposta negativa?', rotulos: [{ t: 'O canto: 9', em: 'q', d: 4, nota: 'Metade do 6, ao quadrado: é sempre esse o pedaço.' }, { t: '3 por x', em: 'b', d: 4, nota: 'Metade dos 6x; a outra metade fica em cima.' }, { t: 'Lado x + 3', em: 'l', d: 4, nota: 'Com o canto posto, os dois lados ficam iguais.' }] },
    { trilho: 'A queda', quando: 'Ao cair de 45 m', onde: 'Do alto', titulo: ['Duas raízes,', 'um só tempo.'], tom: 'campo', lugar: queda, dura: 10, planos: plano, retrato: .5,
      texto: 'Uma maçã cai de 45 m. Com g = 10, a distância é 5t². Quando chega? 5t² = 45, t² = 9, t = ±3. A equação aceita −3, a história não: antes de soltar não há queda. Fica t = 3 s. Resolva primeiro, julgue depois. E não esqueça o ±: se o problema não fosse de tempo, −3 seria resposta também.',
      gancho: 'E sem usar a fórmula?', rotulos: [{ t: 'A maçã', em: 'm', d: 4, nota: 'Cai cada vez mais rápido, porque o tempo está ao quadrado.' }, { t: 'A distância', em: 'h', d: 4, nota: '5, 20 e 45 m: as marcas vão ficando mais separadas.' }],
      previsao: { pergunta: 'x² = 16. As soluções são…', opcoes: ['só 4', '4 e −4'], certa: 1, porque: '(−4)² também dá 16. Em número puro, valem as duas.' } },
    { trilho: 'Soma e produto', quando: 'De cabeça', onde: 'Em um retângulo', titulo: ['Somam 7.', 'Multiplicam 12.'], tom: 'bancada', lugar: somaProduto, dura: 12, planos: plano, retrato: .5,
      texto: 'x² − 7x + 12 = 0. Procure dois números que somam 7 e multiplicam 12. 1 e 6? Produto 6. 2 e 5? 10. 3 e 4? 12. Pronto: são as raízes. Em geral, a soma é −b/a e o produto é c/a. Cuidado com o sinal: o b é −7, então a soma é +7. Serve também ao contrário, para montar a equação.',
      gancho: 'E quando não há raiz?', rotulos: [{ t: 'Um número', em: 'b', d: 4, nota: 'A largura do retângulo: uma das duas raízes.' }, { t: 'O outro', em: 'a', d: 4, nota: 'A altura: largura mais altura precisa dar 7.' }, { t: 'Produto', em: 'n', d: 4, nota: 'A quantidade de quadradinhos: precisa chegar a 12.' }],
      previsao: { pergunta: 'x² + 5x + 6 = 0 tem raízes…', opcoes: ['2 e 3', '−2 e −3'], certa: 1, porque: 'A soma é −5: as duas são negativas.' } },
    { trilho: 'O nível', quando: 'Ao descer a linha', onde: 'Na parábola', titulo: ['Duas, uma,', 'nenhuma.'], tom: 'noite', lugar: nivel, dura: 13, planos: plano, retrato: .5,
      texto: 'x² − 4x = k. À esquerda, uma parábola fixa. À direita, uma linha na altura k. As soluções são os cruzamentos. Com k = −3, dois. Com k = −4, a linha encosta no fundo: uma só. Abaixo disso, nenhuma solução real. O Δ = b² − 4ac conta esses cruzamentos sem desenhar: positivo, zero ou negativo.',
      gancho: 'E com x na quarta?', rotulos: [{ t: 'Altura k', em: 'l', d: 4, nota: 'A linha que sobe e desce conforme o valor de k.' }, { t: 'Solução', em: 'a', d: 4, nota: 'O x em que a linha corta a parábola naquele nível.' }, { t: 'O fundo', em: 'v', d: 4, nota: 'O vértice, em k = −4: é aqui que o Δ vale zero.' }] },
    { trilho: 'O disfarce', quando: 'Com x⁴ e x²', onde: 'Em quatro raízes', titulo: ['Parece difícil.', 'É do 2º grau.'], tom: 'aurora', lugar: disfarce, dura: 12, planos: plano, retrato: .5,
      texto: 'x⁴ − 5x² + 4 = 0. Troque x² por y: y² − 5y + 4 = 0. Raízes y = 1 e y = 4. Mas a pergunta era x. De x² = 1 saem ±1; de x² = 4, ±2. Quatro soluções. Se algum y fosse negativo, ele não daria x real. O erro comum é parar no y e entregar 1 e 4.',
      gancho: '', rotulos: [{ t: 'x = 1', em: 'a', d: 4, nota: 'Vem de y = 1, junto com a sua gêmea negativa.' }, { t: 'x = 2', em: 'b', d: 4, nota: 'Vem de y = 4: a raiz quadrada de 4, e não o 4.' }, { t: 'x = −2', em: 'c', d: 4, nota: 'O espelho: só há potências pares, e o sinal some.' }] },
  ],
  fecho: 'Bhaskara é completar o quadrado. O Δ conta as raízes, soma e produto resolvem de cabeça, e a história decide quais servem.',
};
