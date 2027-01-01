import type { Vivo } from './vivo';
import { v3 } from './vivo';
import { letreiros } from './pecasMedida';
import { no3, poligono, varetas, type P2 } from './pecasPlana';

/** Plano cartesiano: grade, eixos e números. Devolve onde fica cada ponto (x, y) da conta. */
export function cartesiano(v: Vivo, o: { em: P2; e: number; X: readonly [number, number]; Y: readonly [number, number]; cada?: number; numeros?: boolean; grade?: boolean; z?: number }) {
  const { em, e, X, Y, cada = 1, numeros = true, grade = true, z = -.06 } = o, p = (x: number, y: number): P2 => [em[0] + x * e, em[1] + y * e], nx = Math.floor((X[1] - X[0]) / cada + 1e-6), ny = Math.floor((Y[1] - Y[0]) / cada + 1e-6);
  if (grade) { const G = varetas(v, nx + ny + 2, '#ffffff', .0035, { opaco: .4, luz: .5 }); for (let i = 0; i <= nx; i++) G(i, no3(p(X[0] + i * cada, Y[0]), z), no3(p(X[0] + i * cada, Y[1]), z)); for (let j = 0; j <= ny; j++) G(nx + 1 + j, no3(p(X[0], Y[0] + j * cada), z), no3(p(X[1], Y[0] + j * cada), z)); }
  const E = varetas(v, 2, '#ffffff', .012); E(0, no3(p(X[0], 0), z), no3(p(X[1] + .25 * cada, 0), z)); E(1, no3(p(0, Y[0]), z), no3(p(0, Y[1] + .25 * cada), z));
  if (numeros) { const L: [string, number, number, number][] = [], h = .15; for (let x = Math.ceil(X[0] / cada) * cada; x <= X[1]; x += cada) if (x) L.push([`${x}`.replace('-', '−'), ...p(x, 0), 0]); const k = L.length; for (let y = Math.ceil(Y[0] / cada) * cada; y <= Y[1]; y += cada) if (y) L.push([`${y}`.replace('-', '−'), ...p(0, y), 0]); letreiros(v, L.map(([s, x, y], i) => i < k ? [s, x, y - .13, z + .02] : [s, x - .14, y, z + .02]), h, '#ffffff', {}, 2.4); }
  return p;
}
type Reta = readonly [number, number, number];
/** Trecho da reta ax + by + c = 0 que cabe na janela, em coordenadas da conta. */
export function naJanela([a, b, c]: Reta, X: readonly [number, number], Y: readonly [number, number]): [P2, P2] | null {
  const Q: P2[] = []; if (Math.abs(b) > 1e-9) for (const x of X) { const y = -(a * x + c) / b; if (y >= Y[0] - 1e-9 && y <= Y[1] + 1e-9) Q.push([x, y]); } if (Math.abs(a) > 1e-9) for (const y of Y) { const x = -(b * y + c) / a; if (x >= X[0] - 1e-9 && x <= X[1] + 1e-9) Q.push([x, y]); }
  if (Q.length < 2) return null; let m: [P2, P2] = [Q[0], Q[1]], d = -1; for (const s of Q) for (const t of Q) { const D = Math.hypot(s[0] - t[0], s[1] - t[1]); if (D > d) { d = D; m = [s, t]; } } return m;
}
/** Uma ou mais retas na mesma cor, sempre cortadas pela janela do plano. */
export function retas(v: Vivo, n: number, cor: string, p: (x: number, y: number) => P2, X: readonly [number, number], Y: readonly [number, number], r = .03, z = .05) {
  const L = varetas(v, n, cor, r); return (i: number, q: Reta, k = 1) => { const s = k > 0 ? naJanela(q, X, Y) : null; if (s) L(i, no3(p(...s[0]), z), no3(p(...s[1]), z), k); else L(i, v3(), v3(0, .01, 0), 0); };
}
/** Recorta um polígono pelo lado em que ax + by + c ≥ 0. */
export function recorta(L: readonly P2[], [a, b, c]: Reta): P2[] {
  const f = (q: P2) => a * q[0] + b * q[1] + c, R: P2[] = []; L.forEach((q, i) => { const s = L[(i + 1) % L.length], u = f(q), w = f(s); if (u >= 0) R.push(q); if (u * w < 0) { const k = u / (u - w); R.push([q[0] + (s[0] - q[0]) * k, q[1] + (s[1] - q[1]) * k]); } }); return R;
}
/** Região da janela que obedece a todas as condições, pintada. */
export function regiao(v: Vivo, cor: string, p: (x: number, y: number) => P2, X: readonly [number, number], Y: readonly [number, number], o: { opaco?: number; z?: number } = {}) {
  const n = 10, F = poligono(v, n, cor, { opaco: o.opaco ?? .34, fio: 0, esp: .02, z: o.z ?? -.03 });
  return (C: readonly Reta[], visivel = true) => { let L: P2[] = [[X[0], Y[0]], [X[1], Y[0]], [X[1], Y[1]], [X[0], Y[1]]]; for (const c of C) L = recorta(L, c); if (L.length < 3) { F([[0, 0], [.001, 0], [0, .001], ...Array.from({ length: n - 3 }, () => [0, .001] as P2)], false); return L; } const Q = L.map(q => p(...q)); while (Q.length < n) Q.push(Q[Q.length - 1]); F(Q.slice(0, n), visivel); return L; };
}
