interface Point { x: number; y: number }
export interface OverlayBox extends Point { width: number; height: number }

/** Procura o lugar livre mais próximo da âncora, mantendo a etiqueta dentro da cena. */
export function fitImmersiveLabel(preferred: Point, size: { width: number; height: number }, bounds: OverlayBox, obstacles: readonly OverlayBox[]): Point {
  const gap = 8;
  const clampX = (x: number) => Math.max(bounds.x, Math.min(bounds.x + bounds.width - size.width, x));
  const clampY = (y: number) => Math.max(bounds.y, Math.min(bounds.y + bounds.height - size.height, y));
  const xs = [preferred.x, bounds.x, bounds.x + bounds.width - size.width, ...obstacles.flatMap(box => [box.x - size.width - gap, box.x + box.width + gap])].map(clampX);
  const ys = [preferred.y, bounds.y, bounds.y + bounds.height - size.height, ...obstacles.flatMap(box => [box.y - size.height - gap, box.y + box.height + gap])].map(clampY);
  let best = { x: clampX(preferred.x), y: clampY(preferred.y) }, bestOverlap = Infinity, bestDistance = Infinity;
  for (const x of xs) for (const y of ys) {
    const overlap = obstacles.reduce((area, box) => area
      + Math.max(0, Math.min(x + size.width, box.x + box.width + gap) - Math.max(x, box.x - gap))
      * Math.max(0, Math.min(y + size.height, box.y + box.height + gap) - Math.max(y, box.y - gap)), 0);
    const distance = (x - preferred.x) ** 2 + (y - preferred.y) ** 2;
    if (overlap < bestOverlap || (overlap === bestOverlap && distance < bestDistance)) {
      best = { x, y }; bestOverlap = overlap; bestDistance = distance;
    }
  }
  return best;
}

/**
 * Os limites fixos da PCR deixavam a etiqueta sobre a legenda; em Lenz, o
 * mínimo de 122 px ainda a empurrava para os botões no celular de 360 px.
 * Mede o texto e os controles reais, inclusive quando uma previsão os altera.
 */
/** Desconta a reserva anterior para não aumentar a casca indefinidamente. */
export function annotationSpace(copyTop: number, currentSpace: number, labelHeight: number, obstacles: readonly OverlayBox[]): number {
  const drawingBottom = Math.max(0, ...obstacles.map(box => box.y + box.height));
  return Math.ceil(Math.max(0, drawingBottom + labelHeight + 24 - (copyTop - currentSpace)));
}

export function positionImmersiveLabel(shell: HTMLDivElement, label: HTMLButtonElement | null, preferred: Point, canvasObstacles: readonly OverlayBox[] = [], reserveBelow = false): Point {
  if (!label) return preferred;
  let origin = shell.getBoundingClientRect();
  const size = label.getBoundingClientRect(), copy = shell.querySelector('.cr-copy');
  const currentSpace = Number.parseFloat(shell.style.getPropertyValue('--cr-annotation-space')) || 0;
  const space = reserveBelow && copy ? annotationSpace(copy.getBoundingClientRect().top - origin.top, currentSpace, size.height, canvasObstacles) : 0;
  if (space !== currentSpace) {
    shell.style.setProperty('--cr-annotation-space', `${space}px`);
    origin = shell.getBoundingClientRect();
  }
  const obstacles = [...shell.querySelectorAll<HTMLElement>('.cr-intro, .cr-indicator, .cr-view-note, .cr-temp, .cr-tools, .cr-readout, .cr-rail, .cr-foot')]
    .filter(el => el.getClientRects().length && getComputedStyle(el).display !== 'none')
    .map(el => { const r = el.getBoundingClientRect(); return { x: r.x - origin.x, y: r.y - origin.y, width: r.width, height: r.height }; });
  obstacles.push(...canvasObstacles);
  const point = fitImmersiveLabel({ x: preferred.x - 10, y: preferred.y - size.height / 2 }, size,
    { x: 14, y: 14, width: origin.width - 28, height: origin.height - 28 }, obstacles);
  // O CSS da etiqueta usa translate(-10px,-50%); a procura trabalha com a caixa visível.
  const placed = { x: point.x + 10, y: point.y + size.height / 2 };
  label.style.left = `${placed.x}px`; label.style.top = `${placed.y}px`;
  return placed;
}

/** Área do desenho acima da leitura, medida com o título e os controles reais. */
export function measureProjectedDiagram(shell: HTMLDivElement, width: number, mobileHeight: number, desktopHeight: number): OverlayBox {
  const narrow = matchMedia('(max-width: 640px)').matches;
  const origin = shell.getBoundingClientRect();
  const edge = (selector: string, property: 'bottom' | 'right') => {
    const node = shell.querySelector(selector)?.getBoundingClientRect();
    return node ? node[property] - (property === 'right' ? origin.left : origin.top) : 0;
  };
  const left = narrow ? 14 : Math.max(width * .29, edge('.cr-temp', 'right') + 22);
  const right = width - (narrow ? 14 : 26);
  const intro = edge('.cr-intro', 'bottom');
  const top = narrow ? Math.max(intro, edge('.cr-temp', 'bottom'), edge('.cr-tools', 'bottom')) : intro;
  return { x: left, y: Math.ceil(top + 17), width: right - left, height: narrow ? mobileHeight : desktopHeight };
}

export function connectProjectedLabel(
  ctx: CanvasRenderingContext2D,
  ink: { guia: string; ponto: string },
  shell: HTMLDivElement,
  hotspot: HTMLButtonElement | null,
  diagram: OverlayBox,
  anchor: Point,
  labelGap: number,
) {
  const { x, y, width, height } = diagram;
  const position = positionImmersiveLabel(shell, hotspot, { x: x + width / 2 - 70, y: y + height + labelGap }, [
    { x: x - 4, y: y - 7, width: width + 8, height: height + 14 },
  ], true);
  ctx.strokeStyle = ink.guia;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(anchor.x, anchor.y);
  ctx.lineTo(position.x, position.y);
  ctx.stroke();
  ctx.fillStyle = ink.ponto;
  ctx.beginPath();
  ctx.arc(anchor.x, anchor.y, 3, 0, 2 * Math.PI);
  ctx.fill();
}
