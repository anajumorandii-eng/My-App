import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { criatura } from './pecasGenetica';
import { placar } from './pecasMecanica';

const { PI, sin, max, min, abs, sqrt, floor } = Math, CIMA = v3(0, 1, 0);
export const LUZ_A = '#ffe27a', LUZ_B = '#7ee8ff', LUZ_C = '#ff9ad0', FANTASMA = '#ffffff';
type P3 = THREE.Vector3;

/** Raios de luz em linha quebrada. `poe` recebe os caminhos e quanto a luz já andou neles. */
export function raios(v: Vivo, cor: string, total: number, r = .016, o: Partial<OpcoesDoTecido> = {}) {
  const m: OpcoesDoTecido = { cor, luz: 1.15, contorno: 0, relevo: 0, ...o }, M = v.muitas(new THREE.CylinderGeometry(r, r, 1, 10).translate(0, .5, 0), m, total, () => {}, { ordem: 10 }), S = v.muitas(new THREE.ConeGeometry(r * 3.4, r * 9.5, 16), m, total, () => {}, { ordem: 10 }), q = new THREE.Object3D(), d = v3(), nada = (x: THREE.InstancedMesh, i: number) => { q.scale.setScalar(1e-4); q.updateMatrix(); x.setMatrixAt(i, q.matrix); };
  return (L: readonly (readonly P3[])[], anda = 1, seta = .55) => {
    let i = 0; for (const c of L) { let T = 0; for (let k = 1; k < c.length; k++) T += c[k].distanceTo(c[k - 1]); let falta = T * anda;
      for (let k = 1; k < c.length && i < total; k++) { d.copy(c[k]).sub(c[k - 1]); const l = d.length(), u = min(l, falta); falta -= u; if (u < 1e-3) continue; q.position.copy(c[k - 1]); q.quaternion.setFromUnitVectors(CIMA, d.divideScalar(l)); q.scale.set(1, u, 1); q.updateMatrix(); M.setMatrixAt(i, q.matrix); if (l > .42 && u > l * seta) { q.position.addScaledVector(d, l * seta); q.scale.setScalar(1); q.updateMatrix(); S.setMatrixAt(i, q.matrix); } else nada(S, i); i++; } }
    for (; i < total; i++) { nada(M, i); nada(S, i); } M.instanceMatrix.needsUpdate = true; S.instanceMatrix.needsUpdate = true;
  };
}
/** Prolongamento tracejado: por ali a luz não passa. */
export function tracos(v: Vivo, cor = FANTASMA, total = 90, r = .011) {
  const M = v.muitas(new THREE.CylinderGeometry(r, r, 1, 8), { cor, luz: .8, contorno: 0, relevo: 0 }, total, () => {}, { ordem: 10 }), q = new THREE.Object3D(), d = v3();
  return (L: readonly (readonly [P3, P3])[]) => { let i = 0; for (const [a, b] of L) { d.copy(b).sub(a); const l = d.length(); if (l < .05) continue; d.divideScalar(l); const n = max(1, floor(l / .15)); q.quaternion.setFromUnitVectors(CIMA, d); for (let k = 0; k < n && i < total; k++, i++) { q.position.copy(a).addScaledVector(d, (k + .5) * l / n); q.scale.set(1, .085, 1); q.updateMatrix(); M.setMatrixAt(i, q.matrix); } } q.scale.setScalar(1e-4); q.updateMatrix(); for (; i < total; i++) M.setMatrixAt(i, q.matrix); M.instanceMatrix.needsUpdate = true; };
}

const VIDRO: OpcoesDoTecido = { cor: '#a8dcff', opaco: .2, contorno: 1.1, borda: '#f0faff', lustro: 1.6, relevo: 0, afina: 1.6, denso: false };
/** Lente de perfil: `meio` e `beira` são as meias espessuras no centro e na borda. */
export function vidro(v: Vivo, meio: number, beira: number, R: number, p: Peca, cor?: string) {
  const e = (y: number) => meio + (beira - meio) * (y / R) ** 2, pts: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const y = R * i / 24; pts.push(new THREE.Vector2(y, -e(y))); } for (let i = 24; i >= 0; i--) { const y = R * i / 24; pts.push(new THREE.Vector2(y, e(y))); }
  return v.casca(new THREE.LatheGeometry(pts, 80).rotateZ(PI / 2), { ...VIDRO, ...(cor ? { cor } : {}) }, p);
}
/** Espelho esférico de perfil, com o vértice na origem. `lado` 1: a face que reflete olha para −x e é côncava; −1: convexa. */
export function calota(v: Vivo, raio: number, abre: number, lado: 1 | -1, p: Peca) {
  const n = 30, A = Math.asin(abre / raio), f = (k: number) => Array.from({ length: n + 1 }, (_, i) => { const a = A * i / n; return new THREE.Vector2(raio * sin(a), k + lado * -raio * (1 - Math.cos(a))); }), g = (k: number) => new THREE.LatheGeometry(f(k), 90).rotateZ(-PI / 2), G = v.grupoVazio(p);
  v.malha(g(0), { cor: '#6f93b4', contorno: .55, borda: '#e8f4ff', lustro: 2.4, luz: .04, relevo: 0, lado: THREE.DoubleSide, opaco: .8, denso: true }, { pai: G, ordem: 3 }); v.malha(g(.07), { cor: '#3c4656', contorno: .5, borda: '#aebccc', lustro: .7, relevo: 0, lado: THREE.DoubleSide, opaco: .55, denso: true }, { pai: G, ordem: 2 }); v.malha(new THREE.TorusGeometry(abre, .035, 14, 90).rotateY(PI / 2), { cor: '#c9a24a', contorno: .5, borda: '#fff2c4', lustro: 1.8, relevo: 0 }, { pai: G, em: [-lado * raio * (1 - Math.cos(A)) + .035, 0, 0] }); return G;
}
/** Vela de verdade, de altura 1 com a chama; a base fica na origem. `clara` faz dela uma imagem de luz. */
export function castical(v: Vivo, clara = false, p: Peca = {}) {
  const G = v.grupoVazio(p), D = .7855, o: Partial<OpcoesDoTecido> = clara ? { opaco: .5, denso: true, luz: .35, contorno: 1, borda: '#ffffff' } : { luz: .16, contorno: .5, borda: '#fff2da' }, c = criatura(v, 'vela', D, { pai: G, ...(clara ? { ordem: 8 } : {}) }, { relevo: .02, lustro: .5, ...o }); c.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c); c.position.y -= b.min.y - G.getWorldPosition(v3()).y; const alto = b.max.y - b.min.y;
  const fogo = (r: number, h: number) => new THREE.LatheGeometry(Array.from({ length: 21 }, (_, i) => { const u = i / 20; return new THREE.Vector2(r * sin(PI * u ** .7) * (1 - u * .25) + 1e-4, u * h); }), 28), treme = 'vec3 forma(vec3 p) { float k = p.y * p.y; p.x += sin(tempo * 5. + p.y * 12.) * .16 * k; p.z += cos(tempo * 4.1) * .12 * k; return p; }', x = b.min.x + (b.max.x - b.min.x) * .5 - G.getWorldPosition(v3()).x, h = 1 - alto;
  v.malha(fogo(.062, h + .05), { cor: '#ff9a34', luz: 1.25, opaco: clara ? .5 : .7, denso: true, contorno: 0, relevo: 0, forma: treme }, { pai: G, em: [x, alto - .05, 0], ordem: 9 }); v.malha(fogo(.032, h * .62), { cor: '#fff2b8', luz: 1.6, contorno: 0, relevo: 0, forma: treme }, { pai: G, em: [x, alto - .035, 0], ordem: 9 }); return G;
}

export interface Banco { tipo: 'lente' | 'espelho'; f: number; /** Centro da lente ou vértice do espelho. */ em: readonly [number, number]; h: number; abre?: number; /** Distância marcada depois de F: 2F na lente, C no espelho. */ marcas?: boolean; sai?: number; chao?: number; semVidro?: boolean; quais?: readonly (0 | 1 | 2)[] }
/**
 * Banco óptico: vela, lente ou espelho e a imagem no lugar que a equação de Gauss manda.
 * Os raios saem da ponta da chama e são calculados, não desenhados à mão.
 */
export function banco(v: Vivo, { tipo, f, em: [X, Y], h, abre = .95, marcas = true, sai = 2.2, chao = -2.75, semVidro = false, quais = [0, 1, 2] }: Banco) {
  const s = tipo === 'lente' ? 1 : -1, C = v3(X, Y, 0), aco: OpcoesDoTecido = { cor: '#8a94a4', contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: 0 };
  if (!semVidro) { if (tipo === 'espelho') calota(v, 2 * abs(f), abre, f > 0 ? 1 : -1, { em: [X, Y, 0] }); else if (f > 0) vidro(v, .17, .025, abre, { em: [X, Y, 0] }); else vidro(v, .035, .2, abre, { em: [X, Y, 0] }); }
  v.malha(new THREE.CylinderGeometry(.008, .008, 5.2, 8).rotateZ(PI / 2), { cor: '#ffffff', luz: .5, contorno: 0, relevo: 0, opaco: .55 }, { em: [5.85, Y, 0], ordem: 3 }); const poste = (x: number, y = Y) => v.malha(new THREE.CylinderGeometry(.03, .03, 1, 16).translate(0, -.5, 0), aco, { em: [x, y, 0], escala: [1, y - chao, 1] }); poste(X, Y - abre); const pv = poste(X - 2); v.malha(new THREE.CylinderGeometry(.16, .16, .03, 30), aco, { pai: pv, em: [0, 0, 0] });
  if (marcas) { const L = tipo === 'lente' ? [['F', 1], ['F', -1], ['2F', 2], ['2F', -2]] as const : [['F', 1], ['C', 2]] as const; for (const [n, k] of L) { const x = X + (tipo === 'lente' ? 1 : -1) * k * abs(f) * (tipo === 'espelho' ? Math.sign(f) : 1); if (x < 3.35 || x > 8.4) continue; v.malha(new THREE.SphereGeometry(.045, 18, 14), { cor: '#ffffff', luz: .9, contorno: 0, relevo: 0 }, { em: [x, Y, 0], ordem: 9 }); placar(v, [n], .2, '#ffffff', 2)(0, v3(x, Y - .2, .05)); } }
  const O = castical(v, false), I = castical(v, true), R = [LUZ_A, LUZ_B, LUZ_C].map(c => raios(v, c, 3)), T = tracos(v), im = v3(), topo = v3();
  return { O, I, imagem: () => im.clone(), objeto: () => topo.clone(), centro: C, poe: (p: number, k = 1) => {
    const q = 1 / f - 1 / p, pi = 1 / q, A = -pi / p, longe = !isFinite(pi) || abs(pi) > 5.2; O.position.set(X - p, Y, 0); O.scale.setScalar(h); pv.position.x = X - p; topo.set(X - p, Y + h, 0); im.set(X + s * pi, Y + A * h, 0); I.visible = !longe && k > .8; if (!longe) { I.position.set(X + s * pi, Y, 0); I.scale.setScalar(max(.001, abs(A) * h * min(1, (k - .8) * 5))); I.rotation.z = A < 0 ? PI : 0; }
    const ys = [h, 0, A * h], fundo: [P3, P3][] = []; R.forEach((r, i) => { const y = ys[i]; if (longe && i === 2 || abs(y) > abre * 1.02 || !quais.includes(i as 0 | 1 | 2)) { r([], 0); return; } const dx = tipo === 'espelho' ? -Math.sign(f) * (2 * abs(f) - sqrt(max(0, 4 * f * f - y * y))) : 0, a = v3(X + dx, Y + y, 0), m = -h / p - y * q, L = pi > 0 && !longe ? max(sai, pi + .35) : sai; r([[topo, a, v3(X + s * L, Y + y + m * L, 0)]], k); if (pi < 0 && !longe && k > .8) fundo.push([a, im.clone()]); }); T(fundo); return { pi, A };
  } };
}
/** Feixe paralelo ao eixo que atravessa a lente ou bate no espelho: devolve os caminhos. */
export const paralelos = (X: number, Y: number, f: number, n: number, abre: number, de: number, ate: number, s = 1) => Array.from({ length: n }, (_, i) => { const y = abre * (i / (n - 1) * 2 - 1), dx = s < 0 ? -Math.sign(f) * (2 * abs(f) - sqrt(max(0, 4 * f * f - y * y))) : 0; return [v3(de, Y + y, 0), v3(X + dx, Y + y, 0), v3(X + s * ate, Y + y - y / f * ate, 0)]; });
/** Olho visto de lado, olhando para `giro`. */
export function olhar(v: Vivo, em: [number, number, number], tam: number, giro: number) { return criatura(v, 'olho', tam, { em, gira: [0, giro, 0] }, { relevo: .01, lustro: 1.2 }); }
/** Cota de desenho técnico: barra com pontas e o valor embaixo. */
export function cota(v: Vivo, textos: readonly string[], cor = '#ffffff', alt = .22, prop = 7) {
  const M = v.muitas(new THREE.BoxGeometry(1, 1, 1), { cor, luz: .9, contorno: 0, relevo: 0 }, 3, () => {}, { ordem: 10 }), T = placar(v, textos, alt, cor, prop), q = new THREE.Object3D();
  return (a: number, b: number, y: number, qual = 0, z = .05) => { const d = abs(b - a); [[(a + b) / 2, d, .014], [a, .016, .13], [b, .016, .13]].forEach(([x, w, h], i) => { q.position.set(x, y, z); q.scale.set(max(.001, w), h, .012); q.updateMatrix(); M.setMatrixAt(i, q.matrix); }); M.instanceMatrix.needsUpdate = true; T(qual, v3((a + b) / 2, y - .2, z)); };
}
/** Tanque de vidro com água até `nivel` (fração da altura). */
export function tanque(v: Vivo, w: number, h: number, d: number, em: readonly [number, number, number], nivel = .8, cor = '#5ab8e8') {
  v.malha(new THREE.BoxGeometry(w, h, d), { cor: '#dff2ff', opaco: .08, denso: true, contorno: 1.3, borda: '#ffffff', lustro: 1.8, relevo: 0, lado: THREE.DoubleSide }, { em: [em[0], em[1] + h / 2, em[2]], ordem: 13 }); const A = v.malha(new THREE.BoxGeometry(w - .04, 1, d - .04).translate(0, .5, 0), { cor, opaco: .32, denso: true, contorno: .5, borda: '#e0f8ff', lustro: 1.2, relevo: 0 }, { em: [em[0], em[1] + .02, em[2]], ordem: 12 }); A.scale.y = h * nivel; return Object.assign(A, { topo: em[1] + .02 + h * nivel });
}
/** Lei de Snell no plano: `d` chega, `n` é a normal contra a luz, `r` = n1/n2. Sem saída, devolve nulo. */
export function desvia(d: P3, n: P3, r: number) { const c = -d.dot(n), k = 1 - r * r * (1 - c * c); return k < 0 ? null : d.clone().multiplyScalar(r).addScaledVector(n, r * c - sqrt(k)); }
