// Curso-alvo nos prompts. Os textos de instrução citam o público ("vestibular
// de Medicina") e a lista de bancas de referência; aqui fica a versão de cada
// curso, interpolada só nas frases fixas.
//
// Uma primeira versão trocava o texto no prompt já montado, e isso alterava
// também o que a estudante escreveu: uma pergunta sobre "vestibulares de
// Medicina" chegava ao modelo como pergunta sobre Direito, e uma resposta
// enviada para correção era reescrita sem aviso. O conteúdo do payload nunca
// passa por aqui.

import { isCourseId, type CourseId } from '../../src/lib/courses';

export function payloadCourse(payload: Record<string, unknown>): CourseId {
  return isCourseId(payload.course) ? payload.course : 'medicina';
}

export interface CourseText {
  /** "vestibular de Medicina" */
  audience: string;
  /** "vestibulares de Medicina" */
  audiencePlural: string;
  /** Bancas de referência, com o ENEM, separadas por vírgula. */
  boardsWithEnem: string;
  /** Bancas de referência, sem o ENEM. */
  boards: string;
  /** Bancas de referência em lista com "ou". */
  boardsOr: string;
  /** Bancas com o nome da organizadora, em lista com "e". */
  boardsDetailed: string;
}

// Famerp e Unifesp saem para Direito porque não oferecem o curso pela prova
// citada; a Unicamp não tem o curso. A UFMS entra porque oferece os dois.
const COURSE_TEXT: Record<CourseId, CourseText> = {
  medicina: {
    audience: 'vestibular de Medicina',
    audiencePlural: 'vestibulares de Medicina',
    boardsWithEnem: 'Fuvest, Unicamp, Unesp, Famerp, Unifesp, ENEM',
    boards: 'Fuvest, Unicamp, Unesp, Famerp, Unifesp',
    boardsOr: 'Fuvest, Unicamp, Unesp, Famerp ou Unifesp',
    boardsDetailed: 'Fuvest, Unicamp/Comvest, Unesp/Vunesp, Famerp, Unifesp e ENEM',
  },
  direito: {
    audience: 'vestibular de Direito',
    audiencePlural: 'vestibulares de Direito',
    boardsWithEnem: 'Fuvest, Unesp, UFMS, ENEM',
    boards: 'Fuvest, Unesp, UFMS',
    boardsOr: 'Fuvest, Unesp ou UFMS',
    boardsDetailed: 'Fuvest, Unesp/Vunesp, UFMS e ENEM',
  },
};

export function courseText(payload: Record<string, unknown>): CourseText {
  return COURSE_TEXT[payloadCourse(payload)];
}
