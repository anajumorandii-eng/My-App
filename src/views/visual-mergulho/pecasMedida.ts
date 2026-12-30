import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { criatura } from './pecasGenetica';
import { atomo, ATOMO, chama, ELEMENTO, type Elo, type Simbolo } from './pecasQuimica';

const { sin, cos, PI, sqrt } = Math, f = (x: number) => x.toFixed(4);
type Botao = { value: number };

/** Folha com os textos numa grade; sem navegador (nos testes) não há onde escrever, e as placas saem lisas. */
function folha(textos: readonly string[], cols: number, lin: number, w: number, h: number, peso: string) {
  if (typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = cols * w; c.height = lin * h; const x = c.getContext('2d'); if (!x) return null; x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  textos.forEach((t, i) => { let s = h * .7; const fonte = () => { x.font = `${peso} ${s}px Inter, system-ui, sans-serif`; }; fonte(); const m = x.measureText(t).width; if (m > w * .94) { s *= w * .94 / m; fonte(); } x.fillText(t, (i % cols + .5) * w, (Math.floor(i / cols) + .53) * h); }); const T = new THREE.CanvasTexture(c); T.anisotropy = 4; return T;
}
/** Textos no espaço, um por cópia: `mostra(i, posição, escala)` move cada um. `prop` é largura ÷ altura da placa. */
export function escritos(v: Vivo, textos: readonly string[], altura: number, cor = '#ffffff', p?: Peca, prop = 3) {
  const h = 64, cols = Math.max(1, Math.min(textos.length, Math.floor(2048 / (h * prop)))), lin = Math.ceil(textos.length / cols), mapa = folha(textos, cols, lin, h * prop, h, '600'), x = new THREE.Object3D();
  const m = v.muitas(new THREE.PlaneGeometry(altura * prop, altura), { cor, luz: .9, contorno: 0, relevo: 0, lustro: 0, opaco: .99, denso: true, lado: THREE.DoubleSide, mapa: mapa ?? undefined, pinta: mapa ? `vec2 q = (floor(vCor.rg * 100. + .5) + vec2(vUv.x, 1. - vUv.y)) / vec2(${f(cols)}, ${f(lin)}); alfa = texture2D(mapa, vec2(q.x, 1. - q.y)).a; if (alfa < .08) discard; cor = vec3(${new THREE.Color(cor).toArray().map(f).join(', ')});` : 'discard;' }, textos.length, (i, _, c) => { c.setRGB((i % cols) / 100, Math.floor(i / cols) / 100, 0); }, { ordem: 16, ...p });
  return (i: number, em: THREE.Vector3, escala = 1, giro?: THREE.Euler) => { x.position.copy(em); x.scale.setScalar(Math.max(.001, escala)); if (giro) x.rotation.copy(giro); else x.rotation.set(0, 0, 0); x.updateMatrix(); m.setMatrixAt(i, x.matrix); m.instanceMatrix.needsUpdate = true; };
}
/** Textos parados: [texto, x, y, z]. */
export function letreiros(v: Vivo, L: readonly (readonly [string, number, number, number])[], altura: number, cor = '#ffffff', p?: Peca, prop = 5) { const e = escritos(v, L.map(l => l[0]), altura, cor, p, prop); L.forEach((l, i) => e(i, v3(l[1], l[2], l[3]))); }

/**
 * Balança de pratos. O modelo é uma peça só; a inclinação sai da forma: o travessão
 * gira no eixo e cada prato desce ou sobe inteiro, pendurado no gancho.
 */
export function balanca(v: Vivo, H: number, p: Peca) {
  const G = v.grupoVazio(p), u = H / 10, incl: Botao = { value: 0 }, g = v.grupoVazio({ pai: G, em: [0, H / 2, 0], gira: [0, PI / 2, 0] });
  g.add(criatura(v, 'balanca', 14.137 * u, {}, { contorno: .55, borda: '#fff4c8', lustro: 1.3, relevo: .012, luz: .06, uniforms: { incl }, cabeca: 'uniform float incl;', forma: `vec3 forma(vec3 p) { float y = p.y / ${f(u)}, z = p.z / ${f(u)}; if (y > 2.95) p.y += p.z * incl; else if (y > -4.02 && abs(z) > .42) p.y += sign(z) * ${f(2.46 * u)} * incl; return p; }`, pinta: 'cor = pow(cor, vec3(1.25, 1.35, 1.7)) * vec3(1.08, .92, .62);' }));
  const prato = [-1, 1].map(s => v.grupoVazio({ em: [s * 2.62 * u, H * .137, 0], pai: G }));
  /** Positivo desce o prato da esquerda. */
  return { G, prato, raio: 1.75 * u, pesa: (a: number) => { incl.value = a; prato.forEach((q, i) => { q.position.y = H * .137 + (i ? 1 : -1) * 2.46 * u * a; }); } };
}
/** Bico de Bunsen aceso, com o tubo na origem e a base no chão. */
export function bico(v: Vivo, H: number, p: Peca, fogo = .5, cor?: string) {
  const G = v.grupoVazio(p), u = H / 10; G.add(criatura(v, 'bunsen', 15.42 * u, { em: [-1.375 * u, 5.0 * u, -.84 * u] }, { contorno: .5, borda: '#ffffff', lustro: 1, relevo: .015 })); if (fogo) chama(v, H * .16, fogo, { em: [0, H * .86, 0], pai: G }, cor); return G;
}

export type Montagem = { s: Simbolo; p: THREE.Vector3 }[];
type Molde = readonly [readonly (readonly [Simbolo, number, number, number])[], readonly Elo[]];
const w = 52.25 * PI / 180, D = .52, T3 = [0, 1, 2].map(i => [cos(i * PI * 2 / 3 + .4) * .94, -.33, sin(i * PI * 2 / 3 + .4) * .94] as const);
/** Moléculas pequenas, com o ângulo certo. */
export const FORMULA = {
  H2: [[['H', -.22, 0, 0], ['H', .22, 0, 0]], [[0, 1]]], N2: [[['N', -.27, 0, 0], ['N', .27, 0, 0]], [[0, 1, 3]]], O2: [[['O', -.28, 0, 0], ['O', .28, 0, 0]], [[0, 1, 2]]], Cl2: [[['Cl', -.38, 0, 0], ['Cl', .38, 0, 0]], [[0, 1]]],
  H2O: [[['O', 0, 0, 0], ['H', sin(w) * D, -cos(w) * D, 0], ['H', -sin(w) * D, -cos(w) * D, 0]], [[0, 1], [0, 2]]], CO2: [[['C', 0, 0, 0], ['O', .62, 0, 0], ['O', -.62, 0, 0]], [[0, 1, 2], [0, 2, 2]]], CO: [[['C', -.29, 0, 0], ['O', .29, 0, 0]], [[0, 1, 3]]],
  NH3: [[['N', 0, 0, 0], ...T3.map(t => ['H', t[0] * D, t[1] * D, t[2] * D] as const)], [[0, 1], [0, 2], [0, 3]]], CH4: [[['C', 0, 0, 0], ['H', 0, D, 0], ...T3.map(t => ['H', t[0] * D, t[1] * D, t[2] * D] as const)], [[0, 1], [0, 2], [0, 3], [0, 4]]],
  H2O2: [[['O', -.3, 0, 0], ['O', .3, 0, 0], ['H', -.44, -.38, .3], ['H', .44, .38, .3]], [[0, 1], [0, 2], [1, 3]]], C: [[['C', 0, 0, 0]], []],
  H2SO4: [[['S', 0, 0, 0], ['O', .46, .46, .42], ['O', -.46, .46, -.42], ['O', .5, -.48, -.42], ['O', -.5, -.48, .42], ['H', .92, -.4, -.62], ['H', -.92, -.4, .62]], [[0, 1, 2], [0, 2, 2], [0, 3], [0, 4], [3, 5], [4, 6]]],
  CH2O: [[['C', 0, 0, 0], ['O', 0, .6, 0], ['H', -.46, -.3, 0], ['H', .46, -.3, 0]], [[0, 1, 2], [0, 2], [0, 3]]], C2H4O2: [[['C', -.38, 0, 0], ['C', .38, 0, 0], ['O', .7, .54, 0], ['O', .74, -.5, 0], ['H', 1.18, -.42, 0], ['H', -.62, .5, .1], ['H', -.66, -.28, .44], ['H', -.66, -.3, -.42]], [[0, 1], [1, 2, 2], [1, 3], [3, 4], [0, 5], [0, 6], [0, 7]]],
  HF: [[['H', -.34, 0, 0], ['F', .16, 0, 0]], [[0, 1]]], HCl: [[['H', -.42, 0, 0], ['Cl', .22, 0, 0]], [[0, 1]]], NaOH: [[['Na', -.62, 0, 0], ['O', .3, 0, 0], ['H', .74, .2, 0]], [[1, 2]]], NaCl: [[['Na', -.5, 0, 0], ['Cl', .5, 0, 0]], []],
  SO2: [[['S', 0, .12, 0], ['O', .58, -.2, 0], ['O', -.58, -.2, 0]], [[0, 1, 2], [0, 2, 2]]], SO3: [[['S', 0, 0, 0], ['O', 0, .64, 0], ['O', .55, -.32, 0], ['O', -.55, -.32, 0]], [[0, 1, 2], [0, 2, 2], [0, 3, 2]]],
  NO: [[['N', -.28, 0, 0], ['O', .28, 0, 0]], [[0, 1, 2]]], NO2: [[['N', 0, .14, 0], ['O', .52, -.16, 0], ['O', -.52, -.16, 0]], [[0, 1, 2], [0, 2]]], N2O4: [[['N', -.42, 0, 0], ['N', .42, 0, 0], ['O', -.78, .48, 0], ['O', -.78, -.48, 0], ['O', .78, .48, 0], ['O', .78, -.48, 0]], [[0, 1], [0, 2, 2], [0, 3], [1, 4, 2], [1, 5]]],
  GLICOSE: (() => { const g = glicose(); return [g.a, g.l] as const; })(),
} as const satisfies Record<string, Molde>;
export type Formula = keyof typeof FORMULA;
export type Conjunto = { a: Montagem; l: Elo[] };
export type Posta = readonly [Formula, number, number, number?, number?];
/** Junta moléculas numa lista só de átomos e ligações: [fórmula, x, y, z, giro]. */
export function junta(L: readonly Posta[]): Conjunto {
  const a: Montagem = [], l: Elo[] = [], E = v3(.25, .3, 1).normalize(); for (const [n, x, y, z = 0, g = 0] of L) { const [at, el] = FORMULA[n] as Molde, b = a.length; for (const [s, ...q] of at) a.push({ s, p: v3(...q).applyAxisAngle(E, g).add(v3(x, y, z)) }); for (const [i, j, k] of el) l.push([b + i, b + j, k ?? 1]); } return { a, l };
}
/**
 * Reação com os MESMOS átomos antes e depois: cada um viaja do reagente para o produto,
 * então nada aparece nem some. Se a conta não fechar, os que sobram ficam onde estão.
 */
export const reacao = (v: Vivo, antes: readonly Posta[], depois: readonly Posta[], p?: Peca, k = .92) => {
  const A = junta(antes), B = junta(depois), livre = B.a.map((_, i) => i); return viagem(v, A, B, A.a.map(q => { const i = livre.findIndex(j => B.a[j].s === q.s); return i < 0 ? -1 : livre.splice(i, 1)[0]; }), p, k);
};
/** A mesma reação com o par de cada átomo já escolhido: `par[i]` é o lugar do átomo i no produto. */
export function viagem(v: Vivo, A: Conjunto, B: Conjunto, par: readonly number[], p?: Peca, k = .92, solto = .5) {
  const G = v.grupoVazio(p), onde = A.a.map(q => q.p.clone()), volta = new Map<number, number>(); par.forEach((b, i) => { if (b >= 0) volta.set(b, i); });
  const tipos = [...new Set(A.a.map(q => q.s))].map(s => { const id = A.a.flatMap((q, i) => q.s === s ? [i] : []); return { id, m: v.muitas(bola(ELEMENTO[s][1] * k, 28), atomo(s), id.length, () => {}, { pai: G }) }; }), haste = (l: readonly Elo[], de: (i: number) => number) => { const L = l.flatMap(([i, j, n = 1]) => Array.from({ length: n }, (_, q) => [de(i), de(j), (q - (n - 1) / 2) * .17 * k, n > 1 ? .05 : .075] as const)).filter(([i, j]) => i >= 0 && j >= 0); return { L, m: v.muitas(new THREE.CylinderGeometry(1, 1, 1, 12, 1, true), { ...ATOMO, cor: '#c4ccd8' }, Math.max(1, L.length), () => {}, { pai: G }) }; }, hA = haste(A.l, i => i), hB = haste(B.l, i => volta.get(i) ?? -1), x = new THREE.Object3D(), d = v3(), lado = v3(), Y = v3(0, 1, 0), jit = A.a.map(() => v.naEsfera(1));
  const prende = ({ L, m }: typeof hA, forca: number) => { L.forEach(([i, j, off, r], n) => { d.copy(onde[j]).sub(onde[i]); const c = d.length(); d.normalize(); lado.set(0, 0, 1).cross(d); if (lado.lengthSq() < .01) lado.set(1, 0, 0); lado.normalize(); x.position.copy(onde[i]).add(onde[j]).multiplyScalar(.5).addScaledVector(lado, off); x.quaternion.setFromUnitVectors(Y, d); const s = Math.max(.0005, r * k * forca); x.scale.set(s, c, s); x.updateMatrix(); m.setMatrixAt(n, x.matrix); }); if (!L.length) { x.scale.setScalar(.0001); x.updateMatrix(); m.setMatrixAt(0, x.matrix); } m.instanceMatrix.needsUpdate = true; };
  /** u: 0 são os reagentes, 1 são os produtos. */
  return { G, onde, move: (u: number, t: number) => { const e = u * u * (3 - 2 * u); A.a.forEach((q, i) => { const o = onde[i].copy(q.p); if (par[i] >= 0) o.lerp(B.a[par[i]].p, e); o.addScaledVector(jit[i], sin(e * PI) * solto * (par[i] >= 0 ? 1 : 0)); o.y += .025 * sin(t * 1.3 + q.p.x * 3); }); tipos.forEach(({ id, m }) => { id.forEach((i, n) => { x.position.copy(onde[i]); x.quaternion.identity(); x.scale.setScalar(1); x.updateMatrix(); m.setMatrixAt(n, x.matrix); }); m.instanceMatrix.needsUpdate = true; }); prende(hA, Math.max(0, 1 - e * 4)); prende(hB, Math.max(0, e * 4 - 3)); } };
}
/** Montinho de grãos com o volume pedido (em unidades de cena³), pousado em y = 0. */
export function monte(v: Vivo, vol: number, grao: THREE.BufferGeometry, tam: number, n: number, o: OpcoesDoTecido, p: Peca) {
  const R = Math.cbrt(vol * 3 / (PI * .55)), H = R * .55, G = v.grupoVazio(p); v.malha(new THREE.ConeGeometry(R * .96, H * .96, 60, 12).translate(0, H * .48, 0), { ...o, relevo: .05, grao: 9 }, { pai: G });
  v.muitas(grao, o, n, (_, x, c) => { const a = v.sorte() * PI * 2, r = sqrt(v.sorte()) * 1.04; x.position.set(cos(a) * r * R, H * Math.max(0, 1 - r) + tam * .2, sin(a) * r * R); x.rotation.set(v.entre(0, 3), v.entre(0, 3), v.entre(0, 3)); x.scale.setScalar(tam * v.entre(.7, 1.2)); c.setScalar(v.entre(.88, 1.08)); }, { pai: G }); return { G, R, H };
}
/** Glicose (β) em cadeira: seis carbonos, doze hidrogênios e seis oxigênios. */
export function glicose(d = .6): { a: [Simbolo, number, number, number][]; l: Elo[] } {
  const a: [Simbolo, number, number, number][] = [], l: Elo[] = [], liga = (s: Simbolo, de: number, q: THREE.Vector3) => { a.push([s, q.x, q.y, q.z]); l.push([de, a.length - 1]); return a.length - 1; }, h = (i: number) => (i % 2 ? -1 : 1), R = d * .96, anel = Array.from({ length: 6 }, (_, i) => v3(cos(i * PI / 3) * R, h(i) * d * .17, sin(i * PI / 3) * R)); anel.forEach((q, i) => { a.push([i === 5 ? 'O' : 'C', q.x, q.y, q.z]); l.push([i, (i + 1) % 6]); });
  for (let i = 0; i < 5; i++) { const q = anel[i], fora = v3(cos(i * PI / 3), -h(i) * .33, sin(i * PI / 3)).normalize(), eixo = v3(0, h(i), 0); liga('H', i, q.clone().addScaledVector(eixo, d * .72)); if (i < 4) { const o = q.clone().addScaledVector(fora, d), k = liga('O', i, o); liga('H', k, o.clone().add(v3(-sin(i * PI / 3) * .8, h(i) * .45, cos(i * PI / 3) * .8).normalize().multiplyScalar(d * .66))); } else { const c = q.clone().addScaledVector(fora, d), k = liga('C', i, c), tg = v3(-sin(i * PI / 3), 0, cos(i * PI / 3)); liga('H', k, c.clone().add(tg.clone().multiplyScalar(.8).add(v3(0, -h(i) * .5, 0)).normalize().multiplyScalar(d * .7))); liga('H', k, c.clone().add(tg.clone().multiplyScalar(-.8).add(v3(0, -h(i) * .5, 0)).normalize().multiplyScalar(d * .7))); const o = c.clone().add(fora.clone().multiplyScalar(.5).add(v3(0, h(i) * .85, 0)).normalize().multiplyScalar(d)), m = liga('O', k, o); liga('H', m, o.clone().add(fora.clone().multiplyScalar(d * .66))); } }
  return { a, l };
}
