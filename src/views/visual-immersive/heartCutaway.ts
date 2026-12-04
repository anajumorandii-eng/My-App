import type { HeartView } from './heartVolume';

type Point = readonly [number, number];
interface Landmark { label: string; point: Point; detail: string }

export const chambers: readonly Landmark[] = [
  { label: 'Átrio direito', point: [.36, .46], detail: 'Recebe pelas veias cavas o sangue que volta do corpo e o encaminha ao ventrículo direito.' },
  { label: 'Ventrículo direito', point: [.39, .67], detail: 'Envia sangue ao tronco pulmonar. Na vista de frente, aparece do lado esquerdo da imagem.' },
  { label: 'Átrio esquerdo', point: [.70, .44], detail: 'Recebe o sangue oxigenado pelas veias pulmonares e o encaminha ao ventrículo esquerdo.' },
  { label: 'Ventrículo esquerdo', point: [.67, .73], detail: 'Envia sangue à aorta. Observe a parede muscular espessa em volta da cavidade.' },
];

export const valves: readonly Landmark[] = [
  { label: 'Tricúspide', point: [.36, .55], detail: 'Separa o átrio e o ventrículo direitos. Fecha na contração do ventrículo para impedir o retorno ao átrio.' },
  { label: 'Mitral', point: [.67, .54], detail: 'Separa o átrio e o ventrículo esquerdos. As cordas tendíneas ajudam a impedir que seus folhetos se invertam durante a contração.' },
  { label: 'Cordas tendíneas', point: [.67, .62], detail: 'Ligam os folhetos das valvas atrioventriculares aos músculos papilares. Ao tensionar as cordas, os músculos ajudam a manter a vedação.' },
];

const pins: Record<HeartView, Point> = {
  chambers: chambers[0].point,
  lungs: [.69, .268],
  tissues: [.55, .16],
  valves: valves[0].point,
  wideBed: [.785, .805],
  narrowBed: [.785, .805],
};

const pulmonary: readonly Point[] = [[.54, .49], [.59, .37], [.66, .29], [.77, .24], [.82, .22]];
const arterial: readonly Point[] = [[.49, .34], [.49, .25], [.53, .18], [.59, .16], [.645, .175]];
const venous: readonly Point[] = [[.38, .13], [.37, .24], [.37, .32], [.36, .41], [.36, .46]];
const flows = [
  { views: ['lungs', 'valves'], path: pulmonary, color: '#a9e7ff' },
  { views: ['tissues', 'valves'], path: arterial, color: '#ffe0a6' },
  { views: ['tissues'], path: venous, color: '#a9e7ff' },
];

export function drawCutaway(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  size: number,
  view: HeartView,
  selected: Landmark | undefined,
  elapsed: number,
  still: boolean,
) {
  ctx.drawImage(image, x, y, size, size);
  for (const { views, path, color } of flows) {
    if (!views.includes(view)) continue;
    ctx.save();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    for (let bead = 0; bead < 3; bead++) {
      const position = (still ? .18 + bead * .27 : (elapsed * .65 + bead / 3) % 1) * (path.length - 1);
      const segment = Math.floor(position);
      const fraction = position - segment;
      const [ax, ay] = path[segment];
      const [bx, by] = path[segment + 1];
      ctx.beginPath();
      ctx.arc(x + size * (ax + (bx - ax) * fraction), y + size * (ay + (by - ay) * fraction), Math.max(2, size * .008), 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.restore();
  }
  const [anchorX, anchorY] = selected?.point ?? pins[view];
  return { x: x + anchorX * size, y: y + anchorY * size };
}
