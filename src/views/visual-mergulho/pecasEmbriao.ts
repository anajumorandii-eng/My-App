import * as THREE from 'three';
import { mistura, suave, v3, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { apontar, discoBiconcavo, espalhar, HEMACIA } from './pecasSangue';
import { nuvem } from './pecasMembrana';
import { malhasDoOrgao } from './orgaos';

/** As cores que os livros usam para os três folhetos: ectoderme, mesoderme e endoderme. */
export const FOLHETO = { ecto: '#3f8cf0', meso: '#ec4a48', endo: '#ffc43a' } as const;
const EPITELIO = { cor: '#ffffff', relevo: .1, grao: 1.4, contorno: .9, borda: '#ffffff', lustro: .6 };

/** Bola de células cortada ao meio, com a abertura para +x. `mover(s, meso)`: s empurra o polo para dentro; meso põe o terceiro folheto entre os dois. */
export function gastrula(v: Vivo, R: number, p: Peca) {
  // Uma fileira certinha na beira do corte: é ela que deixa contar as camadas.
  const BEIRA = 78, D = [...Array.from({ length: BEIRA }, (_, i) => { const a = (i + .5) / BEIRA * Math.PI * 2; return v3(Math.cos(a), Math.sin(a), 0); }), ...espalhar(1500).filter(d => d.z < -.055)], N = D.length, COS = .5, g0 = v.grupoVazio(p), brilho = { value: v3(0, 0, 0) };
  const pinta = 'vec3 q = vCor / max(max(vCor.r, vCor.g), max(vCor.b, .01)); aceso += dot(vec3(step(.9, q.b), step(.9, q.r) * step(q.g, .3), step(.9, q.r) * step(.3, q.g)), brilho) * .5;';
  // A posição de uma célula depois da dobra: `a` corre no eixo e `r` se afasta dele.
  const dobra = (cos: number, s: number): [number, number] => { const sen = Math.sqrt(Math.max(0, 1 - cos * cos)), dentro = cos > COS, a = dentro ? COS + .12 - (cos - COS) * 2.25 : cos, r = dentro ? sen * .66 : sen; const labio = 1 - .42 * s * Math.exp(-(((mistura(cos, a, s)) - .72) ** 2) / .06); return [mistura(cos, a, s), mistura(sen, r, s) * labio]; };
  const cel = v.muitas(bola(1, 6), { ...EPITELIO, uniforms: { brilho }, cabeca: 'uniform vec3 brilho;', pinta }, N, (i, _o, cor) => { cor.set(D[i].x > COS ? FOLHETO.endo : FOLHETO.ecto).multiplyScalar(i < BEIRA ? 1.1 : .42); }, { pai: g0 });
  const M = 260, md = Array.from({ length: M }, () => ({ d: v.entre(.16, .95), f: 0, j: v.entre(-.3, .3) })).map((x, i) => i < 34 ? { d: .16 + (i >> 1) / 17 * .8, f: i & 1 ? Math.PI : 2 * Math.PI, j: 0 } : { ...x, f: v.entre(1.06, 1.94) * Math.PI }), meio = v.muitas(bola(1, 6), { ...EPITELIO, uniforms: { brilho }, cabeca: 'uniform vec3 brilho;', pinta }, M, (i, _o, cor) => { cor.set(FOLHETO.meso).multiplyScalar(i < 34 ? 1.1 : .42); }, { pai: g0 });
  cel.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const o = new THREE.Object3D(), rumo = v3(), tam = R * .049;
  const poe = (m: THREE.InstancedMesh, i: number, k: number) => { o.scale.set(tam * k, tam * k * 1.45, tam * k); o.updateMatrix(); m.setMatrixAt(i, o.matrix); };
  const mover = (s: number, meso: number, t: number) => {
    for (let i = 0; i < N; i++) { const d = D[i], [a, r] = dobra(d.x, s), sen = Math.hypot(d.y, d.z) || 1e-6; const treme = 1 + .008 * Math.sin(t * 1.3 + i); o.position.set(a, d.y / sen * r, d.z / sen * r).multiplyScalar(R * treme); const e = .01, [a2, r2] = dobra(Math.min(.9999, d.x + e), s); rumo.set(-(r2 - r), d.y / sen * (a2 - a), d.z / sen * (a2 - a)); if (rumo.lengthSq() < 1e-10) rumo.copy(d); apontar(o, rumo.normalize()); poe(cel, i, 1); }
    const c0 = Math.acos(COS); for (let i = 0; i < M; i++) { const x = md[i], [a1, r1] = dobra(Math.cos(c0 + x.d * 1.15), 1), [a2, r2] = dobra(Math.cos(Math.max(.02, c0 - x.d * .9)), 1), w = .5 + x.j * .5, a = mistura(a1, a2, w), r = mistura(r1, r2, w); o.position.set(a, Math.cos(x.f) * r, Math.sin(x.f) * r).multiplyScalar(R); apontar(o, rumo.set(.1, Math.cos(x.f), Math.sin(x.f)).normalize()); poe(meio, i, Math.max(1e-4, .82 * suave(meso * 2 - x.d))); }
    cel.instanceMatrix.needsUpdate = true; meio.instanceMatrix.needsUpdate = true;
  };
  return Object.assign(g0, { mover, brilho, R });
}

/** Embrião humano de quatro semanas, de perfil e com a barriga para +x. */
export function embriaoHumano(v: Vivo, diagonal: number, p: Peca) {
  const g0 = v.grupoVazio(p); for (const { g } of malhasDoOrgao('embriao', diagonal)) { g.rotateY(Math.PI / 2); v.malha(g, { cor: '#eaa08e', mancha: '#d06a68', manchas: .5, relevo: .05, grao: 1.6, contorno: .9, borda: '#ffe2d4', lustro: .8, luz: .06 }, { pai: g0 }); } return g0;
}

/** Vilosidade da placenta: dedos com capilares do feto, mergulhados no sangue da mãe. */
export function vilosidade(v: Vivo, p: Peca) {
  const g0 = v.grupoVazio(p), dedos: [THREE.Vector3, THREE.Vector3][] = [[v3(0, -1.6, 0), v3(-3.1, 1.9, .5)], [v3(.1, -1.2, 0), v3(-1.1, 3.3, -.4)], [v3(.2, -1.2, 0), v3(1.3, 3, .5)], [v3(.3, -1.6, 0), v3(3.4, 1.7, -.2)], [v3(.1, -2.2, .2), v3(-2.9, -.7, 1.1)], [v3(.2, -2.2, .2), v3(3.2, -.9, 1)]];
  const pele = { cor: '#f2a4a8', mancha: '#d86c80', manchas: .4, relevo: .14, grao: 1.6, opaco: .3, contorno: 1.15, borda: '#fff0ec', lustro: .8, afina: 1.5 }, meios: THREE.Vector3[] = [], voltas: THREE.CatmullRomCurve3[] = [];
  const tronco = [v3(.4, -8, -.2), v3(.1, -5, 0), v3(.1, -2.2, 0), v3(.1, -.6, 0)]; v.tubo(tronco, 1.05, { ...pele, lado: THREE.DoubleSide }, { pai: g0 }, 60, 40);
  for (const [a, b] of dedos) {
    const m = a.clone().lerp(b, .5).add(v3(0, .35, 0)), c = new THREE.CatmullRomCurve3([a, m, b]), n = 40, pts = c.getPoints(n), g = new THREE.TubeGeometry(c, n, 1, 28, false), q = g.attributes.position; for (let i = 0; i <= n; i++) { const u = i / n, r = .66 * (1 + .1 * Math.sin(u * 11)) * Math.sqrt(Math.max(.0001, 1 - Math.max(0, (u - .82) / .18) ** 2)); for (let k = 0; k <= 28; k++) { const at = i * 29 + k; q.setXYZ(at, pts[i].x + (q.getX(at) - pts[i].x) * r, pts[i].y + (q.getY(at) - pts[i].y) * r, pts[i].z + (q.getZ(at) - pts[i].z) * r); } } g.computeVertexNormals(); v.casca(g, pele, { pai: g0, ordem: 6 });
    const eixo = b.clone().sub(a).normalize(), lado = v3(0, 0, 1).cross(eixo).normalize().multiplyScalar(.27), em = (u: number, s: number) => c.getPoint(u).addScaledVector(lado, s), ida = [v3(-.35, -8, 0), v3(-.3, -4, .1), v3(-.2, -2.4, .1), em(.2, 1), em(.55, 1), em(.84, .9), em(.93, 0)], volta = [em(.93, 0), em(.84, -.9), em(.55, -1), em(.2, -1), v3(.45, -2.4, .1), v3(.6, -4, .1), v3(.9, -8, 0)];
    v.tubo(ida, .15, { cor: '#4a68d8', mancha: '#2c3c98', manchas: .4, relevo: .08, contorno: .8, borda: '#d0dcff', lustro: .7, luz: .08 }, { pai: g0 }, 90, 14); v.tubo(volta, .15, { cor: '#e8323c', mancha: '#981828', manchas: .4, relevo: .08, contorno: .8, borda: '#ffc8c0', lustro: .7, luz: .08 }, { pai: g0 }, 90, 14);
    meios.push(em(.8, 0)); voltas.push(new THREE.CatmullRomCurve3([...ida.slice(3), ...volta.slice(1, 4)]));
  }
  return Object.assign(g0, { meios, voltas });
}
/** Hemácias da mãe, soltas em volta das vilosidades. */
export function sangueMaterno(v: Vivo, n: number, livre: (p: THREE.Vector3) => boolean) {
  const d0 = Array.from({ length: n }, () => { let p = v3(); do p = v3(v.entre(-5, 15), v.entre(-6, 6.5), v.entre(-6, 3.2)); while (!livre(p)); return { p, u: v.sorte() * 6.28, r: v.naEsfera() }; }), m = v.muitas(discoBiconcavo(), HEMACIA, n, () => {}), o = new THREE.Object3D();
  return (t: number) => { d0.forEach((x, i) => { o.position.copy(x.p).add(v3(Math.sin(t * .3 + x.u) * .3, Math.cos(t * .24 + x.u) * .25, 0)); o.rotation.set(x.r.x * 3 + t * .12, x.r.y * 3 + t * .09, x.r.z * 3); o.scale.setScalar(.5); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
}

/** Ovo de galinha deitado, com a casca aberta para a câmera e a ponta larga em +x. */
export function ovo(v: Vivo, C: number, p: Peca) {
  const g0 = v.grupoVazio(p), perfil = (k: number) => Array.from({ length: 61 }, (_, i) => { const u = i / 60 * Math.PI, x = -Math.cos(u); return new THREE.Vector2(Math.max(.0001, Math.sin(u) * C * .36 * (1 + .17 * x) * k), x * C * .5 * k); });
  const casca = (k: number, abre: number) => { const g = new THREE.LatheGeometry(perfil(k), 90, abre ? Math.PI - .5 - abre / 2 : 0, Math.PI * 2 - (abre ? Math.PI * 2 - abre : 0)); g.rotateZ(-Math.PI / 2); return g; };
  v.malha(casca(1, 3.9), { cor: '#e8c4a0', mancha: '#c89468', manchas: .5, relevo: .08, grao: 2.6, contorno: .5, borda: '#fff4e4', lustro: .3, lado: THREE.DoubleSide }, { pai: g0 }).rotation.x = 0;
  v.malha(casca(.965, 3.9), { cor: '#fff6ec', relevo: .04, grao: 2, contorno: .6, borda: '#ffffff', lustro: .5, luz: .06, lado: THREE.DoubleSide }, { pai: g0 });
  v.casca(casca(.94, 0), { cor: '#fff2c8', relevo: .05, grao: .6, opaco: .1, contorno: 1, borda: '#ffffff', lustro: 1 }, { pai: g0, ordem: 7 });
  const G = C * .215, gema = v.malha(bola(G, 34), { cor: '#ffae1c', mancha: '#ff8a10', manchas: .4, relevo: .03, grao: .8, contorno: .8, borda: '#fff0b0', lustro: 1, luz: .1 }, { em: [-C * .02, 0, 0], pai: g0 });
  for (const s of [-1, 1]) v.tubo(Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = u * 16; return v3(s * (G * .97 + u * C * .17) - C * .02, Math.cos(a) * .09 * (1 - u * .4), Math.sin(a) * .09 * (1 - u * .4)); }), .075, { cor: '#fffaf0', relevo: .1, contorno: 1, borda: '#ffffff', lustro: .7, luz: .1 }, { pai: g0 }, 160, 8);
  const ar = v.casca(new THREE.SphereGeometry(C * .19, 40, 24), { cor: '#d8f0ff', opaco: .22, contorno: 1.2, borda: '#ffffff', lustro: 1, relevo: .02 }, { em: [C * .43, 0, 0], escala: [.42, 1.05, 1.05], pai: g0, ordem: 8 }); ar.name = 'ar';
  // O disco: só ele se divide, sobre a gema inteira.
  const disco = nuvem(v, bola(1, 12), '#fff4e4', 64, .16, gema), raio = G * .5, em = (x: number, z: number, h = 1) => v3(x, Math.sqrt(Math.max(0, G * G - x * x - z * z)) * h, z);
  const dividir = (n: number) => { const e = Math.max(1, Math.round(2 ** n)); disco(0, (i, q) => { if (i >= e) return 0; const r = raio * Math.sqrt((i + .5) / e), a = i * 2.39996; q.copy(em(Math.cos(a) * r, Math.sin(a) * r)); return raio * .92 / Math.sqrt(e); }); };
  return Object.assign(g0, { gema, G, C, dividir, em });
}
