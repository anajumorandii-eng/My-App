import { useEffect } from 'react';
import { useUserProfile } from '../hooks/useUserProfile';
import { setAiCourse } from '../lib/aiClient';
import { courseFromText } from '../lib/courses';

// Montado uma vez na raiz: o Tutor, o Caderno e as demais telas que chamam a
// IA não leem o perfil, e sem isto o curso só seguiria nas chamadas feitas
// depois de alguém abrir o Perfil ou a área de Provas.
export function AiCourseSync() {
  const { profile } = useUserProfile();
  const course = courseFromText(profile.targetCourse);
  useEffect(() => setAiCourse(course), [course]);
  return null;
}
