import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { MATH_PALETA, type MathPlane } from './mathKit';
import type { MathCountKey } from './mathCountChapters';
import {
  P, dash, dot, lab as labWorld, lerp2, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Contagens puras e cenas 3D de análise combinatória. Todo total escrito na
 * cena sai daqui: as quatro barras de casos e a barra do complemento medem
 * `womenCases` e `atLeastOne`, e é por isso que a cena pode mostrá-las com
 * o mesmo comprimento.
 */

export function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
export const arr = (n: number, p: number) => fact(n) / fact(n - p);
export function comb(n: number, p: number) {
  if (p < 0 || p > n) return 0;
  return Math.round(fact(n) / (fact(p) * fact(n - p)));
}
/** n!/(n₁! · n₂! · …): permutação com elementos repetidos. */
export const permRep = (n: number, reps: readonly number[]) => fact(n) / reps.reduce((a, r) => a * fact(r), 1);
export const plateCount = () => 26 ** 3 * 10 ** 4;
/** Filas de n pessoas com duas delas lado a lado: o bloco é uma peça e gira por dentro. */
export const adjacentPairs = (n: number, internalOrders = 2) => fact(n - 1) * internalOrders;
export const notAdjacent = (n: number) => fact(n) - adjacentPairs(n);
/** Comissões de k com pelo menos uma mulher, caso a caso (exatamente m mulheres). */
export const womenCases = (H: number, M: number, k: number) =>
  Array.from({ length: Math.min(M, k) }, (_, i) => comb(M, i + 1) * comb(H, k - i - 1));
export const atLeastOne = (H: number, M: number, k: number) => comb(H + M, k) - comb(H, k);
/** O atalho errado: fixa uma mulher e completa com quaisquer; conta comissões repetidas. */
/**
 * k índices distintos de 0..n−1 a passo fixo. Com o passo primo com n, os k
 * primeiros saltos nunca repetem posição. Antes a mão era sorteada por três
 * fórmulas soltas e filtrada: no tick 22 saíam [50, 39, 39], e a cena mostrava
 * só duas cartas numa contagem de trios.
 */
export const spreadPick = (n: number, k: number, seed: number, step: number) =>
  Array.from({ length: k }, (_, j) => (((seed + j * step) % n) + n) % n);
export const overlapShortcut = (H: number, M: number, k: number) => M * comb(H + M - 1, k - 1);

export function mathCountMetricsAt(
  key: MathCountKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'ctIntro': return { primaryCoord: u, secondaryValue: plateCount(), tertiaryValue: alt ? fact(5) - fact(4) : notAdjacent(5) };
    case 'ctFila': return { primaryCoord: u, secondaryValue: arr(7, 4), tertiaryValue: alt ? fact(4) : permRep(4, [2]) };
    case 'ctGrupo': return { primaryCoord: u, secondaryValue: comb(8, 3), tertiaryValue: alt ? comb(7, 3) : comb(7, 2) };
    default: return { primaryCoord: u, secondaryValue: comb(52, 3), tertiaryValue: alt ? overlapShortcut(5, 4, 4) : atLeastOne(5, 4, 4) };
  }
}

type Scene = PlaneScene;
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
export const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const cyc = (t: number, speed: number) => (t * speed) % 1;
const milhar = (v: number) => v.toLocaleString('pt-BR');

/** Ficha com corpo: um cubo achatado com a letra por cima. */
export function token(s: Scene, pl: MathPlane, q: P2, color: string, text = '', w = 0.8, alpha = 0.7) {
  plate(s, pl, rect(q[0] - w / 2, q[1] - w / 2, q[0] + w / 2, q[1] + w / 2), color, 4, alpha, w * pl.s * 0.7);
  if (text) lab(s, pl, text, q, s.p.guide, 0, 0, 12.5);
}
/** Vaga vazia: contorno tracejado onde a ficha vai cair. */
function slot(s: Scene, pl: MathPlane, q: P2, w = 0.9) {
  const h = w / 2;
  const c: P2[] = [[q[0] - h, q[1] - h], [q[0] + h, q[1] - h], [q[0] + h, q[1] + h], [q[0] - h, q[1] + h]];
  c.forEach((a, i) => dash(s, pl, a, c[(i + 1) % 4], s.p.boardEdge, 2));
}
/** Barra horizontal com corpo, de x0 a x1. */
export function hbar(s: Scene, pl: MathPlane, x0: number, x1: number, y: number, h: number, color: string, alpha = 0.6, z = 2) {
  if (x1 - x0 < 1e-3) return;
  plate(s, pl, rect(x0, y - h / 2, x1, y + h / 2), color, z, alpha, 10);
}

// ───────────────────────── Introdução às técnicas ─────────────────────────

function paintCtIntro(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase === 0) {
    const pl = sheet(s, [-1.2, 8.4], [-3.4, 3.4]);
    const root: P2 = [0, 0];
    token(s, pl, root, p.guide, '', 0.5);
    const g1 = smooth(k * 2.2), g2 = smooth(k * 2.2 - 1.1);
    let leaves = 0;
    [2.2, 0, -2.2].forEach((y, i) => {
      const mid: P2 = [3, y];
      seg(s, pl, root, lerp2(root, mid, g1), p.plate, 3, 2.6);
      if (g1 > 0.95) token(s, pl, mid, p.plate, `C${i + 1}`, 0.7);
      [0.75, -0.75].forEach((dy, j) => {
        const leaf: P2 = [6.4, y + dy];
        if (g2 <= 0.01) return;
        seg(s, pl, mid, lerp2(mid, leaf, g2), p.plate2, 3, 2.2);
        if (g2 > 0.95) { token(s, pl, leaf, p.plate2, j ? 'jeans' : 'saia', 0.55); leaves++; }
      });
    });
    lab(s, pl, `${leaves} pontas`, [7.4, 3], leaves === 6 ? p.ok : p.point, 0, 0, 13);
    lab(s, pl, 'camisa', [3, 3.1], p.plate, 0, 0, 11.5);
    lab(s, pl, 'calça', [6.4, 3.1], p.plate2, -10, 0, 11.5);
    s.reserve([P(pl, [-1, -3.2]), P(pl, [8.2, 3.3])]);
    return P(pl, [6.4, -2.95], 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1.6, 6], [-3.9, 3.9]);
    const kinds = [p.plate, p.plate, p.plate, p.plate2, p.plate2];
    kinds.forEach((c, i) => {
      const g = smooth(k * 6 - i);
      if (g > 0.01) token(s, pl, [i * 1.1, 2.2 + (1 - g) * 1.2], c, '', 0.8);
    });
    lab(s, pl, 'ônibus OU trem: 3 + 2 = 5', [2.2, 3.4], p.plate, 0, 0, 12.5);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const g = smooth(k * 8 - 2 - (i * 2 + j));
      if (g <= 0.01) continue;
      const q: P2 = [i * 1.6 + 0.4, -0.9 - j * 1.4];
      plate(s, pl, rect(q[0] - 0.65, q[1] - 0.5, q[0] + 0.65, q[1] + 0.5), p.plate3, 3 + 20 * (1 - g), 0.5, 7);
    }
    // Cabeçalhos em vez de um rótulo por casa: seis rótulos colados se empurravam para fora do quadro.
    for (let i = 0; i < 3; i++) lab(s, pl, `ô${i + 1}`, [i * 1.6 + 0.4, -0.9], p.plate, 0, -26, 11.5);
    for (let j = 0; j < 2; j++) lab(s, pl, `t${j + 1}`, [0.4, -0.9 - j * 1.4], p.plate2, -34, 0, 11.5);
    lab(s, pl, 'ônibus E trem: 3 × 2 = 6', [2, -3.3], p.plate3, 0, 0, 12.5);
    s.reserve([P(pl, [-1.4, -3.7]), P(pl, [5.8, 3.7])]);
    return P(pl, [3.6, -2.3], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-0.8, 9.6], [-2.6, 3.4]);
    const opts = [26, 26, 26, 10, 10, 10, 10];
    let prod = 1, lit = 0;
    opts.forEach((n, i) => {
      const x = i * 1.25 + (i >= 3 ? 0.4 : 0);
      slot(s, pl, [x, 0], 1);
      const g = smooth(k * 7.6 - i);
      if (g <= 0.01) return;
      plate(s, pl, rect(x - 0.48, -0.48, x + 0.48, 0.48), i < 3 ? p.plate : p.plate2, 4 + 18 * (1 - g), 0.65 * g, 9);
      if (g > 0.9) { lab(s, pl, `${n}`, [x, 0], p.guide, 0, 0, 13); prod *= n; lit = i + 1; }
    });
    lab(s, pl, 'letras', [1.25, 0], p.plate, 0, 30, 11.5);
    lab(s, pl, 'dígitos', [6.15, 0], p.plate2, 0, 30, 11.5);
    lab(s, pl, lit ? milhar(prod) : '1', [4, 2.2], lit === 7 ? p.ok : p.point, 0, 0, 15);
    s.reserve([P(pl, [-0.6, -2.4]), P(pl, [9.4, 3.2])]);
    return P(pl, [4, 2.2], 6);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1, 6.6], [-2.6, 3]);
    for (let i = 0; i < 5; i++) slot(s, pl, [i * 1.3, 0], 1);
    // O bloco anda pelas 4 posições possíveis e, em cada uma, gira de AB para BA.
    const step = still ? 1.5 : (t * 0.45) % 4;
    const pos = Math.floor(step), flip = smooth((step - pos) * 2 - 0.5);
    const bx = pos * 1.3;
    plate(s, pl, rect(bx - 0.55, -0.55, bx + 1.85, 0.55), p.curve3, 3, 0.25, 5);
    const a: P2 = lerp2([bx, 0], [bx + 1.3, 0], flip), b: P2 = lerp2([bx + 1.3, 0], [bx, 0], flip);
    token(s, pl, [a[0], a[1] + 0.5 * Math.sin(flip * Math.PI)], p.plate, 'A');
    token(s, pl, [b[0], b[1] - 0.5 * Math.sin(flip * Math.PI)], p.plate, 'B');
    const others = ['C', 'D', 'E'];
    let j = 0;
    for (let i = 0; i < 5; i++) {
      if (i === pos || i === pos + 1) continue;
      token(s, pl, [i * 1.3, 0], p.plate3, others[j++]);
    }
    lab(s, pl, `bloco na posição ${pos + 1} de 4`, [2.6, 2.4], p.point, 0, 0, 12.5);
    lab(s, pl, flip > 0.5 ? 'BA' : 'AB', [bx + 0.65, 0.55], p.curve3, 0, -22, 12.5);
    lab(s, pl, `4! · 2 = ${adjacentPairs(5)}`, [2.6, -1.8], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-0.8, -2.4]), P(pl, [6.4, 2.8])]);
    return P(pl, [bx + 0.65, 0], 6);
  }
  const sc = 0.08;
  const pl = sheet(s, [-0.8, 10.8], [-2.6, 3.4]);
  const total = fact(5), cut = alt ? fact(4) : adjacentPairs(5);
  const g = smooth(k * 1.4 - 0.3);
  hbar(s, pl, 0, (total - cut) * sc, 0, 0.9, p.ok, 0.6);
  hbar(s, pl, (total - cut) * sc + 0.3 * g, total * sc + 0.3 * g, 1.6 * g, 0.9, alt ? p.plate2 : p.alert, 0.6, 2 + 30 * g);
  lab(s, pl, `${total - cut}`, [((total - cut) * sc) / 2, 0], p.guide, 0, 0, 14);
  lab(s, pl, alt ? '24 (só AB)' : '48 juntos', [((2 * total - cut) * sc) / 2 + 0.3 * g, 1.6 * g], p.guide, 0, 0, 12.5);
  if (alt) {
    hbar(s, pl, (total - 2 * fact(4)) * sc, (total - fact(4)) * sc, 0, 0.9, p.alert, 0.18, 3);
    lab(s, pl, 'BA esquecido', [(total - 1.5 * fact(4)) * sc, 0], p.alert, 0, 22, 11.5);
  }
  lab(s, pl, `5! = ${total}`, [total * sc, -1], p.guide, -20, 0, 12);
  s.reserve([P(pl, [-0.6, -2.4]), P(pl, [10.6, 3.2])]);
  return P(pl, [((total - cut) * sc) / 2, 0], 6);
}

// ───────────────────────── O problema da fila ─────────────────────────

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

function paintCtFila(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.2);
  if (phase === 0) {
    const pl = sheet(s, [-3.4, 3.4], [-2.4, 2.6]);
    const w = still ? 0 : smooth(Math.abs(((t * 0.35) % 2) - 1) * 1.6 - 0.3);
    slot(s, pl, [-1, 0], 1);
    slot(s, pl, [1, 0], 1);
    const a = lerp2([-1, 0], [1, 0], w), b = lerp2([1, 0], [-1, 0], w);
    token(s, pl, [a[0], 1.1 * Math.sin(w * Math.PI)], p.plate, 'A');
    token(s, pl, [b[0], -1.1 * Math.sin(w * Math.PI)], p.plate2, 'B');
    lab(s, pl, '1º', [-1, 0], p.guide, 0, 34, 11.5);
    lab(s, pl, '2º', [1, 0], p.guide, 0, 34, 11.5);
    lab(s, pl, w < 0.5 ? 'fila AB' : 'fila BA', [0, 2.1], p.point, 0, 0, 13.5);
    s.reserve([P(pl, [-3.2, -2.2]), P(pl, [3.2, 2.4])]);
    return P(pl, a, 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-0.8, 8.6], [-2.8, 3.2]);
    const counts = [7, 6, 5, 4];
    let prod = 1, placed = 0;
    for (let i = 0; i < 4; i++) slot(s, pl, [1.6 + i * 1.5, -1.2], 1);
    LETTERS.forEach((L, i) => {
      const home: P2 = [i * 1.3, 1.8];
      const g = i < 4 ? smooth(k * 4.6 - i) : 0;
      const q = lerp2(home, [1.6 + i * 1.5, -1.2], g);
      token(s, pl, [q[0], q[1] + Math.sin(g * Math.PI) * 0.8], i < 4 ? p.plate : p.boardEdge, L, 0.8, i < 4 ? 0.7 : 0.35);
      if (g > 0.9) { prod *= counts[i]; placed = i + 1; }
    });
    counts.forEach((c, i) => lab(s, pl, `${c}`, [1.6 + i * 1.5, -1.2], i < placed ? p.point : p.guide, 0, 30, 12));
    lab(s, pl, placed ? counts.slice(0, placed).join(' · ') + ` = ${prod}` : 'opções por vaga', [4, -2.6], placed === 4 ? p.ok : p.point, 0, 0, 13);
    s.reserve([P(pl, [-0.6, -2.6]), P(pl, [8.4, 3])]);
    return P(pl, [6.1, -1.2], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-0.8, 7.2], [-1.8, 4.4]);
    let prod = 1;
    for (let i = 0; i < 5; i++) {
      const x = i * 1.5;
      slot(s, pl, [x, -0.6], 1);
      const g = smooth(k * 5.6 - i);
      if (g <= 0.01) continue;
      prod *= 5 - i;
      token(s, pl, [x, -0.6 + (1 - g) * 2], p.plate, `${5 - i}`);
      const h = (prod / 120) * 3.4 * g;
      plate(s, pl, rect(x - 0.35, 0.2, x + 0.35, 0.2 + h), p.plate3, 2, 0.55, 8);
      if (g > 0.9) lab(s, pl, `${prod}`, [x, 0.2 + h], p.plate3, 0, -12, 12);
    }
    s.reserve([P(pl, [-0.6, -1.6]), P(pl, [7, 4.2])]);
    return P(pl, [6, 3.6], 6);
  }
  const word = ['B', 'A', 'N', 'A', 'N', 'A'];
  if (phase === 3) {
    const pl = sheet(s, [-0.8, 8.2], [-2.6, 3]);
    const aSlots = [1, 3, 5], nSlots = [2, 4];
    const ca = still ? 0 : (t * 0.5) % 3, sa = Math.floor(ca), fa = smooth((ca - sa) * 1.6 - 0.3);
    const xs = (i: number) => i * 1.45;
    slot(s, pl, [xs(0), 0], 1);
    token(s, pl, [xs(0), 0], p.plate2, 'B');
    for (let j = 0; j < 3; j++) {
      const from = aSlots[(j + sa) % 3], to = aSlots[(j + sa + 1) % 3];
      const q = lerp2([xs(from), 0], [xs(to), 0], fa);
      token(s, pl, [q[0], q[1] + 0.9 * Math.sin(fa * Math.PI) * (j % 2 ? -1 : 1)], p.plate, `A${'₁₂₃'[j]}`);
    }
    for (let j = 0; j < 2; j++) token(s, pl, [xs(nSlots[(j + sa) % 2]), 0], p.plate3, `N${'₁₂'[j]}`);
    lab(s, pl, `lê-se ${word.join('')}`, [3.6, 2.3], p.point, 0, 0, 13);
    lab(s, pl, `6!/(3! · 2!) = ${permRep(6, [3, 2])}`, [3.6, -1.9], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-0.6, -2.4]), P(pl, [8, 2.8])]);
    return P(pl, [xs(3), 0], 6);
  }
  const pl = sheet(s, [-0.8, 8.4], [-2.6, 3]);
  const pieces = ['AAA', 'B', 'N₁', 'N₂'];
  const orders = [[0, 1, 2, 3], [2, 0, 1, 3], [2, 3, 0, 1], [1, 2, 3, 0], [3, 2, 0, 1], [0, 3, 2, 1]];
  const c = still ? 2.4 : (t * 0.45) % orders.length, i0 = Math.floor(c), f = smooth((c - i0) * 1.8 - 0.4);
  const A = orders[i0], B = orders[(i0 + 1) % orders.length];
  const widths = [2.4, 0.9, 0.9, 0.9];
  const xsOf = (ord: number[]) => { const xs: number[] = []; let x = 0; for (const id of ord) { xs[id] = x + widths[id] / 2; x += widths[id] + 0.25; } return xs; };
  const xa = xsOf(A), xb = xsOf(B);
  pieces.forEach((name, id) => {
    const x = xa[id] + (xb[id] - xa[id]) * f;
    const y = Math.sin(f * Math.PI) * (id % 2 ? 0.8 : -0.8);
    plate(s, pl, rect(x - widths[id] / 2 + 0.05, y - 0.42, x + widths[id] / 2 - 0.05, y + 0.42), id === 0 ? p.plate : id === 1 ? p.plate2 : p.plate3, 4, 0.7, 0.55 * pl.s);
    lab(s, pl, name, [x, y], p.guide, 0, 0, 12.5);
  });
  const read = (f < 0.5 ? A : B).map(id => pieces[id].replace(/[₁₂]/g, '')).join('');
  lab(s, pl, `lê-se ${read}`, [3.2, 2.3], p.point, 0, 0, 13);
  lab(s, pl, alt ? '4! = 24: N₁N₂ e N₂N₁ contados' : '4!/2! = 12 palavras', [3.2, -1.9], alt ? p.alert : p.ok, 0, 0, 13);
  s.reserve([P(pl, [-0.6, -2.4]), P(pl, [8.2, 2.8])]);
  return P(pl, [xa[0], 0], 6);
}

// ───────────────────────── O problema do grupo ─────────────────────────

const PERMS3 = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];

/** Seis fileiras ordenadas que deslizam até a mesma placa: a ordem deixa de contar. */
function collapse(s: Scene, pl: MathPlane, k: number, colorOf: (ch: string) => string, groupLabel: string) {
  const { p } = s;
  const g = smooth(k * 1.4 - 0.2);
  PERMS3.forEach((w, r) => {
    const y = (2.5 - r) * 1.05 * (1 - g);
    [...w].forEach((ch, i) => {
      const home = 'ABC'.indexOf(ch);
      const x = 1 + (i + (home - i) * g) * 1.1;
      plate(s, pl, rect(x - 0.4, y - 0.4, x + 0.4, y + 0.4), colorOf(ch), 4 + r * 2 * (1 - g), 0.65, 0.55 * pl.s);
    });
    if (g < 0.5) lab(s, pl, w, [-0.2, y], p.guide, 0, 0, 12);
  });
  if (g > 0.95) {
    plate(s, pl, rect(0.3, -0.75, 3.6, 0.75), p.ok, 1, 0.18, 4);
    lab(s, pl, groupLabel, [2.1, -0.75], p.ok, 0, 18, 13);
    ['A', 'B', 'C'].forEach((ch, i) => lab(s, pl, ch, [1 + i * 1.1, 0], p.guide, 0, 0, 12.5));
  }
}

function paintCtGrupo(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.2);
  if (phase === 0) {
    const pl = sheet(s, [-1.4, 5], [-3.2, 3.2]);
    collapse(s, pl, k, ch => (ch === 'A' ? p.plate : ch === 'B' ? p.plate2 : p.plate3), '1 grupo {A, B, C}');
    s.reserve([P(pl, [-1.2, -3]), P(pl, [4.8, 3])]);
    return P(pl, [2.1, 0], 6);
  }
  if (phase === 1) {
    const sc = 0.025;
    const pl = sheet(s, [-0.6, 10.2], [-2.6, 3]);
    const A = arr(8, 3), C = comb(8, 3), g = smooth(k * 1.4 - 0.2);
    for (let i = 0; i < 6; i++) {
      const x0 = i * C * sc + i * 0.25 * g;
      hbar(s, pl, x0, x0 + C * sc, (i === 0 ? 1.2 : 0) * g, 0.9, i === 0 ? p.ok : p.plate, i === 0 ? 0.7 : 0.45, 2 + (i === 0 ? 24 * g : 0));
    }
    lab(s, pl, `A(8, 3) = ${A}`, [(A * sc) / 2, 0], p.guide, 0, 34, 12.5);
    if (g > 0.9) lab(s, pl, `${C} comissões`, [(C * sc) / 2, 1.2], p.guide, 0, -26, 13);
    lab(s, pl, '÷ 3! = 6 ordens', [7.4, 2.4], p.point, 0, 0, 12.5);
    s.reserve([P(pl, [-0.4, -2.4]), P(pl, [10, 2.8])]);
    return P(pl, [(C * sc) / 2, 1.2 * g], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1, 9.4], [-2.8, 3.2]);
    const w = still ? 0 : smooth(Math.abs(((t * 0.35) % 2) - 1) * 1.6 - 0.3);
    plate(s, pl, rect(0, -1.2, 1.4, 0.2), p.curve, 2, 0.45, 8);
    plate(s, pl, rect(1.6, -1.2, 3, -0.4), p.curve, 2, 0.35, 8);
    const pa = lerp2([0.7, 0.75], [2.3, -0.05], w), pb = lerp2([2.3, -0.05], [0.7, 0.75], w);
    token(s, pl, pa, p.plate, 'A');
    token(s, pl, pb, p.plate2, 'B');
    lab(s, pl, 'presidente', [0.7, -1.2], p.guide, 0, 16, 11);
    lab(s, pl, 'vice', [2.3, -1.2], p.guide, 0, 16, 11);
    lab(s, pl, `cargos: A(8, 2) = ${arr(8, 2)}`, [1.5, 2.4], p.plate, 0, 0, 12.5);
    plate(s, pl, rect(5.4, -0.7, 8.2, 0.7), p.ok, 1, 0.2, 4);
    token(s, pl, [6.2, 0], p.plate, 'A');
    token(s, pl, [7.4, 0], p.plate2, 'B');
    lab(s, pl, `membros: C(8, 2) = ${comb(8, 2)}`, [6.8, 2.4], p.ok, 0, 0, 12.5);
    s.reserve([P(pl, [-0.8, -2.6]), P(pl, [9.2, 3])]);
    return P(pl, pa, 6);
  }
  if (phase === 3) {
    const pl = sheet(s, [-0.8, 10.2], [-3, 3.4]);
    const tick = still ? 0 : Math.floor(t * 0.7);
    const menPick = [[0, 1, 2], [1, 3, 5], [0, 4, 5], [2, 3, 4]][tick % 4];
    const womenPick = [[0, 1], [2, 3], [1, 2]][tick % 3];
    for (let i = 0; i < 6; i++) {
      const on = menPick.includes(i);
      token(s, pl, [i * 0.95, on ? 1.4 : 0], on ? p.plate : p.boardEdge, `H${i + 1}`, 0.75, on ? 0.75 : 0.3);
    }
    for (let i = 0; i < 4; i++) {
      const on = womenPick.includes(i);
      token(s, pl, [6.4 + i * 0.95, on ? 1.4 : 0], on ? p.plate2 : p.boardEdge, `M${i + 1}`, 0.75, on ? 0.75 : 0.3);
    }
    lab(s, pl, `C(6, 3) = ${comb(6, 3)}`, [2.4, -1.2], p.plate, 0, 0, 12.5);
    lab(s, pl, `C(4, 2) = ${comb(4, 2)}`, [7.8, -1.2], p.plate2, 0, 0, 12.5);
    lab(s, pl, `${comb(6, 3)} · ${comb(4, 2)} = ${comb(6, 3) * comb(4, 2)}`, [5, 2.9], p.ok, 0, 0, 14);
    s.reserve([P(pl, [-0.6, -2.8]), P(pl, [10, 3.2])]);
    return P(pl, [5, 2.9], 6);
  }
  const pl = sheet(s, [-0.8, 9.4], [-3.2, 3.4]);
  for (let i = 0; i < 3; i++) slot(s, pl, [5.6 + i * 1.3, -1.6], 1);
  const g = smooth(k * 1.6);
  const tick = still ? 0 : Math.floor(t * 0.7);
  const pool = LETTERS.concat(['H']);
  const rest = pool.slice(1);
  const need = alt ? 3 : 2;
  const pick = spreadPick(rest.length, 3, tick * 2, 3).map(i => rest[i]);
  pool.forEach((L, i) => {
    const home: P2 = [(i % 4) * 1.1, 1.6 - Math.floor(i / 4) * 1.2];
    if (i === 0) {
      const target: P2 = alt ? [home[0] - 0.4, -2.6] : [5.6, -1.6];
      const q = lerp2(home, target, g);
      token(s, pl, q, alt ? p.alert : p.ok, 'A', 0.8, alt ? 0.7 - 0.45 * g : 0.75);
      return;
    }
    const at = pick.slice(0, need).indexOf(L);
    if (g > 0.95 && at >= 0) token(s, pl, [5.6 + (at + (alt ? 0 : 1)) * 1.3, -1.6], p.plate, L);
    else token(s, pl, home, p.boardEdge, L, 0.8, 0.35);
  });
  lab(s, pl, alt ? `sem A: C(7, 3) = ${comb(7, 3)}` : `A reservado: C(7, 2) = ${comb(7, 2)}`, [6.9, 1.8], alt ? p.plate2 : p.ok, 0, 0, 13);
  s.reserve([P(pl, [-0.6, -3]), P(pl, [9.2, 3.2])]);
  return P(pl, [5.6, -1.6], 6);
}

// ───────────────────────── Técnicas de contagem ─────────────────────────

function paintCtTecnicas(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.2);
  if (phase === 0) {
    const pl = sheet(s, [-0.8, 13.4], [-3.8, 4.4]);
    const suits = [p.plate, p.plate2, p.plate3, p.curve3];
    const tick = still ? 0 : Math.floor(t * 0.8);
    const chosen = spreadPick(52, 3, tick * 7, 17);
    for (let i = 0; i < 52; i++) {
      const r = Math.floor(i / 13), c = i % 13;
      const on = chosen.includes(i);
      if (on) continue;
      const x = c * 0.95, y = 3 - r * 1.15;
      plate(s, pl, rect(x, y - 0.5, x + 0.7, y + 0.5), suits[r], 3, 0.4, 3);
    }
    chosen.forEach((i, j) => {
      const x = 2 + j * 1.6, y = -2;
      plate(s, pl, rect(x, y - 0.7, x + 1, y + 0.7), suits[Math.floor(i / 13)], 6, 0.75, 6);
      lab(s, pl, `${(i % 13) + 1}`, [x + 0.5, y], p.guide, 0, 0, 12.5);
    });
    lab(s, pl, `C(52, 3) = ${milhar(comb(52, 3))} mãos`, [11, -2.2], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-0.6, -3.6]), P(pl, [13.2, 4.2])]);
    return P(pl, [3.6, -2], 7);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1.4, 7.6], [-3.2, 3.2]);
    collapse(s, pl, k, ch => (ch === 'A' ? p.plate : ch === 'B' ? p.plate2 : p.plate3), '1 mão');
    lab(s, pl, `${milhar(arr(52, 3))} filas`, [5.8, 1.6], p.plate, 0, 0, 12.5);
    lab(s, pl, `÷ 6 = ${milhar(comb(52, 3))}`, [5.8, 0.6], k > 0.9 ? p.ok : p.guide, 0, 0, 13);
    s.reserve([P(pl, [-1.2, -3]), P(pl, [7.4, 3])]);
    return P(pl, [2.1, 0], 6);
  }
  const sc = 0.045;
  const pl = sheet(s, [-1.4, 11.4], [-3, 3.4]);
  const cases = womenCases(5, 4, 4);
  const colors = [p.plate, p.plate2, p.plate3, p.curve3];
  const total = comb(9, 4), none = comb(5, 4);
  const casesRow = (y: number, g: number) => {
    let x = 0;
    cases.forEach((v, i) => {
      const gi = smooth(g * (cases.length + 0.5) - i);
      if (gi > 0.01) {
        hbar(s, pl, x, x + v * sc * gi, y + (1 - gi) * 1.2, 0.8, colors[i], 0.65, 3 + 20 * (1 - gi));
        if (gi > 0.9 && v > 5) lab(s, pl, `${i + 1}M: ${v}`, [x + (v * sc) / 2, y], p.guide, 0, 0, 11.5);
      }
      x += v * sc;
    });
    return x;
  };
  if (phase === 2) {
    const end = casesRow(0, k);
    if (k > 0.97) lab(s, pl, `40 + 60 + 20 + 1 = ${cases.reduce((a, b) => a + b, 0)}`, [end / 2, 1.6], p.ok, 0, 0, 13.5);
    lab(s, pl, '4M: 1', [end, 0], p.curve3, 24, 0, 11.5);
    s.reserve([P(pl, [-1.2, -2.8]), P(pl, [11.2, 3.2])]);
    return P(pl, [end, 0], 6);
  }
  const compl = (y: number, g: number) => {
    hbar(s, pl, 0, (total - none) * sc, y, 0.8, p.ok, 0.55);
    hbar(s, pl, (total - none) * sc + 0.2 * g, total * sc + 0.2 * g, y + 1.1 * g, 0.8, p.alert, 0.65, 3 + 24 * g);
    lab(s, pl, `${total} − ${none} = ${atLeastOne(5, 4, 4)}`, [((total - none) * sc) / 2, y], p.guide, 0, 0, 12.5);
    lab(s, pl, 'só homens: 5', [total * sc, y + 1.1 * g], p.alert, 50, 0, 11.5);
  };
  if (phase === 3) {
    compl(0, smooth(k * 1.4 - 0.2));
    s.reserve([P(pl, [-1.2, -2.8]), P(pl, [11.2, 3.2])]);
    return P(pl, [((total - none) * sc) / 2, 0], 6);
  }
  compl(1.4, 1);
  if (!alt) {
    const end = casesRow(-0.4, k);
    dash(s, pl, [end, 2], [end, -1.2], p.point, 4);
    lab(s, pl, 'casos: 121', [end / 2, -0.4], p.guide, 0, 22, 12);
    s.reserve([P(pl, [-1.2, -2.8]), P(pl, [11.2, 3.2])]);
    return P(pl, [end, -0.4], 6);
  }
  const wrong = overlapShortcut(5, 4, 4);
  const len = wrong * sc * k;
  hbar(s, pl, 0, Math.min(len, (total - none) * sc), -0.4, 0.8, p.plate2, 0.6);
  if (len > (total - none) * sc) hbar(s, pl, (total - none) * sc, len, -0.4, 0.8, p.alert, 0.7, 4);
  dash(s, pl, [(total - none) * sc, 2], [(total - none) * sc, -1.2], p.point, 4);
  lab(s, pl, `4 · C(8, 3) = ${Math.round(wrong * k)}`, [Math.max(1.6, len / 2), -0.4], p.guide, 0, 24, 12);
  if (k > 0.97) lab(s, pl, `${wrong - atLeastOne(5, 4, 4)} contadas de novo`, [len, -0.4], p.alert, -40, -22, 12);
  dot(s, pl, [len, -0.4], p.point, 6, 3.6);
  s.reserve([P(pl, [-1.2, -2.8]), P(pl, [11.2, 3.2])]);
  return P(pl, [Math.min(len, 10.6), -0.4], 6);
}

const PAINTERS: Record<MathCountKey, (s: Scene) => Vec3> = {
  ctIntro: paintCtIntro,
  ctFila: paintCtFila,
  ctGrupo: paintCtGrupo,
  ctTecnicas: paintCtTecnicas,
};

export function makeMathCountPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathCountKey,
    phase: number,
    scenario: DynamicsScenarioSlot,
    stage: StageRect,
    hotspot: HTMLButtonElement | null,
  ) => {
    const { ctx, tema, elapsed, still } = frame;
    const p = MATH_PALETA[tema];
    paintBackdrop(frame, particles);
    const { camera, items, addLabel, reserve, finish } = beginQ5Scene(frame, stage);
    paintFloorGrid(ctx, camera, { xMin: -124, xMax: 124, zMin: -58, zMax: 58, y: -64, stepX: 26, stepZ: 26 }, p.floor);
    const t = still ? 1.45 : elapsed;
    const u = still ? 1 : resetCycle(elapsed, false).u;
    const alt = phase === 4 && scenario === 'alternate';
    const anchor = PAINTERS[kind]({ items, ctx, camera, p, addLabel, reserve, t, u, phase, alt, still });
    finish(anchor, hotspot);
  };
}

