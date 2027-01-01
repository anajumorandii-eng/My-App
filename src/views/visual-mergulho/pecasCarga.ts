import * as THREE from 'three';
import { v3, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { sinal } from './pecasQuimica';

/** Cargas, linhas de campo calculadas a partir delas, equipotenciais e relevo do potencial. */
const { sin, cos, PI, min, max, sqrt } = Math;
type Trio = readonly [number, number, number];
export const POS = '#ff6a5a', NEG = '#5aa8ff', CAMPO = '#ffd24a', EQUI = '#8df0a0', FORCA = '#ffffff';
/** Uma carga puntiforme: posição e valor com sinal. */
export type Fonte = readonly [number, number, number, number];
const PELE = (cor: string): OpcoesDoTecido => ({ cor, luz: .3, contorno: .9, borda: '#ffffff', lustro: 1.2, relevo: 0 });

/** Esfera com o sinal na face. `q` nulo deixa a esfera neutra, sem sinal. */
export function carga(v: Vivo, q: number, r: number, em: Trio = [0, 0, 0], pai?: THREE.Object3D) {
  const G = v.grupoVazio({ em: [...em], pai }); v.malha(bola(r, 40), PELE(q > 0 ? POS : q < 0 ? NEG : '#b8c0cc'), { pai: G }); if (q) sinal(v, q > 0, r * .62, '#ffffff', { pai: G, em: [r * .2, r * .22, r * 1.0], gira: [-.2, .2, 0] }); return G;
}
/** Campo elétrico somado de todas as fontes, com k = 1. */
export function campoDe(C: readonly Fonte[], p: THREE.Vector3, s = v3()) { s.set(0, 0, 0); for (const [x, y, z, q] of C) { const dx = p.x - x, dy = p.y - y, dz = p.z - z, r = max(.04, sqrt(dx * dx + dy * dy + dz * dz)), k = q / r ** 3; s.x += dx * k; s.y += dy * k; s.z += dz * k; } return s; }
export const potencialDe = (C: readonly Fonte[], p: THREE.Vector3) => C.reduce((s, [x, y, z, q]) => s + q / max(.04, Math.hypot(p.x - x, p.y - y, p.z - z)), 0);

/**
 * Linhas de campo que saem de `partidas` e seguem o vetor resultante passo a
 * passo. Param ao encostar numa carga ou ao sair de `alcance`. `sentido` −1
 * traça de trás para a frente, para as linhas que chegam numa carga negativa.
 */
export function tracar(C: readonly Fonte[], partidas: readonly THREE.Vector3[], o: { r?: number; centro: THREE.Vector3; alcance: number; sentido?: 1 | -1 }) {
  const e = v3(), m = v3(), h = .045, s = o.sentido ?? 1, r = o.r ?? .2;
  return partidas.map(p0 => { const L = [p0.clone()], p = p0.clone(); for (let i = 0; i < 260; i++) { campoDe(C, p, e).normalize(); m.copy(p).addScaledVector(e, s * h / 2); campoDe(C, m, e).normalize(); p.addScaledVector(e, s * h); if (i % 3 === 2) L.push(p.clone()); if (p.distanceTo(o.centro) > o.alcance || (i > 6 && C.some(([x, y, z]) => Math.hypot(p.x - x, p.y - y, p.z - z) < r))) break; } L.push(p.clone()); return s < 0 ? L.reverse() : L; }).filter(l => l.length > 3);
}
/** Desenha os caminhos com ponta de seta e devolve quem faz a luz correr por eles. */
export function linhas(v: Vivo, L: readonly (readonly THREE.Vector3[])[], cor = CAMPO, r = .016, onde = .55) {
  const K = L.map(l => new THREE.CatmullRomCurve3([...l], false, 'centripetal')), o: OpcoesDoTecido = { cor, luz: .85, contorno: .2, relevo: 0 }, q = new THREE.Object3D(), Z = v3(0, 1, 0);
  K.forEach((k, i) => v.malha(new THREE.TubeGeometry(k, min(90, L[i].length * 3), r, 7), o)); v.muitas(new THREE.ConeGeometry(r * 3.6, r * 10, 16), o, K.length, (i, p) => { p.position.copy(K[i].getPointAt(onde)); p.quaternion.setFromUnitVectors(Z, K[i].getTangentAt(onde)); });
  const P = K.map(k => k.getSpacedPoints(60)), M = v.muitas(bola(r * 2, 10), { cor: '#ffffff', luz: 1, contorno: 0, relevo: 0 }, K.length * 2, () => {}); return (t: number) => { for (let i = 0; i < K.length * 2; i++) { const c = P[i % K.length], u = ((t * .16 + i * .137 + (i >= K.length ? .5 : 0)) % 1 + 1) % 1; q.position.copy(c[Math.floor(u * 60)]).lerp(c[min(60, Math.floor(u * 60) + 1)], u * 60 % 1); q.scale.setScalar(max(.001, min(1, u * 9, (1 - u) * 9))); q.updateMatrix(); M.setMatrixAt(i, q.matrix); } M.instanceMatrix.needsUpdate = true; };
}
/** Direções espalhadas por igual numa esfera. */
export const espalha = (n: number) => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, a = i * 2.399963, s = sqrt(1 - y * y); return v3(cos(a) * s, y, sin(a) * s); });
/** Direções em leque ao redor do eixo x: ângulos com o eixo e meridianos. */
export const leque = (A: readonly number[], n: number, giro = .4) => A.flatMap(g => Array.from({ length: n }, (_, i) => { const a = g * PI / 180, f = i * 2 * PI / n + giro; return v3(cos(a), sin(a) * cos(f), sin(a) * sin(f)); }));
/** Casca transparente de mesmo potencial. */
export const casca = (v: Vivo, r: number, em: Trio, cor = EQUI, opaco = .1) => v.malha(bola(r, 60), { cor, opaco, contorno: 1.3, borda: '#ffffff', relevo: 0, lustro: .4 }, { em: [...em], ordem: 6 });
/** Chapa metálica com sinais espalhados na face. */
export function placa(v: Vivo, mais: boolean, [w, h, p]: Trio, em: Trio, deitada = false) {
  const cor = mais ? POS : NEG, G = v.grupoVazio({ em: [...em], gira: deitada ? [0, 0, PI / 2] : [0, 0, 0] }); v.malha(new THREE.BoxGeometry(w, h, p, 4, 20, 20), { cor, luz: .22, contorno: .7, borda: '#ffffff', lustro: 1.2, relevo: .02, opaco: .82, denso: true }, { pai: G }); return G;
}
/** Relevo do potencial: a altura de cada ponto é o valor de `f`. Linhas de nível a cada `nivel`. */
export function relevo(v: Vivo, f: (x: number, z: number) => number, [w, p]: readonly [number, number], em: Trio, nivel = .22) {
  const g = new THREE.PlaneGeometry(w, p, 110, 70).rotateX(-PI / 2), P = g.getAttribute('position') as THREE.BufferAttribute, c = new Float32Array(P.count * 3), a = new THREE.Color(NEG), b = new THREE.Color('#d8d4ec'), d = new THREE.Color(POS), x = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const h = f(P.getX(i), P.getZ(i)); P.setY(i, h); if (h < 0) x.copy(b).lerp(a, min(1, -h * 1.1)); else x.copy(b).lerp(d, min(1, h * 1.1)); c.set([x.r, x.g, x.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals();
  return v.malha(g, { cor: '#ffffff', pintado: true, luz: .12, contorno: .5, borda: '#ffffff', lustro: .5, relevo: 0, lado: THREE.DoubleSide, pinta: `float nv = abs(fract(vP.y / ${nivel.toFixed(3)}) - .5); cor = mix(cor, vec3(1.), smoothstep(.44, .5, nv) * .55);` }, { em: [...em] });
}
/** Fração do ciclo de duração `T`, de 0 a 1. */
export const fase = (t: number, T: number, f = 0) => (((t / T + f) % 1) + 1) % 1;
/** Curva de mesmo potencial no plano da cena: anda sempre a 90° do campo até fechar. */
export function nivel(C: readonly Fonte[], p0: THREE.Vector3, h = .03) {
  const p = p0.clone(), L = [p.clone()], e = v3(), m = v3(); for (let i = 0; i < 900; i++) { campoDe(C, p, e).normalize(); m.set(p.x - e.y * h / 2, p.y + e.x * h / 2, p.z); campoDe(C, m, e).normalize(); p.x -= e.y * h; p.y += e.x * h; if (i % 3 === 2) L.push(p.clone()); if (i > 12 && p.distanceTo(p0) < h * 1.2) break; } return new THREE.CatmullRomCurve3(L, true, 'centripetal');
}
/** Contorno verde de uma equipotencial. */
export const contorno = (v: Vivo, c: THREE.Curve<THREE.Vector3>, r = .013, fechado = true) => v.malha(new THREE.TubeGeometry(c, 120, r, 7, fechado), { cor: EQUI, luz: .85, contorno: .2, relevo: 0 });
