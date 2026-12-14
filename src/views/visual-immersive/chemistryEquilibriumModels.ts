import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryEquilibriumKey } from './chemistryQ5Chapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  Q5_PALETA, beginQ5Scene, drawShadowRect, pushBox, pushGlassTank, resetCycle, type Q5Paleta,
} from './chemistryQ5Kit';
import {
  paintFloorGrid, pushRope3D, pushSphere3D, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D dos quatro capítulos de equilíbrio do Bloco Q5:
 * Le Chatelier na síntese da amônia (`leChatelier`), ionização do ácido acético
 * (`ionicos`), hidrólise e Kps (`ionicosII`) e o sistema carbonato da questão
 * Fuvest 2024 (`acidificacao`).
 */

export const KW = 1e-14;
export const KA_ACETICO = 1.8e-5;
export const KB_AMONIA = 1.8e-5;
export const KPS_AGCL = 1.8e-10;
/** Primeira constante de ionização do ácido carbônico, a 25 °C. */
export const KA1_CARBONICO = 4.3e-7;

export const pH = (h: number) => -Math.log10(h);

/** [H⁺] de ácido fraco pela aproximação α ≪ 1: √(Ka · C). */
export const weakAcidH = (ka: number, c: number) => Math.sqrt(ka * c);

/** Grau de ionização do ácido fraco. */
export const ionizationDegree = (ka: number, c: number) => weakAcidH(ka, c) / c;

/** [H⁺] com íon comum: o sal fixa [A⁻], então [H⁺] = Ka · C(ácido) / C(sal). */
export const commonIonH = (ka: number, cAcid: number, cSalt: number) => (ka * cAcid) / cSalt;

/** pH de sal de base fraca e ácido forte (ex.: NH₄Cl): Kh = Kw/Kb. */
export const acidicSaltPH = (kb: number, c: number) => pH(Math.sqrt((KW / kb) * c));

/** pH de sal de ácido fraco e base forte (ex.: CH₃COONa): Kh = Kw/Ka. */
export const basicSaltPH = (ka: number, c: number) => 14 + Math.log10(Math.sqrt((KW / ka) * c));

/** Solubilidade molar de sal 1:1 a partir do Kps. */
export const solubility11 = (kps: number) => Math.sqrt(kps);

/** Razão [HCO₃⁻]/[CO₂(aq)] imposta pela constante: Ka1 / [H⁺]. Menos H⁺, mais bicarbonato. */
export const bicarbonateRatio = (h: number, ka1 = KA1_CARBONICO) => ka1 / h;

export type Perturbacao = 'adicionaN2' | 'comprime' | 'aquece' | 'catalisador';

/**
 * Sentido do deslocamento em N₂ + 3 H₂ ⇌ 2 NH₃ + calor: +1 produtos, −1 reagentes, 0 nenhum.
 * A pressão olha os mols de gás (4 contra 2); a temperatura, o sinal do calor.
 */
export function ammoniaShift(p: Perturbacao): -1 | 0 | 1 {
  if (p === 'adicionaN2') return 1;
  if (p === 'comprime') return 4 > 2 ? 1 : -1;
  if (p === 'aquece') return -1;
  return 0;
}

/** Fração de NH₃ ao longo do tempo: o catalisador só encurta o caminho até o mesmo patamar. */
export const ammoniaApproach = (u: number, catalyst: boolean, plateau = 1) =>
  plateau * (1 - Math.exp(-u * (catalyst ? 9 : 2.4)));

export function chemistryEquilibriumMetricsAt(
  key: ChemistryEquilibriumKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  if (key === 'leChatelier') {
    const shift = phase === 1 ? ammoniaShift('adicionaN2') : phase === 2 ? ammoniaShift('comprime') : phase === 3 ? ammoniaShift('aquece') : 0;
    return { primaryCoord: u, secondaryValue: ammoniaApproach(u, alt), tertiaryValue: shift };
  }
  if (key === 'ionicos') {
    const h = phase === 2 || phase === 3 ? commonIonH(KA_ACETICO, 0.1, 0.1) : alt ? weakAcidH(KA_ACETICO, 0.001) : weakAcidH(KA_ACETICO, 0.1);
    return { primaryCoord: u, secondaryValue: pH(h), tertiaryValue: alt ? ionizationDegree(KA_ACETICO, 0.001) : ionizationDegree(KA_ACETICO, 0.1) };
  }
  if (key === 'ionicosII') {
    const value = phase === 0 ? 7 : alt ? basicSaltPH(KA_ACETICO, 0.1) : acidicSaltPH(KB_AMONIA, 0.1);
    return { primaryCoord: u, secondaryValue: value, tertiaryValue: solubility11(KPS_AGCL) };
  }
  const h = alt || phase === 2 || phase === 3 ? 1e-8 : 1e-6;
  return { primaryCoord: u, secondaryValue: bicarbonateRatio(h), tertiaryValue: pH(h) };
}

type Items = RenderItem3D[];

/** Moléculas desenhadas por átomos: o que muda de uma etapa para outra é quantas há de cada. */
function pushMolecule(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, p: Q5Paleta, kind: 'N2' | 'H2' | 'NH3' | 'CO2' | 'HA' | 'A' | 'H' | 'NH4' | 'H3O' | 'OH', c: Vec3, spin = 0) {
  const [x, y, z] = c;
  const cs = Math.cos(spin), sn = Math.sin(spin);
  const off = (dx: number, dy: number): Vec3 => [x + dx * cs, y + dy, z + dx * sn];
  if (kind === 'N2') { pushSphere3D(items, ctx, camera, off(-4, 0), 5, p.nitrogen); pushSphere3D(items, ctx, camera, off(4, 0), 5, p.nitrogen); return; }
  if (kind === 'H2') { pushSphere3D(items, ctx, camera, off(-2.6, 0), 3.2, p.hydrogen); pushSphere3D(items, ctx, camera, off(2.6, 0), 3.2, p.hydrogen); return; }
  if (kind === 'NH3' || kind === 'NH4') {
    pushSphere3D(items, ctx, camera, c, 5.6, p.nitrogen);
    const n = kind === 'NH4' ? 4 : 3;
    for (let i = 0; i < n; i++) pushSphere3D(items, ctx, camera, off(Math.cos(i * 2.1) * 6, -3 + (i === 3 ? 9 : 0)), 3, p.hydrogen);
    return;
  }
  if (kind === 'CO2') { pushSphere3D(items, ctx, camera, c, 4.6, p.carbon); pushSphere3D(items, ctx, camera, off(-7, 0), 4.2, p.oxygen); pushSphere3D(items, ctx, camera, off(7, 0), 4.2, p.oxygen); return; }
  if (kind === 'HA' || kind === 'A') {
    pushSphere3D(items, ctx, camera, off(-5, 0), 4.6, p.carbon);
    pushSphere3D(items, ctx, camera, off(3, 3), 4.2, p.oxygen);
    pushSphere3D(items, ctx, camera, off(3, -4), 4.2, p.oxygen);
    if (kind === 'HA') pushSphere3D(items, ctx, camera, off(8, -6), 2.6, p.hydrogen);
    else pushSphere3D(items, ctx, camera, off(0, 0), 9, p.anion, { alpha: 0.18 });
    return;
  }
  if (kind === 'H' || kind === 'H3O') {
    pushSphere3D(items, ctx, camera, c, kind === 'H' ? 3.4 : 4.6, p.acid, { glowColor: p.acid, glowRadiusScale: 2 });
    if (kind === 'H3O') for (let i = 0; i < 3; i++) pushSphere3D(items, ctx, camera, off(Math.cos(i * 2.1) * 5.5, Math.sin(i * 2.1) * 4), 2.4, p.hydrogen);
    return;
  }
  pushSphere3D(items, ctx, camera, c, 4.4, p.base, { glowColor: p.base, glowRadiusScale: 2 });
  pushSphere3D(items, ctx, camera, off(5, 2), 2.4, p.hydrogen);
}

/** Posição em vaivém dentro de uma caixa, determinística por índice. */
function drift(i: number, t: number, box: { x: number; y: number; z: number; w: number; h: number; d: number }, speed = 1): Vec3 {
  const a = i * 2.399, b = i * 1.713, c = i * 0.913;
  return [
    box.x + Math.sin(t * 0.9 * speed + a) * box.w / 2,
    box.y + Math.sin(t * 0.7 * speed + b) * box.h / 2,
    box.z + Math.cos(t * 0.8 * speed + c) * box.d / 2,
  ];
}

/** Medidor de pH: haste no béquer e mostrador com a leitura. */
function pushPhMeter(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, p: Q5Paleta, x: number, yTip: number, yTop: number) {
  pushRope3D(items, ctx, camera, [x, yTip, -10], [x, yTop, -10], p.metal, { width: 3.2 });
  pushBox(items, ctx, camera, [x, yTop + 10, -10], [34, 20, 12], p.metalDark);
}

export function makeChemistryEquilibriumPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: ChemistryEquilibriumKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, tema, elapsed, still } = frame;
    const p = Q5_PALETA[tema];
    paintBackdrop(frame, particles);
    const { camera, items, addLabel, finish } = beginQ5Scene(frame, stage);
    const floorY = -62;
    paintFloorGrid(ctx, camera, { xMin: -124, xMax: 124, zMin: -58, zMax: 58, y: floorY, stepX: 26, stepZ: 26 }, p.grid);
    const t = still ? 1.45 : elapsed;
    const { u } = resetCycle(elapsed, still);
    const alt = phase === 4 && scenario === 'alternate';
    let anchor: Vec3 = [0, 0, 0];

    if (kind === 'leChatelier') {
      // Reator com pistão: a altura do gás encolhe na compressão.
      const press = phase === 2 ? smoothStep(u) : 0;
      const gasH = 86 - 30 * press;
      const yBase = floorY + 14;
      drawShadowRect(ctx, camera, -20, floorY, 80, 40, tema);
      pushBox(items, ctx, camera, [-20, floorY + 7, 0], [140, 14, 72], p.bench);
      pushGlassTank(items, ctx, camera, -20, yBase, 120, 96, 58, p.glass);
      pushBox(items, ctx, camera, [-20, yBase + gasH + 5, 0], [116, 8, 54], p.metal);
      pushRope3D(items, ctx, camera, [-20, yBase + gasH + 9, 0], [-20, yBase + 128, 0], p.metalDark, { width: 5 });
      if (phase === 2) pushVectorArrow3D(items, ctx, camera, [-20, yBase + 132, 0], [-20, yBase + gasH + 18, 0], p.accent, { width: 3.2 });
      if (phase === 3) {
        for (let i = 0; i < 5; i++) {
          const k = (t * 1.3 + i / 5) % 1;
          pushSphere3D(items, ctx, camera, [-64 + i * 22, floorY + 4 + k * 12, 44], 5.5 - k * 3, p.heat, { glowColor: p.heat, alpha: 1 - k });
        }
      }
      if (phase === 1) {
        // Entrada pelo fundo do reator: a frente e o lado esquerdo ficam para a coluna de NH₃.
        pushRope3D(items, ctx, camera, [-50, yBase + 40, -62], [-50, yBase + 40, -29], p.nitrogen, { width: 6 });
        pushMolecule(items, ctx, camera, p, 'N2', [-50, yBase + 40, -60 + ((t * 18) % 26)]);
      }
      // Quantidade de NH₃: sobe ao adicionar N₂ e ao comprimir, cai ao aquecer.
      const plateau = phase === 1 ? 6 : phase === 2 ? 7 : phase === 3 ? 2 : 4;
      const base = phase === 3 ? 4 : 4;
      const nNH3 = phase === 0 ? 4 : phase === 4 ? Math.round(ammoniaApproach(u, alt, 5)) : Math.round(base + (plateau - base) * smoothStep(u));
      const nN2 = Math.max(1, 5 - Math.round(nNH3 / 2) + (phase === 1 ? 2 : 0));
      const nH2 = Math.max(2, 9 - nNH3);
      const box = { x: -20, y: yBase + gasH / 2, z: 0, w: 100, h: gasH - 18, d: 40 };
      let idx = 0;
      for (let i = 0; i < nN2; i++) pushMolecule(items, ctx, camera, p, 'N2', drift(idx++, t, box), t + i);
      for (let i = 0; i < nH2; i++) pushMolecule(items, ctx, camera, p, 'H2', drift(idx++, t, box, 1.3), t * 2 + i);
      for (let i = 0; i < nNH3; i++) pushMolecule(items, ctx, camera, p, 'NH3', drift(idx++, t, box, 0.8), t + i * 0.7);
      if (phase === 4 && alt) {
        for (let i = 0; i < 4; i++) pushBox(items, ctx, camera, [-56 + i * 24, yBase + 6, 0], [16, 4, 40], p.metalDark);
      }
      // Coluna de NH₃ ao lado: lê a quantidade sem contar moléculas.
      const barH = 10 + nNH3 * 9;
      pushBox(items, ctx, camera, [-112, floorY + barH / 2, 10], [16, barH, 16], p.nitrogen);
      pushRope3D(items, ctx, camera, [-122, floorY + 10 + 5 * 9, 10], [-102, floorY + 10 + 5 * 9, 10], p.guide, { width: 1.2 });
      addLabel(`NH₃: ${nNH3}`, [-112, floorY + barH + 14, 10], p.nitrogen);
      const msg = phase === 0 ? 'v(direta) = v(inversa)' : phase === 1 ? 'Mais N₂ → forma NH₃' : phase === 2 ? '4 mol gás → 2 mol' : phase === 3 ? 'Calor → decompõe NH₃' : alt ? 'Catalisador: mais rápido' : 'Sem catalisador: lento';
      addLabel(msg, [-20, floorY - 8, 34], phase === 3 ? p.heat : p.accent);
      addLabel('N₂ + 3 H₂ ⇌ 2 NH₃', [-20, yBase + 140, 0], p.guide, 10.5);
      anchor = phase === 2 ? [-20, yBase + gasH + 5, 0] : phase === 3 ? [-20, floorY + 6, 30] : [-20, yBase + gasH / 2, 0];
    } else if (kind === 'ionicos' || kind === 'ionicosII') {
      drawShadowRect(ctx, camera, -8, floorY, 84, 40, tema);
      pushBox(items, ctx, camera, [-8, floorY + 7, 0], [150, 14, 70], p.bench);
      const diluted = kind === 'ionicos' && alt;
      const liqH = diluted ? 78 : 56;
      pushBox(items, ctx, camera, [-20, floorY + 14 + liqH / 2, 0], [112, liqH, 48], p.water, 0.18);
      pushGlassTank(items, ctx, camera, -20, floorY + 14, 120, 90, 54, p.glass);
      pushPhMeter(items, ctx, camera, p, 30, floorY + 30, floorY + 120);
      const box = { x: -26, y: floorY + 14 + liqH / 2, z: 0, w: 84, h: liqH - 18, d: 36 };
      let reading = '';
      if (kind === 'ionicos') {
        const buffered = phase === 2 || phase === 3;
        // Fração ionizada exagerada na tela (1 de 12) para ser visível; o número real fica na leitura.
        const nHA = diluted ? 5 : 11;
        const nIon = diluted ? 2 : buffered ? 0 : 1;
        let idx = 0;
        for (let i = 0; i < nHA; i++) pushMolecule(items, ctx, camera, p, 'HA', drift(idx++, t, box, 0.6), t * 0.6 + i);
        for (let i = 0; i < nIon; i++) {
          const pos = drift(idx++, t, box, 0.6);
          pushMolecule(items, ctx, camera, p, 'A', pos, t);
          pushMolecule(items, ctx, camera, p, 'H', [pos[0] + 12 + Math.sin(t * 3) * 3, pos[1] + 6, pos[2]]);
        }
        if (buffered) {
          for (let i = 0; i < 6; i++) pushMolecule(items, ctx, camera, p, 'A', drift(idx++, t, box, 0.7), t + i);
          for (let i = 0; i < 4; i++) pushSphere3D(items, ctx, camera, drift(idx++, t, box, 0.9), 4, p.sodium);
        }
        if (phase === 2) {
          const k = (t * 0.5) % 1;
          pushBox(items, ctx, camera, [-60, floorY + 124, 0], [30, 8, 18], p.metal);
          for (let i = 0; i < 3; i++) pushSphere3D(items, ctx, camera, [-60 + i * 6 - 6, floorY + 116 - ((k + i / 3) % 1) * 44, 0], 3.2, p.anion);
        }
        if (phase === 3) {
          // Gota de HCl: o H⁺ cai e é capturado por um acetato.
          const k = u;
          const drop: Vec3 = [-30, floorY + 130 - k * 70, 0];
          if (k < 0.75) pushMolecule(items, ctx, camera, p, 'H', drop);
          else pushMolecule(items, ctx, camera, p, 'HA', [-30, floorY + 60, 0], t);
          pushBox(items, ctx, camera, [-30, floorY + 140, 0], [8, 18, 8], p.glass, 0.5);
        }
        reading = phase === 0 ? '1,3% ionizado' : phase === 1 ? 'pH 2,9' : phase === 2 ? 'pH 4,7' : phase === 3 ? (u < 0.75 ? 'pH 4,7' : 'pH 4,6') : diluted ? 'pH 3,9 · 13%' : 'pH 2,9 · 1,3%';
        addLabel(phase === 2 || phase === 3 ? 'CH₃COO⁻ captura H⁺' : 'CH₃COOH ⇌ CH₃COO⁻ + H⁺', [-20, floorY - 8, 32], p.guide, 10.5);
        anchor = phase === 3 ? [-30, floorY + 70, 0] : phase === 1 ? [30, floorY + 130, -10] : [-26, box.y, 0];
      } else {
        let idx = 0;
        if (phase === 2 || phase === 3) {
          // AgCl saturado: pilha de sólido no fundo, íons saindo e voltando.
          const pile = phase === 3 ? 3 + Math.round(3 * smoothStep(u)) : 3;
          for (let i = 0; i < pile; i++) pushBox(items, ctx, camera, [-50 + (i % 3) * 14, floorY + 19 + Math.floor(i / 3) * 8, (i % 2) * 8 - 4], [12, 8, 12], p.silver);
          for (let i = 0; i < 3; i++) {
            const k = (t * 0.35 + i / 3) % 1;
            const up = k < 0.5 ? k * 2 : 2 - k * 2;
            pushSphere3D(items, ctx, camera, [-36 + i * 14, floorY + 26 + up * 34, 8], 4.2, p.silver);
            pushSphere3D(items, ctx, camera, [-30 + i * 14, floorY + 28 + up * 30, -8], 4.6, p.chlorine);
          }
          if (phase === 3) {
            for (let i = 0; i < 5; i++) pushSphere3D(items, ctx, camera, drift(idx++, t, box, 0.8), 4.6, p.chlorine);
            for (let i = 0; i < 3; i++) pushSphere3D(items, ctx, camera, drift(idx++, t, box, 0.8), 4, p.sodium);
          }
          reading = phase === 2 ? 's = 1,3 × 10⁻⁵ mol/L' : 'Q > Kps: precipita';
          addLabel('AgCl(s) ⇌ Ag⁺ + Cl⁻', [-20, floorY - 8, 32], p.guide, 10.5);
          anchor = [-38, floorY + 24, 0];
        } else if (phase === 0) {
          for (let i = 0; i < 6; i++) pushSphere3D(items, ctx, camera, drift(idx++, t, box, 0.8), 4, p.sodium);
          for (let i = 0; i < 6; i++) pushSphere3D(items, ctx, camera, drift(idx++, t, box, 0.8), 4.6, p.chlorine);
          reading = 'pH 7';
          addLabel('Na⁺ e Cl⁻ não reagem', [-20, floorY - 8, 32], p.neutral);
          anchor = [-26, box.y, 0];
        } else {
          const basic = alt;
          for (let i = 0; i < 5; i++) pushMolecule(items, ctx, camera, p, basic ? 'A' : 'NH4', drift(idx++, t, box, 0.6), t + i);
          for (let i = 0; i < 4; i++) pushSphere3D(items, ctx, camera, drift(idx++, t, box, 0.8), basic ? 4 : 4.6, basic ? p.sodium : p.chlorine);
          // Um par em hidrólise: o íon do componente fraco troca H⁺ com a água.
          const k = smoothStep(u);
          pushMolecule(items, ctx, camera, p, basic ? 'HA' : 'NH3', [-50, floorY + 50, 10], t);
          pushMolecule(items, ctx, camera, p, basic ? 'OH' : 'H3O', [-50 + 22 * k, floorY + 50 + 6 * k, 10]);
          reading = basic ? 'pH 8,9' : 'pH 5,1';
          addLabel(basic ? 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻' : 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', [-20, floorY - 8, 32], basic ? p.base : p.acid, 10.5);
          anchor = [-40, floorY + 54, 10];
        }
      }
      addLabel(reading, [30, floorY + 148, -10], p.accent, 12);
    } else {
      // Sistema carbonato: ar com CO₂ por cima, coluna de água e, no cenário alternativo, mineral no fundo.
      const mineral = alt || phase === 2 || phase === 3;
      drawShadowRect(ctx, camera, -10, floorY, 92, 44, tema);
      pushBox(items, ctx, camera, [-10, floorY + 7, 0], [176, 14, 80], p.bench);
      pushBox(items, ctx, camera, [-10, floorY + 46, 0], [156, 64, 60], p.water, 0.24);
      pushGlassTank(items, ctx, camera, -10, floorY + 14, 164, 120, 66, p.glass);
      const air = { x: -10, y: floorY + 112, z: 0, w: 140, h: 22, d: 48 };
      const water = { x: -10, y: floorY + 46, z: 0, w: 138, h: 40, d: 46 };
      let idx = 0;
      for (let i = 0; i < 5; i++) pushMolecule(items, ctx, camera, p, 'CO2', drift(idx++, t, air, 0.8), t + i);
      // CO₂ atravessando a superfície nos dois sentidos.
      for (let i = 0; i < 2; i++) {
        const k = (t * 0.4 + i / 2) % 1;
        const down = i === 0;
        pushMolecule(items, ctx, camera, p, 'CO2', [-60 + i * 70, floorY + 78 + (down ? 22 - k * 44 : -22 + k * 44), 8], t);
      }
      if (mineral) {
        for (let i = 0; i < 7; i++) pushBox(items, ctx, camera, [-70 + i * 20, floorY + 20, (i % 2) * 16 - 8], [16, 10, 14], p.base);
      }
      const nH = phase === 0 ? 0 : mineral ? 1 : 2 + Math.round(3 * smoothStep(u));
      const nHCO3 = phase === 0 ? 1 : mineral ? 3 + Math.round(4 * smoothStep(u)) : 2;
      for (let i = 0; i < nHCO3; i++) {
        const pos = drift(idx++, t, water, 0.6);
        pushMolecule(items, ctx, camera, p, 'CO2', pos, t);
        pushSphere3D(items, ctx, camera, pos, 11, p.anion, { alpha: 0.2 });
      }
      for (let i = 0; i < nH; i++) pushMolecule(items, ctx, camera, p, 'H', drift(idx++, t, water, 1.1));
      if (mineral) {
        // H⁺ descendo até o mineral e sumindo nele.
        for (let i = 0; i < 3; i++) {
          const k = (t * 0.5 + i / 3) % 1;
          pushMolecule(items, ctx, camera, p, 'H', [-50 + i * 40, floorY + 60 - k * 34, 10]);
        }
      }
      const barH = (n: number) => 8 + n * 8;
      pushBox(items, ctx, camera, [96, floorY + barH(nH) / 2, 24], [12, barH(nH), 12], p.acid);
      pushBox(items, ctx, camera, [114, floorY + barH(nHCO3) / 2, 24], [12, barH(nHCO3), 12], p.anion);
      addLabel('H⁺', [96, floorY + barH(nH) + 12, 24], p.acid, 11);
      addLabel('HCO₃⁻', [118, floorY + barH(nHCO3) + 12, 24], p.anion, 11);
      const msg = phase === 0 ? 'CO₂(g) ⇌ CO₂(aq)' : phase === 1 ? 'H₂CO₃ ⇌ HCO₃⁻ + H⁺' : phase === 2 ? 'Mineral consome H⁺' : phase === 3 ? 'Desloca → mais CO₂ preso' : alt ? 'Mesmo K · mais HCO₃⁻' : 'Sem mineral: H⁺ acumula';
      addLabel(msg, [-10, floorY - 8, 40], mineral ? p.anion : p.acid);
      anchor = phase === 0 ? [-10, floorY + 80, 0] : mineral ? [-30, floorY + 22, 0] : [-10, floorY + 50, 0];
    }

    finish(anchor, hotspot);
  };
}
