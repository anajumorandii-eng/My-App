import type { TemaDaCena } from './immersiveStage';
import {
  lerpPos,
  type Atom3D, type Bond3D, type ChemistrySceneSnapshot, type CurvedArrow3D, type SceneTag3D,
} from './chemistry3d';
import { vAdd, type Vec3 } from './physics3d';
import { smoothStep } from './inclinedPlanePhysics';

/**
 * Coreografias 3D puras do Lote Q3b-1 de Química Orgânica:
 * - Reações de Adição (Propeno + HBr / Markovnikov vs Hidrogenação do eteno)
 * - Reações de Substituição (CH₄ + Cl₂, Benzeno aromático e SN2 com inversão)
 * - Oxidação em Hidrocarbonetos (Branda → diol vs Enérgica rompendo C=C → 2 ácidos)
 * - Polímeros (Polimerização por adição de eteno vs condensação liberando H₂O)
 */

export type OrganicReactionKey = 'adicao' | 'substituicao' | 'oxidacao' | 'polimeros';
export type ReactionScenarioSlot = 'primary' | 'alternate';

const CYCLE_S = 5.2;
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
// 1. REAÇÕES DE ADIÇÃO (Propeno + HBr / Markovnikov vs Eteno + H₂)
// ─────────────────────────────────────────────────────────────────────────────
function additionScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.4) * 2;
  const boundsPoints: Vec3[] = [[-110, -56, -24], [110, -56, 24], [-110, 82, 24], [110, 82, -24]];

  // Cenário alternativo da Etapa 05: Hidrogenação catalítica do eteno (CH₂=CH₂ + H₂ → CH₃–CH₃).
  if (phase === 4 && scenario === 'alternate') {
    const { u, alpha } = resetProgress(elapsed, still, 0.78);
    const approach = smoothStep(u / 0.28);
    const addT = smoothStep((u - 0.25) / 0.45);
    const piBreak = smoothStep((u - 0.2) / 0.4);
    const y0 = -12;
    const c1: Vec3 = [-28 - addT * 4, y0, 0];
    const c2: Vec3 = [28 + addT * 4, y0, 0];
    const h1Start: Vec3 = [-16, y0 + 68, 6];
    const h2Start: Vec3 = [16, y0 + 68, -6];
    const h1End = shift(c1, -6, 26, 12);
    const h2End = shift(c2, 6, 26, -12);
    const h1 = lerpPos(h1Start, h1End, approach * 0.4 + addT * 0.6);
    const h2 = lerpPos(h2Start, h2End, approach * 0.4 + addT * 0.6);
    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, alpha },
      { id: 'c2', el: 'C', pos: c2, alpha },
      { id: 'h1a', el: 'H', pos: shift(c1, -20, -14 - addT * 4, 10), radiusScale: 0.78, alpha },
      { id: 'h1b', el: 'H', pos: shift(c1, -18, -10 - addT * 4, -14), radiusScale: 0.78, alpha },
      { id: 'h2a', el: 'H', pos: shift(c2, 20, -14 - addT * 4, 10), radiusScale: 0.78, alpha },
      { id: 'h2b', el: 'H', pos: shift(c2, 18, -10 - addT * 4, -14), radiusScale: 0.78, alpha },
      { id: 'ha', el: 'H', pos: h1, alpha, glow: { color: c.green, intensity: 0.85 } },
      { id: 'hb', el: 'H', pos: h2, alpha, glow: { color: c.green, intensity: 0.85 } },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'c2', order: piBreak < 0.6 ? 2 : 1, strength: 1, piGlow: Math.max(0, 1 - piBreak) },
      { from: 'c1', to: 'h1a', order: 1, strength: 1 },
      { from: 'c1', to: 'h1b', order: 1, strength: 1 },
      { from: 'c2', to: 'h2a', order: 1, strength: 1 },
      { from: 'c2', to: 'h2b', order: 1, strength: 1 },
      { from: 'ha', to: 'hb', order: 1, strength: Math.max(0, 1 - piBreak * 1.3), kind: piBreak > 0.1 ? 'breaking' : 'normal' },
      { from: 'c1', to: 'ha', order: 1, strength: smoothStep((addT - 0.2) / 0.6), kind: addT > 0.8 ? 'normal' : 'forming' },
      { from: 'c2', to: 'hb', order: 1, strength: smoothStep((addT - 0.2) / 0.6), kind: addT > 0.8 ? 'normal' : 'forming' },
    ];
    const tags: SceneTag3D[] = [
      { text: addT > 0.65 ? 'Etano (CH₃–CH₃, saturado)' : 'Eteno + H₂ (cat. Ni/Pt)', pos: [0, y0 - 44, 0], color: c.green, alpha },
    ];
    return { atoms, bonds, tags, hotspotAnchor: c1, boundsPoints };
  }

  // Fluxo principal: Propeno (CH₃–CH=CH₂) + HBr → Carbocátion 2° → 2-bromopropano.
  const { u, alpha } = resetProgress(elapsed, still, phase === 1 ? 0.72 : 0.8);
  const step1T = phase === 0 ? 0 : phase === 1 ? smoothStep((u - 0.1) / 0.55) : phase === 2 || phase === 4 ? smoothStep(u / 0.36) : 1;
  const step2T = phase <= 1 ? 0 : phase === 2 || phase === 4 ? smoothStep((u - 0.42) / 0.4) : 1;

  const y0 = -16;
  const cMe: Vec3 = [-70, y0 - 12 + breath * 0.3, 8];
  const cMid: Vec3 = [-18, y0 + 4 + breath * 0.25, step2T * 6]; // C2 (menos hidrogenado → carbocátion 2°!)
  const cEnd: Vec3 = [34 + step1T * 6, y0 + 2 + breath * 0.25, -4]; // C1 (mais hidrogenado: CH₂ → CH₃)

  // H do HBr migra para o carbono terminal C1 (mais hidrogenado — Regra de Markovnikov).
  const hStart: Vec3 = [22, y0 + 64 - breath * 0.4, 6];
  const hEnd = shift(cEnd, 6, 28, 10);
  const hPos = lerpPos(hStart, hEnd, step1T);

  // Br⁻ primeiro se afasta quando H–Br quebra, depois ataca o carbocátion central C2⁺!
  const brStart: Vec3 = [-12, y0 + 74 - breath * 0.4, -4];
  const brMid: Vec3 = [-28, y0 + 68, -10];
  const brEnd = shift(cMid, -4, 34, -8);
  const brPos = step2T > 0.01 ? lerpPos(brMid, brEnd, step2T) : lerpPos(brStart, brMid, step1T);

  const carbocationActive = step1T > 0.45 && step2T < 0.7;

  const atoms: Atom3D[] = [
    { id: 'c_me', el: 'C', pos: cMe, alpha },
    { id: 'h_me1', el: 'H', pos: shift(cMe, -18, 12, 12), radiusScale: 0.7, symbol: '', alpha },
    { id: 'h_me2', el: 'H', pos: shift(cMe, -14, -18, 8), radiusScale: 0.7, symbol: '', alpha },
    { id: 'h_me3', el: 'H', pos: shift(cMe, -6, -4, -18), radiusScale: 0.7, symbol: '', alpha },
    {
      id: 'c_mid', el: 'C', pos: cMid, alpha,
      charge: carbocationActive ? '+' : undefined,
      glow: carbocationActive ? { color: c.amber, intensity: 0.95, radiusScale: 2.1 } : undefined,
    },
    { id: 'h_mid', el: 'H', pos: shift(cMid, -6, -24 - step2T * 4, 14), radiusScale: 0.78, alpha },
    { id: 'c_end', el: 'C', pos: cEnd, alpha },
    { id: 'h_e1', el: 'H', pos: shift(cEnd, 20, -14, 12), radiusScale: 0.78, alpha },
    { id: 'h_e2', el: 'H', pos: shift(cEnd, 18, -10, -16), radiusScale: 0.78, alpha },
    {
      id: 'h_br', el: 'H', pos: hPos, alpha,
      charge: phase === 0 ? 'δ+' : undefined,
      glow: { color: c.green, intensity: phase === 3 ? 0.35 : 0.85 },
    },
    {
      id: 'br', el: 'Br', pos: brPos, alpha,
      charge: carbocationActive ? '−' : phase === 0 ? 'δ−' : undefined,
      glow: { color: c.copper, intensity: step2T > 0.1 && step2T < 0.9 ? 0.9 : 0.45 },
    },
  ];

  const doubleOpen = smoothStep(step1T / 0.7);
  const hbrBreak = smoothStep((step1T - 0.12) / 0.55);
  const chForm = smoothStep((step1T - 0.25) / 0.55);
  const cbrForm = smoothStep((step2T - 0.15) / 0.65);

  const bonds: Bond3D[] = [
    { from: 'c_me', to: 'h_me1', order: 1, strength: 1 },
    { from: 'c_me', to: 'h_me2', order: 1, strength: 1 },
    { from: 'c_me', to: 'h_me3', order: 1, strength: 1 },
    { from: 'c_me', to: 'c_mid', order: 1, strength: 1 },
    { from: 'c_mid', to: 'h_mid', order: 1, strength: 1 },
    {
      from: 'c_mid', to: 'c_end',
      order: doubleOpen < 0.55 ? 2 : 1,
      strength: 1,
      kind: doubleOpen > 0.15 && doubleOpen < 0.55 ? 'breaking' : 'normal',
      piGlow: Math.max(0, 1 - doubleOpen * 1.4),
    },
    { from: 'c_end', to: 'h_e1', order: 1, strength: 1 },
    { from: 'c_end', to: 'h_e2', order: 1, strength: 1 },
    { from: 'h_br', to: 'br', order: 1, strength: Math.max(0, 1 - hbrBreak), kind: hbrBreak > 0.05 ? 'breaking' : 'normal' },
    { from: 'c_end', to: 'h_br', order: 1, strength: chForm, kind: chForm < 0.85 ? 'forming' : 'normal' },
    { from: 'c_mid', to: 'br', order: 1, strength: cbrForm, kind: cbrForm < 0.85 ? 'forming' : 'normal' },
  ];

  const arrows: CurvedArrow3D[] = [];
  if (phase === 1 && step1T < 0.85) {
    arrows.push({
      from: shift(lerpPos(cMid, cEnd, 0.5), 0, 10, 6),
      control: shift(lerpPos(cEnd, hPos, 0.5), -14, 18, 12),
      to: shift(hPos, -6, -8, 0),
      color: c.green,
      alpha: alpha * (1 - step1T * 0.6),
      pulse: still ? 0.55 : (elapsed * 0.9) % 1,
    });
  } else if ((phase === 2 || phase === 4) && carbocationActive) {
    arrows.push({
      from: shift(brPos, 0, -14, 0),
      control: shift(lerpPos(brPos, cMid, 0.5), -16, 4, 14),
      to: shift(cMid, 0, 14, 0),
      color: c.amber,
      alpha,
      pulse: still ? 0.55 : (elapsed * 1.0) % 1,
    });
  }

  const tags: SceneTag3D[] = [];
  if (phase === 0) {
    tags.push(
      { text: 'Propeno (CH₃–CH=CH₂)', pos: [-16, y0 - 46, 0], color: c.copper, alpha },
      { text: 'H–Br (reagente assimétrico)', pos: [6, y0 + 96, 0], color: c.green, alpha },
    );
  } else if (carbocationActive) {
    tags.push(
      { text: 'Carbocátion 2° (+ estável)', pos: [cMid[0] - 8, y0 - 48, 0], color: c.amber, alpha },
      { text: 'H entrou no CH₂', pos: [cEnd[0] + 12, y0 + 50, 0], color: c.green, alpha },
    );
  } else if (step2T >= 0.7 || phase === 3) {
    tags.push({ text: '2-bromopropano (produto principal)', pos: [-8, y0 - 48, 0], color: c.copper, alpha });
  }

  const hotspotAnchor = carbocationActive ? cMid : step2T > 0.6 ? brPos : cEnd;
  return { atoms, bonds, arrows, tags, hotspotAnchor, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. REAÇÕES DE SUBSTITUIÇÃO (Alcano CH₄ + Cl₂, Benzeno aromático e SN2)
// ─────────────────────────────────────────────────────────────────────────────
function substitutionScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.35) * 2;
  const boundsPoints: Vec3[] = [[-106, -58, -26], [112, -58, 26], [-106, 78, 26], [112, 78, -26]];

  // Etapa 04 ou Etapa 05 (primário): Substituição Eletrofílica Aromática no Benzeno (preserva o anel!).
  if (phase === 3 || (phase === 4 && scenario === 'primary')) {
    const { u, alpha } = resetProgress(elapsed, still, 0.78);
    const swapT = smoothStep((u - 0.18) / 0.54);
    const R = 42;
    const cx = -18, cy = -2;
    const ringC: Vec3[] = Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      return [cx + Math.cos(a) * R, cy + Math.sin(a) * R, 0];
    });
    const hOutStart = shift(ringC[0], 28, 0, 0);
    const hOutEnd: Vec3 = [86, 46, -10];
    const hPos = lerpPos(hOutStart, hOutEnd, smoothStep((swapT - 0.25) / 0.75));
    const clInStart: Vec3 = [84, -42, 12];
    const clInEnd = shift(ringC[0], 34, 0, 0);
    const clPos = lerpPos(clInStart, clInEnd, swapT);

    const atoms: Atom3D[] = ringC.map((pos, i) => ({
      id: `bc${i}`, el: 'C', pos, alpha,
      glow: { color: c.amber, intensity: 0.42, radiusScale: 1.5 },
    }));
    // 5 hidrogênios que permanecem intactos no anel benzênico.
    for (let i = 1; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      atoms.push({
        id: `bh${i}`, el: 'H',
        pos: [cx + Math.cos(a) * (R + 24), cy + Math.sin(a) * (R + 24), 0],
        radiusScale: 0.7, symbol: '', alpha,
      });
    }
    atoms.push(
      { id: 'bh0', el: 'H', pos: hPos, alpha, charge: swapT > 0.4 ? '+' : undefined, glow: { color: c.amber, intensity: 0.75 } },
      { id: 'cl_ar', el: 'Cl', pos: clPos, alpha, charge: swapT < 0.35 ? '+' : undefined, glow: { color: c.green, intensity: 0.85 } },
    );

    const bonds: Bond3D[] = [];
    for (let i = 0; i < 6; i++) {
      bonds.push({
        from: `bc${i}`, to: `bc${(i + 1) % 6}`,
        order: i % 2 === 0 ? 2 : 1,
        strength: 1,
        piGlow: i % 2 === 0 ? 0.78 : 0,
      });
      if (i > 0) bonds.push({ from: `bc${i}`, to: `bh${i}`, order: 1, strength: 1 });
    }
    bonds.push(
      { from: 'bc0', to: 'bh0', order: 1, strength: Math.max(0, 1 - smoothStep((swapT - 0.15) / 0.5)), kind: swapT > 0.15 ? 'breaking' : 'normal' },
      { from: 'bc0', to: 'cl_ar', order: 1, strength: smoothStep((swapT - 0.2) / 0.55), kind: swapT < 0.8 ? 'forming' : 'normal' },
    );

    const tags: SceneTag3D[] = [
      { text: 'Anel aromático preservado', pos: [cx, cy - 64, 0], color: c.amber, alpha },
      { text: swapT > 0.6 ? 'Clorobenzeno + H⁺' : 'Ataque eletrofílico (Cl⁺)', pos: [62, -52, 0], color: c.green, alpha },
    ];
    return { atoms, bonds, tags, hotspotAnchor: ringC[0], boundsPoints };
  }

  // Etapa 05 (alternativo): Mecanismo SN2 em haleto primário (ataque dorsal + inversão de guarda-chuva!).
  if (phase === 4 && scenario === 'alternate') {
    const { u, alpha } = resetProgress(elapsed, still, 0.78);
    const sn2 = smoothStep((u - 0.12) / 0.64);
    const cPos: Vec3 = [0, -4, 0];
    // Os 3 H invertem o lado (de -x para +x) exatamente como um guarda-chuva no vento!
    const hFlipX = -12 + sn2 * 24;
    const ohPos = lerpPos([-92, -4, 4], [-36, -4, 0], sn2);
    const hOhPos = shift(ohPos, -18, 16, 8);
    const brPos = lerpPos([38, -4, 0], [96, -4, -6], sn2);

    const atoms: Atom3D[] = [
      { id: 'c', el: 'C', pos: cPos, alpha },
      { id: 'h1', el: 'H', pos: [hFlipX, 24, 12], radiusScale: 0.78, alpha },
      { id: 'h2', el: 'H', pos: [hFlipX, -24, 14], radiusScale: 0.78, alpha },
      { id: 'h3', el: 'H', pos: [hFlipX, 2, -24], radiusScale: 0.78, alpha },
      { id: 'o_nu', el: 'O', pos: ohPos, alpha, charge: sn2 < 0.5 ? '−' : undefined, glow: { color: c.green, intensity: 0.85 } },
      { id: 'h_nu', el: 'H', pos: hOhPos, radiusScale: 0.78, alpha },
      { id: 'br_lg', el: 'Br', pos: brPos, alpha, charge: sn2 > 0.45 ? '−' : undefined, glow: { color: c.coral, intensity: 0.75 } },
    ];
    const bonds: Bond3D[] = [
      { from: 'c', to: 'h1', order: 1, strength: 1 },
      { from: 'c', to: 'h2', order: 1, strength: 1 },
      { from: 'c', to: 'h3', order: 1, strength: 1 },
      { from: 'o_nu', to: 'h_nu', order: 1, strength: 1 },
      { from: 'c', to: 'o_nu', order: 1, strength: smoothStep((sn2 - 0.15) / 0.65), kind: sn2 < 0.8 ? 'forming' : 'normal' },
      { from: 'c', to: 'br_lg', order: 1, strength: Math.max(0, 1 - smoothStep((sn2 - 0.15) / 0.65)), kind: sn2 > 0.15 ? 'breaking' : 'normal' },
    ];
    const arrows: CurvedArrow3D[] = sn2 < 0.55 ? [{
      from: shift(ohPos, 14, 10, 0),
      control: [-44, 24, 12],
      to: [-12, 6, 4],
      color: c.green,
      alpha: alpha * (1 - sn2 / 0.55),
      pulse: still ? 0.5 : (elapsed * 0.9) % 1,
    }] : [];
    const tags: SceneTag3D[] = [
      { text: sn2 > 0.6 ? 'Inversão SN2 concluída (CH₃OH + Br⁻)' : 'Ataque dorsal 180° (haleto 1°)', pos: [0, -54, 0], color: c.green, alpha },
    ];
    return { atoms, bonds, arrows, tags, hotspotAnchor: cPos, boundsPoints };
  }

  // Etapas 01–03: Halogenação radicalar do Metano (CH₄ + Cl₂ → CH₃Cl + HCl).
  const { u, alpha } = resetProgress(elapsed, still, phase === 1 ? 0.65 : 0.8);
  const splitT = phase === 0 ? 0 : phase === 1 ? smoothStep((u - 0.08) / 0.62) : smoothStep(u / 0.34);
  const swapT = phase <= 1 ? 0 : smoothStep((u - 0.34) / 0.44);

  const cPos: Vec3 = [-40, -10 + breath * 0.3, 0];
  // H que será substituído sai para formar H–Cl subindo à direita.
  const hSubStart = shift(cPos, 30, 6, 4);
  const hclCenter: Vec3 = [54 + swapT * 18, 42 + swapT * 16, -8];
  const hSubPos = lerpPos(hSubStart, shift(hclCenter, -16, -6, 4), Math.max(splitT * 0.55, swapT));

  // Par Cl–Cl começa unido à direita; Cl1 captura o H formando HCl, Cl2 entra no lugar do H em CH₄!
  const cl1Start: Vec3 = [42, 24 - breath * 0.3, 6];
  const cl2Start: Vec3 = [76, 12 - breath * 0.3, -4];
  const cl1Pos = lerpPos(cl1Start, shift(hclCenter, 14, 4, -4), Math.max(splitT * 0.7, swapT));
  const cl2Mid: Vec3 = [34, -22, 10];
  const cl2End = shift(cPos, 36, 4, 4);
  const cl2Pos = swapT > 0.01 ? lerpPos(cl2Mid, cl2End, swapT) : lerpPos(cl2Start, cl2Mid, splitT);

  const atoms: Atom3D[] = [
    { id: 'c', el: 'C', pos: cPos, alpha },
    { id: 'h1', el: 'H', pos: shift(cPos, -24, 18, 12), radiusScale: 0.76, alpha },
    { id: 'h2', el: 'H', pos: shift(cPos, -22, -20, 10), radiusScale: 0.76, alpha },
    { id: 'h3', el: 'H', pos: shift(cPos, -14, -4, -24), radiusScale: 0.76, alpha },
    { id: 'h_sub', el: 'H', pos: hSubPos, alpha, glow: { color: c.amber, intensity: 0.85 } },
    { id: 'cl1', el: 'Cl', pos: cl1Pos, alpha, glow: { color: c.green, intensity: phase === 1 ? 0.9 : 0.45 } },
    { id: 'cl2', el: 'Cl', pos: cl2Pos, alpha, glow: { color: c.green, intensity: 0.85 } },
  ];

  const clBreak = smoothStep(splitT / 0.55);
  const chBreak = smoothStep((splitT - 0.25) / 0.55);
  const hclForm = smoothStep((splitT - 0.35) / 0.55);
  const cclForm = smoothStep((swapT - 0.15) / 0.6);

  const bonds: Bond3D[] = [
    { from: 'c', to: 'h1', order: 1, strength: 1 },
    { from: 'c', to: 'h2', order: 1, strength: 1 },
    { from: 'c', to: 'h3', order: 1, strength: 1 },
    { from: 'c', to: 'h_sub', order: 1, strength: Math.max(0, 1 - chBreak), kind: chBreak > 0.05 ? 'breaking' : 'normal' },
    { from: 'cl1', to: 'cl2', order: 1, strength: Math.max(0, 1 - clBreak), kind: clBreak > 0.05 ? 'breaking' : 'normal' },
    { from: 'h_sub', to: 'cl1', order: 1, strength: hclForm, kind: hclForm < 0.85 ? 'forming' : 'normal' },
    { from: 'c', to: 'cl2', order: 1, strength: cclForm, kind: cclForm < 0.85 ? 'forming' : 'normal' },
  ];

  const tags: SceneTag3D[] = [];
  if (phase === 0) {
    tags.push(
      { text: 'Metano (CH₄, saturado)', pos: [-40, -52, 0], color: c.copper, alpha },
      { text: 'Cl₂ + luz UV (hν)', pos: [60, 56, 0], color: c.green, alpha },
    );
  } else if (phase === 1) {
    tags.push({ text: 'Cisão homolítica → radicais Cl•', pos: [14, -52, 0], color: c.amber, alpha });
  } else {
    tags.push(
      { text: 'Clorometano (CH₃Cl)', pos: [-28, -52, 0], color: c.green, alpha },
      { text: 'HCl liberado', pos: shift(hclCenter, 0, 26, 0), color: c.amber, alpha: alpha * smoothStep((swapT - 0.2) / 0.5) },
    );
  }
  return { atoms, bonds, tags, hotspotAnchor: phase === 2 ? cl2Pos : hSubPos, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. OXIDAÇÃO EM HIDROCARBONETOS (Branda → Diol vs Enérgica rompendo C=C → 2 Ácidos)
// ─────────────────────────────────────────────────────────────────────────────
function oxidationScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.35) * 2;
  const boundsPoints: Vec3[] = [[-132, -62, -24], [132, -62, 24], [-132, 96, 24], [132, 96, -24]];

  // Oxidação Branda (Etapas 01–02 ou Etapa 05 primário): Eteno + [O]/H₂O → Etano-1,2-diol (etilenoglicol).
  if (phase <= 1 || (phase === 4 && scenario === 'primary')) {
    const { u, alpha } = resetProgress(elapsed, still, 0.78);
    const t = phase === 0 ? 0 : smoothStep((u - 0.14) / 0.58);
    const y0 = -10;
    const c1: Vec3 = [-28 - t * 4, y0, 0];
    const c2: Vec3 = [28 + t * 4, y0, 0];
    const o1 = lerpPos([-32, y0 + 68 - breath * 0.4, 8], shift(c1, -4, 34, 8), t);
    const o2 = lerpPos([32, y0 + 68 - breath * 0.4, -8], shift(c2, 4, 34, -8), t);

    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, alpha },
      { id: 'c2', el: 'C', pos: c2, alpha },
      { id: 'h1a', el: 'H', pos: shift(c1, -20, -14, 12), radiusScale: 0.74, alpha },
      { id: 'h1b', el: 'H', pos: shift(c1, -18, -10, -14), radiusScale: 0.74, alpha },
      { id: 'h2a', el: 'H', pos: shift(c2, 20, -14, 12), radiusScale: 0.74, alpha },
      { id: 'h2b', el: 'H', pos: shift(c2, 18, -10, -14), radiusScale: 0.74, alpha },
      { id: 'o1', el: 'O', pos: o1, alpha, glow: { color: c.cyan, intensity: 0.8 } },
      { id: 'ho1', el: 'H', pos: shift(o1, -18, 12, 6), radiusScale: 0.74, alpha },
      { id: 'o2', el: 'O', pos: o2, alpha, glow: { color: c.cyan, intensity: 0.8 } },
      { id: 'ho2', el: 'H', pos: shift(o2, 18, 12, -6), radiusScale: 0.74, alpha },
    ];
    const bonds: Bond3D[] = [
      // Apenas a ligação π se abre; a ligação σ C–C permanece INTEIRA!
      { from: 'c1', to: 'c2', order: t < 0.55 ? 2 : 1, strength: 1, piGlow: Math.max(0, 1 - t * 1.4) },
      { from: 'c1', to: 'h1a', order: 1, strength: 1 },
      { from: 'c1', to: 'h1b', order: 1, strength: 1 },
      { from: 'c2', to: 'h2a', order: 1, strength: 1 },
      { from: 'c2', to: 'h2b', order: 1, strength: 1 },
      { from: 'o1', to: 'ho1', order: 1, strength: 1 },
      { from: 'o2', to: 'ho2', order: 1, strength: 1 },
      { from: 'c1', to: 'o1', order: 1, strength: smoothStep((t - 0.2) / 0.55), kind: t < 0.8 ? 'forming' : 'normal' },
      { from: 'c2', to: 'o2', order: 1, strength: smoothStep((t - 0.2) / 0.55), kind: t < 0.8 ? 'forming' : 'normal' },
    ];
    const tags: SceneTag3D[] = [
      {
        text: t > 0.6 ? 'Etano-1,2-diol (ligação σ preservada)' : 'Oxidação branda: KMnO₄ diluído e frio',
        pos: [0, y0 - 48, 0],
        color: c.cyan,
        alpha,
      },
    ];
    return { atoms, bonds, tags, hotspotAnchor: t > 0.5 ? o1 : c1, boundsPoints };
  }

  // Oxidação Enérgica (Etapas 03–04 ou Etapa 05 alternativo): 2-Buteno rompe C=C ao meio → 2 Ácidos Acéticos!
  const { u, alpha } = resetProgress(elapsed, still, 0.82);
  const cleave = phase === 3 ? 1 : smoothStep((u - 0.12) / 0.48);
  const y0 = -10;
  const splitX = cleave * 48;

  // Fragmento esquerdo (CH₃–C) e direito (C–CH₃) afastando-se fisicamente quando C=C rompe!
  const cL1: Vec3 = [-64 - splitX * 0.72, y0 - 10, 6];
  const cL2: Vec3 = [-26 - splitX * 0.72, y0 + 2, 0];
  const cR2: Vec3 = [26 + splitX * 0.72, y0 + 2, 0];
  const cR1: Vec3 = [64 + splitX * 0.72, y0 - 10, -6];

  // Oxigênios do oxidante forte entram nos dois carbonos recém-partidos formando –COOH em cada lado!
  const oLTop = lerpPos([-26, y0 + 70, -8], shift(cL2, 4, 34, -8), cleave);
  const oLBot = lerpPos([-18, y0 - 66, 12], shift(cL2, 18, -24, 10), cleave);
  const oRTop = lerpPos([26, y0 + 70, 8], shift(cR2, -4, 34, 8), cleave);
  const oRBot = lerpPos([18, y0 - 66, -12], shift(cR2, -18, -24, -10), cleave);

  const atoms: Atom3D[] = [
    { id: 'cl1', el: 'C', pos: cL1, alpha },
    { id: 'hl1a', el: 'H', pos: shift(cL1, -18, 12, 10), radiusScale: 0.68, symbol: '', alpha },
    { id: 'hl1b', el: 'H', pos: shift(cL1, -14, -18, 6), radiusScale: 0.68, symbol: '', alpha },
    { id: 'cl2', el: 'C', pos: cL2, alpha },
    { id: 'cr2', el: 'C', pos: cR2, alpha },
    { id: 'cr1', el: 'C', pos: cR1, alpha },
    { id: 'hr1a', el: 'H', pos: shift(cR1, 18, 12, -10), radiusScale: 0.68, symbol: '', alpha },
    { id: 'hr1b', el: 'H', pos: shift(cR1, 14, -18, -6), radiusScale: 0.68, symbol: '', alpha },
    { id: 'ol_top', el: 'O', pos: oLTop, alpha, glow: { color: c.coral, intensity: 0.78 } },
    { id: 'ol_bot', el: 'O', pos: oLBot, alpha, glow: { color: c.amber, intensity: 0.78 } },
    { id: 'hl_oh', el: 'H', pos: shift(oLBot, 8, -18, 6), radiusScale: 0.72, alpha },
    { id: 'or_top', el: 'O', pos: oRTop, alpha, glow: { color: c.coral, intensity: 0.78 } },
    { id: 'or_bot', el: 'O', pos: oRBot, alpha, glow: { color: c.amber, intensity: 0.78 } },
    { id: 'hr_oh', el: 'H', pos: shift(oRBot, -8, -18, -6), radiusScale: 0.72, alpha },
  ];

  const ccBreak = Math.max(0, 1 - smoothStep(cleave / 0.55));
  const oxForm = smoothStep((cleave - 0.22) / 0.55);

  const bonds: Bond3D[] = [
    { from: 'cl1', to: 'hl1a', order: 1, strength: 1 },
    { from: 'cl1', to: 'hl1b', order: 1, strength: 1 },
    { from: 'cl1', to: 'cl2', order: 1, strength: 1 },
    { from: 'cr1', to: 'hr1a', order: 1, strength: 1 },
    { from: 'cr1', to: 'hr1b', order: 1, strength: 1 },
    { from: 'cr1', to: 'cr2', order: 1, strength: 1 },
    // Quebra TOTAL da ligação dupla C=C (π e σ)!
    { from: 'cl2', to: 'cr2', order: 2, strength: ccBreak, kind: cleave > 0.05 ? 'breaking' : 'normal', piGlow: ccBreak },
    { from: 'ol_bot', to: 'hl_oh', order: 1, strength: 1 },
    { from: 'or_bot', to: 'hr_oh', order: 1, strength: 1 },
    { from: 'cl2', to: 'ol_top', order: 2, strength: oxForm, kind: oxForm < 0.85 ? 'forming' : 'normal', piGlow: oxForm * 0.5 },
    { from: 'cl2', to: 'ol_bot', order: 1, strength: oxForm, kind: oxForm < 0.85 ? 'forming' : 'normal' },
    { from: 'cr2', to: 'or_top', order: 2, strength: oxForm, kind: oxForm < 0.85 ? 'forming' : 'normal', piGlow: oxForm * 0.5 },
    { from: 'cr2', to: 'or_bot', order: 1, strength: oxForm, kind: oxForm < 0.85 ? 'forming' : 'normal' },
  ];

  const tags: SceneTag3D[] = [
    {
      text: cleave > 0.6 ? '2 × Ácido acético (CH₃–COOH)' : 'Quebra total de C=C (KMnO₄ quente)',
      pos: [0, cleave > 0.6 ? y0 + 68 : y0 + 94, 0],
      color: c.coral,
      alpha,
    },
  ];
  return { atoms, bonds, tags, hotspotAnchor: cleave > 0.5 ? cL2 : [0, y0, 0], boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. POLÍMEROS (Adição de 3 monômeros de Eteno vs Condensação liberando H₂O)
// ─────────────────────────────────────────────────────────────────────────────
function polymerScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.4) * 2;
  const boundsPoints: Vec3[] = [[-122, -56, -24], [122, -56, 24], [-122, 92, 24], [122, 92, -24]];

  // Condensação (Etapa 04 ou Etapa 05 alternativo): diácido + diol unindo-se e expulsando H₂O!
  if (phase === 3 || (phase === 4 && scenario === 'alternate')) {
    const { u, alpha } = resetProgress(elapsed, still, 0.82);
    const join = smoothStep((u - 0.1) / 0.42);
    const lift = smoothStep((u - 0.34) / 0.4);
    const sep = (1 - join) * 24;
    const y0 = -16;

    const cL1: Vec3 = [-80 - sep, y0 - 10, 4];
    const cL2: Vec3 = [-42 - sep, y0 + 4, 0];
    const oLCarb: Vec3 = [-36 - sep, y0 + 36, -8];

    const oAlc: Vec3 = [8 + sep, y0 - 2, 2];
    const cR1: Vec3 = [44 + sep, y0 + 10, -4];
    const cR2: Vec3 = [80 + sep, y0 - 8, 8];

    // –OH do ácido + –H do álcool se unem e sobem em arco limpo como H₂O livre!
    const waterStage = Math.max(join * 0.68, join * 0.68 + lift * 0.32);
    const arcLiftZ = Math.sin(waterStage * Math.PI) * 18;
    const wCenter: Vec3 = [10 + lift * 12, y0 + 46 + lift * 42, -14 - arcLiftZ * 0.4];
    const oAcid = lerpPos([-22 - sep, y0 - 24, 10], wCenter, waterStage);
    const hAcid = lerpPos([-34 - sep, y0 - 44, 14], shift(wCenter, -18, -14, -4), waterStage);
    const hAlc = lerpPos([6 + sep, y0 - 26, 12], shift(wCenter, 18, -14, 4), waterStage);

    const atoms: Atom3D[] = [
      { id: 'cl1', el: 'C', pos: cL1, alpha },
      { id: 'cl2', el: 'C', pos: cL2, alpha },
      { id: 'ol_carb', el: 'O', pos: oLCarb, alpha },
      { id: 'o_acid', el: 'O', pos: oAcid, alpha, glow: { color: c.amber, intensity: 0.9 } },
      { id: 'h_acid', el: 'H', pos: hAcid, alpha, glow: { color: c.amber, intensity: 0.8 } },
      { id: 'h_alc', el: 'H', pos: hAlc, alpha, glow: { color: c.amber, intensity: 0.9 } },
      { id: 'o_alc', el: 'O', pos: oAlc, alpha, ringColor: c.green },
      { id: 'cr1', el: 'C', pos: cR1, alpha },
      { id: 'cr2', el: 'C', pos: cR2, alpha },
    ];
    const breakS = Math.max(0, 1 - smoothStep(join / 0.7));
    const linkS = smoothStep((join - 0.15) / 0.6);
    const bonds: Bond3D[] = [
      { from: 'cl1', to: 'cl2', order: 1, strength: 1 },
      { from: 'cl2', to: 'ol_carb', order: 2, strength: 1, piGlow: 0.5 },
      { from: 'cl2', to: 'o_acid', order: 1, strength: breakS, kind: join > 0.05 ? 'breaking' : 'normal' },
      { from: 'o_acid', to: 'h_acid', order: 1, strength: 1 },
      { from: 'o_alc', to: 'h_alc', order: 1, strength: breakS, kind: join > 0.05 ? 'breaking' : 'normal' },
      { from: 'o_acid', to: 'h_alc', order: 1, strength: linkS, kind: linkS < 0.85 ? 'forming' : 'normal' },
      { from: 'cl2', to: 'o_alc', order: 1, strength: linkS, kind: linkS < 0.85 ? 'forming' : 'normal' },
      { from: 'o_alc', to: 'cr1', order: 1, strength: 1 },
      { from: 'cr1', to: 'cr2', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Poliéster (PET) · elo éster', pos: [0, y0 - 46, 0], color: c.green, alpha },
      { text: '− H₂O eliminada a cada elo', pos: shift(wCenter, 0, 24, 0), color: c.amber, alpha: alpha * smoothStep((lift - 0.1) / 0.45) },
    ];
    return { atoms, bonds, tags, hotspotAnchor: lift > 0.35 ? wCenter : oAlc, boundsPoints };
  }

  // Adição (Etapas 01–03 ou Etapa 05 primário): 3 monômeros de Eteno (CH₂=CH₂) se aproximam e encaixam!
  const { u, alpha } = resetProgress(elapsed, still, 0.8);
  const joinT = phase === 0 ? 0 : phase === 2 ? 1 : smoothStep((u - 0.12) / 0.56);
  const gap = (1 - joinT) * 26;
  const zig = joinT * 14;
  const y0 = -6;

  // 3 unidades de eteno: [M0: C0, C1], [M1: C2, C3], [M2: C4, C5]
  const c0: Vec3 = [-96 - gap, y0 - zig + breath * 0.3, 4];
  const c1: Vec3 = [-60 - gap, y0 + zig + breath * 0.3, -4];
  const c2: Vec3 = [-18, y0 - zig - breath * 0.25, 4];
  const c3: Vec3 = [18, y0 + zig - breath * 0.25, -4];
  const c4: Vec3 = [60 + gap, y0 - zig + breath * 0.3, 4];
  const c5: Vec3 = [96 + gap, y0 + zig + breath * 0.3, -4];
  const cs = [c0, c1, c2, c3, c4, c5];

  const atoms: Atom3D[] = [];
  cs.forEach((pos, idx) => {
    const isMiddleMer = idx === 2 || idx === 3;
    atoms.push({
      id: `pc${idx}`, el: 'C', pos, alpha,
      ringColor: isMiddleMer && joinT > 0.5 ? c.green : undefined,
      glow: joinT < 0.5 ? { color: c.copper, intensity: 0.4 } : undefined,
    });
    const up = idx % 2 === 1 ? 1 : -1;
    atoms.push(
      { id: `ph${idx}a`, el: 'H', pos: shift(pos, -6, up * 22, 12), radiusScale: 0.66, symbol: '', alpha },
      { id: `ph${idx}b`, el: 'H', pos: shift(pos, 6, up * 22, -12), radiusScale: 0.66, symbol: '', alpha },
    );
  });

  const doubleOrder = joinT < 0.52 ? 2 : 1;
  const piLeft = Math.max(0, 1 - joinT * 1.5);
  const bridge1 = smoothStep((joinT - 0.18) / 0.45);
  const bridge2 = smoothStep((joinT - 0.32) / 0.45);

  const bonds: Bond3D[] = [
    // Ligações internas dos 3 monômeros (duplas que se abrem em simples).
    { from: 'pc0', to: 'pc1', order: doubleOrder, strength: 1, piGlow: piLeft },
    { from: 'pc2', to: 'pc3', order: doubleOrder, strength: 1, piGlow: piLeft },
    { from: 'pc4', to: 'pc5', order: doubleOrder, strength: 1, piGlow: piLeft },
    // Novas ligações C–C conectando os 3 monômeros na cadeia de Polietileno!
    { from: 'pc1', to: 'pc2', order: 1, strength: bridge1, kind: bridge1 < 0.85 ? 'forming' : 'normal' },
    { from: 'pc3', to: 'pc4', order: 1, strength: bridge2, kind: bridge2 < 0.85 ? 'forming' : 'normal' },
  ];
  cs.forEach((_, idx) => {
    bonds.push(
      { from: `pc${idx}`, to: `ph${idx}a`, order: 1, strength: 1 },
      { from: `pc${idx}`, to: `ph${idx}b`, order: 1, strength: 1 },
    );
  });

  const tags: SceneTag3D[] = [
    {
      text: joinT > 0.65 ? 'Polietileno –[CH₂–CH₂]ₙ– (0 subproduto)' : '3 × Eteno (CH₂=CH₂) · ligações π',
      pos: [0, y0 - 52, 0],
      color: joinT > 0.65 ? c.green : c.copper,
      alpha,
    },
  ];
  return { atoms, bonds, tags, hotspotAnchor: c2, boundsPoints };
}

export function organicReactionSceneAt(
  key: OrganicReactionKey,
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  switch (key) {
    case 'adicao': return additionScene(phase, scenario, elapsed, still, tema);
    case 'substituicao': return substitutionScene(phase, scenario, elapsed, still, tema);
    case 'oxidacao': return oxidationScene(phase, scenario, elapsed, still, tema);
    case 'polimeros': return polymerScene(phase, scenario, elapsed, still, tema);
  }
}
