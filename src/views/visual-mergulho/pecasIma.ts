import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { malhasDoOrgao } from './orgaos';
import { bola } from './pecasCelula';
import { caixa } from './pecasPlanta';
import { criatura } from './pecasGenetica';
import { escritos } from './pecasMedida';
import { CORRENTE } from './pecasCircuito';

/** Ímãs, agulhas, bobinas e campo magnético somado a partir das correntes. */
const { sin, cos, PI, max, min, floor } = Math, CIMA = v3(0, 1, 0);
export const NORTE = '#ff5a4a', SUL = '#3f86ff', CAMPO_B = '#7ee8ff', FORCA_B = '#ff8ad4';
type V3 = THREE.Vector3;
const LUZ: OpcoesDoTecido = { cor: '#ffffff', luz: .85, contorno: .2, relevo: 0 };

/** Ímã em barra ao longo de x, com o norte em +x. */
export function barra(v: Vivo, L: number, h: number, p: Peca) {
  const G = v.grupoVazio(p), o: Partial<OpcoesDoTecido> = { contorno: .5, borda: '#ffffff', lustro: 1.3, relevo: .01, luz: .08 }, e = escritos(v, ['N', 'S'], h * .62, '#ffffff', { pai: G }, 1.5);
  v.malha(caixa(L / 2, h, h * .8, .06, 24), { cor: NORTE, ...o }, { pai: G, em: [L / 4, 0, 0] }); v.malha(caixa(L / 2, h, h * .8, .06, 24), { cor: SUL, ...o }, { pai: G, em: [-L / 4, 0, 0] }); e(0, v3(L * .36, 0, h * .4 + .012)); e(1, v3(-L * .36, 0, h * .4 + .012)); return G;
}
/** Agulhas de bússola: a ponta vermelha é o norte. `d` precisa ter tamanho 1. */
export function agulhas(v: Vivo, n: number, L: number) {
  const g = () => new THREE.ConeGeometry(L * .15, L / 2, 20).translate(0, L / 4, 0), o: Partial<OpcoesDoTecido> = { luz: .4, contorno: .4, borda: '#ffffff', relevo: 0, lustro: .8 }, M = [v.muitas(g(), { cor: NORTE, ...o }, n, () => {}, { ordem: 7 }), v.muitas(g().rotateX(PI), { cor: '#e8f0ff', ...o }, n, () => {}, { ordem: 7 })], x = new THREE.Object3D();
  return (i: number, em: V3, d: V3, k = 1) => { x.position.copy(em); x.quaternion.setFromUnitVectors(CIMA, d); x.scale.setScalar(max(.001, k)); x.updateMatrix(); for (const m of M) { m.setMatrixAt(i, x.matrix); m.instanceMatrix.needsUpdate = true; } };
}
/** Campo de frente para a tela: ponto para quem vem, xis para quem entra. */
export function furos(v: Vivo, P: readonly V3[], sai: boolean, r = .07, cor = CAMPO_B) {
  const o = { ...LUZ, cor }, poe = (m: THREE.BufferGeometry) => v.muitas(m, o, P.length, (i, x) => x.position.copy(P[i])); poe(new THREE.TorusGeometry(r, r * .13, 8, 30)); if (sai) poe(bola(r * .36, 12)); else [1, -1].forEach(s => poe(new THREE.CapsuleGeometry(r * .11, r * 1.3, 4, 8).rotateZ(s * PI / 4)));
}
/** Fio em qualquer curva, com as cargas correndo dentro. */
export function condutor(v: Vivo, C: THREE.Curve<V3>, o: { n?: number; cor?: string; r?: number; fechado?: boolean; passos?: number; opaco?: number; pai?: THREE.Object3D } = {}) {
  const r = o.r ?? .05, n = o.n ?? 24, f = o.fechado ?? false, T = C.getSpacedPoints(800), x = new THREE.Object3D(); v.malha(new THREE.TubeGeometry(C, o.passos ?? 240, r, 12, f), { cor: o.cor ?? '#e08a4a', opaco: o.opaco ?? .55, denso: true, contorno: .9, borda: '#ffe8d0', lustro: 1.5, relevo: 0 }, { ordem: 6, pai: o.pai });
  const M = v.muitas(bola(r * 1.45, 12), { cor: CORRENTE, luz: .8, contorno: .5, borda: '#ffffff', relevo: 0 }, n, () => {}, { ordem: 7, pai: o.pai }), em = (u: number) => { const k = (((u % 1) + 1) % 1) * 800, i = floor(k); return T[i].clone().lerp(T[min(800, i + 1)], k - i); };
  return { em, anda: (s: number, k = 1) => { for (let i = 0; i < n; i++) { const u = (((i / n + s) % 1) + 1) % 1; x.position.copy(em(u)); x.scale.setScalar(max(.001, k * (f ? 1 : min(1, u * 14, (1 - u) * 14)))); x.updateMatrix(); M.setMatrixAt(i, x.matrix); } M.instanceMatrix.needsUpdate = true; } };
}
/** Pontos de uma bobina enrolada em torno de x. */
export const helice = (C: V3, R: number, L: number, voltas: number, porVolta = 24) => Array.from({ length: voltas * porVolta + 1 }, (_, i) => { const u = i / (voltas * porVolta), a = u * voltas * 2 * PI; return v3(C.x - L / 2 + L * u, C.y + R * cos(a), C.z + R * sin(a)); });
/** Volta única de raio R com eixo `e`. */
export const espira = (C: V3, R: number, e: V3, n = 72) => { const q = new THREE.Quaternion().setFromUnitVectors(v3(1, 0, 0), e.clone().normalize()); return Array.from({ length: n + 1 }, (_, i) => v3(0, R * cos(i / n * 2 * PI), R * sin(i / n * 2 * PI)).applyQuaternion(q).add(C)); };

/** Biot-Savart: cada pedacinho do fio soma o seu campo. */
export function campoDoFio(F: readonly (readonly V3[])[], p: V3, s = v3()) {
  s.set(0, 0, 0); for (const f of F) for (let i = 1; i < f.length; i++) { const a = f[i - 1], b = f[i], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, rx = p.x - (a.x + b.x) / 2, ry = p.y - (a.y + b.y) / 2, rz = p.z - (a.z + b.z) / 2, k = 1 / max(.02, Math.hypot(rx, ry, rz)) ** 3; s.x += (dy * rz - dz * ry) * k; s.y += (dz * rx - dx * rz) * k; s.z += (dx * ry - dy * rx) * k; } return s;
}
/** Linhas de indução: seguem o campo até fechar em si mesmas ou sair de `alcance`. */
export function fechar(F: readonly (readonly V3[])[], P: readonly V3[], centro: V3, alcance: number, h = .05) {
  const e = v3(), m = v3(), anda = (p0: V3, s: number) => { const p = p0.clone(), L = [p.clone()]; let fecha = false; for (let i = 0; i < 420; i++) { campoDoFio(F, p, e).normalize(); m.copy(p).addScaledVector(e, s * h / 2); campoDoFio(F, m, e).normalize(); p.addScaledVector(e, s * h); if (i % 3 === 2) L.push(p.clone()); if (i > 12 && p.distanceTo(p0) < h) { fecha = true; L.push(p0.clone()); break; } if (p.distanceTo(centro) > alcance) break; } return { L, fecha }; };
  return P.map(p => { const a = anda(p, 1); return a.fecha ? a.L : [...anda(p, -1).L.reverse().slice(0, -1), ...a.L]; }).filter(l => l.length > 3);
}
/** Anéis de campo em volta de um fio vertical. `(t, sentido, k)`: sentido 1 para a corrente que sobe. */
export function giros(v: Vivo, R: readonly number[], em: V3, porAnel = 4, cor = CAMPO_B) {
  const A = v.muitas(new THREE.TorusGeometry(1, .016, 8, 110).rotateX(PI / 2), { ...LUZ, cor }, R.length, (i, o) => { o.position.copy(em); o.scale.set(R[i], 1, R[i]); }), M = v.muitas(new THREE.ConeGeometry(.07, .2, 18), { ...LUZ, cor }, R.length * porAnel, () => {}), x = new THREE.Object3D(), d = v3(); void A;
  return (t: number, sentido = 1, k = 1) => { R.forEach((r, i) => { for (let j = 0; j < porAnel; j++) { const a = j / porAnel * 2 * PI + i * .5 + sentido * t * .55 / Math.sqrt(r); x.position.set(em.x + r * cos(a), em.y, em.z - r * sin(a)); x.quaternion.setFromUnitVectors(CIMA, d.set(-sin(a) * sentido, 0, -cos(a) * sentido)); x.scale.setScalar(max(.001, k)); x.updateMatrix(); M.setMatrixAt(i * porAnel + j, x.matrix); } }); M.instanceMatrix.needsUpdate = true; };
}
/** Bússola de verdade sobre um mapa antigo, com o norte do mostrador no fundo da cena. `aponta(ângulo)` gira a agulha a partir do norte. */
export function bussola(v: Vivo, k: number, em: Peca['em']) {
  const G = v.grupoVazio({ em }), D = v.grupoVazio({ pai: G, gira: [0, -PI / 4, 0] }); criatura(v, 'bussola', 11.88 * k, { pai: D, em: [.69 * k, .855 * k, -.5 * k] }, { contorno: .25, lustro: .5, relevo: .01 });
  const A = v.grupoVazio({ pai: G, em: [0, .1 * k, 0] }), g = () => new THREE.ConeGeometry(.13 * k, .66 * k, 4).rotateY(PI / 4).scale(1, 1, .3).translate(0, .33 * k, 0).rotateX(-PI / 2), o: Partial<OpcoesDoTecido> = { luz: .3, contorno: .5, borda: '#ffffff', lustro: 1.5, relevo: 0 }; v.malha(g(), { cor: '#e8281c', ...o }, { pai: A }); v.malha(g().rotateY(PI), { cor: '#f4f6fa', ...o }, { pai: A }); v.malha(bola(.07 * k, 20), { cor: '#d8a83a', ...o }, { pai: A }); return { G, aponta: (a: number) => { A.rotation.y = a; }, ponta: () => A.localToWorld(v3(0, 0, -.6 * k)) };
}
/** Ímã em ferradura de pé, com a abertura para +x e o campo na vertical. O meio do vão fica em `em`. */
export function ferradura(v: Vivo, L: number, em: Peca['em']) {
  const G = v.grupoVazio({ em }), k = L / 10; for (const { g } of malhasDoOrgao('ima', 12.86 * k)) { g.rotateX(PI / 2); v.malha(g, { cor: '#ffffff', pintado: true, contorno: .5, borda: '#ffe0dc', lustro: 1.4, relevo: 0, luz: .06 }, { pai: G, em: [-2.6 * k, 0, 0] }); }
  const e = escritos(v, ['N', 'S'], .26, '#ffffff', { pai: G }, 1.5); e(0, v3(1.6 * k, 3.6 * k, .5 * k + .02)); e(1, v3(1.6 * k, -3.6 * k, .5 * k + .02)); return { G, vao: 3.2 * k };
}
/** Dínamo aberto: o ímã com o eixo gira e desce para dentro das bobinas. `poe(giro, encaixe)`. */
export function dinamo(v: Vivo, k: number, em: Peca['em']) {
  const G = v.grupoVazio({ em }), R = v.grupoVazio({ pai: G }), C: Record<string, OpcoesDoTecido> = { magnet: { cor: '#3a3f4a', lustro: 1.2 }, WhitePlastic: { cor: '#e8ecf2', lustro: .8 }, axle: { cor: '#c4ccd8', lustro: 1.8 }, material: { cor: '#8a94a4', lustro: 1.5 }, material_1: { cor: '#6f7a8c', lustro: 1.5 }, material_2: { cor: '#e0853c', lustro: 1.6 }, plastic: { cor: '#262a34', lustro: .7 }, pipe: { cor: '#aab4c4', lustro: 1.4, opaco: .25, denso: true } };
  for (const { g, m } of malhasDoOrgao('dinamo', 4.8 * k)) v.malha(g, { contorno: .4, borda: '#ffffff', relevo: .01, ...(C[m.name] ?? { cor: '#8a94a4' }) }, { pai: ['magnet', 'WhitePlastic', 'axle'].includes(m.name) ? R : G }); return { G, poe: (a: number, desce: number) => { R.rotation.y = a; R.position.y = -1.62 * k * desce; } };
}
