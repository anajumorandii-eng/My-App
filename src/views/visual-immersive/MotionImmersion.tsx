import ComparisonImmersion from './ComparisonImmersion';
import { MOTION_SCENES, type MotionSceneId } from './motionChapters';
import { paintMotion } from './motionDrawing';

export default function MotionImmersion({ id }: { id: MotionSceneId }) {
  return <ComparisonImmersion
    chapter={MOTION_SCENES[id]}
    draw={(frame, model, shell, hotspot) => paintMotion(frame, id, model, shell, hotspot)}
    indicator="Física · Cinemática"
    materia="fisica"
    object="modelo"
    footNote="Desenho esquemático · tempo desacelerado"
  />;
}
