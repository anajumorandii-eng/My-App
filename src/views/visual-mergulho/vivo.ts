import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { criarMeio, criarPoeira, tecido, type Ar, type OpcoesDoTecido } from './tecido';
import { sorteio } from './ruido';
import type { Ponto } from './tipos';

export const suave = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
/** Trecho `a..b` da fase, já suavizado. */
export const trecho = (x: number, a: number, b: number) => suave((x - a) / (b - a));
export const mistura = (a: number, b: number, u: number) => a + (b - a) * u;
export const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export interface Peca { em?: Ponto; gira?: Ponto; escala?: number | Ponto; ordem?: number; pai?: THREE.Object3D }
export type Uni = Record<string, THREE.IUniform>;
export const unis = (m: THREE.Object3D) => ((m as THREE.Mesh).material as THREE.ShaderMaterial).uniforms;

/** A bancada de um lugar: guarda peças, animações e os pontos que a câmera pode visitar. */
export class Vivo {
  readonly grupo = new THREE.Group();
  readonly pontos = new Map<string, THREE.Object3D | (() => THREE.Vector3)>();
  readonly sorte: () => number;
  constructor(readonly ar: Ar, semente = 5) { this.sorte = sorteio(semente); }

  entre(a: number, b: number) { return a + (b - a) * this.sorte(); }
  naEsfera(r = 1) { const z = this.entre(-1, 1), a = this.entre(0, Math.PI * 2), q = Math.sqrt(1 - z * z); return v3(q * Math.cos(a) * r, z * r, q * Math.sin(a) * r); }
  tecido(o: OpcoesDoTecido) { return tecido(this.ar, o); }
  ponto(nome: string, o: THREE.Object3D | (() => THREE.Vector3)) { this.pontos.set(nome, o); return o; }

  por<T extends THREE.Object3D>(o: T, p: Peca = {}): T {
    if (p.em) o.position.set(...p.em); if (p.gira) o.rotation.set(...p.gira); if (p.escala !== undefined) typeof p.escala === 'number' ? o.scale.setScalar(p.escala) : o.scale.set(...p.escala);
    if (p.ordem !== undefined) o.renderOrder = p.ordem; (p.pai ?? this.grupo).add(o); return o;
  }
  malha(g: THREE.BufferGeometry, m: THREE.Material | OpcoesDoTecido, p?: Peca) { return this.por(new THREE.Mesh(g, m instanceof THREE.Material ? m : this.tecido(m)), p); }
  /** Muitas cópias da mesma peça num só desenho. */
  muitas(g: THREE.BufferGeometry, m: THREE.Material | OpcoesDoTecido, n: number, poe: (i: number, o: THREE.Object3D, cor: THREE.Color) => void, p?: Peca) {
    const x = new THREE.InstancedMesh(g, m instanceof THREE.Material ? m : this.tecido(m), n), o = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); c.set(1, 1, 1); poe(i, o, c); o.updateMatrix(); x.setMatrixAt(i, o.matrix); x.setColorAt(i, c); }
    x.frustumCulled = false; return this.por(x, p);
  }
  grupoVazio(p?: Peca) { return this.por(new THREE.Group(), p); }

  /** Vidro vivo: uma casca com miolo translúcido, vista por dentro e por fora. */
  casca(g: THREE.BufferGeometry, o: OpcoesDoTecido, p: Peca = {}) {
    const grupo = this.grupoVazio(p), uniforms = o.uniforms ?? {};
    const dentro = this.malha(g, { ...o, uniforms, lado: THREE.BackSide, opaco: (o.opaco ?? .1) * .6, contorno: (o.contorno ?? .7) * .4, afina: (o.afina ?? 3.4) + .6 }, { ordem: 1, pai: grupo });
    const fora = this.malha(g, { denso: true, ...o, uniforms }, { ordem: 4, pai: grupo });
    return Object.assign(grupo, { fora, dentro });
  }

  /** Proteína: superfície calombuda, diferente a cada semente. */
  proteina(r = .5, semente = 1, det = 4) {
    const s = sorteio(semente * 77 + 3), lobos = Array.from({ length: 7 }, () => { const z = s() * 2 - 1, a = s() * 6.283, q = Math.sqrt(1 - z * z); return { d: v3(q * Math.cos(a), z, q * Math.sin(a)), k: .35 + s() * .55, w: 2.4 + s() * 4 }; });
    const g = new THREE.IcosahedronGeometry(1, det * 2), p = g.attributes.position as THREE.BufferAttribute, v = v3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let k = .68; for (const l of lobos) k += l.k * Math.exp((v.dot(l.d) - 1) * l.w) * .55; v.multiplyScalar(r * k); p.setXYZ(i, v.x, v.y, v.z); }
    return arredondar(g);
  }

  /** O lugar em volta: moléculas soltas em várias distâncias, para a vista nunca encontrar vazio. */
  multidao(cores: readonly string[], n = 90, perto = 7, longe = 24, tam = .32) {
    const malhas = [1, 2, 3].map(k => this.muitas(this.proteina(1, 40 + k, 2), { cor: '#ffffff', relevo: .5, grao: .55, contorno: .8, lustro: .2,
      // Em retrato a câmera recua para dentro da multidão: quem fica no caminho até o assunto encolhe, senão uma molécula tapa a cena inteira.
      mundo: `vec3 mundo(vec3 w, vec3 c) { vec3 o = (viewMatrix * vec4(c, 1.)).xyz; float fundo = -o.z, livre = max(smoothstep(.8, 1.05, fundo / foco), smoothstep(.5, .85, length(o.xy) / max(fundo, .01))) * smoothstep(2.5, 6., length(o)); return c + (w - c) * max(livre, .001); }` }, Math.ceil(n / 3), (_, o, c) => {
      const p = this.naEsfera(this.entre(perto, longe)); o.position.copy(p); o.position.y *= .75; o.rotation.set(this.entre(0, 6), this.entre(0, 6), 0); o.scale.setScalar(tam * this.entre(.35, 1.5)); c.set(cores[Math.floor(this.sorte() * cores.length)]);
    }));
    const eixo = malhas.map(() => this.naEsfera()); return (t: number) => malhas.forEach((m, i) => { m.quaternion.setFromAxisAngle(eixo[i], t * .006 * (i + 1)); });
  }
  /** Fibras do citoesqueleto (ou de colágeno), atravessando o quadro de ponta a ponta. */
  malhaDeFibras(cor: string, n = 26, perto = 5, longe = 18, grossura = .05) {
    const f = this.fibras(n, { cor, relevo: .4, grao: 1.2, contorno: .8 }, grossura);
    for (let i = 0; i < n; i++) { const c = this.naEsfera(this.entre(perto, longe)), d = this.naEsfera(this.entre(7, 15)); f.por(i, c.clone().add(d), c.clone().sub(d), this.entre(-1.6, 1.6)); }
    f.pronto(); return f;
  }

  /** Fios entre dois pontos que podem mudar a cada quadro: fuso, filamento, ligação. */
  fibras(n: number, o: OpcoesDoTecido, grossura = .03, lados = 6) {
    const base = new THREE.CylinderGeometry(1, 1, 1, lados, 22, true); base.translate(0, .5, 0);
    const g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, base.getAttribute(k)); g.instanceCount = n;
    const de = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3), para = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3), arco = new THREE.InstancedBufferAttribute(new Float32Array(n * 2).fill(1), 2);
    for (const a of [de, para, arco]) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('fDe', de); g.setAttribute('fPara', para); g.setAttribute('fArco', arco);
    const m = this.tecido({ grao: 2, relevo: .3, ...o, uniforms: { grossura: { value: grossura }, ...o.uniforms }, cabeca: `attribute vec3 fDe, fPara; attribute vec2 fArco; uniform float grossura; ${o.cabeca ?? ''}`,
      forma: `vec3 forma(vec3 p) { vec3 d = fPara - fDe; float l = max(length(d), 1e-4); vec3 e = d / l, x = normalize(cross(e, abs(e.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), y = cross(e, x);
        float b = sin(p.y * 3.14159); return fDe + d * p.y + x * b * fArco.x + y * sin(p.y * 6.283 + fDe.x * 3.) * .06 * fArco.x + (x * p.x + y * p.z) * grossura * fArco.y; }`, mole: 1e-5 });
    const malha = this.malha(g, m); malha.frustumCulled = false;
    return { malha, por: (i: number, a: THREE.Vector3, b: THREE.Vector3, curva = 0, grosso = 1) => { de.setXYZ(i, a.x, a.y, a.z); para.setXYZ(i, b.x, b.y, b.z); arco.setXY(i, curva, grosso); }, pronto: () => { de.needsUpdate = para.needsUpdate = arco.needsUpdate = true; } };
  }

  /** Tubo por uma linha de pontos. */
  tubo(pontos: THREE.Vector3[], r: number, o: OpcoesDoTecido, p?: Peca, passos = 160, lados = 10) { return this.malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pontos), passos, r, lados, false), o, p); }
}

/**
 * Junta os vértices repetidos do icosaedro: a luz corre lisa pela superfície e
 * a placa de vídeo processa um sexto dos pontos.
 */
export function arredondar(g: THREE.BufferGeometry) { g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g, 1e-4); m.computeVertexNormals(); g.dispose(); return m; }

export { criarMeio, criarPoeira };
