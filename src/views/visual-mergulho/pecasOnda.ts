import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import type { Vivo } from './vivo';
import { bola } from './pecasCelula';
import { criatura, encosta } from './pecasGenetica';
import type { NomeDoOrgao } from './orgaos';

const { PI, sin, cos, hypot, exp } = Math;
export const ONDA_A = '#ffe27a', ONDA_B = '#7ee8ff', ONDA_C = '#ff9ad0', ONDA_D = '#b4ff9a';
/** Pulso em sino, com o centro em `c`. */
export const sino = (x: number, c: number, l = .22) => exp(-(((x - c) / l) ** 2));

/** Corda viva: um tubo cuja linha é refeita a cada quadro pela função que `poe` recebe. */
export function corda(v: Vivo, x0: number, x1: number, o: Partial<OpcoesDoTecido> & { cor: string; r?: number; n?: number; z?: number }) {
  const { r = .034, n = 150, z = 0, ...t } = o, m = 8, P = new Float32Array((n + 1) * m * 3), N = new Float32Array(P.length), I: number[] = [], g = new THREE.BufferGeometry();
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; I.push(a, b, a + m, b, b + m, a + m); }
  const linha = (f: (x: number) => number, fz?: (x: number) => number) => { const e = (x1 - x0) / n; for (let i = 0; i <= n; i++) { const x = x0 + i * e, y = f(x), d = (f(x + e * .5) - f(x - e * .5)) / e, l = hypot(1, d), pz = z + (fz ? fz(x) : 0); for (let j = 0; j < m; j++) { const a = j / m * 2 * PI, k = (i * m + j) * 3, c = cos(a), s = sin(a), nx = -d / l * c, ny = c / l; P[k] = x + nx * r; P[k + 1] = y + ny * r; P[k + 2] = pz + s * r; N[k] = nx; N[k + 1] = ny; N[k + 2] = s; } } };
  linha(() => 0); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I); const M = v.malha(g, { luz: .7, contorno: .5, borda: '#ffffff', relevo: 0, ...t }, { ordem: 9 }); M.frustumCulled = false;
  return Object.assign((f: (x: number) => number, fz?: (x: number) => number) => { linha(f, fz); g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true; }, { M });
}
/** Bolinhas soltas, postas uma a uma. */
export function pontos(v: Vivo, n: number, cor: string, r: number, o: Partial<OpcoesDoTecido> = {}, det = 16) {
  const M = v.muitas(bola(r, det), { cor, luz: .9, contorno: .5, borda: '#ffffff', relevo: 0, ...o }, n, (_, q) => { q.scale.setScalar(1e-4); }, { ordem: 11 }), q = new THREE.Object3D(); M.frustumCulled = false;
  return Object.assign((i: number, p: THREE.Vector3, s = 1) => { q.position.copy(p); q.scale.setScalar(Math.max(1e-4, s)); q.updateMatrix(); M.setMatrixAt(i, q.matrix); M.instanceMatrix.needsUpdate = true; }, { M });
}
/** Superfície de água. `altura` é GLSL: `float altura(vec2 p)`, em coordenadas da própria peça. */
export function mar(v: Vivo, o: { w: number; d: number; em: readonly [number, number, number]; altura: string; amp: number; uniforms?: Record<string, THREE.IUniform>; cabeca?: string; cor?: string; nx?: number; nz?: number }) {
  return v.malha(new THREE.PlaneGeometry(o.w, o.d, o.nx ?? 190, o.nz ?? 120).rotateX(-PI / 2), { cor: o.cor ?? '#1f6fa8', contorno: .35, borda: '#d8f4ff', lustro: .9, relevo: .03, grao: 2, lado: THREE.DoubleSide, uniforms: o.uniforms, cabeca: o.cabeca, forma: `${o.altura} vec3 forma(vec3 p) { p.y += altura(p.xz); return p; }`, pinta: `cor = mix(cor * .7, vec3(.5, .82, .97), smoothstep(-${o.amp.toFixed(3)}, ${(o.amp * 1.25).toFixed(3)}, vP.y) * .42);` }, { em: [...o.em] });
}
/** Frentes de onda: anéis num plano. Cada uma é (x, y, raio, força), a partir do centro da peça. */
export function frentes(v: Vivo, w: number, h: number, em: readonly [number, number, number], cor: string, n: number, deita = false, fina = 900) {
  const F = Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, 0)); v.malha(new THREE.PlaneGeometry(w, h), { cor, luz: 1.1, opaco: .98, contorno: 0, relevo: 0, lustro: 0, lado: THREE.DoubleSide, uniforms: { anel: { value: F } }, cabeca: `uniform vec4 anel[${n}];`, pinta: `float soma = 0.; for (int k = 0; k < ${n}; k++) { float e = length(vP.xy - anel[k].xy) - anel[k].z; soma += anel[k].w * exp(-e * e * ${fina.toFixed(1)}); } vec2 bz = smoothstep(vec2(0.), vec2(.35), vec2(${(w / 2).toFixed(3)}, ${(h / 2).toFixed(3)}) - abs(vP.xy)); alfa = clamp(soma, 0., 1.) * bz.x * bz.y;` }, { em: [...em], gira: [deita ? -PI / 2 : 0, 0, 0], ordem: 8 }); return F;
}
/** Ar em bolinhas. `poe` recebe o quanto cada x se desloca para o lado: é assim que o som anda. */
export function ar(v: Vivo, x0: number, x1: number, y: number, h: number, fundo: number, n: number, cor = '#cfeaff', r = .024) {
  const M = v.muitas(bola(r, 8), { cor, luz: .5, contorno: .3, relevo: 0 }, n, () => {}, { ordem: 7 }), q = new THREE.Object3D(); M.frustumCulled = false; let s = 7; const sorte = () => (s = (s * 16807) % 2147483647) / 2147483647, B = Array.from({ length: n }, (_, i) => [x0 + (i + sorte()) / n * (x1 - x0), y + (sorte() - .5) * h, (sorte() - .5) * fundo]);
  return (d: (x: number) => number) => { for (let i = 0; i < n; i++) { const b = B[i]; q.position.set(b[0] + d(b[0]), b[1], b[2]); q.updateMatrix(); M.setMatrixAt(i, q.matrix); } M.instanceMatrix.needsUpdate = true; };
}
/** Objeto de verdade, apoiado em `y`. */
export function objeto(v: Vivo, nome: NomeDoOrgao, L: number, em: readonly [number, number, number], giro = 0, o: Partial<OpcoesDoTecido> = {}) {
  const G = v.grupoVazio({ em: [em[0], 0, em[2]], gira: [0, giro, 0] }); criatura(v, nome, L, { pai: G }, { contorno: .45, lustro: .9, relevo: .02, ...o }); const alto = encosta(G, em[1]); return Object.assign(G, { alto: typeof alto === 'number' ? alto : 0 });
}
