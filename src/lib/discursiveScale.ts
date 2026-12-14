// Quanto vale cada discursiva, por banca — só onde a regra foi conferida no
// documento oficial: Famerp 0 a 4 (edital), Fuvest 0 a 5 (Guia de Provas
// 2027). Nas outras devolve null, e a nota sai em percentual, para não
// inventar uma escala que a banca não publicou.
//
// Antes a correção guiada escrevia "de 4" para toda questão, porque só a
// Famerp tinha critérios; com as discursivas da Fuvest, uma resposta completa
// apareceria como "4 de 4" numa prova em que a questão vale 5.

export function discursiveMaxScore(board: string | undefined): number | null {
  const b = (board ?? '').trim().toLowerCase();
  if (b.includes('famerp')) return 4;
  if (b.includes('fuvest')) return 5;
  return null;
}
