// Uma entrada por banca da área Provas. Existe porque o app grafa a mesma
// banca de jeitos diferentes em cada fonte: "FAMERP" no banco de questões,
// "Famerp" no calendário, "Unesp / Vunesp" nas discursivas, "UNESP" nos
// perfis. Em vez de adivinhar por comparação de texto, cada banca diz aqui o
// nome que usa em cada lugar; ausência significa que aquela fonte não tem
// nada da banca.

import type { CourseId } from '../lib/courses';

export interface ExamBoardEntry {
  slug: string;
  name: string;
  /** Nome em questions.json (examSource.board). */
  questionBoard?: string;
  /** Nome em vestibularCalendar2026. */
  calendarBoard?: string;
  /** Nome em discursiveQuestions e boardExamStructure. */
  discursiveBoard?: string;
  /** Nome em studyBoardProfiles. */
  profileBoard?: string;
  /** Nome em secondPhaseProtocols. */
  protocolBoard?: string;
  /**
   * Cursos-alvo que a instituição oferece por esta prova. Ausente quando não
   * foi conferido: a banca aparece para qualquer curso em vez de sumir por
   * suposição. Famerp, Ciências Médicas de MG, Santa Casa, Einstein e
   * Sírio-Libanês são faculdades de saúde sem Direito; a Unicamp não tem curso de Direito.
   */
  courses?: CourseId[];
}

export const examBoards: ExamBoardEntry[] = [
  { slug: 'famerp', name: 'Famerp', questionBoard: 'FAMERP', calendarBoard: 'Famerp', discursiveBoard: 'Famerp', profileBoard: 'Famerp', courses: ['medicina'] },
  { slug: 'unifesp', name: 'Unifesp', questionBoard: 'UNIFESP', calendarBoard: 'Unifesp', discursiveBoard: 'Unifesp', profileBoard: 'Unifesp' },
  { slug: 'fuvest', name: 'Fuvest', questionBoard: 'FUVEST', calendarBoard: 'Fuvest', discursiveBoard: 'Fuvest', profileBoard: 'Fuvest', protocolBoard: 'Fuvest', courses: ['medicina', 'direito'] },
  { slug: 'unicamp', name: 'Unicamp', questionBoard: 'UNICAMP', calendarBoard: 'Unicamp', discursiveBoard: 'Unicamp / Comvest', profileBoard: 'Unicamp', protocolBoard: 'Unicamp / Comvest', courses: ['medicina'] },
  { slug: 'unesp', name: 'Unesp', questionBoard: 'UNESP', calendarBoard: 'UNESP', discursiveBoard: 'Unesp / Vunesp', profileBoard: 'UNESP', protocolBoard: 'Unesp / Vunesp', courses: ['medicina', 'direito'] },
  { slug: 'enem', name: 'ENEM', questionBoard: 'ENEM', calendarBoard: 'ENEM', profileBoard: 'ENEM', courses: ['medicina', 'direito'] },
  { slug: 'ufms', name: 'UFMS', questionBoard: 'UFMS', calendarBoard: 'UFMS', profileBoard: 'UFMS', courses: ['medicina', 'direito'] },
  { slug: 'ufjf', name: 'UFJF', questionBoard: 'UFJF', discursiveBoard: 'UFJF / PISM', courses: ['medicina', 'direito'] },
  { slug: 'fcm-mg', name: 'Ciências Médicas de MG', questionBoard: 'FCM-MG', courses: ['medicina'] },
  { slug: 'santa-casa', name: 'Santa Casa', calendarBoard: 'Santa Casa', courses: ['medicina'] },
  { slug: 'einstein', name: 'Einstein', calendarBoard: 'Einstein', courses: ['medicina'] },
  { slug: 'sirio-libanes', name: 'Sírio-Libanês', calendarBoard: 'Sírio-Libanês', courses: ['medicina'] },
];

/** Banca sem `courses` conferido continua visível para qualquer curso. */
export function boardOffersCourse(board: ExamBoardEntry, course: CourseId): boolean {
  return !board.courses || board.courses.includes(course);
}

export function examBoardBySlug(slug: string | undefined): ExamBoardEntry | undefined {
  return examBoards.find((b) => b.slug === slug);
}
