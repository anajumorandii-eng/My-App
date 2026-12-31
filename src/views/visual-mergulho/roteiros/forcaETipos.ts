import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3 } from '../vivo';
import { chao, criatura, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { pontilhado } from '../pecasQuimica';
import { bola } from '../pecasCelula';
import { campo, cota, placar, RES, solo, vetor } from '../pecasMecanica';
import { ACO, ALTO, caixote, CORDA, MADEIRA, mola, NORMAL, PESO, rampa, TRACAO } from '../pecasForca';

const { sin, cos, PI, max, exp } = Math, Y = -2.7;

/** O martelo empurra o prego e o prego empurra o martelo: a força só existe entre dois. */
const martelada: Lugar = v => {
  chao(v, Y, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018); v.malha(new THREE.BoxGeometry(3.6, .5, 1.3, 30, 2, 8), MADEIRA, { em: [6.3, Y + .75, 0] }); v.muitas(new THREE.BoxGeometry(.24, .5, 1.1), MADEIRA, 2, (i, o) => o.position.set(5 + i * 2.6, Y + .25, 0)); const topo = Y + 1.0, P = v.grupoVazio(); v.malha(new THREE.CylinderGeometry(.035, .035, .9, 20).translate(0, -.45, 0), ACO, { pai: P }); v.malha(new THREE.CylinderGeometry(.1, .1, .045, 30), ACO, { pai: P });
  const M = v.grupoVazio({ em: [4.0, topo + .7, 0] }), cabo = v.grupoVazio({ pai: M }); criatura(v, 'martelo', 2.5, { pai: cabo, gira: [0, PI / 2, 0] }, { contorno: .4, borda: '#ffffff', lustro: .8 }); const b = new THREE.Box3().setFromObject(cabo), larg = b.max.x - b.min.x; cabo.position.set(larg / 2, 0, 0); const F = vetor(v, PESO, .05), R = vetor(v, NORMAL, .05), px = 4.0 + larg * .93;
  v.ponto('acao', () => v3(px + .3, topo - .35, .5)); v.ponto('reacao', () => v3(px - .3, topo + 1.5, .5)); return t => { po(t); const u = ((t + 1.4) % 3) / 3, bate = exp(-(((u - .5) / .1) ** 2)), sobe = .5 * (1 + cos(PI * 2 * u)); M.rotation.z = .85 * sobe; P.position.set(px, topo + .42, 0); const k = max(bate, .55); F(v3(px + .3, topo + .35, .5), v3(0, -.95 * k, 0)); R(v3(px - .3, topo + .55, .5), v3(0, .95 * k, 0)); };
};
/** Peso: aponta para o centro da Terra em qualquer lugar dela. */
const planeta: Lugar = v => {
  const po = poeira(v, 260, '#dce8ff', .02), O = v3(5.9, -1.35, 0), R = 1.15, T = v.grupoVazio({ em: [O.x, O.y, O.z], gira: [.3, 0, -.2] }); criatura(v, 'terra', R * 2 * Math.sqrt(3), { pai: T }, { contorno: .7, borda: '#9ad0ff', lustro: .4 }); const A = [1.15, 2.75, 4.35, 5.95]; A.forEach(a => { const g = v.grupoVazio({ em: [O.x + cos(a) * (R + .02), O.y + sin(a) * (R + .02), .25], gira: [0, 0, a - PI / 2] }); g.add(caixote(v, .42)); }); const V = A.map(() => vetor(v, PESO, .04)); const m = v.grupoVazio(); m.add(caixote(v, .42, [0, -.14, 0])); const W = vetor(v, PESO, .04);
  v.ponto('peso', () => v3(O.x + cos(A[0]) * (R + .9), O.y + sin(A[0]) * (R + .9), .3)); v.ponto('longe', () => m.position.clone().add(v3(0, .25, 0))); v.ponto('centro', () => O.clone().setZ(R)); return t => { po(t); T.rotation.y = t * .1; A.forEach((a, i) => { const d = v3(cos(a), sin(a), 0); V[i](O.clone().addScaledVector(d, R + .95).setZ(.3), d.multiplyScalar(-.6)); }); const w = .15 + .12 * sin(t * .3), r = 2.25, p = v3(O.x + cos(w) * r, O.y + sin(w) * r * .6, .1); m.position.copy(p); m.rotation.z = t * .3; const d = O.clone().sub(p).setZ(0).normalize(); W(p.clone().addScaledVector(d, .3).setZ(.2), d.multiplyScalar(.42)); };
};
/** A normal é perpendicular à superfície, e não "para cima". */
const normal: Lugar = v => {
  const C = campo(v, Y), a = 32, R = rampa(v, a, 2.7, 5.75, Y, 1.3), B = caixote(v, .95), p = R.em(1.35, 0); caixote(v, .95, [4.55, Y, 0]); B.position.copy(p); B.rotation.z = R.w; const V = [PESO, NORMAL, PESO, NORMAL].map(c => vetor(v, c, .045)), L = pontilhado(v, 1, 14, .018, { cor: '#ffffff' }); v.ponto('n1', () => v3(4.55 + .15, Y + ALTO * .95 + 1.0, .5)); v.ponto('n2', () => R.em(1.35, ALTO * .95 + .9, .5)); v.ponto('p2', () => p.clone().add(v3(0, -.75, .7)));
  return t => { C.passo(t); const k = 1 + .03 * sin(t * 1.4), h = ALTO * .475; V[0](v3(4.55, Y + h, .52), v3(0, -.95 * k, 0)); V[1](v3(4.55, Y + ALTO * .95, .45), v3(0, .95 * k, 0)); const c = R.em(1.35, h, .72); V[2](c, v3(0, -.95 * k, 0)); V[3](R.em(1.35, ALTO * .95, .5), R.n.clone().multiplyScalar(.95 * cos(R.w) * k)); L(0, R.em(1.35, ALTO * .95 - .1, .48), R.em(1.35, 2.2, .48)); };
};
/** A corda puxa a carga para cima e puxa o gancho para baixo, com a mesma força. */
const tracao: Lugar = v => {
  chao(v, Y, '#4a525e', '#2e3540'); const po = poeira(v, 140, '#dce8ff', .018), H = v.grupoVazio(); encosta(criatura(v, 'gancho', 1.7, { pai: H, gira: [0, .25, 0] }, { contorno: .4, borda: '#ffffff', lustro: 1 }), .95); const g = v.grupoVazio(); g.add(caixote(v, 1.3)); const c = v.fibras(6, CORDA, .026, 10), T = [vetor(v, TRACAO, .045), vetor(v, TRACAO, .045)], W = vetor(v, PESO, .045); v.ponto('cima', () => v3(6.45, g.position.y + 1.75, .2)); v.ponto('baixo', () => v3(6.45, g.position.y + 2.2, .2)); v.ponto('peso', () => v3(6.5, g.position.y - .15, .5)); v.ponto('fio', () => v3(5.8, g.position.y + 1.7, 0));
  return t => { po(t); const s = .22 * sin(t * .5), x = 5.8, y = -1.85 + s; g.position.set(x, y, 0); H.position.set(x, s - .02, 0); const no = v3(x, y + 1.55, 0), q = v3(x, y + 1.95, 0); c.por(0, no, q, 0); c.por(1, no, v3(x - .6, y + ALTO * 1.3, .42), 0); c.por(2, no, v3(x + .6, y + ALTO * 1.3, .42), 0); c.por(3, no, v3(x - .6, y + ALTO * 1.3, -.42), 0); c.por(4, no, v3(x + .6, y + ALTO * 1.3, -.42), 0); c.por(5, q, v3(x, 3, 0), 0); c.pronto(); T[0](v3(x + .25, y + 1.25, .2), v3(0, .62, 0)); T[1](v3(x + .55, y + 2.4, .2), v3(0, -.62, 0)); W(v3(x, y + .45, .72), v3(0, -.95, 0)); };
};
/** A mola devolve na mesma proporção em que é esticada: 100 N, 10 cm; 200 N, 20 cm. */
const elastica: Lugar = v => {
  chao(v, Y - .25, '#5a4433', '#3a2a1e'); const po = poeira(v, 120, '#ffe4c0', .018); v.malha(new THREE.BoxGeometry(4.4, .14, .5, 30, 1, 4), MADEIRA, { em: [6.05, .32, 0] }); const X = [4.6, 6.05, 7.5], n = [0, 1, 2], L0 = .8, e = .5, M = X.map(() => mola(v, .17, 10, .024)), G = X.map((_, i) => { const g = v.grupoVazio(); for (let k = 0; k < n[i]; k++) g.add(caixote(v, .8, [0, -(k + 1) * ALTO * .8, 0])); return g; }), F = [vetor(v, NORMAL, .045), vetor(v, NORMAL, .045)], linha = pontilhado(v, 1, 26, .016, { cor: '#ffffff' }), q = [cota(v, RES), cota(v, RES)]; letreiros(v, [['x', 6.05 + .82, .25 - L0 - e / 2, .1], ['2x', 7.5 + .86, .25 - L0 - e, .1]], .28, RES, {}, 2);
  v.ponto('livre', () => v3(4.6, .25 - L0 - .05, .1)); v.ponto('f1', () => v3(6.05 - .4, .25 - L0 - e + .15, .2)); v.ponto('f2', () => v3(7.5 - .4, .25 - L0 - 2 * e + .55, .2)); return t => { po(t); X.forEach((x, i) => { const d = n[i] * e + (n[i] ? .045 * sin(t * 2.4 / (i || 1)) : 0), y = .25 - L0 - d; M[i](v3(x, .25, 0), v3(x, y, 0)); G[i].position.set(x, y, 0); if (i) F[i - 1](v3(x - .4, y + .02, .2), v3(0, .42 * n[i], 0)); }); linha(0, v3(4.0, .25 - L0, .1), v3(8.4, .25 - L0, .1)); q[0](v3(6.05 + .5, .25 - L0, .1), v3(6.05 + .5, .25 - L0 - e, .1), v3(1, 0, 0)); q[1](v3(7.5 + .5, .25 - L0, .1), v3(7.5 + .5, .25 - L0 - 2 * e, .1), v3(1, 0, 0)); };
};
/** O mesmo astronauta na Terra e na Lua: a massa viaja com ele, o peso fica. */
const doisMundos: Lugar = v => {
  const po = poeira(v, 240, '#e8eeff', .018); solo(v, Y, '#8a8f98', '#5c626c'); v.muitas(new THREE.TorusGeometry(1, .22, 14, 50).rotateX(PI / 2), { cor: '#9a9fa8', mancha: '#6a707a', manchas: .6, relevo: .2, grao: 3, contorno: .05 }, 9, (i, o) => { const s = v.entre(.18, .6); o.position.set(3.4 + i * .75 + v.entre(-.2, .2), Y - .02, v.entre(-5.5, -1.2)); o.scale.set(s, s * .5, s); }); const T = v.grupoVazio({ em: [8.6, 1.2, -9] }); criatura(v, 'terra', 3.4, { pai: T }, { contorno: .9, borda: '#9ad0ff' });
  const A = v.grupoVazio({ em: [4.75, Y, 0] }), B = v.grupoVazio({ em: [6.95, Y, 0] }); [A, B].forEach(g => encosta(criatura(v, 'astronauta', 2.25, { pai: g }, { contorno: .4, borda: '#ffffff', lustro: .7 }), 0)); v.malha(new THREE.CylinderGeometry(.8, .85, .12, 80), { cor: '#5f9a4a', mancha: '#3f6a34', manchas: .6, relevo: .3, grao: 3, contorno: .3 }, { em: [4.75, Y + .02, 0] }); A.position.y += .08; const P = vetor(v, PESO, .055), Q = vetor(v, PESO, .055); letreiros(v, [['Terra: 800 N', 4.75, Y + 2.15, .1], ['Lua: 130 N', 6.95, Y + 2.15, .1]], .25, '#ffffff', {}, 6); v.ponto('t', () => v3(4.75, Y + .55, .6)); v.ponto('l', () => v3(6.95, Y + .95, .6)); const y0 = Y + 1.15;
  return t => { po(t); T.rotation.y = t * .08; const s = (t % 4.2) / 4.2, h = max(0, 1.1 * 4 * s * (1 - s)), u = (t % 2.6) / .7, a = u < 1 ? .18 * 4 * u * (1 - u) : 0; B.position.y = Y + h * .55; A.position.y = Y + .08 + a; P(v3(4.75, y0 + a, .55), v3(0, -1.0, 0)); Q(v3(6.95, y0 + h * .55, .55), v3(0, -.24, 0)); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const forcaETipos: Mergulho = {
  id: 'summary-fisica-forca-e-seus-tipos', materia: 'fisica', orgaos: ['martelo', 'terra', 'caixa', 'gancho', 'astronauta', 'arvore'], nome: 'Ninguém empurra sozinho',
  atos: [
    { trilho: 'A interação', quando: 'No instante da batida', onde: 'Entre o martelo e o prego', titulo: ['Quem bate', 'também apanha.'], tom: 'bancada', lugar: martelada, dura: 9,
      texto: 'Força é interação: precisa de dois corpos. O martelo empurra o prego para baixo e, no mesmo instante, o prego empurra o martelo para cima. São forças de mesmo módulo e sentidos opostos, cada uma num corpo. Por isso o martelo para, e por isso elas não se cancelam.',
      gancho: 'E sem encostar, dá para puxar?', planos: plano, retrato: .5,
      rotulos: [{ t: 'Força no prego', em: 'acao', d: 4, nota: 'Feita pelo martelo. É ela que enterra o prego na madeira.' }, { t: 'Força no martelo', em: 'reacao', d: 4, nota: 'Feita pelo prego. É ela que freia o martelo.' }] },
    { trilho: 'O peso', quando: 'O tempo todo', onde: 'Em volta da Terra', titulo: ['Para baixo é', 'para o centro.'], tom: 'noite', lugar: planeta, dura: 12,
      texto: 'O peso é a força com que a Terra puxa cada corpo, sem precisar tocar nele. Vale P = m·g, com g perto de 10 m/s² na superfície. "Vertical para baixo" quer dizer na direção do centro da Terra, onde quer que você esteja. Mais longe, a puxada enfraquece.',
      gancho: 'E por que o caixote não afunda?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Peso', em: 'peso', d: 4, nota: 'Um corpo de 1 kg é puxado com cerca de 10 N.' }, { t: 'Mais longe', em: 'longe', d: 4, nota: 'A força continua lá, só que menor: cai com a distância ao quadrado.' }],
      previsao: { pergunta: 'Numa rampa, a força normal aponta…', opcoes: ['para cima', 'para fora da rampa'], certa: 1, porque: 'Normal quer dizer perpendicular à superfície de apoio.' } },
    { trilho: 'A normal', quando: 'Enquanto há apoio', onde: 'No chão e na rampa', titulo: ['O chão também', 'empurra.'], tom: 'campo', lugar: normal, dura: 12,
      texto: 'A superfície se deforma um pouco e empurra de volta. Essa é a normal, sempre perpendicular ao apoio. No chão plano ela aponta para cima e equilibra o peso. Na rampa ela inclina junto e fica menor que o peso. Normal e peso não são ação e reação: os dois agem no caixote.',
      gancho: 'E quando quem segura é uma corda?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Normal no plano', em: 'n1', d: 4, nota: 'Aqui tem o mesmo módulo do peso, porque nada mais age.' }, { t: 'Normal na rampa', em: 'n2', d: 4, nota: 'Vale P·cos θ: é menor que o peso, e acompanha a inclinação.' }] },
    { trilho: 'A tração', quando: 'Com a corda esticada', onde: 'No guindaste', titulo: ['A corda só', 'sabe puxar.'], tom: 'aurora', lugar: tracao, dura: 12,
      texto: 'Tração é a força que a corda transmite. Ela puxa o caixote para cima e, na outra ponta, puxa o gancho para baixo. Numa corda ideal, de massa desprezível, as duas puxadas têm o mesmo módulo. Com a carga parada, a tração é igual ao peso. Corda nunca empurra.',
      gancho: 'E se o fio esticar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Puxa a carga', em: 'cima', d: 4, nota: 'Na ponta de baixo, a tração aponta para cima.' }, { t: 'Peso', em: 'peso', d: 4, nota: 'Com a carga parada, tem o mesmo módulo da tração.' }] },
    { trilho: 'A elástica', quando: 'Com um e com dois pesos', onde: 'Em três molas iguais', titulo: ['O dobro da carga,', 'o dobro do esticão.'], tom: 'bancada', lugar: elastica, dura: 10,
      texto: 'A mola puxa de volta com força proporcional à deformação: F = k·x, a lei de Hooke. Um caixote a estica x. Dois a esticam 2x. A constante k diz quantos newtons cada metro custa, e x é quanto ela esticou, não o comprimento total. É assim que o dinamômetro mede força.',
      gancho: 'E o peso, é o mesmo em todo lugar?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Mola solta', em: 'livre', d: 4, nota: 'Sem deformação, sem força: x é contado a partir daqui.' }, { t: 'Força elástica', em: 'f2', d: 4, nota: 'Sempre no sentido de voltar ao tamanho natural.' }],
      previsao: { pergunta: 'Na Lua, o que muda num astronauta de 80 kg?', opcoes: ['A massa', 'O peso'], certa: 1, porque: 'A massa é dele. O peso depende de quem puxa.' } },
    { trilho: 'Massa e peso', quando: 'Com os mesmos 80 kg', onde: 'Na Terra e na Lua', titulo: ['O peso ficou.', 'A massa viajou.'], tom: 'noite', lugar: doisMundos, dura: 12,
      texto: 'O astronauta tem 80 kg nos dois lugares: é a mesma matéria e a mesma resistência a mudar de velocidade. O peso muda com o astro. Na Terra, 80 × 10 = 800 N. Na Lua, onde g é 1,6 m/s², cerca de 130 N. Massa em quilogramas, peso em newtons.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'g = 10 m/s²', em: 't', d: 4, nota: 'Pulo curto: a Terra o traz de volta depressa.' }, { t: 'g = 1,6 m/s²', em: 'l', d: 4, nota: 'Um sexto da puxada: o mesmo pulo vai mais alto e demora mais.' }] },
  ],
  fecho: 'Peso puxa, normal empurra, corda puxa, mola devolve. E toda força tem um par no outro corpo.',
};
