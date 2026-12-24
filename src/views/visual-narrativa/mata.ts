import * as THREE from 'three';
import { ENCONTRO_COM_A_FOTO, horizonte, PASTA } from './materia';

/**
 * Plantas fotografadas (scripts/gerar-mata-narrativas). Cada uma são dois
 * triângulos que giram para a câmera: a árvore de cartões verdes era o que mais
 * denunciava a maquete, e o modelo escaneado passa de um milhão de faces.
 */
const CELAS = { copada: [0, 0, 587, 620], esguia: [595, 0, 397, 620], abeto1: [1000, 0, 339, 600], abeto2: [1347, 0, 329, 600], abeto3: [0, 628, 409, 560], oliveira: [417, 628, 640, 518], larga: [1065, 628, 640, 510], arbusto1: [1713, 628, 255, 330], arbusto2: [0, 1196, 296, 330], arbusto3: [304, 1196, 333, 330], capim7: [645, 1196, 265, 300], capim4: [918, 1196, 257, 260], capim5: [1183, 1196, 275, 260], capim6: [1466, 1196, 317, 260], folhao1: [0, 1534, 369, 230], folhao2: [377, 1534, 412, 230], capim2: [797, 1534, 336, 200], samambaia1: [1141, 1534, 440, 190], samambaia2: [0, 1772, 476, 190], capim1: [484, 1772, 389, 180], capim3: [881, 1772, 352, 180] } as const;
export type Planta = keyof typeof CELAS;
export const ARVORES: readonly Planta[] = ['copada', 'larga', 'esguia', 'copada', 'larga'], ABETOS: readonly Planta[] = ['abeto1', 'abeto2', 'abeto3'], ARBUSTOS: readonly Planta[] = ['arbusto1', 'arbusto2', 'arbusto3'], CAPINS: readonly Planta[] = ['capim1', 'capim2', 'capim3', 'capim4', 'capim5'], SECOS: readonly Planta[] = ['capim6', 'capim7'], SOMBRA: readonly Planta[] = ['samambaia1', 'samambaia2', 'folhao1', 'folhao2'];

export class Viveiro {
  readonly pe: number[] = []; private canto: number[] = []; private tela: number[] = []; private cor: number[] = []; private jeito: number[] = [];
  /** `neve` de 0 a 1 branqueia o que olha para cima. */
  add(tipo: Planta, p: THREE.Vector3, altura: number, tom: THREE.Color, fase: number, neve = 0) {
    const [x, y, w, h] = CELAS[tipo], vira = Math.sin(p.x * 91.3 + p.z * 47.1) > 0 ? -1 : 1, l = altura * w / h / 2, b = altura < .7 ? -.03 : -.015;
    for (const [a, d] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) {
      this.pe.push(p.x, p.y, p.z); this.canto.push(a * l, (d + b) * altura); this.tela.push((x + (a * vira + 1) / 2 * w) / 2048, 1 - (y + (1 - d) * h) / 2048); this.cor.push(tom.r, tom.g, tom.b); this.jeito.push(fase, altura, neve, vira);
    }
  }
  malha(m: { cor: THREE.Material; sombra: THREE.Material }, alta: boolean) {
    const g = new THREE.BufferGeometry(); for (const [n, v, k] of [['position', this.pe, 3], ['canto', this.canto, 2], ['uv', this.tela, 2], ['tom', this.cor, 3], ['jeito', this.jeito, 4]] as const) g.setAttribute(n, new THREE.Float32BufferAttribute(v, k));
    g.computeBoundingSphere(); g.boundingSphere!.radius += 4;
    const malha = new THREE.Mesh(g, m.cor); malha.castShadow = alta; malha.receiveShadow = !alta; malha.customDepthMaterial = m.sombra; return malha;
  }
}

const cor = new THREE.Texture(), relevo = new THREE.Texture(); cor.colorSpace = THREE.SRGBColorSpace; cor.premultiplyAlpha = true; cor.anisotropy = relevo.anisotropy = 4;
let pedido: Promise<void> | null = null;
export function carregarMata(): Promise<void> {
  return pedido ??= Promise.all((['mata', 'mata-relevo'] as const).map(async (n, i) => { const im = new Image(); im.src = `${PASTA}${n}.webp`; await im.decode(); const t = i ? relevo : cor; t.image = im; t.needsUpdate = true; })).then(() => undefined, () => { pedido = null; });
}
export function materiaisDaMata(tempo: { value: number }) {
  const giro = (s: THREE.WebGLProgramParametersWithUniforms) => {
    s.uniforms.uTempo = tempo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 canto; attribute vec3 tom; attribute vec4 jeito; uniform float uTempo; varying vec3 vLugar, vTom; varying vec3 vJeito;')
      // Gira só em volta do próprio eixo: deitada para uma câmera alta, a árvore pareceria cair.
      .replace('#include <project_vertex>', `vec4 mvPosition = modelMatrix * vec4(transformed, 1.); float nvEsc = length(modelMatrix[1].xyz);
        vec3 nvLado = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]) + vec3(1e-5, 0., 0.)); float nvAlto = max(0., canto.y) / jeito.y;
        mvPosition.xyz += (nvLado * (canto.x + (sin(uTempo * .9 + jeito.x) * .02 + sin(uTempo * 2.3 + jeito.x * 2.1 + nvAlto * 3.) * .008) * nvAlto * nvAlto * jeito.y) + vec3(0., canto.y, 0.)) * nvEsc;
        vLugar = mvPosition.xyz; vTom = tom; vJeito = vec3(jeito.z, jeito.w, nvAlto); mvPosition = viewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`)
      .replace('#include <worldpos_vertex>', '#if defined(USE_SHADOWMAP) || defined(USE_ENVMAP)\nvec4 worldPosition = vec4(vLugar, 1.);\n#endif');
  };
  const m = new THREE.MeshStandardMaterial({ map: cor, roughness: .85, metalness: 0, alphaTest: .45, alphaToCoverage: true, side: THREE.DoubleSide, envMapIntensity: 1.1 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, horizonte); s.uniforms.mRelevo = { value: relevo }; giro(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLugar, vTom, vJeito; uniform sampler2D mRelevo; ${ENCONTRO_COM_A_FOTO.uso}`)
      .replace('#include <map_fragment>', `vec4 nvC = texture2D(map, vMapUv); vec2 nvD = vMapUv * 2048.; float nvM = max(0., .5 * log2(max(dot(dFdx(nvD), dFdx(nvD)), dot(dFdy(nvD), dFdy(nvD)))));
        // De longe a média come as folhas finas: devolve corpo ao recorte. A cor vem pré-multiplicada, senão o vazio preto a escurece.
        diffuseColor = vec4(diffuseColor.rgb * nvC.rgb / max(nvC.a, .02), nvC.a * (1. + nvM * .28));
        vec3 nvR = texture2D(mRelevo, vMapUv).xyz * 2. - 1.; nvR.x *= vJeito.y; diffuseColor.rgb *= vTom * vec3(.78, .98, .74) * (.72 + .5 * vJeito.z);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .94), vJeito.x * smoothstep(-.1, .5, nvR.y));`)
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normalize(nvR + vec3(0., .001, .35)) + (viewMatrix * vec4(0., .35, 0., 0.)).xyz);')
      // Folha fina deixa o sol passar quando ele está atrás.
      .replace('#include <opaque_fragment>', `#if NUM_DIR_LIGHTS > 0
        outgoingLight += diffuseColor.rgb * directionalLights[0].color * pow(max(0., dot(-normalize(vViewPosition), directionalLights[0].direction)), 3.) * .22;
        #endif
        #include <opaque_fragment>`).replace('#include <fog_fragment>', ENCONTRO_COM_A_FOTO.longe);
  };
  m.customProgramCacheKey = () => 'nv-mata-3';
  const sombra = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: cor, alphaTest: .4, side: THREE.DoubleSide });
  sombra.onBeforeCompile = giro; sombra.customProgramCacheKey = () => 'nv-mata-sombra-1';
  return { cor: m, sombra };
}
