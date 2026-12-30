import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import type { OpcoesDoTecido } from './tecido';

const { sin, cos, PI, sqrt } = Math;
const VACUOLO: OpcoesDoTecido = { cor: '#a8e4ff', opaco: .14, relevo: .03, grao: 1, contorno: 1.3, borda: '#f2fdff', afina: 2.4, lustro: 1 };
export const NUCLEO: OpcoesDoTecido = { cor: '#9a5ad8', mancha: '#5a2a9a', manchas: .6, relevo: .3, grao: 3, contorno: .9, borda: '#ecd8ff', luz: .14 };

/** Pelos que batem em onda, plantados em pontos e apontados para fora. O giro do grupo já entra, porque a onda é feita no espaço da cena. */
export function cilios(v: Vivo, n: number, comprido: number, poe: (i: number) => readonly [THREE.Vector3, THREE.Vector3], o: Partial<OpcoesDoTecido> = {}, p?: Peca) {
  const g = new THREE.CylinderGeometry(.004, .013, comprido, 5, 7); g.translate(0, comprido / 2, 0); const CIMA = v3(0, 1, 0);
  return v.muitas(g, { cor: '#dff4ff', contorno: .9, borda: '#ffffff', relevo: 0, luz: .16, ...o, forma: `vec3 forma(vec3 p) { return p; }`,
    mundo: `vec3 mundo(vec3 w, vec3 c) { vec3 d = w - c; float k = length(d) / ${comprido.toFixed(3)}, f = tempo * 7. - c.x * 5. + c.y * 2.; return w + vec3(cos(f), .35 * sin(f), .3 * sin(f)) * k * k * ${(comprido * .5).toFixed(3)}; }` }, n, (i, q) => { const [a, d] = poe(i); q.position.copy(a); q.quaternion.setFromUnitVectors(CIMA, d); }, p);
}

/** Paramécio de `L` unidades: chinelo com sulco oral, cílios, dois núcleos e dois vacúolos que se enchem e esvaziam. */
export function paramecio(v: Vivo, L: number, p: Peca, aberto = false) {
  const g = v.grupoVazio(p), a = L / 2, b = L * .17;
  const FORMA = `vec3 forma(vec3 p) { vec3 q = p * vec3(${a.toFixed(3)}, ${b.toFixed(3)}, ${(b * .92).toFixed(3)}); float t = p.x; q.yz *= 1. - .3 * smoothstep(.1, -1., t) + .06 * sin(t * 3.); float s = exp(-pow((t + .12) / .42, 2.)) * smoothstep(.25, 1., p.z * .8 - p.y * .55); q.yz *= 1. - .34 * s; q.y += ${(b * .22).toFixed(3)} * sin(t * 2.2 + tempo * .6); return q; }`;
  v.casca(bola(1, 90), { cor: '#8adcc8', mancha: '#d8f0a8', manchas: .3, opaco: aberto ? .1 : .22, relevo: .1, grao: 3, contorno: 1.3, borda: '#eafff4', afina: 2, lustro: .7, forma: FORMA }, { pai: g });
  const N = aberto ? 1500 : 800; cilios(v, N, L * .055, i => { const x = 1 - (i + .5) / N * 2, r = sqrt(1 - x * x), f = i * 2.39996, k = 1 - .3 * Math.min(1, Math.max(0, (.1 - x) / 1.1)); return [v3(x * a, cos(f) * r * b * k, sin(f) * r * b * k * .92), v3(x / a, cos(f) * r / b, sin(f) * r / b).normalize()]; }, {}, { pai: g });
  v.malha(bola(b * .62, 40), { ...NUCLEO, forma: 'vec3 forma(vec3 p) { return p * vec3(1.35, .8, .8) * (1. + .12 * sin(p.x * 9.)); }' }, { em: [a * .08, b * .1, -b * .1], gira: [0, 0, .3], pai: g }); v.malha(bola(b * .17, 20), { ...NUCLEO, cor: '#e87ac8', mancha: '#a83a88' }, { em: [a * .27, -b * .22, b * .2], pai: g });
  const vac = [-.6, .62].map(x => { const c = v.grupoVazio({ em: [a * x, b * .22, b * .15], pai: g }), m = v.casca(bola(b * .34, 26), { ...VACUOLO, cor: '#5ac8ff', opaco: .3, luz: .2 }, { pai: c }); const raios = Array.from({ length: 8 }, (_, i) => { const u = i / 8 * PI * 2, d = v3(cos(u), sin(u) * .7, .25 * sin(u * 2)); return v.tubo([d.clone().multiplyScalar(b * .3), d.clone().multiplyScalar(b * .5), d.clone().multiplyScalar(b * .85)], b * .045, { ...VACUOLO, cor: '#5ac8ff', opaco: 1, luz: .3 }, { pai: c }, 14, 8); }); return { m, raios }; });
  const com = v.muitas(bola(b * .19, 14), { cor: '#e8a84a', mancha: '#8a5a1a', manchas: .7, relevo: .4, grao: 4, contorno: .8, luz: .06 }, 9, (i, o) => { const u = i * 2.4; o.position.set(a * (-.42 + (i % 5) * .2), b * .42 * sin(u), b * .4 * cos(u)); o.scale.setScalar(.6 + (i % 3) * .25); }, { pai: g });
  /** `f` de 0 a 1 é o ciclo do vacúolo: enche devagar, esvazia de uma vez. */
  return { g, com, vac, pulsa: (f: number) => vac.forEach(({ m, raios }, i) => { const u = (f + i * .5) % 1, cheio = u < .8 ? u / .8 : 1 - (u - .8) / .2; m.scale.setScalar(.25 + .85 * cheio); raios.forEach(r => r.scale.setScalar(.75 + .3 * (1 - cheio))); }) };
}

/** Tripanossomo: corpo em fita, membrana ondulante e flagelo que passa da ponta. */
export function tripanossomo(v: Vivo, L: number, p: Peca, cor = '#c88af0') {
  const g = v.grupoVazio(p), fase = v.entre(0, 6).toFixed(2), ONDA = `vec3 onda1(vec3 p) { float x = p.x / ${L.toFixed(3)}; p.y += ${(L * .085).toFixed(4)} * sin(x * 9. - tempo * 5. + ${fase}) * (.35 + smoothstep(-.4, .6, x)); p.z += ${(L * .05).toFixed(4)} * sin(x * 7. - tempo * 5. + ${fase}); return p; }`;
  v.casca(bola(1, 60), { cor, mancha: '#7a3ab8', manchas: .4, opaco: .5, relevo: .15, grao: 4, contorno: 1.1, borda: '#f4e0ff', afina: 1.8, cabeca: '', forma: `${ONDA} vec3 forma(vec3 p) { float e = 1. - .55 * smoothstep(.1, 1., p.x); return onda1(p * vec3(${(L * .42).toFixed(3)}, ${(L * .07).toFixed(4)} * e, ${(L * .06).toFixed(4)} * e)); }` }, { pai: g });
  for (const [x, r, c] of [[0, .042, '#5a1a9a'], [-.33, .02, '#ffd84a']] as const) v.malha(bola(L * r, 18), { ...NUCLEO, cor: c, mancha: c, forma: `${ONDA} vec3 forma(vec3 p) { return onda1(p + vec3(${(x * L).toFixed(4)}, 0., 0.)); }` }, { pai: g });
  const fita = new THREE.PlaneGeometry(L * .78, 1, 90, 4); v.malha(fita, { cor: '#f0d0ff', opaco: .5, relevo: 0, contorno: .9, borda: '#ffffff', afina: 1.4, lado: THREE.DoubleSide, forma: `${ONDA} vec3 forma(vec3 p) { float x = p.x / ${L.toFixed(3)}, a = p.y + .5, e = 1. - .55 * smoothstep(.04, .42, x); vec3 q = vec3(p.x, a * ${(L * .075).toFixed(4)} + ${(L * .055).toFixed(4)} * e, a * ${(L * .04).toFixed(4)} * sin(x * 34. - tempo * 7.)); return onda1(q); }` }, { pai: g });
  v.tubo(Array.from({ length: 40 }, (_, i) => v3(L * (-.36 + i / 39 * 1.12), 0, 0)), L * .009, { cor: '#ffe2a8', luz: .22, relevo: 0, contorno: .8, borda: '#ffffff', forma: `${ONDA} vec3 forma(vec3 p) { float x = p.x / ${L.toFixed(3)}, e = 1. - .55 * smoothstep(.04, .42, x), s = smoothstep(.62, .36, x); return onda1(p + vec3(0., (${(L * .055).toFixed(4)} * e + ${(L * .075).toFixed(4)}) * s, ${(L * .04).toFixed(4)} * sin(x * 34. - tempo * 7.) * s)); }` }, { pai: g }, 220, 7);
  return g;
}

/** Giárdia: pera achatada, dois núcleos que parecem olhos e quatro pares de flagelos. */
export function giardia(v: Vivo, L: number, p: Peca, cor = '#9ad86a') {
  const g = v.grupoVazio(p); v.casca(bola(1, 60), { cor, mancha: '#d8f090', manchas: .4, opaco: .4, relevo: .14, grao: 3, contorno: 1.2, borda: '#f4ffd8', afina: 1.9, lustro: .6, forma: `vec3 forma(vec3 p) { float e = 1. - .72 * smoothstep(.35, -1., p.y); return vec3(p.x * .36 * e, p.y * .52, p.z * .15 * (.5 + .5 * e)) * ${L.toFixed(3)}; }` }, { pai: g });
  for (const s of [-1, 1]) { v.malha(bola(L * .085, 24), { ...NUCLEO, cor: '#6a3ab0' }, { em: [s * L * .13, L * .16, L * .06], escala: [1, 1.3, .8], pai: g }); v.malha(bola(L * .036, 14), { cor: '#ffd8f0', luz: .4, contorno: .6 }, { em: [s * L * .13, L * .16, L * .125], pai: g });
    [[.2, .3, .75, .55], [.12, .02, .8, .05], [.08, -.2, .55, -.45], [.03, -.48, .22, -1]].forEach(([x0, y0, x1, y1], k) => { v.tubo(Array.from({ length: 18 }, (_, i) => { const u = i / 17; return v3(s * L * (x0 + (x1 - x0) * u), L * (y0 + (y1 - y0) * u), 0); }), L * .009, { cor: '#fff0c0', luz: .16, relevo: 0, contorno: .8, forma: `vec3 forma(vec3 p) { float u = length(p.xy - vec2(${(s * x0 * L).toFixed(3)}, ${(y0 * L).toFixed(3)})) / ${L.toFixed(3)}; p.y += ${(L * .09).toFixed(4)} * u * sin(u * 14. - tempo * 6. + ${k}.); p.z += ${(L * .09).toFixed(4)} * u * cos(u * 12. - tempo * 5. + ${k}.); return p; }` }, { pai: g }, 70, 6); }); }
  v.tubo([v3(-L * .05, -L * .06, L * .08), v3(0, -L * .09, L * .1), v3(L * .05, -L * .06, L * .08)], L * .014, { cor: '#5a8a2a', contorno: .7 }, { pai: g }, 16, 7);
  return g;
}

/** Ameba: a borda escorre em pseudópodes largos que nunca param. */
export function ameba(v: Vivo, r: number, p: Peca) {
  const g = v.grupoVazio(p), F = `vec3 forma(vec3 p) { vec3 d = normalize(p); float t = tempo * .12, a = atan(d.y, d.x), c = length(d.xy); float l = .5 * sin(a * 3. + t * 3.) + .32 * sin(a * 5. - t * 4. + 1.) + .2 * sin(a * 2. + t * 2. + 2.); return vec3(d.xy * (1. + .42 * l * c * c), d.z * (.52 - .12 * l)) * ${r.toFixed(3)}; }`;
  v.casca(bola(1, 90), { cor: '#e8b878', mancha: '#f8e0a8', manchas: .4, opaco: .24, relevo: .16, grao: 1.6, contorno: 1.2, borda: '#fff2d0', afina: 2, lustro: .7, forma: F }, { pai: g });
  v.malha(bola(r * .24, 30), NUCLEO, { em: [r * .15, r * .1, 0], pai: g }); for (const [x, y, s] of [[-.4, .2, .16], [.35, -.42, .12], [-.2, -.42, .13]]) v.casca(bola(r * s, 20), VACUOLO, { em: [r * x, r * y, r * .1], pai: g });
  v.muitas(bola(r * .03, 8), { cor: '#fff0c0', contorno: .6, luz: .12 }, 150, (i, o) => { const u = i * 2.39996, q = sqrt((i + .5) / 150) * .78; o.position.set(cos(u) * q * r, sin(u) * q * r, .22 * r * sin(i * 1.7)); o.scale.setScalar(.5 + (i % 4) * .3); }, { pai: g });
  return g;
}

/** Forma móvel do plasmódio: lua fina, sem flagelo nem cílio. */
export function luaFina(L: number) { const g = bola(1, 26), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); P.setXYZ(i, x * L * .5, y * L * .075 + L * .13 * (1 - x * x), z * L * .075); } g.computeVertexNormals(); return g; }
export const PLASMODIO: OpcoesDoTecido = { cor: '#7a6af8', mancha: '#d85ac0', manchas: .5, relevo: .16, grao: 6, contorno: 1, borda: '#ece4ff', lustro: .5, luz: .14 };
