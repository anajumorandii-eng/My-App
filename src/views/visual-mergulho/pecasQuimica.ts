import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { molde } from './pecasBotanica';

const { PI, sin, cos, sqrt } = Math;
/** Cores e tamanhos da convenção dos modelos de bolas: os raios guardam a ordem real, não a escala exata. */
export const ELEMENTO = {
  H: ['#f4f6fa', .25], C: ['#4a5260', .36], N: ['#4a7cff', .35], O: ['#f2442f', .34], F: ['#9af06a', .32], Cl: ['#3fd060', .47], Br: ['#b04a28', .52], S: ['#ffd23a', .46], P: ['#ff9a3a', .46], B: ['#ffb49a', .38],
  Na: ['#a86aff', .5], K: ['#8a4ae0', .6], Mg: ['#7ae0a0', .46], Ca: ['#5ac0a0', .54], Al: ['#c0c8d4', .46], Fe: ['#e0783a', .46], Cu: ['#e88a4a', .44], Zn: ['#98a4c0', .44], Ag: ['#dfe6f0', .48], Au: ['#ffc23a', .48], Pb: ['#6a7080', .54], I: ['#8a3ac8', .56],
} as const satisfies Record<string, readonly [string, number]>;
export type Simbolo = keyof typeof ELEMENTO;
export type Atomo = readonly [Simbolo, number, number, number];
export type Elo = readonly [number, number, number?];
/** Bola lisa e brilhante, com a borda acesa: a pele de todo átomo. */
export const ATOMO: OpcoesDoTecido = { cor: '#ffffff', contorno: .8, borda: '#ffffff', lustro: 1.1, relevo: .015, afina: 2.6 };
export const atomo = (s: Simbolo): OpcoesDoTecido => ({ ...ATOMO, cor: ELEMENTO[s][0] });
export const ELETRON: OpcoesDoTecido = { cor: '#5ad0ff', luz: 1.1, contorno: .6, borda: '#ffffff', relevo: 0 };
export const PROTON: OpcoesDoTecido = { ...ATOMO, cor: '#ff5a3a', luz: .12 };
export const NEUTRON: OpcoesDoTecido = { ...ATOMO, cor: '#c4cad8' };

const EIXO = v3(0, 1, 0), Q = new THREE.Quaternion();
/** Bastão entre dois pontos. */
export function bastao(a: THREE.Vector3, b: THREE.Vector3, r: number, lados = 14) { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), lados, 1, true); g.applyQuaternion(Q.setFromUnitVectors(EIXO, d.normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; }
/** Uma molécula inteira num molde só, com a cor em cada átomo: serve para uma peça ou para mil cópias. `k` aumenta as bolas. */
export function molecula(atomos: readonly Atomo[], elos: readonly Elo[] = [], k = 1, det = 26) {
  const P = atomos.map(a => v3(a[1], a[2], a[3])), partes: (readonly [THREE.BufferGeometry, string])[] = atomos.map(([s], i) => { const g = bola(ELEMENTO[s][1] * k, det); g.translate(P[i].x, P[i].y, P[i].z); return [g, ELEMENTO[s][0]] as const; });
  for (const [i, j, n = 1] of elos) { const a = P[i], b = P[j], d = b.clone().sub(a).normalize(), l = (Math.abs(d.z) > .9 ? v3(1, 0, 0) : v3(0, 0, 1)).cross(d).normalize(); for (let m = 0; m < n; m++) { const s = l.clone().multiplyScalar((m - (n - 1) / 2) * .19 * k); partes.push([bastao(a.clone().add(s), b.clone().add(s), (n > 1 ? .055 : .085) * k), '#c4ccd8']); } }
  return molde(partes);
}
export const MOLECULA: OpcoesDoTecido = { ...ATOMO, pintado: true };
/** Põe uma molécula na cena. */
export const poeMolecula = (v: Vivo, atomos: readonly Atomo[], elos: readonly Elo[], p: Peca, k = 1, o: Partial<OpcoesDoTecido> = {}) => v.malha(molecula(atomos, elos, k, 40), { ...MOLECULA, ...o }, p);

/** Seta de força ou de dipolo, de `a` a `b`. */
export function seta(v: Vivo, a: THREE.Vector3, b: THREE.Vector3, r: number, cor: string, p?: Peca) {
  const d = b.clone().sub(a), L = d.length(), G = v.grupoVazio({ ...p }), g = v.grupoVazio({ em: [a.x, a.y, a.z], pai: G }); g.quaternion.setFromUnitVectors(EIXO, d.normalize()); const o: OpcoesDoTecido = { cor, luz: .35, contorno: .7, borda: '#ffffff', lustro: .7, relevo: 0 };
  const h = new THREE.CylinderGeometry(r, r, L - r * 4, 18); h.translate(0, (L - r * 4) / 2, 0); v.malha(h, o, { pai: g }); const c = new THREE.ConeGeometry(r * 2.6, r * 5, 26); c.translate(0, L - r * 2.5, 0); v.malha(c, o, { pai: g }); return G;
}
/** Nuvem eletrônica lisa: casca de luz que some no meio. */
export const nuvem = (v: Vivo, r: number, cor: string, p?: Peca, forca = .5, o: Partial<OpcoesDoTecido> = {}) => v.malha(bola(r, 48), { cor, soma: true, luz: .15, opaco: forca, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 1.6) * .8 + .22 * pow(1. - nv, 3.);', ...o }, { ordem: 9, ...p });
/** Um par de elétrons sem ligação: lóbulo em gota que sai da origem para +y, com os dois elétrons dentro. */
export function parLivre(v: Vivo, L: number, p: Peca, cor = '#ffe08a') {
  const G = v.grupoVazio(p), pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return new THREE.Vector2(Math.max(.0001, L * .34 * sin(PI * Math.pow(u, 1.35)) * (.75 + .35 * u)), L * u); });
  v.malha(new THREE.LatheGeometry(pts, 44), { cor, opaco: .3, contorno: 1.3, borda: '#fffbe0', lustro: 1, relevo: .03, luz: .1 }, { pai: G, ordem: 8 }); v.muitas(bola(L * .055, 16), ELETRON, 2, (i, o) => o.position.set((i ? 1 : -1) * L * .11, L * .66, 0), { pai: G }); return G;
}
/** Pontos onde o elétron pode ser achado; `densa` diz a chance (0 a 1) em cada lugar. */
export function pontosDoOrbital(v: Vivo, n: number, R: number, densa: (p: THREE.Vector3) => number, tam: number, o: OpcoesDoTecido, p?: Peca, cor?: (q: THREE.Vector3, c: THREE.Color) => void) {
  const l: THREE.Vector3[] = []; for (let k = 0; k < n * 60 && l.length < n; k++) { const q = v3(v.entre(-R, R), v.entre(-R, R), v.entre(-R, R)); if (v.sorte() < densa(q)) l.push(q); }
  return v.muitas(bola(tam, 6), o, l.length, (i, q, c) => { q.position.copy(l[i]); q.scale.setScalar(v.entre(.6, 1.25)); cor?.(l[i], c); }, p);
}
/** Núcleo com prótons e nêutrons empacotados. */
export function nucleoAtomico(v: Vivo, z: number, n: number, r: number, p?: Peca) {
  const G = v.grupoVazio(p), t = z + n, R = r * Math.cbrt(t) * .92, l = Array.from({ length: t }, (_, i) => { const y = 1 - 2 * (i + .5) / t, a = i * 2.39996, s = sqrt(1 - y * y), k = Math.cbrt((((i * .7548) % 1) * .75 + .25)); return v3(cos(a) * s, y, sin(a) * s).multiplyScalar(t < 5 ? r * 1.1 : R * k); }), ehP = (i: number) => (i * z) % t < z;
  for (const [quer, m] of [[true, PROTON], [false, NEUTRON]] as const) { const q = l.filter((_, i) => ehP(i) === quer); if (q.length) v.muitas(bola(r, 24), m, q.length, (i, o) => o.position.copy(q[i]), { pai: G }); } return G;
}
export const VIDRO: OpcoesDoTecido = { cor: '#d8ecff', opaco: .08, contorno: 1.2, borda: '#eef8ff', lustro: 1.7, relevo: 0, lado: THREE.DoubleSide };
/** Vidro de laboratório torneado a partir do perfil [raio, altura]. */
export const vidro = (v: Vivo, perfil: readonly (readonly [number, number])[], p: Peca, o: Partial<OpcoesDoTecido> = {}) => v.malha(new THREE.LatheGeometry(perfil.map(([x, y]) => new THREE.Vector2(x, y)), 80), { ...VIDRO, ...o }, { ordem: 14, ...p });
/** Bastões iguais entre muitos pares de pontos, numa cópia só. */
export function elos(v: Vivo, pares: readonly (readonly [THREE.Vector3, THREE.Vector3])[], r: number, o: OpcoesDoTecido, p?: Peca) {
  const q = new THREE.Vector3(); return v.muitas(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), o, pares.length, (i, x) => { const [a, b] = pares[i]; q.copy(b).sub(a); x.position.copy(a).add(b).multiplyScalar(.5); x.scale.set(r, q.length(), r); x.quaternion.setFromUnitVectors(EIXO, q.normalize()); }, p);
}
/** Sinal de carga em relevo. */
export function sinal(v: Vivo, mais: boolean, r: number, cor: string, p?: Peca) { const G = v.grupoVazio(p), o: OpcoesDoTecido = { cor, luz: .9, contorno: .4, relevo: 0 }; v.malha(new THREE.CapsuleGeometry(r * .17, r * 1.3, 6, 14).rotateZ(PI / 2), o, { pai: G }); if (mais) v.malha(new THREE.CapsuleGeometry(r * .17, r * 1.3, 6, 14), o, { pai: G }); return G; }
/** Arco de ângulo entre duas direções que saem de `c`. */
export function arco(v: Vivo, c: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, r: number, cor: string, p?: Peca) { const A = a.clone().normalize(), w = A.angleTo(b), n = Math.abs(w - PI) < .01 ? v3(0, 0, 1) : A.clone().cross(b).normalize(), l = Array.from({ length: 33 }, (_, i) => A.clone().applyAxisAngle(n, w * i / 32).multiplyScalar(r).add(c)); return v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l), 60, .022, 10), { cor, luz: .9, contorno: .3, relevo: 0 }, p); }
/** As quatro direções do tetraedro, a primeira para cima. */
export const TETRA = [v3(0, 1, 0), v3(sqrt(8 / 9), -1 / 3, 0), v3(-sqrt(2 / 9), -1 / 3, sqrt(2 / 3)), v3(-sqrt(2 / 9), -1 / 3, -sqrt(2 / 3))] as const;
