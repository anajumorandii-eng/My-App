import type { AnatomyChapter, AnatomyPhase } from './AnatomyImmersion';

type PhaseInput = Omit<AnatomyPhase, 'kicker' | 'action'> & Pick<Partial<AnatomyPhase>, 'action'>;

export function anatomyChapter(title: string, indicator: string, object: string, phases: PhaseInput[], emphasizeCurrentStep = false): AnatomyChapter {
  return {
    title, indicator, object, emphasizeCurrentStep,
    phases: phases.map((phase, index) => ({
      ...phase,
      kicker: phase.rail,
      action: phase.action ?? (index === phases.length - 1 ? 'Rever a cena' : 'Avançar'),
    })),
  };
}
