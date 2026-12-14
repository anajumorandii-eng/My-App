/**
 * Física pura do plano inclinado, separada do canvas para rodar em teste unitário.
 *
 * Usa g = 10 m/s² e θ = 30° como caso canônico (alinhado ao resumo do capítulo:
 * bloco de 10 kg a 30° sem atrito → P = 100 N, Px = 50 N, N ≈ 86,6 N, a = 5 m/s²).
 */

export const GRAVITY = 10;
export const CANONICAL_ANGLE_DEG = 30;
export const CANONICAL_MASS_KG = 10;
export const HEAVY_MASS_KG = 20;
export const KINETIC_MU = 0.25;
export const STATIC_LOCK_MU = 0.7;

/** Duração de uma descida sem atrito no palco, em segundos. */
export const SLIDE_CYCLE_S = 3.8;
/** Duração do ciclo de inclinação na etapa 01, em segundos. */
export const TILT_CYCLE_S = 5.4;

export type InclinedScenario = 'massas' | 'atrito-estatico';

export interface InclineForces {
  massKg: number;
  angleDeg: number;
  weightN: number;
  pxN: number;
  pyN: number;
  normalN: number;
  frictionN: number;
  netForceN: number;
  accelMs2: number;
  slides: boolean;
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Calcula decomposição do peso, normal, atrito e aceleração ao longo da rampa.
 * Quando Px <= μe·N o bloco permanece em repouso (atrito estático iguala Px).
 */
export function forcesOnIncline(
  massKg: number,
  angleDeg: number,
  muStatic = 0,
  muKinetic = muStatic,
): InclineForces {
  const rad = degToRad(angleDeg);
  const weightN = massKg * GRAVITY;
  const pxN = weightN * Math.sin(rad);
  const pyN = weightN * Math.cos(rad);
  const normalN = pyN;
  const maxStaticN = muStatic * normalN;
  const slides = pxN > maxStaticN + 1e-6;
  const frictionN = slides ? muKinetic * normalN : pxN;
  const netForceN = slides ? Math.max(0, pxN - frictionN) : 0;
  const accelMs2 = netForceN / massKg;
  return { massKg, angleDeg, weightN, pxN, pyN, normalN, frictionN, netForceN, accelMs2, slides };
}

/** Ângulo crítico de escorregamento iminente: tan(θc) = μe (independe da massa). */
export function criticalAngleDeg(muStatic: number): number {
  return (Math.atan(muStatic) * 180) / Math.PI;
}

export function smoothStep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export interface SlideKinematics {
  /** Posição normalizada ao longo da rampa: 0 (topo) a 1 (base). */
  sNorm: number;
  /** Velocidade normalizada (proporcional a a·t). */
  vNorm: number;
  /** Opacidade do bloco para dissolver suavemente no fim da descida (timeline reset). */
  alpha: number;
  /** Marcas estroboscópicas em intervalos iguais de tempo Δt provando MRUV (s ∝ t²). */
  strobes: readonly number[];
}

/**
 * Cinemática de uma descida com aceleração `accelMs2` em comparação à referência
 * sem atrito (`aRef = 5 m/s²`).
 *
 * Usa timeline `reset`: o bloco acelera rampa abaixo, segura um instante na base
 * e dissolve para reaparecer no topo, nunca escorregando para cima.
 */
export function slideStateAt(accelMs2: number, elapsed: number, still: boolean): SlideKinematics {
  if (accelMs2 <= 1e-6) {
    return { sNorm: 0.24, vNorm: 0, alpha: 1, strobes: [] };
  }
  const refAccel = GRAVITY * Math.sin(degToRad(CANONICAL_ANGLE_DEG));
  // Duração física real para percorrer a mesma rampa: t ∝ 1 / √a.
  const travelS = 2.45 * Math.sqrt(refAccel / accelMs2);
  const cycleS = travelS + 1.35;
  if (still) {
    const u = 0.68;
    return {
      sNorm: u * u,
      vNorm: u * (accelMs2 / refAccel),
      alpha: 1,
      strobes: [0.22 * 0.22, 0.44 * 0.44, 0.66 * 0.66],
    };
  }
  const t = ((elapsed % cycleS) + cycleS) % cycleS;
  const holdStart = 0.25;
  const runEnd = holdStart + travelS;
  const fadeStart = runEnd + 0.55;
  if (t < holdStart) {
    return { sNorm: 0, vNorm: 0, alpha: smoothStep(t / holdStart), strobes: [] };
  }
  if (t < runEnd) {
    const u = (t - holdStart) / travelS;
    const sNorm = u * u;
    const strobes: number[] = [];
    for (const mark of [0.25, 0.5, 0.75]) {
      if (u >= mark + 0.04) strobes.push(mark * mark);
    }
    return { sNorm, vNorm: u * (accelMs2 / refAccel), alpha: 1, strobes };
  }
  if (t < fadeStart) {
    return {
      sNorm: 1,
      vNorm: accelMs2 / refAccel,
      alpha: 1,
      strobes: [0.25 * 0.25, 0.5 * 0.5, 0.75 * 0.75],
    };
  }
  const fade = 1 - smoothStep((t - fadeStart) / (cycleS - fadeStart));
  return {
    sNorm: 1,
    vNorm: 0,
    alpha: fade,
    strobes: [0.25 * 0.25, 0.5 * 0.5, 0.75 * 0.75],
  };
}

export interface InclineSceneFrameState {
  angleDeg: number;
  decompProgress: number;
  showDecomposition: boolean;
  showFrictionPad: boolean;
  frictionHeat: number;
  blocks: readonly {
    massKg: number;
    lane: number; // -1 esquerda, 0 centro, +1 direita
    sizeScale: number;
    forces: InclineForces;
    kinematics: SlideKinematics;
  }[];
}

/** Estado completo da cena de plano inclinado para cada etapa e instante. */
export function inclineSceneAt(
  phase: number,
  scenario: InclinedScenario,
  elapsed: number,
  still: boolean,
): InclineSceneFrameState {
  if (phase === 0) {
    // Etapa 01: rampa sobe suavemente de 0° a 30° e volta, mostrando P sempre vertical e N encurtando.
    let angleDeg = CANONICAL_ANGLE_DEG;
    if (!still) {
      const p = ((elapsed % TILT_CYCLE_S) + TILT_CYCLE_S) % TILT_CYCLE_S / TILT_CYCLE_S;
      const wave = p < 0.14 ? 0
        : p < 0.52 ? smoothStep((p - 0.14) / 0.38)
        : p < 0.76 ? 1
        : 1 - smoothStep((p - 0.76) / 0.24);
      angleDeg = 2 + wave * (CANONICAL_ANGLE_DEG - 2);
    }
    const forces = forcesOnIncline(CANONICAL_MASS_KG, angleDeg, 0.85, 0.85);
    return {
      angleDeg,
      decompProgress: 0,
      showDecomposition: false,
      showFrictionPad: false,
      frictionHeat: 0,
      blocks: [{
        massKg: CANONICAL_MASS_KG,
        lane: 0,
        sizeScale: 1,
        forces,
        kinematics: { sNorm: 0.42, vNorm: 0, alpha: 1, strobes: [] },
      }],
    };
  }

  if (phase === 1) {
    // Etapa 02: decomposição de P em Px (P·sen θ) e Py (P·cos θ) com projeções pulsando.
    let decompProgress = 1;
    if (!still) {
      const p = ((elapsed % 4.4) + 4.4) % 4.4 / 4.4;
      decompProgress = p < 0.12 ? 0.18
        : p < 0.52 ? 0.18 + 0.82 * smoothStep((p - 0.12) / 0.4)
        : p < 0.84 ? 1
        : 1 - 0.82 * smoothStep((p - 0.84) / 0.16);
    }
    const forces = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
    return {
      angleDeg: CANONICAL_ANGLE_DEG,
      decompProgress,
      showDecomposition: true,
      showFrictionPad: false,
      frictionHeat: 0,
      blocks: [{
        massKg: CANONICAL_MASS_KG,
        lane: 0,
        sizeScale: 1,
        forces,
        kinematics: { sNorm: 0.34, vNorm: 0, alpha: 1, strobes: [] },
      }],
    };
  }

  if (phase === 2) {
    // Etapa 03: descida acelerada sem atrito (a = g·sen 30° = 5,0 m/s²).
    const forces = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
    const kinematics = slideStateAt(forces.accelMs2, elapsed, still);
    return {
      angleDeg: CANONICAL_ANGLE_DEG,
      decompProgress: 1,
      showDecomposition: true,
      showFrictionPad: false,
      frictionHeat: 0,
      blocks: [{
        massKg: CANONICAL_MASS_KG,
        lane: 0,
        sizeScale: 1,
        forces,
        kinematics,
      }],
    };
  }

  if (phase === 3) {
    // Etapa 04: superfície áspera com atrito cinético (μc = 0,25) freando a descida.
    const forces = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0.3, KINETIC_MU);
    const kinematics = slideStateAt(forces.accelMs2, elapsed, still);
    return {
      angleDeg: CANONICAL_ANGLE_DEG,
      decompProgress: 1,
      showDecomposition: true,
      showFrictionPad: true,
      frictionHeat: still ? 0.65 : Math.min(1, 0.25 + kinematics.vNorm * 1.1),
      blocks: [{
        massKg: CANONICAL_MASS_KG,
        lane: 0,
        sizeScale: 1,
        forces,
        kinematics,
      }],
    };
  }

  // Etapa 05: comparação entre dois blocos (10 kg e 20 kg) lado a lado.
  if (scenario === 'atrito-estatico') {
    let angleDeg = CANONICAL_ANGLE_DEG;
    if (!still) {
      const p = ((elapsed % 5.0) + 5.0) % 5.0 / 5.0;
      const wave = p < 0.14 ? 0
        : p < 0.5 ? smoothStep((p - 0.14) / 0.36)
        : p < 0.8 ? 1
        : 1 - smoothStep((p - 0.8) / 0.2);
      angleDeg = 12 + wave * (CANONICAL_ANGLE_DEG - 12);
    }
    const fLight = forcesOnIncline(CANONICAL_MASS_KG, angleDeg, STATIC_LOCK_MU, STATIC_LOCK_MU);
    const fHeavy = forcesOnIncline(HEAVY_MASS_KG, angleDeg, STATIC_LOCK_MU, STATIC_LOCK_MU);
    return {
      angleDeg,
      decompProgress: 1,
      showDecomposition: true,
      showFrictionPad: true,
      frictionHeat: 0.3,
      blocks: [
        { massKg: CANONICAL_MASS_KG, lane: -1, sizeScale: 0.86, forces: fLight, kinematics: { sNorm: 0.38, vNorm: 0, alpha: 1, strobes: [] } },
        { massKg: HEAVY_MASS_KG, lane: 1, sizeScale: 1.14, forces: fHeavy, kinematics: { sNorm: 0.38, vNorm: 0, alpha: 1, strobes: [] } },
      ],
    };
  }

  // Cenário padrão: 10 kg vs 20 kg sem atrito — forças dobram, aceleração é idêntica!
  const fLight = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
  const fHeavy = forcesOnIncline(HEAVY_MASS_KG, CANONICAL_ANGLE_DEG, 0, 0);
  const kLight = slideStateAt(fLight.accelMs2, elapsed, still);
  const kHeavy = slideStateAt(fHeavy.accelMs2, elapsed, still);
  return {
    angleDeg: CANONICAL_ANGLE_DEG,
    decompProgress: 1,
    showDecomposition: true,
    showFrictionPad: false,
    frictionHeat: 0,
    blocks: [
      { massKg: CANONICAL_MASS_KG, lane: -1, sizeScale: 0.86, forces: fLight, kinematics: kLight },
      { massKg: HEAVY_MASS_KG, lane: 1, sizeScale: 1.14, forces: fHeavy, kinematics: kHeavy },
    ],
  };
}
