import type { TemaDaCena } from './immersiveStage';
import {
  lerpPos,
  type Atom3D, type Bond3D, type ChemistrySceneSnapshot, type CurvedArrow3D, type SceneTag3D,
} from './chemistry3d';
import { vAdd, type Vec3 } from './physics3d';
import { smoothStep } from './inclinedPlanePhysics';

/**
 * Modelo molecular 3D e coreografia de reação da Esterificação e Saponificação
 * (`summary-quimica-acidos-graxos-e-esterificacao`).
 *
 * Mantém estequiometria exata (4 C, 3 O, 10 H na esterificação) e rastreamento
 * isotópico verdadeiro: o oxigênio da água vem do –OH do ácido carboxílico,
 * enquanto o oxigênio da ponte éster vem do álcool.
 */

export type EsterificationScenario = 'esterificacao' | 'saponificacao';

export const REACTION_CYCLE_S = 5.4;
export const ATTACK_CYCLE_S = 4.6;

/** Progresso de quebra/formação das ligações (usado tanto no desenho quanto nos testes). */
export interface EsterificationReactionMetrics {
  /** 0 = reagentes separados; 1 = ataque em contato. */
  approach: number;
  /** 0 = C–OH do ácido e O–H do álcool intactos; 1 = ambos rompidos e C–O do éster formado. */
  condensation: number;
  /** 0 = H₂O ainda junto ao sítio; 1 = H₂O já afastada no meio. */
  waterDeparture: number;
  /** 0 = éster intacto; 1 = clivado em carboxilato (sabão) + álcool. */
  saponificationCleavage: number;
  /** Opacidade global para dissolve suave no `reset`. */
  alpha: number;
}

export function reactionMetricsAt(
  phase: number,
  scenario: EsterificationScenario,
  elapsed: number,
  still: boolean,
): EsterificationReactionMetrics {
  if (phase === 0) {
    return { approach: 0, condensation: 0, waterDeparture: 0, saponificationCleavage: 0, alpha: 1 };
  }
  if (phase === 1) {
    if (still) {
      return { approach: 0.88, condensation: 0, waterDeparture: 0, saponificationCleavage: 0, alpha: 1 };
    }
    const p = ((elapsed % ATTACK_CYCLE_S) + ATTACK_CYCLE_S) % ATTACK_CYCLE_S / ATTACK_CYCLE_S;
    const approach = p < 0.14 ? 0.08
      : p < 0.52 ? 0.08 + 0.92 * smoothStep((p - 0.14) / 0.38)
      : p < 0.78 ? 1
      : 1 - 0.92 * smoothStep((p - 0.78) / 0.22);
    return { approach, condensation: 0, waterDeparture: 0, saponificationCleavage: 0, alpha: 1 };
  }
  if (phase === 2 || (phase === 4 && scenario === 'esterificacao')) {
    if (still) {
      return { approach: 1, condensation: 1, waterDeparture: 0.85, saponificationCleavage: 0, alpha: 1 };
    }
    const u = ((elapsed % REACTION_CYCLE_S) + REACTION_CYCLE_S) % REACTION_CYCLE_S / REACTION_CYCLE_S;
    const approach = smoothStep(u / 0.2);
    const condensation = smoothStep((u - 0.2) / 0.36);
    const waterDeparture = smoothStep((u - 0.52) / 0.32);
    const alpha = u < 0.06 ? smoothStep(u / 0.06) : u > 0.88 ? 1 - smoothStep((u - 0.88) / 0.12) : 1;
    return { approach, condensation, waterDeparture, saponificationCleavage: 0, alpha };
  }
  if (phase === 3) {
    return { approach: 1, condensation: 1, waterDeparture: 1, saponificationCleavage: 0, alpha: 1 };
  }
  // Etapa 05 — Saponificação (clivagem básica do éster em sabão + álcool).
  if (still) {
    return { approach: 1, condensation: 1, waterDeparture: 1, saponificationCleavage: 0.9, alpha: 1 };
  }
  const u = ((elapsed % REACTION_CYCLE_S) + REACTION_CYCLE_S) % REACTION_CYCLE_S / REACTION_CYCLE_S;
  const saponificationCleavage = smoothStep((u - 0.22) / 0.42);
  const alpha = u < 0.06 ? smoothStep(u / 0.06) : u > 0.88 ? 1 - smoothStep((u - 0.88) / 0.12) : 1;
  return { approach: 1, condensation: 1, waterDeparture: 1, saponificationCleavage, alpha };
}

const shift = (p: Vec3, dx: number, dy: number, dz = 0): Vec3 => vAdd(p, [dx, dy, dz]);

/** Constrói o snapshot 3D completo de átomos, ligações, setas e legendas para o quadro atual. */
export function esterificationSceneAt(
  phase: number,
  scenario: EsterificationScenario,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const m = reactionMetricsAt(phase, scenario, elapsed, still);
  const breath = still ? 0 : Math.sin(elapsed * 1.35) * 2.2;

  const waterGlowColor = tema === 'noite' ? '#f6c366' : '#c97b14';
  const alcoholRingColor = tema === 'noite' ? '#7ce3c6' : '#1b7a5e';
  const attackArrowColor = tema === 'noite' ? '#91e6be' : '#1f7a53';
  const soapTagColor = tema === 'noite' ? '#c9b3ff' : '#5e3ba6';
  const accentText = tema === 'noite' ? '#f2b788' : '#8c4519';
  const subtleText = tema === 'noite' ? '#d8e3e0' : '#4a3f33';

  // Pontos de enquadramento fixos para evitar zoom/salto enquanto as moléculas se aproximam e a água sobe.
  const boundsPoints: Vec3[] = [
    [-112, -46, -24],
    [118, -46, 24],
    [-112, 86, 24],
    [118, 86, -24],
  ];

  // ── Caso especial: Saponificação (Etapa 05, cenário alternativo) ──
  if (phase === 4 && scenario === 'saponificacao') {
    const cl = m.saponificationCleavage;
    const attackApproach = still ? 1 : smoothStep(((elapsed % REACTION_CYCLE_S) / REACTION_CYCLE_S) / 0.24);
    const leftDrift = -cl * 14;
    const rightDrift = cl * 38;
    const baseY = -10;

    // Fragmento carboxilato (CH₃–COO⁻) que vira sabão.
    const cMe: Vec3 = [-78 + leftDrift, baseY - 12, 4];
    const cCarb: Vec3 = [-42 + leftDrift, baseY + 2, 0];
    const oCarb: Vec3 = [-32 + leftDrift, baseY + 34, -8];

    // Íon OH⁻ entrando pela esquerda-baixo e ligando-se ao carbono carbonílico.
    const oBaseStart: Vec3 = [-48, baseY - 62, 22];
    const oBaseEnd: Vec3 = [-20 + leftDrift, baseY - 24, 10];
    const oBase = lerpPos(oBaseStart, oBaseEnd, Math.min(1, attackApproach * 0.72 + cl * 0.28));

    // O próton H do OH⁻ transfere-se para o alcóxido que sai, gerando álcool livre.
    const hBaseStart = shift(oBase, 14, -14, 10);
    const oAlcBase: Vec3 = [-2 + rightDrift, baseY - 4, 4];
    const hBaseEnd = shift(oAlcBase, -20, -14, 10);
    const hBase = lerpPos(hBaseStart, hBaseEnd, smoothStep((cl - 0.35) / 0.55));

    // Contraíon Na⁺ aproximando-se da cabeça aniônica –COO⁻ (sal de ácido graxo = sabão).
    const naStart: Vec3 = [-96, baseY + 66, 18];
    const naEnd: Vec3 = [-6 + leftDrift, baseY + 12, 26];
    const naPos = lerpPos(naStart, naEnd, smoothStep((cl - 0.15) / 0.75));

    // Fragmento alcoólico (–O–CH₂–CH₃) se desconectando para a direita.
    const cEt1: Vec3 = [34 + rightDrift, baseY + 6, -4];
    const cEt2: Vec3 = [66 + rightDrift, baseY - 14, 10];

    const atoms: Atom3D[] = [
      { id: 'c_me', el: 'C', pos: cMe, alpha: m.alpha },
      { id: 'h_me1', el: 'H', pos: shift(cMe, -18, 12, 12), radiusScale: 0.72, symbol: '', alpha: m.alpha },
      { id: 'h_me2', el: 'H', pos: shift(cMe, -14, -18, 8), radiusScale: 0.72, symbol: '', alpha: m.alpha },
      { id: 'h_me3', el: 'H', pos: shift(cMe, -6, -4, -20), radiusScale: 0.72, symbol: '', alpha: m.alpha },
      { id: 'c_carb', el: 'C', pos: cCarb, alpha: m.alpha },
      { id: 'o_carb', el: 'O', pos: oCarb, alpha: m.alpha, glow: cl > 0.4 ? { color: soapTagColor, intensity: cl * 0.85 } : undefined },
      {
        id: 'o_base', el: 'O', pos: oBase, alpha: m.alpha,
        charge: cl > 0.5 ? '−' : undefined,
        glow: { color: cl > 0.45 ? soapTagColor : attackArrowColor, intensity: 0.75 },
      },
      { id: 'h_base', el: 'H', pos: hBase, alpha: m.alpha, glow: { color: waterGlowColor, intensity: 0.65 } },
      {
        id: 'na_ion', el: 'Na', pos: naPos, symbol: 'Na', charge: '+', alpha: m.alpha * Math.max(0.35, attackApproach),
        glow: cl > 0.35 ? { color: soapTagColor, intensity: cl * 0.9 } : undefined,
      },
      { id: 'o_alc', el: 'O', pos: oAlcBase, alpha: m.alpha, ringColor: alcoholRingColor },
      { id: 'c_et1', el: 'C', pos: cEt1, alpha: m.alpha },
      { id: 'h_et1a', el: 'H', pos: shift(cEt1, 4, 21, 11), radiusScale: 0.72, symbol: '', alpha: m.alpha },
      { id: 'h_et1b', el: 'H', pos: shift(cEt1, 4, 15, -18), radiusScale: 0.72, symbol: '', alpha: m.alpha },
      { id: 'c_et2', el: 'C', pos: cEt2, alpha: m.alpha },
      { id: 'h_et2a', el: 'H', pos: shift(cEt2, 18, 4, 14), radiusScale: 0.68, symbol: '', alpha: m.alpha },
      { id: 'h_et2b', el: 'H', pos: shift(cEt2, 10, -18, 8), radiusScale: 0.68, symbol: '', alpha: m.alpha },
      { id: 'h_et2c', el: 'H', pos: shift(cEt2, 12, -2, -16), radiusScale: 0.68, symbol: '', alpha: m.alpha },
    ];

    const esterBreakStrength = Math.max(0, 1 - smoothStep((cl - 0.1) / 0.55));
    const baseBondStrength = smoothStep((attackApproach - 0.55) / 0.45 + cl * 0.8);
    const baseOHBreak = Math.max(0, 1 - smoothStep((cl - 0.25) / 0.45));
    const alcOHForm = smoothStep((cl - 0.4) / 0.45);

    const bonds: Bond3D[] = [
      { from: 'c_me', to: 'h_me1', order: 1, strength: 1 },
      { from: 'c_me', to: 'h_me2', order: 1, strength: 1 },
      { from: 'c_me', to: 'h_me3', order: 1, strength: 1 },
      { from: 'c_me', to: 'c_carb', order: 1, strength: 1 },
      { from: 'c_carb', to: 'o_carb', order: 2, strength: 1, piGlow: 0.5 },
      {
        from: 'c_carb', to: 'o_base', order: 1, strength: Math.min(1, baseBondStrength),
        kind: cl > 0.55 ? 'normal' : 'forming',
      },
      { from: 'o_base', to: 'h_base', order: 1, strength: baseOHBreak, kind: cl > 0.1 ? 'breaking' : 'normal' },
      {
        from: 'c_carb', to: 'o_alc', order: 1, strength: esterBreakStrength,
        kind: cl > 0.08 ? 'breaking' : 'normal',
      },
      { from: 'o_alc', to: 'h_base', order: 1, strength: alcOHForm, kind: cl > 0.78 ? 'normal' : 'forming' },
      { from: 'o_alc', to: 'c_et1', order: 1, strength: 1 },
      { from: 'c_et1', to: 'h_et1a', order: 1, strength: 1 },
      { from: 'c_et1', to: 'h_et1b', order: 1, strength: 1 },
      { from: 'c_et1', to: 'c_et2', order: 1, strength: 1 },
      { from: 'c_et2', to: 'h_et2a', order: 1, strength: 1 },
      { from: 'c_et2', to: 'h_et2b', order: 1, strength: 1 },
      { from: 'c_et2', to: 'h_et2c', order: 1, strength: 1 },
    ];

    const arrows: CurvedArrow3D[] = cl < 0.45 ? [{
      from: shift(oBase, 2, 12, 0),
      control: shift(lerpPos(oBase, cCarb, 0.5), -18, 6, 16),
      to: shift(cCarb, 0, -10, 4),
      color: attackArrowColor,
      alpha: m.alpha * (1 - cl / 0.45),
      pulse: still ? 0.55 : (elapsed * 0.9) % 1,
    }] : [];

    const tags: SceneTag3D[] = [
      {
        text: cl > 0.55 ? 'Carboxilato · Sabão (R–COO⁻ Na⁺)' : 'Éster + NaOH',
        pos: [-46 + leftDrift, baseY + 62, 0],
        color: cl > 0.55 ? soapTagColor : accentText,
        alpha: m.alpha,
      },
      {
        text: 'Álcool liberado',
        pos: [52 + rightDrift, baseY + 38, 0],
        color: alcoholRingColor,
        alpha: m.alpha * smoothStep((cl - 0.45) / 0.4),
      },
    ];

    return { atoms, bonds, arrows, tags, hotspotAnchor: cl > 0.5 ? oBase : cCarb, boundsPoints };
  }

  // ── Fluxo principal: Esterificação (Etapas 01–04 e Etapa 05 padrão) ──
  const sep = (1 - m.approach) * 26;
  const joinPull = m.condensation * 14;
  const baseY = -14;
  const acidX = -sep + joinPull * 0.45;
  const alcX = sep - joinPull * 0.9;
  const puckerZ = m.approach * (1 - m.condensation) * 9;

  // Ácido carboxílico (CH₃–C(=O)–OH) à esquerda.
  const cMe: Vec3 = [-78 + acidX, baseY - 12 + breath * 0.4, 6];
  const cCarb: Vec3 = [-42 + acidX, baseY + 2 + breath * 0.3, puckerZ];
  const oCarb: Vec3 = [-34 + acidX, baseY + 35 + breath * 0.3, -10 + puckerZ * 0.4];

  // Grupo –OH do ácido + –H do álcool que se juntam em H₂O e sobem.
  const oAcidReact: Vec3 = [-22 + acidX, baseY - 26, 10];
  const hAcidReact: Vec3 = [-36 + acidX, baseY - 46, 16];
  const hAlcReact: Vec3 = [12 + alcX, baseY - 24, 14];

  // Geometria angular real da água (104,5° entre as duas ligações O–H) separando-se limpa sem cruzar sobre o O do álcool!
  const waterCenter: Vec3 = [
    14 + m.waterDeparture * 12,
    baseY + 40 + m.waterDeparture * 42 + (phase === 3 ? breath : 0),
    -18 - m.waterDeparture * 8,
  ];
  const halfWaterAngle = (104.5 / 2) * (Math.PI / 180);
  const ohLen = 23;
  const hAcidWater: Vec3 = [
    waterCenter[0] - Math.sin(halfWaterAngle) * ohLen,
    waterCenter[1] - Math.cos(halfWaterAngle) * ohLen,
    waterCenter[2] - 4,
  ];
  const hAlcWater: Vec3 = [
    waterCenter[0] + Math.sin(halfWaterAngle) * ohLen,
    waterCenter[1] - Math.cos(halfWaterAngle) * ohLen,
    waterCenter[2] + 4,
  ];

  // Trajetória em arco suave: na condensação a H₂O passa à frente (-z) e sobe limpa sobre a ponte éster.
  const waterStage = Math.max(m.condensation * 0.65, m.condensation * 0.65 + m.waterDeparture * 0.35);
  const arcLiftZ = -Math.sin(waterStage * Math.PI) * 28;
  const oAcid = shift(lerpPos(oAcidReact, waterCenter, waterStage), 0, 0, arcLiftZ);
  const hAcid = shift(lerpPos(hAcidReact, hAcidWater, waterStage), 0, 0, arcLiftZ);
  const hAlc = shift(lerpPos(hAlcReact, hAlcWater, waterStage), 0, 0, arcLiftZ);

  // Fragmento alcoólico (–O*–CH₂–CH₃) à direita aproximando-se para formar a ponte éster.
  const oAlc: Vec3 = [12 + alcX, baseY - 2 - breath * 0.35, 2];
  const cEt1: Vec3 = [46 + alcX, baseY + 10 - breath * 0.35, -6];
  const cEt2: Vec3 = [78 + alcX, baseY - 10 - breath * 0.4, 10];

  const highlightLeaving = phase === 0 ? 0.52 : phase === 2 || phase === 4 ? 0.92 : phase === 3 ? 0.45 : 0.35;
  const piActive = phase === 1 ? 0.95 : phase === 2 ? Math.max(0.3, 1 - m.condensation * 0.6) : 0.45;

  const atoms: Atom3D[] = [
    { id: 'c_me', el: 'C', pos: cMe, alpha: m.alpha },
    { id: 'h_me1', el: 'H', pos: shift(cMe, -18, 12, 12), radiusScale: 0.72, symbol: '', alpha: m.alpha },
    { id: 'h_me2', el: 'H', pos: shift(cMe, -14, -18, 8), radiusScale: 0.72, symbol: '', alpha: m.alpha },
    { id: 'h_me3', el: 'H', pos: shift(cMe, -6, -4, -20), radiusScale: 0.72, symbol: '', alpha: m.alpha },
    {
      id: 'c_carb', el: 'C', pos: cCarb, alpha: m.alpha,
      charge: phase === 1 ? 'δ+' : undefined,
      glow: phase === 1 ? { color: attackArrowColor, intensity: m.approach * 0.7 } : undefined,
    },
    {
      id: 'o_carb', el: 'O', pos: oCarb, alpha: m.alpha,
      charge: phase === 1 && m.approach > 0.45 ? 'δ−' : undefined,
    },
    // –OH do ácido + –H do álcool (destaque âmbar que vira H₂O).
    {
      id: 'o_acid', el: 'O', pos: oAcid, alpha: m.alpha,
      glow: { color: waterGlowColor, intensity: highlightLeaving },
    },
    {
      id: 'h_acid', el: 'H', pos: hAcid, alpha: m.alpha,
      glow: { color: waterGlowColor, intensity: highlightLeaving * 0.8 },
    },
    {
      id: 'h_alc', el: 'H', pos: hAlc, alpha: m.alpha,
      glow: { color: waterGlowColor, intensity: highlightLeaving },
    },
    // Oxigênio do álcool (anel ciano/esmeralda provando que ele entra na ponte éster!).
    {
      id: 'o_alc', el: 'O', pos: oAlc, alpha: m.alpha,
      ringColor: alcoholRingColor,
      glow: phase === 1 ? { color: attackArrowColor, intensity: 0.55 + m.approach * 0.35 } : undefined,
    },
    { id: 'c_et1', el: 'C', pos: cEt1, alpha: m.alpha },
    { id: 'h_et1a', el: 'H', pos: shift(cEt1, 4, 21, 11), radiusScale: 0.72, symbol: '', alpha: m.alpha },
    { id: 'h_et1b', el: 'H', pos: shift(cEt1, 4, 15, -18), radiusScale: 0.72, symbol: '', alpha: m.alpha },
    { id: 'c_et2', el: 'C', pos: cEt2, alpha: m.alpha },
    { id: 'h_et2a', el: 'H', pos: shift(cEt2, 18, 4, 14), radiusScale: 0.68, symbol: '', alpha: m.alpha },
    { id: 'h_et2b', el: 'H', pos: shift(cEt2, 10, -18, 8), radiusScale: 0.68, symbol: '', alpha: m.alpha },
    { id: 'h_et2c', el: 'H', pos: shift(cEt2, 12, -2, -16), radiusScale: 0.68, symbol: '', alpha: m.alpha },
  ];

  // Força de cada ligação que rompe ou se forma durante a reação.
  const cOAcidStrength = Math.max(0, 1 - smoothStep(m.condensation / 0.72));
  const oAlcHStrength = Math.max(0, 1 - smoothStep(m.condensation / 0.72));
  const waterNewOHStrength = smoothStep((m.condensation - 0.18) / 0.58);
  const esterBridgeStrength = phase === 1
    ? smoothStep((m.approach - 0.45) / 0.55) * 0.72
    : smoothStep((m.condensation - 0.14) / 0.62);

  const bonds: Bond3D[] = [
    { from: 'c_me', to: 'h_me1', order: 1, strength: 1 },
    { from: 'c_me', to: 'h_me2', order: 1, strength: 1 },
    { from: 'c_me', to: 'h_me3', order: 1, strength: 1 },
    { from: 'c_me', to: 'c_carb', order: 1, strength: 1 },
    {
      from: 'c_carb', to: 'o_carb', order: 2, strength: 1,
      kind: phase === 1 && m.approach > 0.6 ? 'breaking' : 'normal',
      piGlow: piActive,
    },
    // C–OH do ácido (rompe na condensação).
    {
      from: 'c_carb', to: 'o_acid', order: 1, strength: cOAcidStrength,
      kind: m.condensation > 0.05 ? 'breaking' : 'normal',
    },
    // O–H do ácido (permanece unido formando a primeira ligação da água).
    { from: 'o_acid', to: 'h_acid', order: 1, strength: 1 },
    // O–H do álcool (rompe na condensação).
    {
      from: 'o_alc', to: 'h_alc', order: 1, strength: oAlcHStrength,
      kind: m.condensation > 0.05 ? 'breaking' : 'normal',
    },
    // Nova ligação O_ácido–H_álcool fechando a molécula de H₂O!
    {
      from: 'o_acid', to: 'h_alc', order: 1, strength: waterNewOHStrength,
      kind: waterNewOHStrength < 0.85 ? 'forming' : 'normal',
    },
    // Nova ponte éster C_carbonila–O_álcool!
    {
      from: 'c_carb', to: 'o_alc', order: 1, strength: esterBridgeStrength,
      kind: phase === 1 || esterBridgeStrength < 0.85 ? 'forming' : 'normal',
    },
    // Cadeia etílica do álcool.
    { from: 'o_alc', to: 'c_et1', order: 1, strength: 1 },
    { from: 'c_et1', to: 'h_et1a', order: 1, strength: 1 },
    { from: 'c_et1', to: 'h_et1b', order: 1, strength: 1 },
    { from: 'c_et1', to: 'c_et2', order: 1, strength: 1 },
    { from: 'c_et2', to: 'h_et2a', order: 1, strength: 1 },
    { from: 'c_et2', to: 'h_et2b', order: 1, strength: 1 },
    { from: 'c_et2', to: 'h_et2c', order: 1, strength: 1 },
  ];

  // Seta curva 3D do ataque nucleofílico na Etapa 02.
  const arrows: CurvedArrow3D[] = phase === 1 ? [{
    from: shift(oAlc, -4, 14, 4),
    control: shift(lerpPos(oAlc, cCarb, 0.5), 0, 32, 14),
    to: shift(cCarb, 8, 10, 4),
    color: attackArrowColor,
    alpha: m.alpha * (0.45 + 0.55 * m.approach),
    pulse: still ? 0.55 : (elapsed * 0.85) % 1,
  }] : [];

  // Legendas curtas de grupos e produtos.
  const tags: SceneTag3D[] = [];
  if (phase === 0 || phase === 1) {
    tags.push(
      { text: 'Ácido carboxílico (–COOH)', pos: [-46 + acidX, baseY + 60, 0], color: accentText, alpha: m.alpha },
      { text: 'Álcool (–OH)', pos: [50 + alcX, baseY + 42, 0], color: alcoholRingColor, alpha: m.alpha },
    );
  } else if (phase === 2 || phase === 4) {
    if (m.condensation < 0.45) {
      tags.push({
        text: '–OH (ácido) + –H (álcool)',
        pos: [-6, baseY - 56, 12],
        color: waterGlowColor,
        alpha: m.alpha * (1 - m.condensation / 0.45),
      });
    }
    if (m.waterDeparture > 0.25) {
      tags.push(
        { text: 'H₂O liberada', pos: shift(waterCenter, 0, 26, 0), color: waterGlowColor, alpha: m.alpha * smoothStep((m.waterDeparture - 0.2) / 0.5) },
        { text: 'Éster (–COO–)', pos: [2, baseY - 40, 0], color: alcoholRingColor, alpha: m.alpha * smoothStep((m.waterDeparture - 0.2) / 0.5) },
      );
    }
  } else if (phase === 3) {
    tags.push(
      { text: 'Ponte éster (O do álcool)', pos: [4, baseY - 42, 0], color: alcoholRingColor, alpha: 1 },
      { text: 'H₂O em equilíbrio (⇌)', pos: shift(waterCenter, 0, 26, 0), color: waterGlowColor, alpha: 1 },
    );
  }

  const hotspotAnchor: Vec3 = phase === 0 ? oAcid
    : phase === 1 ? cCarb
    : phase === 2 ? (m.waterDeparture > 0.4 ? waterCenter : oAcid)
    : phase === 3 ? oAlc
    : waterCenter;

  void subtleText;
  return { atoms, bonds, arrows, tags, hotspotAnchor, boundsPoints };
}
