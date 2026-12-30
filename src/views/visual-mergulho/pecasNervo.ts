import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bola } from './pecasCelula';
import { sorteio } from './ruido';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';

/** Tubo que afina da raiz à ponta; `uv.x` guarda a distância até o corpo, por onde o impulso corre. */
export function ramo(pontos: THREE.Vector3[], r0: number, r1: number, desde: number, passos = 26, lados = 7) {
  const c = new THREE.CatmullRomCurve3(pontos), g = new THREE.TubeGeometry(c, passos, 1, lados, false), p = g.attributes.position, uv = g.attributes.uv, L = c.getLength(), q = v3();
  for (let i = 0; i <= passos; i++) { const u = i / passos, m = c.getPointAt(u), r = (r0 + (r1 - r0) * Math.pow(u, .7)) * (1 + .13 * Math.sin(u * 19 + desde * 5)); for (let k = 0; k <= lados; k++) { const j = i * (lados + 1) + k; q.fromBufferAttribute(p, j).sub(m).multiplyScalar(r).add(m); p.setXYZ(j, q.x, q.y, q.z); uv.setXY(j, desde + u * L, k / lados); } }
  return { g, fim: c.getPointAt(1), rumo: c.getTangentAt(1), ate: desde + L };
}

/** Neurônio inteiro: corpo em estrela, dendritos que se dividem e um axônio só. */
export function formaDoNeuronio(semente: number, o: { dendritos?: number; alcance?: number; axonio?: THREE.Vector3[]; corpo?: number } = {}) {
  const s = sorteio(semente), e = (a: number, b: number) => a + (b - a) * s(), R = o.corpo ?? .75, partes: THREE.BufferGeometry[] = [], pontas: THREE.Vector3[] = [], saidas: { d: THREE.Vector3; r: number }[] = [];
  const cresce = (de: THREE.Vector3, rumo: THREE.Vector3, r: number, desde: number, nivel: number) => {
    const L = (o.alcance ?? 2.2) * e(.65, 1.15) * Math.pow(.74, nivel), pts = [de.clone()], d = rumo.clone(), p = de.clone();
    for (let i = 0; i < 4; i++) { d.add(v3(e(-.36, .36), e(-.36, .36), e(-.36, .36))).normalize(); p.addScaledVector(d, L / 4); pts.push(p.clone()); }
    const t = ramo(pts, r, r * .5, desde, 18 - nivel * 3, 7 - nivel); partes.push(t.g);
    if (nivel < 3) { const n = nivel === 0 ? 3 : 2; for (let i = 0; i < n; i++) cresce(t.fim, t.rumo.clone().add(v3(e(-.85, .85), e(-.85, .85), e(-.85, .85))).normalize(), r * .52, t.ate, nivel + 1); } else pontas.push(t.fim);
  };
  const N = o.dendritos ?? 7; for (let i = 0; i < N; i++) { const y = 1 - (i + .5) / N * 2, q = Math.sqrt(1 - y * y), a = i * 2.4 + semente, d = v3(Math.cos(a) * q, y, Math.sin(a) * q); if (o.axonio && d.dot(o.axonio[1].clone().sub(o.axonio[0]).normalize()) > .75) continue; saidas.push({ d, r: e(.16, .24) * R / .75 }); cresce(d.clone().multiplyScalar(R * .82), d, saidas[saidas.length - 1].r, R, 0); }
  if (o.axonio) { const d = o.axonio[1].clone().sub(o.axonio[0]).normalize(); saidas.push({ d, r: .2 }); partes.push(ramo([d.clone().multiplyScalar(R * .8), ...o.axonio.slice(1)], .17, .1, R, 90, 9).g); }
  // O corpo se estica em direção a cada ramo: sem isso os dendritos parecem espetados numa bola.
  const c = bola(R, 26), p = c.attributes.position, q = v3(), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i).normalize(); let k = .88; for (const x of saidas) k += .42 * Math.exp((q.dot(x.d) - 1) * 16); q.multiplyScalar(R * k); p.setXYZ(i, q.x, q.y, q.z); } c.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); c.computeVertexNormals();
  const cru = (g: THREE.BufferGeometry) => g.toNonIndexed(); return { g: mergeGeometries([cru(c), ...partes.map(cru)]), pontas };
}

/** Pele do neurônio. `disparo` põe um pulso a `frente` unidades do corpo. */
export const PELE_NERVO = (cor = '#5a86e8'): OpcoesDoTecido => ({ cor, mancha: '#7a5ad0', manchas: .5, relevo: .28, grao: .9, pele: [.4, .5, .1, 0], contorno: 1.15, borda: '#a9c6ff', lustro: .45, afina: 2.1 });
export function neuronio(v: Vivo, g: THREE.BufferGeometry, o: Partial<OpcoesDoTecido> = {}, p?: Peca) {
  const u = { frente: { value: -9 }, largo: { value: .55 }, ritmo: { value: 0 }, defase: { value: 0 } };
  const m = v.malha(g, { ...PELE_NERVO(), ...o, uniforms: u, cabeca: 'uniform float frente, largo, ritmo, defase;', pinta: 'float ca = ritmo > 0. ? mod(vUv.x - tempo * 2.6 * ritmo + defase, 9.) - 4.5 : vUv.x - frente; float pu = exp(-pow(ca / largo, 2.)); cor = mix(cor, vec3(1., .5, .1), pu); aceso += pu * 1.05;' }, p);
  return Object.assign(m, { u });
}
