import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';

export const BASES = { A: '#e8b23e', T: '#d9584a', C: '#4a90dc', G: '#58b07a', U: '#c86fc0' } as const;
export type Base = keyof typeof BASES;
const PAR = { A: 'T', T: 'A', C: 'G', G: 'C', U: 'A' } as const;
/** Sequência fixa por índice: a mesma letra volta sempre no mesmo lugar da fita. */
export const letra = (j: number): Base => 'ACGTTGACCATGGCTA'[(((j * 7 + ((j * j) % 5)) % 16) + 16) % 16] as Base;
export const par = (b: Base): Base => PAR[b];
export const emRna = (b: Base): Base => (b === 'T' ? 'U' : b);

/** Nucleotídeo: fosfato, açúcar e base. A base aponta para +y e tem comprimento 1. */
function forma() {
  const cru = (g: THREE.BufferGeometry) => { g.deleteAttribute('uv'); return g.toNonIndexed(); }, f = new THREE.IcosahedronGeometry(.17, 3), a = new THREE.IcosahedronGeometry(.13, 2); a.translate(0, .2, .03);
  const b = new THREE.CapsuleGeometry(.105, .56, 4, 10); b.scale(.62, 1, 1.75); b.translate(0, .6, 0); const nao = (g: THREE.BufferGeometry) => (g.index ? cru(g) : (g.deleteAttribute('uv'), g)); return mergeGeometries([nao(f), nao(a), nao(b)]);
}
let pronta: THREE.BufferGeometry | null = null;
/** Uma fita desenhável: cada nucleotídeo recebe onde está, para onde aponta e a letra. */
export function fita(v: Vivo, n: number, cor: string, p?: Peca, o: Partial<OpcoesDoTecido> = {}) {
  pronta ??= forma(); const m = v.muitas(pronta.clone(), { cor, relevo: .14, grao: 1.6, contorno: .85, lustro: .45, pinta: 'cor = mix(cor0, vCor, smoothstep(.27, .31, vP.y));', ...o }, n, () => {}, p), elos = v.fibras(n, { cor, relevo: .1, contorno: .8, lustro: .4 }, .085, 7), q = new THREE.Object3D(), c = new THREE.Color(), cima = v3(0, 1, 0), d = v3(), antes = v3(); let ha = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (p?.pai) p.pai.add(elos.malha);
  return { malha: m, elos: elos.malha,
    /** `existe` 0 a 1 é o tamanho; zero corta o elo com o anterior. */
    por(i: number, onde: THREE.Vector3, mira: THREE.Vector3, base: Base, existe = 1) {
      d.copy(mira).sub(onde); const L = d.length() || 1; q.position.copy(onde); q.quaternion.setFromUnitVectors(cima, d.divideScalar(L)); q.scale.set(existe, existe * Math.min(1.1, L), existe); if (existe < .01) q.scale.setScalar(1e-4); q.updateMatrix(); m.setMatrixAt(i, q.matrix); m.setColorAt(i, c.set(BASES[base]));
      const liga = i > 0 && ha && existe > .5 && antes.distanceTo(onde) < 1.5; elos.por(i, liga ? antes : onde, onde, 0, liga ? 1 : 0); antes.copy(onde); ha = existe > .5; if (i === 0) elos.por(0, onde, onde, 0, 0);
    },
    pronto() { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; elos.pronto(); } };
}
/** Medidas reais em proporção: raio 1, degrau 0,34, dez pares e meio por volta. */
export const DEGRAU = .34, GIRO = .598, SULCO = 2.5;
export function naHelice(x: number, ang: number, eixoY = 0, eixoZ = 0, r = 1) { return v3(x, eixoY + Math.cos(ang) * r, eixoZ + Math.sin(ang) * r); }

/** RNA transportador: um L dobrado, com o anticódon embaixo e o aminoácido em cima. */
export function formaDoRnaT() {
  const curva = new THREE.CatmullRomCurve3([v3(-.12, -1.25, 0), v3(-.2, -.7, .12), v3(-.16, -.2, -.1), v3(-.3, .2, .1), v3(-.75, .32, 0), v3(-1.0, .1, .1), v3(-.72, -.08, .16), v3(-.2, .12, .2), v3(.2, .4, .05), v3(.28, .85, -.05), v3(.3, 1.3, 0), v3(.42, 1.5, 0), v3(.42, 1.2, .16), v3(.36, .7, .18), v3(.22, .2, .1), v3(.2, -.3, -.12), v3(.12, -.8, 0), v3(.12, -1.25, 0)]);
  const g = new THREE.TubeGeometry(curva, 150, .12, 9, false), limpa = (x: THREE.BufferGeometry) => { x.deleteAttribute('uv'); return x.index ? x.toNonIndexed() : x; };
  return mergeGeometries([limpa(g), ...[-.26, 0, .26].map(x => { const b = new THREE.CapsuleGeometry(.09, .24, 3, 8); b.translate(x, -1.45, 0); return limpa(b); })]);
}
