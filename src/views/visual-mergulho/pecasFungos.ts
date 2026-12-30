import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola, indices, tuboCru } from './pecasCelula';
import { bolinhas } from './pecasMembrana';

const { sin, cos, PI, max } = Math;
export const FIO: OpcoesDoTecido = { cor: '#fbf4e4', mancha: '#d8c8a4', manchas: .35, contorno: .7, borda: '#ffffff', lustro: .4, relevo: .1, luz: .1 };
/** Anel de açúcar, o que a digestão entrega. */
export const ACUCAR = { g: bolinhas(Array.from({ length: 6 }, (_, i) => [cos(i * PI / 3) * .13, sin(i * PI / 3) * .13, 0, .062] as const)), o: { cor: '#ffc93a', contorno: .9, borda: '#fff2c0', lustro: .9, luz: .3, relevo: 0 } as OpcoesDoTecido };
/** Vários tubos numa malha só: um micélio tem centenas de hifas e cada uma por si custaria um desenho por quadro. */
export function feixeDeTubos(v: Vivo, linhas: readonly (readonly THREE.Vector3[])[], raio: (i: number, u: number) => number, o: OpcoesDoTecido, p?: Peca, passos = 22, lados = 7) {
  const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = [];
  linhas.forEach((l, i) => { const t = tuboCru(new THREE.CatmullRomCurve3([...l]).getPoints(passos), u => raio(i, u), lados), base = P.length / 3; for (const x of t.P) P.push(x); for (const x of t.N) N.push(x); const n = t.P.length / 3; for (let k = 0; k < n; k++) U.push(Math.floor(k / (lados + 1)) / passos, i); for (const k of indices(passos + 1, lados)) I.push(k + base); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return v.malha(g, { lado: THREE.DoubleSide, ...o }, p);
}
/** Micélio: cada hifa cresce, entorta e se divide. `prende` devolve o ponto permitido, para a trama seguir a terra ou a madeira. */
export function micelio(v: Vivo, sementes: readonly { de: THREE.Vector3; para: THREE.Vector3 }[], o: { comprido: number; niveis?: number; filhos?: number; grossura?: number; prende?: (p: THREE.Vector3) => THREE.Vector3 }, cor: Partial<OpcoesDoTecido> = {}, p?: Peca) {
  const linhas: THREE.Vector3[][] = [], nivel: number[] = [], { niveis = 3, filhos = 3, grossura = .03, prende = (q: THREE.Vector3) => q } = o;
  const cresce = (de: THREE.Vector3, dir: THREE.Vector3, L: number, n: number) => { const l = [de.clone()], d = dir.clone().normalize(); for (let k = 0; k < 6; k++) { d.add(v3(v.entre(-.45, .45), v.entre(-.45, .45), v.entre(-.2, .2))).normalize(); l.push(prende(l[k].clone().addScaledVector(d, L / 6))); } linhas.push(l); nivel.push(n); if (n + 1 < niveis) for (let f = 0; f < filhos; f++) { const k = 1 + Math.floor(v.sorte() * 5), a = v.entre(.4, 1) * (f % 2 ? 1 : -1), s = l[k + 1 > 6 ? 6 : k + 1].clone().sub(l[k]).normalize(); cresce(l[k], v3(s.x * cos(a) - s.y * sin(a), s.x * sin(a) + s.y * cos(a), s.z), L * v.entre(.5, .75), n + 1); } };
  sementes.forEach(s => cresce(s.de, s.para, o.comprido, 0)); return { linhas, malha: feixeDeTubos(v, linhas, (i, u) => grossura * Math.pow(.68, nivel[i]) * max(.25, 1 - .7 * u), { ...FIO, ...cor }, p) };
}
/** Levedura com broto: a filha ainda presa à mãe pelo colo. `cresce` vai de 0 a 1. */
export function levedura(v: Vivo, r: number, p: Peca) {
  const G = v.grupoVazio(p), PAREDE: OpcoesDoTecido = { cor: '#ffe0a0', mancha: '#ffc060', manchas: .3, opaco: .22, contorno: 1.2, borda: '#ffe8b0', lustro: 1.1, relevo: .03 }, DENTRO: OpcoesDoTecido = { cor: '#f0b860', mancha: '#d88a38', manchas: .6, opaco: .42, contorno: .35, borda: '#ffd890', lustro: .3, relevo: .1 };
  v.malha(bola(r, 40), PAREDE, { pai: G, escala: [1, 1.18, 1], ordem: 8 }); v.malha(bola(r * .93, 34), DENTRO, { pai: G, escala: [1, 1.18, 1], ordem: 3 }); v.malha(bola(r * .34, 26), { cor: '#8a4ad0', mancha: '#5a2a9a', manchas: .6, contorno: .9, borda: '#ecd8ff', luz: .16, relevo: .2, grao: 3 }, { pai: G, em: [r * .1, r * .4, r * .35], ordem: 5 }); v.malha(bola(r * .42, 26), { cor: '#8ad8ff', opaco: .5, contorno: 1, borda: '#e8faff', lustro: 1.2, relevo: 0 }, { pai: G, em: [-r * .2, -r * .4, r * .3], ordem: 5 });
  for (const [a, b] of [[.9, .2], [2.5, .5], [4.2, .1]]) v.malha(new THREE.TorusGeometry(r * .13, r * .035, 12, 30), { ...PAREDE, opaco: .9 }, { pai: G, em: [cos(a) * cos(b) * r, sin(a) * cos(b) * r * 1.18, sin(b) * r], gira: [0, PI / 2 - a * .2, 0], ordem: 9 });
  const B = v.grupoVazio({ pai: G, em: [r * .72, r * .98, .1] }); v.malha(bola(r * .55, 32), PAREDE, { pai: B, ordem: 8 }); v.malha(bola(r * .5, 28), DENTRO, { pai: B, ordem: 3 }); v.malha(bola(r * .17, 20), { cor: '#8a4ad0', contorno: .9, borda: '#ecd8ff', luz: .16 }, { pai: B, ordem: 5 }); return { G, B };
}
