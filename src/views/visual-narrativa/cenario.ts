import { CAPINS, SECOS, SOMBRA } from './mata';
import type { Paisagem } from './materia';
import { gente } from './turma';
import { bando, type Bicho, type Lugar } from './fauna';
import { asa } from './miudos';
import { centelhas, feixesDeSol, fio, type Fluxo } from './luzes';
import * as THREE from 'three';
import { FEITO, KitBase, TINTA, grau, suave, type MateriaisDoKit, type Pessoa, type Trio } from './kit';
import { KitGeo } from './geografia';
import type { Ato, ChaoDoAto, FundoDoAto } from './tipos';

/** Até aqui o chão é plano: é onde a ação acontece. Depois vêm relevo e horizonte. */
const PLANO = 8;
const LONGE = 34;
/** Relevo barato e repetível; só precisa parecer terreno visto de longe. */
const onda = (x: number, z: number) => .5 + .22 * Math.sin(x * .31 + 1.3) * Math.cos(z * .27) + .18 * Math.sin(x * .13 - z * .19 + .7) + .1 * Math.sin(x * .7 + z * .53);

const SOLO: Record<Exclude<ChaoDoAto, 'mapa' | 'mar' | 'palco' | 'espaco'>, { c: string; b: string; alto: number }> = {
  grama: { c: '#7f8558', b: '#9a9364', alto: 1.5 }, areia: { c: '#dcc192', b: '#cfae7c', alto: 1.6 }, neve: { c: '#eef2f4', b: '#d5dfe4', alto: 1.7 },
  lama: { c: '#75624b', b: '#5f513f', alto: .8 }, cidade: { c: '#b9ad97', b: '#a79b86', alto: .15 }, mata: { c: '#66704a', b: '#54573a', alto: 1.1 }, pedra: { c: '#cfc4ac', b: '#bdb199', alto: .5 },
};
const FUNDO_PADRAO: Record<ChaoDoAto, FundoDoAto> = { grama: 'colinas', areia: 'dunas', neve: 'montanhas', lama: 'devastado', cidade: 'casario', mata: 'floresta', pedra: 'colinas', mar: 'mar', palco: 'gabinete', mapa: 'nada', espaco: 'nada' };
const SALAS: Partial<Record<FundoDoAto, { parede: string; friso: string; rodape: string; piso: [string, string]; janela: string }>> = {
  gabinete: { parede: '#8a6a4c', friso: '#6d4d33', rodape: '#543a27', piso: ['#a87b50', '#96693f'], janela: '#f3deaa' },
  palacio: { parede: '#d8c6a0', friso: '#c79a45', rodape: '#a88a5a', piso: ['#e6dac1', '#a9977b'], janela: '#f7ecc8' },
  nave: { parede: '#b3a58c', friso: '#8f8169', rodape: '#7a6d58', piso: ['#a89a82', '#94866f'], janela: '#8fb4c9' },
  moderno: { parede: '#cfd3d0', friso: '#9aa5a6', rodape: '#6f7a7c', piso: ['#c4c7c2', '#b2b7b3'], janela: '#dcecf2' },
  galpao: { parede: '#8f5844', friso: '#5b4a42', rodape: '#4f4541', piso: ['#8a7358', '#7a654c'], janela: '#cfdde0' },
  pedra: { parede: '#8b7f6c', friso: '#6f6453', rodape: '#5b5144', piso: ['#97896f', '#85785f'], janela: '#f0b765' },
};

const PAISAGEM: Partial<Record<FundoDoAto, Paisagem>> = { colinas: 'colinas', campos: 'campos', dunas: 'dunas', montanhas: 'montanhas', serra: 'serra', sertao: 'sertao', andes: 'andes', floresta: 'floresta', devastado: 'devastado', casario: 'casario', bairro: 'casario', metropole: 'metropole', fabricas: 'fabricas', antiga: 'antiga', oriente: 'dunas', costa: 'costa' };
export const ehSala = (a: Ato) => !!SALAS[a.fundo ?? FUNDO_PADRAO[a.chao]];
/** A foto de horizonte do ato. Mar aberto, mapa, sala e espaço não têm terra ao fundo. */
export function paisagemDo(a: Ato): Paisagem | null {
  const f = a.fundo ?? FUNDO_PADRAO[a.chao]; if (a.chao === 'mapa' || a.chao === 'espaco' || a.luz === 'espaco' || ehSala(a)) return null;
  if (a.chao === 'neve' && f !== 'montanhas') return 'inverno';
  return PAISAGEM[f] ?? (a.chao === 'mar' || f === 'mar' ? null : a.chao === 'areia' ? 'sertao' : 'campos');
}

export class Kit extends KitGeo {
  /** Trechos do horizonte. O palco esconde o que ficar entre a câmera e a cena. */
  readonly setores: { grupo: THREE.Object3D; angulo: number }[] = [];
  constructor(mat: MateriaisDoKit, semente = 7) { super(mat, semente); }
  /** Animais com pelo e passo próprios. Um sozinho fica na origem, para andar dentro de `percurso`. */
  fauna(b: Bicho, lugares: readonly Lugar[] = [{ em: [0, 0, 0], jeito: 'anda' }]) {
    const { malha, mover, triangulos } = bando(b, lugares, this.mat.tempo, () => this.sorte()); malha.applyMatrix4(this.topo); this.pai.add(malha); this.tri += triangulos; if (mover) this.atualizacoes.push(mover); return this;
  }
  /** Luz que anda de um ponto a outro, sem parar: energia, calor, nutriente. */
  centelhas(f: Fluxo) { const m = centelhas(f, this.mat.tempo, () => this.sorte()); m.applyMatrix4(this.topo); this.pai.add(m); this.tri += (f.n ?? 14) * 2; return this; }
  /** Linha de luz traçada entre `de` e `ate` do ato. */
  traco(pontos: readonly (readonly [number, number, number])[], cor: string, o: { de?: number; ate?: number; r?: number } = {}) { const { grupo, ir, triangulos } = fio(pontos, cor, o.r ?? .022), de = o.de ?? 0, ate = o.ate ?? .85; grupo.applyMatrix4(this.topo); this.pai.add(grupo); this.tri += triangulos; ir(0); this.atualizacoes.push((_t, p) => ir((p - de) / (ate - de))); return this; }
  /** Sol descendo entre as árvores. */
  feixes(lugares: Parameters<typeof feixesDeSol>[0], cor = '#ffe9b8', forca = .16, inclina = .28) { const m = feixesDeSol(lugares, cor, forca, inclina, this.mat.tempo); this.pai.add(m); this.tri += lugares.length * 2; return this; }
  // Pedra aparelhada vale para qualquer cor de muralha.
  override torre(...a: Parameters<KitBase['torre']>) { return this.com('pedra', () => super.torre(...a)); }
  override muralha(...a: Parameters<KitBase['muralha']>) { return this.com('pedra', () => super.muralha(...a)); }

  private noLeito(x: number, z: number) {
    let u = 1; for (const l of this.leitos) { const d = Math.abs(-(x - l.x) * Math.sin(-l.giro) + (z - l.z) * Math.cos(l.giro)); u = Math.min(u, suave((d - l.meia - .3) / 5)); } return u;
  }
  private alto = 0;
  /** Altura do terreno fora da área plana, para nada flutuar no horizonte. */
  altura(x: number, z: number) { const r = Math.hypot(x, z); return this.alto * onda(x, z) * suave((r - PLANO) / 9) * this.noLeito(x, z); }

  /** Chão, horizonte e vida ambiente. Vem depois da cena, para desviar dos rios. */
  ambientar(ato: Ato) {
    const fundo = ato.fundo ?? FUNDO_PADRAO[ato.chao];
    if (ato.chao === 'mapa') { this.mesaDeMapas(); return this; }
    // Sem chão: estrelas em volta toda, porque a câmera também olha para baixo.
    if (ato.chao === 'espaco') { for (let i = 0; i < 520; i++) { const v = this.sorte(-1, 1), a = this.sorte(0, 6.283), k = Math.sqrt(1 - v * v) * 58; this.luzinha(i % 7 ? '#dfe8ff' : '#ffe2b4', [Math.cos(a) * k, v * 58, Math.sin(a) * k], .05 + this.sorte() ** 4 * .14); } return this; }
    if (SALAS[fundo]) { this.sala(fundo); return this; }
    if (ato.chao === 'mar') this.agua([0, -.05, 0], LONGE * 2, LONGE * 2, true);
    else this.terreno(SOLO[ato.chao === 'palco' ? 'pedra' : ato.chao], ato.chao, ato.limpo);
    this.longe = true; this.horizonte(fundo, ato); this.longe = false; if (ato.chao !== 'mar') this.entorno(fundo, ato); this.vida(ato);
    return this;
  }
  private terreno(s: { c: string; b: string; alto: number }, tipo: ChaoDoAto, limpo?: Ato['limpo']) {
    this.alto = s.alto; this.verde = tipo === 'grama' || tipo === 'mata';
    const raios = [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.8, 11.4, 13.4, 16, 19.5, 24, 29, LONGE], n = 56, pos: number[] = [], idx: number[] = [];
    raios.forEach((r, i) => { for (let j = 0; j < n; j++) { const a = (j + (i % 2) * .5) / n * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; pos.push(x, this.altura(x, z), z); } });
    for (let i = 0; i < raios.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; idx.push(a, d, c, a, b, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const outra = new THREE.Color(s.b), pedra = tipo === 'cidade' || tipo === 'pedra';
    this.solido.add(g, new THREE.Matrix4(), s.c, 0, null, (x, _y, z, c) => { c.lerp(outra, Math.min(1, Math.max(0, onda(x * 3.1, z * 2.7) * 1.3 - .25))); }, pedra ? FEITO.calcada : tipo === 'areia' ? FEITO.areia : tipo === 'neve' ? FEITO.neve : tipo === 'lama' ? FEITO.terra : FEITO.relva);
    // Miudezas do chão, mais densas perto da ação: é o que se vê no plano fechado.
    const perto = (f: (x: number, z: number) => void, k: number) => { for (let i = 0; i < k; i++) { const a = this.sorte(0, 6.283), r = Math.sqrt(this.sorte()) * 11, x = Math.cos(a) * r, z = Math.sin(a) * r; if ((limpo && Math.abs(x - limpo[0]) < limpo[2] && Math.abs(z - limpo[1]) < limpo[3]) || (this.leitos.length && this.noLeito(x, z) < .02)) continue; f(x, z); } };
    if (tipo === 'grama' || tipo === 'mata') {
      perto((x, z) => { if (Math.hypot(x, z * 1.3) < 4.8 && this.sorte() < .8) return; this.planta(tipo === 'mata' && this.sorte() > .55 ? SOMBRA : this.sorte() > .8 ? SECOS : CAPINS, [x, this.altura(x, z), z], this.sorte(.1, .26)); }, 4200);
      perto((x, z) => this.em([x, this.altura(x, z), z], () => this.solto(.4, () => { this.cone('#6d8b4c', [0, 0, 0], .01, .13, 3); this.esfera(['#f1d36b', '#e9e2f0', '#d9766a'][Math.floor(this.sorte(0, 2.99))], [0, .14, 0], .028, [1, .7, 1], 0); })), 46);
      perto((x, z) => this.pedra('#9a907d', [x, this.altura(x, z), z], this.sorte(.04, .11)), 26);
    } else if (pedra) {
      perto((x, z) => this.pedra('#a69a84', [x, 0, z], this.sorte(.015, .045)), 60);
    } else {
      perto((x, z) => this.esfera(tipo === 'neve' ? '#ffffff' : tipo === 'areia' ? '#c9a873' : '#5a4c3b', [x, this.altura(x, z), z], this.sorte(.05, .17), [1.5, .45, 1.2], 0), 90);
      if (tipo === 'areia') perto((x, z) => this.em([x, this.altura(x, z), z], () => this.solto(.4, () => { this.planta(SECOS, [0, 0, 0], this.sorte(.14, .3), '#b09a62'); })), 60);
      if (tipo === 'lama') perto((x, z) => this.cilindro('#54616a', [x, .004, z], this.sorte(.1, .3), .008, this.sorte(.1, .3), 9), 16);
    }
  }

  /** Divide o horizonte em gomos. `fn` recebe ângulo e raio sorteados. */
  private gomos(porGomo: number, r0: number, r1: number, fn: (x: number, z: number, i: number) => void) {
    const n = 12;
    for (let s = 0; s < n; s++) {
      const angulo = s / n * Math.PI * 2;
      this.vivo(() => { for (let i = 0; i < porGomo; i++) { const a = angulo + ((i + .5) / porGomo - .5 + this.sorte(-.04, .04)) * (Math.PI * 2 / n), r = this.sorte(r0, r1), x = Math.sin(a) * r, z = Math.cos(a) * r; if (this.noLeito(x, z) < .5) continue; this.em([x, this.altura(x, z), z], () => fn(x, z, i), Math.atan2(-x, -z)); } }, () => {});
      const g = this.pai.children[this.pai.children.length - 1]; this.setores.push({ grupo: g, angulo });
    }
  }
  private horizonte(f: FundoDoAto, ato: Ato) {
    const seco = ato.chao === 'areia', neve = ato.chao === 'neve' || ato.luz === 'inverno';
    const casa = (luz: boolean) => this.casa([0, 0, 0], { esc: this.sorte(1.1, 1.7), w: this.sorte(.75, 1.2), h: this.sorte(.5, .95), luz, parede: ['#e6d6b8', '#d6bf98', '#c9a988', '#ddd0bd'][Math.floor(this.sorte(0, 3.99))] });
    const luz = ato.luz === 'noite' || ato.luz === 'inverno';
    switch (f) {
      case 'colinas': this.gomos(5, 11, 25, () => this.arvore([0, 0, 0], this.sorte(1.1, 2))); this.gomos(1, 15, 22, () => casa(luz)); break;
      case 'campos': this.gomos(2, 11, 24, () => this.arvore([0, 0, 0], this.sorte(1.2, 1.9))); this.gomos(1, 11, 19, () => this.em([0, .02, 0], () => { for (let i = 0; i < 9; i++) this.bloco(i % 2 ? '#cdb458' : '#a9a154', [0, 0, i * .36 - 1.5], [3.6, .09, .22]); })); break;
      case 'dunas': this.gomos(1, 11, 21, () => { if (this.sorte() > .45) this.palmeira([0, 0, 0], this.sorte(1.2, 1.8)); else this.esfera('#b8986a', [0, 0, 0], .6, [1.4, .7, 1], 0); }); break;
      case 'montanhas': this.gomos(6, 11, 22, () => this.pinheiro([0, 0, 0], this.sorte(1.3, 2.3), neve)); break;
      // Serra do Mar e Minas: morro verde e redondo, mata de folha larga. Pinheiro e neve ali seriam outro país.
      case 'serra': this.gomos(6, 11, 21, () => this.arvore([0, 0, 0], this.sorte(1.2, 2.2), this.sorte() > .5 ? '#5a8449' : '#6b9150')); break;
      case 'sertao': this.gomos(4, 10, 23, (_x, _z, i) => { if (i % 2) this.cacto([0, 0, 0], this.sorte(1.2, 2.2)); else this.solto(.02, () => { this.cilindro('#7a6248', [0, 0, 0], .07, .7, .04, 5); for (const q of [-.3, .05, .34]) this.viga('#7a6248', [0, .55, 0], [q, 1.1, q * .5], .03, 4, .01); }); }); break;
      case 'andes': this.gomos(3, 11, 19, () => this.esfera('#8f9a62', [0, 0, 0], this.sorte(.3, .7), [1.3, .6, 1], 1)); break;
      case 'floresta': this.gomos(15, 9.5, 24, (_x, _z, i) => { const t = i % 5; if (!t) this.palmeira([0, 0, 0], this.sorte(1.8, 2.6)); else this.arvore([0, 0, 0], this.sorte(1.7, 3), t % 2 ? '#476f41' : '#5a8449'); }); break;
      case 'devastado': this.gomos(4, 9.5, 24, () => this.solto(.01, () => { this.cilindro('#3b312a', [0, 0, 0], .1, this.sorte(.8, 2), .05, 5); this.viga('#3b312a', [0, .7, 0], [this.sorte(-.4, .4), 1.2, .1], .035, 4, .01); })); this.gomos(1, 14, 23, () => { this.parede2('#7d6d5b'); }); break;
      case 'casario': case 'bairro': this.gomos(4, 11.5, 24, () => casa(true)); this.gomos(1, 21, 27, (x) => { if (Math.abs(x) % 3 > 1.2) this.igreja([0, 0, 0], 2); else this.arvore([0, 0, 0], 2.2); }); this.gomos(2, 10.5, 20, () => this.arvore([0, 0, 0], this.sorte(1.1, 1.7))); break;
      case 'metropole': this.gomos(3, 13, 22, () => this.predio([0, 0, 0], this.sorte(2.5, 8.5), { w: this.sorte(1.2, 2), d: 1.4, luz: true, cor: ['#a9a89f', '#b9a98f', '#8f9aa0', '#9c8f84'][Math.floor(this.sorte(0, 3.99))] })); break;
      case 'fabricas': this.gomos(1, 14, 20, () => this.fabrica([0, 0, 0], { esc: 1.7, chamines: 2, fumaca: false })); this.gomos(3, 11, 24, () => this.casa([0, 0, 0], { esc: 1.3, parede: '#9d5f48', teto: '#4e4a4a', luz: true })); for (let i = 0; i < 6; i++) { const a = Math.PI + (i - 2.5) * .33; this.fumaca([Math.sin(a) * 17, 4, Math.cos(a) * 17], '#6f6a66', 2.6, 5); } break;
      case 'antiga': this.gomos(4, 11, 21, () => { this.bloco(['#e3d3b1', '#d8c199', '#ecdfc4'][Math.floor(this.sorte(0, 2.99))], [0, 0, 0], [this.sorte(.9, 1.5), this.sorte(.6, 1.3), 1]); this.bloco('#5b4636', [0, 0, .5], [.2, .4, .02]); }); this.gomos(1, 20, 26, (x) => { if (x < 0) this.templo([0, 0, 0], { esc: 1.7 }); else this.arvore([0, 0, 0], 2, '#5b7447'); }); this.gomos(1, 11, 18, () => this.cipreste([0, 0, 0], this.sorte(1.4, 2.1))); break;
      case 'oriente': this.gomos(4, 11, 21, () => { this.bloco(['#e3d3b1', '#d8c199', '#ecdfc4'][Math.floor(this.sorte(0, 2.99))], [0, 0, 0], [this.sorte(.9, 1.5), this.sorte(.6, 1.3), 1]); this.bloco('#5b4636', [0, 0, .5], [.2, .4, .02]); }); this.gomos(1, 11, 20, () => this.bosque(2, [0, 0], .5, 'palmeira')); break;
      case 'mar': break;
      case 'costa': break;
      case 'nada': break;
    }
  }
  cacto([x, y, z]: Trio, h = 1.4) {
    return this.em([x, y, z], () => {
      const c = '#5a7a4a', claro = '#8fa06f', ponto = '#cfc9a0';
      // Mandacaru: haste em gomos, com quina clara e espinho em cada quina. O cilindro liso virava cano verde.
      const haste = (a: Trio, b: Trio, r: number) => {
        const va = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(va), L = d.length(); d.normalize(); const u = Math.abs(d.y) > .8 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), v = d.clone().cross(u).normalize(), w = v.clone().cross(d), q = (t: number, ang: number, raio: number): Trio => { const p = va.clone().addScaledVector(d, t).addScaledVector(v, Math.cos(ang) * raio).addScaledVector(w, Math.sin(ang) * raio); return [p.x, p.y, p.z]; };
        this.viga(c, a, b, r * .8, 14, r * .74); this.esfera(c, b, r * .8, [1, 1, 1], 2);
        for (let i = 0; i < 7; i++) { const g = i / 7 * Math.PI * 2; this.viga(c, q(0, g, r * .74), q(L, g, r * .66), r * .27, 6, r * .22); this.viga(claro, q(0, g, r), q(L, g, r * .88), r * .05, 4, r * .04); for (let t = .05; t < L; t += .1) { const e = this.sorte(-.35, .35); this.viga(ponto, q(t, g, r * .96), q(t + .03, g + e, r + .055), .0035, 3, .001); } }
      };
      this.com('casca', () => this.cilindro('#7a6d52', [0, 0, 0], .125, h * .16, .105, 14)); haste([0, h * .1, 0], [0, h, 0], .13);
      for (const [s, a, b, r] of [[1, .42, .95, .085], [-1, .3, .72, .078]] as const) { haste([s * .08, h * a, 0], [s * .27, h * (a + .05), 0], r); haste([s * .27, h * (a + .05), 0], [s * .31, h * b, 0], r); }
    });
  }
  private parede2(c: string) { this.bloco(c, [-.6, 0, 0], [.7, 1.5, .2]); this.bloco(c, [.1, 0, 0], [.8, .8, .2]); this.bloco(c, [.75, 0, 0], [.5, 1.9, .2]); this.bloco('#3b312a', [-.6, .7, .02], [.2, .35, .2]); this.pedras(5, [0, .5], .8); }

  /**
   * O meio-termo entre a ação e o horizonte. Sem ele a cena parecia montada
   * num tabuleiro: gente no centro, paisagem longe e nada no caminho.
   */
  private entorno(f: FundoDoAto, ato: Ato) {
    const flor = () => ['#d9766a', '#f1d36b', '#e9e2f0', '#c98ac0'][Math.floor(this.sorte(0, 3.99))], seco = ['dunas', 'sertao', 'andes'].includes(f);
    const tora = () => { this.cilindro(TINTA.tronco, [0, .06, 0], .08, .7, .07, 9, [0, 0, Math.PI / 2]); for (const q of [-.5, .5]) this.cilindro('#c9a06a', [q * .71, .06 + .35, 0], .075, .008, .075, 9, [0, 0, Math.PI / 2]); this.moita([.3, 0, .16], .5); };
    const pedra = () => { for (let i = 0; i < 4; i++) this.pedra(['#a39a86', '#8f8573', '#b3a88f'][i % 3], [Math.cos(i * 2) * .24, .02, Math.sin(i * 2) * .2], this.sorte(.12, .28), [1.2, .8, 1]); if (!seco) this.moita([.32, 0, .1], .45, '#7a9a55'); };
    const natureza = (c: string, n: number) => this.gomos(n, 8.3, 11.6, (_x, _z, i) => { const s = this.sorte(); if (i % 4 === 3) pedra(); else if (s > .9) tora(); else this.moita([0, 0, 0], this.sorte(.7, 1.5), c, s > .45 ? flor() : undefined); });
    const objeto = (n: number, fns: (() => void)[]) => this.gomos(n, 8.4, 10.6, () => fns[Math.floor(this.sorte(0, fns.length - .01))]());
    switch (f) {
      case 'colinas': case 'campos': natureza('#7a9a50', 5); objeto(1, [() => { this.com('palha', () => { this.cone(TINTA.palha, [0, .1, 0], .42, .72, 12); this.cilindro(TINTA.palha, [0, 0, 0], .36, .16, .42, 12); }); }, () => this.cerca([-1.1, 0], [1.1, 0], false), () => this.rebanho(2, [0, 0], .7, 'ovelha'), tora]); break;
      case 'serra': natureza('#5f8a4a', 6); objeto(1, [() => this.cerca([-1.1, 0], [1.1, 0], false), tora, () => this.arvore([0, 0, 0], 1.2, '#6b9150')]); break;
      case 'costa': natureza('#8a9f5a', 5); objeto(1, [() => this.palmeira([0, 0, 0], this.sorte(1.1, 1.6)), pedra]); break;
      case 'floresta': this.gomos(8, 7.4, 11, (_x, _z, i) => { if (i % 5 === 4) tora(); else if (i % 3) this.moita([0, 0, 0], this.sorte(.7, 1.6), i % 2 ? '#4a7340' : '#5f8a48', this.sorte() > .75 ? flor() : undefined); else this.planta(SOMBRA, [0, 0, 0], this.sorte(.5, .85)); }); break;
      case 'montanhas': this.gomos(4, 8.3, 11.4, (_x, _z, i) => { if (i % 2) pedra(); else if (ato.chao === 'neve') this.esfera('#ffffff', [0, 0, 0], this.sorte(.25, .5), [1.6, .45, 1.2], 1); else this.moita([0, 0, 0], this.sorte(.6, 1.1), '#5b7a50'); }); break;
      case 'dunas': case 'sertao': case 'andes': this.gomos(4, 8.3, 11.6, (_x, _z, i) => { if (i % 2) pedra(); else this.solto(.12, () => { for (let k = 0; k < 9; k++) { const a = k * .7; this.viga('#a99552', [Math.cos(a) * .04, 0, Math.sin(a) * .04], [Math.cos(a) * this.sorte(.1, .24), this.sorte(.28, .5), Math.sin(a) * .18], .014, 3, .004); } }); }); break;
      case 'antiga': this.gomos(4, 8.4, 11.4, (_x, _z, i) => { if (i === 1) this.oliveira([0, 0, 0], this.sorte(.9, 1.3)); else if (i % 2) this.moita([0, 0, 0], this.sorte(.5, .9), '#8a9a5c'); else pedra(); }); objeto(1, [() => { for (let k = 0; k < 4; k++) this.jarro([k * .28 - .4, 0, (k % 2) * .2], 1.1); }, () => this.coluna([0, 0, 0], 1.1, TINTA.marmore, true), () => this.poco([0, 0, 0])]); break;
      case 'casario': this.gomos(3, 8.6, 10.6, () => this.moita([0, 0, 0], this.sorte(.6, 1.1), '#6a8f4e', this.sorte() > .4 ? flor() : undefined)); objeto(1, [() => { this.barris(3, [0, 0], .4); this.caixas(2, [.7, 0], .3); }, () => { for (const q of [-1, 1]) this.cilindro(TINTA.madeira, [q, 0, 0], .035, 1.05); this.viga('#e9dfca', [-1, 1, 0], [1, 1, 0], .008, 3); this.solto(.05, () => { for (let k = 0; k < 5; k++) this.com('pano', () => this.bloco(['#f4ecd8', '#b5603f', '#6f8fa0', '#e4c06a', '#f4ecd8'][k], [-.72 + k * .36, .6, 0], [.27, .39, .012])); }); }, () => this.poco([0, 0, 0]), () => this.carroca()]); break;
      case 'bairro': this.gomos(3, 8.6, 10.6, () => this.moita([0, 0, 0], this.sorte(.6, 1.1), '#6a8f4e', this.sorte() > .4 ? flor() : undefined)); objeto(1, [() => this.carro('#3f6c94', 1), () => this.carro('#d8d4c8', 1), () => this.lampiao([0, 0, 0], 1.7)]); break;
      case 'oriente': this.gomos(2, 8.4, 11.4, (_x, _z, i) => { if (i % 2) this.oliveira([0, 0, 0], this.sorte(.9, 1.3)); else pedra(); }); break;
      case 'devastado': this.gomos(4, 8.2, 11.4, (_x, _z, i) => { if (i % 2) { this.pedras(6, [0, 0], .5, '#5d5347'); this.viga('#3b312a', [-.3, .05, 0], [.5, .3, .1], .05, 5); } else { this.cilindro('#4a4034', [0, 0, 0], .7, .05, .55, 12); this.cilindro('#2f3a3e', [0, .045, 0], .42, .01, .42, 12); } }); break;
      case 'metropole': case 'fabricas': this.gomos(1, 8.6, 9.6, () => { this.arvore([0, 0, 0], 1.2); this.com('pedra', () => this.bloco('#a79a84', [0, 0, 0], [.7, .12, .7])); }); break;
    }
    if (['colinas', 'campos', 'serra', 'floresta', 'costa'].includes(f) && ato.luz !== 'noite' && ato.luz !== 'inverno') for (let i = 0; i < 5; i++) this.vivo(() => { for (const s of [-1, 1]) this.vivo(() => asa(this, ['#f1c24e', '#e9e2f0', '#e08a5a'][i % 3], s), (w, t) => { w.rotation.x = s * (.3 + Math.abs(Math.sin(t * 11 + i)) * 1.1); }); }, (g, t) => { const a = t * .35 + i * 2.1; g.position.set(Math.sin(a) * (3.5 + i * .7) + Math.sin(a * 3) * .4, .55 + Math.sin(a * 5 + i) * .25, 2.2 + Math.cos(a * .8) * 3); g.rotation.y = a; });
  }

  /** Pássaro, poeira, brasa, vaga-lume: o que se move sem ninguém mandar. */
  private vida(ato: Ato) {
    const { luz, chao } = ato;
    if ((luz === 'dia' || luz === 'tarde') && ato.fundo !== 'nada') for (let i = 0; i < 6; i++) {
      const asa = (s: number, g: THREE.Group) => { void g; this.vivo(() => this.bloco(chao === 'mar' ? '#f5f2ea' : '#4a4540', [0, 0, s * .12], [.055, .008, .24]), (w, t) => { w.rotation.x = s * Math.sin(t * 7 + i * 2) * .55; }); };
      this.vivo(() => { asa(1, this.raiz); asa(-1, this.raiz); this.bloco(chao === 'mar' ? '#f5f2ea' : '#4a4540', [0, -.015, 0], [.16, .028, .032]); }, (g, t) => { const a = t * (.11 + i * .008) + i * .5, r = 9 + i * 1.1; g.position.set(Math.cos(a) * r, 5.6 + i * .35 + Math.sin(t * .5 + i) * .4, Math.sin(a) * r - 5); g.rotation.y = -a - Math.PI / 2; });
    }
    const n = 60, sobe = luz === 'guerra', cor = sobe ? '#ff9a4a' : luz === 'noite' ? '#ffe08a' : luz === 'inverno' ? '#ffffff' : '#fff6dc';
    if (chao !== 'mar') this.vivo(() => { for (let i = 0; i < n; i++) { const x = this.sorte(-8, 8), y = this.sorte(0, 4), z = this.sorte(-8, 8); for (const s of [0, 4]) this.luzinha(cor, [x, y + s, z], sobe ? .012 : .005); } }, (g, t) => { const u = (t * (sobe ? .5 : .06)) % 4; g.position.set(Math.sin(t * .3) * .4, sobe ? u - 4 : -u, Math.cos(t * .23) * .4); });
  }

  /** Sala redonda. A parede só tem face para dentro: vista de fora, some e deixa entrar. */
  private sala(f: FundoDoAto) {
    const s = SALAS[f]!, R = 11, H = f === 'nave' ? 9 : 6.2, n = 28;
    const g = new THREE.CircleGeometry(R + .2, 48); g.rotateX(-Math.PI / 2); g.translate(0, -.012, 0); this.solido.add(g, new THREE.Matrix4(), s.piso[1], 0);
    for (let i = -11; i <= 11; i++) for (let j = -11; j <= 11; j++) { if ((i + j) & 1 || Math.hypot(i, j) > 10.4) continue; if (f === 'gabinete' || f === 'galpao') this.bloco(s.piso[0], [i, -.012, j], [1.9, .012, .46]); else this.bloco(s.piso[0], [i, -.012, j], [.98, .012, .98]); }
    const face = (c: string, a: number, w: number, h: number, y: number, r: number, luz = false) => { const p = new THREE.PlaneGeometry(w, h), m = new THREE.Matrix4().compose(new THREE.Vector3(Math.sin(a) * r, y + h / 2, Math.cos(a) * r), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a + Math.PI, 0)), new THREE.Vector3(1, 1, 1)); if (f === 'galpao' && c === s.parede) this.solido.add(p, m, c, 0, null, undefined, FEITO.tijolo); else (luz ? this.luminoso : this.solido).add(p, m, c, luz ? 0 : this.sorte(-.015, .015)); };
    // Teto com vigas, só de face para baixo: da altura dos olhos, via-se o céu por cima da parede. Vai em `forro`, que não faz sombra: a luz da sala vem de cima.
    const teto = new THREE.CircleGeometry(R + .3, 40); teto.rotateX(Math.PI / 2); teto.translate(0, H + .02, 0); this.forro.add(teto, new THREE.Matrix4(), f === 'galpao' ? '#5d5348' : f === 'moderno' ? '#dfe2e2' : '#cbbd9f', 0, null, undefined, f === 'galpao' ? FEITO.madeira : FEITO.reboco);
    for (let i = -4; i <= 4; i++) { const z = i * 2.3, l = Math.sqrt(Math.max(1, R * R - z * z)) * 2; const v = new THREE.PlaneGeometry(l, .34); v.rotateX(Math.PI / 2); v.translate(0, H - .1, z); this.forro.add(v, new THREE.Matrix4(), f === 'moderno' ? '#aeb4b6' : '#6a4a34', 0, null, undefined, f === 'moderno' ? FEITO.metal : FEITO.madeira); }
    const w = 2 * R * Math.tan(Math.PI / n) + .02;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2; face(s.parede, a, w, H, 0, R); face(s.rodape, a, w, .55, 0, R - .03); face(s.friso, a, w, .14, .55, R - .04); face(s.friso, a, w, .3, H - .5, R - .05);
      if (i % 2) { face(s.friso, a, .34, H - .6, .3, R - .08); continue; }
      const q = i / 2;
      // Fábrica não tem cortina nem estante: tijolo aparente e janelão de caixilho em toda a volta.
      if (f === 'galpao') { face('#4a4d50', a, 1.9, 3.3, 1.5, R - .05); face(s.janela, a, 1.74, 3.14, 1.58, R - .07, true); for (let k = 1; k < 5; k++) face('#4a4d50', a, 1.74, .05, 1.58 + k * .628, R - .08); for (const d of [-.052, 0, .052]) face('#4a4d50', a + d, .05, 3.14, 1.58, R - .08); continue; }
      if (f === 'nave' || q % 2 === 0) {
        const alt = f === 'nave' ? 5.2 : 3; face(s.friso, a, 1.24, alt + .24, 1.18, R - .05); face(s.janela, a, 1, alt, 1.3, R - .07, true); for (const k of [1, 2, 3]) face(s.friso, a, 1, .06, 1.3 + k * alt / 4, R - .08); face(s.friso, a, .06, alt, 1.3, R - .08);
        if (f === 'nave') ['#b2473c', '#d9a441', '#3f6c94', '#4f7f58'].forEach((c, k) => face(c, a + (k % 2 ? .02 : -.02), .4, .6, 1.8 + k * 1.1, R - .085, true));
        if (f === 'palacio' || f === 'gabinete') for (const d of [-.075, .075]) face('#8c2f3b', a + d, .42, alt + .5, 1, R - .1);
      } else if (f === 'gabinete') { face('#4c3422', a, 1.7, 3.4, .6, R - .06); for (let j = 0; j < 5; j++) for (let k = 0; k < 9; k++) face(['#7a2b33', '#3f5870', '#55694a', '#a77b3c', '#5b4a5f'][(j * 3 + k * 2) % 5], a + (k - 4) * .0165, .15, this.sorte(.38, .5), .75 + j * .64, R - .07); }
      else if (f === 'palacio') { face('#b88a3a', a, 1.6, 2, 1.7, R - .06); face(['#4c5b4a', '#5b4a3c', '#3f5063'][q % 3], a, 1.36, 1.76, 1.82, R - .07); face('#c9a988', a, .4, .5, 2.7, R - .08); face('#7a2b33', a, .7, .8, 1.9, R - .08); }
      else if (f === 'pedra') { this.em([Math.sin(a) * (R - .4), 0, Math.cos(a) * (R - .4)], () => { this.viga(TINTA.madeira, [0, 2, 0], [0, 2.5, 0], .05); this.luzinha('#ffb14e', [0, 2.65, 0], .14, [1, 1.7, 1]); }); }
    }
    if (f === 'palacio' || f === 'nave') this.em([0, 0, 0], () => { this.cilindro('#5d4a33', [0, 4.5, 0], .015, 4, .015, 4); this.anel(TINTA.ouro, [0, 4.5, 0], .9, .045); this.anel(TINTA.ouro, [0, 4.85, 0], .5, .035); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; this.luzinha('#ffe2a0', [Math.cos(a) * .9, 4.68, Math.sin(a) * .9], .05, [1, 1.9, 1]); } });
    // Junto da parede, o que toda sala tem e ninguém repara até chegar perto.
    if (f === 'palacio' || f === 'gabinete') { const [a, b] = f === 'palacio' ? ['#8c2f3b', '#c79a45'] : ['#5b3a34', '#a8804c']; this.com('pano', () => { this.bloco(b, [0, .001, .2], [7.6, .008, 5.4]); this.bloco(a, [0, .003, .2], [7.2, .01, 5]); this.bloco(b, [0, .005, .2], [6.3, .011, 4.1]); this.bloco(a, [0, .007, .2], [6.15, .012, 3.95]); }); for (let i = 0; i < 30; i++) for (const s of [-1, 1]) this.bloco('#efe0bd', [s * 3.85, .002, -2.4 + i * .18], [.12, .006, .03]); }
    this.gomos(1, 9.3, 9.6, () => { const q = this.sorte();
      if (f === 'galpao') { if (q > .6) this.barris(2, [0, 0], .35); else this.com('madeira', () => { for (let i = 0; i < 3; i++) this.bloco(['#8a6a44', '#7a5c3a'][i % 2], [(i % 2) * .5 - .25, Math.floor(i / 2) * .46, 0], [.48, .46, .48], [0, i * .3, 0]); }); }
      else if (f === 'moderno') { if (q > .5) { this.cilindro('#8f8a80', [0, 0, 0], .2, .34, .26, 12); this.moita([0, .32, 0], 1.3, '#4f8a4f'); this.moita([0, .6, 0], .9, '#5f9a58'); } else { this.bloco('#5f7f94', [0, .28, 0], [1, .1, .45]); this.bloco('#5f7f94', [0, .38, -.2], [1, .4, .06]); for (const s of [-.42, .42]) this.bloco('#3b3f45', [s, 0, 0], [.06, .3, .4]); } }
      else if (f === 'nave' || f === 'pedra') { if (q > .5) { this.cilindro('#6d5a3a', [0, 0, 0], .16, .06, .16, 10); this.cilindro('#8a7040', [0, .06, 0], .03, 1.1, .03, 8); for (let i = 0; i < 3; i++) { this.cilindro('#f3ead2', [(i - 1) * .13, 1.16, 0], .025, .16, .025, 6); this.luzinha('#ffcf6a', [(i - 1) * .13, 1.38, 0], .035, [1, 1.7, 1]); } this.bloco('#8a7040', [0, 1.13, 0], [.34, .03, .05]); } else this.bancos(1, [0, 0], 1.1, .5); }
      else if (q > .62) { this.com('madeira', () => { this.bloco('#5a3c26', [0, .5, 0], [1, .06, .4]); for (const s of [-.44, .44]) for (const d of [-.15, .15]) this.bloco('#5a3c26', [s, 0, d], [.05, .5, .05]); }); this.jarro([-.2, .56, 0], .8, f === 'palacio' ? '#3f6c94' : '#a5613c'); this.moita([-.2, .85, 0], .6, '#5f8a4a', '#d9766a'); this.livro([.26, .56, 0], .24); }
      else if (q > .3) { this.com('pano', () => { this.bloco('#8c2f3b', [0, .26, 0], [.5, .08, .46]); this.bloco('#8c2f3b', [0, .34, -.2], [.46, .55, .06]); }); for (const s of [-.21, .21]) for (const d of [-.19, .19]) this.bloco('#7a5a2c', [s, 0, d], [.04, .27, .04]); }
      else { this.com('pedra', () => this.bloco('#d9cdb4', [0, 0, 0], [.42, .9, .42])); this.esfera('#efe7d6', [0, 1.02, 0], .16, [1.2, .7, .8]); this.cilindro('#efe7d6', [0, 1.05, 0], .06, .14); this.esfera('#efe7d6', [0, 1.28, 0], .13, [1, 1.15, 1], 2); }
    });
    this.vivo(() => { for (let i = 0; i < 40; i++) { const x = this.sorte(-7, 7), y = this.sorte(0, 5), z = this.sorte(-7, 5); for (const q of [0, 5]) this.luzinha('#fff2cf', [x, y + q, z], .011); } }, (g, t) => { g.position.set(Math.sin(t * .2) * .3, -((t * .05) % 5), 0); });
  }
  /** O mapa fica sobre a mesa de quem estuda: papéis, régua, bússola e lampião. */
  private mesaDeMapas() {
    const [L, P] = this.medidaDoMapa ?? [12, 8], y = -.5, w = L + 5, d = P + 4.4;
    for (let i = 0; i < 9; i++) this.bloco(i % 2 ? '#7a4f31' : '#6f472b', [0, y - .3, (i - 4) * d / 9], [w, .3, d / 9 - .015]); this.bloco('#543420', [0, y - .7, 0], [w - .5, .42, d - .5]);
    const g = new THREE.CircleGeometry(30, 40); g.rotateX(-Math.PI / 2); g.translate(0, -7, 0); this.solido.add(g, new THREE.Matrix4(), '#6b4a34', 0); this.cilindro('#7a2f33', [0, -7, 0], 14, .05, 14, 40);
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.bloco('#543420', [i * (w / 2 - .7), -7, j * (d / 2 - .7)], [.7, 6.4, .7]);
    const X = w / 2 - 1.05, Z = d / 2 - .85;
    this.livro([-X, y, -Z + .2], .55, '#3f5870', .4); for (const [i, c] of ['#7a2b33', '#55694a', '#a77b3c'].entries()) { this.bloco(c, [X - .1, y + i * .17, -Z + .3], [1.25 - i * .12, .16, .85], [0, .2 - i * .22, 0]); this.bloco(TINTA.papel, [X - .1, y + .02 + i * .17, -Z + .34], [1.2 - i * .12, .12, .84], [0, .2 - i * .22, 0]); }
    this.em([X, y, Z], () => { this.cilindro(TINTA.ouro, [0, 0, 0], .42, .1, .42, 22); this.cilindro('#f3e9d2', [0, .1, 0], .36, .012, .36, 22); this.vivo(() => { this.chapa('#a8332c', [[-.045, 0], [.045, 0], [0, .3]], [0, 0, 0]); this.chapa('#3d4348', [[-.045, 0], [.045, 0], [0, -.3]], [0, 0, 0]); }, (q, t) => { q.position.y = .14; q.rotation.set(-Math.PI / 2, 0, .5 + Math.sin(t * .8) * .14); }); });
    for (let i = 0; i < 4; i++) this.bloco(TINTA.papel, [-X + this.sorte(-.2, .3), y + i * .012, Z - .2 + this.sorte(-.2, .2)], [1.05, .012, .75], [0, this.sorte(-.5, .5), 0]); this.viga('#3b2c20', [-X - .3, y + .09, Z], [-X + .5, y + .09, Z - .35], .03, 6, .012);
    this.em([-X + 1.5, y, Z + .25], () => { this.viga('#c9b489', [0, .1, 0], [1.6, .1, 0], .09, 10); this.viga('#a8332c', [.74, .1, 0], [.86, .1, 0], .1, 10); });
  }

  // ---- Lugares prontos: juntam muitas peças numa chamada, para a cena ter o
  // miúdo de um lugar habitado e não só o objeto que dá nome ao ato.
  cipreste([x, y, z]: Trio, e = 1) { return this.em([x, y, z], () => this.solto(.03, () => { this.cilindro(TINTA.tronco, [0, 0, 0], .05, .2, .04, 5); this.cilindro('#2f4a2e', [0, .12, 0], .12, 1.4, .02, 8); this.copa('#3f5f3c', [0, .85, 0], .24, [1, 3.1, 1], 2); }), 0, e); }
  oliveira(p: Trio, e = 1) { return this.arvore(p, e, '#8a9a6a'); }
  barraca([x, y, z]: Trio, o: { cor?: string; carga?: 'fruta' | 'pano' | 'jarro' | 'grao' | 'livro' | 'peixe'; rot?: number; dono?: Pessoa } = {}) {
    const c = o.cor ?? '#a8433a';
    return this.em([x, y, z], () => {
      for (const i of [-.65, .65]) for (const j of [-.35, .35]) this.cilindro(TINTA.madeira, [i, 0, j], .03, j < 0 ? 1.35 : 1.15, .03, 5);
      for (let i = 0; i < 6; i++) this.bloco(i % 2 ? '#f0e3c8' : c, [-.65 + i * .26, 1.2, 0], [.26, .03, 1], [.2, 0, 0]);
      this.bloco(TINTA.madeiraClara, [0, .36, .25], [1.35, .05, .5]); this.bloco(TINTA.madeira, [0, 0, .42], [1.3, .36, .04]);
      for (let i = 0; i < 9; i++) { const p: Trio = [-.52 + (i % 5) * .26, .45, .14 + Math.floor(i / 5) * .22]; switch (o.carga ?? 'fruta') { case 'fruta': this.esfera(['#d9822b', '#b23a30', '#7f9a3f'][i % 3], p, .07); this.esfera(['#d9822b', '#b23a30', '#7f9a3f'][i % 3], [p[0] + .08, p[1] + .03, p[2]], .06); break; case 'pano': this.bloco(['#3f6c94', '#a8433a', '#d9a441', '#6b4a7a'][i % 4], [p[0], .41, p[2]], [.2, .08 + (i % 3) * .05, .18]); break; case 'jarro': this.jarro([p[0], .41, p[2]], .55); break; case 'grao': this.esfera(['#d9b24f', '#8a5a35', '#efe3c6'][i % 3], [p[0], .42, p[2]], .11, [1, .7, 1]); break; case 'livro': this.bloco(['#7a2b33', '#3f5870', '#55694a'][i % 3], [p[0], .41, p[2]], [.17, .05 + (i % 2) * .05, .13]); break; case 'peixe': this.esfera('#a9b6bd', [p[0], .43, p[2]], .06, [2, .5, .8], 0); break; } }
      this.pessoa([.1, 0, -.2], { cor: '#7a5a3a', ...o.dono });
    }, o.rot ?? 0);
  }
  jarro([x, y, z]: Trio, e = 1, c = '#b5603a') { return this.em([x, y, z], () => { this.cilindro(c, [0, 0, 0], .06, .05, .1, 9); this.esfera(c, [0, .17, 0], .13, [1, 1.15, 1]); this.cilindro(c, [0, .28, 0], .05, .1, .07, 8); this.bloco('#3a2a22', [0, .17, .115], [.12, .025, .03]); }, 0, e); }
  mercado(n: number, [x, z]: readonly [number, number], o: { passo?: number; rot?: number; cores?: readonly string[]; dono?: Pessoa; cargas?: readonly ('fruta' | 'pano' | 'jarro' | 'grao' | 'livro' | 'peixe')[] } = {}) {
    const cg = o.cargas ?? ['fruta', 'pano', 'jarro', 'grao'], cr = o.cores ?? ['#a8433a', '#3f6c94', '#c98a2e', '#5f7f4a'];
    return this.em([x, 0, z], () => { for (let i = 0; i < n; i++) this.barraca([(i - (n - 1) / 2) * (o.passo ?? 1.75), 0, 0], { cor: cr[i % cr.length], carga: cg[i % cg.length], dono: o.dono }); }, o.rot ?? 0);
  }
  poco([x, y, z]: Trio, e = 1) { return this.em([x, y, z], () => { this.cilindro(TINTA.pedraEscura, [0, 0, 0], .36, .38, .34, 12); this.cilindro('#2c4b56', [0, .37, 0], .27, .02, .27, 12); for (const s of [-.33, .33]) this.cilindro(TINTA.madeira, [s, 0, 0], .035, 1.05, .035, 5); this.telhado(TINTA.palha, [0, 1.02, 0], .95, .28, .7); this.viga(TINTA.madeira, [-.33, .86, 0], [.33, .86, 0], .03); this.viga('#cbb48a', [0, .86, 0], [0, .5, 0], .01); this.cilindro(TINTA.madeira, [0, .42, 0], .07, .12, .08, 7); }, 0, e); }
  fonte([x, y, z]: Trio, e = 1) { return this.em([x, y, z], () => { this.cilindro(TINTA.marmore, [0, 0, 0], .95, .26, .98, 18); this.cilindro('#5d9aae', [0, .22, 0], .84, .05, .84, 18); this.cilindro(TINTA.marmore, [0, .2, 0], .12, .75, .1, 9); this.cilindro(TINTA.marmore, [0, .9, 0], .12, .1, .42, 14); for (let i = 0; i < 8; i++) this.vivo(() => this.luzinha('#d7eef2', [0, 0, 0], .035), (g, t) => { const u = (t * .8 + i / 8) % 1, a = i * 2.4; g.position.set(Math.cos(a) * u * .6, 1.05 + u * .7 - u * u * 1.5, Math.sin(a) * u * .6); }); }, 0, e); }
  lampiao([x, y, z]: Trio, h = 1.7, c = '#ffdf97') { this.cilindro('#33363a', [x, y, z], .07, .12, .05, 8); this.cilindro('#33363a', [x, y, z], .025, h, .02, 6); this.viga('#33363a', [x - .13, y + h * .82, z], [x + .13, y + h * .82, z], .014); this.luzinha(c, [x, y + h + .1, z], .09, [1, 1.3, 1]); return this.cone('#33363a', [x, y + h + .19, z], .13, .12, 6); }
  poste([x, y, z]: Trio, h = 2.2) { this.cilindro('#6b5a45', [x, y, z], .035, h, .03, 5); for (const q of [.12, .34]) this.viga('#6b5a45', [x - .3, y + h - q, z], [x + .3, y + h - q, z], .02); return this; }
  fios(a: Trio, b: Trio, n = 1) { for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * .2, m: Trio = [(a[0] + b[0]) / 2 + d, (a[1] + b[1]) / 2 - .18, (a[2] + b[2]) / 2]; this.viga('#3b3836', [a[0] + d, a[1], a[2]], m, .008, 3); this.viga('#3b3836', m, [b[0] + d, b[1], b[2]], .008, 3); } return this; }
  arco([x, y, z]: Trio, o: { w?: number; h?: number; cor?: string; rot?: number; esp?: number } = {}) { const w = o.w ?? 1.6, h = o.h ?? 2.2, c = o.cor ?? TINTA.marmore, e = o.esp ?? .6; return this.em([x, y, z], () => { const f = new THREE.Shape(); f.moveTo(-w / 2, 0); f.lineTo(-w / 2, h); f.lineTo(w / 2, h); f.lineTo(w / 2, 0); f.lineTo(w * .28, 0); f.lineTo(w * .28, h * .5); f.absarc(0, h * .5, w * .28, 0, Math.PI, false); f.lineTo(-w * .28, 0); const g = new THREE.ExtrudeGeometry(f, { depth: e, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, -e / 2); this.com(c === TINTA.marmore ? 'marmore' : 'pedra', () => { this.por(g, c, [0, 0, 0]); this.bloco(c, [0, h, 0], [w + .1, .07, e + .1]); this.bloco(c, [0, h + .07, 0], [w, h * .16 + .03, e]); this.bloco(c, [0, h * 1.16 + .1, 0], [w + .08, .07, e + .12]); for (const s of [-1, 1]) { for (let q = 0; q < 11; q++) { const a = (q + .5) / 11 * Math.PI, R = w * .28 + .055; this.bloco(q === 5 ? '#e9dcc0' : c, [Math.cos(a) * R, h * .5 + Math.sin(a) * R - .055, s * e / 2], [.075, .11, .05], [0, 0, a - Math.PI / 2]); } for (const q of [-1, 1]) this.bloco(c, [q * w * .39, h * .5 - .05, s * e / 2], [w * .24, .05, .06]); } }); }, o.rot ?? 0); }
  aqueduto(a: readonly [number, number], b: readonly [number, number], h = 2, c: string = '#d3bf98') { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(l / 1.1)); return this.em([(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2], () => { for (let i = 0; i < n; i++) this.arco([(i - (n - 1) / 2) * l / n, 0, 0], { w: l / n + .01, h, cor: c, esp: .36 }); this.bloco('#5d9aae', [0, h * 1.16 + .16, 0], [l, .02, .16]); }, Math.atan2(-(b[1] - a[1]), b[0] - a[0])); }
  anfiteatro([x, y, z]: Trio, r = 2.4, o: { degraus?: number; cor?: string; gente?: number; meia?: boolean } = {}) { const n = o.degraus ?? 5, c = o.cor ?? '#d9c7a2', arco = o.meia === false ? 6.283 : Math.PI * 1.1; return this.em([x, y, z], () => { for (let i = 0; i < n; i++) { const ri = r + i * .42, k = Math.round(ri * 6); for (let j = 0; j < k; j++) { const a = Math.PI + (j / (k - 1) - .5) * arco; this.bloco(c, [Math.sin(a) * ri, 0, Math.cos(a) * ri], [arco * ri / (k - 1) + .02, .22 * (i + 1), .43], [0, a, 0]); if (o.gente && this.sorte() < o.gente) this.pessoa([Math.sin(a) * ri, .22 * (i + 1) + .02, Math.cos(a) * ri], { cor: ['#f0e6d0', '#b5603a', '#6d86a0', '#c9a24a'][j % 4], tunica: true, rot: a + Math.PI, esc: .85 }); } } this.cilindro('#cdb588', [0, 0, 0], r - .3, .03, r - .3, 28); }); }
  obelisco([x, y, z]: Trio, h = 2.6, c = '#cfa07a') { this.bloco(TINTA.pedraEscura, [x, y, z], [.55, .2, .55]); this.cilindro(c, [x, y + .2, z], .2, h, .13, 4, [0, Math.PI / 4, 0]); return this.cone(c, [x, y + .2 + h, z], .13, .22, 4, Math.PI / 4); }
  coluna([x, y, z]: Trio, h = 2, c: string = TINTA.marmore, quebrada = false) { this.bloco(c, [x, y, z], [.42, .1, .42]); this.cilindro(c, [x, y + .1, z], .15, h, .12, 12); if (!quebrada) { this.cilindro(c, [x, y + .1 + h, z], .12, .1, .2, 12); this.bloco(c, [x, y + .2 + h, z], [.42, .08, .42]); } return this; }
  altar([x, y, z]: Trio, e = 1, o: { pano?: string; cruz?: boolean } = {}) { return this.em([x, y, z], () => { for (let i = 0; i < 2; i++) this.bloco(TINTA.pedra, [0, i * .09, 0], [2.2 - i * .4, .09, 1.3 - i * .3]); this.bloco(TINTA.marmore, [0, .18, 0], [1.2, .46, .5]); this.bloco(o.pano ?? '#f4ecd8', [0, .62, 0], [1.3, .035, .56]); this.bloco(o.pano ?? '#f4ecd8', [0, .4, .28], [.5, .25, .015]); for (const s of [-.45, .45]) { this.cilindro(TINTA.ouro, [s, .65, 0], .04, .16, .03, 7); this.cilindro('#f4ecd8', [s, .8, 0], .022, .14, .022, 6); this.luzinha('#ffd27a', [s, .98, 0], .03, [1, 1.7, 1]); } if (o.cruz !== false) { this.viga(TINTA.ouro, [0, .65, 0], [0, 1.25, 0], .025); this.viga(TINTA.ouro, [-.16, 1.05, 0], [.16, 1.05, 0], .025); } }, 0, e); }
  /** Banco comprido; em fileira, vira plateia, nave ou sala de aula. */
  bancos(n: number, [x, z]: readonly [number, number], w = 1.8, passo = .6, gente: Pessoa | null = null) { for (let i = 0; i < n; i++) { const p = z + (i - (n - 1) / 2) * passo; this.bloco(TINTA.madeiraClara, [x, .16, p], [w, .045, .24]); this.bloco(TINTA.madeira, [x, .2, p + .12], [w, .22, .03]); for (const s of [-1, 1]) this.bloco(TINTA.madeira, [x + s * (w / 2 - .06), 0, p], [.05, .18, .24]); if (gente) for (let j = 0; j < Math.floor(w / .4); j++) this.pessoa([x + (j - (Math.floor(w / .4) - 1) / 2) * .4, .11, p], { ...gente, cor: gente.cor ?? ['#6b4a3c', '#3f5870', '#7a6a4a', '#8c4a3f'][(i + j) % 4], sentada: true, rot: Math.PI, esc: .95 }); } return this; }
  tenda([x, y, z]: Trio, e = 1, c = '#e4d3ae', rot = 0) { return this.em([x, y, z], () => { this.cone(c, [0, .55, 0], .95, .75, 8); this.cilindro(c, [0, 0, 0], .9, .56, .86, 8); this.bloco('#5b4636', [0, 0, .82], [.36, .5, .06]); this.cilindro(TINTA.madeira, [0, 1.25, 0], .02, .3, .02, 4); for (const a of [.6, 2.2, 3.8, 5.4]) this.viga('#a58f66', [Math.cos(a) * .85, .56, Math.sin(a) * .85], [Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35], .01, 3); }, rot, e); }
  /** Lona esticada em cabos: a água cede entre os paus e a porta fica entreaberta. */
  barracaDeCampanha([x, y, z]: Trio, e = 1, c = '#8a8a68', rot = 0) {
    return this.em([x, y, z], () => {
      const L = 1.6, D = 1.3, H = 1.02, n = 10, m = 7, p: number[] = [], pt = (i: number, j: number, l: number): Trio => { const u = i / n, v = j / m, cede = Math.sin(u * Math.PI * 2) ** 2 * Math.sin(v * Math.PI) * .035 + Math.sin(v * Math.PI) * .05; return [(u - .5) * L, v * H - cede + (j === m ? -.025 * Math.sin(u * Math.PI) : 0), l * (D / 2 * (1 - v) - cede * .7)]; };
      for (const l of [1, -1]) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = pt(i, j, l), b = pt(i + 1, j, l), q = pt(i + 1, j + 1, l), d = pt(i, j + 1, l); for (const t of [a, b, q, a, q, d, a, q, b, a, d, q]) p.push(...t); }
      const F = (s: number, ...t: Trio[]) => { for (const q of [t[0], t[1], t[2], t[0], t[2], t[1]]) p.push(q[0] * s, q[1], q[2]); };
      for (const l of [1, -1]) { F(1, [L / 2, 0, l * D / 2], [L / 2 + .16, 0, l * .34], [L / 2, H, 0]); F(-1, [L / 2, 0, l * D / 2], [L / 2, 0, 0], [L / 2, H, 0]); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); this.com('pano', () => this.por(g, c, [0, 0, 0])); this.com('liso', () => this.bloco('#15130f', [L / 2 - .3, 0, 0], [.02, .7, .42]));
      this.com('madeira', () => { for (const s of [-1, 1]) this.viga('#6b553e', [s * L / 2, 0, 0], [s * L / 2, H + .07, 0], .022, 7); });
      this.com('palha', () => { for (const l of [1, -1]) for (const u of [-.5, -.17, .17, .5]) { this.viga('#b8a47c', [u * L, .05, l * D / 2], [u * L * 1.15, 0, l * (D / 2 + .3)], .005, 4); this.viga('#6b553e', [u * L * 1.15, -.02, l * (D / 2 + .3)], [u * L * 1.18, .07, l * (D / 2 + .34)], .012, 5); } for (const s of [-1, 1]) this.viga('#b8a47c', [s * L / 2, H + .04, 0], [s * (L / 2 + .75), 0, 0], .005, 4); });
    }, rot, e);
  }
  porto([x, z]: readonly [number, number], w = 7, o: { fundo?: number; carga?: boolean } = {}) { const d = o.fundo ?? 1.9; this.bloco('#9c8a6c', [x, -.5, z], [w, .56, d]); for (let i = 0; i < w / .5; i++) this.bloco(i % 2 ? TINTA.madeiraClara : '#9a6d43', [x - w / 2 + .25 + i * .5, .06, z], [.47, .03, d]); for (let i = 0; i <= w / 1.4; i++) { this.cilindro(TINTA.madeira, [x - w / 2 + .1 + i * 1.4, -.7, z + d / 2], .08, 1.15, .07, 7); this.anel('#cbb48a', [x - w / 2 + .1 + i * 1.4, .3, z + d / 2], .1, .02); } if (o.carga !== false) this.em([x, .09, z], () => { this.caixas(6, [-w * .3, -.2], .7); this.barris(5, [w * .3, -.2], .6); this.sacos(5, [w * .08, -.3], .5); }); return this; }
  guindaste([x, y, z]: Trio, e = 1, c = '#c98a2e') { return this.em([x, y, z], () => { for (const s of [-.3, .3]) for (const t of [-.3, .3]) this.viga(c, [s, 0, t], [s * .5, 3.2, t * .5], .035); for (let i = 0; i < 5; i++) { const y0 = i * .64, k = .3 - i * .03; this.viga(c, [-k, y0, k], [k, y0 + .64, k], .02); this.viga(c, [k, y0, -k], [-k, y0 + .64, -k], .02); } this.vivo(() => { this.viga(c, [-1, 0, 0], [2.6, .25, 0], .06, 4); this.viga(c, [0, .8, 0], [2.4, .25, 0], .015); this.bloco('#4b4e50', [-.9, -.2, 0], [.4, .35, .3]); this.viga('#33363a', [2.3, .2, 0], [2.3, -1.4, 0], .012); this.bloco('#a8433a', [2.3, -1.8, 0], [.6, .4, .4]); }, (g, t) => { g.position.y = 3.25; g.rotation.y = Math.sin(t * .25) * .9; }); }, 0, e); }
  moinho([x, y, z]: Trio, e = 1, c = '#eadfc6') { return this.em([x, y, z], () => { this.com('reboco', () => this.cilindro(c, [0, 0, 0], .6, 1.8, .42, 28)); this.com('pedra', () => this.cilindro('#93897a', [0, 0, 0], .63, .18, .61, 28)); this.com('madeira', () => { this.cone('#7a5238', [0, 1.8, 0], .52, .5, 24); this.anel('#5a3c26', [0, 1.8, 0], .5, .025); }); this.porta([0, .02, .575], .28, .62); this.caixilho([0, 1.05, .49], .2, .26); this.com('madeira', () => this.viga('#5a3c26', [0, 1.75, .1], [0, 1.75, .66], .05, 12)); this.girar(() => { for (let i = 0; i < 4; i++) this.tomba(i * Math.PI / 2, () => { this.com('madeira', () => { this.viga('#5a3c26', [0, 0, 0], [1.32, 0, 0], .022, 6); for (let q = 0; q < 13; q++) this.bloco('#6b4a31', [.3 + q * .083, 0, 0], [.012, .27, .012]); for (const y of [.09, .18, .265]) this.bloco('#6b4a31', [.8, y, 0], [1, .012, .012]); }); this.com('pano', () => this.bloco('#e9dcc0', [.8, .02, .012], [.98, .2, .006])); }); }, [0, 1.75, .6], .5, 'z'); }, 0, e); }
  /** Moenda de três cilindros tocada por bois, a do engenho colonial. O moinho de vento é europeu. */
  moenda([x, y, z]: Trio, e = 1) {
    return this.em([x, y, z], () => {
      this.bloco(TINTA.madeira, [0, 0, 0], [1.1, .3, .6]); for (const a of [-.5, .5]) this.bloco(TINTA.madeira, [a, .3, 0], [.1, .8, .16]); this.bloco(TINTA.madeira, [0, 1.02, 0], [1.2, .1, .2]);
      for (const [a, s] of [[-.27, -1], [0, 1], [.27, -1]] as const) this.vivo(() => { this.cilindro('#8a6040', [0, 0, 0], .125, .7, .125, 14); for (let i = 0; i < 8; i++) this.bloco('#4a3322', [Math.cos(i * .785) * .13, .56, Math.sin(i * .785) * .13], [.04, .08, .04]); }, (g, t) => { g.position.set(a, .31, 0); g.rotation.y = t * .5 * s; });
      for (let i = 0; i < 7; i++) this.viga('#8fae5a', [-.2 + i * .06, .42 + (i % 3) * .08, .1], [-.34 + i * .1, .36 + (i % 3) * .08, .8], .016, 5);
      this.bloco('#7a5a3e', [0, .1, -.55], [.8, .16, .4]); this.bloco('#b9a24e', [0, .26, -.55], [.7, .02, .3]);
      this.vivo(() => { this.cilindro(TINTA.madeira, [0, 0, 0], .06, .5); this.viga(TINTA.madeira, [-1.75, .3, 0], [1.75, .3, 0], .05); for (const s of [-1, 1]) this.em([s * 1.65, -1.05, 0], () => this.boi(s > 0 ? '#e6dccb' : '#8a5a3c'), s * Math.PI / 2); }, (g, t) => { g.position.y = 1.05; g.rotation.y = t * .22; });
      for (const [a, b] of [[-2.3, -2], [2.3, -2], [-2.3, 2], [2.3, 2]] as const) this.bloco(TINTA.madeira, [a, 0, b], [.12, 2.1, .12]);
      for (const s of [-1, 1]) this.com('telha', () => this.bloco(TINTA.telha, [0, 2.45, s * 1.12], [5, .08, 2.5], [s * .32, 0, 0]));
    }, 0, e);
  }
  /** Bancada de trabalho com quem trabalha: oficina, corporação, linha de montagem. */
  oficina([x, y, z]: Trio, tipo: 'ferreiro' | 'tecelao' | 'escriba' | 'oleiro' | 'costura' | 'sapateiro', o: Pessoa & { rotulo?: never } = {}) {
    return this.em([x, y, z], () => {
      switch (tipo) {
        case 'ferreiro': this.bloco('#6b5f55', [-.6, 0, -.3], [.8, .6, .6]); this.bloco('#5a5048', [-.6, .6, -.54], [.6, .4, .12]); this.fogo([-.6, .6, -.3], .16); this.bloco('#6b5f55', [-.6, 1, -.4], [.6, 1.2, .4]); this.cilindro(TINTA.madeira, [.2, 0, 0], .16, .3, .14, 8); this.bloco(TINTA.ferro, [.2, .3, 0], [.4, .12, .16]); this.vivo(() => this.pessoa([0, 0, 0], { cor: '#5b4636', mao: 'martelo', braco: 'alto', ...o }), (g, t) => { g.position.set(.55, 0, .1); g.rotation.set(0, -1.4, Math.max(0, Math.sin(t * 5)) * .14); }); break;
        case 'tecelao': for (const s of [-.5, .5]) this.bloco(TINTA.madeira, [s, 0, 0], [.07, 1.3, .1]); for (const h of [.3, 1.2]) this.viga(TINTA.madeira, [-.5, h, 0], [.5, h, 0], .035); for (let i = 0; i < 14; i++) this.viga('#e9ddc2', [-.42 + i * .065, .3, 0], [-.42 + i * .065, 1.2, 0], .008, 3); this.bloco('#a8433a', [0, .32, 0], [.9, .4, .03]); this.pessoa([0, 0, .5], { cor: '#4b6a7a', rot: Math.PI, ...o }); break;
        case 'escriba': this.mesa([0, 0, 0], .9, .5, { papeis: 2, h: .4 }); this.pessoa([0, .1, -.34], { cor: '#5b4636', sentada: true, ...o }); this.viga('#f4ecd8', [.2, .42, 0], [.3, .7, -.06], .012); this.cilindro('#f4ecd8', [-.32, .4, .1], .025, .12, .025, 6); this.luzinha('#ffd27a', [-.32, .55, .1], .03, [1, 1.7, 1]); break;
        case 'oleiro': this.girar(() => { this.cilindro(TINTA.madeira, [0, 0, 0], .24, .05, .24, 14); this.jarro([0, .05, 0], .9); }, [0, .34, 0], 3); this.cilindro(TINTA.madeira, [0, 0, 0], .06, .34); this.pessoa([0, 0, -.45], { cor: '#8a6a4a', sentada: true, ...o }); for (let i = 0; i < 4; i++) this.jarro([.6 + (i % 2) * .26, 0, -.3 + Math.floor(i / 2) * .3], .8); break;
        case 'costura': this.mesa([0, 0, 0], .8, .45, { papeis: 0, h: .4 }); this.bloco('#2f3338', [.05, .4, 0], [.36, .05, .14]); this.bloco('#2f3338', [.2, .45, 0], [.07, .2, .1]); this.bloco('#2f3338', [.05, .6, 0], [.36, .07, .1]); this.bloco('#6d86a0', [-.2, .41, 0], [.34, .03, .3]); this.pessoa([0, .08, .42], { cor: '#8c4a3f', saia: '#5b4a5f', sentada: true, rot: Math.PI, ...o }); break;
        case 'sapateiro': this.bloco(TINTA.madeira, [0, 0, 0], [.6, .3, .35]); for (let i = 0; i < 3; i++) this.bloco('#4a2f20', [-.2 + i * .2, .3, 0], [.08, .08, .18]); this.pessoa([0, 0, -.4], { cor: '#7a5a3a', mao: 'martelo', ...o }); break;
      }
    }, o.rot ?? 0);
  }
  mina([x, y, z]: Trio, e = 1, o: { trilho?: boolean; brilho?: string } = {}) { return this.em([x, y, z], () => { this.colina('#8a7a66', [0, -.1, -1.2], 2.9, 2.3, FEITO.rocha); this.pedra('#8a7862', [1.6, 0, -.4], .8, [1, .9, 1]); this.pedra('#7a6a58', [-1.3, 0, -.3], .6); this.bloco('#1c1613', [0, 0, .55], [.9, 1, .4]); for (const s of [-.5, .5]) this.bloco(TINTA.madeira, [s, 0, .78], [.13, 1.1, .16]); this.bloco(TINTA.madeira, [0, 1.06, .78], [1.3, .15, .2]); if (o.brilho) for (let i = 0; i < 9; i++) this.luzinha(o.brilho, [this.sorte(-1.6, 2), this.sorte(.2, 1.1), .5 + this.sorte(0, .2)], .035); if (o.trilho !== false) { this.trilhos([0, .8], [0, 3.4]); this.percurso(() => { this.bloco('#5b4a3c', [0, .16, 0], [.5, .28, .36]); this.pedras(4, [0, 0], .12, o.brilho ?? '#3b3632'); for (const i of [-.16, .16]) for (const s of [-.18, .18]) this.cilindro(TINTA.ferro, [i, .06, s], .07, .03, .07, 8, [Math.PI / 2, 0, 0]); }, [[0, .05, .9], [0, .05, 3.2], [0, .05, .9]], { laco: 11, virar: false }); } }, 0, e); }
  /** Estante carregada: biblioteca, escritório, mosteiro. */
  estante([x, y, z]: Trio, w = 1.6, h = 2, rot = 0) { return this.em([x, y, z], () => { this.bloco('#5a3c26', [0, 0, 0], [w, h, .34]); const n = Math.floor(h / .4); for (let j = 0; j < n; j++) { let px = -w / 2 + .08; while (px < w / 2 - .12) { const l = this.sorte(.05, .1); this.bloco(['#7a2b33', '#3f5870', '#55694a', '#a77b3c', '#cbb48a'][Math.floor(this.sorte(0, 4.99))], [px + l / 2, .06 + j * h / n, .1], [l - .008, this.sorte(.22, .3), .2]); px += l; } } }, rot); }
  /** Cais, sacadas e janelas acesas: rua inteira num gesto, ao longo de x. */
  rua(n: number, z: number, o: { tipo?: 'sobrado' | 'medieval' | 'cortico' | 'predio'; lado?: 1 | -1; passo?: number; x?: number } = {}) {
    const t = o.tipo ?? 'sobrado', l = o.passo ?? 1.35, lado = o.lado ?? 1;
    return this.em([o.x ?? 0, 0, z], () => { for (let i = 0; i < n; i++) this.em([(i - (n - 1) / 2) * l, 0, 0], () => {
      if (t === 'predio') { this.predio([0, 0, 0], this.sorte(1.8, 3.4), { w: l - .1, luz: true }); return; }
      const h = t === 'cortico' ? 1.1 : this.sorte(1.65, 2.05), w = l - .06, c = t === 'medieval' ? '#e4d6ba' : t === 'cortico' ? '#b89f80' : ['#e8d3a8', '#d9a98a', '#a9c0b8', '#e6dcc6', '#d6b46a'][i % 5];
      this.com('reboco', () => this.bloco(c, [0, 0, 0], [w, h, 1])); this.telhado(t === 'cortico' ? '#8a5a44' : TINTA.telha, [0, h, 0], w + .06, .42, 1.3); this.com('pedra', () => this.bloco('#93897a', [0, 0, 0], [w + .01, .1, 1.03]));
      const pav = t === 'cortico' ? 1 : 2, a = h / pav, folha = ['#3f6250', '#7a3b32', '#3d5a73', '#6b4a31'][i % 4], luz = this.sorte() > .4;
      if (t === 'medieval') this.com('madeira', () => { for (const y of [h * .5, h - .07]) this.bloco('#4d3524', [0, y, .5], [w + .02, .075, .07]); for (const s of [-1, -.02, 1]) this.bloco('#4d3524', [s * (w / 2 - .035), 0, .5], [.07, h, .06]); for (const s of [-1, 1]) this.viga('#5a3c26', [s * (w / 2 - .06), h * .55, .515], [s * w * .27, h - .06, .515], .024, 4); for (let q = 0; q < 6; q++) this.bloco('#4d3524', [(q - 2.5) * w / 6, h * .5 - .05, .55], [.05, .05, .12]); });
      else { this.com('pedra', () => { for (const s of [-1, 1]) this.bloco('#e9dfca', [s * (w / 2 - .035), 0, .505], [.07, h, .03]); if (pav > 1) this.bloco('#e9dfca', [0, a - .03, .51], [w, .055, .06]); this.bloco('#e9dfca', [0, h - .07, .52], [w + .02, .07, .1]); }); }
      const nj = t === 'cortico' ? 3 : 2, pt = i % 2; for (let j = 0; j < nj; j++) {
        const px = (j - (nj - 1) / 2) * w / nj;
        if (j === pt || t === 'cortico') this.porta([px, .02, .505], .28, Math.min(a * .82, .7), folha); else this.caixilho([px, .3, .505], .26, a * .42, { luz: luz && j % 2 === 0, folhas: t === 'medieval' ? undefined : folha });
        if (pav < 2) continue;
        if (t === 'medieval') { this.caixilho([px, a + .2, .505], .24, a * .46, { luz, madeira: '#4d3524', divisoes: 3 }); continue; }
        // Sobrado: porta-janela com sacada de ferro.
        this.caixilho([px, a + .05, .505], .24, a * .68, { luz: luz && j === 0, folhas: folha }); this.com('pedra', () => { this.bloco('#cfc3ab', [px, a - .005, .6], [.5, .04, .22]); this.bloco('#e9dfca', [px, a * 1.8, .515], [.36, .05, .05]); });
        this.com('metal', () => { for (const y of [.05, .25]) this.bloco('#26292c', [px, a + y, .695], [.48, .012, .012]); for (let q = 0; q < 11; q++) this.bloco('#26292c', [px + (q / 10 - .5) * .47, a + .04, .695], [.007, .22, .007]); for (const s of [-1, 1]) this.bloco('#26292c', [px + s * .235, a + .25, .6], [.012, .012, .2]); });
      }
    }, 0); }, lado === 1 ? 0 : Math.PI);
  }
  /** Assembleia em arquibancada curva, voltada para o centro. */
  plenario([x, y, z]: Trio, o: { filas?: number; r?: number; cores?: readonly string[]; pessoa?: Pessoa; cor?: string; abertura?: number; /** Só as cadeiras. */ vazio?: boolean } = {}) {
    const n = o.filas ?? 4, r = o.r ?? 2.2, ab = (o.abertura ?? 170) * grau;
    return this.em([x, y, z], () => { for (let i = 0; i < n; i++) { const ri = r + i * .58, q = Math.round(ri * ab / .5); for (let j = 0; j < q; j++) { const u = j / (q - 1), a = Math.PI + (u - .5) * ab, px = Math.sin(a) * ri, pz = Math.cos(a) * ri; this.bloco(o.cor ?? '#7d5233', [px, 0, pz], [ab * ri / (q - 1) + .02, .18 * (i + 1), .58], [0, a, 0]); if (o.vazio) continue; const cs = o.cores ?? ['#2f3338']; this.pessoa([px, .18 * (i + 1), pz], { cor: cs[Math.min(cs.length - 1, Math.floor(u * cs.length))], sentada: true, rot: a + Math.PI, ...o.pessoa }); } } });
  }
  /** Pessoas que andam para lá e para cá: rua, feira, convés. */
  passantes(n: number, [x, z]: readonly [number, number], [lx, lz]: readonly [number, number], o: Pessoa & { cores?: readonly string[] } = {}) {
    for (let i = 0; i < n; i++) { const pz = z + this.sorte(-lz / 2, lz / 2), vai = i % 2 ? 1 : -1, d = lx / 2, f = this.sorte(), dur = this.sorte(15, 26); this.vivo(() => this.pessoa([0, 0, 0], { ...(o.cor || o.cores ? {} : gente(i)), ...o, cor: o.cores ? o.cores[i % o.cores.length] : o.cor ?? gente(i).cor, rot: vai * Math.PI / 2 }), (g, t) => { const u = (((t / dur + f) % 1) + 1) % 1, b = Math.min(1, Math.min(u, 1 - u) * 14); g.position.set(x + vai * (u * 2 - 1) * d, Math.abs(Math.sin(t * 6 + i)) * .025, pz); g.scale.setScalar(Math.max(.001, b)); }); }
    return this;
  }
  /** Pescoço vertical, orelha em pé e manta: sem os três, de longe parecia ganso. */
  lhama(c = '#f1ead9', manta: string | null = '#a8332c') {
    this.com('pano', () => {
      this.esfera(c, [0, .52, 0], .2, [1.5, .95, .95], 3); this.esfera(c, [-.24, .54, 0], .13, [1, 1, 1], 3);
      for (const x of [-.19, .19]) for (const z of [-.09, .09]) { this.viga(c, [x, .46, z], [x, .2, z], .055, 8); this.viga(c, [x, .22, z], [x, .03, z], .032, 8); }
      this.viga(c, [.22, .56, 0], [.32, .98, 0], .085, 10); this.esfera(c, [.35, 1.02, 0], .1, [1.15, .95, .85], 3); this.esfera(c, [.45, .99, 0], .058, [1.4, .85, .9], 3);
      for (const z of [-.05, .05]) this.viga(c, [.31, 1.07, z], [.29, 1.22, z * 1.3], .022, 6);
      if (manta) { this.esfera(manta, [0, .575, 0], .2, [1.02, .84, 1.06], 3); this.esfera(manta, [.31, .9, 0], .092, [1, .35, 1], 2); }
    });
    this.com('liso', () => { this.esfera('#241c18', [.52, 1, 0], .022); for (const z of [-.075, .075]) this.esfera('#1b1512', [.4, 1.05, z], .016); });
    for (const x of [-.19, .19]) for (const z of [-.09, .09]) this.bloco('#3a302a', [x, 0, z], [.07, .04, .055]);
    return this;
  }
  rebanho(n: number, [x, z]: readonly [number, number], r: number, tipo: 'boi' | 'ovelha' | 'cavalo' | 'lhama' = 'ovelha') { for (let i = 0; i < n; i++) { const a = this.sorte(0, 6.28), d = Math.sqrt(this.sorte()) * r, f = this.sorte(0, 6); this.em([x + Math.cos(a) * d, 0, z + Math.sin(a) * d], () => this.vivo(() => { if (tipo === 'boi') this.boi(['#e6dccb', '#8a5a3c', '#c9b38a'][i % 3]); else if (tipo === 'cavalo') this.cavalo(['#6e4a30', '#3d2c22', '#a97a4c'][i % 3]); else if (tipo === 'ovelha') this.ovelha(['#efe8d8', '#e2d8c4', '#f3eee2'][i % 3]); else this.em([0, 0, 0], () => this.lhama(['#f1ead9', '#a9764c', '#d8c3a0'][i % 3], ['#a8332c', '#3f6c8a', '#c98a2e'][i % 3]), 0, .72); }, (g, t) => { g.rotation.z = Math.max(0, Math.sin(t * .5 + f)) * -.07; g.position.x = Math.sin(t * .17 + f) * .16; }), this.sorte(0, 6.28)); } return this; }
  /** Cadeira de espaldar; o assento fica a .3 · e do chão. */
  cadeira([x, y, z]: Trio, rot = 0, e = 1) { return this.em([x, y, z], () => { for (const a of [-.13, .13]) for (const b of [-.13, .13]) this.bloco(TINTA.madeira, [a, 0, b], [.035, b < 0 ? .74 : .3, .035]); this.bloco('#8c2f3b', [0, .28, 0], [.32, .05, .32]); this.bloco(TINTA.madeira, [0, .5, -.13], [.27, .2, .03]); }, rot, e); }
  /** Cesto trançado com o que se colheu. */
  cesto([x, y, z]: Trio, e = 1, c = '#d9b46a') { return this.em([x, y, z], () => { this.com('palha', () => this.cilindro('#b08a4e', [0, 0, 0], .15, .2, .2, 14)); for (let i = 0; i < 7; i++) this.esfera(c, [Math.cos(i * 2.4) * .1, .2, Math.sin(i * 2.4) * .1], .06, [1, .8, 1], 1); }, 0, e); }
  /** Pilha de toras deitadas, em degraus. */
  toras([x, y, z]: Trio, n = 9, c = '#a8433a', l = 1.3) { return this.em([x, y, z], () => { let k = 0; for (let j = 0; k < n; j++) for (let i = 0; i < 4 - j && k < n; i++, k++) this.com('casca', () => this.cilindro(c, [(i - (3 - j) / 2) * .25, .12 + j * .215 - l / 2, 0], .12, l, .12, 10, [Math.PI / 2, 0, 0])); }); }
  /** Velas acesas em volta de um ponto. */
  velas(n: number, [x, y, z]: Trio, r = .6) { for (let i = 0; i < n; i++) { const a = i / n * 6.283, p: Trio = [x + Math.cos(a) * r, y, z + Math.sin(a) * r]; this.cilindro('#f4ecd8', p, .028, .16, .028, 6); this.luzinha('#ffd27a', [p[0], y + .2, p[2]], .03, [1, 1.7, 1]); } if (!this.foco) this.foco = { em: [x, y + .8, z], forca: 6, cor: '#ffc06a' }; return this; }
}
