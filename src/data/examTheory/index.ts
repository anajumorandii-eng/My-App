import type { ChapterTheory, DiscursiveTheme, EssayModel } from './types';
import { famerpDiscursiveThemes, famerpTheory } from './famerp';
import { famerpEssayModels } from './famerp/redacao';
import { fuvestDiscursiveThemes } from './fuvest/discursivas';
import { ufmsTheory } from './ufms';
import { unifespDiscursiveThemes, unifespEssayModels, unifespTheory } from './unifesp';
import { ufmsAdditionalTheory } from './ufms/complementar';
import { ufmsEssayModels } from './ufms/redacao';

export type { ChapterTheory, DiscursiveTheme, EssayModel };

export interface BoardTheory {
  /** Teoria dos capítulos que mais caem na objetiva, por `${topicId}::${chapter}`. */
  chapters: Record<string, ChapterTheory>;
  /** Capítulos complementares com questões reais, sem estrelas de incidência. */
  additionalChapters?: Record<string, ChapterTheory>;
  /** Temas que se repetem nas discursivas. */
  discursive: DiscursiveTheme[];
  /** Redações-modelo autorais para os temas reais da banca. */
  essays?: EssayModel[];
}

const theoryByBoard: Record<string, BoardTheory> = {
  famerp: { chapters: famerpTheory, discursive: famerpDiscursiveThemes, essays: famerpEssayModels },
  // Fuvest: só a 2ª fase do caderno de Direito; a objetiva da 1ª fase ainda
  // não tem teoria por capítulo, e a aba mostra só as discursivas.
  fuvest: { chapters: {}, discursive: fuvestDiscursiveThemes },
  unifesp: { chapters: unifespTheory, discursive: unifespDiscursiveThemes, essays: unifespEssayModels },
  ufms: { chapters: ufmsTheory, additionalChapters: ufmsAdditionalTheory, discursive: [], essays: ufmsEssayModels },
};

export const theoryKey = (topicId: string, chapter: string) => `${topicId}::${chapter}`;

export function theoryFor(boardSlug: string): BoardTheory | undefined {
  return theoryByBoard[boardSlug];
}
