import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { cilios, NUCLEO } from './pecasMicrobios';
import { feixeDeTubos } from './pecasFungos';

const { sin, cos, PI, sqrt } = Math;
export const VERDE: OpcoesDoTecido = { cor: '#5ac83a', mancha: '#1e8a2a', manchas: .6, contorno: .9, borda: '#e0ffc8', lustro: .9, luz: .12, relevo: .15 };
const VIDRO: OpcoesDoTecido = { cor: '#c8f8d8', opaco: .16, contorno: 1.3, borda: '#f4fff8', lustro: 1.3, relevo: .02, afina: 2 };
/** Pontos espalhados por igual na esfera; colônia de Volvox não tem polo nem costura. */
const esfera = (i: number, n: number) => { const y = 1 - (i + .5) / n * 2, r = sqrt(1 - y * y), a = i * 2.39996; return v3(cos(a) * r, y, sin(a) * r); };
/** Volvox: centenas de células numa casca de gel, com as colônias-filhas dentro. */
export function volvox(v: Vivo, r: number, p: Peca) {
  const G = v.grupoVazio(p); v.casca(bola(r, 50), { ...VIDRO, opaco: .06, contorno: .9 }, { pai: G, ordem: 8 }); v.muitas(bola(r * .027, 10), VERDE, 420, (i, o) => o.position.copy(esfera(i, 420).multiplyScalar(r)), { pai: G }); cilios(v, 420, r * .09, i => { const d = esfera(i, 420); return [d.clone().multiplyScalar(r), d]; }, {}, { pai: G });
  const f = [[.35, .3, .3, .3], [-.4, .1, .35, .26], [.05, -.45, .3, .28], [-.15, .45, -.3, .24], [.4, -.2, -.35, .25]]; f.forEach(([x, y, z, k]) => { const g = v.grupoVazio({ em: [x * r, y * r, z * r], pai: G }); v.malha(bola(r * k * .9, 28), { ...VERDE, cor: '#8ad82e', mancha: '#3a9a1e', luz: .3 }, { pai: g, ordem: 4 }); v.muitas(bola(r * .03, 8), { ...VERDE, cor: '#e0ff7a', luz: .3 }, 130, (i, o) => o.position.copy(esfera(i, 130).multiplyScalar(r * k)), { pai: g }); }); return G;
}
/** Chlamydomonas: cloroplasto em taça, mancha ocelar e dois flagelos que nadam. */
export function clamidomonas(v: Vivo, r: number, p: Peca) {
  const G = v.grupoVazio(p); v.casca(bola(r, 40), VIDRO, { pai: G, escala: [.86, 1.1, .86], ordem: 8 }); const taca = new THREE.SphereGeometry(r * .86, 50, 40, 0, PI * 2, PI * .36, PI * .64); v.malha(taca, { ...VERDE, lado: THREE.DoubleSide, opaco: .8 }, { pai: G, escala: [.86, 1.1, .86], ordem: 4 }); v.malha(bola(r * .27, 22), NUCLEO, { pai: G, em: [0, r * .12, r * .1], ordem: 5 }); v.malha(bola(r * .1, 14), { cor: '#ff5a2a', luz: .4, contorno: .8 }, { pai: G, em: [r * .52, r * .3, r * .48], ordem: 9 });
  for (const s of [1, -1]) v.tubo(Array.from({ length: 20 }, (_, i) => { const u = i / 19; return v3(s * r * (.1 + 1.1 * sin(u * 2)), r * (1.1 + 1.1 * sin(u * 2.4) - u * .5), 0); }), r * .03, { cor: '#e8ffd8', luz: .2, contorno: .8, borda: '#fff', relevo: 0, forma: `vec3 forma(vec3 p) { float u = smoothstep(${(r * 1.1).toFixed(3)}, ${(r * 2.4).toFixed(3)}, length(p)); p.y += ${(r * .5).toFixed(3)} * u * sin(tempo * 5.); p.z += ${(r * .25).toFixed(3)} * u * cos(tempo * 5.); return p; }` }, { pai: G }, 60, 8); return G;
}
/** Filamento de Spirogyra: células em fila, cada uma com o cloroplasto enrolado em hélice. */
export function espirogira(v: Vivo, L: number, r: number, p: Peca, n = 5) {
  const G = v.grupoVazio(p), c = L / n; const cil = new THREE.CylinderGeometry(r, r, c * .97, 40, 1, true); cil.rotateZ(PI / 2); const x = (i: number) => (i - (n - 1) / 2) * c; v.muitas(cil, { ...VIDRO, opaco: .22, lado: THREE.DoubleSide }, n, (i, o) => o.position.set(x(i), 0, 0), { pai: G }).renderOrder = 8; const t = new THREE.CylinderGeometry(r, r, .03, 40); t.rotateZ(PI / 2); v.muitas(t, { ...VIDRO, opaco: .5 }, n + 1, (i, o) => o.position.set((i - n / 2) * c, 0, 0), { pai: G }).renderOrder = 7;
  feixeDeTubos(v, Array.from({ length: n }, (_, i) => Array.from({ length: 40 }, (_, k) => { const u = k / 39, a = u * PI * 2 * 2.6; return v3(x(i) + (u - .5) * c * .86, cos(a) * r * .8, sin(a) * r * .8); })), () => r * .13, VERDE, { pai: G }, 150, 9); v.muitas(bola(r * .24, 18), NUCLEO, n, (i, o) => o.position.set(x(i), 0, 0), { pai: G }); return G;
}
/** Filamento de cianobactéria: contas sem núcleo; a maior e pálida é o heterocisto. */
export function filamentoAzul(v: Vivo, pontos: readonly THREE.Vector3[], r: number, n: number) {
  const C = new THREE.CatmullRomCurve3([...pontos]); return v.muitas(bola(r, 20), { cor: '#ffffff', manchas: .4, mancha: '#1a7a78', contorno: 1, borda: '#d8fff4', lustro: .9, relevo: .12 }, n, (i, o, c) => { const h = i % 9 === 5; o.position.copy(C.getPointAt((i + .5) / n)); o.scale.setScalar(h ? 1.35 : 1); c.set(h ? '#c8e8a8' : '#2ab0a0'); });
}
/** Frústula de sílica: caixinha redonda ou naveta, com os poros em desenho regular. */
export function diatomacea(v: Vivo, r: number, tipo: 'redonda' | 'naveta', p: Peca) {
  const G = v.grupoVazio(p), DENTRO: OpcoesDoTecido = { cor: '#d8901a', mancha: '#8a5a08', manchas: .6, contorno: .6, borda: '#ffe8a8', relevo: .3 };
  if (tipo === 'redonda') { const g = new THREE.CylinderGeometry(r, r, r * .42, 90, 4); g.rotateX(PI / 2); v.malha(g, { cor: '#e8d8a0', opaco: .99, denso: true, contorno: .9, borda: '#ffffff', lustro: 1.1, relevo: 0, lado: THREE.DoubleSide, pinta: `float q = length(vG.xy) / ${r.toFixed(3)}, a = atan(vG.y, vG.x); float an = floor(q * 11.), po = length(vec2(fract(q * 11.) - .5, (fract(a / 6.2832 * max(6., an * 6.)) - .5) * 1.1)); float face = step(${(r * .2).toFixed(3)}, abs(vG.z)); float furo = face * step(q, .96) * smoothstep(.36, .26, po); float faixa = (1. - face) * smoothstep(.1, .02, abs(vG.z)) ; cor = mix(cor, vec3(.62, .4, .06), furo * .85 + faixa * .5); alfa = mix(.86, .34, furo);` }, { pai: G, ordem: 6 }); v.muitas(bola(r * .16, 12), DENTRO, 14, (i, o) => { const a = i * 2.39996, q = r * .8 * sqrt((i + .5) / 14); o.position.set(cos(a) * q, sin(a) * q, 0); o.scale.set(1, 1, .7); }, { pai: G }); }
  else { v.malha(bola(1, 50), { cor: '#f0e0a8', opaco: .99, denso: true, contorno: .9, borda: '#ffffff', lustro: 1.1, relevo: 0, forma: `vec3 forma(vec3 p) { return vec3(p.x * ${r.toFixed(3)}, p.y * ${(r * .26).toFixed(3)} * (1. - .3 * p.x * p.x), p.z * ${(r * .2).toFixed(3)}); }`, pinta: `float l = abs(fract(vP.x * ${(16 / r).toFixed(2)}) - .5), m = smoothstep(.02, .06, abs(vP.y) / ${r.toFixed(3)}); float risco = smoothstep(.3, .2, l) * m; cor = mix(cor, vec3(.62, .4, .06), risco * .7); alfa = mix(.8, .4, risco);` }, { pai: G, ordem: 6 }); for (const s of [1, -1]) v.malha(bola(1, 22), DENTRO, { pai: G, em: [s * r * .4, 0, 0], escala: [r * .3, r * .12, r * .1] }); }
  return G;
}
/** Dinoflagelado com placas, cintura e chifres, numa geometria só para caber às centenas. */
export function dinoflagelado(r: number) {
  const cru = (g: THREE.BufferGeometry) => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }, chifre = (x: number, y: number, a: number, L: number) => { const c = new THREE.ConeGeometry(r * .24, r * L, 12, 6); c.translate(0, r * L / 2, 0); c.rotateZ(a); c.translate(x * r, y * r, 0); return cru(c); }, corpo = bola(r, 14); corpo.scale(1, .86, .8); const cinto = new THREE.TorusGeometry(r * .97, r * .1, 8, 34); cinto.rotateX(PI / 2); cinto.scale(1, 1, .82); return mergeGeometries([cru(corpo), cru(cinto), chifre(0, .7, 0, 1.7), chifre(.42, -.6, PI - .28, 1.25), chifre(-.42, -.6, PI + .28, 1)])!;
}
export const DINO: OpcoesDoTecido = { cor: '#d85a2a', mancha: '#8a2410', manchas: .6, contorno: .9, borda: '#ffd8b0', lustro: .7, relevo: .4, grao: 6, luz: .08 };
