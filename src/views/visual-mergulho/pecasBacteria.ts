import * as THREE from 'three';
import { v3, type Peca, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { bolinhas } from './pecasMembrana';
import { feixeDeTubos } from './pecasFungos';
import { cilios } from './pecasMicrobios';

const { sin, cos, PI, round } = Math;
export const DNA: OpcoesDoTecido = { cor: '#5ab4ff', mancha: '#2a6ae0', manchas: .4, contorno: .9, borda: '#ffffff', relevo: .1, lustro: .8, luz: .25 };
export const PLASMIDEO: OpcoesDoTecido = { ...DNA, cor: '#ffb52e', mancha: '#ff7a1a', luz: .4 };
/** Anel de DNA amassado, sempre o mesmo desenho para a mesma `volta`. */
export function anelDeDna(rx: number, ry: number, rz: number, fio: number, voltas = 5, passos = 420) { const p = Array.from({ length: 90 }, (_, i) => { const a = i / 90 * PI * 2, q = .62 + .38 * sin(a * voltas); return v3(cos(a) * rx * q + rx * .16 * sin(a * 11), sin(a) * ry * q + ry * .22 * cos(a * 9), rz * sin(a * (voltas + 2))); }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, true), passos, fio, 7, true); }
export const anelzinho = (r: number, fio = .16) => { const g = new THREE.TorusGeometry(r, r * fio, 12, 60), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getY(i), P.getX(i)), k = 1 + .1 * sin(a * 5); P.setXY(i, P.getX(i) * k, P.getY(i) * k); } g.computeVertexNormals(); return g; };
export type Bacteria = { cor: string; mancha?: string; plasmideos?: number; flagelos?: number; fimbrias?: number; fechada?: boolean; externa?: boolean };
/** Bactéria em bastonete, aberta na frente: parede, membrana, nucleoide, plasmídeos e ribossomos. */
export function bacteria(v: Vivo, L: number, r: number, o: Bacteria, p: Peca) {
  const G = v.grupoVazio(p), casco = (k: number) => { const g = new THREE.CapsuleGeometry(r * k, L - 2 * r, 30, 80, 60); g.rotateZ(PI / 2); return g; };
  const janela = (a: number, b: number) => o.fechada ? '' : `float j = pow(abs(vG.x) / ${(L * .5 * a).toFixed(3)}, 3.) + pow(abs(vG.y + ${(r * .06).toFixed(3)}) / ${(r * b).toFixed(3)}, 3.) + .22 * (texture(ruido, vG * .5).r - .5); if (vG.z > 0. && j < 1.) discard; if (vG.z > 0.) cor = mix(vec3(1., .97, .88), cor, smoothstep(1., 1.16, j));`;
  const C = { mancha: o.mancha ?? o.cor, manchas: .5, relevo: .25, grao: 4, contorno: .6, borda: '#fff8e0', lustro: .6, opaco: .99, denso: true, lado: THREE.DoubleSide } as const;
  v.malha(casco(1), { ...C, cor: o.cor, pinta: janela(.86, .86) }, { pai: G }); if (o.fechada) return G; v.malha(casco(.92), { ...C, cor: '#ffd9a0', mancha: '#e8a860', pinta: janela(.8, .76) }, { pai: G }); v.malha(casco(.86), { cor: '#fff0c8', opaco: .1, contorno: .8, borda: '#fff8e0', relevo: .02, lustro: .6 }, { pai: G, ordem: 8 });
  v.malha(anelDeDna(L * .27, r * .5, r * .28, r * .042), DNA, { pai: G, em: [-L * .03, 0, r * .05] }); const n = o.plasmideos ?? 2; if (n) v.muitas(anelzinho(r * .25, .2), PLASMIDEO, n, (i, q) => { q.position.set(L * (i % 2 ? -.33 : .31) + r * .1 * i, r * (i % 2 ? -.3 : .32) * (i > 1 ? -1 : 1), r * .5); q.rotation.set(.5, i, i); }, { pai: G });
  v.muitas(bolinhas([[0, 0, 0, .055 * r], [.055 * r, .03 * r, 0, .042 * r]]), { cor: '#ff8a5a', mancha: '#d8502a', manchas: .5, contorno: .8, borda: '#ffe8d0', relevo: .1, luz: .1 }, 230, (i, q) => { const a = v.sorte() * PI * 2, k = r * .8 * Math.sqrt(v.sorte()); q.position.set((v.sorte() - .5) * (L - r * .9), cos(a) * k, sin(a) * k * .8 - r * .1); q.rotation.set(i, i * 2, 0); }, { pai: G });
  if (o.fimbrias) cilios(v, o.fimbrias, r * .5, i => { const a = i * 2.39996, x = ((i + .5) / o.fimbrias! - .5) * (L - r); return [v3(x, cos(a) * r, sin(a) * r), v3(0, cos(a), sin(a))]; }, {}, { pai: G });
  if (o.flagelos) rabos(v, L, r, o.flagelos, G); return G;
}
/** Flagelos: hélices rígidas que giram na base, saindo do polo esquerdo. */
export function rabos(v: Vivo, L: number, r: number, n: number, pai: THREE.Object3D) {
  return feixeDeTubos(v, Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * .55; return Array.from({ length: 46 }, (_, k) => { const u = k / 45, h = r * .2 * Math.min(1, u * 5); return v3(-L * .47 - u * L * .85, d * r * (.7 + 1.2 * u) + h * cos(u * 24 + i), h * sin(u * 24 + i) - r * .1); }); }), () => r * .035, { cor: '#ffe6b0', contorno: .8, borda: '#ffffff', lustro: .5, relevo: 0, forma: `vec3 forma(vec3 p) { float k = smoothstep(${(-L * .47).toFixed(3)}, ${(-L * .8).toFixed(3)}, p.x); p.y += ${(r * .16).toFixed(3)} * k * sin(tempo * 6. + p.x * 2.); p.z += ${(r * .16).toFixed(3)} * k * cos(tempo * 6. + p.x * 2.); return p; }` }, { pai }, 150, 8);
}
/** Bacteriófago: cabeça de vinte faces com DNA, cauda em mola e seis pernas. A ponta fica em y = 0. */
export function fago(v: Vivo, h: number, p: Peca) {
  const G = v.grupoVazio(p), ico = new THREE.IcosahedronGeometry(h * .27, 0); ico.scale(1, 1.22, 1); v.malha(ico, { cor: '#c88af8', mancha: '#8a4ad8', manchas: .4, contorno: .7, borda: '#ffffff', lustro: .9, relevo: .15, grao: 6, opaco: .8, denso: true }, { pai: G, em: [0, h * .86, 0] });
  v.muitas(new THREE.TorusGeometry(h * .06, h * .024, 10, 26), { cor: '#8ad8f0', mancha: '#4a9ad0', manchas: .4, contorno: .8, borda: '#fff', lustro: .7, relevo: .05 }, 11, (i, q) => { q.position.y = h * (.13 + i * .043); q.rotation.x = PI / 2; }, { pai: G }); v.malha(new THREE.CylinderGeometry(h * .1, h * .12, h * .035, 6), { cor: '#f0a0d0', contorno: .8, lustro: .7 }, { pai: G, em: [0, h * .1, 0] });
  feixeDeTubos(v, Array.from({ length: 6 }, (_, i) => { const a = i * PI / 3, x = cos(a), z = sin(a); return [v3(x * h * .09, h * .1, z * h * .09), v3(x * h * .24, h * .34, z * h * .24), v3(x * h * .27, h * .33, z * h * .27), v3(x * h * .42, 0, z * h * .42)]; }), () => h * .014, { cor: '#f0c8ff', contorno: .8, borda: '#fff', lustro: .6 }, { pai: G }, 40, 7); return G;
}
/** Envoltório em fatia: membrana, camadas de peptideoglicano e, se houver, a membrana externa. Devolve as alturas. */
export function envoltorio(v: Vivo, W: number, Z: number, camadas: number, externa: boolean, rede: string, p: Peca) {
  const G = v.grupoVazio(p), nx = round(W / .17), nz = round(Z / .17), mem = (y: number, cor: string, mancha: string) => { v.muitas(bola(.092, 6), { cor, mancha, manchas: .3, contorno: .8, borda: '#ffffff', lustro: .7, relevo: .05 }, nx * nz * 2, (i, o, c) => { const k = i >> 1, x = (k % nx + .5) / nx - .5, z = (Math.floor(k / nx) + .5) / nz - .5; o.position.set(x * W, y + (i % 2 ? .24 : -.24) + .03 * sin(x * 9 + z * 7), z * Z); c.setScalar(v.entre(.88, 1.08)); }, { pai: G }); v.muitas(new THREE.CylinderGeometry(.018, .018, .22, 6), { cor: '#ffe8b8', contorno: .5, relevo: 0 }, nx * nz * 4, (i, o) => { const k = i >> 2, x = (k % nx + .5) / nx - .5, z = (Math.floor(k / nx) + .5) / nz - .5; o.position.set(x * W + (i % 2 ? .035 : -.035), y + (i & 2 ? .12 : -.12), z * Z); }, { pai: G }); };
  mem(0, '#f0a868', '#d87a3a'); const passo = .2, y0 = .5, fio = round(W / .15), fz = round(Z / .3), elo = bola(.078, 5); v.muitas(elo, { cor: rede, mancha: '#ffffff', manchas: .12, contorno: .7, borda: '#ffffff', lustro: .6, relevo: .1 }, fio * fz * camadas, (i, o, c) => { const k = Math.floor(i / (fio * fz)), j = i % (fio * fz), a = j % fio, b = Math.floor(j / fio), x = ((a + .5) / fio - .5) * W, z = ((b + .5) / fz - .5) * Z; if (k % 2) o.position.set(z * W / Z, y0 + k * passo, x * Z / W); else o.position.set(x, y0 + k * passo, z); o.position.y += .03 * sin(a * 1.3 + b); c.setScalar(a % 2 ? .78 : 1.1); }, { pai: G });
  v.muitas(new THREE.CylinderGeometry(.03, .03, 1, 6), { cor: '#ffe08a', contorno: .6, relevo: 0 }, camadas * 60, (i, o) => { const k = i % camadas, q = Math.floor(i / camadas); o.position.set((v.sorte() - .5) * W * .96, y0 + (camadas === 1 ? 0 : (k % (camadas - 1) + .5) * passo), (v.sorte() - .5) * Z * .96); if (camadas === 1) o.rotation.set(PI / 2, 0, q); o.scale.y = camadas === 1 ? .28 : passo; }, { pai: G }); const topo = y0 + (camadas - 1) * passo; if (externa) mem(topo + .62, '#f07aa8', '#c8407a');
  v.muitas(v.proteina(.26, 12, 3), { cor: '#6ac8b0', mancha: '#2a8a80', manchas: .4, contorno: .9, borda: '#e8fff8', relevo: .3, lustro: .5 }, externa ? 7 : 4, (i, o) => { o.position.set(((i * .618) % 1 - .5) * W * .85, i % 2 && externa ? topo + .62 : 0, ((i * .377) % 1 - .3) * Z * .8); o.scale.set(.85, 1.35, .85); }, { pai: G }); return { G, topo, externa: topo + .62 };
}
