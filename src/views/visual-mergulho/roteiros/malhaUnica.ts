import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { bola } from '../pecasCelula';
import { chao, poeira } from '../pecasGenetica';
import { placar } from '../pecasMecanica';
import { pilhaPalito } from '../pecasEletro';
import { trecho } from '../pecasGas';
import { CORRENTE, laco, mesa, relevoDoLaco, resistor, retangulo } from '../pecasCircuito';
import { fase } from '../pecasCarga';

const { PI } = Math, Y = -2.6, y = Y + .1, AZUL = '#58b4dc', AREIA = '#d8b07a', X = [3.95, 7.75] as const, Z = [-1.15, 1.0] as const;
/** Laço com a bateria na frente e três resistências: 1 Ω dentro dela, 3 Ω e 2 Ω fora. */
const circuito = (v: Parameters<Lugar>[0], n = 40) => {
  const F = laco(v, retangulo(X[0], X[1], Z[0], Z[1], y), { n }), P = { f: v3(5.2, y, Z[1]), r: v3(6.75, y, Z[1]), a: v3(6.9, y, Z[0]), b: v3(4.9, y, Z[0]) }; pilhaPalito(v, 1.25, { em: [P.f.x, y + .14, Z[1]], gira: [0, 0, -PI / 2] }); return { F, P, r: resistor(v, .6, { em: [P.r.x, y + .02, Z[1]] }, '#e07a6a'), A: resistor(v, 1.0, { em: [P.a.x, y + .02, Z[0]] }, AZUL), B: resistor(v, 1.0, { em: [P.b.x, y + .02, Z[0]] }, AREIA) };
};
const NOMES = ['12 V', '1 Ω', '3 Ω', '2 Ω'] as const;

/** Quatro porteiras, a mesma contagem. */
const caminho: Lugar = v => {
  chao(v, Y - .06, '#2a3a54', '#182338'); const po = poeira(v, 110, '#d4e4ff', .018), c = circuito(v), T = NOMES.map((_, i) => placar(v, NOMES, .24, i ? '#ffffff' : CORRENTE, 4)), G = [v3(6.1, y, Z[1]), v3(X[1], y, 0), v3(5.9, y, Z[0]), v3(X[0], y, 0)], A = placar(v, ['2 A'], .25, CORRENTE, 4); v.muitas(bola(.13, 24), { cor: '#8df0a0', opaco: .3, luz: .6, contorno: 1.4, borda: '#ffffff', relevo: 0 }, 4, (i, o) => o.position.copy(G[i]), { ordem: 9 }); v.ponto('f', () => c.P.f.clone().add(v3(0, .3, 0))); v.ponto('r', () => c.P.r.clone().add(v3(0, .12, 0))); v.ponto('g', () => v3(X[1], y + .1, 0)); return t => { po(t); c.F.anda(t * .04); c.r.esquenta(.2); c.A.esquenta(.5); c.B.esquenta(.35); [c.P.f, c.P.r, c.P.a, c.P.b].forEach((p, i) => T[i](i, p.clone().add(v3(0, .02, .46)))); A(0, v3(X[1] + .42, y, .1)); };
};
/** O potencial desenhado como altura: a bateria sobe, cada resistor desce, e a volta fecha. */
const relevo: Lugar = v => {
  chao(v, Y - .06, '#2f4a3a', '#1c3024'); const po = poeira(v, 110, '#dcffe8', .018), c = circuito(v, 30), u = (p: keyof typeof c.P) => c.F.onde(c.P[p]), R = relevoDoLaco(v, c.F.em, [[u('f'), 12], [u('r'), -2], [u('a'), -6], [u('b'), -4]], .13, .085), b = v.malha(bola(.1, 24), { cor: '#ffffff', luz: .9, contorno: .8, borda: CORRENTE, relevo: 0 }, { ordem: 12 }), T = placar(v, ['0 V', '4 V', '10 V', '12 V'], .3, '#ffffff', 5), topo = (p: keyof typeof c.P, du = 0) => R.alto(u(p) + du); v.ponto('s', () => topo('f', .035)); v.ponto('r', () => topo('r')); v.ponto('a', () => topo('a')); v.ponto('b', () => topo('b')); return t => { po(t); c.F.anda(t * .035); c.r.esquenta(.2); c.A.esquenta(.5); c.B.esquenta(.35); const k = fase(t, 12, .5), p = R.alto(k), V = R.V(k); b.position.copy(p); T(V < 1.5 ? 0 : V < 6 ? 1 : V < 11 ? 2 : 3, p.clone().add(v3(.1, .3, .1))); };
};
/** Duas baterias no mesmo laço: a favor, somam; contra, a maior manda. */
const duas: Lugar = v => {
  chao(v, Y - .06, '#4c4038', '#30261f'); const po = poeira(v, 110, '#ffe8c8', .018), F = laco(v, retangulo(X[0], X[1], Z[0], Z[1], y), { n: 40 }), R = resistor(v, 1.1, { em: [5.85, y + .02, Z[0]] }, AZUL), S = v.grupoVazio({ em: [6.85, y + .14, Z[1]] }); pilhaPalito(v, 1.3, { em: [4.95, y + .14, Z[1]], gira: [0, 0, -PI / 2] }); pilhaPalito(v, 1.0, { pai: S, gira: [0, 0, -PI / 2] }); const A = placar(v, ['12 V', '4 V', '4 Ω'], .26, CORRENTE, 4), B = placar(v, ['12 V', '4 V', '4 Ω'], .26, CORRENTE, 4), C = placar(v, ['12 V', '4 V', '4 Ω'], .26, '#ffffff', 4), Q = placar(v, ['16 / 4 = 4 A', '8 / 4 = 2 A'], .34, '#ffffff', 11); let a = -1, s = 0; v.ponto('m', () => v3(4.95, y + .3, Z[1])); v.ponto('n', () => v3(6.85, y + .28, Z[1])); return t => { po(t); const k = fase(t, 10, .75), g = trecho(k, .44, .54) - trecho(k, .92, 1); if (a >= 0) s += Math.max(0, Math.min(.1, t - a)) * (.08 - .04 * g); a = t; F.anda(s); S.rotation.y = PI * g; R.esquenta(.9 - .65 * g); A(0, v3(4.95, y, 1.5)); B(1, v3(6.85, y, 1.5)); C(2, v3(5.85, y + .02, Z[0] + .48)); Q(g > .5 ? 1 : 0, v3(5.85, y + .95, Z[0])); };
};
/** De A até B por um lado ou pelo outro: a mesma diferença. */
const pontos: Lugar = v => {
  chao(v, Y - .06, '#3a3a5a', '#24243e'); const po = poeira(v, 110, '#e4e0ff', .018), c = circuito(v, 30), A = v3(X[1], y, -.2), B = v3(5.9, y, Z[0]), T = NOMES.map((_, i) => placar(v, NOMES, .24, i ? '#ffffff' : CORRENTE, 4)); [[A, '#ff9ad0'], [B, '#8df0a0']].forEach(([p, cor]) => v.malha(bola(.14, 26), { cor: cor as string, luz: .7, contorno: .7, borda: '#ffffff', relevo: 0 }, { em: (p as typeof A).toArray() as [number, number, number], ordem: 9 })); const uA = c.F.onde(A), uB = c.F.onde(B), m = [0, 1].map(i => v.malha(bola(.1, 20), { cor: i ? '#ffd24a' : '#ffffff', luz: 1, contorno: .6, relevo: 0 }, { ordem: 12 })), D = placar(v, ['−6 V', '+2 −12 +4 = −6 V'], .3, '#ffffff', 6), E = placar(v, ['−6 V', '+2 −12 +4 = −6 V'], .3, CORRENTE, 15); v.ponto('a', () => A.clone().add(v3(0, .14, 0))); v.ponto('b', () => B.clone().add(v3(0, .14, 0))); return t => { po(t); c.F.anda(t * .035); c.r.esquenta(.2); c.A.esquenta(.5); c.B.esquenta(.35); [c.P.f, c.P.r, c.P.a, c.P.b].forEach((p, i) => T[i](i, p.clone().add(v3(0, .02, .46)))); const k = trecho(fase(t, 7, .5), .1, .85); m[0].position.copy(c.F.em(uA + (uB - uA) * k)).y += .2; m[1].position.copy(c.F.em(uA - (1 - (uB - uA)) * k)).y += .2; D(0, v3(7.1, y + .75, Z[0])); E(1, v3(5.85, y - .1, 1.95)); };
};

const plano = mesa(38, 9.5);
export const malhaUnica: Mergulho = {
  id: 'summary-fisica-circuitos-de-malha-unica', materia: 'fisica', orgaos: ['pilha', 'eletronica'], nome: 'Uma volta completa',
  atos: [
    { trilho: 'Um caminho', quando: 'Em qualquer ponto', onde: 'Num circuito sem desvios', titulo: ['Conte onde quiser.', 'Dá sempre o mesmo.'], tom: 'noite', lugar: caminho, dura: 10,
      texto: 'Malha única é um caminho fechado sem nenhuma bifurcação. A carga não se acumula nem some: o que passa num ponto passa em todos. Tudo está em série, inclusive a resistência interna da bateria. Então a corrente é uma só: i = ε/(R + r) = 12/(5 + 1) = 2 A.',
      gancho: 'E o que acontece com o potencial?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Bateria', em: 'f', d: 4, nota: 'ε = 12 V. Empurra as cargas pelo circuito inteiro.' }, { t: 'Interna', em: 'r', d: 4, nota: 'Fica dentro da bateria; aqui está desenhada ao lado.' }, { t: 'Porteira', em: 'g', d: 4, nota: 'As quatro bolinhas verdes contam os mesmos 2 A.' }],
      previsao: { pergunta: 'Dando a volta inteira, a soma dos ganhos e quedas de tensão é…', opcoes: ['zero', 'igual a ε'], certa: 0, porque: 'Voltou ao mesmo ponto, voltou ao mesmo potencial.' } },
    { trilho: 'O relevo', quando: 'Ao longo da volta', onde: 'Sobre o mesmo circuito', titulo: ['Sobe doze.', 'Desce doze.'], tom: 'campo', lugar: relevo, dura: 12,
      texto: 'Desenhe o potencial como altura. A bateria levanta as cargas 12 V. Cada resistência as faz descer R·i: 2 V na interna, 6 V na de 3 Ω, 4 V na de 2 Ω. Nos fios, a altura não muda. No fim da volta, a carga está onde começou: +12 − 2 − 6 − 4 = 0. É a lei das malhas.',
      gancho: 'E com duas baterias?', planos: mesa(30, 9.5), retrato: .5,
      rotulos: [{ t: 'Subida', em: 's', d: 4, nota: 'Do polo negativo ao positivo: +12 V. É ganho.' }, { t: 'Cai 6 V', em: 'a', d: 4, nota: 'No sentido da corrente, resistor sempre desce.' }, { t: 'Cai 4 V', em: 'b', d: 4, nota: 'Contra a corrente, o mesmo resistor contaria como subida.' }] },
    { trilho: 'Duas baterias', quando: 'Ao virar uma delas', onde: 'No mesmo laço', titulo: ['A favor, somam.', 'Contra, brigam.'], tom: 'tarde', lugar: duas, dura: 10,
      texto: 'Viradas para o mesmo lado, as baterias somam: 12 + 4 = 16 V sobre 4 Ω, 4 A. Vire a menor: agora uma empurra contra a outra, sobram 8 V, e a corrente cai para 2 A. Quem manda no sentido é a maior. A menor passa a receber corrente pelo polo positivo: virou receptor.',
      gancho: 'E entre dois pontos quaisquer?', planos: plano, retrato: .5,
      rotulos: [{ t: 'A maior', em: 'm', d: 4, nota: 'Continua gerador: a corrente sai pelo polo positivo dela.' }, { t: 'A menor', em: 'n', d: 4, nota: 'Virada, é percorrida ao contrário e se carrega.' }],
      previsao: { pergunta: 'De A até B por caminhos diferentes, a diferença de potencial…', opcoes: ['é a mesma', 'depende do caminho'], certa: 0, porque: 'Potencial é do ponto, não do trajeto.' } },
    { trilho: 'De A até B', quando: 'Escolhendo o caminho', onde: 'Entre dois pontos', titulo: ['Vá pelo curto.', 'Confira pelo longo.'], tom: 'ceu', lugar: pontos, dura: 7,
      texto: 'Para achar a tensão entre dois pontos, ande de um até o outro somando subidas e quedas. De A a B pela frente há só o resistor de 3 Ω: −6 V. Pelo outro lado, contra a corrente: +2, −12, +4, que também dá −6 V. Prefira o caminho com menos peças, e use o outro para conferir.',
      gancho: '', planos: plano, retrato: .5,
      rotulos: [{ t: 'A', em: 'a', d: 4, nota: 'Ponto de partida. A referência pode ter qualquer valor.' }, { t: 'B', em: 'b', d: 4, nota: '6 V abaixo de A, seja qual for o caminho seguido.' }] },
  ],
  fecho: 'Um caminho, uma corrente. Suba nas baterias, desça nas resistências, e a volta fecha em zero.',
};
