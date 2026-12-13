// "UNESP em 0 dias" aparecia na tela inicial no dia da prova. Mesmas palavras
// que StudyPlanToday já usava para o cronograma.
export const inDays = (days: number): string =>
  days === 0 ? 'hoje' : days === 1 ? 'amanhã' : `em ${days} dias`;

// O CSS aplicava text-transform: capitalize e a data saía "Sábado, 12 De
// Dezembro". Em português só a primeira letra da frase vai em maiúscula.
export function todayLabel(now: Date = new Date()): string {
  const text = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo',
  }).format(now);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
