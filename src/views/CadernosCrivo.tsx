// Painel do CRIVO dentro do caderno: gera flashcards, teste e notas a partir
// da página escrita à mão, e explica o recorte da Caneta IA Captura. Pedido
// da Ana Júlia em 14/12/2026, com a lista de recursos do Notas+ de
// referência. A página vai como imagem: só assim a IA lê a letra.
import React, { useEffect, useRef, useState } from 'react';
import { Layers, Loader2, NotebookPen, ListChecks, Sparkles, X, Check, Timer, Calculator, BookOpen, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockTopics } from '../data/mockData';
import { calculate, clock, formatResult, topicForNotebook } from '../lib/notebookTools';
import { requestAiText, AiRequestError } from '../lib/aiClient';
import {
  parseNotebookAi, type NotebookAiMode, type NotebookAiResult, type NotebookCardDraft, type NotebookNotes,
} from '../lib/notebookAi';
import FlashcardSession from '../components/FlashcardSession';
import { useFlashcardReviews } from '../hooks/useFlashcardReviews';
import type { Notebook, NotebookCard } from '../lib/notebooks';

export interface CaptureRequest { image: string; nonce: number }

const MODE_LABEL: Record<NotebookAiMode, string> = {
  flashcards: 'Gerando flashcards da página…',
  quiz: 'Montando o teste…',
  notes: 'Organizando as notas…',
  capture: 'Lendo o recorte…',
};

export default function CadernosCrivo({ notebook, pageImage, typedText, capture, onAddCards, onInsertNotes, onClose }: {
  notebook: Notebook;
  /** Foto da página atual em JPEG, tirada na hora do pedido. */
  pageImage: () => Promise<string | null>;
  typedText: string;
  capture: CaptureRequest | null;
  onAddCards: (cards: NotebookCardDraft[]) => void;
  onInsertNotes: (notes: NotebookNotes) => void;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState<NotebookAiMode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<NotebookAiResult | null>(null);
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [saved, setSaved] = useState<string | null>(null);
  const [studying, setStudying] = useState(false);
  const { recordReview } = useFlashcardReviews();
  const lastCapture = useRef(0);

  const run = async (mode: NotebookAiMode, image?: string) => {
    setBusy(mode); setError(null); setResult(null); setSaved(null); setAnswers({});
    try {
      const pic = image ?? await pageImage();
      if (!pic) { setError('Não consegui fotografar a página. Tente de novo.'); return; }
      const res = await requestAiText('notebook-assist', {
        mode, pageImage: pic, title: notebook.title, subject: notebook.subject || undefined,
        typedText: typedText.trim() ? typedText.slice(0, 6000) : undefined,
      });
      const parsed = parseNotebookAi(mode, res.text);
      setResult(parsed);
      if (parsed.kind === 'flashcards') setPicked(new Set(parsed.cards.map((_, i) => i)));
      if (parsed.kind === 'invalid') setError('O CRIVO respondeu fora do formato. Tente de novo.');
    } catch (e) {
      setError(e instanceof AiRequestError ? e.message : 'Não foi possível falar com o CRIVO agora.');
    } finally {
      setBusy(null);
    }
  };

  // A Caneta IA Captura abre o painel já com o recorte.
  useEffect(() => {
    if (capture && capture.nonce !== lastCapture.current) {
      lastCapture.current = capture.nonce;
      void run('capture', capture.image);
    }
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const cards = notebook.cards ?? [];
  if (studying && cards.length) {
    return (
      <div className="cadernos-backdrop" role="presentation">
        <div className="cadernos-study ni-panel">
          <FlashcardSession title={`Cartões de ${notebook.title}`} cards={cards.map((c: NotebookCard) => ({ id: c.id, front: c.front, back: c.back, label: notebook.subject || notebook.title }))}
            onRate={recordReview} onExit={() => setStudying(false)} onComplete={() => setStudying(false)} />
        </div>
      </div>
    );
  }

  return (
    <aside className="cadernos-crivo ni-panel" aria-labelledby="cadernos-crivo-title">
      <header className="cadernos-crivo-head">
        <h2 id="cadernos-crivo-title"><Sparkles size={16} aria-hidden="true" /> CRIVO no caderno</h2>
        <button type="button" className="cadernos-ghost" onClick={onClose} aria-label="Fechar painel do CRIVO"><X size={16} aria-hidden="true" /></button>
      </header>
      <p className="cadernos-note">O CRIVO lê a página que está aberta, inclusive a letra à mão. Para um trecho só, use a Captura IA na barra e circule o trecho.</p>
      <div className="cadernos-crivo-actions">
        <button type="button" className="cadernos-ghost" disabled={Boolean(busy)} onClick={() => void run('flashcards')}><Layers size={16} aria-hidden="true" /> Gerar flashcards</button>
        <button type="button" className="cadernos-ghost" disabled={Boolean(busy)} onClick={() => void run('quiz')}><ListChecks size={16} aria-hidden="true" /> Gerar teste</button>
        <button type="button" className="cadernos-ghost" disabled={Boolean(busy)} onClick={() => void run('notes')}><NotebookPen size={16} aria-hidden="true" /> Organizar em notas</button>
      </div>
      {cards.length > 0 && (
        <button type="button" className="cadernos-primary" onClick={() => setStudying(true)}>Estudar {cards.length} {cards.length === 1 ? 'cartão' : 'cartões'} do caderno</button>
      )}

      {busy && <p className="cadernos-note" role="status"><Loader2 size={14} className="animate-spin" aria-hidden="true" /> {MODE_LABEL[busy]}</p>}
      {error && <p className="cadernos-note" role="alert">{error}</p>}
      {saved && <p className="cadernos-note" role="status">{saved}</p>}
      {result?.kind === 'empty' && <p className="cadernos-note" role="status">A página parece em branco ou ilegível para o CRIVO.</p>}

      {result?.kind === 'flashcards' && (
        <section aria-label="Flashcards gerados">
          <ul className="cadernos-crivo-list">
            {result.cards.map((c, i) => (
              <li key={i}>
                <label className="cadernos-crivo-card">
                  <input type="checkbox" checked={picked.has(i)} onChange={() => setPicked((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })} />
                  <span><strong>{c.front}</strong><br />{c.back}</span>
                </label>
              </li>
            ))}
          </ul>
          <button type="button" className="cadernos-primary" disabled={!picked.size}
            onClick={() => { onAddCards(result.cards.filter((_, i) => picked.has(i))); setSaved(`${picked.size} ${picked.size === 1 ? 'cartão guardado' : 'cartões guardados'} no caderno.`); setResult(null); }}>
            Guardar {picked.size} no caderno
          </button>
        </section>
      )}

      {result?.kind === 'quiz' && (
        <ol className="cadernos-crivo-list" aria-label="Teste gerado">
          {result.questions.map((q, i) => {
            const chosen = answers[i];
            return (
              <li key={i} className="cadernos-quiz">
                <p>{q.prompt}</p>
                <div role="group" aria-label={`Alternativas da questão ${i + 1}`}>
                  {q.options.map((o, j) => {
                    const state = chosen === undefined ? '' : j === q.correct ? ' is-right' : j === chosen ? ' is-wrong' : '';
                    return (
                      <button key={j} type="button" className={`cadernos-quiz-option${state}`} disabled={chosen !== undefined}
                        aria-pressed={chosen === j} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}>
                        {String.fromCharCode(65 + j)}) {o}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p className="cadernos-note" role="status">{chosen === q.correct ? 'Certo. ' : `Resposta: ${String.fromCharCode(65 + q.correct)}. `}{q.explanation}</p>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {result?.kind === 'notes' && (
        <section aria-label="Notas organizadas">
          <h3>{result.notes.title}</h3>
          {result.notes.sections.map((s, i) => (
            <div key={i}>{s.heading && <h4>{s.heading}</h4>}<ul>{s.points.map((p, j) => <li key={j}>{p}</li>)}</ul></div>
          ))}
          {result.notes.review && <p><strong>Revisar:</strong> {result.notes.review}</p>}
          <button type="button" className="cadernos-primary" onClick={() => { onInsertNotes(result.notes); setSaved('As notas foram para uma página nova, logo depois desta.'); setResult(null); }}>
            <Check size={16} aria-hidden="true" /> Colocar numa página nova
          </button>
        </section>
      )}

      <AppTools notebook={notebook} />

      {result?.kind === 'capture' && (
        <section aria-label="Explicação do recorte">
          <p className="cadernos-crivo-explain">{result.explanation}</p>
          {result.card && (
            <button type="button" className="cadernos-ghost" onClick={() => { onAddCards([result.card!]); setSaved('Cartão guardado no caderno.'); }}>
              <Layers size={16} aria-hidden="true" /> Virar flashcard: “{result.card.front}”
            </button>
          )}
        </section>
      )}
    </aside>
  );
}

/**
 * O que o app já tem, sem sair do caderno: foco cronometrado, calculadora e
 * os atalhos para o mesmo assunto em Resumos, Questões e Flashcards.
 */
function AppTools({ notebook }: { notebook: Notebook }) {
  const [left, setLeft] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [expr, setExpr] = useState('');
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setLeft((s) => {
      if (s === null || s <= 1) { setRunning(false); return 0; }
      return s - 1;
    }), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  const value = calculate(expr);
  const topic = topicForNotebook(notebook, mockTopics);
  const subject = notebook.subject;
  return (
    <section className="cadernos-crivo-tools" aria-label="Ferramentas do app">
      <h3>Do app</h3>
      <div className="cadernos-tool-row">
        <Timer size={16} aria-hidden="true" />
        {left === null
          ? <>
              <button type="button" className="cadernos-ghost" onClick={() => { setLeft(25 * 60); setRunning(true); }}>Foco 25 min</button>
              <button type="button" className="cadernos-ghost" onClick={() => { setLeft(50 * 60); setRunning(true); }}>50 min</button>
            </>
          : <>
              <span className="cadernos-timer" role="timer" aria-live="off">{left === 0 ? 'Pausa!' : clock(left)}</span>
              {left > 0 && <button type="button" className="cadernos-ghost" onClick={() => setRunning((r) => !r)}>{running ? 'Pausar' : 'Seguir'}</button>}
              <button type="button" className="cadernos-ghost" onClick={() => { setRunning(false); setLeft(null); }}>Zerar</button>
            </>}
      </div>
      <label className="cadernos-tool-row cadernos-calc">
        <Calculator size={16} aria-hidden="true" />
        <span className="sr-only">Calculadora</span>
        <input value={expr} onChange={(e) => setExpr(e.target.value)} placeholder="Conta: 2,5×(3+4)^2" inputMode="decimal" aria-label="Calculadora" />
        <output aria-live="polite">{expr.trim() ? (value === null ? '…' : `= ${formatResult(value)}`) : ''}</output>
      </label>
      {subject && (
        <nav className="cadernos-tool-links" aria-label={`Atalhos de ${subject}`}>
          <Link to={`/resumos?subject=${encodeURIComponent(subject)}`} className="cadernos-ghost"><BookOpen size={16} aria-hidden="true" /> Resumos de {subject}</Link>
          <Link to={topic ? `/questoes?topic=${encodeURIComponent(topic.id)}` : '/questoes'} className="cadernos-ghost">
            <ClipboardCheck size={16} aria-hidden="true" /> {topic ? `Questões de ${topic.name}` : 'Banco de questões'}
          </Link>
          <Link to="/flashcards" className="cadernos-ghost"><Layers size={16} aria-hidden="true" /> Flashcards</Link>
        </nav>
      )}
    </section>
  );
}
