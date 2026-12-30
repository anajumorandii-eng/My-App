import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import type { Plano, Ponto } from './tipos';
import { v3, type Peca, type Vivo } from './vivo';
import { malhasDoOrgao, type NomeDoOrgao } from './orgaos';
import { bola } from './pecasCelula';
import { formaDeCromossomo, glsl, PELE_CROMO } from './pecasCromossomo';

/** Um homólogo veio de cada genitor: âmbar de um, azul do outro, em todos os capítulos de Genética. */
export const DELE = '#f0a040', DELA = '#4a94e8', FORTE = '#ffe04a', FRACO = '#62e07a';
/** Três planos do mesmo lugar: chega de longe, aproxima e para. */
export const vista = (a: number, b: number, c: number, alvo: Ponto = [4.2, -.6, 0]): Plano[] => [{ u: 0, de: [alvo[0] - 2.6, 1.7, a], para: [alvo[0] - .8, alvo[1] + .8, 0] }, { u: .5, de: [alvo[0] - 1.1, 1, b], para: [alvo[0] - .3, alvo[1] - .1, 0] }, { u: 1, de: [alvo[0] - .4, .6, c], para: alvo }];

/** Cromossomo com genes acesos: cada banda é `[altura, cor]`, com a altura de 0 (embaixo) a 1. */
export function comGenes(v: Vivo, cima: number, baixo: number, copias: 1 | 2, cor: string, genes: readonly (readonly [number, string])[], p?: Peca, grosso = .17, largo = .035) {
  return v.malha(formaDeCromossomo(cima, baixo, copias, grosso), { ...PELE_CROMO, cor, mancha: '#301a4a', manchas: .22, pinta: genes.map(([u, c]) => `{ float b = smoothstep(${(largo * 1.25).toFixed(4)}, ${largo.toFixed(4)}, abs(vUv.x - ${u.toFixed(3)})); cor = mix(cor, ${glsl(c)}, b); aceso += b * .55; }`).join(' ') }, p);
}

/** Bicho ou planta de modelo pronto, com a pintura por cima da textura. */
export function criatura(v: Vivo, nome: NomeDoOrgao, diagonal: number, p: Peca, o: Partial<OpcoesDoTecido> = {}, olho?: string) {
  const g0 = v.grupoVazio(p); for (const { g, m } of malhasDoOrgao(nome, diagonal)) {
    if (olho && !m.map) { v.malha(g, { cor: olho, relevo: 0, contorno: .5, lustro: 1 }, { pai: g0 }); continue; } const cor = '#' + m.color.getHexString(), folha = m.map && (m.transparent || m.alphaTest > 0); v.malha(g, { cor, relevo: .03, grao: 2, contorno: .4, borda: '#ffefd8', lustro: .3, luz: .05, pintado: Boolean(g.attributes.color), mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, ...o,
      ...(folha ? { opaco: .99, denso: true, pinta: `float recorte = texture2D(mapa, vUv).a; if (recorte < .35) discard; alfa = 1.; ${o.pinta ?? ''}` } : {}) }, { pai: g0 });
  } return g0;
}

/** Onde estão as sete sementes da vagem fotografada, em fração da diagonal: centro e raio. */
export const SEMENTES = [[.0712, .2129, -.0012, .0366], [-.0484, .1241, .0082, .0396], [.0646, .0193, .0231, .0392], [-.0476, -.0768, .0216, .0398], [.0626, -.1774, .0273, .0384], [-.0522, -.2688, -.0025, .0394], [.0577, -.3298, .0019, .036]] as const;
export function vagem(v: Vivo, D: number, amarelas: readonly number[], p: Peca) {
  return criatura(v, 'vagem', D, p, { relevo: .06, grao: 1.6, lustro: .55, contorno: .45, borda: '#f6ffc8', pinta: `float s; ${amarelas.map(i => { const [x, y, z, r] = SEMENTES[i]; return `s = length(vP - vec3(${(x * D).toFixed(3)}, ${(y * D).toFixed(3)}, ${(z * D).toFixed(3)})) / ${(r * D).toFixed(3)}; cor = mix(cor, vec3(1.1, .68, .1) * (.55 + .6 * dot(cor, vec3(.4))), smoothstep(1.2, 1.06, s) * step(${((z - .02) * D).toFixed(3)}, vP.z));`; }).join(' ')}` });
}

/** Uma ervilha solta. Rugosa, ela perdeu água ao secar e a casca enrugou. */
export function ervilha(v: Vivo, r: number, cor: 'amarela' | 'verde', rugosa: boolean, p?: Peca, vidro = 0) {
  const a = cor === 'amarela', o: OpcoesDoTecido = { cor: a ? '#e8b53a' : '#7fae3c', mancha: a ? '#c98a24' : '#547f2a', manchas: .45, relevo: rugosa ? .3 : .07, grao: rugosa ? 1.6 / r : 1.1 / r, contorno: .6, borda: a ? '#fff0b0' : '#e2f7b0', lustro: rugosa ? .25 : .7, luz: .04,
    pinta: `float um = length((vP - vec3(0., ${(r * .97).toFixed(3)}, 0.)) * vec3(1., 1., 2.2)) / ${r.toFixed(3)}; cor = mix(cor, cor * .45, smoothstep(.24, .17, um));`,
    forma: rugosa ? `vec3 forma(vec3 p) { vec3 k = p / ${r.toFixed(3)}; float s = sin(k.x * 7. + 2. * sin(k.y * 4.)) * sin(k.y * 6. + 1.7 * sin(k.z * 5.)) * sin(k.z * 6.5 + k.x * 3.); float t = 1. - abs(sin(k.x * 4.3 + k.y * 5.1 + 1.4 * sin(k.z * 5.7))); return p * (.94 + .12 * s - .13 * t * t * t * t); }` : undefined };
  return vidro ? v.casca(bola(r, 22), { ...o, opaco: vidro, contorno: 1.1, relevo: .05, pinta: undefined, denso: false }, p) : v.malha(bola(r, rugosa ? 30 : 18), o, p);
}

/** Pele em vários tons: 0 sem melanina, 1 com muita. A mão é sempre o mesmo modelo. */
export function mao(v: Vivo, D: number, tom: number, p: Peca) {
  const c = new THREE.Color('#f7d3c0').lerp(new THREE.Color('#c98f68'), Math.min(1, tom * 2)).lerp(new THREE.Color('#4a2a1c'), Math.max(0, tom * 2 - 1)), g0 = v.grupoVazio(p);
  for (const { g } of malhasDoOrgao('mao', D)) v.malha(g, { cor: '#' + c.getHexString(), mancha: '#' + c.clone().multiply(new THREE.Color('#d08878')).getHexString(), manchas: .3, relevo: .05, grao: 3.4, pele: [.3, .3, .7, 0], contorno: .5, borda: '#ffe0cc', lustro: .35 }, { pai: g0 }); return g0;
}

/** Drosófila de tomografia. As partes chegam separadas para a asa poder faltar e o corpo mudar de cor. */
export function mosca(v: Vivo, D: number, o: { preta?: boolean; semAsa?: boolean; leve?: boolean; olhoBranco?: boolean }, p: Peca) {
  const g0 = v.grupoVazio(p), k = 1 / D; for (const { g, m } of malhasDoOrgao(o.leve ? 'drosofila-leve' : 'drosofila', D)) {
    const asa = m.name === 'asa'; if (asa && o.semAsa) continue;
    v.malha(g, asa ? { cor: '#e8e2cc', opaco: .34, relevo: .02, contorno: 1, borda: '#fff6d8', lustro: 1, lado: THREE.DoubleSide, denso: false, pinta: 'cor *= .75 + .5 * g.r;' }
      : { cor: o.preta ? '#33241f' : '#c4853c', mancha: o.preta ? '#15100f' : '#8a5222', manchas: .5, relevo: .2, grao: 3.2 / D * 3, contorno: .55, borda: o.preta ? '#c8a890' : '#ffe0a8', lustro: .5, lado: THREE.DoubleSide,
        // Olho vermelho e abdome listrado não vieram no arquivo de tomografia: são pintados pela posição.
        pinta: `vec3 m = vP * ${k.toFixed(4)}; float ol = smoothstep(.062, .054, length((vec3(abs(m.x), m.yz) - vec3(.075, .108, .235)) * vec3(1.15, .8, 1.))); cor = mix(cor, ${o.olhoBranco ? 'vec3(.92, .86, .78)' : 'vec3(.62, .05, .04)'} * (.8 + .5 * g.g), ol); float ab = smoothstep(-.02, -.06, m.z) * smoothstep(-.13, -.1, m.y); cor *= 1. - .62 * ab * smoothstep(.1, .5, sin((m.z * .9 - m.y * .5) * 150.));` }, { pai: g0 });
  } return g0;
}

/** Hemácia vista de frente, com os açúcares que o alelo manda pôr na superfície. */
export const ACUCAR = { A: '#ffb52e', B: '#e84fd0', H: '#d8e6f0' } as const;
export const raio3 = (i: number, n: number) => { const y = 1 - (i + .5) / n * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return v3(Math.cos(a) * r, y, Math.sin(a) * r); };

/** Chão de terra que some na névoa: animal parado no ar parece recorte. */
export function chao(v: Vivo, y: number, cor: string, mancha: string) {
  const g = new THREE.CircleGeometry(46, 90); g.rotateX(-Math.PI / 2); return v.malha(g, { cor, mancha, manchas: .8, relevo: .7, grao: .9, contorno: .05, lustro: .05 }, { em: [4, y, -6] });
}
/** Pó no ar, só para dar distância. */
export function poeira(v: Vivo, n: number, cor: string, tam = .05) {
  const p = Array.from({ length: n }, () => v3(v.entre(-5, 13), v.entre(-5, 5), v.entre(-7, 3))), m = v.muitas(bola(1, 4), { cor, luz: .35, relevo: .1, contorno: .6, opaco: .8 }, n, (i, o) => { o.position.copy(p[i]); o.scale.setScalar(tam * v.entre(.4, 1.6)); });
  return (t: number) => { m.position.set(Math.sin(t * .1) * .5, Math.sin(t * .13) * .4, 0); m.rotation.z = Math.sin(t * .05) * .04; };
}
/** Chão com capim baixo. */
export function gramado(v: Vivo, y: number) {
  chao(v, y, '#5f7a34', '#32481c'); const tufo = new THREE.ConeGeometry(.03, .5, 4); tufo.translate(0, .25, 0); v.muitas(tufo, { cor: '#ffffff', relevo: .1, contorno: .3 }, 900, (_, o, c) => { o.position.set(v.entre(-6, 15), y, v.entre(-9, 3.5)); o.rotation.set(v.entre(-.4, .4), v.entre(0, 6), v.entre(-.4, .4)); o.scale.setScalar(v.entre(.4, 1)); c.set(['#7c9a42', '#5a7a30', '#94a84e'][Math.floor(v.sorte() * 3)]); });
}
/** Apoia o modelo no chão, ou encosta o topo dele em `y`: cada arquivo tem o centro num lugar. */
export function encosta(g: THREE.Object3D, y: number, onde: 'pe' | 'topo' = 'pe') {
  const b = new THREE.Box3().setFromObject(g); g.position.y += y - (onde === 'pe' ? b.min.y : b.max.y); return b.max.y - b.min.y;
}
