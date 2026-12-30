import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { feixeDeTubos } from './pecasFungos';
import { caixa } from './pecasPlanta';
import { NUCLEO } from './pecasMicrobios';

const { sin, cos, PI } = Math;
export const CEL_VERDE: OpcoesDoTecido = { cor: '#a4d870', mancha: '#7ab84a', manchas: .3, relevo: .08, grao: 1.2, opaco: .34, denso: true, contorno: 1, borda: '#f0ffd0', lustro: .7 };
export const CLOROPLASTO: OpcoesDoTecido = { cor: '#3fa53c', mancha: '#1f7432', manchas: .5, relevo: .2, grao: 4, contorno: .8, borda: '#d8ffa0', lustro: .6 };
const FRENTE = v3(1, 0, 0);
/** Anterozoides: corpo em saca-rolhas e flagelos longos, sempre apontados para onde nadam. `rota(i, u)` dá o caminho. */
export function nadadores(v: Vivo, n: number, tam: number, rota: (i: number, u: number) => THREE.Vector3, ritmo = .08, cor = '#e8ff9a') {
  const g = v.grupoVazio(), corpo = Array.from({ length: 26 }, (_, k) => { const u = k / 25; return v3((u - .5) * 1.1, cos(u * 11) * .16 * (1 - u * .6), sin(u * 11) * .16 * (1 - u * .6)); }), rabo = (s: number) => Array.from({ length: 12 }, (_, k) => { const u = k / 11; return v3(.4 - u * 2.4, s * (.12 + .32 * sin(u * 5)), s * .1 * cos(u * 6)); });
  const molde = feixeDeTubos(v, [corpo, rabo(1), rabo(-1)], (i, u) => i ? .04 : .17 * (1 - .55 * u), { cor }, undefined, 34, 7), geo = molde.geometry; molde.removeFromParent();
  const m = v.muitas(geo, { cor, luz: .3, contorno: .9, borda: '#ffffff', relevo: 0, lustro: .6, forma: 'vec3 forma(vec3 p) { float k = smoothstep(-.3, -2., p.x); p.y += .3 * k * sin(tempo * 9. + p.x * 4.); p.z += .3 * k * cos(tempo * 9. + p.x * 4.); return p; }' }, n, () => {}, { pai: g }), o = new THREE.Object3D(), d = v3();
  return (t: number) => { for (let i = 0; i < n; i++) { const u = (i * .618 + t * ritmo) % 1, a = rota(i, u); d.copy(rota(i, Math.min(1, u + .01))).sub(a); if (d.lengthSq() < 1e-8) d.copy(FRENTE); o.position.copy(a); o.quaternion.setFromUnitVectors(FRENTE, d.normalize()); o.scale.setScalar(tam * Math.min(1, u * 9) * Math.min(1, (1 - u) * 14 + .001)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Arquegônio aberto: vaso de células com pescoço oco e a oosfera no fundo. A boca fica no alto. */
export function arquegonio(v: Vivo, h: number, p: Peca) {
  const G = v.grupoVazio(p), raio = (u: number) => h * (u < .42 ? .19 + .1 * sin(u / .42 * PI * .9 + .25) : .105 + .03 * (u > .9 ? (u - .9) * 10 : 0)), c = caixa(1, 1, 1, .5, 7), pos: { p: THREE.Vector3; a: number; e: number }[] = [];
  for (let k = 0; k < 13; k++) { const u = k / 12, r = raio(u), m = u < .42 ? 12 : 7; for (let j = 0; j < m; j++) { const a = (j + (k % 2) * .5) / m * PI * 2; if (sin(a) > .42) continue; pos.push({ p: v3(cos(a) * r, (u - .38) * h, sin(a) * r), a, e: r * PI * 2 / m }); } }
  v.muitas(c, { ...CEL_VERDE, opaco: .8 }, pos.length, (i, o) => { const q = pos[i]; o.position.copy(q.p); o.rotation.y = -q.a; o.scale.set(h * .075, h * .082, q.e * .95); }, { pai: G }); const oos = v.malha(bola(h * .15, 34), { cor: '#ffc24a', mancha: '#ff8a3a', manchas: .5, contorno: .9, borda: '#fff4d0', lustro: 1, luz: .25, relevo: .1 }, { pai: G, em: [0, -h * .2, 0] }); v.malha(bola(h * .055, 20), { ...NUCLEO }, { pai: G, em: [0, -h * .18, h * .115] });
  return { G, oos, boca: () => G.localToWorld(v3(0, h * .62, 0)), fundo: () => G.localToWorld(v3(0, -h * .2, 0)) };
}
/** Esporângio de samambaia: cápsula com o ânulo, a mola que estala e arremessa os esporos. */
export function esporangio(v: Vivo, r: number, p: Peca, aberto = false) {
  const G = v.grupoVazio(p); v.malha(new THREE.SphereGeometry(r, 40, 30, 0, PI * 2, aberto ? PI * .3 : 0, aberto ? PI * .7 : PI), { cor: '#d89a4a', mancha: '#a8642a', manchas: .5, opaco: aberto ? .6 : .9, denso: true, contorno: .9, borda: '#ffe8c0', lustro: .8, relevo: .15, lado: THREE.DoubleSide }, { pai: G, escala: [1, 1, .72], ordem: 3 });
  v.muitas(caixa(1, 1, 1, .5, 6), { cor: '#8a3a18', mancha: '#5a1e0a', manchas: .5, contorno: .7, borda: '#ffc890', lustro: .9, relevo: .1 }, 17, (i, o) => { const a = -PI * .42 + i / 16 * PI * (aberto ? 1.05 : 1.35), R = r * (aberto && i > 10 ? 1.03 + (i - 10) * .05 : 1.03); o.position.set(cos(a) * R, sin(a) * R, 0); o.rotation.z = a; o.scale.set(r * .2, r * .26, r * .4); }, { pai: G }); v.malha(new THREE.CylinderGeometry(r * .13, r * .16, r * 1.1, 14, 4), { cor: '#a8c86a', mancha: '#7a9a4a', manchas: .4, contorno: .7 }, { pai: G, em: [-r * .2, -r * 1.45, 0], gira: [0, 0, -.12] }); return G;
}
/** Protalo: lâmina em coração, de uma camada de células, com rizoides embaixo. */
export function protalo(v: Vivo, D: number, p: Peca) {
  const G = v.grupoVazio(p), g = new THREE.PlaneGeometry(2, 2, 130, 130); v.malha(g, { cor: '#6ac83a', mancha: '#2e8a24', manchas: .5, opaco: .99, denso: true, lado: THREE.DoubleSide, contorno: .35, borda: '#e8ffc0', lustro: .22, luz: .06, relevo: .1, forma: `vec3 forma(vec3 p) { float r = length(p.xy); return vec3(p.xy, .22 * r * r * (1. + .4 * sin(atan(p.y, p.x) * 3.)) - .12 * exp(-p.x * p.x * 14.)) * ${(D / 2).toFixed(3)}; }`,
    pinta: 'vec2 q = vG.xy * vec2(1.05, 1.) + vec2(0., .16); float x = abs(q.x), c = q.y - .62 * sqrt(x) * 1.05; if (q.x * q.x + c * c > .74) discard; vec2 h = vG.xy * 19.; h.x += step(1., mod(h.y, 2.)) * .5; vec2 f = abs(fract(h) - .5); float par = smoothstep(.4, .49, max(f.x, f.y)); cor = mix(cor, vec3(.86, 1., .62), par * .6); cor *= 1. - .3 * exp(-vG.x * vG.x * 30.);' }, { pai: G });
  feixeDeTubos(v, Array.from({ length: 34 }, (_, i) => { const x = .22 * sin(i * 2.4) * D / 2, y = (-.75 + .5 * ((i * .618) % 1)) * D / 2; return [v3(x, y, -.03), v3(x * 1.2, y - .06 * D, -.09 * D), v3(x * 1.5 + .04 * D * sin(i), y - .1 * D, -.2 * D)]; }), () => D * .005, { cor: '#c8a878', contorno: .5, borda: '#fff0d8' }, { pai: G }, 14, 6); return G;
}
/** Feixe de xilema e floema em pé: tubos abertos na frente, com reforço em anel no xilema. */
export function feixeVascular(v: Vivo, h: number, xil: readonly (readonly [number, number, number])[], flo: readonly (readonly [number, number, number])[], p: Peca) {
  const G = v.grupoVazio(p), tubo = new THREE.CylinderGeometry(1, 1, h, 40, 1, true, PI * .2, PI * 1.6); v.muitas(tubo, { cor: '#8ac0e8', mancha: '#5a94c8', manchas: .3, lado: THREE.DoubleSide, contorno: .8, borda: '#f0faff', lustro: .5, relevo: .1 }, xil.length, (i, o) => { const [x, z, r] = xil[i]; o.position.set(x, 0, z); o.scale.set(r, 1, r); }, { pai: G });
  const nA = Math.round(h / .2), anel = new THREE.TorusGeometry(1, .1, 10, 44, PI * 1.6); anel.rotateX(PI / 2); anel.rotateY(-PI * .7); v.muitas(anel, { cor: '#c8743a', mancha: '#8a4418', manchas: .5, contorno: .6, borda: '#ffe0c0', lustro: .5 }, nA * xil.length, (i, o) => { const [x, z, r] = xil[i % xil.length]; o.position.set(x, (Math.floor(i / xil.length) / nA - .5) * h + .05, z); o.scale.set(r * .97, .6, r * .97); }, { pai: G });
  v.muitas(tubo, { cor: '#f0b04c', mancha: '#d88a28', manchas: .3, lado: THREE.DoubleSide, contorno: .8, borda: '#fff4d8', lustro: .5, relevo: .1 }, flo.length, (i, o) => { const [x, z, r] = flo[i]; o.position.set(x, 0, z); o.scale.set(r, 1, r); }, { pai: G }); const nP = Math.round(h / 1.15), placa = new THREE.CylinderGeometry(1, 1, .05, 36); v.muitas(placa, { cor: '#fff0c8', opaco: .99, denso: true, contorno: .6, lustro: .4, pinta: 'vec2 q = fract(vG.xz * 2.6) - .5; if (length(q) < .26) discard;' }, nP * flo.length, (i, o) => { const [x, z, r] = flo[i % flo.length], k = Math.floor(i / flo.length); o.position.set(x, (k / nP - .5) * h + .5 + (i % flo.length) * .23, z); o.scale.set(r * .97, 1, r * .97); }, { pai: G }); return G;
}
/** Parênquima em volta de um feixe: células em cilindro, abertas na frente para se ver o miolo. */
export function parenquima(v: Vivo, h: number, r0: number, r1: number, p: Peca, o: Partial<OpcoesDoTecido> = {}) {
  const l: THREE.Vector3[] = []; for (let r = r0; r <= r1; r += .36) for (let y = 0; y < h; y += .5) { const n = Math.round(r * PI * 2 / .4); for (let k = 0; k < n; k++) { const a = (k + (Math.round(y * 2) % 2) * .5) / n * PI * 2; if (sin(a) > .3) continue; l.push(v3(cos(a) * r, y - h / 2 + (k % 2) * .12, sin(a) * r)); } }
  return v.muitas(caixa(.38, .48, .36, .5, 6), { ...CEL_VERDE, opaco: .85, ...o }, l.length, (i, q, c) => { q.position.copy(l[i]); q.rotation.y = -Math.atan2(l[i].z, l[i].x); c.setScalar(v.entre(.86, 1.1)); }, p);
}
/** Junta geometrias num só molde, cada uma com a cor dela, para sair uma cópia só por peça. */
export function molde(partes: readonly (readonly [THREE.BufferGeometry, string])[]) {
  const P: number[] = [], N: number[] = [], C: number[] = [], U: number[] = [], I: number[] = [], c = new THREE.Color();
  for (const [g, cor] of partes) { const b = P.length / 3, p = g.attributes.position, n = g.attributes.normal; c.set(cor); for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(c.r, c.g, c.b); U.push(0, 0); } if (g.index) for (let i = 0; i < g.index.count; i++) I.push(b + g.index.getX(i)); else for (let i = 0; i < p.count; i++) I.push(b + i); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}
/** Pólen de pinheiro: o grão e os dois sacos de ar que o deixam boiar no vento. */
export const polenDePinho = () => { const saco = (s: number) => { const g = new THREE.SphereGeometry(.62, 26, 20); g.scale(.85, .8, 1); g.translate(s * .92, .42, 0); return g; }, g = new THREE.SphereGeometry(.85, 30, 22); g.scale(1.1, .85, 1); return molde([[g, '#ffb83a'], [saco(1), '#fff0b8'], [saco(-1), '#fff0b8']]); };
/** Semente de pinheiro com a asa de papel que a faz girar na queda. */
export const sementeAlada = () => { const g = new THREE.SphereGeometry(.34, 24, 18); g.scale(1.25, .55, .85); const asa = new THREE.SphereGeometry(1, 40, 10), p = asa.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setXYZ(i, 1.15 + x * 1.15, p.getY(i) * .035 + .08 * Math.sin(x * 2), z * (.34 + .16 * x) + .12 * x); } asa.computeVertexNormals(); return molde([[g, '#4a2412'], [asa, '#d8a060']]); };
export const POLEN: OpcoesDoTecido = { cor: '#ffffff', pintado: true, contorno: .7, borda: '#fffbe0', lustro: .6, relevo: .3, grao: 6, luz: .12 };
/** Óvulo aberto: os envoltórios em camadas, a micrópila no alto e o saco embrionário no meio. */
export function ovulo(v: Vivo, h: number, p: Peca) {
  const G = v.grupoVazio(p), c = caixa(1, 1, 1, .5, 6), l: { q: THREE.Vector3; k: number }[] = [];
  for (let k = 0; k < 4; k++) { const A = h * (.36 + k * .075), B = h * (.47 + k * .07), lin = Math.round(PI * B / (h * .078)); for (let j = 0; j <= lin; j++) { const b = -PI / 2 + j / lin * PI; if (b > PI / 2 - .2 + k * .025) continue; const r = A * cos(b), m = Math.max(1, Math.round(r * PI * 2 / (h * .082))); for (let i = 0; i < m; i++) { const a = (i + (j % 2) * .5) / m * PI * 2; if (sin(a) * r > h * .1) continue; l.push({ q: v3(cos(a) * r, sin(b) * B, sin(a) * r), k }); } } }
  v.muitas(c, { cor: '#ffffff', mancha: '#d8c8a8', manchas: .3, relevo: .08, contorno: .7, borda: '#fffbe8', lustro: .6, opaco: .96, denso: true }, l.length, (i, o, cor) => { const { q, k } = l[i]; o.position.copy(q); o.rotation.set(0, -Math.atan2(q.z, q.x), Math.atan2(q.y, Math.hypot(q.x, q.z))); o.scale.set(h * .07, h * .076, h * .08); cor.set(['#c8704a', '#e8b86a', '#a4cc64', '#86b850'][k]).multiplyScalar(v.entre(.88, 1.08)); }, { pai: G });
  v.malha(bola(1, 48), { cor: '#ffd8c0', opaco: .07, contorno: .7, borda: '#fff0d8', lustro: .4, relevo: .02 }, { pai: G, escala: [h * .27, h * .38, h * .2], ordem: 6 });
  const CORPO: OpcoesDoTecido = { cor: '#ffffff', relevo: .08, contorno: .8, borda: '#ffffff', lustro: .8, opaco: .82, denso: true }, por = (x: number, y: number, z: number) => v3(x * h, y * h, z * h), cel = (q: THREE.Vector3, cor: string, r: number, e: readonly [number, number, number] = [1, 1, 1]) => { v.malha(bola(r * h * .42, 22), { ...NUCLEO }, { pai: G, em: [q.x, q.y, q.z + r * h * .25] }); return v.malha(bola(r * h, 30), { ...CORPO, cor }, { pai: G, em: [q.x, q.y, q.z], escala: e, ordem: 4 }); };
  const oos = por(0, .2, .04), pol = por(0, -.03, .06), O = cel(oos, '#ffb030', .078, [1, 1.2, 1]); cel(por(-.12, .235, 0), '#c8e078', .058, [1, 1.5, 1]); cel(por(.12, .235, 0), '#c8e078', .058, [1, 1.5, 1]); for (const x of [-.085, 0, .085]) cel(por(x, -.28 - (x ? 0 : .025), 0), '#e8a8c8', .046); const nuc = [-.042, .042].map(x => v.malha(bola(h * .042, 24), { ...NUCLEO, cor: '#ff8ab8', mancha: '#d83a80' }, { pai: G, em: [x * h, pol.y, pol.z] }));
  return { G, O, nuc, oosfera: () => G.localToWorld(oos.clone()), polares: () => G.localToWorld(pol.clone()), micropila: () => G.localToWorld(por(0, .5, .05)) };
}
