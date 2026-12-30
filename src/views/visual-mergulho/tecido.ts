import * as THREE from 'three';
import { DECLIVE, texturaDeRuido } from './ruido';

/**
 * A pele de tudo o que é vivo na cena.
 *
 * Um material só, com luz própria, em vez dos materiais prontos do three.js:
 * é ele que dá o contorno aceso, a translucidez e a névoa colorida que fazem
 * a peça pertencer ao lugar. Com o material padrão cada peça parecia pousada
 * sobre o fundo, como as figuras soltas no papel que a Ana Júlia recusou.
 */
export interface Ar {
  tempo: THREE.IUniform<number>; ruido: THREE.IUniform<THREE.Texture>; declive: THREE.IUniform<THREE.Texture>;
  alto: THREE.IUniform<THREE.Color>; baixo: THREE.IUniform<THREE.Color>; clarao: THREE.IUniform<THREE.Color>;
  chave: THREE.IUniform<THREE.Color>; borda: THREE.IUniform<THREE.Color>; vista: THREE.IUniform<number>;
  /** 0 aberto, 1 fechado: a passagem de um lugar a outro acontece dentro da névoa. */
  fecha: THREE.IUniform<number>;
  /** Distância da câmera ao assunto do ato. */
  foco: THREE.IUniform<number>;
  /** Direção do clarão no mundo. */
  norte: THREE.IUniform<THREE.Vector3>;
}
export const criarAr = (): Ar => ({
  tempo: { value: 0 }, ruido: { value: texturaDeRuido().ruido }, declive: { value: texturaDeRuido().declive }, alto: { value: new THREE.Color('#17414c') }, baixo: { value: new THREE.Color('#07161f') }, clarao: { value: new THREE.Color('#3f8c93') },
  chave: { value: new THREE.Color('#ffe6c4') }, borda: { value: new THREE.Color('#9fe4e0') }, vista: { value: 17 }, fecha: { value: 0 }, foco: { value: 8 }, norte: { value: new THREE.Vector3(.35, .3, -.9).normalize() },
});

export const GLSL_DO_AR = /* glsl */`
  uniform float tempo, vista, fecha, foco; uniform vec3 alto, baixo, clarao, chave, borda, norte; uniform highp sampler3D ruido;
  uniform highp sampler3D declive;
  vec4 inclina(vec3 p) { vec4 t = texture(declive, p); return vec4((t.xyz - .5019608) * ${(DECLIVE * 2).toFixed(1)}, t.w); }
  // Leitura cúbica: a textura muito ampliada mostrava os cubinhos dela no fundo.
  vec4 macia(vec3 p) {
    p = p * 48. - .5; vec3 i = floor(p), f = p - i, f2 = f * f, f3 = f2 * f, w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3;
    vec3 s0 = w0 + w1, s1 = w2 + w3, a = (i - .5 + w1 / s0) / 48., b = (i + 1.5 + w3 / s1) / 48.;
    #define LE(X, Y, Z) textureLod(ruido, vec3(X, Y, Z), 0.)
    return mix(mix(mix(LE(b.x, b.y, b.z), LE(a.x, b.y, b.z), s0.x), mix(LE(b.x, a.y, b.z), LE(a.x, a.y, b.z), s0.x), s0.y), mix(mix(LE(b.x, b.y, a.z), LE(a.x, b.y, a.z), s0.x), mix(LE(b.x, a.y, a.z), LE(a.x, a.y, a.z), s0.x), s0.y), s0.z);
  }
  vec3 corDoAr(vec3 dir) {
    vec3 c = mix(baixo, alto, smoothstep(-.75, .8, dir.y));
    float s = max(0., dot(dir, norte)); return c + clarao * (.5 * pow(s, 3.) + .35 * pow(s, 14.));
  }`;

export interface OpcoesDoTecido {
  cor: THREE.ColorRepresentation;
  /** Segunda cor, que aparece em manchas. */
  mancha?: THREE.ColorRepresentation; manchas?: number;
  /** Contorno próprio; sem ela, usa a do lugar. */
  borda?: THREE.ColorRepresentation; contorno?: number;
  /** Altura do relevo da pele e tamanho do grão (grãos por unidade). */
  relevo?: number; grao?: number;
  /** Mistura dos grãos: nuvem, calombo, fino e veio. */
  pele?: readonly [number, number, number, number];
  /** Quanto a superfície respira, em unidades, e com que frequência espacial. */
  mole?: number; onda?: number;
  /** 1 é opaco; abaixo disso o miolo some e fica o contorno. */
  opaco?: number;
  /** Brilho próprio. Acima de 1 floresce na passada final. */
  luz?: number;
  lustro?: number;
  /** Quanto o contorno se recolhe à beirada: maior, mais fino. */
  afina?: number;
  /** Vidro que grava profundidade: sem isso o foco da câmera o trata como fundo e o borra. */
  denso?: boolean;
  lado?: THREE.Side;
  /** Função GLSL `vec3 forma(vec3 p)` que deforma a peça; as normais são refeitas. */
  forma?: string;
  /** Função GLSL `vec3 mundo(vec3 w, vec3 centro)` aplicada já no espaço da cena: curva juntas muitas peças soltas, como os lipídios de uma membrana. */
  mundo?: string;
  uniforms?: Record<string, THREE.IUniform>;
  /** Trecho GLSL que ajusta `cor`, `aceso` e `alfa` no fim; recebe `vP` (objeto) e `vUv`. */
  pinta?: string;
  /** Atributos extras, declarados nos dois estágios quando preciso. */
  cabeca?: string;
  /** Morfologia: o atributo `posB`/`norB` recebe `vira` de 0 a 1. */
  morfa?: boolean;
  soma?: boolean;
  /** Escultura pintada nos vértices, sem textura: a cor vem do atributo `color` do modelo. */
  pintado?: boolean;
  /** Pintura e relevo de um modelo pronto (`orgaos.ts`): a pele vem dele, a luz e a névoa continuam sendo do lugar. */
  mapa?: THREE.Texture | null; mapaRelevo?: THREE.Texture | null;
}

const RESERVADOS = new Set('cor0 cor1 manchas propria usaPropria contorno relevo grao pele mole onda opaco luz lustro afina some vira mapa mapaRelevo V N g i1 i2 h liso gx gy hx hy dx dy r1 r2 det longe forca grad nb nv fino cor beira aceso alfa L H dif cav passa l c f dir p n q w e m semente'.split(' '));
export function tecido(ar: Ar, o: OpcoesDoTecido): THREE.ShaderMaterial {
  const vidro = (o.opaco ?? 1) < 1, pele = o.pele ?? [.35, .55, .25, 0];
  const uniforms: Record<string, THREE.IUniform> = {
    ...(ar as unknown as Record<string, THREE.IUniform>),
    cor0: { value: new THREE.Color(o.cor) }, cor1: { value: new THREE.Color(o.mancha ?? o.cor) }, manchas: { value: o.mancha ? o.manchas ?? .6 : 0 },
    propria: { value: new THREE.Color(o.borda ?? '#ffffff') }, usaPropria: { value: o.borda ? 1 : 0 }, contorno: { value: o.contorno ?? .7 },
    relevo: { value: o.relevo ?? .35 }, grao: { value: o.grao ?? .5 }, pele: { value: new THREE.Vector4(...pele) }, mole: { value: o.mole ?? 0 }, onda: { value: o.onda ?? .12 },
    opaco: { value: o.opaco ?? 1 }, luz: { value: o.luz ?? 0 }, lustro: { value: o.lustro ?? .35 }, afina: { value: o.afina ?? (vidro ? 3.4 : 2.6) }, some: { value: 0 }, vira: { value: 0 }, ...(o.mapa ? { mapa: { value: o.mapa } } : {}), ...(o.mapaRelevo ? { mapaRelevo: { value: o.mapaRelevo } } : {}), ...o.uniforms,
  };
  // Nome já usado dentro do material compila sem erro e lê o valor errado: `onda` parou o estômago, `forca` apagou o impulso do nervo.
  const choque = Object.keys(o.uniforms ?? {}).find(n => RESERVADOS.has(n)); if (choque) throw new Error(`O nome "${choque}" já é do material; use outro no uniform.`);
  const deforma = Boolean(o.forma) || (o.mole ?? 0) > 0;
  const m = new THREE.ShaderMaterial({
    uniforms, vertexColors: o.pintado ?? false, transparent: vidro || Boolean(o.soma), depthWrite: o.denso ?? (!vidro && !o.soma), side: o.lado ?? THREE.FrontSide, blending: o.soma ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: /* glsl */`
      ${GLSL_DO_AR}
      uniform float mole, onda, vira; varying vec3 vN, vM, vP, vG, vCor; varying vec2 vUv;
      ${o.morfa ? 'attribute vec3 posB, norB;' : ''} ${o.cabeca ?? ''}
      ${o.forma ?? 'vec3 forma(vec3 p) { return p; }'}
      ${o.mundo ?? ''}
      vec3 vivo(vec3 p, vec3 n, vec3 semente) { ${(o.mole ?? 0) > 0 ? 'float w = textureLod(ruido, p * onda + semente + tempo * .021, 0.).r - .5; p += n * w * mole;' : ''} return forma(p); }
      #include <skinning_pars_vertex>
      void main() {
        vec3 p = position, n = normal; vUv = uv; vCor = ${o.pintado ? 'color' : 'vec3(1.)'};
        #ifdef USE_SKINNING
          mat4 junta = bindMatrixInverse * (skinWeight.x * getBoneMatrix(skinIndex.x) + skinWeight.y * getBoneMatrix(skinIndex.y) + skinWeight.z * getBoneMatrix(skinIndex.z) + skinWeight.w * getBoneMatrix(skinIndex.w)) * bindMatrix;
          p = (junta * vec4(p, 1.)).xyz; n = normalize(mat3(junta) * n);
        #endif
        ${o.morfa ? 'p = mix(position, posB, vira); n = normalize(mix(normal, norB, vira) + 1e-4);' : ''}
        mat4 q = modelMatrix; vec3 semente = vec3(0.);
        #ifdef USE_INSTANCING
          q = modelMatrix * instanceMatrix; semente = fract(instanceMatrix[3].xyz * .37);
        #endif
        #ifdef USE_INSTANCING_COLOR
          vCor *= instanceColor;
        #endif
        vG = p;
        ${deforma ? `vec3 t1 = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.))), t2 = cross(n, t1); float e = .02;
        vec3 a = vivo(p, n, semente), b = vivo(p + t1 * e, n, semente), c = vivo(p + t2 * e, n, semente); vec3 nn = cross(b - a, c - a); n = length(nn) > 1e-9 ? normalize(nn) * sign(dot(cross(t1, t2), n)) : n; p = a;` : ''}
        vP = p; vec4 w = q * vec4(p, 1.); vN = normalize(mat3(q) * n);
        ${o.mundo ? 'vec3 w0 = mundo(w.xyz, q[3].xyz); vN = normalize(mundo(w.xyz + vN * .03, q[3].xyz) - w0); w.xyz = w0;' : ''} vM = w.xyz; vG += semente * 9.;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */`
      ${GLSL_DO_AR}
      uniform vec3 cor0, cor1, propria; uniform vec4 pele; uniform float afina, manchas, usaPropria, contorno, relevo, grao, opaco, luz, lustro, some, vira;
      varying vec3 vN, vM, vP, vG, vCor; varying vec2 vUv; ${o.mapa ? 'uniform sampler2D mapa;' : ''} ${o.mapaRelevo ? 'uniform sampler2D mapaRelevo;' : ''} ${(o.cabeca ?? '').replace(/attribute[^;]+;/g, '')}
      void main() {
        vec3 V = normalize(cameraPosition - vM), N = normalize(vN);
        // Com BackSide o three.js inverte a face, e gl_FrontFacing diz o contrário do que se vê.
        #ifdef FLIP_SIDED
          N = -N;
        #else
          if (!gl_FrontFacing) N = -N;
        #endif
        ${o.mapaRelevo ? `{
          vec3 px = dFdx(vM), py = dFdy(vM), a = cross(py, N), b = cross(N, px); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float m = max(dot(T, T), dot(B, B));
          vec3 q = texture2D(mapaRelevo, vUv).xyz * 2. - 1.; if (m > 0.) N = normalize(T * q.x / sqrt(m) + B * q.y / sqrt(m) + N * q.z);
        }` : ''}
        vec4 g = texture(ruido, vG * grao), i1 = inclina(vG * grao), i2 = inclina(vG * grao * 2.7 + .31);
        float h = dot(g, pele) + .35 * i2.w;
        vec3 liso = N, gx = dFdx(vG) * grao, gy = dFdy(vG) * grao; float hx = dot(i1.xyz, gx) + .5 * dot(i2.xyz, gx), hy = dot(i1.xyz, gy) + .5 * dot(i2.xyz, gy);
        vec3 dx = dFdx(vM), dy = dFdy(vM), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
        float longe = length(cameraPosition - vM), forca = relevo * smoothstep(46., 6., longe);
        vec3 grad = sign(det) * (hx * r1 + hy * r2); vec3 nb = abs(det) * N - forca * grad / max(grao, .001) * .5; N = length(nb) > 1e-12 ? normalize(nb) : N;
        // O contorno acompanha a forma, e só de leve o relevo: com a normal crua cada calombo ganhava risco branco.
        float nv = max(0., dot(N, V)), fino = pow(1. - max(0., dot(normalize(mix(liso, N, .3)), V)), afina);
        vec3 cor = mix(cor0, cor1, smoothstep(.36, .68, texture(ruido, vG * grao * .33 + .7).r) * manchas) * vCor${o.mapa ? ' * texture2D(mapa, vUv).rgb' : ''}; vec3 beira = mix(borda, propria, usaPropria);
        float aceso = luz, alfa = mix(opaco, 1., fino);
        { ${o.pinta ?? ''} }
        if (some > 0.) { float f = texture(ruido, vG * .22 + .13).r * .8 + g.g * .2, q = f - some * 1.15 + .02; if (q < 0.) discard; aceso += .9 * smoothstep(.05, 0., q); }
        vec3 L = normalize(vec3(-.45, .8, .55)), H = normalize(L + V);
        float dif = max(0., dot(N, L) * .62 + .38), cav = mix(1., .5 + .75 * h, min(1., relevo * 1.4));
        // Contraluz que atravessa a peça: é o que separa carne de plástico.
        float passa = pow(max(0., dot(-V, norte)), 2.) * (1. - nv) * .7;
        vec3 l = chave * dif * dif * 1.25 + corDoAr(N) * .7;
        vec3 c = cor * l * cav + cor * aceso;
        c += beira * fino * contorno * (.25 + .9 * passa + .4 * dif) * mix(.6, 1.1, cav);
        c += cor * clarao * passa * .8;
        c += chave * pow(max(0., dot(N, H)), mix(18., 90., lustro)) * lustro * .85;
        float f = 1. - exp(-pow(longe / vista, 1.7) * .69); f = max(f, fecha);
        vec3 dir = -V;
        ${o.soma ? 'gl_FragColor = vec4(c * alfa * (1. - f), 1.);' : 'gl_FragColor = vec4(mix(c, corDoAr(dir), f), alfa);'}
        if (!(gl_FragColor.r + gl_FragColor.g + gl_FragColor.b < 1e4)) gl_FragColor = vec4(corDoAr(dir), alfa);
      }`,
  });
  m.toneMapped = false; return m;
}

/** O líquido em volta: nuvens de fibra e luz que dão a volta inteira na câmera. */
export function criarMeio(ar: Ar): THREE.Mesh {
  const m = new THREE.ShaderMaterial({
    uniforms: ar as unknown as Record<string, THREE.IUniform>, side: THREE.BackSide, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */`${GLSL_DO_AR} varying vec3 d;
      void main() {
        vec3 u = normalize(d), c = corDoAr(u); float t = tempo * .004;
        // Três escalas somadas: uma só, muito ampliada, mostrava os degraus da textura.
        vec3 q = u * .5 + (texture(ruido, u * .6 + t).rgb - .5) * .16; float a = macia(q * .8 + vec3(t, -t, 0.)).r, b = macia(q * 1.7 - t).r, e = macia(q * vec3(1.6, 3.2, 1.6) + a * .3).r;
        float nuvem = a * .5 + b * .3 + e * .2; c *= .34 + 1.15 * smoothstep(.3, .72, nuvem);
        c += (clarao * .2 + alto * .15) * smoothstep(.5, .7, e * .6 + b * .4) * smoothstep(.4, .65, a);
        gl_FragColor = vec4(mix(c, corDoAr(u), fecha), 1.);
      }`,
  });
  const e = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 32), m); e.frustumCulled = false; e.renderOrder = -10; return e;
}

/**
 * Partículas em suspensão. A caixa delas acompanha a câmera e dá a volta: a
 * vista nunca chega à borda, e as que passam perto viram discos desfocados.
 */
export function criarPoeira(ar: Ar, n = 520, caixa = 26): THREE.Points {
  const r = sorteioFixo(), p = new Float32Array(n * 3), q = new Float32Array(n * 2), g = new THREE.BufferGeometry();
  for (let i = 0; i < n; i++) { p.set([r() * caixa, r() * caixa, r() * caixa], i * 3); q.set([r(), r()], i * 2); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('a', new THREE.BufferAttribute(q, 2));
  const m = new THREE.ShaderMaterial({
    uniforms: { ...(ar as unknown as Record<string, THREE.IUniform>), caixa: { value: caixa }, tela: { value: 900 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: /* glsl */`${GLSL_DO_AR} uniform float caixa, tela; attribute vec2 a; varying float v; varying float b;
      void main() {
        vec3 p = position + vec3(sin(tempo * .11 + a.x * 40.), tempo * (.02 + a.y * .05), cos(tempo * .09 + a.y * 50.)) * vec3(.6, 1., .6);
        p = mod(p - cameraPosition + caixa * .5, caixa) - caixa * .5; float l = length(p); vec4 w = viewMatrix * vec4(p + cameraPosition, 1.);
        gl_Position = projectionMatrix * w; float perto = smoothstep(3.6, .7, l); b = perto;
        gl_PointSize = clamp((.018 + .05 * a.x * a.x) * tela / max(.4, l) * (1. + 2.4 * perto), 1.2, 90.);
        v = (.12 + .5 * a.y * a.y) * smoothstep(caixa * .5, caixa * .22, l) * mix(1., .22, perto) * smoothstep(.25, .9, l) * (1. - fecha);
      }`,
    fragmentShader: /* glsl */`${GLSL_DO_AR} varying float v, b; void main() { float r = length(gl_PointCoord - .5) * 2., k = mix(exp(-r * r * 4.5), smoothstep(1., .82, r) * (.65 + .35 * r), b); if (r > 1.) discard; gl_FragColor = vec4((clarao * .7 + chave * .35) * k * v, 1.); }`,
  });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
}
function sorteioFixo() { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
