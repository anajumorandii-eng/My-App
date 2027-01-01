import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { ordens } from '../pecasSorte';
import { TA, TB, TC, TD, poligono, type P2 } from '../pecasPlana';

const { sin, PI } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
const BICHO = [['galinha', 1.15, .9], ['porco', 1.5, .25], ['ovelha', 1.5, .1]] as const;

const fila: Lugar = v => {
  const y = -2.35; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), X = [4.4, 5.8, 7.2], O = ordens(3), G = BICHO.map(([n, d, r]) => { const g = v.grupoVazio({ gira: [0, r, 0] }); criatura(v, n, d, { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, y); return { g, h: g.position.y }; }), T = placar(v, O.map((_, i) => `fila ${i + 1} de 6`), .4, '#ffffff', 8); letreiros(v, [['1º', X[0], y + 1.75, 0], ['2º', X[1], y + 1.75, 0], ['3º', X[2], y + 1.75, 0]], .32, '#ffffff', {}, 2); X.forEach((x, i) => v.ponto('abc'[i], () => v3(x, y + 1.95, 0)));
  return t => { po(t); const { i, j, k } = passos(t, 15, .65, 6, .35); G.forEach(({ g, h }, n) => { const a = O[i].indexOf(n), b = O[j].indexOf(n); g.position.set(mistura(X[a], X[b], k), h, .1 + (a === b ? 0 : .55 * sin(PI * k) * (a < b ? 1 : -1))); }); T(i, v3(5.8, y + .24, 2.2)); };
};
const fat: Lugar = v => {
  const y = -2.6; chao(v, y - .2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), V = [1, 2, 6, 24, 120], X = (i: number) => 4.2 + i * .82, C = colunas(v, 5, TB, .55), D = colunas(v, 1, TA, .57), e = 2.2 / 120, T = placar(v, ['1! = 1', '2! = 2 × 1 = 2', '3! = 3 × 2 × 1 = 6', '4! = 4 × 6 = 24', '5! = 5 × 24 = 120'], .36, '#ffffff', 10); letreiros(v, V.map((n, i) => [`${n}`, X(i), y + n * e + .3, 0] as [string, number, number, number]), .28, '#ffffff', {}, 3); letreiros(v, V.map((n, i) => [`${i + 1}!`, X(i), y + n * e + .64, 0] as [string, number, number, number]), .26, TA, {}, 2); let q = 4; v.ponto('a', () => v3(X(2), y + .95, .1)); v.ponto('b', () => v3(X(4) - .55, y + 120 * e - .1, .1));
  return t => { po(t); q = passos(t, 14, .15, 5).i; V.forEach((n, i) => C(i, X(i), y, i === q ? 0 : n * e)); D(0, X(q), y, V[q] * e); T(q, v3(5.8, y + .05, 1.3)); };
};
const podio: Lugar = v => {
  const y = -2.4; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), X = [5.55, 4.45, 6.65], H = [1.0, .7, .45], N = ['galinha', 'porco', 'ovelha', 'coelho'] as const, S = [.95, 1.15, 1.15, 1.25], R = [.2, .2, .1, .3], G = N.map((n, i) => { const g = v.grupoVazio({ gira: [0, R[i], 0] }); criatura(v, n, S[i], { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, 0); return { g, h: g.position.y }; }), O = ordens(4).filter((_, i) => i % 5 === 0), T = placar(v, ['1º lugar: 4 opções', '2º lugar: 3 opções', '3º lugar: 2 opções', '4 × 3 × 2 = 24 pódios'], .36, '#ffffff', 10); X.forEach((x, i) => poligono(v, 4, [TA, '#dfe6ee', '#d99a5a'][i], { opaco: 1, esp: .9 })(ret(x, y + H[i] / 2, 1.05, H[i]))); letreiros(v, [['1º', X[0], y + .5, .48], ['2º', X[1], y + .35, .48], ['3º', X[2], y + .22, .48]], .32, '#3a2a14', {}, 2); [0, 1, 2].forEach(i => v.ponto('abc'[i], () => v3(X[i], y + H[i] + .85, 0)));
  const lugar = (p: number): [number, number] => p < 3 ? [X[p], y + H[p]] : [7.75, y];
  return t => { po(t); const { i, j, k } = passos(t, 15, .9, O.length, .4); G.forEach(({ g, h }, n) => { const a = lugar(O[i].indexOf(n)), b = lugar(O[j].indexOf(n)); g.position.set(mistura(a[0], b[0], k), h + mistura(a[1], b[1], k) + (a === b ? 0 : .35 * sin(PI * k)), 0); }); T(passos(t, 14, .9, 4).i, v3(5.8, y + .22, 2.1)); };
};
const ana: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), X = [5.0, 5.85, 6.7], K = [TC, TB, TD], P = K.map(c => poligono(v, 4, c, { opaco: .85 })), L = escritos(v, ['A', 'N', 'A'], .6, '#1c2430', {}, 1.2), T = placar(v, ['com cores: 3! = 6 fichas', 'sem cores: ANA, AAN, NAA', '3!/2! = 3 palavras'], .35, '#ffffff', 11), O = ordens(3), R = escritos(v, ['ANA', 'AAN', 'NAA'], .34, '#ffffff', {}, 3); let pos = [0, 1, 2]; v.ponto('a', () => v3(X[pos[0]], -.65, .1)); v.ponto('b', () => v3(X[pos[2]], -.65, .1)); v.ponto('n', () => v3(X[pos[1]], -.65, .1));
  return t => { po(t); const { i, j, k } = passos(t, 15, .3, 6, .35), s = passos(t, 15, .9, 3).i; pos = [0, 1, 2].map(n => O[i].indexOf(n)); P.forEach((p, n) => { const x = mistura(X[O[i].indexOf(n)], X[O[j].indexOf(n)], k), y = -1.05 + (O[i].indexOf(n) === O[j].indexOf(n) ? 0 : .3 * sin(PI * k) * (n === 1 ? 1 : -1)); p(ret(x, y, .75, .8)); L(n, v3(x, y, .12)); }); [0, 1, 2].forEach(n => R(n, v3(4.75 + n * 1.1, -2.1, .1))); T(s, v3(5.85, -2.8, .6)); };
};
const juntos: Lugar = v => {
  const y = -2.35; chao(v, y, '#7a9a4a', '#4f6a2c'); const po = poeira(v, 60, '#f4ffe0', .014), G = ([['galinha', 1.05, .9], ['coelho', 1.05, .3], ['porco', 1.35, .25], ['ovelha', 1.35, .1]] as const).map(([n, d, r]) => { const g = v.grupoVazio({ gira: [0, r, 0] }); criatura(v, n, d, { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, y); return { g, h: g.position.y }; }), F = poligono(v, 4, TA, { opaco: .22, fio: .035 }), T = placar(v, ['os dois juntos viram um bloco', '3 blocos: 3! = 6', 'por dentro: 2! = 2', '6 × 2 = 12 filas'], .35, '#ffffff', 12), O = ordens(3), W = [1.75, 1.25, 1.25]; let c = 5; const xs = (o: number[]) => { const R = [0, 0, 0]; let x = 3.75; o.forEach(n => { R[n] = x + W[n] / 2; x += W[n]; }); return R; }; v.ponto('b', () => v3(c, y + 1.45, .1)); v.ponto('o', () => v3(G[3].g.position.x, y + 1.2, .1));
  return t => { po(t); const { i, j, k } = passos(t, 15, .65, 6, .35), a = xs(O[i]), b = xs(O[j]), x = [0, 1, 2].map(n => mistura(a[n], b[n], k)), s = floorPar(t); c = x[0]; G[0].g.position.set(c - .4 * s, G[0].h, .1); G[1].g.position.set(c + .4 * s, G[1].h, .1); G[2].g.position.set(x[1], G[2].h, a[1] === b[1] ? 0 : -.5 * sin(PI * k)); G[3].g.position.set(x[2], G[3].h, a[2] === b[2] ? 0 : .5 * sin(PI * k)); F([[c - .85, y + .02], [c + .85, y + .02], [c + .85, y + 1.3], [c - .85, y + 1.3]]); T(passos(t, 14, .9, 4).i, v3(5.8, y + .22, 2.2)); };
};
/** O par de dentro do bloco troca de lado a cada volta da fila. */
const floorPar = (t: number) => Math.floor(t / 15 + .9) % 2 ? -1 : 1;

export const contagemFila: Mergulho = {
  id: 'summary-matematica-o-problema-da-fila', materia: 'matematica', orgaos: ['galinha', 'porco', 'ovelha', 'coelho'], nome: 'Quando a ordem muda tudo',
  atos: [
    { trilho: 'A fila', quando: 'Ao trocar de lugar', onde: 'No sítio', titulo: ['Os mesmos três.', 'Seis filas.'], tom: 'campo', lugar: fila, dura: 15, planos: plano, retrato: .5,
      texto: 'Galinha, porco e ovelha em fila. Quantas filas dá para fazer? Três opções para o primeiro lugar, duas para o segundo, uma para o último: 3 × 2 × 1 = 6. Os bichos são os mesmos; mudou só a ordem, e isso já conta como outra fila. Esse é o teste do capítulo: se trocar dois de lugar muda a resposta, a ordem importa.',
      gancho: 'E com dez na fila?', rotulos: [{ t: '3 opções', em: 'a', d: 4, nota: 'Qualquer um dos três bichos pode abrir a fila.' }, { t: '2 opções', em: 'b', d: 4, nota: 'Um já foi escolhido: restam dois para este lugar.' }, { t: '1 opção', em: 'c', d: 4, nota: 'Fica quem sobrou: não há mais o que escolher.' }] },
    { trilho: 'O fatorial', quando: 'Ao crescer a fila', onde: 'Em colunas', titulo: ['Um a mais', 'multiplica tudo.'], tom: 'ceu', lugar: fat, dura: 14, planos: plano, retrato: .5,
      texto: 'O produto 5 × 4 × 3 × 2 × 1 tem nome: 5 fatorial, 5!. Cada pessoa nova multiplica o total anterior. Com 5, 120 filas. Com 10, mais de 3 milhões. Para simplificar, abra só até onde precisa: 10!/8! = 10 × 9 = 90, porque o 8! se cancela inteiro. E 0! = 1: há um jeito de arrumar nada.',
      gancho: 'E se sobrar gente?', rotulos: [{ t: '3! = 6', em: 'a', d: 4, nota: 'As seis filas do sítio, uma coluna bem baixinha.' }, { t: '5! = 120', em: 'b', d: 4, nota: 'Cinco vezes a coluna anterior, e não cinco a mais.' }],
      previsao: { pergunta: '6!/4! é igual a…', opcoes: ['30', '2'], certa: 0, porque: '6 × 5 = 30. O 4! se cancela.' } },
    { trilho: 'O pódio', quando: 'Com quatro atletas', onde: 'Em três lugares', titulo: ['Quatro correm.', 'Três sobem.'], tom: 'bancada', lugar: podio, dura: 15, planos: plano, retrato: .5,
      texto: 'Quatro na corrida, três no pódio. Não é 4!, porque nem todos sobem. São 4 opções para o primeiro, 3 para o segundo, 2 para o terceiro: 24. Isso é um arranjo: escolher e pôr em ordem. A fórmula n!/(n − p)! só corta a cauda do fatorial. Multiplicar os lugares disponíveis é mais rápido e erra menos.',
      gancho: 'E com letras repetidas?', rotulos: [{ t: '1º: 4', em: 'a', d: 4, nota: 'Os quatro atletas ainda podem chegar aqui.' }, { t: '2º: 3', em: 'b', d: 4, nota: 'Um já venceu: sobram três para este degrau.' }, { t: '3º: 2', em: 'c', d: 4, nota: 'Restam dois, e um deles vai ficar de fora.' }],
      previsao: { pergunta: '5 corredores. Quantos pódios de 3?', opcoes: ['60', '120'], certa: 0, porque: '5 × 4 × 3 = 60. Dois ficam fora.' } },
    { trilho: 'As iguais', quando: 'Na palavra ANA', onde: 'Com três fichas', titulo: ['Troque os dois As.', 'Nada mudou.'], tom: 'noite', lugar: ana, dura: 15, planos: plano, retrato: .5,
      texto: 'Embaralhe as fichas de ANA. Com cores diferentes, são 6 arrumações. Agora apague as cores: trocar um A pelo outro não muda a palavra. Cada palavra foi contada 2 vezes, os 2! jeitos de trocar os As. Divida: 3!/2! = 3. Em BANANA são três As e dois Ns: 6!/(3! × 2!) = 60.',
      gancho: 'E quem quer ficar junto?', rotulos: [{ t: 'Um A', em: 'a', d: 4, nota: 'A cor existe só para você ver a troca acontecer.' }, { t: 'O outro A', em: 'b', d: 4, nota: 'Sem a cor, ninguém distingue este do primeiro.' }, { t: 'N', em: 'n', d: 4, nota: 'Aparece uma vez só: não causa nenhuma repetição.' }] },
    { trilho: 'O bloco', quando: 'Sempre juntos', onde: 'Na mesma fila', titulo: ['Cole os dois.', 'Depois solte.'], tom: 'tarde', lugar: juntos, dura: 15, planos: plano, retrato: .5,
      texto: 'Quatro bichos em fila, com a galinha e o coelho sempre juntos. Cole os dois: agora são três blocos, 3! = 6. Dentro do bloco, eles ainda podem trocar de lado: vezes 2. Dá 12. E se não puderem ficar juntos? Total menos juntos: 24 − 12 = 12. O erro mais comum é esquecer a troca de dentro.',
      gancho: '', rotulos: [{ t: 'O bloco', em: 'b', d: 4, nota: 'Anda como se fosse um só, mas tem dois por dentro.' }, { t: 'Livre', em: 'o', d: 4, nota: 'Não tem exigência: conta como um bloco sozinho.' }] },
  ],
  fecho: 'A ordem importa: multiplique os lugares. Divida pelas repetições iguais, e cole em bloco quem precisa ficar junto.',
};
