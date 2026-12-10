import { makeParticles, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { ChemistryQ14Metrics } from './chemistryStructureModels';
import type { DynamicsScenarioSlot } from './dynamicsModels';
import { beginQ5Scene, resetCycle } from './chemistryQ5Kit';
import { MATH_PALETA, br, type MathPlane } from './mathKit';
import type { MathProbKey } from './mathProbChapters';
import { comb, hbar, rect, token } from './mathCountModels';
import {
  P, arc, dash, dot, lab as labWorld, lerp2, onR, plate, seg, sheet, smooth, type P2, type PlaneScene,
} from './mathPlaneKit';
import { paintFloorGrid, type StageRect, type Vec3 } from './physics3d';

/**
 * Probabilidades e medidas puras, e as cenas 3D de probabilidade e
 * estatística. Toda fração, área e altura desenhada sai destas funções: o
 * canto do quadrado unitário mede `atLeastOneIndep`, a linha da média mede
 * `mean` e o apoio da balança fica em `weightedMean`.
 */

export function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
/** Fração irredutível como texto: 10/28 → "5/14". */
export function frac(n: number, d: number) {
  const g = gcd(n, d) || 1;
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
}
export const unionProb = (a: number, b: number, ab: number) => a + b - ab;
/** Urna sem reposição: chance da segunda bola ser vermelha depois de sair uma azul. */
export const redAfterBlue = (red: number, blue: number) => red / (red + blue - 1);
/** Duas vermelhas seguidas, com ou sem reposição. */
export const twoReds = (red: number, blue: number, replace = false) =>
  (red / (red + blue)) * (replace ? red / (red + blue) : (red - 1) / (red + blue - 1));
export const atLeastOneIndep = (ps: readonly number[]) => 1 - ps.reduce((acc, p) => acc * (1 - p), 1);

/** Exame numa população hipotética: verdadeiros e falsos positivos, e P(doente | positivo). */
export function screening(population: number, prevalence: number, sensitivity: number, specificity: number) {
  const sick = Math.round(population * prevalence);
  const healthy = population - sick;
  const tp = Math.round(sick * sensitivity);
  const fp = Math.round(healthy * (1 - specificity));
  return { sick, healthy, tp, fp, positives: tp + fp, ppv: tp / (tp + fp) };
}

export const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
export function median(xs: readonly number[]) {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
export function mode(xs: readonly number[]) {
  const f = new Map<number, number>();
  xs.forEach(x => f.set(x, (f.get(x) ?? 0) + 1));
  return [...f.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
}
export const deviations = (xs: readonly number[]) => { const m = mean(xs); return xs.map(x => x - m); };
export const variance = (xs: readonly number[]) => mean(deviations(xs).map(d => d * d));
export const stdev = (xs: readonly number[]) => Math.sqrt(variance(xs));
export const weightedMean = (xs: readonly number[], ws: readonly number[]) =>
  xs.reduce((a, x, i) => a + x * ws[i], 0) / ws.reduce((a, w) => a + w, 0);
/** Velocidade média em trechos de mesma distância: média harmônica. */
export const harmonicSpeed = (vs: readonly number[]) => vs.length / vs.reduce((a, v) => a + 1 / v, 0);

export const DADOS = [4, 8, 6, 5, 3, 7] as const;
export const EXTREMO = [2, 3, 3, 3, 4, 5, 36] as const;
export const EXAME = screening(10000, 0.01, 0.95, 0.9);

export function mathProbMetricsAt(
  key: MathProbKey, phase: number, scenario: DynamicsScenarioSlot, elapsed: number, still: boolean,
): ChemistryQ14Metrics {
  const { u } = resetCycle(elapsed, still);
  const alt = phase === 4 && scenario === 'alternate';
  switch (key) {
    case 'pbIntro': return { primaryCoord: u, secondaryValue: redAfterBlue(4, 6), tertiaryValue: alt ? EXAME.tp / EXAME.sick : EXAME.ppv };
    case 'pbEventos': return { primaryCoord: u, secondaryValue: 0.25, tertiaryValue: alt ? 1 / 9 : 0 };
    case 'pbOperacoes': return { primaryCoord: u, secondaryValue: atLeastOneIndep([0.7, 0.6]), tertiaryValue: twoReds(5, 3, alt) };
    case 'esDescritiva': return { primaryCoord: u, secondaryValue: mean(DADOS), tertiaryValue: alt ? deviations(DADOS).reduce((a, b) => a + b, 0) : variance(DADOS) };
    default: return { primaryCoord: u, secondaryValue: weightedMean([8, 6], [2, 3]), tertiaryValue: alt ? mean([60, 90]) : harmonicSpeed([60, 90]) };
  }
}

type Scene = PlaneScene;
const lab = (s: Scene, pl: MathPlane, text: string, q: P2, color: string, dx = 0, dy = 0, size?: number) =>
  labWorld(s, pl, text, q, color, dx, -dy, size);
const n1 = (v: number) => br(v, 1);
const n2 = (v: number) => br(v, 2);
const milhar = (v: number) => v.toLocaleString('pt-BR');
const box = (s: Scene, pl: MathPlane, x0: number, y0: number, x1: number, y1: number) => {
  const c = rect(x0, y0, x1, y1);
  c.forEach((a, i) => dash(s, pl, a, c[(i + 1) % 4], s.p.boardEdge, 2));
};
/** Coluna com corpo, da base até a altura h. */
function column(s: Scene, pl: MathPlane, x: number, base: number, h: number, color: string, w = 0.9, alpha = 0.6, z = 2) {
  if (h < 1e-3) return;
  plate(s, pl, rect(x - w / 2, base, x + w / 2, base + h), color, z, alpha, 12);
}
/** Barra de 0 a 1 com marcas nas pontas. */
function unitBar(s: Scene, pl: MathPlane, x0: number, len: number, y: number) {
  box(s, pl, x0, y - 0.35, x0 + len, y + 0.35);
  lab(s, pl, '0', [x0, y], s.p.guide, -14, 0, 11);
  lab(s, pl, '1', [x0 + len, y], s.p.guide, 14, 0, 11);
}

// ───────────────────────── Introdução às probabilidades ─────────────────────────

function dieRow(s: Scene, pl: MathPlane, color: (f: number) => string, y = 1.4) {
  for (let f = 1; f <= 6; f++) token(s, pl, [(f - 1) * 1.5, y], color(f), String(f), 0.95, 0.72);
}

function paintPbIntro(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase <= 2) {
    const pl = sheet(s, [-1.2, 9.2], [-3.2, 3.4]);
    const L = 7.5;
    unitBar(s, pl, 0, L, -1.6);
    if (phase === 0) {
      const lit = Math.min(3, Math.floor(k * 3.999));
      dieRow(s, pl, f => (f % 2 === 0 && f / 2 <= lit ? p.ok : p.plate));
      hbar(s, pl, 0, (lit / 6) * L, -1.6, 0.7, p.ok, 0.6, 3);
      lab(s, pl, `${lit}/6`, [(lit / 6) * L, -1.6], p.ok, 0, -26, 13);
      s.reserve([P(pl, [-1, -2.6]), P(pl, [8.6, 2.4])]);
      return P(pl, [(lit / 6) * L, -1.6], 6);
    }
    if (phase === 1) {
      const g = smooth(k * 1.6 - 0.3);
      dieRow(s, pl, f => (f === 6 ? p.alert : p.ok));
      hbar(s, pl, 0, (5 / 6) * L, -1.6, 0.7, p.ok, 0.6, 3);
      hbar(s, pl, (5 / 6) * L + 0.15 * g, L + 0.15 * g, -1.6 + 1 * g, 0.7, p.alert, 0.7, 3 + 22 * g);
      lab(s, pl, 'não 6: 5/6', [(5 / 12) * L, -1.6], p.guide, 0, 0, 12.5);
      lab(s, pl, '1/6', [(11 / 12) * L, -1.6 + g], p.alert, 0, -22, 12);
      s.reserve([P(pl, [-1, -2.6]), P(pl, [8.6, 2.4])]);
      return P(pl, [(11 / 12) * L, -1.6 + g], 6);
    }
    const g = smooth(k * 1.6 - 0.2);
    const inA = (f: number) => f % 2 === 0, inB = (f: number) => f > 3;
    for (let f = 1; f <= 6; f++) {
      const x = (f - 1) * 1.5;
      if (inA(f)) plate(s, pl, rect(x - 0.62, 0.55, x + 0.62, 0.8), p.plate, 1, 0.55, 5);
      if (inB(f)) plate(s, pl, rect(x - 0.62, 2.05, x + 0.62, 2.3), p.plate2, 1, 0.55, 5);
    }
    for (let f = 1; f <= 6; f++) {
      const c = inA(f) && inB(f) ? p.alert : inA(f) ? p.plate : inB(f) ? p.plate2 : p.boardEdge;
      token(s, pl, [(f - 1) * 1.5, 1.4], c, String(f), 0.95, inA(f) || inB(f) ? 0.75 : 0.3);
    }
    lab(s, pl, 'A: par', [-0.9, 0.67], p.plate, -6, 0, 11.5);
    lab(s, pl, 'B: > 3', [-0.9, 2.18], p.plate2, -6, 0, 11.5);
    const sx = L / 6;
    hbar(s, pl, 0, 3 * sx, -1.6, 0.7, p.plate, 0.55, 3);
    hbar(s, pl, 3 * sx, 4 * sx, -1.6, 0.7, p.plate2, 0.55, 3);
    hbar(s, pl, 4 * sx + 0.2 * g, 6 * sx + 0.2 * g, -1.6 + 1.1 * g, 0.7, p.alert, 0.7, 3 + 22 * g);
    lab(s, pl, `${g > 0.95 ? '4/6' : '3/6 + 3/6'}`, [2 * sx, -1.6], p.guide, 0, 0, 12.5);
    if (g > 0.3) lab(s, pl, '− 2/6', [5 * sx, -0.5], p.alert, 0, -22, 12);
    s.reserve([P(pl, [-1, -2.6]), P(pl, [8.6, 2.8])]);
    return P(pl, [5 * sx, -1.6 + 1.1 * g], 6);
  }
  if (phase === 3) {
    const pl = sheet(s, [-1.4, 9.6], [-3.2, 3.4]);
    box(s, pl, -0.9, -2.6, 6.9, 2.4);
    const balls: string[] = [...Array(4).fill(p.curve3), ...Array(6).fill(p.plate)];
    const g = smooth(k * 1.5 - 0.15);
    balls.forEach((c, i) => {
      const home: P2 = [(i % 5) * 1.5, i < 5 ? 1.1 : -1.1];
      if (i === 9) {
        const out: P2 = [8.4, 1.6];
        token(s, pl, lerp2(home, out, g), c, '', 0.9, 0.75 - 0.25 * g);
        if (g > 0.9) lab(s, pl, '1ª azul', out, p.plate, 0, 26, 11.5);
        return;
      }
      token(s, pl, home, c, '', 0.9, 0.75);
    });
    lab(s, pl, g > 0.9 ? '4 vermelhas em 9' : '4 vermelhas em 10', [3, -2.6], g > 0.9 ? p.ok : p.guide, 0, 22, 12.5);
    s.reserve([P(pl, [-1.2, -3]), P(pl, [9.4, 2.8])]);
    return P(pl, lerp2([6, -1.1], [8.4, 1.6], g), 6);
  }
  const { sick, tp, fp, positives } = EXAME;
  const pl = sheet(s, [-1.4, 11.4], [-3, 3.2]);
  const L = 10;
  const g = smooth(k * 1.3);
  const rowSick = 1.4, rowPos = -1.2;
  const sSick = L / sick, sPos = L / positives;
  hbar(s, pl, 0, tp * sSick * g, rowSick, 0.8, p.curve3, alt ? 0.75 : 0.45, alt ? 4 : 2);
  hbar(s, pl, tp * sSick, tp * sSick + (sick - tp) * sSick * g, rowSick, 0.8, p.plate, 0.35, 2);
  hbar(s, pl, 0, tp * sPos * g, rowPos, 0.8, p.curve3, alt ? 0.4 : 0.8, alt ? 2 : 4);
  hbar(s, pl, tp * sPos, tp * sPos + fp * sPos * g, rowPos, 0.8, p.plate2, 0.45, 2);
  lab(s, pl, `doentes: ${sick}`, [0, rowSick], p.guide, 0, -24, 11.5);
  lab(s, pl, `positivos: ${milhar(positives)}`, [0, rowPos], p.guide, 0, -24, 11.5);
  if (alt) {
    lab(s, pl, `${tp} de ${sick} = 95%`, [L / 2, rowSick], p.alert, 0, 0, 13);
    lab(s, pl, `falsos +: ${fp}`, [L * 0.6, rowPos], p.plate2, 0, 0, 11.5);
    s.reserve([P(pl, [-1.2, -2.6]), P(pl, [11.2, 2.6])]);
    return P(pl, [tp * sSick * g, rowSick], 6);
  }
  lab(s, pl, `falsos +: ${fp}`, [L * 0.6, rowPos], p.plate2, 0, 0, 11.5);
  if (g > 0.9) lab(s, pl, `${tp}/${milhar(positives)} ≈ ${n1(EXAME.ppv * 100)}%`, [tp * sPos, rowPos], p.ok, 30, 26, 13);
  s.reserve([P(pl, [-1.2, -2.6]), P(pl, [11.2, 2.6])]);
  return P(pl, [tp * sPos, rowPos], 6);
}

// ───────────────────────── Eventos disjuntos e independentes ─────────────────────────

function coin(s: Scene, pl: MathPlane, c: P2, t: number, r = 0.8, still = false) {
  const w = still ? 1 : Math.abs(Math.cos(t * 4));
  const heads = still || Math.cos(t * 4) > 0;
  const pts = Array.from({ length: 33 }, (_, i) => {
    const a = (i / 32) * Math.PI * 2;
    return [c[0] + r * w * Math.cos(a), c[1] + r * Math.sin(a)] as P2;
  });
  plate(s, pl, pts, heads ? s.p.accent : s.p.plate, 4, 0.75, 6);
  return heads;
}

function paintPbEventos(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase === 0) {
    const pl = sheet(s, [-1.2, 9.2], [-3.2, 3.4]);
    const heads = coin(s, pl, [4, 1.6], t, 0.9, still);
    plate(s, pl, rect(0, -2.4, 3.4, -0.8), p.accent, 1, heads ? 0.7 : 0.3, 6);
    plate(s, pl, rect(4.6, -2.4, 8, -0.8), p.plate, 1, heads ? 0.3 : 0.7, 6);
    lab(s, pl, 'cara: 1/2', [1.7, -1.6], p.guide, 0, 0, 12.5);
    lab(s, pl, 'coroa: 1/2', [6.3, -1.6], p.guide, 0, 0, 12.5);
    dash(s, pl, [4, -2.6], [4, -0.6], p.alert, 3);
    lab(s, pl, 'sem interseção', [4, -2.6], p.alert, 0, 22, 11.5);
    s.reserve([P(pl, [-1, -3]), P(pl, [9, 2.7])]);
    return P(pl, heads ? [1.7, -0.8] : [6.3, -0.8], 6);
  }
  if (phase === 1 || phase === 3) {
    const pl = sheet(s, [-1.2, 9.6], [-3.4, 3.4]);
    if (phase === 1) {
      const root: P2 = [0, 0];
      const g1 = smooth(k * 2.2), g2 = smooth(k * 2.2 - 1.1);
      coin(s, pl, [-0.2, 2.6], t, 0.5, still);
      coin(s, pl, [1.1, 2.6], t + 0.7, 0.5, still);
      [['C', 1.6], ['K', -1.6]].forEach(([a, y]) => {
        const mid: P2 = [3, y as number];
        const on = a === 'C';
        seg(s, pl, root, lerp2(root, mid, g1), on ? p.ok : p.plate, 3, on ? 3 : 2);
        if (g1 > 0.95) token(s, pl, mid, on ? p.ok : p.plate, a as string, 0.7);
        [['C', 0.8], ['K', -0.8]].forEach(([b, dy]) => {
          if (g2 <= 0.01) return;
          const leaf: P2 = [6.4, (y as number) + (dy as number)];
          const path = on && b === 'K';
          seg(s, pl, mid, lerp2(mid, leaf, g2), path ? p.ok : p.plate2, 3, path ? 3 : 2);
          if (g2 > 0.95) token(s, pl, leaf, path ? p.ok : p.plate2, `${a}${b}`, 0.62);
        });
      });
      lab(s, pl, '1/2', [1.5, 1.2], p.guide, -10, 0, 11);
      lab(s, pl, '1/2', [4.7, 1.9], p.guide, 0, -12, 11);
      if (g2 > 0.95) lab(s, pl, 'CK: 1/4', [7.6, 0.8], p.ok, 18, 0, 13);
      s.reserve([P(pl, [-1, -3]), P(pl, [9.4, 3.2])]);
      return P(pl, [6.4, 0.8], 6);
    }
    const cells = [['CC', 0, 0], ['CK', 1, 0], ['KC', 0, 1], ['KK', 1, 1]] as const;
    cells.forEach(([name, i, j], n) => {
      const on = name === 'CK' || name === 'KC';
      const g = on ? smooth(k * 2.4 - n * 0.4) : 0;
      const x0 = 0.4 + i * 2.6, y0 = 0.6 - j * 2.6;
      plate(s, pl, rect(x0, y0 - 2.3, x0 + 2.3, y0), on ? p.ok : p.plate, 2 + 20 * g, on ? 0.45 + 0.3 * g : 0.3, 8);
      lab(s, pl, `${name}: 1/4`, [x0 + 1.15, y0 - 1.15], p.guide, 0, 0, 12);
    });
    lab(s, pl, '1ª moeda', [-0.4, -1.9], p.guide, -8, 0, 11);
    lab(s, pl, '2ª moeda', [3, 1.2], p.guide, 0, -12, 11);
    if (k > 0.9) lab(s, pl, '1/4 + 1/4 = 1/2', [7.8, -1.9], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-1, -3]), P(pl, [9.4, 2.2])]);
    return P(pl, [2.75, -1.9], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.2, 9.6], [-3.2, 3.4]);
    box(s, pl, -0.8, 0, 7.6, 2.8);
    for (let i = 0; i < 8; i++) token(s, pl, [i * 0.96, 1.4], i < 5 ? p.curve3 : p.plate, '', 0.78, 0.75);
    const L = 8, g = smooth(k * 1.4);
    unitBar(s, pl, 0, L, -1.6);
    hbar(s, pl, 0, (5 / 8) * L * Math.min(1, g * 2), -1.6, 0.7, p.curve3, 0.6, 3);
    if (g > 0.5) hbar(s, pl, (5 / 8) * L, (5 / 8) * L + (3 / 8) * L * smooth(g * 2 - 1), -1.6, 0.7, p.plate, 0.6, 3);
    lab(s, pl, '5/8', [(5 / 16) * L, -1.6], p.guide, 0, 0, 12.5);
    if (g > 0.5) lab(s, pl, '3/8', [(13 / 16) * L, -1.6], p.guide, 0, 0, 12.5);
    if (g > 0.97) lab(s, pl, 'soma 1', [L, -1.6], p.ok, 0, 26, 13);
    s.reserve([P(pl, [-1, -2.6]), P(pl, [9, 3])]);
    return P(pl, [L * Math.min(1, g), -1.6], 6);
  }
  if (!alt) {
    const pl = sheet(s, [-1.4, 9.2], [-3.2, 3.4]);
    const g = smooth(k * 1.4);
    for (let f = 1; f <= 6; f++) {
      const shift = f <= 2 ? -0.5 * g : f >= 5 ? 0.5 * g : 0;
      const x = (f - 1) * 1.5 + shift;
      if (f <= 2) plate(s, pl, rect(x - 0.62, 0.15, x + 0.62, 0.4), p.plate, 1, 0.55, 5);
      if (f >= 5) plate(s, pl, rect(x - 0.62, 0.15, x + 0.62, 0.4), p.plate2, 1, 0.55, 5);
      token(s, pl, [x, 1], f <= 2 ? p.plate : f >= 5 ? p.plate2 : p.plate3, String(f), 0.95, f <= 2 || f >= 5 ? 0.75 : 0.35);
    }
    lab(s, pl, 'A = {1, 2}', [0.75 - 0.5 * g, 1], p.plate, 0, -30, 12);
    lab(s, pl, 'B = {5, 6}', [6.75 + 0.5 * g, 1], p.plate2, 0, -30, 12);
    box(s, pl, 2.4, -2.4, 5.1, -0.8);
    lab(s, pl, 'A ∩ B vazio: 0', [3.75, -1.6], p.ok, 0, 0, 12.5);
    lab(s, pl, 'P(A) · P(B) = 1/9', [3.75, -2.4], p.alert, 0, 22, 11.5);
    s.reserve([P(pl, [-1.2, -3]), P(pl, [9, 2.4])]);
    return P(pl, [3.75, -1.6], 6);
  }
  const pl = sheet(s, [-1.4, 9.2], [-3.4, 3.4]);
  const S = 6, x0 = 0, y0 = -3;
  box(s, pl, x0, y0, x0 + S, y0 + S);
  const g = smooth(k * 1.4);
  plate(s, pl, rect(x0, y0, x0 + S / 3, y0 + S * g), p.plate, 2, 0.4, 5);
  plate(s, pl, rect(x0, y0, x0 + S * g, y0 + S / 3), p.plate2, 2, 0.4, 5);
  if (g > 0.9) plate(s, pl, rect(x0, y0, x0 + S / 3, y0 + S / 3), p.alert, 6, 0.75, 8);
  lab(s, pl, 'A: 1/3', [x0 + S / 6, y0 + S], p.plate, 0, -14, 11.5);
  lab(s, pl, 'B: 1/3', [x0 + S, y0 + S / 6], p.plate2, 36, 0, 11.5);
  if (g > 0.9) lab(s, pl, '1/9 que não existe', [x0 + S / 6, y0 + S / 6], p.alert, 90, -40, 12.5);
  s.reserve([P(pl, [-1.2, -3.2]), P(pl, [9, 3.2])]);
  return P(pl, [x0 + S / 6, y0 + S / 6], 6);
}

// ───────────────────────── Operações com probabilidades ─────────────────────────

function unitSquare(s: Scene, pl: MathPlane, S: number, x0: number, y0: number, pa: number, pb: number, k: number, overlap: boolean) {
  const { p } = s;
  box(s, pl, x0, y0, x0 + S, y0 + S);
  if (!overlap) {
    const g = smooth(k * 1.5 - 0.2);
    plate(s, pl, rect(x0, y0, x0 + S, y0 + S), p.ok, 1, 0.35, 4);
    plate(s, pl, rect(x0 + pa * S, y0 + pb * S, x0 + S, y0 + S), p.alert, 3 + 26 * g, 0.75, 8);
    dash(s, pl, [x0 + pa * S, y0], [x0 + pa * S, y0 + S], p.plate, 4);
    dash(s, pl, [x0, y0 + pb * S], [x0 + S, y0 + pb * S], p.plate2, 4);
    return g;
  }
  const ga = smooth(k * 2.2), gb = smooth(k * 2.2 - 0.8);
  plate(s, pl, rect(x0, y0, x0 + pa * S * ga, y0 + S), p.plate, 2, 0.4, 5);
  if (gb > 0) plate(s, pl, rect(x0, y0, x0 + S, y0 + pb * S * gb), p.plate2, 3, 0.4, 5);
  // 2,4 e não 2,2: com k no teto, smooth(0,8) parava em ≈ 0,896 e a correção, que exige 0,9, nunca aparecia.
  const gc = smooth(k * 2.4 - 1.4);
  if (gc > 0) plate(s, pl, rect(x0, y0, x0 + pa * S, y0 + pb * S), p.alert, 4 + 20 * gc, 0.7, 8);
  return gc;
}

function urnTree(s: Scene, pl: MathPlane, k: number, second: [number, number]) {
  const { p } = s;
  const root: P2 = [0, 0];
  const g1 = smooth(k * 3), g2 = smooth(k * 3 - 1.4);
  const V: P2 = [3, 1.6], A: P2 = [3, -1.6];
  seg(s, pl, root, lerp2(root, V, g1), p.ok, 3, 3);
  seg(s, pl, root, lerp2(root, A, g1), p.plate, 3, 2);
  if (g1 > 0.95) { token(s, pl, V, p.curve3, 'V', 0.7); token(s, pl, A, p.plate, 'A', 0.7); }
  lab(s, pl, '5/8', [1.5, 0.8], p.ok, -14, 0, 12);
  lab(s, pl, '3/8', [1.5, -0.8], p.plate, -14, 0, 11);
  const VV: P2 = [6.4, 2.5], VA: P2 = [6.4, 0.7];
  if (g2 > 0.01) {
    seg(s, pl, V, lerp2(V, VV, g2), p.ok, 3, 3);
    seg(s, pl, V, lerp2(V, VA, g2), p.plate, 3, 2);
  }
  if (g2 > 0.95) {
    token(s, pl, VV, p.curve3, 'VV', 0.62);
    lab(s, pl, `${second[0]}/${second[1]}`, lerp2(V, VV, 0.5), p.ok, 0, -14, 12);
  }
  return { g2, VV };
}

function paintPbOperacoes(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase === 0) {
    const pl = sheet(s, [-1.2, 10.2], [-3.2, 3.4]);
    const all = comb(8, 2), reds = comb(5, 2);
    const g = smooth(k * 1.4), merge = smooth(k * 1.8 - 1);
    for (let i = 0; i < all; i++) {
      const c = i % 7, r = Math.floor(i / 7);
      const q: P2 = [c * 1.05 + (merge * (c % 2 ? -0.18 : 0.18)), 2.2 - r * 1.15];
      const red = i < reds && i < reds * g + 0.01;
      token(s, pl, q, red ? p.curve3 : p.plate, '', 0.85, red ? 0.75 : 0.35);
    }
    lab(s, pl, `${reds}/${all}`, [8.4, 1.2], p.guide, 0, 0, 15);
    if (merge > 0.5) lab(s, pl, `= ${frac(reds, all)}`, [8.4, -0.2], p.ok, 0, 0, 15);
    lab(s, pl, 'pares de vermelhas', [3.15, -2.4], p.curve3, 0, 22, 11.5);
    s.reserve([P(pl, [-1, -3]), P(pl, [10, 2.9])]);
    return P(pl, [3.15, -1.2], 6);
  }
  if (phase === 1 || phase === 3) {
    const pl = sheet(s, [-1.6, 10.4], [-3.4, 3.4]);
    const S = 6, x0 = 0, y0 = -3;
    const g = unitSquare(s, pl, S, x0, y0, 0.7, 0.6, k, phase === 3);
    lab(s, pl, 'mat 0,7', [x0 + 0.35 * S, y0], p.plate, 0, 20, 11.5);
    lab(s, pl, 'fís 0,6', [x0, y0 + 0.3 * S], p.plate2, -30, 0, 11.5);
    if (phase === 1) {
      lab(s, pl, '0,3 · 0,4 = 0,12', [x0 + 0.85 * S, y0 + 0.8 * S], p.alert, 0, -40 * g - 10, 12);
      if (g > 0.9) lab(s, pl, '1 − 0,12 = 0,88', [8.4, -0.6], p.ok, 0, 0, 13.5);
      s.reserve([P(pl, [-1.4, -3.3]), P(pl, [10.2, 3.2])]);
      return P(pl, [x0 + 0.85 * S, y0 + 0.8 * S], 6);
    }
    lab(s, pl, '0,7 + 0,6 = 1,3', [8.4, 1.2], p.guide, 0, 0, 13);
    if (g > 0.5) lab(s, pl, 'dupla: 0,42', [x0 + 0.35 * S, y0 + 0.3 * S], p.alert, 0, 0, 12);
    if (g > 0.9) lab(s, pl, '1,3 − 0,42 = 0,88', [8.4, -0.6], p.ok, 0, 0, 13);
    s.reserve([P(pl, [-1.4, -3.3]), P(pl, [10.2, 3.2])]);
    return P(pl, [x0 + 0.35 * S, y0 + 0.3 * S], 6);
  }
  if (phase === 2) {
    const pl = sheet(s, [-1.2, 10.2], [-3.4, 3.4]);
    const { g2, VV } = urnTree(s, pl, k, [4, 7]);
    if (g2 > 0.95) lab(s, pl, '5/8 · 4/7 = 20/56', [7.2, -1.8], p.ok, 0, 0, 13);
    lab(s, pl, 'restam 4 V e 3 A', [4.6, -2.8], p.guide, 0, 0, 11.5);
    s.reserve([P(pl, [-1, -3.2]), P(pl, [10, 3.2])]);
    return P(pl, VV, 6);
  }
  const pl = sheet(s, [-1.2, 11.2], [-3.4, 3.4]);
  const second: [number, number] = alt ? [5, 8] : [4, 7];
  const { VV } = urnTree(s, pl, k, second);
  const L = 3, val = twoReds(5, 3, alt), g = smooth(k * 1.4 - 0.3);
  box(s, pl, 8, -3, 9, -3 + L * 2);
  column(s, pl, 8.5, -3, val * 2 * L * g, alt ? p.alert : p.ok, 0.9, 0.65, 3);
  lab(s, pl, `≈ ${br(val * g, 3)}`, [8.5, -3 + val * 2 * L * g], alt ? p.alert : p.ok, 0, -18, 12.5);
  lab(s, pl, alt ? 'bola de volta: 8' : 'sem a bola: 7', [4.6, -2.8], alt ? p.alert : p.guide, 0, 0, 11.5);
  s.reserve([P(pl, [-1, -3.2]), P(pl, [11, 3.2])]);
  return P(pl, VV, 6);
}

// ───────────────────────── Estatística descritiva ─────────────────────────

const SORTED = [...DADOS].sort((a, b) => a - b);
const H = 0.8, BASE = -3;
const xAt = (i: number) => i * 1.5;
const yOf = (v: number) => BASE + v * H;

function paintEsDescritiva(s: Scene): Vec3 {
  const { p, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  const pl = sheet(s, [-1.2, 10.4], [-3.6, 5.4]);
  const m = mean(DADOS);
  if (phase === 0) {
    DADOS.forEach((v, i) => {
      const j = SORTED.indexOf(v);
      const x = xAt(i) + (xAt(j) - xAt(i)) * k;
      column(s, pl, x, BASE, v * H, p.plate, 0.9, 0.6, 2 + 10 * Math.sin(Math.PI * k));
      lab(s, pl, String(v), [x, yOf(v)], p.guide, 0, -14, 12);
    });
    s.reserve([P(pl, [-1, -3.4]), P(pl, [8.6, 3.8])]);
    return P(pl, [xAt(5), yOf(8)], 6);
  }
  const lit = (i: number) => phase === 2 && (i === 2 || i === 3);
  SORTED.forEach((v, i) => column(s, pl, xAt(i), BASE, v * H, lit(i) ? p.ok : p.plate, 0.9, phase >= 3 ? 0.35 : 0.6));
  if (phase <= 2) SORTED.forEach((v, i) => lab(s, pl, String(v), [xAt(i), yOf(v)], p.guide, 0, -14, 12));
  if (phase === 1) {
    const lvl = yOf(8) + (yOf(m) - yOf(8)) * k;
    dash(s, pl, [-0.8, lvl], [8.3, lvl], p.curve, 6);
    SORTED.forEach((v, i) => {
      if (v * H + BASE > lvl) plate(s, pl, rect(xAt(i) - 0.45, lvl, xAt(i) + 0.45, yOf(v)), p.alert, 4, 0.6, 12);
    });
    lab(s, pl, `média ${n1((lvl - BASE) / H)}`, [9.4, lvl], p.curve, 0, 0, 12.5);
    s.reserve([P(pl, [-1, -3.4]), P(pl, [10.2, 3.8])]);
    return P(pl, [9.4, lvl], 6);
  }
  if (phase === 2) {
    const g = smooth(k * 1.5);
    const md = median(DADOS);
    dash(s, pl, [xAt(2), yOf(md)], [xAt(2) + (xAt(3) - xAt(2)) * g, yOf(md)], p.ok, 6);
    if (g > 0.95) lab(s, pl, `(5 + 6)/2 = ${n1(md)}`, [(xAt(2) + xAt(3)) / 2, yOf(md)], p.ok, 0, -40, 13);
    lab(s, pl, '3º e 4º', [(xAt(2) + xAt(3)) / 2, BASE], p.ok, 0, 22, 11.5);
    s.reserve([P(pl, [-1, -3.6]), P(pl, [8.6, 3.8])]);
    return P(pl, [(xAt(2) + xAt(3)) / 2, yOf(md)], 6);
  }
  const lvl = yOf(m);
  dash(s, pl, [-0.8, lvl], [8.3, lvl], p.curve, 6);
  lab(s, pl, 'média 5,5', [9.4, lvl], p.curve, 0, 0, 12);
  const devs = deviations(SORTED);
  if (phase === 3) {
    const g = smooth(k * 1.4);
    devs.forEach((d, i) => seg(s, pl, [xAt(i), lvl], [xAt(i), lvl + d * H * g], d < 0 ? p.plate2 : p.ok, 6, 4));
    const neg = devs.filter(d => d < 0).reduce((a, b) => a + b, 0);
    const rowY = 4.6, sc = 1.2;
    hbar(s, pl, 4.5 + neg * sc * g, 4.5, rowY, 0.5, p.plate2, 0.6, 3);
    hbar(s, pl, 4.5, 4.5 - neg * sc * g, rowY, 0.5, p.ok, 0.6, 3);
    dot(s, pl, [4.5, rowY], p.point, 7, 4);
    lab(s, pl, `${n1(neg)} + ${n1(-neg)} = 0`, [4.5, rowY], p.guide, 0, -20, 12.5);
    s.reserve([P(pl, [-1, -3.4]), P(pl, [10.2, 5.2])]);
    return P(pl, [4.5, rowY], 6);
  }
  if (!alt) {
    // O quadrado de cada desvio nasce colado à sua haste: é o mesmo desvio, agora com área.
    let total = 0;
    devs.forEach((d, i) => {
      const g = smooth(k * 7 - i);
      const side = Math.abs(d) * 0.55;
      const tip = lvl + d * H;
      seg(s, pl, [xAt(i), lvl], [xAt(i), tip], d < 0 ? p.plate2 : p.ok, 6, 3);
      if (g <= 0.01) return;
      const y0 = d < 0 ? tip : tip - side;
      plate(s, pl, rect(xAt(i) - side / 2, y0, xAt(i) + side / 2, y0 + side), d < 0 ? p.plate2 : p.ok, 4 + 18 * (1 - g), 0.65 * g, 8);
      if (g > 0.95) total += d * d;
    });
    if (total > 0) lab(s, pl, `soma ${n2(total)}`, [9.6, 4.4], p.guide, 0, 0, 12.5);
    if (k > 0.97) lab(s, pl, `÷ 6 ≈ ${n2(variance(DADOS))}`, [9.6, 4.4], p.ok, 0, 22, 13);
    s.reserve([P(pl, [-1, -3.4]), P(pl, [10.2, 5.2])]);
    return P(pl, [9.6, 4.4], 6);
  }
  let pos = 4.5;
  devs.forEach((d, i) => {
    const g = smooth(k * 7 - i);
    if (g <= 0.01) return;
    const end = pos + d * 1.1 * g;
    seg(s, pl, [pos, 4.9 - i * 0.18], [end, 4.9 - i * 0.18], d < 0 ? p.plate2 : p.ok, 6, 3.2);
    pos = end;
  });
  dot(s, pl, [pos, 3.9], p.alert, 7, 4.2);
  if (k > 0.97) lab(s, pl, 'soma direta = 0', [pos, 3.9], p.alert, 90, 0, 13);
  s.reserve([P(pl, [-1, -3.4]), P(pl, [10.2, 5.2])]);
  return P(pl, [pos, 3.9], 6);
}

// ───────────────────────── Médias ─────────────────────────

function paintEsMedias(s: Scene): Vec3 {
  const { p, t, u, phase, alt, still } = s;
  const k = still ? 1 : smooth(u * 1.25);
  if (phase === 0) {
    const pl = sheet(s, [-1, 9.4], [-3.2, 3.4]);
    const X = (v: number) => (v - 5) * 2;
    const target = weightedMean([8, 6], [2, 3]);
    const fx = X(7) + (X(target) - X(7)) * k;
    const torque = 2 * (X(8) - fx) + 3 * (X(6) - fx);
    const tilt = Math.max(-0.35, Math.min(0.35, -torque * 0.06));
    const yAt = (x: number) => -0.6 + (x - fx) * Math.tan(tilt);
    seg(s, pl, [0, yAt(0)], [8, yAt(8)], p.guide, 4, 3.4);
    plate(s, pl, [[fx, -0.6], [fx - 0.55, -2.2], [fx + 0.55, -2.2]], p.accent, 2, 0.7, 10);
    [[8, 2], [6, 3]].forEach(([v, w]) => {
      for (let i = 0; i < w; i++) token(s, pl, [X(v), yAt(X(v)) + 0.45 + i * 0.85], v === 8 ? p.plate : p.plate2, '', 0.8, 0.72);
      lab(s, pl, `nota ${v}`, [X(v), yAt(X(v)) + 0.45 + (w - 0.5) * 0.85], p.guide, 0, -22, 11.5);
    });
    for (let v = 5; v <= 9; v++) lab(s, pl, String(v), [X(v), -2.6], p.guide, 0, 0, 10.5);
    lab(s, pl, `apoio ${n1(fx / 2 + 5)}`, [fx, -2.2], Math.abs(fx - X(target)) < 0.02 ? p.ok : p.point, 0, 20, 12.5);
    s.reserve([P(pl, [-0.8, -3]), P(pl, [9.2, 3])]);
    return P(pl, [fx, -0.6], 6);
  }
  if (phase === 1) {
    const pl = sheet(s, [-1, 10.4], [-3, 3.2]);
    const X = (v: number) => v * 0.5;
    box(s, pl, 0, -0.4, 9, 0.4);
    plate(s, pl, rect(X(6), -0.4, X(8), 0.4), p.ok, 2, 0.55, 6);
    [0, 6, 8, 17].forEach(v => lab(s, pl, String(v), [X(v), -0.4], p.guide, 0, 20, 11));
    const v = 6.8 + (17 - 6.8) * k;
    const bad = v > 8;
    dot(s, pl, [X(v), 0.9], bad ? p.alert : p.ok, 6, 6);
    seg(s, pl, [X(v), 0.4], [X(v), 0.9], bad ? p.alert : p.ok, 5, 2.4);
    lab(s, pl, bad ? `34/2 = ${n1(v)}` : `34/5 = ${n1(v)}`, [X(v), 0.9], bad ? p.alert : p.ok, 0, -22, 12.5);
    lab(s, pl, 'entre 6 e 8', [X(7), -0.4], p.ok, 0, 42, 11.5);
    s.reserve([P(pl, [-0.8, -2.6]), P(pl, [10.2, 2.6])]);
    return P(pl, [X(v), 0.9], 6);
  }
  if (phase === 2 || phase === 4) {
    const pl = sheet(s, [-1.2, 10.8], [-3.4, 3.4]);
    const seg1 = 4, cyc = still ? 5 : (t * 1.2) % 6;
    const T = Math.min(5, cyc);
    const pos = T < 3 ? (T / 3) * seg1 : seg1 + ((T - 3) / 2) * seg1;
    hbar(s, pl, 0, seg1, 2.2, 0.5, p.plate2, 0.5, 2);
    hbar(s, pl, seg1, 2 * seg1, 2.2, 0.5, p.plate, 0.5, 2);
    token(s, pl, [pos, 2.2], p.accent, '', 0.6, 0.85);
    lab(s, pl, '180 km a 60', [seg1 / 2, 2.2], p.plate2, 0, -22, 11.5);
    lab(s, pl, '180 km a 90', [seg1 * 1.5, 2.2], p.plate, 0, -22, 11.5);
    const sc = 1.6;
    hbar(s, pl, 0, Math.min(T, 3) * sc, 0.4, 0.5, p.plate2, 0.65, 3);
    if (T > 3) hbar(s, pl, 3 * sc, T * sc, 0.4, 0.5, p.plate, 0.65, 3);
    lab(s, pl, 'tempo', [-0.2, 0.4], p.guide, -24, 0, 11);
    if (T >= 3) lab(s, pl, '3 h', [1.5 * sc, 0.4], p.guide, 0, 0, 11.5);
    if (T >= 5) lab(s, pl, '2 h', [4 * sc, 0.4], p.guide, 0, 0, 11.5);
    if (phase === 2) {
      s.reserve([P(pl, [-1, -1]), P(pl, [10.6, 3.2])]);
      return P(pl, [pos, 2.2], 6);
    }
    const v = alt ? mean([60, 90]) : harmonicSpeed([60, 90]);
    const c: P2 = [5, -2.6], R = 2.4;
    arc(s, pl, c, R, 180, 0, p.boardEdge, 3, 0.12);
    const ang = (vel: number) => 180 - ((vel - 50) / 50) * 180;
    const g = smooth(k * 1.3);
    const shown = 50 + (v - 50) * g;
    seg(s, pl, c, onR(R * 0.9, ang(shown), c), alt ? p.alert : p.ok, 6, 3.2);
    [50, 60, 72, 75, 90, 100].forEach(m => dot(s, pl, onR(R, ang(m), c), m === 72 ? p.ok : m === 75 ? p.alert : p.guide, 5, 2.6));
    lab(s, pl, `${Math.round(shown)} km/h`, c, alt ? p.alert : p.ok, 0, 20, 13.5);
    lab(s, pl, alt ? '(60 + 90)/2' : '360 km / 5 h', [9.4, -2.4], alt ? p.alert : p.ok, 0, 0, 12);
    s.reserve([P(pl, [-1, -3.3]), P(pl, [10.6, 3.2])]);
    return P(pl, onR(R * 0.9, ang(shown), c), 6);
  }
  const pl = sheet(s, [-1.4, 10.8], [-3.6, 4]);
  const hs = 0.17, base = -3;
  const first = EXTREMO.slice(0, 6);
  const last = 3 + (36 - 3) * k;
  const vals = [...first, last];
  vals.forEach((v, i) => column(s, pl, i * 1.3, base, v * hs, i === 6 ? p.alert : p.plate, 0.85, 0.6));
  const mNow = mean(vals);
  dash(s, pl, [-0.8, base + mNow * hs], [8.6, base + mNow * hs], p.curve, 6);
  dash(s, pl, [-0.8, base + 3 * hs], [8.6, base + 3 * hs], p.ok, 6);
  lab(s, pl, `média ${n1(mNow)}`, [9.6, base + mNow * hs], p.curve, 0, 0, 12.5);
  lab(s, pl, 'mediana e moda 3', [9.6, base + 3 * hs], p.ok, 0, 14, 11.5);
  lab(s, pl, String(Math.round(last)), [6 * 1.3, base + last * hs], p.alert, 0, -14, 12);
  s.reserve([P(pl, [-1.2, -3.4]), P(pl, [10.6, 3.6])]);
  return P(pl, [6 * 1.3, base + last * hs], 6);
}

const PAINTERS: Record<MathProbKey, (s: Scene) => Vec3> = {
  pbIntro: paintPbIntro,
  pbEventos: paintPbEventos,
  pbOperacoes: paintPbOperacoes,
  esDescritiva: paintEsDescritiva,
  esMedias: paintEsMedias,
};

export function makeMathProbPainter() {
  const particles = makeParticles(18);

  return (
    frame: ImmersiveFrame,
    kind: MathProbKey,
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
