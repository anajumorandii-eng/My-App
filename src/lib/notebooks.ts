// Cadernos à mão livre (aba /cadernos). Módulo puro, sem React nem
// navegador, para rodar em node:test: modelo, geometria do traço, borracha,
// laço e a leitura tolerante do que volta do armazenamento.
//
// O traço é guardado como vetor (x, y, pressão), nunca como imagem: um raster
// não acompanha o tema, não deixa apagar um traço só nem mover a seleção do
// laço, e cresceria a cada página. É a mesma razão pela qual as pranchas do
// Visual são SVG desenhado, e não .webp.
import { isPenStyle, strokeReach, styleFits, type PenStyle } from './notebookPens';

export const PAGE_WIDTH = 820;
export const PAGE_HEIGHT = 1160;

export type PaperKind =
  | 'pautado' | 'pautado-largo' | 'quadriculado' | 'pontilhado' | 'liso'
  | 'cornell' | 'juridico' | 'duas-colunas' | 'tres-colunas' | 'tarefas' | 'semana';
export type InkTool = 'pen' | 'highlighter';

export type PaperGroup = 'Essenciais' | 'Folhas de estudo' | 'Planejamento';

export const PAPERS: { id: PaperKind; label: string; group: PaperGroup }[] = [
  { id: 'liso', label: 'Liso', group: 'Essenciais' },
  { id: 'pontilhado', label: 'Pontilhado', group: 'Essenciais' },
  { id: 'quadriculado', label: 'Quadriculado', group: 'Essenciais' },
  { id: 'pautado', label: 'Pautado estreito', group: 'Essenciais' },
  { id: 'pautado-largo', label: 'Pautado largo', group: 'Essenciais' },
  { id: 'cornell', label: 'Cornell', group: 'Folhas de estudo' },
  { id: 'juridico', label: 'Jurídico', group: 'Folhas de estudo' },
  { id: 'duas-colunas', label: 'Duas colunas', group: 'Folhas de estudo' },
  { id: 'tres-colunas', label: 'Três colunas', group: 'Folhas de estudo' },
  { id: 'tarefas', label: 'Tarefas', group: 'Planejamento' },
  { id: 'semana', label: 'Semana', group: 'Planejamento' },
];

/** Cor da folha. A tinta preta some na folha escura; o editor troca a cor inicial. */
export type PaperTone = 'creme' | 'branco' | 'escuro';
export const TONES: { id: PaperTone; label: string; fill: string; line: string; dot: string; margin: string }[] = [
  { id: 'creme', label: 'Creme', fill: '#fbf8f1', line: '#b9c6d6', dot: '#a7b4c4', margin: '#e3a3a3' },
  { id: 'branco', label: 'Branco', fill: '#ffffff', line: '#c4cfdc', dot: '#aab6c5', margin: '#e8a9a9' },
  { id: 'escuro', label: 'Escuro', fill: '#262729', line: '#4a4e55', dot: '#5c6169', margin: '#8c4a52' },
];
const TONE_IDS = new Set(TONES.map((t) => t.id));

export const COVERS = ['#7a2e3b', '#2f5d50', '#2c4a7a', '#8a5a1c', '#5b3f7a', '#3d3d3d'] as const;

export interface Stroke {
  id: string;
  tool: InkTool;
  color: string;
  width: number;
  /** Ponta usada (tinteiro, lápis, tracejada…). Ausente nos traços antigos. */
  style?: PenStyle;
  /** Triplas x, y, pressão (0–1), achatadas. */
  points: number[];
}

export interface TextBox {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  size: number;
}

/**
 * Imagem colada na folha. O arquivo não fica na página: `asset` aponta para
 * o conteúdo guardado à parte (IndexedDB no aparelho, documento próprio no
 * Firestore). Assim a página continua pequena e um PDF de 40 folhas não
 * estoura o localStorage nem o limite de 1 MiB por documento.
 */
export interface ImageItem {
  id: string;
  asset: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface NotebookPage {
  id: string;
  paper: PaperKind;
  tone: PaperTone;
  /** Folha importada de PDF: a imagem ocupa a página inteira, sob a tinta. */
  background?: string;
  strokes: Stroke[];
  texts: TextBox[];
  images: ImageItem[];
  updatedAt: string;
}

export interface Notebook {
  id: string;
  title: string;
  subject: string;
  cover: string;
  /** Sem capa, a biblioteca mostra a primeira folha. */
  hasCover: boolean;
  /** Ilustração da capa, gerada pelo mesmo serviço das capas de PDF. */
  coverArt?: string;
  /** Flashcards gerados das páginas pelo CRIVO e guardados pela estudante. */
  cards?: NotebookCard[];
  paper: PaperKind;
  tone: PaperTone;
  createdAt: string;
  updatedAt: string;
  pages: NotebookPage[];
}

export interface NotebookCard {
  id: string;
  front: string;
  back: string;
  /** Página de onde o cartão saiu, para voltar a ela. */
  pageId?: string;
  createdAt: string;
}

/** Teto de cartões por caderno: o documento de metadados não pode crescer sem fim. */
export const NOTEBOOK_CARD_LIMIT = 300;
const CARD_ID = /^nbc_[0-9a-z]+$/;

export function parseNotebookCard(raw: unknown): NotebookCard | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isStr(r.id) || !CARD_ID.test(r.id) || !isStr(r.front) || !isStr(r.back) || !r.front.trim() || !r.back.trim()) return null;
  return {
    id: r.id, front: r.front.slice(0, 600), back: r.back.slice(0, 600),
    ...(isStr(r.pageId) ? { pageId: r.pageId } : {}),
    createdAt: isStr(r.createdAt) ? r.createdAt : new Date(0).toISOString(),
  };
}

export function newId(prefix: string, random: () => number = Math.random): string {
  return `${prefix}_${Date.now().toString(36)}${Math.floor(random() * 1e8).toString(36)}`;
}

export function createPage(paper: PaperKind, now = new Date().toISOString(), id = newId('pg'), tone: PaperTone = 'creme'): NotebookPage {
  return { id, paper, tone, strokes: [], texts: [], images: [], updatedAt: now };
}

export function createNotebook(
  input: { title: string; subject?: string; cover?: string; hasCover?: boolean; paper?: PaperKind; tone?: PaperTone },
  now = new Date().toISOString(),
): Notebook {
  const paper = input.paper ?? 'pautado';
  const tone = input.tone ?? 'creme';
  const title = input.title.trim() || 'Caderno sem título';
  return {
    id: newId('nb'), title, subject: input.subject?.trim() ?? '', cover: input.cover ?? COVERS[0], hasCover: input.hasCover ?? true,
    paper, tone, createdAt: now, updatedAt: now, pages: [createPage(paper, now, undefined, tone)],
  };
}

// ---------- Geometria do traço ----------

/** Douglas–Peucker em pontos (x, y, p). Reduz o traço gravado sem mudar o desenho visível. */
export function simplifyPoints(points: number[], tolerance = 0.6): number[] {
  const n = points.length / 3;
  if (n <= 2) return points.slice();
  const keep = new Uint8Array(n);
  keep[0] = 1; keep[n - 1] = 1;
  const stack: [number, number][] = [[0, n - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const ax = points[a * 3], ay = points[a * 3 + 1], bx = points[b * 3], by = points[b * 3 + 1];
    let max = -1, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = segmentDistance(points[i * 3], points[i * 3 + 1], ax, ay, bx, by);
      // A pressão também conta: um trecho reto em que a força muda precisa
      // dos pontos do meio, senão a espessura variável vira uma rampa só.
      const dp = Math.abs(points[i * 3 + 2] - (points[a * 3 + 2] + points[b * 3 + 2]) / 2) * 4;
      const score = Math.max(d, dp);
      if (score > max) { max = score; idx = i; }
    }
    if (max > tolerance && idx > 0) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  const out: number[] = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(round(points[i * 3]), round(points[i * 3 + 1]), round(points[i * 3 + 2], 100));
  return out;
}

function round(v: number, f = 10) { return Math.round(v * f) / f; }

export function segmentDistance(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax, dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/**
 * Contorno preenchível do traço de caneta, com largura que segue a pressão.
 * Sem pressão (mouse e dedo informam 0,5 fixo), a largura fica constante.
 */
export function strokeOutline(stroke: Pick<Stroke, 'points' | 'width' | 'tool'>): string {
  const p = stroke.points, n = p.length / 3;
  if (n === 0) return '';
  const half = (i: number) => stroke.tool === 'highlighter' ? stroke.width / 2 : (stroke.width / 2) * (0.45 + 1.1 * clamp01(p[i * 3 + 2]));
  if (n === 1) {
    const r = half(0);
    const x = p[0], y = p[1];
    return `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
  }
  const left: string[] = [], right: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    let dx = p[b * 3] - p[a * 3], dy = p[b * 3 + 1] - p[a * 3 + 1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const r = half(i);
    left.push(`${f(p[i * 3] - dy * r)} ${f(p[i * 3 + 1] + dx * r)}`);
    right.push(`${f(p[i * 3] + dy * r)} ${f(p[i * 3 + 1] - dx * r)}`);
  }
  const end = half(n - 1), start = half(0);
  return `M${left[0]}L${left.slice(1).join('L')}A${f(end)} ${f(end)} 0 0 0 ${right[n - 1]}L${right.slice(0, -1).reverse().join('L')}A${f(start)} ${f(start)} 0 0 0 ${left[0]}Z`;
}

const f = (v: number) => (Math.round(v * 10) / 10).toString();
const clamp01 = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5);

export function strokeBounds(stroke: Pick<Stroke, 'points' | 'width' | 'tool' | 'style'>) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < stroke.points.length; i += 3) {
    minX = Math.min(minX, stroke.points[i]); maxX = Math.max(maxX, stroke.points[i]);
    minY = Math.min(minY, stroke.points[i + 1]); maxY = Math.max(maxY, stroke.points[i + 1]);
  }
  const pad = strokeReach(stroke);
  return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
}

/** A borracha apaga o traço inteiro que ela tocar, como a borracha de traço do GoodNotes. */
export function strokeHit(stroke: Stroke, x: number, y: number, radius: number): boolean {
  const b = strokeBounds(stroke);
  if (x < b.minX - radius || x > b.maxX + radius || y < b.minY - radius || y > b.maxY + radius) return false;
  const p = stroke.points, reach = radius + strokeReach(stroke) - stroke.width / 2;
  if (p.length === 3) return Math.hypot(p[0] - x, p[1] - y) <= reach;
  for (let i = 0; i + 5 < p.length; i += 3) {
    if (segmentDistance(x, y, p[i], p[i + 1], p[i + 3], p[i + 4]) <= reach) return true;
  }
  return false;
}

export function eraseAt(strokes: Stroke[], x: number, y: number, radius: number): Stroke[] {
  const kept = strokes.filter((s) => !strokeHit(s, x, y, radius));
  return kept.length === strokes.length ? strokes : kept;
}

export function pointInPolygon(x: number, y: number, polygon: number[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 2; i < polygon.length; j = i, i += 2) {
    const xi = polygon[i], yi = polygon[i + 1], xj = polygon[j], yj = polygon[j + 1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * Traços cercados pelo laço. Basta a maioria dos pontos dentro: exigir todos
 * deixava de fora a letra cujo rabicho escapou um pixel do contorno.
 */
export function lassoSelect(strokes: Stroke[], polygon: number[]): string[] {
  if (polygon.length < 6) return [];
  return strokes.filter((s) => {
    const n = s.points.length / 3;
    let inside = 0;
    for (let i = 0; i < s.points.length; i += 3) if (pointInPolygon(s.points[i], s.points[i + 1], polygon)) inside++;
    return n > 0 && inside / n > 0.5;
  }).map((s) => s.id);
}

export function translateStrokes(strokes: Stroke[], ids: ReadonlySet<string>, dx: number, dy: number): Stroke[] {
  if (!ids.size || (dx === 0 && dy === 0)) return strokes;
  return strokes.map((s) => ids.has(s.id)
    ? { ...s, points: s.points.map((v, i) => (i % 3 === 0 ? round(v + dx) : i % 3 === 1 ? round(v + dy) : v)) }
    : s);
}

export function recolorStrokes(strokes: Stroke[], ids: ReadonlySet<string>, color: string): Stroke[] {
  return strokes.map((s) => (ids.has(s.id) ? { ...s, color } : s));
}

// ---------- Leitura tolerante ----------
// O que volta do localStorage ou do Firestore é dado de fora: um caderno com
// uma página corrompida não pode derrubar a aba inteira. Cada item inválido é
// descartado sozinho, como faz parseStudyPlan.

const isStr = (v: unknown): v is string => typeof v === 'string';
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
/** Limite de uma caixa de texto: imposto no editor, não só na leitura. */
export const TEXT_LIMIT = 5000;

const PAPER_IDS = new Set(PAPERS.map((p) => p.id));
const COLOR = /^#[0-9a-f]{3,8}$/i;

export function parseStroke(raw: unknown): Stroke | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const points = isStr(r.points) ? decodePoints(r.points) : Array.isArray(r.points) ? r.points : null;
  if (!isStr(r.id) || (r.tool !== 'pen' && r.tool !== 'highlighter') || !isStr(r.color) || !COLOR.test(r.color) || !isNum(r.width)
    || !points || points.length < 3 || points.length % 3 !== 0 || !points.every(isNum)) return null;
  const stroke: Stroke = { id: r.id, tool: r.tool, color: r.color, width: Math.max(0.5, Math.min(60, r.width)), points: points as number[] };
  // Estilo desconhecido (de versão futura) ou de outra ferramenta cai no
  // padrão da ferramenta, em vez de descartar o traço inteiro.
  if (isPenStyle(r.style) && styleFits(r.tool, r.style)) stroke.style = r.style;
  return stroke;
}

export function parseTextBox(raw: unknown): TextBox | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isStr(r.id) || !isNum(r.x) || !isNum(r.y) || !isStr(r.text) || !isStr(r.color) || !COLOR.test(r.color) || !isNum(r.size)) return null;
  return { id: r.id, x: r.x, y: r.y, text: r.text.slice(0, TEXT_LIMIT), color: r.color, size: Math.max(10, Math.min(48, r.size)) };
}

const ASSET_ID = /^as_[0-9a-z]+$/;

export function parseImage(raw: unknown): ImageItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isStr(r.id) || !isStr(r.asset) || !ASSET_ID.test(r.asset) || ![r.x, r.y, r.w, r.h].every(isNum) || (r.w as number) <= 0 || (r.h as number) <= 0) return null;
  return { id: r.id, asset: r.asset, x: r.x as number, y: r.y as number, w: r.w as number, h: r.h as number };
}

/** Cabe (w, h) na caixa sem distorcer nem ampliar além do tamanho real. */
export function fitInto(w: number, h: number, maxW: number, maxH: number): { w: number; h: number } {
  const k = Math.min(1, maxW / w, maxH / h);
  return { w: Math.round(w * k), h: Math.round(h * k) };
}

export function imageHit(images: ImageItem[], x: number, y: number): ImageItem | null {
  for (let i = images.length - 1; i >= 0; i--) {
    const m = images[i];
    if (x >= m.x && x <= m.x + m.w && y >= m.y && y <= m.y + m.h) return m;
  }
  return null;
}

/** Assets que um caderno ainda usa: o que sobrar pode ser apagado. */
export function assetsInUse(nb: Notebook): Set<string> {
  const out = new Set<string>();
  for (const p of nb.pages) {
    if (p.background) out.add(p.background);
    for (const m of p.images) out.add(m.asset);
  }
  if (nb.coverArt) out.add(nb.coverArt);
  return out;
}

export function parsePage(raw: unknown): NotebookPage | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isStr(r.id)) return null;
  return {
    id: r.id,
    paper: PAPER_IDS.has(r.paper as PaperKind) ? (r.paper as PaperKind) : 'pautado',
    tone: TONE_IDS.has(r.tone as PaperTone) ? (r.tone as PaperTone) : 'creme',
    strokes: Array.isArray(r.strokes) ? r.strokes.map(parseStroke).filter((s): s is Stroke => s !== null) : [],
    texts: Array.isArray(r.texts) ? r.texts.map(parseTextBox).filter((t): t is TextBox => t !== null) : [],
    images: Array.isArray(r.images) ? r.images.map(parseImage).filter((m): m is ImageItem => m !== null) : [],
    ...(isStr(r.background) && ASSET_ID.test(r.background) ? { background: r.background } : {}),
    updatedAt: isStr(r.updatedAt) ? r.updatedAt : new Date(0).toISOString(),
  };
}

export function parseNotebook(raw: unknown): Notebook | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isStr(r.id) || !isStr(r.title)) return null;
  const pages = Array.isArray(r.pages) ? r.pages.map(parsePage).filter((p): p is NotebookPage => p !== null) : [];
  const paper = PAPER_IDS.has(r.paper as PaperKind) ? (r.paper as PaperKind) : 'pautado';
  const tone = TONE_IDS.has(r.tone as PaperTone) ? (r.tone as PaperTone) : 'creme';
  return {
    id: r.id, title: r.title, subject: isStr(r.subject) ? r.subject : '',
    cover: isStr(r.cover) && COLOR.test(r.cover) ? r.cover : COVERS[0], hasCover: r.hasCover !== false, paper, tone,
    ...(isStr(r.coverArt) && ASSET_ID.test(r.coverArt) ? { coverArt: r.coverArt } : {}),
    ...(Array.isArray(r.cards) ? { cards: r.cards.map(parseNotebookCard).filter((c): c is NotebookCard => c !== null).slice(0, NOTEBOOK_CARD_LIMIT) } : {}),
    createdAt: isStr(r.createdAt) ? r.createdAt : new Date(0).toISOString(),
    updatedAt: isStr(r.updatedAt) ? r.updatedAt : new Date(0).toISOString(),
    // Caderno sem página não abre no editor; recebe uma em branco.
    pages: pages.length ? pages : [createPage(paper, undefined, undefined, tone)],
  };
}

export function parseNotebooks(raw: unknown): Notebook[] {
  return Array.isArray(raw) ? raw.map(parseNotebook).filter((n): n is Notebook => n !== null) : [];
}

// ---------- Formato compacto para o Firestore ----------
// Um documento do Firestore aceita até 1 MiB. Em JSON, cada ponto custa
// ~20 bytes; como texto em base 36 com uma casa decimal, ~9. Por isso cada
// página vai num documento próprio, com os pontos codificados.

export function encodePoints(points: number[]): string {
  const out: string[] = [];
  for (let i = 0; i < points.length; i += 3) {
    out.push(`${Math.round(points[i] * 10).toString(36)},${Math.round(points[i + 1] * 10).toString(36)},${Math.round(clamp01(points[i + 2]) * 100).toString(36)}`);
  }
  return out.join(';');
}

export function decodePoints(text: string): number[] | null {
  if (!text) return null;
  const out: number[] = [];
  for (const chunk of text.split(';')) {
    const parts = chunk.split(',');
    if (parts.length !== 3) return null;
    const [x, y, p] = parts.map((v) => parseInt(v, 36));
    if (![x, y, p].every(Number.isFinite)) return null;
    out.push(x / 10, y / 10, p / 100);
  }
  return out;
}

export function encodePage(page: NotebookPage) {
  return { ...page, strokes: page.strokes.map((s) => ({ ...s, points: encodePoints(s.points) })) };
}

export function pageIsEmpty(page: NotebookPage) {
  return page.strokes.length === 0 && page.images.length === 0 && !page.background && page.texts.every((t) => !t.text.trim());
}

export function notebookStats(nb: Notebook) {
  return { pages: nb.pages.length, written: nb.pages.filter((p) => !pageIsEmpty(p)).length };
}
