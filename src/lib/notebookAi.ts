// Leitura das respostas da IA do caderno (/api/ai/notebook-assist). Saída de
// modelo é dado suspeito: nada aqui lança, item fora do formato é descartado,
// e o texto é cortado no tamanho que a tela e o armazenamento aguentam.
// Módulo puro, em node:test.

export type NotebookAiMode = 'flashcards' | 'quiz' | 'notes' | 'capture';

export interface NotebookCardDraft { front: string; back: string }
export interface NotebookQuizQuestion { prompt: string; options: string[]; correct: number; explanation: string }
export interface NotebookNotes { title: string; sections: { heading: string; points: string[] }[]; review: string }

export type NotebookAiResult =
  | { kind: 'empty' }
  | { kind: 'flashcards'; cards: NotebookCardDraft[] }
  | { kind: 'quiz'; questions: NotebookQuizQuestion[] }
  | { kind: 'notes'; notes: NotebookNotes }
  | { kind: 'capture'; explanation: string; card: NotebookCardDraft | null }
  | { kind: 'invalid' };

const CARD_TEXT = 600;
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** Tira cercas de código e acha o primeiro objeto JSON do texto. */
export function extractJson(text: string): unknown {
  const cleaned = text.replace(/```(?:json)?/gi, '').trim();
  const start = cleaned.indexOf('{'), end = cleaned.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try { return JSON.parse(cleaned.slice(start, end + 1)); } catch { return null; }
}

function card(raw: unknown): NotebookCardDraft | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const front = str(r.front, CARD_TEXT), back = str(r.back, CARD_TEXT);
  return front && back ? { front, back } : null;
}

export function parseNotebookAi(mode: NotebookAiMode, text: string): NotebookAiResult {
  const data = extractJson(text);
  if (!data || typeof data !== 'object') return { kind: 'invalid' };
  const d = data as Record<string, unknown>;
  if (d.empty === true) return { kind: 'empty' };
  switch (mode) {
    case 'flashcards': {
      const cards = (Array.isArray(d.cards) ? d.cards : []).map(card).filter((c): c is NotebookCardDraft => Boolean(c)).slice(0, 12);
      return cards.length ? { kind: 'flashcards', cards } : { kind: 'invalid' };
    }
    case 'quiz': {
      const questions = (Array.isArray(d.questions) ? d.questions : []).flatMap((raw): NotebookQuizQuestion[] => {
        if (!raw || typeof raw !== 'object') return [];
        const q = raw as Record<string, unknown>;
        const options = (Array.isArray(q.options) ? q.options : []).map((o) => str(o, 300)).filter(Boolean);
        const correct = q.correct;
        // Gabarito fora das alternativas tornaria a correção mentirosa:
        // a questão inteira sai, em vez de marcar certo o que não é.
        if (!str(q.prompt, 1) || options.length < 2 || options.length > 6 || typeof correct !== 'number'
          || !Number.isInteger(correct) || correct < 0 || correct >= options.length) return [];
        return [{ prompt: str(q.prompt, 900), options, correct, explanation: str(q.explanation, 900) }];
      }).slice(0, 8);
      return questions.length ? { kind: 'quiz', questions } : { kind: 'invalid' };
    }
    case 'notes': {
      const sections = (Array.isArray(d.sections) ? d.sections : []).flatMap((raw) => {
        if (!raw || typeof raw !== 'object') return [];
        const s = raw as Record<string, unknown>;
        const points = (Array.isArray(s.points) ? s.points : []).map((p) => str(p, 400)).filter(Boolean).slice(0, 12);
        const heading = str(s.heading, 120);
        return heading || points.length ? [{ heading, points }] : [];
      }).slice(0, 10);
      if (!sections.length) return { kind: 'invalid' };
      return { kind: 'notes', notes: { title: str(d.title, 120) || 'Notas', sections, review: str(d.review, 400) } };
    }
    case 'capture':
    default: {
      const explanation = typeof d.explanation === 'string' ? d.explanation.trim().slice(0, 2000) : '';
      return explanation ? { kind: 'capture', explanation, card: card(d.card) } : { kind: 'invalid' };
    }
  }
}

/**
 * Notas organizadas viram linhas de texto para uma página nova: título,
 * cabeçalhos e tópicos com marcador. A quebra respeita a largura da folha,
 * já que a caixa de texto do caderno não quebra linha sozinha.
 */
export function notesToLines(notes: NotebookNotes, maxChars = 62): { text: string; kind: 'title' | 'heading' | 'point' | 'review' }[] {
  const wrap = (text: string, indent: string): string[] => {
    const words = text.split(' '), lines: string[] = [];
    let cur = '';
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w;
      if (next.length > maxChars - indent.length && cur) { lines.push(cur); cur = w; } else cur = next;
    }
    if (cur) lines.push(cur);
    return lines.map((l, i) => (i === 0 ? l : indent + l));
  };
  const out: { text: string; kind: 'title' | 'heading' | 'point' | 'review' }[] = [{ text: notes.title, kind: 'title' }];
  for (const s of notes.sections) {
    if (s.heading) out.push({ text: s.heading, kind: 'heading' });
    for (const p of s.points) out.push({ text: wrap(`• ${p}`, '   ').join('\n'), kind: 'point' });
  }
  if (notes.review) out.push({ text: wrap(`Revisar: ${notes.review}`, '   ').join('\n'), kind: 'review' });
  return out;
}
