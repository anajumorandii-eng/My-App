import { connectProjectedLabel, measureProjectedDiagram } from './immersiveLayout';
import { PLATE_PARTICLES, paintBackdrop, type ImmersiveFrame } from './immersiveStage';
import type { HeartView, Landmark } from './heartCutaway';
import type { CycleSample } from './cardiacCycle';
import { paintAtlasCutaway } from './heartAtlasCutaway';
import type { AtlasRelief } from './atlasReliefRenderer';
import type { ReliefPose } from './atlasRelief';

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

/**
 * Um coração só em todas as etapas: a ilustração em corte, em relevo. Antes
 * Pulmões, Tecidos e Capilares abriam outra pintura, de cores saturadas, e a
 * Ana Júlia pediu o mesmo coração de Câmaras em tudo. O que muda por etapa é o
 * ponto indicado e qual lado do fluxo fica em primeiro plano.
 */
export function paintHeart(
  frame: ImmersiveFrame,
  view: HeartView,
  shell: HTMLDivElement | null,
  hotspot: HTMLButtonElement | null,
  relief: AtlasRelief | null | undefined,
  atlas: HTMLImageElement | null,
  selected: Landmark | undefined,
  beat: CycleSample,
) {
  paintBackdrop(frame, PLATE_PARTICLES);
  if (!shell || !atlas?.complete || !atlas.naturalWidth) return;

  const { ctx, width, zoom, pal } = frame;
  const focus = Math.min(1, Math.max(0, (zoom - 1) * 4));
  const diagram = measureProjectedDiagram(shell, width, 302 + focus * 148, 450 + focus * 178);
  const result = paintAtlasCutaway(ctx, atlas, diagram, focus, selected, beat, frame.still, relief, reliefPose(frame, focus), view);
  connectProjectedLabel(ctx, pal, shell, hotspot, diagram, result.label, 12, frame);
  return result.mitral;
}
