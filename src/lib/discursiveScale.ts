// Quanto vale cada discursiva, por banca — só onde a regra foi conferida no
// documento oficial: Famerp 0 a 4 (edital), Fuvest 0 a 5 (Guia de Provas
// 2027), Unicamp 0 a 4 (Manual do Ingresso 2027),
// UFJF/PISM 0 a 5 (Edital 10/2026). Nas outras devolve null, e a nota sai em percentual, para não
// inventar uma escala que a banca não publicou.
//
// Antes a correção guiada escrevia "de 4" para toda questão, porque só a
// Famerp tinha critérios; com as discursivas da Fuvest, uma resposta completa
// apareceria como "4 de 4" numa prova em que a questão vale 5.

export function discursiveMaxScore(board: string | undefined): number | null {
  const b = (board ?? '').trim().toLowerCase();
  if (b.includes('famerp')) return 4;
  if (b.includes('fuvest')) return 5;
  if (b.includes('unicamp')) return 4;
  if (b.includes('ufjf')) return 5;
  return null;
}

/** Escala interna da correção guiada: a da banca ou, sem ela, 0 a 100. */
export const gradingScale = (max: number | null): number => max ?? 100;

/** "3,5 de 4" onde a banca publica a escala; "88%" onde não publica. A tela
 * completava com 4 e atribuiria à Unifesp uma nota que ela não divulga. */
export function formatEstimate(score: number, max: number | null): string {
  return max === null ? `${Math.round(score)}%` : `${score.toLocaleString('pt-BR')} de ${max}`;
}
