import * as THREE from 'three';
import { malhasDoOrgao } from './orgaos';
import { mistura, v3, type Peca, type Vivo } from './vivo';

/** Medidas do olho em corte na cena: o centro do globo fica na origem e o corte olha para a câmera. */
export const OLHO = 15, LENTE = 3.25, CORNEA = 4.7, RETINA = -3.38;
const TINTA: Record<string, string> = { 'Material.006': '#efe6d8', 'Material.009': '#8a3a2c', 'Material.007': '#a5492f', 'Material.013': '#f0b45c', 'Material.008': '#ffffff', 'Material.002': '#ffffff', 'Material.004': '#f2d27a', 'Material.015': '#3f63d8', 'Material.014': '#d8362c', 'Suspensory_ligaments_1__0': '#f6ead2' };

/** Olho aberto ao meio. `estica` alonga (miopia) ou encurta (hipermetropia) o fundo; `gordo` arredonda o cristalino. */
export function olhoEmCorte(v: Vivo, p: Peca = {}) {
  const estica = { value: 0 }, gordo = { value: 1 }, acende = { value: 0 }, g0 = v.grupoVazio(p);
  const fundo = 'uniform float estica; vec3 forma(vec3 p) { if (p.x < 1.2) p.x = 1.2 + (p.x - 1.2) * (1. + estica / 4.58); return p; }';
  for (const { g, m } of malhasDoOrgao('olho-corte', OLHO)) {
    g.rotateY(-Math.PI / 2); g.translate(-.07 * OLHO, 0, -.13 * OLHO);
    if (m.name === 'Material.001') v.casca(g, { cor: '#cfe8ff', opaco: .1, contorno: 1, borda: '#ffffff', lustro: 1, relevo: 0, denso: false }, { pai: g0 });
    else if (m.name === 'Material.003') v.casca(g, { cor: '#dcefff', opaco: .3, contorno: 1.2, borda: '#ffffff', lustro: 1, relevo: 0, denso: false, uniforms: { gordo }, forma: `uniform float gordo; vec3 forma(vec3 p) { p.x = ${LENTE.toFixed(2)} + (p.x - ${LENTE.toFixed(2)}) * gordo; p.yz /= mix(1., gordo, .28); return p; }` }, { pai: g0 });
    else v.malha(g, { cor: TINTA[m.name] ?? '#efe6d8', relevo: .06, grao: 2.4, contorno: .4, borda: '#ffe9d2', lustro: .55, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, uniforms: { estica, acende }, cabeca: 'uniform float acende;', forma: fundo,
      pinta: m.name === 'Material.008' ? `aceso += .1 + acende * exp(-dot(vP - vec3(${RETINA.toFixed(2)}, 0., 0.), vP - vec3(${RETINA.toFixed(2)}, 0., 0.)) * 1.2) * .9;` : '' }, { pai: g0 });
  }
  return Object.assign(g0, { estica, gordo, acende });
}

/** Lente de vidro: côncava (borda grossa) ou convexa (meio grosso), de perfil para a câmera. */
export function lente(v: Vivo, tipo: 'concava' | 'convexa', p: Peca) {
  const R = 1.6, meio = tipo === 'concava' ? .12 : .62, borda = tipo === 'concava' ? .62 : .1, e = (y: number) => mistura(meio, borda, (y / R) ** 2), pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) { const y = R * i / 24; pts.push(new THREE.Vector2(y, -e(y))); } for (let i = 24; i >= 0; i--) { const y = R * i / 24; pts.push(new THREE.Vector2(y, e(y))); }
  const g = new THREE.LatheGeometry(pts, 72); g.rotateZ(Math.PI / 2); return v.casca(g, { cor: '#9fd0f0', opaco: .14, contorno: .8, borda: '#e8f6ff', lustro: .8, relevo: 0, afina: 1.8, denso: false }, p);
}

export interface Caminho { /** Inclinação de quem chega: positiva vem de cima. */ angulo?: number; /** Onde os raios se cruzam. */ foco: number; /** Onde está a retina. */ retina: number; /** Distância do objeto; sem ela, os raios chegam paralelos. */ perto?: number; altura?: number; /** Desvio dado pela lente de vidro: positivo abre o feixe. */ vidro?: number }
export const VIDRO = 5.9;
/** Feixe de luz com a geometria de verdade: dois terços do desvio na córnea, o resto no cristalino. */
export function feixe(v: Vivo, cor: string, n = 5, abre = .78) {
  const f = v.fibras(n * 4, { cor, luz: 1.25, contorno: 0, relevo: 0, soma: true, opaco: .8 }, .042, 6), z = .35, P = Array.from({ length: 5 }, () => v3());
  return { malha: f.malha, traca: (c: Caminho, forca = 1) => {
    const ang = c.angulo ?? 0, yf = ang * (c.foco - LENTE);
    for (let i = 0; i < n; i++) {
      const a = abre * (i / (n - 1) * 2 - 1), yl = a, sai = (yf - yl) / (c.foco - LENTE), entra = c.perto !== undefined ? ((c.altura ?? 0) - yl) / (c.perto - LENTE) : ang, noOlho = mistura(sai, entra, 1 / 3), yc = yl + noOlho * (CORNEA - LENTE);
      const s = c.perto !== undefined ? ((c.altura ?? 0) - yc) / (c.perto - CORNEA) : ang, temVidro = c.vidro !== undefined, sv = s + (temVidro ? -c.vidro! * yc * .1 : 0), yv = yc + sv * (VIDRO - CORNEA), longe = c.perto ?? 15;
      P[0].set(longe, temVidro ? yv + ang * (longe - VIDRO) : yc + s * (longe - CORNEA), z); P[1].set(VIDRO, yv, z); P[2].set(CORNEA, yc, z); P[3].set(LENTE, yl, z); P[4].set(c.retina, yl + sai * (c.retina - LENTE), z);
      if (c.perto !== undefined && c.perto < VIDRO) P[1].copy(P[0]);
      for (let k = 0; k < 4; k++) f.por(i * 4 + k, P[k], P[k + 1], 0, forca);
    }
    f.pronto();
  } };
}

/** Vela acesa: o objeto que o olho precisa pôr em foco. */
export function vela(v: Vivo, p: Peca, tam = 1) {
  const g0 = v.grupoVazio(p), cera = new THREE.CylinderGeometry(.2, .22, 1.3, 32, 6); cera.translate(0, -.65, 0); v.malha(cera, { cor: '#f4e6cc', luz: .22, relevo: .1, grao: 2, contorno: .6, borda: '#fff2da' }, { pai: g0 });
  const fogo = (r: number, h: number) => new THREE.LatheGeometry(Array.from({ length: 21 }, (_, i) => { const u = i / 20; return new THREE.Vector2(r * Math.sin(Math.PI * Math.pow(u, .7)) * (1 - u * .25) + 1e-4, u * h); }), 32);
  const treme = 'vec3 forma(vec3 p) { float k = p.y * p.y; p.x += sin(tempo * 5. + p.y * 3.) * .05 * k; p.z += cos(tempo * 4.1) * .04 * k; return p; }';
  v.malha(fogo(.24, .95), { cor: '#ff9a34', luz: 1.3, opaco: .55, contorno: 0, relevo: 0, soma: true, forma: treme }, { pai: g0 }); v.malha(fogo(.12, .55), { cor: '#fff2b8', luz: 1.6, contorno: 0, relevo: 0, forma: treme }, { pai: g0, em: [0, .05, 0] });
  g0.scale.setScalar(tam); return g0;
}

/** Espelha a malha em x sem virar as faces do avesso. */
export function espelhar(g: THREE.BufferGeometry) { g.scale(-1, 1, 1); const i = g.index!; for (let k = 0; k < i.count; k += 3) { const a = i.getX(k); i.setX(k, i.getX(k + 2)); i.setX(k + 2, a); } return g; }

export const OUVIDO = 15;
/** Tímpano, ossículos, cóclea e nervo, que vibram com `som` (0 a 1). */
export function ouvidoPorDentro(v: Vivo, p: Peca = {}) {
  const som = { value: 1 }, passo = { value: 0 }, g0 = v.grupoVazio(p), ossos: Record<string, THREE.Object3D> = {}, D = OUVIDO, uniforms = { som, passo };
  for (const { g, m } of malhasDoOrgao('ouvido', D)) {
    espelhar(g); const n = m.name;
    if (n === 'eardrum') { const c = v3(.29, -.033, -.07).multiplyScalar(D); v.malha(g, { cor: '#ffc9c0', relevo: .06, grao: 1.6, contorno: .9, borda: '#ffe6dc', lustro: .8, mapa: m.map, lado: THREE.DoubleSide, uniforms, forma: `uniform float som, passo; vec3 forma(vec3 p) { vec3 d = p - vec3(${c.toArray().map(x => x.toFixed(3)).join(', ')}); p.x += sin(passo) * som * .2 * exp(-dot(d.yz, d.yz) * .55); return p; }` }, { pai: g0 }); continue; }
    if (/Stapes|Incus|Malleus/.test(n)) {
      g.computeBoundingBox(); const eixo = v3(.285 * D, .12 * D, -.075 * D), c = n === 'Stapes' ? g.boundingBox!.getCenter(v3()) : eixo; g.translate(-c.x, -c.y, -c.z);
      ossos[n] = v.malha(g, { cor: { Stapes: '#f6e2b8', Incus: '#f0d6a4', Malleus: '#ffe9c4' }[n]!, relevo: .1, grao: 2.2, contorno: .6, borda: '#fff4dc', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap }, { pai: g0, em: c.toArray() }); continue;
    }
    if (n === 'lambert10SG.001') { v.malha(g, { cor: '#9fd0c4', mancha: '#6fa8b0', manchas: .5, relevo: .12, grao: 1.6, contorno: .8, borda: '#e2fff6', lustro: .65, uniforms, cabeca: 'uniform float som, passo;', pinta: `vec2 d = vP.xy - vec2(${(.112 * D).toFixed(2)}, ${(-.006 * D).toFixed(2)}); float r = length(d), w = smoothstep(1.7, 1.2, r) * smoothstep(-1.2, .4, vP.z), b = pow(.5 + .5 * sin(r * 7. + atan(d.y, d.x) + passo * .5), 6.); aceso += w * b * som * .8; cor = mix(cor, vec3(1., .82, .45), w * b * som * .7);` }, { pai: g0 }); continue; }
    v.malha(g, { cor: '#f2dc98', relevo: .08, grao: 2.4, contorno: .6, borda: '#fff2c4', lustro: .5, mapa: m.map, lado: THREE.DoubleSide, uniforms, cabeca: 'uniform float som, passo;', pinta: n === 'lambert7SG.001' ? 'float b = pow(.5 + .5 * sin(vP.x * 1.6 + tempo * 5.), 12.) * smoothstep(1.4, .2, vP.x); aceso += b * som; cor = mix(cor, vec3(1., .7, .25), b * som * .7);' : '' }, { pai: g0 });
  }
  const mover = (t: number, forca: number) => { som.value = forca; passo.value = t * 8; const s = Math.sin(t * 8) * forca; if (ossos.Malleus) ossos.Malleus.rotation.z = s * .045; if (ossos.Incus) ossos.Incus.rotation.z = s * .045; if (ossos.Stapes) ossos.Stapes.position.x = .1785 * D + s * .11; };
  return Object.assign(g0, { ossos, mover });
}

/** Onda que corre pela membrana e dobra os cílios de quem está no lugar que responde ao tom. */
const ONDA = `float vai(float x) { float d = (x - pico) / 2.1; return sin(x * 1.05 - tempo * 4.) * exp(-d * d) * forca2; }`;
/** Fileiras de células ciliadas sobre a membrana. `perde` corta os cílios da ponta dos agudos. */
export function celulasCiliadas(v: Vivo, p: Peca = {}) {
  const pico = { value: 0 }, forca2 = { value: 1 }, uniforms = { pico, forca2 }, g0 = v.grupoVazio(p), base = g0.position, N = 25, FILAS = [-1.5, .5, 1.4, 2.3], lugar = (i: number) => ({ x: (i % N - (N - 1) / 2) * .62, z: FILAS[Math.floor(i / N)], morta: i % N > N - 6 });
  const LE = 'uniform float pico, forca2;', acorda = 'float w = exp(-pow((vM.x - pico) / 1.5, 2.)) * forca2;';
  const sobe = `${ONDA} vec3 mundo(vec3 w, vec3 c) { w.y += vai(w.x) * .28; return w; }`, corpo = new THREE.LatheGeometry([[0, -1.5], [.2, -1.42], [.27, -1.1], [.24, -.4], [.25, .1], [.23, .2], [0, .22]].map(([x, y]) => new THREE.Vector2(x + 1e-4, y)), 20);
  v.muitas(corpo, { cor: '#ffffff', mancha: '#d88aa0', manchas: .35, relevo: .16, grao: 2.6, contorno: .8, borda: '#ffe4ec', lustro: .5, uniforms, mundo: sobe, cabeca: LE, pinta: `${acorda} aceso += w * .55; cor = mix(cor, vec3(1., .75, .4), w * .5);` }, N * 4, (i, o, c) => { const l = lugar(i); o.position.set(l.x, 0, l.z); c.set(l.morta ? '#8d8792' : i < N ? '#f0a58e' : '#e79ab4'); }, { pai: g0 });
  // Cada tufo é um V de cílios em degraus; o V se dobra a partir da base.
  const fio = new THREE.CylinderGeometry(.022, .026, 1, 7, 6); fio.translate(0, .5, 0); const K = 11, total = N * 4 * K, dobra = `${ONDA} vec3 mundo(vec3 w, vec3 c) { float h = max(0., w.y - c.y); w.y += vai(c.x) * .28; w.x += sin(c.x * 1.05 - tempo * 4. + .9) * exp(-pow((c.x - pico) / 2.1, 2.)) * forca2 * h * .5; return w; }`;
  v.muitas(fio, { cor: '#ffffff', luz: .3, relevo: 0, contorno: 1, borda: '#fffbe6', lustro: .6, uniforms, mundo: dobra, cabeca: LE, pinta: `${acorda} aceso += w * .7;` }, total, (j, o, c) => { const i = Math.floor(j / K), k = j % K, l = lugar(i), a = (k - (K - 1) / 2) / (K - 1) * 2; o.position.set(l.x + (Math.abs(a) - .5) * .2, .19, l.z + a * .17); o.scale.set(1, l.morta ? .06 + .12 * v.sorte() : .85 - Math.abs(a) * .3, 1); if (l.morta) o.rotation.set(v.entre(-.9, .9), 0, v.entre(-1.1, 1.1)); c.set(l.morta ? '#a9a2ae' : '#fff3cf'); }, { pai: g0 });
  const chao = new THREE.BoxGeometry(17, .22, 6.6, 220, 2, 20); chao.translate(0, -1.72, .4); v.malha(chao, { cor: '#c98a9c', mancha: '#8f5a7e', manchas: .6, relevo: .2, grao: 1.6, contorno: .7, borda: '#ffd4de', lustro: .4, uniforms, mundo: sobe, cabeca: LE, pinta: `${acorda} aceso += w * .3;` }, { pai: g0 });
  return Object.assign(g0, { pico, forca2, base, N });
}

/** Cóclea inteira: acende perto da base nos agudos e perto da ponta nos graves. */
export function coclea(v: Vivo, diagonal: number, p: Peca) {
  const tom = { value: 0 }, g0 = v.grupoVazio(p), D = diagonal;
  for (const { g, m } of malhasDoOrgao('ouvido', D)) { if (m.name !== 'lambert10SG.001') continue; espelhar(g); g.translate(-.112 * D, .006 * D, 0); v.malha(g, { cor: '#a8d8cc', mancha: '#6fa8b0', manchas: .5, relevo: .14, grao: .9, contorno: .9, borda: '#e2fff6', lustro: .7, uniforms: { tom }, cabeca: 'uniform float tom;', pinta: `float r = length(vP.xy) / ${D.toFixed(1)}, alvo = mix(.018, .082, tom), w = exp(-pow((r - alvo) / .017, 2.)) * smoothstep(-.08, .02, vP.z / ${D.toFixed(1)}); aceso += w * 1.1; cor = mix(cor, vec3(1., .72, .28), w);` }, { pai: g0 }); }
  return Object.assign(g0, { tom });
}
