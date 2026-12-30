import * as THREE from 'three';
import { v3, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { malhasDoOrgao, type NomeDoOrgao } from './orgaos';

const { sin, cos } = Math;
export type Pe = readonly [x: number, z: number, tamanho?: number, giro?: number];

/**
 * Muitas cópias de uma planta com o pé em `y`, cada malha num desenho só: uma
 * mata de doze árvores soltas pesaria doze vezes no iPad. `raiz` é a parte da
 * altura que fica enterrada, porque os modelos trazem as raízes expostas.
 */
export function bosque(v: Vivo, nome: NomeDoOrgao, D: number, pes: readonly Pe[], y: number, o: Partial<OpcoesDoTecido> = {}, raiz = 0, tinta?: (i: number) => string) {
  const M = malhasDoOrgao(nome, D), b = new THREE.Box3(); for (const { g } of M) { g.computeBoundingBox(); b.union(g.boundingBox!); }
  const alto = b.max.y - b.min.y, q = new THREE.Object3D(), g0 = v.grupoVazio();
  const I = M.map(({ g, m }) => { g.translate(0, -b.min.y - raiz * alto, 0); const folha = m.map && (m.transparent || m.alphaTest > 0);
    return v.muitas(g, { cor: '#' + m.color.getHexString(), relevo: .05, grao: 2, contorno: .18, borda: '#fff4d8', lustro: .12, luz: .04, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, ...o, ...(folha ? { opaco: .99, denso: true, pinta: `float recorte = texture2D(mapa, vUv).a; if (recorte < .35) discard; alfa = 1.; ${o.pinta ?? ''}` } : {}) }, pes.length, (i, _, c) => { if (tinta) c.set(tinta(i)); }, { pai: g0 }); });
  const passo = (t: number, cresce: number | ((i: number) => number) = 1) => { pes.forEach(([x, z, k = 1, giro = 0], i) => {
    const u = typeof cresce === 'number' ? cresce : cresce(i), e = Math.max(.0001, k * u); q.position.set(x, y, z); q.rotation.set(sin(t * .7 + i * 1.9) * .012, giro, sin(t * .55 + i * 2.7) * .016); q.scale.setScalar(e); q.updateMatrix(); for (const m of I) m.setMatrixAt(i, q.matrix);
  }); for (const m of I) m.instanceMatrix.needsUpdate = true; };
  passo(0); return { passo, alto: alto * (1 - raiz), g: g0, malhas: I };
}

/** Pés espalhados num retângulo do chão, sem cair uns sobre os outros. */
export function espalha(v: Vivo, n: number, x: readonly [number, number], z: readonly [number, number], longe: number, k: readonly [number, number] = [.8, 1.2]): Pe[] {
  const r: Pe[] = []; for (let i = 0; i < n * 40 && r.length < n; i++) { const a = v.entre(...x), b = v.entre(...z); if (r.every(p => Math.hypot(p[0] - a, p[1] - b) > longe)) r.push([a, b, v.entre(...k), v.entre(0, 6.28)]); } return r;
}

/** Tufos de capim: secos como no modelo, ou tingidos de verde. */
export const capinzal = (v: Vivo, pes: readonly Pe[], y: number, D = 1.5, cores: readonly string[] = ['#ffffff']) => bosque(v, 'capim-seco', D, pes, y, { contorno: .05, relevo: 0, lustro: .02 }, .06, i => cores[i % cores.length]);

/** Bolinhas que correm de um lugar a outro: açúcar, gás, nutriente. `rota(i, u)` diz onde a i-ésima está. */
export function corrente(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, tam: number, rota: (i: number, u: number) => THREE.Vector3, ritmo = .12) {
  const q = new THREE.Object3D(), m = v.muitas(g, o, n, () => {}), fase = Array.from({ length: n }, (_, i) => (i + v.sorte() * .7) / n);
  return (t: number, forca = 1) => { for (let i = 0; i < n; i++) { const u = (fase[i] + t * ritmo) % 1; q.position.copy(rota(i, u)); q.rotation.set(t * .6 + i, t * .4 + i * 2, 0); q.scale.setScalar(Math.max(.0001, tam * forca * Math.min(1, u * 8, (1 - u) * 8))); q.updateMatrix(); m.setMatrixAt(i, q.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Ponto num círculo do chão, para montes e rodas. */
export const roda = (cx: number, cz: number, r: number, a: number, y: number) => v3(cx + cos(a) * r, y, cz + sin(a) * r);
