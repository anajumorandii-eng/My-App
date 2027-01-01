import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';
import { malhasDoOrgao } from './orgaos';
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
function fazMolecula(atomos: readonly Atomo[], elos: readonly Elo[], k: number, det: number) {
  const P = atomos.map(a => v3(a[1], a[2], a[3])), partes: (readonly [THREE.BufferGeometry, string])[] = atomos.map(([s], i) => { const g = bola(ELEMENTO[s][1] * k, det); g.translate(P[i].x, P[i].y, P[i].z); return [g, ELEMENTO[s][0]] as const; });
  for (const [i, j, n = 1] of elos) { const a = P[i], b = P[j], d = b.clone().sub(a).normalize(), l = (Math.abs(d.z) > .9 ? v3(1, 0, 0) : v3(0, 0, 1)).cross(d).normalize(); for (let m = 0; m < n; m++) { const s = l.clone().multiplyScalar((m - (n - 1) / 2) * .19 * k); partes.push([bastao(a.clone().add(s), b.clone().add(s), (n > 1 ? .055 : .085) * k), '#c4ccd8']); } }
  return molde(partes);
}
/** Seis águas numa cena eram seis esculturas iguais: a forma pronta fica guardada, e cada uso leva a sua cópia. */
const PRONTAS = new Map<string, THREE.BufferGeometry>();
function guardada(chave: string, faz: () => THREE.BufferGeometry) { let g = PRONTAS.get(chave); if (!g) { if (PRONTAS.size > 40) PRONTAS.delete(PRONTAS.keys().next().value!); PRONTAS.set(chave, g = faz()); } return g.clone(); }
export const molecula = (atomos: readonly Atomo[], elos: readonly Elo[] = [], k = 1, det = 26) => guardada(JSON.stringify([atomos, elos, k, det]), () => fazMolecula(atomos, elos, k, det));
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
  return v.muitas(bola(tam, 3), o, l.length, (i, q, c) => { q.position.copy(l[i]); q.scale.setScalar(v.entre(.6, 1.25)); cor?.(l[i], c); }, p);
}
/** Núcleo com prótons e nêutrons empacotados. */
export function nucleoAtomico(v: Vivo, z: number, n: number, r: number, p?: Peca, det = 24) {
  // Núcleo grande: a espiral deixava os prótons em faixa e abria sulcos. Empacota como laranjas na feira e sorteia quem é próton.
  const G = v.grupoVazio(p), t = z + n, sorteio = (i: number, k: number) => { const x = sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }, cheio = (): THREE.Vector3[] => { const a: THREE.Vector3[] = [], d = r * 1.32, m = Math.ceil(Math.cbrt(t)) + 1; for (let x = -m; x <= m; x++) for (let y = -m; y <= m; y++) for (let w = -m; w <= m; w++) if ((x + y + w) % 2 === 0) a.push(v3((x + .23) * d, (y + .31) * d, (w + .17) * d)); return a.sort((q, s) => q.lengthSq() - s.lengthSq()).slice(0, t).map((q, i) => q.add(v3(sorteio(i, 1) - .5, sorteio(i, 2) - .5, sorteio(i, 3) - .5).multiplyScalar(r * .34))); };
  const R = r * Math.cbrt(t) * .92, l = t > 60 ? cheio() : Array.from({ length: t }, (_, i) => { const y = 1 - 2 * (i + .5) / t, a = i * 2.39996, s = sqrt(1 - y * y), k = Math.cbrt((((i * .7548) % 1) * .75 + .25)); return v3(cos(a) * s, y, sin(a) * s).multiplyScalar(t < 5 ? r * 1.1 : R * k); }), sorte = t > 60 ? new Set(l.map((_, i) => i).sort((a, b) => sorteio(a, 4) - sorteio(b, 4)).slice(0, z)) : null, ehP = (i: number) => sorte ? sorte.has(i) : (i * z) % t < z;
  for (const [quer, m] of [[true, PROTON], [false, NEUTRON]] as const) { const q = l.filter((_, i) => ehP(i) === quer); if (q.length) v.muitas(bola(r, det), m, q.length, (i, o) => o.position.copy(q[i]), { pai: G }); } return G;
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
/**
 * Superfície da nuvem de uma molécula, pintada pela carga: vermelho onde sobra
 * elétron, azul onde falta. Sai da soma das nuvens dos átomos, então a forma
 * acompanha a molécula. Só serve para molécula pequena, que se vê inteira do centro.
 */
export const formaDaCarga = (atomos: readonly Atomo[], cargas: readonly number[], folga = 1.75, det = 42) => guardada(JSON.stringify(['carga', atomos, cargas, folga, det]), () => fazCarga(atomos, cargas, folga, det));
function fazCarga(atomos: readonly Atomo[], cargas: readonly number[], folga: number, det: number) {
  const P = atomos.map(a => v3(a[1], a[2], a[3])), R = atomos.map(a => ELEMENTO[a[0]][1] * folga), c = P.reduce((s, p) => s.add(p), v3()).divideScalar(P.length), g = bola(1, det), q = g.attributes.position, C = new Float32Array(q.count * 3), d = v3(), x = v3(), cor = new THREE.Color(), VER = new THREE.Color('#ff3a2a'), AZ = new THREE.Color('#2a6aff'), MEIO = new THREE.Color('#a8f0c8');
  const soma = (p: THREE.Vector3) => P.reduce((s, a, i) => s + Math.exp(-2.2 * (p.distanceToSquared(a) / (R[i] * R[i]) - 1)), 0);
  for (let i = 0; i < q.count; i++) { d.fromBufferAttribute(q, i).normalize(); let a = 0, b = 6; for (let k = 0; k < 90; k++) { const r = 6 - k * 6 / 90; if (soma(x.copy(c).addScaledVector(d, r)) >= 1) { a = r; b = r + 6 / 90; break; } } for (let k = 0; k < 12; k++) { const m = (a + b) / 2; if (soma(x.copy(c).addScaledVector(d, m)) >= 1) a = m; else b = m; } x.copy(c).addScaledVector(d, a); q.setXYZ(i, x.x, x.y, x.z); let w = 0, s = 0; P.forEach((p, j) => { const e = Math.exp(-2.6 * p.distanceToSquared(x) / (R[j] * R[j])); w += e; s += e * cargas[j]; }); const k = Math.max(-1, Math.min(1, s / (w + 1e-9))); cor.copy(MEIO).lerp(k < 0 ? VER : AZ, Math.abs(k) ** .8); C.set([cor.r, cor.g, cor.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.computeVertexNormals(); return g;
}
export const CARGA: OpcoesDoTecido = { cor: '#ffffff', pintado: true, opaco: .62, contorno: .9, borda: '#ffffff', lustro: .9, relevo: 0, luz: .12, pinta: 'alfa *= .3 + .95 * pow(1. - nv, .9);' };
/** Átomo no centro com os vizinhos nas direções dadas: devolve átomos e ligações. */
export const emVolta = (centro: Simbolo, vizinhos: readonly Simbolo[], dirs: readonly THREE.Vector3[], d: number, n = 1): { a: Atomo[]; l: Elo[] } => ({ a: [[centro, 0, 0, 0], ...vizinhos.map((s, i) => { const q = dirs[i].clone().normalize().multiplyScalar(d); return [s, q.x, q.y, q.z] as Atomo; })], l: vizinhos.map((_, i) => [0, i + 1, n] as Elo) });
/** Termômetro de vidro: a coluna sobe com `marca(0 a 1)`; `y(k)` dá a altura da marca. */
export function termometro(v: Vivo, H: number, p: Peca, cor = '#ff4a3a', r = .085) {
  // Termômetro de imersão real: vidro e líquido vêm no mesmo arquivo e se separam pela cor. A coluna estica por cima do bulbo.
  const G = v.grupoVazio(p), pe = H * .16, u = (H * 1.06 + pe) / 10, gordo = r / (.1 * u), [{ g }] = malhasDoOrgao('termometro', 10.0068), C = g.attributes.color, nivel = { value: H * .5 }, I = g.index!, B = -pe + .52 * u, T = -pe + 6.17 * u;
  const parte = (liquido: boolean) => { const q = g.clone(), fica: number[] = []; for (let i = 0; i < I.count; i += 3) { const a = I.getX(i), cor = [C.getX(a), C.getY(a), C.getZ(a)]; if (liquido ? cor[2] - cor[0] > .4 : cor[0] > .5) fica.push(a, I.getX(i + 1), I.getX(i + 2)); } q.setIndex(fica); q.translate(0, 5, 0); q.scale(u * gordo, u, u * gordo); q.translate(0, -pe, 0); return q; };
  v.malha(parte(false), { ...VIDRO, opaco: .1 }, { ordem: 14, pai: G }); v.malha(parte(true), { cor, luz: .45, contorno: .6, borda: '#ffd8d0', lustro: 1, relevo: 0, uniforms: { nivel }, cabeca: 'uniform float nivel;', forma: `vec3 forma(vec3 p) { if (p.y > ${B.toFixed(4)}) p.y = mix(${B.toFixed(4)}, nivel, (p.y - ${B.toFixed(4)}) / ${(T - B).toFixed(4)}); return p; }` }, { pai: G, ordem: 6 });
  const n = 21; v.muitas(new THREE.BoxGeometry(1, .012, .012), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0 }, n, (i, o) => { const g = i % 5 ? .07 : .13; o.scale.x = g; o.position.set(r + .04 + g / 2, H * (.04 + .92 * i / (n - 1)), 0); }, { pai: G });
  const y = (f: number) => H * (.04 + .92 * f); return { G, y, marca: (f: number) => { nivel.value = y(f); } };
}
/** Pontinhos entre pares de pontos: a atração que não é ligação. Chame com os pares do quadro; força 0 apaga. */
export function pontilhado(v: Vivo, pares: number, por = 5, r = .032, o: Partial<OpcoesDoTecido> = {}, p?: Peca) {
  const m = v.muitas(bola(r, 10), { cor: '#d8f8ff', luz: 1.3, contorno: 0, relevo: 0, ...o }, pares * por, () => {}, p), x = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return (i: number, a: THREE.Vector3, b: THREE.Vector3, forca = 1) => { for (let k = 0; k < por; k++) { x.position.copy(a).lerp(b, (k + 1) / (por + 1)); x.scale.setScalar(Math.max(.001, forca)); x.updateMatrix(); m.setMatrixAt(i * por + k, x.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Chama de bico de gás: azul por fora, clara no miolo. */
export function chama(v: Vivo, r: number, h: number, p: Peca, cor = '#4a8aff') {
  const G = v.grupoVazio(p), perfil = (a: number, b: number) => new THREE.LatheGeometry(Array.from({ length: 25 }, (_, i) => { const u = i / 24; return new THREE.Vector2(a * sin(PI * Math.pow(u, .6)) * (1 - u * .3) + 1e-4, u * b); }), 36), treme = 'vec3 forma(vec3 p) { return p + vec3(sin(tempo * 9. + p.y * 7.), 0., cos(tempo * 7. + p.y * 6.)) * .05 * p.y; }';
  v.malha(perfil(r, h), { cor, luz: .8, opaco: .5, contorno: .8, borda: '#a8d0ff', relevo: 0, soma: true, forma: treme }, { pai: G, ordem: 7 }); v.malha(perfil(r * .5, h * .6), { cor: '#d8f0ff', luz: 1.2, opaco: .7, contorno: 0, relevo: 0, soma: true, forma: treme }, { pai: G, ordem: 8 }); return G;
}
/** Cadeia reta de n carbonos com os hidrogênios no lugar; centro na origem, ao longo de x. */
export function cadeia(n: number, d = .62): { a: Atomo[]; l: Elo[] } {
  const a: Atomo[] = [], l: Elo[] = [], px = d * .816, py = d * .289, h = d * .72; for (let i = 0; i < n; i++) { a.push(['C', (i - (n - 1) / 2) * px, i % 2 ? py : -py, 0]); if (i) l.push([i - 1, i]); }
  for (let i = 0; i < n; i++) { const [, x, y] = a[i], s = i % 2 ? 1 : -1; for (const z of [1, -1]) { a.push(['H', x, y + s * h * .577, z * h * .816]); l.push([i, a.length - 1]); } if (i === 0 || i === n - 1) { a.push(['H', x + (i ? 1 : -1) * h * .816, y - s * h * .577, 0]); l.push([i, a.length - 1]); } } return { a, l };
}
