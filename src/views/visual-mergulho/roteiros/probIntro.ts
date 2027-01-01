import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { escritos, letreiros } from '../pecasMedida';
import { passos } from '../pecasCiclo';
import { colunas } from '../pecasFuncao';
import { dado } from '../pecasSorte';
import { TA, TB, TC, no3, poligono, type P2 } from '../pecasPlana';

const { max, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];

const razao: Lugar = v => {
  const y = -2.75; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), G = dado(v, .8), F = [1, 2, 3, 4, 5, 6].map(() => dado(v, .42)), X = (i: number) => 4.15 + i * .66, S = poligono(v, 4, TA, { opaco: .3, z: -.35 }), T = placar(v, ['6 faces possíveis', 'maior que 4: o 5 e o 6', '2/6 = 1/3, perto de 33%'], .36, '#ffffff', 11), N = [3, 5, 6, 2, 5, 1]; v.ponto('g', () => v3(5.8, -.15, .1)); v.ponto('p', () => v3(X(1), -1.5, .1)); v.ponto('f', () => v3(X(4.5), -1.45, .1));
  return t => { po(t); const r = passos(t, 15, .9, 6); G(N[r.i], v3(5.8, -.55, 0), max(0, 1 - r.u * 2.4)); const { i } = passos(t, 12, .05, 3); F.forEach((f, n) => f(n + 1, v3(X(n), -1.75, 0), 0, i > 0 && n < 4 ? .78 : 1)); S(ret(X(4.5), -1.75, 1.35, .72), i > 0); T(i, v3(5.8, y + .22, 1.1)); };
};
const soma: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), e = .36, x0 = 4.65, y0 = -2.35, A = dado(v, .42), B = dado(v, .42), C = Array.from({ length: 36 }, (_, n) => ({ a: n % 6, b: floor(n / 6) })).map(c => ({ ...c, P: poligono(v, 4, c.a + c.b === 5 ? TA : TB, { opaco: c.a + c.b === 5 ? .9 : .4, fio: .01 }) })), R = poligono(v, 4, '#ffffff', { opaco: .9, fio: .03, z: -.06 }), N = escritos(v, C.map(c => `${c.a + c.b + 2}`), .22, '#ffffff', {}, 1.5), T = placar(v, ['6 × 6 = 36 pares', 'soma 7: seis pares', '6/36 = 1/6', 'soma 12: um só par, 1/36'], .34, '#ffffff', 11), c = (a: number, b: number): P2 => [x0 + a * e, y0 + b * e]; C.forEach(({ a, b, P }, n) => { P(ret(...c(a, b), e * .9, e * .9)); N(n, no3(c(a, b), .08)); }); let q = [2, 3]; const S = [[2, 3], [5, 0], [1, 4], [5, 5], [0, 5], [3, 1]]; v.ponto('s', () => no3([c(0, 5)[0], c(0, 5)[1] + .15], .1)); v.ponto('d', () => no3([c(5, 5)[0], c(5, 5)[1] + .15], .1)); v.ponto('n', () => v3(7.5, -.5, .1));
  return t => { po(t); const r = passos(t, 15, .9, 6); q = S[r.i]; const g = max(0, 1 - r.u * 2.4); A(q[0] + 1, v3(7.35, -.8, 0), g); B(q[1] + 1, v3(7.9, -1.35, 0), g * .999); R(ret(...c(q[0], q[1]), e * 1.18, e * 1.18)); T(passos(t, 14, .9, 4).i, v3(5.8, -3.02, .55)); };
};
const uniao: Lugar = v => {
  const y = -2.9; chao(v, y, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), F = [1, 2, 3, 4, 5, 6].map(() => dado(v, .48)), P: P2[] = [[7.75, -.9], [4.6, -.75], [7.75, -1.7], [4.6, -1.55], [6.55, -1.15], [5.58, -1.15]], A = poligono(v, 64, TB, { opaco: .22, z: -.35 }), B = poligono(v, 64, TC, { opaco: .22, z: -.38 }), T = placar(v, ['par: 3 faces', 'maior que 4: 2 faces', '3 + 2 − 1 = 4: o 6 entrou duas vezes', '4/6 = 2/3'], .34, '#ffffff', 14), oval = (x: number, w: number): P2[] => Array.from({ length: 64 }, (_, i) => [x + w * Math.cos(i / 32 * Math.PI), -1.15 + .95 * Math.sin(i / 32 * Math.PI)]); A(oval(4.98, 1.06)); B(oval(6.1, .96)); v.ponto('p', () => v3(4.6, -.35, .1)); v.ponto('m', () => v3(6.55, -.55, .1)); v.ponto('d', () => v3(5.58, -.9, .1));
  return t => { po(t); const { i } = passos(t, 14, .9, 4), on = [[2, 4, 6], [5, 6], [6], [2, 4, 5, 6]][i]; F.forEach((f, n) => f(n + 1, v3(P[n][0], P[n][1], 0), 0, on.includes(n + 1) ? 1.1 : .75)); T(i, v3(5.8, y + .22, .9)); };
};
const condiciona: Lugar = v => {
  const y = -2.9; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), F = [1, 2, 3, 4, 5, 6].map(() => dado(v, .5)), X = (n: number) => 4.55 + (n % 3) * 1.25, Y = (n: number) => -.65 - floor(n / 3) * .95, S = poligono(v, 4, TA, { opaco: .25, z: -.4 }), T = placar(v, ['sair o 6: 1 em 6', 'dica: saiu um número par', 'sobram 2, 4 e 6', 'sair o 6, sabendo disso: 1 em 3'], .34, '#ffffff', 13); v.ponto('p', () => v3(X(1), Y(1) + .3, .1)); v.ponto('s', () => v3(X(5), Y(5) + .3, .1)); v.ponto('i', () => v3(X(0), Y(0) + .3, .1));
  return t => { po(t); const { i, u } = passos(t, 14, .2, 4), k = i < 2 ? 1 : 0; F.forEach((f, n) => f(n + 1, v3(X(n), Y(n), 0), 0, n % 2 ? 1 : i === 1 && u > .6 ? mistura(1, .45, (u - .6) / .4) : k ? 1 : .45)); S(ret(X(5), Y(5), .95, .85), i === 0 || i === 3); T(i, v3(5.8, y + .22, .9)); };
};
const memoria: Lugar = v => {
  const y = -2.6; chao(v, y, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), F = [0, 1, 2, 3].map(() => dado(v, .55)), X = (i: number) => 4.3 + i * 1.02, T = placar(v, ['6, 6, 6… e agora?', 'o dado não tem memória', 'a chance do 6 continua 1/6'], .36, '#ffffff', 11), N = [6, 3, 1, 5, 2, 6]; v.ponto('a', () => v3(X(1), -1.0, .1)); v.ponto('n', () => v3(X(3), -.95, .1));
  return t => { po(t); [0, 1, 2].forEach(i => F[i](6, v3(X(i), -1.4, 0))); const r = passos(t, 12, .9, 6); F[3](N[r.i], v3(X(3), -1.4, 0), max(0, 1 - r.u * 1.6)); T(passos(t, 12, .9, 3).i, v3(5.8, y + .24, 1.1)); };
};
const viciado: Lugar = v => {
  const y = -2.55; chao(v, y - .2, '#2f4a3a', '#1c3024'); const po = poeira(v, 80, '#dcffe8', .016), C = colunas(v, 6, TB, .4), D = colunas(v, 1, TC, .4), L = poligono(v, 4, TA, { opaco: .9, esp: .03, fio: 0, z: .35 }), P = [[1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6], [.1, .1, .1, .1, .1, .5]], e = 4.2, X = (i: number) => 4.2 + i * .62, T = placar(v, ['dado honesto: todas 1/6', 'dado viciado: o 6 sai metade das vezes', 'viciado: "2 em 6" não vale'], .33, '#ffffff', 14); letreiros(v, [1, 2, 3, 4, 5, 6].map((n, i) => [`${n}`, X(i), y + .16, .35] as [string, number, number, number]), .26, '#0e2a36', {}, 1.5); let m = 1; v.ponto('s', () => v3(X(5), y + mistura(1 / 6, .5, m) * e + .05, .1)); v.ponto('o', () => v3(X(1), y + mistura(1 / 6, .1, m) * e + .05, .1)); v.ponto('l', () => v3(X(3), y + e / 6 + .02, .35));
  return t => { po(t); const { i, j, k } = passos(t, 12, .9, 3, .35), w = [0, 1, 1]; m = mistura(w[i], w[j], k); P[0].forEach((p, n) => n < 5 ? C(n, X(n), y, mistura(p, P[1][n], m) * e) : D(0, X(5), y, mistura(p, P[1][5], m) * e)); L(ret(X(2.5), y + e / 6, 3.7, .035)); T(i, v3(5.75, y, 1.2)); };
};

export const probIntro: Mergulho = {
  id: 'mat-probabilidade-contagem', materia: 'matematica', orgaos: ['dado'], nome: 'A medida do acaso',
  atos: [
    { trilho: 'A razão', quando: 'Ao lançar o dado', onde: 'Entre seis faces', titulo: ['Quantas servem', 'entre todas?'], tom: 'noite', lugar: razao, dura: 15, planos: plano, retrato: .5,
      texto: 'Um dado honesto tem seis faces com a mesma chance. Qual a chance de sair mais que 4? Servem o 5 e o 6: duas em seis, 1/3. Casos que servem sobre casos possíveis. O resultado fica sempre entre 0, impossível, e 1, certo. Se a sua conta der 1,2 ou um número negativo, há erro.',
      gancho: 'E com dois dados?', rotulos: [{ t: 'O lançamento', em: 'g', d: 4, nota: 'O resultado muda a cada vez; a chance, não.' }, { t: 'Possíveis: 6', em: 'p', d: 4, nota: 'Todos os resultados, cada um com a mesma chance.' }, { t: 'Servem: 2', em: 'f', d: 4, nota: '"Maior que 4" não inclui o próprio número 4.' }] },
    { trilho: 'Os pares', quando: 'Com dois dados', onde: 'Em 36 casas', titulo: ['Sete é fácil.', 'Doze é raro.'], tom: 'ceu', lugar: soma, dura: 15, planos: plano, retrato: .5,
      texto: 'Dois dados somam de 2 a 12. São 11 somas, mas elas não têm a mesma chance. Monte a tabela: 36 pares iguais em chance. A soma 7 aparece em seis deles, e a 12 em um só. Então 7 tem 6/36 e 12 tem 1/36. Conte sempre casos com a mesma chance. Dizer "1 em 11" é o erro clássico.',
      gancho: 'E com um "ou" no meio?', rotulos: [{ t: 'Soma 7', em: 's', d: 4, nota: 'Uma diagonal inteira: seis jeitos de chegar a 7.' }, { t: 'Soma 12', em: 'd', d: 4, nota: 'Só com 6 e 6: uma casa entre as trinta e seis.' }, { t: 'Os dados', em: 'n', d: 4, nota: '(2, 5) e (5, 2) são casas diferentes na tabela.' }],
      previsao: { pergunta: 'Qual soma é mais provável?', opcoes: ['6', '9'], certa: 0, porque: 'A 6 tem 5 pares; a 9 tem 4.' } },
    { trilho: 'A união', quando: 'Com um ou outro', onde: 'Em dois conjuntos', titulo: ['O 6 entrou', 'duas vezes.'], tom: 'campo', lugar: uniao, dura: 14, planos: plano, retrato: .5,
      texto: 'Sair par ou maior que 4. Pares: 2, 4 e 6. Maiores que 4: 5 e 6. Somar 3 + 2 dá 5, mas o 6 está nos dois grupos. Tire uma vez: 4 faces, 4/6 = 2/3. Em símbolos, P(A ou B) = P(A) + P(B) − P(A e B). E o que ficou fora, o 1 e o 3, tem chance 1 − 2/3 = 1/3: o complemento.',
      gancho: 'E se eu souber uma parte?', rotulos: [{ t: 'Pares', em: 'p', d: 4, nota: 'O 2, o 4 e o 6: metade das faces do dado.' }, { t: 'Maiores que 4', em: 'm', d: 4, nota: 'O 5 e o 6: um terço de todas as faces do dado.' }, { t: 'Nos dois', em: 'd', d: 4, nota: 'O 6 é par e também é maior que 4: conte uma vez.' }] },
    { trilho: 'A dica', quando: 'Ao saber que é par', onde: 'No mesmo dado', titulo: ['A dica encolhe', 'o mundo.'], tom: 'tarde', lugar: condiciona, dura: 14, planos: plano, retrato: .5,
      texto: 'A chance do 6 é 1/6. Agora alguém espia e conta: saiu par. Apague o 1, o 3 e o 5. Restam três faces, e o 6 é uma delas: 1/3. Essa é a probabilidade condicional. A informação muda o total, e é o novo total que vai embaixo da fração. Pergunte sempre: entre quais estou escolhendo agora?',
      gancho: 'E o que já saiu conta?', rotulos: [{ t: 'Ainda vale', em: 'p', d: 4, nota: 'É par: continua valendo dentro do novo total.' }, { t: 'O que eu quero', em: 's', d: 4, nota: 'A mesma face de antes, agora entre só três.' }, { t: 'Descartado', em: 'i', d: 4, nota: 'É ímpar: a dica já diz que isso não aconteceu.' }],
      previsao: { pergunta: 'Saiu par. A chance de ser maior que 3 é…', opcoes: ['1/2', '2/3'], certa: 1, porque: 'Entre 2, 4 e 6, servem o 4 e o 6.' } },
    { trilho: 'A memória', quando: 'Depois de três 6', onde: 'Na mesa', titulo: ['O dado não sabe', 'o que já saiu.'], tom: 'aurora', lugar: memoria, dura: 12, planos: plano, retrato: .5,
      texto: 'Saíram três 6 seguidos. O próximo é mais difícil? Não. O dado não guarda nada: a chance continua 1/6. Quando um resultado não muda a chance do outro, eles são independentes. Não confunda com a pergunta "quatro 6 seguidos, antes de lançar": essa é 1/6 quatro vezes, bem rara. Depois que três já saíram, só falta um.',
      gancho: 'E se o dado não for honesto?', rotulos: [{ t: 'Já saiu', em: 'a', d: 4, nota: 'Agora é certeza: não entra mais como chance.' }, { t: 'O próximo', em: 'n', d: 4, nota: 'Seis faces, a mesma chance que no primeiro.' }] },
    { trilho: 'O viciado', quando: 'Com peso escondido', onde: 'Em seis colunas', titulo: ['Contar faces', 'nem sempre serve.'], tom: 'bancada', lugar: viciado, dura: 12, planos: plano, retrato: .5,
      texto: 'Um dado com peso escondido: o 6 sai metade das vezes, e as outras faces dividem a outra metade, 1/10 cada. Ainda são seis faces, mas contar não serve mais, porque elas não têm a mesma chance. Aqui, some as chances: 5 ou 6 dá 0,1 + 0,5 = 0,6. O total de todas continua 1.',
      gancho: '', rotulos: [{ t: 'O 6: metade', em: 's', d: 4, nota: 'Cresceu à custa das outras cinco faces do dado.' }, { t: 'As outras', em: 'o', d: 4, nota: 'Um décimo cada uma: juntas, a outra metade.' }, { t: 'Honesto: 1/6', em: 'l', d: 4, nota: 'A altura que todas teriam sem o peso escondido.' }] },
  ],
  fecho: 'Conte o que serve sobre o total, mas só com casos de mesma chance. Uma dica muda o total; o que já saiu não muda o próximo.',
};
