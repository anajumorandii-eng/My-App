// Capa ilustrada dos Cadernos, pelo mesmo caminho das capas de PDF:
// POST /api/cover-illustrations com o contexto bibliográfico (matéria e
// recorte), e a arte padrão da matéria quando o serviço não atende.
// Pedido da Ana Júlia em 14/12/2026: a capa do caderno feita "igual são
// feitas as capas dos PDFs", e não só uma cor lisa.
import { printCoverArt } from './printCoverArt';
import type { PrintCoverContext } from './printCoverSpec';
import type { Notebook } from './notebooks';

/** O título é o recorte: "Genética — 2ª lei" pede outra cena que "Citologia". */
export function notebookCoverContext(nb: Pick<Notebook, 'id' | 'title' | 'subject'>): PrintCoverContext {
  return { subject: nb.subject, topic: nb.title, purpose: 'Caderno de anotações', edition: nb.id };
}

/** Sem matéria não há como escolher arte; o caderno fica com a cor lisa. */
export function standardNotebookCover(nb: Pick<Notebook, 'id' | 'title' | 'subject'>): string | null {
  if (!nb.subject.trim()) return null;
  return printCoverArt(notebookCoverContext(nb)).src;
}

export const COVER_PNG = /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/;
