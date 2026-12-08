import React, { useEffect, useRef, useState } from 'react';
import type { OverlayBox } from './immersiveLayout';
import {
  ImmersiveShell, makeParticles, paintBackdrop, placeHotspot, useImmersiveCanvas, useImmersiveState,
  type ImmersiveFrame, type ImmersivePhase, type TemaDaCena,
} from './immersiveStage';
import {
  CANONICAL_ANGLE_DEG, CANONICAL_MASS_KG, HEAVY_MASS_KG, KINETIC_MU, STATIC_LOCK_MU,
  degToRad, forcesOnIncline, inclineSceneAt, type InclinedScenario,
} from './inclinedPlanePhysics';
import {
  hexRgba, measureVolumetricStage, paintGroundShadow, project3D, pushOrientedBox,
  pushShadedFace, pushVectorArrow3D, vAdd, vMix, vScale, writeCanvasLabel,
  type Camera3D, type RenderItem3D, type StageRect, type Vec3,
} from './physics3d';

/**
 * Piloto 3D de Física — Plano Inclinado (`summary-fisica-plano-inclinado`).
 *
 * Em vez de um diagrama estático, a rampa 3D inclina-se no espaço, o peso se
 * decompõe em Px e Py com a normal encurtando para P·cos θ, o bloco acelera
 * rampa abaixo deixando marcas estroboscópicas de MRUV, o atrito freia ou trava
 * o contato e a última etapa compara 10 kg contra 20 kg descendo juntos.
 */

const fmt1 = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const INCLINED_PHASES: readonly ImmersivePhase[] = [
  {
    title: ['Inclinar muda', 'a normal.'],
    kicker: '01 / Inclinação da rampa',
    rail: 'Rampa',
    text: 'O peso continua apontando na vertical para baixo, mas a rampa gira. Quanto maior o ângulo θ, menor a pressão contra a superfície — e menor fica a normal.',
    number: '30°',
    unit: 'Ângulo da rampa',
    action: 'Decompor o peso',
    label: 'Força peso e normal',
    detail: 'Na horizontal (0°), N = P. Ao inclinar a 30°, a normal cai para P·cos 30° ≈ 86,6% do peso: ela não é reação do peso e nunca excede a componente perpendicular.',
    predict: {
      question: 'Num plano inclinado de 30°, a força normal N é…',
      options: ['Menor que o peso (N = P·cos θ)', 'Igual ao peso (N = P)'],
      right: 0,
      why: 'A normal equilibra apenas a componente perpendicular do peso (Py = P·cos θ), que é sempre menor que P quando θ > 0°.',
    },
  },
  {
    title: ['O peso', 'se divide.'],
    kicker: '02 / Decomposição vetorial',
    rail: 'Vetores',
    text: 'Alinhando os eixos à rampa, o peso P (100 N) se separa em Px = P·sen 30° = 50 N, que puxa ladeira abaixo, e Py = P·cos 30° ≈ 86,6 N, que a normal equilibra.',
    number: '50 N',
    unit: 'Px = P · sen 30°',
    action: 'Soltar sem atrito',
    label: 'Componentes Px e Py',
    detail: 'Pegadinha clássica: seno acompanha a componente paralela à rampa (que cresce com θ); cosseno acompanha a perpendicular (que vale P em 0° e zera em 90°).',
    predict: {
      question: 'Sem atrito, qual componente acelera o bloco rampa abaixo?',
      options: ['Px = P·sen θ', 'Py = P·cos θ'],
      right: 0,
      why: 'Py é cancelada pela normal N. Só a componente paralela Px = P·sen θ sobra como força resultante ao longo do plano.',
    },
  },
  {
    title: ['Desliza em', 'MRUV.'],
    kicker: '03 / Descida sem atrito',
    rail: 'Descer',
    text: 'Com resultante constante Px = m·g·sen 30°, o bloco desce acelerado a 5,0 m/s². Repare nas marcas de tempo iguais: a distância percorrida cresce a cada instante.',
    number: '5,0 m/s²',
    unit: 'a = g · sen 30°',
    action: 'Adicionar atrito',
    label: 'Aceleração constante',
    detail: 'Como a massa aparece nos dois lados de m·a = m·g·sen θ, ela se cancela: o bloco acelera a g·sen 30° = 5,0 m/s² com marcas cada vez mais espaçadas (s = ½·a·t²).',
    predict: {
      question: 'Com atrito cinético na rampa, para onde aponta a força de atrito?',
      options: ['Rampa acima, contra o deslizamento', 'Rampa abaixo, junto com Px'],
      right: 0,
      why: 'O atrito sempre se opõe ao deslizamento relativo entre o bloco e a superfície: como o bloco desce, fat aponta rampa acima.',
    },
  },
  {
    title: ['O atrito', 'freia o bloco.'],
    kicker: '04 / Superfície com atrito',
    rail: 'Atrito',
    text: 'A faixa áspera gera atrito cinético fat = μc·N rampa acima. A resultante cai para Px − fat, reduzindo a aceleração de 5,0 para 2,8 m/s².',
    number: '2,8 m/s²',
    unit: 'Com atrito cinético',
    action: 'Comparar as massas',
    label: 'Atrito cinético',
    detail: `Com μc = ${KINETIC_MU.toLocaleString('pt-BR')} e N ≈ 86,6 N, fat ≈ 21,7 N. A resultante cai de 50 N para 28,3 N — se μe superasse tan 30° ≈ 0,58, o bloco nem sairia do lugar.`,
    predict: {
      question: 'Sem atrito, um bloco de 20 kg desce mais rápido que um de 10 kg?',
      options: ['Não: ambos descem com a mesma aceleração', 'Sim: o mais pesado chega antes'],
      right: 0,
      why: 'Dobrar a massa dobra Px, mas dobra também a inércia (m). Na razão a = Px/m = g·sen θ, a massa se cancela.',
    },
  },
  {
    title: ['E se dobrar', 'a massa?'],
    kicker: '05 / Compare os cenários',
    rail: 'Massas',
    text: 'O bloco de 20 kg tem o dobro do peso e o dobro de Px, mas também o dobro de inércia. Sem atrito, 10 kg e 20 kg descem lado a lado a 5,0 m/s².',
    number: '5,0 m/s²',
    unit: '10 kg e 20 kg juntos',
    action: 'Rever a experiência',
    label: 'Independe da massa',
    detail: 'A proporção entre força motriz (m·g·sen θ) e inércia (m) é idêntica para qualquer corpo. Só a resistência do ar ou atritos dependentes de área quebrariam o empate.',
  },
];

const CENARIO_TRAVADO = {
  text: `Com atrito estático alto (μe = ${STATIC_LOCK_MU.toLocaleString('pt-BR')} > tan 30° ≈ 0,58), o atrito iguala Px nos dois blocos. Tanto 10 kg quanto 20 kg ficam travados em repouso.`,
  detail: 'A condição de escorregamento iminente é tan θ = μe: a massa também se cancela no equilíbrio estático, porque o atrito máximo μe·m·g·cos θ dobra junto com Px.',
  reading: { number: 'a = 0', unit: 'Atrito estático trava' },
  label: 'Equilíbrio estático',
};

const PALETA_FISICA: Record<TemaDaCena, {
  rampDeck: string;
  rampSide: string;
  rampWall: string;
  pad: string;
  padGroove: string;
  brass: string;
  blockLightTop: string;
  blockLightFront: string;
  blockLightSide: string;
  blockHeavyTop: string;
  blockHeavyFront: string;
  blockHeavySide: string;
  weight: string;
  normal: string;
  px: string;
  py: string;
  friction: string;
  guide: string;
  benchGrid: string;
  finish: string;
  heatGlow: string;
}> = {
  noite: {
    rampDeck: '#334d73',
    rampSide: '#233654',
    rampWall: '#1b2b44',
    pad: '#52342c',
    padGroove: '#7a493c',
    brass: '#d8b46c',
    blockLightTop: '#e0a95b',
    blockLightFront: '#c9883b',
    blockLightSide: '#9e6525',
    blockHeavyTop: '#6ea8e5',
    blockHeavyFront: '#4e86c7',
    blockHeavySide: '#38659c',
    weight: '#f47b70',
    normal: '#7ac7ff',
    px: '#f7c962',
    py: '#b7a4f7',
    friction: '#ff8e53',
    guide: '#c9d7f088',
    benchGrid: '#93b9ff22',
    finish: '#dbe7ff',
    heatGlow: '#ff964f',
  },
  caderno: {
    rampDeck: '#8598ad',
    rampSide: '#64778c',
    rampWall: '#526477',
    pad: '#73483c',
    padGroove: '#4f2f26',
    brass: '#9a6d1c',
    blockLightTop: '#cc8735',
    blockLightFront: '#b06d22',
    blockLightSide: '#8c5316',
    blockHeavyTop: '#3e73b5',
    blockHeavyFront: '#2c5a96',
    blockHeavySide: '#204473',
    weight: '#bd3328',
    normal: '#1c5da6',
    px: '#b26808',
    py: '#6542a8',
    friction: '#c44a14',
    guide: '#3a302680',
    benchGrid: '#2a55a51c',
    finish: '#2a2118',
    heatGlow: '#d95b16',
  },
};

const RAMP_LEN = 176;
const TOE_X = 80;
const BASE_Y = -44;

export function makeInclinedPlanePainter() {
  const particles = makeParticles(18);
  let phaseStart = 0;
  return (
    frame: ImmersiveFrame,
    phase: number,
    scenario: InclinedScenario,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, pal, tema, elapsed, still, mobile, zoom } = frame;
    const cor = PALETA_FISICA[tema];
    paintBackdrop(frame, particles);

    if (frame.changed) phaseStart = elapsed;
    const localElapsed = Math.max(0, elapsed - phaseStart);
    const state = inclineSceneAt(phase, scenario, localElapsed, still);
    const rad = degToRad(state.angleDeg);
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);
    const twin = state.blocks.length > 1;
    const halfDepth = twin ? 52 : 31;

    // Referencial da rampa: u desce o plano, v aponta na normal (para cima-direita), w cruza a largura.
    const uDown: Vec3 = [cosA, -sinA, 0];
    const vNormDir: Vec3 = [sinA, cosA, 0];
    const wAcross: Vec3 = [0, 0, 1];
    const topLeftX = TOE_X - RAMP_LEN * cosA;
    const topLeftY = BASE_Y + RAMP_LEN * sinA;

    // Câmera suave: balanço sutil quando livre, mas respeita o arraste e os botões da casca.
    const rot = frame.rotation + (still || frame.dragging ? 0 : Math.sin(elapsed * 0.25) * 0.055);
    const tilt = frame.tilt;

    // Autoajuste exato dentro do palco medido para nunca cortar em 390 px nem 834 px.
    const probeCam: Camera3D = { cx: 0, cy: 0, scale: 1, rotation: rot, tilt, distance: 860 };
    const probePts: Vec3[] = [
      [topLeftX - 18, BASE_Y - 12, -halfDepth],
      [topLeftX - 18, topLeftY + 56, halfDepth],
      [TOE_X + 26, BASE_Y - 52, -halfDepth],
      [TOE_X + 26, BASE_Y + 34, halfDepth],
    ];
    const projectedProbe = probePts.map(p => project3D(p, probeCam));
    const minPx = Math.min(...projectedProbe.map(p => p.x));
    const maxPx = Math.max(...projectedProbe.map(p => p.x));
    const minPy = Math.min(...projectedProbe.map(p => p.y));
    const maxPy = Math.max(...projectedProbe.map(p => p.y));
    const spanX = Math.max(120, maxPx - minPx);
    const spanY = Math.max(110, maxPy - minPy);
    const stageW = stage.right - stage.left;
    const stageH = stage.bottom - stage.top;
    const fitScale = Math.min((stageW * 0.9) / spanX, (stageH * 0.9) / spanY) * (0.94 + (zoom - 1) * 0.55);
    const centerProbeX = (minPx + maxPx) / 2;
    const centerProbeY = (minPy + maxPy) / 2;
    const camera: Camera3D = {
      cx: (stage.left + stage.right) / 2 - centerProbeX * fitScale,
      cy: (stage.top + stage.bottom) / 2 - centerProbeY * fitScale,
      scale: fitScale,
      rotation: rot,
      tilt,
      distance: 860,
    };

    const canvasObstacles: OverlayBox[] = [];
    const registerObstacle = (pts: readonly Vec3[], pad = 6) => {
      const screen = pts.map(p => project3D(p, camera));
      const x0 = Math.min(...screen.map(p => p.x)) - pad;
      const y0 = Math.min(...screen.map(p => p.y)) - pad;
      const x1 = Math.max(...screen.map(p => p.x)) + pad;
      const y1 = Math.max(...screen.map(p => p.y)) + pad;
      canvasObstacles.push({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 });
    };

    // 1. Bancada horizontal de referência (grade em perspectiva no piso y = BASE_Y).
    ctx.save();
    ctx.strokeStyle = cor.benchGrid;
    ctx.lineWidth = 1;
    const gridLeft = topLeftX - 28;
    const gridRight = TOE_X + 34;
    const gridZ = halfDepth + 24;
    for (let x = gridLeft; x <= gridRight + 1; x += 26) {
      const a = project3D([x, BASE_Y, -gridZ], camera);
      const b = project3D([x, BASE_Y, gridZ], camera);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    for (let z = -gridZ; z <= gridZ + 1; z += 24) {
      const a = project3D([gridLeft, BASE_Y, z], camera);
      const b = project3D([gridRight, BASE_Y, z], camera);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.restore();

    // Sombra de contato da rampa sobre a bancada.
    paintGroundShadow(ctx, camera, [
      [topLeftX - 5, BASE_Y, -halfDepth - 4],
      [TOE_X + 6, BASE_Y, -halfDepth - 4],
      [TOE_X + 6, BASE_Y, halfDepth + 5],
      [topLeftX - 5, BASE_Y, halfDepth + 5],
    ], tema);

    const items: RenderItem3D[] = [];

    // 2. Cunha 3D do plano inclinado (5 faces sólidas com iluminação direcional).
    // No sistema de projeção (dist / (dist + z)), -z é FRENTE (perto da câmera) e +z é FUNDO.
    const tlF: Vec3 = [topLeftX, topLeftY, -halfDepth];
    const tlB: Vec3 = [topLeftX, topLeftY, halfDepth];
    const blF: Vec3 = [topLeftX, BASE_Y, -halfDepth];
    const blB: Vec3 = [topLeftX, BASE_Y, halfDepth];
    const toeF: Vec3 = [TOE_X, BASE_Y, -halfDepth];
    const toeB: Vec3 = [TOE_X, BASE_Y, halfDepth];

    // Base, fundo vertical, triângulo traseiro, triângulo frontal e pista inclinada (com cullBackface).
    pushShadedFace(items, ctx, camera, [blB, blF, toeF, toeB], cor.rampWall, { shininess: 0.1, zBias: 16 });
    pushShadedFace(items, ctx, camera, [blB, tlB, tlF, blF], cor.rampWall, { shininess: 0.16, zBias: 12 });
    pushShadedFace(items, ctx, camera, [blB, toeB, tlB], cor.rampSide, { shininess: 0.18, zBias: 14 });
    pushShadedFace(items, ctx, camera, [blF, tlF, toeF], cor.rampSide, { shininess: 0.24, zBias: 8 });
    pushShadedFace(items, ctx, camera, [tlB, toeB, toeF, tlF], cor.rampDeck, { shininess: 0.34, zBias: 4 });
    registerObstacle([tlF, tlB, blF, toeF, toeB], 4);

    // Suporte vertical metálico na lateral frontal esquerda.
    pushShadedFace(items, ctx, camera, [
      [topLeftX - 4, BASE_Y, -halfDepth - 0.5],
      [topLeftX + 4, BASE_Y, -halfDepth - 0.5],
      [topLeftX + 4, topLeftY, -halfDepth - 0.5],
      [topLeftX - 4, topLeftY, -halfDepth - 0.5],
    ], cor.brass, { shininess: 0.5, zBias: 2 });

    // Faixa de atrito áspera sobre o plano (Etapa 04 e cenário travado da Etapa 05).
    if (state.showFrictionPad) {
      const padLift = vScale(vNormDir, 0.9);
      const pTopB = vAdd(vMix(tlB, toeB, 0.05), vAdd(padLift, [0, 0, -5]));
      const pBotB = vAdd(vMix(tlB, toeB, 0.94), vAdd(padLift, [0, 0, -5]));
      const pBotF = vAdd(vMix(tlF, toeF, 0.94), vAdd(padLift, [0, 0, 5]));
      const pTopF = vAdd(vMix(tlF, toeF, 0.05), vAdd(padLift, [0, 0, 5]));
      pushShadedFace(items, ctx, camera, [pTopB, pBotB, pBotF, pTopF], cor.pad, {
        shininess: 0.08,
        strokeColor: cor.padGroove,
        zBias: 1,
      });
      // Sulcos táteis transversais na superfície áspera.
      for (let i = 1; i <= 11; i++) {
        const f = 0.08 + (i / 12) * 0.82;
        const ga = project3D(vAdd(vMix(tlB, toeB, f), vAdd(vScale(vNormDir, 1.3), [0, 0, -6])), camera);
        const gb = project3D(vAdd(vMix(tlF, toeF, f), vAdd(vScale(vNormDir, 1.3), [0, 0, 6])), camera);
        items.push({
          z: (ga.z + gb.z) / 2,
          draw: () => {
            ctx.save();
            ctx.strokeStyle = cor.padGroove;
            ctx.lineWidth = 1.3;
            ctx.globalAlpha = 0.72;
            ctx.beginPath(); ctx.moveTo(ga.x, ga.y); ctx.lineTo(gb.x, gb.y); ctx.stroke();
            ctx.restore();
          },
        });
      }
    }

    // Divisória das duas pistas e linha de chegada na etapa de comparação de massas.
    if (twin) {
      const midTop = project3D(vAdd([topLeftX, topLeftY, 0], vScale(vNormDir, 1.4)), camera);
      const midBot = project3D(vAdd([TOE_X, BASE_Y, 0], vScale(vNormDir, 1.4)), camera);
      const finB = project3D(vAdd(vMix(tlB, toeB, 0.86), vScale(vNormDir, 1.4)), camera);
      const finF = project3D(vAdd(vMix(tlF, toeF, 0.86), vScale(vNormDir, 1.4)), camera);
      items.push({
        z: (midTop.z + midBot.z) / 2 - 1,
        draw: () => {
          ctx.save();
          ctx.strokeStyle = hexRgba(cor.finish, 0.55);
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(midTop.x, midTop.y); ctx.lineTo(midBot.x, midBot.y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = hexRgba(cor.brass, 0.88);
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(finB.x, finB.y); ctx.lineTo(finF.x, finF.y); ctx.stroke();
          ctx.restore();
        },
      });
    }

    // Transferidor de latão no vértice da inclinação (na face frontal -halfDepth).
    const arcRadius = 42;
    const arcPoints: Vec3[] = [];
    for (let i = 0; i <= 14; i++) {
      const a = (i / 14) * rad;
      arcPoints.push([TOE_X - Math.cos(a) * arcRadius, BASE_Y + Math.sin(a) * arcRadius, -halfDepth - 1.5]);
    }
    const arcScreen = arcPoints.map(p => project3D(p, camera));
    const arcCenter = project3D([TOE_X, BASE_Y, -halfDepth - 1.5], camera);
    items.push({
      z: arcCenter.z - 6,
      draw: () => {
        ctx.save();
        ctx.fillStyle = hexRgba(cor.brass, 0.2);
        ctx.beginPath();
        ctx.moveTo(arcCenter.x, arcCenter.y);
        arcScreen.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = cor.brass;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        arcScreen.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        ctx.restore();
      },
    });

    // 3. Blocos 3D, marcas estroboscópicas, sombra de contato e vetores de força.
    const labels: (() => void)[] = [];
    const usableStart = 0.16;
    const usableEnd = 0.84;
    const pointOnRamp = (sNorm: number, laneZ: number, lift = 0): Vec3 => {
      const dist = (usableStart + sNorm * (usableEnd - usableStart)) * RAMP_LEN;
      return vAdd(
        vAdd([topLeftX, topLeftY, laneZ], vScale(uDown, dist)),
        vScale(vNormDir, lift),
      );
    };

    let hotspotAnchor: Vec3 = pointOnRamp(0.38, 0, 22);
    const forceScale = twin ? 0.26 : 0.44;

    for (const block of state.blocks) {
      // Na pista dupla: bloco de 10 kg (lane -1) fica na pista de trás (+27) e 20 kg (lane +1) na pista da frente (-27).
      const laneZ = -block.lane * 27;
      const bLen = 29 * block.sizeScale;
      const bHeight = 21 * block.sizeScale;
      const bWidth = 24 * block.sizeScale;
      const { kinematics, forces } = block;

      // Marcas estroboscópicas em intervalos iguais de tempo (provam MRUV).
      for (const sMark of kinematics.strobes) {
        const markOrigin = pointOnRamp(sMark, laneZ, 1.8);
        const mkCorners = [
          vAdd(markOrigin, vAdd(vScale(uDown, -bLen * 0.46), vScale(wAcross, -bWidth * 0.46))),
          vAdd(markOrigin, vAdd(vScale(uDown, bLen * 0.46), vScale(wAcross, -bWidth * 0.46))),
          vAdd(markOrigin, vAdd(vScale(uDown, bLen * 0.46), vScale(wAcross, bWidth * 0.46))),
          vAdd(markOrigin, vAdd(vScale(uDown, -bLen * 0.46), vScale(wAcross, bWidth * 0.46))),
        ];
        const mkScreen = mkCorners.map(p => project3D(p, camera));
        items.push({
          z: mkScreen.reduce((s, p) => s + p.z, 0) / 4 - 4,
          draw: () => {
            ctx.save();
            ctx.globalAlpha = 0.4 * kinematics.alpha;
            ctx.fillStyle = block.lane > 0 ? cor.blockHeavyTop : cor.blockLightTop;
            ctx.strokeStyle = pal.texto;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            mkScreen.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          },
        });
      }

      const baseCenter = pointOnRamp(kinematics.sNorm, laneZ, 1.6);
      const cm = vAdd(baseCenter, vScale(vNormDir, bHeight * 0.52));

      // Sombra de contato do bloco na superfície inclinada (+ brilho térmico no atrito).
      const shCorners = [
        vAdd(baseCenter, vAdd(vScale(uDown, -bLen * 0.56), vScale(wAcross, -bWidth * 0.55))),
        vAdd(baseCenter, vAdd(vScale(uDown, bLen * 0.56), vScale(wAcross, -bWidth * 0.55))),
        vAdd(baseCenter, vAdd(vScale(uDown, bLen * 0.56), vScale(wAcross, bWidth * 0.55))),
        vAdd(baseCenter, vAdd(vScale(uDown, -bLen * 0.56), vScale(wAcross, bWidth * 0.55))),
      ];
      const shScreen = shCorners.map(p => project3D(p, camera));
      items.push({
        z: shScreen.reduce((s, p) => s + p.z, 0) / 4 - 4.5,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = kinematics.alpha * (state.frictionHeat > 0.1 ? 0.62 : 0.35);
          ctx.fillStyle = state.frictionHeat > 0.1
            ? hexRgba(cor.heatGlow, 0.38 + state.frictionHeat * 0.44)
            : tema === 'noite' ? '#040812' : '#2a2118';
          ctx.beginPath();
          shScreen.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        },
      });

      const isHeavy = block.massKg >= HEAVY_MASS_KG;
      const boxVerts = pushOrientedBox(
        items, ctx, camera, baseCenter, uDown, vNormDir, wAcross, bLen, bHeight, bWidth,
        isHeavy
          ? { top: cor.blockHeavyTop, front: cor.blockHeavyFront, side: cor.blockHeavySide }
          : { top: cor.blockLightTop, front: cor.blockLightFront, side: cor.blockLightSide },
        { alpha: kinematics.alpha, shininess: 0.44, zBias: -14 },
      );
      registerObstacle(boxVerts, 4);

      // Etiqueta da massa gravada sobre a face frontal (-wAcross) ou topo do bloco.
      const faceCenter = project3D(vAdd(cm, vScale(wAcross, -bWidth * 0.54)), camera);
      labels.push(() => {
        ctx.save();
        ctx.globalAlpha = kinematics.alpha;
        ctx.font = `700 ${Math.max(10.5, Math.round(11.5 * faceCenter.scale))}px Inter, Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = isHeavy ? cor.blockHeavySide : cor.blockLightSide;
        ctx.strokeText(`${block.massKg} kg`, faceCenter.x, faceCenter.y);
        ctx.fillStyle = '#fffaf0';
        ctx.fillText(`${block.massKg} kg`, faceCenter.x, faceCenter.y);
        ctx.restore();
      });

      // Vetores de força partindo do centro de massa — sempre visíveis à frente da cunha.
      const pLen = forces.weightN * forceScale;
      const nLen = forces.normalN * forceScale;
      const pxLen = forces.pxN * forceScale * state.decompProgress;
      const pyLen = forces.pyN * forceScale * state.decompProgress;
      const fLen = forces.frictionN * forceScale;

      const tipP: Vec3 = vAdd(cm, [0, -pLen, 0]);
      const tipN: Vec3 = vAdd(cm, vScale(vNormDir, nLen));
      const tipPx: Vec3 = vAdd(cm, vScale(uDown, pxLen));
      const tipPy: Vec3 = vAdd(cm, vScale(vNormDir, -pyLen));
      const tipF: Vec3 = vAdd(cm, vScale(uDown, -fLen));

      // Peso (sempre vertical para baixo) e Normal (sempre perpendicular ao plano).
      pushVectorArrow3D(items, ctx, camera, cm, tipP, cor.weight, { width: 3.4, alpha: kinematics.alpha, zBias: -85 });
      pushVectorArrow3D(items, ctx, camera, cm, tipN, cor.normal, { width: 3.4, alpha: kinematics.alpha, zBias: -85 });

      // Decomposição em Px e Py + projeções ortogonais pontilhadas.
      if (state.showDecomposition && state.decompProgress > 0.05) {
        const dAlpha = kinematics.alpha * state.decompProgress;
        pushVectorArrow3D(items, ctx, camera, cm, tipPx, cor.px, { width: 3.3, alpha: dAlpha, zBias: -88 });
        if (!twin) {
          pushVectorArrow3D(items, ctx, camera, cm, tipPy, cor.py, { width: 2.8, alpha: dAlpha * 0.92, zBias: -84 });
          const pTipScreen = project3D(tipP, camera);
          const pxScreen = project3D(tipPx, camera);
          const pyScreen = project3D(tipPy, camera);
          items.push({
            z: Math.min(pTipScreen.z, pxScreen.z, pyScreen.z) - 82,
            draw: () => {
              ctx.save();
              ctx.globalAlpha = dAlpha * 0.72;
              ctx.strokeStyle = cor.guide;
              ctx.setLineDash([4, 4]);
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.moveTo(pTipScreen.x, pTipScreen.y); ctx.lineTo(pxScreen.x, pxScreen.y);
              ctx.moveTo(pTipScreen.x, pTipScreen.y); ctx.lineTo(pyScreen.x, pyScreen.y);
              ctx.stroke();
              ctx.restore();
            },
          });
        }
      }

      // Força de atrito (rampa acima).
      if (state.showFrictionPad && forces.frictionN > 0.5) {
        pushVectorArrow3D(items, ctx, camera, cm, tipF, cor.friction, { width: 3.3, alpha: kinematics.alpha, zBias: -88 });
      }

      // Legendas vetoriais limpas (na etapa dupla, rotula o bloco de 20 kg da frente para evitar poluição).
      if (!twin || isHeavy) {
        const sP = project3D(vAdd(tipP, [6, -12, 0]), camera);
        const sN = project3D(vAdd(tipN, vScale(vNormDir, 12)), camera);
        labels.push(() => {
          writeCanvasLabel(ctx, twin ? `P = ${Math.round(forces.weightN)} N` : 'P', sP.x, sP.y, {
            color: cor.weight, haloColor: pal.fundo, bounds: stage, alpha: kinematics.alpha, obstacles: canvasObstacles,
          });
          writeCanvasLabel(ctx, 'N', sN.x, sN.y, {
            color: cor.normal, haloColor: pal.fundo, bounds: stage, alpha: kinematics.alpha, obstacles: canvasObstacles,
          });
        });
        if (state.showDecomposition && state.decompProgress > 0.4) {
          const sPx = project3D(vAdd(tipPx, vScale(uDown, 14)), camera);
          labels.push(() => {
            writeCanvasLabel(ctx, twin ? `Px = ${Math.round(forces.pxN)} N` : 'Px', sPx.x, sPx.y, {
              color: cor.px, haloColor: pal.fundo, bounds: stage, alpha: kinematics.alpha * state.decompProgress, obstacles: canvasObstacles,
            });
          });
          if (!twin) {
            const sPy = project3D(vAdd(tipPy, vAdd(vScale(vNormDir, -10), [-12, 0, 0])), camera);
            labels.push(() => {
              writeCanvasLabel(ctx, 'Py', sPy.x, sPy.y, {
                color: cor.py, haloColor: pal.fundo, bounds: stage, alpha: kinematics.alpha * state.decompProgress, obstacles: canvasObstacles,
              });
            });
          }
        }
        if (state.showFrictionPad && forces.frictionN > 0.5) {
          const sF = project3D(vAdd(tipF, vScale(uDown, -14)), camera);
          labels.push(() => {
            writeCanvasLabel(ctx, 'fat', sF.x, sF.y, {
              color: cor.friction, haloColor: pal.fundo, bounds: stage, alpha: kinematics.alpha, obstacles: canvasObstacles,
            });
          });
        }
      }

      if (!twin || !isHeavy) {
        hotspotAnchor = phase === 1 ? tipPx
          : phase === 3 ? tipF
          : phase === 0 ? tipN
          : vAdd(cm, vScale(vNormDir, bHeight * 0.6));
      }
    }

    // Ordenação z-buffer (mais distante primeiro) e pintura das legendas por cima.
    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.draw();

    // Rótulo do ângulo θ no transferidor frontal.
    const thetaPos = project3D([
      TOE_X - Math.cos(rad * 0.5) * (arcRadius + 15),
      BASE_Y + Math.sin(rad * 0.5) * (arcRadius + 15),
      -halfDepth - 2,
    ], camera);
    writeCanvasLabel(ctx, `${Math.round(state.angleDeg)}°`, thetaPos.x, thetaPos.y, {
      color: cor.brass, haloColor: pal.fundo, bounds: stage, font: '700 12px Inter, Arial, sans-serif', obstacles: canvasObstacles,
    });

    for (const drawLabel of labels) drawLabel();

    const anchor2D = project3D(hotspotAnchor, camera);
    placeHotspot(frame, anchor2D, hotspot, {
      minY: mobile ? stage.bottom + 14 : Math.max(stage.top, 180),
      minX: mobile ? 14 : Math.min(stage.left, frame.width - 264),
      canvasObstacles,
      reserveBelow: mobile,
    });
    if (hotspot) hotspot.style.zIndex = '5';
  };
}

export default function InclinedPlaneImmersion({ temaInicial }: { temaInicial?: TemaDaCena; onPractice?: () => void }) {
  const state = useImmersiveState(INCLINED_PHASES, temaInicial, 'fisica');
  const [scenario, setScenario] = useState<InclinedScenario>('massas');
  const hotspot = useRef<HTMLButtonElement>(null);
  const painter = useRef<ReturnType<typeof makeInclinedPlanePainter> | null>(null);
  if (!painter.current) painter.current = makeInclinedPlanePainter();

  const fase = state.phase;
  useEffect(() => {
    if (fase !== INCLINED_PHASES.length - 1) setScenario('massas');
  }, [fase]);

  const travado = fase === INCLINED_PHASES.length - 1 && scenario === 'atrito-estatico';
  const live = useRef({ phase: fase, scenario });
  live.current.phase = fase;
  live.current.scenario = scenario;

  const refs = useImmersiveCanvas({
    state,
    variant: `${fase}:${scenario}`,
    // tilt negativo olha de cima para baixo sobre a pista inclinada e as duas faixas paralelas.
    camera: { rotation: -0.28, tilt: -0.32, tiltLimit: 0.62 },
    draw: frame => {
      const stage = measureVolumetricStage(refs.shell.current, frame);
      painter.current!(frame, live.current.phase, live.current.scenario, stage, hotspot.current);
    },
  });

  const sample = forcesOnIncline(CANONICAL_MASS_KG, CANONICAL_ANGLE_DEG, fase === 3 ? 0.3 : travado ? STATIC_LOCK_MU : 0, fase === 3 ? KINETIC_MU : 0);
  const descricao = travado
    ? `Plano inclinado 3D a 30° com dois blocos (10 kg e 20 kg) sobre superfície áspera (μe = 0,70): ambos permanecem travados em equilíbrio estático (a = 0).`
    : fase === 4
      ? `Plano inclinado 3D a 30° sem atrito com dois blocos lado a lado (10 kg e 20 kg) descendo juntos com a mesma aceleração de ${fmt1(sample.accelMs2)} m/s².`
      : `Plano inclinado 3D a 30° com bloco de 10 kg: peso P = 100 N decomposto em Px = 50 N e Py = N ≈ 86,6 N, aceleração ${fmt1(sample.accelMs2)} m/s².`;

  return (
    <ImmersiveShell
      state={state}
      phases={INCLINED_PHASES}
      refs={{ ...refs, hotspot }}
      sectionLabel="Cena imersiva 3D: plano inclinado"
      canvasLabel={descricao}
      eyebrow="Dinâmica · Plano inclinado"
      indicator="Exploração 3D da rampa"
      watermark="θ"
      objeto="rampa"
      reading={travado ? CENARIO_TRAVADO.reading : undefined}
      label={travado ? CENARIO_TRAVADO.label : undefined}
      text={travado ? CENARIO_TRAVADO.text : undefined}
      detailText={travado ? CENARIO_TRAVADO.detail : undefined}
      hotspotHint={fase === 4 ? 'Compare os cenários' : 'Toque para explorar'}
      footNote="g = 10 m/s² · escala vetorial proporcional"
    >
      {fase === 4 && (
        <div className="cr-compare" role="group" aria-label="Cenário do plano inclinado">
          <button
            type="button"
            className="cr-choice"
            aria-pressed={scenario === 'massas'}
            onClick={() => setScenario('massas')}
          >
            10 kg vs 20 kg (sem atrito)
          </button>
          <button
            type="button"
            className="cr-choice"
            aria-pressed={scenario === 'atrito-estatico'}
            onClick={() => setScenario('atrito-estatico')}
          >
            Atrito alto trava ambos
          </button>
        </div>
      )}
    </ImmersiveShell>
  );
}
