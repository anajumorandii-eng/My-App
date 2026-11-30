// Curso-alvo nos prompts. Os prompts foram escritos quando o app era só de
// Medicina e citam "vestibular de Medicina" e a lista de bancas de Medicina
// em quinze lugares. Para Direito, a adaptação é feita aqui, uma vez, sobre o
// prompt pronto: espalhar um parâmetro pelos quinze textos deixaria fácil
// esquecer um, e o teste de prompts.test.ts confere que nenhum sobra.

import { isCourseId, type CourseId } from '../../src/lib/courses';

export function payloadCourse(payload: Record<string, unknown>): CourseId {
  return isCourseId(payload.course) ? payload.course : 'medicina';
}

// Famerp e Unifesp saem porque não oferecem Direito pela prova citada; a
// Unicamp não tem o curso. A UFMS entra porque é uma das bancas da estudante
// que oferece os dois cursos.
const DIREITO_REPLACEMENTS: [RegExp, string][] = [
  [/\(Fuvest, Unicamp, Unesp, Famerp, Unifesp, ENEM\)/g, '(Fuvest, Unesp, UFMS, ENEM)'],
  [/\(Fuvest, Unicamp, Unesp, Famerp, Unifesp\)/g, '(Fuvest, Unesp, UFMS)'],
  [/\(Fuvest, Unicamp, Unesp, Famerp ou Unifesp\)/g, '(Fuvest, Unesp ou UFMS)'],
  [/Fuvest, Unicamp\/Comvest, Unesp\/Vunesp, Famerp, Unifesp e ENEM/g, 'Fuvest, Unesp/Vunesp, UFMS e ENEM'],
  [/vestibulares de Medicina/g, 'vestibulares de Direito'],
  [/vestibular de Medicina/g, 'vestibular de Direito'],
];

export function adaptPromptToCourse(prompt: string, course: CourseId): string {
  if (course === 'medicina') return prompt;
  return DIREITO_REPLACEMENTS.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), prompt);
}
