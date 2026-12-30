import * as THREE from 'three';
import { ramo } from './pecasNervo';
import { malhasDoOrgao } from './orgaos';
import { v3, type Peca, type Vivo } from './vivo';

/** Altura do corpo de vidro na cena; os pontos abaixo falam em frações dela. */
export const CORPO = 24;
export const noCorpo = (x: number, y: number, z = 0) => v3(x, y, z).multiplyScalar(CORPO);
/** Corpo de vidro com a rede de nervos acesa: dourado no central, azul no periférico. */
export function corpoDeNervos(v: Vivo) {
  const separa = { value: 1 }, sono = { value: 0 };
  for (const { g, m } of malhasDoOrgao('nervos', CORPO)) {
    if (m.name === 'StingrayPBS5') v.casca(g, { cor: '#6f8fd8', relevo: .04, grao: .8, opaco: .05, contorno: .75, borda: '#a9c4ff', lustro: .3, afina: 2.4 });
    else v.malha(g, { cor: '#ffffff', relevo: .1, grao: 2, contorno: .5, borda: '#dbe6ff', lustro: .4, mapa: m.map, uniforms: { separa, sono }, cabeca: 'uniform float separa, sono;',
      pinta: `vec3 q = vP / ${CORPO.toFixed(1)}; float cerebro = smoothstep(.335, .35, q.y), eixo = smoothstep(.014, .008, abs(q.x + .004)) * smoothstep(-.02, .01, q.y), central = max(cerebro, eixo);
        float d = mix(abs(q.x) * 1.2 + abs(q.y - .3), .3 - q.y, eixo), onda = pow(.5 + .5 * sin(d * 60. - tempo * 3.4), 10.);
        cor *= mix(vec3(1.), mix(vec3(.32, .56, 1.15), vec3(1.25, .82, .34), central), separa); aceso += (.4 + onda * .9 * (1. - cerebro)) * (1. - sono);` });
  }
  return { separa, sono };
}

/** Encéfalo com as três regiões tingidas; `qual` acende uma (0 cérebro, 1 cerebelo, 2 tronco). */
export function encefalo(v: Vivo, diagonal: number, p: Peca = {}) {
  const u = [0, 1, 2].map(() => ({ value: 0 })), g0 = v.grupoVazio(p), COR = ['#f2b9b2', '#f0c79a', '#ffe2d2'], TOM = ['1., .62, .55', '1., .72, .3', '.55, .75, 1.'];
  for (const { g, m } of malhasDoOrgao('cerebro', diagonal)) { const i = /STEM/.test(m.name) ? 2 : /cerebel/.test(m.name) ? 1 : 0; g.rotateY(Math.PI); v.malha(g, { cor: COR[i], relevo: .05, grao: 1.3, contorno: .55, borda: '#ffd0c0', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, uniforms: { acende: u[i] }, cabeca: 'uniform float acende;', pinta: `cor = mix(cor, cor * vec3(${TOM[i]}) * 1.5, acende * .6); aceso += acende * (.28 + .16 * sin(tempo * 2.2));` }, { pai: g0 }); }
  return Object.assign(g0, { acende: u });
}

/** Olho com pupila que abre e fecha: a íris do modelo é reamostrada, não esticada por cima. */
export function olho(v: Vivo, diagonal: number, p: Peca) {
  const pupila = { value: .4 }, g0 = v.grupoVazio(p);
  for (const { g, m } of malhasDoOrgao('olho', diagonal)) {
    if (m.name === 'Cornea') { v.casca(g, { cor: '#dff0ff', opaco: .03, contorno: .5, lustro: 1, relevo: 0, denso: false }, { pai: g0 }); continue; }
    const iris = m.name === 'Iris', uv = g.attributes.uv, c = new THREE.Vector2(); let r = 0; if (iris) { g.computeBoundingBox(); r = g.boundingBox!.max.x; for (let i = 0; i < uv.count; i++) c.add(new THREE.Vector2(uv.getX(i), uv.getY(i))); c.divideScalar(uv.count); }
    v.malha(g, { cor: '#ffffff', relevo: .02, grao: 2, contorno: iris ? 0 : .3, borda: '#ffe2d8', lustro: iris ? .2 : .9, mapa: m.map, lado: THREE.DoubleSide, uniforms: { pupila, centro: { value: c } }, cabeca: 'uniform float pupila; uniform vec2 centro;',
      pinta: iris ? `float r = length(vP.xy) / ${r.toFixed(4)}, k = r < pupila ? r / pupila * .4 : .4 + (r - pupila) / (1. - pupila) * .6; cor = texture2D(mapa, centro + (vUv - centro) * k / max(r, .01)).rgb * smoothstep(pupila * .82, pupila * .96, r) * 1.25; aceso += .16 * step(pupila, r);` : 'cor = mix(cor, vec3(.97, .92, .88), .5);' }, { pai: g0 });
  }
  return Object.assign(g0, { pupila });
}

/** Contorno orgânico, simétrico, dado pela metade direita de cima para baixo. */
const simetrico = (p: readonly [number, number][], k: number) => { const d = p.map(([x, y]) => new THREE.Vector2(x * k, y * k)), e = [...p].reverse().map(([x, y]) => new THREE.Vector2(-x * k, y * k)); return new THREE.Shape(new THREE.SplineCurve([...d, ...e, d[0]]).getPoints(200)); };
const BRANCA: [number, number][] = [[.03, .84], [.09, .97], [.6, .93], [1.12, .66], [1.36, .16], [1.3, -.36], [.94, -.78], [.42, -.98], [.12, -.94], [.04, -.52]];
const CINZENTA: [number, number][] = [[.04, .13], [.26, .2], [.44, .5], [.62, .82], [.76, .8], [.72, .46], [.62, .16], [.8, .0], [.86, -.36], [.66, -.62], [.42, -.55], [.32, -.22], [.04, -.09]];

export const VERTEBRA = 19;
/** Vértebra cervical com a medula no canal: cinzenta por dentro, em H, e branca por fora. */
export function medulaNaVertebra(v: Vivo) {
  const osso = { value: 0 }, [{ g }] = malhasDoOrgao('vertebra', VERTEBRA); const o = v.malha(g, { cor: '#e6d3ae', mancha: '#b8946a', manchas: .55, relevo: .2, grao: 1.1, pele: [.3, .5, .3, 0], contorno: .4, borda: '#fff0d4', lustro: .25 }); (o.material as THREE.ShaderMaterial).uniforms.some = osso;
  const K = 1.32, F = 4.6, med = v.grupoVazio({ em: [.2, .15, 0] }), corta = (forma: THREE.Shape, de: number, ate: number, chanfro: number) => { const x = new THREE.ExtrudeGeometry(forma, { depth: ate - de - chanfro, bevelEnabled: true, bevelThickness: chanfro, bevelSize: chanfro, bevelOffset: -chanfro, bevelSegments: 3, curveSegments: 60, steps: 24 }); x.translate(0, 0, de); return x; };
  const sobe = { value: -1 }; v.malha(corta(simetrico(BRANCA, K), -16, F, .1), { cor: '#f3e6d0', mancha: '#e2c8a6', manchas: .4, relevo: .07, grao: 5, contorno: .5, borda: '#fff6e4', lustro: .55, uniforms: { sobe }, cabeca: 'uniform float sobe;', pinta: 'float s = exp(-pow((-vP.z - sobe) / 1.1, 2.)) * smoothstep(.3, 1.2, vP.x); cor = mix(cor, vec3(1., .55, .12), s); aceso += s * 1.1;' }, { pai: med });
  v.malha(corta(simetrico(CINZENTA, K), F - .5, F + .07, .05), { cor: '#c98f94', mancha: '#a0626e', manchas: .6, relevo: .08, grao: 4, contorno: .4, borda: '#ffd0cc', lustro: .3 }, { pai: med });
  // Dura-máter: a bolsa por fora, arregaçada para mostrar o corte.
  const dura = new THREE.CylinderGeometry(1, 1, 18, 64, 40, true); dura.rotateX(Math.PI / 2); dura.scale(2.12, 1.58, 1); dura.translate(0, 0, -6.6); v.casca(dura, { cor: '#d9a6a0', mancha: '#b8707a', manchas: .5, relevo: .25, grao: 1.2, opaco: .24, contorno: .9, borda: '#ffdcd2', lustro: .6, afina: 1.6 }, { pai: med });
  // Raízes: a de trás (dorsal, em cima) tem o gânglio; a da frente, não. Juntam-se num nervo só.
  const NERVO = { cor: '#f0d79a', mancha: '#d8ac62', manchas: .4, relevo: .08, grao: 3.6, contorno: .8, borda: '#fff2c8', lustro: .6 };
  for (const s of [1, -1]) {
    const Z = F - 1.3, dorsal = [v3(s * .95, 1.05, Z), v3(s * 2, 1.7, Z + .1), v3(s * 3.3, 1.35, Z), v3(s * 4.6, .4, Z)], ventral = [v3(s * .85, -.85, Z), v3(s * 1.9, -1.35, Z + .1), v3(s * 3.3, -.8, Z), v3(s * 4.6, .1, Z)];
    for (const r of [dorsal, ventral]) for (let i = 0; i < 3; i++) v.tubo(r.map((q, k) => q.clone().add(v3(0, (i - 1) * .16 * (k ? 1 : 1.6), (i - 1) * -.34 * (k === 3 ? .5 : 1)))), .19, { ...NERVO, opaco: .55, denso: true }, { pai: med }, 60, 12);
    const gan = new THREE.SphereGeometry(1, 40, 28); gan.scale(.78, .5, .55); gan.rotateZ(-s * .45); v.casca(gan, { ...NERVO, cor: '#f2c48a', opaco: .4 }, { pai: med, em: [s * 3.1, 1.42, Z] });
    if (s < 0) v.tubo([v3(-4.4, .25, Z), v3(-5.6, -.1, Z - .4), v3(-7.4, -1.2, Z - 1.6), v3(-9.4, -2.8, Z - 3)], .46, NERVO, { pai: med }, 60, 16);
  }
  return { med, osso, sobe, face: F, K };
}

/** Fio por onde corre um pulso: `u` de 0 a 1 leva a luz da primeira à última ponta. */
export function via(v: Vivo, pontos: THREE.Vector3[], r: number, cor: string, p?: Peca) {
  const { g, ate } = ramo(pontos, r, r * .8, 0, 140, 10), frente = { value: -2 }, brilho = { value: 1 }; const malha = v.malha(g, { cor, relevo: .15, grao: 1.8, contorno: .9, borda: '#eaf1ff', lustro: .5, luz: .12, uniforms: { frente, brilho }, cabeca: 'uniform float frente, brilho;', pinta: 'float pu = exp(-pow((vUv.x - frente) / .7, 2.)) * brilho; cor = mix(cor, vec3(1., .62, .16), pu); aceso += pu * 1.5;' }, p);
  const c = new THREE.CatmullRomCurve3(pontos); return { malha, corre: (u: number) => { frente.value = u <= 0 || u >= 1 ? -9 : u * (ate + 1.4) - .7; }, em: (u: number) => c.getPointAt(Math.min(1, Math.max(0, u))) };
}
