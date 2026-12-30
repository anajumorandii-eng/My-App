import * as THREE from 'three';
import { v3, type Vivo } from './vivo';
import type { OpcoesDoTecido } from './tecido';
import { bolinhas } from './pecasMembrana';
import { indices, tuboCru } from './pecasCelula';
import { malhasDoOrgao, type NomeDoOrgao } from './orgaos';

const { sin, cos, pow, floor } = Math;
export type Pe = readonly [x: number, z: number, tamanho?: number, giro?: number];

/**
 * Muitas cópias de uma planta com o pé em `y`, cada malha num desenho só: uma
 * mata de doze árvores soltas pesaria doze vezes no iPad. `raiz` é a parte da
 * altura que fica enterrada, porque os modelos trazem as raízes expostas.
 */
export function bosque(v: Vivo, nome: NomeDoOrgao, D: number, pes: readonly Pe[], y: number, o: Partial<OpcoesDoTecido> = {}, raiz = 0, tinta?: (i: number) => string) {
  const M = malhasDoOrgao(nome, D), b = new THREE.Box3(); for (const { g } of M) { g.computeBoundingBox(); b.union(g.boundingBox!); }
  const alto = b.max.y - b.min.y, q = new THREE.Object3D(), g0 = v.grupoVazio();
  const I = M.map(({ g, m }) => { g.translate(0, -b.min.y - raiz * alto, 0); const folha = m.map && (m.transparent || m.alphaTest > 0);
    return v.muitas(g, { cor: '#' + m.color.getHexString(), relevo: .05, grao: 2, contorno: .18, borda: '#fff4d8', lustro: .12, luz: .04, pintado: Boolean(g.attributes.color), mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, ...o, ...(folha ? { opaco: .99, denso: true, pinta: `float recorte = texture2D(mapa, vUv).a; if (recorte < .35) discard; alfa = 1.; ${o.pinta ?? ''}` } : {}) }, pes.length, (i, _, c) => { if (tinta) c.set(tinta(i)); }, { pai: g0 }); });
  const passo = (t: number, cresce: number | ((i: number) => number) = 1) => { pes.forEach(([x, z, k = 1, giro = 0], i) => {
    const u = typeof cresce === 'number' ? cresce : cresce(i), e = Math.max(.0001, k * u); q.position.set(x, y, z); q.rotation.set(sin(t * .7 + i * 1.9) * .012, giro, sin(t * .55 + i * 2.7) * .016); q.scale.setScalar(e); q.updateMatrix(); for (const m of I) m.setMatrixAt(i, q.matrix);
  }); for (const m of I) m.instanceMatrix.needsUpdate = true; };
  passo(0); return { passo, alto: alto * (1 - raiz), g: g0, malhas: I };
}

/** Pés espalhados num retângulo do chão, sem cair uns sobre os outros. */
export function espalha(v: Vivo, n: number, x: readonly [number, number], z: readonly [number, number], longe: number, k: readonly [number, number] = [.8, 1.2]): Pe[] {
  const r: Pe[] = []; for (let i = 0; i < n * 40 && r.length < n; i++) { const a = v.entre(...x), b = v.entre(...z); if (r.every(p => Math.hypot(p[0] - a, p[1] - b) > longe)) r.push([a, b, v.entre(...k), v.entre(0, 6.28)]); } return r;
}

/** Tufos de capim: secos como no modelo, ou tingidos de verde. */
export const capinzal = (v: Vivo, pes: readonly Pe[], y: number, D = 1.5, cores: readonly string[] = ['#ffffff']) => bosque(v, 'capim-seco', D, pes, y, { contorno: .05, relevo: 0, lustro: .02 }, .06, i => cores[i % cores.length]);

/** Bolinhas que correm de um lugar a outro: açúcar, gás, nutriente. `rota(i, u)` diz onde a i-ésima está. */
export function corrente(v: Vivo, g: THREE.BufferGeometry, o: OpcoesDoTecido, n: number, tam: number, rota: (i: number, u: number) => THREE.Vector3, ritmo = .12) {
  const q = new THREE.Object3D(), m = v.muitas(g, o, n, () => {}), fase = Array.from({ length: n }, (_, i) => (i + v.sorte() * .7) / n);
  return (t: number, forca = 1) => { for (let i = 0; i < n; i++) { const u = (fase[i] + t * ritmo) % 1; q.position.copy(rota(i, u)); q.rotation.set(t * .6 + i, t * .4 + i * 2, 0); q.scale.setScalar(Math.max(.0001, tam * forca * Math.min(1, u * 8, (1 - u) * 8))); q.updateMatrix(); m.setMatrixAt(i, q.matrix); } m.instanceMatrix.needsUpdate = true; };
}
/** Ponto num círculo do chão, para montes e rodas. */
export const roda = (cx: number, cz: number, r: number, a: number, y: number) => v3(cx + cos(a) * r, y, cz + sin(a) * r);

/** Barranco aberto para se ver o que há embaixo do chão: `camadas` pinta `cor` conforme `fundo`, a distância até a superfície. */
export function corte(v: Vivo, y: number, zf: number, camadas: string, topo: { cor: string; mancha: string }, o: Partial<OpcoesDoTecido> = {}) {
  const t = new THREE.PlaneGeometry(60, 40, 60, 40); t.rotateX(-Math.PI / 2); v.malha(t, { ...topo, manchas: .8, relevo: .7, grao: .9, contorno: .05, lustro: .05 }, { em: [4, y, zf - 20] });
  const f = new THREE.PlaneGeometry(60, 9, 220, 60); return v.malha(f, { cor: '#ffffff', relevo: .85, grao: 1.1, contorno: .1, lustro: .08, ...o, forma: 'vec3 forma(vec3 p) { return vec3(p.xy, p.z + .16 * sin(p.x * 1.7 + p.y * 2.) * sin(p.y * 1.3 + p.x * .4) * smoothstep(4.5, 4., p.y)); }', pinta: `float fundo = 4.5 - vP.y + .16 * sin(vP.x * .8) + .5 * (texture(ruido, vP * .16).r - .5); ${camadas}` }, { em: [4, y - 4.5, zf] });
}
/** Plano virado para a câmera, ainda preso ao lugar dele: é onde a fumaça e o fogo são desenhados. */
const DE_FRENTE = 'vec3 mundo(vec3 w, vec3 c) { vec3 o = w - c; return c + vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * o.x + vec3(0., 1., 0.) * o.y + vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) * o.z; }';
/** Fumaça: novelos que saem da boca, incham, vão com o vento e se desmancham. Esfera translúcida parecia bolha de sabão. */
export function novelo(v: Vivo, bocas: readonly (readonly [number, number, number])[], porBoca: number, cor: string, { sobe = 3.4, incha = .75, vento = .8, denso = .3, ritmo = .09 } = {}) {
  const n = bocas.length * porBoca, q = new THREE.Object3D(), vai = { value: 1 }, idade = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2), g = new THREE.PlaneGeometry(2, 2); idade.setUsage(THREE.DynamicDrawUsage); g.setAttribute('idade', idade);
  const m = v.muitas(g, { cor, relevo: 0, contorno: 0, lustro: 0, luz: .1, opaco: .5, lado: THREE.DoubleSide, mundo: DE_FRENTE, uniforms: { vai }, cabeca: 'uniform float vai; varying vec2 vIdade;', forma: 'attribute vec2 idade; vec3 forma(vec3 p) { vIdade = idade; return p; }',
    pinta: `vec2 k = vUv * 2. - 1.; float d = length(k); vec3 s = vec3(k * .16, vIdade.y * 3.1 + vIdade.x * .5); float n1 = texture(ruido, s).r, n2 = texture(ruido, s * 2.6 + .3).r; float corpo = smoothstep(1., .15, d + (n1 - .55) * 1.5 + (n2 - .5) * .6); alfa = vai * ${denso.toFixed(3)} * corpo * smoothstep(0., .1, vIdade.x) * smoothstep(1., .45, vIdade.x); if (alfa < .004) discard; cor *= .55 + .9 * n1 + .35 * k.y;` }, n, () => {}); m.renderOrder = 6;
  const s = Array.from({ length: n }, (_, i) => ({ u: (Math.floor(i / bocas.length) + v.sorte() * .5) / porBoca, a: v.entre(0, 6.28), r: v.sorte() }));
  return { vai, passo(t: number) { for (let i = 0; i < n; i++) { const b = bocas[i % bocas.length], { u: u0, a, r } = s[i], u = (u0 + t * ritmo) % 1; q.position.set(b[0] + vento * u * u + cos(a) * u * incha * .5, b[1] + sobe * u, b[2] + sin(a) * u * incha * .5); q.scale.setScalar(.16 + incha * Math.sqrt(u) * (.8 + r * .6)); q.updateMatrix(); m.setMatrixAt(i, q.matrix); idade.setXY(i, u, r); } m.instanceMatrix.needsUpdate = idade.needsUpdate = true; } };
}
/** Fogo: cada labareda é um plano com o ruído correndo para cima, claro no pé e vermelho na ponta. */
export function labaredas(v: Vivo, pes: readonly (readonly [x: number, y: number, z: number, alto: number])[]) {
  const vai = { value: 1 }, g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); const m = v.muitas(g, { cor: '#ffffff', relevo: 0, contorno: 0, lustro: 0, opaco: .5, soma: true, lado: THREE.DoubleSide, mundo: DE_FRENTE, uniforms: { vai }, cabeca: 'uniform float vai;',
    pinta: 'float y = vUv.y, x = vUv.x * 2. - 1.; vec3 b = vec3(vCor.r * 5., 0., vCor.g * 4.); float n1 = texture(ruido, b + vec3(x * .16, y * .2 - tempo * .3, tempo * .03)).r, n2 = texture(ruido, b * 1.7 + vec3(x * .42, y * .42 - tempo * .62, tempo * .05)).r, n3 = texture(ruido, b * 2.3 + vec3(x * 1.1, y * .9 - tempo, 0.)).r; float corpo = 1.02 - abs(x + (n1 - .5) * .9 * y) * 1.25 - y * 1.05 + ((n1 - .5) * 1.5 + (n2 - .5) * 1.5 + (n3 - .5) * .7) * (.35 + y); float calor = smoothstep(.12, .85, corpo) * smoothstep(1., .75, abs(x)) * smoothstep(1., .8, y) * smoothstep(0., .1, y); cor = mix(vec3(.7, .05, .0), vec3(1., .3, .03), smoothstep(.05, .45, calor)); cor = mix(cor, vec3(1., .72, .25), smoothstep(.5, 1., calor)); aceso = .35; alfa = calor * vai * .85;' }, pes.length, (i, o, c) => { const [x, y, z, h] = pes[i]; o.position.set(x, y, z); o.scale.set(h * .95, h * 1.35, 1); c.setRGB(v.sorte(), v.sorte(), 1); }); m.renderOrder = 7; return { vai };
}

const cor3 = (h: string) => { const c = new THREE.Color(h); return `vec3(${[c.r, c.g, c.b].map(x => x.toFixed(3)).join(', ')})`; };
/** Molécula com um átomo no meio e os outros em volta; a cor troca onde acaba o do meio. */
export function molecula(meio: string, r: number, fora: string, rf: number, ligados: readonly (readonly [number, number, number])[]): { g: THREE.BufferGeometry; o: OpcoesDoTecido } {
  return { g: bolinhas([[0, 0, 0, r], ...ligados.map(([x, y, z]) => [x, y, z, rf] as const)]), o: { cor: meio, relevo: .05, contorno: .8, borda: '#ffffff', lustro: .7, luz: .22, pinta: `cor = mix(cor, ${cor3(fora)}, step(${(r * 1.03).toFixed(4)}, length(vP)));` } };
}
export const AZUL_N = '#3f6bff', VERMELHO_O = '#ff4a34';
export const N2 = { g: bolinhas([[-.075, 0, 0, .11], [.075, 0, 0, .11]]), o: { cor: AZUL_N, relevo: .05, contorno: .9, borda: '#c6d6ff', lustro: .8, luz: .25 } as OpcoesDoTecido };
export const NH4 = molecula(AZUL_N, .115, '#ffffff', .07, [[.085, .085, .085], [-.085, -.085, .085], [-.085, .085, -.085], [.085, -.085, -.085]]);
export const NO2 = molecula(AZUL_N, .105, VERMELHO_O, .1, [[.13, .06, 0], [-.13, .06, 0]]);
export const NO3 = molecula(AZUL_N, .1, VERMELHO_O, .1, [[0, .15, 0], [.13, -.075, 0], [-.13, -.075, 0]]);
export const O2 = { g: bolinhas([[-.07, 0, 0, .1], [.07, 0, 0, .1]]), o: { cor: VERMELHO_O, relevo: .05, contorno: .9, borda: '#ffd0c4', lustro: .8, luz: .22 } as OpcoesDoTecido };

/** Bactérias em bastonete espalhadas; `onde` devolve lugar, giro e tamanho. */
export function bastonetes(v: Vivo, n: number, cor: string, mancha: string, onde: (i: number, o: THREE.Object3D) => void, o: Partial<OpcoesDoTecido> = {}) {
  return v.muitas(new THREE.CapsuleGeometry(.12, .34, 8, 18), { cor, mancha, manchas: .5, relevo: .3, grao: 5, contorno: .9, borda: '#fff4d8', lustro: .5, luz: .1, ...o }, n, onde);
}
/** Superfície da água, com onda miúda e o céu no reflexo. */
export function lamina(v: Vivo, y: number, cor: string, { em = [4, -14] as readonly [number, number], tam = [60, 30] as readonly [number, number], opaco = .55, onda = .05, o = {} as Partial<OpcoesDoTecido> } = {}) {
  const g = new THREE.PlaneGeometry(tam[0], tam[1], 200, 110); g.rotateX(-Math.PI / 2); const m = v.malha(g, { cor, relevo: .12, grao: .5, contorno: .55, afina: 3, lustro: 1.1, opaco, denso: false, lado: THREE.DoubleSide, forma: `vec3 forma(vec3 p) { return p + vec3(0., ${onda.toFixed(3)} * (sin(p.x * 1.7 + tempo * .9) + sin(p.z * 2.3 - tempo * .7 + p.x * .6) + .5 * sin(p.x * 4.1 + p.z * 3.3 + tempo * 1.4)), 0.); }`, ...o }, { em: [em[0], y, em[1]] }); m.renderOrder = 4; return m;
}
/** Raiz ou galho: tubo que afina de `r0` até `r1`. */
export function raiz(v: Vivo, pontos: readonly THREE.Vector3[], r0: number, r1: number, o: OpcoesDoTecido, passos = 60, lados = 12) {
  const { P, N } = tuboCru(new THREE.CatmullRomCurve3([...pontos]).getPoints(passos), u => r0 + (r1 - r0) * u, lados), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(indices(passos + 1, lados)); return v.malha(g, { lado: THREE.DoubleSide, ...o });
}

/** Peixes do modelo real nadando em cardume; o rabo bate na malha. `rota` escreve posição, rumo (`rotation.y`) e tamanho. */
export function cardume(v: Vivo, D: number, n: number, rota: (i: number, t: number, q: THREE.Object3D) => void, o: Partial<OpcoesDoTecido> = {}) {
  const q = new THREE.Object3D(), I = malhasDoOrgao('peixe', D).map(({ g, m }) => v.muitas(g, { cor: '#' + m.color.getHexString(), relevo: .06, grao: 4, contorno: .5, borda: '#e8fbff', lustro: .7, mapa: m.map, mapaRelevo: m.normalMap, lado: THREE.DoubleSide, forma: `vec3 forma(vec3 p) { float k = smoothstep(${(D * .35).toFixed(2)}, ${(-D * .5).toFixed(2)}, p.z); return p + vec3(sin(tempo * 4. + p.z * ${(4 / D).toFixed(2)}) * ${(D * .07).toFixed(3)} * k, 0., 0.); }`, ...o }, n, () => {}));
  return (t: number) => { for (let i = 0; i < n; i++) { q.scale.setScalar(1); q.rotation.set(0, 0, 0); rota(i, t, q); q.updateMatrix(); for (const m of I) m.setMatrixAt(i, q.matrix); } for (const m of I) m.instanceMatrix.needsUpdate = true; };
}
/** Feixes de sol entrando na água; `forca` vai a zero quando a superfície fecha. */
export function feixes(v: Vivo, n: number, y: number, alto: number, cor = '#dff8ff') {
  const forca = { value: 1 }, g = new THREE.PlaneGeometry(1.1, alto, 1, 12); g.translate(0, -alto / 2, 0); const m = v.muitas(g, { cor, relevo: 0, contorno: 0, lustro: 0, luz: .5, opaco: .5, soma: true, lado: THREE.DoubleSide, uniforms: { sol: forca }, cabeca: 'uniform float sol;', pinta: 'float b = sin(vUv.x * 3.14159); alfa = sol * .2 * b * b * smoothstep(0., .75, vUv.y) * (.45 + .55 * sin(tempo * .4 + vM.x * 1.7 + vM.z));' }, n, (i, o) => { o.position.set(v.entre(0, 11), y, v.entre(-5, 1)); o.rotation.set(0, v.entre(-.5, .5), v.entre(-.36, -.2)); o.scale.set(v.entre(.5, 1.6), 1, 1); }); m.renderOrder = 5; return forca;
}
/** Nuvem: novelos parados, claros em cima e cinza embaixo. `cheia` escurece quando vai chover. */
export function nuvem3(v: Vivo, centros: readonly (readonly [x: number, y: number, z: number, raio: number])[], porCentro: number, cor = '#f4f6fa') {
  const cheia = { value: 0 }, lugar: THREE.Vector4[] = centros.flatMap(([x, y, z, r]) => Array.from({ length: porCentro }, () => { const d = v.naEsfera(1); return new THREE.Vector4(x + d.x * r * 1.5, y + Math.abs(d.y) * r * .5 - r * .1, z + d.z * r * .5, r * v.entre(.55, .95)); })), q = new THREE.Object3D();
  const m = v.muitas(new THREE.PlaneGeometry(2, 2), { cor, relevo: 0, contorno: 0, lustro: 0, luz: .1, opaco: .5, lado: THREE.DoubleSide, mundo: DE_FRENTE, uniforms: { cheia }, cabeca: 'uniform float cheia;', pinta: 'vec2 k = vUv * 2. - 1.; float d = length(k); vec3 s = vec3(k * .2, vCor.r * 5. + tempo * .008); float n1 = texture(ruido, s).r, n2 = texture(ruido, s * 2.7).r; float corpo = smoothstep(1., .25, d + (n1 - .5) * 1.1 + (n2 - .5) * .5); alfa = corpo * .5; if (alfa < .004) discard; cor = vec3(1., 1., 1.02) * mix(1., .42, cheia) * (.5 + .45 * smoothstep(-.8, .7, k.y) + .3 * n1); ' }, lugar.length, (_, o, c) => { o.scale.setScalar(.001); c.setRGB(v.sorte(), 1, 1); }); m.renderOrder = 3;
  return { cheia, passo(t: number, cresce = 1) { lugar.forEach((p, i) => { q.position.set(p.x + .15 * sin(t * .1 + i), p.y + .05 * sin(t * .2 + i * 2), p.z); q.scale.setScalar(p.w * Math.max(.001, Math.min(1, cresce * 1.6 - (i % porCentro) / porCentro * .6))); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.instanceMatrix.needsUpdate = true; } };
}
/** Chuva: riscos finos que caem de `alto` até o chão que `piso` devolver. */
export function chuva(v: Vivo, n: number, x: readonly [number, number], z: readonly [number, number], alto: number, piso: (x: number, z: number) => number) {
  const vai = { value: 1 }, g = new THREE.CapsuleGeometry(.007, .26, 2, 5), P = Array.from({ length: n }, () => [v.entre(...x), v.entre(...z), v.sorte()] as const), q = new THREE.Object3D(), m = v.muitas(g, { cor: '#cfe8f6', opaco: .5, relevo: 0, contorno: .6, luz: .25, lustro: 1 }, n, () => {});
  return { vai, passo(t: number, forca = 1) { P.forEach(([a, b, u0], i) => { const u = (u0 + t * .9) % 1, f = piso(a, b); q.position.set(a - .12 * u, alto + (f - alto) * u, b); q.rotation.z = -.03; q.scale.setScalar(i / n < forca ? 1 : .0001); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.instanceMatrix.needsUpdate = true; } };
}
export const GOTA = { g: (() => { const g = new THREE.SphereGeometry(1, 18, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) { const k = 1 - .55 * y * y; p.setXYZ(i, p.getX(i) * k, y * 1.35, p.getZ(i) * k); } } g.computeVertexNormals(); return g; })(), o: { cor: '#2f9fe0', opaco: .75, relevo: 0, contorno: .6, borda: '#ffffff', lustro: 1.5, luz: .15, afina: 2 } as OpcoesDoTecido };
export const PO4 = molecula('#ff9a2e', .12, VERMELHO_O, .085, [[.09, .09, .09], [-.09, -.09, .09], [-.09, .09, -.09], [.09, -.09, -.09]]);
/** Ar sujo parado: camadas de névoa que acabam retas em `teto`, como a tampa da inversão térmica. */
export function bruma(v: Vivo, y0: number, teto: number, cor: string, denso = .5, fundo: readonly number[] = [-14, -9, -5.5, -3, -1]) {
  const vai = { value: 1 }, h = teto - y0, g = new THREE.PlaneGeometry(60, h); g.translate(0, h / 2, 0); const m = v.muitas(g, { cor, relevo: 0, contorno: 0, lustro: 0, luz: .12, opaco: .5, lado: THREE.DoubleSide, uniforms: { vai }, cabeca: 'uniform float vai;', pinta: `float n1 = texture(ruido, vec3(vP.x * .05 + tempo * .004, vP.y * .12, vM.z * .31)).r, n2 = texture(ruido, vec3(vP.x * .17 - tempo * .006, vP.y * .3, vM.z * .53)).r; float k = vUv.y + (n1 - .5) * .12; alfa = vai * ${denso.toFixed(2)} * (.35 + .65 * smoothstep(.1, .9, k)) * smoothstep(1., .93, k) * smoothstep(0., .15, vUv.y) * (.45 + .7 * n1 + .4 * n2); if (alfa < .004) discard; cor *= .75 + .5 * n2; aceso = .3;` }, fundo.length, (i, o) => { o.position.set(4, y0, fundo[i]); }); m.renderOrder = 5; return vai;
}

/** Solo em corte: húmus escuro em cima, subsolo claro embaixo; relva na beira e raízes na face. */
export const HUMO = `float n = texture(ruido, vP * .35).r, m = texture(ruido, vP * 1.3).r; vec3 humo = mix(vec3(.13, .08, .05), vec3(.27, .17, .1), n); vec3 sub = mix(vec3(.45, .27, .15), vec3(.62, .4, .22), n); cor = mix(humo, sub, smoothstep(1.3, 2.7, fundo)); cor *= .7 + .6 * m;`;
/** A luz esverdeada da mata clareia o húmus até virar areia; aqui ele precisa ficar escuro para o branco das hifas aparecer. */
export const TERRA = `${HUMO} cor = pow(cor, vec3(1.35)) * .62;`;
export const relva = (v: Vivo, y: number, zf: number, n = 420) => { const g = new THREE.ConeGeometry(.03, .5, 4); g.translate(0, .25, 0); v.muitas(g, { cor: '#ffffff', relevo: .1, contorno: .3 }, n, (_, o, c) => { o.position.set(v.entre(-5, 14), y - .03, zf - .1 - pow(v.sorte(), 1.6) * 9); o.rotation.set(v.entre(-.4, .4), v.entre(0, 6), v.entre(-.4, .4)); o.scale.setScalar(v.entre(.5, 1.25)); c.set(['#7c9a42', '#5a7a30', '#94a84e'][floor(v.sorte() * 3)]); }); };
export const RAIZ: OpcoesDoTecido = { cor: '#e0c8a0', mancha: '#a8845a', manchas: .5, relevo: .3, grao: 5, contorno: .4, borda: '#fff0d8' };
export const raizes = (v: Vivo, x: number, y: number, zf: number, n: number, fundo: number) => { for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * .3, L = fundo * (.6 + .4 * ((i * .37) % 1)); raiz(v, [v3(x, y, zf + .02), v3(x + d * .5, y - L * .35, zf + .1), v3(x + d + .1 * sin(i * 3), y - L * .7, zf + .06), v3(x + d * 1.5, y - L, zf + .08)], .05, .008, RAIZ, 60, 8); } };
