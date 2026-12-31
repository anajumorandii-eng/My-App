import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { v3, type Vivo } from '../vivo';
import { chao, encosta, poeira, vista } from '../pecasGenetica';
import { letreiros } from '../pecasMedida';
import { bola } from '../pecasCelula';
import { malhasDoOrgao } from '../orgaos';
import { ACE, anel, campo, corpo, deCima, placar, RES, roda, solo, VEL, vetor } from '../pecasMecanica';

const { sin, cos, PI } = Math, Y = -2.9;
const METAL = { relevo: .02, contorno: .35, borda: '#ffffff', lustro: .9 };
const pinta = (m: THREE.MeshStandardMaterial) => ({ cor: '#' + m.color.getHexString(), mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, ...METAL });

/** A roda-gigante de verdade: aro e raios giram, os pés não, e cada cabine segue em pé. */
export function rodaGigante(v: Vivo, D: number, em: readonly [number, number, number]) {
  const G = v.grupoVazio({ em: [em[0], em[1], em[2]], gira: [0, -PI / 2, 0] }), M = malhasDoOrgao('roda-gigante', D), braco = M.find(q => /Arms/.test(q.m.name))!; braco.g.computeBoundingBox(); const b = braco.g.boundingBox!, cy = (b.min.y + b.max.y) / 2, cz = (b.min.z + b.max.z) / 2, aro = v.grupoVazio({ pai: G, em: [0, cy, cz] }), cabines: { q: THREE.Mesh; r: number; a: number }[] = [];
  for (const { g, m } of M) { if (/Legs/.test(m.name)) { v.malha(g, pinta(m), { pai: G }); continue; } if (/Arms/.test(m.name)) { g.translate(0, -cy, -cz); v.malha(g, pinta(m), { pai: aro }); continue; } g.computeBoundingBox(); const c = g.boundingBox!, y = c.max.y - (c.max.y - c.min.y) * .12, z = (c.min.z + c.max.z) / 2; g.translate(0, -y, -z); cabines.push({ q: v.malha(g, pinta(m), { pai: G }), r: Math.hypot(y - cy, z - cz), a: Math.atan2(y - cy, z - cz) }); }
  encosta(G, em[1]); const R = cabines[0].r, naTela = (a: number, r = R) => v3(em[0] - cos(a) * r, G.position.y + cy + sin(a) * r, em[2] + .35);
  return { G, R, centro: () => naTela(0, 0), naTela, gira: (w: number) => { aro.rotation.x = -w; cabines.forEach(c => c.q.position.set(0, cy + sin(c.a + w) * c.r, cz + cos(c.a + w) * c.r)); }, a0: cabines[0].a };
}
const gigante: Lugar = v => {
  const C = campo(v, Y, 13, true, 'cerejeira'), W = rodaGigante(v, 4.6, [5.75, Y, -.6]), V = vetor(v, VEL, .045), K = vetor(v, ACE, .045); let a = 0; v.ponto('v', () => W.naTela(a).add(v3(-sin(a) * .85, -cos(a) * .85, .1))); v.ponto('a', () => W.naTela(a, W.R * .55)); v.ponto('c', () => W.centro());
  return t => { C.passo(t); const w = -t * .34; W.gira(w); a = W.a0 + w; const p = W.naTela(a); V(p, v3(sin(a), cos(a), 0).multiplyScalar(-.85)); K(p, W.centro().sub(p).setLength(.75)); };
};
const relogio: Lugar = v => {
  chao(v, Y - .3, '#5a4a3c', '#3a2c22'); const po = poeira(v, 120, '#ffe8c8', .018), G = v.grupoVazio({ em: [5.8, -1.3, 0] }), D = 4.3, M = malhasDoOrgao('relogio', D), p: Record<string, THREE.Mesh> = {}; for (const { g, m } of M) p[m.name] = v.malha(g, { ...pinta(m), opaco: .99, denso: true, pinta: 'if (texture2D(mapa, vUv).a < .35) discard; alfa = 1.;' }, { pai: G }); const f = v.muitas(bola(.075, 18), { cor: RES, luz: .8, contorno: .5, relevo: 0 }, 2, () => {}, { pai: G }), x = new THREE.Object3D(), P = placar(v, ['12:00', '3:00', '6:00', '9:00'], .32, '#ffffff', 4), H = Math.atan2(.057, -.079), N = Math.atan2(.055, .094), k = D / .432; let h = 0; const dir = (w: number, r: number) => v3(cos(w) * r, sin(w) * r, .12);
  v.ponto('min', () => dir(PI / 2 - h * 12, .1 * k).add(G.position)); v.ponto('hor', () => dir(PI / 2 - h, .08 * k).add(G.position)); return t => { po(t); h = t * .09; if (p.horas) p.horas.rotation.z = PI / 2 - h - H; if (p.minutos) p.minutos.rotation.z = PI / 2 - h * 12 - N; [dir(PI / 2 - h * 12, .109 * k), dir(PI / 2 - h, .097 * k)].forEach((q, i) => { x.position.copy(q); x.updateMatrix(); f.setMatrixAt(i, x.matrix); }); f.instanceMatrix.needsUpdate = true; P(-1, v3()); };
};
/** Dois pontos no mesmo disco: o de fora corre mais para dar a mesma volta no mesmo tempo. */
const disco: Lugar = v => {
  const E = v3(5.8, -1.75, 0), y = -1.75; solo(v, Y, '#4c5a68', '#3a4652'); const po = poeira(v, 120, '#e4ecff', .018), D = v.grupoVazio({ em: [E.x, E.y, E.z] }); v.malha(new THREE.CylinderGeometry(2.05, 2.05, .1, 120), { cor: '#c4b48c', mancha: '#8a7a58', manchas: .4, relevo: .06, grao: 5, contorno: .4, borda: '#fff4d8', lustro: .5, pinta: 'float w = atan(vP.z, vP.x) * 4. / 3.14159; cor *= .86 + .22 * step(.5, fract(w * .5));' }, { pai: D }); v.malha(new THREE.CylinderGeometry(.1, .1, .3, 30), { cor: '#d8dee8', contorno: .5, lustro: 1.4, relevo: 0 }, { pai: D }); v.malha(new THREE.CylinderGeometry(.35, .6, 1.1, 40), { cor: '#6c7480', contorno: .3, lustro: .8, relevo: .05 }, { em: [E.x, y - .6, 0] });
  const R = [.95, 1.9], cor = [RES, ACE]; R.forEach((r, i) => { roda(v, r, [E.x, y + .07, 0], cor[i], .012); }); const T = [.95, 1.9].map(() => corpo(v, 'cagado', .55, [0, 0, 0], { lustro: .3 })), V = [vetor(v, VEL, .04), vetor(v, VEL, .04)], raio = v.fibras(1, { cor: '#ffffff', luz: .8, contorno: 0, relevo: 0 }, .014, 8); let w = 0; const em = (r: number, h = .1) => v3(E.x + cos(w) * r, y + h, -sin(w) * r);
  v.ponto('dentro', () => em(R[0], .3)); v.ponto('fora', () => em(R[1], .3)); v.ponto('w', () => em(-1.2, .05)); return t => { po(t); w = t * .42; D.rotation.y = w; const q = v3(-sin(w), 0, -cos(w)); T.forEach((g, i) => { g.position.copy(em(R[i], .06)); g.rotation.y = w + PI / 2; V[i](em(R[i], .42), q.clone().multiplyScalar(R[i] * .55)); }); raio.por(0, em(0, .09), em(2.0, .09), 0); raio.pronto(); };
};
/** Bicicleta com as rodas, a coroa e os pedais soltos do quadro, para girarem no ritmo certo. */
export function bicicleta(v: Vivo, D: number, em: readonly [number, number, number]) {
  const G = v.grupoVazio({ gira: [0, PI / 2, 0] }), k = D / Math.hypot(44.4, 113, 167.4), M = malhasDoOrgao('bicicleta', D), eixo = { tras: [33.45, -50.35], frente: [33.45, 50.25], coroa: [27.7, -12.45] } as const, y0 = 113.01 / 2, gira: Record<keyof typeof eixo, THREE.Group> = {} as never;
  for (const n of Object.keys(eixo) as (keyof typeof eixo)[]) gira[n] = v.grupoVazio({ pai: G, em: [0, eixo[n][0] * k, eixo[n][1] * k] });
  for (const { g, m } of M) { g.translate(0, y0 * k, 0); const n = /tras/.test(m.name) ? 'tras' : /frente/.test(m.name) ? 'frente' : m.name === 'coroa' ? 'coroa' : null; if (n) g.translate(0, -eixo[n][0] * k, -eixo[n][1] * k); v.malha(g, pinta(m), { pai: n ? gira[n] : G }); }
  G.position.set(em[0], em[1], em[2]); const p = (n: keyof typeof eixo) => v3(em[0] + eixo[n][1] * k, em[1] + eixo[n][0] * k, em[2]); return { G, k, p, raio: 33.45 * k, gira: (roda: number, pedal: number) => { gira.tras.rotation.x = gira.frente.rotation.x = roda; gira.coroa.rotation.x = pedal; } };
}
const corrente: Lugar = v => {
  const C = campo(v, Y, 13, true, 'cerejeira'), B = bicicleta(v, 4.7, [5.8, Y, -.2]), a = B.p('coroa'), b = B.p('tras'), Ra = 10 * B.k * 1.05, Rb = Ra * .4, z = .32, N = 46, elos = v.muitas(bola(.026, 12), { cor: RES, luz: .8, contorno: .4, relevo: 0 }, N, () => {}, { ordem: 12 }), x = new THREE.Object3D();
  for (const [p, r, c] of [[a, Ra, ACE], [b, Rb, VEL]] as const) { roda(v, r, [p.x, p.y, z], c, .02, false); } const q = a.clone().sub(b), L = Math.hypot(q.x, q.y), s = (Ra - Rb) / L, al = Math.atan2(q.y, q.x), n = v3(cos(al + Math.acos(-s)), sin(al + Math.acos(-s)), 0), m = v3(cos(al - Math.acos(-s)), sin(al - Math.acos(-s)), 0), reta = Math.sqrt(L * L - (Ra - Rb) ** 2), arcoA = 2 * (PI - Math.acos(s)) * Ra, arcoB = 2 * Math.acos(s) * Rb, T = 2 * reta + arcoA + arcoB;
  const on = (d: number) => { d = ((d % T) + T) % T; if (d < reta) return b.clone().addScaledVector(n, Rb).lerp(a.clone().addScaledVector(n, Ra), d / reta); d -= reta; if (d < arcoA) { const w = Math.atan2(n.y, n.x) - d / Ra; return v3(a.x + cos(w) * Ra, a.y + sin(w) * Ra, 0); } d -= arcoA; if (d < reta) return a.clone().addScaledVector(m, Ra).lerp(b.clone().addScaledVector(m, Rb), d / reta); d -= reta; const w = Math.atan2(m.y, m.x) - d / Rb; return v3(b.x + cos(w) * Rb, b.y + sin(w) * Rb, 0); };
  letreiros(v, [['10 cm', a.x + .1, a.y - Ra - .32, .6], ['4 cm', b.x - .1, b.y - Rb - .3, .6]], .24, '#ffffff', {}, 4); v.ponto('coroa', () => v3(a.x, a.y + Ra, z)); v.ponto('catraca', () => v3(b.x, b.y + Rb, z)); v.ponto('elo', () => on(reta * .5).setZ(z)); v.ponto('pneu', () => v3(b.x - B.raio * .7, b.y + B.raio * .7, z)); return t => { C.passo(t); const w = t * .7; B.gira(w * 2.5, w); for (let i = 0; i < N; i++) { x.position.copy(on(i / N * T + w * Ra)).setZ(z); x.updateMatrix(); elos.setMatrixAt(i, x.matrix); } elos.instanceMatrix.needsUpdate = true; };
};
/** Curva vista de cima: a mesma rapidez, e mesmo assim uma aceleração que aponta para o centro. */
const curva: Lugar = v => {
  const y = -2.2, O = v3(5.75, y, -.1), R = 1.75; solo(v, y); anel(v, R, .95, [O.x, y + .012, O.z]); const po = poeira(v, 60, '#fff4d8', .014), A = corpo(v, 'carro', 1.15), V = vetor(v, VEL, .045), K = vetor(v, ACE, .045), rr = v.fibras(1, { cor: '#ffffff', luz: .7, contorno: 0, relevo: 0 }, .012, 8); v.malha(bola(.07, 20), { cor: '#ffffff', luz: .8, contorno: .4, relevo: 0 }, { em: [O.x, y + .08, O.z] }); const P = placar(v, ['R = 100 m'], .27, '#ffffff', 5, 56); let w = 0; const em = (r: number, h: number) => v3(O.x + cos(w) * r, y + h, O.z - sin(w) * r);
  v.ponto('v', () => em(R, .6).add(v3(-sin(w), 0, -cos(w)).multiplyScalar(1.1))); v.ponto('a', () => em(R * .35, .3)); v.ponto('o', () => O.clone().setY(y + .1)); return t => { po(t); w = t * .36; A.position.copy(em(R, .02)); A.rotation.y = w + PI / 2; const q = em(R, .55); V(q, v3(-sin(w), 0, -cos(w)).multiplyScalar(1.05)); K(q, em(0, .55).sub(q).setLength(.8)); rr.por(0, em(0, .06), em(-R, .06), 0); rr.pronto(); P(0, O.clone().add(v3(0, .15, .55))); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]), alto = deCima(56);
export const movimentoCircular: Mergulho = {
  id: 'summary-fisica-o-movimento-circular', materia: 'fisica', orgaos: ['roda-gigante', 'relogio', 'cagado', 'bicicleta', 'carro', 'cerejeira'], nome: 'Girar é acelerar',
  atos: [
    { trilho: 'A roda-gigante', quando: 'Sempre na mesma rapidez', onde: 'Numa cabine', titulo: ['A rapidez não muda.', 'A velocidade, sim.'], tom: 'tarde', lugar: gigante, dura: 12,
      texto: 'A cabine gira sempre com a mesma rapidez. Mas a velocidade tem direção, e a direção muda a cada instante: a seta azul está sempre tangente ao círculo. Mudar de direção também é acelerar. Essa aceleração aponta para o centro e se chama centrípeta.',
      gancho: 'Quanto tempo leva uma volta?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Velocidade', em: 'v', d: 4, nota: 'Tangente ao círculo: o rumo que a cabine tomaria se escapasse.' }, { t: 'Aceleração centrípeta', em: 'a', d: 4, nota: 'Só muda a direção. O módulo da velocidade fica igual.' }, { t: 'Centro', em: 'c', d: 4, nota: 'A aceleração aponta para cá em qualquer ponto da volta.' }] },
    { trilho: 'Período', quando: 'Doze horas em segundos', onde: 'Nos ponteiros do relógio', titulo: ['Uma volta', 'e seu tempo.'], tom: 'bancada', lugar: relogio, dura: 12,
      texto: 'Período T é o tempo de uma volta: 1 hora para o ponteiro dos minutos, 12 para o das horas. Frequência é quantas voltas cabem numa unidade de tempo: f = 1/T. A velocidade angular conta o ângulo: ω = 2π/T. O ponteiro dos minutos tem ω doze vezes maior.',
      gancho: 'E os pontos do mesmo disco?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Minutos: T = 1 h', em: 'min', d: 4, nota: 'Em segundos, 3600. É assim que ele entra na conta do ω.' }, { t: 'Horas: T = 12 h', em: 'hor', d: 4, nota: 'E não 24: o ponteiro dá duas voltas por dia.' }],
      previsao: { pergunta: 'Num disco que gira, quem está mais longe do centro…', opcoes: ['gira mais voltas', 'corre mais'], certa: 1, porque: 'Todos dão a volta no mesmo tempo, mas o de fora percorre um círculo maior.' } },
    { trilho: 'Duas velocidades', quando: 'No mesmo giro', onde: 'Num disco com dois passageiros', titulo: ['O mesmo ângulo.', 'O dobro do chão.'], tom: 'ceu', lugar: disco, dura: 12,
      texto: 'Os dois cágados estão sobre a mesma linha e dão a volta juntos: a velocidade angular ω é igual. Mas o de fora está ao dobro da distância do centro. Ele percorre um círculo duas vezes maior no mesmo tempo. Por isso v = ωR: dobrou o raio, dobrou a velocidade.',
      gancho: 'E se forem duas rodas ligadas?', planos: deCima(40), retrato: .7,
      rotulos: [{ t: 'Raio R', em: 'dentro', d: 4, nota: 'Seta azul curta: velocidade linear v = ωR.' }, { t: 'Raio 2R', em: 'fora', d: 4, nota: 'Seta com o dobro do tamanho, na mesma volta.' }] },
    { trilho: 'A corrente', quando: 'A cada pedalada', onde: 'Entre a coroa e a catraca', titulo: ['A corrente iguala', 'a velocidade.'], tom: 'campo', lugar: corrente, dura: 12,
      texto: 'A corrente não estica nem escorrega. Então a borda da coroa e a da catraca têm a mesma velocidade v. A coroa tem 10 cm de raio e a catraca, 4: a catraca gira 10 ÷ 4 = 2,5 vezes por pedalada. Já a catraca e a roda estão no mesmo eixo, e o que têm em comum é o ω.',
      gancho: 'E quanto vale essa aceleração?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Coroa', em: 'coroa', d: 4, nota: 'Tem raio maior e dá menos voltas: ω₁R₁ = ω₂R₂.' }, { t: 'Catraca', em: 'catraca', d: 4, nota: 'Presa à roda de trás: as duas giram juntas, com o mesmo ω.' }, { t: 'Pneu', em: 'pneu', d: 4, nota: 'Mesmo ω da catraca, mas raio bem maior: v muito maior.' }],
      previsao: { pergunta: 'Na mesma curva, com o dobro da velocidade, a centrípeta…', opcoes: ['dobra', 'quadruplica'], certa: 1, porque: 'Em a = v²/R, a velocidade entra ao quadrado.' } },
    { trilho: 'A curva', quando: 'A 72 km/h', onde: 'Numa pista de 100 m de raio', titulo: ['v² sobre R', 'aponta para dentro.'], tom: 'aurora', lugar: curva, dura: 12,
      texto: 'O módulo da aceleração centrípeta é a = v²/R, ou ω²R. A 20 m/s, numa curva de 100 m de raio, dá 400 ÷ 100 = 4 m/s². O velocímetro não sai do lugar. Curva mais fechada, ou carro mais veloz, exige aceleração maior.',
      gancho: '', planos: alto, retrato: .7,
      rotulos: [{ t: 'v = 20 m/s', em: 'v', d: 4, nota: 'Módulo constante: o movimento circular é uniforme.' }, { t: 'a = 4 m/s²', em: 'a', d: 4, nota: 'Perpendicular à velocidade: por isso não muda a rapidez.' }] },
  ],
  fecho: 'Mesmo eixo, mesmo ω. Mesma corrente, mesmo v. E em toda curva, aceleração para o centro.',
};
