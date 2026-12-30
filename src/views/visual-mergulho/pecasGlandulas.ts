import * as THREE from 'three';
import { bola } from './pecasCelula';
import { nuvem, passeio, soltos } from './pecasMembrana';
import { discoBiconcavo, espalhar, HEMACIA, apontar } from './pecasSangue';
import { malhasDoOrgao } from './orgaos';
import { suave, trecho, unis, v3, type Peca, type Vivo } from './vivo';

/** Fica só com os triângulos cujo primeiro vértice passa na conta: separa uma glândula da outra. */
export function separar(g: THREE.BufferGeometry, fica: (p: THREE.Vector3) => boolean) {
  const r = g.clone(), i = g.index!, p = g.attributes.position as THREE.BufferAttribute, n: number[] = [], a = v3(); for (let k = 0; k < i.count; k += 3) if (fica(a.fromBufferAttribute(p, i.getX(k)))) n.push(i.getX(k), i.getX(k + 1), i.getX(k + 2)); r.setIndex(n); return r;
}
export const sumir = (g: THREE.Object3D, k: number) => g.traverse(x => { if ((x as THREE.Mesh).isMesh) { unis(x).some.value = k * 1.05; x.visible = k < .999; } });

/** Hipotálamo, haste e hipófise vistos de lado, com a testa à direita. A origem fica no meio da haste. */
export function comando(v: Vivo, D: number, p: Peca = {}) {
  const g0 = v.grupoVazio(p), cerebro = v.grupoVazio({ pai: g0 }), acende = { value: 0 }, acendeH = { value: 0 }, uniforms = { acende, acendeH }, H = { yh: (-.057 + .04) * D, meio: (.093 - .082) * D };
  for (const { g, m } of malhasDoOrgao('hipofise', D)) {
    g.rotateY(Math.PI / 2); g.translate(-.082 * D, .04 * D, 0); const n = m.name;
    if (n === 'material_3') v.casca(g, { cor: '#e6a89c', mancha: '#b8707c', manchas: .4, opaco: .05, contorno: .75, borda: '#ffd6cc', lustro: .3, relevo: .1, grao: .8, afina: 2.6, denso: false }, { pai: cerebro });
    else if (n === 'mat0_13' || n === 'mat0_14') v.malha(g, { cor: '#ffffff', relevo: .08, grao: 1.4, contorno: .7, borda: '#fff0dc', lustro: .55, uniforms, cabeca: 'uniform float acende, acendeH;',
      pinta: `float baixo = smoothstep(${(H.yh + .004 * D).toFixed(2)}, ${(H.yh - .004 * D).toFixed(2)}, vP.y), frente = smoothstep(-.12, .12, vP.x - ${(H.meio - .003 * D).toFixed(2)}); vec3 hipo = vec3(.9, .5, .16), adeno = vec3(.82, .2, .2), neuro = vec3(.2, .42, .9); float haste = smoothstep(${(.006 * D).toFixed(2)}, ${(-.008 * D).toFixed(2)}, vP.y) * (1. - baixo); cor *= mix(mix(hipo, neuro, haste * .75), mix(neuro, adeno, frente), baixo); aceso += mix(acendeH, acende, baixo) * .1;` }, { pai: g0 });
    else { const via = n === 'mat0_30' || n === 'mat0_31', mama = n === 'mat0_26' || n === 'mat0_27'; v.malha(g, { cor: via ? '#e8c860' : mama ? '#d89a8a' : '#a86a70', mancha: via ? '#c89a3a' : '#7a4452', manchas: .4, relevo: .1, grao: 1.2, contorno: .5, borda: '#ffd8c8', lustro: .35 }, { pai: via || mama ? g0 : cerebro }); }
  }
  return Object.assign(g0, { cerebro, acende, acendeH });
}

/** Tireoide sobre a traqueia, de frente. `cresce` incha a glândula: é o bócio. */
export function tireoide(v: Vivo, D: number, p: Peca = {}) {
  const g0 = v.grupoVazio(p), cresce = { value: 0 }, acende = { value: 0 }, COR: Record<string, string> = { 'Material.005': '#e6cdb0', 'Material.003': '#c9dfe4', 'Material.002': '#ece0c4', 'Material.004': '#b4d2dc', material_0: '#c98a80' };
  let pele!: THREE.BufferGeometry;
  for (const { g, m } of malhasDoOrgao('tireoide', D)) {
    g.rotateY(Math.PI / 2);
    if (m.name === 'Material') { pele = g; const c = g.boundingBox ?? (g.computeBoundingBox(), g.boundingBox!), q = c.getCenter(v3()); v.malha(g, { cor: '#c8392f', mancha: '#8a1c22', manchas: .6, relevo: .22, grao: 1.5, contorno: .7, borda: '#ffb49c', lustro: .6, uniforms: { cresce, acende }, cabeca: 'uniform float acende;', forma: `uniform float cresce; vec3 forma(vec3 p) { vec3 d = p - vec3(${q.x.toFixed(2)}, ${q.y.toFixed(2)}, ${(q.z - .02 * D).toFixed(2)}); return p + d * vec3(.42, .22, .8) * cresce + normalize(d) * cresce * .35 * (.7 + .3 * sin(p.x * 3.1) * sin(p.y * 2.7)); }`, pinta: 'aceso += acende * (.12 + .5 * pow(.5 + .5 * sin(vP.y * 2.2 - tempo * 2.4), 6.));' }, { pai: g0 }); }
    else v.malha(g, { cor: COR[m.name] ?? '#d8c8b0', relevo: .06, grao: 1.6, contorno: .55, borda: '#ffffff', lustro: .5, opaco: m.name === 'material_0' ? .45 : 1, denso: true, lado: THREE.DoubleSide }, { pai: g0 });
  }
  return Object.assign(g0, { cresce, acende, pele });
}

/** Pâncreas de frente, com o ducto à mostra, a vesícula, o duodeno e o baço em volta. */
export function pancreas(v: Vivo, D: number, p: Peca = {}) {
  const g0 = v.grupoVazio(p); for (const { g, m } of malhasDoOrgao('pancreas', D)) { g.rotateY(Math.PI); v.malha(g, { cor: '#f6e8dc', relevo: .08, grao: 1.6, contorno: .5, borda: '#ffd8c0', lustro: .5, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide }, { pai: g0 }); } return g0;
}

/** Vaso de vidro com hemácias correndo por uma linha de pontos. Devolve a curva, para os hormônios irem junto. */
export function veia(v: Vivo, pontos: THREE.Vector3[], r: number, o: { cor?: string; n?: number; anda?: number } = {}, p: Peca = {}) {
  const curva = new THREE.CatmullRomCurve3(pontos), g0 = v.grupoVazio(p), n = o.n ?? 46, L = curva.getLength();
  v.casca(new THREE.TubeGeometry(curva, 120, r, 36, false), { cor: o.cor ?? '#d8503f', mancha: '#8f2028', manchas: .4, relevo: .12, grao: .9, opaco: .16, contorno: 1, borda: '#ffb8a4', lustro: .6, afina: 2.2 }, { pai: g0 });
  const s = soltos(v, n, { ...HEMACIA, raio: 1, forma2: discoBiconcavo(r * .3), mole: 0, luz: .16 }, { pai: g0 }), d = Array.from({ length: n }, () => ({ u: v.sorte(), j: v.naEsfera(r * .62), g: v.naEsfera(), a: v.entre(0, 6) })), q = v3();
  const anda = (o.anda ?? 1.5) / L; return Object.assign(g0, { curva, anda, mover: (t: number) => s.mover((i, x) => { const y = d[i]; curva.getPoint((y.u + t * anda) % 1, q); x.position.copy(q).add(y.j); x.quaternion.setFromAxisAngle(y.g, y.a + t * .8); }) });
}

/** Célula-alvo ou secretora, com núcleo e encaixes na membrana. */
export function celula(v: Vivo, r: number, cor: string, p: Peca, encaixes = 0, corEncaixe = '#ffd23e') {
  const g0 = v.grupoVazio(p), brilho = { value: 0 }; v.casca(bola(r, 20), { cor, mancha: cor, manchas: .3, relevo: .1, grao: .8, opaco: .22, contorno: 1, borda: '#fff2e8', lustro: .6, mole: .06, onda: .3, uniforms: { brilho }, cabeca: 'uniform float brilho;', pinta: 'aceso += brilho * .5;' }, { pai: g0 });
  v.malha(bola(r * .4, 16), { cor: '#8f6ad0', mancha: '#5b3fa0', manchas: .6, relevo: .2, grao: 1.2, contorno: .9, borda: '#e2d0ff', lustro: .5, uniforms: { brilho }, cabeca: 'uniform float brilho;', pinta: 'aceso += brilho * .6;' }, { pai: g0 });
  const D = espalhar(Math.max(1, encaixes)), taca = new THREE.LatheGeometry([[.02, -.28], [.09, -.26], [.1, -.02], [.2, .1], [.25, .26], [.18, .27], [.13, .14], [.02, .1]].map(([x, y]) => new THREE.Vector2(x, y)), 18);
  if (encaixes) v.muitas(taca, { cor: corEncaixe, relevo: .08, grao: 2, contorno: .9, borda: '#fff6d8', lustro: .6, luz: .15 }, encaixes, (i, o) => { o.position.copy(D[i]).multiplyScalar(r * 1.01); apontar(o, D[i]); }, { pai: g0 });
  return Object.assign(g0, { brilho, D, r, boca: (i: number, folga = .22) => v3().copy(D[i % D.length]).multiplyScalar(r + folga).add(g0.position) });
}

/** Moléculas que saem de um ponto, seguem a curva do vaso e largam o vaso na outra ponta. */
export function viagem(v: Vivo, g: THREE.BufferGeometry, cor: string, n: number, o: { de: () => THREE.Vector3; curva: THREE.Curve<THREE.Vector3>; entra: number; sai: number; para: (i: number) => THREE.Vector3; r: number; ritmo?: number }) {
  const m = nuvem(v, g, cor, n, .55), d = Array.from({ length: n }, () => ({ u: v.sorte(), de: o.de(), j: v.naEsfera(o.r), w: v.entre(.8, 1.2) })), a = v3(), b = v3();
  return (t: number, forca: number, chega?: (i: number) => void) => m(t, (i, p) => {
    const x = d[i], u = (x.u + t * (o.ritmo ?? .07) * x.w) % 1; o.curva.getPoint(o.entra, a).add(x.j);
    if (u < .22) p.copy(x.de).lerp(a, suave(u / .22)); else { o.curva.getPoint(o.entra + (o.sai - o.entra) * Math.min(1, (u - .22) / .5), p).add(x.j); if (u > .72) { b.copy(o.para(i)); p.lerp(b, trecho(u, .72, .88)); if (u > .86) chega?.(i); } }
    p.add(passeio(i, t, u > .88 ? .01 : .07)); return i / n < forca ? suave(u * 14) * suave((1 - u) * 16) : 0;
  });
}
