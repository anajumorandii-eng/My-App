import * as THREE from 'three';
import { mistura, v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { cardume } from './pecasEcologia';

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

/** Pólipo translúcido: saco com uma boca só, cercada de tentáculos que ondulam. `h` é a altura do corpo. */
export function polipo(v: Vivo, h: number, p: Peca, o: Partial<OpcoesDoTecido> & { cor: string }, n = 16) {
  const g = v.grupoVazio(p), r = h * .24, perfil = [[.0, .02], [.9, .02], [1.15, .04], [.92, .14], [.8, .4], [.86, .7], [1, .92], [.86, 1], [.4, 1.03], [.2, .96], [.2, .8], [.55, .6], [.58, .3], [.3, .16], [0, .14]].map(([x, y]) => new THREE.Vector2(x * r, y * h));
  const T: OpcoesDoTecido = { mancha: '#fff0d8', manchas: .25, opaco: .34, relevo: .08, grao: 4, contorno: 1.2, borda: '#fff6e4', afina: 1.8, lustro: .7, ...o };
  v.casca(new THREE.LatheGeometry(new THREE.SplineCurve(perfil).getPoints(80), 48), { ...T, forma: `vec3 forma(vec3 p) { float k = p.y / ${h.toFixed(3)}; return p + vec3(.05 * sin(tempo * .8) * k * k * ${h.toFixed(3)}, 0., 0.); }` }, { pai: g });
  const c = h * .72, t = new THREE.CylinderGeometry(.012 * h, .036 * h, c, 9, 22); t.translate(0, c / 2, 0); const Y = v3(0, 1, 0);
  v.muitas(t, { ...T, opaco: .8, mundo: `vec3 mundo(vec3 w, vec3 q) { vec3 d = w - q; float k = length(d) / ${c.toFixed(3)}; return w + vec3(.16 * sin(tempo * .9 + q.x * 3. + k * 2.), -.34 * k, .14 * cos(tempo * .8 + q.z * 4. + k * 2.)) * k * ${c.toFixed(3)}; }` }, n, (i, q) => { const a = i / n * Math.PI * 2; q.position.set(Math.cos(a) * r * .86, h * .98, Math.sin(a) * r * .86); q.quaternion.setFromUnitVectors(Y, v3(Math.cos(a) * .85, .8 + (i % 2) * .5, Math.sin(a) * .85).normalize()); }, { pai: g });
  return g;
}

/** Cardume que dá voltas largas em torno de um centro, cada peixe na sua altura e no seu ritmo. */
export function ronda(v: Vivo, D: number, n: number, centro: THREE.Vector3, raio: number, o: Partial<OpcoesDoTecido> = {}) {
  const S = Array.from({ length: n }, (_, i) => ({ a: i / n * 1.9 + v.entre(-.12, .12), r: v.entre(.75, 1.2), y: v.entre(-.7, .7), k: v.entre(.85, 1.1) }));
  return cardume(v, D, n, (i, t, q) => { const s = S[i], w = t * .16 + s.a, rx = raio * s.r, rz = raio * .45 * s.r; q.position.set(centro.x + Math.cos(w) * rx, centro.y + s.y + .12 * Math.sin(t * .7 + i), centro.z + Math.sin(w) * rz); q.rotation.y = Math.atan2(-Math.sin(w) * rx, Math.cos(w) * rz); q.scale.setScalar(s.k); }, o);
}
