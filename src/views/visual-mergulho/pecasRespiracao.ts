import * as THREE from 'three';
import { mistura, suave, trecho, v3, type Vivo } from './vivo';
import { bolinhas } from './pecasMembrana';
import { malhasDoOrgao } from './orgaos';

/** Oxigênio e gás carbônico têm as mesmas cores em todo o corpo humano: a estudante reconhece de um capítulo para o outro. */
export const O2 = '#ff7a5c', CO2 = '#5aa6f0', BICARBONATO = '#8fe6b4';
export const formaDoO2 = (k = 1) => { const g = bolinhas([[-.42, 0, 0, .6], [.42, 0, 0, .6]]); g.scale(k, k, k); return g; };
export const formaDoCo2 = (k = 1) => { const g = bolinhas([[0, 0, 0, .52], [-.86, 0, 0, .46], [.86, 0, 0, .46]]); g.scale(k, k, k); return g; };
export const formaDoBicarbonato = (k = 1) => { const g = bolinhas([[0, 0, 0, .5], [0, .84, 0, .46], [-.73, -.42, 0, .46], [.73, -.42, 0, .46], [1.16, -.05, 0, .28]]); g.scale(k, k, k); return g; };

/** Fôlego em repouso: enche pela força do músculo, esvazia sozinho e descansa um instante. */
export const FOLEGO = 4.6;
export function folego(t: number) { const u = ((t / FOLEGO) % 1 + 1) % 1; return trecho(u, .04, .42) * (1 - trecho(u, .47, .88)); }

/** Costelas, pulmões e diafragma são de autores diferentes: estas medidas os encaixam no mesmo peito. */
const T = 15, L = 14.6, D = 11.6, PULMAO = [0, 2.7, -.2] as const, DIAFRAGMA = [0, -4.5, .1] as const;
const CRESCE = `uniform float ar; vec3 cresce(vec3 p) { float k = smoothstep(1.4, -6., p.y), s = p.x < 0. ? -1. : 1.; p.x = s + (p.x - s) * (1. + .07 * ar * k); p.z *= 1. + .08 * ar * k; p.y -= ar * .8 * k * k; return p; }`;
const OSSO = { cor: '#eaddc6', mancha: '#c4a883', manchas: .35, relevo: .05, grao: .9, contorno: .45, borda: '#ffe3c0', lustro: .35 } as const, CARTILAGEM = { ...OSSO, cor: '#c9d2d2', mancha: '#a9bac0', borda: '#e6f4ff', lustro: .6 } as const;

export function peito(v: Vivo) {
  const ar = { value: 0 }, murcha = { value: 0 }, u = { ar }, vidro: THREE.ShaderMaterial[] = [], filme: THREE.Object3D[] = [];
  for (const { g, m } of malhasDoOrgao('torax', T)) v.malha(g, { ...(m.name === 'material_0' ? OSSO : CARTILAGEM), uniforms: u,
    // As costelas giram presas à coluna: a frente sobe e avança, e as de baixo se abrem para os lados.
    forma: 'uniform float ar; vec3 forma(vec3 p) { float f = smoothstep(-2.8, 2.8, p.z), b = smoothstep(4.6, -2.5, p.y); p.y += ar * .46 * f; p.z += ar * .3 * f; p.x *= 1. + .05 * ar * b; return p; }' });
  for (const { g, m } of malhasDoOrgao('diafragma', D)) v.malha(g, { cor: '#ffffff', relevo: .06, grao: 1.4, contorno: .5, borda: '#ffab92', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, uniforms: u,
    forma: 'uniform float ar; vec3 forma(vec3 p) { p.y -= ar * 1.05 * smoothstep(-.9, 2.8, p.y); p.x *= 1. + .035 * ar; return p; }' }, { em: DIAFRAGMA });
  for (const { g, m } of malhasDoOrgao('pulmoes', L)) {
    if (/part01/.test(m.name)) { v.malha(g, { cor: '#f0c8bc', relevo: .05, grao: 1.2, contorno: .5, borda: '#ffd6c4', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap }, { em: PULMAO }); continue; }
    const x = v.malha(g, { cor: '#e6aea6', opaco: .99, denso: true, relevo: .05, grao: 1, contorno: .5, afina: 2.4, borda: '#ffb8a4', lustro: .35, mapa: m.map, mapaRelevo: m.normalMap, uniforms: { ar, murcha },
      forma: `${CRESCE} uniform float murcha; vec3 forma(vec3 p) { p = cresce(p); vec3 h = vec3(1., -1.7, -.3); return mix(p, h + (p - h) * vec3(.42, .5, .5), murcha * step(0., p.x)); }` }, { em: PULMAO, ordem: 2 }); vidro.push(x.material as THREE.ShaderMaterial);
    const c = v.casca(g, { cor: '#9fd4ee', opaco: .05, contorno: .85, afina: 2.6, relevo: .04, lustro: .8, borda: '#d2f1ff', denso: false, uniforms: u, forma: `${CRESCE} vec3 forma(vec3 p) { p = cresce(p); vec3 h = vec3(p.x < 0. ? -2. : 2., -2.4, 0.); return h + (p - h) * 1.05; }` }, { em: PULMAO }); filme.push(c);
  }
  const noPulmao = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(L).add(v3(...PULMAO));
  return { ar, murcha, noPulmao, vidro: (k: number) => vidro.forEach(m => { m.uniforms.opaco.value = mistura(.99, .2, k); }), filme: (k: number) => filme.forEach(o => { o.visible = k > .01; o.traverse(x => { const m = (x as THREE.Mesh).material as THREE.ShaderMaterial | undefined; if (m) { m.uniforms.contorno.value = .85 * k; m.uniforms.opaco.value = .05 * k; } }); }) };
}

/** O ar que vai e volta: cada molécula anda no ritmo do fôlego, porque é a diferença de pressão que a empurra. */
export function sopro(v: Vivo, no: (x: number, y: number, z: number) => THREE.Vector3, n = 230) {
  const m = v.muitas(formaDoO2(.075), { cor: O2, luz: .9, contorno: .5, relevo: 0 }, n, () => {}), o = new THREE.Object3D(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const d = Array.from({ length: n }, (_, i) => { const s = i % 2 ? 1 : -1, j = () => v.entre(-.016, .016), fim = v.sorte();
    return { u: v.sorte(), g: v.naEsfera(), c: new THREE.CatmullRomCurve3([no(-.012 + j() * 6, .62, .1 + j() * 5), no(-.012 + j() * 2, .43, .04 + j()), no(-.012 + j(), .22, j()), no(-.012 + j(), .06, -.02 + j()), no(s * .07, -.02 + j(), -.02 + j()), no(s * v.entre(.09, .14), mistura(.02, -.14, fim), v.entre(-.05, .05)), no(s * v.entre(.1, .2), mistura(.05, -.3, fim), v.entre(-.08, .08))]) }; });
  return (t: number, ar: number, forca = 1) => { d.forEach((x, i) => { const u = Math.min(1, Math.max(0, x.u * .62 + ar * .5 - .06)); x.c.getPoint(u, o.position); o.quaternion.setFromAxisAngle(x.g, t * 1.3 + i); o.scale.setScalar(forca * suave(u * 9) * (1 - .35 * trecho(u, .8, 1))); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
}

/** Bronquíolo com três cachos de alvéolos, um deles cortado. Os cachos incham em torno do próprio centro. */
const A = 11; const CACHOS = [[.158, .223, 0], [.25, .014, 0], [.128, -.224, 0]].map(c => c.map(x => x * A));
export const noCacho = (x: number, y: number, z: number) => v3(x, y, z).multiplyScalar(A);
export function cachos(v: Vivo) {
  const ar = { value: 0 }, forma = `uniform float ar; vec3 forma(vec3 p) { ${CACHOS.map((c, i) => `vec3 c${i} = vec3(${c.map(x => x.toFixed(2)).join(', ')}), d${i} = p - c${i}; p += d${i} * .11 * ar * smoothstep(1.75, .9, length(d${i}));`).join(' ')} return p; }`;
  const o = { cor: '#ffffff', relevo: .04, grao: 1.6, contorno: .55, borda: '#ffc7b0', lustro: .55, uniforms: { ar }, forma } as const;
  for (const { g, m } of malhasDoOrgao('alveolos', A)) { const pele = v.tecido({ ...o, mapa: m.map, mapaRelevo: m.normalMap }); v.malha(g, pele); v.malha(g, pele, { em: [5.2, 4.2, -9.5], gira: [.3, 2.4, .5], escala: 1.25 }); v.malha(g, pele, { em: [-7.5, -4, -11], gira: [-.4, .8, -.7], escala: 1.4 }); }
  return ar;
}

/** Cérebro, cerebelo e tronco de um modelo só, com o rosto virado para o texto, para o tronco ficar livre do outro lado. O bulbo é o trecho do tronco logo acima da medula, e é ele que acende. */
const C = 12; export const noCerebro = (x: number, y: number, z: number) => v3(-x, y, -z).multiplyScalar(C);
export function cerebro(v: Vivo) {
  const alarme = { value: 0 }, falta = { value: 0 };
  for (const { g, m } of malhasDoOrgao('cerebro', C)) { const tronco = /STEM/.test(m.name); g.rotateY(Math.PI); v.malha(g, { cor: tronco ? '#ffe2d2' : '#f2b9b2', relevo: .05, grao: 1.3, contorno: .55, borda: '#ffd0c0', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, uniforms: { alarme, falta }, cabeca: 'uniform float alarme, falta;',
    pinta: `cor = mix(cor, vec3(dot(cor, vec3(.33))) * vec3(.5, .62, .85), falta * .8);${tronco ? ` float b = smoothstep(${(-.245 * C).toFixed(2)}, ${(-.215 * C).toFixed(2)}, vP.y) * smoothstep(${(-.14 * C).toFixed(2)}, ${(-.17 * C).toFixed(2)}, vP.y); cor = mix(cor, vec3(1., .5, .12), b * (.3 + .6 * alarme)); aceso += b * alarme * (1.1 + .5 * sin(tempo * 7.));` : ''}` }); }
  return { alarme, falta };
}
