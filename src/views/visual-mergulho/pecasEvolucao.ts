import * as THREE from 'three';
import { v3, unis, type Peca, type Vivo } from './vivo';
import { bola } from './pecasCelula';
import { criatura, DELA, DELE } from './pecasGenetica';
import { DEGRAU, fita, GIRO, letra, naHelice, par, SULCO } from './pecasGene';
import { malhasDoOrgao } from './orgaos';

const { sin, exp } = Math;

/** Faz sumir (0 a 1) o bicho inteiro, com todas as peças do modelo. */
export const sumir = (g: THREE.Object3D, k: number) => g.traverse(o => { if ((o as THREE.Mesh).isMesh) { unis(o).some.value = k * 1.05; o.visible = k < .995; } });

/** Girafa com o pescoço encurtado: `falta` 0 é a do modelo, .5 é uma de pescoço pela metade. A cabeça anda inteira. */
export function girafa(v: Vivo, D: number, falta: { value: number }, p: Peca) {
  const k = D / 18.46;
  return criatura(v, 'girafa', D, p, { relevo: .06, grao: 5, contorno: .3, lustro: .22, uniforms: { falta }, forma: `uniform float falta; vec3 forma(vec3 p) { vec3 d = vec3(0., .54, .84); float s = dot(p - vec3(0., 1.73, -1.23) * ${k.toFixed(4)}, d); return p - d * falta * clamp(s, 0., ${(6.2 * k).toFixed(4)}) * smoothstep(-.3, 1.2, p.y / ${k.toFixed(4)}); }` });
}

/** Tentilhão de coleção de museu. `fundo` engrossa o bico, a medida que a seca de 1977 selecionou. */
export function tentilhao(v: Vivo, D: number, fundo: number, p: Peca) {
  return criatura(v, 'tentilhao', D, p, { relevo: .05, grao: 6, contorno: .45, lustro: .2, forma: `vec3 forma(vec3 p) { float q = smoothstep(-.33, -.4, p.x / ${D.toFixed(3)}); return vec3(p.x, mix(p.y, -.015 * ${D.toFixed(3)} + (p.y + .015 * ${D.toFixed(3)}) * ${(1 + fundo).toFixed(3)}, q), p.z * mix(1., ${(1 + fundo * .6).toFixed(3)}, q)); }` });
}

/** Três cores para os mesmos ossos em qualquer bicho. */
export const OSSO = { umero: '#f0a040', antebraco: '#58b4e8', mao: '#f07aa0' } as const;
export function membro(v: Vivo, nome: 'braco-humano' | 'asa-morcego' | 'nadadeira-baleia' | 'pata-cavalo', D: number, p: Peca) {
  const g0 = v.grupoVazio(p); for (const { g, m } of malhasDoOrgao(nome, D)) v.malha(g, { cor: OSSO[m.name as keyof typeof OSSO] ?? '#e8dcc0', mancha: '#fff0d8', manchas: .35, relevo: .14, grao: 3.4, contorno: .6, borda: '#fff6e4', lustro: .4, luz: .06, lado: THREE.DoubleSide }, { pai: g0 }); return g0;
}

/** Mariposa-das-bétulas aberta, como na caixa de coleção. */
export function mariposa(v: Vivo, escura: boolean, D: number, p: Peca, pinta = '', cabeca = '') {
  return criatura(v, escura ? 'mariposa-escura' : 'mariposa', D, p, { relevo: .1, grao: 7, contorno: .35, lustro: .12, luz: escura ? .02 : .1, cabeca, pinta: `${escura ? 'cor = vec3(.075, .068, .08) * (.5 + 1.5 * dot(cor, vec3(.4)));' : 'cor = mix(cor, vec3(dot(cor, vec3(.36))), .6) * 1.2;'} ${pinta}` });
}

/** DNA deitado em x com uma letra trocada no meio: `onde()` diz onde ela está. */
export function dnaMutante(v: Vivo, x0: number, y: number) {
  const N = 62, A = 31, a = fita(v, N, DELE), b = fita(v, N, DELA), P = v3(), halo = v.malha(bola(.48, 18), { cor: '#ffe04a', luz: .35, relevo: 0, contorno: 1.4, borda: '#fff0a0', opaco: .05, afina: 2, soma: true });
  return { onde: () => P, passo(t: number) {
    const g = sin(t * .22) * .3 - A * GIRO + 1.2;
    for (let i = 0; i < N; i++) { const x = x0 + (i - A) * DEGRAU, w = i * GIRO + g, pa = naHelice(x, w, y), pb = naHelice(x, w + SULCO, y), m = pa.clone().add(pb).multiplyScalar(.5), l = i === A ? 'A' : letra(i); a.por(i, pa, m, l); b.por(i, pb, m, par(l)); if (i === A) P.copy(m); }
    a.pronto(); b.pronto(); halo.position.copy(P); halo.scale.setScalar(1 + .12 * sin(t * 2));
  } };
}

/** Altura da curva em sino, para as fileiras de bolinhas. */
export const sino = (x: number, meio: number, largo: number) => exp(-(((x - meio) / largo) ** 2));
