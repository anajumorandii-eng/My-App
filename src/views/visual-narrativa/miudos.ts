import * as THREE from 'three';
import type { Kit } from './cenario';

/** Peças vistas de perto: concha, folha e cogumelo são superfícies próprias, não esferas encostadas. */
function malha(nu: number, nv: number, fn: (u: number, v: number, p: THREE.Vector3) => void, vira = false): THREE.BufferGeometry {
  const pos = new Float32Array((nu + 1) * (nv + 1) * 3), idx: number[] = [], p = new THREE.Vector3();
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { fn(i / nu, j / nv, p); pos.set([p.x, p.y, p.z], (i * (nv + 1) + j) * 3); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; if (vira) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

const VOLTAS = 5.4, FECHA = .2;
/** Concha em espiral cônica: o tubo encolhe na mesma razão a cada volta, como no bicho. */
function concha(de: number, ate: number, nu: number, vira: boolean) {
  return malha(nu, 18, (u, v, p) => {
    const a = (de + (ate - de) * u) * VOLTAS * 6.2832, s = Math.exp(-FECHA * a / 2.2), b = v * 6.2832, r = .2 * s * (1 + .025 * Math.sin(a * 21)), c = .135 * s, o = a - 1.3;
    const rad = c + Math.cos(b) * r, eixo = 1.02 * (1 - s) + Math.sin(b) * r * 1.35;
    p.set(-eixo * .6, Math.cos(o) * rad, Math.sin(o) * rad);
  }, vira);
}
const FAIXAS = ['#6a3a1c', '#c79a5c', '#8a4f26', '#d8b478', '#7a431f', '#b98549'];
export function caramujo(k: Kit, x: number, z: number, e: number, rot: number) {
  return k.em([x, 0, z], () => {
    k.com('pele', () => {
      for (let i = 0; i < 60; i++) { const u = i / 59, r = Math.max(u > .5 ? .07 : 0, .03 + .085 * Math.sin(Math.min(1, u * 1.08 + .03) * Math.PI) ** .7); k.esfera('#6d5338', [-.62 + u * 1.2, r * .55 + Math.max(0, u - .74) * .36, Math.sin(u * 5) * .012], r, [1.25, .72, 1.12], 3); }
      for (const s of [-1, 1]) { k.viga('#8a6d4a', [.55, .15, s * .035], [.68, .32, s * .085], .016, 9, .008); k.esfera('#241a14', [.683, .325, s * .087], .015, [1, 1, 1], 2); k.viga('#8a6d4a', [.61, .12, s * .035], [.7, .08, s * .05], .011, 8, .006); }
      for (let i = 0; i < 70; i++) { const u = (i * .618) % 1, a = (i * 2.4) % 3.1; k.esfera('#93734c', [-.5 + u * 1, .075 + Math.sin(a) * .035, Math.cos(a) * .115], .009, [1.6, .7, 1], 1); }
    });
    const n = 210; k.com('vidro', () => { for (let i = 0; i < n; i++) k.por(concha(i / n, (i + 1.04) / n, 2, true), FAIXAS[(i * 5 + (i >> 2)) % FAIXAS.length], [.13, .27, 0], [0, 0, -.42]); });
  }, rot, e);
}

/** Folha vista de cima, com nervuras em relevo. Devolve a altura da lâmina, para pousar os insetos. */
export function folhaGrande(k: Kit, o: { de: number; ate: number; z: number; y: number; larga: number; arco: number; cor: string }) {
  const L = o.ate - o.de, meia = (u: number) => o.larga * Math.sin(Math.PI * Math.min(1, u * .96 + .02)) ** .62 * (1 - .32 * u), altura = (x: number, dz: number) => { const u = THREE.MathUtils.clamp((x - o.de) / L, 0, 1), w = Math.max(.05, meia(u)), q = Math.min(1, Math.abs(dz) / w); return o.y + Math.sin(u * Math.PI) * o.arco + q * q * -.16 + q * .09 + Math.sin(u * 40 - q * 5) * .012 * q; };
  for (const vira of [false, true]) k.com('folha', () => k.por(malha(90, 26, (u, v, p) => { const w = meia(u), dz = (v * 2 - 1) * w, x = o.de + L * u; p.set(x, altura(x, dz) - (vira ? .02 : 0), o.z + dz); }, !vira), o.cor, [0, 0, 0]));
  k.com('liso', () => {
    const v = (x: number, dz: number): [number, number, number] => [x, altura(x, dz) + .004, o.z + dz];
    for (let i = 0; i < 24; i++) k.viga('#a8c878', v(o.de + L * i / 24, 0), v(o.de + L * (i + 1) / 24, 0), .03 * (1 - i / 26) + .006, 7, .03 * (1 - (i + 1) / 26) + .006);
    for (let i = 1; i < 15; i++) for (const s of [-1, 1]) { const u = i / 16, w = meia(Math.min(1, u + .1)) * .93; for (let q = 0; q < 6; q++) { const a = q / 6, b = (q + 1) / 6; k.viga('#93b866', v(o.de + L * (u + a * .1), s * w * a), v(o.de + L * (u + b * .1), s * w * b), .012 * (1 - a) + .003, 5, .012 * (1 - b) + .003); } }
  });
  return altura;
}

/** Contorno das duas asas de um lado: a da frente pontuda, a de trás redonda. */
const ASA: readonly (readonly [number, number])[] = [[.012, 0], [.035, .03], [.062, .072], [.066, .092], [.05, .1], [.02, .088], [-.002, .06], [-.02, .074], [-.042, .07], [-.052, .05], [-.042, .024], [-.014, 0]];
/** Asa de borboleta. Era um bloquinho, e perto da câmera parecia peça solta no chão. */
export function asa(k: Pick<Kit, 'por'>, cor: string, lado: number) {
  const leque = (q: number, y: number, c: string) => { for (const vira of [false, true]) { const p: number[] = [0, y, .034 * lado]; for (const [x, z] of ASA) p.push(x * q, y, .034 * lado * (1 - q) + z * lado * q); const i: number[] = []; for (let j = 1; j < ASA.length; j++) if (vira) i.push(0, j, j + 1); else i.push(0, j + 1, j); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(i); g.computeVertexNormals(); k.por(g, c, [0, vira ? .0008 : 0, 0]); } };
  leque(1, 0, '#4a3222'); leque(.8, .0016, cor); leque(.8, -.0016, cor);
}
