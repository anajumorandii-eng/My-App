import * as THREE from 'three';

/**
 * Luz que conta alguma coisa: energia que passa de um bicho a outro, calor que
 * sai, nutriente que volta, a curva de uma população.
 *
 * Eram bolinhas sólidas, uma malha por ponto: de perto viravam hexágonos e
 * custavam uma chamada de desenho cada. Aqui o fluxo inteiro é uma malha só,
 * com miolo aceso e halo, e anda no próprio vértice.
 */
type Trio = readonly [number, number, number];
export interface Fluxo { cor: string; de: Trio; para: Trio; /** Quanto o caminho sobe no meio. */ alto?: number; n?: number; /** Tamanho de cada centelha, em unidades da cena. */ t?: number; /** Voltas por segundo. */ vel?: number; /** Largura do fluxo na saída e na chegada. */ r?: readonly [number, number]; /** Ondulação lateral. */ solto?: number }

const VERT = `attribute vec3 de, para, cor; attribute vec4 modo, acaso; attribute vec2 folga; uniform float uTempo; varying vec2 vC; varying vec3 vCor; varying float vF;
void main() {
  float u = fract(uTempo * modo.y * (.85 + acaso.w * .3) + acaso.x), a = acaso.y * 6.2832, q = sqrt(acaso.z);
  vec3 giro = vec3(cos(a), sin(a * 2.3) * .25, sin(a) * .6) * q;
  vec3 p = mix(de + giro * modo.z, para + giro * modo.w, u); p.y += sin(u * 3.1416) * modo.x;
  p += vec3(sin(uTempo * .9 + acaso.x * 40.), cos(uTempo * .7 + acaso.y * 31.) * .5, cos(uTempo * .8 + acaso.z * 23.)) * folga.x * .06;
  vC = position.xy; vCor = cor; vF = smoothstep(0., .14, u) * smoothstep(1., .82, u);
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.); mvPosition.xy += position.xy * folga.y * (.55 + acaso.w * .8) * length(modelMatrix[0].xyz);
  gl_Position = projectionMatrix * mvPosition;
}`;
const FRAG = `varying vec2 vC; varying vec3 vCor; varying float vF;
void main() {
  float d = length(vC); if (d > 1.) discard;
  // Miolo opaco: no papel claro uma luz só somada desapareceria.
  float miolo = smoothstep(.34, .16, d), halo = pow(1. - d, 2.6) * .55;
  vec3 c = vCor * halo + mix(vCor, vec3(1.), .28) * miolo;
  gl_FragColor = vec4(c * vF, clamp(miolo + halo * .45, 0., 1.) * vF);
}`;
const materiais = new WeakMap<object, THREE.ShaderMaterial>();
export function centelhas(f: Fluxo, tempo: { value: number }, sorte: () => number): THREE.Mesh {
  const n = f.n ?? 14, g = new THREE.InstancedBufferGeometry(); g.instanceCount = n;
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const c = new THREE.Color(f.cor), r = f.r ?? [.12, .06], cada = (nome: string, k: number, fn: (i: number) => readonly number[]) => { const v = new Float32Array(n * k); for (let i = 0; i < n; i++) v.set(fn(i), i * k); g.setAttribute(nome, new THREE.InstancedBufferAttribute(v, k)); };
  cada('de', 3, () => f.de); cada('para', 3, () => f.para); cada('cor', 3, () => [c.r, c.g, c.b]); cada('modo', 4, () => [f.alto ?? 0, f.vel ?? .16, r[0], r[1]]); cada('acaso', 4, i => [(i + sorte() * .5) / n, sorte(), sorte(), sorte()]); cada('folga', 2, () => [f.solto ?? 1, (f.t ?? .03) * 2.6]);
  let m = materiais.get(tempo);
  if (!m) { m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { uTempo: tempo }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, toneMapped: false }); materiais.set(tempo, m); }
  const malha = new THREE.Mesh(g, m); malha.frustumCulled = false; malha.renderOrder = 4; return malha;
}

/** Fio de luz desenhado aos poucos. `ir(0..1)` diz quanto dele já existe. */
export function fio(pontos: readonly Trio[], cor: string, r: number): { grupo: THREE.Group; ir: (u: number) => void; triangulos: number } {
  const curva = new THREE.CatmullRomCurve3(pontos.map(p => new THREE.Vector3(...p))), voltas = Math.min(160, pontos.length * 3), grupo = new THREE.Group(), partes: THREE.TubeGeometry[] = [];
  for (const [raio, opacidade] of [[r, 1], [r * 3.2, .2]] as const) {
    const g = new THREE.TubeGeometry(curva, voltas, raio, 8), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: cor, toneMapped: false, transparent: opacidade < 1, opacity: opacidade, depthWrite: opacidade === 1 })); m.frustumCulled = false; partes.push(g); grupo.add(m);
  }
  return { grupo, ir: u => { for (const g of partes) g.setDrawRange(0, Math.round(Math.min(1, Math.max(0, u)) * voltas) * 48); }, triangulos: voltas * 32 };
}

const FEIXE = new THREE.PlaneGeometry(1, 1, 1, 1); FEIXE.translate(0, .5, 0);
const feixes = new WeakMap<object, THREE.ShaderMaterial>();
/** Feixes de sol entre as folhas: cartões que olham a câmera e somem nas bordas. */
export function feixesDeSol(lugares: readonly (readonly [x: number, z: number, largura: number, altura: number])[], cor: string, forca: number, inclina: number, tempo: { value: number }): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry(); g.index = FEIXE.index; g.setAttribute('position', FEIXE.attributes.position); g.instanceCount = lugares.length;
  const c = new THREE.Color(cor), v = new Float32Array(lugares.length * 4), k = new Float32Array(lugares.length * 4); lugares.forEach((l, i) => { v.set(l, i * 4); k.set([c.r * forca, c.g * forca, c.b * forca, inclina], i * 4); });
  g.setAttribute('lugar', new THREE.InstancedBufferAttribute(v, 4)); g.setAttribute('tinta', new THREE.InstancedBufferAttribute(k, 4));
  let m = feixes.get(tempo);
  if (!m) {
    m = new THREE.ShaderMaterial({ uniforms: { uTempo: tempo }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
      vertexShader: `attribute vec4 lugar, tinta; varying vec2 vC; varying vec3 vT; varying float vQ; void main() { vC = vec2(position.x * 2., position.y); vT = tinta.rgb; vQ = lugar.x * 3.1 + lugar.y * 1.7;
        vec3 lado = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]) + vec3(1e-5, 0., 0.)), p = vec3(lugar.x, 0., lugar.y) + lado * (position.x * lugar.z * (1.25 - position.y * .5) + position.y * lugar.w * tinta.w) + vec3(0., position.y * lugar.w, 0.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: `varying vec2 vC; varying vec3 vT; varying float vQ; uniform float uTempo; void main() { float lado = pow(max(0., 1. - vC.x * vC.x), 2.), fios = .72 + .28 * sin(vC.x * 9. + vQ + uTempo * .13) * sin(vC.x * 4.3 - uTempo * .09 + vQ * 2.);
        gl_FragColor = vec4(vT * lado * fios * smoothstep(0., .3, vC.y) * smoothstep(1., .55, vC.y), 1.); }` }); feixes.set(tempo, m);
  }
  const malha = new THREE.Mesh(g, m); malha.frustumCulled = false; malha.renderOrder = 3; return malha;
}
