import * as THREE from 'three';

/**
 * Material líquido de sangue do coração 3D.
 *
 * Mantém cor volumétrica (núcleo profundo e borda translúcida) com ondulação
 * orgânica contida e brilho acetinado úmido, sem a distorção excessiva nem o
 * recorte especular rígido que fazia as câmaras parecerem plástico amassado.
 */
export type BloodType = 'venous' | 'arterial';
export type BloodMode = 'stream' | 'chamber';

const BLOOD_PALETTES: Record<BloodType, { core: string; mid: string; edge: string; specularTint: string }> = {
  venous: { core: '#0d1d4d', mid: '#1d4396', edge: '#4a7fe0', specularTint: '#e8f1ff' },
  arterial: { core: '#54060b', mid: '#a8121b', edge: '#e02d36', specularTint: '#fff2f2' },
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
  float amp = 0.58;
  for (int i = 0; i < 3; i++) {
    value += amp * snoise(p);
    p = p * 1.95 + vec3(11.3, -7.8, 4.9);
    amp *= 0.45;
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

  float around = uv.y * 6.2832;
  vec3 flowCoord = (uMode < 0.5)
    ? vec3(uv.x * 5.5 - uTime * 2.1, cos(around) * 0.75, sin(around) * 0.75 + uTime * 0.16)
    : pos * uChamberScale - uDrift + vec3(0.0, 0.0, uTime * 0.28);

  float organicWave = fbm(flowCoord);
  float secondaryBlob = snoise(flowCoord * 1.6 + vec3(3.1, -1.9, uTime * 0.42));
  float radialMod = 1.0;

  if (uMode < 0.5) {
    float bolus = pow(sin(uv.x * 13.0 - uTime * 4.0) * 0.5 + 0.5, 1.4);
    float ends = mix(0.28, 1.0, smoothstep(0.0, 0.16, uv.x) * smoothstep(0.0, 0.16, 1.0 - uv.x));
    float front = 1.0 - smoothstep(uHead - 0.12, uHead, uv.x);
    float body = uRate * ends * front;
    vec3 axis = pos - nrm * uRadius;
    float disp = (organicWave * 0.65 + secondaryBlob * 0.35) * uDisplacementScale;
    float swell = (bolus - 0.35) * uDisplacementScale * (1.1 + uPulse * 0.7);
    pos = axis + nrm * max(0.0, (uRadius + disp + swell) * body);
    radialMod = body * (0.72 + 0.28 * bolus);
  } else {
    // Deslocamento suave para o sangue permanecer estritamente dentro da cavidade
    // sem atravessar as paredes das veias cavas nem do teto atrial.
    float swell = 1.0 + uPulse * 0.04;
    float disp = (organicWave * 0.7 + secondaryBlob * 0.3) * uDisplacementScale * (1.0 + uPulse * 0.35);
    pos = pos * swell + nrm * disp;
    radialMod = clamp(0.7 + organicWave * 0.25, 0.35, 1.0);
  }

  vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPosition.xyz;
  // Normal corrigida para escalas não uniformes das câmaras.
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

vec3 computeLiquidNormal(vec3 baseNormal, vec3 coord, float strength) {
  float eps = 0.08;
  vec3 p = coord * 1.15 + vec3(0.0, 0.0, uTime * 0.38);
  float n0 = fbm(p);
  vec3 grad = vec3(
    fbm(p + vec3(eps, 0.0, 0.0)) - n0,
    fbm(p + vec3(0.0, eps, 0.0)) - n0,
    fbm(p + vec3(0.0, 0.0, eps)) - n0
  ) / eps;
  return normalize(baseNormal - (grad - baseNormal * dot(grad, baseNormal)) * strength);
}

// Brilho úmido suave sem o recorte duro de plástico amassado.
float softWetSpecular(vec3 N, vec3 V, vec3 L, float sharpness) {
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), sharpness);
  return spec * 0.42 + smoothstep(0.45, 0.82, spec) * 0.32;
}

void main() {
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 baseN = normalize(vNormalWorld);
  if (!gl_FrontFacing) baseN = -baseN;

  float alphaMask = 1.0;
  if (uMode < 0.5) {
    alphaMask = 1.0 - smoothstep(uHead - 0.06, uHead, vUv.x);
    if (alphaMask < 0.01) discard;
  } else {
    // Suaviza o contorno rasante do volume de sangue na câmara para fundir
    // naturalmente com a parede interna escura, sem aspecto de esfera solta.
    alphaMask = smoothstep(0.06, 0.44, max(dot(baseN, V), 0.0));
  }

  vec3 N = computeLiquidNormal(baseN, vFlowCoord, uRippleIntensity);

  vec3 keyLightDir = normalize(vec3(-0.35, 0.78, 0.72));
  vec3 fillLightDir = normalize(vec3(0.65, 0.25, 0.65));
  vec3 rimLightDir = normalize(vec3(0.18, -0.45, -0.82));
  float keyDiff = max(dot(N, keyLightDir), 0.0);
  float fillDiff = max(dot(N, fillLightDir), 0.0);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);
  float internalSwirl = snoise(vFlowCoord * 1.8) * 0.5 + 0.5;
  vec3 baseColor = mix(uCoreColor, uMidColor, clamp(keyDiff * 0.72 + internalSwirl * 0.28, 0.0, 1.0));
  baseColor = mix(baseColor, uEdgeColor, clamp(fresnel * uEdgeMix + (1.0 - vThickness) * 0.22, 0.0, 1.0));
  baseColor += uEdgeColor * pow(clamp(dot(V, -keyLightDir + N * 0.4), 0.0, 1.0), 3.0) * 0.22;

  float specKey = softWetSpecular(N, V, keyLightDir, 96.0);
  float specFill = softWetSpecular(N, V, fillLightDir, 64.0) * 0.35;
  float specRim = softWetSpecular(N, V, rimLightDir, 56.0) * 0.22;
  float sheen = pow(max(dot(N, normalize(keyLightDir + V)), 0.0), 20.0) * 0.14;
  vec3 specularColor = uSpecularTint * (specKey + specFill + specRim) + uEdgeColor * sheen;
  vec3 envBounce = uAmbientBounce * fresnel * 0.12 + uMidColor * fillDiff * 0.18;

  vec3 finalColor = baseColor + envBounce + specularColor;
  finalColor = finalColor / (finalColor + vec3(0.38)) * 1.24;
  gl_FragColor = vec4(finalColor, uOpacity * alphaMask);
}
`;

export function createBloodFluidMaterial(type: BloodType, mode: BloodMode, displacementScale: number, rippleIntensity = 0.18) {
  const palette = BLOOD_PALETTES[type];
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: mode === 'stream',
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
      uChamberScale: { value: 0.72 },
      uEdgeMix: { value: mode === 'chamber' ? 0.18 : 0.65 },
      uOpacity: { value: mode === 'chamber' ? 0.88 : 0.94 },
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
    case 'filling': return { speed: 1.1, pulse: 0.4 + 0.25 * Math.sin(progress * Math.PI) };
    case 'contraction': return { speed: 1.35, pulse: 0.88 };
    case 'ejection': return { speed: 2.25, pulse: Math.sin(progress * Math.PI) };
    default: return { speed: 0.55, pulse: 0.15 };
  }
}
