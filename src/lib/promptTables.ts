export interface PromptTable {
  /** Nulo no quadro só de números, que não tem cabeçalho. */
  header: string[] | null;
  /** Linha de uma célula só é subtítulo e ocupa a largura inteira. */
  rows: string[][];
}
/** Um parágrafo do enunciado, em trechos de texto e tabelas, na ordem. */
export type PromptSegment = { text: string } | PromptTable;

const SEPARATOR = /^\s*\|[\s|:-]*-[\s|:-]*\|\s*$/;

// Só a linha cercada por barras (`| a | b |`) é tabela. Barra solta também é
// módulo (`|x + 1| = 4`) e determinante, e `|x|` sozinho tem uma célula só.
// O colchete é o da descrição de figura que termina na tabela (Fuvest 2024).
function cells(line = ''): string[] | null {
  const row = line.trim().match(/^\|(\s.*\s)\|\]?$/)?.[1];
  const parts = row?.split('|').map((cell) => cell.trim()) ?? [];
  return parts.length >= 2 ? parts : null;
}

/**
 * As provas transcritas guardam tabela como linhas `| a | b |`, e a tela
 * mostrava as barras. Linhas seguidas com o mesmo número de células viram
 * tabela; qualquer outra coisa continua texto, sem mudar um caractere.
 */
export function promptSegments(paragraph: string): PromptSegment[] {
  const segments: PromptSegment[] = [];
  const lines = paragraph.split(/\r?\n/);
  let text: string[] = [];
  const flush = () => { if (text.length) segments.push({ text: text.join('\n') }); text = []; };
  for (let i = 0; i < lines.length;) {
    const width = cells(lines[i])?.length;
    const rows: string[][] = [];
    let end = i;
    for (; width && end < lines.length; end += 1) {
      if (SEPARATOR.test(lines[end])) continue;
      const row = cells(lines[end]);
      if (row?.length === width) rows.push(row);
      // Título de grupo no meio da tabela, como o da legislação do mel.
      else if (!row && cells(lines[end + 1])?.length === width) rows.push([lines[end].trim()]);
      else break;
    }
    if (rows.length < 2) { text.push(lines[i]); i += 1; continue; }
    // Sem o fecho, que ficou na última linha da tabela, a abertura sobraria.
    if (lines[end - 1].trim().endsWith('|]')) text = text.map((line) => line.replace(/^\[/, ''));
    flush();
    const hasHeader = rows[0].some((cell) => /\p{L}/u.test(cell));
    segments.push(hasHeader ? { header: rows[0], rows: rows.slice(1) } : { header: null, rows });
    i = end;
  }
  flush();
  return segments;
}
