import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bola } from './pecasCelula';
import type { OpcoesDoTecido } from './tecido';
import { v3, type Peca, type Vivo } from './vivo';

/**
 * A folha da membrana, como conta e não como figura.
 *
 * Todo lipídio, canal e receptor nasce numa folha plana (x, z) com altura y; a
 * função `mundo` a ondula e, com `bolsa`, enrola o miolo numa esfera sem mudar
 * a área. Por isso a endocitose acontece com os mesmos lipídios, um a um.
 */
export class Folha {
  readonly u = { bolsa: { value: 0 }, solta: { value: 0 }, balanco: { value: .12 }, raioDaBolsa: { value: 1.5 }, /** 1 dobra para baixo (entrar); -1, para cima (brotar). */ lado: { value: 1 }, tempo: { value: 0 } };
  readonly glsl = /* glsl */`uniform float bolsa, solta, balanco, raioDaBolsa, lado;
    vec3 mundo(vec3 w, vec3 centro) {
      w.y *= lado;
      // Quem decide o lado é o centro da peça: decidir vértice a vértice esticava o lipídio da beirada até a vesícula.
      float rm = length(centro.xz), r = length(w.xz), rc = raioDaBolsa * 2.86; vec2 d = r > 1e-4 ? w.xz / r : vec2(1., 0.); float y = w.y;
      vec3 p; float onda1 = balanco * (sin(w.x * .55 + tempo * .5) + sin(w.z * .7 - tempo * .4 + w.x * .2)) * smoothstep(1., 4., r + 4. * (1. - bolsa));
      if (bolsa > .002) {
        float fim = 3.05 * bolsa, ro = rc / fim, f = r / ro, yb = -ro * (1. - cos(fim));
        vec2 n = vec2(-sin(f), cos(f)); p = vec3(0., yb + ro * (1. - cos(f)), 0.); float rr = ro * sin(f);
        if (rm > rc) { float k = smoothstep(0., 1.2, rm - rc); f = fim; n = normalize(mix(vec2(-sin(f), cos(f)), vec2(0., 1.), max(k, solta))); rr = ro * sin(f) + (r - rc) + .3 * solta; p.y = 0.; }
        rr += n.x * y; p.y += n.y * y; if (rm <= rc) p.y -= solta * 3.2; p.xz = d * rr;
      } else p = w;
      p.y += onda1; p.y *= lado; return p; }`;
  em(x: number, z: number, y = 0) {
    const lado = this.u.lado.value; y *= lado; const { bolsa, solta, balanco, raioDaBolsa, tempo } = this.u, r = Math.hypot(x, z), rc = raioDaBolsa.value * 2.86, dx = r > 1e-4 ? x / r : 1, dz = r > 1e-4 ? z / r : 0, B = bolsa.value, s = (a: number, b: number, v: number) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
    const onda = balanco.value * (Math.sin(x * .55 + tempo.value * .5) + Math.sin(z * .7 - tempo.value * .4 + x * .2)) * s(1, 4, r + 4 * (1 - B)), p = v3(x, y, z);
    if (B > .002) {
      const fim = 3.05 * B, ro = rc / fim, f = Math.min(r, rc) / ro, yb = -ro * (1 - Math.cos(fim)); let nx = -Math.sin(f), ny = Math.cos(f), py = yb + ro * (1 - Math.cos(f)), rr = ro * Math.sin(f);
      if (r > rc) { const k = s(0, 1.2, r - rc); const q = Math.max(k, solta.value); nx *= 1 - q; ny = ny * (1 - q) + q; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; rr += r - rc; py = 0; }
      rr += nx * y; py += ny * y; if (r <= rc) py -= solta.value * 3.2; p.set(dx * rr, py, dz * rr);
    }
    p.y = (p.y + onda) * lado; return p;
  }
}

const semUv = (g: THREE.BufferGeometry) => { g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; };
/** Um fosfolipídio: cabeça que gosta de água e duas caudas que fogem dela. A cor sai da altura. */
function lipidio(raio: number, alto: number) {
  const c = new THREE.IcosahedronGeometry(raio, 2); c.translate(0, alto, 0);
  const cauda = (s: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v3(s * raio * .35, alto - raio * .7, 0), v3(s * raio * .5, alto * .6, raio * .16 * s), v3(s * raio * .38, alto * .32, -raio * .2), v3(s * raio * .55, .04, raio * .12)]), 6, raio * .17, 4);
  return mergeGeometries([semUv(c), semUv(cauda(1)), semUv(cauda(-1))]);
}

/**
 * Bicamada recortada: `frente` diz até onde a folha chega em z, e é nesse corte
 * que se veem as caudas. `vaga` abre lugar para as proteínas.
 */
export function bicamada(v: Vivo, f: Folha, o: { raio: number; passo?: number; frente?: number; fundo?: number; cabeca?: string; dentro?: string; cauda?: string; vagas?: readonly (readonly [number, number, number])[] }, p?: Peca) {
  const passo = o.passo ?? .4, R = passo * .56, alto = .78, onde: [number, number][] = [];
  for (let i = -60; i <= 60; i++) for (let j = -60; j <= 60; j++) { const x = (i + (j % 2 ? .5 : 0)) * passo + v.entre(-.03, .03), z = j * passo * .866 + v.entre(-.03, .03); if (Math.hypot(x, z) > o.raio || z > (o.frente ?? 99) || z < -(o.fundo ?? 99) || o.vagas?.some(([a, b, r]) => Math.hypot(x - a, z - b) < r)) continue; onde.push([x, z]); }
  const g = lipidio(R, alto), cor = new THREE.Color(o.cabeca ?? '#e98a5c'), cor2 = new THREE.Color(o.dentro ?? o.cabeca ?? '#e98a5c');
  const feito = [1, -1].map(s => v.muitas(g, { cor: o.cauda ?? '#f3dcae', relevo: .12, grao: 1.4, contorno: .7, lustro: .4, mundo: f.glsl, uniforms: { ...f.u, tempo: v.ar.tempo } as Record<string, THREE.IUniform>,
    pinta: `float cab = smoothstep(${(alto - R * 1.05).toFixed(3)}, ${(alto - R * .75).toFixed(3)}, vP.y); cor = mix(cor0 * mix(.55, 1., smoothstep(0., .6, vP.y)), vCor, cab);` }, onde.length, (i, q, c) => { q.position.set(onde[i][0], 0, onde[i][1]); q.rotation.set(s > 0 ? 0 : Math.PI, v.entre(0, 6.28), 0); c.copy(s > 0 ? cor : cor2).offsetHSL(v.entre(-.012, .012), 0, v.entre(-.035, .035)); }, p));
  return { fora: feito[0], dentro: feito[1], quantos: onde.length * 2 };
}

/** Proteína que atravessa a folha: hélices em volta de um poro. `abre` afasta as de cima ou de baixo. */
export function canal(v: Vivo, f: Folha, o: { cor: string; mancha?: string; x: number; z: number; n?: number; raio?: number; alto?: number; borda?: string }) {
  const n = o.n ?? 5, R = o.raio ?? .5, H = o.alto ?? 1.25, abre = { value: 0 }, vira = { value: 0 }, partes: THREE.BufferGeometry[] = [];
  const w = R * Math.sin(Math.PI / n) * 1.28;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283, g = bola(1, 10), q = g.attributes.position;
    for (let k = 0; k < q.count; k++) {
      const X = q.getX(k), Y = q.getY(k), Z = q.getZ(k), y = Math.sign(Y) * Math.pow(Math.abs(Y), .8), cheio = Math.pow(Math.max(0, 1 - y ** 4), .5) / Math.max(.2, Math.hypot(X, Z)), nodo = 1 + .13 * Math.sin(y * 9 + i * 2.1) + .16 * y * y;
      const t = a + y * .5, x = X * cheio * w * nodo + R * (1 + .16 * y * y), z = Z * cheio * w * nodo; q.setXYZ(k, x * Math.cos(t) - z * Math.sin(t), y * H * (1 + .06 * Math.sin(i * 2.6)), x * Math.sin(t) + z * Math.cos(t));
    }
    g.computeVertexNormals(); partes.push(semUv(g));
  }
  const g = mergeGeometries(partes), m = v.malha(g, { cor: o.cor, mancha: o.mancha ?? o.cor, manchas: .6, relevo: .35, grao: 1.1, pele: [.2, .7, .1, 0], contorno: .85, borda: o.borda, lustro: .35, mole: .05, onda: .4, mundo: f.glsl, uniforms: { ...f.u, tempo: v.ar.tempo, abre, vai: vira } as Record<string, THREE.IUniform>,
    // `vai` -1 abre só embaixo, +1 só em cima: é a bomba que nunca fica aberta dos dois lados.
    forma: `uniform float abre, vai; vec3 forma(vec3 p) { float y = p.y / ${H.toFixed(2)}, k = 1. + abre * .5 + vai * y * .42 ; p.xz *= max(.35, k); return p; }` }, { em: [o.x, 0, o.z] });
  return { malha: m, abre, vai: vira, lugar: (y = 0) => f.em(o.x, o.z, y) };
}

/** Cadeias de açúcar da face externa: a identidade da célula. */
export function glicocalix(v: Vivo, f: Folha, n: number, raio: number, cor = '#8fd1a8', livre?: (x: number, z: number) => boolean) {
  const partes: THREE.BufferGeometry[] = []; let x = 0, z = 0; for (let i = 0; i < 7; i++) { const g = new THREE.IcosahedronGeometry(.075 - i * .002, 1); g.translate(x, .95 + i * .12, z); x += Math.sin(i * 2.1) * .06; z += Math.cos(i * 1.7) * .06; partes.push(semUv(g)); if (i === 3 || i === 5) { const h = new THREE.IcosahedronGeometry(.06, 1); h.translate(x + .13, 1.0 + i * .12, z); partes.push(semUv(h)); } }
  return v.muitas(mergeGeometries(partes), { cor: '#ffffff', relevo: .1, contorno: .9, lustro: .4, mundo: f.glsl, uniforms: { ...f.u, tempo: v.ar.tempo } as Record<string, THREE.IUniform> }, n, (_, q, c) => { let a = 0, r = 0, k = 0; do { a = v.entre(0, 6.283); r = raio * Math.sqrt(v.sorte()); } while (livre && !livre(Math.cos(a) * r, Math.sin(a) * r) && k++ < 20); q.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); q.rotation.y = v.entre(0, 6); q.scale.set(1, v.entre(.85, 1.15), 1); c.set(cor).offsetHSL(v.entre(-.05, .05), 0, v.entre(-.06, .06)); });
}

/** Bolinhas que se movem por conta: íons, gases, açúcares. */
export function soltos(v: Vivo, n: number, o: OpcoesDoTecido & { raio: number; forma2?: THREE.BufferGeometry }, p?: Peca) {
  const m = v.muitas(o.forma2 ?? bola(o.raio, 3), { relevo: .05, contorno: 1, lustro: .6, luz: .35, ...o }, n, () => {}, p), q = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return { malha: m, mover: (poe: (i: number, q: THREE.Object3D) => void) => { for (let i = 0; i < n; i++) { q.position.set(0, 0, 0); q.rotation.set(0, 0, 0); q.scale.setScalar(1); poe(i, q); q.updateMatrix(); m.setMatrixAt(i, q.matrix); } m.instanceMatrix.needsUpdate = true; } };
}
/** Molécula de bolas unidas: O2, CO2, água. */
export function bolinhas(partes: readonly (readonly [number, number, number, number])[]) { return mergeGeometries(partes.map(([x, y, z, r]) => { const g = new THREE.IcosahedronGeometry(r, 3); g.translate(x, y, z); return semUv(g); })); }
/** Vaivém sem repetir: cada solto passeia em volta do seu canto. */
export const passeio = (i: number, t: number, k = .25) => v3(Math.sin(t * .5 + i * 1.7) + .5 * Math.sin(t * 1.1 + i), Math.sin(t * .43 + i * 2.3) + .5 * Math.sin(t * .9 + i * .7), Math.cos(t * .47 + i * 1.3)).multiplyScalar(k);

/** Moléculas que mudam de lugar a cada quadro: `onde` posiciona e devolve o tamanho. */
/** Água em miniatura: oxigênio vermelho e dois hidrogênios claros. */
export const AGUINHA = { g: () => bolinhas([[0, 0, 0, .1], [.09, .07, 0, .06], [-.09, .07, 0, .06]]), cor: { cor: '#ffffff', pinta: 'cor = mix(vec3(.9, .96, 1.), vec3(.92, .26, .22), step(length(vP), .104));' } as OpcoesDoTecido };
export function nuvem(v: Vivo, g: THREE.BufferGeometry, cor: string | OpcoesDoTecido, n: number, luz = .7, pai?: THREE.Object3D) {
  const m = v.muitas(g, { luz, contorno: .5, relevo: 0, ...(typeof cor === 'string' ? { cor } : cor) }, n, () => {}, { pai }), o = new THREE.Object3D(), eixo = Array.from({ length: n }, () => v.naEsfera()); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return (t: number, onde: (i: number, p: THREE.Vector3) => number) => { for (let i = 0; i < n; i++) { const k = onde(i, o.position); o.quaternion.setFromAxisAngle(eixo[i], t * .9 + i); o.scale.setScalar(Math.max(k, 1e-4)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
}
