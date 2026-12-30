import * as THREE from 'three';
import type { OpcoesDoTecido } from './tecido';
import { arredondar, unis, v3, type Vivo } from './vivo';
import { sorteio } from './ruido';

/** Esfera de malha fina e sem polos, para deformar sem vinco. */
export const bola = (r = 1, det = 24) => arredondar(new THREE.IcosahedronGeometry(r, det));

/** Tubo ao longo de uma linha já amostrada, com raio por ponto. Devolve posição e normal, para servir de forma A ou B. */
export function tuboCru(linha: readonly THREE.Vector3[], raio: (u: number) => number, lados: number) {
  const n = linha.length, P = new Float32Array(n * (lados + 1) * 3), N = new Float32Array(P.length), t = v3(), a = v3(0, 1, 0), b = v3(), nn = v3();
  for (let i = 0; i < n; i++) {
    t.copy(linha[Math.min(n - 1, i + 1)]).sub(linha[Math.max(0, i - 1)]).normalize();
    // Transporte paralelo: o anel não gira de repente quando a linha dobra.
    a.addScaledVector(t, -a.dot(t)); if (a.lengthSq() < 1e-6) a.set(t.y, t.z, t.x).cross(t); a.normalize(); b.crossVectors(t, a);
    const r = raio(i / (n - 1));
    for (let k = 0; k <= lados; k++) { const w = k / lados * Math.PI * 2; nn.copy(a).multiplyScalar(Math.cos(w)).addScaledVector(b, Math.sin(w)); const j = (i * (lados + 1) + k) * 3; P.set([linha[i].x + nn.x * r, linha[i].y + nn.y * r, linha[i].z + nn.z * r], j); N.set([nn.x, nn.y, nn.z], j); }
  }
  return { P, N };
}
export function indices(n: number, lados: number) { const x: number[] = []; for (let i = 0; i < n - 1; i++) for (let k = 0; k < lados; k++) { const a = i * (lados + 1) + k, b = a + lados + 1; x.push(a, a + 1, b, b, a + 1, b + 1); } return x; }

/** Dobra de verdade: cada braço segue um arco, e a grossura acompanha. Só deslocar os pontos afinava a ponta como um espinho. */
const DOBRA = /* glsl */`uniform float dobra, braco; vec3 forma(vec3 p) { float k = dobra * clamp(vira, 0., 1.); if (abs(k) < .01) return p; float a = k * abs(p.y) / braco, s = sign(p.y); return vec3(braco / k * (1. - cos(a)) + p.x * cos(a), s * (braco / k * sin(a) - p.x * sin(a)), p.z); }`;

/**
 * Uma cromátide que é um fio de verdade: solto pelo núcleo em `vira` 0 e
 * enrolado sobre si mesmo em `vira` 1. A condensação da prófase deixa de ser
 * troca de figura e passa a ser o mesmo fio se enrolando.
 */
export function cromatide(v: Vivo, o: { cor: string; mancha?: string; tamanho: number; semente: number; raioDoNucleo: number; troca?: string; grossura?: number }) {
  const s = sorteio(o.semente), n = 420, solto: THREE.Vector3[] = [], nos: THREE.Vector3[] = [], R = o.raioDoNucleo;
  let onde = v3(s() - .5, s() - .5, s() - .5).setLength(R * .8), rumo = v3(s() - .5, s() - .5, s() - .5).normalize();
  // Passeio ao acaso dentro do núcleo: o fio faz curvas, e não cordas de um lado ao outro.
  for (let i = 0; i < 30; i++) { rumo.add(v3(s() - .5, s() - .5, s() - .5).multiplyScalar(1.7)).addScaledVector(onde, -.55 * Math.pow(onde.length() / R, 4)).normalize(); onde = onde.clone().addScaledVector(rumo, R * .36); if (onde.length() > R) onde.setLength(R); nos.push(onde.clone()); }
  const curva = new THREE.CatmullRomCurve3(nos), enrolado: THREE.Vector3[] = [], voltas = Math.round(9 + o.tamanho * 9), grosso = o.grossura ?? .115;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), y = (u * 2 - 1) * o.tamanho, cintura = 1 - .5 * Math.exp(-Math.pow(y / (o.tamanho * .13), 2)), ponta = Math.sqrt(Math.max(.05, 1 - Math.pow(Math.abs(u * 2 - 1), 9))), a = u * voltas * 6.283 + o.semente;
    solto.push(curva.getPoint(u)); enrolado.push(v3(Math.cos(a) * grosso * cintura * ponta, y, Math.sin(a) * grosso * cintura * ponta));
  }
  const lados = 8, A = tuboCru(solto, () => .032, lados), B = tuboCru(enrolado, u => .088 * (1 - .3 * Math.exp(-Math.pow((u - .5) * 14, 2))), lados), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(A.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(A.N, 3)); g.setAttribute('posB', new THREE.BufferAttribute(B.P, 3)); g.setAttribute('norB', new THREE.BufferAttribute(B.N, 3));
  const uv = new Float32Array(n * (lados + 1) * 2); for (let i = 0; i < n; i++) for (let k = 0; k <= lados; k++) uv.set([i / (n - 1), k / lados], (i * (lados + 1) + k) * 2); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(indices(n, lados));
  const m = v.malha(g, { cor: o.cor, mancha: o.mancha, manchas: .5, relevo: .5, grao: 1.6, pele: [.2, .55, .35, 0], contorno: .5, lustro: .3, morfa: true, forma: DOBRA, mole: 1e-5,
    uniforms: { dobra: { value: 0 }, braco: { value: o.tamanho }, outra: { value: new THREE.Color(o.troca ?? o.cor) }, trocou: { value: 0 } },
    // A ponta trocada no crossing-over muda de cor porque agora veio do outro homólogo.
    cabeca: 'uniform vec3 outra; uniform float trocou;', pinta: 'cor = mix(cor, outra, trocou * smoothstep(.785, .8, vUv.x)); aceso += .03;' });
  m.frustumCulled = false;
  return { malha: m, u: unis(m) as Record<'vira' | 'dobra' | 'trocou' | 'luz' | 'some', THREE.IUniform<number>> };
}
export type Cromatide = ReturnType<typeof cromatide>;

/** O corpo da célula. `corte` 0 inteira, 1 dividida em duas; `estica` alonga antes. */
export const CORPO = /* glsl */`uniform float corte, estica, raio;
  vec3 forma(vec3 p) { float x = p.x / raio, k = 1. + .28 * estica + .34 * corte; float w = 1. - corte * exp(-pow(x * k / .42, 2.)) * .985; float gordo = 1. - .09 * estica - .05 * corte; return vec3(p.x * k, p.y * w * gordo, p.z * w * gordo); }`;
export function corpoCelular(v: Vivo, r: number, o: Partial<OpcoesDoTecido> & { cor: string }) {
  const uniforms = { corte: { value: 0 }, estica: { value: 0 }, raio: { value: r } };
  return Object.assign(v.casca(bola(r, 34), { opaco: .035, relevo: .16, grao: .5, pele: [.5, .5, .1, 0], mole: r * .2, onda: .1, contorno: 1.25, lustro: .55, afina: 3, ...o, uniforms, forma: CORPO }), { corte: uniforms.corte, estica: uniforms.estica });
}

/** Mitocôndria: cápsula com cristas acesas por dentro. */
export function mitocondrias(v: Vivo, n: number, onde: (i: number) => THREE.Vector3, tam = 1, cor = '#d97a4e') {
  const g = new THREE.CapsuleGeometry(.17, .5, 8, 20); return v.muitas(g, { cor, mancha: '#8f3d2c', manchas: .5, relevo: .3, grao: 1.3, pele: [.4, .4, .2, 0], contorno: .8, borda: '#ffc79a', lustro: .35,
    pinta: 'float c = smoothstep(.35, .5, abs(fract(vP.y * 6.5 + .35 * sin(vP.x * 14.)) - .5)); cor = mix(cor, cor * .62, c * .5); aceso += .06 * (1. - c);' }, n, (i, o) => { o.position.copy(onde(i)); o.rotation.set(v.entre(0, 6), v.entre(0, 6), v.entre(0, 6)); o.scale.set(tam * v.entre(.8, 1.2), tam * v.entre(.7, 1.5), tam); });
}
/** Vesículas e grãos do citoplasma. */
export function vesiculas(v: Vivo, n: number, onde: (i: number) => THREE.Vector3, cores: readonly string[], tam = .12) {
  return v.muitas(bola(1, 5), { cor: '#ffffff', relevo: .12, grao: .9, contorno: .8, lustro: .6, luz: .08 }, n, (i, o, c) => { o.position.copy(onde(i)); o.scale.setScalar(tam * v.entre(.5, 1.5)); c.set(cores[i % cores.length]); });
}
/** Células vizinhas, desfocadas ao fundo: a célula do capítulo mora num tecido. */
export function vizinhas(v: Vivo, n: number, o: { cor: string; miolo: string; perto: number; longe: number; raio: number }) {
  const c: THREE.Object3D[] = [];
  for (let i = 0; i < n; i++) { const p = v.naEsfera(v.entre(o.perto, o.longe)); if (p.z > o.perto * .25) p.z *= -1; p.y *= .7; const r = o.raio * v.entre(.75, 1.25), g = v.casca(bola(r, 12), { cor: o.cor, opaco: .1, relevo: .25, grao: .5, contorno: .75, mole: r * .3, onda: .12, denso: true }, { em: [p.x, p.y, p.z] }); v.malha(bola(r * .38, 8), { cor: o.miolo, relevo: .6, grao: .8, contorno: .7 }, { pai: g, em: [r * .1, 0, 0] }); c.push(g); }
  return (t: number) => c.forEach((g, i) => { g.position.y += Math.sin(t * .2 + i) * .0009; g.rotation.y = t * .02 * (i % 2 ? 1 : -1); });
}
