import type { AtlasPoint } from './atlasArtwork';
import type { ReliefLayout } from './atlasRelief';
import type { OverlayBox } from './immersiveLayout';

/**
 * Etiqueta com ponto e linha sobre a ilustração. A cena só tinha um rótulo,
 * fora da imagem e com uma linha comprida até ele: numa célula com oito
 * organelas, a estudante via as peças sem saber o nome de nenhuma.
 */
export interface AtlasMark {
  /** Estrutura apontada, na ilustração. */
  at: AtlasPoint;
  /** Centro da etiqueta, na ilustração (pode cair fora da silhueta). */
  to: AtlasPoint;
  text: string;
}

export interface MarkStage {
  box: OverlayBox;
  /** Área livre do palco: a etiqueta é empurrada para dentro dela. */
  bounds: OverlayBox;
  /** Texto da cena que a etiqueta não pode cobrir (o número grande, ao lado da arte). */
  avoid?: readonly OverlayBox[];
  project: (point: AtlasPoint) => { x: number; y: number };
  dark: boolean;
  mobile: boolean;
  opacity: number;
  /** De 0 a 1: as etiquetas entram uma depois da outra. */
  appear: number;
}

export interface PlacedMark { x: number; y: number; width: number; height: number }

/** Posição da etiqueta, presa à área livre. Só o ponto gira com o relevo; a etiqueta fica parada para ser lida. */
export function placeMark(to: AtlasPoint, width: number, height: number, box: OverlayBox, bounds: OverlayBox): PlacedMark {
  const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(Math.max(low, high), value));
  return {
    x: clamp(box.x + to[0] * box.width - width / 2, bounds.x + 2, bounds.x + bounds.width - width - 2),
    y: clamp(box.y + to[1] * box.height - height / 2, bounds.y + 2, bounds.y + bounds.height - height - 2),
    width, height,
  };
}

/**
 * Afasta etiquetas que se cobrem. No celular o palco encolhe e o texto não:
 * duas posições boas no tablet caíam uma sobre a outra. Cada etiqueta procura
 * a vaga mais próxima, primeiro de lado e depois em outra linha.
 */
export function separateMarks(labels: readonly PlacedMark[], bounds: OverlayBox, gap = 4, avoid: readonly OverlayBox[] = []): PlacedMark[] {
  const placed: PlacedMark[] = [];
  const free = (item: PlacedMark) => [...avoid, ...placed].every(other =>
    item.x + item.width + gap <= other.x || other.x + other.width + gap <= item.x
    || item.y + item.height + gap <= other.y || other.y + other.height + gap <= item.y);
  const inside = (item: PlacedMark) => item.x >= bounds.x && item.y >= bounds.y
    && item.x + item.width <= bounds.x + bounds.width && item.y + item.height <= bounds.y + bounds.height;
  for (const label of labels) {
    const options = [label, ...[...avoid, ...placed].flatMap(other => [
      { ...label, x: other.x + other.width + gap },
      { ...label, x: other.x - label.width - gap },
      { ...label, y: other.y + other.height + gap },
      { ...label, y: other.y - label.height - gap },
    ])].filter(item => free(item) && inside(item))
      .sort((a, b) => Math.hypot(a.x - label.x, a.y - label.y) - Math.hypot(b.x - label.x, b.y - label.y));
    placed.push(options[0] ?? label);
  }
  return placed;
}

/**
 * Leva o ponto da etiqueta junto com a peça que o cobre. Parado na posição
 * original, ele apontava para o papel vazio assim que a larva, a mariposa ou o
 * cromossomo saía do lugar.
 */
export function followPieces(point: AtlasPoint, layout: ReliefLayout | null | undefined): AtlasPoint {
  for (const { box: [x, y, w, h], mask, inverse: [a, b, c, d, e, f] } of [...layout?.pieces ?? []].reverse()) {
    const u = (point[0] - x) / w, v = (point[1] - y) / h;
    if (u < 0 || v < 0 || u >= 1 || v >= 1) continue;
    if (mask.data[Math.floor(v * mask.height) * mask.width + Math.floor(u * mask.width)] < 128) continue;
    const det = a * e - b * d;
    if (Math.abs(det) < 1e-6) return point;
    const px = point[0] - c, py = point[1] - f;
    return [(e * px - b * py) / det, (a * py - d * px) / det];
  }
  return point;
}

/** Onde a linha encosta na etiqueta: o ponto da moldura mais perto da estrutura. */
export function markEdge(label: PlacedMark, target: { x: number; y: number }) {
  return {
    x: Math.max(label.x, Math.min(label.x + label.width, target.x)),
    y: Math.max(label.y, Math.min(label.y + label.height, target.y)),
  };
}

export function paintAtlasMarks(ctx: CanvasRenderingContext2D, marks: readonly AtlasMark[], stage: MarkStage) {
  if (stage.opacity <= .02) return;
  const size = stage.mobile ? 11 : 12.5;
  const line = stage.dark ? '#ffd76a' : '#7a4a08';
  ctx.save();
  ctx.font = `600 ${size}px Inter, system-ui, sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  const labels = separateMarks(marks.map(mark =>
    placeMark(mark.to, ctx.measureText(mark.text).width + 14, size + 10, stage.box, stage.bounds)), stage.bounds, 4, stage.avoid);
  marks.forEach((mark, index) => {
    const alpha = Math.max(0, Math.min(1, stage.appear * (marks.length + 1) - index));
    if (alpha <= 0) return;
    ctx.globalAlpha = stage.opacity * alpha;
    const label = labels[index];
    const target = stage.project(mark.at);
    const edge = markEdge(label, target);
    // Contorno claro (escuro à noite) por baixo: sem ele a linha sumia sobre pintura do mesmo tom.
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(target.x, target.y);
    ctx.lineTo(edge.x, edge.y);
    ctx.strokeStyle = stage.dark ? 'rgba(20, 17, 15, .7)' : 'rgba(255, 250, 240, .8)';
    ctx.lineWidth = 3.8;
    ctx.stroke();
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = stage.dark ? '#14110f' : '#fffaf0';
    ctx.beginPath();
    ctx.arc(target.x, target.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = line;
    ctx.beginPath();
    ctx.arc(target.x, target.y, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = stage.dark ? 'rgba(20, 17, 15, .92)' : 'rgba(255, 250, 240, .95)';
    ctx.beginPath();
    ctx.roundRect(label.x, label.y, label.width, label.height, 6);
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = stage.dark ? '#fff6e2' : '#2a2118';
    ctx.fillText(mark.text, label.x + label.width / 2, label.y + label.height / 2 + .5);
  });
  ctx.restore();
}
