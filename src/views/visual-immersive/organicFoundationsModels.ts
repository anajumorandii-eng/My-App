import type { TemaDaCena } from './immersiveStage';
import {
  lerpPos,
  type Atom3D, type Bond3D, type ChemistrySceneSnapshot, type CurvedArrow3D, type Plane3D, type SceneTag3D,
} from './chemistry3d';
import type { OrganicFoundationsKey } from './organicFoundationsChapters';
import type { ReactionScenarioSlot } from './organicReactionModels';
import { vAdd, type Vec3 } from './physics3d';
import { smoothStep } from './inclinedPlanePhysics';

/**
 * Coreografias moleculares 3D puras da 1ª metade do Bloco Q3 (6 capítulos):
 * - Introdução à Química Orgânica (tetravalência, cadeias, etanol × dimetil éter)
 * - Nomenclatura de Hidrocarbonetos (cadeia dobrada de 6 C + 3-metil × 4-metil)
 * - Nomenclatura de Oxigenadas e Nitrogenadas (aldeído × cetona, amida, prioridade HOOC–CH₂–CH₂–OH)
 * - Funções Orgânicas e Propriedades (etanal dipolo–dipolo × etanol ligações de H + H₂O)
 * - Isomeria (plana, cis/trans-2-buteno travado, enantiômeros 3D do ácido lático com plano-espelho)
 * - Combustíveis Fósseis (torre 3D de destilação fracionada, forças de London, combustão CO₂ × CO)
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
// 1. INTRODUÇÃO À QUÍMICA ORGÂNICA (`introOrg`)
// ─────────────────────────────────────────────────────────────────────────────
function introOrgScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.6) * 2.5;
  const rotT = still ? 0.5 : elapsed * 0.65;
  const boundsPoints: Vec3[] = [[-116, -64, -36], [116, -64, 36], [-116, 76, 36], [116, 76, -36]];

  // Etapa 01: Tetraedro CH₄ 3D girando continuamente em torno do carbono central.
  if (phase === 0) {
    const rad = 46;
    const dirs: Vec3[] = [
      [0, 1, 0],
      [0.943, -0.333, 0],
      [-0.471, -0.333, 0.816],
      [-0.471, -0.333, -0.816],
    ];
    const cos = Math.cos(rotT);
    const sin = Math.sin(rotT);
    const rotY = (v: Vec3): Vec3 => [v[0] * cos - v[2] * sin, v[1], v[0] * sin + v[2] * cos];
    const center: Vec3 = [0, -2 + breath * 0.4, 0];
    const atoms: Atom3D[] = [
      { id: 'c0', el: 'C', pos: center, glow: { color: c.amber, intensity: 0.72 }, ringColor: c.amber },
      ...dirs.map((d, i) => {
        const rv = rotY(d);
        return {
          id: `h${i}`,
          el: 'H' as const,
          pos: shift(center, rv[0] * rad, rv[1] * rad, rv[2] * rad),
          radiusScale: 0.92,
        };
      }),
    ];
    const bonds: Bond3D[] = dirs.map((_, i) => ({ from: 'c0', to: `h${i}`, order: 1, strength: 1 }));
    const tags: SceneTag3D[] = [
      { text: 'Metano (CH₄) · 4 ligações a 109,5°', pos: [0, -60, 0], color: c.amber },
    ];
    return { atoms, bonds, tags, hotspotAnchor: center, boundsPoints };
  }

  // Etapa 02: Encadeamento de carbonos em zigue-zague 3D (butano montando-se continuamente).
  if (phase === 1) {
    const { u, alpha } = resetProgress(elapsed, still, 0.82);
    const c1: Vec3 = [-78, -14, 10];
    const c2: Vec3 = [-26, 18, -8];
    const c3: Vec3 = [26, -14, 10];
    const c4Target: Vec3 = [78, 18, -8];
    const c4 = lerpPos([108, 42, -20], c4Target, smoothStep((u - 0.15) / 0.55));
    const link34 = smoothStep((u - 0.25) / 0.45);
    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, alpha },
      { id: 'c2', el: 'C', pos: c2, alpha, ringColor: c.amber },
      { id: 'c3', el: 'C', pos: c3, alpha, ringColor: c.amber },
      { id: 'c4', el: 'C', pos: c4, alpha, glow: { color: c.green, intensity: 0.75 * link34 } },
      { id: 'h1', el: 'H', pos: shift(c1, -22, 6, 12), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h2', el: 'H', pos: shift(c1, -8, -24, -10), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h3', el: 'H', pos: shift(c2, 0, 24, 14), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h4', el: 'H', pos: shift(c2, -6, 20, -20), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h5', el: 'H', pos: shift(c3, 0, -24, -14), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h6', el: 'H', pos: shift(c3, 8, -20, 20), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h7', el: 'H', pos: shift(c4, 22, 4, -10), radiusScale: 0.74, symbol: '', alpha },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'c2', order: 1, strength: 1 },
      { from: 'c2', to: 'c3', order: 1, strength: 1 },
      { from: 'c3', to: 'c4', order: 1, strength: link34, kind: link34 > 0.85 ? 'normal' : 'forming' },
      { from: 'c1', to: 'h1', order: 1, strength: 1 },
      { from: 'c1', to: 'h2', order: 1, strength: 1 },
      { from: 'c2', to: 'h3', order: 1, strength: 1 },
      { from: 'c2', to: 'h4', order: 1, strength: 1 },
      { from: 'c3', to: 'h5', order: 1, strength: 1 },
      { from: 'c3', to: 'h6', order: 1, strength: 1 },
      { from: 'c4', to: 'h7', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Cadeia em zigue-zague 3D (109,5°)', pos: [0, -56, 0], color: c.amber, alpha },
    ];
    return { atoms, bonds, tags, hotspotAnchor: c2, boundsPoints };
  }

  // Etapas 03, 04 e 05: Etanol (CH₃–CH₂–OH, pontes de H) × Dimetil éter (CH₃–O–CH₃, sem O–H).
  const isEther = phase === 3 || (phase === 4 && scenario === 'alternate');
  const { u, alpha } = resetProgress(elapsed, still, 0.75);
  const morph = phase === 3 ? smoothStep((u - 0.1) / 0.58) : isEther ? 1 : 0;

  if (!isEther) {
    // Etanol + segunda molécula aproximando-se para formar ligação de hidrogênio O–H···O!
    const pull = still ? 0.8 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 1.9));
    const dx = (1 - pull) * 18;
    const c1a: Vec3 = [-88 - dx, -14 + breath * 0.3, 8];
    const c2a: Vec3 = [-48 - dx, 8 + breath * 0.3, -6];
    const oa: Vec3 = [-12 - dx, -6 + breath * 0.3, 4];
    const ha: Vec3 = [12 - dx * 0.5, 4 + breath * 0.3, 2];

    const ob: Vec3 = [46 + dx * 0.5, 10 - breath * 0.3, -2];
    const hb: Vec3 = [54 + dx * 0.5, 34 - breath * 0.3, 10];
    const c2b: Vec3 = [76 + dx, -12 - breath * 0.3, 6];
    const c1b: Vec3 = [104 + dx, 8 - breath * 0.3, -8];

    const atoms: Atom3D[] = [
      { id: 'c1a', el: 'C', pos: c1a },
      { id: 'c2a', el: 'C', pos: c2a },
      { id: 'oa', el: 'O', pos: oa, charge: 'δ−', glow: { color: c.cyan, intensity: 0.7 } },
      { id: 'ha', el: 'H', pos: ha, charge: 'δ+', ringColor: c.cyan },
      { id: 'ob', el: 'O', pos: ob, charge: 'δ−', glow: { color: c.cyan, intensity: 0.7 } },
      { id: 'hb', el: 'H', pos: hb, radiusScale: 0.82 },
      { id: 'c2b', el: 'C', pos: c2b },
      { id: 'c1b', el: 'C', pos: c1b },
      { id: 'h1a', el: 'H', pos: shift(c1a, -18, -12, 10), radiusScale: 0.72, symbol: '' },
      { id: 'h2a', el: 'H', pos: shift(c2a, -4, 24, -12), radiusScale: 0.72, symbol: '' },
      { id: 'h1b', el: 'H', pos: shift(c1b, 18, 14, -8), radiusScale: 0.72, symbol: '' },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1a', to: 'c2a', order: 1, strength: 1 },
      { from: 'c2a', to: 'oa', order: 1, strength: 1 },
      { from: 'oa', to: 'ha', order: 1, strength: 1 },
      { from: 'ha', to: 'ob', order: 1, strength: 0.4 + 0.6 * pull, kind: 'hbond' },
      { from: 'ob', to: 'hb', order: 1, strength: 1 },
      { from: 'ob', to: 'c2b', order: 1, strength: 1 },
      { from: 'c2b', to: 'c1b', order: 1, strength: 1 },
      { from: 'c1a', to: 'h1a', order: 1, strength: 1 },
      { from: 'c2a', to: 'h2a', order: 1, strength: 1 },
      { from: 'c1b', to: 'h1b', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Ligação de H (O–H ··· O) → PE = 78 °C', pos: [16, -54, 0], color: c.cyan },
    ];
    return { atoms, bonds, tags, hotspotAnchor: oa, boundsPoints };
  }

  // Dimetil éter: reorganização C–C–O → C–O–C (Etapa 04 anima a troca; Etapa 05 alt mostra o gás livre!).
  const drift = phase === 4 ? (still ? 0 : Math.sin(elapsed * 2.2) * 14) : 0;
  const cLeft = lerpPos([-58, -4, 4], [-54 - drift * 0.4, -6 + breath * 0.4, 6], morph);
  const oCenter = lerpPos([46, -4, -4], [0, 14 + breath * 0.4, 0], morph);
  const cRight = lerpPos([-6, 12, -4], [54 + drift * 0.4, -6 + breath * 0.4, -6], morph);
  const hMig = lerpPos([72, 12, 6], shift(cRight, 20, -14, 12), morph);

  const atoms: Atom3D[] = [
    { id: 'cl', el: 'C', pos: cLeft, alpha },
    { id: 'oc', el: 'O', pos: oCenter, alpha, charge: 'δ−', glow: { color: c.amber, intensity: 0.72 } },
    { id: 'cr', el: 'C', pos: cRight, alpha },
    { id: 'hm', el: 'H', pos: hMig, alpha, radiusScale: 0.85, ringColor: c.amber },
    { id: 'hl1', el: 'H', pos: shift(cLeft, -22, 12, 10), radiusScale: 0.75, symbol: '', alpha },
    { id: 'hl2', el: 'H', pos: shift(cLeft, -18, -18, -10), radiusScale: 0.75, symbol: '', alpha },
    { id: 'hl3', el: 'H', pos: shift(cLeft, 6, -22, 14), radiusScale: 0.75, symbol: '', alpha },
    { id: 'hr1', el: 'H', pos: shift(cRight, 22, 12, -10), radiusScale: 0.75, symbol: '', alpha },
    { id: 'hr2', el: 'H', pos: shift(cRight, -4, -22, -14), radiusScale: 0.75, symbol: '', alpha },
  ];
  const bonds: Bond3D[] = [
    { from: 'cl', to: 'oc', order: 1, strength: morph > 0.3 ? 1 : 0.2, kind: morph > 0.75 ? 'normal' : 'forming' },
    { from: 'oc', to: 'cr', order: 1, strength: 1 },
    { from: 'cr', to: 'hm', order: 1, strength: morph > 0.35 ? 1 : 0.15, kind: morph > 0.75 ? 'normal' : 'forming' },
    { from: 'oc', to: 'hm', order: 1, strength: Math.max(0, 1 - morph * 1.6), kind: 'breaking' },
    { from: 'cl', to: 'hl1', order: 1, strength: 1 },
    { from: 'cl', to: 'hl2', order: 1, strength: 1 },
    { from: 'cl', to: 'hl3', order: 1, strength: 1 },
    { from: 'cr', to: 'hr1', order: 1, strength: 1 },
    { from: 'cr', to: 'hr2', order: 1, strength: 1 },
  ];
  const tags: SceneTag3D[] = [
    { text: 'Dimetil éter (CH₃–O–CH₃) · sem O–H · PE = −24 °C', pos: [0, -56, 0], color: c.amber, alpha },
  ];
  return { atoms, bonds, tags, hotspotAnchor: oCenter, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. NOMENCLATURA DE HIDROCARBONETOS (`nomenclaturaHc` — 3-metil-hexano)
// ─────────────────────────────────────────────────────────────────────────────
function nomenclaturaHcScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.5) * 2.2;
  const boundsPoints: Vec3[] = [[-116, -68, -28], [116, -68, 28], [-116, 76, 28], [116, 76, -28]];

  // Cadeia de 6 carbonos dobrada em L/zigue-zague para derrubar a armadilha visual da linha reta!
  const pts: Vec3[] = [
    [-92, -32 + breath * 0.2, 12],  // C1 (dobrado para baixo à esquerda!)
    [-64, 8 + breath * 0.3, -6],    // C2
    [-20, 18 + breath * 0.3, 8],    // C3 (carrega o ramo metil!)
    [24, -4 + breath * 0.3, -8],    // C4
    [64, 14 + breath * 0.3, 8],     // C5
    [98, -12 + breath * 0.2, -10],  // C6
  ];
  const branchPos: Vec3 = [-22, 60 + breath * 0.35, 16]; // –CH₃ ramificado em C3

  const isWrong = phase === 4 && scenario === 'alternate';
  const scanIdx = still ? (isWrong ? 3 : 2) : Math.floor(((elapsed * 1.45) % 6));
  const showNumbers = phase >= 2;
  const highlightMain = phase >= 1;

  const atoms: Atom3D[] = pts.map((p, idx) => {
    const num = isWrong ? 6 - idx : idx + 1;
    const isActiveScan = phase === 0 ? idx === scanIdx : (showNumbers && (isWrong ? idx >= 2 : idx <= 2));
    const isBranchHost = idx === 2;
    return {
      id: `c${idx + 1}`,
      el: 'C',
      pos: p,
      symbol: showNumbers ? String(num) : 'C',
      ringColor: isBranchHost && showNumbers ? (isWrong ? c.coral : c.green) : highlightMain ? c.amber : undefined,
      glow: isBranchHost && showNumbers
        ? { color: isWrong ? c.coral : c.green, intensity: 0.9 }
        : isActiveScan
          ? { color: c.amber, intensity: 0.55 }
          : undefined,
    };
  });

  // Ramificação metil (–CH₃) destacada em verde (ou coral no modo erro 4-metil)
  const branchColor = isWrong ? c.coral : c.green;
  atoms.push({
    id: 'c_me',
    el: 'C',
    pos: branchPos,
    symbol: 'Me',
    ringColor: branchColor,
    glow: { color: branchColor, intensity: phase >= 1 ? 0.85 : 0.25 },
  });
  // Alguns H periféricos leves para dar volume 3D real
  atoms.push(
    { id: 'hm1', el: 'H', pos: shift(branchPos, -18, 14, 10), radiusScale: 0.66, symbol: '' },
    { id: 'hm2', el: 'H', pos: shift(branchPos, 18, 12, 8), radiusScale: 0.66, symbol: '' },
    { id: 'h1a', el: 'H', pos: shift(pts[0], -18, -12, 10), radiusScale: 0.66, symbol: '' },
    { id: 'h6a', el: 'H', pos: shift(pts[5], 18, -10, -10), radiusScale: 0.66, symbol: '' },
  );

  const bonds: Bond3D[] = [
    { from: 'c1', to: 'c2', order: 1, strength: 1, colorOverride: highlightMain ? c.amber : undefined },
    { from: 'c2', to: 'c3', order: 1, strength: 1, colorOverride: highlightMain ? c.amber : undefined },
    { from: 'c3', to: 'c4', order: 1, strength: 1, colorOverride: highlightMain ? c.amber : undefined },
    { from: 'c4', to: 'c5', order: 1, strength: 1, colorOverride: highlightMain ? c.amber : undefined },
    { from: 'c5', to: 'c6', order: 1, strength: 1, colorOverride: highlightMain ? c.amber : undefined },
    { from: 'c3', to: 'c_me', order: 1, strength: 1, colorOverride: phase >= 1 ? branchColor : undefined },
    { from: 'c_me', to: 'hm1', order: 1, strength: 1 },
    { from: 'c_me', to: 'hm2', order: 1, strength: 1 },
    { from: 'c1', to: 'h1a', order: 1, strength: 1 },
    { from: 'c6', to: 'h6a', order: 1, strength: 1 },
  ];

  const pulse = still ? 0.6 : (elapsed * 0.45) % 1;
  const arrows: CurvedArrow3D[] = showNumbers
    ? [
      isWrong
        ? { from: [98, -32, -8], control: [44, -46, 0], to: [-12, -10, 8], color: c.coral, alpha: 0.85, pulse }
        : { from: [-96, -46, 12], control: [-68, -22, 6], to: [-28, -4, 8], color: c.green, alpha: 0.85, pulse },
    ]
    : [];

  const tagText = phase === 0
    ? 'Siga a dobra: 6 carbonos contínuos (hex-)'
    : phase === 1
      ? 'Cadeia principal (6 C) + ramo metil (–CH₃)'
      : isWrong
        ? 'Invertido: 4-metil-hexano (inválido · 4 > 3)'
        : 'Correto: 3-metil-hexano (menor localizante)';

  const tags: SceneTag3D[] = [
    { text: tagText, pos: [4, -60, 0], color: isWrong ? c.coral : phase >= 2 ? c.green : c.amber },
  ];
  return { atoms, bonds, arrows, tags, hotspotAnchor: pts[2], boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. NOMENCLATURA DE OXIGENADAS E NITROGENADAS (`nomenclaturaOx`)
// ─────────────────────────────────────────────────────────────────────────────
function nomenclaturaOxScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.55) * 2.4;
  const boundsPoints: Vec3[] = [[-114, -62, -30], [114, -62, 30], [-114, 74, 30], [114, 74, -30]];

  // Etapa 03: Etanamida (N ligado à carbonila C=O) vs Etanamina (anima entrada do =O para virar amida!).
  if (phase === 2) {
    const { u, alpha } = resetProgress(elapsed, still, 0.8);
    const addO = smoothStep((u - 0.15) / 0.5);
    const c1: Vec3 = [-58, -8 + breath * 0.3, 6];
    const c2: Vec3 = [-4, 4 + breath * 0.3, -4];
    const nPos: Vec3 = [50, -10 + breath * 0.3, 6];
    const oPos = lerpPos([-4, 72, -10], [-4, 46 + breath * 0.3, -8], addO);
    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, alpha },
      { id: 'c2', el: 'C', pos: c2, alpha, ringColor: c.amber },
      { id: 'n1', el: 'N', pos: nPos, alpha, glow: { color: c.cyan, intensity: 0.78 }, ringColor: c.cyan },
      { id: 'o1', el: 'O', pos: oPos, alpha: alpha * (0.25 + 0.75 * addO), glow: { color: c.coral, intensity: 0.75 * addO } },
      { id: 'hn1', el: 'H', pos: shift(nPos, 22, 16, 8), radiusScale: 0.8, alpha },
      { id: 'hn2', el: 'H', pos: shift(nPos, 18, -22, -8), radiusScale: 0.8, alpha },
      { id: 'h1', el: 'H', pos: shift(c1, -20, 14, 10), radiusScale: 0.74, symbol: '', alpha },
      { id: 'h2', el: 'H', pos: shift(c1, -18, -16, -10), radiusScale: 0.74, symbol: '', alpha },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'c2', order: 1, strength: 1 },
      { from: 'c2', to: 'n1', order: 1, strength: 1 },
      { from: 'c2', to: 'o1', order: 2, strength: addO, kind: addO > 0.8 ? 'normal' : 'forming', piGlow: addO * 0.8 },
      { from: 'n1', to: 'hn1', order: 1, strength: 1 },
      { from: 'n1', to: 'hn2', order: 1, strength: 1 },
      { from: 'c1', to: 'h1', order: 1, strength: 1 },
      { from: 'c1', to: 'h2', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: addO > 0.6 ? 'Amida: N ligado direto a C=O' : 'Sem C=O seria apenas amina', pos: [0, -54, 0], color: c.cyan, alpha },
    ];
    return { atoms, bonds, tags, hotspotAnchor: nPos, boundsPoints };
  }

  // Etapa 04: Prioridade IUPAC em HOOC–CH₂–CH₂–OH (Ácido 3-hidroxipropanoico).
  if (phase === 3) {
    const pulse = still ? 0.8 : 0.55 + 0.45 * Math.sin(elapsed * 2.4);
    const c1: Vec3 = [-52, 2 + breath * 0.3, 0];
    const oCarb: Vec3 = [-52, 46 + breath * 0.3, -8];
    const ohCarb: Vec3 = [-90, -22 + breath * 0.3, 8];
    const hCarb: Vec3 = [-108, -4 + breath * 0.3, 14];
    const c2: Vec3 = [4, -12 + breath * 0.3, -6];
    const c3: Vec3 = [54, 8 + breath * 0.3, 6];
    const oAlc: Vec3 = [94, -14 + breath * 0.3, -4];
    const hAlc: Vec3 = [110, 6 + breath * 0.3, 4];

    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1, symbol: '1', ringColor: c.amber, glow: { color: c.amber, intensity: 0.9 * pulse } },
      { id: 'oc', el: 'O', pos: oCarb, glow: { color: c.amber, intensity: 0.65 } },
      { id: 'oh', el: 'O', pos: ohCarb },
      { id: 'hc', el: 'H', pos: hCarb, radiusScale: 0.8 },
      { id: 'c2', el: 'C', pos: c2, symbol: '2' },
      { id: 'c3', el: 'C', pos: c3, symbol: '3', ringColor: c.cyan },
      { id: 'oa', el: 'O', pos: oAlc, glow: { color: c.cyan, intensity: 0.65 } },
      { id: 'ha', el: 'H', pos: hAlc, radiusScale: 0.8 },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'oc', order: 2, strength: 1, piGlow: 0.8 },
      { from: 'c1', to: 'oh', order: 1, strength: 1 },
      { from: 'oh', to: 'hc', order: 1, strength: 1 },
      { from: 'c1', to: 'c2', order: 1, strength: 1 },
      { from: 'c2', to: 'c3', order: 1, strength: 1 },
      { from: 'c3', to: 'oa', order: 1, strength: 1 },
      { from: 'oa', to: 'ha', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'C1 = –COOH (sufixo -oico) · C3 = 3-hidroxi', pos: [0, -54, 0], color: c.amber },
    ];
    return { atoms, bonds, tags, hotspotAnchor: c1, boundsPoints };
  }

  // Etapas 01, 02 e 05: Aldeído (etanal, C=O na ponta com H) × Cetona (propanona, C=O entre 2 C).
  const isKetone = phase === 1 || (phase === 4 && scenario === 'alternate');
  const { u, alpha } = resetProgress(elapsed, still, 0.8);
  const swap = phase === 1 ? smoothStep((u - 0.1) / 0.52) : isKetone ? 1 : 0;

  const cLeft: Vec3 = [-54, -14 + breath * 0.3, 8];
  const cMid: Vec3 = [0, 6 + breath * 0.3, 0];
  const oTop: Vec3 = [0, 50 + breath * 0.3, -6];
  // Na ponta direita: H aldeídico (aldeído) dá lugar a um 3º carbono metil (cetona)!
  const rightPos: Vec3 = [54, -14 + breath * 0.3, -6];
  const hAld = lerpPos([40, -10 + breath * 0.3, -4], [78, 36, -16], swap);
  const cKet = lerpPos([94, -46, -16], rightPos, swap);

  const atoms: Atom3D[] = [
    { id: 'cl', el: 'C', pos: cLeft, alpha },
    { id: 'cm', el: 'C', pos: cMid, alpha, ringColor: isKetone ? c.amber : c.green, glow: { color: isKetone ? c.amber : c.green, intensity: 0.72 } },
    { id: 'ot', el: 'O', pos: oTop, alpha, glow: { color: c.coral, intensity: 0.7 } },
    { id: 'ha', el: 'H', pos: hAld, alpha: alpha * Math.max(0, 1 - swap * 1.25), ringColor: c.green },
    { id: 'ck', el: 'C', pos: cKet, alpha: alpha * smoothStep((swap - 0.1) / 0.4), ringColor: c.amber },
    { id: 'hl1', el: 'H', pos: shift(cLeft, -22, 10, 12), radiusScale: 0.74, symbol: '', alpha },
    { id: 'hl2', el: 'H', pos: shift(cLeft, -14, -22, -10), radiusScale: 0.74, symbol: '', alpha },
    { id: 'hk1', el: 'H', pos: shift(cKet, 22, 10, -10), radiusScale: 0.74, symbol: '', alpha: alpha * smoothStep((swap - 0.3) / 0.4) },
    { id: 'hk2', el: 'H', pos: shift(cKet, 14, -22, 10), radiusScale: 0.74, symbol: '', alpha: alpha * smoothStep((swap - 0.3) / 0.4) },
  ];
  const bonds: Bond3D[] = [
    { from: 'cl', to: 'cm', order: 1, strength: 1 },
    { from: 'cm', to: 'ot', order: 2, strength: 1, piGlow: 0.85 },
    { from: 'cm', to: 'ha', order: 1, strength: Math.max(0, 1 - swap * 1.3), kind: swap > 0.1 ? 'breaking' : 'normal' },
    { from: 'cm', to: 'ck', order: 1, strength: smoothStep((swap - 0.15) / 0.45), kind: swap > 0.8 ? 'normal' : 'forming' },
    { from: 'cl', to: 'hl1', order: 1, strength: 1 },
    { from: 'cl', to: 'hl2', order: 1, strength: 1 },
    { from: 'ck', to: 'hk1', order: 1, strength: smoothStep((swap - 0.3) / 0.4) },
    { from: 'ck', to: 'hk2', order: 1, strength: smoothStep((swap - 0.3) / 0.4) },
  ];
  const tags: SceneTag3D[] = [
    {
      text: isKetone ? 'Propanona: C=O entre 2 carbonos (–ona)' : 'Etanal: C=O na ponta com H (–al)',
      pos: [0, -54, 0],
      color: isKetone ? c.amber : c.green,
      alpha,
    },
  ];
  return { atoms, bonds, tags, hotspotAnchor: cMid, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. RECONHECIMENTO DE FUNÇÕES E PROPRIEDADES (`funcoesOrg`)
// ─────────────────────────────────────────────────────────────────────────────
function funcoesOrgScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.7) * 2.5;
  const osc = still ? 0.75 : 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(elapsed * 2.0));
  const boundsPoints: Vec3[] = [[-116, -62, -30], [116, -62, 30], [-116, 76, 30], [116, 76, -30]];

  // Etapa 04: Etanol solvatado por 2 moléculas de água com ligações de hidrogênio 3D!
  if (phase === 3) {
    const c1: Vec3 = [-76, -12 + breath * 0.3, 8];
    const c2: Vec3 = [-36, 6 + breath * 0.3, -4];
    const oEt: Vec3 = [4, -4 + breath * 0.3, 4];
    const hEt: Vec3 = [28, 10 + breath * 0.3, 2];

    const w1O: Vec3 = [66 + (1 - osc) * 14, 24 - breath * 0.3, -6];
    const w2O: Vec3 = [14, -48 - (1 - osc) * 10, 12];
    const w2H: Vec3 = [10, -28 - (1 - osc) * 6, 8];

    const atoms: Atom3D[] = [
      { id: 'c1', el: 'C', pos: c1 },
      { id: 'c2', el: 'C', pos: c2 },
      { id: 'oet', el: 'O', pos: oEt, charge: 'δ−', glow: { color: c.cyan, intensity: 0.75 } },
      { id: 'het', el: 'H', pos: hEt, charge: 'δ+', ringColor: c.cyan },
      { id: 'w1o', el: 'O', pos: w1O, glow: { color: c.cyan, intensity: 0.65 } },
      { id: 'w1h1', el: 'H', pos: shift(w1O, 20, 14, 8), radiusScale: 0.8 },
      { id: 'w1h2', el: 'H', pos: shift(w1O, 18, -16, -8), radiusScale: 0.8 },
      { id: 'w2o', el: 'O', pos: w2O, glow: { color: c.cyan, intensity: 0.65 } },
      { id: 'w2h1', el: 'H', pos: w2H, radiusScale: 0.8 },
      { id: 'w2h2', el: 'H', pos: shift(w2O, 22, -8, -8), radiusScale: 0.8 },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1', to: 'c2', order: 1, strength: 1 },
      { from: 'c2', to: 'oet', order: 1, strength: 1 },
      { from: 'oet', to: 'het', order: 1, strength: 1 },
      { from: 'het', to: 'w1o', order: 1, strength: 0.45 + 0.55 * osc, kind: 'hbond' },
      { from: 'w2h1', to: 'oet', order: 1, strength: 0.45 + 0.55 * osc, kind: 'hbond' },
      { from: 'w1o', to: 'w1h1', order: 1, strength: 1 },
      { from: 'w1o', to: 'w1h2', order: 1, strength: 1 },
      { from: 'w2o', to: 'w2h1', order: 1, strength: 1 },
      { from: 'w2o', to: 'w2h2', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Parte polar –OH forma pontes de H com H₂O', pos: [0, 62, 0], color: c.cyan },
    ];
    return { atoms, bonds, tags, hotspotAnchor: oEt, boundsPoints };
  }

  // Etapas 03 e 05 alt: Duas moléculas de etanol unidas por ligação de hidrogênio O–H···O (PE 78 °C).
  const isEthanol = phase === 2 || (phase === 4 && scenario === 'alternate');
  if (isEthanol) {
    const gap = (1 - osc) * 16;
    const c1a: Vec3 = [-88 - gap * 0.5, -10 + breath * 0.25, 8];
    const c2a: Vec3 = [-48 - gap * 0.5, 10 + breath * 0.25, -4];
    const oa: Vec3 = [-12 - gap * 0.4, -4 + breath * 0.25, 4];
    const ha: Vec3 = [14 - gap * 0.2, 6 + breath * 0.25, 2];

    const ob: Vec3 = [48 + gap * 0.4, 8 - breath * 0.25, -2];
    const hb: Vec3 = [56 + gap * 0.4, 34 - breath * 0.25, 10];
    const c2b: Vec3 = [78 + gap * 0.5, -14 - breath * 0.25, 6];
    const c1b: Vec3 = [106 + gap * 0.5, 8 - breath * 0.25, -8];

    const atoms: Atom3D[] = [
      { id: 'c1a', el: 'C', pos: c1a },
      { id: 'c2a', el: 'C', pos: c2a },
      { id: 'oa', el: 'O', pos: oa, charge: 'δ−', glow: { color: c.cyan, intensity: 0.78 } },
      { id: 'ha', el: 'H', pos: ha, charge: 'δ+', ringColor: c.cyan },
      { id: 'ob', el: 'O', pos: ob, charge: 'δ−', glow: { color: c.cyan, intensity: 0.78 } },
      { id: 'hb', el: 'H', pos: hb, radiusScale: 0.82 },
      { id: 'c2b', el: 'C', pos: c2b },
      { id: 'c1b', el: 'C', pos: c1b },
    ];
    const bonds: Bond3D[] = [
      { from: 'c1a', to: 'c2a', order: 1, strength: 1 },
      { from: 'c2a', to: 'oa', order: 1, strength: 1 },
      { from: 'oa', to: 'ha', order: 1, strength: 1 },
      { from: 'ha', to: 'ob', order: 1, strength: 0.5 + 0.5 * osc, kind: 'hbond' },
      { from: 'ob', to: 'hb', order: 1, strength: 1 },
      { from: 'ob', to: 'c2b', order: 1, strength: 1 },
      { from: 'c2b', to: 'c1b', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Etanol: ligação de H forte → PE = 78 °C', pos: [4, -52, 0], color: c.cyan },
    ];
    return { atoms, bonds, tags, hotspotAnchor: ha, boundsPoints };
  }

  // Etapas 01, 02 e 05 primária: Etanal (1 molécula na Etapa 1; 2 moléculas em dipolo–dipolo na 2 e 5).
  const showPair = phase >= 1;
  const gap = (1 - osc) * 22;
  const c1a: Vec3 = [showPair ? -84 - gap * 0.5 : -36, -8 + breath * 0.3, 6];
  const c2a: Vec3 = [showPair ? -42 - gap * 0.5 : 10, 6 + breath * 0.3, -4];
  const oa: Vec3 = [showPair ? -14 - gap * 0.4 : 38, 32 + breath * 0.3, 4];
  const ha: Vec3 = [showPair ? -34 - gap * 0.5 : 22, -24 + breath * 0.3, -10];

  const atoms: Atom3D[] = [
    { id: 'c1a', el: 'C', pos: c1a },
    { id: 'c2a', el: 'C', pos: c2a, charge: 'δ+', ringColor: c.amber },
    { id: 'oa', el: 'O', pos: oa, charge: 'δ−', glow: { color: c.amber, intensity: 0.72 } },
    { id: 'ha', el: 'H', pos: ha, radiusScale: 0.85 },
  ];
  const bonds: Bond3D[] = [
    { from: 'c1a', to: 'c2a', order: 1, strength: 1 },
    { from: 'c2a', to: 'oa', order: 2, strength: 1, piGlow: 0.78 },
    { from: 'c2a', to: 'ha', order: 1, strength: 1 },
  ];

  if (showPair) {
    const c2b: Vec3 = [36 + gap * 0.4, 24 - breath * 0.3, -4];
    const ob: Vec3 = [66 + gap * 0.5, 48 - breath * 0.3, 6];
    const c1b: Vec3 = [72 + gap * 0.5, -6 - breath * 0.3, -8];
    const hb: Vec3 = [22 + gap * 0.4, -4 - breath * 0.3, 8];
    atoms.push(
      { id: 'c2b', el: 'C', pos: c2b, charge: 'δ+', ringColor: c.amber },
      { id: 'ob', el: 'O', pos: ob, charge: 'δ−', glow: { color: c.amber, intensity: 0.65 } },
      { id: 'c1b', el: 'C', pos: c1b },
      { id: 'hb', el: 'H', pos: hb, radiusScale: 0.82 },
    );
    bonds.push(
      { from: 'c1b', to: 'c2b', order: 1, strength: 1 },
      { from: 'c2b', to: 'ob', order: 2, strength: 1, piGlow: 0.72 },
      { from: 'c2b', to: 'hb', order: 1, strength: 1 },
      { from: 'oa', to: 'c2b', order: 1, strength: 0.32 + 0.4 * osc, kind: 'breaking', colorOverride: c.amber },
    );
  }

  const tags: SceneTag3D[] = [
    {
      text: showPair ? 'Etanal: só dipolo–dipolo → PE = 20 °C' : 'Etanal (CH₃–CHO): sem H ligado ao O',
      pos: [0, -54, 0],
      color: c.amber,
    },
  ];
  return { atoms, bonds, tags, hotspotAnchor: oa, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. ISOMERIA (PLANA, GEOMÉTRICA CIS/TRANS E ÓPTICA COM PLANO-ESPELHO 3D!)
// ─────────────────────────────────────────────────────────────────────────────
function isomeriaScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.65) * 2.2;
  const boundsPoints: Vec3[] = [[-116, -64, -34], [116, -64, 34], [-116, 76, 34], [116, 76, -34]];

  // Etapa 01: Isomeria plana lado a lado (Etanol vs Dimetil éter, ambos C₂H₆O).
  if (phase === 0) {
    const atoms: Atom3D[] = [
      // Esquerda: Etanol
      { id: 'ec1', el: 'C', pos: [-96, -8 + breath * 0.3, 6] },
      { id: 'ec2', el: 'C', pos: [-64, 12 + breath * 0.3, -4] },
      { id: 'eo', el: 'O', pos: [-34, -4 + breath * 0.3, 4], glow: { color: c.cyan, intensity: 0.7 } },
      { id: 'eh', el: 'H', pos: [-16, 12 + breath * 0.3, 6], radiusScale: 0.85 },
      // Direita: Dimetil éter
      { id: 'dc1', el: 'C', pos: [34, -8 - breath * 0.3, -4] },
      { id: 'do', el: 'O', pos: [66, 14 - breath * 0.3, 4], glow: { color: c.amber, intensity: 0.7 } },
      { id: 'dc2', el: 'C', pos: [98, -8 - breath * 0.3, -6] },
    ];
    const bonds: Bond3D[] = [
      { from: 'ec1', to: 'ec2', order: 1, strength: 1 },
      { from: 'ec2', to: 'eo', order: 1, strength: 1 },
      { from: 'eo', to: 'eh', order: 1, strength: 1 },
      { from: 'dc1', to: 'do', order: 1, strength: 1 },
      { from: 'do', to: 'dc2', order: 1, strength: 1 },
    ];
    const planes: Plane3D[] = [
      { verts: [[6, -42, -20], [6, -42, 20], [6, 46, 20], [6, 46, -20]], fill: c.amber, stroke: c.amber, alpha: 0.14 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Etanol (álcool)', pos: [-62, -46, 0], color: c.cyan },
      { text: 'Dimetil éter', pos: [66, -46, 0], color: c.amber },
    ];
    return { atoms, bonds, planes, tags, hotspotAnchor: [-34, -4, 4], boundsPoints };
  }

  // Etapa 04: Isomeria Óptica 3D — Ácido Lático (R) e (S) separados por um PLANO-ESPELHO 3D real!
  if (phase === 3) {
    const wobble = still ? 0 : Math.sin(elapsed * 1.8) * 5;
    const mirrorX = 0;
    const cL: Vec3 = [-56, 2 + breath * 0.25, 0];
    const cR: Vec3 = [56, 2 + breath * 0.25, 0];

    const atoms: Atom3D[] = [
      // Enantiômero esquerdo (C* + 4 grupos distintos: OH, COOH, CH₃, H)
      { id: 'cl', el: 'C', pos: cL, symbol: 'C*', ringColor: c.violet, glow: { color: c.violet, intensity: 0.85 } },
      { id: 'ol', el: 'O', pos: shift(cL, 26, 26 + wobble * 0.3, 14), symbol: 'OH', glow: { color: c.cyan, intensity: 0.6 } },
      { id: 'hl', el: 'H', pos: shift(cL, -24, 24, -14), radiusScale: 0.9 },
      { id: 'mel', el: 'C', pos: shift(cL, -30, -24, 16), symbol: 'Me', ringColor: c.green },
      { id: 'acl', el: 'C', pos: shift(cL, 18, -30, -18), symbol: 'Ac', ringColor: c.amber },
      // Imagem especular exata à direita (x -> -x através do plano-espelho!)
      { id: 'cr', el: 'C', pos: cR, symbol: 'C*', ringColor: c.violet, glow: { color: c.violet, intensity: 0.85 } },
      { id: 'or', el: 'O', pos: shift(cR, -26, 26 + wobble * 0.3, 14), symbol: 'OH', glow: { color: c.cyan, intensity: 0.6 } },
      { id: 'hr', el: 'H', pos: shift(cR, 24, 24, -14), radiusScale: 0.9 },
      { id: 'mer', el: 'C', pos: shift(cR, 30, -24, 16), symbol: 'Me', ringColor: c.green },
      { id: 'acr', el: 'C', pos: shift(cR, -18, -30, -18), symbol: 'Ac', ringColor: c.amber },
    ];
    const bonds: Bond3D[] = [
      { from: 'cl', to: 'ol', order: 1, strength: 1 },
      { from: 'cl', to: 'hl', order: 1, strength: 1 },
      { from: 'cl', to: 'mel', order: 1, strength: 1 },
      { from: 'cl', to: 'acl', order: 1, strength: 1 },
      { from: 'cr', to: 'or', order: 1, strength: 1 },
      { from: 'cr', to: 'hr', order: 1, strength: 1 },
      { from: 'cr', to: 'mer', order: 1, strength: 1 },
      { from: 'cr', to: 'acr', order: 1, strength: 1 },
    ];
    const planes: Plane3D[] = [
      {
        verts: [[mirrorX, -48, -30], [mirrorX, -48, 30], [mirrorX, 54, 30], [mirrorX, 54, -30]],
        fill: c.cyan,
        stroke: c.cyan,
        alpha: 0.24,
      },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Plano-espelho (R × S não se sobrepõem)', pos: [0, -58, 0], color: c.violet },
    ];
    return { atoms, bonds, planes, tags, hotspotAnchor: cL, boundsPoints };
  }

  // Etapas 02, 03 e 05: Cis-2-buteno (polar, mesmo lado) × Trans-2-buteno (apolar, lados opostos).
  const isTrans = phase === 2 || (phase === 4 && scenario === 'alternate');
  // Na trava da dupla π, os ligantes tentam oscilar em torção e travam (mostrando rigidez da ligação dupla!).
  const twist = still ? 0 : Math.sin(elapsed * 3.1) * 0.16;
  const c1: Vec3 = [-28, 0 + breath * 0.25, 0];
  const c2: Vec3 = [28, 0 + breath * 0.25, 0];

  const m1: Vec3 = shift(c1, -34, 34 * Math.cos(twist), 34 * Math.sin(twist));
  const h1: Vec3 = shift(c1, -28, -28 * Math.cos(twist), -28 * Math.sin(twist));
  const m2: Vec3 = isTrans
    ? shift(c2, 34, -34 * Math.cos(twist), -34 * Math.sin(twist))
    : shift(c2, 34, 34 * Math.cos(twist), 34 * Math.sin(twist));
  const h2: Vec3 = isTrans
    ? shift(c2, 28, 28 * Math.cos(twist), 28 * Math.sin(twist))
    : shift(c2, 28, -28 * Math.cos(twist), -28 * Math.sin(twist));

  const atoms: Atom3D[] = [
    { id: 'c1', el: 'C', pos: c1, ringColor: c.amber },
    { id: 'c2', el: 'C', pos: c2, ringColor: c.amber },
    { id: 'm1', el: 'C', pos: m1, symbol: 'CH₃', ringColor: isTrans ? c.cyan : c.coral, glow: { color: isTrans ? c.cyan : c.coral, intensity: 0.72 } },
    { id: 'm2', el: 'C', pos: m2, symbol: 'CH₃', ringColor: isTrans ? c.cyan : c.coral, glow: { color: isTrans ? c.cyan : c.coral, intensity: 0.72 } },
    { id: 'h1', el: 'H', pos: h1, radiusScale: 0.85 },
    { id: 'h2', el: 'H', pos: h2, radiusScale: 0.85 },
  ];
  const bonds: Bond3D[] = [
    { from: 'c1', to: 'c2', order: 2, strength: 1, piGlow: 0.95 },
    { from: 'c1', to: 'm1', order: 1, strength: 1 },
    { from: 'c1', to: 'h1', order: 1, strength: 1 },
    { from: 'c2', to: 'm2', order: 1, strength: 1 },
    { from: 'c2', to: 'h2', order: 1, strength: 1 },
  ];
  const arrows: CurvedArrow3D[] = isTrans
    ? [
      { from: [-42, 4, 0], control: [-56, 22, 0], to: [-62, 34, 0], color: c.cyan, alpha: 0.72, pulse: still ? 0.5 : (elapsed * 0.5) % 1 },
      { from: [42, -4, 0], control: [56, -22, 0], to: [62, -34, 0], color: c.cyan, alpha: 0.72, pulse: still ? 0.5 : (elapsed * 0.5) % 1 },
    ]
    : [
      { from: [0, 8, 0], control: [0, 32, 0], to: [0, 58, 0], color: c.coral, alpha: 0.88, pulse: still ? 0.6 : (elapsed * 0.55) % 1 },
    ];
  const tags: SceneTag3D[] = [
    {
      text: isTrans ? 'trans-2-buteno: vetores se anulam (μ = 0)' : 'cis-2-buteno: dipolo resultante para cima (polar)',
      pos: [0, -56, 0],
      color: isTrans ? c.cyan : c.coral,
    },
  ];
  return { atoms, bonds, arrows, tags, hotspotAnchor: c1, boundsPoints };
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. COMBUSTÍVEIS FÓSSEIS (`combustiveis` — Torre 3D + London + CO₂ × CO)
// ─────────────────────────────────────────────────────────────────────────────
function combustiveisScene(
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  const c = colorsFor(tema);
  const breath = still ? 0 : Math.sin(elapsed * 1.6) * 2.2;
  const boundsPoints: Vec3[] = [[-116, -68, -32], [116, -68, 32], [-116, 78, 32], [116, 78, -32]];

  // Etapas 01 e 02: Torre de destilação fracionada 3D com 3 bandejas térmicas!
  if (phase === 0 || phase === 1) {
    const { u, alpha } = resetProgress(elapsed, still, phase === 0 ? 0.25 : 0.86);
    const rise = phase === 0 ? smoothStep(u) * 0.18 : smoothStep((u - 0.08) / 0.65);

    // 3 pratos/bandejas 3D translúcidos representando o gradiente térmico da torre
    const planes: Plane3D[] = [
      { verts: [[-94, -46, -24], [94, -46, -24], [94, -46, 24], [-94, -46, 24]], fill: c.coral, stroke: c.coral, alpha: 0.24 },
      { verts: [[-86, 4, -22], [86, 4, -22], [86, 4, 22], [-86, 4, 22]], fill: c.amber, stroke: c.amber, alpha: 0.2 },
      { verts: [[-78, 52, -20], [78, 52, -20], [78, 52, 20], [-78, 52, 20]], fill: c.cyan, stroke: c.cyan, alpha: 0.2 },
    ];

    // Fração leve (CH₄ / GLP) sobe até o topo frio (y = +58)
    const gasY = -36 + rise * 92;
    // Fração média (cadeia C4 gasolina) sobe até a bandeja do meio (y = +12)
    const midY = -38 + rise * 50;
    // Fração pesada (cadeia longa C6 asfalto/óleo) permanece na base quente (y = -38)
    const heavyY = -38 + rise * 4;

    const atoms: Atom3D[] = [
      // Molécula leve no topo
      { id: 'g1', el: 'C', pos: [-26, gasY, 0], alpha, glow: { color: c.cyan, intensity: 0.85 }, ringColor: c.cyan },
      { id: 'gh1', el: 'H', pos: [-40, gasY + 12, 6], radiusScale: 0.65, symbol: '', alpha },
      { id: 'gh2', el: 'H', pos: [-12, gasY + 10, -6], radiusScale: 0.65, symbol: '', alpha },
      // Cadeia média no meio (3 carbonos representando fração gasolina)
      { id: 'm1', el: 'C', pos: [12, midY, 6], alpha, ringColor: c.amber },
      { id: 'm2', el: 'C', pos: [40, midY + 10, -4], alpha, ringColor: c.amber, glow: { color: c.amber, intensity: 0.7 } },
      { id: 'm3', el: 'C', pos: [68, midY, 6], alpha, ringColor: c.amber },
      // Cadeia longa na base quente (5 carbonos pesados)
      { id: 'b1', el: 'C', pos: [-74, heavyY, -6], alpha },
      { id: 'b2', el: 'C', pos: [-44, heavyY + 8, 6], alpha },
      { id: 'b3', el: 'C', pos: [-14, heavyY, -6], alpha, glow: { color: c.coral, intensity: 0.6 } },
      { id: 'b4', el: 'C', pos: [16, heavyY + 8, 6], alpha },
      { id: 'b5', el: 'C', pos: [46, heavyY, -6], alpha },
    ];
    const bonds: Bond3D[] = [
      { from: 'g1', to: 'gh1', order: 1, strength: 1 },
      { from: 'g1', to: 'gh2', order: 1, strength: 1 },
      { from: 'm1', to: 'm2', order: 1, strength: 1 },
      { from: 'm2', to: 'm3', order: 1, strength: 1 },
      { from: 'b1', to: 'b2', order: 1, strength: 1 },
      { from: 'b2', to: 'b3', order: 1, strength: 1 },
      { from: 'b3', to: 'b4', order: 1, strength: 1 },
      { from: 'b4', to: 'b5', order: 1, strength: 1 },
    ];
    const tags: SceneTag3D[] = [
      { text: 'Topo (<40 °C): gás leve', pos: [46, 62, 0], color: c.cyan, alpha },
      { text: 'Meio (~150 °C): gasolina', pos: [-52, 16, 0], color: c.amber, alpha },
      { text: 'Base (>300 °C): óleo / asfalto', pos: [0, -60, 0], color: c.coral, alpha },
    ];
    return { atoms, bonds, planes, tags, hotspotAnchor: [40, midY + 10, -4], boundsPoints };
  }

  // Etapa 03: Forças de dispersão de London entre duas cadeias carbônicas longas paralelas.
  if (phase === 2) {
    const gap = still ? 0 : Math.sin(elapsed * 2.2) * 5;
    const topC: Vec3[] = [[-76, 22 + gap, 4], [-38, 30 + gap, -4], [0, 22 + gap, 4], [38, 30 + gap, -4], [76, 22 + gap, 4]];
    const botC: Vec3[] = [[-76, -22 - gap, -4], [-38, -14 - gap, 4], [0, -22 - gap, -4], [38, -14 - gap, 4], [76, -22 - gap, -4]];
    const atoms: Atom3D[] = [
      ...topC.map((p, i) => ({ id: `t${i}`, el: 'C' as const, pos: p, ringColor: c.amber })),
      ...botC.map((p, i) => ({ id: `b${i}`, el: 'C' as const, pos: p, ringColor: c.amber })),
    ];
    const bonds: Bond3D[] = [];
    for (let i = 0; i < 4; i++) {
      bonds.push({ from: `t${i}`, to: `t${i + 1}`, order: 1, strength: 1 });
      bonds.push({ from: `b${i}`, to: `b${i + 1}`, order: 1, strength: 1 });
    }
    for (let i = 0; i < 5; i++) {
      bonds.push({ from: `t${i}`, to: `b${i}`, order: 1, strength: 0.55, kind: 'hbond', colorOverride: c.amber });
    }
    const tags: SceneTag3D[] = [
      { text: 'Grande superfície = forças de London intensas', pos: [0, -56, 0], color: c.amber },
    ];
    return { atoms, bonds, tags, hotspotAnchor: [0, 22, 4], boundsPoints };
  }

  // Etapas 04 e 05: Combustão completa (CH₄ + 2 O₂ → CO₂ + 2 H₂O) × Incompleta (gera CO tóxico!).
  const isIncomplete = phase === 4 && scenario === 'alternate';
  const { u, alpha } = resetProgress(elapsed, still, 0.8);
  const burn = smoothStep((u - 0.12) / 0.52);

  const cPos: Vec3 = [0, 8 + breath * 0.25, 0];
  const o1 = lerpPos([-74, 34, 6], [-42, 8 + breath * 0.25, 0], burn);
  const o2 = isIncomplete
    ? lerpPos([74, 34, -6], [82, 46, -12], burn) // Falta O₂: não completa o CO₂!
    : lerpPos([74, 34, -6], [42, 8 + breath * 0.25, 0], burn);
  const o3: Vec3 = [0, -34, 8];
  const h1 = lerpPos([-24, -10, 12], [-20, -48, 12], burn);
  const h2 = lerpPos([24, -10, -12], [20, -48, 4], burn);

  const atoms: Atom3D[] = [
    { id: 'c0', el: 'C', pos: cPos, alpha, glow: { color: isIncomplete ? c.coral : c.cyan, intensity: 0.85 * burn } },
    { id: 'o1', el: 'O', pos: o1, alpha, glow: { color: isIncomplete ? c.coral : c.cyan, intensity: 0.7 * burn } },
    { id: 'o2', el: 'O', pos: o2, alpha: alpha * (isIncomplete ? Math.max(0.18, 1 - burn * 0.75) : 1) },
    { id: 'o3', el: 'O', pos: o3, alpha: alpha * smoothStep((burn - 0.15) / 0.45) },
    { id: 'h1', el: 'H', pos: h1, alpha, radiusScale: 0.82 },
    { id: 'h2', el: 'H', pos: h2, alpha, radiusScale: 0.82 },
  ];
  const bonds: Bond3D[] = [
    { from: 'c0', to: 'o1', order: isIncomplete ? 3 : 2, strength: burn, kind: burn > 0.75 ? 'normal' : 'forming', piGlow: burn * 0.8 },
    ...(!isIncomplete ? [{ from: 'c0', to: 'o2', order: 2 as const, strength: burn, kind: (burn > 0.75 ? 'normal' : 'forming') as Bond3D['kind'], piGlow: burn * 0.8 }] : []),
    { from: 'c0', to: 'h1', order: 1, strength: Math.max(0, 1 - burn * 1.4), kind: 'breaking' },
    { from: 'c0', to: 'h2', order: 1, strength: Math.max(0, 1 - burn * 1.4), kind: 'breaking' },
    { from: 'o3', to: 'h1', order: 1, strength: smoothStep((burn - 0.25) / 0.45), kind: burn > 0.8 ? 'normal' : 'forming' },
    { from: 'o3', to: 'h2', order: 1, strength: smoothStep((burn - 0.25) / 0.45), kind: burn > 0.8 ? 'normal' : 'forming' },
  ];
  const tags: SceneTag3D[] = [
    {
      text: isIncomplete ? 'Falta O₂ → CO (tóxico, nox +2) + H₂O' : 'O₂ abundante → CO₂ (linear, nox +4) + H₂O',
      pos: [0, 56, 0],
      color: isIncomplete ? c.coral : c.cyan,
      alpha,
    },
  ];
  return { atoms, bonds, tags, hotspotAnchor: cPos, boundsPoints };
}

export function organicFoundationSceneAt(
  kind: OrganicFoundationsKey,
  phase: number,
  scenario: ReactionScenarioSlot,
  elapsed: number,
  still: boolean,
  tema: TemaDaCena,
): ChemistrySceneSnapshot {
  switch (kind) {
    case 'introOrg': return introOrgScene(phase, scenario, elapsed, still, tema);
    case 'nomenclaturaHc': return nomenclaturaHcScene(phase, scenario, elapsed, still, tema);
    case 'nomenclaturaOx': return nomenclaturaOxScene(phase, scenario, elapsed, still, tema);
    case 'funcoesOrg': return funcoesOrgScene(phase, scenario, elapsed, still, tema);
    case 'isomeria': return isomeriaScene(phase, scenario, elapsed, still, tema);
    case 'combustiveis': return combustiveisScene(phase, scenario, elapsed, still, tema);
  }
}
