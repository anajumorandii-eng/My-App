import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mistura, suave, v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { apontar, espalhar } from './pecasSangue';
import { nuvem } from './pecasMembrana';

const semUv = (g: THREE.BufferGeometry) => { const x = g.index ? g.toNonIndexed() : g; x.deleteAttribute('uv'); return x; };
/** Espermatozoide de cabeça para cima: cabeça achatada, peça intermediária cheia de mitocôndrias e cauda. Tem 2,9 de comprimento. */
function espermatozoide() {
  const cabeca = new THREE.SphereGeometry(1, 16, 12); cabeca.scale(.17, .27, .1); const meio = new THREE.CylinderGeometry(.065, .055, .42, 10, 3); meio.translate(0, -.44, 0); const cauda = new THREE.CylinderGeometry(.045, .01, 2, 8, 26); cauda.translate(0, -1.64, 0);
  return mergeGeometries([cabeca, meio, cauda].map(semUv));
}
/** Muitos espermatozoides num só desenho; a cauda ondula a partir da cabeça. `poe` recebe a peça com posição, direção e escala. */
export function espermas(v: Vivo, n: number, tam: number, o: { cor?: string; luz?: number; pai?: THREE.Object3D } = {}) {
  const nada = { value: 1 }, m = v.muitas(espermatozoide(), { cor: o.cor ?? '#e9efff', luz: o.luz ?? .3, contorno: .9, borda: '#ffffff', relevo: .03, lustro: .5, uniforms: { nada },
    mundo: `uniform float nada; vec3 mundo(vec3 w, vec3 c) { vec3 r = w - c; float d = length(r) / ${tam.toFixed(3)}, a = smoothstep(.25, 2.2, d) * .3 * ${tam.toFixed(3)} * nada; vec3 e = cross(r, vec3(.1, .15, 1.)); return w + e / max(length(e), 1e-4) * a * sin(d * 3.1 - tempo * 8. * nada + dot(c, vec3(3.1, 2.3, 1.7)) * step(.5, nada) ); }` }, n, () => {}, { pai: o.pai });
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const x = new THREE.Object3D(), d = v3();
  return { nada, malha: m, mover: (poe: (i: number, p: THREE.Vector3, rumo: THREE.Vector3) => number) => { for (let i = 0; i < n; i++) { d.set(0, 1, 0); const k = poe(i, x.position, d); apontar(x, d.normalize()); x.scale.setScalar(Math.max(1e-4, k * tam)); x.updateMatrix(); m.setMatrixAt(i, x.matrix); } m.instanceMatrix.needsUpdate = true; } };
}

/** Túbulo seminífero em corte: da parede para o meio, a célula-tronco vira espermatozoide. */
export function tubulo(v: Vivo, R: number, p: Peca, inteiro = true) {
  const g0 = v.grupoVazio(p), centro = g0.position, frente = { value: 1 }, fundo = inteiro ? 7 : 1, det = inteiro ? 7 : 5;
  const parede = new THREE.CylinderGeometry(R * 1.05, R * 1.05, 26, 72, 1, true); parede.rotateX(Math.PI / 2); parede.translate(0, 0, -12.4); v.malha(parede, { cor: '#c9606a', mancha: '#7f2a3c', manchas: .6, relevo: .3, grao: .8, contorno: .6, borda: '#ffc0b4', lado: THREE.DoubleSide }, { pai: g0 });
  const aro = new THREE.TorusGeometry(R * 1.05, .13, 12, 90); v.malha(aro, { cor: '#f0a59a', relevo: .2, grao: 1.4, contorno: .8, borda: '#fff0e6', lustro: .6 }, { pai: g0 });
  const pinta = `float ra = length(vM.xy - vec2(${centro.x.toFixed(2)}, ${centro.y.toFixed(2)})); aceso += exp(-pow((ra - frente) / .42, 2.)) * .55;`;
  const camadas = [{ r: .925, n: 34, tam: .098, cor: '#7f8fe0', nuc: '#3b3f9c' }, { r: .755, n: 25, tam: .108, cor: '#b27fe0', nuc: '#642c9c' }, { r: .585, n: 27, tam: .075, cor: '#e58fc0', nuc: '#9c2c70' }];
  camadas.forEach((c, k) => {
    const onde: [number, number, number, number][] = []; for (let z = 0; z < fundo; z++) for (let i = 0; i < c.n; i++) { const a = (i + (z % 2) * .5 + v.entre(-.14, .14)) / c.n * Math.PI * 2, r = R * (c.r + v.entre(-.018, .018)); onde.push([Math.cos(a) * r, Math.sin(a) * r, -z * R * .2 + v.entre(-.05, .05), R * c.tam * v.entre(.9, 1.1)]); }
    v.muitas(bola(1, det), { cor: c.cor, relevo: .1, grao: 1.2, opaco: .42, contorno: 1, borda: '#ffffff', lustro: .6, uniforms: { frente }, cabeca: 'uniform float frente;', pinta }, onde.length, (i, o) => { o.position.set(onde[i][0], onde[i][1], onde[i][2]); o.scale.setScalar(onde[i][3]); }, { pai: g0, ordem: 5 - k });
    v.muitas(bola(1, det - 2), { cor: c.nuc, mancha: '#ffffff', manchas: .15, relevo: .25, grao: 2.4, contorno: .7, borda: '#e8d8ff', uniforms: { frente }, cabeca: 'uniform float frente;', pinta }, onde.length, (i, o) => { o.position.set(onde[i][0], onde[i][1], onde[i][2]); o.scale.setScalar(onde[i][3] * .52); }, { pai: g0 });
  });
  return Object.assign(g0, { frente, R });
}

/** Ovócito com a zona pelúcida e a coroa de células que ainda o acompanha. */
export function ovocito(v: Vivo, r: number, p: Peca, coroa = 90) {
  const g0 = v.grupoVazio(p), trava = { value: 0 }, D = espalhar(coroa);
  v.casca(bola(r * 1.2, 30), { cor: '#ffd9a8', relevo: .06, grao: 1.4, opaco: .2, contorno: 1.25, borda: '#fff6e2', lustro: .8, afina: 1.6, uniforms: { trava }, cabeca: 'uniform float trava;', pinta: 'cor = mix(cor, vec3(.32, .62, 1.), min(1., trava) * .8); aceso += trava * .12 * fino;' }, { pai: g0 });
  v.malha(bola(r, 30), { cor: '#f2b45c', mancha: '#d98434', manchas: .55, relevo: .22, grao: 1.1, contorno: .9, borda: '#fff0c8', lustro: .55, opaco: .62, denso: true }, { pai: g0, ordem: 2 });
  if (coroa) v.muitas(bola(r * .15, 10), { cor: '#f0a08c', mancha: '#c8605c', manchas: .4, relevo: .14, grao: 1.6, contorno: .9, borda: '#ffe6da', lustro: .5 }, coroa, (i, o) => { o.position.copy(D[i]).multiplyScalar(r * v.entre(1.31, 1.5)); o.scale.setScalar(D[i].z > .1 && D[i].x < .45 ? v.entre(.02, .35) : v.entre(.75, 1.25)); }, { pai: g0 });
  return Object.assign(g0, { trava, r });
}

const VEZES = [2, 4, 8, 16].map(n => espalhar(n)), FORA = espalhar(44);
/** Embrião da primeira semana. `fase` 0–4 divide as células sem crescer (2, 4, 8, 16); 4–5 abre a cavidade do blastocisto. */
export function embriao(v: Vivo, R: number, pai?: THREE.Object3D) {
  const g0 = v.grupoVazio({ pai }), zona = v.casca(bola(R * 1.12, 22), { cor: '#ffe2b8', opaco: .16, contorno: 1.2, borda: '#ffffff', lustro: .8, relevo: .04 }, { pai: g0 });
  const m = nuvem(v, bola(1, 14), '#f5b07c', 16, .2, g0), b = nuvem(v, bola(1, 12), '#f7c08c', 58, .2, g0);
  return Object.assign(g0, { divide: (fase: number, choca = 0) => {
    const e = Math.min(3, Math.floor(fase)), n = 2 ** (e + 1), abre = suave(fase - 4), sai = suave((fase - e) * 3); zona.visible = choca < .99; zona.scale.setScalar(1 + choca * .25);
    m(0, (i, p) => { if (i >= n || abre > .95) return 0; const antes = VEZES[Math.max(0, e - 1)][i % Math.max(2, n / 2)]; p.copy(VEZES[e][i]).lerp(antes, e ? 1 - sai : 0).multiplyScalar(R * .56); return R * mistura(.62, .29, e / 3) * (1 - abre); });
    b(0, (i, p) => { if (abre < .02) return 0; if (i < 44) { p.copy(FORA[i]).multiplyScalar(R * .86); return R * .21 * abre; } const j = VEZES[3][i - 44]; p.set(j.x * .34, j.y * .24 + .5, j.z * .34).multiplyScalar(R); return R * .19 * abre; });
  } });
}

/** DIU de cobre: haste em T com o fio enrolado. Nasce de pé, com os braços em cima. */
export function diu(v: Vivo, alto: number, p: Peca) {
  const g0 = v.grupoVazio(p), plastico = { cor: '#eef3f7', relevo: .03, contorno: .8, borda: '#ffffff', lustro: .9, luz: .12 }, cobre = { cor: '#e0803a', mancha: '#b8561c', manchas: .4, relevo: .1, grao: 2, contorno: 1, borda: '#ffe0b0', lustro: 1, luz: .16 }, r = alto * .035;
  v.tubo([v3(0, 0, 0), v3(0, alto * .5, 0), v3(0, alto, 0)], r, plastico, { pai: g0 }, 20, 14); v.tubo([v3(-alto * .46, alto * .93, 0), v3(-alto * .3, alto * .99, 0), v3(0, alto, 0), v3(alto * .3, alto * .99, 0), v3(alto * .46, alto * .93, 0)], r, plastico, { pai: g0 }, 50, 14);
  const mola = Array.from({ length: 260 }, (_, i) => { const a = i * .55, y = alto * mistura(.12, .84, i / 259); return v3(Math.cos(a) * r * 1.5, y, Math.sin(a) * r * 1.5); }); v.tubo(mola, r * .42, cobre, { pai: g0 }, 900, 7);
  for (const s of [-1, 1]) v.tubo([v3(s * alto * .16, alto * 1, 0), v3(s * alto * .26, alto * .995, 0), v3(s * alto * .36, alto * .972, 0)], r * 1.5, cobre, { pai: g0 }, 16, 14);
  v.tubo([v3(0, 0, 0), v3(.05, -alto * .3, .05), v3(-.03, -alto * .62, 0)], r * .22, plastico, { pai: g0 }, 30, 6); return g0;
}
