import ComparisonImmersion from './ComparisonImmersion';
import { CURRENT_AFFAIRS_SCENES, type CurrentAffairsSceneId } from './currentAffairsChapters';
import { paintCurrentAffairs } from './currentAffairsDrawing';

export default function CurrentAffairsImmersion({ id }: { id: CurrentAffairsSceneId }) {
  return <ComparisonImmersion
    chapter={CURRENT_AFFAIRS_SCENES[id]}
    draw={(frame, model, shell, hotspot) => paintCurrentAffairs(frame, id, model, shell, hotspot)}
    indicator="Atualidades"
    materia="atualidades"
    object="cena"
    footNote="Representação esquemática"
  />;
}
