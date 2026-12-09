import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { smoothStep } from './inclinedPlanePhysics';
import type { ChemistryElectroKey } from './chemistryQ5Chapters';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import {
  Q5_PALETA, alongPath, beginQ5Scene, drawShadowRect, pushBox, pushGlassTank, resetCycle,
} from './chemistryQ5Kit';
import {
  paintFloorGrid, pushRope3D, pushSphere3D, pushVectorArrow3D,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Cálculos puros e cenas 3D dos quatro capítulos de eletroquímica do Bloco Q5:
 * pilhas (`pilhas`), pilha de Daniell (`daniell`), eletrólise (`eletrolise`) e
 * leis de Faraday (`faraday`).
 */

/** Constante de Faraday: carga de 1 mol de elétrons, em coulombs (valor de vestibular). */
export const FARADAY = 96500;

/** Força eletromotriz de pilha: sempre cátodo menos ânodo, com potenciais de redução. */
export const cellEmf = (eCathode: number, eAnode: number) => eCathode - eAnode;

/** Carga que atravessa a cuba: Q = i · t, com t em segundos. */
export const chargeCoulombs = (currentA: number, seconds: number) => currentA * seconds;

/** Mols de elétrons numa carga dada. */
export const electronMols = (charge: number) => charge / FARADAY;

/** Massa depositada no cátodo pelas leis de Faraday. */
export const depositedMass = (currentA: number, seconds: number, molarMass: number, electronsPerIon: number) =>
  (electronMols(chargeCoulombs(currentA, seconds)) / electronsPerIon) * molarMass;

/** A eletrólise do capítulo: 5 A durante 3 horas. */
export const FARADAY_CASE = { currentA: 5, seconds: 3 * 3600 } as const;

export function chemistryElectroMetricsAt(
  key: ChemistryElectroKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  if (key === 'pilhas') return { primaryCoord: u, secondaryValue: alt ? 0 : 1.5, tertiaryValue: alt ? -1 : 1 };
  if (key === 'daniell') return { primaryCoord: u, secondaryValue: cellEmf(0.34, -0.76), tertiaryValue: alt ? 1 : 0 };
  if (key === 'eletrolise') return { primaryCoord: u, secondaryValue: alt ? 3 : 1, tertiaryValue: phase === 3 ? 1 : 0 };
  const { currentA, seconds } = FARADAY_CASE;
  return {
    primaryCoord: u,
    secondaryValue: chargeCoulombs(currentA, seconds) * Math.min(1, u * 1.1),
    tertiaryValue: alt ? depositedMass(currentA, seconds, 108, 1) : depositedMass(currentA, seconds, 63.5, 2),
  };
}

type Items = RenderItem3D[];

/** Placa de eletrodo vertical; `thick` encolhe no ânodo e cresce no cátodo. */
function pushPlate(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, x: number, yBottom: number, h: number, thick: number, color: string) {
  pushBox(items, ctx, camera, [x, yBottom + h / 2, 0], [thick, h, 26], color);
}

/** Bolhas subindo de um ponto, em laço contínuo. */
function pushBubbles(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, x: number, yFrom: number, rise: number, t: number, color: string, n = 5, r = 3.2) {
  for (let i = 0; i < n; i++) {
    const k = (t * 0.7 + i / n) % 1;
    pushSphere3D(items, ctx, camera, [x + Math.sin(i * 2.3 + t * 3) * 5, yFrom + k * rise, 6 + (i % 2) * 6], r * (0.7 + k * 0.5), color, { alpha: 1 - k * 0.6 });
  }
}

/** Elétrons percorrendo o fio, no sentido do caminho dado. */
function pushElectronFlow(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, path: readonly Vec3[], t: number, color: string, n = 6, speed = 0.32) {
  for (let i = 0; i < n; i++) {
    pushSphere3D(items, ctx, camera, alongPath(path, t * speed + i / n), 3.4, color, { glowColor: color, glowRadiusScale: 1.8 });
  }
}

function pushWire(items: Items, ctx: CanvasRenderingContext2D, camera: Camera3D, path: readonly Vec3[], color: string) {
  for (let i = 1; i < path.length; i++) pushRope3D(items, ctx, camera, path[i - 1], path[i], color, { width: 2.6 });
}

export function makeChemistryElectroPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: ChemistryElectroKey,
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

    // Duas meias-células com fio por cima: a montagem comum de pilhas e Daniell.
    const beakerY = floorY + 12;
    const plateBottom = beakerY + 6;
    const plateH = 78;
    const wireY = floorY + 116;
    const twoCells = (leftSol: string, rightSol: string, rightAlpha: number, anodeThick: number, cathodeThick: number) => {
      drawShadowRect(ctx, camera, 0, floorY, 104, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [212, 12, 70], p.bench);
      pushBox(items, ctx, camera, [-54, beakerY + 30, 0], [58, 58, 40], leftSol, 0.26);
      pushBox(items, ctx, camera, [54, beakerY + 30, 0], [58, 58, 40], rightSol, rightAlpha);
      pushGlassTank(items, ctx, camera, -54, beakerY, 64, 66, 46, p.glass);
      pushGlassTank(items, ctx, camera, 54, beakerY, 64, 66, 46, p.glass);
      pushPlate(items, ctx, camera, -54, plateBottom, plateH, anodeThick, p.zinc);
      pushPlate(items, ctx, camera, 54, plateBottom, plateH, cathodeThick, p.copper);
    };
    const wirePath: Vec3[] = [[-54, plateBottom + plateH, 0], [-54, wireY, 0], [54, wireY, 0], [54, plateBottom + plateH, 0]];
    const saltBridge = () => {
      const bridge: Vec3[] = [[-34, beakerY + 44, -6], [-34, beakerY + 82, -6], [34, beakerY + 82, -6], [34, beakerY + 44, -6]];
      for (let i = 1; i < bridge.length; i++) pushRope3D(items, ctx, camera, bridge[i - 1], bridge[i], p.glass, { width: 9, alpha: 0.55 });
      return bridge;
    };

    if (kind === 'pilhas') {
      if (alt) {
        // Pilha alcalina comum num carregador: corrente forçada ao contrário.
        drawShadowRect(ctx, camera, 0, floorY, 86, 36, tema);
        pushBox(items, ctx, camera, [0, floorY + 8, 0], [150, 16, 64], p.metalDark);
        const swell = 1 + 0.08 * smoothStep(u);
        pushBox(items, ctx, camera, [0, floorY + 52, 0], [34 * swell, 72, 34 * swell], p.metal);
        pushBox(items, ctx, camera, [0, floorY + 92, 0], [12, 8, 12], p.accent);
        pushSphere3D(items, ctx, camera, [0, floorY + 52, 0], 26 + 10 * u, p.heat, { alpha: 0.18 + 0.2 * u, glowColor: p.heat, glowRadiusScale: 1.6 });
        pushBubbles(items, ctx, camera, -8, floorY + 26, 58, t, p.gas, 6, 3.6);
        pushBubbles(items, ctx, camera, 10, floorY + 30, 54, t + 0.4, p.gas, 5, 3.2);
        const forced: Vec3[] = [[70, floorY + 20, 0], [70, floorY + 110, 0], [0, floorY + 110, 0], [0, floorY + 96, 0]];
        pushWire(items, ctx, camera, forced, p.alert);
        pushElectronFlow(items, ctx, camera, forced, t, p.alert, 5, 0.4);
        pushBox(items, ctx, camera, [70, floorY + 22, 0], [30, 24, 24], p.alert);
        addLabel('Corrente forçada', [70, floorY + 124, 0], p.alert);
        addLabel('H₂ e O₂ acumulam', [-62, floorY + 92, 0], p.guide);
        addLabel(u > 0.6 ? 'Aquece e incha' : 'Reação não volta', [0, floorY - 6, 20], p.heat);
        anchor = [0, floorY + 60, 0];
      } else {
        const running = phase >= 1;
        const wear = running ? smoothStep(u) : 0;
        twoCells(p.zincIon, p.copperIon, 0.34 - (phase >= 2 ? 0.16 * wear : 0), 12 - (phase >= 1 ? 5 * wear : 0), 10 + (phase >= 2 ? 5 * wear : 0));
        saltBridge();
        pushWire(items, ctx, camera, wirePath, p.metal);
        const lit = phase >= 3;
        pushSphere3D(items, ctx, camera, [0, wireY + 8, 0], 9, lit ? p.accent : p.metal, lit ? { glowColor: p.accent, glowRadiusScale: 2.6 } : undefined);
        if (running) pushElectronFlow(items, ctx, camera, wirePath, t, p.electron, phase >= 3 ? 8 : 4);
        if (phase >= 1) {
          for (let i = 0; i < 4; i++) {
            const k = (t * 0.45 + i / 4) % 1;
            pushSphere3D(items, ctx, camera, [-46 + k * 16, plateBottom + 14 + i * 14, 8], 4.6, p.zincIon, { alpha: 1 - k * 0.5 });
          }
        }
        if (phase >= 2) {
          for (let i = 0; i < 4; i++) {
            const k = (t * 0.45 + i / 4) % 1;
            pushSphere3D(items, ctx, camera, [76 - k * 16, plateBottom + 14 + i * 14, 8], 4.8, p.copperIon, { alpha: 1 - k * 0.7 });
          }
        }
        addLabel(phase === 1 ? 'Zn → Zn²⁺ + 2 e⁻' : 'Ânodo (−) Zn', [-54, floorY - 6, 26], p.zinc);
        addLabel(phase === 2 ? 'Cu²⁺ + 2 e⁻ → Cu' : 'Cátodo (+) Cu', [54, floorY - 6, 26], p.copper);
        if (phase >= 3) addLabel('e⁻ pelo fio', [0, wireY + 24, 0], p.electron);
        else if (phase === 0) addLabel('Ponte salina', [0, beakerY + 96, -6], p.guide, 10);
        anchor = phase === 1 ? [-54, plateBottom + 40, 0] : phase === 2 ? [54, plateBottom + 40, 0] : [0, wireY + 8, 0];
      }
    } else if (kind === 'daniell') {
      if (alt) {
        // Casco de ferro com bloco de magnésio: o magnésio vira ânodo de sacrifício.
        drawShadowRect(ctx, camera, 0, floorY, 108, 44, tema);
        pushBox(items, ctx, camera, [0, floorY + 24, 0], [220, 48, 80], p.water, 0.3);
        pushBox(items, ctx, camera, [0, floorY + 40, 0], [170, 26, 44], p.metalDark);
        const mgW = 30 - 14 * smoothStep(u);
        pushBox(items, ctx, camera, [0, floorY + 20, 26], [mgW, 14, 12], p.zincIon);
        const path: Vec3[] = [[0, floorY + 22, 26], [-40, floorY + 30, 22], [-70, floorY + 40, 22]];
        pushElectronFlow(items, ctx, camera, path, t, p.electron, 5, 0.5);
        for (let i = 0; i < 4; i++) {
          const k = (t * 0.4 + i / 4) % 1;
          pushSphere3D(items, ctx, camera, [Math.sin(i * 2) * 10, floorY + 14 - k * 4, 34 + k * 18], 3.6, p.zincIon, { alpha: 1 - k });
        }
        addLabel('Mg se oxida (sacrifício)', [0, floorY - 4, 40], p.zinc);
        addLabel('Ferro recebe e⁻', [-60, floorY + 66, 0], p.electron);
        addLabel('E°(Mg) < E°(Fe)', [70, floorY + 70, 0], p.guide, 10.5);
        anchor = [0, floorY + 22, 26];
      } else {
        const running = phase >= 2;
        const wear = running ? smoothStep(u) : 0;
        twoCells(p.zincIon, p.copperIon, 0.34 - 0.12 * wear, 12 - 4 * wear, 10 + 4 * wear);
        const bridge = saltBridge();
        pushWire(items, ctx, camera, [[-54, plateBottom + plateH, 0], [-54, wireY, 0], [-18, wireY, 0]], p.metal);
        pushWire(items, ctx, camera, [[18, wireY, 0], [54, wireY, 0], [54, plateBottom + plateH, 0]], p.metal);
        pushBox(items, ctx, camera, [0, wireY, 0], [36, 22, 16], p.metalDark);
        if (running) pushElectronFlow(items, ctx, camera, wirePath, t, p.electron, 6);
        if (phase === 1) {
          // Escada de potenciais: altura proporcional a E°, com o zero do hidrogênio.
          const zeroY = floorY + 70;
          pushBox(items, ctx, camera, [-96, zeroY - 0.76 * 22 / 2, 34], [10, 0.76 * 22, 10], p.zinc);
          pushBox(items, ctx, camera, [96, zeroY + 0.34 * 22 / 2, 34], [10, 0.34 * 22, 10], p.copper);
          pushRope3D(items, ctx, camera, [-108, zeroY, 34], [108, zeroY, 34], p.guide, { width: 1.2 });
          addLabel('−0,76 V', [-96, zeroY - 26, 34], p.zinc);
          addLabel('+0,34 V', [96, zeroY + 18, 34], p.copper);
        }
        if (phase === 3) {
          for (let i = 0; i < 6; i++) {
            const k = (t * 0.3 + i / 6) % 1;
            const toZn = i % 2 === 0;
            pushSphere3D(items, ctx, camera, alongPath(toZn ? [...bridge].reverse() : bridge, k), 3.6, toZn ? p.anion : p.cation);
          }
          addLabel('NO₃⁻ → Zn · K⁺ → Cu', [0, floorY + 34, 44], p.guide, 10.5);
        }
        addLabel(running ? '1,10 V' : '— V', [0, wireY + 20, 8], p.accent, 12.5);
        addLabel('Zn | Zn²⁺', [-54, floorY - 6, 26], p.zinc);
        addLabel('Cu²⁺ | Cu', [54, floorY - 6, 26], p.copper);
        anchor = phase === 3 ? [0, beakerY + 82, -6] : phase === 1 ? [96, floorY + 74, 34] : [0, wireY, 0];
      }
    } else if (kind === 'eletrolise') {
      if (alt) {
        // Cuba de Hall-Héroult: alumínio líquido no fundo, ânodos de carbono em cima.
        drawShadowRect(ctx, camera, 0, floorY, 104, 44, tema);
        pushBox(items, ctx, camera, [0, floorY + 30, 0], [200, 60, 84], p.metalDark);
        pushBox(items, ctx, camera, [0, floorY + 66, 0], [184, 14, 70], p.heat, 0.32);
        pushBox(items, ctx, camera, [0, floorY + 52, 0], [184, 12, 70], p.aluminum);
        const burn = 6 * smoothStep(u);
        for (const x of [-56, 0, 56]) {
          pushBox(items, ctx, camera, [x, floorY + 96 + burn / 2, 0], [36, 30 - burn, 40], p.carbon);
          pushBubbles(items, ctx, camera, x, floorY + 78, 40, t + x * 0.01, p.gas, 3, 3);
        }
        pushWire(items, ctx, camera, [[-56, floorY + 112, 0], [-56, floorY + 126, 0], [56, floorY + 126, 0], [56, floorY + 112, 0]], p.alert);
        for (let i = 0; i < 4; i++) {
          const k = (t * 0.35 + i / 4) % 1;
          pushSphere3D(items, ctx, camera, [-70 + i * 46, floorY + 74 - k * 14, 20], 4.2, p.cation, { alpha: 1 - k * 0.6 });
        }
        addLabel('Al³⁺ + 3 e⁻ → Al(l)', [0, floorY + 40, 46], p.aluminum);
        addLabel('C + O²⁻ → CO₂ (ânodo se gasta)', [0, floorY + 140, 0], p.carbon, 10.5);
        addLabel('Criolita fundida', [96, floorY + 74, 36], p.heat, 10);
        anchor = [0, floorY + 58, 0];
      } else {
        const aqueous = phase === 3;
        const molten = phase === 2 || phase === 4;
        drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
        pushBox(items, ctx, camera, [0, floorY + 6, 0], [176, 12, 70], p.bench);
        pushBox(items, ctx, camera, [0, floorY + 42, 0], [124, 56, 46], aqueous ? p.water : molten ? p.heat : p.neutral, aqueous ? 0.26 : molten ? 0.28 : 0.14);
        pushGlassTank(items, ctx, camera, 0, floorY + 12, 132, 72, 52, p.glass);
        pushPlate(items, ctx, camera, -40, floorY + 18, 80, 8, p.metal);
        pushPlate(items, ctx, camera, 40, floorY + 18, 80, 8, p.carbon);
        // Fonte em cima: polo − ligado ao cátodo (esquerda), polo + ao ânodo (direita).
        pushBox(items, ctx, camera, [0, floorY + 122, 0], [54, 26, 24], p.metalDark);
        pushBox(items, ctx, camera, [-18, floorY + 137, 0], [10, 5, 10], p.base);
        pushBox(items, ctx, camera, [18, floorY + 137, 0], [10, 5, 10], p.acid);
        const toCathode: Vec3[] = [[-18, floorY + 122, 0], [-40, floorY + 122, 0], [-40, floorY + 98, 0]];
        const fromAnode: Vec3[] = [[40, floorY + 98, 0], [40, floorY + 122, 0], [18, floorY + 122, 0]];
        pushWire(items, ctx, camera, toCathode, p.metal);
        pushWire(items, ctx, camera, fromAnode, p.metal);
        pushElectronFlow(items, ctx, camera, toCathode, t, p.electron, 3, 0.45);
        pushElectronFlow(items, ctx, camera, fromAnode, t, p.electron, 3, 0.45);
        if (phase >= 2) {
          for (let i = 0; i < 4; i++) {
            const k = (t * 0.4 + i / 4) % 1;
            pushSphere3D(items, ctx, camera, [-6 - k * 26, floorY + 30 + i * 11, 10], 4.2, aqueous ? p.water : p.sodium, { alpha: 1 - k * 0.4 });
            pushSphere3D(items, ctx, camera, [6 + k * 26, floorY + 34 + i * 11, -6], 4.6, p.chlorine, { alpha: 1 - k * 0.4 });
          }
          pushBubbles(items, ctx, camera, 52, floorY + 30, 50, t, p.chlorine, 5, 3.4);
          if (aqueous) pushBubbles(items, ctx, camera, -52, floorY + 30, 50, t + 0.5, p.gas, 6, 3.2);
          else for (let i = 0; i < 3; i++) pushSphere3D(items, ctx, camera, [-50, floorY + 24 + i * 9, 10], 3.4 + smoothStep(u) * 1.6, p.sodium);
        }
        if (phase <= 1) {
          addLabel('Polo −', [-30, floorY + 148, 0], p.base, 10.5);
          addLabel('Polo +', [30, floorY + 148, 0], p.acid, 10.5);
        }
        addLabel(aqueous ? 'Cátodo (−): H₂' : molten ? 'Cátodo (−): Na' : 'Cátodo (−) reduz', [-58, floorY - 6, 28], p.base);
        addLabel(phase >= 2 ? 'Ânodo (+): Cl₂' : 'Ânodo (+) oxida', [58, floorY - 6, 28], p.acid);
        if (molten) addLabel('NaCl a 801 °C', [0, floorY + 92, 28], p.heat, 10.5);
        if (aqueous) addLabel('Sobra NaOH', [0, floorY + 92, 28], p.water, 10.5);
        anchor = phase === 0 ? [0, floorY + 122, 0] : phase === 1 ? [-40, floorY + 60, 0] : [-40, floorY + 40, 0];
      }
    } else {
      // Faraday: cuba de CuSO₄ (ou de prata), amperímetro e contador de carga.
      const silver = alt;
      const grow = smoothStep(Math.min(1, u * 1.1));
      const charge = Math.round(chargeCoulombs(FARADAY_CASE.currentA, FARADAY_CASE.seconds) * grow / 100) * 100;
      drawShadowRect(ctx, camera, 0, floorY, 92, 40, tema);
      pushBox(items, ctx, camera, [0, floorY + 6, 0], [176, 12, 70], p.bench);
      pushBox(items, ctx, camera, [0, floorY + 42, 0], [124, 56, 46], silver ? p.neutral : p.copperIon, silver ? 0.16 : 0.3);
      pushGlassTank(items, ctx, camera, 0, floorY + 12, 132, 72, 52, p.glass);
      const layer = phase >= 3 || silver ? 2 + 7 * grow : 2 + 3 * grow;
      pushPlate(items, ctx, camera, -40, floorY + 18, 80, 6, p.metal);
      pushPlate(items, ctx, camera, -40 + 3 + layer / 2, floorY + 18, 62, layer, silver ? p.silver : p.copper);
      pushPlate(items, ctx, camera, 40, floorY + 18, 80, 8, p.metalDark);
      pushBox(items, ctx, camera, [0, floorY + 122, 0], [54, 26, 24], p.metalDark);
      const loop: Vec3[] = [[-18, floorY + 122, 0], [-40, floorY + 122, 0], [-40, floorY + 98, 0]];
      pushWire(items, ctx, camera, loop, p.metal);
      pushWire(items, ctx, camera, [[40, floorY + 98, 0], [40, floorY + 122, 0], [18, floorY + 122, 0]], p.metal);
      pushElectronFlow(items, ctx, camera, loop, t, p.electron, phase >= 1 ? 4 : 3, 0.45);
      // Íons chegando ao cátodo: Cu²⁺ leva um par de elétrons, Ag⁺ um só.
      if (phase >= 2) {
        for (let i = 0; i < 3; i++) {
          const k = (t * 0.4 + i / 3) % 1;
          const ion: Vec3 = [20 - k * 52, floorY + 34 + i * 16, 10];
          pushSphere3D(items, ctx, camera, ion, 5, silver ? p.silver : p.copperIon, { alpha: 1 - k * 0.3 });
          const pairs = silver ? 1 : 2;
          for (let e = 0; e < pairs; e++) pushSphere3D(items, ctx, camera, [ion[0] - 7, ion[1] + (e === 0 ? 5 : -5), 14], 2.6, p.electron);
        }
      }
      addLabel('5 A · 3 h', [0, floorY + 146, 0], p.accent, 12);
      if (phase === 0) addLabel(`Q = ${charge.toLocaleString('pt-BR')} C`, [0, floorY + 92, 28], p.electron);
      if (phase === 1) addLabel(`${(electronMols(charge)).toFixed(2).replace('.', ',')} mol de e⁻`, [0, floorY + 92, 28], p.electron);
      if (phase === 2) addLabel(silver ? 'Ag⁺ + e⁻ → Ag' : 'Cu²⁺ + 2 e⁻ → Cu', [0, floorY + 92, 28], p.copperIon);
      if (phase >= 3) {
        const mass = depositedMass(FARADAY_CASE.currentA, FARADAY_CASE.seconds * grow, silver ? 108 : 63.5, silver ? 1 : 2);
        addLabel(`${mass.toFixed(1).replace('.', ',')} g de ${silver ? 'Ag' : 'Cu'}`, [-40, floorY - 6, 30], silver ? p.silver : p.copper, 12);
      }
      anchor = phase === 0 ? [0, floorY + 122, 0] : [-40, floorY + 50, 0];
    }

    finish(anchor, hotspot);
  };
}
