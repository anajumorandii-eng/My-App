import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { arco, pontilhado } from '../pecasQuimica';
import { campo, cota, placar, RES, vetor, volta } from '../pecasMecanica';
import { ALTO, ATRITO, caixote, CORDA, MADEIRA, NORMAL, PESO, rampa, tabua, TRACAO } from '../pecasForca';

const { sin, cos, PI, max, min, floor } = Math, Y = -2.8;

/** O peso não muda de direção; quem muda são os eixos. */
const partes: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), R = rampa(v, 36.87, 4.7, 4.0, Y, 1.3), A = caixote(v, 1.0), P = vetor(v, PESO, .055), X = vetor(v, RES, .05), Z = vetor(v, ATRITO, .05), N = vetor(v, NORMAL, .05), L = pontilhado(v, 2, 9, .02, { cor: '#ffffff' }), k = .0145, s = 2.7; A.position.copy(R.em(s)); A.rotation.z = R.w; arco(v, v3(4.0, Y, .68), v3(1, 0, 0), R.u.clone(), .8, '#ffffff'); letreiros(v, [['37°', 5.15, Y + .27, .7]], .26, '#ffffff', {}, 3); const o = R.em(s, .33, .75);
  v.ponto('p', () => o.clone().add(v3(.0, -100 * k - .1, .1))); v.ponto('x', () => o.clone().addScaledVector(R.u, -60 * k - .15).add(v3(-.2, 0, 0))); v.ponto('n', () => R.em(s, .66 + 80 * k, .6)); return t => { C.passo(t); const u = volta(t, 11, .35), a = min(1, u * 3), b = min(1, max(0, u * 3 - 1)); P(o, v3(0, -100 * k * a, 0)); X(o.clone().setZ(.8), R.u.clone().multiplyScalar(-60 * k * b)); Z(o.clone().setZ(.8), R.n.clone().multiplyScalar(-80 * k * b)); N(R.em(s, .66, .5), R.n.clone().multiplyScalar(80 * k * a)); const f = o.clone().add(v3(0, -100 * k, .05)); L(0, o.clone().addScaledVector(R.u, -60 * k), f, b); L(1, o.clone().addScaledVector(R.n, -80 * k), f, b); };
};
/** Grande e pequeno descem lado a lado: a massa some da conta. */
const juntos: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), R = rampa(v, 30, 5.0, 3.85, Y, 2.3, { cor: '#c4dcec', lustro: 1.3, relevo: .02 }), A = caixote(v, 1.05), B = caixote(v, .6), V = [vetor(v, RES, .045), vetor(v, RES, .045)], P = placar(v, ['v = 0', 'v = 5 m/s', 'v = 10 m/s'], .28, '#ffffff', 5); let s = 4; v.ponto('g', () => R.em(s + .5, .85, -.45)); v.ponto('p', () => R.em(s - .75, .45, .6)); return t => { C.passo(t); const u = volta(t + 7.6, 8, .12); s = 4.25 - 2.75 * u * u; [A, B].forEach((g, i) => { g.position.copy(R.em(s + (i ? -.75 : .4), 0, i ? .6 : -.45)); g.rotation.z = R.w; V[i](R.em(s - (i ? 1.08 : .14), i ? .2 : .34, i ? .6 : -.45), R.u.clone().multiplyScalar(-.75)); }); P(floor(u * 2 + .02), v3(4.7, -.55, 0)); };
};
/** Da mesa plana à parede: a parte que desce cresce, a que aperta some. */
const varre: Lugar = v => {
  chao(v, Y - .1, '#4c4038', '#30261f'); const po = poeira(v, 120, '#ffe8c8', .018), G = tabua(v, 3.3, 1.2, .1); G.position.set(4.7, Y + .1, 0); const A = caixote(v, .85), P = vetor(v, PESO, .05), X = vetor(v, RES, .05), Z = vetor(v, NORMAL, .05), k = .0115, T = [0, 15, 30, 45, 60, 75, 90], L = placar(v, T.map(a => `${a}°: desce ${Math.round(100 * sin(a * PI / 180))} N, normal ${Math.round(100 * cos(a * PI / 180))} N`), .25, '#ffffff', 13), r = pontilhado(v, 1, 12, .018, { cor: '#ffffff' }); let w = 0; const u = v3(), n = v3(), o = v3(); v.ponto('x', () => o.clone().addScaledVector(u, -.55 - .6 * sin(w))); v.ponto('n', () => o.clone().addScaledVector(n, .45 + 1.1 * cos(w)));
  return t => { po(t); const i = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1][floor((t / 1.4) % 12)], f = (t / 1.4) % 1, prox = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0][floor((t / 1.4) % 12)], e = f < .6 ? 0 : (f - .6) / .4; w = (T[i] + (T[prox] - T[i]) * e * e * (3 - 2 * e)) * PI / 180; G.rotation.z = w; u.set(cos(w), sin(w), 0); n.set(-sin(w), cos(w), 0); const q = v3(4.7, Y + .1, 0).addScaledVector(u, 1.6); A.position.copy(q); A.rotation.z = w; o.copy(q).addScaledVector(n, .28).setZ(.62); P(o, v3(0, -100 * k, 0)); X(o.clone().setZ(.68), u.clone().multiplyScalar(-100 * k * sin(w))); Z(o.clone().addScaledVector(n, .28).setZ(.4), n.clone().multiplyScalar(100 * k * cos(w))); r(0, v3(4.7, Y + .1, .62), v3(7.9, Y + .1, .62)); L(i, v3(6.0, .38, 0)); };
};
/** Com atrito, sobra só a diferença. */
const comAtrito: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), R = rampa(v, 36.87, 4.7, 4.0, Y, 1.3, { cor: '#a08464', mancha: '#6e5640', relevo: .3, grao: 7 }), A = caixote(v, 1.0), X = vetor(v, PESO, .055), f = vetor(v, ATRITO, .055), S = vetor(v, RES, .055), k = .0155; let s = 3.5; v.ponto('x', () => R.em(s - .75, .42, .7)); v.ponto('f', () => R.em(s + .75, .02, .7)); v.ponto('r', () => R.em(s - .1, 1.2, .3)); return t => { C.passo(t); const u = volta(t, 9, .12); s = 3.6 - 1.7 * u * u; A.position.copy(R.em(s)); A.rotation.z = R.w; X(R.em(s - .15, .36, .7), R.u.clone().multiplyScalar(-60 * k)); f(R.em(s + .15, .05, .7), R.u.clone().multiplyScalar(40 * k)); S(R.em(s + .15, 1.0, .3), R.u.clone().multiplyScalar(-20 * k)); };
};
/** A rampa troca força por distância: 100 N por 3 m, ou 60 N por 5 m. */
const troca: Lugar = v => {
  const C = campo(v, Y, 13, true, 'pinheiro'), R = rampa(v, 36.87, 3.6, 3.75, Y, 1.2), H = 3.6 * .6, A = caixote(v, .7), B = caixote(v, .7), c = v.fibras(1, CORDA, .024, 10), F = vetor(v, TRACAO, .05), T = vetor(v, TRACAO, .05), q = cota(v, '#ffffff'), l = cota(v, '#ffffff'), k = .0095; v.malha(new THREE.BoxGeometry(.9, .1, 1.2), MADEIRA, { em: [3.75 + 2.88 + .45, Y + H - .05, 0] }); q(v3(8.45, Y, 0), v3(8.45, Y + H, 0), v3(1, 0, 0)); l(R.em(0, -.16, .75), R.em(3.6, -.16, .75), R.n); letreiros(v, [['3 m', 8.42, Y + H + .2, 0], ['5 m', 5.75, Y + .7, .8]], .26, '#ffffff', {}, 3); let s = 1; v.ponto('r', () => R.em(s + .4, .55, .3)); v.ponto('v', () => v3(7.95, B.position.y + .85, .2)); return t => { C.passo(t); const u = volta(t, 10, .12); s = .45 + 2.75 * u; A.position.copy(R.em(s)); A.rotation.z = R.w; F(R.em(s + .35, .22, .1), R.u.clone().multiplyScalar(60 * k)); B.position.set(7.95, Y + (H + .02) * u, 0); c.por(0, B.position.clone().add(v3(0, .46, 0)), v3(7.95, 3, 0), 0); c.pronto(); T(B.position.clone().add(v3(0, .46, .1)), v3(0, 100 * k, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const planoInclinado: Mergulho = {
  id: 'summary-fisica-plano-inclinado', materia: 'fisica', orgaos: ['caixa', 'pinheiro'], nome: 'A ladeira divide o peso',
  atos: [
    { trilho: 'Duas partes', quando: 'Com 100 N de peso', onde: 'Numa rampa de 37°', titulo: ['Uma parte desce.', 'Outra aperta.'], tom: 'campo', lugar: partes, dura: 11,
      texto: 'O peso continua vertical, mas a rampa não. Então decompomos nos eixos dela. Ao longo da rampa: P·sen θ = 100 × 0,6 = 60 N, a parte que faz descer. Contra a rampa: P·cos θ = 100 × 0,8 = 80 N, a parte que a normal equilibra. As duas substituem o peso.',
      gancho: 'E sem atrito, quem desce mais rápido?', planos: plano, retrato: .8,
      rotulos: [{ t: 'P·sen 37° = 60 N', em: 'x', d: 4, nota: 'Paralela à rampa: sozinha, acelera o caixote ladeira abaixo.' }, { t: 'Normal: 80 N', em: 'n', d: 4, nota: 'Perpendicular à rampa e menor que o peso.' }],
      previsao: { pergunta: 'Sem atrito, dois caixotes de massas diferentes descem…', opcoes: ['o pesado antes', 'juntos'], certa: 1, porque: 'A aceleração é g·sen θ: a massa se cancela.' } },
    { trilho: 'A massa some', quando: 'Largados juntos', onde: 'Numa rampa de gelo a 30°', titulo: ['O grande não', 'ganha do pequeno.'], tom: 'ceu', lugar: juntos, dura: 8,
      texto: 'Sem atrito, a resultante é m·g·sen θ. Dividindo pela massa, a = g·sen θ. O caixote grande sente uma força maior, mas também resiste mais, na mesma proporção. A 30°, os dois aceleram a 10 × 0,5 = 5 m/s², metade da queda livre, e a distância entre eles não muda.',
      gancho: 'E se a rampa ficar mais em pé?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Mais massa', em: 'g', d: 4, nota: 'Mais força puxando, e mais inércia para vencer.' }, { t: 'Menos massa', em: 'p', d: 4, nota: 'Menos força e menos inércia: a mesma aceleração.' }] },
    { trilho: 'O ângulo', quando: 'De 0° a 90°', onde: 'Numa tábua que se levanta', titulo: ['Seno para descer.', 'Cosseno para apertar.'], tom: 'bancada', lugar: varre, dura: 14,
      texto: 'Teste a fórmula nos extremos. A 0°, a tábua é mesa: nada puxa para o lado e a normal é o peso inteiro. A 90°, é parede: a normal some e o caixote cai com o peso todo. Trocou seno por cosseno? A mesa plana faria o caixote disparar. O extremo denuncia o erro.',
      gancho: 'E com atrito?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Desce: P·sen θ', em: 'x', d: 4, nota: 'Cresce com a inclinação, de zero até o peso.' }, { t: 'Normal: P·cos θ', em: 'n', d: 4, nota: 'Diminui com a inclinação, até sumir a 90°.' }],
      previsao: { pergunta: 'Rampa de 37°, 10 kg e μ = 0,5. O atrito vale…', opcoes: ['50 N', '40 N'], certa: 1, porque: 'μ multiplica a normal, 80 N, e não o peso.' } },
    { trilho: 'Com atrito', quando: 'Com μ = 0,5', onde: 'Numa rampa áspera', titulo: ['Sessenta desce.', 'Quarenta segura.'], tom: 'tarde', lugar: comAtrito, dura: 9,
      texto: 'O atrito fica na rampa e aponta contra o deslizamento: aqui, para cima. Vale μ·N = 0,5 × 80 = 40 N. Sobram 60 − 40 = 20 N para mover 10 kg: a = 2 m/s². Se μ passasse de tan 37° = 0,75, o caixote nem sairia do lugar, qualquer que fosse a massa.',
      gancho: 'Para que serve uma rampa, então?', planos: plano, retrato: .6,
      rotulos: [{ t: 'P·sen θ: 60 N', em: 'x', d: 4, nota: 'É a parte do peso que puxa o caixote ladeira abaixo.' }, { t: 'Atrito: 40 N', em: 'f', d: 4, nota: 'Se o caixote subisse, ele apontaria para baixo.' }, { t: 'Resultante: 20 N', em: 'r', d: 4, nota: 'O que sobra é o que acelera: 20 ÷ 10 = 2 m/s².' }] },
    { trilho: 'A troca', quando: 'Subindo 3 metros', onde: 'Pela rampa e pela corda', titulo: ['Menos força.', 'Mais caminho.'], tom: 'aurora', lugar: troca, dura: 10,
      texto: 'Erguer direto exige 100 N por 3 m. Pela rampa, sem atrito, bastam 60 N, mas são 5 m de caminho. Multiplique: 300 J nos dois casos. A rampa não economiza trabalho. Ela troca força por distância, como a polia móvel e a estrada em zigue-zague.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: '60 N por 5 m', em: 'r', d: 4, nota: 'Rampa mais comprida, força ainda menor. O trabalho é o mesmo.' }, { t: '100 N por 3 m', em: 'v', d: 4, nota: 'Menos caminho, e a corda segura o peso inteiro.' }] },
  ],
  fecho: 'Eixos na rampa: seno desce, cosseno aperta. O atrito multiplica a normal, nunca o peso.',
};
