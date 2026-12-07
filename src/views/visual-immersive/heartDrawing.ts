import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { atlasTurn, paintAtlasTurned } from './atlasArtwork';
import { drawCutaway, type Landmark } from './heartCutaway';
import type { CycleSample } from './cardiacCycle';
import { paintAtlasCutaway } from './heartAtlasCutaway';
import type { HeartView, HeartVolume } from './heartVolume';

/**
 * Giro do corte anatômico: a mesma lâmina em perspectiva das ilustrações do
 * atlas (`AnatomyImmersion`), com a deriva lenta da PCR mais o arraste. O
 * arraste é medido a partir do giro inicial da câmera do coração (0,14) e
 * contido em ±0,3 rad, para o corte continuar de frente. Na vista aproximada a
 * lâmina se endireita: a câmara ou a valva que se foi ver fica de frente.
 * A vista em volume já é 3D e gira pelo próprio modelo.
 */
function cutYaw(frame: ImmersiveFrame, focus: number) {
  const drag = Math.max(-.3, Math.min(.3, frame.rotation - .14));
  return (drag + .2 * Math.sin(frame.elapsed * .42)) * (1 - .7 * focus);
}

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
  paintBackdrop(frame, PLATE_PARTICLES);
  if (!shell) return;

  const { ctx, width, rotation, tilt, zoom, still, elapsed, pal } = frame;
  if (atlas?.complete && atlas.naturalWidth && !volume && (view === 'chambers' || view === 'valves')) {
    const focus = Math.min(1, Math.max(0, (zoom - 1) * 4));
    const diagram = measureProjectedDiagram(shell, width, 302 + focus * 148, 450 + focus * 178);
    const result = paintAtlasCutaway(ctx, atlas, diagram, focus, selected, beat, frame.still, cutYaw(frame, focus));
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
    const box = { x, y, width: size, height: size };
    const yaw = cutYaw(frame, 0);
    let flat = { x, y };
    paintAtlasTurned(ctx, box, yaw, surface => { flat = drawCutaway(surface, cutaway, x, y, size, view, selected, beat); });
    anchor = atlasTurn(yaw, box).point([(flat.x - x) / size, (flat.y - y) / size]);
  } else {
    return;
  }
  connectProjectedLabel(ctx, pal, shell, hotspot, diagram, anchor, 12, frame);
}
