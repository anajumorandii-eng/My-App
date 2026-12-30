import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import type { OpcoesDoTecido } from './tecido';

const { sin, cos, PI, max } = Math, CIMA = v3(0, 1, 0);

/** Corpo mole ao longo de um caminho, de seção oval: `larg` e `esp` são os meios-eixos em cada ponto `u`. O `vUv.x` corre pelo comprimento. */
export function corpoMole(pontos: readonly THREE.Vector3[], larg: (u: number) => number, esp: (u: number) => number, passos = 400, lados = 28, vira = 0) {
  const c = new THREE.CatmullRomCurve3([...pontos]), { normals: N, binormals: B } = c.computeFrenetFrames(passos), P = new Float32Array((passos + 1) * (lados + 1) * 3), U = new Float32Array((passos + 1) * (lados + 1) * 2), I: number[] = [], q = v3(), n = v3(), b = v3();
  for (let i = 0; i <= passos; i++) { const u = i / passos, w = larg(u), h = esp(u); c.getPointAt(u, q); n.copy(N[i]).multiplyScalar(cos(vira)).addScaledVector(B[i], sin(vira)); b.copy(B[i]).multiplyScalar(cos(vira)).addScaledVector(N[i], -sin(vira));
    for (let j = 0; j <= lados; j++) { const a = j / lados * PI * 2, k = i * (lados + 1) + j; P[k * 3] = q.x + n.x * cos(a) * w + b.x * sin(a) * h; P[k * 3 + 1] = q.y + n.y * cos(a) * w + b.y * sin(a) * h; P[k * 3 + 2] = q.z + n.z * cos(a) * w + b.z * sin(a) * h; U[k * 2] = u; U[k * 2 + 1] = j / lados; if (i < passos && j < lados) I.push(k, k + 1, k + lados + 1, k + 1, k + lados + 2, k + lados + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  // A costura tem dois vértices no mesmo lugar: sem igualar as normais, aparece um risco de ponta a ponta.
  const M = g.attributes.normal; for (let i = 0; i <= passos; i++) { const a = i * (lados + 1), z = a + lados; n.fromBufferAttribute(M, a); b.fromBufferAttribute(M, z); n.add(b).normalize(); M.setXYZ(a, n.x, n.y, n.z); M.setXYZ(z, n.x, n.y, n.z); }
  return g;
}
/** Verme cilíndrico reto, de ponta a ponta no eixo x, pronto para ondular no shader. */
export const cilindroVivo = (L: number, r: number, passos = 260, lados = 26, ponta = .12) => corpoMole([v3(-L / 2, 0, 0), v3(-L / 6, 0, 0), v3(L / 6, 0, 0), v3(L / 2, 0, 0)], u => r * Math.pow(max(.0001, Math.min(1, Math.min(u, 1 - u) / ponta)), .55), u => r * Math.pow(max(.0001, Math.min(1, Math.min(u, 1 - u) / ponta)), .55), passos, lados);

/** Larvas que seguem uma rota de cabeça para a frente. */
export function nadam(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, rota: (i: number, u: number) => THREE.Vector3, ritmo: number, tam: (i: number) => number = () => 1) {
  const m = v.muitas(g, o, n, () => {}), q = new THREE.Object3D(), d = v3(); m.frustumCulled = false;
  return (t: number) => { for (let i = 0; i < n; i++) { const u = ((t * ritmo + i * .61803) % 1 + 1) % 1, p = rota(i, u); d.copy(rota(i, Math.min(1, u + .01))).sub(rota(i, Math.max(0, u - .01))); q.position.copy(p); if (d.lengthSq() > 1e-9) q.quaternion.setFromUnitVectors(CIMA, d.normalize()); q.scale.setScalar(tam(i) * Math.min(1, u * 9, (1 - u) * 9)); q.updateMatrix(); m.setMatrixAt(i, q.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Cercária: corpo de gota e cauda que se parte em duas. Cabeça para +y. */
export function cercaria() {
  const c = bola(1, 22); c.scale(.17, .36, .17); c.translate(0, .32, 0); const cauda = new THREE.CylinderGeometry(.055, .035, .8, 10, 16); cauda.translate(0, -.36, 0); const ramo = (s: number) => { const g = new THREE.CylinderGeometry(.035, .006, .42, 8, 8); g.translate(0, -.21, 0); g.rotateZ(s * .5); g.translate(0, -.74, 0); return g; };
  return mergeGeometries([c, cauda, ramo(1), ramo(-1)].map(g => { const h = g.index ? g.toNonIndexed() : g; h.deleteAttribute('uv'); return h; }))!;
}
export const CERCARIA: OpcoesDoTecido = { cor: '#ffdf8a', mancha: '#e88a4a', manchas: .4, contorno: 1, borda: '#fff8dc', luz: .2, relevo: .05, lustro: .5, forma: 'vec3 forma(vec3 p) { float k = smoothstep(.1, -1., p.y); return p + vec3(.2 * sin(tempo * 9. + p.y * 5.) * k, 0., .08 * cos(tempo * 9. + p.y * 5.) * k); }' };
/** Larva fina que serpenteia, cabeça para +y. */
export const larvaFina = (L: number, r: number) => { const g = cilindroVivo(L, r, 60, 10, .25); g.rotateZ(PI / 2); return g; };

/** Mucosa do intestino: dedos macios até o horizonte, balançando com a passagem da comida. */
export function vilos(v: Vivo, Y: number, n: number, larg: number, fundo: number, o: Partial<OpcoesDoTecido> = {}, x0 = 5, z0 = 1.6) {
  const c = new THREE.CapsuleGeometry(.2, .85, 14, 26); c.translate(0, .5, 0); const lado = Math.ceil(Math.sqrt(n * larg / fundo));
  const chaoG = new THREE.PlaneGeometry(larg * 1.6, fundo * 1.5, 60, 40); chaoG.rotateX(-PI / 2); v.malha(chaoG, { cor: '#a83a4a', mancha: '#d86a60', manchas: .5, relevo: .3, grao: 1.4, contorno: .4 }, { em: [x0, Y, z0 - fundo / 2] });
  return v.muitas(c, { cor: '#e88078', mancha: '#ffb8a0', manchas: .45, relevo: .3, grao: 3.2, contorno: 1, borda: '#ffe0d0', lustro: .7, ...o, mundo: `vec3 mundo(vec3 w, vec3 c) { float k = clamp(w.y - c.y, 0., 2.); return w + vec3(.1 * sin(tempo * .7 + c.x * .8 + c.z), 0., .07 * cos(tempo * .6 + c.x)) * k * k; }` }, n, (i, q) => { const a = i % lado, b = Math.floor(i / lado); q.position.set(x0 + ((a + .5 + (b % 2) * .5) / lado - .5) * larg + v.entre(-.08, .08), Y - .1, z0 - (b + .5) / (n / lado) * fundo + v.entre(-.08, .08)); q.rotation.set(v.entre(-.12, .12), v.entre(0, 6), v.entre(-.12, .12)); q.scale.set(v.entre(.8, 1.15), v.entre(.75, 1.2), v.entre(.8, 1.15)); });
}

/** Planária: folha viva com cabeça em ponta de seta. `novo` clareia o pedaço que acabou de crescer (−1 cauda, 1 cabeça, 0 nada). */
export function planaria(v: Vivo, L: number, p: Peca, novo = 0) {
  const g = v.grupoVazio(p), W = L * .125, fase = v.entre(0, 6).toFixed(2);
  const PERFIL = `float perfil(float x) { float r = smoothstep(-1.02, -.35, x); r = pow(r, .7) * (1. - .22 * smoothstep(.3, .62, x)); r = mix(r, .98, smoothstep(.62, .77, x)); return r * (1. - smoothstep(.77, 1.02, x)); }`;
  v.malha(bola(1, 110), { cor: '#7a5230', mancha: '#b88850', manchas: .55, relevo: .14, grao: 7, contorno: .7, borda: '#ffe8c0', lustro: .22, cabeca: PERFIL,
    forma: `${PERFIL.replace('perfil', 'molde')} vec3 forma(vec3 p) { float x = clamp(p.x, -1., 1.), w = molde(x); vec2 d = p.yz / max(1e-4, length(p.yz)); float y = d.x * ${(L * .026).toFixed(3)} * smoothstep(0., .5, w), z = d.y * ${W.toFixed(3)} * w; y += ${(L * .012).toFixed(3)} * sin(x * 7. - tempo * 1.6 + ${fase}) * abs(d.y); return vec3(x * ${(L / 2).toFixed(3)}, y, z + ${(L * .05).toFixed(3)} * sin(x * 2.6 - tempo * .5 + ${fase})); }`,
    pinta: `float w = max(.05, perfil(vG.x)), z = vG.z / max(1e-4, length(vG.yz)), a = abs(z); float eixo = smoothstep(.1, .04, a) * step(-.08, vG.x) + smoothstep(.09, .03, abs(a - .42)) * step(vG.x, -.05); float ramo = smoothstep(.1, .7, sin(vG.x * 74. + a * 8.)) * smoothstep(.86, .7, a) * step(abs(vG.x), .74); cor = mix(cor, vec3(.16, .07, .04), max(eixo, ramo * .8) * step(0., vG.y) * smoothstep(.95, .8, vG.x)); float far = smoothstep(.085, .06, length(vec2((vG.x + .13) * .6, z * .25))); cor = mix(cor, vec3(.96, .78, .56), far * .9); float n = ${novo.toFixed(1)}; if (abs(n) > .5) { float k = smoothstep(.2, .34, vG.x * n); cor = mix(cor, vec3(.98, .86, .72), k * .85); aceso += .1 * k; }` }, { pai: g });
  for (const s of [-1, 1]) { const o = v.grupoVazio({ em: [L * .4, L * .02, s * W * .3], pai: g }); v.malha(bola(L * .018, 20), { cor: '#fff8ec', contorno: .3, lustro: .8 }, { escala: [1.25, .6, 1], pai: o }); v.malha(bola(L * .01, 16), { cor: '#0c0806', contorno: 0, lustro: 1.2 }, { em: [0, L * .006, -s * L * .006], escala: [1.1, .7, 1], pai: o }); }
  return g;
}

/** Escólex: quatro ventosas e a coroa de ganchos na ponta (+y). */
export function escolex(v: Vivo, r: number, p: Peca) {
  const g = v.grupoVazio(p), PELE: OpcoesDoTecido = { cor: '#f4e4c8', mancha: '#e0b890', manchas: .35, relevo: .16, grao: 5, contorno: .8, borda: '#fffaf0', lustro: .8 };
  v.malha(bola(r, 60), { ...PELE, forma: `vec3 forma(vec3 p) { float k = p.y / ${r.toFixed(3)}; p.xz *= 1. - .28 * smoothstep(.2, 1., k) - .3 * smoothstep(-.3, -1., k); p.y *= 1.12; return p; }` }, { pai: g });
  for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4, V = v.grupoVazio({ em: [sin(a) * r * .86, r * .12, cos(a) * r * .86], pai: g }); V.rotation.y = a; v.malha(new THREE.TorusGeometry(r * .32, r * .13, 20, 44), { ...PELE, cor: '#ffeed8' }, { pai: V }); v.malha(bola(r * .3, 24), { cor: '#a8604a', mancha: '#5a2a20', manchas: .5, contorno: .4 }, { escala: [1, 1, .25], pai: V }); }
  v.malha(bola(r * .42, 30), { ...PELE, cor: '#f0d0a8' }, { em: [0, r * .98, 0], escala: [1, .7, 1], pai: g }); const ganchoG = corpoMole([v3(0, 0, 0), v3(r * .12, r * .1, 0), v3(r * .3, r * .1, 0), v3(r * .42, -r * .06, 0), v3(r * .43, -r * .2, 0)], u => r * .05 * (1 - u * .9), u => r * .05 * (1 - u * .9), 26, 10);
  v.muitas(ganchoG, { cor: '#c8782a', mancha: '#7a3a10', manchas: .4, contorno: .8, borda: '#ffe8b0', lustro: 1.2, relevo: 0 }, 26, (i, o) => { const a = i / 26 * PI * 2, alto = i % 2; o.position.set(cos(a) * r * (alto ? .16 : .26), r * (alto ? 1.24 : 1.12), sin(a) * r * (alto ? .16 : .26)); o.rotation.y = -a; o.scale.setScalar(alto ? .8 : 1); }, { pai: g });
  return g;
}

/** Concha de planorbídeo: espiral num plano só, e o corpo do caramujo por baixo. */
export function planorbideo(v: Vivo, r: number, p: Peca) {
  const g = v.grupoVazio(p), voltas = 4.2, pontos = Array.from({ length: 120 }, (_, i) => { const u = i / 119, a = u * voltas * PI * 2, R = r * .66 * Math.exp((u - 1) * 2.3); return v3(cos(a) * R, sin(a) * R, .02 * r * sin(a)); }), raioT = (u: number) => r * .32 * Math.exp((u - 1) * 2.3) + .002;
  v.malha(corpoMole(pontos, raioT, raioT, 520, 28), { cor: '#a8703a', mancha: '#5a3418', manchas: .6, relevo: .2, grao: 5, contorno: .8, borda: '#ffe0b0', lustro: 1, pinta: 'cor *= .78 + .3 * smoothstep(-.4, .6, sin(vUv.x * 420.));' }, { em: [0, r * .62, 0], pai: g });
  const PE: OpcoesDoTecido = { cor: '#4a3a34', mancha: '#8a6a58', manchas: .5, relevo: .3, grao: 6, contorno: .7, borda: '#e8d0c0', lustro: .8 }; v.malha(bola(1, 40), { ...PE, forma: `vec3 forma(vec3 p) { return p * vec3(${(r * .85).toFixed(3)}, ${(r * .14).toFixed(3)} * (1.2 + p.x), ${(r * .26).toFixed(3)}); }` }, { em: [r * .3, -r * .34, 0], pai: g }); v.malha(bola(r * .22, 26), PE, { em: [r * .98, -r * .14, 0], escala: [1.2, .9, .9], pai: g });
  for (const s of [-1, 1]) v.malha(corpoMole([v3(r * 1.05, -r * .05, s * r * .1), v3(r * 1.25, r * .2, s * r * .2), v3(r * 1.5, r * .34, s * r * .32)], u => r * .035 * (1 - u * .8), u => r * .035 * (1 - u * .8), 40, 10), PE, { pai: g });
  return g;
}
