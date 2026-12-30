import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';
import { malhasDoOrgao, type NomeDoOrgao } from './orgaos';
import { VIDRO } from './pecasQuimica';

const { sin, cos, PI, sqrt } = Math;
type Vale = (x: number, y: number, z: number, cor: number) => boolean;

/** Só os triângulos cujos três cantos passam na regra: separa uma peça de um arquivo que veio numa malha só. */
export function fatia(g: THREE.BufferGeometry, vale: Vale) {
  const P = g.attributes.position, C = g.attributes.color, I = g.index, n = I ? I.count : P.count, em = (i: number) => I ? I.getX(i) : i, bom = Array.from({ length: P.count }, (_, i) => vale(P.getX(i), P.getY(i), P.getZ(i), C ? C.getX(i) : 1)), fica: number[] = [];
  for (let i = 0; i < n; i += 3) { const t = [em(i), em(i + 1), em(i + 2)]; if (t.every(q => bom[q])) fica.push(...t); }
  const novo = new Map<number, number>(); for (const q of fica) if (!novo.has(q)) novo.set(q, novo.size); const r = new THREE.BufferGeometry(), velhos = [...novo.keys()];
  // Refaz a lista de pontos: os que sobraram do resto do arquivo alargariam a caixa da peça.
  for (const [nome, a] of Object.entries(g.attributes)) { const q = new Float32Array(velhos.length * a.itemSize); velhos.forEach((o, i) => { for (let k = 0; k < a.itemSize; k++) q[i * a.itemSize + k] = a.getComponent(o, k); }); r.setAttribute(nome, new THREE.BufferAttribute(q, a.itemSize)); }
  r.setIndex(fica.map(q => novo.get(q)!)); return r;
}

/** Tamanho e centro de cada arquivo, para falar das peças nas medidas em que elas foram modeladas. */
const ARQUIVO = { vidraria: [11.784, -.291, 2.242, -2.016], funil: [13.009, 0, 3.294, 0], seringa: [10.112, -.88, 6.555, 2.876], fracionada: [12.199, 1.509, 5.046, -.606], panelas: [13.517, .71, 1.183, -.105] } as const satisfies Partial<Record<NomeDoOrgao, readonly number[]>>;
const cruas = (nome: keyof typeof ARQUIVO) => { const [d, x, y, z] = ARQUIVO[nome]; return malhasDoOrgao(nome, d).map(({ g }) => g.translate(x, y, z)); };
const cola = (gs: THREE.BufferGeometry[]) => gs.reduce((a, b) => (b.attributes.position.count > a.attributes.position.count ? b : a));

/** Cada vidro: arquivo, centro da base, altura e o perfil de dentro em fração da altura, que é por onde o líquido encosta. */
const VIDROS = {
  bequer: ['vidraria', -4.56, 0, -1.74, 1.94, .44, [[.001, .056], [.314, .056], [.324, .08], [.324, .93]]],
  erlen: ['vidraria', -.43, 0, -1.74, 3.31, .36, [[.001, .04], [.314, .04], [.322, .1], [.106, .641], [.092, .73], [.092, .97]]],
  proveta: ['vidraria', 1.52, 0, -1.74, 4.48, .14, [[.001, .064], [.056, .064], [.061, .076], [.062, .97]]],
  funil: ['funil', 0, -1.71, 0, 10, .31, [[.001, 0], [.02, .003], [.02, .53], [.03, .556], [.275, .985]]],
} as const;
export type Vidro = keyof typeof VIDROS;
export const VIDRO_REAL: OpcoesDoTecido = { ...VIDRO, opaco: .045, contorno: 1.35, borda: '#f4fbff', lustro: 2 };

/** Raio de dentro do vidro na altura `y`, tudo em unidades da cena. */
export const raioDe = (q: Vidro, H: number, y: number) => { const p = VIDROS[q][6], h = y / H; let r: number = p[0][0]; for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i]; if (h >= b && h <= d) return (a + (c - a) * (h - b) / Math.max(1e-4, d - b)) * H; r = c; } return r * H; };
export const fundoDe = (q: Vidro, H: number) => VIDROS[q][6][0][1] * H;

/** A peça de vidro com a base na origem e altura `H`. */
export function vidraria(v: Vivo, q: Vidro, H: number, p: Peca, o: Partial<OpcoesDoTecido> = {}) {
  const [arq, x, y, z, h, r] = VIDROS[q], g = cola(cruas(arq).map(g => fatia(g, (a, b, c) => Math.hypot(a - x, c - z) < r * h && b > y - .02))); g.translate(-x, -y, -z); g.scale(H / h, H / h, H / h); return v.malha(g, { ...VIDRO_REAL, ...o }, { ordem: 14, ...p });
}
/** O líquido que cabe naquele vidro, da altura `de` até `ate`. */
export function enche(v: Vivo, q: Vidro, H: number, ate: number, o: OpcoesDoTecido, p: Peca, de = 0) {
  const a = Math.max(de, fundoDe(q, H)), n = 24, L = [new THREE.Vector2(.001, a), ...Array.from({ length: n + 1 }, (_, i) => { const y = a + (ate - a) * i / n; return new THREE.Vector2(Math.max(.001, raioDe(q, H, y) * .985), y); }), new THREE.Vector2(.001, ate)]; return v.malha(new THREE.LatheGeometry(L, 64), o, { ordem: 5, ...p });
}
/** Risquinhos da graduação, que no arquivo eram textura. */
export function riscos(v: Vivo, R: number, ys: readonly number[], p: Peca, longo = 5) { v.muitas(new THREE.TorusGeometry(R, .007, 6, 24, .5).rotateX(PI / 2).rotateY(-PI / 2 + .25), { cor: '#ffffff', luz: .7, contorno: 0, relevo: 0 }, ys.length, (i, o) => { o.position.y = ys[i]; if ((i + 1) % longo) o.scale.set(1, 1, .5); }, { ordem: 15, ...p }); }

/** Pontos soltos num copo, cada um tremendo no próprio lugar. Devolve o passo e as posições. */
export function soltos(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, onde: (i: number) => THREE.Vector3, escala: number | ((i: number) => number), p: Peca, tremor = .05) {
  const P = Array.from({ length: n }, (_, i) => ({ em: onde(i), f: v.entre(0, 6.28), w: v.entre(.5, 1.1), s: typeof escala === 'number' ? escala : escala(i) })), m = v.muitas(g, o, n, () => {}, p), x = new THREE.Object3D();
  const passo = (t: number, muda?: (i: number, em: THREE.Vector3) => number | undefined) => { P.forEach((q, i) => { x.position.set(q.em.x + tremor * sin(t * q.w + q.f), q.em.y + tremor * cos(t * q.w * .9 + q.f * 2), q.em.z + tremor * sin(t * q.w * 1.1 + q.f * 3)); x.rotation.set(t * .4 * q.w + q.f, t * .3 + q.f * 2, 0); const s = muda?.(i, x.position); x.scale.setScalar(Math.max(.0001, q.s * (s ?? 1))); x.updateMatrix(); m.setMatrixAt(i, x.matrix); }); m.instanceMatrix.needsUpdate = true; };
  return { P, passo, m };
}
/** Um lugar qualquer dentro de um cilindro em pé. */
export const noCilindro = (v: Vivo, R: number, a: number, b: number) => { const w = v.entre(0, PI * 2), r = R * sqrt(v.sorte()); return v3(cos(w) * r, v.entre(a, b), sin(w) * r); };

const vai = (x: number) => { const m = ((x % 2) + 2) % 2; return m > 1 ? 2 - m : m; };
/** Gás num cilindro em pé: cada molécula anda reto e volta ao bater. `alto` é a tampa e `andou` o caminho já percorrido, que cresce mais depressa no gás quente. */
export function gas(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, R: number, escala: number, p: Peca) {
  const A = Array.from({ length: n }, () => { const w = v.entre(0, PI), b = R * .92 * sqrt(v.sorte()); return { w, b, c: sqrt(R * R - b * b), f: v.entre(0, 2), h: v.entre(0, 2), a: v.entre(.35, .75), y: v.entre(.3, .75) * (v.sorte() < .5 ? -1 : 1) }; }), m = v.muitas(g, o, n, () => {}, p), x = new THREE.Object3D();
  return (andou: number, base: number, alto: number) => { A.forEach((q, i) => { const s = (vai(q.f + andou * q.a / (2 * q.c)) * 2 - 1) * q.c; x.position.set(cos(q.w) * s - sin(q.w) * q.b * (i % 2 ? 1 : -1), base + (alto - base) * vai(q.h + andou * q.y / Math.max(.3, alto - base)), sin(q.w) * s + cos(q.w) * q.b * (i % 2 ? 1 : -1)); x.rotation.set(andou * q.a + q.f * 3, andou * q.y + q.h * 3, 0); x.scale.setScalar(escala); x.updateMatrix(); m.setMatrixAt(i, x.matrix); }); m.instanceMatrix.needsUpdate = true; };
}

/**
 * Seringa em pé, de bico para baixo e sem agulha, com o êmbolo solto do corpo.
 * O arquivo é o de uma seringa fina; `largo` engrossa para a proporção das de 60 mL.
 */
export function seringa(v: Vivo, H: number, p: Peca, largo = 2.1) {
  const G = v.grupoVazio(p), [bruta] = cruas('seringa'), u = H / 5.42, eixo = (g: THREE.BufferGeometry, topo: number) => { g.translate(.88, -topo, -2.876); g.rotateX(PI); g.scale(u * largo, u, u * largo); return g; };
  const corpo = eixo(fatia(bruta, (x, y, z, c) => c > .9 && y > 2.98 && y < 8.45), 8.41), embolo = eixo(fatia(bruta, (x, y, z, c) => c < .4 && y < 6.7), 6.67);
  v.malha(corpo, { ...VIDRO_REAL, opaco: .13 }, { pai: G, ordem: 14 }); const E = v.malha(embolo, { cor: '#eef3fa', opaco: .8, contorno: .9, borda: '#ffffff', lustro: 1.2, relevo: 0 }, { pai: G, ordem: 8 }), R = .272 * u * largo, piso = .62 * u; v.malha(new THREE.CylinderGeometry(R, R * .96, .2 * u, 50).translate(0, .1 * u, 0), { cor: '#2a2e38', contorno: .6, borda: '#8a94a8', lustro: 1, relevo: 0 }, { pai: E });
  /** `y` é a altura da borracha, contada do bico. */
  return { G, R, piso, teto: 4.6 * u, poe: (y: number) => { E.position.y = y; } };
}

/** Coluna de fracionamento montada na chapa: o vidro separado do resto para o vapor aparecer dentro. */
export function fracionada(v: Vivo, H: number, p: Peca) {
  const k = H / 10, G = v.grupoVazio({ ...p, escala: k }), [g] = cruas('fracionada'), nota = g.attributes.color, P = g.attributes.position as THREE.BufferAttribute, vid = new Set<string>(); for (let i = 0; i < P.count; i++) if (Math.abs(nota.getX(i) - .36) < .012 && Math.abs(nota.getY(i) - .36) < .012 && Math.abs(nota.getZ(i) - .36) < .012) vid.add(`${P.getX(i).toFixed(3)} ${P.getY(i).toFixed(3)} ${P.getZ(i).toFixed(3)}`);
  const eh = (x: number, y: number, z: number) => vid.has(`${x.toFixed(3)} ${y.toFixed(3)} ${z.toFixed(3)}`); v.malha(fatia(g, (x, y, z) => !eh(x, y, z)), { cor: '#ffffff', pintado: true, contorno: .5, borda: '#ffffff', lustro: 1, relevo: .01 }, { pai: G }); v.malha(fatia(g, eh), { ...VIDRO_REAL, opaco: .14 }, { pai: G, ordem: 14 }); return G;
}

/** Caçarola de cobre do conjunto de panelas, cortada na frente para mostrar a água. */
export function cacarola(v: Vivo, H: number, p: Peca) {
  const k = H / 1.6, G = v.grupoVazio(p), [g] = cruas('panelas'), c = fatia(g, (x, y, z) => x > 1.55 && ((z < -.42 && x < 4.9) || (y > (z > -.4 && x < 3 ? .84 : .79) && z < 1.8 && x < 3.6))); c.translate(-3.3, 0, 2.01); c.scale(k, k, k); c.rotateY(-.6);
  v.malha(c, { cor: '#ffffff', pintado: true, contorno: .5, borda: '#ffe0c0', lustro: 1.6, relevo: .01, lado: THREE.DoubleSide, pinta: `cor = pow(cor, vec3(1.3, 1.5, 1.7)); if (vG.z > ${(.35 * k).toFixed(3)} && vG.y > ${(.12 * k).toFixed(3)} && length(vG.xz) < ${(1.75 * k).toFixed(3)}) discard;` }, { pai: G }); return { G, R: 1.46 * k };
}

/** Lente: um aro que abre no copo a vista de perto do que há nele. */
export function lente(v: Vivo, C: THREE.Vector3, R: number, de: THREE.Vector3, aro = '#c8a060') {
  v.malha(new THREE.SphereGeometry(R, 70, 50), { cor: '#8adcff', opaco: .09, contorno: 1.3, borda: '#ffffff', lustro: 2, relevo: 0 }, { em: [C.x, C.y, C.z], ordem: 12 }); v.malha(new THREE.TorusGeometry(R * 1.01, .045, 14, 140), { cor: aro, contorno: .6, borda: '#fff0c0', lustro: 1.5, relevo: .01 }, { em: [C.x, C.y, C.z] });
  const d = C.clone().sub(de).setZ(0).normalize(), n = v3(-d.y, d.x, 0); for (const s of [1, -1]) v.tubo([de.clone().addScaledVector(n, s * .06), de.clone().lerp(C, .5).addScaledVector(n, s * R * .55), C.clone().addScaledVector(n, s * R * .98)], .008, { cor: '#ffffff', luz: .6, opaco: .5, contorno: 0, relevo: 0 }, {}, 30, 6);
}

/** Manômetro de latão com escala de 0 a 2 atm. O ponteiro é uma peça do próprio arquivo e gira no eixo dele. */
export function manometro(v: Vivo, R: number, p: Peca) {
  const G = v.grupoVazio({ ...p, escala: R / .993 }), [vidroG, corpo] = malhasDoOrgao('manometro', 3.4473).sort((a, b) => a.g.attributes.position.count - b.g.attributes.position.count), EIXO = -.455, pino = (x: number, y: number) => x < -.38 && x > -.52 && y > -.05 && y < .09, ponteiro: Vale = (x, y, z) => z > .55 && z < .613 && Math.hypot(x, y) < .85 && !pino(x, y);
  const o: OpcoesDoTecido = { cor: '#ffffff', mapa: corpo.m.map, contorno: .35, borda: '#ffe8c0', lustro: .9, relevo: .01, luz: .06 };
  v.malha(fatia(corpo.g, (x, y, z, c) => !ponteiro(x, y, z, c)), o, { pai: G }); const A = v.grupoVazio({ em: [0, EIXO, 0], pai: G }); v.malha(fatia(corpo.g, ponteiro).translate(0, -EIXO, 0), { ...o, luz: .3 }, { pai: A }); v.malha(vidroG.g, { ...VIDRO, opaco: .04, contorno: .5 }, { pai: G, ordem: 13 });
  // No arquivo o ponteiro está a 32,3° do zero à esquerda; 1 atm fica no alto e cada atm vale 43°.
  return { G, marca: (atm: number) => { A.rotation.z = -(32.3 + (atm - 1) * 43) * Math.PI / 180; } };
}
