// Curso-alvo como conceito do app, não como texto solto do perfil.
//
// Até 30/11/2026 o perfil guardava `targetCourse` em campo livre e nada o lia:
// o app era de Medicina por construção, inclusive nos prompts da IA. Com o
// Direito entrando como segundo curso, cada banca passa a dizer quais cursos
// oferece e cada tela pergunta o curso a este módulo.
//
// O valor salvo continua sendo o rótulo ("Medicina", "Direito") para não
// invalidar perfis já gravados no Firestore com texto livre; a leitura
// tolera variação de caixa, acento e complemento ("Medicina - USP").

export type CourseId = 'medicina' | 'direito';

export interface CourseInfo {
  id: CourseId;
  label: string;
  /** Usado nos prompts: "vestibular de Medicina". */
  examAudience: string;
}

export const COURSES: readonly CourseInfo[] = [
  { id: 'medicina', label: 'Medicina', examAudience: 'vestibular de Medicina' },
  { id: 'direito', label: 'Direito', examAudience: 'vestibular de Direito' },
];

export const DEFAULT_COURSE: CourseId = 'medicina';

function fold(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/**
 * Lê o curso de um texto de perfil. Texto desconhecido cai em Medicina, que
 * era o único curso antes desta mudança: um perfil antigo com "Medicina USP"
 * ou vazio não pode virar Direito por acidente.
 */
export function courseFromText(text: string | null | undefined): CourseId {
  const folded = fold(text ?? '');
  if (/\bdireito\b/.test(folded)) return 'direito';
  return DEFAULT_COURSE;
}

export function courseInfo(id: CourseId): CourseInfo {
  return COURSES.find((c) => c.id === id) ?? COURSES[0];
}

export function isCourseId(value: unknown): value is CourseId {
  return COURSES.some((c) => c.id === value);
}
