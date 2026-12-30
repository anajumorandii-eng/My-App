import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { OpcoesDoTecido } from './tecido';
import { trecho, v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { espalhar } from './pecasSangue';
import { bolinhas } from './pecasMembrana';

type V2 = readonly [number, number];
const { PI, sin, cos, abs, sqrt, max, hypot, sign, pow } = Math;
/** O corte: tudo que passa do plano some, e o que está atrás aparece. */
const corta = (z = 0) => `if (vP.z > ${z.toFixed(3)}) discard;`;

/** Superfície por conta: `f(u, w)` diz onde fica cada ponto; `fecha` emenda a volta de w. */
export function superficie(nu: number, nw: number, f: (u: number, w: number) => THREE.Vector3, fecha = true) {
  const colunas = fecha ? nw : nw + 1, P = new Float32Array((nu + 1) * colunas * 3), U = new Float32Array((nu + 1) * colunas * 2), I: number[] = [];
  for (let i = 0; i <= nu; i++) for (let k = 0; k < colunas; k++) { const p = f(i / nu, k / nw), j = i * colunas + k; P.set([p.x, p.y, p.z], j * 3); U.set([i / nu, k / nw], j * 2); if (i < nu && k < nw) { const a = j, b = i * colunas + (k + 1) % colunas, c = a + colunas, d = b + colunas; I.push(a, b, c, c, b, d); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const curvar = (g: THREE.BufferGeometry, k: number) => { const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) + k * q.getX(i) ** 2); g.computeVertexNormals(); return g; };
const contorno = (p: readonly V2[], n: number) => new THREE.CatmullRomCurve3(p.map(([x, y]) => v3(x, y, 0)), true, 'centripetal').getSpacedPoints(n);
const plano = (p: readonly THREE.Vector3[]) => p.map(q => new THREE.Vector2(q.x, q.y));
/** Face do corte entre dois contornos: é o espaço entre as membranas. */
const face = (fora: THREE.Vector3[], dentro?: THREE.Vector3[]) => { const s = new THREE.Shape(plano(fora)); if (dentro) s.holes.push(new THREE.Path(plano(dentro))); return new THREE.ShapeGeometry(s, 1); };
const labio = (p: THREE.Vector3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.slice(0, -1), true), p.length * 2, r, 8, true);

/** Mitocôndria aberta ao meio, deitada em x: a membrana de dentro é uma linha só, que entra e sai em cada crista. */
export function mitocondria(v: Vivo, L: number, p: Peca = {}, o: { cristas?: number; enzimas?: boolean } = {}) {
  const g0 = v.grupoVazio(p), A = L / 2, R = L * .235, r = R * .87, reto = A - R, n = o.cristas ?? 9, K = -.045 / L, w = L * .017, pts: V2[] = [];
  const cap = (s: number, k: number): V2 => { const a = (k / 7 - .5) * PI; return [s * (reto + cos(a) * r), s * sin(a) * r]; }, xs = Array.from({ length: n }, (_, i) => -reto * 1.02 + (i + .5) / n * reto * 2.04);
  // Volta horária: por cima da direita para a esquerda, depois por baixo.
  const lado = (s: number) => xs.filter((_, i) => (i % 2 === 0) === (s > 0)).sort((a, b) => s * (b - a)).forEach((x, j) => { const fundo = -s * r * (.36 + .16 * sin(j * 2.3 + s)), m = s * w; pts.push([x + m * 3, s * r], [x + m * 1.6, s * r * .93], [x + m * 1.15, s * r * .6], [x + m * 1.5, s * r * .1], [x + m * 1.3, fundo + s * w], [x, fundo], [x - m * 1.3, fundo + s * w], [x - m * 1.1, s * r * .1], [x - m * 1.4, s * r * .6], [x - m * 1.6, s * r * .93], [x - m * 3, s * r]); });
  lado(1); for (let k = 1; k < 7; k++) { const [x, y] = cap(-1, k); pts.push([x, y]); } lado(-1); for (let k = 1; k < 7; k++) pts.push(cap(1, k));
  const dentro = contorno(pts, 620), fora = contorno([...Array.from({ length: 12 }, (_, k): V2 => [reto + cos((k / 11 - .5) * PI) * R, sin((k / 11 - .5) * PI) * R]), [reto * .33, R], [-reto * .33, R], ...Array.from({ length: 12 }, (_, k): V2 => [-reto - cos((k / 11 - .5) * PI) * R, -sin((k / 11 - .5) * PI) * R]), [-reto * .33, -R], [reto * .33, -R]], 260);
  const fundo = (x: number, y: number, q: number) => { const d = max(0, abs(x) - reto); return sqrt(max(0, q * q - y * y - d * d)); }, capsula = (q: number) => { const c = new THREE.CapsuleGeometry(q, reto * 2, 20, 56, 30); c.rotateZ(PI / 2); return curvar(c, K); };
  v.malha(capsula(R), { cor: '#e2743c', mancha: '#b8452c', manchas: .5, relevo: .12, grao: 1.1, contorno: .9, borda: '#ffd0a4', lustro: .6, lado: THREE.DoubleSide, pinta: corta() }, { pai: g0 });
  v.malha(capsula(r), { cor: '#a23a30', mancha: '#742238', manchas: .6, relevo: .16, grao: 1.6, contorno: .3, lustro: .3, lado: THREE.DoubleSide, pinta: corta(-.01) }, { pai: g0 });
  const parede = superficie(dentro.length - 1, 8, (u, k) => { const q = dentro[Math.round(u * (dentro.length - 1))]; return v3(q.x, q.y, -fundo(q.x, q.y, r) * k); }, false);
  v.malha(curvar(parede, K), { cor: '#f0935a', mancha: '#c9503a', manchas: .5, relevo: .16, grao: 1.8, contorno: .7, borda: '#ffdcb0', lustro: .5, lado: THREE.DoubleSide }, { pai: g0 });
  v.malha(curvar(face(fora, dentro), K), { cor: '#5a1e2c', relevo: .06, contorno: 0, lustro: .1, lado: THREE.DoubleSide }, { pai: g0, em: [0, 0, -.02 * R] });
  const LAB = { cor: '#ffb27a', mancha: '#f0824c', manchas: .4, relevo: .1, grao: 2, contorno: .9, borda: '#fff0d8', lustro: .7 };
  v.malha(curvar(labio(fora, R * .045), K), LAB, { pai: g0 }); v.malha(curvar(labio(dentro, R * .032), K), LAB, { pai: g0 });
  const em = (u: number, afasta = 0, z = 0) => { const i = (Math.floor(((u % 1) + 1) % 1 * 620)) % 620, a = dentro[i], b = dentro[(i + 2) % 620], dx = b.x - a.x, dy = b.y - a.y, l = hypot(dx, dy) || 1; const q = v3(a.x - dy / l * afasta, a.y + dx / l * afasta, z); q.y += K * q.x * q.x; return q; };
  const sint = bolinhas([[0, R * .085, 0, R * .036], [0, R * .03, 0, R * .016], [0, R * .055, 0, R * .016]]);
  if (o.enzimas !== false) v.muitas(sint, { cor: '#ffd65a', relevo: .1, contorno: .9, borda: '#fff6c8', lustro: .5, luz: .12 }, 230, (i, q) => { const u = (i % 115) / 115 + (i > 114 ? .004 : 0), z = i > 114 ? -R * .28 : -R * .02, a = em(u, 0, z), b = em(u, .1, z); if (-a.z > fundo(a.x, a.y, r) * .8) { q.scale.setScalar(1e-4); return; } q.position.copy(a); q.quaternion.setFromUnitVectors(v3(0, 1, 0), b.sub(a).normalize()); }, { pai: g0 });
  // A matriz tem DNA em anel e ribossomos próprios, como uma bactéria.
  const livre = (x: number, y: number) => { let c = false; for (let i = 0, j = dentro.length - 1; i < dentro.length; j = i++) { const a = dentro[i], b = dentro[j]; if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
  v.muitas(bolinhas([[0, 0, 0, R * .035], [R * .03, R * .02, 0, R * .026]]), { cor: '#ffe0c8', relevo: .1, contorno: .8, lustro: .4 }, 150, (_, q) => { let x = 0, y = 0, k = 0; do { x = v.entre(-A * .92, A * .92); y = v.entre(-r, r); } while (!livre(x, y) && k++ < 30); q.position.set(x, y + K * x * x, -fundo(x, y, r) * v.entre(.3, .9)); q.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); }, { pai: g0 });
  const cx = (xs[1] + xs[2]) / 2 + w, anel = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 2 * PI, q = w * (1.5 + .5 * sin(a * 5)); return v3(cx + cos(a) * q * .85, sin(a) * q * 2.4 - r * .1, -R * .16 + sin(a * 3) * R * .05); }), dna = v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(anel, true), 160, R * .022, 8, true), { cor: '#7cc4ff', relevo: .1, contorno: 1, borda: '#e4f6ff', lustro: .6, luz: .25 }, { pai: g0 });
  return Object.assign(g0, { em, livre, R, r, A, dna, lugar: (x: number, y: number, z = 0) => g0.localToWorld(v3(x, y + K * x * x, z)) });
}

/** Cloroplasto aberto: duas membranas, estroma e as pilhas de tilacoides. */
export function cloroplasto(v: Vivo, L: number, p: Peca = {}) {
  const g0 = v.grupoVazio(p), A = L / 2, B = L * .29, elipse = (k: number) => contorno(Array.from({ length: 28 }, (_, i): V2 => { const a = i / 28 * 2 * PI, e = abs(cos(a)); return [sign(cos(a)) * pow(e, .86) * A * k, sin(a) * B * k * (1 + .03 * sin(a * 3))]; }), 240), fora = elipse(1), meio = elipse(.945), corpo = (k: number) => { const g = bola(1, 34); g.scale(A * k, B * k, B * k); return g; };
  v.malha(corpo(1), { cor: '#4f9a3a', mancha: '#2f6e34', manchas: .5, relevo: .12, grao: 1, contorno: .9, borda: '#dcffb0', lustro: .6, lado: THREE.DoubleSide, pinta: corta() }, { pai: g0 });
  v.malha(corpo(.945), { cor: '#8cba5a', mancha: '#5c9640', manchas: .6, relevo: .14, grao: 1.4, contorno: .2, lustro: .3, lado: THREE.DoubleSide, pinta: corta(-.01) }, { pai: g0 });
  v.malha(face(fora, meio), { cor: '#1c4a26', relevo: .05, contorno: 0, lustro: .1, lado: THREE.DoubleSide }, { pai: g0, em: [0, 0, -.01 * B] }); const LAB = { cor: '#a8dc6c', relevo: .1, grao: 2, contorno: .9, borda: '#f4ffd8', lustro: .7 }; v.malha(labio(fora, B * .03), LAB, { pai: g0 }); v.malha(labio(meio, B * .026), LAB, { pai: g0 });
  const pilhas: { x: number; y: number; z: number; n: number; r: number }[] = [], alto = B * .062;
  for (let l = 0; l < 3; l++) for (let i = -3; i <= 3; i++) { const x = (i + (l % 2 ? .5 : 0)) * A * .265 + v.entre(-.02, .02) * A, z = -B * (.13 + l * .26), y = v.entre(-.12, .12) * B, r = A * v.entre(.098, .118), cabe = 1 - (x / A / .93) ** 2 - (z / B / .93) ** 2; if (cabe < .12) continue; const h = B * .93 * sqrt(cabe) * .74; pilhas.push({ x, y: y * cabe, z, r, n: Math.max(3, Math.min(11, Math.floor(h * 1.5 / alto))) }); }
  const perfil = Array.from({ length: 15 }, (_, i) => { const a = (i / 14 - .5) * PI; return new THREE.Vector2(max(1e-4, .86 + .14 * cos(a)) * (i === 0 || i === 14 ? 0 : 1) + 1e-4, sin(a) * .5); }), disco = new THREE.LatheGeometry(perfil, 40), discos = pilhas.flatMap(q => Array.from({ length: q.n }, (_, i) => ({ q, y: q.y + (i - (q.n - 1) / 2) * alto })));
  const TIL = { cor: '#3f9e3c', mancha: '#1f7034', manchas: .5, relevo: .12, grao: 2.4, contorno: 1, borda: '#d8ffa0', lustro: .7 };
  v.muitas(disco, TIL, discos.length, (i, o, c) => { const { q, y } = discos[i]; o.position.set(q.x + v.entre(-.03, .03) * q.r, y, q.z); o.scale.set(q.r, alto * .86, q.r); c.setScalar(v.entre(.86, 1.14)); }, { pai: g0 });
  // Lamelas: o mesmo tilacoide passando de uma pilha à outra.
  const pontes: { a: typeof pilhas[number]; b: typeof pilhas[number]; y: number }[] = []; pilhas.forEach((a, i) => { const b = pilhas[i + 1]; if (b && abs(a.z - b.z) < .01) for (const k of [-1, 1]) pontes.push({ a, b, y: (a.y + b.y) / 2 + k * alto * (1 + (i % 2)) }); });
  v.muitas(new THREE.CapsuleGeometry(1, 1, 6, 18), TIL, pontes.length, (i, o) => { const { a, b, y } = pontes[i]; o.position.set((a.x + b.x) / 2, y, a.z); o.rotation.z = PI / 2; o.scale.set(alto * .36, (b.x - a.x) * .5, a.r * .55); }, { pai: g0 });
  v.muitas(bola(1, 10), { cor: '#fff6dc', mancha: '#e8d8a8', manchas: .4, relevo: .06, contorno: .8, borda: '#ffffff', lustro: .5 }, 3, (i, o) => { o.position.set([-.8, .1, .82][i] * A * .9, [.12, -.62, -.1][i] * B, -B * .16); o.scale.set(A * .062, B * .07, B * .06); }, { pai: g0 });
  const cabe = (k = .86) => { let q = v3(); do q = v3(v.entre(-A, A), v.entre(-B, B), v.entre(-B, -.02 * B)); while ((q.x / A) ** 2 + (q.y / B) ** 2 + (q.z / B) ** 2 > k * k); return q; };
  v.muitas(bolinhas([[0, 0, 0, B * .02], [B * .018, B * .01, 0, B * .015]]), { cor: '#f4ffd8', relevo: .1, contorno: .8, lustro: .4 }, 130, (_, o) => { o.position.copy(cabe()); }, { pai: g0 });
  const anel = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 2 * PI, q = B * (.085 + .03 * sin(a * 4)); return v3(-A * .5 + cos(a) * q * 1.5, -B * .6 + sin(a) * q * .8, -B * .08); }), dna = v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(anel, true), 140, B * .013, 8, true), { cor: '#7cc4ff', relevo: .1, contorno: 1, borda: '#e4f6ff', lustro: .6, luz: .25 }, { pai: g0 });
  return Object.assign(g0, { A, B, pilhas, alto, cabe, dna });
}

/** Núcleo com um pedaço retirado: dois envoltórios, poros, cromatina e nucléolo. */
export function nucleo(v: Vivo, R: number, p: Peca = {}, o: { z?: number; fios?: number; cor?: string } = {}) {
  const g0 = v.grupoVazio(p), z = (o.z ?? .22) * R, RC = sqrt(R * R - z * z), ri = R * .93, rc = sqrt(ri * ri - z * z), roda = (q: number, n = 90) => Array.from({ length: n + 1 }, (_, i) => v3(cos(i / n * 2 * PI) * q, sin(i / n * 2 * PI) * q, 0)), cor = o.cor ?? '#8d6fc8';
  v.malha(bola(R, 44), { cor, mancha: '#6a4aa6', manchas: .5, relevo: .16, grao: 1.1, contorno: .9, borda: '#ead6ff', lustro: .55, lado: THREE.DoubleSide, pinta: corta(z) }, { pai: g0 });
  v.malha(bola(ri, 40), { cor: '#4a2f78', mancha: '#33205c', manchas: .6, relevo: .12, grao: 1, contorno: .25, lustro: .3, lado: THREE.DoubleSide, pinta: corta(z - .01) }, { pai: g0 });
  v.malha(face(roda(RC), roda(rc)), { cor: '#2c1a48', relevo: .05, contorno: 0, lustro: .1, lado: THREE.DoubleSide }, { pai: g0, em: [0, 0, z - R * .008] }); const LAB = { cor: '#c4a4f4', relevo: .1, grao: 2, contorno: .9, borda: '#fff0ff', lustro: .7 };
  for (const q of [RC, rc]) v.malha(labio(roda(q), R * .014), LAB, { pai: g0, em: [0, 0, z] });
  const poro = mergeGeometries(Array.from({ length: 8 }, (_, i) => { const g = new THREE.IcosahedronGeometry(R * .024, 2); g.translate(cos(i * PI / 4) * R * .044, 0, sin(i * PI / 4) * R * .044); return g; })), D = espalhar(150).filter(d => d.z * R < z - R * .06);
  v.muitas(poro, { cor: '#ffc86a', mancha: '#e08a3c', manchas: .4, relevo: .12, grao: 2, contorno: .9, borda: '#fff2cc', lustro: .5 }, D.length * 2, (i, q) => { const d = D[i >> 1]; q.position.copy(d).multiplyScalar(i % 2 ? R * 1.004 : ri * .994); q.quaternion.setFromUnitVectors(v3(0, 1, 0), d); }, { pai: g0 });
  const nuc = v3(R * .3, -R * .18, -R * .12), rn = R * .27, nucleolo = v.malha(v.proteina(rn, 9, 6), { cor: '#e8688c', mancha: '#a8386c', manchas: .7, relevo: .4, grao: 2.2, pele: [.2, .6, .2, 0], contorno: .7, borda: '#ffd4e0', lustro: .35 }, { pai: g0, em: [nuc.x, nuc.y, nuc.z] });
  for (let i = 0; i < (o.fios ?? 14); i++) { const q: THREE.Vector3[] = []; let a = v.naEsfera(ri * .7); const d = v.naEsfera(); for (let k = 0; k < 26; k++) { d.add(v.naEsfera(.9)).normalize(); a = a.clone().addScaledVector(d, R * .15); if (a.length() > ri * .9) { a.setLength(ri * .9); d.negate(); } if (a.z > z * .9) { a.z = z * .9; d.z = -abs(d.z); } const f = a.clone().sub(nuc); if (f.length() < rn * 1.15) a.copy(nuc).add(f.setLength(rn * 1.15)); q.push(a.clone()); } v.tubo(q, R * .013, { cor: ['#6fc4e8', '#f0b45c', '#8fdca0'][i % 3], relevo: .3, grao: 5, contorno: .9, borda: '#ffffff', lustro: .4 }, { pai: g0 }, 260, 7); }
  return Object.assign(g0, { R, z, ri, nuc, nucleolo, RC });
}

const RIBO = (k: number) => bolinhas([[0, 0, 0, k], [k * .75, k * .55, 0, k * .72]]);
/** Bolsas do retículo em volta de um centro, abertas no corte. `ribossomos` 0 faz o liso. */
export function reticulo(v: Vivo, o: { raio: number; camadas: number; passo: number; de: number; ate: number; fundo: number; cor?: string; ribossomos?: number }, p: Peca = {}) {
  const g0 = v.grupoVazio(p), t = o.passo * .24, sacos = Array.from({ length: o.camadas }, (_, k) => ({ r: o.raio + k * o.passo, a: o.de + v.entre(-.12, .12) + k * .05, b: o.ate + v.entre(-.12, .12) - k * .06, f: v.sorte() * 6 })), onde = (s: typeof sacos[number], u: number, w: number, k = 1) => { const a = THREE.MathUtils.lerp(s.a, s.b, u), fim = sqrt(max(0, 1 - pow(abs(u * 2 - 1), 14))), c = cos(w), q = sin(w), incha = 1 + .7 * pow(abs(u * 2 - 1), 8), r = s.r + o.passo * .2 * sin(a * 5 + s.f) + sign(q) * pow(abs(q), .45) * t * fim * incha * k; return v3(cos(a) * r, sin(a) * r, c * o.fundo * (.86 + .14 * fim) + .1 * sin(a * 3 + s.f)); };
  const cor = o.cor ?? '#5a8fd8', M: OpcoesDoTecido = { cor, mancha: '#3a62b4', manchas: .5, relevo: .1, grao: 1.6, contorno: .8, borda: '#d8e8ff', lustro: .5, lado: THREE.DoubleSide, pinta: corta(0) };
  for (const s of sacos) { v.malha(superficie(150, 40, (u, w) => onde(s, u, w * 2 * PI)), M, { pai: g0 }); const l: THREE.Vector3[] = []; for (let i = 0; i <= 120; i++) l.push(onde(s, i / 120, PI / 2).setZ(0)); for (let i = 119; i > 0; i--) l.push(onde(s, i / 120, -PI / 2).setZ(0)); v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l, true), 420, t * .2, 7, true), { cor: '#a8ccff', relevo: .1, contorno: .9, borda: '#ffffff', lustro: .7 }, { pai: g0 }); }
  const n = o.ribossomos ?? 0; if (n) v.muitas(RIBO(o.passo * .085), { cor: '#ffc870', mancha: '#e8904c', manchas: .4, relevo: .12, grao: 3, contorno: .9, borda: '#fff4d4', lustro: .5 }, n, (i, q) => { const s = sacos[i % sacos.length], u = v.entre(.03, .97), lado = i % 2 ? 1 : -1, w = lado * (PI / 2 + v.entre(0, 1.15)); q.position.copy(onde(s, u, w, 1.32)); q.rotation.set(v.entre(0, 6), v.entre(0, 6), 0); }, { pai: g0 });
  return Object.assign(g0, { sacos, onde });
}

/** Complexo golgiense: bolsas em pilha, côncavas para cima (a face que recebe fica embaixo). */
export function golgi(v: Vivo, R: number, p: Peca = {}, n = 6) {
  const g0 = v.grupoVazio(p), passo = R * .17, em = (k: number, rho: number, th: number, h = 0) => { const q = R * (1 - .055 * abs(k - (n - 1) * .45)) * rho * (1 + .05 * sin(th * 5 + k * 1.7) + .03 * sin(th * 9 + k)); return v3(cos(th) * q, (k - (n - 1) / 2) * passo + .34 * R * rho * rho + h, sin(th) * q * .72); };
  for (let k = 0; k < n; k++) v.malha(superficie(56, 84, (u, w) => { const a = u * PI, rho = pow(sin(a), .42), h = -cos(a) * R * (.022 + .042 * pow(rho, 7)) * (u === 0 || u === 1 ? .5 : 1); return em(k, max(1e-4, rho), w * 2 * PI, sign(h) * max(abs(h), R * .012 * sin(a))); }), { cor: ['#f0a03c', '#f08c48', '#ee7850', '#e8665c', '#de5a70', '#cc5488', '#b85098'][k], mancha: '#a83a5c', manchas: .3, relevo: .07, grao: 1.5, contorno: 1, borda: '#fff0d0', lustro: .7, lado: THREE.DoubleSide }, { pai: g0 });
  const g = v.muitas(bola(1, 10), { cor: '#ffffff', relevo: .08, grao: 2, contorno: .9, borda: '#fff4e0', lustro: .7 }, n * 9, (i, q, c) => { const k = i % n, th = v.entre(0, 2 * PI); q.position.copy(em(k, 1.12 + v.entre(0, .16), th)); q.scale.setScalar(R * v.entre(.03, .055)); c.set(['#f0a03c', '#ee7850', '#cc5488'][Math.floor(k / n * 3)]); }, { pai: g0 });
  return Object.assign(g0, { em, passo, n, vesiculas: g });
}

/** Corpo da célula aberto: a membrana faz a tigela, e o corte mostra a espessura. */
export function celulaAberta(v: Vivo, R: number, p: Peca = {}, o: { z?: number; cor?: string; escala?: [number, number] } = {}) {
  const g0 = v.grupoVazio(p), z = (o.z ?? .3) * R, cor = o.cor ?? '#e08a6c', f = (d: THREE.Vector3) => 1 + .05 * sin(d.x * 4 + 1) * cos(d.y * 5) + .03 * sin(d.y * 9 + d.x * 5), molda = (r: number) => { const g = bola(1, 48), q = g.attributes.position, d = v3(); for (let i = 0; i < q.count; i++) { d.fromBufferAttribute(q, i); d.multiplyScalar(r * f(d)); q.setXYZ(i, d.x, d.y, d.z); } g.computeVertexNormals(); return g; };
  v.malha(molda(R), { cor, mancha: '#b85858', manchas: .5, relevo: .2, grao: .8, contorno: .9, borda: '#ffe0cc', lustro: .5, lado: THREE.DoubleSide, pinta: corta(z) }, { pai: g0 }); v.malha(molda(R * .965), { cor: '#a8564e', mancha: '#6c3448', manchas: .7, relevo: .2, grao: .7, contorno: .15, lustro: .25, lado: THREE.DoubleSide, pinta: corta(z - .02) }, { pai: g0 });
  // A beirada do corte sai da mesma conta da casca, por isso acompanha cada saliência.
  const beira = (r: number) => Array.from({ length: 141 }, (_, i) => { const a = i / 140 * 2 * PI, d = v3(); let q = r; for (let k = 0; k < 6; k++) { d.set(cos(a) * q, sin(a) * q, z).normalize(); q = sqrt(max(.01, (r * f(d)) ** 2 - z * z)); } return v3(cos(a) * q, sin(a) * q, 0); }), a = beira(R), b = beira(R * .965);
  v.malha(face(a, b), { cor: '#ffd9a8', relevo: .06, contorno: 0, lustro: .3, lado: THREE.DoubleSide }, { pai: g0, em: [0, 0, z - .01] }); for (const q of [a, b]) v.malha(labio(q, R * .009), { cor: '#ffb48c', relevo: .1, contorno: .9, borda: '#fff4e4', lustro: .7 }, { pai: g0, em: [0, 0, z] });
  return Object.assign(g0, { R, z });
}

/** Célula vegetal aberta: a parede não muda; o que incha e murcha é o conteúdo. */
export function celulaVegetal(v: Vivo, W: number, H: number, p: Peca = {}) {
  const g0 = v.grupoVazio(p), D = H * .42, caixa = (k: number) => contorno(Array.from({ length: 32 }, (_, i): V2 => { const a = i / 32 * 2 * PI, c = cos(a), s = sin(a), q = pow(pow(abs(c), 8) + pow(abs(s), 8), -1 / 8); return [c * q * (W / 2 - k), s * q * (H / 2 - k)]; }), 200), g = W * .035, fora = caixa(0), dentro = caixa(g), murcha = { value: 0 };
  const PAR: OpcoesDoTecido = { cor: '#b8cf7c', mancha: '#8aa850', manchas: .5, relevo: .3, grao: 1.6, pele: [.2, .3, .2, .4], contorno: .7, borda: '#f8ffd8', lustro: .35, lado: THREE.DoubleSide };
  const parede = (c: THREE.Vector3[]) => superficie(c.length - 1, 6, (u, k) => { const q = c[Math.round(u * (c.length - 1))]; return v3(q.x, q.y, -D * k); }, false); v.malha(parede(fora), PAR, { pai: g0 }); v.malha(parede(dentro), PAR, { pai: g0 }); v.malha(face(fora, dentro), { ...PAR, cor: '#dcecA0'.toLowerCase() }, { pai: g0 }); v.malha(face(fora), { ...PAR, cor: '#6c8a44', mancha: '#48682c' }, { pai: g0, em: [0, 0, -D] });
  const cx = W / 2 - g * 1.25, cy = H / 2 - g * 1.25, forma = `uniform float murcha; vec3 forma(vec3 p) { vec3 d = normalize(p); float c = .5 + .5 * sin(d.x * 5. + 1.) * cos(d.y * 6.) ; return p * mix(1., .6 + .13 * c, murcha); }`, molde = (k: number) => { const q = bola(1, 40), a = q.attributes.position, d = v3(); for (let i = 0; i < a.count; i++) { d.fromBufferAttribute(a, i); const n = pow(pow(abs(d.x), 7) + pow(abs(d.y), 7) + pow(abs(d.z), 7), -1 / 7); a.setXYZ(i, d.x * n * cx * k, d.y * n * cy * k, d.z * n * D * .46 * k); } q.computeVertexNormals(); return q; };
  const proto = v.casca(molde(1), { cor: '#d8e88c', relevo: .1, grao: .8, opaco: .22, contorno: 1.2, borda: '#ffffe0', lustro: .8, forma, uniforms: { murcha } }, { pai: g0, em: [0, 0, -D * .46], ordem: 5 }), vac = v.casca(molde(.8), { cor: '#6cc0f0', relevo: .06, grao: .6, opaco: .4, contorno: 1.1, borda: '#e4f8ff', lustro: 1, forma, uniforms: { murcha } }, { pai: g0, em: [W * .04, 0, -D * .46], ordem: 3 });
  const anel = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 2 * PI + .1, q = pow(pow(abs(cos(a)), 7) + pow(abs(sin(a)), 7), -1 / 7); return v3(cos(a) * q * cx * .9, sin(a) * q * cy * .9, D * .12 * sin(i * 2.4)); }), cl = v.muitas(bola(1, 12), { cor: '#4aa83c', mancha: '#1f7034', manchas: .6, relevo: .16, grao: 6, contorno: .9, borda: '#d8ffa0', lustro: .6 }, 22, () => {}, { pai: g0, em: [0, 0, -D * .46] }), o = new THREE.Object3D(); cl.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const nuc = v.malha(bola(W * .075, 18), { cor: '#8d6fc8', mancha: '#6a4aa6', relevo: .16, grao: 2, contorno: .9, borda: '#ead6ff', lustro: .5 }, { pai: g0 });
  return Object.assign(g0, { murcha, proto, vac, W, H, D, mover(t: number) { const k = 1 - murcha.value * .36; anel.forEach((q, i) => { o.position.copy(q).multiplyScalar(k); o.position.y += sin(t * .5 + i) * .02; o.rotation.set(0, 0, i % 11 < 6 ? .2 : 1.4); o.scale.set(W * .034, W * .021, W * .021); o.updateMatrix(); cl.setMatrixAt(i, o.matrix); }); cl.instanceMatrix.needsUpdate = true; nuc.position.set(-cx * .72 * k, cy * .1 * k, -D * .3); } });
}

/** Microtúbulo de 13 fileiras, deitado em x, com as duas tubulinas alternadas. */
export function microtubulo(v: Vivo, L: number, r: number, p: Peca = {}, det = 4) {
  const passo = r * .5, n = Math.floor(L / passo), m = v.muitas(bola(r * .27, det), { cor: '#ffffff', relevo: .14, grao: 3, contorno: .8, borda: '#f0fff0', lustro: .4 }, n * 13, (i, o, c) => { const k = i % 13, j = Math.floor(i / 13), a = k / 13 * 2 * PI; o.position.set((j + k * 3 / 13) * passo - L / 2, cos(a) * r, sin(a) * r); c.set(j % 2 ? '#6cc49a' : '#3c9c88'); }, p); return m;
}
/** Cinesina: dois pés que se revezam, a haste e a carga. `passo` é a distância andada. */
export function cinesina(v: Vivo, r: number, carga: THREE.Object3D, p: Peca = {}) {
  const g0 = v.grupoVazio(p), P = r * 1.5, pes = [0, 1].map(i => v.malha(v.proteina(r * .52, 5 + i, 4), { cor: i ? '#f07a4c' : '#f0b04c', mancha: '#b8482c', manchas: .4, relevo: .3, grao: 2, contorno: .9, borda: '#ffe8c8', lustro: .5 }, { pai: g0 })), f = v.fibras(4, { cor: '#f0a86c', relevo: .2, contorno: .9, borda: '#ffe8c8' }, r * .13, 10), quadril = v3(), mao = v3(); g0.add(f.malha); g0.add(carga);
  return Object.assign(g0, { pes, andar(x: number) { const u = x / P, k = Math.floor(u), s = trecho(u - k, .15, .9); for (const i of [0, 1]) { const anda = (k + i) % 2 === 0, base = anda ? (k - 1 + 2 * s) * P : k * P; pes[i].position.set(base, r * .42 + (anda ? sin(s * PI) * r * .9 : 0), (i ? 1 : -1) * r * .22); pes[i].rotation.z = anda ? -sin(s * PI) * .5 : 0; } const c = (k + s) * P - P * .5 + 0; quadril.set(c, r * 2.1, 0); mao.set(c + sin(u * PI) * r * .2, r * 5.2, 0); for (const i of [0, 1]) { f.por(i, pes[i].position, quadril, (i ? .1 : -.1) * r); f.por(2 + i, quadril.clone(), mao, (i ? .16 : -.16) * r); } f.pronto(); carga.position.set(mao.x, mao.y, 0); return c; } });
}

/** Cílio cortado: 9 pares em volta e 2 no centro. `bate` é a fase do vaivém, feito na placa. */
export function cilio(v: Vivo, R: number, L: number, p: Peca = {}, o: { corte?: number; amplitude?: number } = {}) {
  const g0 = v.grupoVazio(p), fase = { value: 0 }, amp = { value: o.amplitude ?? .5 }, forma = `uniform float fase, amp; vec3 forma(vec3 p) { float y = p.y / ${L.toFixed(3)}, k = y * y * amp * ${L.toFixed(3)}; p.x += k * sin(fase - y * 2.2); p.y -= abs(k) * .22; return p; }`, uniforms = { fase, amp }, c = o.corte ?? .62;
  const anel = (r: number, x: number, z: number, h: number, de = 0, ate = 2 * PI) => { const g = new THREE.CylinderGeometry(r, r, h, 20, 60, true, de, ate); g.translate(x, h / 2, z); return g; }, partes = (f: (a: number, i: number) => THREE.BufferGeometry[]) => mergeGeometries(Array.from({ length: 9 }, (_, i) => f(i / 9 * 2 * PI, i)).flat()), Q = R * .72, t = R * .115, polar = (r: number, a: number): [number, number] => [cos(a) * r, sin(a) * r];
  const T = (cor: string): OpcoesDoTecido => ({ cor, relevo: .14, grao: 2.6, pele: [.2, .6, .2, 0], contorno: .9, borda: '#f0fff4', lustro: .5, lado: THREE.DoubleSide, forma, uniforms, mole: 1e-5 });
  v.malha(partes(a => [anel(t, ...polar(Q, a - .1), L)]), T('#4cb494'), { pai: g0 }); v.malha(partes(a => [anel(t, ...polar(Q * 1.02, a + .21), L)]), T('#8fdc9c'), { pai: g0 }); v.malha(mergeGeometries([anel(t, -t * 1.25, 0, L), anel(t, t * 1.25, 0, L)]), T('#ffb84c'), { pai: g0 });
  const raio = (y: number) => partes(a => { const g = new THREE.CapsuleGeometry(t * .12, Q * .46, 4, 8); g.rotateZ(PI / 2); g.translate(Q * .56, y, 0); g.rotateY(-a + .1); return [g]; }), braco = (y: number) => partes(a => [0, 1].map(k => { const g = new THREE.CapsuleGeometry(t * .2, t * 1.1, 4, 8); g.rotateX(PI / 2); g.translate(Q + (k ? .09 : -.05) * R, y, t * 1.6); g.rotateY(-a - .21); return g; })), ys = Array.from({ length: Math.floor(L / (R * .42)) }, (_, i) => L - (i * R * .42) - R * .02);
  v.malha(mergeGeometries(ys.map(raio)), T('#a88cd8'), { pai: g0 }); v.malha(mergeGeometries(ys.map(braco)), T('#ec5c6c'), { pai: g0 });
  v.malha(anel(R, 0, 0, L * c), { ...T('#e89a74'), mancha: '#c0645c', manchas: .4, grao: 1.2 }, { pai: g0 }); const boca = new THREE.TorusGeometry(R, R * .035, 10, 60); boca.rotateX(PI / 2); boca.translate(0, L * c, 0); v.malha(boca, T('#ffc49c'), { pai: g0 });
  return Object.assign(g0, { fase, amp, Q, L, R });
}

/** DNA enrolado em carretéis de histona. Devolve o eixo do fio, para quem quiser andar por ele. */
export function colarDeContas(v: Vivo, n: number, passo: number, p: Peca = {}, r = 1) {
  const g0 = v.grupoVazio(p), eixo: THREE.Vector3[] = [], centros: THREE.Vector3[] = [], VOLTA = 1.65;
  for (let i = 0; i < n; i++) { const c = v3((i - (n - 1) / 2) * passo, sin(i * 1.9) * r * .5, cos(i * 1.4) * r * .4); centros.push(c); for (let k = 0; k <= 26; k++) { const a = -PI / 2 - (k / 26 - .5) * VOLTA * 2 * PI ; eixo.push(v3(c.x + (k / 26 - .5) * r * 1.0, c.y + sin(a) * -r * 1.18, c.z + cos(a) * r * 1.18)); } }
  const c = new THREE.CatmullRomCurve3(eixo), N = n * 260, pts = c.getPoints(N), nor = v3(0, 1, 0), tan = v3(), bi = v3(), A: THREE.Vector3[] = [], B: THREE.Vector3[] = [], barras: [THREE.Vector3, THREE.Vector3][] = [], q = r * .19;
  for (let i = 0; i <= N; i++) { tan.copy(pts[Math.min(N, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize(); nor.addScaledVector(tan, -nor.dot(tan)).normalize(); bi.crossVectors(tan, nor); const a = i * .115, d = (w: number) => pts[i].clone().addScaledVector(nor, cos(w) * q).addScaledVector(bi, sin(w) * q); A.push(d(a)); B.push(d(a + 2.5)); if (i % 6 === 3) barras.push([A[i], B[i]]); }
  const fio = (x: THREE.Vector3[], cor: string) => v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(x.filter((_, i) => i % 2 === 0)), N, r * .072, 8), { cor, relevo: .1, contorno: .9, borda: '#ffffff', lustro: .6 }, { pai: g0 }); fio(A, '#5cb8f0'); fio(B, '#3c84dc');
  v.muitas(new THREE.CylinderGeometry(r * .035, r * .035, 1, 6), { cor: '#ffffff', relevo: 0, contorno: .6, lustro: .4 }, barras.length, (i, o, k) => { const [a, b] = barras[i]; o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), b.clone().sub(a).normalize()); o.scale.y = a.distanceTo(b); k.set(['#f0c04c', '#e8685c', '#6cc48c', '#5c98e8'][(i * 7 + (i >> 2)) % 4]); }, { pai: g0 });
  const COR = ['#f08a5c', '#e8b04c', '#d8607c', '#b070d8'], lobo = v.proteina(r * .44, 21, 4); v.muitas(lobo, { cor: '#ffffff', relevo: .25, grao: 1.6, contorno: .8, borda: '#fff0e0', lustro: .45 }, n * 8, (i, o, k) => { const c0 = centros[i >> 3], j = i & 7, a = (j & 3) * PI / 2 + .4, lado = j > 3 ? 1 : -1; o.position.set(c0.x + lado * r * .3, c0.y + cos(a) * r * .4, c0.z + sin(a) * r * .4); o.rotation.set(j, j * 2, 0); k.set(COR[j & 3]); }, { pai: g0 });
  return Object.assign(g0, { centros, eixo: c, r });
}
