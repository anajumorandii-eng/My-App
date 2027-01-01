import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { dado, moeda } from '../pecasSorte';
import { TA, TB, TC, poligono, polar, type P2 } from '../pecasPlana';

const { max, PI, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const roda = (c: P2, r: number): P2[] => Array.from({ length: 64 }, (_, i) => polar(c, r, i / 64 * 2 * PI));

const umaMoeda: Lugar = v => {
  const y = -2.85; chao(v, y, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), G = moeda(v, 1.1), A = moeda(v, .75), B = moeda(v, .75), T = placar(v, ['saiu cara? então não saiu coroa', 'os dois juntos: chance zero', 'um ou outro: 1/2 + 1/2 = 1'], .34, '#ffffff', 13); A(true, v3(7.1, -.45, 0)); B(false, v3(7.1, -1.85, 0)); v.ponto('g', () => v3(5.0, -.5, .1)); v.ponto('a', () => v3(7.1, -.15, .1)); v.ponto('b', () => v3(7.1, -1.5, .1));
  return t => { po(t); const r = passos(t, 15, .9, 5); G([true, false, false, true, false][r.i], v3(5.0, -1.1, 0), max(0, 1 - r.u * 2.2)); T(passos(t, 12, .9, 3).i, v3(5.8, y + .22, 1.1)); };
};
const duasMoedas: Lugar = v => {
  const y = -2.95; chao(v, y, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), M = Array.from({ length: 8 }, () => moeda(v, .42)), R = [[true, true], [true, false], [false, true], [false, false]], F = R.map((_, i) => poligono(v, 4, i ? '#ffffff' : TA, { opaco: i ? .1 : .45, z: -.2 })), c = (i: number): P2 => [4.3 + (i % 2) * 1.75, -.3 - floor(i / 2) * 1.1], T = placar(v, ['1ª cara: metade do quadro', '1ª e 2ª cara: metade da metade', '1/2 × 1/2 = 1/4'], .35, '#ffffff', 12); F.forEach((f, i) => f(ret(c(i)[0] - .25, c(i)[1] - .75, 1.6, .98))); letreiros(v, [['1ª cara', 7.95, -.68, .05], ['1ª coroa', 7.95, -1.78, .05]], .22, '#ffffff', {}, 4); v.ponto('q', () => v3(c(0)[0] + .55, c(0)[1] + .15, .1)); v.ponto('o', () => v3(c(3)[0] + .55, c(3)[1] - 1.05, .1));
  return t => { po(t); const { i } = passos(t, 12, .9, 3); R.forEach((r, n) => r.forEach((k, j) => M[n * 2 + j](k, v3(c(n)[0] + .25 + j * .6, c(n)[1] - .26, 0), 0, (i === 0 ? n < 2 : n === 0) ? 1.12 : .8))); T(i, v3(5.8, y + .22, 1.1)); };
};
const prova: Lugar = v => {
  const y = -2.9; chao(v, y, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), F = [1, 2, 3, 4, 5, 6].map(() => dado(v, .5)), X = (n: number) => 4.3 + (n % 3) * 1.15, Y = (n: number) => -.6 - floor(n / 3) * 1.0, T = placar(v, ['par: 3 em 6, metade', 'maior que 2: 4 em 6, dois terços', 'par entre 3, 4, 5 e 6: 2 em 4, metade', 'nada mudou: são independentes'], .32, '#ffffff', 14); v.ponto('p', () => v3(X(1), Y(1) + .3, .1)); v.ponto('m', () => v3(X(4), Y(4) + .3, .1)); v.ponto('d', () => v3(X(3), Y(3) + .3, .1));
  return t => { po(t); const { i } = passos(t, 14, .9, 4); F.forEach((f, n) => f(n + 1, v3(X(n), Y(n), 0), 0, (i === 0 ? n % 2 === 1 : i === 1 ? n > 1 : n > 1 && n % 2 === 1) ? 1.15 : i > 1 && n > 1 ? .8 : .5)); T(i, v3(5.75, y + .22, .9)); };
};
const naoSao: Lugar = v => {
  const y = -2.35; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), mk = (n: 'ovelha' | 'coelho', x: number, r: number) => { const g = v.grupoVazio({ em: [x, 0, 0], gira: [0, r, 0] }); criatura(v, n, 1.35, { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, y); return g; }, A = mk('ovelha', 4.7, .4), B = mk('coelho', 6.9, -.2), T = placar(v, ['é ovelha: 1/2; é coelho: 1/2', 'sei que é ovelha: coelho vira 0', 'a chance mudou: são dependentes'], .33, '#ffffff', 13); v.ponto('a', () => v3(4.7, y + 1.3, 0)); v.ponto('b', () => v3(6.9, y + .15 + 1.15 * B.scale.x, 0));
  return t => { po(t); const { i, u } = passos(t, 12, .9, 3), k = i === 1 ? 1 - .65 * Math.min(1, u * 3) : 1; B.scale.setScalar(k); encosta(B, y); A.rotation.y = .4 + .12 * Math.sin(t * .8); T(i, v3(5.8, y + .22, 2.1)); };
};
const circulos: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), r = .68, A: P2 = [4.35, -1.0], B: P2 = [5.15, -1.0]; letreiros(v, [['A', A[0] - .15, -1.1, .2], ['B', B[0] + .15, -1.1, .2]], .3, '#0e2a36', {}, 2); const X = pontos(v, 12, TA, .075), T = placar(v, ['disjuntos: não se tocam', 'independentes: A corta B na mesma fração', 'são coisas diferentes'], .33, '#ffffff', 15), q = [6.25, -1.75, 1.7, 1.5] as const; poligono(v, 64, TB, { opaco: .6 })(roda([A[0] - .06, A[1]], r * .55)); poligono(v, 64, TC, { opaco: .6 })(roda([B[0] + .06, B[1]], r * .55)); poligono(v, 4, '#ffffff', { opaco: .1, fio: .03, z: -.1 })(ret(3.75, -1.75, 2.0, 1.5)); poligono(v, 4, '#ffffff', { opaco: .1, fio: .03, z: -.1 })(ret(q[0], q[1], q[2], q[3])); poligono(v, 4, TB, { opaco: .4 })(ret(q[0], q[1], q[2] / 2, q[3])); poligono(v, 4, TC, { opaco: .4, z: .04 })(ret(q[0], q[1], q[2], q[3] / 2)); for (let i = 0; i < 12; i++) X(i, v3(q[0] + .14 + (i % 4) * .19, q[1] + .16 + floor(i / 4) * .22, .15)); v.ponto('d', () => v3(4.75, -.4, .1)); v.ponto('i', () => v3(q[0] + .42, q[1] + .55, .15)); v.ponto('b', () => v3(q[0] + 1.3, q[1] + .5, .15));
  return t => { po(t); T(passos(t, 12, .9, 3).i, v3(5.85, -2.75, .6)); };
};

export const disjuntosIndep: Mergulho = {
  id: 'summary-matematica-eventos-disjuntos-e-eventos-independentes', materia: 'matematica', orgaos: ['moeda', 'dado', 'ovelha', 'coelho'], nome: 'Não juntos ou não ligados',
  atos: [
    { trilho: 'Os disjuntos', quando: 'Em um lançamento', onde: 'Na mesma moeda', titulo: ['Um exclui', 'o outro.'], tom: 'noite', lugar: umaMoeda, dura: 15, planos: plano, retrato: .5,
      texto: 'Uma moeda, um lançamento. Se saiu cara, não saiu coroa. Os dois nunca acontecem juntos: são eventos disjuntos. Para saber a chance de um ou outro, basta somar: 1/2 + 1/2 = 1. Nenhum caso foi contado duas vezes, porque não há caso em comum. "Ou" com disjuntos é soma direta.',
      gancho: 'E em dois lançamentos?', rotulos: [{ t: 'Um lançamento', em: 'g', d: 4, nota: 'Um resultado só: ou uma face, ou a outra.' }, { t: 'Cara: 1/2', em: 'a', d: 4, nota: 'Quando acontece, a coroa fica impossível.' }, { t: 'Coroa: 1/2', em: 'b', d: 4, nota: 'Com a cara, completa todos os casos possíveis.' }] },
    { trilho: 'Independentes', quando: 'Em dois lançamentos', onde: 'Em quatro quadros', titulo: ['Metade', 'da metade.'], tom: 'ceu', lugar: duasMoedas, dura: 12, planos: plano, retrato: .5,
      texto: 'Agora duas moedas. O resultado da primeira não muda o da segunda: são independentes. Na metade das vezes a primeira dá cara; dentro dessa metade, a segunda dá cara na metade. Metade da metade: 1/2 × 1/2 = 1/4, um quadro em quatro. "E" com independentes é multiplicação direta.',
      gancho: 'Como provar que são?', rotulos: [{ t: 'Cara e cara', em: 'q', d: 4, nota: 'Um dos quatro pares, todos com a mesma chance.' }, { t: 'Coroa e coroa', em: 'o', d: 4, nota: 'Também 1/4: a conta é igual para os quatro pares.' }],
      previsao: { pergunta: 'Cara na moeda e 6 no dado: qual a chance?', opcoes: ['1/12', '2/3'], certa: 0, porque: '1/2 × 1/6 = 1/12. É "e", então multiplique.' } },
    { trilho: 'O teste', quando: 'Em um dado só', onde: 'Entre seis faces', titulo: ['A notícia', 'mudou a chance?'], tom: 'tarde', lugar: prova, dura: 14, planos: plano, retrato: .5,
      texto: 'No mesmo dado: sair par e sair maior que 2. São independentes? Teste. Par, sem saber nada: 1/2. Agora avise que saiu maior que 2: restam 3, 4, 5 e 6, e os pares são dois em quatro, 1/2. Não mudou: são independentes. Não adivinhe pela aparência. Compare a chance antes e depois da notícia.',
      gancho: 'E os disjuntos passam no teste?', rotulos: [{ t: 'O 2', em: 'p', d: 4, nota: 'É par, mas a notícia "maior que 2" o elimina.' }, { t: 'O 5', em: 'm', d: 4, nota: 'É maior que 2, mas não é par: fica no total.' }, { t: 'O 4', em: 'd', d: 4, nota: 'Cumpre as duas condições, assim como o 6.' }] },
    { trilho: 'A confusão', quando: 'Ao saber qual é', onde: 'No sítio', titulo: ['Se é ovelha,', 'não é coelho.'], tom: 'campo', lugar: naoSao, dura: 12, planos: plano, retrato: .5,
      texto: 'Um bicho sorteado: ovelha ou coelho, 1/2 cada. São disjuntos. São independentes? Não. Saber que é ovelha derruba o coelho de 1/2 para 0. A notícia mudou tudo. Disjuntos com chance maior que zero são sempre dependentes, o oposto do que o nome sugere. Essa é a troca que mais derruba gente em prova.',
      gancho: 'Dá para ver a diferença?', rotulos: [{ t: 'Ovelha', em: 'a', d: 4, nota: 'Se for ela, já sabemos tudo sobre o coelho.' }, { t: 'Coelho', em: 'b', d: 4, nota: 'De metade a zero, só por causa da notícia.' }],
      previsao: { pergunta: 'A e B disjuntos, cada um com 0,3. P(A e B)?', opcoes: ['0,09', '0'], certa: 1, porque: 'Disjuntos nunca ocorrem juntos. Multiplicar seria supor independência.' } },
    { trilho: 'O desenho', quando: 'Lado a lado', onde: 'Em dois quadros', titulo: ['Separados', 'ou cruzados.'], tom: 'aurora', lugar: circulos, dura: 12, planos: plano, retrato: .5,
      texto: 'À esquerda, disjuntos: A e B não se tocam. À direita, independentes: A ocupa metade do quadro e também metade de B. A proporção se repete, por isso multiplicar funciona. No "ou" da direita, some e tire o cruzamento: 1/2 + 1/2 − 1/4 = 3/4. Independentes com chance sempre se cruzam.',
      gancho: '', rotulos: [{ t: 'Sem contato', em: 'd', d: 4, nota: 'Não há nenhum caso em comum entre os dois.' }, { t: 'O cruzamento', em: 'i', d: 4, nota: 'Metade de A e metade de B: um quarto do total.' }, { t: 'Só B', em: 'b', d: 4, nota: 'A outra metade de B, que fica do lado de fora.' }] },
  ],
  fecho: 'Disjuntos não acontecem juntos: no "ou", some. Independentes não se influenciam: no "e", multiplique. Um não é o outro.',
};
