import * as THREE from 'three';
import { ENCONTRO_COM_A_FOTO, horizonte, PASTA } from './materia';

/**
 * Animais com pelo e passo de verdade para as cenas de Ecologia.
 *
 * O relevo tirado de uma ilustração deformava o bicho assim que a câmera saía
 * da frente. Aqui cada espécie é um modelo com textura, posado quadro a quadro
 * por `scripts/gerar-fauna-narrativas`; o shader lê a pose numa textura e
 * mistura duas vizinhas, então cem coelhos correndo custam uma chamada de
 * desenho. Só é buscada a espécie que o capítulo usa.
 */
export type Bicho = 'onca' | 'raposa' | 'capivara' | 'coelho' | 'garca' | 'sapo' | 'joaninha' | 'pulgao';
export type Jeito = 'anda' | 'para' | 'come' | 'espreita' | 'dorme';
/** Triângulos de perto e de longe, para o orçamento da cena valer antes de o modelo chegar. */
export const PESO: Record<Bicho, readonly [number, number]> = { onca: [6958, 1400], raposa: [5199, 1199], capivara: [5599, 2199], coelho: [2578, 640], garca: [4998, 4998], sapo: [5031, 1365], joaninha: [7360, 1299], pulgao: [2594, 1296] };
/** Passo que combina com o avanço: ciclos por segundo de cada jeito. */
const RITMO: Record<Jeito, number> = { anda: 1, para: .22, come: .5, espreita: .35, dorme: .25 };
const CICLO: Partial<Record<Bicho, number>> = { coelho: 1.9, raposa: 1.5, garca: 1.25, joaninha: 2.2, onca: .95 };

interface Nivel { v: number; t: number; i: number; u: number; p: number; n: number }
interface Cabeca { clipes: Partial<Record<Jeito, [number, number]>>; quadros: number; niveis: Nivel[] }
export interface Corpo { geo: THREE.BufferGeometry; pos: THREE.DataTexture; nor: THREE.DataTexture; linhas: number }
export interface Especie { clipes: Cabeca['clipes']; corpos: Corpo[]; mapa: THREE.Texture | null }

const LARGURA = 1024;
/** Desfaz bytes separados e diferenças entre quadros; ver o gerador. */
export function lerEspecie(dados: ArrayBuffer): Especie {
  const tam = new DataView(dados).getUint32(0, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(dados, 4, tam))) as Cabeca, b = new Uint8Array(dados, 4 + tam);
  const curto = (o: number, n: number, sinal: boolean) => { const s = sinal ? new Int16Array(n) : new Uint16Array(n); for (let i = 0; i < n; i++) s[i] = b[o + i] | (b[o + n + i] << 8); return s; };
  const soma = (a: Int16Array | Uint16Array, passo: number) => { for (let i = 3; i < a.length; i++) a[i] += i < passo ? a[i - 3] : a[i - passo]; return a; };
  const corpos = cab.niveis.map(n => {
    const p = soma(curto(n.p, n.v * 3 * cab.quadros, true), n.v * 3), m = soma(curto(n.n, n.v * 3 * cab.quadros, true), n.v * 3), linhas = Math.ceil(n.v / LARGURA);
    const tp = new Float32Array(LARGURA * linhas * cab.quadros * 4), tn = new Float32Array(tp.length);
    for (let q = 0; q < cab.quadros; q++) for (let i = 0; i < n.v; i++) { const de = (q * n.v + i) * 3, a = (q * linhas * LARGURA + i) * 4; for (let k = 0; k < 3; k++) { tp[a + k] = p[de + k] / 8191 * 1.6; tn[a + k] = m[de + k] / 60; } }
    const textura = (d: Float32Array) => { const h = new Uint16Array(d.length); for (let i = 0; i < d.length; i++) h[i] = THREE.DataUtils.toHalfFloat(d[i]); const t = new THREE.DataTexture(h, LARGURA, linhas * cab.quadros, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; };
    const geo = new THREE.BufferGeometry(), pos = new Float32Array(n.v * 3), nor = new Float32Array(n.v * 3), uv = Float32Array.from(curto(n.u, n.v * 2, false), x => x / 65535);
    for (let i = 0; i < n.v * 3; i++) { pos[i] = p[i] / 8191 * 1.6; nor[i] = m[i] / 60; }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(curto(n.i, n.t * 3, false) as Uint16Array, 1));
    return { geo, pos: textura(tp), nor: textura(tn), linhas };
  });
  return { clipes: cab.clipes, corpos, mapa: null };
}

const prontas = new Map<Bicho, Especie>(), pedidos = new Map<Bicho, Promise<void>>();
const ouvintes = new Set<() => void>();
/** O palco redesenha quando um bicho chega, mesmo pausado. Devolve como parar de ouvir. */
export const aoChegarBicho = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; };
async function buscar(b: Bicho) {
  const im = new Image(); im.src = `${PASTA}fauna/${b}.webp`;
  const [r] = await Promise.all([fetch(`${PASTA}fauna/${b}.bin`), im.decode()]); if (!r.ok || !r.body) throw new Error(`${b}: ${r.status}`);
  const e = lerEspecie(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; e.mapa = t; prontas.set(b, e);
}
/** Sem o modelo, a cena fica sem aquele bicho; o resto continua contando a história. */
function pedir(b: Bicho) {
  if (typeof document === 'undefined' || typeof DecompressionStream === 'undefined') return Promise.resolve();
  let p = pedidos.get(b); if (!p) { p = buscar(b).catch(() => { pedidos.delete(b); }); pedidos.set(b, p); } return p;
}

const LE = `uniform highp sampler2D uPos, uNor; uniform float uTempo, uLinhas; attribute vec4 jeito; varying vec3 vLugar;
  vec4 nvLe(highp sampler2D t, float q) { int i = gl_VertexID; return texelFetch(t, ivec2(i % ${LARGURA}, i / ${LARGURA} + int(q) * int(uLinhas)), 0); }
  void nvPose(out float a, out float b, out float u) { float f = mod(uTempo * jeito.z + jeito.w, 1.) * jeito.y; a = jeito.x + floor(f); b = jeito.x + mod(floor(f) + 1., jeito.y); u = fract(f); }`;
const POSE = 'float nvA, nvB, nvU; nvPose(nvA, nvB, nvU);';
interface Tinta { cor: THREE.MeshStandardMaterial; sombra: THREE.MeshDepthMaterial }
const tintas = new WeakMap<object, Map<string, Tinta>>();
function tinta(b: Bicho, nivel: number, e: Especie, tempo: { value: number }): Tinta {
  const daqui = tintas.get(tempo) ?? tintas.set(tempo, new Map()).get(tempo)!, chave = `${b}${nivel}`, ha = daqui.get(chave); if (ha) return ha;
  const c = e.corpos[nivel], insere = (s: THREE.WebGLProgramParametersWithUniforms, sombra = false) => {
    Object.assign(s.uniforms, { uPos: { value: c.pos }, uNor: { value: c.nor }, uLinhas: { value: c.linhas }, uTempo: tempo });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${LE}`)
      .replace('#include <begin_vertex>', `${sombra ? POSE : ''} vec3 transformed = mix(nvLe(uPos, nvA).xyz, nvLe(uPos, nvB).xyz, nvU); vLugar = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);
    // No material de sombra a normal só existe com relevo deslocado; ali a pose é lida junto da posição.
    if (!sombra) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', `${POSE} vec3 objectNormal = normalize(mix(nvLe(uNor, nvA).xyz, nvLe(uNor, nvB).xyz, nvU) + vec3(0., 1e-4, 0.));`);
  };
  const cor = new THREE.MeshStandardMaterial({ map: e.mapa, roughness: b === 'joaninha' ? .22 : b === 'sapo' ? .62 : b === 'pulgao' ? .42 : .86, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 1.1 }), pelo = b === 'joaninha' || b === 'sapo' || b === 'pulgao' ? 0 : 1;
  cor.onBeforeCompile = s => {
    Object.assign(s.uniforms, horizonte); insere(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLugar; ${ENCONTRO_COM_A_FOTO.uso}`)
      // Pelo contra a luz: a borda do bicho acende, e a barriga escurece perto do chão.
      .replace('#include <opaque_fragment>', `${pelo ? 'outgoingLight += diffuseColor.rgb * pow(1. - abs(dot(normalize(vViewPosition), normal)), 3.) * .55;' : ''}\n#include <opaque_fragment>`)
      .replace('#include <fog_fragment>', ENCONTRO_COM_A_FOTO.longe);
  };
  cor.customProgramCacheKey = () => `nv-fauna-${pelo}`;
  const sombra = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); sombra.onBeforeCompile = s => insere(s, true); sombra.customProgramCacheKey = () => 'nv-fauna-sombra';
  const t = { cor, sombra }; daqui.set(chave, t); return t;
}

export interface Lugar { em: readonly [number, number, number]; /** Comprimento do corpo, em unidades da cena. */ e?: number; /** Para onde olha; 0 é a direita da cena. */ rot?: number; jeito?: Jeito; tom?: string; /** Momento do ato em que aparece. */ nasce?: number; /** Momento em que some. */ some?: number; /** Dá voltas: raio e segundos por volta. */ ronda?: readonly [number, number] }
/** O pelo escaneado veio avermelhado de estúdio; ao sol da cena, capivara e coelho pareciam de barro; o sapo, de piche. */
const PELAGEM: Partial<Record<Bicho, readonly [number, number, number]>> = { capivara: [.74, .88, .8], coelho: [.58, .86, 1.2], sapo: [1.5, 1.8, 1.2] };
const VAZIA = new THREE.BufferGeometry(); VAZIA.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
const NADA = new THREE.MeshBasicMaterial({ visible: false });

/** Bando de uma espécie. `mover` posiciona quem nasce, some ou anda; quem fica parado custa zero por quadro. */
export function bando(b: Bicho, lugares: readonly Lugar[], tempo: { value: number }, semente: () => number): { malha: THREE.InstancedMesh; mover: ((t: number, p: number) => void) | null; triangulos: number } {
  const longe = lugares.length > 10 ? 1 : 0, malha: THREE.InstancedMesh = new THREE.InstancedMesh<THREE.BufferGeometry, THREE.Material>(VAZIA, NADA, lugares.length), o = new THREE.Object3D(), jeitos = new THREE.InstancedBufferAttribute(new Float32Array(lugares.length * 4), 4), fase = lugares.map(() => semente()), cor = new THREE.Color();
  malha.castShadow = true; malha.receiveShadow = true; malha.frustumCulled = false; malha.visible = false;
  const move = lugares.some(l => l.nasce !== undefined || l.some !== undefined || l.ronda);
  const arrumar = (t: number, p: number) => {
    lugares.forEach((l, i) => {
      const s = (l.e ?? .5) * (l.nasce === undefined ? 1 : THREE.MathUtils.smoothstep(p, l.nasce, l.nasce + .05)) * (l.some === undefined ? 1 : 1 - THREE.MathUtils.smoothstep(p, l.some, l.some + .05)); let [x, y, z] = l.em, r = l.rot ?? 0;
      if (l.ronda) { const a = (t / l.ronda[1] + fase[i]) * Math.PI * 2; x += Math.cos(a) * l.ronda[0]; z -= Math.sin(a) * l.ronda[0]; r = a + Math.PI / 2; }
      o.position.set(x, y, z); o.rotation.set(0, r, 0); o.scale.setScalar(Math.max(.0001, s)); o.updateMatrix(); malha.setMatrixAt(i, o.matrix);
    });
    malha.instanceMatrix.needsUpdate = true;
  };
  arrumar(0, 1); lugares.forEach((l, i) => { const [r, g, a] = PELAGEM[b] ?? [1, 1, 1], q = l.tom ? 1 : .9 + fase[i] * .2; cor.set(l.tom ?? '#ffffff'); malha.setColorAt(i, cor.setRGB(cor.r * r * q, cor.g * g * q, cor.b * a * q)); });
  const vestir = () => {
    const e = prontas.get(b); if (!e) return; const n = Math.min(longe, e.corpos.length - 1), t = tinta(b, n, e, tempo);
    lugares.forEach((l, i) => { const quer = l.jeito ?? (l.ronda ? 'anda' : 'para'), j = e.clipes[quer] ? quer : 'para', [de, q] = e.clipes[j] ?? e.clipes.anda ?? [0, 1]; jeitos.setXYZW(i, de, q, (j === 'anda' ? CICLO[b] ?? 1 : RITMO[j]) * (.92 + fase[i] * .16), fase[i]); });
    const g = e.corpos[n].geo.clone(); g.setAttribute('jeito', jeitos); malha.geometry = g; malha.material = t.cor; malha.customDepthMaterial = t.sombra; malha.visible = true;
  };
  if (prontas.has(b)) vestir(); else void pedir(b).then(() => { if (!prontas.has(b)) return; vestir(); for (const f of ouvintes) f(); });
  return { malha, mover: move ? arrumar : null, triangulos: PESO[b][longe] * lugares.length };
}
