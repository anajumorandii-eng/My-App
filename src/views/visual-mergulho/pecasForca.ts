import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { corpo } from './pecasMecanica';

const { sin, cos, PI } = Math, CIMA = v3(0, 1, 0);
/** Uma cor por força, igual em todos os capítulos. A resultante segue amarela, como na Cinemática. */
export const PESO = '#ff6a6a', NORMAL = '#8df0a0', TRACAO = '#c9a6ff', ATRITO = '#ff9edb';
export const CORDA: OpcoesDoTecido = { cor: '#e0d2b4', luz: .12, contorno: .4, borda: '#fff6e0', relevo: .15, grao: 14 };
export const ACO: OpcoesDoTecido = { cor: '#aab4c2', contorno: .4, borda: '#ffffff', lustro: 1.5, relevo: .03, grao: 5 };
export const ACO_BOLA: OpcoesDoTecido = { cor: '#aab4c2', contorno: .7, borda: '#ffffff', lustro: 1.6, relevo: 0 };
/** O caixote mede 1 de largura por isto de altura. */
export const ALTO = .656;
/** Caixote de madeira com `w` de largura, apoiado na origem do grupo. */
export const caixote = (v: Vivo, w: number, em: readonly [number, number, number] = [0, 0, 0], o: Partial<OpcoesDoTecido> = {}) => corpo(v, 'caixa', w / .7256, em, o);
const TABUA = 'float g = fract(vP.x * .35 + floor(vP.z * 3.) * .37); cor *= .84 + .2 * sin(vP.z * 60. + sin(vP.x * 3.) * 2.) * .35 + .16 * step(.02, fract(vP.z * 2.6)); cor *= .92 + .12 * g;';
export const MADEIRA: OpcoesDoTecido = { cor: '#a8794a', mancha: '#7a5230', manchas: .5, relevo: .1, grao: 5, contorno: .25, borda: '#ffe8c8', lustro: .25, pinta: TABUA };
/** Tábua que gira pela ponta esquerda: a origem do grupo fica no canto de cima dela. */
export function tabua(v: Vivo, L: number, larg = 1.1, esp = .1, o: Partial<OpcoesDoTecido> = {}) { const G = v.grupoVazio(); v.malha(new THREE.BoxGeometry(L, esp, larg, 30, 1, 8).translate(L / 2, -esp / 2, 0), { ...MADEIRA, ...o }, { pai: G }); return G; }
/** Rampa em cunha. `em(s, h)` dá o ponto a `s` da base, subindo a ladeira, e a `h` acima dela. */
export function rampa(v: Vivo, ang: number, L: number, x: number, y: number, larg = 1.3, o: Partial<OpcoesDoTecido> = {}) {
  const w = ang * PI / 180, f = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(L * cos(w), 0), new THREE.Vector2(L * cos(w), L * sin(w))]), u = v3(cos(w), sin(w), 0), n = v3(-sin(w), cos(w), 0), O = v3(x, y, 0);
  v.malha(new THREE.ExtrudeGeometry(f, { depth: larg, bevelEnabled: false, steps: 6, curveSegments: 1 }).translate(0, 0, -larg / 2), { cor: '#8c97a6', mancha: '#6a7484', manchas: .6, relevo: .1, grao: 4, contorno: .25, borda: '#ffffff', lustro: .3, ...o }, { em: [x, y, 0] }); return { w, u, n, em: (s: number, h = 0, z = 0) => O.clone().addScaledVector(u, s).addScaledVector(n, h).setZ(z) };
}
/** Roldana de aço com o canal da corda; girar o grupo em z faz os raios andarem. */
export function roldana(v: Vivo, R: number, em: readonly [number, number, number]) {
  const G = v.grupoVazio({ em: [...em] }); v.malha(new THREE.LatheGeometry([[R * .16, -.09], [R * .9, -.09], [R * 1.12, -.11], [R * 1.12, -.075], [R, -.03], [R, .03], [R * 1.12, .075], [R * 1.12, .11], [R * .9, .09], [R * .16, .09]].map(([a, b]) => new THREE.Vector2(a, b)), 90).rotateX(PI / 2), { ...ACO, lado: THREE.DoubleSide }, { pai: G });
  v.muitas(new THREE.CylinderGeometry(R * .2, R * .2, .19, 30).rotateX(PI / 2), { ...ACO, cor: '#3a4450', lustro: .3 }, 5, (i, o) => o.position.set(cos(i * PI * .4) * R * .55, sin(i * PI * .4) * R * .55, 0), { pai: G }); v.malha(bola(R * .16, 24), { ...ACO, cor: '#ffd24a' }, { em: [em[0], em[1], em[2] + .06] }); return G;
}
/** Mola: a mesma espiral esticada entre dois pontos. */
export function mola(v: Vivo, R: number, voltas = 11, r = .022, o: Partial<OpcoesDoTecido> = {}) {
  class E extends THREE.Curve<THREE.Vector3> { constructor() { super(); } getPoint(t: number) { const w = t * voltas * PI * 2, k = Math.min(1, t * 14, (1 - t) * 14); return v3(cos(w) * R * k, t, sin(w) * R * k); } }
  const m = v.malha(new THREE.TubeGeometry(new E(), voltas * 34, r, 8), { ...ACO, lustro: 1.2, ...o }), e = v3(); return (a: THREE.Vector3, b: THREE.Vector3) => { e.copy(b).sub(a); const L = e.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(CIMA, e.divideScalar(L)); m.scale.set(1, L, 1); };
}
