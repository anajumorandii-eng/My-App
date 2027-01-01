import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { fase } from '../pecasCarga';
import { pontos } from '../pecasOnda';
import { TA, TB, TC, no3, poligono, polar, setor, varetas, type P2 } from '../pecasPlana';

const { PI, sin, round } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), G = PI / 180;

const primitivos: Lugar = v => {
  const po = poeira(v, 170, '#ffffff', .015), F = poligono(v, 4, '#6a8cff', { opaco: .22, fio: .012, esp: .03, z: -.4 }), R = varetas(v, 1, TA, .03), N = pontos(v, 2, '#ffffff', .09, { luz: 1.3 }); let a: P2 = [5, -1], b: P2 = [7, -1]; v.ponto('p', () => no3(a, .1)); v.ponto('r', () => v3(3.9 + .4, a[1] + (4.3 - a[0]) * (b[1] - a[1]) / (b[0] - a[0]), 0)); v.ponto('f', () => v3(7.9, -2.5, -.4));
  return t => { po(t); const u = .5 * sin(t * .5 + 1.2); a = [5.0, -1.3 - .45 * u]; b = [7.0, -1.0 + .5 * u]; F([[3.7, -2.9], [8.4, -2.9], [8.4, .1], [3.7, .1]]); const k = (b[1] - a[1]) / (b[0] - a[0]); R(0, v3(3.4, a[1] + (3.4 - a[0]) * k, 0), v3(8.7, a[1] + (8.7 - a[0]) * k, 0)); N(0, no3(a)); N(1, no3(b)); };
};
const aberturas: Lugar = v => {
  chao(v, -3.0, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), A = setor(v, TA), B = setor(v, TB), C = setor(v, TA), D = setor(v, TB), R = varetas(v, 6, '#ffffff', .022), T = placar(v, ['40° + 50° = 90°', '30° + 60° = 90°', '55° + 35° = 90°'], .24, '#ffffff', 9), U = placar(v, ['110° + 70° = 180°', '60° + 120° = 180°', '135° + 45° = 180°'], .24, '#ffffff', 10), c: P2 = [4.3, -2.0], d: P2 = [7.1, -2.0], X = [40, 30, 55], Y = [110, 60, 135]; let x = 40, y = 110; v.ponto('c', () => no3(polar(c, 1.25, x / 2 * G))); v.ponto('s', () => no3(polar(d, .95, y / 2 * G)));
  return t => { po(t); const u = fase(t, 9, .8) * 3, i = Math.floor(u) % 3, j = (i + 1) % 3, q = Math.min(1, Math.max(0, (u % 1 - .78) / .22)), k = q * q * (3 - 2 * q); x = X[i] + (X[j] - X[i]) * k; y = Y[i] + (Y[j] - Y[i]) * k; A(c, .95, 0, x * G); B(c, .95, x * G, 90 * G); C(d, .8, 0, y * G); D(d, .8, y * G, PI); [[c, 0], [c, x], [c, 90], [d, 0], [d, y], [d, 180]].forEach(([p, g], n) => R(n, no3(p as P2), no3(polar(p as P2, n < 3 ? 1.5 : 1.12, (g as number) * G)))); T(k > .5 ? j : i, v3(4.75, -2.45, .2), k > .05 && k < .95 ? 0 : 1); U(k > .5 ? j : i, v3(7.1, -2.45, .2), k > .05 && k < .95 ? 0 : 1); };
};
const cruzamento: Lugar = v => {
  chao(v, -3.1, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), c: P2 = [5.9, -1.35], S = [TA, TB, TA, TB].map(k => setor(v, k)), R = varetas(v, 2, '#ffffff', .03), g = Array.from({ length: 13 }, (_, i) => 30 + i * 10), T = placar(v, g.map(x => x + '°'), .3, TA, 4), T2 = placar(v, g.map(x => x + '°'), .3, TA, 4), U = placar(v, g.map(x => 180 - x + '°'), .3, TB, 4); let a = 60; v.ponto('a', () => no3(polar(c, .75, a / 2 * G))); v.ponto('b', () => no3(polar(c, .75, (a / 2 + 180) * G))); v.ponto('c', () => no3(polar(c, .75, (a + 180) / 2 * G)));
  return t => { po(t); a = 90 + 42 * sin(t * .45 + 1.6); const k = round((a - 30) / 10); a = a * .25 + (30 + k * 10) * .75; [0, a, 180, 180 + a].forEach((x, i) => S[i](c, .78, x * G, [a, 180, 180 + a, 360][i] * G)); R(0, no3(polar(c, 2.1, 0)), no3(polar(c, 2.1, PI))); R(1, no3(polar(c, 1.6, a * G)), no3(polar(c, 1.6, a * G + PI))); T(k, no3(polar(c, 1.2, a / 2 * G), .1)); T2(k, no3(polar(c, 1.2, (a / 2 + 180) * G), .1)); U(k, no3(polar(c, 1.2, (a + 180) / 2 * G), .1)); };
};
const transversal: Lugar = v => {
  chao(v, -3.1, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), R = varetas(v, 3, '#ffffff', .03), S = Array.from({ length: 8 }, (_, i) => setor(v, i % 2 ? TB : TA)), T = placar(v, ['correspondentes', 'alternos internos', 'colaterais: 180°'], .26, '#ffffff', 10), Y = [-.55, -2.05]; let a = 60, p: P2[] = [[6, Y[0]], [6, Y[1]]]; v.ponto('a', () => no3(polar(p[0], .55, a / 2 * G))); v.ponto('b', () => no3(polar(p[1], .55, a / 2 * G))); v.ponto('t', () => no3(polar(p[1], .9, (180 + a) * G)));
  return t => { po(t); a = 62 + 14 * sin(t * .5); const x = 5.55, d = (Y[0] - Y[1]) / Math.tan(a * G); p = [[x + d, Y[0]], [x, Y[1]]]; Y.forEach((y, i) => R(i, v3(3.7, y, 0), v3(8.3, y, 0))); R(2, no3(polar(p[1], .95, (180 + a) * G)), no3(polar(p[0], .7, a * G))); const q = Math.floor(fase(t, 12, .35) * 3), on = [[0, 4], [2, 4], [3, 4]][q]; for (let i = 0; i < 8; i++) { const k = i % 4, h = on.includes(i); S[i](p[i < 4 ? 0 : 1], h ? .5 : .24, [0, a, 180, 180 + a][k] * G, [a, 180, 180 + a, 360][k] * G); } T(q, v3(5.2, -2.85, .5)); };
};
const unica: Lugar = v => {
  const po = poeira(v, 150, '#ffffff', .015), R = varetas(v, 2, TA, .03), L = varetas(v, 1, TB, .03), P = pontos(v, 1, TC, .1, { luz: 1.3 }), X = pontos(v, 1, '#ffffff', .09, { luz: 1.3 }), T = placar(v, ['encontram-se', 'paralela: só uma'], .28, '#ffffff', 10), c: P2 = [5.9, -.75], Y = -2.2; let a = 0; v.ponto('p', () => no3(c, .1)); v.ponto('r', () => v3(4.2, Y, 0)); v.ponto('s', () => no3(polar(c, 1.9, a), 0));
  return t => { po(t); const s = sin(t * .55 + .55); a = .62 * Math.sign(s) * Math.max(0, Math.abs(s) - .3) / .7; R(0, v3(3.5, Y, 0), v3(8.5, Y, 0)); L(0, no3(polar(c, 2.5, a)), no3(polar(c, 2.5, a + PI))); P(0, no3(c)); const k = Math.abs(a) > .01, x = k ? c[0] + (Y - c[1]) / Math.tan(a) : 99; X(0, v3(x, Y, .05), x > 3.5 && x < 8.5 ? 1 : 0); T(k ? 0 : 1, v3(5.9, -2.75, .2)); };
};

export const planaBase: Mergulho = {
  id: 'summary-matematica-introducao-a-geometria-plana', materia: 'matematica', orgaos: [], nome: 'Do ponto ao teorema',
  atos: [
    { trilho: 'Sem definição', quando: 'Antes de qualquer conta', onde: 'No começo de tudo', titulo: ['Três ideias', 'que ninguém define.'], tom: 'noite', lugar: primitivos, dura: 8, planos: plano, retrato: .5,
      texto: 'Ponto, reta e plano são os objetos primitivos. A geometria não os define: aceita que existem e diz como se comportam. Por dois pontos passa uma única reta: mexa nos pontos, e a reta vai junto, sem opção. Ponto não tem tamanho, reta não tem espessura nem fim. O que se desenha é só um lembrete.',
      gancho: 'E quando duas retas se encontram?', rotulos: [{ t: 'Ponto', em: 'p', d: 4, nota: 'Uma posição, sem largura nem comprimento algum.' }, { t: 'Reta', em: 'r', d: 4, nota: 'Infinita dos dois lados. Dois pontos já a prendem.' }, { t: 'Plano', em: 'f', d: 4, nota: 'Uma folha sem borda: três pontos fora da reta a fixam.' }] },
    { trilho: 'A abertura', quando: 'Ao girar uma semirreta', onde: 'Em volta do vértice', titulo: ['Um quarto de volta.', 'Ou meia volta.'], tom: 'bancada', lugar: aberturas, dura: 9, planos: plano, retrato: .5,
      texto: 'Ângulo é a abertura entre duas semirretas de mesma origem. Não depende do comprimento delas. Dois ângulos que somam 90° são complementares; dois que somam 180° são suplementares. O complemento de 40° é 50°; o suplemento é 140°. A troca entre os dois nomes é o erro mais comum do capítulo.',
      gancho: 'E no cruzamento de duas retas?', rotulos: [{ t: 'Complementares', em: 'c', d: 4, nota: 'Juntos fecham um canto de parede: 90 graus.' }, { t: 'Suplementares', em: 's', d: 4, nota: 'Os dois juntos fecham uma linha reta: 180 graus.' }],
      previsao: { pergunta: 'Um ângulo é o dobro do seu suplemento. Quanto ele mede?', opcoes: ['60°', '120°'], certa: 1, porque: 'x + 2x = 180°, então x = 60° é o suplemento. O ângulo é o dobro: 120°.' } },
    { trilho: 'O cruzamento', quando: 'Ao girar uma das retas', onde: 'No encontro de duas', titulo: ['Frente a frente,', 'sempre iguais.'], tom: 'campo', lugar: cruzamento, dura: 8, planos: plano, retrato: .5,
      texto: 'Duas retas que se cruzam fazem quatro ângulos. Os que ficam de frente são opostos pelo vértice, e são iguais. Isso não é postulado: dá para provar. O amarelo mais o azul fazem 180°. O outro amarelo mais o mesmo azul também. Logo, os dois amarelos são iguais. É assim que um teorema nasce.',
      gancho: 'E se forem duas retas e mais uma?', rotulos: [{ t: 'Um', em: 'a', d: 4, nota: 'Somado ao azul vizinho, completa a linha reta.' }, { t: 'O oposto', em: 'b', d: 4, nota: 'Também completa a linha reta com o mesmo azul.' }, { t: 'O vizinho', em: 'c', d: 4, nota: 'É suplementar aos dois: por isso eles são iguais.' }] },
    { trilho: 'A transversal', quando: 'Ao cortar duas paralelas', onde: 'Em dois cruzamentos', titulo: ['O de baixo copia', 'o de cima.'], tom: 'aurora', lugar: transversal, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma reta corta duas paralelas e repete os mesmos ângulos nos dois cruzamentos. Oito aberturas, só dois valores. Correspondentes, na mesma posição, são iguais. Alternos internos, em lados opostos e entre as paralelas, são iguais. Colaterais internos, do mesmo lado, somam 180°. Sem paralelismo, nada disso vale.',
      gancho: 'E como saber que são paralelas?', rotulos: [{ t: 'Em cima', em: 'a', d: 4, nota: 'Basta conhecer este para achar os outros sete.' }, { t: 'Embaixo', em: 'b', d: 4, nota: 'Mesma posição no cruzamento, mesma medida.' }, { t: 'Transversal', em: 't', d: 4, nota: 'A reta que corta as duas e carrega o ângulo.' }],
      previsao: { pergunta: 'Dois colaterais internos medem x + 20° e 2x + 10°. Quanto vale x?', opcoes: ['50°', '10°'], certa: 0, porque: 'Colaterais somam 180°: 3x + 30° = 180°, então x = 50°.' } },
    { trilho: 'Só uma', quando: 'Por um ponto de fora', onde: 'Acima de uma reta', titulo: ['Gire à vontade.', 'Só uma não cruza.'], tom: 'ceu', lugar: unica, dura: 11, planos: plano, retrato: .5,
      texto: 'Por um ponto fora da reta passam infinitas retas, e todas acabam por cruzá-la, às vezes bem longe. Todas menos uma: a paralela. Euclides aceitou isso sem provar, como postulado. Dele saem os ângulos da transversal, a soma do triângulo e quase toda a geometria da prova. Postulado se aceita; teorema se demonstra.',
      gancho: '', rotulos: [{ t: 'Ponto de fora', em: 'p', d: 4, nota: 'Por aqui passa uma paralela, e apenas uma.' }, { t: 'A reta', em: 'r', d: 4, nota: 'Continua sem fim: o encontro pode estar longe.' }, { t: 'A que gira', em: 's', d: 4, nota: 'Qualquer inclinação a mais já garante o encontro.' }] },
  ],
  fecho: 'Ponto, reta e plano não se definem. Com poucos postulados saem os teoremas: opostos pelo vértice iguais e, nas paralelas, só dois valores de ângulo.',
};
