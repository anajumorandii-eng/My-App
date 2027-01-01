import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import type { Plano, Ponto } from './tipos';
import { v3, type Vivo } from './vivo';
import { malhasDoOrgao, type NomeDoOrgao } from './orgaos';
import { bola } from './pecasCelula';
import { chao, criatura, encosta, poeira } from './pecasGenetica';
import { bosque } from './pecasEcologia';
import { escritos, letreiros } from './pecasMedida';

const { sin, cos, PI, max, min } = Math, CIMA = v3(0, 1, 0);
/** A mesma cor quer dizer a mesma grandeza em todos os capítulos de Mecânica. */
export const VEL = '#5ad0ff', ACE = '#ff8a5a', RES = '#ffd24a', DES = '#8df0a0';
const LUZ: Omit<OpcoesDoTecido, 'cor'> = { luz: .55, contorno: .5, borda: '#ffffff', lustro: .5, relevo: 0 };

/** Quanto girar cada modelo para a frente dele apontar para +x: cada arquivo olha para um lado. */
export const FRENTE: Partial<Record<NomeDoOrgao, number>> = { carro: -PI / 2, moto: 0, aviao: PI, lancha: PI / 2, metro: PI / 2, bicicleta: PI / 2, coelho: PI / 2, cagado: PI / 2, trator: PI / 2 };
/** Modelo com os pés na origem do grupo e a frente em +x; o grupo é que anda e vira. */
export function corpo(v: Vivo, nome: NomeDoOrgao, L: number, em: Ponto = [0, 0, 0], o: Partial<OpcoesDoTecido> = {}, vira = 0) {
  const G = v.grupoVazio(); encosta(criatura(v, nome, L, { pai: G, gira: [0, FRENTE[nome] ?? 0, 0] }, { relevo: .02, contorno: .35, borda: '#ffffff', lustro: .8, ...o }), 0); G.position.set(...em); G.rotation.y = vira; return G;
}
/** Cópias translúcidas do modelo, uma por instante, como numa foto de múltipla exposição. */
export function fantasmas(v: Vivo, nome: NomeDoOrgao, L: number, n: number, cor = '#bfe8ff', opaco = .2) {
  const M = malhasDoOrgao(nome, L), b = new THREE.Box3(), R = new THREE.Matrix4().makeRotationY(FRENTE[nome] ?? 0), x = new THREE.Object3D(); for (const { g } of M) { g.applyMatrix4(R); g.computeBoundingBox(); b.union(g.boundingBox!); }
  const I = M.map(({ g }) => { g.translate(0, -b.min.y, 0); return v.muitas(g, { cor, opaco, contorno: 1.2, borda: '#ffffff', lustro: .4, luz: .3, relevo: 0, denso: false }, n, () => {}, { ordem: 5 }); });
  return (i: number, em: THREE.Vector3, k = 1, vira = 0) => { x.position.copy(em); x.rotation.set(0, vira, 0); x.scale.setScalar(max(.0001, k)); x.updateMatrix(); for (const m of I) { m.setMatrixAt(i, x.matrix); m.instanceMatrix.needsUpdate = true; } };
}
/** Seta que muda de lugar, rumo e tamanho a cada quadro: sai de `a` e mede `d`. */
export function vetor(v: Vivo, cor: string, r = .035, pai?: THREE.Object3D) {
  const G = v.grupoVazio({ pai, ordem: 12 }), h = v.malha(new THREE.CylinderGeometry(r, r, 1, 18).translate(0, .5, 0), { cor, ...LUZ }, { pai: G }), c = v.malha(new THREE.ConeGeometry(r * 2.6, r * 5.4, 26).translate(0, r * 2.7, 0), { cor, ...LUZ }, { pai: G }), e = v3();
  return Object.assign((a: THREE.Vector3, d: THREE.Vector3) => { const L = d.length(), ponta = min(1, L / (r * 9)); G.visible = L > r * 1.5; if (!G.visible) return; G.position.copy(a); G.quaternion.setFromUnitVectors(CIMA, e.copy(d).divideScalar(L)); h.scale.set(ponta, max(.001, L - r * 5.4 * ponta), ponta); c.position.y = L - r * 5.4 * ponta; c.scale.setScalar(ponta); }, { G });
}
/** Um texto por vez, no mesmo lugar: número que muda enquanto a cena anda. */
export function placar(v: Vivo, textos: readonly string[], alt: number, cor = '#ffffff', prop = 6, deita = 0) {
  const e = escritos(v, textos, alt, cor, {}, prop); const g = new THREE.Euler(-deita * PI / 180, 0, 0); return (qual: number, em: THREE.Vector3, k = 1) => { for (let i = 0; i < textos.length; i++) e(i, em, i === qual ? k : 0, g); };
}
/** Letreiros virados para uma câmera que olha de cima, com a inclinação dela em graus. */
export const doAlto = (v: Vivo, L: readonly (readonly [string, number, number, number])[], alt: number, cor = '#ffffff', g = 56, prop = 5) => { const e = escritos(v, L.map(l => l[0]), alt, cor, {}, prop); L.forEach((l, i) => e(i, v3(l[1], l[2], l[3]), 1, new THREE.Euler(-g * PI / 180, 0, 0))); };
/** Chão rente: visto do alto, o relevo do chão de paisagem parecia musgo em pedra. */
export const solo = (v: Vivo, y: number, cor = '#6b8a44', mancha = '#54703a') => v.malha(new THREE.CircleGeometry(46, 90).rotateX(-PI / 2), { cor, mancha, manchas: .6, relevo: .16, grao: 3.4, contorno: .02, lustro: .03 }, { em: [4, y, -6] });
/** Estrada que segue qualquer curva do chão, com a faixa tracejada no meio. */
export function fita(v: Vivo, c: THREE.Curve<THREE.Vector3>, larg: number, y: number, n = 160) {
  const P: number[] = [], U: number[] = [], N: number[] = [], I: number[] = [], L = c.getLength(); for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), d = c.getTangentAt(i / n), l = v3(-d.z, 0, d.x).normalize().multiplyScalar(larg / 2); P.push(p.x - l.x, y, p.z - l.z, p.x + l.x, y, p.z + l.z); N.push(0, 1, 0, 0, 1, 0); U.push(i / n * L, 0, i / n * L, 1); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return v.malha(g, { cor: '#4a4d55', mancha: '#3a3d46', manchas: .5, relevo: .12, grao: 7, contorno: .02, lustro: .12, lado: THREE.DoubleSide, pinta: `float d = abs(vUv.y - .5) * ${larg.toFixed(3)}; float t = smoothstep(.03, .018, d) * smoothstep(0., .03, abs(fract(vUv.x * 1.2) - .5) - .22) + smoothstep(.03, .018, abs(d - ${(larg / 2 - .06).toFixed(3)})); cor = mix(cor, vec3(.95, .9, .76), clamp(t, 0., 1.) * .85);` });
}
/** Régua com um traço em cada ponta, para dizer quanto mede um trecho. */
export function cota(v: Vivo, cor: string, r = .016) {
  const f = v.fibras(3, { cor, ...LUZ, contorno: 0 }, r, 8); return (a: THREE.Vector3, b: THREE.Vector3, lado = CIMA, t = .1) => { const k = lado.clone().multiplyScalar(t); f.por(0, a, b, 0); f.por(1, a.clone().sub(k), a.clone().add(k), 0); f.por(2, b.clone().sub(k), b.clone().add(k), 0); f.pronto(); };
}
/** Faixa de asfalto que cruza a tela inteira. `corre` desliza a pintura do chão quando quem anda é a câmera. */
export function estrada(v: Vivo, y: number, z: number, larg = 1.5, faixas = 1) {
  const corre = { value: 0 }, L = larg.toFixed(3); v.malha(new THREE.PlaneGeometry(70, larg, 8, 8).rotateX(-PI / 2), { cor: '#4a4d55', mancha: '#33353c', manchas: .7, relevo: .3, grao: 7, contorno: .05, lustro: .15, uniforms: { corre }, cabeca: 'uniform float corre;', pinta: `float zz = vP.z / ${L} + .5, d = abs(fract(zz * ${(faixas + 1).toFixed(1)} + .5) - .5) * ${L} / ${(faixas + 1).toFixed(1)}; float dentro = step(.12, zz) * step(zz, .88), seg = smoothstep(.0, .03, abs(fract((vP.x + corre) * .8) - .5) - .22); float t = dentro * smoothstep(.035, .022, d) * seg + smoothstep(.03, .02, abs(min(zz, 1. - zz) - .05) * ${L}); cor = mix(cor, vec3(.95, .9, .76), clamp(t, 0., 1.) * .85);` }, { em: [4, y + .012, z] }); return corre;
}
/** Marcos à beira da estrada: placa com o número e o poste. */
export function marcos(v: Vivo, L: readonly (readonly [string, number])[], y: number, z: number, h = .55) {
  v.muitas(new THREE.CylinderGeometry(.018, .018, h, 10).translate(0, h / 2, 0), { cor: '#d8dce4', contorno: .5, lustro: 1, relevo: 0 }, L.length, (i, o) => o.position.set(L[i][1], y, z)); v.muitas(new THREE.BoxGeometry(.52, .25, .03), { cor: '#1f7a4c', contorno: .5, borda: '#ffffff', lustro: .5, relevo: 0, luz: .15 }, L.length, (i, o) => o.position.set(L[i][1], y + h, z)); letreiros(v, L.map(([t, x]) => [t, x, y + h, z + .025] as const), .17, '#ffffff', {}, 3);
}
/** Pista em anel, vista de cima: raio do meio e largura. */
export const anel = (v: Vivo, R: number, larg: number, em: Ponto, cor = '#4a4d55') => v.malha(new THREE.RingGeometry(R - larg / 2, R + larg / 2, 120, 4).rotateX(-PI / 2), { cor, mancha: '#33353c', manchas: .7, relevo: .3, grao: 7, contorno: .05, lustro: .15, lado: THREE.DoubleSide, pinta: `float r = length(vP.xz), a = atan(vP.z, vP.x); float t = smoothstep(.03, .018, abs(abs(r - ${R.toFixed(3)}) - ${(larg / 2 - .06).toFixed(3)})); cor = mix(cor, vec3(.95, .9, .76), t * .85);` }, { em: [...em] });
/** Círculo fino, desenhado no chão (deitado) ou de pé. */
export const roda = (v: Vivo, R: number, em: Ponto, cor: string, r = .014, deitado = true) => { const g = new THREE.TorusGeometry(R, r, 10, 120); if (deitado) g.rotateX(PI / 2); return v.malha(g, { cor, ...LUZ, contorno: .2 }, { em: [...em] }); };
/** Rastro de pontos: `rota(u)` dá o lugar, e só aparece o que já foi percorrido. */
export function rastro(v: Vivo, n: number, cor: string, rota: (u: number) => THREE.Vector3, r = .03) {
  const m = v.muitas(bola(r, 10), { cor, luz: .8, contorno: .3, relevo: 0 }, n, () => {}), P = Array.from({ length: n }, (_, i) => rota(i / (n - 1))), x = new THREE.Object3D(); return (u: number) => { for (let i = 0; i < n; i++) { x.position.copy(P[i]); x.scale.setScalar(i / (n - 1) <= u + 1e-4 ? 1 : .0001); x.updateMatrix(); m.setMatrixAt(i, x.matrix); } m.instanceMatrix.needsUpdate = true; };
}

export interface Curva { f: (t: number) => number; cor: string; area?: boolean; /** Onde a curva começa, para as que não existem perto do zero. */ de?: number }
/**
 * Gráfico dentro da cena, na escala do próprio movimento: `poe(t)` leva o ponto
 * pela curva e enche a área até ali, que no gráfico da velocidade é o deslocamento.
 */
export function grafico(v: Vivo, c: { em: Ponto; w: number; h: number; T: number; Y: readonly [number, number]; nomes: readonly [string, string]; curvas: readonly Curva[]; marcas?: readonly (readonly [string, number, number])[]; letra?: number }) {
  const [x0, y0, z0] = c.em, [a, b] = c.Y, px = (t: number) => x0 + t / c.T * c.w, py = (y: number) => y0 + (y - a) / (b - a) * c.h, zero = py(max(a, 0)), l = c.letra ?? .2;
  const lousa = v.malha(new THREE.PlaneGeometry(c.w + 1.3, c.h + .72), { cor: '#0b1622', opaco: .55, relevo: 0, contorno: 0, lustro: 0 }, { em: [x0 + c.w / 2 + .14, y0 + c.h / 2 + .02, z0 - .06], ordem: 2 }); void lousa;
  const eixo = v.fibras(2, { cor: '#e8f2ff', ...LUZ, contorno: 0 }, .013, 8); eixo.por(0, v3(x0, zero, z0), v3(x0 + c.w + .16, zero, z0), 0); eixo.por(1, v3(x0, y0 - .05, z0), v3(x0, y0 + c.h + .14, z0), 0); eixo.pronto(); v.muitas(new THREE.ConeGeometry(.04, .1, 16), { cor: '#e8f2ff', ...LUZ, contorno: 0 }, 2, (i, o) => { if (i) o.position.set(x0, y0 + c.h + .18, z0); else { o.position.set(x0 + c.w + .2, zero, z0); o.rotation.z = -PI / 2; } });
  letreiros(v, [[c.nomes[0], x0 + c.w + .5, zero, z0 + .02], [c.nomes[1], x0 + .32, y0 + c.h + .2, z0 + .02], ...(c.marcas ?? []).map(([t, X, Y]) => [t, px(X), py(Y), z0 + .03] as const)], l, '#ffffff', {}, 4); const N = 90, corta = { value: 0 };
  c.curvas.forEach(q => { const t0 = q.de ?? 0, pts = Array.from({ length: N + 1 }, (_, i) => { const t = t0 + i / N * (c.T - t0); return v3(px(t), py(q.f(t)), z0); }); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), N, .022, 10), { cor: q.cor, ...LUZ, luz: .8, contorno: .2 }); if (!q.area) return; const P = new Float32Array((N + 1) * 6), I: number[] = []; pts.forEach((p, i) => { P.set([p.x, zero, z0 - .02, p.x, p.y, z0 - .02], i * 6); if (i < N) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); v.malha(g, { cor: q.cor, opaco: .34, luz: .5, contorno: 0, relevo: 0, lustro: 0, lado: THREE.DoubleSide, uniforms: { corta }, cabeca: 'uniform float corta;', pinta: 'if (vP.x > corta) discard;' }, { ordem: 3 }); });
  const m = v.muitas(bola(.07, 18), { cor: '#ffffff', luz: .8, contorno: .6, relevo: 0 }, c.curvas.length, () => {}, { ordem: 13 }), x = new THREE.Object3D(), em = (t: number, i = 0) => v3(px(t), py(c.curvas[i].f(t)), z0 + .03);
  return { em, px, py, poe: (t: number) => { corta.value = px(t); c.curvas.forEach((_, i) => { x.position.copy(em(t, i)); x.updateMatrix(); m.setMatrixAt(i, x.matrix); }); m.instanceMatrix.needsUpdate = true; } };
}
/** Velocímetro: mostrador com ponteiro; `poe` recebe a velocidade na unidade da escala. */
export function velocimetro(v: Vivo, R: number, em: Ponto, topo: number, passo: number, unidade: string) {
  const G = v.grupoVazio({ em: [...em] }), a = (k: number) => PI * 1.2 - k / topo * PI * 1.4, n = topo / passo; v.malha(new THREE.CylinderGeometry(R, R, .08, 90).rotateX(PI / 2), { cor: '#10151d', contorno: .5, borda: '#7fb4e0', lustro: 1.2, relevo: 0 }, { pai: G }); v.malha(new THREE.TorusGeometry(R, .035, 16, 100), { cor: '#c8d0dc', contorno: .5, lustro: 1.8, relevo: 0 }, { pai: G, em: [0, 0, .03] });
  v.muitas(new THREE.BoxGeometry(.02, .1, .01), { cor: '#e8f2ff', ...LUZ, contorno: 0 }, n + 1, (i, o) => { const w = a(i * passo); o.position.set(cos(w) * R * .86, sin(w) * R * .86, .05); o.rotation.z = w - PI / 2; }, { pai: G }); letreiros(v, [...Array.from({ length: n + 1 }, (_, i) => { const w = a(i * passo); return [`${i * passo}`, cos(w) * R * .64, sin(w) * R * .64, .06] as const; }), [unidade, 0, -R * .58, .06]], R * .19, '#ffffff', { pai: G }, 4);
  const p = v.grupoVazio({ pai: G, em: [0, 0, .08] }); v.malha(new THREE.ConeGeometry(.035, R * .78, 14).translate(0, R * .32, 0), { cor: '#ff5a3a', ...LUZ }, { pai: p }); v.malha(bola(.07, 20), { cor: '#d8dee8', contorno: .5, lustro: 1.4, relevo: 0 }, { pai: p }); return { G, poe: (k: number) => { p.rotation.z = a(max(0, min(topo, k))) - PI / 2; } };
}
/** De 0 a 1 em `T` segundos, com uma pausa no fim antes de recomeçar. */
export const volta = (t: number, T: number, pausa = .2) => min(1, ((t / T) % 1 + 1) % 1 / (1 - pausa));
/** Câmera por cima, para o que acontece no plano do chão. `g` é a inclinação em graus. */
export const deCima = (g = 58, dist = 10.4, alvo: Ponto = [5.5, -1.2, 0]): Plano[] => { const w = g * PI / 180, q = (d: number, k: number): Ponto => [alvo[0] - .4 * k, alvo[1] + sin(w * k) * d, alvo[2] + cos(w * k) * d]; return [{ u: 0, de: q(dist * 1.45, .75), para: [alvo[0] - .8, alvo[1] + .3, alvo[2]] }, { u: .5, de: q(dist * 1.15, .92), para: [alvo[0] - .3, alvo[1], alvo[2]] }, { u: 1, de: q(dist, 1), para: alvo }]; };
/** Mata ao fundo que passa ao contrário do movimento e recomeça do outro lado. */
export const passa = (x: number, de = -8, ate = 16) => { const L = ate - de; return de + (((x - de) % L) + L) % L; };

/** Campo aberto com mata ao fundo: o chão de quase toda cena de estrada. Devolve o grupo das árvores, para quem precisa que elas passem. */
export function campo(v: Vivo, y: number, n = 13, verde = true, planta: 'arvore' | 'pinheiro' | 'cerejeira' | 'butia' | 'acacia' = 'arvore') {
  if (verde) chao(v, y, '#5f7a3c', '#3c5424'); else chao(v, y, '#6a5a44', '#40342a'); const po = poeira(v, 90, '#fff4d8', .018), pes = Array.from({ length: n }, (_, i) => [-14 + i * 3 + v.entre(-.35, .35), -8.5 + (i % 3) * 1.5, v.entre(.8, 1.25), v.entre(0, 6)] as const), B = bosque(v, planta, 3.6, pes, y, { contorno: .08 }); return { arvores: B.g, passo: (t: number) => { po(t); B.passo(t); } };
}
