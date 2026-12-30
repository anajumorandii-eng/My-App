import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { v3, type Vivo } from './vivo';
import { espalhar } from './pecasSangue';
import { malhasDoOrgao } from './orgaos';

const AB = 24, ES = 12;
export const noAbdome = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(AB), noEstomago = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(ES);
/** Tronco com o estômago e o intestino abertos. O colo se aperta em ondas lentas, da direita para a esquerda do corpo. */
export function abdome(v: Vivo) {
  const forma = `vec3 forma(vec3 p) { float baixo = smoothstep(${(-.05 * AB).toFixed(2)}, ${(-.12 * AB).toFixed(2)}, p.y); vec3 c = vec3(0., p.y, 0.); float k = sin(tempo * .9 + p.x * 1.1 + p.y * .9) * .014 * baixo + sin(tempo * 1.35) * .008 * (1. - baixo); return c + (p - c) * (1. + k); }`;
  for (const { g, m } of malhasDoOrgao('abdome', AB)) v.malha(g, { cor: '#ffffff', relevo: .03, grao: 1.2, contorno: .45, borda: '#ffc4ac', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, forma });
}
/** Estômago com as camadas à mostra. A onda desce do corpo ao piloro, a cada poucos segundos. */
export function estomago(v: Vivo) {
  const desce = { value: 0 }, forma = `uniform float desce; vec3 forma(vec3 p) { float s = p.y + p.x * .35, k = exp(-pow((s - mix(2.2, -2.6, desce)) / .55, 2.)) * smoothstep(0., .12, desce) * smoothstep(1., .86, desce) * smoothstep(-2.2, -1., p.x + 1.4); vec3 c = vec3(.9, p.y, 0.); p.xz = c.xz + (p.xz - c.xz) * (1. - .13 * k); return p; }`;
  for (const { g, m } of malhasDoOrgao('estomago', ES)) { g.rotateY(-Math.PI / 2); v.malha(g, { cor: '#f2dcd4', relevo: .12, grao: 1.8, contorno: .5, borda: '#ffb9a2', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, uniforms: { desce }, forma }); }
  return desce;
}

/** Gota de gordura vestida de sais biliares: a cabeça que gosta de água fica para fora. */
export function gotaComBile(n = 46) {
  const gota = new THREE.IcosahedronGeometry(1, 8), sais = mergeGeometries(espalhar(n).map(d => { const g = new THREE.IcosahedronGeometry(.13, 2); g.translate(d.x * 1.06, d.y * 1.06, d.z * 1.06); return g; }))!; return { gota, sais };
}

/** Uma vilosidade: dedo de base larga e ponta redonda, com a pele ondulada. */
export function formaDaVilosidade(alto: number, raio: number, aneis = 60, lados = 40) {
  const perfil = Array.from({ length: aneis + 1 }, (_, i) => { const u = i / aneis, corpo = raio * (1 + .55 * Math.pow(1 - u, 5)), fim = u > .82 ? Math.sqrt(Math.max(0, 1 - ((u - .82) / .18) ** 2)) : 1; return new THREE.Vector2(Math.max(1e-3, corpo * fim), u * alto); });
  return new THREE.LatheGeometry(perfil, lados);
}
