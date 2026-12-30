import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/**
 * A passada final da imagem: sombra de contato, foco, brilho e revelação.
 *
 * Sem ela as peças pareciam pousadas sobre o chão, e tudo aparecia na mesma
 * nitidez, da mão ao morro. É isso que o olho lê como maquete.
 */
const vertice = 'varying vec2 q; void main() { q = uv; gl_Position = vec4(position.xy, 0., 1.); }';
/** Curva de filme (Narkowicz). A inversa mora em `materia.ts`: a foto do fundo já vem revelada. */
const LONGE = 'uniform float perto, longe; float z(float d) { return perto * longe / (longe - d * (longe - perto)); }';

const passada = (uniforms: Record<string, THREE.IUniform>, fragmentShader: string) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, vertexShader: vertice, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false }));

export interface Imagem { medir(l: number, a: number): void; desenhar(cena: THREE.Scene, camera: THREE.PerspectiveCamera, o: { foco: number; dentro: boolean; tempo: number; ar: THREE.Color; une: number; /** Peças que flutuam não encostam em nada: sem a sombra de contato. */ semContato?: boolean; abre?: number }): void; leve: boolean; destruir(): void }

export function criarImagem(renderer: THREE.WebGLRenderer): Imagem {
  const meio = { type: THREE.HalfFloatType, depthBuffer: false } as const;
  const cor = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const sombraA = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }), sombraB = sombraA.clone(), brilhoA = new THREE.WebGLRenderTarget(4, 4, meio), brilhoB = brilhoA.clone();
  const lentes = { perto: { value: .3 }, longe: { value: 150 }, tan: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() } };
  const oclusao = passada({ ...lentes, prof: { value: cor.depthTexture } }, `varying vec2 q; uniform sampler2D prof; uniform vec2 tan, px; ${LONGE}
    // Alinha ao texel da profundidade: a meia resolução cai na quina de quatro e o arredondamento riscava faixas no mapa.
    vec3 p(vec2 u) { u = (floor(u / (px * .5) + .25) + .5) * px * .5; float d = z(texture2D(prof, u).r); return vec3((u * 2. - 1.) * tan * d, -d); }
    void main() {
      vec3 c = p(q); if (c.z < -60.) { gl_FragColor = vec4(1.); return; }
      // A normal sai do vizinho mais próximo em profundidade: na borda, a do outro lado mentiria.
      vec3 a = p(q + vec2(px.x, 0.)) - c, b = c - p(q - vec2(px.x, 0.)), d = p(q + vec2(0., px.y)) - c, e = c - p(q - vec2(0., px.y));
      vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(d.z) < abs(e.z) ? d : e));
      float giro = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.283, soma = 0.;
      for (int i = 0; i < 12; i++) {
        float r = (float(i) + .5) / 12., t = giro + float(i) * 2.399; vec2 u = q + vec2(cos(t), sin(t)) * r * r * .55 / (tan * -c.z * 2.);
        vec3 v = p(u) - c; float l = length(v); soma += max(0., dot(n, v) / (l + .001) - .1 - .004 * -c.z - .02 / (l + .02) * .1) * smoothstep(.75, .1, l);
      }
      gl_FragColor = vec4(vec3(pow(clamp(1. - soma / 12. * 2.1, 0., 1.), 1.3)), 1.);
    }`);
  const alisar = passada({ ...lentes, prof: { value: cor.depthTexture }, t: { value: sombraA.texture } }, `varying vec2 q; uniform sampler2D prof, t; uniform vec2 px; ${LONGE}
    void main() { float c = z(texture2D(prof, q).r), s = 0., k = 0.; for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 u = q + (vec2(x, y) + .5) * px; float w = 1. / (.02 + abs(z(texture2D(prof, u).r) - c)); s += texture2D(t, u).r * w; k += w; } gl_FragColor = vec4(vec3(s / k), 1.); }`);
  const borrar = passada({ t: { value: cor.texture }, passo: { value: new THREE.Vector2() }, corte: { value: 0 } }, `varying vec2 q; uniform sampler2D t; uniform vec2 passo; uniform float corte;
    void main() { vec3 s = vec3(0.); float k = 0.; for (int i = -4; i <= 4; i++) { float w = exp(-float(i * i) / 9.); vec3 c = min(texture2D(t, q + passo * float(i)).rgb, vec3(6.)); s += (corte > 0. ? c * smoothstep(corte, corte * 2.2, max(c.r, max(c.g, c.b))) : c) * w; k += w; } gl_FragColor = vec4(s / k, 1.); }`);
  const revelar = passada({ ...lentes, t: { value: cor.texture }, prof: { value: cor.depthTexture }, oc: { value: sombraB.texture }, brilho: { value: brilhoA.texture }, foco: { value: 9 }, abre: { value: 1 }, tempo: { value: 0 }, simples: { value: 0 }, solto: { value: 0 }, ar: { value: new THREE.Color() }, une: { value: 0 } }, `varying vec2 q; uniform sampler2D t, prof, oc, brilho; uniform vec2 px; uniform vec3 ar; uniform float foco, abre, tempo, simples, solto, une; ${LONGE}
    float borra(float d) { return clamp((abs(d - foco) - foco * .34) / d, 0., 1.) * abre; }
    vec3 filme(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    vec3 le(vec2 u) { vec3 c = texture2D(t, u).rgb; if (!(c.r + c.g + c.b >= 0.)) return vec3(0.); return min(texture2D(t, u).rgb, vec3(12.)) * mix(1., texture2D(oc, u).r, (1. - simples) * (1. - solto)); }
    void main() {
      float d = z(texture2D(prof, q).r), c = borra(d); vec3 s = le(q); float k = 1.;
      if (simples < .5) for (int i = 1; i < 18; i++) {
        float r = sqrt(float(i) / 18.), a = float(i) * 2.399; vec2 u = q + vec2(cos(a), sin(a)) * r * 3.4 * px;
        // Quem está nítido não escorre para dentro do desfoque de trás.
        float dv = z(texture2D(prof, u).r), w = smoothstep(r - .25, r + .05, dv > d ? min(c, borra(dv)) : borra(dv)); s += le(u) * w; k += w;
      }
      s = s / k + texture2D(brilho, q).rgb * .38;
      // Ar entre a câmera e o fundo: clareia e aproxima da cor da luz o que está longe.
      s = mix(s, ar * (.55 + .5 * q.y), une * (d > 100. ? .2 : .42 * (1. - exp(-max(0., d - foco * 1.1) / 24.)))); s = filme(s * (1. + une * .12));
      vec2 v = (q - .5) * vec2(1.05, .9); s *= 1. - dot(v, v) * mix(.42, .16, une);
      s = pow(s, vec3(1. / 2.2)); s = mix(s, s * s * (3. - 2. * s), mix(.22, .1, une));
      // Uma luz só para a cena inteira: tira o excesso de cor de cada peça e puxa tudo para a sombra e a luz do ato.
      float lu = dot(s, vec3(.3, .59, .11)); vec3 a = pow(ar / max(ar.r, max(ar.g, ar.b)), vec3(1. / 2.2)); vec3 tom = mix(a * a * lu * 1.02, mix(vec3(lu), a, .5), lu); s = mix(s, mix(vec3(lu), s, .86), une); s = mix(s, tom, une * .2);
      s += (fract(sin(dot(gl_FragCoord.xy + fract(tempo) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) * .018;
      gl_FragColor = vec4(s, 1.);
    }`);
  const u = (p: FullScreenQuad) => (p.material as THREE.ShaderMaterial).uniforms;
  const eu: Imagem = {
    leve: false,
    medir(l, a) {
      const L = Math.max(4, Math.round(l)), A = Math.max(4, Math.round(a)); cor.setSize(L, A); for (const s of [sombraA, sombraB]) s.setSize(L >> 1, A >> 1); for (const b of [brilhoA, brilhoB]) b.setSize(L >> 2, A >> 2); lentes.px.value.set(1 / L, 1 / A);
    },
    desenhar(cena, camera, o) {
      lentes.perto.value = camera.near; lentes.longe.value = camera.far; const tg = Math.tan(camera.fov * Math.PI / 360); lentes.tan.value.set(tg * camera.aspect, tg);
      renderer.setRenderTarget(cor); renderer.clear(); renderer.render(cena, camera);
      const passa = (p: FullScreenQuad, alvo: THREE.WebGLRenderTarget | null) => { renderer.setRenderTarget(alvo); p.render(renderer); };
      if (!eu.leve && !o.semContato) { lentes.px.value.multiplyScalar(2); passa(oclusao, sombraA); passa(alisar, sombraB); lentes.px.value.multiplyScalar(.5); }
      const b = u(borrar), q = lentes.px.value; b.t.value = cor.texture; b.corte.value = 1.5; b.passo.value.set(q.x * 4, 0); passa(borrar, brilhoB); b.t.value = brilhoB.texture; b.corte.value = 0; b.passo.value.set(0, q.y * 7); passa(borrar, brilhoA); b.t.value = brilhoA.texture; b.passo.value.set(q.x * 9, 0); passa(borrar, brilhoB); b.t.value = brilhoB.texture; b.passo.value.set(0, q.y * 13); passa(borrar, brilhoA);
      const r = u(revelar); r.foco.value = o.foco; r.abre.value = o.abre ?? (o.dentro ? .55 : 1); r.solto.value = o.semContato ? 1 : 0; r.tempo.value = o.tempo; r.simples.value = eu.leve ? 1 : 0; r.ar.value.copy(o.ar); r.une.value = o.une; passa(revelar, null);
    },
    destruir() { for (const x of [cor, sombraA, sombraB, brilhoA, brilhoB]) x.dispose(); cor.depthTexture?.dispose(); for (const p of [oclusao, alisar, borrar, revelar]) p.dispose(); },
  };
  return eu;
}
