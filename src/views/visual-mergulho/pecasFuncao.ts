import * as THREE from 'three';
import type { Vivo } from './vivo';
import { v3 } from './vivo';
import { placar } from './pecasMecanica';
import { pontos } from './pecasOnda';
import { meio, no3, poligono, varetas, type P2 } from './pecasPlana';

type Faixa = readonly [number, number];
/** Gráfico de uma função qualquer, cortado pela janela do plano. Entre um ponto e o seguinte, as varetas se emendam. */
export function grafico(v: Vivo, n: number, cor: string, p: (x: number, y: number) => P2, X: Faixa, Y: Faixa, r = .034, z = .06) {
  const L = varetas(v, n, cor, r), dentro = (y: number) => Number.isFinite(y) && y >= Y[0] - 1e-6 && y <= Y[1] + 1e-6;
  return (f: (x: number) => number, de = X[0], ate = X[1], k = 1) => { const d = (ate - de) / n; for (let i = 0; i < n; i++) { const a = de + i * d, b = a + d * 1.03, y = f(a), w = f(b); if (k > 0 && d > 0 && dentro(y) && dentro(w)) L(i, no3(p(a, y), z), no3(p(b, w), z), k); else L(i, v3(), v3(0, .01, 0), 0); } };
}
/** Diagrama de conjuntos: dois balões com bolinhas e as flechas entre elas. */
export function conjuntos(v: Vivo, A: readonly P2[], B: readonly P2[], o: { cores: readonly [string, string]; raio?: readonly [number, number]; flechas: number; cor?: string; bolas?: boolean }) {
  const { cores, raio = [.62, 1.15], flechas, cor = '#ffffff', bolas = true } = o, N = 64; [A, B].forEach((L, i) => { const c: P2 = [L.reduce((s, q) => s + q[0], 0) / L.length, (Math.min(...L.map(q => q[1])) + Math.max(...L.map(q => q[1]))) / 2]; poligono(v, N, cores[i], { opaco: .2, fio: .016, esp: .03, z: -.08, borda: cores[i] })(Array.from({ length: N }, (_, k) => [c[0] + raio[0] * Math.cos(k / N * 2 * Math.PI), c[1] + raio[1] * Math.sin(k / N * 2 * Math.PI)] as P2)); if (bolas) { const P = pontos(v, L.length, cores[i], .085); L.forEach((q, k) => P(k, no3(q, .05))); } });
  const F = varetas(v, flechas * 3, cor, .018);
  return (i: number, a: P2, b: P2, k = 1, folga = .16) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s = meio(a, b, folga / d), e = meio(a, b, 1 - folga / d), t = meio(s, e, Math.min(1, k)), w = Math.atan2(b[1] - a[1], b[0] - a[0]), on = k > .02 ? 1 : 0; F(i * 3, no3(s), no3(t), on); [2.6, -2.6].forEach((g, j) => F(i * 3 + 1 + j, no3(t), no3([t[0] + .13 * Math.cos(w + g), t[1] + .13 * Math.sin(w + g)]), on)); };
}
/** Máquina de função: uma caixa com a regra escrita na frente. */
export function maquina(v: Vivo, c: P2, L: number, texto: string, cor: string, alt = .3) { poligono(v, 4, cor, { opaco: .75, fio: .022, esp: .5, z: -.1 })([[c[0] - L / 2, c[1] - .38], [c[0] + L / 2, c[1] - .38], [c[0] + L / 2, c[1] + .38], [c[0] - L / 2, c[1] + .38]]); placar(v, [texto], alt, '#ffffff', 5)(0, v3(c[0], c[1], .3)); }
/** Ficha com número: uma bola e o valor que ela carrega. */
export function ficha(v: Vivo, valores: readonly string[], cor: string, r = .2) { const B = pontos(v, 1, cor, r), T = placar(v, valores, r * 1.15, '#2a1c10', 2.4); return (q: number, em: P2, k = 1) => { B(0, no3(em, .32), k); T(q, no3(em, .34 + r * 1.3), k); }; }
/** Colunas que crescem do chão: a altura é o valor. */
export function colunas(v: Vivo, n: number, cor: string, w: number, z = 0) { const M = Array.from({ length: n }, () => v.malha(new THREE.BoxGeometry(w, 1, w), { cor, relevo: .02, lustro: .8, contorno: .4, borda: '#ffffff' }, {})); return (i: number, x: number, y: number, h: number) => { const m = M[i], a = Math.max(.004, h); m.scale.y = a; m.position.set(x, y + a / 2, z); m.visible = h > .004; }; }
