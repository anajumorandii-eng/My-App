import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { drawCutaway } from './heartCutaway';
import type { HeartView, HeartVolume } from './heartVolume';

export function paintHeart(
  frame: ImmersiveFrame,
  view: HeartView,
  inspect: boolean,
  shell: HTMLDivElement | null,
  hotspot: HTMLButtonElement | null,
  volume: HeartVolume | null,
  cutaway: HTMLImageElement | null,
  selected: Parameters<typeof drawCutaway>[6],
) {
  paintBackdrop(frame, []);
  if (!shell) return;

  const { ctx, width, rotation, tilt, zoom, still, elapsed, pal } = frame;
  const diagram = measureProjectedDiagram(shell, width, 318, 418);
  const available = Math.min(diagram.width, diagram.height);
  const size = volume ? available : available * (.94 + (zoom - 1) * .48);
  const x = diagram.x + (diagram.width - size) / 2;
  const y = diagram.y + (diagram.height - size) / 2;

  let anchor: { x: number; y: number };
  if (volume) {
    const position = volume.draw({
      size: Math.max(1, Math.round(size * Math.min(1.5, window.devicePixelRatio || 1))),
      yaw: rotation, tilt, zoom: 1 + (zoom - 1) * .65, still, elapsed, view, inspect,
    });
    ctx.drawImage(volume.canvas, x, y, size, size);
    anchor = { x: x + size * position.x, y: y + size * position.y };
  } else if (cutaway?.complete && cutaway.naturalWidth) {
    anchor = drawCutaway(ctx, cutaway, x, y, size, view, selected, elapsed, still);
  } else {
    return;
  }
  connectProjectedLabel(ctx, pal, shell, hotspot, diagram, anchor, 12);
}
