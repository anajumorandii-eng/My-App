// Kit de canetas dos Cadernos. Pedido da Ana Júlia em 14/12/2026, com o
// Notas+ de referência: "pouquíssimas canetas". Antes havia uma caneta e um
// marca-texto; agora cada traço guarda o estilo da ponta e é desenhado por
// ele. O estilo é um campo opcional do traço: traço antigo, sem estilo, lê
// como caneta-tinteiro ou marcador, que era exatamente como já aparecia.
//
// Módulo puro, em node:test: a geometria de cada ponta é conferida sem DOM.
import type { InkTool, Stroke } from './notebooks';

export type PenStyle =
  | 'fountain' | 'ballpoint' | 'monoline' | 'pencil' | 'brush' | 'calligraphy'
  | 'crayon' | 'watercolor' | 'dashed' | 'dotted' | 'wavy' | 'double' | 'triple'
  | 'marker' | 'chisel';

export const PEN_STYLES: readonly PenStyle[] = [
  'fountain', 'ballpoint', 'monoline', 'pencil', 'brush', 'calligraphy', 'crayon', 'watercolor',
  'dashed', 'dotted', 'wavy', 'double', 'triple', 'marker', 'chisel',
];
const STYLE_SET = new Set<string>(PEN_STYLES);
const HIGHLIGHT_STYLES = new Set<PenStyle>(['marker', 'chisel']);

export function isPenStyle(v: unknown): v is PenStyle {
  return typeof v === 'string' && STYLE_SET.has(v);
}

/** O estilo vale para a ferramenta? Marcador com ponta de lápis não existe. */
export function styleFits(tool: InkTool, style: PenStyle): boolean {
  return (tool === 'highlighter') === HIGHLIGHT_STYLES.has(style);
}

export function styleOf(stroke: Pick<Stroke, 'tool' | 'style'>): PenStyle {
  if (stroke.style && styleFits(stroke.tool, stroke.style)) return stroke.style;
  return stroke.tool === 'highlighter' ? 'marker' : 'fountain';
}

export interface PenPreset {
  id: string;
  label: string;
  group: 'Canetas' | 'Lápis' | 'Marcadores' | 'Linhas' | 'Arte';
  tool: InkTool;
  style: PenStyle;
  color: string;
  width: number;
}

const P = (id: string, label: string, group: PenPreset['group'], tool: InkTool, style: PenStyle, color: string, width: number): PenPreset =>
  ({ id, label, group, tool, style, color, width });

/** Caixa de canetas. Cor e espessura são o ponto de partida: mudam na barra. */
export const PEN_KIT: readonly PenPreset[] = [
  P('fonte-1', 'Tinteiro preta', 'Canetas', 'pen', 'fountain', '#1f1f1f', 3.6),
  P('fonte-2', 'Tinteiro azul', 'Canetas', 'pen', 'fountain', '#2c4a7a', 3.6),
  P('fonte-3', 'Tinteiro vinho', 'Canetas', 'pen', 'fountain', '#7a2e3b', 3.6),
  P('fonte-4', 'Tinteiro verde', 'Canetas', 'pen', 'fountain', '#2f5d50', 3.6),
  P('esfero-1', 'Esferográfica preta', 'Canetas', 'pen', 'ballpoint', '#1f1f1f', 1.4),
  P('esfero-2', 'Esferográfica azul', 'Canetas', 'pen', 'ballpoint', '#1d4fa8', 1.4),
  P('esfero-3', 'Esferográfica vermelha', 'Canetas', 'pen', 'ballpoint', '#b3261e', 1.4),
  P('mono-1', 'Monolinha preta', 'Canetas', 'pen', 'monoline', '#1f1f1f', 3.6),
  P('mono-2', 'Monolinha roxa', 'Canetas', 'pen', 'monoline', '#5b3f7a', 3.6),
  P('caligrafia', 'Caligrafia', 'Canetas', 'pen', 'calligraphy', '#1f1f1f', 5),
  P('lapis-1', 'Lápis grafite', 'Lápis', 'pen', 'pencil', '#4a4a4a', 2.2),
  P('lapis-2', 'Lápis azul', 'Lápis', 'pen', 'pencil', '#2c4a7a', 2.2),
  P('lapis-3', 'Lápis vermelho', 'Lápis', 'pen', 'pencil', '#b3261e', 2.2),
  P('lapis-4', 'Lápis verde', 'Lápis', 'pen', 'pencil', '#2f7a4f', 2.2),
  P('cera', 'Lápis de cera', 'Lápis', 'pen', 'crayon', '#c0562b', 7),
  P('marca-1', 'Marcador amarelo', 'Marcadores', 'highlighter', 'marker', '#ffe066', 18),
  P('marca-2', 'Marcador verde', 'Marcadores', 'highlighter', 'marker', '#9be7a1', 18),
  P('marca-3', 'Marcador azul', 'Marcadores', 'highlighter', 'marker', '#9ad0ff', 18),
  P('marca-4', 'Marcador rosa', 'Marcadores', 'highlighter', 'marker', '#ffb3c7', 18),
  P('chanfro', 'Marcador chanfrado', 'Marcadores', 'highlighter', 'chisel', '#ffc46b', 18),
  P('tracejada', 'Linha tracejada', 'Linhas', 'pen', 'dashed', '#1f1f1f', 2.4),
  P('pontilhada', 'Linha pontilhada', 'Linhas', 'pen', 'dotted', '#2c4a7a', 3),
  P('ondulada', 'Linha ondulada', 'Linhas', 'pen', 'wavy', '#7a2e3b', 2),
  P('dupla', 'Linha dupla', 'Linhas', 'pen', 'double', '#1f1f1f', 1.6),
  P('tripla', 'Linha tripla', 'Linhas', 'pen', 'triple', '#2f5d50', 1.4),
  P('pincel', 'Pincel', 'Arte', 'pen', 'brush', '#1f1f1f', 6),
  P('aquarela', 'Aquarela', 'Arte', 'pen', 'watercolor', '#3d7ab8', 14),
];

/** A barra começa com estas, as mesmas marcadas por padrão no Notas+. */
export const DEFAULT_KIT_IDS: readonly string[] = ['fonte-1', 'esfero-2', 'lapis-1', 'marca-1', 'marca-3', 'tracejada', 'ondulada', 'pincel'];

const KIT_IDS = new Set(PEN_KIT.map((p) => p.id));
/** Lê a escolha guardada; id desconhecido some, lista vazia volta ao padrão. */
export function parseKit(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [...DEFAULT_KIT_IDS];
  const ids = [...new Set(raw.filter((v): v is string => typeof v === 'string' && KIT_IDS.has(v)))];
  return ids.length ? ids : [...DEFAULT_KIT_IDS];
}

export function presetById(id: string): PenPreset | undefined {
  return PEN_KIT.find((p) => p.id === id);
}

// ---------------------------------------------------------------- geometria

/** Uma peça desenhável: área preenchida ou linha de centro com traço. */
export interface InkPiece {
  d: string;
  mode: 'fill' | 'stroke';
  /** Só em 'stroke': espessura e tracejado da linha. */
  width?: number;
  dash?: string;
  opacity: number;
  /** Textura do papel aplicada pelo filtro SVG do mesmo nome. */
  filter?: 'grain' | 'wax' | 'bleed';
  blend?: 'multiply';
}

const f = (v: number) => (Math.round(v * 10) / 10).toString();
const clamp01 = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5);

type Half = (i: number, dx: number, dy: number) => number;

/** Contorno com meia-largura por ponto: a forma de toda ponta preenchida. */
function outline(p: number[], half: Half): string {
  const n = p.length / 3;
  if (n === 0) return '';
  if (n === 1) {
    const r = half(0, 1, 0), x = p[0], y = p[1];
    return `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
  }
  const left: string[] = [], right: string[] = [], radii: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let dx = p[b * 3] - p[a * 3], dy = p[b * 3 + 1] - p[a * 3 + 1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const r = half(i, dx, dy);
    radii.push(r);
    left.push(`${f(p[i * 3] - dy * r)} ${f(p[i * 3 + 1] + dx * r)}`);
    right.push(`${f(p[i * 3] + dy * r)} ${f(p[i * 3 + 1] - dx * r)}`);
  }
  const end = radii[n - 1], start = radii[0];
  return `M${left[0]}L${left.slice(1).join('L')}A${f(end)} ${f(end)} 0 0 0 ${right[n - 1]}L${right.slice(0, -1).reverse().join('L')}A${f(start)} ${f(start)} 0 0 0 ${left[0]}Z`;
}

/** Linha de centro deslocada na perpendicular: base das linhas duplas e da onda. */
function offsetLine(p: number[], offset: (i: number, along: number) => number): string {
  const n = p.length / 3;
  if (n === 0) return '';
  const out: string[] = [];
  let along = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) along += Math.hypot(p[i * 3] - p[i * 3 - 3], p[i * 3 + 1] - p[i * 3 - 2]);
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let dx = p[b * 3] - p[a * 3], dy = p[b * 3 + 1] - p[a * 3 + 1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const o = offset(i, along);
    out.push(`${f(p[i * 3] - dy * o)} ${f(p[i * 3 + 1] + dx * o)}`);
  }
  // Um ponto só vira um segmento de zero comprimento, que com ponta redonda
  // aparece como pingo em vez de sumir.
  return n === 1 ? `M${out[0]}L${out[0]}` : `M${out[0]}L${out.slice(1).join('L')}`;
}

/**
 * Densifica a linha antes da onda: com pontos simplificados a 30 px de
 * distância, uma onda de 14 px de período virava ziguezague aleatório.
 */
export function resample(p: number[], step: number): number[] {
  const n = p.length / 3;
  if (n < 2) return p.slice();
  const out = [p[0], p[1], p[2]];
  for (let i = 1; i < n; i++) {
    const ax = p[i * 3 - 3], ay = p[i * 3 - 2], az = p[i * 3 - 1];
    const bx = p[i * 3], by = p[i * 3 + 1], bz = p[i * 3 + 2];
    const k = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let j = 1; j <= k; j++) out.push(ax + ((bx - ax) * j) / k, ay + ((by - ay) * j) / k, az + ((bz - az) * j) / k);
  }
  return out;
}

/** Peças que desenham o traço; a tela e a exportação PNG usam as mesmas. */
export function strokePieces(stroke: Pick<Stroke, 'points' | 'width' | 'tool' | 'style'>): InkPiece[] {
  const p = stroke.points, w = stroke.width;
  if (p.length < 3) return [];
  const pressure = (i: number) => clamp01(p[i * 3 + 2]);
  switch (styleOf(stroke)) {
    case 'fountain':
    {
      // Tinteiro: pressão e pontas afinadas. Antes só a pressão
      // mudava a largura, e as canetas do kit pareciam todas a mesma.
      // Reamostrado em passo fixo: ao soltar, o traço é simplificado e perde
      // pontos, e a ponta afinada (contada em pontos) sumia do traço gravado.
      const q = resample(p, 3), t = tapers(q, 0.3);
      return [{ d: outline(q, (i) => (w / 2) * (0.15 + 2.1 * clamp01(q[i * 3 + 2]) ** 1.3) * t[i]), mode: 'fill', opacity: 1 }];
    }
    case 'ballpoint':
      // Esferográfica quase não responde à pressão: a esfera rola igual.
      return [{ d: outline(p, (i) => (w / 2) * (0.85 + 0.3 * pressure(i))), mode: 'fill', opacity: 0.94 }];
    case 'monoline':
      return [{ d: outline(p, () => w / 2), mode: 'fill', opacity: 1 }];
    case 'brush':
      // Pincel vai do fio à mancha: a pressão manda quase toda a largura.
    {
      const q = resample(p, 3), t = tapers(q, 0.1);
      return [{ d: outline(q, (i) => (w / 2) * (0.12 + 1.6 * clamp01(q[i * 3 + 2]) ** 1.4) * t[i]), mode: 'fill', opacity: 0.96 }];
    }
    case 'calligraphy': {
      // Bico chato a 45°: largo quando o gesto cruza o bico, fino ao longo dele.
      const nx = Math.SQRT1_2, ny = -Math.SQRT1_2;
      return [{ d: outline(p, (_, dx, dy) => (w / 2) * (0.18 + 0.82 * Math.abs(dx * ny - dy * nx))), mode: 'fill', opacity: 1 }];
    }
    case 'pencil':
      return [{ d: outline(p, (i) => (w / 2) * (0.6 + 0.7 * pressure(i))), mode: 'fill', opacity: 0.55 + 0.4 * avgPressure(p), filter: 'grain' }];
    case 'crayon':
      return [{ d: outline(p, (i) => (w / 2) * (0.8 + 0.4 * pressure(i))), mode: 'fill', opacity: 0.88, filter: 'wax' }];
    case 'watercolor':
      return [{ d: outline(p, (i) => (w / 2) * (0.6 + 0.8 * pressure(i))), mode: 'fill', opacity: 0.38, filter: 'bleed', blend: 'multiply' }];
    case 'dashed':
      return [{ d: offsetLine(p, () => 0), mode: 'stroke', width: w, dash: `${f(w * 4)} ${f(w * 3)}`, opacity: 1 }];
    case 'dotted':
      // Traço de comprimento 0 com ponta redonda: cada um vira um ponto.
      return [{ d: offsetLine(p, () => 0), mode: 'stroke', width: w, dash: `0 ${f(w * 2.6)}`, opacity: 1 }];
    case 'wavy': {
      const dense = resample(p, 2);
      const amp = Math.max(2.5, w * 1.6), period = Math.max(10, w * 7);
      return [{ d: offsetLine(dense, (_, along) => amp * Math.sin((along / period) * 2 * Math.PI)), mode: 'stroke', width: w, opacity: 1 }];
    }
    case 'double': {
      const gap = Math.max(2.5, w * 1.8);
      return [-1, 1].map((s) => ({ d: offsetLine(p, () => s * gap), mode: 'stroke' as const, width: w, opacity: 1 }));
    }
    case 'triple': {
      const gap = Math.max(3, w * 2.2);
      return [-1, 0, 1].map((s) => ({ d: offsetLine(p, () => s * gap), mode: 'stroke' as const, width: w, opacity: 1 }));
    }
    case 'chisel': {
      const nx = 0, ny = 1;
      return [{ d: outline(p, (_, dx, dy) => (w / 2) * (0.3 + 0.7 * Math.abs(dx * ny - dy * nx))), mode: 'fill', opacity: 0.45, blend: 'multiply' }];
    }
    case 'marker':
    default:
      return [{ d: outline(p, () => w / 2), mode: 'fill', opacity: 0.45, blend: 'multiply' }];
  }
}

/** Pontas afinando no começo e no fim, medidas em distância percorrida (e
 *  não em pontos), para o traço simplificado ao soltar afinar igual. */
function tapers(q: number[], floor: number): number[] {
  const n = q.length / 3, along = [0];
  for (let i = 1; i < n; i++) along.push(along[i - 1] + Math.hypot(q[i * 3] - q[i * 3 - 3], q[i * 3 + 1] - q[i * 3 - 2]));
  const total = along[n - 1], reach = Math.min(18, total / 2);
  if (reach < 1) return along.map(() => 1);
  return along.map((d) => floor + (1 - floor) * Math.min(1, Math.min(d, total - d) / reach));
}

function avgPressure(p: number[]): number {
  let s = 0;
  for (let i = 2; i < p.length; i += 3) s += clamp01(p[i]);
  return s / (p.length / 3);
}

/** Quanto o desenho sai da linha de centro, para seleção e borracha. */
export function strokeReach(stroke: Pick<Stroke, 'width' | 'tool' | 'style'>): number {
  const w = stroke.width;
  switch (styleOf(stroke)) {
    case 'wavy': return Math.max(2.5, w * 1.6) + w;
    case 'double': return Math.max(2.5, w * 1.8) + w;
    case 'triple': return Math.max(3, w * 2.2) + w;
    case 'brush': return w * 1.1;
    default: return w;
  }
}

// ---------------------------------------------------- rejeição da palma

/**
 * Toque de palma: área de contato larga. O iPad informa width/height do
 * toque em pixels CSS. O limite era 40, tirado de medida de mouse e
 * simulação: no iPad o Safari dá ao dedo 40 a 60, e todo dedo virava palma
 * — a folha não rolava e o dedo não riscava. A lateral da mão passa de 70.
 * Navegador que não informa (0 ou 1) não é tratado como palma.
 */
export const PALM_MIN_PX = 70;

export function looksLikePalm(contact: { pointerType: string; width?: number; height?: number }): boolean {
  if (contact.pointerType !== 'touch') return false;
  return Math.max(contact.width ?? 0, contact.height ?? 0) >= PALM_MIN_PX;
}

/**
 * Decide se um toque pode riscar. Com a caneta já vista nesta sessão, o
 * dedo deixa de riscar sozinho, sem precisar ligar "Só caneta": é assim no
 * GoodNotes e no Notas+, e é o que faz a mão apoiada não deixar rabisco.
 */
export function touchMayDraw(state: { penOnly: boolean; penSeen: boolean; penDown: boolean }, contact: { pointerType: string; width?: number; height?: number }): boolean {
  if (contact.pointerType !== 'touch') return true;
  if (state.penOnly || state.penSeen || state.penDown) return false;
  return !looksLikePalm(contact);
}

/** Janela depois de a ponta subir em que a mão ainda está apoiada na folha. */
export const PEN_REST_MS = 600;

/**
 * Decide se um toque que não risca pode rolar a folha. A rolagem nativa
 * (`touch-action: pan`) foi descartada: a palma apoiada rolava a página
 * debaixo da caneta, e o navegador não deixa cancelar uma rolagem já
 * iniciada. Aqui só rola um dedo sozinho, fino, sem caneta na folha nem
 * logo depois dela.
 */
export function touchMayScroll(
  state: { penDown: boolean; msSincePen: number; otherTouches: number },
  contact: { pointerType: string; width?: number; height?: number },
): boolean {
  if (contact.pointerType !== 'touch') return false;
  if (state.penDown || state.msSincePen < PEN_REST_MS || state.otherTouches > 0) return false;
  return !looksLikePalm(contact);
}

/**
 * Pressão da caneta já na escala em que as pontas foram desenhadas. A Apple
 * Pencil escrevendo normalmente fica entre 0,15 e 0,45; as fórmulas das
 * pontas só se separam acima de 0,5, então na letra de todo dia tinteiro,
 * esferográfica e lápis saíam quase da mesma largura. Sem pressão (dedo,
 * mouse) fica no meio da escala.
 */
export function inkPressure(pointerType: string, raw: number): number {
  if (pointerType !== 'pen' || !(raw > 0)) return 0.5;
  return Math.min(1, raw * 1.8);
}
