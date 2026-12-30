import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bola } from './pecasCelula';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';

/** Pontos bem espalhados numa esfera de raio 1. */
export const espalhar = (n: number) => Array.from({ length: n }, (_, i) => { const y = 1 - (i + .5) / n * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return v3(Math.cos(a) * r, y, Math.sin(a) * r); });
const CIMA = v3(0, 1, 0), Q = new THREE.Quaternion();
export const apontar = (o: THREE.Object3D, d: THREE.Vector3) => { o.quaternion.copy(Q.setFromUnitVectors(CIMA, d)); };

/** Disco bicôncavo pela medida real da hemácia (Evans e Fung, 1972): fino no meio, grosso na borda. */
export function discoBiconcavo(raio = 1) {
  const p: THREE.Vector2[] = [], N = 26, y = (r: number) => .5 * Math.sqrt(Math.max(0, 1 - r * r)) * (.207 + 2.003 * r * r - 1.123 * r ** 4);
  for (let i = 0; i <= N; i++) { const r = Math.sin(i / N * Math.PI / 2); p.push(new THREE.Vector2(r * raio, -y(r) * raio)); } for (let i = N - 1; i >= 0; i--) { const r = Math.sin(i / N * Math.PI / 2); p.push(new THREE.Vector2(r * raio, y(r) * raio)); }
  const g = new THREE.LatheGeometry(p, 40); g.computeVertexNormals(); return g;
}
/** Hemácia deformada pela hemoglobina S: meia-lua achatada. */
export function foice(r: number) { const f = bola(1, 40), P = f.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), fino = Math.pow(Math.max(0, 1 - x * x), .22); P.setXYZ(i, x * 1.75 * r, (y * .4 * fino + .62 * (1 - x * x) - .3) * r, z * .3 * fino * r); } f.computeVertexNormals(); return f; }
export const HEMACIA: OpcoesDoTecido = { cor: '#c4211f', mancha: '#8d1016', manchas: .35, relevo: .1, grao: .6, contorno: .75, borda: '#ff8f6b', lustro: .45, mole: .1, onda: .25 };
/** Hemácia que incha ou murcha conforme a água entra ou sai. */
export function hemaciaNoBanho(v: Vivo, r: number, p: Peca) {
  const u = { incha: { value: 0 }, murcha: { value: 0 } }, m = v.malha(discoBiconcavo(r), { ...HEMACIA, uniforms: u, forma: `uniform float incha, murcha; vec3 forma(vec3 p) { p /= ${(r / 1.25).toFixed(3)}; vec3 d = normalize(p + vec3(0., 1e-3, 0.)); p = mix(p, d * 1.02, incha); vec3 k = d * 7.; float e = smoothstep(-.15, 1., (sin(k.x) * cos(k.y) + sin(k.y) * cos(k.z) + sin(k.z) * cos(k.x)) * .8); p = mix(p, d * .74, murcha * .55); return (p + d * (e * .34 - .08) * murcha) * ${(r / 1.25).toFixed(3)}; }` }, p);
  m.frustumCulled = false; return { m, u };
}

/** Vírus: miolo calombudo e espículas presas à superfície. */
export function virus(v: Vivo, r = 1, o: { cor?: string; espicula?: string; n?: number } = {}, p: Peca = {}) {
  const g = v.grupoVazio(p); v.malha(bola(r, 16), { cor: o.cor ?? '#7a5a86', mancha: '#40304f', relevo: .8, grao: 1.6 / r, contorno: .6, borda: '#e8c4ff', lustro: .25, mole: r * .05 }, { pai: g });
  const haste = new THREE.CylinderGeometry(.028, .04, .26, 6); haste.translate(0, .13, 0); const cabo = new THREE.IcosahedronGeometry(.095, 2); cabo.scale(1, .8, 1); cabo.translate(0, .29, 0);
  const limpa = (x: THREE.BufferGeometry) => { x.deleteAttribute('uv'); return x.index ? x.toNonIndexed() : x; }, pino = mergeGeometries([limpa(haste), limpa(cabo)]); pino.scale(r, r, r);
  const onde = espalhar(o.n ?? 46); v.muitas(pino, { cor: o.espicula ?? '#e0574f', mancha: '#8b2440', relevo: .5, grao: 2 / r, contorno: .8, borda: '#ffc0a8' }, onde.length, (i, x) => { x.position.copy(onde[i]).multiplyScalar(r * .96); apontar(x, onde[i]); }, { pai: g }); return g;
}

/** Anticorpo em Y: dois braços iguais que reconhecem, uma haste que sinaliza. */
let yPronto: THREE.BufferGeometry | null = null;
export function formaDeY() {
  if (yPronto) return yPronto.clone();
  const lobo = (x: number, y: number, z: number, rx: number, ry: number, giro = 0) => { const g = bola(1, 5); g.scale(rx, ry, rx * .85); g.rotateZ(giro); g.translate(x, y, z); return g; };
  yPronto = mergeGeometries([lobo(.05, -.34, .03, .085, .15), lobo(-.05, -.32, -.03, .085, .15), lobo(0, -.1, 0, .06, .12), lobo(-.17, .12, .02, .085, .15, .85), lobo(-.34, .29, -.02, .1, .15, .75), lobo(.17, .12, -.02, .085, .15, -.85), lobo(.34, .29, .02, .1, .15, -.75)]);
  return yPronto.clone();
}
export const ANTICORPO: OpcoesDoTecido = { cor: '#4fb7e8', mancha: '#8ee0f5', manchas: .4, relevo: .22, grao: 1.6, contorno: 1.1, borda: '#e2fbff', lustro: .6, luz: .16 };
/** Anticorpos soltos ou presos; `poe` diz onde cada um está a cada quadro. */
export function anticorpos(v: Vivo, n: number, p?: Peca) {
  const m = v.muitas(formaDeY(), ANTICORPO, n, () => {}, p), o = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return { malha: m, mover: (poe: (i: number, o: THREE.Object3D) => void) => { for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.setScalar(1); poe(i, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; } };
}

/**
 * Fagócito que abraça de verdade: um anel da própria membrana cresce em volta
 * do alvo, fecha por cima e o leva para dentro. `abraca` 0 a 1.
 */
const ABRACO = /* glsl */`uniform float abraca, corpo; vec3 forma(vec3 p) {
  float r = length(p); vec3 d = p / r; float c = clamp(d.x, -1., 1.), th = acos(c), sobe = smoothstep(0., .45, abraca), fecha = smoothstep(.4, .85, abraca), guarda = smoothstep(.8, 1., abraca);
  float anel = mix(.62, .2, fecha), alto = corpo * .62 * sobe * (1. - guarda), fundo = corpo * .22 * sobe * (1. - fecha);
  float a = exp(-pow((th - anel) / .17, 2.)); r += alto * a - fundo * smoothstep(anel, 0., th);
  vec3 q = d * r; float inclina = a * fecha * .75 * (1. - guarda); q.yz *= 1. - inclina; return q; }`;
export function fagocito(v: Vivo, r: number, o: Partial<OpcoesDoTecido> & { cor: string }, p?: Peca) {
  const uniforms = { abraca: { value: 0 }, corpo: { value: r } }, c = v.casca(bola(r, 44), { opaco: .26, relevo: .5, grao: .6, pele: [.35, .5, .15, .2], mole: r * .2, onda: .2, contorno: 1.05, lustro: .35, afina: 2.2, ...o, uniforms, forma: ABRACO }, p);
  return Object.assign(c, { abraca: uniforms.abraca });
}

/** Parede do vaso vista por dentro: células do endotélio, alongadas na direção do fluxo. */
export const CURVA_DO_VASO = (z: number) => v3(Math.sin(z * .09) * 1.5, Math.sin(z * .06 + 1) * .9, z);
export function vaso(v: Vivo, r = 4.4, comprimento = 90) {
  const g = new THREE.CylinderGeometry(r, r, comprimento, 72, 260, true); g.rotateX(Math.PI / 2); g.deleteAttribute('uv'); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  const curva = 'vec3 forma(vec3 p) { float a = atan(p.y, p.x), k = macia(vec3(cos(a), sin(a), p.z * .09) * .42).r - .5, b = macia(vec3(cos(a) * 1.4, sin(a) * 1.4, p.z * .12) * .8).g; p.xy *= 1. + k * .34 - b * .07; return p + vec3(sin(p.z * .09) * 1.5, sin(p.z * .06 + 1.) * .9, 0.); }';
  return v.malha(g, { cor: '#a8232a', mancha: '#5e0f18', manchas: .8, relevo: .5, grao: .28, pele: [.35, .35, .15, .3], contorno: .55, borda: '#ff8a66', lustro: .4, lado: THREE.BackSide, forma: curva,
    pinta: 'float an = atan(vP.y, vP.x); vec2 u = vec2(an * 2.86, vP.z * .42); u.x += floor(u.y) * .5; vec2 fr = abs(fract(u + (g.r - .5) * .5) - .5); float junta = smoothstep(.43, .5, max(fr.x, fr.y)); cor *= 1. - junta * .35; float nuc = length((fract(u + (g.r - .5) * .5) - .5) * vec2(1., 1.6)); cor = mix(cor, cor * 1.5 + vec3(.05, .01, .02), smoothstep(.24, .1, nuc) * .5);' });
}
