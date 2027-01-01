import type { Lugar, Mergulho } from '../tipos';
import { mistura, v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { letreiros } from '../pecasMedida';
import { pontos } from '../pecasOnda';
import { passos } from '../pecasCiclo';
import { ordens } from '../pecasSorte';
import { TA, TB, TC, TD, poligono, polar, varetas, type P2 } from '../pecasPlana';

const { sin, cos, PI, floor } = Math, plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
const ret = (x: number, y: number, w: number, h: number): P2[] => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
const pares = (n: number) => Array.from({ length: n }, (_, i) => Array.from({ length: n - i - 1 }, (_, j) => [i, i + j + 1] as const)).flat();

const aperto: Lugar = v => {
  chao(v, -3.3, '#1f3a5a', '#132640'); const po = poeira(v, 80, '#cfe8ff', .016), c: P2 = [5.8, -1.3], K = [TA, TB, TC, TD, '#ffb37a'], Q = Array.from({ length: 5 }, (_, i) => polar(c, 1.3, PI / 2 + i * 2 * PI / 5)), P = Q.map((_, i) => pontos(v, 1, K[i], .19)), L = varetas(v, 10, '#ffffff', .022), R = varetas(v, 1, TA, .045), E = pares(5), T = placar(v, E.map((_, i) => `aperto ${i + 1} de 10`), .36, '#ffffff', 8); let q = 3; v.ponto('a', () => v3(Q[0][0], Q[0][1] + .15, .1)); v.ponto('l', () => { const [i, j] = E[q]; return v3((Q[i][0] + Q[j][0]) / 2, (Q[i][1] + Q[j][1]) / 2, .1); });
  return t => { po(t); q = passos(t, 15, .9, 10).i; Q.forEach((p, i) => P[i](0, v3(p[0], p[1], .06), E[q].includes(i) ? 1.35 : 1)); E.forEach(([i, j], n) => L(n, v3(Q[i][0], Q[i][1], 0), v3(Q[j][0], Q[j][1], 0), n <= q ? 1 : 0)); const [i, j] = E[q]; R(0, v3(Q[i][0], Q[i][1], .03), v3(Q[j][0], Q[j][1], .03)); T(q, v3(5.8, -3.05, .55)); };
};
const seis: Lugar = v => {
  chao(v, -3.3, '#4c4038', '#30261f'); const po = poeira(v, 80, '#ffe8c8', .016), O = ordens(3), K = [TA, TB, TC], c = (n: number, j: number): [number, number] => [4.0 + floor(n / 3) * 1.55 + j * .42, -.45 - (n % 3) * .6], P = K.map(k => pontos(v, 7, k, .16)), S = poligono(v, 48, '#ffffff', { opaco: .12 }), G: P2 = [7.5, -1.05], T = placar(v, ['6 filas com os mesmos três', 'todas viram um grupo só', 'grupos = filas/3!'], .35, '#ffffff', 11); S(Array.from({ length: 48 }, (_, i) => [G[0] + .62 * cos(i / 48 * 2 * PI), G[1] + .62 * sin(i / 48 * 2 * PI)])); O.forEach((o, n) => o.forEach((x, j) => P[x](n, v3(...c(n, j), .05)))); K.forEach((_, x) => { const p = polar(G, .3, PI / 2 + x * 2 * PI / 3); P[x](6, v3(p[0], p[1], .05), 1.1); }); const M = [0, 1, 2].map(x => pontos(v, 6, K[x], .1)); v.ponto('f', () => v3(4.42, -.25, .05)); v.ponto('g', () => v3(G[0], G[1] + .6, .05));
  return t => { po(t); const u = ((t / 6 + .5) % 1); O.forEach((o, n) => o.forEach((x, j) => { const a = c(n, j), p = polar(G, .3, PI / 2 + x * 2 * PI / 3); M[x](n, v3(mistura(a[0], p[0], u), mistura(a[1], p[1], u) + .2 * sin(PI * u), .12), 1 - u * .5); })); T(passos(t, 12, .9, 3).i, v3(5.8, -2.75, .6)); };
};
const papeis: Lugar = v => {
  const y = -2.4; chao(v, y, '#7ab648', '#4f8a2c'); const po = poeira(v, 60, '#f4ffe0', .014), mk = (n: 'porco' | 'ovelha', r: number, k: number) => { const g = v.grupoVazio({ gira: [0, r, 0] }); criatura(v, n, 1.3, { pai: g }, { contorno: .35, lustro: .3 }); encosta(g, k); return { g, h: g.position.y }; }, A = mk('porco', .25, y + .55), B = mk('ovelha', .1, y + .25), C = mk('porco', .25, y), D = mk('ovelha', .1, y), T = placar(v, ['cargos: trocar muda o resultado', 'comissão: trocar não muda nada', 'com 5 pessoas: 20 chapas, 10 comissões'], .32, '#ffffff', 15), R = .95; poligono(v, 4, TA, { opaco: 1, esp: .9 })(ret(4.35, y + .28, .95, .55)); poligono(v, 4, '#dfe6ee', { opaco: 1, esp: .9 })(ret(5.35, y + .13, .95, .25)); poligono(v, 48, TD, { opaco: .4, z: -.5 })(Array.from({ length: 48 }, (_, i) => [7.05 + R * cos(i / 48 * 2 * PI), y + .55 + .75 * sin(i / 48 * 2 * PI)])); v.ponto('p', () => v3(4.35, y + 1.45, 0)); v.ponto('v', () => v3(5.35, y + 1.1, 0)); v.ponto('c', () => v3(7.05, y + 1.3, 0));
  return t => { po(t); const { i, j, k } = passos(t, 6, .75, 2, .4), m = i === j ? 0 : mistura(i, j, k), s = .5 * sin(PI * m); A.g.position.set(mistura(4.35, 5.35, m), A.h - .3 * m, s); B.g.position.set(mistura(5.35, 4.35, m), B.h + .3 * m, -s); C.g.position.set(mistura(6.65, 7.5, m), C.h, s); D.g.position.set(mistura(7.5, 6.65, m), D.h, -s); T(passos(t, 12, .9, 3).i, v3(5.8, y + .2, 2.1)); };
};
const reserva: Lugar = v => {
  chao(v, -3.3, '#3a3a5a', '#24243e'); const po = poeira(v, 80, '#e4e0ff', .016), X = (i: number) => 4.0 + i * .62, P = [TA, TB].map(c => pontos(v, 7, c, .2)), G = [0, 1, 2].map(i => poligono(v, 4, i ? '#ffffff' : TA, { opaco: .2 })), S = (i: number): P2 => [5.1 + i * .75, -1.75], E = pares(6), T = placar(v, ['7 pessoas, grupos de 3: 35', 'com a amarela dentro: faltam 2 de 6, 15', 'com a amarela fora: 3 de 6, 20', '15 + 20 = 35'], .32, '#ffffff', 15); G.forEach((g, i) => g(ret(...S(i), .62, .62))); let q = 1; v.ponto('r', () => v3(S(0)[0], S(0)[1] + .25, .1)); v.ponto('o', () => v3(X(4), -.35, .1)); v.ponto('v', () => v3(S(2)[0], S(2)[1] + .25, .1));
  return t => { po(t); const e = passos(t, 15, .5, E.length), [a, b] = E[e.i]; q = passos(t, 14, .5, 4).i; P[0](0, v3(...S(0), .1)); for (let n = 1; n < 7; n++) { const k = n - 1 === a ? 1 : n - 1 === b ? 2 : 0; P[1](n, k ? v3(...S(k), .1) : v3(X(n), -.5, .05)); } T(q, v3(5.85, -2.75, .6)); };
};
const sobra: Lugar = v => {
  chao(v, -3.3, '#4a3448', '#2c1f2c'); const po = poeira(v, 80, '#ffe0f4', .016), A = pontos(v, 10, TB, .17), B = pontos(v, 10, TC, .17), T = placar(v, ['de 10, escolher 2 para ir: 45', 'de 10, escolher 8 para ficar: 45', '10 × 9/2 = 45'], .34, '#ffffff', 12), E = pares(10), F = [[4.7, TB], [6.95, TC]] as const; F.forEach(([x, c], i) => poligono(v, 4, c, { opaco: .14 })(ret(x, -1.2, i ? 2.0 : 1.5, 1.9))); letreiros(v, [['vão', 4.7, -2.4, .1], ['ficam', 6.95, -2.4, .1]], .28, '#ffffff', {}, 3); v.ponto('a', () => v3(4.7, -.9, .1)); v.ponto('b', () => v3(6.95, -.5, .1));
  return t => { po(t); const { i } = passos(t, 45, .7, 45), [a, b] = E[i * 7 % 45]; let m = 0; for (let n = 0; n < 10; n++) { const k = n === a ? 0 : n === b ? 1 : -1; if (k >= 0) { A(n, v3(4.45 + k * .5, -1.2, .1)); B(n, v3(), 0); } else { B(n, v3(6.3 + (m % 4) * .43, -.95 - floor(m / 4) * .5, .1)); A(n, v3(), 0); m++; } } T(passos(t, 12, .9, 3).i, v3(5.8, -3.02, .6)); };
};

export const contagemGrupo: Mergulho = {
  id: 'summary-matematica-o-problema-do-grupo', materia: 'matematica', orgaos: ['porco', 'ovelha'], nome: 'Quando a ordem não conta',
  atos: [
    { trilho: 'Os apertos', quando: 'Entre cinco amigos', onde: 'Em roda', titulo: ['Cada linha', 'é um par.'], tom: 'ceu', lugar: aperto, dura: 15, planos: plano, retrato: .5,
      texto: 'Cinco pessoas se cumprimentam, todas com todas. Cada uma aperta 4 mãos: 5 × 4 = 20? Não. O aperto entre a amarela e a azul foi contado duas vezes, uma por pessoa. Divida por 2: são 10. Aqui a ordem não importa: "eu e você" é o mesmo par que "você e eu". Isso é uma combinação.',
      gancho: 'E em grupos de três?', rotulos: [{ t: 'Uma pessoa', em: 'a', d: 4, nota: 'Dela saem quatro linhas, uma para cada amigo.' }, { t: 'Um par', em: 'l', d: 4, nota: 'Uma linha só, embora ela tenha duas pontas.' }],
      previsao: { pergunta: 'Com 6 pessoas, são quantos apertos?', opcoes: ['30', '15'], certa: 1, porque: '6 × 5/2 = 15. Cada par conta uma vez.' } },
    { trilho: 'A divisão', quando: 'Com três pessoas', onde: 'Das filas ao grupo', titulo: ['Seis filas.', 'Um grupo.'], tom: 'bancada', lugar: seis, dura: 12, planos: plano, retrato: .5,
      texto: 'Conte primeiro como se fosse fila, e depois conserte. Três pessoas formam 3! = 6 filas, mas um grupo só. Então divida por 6. Para escolher 3 entre 7: 7 × 6 × 5 = 210 filas, e 210/6 = 35 grupos. A fórmula n!/(p! (n − p)!) é isso: o p! embaixo desfaz as ordens repetidas.',
      gancho: 'Como saber qual usar?', rotulos: [{ t: 'Uma fila', em: 'f', d: 4, nota: 'Primeiro, segundo e terceiro: a posição aparece.' }, { t: 'O grupo', em: 'g', d: 4, nota: 'Só importa quem está dentro, sem nenhum lugar marcado.' }] },
    { trilho: 'Os cargos', quando: 'Ao trocar os dois', onde: 'No sítio', titulo: ['Troque dois.', 'Mudou algo?'], tom: 'campo', lugar: papeis, dura: 12, planos: plano, retrato: .5,
      texto: 'Presidente e vice: se o porco e a ovelha trocam, o resultado é outro. A ordem importa. Comissão de dois: se trocam, a comissão é a mesma. A ordem não importa. O teste é sempre este: troque dois escolhidos de lugar e veja se algo muda. Com 5 pessoas, são 20 chapas e só 10 comissões.',
      gancho: 'E quando alguém é obrigatório?', rotulos: [{ t: 'Presidente', em: 'p', d: 4, nota: 'Um cargo próprio: quem está aqui faz diferença.' }, { t: 'Vice', em: 'v', d: 4, nota: 'Outro cargo: trocar os dois dá outra chapa.' }, { t: 'Comissão', em: 'c', d: 4, nota: 'Ninguém tem cargo: trocar não muda o grupo.' }],
      previsao: { pergunta: 'Escolher 3 sabores para uma salada de frutas é…', opcoes: ['arranjo', 'combinação'], certa: 1, porque: 'Na tigela, a ordem dos sabores some.' } },
    { trilho: 'O obrigatório', quando: 'Com vaga certa', onde: 'Em grupos de três', titulo: ['Ponha dentro.', 'Escolha o resto.'], tom: 'noite', lugar: reserva, dura: 14, planos: plano, retrato: .5,
      texto: 'Sete pessoas, grupos de 3, e a amarela tem de ir. Ponha-a na primeira vaga. Restam 2 vagas e 6 pessoas: 6 × 5/2 = 15. Se ela estiver proibida, tire-a da conta: 3 vagas para 6, que dá 20. Somando, 35, o total sem exigência. Essa soma confere a sua conta: ela está dentro ou está fora.',
      gancho: 'Dá para encurtar a conta?', rotulos: [{ t: 'Já decidida', em: 'r', d: 4, nota: 'Saiu das pessoas e também das vagas abertas.' }, { t: 'Os outros', em: 'o', d: 4, nota: 'Seis candidatos para as vagas que restaram.' }, { t: 'Vaga aberta', em: 'v', d: 4, nota: 'São duas, e a ordem entre elas não conta.' }] },
    { trilho: 'O espelho', quando: 'Ao escolher quem fica', onde: 'Em dois lados', titulo: ['Escolher 8', 'é deixar 2.'], tom: 'aurora', lugar: sobra, dura: 12, planos: plano, retrato: .5,
      texto: 'Escolher 8 entre 10 parece longo. Mas cada grupo de 8 deixa exatamente 2 de fora. Escolher quem vai é escolher quem fica. Então C(10, 8) = C(10, 2) = 10 × 9/2 = 45. Use sempre o lado menor. Pela mesma ideia, C(n, 0) = C(n, n) = 1: há um jeito de não levar ninguém, e um de levar todos.',
      gancho: '', rotulos: [{ t: 'Dois vão', em: 'a', d: 4, nota: 'Definidos estes, os outros oito já estão definidos.' }, { t: 'Oito ficam', em: 'b', d: 4, nota: 'Não há escolha a fazer aqui: é quem sobrou.' }] },
  ],
  fecho: 'Troque dois de lugar: se nada muda, é grupo. Conte como fila e divida pelo fatorial de quantos foram escolhidos.',
};
