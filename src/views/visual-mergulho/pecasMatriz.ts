import { v3, type Vivo } from './vivo';
import { escritos } from './pecasMedida';
import { TA, varetas, type P2 } from './pecasPlana';

/**
 * Matriz no espaço: colchetes, números e um realce por linha e por coluna.
 * `c(i, j)` devolve o centro da casa, para o rótulo e o texto de fora seguirem a mesma conta.
 */
export function matriz(v: Vivo, M: readonly (readonly (string | number)[])[], em: P2, e: number, cor = '#ffffff', z = .08) {
  const m = M.length, n = M[0].length, h = e * .78, E = escritos(v, M.flat().map(String), e * .62, cor, {}, 1.7), B = varetas(v, 6, '#ffffff', .022), R = varetas(v, 2, TA, .03);
  const c = (i: number, j: number): P2 => [em[0] + (j - (n - 1) / 2) * e, em[1] - (i - (m - 1) / 2) * h], W = n * e / 2 + .06, H = m * h / 2 + .03;
  ([-1, 1] as const).forEach((s, k) => { const x = em[0] + s * W, a = em[1] + H, b = em[1] - H, d = -s * .12; B(k * 3, v3(x, b, z), v3(x, a, z)); B(k * 3 + 1, v3(x, a, z), v3(x + d, a, z)); B(k * 3 + 2, v3(x, b, z), v3(x + d, b, z)); });
  const poe = (i: number, j: number, k = 1) => { const p = c(i, j); E(i * n + j, v3(p[0], p[1], z + .02), k); }; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) poe(i, j);
  const risca = (linha: number, coluna: number) => { const f = h * .46; R(0, v3(em[0] - W + .1, c(Math.max(0, linha), 0)[1] - f, z), v3(em[0] + W - .1, c(Math.max(0, linha), 0)[1] - f, z), linha < 0 ? 0 : 1); const x = c(0, Math.max(0, coluna))[0] + e * .44; R(1, v3(x, em[1] - H + .06, z), v3(x, em[1] + H - .06, z), coluna < 0 ? 0 : 1); }; risca(-1, -1);
  return { c, poe, risca, W, H };
}
