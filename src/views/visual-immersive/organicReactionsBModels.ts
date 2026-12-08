import type { TemaDaCena } from './immersiveStage';
import {
  lerpPos,
  type Atom3D, type Bond3D, type ChemistrySceneSnapshot, type CurvedArrow3D, type SceneTag3D,
} from './chemistry3d';
import type { OrganicReactionsBKey } from './organicReactionsBChapters';
import type { ReactionScenarioSlot } from './organicReactionModels';
import { vAdd, type Vec3 } from './physics3d';
import { smoothStep } from './inclinedPlanePhysics';

/**
 * Coreografias moleculares 3D puras da 2ª metade do Bloco Q3 (4 capítulos):
 * - Interpretando Reações Orgânicas (setas curvas, substituição, eliminação formando dupla π, carbocátion)
 * - Álcoois (–OH em C sp³, pontes de H com água, oxidação 1° → ácido, 2° → cetona vs 3° bloqueado)
 * - Transesterificação / Alcoólise (triglicerídeo + metanol → biodiesel + glicerol vs esterificação → H₂O)
 * - Acidez e Basicidade / pKa (ionização, ressonância 3D no acetato, efeito indutivo do Cl, pKa 4,8 × 16)
 */

const CYCLE_S = 5.4;
const shift = (p: Vec3, dx: number, dy: number, dz = 0): Vec3 => vAdd(p, [dx, dy, dz]);

function resetProgress(elapsed: number, still: boolean, stillValue = 0.78) {
  if (still) return { u: stillValue, alpha: 1 };
  const u = (((elapsed % CYCLE_S) + CYCLE_S) % CYCLE_S) / CYCLE_S;
  const alpha = u < 0.06 ? smoothStep(u / 0.06) : u > 0.9 ? 1 - smoothStep((u - 0.9) / 0.1) : 1;
  return { u, alpha };
}

function colorsFor(tema: TemaDaCena) {
  return {
    amber: tema === 'noite' ? '#f6c366' : '#c4720d',
    green: tema === 'noite' ? '#8ce3b6' : '#1e7a52',
    cyan: tema === 'noite' ? '#7fd6e8' : '#186a85',
    coral: tema === 'noite' ? '#f38c7b' : '#b83728',
    violet: tema === 'noite' ? '#c8b2ff' : '#5e3ba6',
    copper: tema === 'noite' ? '#f2b788' : '#8c4519',
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. INTERPRETANDO REAÇÕES ORGÂNICAS (`interpretando`)
// ─────────────────────────────────────────────────────────────────────────────
function interpretandoScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.55) * 2.2;
  const boundsPoints: Vec3[] = [[-116, -62, -30], [116, -62, 30], [-116, 76, 30], [116, 76, -30]];

  // Etapas 01 e 02: Ataque nucleofílico HO⁻ → C(δ+)–Br(δ−) e Substituição mantendo sp³.
  if (phase === 0 || phase === 1) {
    const { u, alpha } = resetProgress(elapsed, still, phase === 0 ? 0.35 : 0.8);
    const t = phase === 0 ? smoothStep(u) * 0.25 : smoothStep((u - 0.12) / 0.54);
    const cPos: Vec3 = [0, 0 + breath * 0.25, 0];
    const ohO = lerpPos([-84, 16, 6], [-44, 0, 0], t);
    const ohH = shift(ohO, -20, 14, 8);
    const brPos = lerpPos([46, 0, 0], [92, 16, -8], t);
    const hShift = -12 + 24 * t;

    const atoms: Atom3D[] = [
      { id: 'c0', el: 'C', pos: cPos, alpha, charge: t < 0.5 ? 'δ+' : undefined, ringColor: c.amber },
      { id: 'oh', el: 'O', pos: ohO, alpha, charge: t < 0.45 ? '−' : undefined, glow: { color: c.green, intensity: 0.78 } },
      { id: 'ohh', el: 'H', pos: ohH, alpha, radiusScale: 0.8 },
      { id: 'br', el: 'Br', pos: brPos, alpha, charge: t > 0.45 ? '−' : 'δ−', glow: { color: c.copper, intensity: 0.65 } },
      { id: 'h1', el: 'H', pos: [hShift, 32, 10], alpha, radiusScale: 0.82 },
      { id: 'h2', el: 'H', pos: [hShift, -26, 16], alpha, radiusScale: 0.82 },
      { id: 'h3', el: 'H', pos: [hShift, -12, -28], alpha, radiusScale: 0.82 },
    ];
    const bonds: Bond3D[] = [
      { from: 'oh', to: 'ohh', order: 1, strength: 1 },
      { from: 'c0', to: 'oh', order: 1, strength: smoothStep((t - 0.18) / 0.5), kind: t > 0.8 ? 'normal' : 'forming' },
      { from: 'c0', to: 'br', order: 1, strength: Math.max(0, 1 - t * 1.25), kind: t > 0.15 ? 'breaking' : 'normal' },
      { from: 'c0', to: 'h1', order: 1, strength: 1 },
      { from: 'c0', to: 'h2', order: 1, strength: 1 },
      { from: 'c0', to: 'h3', order: 1, strength: 1 },
    ];
    const arrows: CurvedArrow3D[] = [
      { from: shift(ohO, 10, 12, 0), control: [-34, 34, 8], to: shift(cPos, -10, 10, 0), color: c.green, alpha: alpha * (1 - t * 0.55), pulse: still ? 0.55 : (elapsed * 0.6) % 1 },
      { from: [20, 8, 0], control: [44, 28, 0], to: shift(brPos, -8, 12, 0), color: c.amber, alpha: alpha * 0.85, pulse: still ? 0.6 : (elapsed * 0.6 + 0.35) % 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: phase === 0 ? 'Seta curva vai do par de e⁻ ao C(δ+)' : 'Substituição: entra –OH, sai Br⁻ (0 ligações π)', pos: [0, -54, 0], color: c.green, alpha },
    ];
    return { atoms, bonds, arrows, tags, hotspotAnchor: cPos, boundsPoints };
  }

  // Etapa 04: Intermediário carbocátion 2° trigonal plano!
  if (phase === 3) {
    const pulse = still ? 0.85 : 0.55 + 0.45 * Math.sin(elapsed * 2.5);
    const cMid: Vec3 = [0, 4 + breath * 0.3, 0];
    const atoms: Atom3D[] = [
      { id: 'cm', el: 'C', pos: cMid, charge: '+', ringColor: c.coral, glow: { color: c.coral, intensity: 0.95 * pulse } },
      { id: 'm1', el: 'C', pos: [-54, -22 + breath * 0.2, 6], symbol: 'CH₃', ringColor: c.green },
      { id: 'm2', el: 'C', pos: [54, -22 + breath * 0.2, -6], symbol: 'CH₃', ringColor: c.green },
      { id: 'h1', el: 'H', pos: [0, 44 + breath * 0.3, 0], radiusScale: 0.88 },
    ];
    const bonds: Bond3D[] = [
      { from: 'cm', to: 'm1', order: 1, strength: 1 },
      { from: 'cm', to: 'm2', order: 1, strength: 1 },
      { from: 'cm', to: 'h1', order: 1, strength: 1 },
    ];
    const arrows: CurvedArrow3D[] = [
      { from: [-42, -16, 4], control: [-28, -2, 4], to: [-12, 2, 2], color: c.green, alpha: 0.82, pulse: still ? 0.5 : (elapsed * 0.55) % 1 },
      { from: [42, -16, -4], control: [28, -2, -4], to: [12, 2, -2], color: c.green, alpha: 0.82, pulse: still ? 0.5 : (elapsed * 0.55) % 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Carbocátion 2° plano · doação dos 2 CH₃', pos: [0, -54, 0], color: c.coral },
    ];
    return { atoms, bonds, arrows, tags, hotspotAnchor: cMid, boundsPoints };
  }

  // Etapas 03 e 05: Eliminação (CH₃CH₂Br + OH⁻ → CH₂=CH₂ + H₂O + Br⁻) × Adição (CH₂=CH₂ + HBr → CH₃CH₂Br).
  const isElimination = phase === 2 || (phase === 4 && scenario === 'alternate');
  const { u, alpha } = resetProgress(elapsed, still, 0.8);
  const t = smoothStep((u - 0.1) / 0.55);

  const c1: Vec3 = [-30, -8 + breath * 0.25, 0];
  const c2: Vec3 = [30, -8 + breath * 0.25, 0];
  const piStrength = isElimination ? t : Math.max(0, 1 - t);

  const hPos = isElimination
    ? lerpPos([-32, 28, 6], [-52, 56, 8], t)
    : lerpPos([-42, 54, 6], [-32, 28, 6], t);
  const brPos = isElimination
    ? lerpPos([32, 32, -4], [78, 52, -10], t)
    : lerpPos([52, 56, -8], [32, 30, -4], t);
  const ohO: Vec3 = [-78, 56, 8];

  const atoms: Atom3D[] = [
    { id: 'c1', el: 'C', pos: c1, alpha, ringColor: isElimination ? c.amber : c.green },
    { id: 'c2', el: 'C', pos: c2, alpha, ringColor: isElimination ? c.amber : c.green },
    { id: 'h_rx', el: 'H', pos: hPos, alpha, ringColor: c.cyan },
    { id: 'br_rx', el: 'Br', pos: brPos, alpha, charge: isElimination && t > 0.55 ? '−' : undefined, glow: { color: c.copper, intensity: 0.65 } },
    ...(isElimination ? [{ id: 'base_o', el: 'O' as const, pos: ohO, alpha, glow: { color: c.cyan, intensity: 0.6 } }] : []),
    { id: 'h1a', el: 'H', pos: shift(c1, -22, -20, 10), radiusScale: 0.74, symbol: '', alpha },
    { id: 'h1b', el: 'H', pos: shift(c1, -18, -18, -14), radiusScale: 0.74, symbol: '', alpha },
    { id: 'h2a', el: 'H', pos: shift(c2, 22, -20, 10), radiusScale: 0.74, symbol: '', alpha },
    { id: 'h2b', el: 'H', pos: shift(c2, 18, -18, -14), radiusScale: 0.74, symbol: '', alpha },
  ];

  const bonds: Bond3D[] = [
    { from: 'c1', to: 'c2', order: piStrength > 0.35 ? 2 : 1, strength: 1, piGlow: piStrength * 0.95 },
    { from: 'c1', to: 'h_rx', order: 1, strength: isElimination ? Math.max(0, 1 - t * 1.4) : t, kind: isElimination ? 'breaking' : t > 0.8 ? 'normal' : 'forming' },
    { from: 'c2', to: 'br_rx', order: 1, strength: isElimination ? Math.max(0, 1 - t * 1.35) : t, kind: isElimination ? 'breaking' : t > 0.8 ? 'normal' : 'forming' },
    ...(isElimination ? [{ from: 'base_o', to: 'h_rx', order: 1 as const, strength: smoothStep((t - 0.25) / 0.5), kind: (t > 0.8 ? 'normal' : 'forming') as Bond3D['kind'] }] : []),
    ...(!isElimination ? [{ from: 'h_rx', to: 'br_rx', order: 1 as const, strength: Math.max(0, 1 - t * 1.5), kind: 'breaking' as const }] : []),
    { from: 'c1', to: 'h1a', order: 1, strength: 1 },
    { from: 'c1', to: 'h1b', order: 1, strength: 1 },
    { from: 'c2', to: 'h2a', order: 1, strength: 1 },
    { from: 'c2', to: 'h2b', order: 1, strength: 1 },
  ];
  const tags: SceneTag3D[] = [
    {
      text: isElimination ? 'Eliminação: saem H + Br → nasce dupla C=C' : 'Adição: abre dupla C=C → entram H + Br',
      pos: [0, -54, 0],
      color: isElimination ? c.amber : c.green,
      alpha,
    },
  ];
  return { atoms, bonds, tags, hotspotAnchor: c1, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. ÁLCOOIS (`alcoois` — propan-2-ol, pontes de H, oxidação 1°/2° vs 3° trava)
// ─────────────────────────────────────────────────────────────────────────────
function alcooisScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.6) * 2.2;
  const boundsPoints: Vec3[] = [[-116, -64, -32], [116, -64, 32], [-116, 78, 32], [116, 78, -32]];

  // Etapa 01 e 02: Propan-2-ol (2°) com 1 H carbinólico + pontes de H com água na Etapa 02!
  if (phase === 0 || phase === 1) {
    const osc = still ? 0.8 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.0));
    const cMid: Vec3 = [-14, -4 + breath * 0.25, 0];
    const cL: Vec3 = [-66, -24 + breath * 0.2, 8];
    const cR: Vec3 = [28, -32 + breath * 0.2, -10];
    const oAlc: Vec3 = [-8, 36 + breath * 0.3, 4];
    const hAlc: Vec3 = [18, 48 + breath * 0.3, 6];
    const hCarb: Vec3 = [-28, -4 + breath * 0.25, -34];

    const atoms: Atom3D[] = [
      { id: 'cm', el: 'C', pos: cMid, ringColor: c.green, glow: { color: c.green, intensity: 0.72 } },
      { id: 'cl', el: 'C', pos: cL, symbol: 'CH₃' },
      { id: 'cr', el: 'C', pos: cR, symbol: 'CH₃' },
      { id: 'oa', el: 'O', pos: oAlc, charge: 'δ−', glow: { color: c.cyan, intensity: 0.72 } },
      { id: 'ha', el: 'H', pos: hAlc, charge: 'δ+' },
      { id: 'hc', el: 'H', pos: hCarb, ringColor: c.amber, glow: { color: c.amber, intensity: phase === 0 ? 0.85 : 0.3 } },
    ];
    const bonds: Bond3D[] = [
      { from: 'cm', to: 'cl', order: 1, strength: 1 },
      { from: 'cm', to: 'cr', order: 1, strength: 1 },
      { from: 'cm', to: 'oa', order: 1, strength: 1 },
      { from: 'oa', to: 'ha', order: 1, strength: 1 },
      { from: 'cm', to: 'hc', order: 1, strength: 1 },
    ];
    if (phase === 1) {
      const wO: Vec3 = [68 + (1 - osc) * 14, 42 - breath * 0.2, 0];
      atoms.push(
        { id: 'wo', el: 'O', pos: wO, glow: { color: c.cyan, intensity: 0.75 } },
        { id: 'wh1', el: 'H', pos: shift(wO, 20, 14, 8), radiusScale: 0.8 },
        { id: 'wh2', el: 'H', pos: shift(wO, 16, -18, -8), radiusScale: 0.8 },
      );
      bonds.push(
        { from: 'ha', to: 'wo', order: 1, strength: 0.45 + 0.55 * osc, kind: 'hbond' },
        { from: 'wo', to: 'wh1', order: 1, strength: 1 },
        { from: 'wo', to: 'wh2', order: 1, strength: 1 },
      );
    }
    const tags: SceneTag3D[] = [
      {
        text: phase === 0 ? 'Propan-2-ol (2°): 1 H no C carbinólico' : 'Grupo –OH forma pontes de H com H₂O',
        pos: [0, -56, 0],
        color: phase === 0 ? c.amber : c.cyan,
      },
    ];
    return { atoms, bonds, tags, hotspotAnchor: phase === 0 ? cMid : oAlc, boundsPoints };
  }

  // Etapa 03: Oxidação de álcool 1° (Etanol → Etanal → Ácido Acético).
  if (phase === 2) {
    const { u, alpha } = resetProgress(elapsed, still, 0.84);
    const ox1 = smoothStep((u - 0.08) / 0.36);
    const ox2 = smoothStep((u - 0.5) / 0.36);

    const c1: Vec3 = [-56, -8 + breath * 0.25, 6];
    const c2: Vec3 = [-2, 6 + breath * 0.25, 0];
    const o1: Vec3 = [10, 48 + breath * 0.25, -4];
    const hOut = lerpPos([32, 56, 4], [78, 66, 12], ox1);
    const h2 = lerpPos([28, -14, 12], [68, -42, 16], ox2);
    const oNew = lerpPos([88, -28, -14], [46, -16 + breath * 0.25, -6], ox2);
    const hAc = shift(oNew, 22, -10, 8);

    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, symbol: 'CH₃', alpha },
      { id: 'c2', el: 'C', pos: c2, alpha, ringColor: c.amber, glow: { color: c.amber, intensity: 0.7 } },
      { id: 'o1', el: 'O', pos: o1, alpha, glow: { color: c.coral, intensity: 0.65 * ox1 } },
      { id: 'ho', el: 'H', pos: hOut, alpha: alpha * Math.max(0, 1 - ox1 * 1.1), radiusScale: 0.8 },
      { id: 'h2', el: 'H', pos: h2, alpha: alpha * Math.max(0, 1 - ox2 * 1.1), radiusScale: 0.8 },
      { id: 'on', el: 'O', pos: oNew, alpha: alpha * smoothStep((ox2 - 0.05) / 0.35), glow: { color: c.green, intensity: 0.75 * ox2 } },
      { id: 'hac', el: 'H', pos: hAc, alpha: alpha * smoothStep((ox2 - 0.15) / 0.35), radiusScale: 0.8 },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'c2', order: 1, strength: 1 },
      { from: 'c2', to: 'o1', order: ox1 > 0.45 ? 2 : 1, strength: 1, piGlow: ox1 * 0.85 },
      { from: 'o1', to: 'ho', order: 1, strength: Math.max(0, 1 - ox1 * 1.4), kind: 'breaking' },
      { from: 'c2', to: 'h2', order: 1, strength: Math.max(0, 1 - ox2 * 1.4), kind: ox2 > 0.08 ? 'breaking' : 'normal' },
      { from: 'c2', to: 'on', order: 1, strength: ox2, kind: ox2 > 0.8 ? 'normal' : 'forming' },
      { from: 'on', to: 'hac', order: 1, strength: ox2 },
    ];
    const tags: SceneTag3D[] = [
      {
        text: ox2 > 0.55 ? 'Ácido etanoico (CH₃COOH)' : ox1 > 0.45 ? 'Etanal (aldeído intermediário)' : 'Etanol (álcool 1° · 2 H no C-OH)',
        pos: [0, -56, 0],
        color: ox2 > 0.55 ? c.green : c.amber,
        alpha,
      },
    ];
    return { atoms, bonds, tags, hotspotAnchor: c2, boundsPoints };
  }

  // Etapas 04 e 05: Álcool 2° (propan-2-ol → propanona) × Álcool 3° (terc-butanol bloqueado!).
  const isTertiary = phase === 4 && scenario === 'alternate';
  const { u, alpha } = resetProgress(elapsed, still, 0.8);

  if (isTertiary) {
    // Terc-butanol (3 grupos CH₃ cercando o carbono): oxidante [O] aproxima-se e recua bloqueado!
    const bounce = still ? 0.5 : Math.sin(u * Math.PI);
    const c0: Vec3 = [-10, -4 + breath * 0.25, 0];
    const oxProbe: Vec3 = [78 - bounce * 26, 48 - bounce * 10, 6];
    const atoms: Atom3D[] = [
      { id: 'c0', el: 'C', pos: c0, ringColor: c.coral, glow: { color: c.coral, intensity: 0.72 } },
      { id: 'm1', el: 'C', pos: shift(c0, -46, -22, 12), symbol: 'CH₃' },
      { id: 'm2', el: 'C', pos: shift(c0, 44, -24, 14), symbol: 'CH₃' },
      { id: 'm3', el: 'C', pos: shift(c0, -14, -18, -38), symbol: 'CH₃' },
      { id: 'o1', el: 'O', pos: shift(c0, 0, 40, 2) },
      { id: 'h1', el: 'H', pos: shift(c0, 24, 52, 6), radiusScale: 0.8 },
      { id: 'ox', el: 'O', pos: oxProbe, symbol: '[O]', glow: { color: c.coral, intensity: 0.85 }, ringColor: c.coral },
    ];
    const bonds: Bond3D[] = [
      { from: 'c0', to: 'm1', order: 1, strength: 1 },
      { from: 'c0', to: 'm2', order: 1, strength: 1 },
      { from: 'c0', to: 'm3', order: 1, strength: 1 },
      { from: 'c0', to: 'o1', order: 1, strength: 1 },
      { from: 'o1', to: 'h1', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Terc-butanol (3°): 0 H no C-OH → NÃO oxida!', pos: [0, -58, 0], color: c.coral },
    ];
    return { atoms, bonds, tags, hotspotAnchor: c0, boundsPoints };
  }

  // Álcool 2° (propan-2-ol) perdendo 2 H → Propanona (cetona) + H₂O!
  const oxT = smoothStep((u - 0.12) / 0.54);
  const cMid: Vec3 = [0, -4 + breath * 0.25, 0];
  const oTop: Vec3 = [0, 38 + breath * 0.25, 0];
  const h1 = lerpPos([24, 50, 6], [76, 56, 8], oxT);
  const h2 = lerpPos([-24, 10, -24], [52, 62, -6], oxT);
  const oWater: Vec3 = [66, 44, 0];

  const atoms: Atom3D[] = [
    { id: 'cm', el: 'C', pos: cMid, alpha, ringColor: c.green, glow: { color: c.green, intensity: 0.78 * oxT } },
    { id: 'm1', el: 'C', pos: [-52, -26 + breath * 0.2, 8], symbol: 'CH₃', alpha },
    { id: 'm2', el: 'C', pos: [52, -26 + breath * 0.2, -8], symbol: 'CH₃', alpha },
    { id: 'ot', el: 'O', pos: oTop, alpha, glow: { color: c.amber, intensity: 0.78 * oxT } },
    { id: 'h1', el: 'H', pos: h1, alpha, radiusScale: 0.8 },
    { id: 'h2', el: 'H', pos: h2, alpha, radiusScale: 0.8 },
    { id: 'ow', el: 'O', pos: oWater, alpha: alpha * smoothStep((oxT - 0.2) / 0.45), glow: { color: c.cyan, intensity: 0.6 } },
  ];
  const bonds: Bond3D[] = [
    { from: 'cm', to: 'm1', order: 1, strength: 1 },
    { from: 'cm', to: 'm2', order: 1, strength: 1 },
    { from: 'cm', to: 'ot', order: oxT > 0.45 ? 2 : 1, strength: 1, piGlow: oxT * 0.9 },
    { from: 'ot', to: 'h1', order: 1, strength: Math.max(0, 1 - oxT * 1.4), kind: 'breaking' },
    { from: 'cm', to: 'h2', order: 1, strength: Math.max(0, 1 - oxT * 1.4), kind: 'breaking' },
    { from: 'ow', to: 'h1', order: 1, strength: smoothStep((oxT - 0.3) / 0.45), kind: oxT > 0.8 ? 'normal' : 'forming' },
    { from: 'ow', to: 'h2', order: 1, strength: smoothStep((oxT - 0.3) / 0.45), kind: oxT > 0.8 ? 'normal' : 'forming' },
  ];
  const tags: SceneTag3D[] = [
    { text: oxT > 0.55 ? 'Propanona (cetona) + H₂O' : 'Propan-2-ol (2°): 1 H sai com [O]', pos: [0, -56, 0], color: c.green, alpha },
  ];
  return { atoms, bonds, tags, hotspotAnchor: cMid, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. TRANSESTERIFICAÇÃO / ALCOÓLISE (`transesterificacao` — Biodiesel + Glicerol)
// ─────────────────────────────────────────────────────────────────────────────
function transesterificacaoScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.55) * 2.2;
  const boundsPoints: Vec3[] = [[-118, -64, -30], [118, -64, 30], [-118, 76, 30], [118, 76, -30]];

  const isEsterif = phase === 4 && scenario === 'alternate';
  const { u, alpha } = resetProgress(elapsed, still, phase === 0 ? 0.15 : 0.82);
  const attackT = phase === 0 ? 0.15 * smoothStep(u) : phase === 1 ? smoothStep((u - 0.08) / 0.55) : phase === 3 ? 1 : smoothStep((u - 0.08) / 0.36);
  const swapT = phase <= 1 ? 0 : phase === 3 ? 1 : smoothStep((u - 0.44) / 0.42);

  // Cadeia graxa à esquerda + carbonila C=O central
  const cTail: Vec3 = [-94, -14 + breath * 0.25, 8];
  const cLink: Vec3 = [-56, 2 + breath * 0.25, -4];
  const cCarb: Vec3 = [-14, -6 + breath * 0.25, 0];
  const oCarb: Vec3 = [-14, 36 + breath * 0.25, -4];

  // Grupo abandonador à direita: esqueleto glicerol (transesterificação) OU –OH (esterificação → H₂O!)
  const oLeave = lerpPos([28, -12, 4], [72, -30, 8], swapT);
  const glyC = lerpPos([64, -20, -4], [104, -38, 0], swapT);
  const hOut = lerpPos([14, 56, 8], shift(oLeave, -16, 18, 8), swapT);

  // Metanol chegando por cima (anel verde rastreando o O do metanol!)
  const oMe = lerpPos([30, 56, 8], [26, 2 + breath * 0.25, 4], Math.min(1, attackT * 0.65 + swapT * 0.35));
  const cMe = shift(oMe, 34, 18, -6);

  const atoms: Atom3D[] = [
    { id: 'ct', el: 'C', pos: cTail, symbol: 'R', alpha },
    { id: 'cl', el: 'C', pos: cLink, alpha },
    { id: 'cc', el: 'C', pos: cCarb, alpha, ringColor: c.amber, glow: { color: c.amber, intensity: 0.72 } },
    { id: 'oc', el: 'O', pos: oCarb, alpha, glow: { color: c.coral, intensity: 0.6 } },
    { id: 'ome', el: 'O', pos: oMe, alpha, ringColor: c.green, glow: { color: c.green, intensity: 0.85 } },
    { id: 'cme', el: 'C', pos: cMe, symbol: 'CH₃', alpha, ringColor: c.green },
    { id: 'ol', el: 'O', pos: oLeave, alpha, glow: { color: isEsterif ? c.cyan : c.violet, intensity: 0.75 * swapT } },
    { id: 'hl', el: 'H', pos: hOut, alpha, radiusScale: 0.82 },
    ...(!isEsterif
      ? [{ id: 'gly', el: 'C' as const, pos: glyC, symbol: 'Glic', alpha, ringColor: c.violet }]
      : [{ id: 'hw2', el: 'H' as const, pos: shift(oLeave, 20, -10, -8), alpha, radiusScale: 0.82 }]),
  ];
  const bonds: Bond3D[] = [
    { from: 'ct', to: 'cl', order: 1, strength: 1 },
    { from: 'cl', to: 'cc', order: 1, strength: 1 },
    { from: 'cc', to: 'oc', order: 2, strength: 1, piGlow: 0.8 },
    { from: 'ome', to: 'cme', order: 1, strength: 1 },
    { from: 'cc', to: 'ome', order: 1, strength: smoothStep((attackT - 0.15) / 0.55), kind: swapT > 0.7 ? 'normal' : 'forming' },
    { from: 'cc', to: 'ol', order: 1, strength: Math.max(0, 1 - swapT * 1.4), kind: swapT > 0.08 ? 'breaking' : 'normal' },
    { from: 'ome', to: 'hl', order: 1, strength: Math.max(0, 1 - swapT * 1.4), kind: swapT > 0.1 ? 'breaking' : 'normal' },
    { from: 'ol', to: 'hl', order: 1, strength: smoothStep((swapT - 0.25) / 0.45), kind: swapT > 0.8 ? 'normal' : 'forming' },
    ...(!isEsterif
      ? [{ from: 'ol', to: 'gly', order: 1 as const, strength: 1 }]
      : [{ from: 'ol', to: 'hw2', order: 1 as const, strength: 1 }]),
  ];
  const arrows: CurvedArrow3D[] = phase === 1
    ? [{ from: shift(oMe, -8, -10, 0), control: [12, 34, 14], to: shift(cCarb, 8, 10, 0), color: c.green, alpha: alpha * 0.9, pulse: still ? 0.6 : (elapsed * 0.6) % 1 }]
    : [];
  const tags: SceneTag3D[] = [
    {
      text: isEsterif
        ? 'Esterificação: ácido + metanol → éster + H₂O'
        : swapT > 0.55
          ? 'Biodiesel (éster metílico) + Glicerol'
          : 'Triglicerídeo + Metanol (alcoólise)',
      pos: [0, -56, 0],
      color: isEsterif ? c.cyan : c.green,
      alpha,
    },
  ];
  return { atoms, bonds, arrows, tags, hotspotAnchor: cCarb, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. ACIDEZ E BASICIDADE / pKa (`acidezPka` — Ressonância, Indutivo e Etanol)
// ─────────────────────────────────────────────────────────────────────────────
function acidezPkaScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.65) * 2.2;
  const boundsPoints: Vec3[] = [[-116, -64, -30], [116, -64, 30], [-116, 76, 30], [116, 76, -30]];

  // Etapa 01: Ionização CH₃COOH + H₂O → CH₃COO⁻ + H₃O⁺.
  if (phase === 0) {
    const { u, alpha } = resetProgress(elapsed, still, 0.78);
    const ionT = smoothStep((u - 0.14) / 0.54);
    const cMe: Vec3 = [-78, -6 + breath * 0.25, 6];
    const cCarb: Vec3 = [-28, 2 + breath * 0.25, 0];
    const o1: Vec3 = [-10, 42 + breath * 0.25, -4];
    const o2: Vec3 = [10, -24 + breath * 0.25, 6];
    const wO: Vec3 = [82, -16 - breath * 0.25, -4];
    const hProton = lerpPos([32, -22, 4], [60, -18, -2], ionT);

    const atoms: Atom3D[] = [
      { id: 'cme', el: 'C', pos: cMe, symbol: 'CH₃', alpha },
      { id: 'cc', el: 'C', pos: cCarb, alpha, ringColor: c.violet },
      { id: 'o1', el: 'O', pos: o1, alpha, charge: ionT > 0.5 ? 'δ−½' : undefined, glow: { color: c.violet, intensity: 0.7 * ionT } },
      { id: 'o2', el: 'O', pos: o2, alpha, charge: ionT > 0.5 ? 'δ−½' : undefined, glow: { color: c.violet, intensity: 0.75 * ionT } },
      { id: 'hp', el: 'H', pos: hProton, alpha, charge: '+', ringColor: c.amber, glow: { color: c.amber, intensity: 0.85 } },
      { id: 'wo', el: 'O', pos: wO, alpha, charge: ionT > 0.6 ? '+' : undefined, glow: { color: c.cyan, intensity: 0.65 * ionT } },
      { id: 'wh1', el: 'H', pos: shift(wO, 20, 18, 6), radiusScale: 0.8, alpha },
      { id: 'wh2', el: 'H', pos: shift(wO, 18, -20, -6), radiusScale: 0.8, alpha },
    ];
    const bonds: Bond3D[] = [
      { from: 'cme', to: 'cc', order: 1, strength: 1 },
      { from: 'cc', to: 'o1', order: 2, strength: 1, kind: ionT > 0.5 ? 'resonance' : 'normal', piGlow: 0.85 },
      { from: 'cc', to: 'o2', order: ionT > 0.5 ? 2 : 1, strength: 1, kind: ionT > 0.5 ? 'resonance' : 'normal', piGlow: ionT * 0.85 },
      { from: 'o2', to: 'hp', order: 1, strength: Math.max(0, 1 - ionT * 1.35), kind: 'breaking' },
      { from: 'wo', to: 'hp', order: 1, strength: smoothStep((ionT - 0.25) / 0.5), kind: ionT > 0.8 ? 'normal' : 'forming' },
      { from: 'wo', to: 'wh1', order: 1, strength: 1 },
      { from: 'wo', to: 'wh2', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ (pKa = 4,8)', pos: [0, -56, 0], color: c.violet, alpha },
    ];
    return { atoms, bonds, tags, hotspotAnchor: cCarb, boundsPoints };
  }

  // Etapa 04: Força (pKa) ≠ Concentração (muitas moléculas fracas intactas vs poucos H⁺ soltos).
  if (phase === 3) {
    const drift = still ? 0 : Math.sin(elapsed * 2.1) * 8;
    const atoms: Atom3D[] = [
      // 3 moléculas intactas de HA agrupadas (alta concentração, baixa ionização!)
      { id: 'a1', el: 'O', pos: [-78, 22 + breath * 0.3, 6], symbol: 'A' },
      { id: 'h1', el: 'H', pos: [-54, 22 + breath * 0.3, 6], radiusScale: 0.82 },
      { id: 'a2', el: 'O', pos: [-68, -24 - breath * 0.3, -6], symbol: 'A' },
      { id: 'h2', el: 'H', pos: [-44, -24 - breath * 0.3, -6], radiusScale: 0.82 },
      { id: 'a3', el: 'O', pos: [-8, 12 + breath * 0.25, 8], symbol: 'A' },
      { id: 'h3', el: 'H', pos: [16, 12 + breath * 0.25, 8], radiusScale: 0.82 },
      // Apenas 1 par dissociado A⁻ + H⁺ flutuando à direita
      { id: 'ai', el: 'O', pos: [52, -26, -4], symbol: 'A⁻', glow: { color: c.violet, intensity: 0.8 } },
      { id: 'hi', el: 'H', pos: [92 + drift * 0.6, 20 + drift * 0.4, 4], charge: '+', ringColor: c.amber, glow: { color: c.amber, intensity: 0.9 } },
    ];
    const bonds: Bond3D[] = [
      { from: 'a1', to: 'h1', order: 1, strength: 1 },
      { from: 'a2', to: 'h2', order: 1, strength: 1 },
      { from: 'a3', to: 'h3', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Concentrado, mas fraco: maioria continua HA intacto', pos: [0, -56, 0], color: c.amber },
    ];
    return { atoms, bonds, tags, hotspotAnchor: [92, 20, 4], boundsPoints };
  }

  // Etapa 05 alternativa: Íon etóxido (CH₃CH₂O⁻) — carga negativa presa e instável em 1 único oxigênio!
  const isEthoxide = phase === 4 && scenario === 'alternate';
  if (isEthoxide) {
    const pulse = still ? 0.9 : 0.6 + 0.4 * Math.sin(elapsed * 3.4);
    const c1: Vec3 = [-68, -10 + breath * 0.25, 8];
    const c2: Vec3 = [-18, 10 + breath * 0.25, -4];
    const oEnd: Vec3 = [38, -4 + breath * 0.25, 4];
    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, symbol: 'CH₃' },
      { id: 'c2', el: 'C', pos: c2 },
      { id: 'oe', el: 'O', pos: oEnd, charge: '−', ringColor: c.coral, glow: { color: c.coral, intensity: 1.0 * pulse, radiusScale: 2.25 } },
      { id: 'h1', el: 'H', pos: shift(c2, -6, 32, 12), radiusScale: 0.78, symbol: '' },
      { id: 'h2', el: 'H', pos: shift(c2, -6, 26, -18), radiusScale: 0.78, symbol: '' },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'c2', order: 1, strength: 1 },
      { from: 'c2', to: 'oe', order: 1, strength: 1 },
      { from: 'c2', to: 'h1', order: 1, strength: 1 },
      { from: 'c2', to: 'h2', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Etóxido (pKa ≈ 16): carga presa em 1 só oxigênio!', pos: [0, -56, 0], color: c.coral },
    ];
    return { atoms, bonds, tags, hotspotAnchor: oEnd, boundsPoints };
  }

  // Etapas 02, 03 e 05 primária: Ressonância 3D no Acetato (CH₃COO⁻) + Efeito Indutivo do Cloro na Etapa 03!
  const hasCl = phase === 2;
  const wave = still ? 0.5 : 0.5 + 0.5 * Math.sin(elapsed * 3.0);
  const cAlpha: Vec3 = [-48, 0 + breath * 0.25, 4];
  const cCarb: Vec3 = [8, 0 + breath * 0.25, 0];
  const oTop: Vec3 = [54, 36 + breath * 0.25, -6];
  const oBot: Vec3 = [54, -36 + breath * 0.25, 6];
  const clPos: Vec3 = [-90, 26 + breath * 0.25, -6];

  const atoms: Atom3D[] = [
    { id: 'ca', el: 'C', pos: cAlpha, symbol: hasCl ? 'CH₂' : 'CH₃' },
    { id: 'cc', el: 'C', pos: cCarb, ringColor: c.violet },
    { id: 'ot', el: 'O', pos: oTop, charge: 'δ−½', ringColor: c.violet, glow: { color: c.violet, intensity: 0.55 + 0.45 * wave } },
    { id: 'ob', el: 'O', pos: oBot, charge: 'δ−½', ringColor: c.violet, glow: { color: c.violet, intensity: 0.55 + 0.45 * (1 - wave) } },
    ...(hasCl ? [{ id: 'cl', el: 'Cl' as const, pos: clPos, charge: 'δ−', ringColor: c.green, glow: { color: c.green, intensity: 0.88 } }] : []),
  ];
  const bonds: Bond3D[] = [
    { from: 'ca', to: 'cc', order: 1, strength: 1, colorOverride: hasCl ? c.green : undefined },
    { from: 'cc', to: 'ot', order: 2, strength: 1, kind: 'resonance', piGlow: 0.45 + 0.55 * wave },
    { from: 'cc', to: 'ob', order: 2, strength: 1, kind: 'resonance', piGlow: 0.45 + 0.55 * (1 - wave) },
    ...(hasCl ? [{ from: 'ca', to: 'cl', order: 1 as const, strength: 1, colorOverride: c.green }] : []),
  ];
  const arrows: CurvedArrow3D[] = [
    { from: [64, 24, 0] as Vec3, control: [78, 0, 0] as Vec3, to: [64, -24, 0] as Vec3, color: c.violet, alpha: 0.85, pulse: still ? 0.5 : (elapsed * 0.7) % 1 },
    ...(hasCl
      ? [{ from: [-4, 14, 4] as Vec3, control: [-44, 28, 0] as Vec3, to: [-76, 28, -4] as Vec3, color: c.green, alpha: 0.9, pulse: still ? 0.6 : (elapsed * 0.75) % 1 }]
      : []),
  ];
  const tags: SceneTag3D[] = [
    {
      text: hasCl ? 'Cloro puxa e⁻ (−I) + ressonância → pKa = 2,9' : 'Ressonância divide a carga nos 2 O (pKa = 4,8)',
      pos: [0, -58, 0],
      color: hasCl ? c.green : c.violet,
    },
  ];
  return { atoms, bonds, arrows, tags, hotspotAnchor: hasCl ? clPos : cCarb, boundsPoints };
}

export function organicReactionsBSceneAt(
  kind: OrganicReactionsBKey,
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  switch (kind) {
    case 'interpretando': return interpretandoScene(phase, scenario, elapsed, still, tema);
    case 'alcoois': return alcooisScene(phase, scenario, elapsed, still, tema);
    case 'transesterificacao': return transesterificacaoScene(phase, scenario, elapsed, still, tema);
    case 'acidezPka': return acidezPkaScene(phase, scenario, elapsed, still, tema);
  }
}
