import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, poligono, varetas, type P2 } from '../pecasPlana';

const { sin, PI, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const escada: Lugar = v => {
  const y = -2.55; chao(v, y - .2, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), e = .155, X = (i: number) => 4.1 + i * .6, C = colunas(v, 6, TB, .58), D = colunas(v, 5, TA, .58, .01), g = v.grupoVazio({}); criatura(v, 'maca', .34, { pai: g }, { contorno: .4, lustro: .9 }); for (let i = 0; i < 6; i++) C(i, X(i), y, (2 + 3 * i) * e); letreiros(v, [2, 5, 8, 11, 14, 17].map((n, i) => [`${n}`, X(i), y + .12, .34] as [string, number, number, number]), .24, '#0e2a36', {}, 2.5); const T = placar(v, ['r = 3: sobe', '5 − 2 = 8 − 5 = 11 − 8', 'r > 0 cresce, r < 0 cai'], .34, '#ffffff', 11); for (let i = 0; i < 5; i++) D(i, X(i + 1), y + (2 + 3 * i) * e, 3 * e + .004); v.ponto('r', () => v3(X(3), y + 9.5 * e, .3)); v.ponto('a', () => v3(X(0), y + 2 * e + .05, .3));
  return t => { po(t); const u = ((t / 9 + .3) % 1) * 6, i = Math.floor(u), k = min(1, (u - i) * 1.6), j = min(5, i + 1); g.position.set(mistura(X(i), X(j), k), y + mistura(2 + 3 * i, 2 + 3 * j, k) * e + .16 + .3 * sin(PI * k), .1); g.rotation.z = -u; T(passos(t, 12, .9, 3).i, v3(5.7, -2.54, 1.6)); };
};
const vaos: Lugar = v => {
  const y = -2.5; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), X = (i: number) => 4.0 + i * .74; for (let i = 0; i < 6; i++) { const g = v.grupoVazio({ em: [X(i), 0, -.3], gira: [0, i * 1.3, 0] }); criatura(v, 'pinheiro', 1.55, { pai: g }, { contorno: .3, lustro: .2 }); encosta(g, y); } letreiros(v, Array.from({ length: 6 }, (_, i) => [`${i + 1}ª`, X(i), y + 1.55, -.2] as [string, number, number, number]), .22, '#ffffff', {}, 2.5); const A = varetas(v, 5 * 14, TA, .025), T = placar(v, ['6 árvores, 5 vãos', 'a₆ = a₁ + 5r', 'aₙ = a₁ + (n − 1)r'], .34, '#ffffff', 10), q = (i: number, u: number) => v3(X(i) + .74 * u, y + .12 + .3 * sin(PI * u), .35); v.ponto('v', () => q(2, .5)); v.ponto('a', () => v3(X(0), y + .3, .1)); v.ponto('z', () => v3(X(5), y + .3, .1));
  return t => { po(t); const k = min(5, ((t / 8 + .2) % 1) * 7); for (let i = 0; i < 5; i++) for (let s = 0; s < 14; s++) A(i * 14 + s, q(i, s / 14), q(i, (s + 1.05) / 14), i + s / 14 < k ? 1 : 0); T(passos(t, 12, .9, 3).i, v3(5.8, -2.29, 1.7)); };
};
const gauss: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), N = 8, e = .28, x0 = 4.55, y0 = -2.55, A = Array.from({ length: N }, () => poligono(v, 4, TB, { opaco: .92 })), B = Array.from({ length: N }, () => poligono(v, 4, TC, { opaco: .92 })), T = placar(v, ['1 + 2 + … + 8', 'vira e encaixa: 8 × 9', '72/2 = 36'], .36, '#ffffff', 10); A.forEach((P, i) => P(ret(x0 + i * e + .015, y0, e - .03, (i + 1) * e))); let s = 1; v.ponto('a', () => v3(x0 + 6.5 * e, y0 + 3.5 * e, .1)); v.ponto('b', () => v3(x0 + 1.5 * e, y0 + 6 * e + (1 - s) * .7, .1)); v.ponto('h', () => v3(x0 + 8 * e, y0 + 9 * e, .1));
  return t => { po(t); const { i, j, k } = passos(t, 12, .2, 3, .35); s = i === 0 ? (j ? k : 0) : i === 2 && j === 0 ? 1 - k : 1; B.forEach((P, n) => P(ret(x0 + n * e + .015, y0 + (n + 1) * e + .015 + (1 - s) * .7, e - .03, (N - n) * e - .03), s > .02)); T(i, v3(5.7, -3.1, .55)); };
};
const centro: Lugar = v => {
  const y = -2.6; chao(v, y - .2, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), V = [4, 7, 10, 13, 16], e = .15, X = (i: number) => 4.3 + i * .76, C = colunas(v, 5, TB, .5), D = colunas(v, 2, TC, .5), M = varetas(v, 1, TA, .03), T = placar(v, ['7 + 13 = 20', '4 + 16 = 20', 'o do meio: 10'], .36, '#ffffff', 9); letreiros(v, V.map((n, i) => [`${n}`, X(i), y + .15, .3] as [string, number, number, number]), .25, '#0e2a36', {}, 2.5); M(0, v3(X(0) - .4, y + 10 * e, .3), v3(X(4) + .4, y + 10 * e, .3)); v.ponto('m', () => v3(X(2), y + 10 * e + .05, .3)); v.ponto('a', () => v3(X(0), y + 4 * e + .05, .3)); v.ponto('b', () => v3(X(4), y + 16 * e + .05, .3));
  return t => { po(t); const { i, j, k } = passos(t, 13, .9, 3, .3), w = [[0, 0], [1, 0], [1, 1]], s = [mistura(w[i][0], w[j][0], k), mistura(w[i][1], w[j][1], k)]; V.forEach((n, q) => C(q, X(q), y, q === 0 ? 4 * e : q === 1 ? 7 * e : 10 * e)); [[3, 1, 3, s[0]], [4, 0, 6, s[1]]].forEach(([de, ate, h, m], q) => D(q, mistura(X(de), X(ate), m), y + mistura(10, V[ate], m) * e + .4 * sin(PI * m), h * e)); T(i, v3(5.8, -2.58, 1.6)); };
};
const multiplos: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), y = -1.5, X = (n: number) => 3.95 + (n - 98) * .0365, L = varetas(v, 1, '#ffffff', .02), M = varetas(v, 2, TC, .03), P = pontos(v, 14, TA, .09), B = pontos(v, 1, '#ffffff', .12), T = placar(v, ['de 100 a 200, de 7 em 7', '(196 − 105)/7 = 13 pulos', '13 pulos, 14 números'], .34, '#ffffff', 12), N = placar(v, Array.from({ length: 14 }, (_, i) => `${105 + 7 * i}`), .28, '#ffffff', 3.5); L(0, v3(X(96), y, 0), v3(X(204), y, 0)); [100, 200].forEach((n, i) => M(i, v3(X(n), y - .28, .02), v3(X(n), y + .28, .02))); for (let i = 0; i < 14; i++) P(i, v3(X(105 + 7 * i), y, .05)); letreiros(v, [['100', X(100), y - .5, .05], ['200', X(200), y - .5, .05]], .24, TC, {}, 3); let n = 8; v.ponto('a', () => v3(X(105), y + .05, .05)); v.ponto('z', () => v3(X(196), y + .05, .05));
  return t => { po(t); const u = ((t / 12 + .9) % 1) * 15; n = min(13, Math.floor(u)); const k = n < 13 ? min(1, (u - n) * 1.5) : 0, x = X(105 + 7 * (n + k)); B(0, v3(x, y + .1 + .3 * sin(PI * k), .12)); N(n, v3(X(105 + 7 * n), y + .62, .1)); T(passos(t, 12, .9, 3).i, v3(5.8, -2.85, .55)); };
};

export const progAritmetica: Mergulho = {
  id: 'summary-matematica-progressao-aritmetica', materia: 'matematica', orgaos: ['maca', 'pinheiro'], nome: 'Degraus iguais',
  atos: [
    { trilho: 'O degrau', quando: 'A cada passo', onde: 'Na escada', titulo: ['Sempre o mesmo', 'degrau.'], tom: 'bancada', lugar: escada, dura: 12, planos: plano, retrato: .5,
      texto: '2, 5, 8, 11, 14, 17. De um para o outro, sempre 3. Isso é uma progressão aritmética, e o 3 é a razão, r. Para descobrir r, subtraia: um termo menos o anterior, nessa ordem. Se a razão é negativa, a escada desce. Se é zero, o chão é plano: 4, 4, 4 também é uma PA.',
      gancho: 'E o 50º termo?', rotulos: [{ t: 'A razão', em: 'r', d: 4, nota: 'A parte amarela: a mesma altura em todos os degraus.' }, { t: 'a₁ = 2', em: 'a', d: 4, nota: 'O primeiro termo: já está pronto, sem somar nada.' }],
      previsao: { pergunta: 'Na PA 20, 17, 14… a razão é…', opcoes: ['3', '−3'], certa: 1, porque: '17 − 20 = −3. Segundo menos primeiro.' } },
    { trilho: 'Os vãos', quando: 'Ao contar os saltos', onde: 'Entre as árvores', titulo: ['Seis árvores.', 'Cinco vãos.'], tom: 'campo', lugar: vaos, dura: 12, planos: plano, retrato: .5,
      texto: 'Da primeira à sexta árvore há cinco vãos, não seis. Na PA é igual: para chegar ao sexto termo, some a razão cinco vezes. Por isso aₙ = a₁ + (n − 1)r. Entre o 4º e o 10º termo são 6 saltos: a₁₀ = a₄ + 6r. Conte vãos e você nunca mais erra esse "menos um".',
      gancho: 'E a soma de todos?', rotulos: [{ t: 'Um vão: + r', em: 'v', d: 4, nota: 'Cada arco é uma soma da razão, e há um a menos.' }, { t: 'Partida', em: 'a', d: 4, nota: 'Você já está nela: não gasta nenhum salto.' }, { t: 'Chegada', em: 'z', d: 4, nota: 'O 6º termo, depois de cinco saltos contados.' }],
      previsao: { pergunta: 'a₁ = 2 e r = 3. O 10º termo é…', opcoes: ['29', '32'], certa: 0, porque: '2 + 9 × 3 = 29. São 9 saltos.' } },
    { trilho: 'O encaixe', quando: 'Ao somar tudo', onde: 'Com duas escadas', titulo: ['Vire uma cópia.', 'Fecha o retângulo.'], tom: 'ceu', lugar: gauss, dura: 12, planos: plano, retrato: .5,
      texto: 'Quanto é 1 + 2 + … + 8? Faça uma cópia da escada, vire e encaixe. Agora toda coluna mede 9: o primeiro mais o último. São 8 colunas: 72. Mas havia duas escadas, então divida: 36. A fórmula diz só isso: S = n(a₁ + aₙ)/2. Para usá-la, ache antes o último termo.',
      gancho: 'E se só derem o do meio?', rotulos: [{ t: 'A escada', em: 'a', d: 4, nota: 'A soma que você quer, com uma coluna por termo.' }, { t: 'A cópia', em: 'b', d: 4, nota: 'De cabeça para baixo: o 1 encontra o 8, o 2 o 7.' }, { t: 'Altura 9', em: 'h', d: 4, nota: 'Primeiro mais último, igual em todas as colunas.' }] },
    { trilho: 'O meio', quando: 'Ao nivelar', onde: 'Em torno do centro', titulo: ['O do meio', 'é a média.'], tom: 'noite', lugar: centro, dura: 13, planos: plano, retrato: .5,
      texto: '4, 7, 10, 13, 16. Tire do 13 o que passa de 10 e entregue ao 7: ficam iguais. O mesmo com 16 e 4. Todos viram 10. Então a soma é 5 × 10 = 50. Em três termos seguidos, o do meio é a média dos vizinhos. E ajuda a montar: chame os três de x − r, x e x + r, e a soma vira 3x.',
      gancho: 'Quantos múltiplos há?', rotulos: [{ t: 'O centro', em: 'm', d: 4, nota: 'A linha amarela: a altura depois de nivelar tudo.' }, { t: 'Falta 6', em: 'a', d: 4, nota: 'Recebe exatamente o que sobra na outra ponta.' }, { t: 'Sobra 6', em: 'b', d: 4, nota: 'Mesma distância do centro, para o lado de cima.' }] },
    { trilho: 'A contagem', quando: 'De 100 a 200', onde: 'De 7 em 7', titulo: ['Conte pulos.', 'Depois some um.'], tom: 'aurora', lugar: multiplos, dura: 12, planos: plano, retrato: .5,
      texto: 'Quantos múltiplos de 7 há entre 100 e 200? O primeiro é 105, o último é 196. É uma PA de razão 7. A distância é 91, e 91/7 = 13 pulos. Treze pulos ligam quatorze números. Responder 13 é o erro clássico. Cuidado também com as pontas: nem 100 nem 200 são múltiplos de 7.',
      gancho: '', rotulos: [{ t: '105', em: 'a', d: 4, nota: '7 × 15: o primeiro múltiplo que passa de 100.' }, { t: '196', em: 'z', d: 4, nota: '7 × 28: o último múltiplo antes de chegar a 200.' }] },
  ],
  fecho: 'Some a razão n − 1 vezes, não n. A soma é número de termos vezes a média das pontas, e o termo do meio é essa média.',
};
