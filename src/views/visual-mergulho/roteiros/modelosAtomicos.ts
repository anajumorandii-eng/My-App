import * as THREE from 'three';
import type { Lugar, Mergulho } from '../tipos';
import { mistura, suave, trecho, v3 } from '../vivo';
import type { OpcoesDoTecido } from '../tecido';
import { bola } from '../pecasCelula';
import { caixa } from '../pecasPlanta';
import { chao, poeira, vista } from '../pecasGenetica';
import { corrente } from '../pecasEcologia';
import { ATOMO, ELETRON, nucleoAtomico, nuvem, PROTON, pontosDoOrbital, vidro } from '../pecasQuimica';

const { sin, cos, PI, exp } = Math;
const METAL: OpcoesDoTecido = { cor: '#b8bcc8', mancha: '#7a808e', manchas: .3, grao: 2, relevo: .05, contorno: .5, borda: '#ffffff', lustro: 1.2 };
const LATAO: OpcoesDoTecido = { ...METAL, cor: '#d8a24a', mancha: '#9a6a24', borda: '#fff0c8' };
const MADEIRA: OpcoesDoTecido = { cor: '#8a5530', mancha: '#5a3018', manchas: .6, grao: 1.6, relevo: .12, contorno: .3, borda: '#ffe0b8', lustro: .3, pele: [.2, .2, .2, .8] };
const ciclo = (t: number, s: number, f = .5) => (((t - 21) / s + f) % 1 + 1) % 1;

const dalton: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#6a4226', '#3a2010'); const po = poeira(v, 150, '#ffe0a8', .022);
  const TIPO = [['#e8604a', '#a83a28', .5], ['#e8dcc4', '#b8a888', .38], ['#4a7ab8', '#2a4a80', .44]] as const, pel = (k: number): OpcoesDoTecido => ({ cor: TIPO[k][0], mancha: TIPO[k][1], manchas: .4, grao: 2.2, relevo: .06, contorno: .45, borda: '#fff0d8', lustro: .8, pele: [.2, .2, .2, .7] });
  const pilha = (k: number, x: number, z: number) => { const r = TIPO[k][2], l = [[-1, 0, 0], [1, 0, 0], [0, 0, 1.73], [0, 1.63, .58], [2, 0, 1.73], [1, 1.63, .58 + 1.1]].slice(0, k === 1 ? 6 : 4); v.muitas(bola(r, 44), pel(k), l.length, (i, o) => o.position.set(x + l[i][0] * r, Y + r + l[i][1] * r, z + l[i][2] * r)); }; pilha(0, 4.3, -.9); pilha(1, 6.5, -1.3); pilha(2, 8.5, -.8);
  const G = [0, 1, 2].map(i => { const g = v.grupoVazio({ em: [4.5 + i * 1.75, -.2 + (i % 2) * .3, .5], escala: .72 }), a = v.malha(bola(.5, 52), pel(0), { pai: g }), b = v.malha(bola(.38, 48), pel(1), { pai: g }), c = v.malha(bola(.38, 48), pel(1), { pai: g }); return { g, a, b, c }; });
  v.ponto('bola', () => v3(4.3, Y + 1.5, -.3)); v.ponto('junta', () => G[1].g.position.clone().add(v3(0, .35, .3))); v.ponto('outro', () => v3(8.5, Y + 1.25, -.2));
  return t => { po(t); G.forEach(({ g, b, c }, i) => { const u = ciclo(t, 11, .62 + i * .04), k = suave(trecho(u, .08, .38)) * (1 - suave(trecho(u, .92, 1))), d = mistura(1.25, .8, k); b.position.set(d * cos(.5), d * sin(.5), 0); c.position.set(-d * cos(.5), d * sin(.5), 0); g.rotation.set(.15 * sin(t * .5 + i), t * .35 * k + i, .1 * sin(t * .4 + i * 2)); g.position.y = -.2 + (i % 2) * .3 + .08 * sin(t * .7 + i * 2); }); };
};

const thomson: Lugar = v => {
  const po = poeira(v, 130, '#c8e0ff', .02), Y = .1, em = [6.15, Y, -.3] as const, T = v.grupoVazio({ em }), dobra = { value: 0 };
  const g = new THREE.LatheGeometry([[.001, -2.75], [.22, -2.72], [.34, -2.55], [.34, -.1], [.4, .15], [.95, 1.55], [1.05, 1.95], [.95, 2.2], [.001, 2.3]].map(([x, y]) => new THREE.Vector2(x, y)), 70); g.rotateZ(-PI / 2); v.malha(g, { cor: '#d0e8ff', opaco: .09, contorno: 1.3, borda: '#e8f6ff', lustro: 1.8, relevo: 0, lado: THREE.DoubleSide }, { pai: T, ordem: 14 });
  const disco = (x: number, r: number, furo: number, o: OpcoesDoTecido) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, PI * 2, false); if (furo) { const h = new THREE.Path(); h.absarc(0, 0, furo, 0, PI * 2, true); s.holes.push(h); } const d = new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, curveSegments: 40 }); d.rotateY(PI / 2); v.malha(d, o, { em: [x, 0, 0], pai: T }); }; disco(-2.45, .24, 0, METAL); disco(-1.6, .3, .07, LATAO);
  for (const s of [1, -1]) { v.malha(caixa(1, .05, .42, .05, 10), s > 0 ? { ...LATAO, cor: '#ff8a5a' } : { ...METAL, cor: '#7aa8ff' }, { em: [-.35, s * .24, 0], pai: T }); v.tubo([v3(-.35, s * .26, 0), v3(-.35, s * .55, 0), v3(-.2, s * .95, .05)], .02, METAL, { pai: T }, 20, 8); }
  const feixe = new THREE.CylinderGeometry(.035, .035, 4.6, 14, 90, true); feixe.rotateZ(-PI / 2); feixe.translate(-.1, 0, 0); const F: Partial<OpcoesDoTecido> = { uniforms: { dobra }, cabeca: 'uniform float dobra;', forma: 'vec3 forma(vec3 p) { float x = max(0., p.x + .85); return vec3(p.x, p.y + dobra * (x < 1. ? x * x * .11 : .11 + (x - 1.) * .22), p.z); }' }; v.malha(feixe, { cor: '#8affc0', luz: 1.6, contorno: 0, relevo: 0, ...F }, { pai: T }); const h = new THREE.CylinderGeometry(.13, .13, 4.6, 18, 90, true); h.rotateZ(-PI / 2); h.translate(-.1, 0, 0); v.malha(h, { cor: '#4affa0', soma: true, luz: .2, opaco: .35, contorno: 0, relevo: 0, pinta: 'alfa *= pow(nv, 2.);', ...F }, { pai: T, ordem: 10 });
  const alvo = v.malha(bola(.13, 22), { cor: '#c8ffe0', luz: 2, contorno: 0, relevo: 0 }, { pai: T, escala: [.3, 1, 1] }), P = v.grupoVazio({ em: [6.9, -2, .5] }); v.malha(bola(1.05, 60), { cor: '#ff9a5a', mancha: '#ff6a3a', manchas: .5, grao: 1.2, opaco: .42, contorno: 1.2, borda: '#ffe8d0', lustro: .9, relevo: .06, luz: .06 }, { pai: P, ordem: 8 });
  const el = Array.from({ length: 16 }, (_, i) => { const y = 1 - 2 * (i + .5) / 16, a = i * 2.39996, s = Math.sqrt(1 - y * y), r = .5 + .38 * ((i * .618) % 1); return v3(cos(a) * s * r, y * r, sin(a) * s * r); }); v.muitas(bola(.085, 18), ELETRON, 16, (i, o) => o.position.copy(el[i]), { pai: P });
  v.ponto('raio', () => v3(em[0] + .9, Y + .15 + .4 * dobra.value, .1)); v.ponto('placa', () => v3(em[0] - .35, Y + .4, .1)); v.ponto('massa', () => P.position.clone().add(v3(-.45, .75, .6))); v.ponto('passa', () => P.localToWorld(el[9].clone().multiplyScalar(1.1)));
  return t => { po(t); const u = ciclo(t, 9, .55); dobra.value = 1.15 * suave(trecho(u, .12, .4)) * (1 - suave(trecho(u, .8, .98))); alvo.position.set(2.2, dobra.value * (.11 + 2.05 * .22), 0); P.rotation.y = t * .2; };
};

const lamina: Lugar = v => {
  const Y = -2.75; chao(v, Y, '#4a3a34', '#241a18'); const po = poeira(v, 130, '#ffe8c0', .02), A = v.grupoVazio({ em: [6.35, -.95, -.2], gira: [.16, .5, 0] }), lustra: OpcoesDoTecido = { ...LATAO, relevo: .015, manchas: .15 }, perto = -2.75;
  const base = new THREE.CylinderGeometry(2.35, 2.45, .2, 90); v.malha(base, { ...MADEIRA, relevo: .04 }, { em: [0, -1.5, 0], pai: A }); v.malha(new THREE.TorusGeometry(2.36, .035, 10, 120).rotateX(PI / 2), lustra, { em: [0, -1.4, 0], pai: A });
  v.malha(caixa(1, .92, .92, .06, 30), { ...METAL, cor: '#7a8494', mancha: '#565e6e', relevo: .025, grao: 1.2 }, { em: [perto, 0, 0], pai: A }); v.malha(new THREE.CylinderGeometry(.13, .13, .16, 34).rotateZ(PI / 2), lustra, { em: [perto + .54, 0, 0], pai: A }); v.malha(new THREE.CylinderGeometry(.07, .07, .18, 24).rotateZ(PI / 2), { cor: '#ffe88a', luz: 1.6, contorno: 0, relevo: 0 }, { em: [perto + .55, 0, 0], pai: A }); v.malha(new THREE.CylinderGeometry(.09, .16, 1, 26), lustra, { em: [perto, -.95, 0], pai: A });
  const F = v.grupoVazio({ gira: [0, .18, 0], pai: A }); v.malha(new THREE.PlaneGeometry(1.1, 1.1, 60, 60).rotateY(PI / 2), { cor: '#ffc838', mancha: '#e09a20', manchas: .4, grao: 1.4, relevo: .1, contorno: .5, borda: '#fff4c0', lustro: 1.6, luz: .12, lado: THREE.DoubleSide, opaco: .9, denso: true, forma: 'vec3 forma(vec3 p) { return vec3(p.x + .02 * sin(p.z * 6. + p.y * 4.), p.yz); }' }, { pai: F });
  for (const s of [1, -1]) { v.malha(new THREE.CylinderGeometry(.035, .035, 1.24, 16), lustra, { em: [0, 0, s * .58], pai: F }); v.malha(new THREE.CylinderGeometry(.035, .035, 1.2, 16).rotateX(PI / 2), lustra, { em: [0, s * .6, 0], pai: F }); } v.malha(new THREE.CylinderGeometry(.05, .1, .8, 20), lustra, { em: [0, -1.02, 0], pai: A });
  const R = 2.1, tela = new THREE.CylinderGeometry(R, R, 1.15, 120, 1, true, -PI * .42, PI * 1.66); v.malha(tela, { cor: '#a8e0a0', mancha: '#78b088', manchas: .3, relevo: .02, contorno: 1, borda: '#e8ffe0', lustro: .6, opaco: .26, lado: THREE.DoubleSide }, { pai: A, gira: [0, PI * .08, 0], ordem: 9 }); for (const s of [1, -1]) v.malha(new THREE.TorusGeometry(R, .025, 10, 140, PI * 1.66).rotateX(PI / 2), lustra, { em: [0, s * .58, 0], gira: [0, PI * -.5 - PI * .75 , 0], pai: A });
  const rota = (i: number, u: number) => { const e = i % 23, s = v3(0, .08 * sin(i * 2.4), .08 * cos(i * 1.7)); if (u < .5) return A.localToWorld(v3(perto + .62, .04 * sin(i * 2.4), .04 * cos(i * 1.7)).lerp(s, u * 2)); const an = e === 7 ? 2.62 : e === 15 ? -1.2 : e === 19 ? .7 : .06 * sin(i * 3.1), k = (u - .5) * 2 * R * .97; return A.localToWorld(v3(s.x + cos(an) * k, s.y + (e === 7 ? .12 : 0) * k, s.z + sin(an) * k)); };
  const al = corrente(v, bola(1, 12), { cor: '#fff0a0', luz: 1.5, contorno: 0, relevo: 0 }, 115, .035, rota, .22), fl = v.muitas(bola(.07, 14), { cor: '#d8ffb0', luz: 2.2, contorno: 0, relevo: 0 }, 115, () => {}), o = new THREE.Object3D();
  v.ponto('fonte', () => A.localToWorld(v3(perto, .5, .2))); v.ponto('ouro', () => A.localToWorld(v3(0, .55, .2))); v.ponto('passa', () => A.localToWorld(v3(R, .1, 0))); v.ponto('volta', () => rota(7, .9));
  return t => { po(t); al(t); for (let i = 0; i < 115; i++) { const p = rota(i, 1), k = ((t * .22 + i * .618034) % 1 + 1) % 1; o.position.copy(p); o.scale.setScalar(k < .16 ? Math.max(.001, 1 - k / .16) : .001); o.updateMatrix(); fl.setMatrixAt(i, o.matrix); } fl.instanceMatrix.needsUpdate = true; };
};

const nucleo: Lugar = v => {
  const po = poeira(v, 170, '#ffe8c0', .016), N = [[6.2, -.9], [8.9, .75], [8.7, -2.75], [3.4, .8], [3.6, -2.9]] as const; N.forEach(([x, y], i) => { nucleoAtomico(v, 24, 34, i ? .045 : .06, { em: [x, y, -.2] }, i ? 9 : 16); nuvem(v, 1.55, '#ffb84a', { em: [x, y, -.2] }, i ? .12 : .2); });
  const el = v.muitas(bola(.035, 12), ELETRON, N.length * 14, () => {}), o = new THREE.Object3D(), ei = Array.from({ length: N.length * 14 }, () => ({ a: v.naEsfera(1).normalize(), b: v.naEsfera(1).normalize(), r: v.entre(.8, 1.5), w: v.entre(.5, 1) }));
  // Cada partícula alfa é empurrada pelos cinco núcleos: o desvio sai da conta, não do desenho.
  const M = 40, PAS = 130, C = Array.from({ length: M }, (_, i) => { const b = i < 34 ? -3.1 + i * .125 : -.9 + [.02, -.05, .09, -.13, .2, -.3][i - 34], p = v3(1.6, b, -.2), q = v3(1, 0, 0), l = [p.clone()]; for (let k = 0; k < PAS * 12; k++) { for (const [x, y] of N) { const dx = p.x - x, dy = p.y - y, d2 = dx * dx + dy * dy + .0004, f = .034 / (d2 * Math.sqrt(d2)); q.x += dx * f * .0056; q.y += dy * f * .0056; } p.x += q.x * .0056; p.y += q.y * .0056; if (k % 12 === 11) l.push(p.clone()); } return l; });
  C.forEach((l, i) => { const forte = i >= 34, c = new THREE.CatmullRomCurve3(l.filter((_, k) => k % 3 === 0)); if (i % 2 === 0 || forte) v.malha(new THREE.TubeGeometry(c, 110, forte ? .011 : .007, 6), { cor: forte ? '#ffd86a' : '#ffe8b0', soma: true, opaco: forte ? .55 : .25, luz: .3, contorno: 0, relevo: 0 }, { ordem: 7 }); });
  const sorteio = Array.from({ length: 100 }, (_, i) => i < 8 ? 34 + (i % 6) : Math.floor(v.sorte() * 34)).sort(() => v.sorte() - .5), al = corrente(v, bola(1, 14), { cor: '#fff0b0', luz: 1.3, contorno: 0, relevo: 0 }, 100, .05, (i, u) => { const l = C[sorteio[i]], k = u * (l.length - 1), a = Math.floor(k); return l[a].clone().lerp(l[Math.min(l.length - 1, a + 1)], k - a); }, .13);
  v.ponto('nucleo', () => v3(6.2, -.9, .1)); v.ponto('vazio', () => v3(7.15, -1.75, 0)); v.ponto('volta', () => C[34][Math.floor(PAS * .78)].clone().add(v3(.5, .12, 0)));
  return t => { po(t); al(t); ei.forEach((e, i) => { const [x, y] = N[Math.floor(i / 14)], a = t * e.w + i; o.position.set(x, y, -.2).addScaledVector(e.a, cos(a) * e.r).addScaledVector(e.b, sin(a) * e.r * .8); o.updateMatrix(); el.setMatrixAt(i, o.matrix); }); el.instanceMatrix.needsUpdate = true; };
};

const bohr: Lugar = v => {
  const po = poeira(v, 170, '#c8d8ff', .016), G = v.grupoVazio({ em: [5.75, -.95, -.2], gira: [1.05, 0, .12] }), R = [.5, .98, 1.5, 2.05]; v.malha(bola(.15, 34), { ...PROTON, luz: .5 }, { pai: G }); nuvem(v, .4, '#ff7a4a', { pai: G }, .5);
  R.forEach((r, i) => v.malha(new THREE.TorusGeometry(r, .013, 10, 160), { cor: '#9ab8ff', luz: .7 - i * .1, contorno: .4, relevo: 0 }, { pai: G })); const e = v.malha(bola(.1, 24), ELETRON, { pai: G }), halo = nuvem(v, .26, '#5ad0ff', { pai: G }, .7);
  const L = [['#ff4a3a', 2], ['#4ae8ff', 3]] as const, X = 8.55; v.malha(caixa(.5, 3, .1, .06, 14), { cor: '#0c0e18', contorno: .6, borda: '#7a88b8', lustro: .5, relevo: .02 }, { em: [X, -1.05, -.35] }); const RIS = [['#ff4a3a', .95], ['#4ae8ff', -.25], ['#5a6aff', -.75], ['#a85aff', -1.02]] as const, ris = RIS.map(([c, y]) => v.malha(caixa(.42, .06, .05, .02, 6), { cor: c, luz: 1.5, contorno: 0, relevo: 0 }, { em: [X, -1.05 + y, -.27] }));
  const onda = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 61 }, (_, i) => { const u = i / 60; return v3((u - .5) * 1.1, .13 * sin(u * PI * 10) * sin(u * PI), 0); })), 160, .022, 8), fot = L.map(([c]) => v.malha(onda, { cor: c, luz: 1.8, contorno: 0, relevo: 0 }));
  v.ponto('nivel', () => G.localToWorld(v3(-R[2], 0, 0))); v.ponto('ele', () => e.getWorldPosition(v3())); v.ponto('linha', () => v3(X, -1.05 + RIS[0][1], -.1)); v.ponto('nuc', () => G.localToWorld(v3(0, 0, .1)));
  return t => { po(t); const w = (t - 21) / 6 + .62, n = ((Math.floor(w) % 2) + 2) % 2, u = w - Math.floor(w), alto = L[n][1], sobe = suave(trecho(u, .1, .18)), cai = suave(trecho(u, .5, .56)), r = mistura(R[1], R[alto], sobe * (1 - cai)), a = t * 1.5; e.position.set(cos(a) * r, sin(a) * r, 0); halo.position.copy(e.position); const a5 = ((Math.floor(w) + .54 - .62) * 6 + 21) * 1.5, fim = G.localToWorld(v3(cos(a5) * R[1], sin(a5) * R[1], 0)); const k = trecho(u, .54, .78), alvo = v3(X, -1.05 + RIS[n][1], -.2); fot.forEach((f, i) => { f.visible = i === n && k > 0 && k < 1; f.position.copy(fim).lerp(alvo, k); f.rotation.z = Math.atan2(alvo.y - fim.y, alvo.x - fim.x); }); ris.forEach((m, i) => m.scale.setScalar(i === n && u > .78 ? 1 + .5 * exp(-(u - .78) * 14) : 1)); };
};

const orbital: Lugar = v => {
  const po = poeira(v, 150, '#d8d0ff', .016), P: OpcoesDoTecido = { cor: '#ffffff', luz: .55, contorno: .3, relevo: 0 }, lista = [{ x: 4.4, y: -.35, R: 1.05 }, { x: 6.9, y: -.75, R: 1.7 }, { x: 4.75, y: -2.35, R: 1.15 }].map(({ x, y, R }) => ({ g: v.grupoVazio({ em: [x, y, -.1] }), R }));
  pontosDoOrbital(v, 1900, lista[0].R, p => exp(-p.length() * 4.6), .019, P, { pai: lista[0].g }, (_, c) => c.set('#6ad8ff')); pontosDoOrbital(v, 3600, lista[1].R, p => { const r = p.length(), k = p.y / (r + .001); return 9 * r * r * exp(-r * 3.9) * k ** 4; }, .02, P, { pai: lista[1].g }, (q, c) => c.set(q.y > 0 ? '#ff9a5a' : '#ffd86a')); pontosDoOrbital(v, 2400, lista[2].R, p => { const r = p.length() + .001, k = p.x * p.y / (r * r); return 260 * r * r * exp(-r * 6.2) * k ** 4; }, .017, P, { pai: lista[2].g }, (_, c) => c.set('#c88aff'));
  nuvem(v, .5, '#4ac0ff', { pai: lista[0].g }, .35); for (const s of [1, -1]) nuvem(v, .62, s > 0 ? '#ff8a4a' : '#ffc84a', { pai: lista[1].g, em: [0, s * .72, 0] }, .3); lista.forEach(({ g }, i) => v.malha(bola(i ? .06 : .05, 20), { ...PROTON, luz: .8 }, { pai: g }));
  lista[1].g.rotation.z = -.35; v.ponto('s', () => lista[0].g.localToWorld(v3(0, .5, 0))); v.ponto('p', () => lista[1].g.localToWorld(v3(0, .95, .2))); v.ponto('d', () => lista[2].g.localToWorld(v3(.5, -.45, .2))); v.ponto('nuc', () => lista[1].g.localToWorld(v3(0, 0, .1))); return t => { po(t); lista.forEach(({ g }, i) => { g.rotation.y = t * (.18 + i * .05); }); };
};

const plano = vista(15, 12, 10.2, [5.5, -1.1, 0]);
export const modelosAtomicos: Mergulho = {
  id: 'summary-quimica-evolucao-dos-modelos-atomicos', materia: 'quimica', nome: 'Cem anos procurando o átomo',
  atos: [
    { trilho: 'Dalton', quando: '1808', onde: 'Sobre uma mesa na Inglaterra', titulo: ['Bolinhas', 'que não se partem.'], tom: 'bancada', lugar: dalton, dura: 12,
      texto: 'Dalton via que as substâncias reagem sempre na mesma proporção. A explicação dele: a matéria é feita de átomos, esferas maciças e indivisíveis. Cada elemento tem a sua. Um composto junta sempre os mesmos números delas. Ninguém falava ainda em carga ou elétron.',
      gancho: 'E se a bolinha tiver partes?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Átomo de um elemento', em: 'bola', d: 4, nota: 'Todos iguais entre si, na ideia de Dalton.' }, { t: 'Composto', em: 'junta', d: 4, nota: 'Sempre uma vermelha e duas claras: proporção fixa.' }, { t: 'Outro elemento', em: 'outro', d: 4, nota: 'Outro elemento é outro tipo de átomo, com outra massa.' }] },
    { trilho: 'Thomson', quando: '1897', onde: 'Num tubo quase sem ar', titulo: ['Há algo', 'menor que o átomo.'], tom: 'nervo', lugar: thomson, dura: 12,
      texto: 'Num tubo quase vazio, um raio sai do polo negativo e se curva para a placa positiva. Então ele é feito de partículas negativas: os elétrons. Para Thomson, o átomo seria uma massa positiva com elétrons espalhados nela, como passas num pudim.',
      gancho: 'Como testar esse pudim?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Raio catódico', em: 'raio', d: 4, nota: 'É o mesmo com qualquer metal: todo átomo tem elétrons.' }, { t: 'Placa positiva', em: 'placa', d: 4, nota: 'Atrai o raio, e isso revela a carga negativa dele.' }, { t: 'Massa positiva', em: 'massa', d: 4, nota: 'A carga positiva estaria espalhada por igual.' }, { t: 'Elétron', em: 'passa', d: 4, nota: 'Quase duas mil vezes mais leve que o hidrogênio.' }] },
    { trilho: 'Lâmina de ouro', quando: '1911', onde: 'Num laboratório em Manchester', titulo: ['Quase todas passam.', 'Algumas voltam.'], tom: 'tempestade', lugar: lamina, dura: 14,
      texto: 'Rutherford lançou partículas alfa, positivas, contra uma folha finíssima de ouro. Quase todas atravessaram sem desviar. Umas poucas mudaram muito de rumo, e raras voltaram. Era como atirar um projétil num lenço de papel e vê-lo ricochetear.',
      gancho: 'O que elas encontraram lá dentro?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Fonte de partículas alfa', em: 'fonte', d: 4, nota: 'São núcleos de hélio, com carga positiva.' }, { t: 'Lâmina de ouro', em: 'ouro', d: 4, nota: 'Fina a ponto de ter poucas centenas de átomos.' }, { t: 'A maioria passa', em: 'passa', d: 4, nota: 'Cada choque com a tela em volta acende um brilho.' }, { t: 'Uma volta', em: 'volta', d: 4, nota: 'O pudim de passas não explica esse retorno.' }],
      previsao: { pergunta: 'O que faz uma partícula alfa voltar?', opcoes: ['Um núcleo pequeno e positivo', 'Um elétron no caminho'], certa: 0, porque: 'O elétron é leve demais. Só uma carga positiva concentrada empurra tão forte.' } },
    { trilho: 'Núcleo', quando: 'No mesmo experimento', onde: 'Dentro do ouro', titulo: ['O átomo', 'é quase vazio.'], tom: 'nucleo', lugar: nucleo, dura: 14,
      texto: 'Toda a carga positiva e quase toda a massa ficam num ponto minúsculo: o núcleo. Quem passa longe dele segue reto. Quem chega perto é empurrado com força. O resto é espaço vazio, com elétrons em volta. Se o átomo fosse um estádio, o núcleo seria uma bolinha no centro.',
      gancho: 'E por que o elétron não cai?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Núcleo', em: 'nucleo', d: 4, nota: 'Pequeno, denso e positivo. Aqui está muito ampliado.' }, { t: 'Espaço vazio', em: 'vazio', d: 4, nota: 'É por ele que a maioria das partículas passa.' }, { t: 'Desvio forte', em: 'volta', d: 4, nota: 'Só acontece com quem mira quase no centro.' }] },
    { trilho: 'Bohr', quando: '1913', onde: 'Num átomo de hidrogênio', titulo: ['Cada salto', 'tem uma cor.'], tom: 'profundo', lugar: bohr, dura: 12,
      texto: 'Bohr propôs que o elétron só pode ficar em certos níveis de energia. Neles, ele não perde energia e não cai. Para subir, absorve a energia exata. Ao descer, devolve essa energia como luz. Por isso o hidrogênio brilha em poucas cores, sempre as mesmas.',
      gancho: 'Mas ele gira mesmo em círculos?', planos: plano, retrato: .7,
      rotulos: [{ t: 'Nível de energia', em: 'nivel', d: 4, nota: 'Entre um nível e outro o elétron não pode ficar.' }, { t: 'Elétron', em: 'ele', d: 4, nota: 'Mais longe do núcleo, mais energia ele tem.' }, { t: 'Linha vermelha', em: 'linha', d: 4, nota: 'É a luz do salto do nível 3 para o nível 2.' }] },
    { trilho: 'Orbital', quando: 'De 1926 até hoje', onde: 'Em volta do núcleo', titulo: ['Não há trilho.', 'Há chance.'], tom: 'nucleo', lugar: orbital, dura: 14,
      texto: 'Não dá para saber ao mesmo tempo onde o elétron está e para onde vai. O que se calcula é a chance de achá-lo. Orbital é a região onde ela é grande. Em cada um cabem dois elétrons, de spins opostos.',
      gancho: '', planos: plano, retrato: .7,
      rotulos: [{ t: 'Orbital s', em: 's', d: 4, nota: 'Esférico: a chance é igual em todas as direções.' }, { t: 'Orbital p', em: 'p', d: 4, nota: 'Dois lóbulos. No plano entre eles, a chance é zero.' }, { t: 'Orbital d', em: 'd', d: 4, nota: 'Quatro lóbulos. Aparece a partir do nível 3.' }] },
  ],
  fecho: 'Cada modelo caiu diante de um experimento: esfera, pudim, núcleo, níveis e, por fim, orbitais.',
};
