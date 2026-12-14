import ComparisonImmersion from './ComparisonImmersion';
import { CELL_SCENES, type CellSceneId } from './cellChapters';
import { paintCellScene } from './cellDrawing';
import type { SistemaAnatomico } from './immersivePalette';

const CELL_SYSTEM: Record<CellSceneId, SistemaAnatomico> = {
  'summary-biologia-origem-da-vida-e-as-primeiras-celulas': 'citologia',
  'summary-biologia-composicao-quimica-celular-compostos-inorganicos': 'bioquimica',
  'summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios': 'bioquimica',
  'summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural': 'bioquimica',
  'summary-biologia-citoplasma-estrutura-e-componentes-i': 'citologia',
  'summary-biologia-citoplasma-estrutura-e-componentes-ii': 'citologia',
  'summary-biologia-nucleo-celular': 'genetica',
  'summary-biologia-proteinas-enzimas': 'bioquimica',
  'summary-biologia-bioenergetica-fermentacao-e-respiracao': 'bioenergetica',
  'summary-biologia-bioenergetica-fotossintese-e-quimiossintese': 'bioenergetica',
};

export default function CellImmersion({ id }: { id: CellSceneId }) {
  return <ComparisonImmersion
    chapter={CELL_SCENES[id]}
    draw={(frame, model, shell, hotspot) => paintCellScene(frame, id, model, shell, hotspot)}
    indicator="Biologia"
    materia="biologia"
    sistema={CELL_SYSTEM[id]}
    object="modelo"
    footNote="Representação esquemática"
  />;
}
