import ComparisonImmersion from './ComparisonImmersion';
import { CELL_SCENES, type CellSceneId } from './cellChapters';
import { paintCellScene } from './cellDrawing';

export default function CellImmersion({ id }: { id: CellSceneId }) {
  return <ComparisonImmersion
    chapter={CELL_SCENES[id]}
    draw={(frame, model, shell, hotspot) => paintCellScene(frame, id, model, shell, hotspot)}
    indicator="Biologia"
    materia="biologia"
    object="modelo"
    footNote="Representação esquemática"
  />;
}
