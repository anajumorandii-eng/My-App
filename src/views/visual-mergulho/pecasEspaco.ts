import * as THREE from 'three';
import { v3, type Vivo } from './vivo';
import { pontos } from './pecasOnda';
import { varetas, type P2 } from './pecasPlana';

const { PI, cos, sin, round, max } = Math;
type V3 = THREE.Vector3;
export type P3 = readonly [number, number, number];
export const em3 = (p: P3) => v3(p[0], p[1], p[2]);
/** Entre dois pontos do espaço. */
export const entre3 = (a: V3, b: V3, k = .5) => a.clone().lerp(b, k);

/** Mesa de exposição: um pouco tombada para a câmera, para o sólido mostrar o topo. `g` gira em torno do próprio eixo. */
export function palco(v: Vivo, em: P3, tomba = .34) {
  const G = v.grupoVazio({ em, gira: [tomba, 0, 0] }), g = v.grupoVazio({ pai: G });
  return { G, g, /** Ponto do sólido nas coordenadas da cena, para rótulos e números. */ fora: (p: V3) => { g.updateWorldMatrix(true, false); return g.localToWorld(p.clone()); }, leva: <T extends { M: THREE.Object3D }>(x: T) => { g.add(x.M); return x; } };
}
export interface OpcoesDoSolido { opaco?: number; fio?: number; borda?: string; pai?: THREE.Object3D; luz?: number }
/** Vidro em duas passadas: o lado de dentro primeiro e mais fraco, para as faces de trás aparecerem sem brigar com as da frente. */
function vidros(v: Vivo, g: THREE.BufferGeometry, cor: string, opaco: number, luz: number, pai?: THREE.Object3D) {
  const o = { cor, luz, contorno: .45, borda: '#ffffff', lustro: .8, relevo: 0, denso: true }, D = v.malha(g, { ...o, opaco: opaco * .6, lado: THREE.BackSide, denso: false }, { pai, ordem: 4 }), F = v.malha(g, { ...o, opaco, lado: THREE.FrontSide }, { pai, ordem: 6 }); D.frustumCulled = F.frustumCulled = false; return [D, F] as const;
}
/** Sólido de faces planas. Os vértices chegam a cada quadro, então ele cresce, tomba e se abre sem ser refeito. */
export function solido(v: Vivo, faces: readonly (readonly number[])[], cor: string, o: OpcoesDoSolido = {}) {
  const { opaco = .42, fio = .02, borda = '#ffffff', pai, luz = .25 } = o, T = faces.reduce((s, f) => s + f.length - 2, 0), P = new Float32Array(T * 9), N = new Float32Array(T * 9), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  const A = new Map<string, readonly [number, number]>(); let V = 0; for (const f of faces) f.forEach((a, i) => { const b = f[(i + 1) % f.length]; V = max(V, a + 1); A.set(a < b ? `${a}-${b}` : `${b}-${a}`, [a, b]); }); const L = [...A.values()];
  const M = vidros(v, g, cor, opaco, luz, pai), E = fio ? varetas(v, L.length, borda, fio) : null, B = fio ? pontos(v, V, borda, fio * 1.1) : null; if (pai) { if (E) pai.add(E.M); if (B) pai.add(B.M); }
  const c = v3(), n = v3(), m = v3(), x = v3();
  return Object.assign((Q: readonly V3[], visivel = true) => {
    for (const k of M) k.visible = visivel; c.set(0, 0, 0); Q.forEach(q => c.add(q)); c.divideScalar(Q.length); let k = 0;
    for (const f of faces) {
      n.set(0, 0, 0); m.set(0, 0, 0); f.forEach((a, i) => { n.add(x.copy(Q[a]).cross(Q[f[(i + 1) % f.length]])); m.add(Q[a]); }); n.normalize(); const vira = n.dot(m.divideScalar(f.length).sub(c)) < -1e-5; if (vira) n.negate();
      for (let i = 1; i < f.length - 1; i++) for (const a of vira ? [f[0], f[i + 1], f[i]] : [f[0], f[i], f[i + 1]]) { P.set([Q[a].x, Q[a].y, Q[a].z], k); N.set([n.x, n.y, n.z], k); k += 3; }
    }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; if (E && B) { L.forEach(([a, b], i) => E(i, Q[a], Q[b], visivel ? 1 : 0)); Q.slice(0, V).forEach((q, i) => B(i, q, visivel ? 1 : 0)); }
  }, { M: M[1], arestas: L });
}
/** Faces de um prisma de `n` lados: vértices 0..n-1 embaixo, n..2n-1 em cima. */
export const facesDoPrisma = (n: number) => { const i = Array.from({ length: n }, (_, k) => k); return [i, i.map(k => k + n), ...i.map(k => [k, (k + 1) % n, (k + 1) % n + n, k + n])]; };
/** Faces de uma pirâmide de `n` lados: a ponta é o vértice n. */
export const facesDaPiramide = (n: number) => { const i = Array.from({ length: n }, (_, k) => k); return [i, ...i.map(k => [k, (k + 1) % n, n])]; };
/** Polígono regular deitado, na altura `y`. */
export const deitado = (n: number, r: number, y: number, a0 = PI / 2): V3[] => Array.from({ length: n }, (_, i) => v3(r * cos(a0 + i * 2 * PI / n), y, r * sin(a0 + i * 2 * PI / n)));
/** Caixa com a origem no centro da base. */
export const caixa = (a: number, h: number, b: number, c: P3 = [0, 0, 0]): V3[] => [0, h].flatMap(y => [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([i, j]) => v3(c[0] + i * a / 2, c[1] + y, c[2] + j * b / 2)));
/** Sólido de revolução, aberto de 0 a 1 volta. O perfil vai de baixo para cima, em (raio, altura). */
export function torno(v: Vivo, perfil: readonly P2[], cor: string, o: { opaco?: number; luz?: number; pai?: THREE.Object3D; n?: number } = {}) {
  const { opaco = .42, luz = .25, pai, n = 120 } = o, g = new THREE.LatheGeometry(perfil.map(p => new THREE.Vector2(p[0], p[1])), n), M = vidros(v, g, cor, opaco, luz, pai), t = (perfil.length - 1) * 6;
  return Object.assign((k: number) => g.setDrawRange(0, round(n * k) * t), { M });
}
/** Folha que se curva: `f(u, w)` dá o lugar de cada ponto, com u e w de 0 a 1. */
export function folha(v: Vivo, nx: number, ny: number, cor: string, o: { opaco?: number; luz?: number; pai?: THREE.Object3D } = {}) {
  const g = new THREE.PlaneGeometry(1, 1, nx, ny), P = g.attributes.position as THREE.BufferAttribute, M = vidros(v, g, cor, o.opaco ?? .5, o.luz ?? .25, o.pai);
  return Object.assign((f: (u: number, w: number) => P3) => { for (let j = 0, i = 0; j <= ny; j++) for (let k = 0; k <= nx; k++, i++) P.setXYZ(i, ...(f(k / nx, 1 - j / ny) as [number, number, number])); P.needsUpdate = true; g.computeVertexNormals(); }, { M });
}
/** Aro fino, para a borda de bases redondas. */
export const aro = (v: Vivo, r: number, cor: string, pai: THREE.Object3D, em: P3 = [0, 0, 0], fio = .018) => v.malha(new THREE.TorusGeometry(r, fio, 12, 140).rotateX(PI / 2), { cor, luz: .75, contorno: .4, borda: '#ffffff', relevo: 0 }, { pai, em });
