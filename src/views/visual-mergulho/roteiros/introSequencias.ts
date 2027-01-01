import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { TA, TB, TC, TD, no3, poligono, varetas, type P2 } from '../pecasPlana';

const { sin, cos, PI, floor, min } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const posicao: Lugar = v => {
  const y = -2.5; chao(v, y - .2, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), V = [2, 5, 8, 11, 14], X = V.map((_, i) => 4.2 + i * .82), C = colunas(v, 5, TB, .5), D = colunas(v, 1, TA, .52), e = .17; letreiros(v, V.map((n, i) => [`${n}`, X[i], y + n * e + .32, 0] as [string, number, number, number]), .28, '#ffffff', {}, 3); letreiros(v, V.map((_, i) => [`${i + 1}ª`, X[i], y + .15, .3] as [string, number, number, number]), .24, '#0e2a36', {}, 3); const T = placar(v, ['a₁ = 2', 'a₂ = 5', 'a₃ = 8', 'a₄ = 11', 'a₅ = 14'], .38, '#ffffff', 6); let q = 3; v.ponto('p', () => v3(X[q] + .2, y + .2, .35)); v.ponto('v', () => v3(X[q], y + V[q] * e + .5, .1));
  return t => { po(t); q = passos(t, 12, .9, 5).i; V.forEach((n, i) => C(i, X[i], y, i === q ? .001 : n * e)); D(0, X[q], y, V[q] * e); T(q, v3(5.8, -2.47, 1.5)); };
};
const quadrados: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), K = [TA, TB, TC, TD, '#ffb37a'], e = .47, x0 = 4.65, y0 = -2.6, Q: { P: ReturnType<typeof poligono>; n: number; a: number; b: number }[] = []; for (let n = 0; n < 5; n++) for (let j = 0; j < 2 * n + 1; j++) { const a = j <= n ? n : 2 * n - j, b = j <= n ? j : n; Q.push({ P: poligono(v, 4, K[n], { opaco: .92, esp: .08 }), n, a, b }); } const T = placar(v, ['1', '1 + 3 = 4', '1 + 3 + 5 = 9', '1 + 3 + 5 + 7 = 16', '1 + 3 + 5 + 7 + 9 = 25'], .36, '#ffffff', 11); let m = 4; v.ponto('l', () => v3(x0 + (m + .5) * e, y0 + (m + .7) * e, .1)); v.ponto('u', () => v3(x0 + .5 * e, y0 + .6 * e, .1));
  return t => { po(t); const { i, u } = passos(t, 14, .15, 5); m = i; Q.forEach(({ P, n, a, b }) => { const d = n === i ? (1 - min(1, u * 3)) * .5 : 0; P(ret(x0 + a * e + .02 + d, y0 + b * e + .02 + d, e - .04, e - .04), n <= i); }); T(i, v3(5.8, -3.1, .55)); };
};
const receitas: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), X = (n: number) => 3.95 + (n - 1) * .42, Y = [-.75, -2.1], L = varetas(v, 2, '#ffffff', .016), P = pontos(v, 20, '#ffffff', .07), S = varetas(v, 9 * 12, TC, .022), D = varetas(v, 24, TD, .028), B = pontos(v, 2, TA, .14), T = placar(v, ['aₙ = aₙ₋₁ + 3: de um em um', 'aₙ = 3n − 1: direto ao 10º, 29'], .32, '#ffffff', 13); Y.forEach((y, i) => { L(i, v3(X(1), y, 0), v3(X(10), y, 0)); for (let n = 1; n <= 10; n++) P(i * 10 + n - 1, v3(X(n), y, .03)); }); const arco = (a: number, b: number, y: number, h: number, u: number) => v3(a + (b - a) * u, y + h * sin(PI * u), .05); for (let k = 0; k < 24; k++) D(k, arco(X(1), X(10), Y[1], .75, k / 24), arco(X(1), X(10), Y[1], .75, (k + 1.03) / 24)); letreiros(v, [1, 10].flatMap(n => Y.map(y => [`${n}º`, X(n), y - .32, .05] as [string, number, number, number])), .2, '#ffffff', {}, 2.5); v.ponto('r', () => v3(X(4) + .2, Y[0] + .2, .05)); v.ponto('e', () => v3(X(5.5), Y[1] + .78, .05));
  return t => { po(t); const u = ((t / 12 + .9) % 1) * 11, k = min(9, u); for (let n = 0; n < 9; n++) for (let s = 0; s < 12; s++) { const on = n + s / 12 < k ? 1 : 0; S(n * 12 + s, arco(X(n + 1), X(n + 2), Y[0], .22, s / 12), arco(X(n + 1), X(n + 2), Y[0], .22, (s + 1.05) / 12), on); } const n = floor(min(8.999, k)); B(0, arco(X(n + 1), X(n + 2), Y[0], .22, min(1, k - n))); B(1, arco(X(1), X(10), Y[1], .75, min(1, u / 1.6))); T(passos(t, 12, .6, 2).i, v3(5.85, -3.05, .55)); };
};
const cordas: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), c: P2 = [5.8, -1.25], R = 1.35, N = 90, W = varetas(v, N, '#ffffff', .026), P = pontos(v, 6, TA, .1), C = varetas(v, 15, TB, .02), q = (a: number): P2 => [c[0] + R * cos(a), c[1] + R * sin(a)], A = [.2, 1.15, 2.3, 3.2, 4.35, 5.25]; for (let i = 0; i < N; i++) W(i, no3(q(i / N * 2 * PI)), no3(q((i + 1.05) / N * 2 * PI))); const F = poligono(v, 48, TC, { opaco: .2, fio: 0, z: -.05 }); F(Array.from({ length: 48 }, (_, i) => q(i / 48 * 2 * PI))); const T = placar(v, ['2 pontos: 2 partes', '3 pontos: 4 partes', '4 pontos: 8 partes', '5 pontos: 16 partes', '6 pontos: 31, e não 32'], .34, '#ffffff', 11); let n = 6; v.ponto('p', () => no3(q(A[1]), .1)); v.ponto('c', () => no3(q(A[3]), .1));
  return t => { po(t); const { i } = passos(t, 15, .5, 5); n = i + 2; let k = 0; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) C(k++, no3(q(A[a]), .04), no3(q(A[b]), .04), a < n && b < n ? 1 : 0); A.forEach((a, j) => P(j, no3(q(a), .08), j < n ? 1 : 0)); T(i, v3(5.8, -3.1, .55)); };
};
const ritmos: Lugar = v => {
  const y = -2.55; chao(v, y - .2, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), A = colunas(v, 6, TB, .24), B = colunas(v, 6, TC, .24), T = placar(v, ['plateia: soma 4 a cada fileira', 'bactérias: dobra a cada hora'], .33, '#ffffff', 12), e = .043, X = (n: number, k: number) => 3.95 + n * .32 + k * 2.15; let m = 5; v.ponto('a', () => v3(X(5, 0), y + 30 * e + .05, .1)); v.ponto('b', () => v3(X(5, 1), y + 64 * e + .05, .1));
  return t => { po(t); const u = min(1, ((t / 8 + .2) % 1) * 1.5); m = floor(u * 5.99); for (let n = 0; n < 6; n++) { A(n, X(n, 0), y, n <= m ? (10 + 4 * n) * e : 0); B(n, X(n, 1), y, n <= m ? 2 * 2 ** n * e : 0); } T(passos(t, 12, .6, 2).i, v3(5.8, -2.54, 1.6)); };
};

export const introSequencias: Mergulho = {
  id: 'summary-matematica-introducao-as-sequencias', materia: 'matematica', orgaos: [], nome: 'Qual vem depois?',
  atos: [
    { trilho: 'A posição', quando: 'Ao enfileirar números', onde: 'Lugar por lugar', titulo: ['O lugar é um.', 'O valor é outro.'], tom: 'ceu', lugar: posicao, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma sequência é uma fila de números com lugar marcado: 2, 5, 8, 11, 14. Escreve-se a₄ = 11. O 4 pequeno é a posição; o 11 é o valor. Trocar um pelo outro é o erro mais comum do capítulo. É uma função: entra a posição, 1, 2, 3, e sai o termo. Não existe posição 2,5.',
      gancho: 'E como achar o padrão?', rotulos: [{ t: 'Posição', em: 'p', d: 4, nota: 'O número de ordem na fila: sempre inteiro e positivo.' }, { t: 'Valor', em: 'v', d: 4, nota: 'O que está guardado naquele lugar: pode ser qualquer número.' }] },
    { trilho: 'Os quadrados', quando: 'Ao crescer em L', onde: 'Com quadradinhos', titulo: ['O que entra', 'em cada passo?'], tom: 'bancada', lugar: quadrados, dura: 14, planos: plano, retrato: .5,
      texto: '1, 4, 9, 16, 25. De um para o outro entram 3, 5, 7, 9. Por quê? Porque cada quadrado maior recebe um L de quadradinhos, e o L seguinte tem sempre 2 a mais. Para ler um padrão, olhe primeiro as diferenças. Se elas não ajudarem, teste a divisão entre vizinhos. Depois, quadrados e cubos.',
      gancho: 'Preciso calcular um por um?', rotulos: [{ t: 'O L novo', em: 'l', d: 4, nota: 'Um ímpar de cada vez: é ele que fecha o quadrado.' }, { t: 'O começo', em: 'u', d: 4, nota: 'Um quadradinho só: o primeiro termo da sequência.' }],
      previsao: { pergunta: 'A soma dos 10 primeiros ímpares é…', opcoes: ['100', '55'], certa: 0, porque: 'Eles montam um quadrado de lado 10.' } },
    { trilho: 'As receitas', quando: 'Para achar o 10º', onde: 'Por dois caminhos', titulo: ['Passo a passo', 'ou de uma vez.'], tom: 'noite', lugar: receitas, dura: 12, planos: plano, retrato: .5,
      texto: 'A mesma fila, 2, 5, 8…, tem duas receitas. Por recorrência: o próximo é o anterior mais 3. Para chegar ao décimo, você passa por todos. Por fórmula: aₙ = 3n − 1. Põe n = 10 e sai 29, direto. A recorrência sem o primeiro termo não serve: "some 3" começa de onde?',
      gancho: 'Três termos bastam para decidir?', rotulos: [{ t: 'Recorrência', em: 'r', d: 4, nota: 'Nove pulos de 3 para ir do primeiro ao décimo.' }, { t: 'Fórmula', em: 'e', d: 4, nota: 'Um salto só: depende da posição, não do vizinho.' }] },
    { trilho: 'A armadilha', quando: 'Ao ligar os pontos', onde: 'Em um círculo', titulo: ['2, 4, 8, 16…', 'e então 31.'], tom: 'aurora', lugar: cordas, dura: 15, planos: plano, retrato: .5,
      texto: 'Marque pontos no círculo e ligue todos. Em quantas partes ele fica? 2, 4, 8, 16. O próximo seria 32, certo? São 31. O padrão estava só parecendo dobrar. Poucos termos nunca provam uma regra: sempre há outra fórmula que passa pelos mesmos números. Na prova, use a regra que o enunciado der.',
      gancho: 'E fora da prova?', rotulos: [{ t: 'Ponto', em: 'p', d: 4, nota: 'Cada ponto novo se liga a todos os que já existiam.' }, { t: 'Corda', em: 'c', d: 4, nota: 'Ao cruzar as outras, ela corta mais pedaços.' }],
      previsao: { pergunta: '1, 2, 4… o próximo é certamente 8?', opcoes: ['sim', 'não'], certa: 1, porque: 'Pode ser 7, se a regra for somar 1, 2, 3…' } },
    { trilho: 'Os ritmos', quando: 'Ao ler o enunciado', onde: 'Plateia e bactérias', titulo: ['Soma igual', 'ou vezes igual?'], tom: 'campo', lugar: ritmos, dura: 12, planos: plano, retrato: .5,
      texto: 'Uma plateia: 10 lugares na primeira fileira, 4 a mais em cada uma. Soma fixa. Bactérias: 2, 4, 8, 16. Multiplicação fixa. No começo a plateia ganha; na quinta posição já perde. Procure as palavras: "a mais por" indica soma; "dobra", "triplica" e "por cento" indicam multiplicação.',
      gancho: '', rotulos: [{ t: 'Plateia', em: 'a', d: 4, nota: 'Degraus iguais: o topo das colunas fica em linha reta.' }, { t: 'Bactérias', em: 'b', d: 4, nota: 'Degraus que dobram: o topo das colunas faz uma curva.' }] },
  ],
  fecho: 'Separe a posição do valor, olhe diferenças e divisões, escolha entre recorrência e fórmula, e não confie em três termos só.',
};
