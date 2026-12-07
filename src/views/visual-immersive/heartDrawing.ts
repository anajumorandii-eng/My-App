import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { drawCutaway, type Landmark } from './heartCutaway';
import type { CycleSample } from './cardiacCycle';
import { paintAtlasCutaway } from './heartAtlasCutaway';
import type { HeartView, HeartVolume } from './heartVolume';

export function paintHeart(
  frame: ImmersiveFrame,
  view: HeartView,
  inspect: boolean,
  shell: HTMLDivElement | null,
  hotspot: HTMLButtonElement | null,
  volume: HeartVolume | null,
  cutaway: HTMLImageElement | null,
  atlas: HTMLImageElement | null,
  selected: Landmark | undefined,
  beat: CycleSample,
) {
  paintBackdrop(frame, []);
  if (!shell) return;

  const { ctx, width, rotation, tilt, zoom, still, elapsed, pal } = frame;
  if (atlas?.complete && atlas.naturalWidth && !volume && (view === 'chambers' || view === 'valves')) {
    const focus = Math.min(1, Math.max(0, (zoom - 1) * 4));
    const diagram = measureProjectedDiagram(shell, width, 302 + focus * 148, 450 + focus * 178);
    const result = paintAtlasCutaway(ctx, atlas, diagram, focus, selected, beat, frame.still);
    connectProjectedLabel(ctx, pal, shell, hotspot, diagram, result.label, 12, frame);
    return result.mitral;
  }
  const diagram = measureProjectedDiagram(shell, width, 302, 450);
  const size = volume
    ? Math.min(diagram.width, diagram.height)
    : Math.min(diagram.width / .79, diagram.height) * (.98 + (zoom - 1) * .44);
  const x = diagram.x + (diagram.width - size) / 2;
  const y = diagram.y + (diagram.height - size) / 2;

  let anchor: { x: number; y: number };
  if (volume) {
    const position = volume.draw({
      size: Math.max(1, Math.round(size * Math.min(1.5, window.devicePixelRatio || 1))),
      yaw: rotation, tilt, zoom: 1 + (zoom - 1) * .65, still, elapsed, view, inspect,
      contraction: Math.round(beat.ventricular * 40) / 40, moment: beat.moment.id,
    });
    ctx.drawImage(volume.canvas, x, y, size, size);
    anchor = { x: x + size * position.x, y: y + size * position.y };
  } else if (cutaway?.complete && cutaway.naturalWidth) {
    anchor = drawCutaway(ctx, cutaway, x, y, size, view, selected, beat);
  } else {
    return;
  }
  connectProjectedLabel(ctx, pal, shell, hotspot, diagram, anchor, 12, frame);
}
