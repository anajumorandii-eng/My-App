import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { v3, type Peca, type Vivo } from './vivo';
import { indices, tuboCru } from './pecasCelula';
import type { OpcoesDoTecido } from './tecido';

/**
 * Cromossomo de metáfase: duas cromátides enroladas, presas no centrômero.
 * `cima` e `baixo` são os braços, e o centrômero fica na origem; `uv.x` corre
 * de baixo para cima e serve para as faixas. `copias` 1 faz o já separado.
 */
export function formaDeCromossomo(cima: number, baixo: number, copias: 1 | 2 = 2, grosso = .17) {
  const n = 230, lados = 7, T = cima + baixo, partes = (copias === 2 ? [-1, 1] : [0]).map(s => {
    const linha: THREE.Vector3[] = [], voltas = Math.max(5, T * 5.2); for (let i = 0; i < n; i++) { const u = i / (n - 1), y = -baixo + u * T, cint = 1 - .45 * Math.exp(-((y / .14) ** 2)), ponta = Math.sqrt(Math.max(.06, 1 - Math.abs(u * 2 - 1) ** 14)), a = u * voltas * 2 * Math.PI + s, abre = s * (grosso * .82 + .2 * Math.min(1, Math.abs(y)) ** 1.6 + .02); linha.push(v3(abre + Math.cos(a) * grosso * .62 * cint * ponta, y, Math.sin(a) * grosso * .62 * cint * ponta)); }
    const { P, N } = tuboCru(linha, () => grosso * .52, lados), g = new THREE.BufferGeometry(), uv = new Float32Array(n * (lados + 1) * 2); for (let i = 0; i < n; i++) for (let k = 0; k <= lados; k++) uv.set([i / (n - 1), k / lados], (i * (lados + 1) + k) * 2);
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(indices(n, lados)); return g;
  }); return partes.length > 1 ? mergeGeometries(partes) : partes[0];
}
export const PELE_CROMO: OpcoesDoTecido = { cor: '#ffffff', relevo: .3, grao: 2.6, contorno: .9, borda: '#ffffff', lustro: .5 };
export const glsl = (c: string) => { const k = new THREE.Color(c); return `vec3(${k.r.toFixed(3)}, ${k.g.toFixed(3)}, ${k.b.toFixed(3)})`; };
/** Cromossomo com trechos coloridos, para se ver o que saiu, repetiu, virou ou trocou de lugar. */
export function cromossomoDeFaixas(v: Vivo, cima: number, baixo: number, faixas: readonly (readonly [number, string])[], p?: Peca) {
  let ini = 0; const pinta = faixas.map(([ate, cor], i) => { const t = `${i ? 'cor = mix(cor, ' : 'cor = ('}${glsl(cor)} * (.85 + .3 * g.r)${i ? `, step(${ini.toFixed(3)}, vUv.x))` : ')'};`; ini = ate; return t; }).join(' ');
  return v.malha(formaDeCromossomo(cima, baixo), { ...PELE_CROMO, pinta }, p);
}
