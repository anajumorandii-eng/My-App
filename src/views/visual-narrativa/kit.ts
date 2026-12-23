import * as THREE from 'three';
import mundo from './mundo.json';
import type { Ponto } from './tipos';

/**
 * Peças de cenário das narrativas em 3D.
 *
 * As cenas de Humanas eram esferas e blocos com nomes ("EUA", "Atenas"): davam
 * o rótulo e não contavam nada. Aqui cada ato monta um lugar em miniatura, com
 * as peças que aquele momento pede. O ato só diz o que há e onde; o traço, a
 * cor e a luz são iguais em toda a coleção.
 *
 * Tudo o que não se mexe vira uma malha só, com cor por vértice: um ato com
 * trezentas peças custa uma chamada de desenho, e é isso que deixa a cena
 * fluida no iPad.
 */
export type Trio = readonly [number, number, number];
type Atualizar = (t: number, p: number) => void;

export interface CenaMontada { grupo: THREE.Group; atualizar: Atualizar; triangulos: number }

const cor = new THREE.Color();
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export const grau = Math.PI / 180;
export const suave = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
/** Parte de `p` entre `a` e `b`, já suavizada. */
export const trecho = (p: number, a: number, b: number) => suave((p - a) / (b - a));

export const PELE = ['#8a5a3c', '#c08a62', '#e0b08a', '#5e3b28'] as const;
export const TINTA = {
  pedra: '#cbbfa6', pedraEscura: '#8d8371', marmore: '#efe7d6', tijolo: '#a8553a', telha: '#b5573a', palha: '#d0a85c', madeira: '#7d5233', madeiraClara: '#a97a4c',
  folha: '#5f8a4a', folhaEscura: '#3b6440', tronco: '#6b4a31', ferro: '#4a4e54', aco: '#8a939b', ouro: '#d9a441', vinho: '#8c2f3b', azul: '#3f6c94', verde: '#4f7f58',
  areia: '#dcc192', terra: '#8b6a48', lama: '#6e5a45', neve: '#eef2f4', agua: '#4d8ba0', papel: '#f3e9d2', preto: '#2c2a2b', branco: '#f7f3ea', cinza: '#9b9a94', reboco: '#e6d6b8',
} as const;

/**
 * De que a peça é feita. O shader desenha telha, junta de pedra ou veio de tábua
 * no lugar: detalhe que se vê de perto e não custa um triângulo.
 */
export const FEITO = { liso: 0, telha: 1, pedra: 2, madeira: 3, palha: 4, folha: 5, reboco: 6, pano: 7, calcada: 8, relva: 9, tijolo: 10, areia: 11 } as const;
const PELA_COR = new Map<string, number>([
  [TINTA.telha, 1], [TINTA.pedra, 2], [TINTA.pedraEscura, 2], [TINTA.madeira, 3], [TINTA.madeiraClara, 3], [TINTA.tronco, 3], ['#5a3c26', 3], ['#6b4128', 3], ['#6d4d33', 3], ['#7a4f31', 3],
  [TINTA.palha, 4], [TINTA.folha, 5], [TINTA.folhaEscura, 5], [TINTA.reboco, 6], [TINTA.tijolo, 10], ['#9d5f48', 10], ['#8d6b52', 10], ['#7c5a45', 10],
]);

interface Balanco { y: number; forca: number; fase: number }

class Lote {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly cor: number[] = [];
  readonly mov: number[] = [];
  /** `mov` leva ao shader quanto cada vértice balança e em que compasso. */
  add(geo: THREE.BufferGeometry, m: THREE.Matrix4, hex: string, variacao: number, b: Balanco | null = null, tinge?: (x: number, y: number, z: number, c: THREE.Color) => void, feito = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(m);
    // Espelhar a peça inverteria as faces; por isso o kit nunca usa escala negativa.
    g.computeVertexNormals();
    const a = g.attributes.position.array, n = g.attributes.normal.array;
    cor.set(hex); if (variacao) cor.offsetHSL(0, 0, variacao);
    for (let i = 0; i < a.length; i += 3) {
      if (tinge) { cor.set(hex); tinge(a[i], a[i + 1], a[i + 2], cor); }
      this.pos.push(a[i], a[i + 1], a[i + 2]); this.nor.push(n[i], n[i + 1], n[i + 2]); this.cor.push(cor.r, cor.g, cor.b);
      const h = b ? Math.max(0, a[i + 1] - b.y) : 0; this.mov.push(b ? b.forca * h * Math.sqrt(h) : 0, b ? b.fase : 0, feito);
    }
    g.dispose(); if (g !== geo) geo.dispose();
  }
  malha(material: THREE.Material, sombra: boolean) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.cor, 3));
    g.setAttribute('mov', new THREE.Float32BufferAttribute(this.mov, 3));
    const m = new THREE.Mesh(g, material); m.castShadow = sombra; m.receiveShadow = sombra;
    return m;
  }
}

export interface MateriaisDoKit { solido: THREE.Material; luz: THREE.Material; agua: THREE.Material; veu: THREE.Material; tempo: { value: number } }
/**
 * Vento e textura no próprio shader. Gente, árvore e plantação são vértices de
 * uma malha só; mover cada um como objeto custaria centenas de chamadas de
 * desenho por quadro. A textura é ruído calculado no lugar: de perto, a parede
 * lisa denunciava a maquete, e uma imagem pesaria no carregamento.
 */
function comVida(m: THREE.MeshStandardMaterial, tempo: { value: number }) {
  m.onBeforeCompile = s => {
    s.uniforms.uTempo = tempo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 mov; uniform float uTempo; varying vec3 vLugar; varying vec3 vPeca; varying vec3 vFace; varying float vFeito;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLugar = (modelMatrix * vec4(transformed, 1.)).xyz; vFace = normal; vPeca = position; vFeito = mov.z;
        transformed.x += mov.x * (sin(uTempo * 1.45 + mov.y) + .4 * sin(uTempo * 3.1 + mov.y * 1.7));
        transformed.z += mov.x * .7 * cos(uTempo * 1.15 + mov.y * 1.3);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vLugar; varying vec3 vPeca; varying vec3 vFace; varying float vFeito; float nvAlto = 0.;
        float nvJunta(float x, float l) { float d = abs(fract(x) - .5); return smoothstep(.5 - l, .5, d); }
        float nvH(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float nvR(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(nvH(i), nvH(i + vec3(1,0,0)), f.x), mix(nvH(i + vec3(0,1,0)), nvH(i + vec3(1,1,0)), f.x), f.y), mix(mix(nvH(i + vec3(0,0,1)), nvH(i + vec3(1,0,1)), f.x), mix(nvH(i + vec3(0,1,1)), nvH(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        // A posição da própria peça, e não a do mundo: quem anda leva a textura junto.
        float nvG = nvR(vPeca * vec3(9., 15., 9.)) * .6 + nvR(vPeca * 31.) * .4;
        diffuseColor.rgb *= .9 + .18 * nvG;
        int nvT = int(floor(vFeito + .5));
        vec2 nvU = abs(vFace.y) > .8 ? vPeca.xz : vec2(abs(vFace.x) > abs(vFace.z) ? vPeca.z : vPeca.x, vPeca.y);
        // De longe a trama vira chuvisco: apaga antes de ficar menor que o pixel.
        float nvPx = max(length(dFdx(nvU)), length(dFdy(nvU)));
        if (nvT == 1) { float f = 1. - smoothstep(.025, .07, nvPx), l = nvU.y * 13., k = floor(l), u = nvU.x * 11. + mod(k, 2.) * .5, o = .5 + .5 * cos((fract(u) - .5) * 6.283);
          diffuseColor.rgb *= mix(1., (.74 + .3 * o) * (.78 + .26 * fract(l)) * (.86 + .28 * nvH(vec3(floor(u), k, 3.))), f); nvAlto = f * (.012 * o - .012 * fract(l)); }
        else if (nvT == 2 || nvT == 10) { vec2 e = nvT == 2 ? vec2(2.9, 5.6) : vec2(6.6, 13.); float f = 1. - smoothstep(.12, .42, nvPx * e.y), k = floor(nvU.y * e.y), u = nvU.x * e.x + mod(k, 2.) * .5, q = max(nvJunta(u + .5, .035 * (e.x / 2.9 + .4)), nvJunta(nvU.y * e.y + .5, .1));
          diffuseColor.rgb *= mix(1., mix(.84 + .3 * nvH(vec3(floor(u), k, 7.)), nvT == 2 ? .66 : 1.22, q), f); nvAlto = -f * .012 * q; }
        else if (nvT == 3) { float f = 1. - smoothstep(.02, .07, nvPx), v = nvR(vec3(nvU.x * 5., nvU.y * 34., 1.)) * .55 + nvR(vec3(nvU.x * 34., nvU.y * 5., 2.)) * .45, q = nvJunta(nvU.y * 7., .06);
          diffuseColor.rgb *= mix(1., (.76 + .46 * v) * (1. - .28 * q), f); nvAlto = f * (.006 * v - .006 * q); }
        else if (nvT == 4) { float f = 1. - smoothstep(.02, .06, nvPx), v = nvR(vec3(nvU.x * 46., nvU.y * 7., 1.)); diffuseColor.rgb *= mix(1., (.66 + .62 * v) * (.86 + .2 * fract(nvU.y * 6.)), f); nvAlto = f * .012 * v; }
        else if (nvT == 5) { float f = 1. - smoothstep(.03, .11, nvPx), v = nvR(vPeca * 15.), w = nvR(vPeca * 34. + 4.), q = smoothstep(.46, .6, v * .55 + w * .45); diffuseColor.rgb *= mix(1., mix(.66, 1.2, q), f) ; diffuseColor.r *= 1. + .1 * f * (v - .5); nvAlto = f * .035 * (v * .5 + w * .5); }
        else if (nvT == 6) { float f = 1. - smoothstep(.02, .06, nvPx), m = nvR(vPeca * 3.1 + 9.), q = smoothstep(.77, .8, m), k = floor(nvU.y * 15.), u = nvU.x * 7.5 + mod(k, 2.) * .5, t = max(nvJunta(u, .07), nvJunta(nvU.y * 15., .12));
          diffuseColor.rgb *= .88 + .2 * nvR(vPeca * vec3(5., 1.6, 5.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.45, .17, .1), vec3(.62, .5, .38), t), q * .75 * f); nvAlto = f * (-.01 * q + .003 * nvG); }
        else if (nvT == 7) { float f = 1. - smoothstep(.008, .03, nvPx), a = atan(vFace.x, vFace.z), v = .5 + .5 * sin(a * 7. + nvR(vPeca * 9.) * 5.); diffuseColor.rgb *= mix(1., .82 + .26 * v, .8); diffuseColor.rgb *= mix(1., .93 + .1 * step(.5, fract(nvU.y * 90.)), f); nvAlto = .004 * v; }
        else if (nvT == 8) { vec2 e = vPeca.xz * vec2(2.7, 3.6); float k = floor(e.y); e.x += mod(k, 2.) * .5 + nvR(vec3(k, 2., 1.)) * .3; float f = 1. - smoothstep(.12, .4, nvPx * 3.6), q = max(nvJunta(e.x + .5, .07), nvJunta(e.y + .5, .09));
          diffuseColor.rgb *= mix(1., mix(.86 + .24 * nvH(vec3(floor(e.x), k, 5.)), .74, q), f); nvAlto = -f * .014 * q; }
        else if (nvT == 9) { float f = 1. - smoothstep(.03, .12, nvPx), a = nvR(vPeca * 1.3), v = nvR(vPeca * 7.), w = nvR(vPeca * vec3(40., 8., 40.)); diffuseColor.rgb *= (.86 + .26 * a) * mix(1., .8 + .24 * v + .16 * w, f); diffuseColor.r *= 1. + .14 * (a - .4); nvAlto = f * (.02 * v + .012 * w); }
        else if (nvT == 11) { float f = 1. - smoothstep(.03, .12, nvPx), v = .5 + .5 * sin(vPeca.z * 11. + nvR(vPeca * 1.6) * 9.); diffuseColor.rgb *= mix(1., .93 + .1 * v, f) * (.93 + .13 * nvR(vPeca * 1.1)); nvAlto = f * .012 * v; }
        // Sujeira e sombra de contato no pé das paredes: assenta a peça no chão.
        diffuseColor.rgb *= mix(1., mix(.68, 1., smoothstep(0., .42, vLugar.y)), step(abs(vFace.y), .6));`)
      // O relevo da trama entra na luz: junta funda e telha curva fazem sombra.
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (vFeito > .5) { vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), c = cross(b, normal), d = cross(normal, a); float e = dot(a, c);
          vec3 g = sign(e) * (clamp(dFdx(nvAlto), -.02, .02) * c + clamp(dFdy(nvAlto), -.02, .02) * d); vec3 n2 = abs(e) * normal - g; if (dot(n2, n2) > 0.) normal = normalize(n2); }`);
  };
  m.customProgramCacheKey = () => 'nv-vida-3';
  return m;
}
export function criarMateriais(): MateriaisDoKit {
  const tempo = { value: 0 };
  return {
    tempo,
    solido: comVida(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0 }), tempo),
    luz: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    agua: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .22, metalness: .15, flatShading: true, transparent: true, opacity: .94 }),
    veu: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, transparent: true, opacity: .5, depthWrite: false }),
  };
}

export interface Pessoa {
  cor?: string; calca?: string; pele?: string; rot?: number; esc?: number;
  chapeu?: 'capacete' | 'cartola' | 'turbante' | 'palha' | 'coroa' | 'elmo' | 'mitra' | 'quepe' | 'boina' | 'capuz' | 'cocar' | 'tricornio' | 'lenco';
  mao?: 'lanca' | 'fuzil' | 'enxada' | 'livro' | 'cruz' | 'cartaz' | 'tocha' | 'espada' | 'mala' | 'saco' | 'martelo' | 'bandeira';
  corMao?: string; tunica?: boolean; /** Saia comprida: cor. */ saia?: string; barba?: boolean; sentada?: boolean; braco?: 'alto' | 'baixo';
}

export class KitBase {
  readonly raiz = new THREE.Group();
  protected readonly atualizacoes: Atualizar[] = [];
  protected solido = new Lote();
  protected luminoso = new Lote();
  protected veu = new Lote();
  protected pai: THREE.Object3D = this.raiz;
  protected pilha: THREE.Matrix4[] = [new THREE.Matrix4()];
  private semente = 7;
  private tri = 0;
  /** Ponto de luz quente do ato (fogueira, explosão, lampião). O palco lê daqui. */
  foco: { em: Ponto; forca: number; cor: string } | null = null;

  constructor(protected readonly mat: MateriaisDoKit, semente = 7) { this.semente = semente; }

  /** Sorteio repetível: o cenário sai igual em toda visita. */
  sorte(a = 0, b = 1) {
    this.semente = (this.semente * 16807) % 2147483647;
    return a + (b - a) * ((this.semente - 1) / 2147483646);
  }
  protected balanco: Balanco | null = null;
  /** Tudo o que `fn` desenha balança a partir do chão: copa, seara, corpo. */
  protected solto(forca: number, fn: () => void) {
    const antes = this.balanco; this.balanco = antes ?? { y: this.topo.elements[13], forca, fase: this.sorte(0, 6.28) };
    try { fn(); } finally { this.balanco = antes; }
    return this;
  }
  private feito: number | null = null;
  /** Tudo o que `fn` desenha é feito desse material, seja qual for a cor. */
  com(material: keyof typeof FEITO, fn: () => void) { const antes = this.feito; this.feito = FEITO[material]; try { fn(); } finally { this.feito = antes; } return this; }
  /** No horizonte as peças são simples; o detalhe fino fica para perto da câmera. */
  protected longe = false;
  protected get topo() { return this.pilha[this.pilha.length - 1]; }

  /** Desenha `fn` num lugar da cena, com giro e tamanho próprios. */
  em(pos: Trio, fn: () => void, rot = 0, esc = 1) {
    this.pilha.push(this.topo.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)), new THREE.Vector3(esc, esc, esc))));
    try { fn(); } finally { this.pilha.pop(); }
    return this;
  }

  protected por(geo: THREE.BufferGeometry, hex: string, pos: Trio, rot: Trio = [0, 0, 0], esc: Trio = [1, 1, 1], lote: Lote = this.solido) {
    _m.compose(_p.set(...pos), _q.setFromEuler(_e.set(...rot)), _s.set(...esc)).premultiply(this.topo);
    lote.add(geo, _m, hex, lote === this.solido ? this.sorte(-.025, .025) : 0, this.balanco, undefined, this.feito ?? PELA_COR.get(hex) ?? 0);
    return this;
  }

  // ---- Formas. `y` é sempre a base da peça, para empilhar sem conta de meio.
  bloco(c: string, [x, y, z]: Trio, [w, h, d]: Trio, rot: Trio = [0, 0, 0]) { return this.por(new THREE.BoxGeometry(w, h, d), c, [x, y + h / 2, z], rot); }
  cilindro(c: string, [x, y, z]: Trio, r: number, h: number, topo = r, lados = 10, rot: Trio = [0, 0, 0]) { return this.por(new THREE.CylinderGeometry(topo, r, h, lados), c, [x, y + h / 2, z], rot); }
  cone(c: string, p: Trio, r: number, h: number, lados = 8, giro = 0) { return this.cilindro(c, p, r, h, 0, lados, [0, giro, 0]); }
  esfera(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1], detalhe = 1) { return this.por(new THREE.IcosahedronGeometry(r, detalhe), c, p, [0, 0, 0], esc); }
  anel(c: string, p: Trio, r: number, tubo: number, rot: Trio = [Math.PI / 2, 0, 0], arco = Math.PI * 2) { return this.por(new THREE.TorusGeometry(r, tubo, 6, 20, arco), c, p, rot); }
  /** Telhado de duas águas, com a cumeeira ao longo de x. */
  telhado(c: string, [x, y, z]: Trio, w: number, h: number, d: number, giro = 0) {
    const f = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
    const g = new THREE.ExtrudeGeometry(f, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2);
    const feito = this.feito ?? PELA_COR.get(c) ?? FEITO.telha, antes = this.feito; this.feito = feito;
    this.por(g, c, [x, y, z], [0, giro, 0]); this.feito = antes; return this;
  }
  /** Peça deitada entre dois pontos: viga, corda, remo, cano de canhão. */
  viga(c: string, a: Trio, b: Trio, r: number, lados = 5, rb = r) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), l = d.length();
    const g = new THREE.CylinderGeometry(rb, r, l, lados);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    const m = va.add(vb).multiplyScalar(.5);
    return this.por(g, c, [m.x, m.y, m.z]);
  }
  /** Contorno plano com espessura (vela, estandarte, silhueta), de pé. */
  chapa(c: string, pontos: readonly (readonly [number, number])[], pos: Trio, giro = 0, esp = .04) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pontos.map(([a, b]) => new THREE.Vector2(a, b))), { depth: esp, bevelEnabled: false });
    g.translate(0, 0, -esp / 2);
    return this.por(g, c, pos, [0, giro, 0]);
  }
  luzinha(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1]) { return this.por(new THREE.IcosahedronGeometry(r, 0), c, p, [0, 0, 0], esc, this.luminoso); }
  janela(p: Trio, w = .12, h = .16, giro = 0, c = '#f8cf7a') { return this.por(new THREE.BoxGeometry(w, h, .03), c, [p[0], p[1] + h / 2, p[2]], [0, giro, 0], [1, 1, 1], this.luminoso); }
  /** Volume translúcido: domo de influência, zona, multidão ausente. */
  domo(c: string, p: Trio, r: number, achatado = .5) { return this.por(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), c, p, [0, 0, 0], [1, achatado, 1], this.veu); }
  parede(c: string, [x, y, z]: Trio, [w, h, d]: Trio, giro = 0) { return this.por(new THREE.BoxGeometry(w, h, d), c, [x, y + h / 2, z], [0, giro, 0], [1, 1, 1], this.veu); }

  // ---- Movimento
  /** Grupo que se mexe: `fn` monta em torno da origem, `anima` posiciona a cada quadro. */
  vivo(fn: () => void, anima: (g: THREE.Group, t: number, p: number) => void) {
    const g = new THREE.Group(), s = [this.solido, this.luminoso, this.veu] as const, pai = this.pai, pilha = this.pilha;
    // O grupo nasce onde a pilha está; dentro dele a pilha recomeça do zero.
    const base = new THREE.Group(); base.applyMatrix4(this.topo); pai.add(base); base.add(g);
    this.solido = new Lote(); this.luminoso = new Lote(); this.veu = new Lote(); this.pai = g; this.pilha = [new THREE.Matrix4()]; const solto = this.balanco; this.balanco = null;
    try { fn(); this.fechar(g); } finally { [this.solido, this.luminoso, this.veu] = s; this.pai = pai; this.pilha = pilha; this.balanco = solto; }
    this.atualizacoes.push((t, p) => anima(g, t, p));
    return this;
  }
  /** Percorre `pontos` uma vez (`de`–`ate` do ato) ou em ida e volta contínua (`laco`, em segundos). */
  percurso(fn: () => void, pontos: readonly Trio[], o: { de?: number; ate?: number; laco?: number; fase?: number; balanco?: number; virar?: boolean } = {}) {
    const curva = pontos.length > 2 ? new THREE.CatmullRomCurve3(pontos.map(p => new THREE.Vector3(...p))) : new THREE.LineCurve3(new THREE.Vector3(...pontos[0]), new THREE.Vector3(...pontos[1]));
    const a = new THREE.Vector3(), d = new THREE.Vector3();
    return this.vivo(fn, (g, t, p) => {
      const u = o.laco ? ((((t / o.laco + (o.fase ?? 0)) % 1) + 1) % 1) : trecho(p, o.de ?? 0, o.ate ?? 1);
      curva.getPoint(u, a); g.position.copy(a);
      if (o.virar !== false) { curva.getTangent(Math.min(.999, u), d); g.rotation.y = Math.atan2(-d.z, d.x); }
      if (o.balanco) { g.position.y += Math.sin(t * 1.7 + (o.fase ?? 0) * 9) * o.balanco; g.rotation.z = Math.sin(t * 1.2) * o.balanco * .8; }
    });
  }
  /** Ergue-se do chão entre `de` e `ate` do ato: obra, muro, cidade que cresce. */
  surgir(fn: () => void, de = 0, ate = .5) { return this.vivo(fn, (g, _t, p) => { const s = Math.max(.001, trecho(p, de, ate)); g.scale.set(1, s, 1); g.visible = s > .002; }); }
  /** Aparece crescendo por inteiro. */
  brotar(fn: () => void, pos: Trio, de = 0, ate = .3) { return this.vivo(fn, (g, _t, p) => { const s = Math.max(.001, trecho(p, de, ate)); g.position.set(...pos); g.scale.setScalar(s); g.visible = s > .002; }); }
  /** Tomba para o lado: estátua, muro, trono. `eixo` é a direção da queda em graus. */
  tombar(fn: () => void, pos: Trio, de = .4, ate = .7, eixo = 0, angulo = 86) {
    return this.vivo(fn, (g, _t, p) => { const u = trecho(p, de, ate); g.position.set(...pos); g.rotation.set(0, 0, 0); g.rotateY(eixo * grau); g.rotateZ(-u * u * angulo * grau); });
  }
  /** Desce até sumir no chão: o que acaba, esvazia ou perde força. */
  afundar(fn: () => void, de = .4, ate = .9, resto = 0) { return this.vivo(fn, (g, _t, p) => { const s = Math.max(.001, 1 - (1 - resto) * trecho(p, de, ate)); g.scale.set(1, s, 1); g.visible = s > .002; }); }
  girar(fn: () => void, pos: Trio, vel = .5, eixo: 'x' | 'y' | 'z' = 'y') { return this.vivo(fn, (g, t) => { g.position.set(...pos); g.rotation[eixo] = t * vel; }); }
  /** Caminho que se desenha no ar, com contas correndo: rota, influência, fuga. */
  rota(c: string, a: Trio, b: Trio, o: { alto?: number; de?: number; ate?: number; r?: number } = {}) {
    const alto = o.alto ?? 1.2, meio = new THREE.Vector3((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + alto * 2, (a[2] + b[2]) / 2);
    const curva = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), meio, new THREE.Vector3(...b));
    const n = Math.max(9, Math.round(curva.getLength() * 3.2)), r = o.r ?? .05, v = new THREE.Vector3();
    for (let i = 0; i <= n; i++) {
      const u = i / n; curva.getPoint(u, v); const em: Trio = [v.x, v.y, v.z];
      const ultimo = i === n;
      this.vivo(() => this.luzinha(c, [0, 0, 0], ultimo ? r * 2.4 : r), (g, t, p) => {
        const s = trecho(p, (o.de ?? .1) + u * ((o.ate ?? .7) - (o.de ?? .1)), (o.de ?? .1) + u * ((o.ate ?? .7) - (o.de ?? .1)) + .06);
        g.position.set(...em); g.visible = s > .01; g.scale.setScalar(Math.max(.001, s * (1 + .45 * Math.max(0, Math.sin(t * 3 - u * 9)))));
      });
    }
    return this;
  }

  // ---- Atmosfera
  fumaca(pos: Trio, c = '#8f8a83', forca = 1, n = 5) {
    for (let i = 0; i < n; i++) this.vivo(() => this.por(new THREE.IcosahedronGeometry(.2 * forca, 1), c, [0, 0, 0], [0, 0, 0], [1, 1, 1], this.veu), (g, t) => {
      const u = (t * .16 + i / n) % 1; g.position.set(pos[0] + u * .8 * forca + Math.sin(i * 3) * .05, pos[1] + u * 1.9 * forca, pos[2] + Math.cos(i * 5) * .08); g.scale.setScalar(Math.max(.01, Math.sin(Math.min(1, u * 1.15) * Math.PI) * (.6 + u)));
    });
    return this;
  }
  fogo(pos: Trio, r = .3, foco = true) {
    for (let i = 0; i < 4; i++) this.vivo(() => this.por(new THREE.ConeGeometry(r * (.62 - i * .1), r * (2 - i * .25), 5), ['#f0752f', '#f79a3c', '#fcc45a', '#ffe29a'][i], [0, r * (1 - i * .12), 0], [0, i, 0], [1, 1, 1], this.luminoso), (g, t) => {
      g.position.set(pos[0] + Math.sin(i * 2.1) * r * .28, pos[1], pos[2] + Math.cos(i * 2.1) * r * .28); g.scale.set(1, .82 + .26 * Math.sin(t * 9 + i * 1.9), 1); g.rotation.y = Math.sin(t * 2 + i) * .3;
    });
    if (foco && !this.foco) this.foco = { em: [pos[0], pos[1] + .7, pos[2]], forca: 9, cor: '#ff9a48' };
    return this;
  }
  /** Clarões de artilharia em pontos fixos, repetidos. */
  explosao(pos: Trio, r = .6, fase = 0, ciclo = 4.2) {
    this.vivo(() => { this.luzinha('#ffd27a', [0, 0, 0], r * .55); this.luzinha('#f08a3c', [r * .3, r * .2, 0], r * .38); this.por(new THREE.IcosahedronGeometry(r * .5, 1), '#6a5a4c', [-r * .2, r * .5, .1], [0, 0, 0], [1, 1, 1], this.veu); }, (g, t) => {
      const u = ((t / ciclo + fase) % 1) * 3.2; g.position.set(pos[0], pos[1] + u * r * .5, pos[2]); g.visible = u < 1; g.scale.setScalar(Math.max(.01, Math.sin(Math.min(1, u) * Math.PI)));
    });
    return this;
  }
  cair(tipo: 'chuva' | 'neve' | 'cinza' | 'papel', n = 70, raio = 6) {
    const c = { chuva: '#a9c4d6', neve: '#ffffff', cinza: '#7d756b', papel: '#f6ecd6' }[tipo], vel = { chuva: 7, neve: .8, cinza: .6, papel: .9 }[tipo];
    const pts = Array.from({ length: n }, () => [this.sorte(-raio, raio), this.sorte(0, 6), this.sorte(-raio, raio)] as const);
    // Um grupo só, com as gotas repetidas em dois andares: a queda é contínua
    // sem um objeto por gota.
    return this.vivo(() => { for (const [x, y, z] of pts) for (const s of [0, 6]) this.bloco(c, [x, y + s, z], tipo === 'chuva' ? [.015, .26, .015] : tipo === 'papel' ? [.13, .012, .1] : [.05, .05, .05], [0, x, tipo === 'papel' ? z : 0]); },
      (g, t) => { g.position.y = -((t * vel) % 6); });
  }

  // ---- Água e relevo. O chão do ato mora em `cenario.ts`.
  /** Rios que cruzam a cena: o terreno se abaixa para eles seguirem até o horizonte. */
  protected readonly leitos: { x: number; z: number; giro: number; meia: number }[] = [];
  /** Água com ondas; `solta` é a placa inteira do ato, senão um rio ou lago encaixado. */
  agua([x, y, z]: Trio, w: number, d: number, solta = false, c: string = '#4d8ba0', giro = 0) {
    if (!solta && this.pilha.length === 1 && Math.max(w, d) >= 11) { this.leitos.push({ x, z, giro: w >= d ? giro : giro + Math.PI / 2, meia: Math.min(w, d) / 2 }); if (w >= d) w = 64; else d = 64; }
    const s = solta ? 44 : 12, g = new THREE.PlaneGeometry(w, d, w > 60 && !solta ? 60 : s, solta ? s : d > 60 ? 60 : 8); g.rotateX(-Math.PI / 2);
    if (solta) { // recorta em disco: a placa quadrada aparecia como tabuleiro
      const a = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < a.count; i++) { const px = a.getX(i) / (w / 2), pz = a.getZ(i) / (d / 2); a.setX(i, px * Math.sqrt(1 - pz * pz / 2) * w / 2); a.setZ(i, pz * Math.sqrt(1 - px * px / 2) * d / 2); }
    }
    const base = (g.attributes.position.array as Float32Array).slice(), cores = new Float32Array(base.length);
    for (let i = 0; i < base.length; i += 3) { cor.set(c).offsetHSL(0, 0, .035 * Math.sin(base[i] * 2.1 + base[i + 2] * 1.3)); cores[i] = cor.r; cores[i + 1] = cor.g; cores[i + 2] = cor.b; }
    g.setAttribute('color', new THREE.BufferAttribute(cores, 3));
    const m = new THREE.Mesh(g, this.mat.agua); m.receiveShadow = true; m.position.set(x, y, z); m.rotation.y = giro;
    const base3 = new THREE.Group(); base3.applyMatrix4(this.topo); base3.add(m); this.pai.add(base3); this.tri += g.index ? g.index.count / 3 : 0;
    const amp = solta ? .06 : .025;
    this.atualizacoes.push(t => {
      const a = g.attributes.position.array as Float32Array;
      for (let i = 0; i < a.length; i += 3) a[i + 1] = amp * (Math.sin(base[i] * 1.6 + t * 1.3) + Math.cos(base[i + 2] * 1.9 + t * .9));
      g.attributes.position.needsUpdate = true;
    });
    return this;
  }
  morro(c: string, [x, y, z]: Trio, r: number, h: number) { return this.esfera(c, [x, y, z], r, [1, h / r, 1], 1); }
  montanha([x, y, z]: Trio, r = 1.6, h = 2.4, neve = true, c = '#8c8172') { this.cone(c, [x, y, z], r, h, 7, this.sorte(0, 2)); if (neve) this.cone('#f4f4f0', [x, y + h * .66, z], r * .355, h * .35, 7, 0); return this; }

  // ---- Natureza
  arvore([x, y, z]: Trio, e = 1, c: string = TINTA.folha) {
    return this.em([x, y, z], () => this.solto(.05, () => {
      const d = this.longe ? 1 : 2, copa = (p: Trio, r: number) => this.com('folha', () => this.esfera(c, p, r, [1, this.sorte(.82, .98), 1], d));
      this.cilindro(TINTA.tronco, [0, 0, 0], .085, .62, .05, this.longe ? 5 : 8); this.viga(TINTA.tronco, [0, .4, 0], [.2, .7, .08], .03, 4, .02);
      copa([0, .88, 0], .4); copa([.25, .7, .1], .27); copa([-.22, .74, -.08], .28); copa([.03, 1.14, -.04], .24);
      if (this.longe) return;
      this.viga(TINTA.tronco, [0, .34, 0], [-.18, .66, -.04], .026, 5, .016); copa([.1, .84, .27], .23); copa([-.16, .95, .18], .22); copa([.22, 1.02, -.12], .2);
      for (let i = 0; i < 4; i++) { const a = i * 1.7 + .4; this.viga(TINTA.tronco, [Math.cos(a) * .05, .07, Math.sin(a) * .05], [Math.cos(a) * .17, 0, Math.sin(a) * .17], .03, 4, .012); }
      for (let i = 0; i < 6; i++) { const a = this.sorte(0, 6.28), r = this.sorte(.2, .5); this.com('liso', () => this.esfera(c, [Math.cos(a) * r, .01, Math.sin(a) * r], .025, [1.4, .3, 1], 0)); }
    }), this.sorte(0, 6), e);
  }
  /** Moita baixa, com flor às vezes. */
  moita([x, y, z]: Trio, e = 1, c: string = '#6a8f4e', flor?: string) {
    return this.em([x, y, z], () => this.solto(.06, () => { this.com('folha', () => { for (let i = 0; i < 4; i++) this.esfera(c, [Math.cos(i * 1.8) * .16, .11 + (i % 2) * .05, Math.sin(i * 1.8) * .13], .17, [1, .82, 1], 1); }); if (flor) for (let i = 0; i < 7; i++) { const a = i * .9; this.esfera(flor, [Math.cos(a) * .22, .2 + (i % 3) * .05, Math.sin(a) * .19], .028, [1, 1, 1], 0); } }), this.sorte(0, 6), e);
  }
  pinheiro([x, y, z]: Trio, e = 1, neve = false) { return this.em([x, y, z], () => this.solto(.03, () => { this.cilindro(TINTA.tronco, [0, 0, 0], .06, .3, .05, 5); this.cone('#37583f', [0, .22, 0], .46, .52, 8); this.cone(neve ? '#dfe7e6' : '#3f6447', [0, .5, 0], .37, .5, 8); this.cone(neve ? '#eef3f2' : '#4a7350', [0, .8, 0], .26, .48, 8); }), this.sorte(0, 6), e); }
  palmeira([x, y, z]: Trio, e = 1) { return this.em([x, y, z], () => this.solto(.05, () => { this.viga('#8a6844', [0, 0, 0], [.05, .5, 0], .07, 6, .055); this.viga('#80603e', [.05, .5, 0], [.16, 1.35, 0], .055, 6, .04); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, c = Math.cos(a), d = Math.sin(a); this.viga(i % 2 ? '#5c8a48' : '#4d7a40', [.16, 1.35, 0], [.16 + c * .34, 1.44, d * .34], .045, 4, .06); this.viga(i % 2 ? '#5c8a48' : '#4d7a40', [.16 + c * .34, 1.44, d * .34], [.16 + c * .68, 1.14, d * .68], .06, 4, .008); } for (const a of [0, 2, 4]) this.esfera('#6b4a2c', [.16 + Math.cos(a) * .07, 1.28, Math.sin(a) * .07], .05, [1, 1, 1], 0); }), this.sorte(0, 6), e); }
  bosque(n: number, [x, z]: readonly [number, number], r: number, tipo: 'arvore' | 'pinheiro' | 'palmeira' = 'arvore') { for (let i = 0; i < n; i++) { const a = this.sorte(0, 6.28), d = Math.sqrt(this.sorte()) * r; this[tipo]([x + Math.cos(a) * d, 0, z + Math.sin(a) * d], this.sorte(.75, 1.25)); } return this; }
  /** Fileiras de plantação: trigo, cana, café, algodão. */
  lavoura(tipo: 'trigo' | 'cana' | 'cafe' | 'algodao' | 'soja', [x, z]: readonly [number, number], colunas: number, linhas: number, passo = .34) {
    const c = { trigo: '#d9b24f', cana: '#7fa04a', cafe: '#3f6a3d', algodao: '#6d8b52', soja: '#86a548' }[tipo];
    for (let i = 0; i < colunas; i++) for (let j = 0; j < linhas; j++) {
      const px = x + (i - (colunas - 1) / 2) * passo, pz = z + (j - (linhas - 1) / 2) * passo;
      this.solto(.12, () => { if (tipo === 'cafe') { this.esfera(c, [px, .14, pz], .15, [1, 1.15, 1], 0); this.esfera('#a8332c', [px + .09, .2, pz + .09], .035, [1, 1, 1], 0); }
      else if (tipo === 'algodao') { this.esfera(c, [px, .1, pz], .1, [1, 1, 1], 0); this.esfera('#fbf7ee', [px, .22, pz], .07, [1, 1, 1], 0); }
      else if (tipo === 'soja') this.esfera(c, [px, .07, pz], .11, [1, .9, 1], 0);
      else this.cone(c, [px, 0, pz], .06, (tipo === 'cana' ? .62 : .32) * this.sorte(.85, 1.15), 4); });
    }
    return this;
  }
  pedras(n: number, [x, z]: readonly [number, number], r: number, c: string = TINTA.pedraEscura) { for (let i = 0; i < n; i++) this.esfera(c, [x + this.sorte(-r, r), .02, z + this.sorte(-r, r)], this.sorte(.07, .2), [1, .7, 1], 0); return this; }

  // ---- Gente
  pessoa([x, y, z]: Trio, o: Pessoa = {}) {
    const roupa = o.cor ?? TINTA.vinho, pele = o.pele ?? PELE[Math.floor(this.sorte(0, 3.99))], calca = o.calca ?? '#4b4038';
    const cabelo = ['#2b211b', '#4a3322', '#1d1816', '#6b4a2e'][Math.floor(this.sorte(0, 3.99))];
    return this.em([x, y, z], () => this.solto(.045, () => {
      const b = o.sentada ? -.14 : 0, pano = (fn: () => void) => this.com('pano', fn), sapato = '#2e2520';
      if (o.tunica) { pano(() => { this.cilindro(roupa, [0, .03, 0], .15, .44, .085, 12); this.viga(roupa, [-.07, .43 + b, .06], [.07, .27, .1], .024, 5); }); this.cilindro(calca, [0, .27, 0], .12, .025, .117, 12); for (const q of [-.05, .05]) this.bloco(sapato, [q, 0, .1], [.055, .03, .1]); }
      else if (o.saia) { const saia = o.saia; pano(() => { this.cilindro(saia, [0, .02, 0], .18, .25, .08, 12); this.cilindro(roupa, [0, .26, 0], .085, .21, .08, 10); }); this.cilindro(roupa, [0, .02, 0], .182, .02, .178, 12); this.com('pano', () => this.bloco('#efe6d2', [0, .08, .118], [.12, .19, .012], [-.36, 0, 0])); }
      else { if (!o.sentada) { this.bloco(calca, [-.05, 0, 0], [.07, .22, .08]); this.bloco(calca, [.05, 0, 0], [.07, .22, .08]); for (const q of [-.05, .05]) this.bloco('#2e2520', [q, 0, .025], [.075, .04, .13]); } else { this.bloco(calca, [0, .1, .1], [.17, .07, .22]); } pano(() => this.cilindro(roupa, [0, .2 + b, 0], .11, .27, .085, 10)); this.cilindro(sapato, [0, .22 + b, 0], .112, .025, .11, 10); this.bloco('#c9a34a', [0, .222 + b, .105], [.03, .022, .012]); this.bloco('#efe6d2', [0, .36 + b, .078], [.035, .1, .012], [-.12, 0, 0]); for (const k of [.28, .32]) this.esfera('#e6d8b8', [.024, k + b, .1], .008, [1, 1, 1], 0); }
      this.cilindro(roupa, [0, .445 + b, 0], .058, .03, .046, 8); for (const q of [-.085, .085]) pano(() => this.esfera(roupa, [q, .425 + b, 0], .042, [1, .8, 1], 1));
      this.cilindro(pele, [0, .44 + b, 0], .035, .07, .035, 7); this.esfera(pele, [0, .56 + b, 0], .09, [1, 1.06, 1], 2); for (const q of [-.09, .09]) this.esfera(pele, [q, .555 + b, 0], .02, [.6, 1.2, 1], 0);
      this.bloco('#8e4a3c', [0, .516 + b, .083], [.032, .008, .012]); this.esfera(pele, [0, .55 + b, .088], .016, [1, 1.2, 1], 0);
      for (const q of [-.033, .033]) { this.bloco('#f3ece0', [q, .564 + b, .078], [.024, .018, .012]); this.bloco('#221a16', [q, .564 + b, .082], [.012, .018, .012]); this.bloco(cabelo, [q, .592 + b, .08], [.03, .007, .012]); }
      if (o.chapeu !== 'capuz' && o.chapeu !== 'lenco') this.esfera(cabelo, [0, .582 + b, -.018], .093, [1, .92, 1], 2);
      if (o.barba) this.esfera(cabelo, [0, .5 + b, .045], .055, [1, 1.1, .8], 0);
      const alto = o.braco === 'alto' || o.mao === 'cartaz' || o.mao === 'tocha' || o.mao === 'cruz';
      pano(() => this.viga(roupa, [-.1, .42 + b, 0], [-.165, .27 + b, .035], .032)); this.esfera(pele, [-.17, .245 + b, .045], .03, [1, 1.1, 1], 0);
      const m: Trio = alto ? [.18, .62 + b, .06] : [.17, .29 + b, .08];
      pano(() => this.viga(roupa, [.1, .42 + b, 0], m, .032)); this.esfera(pele, m, .032, [1, 1, 1], 0);
      const h = .62 + b;
      switch (o.chapeu) {
        case 'capacete': this.esfera('#5d6650', [0, h - .02, 0], .105, [1, .75, 1]); break;
        case 'elmo': this.esfera('#b08a3e', [0, h - .02, 0], .105, [1, .9, 1]); this.bloco('#9c2f2f', [0, h + .04, 0], [.03, .1, .2]); break;
        case 'cartola': this.cilindro(TINTA.preto, [0, h, 0], .13, .02); this.cilindro(TINTA.preto, [0, h, 0], .075, .15); break;
        case 'turbante': this.esfera('#efe6d2', [0, h, 0], .105, [1, .65, 1]); break;
        case 'palha': this.cilindro(TINTA.palha, [0, h - .01, 0], .17, .02); this.cone(TINTA.palha, [0, h, 0], .09, .09); break;
        case 'coroa': this.cilindro(TINTA.ouro, [0, h - .01, 0], .08, .07, .1, 8); break;
        case 'mitra': this.cone('#f1e6cd', [0, h - .02, 0], .085, .22, 4); break;
        case 'quepe': this.cilindro(calca, [0, h - .01, 0], .085, .06, .1, 8); this.bloco(TINTA.preto, [0, h - .01, .09], [.11, .015, .06]); break;
        case 'boina': this.cilindro(calca, [.02, h, 0], .08, .04, .11, 8); break;
        case 'capuz': this.cone(roupa, [0, .47 + b, -.01], .12, .26, 7); break;
        case 'cocar': for (let i = -3; i <= 3; i++) this.viga(i % 2 ? '#c23b2c' : '#e8b83e', [0, h - .04, -.03], [Math.sin(i * .38) * .22, h + Math.cos(i * .38) * .2, -.05], .02, 4, .008); break;
        case 'tricornio': this.cilindro(TINTA.preto, [0, h - .01, 0], .15, .04, .1, 3); break;
        case 'lenco': this.esfera(o.corMao ?? '#c9893f', [0, h - .05, -.015], .105, [1, .95, 1]); break;
      }
      switch (o.mao) {
        case 'lanca': this.viga(TINTA.madeira, [m[0], 0, m[2]], [m[0], 1.02, m[2]], .014); this.cone(TINTA.aco, [m[0], 1, m[2]], .035, .13, 4); break;
        case 'fuzil': this.viga(TINTA.madeira, [m[0] - .03, .2 + b, .1], [m[0] + .02, .78 + b, .02], .02); break;
        case 'enxada': this.viga(TINTA.madeiraClara, [m[0], .05, .2], [m[0], .72, -.04], .014); this.bloco(TINTA.ferro, [m[0], .02, .23], [.09, .03, .09]); break;
        case 'livro': this.bloco(o.corMao ?? '#7a2b33', [m[0] - .06, m[1], m[2] + .05], [.15, .03, .11], [.4, 0, 0]); break;
        case 'cruz': this.viga(o.corMao ?? TINTA.madeira, [m[0], .3 + b, m[2]], [m[0], 1.1 + b, m[2]], .018); this.viga(o.corMao ?? TINTA.madeira, [m[0] - .14, .92 + b, m[2]], [m[0] + .14, .92 + b, m[2]], .018); break;
        case 'cartaz': this.viga(TINTA.madeiraClara, m, [m[0], 1.05, m[2]], .014); this.bloco(o.corMao ?? TINTA.papel, [m[0], .85, m[2]], [.36, .24, .02]); break;
        case 'bandeira': this.viga(TINTA.madeiraClara, m, [m[0], 1.2, m[2]], .014); this.bloco(o.corMao ?? TINTA.vinho, [m[0] + .2, .92, m[2]], [.38, .25, .015], [0, .2, 0]); break;
        case 'tocha': this.viga(TINTA.madeira, [m[0], m[1] - .1, m[2]], [m[0], m[1] + .14, m[2]], .018); this.luzinha('#ffb14e', [m[0], m[1] + .2, m[2]], .06, [1, 1.5, 1]); break;
        case 'espada': this.viga(TINTA.aco, m, [m[0] + .06, m[1] + .42, m[2] + .1], .014); break;
        case 'mala': this.bloco('#80583a', [m[0] + .03, .08, m[2]], [.08, .16, .22]); break;
        case 'saco': this.esfera('#c9b38a', [0, .5 + b, -.15], .13, [1, 1.2, .9]); break;
        case 'martelo': this.viga(TINTA.madeiraClara, m, [m[0], m[1] + .2, m[2]], .014); this.bloco(TINTA.ferro, [m[0], m[1] + .18, m[2]], [.12, .05, .05]); break;
      }
    }), o.rot ?? 0, o.esc ?? 1);
  }
  /** Gente espalhada; cada um olha para `olhar`, se houver. */
  multidao(n: number, [x, z]: readonly [number, number], [lx, lz]: readonly [number, number], o: Pessoa & { cores?: readonly string[]; olhar?: readonly [number, number] } = {}) {
    const cols = Math.max(1, Math.round(Math.sqrt(n * lx / Math.max(.2, lz))));
    for (let i = 0; i < n; i++) {
      const px = x + ((i % cols + .5) / cols - .5) * lx + this.sorte(-.09, .09), lin = Math.ceil(n / cols), pz = z + ((Math.floor(i / cols) + .5) / lin - .5) * lz + this.sorte(-.08, .08);
      this.pessoa([px, 0, pz], { ...o, cor: o.cores ? o.cores[i % o.cores.length] : o.cor, rot: o.olhar ? Math.atan2(o.olhar[0] - px, o.olhar[1] - pz) : (o.rot ?? 0) + this.sorte(-.35, .35), esc: (o.esc ?? 1) * this.sorte(.93, 1.05) });
    }
    return this;
  }
  /** Fila que avança junta, com o passo marcado. */
  marcha(n: number, a: Trio, b: Trio, o: Pessoa & { de?: number; ate?: number; colunas?: number; passo?: number } = {}) {
    const dir = Math.atan2(b[0] - a[0], b[2] - a[2]), col = o.colunas ?? 2, passo = o.passo ?? .42;
    return this.vivo(() => { for (let i = 0; i < n; i++) this.pessoa([((i % col) - (col - 1) / 2) * passo, 0, -Math.floor(i / col) * passo], { ...o, rot: 0 }); }, (g, t, p) => {
      const u = trecho(p, o.de ?? 0, o.ate ?? .85); g.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + (u > .001 && u < .999 ? Math.abs(Math.sin(t * 5)) * .035 : 0), a[2] + (b[2] - a[2]) * u); g.rotation.y = dir;
    });
  }

  // ---- Construções
  casa([x, y, z]: Trio, o: { rot?: number; esc?: number; parede?: string; teto?: string; luz?: boolean; w?: number; h?: number } = {}) {
    const w = o.w ?? .8, h = o.h ?? .5;
    return this.em([x, y, z], () => {
      const pa = o.parede ?? TINTA.reboco, te = o.teto ?? TINTA.telha;
      this.com('pedra', () => this.bloco('#8d8371', [0, 0, 0], [w + .05, .06, .65])); this.com('reboco', () => { this.bloco(pa, [0, 0, 0], [w, h, .6]); this.telhado(pa, [0, h, 0], w, .3, .6); }); this.telhado(te, [0, h + .03, 0], w + .16, .34, .8);
      for (const s of [-1, 1]) this.bloco(te, [0, h + .02, s * .4], [w + .18, .03, .05]); this.bloco(te, [0, h + .355, 0], [w + .18, .035, .06]);
      this.com('tijolo', () => this.bloco('#8a5a48', [w * .28, h + .1, -.12], [.11, .38, .11])); this.bloco(TINTA.madeira, [0, 0, .3], [.15, .3, .03]); this.bloco('#5a3c26', [0, .3, .305], [.2, .03, .04]);
      for (const s of [-1, 1]) { const jx = s * w * .31, jy = h * .4; if (o.luz) this.janela([jx, jy, .31]); else this.bloco('#54616a', [jx, jy, .3], [.12, .15, .02]); this.bloco('#5a3c26', [jx, jy - .02, .31], [.18, .02, .04]); for (const q of [-.09, .09]) this.bloco(te, [jx + q, jy, .31], [.045, .16, .02]); if (!this.longe) { this.bloco('#efe6d2', [jx, jy + .07, .325], [.12, .01, .01]); this.bloco('#efe6d2', [jx, jy, .325], [.01, .15, .01]); } }
      if (this.longe) return;
      // Beiral, soleira, floreira e a coisa que alguém deixou encostada na parede.
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) this.bloco('#5a3c26', [(i - 2) * w / 4.4, h - .02, s * .34], [.03, .03, .1]);
      this.cilindro('#6b5444', [w * .28, h + .48, -.12], .07, .03, .07, 8); this.esfera('#d9b04a', [.05, .15, .325], .012, [1, 1, 1], 0); this.bloco('#a79a84', [0, 0, .38], [.26, .035, .12]);
      for (const s of [-1, 1]) if (this.sorte() > .45) { this.bloco(TINTA.madeira, [s * w * .31, h * .4 - .06, .345], [.17, .045, .06]); for (let i = 0; i < 4; i++) { this.esfera('#5f8a4a', [s * w * .31 - .06 + i * .04, h * .4, .35], .026, [1, 1, 1], 0); this.esfera(['#c94f45', '#e8c04e', '#efe6f2'][i % 3], [s * w * .31 - .06 + i * .04, h * .4 + .025, .36], .014, [1, 1, 1], 0); } }
      const coisa = this.sorte(); if (coisa > .7) { this.cilindro('#8a6a44', [w * .42, 0, .4], .07, .16, .07, 9); this.anel(TINTA.ferro, [w * .42, .11, .4], .072, .008); } else if (coisa > .4) for (let i = 0; i < 5; i++) this.cilindro(TINTA.madeiraClara, [-w * .42 + (i % 3) * .06, .03 + Math.floor(i / 3) * .055, .4], .028, .2, .028, 6, [Math.PI / 2, 0, 0]); else if (coisa > .2) this.moita([-w * .44, 0, .36], .5, '#6a8f4e', '#d9766a');
    }, o.rot ?? 0, o.esc ?? 1);
  }
  casario(n: number, [x, z]: readonly [number, number], r: number, o: { parede?: string; teto?: string; luz?: boolean; esc?: number } = {}) { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + this.sorte(0, .5), d = r * (.45 + .55 * (i % 3) / 2); this.casa([x + Math.cos(a) * d, 0, z + Math.sin(a) * d], { ...o, rot: this.sorte(-.5, .5), esc: (o.esc ?? 1) * this.sorte(.8, 1.1) }); } return this; }
  predio([x, y, z]: Trio, h = 2, o: { w?: number; d?: number; cor?: string; luz?: boolean; rot?: number } = {}) {
    const w = o.w ?? .8, d = o.d ?? .7;
    return this.em([x, y, z], () => {
      this.bloco(o.cor ?? '#c7bba4', [0, 0, 0], [w, h, d]); this.bloco('#8d8371', [0, h, 0], [w + .06, .06, d + .06]);
      const nx = Math.max(2, Math.floor(w / .24)), ny = Math.max(2, Math.floor(h / .32));
      // Fundo e lateral: a câmera dá a volta e um bloco cego denuncia a maquete.
      for (let j = 0; j < ny; j++) { const y1 = .14 + j * (h - .1) / ny; this.bloco('#5f6468', [0, y1, -d / 2 - .005], [w * .78, .13, .02]); for (const s of [-1, 1]) this.bloco(o.luz && this.sorte() > .6 ? '#e8c77a' : '#5f6468', [s * (w / 2 + .005), y1, 0], [.02, .13, d * .66]); }
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const p: Trio = [(i - (nx - 1) / 2) * w / nx, .14 + j * (h - .1) / ny, d / 2 + .005]; if (o.luz && this.sorte() > .4) this.janela(p, .1, .15); else this.bloco('#5f6468', p, [.1, .15, .02]); }
    }, o.rot ?? 0);
  }
  templo([x, y, z]: Trio, o: { esc?: number; rot?: number; colunas?: number; cor?: string } = {}) {
    const n = o.colunas ?? 6, w = n * .36, c = o.cor ?? TINTA.marmore, d = 1.5;
    return this.em([x, y, z], () => {
      for (let i = 0; i < 3; i++) this.bloco(c, [0, i * .1, 0], [w + .7 - i * .16, .1, d + .7 - i * .16]);
      for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const px = (i - (n - 1) / 2) * .36; this.cilindro(c, [px, .3, s * d / 2], .075, .95, .06, 9); this.bloco(c, [px, 1.25, s * d / 2], [.19, .05, .19]); }
      for (const s of [-1, 1]) for (let j = 1; j < 4; j++) this.cilindro(c, [s * (n - 1) / 2 * .36, .3, -d / 2 + j * d / 4], .075, .95, .06, 9);
      this.bloco('#d9ccb2', [0, .3, 0], [w - .75, .95, d - .6]); this.bloco(c, [0, 1.3, 0], [w + .16, .16, d + .3]); this.telhado('#c97f55', [0, 1.46, 0], d + .4, .42, w + .26, Math.PI / 2);
    }, o.rot ?? 0, o.esc ?? 1);
  }
  piramide([x, y, z]: Trio, base = 3, h = 2, o: { degraus?: number; cor?: string } = {}) {
    const n = o.degraus ?? 0, c = o.cor ?? '#d9b878';
    if (!n) return this.cone(c, [x, y, z], base * .707, h, 4, Math.PI / 4);
    for (let i = 0; i < n; i++) { const s = base * (1 - i / n * .75); this.bloco(c, [x, y + i * h / n, z], [s, h / n, s]); }
    return this.bloco(o.cor ? '#a8916a' : '#c39d5f', [x, y, z + base * .36], [base * .2, h, base * .34], [-.32, 0, 0]);
  }
  torre([x, y, z]: Trio, h = 2, r = .42, c: string = TINTA.pedra, teto?: string) {
    this.cilindro(c, [x, y, z], r, h, r * .94, 12);
    if (teto) this.cone(teto, [x, y + h, z], r * 1.25, r * 1.9, 12); else for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; this.bloco(c, [x + Math.cos(a) * r * .92, y + h, z + Math.sin(a) * r * .92], [.15, .16, .15], [0, -a, 0]); }
    return this.bloco('#4d4539', [x, y + h * .6, z + r * .95], [.07, .22, .05]);
  }
  muralha(a: readonly [number, number], b: readonly [number, number], h = .9, c: string = TINTA.pedra, esp = .26) {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), r = Math.atan2(-dz, dx);
    return this.em([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], () => { this.bloco(c, [0, 0, 0], [l, h, esp]); const n = Math.floor(l / .3); for (let i = 0; i < n; i++) this.bloco(c, [(i - (n - 1) / 2) * l / n, h, 0], [.15, .14, esp]); }, r);
  }
  castelo([x, y, z]: Trio, esc = 1, c: string = TINTA.pedra, teto: string = '#7f3a36') {
    return this.em([x, y, z], () => {
      const s = 1.3; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.torre([i * s, 0, j * s], 1.8, .36, c, teto);
      this.muralha([-s, -s], [s, -s], 1.1, c); this.muralha([-s, -s], [-s, s], 1.1, c); this.muralha([s, -s], [s, s], 1.1, c); this.muralha([-s, s], [-.3, s], 1.1, c); this.muralha([.3, s], [s, s], 1.1, c);
      this.bloco(c, [0, .8, s], [.64, .5, .3]); this.bloco('#5a3c26', [0, 0, s], [.54, .8, .1]); this.bloco(c, [0, 0, -.25], [1.1, 2.3, 1]); this.telhado(teto, [0, 2.3, -.25], 1.25, .6, 1.15); this.haste([0, 2.8, -.25], [TINTA.vinho], .8);
    }, 0, esc);
  }
  igreja([x, y, z]: Trio, esc = 1, o: { cor?: string; rot?: number; gotica?: boolean } = {}) {
    const c = o.cor ?? TINTA.branco, teto = o.gotica ? '#5b5f69' : TINTA.telha;
    return this.em([x, y, z], () => {
      this.com(o.gotica ? 'pedra' : 'reboco', () => { this.bloco(c, [0, 0, 0], [1, 1, 1.8]); for (const s of o.gotica ? [-.5, .5] : [0]) this.bloco(c, [s, 0, 1.05], [.52, 1.8, .5]); }); this.com('pedra', () => { this.bloco('#a79a84', [0, 0, 0], [1.08, .1, 1.88]); for (const k of [0, 1, 2]) this.bloco('#b5a88f', [0, 0, 1.36 + k * .09], [.62, .12 - k * .04, .1]); }); for (const q of [-.55, 0, .55]) for (const d of [-1, 1]) { this.bloco('#c9b991', [d * .505, .3, q - .1], [.03, .42, .2]); this.bloco('#5f7f94', [d * .51, .33, q - .1], [.03, .36, .13]); }
      this.telhado(teto, [0, 1, 0], 1.9, .62, 1.14, Math.PI / 2);
      for (const s of o.gotica ? [-.5, .5] : [0]) { this.bloco('#c9b991', [s, 1.16, 1.05], [.57, .05, .55]); this.bloco('#c9b991', [s, 1.76, 1.05], [.6, .06, .58]); this.bloco('#3b322a', [s, 1.32, 1.31], [.18, .3, .02]); this.cilindro('#b08a3e', [s, 1.36, 1.32], .06, .12, .03, 8); this.com('telha', () => this.cone(teto, [s, 1.8, 1.05], .4, o.gotica ? 1.2 : .6, 4, Math.PI / 4)); const t = o.gotica ? 3 : 2.4; this.bloco('#6a563c', [s, t - .05, 1.05], [.04, .34, .04]); this.bloco('#6a563c', [s, t + .1, 1.05], [.2, .04, .04]); }
      this.bloco('#5a3c26', [0, 0, 1.31], [.26, .46, .03]); if (o.gotica) this.por(new THREE.CylinderGeometry(.2, .2, .03, 14), '#e0b25a', [0, 1.15, 1.02], [Math.PI / 2, 0, 0], [1, 1, 1], this.luminoso);
    }, o.rot ?? 0, esc);
  }
  palacio([x, y, z]: Trio, o: { w?: number; cor?: string; teto?: string; luz?: boolean; rot?: number; esc?: number; cupula?: boolean } = {}) {
    const w = o.w ?? 3.6, c = o.cor ?? '#e8d9b5';
    return this.em([x, y, z], () => {
      this.com('reboco', () => { this.bloco(c, [0, 0, 0], [w, 1.1, .9]); this.bloco(c, [0, 0, .2], [1.1, 1.5, .9]); }); this.com('pedra', () => this.bloco('#a79a84', [0, 0, 0], [w + .06, .12, .96])); this.bloco('#f4ecd9', [0, .56, 0], [w + .05, .04, .95]); this.bloco('#f4ecd9', [0, 1.05, 0], [w + .1, .06, 1]);
      this.bloco(o.teto ?? '#6c7480', [0, 1.1, 0], [w + .1, .18, 1]); this.telhado(o.teto ?? '#6c7480', [0, 1.5, .2], .95, .36, 1.2, Math.PI / 2);
      if (o.cupula) { this.cilindro(c, [0, 1.6, .1], .42, .35, .42, 14); this.esfera(o.teto ?? '#6c7480', [0, 1.95, .1], .44, [1, .95, 1]); this.viga(TINTA.ouro, [0, 2.3, .1], [0, 2.65, .1], .02); }
      for (let i = 0; i < Math.floor(w / .34); i++) { const px = (i - (Math.floor(w / .34) - 1) / 2) * .34; if (Math.abs(px) < .52) continue; for (const j of [.18, .66]) if (o.luz) this.janela([px, j, .46], .12, .24); else this.bloco('#6f7d86', [px, j, .455], [.12, .24, .02]); }
      for (const s of [-.38, -.13, .13, .38]) this.cilindro(TINTA.branco, [s, .1, .72], .05, 1.1, .045, 8); this.bloco(TINTA.branco, [0, 0, .78], [1.2, .1, .4]);
    }, o.rot ?? 0, o.esc ?? 1);
  }
  fabrica([x, y, z]: Trio, o: { chamines?: number; esc?: number; rot?: number; cor?: string; fumaca?: boolean; luz?: boolean } = {}) {
    const n = o.chamines ?? 2, c = o.cor ?? TINTA.tijolo;
    return this.em([x, y, z], () => {
      this.bloco(c, [0, 0, 0], [2.2, .95, 1.1]); for (let i = 0; i < 4; i++) this.telhado('#6e6a66', [-.82 + i * .55, .95, 0], 1.1, .3, .52, Math.PI / 2);
      for (let i = 0; i < 6; i++) { const p: Trio = [-.9 + i * .36, .38, .56]; if (o.luz !== false) this.janela(p, .18, .28); else this.bloco('#5e666b', p, [.18, .28, .02]); }
      for (let i = 0; i < n; i++) { const px = -.7 + i * 1.4 / Math.max(1, n - 1 || 1); this.cilindro('#8f4a35', [px, .9, -.3], .15, 1.7, .1, 9); if (o.fumaca !== false) this.fumaca([px, 2.65, -.3], '#6f6a66', .9, 5); }
    }, o.rot ?? 0, o.esc ?? 1);
  }
  forte([x, y, z]: Trio, esc = 1, c = '#cdbb98') { return this.em([x, y, z], () => { for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]] as const) this.muralha(a, b, .7, c, .34); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.cilindro(c, [i, 0, j], .42, .82, .34, 5); this.casa([0, 0, 0], { esc: .8 }); this.canhao([.4, .7, 1], 0, .7); this.canhao([-.4, .7, 1], 0, .7); }, 0, esc); }
  ponte([x, y, z]: Trio, l = 3, rot = 0, c: string = TINTA.pedra) { return this.em([x, y, z], () => { this.bloco(c, [0, .5, 0], [l, .14, .7]); const n = Math.max(2, Math.round(l)); for (let i = 0; i <= n; i++) this.bloco(c, [(i / n - .5) * l, -.1, 0], [.2, .6, .6]); for (const s of [-.32, .32]) this.bloco(c, [0, .64, s], [l, .14, .06]); }, rot); }
  oca([x, y, z]: Trio, esc = 1) { return this.em([x, y, z], () => { this.esfera('#b08a4e', [0, 0, 0], .7, [1.35, .95, 1], 2); this.bloco('#4a3322', [0, 0, .62], [.24, .38, .16]); }, 0, esc); }
  engenho([x, y, z]: Trio, esc = 1) {
    return this.em([x, y, z], () => {
      for (const [i, j] of [[-1, -.6], [1, -.6], [-1, .6], [1, .6], [0, -.6], [0, .6]]) this.cilindro(TINTA.madeira, [i, 0, j], .06, .9); this.telhado(TINTA.telha, [0, .9, 0], 2.4, .55, 1.6);
      for (const i of [-.2, 0, .2]) this.cilindro(TINTA.madeiraClara, [i, .1, 0], .1, .6); this.girar(() => { this.anel(TINTA.madeira, [0, 0, 0], .72, .05, [0, 0, 0]); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; this.viga(TINTA.madeira, [0, 0, 0], [Math.cos(a) * .72, Math.sin(a) * .72, 0], .025); this.bloco(TINTA.madeiraClara, [Math.cos(a) * .72, Math.sin(a) * .72 - .06, 0], [.16, .12, .24], [0, 0, a]); } }, [1.5, .62, .2], -.7, 'z');
    }, 0, esc);
  }

  // ---- Coisas
  haste([x, y, z]: Trio, cores: readonly string[], h = 1.6, w = .62) {
    this.cilindro('#6b5a45', [x, y, z], .022, h, .018, 6);
    // A bandeira ondula por fatias: cada uma atrasa um pouco em relação à anterior.
    for (let i = 0; i < 4; i++) this.vivo(() => { cores.forEach((c, j) => this.bloco(c, [0, -j * .38 / cores.length - .38 / cores.length, 0], [w / 4 + .005, .38 / cores.length, .02])); }, (g, t) => { g.position.set(x + w / 8 + i * w / 4, y + h + Math.sin(t * 3 - i * .9) * .012 * i, z + Math.sin(t * 3 - i * .9) * .035 * i); g.rotation.y = Math.cos(t * 3 - i * .9) * .14 * i; });
    return this;
  }
  estandarte([x, y, z]: Trio, c: string, h = 1.8, simbolo?: string) { this.cilindro(TINTA.madeira, [x, y, z], .03, h); this.viga(TINTA.madeira, [x - .3, y + h - .05, z], [x + .3, y + h - .05, z], .02); this.bloco(c, [x, y + h - .95, z], [.52, .88, .03]); if (simbolo) this.cilindro(simbolo, [x, y + h - .52, z + .02], .13, .03, .13, 12, [Math.PI / 2, 0, 0]); return this; }
  canhao([x, y, z]: Trio, rot = 0, esc = 1) { return this.em([x, y, z], () => { this.viga(TINTA.ferro, [0, .24, -.2], [0, .36, .48], .09, 9, .065); for (const s of [-.17, .17]) this.anel(TINTA.madeira, [s, .19, 0], .17, .035, [0, Math.PI / 2, 0]); this.bloco(TINTA.madeira, [0, .1, -.16], [.24, .1, .5]); }, rot, esc); }
  barricada([x, y, z]: Trio, l = 2.4, rot = 0) { return this.em([x, y, z], () => { for (let i = 0; i < l * 5; i++) this.bloco([TINTA.madeira, TINTA.madeiraClara, '#8d8371', '#6e5138'][i % 4], [this.sorte(-l / 2, l / 2), this.sorte(0, .45), this.sorte(-.2, .2)], [this.sorte(.25, .7), this.sorte(.08, .24), this.sorte(.12, .3)], [this.sorte(-.4, .4), this.sorte(-.8, .8), this.sorte(-.5, .5)]); this.anel(TINTA.madeira, [l * .25, .3, .3], .3, .04, [.3, .4, 0]); }, rot); }
  cerca(a: readonly [number, number], b: readonly [number, number], arame = true, h = .6) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(l / .5)), c = arame ? '#5d5146' : TINTA.madeiraClara;
    for (let i = 0; i <= n; i++) { const u = i / n; this.cilindro(c, [a[0] + (b[0] - a[0]) * u, 0, a[1] + (b[1] - a[1]) * u], .03, h, .03, 5); }
    for (const y of arame ? [.2, .38, .55] : [.22, .46]) this.viga(arame ? '#7d7770' : c, [a[0], y * h / .6, a[1]], [b[0], y * h / .6, b[1]], arame ? .012 : .025, 4);
    return this;
  }
  trincheira(z: number, l = 9, c = '#5a4835') {
    this.bloco(c, [0, .005, z], [l, .02, .7]); for (const s of [-.45, .45]) for (let i = 0; i < l / .34; i++) this.esfera(s > 0 ? '#a08a63' : '#947e59', [-l / 2 + i * .34 + .17, .1, z + s], .19, [1, .62, .8], 0);
    for (let i = 0; i < l / .5; i++) this.bloco(TINTA.madeira, [-l / 2 + i * .5 + .2, .02, z], [.3, .02, .5]); return this;
  }
  mesa([x, y, z]: Trio, w = 1.8, d = .8, o: { pano?: string; papeis?: number; h?: number } = {}) { const h = o.h ?? .36; this.bloco(o.pano ?? TINTA.madeira, [x, y + h - .06, z], [w, .06, d]); if (o.pano) this.bloco(o.pano, [x, y + .06, z + d / 2 - .02], [w, h - .08, .02]); for (const i of [-1, 1]) for (const j of [-1, 1]) this.bloco(TINTA.madeira, [x + i * (w / 2 - .06), y, z + j * (d / 2 - .06)], [.06, h - .06, .06]); for (let i = 0; i < (o.papeis ?? 2); i++) this.bloco(TINTA.papel, [x + (i - ((o.papeis ?? 2) - 1) / 2) * .42, y + h, z], [.26, .012, .34], [0, this.sorte(-.3, .3), 0]); return this; }
  trono([x, y, z]: Trio, rot = 0, esc = 1, c = '#8c2f3b') { return this.em([x, y, z], () => { this.bloco('#b9a98a', [0, 0, 0], [1.3, .12, 1.1]); this.bloco(TINTA.ouro, [0, .12, 0], [.56, .3, .5]); this.bloco(c, [0, .42, .02], [.44, .05, .42]); this.bloco(TINTA.ouro, [0, .12, -.24], [.6, 1.25, .08]); this.bloco(c, [0, .5, -.19], [.42, .72, .03]); for (const s of [-.27, .27]) { this.bloco(TINTA.ouro, [s, .4, .02], [.06, .22, .44]); this.esfera(TINTA.ouro, [s, 1.42, -.24], .07); } }, rot, esc); }
  livro([x, y, z]: Trio, esc = 1, c = '#7a2b33', rot = 0) { return this.em([x, y, z], () => { for (const s of [-1, 1]) { this.bloco(c, [s * .62, .05, 0], [1.24, .05, 1.7], [0, 0, s * .1]); this.bloco(TINTA.papel, [s * .58, .1, 0], [1.12, .12, 1.56], [0, 0, s * .1]); for (let i = 0; i < 7; i++) this.bloco('#a08f74', [s * .58, .225, -.55 + i * .18], [.82 - (i % 3) * .12, .006, .035], [0, 0, s * .1]); } }, rot, esc); }
  prensa([x, y, z]: Trio, esc = 1) { return this.em([x, y, z], () => { for (const s of [-.45, .45]) this.bloco(TINTA.madeira, [s, 0, 0], [.14, 1.7, .22]); this.bloco(TINTA.madeira, [0, 1.6, 0], [1.2, .16, .28]); this.bloco(TINTA.madeiraClara, [0, .5, .1], [.8, .1, 1.3]); this.bloco(TINTA.papel, [0, .6, .35], [.5, .02, .6]); this.vivo(() => { this.cilindro(TINTA.ferro, [0, .12, 0], .07, .8); this.bloco('#4c3524', [0, 0, 0], [.6, .12, .6]); this.viga(TINTA.madeiraClara, [0, .5, 0], [.8, .5, .3], .03); }, (g, t) => { g.position.set(0, .7 + .16 * Math.abs(Math.sin(t * 1.3)), .1); }); }, 0, esc); }
  estatua([x, y, z]: Trio, c = '#8c9a8c', esc = 1.6, o: Pessoa = {}) { this.bloco('#a79c88', [x, y, z], [.7 * esc / 1.6, .55, .7 * esc / 1.6]); return this.pessoa([x, y + .55, z], { cor: c, calca: c, pele: c, esc, ...o }); }
  moedas([x, y, z]: Trio, n = 6, c: string = TINTA.ouro, r = .16) { for (let i = 0; i < n; i++) this.cilindro(c, [x + this.sorte(-.015, .015), y + i * .055, z + this.sorte(-.015, .015)], r, .045, r, 12); return this; }
  caixas(n: number, [x, z]: readonly [number, number], r = .6, c: string = TINTA.madeiraClara) { for (let i = 0; i < n; i++) { const s = this.sorte(.22, .36); this.bloco(c, [x + this.sorte(-r, r), i % 4 === 3 ? .3 : 0, z + this.sorte(-r, r)], [s, s, s], [0, this.sorte(-.5, .5), 0]); } return this; }
  barris(n: number, [x, z]: readonly [number, number], r = .5) { for (let i = 0; i < n; i++) { const p: Trio = [x + this.sorte(-r, r), 0, z + this.sorte(-r, r)]; this.cilindro(TINTA.madeira, p, .13, .34, .13, 9); this.cilindro(TINTA.ferro, [p[0], .08, p[2]], .137, .03, .137, 9); this.cilindro(TINTA.ferro, [p[0], .24, p[2]], .137, .03, .137, 9); } return this; }
  sacos(n: number, [x, z]: readonly [number, number], r = .5, c = '#cdb78e') { for (let i = 0; i < n; i++) this.esfera(c, [x + this.sorte(-r, r), .12 + (i % 3 === 2 ? .2 : 0), z + this.sorte(-r, r)], .18, [1.15, .8, .85], 1); return this; }
  palanque([x, y, z]: Trio, w = 1.8, c: string = TINTA.madeiraClara, pano?: string) { this.bloco(c, [x, y, z], [w, .42, .9]); if (pano) this.bloco(pano, [x, y, z + .46], [w, .42, .02]); this.bloco(TINTA.madeira, [x, y + .42, z + .3], [.3, .34, .16]); return this; }
  microfone([x, y, z]: Trio, h = .8) { this.cilindro(TINTA.ferro, [x, y, z], .12, .03); this.viga(TINTA.ferro, [x, y, z], [x, y + h, z], .015); this.esfera(TINTA.preto, [x, y + h + .05, z], .06); return this; }
  radio([x, y, z]: Trio, esc = 1, rot = 0) { return this.em([x, y, z], () => { this.bloco('#8a5a35', [0, 0, 0], [1.1, .8, .45]); this.cilindro('#8a5a35', [0, .58, 0], .55, .45, .55, 20, [Math.PI / 2, 0, 0]); this.cilindro('#d9c08e', [-.18, .3, .22], .24, .04, .24, 16, [Math.PI / 2, 0, 0]); this.janela([.28, .4, .235], .34, .14); for (const i of [.18, .38]) this.cilindro('#3b2c20', [i, .17, .22], .05, .06, .05, 8, [Math.PI / 2, 0, 0]); for (let i = 0; i < 3; i++) this.vivo(() => this.anel('#e3b35f', [0, 0, 0], .32, .018, [0, 0, 0]), (g, t) => { const u = (t * .45 + i / 3) % 1; g.position.set(-.18, .6, .3 + u * 1.1); g.scale.setScalar(.7 + u * 1.6); g.visible = u < .92; }); }, rot, esc); }
  tv([x, y, z]: Trio, esc = 1, rot = 0) { return this.em([x, y, z], () => { this.bloco('#7d5636', [0, .25, 0], [1.2, .9, .6]); this.janela([-.12, .38, .31], .8, .62, 0, '#9fd0d8'); for (const s of [-.45, .45]) this.viga(TINTA.madeira, [s, .28, 0], [s * 1.15, 0, .1], .03); for (const s of [-1, 1]) this.viga(TINTA.aco, [0, 1.15, 0], [s * .35, 1.75, 0], .014); }, rot, esc); }
  urna([x, y, z]: Trio, esc = 1, c = '#7d5636') { return this.em([x, y, z], () => { this.bloco(c, [0, 0, 0], [.9, .8, .7]); this.bloco(TINTA.preto, [0, .8, 0], [.42, .015, .05]); this.vivo(() => this.bloco(TINTA.papel, [0, 0, 0], [.34, .3, .015]), (g, t) => { const u = (t * .3) % 1; g.position.set(0, 1.35 - u * .8, 0); g.visible = u < .85; }); }, 0, esc); }
  balanca([x, y, z]: Trio, peso = .25, esc = 1) { return this.em([x, y, z], () => { this.cilindro(TINTA.ouro, [0, 0, 0], .3, .08); this.cilindro(TINTA.ouro, [0, 0, 0], .04, 1.7); this.vivo(() => { this.viga(TINTA.ouro, [-.9, 0, 0], [.9, 0, 0], .03); }, (g, t, p) => { g.position.y = 1.65; g.rotation.z = -peso * suave(p * 1.4) + Math.sin(t) * .02; }); for (const s of [-1, 1]) this.vivo(() => { this.viga('#9b7a35', [0, 0, 0], [-.22, -.55, 0], .01); this.viga('#9b7a35', [0, 0, 0], [.22, -.55, 0], .01); this.cilindro(TINTA.ouro, [0, -.6, 0], .16, .06, .27, 14); }, (g, t, p) => { const a = -peso * suave(p * 1.4) + Math.sin(t) * .02; g.position.set(s * .9 * Math.cos(a), 1.65 + s * .9 * Math.sin(a), 0); }); }, 0, esc); }
  engrenagem(c: string, pos: Trio, r = .7, vel = .5, dentes = 10) { return this.girar(() => { this.anel(c, [0, 0, 0], r * .78, r * .14, [0, 0, 0]); for (let i = 0; i < dentes; i++) { const a = i / dentes * 6.283; this.bloco(c, [Math.cos(a) * r, Math.sin(a) * r - r * .1, 0], [r * .22, r * .2, r * .24], [0, 0, a]); } for (let i = 0; i < 3; i++) { const a = i / 3 * 3.1416; this.viga(c, [-Math.cos(a) * r * .75, -Math.sin(a) * r * .75, 0], [Math.cos(a) * r * .75, Math.sin(a) * r * .75, 0], r * .07); } }, pos, vel, 'z'); }
  globo([x, y, z]: Trio, r = 1, vel = .25) { this.cilindro(TINTA.madeira, [x, y, z], r * .5, .08); this.viga(TINTA.madeira, [x, y, z], [x, y + r * .4, z], .05); this.anel(TINTA.ouro, [x, y + r * 1.4, z], r * 1.1, .03, [0, 0, .4]); return this.girar(() => { this.esfera('#4d8ba0', [0, 0, 0], r, [1, 1, 1], 3); for (const [lon, lat, s] of [[-100, 45, .5], [-60, -15, .42], [15, 5, .46], [20, 50, .32], [90, 45, .6], [135, -25, .3]] as const) { const a = lon * grau, b = lat * grau; this.esfera('#8fa863', [Math.cos(b) * Math.sin(a) * r * .9, Math.sin(b) * r * .9, Math.cos(b) * Math.cos(a) * r * .9], r * s * .62, [1, 1, 1], 1); } }, [x, y + r * 1.4, z], vel); }
  /** Colunas de um gráfico no chão, que sobem com o ato. Só com número do capítulo. */
  colunas(c: readonly string[], alturas: readonly number[], [x, z]: readonly [number, number], passo = .8, de = .1) { alturas.forEach((h, i) => this.em([x + (i - (alturas.length - 1) / 2) * passo, 0, z], () => this.surgir(() => this.bloco(c[i % c.length], [0, 0, 0], [passo * .6, h, passo * .6]), de + i * .1, de + .35 + i * .1))); return this; }
  /** Placa com palavra escrita na própria cena (jornal, lei, data). */
  placa(texto: string, [x, y, z]: Trio, o: { w?: number; h?: number; rot?: number; fundo?: string; tinta?: string; pes?: boolean; inclinar?: number } = {}) {
    const w = o.w ?? 1.6, h = o.h ?? .6;
    this.em([x, y, z], () => {
      this.bloco(o.fundo ?? TINTA.papel, [0, 0, 0], [w, h, .06], [o.inclinar ?? 0, 0, 0]); if (o.pes) for (const s of [-w * .36, w * .36]) this.cilindro(TINTA.madeira, [s, -y, -.02], .035, y + .05);
      if (typeof document === 'undefined') return;
      const cv = document.createElement('canvas'), g = cv.getContext('2d'); if (!g) return;
      cv.width = 512; cv.height = Math.max(64, Math.round(512 * h / w)); const linhas = texto.split('\n'); let tam = cv.height / linhas.length * .66;
      const fonte = () => { g.font = `600 ${tam}px Newsreader, Georgia, serif`; }; fonte(); while (tam > 14 && linhas.some(l => g.measureText(l).width > 470)) { tam -= 2; fonte(); }
      g.fillStyle = o.tinta ?? '#3a2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; linhas.forEach((l, i) => g.fillText(l, 256, cv.height * (i + .5) / linhas.length));
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); m.position.set(0, h / 2, .035); m.rotation.x = o.inclinar ?? 0;
      const b = new THREE.Group(); b.applyMatrix4(this.topo); b.add(m); this.pai.add(b);
    }, o.rot ?? 0);
    return this;
  }

  // ---- Transporte. Todos apontam para +x, o sentido de `percurso`.
  caravela(esc = 1, cruz: string | null = '#a8332c') {
    return this.em([0, 0, 0], () => {
      const casco: [number, number][] = [[-.95, .55], [-.85, .12], [-.55, 0], [.6, 0], [1.02, .5], [.5, .36], [-.4, .36], [-.5, .62]];
      this.chapa('#6f4629', casco, [0, 0, 0], 0, .5); this.chapa('#8c5d38', [[-.95, .55], [-.5, .62], [-.42, .8], [-.98, .8]], [0, 0, 0], 0, .46); this.bloco('#b98d5c', [0, .34, 0], [1, .03, .42]);
      for (const [mx, h, w] of [[.42, 1.35, .62], [-.12, 1.6, .74], [-.66, 1.25, .5]] as const) { this.cilindro('#5a3c26', [mx, .3, 0], .028, h, .02, 6); this.em([mx + .05, .62, 0], () => { this.bloco('#f2e6cc', [0, 0, 0], [.03, h * .58, w]); this.bloco('#f2e6cc', [.03, h * .09, 0], [.03, h * .4, w * .84]); if (cruz) { this.bloco(cruz, [.05, h * .1, 0], [.02, h * .38, .07]); this.bloco(cruz, [.05, h * .26, 0], [.02, .07, w * .5]); } }); }
      this.viga('#5a3c26', [.9, .45, 0], [1.4, .78, 0], .025); this.bloco('#a8332c', [-.12, 1.9, 0], [.02, .09, .2]);
    }, 0, esc);
  }
  vapor(esc = 1, c = '#3d4348') { return this.em([0, 0, 0], () => { this.chapa(c, [[-1.4, .45], [-1.25, 0], [1.1, 0], [1.5, .5], [-1.4, .5]], [0, 0, 0], 0, .55); this.bloco('#a8332c', [-.05, 0, 0], [2.3, .07, .56]); this.bloco('#e8dcc4', [-.1, .5, 0], [1.6, .22, .42]); this.bloco('#e8dcc4', [.25, .72, 0], [.6, .2, .36]); for (const i of [-.5, -.05]) { this.cilindro('#8c2f3b', [i, .7, 0], .1, .55, .1, 10); this.cilindro(TINTA.preto, [i, 1.2, 0], .105, .08, .105, 10); } this.fumaca([-.5, 1.4, 0], '#7a746e', .7, 4); }, 0, esc); }
  encouracado(esc = 1) { return this.em([0, 0, 0], () => { const c = '#7c868c'; this.chapa('#5e686e', [[-1.7, .34], [-1.55, 0], [1.4, 0], [1.9, .42], [-1.7, .38]], [0, 0, 0], 0, .55); this.bloco(c, [-.1, .38, 0], [1.3, .24, .4]); this.bloco(c, [.1, .62, 0], [.4, .5, .3]); this.cilindro(TINTA.ferro, [-.45, .6, 0], .11, .55); for (const [i, s] of [[1, 1], [-1.15, -1]] as const) { this.cilindro(c, [i, .38, 0], .22, .16); for (const j of [-.07, .07]) this.viga(TINTA.ferro, [i, .5, j], [i + s * .55, .56, j], .028); } }, 0, esc); }
  canoa(esc = 1, c: string = TINTA.madeira, remadores = 2, o: Pessoa = {}) { return this.em([0, 0, 0], () => { this.chapa(c, [[-.8, .2], [-.6, 0], [.6, 0], [.85, .22], [.6, .13], [-.6, .13]], [0, 0, 0], 0, .26); for (let i = 0; i < remadores; i++) { const x = (i - (remadores - 1) / 2) * .42; this.pessoa([x, .06, 0], { sentada: true, esc: .8, rot: Math.PI / 2, ...o }); this.viga(TINTA.madeiraClara, [x, .4, .1], [x - .1, 0, .34], .014); } }, 0, esc); }
  trem(vagoes = 3, esc = 1, c = '#33383c', carga?: string) { return this.em([0, 0, 0], () => { this.bloco('#5b2f2a', [0, .12, 0], [1.1, .1, .36]); this.viga(c, [-.3, .38, 0], [.55, .38, 0], .17, 12); this.bloco('#7c2f32', [-.42, .2, 0], [.36, .52, .38]); this.bloco(c, [-.42, .72, 0], [.46, .05, .46]); this.cilindro(c, [.38, .5, 0], .055, .3, .08); this.fumaca([.38, .85, 0], '#cfc7bb', .6, 5); for (let v = 0; v <= vagoes; v++) for (const i of [-.3, .05, .38]) for (const s of [-.17, .17]) this.cilindro(TINTA.ferro, [i - v * 1.05, .1, s], .1, .04, .1, 10, [Math.PI / 2, 0, 0]); for (let v = 1; v <= vagoes; v++) { this.bloco(carga ? '#6e5138' : '#8a5a35', [-v * 1.05, .2, 0], [.92, carga ? .22 : .44, .36]); if (carga) for (let i = 0; i < 4; i++) this.esfera(carga, [-v * 1.05 - .33 + i * .22, .44, 0], .13, [1, .8, 1.1], 1); else { this.bloco('#5a3c26', [-v * 1.05, .64, 0], [.98, .05, .42]); } } }, 0, esc); }
  trilhos(a: readonly [number, number], b: readonly [number, number]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / .28); return this.em([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], () => { for (let i = 0; i < n; i++) this.bloco(TINTA.madeira, [(i / (n - 1) - .5) * l, 0, 0], [.09, .03, .52]); for (const s of [-.17, .17]) this.bloco(TINTA.aco, [0, .03, s], [l, .035, .03]); }, Math.atan2(-(b[1] - a[1]), b[0] - a[0])); }
  tanque(esc = 1, c = '#66704f') { return this.em([0, 0, 0], () => { for (const s of [-.3, .3]) { this.bloco('#3e423a', [0, .02, s], [1.3, .24, .2]); for (let i = 0; i < 5; i++) this.cilindro('#5a6054', [-.48 + i * .24, .11, s + Math.sign(s) * .06], .09, .1, .09, 9, [Math.PI / 2, 0, 0]); } this.bloco(c, [0, .2, 0], [1.2, .2, .5]); this.bloco(c, [-.08, .4, 0], [.6, .2, .42]); this.viga(TINTA.ferro, [.2, .5, 0], [.98, .55, 0], .035); }, 0, esc); }
  carro(c = '#7a2b33', esc = 1) { return this.em([0, 0, 0], () => { this.bloco(c, [0, .1, 0], [.9, .18, .4]); this.bloco(c, [-.06, .28, 0], [.46, .18, .36]); this.bloco('#9fb7bd', [-.06, .3, 0], [.38, .12, .375]); for (const i of [-.28, .28]) for (const s of [-.2, .2]) this.cilindro(TINTA.preto, [i, .06, s], .09, .05, .09, 10, [Math.PI / 2, 0, 0]); }, 0, esc); }
  caminhao(c = '#5a6b4a', carga: string = TINTA.madeiraClara, esc = 1) { return this.em([0, 0, 0], () => { this.bloco(c, [.5, .14, 0], [.4, .44, .46]); this.bloco('#9fb7bd', [.68, .36, 0], [.05, .16, .4]); this.bloco('#4c4740', [-.1, .12, 0], [1.1, .06, .46]); this.bloco(carga, [-.2, .18, 0], [.9, .42, .48]); for (const i of [-.45, -.15, .48]) for (const s of [-.24, .24]) this.cilindro(TINTA.preto, [i, .04, s], .1, .06, .1, 10, [Math.PI / 2, 0, 0]); }, 0, esc); }
  carroca(carga = '#c9b38a', esc = 1) { return this.em([0, 0, 0], () => { this.bloco(TINTA.madeiraClara, [-.3, .26, 0], [.9, .07, .5]); for (const s of [-.24, .24]) this.bloco(TINTA.madeira, [-.3, .3, s], [.9, .14, .03]); this.anel(TINTA.madeira, [-.3, .21, .3], .19, .03, [0, 0, 0]); this.anel(TINTA.madeira, [-.3, .21, -.3], .19, .03, [0, 0, 0]); for (let i = 0; i < 4; i++) this.esfera(carga, [-.6 + i * .2, .42, i % 2 ? .1 : -.1], .15, [1, .8, 1], 1); this.em([.55, 0, 0], () => this.cavalo('#7a5638')); }, 0, esc); }
  cavalo(c = '#6e4a30', cavaleiro?: Pessoa) { this.esfera(c, [0, .42, 0], .19, [1.5, .85, .8]); for (const i of [-.17, .17]) for (const s of [-.07, .07]) this.viga(c, [i, .36, s], [i + .02, 0, s], .03); this.viga(c, [.2, .48, 0], [.37, .74, 0], .075, 6, .06); this.viga(c, [.35, .74, 0], [.53, .66, 0], .055, 6, .04); this.viga('#33251b', [-.28, .48, 0], [-.4, .2, 0], .03); if (cavaleiro) this.pessoa([0, .47, 0], { ...cavaleiro, sentada: true, rot: Math.PI / 2 }); return this; }
  camelo(c = '#c29a62') { this.esfera(c, [0, .55, 0], .2, [1.45, .85, .8]); this.esfera(c, [0, .74, 0], .12, [1, 1.1, .8]); for (const i of [-.2, .2]) for (const s of [-.07, .07]) this.viga(c, [i, .5, s], [i, 0, s], .027); this.viga(c, [.24, .55, 0], [.44, .9, 0], .05); this.viga(c, [.42, .9, 0], [.58, .87, 0], .045); this.bloco('#a8433a', [0, .6, 0], [.24, .1, .36]); return this; }
  boi(c = '#e6dccb') { this.esfera(c, [0, .36, 0], .2, [1.55, .9, .85]); for (const i of [-.2, .2]) for (const s of [-.08, .08]) this.viga(c, [i, .3, s], [i, 0, s], .035); this.esfera(c, [.36, .44, 0], .11, [1.2, 1, .9]); for (const s of [-1, 1]) this.viga('#efe7d5', [.36, .52, s * .06], [.42, .64, s * .16], .018); return this; }
  aviao(esc = 1, c = '#8a939b', biplano = false) { return this.em([0, 0, 0], () => { this.viga(c, [-.8, 0, 0], [.7, 0, 0], .07, 8, .13); this.bloco(c, [.15, -.02, 0], [.36, .035, 2]); if (biplano) { this.bloco(c, [.15, .36, 0], [.36, .035, 2]); for (const s of [-.7, .7]) this.viga(TINTA.madeira, [.15, 0, s], [.15, .37, s], .018); } this.bloco(c, [-.72, .02, 0], [.22, .03, .7]); this.bloco(c, [-.74, .02, 0], [.24, .3, .035]); this.girar(() => { this.bloco('#4a3322', [0, -.32, 0], [.02, .64, .07]); }, [.74, 0, 0], 22, 'x'); }, 0, esc); }
  helicoptero(esc = 1, c = '#5f6b4c') { return this.em([0, 0, 0], () => { this.esfera(c, [.1, 0, 0], .26, [1.5, 1, .9]); this.viga(c, [-.2, .05, 0], [-1.1, .14, 0], .07, 6, .03); this.bloco('#9fb7bd', [.36, 0, 0], [.16, .18, .3]); this.girar(() => { this.bloco('#3b3d3a', [0, 0, 0], [2.1, .02, .08]); this.bloco('#3b3d3a', [0, 0, 0], [.08, .02, 2.1]); }, [.05, .32, 0], 18); for (const s of [-.18, .18]) this.viga(TINTA.ferro, [-.25, -.3, s], [.4, -.3, s], .018); }, 0, esc); }
  foguete(esc = 1, listras = '#a8332c') { return this.em([0, 0, 0], () => { this.cilindro('#efe9dc', [0, .25, 0], .24, 1.7, .22, 14); this.cilindro(listras, [0, .8, 0], .245, .14, .24, 14); this.cone(listras, [0, 1.95, 0], .22, .6, 14); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283; this.bloco(listras, [Math.cos(a) * .28, .1, Math.sin(a) * .28], [.26, .42, .04], [0, -a, 0]); } }, 0, esc); }
  missil(esc = 1, c = '#6b7352') { return this.em([0, 0, 0], () => { this.cilindro(c, [0, 0, 0], .11, 1.5, .11, 10); this.cone('#b04036', [0, 1.5, 0], .11, .36, 10); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283; this.bloco(TINTA.ferro, [Math.cos(a) * .15, 0, Math.sin(a) * .15], [.15, .22, .025], [0, -a, 0]); } }, 0, esc); }
  satelite(esc = 1) { return this.em([0, 0, 0], () => { this.esfera('#cfd5d8', [0, 0, 0], .3, [1, 1, 1], 2); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) this.viga('#aeb6ba', [-.1, a * .1, b * .1], [-1.3, a * .5, b * .5], .014); }, 0, esc); }

  // ---- Mapa em relevo, com a costa real (Natural Earth, domínio público).
  /** Guarda o recorte do último `mapa` para `geo` converter longitude e latitude. */
  private recorte = { o: -180, s: -60, fx: 1, fz: 1, cx: 0, cz: 0 };
  /**
   * Relevo do recorte pedido. As fronteiras são as de hoje: serve para situar
   * regiões, não para afirmar limites de outra época. Quando um ato pinta
   * países, o rótulo dele diz a que se refere.
   */
  protected medidaDoMapa: [number, number] | null = null;
  mapa(o: { oeste: number; leste: number; sul: number; norte: number; largura?: number; terra?: string; destaque?: readonly { paises: readonly string[]; cor: string; alto?: number }[] }) {
    const L = o.largura ?? 12, cosm = Math.cos((o.sul + o.norte) / 2 * grau), gx = o.leste - o.oeste, gz = o.norte - o.sul;
    const fx = L / gx, fz = fx / Math.max(.45, cosm); this.recorte = { o: o.oeste, s: o.norte, fx, fz, cx: L / 2, cz: gz * fz / 2 };
    this.medidaDoMapa = [L, gz * fz]; this.bloco('#6f4d32', [0, -.42, 0], [L + .7, .3, gz * fz + .7]); this.bloco('#3f7488', [0, -.13, 0], [L + .3, .13, gz * fz + .3]);
    const dados = mundo as Record<string, number[][]>;
    const onde = new Map<string, { cor: string; alto?: number }>(); for (const d of o.destaque ?? []) for (const p of d.paises) { if (!dados[p]) throw new Error(`País fora do mapa: ${p}`); onde.set(p, d); }
    for (const [nome, aneis] of Object.entries(dados)) {
      const d = onde.get(nome);
      for (const anel of aneis) {
        const pts: [number, number][] = []; for (let i = 0; i < anel.length; i += 2) pts.push([anel[i], anel[i + 1]]);
        if (pts.some(([a], i) => i > 0 && Math.abs(a - pts[i - 1][0]) > 180)) continue; // Fiji cruza o antimeridiano e virava uma faixa atravessando o mapa.
        const corte = recortar(pts, o.oeste, o.leste, o.sul, o.norte); if (corte.length < 3) continue;
        const g = new THREE.ExtrudeGeometry(new THREE.Shape(corte.map(([a, b]) => { const [x, , z] = this.geo(a, b); return new THREE.Vector2(x, -z); })), { depth: d ? d.alto ?? .22 : .1, bevelEnabled: false });
        g.rotateX(-Math.PI / 2); this.por(g, d?.cor ?? o.terra ?? '#d6c39a', [0, 0, 0]);
      }
    }
    return this;
  }
  /** Ponto da cena para uma longitude e latitude do último `mapa`. */
  geo(lon: number, lat: number, y = .12): Trio { const r = this.recorte; return [(lon - r.o) * r.fx - r.cx, y, (r.s - lat) * r.fz - r.cz]; }
  alfinete(lon: number, lat: number, c: string = TINTA.vinho, h = .5) { const [x, , z] = this.geo(lon, lat); this.cilindro('#5a4a3a', [x, .08, z], .018, h, .018, 5); return this.esfera(c, [x, h + .1, z], .1); }

  private fechar(g: THREE.Object3D) {
    if (this.solido.pos.length) g.add(this.solido.malha(this.mat.solido, true));
    if (this.luminoso.pos.length) g.add(this.luminoso.malha(this.mat.luz, false));
    if (this.veu.pos.length) g.add(this.veu.malha(this.mat.veu, false));
    this.tri += (this.solido.pos.length + this.luminoso.pos.length + this.veu.pos.length) / 9;
  }
  pronto(): CenaMontada {
    this.fechar(this.raiz);
    const lista = this.atualizacoes;
    return { grupo: this.raiz, triangulos: this.tri, atualizar: (t, p) => { for (const f of lista) f(t, p); } };
  }
}

/** Recorte de polígono pela moldura do mapa (Sutherland–Hodgman). */
function recortar(pts: [number, number][], o: number, l: number, s: number, n: number) {
  const lados: [number, number, 1 | -1][] = [[0, o, 1], [0, l, -1], [1, s, 1], [1, n, -1]];
  let saida = pts;
  for (const [eixo, lim, sinal] of lados) {
    const ent = saida; saida = [];
    for (let i = 0; i < ent.length; i++) {
      const a = ent[(i + ent.length - 1) % ent.length], b = ent[i], da = (a[eixo] - lim) * sinal, db = (b[eixo] - lim) * sinal;
      if (da >= 0 !== db >= 0) { const u = da / (da - db); saida.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
      if (db >= 0) saida.push(b);
    }
    if (!saida.length) return saida;
  }
  return saida;
}
