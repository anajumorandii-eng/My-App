import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { escritos } from './pecasMedida';

const { sin, cos, PI, max, abs } = Math;
/** Uma cor por forma de energia, igual em todos os capítulos. */
export const CINETICA = '#5ad0ff', POTENCIAL = '#c9a6ff', ELASTICA = '#8df0a0', CALOR = '#ff8a5a', LUZ_E = '#ffe27a';
type Trio = readonly [number, number, number];
/** Colunas de energia dentro de tubos de vidro. `poe(i, k)` enche a coluna `i` até a fração `k`; negativo desce abaixo da base. */
export function colunas(v: Vivo, cores: readonly string[], em: Trio, H: number, passo = .58, w = .36, o: { nomes?: readonly string[]; vidro?: boolean; letra?: number } = {}) {
  const X = cores.map((_, i) => em[0] + i * passo), K = cores.map(() => 0), B = cores.map((cor, i) => v.malha(new THREE.BoxGeometry(w * .84, 1, w * .7).translate(0, .5, 0), { cor, luz: .45, contorno: .5, borda: '#ffffff', relevo: 0, lustro: .5 }, { em: [X[i], em[1], em[2]] }));
  if (o.vidro !== false) v.muitas(new THREE.BoxGeometry(w, H, w * .85), { cor: '#ffffff', opaco: .09, contorno: .9, borda: '#ffffff', relevo: 0, lustro: .5 }, cores.length, (i, q) => q.position.set(X[i], em[1] + H / 2, em[2]), { ordem: 6 });
  if (o.nomes) { const e = escritos(v, o.nomes, o.letra ?? .2, '#ffffff', {}, 5); o.nomes.forEach((_, i) => e(i, v3(X[i], em[1] - .2, em[2] + .1), 1)); }
  return { poe: (i: number, k: number) => { K[i] = k; const s = abs(k) * H; B[i].visible = s > .004; B[i].scale.y = (k < 0 ? -1 : 1) * max(.004, s); }, topo: (i: number, folga = .04) => v3(X[i], em[1] + max(0, K[i]) * H + folga, em[2] + w * .4) };
}
/** Pista larga que segue uma linha de alturas; `em(x, h)` devolve o ponto a `h` da pista e a inclinação dela. */
export function pista(v: Vivo, f: (x: number) => number, x0: number, x1: number, larg: number, o: Partial<OpcoesDoTecido> = {}, base?: number) {
  const n = 160, P: number[] = [], I: number[] = [], add = (x: number, y: number, z: number) => P.push(x, y, z) / 3 - 1; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x), b = base ?? y - .09; add(x, y, -larg / 2); add(x, y, larg / 2); add(x, y, larg / 2); add(x, b, larg / 2); }
  for (let i = 0; i < n; i++) { const a = i * 4, b = a + 4; I.push(a, a + 1, b, b, a + 1, b + 1, a + 2, a + 3, b + 2, b + 2, a + 3, b + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
  v.malha(g, { cor: '#8a94a8', mancha: '#6a7488', manchas: .5, relevo: .08, grao: 5, contorno: .25, borda: '#ffffff', lustro: .5, lado: THREE.DoubleSide, ...o });
  const incl = (x: number) => Math.atan2(f(x + .01) - f(x - .01), .02); return { f, incl, em: (x: number, h = 0, z = 0) => { const a = incl(x); return v3(x - sin(a) * h, f(x) + cos(a) * h, z); } };
}
/**
 * Resolve o vaivém numa pista sem empurrão: a rapidez em cada ponto sai da
 * altura que falta, e o tempo sai da rapidez. `perda` tira energia por metro.
 */
export function deslize(f: (x: number) => number, x0: number, g: number, T: number, perda = 0, v0 = 0) {
  const dt = .004, X: number[] = [x0], V: number[] = [v0]; let x = x0, u = v0; for (let t = 0; t < T; t += dt) { const a = Math.atan2(f(x + .005) - f(x - .005), .01), at = perda * cos(a) * g; let ac = -g * sin(a); if (abs(u) > 1e-3) ac -= Math.sign(u) * at; else if (abs(ac) <= at) ac = 0; const w = u + ac * dt; u = perda && u * w < 0 ? 0 : w; x += u * cos(a) * dt; X.push(x); V.push(u); }
  return (t: number) => { const i = Math.min(X.length - 1, Math.max(0, Math.round(t / dt))); return { x: X[i], v: V[i] }; };
}
/** Bloco de água com a face de cima brilhando. */
export const AGUA_FUNDA: OpcoesDoTecido = { cor: '#3a9ad8', opaco: .36, contorno: .7, borda: '#e0f6ff', lustro: 1.5, relevo: 0 };
export function agua(v: Vivo, w: number, h: number, d: number, em: Trio, o: Partial<OpcoesDoTecido> = {}) { const m = v.malha(new THREE.BoxGeometry(w, h, d, 24, 1, 10).translate(0, h / 2, 0), { ...AGUA_FUNDA, ...o }, { em: [...em], ordem: 7 }); v.malha(new THREE.PlaneGeometry(w, d, 60, 20).rotateX(-PI / 2), { cor: '#a8e4ff', opaco: .4, relevo: .12, grao: 3, contorno: .3, lustro: 1.8 }, { em: [em[0], em[1] + h + .002, em[2]], ordem: 8 }); return m; }
/** Vidro reto com a boca aberta. */
export function tanque(v: Vivo, w: number, h: number, d: number, em: Trio) { const g = new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0); v.malha(g, { cor: '#e8f6ff', opaco: .08, contorno: 1.4, borda: '#ffffff', lustro: 1.8, relevo: 0 }, { em: [...em], ordem: 9 }); const f = v.fibras(12, { cor: '#dff2ff', luz: .3, contorno: 0, relevo: 0 }, .014, 6), P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [em[0] + a * w / 2, em[2] + b * d / 2]); P.forEach(([x, z], i) => { const [X, Z] = P[(i + 1) % 4]; f.por(i, v3(x, em[1], z), v3(X, em[1], Z), 0); f.por(i + 4, v3(x, em[1] + h, z), v3(X, em[1] + h, Z), 0); f.por(i + 8, v3(x, em[1], z), v3(x, em[1] + h, z), 0); }); f.pronto(); }
/** Grãos de energia correndo por um caminho; `cor` diz qual forma ela tem ali. */
export function corrente(v: Vivo, n: number, cor: string, rota: (u: number) => THREE.Vector3, r = .05, espalha = .06) {
  const m = v.muitas(bola(r, 12), { cor, luz: .8, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}), D = Array.from({ length: n }, () => [v.entre(0, 1), v.entre(-1, 1), v.entre(-1, 1), v.entre(.7, 1.3)]), x = new THREE.Object3D();
  return (t: number, k = 1) => { D.forEach((d, i) => { const u = ((d[0] + t) % 1 + 1) % 1; x.position.copy(rota(u)).add(v3(0, d[1] * espalha, d[2] * espalha)); x.scale.setScalar(max(.0001, d[3] * Math.min(1, u * 9, (1 - u) * 9) * (i / n < k ? 1 : 0))); x.updateMatrix(); m.setMatrixAt(i, x.matrix); }); m.instanceMatrix.needsUpdate = true; };
}
/** Núcleo: prótons vermelhos e nêutrons azuis, encostados como num cacho. */
export function nucleo(v: Vivo, p: number, n: number, r: number) {
  const N = p + n, G = v.grupoVazio(), R = r * 1.02 * Math.cbrt(N) * (N < 6 ? .92 : 1.02), P: THREE.Vector3[] = N === 2 ? [v3(-r * .95, 0, 0), v3(r * .95, 0, 0)] : N === 3 ? [0, 1, 2].map(i => v3(cos(i * PI * 2 / 3 + .5) * r * 1.1, sin(i * PI * 2 / 3 + .5) * r * 1.1, 0)) : N === 4 ? [v3(1, 1, 1), v3(-1, -1, 1), v3(-1, 1, -1), v3(1, -1, -1)].map(q => q.multiplyScalar(r * .72)) : Array.from({ length: N }, (_, i) => { const y = 1 - 2 * (i + .5) / N, a = i * 2.39996, k = Math.sqrt(1 - y * y), c = i % 3 ? 1 : .55; return v3(cos(a) * k, y, sin(a) * k).multiplyScalar((R - r * .6) * c); });
  const ehP = (i: number) => Math.floor((i + 1) * p / N) > Math.floor(i * p / N), a = P.filter((_, i) => ehP(i)), b = P.filter((_, i) => !ehP(i)); if (a.length) v.muitas(bola(r, N > 40 ? 16 : 30), PROTON, a.length, (i, o) => o.position.copy(a[i]), { pai: G }); if (b.length) v.muitas(bola(r, N > 40 ? 16 : 30), NEUTRON, b.length, (i, o) => o.position.copy(b[i]), { pai: G }); return G;
}
export const PROTON: OpcoesDoTecido = { cor: '#ff5a4a', contorno: .8, borda: '#ffe0d8', lustro: 1, relevo: 0, luz: .15 }, NEUTRON: OpcoesDoTecido = { cor: '#7aa8e8', contorno: .8, borda: '#ffffff', lustro: 1, relevo: 0, luz: .15 };
