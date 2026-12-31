import * as THREE from 'three';
import type { Vivo, Peca } from './vivo';
import { v3 } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { malhasDoOrgao } from './orgaos';
import { deCima } from './pecasMecanica';
import { criatura } from './pecasGenetica';
import { ELETRON } from './pecasQuimica';
import { pilhaPalito } from './pecasEletro';
import { rede } from './pecasGas';

/** Circuitos sobre a mesa: fio com cantos, cargas andando, resistor, capacitor, chave e ventilador que gira. */
const { sin, abs, PI, max, min } = Math;
type Trio = readonly [number, number, number];
/** Sentido convencional da corrente. */
export const CORRENTE = '#ffd24a';
export const mesa = (g = 36, d = 9.6) => deCima(g, d, [5.5, -1.9, 0]);
export const retangulo = (x0: number, x1: number, z0: number, z1: number, y: number) => [v3(x0, y, z1), v3(x1, y, z1), v3(x1, y, z0), v3(x0, y, z0)];

/** Curva que passa pelos pontos em linha reta e arredonda só os cantos. */
export function rota(P: readonly THREE.Vector3[], fechado = true, canto = .2) {
  const D: THREE.Vector3[] = [], n = P.length, L = (a: THREE.Vector3, b: THREE.Vector3) => { for (let i = 1; i < 8; i++) D.push(a.clone().lerp(b, i / 8)); }, lado = (i: number, k: number) => { const c = P[i], o = P[(i + k + n) % n], d = c.distanceTo(o); return c.clone().lerp(o, min(.45, canto / d)); };
  if (!fechado) D.push(P[0].clone()); for (let i = 0; i < n; i++) { if (!fechado && (i === 0 || i === n - 1)) continue; const a = lado(i, -1), b = lado(i, 1); L(D[D.length - 1] ?? lado((i - 1 + n) % n, 1), a); for (let k = 0; k <= 6; k++) { const u = k / 6; D.push(a.clone().multiplyScalar((1 - u) ** 2).addScaledVector(P[i], 2 * u * (1 - u)).addScaledVector(b, u * u)); } }
  if (fechado) L(D[D.length - 1], D[0].clone()); else { L(D[D.length - 1], P[n - 1]); D.push(P[n - 1].clone()); } return new THREE.CatmullRomCurve3(D, fechado, 'centripetal');
}
/** Fio com cargas dentro. `anda(s, k)` desloca as cargas de `s` voltas e mostra a fração `k` delas. */
export function laco(v: Vivo, P: readonly THREE.Vector3[], o: { n?: number; cor?: string; r?: number; carga?: OpcoesDoTecido; fechado?: boolean; canto?: number } = {}) {
  const r = o.r ?? .05, n = o.n ?? 30, f = o.fechado ?? true, C = rota(P, f, o.canto), T = C.getSpacedPoints(600), x = new THREE.Object3D(); v.malha(new THREE.TubeGeometry(C, 360, r, 14, f), { cor: o.cor ?? '#d8765a', opaco: .4, contorno: .9, borda: '#ffffff', lustro: 1.3, relevo: 0 }, { ordem: 6 });
  const M = v.muitas(bola(r * 1.5, 14), o.carga ?? { cor: CORRENTE, luz: .8, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}, { ordem: 7 }), em = (u: number) => { const k = (((u % 1) + 1) % 1) * 600, i = Math.floor(k); return T[i].clone().lerp(T[min(600, i + 1)], k - i); };
  return { em, onde: (p: THREE.Vector3) => { let m = 0, d = 1e9; T.forEach((q, i) => { const e = q.distanceTo(p); if (e < d) { d = e; m = i; } }); return m / 600; }, anda: (s: number, k = 1) => { for (let i = 0; i < n; i++) { const u = (((i / n + s) % 1) + 1) % 1; x.position.copy(em(u)); x.scale.setScalar(max(.001, (i / n < k ? 1 : 0) * (f ? 1 : min(1, u * 16, (1 - u) * 16)))); x.updateMatrix(); M.setMatrixAt(i, x.matrix); } M.instanceMatrix.needsUpdate = true; } };
}
/** Peça tirada do conjunto de componentes: corpo centrado na origem, com `L` de comprimento no próprio eixo. */
function componente(v: Vivo, nomes: Record<string, OpcoesDoTecido>, corpo: string, eixo: 'x' | 'y', L: number, p: Peca) {
  const M = malhasDoOrgao('eletronica', 10).filter(m => nomes[m.m.name]), g0 = M.find(m => m.m.name === corpo)!.g; g0.computeBoundingBox(); const c = g0.boundingBox!.getCenter(v3()), k = L / g0.boundingBox!.getSize(v3())[eixo], G = v.grupoVazio(p); M.forEach(({ g, m }) => v.malha(g.translate(-c.x, -c.y, -c.z).scale(k, k, k), nomes[m.name], { pai: G })); return G;
}
const TINTA = (cor: string): OpcoesDoTecido => ({ cor, relevo: 0, contorno: .3, lustro: .6 });
/** Resistor de faixas, deitado em x. `calor` entra como brasa de 0 a 1. */
export function resistor(v: Vivo, L: number, p: Peca, cor = '#58b4dc') {
  const brasa = { value: 0 }, G = componente(v, { 'Epoxy-Blue': { cor, relevo: .02, contorno: .7, borda: '#ffffff', lustro: 1.2, uniforms: { brasa }, cabeca: 'uniform float brasa;', pinta: 'cor = mix(cor, vec3(1., .2, .03), brasa); aceso += brasa * .9;' }, Orange: TINTA('#e8791c'), Yellow: TINTA('#f2c81e'), Green: TINTA('#2f9a4a'), Blue: TINTA('#2a4ac0'), Purple: TINTA('#8a3ab0') }, 'Epoxy-Blue', 'x', L, p); return { G, esquenta: (k: number) => { brasa.value = max(0, min(1, k)); } };
}
/** Capacitor eletrolítico em pé, com as duas pernas. */
export const capacitor = (v: Vivo, H: number, p: Peca, cor = '#2a4fb8') => componente(v, { Sleeve: { cor, contorno: .6, borda: '#cfe0ff', lustro: 1.2, relevo: .01 }, Sleve_Dark: TINTA('#c4d4f4'), 'Plastic.004': TINTA('#181c26'), Aluminum: { cor: '#d0d6de', contorno: .5, lustro: 1.8, relevo: 0 }, Aluminum_Baked: { cor: '#c4ccd6', contorno: .4, lustro: 1.6, relevo: .02 } }, 'Sleeve', 'y', H, p);
/** Chave de alavanca: `poe(1)` fecha o contato. Deitada ao longo de x. */
export function chave(v: Vivo, L: number, p: Peca) {
  const G = v.grupoVazio(p), metal: OpcoesDoTecido = { cor: '#d8a24a', contorno: .5, borda: '#fff0c8', lustro: 1.8, relevo: .01 }; v.malha(new THREE.BoxGeometry(L * 1.3, .07, L * .42), { cor: '#2c3444', contorno: .4, borda: '#c0d0e8', lustro: .8, relevo: .02 }, { pai: G }); [-1, 1].forEach(s => v.malha(new THREE.BoxGeometry(L * .1, L * .2, L * .16), metal, { pai: G, em: [s * L * .45, L * .1, 0] }));
  const A = v.grupoVazio({ pai: G, em: [-L * .45, L * .18, 0] }); v.malha(new THREE.BoxGeometry(L * .95, L * .05, L * .1).translate(L * .47, 0, 0), metal, { pai: A }); v.malha(new THREE.CapsuleGeometry(L * .06, L * .16, 8, 20).rotateZ(PI / 2), { cor: '#c8342a', contorno: .5, lustro: 1, relevo: 0 }, { pai: A, em: [L * 1.06, 0, 0] }); return { G, poe: (k: number) => { A.rotation.z = (1 - k) * .75; } };
}
/** Ventilador de mesa apoiado em `em`: as pás são uma malha à parte e giram no próprio eixo. */
export function ventilador(v: Vivo, D: number, p: Peca) {
  const G = v.grupoVazio(p), M = malhasDoOrgao('ventilador', D), cx = new THREE.Box3(); M.forEach(m => { m.g.computeBoundingBox(); cx.union(m.g.boundingBox!); }); const pe = cx.min.y, b = M.find(m => m.m.name === 'pas')!.g.boundingBox!.getCenter(v3()), A = v.grupoVazio({ pai: G, em: [b.x, b.y - pe, b.z] });
  M.forEach(({ g, m }) => { const pas = m.name === 'pas'; if (pas) g.translate(-b.x, -b.y, -b.z); else g.translate(0, -pe, 0); v.malha(g, { cor: '#ffffff', mapa: m.map, mapaRelevo: m.normalMap, relevo: .02, contorno: .4, borda: '#e0fff8', lustro: .7, luz: .05, lado: THREE.DoubleSide }, { pai: pas ? A : G }); }); return { G, eixo: () => G.localToWorld(v3(b.x, b.y - pe, b.z)), gira: (a: number) => { A.rotation.z = a; } };
}
/** Objeto real apoiado na mesa. */
export function apoiado(v: Vivo, nome: Parameters<typeof criatura>[1], D: number, em: Trio, gira = 0, o: Partial<OpcoesDoTecido> = {}, tomba = 0) { const G = v.grupoVazio({ em: [em[0], 0, em[2]], gira: [0, gira, 0] }), g = criatura(v, nome, D, { pai: G, gira: [tomba, 0, 0] }, { contorno: .4, borda: '#ffffff', lustro: .7, relevo: .01, ...o }), b = new THREE.Box3().setFromObject(g); g.position.y += em[1] - b.min.y; return G; }
/** Faísca: um punhado de riscos que pulsam em volta do ponto. */
export function faisca(v: Vivo, n: number, cor = '#fff0b0') { const F = v.fibras(n, { cor, luz: 1.4, contorno: 0, relevo: 0 }, .014, 5), D = Array.from({ length: n }, () => v.naEsfera(1)), q = v3(), w = v3(); return (t: number, em: THREE.Vector3, k: number, R = .4) => { D.forEach((d, i) => { const u = ((t * 2.2 + i * .37) % 1 + 1) % 1; q.copy(em).addScaledVector(d, R * u); w.copy(em).addScaledVector(d, R * (u + .22)); F.por(i, q, w, 0, k > .02 ? k * (1 - u) : .001); }); F.pronto(); }; }
/** Pedaço de metal: átomos presos vibrando e elétrons livres em vaivém. `(t, arrasto, calor)`; a vibração cresce com o calor. */
export function cristal(v: Vivo, C: THREE.Vector3, n = 46) {
  const W = 3.7, H = 1.65, D = 1.3, R = rede(v, [7, 3, 3], .17, [C.x, C.y - .56, C.z], ['#d89a62', '#ff4a1e']), E = v.muitas(bola(.062, 14), ELETRON, n, () => {}, { ordem: 7 }), o = new THREE.Object3D(), P = Array.from({ length: n }, () => Array.from({ length: 9 }, () => v.sorte())), dobra = (x: number) => abs((((x % 2) + 2) % 2) - 1); let a = -1, d = 0;
  v.malha(new THREE.BoxGeometry(W + .1, H + .1, D + .1), { cor: '#ffcf9a', opaco: .07, contorno: 1.1, borda: '#ffe8c8', relevo: 0, lustro: .4 }, { em: [C.x, C.y, C.z], ordem: 6 });
  return (t: number, arrasto: number, calor = .06) => { R(t, .56, () => calor); if (a >= 0) d += max(0, min(.1, t - a)) * arrasto; a = t; P.forEach((p, i) => { o.position.set(C.x + ((((p[0] - d + .06 * sin(t * (5 + 3 * p[3]) + p[6] * 6)) % 1) + 1) % 1 - .5) * W, C.y + (dobra(p[1] * 2 + t * (.5 + .4 * p[4]) + .12 * sin(t * 7 + p[7] * 6)) - .5) * H, C.z + (dobra(p[2] * 2 + t * (.45 + .4 * p[5]) + .12 * sin(t * 6 + p[8] * 6)) - .5) * D); o.updateMatrix(); E.setMatrixAt(i, o.matrix); }); E.instanceMatrix.needsUpdate = true; };
}
export interface Mesa { x: readonly [number, number]; z: readonly [number, number]; y: number; L?: number; pilha?: boolean }
const pilhaNaMesa = (v: Vivo, m: Mesa) => { if (m.pilha !== false) pilhaPalito(v, 1.3, { em: [(m.x[0] + m.x[1]) / 2, m.y + .14, m.z[1]], gira: [0, 0, -PI / 2] }); };
/** Pilha na frente e resistores lado a lado no fundo: um caminho só. */
export function emSerie(v: Vivo, m: Mesa, cores: readonly string[], n = 26) {
  const [a, b] = m.x, [z0, z1] = m.z, q = m.L ?? .8, fio = laco(v, retangulo(a, b, z0, z1, m.y), { n }), X = cores.map((_, i) => a + (b - a) * (i + .5) / cores.length); pilhaNaMesa(v, m); return { fio, em: X.map(x => v3(x, m.y, z0)), R: cores.map((c, i) => resistor(v, q, { em: [X[i], m.y + .02, z0] }, c)) };
}
/** Um laço por ramo. Os laços se sobrepõem no tronco, e ali as cargas dos ramos se somam. */
export function emParalelo(v: Vivo, m: Mesa, cores: readonly string[], ns: readonly number[]) {
  const [a, b] = m.x, [z0, z1] = m.z, q = m.L ?? .8, Z = cores.map((_, i) => z0 + (z1 - z0) * i / cores.length), fios = Z.map((z, i) => laco(v, retangulo(a, b, z, z1, m.y), { n: ns[i] })); pilhaNaMesa(v, m); return { fios, em: Z.map(z => v3((a + b) / 2, m.y, z)), R: cores.map((c, i) => resistor(v, q, { em: [(a + b) / 2, m.y + .02, Z[i]] }, c)) };
}
/** Potencial como altura ao longo do laço: cada `[u, dV]` é um degrau suave centrado em `u`, de largura `w`. */
export function relevoDoLaco(v: Vivo, em: (u: number) => THREE.Vector3, D: readonly (readonly [number, number])[], escala: number, w = .1) {
  const S = D.map(([u, d]) => [((u % 1) + 1) % 1, d] as const).sort((a, b) => a[0] - b[0]), H = (u: number) => { const k = ((u % 1) + 1) % 1; return S.reduce((h, [c, d]) => { const x = min(1, max(0, (k - c) / w + .5)); return h + d * x * x * (3 - 2 * x); }, 0); }, piso = -min(...Array.from({ length: 201 }, (_, i) => H(i / 200))), alto = (u: number) => em(u).add(v3(0, .06 + (H(u) + piso) * escala, 0));
  v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 240 }, (_, i) => alto(i / 240)), true, 'centripetal'), 420, .026, 10, true), { cor: '#8df0a0', luz: .9, contorno: .3, relevo: 0 }, { ordem: 8 }); const F = v.fibras(110, { cor: '#8df0a0', luz: .5, opaco: .28, contorno: 0, relevo: 0 }, .012, 5); for (let i = 0; i < 110; i++) F.por(i, em(i / 110).add(v3(0, .04, 0)), alto(i / 110), 0); F.pronto(); return { alto, V: (u: number) => H(u) + piso };
}
