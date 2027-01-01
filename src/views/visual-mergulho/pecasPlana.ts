import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Vivo } from './vivo';
import { pontos } from './pecasOnda';

const { PI, abs, max, hypot, cos, sin, atan2 } = Math, CIMA = v3(0, 1, 0);
/** As quatro tintas da geometria: cada grandeza guarda a sua do começo ao fim do capítulo. */
export const TA = '#ffd98a', TB = '#7ee8ff', TC = '#ff9ad0', TD = '#9df5b0';
export type P2 = readonly [number, number];
const LUZ: Partial<OpcoesDoTecido> = { luz: .75, contorno: .4, borda: '#ffffff', relevo: 0 };

/** Varetas retas, postas uma a uma entre dois pontos. */
export function varetas(v: Vivo, n: number, cor: string, r = .024, o: Partial<OpcoesDoTecido> = {}) {
  const M = v.muitas(new THREE.CylinderGeometry(r, r, 1, 14), { cor, ...LUZ, ...o }, n, (_, q) => { q.scale.setScalar(1e-4); }, { ordem: 9 }), q = new THREE.Object3D(), d = v3(); M.frustumCulled = false;
  return Object.assign((i: number, a: THREE.Vector3, b: THREE.Vector3, k = 1) => { d.copy(b).sub(a); const L = d.length(); q.position.copy(a).addScaledVector(d, .5); if (L > 1e-5) q.quaternion.setFromUnitVectors(CIMA, d.divideScalar(L)); q.scale.set(k, max(1e-4, L * (k > 0 ? 1 : 0)), k); if (k <= 0) q.scale.setScalar(1e-4); q.updateMatrix(); M.setMatrixAt(i, q.matrix); M.instanceMatrix.needsUpdate = true; }, { M });
}
/** Chapa translúcida de `n` lados. Os vértices chegam a cada quadro, então ela se deforma sem ser refeita. */
export function poligono(v: Vivo, n: number, cor: string, o: { esp?: number; opaco?: number; fio?: number; z?: number; borda?: string } = {}) {
  const { esp = .09, opaco = .5, fio = .022, z = 0, borda = '#ffffff' } = o, V = 6 * n, P = new Float32Array(V * 3), N = new Float32Array(V * 3), I = new Uint16Array((n - 2) * 6 + n * 6), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
  const M = v.malha(g, { cor, opaco, denso: true, luz: .25, contorno: .5, borda: '#ffffff', lustro: .8, relevo: 0, lado: THREE.FrontSide }, { ordem: 6 }), A = fio ? varetas(v, n, borda, fio) : null, B = fio ? pontos(v, n, borda, fio * 1.15) : null; M.frustumCulled = false;
  const poe = (L: readonly P2[], visivel = true) => {
    M.visible = visivel; let s = 0; for (let i = 0; i < n; i++) { const a = L[i], b = L[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } const Q = s < 0 ? [...L].reverse() : L;
    const pos = (k: number, x: number, y: number, w: number, a: number, b: number, c: number) => { P.set([x, y, w], k * 3); N.set([a, b, c], k * 3); };
    for (let i = 0; i < n; i++) { const a = Q[i], b = Q[(i + 1) % n], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, k = 2 * n + 4 * i; pos(i, a[0], a[1], z + esp / 2, 0, 0, 1); pos(n + i, a[0], a[1], z - esp / 2, 0, 0, -1); pos(k, a[0], a[1], z + esp / 2, nx, ny, 0); pos(k + 1, b[0], b[1], z + esp / 2, nx, ny, 0); pos(k + 2, a[0], a[1], z - esp / 2, nx, ny, 0); pos(k + 3, b[0], b[1], z - esp / 2, nx, ny, 0); I.set([k, k + 2, k + 1, k + 1, k + 2, k + 3], (n - 2) * 6 + i * 6); }
    const T = THREE.ShapeUtils.triangulateShape(Q.map(p => new THREE.Vector2(p[0], p[1])), []); for (let i = 0; i < n - 2; i++) { const t = T[i] ?? [0, 0, 0], [a, b, c] = t, w = (Q[b][0] - Q[a][0]) * (Q[c][1] - Q[a][1]) - (Q[c][0] - Q[a][0]) * (Q[b][1] - Q[a][1]), [x, y] = w < 0 ? [c, b] : [b, c]; I.set([a, x, y, n + a, n + y, n + x], i * 6); }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.index!.needsUpdate = true;
    if (A && B) for (let i = 0; i < n; i++) { const a = L[i], b = L[(i + 1) % n], f = z + esp / 2; A(i, v3(a[0], a[1], f), v3(b[0], b[1], f), visivel ? 1 : 0); B(i, v3(a[0], a[1], f), visivel ? 1 : 0); }
  };
  return Object.assign(poe, { M });
}
/** Abertura de um ângulo, do rumo `a0` ao `a1` (radianos). Com `reto`, vira o quadradinho dos 90°. */
export function setor(v: Vivo, cor: string, o: { opaco?: number; z?: number; n?: number } = {}) {
  const { opaco = .72, z = .09, n = 56 } = o, P = new Float32Array((n + 2) * 3), I: number[] = [], g = new THREE.BufferGeometry(); for (let i = 0; i < n; i++) I.push(0, i + 1, i + 2);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((n + 2) * 3).map((_, i) => i % 3 === 2 ? 1 : 0), 3)); g.setIndex(I);
  const M = v.malha(g, { cor, opaco, denso: true, luz: .6, contorno: 0, relevo: 0, lustro: .2, lado: THREE.DoubleSide, pinta: 'float beiral = smoothstep(.9, .94, max(length(vP.xy), 0.)); cor = mix(cor, vec3(1.), .55 * beiral); alfa = mix(alfa, 1., beiral);' }, { ordem: 8 }); M.frustumCulled = false;
  return Object.assign((c: P2, r: number, a0: number, a1: number, reto = false) => { M.visible = abs(a1 - a0) > .004 && r > .01; M.position.set(c[0], c[1], z); M.scale.setScalar(max(1e-4, r)); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, w = reto ? .74 / max(abs(cos(a - a0)), abs(sin(a - a0))) : 1; P.set([cos(a) * w, sin(a) * w, 0], (i + 1) * 3); } g.attributes.position.needsUpdate = true; }, { M });
}
/** Círculo desenhado: miolo de vidro e contorno aceso. */
export function circulo(v: Vivo, cor: string, R: number, em: P2, o: { opaco?: number; fio?: number; z?: number } = {}) {
  const { opaco = .16, fio = .022, z = 0 } = o, G = v.grupoVazio({ em: [em[0], em[1], z] }); if (opaco) v.malha(new THREE.CircleGeometry(R, 90), { cor, opaco, denso: true, luz: .3, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { pai: G, em: [0, 0, -.03], ordem: 5 }); v.malha(new THREE.TorusGeometry(R, fio, 14, 160), { cor, ...LUZ }, { pai: G, ordem: 9 }); return G;
}
export const gira = (p: P2, c: P2, a: number): P2 => { const x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * cos(a) - y * sin(a), c[1] + x * sin(a) + y * cos(a)]; };
export const polar = (c: P2, r: number, a: number): P2 => [c[0] + r * cos(a), c[1] + r * sin(a)];
export const regular = (c: P2, r: number, n: number, a0 = PI / 2): P2[] => Array.from({ length: n }, (_, i) => polar(c, r, a0 + i * 2 * PI / n));
export const meio = (a: P2, b: P2, k = .5): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
export const rumo = (a: P2, b: P2) => atan2(b[1] - a[1], b[0] - a[0]);
export const no3 = (p: P2, z = .05) => v3(p[0], p[1], z);
/** Abertura interna do polígono em `i`, com o menor giro entre os dois lados. */
export function canto(S: ReturnType<typeof setor>, L: readonly P2[], i: number, r: number, reto = false) { const n = L.length, a = rumo(L[i], L[(i + 1) % n]); let d = rumo(L[i], L[(i + n - 1) % n]) - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; S(L[i], r, a, a + d, reto); return abs(d); }
