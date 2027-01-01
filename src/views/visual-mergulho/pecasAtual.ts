import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Vivo } from './vivo';
import { colunas } from './pecasFuncao';
import { criatura, vista } from './pecasGenetica';
import { TA, TB } from './pecasPlana';

const { max, min, hypot } = Math, CIMA = v3(0, 1, 0);
/** O enquadramento das cenas de Atualidades: o assunto fica à direita do texto. */
export const frente = vista(15, 12, 10.2, [5.5, -1.1, 0]);
type Perfil = (x: number) => number;

/** Fatia de terreno, água ou lama. O topo e o fundo chegam como funções de x a cada quadro, e a fatia se deforma sem ser refeita. */
export function camada(v: Vivo, [x0, x1]: readonly [number, number], [fundo, face]: readonly [number, number], cor: string, o: Partial<OpcoesDoTecido> = {}, n = 72) {
  const V = 4 * (n + 1) + 8, P = new Float32Array(V * 3), N = new Float32Array(V * 3), I: number[] = [], g = new THREE.BufferGeometry(), b = 4 * (n + 1);
  for (let i = 0; i < n; i++) { const a = 4 * i, c = a + 4; I.push(a + 1, c + 1, a, a, c + 1, c, a + 2, c + 2, a + 3, a + 3, c + 2, c + 3); } I.push(b, b + 1, b + 2, b + 2, b + 1, b + 3, b + 4, b + 6, b + 5, b + 5, b + 6, b + 7);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I);
  const M = v.malha(g, { cor, relevo: .35, grao: 1.2, contorno: .12, lustro: .12, lado: THREE.DoubleSide, ...o }); M.frustumCulled = false;
  const poe = (k: number, x: number, y: number, z: number, a: number, c: number, d: number) => { P.set([x, y, z], k * 3); N.set([a, c, d], k * 3); };
  return Object.assign((topo: Perfil, base: Perfil) => {
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, t = topo(x), f = min(t, base(x)), e = .02, d = (topo(x + e) - topo(x - e)) / (2 * e), l = hypot(d, 1), k = 4 * i; poe(k, x, t, face, 0, 0, 1); poe(k + 1, x, f, face, 0, 0, 1); poe(k + 2, x, t, face, -d / l, 1 / l, 0); poe(k + 3, x, t, fundo, -d / l, 1 / l, 0); }
    [[x0, -1, b], [x1, 1, b + 4]].forEach(([x, s, k]) => { const t = topo(x), f = min(t, base(x)); poe(k, x, t, fundo, s, 0, 0); poe(k + 1, x, f, fundo, s, 0, 0); poe(k + 2, x, t, face, s, 0, 0); poe(k + 3, x, f, face, s, 0, 0); });
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }, { M });
}
/** Setas que andam por um caminho: vento, água, recado. `forca` diz quantas aparecem e de que tamanho. */
export function sopro(v: Vivo, n: number, cor: string, L = .34, r = .055) {
  const m = v.muitas(new THREE.ConeGeometry(r, L, 12), { cor, luz: .8, relevo: 0, contorno: .5, borda: '#ffffff' }, n, (_, o) => { o.scale.setScalar(1e-4); }), q = new THREE.Object3D(), d = v3(); m.frustumCulled = false;
  return (t: number, rota: (i: number, u: number) => THREE.Vector3, ritmo = .1, forca = 1) => { for (let i = 0; i < n; i++) { const u = ((i * .618 + t * ritmo) % 1 + 1) % 1; q.position.copy(rota(i, u)); d.copy(rota(i, u + .01)).sub(q.position); if (d.lengthSq() > 1e-12) q.quaternion.setFromUnitVectors(CIMA, d.normalize()); q.scale.setScalar(max(1e-4, (i / n < forca ? 1 : 0) * min(1, u * 9, (1 - u) * 9))); q.updateMatrix(); m.setMatrixAt(i, q.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Escada de etapas: só o degrau da vez fica aceso. */
export function degraus(v: Vivo, n: number, x0: number, y: number, w: number, h: number) {
  const C = colunas(v, n, TB, w * .95), D = colunas(v, 1, TA, w * .96); return (q: number) => { for (let i = 0; i < n; i++) C(i, x0 + i * w, y, i === q ? 0 : (i + 1) * h); D(0, x0 + q * w, y, (q + 1) * h); };
}
/** Celular com a tela acesa: o modelo é liso, e de frente parecia uma placa branca. */
export function celularAceso(v: Vivo, L: number, em: readonly [number, number, number], giro = 0) {
  const g = v.grupoVazio({ em: [...em], gira: [0, giro, 0] }), w = L * .4, h = L * .8, z = L * .05, peca = (x: number, y: number, a: number, b: number, cor: string, luz = .9, d = .004) => v.malha(new THREE.BoxGeometry(a * w, b * h, .006), { cor, luz, relevo: 0, contorno: 0 }, { pai: g, em: [x * w, y * h, z + d] });
  criatura(v, 'celular', L, { pai: g }, { cor: '#2a3040', pintado: false, relevo: 0, contorno: .6, borda: '#a8c4ff', lustro: 1.2 }); peca(0, 0, .96, .96, '#16324a', .5, 0); peca(0, .16, .86, .46, '#2f6a58', .6); peca(-.12, .16, .07, .44, '#d8e8dc'); peca(.05, .1, .8, .03, '#d8e8dc'); peca(.2, .24, .13, .065, TA, 1.2, .008); peca(0, -.2, .86, .13, '#f4f8ff', .7); peca(0, -.37, .86, .09, TB); return g;
}
