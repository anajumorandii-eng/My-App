import * as THREE from 'three';
import { mistura, v3, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';

export const LENHO: OpcoesDoTecido = { cor: '#e8c48a', mancha: '#a87a48', manchas: .25, relevo: 0, grao: 1.2, contorno: .8, borda: '#fff0cc', lustro: .3, luz: .16 };

/** Ramos de uma árvore de parentesco. Refeitos a cada quadro, porque girar um nó muda o desenho e não o parentesco. */
export function ramos(v: Vivo, n: number, o: OpcoesDoTecido = LENHO, passos = 44) {
  const m = v.muitas(new THREE.CylinderGeometry(1, 1, 1, 16, 1), o, n * passos, () => {}), q = new THREE.Object3D(), CIMA = v3(0, 1, 0), a = v3(), b = v3(), d = v3(); m.frustumCulled = false;
  const curva = (p: THREE.Vector3, f: THREE.Vector3, u: number, s: THREE.Vector3) => { const k = Math.min(1, u * 1.9), e = k * k * (3 - 2 * k); return s.set(mistura(p.x, f.x, u), mistura(p.y, f.y, e), mistura(p.z, f.z, u) + .05 * Math.sin(u * 9 + p.y)); };
  return (par: (i: number) => readonly [THREE.Vector3, THREE.Vector3, number, number]) => { for (let i = 0; i < n; i++) { const [p, f, r0, r1] = par(i); for (let j = 0; j < passos; j++) { const u = j / passos; curva(p, f, u, a); curva(p, f, (j + 1) / passos, b); d.subVectors(b, a); const l = d.length(), r = mistura(r0, r1, u); q.position.copy(a).add(b).multiplyScalar(.5); q.quaternion.setFromUnitVectors(CIMA, d.normalize()); q.scale.set(r, l * 1.3, r); q.updateMatrix(); m.setMatrixAt(i * passos + j, q.matrix); } } m.instanceMatrix.needsUpdate = true; };
}

/** Nó da árvore: folha tem altura própria; o ancestral fica sempre no meio dos filhos. */
export type No = { x: number; z?: number; filhos?: readonly number[] };
export function alturas(nos: readonly No[], folha: (i: number) => number) { const y: number[] = []; const de = (i: number): number => y[i] ??= nos[i].filhos ? nos[i].filhos!.reduce((s, f) => s + de(f), 0) / nos[i].filhos!.length : folha(i); nos.forEach((_, i) => de(i)); return y; }
