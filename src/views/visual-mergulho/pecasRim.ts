import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bola } from './pecasCelula';
import { bolinhas, nuvem } from './pecasMembrana';
import { malhasDoOrgao, type NomeDoOrgao } from './orgaos';
import { suave, v3, type Peca, type Vivo } from './vivo';

export const COR = { agua: '#7cc8f2', glicose: '#ffb347', sal: '#fff4d2', ureia: '#b6e06a', secreta: '#e78bff' } as const;
export const gotaDeAgua = (k = 1) => bolinhas([[0, 0, 0, .5], [.45, .35, 0, .3], [-.45, .35, 0, .3]]).scale(k, k, k);

/** Rins com os vasos e os ureteres. A tinta crua do modelo é vermelho puro: aqui ela perde saturação até virar carne. */
export function rins(v: Vivo, diagonal: number) {
  for (const { g, m } of malhasDoOrgao('rins', diagonal)) v.malha(g, { cor: '#f0dcd4', relevo: .05, grao: 1.2, contorno: .5, borda: '#ffb8a0', lustro: .55, mapa: m.map, mapaRelevo: m.normalMap,
    pinta: `float cinza = dot(cor, vec3(.4, .4, .2)); cor = mix(cor, vec3(cinza) * vec3(1.5, .9, .78), .42); float pulso = pow(.5 + .5 * sin(vP.y * .9 + tempo * 4.4), 14.) * smoothstep(1.5, .9, abs(vP.x)); aceso += pulso * .35;` });
}
/** Rim em corte. Artéria e veia chegam sem textura: a cor é daqui. */
export function rimAberto(v: Vivo, diagonal: number) {
  const VASO: Record<string, [string, string]> = { Maya_2018red: ['#b8302a', '#7d1a1c'], Maya_2018blue: ['#5a5f9c', '#3b3c72'] };
  for (const { g, m } of malhasDoOrgao('rim-aberto', diagonal)) { const c = VASO[m.name]; v.malha(g, c ? { cor: c[0], mancha: c[1], manchas: .4, relevo: .14, grao: 2, contorno: .55, borda: '#ffc4b0', lustro: .55 } : { cor: '#f4e2da', relevo: .06, grao: 1.4, contorno: .45, borda: '#ffc4ac', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap }); }
}
/** Cápsula aberta com o novelo de capilares dentro. Devolve o vaso, de onde saem os pontos do filtrado. */
export function corpusculo(v: Vivo, diagonal: number) {
  let vaso!: THREE.BufferGeometry;
  for (const { g, m } of malhasDoOrgao('corpusculo', diagonal)) {
    if (m.name === 'Mat_1') { vaso = g; v.casca(g, { cor: '#d8322a', mancha: '#9c1c1c', manchas: .4, relevo: .1, grao: 1.4, opaco: .42, contorno: .9, borda: '#ffab94', lustro: .7, afina: 1.6, forma: 'vec3 forma(vec3 p) { float k = pow(.5 + .5 * sin(tempo * 5.2 + p.x * .5), 6.); return p + normalize(p) * k * .05; }' }); }
    else v.malha(g, { cor: m.map ? '#f6dcd6' : '#d99a98', relevo: .05, grao: 1.8, contorno: .4, borda: '#ffd6c8', lustro: .4, mapa: m.map, lado: THREE.DoubleSide });
  }
  return vaso;
}
/** Bicho de modelo pronto, com pelo e nadadeira recortados pela transparência da textura. */
export function bicho(v: Vivo, nome: NomeDoOrgao, diagonal: number, p: Peca, forma?: string) {
  const g0 = v.grupoVazio(p); for (const { g, m } of malhasDoOrgao(nome, diagonal)) { if (!m.map) continue; const folha = m.transparent || m.alphaTest > 0 || nome === 'peixe'; v.malha(g, { cor: '#ffffff', relevo: .03, grao: 2, contorno: nome === 'capivara' ? .04 : .35, borda: '#ffe9cf', lustro: nome === 'capivara' ? .06 : .3, luz: nome === 'capivara' ? .3 : .08, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, forma, ...(folha ? { opaco: .99, denso: true, pinta: 'float a = texture2D(mapa, vUv).a; if (a < .3) discard; alfa = a;' } : {}) }, { pai: g0 }); }
  return g0;
}

/** Tubo cujo calibre muda ao longo do caminho: o ramo fino da alça é mesmo mais fino. */
function tuboDeCalibre(c: THREE.Curve<THREE.Vector3>, raio: (u: number) => number, passos: number, lados: number) {
  const f = c.computeFrenetFrames(passos, false), pos: number[] = [], uv: number[] = [], ix: number[] = [], p = v3();
  for (let i = 0; i <= passos; i++) { const u = i / passos; c.getPointAt(u, p); for (let j = 0; j <= lados; j++) { const a = j / lados * Math.PI * 2, r = raio(u); pos.push(p.x + (f.normals[i].x * Math.cos(a) + f.binormals[i].x * Math.sin(a)) * r, p.y + (f.normals[i].y * Math.cos(a) + f.binormals[i].y * Math.sin(a)) * r, p.z + (f.normals[i].z * Math.cos(a) + f.binormals[i].z * Math.sin(a)) * r); uv.push(u, j / lados); if (i < passos && j < lados) { const q = i * (lados + 1) + j; ix.push(q, q + 1, q + lados + 1, q + 1, q + lados + 2, q + lados + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

const CAMINHO: [number, number, number][] = [[-5.2, 3.7, 0], [-4.5, 3.5, .1], [-3.9, 4.6, .5], [-3.2, 5.1, -.2], [-2.9, 3.9, -.6], [-3.3, 2.7, .1], [-2.6, 2, .7], [-1.9, 3, .4], [-1.9, 4.4, -.3], [-1.1, 4.7, -.5], [-.8, 3.4, 0], [-.9, 1.8, .1], [-.9, 0, 0], [-.9, -2.4, 0], [-.9, -5, 0], [-.85, -7, 0], [-.3, -7.9, 0], [.3, -7, 0], [.35, -5, 0], [.35, -2.4, 0], [.35, 0, 0], [.4, 2, 0], [.5, 3.6, -.3], [1.1, 4.8, -.4], [1.8, 4.1, .3], [1.5, 3, .6], [2.2, 2.4, .1], [2.9, 3.3, -.4], [3.4, 4.3, 0], [4.1, 3.6, 0], [4.2, 2, 0], [4.2, -1, 0], [4.2, -5, 0], [4.2, -9.4, 0]];
/** O néfron inteiro, desenhado como caminho: cápsula, contorcido, alça, distal e ducto coletor. */
export function nefron(v: Vivo) {
  const c = new THREE.CatmullRomCurve3(CAMINHO.map(p => v3(...p)), false, 'centripetal'), N = 900, total = c.getLength(), soma = c.getLengths(N), emU = (i: number) => soma[Math.round(i / (CAMINHO.length - 1) * N)] / total, M = { desce: emU(11), volta: emU(16), sobe: emU(19), distal: emU(22), coletor: emU(29) };
  const degrau = (u: number, a: number, b = .012) => suave((u - a + b) / (2 * b)), raio = (u: number) => .46 - .26 * degrau(u, M.desce) + .17 * degrau(u, M.sobe) + .05 * degrau(u, M.distal) + .16 * degrau(u, M.coletor), L = Array.from({ length: N + 1 }, (_, i) => c.getPointAt(i / N));
  const em = (u: number, p = v3()) => { const x = Math.min(1, Math.max(0, u)) * N, i = Math.min(N - 1, Math.floor(x)); return p.copy(L[i]).lerp(L[i + 1], x - i); };
  const PAREDE = { cor: '#e8a878', mancha: '#c9715c', manchas: .5, relevo: .2, grao: 1.6, opaco: .2, contorno: .95, borda: '#ffe0bf', lustro: .5, afina: 1.7 };
  v.casca(tuboDeCalibre(c, raio, 760, 22), PAREDE);
  const nuc: [number, number][] = []; for (let u = .012; u < .99; u += .0085) for (let a = 0; a < 5; a++) nuc.push([u, a * 1.2566 + u * 190]);
  const F = c.computeFrenetFrames(N, false); v.muitas(bola(.075, 4), { cor: '#8a3f78', relevo: .15, grao: 2, contorno: .5 }, nuc.length, (i, o) => { const [u, a] = nuc[i], k = Math.round(u * N), r = raio(u) * .9; em(u, o.position).addScaledVector(F.normals[k], Math.cos(a) * r).addScaledVector(F.binormals[k], Math.sin(a) * r); o.scale.setScalar(.55 + raio(u)); });
  // Cápsula e novelo, em escala menor: o corpúsculo de perto já foi visto no ato anterior.
  const cap = new THREE.SphereGeometry(1.25, 48, 32); v.casca(cap, { ...PAREDE, opaco: .16 }, { em: [-6.3, 3.9, 0] });
  const novelo = Array.from({ length: 90 }, (_, i) => { const a = i / 90 * 6.283, r = .56 + .2 * Math.sin(a * 11); return v3(-6.35 - Math.cos(a * 7) * r * (.75 + .35 * Math.cos(a * 4)), 3.95 + Math.cos(a / 2) * .62 + Math.sin(a * 9) * .2, Math.sin(a * 7) * r); }), VASO = { cor: '#c8302a', relevo: .1, grao: 2, contorno: .7, borda: '#ffb0a0', lustro: .6 };
  v.tubo([v3(-9.6, 5.6, -.4), v3(-8.1, 5.1, -.2), ...novelo, v3(-7.2, 2.9, .3), v3(-6.2, 2, .6), v3(-5, 2, .9)], .13, VASO, {}, 620, 10);
  // Um vaso só, do contorcido à alça e de volta: o que o túbulo devolve entra logo ao lado.
  const helice = (de: number, ate: number, voltas: number, fase: number, r: number) => Array.from({ length: Math.round(voltas * 9) }, (_, i) => { const u = de + (ate - de) * i / (Math.round(voltas * 9) - 1), k = Math.round(u * N), a = fase + i / 9 * 6.283; return em(u).addScaledVector(F.normals[k], Math.cos(a) * r).addScaledVector(F.binormals[k], Math.sin(a) * r); });
  const desce = (x: number, z: number, y0: number, y1: number) => Array.from({ length: 9 }, (_, i) => v3(x + Math.sin(i * 1.4) * .1, y0 + (y1 - y0) * i / 8, z + Math.cos(i * 1.9) * .12)), vias = [0, 3.1].map((fase, i) => [v3(-5, 2, .9 - i * 1.6), ...helice(.035, M.desce - .02, 7, fase, .78), ...desce(-1.75 - i * .28, .35 - i * .8, 1, -7.4), v3(-.3, -8.9, 0), ...desce(1.15 + i * .28, .35 - i * .8, -7.4, 1), ...helice(M.distal + .02, M.coletor - .02, 5, fase, .78), v3(5.4, 5, i - .5), v3(7.6, 6.2, i - .5)]);
  for (const p of vias) v.tubo(p, .13, { ...VASO, cor: '#ffffff', pinta: 'cor = mix(vec3(.78, .15, .11), vec3(.33, .17, .56), smoothstep(.12, .8, vUv.x));' }, {}, 900, 9);
  return { em, M, raio };
}

/** Moléculas que correm pelo túbulo e saem dele onde `sai` manda; 1 vai até a urina. */
export function corrente(v: Vivo, n: ReturnType<typeof nefron>, g: THREE.BufferGeometry, cor: string, quantas: number, sai: (s: number) => number, luz = .7) {
  const m = nuvem(v, g, cor, quantas, luz), d = Array.from({ length: quantas }, () => ({ u: v.sorte(), e: sai(v.sorte()), j: v.naEsfera(v.sorte() * .62), a: v.naEsfera() }));
  return (t: number, forca = 1) => m(t, (i, p) => { const x = d[i], fim = x.e + .035, u = (x.u * fim + t * .011) % fim; if (u < x.e || x.e >= 1) { n.em(u, p).addScaledVector(x.j, n.raio(u)); return forca * Math.min(1, u * 40); } const k = (u - x.e) / .035; n.em(x.e, p).addScaledVector(x.a, k * 1.25); return forca * (1 - k * k); });
}

/** ADH: nove aminoácidos, seis em anel e três numa cauda. */
export const formaDoADH = () => mergeGeometries([...Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.047) * .3, Math.sin(i * 1.047) * .3, 0]), [.52, .1, .08], [.72, .02, -.04], [.92, .12, .06]].map(([x, y, z]) => { const g = new THREE.IcosahedronGeometry(.15, 3); g.translate(x, y, z); return g; }))!;
/** Ovo: a forma é mesmo uma curva girada, mais bojuda embaixo. */
export function formaDoOvo(r = 1) { return new THREE.LatheGeometry(Array.from({ length: 41 }, (_, i) => { const a = i / 40 * Math.PI, y = -Math.cos(a); return new THREE.Vector2(Math.max(1e-3, Math.sin(a) * r * .76 * (1 - y * .14)), y * r); }), 48); }
