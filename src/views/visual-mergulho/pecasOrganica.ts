import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { ELEMENTO, molecula, MOLECULA, seta, type Atomo, type Elo } from './pecasQuimica';
import { FORMULA, letreiros, viagem, type Conjunto, type Formula } from './pecasMedida';
import { ORGANICAS, type NomeOrganico } from './moleculas';
import { REACOES, type NomeDaReacao } from './reacoes';

/** Moléculas orgânicas: bolas menores que as da inorgânica, porque aqui o que se lê é a ligação. */
export type NomeDaMolecula = NomeOrganico | Formula;
type Trio = readonly [number, number, number];
export const daMolecula = (m: NomeDaMolecula): { a: readonly Atomo[]; l: readonly Elo[] } => { if (m in ORGANICAS) return ORGANICAS[m as NomeOrganico]; const [a, l] = FORMULA[m as Formula]; return { a, l }; };
export const formaOrganica = (m: NomeDaMolecula, k = .66, det?: number) => { const q = daMolecula(m); return molecula(q.a, q.l, k, det ?? (q.a.length > 24 ? 13 : 20)); };
/** Molécula na cena, com o lugar de cada átomo em `onde` (já com a posição do grupo). */
export function mol(v: Vivo, m: NomeDaMolecula, p: Peca, k = .66, o: Partial<OpcoesDoTecido> = {}) {
  const G = v.grupoVazio(p); v.malha(formaOrganica(m, k), { ...MOLECULA, luz: .12, ...o }, { pai: G }); const { a } = daMolecula(m), at = (i: number) => v3(a[i][1], a[i][2], a[i][3]);
  return { G, at, onde: (i: number, dy = 0, dz = .2) => { G.updateMatrixWorld(true); return G.localToWorld(at(i)).add(v3(0, dy, dz)); }, meio: (l: readonly number[], dy = 0, dz = .2) => { G.updateMatrixWorld(true); return G.localToWorld(l.reduce((s, i) => s.add(at(i)), v3()).divideScalar(l.length)).add(v3(0, dy, dz)); } };
}
export type MolNaCena = ReturnType<typeof mol>;
/** Luz em volta dos átomos que dão nome à função. */
export function realca(v: Vivo, m: NomeDaMolecula, l: readonly number[], cor: string, pai: THREE.Object3D, folga = 1.25) {
  const { a } = daMolecula(m); return v.muitas(bola(1, 22), { cor, opaco: .2, contorno: 1.5, borda: cor, lustro: .6, relevo: 0, luz: .45 }, l.length, (i, o) => { const q = a[l[i]]; o.position.set(q[1], q[2], q[3]); o.scale.setScalar(ELEMENTO[q[0]][1] * folga); }, { pai, ordem: 9 });
}
/** Cadeia de carbonos em destaque: um tubo de luz pelos átomos dados. */
export function trilha(v: Vivo, m: NomeDaMolecula, l: readonly number[], cor: string, pai: THREE.Object3D, r = .2) {
  const { a } = daMolecula(m), c = new THREE.CatmullRomCurve3(l.map(i => v3(a[i][1], a[i][2], a[i][3])), false, 'catmullrom', .15); return v.malha(new THREE.TubeGeometry(c, l.length * 14, r, 18), { cor, opaco: .22, contorno: 1.4, borda: cor, lustro: .5, relevo: 0, luz: .5 }, { pai, ordem: 9 });
}
/** Números (ou letras) ao lado dos átomos, na frente da molécula. */
export const numera = (v: Vivo, m: MolNaCena, L: readonly (readonly [string, number, number?, number?])[], h = .26, cor = '#ffe08a') => letreiros(v, L.map(([t, i, dx = 0, dy = -.4]) => { const q = m.onde(i); return [t, q.x + dx, q.y + dy, q.z + .2] as const; }), h, cor, {}, 3);
export type NoLugar = { m: NomeDaMolecula; em: Trio; gira?: Trio };
/** Várias moléculas numa lista só, cada uma já no lugar. */
export function monta(L: readonly NoLugar[]): Conjunto {
  const a: Conjunto['a'] = [], l: Elo[] = [], e = new THREE.Euler(); for (const { m, em, gira = [0, 0, 0] } of L) { const q = daMolecula(m), b = a.length; e.set(...(gira as [number, number, number])); q.a.forEach(([s, x, y, z]) => a.push({ s, p: v3(x, y, z).applyEuler(e).add(v3(...em)) })); q.l.forEach(([i, j, n]) => l.push([b + i, b + j, n ?? 1])); } return { a, l };
}
/**
 * Reação orgânica com os mesmos átomos antes e depois. O par de cada átomo é o mais
 * próximo do mesmo elemento, então só viaja quem de fato muda de lugar; `troca` corrige
 * os casos em que o vizinho mais próximo não é o do mecanismo.
 */
export function reacaoOrganica(v: Vivo, antes: readonly NoLugar[], depois: readonly NoLugar[], p?: Peca, k = .66, troca: readonly (readonly [number, number])[] = []) {
  const A = monta(antes), B = monta(depois), par = A.a.map(() => -1), usado = new Set<number>(); troca.forEach(([i, j]) => { par[i] = j; usado.add(j); });
  const D = A.a.flatMap((q, i) => B.a.flatMap((r, j) => (q.s === r.s ? [[q.p.distanceTo(r.p), i, j] as const] : []))).sort((x, y) => x[0] - y[0]); for (const [, i, j] of D) if (par[i] < 0 && !usado.has(j)) { par[i] = j; usado.add(j); }
  return viagem(v, A, B, par, p, k, .18);
}
/**
 * Uma reação da esquerda para a direita: os reagentes ficam parados num lado e, no
 * outro, os mesmos átomos vão e voltam até o produto. Com movimento reduzido (t = 21)
 * o lado direito já é o produto, então o antes e o depois aparecem juntos.
 */
export function passagem(v: Vivo, n: NomeDaReacao, { de = 4.55, ate = 7.4, y = -1, escala = .88, k = .66, cor = '#ffffff' }: { de?: number; ate?: number; y?: number; escala?: number; k?: number; cor?: string } = {}) {
  const r = REACOES[n], A: Conjunto = { a: r.a.map(q => ({ s: q[0], p: v3(q[1], q[2], q[3]) })), l: [...r.antes] }, B: Conjunto = { a: r.a.map(q => ({ s: q[0], p: v3(q[4], q[5], q[6]) })), l: [...r.depois] }, m = (de + ate) / 2, s = Math.min(.32, (ate - de) * .12);
  const G = v.grupoVazio({ em: [de, y, 0], escala }); v.malha(molecula(r.a.map(q => [q[0], q[1], q[2], q[3]] as Atomo), r.antes, k, 20), { ...MOLECULA, luz: .12 }, { pai: G }); const M = viagem(v, A, B, r.a.map((_, i) => i), { em: [ate, y, 0], escala }, k, .14); seta(v, v3(m - s, y, .1), v3(m + s, y, .1), .035, cor);
  const lugar = (i: number, x: number, c: 1 | 4, dy: number, dz: number) => v3(x + r.a[i][c] * escala, y + r.a[i][(c + 1) as 2 | 5] * escala + dy, r.a[i][(c + 2) as 3 | 6] * escala + dz);
  const luz = (l: readonly number[], c: string, fim: boolean, folga = 1.25) => v.muitas(bola(1, 22), { cor: c, opaco: .2, contorno: 1.5, borda: c, lustro: .6, relevo: 0, luz: .45 }, l.length, (i, o) => { o.position.copy(lugar(l[i], fim ? ate : de, fim ? 4 : 1, 0, 0)); o.scale.setScalar(ELEMENTO[r.a[l[i]][0]][1] * folga * escala); }, { ordem: 9 });
  return { meio: [m, y] as const, antes: (i: number, dy = .25, dz = .2) => lugar(i, de, 1, dy, dz), depois: (i: number, dy = .25, dz = .2) => lugar(i, ate, 4, dy, dz), luz, passo: (t: number) => { const f = (((t - 21) / 13 + .72) % 1 + 1) % 1; M.move(f < .2 ? 0 : f < .45 ? (f - .2) / .25 : f < .93 ? 1 : 1 - (f - .93) / .07, t); } };
}
/** Peças iguais que se movem uma a uma: devolve a função que reposiciona todas. */
export function vivas(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, p?: Peca) {
  const M = v.muitas(g, o, n, () => {}, p), x = new THREE.Object3D(); return (poe: (i: number, o: THREE.Object3D) => void) => { for (let i = 0; i < n; i++) { poe(i, x); x.updateMatrix(); M.setMatrixAt(i, x.matrix); } M.instanceMatrix.needsUpdate = true; };
}
