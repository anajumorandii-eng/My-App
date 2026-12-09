import * as THREE from 'three';

/**
 * Sangue líquido do coração 3D. Substitui o material físico anterior, que a
 * Ana Júlia leu como "plástico": aqui a cor é de volume (núcleo escuro, borda
 * translúcida), a normal ondula com ruído que corre com o fluxo e o reflexo é
 * uma poça branca recortada, como o clearcoat molhado da referência.
 */
export type BloodType = 'venous' | 'arterial';
export type BloodMode = 'stream' | 'chamber';

const BLOOD_PALETTES: Record<BloodType, { core: string; mid: string; edge: string; specularTint: string }> = {
  // Azul medido na referência (meio ≈ #385DA4): a cena usa azul para o sangue
  // com menos O₂, como a legenda e a animação que a Ana Júlia escolheu.
  venous: { core: '#0b1638', mid: '#1f3c8a', edge: '#4f7cca', specularTint: '#f5f8ff' },
  arterial: { core: '#5c0408', mid: '#a80c14', edge: '#e3242b', specularTint: '#ffffff' },
};

const SIMPLEX_NOISE_GLSL = /* glsl */ `
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm(vec3 p) {
  float value = 0.0;
  float amp = 0.55;
  for (int i = 0; i < 3; i++) {
    value += amp * snoise(p);
    p = p * 2.08 + vec3(13.7, -9.2, 5.4);
    amp *= 0.48;
  }
  return value;
}
`;

const VERTEX_SHADER = /* glsl */ `
${SIMPLEX_NOISE_GLSL}
uniform float uTime;
uniform float uDisplacementScale;
uniform float uPulse;
uniform float uMode;
uniform float uHead;
uniform float uRate;
uniform float uRadius;
uniform vec3 uDrift;
uniform float uChamberScale;

varying vec3 vWorldPos;
varying vec3 vNormalWorld;
varying vec3 vFlowCoord;
varying vec2 vUv;
varying float vThickness;

void main() {
  vUv = uv;
  vec3 pos = position;
  vec3 nrm = normalize(normal);

  // Em volta do jato a coordenada é um círculo: com uv.y direto, a costura
  // em uv.y = 0/1 aparecia como uma risca ao longo do tubo.
  float around = uv.y * 6.2832;
  vec3 flowCoord = (uMode < 0.5)
    ? vec3(uv.x * 7.0 - uTime * 1.8, cos(around) * .9, sin(around) * .9 + uTime * .2)
    : pos * uChamberScale - uDrift + vec3(0.0, 0.0, uTime * 0.35);

  float organicWave = fbm(flowCoord);
  float secondaryBlob = snoise(flowCoord * 1.9 + vec3(4.1, -2.3, uTime * 0.6));
  float radialMod = 1.0;

  if (uMode < 0.5) {
    // O jato engrossa com a abertura da valva (uRate) e tem frente arredondada.
    float bolus = pow(sin(uv.x * 16.0 - uTime * 4.2) * 0.5 + 0.5, 1.6);
    float ends = mix(.35, 1.0, smoothstep(0.0, .14, uv.x) * smoothstep(0.0, .14, 1.0 - uv.x));
    float front = 1.0 - smoothstep(uHead - 0.1, uHead, uv.x);
    float body = uRate * ends * front;
    vec3 axis = pos - nrm * uRadius;
    float disp = (organicWave * 0.65 + secondaryBlob * 0.35) * uDisplacementScale;
    float swell = (bolus - 0.35) * uDisplacementScale * (1.2 + uPulse * 0.9);
    pos = axis + nrm * max(0.0, (uRadius + disp + swell) * body);
    radialMod = body * (0.7 + 0.3 * bolus);
  } else {
    float swell = 1.0 + uPulse * 0.08;
    float disp = (organicWave * 0.7 + secondaryBlob * 0.3) * uDisplacementScale * (1.0 + uPulse * 0.6);
    pos = pos * swell + nrm * disp;
    radialMod = clamp(0.65 + organicWave * 0.35, 0.2, 1.0);
  }

  vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPosition.xyz;
  // As câmaras têm escala não uniforme: com mat3(modelMatrix) a normal saía
  // torta (até ~47° nos ventrículos) e luz, borda e reflexo erravam o lugar.
  // A normalMatrix corrige a escala; a rotação inversa da vista leva o
  // resultado de volta ao espaço do mundo, onde a iluminação é calculada.
  vNormalWorld = normalize((vec4(normalMatrix * nrm, 0.0) * viewMatrix).xyz);
  vFlowCoord = flowCoord;
  vThickness = radialMod;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const FRAGMENT_SHADER = /* glsl */ `
${SIMPLEX_NOISE_GLSL}
uniform float uTime;
uniform float uRippleIntensity;
uniform float uOpacity;
uniform float uMode;
uniform float uHead;
uniform float uEdgeMix;
uniform vec3 uCoreColor;
uniform vec3 uMidColor;
uniform vec3 uEdgeColor;
uniform vec3 uSpecularTint;
uniform vec3 uAmbientBounce;

varying vec3 vWorldPos;
varying vec3 vNormalWorld;
varying vec3 vFlowCoord;
varying vec2 vUv;
varying float vThickness;

// Normal ondulada pelo gradiente do ruído, projetado no plano da superfície.
vec3 computeLiquidNormal(vec3 baseNormal, vec3 coord, float strength) {
  float eps = 0.06;
  vec3 p = coord * 1.45 + vec3(0.0, 0.0, uTime * 0.55);
  float n0 = fbm(p);
  vec3 grad = vec3(fbm(p + vec3(eps, 0.0, 0.0)) - n0, fbm(p + vec3(0.0, eps, 0.0)) - n0, fbm(p + vec3(0.0, 0.0, eps)) - n0) / eps;
  return normalize(baseNormal - (grad - baseNormal * dot(grad, baseNormal)) * strength);
}

// Reflexo de estúdio com a "poça" branca recortada do clearcoat molhado.
float wetSpecular(vec3 N, vec3 V, vec3 L, float sharpness, float glossyCutoff) {
  float spec = pow(max(dot(N, normalize(L + V)), 0.0), sharpness);
  return spec * 0.55 + smoothstep(glossyCutoff, glossyCutoff + 0.14, spec) * 0.95;
}

void main() {
  float alphaMask = 1.0;
  if (uMode < 0.5) {
    alphaMask = 1.0 - smoothstep(uHead - 0.05, uHead, vUv.x);
    if (alphaMask < 0.01) discard;
  }

  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 baseN = normalize(vNormalWorld);
  if (!gl_FrontFacing) baseN = -baseN;
  vec3 N = computeLiquidNormal(baseN, vFlowCoord, uRippleIntensity);

  // Luzes fixas de estúdio: o brilho molhado não depende das luzes da cena.
  vec3 keyLightDir = normalize(vec3(0.45, 0.82, 0.65));
  vec3 fillLightDir = normalize(vec3(-0.75, 0.35, 0.55));
  vec3 rimLightDir = normalize(vec3(0.15, -0.55, -0.80));
  float keyDiff = max(dot(N, keyLightDir), 0.0);
  float fillDiff = max(dot(N, fillLightDir), 0.0);

  // Centro escuro (líquido fundo) e borda acesa (líquido fino, translúcido).
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);
  float internalSwirl = snoise(vFlowCoord * 2.2) * 0.5 + 0.5;
  vec3 baseColor = mix(uCoreColor, uMidColor, clamp(keyDiff * 0.75 + internalSwirl * 0.25, 0.0, 1.0));
  baseColor = mix(baseColor, uEdgeColor, clamp(fresnel * uEdgeMix + (1.0 - vThickness) * 0.25, 0.0, 1.0));
  baseColor += uEdgeColor * pow(clamp(dot(V, -keyLightDir + N * 0.45), 0.0, 1.0), 3.0) * 0.35;

  float specKey = wetSpecular(N, V, keyLightDir, 190.0, 0.32);
  float specFill = wetSpecular(N, V, fillLightDir, 130.0, 0.42) * 0.55;
  float specRim = wetSpecular(N, V, rimLightDir, 90.0, 0.50) * 0.35;
  float sheen = pow(max(dot(N, normalize(keyLightDir + V)), 0.0), 28.0) * 0.18;
  vec3 specularColor = uSpecularTint * (specKey + specFill + specRim) + uEdgeColor * sheen;
  vec3 envBounce = uAmbientBounce * fresnel * 0.18 + uMidColor * fillDiff * 0.16;

  vec3 finalColor = baseColor + envBounce + specularColor;
  finalColor = finalColor / (finalColor + vec3(0.32)) * 1.28;
  gl_FragColor = vec4(finalColor, uOpacity * alphaMask);
}
`;

export function createBloodFluidMaterial(type: BloodType, mode: BloodMode, displacementScale: number, rippleIntensity = .42) {
  const palette = BLOOD_PALETTES[type];
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uDisplacementScale: { value: displacementScale },
      uRippleIntensity: { value: rippleIntensity },
      uPulse: { value: 0 },
      uMode: { value: mode === 'chamber' ? 1 : 0 },
      uHead: { value: mode === 'chamber' ? 2 : 0 },
      uRate: { value: mode === 'chamber' ? 1 : 0 },
      uRadius: { value: 0 },
      uDrift: { value: new THREE.Vector3() },
      // O volume da câmara é uma esfera de raio 1 escalada na cena: nesta
      // escala cabem poucas ondas largas, e não um granulado.
      uChamberScale: { value: .55 },
      // A câmara é vista de lado em boa parte da superfície: com a borda tão
      // acesa quanto a do jato, ela clareava inteira.
      uEdgeMix: { value: mode === 'chamber' ? .38 : .78 },
      uOpacity: { value: .96 },
      uCoreColor: { value: new THREE.Color(palette.core) },
      uMidColor: { value: new THREE.Color(palette.mid) },
      uEdgeColor: { value: new THREE.Color(palette.edge) },
      uSpecularTint: { value: new THREE.Color(palette.specularTint) },
      uAmbientBounce: { value: new THREE.Color('#f4ede1') },
    },
  });
}

/**
 * Velocidade do líquido e pulsação por fase do ciclo: devagar no
 * relaxamento, mais rápido no enchimento e mais ainda na ejeção.
 */
export function bloodPhaseProfile(phase: string, progress: number) {
  switch (phase) {
    case 'filling': return { speed: 1.05, pulse: .45 + .25 * Math.sin(progress * Math.PI) };
    case 'contraction': return { speed: 1.35, pulse: .85 };
    case 'ejection': return { speed: 2.15, pulse: Math.sin(progress * Math.PI) };
    default: return { speed: .55, pulse: .15 };
  }
}
