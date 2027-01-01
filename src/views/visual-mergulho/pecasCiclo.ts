import type { Vivo } from './vivo';
import { trecho } from './pecasGas';
import { fase } from './pecasCarga';
import { circulo, no3, polar, varetas, type P2 } from './pecasPlana';

/** Número como se escreve aqui: vírgula e sinal de menos de verdade. */
export const dec = (x: number, n = 2) => x.toFixed(n).replace('.', ',').replace('-', '−');
/** Ciclo com os dois eixos. Devolve o ponto do ângulo `a`, em radianos. */
export function ciclo(v: Vivo, c: P2, R: number, cor = '#ffffff') {
  circulo(v, cor, R, c, { opaco: .1, fio: .016 }); const E = varetas(v, 2, '#ffffff', .009), s = R + .3; E(0, no3([c[0] - s, c[1]], 0), no3([c[0] + s, c[1]], 0)); E(1, no3([c[0], c[1] - s], 0), no3([c[0], c[1] + s], 0)); return (a: number, k = 1): P2 => polar(c, R * k, a);
}
/** Paradas em sequência: de qual, para qual, quanto já passou e qual texto mostrar. */
export function passos(t: number, T: number, f: number, n: number, troca = .25) { const u = fase(t, T, f) * n, i = Math.min(n - 1, Math.floor(u)), j = (i + 1) % n, k = trecho(u - i, 1 - troca, 1); return { i, j, k, q: k > .5 ? j : i, u: u - i }; }
