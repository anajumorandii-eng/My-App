import * as THREE from 'three';
import mundo from './mundo.json';
import { FEITO, LADO_DA_TRAMA, NO_CHAO, bafo, comFolhas, comOndas, comTrama } from './materia';
import { BICHO, PARTE, molde, type Molde } from './gente';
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
  pedra: '#cbbfa6', pedraEscura: '#8d8371', marmore: '#efe7d6', tijolo: '#a8553a', telha: '#a9664c', palha: '#d0a85c', madeira: '#755a43', madeiraClara: '#a3835f',
  folha: '#5f8a4a', folhaEscura: '#3b6440', tronco: '#6f5d4c', ferro: '#4a4e54', aco: '#8a939b', ouro: '#d9a441', vinho: '#8c2f3b', azul: '#3f6c94', verde: '#4f7f58',
  areia: '#dcc192', terra: '#8b6a48', lama: '#6e5a45', neve: '#eef2f4', agua: '#4d8ba0', papel: '#f3e9d2', preto: '#2c2a2b', branco: '#f7f3ea', cinza: '#9b9a94', reboco: '#e6d6b8',
} as const;

export { FEITO };
/** Cor que já diz o material, para a cena não repetir. */
const PELA_COR = new Map<string, number>([
  [TINTA.telha, 1], [TINTA.pedra, 2], [TINTA.pedraEscura, 2], [TINTA.madeira, 3], [TINTA.madeiraClara, 3], [TINTA.tronco, 15], ['#5a3c26', 3], ['#6b4128', 3], ['#6d4d33', 3], ['#7a4f31', 3],
  [TINTA.palha, 4], [TINTA.folha, 5], [TINTA.folhaEscura, 5], [TINTA.reboco, 6], [TINTA.marmore, 16], [TINTA.ferro, 17], [TINTA.aco, 17], [TINTA.ouro, 17], ['#c9a34a', 17], [TINTA.tijolo, 10], ['#9d5f48', 10], ['#8d6b52', 10], ['#7c5a45', 10],
]);

interface Balanco { y: number; forca: number; fase: number }

/** Eixos da face: a trama segue a parede para onde ela estiver virada. */
const _n3 = new THREE.Matrix3(), _n = new THREE.Vector3(), _u = new THREE.Vector3(), _v = new THREE.Vector3(), CIMA = new THREE.Vector3(0, 1, 0);

const CANTOS = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]] as const;
class Lote {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly cor: number[] = [];
  readonly mov: number[] = [];
  readonly tela: number[] = [];
  /** `mov` leva ao shader quanto cada vértice balança e em que compasso. */
  add(geo: THREE.BufferGeometry, m: THREE.Matrix4, hex: string, variacao: number, b: Balanco | null = null, tinge?: (x: number, y: number, z: number, c: THREE.Color) => void, feito = 0) {
    // Antes de separar as faces: depois, cada uma teria a própria normal e o relevo sairia lapidado.
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const g = geo.index ? geo.toNonIndexed() : geo;
    this.telas(g, m, feito);
    // Espelhar a peça inverteria as faces; por isso o kit nunca usa escala negativa.
    g.applyMatrix4(m);
    const a = g.attributes.position.array, n = g.attributes.normal.array;
    cor.set(hex); if (variacao) cor.offsetHSL(0, 0, variacao);
    for (let i = 0; i < a.length; i += 3) {
      if (tinge) { cor.set(hex); tinge(a[i], a[i + 1], a[i + 2], cor); }
      this.pos.push(a[i], a[i + 1], a[i + 2]); this.nor.push(n[i], n[i + 1], n[i + 2]); this.cor.push(cor.r, cor.g, cor.b);
      const h = b ? Math.max(0, a[i + 1] - b.y) : 0; this.mov.push(b ? b.forca * h * Math.sqrt(h) : 0, b ? b.fase : 0, feito);
    }
    g.dispose(); if (g !== geo) geo.dispose();
  }
  /** Corpo pronto: `tom` dá a cor e o material de cada parte. */
  corpo(g: Molde, m: THREE.Matrix4, tom: (parte: number) => { c: THREE.Color; feito: number }, b: Balanco | null) {
    const e = m.elements, esc = Math.hypot(e[0], e[1], e[2]) || 1, tons = new Map<number, { c: THREE.Color; feito: number }>();
    for (let t = 0; t < g.parte.length; t++) {
      const parte = g.parte[t]; let q = tons.get(parte); if (!q) tons.set(parte, q = tom(parte));
      for (let k = 0; k < 3; k++) {
        const i = g.tri[t * 3 + k], x = g.pos[i * 3], y = g.pos[i * 3 + 1], z = g.pos[i * 3 + 2], nx = g.nor[i * 3], ny = g.nor[i * 3 + 1], nz = g.nor[i * 3 + 2];
        const py = e[1] * x + e[5] * y + e[9] * z + e[13], luz = .3 + .7 * g.ceu[i];
        this.pos.push(e[0] * x + e[4] * y + e[8] * z + e[12], py, e[2] * x + e[6] * y + e[10] * z + e[14]);
        this.nor.push((e[0] * nx + e[4] * ny + e[8] * nz) / esc, (e[1] * nx + e[5] * ny + e[9] * nz) / esc, (e[2] * nx + e[6] * ny + e[10] * nz) / esc);
        this.cor.push(q.c.r * luz, q.c.g * luz, q.c.b * luz); this.tela.push((x + z) * esc / .1, y * esc / .1);
        const h = b ? Math.max(0, py - b.y) : 0; this.mov.push(b ? b.forca * h * Math.sqrt(h) : 0, b ? b.fase : 0, q.feito);
      }
    }
  }
  /** Um ramo em cartão: centro, eixo largo, eixo alto, normal da copa e cela do atlas. */
  cartao(c: THREE.Vector3, u: THREE.Vector3, v: THREE.Vector3, n: THREE.Vector3, cela: number, tom: THREE.Color, sombra: number, b: Balanco | null) {
    const x0 = (cela % 4) / 4, y1 = 1 - Math.floor(cela / 4) / 2;
    for (const [a, d] of CANTOS) {
      const y = c.y + u.y * a + v.y * d, k = d < 0 ? sombra : 1;
      this.pos.push(c.x + u.x * a + v.x * d, y, c.z + u.z * a + v.z * d); this.nor.push(n.x, n.y, n.z); this.cor.push(tom.r * k, tom.g * k, tom.b * k);
      this.tela.push(x0 + (a + 1) / 8, y1 - .5 + (d + 1) / 4);
      const h = b ? Math.max(0, y - b.y) : 0; this.mov.push(b ? b.forca * h * Math.sqrt(h) : 0, b ? b.fase + a : 0, 0);
    }
  }
  /** Onde a foto cai em cada vértice, no tamanho real da peça e antes do giro dela. */
  private telas(g: THREE.BufferGeometry, m: THREE.Matrix4, feito: number) {
    const p = g.attributes.position.array, uv = g.attributes.uv?.array, e = m.elements, l = LADO_DA_TRAMA[feito] ?? 1, par = (g as { parameters?: Record<string, number> }).parameters ?? {};
    const ex = Math.hypot(e[0], e[1], e[2]) / l, ey = Math.hypot(e[4], e[5], e[6]) / l, ez = Math.hypot(e[8], e[9], e[10]) / l;
    // Cada peça começa em outro ponto da foto; duas portas iguais lado a lado denunciavam a cópia.
    const solto = NO_CHAO.has(feito) ? 0 : Math.abs(Math.sin(e[12] * 12.99 + e[13] * 37.7 + e[14] * 78.2)) * 7, madeira = feito === FEITO.madeira;
    if (g.type === 'CylinderGeometry' && uv && par.height) {
      const volta = Math.max(1, Math.round(Math.PI * 2 * Math.max(par.radiusTop, par.radiusBottom) * ex * 2)) / 2, alto = par.height * (ey > 0 ? ey : 1);
      for (let i = 0, j = 0; i < p.length; i += 3, j += 2) { const u = uv[j] * volta + solto, v = uv[j + 1] * alto + solto; this.tela.push(madeira ? v : u, madeira ? u : v); }
      return;
    }
    // Veio de madeira acompanha o lado comprido da tábua.
    const deitada = madeira && g.type === 'BoxGeometry' && (par.height * ey > Math.max(par.width * ex, par.depth * ez));
    const funda = madeira && g.type === 'BoxGeometry' && par.depth * ez > par.width * ex;
    for (let i = 0; i < p.length; i += 9) {
      _u.set(p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]); _v.set(p[i + 6] - p[i], p[i + 7] - p[i + 1], p[i + 8] - p[i + 2]); _n.crossVectors(_u, _v).normalize();
      // Terra num barranco em pé: projetada de cima, a foto esticava em listras de madeira.
      const chato = Math.abs(_n.y) > (NO_CHAO.has(feito) ? .3 : .96);
      if (chato) { _u.set(1, 0, 0); _v.set(0, 0, 1); } else { _u.crossVectors(CIMA, _n).normalize(); _v.crossVectors(_n, _u); }
      for (let k = 0; k < 9; k += 3) {
        const x = p[i + k] * ex, y = p[i + k + 1] * ey, z = p[i + k + 2] * ez, u = x * _u.x + y * _u.y + z * _u.z + solto, v = x * _v.x + y * _v.y + z * _v.z + solto;
        if (chato ? funda : deitada) this.tela.push(v, u); else this.tela.push(u, v);
      }
    }
  }
  malha(material: THREE.Material, sombra: boolean) {
    // Normal em 1 byte e cor em 2: a cena cheia de gente cai para metade da memória no iPad.
    const g = new THREE.BufferGeometry(), n = this.pos.length / 3, nor = new Int8Array(n * 4), tom = new Uint16Array(n * 4);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { nor[i * 4 + k] = Math.round(this.nor[i * 3 + k] * 127); tom[i * 4 + k] = Math.round(Math.min(1, Math.max(0, this.cor[i * 3 + k])) * 65535); }
    for (let i = 0; i < n; i++) tom[i * 4 + 3] = 65535;
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor, 4), 3, 0, true));
    g.setAttribute('color', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(tom, 4), 3, 0, true));
    g.setAttribute('mov', new THREE.Float32BufferAttribute(this.mov, 3));
    g.setAttribute('tela', new THREE.Float32BufferAttribute(this.tela, 2));
    const m = new THREE.Mesh(g, material); m.castShadow = sombra; m.receiveShadow = sombra;
    return m;
  }
}

export interface MateriaisDoKit { solido: THREE.Material; folhagem: THREE.Material; luz: THREE.Material; agua: THREE.Material; veu: THREE.Material; fumo: THREE.Material; chama: THREE.Material; tempo: { value: number }; /** Quanta luz do dia bate na fumaça. */ claro: { value: THREE.Color } }
export function criarMateriais(): MateriaisDoKit {
  const tempo = { value: 0 }, claro = { value: new THREE.Color('#fff') };
  return {
    tempo,
    solido: comTrama(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0 }), tempo),
    folhagem: comFolhas(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide, alphaTest: .42 }), tempo),
    luz: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    agua: comOndas(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .08, metalness: 0, transparent: true, envMapIntensity: 1.6 }), tempo),
    claro, fumo: bafo(tempo, claro, false), chama: bafo(tempo, claro, true),
    veu: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, transparent: true, opacity: .5, depthWrite: false }),
  };
}

export interface Pessoa {
  cor?: string; calca?: string; pele?: string; rot?: number; esc?: number;
  /** A cavalo. */ montado?: boolean; /** Andando. */ andando?: boolean; cabelo?: 'longo'; descalco?: boolean; farda?: boolean; /** Uma cor só, do pé ao cabelo. */ estatua?: boolean;
  chapeu?: 'capacete' | 'cartola' | 'turbante' | 'palha' | 'coroa' | 'elmo' | 'mitra' | 'quepe' | 'boina' | 'capuz' | 'cocar' | 'tricornio' | 'lenco';
  mao?: 'lanca' | 'fuzil' | 'enxada' | 'livro' | 'cruz' | 'cartaz' | 'tocha' | 'espada' | 'mala' | 'saco' | 'martelo' | 'bandeira';
  corMao?: string; tunica?: boolean; /** Saia comprida: cor. */ saia?: string; barba?: boolean; sentada?: boolean; braco?: 'alto' | 'baixo';
}

export class KitBase {
  readonly raiz = new THREE.Group();
  protected readonly atualizacoes: Atualizar[] = [];
  protected solido = new Lote();
  protected folhagem = new Lote();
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
  protected get feitoAtual() { return this.feito ?? 0; }
  /** Tudo o que `fn` desenha é feito desse material, seja qual for a cor. */
  com(material: keyof typeof FEITO, fn: () => void) { const antes = this.feito; this.feito = FEITO[material]; try { fn(); } finally { this.feito = antes; } return this; }
  /** No horizonte as peças são simples; o detalhe fino fica para perto da câmera. */
  protected longe = false;
  /** No meio da multidão cada corpo ocupa poucos pixels: molde simples. */
  protected turma = false;
  private inteiros = 0;
  protected get topo() { return this.pilha[this.pilha.length - 1]; }

  /** Desenha `fn` num lugar da cena, com giro e tamanho próprios. */
  em(pos: Trio, fn: () => void, rot = 0, esc = 1) {
    this.pilha.push(this.topo.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)), new THREE.Vector3(esc, esc, esc))));
    try { fn(); } finally { this.pilha.pop(); }
    return this;
  }

  por(geo: THREE.BufferGeometry, hex: string, pos: Trio, rot: Trio = [0, 0, 0], esc: Trio = [1, 1, 1], lote: Lote = this.solido) {
    _m.compose(_p.set(...pos), _q.setFromEuler(_e.set(...rot)), _s.set(...esc)).premultiply(this.topo);
    lote.add(geo, _m, hex, lote === this.solido ? this.sorte(-.025, .025) : 0, this.balanco, undefined, this.feito ?? PELA_COR.get(hex) ?? 0);
    return this;
  }

  // ---- Formas. `y` é sempre a base da peça, para empilhar sem conta de meio.
  bloco(c: string, [x, y, z]: Trio, [w, h, d]: Trio, rot: Trio = [0, 0, 0]) { return this.por(new THREE.BoxGeometry(w, h, d), c, [x, y + h / 2, z], rot); }
  cilindro(c: string, [x, y, z]: Trio, r: number, h: number, topo = r, lados = 10, rot: Trio = [0, 0, 0]) { if (lados > 6 && !this.longe) lados = Math.max(lados, r > .25 ? 24 : r > .06 ? 16 : lados); return this.por(new THREE.CylinderGeometry(topo, r, h, lados), c, [x, y + h / 2, z], rot); }
  cone(c: string, p: Trio, r: number, h: number, lados = 8, giro = 0) { return this.cilindro(c, p, r, h, 0, lados, [0, giro, 0]); }
  esfera(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1], detalhe = 1) { if ((this.feito ?? PELA_COR.get(c)) === FEITO.folha && detalhe) return this.copa(c, p, r, esc); return this.por(new THREE.IcosahedronGeometry(r, detalhe && !this.longe ? r > .3 ? 5 : r > .09 ? 3 : 2 : detalhe), c, p, [0, 0, 0], esc); }
  /** Cela do atlas usada pela copa: folha larga, miúda, de pinheiro... */
  protected ramo = 0;
  private acaso = 1;
  /** Sorteio só da folhagem, para mais folhas não mudarem o resto do cenário de lugar. */
  private vento(a: number, b: number) { this.acaso = (this.acaso * 48271) % 2147483647; return a + (b - a) * this.acaso / 2147483647; }
  /** Copa de ramos: cartões virados para fora, mais escuros por dentro e por baixo. */
  copa(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1], ramo = this.ramo) {
    const n = Math.round((this.longe ? 9 : 20) * Math.min(2.6, Math.max(.45, r * 3)) * Math.min(2.4, Math.cbrt(esc[0] * esc[1] * esc[2]) ** 2)), t = new THREE.Color(), centro = new THREE.Vector3(), d = new THREE.Vector3(), nn = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), m = this.topo, e = Math.hypot(m.elements[0], m.elements[1], m.elements[2]);
    this.acaso = 1 + Math.floor(Math.abs(Math.sin(m.elements[12] * 91.7 + m.elements[14] * 47.3 + p[0] * 17 + p[1] * 29 + p[2] * 41)) * 2e9);
    for (let i = 0; i < n; i++) {
      const y = 1 - 2 * (i + .5) / n, a = i * 2.39996 + this.vento(0, .7), k = Math.sqrt(1 - y * y); d.set(Math.cos(a) * k, y, Math.sin(a) * k);
      centro.set(p[0] + d.x * r * esc[0] * .68, p[1] + d.y * r * esc[1] * .68, p[2] + d.z * r * esc[2] * .68).applyMatrix4(m);
      nn.copy(d).applyMatrix3(_n3.setFromMatrix4(m)).normalize(); const s = r * e * this.vento(.5, .74) * (n < 12 ? 1.25 : 1);
      u.set(this.vento(-1, 1), this.vento(-1, 1), this.vento(-1, 1)).addScaledVector(nn, 1.1).normalize(); v.set(this.vento(-.6, .6), 1, this.vento(-.6, .6)); v.addScaledVector(u, -v.dot(u)).normalize(); u.crossVectors(v, u);
      nn.y += .35; nn.normalize(); t.set(c).multiplyScalar((.62 + .38 * (d.y * .5 + .5)) * this.vento(.78, 1.12));
      this.folhagem.cartao(centro, u.multiplyScalar(s), v.multiplyScalar(s), nn, ramo, t, .82, this.balanco);
    }
    return this;
  }
  /** Planta de pé feita de cartões cruzados: capim, cana, espiga, samambaia. */
  touca(c: string, [x, y, z]: Trio, w: number, h: number, ramo: number, folhas = 2, base = .5) {
    const m = this.topo, e = Math.hypot(m.elements[0], m.elements[1], m.elements[2]), t = new THREE.Color(c), p = new THREE.Vector3(x, y, z).applyMatrix4(m), f = Math.abs(Math.sin(p.x * 12.9 + p.z * 78.2)) * 6.28; t.multiplyScalar(.86 + .28 * Math.abs(Math.sin(p.x * 31 + p.z * 17)));
    for (let i = 0; i < folhas; i++) { const a = f + i * Math.PI / folhas, u = new THREE.Vector3(Math.cos(a) * w * e / 2, 0, Math.sin(a) * w * e / 2), v = new THREE.Vector3(Math.sin(f * 7) * h * .09, h * e / 2, Math.cos(f * 5) * h * .09); this.folhagem.cartao(new THREE.Vector3(p.x, p.y + h * e / 2, p.z), u, v, new THREE.Vector3(Math.sin(f) * .25, .95, Math.cos(f) * .25).normalize(), ramo, t, base, this.balanco); }
    return this;
  }
  anel(c: string, p: Trio, r: number, tubo: number, rot: Trio = [Math.PI / 2, 0, 0], arco = Math.PI * 2) { return this.por(new THREE.TorusGeometry(r, tubo, 8, 28, arco), c, p, rot); }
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
    const g = new THREE.Group(), s = [this.solido, this.folhagem, this.luminoso, this.veu] as const, pai = this.pai, pilha = this.pilha;
    // O grupo nasce onde a pilha está; dentro dele a pilha recomeça do zero.
    const base = new THREE.Group(); base.applyMatrix4(this.topo); pai.add(base); base.add(g);
    this.solido = new Lote(); this.folhagem = new Lote(); this.luminoso = new Lote(); this.veu = new Lote(); this.pai = g; this.pilha = [new THREE.Matrix4()]; const solto = this.balanco; this.balanco = null;
    try { fn(); this.fechar(g); } finally { [this.solido, this.folhagem, this.luminoso, this.veu] = s; this.pai = pai; this.pilha = pilha; this.balanco = solto; }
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
  /** Um rolo de fumaça ou uma labareda, sempre de frente para quem vê. */
  bafo(c: string, p: Trio, r: number, fogo = false, semente = .5) {
    const v = new THREE.Vector3(...p).applyMatrix4(this.topo), e = r * Math.hypot(this.topo.elements[0], this.topo.elements[1], this.topo.elements[2]), k = new THREE.Color(c), g = new THREE.BufferGeometry(), pos: number[] = [], canto: number[] = [], tom: number[] = [];
    for (const [a, b] of CANTOS) { pos.push(v.x, v.y, v.z); canto.push(a, b, e); tom.push(k.r, k.g, k.b, semente); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('canto', new THREE.Float32BufferAttribute(canto, 3)); g.setAttribute('tom', new THREE.Float32BufferAttribute(tom, 4));
    const m = new THREE.Mesh(g, fogo ? this.mat.chama : this.mat.fumo); m.frustumCulled = false; m.renderOrder = fogo ? 3 : 4; this.pai.add(m); this.tri += 2; return this;
  }
  fumaca(pos: Trio, c = '#8f8a83', forca = 1, n = 5) {
    const q = n + 4;
    for (let i = 0; i < q; i++) this.vivo(() => this.bafo(c, [0, 0, 0], .5 * forca, false, (i * .37) % 1), (g, t) => {
      const u = (t * .11 + i / q) % 1; g.position.set(pos[0] + u * u * 1.3 * forca + Math.sin(i * 3) * .05, pos[1] + u * 2.3 * forca, pos[2] + Math.cos(i * 5) * .08); g.scale.setScalar(Math.max(.01, (.3 + u * 1.1) * Math.min(1, u * 9) * Math.min(1, (1 - u) * 3.2)));
    });
    return this;
  }
  fogo(pos: Trio, r = .3, foco = true) {
    for (let i = 0; i < 3; i++) this.bafo('#ffffff', [pos[0] + (i - 1) * r * .42, pos[1] + r * (i === 1 ? 1.25 : .9), pos[2] + (i === 1 ? 0 : r * .2)], r * (i === 1 ? 1.35 : .98), true, i * .31 + .1);
    if (foco && !this.foco) this.foco = { em: [pos[0], pos[1] + .7, pos[2]], forca: 9, cor: '#ff9a48' };
    return this;
  }
  /** Clarões de artilharia em pontos fixos, repetidos. */
  explosao(pos: Trio, r = .6, fase = 0, ciclo = 4.2) {
    this.vivo(() => { for (const i of [0, 1, 2]) this.bafo('#ffffff', [(i - 1) * r * .4, r * .5, 0], r * 1.1, true, i * .3); for (let i = 0; i < 5; i++) this.bafo(i % 2 ? '#6a5a4c' : '#857566', [Math.cos(i * 1.3) * r * .5, r * (.3 + i * .22), Math.sin(i * 1.3) * r * .4], r * .85, false, i * .19); }, (g, t) => {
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
  morro(c: string, p: Trio, r: number, h: number) { return this.colina(c, p, r, h); }
  /** Encosta com vales e manchas de mata; a semiesfera lisa de antes lia como bolha. */
  colina(c: string, [x, y, z]: Trio, r: number, h: number, feito: number = FEITO.folha) {
    const n = this.longe ? 30 : 44, voltas = this.longe ? 9 : 13, f = this.sorte(0, 50), g = new THREE.ConeGeometry(r, h, n, voltas, true), p = g.attributes.position as THREE.BufferAttribute;
    const alto = (a: number, u: number) => .5 * Math.sin(a * 3 + f) + .32 * Math.sin(a * 5 - f * 1.7 + u * 3) + .18 * Math.sin(a * 9 + f * 2.3 - u * 7);
    for (let i = 0; i < p.count; i++) {
      const u = p.getY(i) / h + .5, a = Math.round(Math.atan2(p.getZ(i), p.getX(i)) / 6.28318 * n) / n * 6.28318, k = (1 - u) * r, v = alto(a, u), lado = Math.sin(Math.min(1, (1 - u) * 1.7) * Math.PI / 2);
      const d = 1 + .2 * v * lado, q = Math.min(1, (1 - u)); p.setXYZ(i, Math.cos(a) * k * d, h * (.5 + .5 * Math.cos(q * Math.PI)) * (1 + .16 * v * lado), Math.sin(a) * k * d);
    }
    g.deleteAttribute('normal'); g.computeVertexNormals();
    // A costura do cone tem dois vértices no mesmo lugar: sem somar as normais aparece um risco.
    const m = g.attributes.normal as THREE.BufferAttribute; for (let j = 0; j <= voltas; j++) { const a = j * (n + 1), b = a + n; _n.set(m.getX(a) + m.getX(b), m.getY(a) + m.getY(b), m.getZ(a) + m.getZ(b)).normalize(); m.setXYZ(a, _n.x, _n.y, _n.z); m.setXYZ(b, _n.x, _n.y, _n.z); }
    const base = new THREE.Color(c), escuro = new THREE.Color(c).multiplyScalar(.55);
    _m.compose(_p.set(x, y, z), _q.identity(), _s.set(1, 1, 1)).premultiply(this.topo);
    this.solido.add(g, _m, c, 0, null, (px, _py, pz, q) => { const t = Math.sin(px * 1.9 + f) * Math.cos(pz * 1.6 - f) + .6 * Math.sin(px * 4.3 - pz * 3.7); q.copy(base).lerp(escuro, feito === FEITO.folha ? suave(t * .5 + .45) : suave(t * .3 + .1) * .5); }, feito);
    return this;
  }
  montanha([x, y, z]: Trio, r = 1.6, h = 2.4, neve = true, c = '#8c8172') { return this.serra([x, y, z], r, h, neve ? '#f4f4f0' : null, c); }
  /** Monte de rocha com cristas; a neve pega só onde a encosta deixa. */
  serra([x, y, z]: Trio, r: number, h: number, neve: string | null, c: string) {
    const n = 26, voltas = 9, f = this.sorte(0, 50), g = new THREE.ConeGeometry(r, h, n, voltas, true), p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const u = p.getY(i) / h + .5, a = Math.atan2(p.getZ(i), p.getX(i)), crista = Math.abs(Math.sin(a * 2.5 + f + u * 1.4)) * .3 + Math.abs(Math.sin(a * 5 + f * 2 - u * 3)) * .16 + Math.abs(Math.sin(a * 11 + f + u * 9)) * .07;
      const k = (1 - u) * (.72 + crista) * r; p.setXYZ(i, Math.cos(a) * k, h * (u - .1 * crista * (1 - u) * 2) , Math.sin(a) * k);
    }
    g.deleteAttribute('normal'); g.computeVertexNormals();
    const base = new THREE.Color(c), alva = neve ? new THREE.Color(neve) : null, verde = new THREE.Color('#6f7d56');
    _m.compose(_p.set(x, y, z), _q.identity(), _s.set(1, 1, 1)).premultiply(this.topo); const y0 = _m.elements[13], alto = h * Math.hypot(_m.elements[4], _m.elements[5], _m.elements[6]);
    this.solido.add(g, _m, c, 0, null, (px, py, pz, q) => { const u = (py - y0) / alto; q.copy(base); if (u < .3) q.lerp(verde, (.3 - u) * 2.2); if (alva) q.lerp(alva, suave((u - .5 + .12 * Math.sin(px * 3.1) * Math.cos(pz * 2.7)) / .1)); }, FEITO.rocha);
    return this;
  }

  // ---- Natureza
  arvore([x, y, z]: Trio, e = 1, c: string = TINTA.folha) {
    return this.em([x, y, z], () => this.solto(.05, () => {
      const copa = (p: Trio, r: number) => this.copa(c, p, r * 1.18, [1, this.sorte(.8, .95), 1]);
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
  pinheiro([x, y, z]: Trio, e = 1, neve = false) {
    return this.em([x, y, z], () => this.solto(.02, () => {
      this.cilindro(TINTA.tronco, [0, 0, 0], .055, 1.15, .012, 7);
      const c = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Color(), m = this.topo, esc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]), andares = this.longe ? 6 : 10;
      for (let i = 0; i < andares; i++) { const k = i / (andares - 1), q = this.longe ? 5 : 8, r = .4 * (1 - k * .86); for (let j = 0; j < q; j++) {
        const a = (j + (i % 2) * .5) / q * 6.283 + i; c.set(Math.cos(a) * r * .55, .24 + k * .93, Math.sin(a) * r * .55).applyMatrix4(m); v.set(Math.cos(a), -.42 + k * .9, Math.sin(a)).normalize(); u.set(-Math.sin(a), 0, Math.cos(a)); n.set(Math.cos(a) * .7, .7, Math.sin(a) * .7).normalize();
        t.set(neve && (i + j) % 3 ? '#dfe8ea' : '#3f6243').multiplyScalar(.7 + .4 * k); this.folhagem.cartao(c, u.multiplyScalar(r * .62 * esc), v.multiplyScalar(r * .74 * esc), n, 2, t, .6, this.balanco);
      } }
    }), this.sorte(0, 6), e);
  }
  palmeira([x, y, z]: Trio, e = 1) {
    return this.em([x, y, z], () => this.solto(.04, () => {
      for (let i = 0; i < 6; i++) this.viga(i % 2 ? '#8a7458' : '#7c674d', [.16 * (i / 6) ** 1.6, i * .23, 0], [.16 * ((i + 1) / 6) ** 1.6, i * .23 + .235, 0], .05 - i * .004, 8, .062 - i * .005);
      const c = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Color(), m = this.topo, esc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]), q = this.longe ? 9 : 15;
      // Cada folha dobra em dois lances: sobe e depois cai.
      for (let i = 0; i < q; i++) { const a = i * 2.39996, sobe = .75 - (i / q) * 1.05, dx = Math.cos(a), dz = Math.sin(a); let px = .16, py = 1.36, pz = 0; for (const [l, inc, cela] of [[.42, sobe, 5], [.42, sobe - .85, 5]] as const) {
        v.set(dx * Math.cos(inc), Math.sin(inc), dz * Math.cos(inc)); c.set(px + v.x * l / 2, py + v.y * l / 2, pz + v.z * l / 2).applyMatrix4(m); px += v.x * l * .93; py += v.y * l * .93; pz += v.z * l * .93; u.set(-dz, 0, dx); n.set(dx * .3, .95, dz * .3).normalize();
        t.set(i % 2 ? '#64894a' : '#547c40').multiplyScalar(.8 + .3 * (1 - i / q)); this.folhagem.cartao(c, u.multiplyScalar(.27 * esc), v.multiplyScalar(l * .54 * esc), n, cela, t, .8, this.balanco); } }
      for (const a of [0, 2, 4]) this.esfera('#6b4a2c', [.16 + Math.cos(a) * .06, 1.3, Math.sin(a) * .06], .045, [1, 1.1, 1], 1);
    }), this.sorte(0, 6), e);
  }
  bosque(n: number, [x, z]: readonly [number, number], r: number, tipo: 'arvore' | 'pinheiro' | 'palmeira' = 'arvore') { for (let i = 0; i < n; i++) { const a = this.sorte(0, 6.28), d = Math.sqrt(this.sorte()) * r; this[tipo]([x + Math.cos(a) * d, 0, z + Math.sin(a) * d], this.sorte(.75, 1.25)); } return this; }
  /** Fileiras de plantação: trigo, cana, café, algodão. */
  lavoura(tipo: 'trigo' | 'cana' | 'cafe' | 'algodao' | 'soja' | 'milho' | 'mandioca', [x, z]: readonly [number, number], colunas: number, linhas: number, passo = .34) {
    const c = { trigo: '#d9b24f', cana: '#7fa04a', cafe: '#3f6a3d', algodao: '#6d8b52', soja: '#86a548', milho: '#6f9a45', mandioca: '#5f9150' }[tipo];
    for (let i = 0; i < colunas; i++) for (let j = 0; j < linhas; j++) {
      const px = x + (i - (colunas - 1) / 2) * passo, pz = z + (j - (linhas - 1) / 2) * passo;
      this.solto(.12, () => { if (tipo === 'cafe') { this.copa(c, [px, .16, pz], .19, [1, 1.1, 1]); for (const q of [0, 1, 2]) this.esfera('#a8332c', [px + Math.cos(q * 2.1) * .13, .14 + q * .05, pz + Math.sin(q * 2.1) * .13], .014, [1, 1, 1], 0); }
      else if (tipo === 'algodao') { this.touca(c, [px, 0, pz], .24, .24, 0, 2); for (const q of [0, 1, 2]) this.esfera('#f3efe4', [px + Math.cos(q * 2.2) * .07, .15 + q * .03, pz + Math.sin(q * 2.2) * .07], .026, [1, .9, 1], 1); }
      else if (tipo === 'milho') { const h = this.sorte(.58, .76); this.touca(c, [px, 0, pz], .36, h, 5, 2, .8); this.viga('#7f9a4a', [px, 0, pz], [px, h * 1.05, pz], .01, 4); this.esfera('#e3bd4a', [px + .035, h * .55, pz + .02], .028, [1, 2.2, 1], 1); this.esfera('#d8c48a', [px, h * 1.08, pz], .02, [1, 2.4, 1], 0); }
      else if (tipo === 'mandioca') { const h = this.sorte(.3, .4); for (const q of [0, 2.1, 4.2]) this.viga('#8a6a4a', [px, 0, pz], [px + Math.cos(q) * .07, h, pz + Math.sin(q) * .07], .011, 4); this.copa(c, [px, h + .02, pz], .16, [1.1, .6, 1.1]); }
      else if (tipo === 'soja') this.touca(c, [px, 0, pz], .3, .22, 0, 2);
      else if (tipo === 'cana') { const h = this.sorte(.62, .84); this.touca(c, [px, 0, pz], .4, h, 6, 3, .55); for (const q of [-.03, .02]) this.viga('#8a8a4a', [px + q, 0, pz - q], [px + q * 1.6, h * .6, pz], .009, 4); }
      else this.touca(c, [px, 0, pz], .4, .42 * this.sorte(.85, 1.15), 7, 2, .6); });
    }
    return this;
  }
  pedras(n: number, [x, z]: readonly [number, number], r: number, c: string = TINTA.pedraEscura) { for (let i = 0; i < n; i++) this.pedra(c, [x + this.sorte(-r, r), .02, z + this.sorte(-r, r)], this.sorte(.07, .2)); return this; }
  /** Pedra solta, irregular: esfera amassada, nunca uma bola. */
  pedra(c: string, p: Trio, r: number, esc: Trio = [1.1, .7, 1]) {
    const g = new THREE.IcosahedronGeometry(r, this.longe ? 1 : 2), a = g.attributes.position as THREE.BufferAttribute, f = Math.abs(p[0] * 7.3 + p[2] * 13.1) % 6.28;
    for (let i = 0; i < a.count; i++) { const x = a.getX(i) / r, y = a.getY(i) / r, z = a.getZ(i) / r, k = 1 + .2 * Math.sin(x * 3.1 + f) * Math.cos(z * 2.7 + f) + .13 * Math.sin(y * 5.3 + x * 4.1 + f * 2); a.setXYZ(i, a.getX(i) * k, a.getY(i) * k, a.getZ(i) * k); }
    g.computeVertexNormals(); return this.com('rocha', () => this.por(g, c, p, [0, f, 0], esc));
  }

  // ---- Gente
  pessoa([x, y, z]: Trio, o: Pessoa = {}) {
    // A pose sentada desce o quadril: rente ao chão a perna afundava. Quem não tem banco ganha um toco.
    if (o.sentada && y === 0) { const e = o.esc ?? 1; y = .15 * e; this.com('casca', () => this.cilindro('#7a5a3e', [x, 0, z], .12 * e, .17 * e, .11 * e, 10)); }
    const roupa = o.cor ?? TINTA.vinho, pele = o.pele ?? PELE[Math.floor(this.sorte(0, 3.99))], calca = o.calca ?? '#4b4038', quem = this.sorte();
    const cabelo = o.pele === '#e0b08a' && quem > .6 ? ['#6b4a2e', '#8a6a45', '#a39b90'][Math.floor(quem * 29) % 3] : ['#1b1512', '#2b1f18', '#14110f', '#3a291d', '#57504a'][Math.floor(quem * 47) % 5];
    // Estátua é marcada, nunca deduzida pela cor: gente de torso nu também tem uma cor só.
    const estatua = o.estatua === true, metal = estatua && PELA_COR.get(roupa) === FEITO.metal;
    const perna = o.montado ? 'montado' : o.sentada ? 'sentado' : o.andando ? 'passo' : 'parado', alto = o.braco === 'alto' || o.mao === 'cartaz' || o.mao === 'tocha' || o.mao === 'cruz' || o.mao === 'bandeira';
    const segura = o.mao !== undefined && o.mao !== 'mala' && o.mao !== 'saco', traje = o.sentada || o.montado ? 'calca' : o.tunica ? 'tunica' : o.saia ? 'saia' : 'calca';
    const braco = perna === 'montado' ? (alto ? 'alto' : 'frente') : perna === 'sentado' ? 'frente' : alto && perna !== 'passo' ? 'alto' : segura || (o.braco !== 'baixo' && quem > .8) ? 'frente' : 'baixo';
    const escura = pele === '#5e3b28' || pele === '#8a5a3c', rosto = o.saia ? 'm' : escura ? 'a' : 'h', simples = this.longe || this.turma || this.topo.elements[14] < -2.6 || this.inteiros++ > 26, corpo = molde(`${traje}-${braco}-${perna}`, simples);
    const fio = rosto === 'm' ? (quem > .72 ? 'longo' : 'preso') : o.cabelo === 'longo' ? 'longo' : rosto === 'a' ? 'crespo' : quem > .84 ? 'ralo' : 'curto';
    const nua = roupa === pele && !estatua, H = .62;
    const tom = (parte: number) => {
      const c = new THREE.Color(); let feito: number = FEITO.pele;
      if (estatua) return { c: c.set(roupa), feito: metal ? FEITO.metal : FEITO.liso };
      switch (parte) {
        case PARTE.pele: c.set(pele); break;
        case PARTE.labio: c.set(pele).lerp(cor.set('#8a3a30'), .3); break;
        case PARTE.cabelo: c.set(cabelo); break;
        case PARTE.roupa: c.set(roupa); feito = nua ? FEITO.pele : FEITO.pano; break;
        case PARTE.calca: c.set(o.saia ?? calca); feito = nua && calca === pele ? FEITO.pele : FEITO.pano; break;
        case PARTE.gola: c.set(nua ? pele : o.farda ? roupa : '#ddd2ba'); feito = nua ? FEITO.pele : FEITO.pano; break;
        case PARTE.cinto: c.set('#4a3020'); break;
        case PARTE.sapato: c.set(nua || o.descalco ? pele : '#2a211b'); break;
        case PARTE.branco: c.set('#d9d3c8'); break;
        default: c.set('#17110e');
      }
      return { c, feito };
    };
    return this.em([x, y, z], () => this.solto(.03, () => {
      const b = o.montado ? -.31 : o.sentada ? -.152 : 0;
      if (nua && calca === pele && perna !== 'sentado' && perna !== 'montado') this.com('palha', () => this.cilindro('#a8834c', [0, .235, .004], .088, .1, .066, 12));
      _m.compose(_p.set(0, b, 0), _q.identity(), _s.set(H, H, H)).premultiply(this.topo);
      const pecas = [corpo, molde(`cabeca-${rosto}`, simples), o.chapeu === 'capuz' || o.chapeu === 'lenco' || o.chapeu === 'turbante' ? undefined : molde(`cabelo-${rosto}-${fio}`, simples), o.barba && rosto !== 'm' ? molde(`barba-${rosto}`, simples) : undefined];
      for (const g of pecas) if (g) this.solido.corpo(g, _m, tom, this.balanco);
      const m: Trio = corpo?.direita ? [corpo.direita[0] * H, corpo.direita[1] * H + b, corpo.direita[2] * H] : [-.12, .28 + b, .04];
      // Chapéus foram medidos numa cabeça de raio .09; a de verdade tem a metade.
      const h = .62;
      if (o.chapeu) this.em([0, .328 + b, o.saia ? .006 : 0], () => { switch (o.chapeu) {
        case 'capacete': this.esfera('#5d6650', [0, h - .03, 0], .112, [1, .78, 1.08], 2); this.cilindro('#5d6650', [0, h - .045, 0], .128, .014, .118, 18); break;
        case 'elmo': this.esfera('#b08a3e', [0, h - .04, 0], .112, [1, .95, 1.1], 2); this.bloco('#9c2f2f', [0, h + .05, -.02], [.03, .09, .22]); break;
        case 'cartola': this.cilindro(TINTA.preto, [0, h, 0], .15, .014, .15, 20); this.cilindro(TINTA.preto, [0, h, 0], .092, .17, .1, 20); this.cilindro('#5b2f2a', [0, h + .012, 0], .095, .03, .095, 20); break;
        case 'turbante': for (let i = 0; i < 4; i++) this.anel('#e6dcc6', [0, h - .035 + i * .03, 0], .092 - i * .012, .03, [Math.PI / 2 + (i % 2 ? .16 : -.16), 0, 0]); break;
        case 'palha': this.cilindro(TINTA.palha, [0, h - .02, 0], .2, .012, .19, 22); this.cilindro(TINTA.palha, [0, h - .01, 0], .1, .085, .078, 18); this.cilindro('#6b4a31', [0, h - .005, 0], .102, .02, .1, 18); break;
        case 'coroa': this.cilindro(TINTA.ouro, [0, h - .02, 0], .1, .05, .106, 16); for (let i = 0; i < 8; i++) this.cone(TINTA.ouro, [Math.cos(i * .785) * .1, h + .03, Math.sin(i * .785) * .1], .02, .05, 4); break;
        case 'mitra': this.cone('#f1e6cd', [0, h - .03, 0], .11, .26, 14); this.bloco(TINTA.ouro, [0, h, .085], [.02, .12, .01], [-.3, 0, 0]); break;
        case 'quepe': this.cilindro(calca, [0, h - .02, 0], .1, .07, .122, 18); this.cilindro(TINTA.preto, [0, h - .02, 0], .102, .02, .104, 18); this.bloco(TINTA.preto, [0, h - .025, .11], [.13, .01, .07], [.25, 0, 0]); break;
        case 'boina': this.esfera(calca, [.02, h + .01, 0], .118, [1.05, .4, 1.05], 2); break;
        case 'capuz': this.esfera(roupa, [0, h - .075, -.022], .125, [1, 1.12, 1], 2); this.esfera('#1d1512', [0, h - .085, .02], .108, [.85, .95, 1], 1); break;
        case 'cocar': for (let i = -5; i <= 5; i++) this.viga(['#c23b2c', '#e8b83e', '#2f7d5b'][Math.abs(i) % 3], [Math.sin(i * .3) * .085, h - .03, -.03], [Math.sin(i * .3) * .26, h + Math.cos(i * .3) * .22, -.07], .021, 5, .007); this.cilindro('#c23b2c', [0, h - .04, 0], .104, .03, .104, 18); break;
        case 'tricornio': this.cilindro(TINTA.preto, [0, h - .015, 0], .13, .045, .19, 3); this.esfera(TINTA.preto, [0, h, 0], .1, [1, .7, 1], 2); break;
        case 'lenco': this.esfera(o.corMao ?? '#c9893f', [0, h - .055, -.018], .112, [1, 1, 1], 2); break;
      } }, 0, .5);
      switch (o.mao) {
        case 'lanca': this.viga(TINTA.madeira, [m[0], 0, m[2]], [m[0], 1.02, m[2]], .014); this.cone(TINTA.aco, [m[0], 1, m[2]], .035, .13, 4); break;
        case 'fuzil': this.viga(TINTA.madeira, [m[0], m[1] - .15, m[2] + .02], [m[0], m[1] + .12, m[2] - .01], .011, 6, .017); this.viga(TINTA.ferro, [m[0], m[1] + .1, m[2]], [m[0], m[1] + .42, m[2] - .04], .006, 6); break;
        case 'enxada': this.viga(TINTA.madeiraClara, [m[0], .05, .2], [m[0], .72, -.04], .014); this.bloco(TINTA.ferro, [m[0], .02, .23], [.09, .03, .09]); break;
        case 'livro': this.bloco(o.corMao ?? '#7a2b33', [m[0] - .06, m[1], m[2] + .05], [.15, .03, .11], [.4, 0, 0]); break;
        case 'cruz': this.viga(o.corMao ?? TINTA.madeira, [m[0], .3 + b, m[2]], [m[0], 1.1 + b, m[2]], .018); this.viga(o.corMao ?? TINTA.madeira, [m[0] - .14, .92 + b, m[2]], [m[0] + .14, .92 + b, m[2]], .018); break;
        case 'cartaz': this.viga(TINTA.madeiraClara, m, [m[0], 1.05, m[2]], .014); this.bloco(o.corMao ?? TINTA.papel, [m[0], .85, m[2]], [.36, .24, .02]); break;
        case 'bandeira': this.viga(TINTA.madeiraClara, m, [m[0], 1.2, m[2]], .014); this.bloco(o.corMao ?? TINTA.vinho, [m[0] + .2, .92, m[2]], [.38, .25, .015], [0, .2, 0]); break;
        case 'tocha': this.viga(TINTA.madeira, [m[0], m[1] - .1, m[2]], [m[0], m[1] + .14, m[2]], .018); this.luzinha('#ffb14e', [m[0], m[1] + .2, m[2]], .06, [1, 1.5, 1]); break;
        case 'espada': this.viga(TINTA.aco, m, [m[0] + .06, m[1] + .42, m[2] + .1], .014); break;
        case 'mala': this.bloco('#80583a', [m[0] + .03, .08, m[2]], [.08, .16, .22]); break;
        case 'saco': this.esfera('#c9b38a', [0, .46 + b, -.11], .1, [1, 1.25, .85], 2); break;
        case 'martelo': this.viga(TINTA.madeiraClara, m, [m[0], m[1] + .2, m[2]], .014); this.bloco(TINTA.ferro, [m[0], m[1] + .18, m[2]], [.12, .05, .05]); break;
      }
    }), o.rot ?? 0, o.esc ?? 1);
  }
  /** Gente espalhada; cada um olha para `olhar`, se houver. */
  multidao(n: number, [x, z]: readonly [number, number], [lx, lz]: readonly [number, number], o: Pessoa & { cores?: readonly string[]; olhar?: readonly [number, number] } = {}) {
    const antes = this.turma; this.turma = n > 14;
    const cols = Math.max(1, Math.round(Math.sqrt(n * lx / Math.max(.2, lz))));
    for (let i = 0; i < n; i++) {
      const px = x + ((i % cols + .5) / cols - .5) * lx + this.sorte(-.09, .09), lin = Math.ceil(n / cols), pz = z + ((Math.floor(i / cols) + .5) / lin - .5) * lz + this.sorte(-.08, .08);
      this.pessoa([px, 0, pz], { ...o, cor: o.cores ? o.cores[i % o.cores.length] : o.cor, rot: o.olhar ? Math.atan2(o.olhar[0] - px, o.olhar[1] - pz) : (o.rot ?? 0) + this.sorte(-.35, .35), esc: (o.esc ?? 1) * this.sorte(.93, 1.05) });
    }
    this.turma = antes; return this;
  }
  /** Fila que avança junta, com o passo marcado. */
  marcha(n: number, a: Trio, b: Trio, o: Pessoa & { de?: number; ate?: number; colunas?: number; passo?: number } = {}) {
    const dir = Math.atan2(b[0] - a[0], b[2] - a[2]), col = o.colunas ?? 2, passo = o.passo ?? .42;
    return this.vivo(() => { for (let i = 0; i < n; i++) this.pessoa([((i % col) - (col - 1) / 2) * passo, 0, -Math.floor(i / col) * passo], { andando: true, ...o, rot: 0 }); }, (g, t, p) => {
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
  oca([x, y, z]: Trio, esc = 1) { return this.em([x, y, z], () => { this.com('palha', () => this.esfera('#b08a4e', [0, 0, 0], .7, [1.35, .95, 1], 3)); this.bloco('#4a3322', [0, 0, .62], [.24, .38, .16]); }, 0, esc); }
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
    this.bloco(c, [0, .005, z], [l, .02, .7]); for (const s of [-.45, .45]) for (const j of [0, 1]) for (let i = 0; i < l / .34; i++) this.com('pano', () => this.esfera(['#8f7d5e', '#9a8867', '#857355'][(i + j) % 3], [-l / 2 + i * .34 + (j ? .34 : .17), .09 + j * .13, z + s], .18, [1.08, .5, .72], 2));
    for (let i = 0; i < l / .5; i++) this.bloco(TINTA.madeira, [-l / 2 + i * .5 + .2, .02, z], [.3, .02, .5]); return this;
  }
  mesa([x, y, z]: Trio, w = 1.8, d = .8, o: { pano?: string; papeis?: number; h?: number } = {}) { const h = o.h ?? .36; this.bloco(o.pano ?? TINTA.madeira, [x, y + h - .06, z], [w, .06, d]); if (o.pano) this.bloco(o.pano, [x, y + .06, z + d / 2 - .02], [w, h - .08, .02]); for (const i of [-1, 1]) for (const j of [-1, 1]) this.bloco(TINTA.madeira, [x + i * (w / 2 - .06), y, z + j * (d / 2 - .06)], [.06, h - .06, .06]); for (let i = 0; i < (o.papeis ?? 2); i++) this.bloco(TINTA.papel, [x + (i - ((o.papeis ?? 2) - 1) / 2) * .42, y + h, z], [.26, .012, .34], [0, this.sorte(-.3, .3), 0]); return this; }
  trono([x, y, z]: Trio, rot = 0, esc = 1, c = '#8c2f3b') { return this.em([x, y, z], () => { this.bloco('#b9a98a', [0, 0, 0], [1.3, .12, 1.1]); this.bloco(TINTA.ouro, [0, .12, 0], [.56, .3, .5]); this.bloco(c, [0, .42, .02], [.44, .05, .42]); this.bloco(TINTA.ouro, [0, .12, -.24], [.6, 1.25, .08]); this.bloco(c, [0, .5, -.19], [.42, .72, .03]); for (const s of [-.27, .27]) { this.bloco(TINTA.ouro, [s, .4, .02], [.06, .22, .44]); this.esfera(TINTA.ouro, [s, 1.42, -.24], .07); } }, rot, esc); }
  livro([x, y, z]: Trio, esc = 1, c = '#7a2b33', rot = 0) { return this.em([x, y, z], () => { for (const s of [-1, 1]) { this.bloco(c, [s * .62, .05, 0], [1.24, .05, 1.7], [0, 0, s * .1]); this.bloco(TINTA.papel, [s * .58, .1, 0], [1.12, .12, 1.56], [0, 0, s * .1]); for (let i = 0; i < 7; i++) this.bloco('#a08f74', [s * .58, .225, -.55 + i * .18], [.82 - (i % 3) * .12, .006, .035], [0, 0, s * .1]); } }, rot, esc); }
  prensa([x, y, z]: Trio, esc = 1) { return this.em([x, y, z], () => { for (const s of [-.45, .45]) this.bloco(TINTA.madeira, [s, 0, 0], [.14, 1.7, .22]); this.bloco(TINTA.madeira, [0, 1.6, 0], [1.2, .16, .28]); this.bloco(TINTA.madeiraClara, [0, .5, .1], [.8, .1, 1.3]); this.bloco(TINTA.papel, [0, .6, .35], [.5, .02, .6]); this.vivo(() => { this.cilindro(TINTA.ferro, [0, .12, 0], .07, .8); this.bloco('#4c3524', [0, 0, 0], [.6, .12, .6]); this.viga(TINTA.madeiraClara, [0, .5, 0], [.8, .5, .3], .03); }, (g, t) => { g.position.set(0, .7 + .16 * Math.abs(Math.sin(t * 1.3)), .1); }); }, 0, esc); }
  estatua([x, y, z]: Trio, c = '#8c9a8c', esc = 1.6, o: Pessoa = {}) { this.bloco('#a79c88', [x, y, z], [.7 * esc / 1.6, .55, .7 * esc / 1.6]); return this.pessoa([x, y + .55, z], { estatua: true, cor: c, calca: c, pele: c, esc, ...o }); }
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
  /** Bicho ou navio pronto. A cabeça e a proa olham para +x. */
  private modelo(nome: string, cores: Partial<Record<number, string>>, materiais: Partial<Record<number, number>> = {}, simples = this.longe || this.turma || this.topo.elements[14] < -3.4) {
    const g = molde(nome, simples); if (!g) return this;
    const e = g.direita?.[0] ?? 1; _m.makeScale(e, e, e).premultiply(this.topo);
    this.solido.corpo(g, _m, p => ({ c: new THREE.Color(cores[p] ?? '#6b4a34'), feito: materiais[p] ?? FEITO.pele }), this.balanco); return this;
  }
  caravela(esc = 1, cruz: string | null = '#a8332c') {
    return this.em([0, -.12, 0], () => {
      this.modelo('caravela', { [BICHO.madeira]: '#7a5236', [BICHO.vela]: '#efe6d2', [BICHO.corda]: '#4a3a2c' }, { [BICHO.madeira]: FEITO.madeira, [BICHO.vela]: FEITO.pano, [BICHO.corda]: FEITO.liso });
      if (cruz) this.com('pano', () => { for (const d of [-.012, .034]) { this.bloco(cruz, [.03 + d, 1.0, 0], [.008, .52, .07], [0, 0, .34]); this.bloco(cruz, [.035 + d, 1.26, 0], [.008, .07, .34], [0, 0, .34]); } });
    }, 0, esc);
  }
  vapor(esc = 1, c = '#3d4348') { return this.em([0, 0, 0], () => { this.chapa(c, [[-1.4, .45], [-1.25, 0], [1.1, 0], [1.5, .5], [-1.4, .5]], [0, 0, 0], 0, .55); this.bloco('#a8332c', [-.05, 0, 0], [2.3, .07, .56]); this.bloco('#e8dcc4', [-.1, .5, 0], [1.6, .22, .42]); this.bloco('#e8dcc4', [.25, .72, 0], [.6, .2, .36]); for (const i of [-.5, -.05]) { this.cilindro('#8c2f3b', [i, .7, 0], .1, .55, .1, 10); this.cilindro(TINTA.preto, [i, 1.2, 0], .105, .08, .105, 10); } this.fumaca([-.5, 1.4, 0], '#7a746e', .7, 4); }, 0, esc); }
  encouracado(esc = 1) { return this.em([0, 0, 0], () => { const c = '#7c868c'; this.chapa('#5e686e', [[-1.7, .34], [-1.55, 0], [1.4, 0], [1.9, .42], [-1.7, .38]], [0, 0, 0], 0, .55); this.bloco(c, [-.1, .38, 0], [1.3, .24, .4]); this.bloco(c, [.1, .62, 0], [.4, .5, .3]); this.cilindro(TINTA.ferro, [-.45, .6, 0], .11, .55); for (const [i, s] of [[1, 1], [-1.15, -1]] as const) { this.cilindro(c, [i, .38, 0], .22, .16); for (const j of [-.07, .07]) this.viga(TINTA.ferro, [i, .5, j], [i + s * .55, .56, j], .028); } }, 0, esc); }
  canoa(esc = 1, c: string = TINTA.madeira, remadores = 2, o: Pessoa = {}) { return this.em([0, 0, 0], () => { this.chapa(c, [[-.8, .2], [-.6, 0], [.6, 0], [.85, .22], [.6, .13], [-.6, .13]], [0, 0, 0], 0, .26); for (let i = 0; i < remadores; i++) { const x = (i - (remadores - 1) / 2) * .42; this.pessoa([x, .06, 0], { sentada: true, esc: .8, rot: Math.PI / 2, ...o }); this.viga(TINTA.madeiraClara, [x, .4, .1], [x - .1, 0, .34], .014); } }, 0, esc); }
  trem(vagoes = 3, esc = 1, c = '#33383c', carga?: string) { return this.em([0, 0, 0], () => { this.bloco('#5b2f2a', [0, .12, 0], [1.1, .1, .36]); this.viga(c, [-.3, .38, 0], [.55, .38, 0], .17, 12); this.bloco('#7c2f32', [-.42, .2, 0], [.36, .52, .38]); this.bloco(c, [-.42, .72, 0], [.46, .05, .46]); this.cilindro(c, [.38, .5, 0], .055, .3, .08); this.fumaca([.38, .85, 0], '#cfc7bb', .6, 5); for (let v = 0; v <= vagoes; v++) for (const i of [-.3, .05, .38]) for (const s of [-.17, .17]) this.cilindro(TINTA.ferro, [i - v * 1.05, .1, s], .1, .04, .1, 10, [Math.PI / 2, 0, 0]); for (let v = 1; v <= vagoes; v++) { this.bloco(carga ? '#6e5138' : '#8a5a35', [-v * 1.05, .2, 0], [.92, carga ? .22 : .44, .36]); if (carga) for (let i = 0; i < 4; i++) this.esfera(carga, [-v * 1.05 - .33 + i * .22, .44, 0], .13, [1, .8, 1.1], 1); else { this.bloco('#5a3c26', [-v * 1.05, .64, 0], [.98, .05, .42]); } } }, 0, esc); }
  trilhos(a: readonly [number, number], b: readonly [number, number]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / .28); return this.em([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], () => { for (let i = 0; i < n; i++) this.bloco(TINTA.madeira, [(i / (n - 1) - .5) * l, 0, 0], [.09, .03, .52]); for (const s of [-.17, .17]) this.bloco(TINTA.aco, [0, .03, s], [l, .035, .03]); }, Math.atan2(-(b[1] - a[1]), b[0] - a[0])); }
  tanque(esc = 1, c = '#66704f') { return this.em([0, 0, 0], () => { for (const s of [-.3, .3]) { this.bloco('#3e423a', [0, .02, s], [1.3, .24, .2]); for (let i = 0; i < 5; i++) this.cilindro('#5a6054', [-.48 + i * .24, .11, s + Math.sign(s) * .06], .09, .1, .09, 9, [Math.PI / 2, 0, 0]); } this.bloco(c, [0, .2, 0], [1.2, .2, .5]); this.bloco(c, [-.08, .4, 0], [.6, .2, .42]); this.viga(TINTA.ferro, [.2, .5, 0], [.98, .55, 0], .035); }, 0, esc); }
  carro(c = '#7a2b33', esc = 1) { return this.em([0, 0, 0], () => { this.bloco(c, [0, .1, 0], [.9, .18, .4]); this.bloco(c, [-.06, .28, 0], [.46, .18, .36]); this.bloco('#9fb7bd', [-.06, .3, 0], [.38, .12, .375]); for (const i of [-.28, .28]) for (const s of [-.2, .2]) this.cilindro(TINTA.preto, [i, .06, s], .09, .05, .09, 10, [Math.PI / 2, 0, 0]); }, 0, esc); }
  /** Carro de passeio dos anos 1910, sem capota. */
  carroAberto(c = '#3a4038', esc = 1) {
    return this.em([0, 0, 0], () => {
      const perfil: [number, number][] = [[-.98, .3], [-.9, .24], [.92, .24], [.92, .52], [.42, .58], [.36, .5], [.3, .38], [-.05, .38], [-.1, .6], [-.18, .6], [-.2, .4], [-.72, .4], [-.8, .68], [-.96, .66]];
      this.com('metal', () => { this.chapa(c, perfil, [0, 0, 0], 0, .62); this.bloco('#8a8f90', [.95, .25, 0], [.04, .3, .4]); });
      this.bloco('#5a3524', [-.5, .36, 0], [.42, .08, .56]); this.bloco('#5a3524', [-.72, .42, 0], [.08, .26, .56]); this.bloco('#5a3524', [.1, .34, 0], [.3, .08, .56]); this.bloco('#5a3524', [-.07, .42, 0], [.07, .22, .56]);
      for (const x of [-.62, .66]) for (const s of [-1, 1]) {
        const z = s * .38; this.anel('#1d1c1b', [x, .21, z], .19, .035, [0, 0, 0]); this.cilindro('#8a7a5c', [x, .21, z], .035, .07, .035, 10, [Math.PI / 2, 0, 0]);
        for (let i = 0; i < 10; i++) { const a = i * .6283; this.viga('#b3a27c', [x, .21, z], [x + Math.cos(a) * .18, .21 + Math.sin(a) * .18, z], .009, 5); }
        for (let i = 0; i < 7; i++) { const a = .25 + i * .4, b = a + .42; this.viga(c, [x + Math.cos(a) * .27, .21 + Math.sin(a) * .27, z], [x + Math.cos(b) * .27, .21 + Math.sin(b) * .27, z], .03, 6); }
      }
      for (const s of [-1, 1]) { this.bloco('#2a2a28', [.02, .16, s * .37], [.86, .025, .16]); this.esfera(TINTA.ouro, [.98, .5, s * .2], .06, [.8, 1, 1], 2); this.luzinha('#fff0c4', [1.02, .5, s * .2], .035); }
      this.viga('#2a2a28', [.4, .56, -.28], [.34, .82, -.28], .012); this.viga('#2a2a28', [.4, .56, .28], [.34, .82, .28], .012); this.viga('#2a2a28', [.34, .82, -.28], [.34, .82, .28], .012); this.anel('#2a2a28', [.28, .62, .17], .09, .014, [0, Math.PI / 2, 0]);
    }, 0, esc);
  }
  caminhao(c = '#5a6b4a', carga: string = TINTA.madeiraClara, esc = 1) { return this.em([0, 0, 0], () => { this.bloco(c, [.5, .14, 0], [.4, .44, .46]); this.bloco('#9fb7bd', [.68, .36, 0], [.05, .16, .4]); this.bloco('#4c4740', [-.1, .12, 0], [1.1, .06, .46]); this.bloco(carga, [-.2, .18, 0], [.9, .42, .48]); for (const i of [-.45, -.15, .48]) for (const s of [-.24, .24]) this.cilindro(TINTA.preto, [i, .04, s], .1, .06, .1, 10, [Math.PI / 2, 0, 0]); }, 0, esc); }
  carroca(carga = '#c9b38a', esc = 1) { return this.em([0, 0, 0], () => { this.bloco(TINTA.madeiraClara, [-.3, .26, 0], [.9, .07, .5]); for (const s of [-.24, .24]) this.bloco(TINTA.madeira, [-.3, .3, s], [.9, .14, .03]); this.anel(TINTA.madeira, [-.3, .21, .3], .19, .03, [0, 0, 0]); this.anel(TINTA.madeira, [-.3, .21, -.3], .19, .03, [0, 0, 0]); for (let i = 0; i < 4; i++) this.esfera(carga, [-.6 + i * .2, .42, i % 2 ? .1 : -.1], .15, [1, .8, 1], 1); this.em([.55, 0, 0], () => this.cavalo('#7a5638')); }, 0, esc); }
  cavalo(c = '#6e4a30', cavaleiro?: Pessoa) {
    this.modelo('cavalo', { [BICHO.pelo]: c, [BICHO.crina]: c === '#e6dccb' || c === '#f2ead8' ? '#cfc4b0' : '#1d1613', [BICHO.couro]: '#7a4a28' });
    if (cavaleiro) this.pessoa([-.03, .485, 0], { ...cavaleiro, montado: true, rot: Math.PI / 2 }); return this;
  }
  camelo(c = '#c29a62') { this.modelo('camelo', { [BICHO.pelo]: c }); this.com('pano', () => { this.bloco('#a8433a', [-.13, .78, 0], [.3, .05, .24]); for (const s of [-1, 1]) this.bloco('#8c3a30', [-.13, .52, s * .17], [.26, .24, .08]); }); return this; }
  boi(c = '#e6dccb') { return this.modelo('boi', { [BICHO.pelo]: c, [BICHO.crina]: '#3a2f28', [BICHO.casco]: '#3a322c', [BICHO.chifre]: '#d8ccb0' }); }
  ovelha(c = '#efe8d8') { return this.modelo('ovelha', { [BICHO.pelo]: c }); }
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
        // Rússia e Fiji cruzam o antimeridiano: desenrola a longitude em vez de pular o anel, que deixava a Rússia como mar em todo mapa.
        const pts: [number, number][] = []; let volta = 0; for (let i = 0; i < anel.length; i += 2) { if (i) { const salto = anel[i] - anel[i - 2]; if (salto > 180) volta -= 360; else if (salto < -180) volta += 360; } pts.push([anel[i] + volta, anel[i + 1]]); }
        const meio = pts.reduce((t, p) => t + p[0], 0) / pts.length, giro = Math.round(meio / 360) * -360; if (giro) for (const p of pts) p[0] += giro;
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
    if (this.folhagem.pos.length) { const m = this.folhagem.malha(this.mat.folhagem, true); m.geometry.setAttribute('uv', m.geometry.attributes.tela); g.add(m); }
    if (this.luminoso.pos.length) g.add(this.luminoso.malha(this.mat.luz, false));
    if (this.veu.pos.length) g.add(this.veu.malha(this.mat.veu, false));
    this.tri += (this.solido.pos.length + this.folhagem.pos.length + this.luminoso.pos.length + this.veu.pos.length) / 9;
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
