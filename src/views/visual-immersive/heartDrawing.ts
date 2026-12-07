import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import { drawCutaway, type HeartView, type Landmark } from './heartCutaway';
import type { CycleSample } from './cardiacCycle';
import { paintAtlasCutaway } from './heartAtlasCutaway';
import { heartReliefPoint, paintHeartRelief, type HeartRelief } from './heartReliefRenderer';
import type { ReliefPose } from './heartRelief';

export type HeartReliefs = { atlas: HeartRelief | null; circulation: HeartRelief | null };

/**
 * Giro do coração em relevo: o arraste mais a deriva lenta da PCR. O arraste é
 * medido a partir do giro inicial da câmera (0,14) e contido em ±0,3 rad; com
 * a deriva o giro chega perto de 0,5 rad, o limite em que o relevo ainda tem
 * pintura de frente (`heartRelief.ts`). A inclinação segue o mesmo desenho,
 * mais contida, porque em cima e embaixo do desenho também não há nada. Na
 * vista aproximada o coração se endireita: a câmara ou a valva que se foi ver
 * fica de frente.
 */
function reliefPose(frame: ImmersiveFrame, focus: number): ReliefPose {
  const drag = Math.max(-.3, Math.min(.3, frame.rotation - .14));
  const lift = Math.max(-.16, Math.min(.16, frame.tilt - .06));
  const settle = 1 - .7 * focus;
  return {
    yaw: (drag + .2 * Math.sin(frame.elapsed * .42)) * settle,
    pitch: (lift + .07 * Math.sin(frame.elapsed * .31 + 1.3)) * settle,
  };
}

export function paintHeart(
  frame: ImmersiveFrame,
  view: HeartView,
  shell: HTMLDivElement | null,
  hotspot: HTMLButtonElement | null,
  reliefs: HeartReliefs,
  cutaway: HTMLImageElement | null,
  atlas: HTMLImageElement | null,
  selected: Landmark | undefined,
  beat: CycleSample,
) {
  paintBackdrop(frame, PLATE_PARTICLES);
  if (!shell) return;

  const { ctx, width, zoom, pal } = frame;
  if (atlas?.complete && atlas.naturalWidth && (view === 'chambers' || view === 'valves')) {
    const focus = Math.min(1, Math.max(0, (zoom - 1) * 4));
    const diagram = measureProjectedDiagram(shell, width, 302 + focus * 148, 450 + focus * 178);
    const result = paintAtlasCutaway(ctx, atlas, diagram, focus, selected, beat, frame.still, reliefs.atlas, reliefPose(frame, focus));
    connectProjectedLabel(ctx, pal, shell, hotspot, diagram, result.label, 12, frame);
    return result.mitral;
  }
  if (!cutaway?.complete || !cutaway.naturalWidth) return;
  const diagram = measureProjectedDiagram(shell, width, 302, 450);
  const size = Math.min(diagram.width / .79, diagram.height) * (.98 + (zoom - 1) * .44);
  const x = diagram.x + (diagram.width - size) / 2;
  const y = diagram.y + (diagram.height - size) / 2;
  const box = { x, y, width: size, height: size };
  const pose = reliefPose(frame, 0);
  let flat = { x, y };
  paintHeartRelief(ctx, box, reliefs.circulation, pose, beat, surface => {
    flat = drawCutaway(surface, cutaway, x, y, size, view, selected, beat);
  });
  const anchor = heartReliefPoint(box, reliefs.circulation, pose, beat, [(flat.x - x) / size, (flat.y - y) / size]);
  connectProjectedLabel(ctx, pal, shell, hotspot, diagram, anchor, 12, frame);
}
