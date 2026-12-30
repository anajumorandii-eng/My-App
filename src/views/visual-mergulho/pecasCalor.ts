import * as THREE from 'three';
import type { Vivo, Peca } from './vivo';
import { v3 } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { criatura } from './pecasGenetica';
import { caixa } from './pecasPlanta';
import { FORMULA, type Formula } from './pecasMedida';
import { molecula, MOLECULA, VIDRO } from './pecasQuimica';

/** Energia, velocidade e equilíbrio: relevo de energia, caixas de gás, gelo, tubos e fogo. */
const { sin, cos, PI, abs } = Math;

/** Morro de energia: o topo segue `alto(u)`, de 0 a 1. `em(u)` é o ponto por onde a bolinha passa. */
export function morro(v: Vivo, alto: (u: number) => number, x0: number, x1: number, y0: number, fundo: number, o: OpcoesDoTecido, z = 0) {
  const n = 160, s = new THREE.Shape(); s.moveTo(x0, y0); for (let i = 0; i <= n; i++) s.lineTo(x0 + (x1 - x0) * i / n, y0 + alto(i / n)); s.lineTo(x1, y0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: fundo, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 4 }); v.malha(g, { relevo: .02, contorno: .5, borda: '#ffffff', lustro: .9, ...o }, { em: [0, 0, z - fundo / 2] });
  return { em: (u: number, r = 0) => v3(x0 + (x1 - x0) * u, y0 + alto(u) + r + .03, z) };
}
export const suaviza = (a: number, b: number, u: number) => { const t = Math.min(1, Math.max(0, (u - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Perfil de reação: sai de `a`, sobe até `pico` e termina em `b`. */
export const perfil = (a: number, pico: number, b: number) => (u: number) => (u < .5 ? a + (pico - a) * suaviza(.16, .5, u) : b + (pico - b) * (1 - suaviza(.5, .84, u)));

/** Caixa de vidro com as quinas marcadas; a base fica em `em`. */
export function caixaDeVidro(v: Vivo, w: number, h: number, d: number, em: readonly [number, number, number], cor = '#d8ecff') {
  const G = v.grupoVazio({ em: [...em] }); v.malha(new THREE.BoxGeometry(w, h, d), { ...VIDRO, cor, opaco: .05, contorno: .9 }, { em: [0, h / 2, 0], pai: G, ordem: 13 }); const o: OpcoesDoTecido = { cor: '#e8f4ff', luz: .25, contorno: .5, relevo: 0, lustro: 1 }, r = .018;
  for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { v.malha(new THREE.CylinderGeometry(r, r, h, 10), o, { em: [a * w / 2, h / 2, b * d / 2], pai: G }); v.malha(new THREE.CylinderGeometry(r, r, w, 10).rotateZ(PI / 2), o, { em: [0, a > 0 ? h : 0, b * d / 2], pai: G }); v.malha(new THREE.CylinderGeometry(r, r, d, 10).rotateX(PI / 2), o, { em: [a * w / 2, b > 0 ? h : 0, 0], pai: G }); } return G;
}
const vai = (x: number) => { const m = ((x % 2) + 2) % 2; return m > 1 ? 2 - m : m; };
/** Moléculas soltas numa caixa: andam reto e voltam ao bater. `muda` pode mexer na posição e na escala de cada uma. */
export function gasNaCaixa(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, [w, h, d]: readonly [number, number, number], escala: number, em: readonly [number, number, number], ordem = 7) {
  const P = Array.from({ length: n }, () => ({ a: v3(v.entre(0, 2), v.entre(0, 2), v.entre(0, 2)), q: v.naEsfera(v.entre(.7, 1.3)), f: v.entre(0, 6) })), m = v.muitas(g, o, n, () => {}, { em: [...em], ordem }), x = new THREE.Object3D(), folga = escala * .5; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return (andou: number, muda?: (i: number, p: THREE.Vector3) => number | undefined) => { P.forEach(({ a, q, f }, i) => { const l = (k: 'x' | 'y' | 'z', L: number) => folga + vai(a[k] + q[k] * andou / L) * (L - 2 * folga); x.position.set(l('x', w) - w / 2, l('y', h), l('z', d) - d / 2); x.rotation.set(andou * .8 * q.x + f, andou * .7 * q.y + f, 0); x.scale.setScalar(Math.max(.0001, escala * (muda?.(i, x.position) ?? 1))); x.updateMatrix(); m.setMatrixAt(i, x.matrix); }); m.instanceMatrix.needsUpdate = true; };
}

export const GELO: OpcoesDoTecido = { cor: '#cfeeff', mancha: '#ffffff', manchas: .5, opaco: .55, contorno: 1.2, borda: '#ffffff', lustro: 2.4, relevo: .06, grao: 5, luz: .05 };
/** Pedras de gelo. O arquivo é um punhado de cubos; aqui ele vira gelo pela luz. */
export const gelos = (v: Vivo, D: number, p: Peca, o: Partial<OpcoesDoTecido> = {}) => { const G = v.grupoVazio(p); G.add(criatura(v, 'gelos', D, {}, { ...GELO, pintado: false, mapa: undefined, mapaRelevo: undefined, ...o })); return G; };

/** Tubo de ensaio com o líquido até `n`, com a base na origem. */
export function tubo(v: Vivo, r: number, h: number, n: number, liq: OpcoesDoTecido, p: Peca) {
  const G = v.grupoVazio(p), fundo = (k: number, ate: number) => { const L: THREE.Vector2[] = []; for (let i = 0; i <= 14; i++) { const w = PI / 2 * i / 14; L.push(new THREE.Vector2(Math.max(.001, k * sin(w)), r - k * cos(w))); } L.push(new THREE.Vector2(k, ate)); return L; };
  v.malha(new THREE.LatheGeometry([...fundo(r, h), new THREE.Vector2(r * 1.12, h + r * .06)], 50), { ...VIDRO, opaco: .06, contorno: 1.2 }, { pai: G, ordem: 14 }); if (n > 0) v.malha(new THREE.LatheGeometry([...fundo(r * .93, n), new THREE.Vector2(.001, n)], 50), liq, { pai: G, ordem: 5 }); return G;
}

/** Labareda alta, de fogueira ou de fósforo: três línguas de fogo e o halo. */
export function labareda(v: Vivo, r: number, h: number, p: Peca) {
  const G = v.grupoVazio(p), lingua = (a: number, b: number, cor: string, op: number, ordem: number) => v.malha(new THREE.LatheGeometry(Array.from({ length: 31 }, (_, i) => { const u = i / 30; return new THREE.Vector2(a * sin(PI * Math.pow(u, .52)) * (1 - u * .35) + 1e-4, u * b); }), 40), { cor, luz: .9, opaco: op, contorno: 0, relevo: 0, soma: true, pinta: 'alfa = clamp(alfa, 0., 1.) * pow(nv, .9) * smoothstep(0., .12, vUv.y);', forma: `vec3 forma(vec3 p) { float k = p.y / ${b.toFixed(3)}; return p + vec3(sin(tempo * 6. + p.y * ${(5 / b).toFixed(2)}), 0., cos(tempo * 5. + p.y * ${(4 / b).toFixed(2)})) * ${(r * .3).toFixed(3)} * k; }` }, { pai: G, ordem });
  lingua(r, h, '#ff6a1a', .8, 7); lingua(r * .68, h * .74, '#ffb02a', .9, 8); lingua(r * .36, h * .46, '#fff2b8', 1, 9); const H = v.malha(bola(r * 2.6, 30), { cor: '#ff8a2a', soma: true, opaco: .5, luz: .2, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 2.4);' }, { pai: G, em: [0, h * .4, 0], ordem: 6 }); return Object.assign(G, { halo: H });
}
/** Setas de calor que saem (ou entram) em roda. */
export function calor(v: Vivo, n: number, r0: number, r1: number, y: number, em: readonly [number, number, number], cor: string, sai: boolean) {
  const g = new THREE.ConeGeometry(.075, .22, 20).rotateX(PI / 2), m = v.muitas(g, { cor, luz: .8, contorno: .4, relevo: 0 }, n, () => {}, { em: [...em], ordem: 9 }), x = new THREE.Object3D(); return (t: number) => { for (let i = 0; i < n; i++) { const w = i * PI * 2 / n, u = (t * .22 + (i % 3) * .33) % 1, r = r0 + (r1 - r0) * (sai ? u : 1 - u), a = v3(cos(w), .25 * abs(sin(w * 1.5)), sin(w) * .7); x.position.set(a.x * r, y + a.y * r, a.z * r); x.rotation.set(0, Math.atan2(a.x, a.z) + (sai ? 0 : PI), 0); x.scale.setScalar(Math.max(.001, sin(PI * u))); x.updateMatrix(); m.setMatrixAt(i, x.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Prateleira de energia: uma laje fina na altura do nível. */
export const nivel = (v: Vivo, x: number, y: number, w: number, cor: string) => v.malha(caixa(w, .09, .7, .14, 36), { cor, luz: .35, contorno: .6, borda: '#ffffff', lustro: 1.2, relevo: .01 }, { em: [x, y, 0] });
/** Molécula pequena pronta para repetir às dezenas, já com a cor de cada átomo. */
export const muda = (f: Formula, det = 9) => molecula(FORMULA[f][0], FORMULA[f][1], .95, det);
export const GAS: OpcoesDoTecido = { ...MOLECULA, luz: .1 };
/** Uma molécula só, de perto. */
export const poe = (v: Vivo, f: Formula, k: number, p: Peca) => v.malha(molecula(FORMULA[f][0], FORMULA[f][1], .95, 30), GAS, { escala: k, ...p });
