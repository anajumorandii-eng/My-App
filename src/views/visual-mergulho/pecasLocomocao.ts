import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { malhasDoOrgao } from './orgaos';

const semUv = (g: THREE.BufferGeometry) => { const x = g.index ? g.toNonIndexed() : g; x.deleteAttribute('uv'); return x; };
const junta = (l: THREE.BufferGeometry[]) => mergeGeometries(l.map(semUv));

/** Minhoca descascada em degraus: pele, músculo circular, músculo longitudinal e, no fim, o líquido entre os septos. Deitada em x. */
export function minhoca(v: Vivo, R: number, de: number, ate: number, p: Peca) {
  const g0 = v.grupoVazio(p), vaga = { value: 0 }, uniforms = { vaga };
  // O volume não muda: onde o corpo afina, o trecho estica. Por isso o raio e o avanço saem da mesma onda.
  const forma = `uniform float vaga; vec3 forma(vec3 p) { float f = p.x * .62 - vaga, r = 1. + .2 * sin(f); vec3 q = vec3(p.x + .55 * cos(f), p.yz * r); q.y += sin(p.x * .33 + .6) * 1.1; q.z += cos(p.x * .27) * .9; return q; }`;
  const anel = .56, casca = (a: number, b: number, r: number, sulco: number, passo: number) => { const n = Math.round((b - a) / passo * 10), pts: THREE.Vector2[] = [new THREE.Vector2(r * .88, a), ...Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n, s = Math.abs(Math.sin(x / passo * Math.PI)); return new THREE.Vector2(r * (1 - sulco * (1 - Math.sqrt(s))) * Math.min(1, Math.sqrt(Math.max(0, (x - de) / 3)) + .02), x); }), new THREE.Vector2(r * .88, b)]; const g = new THREE.LatheGeometry(pts, 64); g.rotateZ(-Math.PI / 2); return g; };
  const L = ate - de, c1 = de + L * .5, c2 = de + L * .66, c3 = de + L * .81;
  v.malha(casca(de, c1, R, .09, anel), { cor: '#c97a6c', mancha: '#8c4650', manchas: .55, relevo: .1, grao: 1.5, contorno: .8, borda: '#ffd0c0', lustro: 1, lado: THREE.DoubleSide, uniforms, forma }, { pai: g0 });
  v.malha(casca(c1 - .3, c2, R * .9, .12, anel / 3), { cor: '#d8404c', mancha: '#ff8c84', manchas: .4, relevo: .08, grao: 2, contorno: .7, borda: '#ffc8bc', lustro: .7, lado: THREE.DoubleSide, uniforms, forma }, { pai: g0 });
  const feixe = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * Math.PI * 2, g = new THREE.CylinderGeometry(R * .1, R * .1, c3 - c2 + .5, 8, 26); g.rotateZ(Math.PI / 2); g.translate((c2 + c3) / 2 - .2, Math.cos(a) * R * .74, Math.sin(a) * R * .74); return g; });
  v.malha(junta(feixe), { cor: '#a82a50', mancha: '#e8708c', manchas: .5, relevo: .08, grao: 2.4, contorno: .8, borda: '#ffc4d0', lustro: .7, uniforms, forma }, { pai: g0 });
  const agua = new THREE.CylinderGeometry(R * .7, R * .7, ate - c3 + .8, 48, 60, true); agua.rotateZ(Math.PI / 2); agua.translate((ate + c3) / 2, 0, 0); v.casca(agua, { cor: '#6fc8f0', relevo: .06, grao: .8, opaco: .3, contorno: 1.2, borda: '#e8faff', lustro: 1, uniforms, forma }, { pai: g0 });
  const septos = Array.from({ length: Math.ceil((ate - c3) / (anel * 1.6)) }, (_, i) => { const g = new THREE.CylinderGeometry(R * .69, R * .69, .05, 40, 1); g.rotateZ(Math.PI / 2); g.translate(c3 + .15 + i * anel * 1.6, 0, 0); return g; }); v.casca(junta(septos), { cor: '#f0c8b8', opaco: .4, contorno: 1, borda: '#fff4ec', relevo: .04, uniforms, forma }, { pai: g0 });
  const tripa = new THREE.CylinderGeometry(R * .24, R * .24, ate - c2, 24, 60); tripa.rotateZ(Math.PI / 2); tripa.translate((ate + c2) / 2, 0, 0); v.malha(tripa, { cor: '#8c6a3c', mancha: '#5a3c1c', manchas: .6, relevo: .16, grao: 1.6, contorno: .8, borda: '#ffe0b0', lustro: .5, uniforms, forma }, { pai: g0 });
  // O mesmo caminho da forma, para o rótulo andar com o corpo.
  const em = (x: number, y: number, z: number) => { const f = x * .62 - vaga.value, r = 1 + .2 * Math.sin(f); return g0.localToWorld(v3(x + .55 * Math.cos(f), y * R * r + Math.sin(x * .33 + .6) * 1.1, z * R * r + Math.cos(x * .27) * .9)); };
  return { vaga, em, c1, c2, c3 };
}

const CASCA = { relevo: .03, grao: 2, contorno: .3, borda: '#ffe0b8', lustro: .3, luz: .3 };
/** Caranguejo e a casca velha, que se solta inteira. */
export function caranguejo(v: Vivo, diagonal: number, p: Peca) {
  const g0 = v.grupoVazio(p), mole = { value: 0 }, bicho = v.grupoVazio({ pai: g0 }), velha = v.grupoVazio({ pai: g0 });
  for (const { g } of malhasDoOrgao('caranguejo', diagonal)) {
    v.malha(g, { cor: '#ffffff', pintado: true, ...CASCA, uniforms: { molinho: mole }, cabeca: 'uniform float molinho;', pinta: 'cor = mix(cor * .8, mix(cor * .8, vec3(.62, .3, .22), .5), molinho);' }, { pai: bicho });
    v.casca(g, { cor: '#ffdf9a', opaco: .16, contorno: 1.3, borda: '#fff6d8', relevo: .03, lustro: 1, afina: 1.5 }, { pai: velha });
  }
  return { bicho, velha, mole };
}

/** Corpo com a metade dos músculos e a metade dos ossos. */
export function corpoAoMeio(v: Vivo, diagonal: number, p: Peca) {
  const g0 = v.grupoVazio(p); malhasDoOrgao('corpo', diagonal).forEach(({ g }, i) => v.malha(g, i ? { cor: '#ffffff', pintado: true, relevo: .05, grao: 2, contorno: .5, borda: '#fff6e0', lustro: .35 } : { cor: '#ffffff', pintado: true, relevo: .025, grao: 3, contorno: .5, borda: '#ffc8b4', lustro: .6 }, { pai: g0 })); return g0;
}

/** Joelho com cartilagem, ligamentos e o tendão da patela. */
export function joelho(v: Vivo, diagonal: number, p: Peca) {
  const g0 = v.grupoVazio(p); malhasDoOrgao('joelho', diagonal).forEach(({ g, m }, i) => v.malha(g, i ? { cor: i === 1 ? '#eaf6ff' : '#fff0e4', relevo: .03, grao: 2, contorno: .8, borda: '#ffffff', lustro: 1, luz: .06, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide } : { cor: '#fff2dc', relevo: .05, grao: 2, contorno: .4, borda: '#fff2d8', lustro: .3, mapa: m.map, mapaRelevo: m.normalMap }, { pai: g0 })); return g0;
}

/** Meio da caixa do modelo do braço e a sua diagonal: o arquivo tem a origem no cotovelo, e o carregador centra. */
const MEIO = v3(2.55, -1.445, .545), DIAGONAL = 32.82;
/** Braço que dobra: a origem do grupo fica no cotovelo. `k` é o tamanho de cada unidade do modelo (o úmero tem 14). */
export function braco(v: Vivo, k: number, p: Peca) {
  const g0 = v.grupoVazio(p), dobra = { value: 0 }, puxao = { value: 0 }, uniforms = { dobra, puxao };
  const gira = (zona: number, extra = '') => `uniform float dobra; vec3 forma(vec3 p) { vec3 q = p / ${k.toFixed(4)}; ${extra} float w = smoothstep(${zona.toFixed(2)}, ${(-zona).toFixed(2)}, q.y), a = dobra * w; q.xy = mat2(cos(a), sin(a), -sin(a), cos(a)) * q.xy; return q * ${k.toFixed(4)}; }`;
  // Contraído, o ventre do músculo engrossa e sobe; o antagonista estica e afina.
  const ventre = (x: number, z: number, lo: number, hi: number, forcaDele: string) => `{ float b = smoothstep(${lo.toFixed(1)}, ${((lo + hi) / 2).toFixed(1)}, q.y) * smoothstep(${hi.toFixed(1)}, ${((lo + hi) / 2).toFixed(1)}, q.y), c = ${forcaDele}; vec2 o = vec2(${x.toFixed(2)}, ${z.toFixed(2)}); q.xz = o + (q.xz - o) * (1. + b * mix(-.12, .42, c)); q.y += b * mix(-.3, 1.1, c); }`;
  const cor = (f: string) => `float ct = ${f}; cor = mix(cor * .86, cor * vec3(1.12, .96, .92), ct); aceso += ct * .16;`, carne = { cor: '#ffffff', pintado: true, relevo: .03, grao: 3, contorno: .5, borda: '#ffc8b4', lustro: .65, uniforms, cabeca: 'uniform float puxao;' };
  const estilos = [{ ...carne, forma: gira(1.6, ventre(.9, -.7, 2.6, 11, 'puxao')), pinta: cor('puxao') }, { ...carne, forma: gira(1.2, ventre(-1.1, 1, 1.6, 11, '1. - puxao')), pinta: cor('1. - puxao') }, { ...carne, cabeca: undefined, forma: gira(1.9) }, { cor: '#ffffff', pintado: true, relevo: .05, grao: 2, contorno: .4, borda: '#fff2d8', lustro: .3, uniforms, forma: gira(.35) }];
  malhasDoOrgao('braco', DIAGONAL * k).forEach(({ g }, i) => { g.translate(MEIO.x * k, MEIO.y * k, MEIO.z * k); v.malha(g, estilos[i], { pai: g0 }); });
  const naMao = (x: number, y: number, z: number) => { const a = dobra.value; return g0.localToWorld(v3((Math.cos(a) * x - Math.sin(a) * y) * k, (Math.sin(a) * x + Math.cos(a) * y) * k, z * k)); };
  return Object.assign(g0, { dobra, puxao, naMao });
}

/** Filamento fino: dois cordões de actina enrolados, meia volta a cada sete contas. */
const contas = (n: number, passo: number, r: number, raio: number, det: number) => junta(Array.from({ length: n * 2 }, (_, i) => { const q = i >> 1, s = i & 1, a = (q + s * .5) / 7 * Math.PI + s * Math.PI, g = bola(r, det); g.translate((q + s * .5) * passo, Math.cos(a) * raio, Math.sin(a) * raio); return g; }));
/** Sarcômeros em fila. `L` é a distância entre linhas Z; `mover` encurta todos ao mesmo tempo, sem mudar o tamanho dos filamentos. */
export function sarcomeros(v: Vivo, p: Peca) {
  const g0 = v.grupoVazio(p), FINO = 2.75, GROSSO = 3.9, rede: [number, number][] = [], meio: [number, number][] = []; for (let i = -2; i <= 2; i++) for (let k = -1; k <= 1; k++) { rede.push([i * 1.25, k * 1.25]); if (i < 2) meio.push([(i + .5) * 1.25, (k + .5) * 1.25 - .62]); }
  const finos = junta(rede.flatMap(([y, z]) => [1, -1].map(s => { const g = contas(25, .108, .083, .062, 1); g.rotateY(s > 0 ? 0 : Math.PI); g.translate(s * .06, y, z); return g; })));
  const grossos = junta(meio.flatMap(([y, z]) => { const c = new THREE.CylinderGeometry(.13, .13, GROSSO, 12, 1); c.rotateZ(Math.PI / 2); c.translate(0, y, z); return [c, ...Array.from({ length: 44 }, (_, i) => { const s = i % 2 ? 1 : -1, q = i >> 1, a = q * 1.05 + s, x = s * (.42 + q * .07), h = bola(.095, 2); h.scale(1.35, 1, 1); h.translate(x, y + Math.cos(a) * .29, z + Math.sin(a) * .29); return h; })]; }));
  const Zs = v.muitas(finos, { cor: '#ffc04a', mancha: '#f08a2c', manchas: .4, relevo: .03, contorno: .9, borda: '#fff4cc', lustro: .7, luz: .06 }, 5, () => {}, { pai: g0 }), Gs = v.muitas(grossos, { cor: '#d8486c', mancha: '#8c2850', manchas: .4, relevo: .05, grao: 1.6, contorno: .9, borda: '#ffd0dc', lustro: .6 }, 4, () => {}, { pai: g0 });
  // Linha Z: malha em zigue-zague onde os filamentos finos se prendem.
  const disco = junta(rede.flatMap(([y, z]) => [[y + .62, z + .62], [y + .62, z - .62], [y - .62, z + .62], [y - .62, z - .62]].map(([a, b]) => { const g = new THREE.CapsuleGeometry(.075, .88, 6, 10); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), v3(0, a - y, b - z).normalize())); g.translate(0, (a + y) / 2, (b + z) / 2); return g; }))), Ds = v.muitas(disco, { cor: '#6fd0f0', mancha: '#2c80b8', manchas: .4, relevo: .06, contorno: 1, borda: '#eafaff', lustro: .7, luz: .12 }, 5, () => {}, { pai: g0 });
  const x = new THREE.Object3D(), poe = (m: THREE.InstancedMesh, i: number, e: number) => { x.position.set(e, 0, 0); x.updateMatrix(); m.setMatrixAt(i, x.matrix); m.instanceMatrix.needsUpdate = true; };
  return Object.assign(g0, { FINO, GROSSO, mover: (L: number) => { for (let i = 0; i < 5; i++) { poe(Zs, i, (i - 2.5) * L); poe(Ds, i, (i - 2.5) * L); } for (let i = 0; i < 4; i++) poe(Gs, i, (i - 2) * L); } });
}

const PASSO = .62;
/** Um filamento fino de perto com tropomiosina e troponina, e as cabeças de miosina que o puxam. */
export function ponte(v: Vivo, p: Peca) {
  const g0 = v.grupoVazio(p), fio = v.grupoVazio({ em: [0, 1.5, 0], pai: g0 }), n = 42, x0 = -n * PASSO / 2, volta = 7 * PASSO;
  const actina = contas(n, PASSO, .46, .37, 9); actina.translate(x0, 0, 0); v.malha(actina, { cor: '#ffc04a', mancha: '#f08a2c', manchas: .45, relevo: .12, grao: 1.5, contorno: .9, borda: '#fff4cc', lustro: .6 }, { pai: fio });
  // A tropomiosina corre no sulco e cobre os sítios; com o cálcio, gira e os descobre.
  const tropo = v.grupoVazio({ pai: fio }), fita = (s: number) => Array.from({ length: 150 }, (_, i) => { const x = i / 149 * n * PASSO, a = x / volta * Math.PI + s * Math.PI + Math.PI / 2; return v3(x0 + x, Math.cos(a) * .74, Math.sin(a) * .74); });
  for (const s of [0, 1]) v.tubo(fita(s), .13, { cor: '#4a9ce8', mancha: '#8cd0ff', manchas: .4, relevo: .05, contorno: 1, borda: '#e4f4ff', lustro: .8, luz: .08 }, { pai: tropo }, 400, 10);
  const nos = Array.from({ length: Math.floor(n / 7) * 2 }, (_, i) => { const s = i & 1, x = (i >> 1) * volta + volta * .5, a = x / volta * Math.PI + s * Math.PI + Math.PI / 2; return v3(x0 + x, Math.cos(a) * .92, Math.sin(a) * .92); });
  v.muitas(v.proteina(.34, 7, 5), { cor: '#9c6cf0', mancha: '#d0b0ff', manchas: .4, relevo: .1, contorno: 1, borda: '#f0e4ff', lustro: .6, luz: .06 }, nos.length, (i, o) => o.position.copy(nos[i]), { pai: tropo });
  const calcio = v.muitas(bola(.17, 10), { cor: '#ff7a2c', luz: .7, contorno: 1, borda: '#fff0d8', relevo: .02 }, nos.length, () => {}, { pai: tropo }), o = new THREE.Object3D();
  const haste = new THREE.CylinderGeometry(.55, .55, 40, 30, 60); haste.rotateZ(Math.PI / 2); v.malha(haste, { cor: '#c23c64', mancha: '#7c2048', manchas: .5, relevo: .16, grao: 1.2, contorno: .8, borda: '#ffc8d8', lustro: .5 }, { em: [0, -2.7, 0], pai: g0 });
  const ALT = 3.05, cabecas = Array.from({ length: 6 }, (_, i) => { const g = v.grupoVazio({ em: [-7.4 + i * 2.95, -2.35, .35], pai: g0 }), pele = { cor: '#e85c84', mancha: '#ffb0c4', manchas: .4, relevo: .12, grao: 1.4, contorno: 1, borda: '#ffe4ec', lustro: .6 }; v.tubo([v3(-.12, .02, -.2), v3(-.05, .7, 0), v3(.05, 1.5, 0), v3(0, ALT - .7, 0)], .19, pele, { pai: g }, 40, 12); const h = v.malha(v.proteina(.62, 8, 6), pele, { em: [0, ALT - .35, 0], escala: [.85, 1.1, .85], pai: g }); const atp = v.grupoVazio({ em: [.55, ALT - .5, .55], pai: g }), brilho = { cor: '#ffe64a', luz: .9, contorno: 1, borda: '#ffffff', relevo: .02 }; v.muitas(bola(.17, 8), brilho, 3, (q, e) => e.position.set(q * .25, q * .08, 0), { pai: atp }); v.malha(bola(.24, 10), { ...brilho, cor: '#6fe0a0' }, { em: [-.3, -.05, 0], pai: atp }); return { g, h, atp }; });
  return Object.assign(g0, { fio, cabecas, ALT, volta, soltarCalcio: (u: number) => { nos.forEach((q, i) => { o.position.copy(q).multiplyScalar(1).add(v3(.05, q.y * (.3 + 2.4 * (1 - u)), q.z * (.3 + 2.4 * (1 - u)))); o.scale.setScalar(Math.max(.001, u)); o.updateMatrix(); calcio.setMatrixAt(i, o.matrix); }); calcio.instanceMatrix.needsUpdate = true; tropo.rotation.x = -u * .55; } });
}
