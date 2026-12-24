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
export const PASTA = '/visual-assets/narrativas/';

/** Do 0 ao 16, o número é o andar da trama; daí em diante não há foto. */
export const FEITO = { liso: 0, telha: 1, pedra: 2, madeira: 3, palha: 4, folha: 5, reboco: 6, pano: 7, calcada: 8, relva: 9, tijolo: 10, areia: 11, terra: 12, neve: 13, rocha: 14, casca: 15, marmore: 16, metal: 17, pele: 18, vidro: 19, pintura: 20 } as const;
/** Lado da foto em unidades da cena (uma pessoa mede .62). */
export const LADO_DA_TRAMA = [.8, .95, 1.25, .62, .9, .7, 1.5, .1, 1.15, 1.3, .55, 1.7, 1.5, 2.4, 1.3, .5, 1, 1, 1, 1, 1];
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
    Object.assign(s.uniforms, horizonte); s.uniforms.uTempo = tempo; s.uniforms.uTramas = tramas; s.uniforms.uRelevos = relevos;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 mov; attribute vec2 tela; uniform float uTempo; varying vec3 vLugar; varying vec2 vTela; varying float vEmPe; varying float vFeito;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLugar = (modelMatrix * vec4(transformed, 1.)).xyz; vEmPe = 1. - abs(normal.y); vTela = tela; vFeito = mov.z;
        transformed.x += mov.x * (sin(uTempo * 1.45 + mov.y) + .4 * sin(uTempo * 3.1 + mov.y * 1.7));
        transformed.z += mov.x * .7 * cos(uTempo * 1.15 + mov.y * 1.3);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        precision highp sampler2DArray;
        uniform sampler2DArray uTramas; uniform sampler2DArray uRelevos; ${NO_HORIZONTE}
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
        // Cantaria: a foto tem junta funda demais para a escala das torres, e de longe virava escama.
        if (nvFeito == 2.) { nvF = mix(vec3(.94), nvF, .55); float a = nvR(vTela * .7), b = nvR(vec2(vTela.x * 5., vTela.y * .6)); nvF *= (.84 + .26 * a) * mix(1., .82, smoothstep(.6, .95, b)); }
        if (nvFeito < 16.5) diffuseColor.rgb *= nvF;
        if (nvFeito == 7.) { float a = nvR(vTela * .55), b = nvR(vec2(vTela.x * 1.9, vTela.y * .22)); diffuseColor.rgb *= (.74 + .42 * a) * (.8 + .34 * b); }
        if (nvFeito == 6. && vEmPe > .7) {
          // Reboco vivido: escorrido de chuva, manchas largas e umidade subindo do chão.
          float a = nvR(vec2(vTela.x * 14., vTela.y * 1.1)), b = nvR(vTela * 2.3), c = nvR(vTela * 9.); diffuseColor.rgb *= mix(1., .74, smoothstep(.55, .95, a) * (.4 + .6 * b)); diffuseColor.rgb *= .88 + .2 * b;
          float u = smoothstep(.42 + .3 * b, .02, vLugar.y + (c - .5) * .16); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.52, .5, .4), u * .8);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .2, .13) * (.7 + .5 * c), smoothstep(.87, .91, b * .72 + c * .34) * .7);
        }
        // Sujeira e sombra de contato no pé das paredes: assenta a peça no chão.
        diffuseColor.rgb *= mix(1., mix(.62, 1., smoothstep(0., .3, vLugar.y)), smoothstep(.3, .7, vEmPe));`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = nvFeito < 16.5 ? clamp(nvRelevo.b * 1.05, .3, 1.) : nvFeito < 17.5 ? .36 : nvFeito > 19.5 ? .24 : nvFeito > 18.5 ? .06 : .56;`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = nvFeito > 16.5 && nvFeito < 17.5 ? .85 : 0.;')
      // Relevo sem tangente guardada: sai da variação da tela no próprio pixel.
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (nvFeito > .5 && nvFeito < 16.5) { vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition); vec2 c = dFdx(vTela), d = dFdy(vTela); vec3 q1 = cross(b, normal), q0 = cross(normal, a);
          vec3 T = q1 * c.x + q0 * d.x, B = q1 * c.y + q0 * d.y; float e = max(dot(T, T), dot(B, B));
          if (e > 1e-14) { vec2 r = nvRelevo.xy * 2. - 1.; normal = normalize(normal + (T * r.x + B * r.y) * inversesqrt(e) * (nvFeito == 2. ? .5 : 1.1)); } }`)
      .replace('#include <fog_fragment>', `{ float k = smoothstep(fogNear, fogFar, vFogDepth); 
        // O chão modelado se desfaz no chão fotografado.
        if (nvFeito > 7.5 && nvFeito < 13.5 && vEmPe < .5 && vLugar.y < 1.4) k = max(k, smoothstep(15., 27., length(vLugar.xz - hCentro)));
        if (k > .001) gl_FragColor.rgb = mix(gl_FragColor.rgb, hCeu(normalize(vLugar - cameraPosition)), k); }`);
  };
  m.customProgramCacheKey = () => 'nv-trama-6';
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
    Object.assign(s.uniforms, horizonte); s.uniforms.uTempo = tempo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 mov; uniform float uTempo; varying vec3 vLugar;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        transformed.x += mov.x * (sin(uTempo * 1.45 + mov.y) + .4 * sin(uTempo * 3.1 + mov.y * 1.7)); transformed.z += mov.x * .7 * cos(uTempo * 1.15 + mov.y * 1.3); vLugar = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vLugar; ${NO_HORIZONTE}`).replace('#include <map_fragment>', `vec4 nvF = texture2D(map, vMapUv); vec2 nvP = max(abs(dFdx(vMapUv)), abs(dFdy(vMapUv))) * 1536.;
        // Ao reduzir, a borda some e a copa fica careca de longe: devolve a cobertura.
        diffuseColor.a = nvF.a * (1. + .3 * max(0., log2(max(max(nvP.x, nvP.y), 1.))));
        vec3 nvC = pow(nvF.rgb, vec3(2.2)) * 2.6; diffuseColor.rgb *= mix(vec3(dot(nvC, vec3(.3, .55, .15))), nvC, .6);`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <opaque_fragment>', `// Folha contra o sol acende: parte da luz atravessa.
        outgoingLight += diffuseColor.rgb * vec3(.10, .13, .03);
        #include <opaque_fragment>`)
      .replace('#include <fog_fragment>', `{ float k = smoothstep(fogNear, fogFar, vFogDepth); 
        if (k > .001) gl_FragColor.rgb = mix(gl_FragColor.rgb, hCeu(normalize(vLugar - cameraPosition)), k); }`);
  };
  m.customProgramCacheKey = () => 'nv-folha-2';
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
    Object.assign(s.uniforms, horizonte); s.uniforms.uTempo = tempo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLugar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLugar = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vLugar; uniform float uTempo; ${NO_HORIZONTE}
        vec2 nvOnda(vec2 p, vec2 d, float f, float v) { float x = dot(p, d) * f + uTempo * v + sin(dot(p, d.yx) * f * .37) * 1.3; return d * cos(x); }
        vec2 nvMar(vec2 p) { return nvOnda(p, vec2(.8, .6), 3.1, 1.1) * .5 + nvOnda(p, vec2(-.5, .866), 5.3, 1.6) * .34 + nvOnda(p, vec2(.98, -.2), 9.7, 2.3) * .22 + nvOnda(p, vec2(-.28, -.96), 17., 3.1) * .14; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float nvL = 1. - smoothstep(.05, .5, length(fwidth(vLugar.xz)) * 2.4);
        normal = normalize(normal + mat3(viewMatrix) * vec3(nvMar(vLugar.xz).x, 0., nvMar(vLugar.xz).y) * .13 * (.25 + .75 * nvL));
        { float f = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); diffuseColor.rgb *= .55 + .3 * f; diffuseColor.a = mix(.86, .98, f); }`)
      .replace('#include <fog_fragment>', `{ float k = smoothstep(fogNear, fogFar, vFogDepth); 
        if (k > .001) gl_FragColor.rgb = mix(gl_FragColor.rgb, hCeu(normalize(vLugar - cameraPosition)), k); }`);
  };
  m.customProgramCacheKey = () => 'nv-agua-2';
  return m;
}

// ---- Céu e horizonte
export type Paisagem = 'colinas' | 'campos' | 'serra' | 'montanhas' | 'andes' | 'sertao' | 'dunas' | 'antiga' | 'devastado' | 'casario' | 'fabricas' | 'costa' | 'inverno' | 'metropole' | 'floresta';
/** Fotografia do entorno: faixa do horizonte em alta, resto do céu em baixa e a luz que sai dela. */
export interface FotoDoCeu { faixa: THREE.Texture; alto: THREE.Texture; topo: number; reflexo: THREE.Texture; paisagem: boolean }
const ceus = new Map<string, Promise<FotoDoCeu | null>>();
const PISO_DA_FAIXA = -12;
export function carregarCeu(luz: LuzDoAto, paisagem: Paisagem | null, renderer: THREE.WebGLRenderer, chao: string): Promise<FotoDoCeu | null> {
  if (luz === 'espaco') return Promise.resolve(null);
  const chave = paisagem ?? `ceu-${luz}`; let p = ceus.get(chave);
  if (!p) {
    p = (async () => {
      const ler = async (nome: string) => { const im = new Image(); im.src = `${PASTA}${nome}.webp`; await im.decode(); const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return { im, t }; };
      const topo = paisagem === 'floresta' ? 34 : paisagem ? 18 : 0;
      const alto = await ler(paisagem ? `alto-${paisagem}` : chave), faixa = paisagem ? await ler(`paisagem-${paisagem}`) : alto;
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const g = cv.getContext('2d')!, linha = (grau: number) => (90 - grau) / 180 * 256; g.fillStyle = chao; g.fillRect(0, 0, 512, 256);
      if (paisagem) { const h = faixa.im.naturalHeight; g.drawImage(faixa.im, 0, h * .96, faixa.im.naturalWidth, h * .04, 0, linha(PISO_DA_FAIXA) - 1, 512, 256); g.drawImage(faixa.im, 0, linha(topo), 512, linha(PISO_DA_FAIXA) - linha(topo)); }
      g.drawImage(alto.im, 0, 0, 512, linha(topo) + 1);
      const volta = new THREE.CanvasTexture(cv); volta.colorSpace = THREE.SRGBColorSpace; volta.mapping = THREE.EquirectangularReflectionMapping;
      const pmrem = new THREE.PMREMGenerator(renderer), reflexo = pmrem.fromEquirectangular(volta).texture; pmrem.dispose(); volta.dispose();
      return { faixa: faixa.t, alto: alto.t, topo, reflexo, paisagem: !!paisagem };
    })().catch(() => { ceus.delete(chave); return null; });
    ceus.set(chave, p);
  }
  return p;
}

const VAZIA = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); VAZIA.needsUpdate = true;
/**
 * O que está atrás de tudo. A abóbada desenha isto, e o chão e a distância se
 * dissolvem nisto: com névoa de cor única, a borda do terreno aparecia
 * recortada contra a foto.
 */
export const horizonte = {
  hFaixaA: { value: VAZIA as THREE.Texture }, hAltoA: { value: VAZIA as THREE.Texture }, hFaixaB: { value: VAZIA as THREE.Texture }, hAltoB: { value: VAZIA as THREE.Texture },
  /** Por lado: graus do topo da faixa, se há foto, se há paisagem. */
  hA: { value: new THREE.Vector3() }, hB: { value: new THREE.Vector3() }, hU: { value: 1 }, hFecha: { value: 0 },
  hCima: { value: new THREE.Color() }, hNevoa: { value: new THREE.Color() }, hTinge: { value: new THREE.Color('#fff') }, hCor: { value: 1 }, hCentro: { value: new THREE.Vector2() },
};
export function apontarCeu(lado: 'A' | 'B', c: FotoDoCeu | null | undefined) {
  horizonte[`hFaixa${lado}`].value = c?.faixa ?? VAZIA; horizonte[`hAlto${lado}`].value = c?.alto ?? VAZIA; horizonte[`h${lado}`].value.set(c?.topo ?? 0, c ? 1 : 0, c?.paisagem ? 1 : 0);
}
const NO_HORIZONTE = `uniform sampler2D hFaixaA, hAltoA, hFaixaB, hAltoB; uniform vec3 hA, hB, hCima, hNevoa, hTinge; uniform float hU, hFecha, hCor; uniform vec2 hCentro;
  vec3 hFoto(sampler2D f, sampler2D a, vec3 o, vec3 n, vec3 base) {
    if (o.y < .5) return base; float g = asin(clamp(n.y, -1., 1.)) * 57.29578, x = atan(n.z, n.x) * .15915494 + .75;
    vec3 c = textureLod(a, vec2(x, clamp((g - o.x) / (90. - o.x), .004, .996)), 0.).rgb;
    if (o.z > .5) c = mix(textureLod(f, vec2(x, clamp((g + 12.) / (o.x + 12.), .002, .998)), 0.).rgb, c, smoothstep(o.x - 2., o.x, g));
    c = mix(vec3(dot(c, vec3(.3, .55, .15))), c, hCor) * hTinge; return o.z > .5 ? c : mix(hNevoa, c, smoothstep(-.02, .09, n.y));
  }
  // A foto já vem revelada: volta para luz linear, para a curva de filme da passada final devolver a mesma cor.
  vec3 hNegativo(vec3 y) { y = clamp(y, 0., 1.) * .91; /* céu estourado num canal só tingia o morro de rosa */ vec3 a = 2.43 * y - 2.51, b = .59 * y - .03; return (-b - sqrt(max(b * b - .56 * a * y, 0.))) / (2. * a); }
  vec3 hCeu(vec3 n) { vec3 base = mix(hNevoa, hCima, smoothstep(-.02, .5, n.y)); return hNegativo(mix(mix(hFoto(hFaixaA, hAltoA, hA, n, base), hFoto(hFaixaB, hAltoB, hB, n, base), hU), hNevoa, hFecha)); }`;
/** Para outros materiais se desfazerem na mesma foto. */
export const ENCONTRO_COM_A_FOTO = { uso: NO_HORIZONTE, longe: `{ float k = smoothstep(fogNear, fogFar, vFogDepth); if (k > .001) gl_FragColor.rgb = mix(gl_FragColor.rgb, hCeu(normalize(vLugar - cameraPosition)), k); }` };
export function criarAbobada() {
  const m = new THREE.ShaderMaterial({ uniforms: horizonte, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 d; ${NO_HORIZONTE} void main() { gl_FragColor = vec4(hCeu(normalize(d)), 1.); }` });
  return new THREE.Mesh(new THREE.SphereGeometry(120, 32, 24), m);
}
