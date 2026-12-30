import * as THREE from 'three';
import type { Vivo, Peca } from './vivo';
import { v3 } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { criatura } from './pecasGenetica';
import { caixa } from './pecasPlanta';
import { malhasDoOrgao } from './orgaos';
import { ELETRON, nuvem, sinal, VIDRO } from './pecasQuimica';
import { escritos } from './pecasMedida';
import { enche, fatia, fundoDe, noCilindro, raioDe, soltos, vidraria } from './pecasLaboratorio';

/** Eletroquímica: metais, fios com elétrons andando, ponte salina, lâmpada e multímetro que obedecem à cena. */
const { sin, PI } = Math;

export const METAL = {
  Zn: { cor: '#aab4c8', mancha: '#7c88a0', manchas: .5, relevo: .05, grao: 7, contorno: .5, borda: '#ffffff', lustro: 1.5 },
  Cu: { cor: '#d9763a', mancha: '#a84e22', manchas: .5, relevo: .04, grao: 7, contorno: .5, borda: '#ffe0c0', lustro: 1.5 },
  Ag: { cor: '#e4eaf4', mancha: '#b4bece', manchas: .4, relevo: .03, grao: 6, contorno: .6, borda: '#ffffff', lustro: 2 },
  Fe: { cor: '#7c828c', mancha: '#5a6068', manchas: .6, relevo: .08, grao: 8, contorno: .45, borda: '#e0e6f0', lustro: 1 },
  Al: { cor: '#d0d6de', mancha: '#aab2be', manchas: .4, relevo: .05, grao: 6, contorno: .55, borda: '#ffffff', lustro: 1.8 },
  Mg: { cor: '#c4ccc6', mancha: '#98a29c', manchas: .5, relevo: .07, grao: 7, contorno: .5, borda: '#ffffff', lustro: 1.2 },
  C: { cor: '#33363e', mancha: '#1c1e24', manchas: .6, relevo: .09, grao: 11, contorno: .4, borda: '#8a94a8', lustro: .6 },
  crosta: { cor: '#ff8a48', mancha: '#b04a20', manchas: .7, luz: .22, relevo: .5, grao: 10, contorno: .5, borda: '#ffd0a0', lustro: .9 },
} as const satisfies Record<string, OpcoesDoTecido>;
export type Metal = keyof typeof METAL;
/** Lâmina de metal, com o pé na origem. */
export const lamina = (v: Vivo, m: Metal, L: number, H: number, p: Peca, o: Partial<OpcoesDoTecido> = {}) => { const g = caixa(L, H, .09, .16, 30); g.translate(0, H / 2, 0); return v.malha(g, { ...METAL[m], ...o }, p); };

/** Fio encapado com elétrons correndo por ele. `anda(t)` leva os elétrons do primeiro ponto ao último; negativo volta. */
export function fio(v: Vivo, pontos: readonly THREE.Vector3[], n: number, p: Peca = {}, cor = '#d8443a', r = .045) {
  const c = new THREE.CatmullRomCurve3([...pontos], false, 'centripetal'), G = v.grupoVazio(p); v.malha(new THREE.TubeGeometry(c, 160, r, 14, false), { cor, opaco: .42, contorno: .9, borda: '#ffffff', lustro: 1.3, relevo: 0 }, { pai: G, ordem: 6 });
  const m = v.muitas(bola(r * 1.45, 14), ELETRON, n, () => {}, { pai: G, ordem: 7 }), x = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return { c, G, anda: (t: number, vis = 1) => { for (let i = 0; i < n; i++) { const u = (((i / n + t) % 1) + 1) % 1; c.getPointAt(u, x.position); x.scale.setScalar(Math.max(.001, vis * Math.min(1, u * 14, (1 - u) * 14))); x.updateMatrix(); m.setMatrixAt(i, x.matrix); } m.instanceMatrix.needsUpdate = true; } };
}

/** Lâmpada de filamento em pé sobre a rosca. `acende(0..1)` acende só o filamento e o ar em volta dele. */
export function lampada(v: Vivo, H: number, p: Peca) {
  const G = v.grupoVazio(p), luz = { value: 0 }, D = 11.35 * H / 8.92, u = H / 8.92;
  for (const { g, m } of malhasDoOrgao('lampada', D)) {
    g.translate(0, H / 2, 0); const n = m.name;
    if (n === 'glass') v.malha(g, { ...VIDRO, opaco: .05, contorno: 1.2, borda: '#fff6e0' }, { pai: G, ordem: 14 });
    else if (n === 'glass-thicker') v.malha(g, { ...VIDRO, opaco: .1, contorno: .8 }, { pai: G, ordem: 12 });
    else if (n === 'glow') v.malha(g, { cor: '#8a7a68', contorno: .3, relevo: 0, uniforms: { brasa: luz }, cabeca: 'uniform float brasa;', pinta: 'cor = mix(cor, vec3(1., .78, .36), brasa) * (1. + 2.2 * brasa); aceso += brasa * 1.6;' }, { pai: G, ordem: 8 });
    else v.malha(g, { cor: n === 'gold' ? '#d2a650' : n === 'black' ? '#22242a' : '#c8ced8', contorno: .5, borda: '#fff0c8', lustro: 1.6, relevo: .01 }, { pai: G });
  }
  const h = nuvem(v, 3.6 * u, '#ffc860', { em: [0, 6.5 * u, 0], pai: G, ordem: 9 }, .9, { luz: .5, pinta: 'alfa *= pow(nv, 2.2);' });
  return { G, base: .35 * u, acende: (f: number) => { luz.value = f; h.scale.setScalar(Math.max(.001, f * (.8 + .25 * f))); } };
}

/** Multímetro em pé, de frente. O visor do arquivo vem com um número impresso; aqui ele mostra o da cena. */
export function multimetro(v: Vivo, H: number, leitura: string, p: Peca) {
  const G = v.grupoVazio(p), u = H / 16.49; G.add(criatura(v, 'multimetro', 18.537 * u, { gira: [PI / 2, 0, 0] }, { contorno: .4, borda: '#ffffff', lustro: .8, relevo: .01 }));
  // O centro do arquivo é (0, −0,745, −0,075); o visor vai de z −6,24 a −4,01.
  const y = (5.125 - .075) * u, z = 1.66 * u; v.malha(caixa(5.75 * u, 2.4 * u, .1 * u, .14, 20), { cor: '#a8c8a0', mancha: '#90b48a', manchas: .3, luz: .35, contorno: .2, relevo: 0, lustro: .8 }, { em: [0, y, z], pai: G });
  const e = escritos(v, [leitura], 1.9 * u, '#12241a', { pai: G }, 2.8); e(0, v3(0, y - .05 * u, z + .16 * u)); return { G, bornes: [v3(-1.6 * u, -6.7 * u, 1.75 * u), v3(1.6 * u, -6.7 * u, 1.75 * u)] };
}

/** Tubo em U de cabeça para baixo, com gel e íons indo cada um para um lado. */
export function ponteSalina(v: Vivo, a: THREE.Vector3, b: THREE.Vector3, sobe: number, r: number) {
  const m = (a.x + b.x) / 2, L = Math.abs(b.x - a.x) / 2, pts: THREE.Vector3[] = []; for (let i = 0; i <= 8; i++) pts.push(v3(a.x, a.y + sobe * i / 8, a.z)); for (let i = 1; i < 16; i++) { const w = PI * i / 16; pts.push(v3(m - L * Math.sign(b.x - a.x) * Math.cos(w), a.y + sobe + L * .62 * sin(w), a.z)); } for (let i = 8; i >= 0; i--) pts.push(v3(b.x, b.y + sobe * i / 8, b.z));
  const c = new THREE.CatmullRomCurve3(pts), g = (q: number) => new THREE.TubeGeometry(c, 140, q, 26, false); v.malha(g(r), { ...VIDRO, opaco: .06 }, { ordem: 13 }); v.malha(g(r * .82), { cor: '#e8d8a0', opaco: .26, contorno: .5, borda: '#fff8d8', relevo: .04, lustro: 1 }, { ordem: 6 });
  const n = 9, faz = (cor: string, t: number) => { const k = v.muitas(bola(r * t, 16), { cor, luz: .25, contorno: .8, borda: '#ffffff', relevo: 0 }, n, () => {}, { ordem: 7 }); k.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return k; }, K = faz('#c08aff', .36), N = faz('#6af08a', .42), x = new THREE.Object3D(), f = Array.from({ length: n * 2 }, () => v.naEsfera(r * .38));
  /** Positivos (lilás) vão para `b`, negativos (verdes) para `a`. */
  return (t: number) => { [K, N].forEach((M, j) => { for (let i = 0; i < n; i++) { let u = ((i + .5 * j) / n + t * .045) % 1; if (j) u = 1 - u; c.getPointAt(u, x.position); x.position.add(f[i + j * n]); x.scale.setScalar(Math.max(.001, Math.min(1, u * 16, (1 - u) * 16))); x.updateMatrix(); M.setMatrixAt(i, x.matrix); } M.instanceMatrix.needsUpdate = true; }); };
}

export const SULFATO_CU: OpcoesDoTecido = { cor: '#2a8af4', opaco: .3, contorno: .9, borda: '#a8dcff', lustro: 1.4, relevo: 0 };
export const SULFATO_ZN: OpcoesDoTecido = { cor: '#bcdcf0', opaco: .24, contorno: .9, borda: '#f4fcff', lustro: 1.4, relevo: 0 };
export const ION = { Cu: { cor: '#4ab4ff', luz: .3, contorno: .8, borda: '#ffffff', relevo: 0 }, Zn: { cor: '#dfe8ff', luz: .25, contorno: .8, borda: '#ffffff', relevo: 0 }, SO4: { cor: '#ffd23a', luz: .15, contorno: .8, borda: '#fff4c0', relevo: 0 } } as const satisfies Record<string, OpcoesDoTecido>;

/**
 * Pilha de Daniell: zinco no copo da esquerda, cobre no da direita, ponte salina no meio.
 * `topo` são as pontas das lâminas, de onde sai o fio.
 */
export function daniell(v: Vivo, Y: number, X: readonly [number, number], H = 1.75) {
  const N = H * .66, R = raioDe('bequer', H, N), f = fundoDe('bequer', H), dx = R * .42, passos: ((t: number) => void)[] = [];
  X.forEach((x, i) => { vidraria(v, 'bequer', H, { em: [x, Y, 0] }); enche(v, 'bequer', H, N, i ? SULFATO_CU : SULFATO_ZN, { em: [x, Y, 0] }); const s = soltos(v, bola(.05, 14), i ? ION.Cu : ION.Zn, 16, () => noCilindro(v, R * .82, f + .1, N - .08), 1, { em: [x, Y, 0], ordem: 7 }, .06), q = soltos(v, bola(.056, 14), ION.SO4, 14, () => noCilindro(v, R * .82, f + .1, N - .08), 1, { em: [x, Y, 0], ordem: 7 }, .06); passos.push(t => { s.passo(t); q.passo(t); }); });
  const LH = H * 1.08, z = lamina(v, 'Zn', H * .27, LH, { em: [X[0] - dx, Y + f + .06, 0], gira: [0, .35, 0] }), c = lamina(v, 'Cu', H * .27, LH, { em: [X[1] + dx, Y + f + .06, 0], gira: [0, -.35, 0] });
  // Zinco roído e cobre com crosta nova, só na parte molhada.
  v.malha(caixa(H * .31, N * .82, .15, .4, 26).translate(0, N * .44, 0), { ...METAL.crosta }, { em: [X[1] + dx, Y + f + .02, 0], gira: [0, -.35, 0] }); v.malha(caixa(H * .28, N * .82, .11, .4, 26).translate(0, N * .44, 0), { ...METAL.Zn, cor: '#7a869c', mancha: '#4e586c', manchas: .9, relevo: .6, grao: 9 }, { em: [X[0] - dx, Y + f + .02, 0], gira: [0, .35, 0] });
  const s = ponteSalina(v, v3(X[0] + dx * .9, Y + f + .32, .02), v3(X[1] - dx * .9, Y + f + .32, .02), H * .82, H * .062); passos.push(s);
  return { zn: z, cu: c, N, R, topo: [v3(X[0] - dx, Y + f + LH + .02, 0), v3(X[1] + dx, Y + f + LH + .02, 0)] as const, passo: (t: number) => passos.forEach(p => p(t)) };
}

/** Pilha palito em pé, com o rótulo e o polo positivo para cima. */
export const pilhaPalito = (v: Vivo, H: number, p: Peca, o: Partial<OpcoesDoTecido> = {}) => { const g = v.grupoVazio(p); g.add(criatura(v, 'pilha', H * PILHA.diag, {}, { contorno: .5, borda: '#ffffff', lustro: 1.4, relevo: .01, ...o })); return g; };
/** Diagonal do arquivo em relação à altura. */
export const PILHA = { diag: 1.069 };

/** Sinal de polo num disco escuro, para ler sobre qualquer fundo. */
export function polo(v: Vivo, mais: boolean, r: number, p: Peca) { const G = v.grupoVazio(p); v.malha(new THREE.CylinderGeometry(r, r, r * .16, 50).rotateX(PI / 2), { cor: mais ? '#c8342a' : '#1f4a9a', contorno: .6, borda: '#ffffff', lustro: 1, relevo: 0 }, { pai: G }); sinal(v, mais, r * .78, '#ffffff', { em: [0, 0, r * .16], pai: G }); return G; }

/** Fonte de corrente contínua, com o polo negativo à esquerda. `borne` são os dois encaixes, de onde saem os fios. */
export function fonte(v: Vivo, L: number, em: readonly [number, number, number]) {
  const G = v.grupoVazio({ em: [...em] }), h = L * .62; v.malha(caixa(L, h, L * .5, .14, 50), { cor: '#e8ecf2', contorno: .5, borda: '#ffffff', lustro: 1.2, relevo: .02 }, { pai: G }); v.malha(caixa(L * .42, h * .3, .04, .14, 14), { cor: '#143a30', luz: .3, contorno: .2, lustro: 1.4, relevo: 0 }, { em: [0, h * .22, L * .25], pai: G });
  polo(v, false, L * .11, { em: [-L * .3, -h * .16, L * .26], pai: G }); polo(v, true, L * .11, { em: [L * .3, -h * .16, L * .26], pai: G }); return { G, borne: [v3(em[0] - L * .3, em[1] - h * .42, em[2] + L * .26), v3(em[0] + L * .3, em[1] - h * .42, em[2] + L * .26)] as const };
}
/** Bolhas que nascem no eletrodo e sobem até a superfície. */
export function bolhas(v: Vivo, n: number, cor: string, onde: () => THREE.Vector3, ate: number, p: Peca, r = .05) {
  const s = soltos(v, bola(1, 14), { cor, opaco: .4, contorno: 1.4, borda: '#ffffff', lustro: 1.8, relevo: 0 }, n, onde, i => r * (.6 + .3 * (i % 4)), { ordem: 8, ...p }, .015), q = Array.from({ length: n }, () => v.sorte()); return (t: number) => s.passo(t, (i, e) => { const u = (q[i] + t * .14) % 1; e.y += (ate - e.y) * u; return Math.min(1, u * 6, (1 - u) * 14); });
}

/** Lingote de metal, com a cor de cada um. */
export const lingote = (v: Vivo, m: Metal, D: number, p: Peca, o: Partial<OpcoesDoTecido> = {}) => { const G = v.grupoVazio(p); G.add(criatura(v, 'lingote', D, {}, { ...METAL[m], relevo: .02, ...o, pintado: false })); return G; };
/** Um dos dois pregos do arquivo: o de aço limpo ou o enferrujado, deitado ao longo de x e centrado. */
export function prego(v: Vivo, L: number, ferrugem: boolean, p: Peca, o: Partial<OpcoesDoTecido> = {}) {
  const q = malhasDoOrgao('pregos', 10).find(x => (x.m.name === 'NailRust') === ferrugem)!, g = q.g; g.computeBoundingBox(); const b = g.boundingBox!, c = b.getCenter(v3()); g.translate(-c.x, -c.y, -c.z);
  // O eixo do prego sai da própria malha: o par de pontos mais distantes.
  const P = g.attributes.position, a = v3(), e = v3(), d = v3(); let m = 0; for (let i = 0; i < P.count; i += 2) { a.fromBufferAttribute(P, i); if (a.lengthSq() > m) { m = a.lengthSq(); e.copy(a); } } m = 0; for (let i = 0; i < P.count; i += 2) { a.fromBufferAttribute(P, i); if (a.distanceToSquared(e) > m) { m = a.distanceToSquared(e); d.copy(a); } }
  const w = e.clone().sub(d), k = L / w.length(); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(w.normalize(), v3(-1, 0, 0))); g.scale(k, k, k); g.computeBoundingBox(); const h = g.boundingBox!.getCenter(v3()); g.translate(-h.x, -h.y, -h.z);
  return v.malha(g, { cor: '#ffffff', mapa: q.m.map, mapaRelevo: q.m.normalMap, contorno: .45, borda: '#fff0e0', lustro: ferrugem ? .4 : 1.5, relevo: ferrugem ? .12 : .02, grao: 9, ...o }, p);
}
/** O saleiro da frente, sem o par dele. */
export function saleiro(v: Vivo, H: number, p: Peca) {
  const G = v.grupoVazio(p), bs = malhasDoOrgao('saleiro', 229.4).map(q => ({ ...q, g: fatia(q.g, (_x, _y, z) => z > -1.5) })).filter(q => q.g.attributes.position.count > 0), k = H / 137.55;
  bs.forEach(({ g, m }) => { g.translate(0, 68.8, -41.5); g.scale(k, k, k); const topo = m.name.startsWith('02'), dentro = m.name.startsWith('03'); v.malha(g, topo ? { cor: '#d8dee8', contorno: .6, borda: '#ffffff', lustro: 1.9, relevo: .01 } : dentro ? { cor: '#ffffff', mancha: '#dfe6f2', manchas: .5, relevo: .35, grao: 16, contorno: .3, lustro: .6 } : { ...VIDRO, opaco: .1 }, { pai: G, ordem: topo || dentro ? 0 : 14 }); }); return G;
}
