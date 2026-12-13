import { useEffect, useState } from 'react';
import { StudyMethod } from '../types';
import { mockStudyMethods } from '../data/mockData';
import { getStudyMethods } from '../lib/contentCatalog';
import { useAuth } from '../context/AuthContext';

// Ver useQuestions.ts para o raciocínio do padrão de fallback.
export function useStudyMethods(): { studyMethods: StudyMethod[]; syncError: string | null } {
  const [studyMethods, setStudyMethods] = useState<StudyMethod[]>(mockStudyMethods);
  const [syncError, setSyncError] = useState<string | null>(null);
  const { user } = useAuth();
  const uid = user?.uid ?? null;

  useEffect(() => {
    // A coleção compartilhada só é legível com login (firestore.rules). Sem
    // conta, a leitura falhava com "Missing or insufficient permissions" e a
    // tela avisava de erro de sincronização a quem nunca entrou: o conjunto
    // local é o conteúdo esperado, não uma falha.
    if (!uid) return;
    let cancelled = false;
    getStudyMethods()
      .then((data) => {
        if (cancelled) return;
        if (data.length > 0) setStudyMethods(data);
      })
      .catch((error) => {
        console.error('Failed to load study methods from Firestore:', error);
        if (!cancelled) setSyncError('Não foi possível carregar os métodos atualizados. Mostrando o conjunto local.');
      });
    return () => {
      cancelled = true;
    };
  }, [uid]);

  return { studyMethods, syncError };
}
