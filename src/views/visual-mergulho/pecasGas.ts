import * as THREE from 'three';
import { v3, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bola } from './pecasCelula';
import { letreiros } from './pecasMedida';
import { chama } from './pecasQuimica';
import { ACO } from './pecasForca';

/** Gás preso, êmbolo e o diagrama pressão × volume que o acompanha. */
const { sin, cos, PI, min, max } = Math;
type Trio = readonly [number, number, number];
export const QUENTE = '#ff7a4a', FRIO = '#5ab8ff', PRESSAO = '#ffd24a', VOLUME = '#8df0a0', TRABALHO = '#ffb35a', INTERNA = '#ff8fb8';
export const VIDRO_CILINDRO: OpcoesDoTecido = { cor: '#e8f6ff', opaco: .09, contorno: 1.4, borda: '#ffffff', lustro: 1.9, relevo: 0, lado: THREE.DoubleSide };
const vai = (x: number) => { const m = ((x % 2) + 2) % 2; return m > 1 ? 2 - m : m; };

/**
 * Cilindro de vidro em pé, com êmbolo de aço e gás dentro. `poe(t, h, T)` leva
 * o êmbolo à altura `h`; `T`, de 0 a 1, muda a cor e a pressa das moléculas. A
 * pressa é somada passo a passo: trocar a temperatura não faz o gás saltar.
 */
export function cilindro(v: Vivo, R: number, H: number, em: Trio, o: { n?: number; haste?: number; grao?: number } = {}) {
  const G = v.grupoVazio({ em: [...em] }), n = o.n ?? 46, r = o.grao ?? .052, frio = new THREE.Color(FRIO), quente = new THREE.Color(QUENTE), c = new THREE.Color();
  v.malha(new THREE.CylinderGeometry(R * 1.05, R * 1.05, H, 70, 1, true).translate(0, H / 2, 0), VIDRO_CILINDRO, { pai: G, ordem: 9 }); v.malha(new THREE.CylinderGeometry(R * 1.1, R * 1.14, .09, 70), ACO, { pai: G, em: [0, -.05, 0] }); v.malha(new THREE.TorusGeometry(R * 1.05, .018, 12, 70).rotateX(PI / 2), { ...ACO, contorno: .8 }, { pai: G, em: [0, H, 0] });
  const E = v.grupoVazio({ pai: G }); v.malha(new THREE.CylinderGeometry(R, R, .13, 70).translate(0, .065, 0), ACO, { pai: E }); v.malha(new THREE.CylinderGeometry(R * .09, R * .09, o.haste ?? H * .5, 24).translate(0, .13 + (o.haste ?? H * .5) / 2, 0), ACO, { pai: E });
  const M = v.muitas(bola(r, 16), { cor: '#ffffff', luz: .5, contorno: .7, borda: '#ffffff', lustro: .8, relevo: 0 }, n, (_, q, cor) => { q.position.set(0, 0, 0); cor.set('#ffffff'); }, { pai: G }), P = Array.from({ length: n }, () => [v.entre(0, 2), v.entre(0, 2), v.entre(0, 6.28), v.entre(.6, 1.35), v.entre(.6, 1.35), v.entre(-1, 1)]), q = new THREE.Object3D(); let andou = 0, antes = -1, h = H * .6;
  return { G, E, topo: () => v3(em[0], em[1] + h, em[2]), meio: () => v3(em[0], em[1] + h / 2, em[2] + R * .7), lado: (k = 1) => v3(em[0] + R * k, em[1] + h / 2, em[2] + R * .3),
    poe: (t: number, alto: number, T = .4) => {
      h = alto; const passo = antes < 0 ? t : max(0, min(.1, t - antes)); antes = t; andou += passo * (.35 + 1.5 * T); E.position.y = h; c.copy(frio).lerp(quente, min(1, max(0, T)));
      P.forEach(([a, b, w, k, l, g], i) => { const d = (vai(a + andou * k * .9 / R) * 2 - 1) * (R - r * 1.4), W = w + andou * g * .25; q.position.set(cos(W) * d, r + vai(b + andou * l * .9 / max(.2, h)) * max(0, h - 2 * r), sin(W) * d); q.updateMatrix(); M.setMatrixAt(i, q.matrix); M.setColorAt(i, c); }); M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true;
    } };
}

/** Diagrama p × V. Volume e pressão entram de 0 a 1; `area` pinta o que fica sob o caminho. */
export function diagrama(v: Vivo, em: Trio, w: number, h: number, nomes: readonly [string, string] = ['V', 'p']) {
  const [x0, y0, z] = em, p = (V: number, q: number, frente = 0) => v3(x0 + V * w, y0 + q * h, z + frente), L: OpcoesDoTecido = { cor: '#e8f2ff', luz: .7, contorno: 0, relevo: 0 };
  v.malha(new THREE.PlaneGeometry(w + .85, h + .75), { cor: '#0b1622', opaco: .6, relevo: 0, contorno: 0, lustro: 0 }, { em: [x0 + w / 2 + .02, y0 + h / 2 + .03, z - .07], ordem: 2 });
  const f = v.fibras(2, L, .013, 8); f.por(0, p(0, 0), p(1.04, 0), 0); f.por(1, p(0, 0), p(0, 1.04), 0); f.pronto(); v.muitas(new THREE.ConeGeometry(.04, .1, 16), L, 2, (i, o) => { o.position.copy(i ? p(0, 1.06) : p(1.06, 0)); if (!i) o.rotation.z = -PI / 2; }); letreiros(v, [[nomes[0], x0 + w + .26, y0 - .02, z + .02], [nomes[1], x0 - .02, y0 + h + .25, z + .02]], .24, '#ffffff', {}, 3);
  const bolinha = v.malha(bola(.075, 24), { cor: '#ffffff', luz: .9, contorno: .8, relevo: 0 }, { ordem: 13 });
  return { p,
    ponto: (V: number, q: number) => { bolinha.position.copy(p(V, q, .05)); return bolinha; },
    linha: (cam: (u: number) => readonly [number, number], cor: string, r = .022) => v.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 61 }, (_, i) => { const [a, b] = cam(i / 60); return p(a, b, .02); }), false, 'centripetal'), 120, r, 10), { cor, luz: .8, contorno: .2, relevo: 0 }),
    /** Área entre o caminho e o eixo, ou entre dois caminhos; devolve quem a revela de 0 a 1. */
    area: (cam: (u: number) => readonly [number, number], cor: string, base: (u: number) => number = () => 0) => {
      const n = 60, a = new Float32Array((n + 1) * 6), I: number[] = []; for (let i = 0; i <= n; i++) { const [V, q] = cam(i / n), b = p(V, base(i / n), -.02), c = p(V, q, -.02); a.set([b.x, b.y, b.z, c.x, c.y, c.z], i * 6); if (i < n) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setIndex(I); g.computeVertexNormals(); v.malha(g, { cor, opaco: .5, luz: .5, contorno: 0, relevo: 0, lado: THREE.DoubleSide }, { ordem: 3 }); return (u: number) => g.setDrawRange(0, Math.round(min(1, max(0, u)) * n) * 6);
    } };
}

/** Fogareiro sob o cilindro: pernas de aço e uma fileira de chamas. Devolve quem regula o fogo, de 0 a 1. */
export function fogareiro(v: Vivo, R: number, em: Trio, h = .42) {
  v.muitas(new THREE.CylinderGeometry(.03, .04, h, 14).translate(0, h / 2, 0), ACO, 3, (i, o) => { const a = i * PI * 2 / 3 + .5; o.position.set(em[0] + cos(a) * R, em[1], em[2] + sin(a) * R); });
  const F = [-.55, -.18, .2, .56].map((k, i) => chama(v, .085 + .02 * (i % 2), h * (.8 + .16 * (i % 2)), { em: [em[0] + k * R, em[1] + .01, em[2] + (i % 2 ? .12 : -.08)] }, '#ff8a2a')); return (k: number) => F.forEach(f => { f.visible = k > .03; f.scale.set(.6 + .4 * k, max(.01, k), .6 + .4 * k); });
}
/** Passagem suave de 0 a 1 entre dois instantes de um ciclo. */
export const liso = (u: number) => { const x = min(1, max(0, u)); return x * x * (3 - 2 * x); };
export const trecho = (u: number, a: number, b: number) => liso((u - a) / (b - a));

/** Rede de átomos presa às posições. `T(u)` dá a agitação de cada coluna, com `u` de 0 (esquerda) a 1. */
export function rede(v: Vivo, [nx, ny, nz]: Trio, r: number, em: Trio, cores: readonly [string, string] = [FRIO, QUENTE]) {
  const n = nx * ny * nz, frio = new THREE.Color(cores[0]), quente = new THREE.Color(cores[1]), c = new THREE.Color(), q = new THREE.Object3D(), M = v.muitas(bola(r, 22), { cor: '#ffffff', luz: .16, contorno: .7, borda: '#ffffff', lustro: .9, relevo: 0 }, n, (_, o, cor) => { o.position.set(0, 0, 0); cor.set('#ffffff'); }, { em: [...em] }), F = Array.from({ length: n }, () => [v.entre(0, 6), v.entre(0, 6), v.entre(0, 6)]);
  return (t: number, d: number, T: (u: number) => number) => { for (let i = 0; i < n; i++) { const x = i % nx, y = Math.floor(i / nx) % ny, z = Math.floor(i / nx / ny), k = min(1, max(0, T(nx > 1 ? x / (nx - 1) : 0))), a = d * (.03 + .16 * k), [f, g, h] = F[i]; q.position.set((x - (nx - 1) / 2) * d + a * sin(t * 11 + f), y * d + a * sin(t * 10 + g), (z - (nz - 1) / 2) * d + a * sin(t * 9 + h)); q.updateMatrix(); M.setMatrixAt(i, q.matrix); M.setColorAt(i, c.copy(frio).lerp(quente, k)); } M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; };
}

/** Moléculas soltas numa caixa apoiada em `em`; `poe(t, T, lado)` dá a pressa e, se pedido, os limites da caixa em x. */
export function soltas(v: Vivo, n: number, r: number, em: Trio, [w, h, p]: Trio) {
  const frio = new THREE.Color(FRIO), quente = new THREE.Color(QUENTE), c = new THREE.Color(), q = new THREE.Object3D(), M = v.muitas(bola(r, 16), { cor: '#ffffff', luz: .35, contorno: .7, borda: '#ffffff', lustro: .8, relevo: 0 }, n, (_, o, cor) => { o.position.set(0, 0, 0); cor.set('#ffffff'); }, { em: [...em] }), P = Array.from({ length: n }, () => [v.entre(0, 2), v.entre(0, 2), v.entre(0, 2), v.entre(.5, 1.3), v.entre(.5, 1.3), v.entre(.5, 1.3)]); let andou = 0, antes = -1;
  return (t: number, T: number, [a, b]: readonly [number, number] = [0, 1]) => { const passo = antes < 0 ? t : max(0, min(.1, t - antes)); antes = t; andou += passo * (.12 + .9 * T); c.copy(frio).lerp(quente, min(1, max(0, T))); P.forEach(([x, y, z, i, j, k], m) => { q.position.set((a + (b - a) * vai(x + andou * i / w) - .5) * (w - 2 * r), r + vai(y + andou * j / h) * (h - 2 * r), (vai(z + andou * k / p) - .5) * (p - 2 * r)); q.updateMatrix(); M.setMatrixAt(m, q.matrix); M.setColorAt(m, c); }); M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; };
}
