import * as THREE from 'three';
import type { Vivo, Peca } from './vivo';
import { v3 } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { molecula, type Atomo, type Elo, type Simbolo } from './pecasQuimica';
import { enche, raioDe, soltos, vidraria, type Vidro } from './pecasLaboratorio';
import { GAS } from './pecasCalor';

/** Ácidos, bases e sais em água: íons pintados, copos cheios e as moléculas que doam e recebem H⁺. */
const { sin, cos, PI, sqrt } = Math;
const pinta = (cor: string): OpcoesDoTecido => ({ cor, luz: .25, contorno: .8, borda: '#ffffff', lustro: 1, relevo: 0 });
/** Cor de cada íon, a mesma nos quatro capítulos. */
export const IONS = { H: pinta('#ffe45a'), OH: pinta('#ff5a4a'), Na: pinta('#a86aff'), Cl: pinta('#3fd060'), Ac: pinta('#5ab4ff'), Ag: pinta('#dfe6f0'), Ca: pinta('#5ad0b0'), Ox: pinta('#ff9a4a') } as const;
export type NomeDoIon = keyof typeof IONS;
export const AGUA: OpcoesDoTecido = { cor: '#8ac8f0', opaco: .22, contorno: .8, borda: '#f0fbff', lustro: 1.5, relevo: 0 };
export const tinta = (cor: string, op = .5): OpcoesDoTecido => ({ cor, opaco: op, contorno: .3, borda: cor, lustro: 1, relevo: 0, luz: .1 });

/** Copo com líquido. Devolve um sorteador de lugares dentro da água e a altura da superfície. */
export function copo(v: Vivo, q: Vidro, H: number, cheio: number, em: readonly [number, number, number], liq: OpcoesDoTecido = AGUA) {
  vidraria(v, q, H, { em: [...em] }); enche(v, q, H, H * cheio, liq, { em: [...em] }); return { topo: em[1] + H * cheio, dentro: (a = .12, b = .92) => { const y = H * cheio * v.entre(a, b), r = raioDe(q, H, y) * .82 * sqrt(v.sorte()), w = v.entre(0, PI * 2); return v3(em[0] + cos(w) * r, em[1] + y, em[2] + sin(w) * r); } };
}
/** Íons soltos no copo. */
export const nada = (v: Vivo, i: NomeDoIon, n: number, onde: () => THREE.Vector3, r = .085, tremor = .09) => soltos(v, bola(r, 20), IONS[i], n, () => onde(), 1, { ordem: 4 }, tremor);

/** Anel de benzeno no plano da tela, com o carbono 0 virado para `giro`. */
const anel = (d: number, giro = 0): THREE.Vector3[] => Array.from({ length: 6 }, (_, i) => v3(cos(giro + i * PI / 3) * d, sin(giro + i * PI / 3) * d, 0));
type Molde = { a: Atomo[]; l: Elo[] };
const fenila = (giro: number): Molde => { const C = anel(.58, giro), a: Atomo[] = C.map(p => ['C', p.x, p.y, 0] as Atomo), l: Elo[] = C.map((_, i) => [i, (i + 1) % 6, i % 2 ? 2 : 1] as Elo); C.slice(1).forEach((p, i) => { const q = p.clone().multiplyScalar(1.72); a.push(['H', q.x, q.y, 0]); l.push([i + 1, a.length - 1]); }); return { a, l }; };
const poeNo = (m: Molde, de: number, L: readonly (readonly [Simbolo, number, number, number, number?, number?])[]): Molde => { const b = m.a.length; L.forEach(([s, x, y, z, pai = de, n = 1], i) => { m.a.push([s, x, y, z]); m.l.push([pai < 0 ? b - pai - 1 : pai, b + i, n]); }); return m; };
const carboxi = (x: 'H' | 'Cl', nCl: number, comH: boolean): Molde => { const Y = (i: number): Simbolo => (i < nCl ? 'Cl' : x); return { a: [['C', -.4, 0, 0], ['C', .38, 0, 0], ['O', .74, .56, 0], ['O', .8, -.5, 0], [Y(0), nCl > 0 ? -.86 : -.64, nCl > 0 ? .72 : .54, .1], [Y(1), nCl > 1 ? -1.0 : -.68, -.34, nCl > 1 ? .62 : .46], [Y(2), nCl > 2 ? -1.0 : -.68, -.34, nCl > 2 ? -.62 : -.46], ...(comH ? [['H', 1.28, -.42, 0] as Atomo] : [])], l: [[0, 1], [1, 2, 2], [1, 3], [0, 4], [0, 5], [0, 6], ...(comH ? [[3, 7] as Elo] : [])] }; };
/** Moléculas orgânicas e íons moleculares destes capítulos. */
export const MOLDE = {
  etanol: { a: [['C', -.62, -.1, 0], ['C', .06, .22, 0], ['O', .66, -.18, 0], ['H', 1.1, .1, 0], ['H', -.66, -.44, .44], ['H', -.66, -.44, -.44], ['H', -1.06, .24, 0], ['H', .1, .6, .42], ['H', .1, .6, -.42]], l: [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]] } as Molde,
  etoxido: { a: [['C', -.62, -.1, 0], ['C', .06, .22, 0], ['O', .66, -.18, 0], ['H', -.66, -.44, .44], ['H', -.66, -.44, -.44], ['H', -1.06, .24, 0], ['H', .1, .6, .42], ['H', .1, .6, -.42]], l: [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5], [1, 6], [1, 7]] } as Molde,
  fenol: poeNo(fenila(0), 0, [['O', 1.2, 0, 0], ['H', 1.5, .42, 0, -1]]), acetico: carboxi('H', 0, true), acetato: carboxi('H', 0, false), cloroacetico: carboxi('H', 1, true), tricloro: carboxi('H', 3, true),
  oh: { a: [['O', 0, 0, 0], ['H', .42, .22, 0]], l: [[0, 1]] } as Molde, h3o: { a: [['O', 0, 0, 0], ['H', .5, -.18, 0], ['H', -.27, -.18, .42], ['H', -.27, -.18, -.42]], l: [[0, 1], [0, 2], [0, 3]] } as Molde,
  nh4: { a: [['N', 0, 0, 0], ['H', 0, .54, 0], ['H', .5, -.18, 0], ['H', -.25, -.18, .44], ['H', -.25, -.18, -.44]], l: [[0, 1], [0, 2], [0, 3], [0, 4]] } as Molde,
  metilamina: { a: [['C', -.42, 0, 0], ['N', .34, .1, 0], ['H', .62, -.22, .38], ['H', .62, -.22, -.38], ['H', -.62, .5, 0], ['H', -.7, -.28, .42], ['H', -.7, -.28, -.42]], l: [[0, 1], [1, 2], [1, 3], [0, 4], [0, 5], [0, 6]] } as Molde,
  anilina: poeNo(fenila(PI / 2), 0, [['N', 0, 1.2, 0], ['H', .4, 1.44, 0, -1], ['H', -.4, 1.44, 0, -1]]),
  bf3: { a: [['B', 0, 0, 0], ['F', 0, .62, 0], ['F', .54, -.31, 0], ['F', -.54, -.31, 0]], l: [[0, 1], [0, 2], [0, 3]] } as Molde,
  hco3: { a: [['C', 0, 0, 0], ['O', 0, .62, 0], ['O', .56, -.32, 0], ['O', -.56, -.32, 0], ['H', -1.0, -.12, 0]], l: [[0, 1, 2], [0, 2], [0, 3], [3, 4]] } as Molde,
} as const satisfies Record<string, Molde>;
export type NomeDoMolde = keyof typeof MOLDE;
export const forma = (m: NomeDoMolde, det = 26) => molecula(MOLDE[m].a, MOLDE[m].l, .95, det);
export const mostra = (v: Vivo, m: NomeDoMolde, k: number, p: Peca) => v.malha(forma(m, 28), GAS, { escala: k, ...p });

/** Rede de um sal pouco solúvel no fundo do copo, com íons que saem e voltam ao mesmo tempo. */
export function sal(v: Vivo, a: NomeDoIon, b: NomeDoIon, lados: readonly [number, number, number], d: number, em: readonly [number, number, number]) {
  const [nx, ny, nz] = lados, P: [THREE.Vector3, boolean][] = []; for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) for (let z = 0; z < nz; z++) if (!(y === ny - 1 && (x + z) % 3 === 0)) P.push([v3(em[0] + (x - (nx - 1) / 2) * d, em[1] + (y + .5) * d, em[2] + (z - (nz - 1) / 2) * d), (x + y + z) % 2 === 0]);
  for (const [i, par] of [[a, true], [b, false]] as const) { const l = P.filter(p => p[1] === par); v.muitas(bola(d * (par ? .42 : .54), 18), { ...IONS[i], luz: .1 }, l.length, (k, o) => o.position.copy(l[k][0])); } return { topo: em[1] + ny * d };
}
/** Vai e volta entre a rede e a água; metade está saindo enquanto a outra metade entra. */
export function vaivem(v: Vivo, i: NomeDoIon, n: number, r: number, de: () => THREE.Vector3, ate: () => THREE.Vector3, ritmo = .08) {
  const A = Array.from({ length: n }, de), B = Array.from({ length: n }, ate), s = soltos(v, bola(r, 18), IONS[i], n, k => A[k].clone(), 1, { ordem: 4 }, .02); return (t: number) => s.passo(t, (k, e) => { const u = .5 - .5 * cos(PI * 2 * (t * ritmo + k / n)); e.copy(A[k]).lerp(B[k], u); e.x += .08 * sin(t * 1.4 + k); return 1; });
}
