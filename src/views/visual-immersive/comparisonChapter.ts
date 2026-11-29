import type { ImmersivePhase } from './immersiveStage';

export type DiagramPhase<Model> = ImmersivePhase & { model: Model; diagram: string };

export type DiagramComparison<Model> = Pick<
  DiagramPhase<Model>,
  'model' | 'number' | 'unit' | 'text' | 'detail' | 'diagram' | 'label'
> & { option: string };

export interface DiagramChapter<Model> {
  eyebrow: string;
  phases: DiagramPhase<Model>[];
  comparison: DiagramComparison<Model>;
  initialOption: string;
}

type PhaseInput<Model> = Omit<DiagramPhase<Model>, 'kicker' | 'action'>;

export function diagramChapter<Model>(
  eyebrow: string,
  phases: PhaseInput<Model>[],
  initialOption: string,
  comparison: DiagramComparison<Model>,
): DiagramChapter<Model> {
  return {
    eyebrow, initialOption, comparison,
    phases: phases.map((phase, index) => ({
      ...phase,
      kicker: `${String(index + 1).padStart(2, '0')} / ${phase.rail}`,
      action: index === phases.length - 1 ? 'Rever a cena' : index === phases.length - 2 ? 'Comparar os casos' : 'Avançar',
    })),
  };
}
