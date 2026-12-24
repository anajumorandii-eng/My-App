import * as THREE from 'three';
import type { LuzDoAto } from './tipos';

/**
 * De que as peças são feitas e que céu as ilumina.
 *
 * A primeira versão desenhava telha e pedra por cálculo e parecia maquete; a
 * Ana Júlia pediu realismo. As tramas agora são fotografias (Poly Haven, CC0,
 * montadas por `scripts/gerar-materiais-narrativas.py`) numa textura em
 * camadas: a cena inteira continua custando uma chamada de desenho.
 */
const PASTA = '/visual-assets/narrativas/';

/** Do 0 ao 16, o número é o andar da trama; daí em diante não há foto. */
export const FEITO = { liso: 0, telha: 1, pedra: 2, madeira: 3, palha: 4, folha: 5, reboco: 6, pano: 7, calcada: 8, relva: 9, tijolo: 10, areia: 11, terra: 12, neve: 13, rocha: 14, casca: 15, marmore: 16, metal: 17, pele: 18 } as const;
/** Lado da foto em unidades da cena (uma pessoa mede .62). */
export const LADO_DA_TRAMA = [.8, .95, .8, .62, .9, .7, 1.5, .1, 1.15, 1.3, .55, 1.7, 1.5, 2.4, 1.3, .5, 1, 1, 1];
export const NO_CHAO = new Set<number>([FEITO.relva, FEITO.areia, FEITO.terra, FEITO.neve, FEITO.calcada]);

const camada1 = (r: number, g: number, b: number) => { const t = new THREE.DataArrayTexture(new Uint8Array([r, g, b, 255]), 1, 1, 1); t.needsUpdate = true; return t; };
const tramas = { value: camada1(165, 165, 165) }, relevos = { value: camada1(128, 128, 210) };
let pedido: Promise<void> | null = null;

async function camadas(arquivo: string) {
  const im = new Image(); im.src = PASTA + arquivo; await im.decode();
  const l = im.naturalWidth, n = Math.round(im.naturalHeight / l), cv = document.createElement('canvas'); cv.width = l; cv.height = l;
  const g = cv.getContext('2d', { willReadFrequently: true })!, dados = new Uint8Array(l * l * 4 * n);
  // Um andar por vez: a tira inteira passa do tamanho de canvas de alguns aparelhos.
  for (let i = 0; i < n; i++) { g.drawImage(im, 0, -i * l); dados.set(g.getImageData(0, 0, l, l).data, i * l * l * 4); }
  const t = new THREE.DataArrayTexture(dados, l, l, n);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}
/** Busca as fotos uma vez por visita. Até chegarem, e se não chegarem, a cena vive da cor. */
export function carregarTramas(): Promise<void> {
  return pedido ??= Promise.all([camadas('tramas.webp'), camadas('relevos.webp')]).then(([a, b]) => { tramas.value = a; relevos.value = b; }).catch(() => { pedido = null; });
}

/**
 * Vento e trama no próprio shader. Gente, árvore e plantação são vértices de
 * uma malha só; mover cada um como objeto custaria centenas de chamadas de
 * desenho por quadro.
 */
export function comTrama(m: THREE.MeshStandardMaterial, tempo: { value: number }) {
  m.onBeforeCompile = s => {
    s.uniforms.uTempo = tempo; s.uniforms.uTramas = tramas; s.uniforms.uRelevos = relevos;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 mov; attribute vec2 tela; uniform float uTempo; varying vec3 vLugar; varying vec2 vTela; varying float vEmPe; varying float vFeito;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLugar = (modelMatrix * vec4(transformed, 1.)).xyz; vEmPe = 1. - abs(normal.y); vTela = tela; vFeito = mov.z;
        transformed.x += mov.x * (sin(uTempo * 1.45 + mov.y) + .4 * sin(uTempo * 3.1 + mov.y * 1.7));
        transformed.z += mov.x * .7 * cos(uTempo * 1.15 + mov.y * 1.3);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        precision highp sampler2DArray;
        uniform sampler2DArray uTramas; uniform sampler2DArray uRelevos;
        varying vec3 vLugar; varying vec2 vTela; varying float vEmPe; varying float vFeito; vec3 nvRelevo = vec3(.5, .5, .85); float nvFeito;
        float nvH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float nvR(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(nvH(i), nvH(i + vec2(1, 0)), f.x), mix(nvH(i + vec2(0, 1)), nvH(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        nvFeito = floor(vFeito + .5);
        float nvA = nvFeito > 16.5 ? 0. : nvFeito;
        vec3 nvF = texture(uTramas, vec3(vTela, nvA)).rgb; nvRelevo = texture(uRelevos, vec3(vTela, nvA)).rgb;
        if (nvFeito > 8.5 && nvFeito < 13.5 && nvFeito != 10.) {
          // A mesma foto em outra escala e outro giro: sem isso o chão mostra o ladrilho repetido.
          vec2 u = mat2(.8, -.6, .6, .8) * vTela * .31; float k = smoothstep(.35, .65, nvR(vLugar.xz * .9));
          nvF = mix(nvF, texture(uTramas, vec3(u, nvA)).rgb, .3 + .35 * k); nvF *= .94 + .12 * nvR(vLugar.xz * .35);
        }
        nvF = pow(nvF, vec3(2.2)) * 2.6; nvF = mix(vec3(dot(nvF, vec3(.3, .55, .15))), nvF, .7);
        if (nvFeito < 16.5) diffuseColor.rgb *= nvF;
        // Sujeira e sombra de contato no pé das paredes: assenta a peça no chão.
        diffuseColor.rgb *= mix(1., mix(.62, 1., smoothstep(0., .3, vLugar.y)), smoothstep(.3, .7, vEmPe));`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = nvFeito < 16.5 ? clamp(nvRelevo.b * 1.05, .3, 1.) : nvFeito < 17.5 ? .36 : .56;`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = nvFeito > 16.5 && nvFeito < 17.5 ? .85 : 0.;')
      // Relevo sem tangente guardada: sai da variação da tela no próprio pixel.
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (nvFeito > .5 && nvFeito < 16.5) { vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition); vec2 c = dFdx(vTela), d = dFdy(vTela); vec3 q1 = cross(b, normal), q0 = cross(normal, a);
          vec3 T = q1 * c.x + q0 * d.x, B = q1 * c.y + q0 * d.y; float e = max(dot(T, T), dot(B, B));
          if (e > 0.) { vec2 r = nvRelevo.xy * 2. - 1.; normal = normalize(normal + (T * r.x + B * r.y) * inversesqrt(e) * 1.1); } }`);
  };
  m.customProgramCacheKey = () => 'nv-trama-1';
  return m;
}

const folhas = new THREE.Texture(); folhas.colorSpace = THREE.NoColorSpace; folhas.anisotropy = 4;
let pedidoFolhas: Promise<void> | null = null;
export function carregarFolhas(): Promise<void> {
  return pedidoFolhas ??= (async () => { const im = new Image(); im.src = `${PASTA}folhagem.webp`; await im.decode(); folhas.image = im; folhas.needsUpdate = true; })().catch(() => { pedidoFolhas = null; });
}
/** Ramos em cartão: a luz é a da copa inteira, não a de cada cartão, senão ela pisca em xadrez. */
export function comFolhas(m: THREE.MeshStandardMaterial, tempo: { value: number }) {
  m.map = folhas;
  m.onBeforeCompile = s => {
    s.uniforms.uTempo = tempo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 mov; uniform float uTempo;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        transformed.x += mov.x * (sin(uTempo * 1.45 + mov.y) + .4 * sin(uTempo * 3.1 + mov.y * 1.7)); transformed.z += mov.x * .7 * cos(uTempo * 1.15 + mov.y * 1.3);`);
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `vec4 nvF = texture2D(map, vMapUv); vec2 nvP = max(abs(dFdx(vMapUv)), abs(dFdy(vMapUv))) * 1536.;
        // Ao reduzir, a borda some e a copa fica careca de longe: devolve a cobertura.
        diffuseColor.a = nvF.a * (1. + .3 * max(0., log2(max(max(nvP.x, nvP.y), 1.))));
        vec3 nvC = pow(nvF.rgb, vec3(2.2)) * 2.6; diffuseColor.rgb *= mix(vec3(dot(nvC, vec3(.3, .55, .15))), nvC, .6);`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <opaque_fragment>', `// Folha contra o sol acende: parte da luz atravessa.
        outgoingLight += diffuseColor.rgb * vec3(.10, .13, .03);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'nv-folha-1';
  return m;
}

const RUIDO = `float nvH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float nvN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(nvH(i), nvH(i + vec2(1, 0)), f.x), mix(nvH(i + vec2(0, 1)), nvH(i + vec2(1, 1)), f.x), f.y); }
  float nvR(vec2 p) { return nvN(p) * .5 + nvN(p * 2.1 + 3.7) * .27 + nvN(p * 4.3 + 9.1) * .15 + nvN(p * 8.7) * .08; }`;
/**
 * Fumaça e fogo: um quadrado sempre virado para a câmera, desenhado no shader.
 * As bolas e os cones de antes liam como brinquedo em qualquer cena.
 */
export function bafo(tempo: { value: number }, claro: { value: THREE.Color }, fogo: boolean) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: !fogo, fog: true, blending: fogo ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uTempo: tempo, uClaro: claro },
    vertexShader: `attribute vec3 canto; attribute vec4 tom; varying vec2 q; varying vec4 vTom; varying float some;
      #include <fog_pars_vertex>
      void main() { vec4 mvPosition = modelViewMatrix * vec4(position, 1.); float e = length(modelMatrix[0].xyz); mvPosition.xy += canto.xy * canto.z * e; mvPosition.z += canto.z * e * .4; q = canto.xy; vTom = tom; some = min(1., e); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `uniform float uTempo; uniform vec3 uClaro; varying vec2 q; varying vec4 vTom; varying float some; ${RUIDO}
      #include <fog_pars_fragment>
      void main() {
        ${fogo ? `float y = q.y * .5 + .5, t = uTempo * 1.7 + vTom.a * 9.; float n = nvR(vec2(q.x * 2.2, y * 2.4 - t)) - .5;
        float x = q.x + n * .75 * y, corpo = (.62 - .58 * y) * smoothstep(0., .12, y); float a = smoothstep(corpo, corpo * .25, abs(x)) * smoothstep(1., .35, y + n * .7); if (a < .01) discard;
        vec3 c = mix(vec3(1., .2, .02), vec3(1., .62, .14), smoothstep(.25, .8, a)); c = mix(c, vec3(1., .93, .62), smoothstep(.75, 1., a) * (1. - y)); gl_FragColor = vec4(c * 1.15, a);`
      : `float r = length(q), n = nvR(q * 1.7 + vTom.a * 37. + vec2(0., -uTempo * .12)); float a = smoothstep(1., .12, r + (n - .5) * 1.15) * .62 * some; if (a < .01) discard;
        float luz = .68 + .5 * smoothstep(-.6, .8, dot(q, vec2(-.6, .8)) + (n - .5) * 1.4); gl_FragColor = vec4(vTom.rgb * luz * uClaro, a);`}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        ${fogo ? '' : '#include <fog_fragment>'}
      }` });
}

/** Água: ondas no relevo, não na malha, para o céu se refletir em vez de facetar. */
export function comOndas(m: THREE.MeshStandardMaterial, tempo: { value: number }) {
  m.onBeforeCompile = s => {
    s.uniforms.uTempo = tempo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLugar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLugar = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vLugar; uniform float uTempo;
        vec2 nvOnda(vec2 p, vec2 d, float f, float v) { float x = dot(p, d) * f + uTempo * v + sin(dot(p, d.yx) * f * .37) * 1.3; return d * cos(x); }
        vec2 nvMar(vec2 p) { return nvOnda(p, vec2(.8, .6), 3.1, 1.1) * .5 + nvOnda(p, vec2(-.5, .866), 5.3, 1.6) * .34 + nvOnda(p, vec2(.98, -.2), 9.7, 2.3) * .22 + nvOnda(p, vec2(-.28, -.96), 17., 3.1) * .14; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float nvL = 1. - smoothstep(.05, .5, length(fwidth(vLugar.xz)) * 2.4);
        normal = normalize(normal + mat3(viewMatrix) * vec3(nvMar(vLugar.xz).x, 0., nvMar(vLugar.xz).y) * .13 * (.25 + .75 * nvL));
        { float f = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); diffuseColor.rgb *= .55 + .3 * f; diffuseColor.a = mix(.86, .98, f); }`);
  };
  m.customProgramCacheKey = () => 'nv-agua-1';
  return m;
}

// ---- Céu
const ceus = new Map<LuzDoAto, Promise<{ foto: THREE.Texture; reflexo: THREE.Texture } | null>>();
/** Foto do céu e a luz que sai dela. O chão do reflexo leva a cor da sombra do ato. */
export function carregarCeu(luz: LuzDoAto, renderer: THREE.WebGLRenderer, chao: string) {
  if (luz === 'espaco') return Promise.resolve(null);
  let p = ceus.get(luz);
  if (!p) {
    p = (async () => {
      const im = new Image(); im.src = `${PASTA}ceu-${luz}.webp`; await im.decode();
      const foto = new THREE.Texture(im); foto.colorSpace = THREE.SRGBColorSpace; foto.wrapS = THREE.RepeatWrapping; foto.generateMipmaps = false; foto.minFilter = THREE.LinearFilter; foto.needsUpdate = true;
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const g = cv.getContext('2d')!; g.fillStyle = chao; g.fillRect(0, 0, 512, 256); g.drawImage(im, 0, 0, 512, 128);
      const volta = new THREE.CanvasTexture(cv); volta.colorSpace = THREE.SRGBColorSpace; volta.mapping = THREE.EquirectangularReflectionMapping;
      const pmrem = new THREE.PMREMGenerator(renderer), reflexo = pmrem.fromEquirectangular(volta).texture; pmrem.dispose(); volta.dispose();
      return { foto, reflexo };
    })().catch(() => { ceus.delete(luz); return null; });
    ceus.set(luz, p);
  }
  return p;
}

export const VAZIA_DO_CEU = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); VAZIA_DO_CEU.needsUpdate = true;
/** Abóbada que mistura dois céus durante a passagem e se desfaz na névoa do horizonte. */
export function criarAbobada() {
  const u = { a: { value: VAZIA_DO_CEU as THREE.Texture }, b: { value: VAZIA_DO_CEU as THREE.Texture }, u: { value: 1 }, temA: { value: 0 }, temB: { value: 0 }, alto: { value: new THREE.Color() }, nevoa: { value: new THREE.Color() }, tinge: { value: new THREE.Color('#fff') }, fecha: { value: 0 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D a, b; uniform float u, temA, temB, fecha; uniform vec3 alto, nevoa, tinge; varying vec3 d;
      vec3 foto(sampler2D t, float tem, vec2 q, vec3 base) { return mix(base, textureLod(t, q, 0.).rgb * tinge, tem); }
      void main() { vec3 n = normalize(d); vec2 q = vec2(atan(n.z, n.x) * .15915494 + .5, clamp(asin(clamp(n.y, -1., 1.)) * .63661977, .004, .996));
        vec3 base = mix(nevoa, alto, smoothstep(-.02, .5, n.y)), c = mix(foto(a, temA, q, base), foto(b, temB, q, base), u);
        gl_FragColor = vec4(mix(nevoa, c, smoothstep(-.02, .09, n.y) * (1. - fecha)), 1.);
        #include <colorspace_fragment>
      }` });
  return { malha: new THREE.Mesh(new THREE.SphereGeometry(120, 32, 24), m), u };
}
