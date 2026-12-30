import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ABETOS, ARBUSTOS, ARVORES, CAPINS, Viveiro, materiaisDaMata, type Planta } from './mata';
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

const SACARIA = new Set(['#c9b38a', '#cdb78e', '#c4ae84', '#ad966c']);
const _hsl = { h: 0, s: 0, l: 0 };
const LIMO = new THREE.Color('#4b4a34'), PO = new THREE.Color('#d8a27c'), CAPIM = new THREE.Color(2.5, 1.85, 1.5);
const SAMAMBAIAS: readonly Planta[] = ['samambaia1', 'samambaia2'], TINTAS_DA_JANELA = ['#3f6250', '#3d5a73', '#7a3b32', '#6b4a31', '#8a7a5c'] as const;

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
    for (let i = 0; i < n; i++) { tom[i * 4 + 3] = 65535; if (!nor[i * 4] && !nor[i * 4 + 1] && !nor[i * 4 + 2]) nor[i * 4 + 1] = 127; /* normal nula vira ponto branco no shader */ }
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor, 4), 3, 0, true));
    g.setAttribute('color', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(tom, 4), 3, 0, true));
    g.setAttribute('mov', new THREE.Float32BufferAttribute(this.mov, 3));
    g.setAttribute('tela', new THREE.Float32BufferAttribute(this.tela, 2));
    const m = new THREE.Mesh(g, material); m.castShadow = sombra; m.receiveShadow = sombra;
    return m;
  }
}

export interface MateriaisDoKit { mata: { cor: THREE.Material; sombra: THREE.Material }; solido: THREE.Material; folhagem: THREE.Material; luz: THREE.Material; agua: THREE.Material; veu: THREE.Material; fumo: THREE.Material; chama: THREE.Material; tempo: { value: number }; /** Quanta luz do dia bate na fumaça. */ claro: { value: THREE.Color } }
export function criarMateriais(): MateriaisDoKit {
  const tempo = { value: 0 }, claro = { value: new THREE.Color('#fff') };
  return {
    tempo, mata: materiaisDaMata(tempo),
    solido: comTrama(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0 }), tempo),
    folhagem: comFolhas(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide, alphaTest: .42, alphaToCoverage: true }), tempo),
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
  protected forro = new Lote();
  protected folhagem = new Lote();
  protected luminoso = new Lote();
  protected veu = new Lote();
  protected mata = new Viveiro();
  protected relva = new Viveiro();
  protected pai: THREE.Object3D = this.raiz;
  protected pilha: THREE.Matrix4[] = [new THREE.Matrix4()];
  private semente = 7;
  protected tri = 0;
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
  /** Chão com mato: ele encosta nas paredes. */
  protected verde = false;
  /** No horizonte as peças são simples; o detalhe fino fica para perto da câmera. */
  protected longe = false;
  /** No meio da multidão cada corpo ocupa poucos pixels: molde simples. */
  protected turma = false;
  private inteiros = 0;
  protected get topo() { return this.pilha[this.pilha.length - 1]; }

  /** Gira o desenho no plano da frente: pá de moinho, ponteiro. */
  protected tomba(z: number, fn: () => void) { this.pilha.push(this.topo.clone().multiply(new THREE.Matrix4().makeRotationZ(z))); try { fn(); } finally { this.pilha.pop(); } return this; }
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
  /** Saco de aniagem: barriga caída, dobras e a boca amarrada. A bola lisa lia como ovo. */
  saco(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1]) {
    const g = new THREE.IcosahedronGeometry(r, this.longe ? 1 : 4), a = g.attributes.position, q = this.sorte(0, 9);
    for (let i = 0; i < a.count; i++) { let x = a.getX(i) / r, y = a.getY(i) / r, z = a.getZ(i) / r; const an = Math.atan2(z, x), k = 1 + .07 * Math.sin(an * 5 + q + y * 3) * (.4 + Math.max(0, y)) + .05 * Math.sin(x * 4 + q) * Math.cos(z * 5 - q); if (y < -.55) y = -.55 - (y + .55) * .1; if (y > .62) { const u = (y - .62) / .38; x *= 1 - .55 * u; z *= 1 - .55 * u; y += u * .22; } a.setXYZ(i, x * k * r * (1.06 - y * .1), y * r, z * k * r * (1.06 - y * .1)); }
    g.deleteAttribute('normal'); g.deleteAttribute('uv'); const liso = mergeVertices(g, r * .001); liso.computeVertexNormals();
    this.com('pano', () => this.por(liso, c, p, [0, q, 0], [esc[0], Math.max(.75, esc[1]), esc[2]])); if (!this.longe) this.com('palha', () => this.anel('#8a7348', [p[0], p[1] + r * .74 * Math.max(.75, esc[1]), p[2]], r * .47 * Math.min(esc[0], esc[2]), r * .05)); return this;
  }
  esfera(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1], detalhe = 1) { if (SACARIA.has(c) && r > .07) return this.saco(c, p, r, esc); if ((this.feito ?? PELA_COR.get(c)) === FEITO.folha && detalhe) return this.copa(c, p, r, esc); return this.por(new THREE.IcosahedronGeometry(r, detalhe && !this.longe ? r > .3 ? 5 : r > .09 ? 3 : 2 : detalhe), c, p, [0, 0, 0], esc); }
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
  private telhas = 0;
  /** Quantas vezes a peça está ampliada aqui: telha e porta têm tamanho de gente, não de casa. */
  protected get escala() { const e = this.topo.elements; return Math.hypot(e[0], e[1], e[2]); }
  /** Duas águas, com a cumeeira ao longo de x. De perto, telha por telha. */
  telhado(c: string, [x, y, z]: Trio, w: number, h: number, d: number, giro = 0) {
    const feito = this.feito ?? PELA_COR.get(c) ?? FEITO.telha, antes = this.feito, e = this.escala, l = Math.hypot(d / 2, h), ang = Math.atan2(h, d / 2);
    const nc = Math.min(60, Math.round(w * e / .085)), nr = Math.min(16, Math.max(3, Math.round(l * e / .15))), barro = feito === FEITO.telha && !this.longe && e > .55 && nc > 5 && this.telhas < 70000, palha = feito === FEITO.palha && !this.longe && e > .55;
    this.em([x, y, z], () => {
      const f = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]), folga = barro || palha ? .94 : 1;
      const g = new THREE.ExtrudeGeometry(f, { depth: w * folga, bevelEnabled: false }); g.translate(0, 0, -w * folga / 2); g.rotateY(Math.PI / 2);
      this.feito = barro ? FEITO.madeira : feito; this.por(g, barro ? '#6a4a34' : c, [0, barro ? -.012 : 0, 0]);
      if (barro) {
        this.telhas += nc * nr * 24; const cw = w / nc, cl = l / nr, r = cw * .5, t = new THREE.Color(), base = new THREE.Color(c), ondas = 4;
        for (const lado of [1, -1]) {
          const p: number[] = [], tons: number[] = [];
          for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
            // Cada telha tem uma queima; as de baixo e as da sombra escurecem com limo.
            const q = this.vento(0, 1), k = .62 + q * .62 - (j / nr) * .1; t.copy(base).multiplyScalar(k); if (q < .12) t.lerp(LIMO, .45); else if (q > .9) t.lerp(PO, .35);
            const x0 = -w / 2 + i * cw, a = l - j * cl + this.vento(-.004, .004), b = a - cl * 1.12, s0 = .008, s1 = .008 + .013 / e, pt = (m: number, v: number, s: number, fino: number): Trio => { const an = Math.PI * m / ondas; return [x0 + cw / 2 - Math.cos(an) * r * fino, s + Math.sin(an) * r * .72 * fino, v]; };
            for (let m = 0; m < ondas; m++) { const A = pt(m, a, s0, .9), B = pt(m + 1, a, s0, .9), C = pt(m + 1, b, s1, 1), D = pt(m, b, s1, 1), E: Trio = [C[0], 0, b], F: Trio = [D[0], 0, b]; for (const tri of lado > 0 ? [A, D, C, A, C, B, D, F, E, D, E, C] : [A, C, D, A, B, C, D, E, F, D, C, E]) p.push(...tri); for (let v = 0; v < 12; v++) tons.push(...(v < 6 ? [t.r, t.g, t.b] : [t.r * .55, t.g * .55, t.b * .55])); }
          }
          // `v` corre da beira (0) à cumeeira (l), já no plano da água.
          const g2 = new THREE.BufferGeometry(), cs = Math.cos(ang), sn = Math.sin(ang); for (let i = 0; i < p.length; i += 3) { const s = p[i + 1], v = p[i + 2]; p[i + 1] = v * sn + s * cs; p[i + 2] = lado * (d / 2 - v * cs + s * sn); }
          g2.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const n = this.solido.cor.length; this.feito = FEITO.reboco; this.por(g2, c, [0, 0, 0]); for (let i = 0; i < tons.length; i++) this.solido.cor[n + i] = tons[i];
        }
        this.feito = FEITO.reboco; const nk = Math.max(3, Math.round(w * e / .16)); for (let i = 0; i < nk; i++) this.cilindro(i % 3 ? c : '#8f5640', [-w / 2 + (i + .5) * w / nk, h - w / nk / 2 * 0 - .5 * w / nk + .012, 0], .042 / e, w / nk * 1.08, .036 / e, 10, [0, 0, Math.PI / 2]);
      } else if (palha) {
        // Beira desfiada: palha cortada reta parecia papelão.
        for (const lado of [1, -1]) for (let j = 0; j < 4; j++) { const n = Math.round(w * e / .1); for (let i = 0; i < n; i++) { const v = j / 4 * .86, tom = new THREE.Color(c).multiplyScalar(this.vento(.6, 1.15)), q = new THREE.Vector3(-w / 2 + (i + this.vento(.1, .9)) * w / n, v * h + .01, lado * (d / 2 * (1 - v) + .015)).applyMatrix4(this.topo), m = this.topo.elements, u = new THREE.Vector3(m[0], m[1], m[2]).normalize().multiplyScalar(.09), vv = new THREE.Vector3(0, -Math.sin(ang), lado * Math.cos(ang)).transformDirection(this.topo).multiplyScalar(-.085); this.folhagem.cartao(q, u, vv.negate(), new THREE.Vector3(0, .8, lado * .6).transformDirection(this.topo), 3, tom, .7, null); } }
        this.cilindro(c, [0, h - w / 2, 0], .05 / e, w, .05 / e, 10, [0, 0, Math.PI / 2]);
      }
      this.feito = antes;
    }, giro); return this;
  }
  /** Janela ou porta de vidro com vão, caixilho e peitoril. Olha para +z. */
  caixilho([x, y, z]: Trio, w: number, h: number, o: { luz?: boolean; madeira?: string; folhas?: string; peitoril?: string; giro?: number; divisoes?: number } = {}) {
    const e = this.escala, f = .022 / e, m = o.madeira ?? '#efe8d8';
    return this.em([x, y, z], () => {
      if (o.luz) this.janela([0, 0, -.028 / e], w, h); else this.com('vidro', () => this.bloco('#1c262c', [0, 0, -.022 / e], [w, h, .012 / e]));
      this.com('madeira', () => {
        for (const s of [-1, 1]) this.bloco(m, [s * w / 2, -f, 0], [f * 1.5, h + f * 2, .05 / e]); for (const q of [-f, h]) this.bloco(m, [0, q, 0], [w + f * 1.5, f * 1.3, .055 / e]);
        this.bloco(m, [0, 0, 0], [f * .7, h, .02 / e]); for (let i = 1; i <= (o.divisoes ?? 2); i++) this.bloco(m, [0, h * i / ((o.divisoes ?? 2) + 1) - f * .25, 0], [w, f * .5, .018 / e]);
        if (o.folhas) for (const s of [-1, 1]) this.em([s * (w / 2 + f), 0, .02 / e], () => { const l = w / 2; this.bloco(o.folhas!, [s * l / 2, -f * .5, 0], [l, h + f, .016 / e]); for (const q of [0, 1]) this.bloco(o.folhas!, [s * (q ? l - f * .5 : f * .5), 0, .01 / e], [f, h, .014 / e]); const n = Math.round(h * e / .035); for (let i = 0; i < n; i++) this.bloco(o.folhas!, [s * l / 2, (i + .2) * h / n, .012 / e], [l - f * 2, h / n * .5, .014 / e], [.5, 0, 0]); }, -s * .16);
      });
      this.com('pedra', () => this.bloco(o.peitoril ?? '#b9ad97', [0, -f * 2.6, .02 / e], [w + f * 5, f * 1.6, .085 / e]));
    }, o.giro ?? 0);
  }
  /** Porta de tábuas com batente, ferragem e soleira. Olha para +z. */
  porta([x, y, z]: Trio, w: number, h: number, c = '#6b4a31') {
    const e = this.escala, f = .035 / e;
    return this.em([x, y, z], () => {
      this.com('madeira', () => { for (let i = 0; i < 4; i++) this.bloco(c, [(i - 1.5) * w / 4, 0, -.008 / e], [w / 4 * .95, h, .02 / e]); for (const q of [.16, .5, .84]) this.bloco(c, [0, h * q, .006 / e], [w * .94, h * .06, .016 / e]); for (const s of [-1, 1]) this.bloco('#4d3524', [s * (w / 2 + f / 2), 0, .008 / e], [f, h + f, .055 / e]); this.bloco('#4d3524', [0, h, .008 / e], [w + f * 2.6, f * 1.2, .06 / e]); });
      this.com('metal', () => { this.esfera('#b08a3e', [w * .36, h * .47, .03 / e], .014 / e, [1, 1, 1], 0); for (const q of [.18, .86]) this.bloco('#3a3d41', [-w * .3, h * q, .018 / e], [w * .34, .018 / e, .006 / e]); });
      this.com('pedra', () => this.bloco('#a79a84', [0, 0, .07 / e], [w + f * 4, .035 / e, .18 / e]));
    });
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
  luzinha(c: string, p: Trio, r: number, esc: Trio = [1, 1, 1]) { return this.por(new THREE.IcosahedronGeometry(r, r > .035 ? 2 : 0), c, p, [0, 0, 0], esc, this.luminoso); }
  janela(p: Trio, w = .12, h = .16, giro = 0, c = '#f8cf7a') { return this.por(new THREE.BoxGeometry(w, h, .03), c, [p[0], p[1] + h / 2, p[2]], [0, giro, 0], [1, 1, 1], this.luminoso); }
  /** Volume translúcido: domo de influência, zona, multidão ausente. */
  domo(c: string, p: Trio, r: number, achatado = .5) { return this.por(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), c, p, [0, 0, 0], [1, achatado, 1], this.veu); }
  parede(c: string, [x, y, z]: Trio, [w, h, d]: Trio, giro = 0) { return this.por(new THREE.BoxGeometry(w, h, d), c, [x, y + h / 2, z], [0, giro, 0], [1, 1, 1], this.veu); }

  // ---- Movimento
  /** Grupo que se mexe: `fn` monta em torno da origem, `anima` posiciona a cada quadro. */
  vivo(fn: () => void, anima: (g: THREE.Group, t: number, p: number) => void) {
    const g = new THREE.Group(), s = [this.solido, this.folhagem, this.luminoso, this.veu, this.mata, this.relva, this.forro] as const, pai = this.pai, pilha = this.pilha;
    // O grupo nasce onde a pilha está; dentro dele a pilha recomeça do zero.
    const base = new THREE.Group(); base.applyMatrix4(this.topo); pai.add(base); base.add(g);
    this.solido = new Lote(); this.folhagem = new Lote(); this.luminoso = new Lote(); this.veu = new Lote(); this.mata = new Viveiro(); this.relva = new Viveiro(); this.forro = new Lote(); this.pai = g; this.pilha = [new THREE.Matrix4()]; const solto = this.balanco; this.balanco = null;
    try { fn(); this.fechar(g); } finally { [this.solido, this.folhagem, this.luminoso, this.veu, this.mata, this.relva, this.forro] = s; this.pai = pai; this.pilha = pilha; this.balanco = solto; }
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
    // Relevo por altura, e não um cone amassado: espigões que se ramificam e um cume fora do centro.
    const n = 56, voltas = 22, f = this.sorte(0, 50), dx = this.sorte(-.16, .16), dz = this.sorte(-.12, .12), g = new THREE.RingGeometry(.001, r * 1.12, n, voltas); g.rotateX(-Math.PI / 2); const p = g.attributes.position as THREE.BufferAttribute;
    const crista = (a: number, b: number) => { let s = 0, k = .5, q = 1.7; for (let i = 0; i < 4; i++) { const w = Math.sin(a * q + f + 1.3 * Math.sin(b * q * .8 + f * 2)) * Math.cos(b * q * .9 - f + 1.1 * Math.sin(a * q * .7)); s += (1 - Math.abs(w)) * k; k *= .5; q *= 2.13; } return s / .94; };
    const alt = (a: number, b: number) => { const ro = Math.min(1, Math.hypot(a - dx * (1 - Math.hypot(a, b)), b - dz * (1 - Math.hypot(a, b)))); return Math.pow(1 - ro, 1.25) * (.5 + .5 * crista(a * 1.6, b * 1.6)) + .1 * (1 - ro) * ro * crista(a * 4, b * 4); };
    let topo = .001; for (let i = 0; i < p.count; i++) { const v = alt(p.getX(i) / r / 1.12, p.getZ(i) / r / 1.12); topo = Math.max(topo, v); p.setY(i, v); }
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) / topo * h - .02);
    g.deleteAttribute('normal'); g.computeVertexNormals();
    const base = new THREE.Color(c), alva = neve ? new THREE.Color(neve) : null, verde = new THREE.Color('#6f7d56');
    _m.compose(_p.set(x, y, z), _q.identity(), _s.set(1, 1, 1)).premultiply(this.topo); const y0 = _m.elements[13], alto = h * Math.hypot(_m.elements[4], _m.elements[5], _m.elements[6]);
    this.solido.add(g, _m, c, 0, null, (px, py, pz, q) => { const u = (py - y0) / alto; q.copy(base); if (u < .3) q.lerp(verde, (.3 - u) * 2.2); if (alva) q.lerp(alva, suave((u - .5 + .12 * Math.sin(px * 3.1) * Math.cos(pz * 2.7)) / .1)); }, FEITO.rocha);
    return this;
  }

  // ---- Natureza
  /** Uma planta fotografada. `c` puxa o verde da foto para a cor pedida. */
  planta(tipos: readonly Planta[], [x, y, z]: Trio, altura: number, c?: string, neve = 0, claro = 1) {
    const m = this.topo, p = new THREE.Vector3(x, y, z).applyMatrix4(m), e = Math.hypot(m.elements[0], m.elements[1], m.elements[2]), h = altura * e, q = Math.abs(Math.sin(p.x * 12.9 + p.z * 78.2)), t = new THREE.Color('#fff');
    if (c) { const k = new THREE.Color(c), l = Math.max(.02, k.r * .3 + k.g * .55 + k.b * .15); t.setRGB(k.r / l / .78, k.g / l / 1.28, k.b / l / .42).lerp(new THREE.Color('#fff'), .72); t.multiplyScalar(THREE.MathUtils.clamp(Math.sqrt(l / .16), .7, 1.5)); }
    if (h < .32) t.multiply(CAPIM); (h > .9 ? this.mata : this.relva).add(tipos[Math.floor(q * 97.3) % tipos.length], p, h, t.multiplyScalar((.86 + .28 * (q * 31 % 1)) * claro), q * 6.28, neve); return this;
  }
  arvore(p: Trio, e = 1, c?: string) { return this.planta(ARVORES, p, this.sorte(1.7, 2.15) * e, c); }
  /** Moita baixa, com flor às vezes. */
  moita(p: Trio, e = 1, c?: string, flor?: string) {
    this.planta(ARBUSTOS, p, .56 * e, c); if (flor) this.em(p, () => { for (let i = 0; i < 9; i++) { const a = i * 2.4; this.esfera(flor, [Math.cos(a) * .17, .2 + (i % 4) * .075, Math.sin(a) * .17], .02, [1, 1, 1], 0); } }, 0, e); return this;
  }
  pinheiro(p: Trio, e = 1, neve = false) { return this.planta(ABETOS, p, this.sorte(1.9, 2.5) * e, undefined, neve ? .85 : 0); }
  palmeira([x, y, z]: Trio, e = 1) {
    return this.em([x, y, z], () => this.solto(.04, () => {
      for (let i = 0; i < 6; i++) this.viga(i % 2 ? '#8a7458' : '#7c674d', [.16 * (i / 6) ** 1.6, i * .23, 0], [.16 * ((i + 1) / 6) ** 1.6, i * .23 + .235, 0], .05 - i * .004, 8, .062 - i * .005);
      const c = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Color(), m = this.topo, esc = Math.hypot(m.elements[0], m.elements[1], m.elements[2]), q = this.longe ? 12 : 26;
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
    const c = { trigo: '#b8954a', cana: '#66823f', cafe: '#3f6a3d', algodao: '#6d8b52', soja: '#64803c', milho: '#5b7c3b', mandioca: '#5f9150' }[tipo];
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
    const escura = pele === '#5e3b28' || pele === '#8a5a3c', rosto = o.saia ? 'm' : escura ? 'a' : 'h', simples = this.longe || this.turma || this.topo.elements[14] < -2.6 || this.inteiros++ > 26, // Não há molde de saia nem de túnica em passo: sem o molde parado no lugar, quem marchava de saia era só cabeça e mãos.
      corpo = molde(`${traje}-${braco}-${perna}`, simples) ?? molde(`${traje}-${braco}-parado`, simples);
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
      // Tinta de tecido usado: cor cheia de fábrica fazia a multidão parecer peça de tabuleiro.
      if (feito === FEITO.pano && !o.farda) { c.getHSL(_hsl); c.setHSL(_hsl.h + (quem - .5) * .03, _hsl.s * (.5 + quem * .16), Math.max(.17, _hsl.l) * (.74 + (quem * 7 % 1) * .3)); }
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
        case 'capuz': this.com('pano', () => { this.por(new THREE.SphereGeometry(.122, 20, 14, Math.PI / 2 + .62, Math.PI * 2 - 1.24), roupa, [0, h - .06, -.014], [-.1, 0, 0], [1, 1.12, 1.06]); this.cilindro(roupa, [0, h - .235, -.012], .135, .1, .085, 16); }); this.esfera('#1d1512', [0, h - .06, -.036], .112, [1, 1.08, .74], 2); break;
        case 'cocar': for (let i = -5; i <= 5; i++) this.viga(['#c23b2c', '#e8b83e', '#2f7d5b'][Math.abs(i) % 3], [Math.sin(i * .3) * .085, h - .03, -.03], [Math.sin(i * .3) * .26, h + Math.cos(i * .3) * .22, -.07], .021, 5, .007); this.cilindro('#c23b2c', [0, h - .04, 0], .104, .03, .104, 18); break;
        case 'tricornio': this.cilindro(TINTA.preto, [0, h - .015, 0], .13, .045, .19, 3); this.esfera(TINTA.preto, [0, h, 0], .1, [1, .7, 1], 2); break;
        case 'lenco': {
          // O lenço era uma esfera laranja inteira: cobria o rosto e lia como bola. Aqui ele abre na frente, envolve o pescoço e varia de cor.
          const c = ['#b98a5a', '#e6dcc6', '#6a7a86', '#8c5a5a', '#5f6f5a', '#a88f9a', '#3f4650'][Math.floor(quem * 6.99)];
          this.com('pano', () => {
            this.por(new THREE.SphereGeometry(.108, 20, 14, Math.PI / 2 + .72, Math.PI * 2 - 1.44), c, [0, h - .052, -.012], [-.12, 0, 0], [1, 1.08, 1.04]);
            // O avesso da casca não é desenhado: sem este fundo, de frente só sobravam as duas beiradas, como chifres.
            this.esfera(c, [0, h - .05, -.034], .104, [1, 1.08, .74], 2);
            this.cilindro(c, [0, h - .235, -.012], .135, .1, .08, 16); this.anel(c, [0, h - .15, .004], .078, .026, [Math.PI / 2 + .16, 0, 0]);
          });
          break;
        }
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
  casa([x, y, z]: Trio, o: { rot?: number; esc?: number; parede?: string; teto?: string; luz?: boolean; w?: number; h?: number; /** Antes do vidro plano barato: vão aberto com verga, sem veneziana nem chaminé. */ rustica?: boolean } = {}) {
    return this.em([x, y, z], () => {
      const e = this.escala, real = e > .6, pa = o.parede ?? TINTA.reboco, te = o.teto ?? TINTA.telha;
      // Pé-direito e porta no tamanho das pessoas (.62). Antes a porta batia na cintura delas.
      const w = Math.max(o.w ?? .8, real ? 1.12 / e : 0), h = Math.max(o.h ?? .5, real ? .92 / e : 0), d = real ? Math.max(.6, .95 / e) : .6, ph = real ? .72 / e : .3, pw = real ? .32 / e : .15, jw = real ? .24 / e : .12, jh = real ? .34 / e : .16, jy = real ? .36 / e : h * .4, fr = .3, meio = fr - d / 2, rh = Math.max(.3, d * .46);
      const feito = PELA_COR.get(pa) === FEITO.tijolo ? 'tijolo' : PELA_COR.get(pa) === FEITO.madeira ? 'madeira' : 'reboco';
      this.com('pedra', () => this.bloco('#8d8371', [0, 0, meio], [w + .04 / e, .07 / e, d + .04 / e]));
      // Empena num corpo só com a parede: a emenda na altura do beiral aparecia.
      const s = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(d / 2, h), new THREE.Vector2(0, h + rh), new THREE.Vector2(-d / 2, h)]), g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2);
      this.com(feito, () => this.por(g, pa, [0, 0, meio]));
      const b = .12 / e; this.telhado(te, [0, h - b * rh / (d / 2) + .012 / e, meio], w + .2 / e, rh * (1 + b / (d / 2)) + .015 / e, d + b * 2);
      const px = this.longe ? 0 : (Math.floor(this.sorte(0, 2.99)) - 1) * w * .27, folha = TINTAS_DA_JANELA[Math.floor(this.sorte(0, TINTAS_DA_JANELA.length - .01))];
      if (this.longe) { this.bloco('#4d3524', [0, 0, fr], [pw, ph, .02]); for (const q of [-1, 1]) { if (o.luz) this.janela([q * w * .3, jy, fr], jw, jh); else this.com('vidro', () => this.bloco('#2a363c', [q * w * .3, jy, fr], [jw, jh, .02])); } return; }
      const vao = (p: Trio, vw: number, vh: number, giro = 0) => this.em(p, () => { this.com('liso', () => this.bloco('#1d1612', [0, 0, 0], [vw, vh, .012 / e])); this.com('madeira', () => { this.bloco('#6a4a34', [0, vh, .008 / e], [vw * 1.45, .05 / e, .05 / e]); for (const q of [-1, 1]) this.bloco('#7a5a40', [q * vw * .52, 0, .006 / e], [.025 / e, vh, .035 / e]); }); }, giro);
      if (o.rustica) { vao([px, 0, fr], pw, ph); this.com('pano', () => this.bloco('#a8845a', [px - pw * .28, .05 / e, fr + .02 / e], [pw * .42, ph - .07 / e, .012 / e])); } else this.porta([px, 0, fr], pw, ph, folha);
      const vaos = [-.32, 0, .32].map(q => q * w).filter(q => Math.abs(q - px) > (pw + jw * 2) / 2 + .02 / e); const n = vaos.length > 1 && w * e < 1.5 && px === 0 ? vaos : vaos.slice(0, 2);
      if (o.rustica) { for (const q of n) vao([q, jy + jh * .2, fr], jw * .75, jh * .62); for (const q of [-1, 1]) vao([q * w / 2, jy + jh * .2, meio], jw * .75, jh * .62, q * Math.PI / 2); }
      else for (const q of n) this.caixilho([q, jy, fr], jw, jh, { luz: o.luz, folhas: folha });
      if (!o.rustica) { this.caixilho([-w / 2, jy, meio], jw, jh, { luz: o.luz, giro: -Math.PI / 2 }); this.caixilho([w / 2, jy, meio], jw, jh, { luz: o.luz, giro: Math.PI / 2 }); this.caixilho([0, jy, fr - d], jw, jh, { giro: Math.PI }); }
      this.com('madeira', () => {
        // Cunhais, frechal e as pontas dos caibros sob o beiral.
        for (const q of [-1, 1]) for (const zz of [fr, fr - d]) this.bloco('#7a5f47', [q * (w / 2 - .012 / e), .07 / e, zz], [.05 / e, h - .07 / e, .03 / e]);
        for (const zz of [fr, fr - d]) this.bloco('#6a4a34', [0, h - .05 / e, zz], [w + .02 / e, .05 / e, .035 / e]);
        const nc = Math.max(4, Math.round(w * e / .17)), an = Math.atan2(rh, d / 2); for (let i = 0; i < nc; i++) for (const q of [-1, 1]) this.bloco('#5a4030', [-w / 2 + (i + .5) * w / nc, h - .042 / e, meio + q * (d / 2 + b * .42)], [.028 / e, .03 / e, b * 1.05], [q * an, 0, 0]);
      });
      const cy = h + rh * .35; if (!o.rustica) { this.com('tijolo', () => { this.bloco('#8a5a48', [w * .28, cy, meio - d * .18], [.16 / e, rh * .85 + .1 / e, .16 / e]); this.bloco('#7a4e3e', [w * .28, cy + rh * .85 + .1 / e, meio - d * .18], [.2 / e, .035 / e, .2 / e]); }); this.com('telha', () => this.cilindro('#8f5640', [w * .28, cy + rh * .85 + .13 / e, meio - d * .18], .045 / e, .07 / e, .035 / e, 10)); }
      for (const q of n) if (!o.rustica && this.sorte() > .5) { const y0 = jy - .1 / e, z0 = fr + .07 / e; this.com('madeira', () => this.bloco('#7a5a40', [q, y0, z0], [jw * 1.05, .055 / e, .07 / e])); this.planta(SAMAMBAIAS, [q, y0 + .03 / e, z0 + .01 / e], .11 / e); for (let i = 0; i < 7; i++) this.esfera(['#c94f45', '#e8c04e', '#efe6f2'][i % 3], [q + (i / 6 - .5) * jw, y0 + (.08 + (i % 3) * .016) / e, z0 + .025 / e], .011 / e, [1, 1, 1], 0); }
      const lx = (px > 0 ? -1 : 1) * w * .44, coisa = this.sorte();
      if (coisa > .72) this.em([lx, 0, fr + .13 / e], () => { this.com('madeira', () => { this.cilindro('#8a6a44', [0, 0, 0], .085 / e, .11 / e, .1 / e, 14); this.cilindro('#8a6a44', [0, .11 / e, 0], .1 / e, .11 / e, .085 / e, 14); }); this.com('metal', () => { for (const q of [.04, .18]) this.anel(TINTA.ferro, [0, q / e, 0], .095 / e, .006 / e); }); this.com('vidro', () => this.cilindro('#26353a', [0, .205 / e, 0], .078 / e, .004 / e, .078 / e, 14)); });
      else if (coisa > .44) this.com('casca', () => { for (let i = 0; i < 14; i++) this.cilindro(i % 3 ? '#8a6a4c' : '#6d523a', [lx + ((i % 5) - 2 + (Math.floor(i / 5) % 2) * .5) * .055 / e, (.027 + Math.floor(i / 5) * .047) / e, fr + .12 / e], .027 / e, .2 / e, .025 / e, 8, [Math.PI / 2, 0, 0]); });
      else if (coisa > .2) this.moita([lx, 0, fr + .1 / e], .75 / e, undefined, '#d9766a');
      else this.com('madeira', () => { this.bloco('#7a5f47', [lx, .15 / e, fr + .12 / e], [.4 / e, .025 / e, .12 / e]); for (const q of [-1, 1]) this.bloco('#6a4f3a', [lx + q * .16 / e, 0, fr + .12 / e], [.03 / e, .15 / e, .1 / e]); });
      // Mato ao pé da parede, onde ninguém pisa.
      if (this.verde) for (let i = 0; i < 12; i++) { const q = -w / 2 + this.sorte(0, w); if (Math.abs(q - px) > pw * .8) this.planta(CAPINS, [q, 0, fr + .03 / e], this.sorte(.08, .17) / e); }
    }, o.rot ?? 0, o.esc ?? 1);
  }
  casario(n: number, [x, z]: readonly [number, number], r: number, o: { parede?: string; teto?: string; luz?: boolean; esc?: number } = {}) { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + this.sorte(0, .5), d = r * (.45 + .55 * (i % 3) / 2); this.casa([x + Math.cos(a) * d, 0, z + Math.sin(a) * d], { ...o, rot: this.sorte(-.5, .5), esc: (o.esc ?? 1) * this.sorte(.8, 1.1) }); } return this; }
  predio([x, y, z]: Trio, h = 2, o: { w?: number; d?: number; cor?: string; luz?: boolean; rot?: number } = {}) {
    const w = o.w ?? .8, d = o.d ?? .7, c = o.cor ?? '#c7bba4';
    return this.em([x, y, z], () => {
      const e = this.escala, real = e > .6 && h * e > 1.4, andar = real ? (this.longe ? .5 : .78) / e : h / Math.max(2, Math.floor(h / .32)), ny = Math.max(2, Math.round((h - .06) / andar)), a = (h - .04) / ny, jw = Math.min(real ? .3 / e : .1, w * .3), jh = a * .52, tipo = Math.floor(this.sorte(0, 2.99));
      this.com('reboco', () => { this.bloco(c, [0, 0, 0], [w, h, d]); this.bloco(c, [0, h, 0], [w + .05 / e, .09 / e, d + .05 / e]); });
      this.com('pedra', () => { this.bloco('#8d8371', [0, 0, 0], [w + .03 / e, .1 / e, d + .03 / e]); for (let j = 1; j < ny; j++) if (!this.longe || j % 2) this.bloco('#a79d8b', [0, j * a - .012 / e, 0], [w + .025 / e, .024 / e, d + .025 / e]); });
      const lado = (l: number, prof: number, giro: number, frente: boolean) => this.em([0, 0, 0], () => {
        const n = Math.max(2, Math.floor(l / (jw * 1.75)));
        for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) {
          const px = (i - (n - 1) / 2) * l / n, py = j * a + a * .27, aceso = !!o.luz && this.sorte() > (this.longe ? .74 : .5);
          if (this.longe || !real || !frente) { if (aceso) this.janela([px, py, prof], jw, jh); else this.com('vidro', () => this.bloco('#26333a', [px, py, prof], [jw, jh, .02 / e])); this.bloco('#d9d2c4', [px, py - .02 / e, prof + .008 / e], [jw * 1.15, .018 / e, .03 / e]); continue; }
          if (!j) { // Térreo: loja com porta de vidro, toldo e letreiro sem nome.
            if (i === Math.floor(n / 2)) this.porta([px, 0, prof], Math.min(.34 / e, jw * 1.2), Math.min(a * .88, .7 / e), '#5b4a3c'); else { this.caixilho([px, .14 / e, prof], jw * 1.15, a * .62, { luz: aceso, madeira: '#3c4246', divisoes: 0 }); this.com('pano', () => this.bloco(['#8c3b35', '#3f6c5a', '#c9b48c'][tipo], [px, a * .84, prof + .1 / e], [jw * 1.35, .012 / e, .22 / e], [.42, 0, 0])); } continue; }
          this.caixilho([px, py, prof], jw, jh, { luz: aceso, madeira: tipo === 1 ? '#4a4f52' : '#ece6da', divisoes: 1 });
          if (tipo !== 1 && (i + j) % 2 === 0) { this.com('reboco', () => this.bloco(c, [px, py - .07 / e, prof + .08 / e], [jw * 1.5, .035 / e, .17 / e])); this.com('metal', () => { this.bloco('#33383c', [px, py + .13 / e, prof + .155 / e], [jw * 1.5, .014 / e, .014 / e]); for (let k = 0; k < 9; k++) this.bloco('#33383c', [px + (k / 8 - .5) * jw * 1.46, py - .04 / e, prof + .155 / e], [.007 / e, .18 / e, .007 / e]); }); if (this.sorte() > .6) this.planta(SAMAMBAIAS, [px + jw * .5, py - .035 / e, prof + .1 / e], .17 / e); }
          else if (this.sorte() > .72) this.com('metal', () => { this.bloco('#d6d6d0', [px + jw * .8, py + .02 / e, prof + .05 / e], [.13 / e, .1 / e, .09 / e]); });
        }
      }, giro);
      lado(w, d / 2 + .004, 0, true); if (!this.longe) { lado(d, w / 2 + .004, Math.PI / 2, false); lado(d, w / 2 + .004, -Math.PI / 2, false); lado(w, d / 2 + .004, Math.PI, false); }
      if (real) { this.com('reboco', () => this.bloco(c, [w * .18, h, -d * .12], [w * .36, .3 / e, d * .4])); if (!this.longe) { this.com('metal', () => { this.cilindro('#9aa3a8', [-w * .24, h + .08 / e, 0], .11 / e, .2 / e, .11 / e, 16); this.viga('#4a4e54', [w * .3, h + .3 / e, -d * .1], [w * .3, h + .75 / e, -d * .1], .006 / e, 5); }); } }
    }, o.rot ?? 0);
  }
  templo([x, y, z]: Trio, o: { esc?: number; rot?: number; colunas?: number; cor?: string } = {}) {
    const n = o.colunas ?? 6, w = n * .36, c = o.cor ?? TINTA.marmore, d = 1.5;
    // Coluna canelada: o fuste é uma estrela de vinte pontas rasas, e a luz corre pelos sulcos.
    const fuste = new THREE.Shape(); for (let q = 0; q <= 80; q++) { const a = q / 80 * Math.PI * 2, k = 1 - .07 * Math.abs(Math.sin(a * 10)); if (q) fuste.lineTo(Math.cos(a) * k, Math.sin(a) * k); else fuste.moveTo(k, 0); }
    const coluna = (px: number, pz: number) => { if (this.longe) { this.cilindro(c, [px, .3, pz], .075, .95, .06, 9); return; } const g = new THREE.ExtrudeGeometry(fuste, { depth: 1, bevelEnabled: false, steps: 1 }); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let q = 0; q < p.count; q++) { const k = .078 - .017 * p.getY(q); p.setX(q, p.getX(q) * k); p.setZ(q, p.getZ(q) * k); p.setY(q, p.getY(q) * .9); } g.computeVertexNormals(); this.por(g, c, [px, .33, pz]); this.cilindro(c, [px, .3, pz], .1, .035, .09, 20); this.cilindro(c, [px, 1.2, pz], .062, .05, .095, 20); this.bloco(c, [px, 1.25, pz], [.2, .05, .2]); };
    return this.em([x, y, z], () => { this.com('marmore', () => {
      for (let i = 0; i < 3; i++) this.bloco(c, [0, i * .1, 0], [w + .7 - i * .16, .1, d + .7 - i * .16]);
      for (let i = 0; i < n; i++) for (const s of [-1, 1]) coluna((i - (n - 1) / 2) * .36, s * d / 2);
      for (const s of [-1, 1]) for (let j = 1; j < 4; j++) coluna(s * (n - 1) / 2 * .36, -d / 2 + j * d / 4);
      this.bloco('#d9ccb2', [0, .3, 0], [w - .75, .95, d - .6]); this.bloco(c, [0, 1.3, 0], [w + .16, .07, d + .3]); this.bloco('#dfd3ba', [0, 1.37, 0], [w + .1, .08, d + .24]); this.bloco(c, [0, 1.44, 0], [w + .26, .03, d + .4]);
      if (!this.longe) for (let i = 0; i < n * 2; i++) for (const s of [-1, 1]) for (const q of [-.018, 0, .018]) this.bloco(c, [(i - (n * 2 - 1) / 2) * (w + .05) / (n * 2) + q, 1.37, s * (d / 2 + .125)], [.011, .075, .02]);
      const f = new THREE.Shape(); f.moveTo(-w / 2 - .02, 0); f.lineTo(w / 2 + .02, 0); f.lineTo(0, .33); for (const s of [-1, 1]) { const g = new THREE.ExtrudeGeometry(f, { depth: .06, bevelEnabled: false }); this.por(g, '#e4d9c2', [0, 1.47, s * (d / 2 + .1) - .03]); for (const q of [-1, 1]) this.viga(c, [q * (w / 2 + .1), 1.48, s * (d / 2 + .17)], [0, 1.86, s * (d / 2 + .17)], .03, 6); }
    }); this.telhado('#c97f55', [0, 1.46, 0], d + .4, .42, w + .26, Math.PI / 2); this.porta([0, .3, d / 2 - .29], .3, .72, '#5a3c26');
    }, o.rot ?? 0, o.esc ?? 1);
  }
  piramide([x, y, z]: Trio, base = 3, h = 2, o: { degraus?: number; cor?: string } = {}) {
    const n = o.degraus ?? 0, c = o.cor ?? '#d9b878';
    // Fiadas de bloco, como em Gizé: a face lisa lia como barraca.
    if (!n) { const f = this.longe ? 1 : 30; if (f === 1) return this.cone(c, [x, y, z], base * .707, h, 4, Math.PI / 4); return this.com('pedra', () => { for (let i = 0; i < f; i++) { const s = base * (1 - i / f) + this.sorte(-.012, .012); this.bloco(c, [x, y + i * h / f, z], [s, h / f, s]); } }); }
    // Cada patamar tem talude, moldura e a escadaria central com degraus de verdade, entre duas rampas.
    this.com('pedra', () => {
      for (let i = 0; i < n; i++) { const s = base * (1 - i / n * .75), a = h / n; this.bloco(c, [x, y + i * a, z], [s, a * .78, s]); this.bloco(c, [x, y + i * a + a * .78, z], [s + .06, a * .22, s + .06]); }
      const fim = base * (1 - (n - 1) / n * .75) / 2, frente = base * .5 + .18, m = Math.round(h / .07); for (let i = 0; i < m; i++) { const u = i / m, zf = frente + (fim - frente) * u; this.bloco(o.cor ? '#a8916a' : '#c9aa72', [x, y + u * h, z + zf / 2], [base * .2, h / m, zf]); }
      for (const s of [-1, 1]) this.viga(c, [x + s * base * .115, y, z + frente], [x + s * base * .115, y + h, z + fim], .05, 4);
      this.bloco(c, [x, y + h, z - base * .03], [base * .16, h * .13, base * .12]); this.bloco('#2c2018', [x, y + h, z + base * .031], [base * .05, h * .09, .01]); this.bloco('#8f6b3f', [x, y + h * 1.13, z - base * .03], [base * .19, .05, base * .15]);
    }); return this;
  }
  torre([x, y, z]: Trio, h = 2, r = .42, c: string = TINTA.pedra, teto?: string) {
    return this.em([x, y, z], () => {
      this.com('pedra', () => { this.cilindro(c, [0, 0, 0], r, h, r * .94, 28); this.cilindro(c, [0, 0, 0], r * 1.1, h * .07, r, 28); this.cilindro(c, [0, h * .93, 0], r * .96, h * .035, r * 1.1, 28); this.cilindro(c, [0, h * .965, 0], r * 1.1, h * .035, r * 1.1, 28); });
      if (teto) { this.com('telha', () => this.cone(teto, [0, h, 0], r * 1.28, r * 1.9, 28)); this.viga('#3a3530', [0, h + r * 1.85, 0], [0, h + r * 2.3, 0], .012); }
      else this.com('pedra', () => { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; this.bloco(c, [Math.sin(a) * r * 1.02, h, Math.cos(a) * r * 1.02], [r * .36, .15, r * .16], [0, a, 0]); } });
      const nj = Math.max(1, Math.round(h / .9)); for (let j = 0; j < nj; j++) for (const a of [0, 1.7, -1.7]) { const hy = h * (.3 + j * .6 / nj), rr = r * (1 - .06 * hy / h); this.em([Math.sin(a) * rr, hy, Math.cos(a) * rr], () => { this.com('pedra', () => this.bloco('#cfc4ad', [0, -.02, -.02], [.13, .3, .06])); this.bloco('#241f1b', [0, .02, 0], [.055, .22, .05]); }, a); }
    });
  }
  /** Torre de vigia do século XX: fuste de concreto, cabine envidraçada, guarda-corpo e holofote. */
  guarita([x, y, z]: Trio, h = 2.1, rot = 0) {
    return this.em([x, y, z], () => {
      this.com('reboco', () => { this.bloco('#a9a89e', [0, 0, 0], [.42, h * .68, .42]); this.bloco('#96958c', [0, h * .68, 0], [.92, .07, .92]); this.bloco('#b3b2a8', [0, h * .7, 0], [.74, .2, .74]); this.bloco('#8d8c84', [0, h + .02, 0], [.94, .08, .94]); });
      for (let i = 1; i < 4; i++) this.com('reboco', () => this.bloco('#8f8e85', [0, h * .17 * i, 0], [.43, .012, .43]));
      this.com('vidro', () => this.bloco('#33434a', [0, h * .7 + .2, 0], [.68, h * .3 - .18, .68])); this.com('metal', () => {
        for (const a of [-1, 1]) for (const b of [-1, 0, 1]) { this.bloco('#5b5f61', [a * .35, h * .7 + .2, b * .35], [.035, h * .3 - .18, .035]); this.bloco('#5b5f61', [b * .35, h * .7 + .2, a * .35], [.035, h * .3 - .18, .035]); }
        for (const a of [-1, 1]) for (const q of [.12, .24]) { this.bloco('#3d4042', [a * .45, h * .68 + q, 0], [.014, .014, .92]); this.bloco('#3d4042', [0, h * .68 + q, a * .45], [.92, .014, .014]); }
        for (const s of [-.07, .07]) this.bloco('#3d4042', [s, 0, .235], [.015, h * .68, .015]); for (let i = 1; i < h * .68 / .12; i++) this.bloco('#3d4042', [0, i * .12, .235], [.14, .01, .01]);
        this.cilindro('#3d4042', [.3, h + .1, .3], .02, .1, .02, 8); this.cilindro('#5b5f61', [.3, h + .22, .3], .07, .1, .08, 14, [Math.PI / 2.4, 0, 0]);
      }); this.luzinha('#fff1c4', [.3, h + .2, .42], .05);
    }, rot);
  }
  muralha(a: readonly [number, number], b: readonly [number, number], h = .9, c: string = TINTA.pedra, esp = .26) {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), r = Math.atan2(-dz, dx);
    return this.em([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], () => { this.bloco(c, [0, 0, 0], [l, h, esp]); const n = Math.floor(l / .3); for (let i = 0; i < n; i++) this.bloco(c, [(i - (n - 1) / 2) * l / n, h, 0], [.15, .14, esp]); }, r);
  }
  /** Torreão de pedra com muralha ameada. Só ganha cone de telha quem pedir: na Alta Idade Média ele não existia. */
  castelo([x, y, z]: Trio, esc = 1, c: string = TINTA.pedra, teto?: string) {
    return this.em([x, y, z], () => {
      const s = 1.35, claro = '#cfc4ad', vao = '#1f1914';
      for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.torre([i * s, 0, j * s], 1.55, .34, c, teto);
      for (const [a, b] of [[[-s, -s], [s, -s]], [[-s, -s], [-s, s]], [[s, -s], [s, s]], [[-s, s], [-.36, s]], [[.36, s], [s, s]]] as const) this.muralha(a, b, 1.05, c, .24);
      this.com('pedra', () => {
        // Portão: duas torretas, arco de aduelas e passadiço.
        for (const q of [-1, 1]) { this.bloco(c, [q * .42, 0, s + .06], [.26, 1.42, .4]); this.bloco(claro, [q * .42, 0, s + .06], [.3, .08, .44]); for (const k of [-.07, .07]) this.bloco(c, [q * .42 + k, 1.42, s + .22], [.09, .12, .07]); }
        this.bloco(c, [0, .82, s + .04], [.6, .42, .3]); for (const k of [-.18, 0, .18]) this.bloco(c, [k, 1.24, s + .16], [.1, .11, .07]);
        for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; this.bloco(claro, [Math.cos(a) * .3, .56 + Math.sin(a) * .3 - .045, s + .2], [.075, .09, .05], [0, 0, a]); }
        // Torreão: pé alargado, contrafortes, cordões e ameias.
        this.bloco(c, [0, 0, -.3], [1.36, .16, 1.26]); this.bloco(c, [0, .16, -.3], [1.2, 2.24, 1.1]); for (const q of [.98, 1.72, 2.32]) this.bloco(claro, [0, q, -.3], [1.25, .045, 1.15]);
        for (const a of [-1, 0, 1]) for (const b of [-1, 1]) { this.bloco(c, [a * .54, .1, -.3 + b * .56], [.15, 2.1, .09]); if (a) this.bloco(c, [a * .61, .1, -.3 + b * .46], [.09, 2.1, .15]); }
        for (let i = 0; i < 6; i++) for (const b of [-1, 1]) { const q = -.53 + i * .212; this.bloco(c, [q, 2.4, -.3 + b * .52], [.12, .17, .09]); this.bloco(c, [b * .57, 2.4, -.3 + q * .92], [.09, .17, .11]); }
        for (const [q, h] of [[-.27, 1.2], [.27, 1.2], [-.27, 1.9], [.27, 1.9]]) { this.bloco(claro, [q, h - .03, .262], [.17, .33, .03]); this.cilindro(claro, [q, h + .285, .262], .085, .03, .085, 14, [Math.PI / 2, 0, 0]); }
      });
      this.com('liso', () => { for (const [q, h] of [[-.27, 1.2], [.27, 1.2], [-.27, 1.9], [.27, 1.9]]) { this.bloco(vao, [q, h, .28], [.09, .26, .012]); this.cilindro(vao, [q, h + .25, .28], .045, .02, .045, 12, [Math.PI / 2, 0, 0]); } this.bloco(vao, [0, 0, s + .02], [.56, .6, .3]); this.cilindro(vao, [0, .42, s + .02], .27, .32, .27, 24, [Math.PI / 2, 0, 0]); });
      // Folhas do portão abertas, com ferragem.
      for (const q of [-1, 1]) this.em([q * .27, 0, s + .22], () => { this.com('madeira', () => { for (let i = 0; i < 4; i++) this.bloco(i % 2 ? '#5f432d' : '#6b4b33', [0, .02, .035 + i * .068], [.03, .62, .062]); }); this.com('metal', () => { for (const h of [.14, .46]) this.bloco('#2b2a29', [-q * .018, h, .14], [.008, .03, .27]); }); }, q * .35);
      this.haste([0, 2.4, -.3], [TINTA.vinho], .85, .5);
    }, 0, esc);
  }

  igreja([x, y, z]: Trio, esc = 1, o: { cor?: string; rot?: number; gotica?: boolean } = {}) {
    const c = o.cor ?? TINTA.branco, teto = o.gotica ? '#5b5f69' : TINTA.telha; if (this.escala * esc > .6) { const k = Math.max(1, 1.45 / (this.escala * esc)); x -= Math.sin(o.rot ?? 0) * 1.3 * esc * (k - 1); z -= Math.cos(o.rot ?? 0) * 1.3 * esc * (k - 1); esc *= k; }
    return this.em([x, y, z], () => {
      this.com(o.gotica ? 'pedra' : 'reboco', () => { this.bloco(c, [0, 0, 0], [1, 1, 1.8]); for (const s of o.gotica ? [-.5, .5] : [0]) this.bloco(c, [s, 0, 1.05], [.52, 1.8, .5]); }); this.com('pedra', () => { this.bloco('#a79a84', [0, 0, 0], [1.08, .1, 1.88]); for (const k of [0, 1, 2]) this.bloco('#b5a88f', [0, 0, 1.36 + k * .09], [.62, .12 - k * .04, .1]); }); for (const q of [-.55, 0, .55]) for (const d of [-1, 1]) { this.com('pedra', () => { this.bloco('#c9b991', [d * .5, .3, q - .1], [.03, .42, .2]); this.cilindro('#c9b991', [d * .5, .705, q - .1], .1, .03, .1, 16, [0, 0, Math.PI / 2]); }); this.com('vidro', () => { this.bloco('#28404c', [d * .512, .33, q - .1], [.02, .38, .13]); this.cilindro('#28404c', [d * .512, .7, q - .1], .065, .02, .065, 14, [0, 0, Math.PI / 2]); }); this.com('metal', () => { this.bloco('#33383c', [d * .524, .33, q - .1], [.008, .44, .008]); for (const v of [.42, .54, .66]) this.bloco('#33383c', [d * .524, v, q - .1], [.008, .008, .13]); }); }
      this.telhado(teto, [0, 1, 0], 1.9, .62, 1.14, Math.PI / 2);
      for (const s of o.gotica ? [-.5, .5] : [0]) { this.bloco('#c9b991', [s, 1.16, 1.05], [.57, .05, .55]); this.bloco('#c9b991', [s, 1.76, 1.05], [.6, .06, .58]); this.bloco('#3b322a', [s, 1.32, 1.31], [.18, .3, .02]); this.cilindro('#b08a3e', [s, 1.36, 1.32], .06, .12, .03, 8); this.com('telha', () => this.cone(teto, [s, 1.8, 1.05], .4, o.gotica ? 1.2 : .6, 4, Math.PI / 4)); const t = o.gotica ? 3 : 2.4; this.bloco('#6a563c', [s, t - .05, 1.05], [.04, .34, .04]); this.bloco('#6a563c', [s, t + .1, 1.05], [.2, .04, .04]); }
      this.com('pedra', () => { this.bloco('#c9b991', [0, 0, 1.3], [.4, .54, .03]); this.cilindro('#c9b991', [0, .525, 1.31], .2, .03, .2, 20, [Math.PI / 2, 0, 0]); for (const q of o.gotica ? [-.5, .5] : [0]) for (const v of [-1, 1]) this.bloco('#cfc3a8', [q + v * .25, 0, 1.3], [.05, 1.76, .03]); }); this.porta([0, .02, 1.322], .27, .5); if (o.gotica) this.por(new THREE.CylinderGeometry(.2, .2, .03, 14), '#e0b25a', [0, 1.15, 1.02], [Math.PI / 2, 0, 0], [1, 1, 1], this.luminoso);
    }, o.rot ?? 0, esc);
  }
  palacio([x, y, z]: Trio, o: { w?: number; cor?: string; teto?: string; luz?: boolean; rot?: number; esc?: number; cupula?: boolean } = {}) {
    const w = o.w ?? 3.6, c = o.cor ?? '#e8d9b5';
    return this.em([x, y, z], () => {
      this.com('reboco', () => { this.bloco(c, [0, 0, 0], [w, 1.1, .9]); this.bloco(c, [0, 0, .2], [1.1, 1.5, .9]); }); this.com('pedra', () => this.bloco('#a79a84', [0, 0, 0], [w + .06, .12, .96])); this.bloco('#f4ecd9', [0, .56, 0], [w + .05, .04, .95]); this.bloco('#f4ecd9', [0, 1.05, 0], [w + .1, .06, 1]);
      this.bloco(o.teto ?? '#6c7480', [0, 1.1, 0], [w + .1, .18, 1]); this.telhado(o.teto ?? '#6c7480', [0, 1.5, .2], .95, .36, 1.2, Math.PI / 2);
      if (o.cupula) { this.cilindro(c, [0, 1.6, .1], .42, .35, .42, 14); this.esfera(o.teto ?? '#6c7480', [0, 1.95, .1], .44, [1, .95, 1]); this.viga(TINTA.ouro, [0, 2.3, .1], [0, 2.65, .1], .02); }
      for (let i = 0; i < Math.floor(w / .34); i++) { const px = (i - (Math.floor(w / .34) - 1) / 2) * .34; if (Math.abs(px) < .52) continue; for (const j of [.17, .66]) { this.caixilho([px, j, .455], .13, .27, { luz: o.luz, peitoril: '#f0e6d0' }); this.com('pedra', () => { this.bloco('#f0e6d0', [px, j + .3, .47], [.2, .025, .06]); if (j > .5) for (const s of [-1, 1]) this.bloco('#f0e6d0', [px + s * .045, j + .335, .475], [.11, .02, .05], [0, 0, -s * .42]); }); } if (i % 2) this.com('pedra', () => this.bloco('#f0e6d0', [px + .17, .12, .455], [.045, .93, .03])); }
      this.com('pedra', () => { const n = Math.floor(w / .1); for (let i = 0; i < n; i++) { const px = (i - (n - 1) / 2) * w / n; if (Math.abs(px) > .56) this.bloco('#e4d8bf', [px, 1.015, .5], [.04, .035, .05]); } }); this.porta([0, .12, .655], .3, .66, '#5a3c2a');
      for (const s of [-.46, -.26, .26, .46]) this.com('marmore', () => { this.cilindro(TINTA.branco, [s, .14, .74], .052, 1.12, .042, 20); this.bloco(TINTA.branco, [s, .1, .74], [.13, .05, .13]); this.bloco(TINTA.branco, [s, 1.25, .74], [.13, .05, .13]); }); this.bloco(TINTA.branco, [0, 0, .78], [1.2, .1, .4]);
    }, o.rot ?? 0, o.esc ?? 1);
  }
  fabrica([x, y, z]: Trio, o: { chamines?: number; esc?: number; rot?: number; cor?: string; fumaca?: boolean; luz?: boolean } = {}) {
    const n = o.chamines ?? 2, c = o.cor ?? TINTA.tijolo;
    return this.em([x, y, z], () => {
      this.com('tijolo', () => { this.bloco(c, [0, 0, 0], [2.2, .95, 1.1]); for (let i = 0; i < 7; i++) this.bloco(c, [-1.08 + i * .36, 0, .555], [.06, .92, .05]); this.bloco(c, [0, .88, .56], [2.24, .06, .06]); }); this.com('pedra', () => this.bloco('#8f877a', [0, 0, 0], [2.26, .1, 1.18]));
      for (let i = 0; i < 4; i++) { this.telhado('#6e6a66', [-.82 + i * .55, .95, 0], 1.1, .3, .52, Math.PI / 2); }
      // Janelão de ferro com verga de pedra; portão de carga no meio.
      for (let i = 0; i < 6; i++) { const px = -.9 + i * .36; if (i === 3) { this.com('madeira', () => { this.bloco('#4a3a2c', [px, .02, .565], [.27, .5, .03]); for (const q of [-.06, .06]) this.bloco('#5d4a38', [px + q, .04, .585], [.11, .45, .012]); }); } else this.caixilho([px, .3, .555], .23, .42, { luz: o.luz !== false && i % 2 === 0, madeira: '#33373a', divisoes: 3, peitoril: '#b9ad97' }); this.com('pedra', () => this.bloco('#b9ad97', [px, i === 3 ? .54 : .74, .57], [.29, .04, .04])); }
      for (let i = 0; i < n; i++) { const px = -.7 + i * 1.4 / Math.max(1, n - 1 || 1); this.com('tijolo', () => { this.bloco('#8f4a35', [px, .8, -.3], [.36, .3, .36]); this.cilindro('#8f4a35', [px, 1.05, -.3], .15, 1.55, .1, 24); this.cilindro('#7d3f2c', [px, 2.5, -.3], .1, .1, .13, 24); }); this.com('metal', () => { for (const q of [1.5, 2]) this.cilindro('#3a3530', [px, q, -.3], .17 - (q - 1) * .035, .025, .17 - (q - 1) * .035, 24); }); if (o.fumaca !== false) this.fumaca([px, 2.65, -.3], '#6f6a66', .9, 5); }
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
    // Verde e amarelo pedem losango: em listras, a bandeira do Brasil virava a do Gabão. O azul no fim da paleta acende o círculo, que a do Império não tem; com vermelho no fim é a Etiópia, listrada.
    const brasil = cores[1] === '#e3b83a' && /^#[23]f[78]/.test(cores[0]) && cores.length === 3 && cores[2] !== '#c9412c', disco = brasil && cores[2] !== cores[0];
    const fatia = (i: number) => {
      const p = w / 8, H = .38, lados = [0, .5, 1, .5, 0].map(q => q * H * .41), tira = (f: THREE.Shape, c: string, e: number) => this.por(new THREE.ExtrudeGeometry(f, { depth: e, bevelEnabled: false, curveSegments: 10 }), c, [0, -H / 2, -e / 2]);
      this.bloco(cores[0], [0, -H, 0], [w / 4 + .005, H, .02]);
      const f = new THREE.Shape(), k = .94; f.moveTo(-p, -lados[i] * k); f.lineTo(p, -lados[i + 1] * k); f.lineTo(p, lados[i + 1] * k); f.lineTo(-p, lados[i] * k); tira(f, cores[1], .026);
      if (disco && (i === 1 || i === 2)) { const d = new THREE.Shape(), v = i === 1 ? 1 : -1; d.absarc(v * p, 0, H * .23, v * Math.PI / 2, v * Math.PI / 2 + Math.PI, false); tira(d, cores[2], .032); }
    };
    for (let i = 0; i < 4; i++) this.vivo(() => { if (brasil) return void fatia(i); cores.forEach((c, j) => this.bloco(c, [0, -j * .38 / cores.length - .38 / cores.length, 0], [w / 4 + .005, .38 / cores.length, .02])); }, (g, t) => { g.position.set(x + w / 8 + i * w / 4, y + h + Math.sin(t * 3 - i * .9) * .012 * i, z + Math.sin(t * 3 - i * .9) * .035 * i); g.rotation.y = Math.cos(t * 3 - i * .9) * .14 * i; });
    return this;
  }
  estandarte([x, y, z]: Trio, c: string, h = 1.8, simbolo?: string) { this.cilindro(TINTA.madeira, [x, y, z], .03, h); this.viga(TINTA.madeira, [x - .3, y + h - .05, z], [x + .3, y + h - .05, z], .02); this.bloco(c, [x, y + h - .95, z], [.52, .88, .03]); if (simbolo) this.cilindro(simbolo, [x, y + h - .52, z + .02], .13, .03, .13, 12, [Math.PI / 2, 0, 0]); return this; }
  canhao([x, y, z]: Trio, rot = 0, esc = 1) { return this.em([x, y, z], () => {
    this.com('metal', () => { this.viga(TINTA.ferro, [0, .24, -.24], [0, .37, .52], .085, 20, .058); this.viga(TINTA.ferro, [0, .36, .47], [0, .37, .54], .075, 20, .07); this.viga(TINTA.ferro, [0, .28, 0], [0, .29, .06], .088, 20, .086); this.esfera(TINTA.ferro, [0, .235, -.28], .05, [1, 1, 1], 3); this.viga(TINTA.ferro, [-.2, .19, 0], [.2, .19, 0], .02, 10); });
    for (const s of [-.17, .17]) this.em([s, .19, 0], () => { this.com('madeira', () => { this.anel(TINTA.madeira, [0, 0, 0], .165, .022, [0, Math.PI / 2, 0]); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; this.viga('#7a5a3c', [0, 0, 0], [0, Math.sin(a) * .16, Math.cos(a) * .16], .009, 5); } }); this.com('metal', () => { this.anel('#3a3734', [0, 0, 0], .186, .008, [0, Math.PI / 2, 0]); this.cilindro('#3a3734', [-.02, 0, 0], .03, .04, .03, 12, [0, 0, Math.PI / 2]); }); });
    this.com('madeira', () => { for (const s of [-.1, .1]) this.viga('#6b4a31', [s, .2, .08], [s * .5, .03, -.62], .03, 6); this.bloco('#6b4a31', [0, .13, -.1], [.2, .05, .1]); });
  }, rot, esc); }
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
  sacos(n: number, [x, z]: readonly [number, number], r = .5, c = '#cdb78e') { for (let i = 0; i < n; i++) this.saco(c, [x + this.sorte(-r, r), .11 + (i % 3 === 2 ? .2 : 0), z + this.sorte(-r, r)], .18, [1.1, .85, .9]); return this; }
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
  vapor(esc = 1, c = '#3d4348') {
    return this.em([0, 0, 0], () => {
      const cor = '#e8dcc4', madeira = '#9a7048';
      this.com('metal', () => this.casco('#8a2f28', [[-1.42, .02, .1, .1, .16], [-1.2, -.04, .1, .2, .27], [0, -.05, .1, .26, .29], [1, -.04, .1, .18, .24], [1.46, .02, .1, .02, .04]], .3));
      this.com('metal', () => this.casco(c, [[-1.46, .1, .5, .16, .22], [-1.2, .1, .46, .27, .3], [0, .1, .43, .29, .31], [1, .1, .47, .24, .28], [1.56, .1, .58, .03, .05]], .3));
      this.com('madeira', () => this.bloco(madeira, [-.05, .42, 0], [2.3, .02, .5]));
      const andar = (x: number, y: number, l: number, h: number, w: number) => { this.com('reboco', () => this.bloco(cor, [x, y, 0], [l, h, w])); this.com('madeira', () => this.bloco('#cdbb98', [x, y + h, 0], [l + .08, .02, w + .1])); const n = Math.floor(l / .1); for (const s of [-1, 1]) for (let i = 0; i < n; i++) this.com('vidro', () => this.bloco('#2b3a42', [x + (i - (n - 1) / 2) * .1, y + h * .4, s * w / 2], [.045, h * .38, .012])); };
      andar(-.12, .43, 1.5, .17, .4); andar(-.05, .62, 1.1, .15, .34); andar(.4, .79, .3, .14, .36);
      // Vigias, balaustrada, botes, chaminés estaiadas e mastros.
      for (const s of [-1, 1]) for (let i = 0; i < 15; i++) this.com('metal', () => this.cilindro('#c9b98f', [-1.15 + i * .155, .33, s * .3], .02, .012, .02, 10, [Math.PI / 2, 0, 0]));
      this.com('metal', () => { for (const s of [-1, 1]) { for (const y of [.5, .55]) this.bloco('#d8d2c4', [-.05, y, s * .27], [2.2, .007, .007]); for (let i = 0; i < 20; i++) this.bloco('#d8d2c4', [-1.12 + i * .113, .44, s * .27], [.008, .12, .008]); } });
      for (const s of [-1, 1]) for (const x of [-.55, -.2, .15]) this.em([x, .66, s * .26], () => this.com('madeira', () => this.casco('#efe6d2', [[-.13, .02, .06, .01, .02], [0, 0, .06, .025, .035], [.13, .02, .06, .01, .02]])));
      for (const i of [-.42, .02]) { this.com('metal', () => { this.cilindro('#8c2f3b', [i, .78, 0], .085, .5, .08, 22); this.cilindro('#efe6d2', [i, 1.06, 0], .084, .06, .084, 22); this.cilindro(TINTA.preto, [i, 1.22, 0], .084, .1, .084, 22); }); for (const s of [-1, 1]) this.viga('#4a4540', [i, 1.2, 0], [i - .2, .78, s * .17], .004, 4); }
      for (const x of [-1.12, 1.02]) { this.viga('#8a6a42', [x, .42, 0], [x, 1.45, 0], .018, 8, .01); for (const s of [-1, 1]) this.viga('#4a4540', [x, 1.4, 0], [x + .16, .46, s * .24], .004, 4); } this.viga('#4a4540', [-1.12, 1.42, 0], [1.02, 1.42, 0], .003, 4);
      this.fumaca([-.42, 1.35, 0], '#7a746e', .7, 4);
    }, 0, esc);
  }
  encouracado(esc = 1) {
    return this.em([0, 0, 0], () => {
      const c = '#7c868c', f = TINTA.ferro;
      this.com('metal', () => {
        this.casco('#7a2f2a', [[-1.72, .02, .08, .08, .14], [-1.3, -.04, .08, .2, .27], [0, -.05, .08, .26, .29], [1.2, -.04, .08, .16, .2], [1.9, .02, .08, .02, .03]], .3); this.casco('#66727a', [[-1.76, .08, .36, .14, .2], [-1.3, .08, .35, .27, .28], [0, .08, .35, .29, .29], [1.2, .08, .38, .2, .24], [2, .08, .46, .02, .04]], .3);
        this.bloco(c, [-.1, .34, 0], [1.4, .16, .4]); this.bloco(c, [.3, .5, 0], [.46, .16, .32]); this.bloco(c, [.36, .66, 0], [.26, .16, .26]); this.bloco('#8c969c', [.36, .82, 0], [.32, .02, .34]); this.bloco(c, [-.8, .5, 0], [.3, .1, .28]);
        for (const x of [-.1, -.45]) { this.cilindro('#6b757b', [x, .48, 0], .1, .5, .092, 24); this.cilindro('#22262a', [x, .92, 0], .096, .08, .098, 24); for (const q of [.6, .78]) this.cilindro('#5a646a', [x, q, 0], .104, .012, .104, 24); }
        for (const [i, s] of [[1, 1], [-1.2, -1]] as const) { this.cilindro('#5f6a71', [i, .32, 0], .23, .06, .23, 28); this.casco(c, [[i - .24, .38, .5, .12, .1], [i - .1, .38, .52, .19, .16], [i + .1, .38, .52, .19, .16], [i + .24, .38, .5, .12, .1]], .4); for (const j of [-.07, .07]) { this.viga(f, [i + s * .15, .45, j], [i + s * .66, .52, j], .026, 14, .018); this.viga(f, [i + s * .62, .515, j], [i + s * .68, .523, j], .024, 14); } }
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { this.bloco('#6b757b', [-.6 + i * .25, .36, s * .24], [.1, .08, .08]); this.viga(f, [-.6 + i * .25, .4, s * .28], [-.52 + i * .25, .41, s * .38], .01, 8); }
        for (const x of [.36, -.85]) { this.viga('#5a646a', [x, .6, 0], [x, 1.6, 0], .016, 10, .008); this.viga('#5a646a', [x, 1.3, -.2], [x, 1.3, .2], .006, 6); this.cilindro('#6b757b', [x, 1.1, 0], .05, .06, .06, 16); for (const s of [-1, 1]) this.viga('#3d4448', [x, 1.55, 0], [x - .3, .5, s * .2], .003, 4); }
        for (const s of [-1, 1]) { this.bloco('#aab2b6', [0, .47, s * .285], [3, .006, .006]); for (let i = 0; i < 24; i++) this.bloco('#aab2b6', [-1.5 + i * .13, .36, s * .285], [.006, .11, .006]); for (let i = 0; i < 16; i++) this.cilindro('#2a3034', [-1.3 + i * .16, .24, s * .29], .016, .01, .016, 10, [Math.PI / 2, 0, 0]); }
      }); this.com('vidro', () => { for (let i = 0; i < 5; i++) this.bloco('#26343b', [.5, .72, -.1 + i * .05], [.012, .05, .038]); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) this.bloco('#26343b', [.27 + i * .06, .72, s * .132], [.045, .05, .01]); });
    }, 0, esc);
  }
  canoa(esc = 1, c: string = TINTA.madeira, remadores = 2, o: Pessoa = {}) { return this.em([0, 0, 0], () => { this.chapa(c, [[-.8, .2], [-.6, 0], [.6, 0], [.85, .22], [.6, .13], [-.6, .13]], [0, 0, 0], 0, .26); for (let i = 0; i < remadores; i++) { const x = (i - (remadores - 1) / 2) * .42; this.pessoa([x, .06, 0], { sentada: true, esc: .8, rot: Math.PI / 2, ...o }); this.viga(TINTA.madeiraClara, [x, .4, .1], [x - .1, 0, .34], .014); } }, 0, esc); }
  trem(vagoes = 3, esc = 1, c = '#33383c', carga?: string) {
    return this.em([0, 0, 0], () => {
      const anel = (x: number, r: number) => this.com('metal', () => this.anel('#a88a4a', [x, .38, 0], r, .008, [0, Math.PI / 2, 0]));
      this.com('metal', () => { this.bloco('#26282a', [0, .15, 0], [1.16, .06, .34]); this.cilindro(c, [.14, .38 - .4, 0], .165, .8, .165, 28, [0, 0, Math.PI / 2]); this.esfera('#26282a', [.54, .38, 0], .16, [.25, 1, 1], 2); this.cilindro(c, [.4, .5, 0], .045, .2, .05, 18); this.cilindro('#26282a', [.4, .7, 0], .055, .09, .095, 18); for (const x of [.18, -.02]) { this.cilindro('#a88a4a', [x, .53, 0], .055, .05, .055, 16); this.esfera('#a88a4a', [x, .58, 0], .055, [1, .8, 1], 2); } this.cilindro('#c8b27a', [.58, .53, 0], .045, .06, .045, 14, [0, 0, Math.PI / 2]); });
      for (const x of [.5, .3, .1, -.1]) anel(x, .167); this.luzinha('#ffe6a8', [.615, .56, 0], .03);
      this.com('pintura', () => { this.bloco('#6d2a2c', [-.42, .18, 0], [.38, .28, .4]); for (const x of [-.6, -.25]) for (const z of [-.19, .19]) this.bloco('#6d2a2c', [x, .46, z], [.035, .27, .03]); this.casco('#26282a', [[-.66, .72, .74, .22, .16], [-.6, .72, .79, .235, .12], [-.24, .72, .79, .235, .12], [-.18, .72, .74, .22, .16]], .8); });
      this.com('metal', () => { for (let i = 0; i < 7; i++) this.viga('#4a4e54', [.6, .2, 0], [.74, .05, (i - 3) * .055], .008, 5); for (const z of [-1, 1]) { this.cilindro('#3a3d41', [.46, .145, z * .2], .055, .16, .055, 14, [0, 0, Math.PI / 2]); this.viga('#b9bdbd', [.4, .15, z * .235], [-.28, .13, z * .235], .012, 6); this.viga('#a88a4a', [-.2, .5, z * .17], [.5, .5, z * .15], .006, 5); } });
      const rodas = (x: number, r: number, cor: string) => { for (const z of [-1, 1]) this.em([x, r, z * .19], () => this.com('metal', () => { this.anel(cor, [0, 0, 0], r * .88, r * .13, [0, 0, 0]); this.cilindro(cor, [0, -.02, 0], r * .22, .04, r * .22, 12, [Math.PI / 2, 0, 0]); for (let i = 0; i < 8; i++) this.viga(cor, [0, 0, 0], [Math.cos(i * .785) * r * .84, Math.sin(i * .785) * r * .84, 0], r * .05, 4); })); };
      for (const x of [-.36, -.08, .2]) rodas(x, .13, '#7c2f32'); rodas(.44, .08, '#4a4e54'); this.fumaca([.4, .92, 0], '#cfc7bb', .6, 5);
      for (let v = 1; v <= vagoes; v++) this.em([-v * 1.05, 0, 0], () => {
        for (const x of [-.33, -.17, .17, .33]) rodas(x, .08, '#4a4e54'); this.com('metal', () => { this.bloco('#26282a', [0, .15, 0], [.98, .045, .3]); this.viga('#26282a', [.48, .17, 0], [.58, .17, 0], .02, 6); });
        this.com('madeira', () => { if (carga) { for (const z of [-1, 1]) for (let i = 0; i < 4; i++) this.bloco(i % 2 ? '#6e5138' : '#7b5d42', [0, .2 + i * .055, z * .185], [.94, .05, .018]); for (const x of [-.46, .46]) this.bloco('#6e5138', [x, .2, 0], [.018, .22, .37]); for (const z of [-1, 1]) for (let i = 0; i < 5; i++) this.bloco('#3a3d41', [-.42 + i * .21, .19, z * .198], [.022, .24, .012]); } });
        if (carga) this.com('terra', () => this.casco(carga, [[-.45, .3, .4, .17, .13], [-.2, .3, .53, .175, .09], [.1, .3, .5, .175, .1], [.45, .3, .4, .17, .13]], .6));
        else { this.com('madeira', () => { for (const z of [-1, 1]) for (let i = 0; i < 6; i++) this.bloco(i % 2 ? '#7d4c30' : '#8a5a35', [0, .19 + i * (i > 2 ? .035 : .04), z * .185], [.94, .038, .016]); for (const x of [-.46, .46]) this.bloco('#7d4c30', [x, .19, 0], [.018, .46, .37]); for (const z of [-1, 1]) { this.bloco('#7d4c30', [0, .6, z * .185], [.94, .05, .016]); for (let i = 0; i < 6; i++) this.bloco('#8a5a35', [-.46 + i * .184, .4, z * .185], [.03, .21, .018]); } }); this.com('vidro', () => { for (const z of [-1, 1]) this.bloco('#1b262b', [0, .41, z * .178], [.9, .19, .008]); }); this.com('pintura', () => this.casco('#4a3a30', [[-.52, .64, .66, .2, .16], [-.46, .64, .73, .215, .1], [.46, .64, .73, .215, .1], [.52, .64, .66, .2, .16]], .8)); }
      });
    }, 0, esc);
  }
  trilhos(a: readonly [number, number], b: readonly [number, number]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / .28); return this.em([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], () => { for (let i = 0; i < n; i++) this.bloco(TINTA.madeira, [(i / (n - 1) - .5) * l, 0, 0], [.09, .03, .52]); for (const s of [-.17, .17]) this.bloco(TINTA.aco, [0, .03, s], [l, .035, .03]); }, Math.atan2(-(b[1] - a[1]), b[0] - a[0])); }
  tanque(esc = 1, c = '#66704f') {
    return this.em([0, 0, 0], () => {
      for (const s of [-1, 1]) {
        const giro: [number, number][] = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, x = Math.cos(a), y = Math.sin(a); giro.push([Math.sign(x) * Math.abs(x) ** .5 * .64, .15 + Math.sign(y) * Math.abs(y) ** .7 * .125]); }
        this.com('metal', () => { giro.forEach((p, i) => { const q = giro[(i + 1) % 40]; this.em([0, 0, s * .32], () => this.por(new THREE.BoxGeometry(Math.hypot(q[0] - p[0], q[1] - p[1]) * .86, .028, .17), i % 2 ? '#34352f' : '#3e4038', [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0], [0, 0, Math.atan2(q[1] - p[1], q[0] - p[0])])); }); });
        for (let i = 0; i < 6; i++) this.roda([-.46 + i * .184, .115, s * .33], .085, .13, '#5a6054'); this.com('pintura', () => this.bloco(c, [0, .29, s * .32], [1.26, .02, .2]));
      }
      this.com('reboco', () => { this.casco(c, [[-.6, .2, .36, .24, .23], [-.5, .14, .4, .26, .25], [.3, .14, .4, .26, .25], [.62, .2, .24, .24, .23]], .25); this.casco(c, [[-.42, .4, .48, .15, .12], [-.3, .4, .58, .22, .17], [.08, .4, .59, .23, .17], [.24, .42, .54, .16, .12]], .45); this.cilindro(c, [-.12, .58, .07], .07, .035, .065, 18); });
      this.com('metal', () => { this.viga(c, [.2, .49, 0], [.86, .53, 0], .026, 12, .022); this.cilindro('#3a3d36', [.88, .47, 0], .032, .11, .032, 12, [0, 0, Math.PI / 2]); this.viga('#3a3d36', [.05, .62, -.08], [.24, .63, -.08], .008, 6); this.viga('#3a3d36', [-.34, .5, -.12], [-.4, 1.05, -.12], .004, 4); for (const s of [-1, 1]) this.esfera('#3a3d36', [.5, .33, s * .17], .025, [1, 1, 1], 1); });
      this.com('madeira', () => { this.viga('#6b553e', [-.4, .33, .33], [.2, .33, .33], .012, 6); this.bloco('#5f6a48', [-.45, .4, -.05], [.12, .08, .3]); });
    }, 0, esc);
  }
  /** Corpo de chapa: seções ao longo de x, `[x, base, topo, meia largura embaixo, meia largura em cima]`, com cantos boleados. */
  casco(c: string, s: readonly (readonly [number, number, number, number, number])[], canto = .3) {
    const n = 20, p: number[] = [], idx: number[] = [], suaves: number[][] = [];
    for (let i = 0; i < s.length - 1; i++) for (let k = 0; k < 4; k++) { const u = k / 4, a = s[Math.max(0, i - 1)], b = s[i], d = s[i + 1], e = s[Math.min(s.length - 1, i + 2)]; suaves.push([0, 1, 2, 3, 4].map(q => { const m1 = (d[q] - a[q]) * .3, m2 = (e[q] - b[q]) * .3, u2 = u * u, u3 = u2 * u; return q ? b[q] * (2 * u3 - 3 * u2 + 1) + m1 * (u3 - 2 * u2 + u) + d[q] * (3 * u2 - 2 * u3) + m2 * (u3 - u2) : b[0] + (d[0] - b[0]) * u; })); }
    suaves.push([...s[s.length - 1]]);
    for (const [x, y0, y1, w0, w1] of suaves) for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2, f = (v: number) => Math.sign(v) * Math.abs(v) ** canto, h = (f(Math.sin(a)) + 1) / 2; p.push(x, y0 + (y1 - y0) * h, f(Math.cos(a)) * (w0 + (w1 - w0) * h)); }
    for (let i = 0; i < suaves.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); }
    for (const [i, v] of [[0, 1], [suaves.length - 1, 0]]) { const m = p.length / 3, q = suaves[i]; p.push(q[0], (q[1] + q[2]) / 2, 0); for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; if (v) idx.push(m, a, b); else idx.push(m, b, a); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); return this.por(g, c, [0, 0, 0]);
  }
  /** Pneu, aro e calota; o eixo corre em z. */
  roda([x, y, z]: Trio, r: number, l: number, aro = '#a9adac') {
    const s = Math.sign(z) || 1; this.com('liso', () => { this.anel('#1c1b1a', [x, y, z], r * .8, r * .24, [0, 0, 0]); this.cilindro('#1c1b1a', [x, y - l / 2, z], r * .8, l, r * .8, 22, [Math.PI / 2, 0, 0]); });
    this.com('metal', () => { this.cilindro(aro, [x, y - l * .1, z + s * l * .5], r * .58, l * .2, r * .58, 20, [Math.PI / 2, 0, 0]); this.esfera(aro, [x, y, z + s * l * .6], r * .22, [1, 1, .5], 1); }); this.com('liso', () => { for (let i = 0; i < 6; i++) { const a = i * 1.047; this.esfera('#2a2a2a', [x + Math.cos(a) * r * .4, y + Math.sin(a) * r * .4, z + s * l * .6], r * .07, [1, 1, .4], 0); } }); return this;
  }
  carro(c = '#7a2b33', esc = 1) {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => this.casco(c, [[-.6, .13, .27, .19, .17], [-.57, .1, .31, .235, .2], [-.36, .09, .335, .25, .225], [0, .09, .335, .25, .23], [.3, .09, .325, .25, .22], [.53, .1, .28, .24, .2], [.6, .13, .23, .2, .18]], .42));
      this.com('vidro', () => this.casco('#1b262b', [[-.43, .29, .31, .2, .19], [-.29, .29, .475, .218, .168], [.08, .29, .48, .218, .17], [.29, .29, .31, .205, .19]], .4));
      this.com('pintura', () => { this.casco(c, [[-.31, .468, .478, .15, .14], [-.24, .468, .5, .175, .15], [.06, .468, .5, .175, .15], [.12, .462, .472, .155, .145]], .5); for (const z of [-1, 1]) { this.viga(c, [-.42, .32, z * .2], [-.28, .48, z * .168], .013, 6); this.viga(c, [.28, .32, z * .2], [.1, .48, z * .168], .011, 6); this.viga(c, [-.08, .32, z * .222], [-.08, .48, z * .173], .011, 6); } });
      this.com('metal', () => { for (const x of [-.61, .6]) this.viga('#b9bdbd', [x, .15, -.21], [x, .15, .21], .02, 8); this.bloco('#5a5f62', [.59, .185, 0], [.02, .05, .2]); for (const z of [-1, 1]) { this.bloco('#b9bdbd', [0, .265, z * .249], [.98, .007, .006]); for (const x of [-.13, .02]) this.bloco('#b9bdbd', [x, .285, z * .248], [.05, .01, .014]); this.esfera('#b9bdbd', [.24, .35, z * .25], .024, [.6, .8, 1], 1); this.cilindro('#cfd2d0', [.565, .195, z * .165], .036, .03, .036, 14, [0, 0, Math.PI / 2]); } });
      for (const z of [-1, 1]) { this.com('vidro', () => { this.esfera('#e8ecec', [.585, .21, z * .165], .031, [.5, 1, 1], 1); this.bloco('#8d1f1a', [-.6, .21, z * .16], [.02, .045, .06]); }); for (const x of [-.37, .37]) { this.com('liso', () => this.cilindro('#151413', [x, .075, z * .2], .125, .1, .125, 20, [Math.PI / 2, 0, 0])); this.roda([x, .1, z * .232], .1, .06); } }
    }, 0, esc);
  }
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
  /** Ônibus rodoviário: teto curvo, fileira de janelas, porta e bagageiro. */
  onibus(c = '#f0e8d6', faixa = '#a8433a', esc = 1) {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => { this.casco(c, [[-1.6, .2, 1.02, .4, .37], [-1.54, .16, 1.12, .44, .41], [1.46, .16, 1.12, .44, .41], [1.58, .17, 1.04, .42, .36], [1.63, .2, .52, .38, .37]], .22); this.casco(faixa, [[-1.57, .4, .52, .445, .445], [1.56, .4, .52, .44, .44]], .1); });
      this.com('vidro', () => { for (const s of [-1, 1]) for (let i = 0; i < 8; i++) this.bloco('#22313a', [-1.3 + i * .35, .64, s * .425], [.315, .3, .014], [-s * .04, 0, 0]); this.bloco('#22313a', [1.6, .56, 0], [.02, .42, .72], [0, 0, .1]); this.bloco('#22313a', [-1.585, .66, 0], [.02, .28, .6]); for (const s of [-1, 1]) { this.esfera('#e8ecec', [1.62, .32, s * .28], .05, [.4, 1, 1], 2); this.bloco('#8d1f1a', [-1.6, .3, s * .33], [.02, .12, .06]); } });
      this.com('metal', () => { for (const s of [-1, 1]) { this.viga('#b9bdbd', [-1.5, .59, s * .435], [1.5, .59, s * .435], .008, 5); this.viga('#2f3234', [1.56, .95, s * .36], [1.68, .82, s * .47], .01, 5); this.bloco('#2f3234', [1.68, .66, s * .48], [.03, .16, .07]); for (let i = 0; i < 4; i++) this.bloco('#6d7071', [-.45 + i * .3, .2, s * .443], [.27, .16, .006]); } this.viga('#77797a', [1.64, .2, -.4], [1.64, .2, .4], .03, 8); this.bloco('#2b2d2f', [1.24, .2, .443], [.3, .74, .01]); this.bloco('#9aa0a1', [1.24, .2, .449], [.012, .72, .008]); for (let i = 0; i < 6; i++) this.bloco('#2f3234', [-1.61, .4 + i * .03, 0], [.012, .014, .5]); this.bloco('#d8d4c8', [-.2, 1.1, 0], [.7, .06, .5]); });
      for (const s of [-1, 1]) for (const x of [-1.05, .98]) { this.com('liso', () => this.cilindro('#151413', [x, .16, s * .36], .22, .14, .22, 22, [Math.PI / 2, 0, 0])); this.roda([x, .19, s * .39], .19, .11, '#9aa0a1'); }
    }, 0, esc);
  }
  caminhao(c = '#5a6b4a', carga: string = TINTA.madeiraClara, esc = 1) {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => { this.casco(c, [[.27, .15, .5, .22, .2], [.31, .13, .6, .225, .195], [.48, .13, .605, .225, .195], [.57, .13, .43, .225, .205], [.6, .13, .37, .2, .18]], .36); this.casco(c, [[.56, .14, .35, .15, .14], [.7, .14, .345, .145, .13], [.8, .16, .3, .125, .11]], .5); for (const z of [-1, 1]) this.em([0, 0, z * .205], () => this.casco(c, [[.4, .12, .14, .045, .045], [.52, .2, .235, .05, .045], [.69, .2, .235, .05, .045], [.79, .13, .155, .045, .04]], .6)); });
      this.com('vidro', () => { this.bloco('#1b262b', [.545, .45, 0], [.03, .12, .34], [0, 0, .32]); for (const z of [-1, 1]) this.bloco('#1b262b', [.42, .43, z * .21], [.16, .12, .02], [z * .09, 0, 0]); for (const z of [-1, 1]) this.esfera('#e8ecec', [.79, .27, z * .16], .036, [.5, 1, 1], 1); });
      this.com('metal', () => { for (let i = 0; i < 6; i++) this.bloco('#8d9291', [.8, .165, (i - 2.5) * .032], [.02, .13, .012]); this.viga('#77797a', [.84, .13, -.23], [.84, .13, .23], .018, 8); for (const z of [-1, 1]) { this.cilindro('#77797a', [.77, .235, z * .16], .04, .06, .04, 12, [0, 0, Math.PI / 2]); this.bloco('#3a3a38', [.42, .1, z * .25], [.24, .015, .07]); this.viga('#77797a', [.52, .4, z * .22], [.56, .47, z * .29], .005, 4); this.bloco('#26282a', [.56, .45, z * .3], [.01, .07, .04]); } });
      this.com('madeira', () => { this.bloco('#4c4740', [-.12, .12, 0], [1.12, .05, .2]); this.bloco('#6d5640', [-.23, .185, 0], [.98, .035, .5]); for (const z of [-1, 1]) for (let i = 0; i < 4; i++) this.bloco(i % 2 ? '#7d6348' : '#8a6e50', [-.23, .235 + i * .062, z * .245], [.98, .046, .016]); for (const x of [-.72, .255]) for (let i = 0; i < 4; i++) this.bloco('#836849', [x, .235 + i * .062, 0], [.016, .046, .49]); for (const z of [-1, 1]) for (let i = 0; i < 5; i++) this.bloco('#5d4834', [-.69 + i * .23, .19, z * .258], [.03, .3, .016]); });
      if (carga !== 'vazio') this.com(PELA_COR.get(carga) === FEITO.madeira ? 'pano' : 'terra', () => { if (PELA_COR.get(carga) === FEITO.madeira) for (let i = 0; i < 12; i++) this.esfera(i % 3 ? '#c4ae84' : '#ad966c', [-.6 + (i % 4) * .25, .27 + Math.floor(i / 8) * .13, (i % 8 < 4 ? -1 : 1) * .11], .125, [1.05, .62, .9], 2); else this.casco(carga, [[-.7, .22, .4, .22, .16], [-.4, .22, .55, .23, .12], [0, .22, .52, .23, .13], [.22, .22, .42, .22, .17]], .6); });
      for (const z of [-1, 1]) for (const x of [-.52, -.28, .61]) this.roda([x, .115, z * .225], .115, .075, '#7d8078');
    }, 0, esc);
  }
  carroca(carga = '#c9b38a', esc = 1) { return this.em([0, 0, 0], () => { this.bloco(TINTA.madeiraClara, [-.3, .26, 0], [.9, .07, .5]); for (const s of [-.24, .24]) this.bloco(TINTA.madeira, [-.3, .3, s], [.9, .14, .03]); this.anel(TINTA.madeira, [-.3, .21, .3], .19, .03, [0, 0, 0]); this.anel(TINTA.madeira, [-.3, .21, -.3], .19, .03, [0, 0, 0]); for (let i = 0; i < 4; i++) this.esfera(carga, [-.6 + i * .2, .42, i % 2 ? .1 : -.1], .15, [1, .8, 1], 1); this.em([.55, 0, 0], () => this.cavalo('#7a5638')); }, 0, esc); }
  cavalo(c = '#6e4a30', cavaleiro?: Pessoa) {
    this.modelo('cavalo', { [BICHO.pelo]: c, [BICHO.crina]: c === '#e6dccb' || c === '#f2ead8' ? '#cfc4b0' : '#1d1613', [BICHO.couro]: '#7a4a28' });
    if (cavaleiro) this.pessoa([-.03, .485, 0], { ...cavaleiro, montado: true, rot: Math.PI / 2 }); return this;
  }
  camelo(c = '#c29a62') { this.modelo('camelo', { [BICHO.pelo]: c }); this.com('pano', () => { this.bloco('#a8433a', [-.13, .78, 0], [.3, .05, .24]); for (const s of [-1, 1]) this.bloco('#8c3a30', [-.13, .52, s * .17], [.26, .24, .08]); }); return this; }
  boi(c = '#e6dccb') { return this.modelo('boi', { [BICHO.pelo]: c, [BICHO.crina]: '#3a2f28', [BICHO.casco]: '#3a322c', [BICHO.chifre]: '#d8ccb0' }); }
  ovelha(c = '#efe8d8') { return this.modelo('ovelha', { [BICHO.pelo]: c }); }
  /** Asa com perfil: borda de ataque redonda, bordo de fuga fino, ponta afilada. */
  private asa(c: string, [x, y, z]: Trio, corda: number, ponta: number, vao: number, recuo: number, sobe = 0, grossa = .12) {
    const p: number[] = [], idx: number[] = [], perfil = [[.5, 0], [.44, .5], [.25, 1], [-.1, .8], [-.5, .05], [-.1, -.35], [.25, -.5], [.44, -.3]], n = perfil.length;
    for (const l of [-1, 0, 1]) { const k = l ? ponta : corda; for (const [a, b] of perfil) p.push(a * k - Math.abs(l) * recuo, b * k * grossa + Math.abs(l) * sobe, l * vao); }
    for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); } for (let j = 1; j < n - 1; j++) idx.push(0, j + 1, j, 2 * n, 2 * n + j, 2 * n + j + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); return this.por(g, c, [x, y, z]);
  }
  /** Leme em pé: contorno no plano do voo, com espessura. */
  private leme(c: string, pts: readonly (readonly [number, number])[], e: number) { const f = new THREE.Shape(); pts.forEach(([a, b], i) => i ? f.lineTo(a, b) : f.moveTo(a, b)); const g = new THREE.ExtrudeGeometry(f, { depth: e, bevelEnabled: false }); g.translate(0, 0, -e / 2); return this.por(g, c, [0, 0, 0]); }
  aviao(esc = 1, c = '#8a939b', biplano = false) {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => {
        this.casco(c, [[-.82, .02, .07, .012, .012], [-.5, -.05, .09, .04, .04], [-.05, -.1, .12, .075, .065], [.35, -.11, .11, .085, .08], [.6, -.1, .1, .085, .085], [.7, -.07, .07, .06, .06]], .8);
        this.asa(c, [.18, biplano ? -.06 : -.07, 0], .38, biplano ? .32 : .22, 1.02, biplano ? 0 : .06, biplano ? .02 : .08); if (biplano) this.asa(c, [.24, .34, 0], .38, .32, 1.06, 0, .02);
        this.asa(c, [-.7, .05, 0], .2, .13, .34, .03); this.leme(c, [[-.62, .06], [-.7, .26], [-.78, .29], [-.84, .24], [-.83, .04]], .02);
      });
      if (biplano) for (const s of [-.75, -.28, .28, .75]) { for (const x of [.1, .34]) this.com('madeira', () => this.viga('#7a5a3c', [x - .05, -.05, s], [x, .35, s], .009, 6)); this.viga('#3a3734', [.05, -.05, s], [.34, .35, s], .003, 3); }
      this.com('vidro', () => this.casco('#22333c', [[-.12, .08, .12, .03, .02], [0, .09, .19, .055, .035], [.14, .09, .18, .055, .035], [.24, .08, .11, .04, .03]], .7)); this.com('metal', () => { this.cilindro('#3a3f42', [.69, 0, 0], .062, .02, .062, 20, [0, 0, Math.PI / 2]); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) this.cilindro('#2a2c2e', [.5 + i * .04, 0, s * .088], .009, .03, .009, 8, [0, 0, .9]); this.viga('#4a5054', [.3, -.08, s * .12], [.36, -.27, s * .2], .012, 6); } }); for (const s of [-1, 1]) this.em([.36, -.27, s * .2], () => this.roda([0, 0, 0], .065, .03, '#6b7276'));
      this.com('pano', () => { for (const s of [-1, 1]) this.cilindro('#e8e2d2', [.2, biplano ? .372 : -.02, s * .72], .075, .006, .075, 24); });
      this.girar(() => { this.com('madeira', () => { for (const s of [-1, 1]) this.bloco('#4a3322', [0, s > 0 ? .03 : -.32, 0], [.014, .29, .055], [0, s * .4, 0]); }); this.esfera('#9aa2a6', [.02, 0, 0], .04, [1.3, 1, 1], 3); }, [.74, 0, 0], 22, 'x');
    }, 0, esc);
  }
  /** Avião de passageiros: fuselagem longa, asa enflechada, turbinas e fileira de janelas. */
  jato(esc = 1, c = '#eceae4', faixa = '#2f6b4a') {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => {
        this.casco(c, [[-1.02, .06, .11, .01, .01], [-.8, .0, .12, .04, .04], [-.45, -.07, .12, .09, .09], [0, -.09, .12, .1, .1], [.55, -.09, .12, .1, .1], [.8, -.08, .1, .085, .085], [.95, -.05, .04, .035, .035], [.98, -.02, .01, .01, .01]], .95);
        for (const s of [-1, 1]) this.bloco(faixa, [.05, .005, s * .0995], [1.5, .018, .004]);
        this.asa('#dcdcd8', [.14, -.06, 0], .46, .13, 1.05, .42, .07, .1); this.asa('#dcdcd8', [-.86, .07, 0], .2, .08, .36, .13, .02, .1); this.leme(faixa, [[-.66, .1], [-.86, .4], [-.97, .4], [-.94, .1]], .02);
      });
      for (const s of [-1, 1]) { this.com('metal', () => { this.cilindro('#b9bec0', [.14, -.13, s * .36], .055, .24, .045, 24, [0, 0, -Math.PI / 2]); this.cilindro('#1c2022', [.262, -.13, s * .36], .046, .004, .046, 24, [0, 0, -Math.PI / 2]); this.bloco('#c4c8c9', [.1, -.09, s * .36], [.16, .05, .014]); }); for (let i = 0; i < 24; i++) this.com('vidro', () => this.bloco('#1f2d35', [-.5 + i * .05, .03, s * .1], [.02, .026, .006])); this.com('metal', () => { for (const x of [.62, -.55]) this.bloco('#c9ccca', [x, -.05, s * .098], [.055, .11, .005]); }); this.com('metal', () => this.viga('#7d8488', [-.02, -.08, s * .14], [-.02, -.2, s * .14], .01, 8)); this.em([-.02, -.2, s * .14], () => this.roda([0, 0, 0], .035, .03, '#8a9296')); this.com('vidro', () => this.bloco('#1b272e', [.86, .045, s * .032], [.03, .024, .05], [0, -s * .5, .5])); }
      this.com('metal', () => this.viga('#7d8488', [.72, -.08, 0], [.72, -.2, 0], .009, 8)); this.em([.72, -.2, 0], () => this.roda([0, 0, 0], .03, .025, '#8a9296'));
    }, 0, esc);
  }
  helicoptero(esc = 1, c = '#5f6b4c') {
    return this.em([0, 0, 0], () => {
      this.com('pintura', () => { this.casco(c, [[-.38, 0, .16, .05, .05], [-.2, -.16, .2, .17, .14], [.1, -.22, .22, .21, .17], [.36, -.21, .12, .19, .13], [.52, -.14, -.02, .09, .06]], .7); this.viga(c, [-.3, .07, 0], [-1.15, .14, 0], .07, 16, .028); this.leme(c, [[-1.02, .12], [-1.2, .38], [-1.28, .38], [-1.22, .1]], .02); this.asa(c, [-.98, .12, 0], .12, .08, .2, .02); this.casco(c, [[-.26, .18, .24, .06, .04], [-.05, .2, .31, .08, .06], [.16, .2, .26, .06, .04]], .6); });
      this.com('vidro', () => { this.casco('#22333c', [[.2, -.02, .19, .2, .16], [.34, -.06, .13, .195, .135], [.48, -.08, .02, .12, .08]], .7); for (const s of [-1, 1]) this.bloco('#22333c', [.04, -.01, s * .198], [.17, .13, .012], [s * .1, 0, 0]); });
      this.com('metal', () => { this.cilindro('#4a4f50', [-.02, .3, 0], .022, .1, .018, 12); for (const s of [-.18, .18]) { this.viga('#4a4f50', [-.32, -.34, s], [.42, -.34, s], .014, 8); this.viga('#4a4f50', [.42, -.34, s], [.5, -.29, s], .014, 8); for (const x of [-.14, .22]) this.viga('#4a4f50', [x, -.2, s * .7], [x, -.34, s], .011, 6); } });
      this.girar(() => { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; this.bloco('#33363a', [Math.cos(a) * .56, 0, -Math.sin(a) * .56], [1.02, .01, .06], [0, a, 0]); } this.cilindro('#4a4f50', [0, -.02, 0], .045, .05, .045, 14); }, [-.02, .4, 0], 18); this.girar(() => { this.bloco('#33363a', [0, -.17, 0], [.03, .34, .01]); this.bloco('#33363a', [0, -.015, 0], [.34, .03, .01]); }, [-1.21, .26, .04], 26, 'z');
    }, 0, esc);
  }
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
    if (this.forro.pos.length) { const m = this.forro.malha(this.mat.solido, false); m.receiveShadow = true; g.add(m); this.tri += this.forro.pos.length / 9; this.forro = new Lote(); }
    if (this.folhagem.pos.length) { const m = this.folhagem.malha(this.mat.folhagem, true); m.geometry.setAttribute('uv', m.geometry.attributes.tela); g.add(m); }
    if (this.mata.pe.length) g.add(this.mata.malha(this.mat.mata, true));
    if (this.relva.pe.length) g.add(this.relva.malha(this.mat.mata, false));
    if (this.luminoso.pos.length) g.add(this.luminoso.malha(this.mat.luz, false));
    if (this.veu.pos.length) g.add(this.veu.malha(this.mat.veu, false));
    this.tri += (this.solido.pos.length + this.folhagem.pos.length + this.luminoso.pos.length + this.veu.pos.length + this.mata.pe.length + this.relva.pe.length) / 9;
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
