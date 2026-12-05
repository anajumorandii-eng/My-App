import type { AnatomyChapter, AnatomyPhase } from './AnatomyImmersion';

type PhaseInput = Omit<AnatomyPhase, 'kicker' | 'action'>;

export function anatomyChapter(title: string, indicator: string, object: string, phases: PhaseInput[]): AnatomyChapter {
  return {
    title, indicator, object,
    phases: phases.map((phase, index) => ({
      ...phase,
      kicker: phase.rail,
      action: index === phases.length - 1 ? 'Rever a cena' : 'Avançar',
    })),
  };
}
