import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, BookPlus, Download, Eraser, Hand, Highlighter, Lasso, Minus, NotebookTabs, PenLine, Plus, Redo2, Search,
  Trash2, Type, Undo2, ZoomIn, ZoomOut,
} from 'lucide-react';
import { mockTopics } from '../data/mockData';
import { useNotebooks } from '../hooks/useNotebooks';
import {
  COVERS, PAGE_HEIGHT, PAGE_WIDTH, PAPERS, createNotebook, createPage, eraseAt, lassoSelect, newId, notebookStats,
  recolorStrokes, simplifyPoints, strokeBounds, strokeOutline, translateStrokes,
  type Notebook, type NotebookPage, type PaperKind, type Stroke, type TextBox,
  TEXT_LIMIT,
} from '../lib/notebooks';
import './Cadernos.css';

type Tool = 'pen' | 'highlighter' | 'eraser' | 'lasso' | 'text' | 'hand';

const INKS = ['#1f1f1f', '#2c4a7a', '#7a2e3b', '#2f5d50', '#8a5a1c', '#5b3f7a'];
const HIGHLIGHTS = ['#ffe066', '#9be7a1', '#9ad0ff', '#ffb3c7'];
const WIDTHS: Record<'pen' | 'highlighter', number[]> = { pen: [1.6, 2.6, 4.2], highlighter: [12, 18, 26] };
const INK_NAMES: Record<string, string> = {
  '#1f1f1f': 'Preto', '#2c4a7a': 'Azul', '#7a2e3b': 'Vinho', '#2f5d50': 'Verde', '#8a5a1c': 'Ocre', '#5b3f7a': 'Roxo',
  '#ffe066': 'Amarelo', '#9be7a1': 'Verde-claro', '#9ad0ff': 'Azul-claro', '#ffb3c7': 'Rosa',
};
const SUBJECTS = [...new Set(mockTopics.map((t) => t.subject))].sort((a, b) => a.localeCompare(b, 'pt-BR'));

export default function Cadernos() {
  const store = useNotebooks();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = store.notebooks.find((n) => n.id === openId) ?? null;

  return (
    <main className="ni-main cadernos" aria-labelledby="cadernos-title">
      {store.warning && <p className="cadernos-warning" role="status">{store.warning}</p>}
      {open
        ? <NotebookEditor notebook={open} onSave={store.save} onClose={() => { void store.flush(); setOpenId(null); }} />
        : <Library store={store} onOpen={setOpenId} />}
    </main>
  );
}

// ---------------- Biblioteca ----------------

function Library({ store, onOpen }: { store: ReturnType<typeof useNotebooks>; onOpen: (id: string) => void }) {
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [cover, setCover] = useState<string>(COVERS[0]);
  const [paper, setPaper] = useState<PaperKind>('pautado');
  const [queryText, setQueryText] = useState('');
  const [filter, setFilter] = useState('');
  const [renaming, setRenaming] = useState<string | null>(null);

  const visible = useMemo(() => store.notebooks
    .filter((n) => !filter || n.subject === filter)
    .filter((n) => !queryText.trim() || n.title.toLocaleLowerCase('pt-BR').includes(queryText.trim().toLocaleLowerCase('pt-BR'))),
  [store.notebooks, filter, queryText]);
  const usedSubjects = useMemo(() => [...new Set(store.notebooks.map((n) => n.subject).filter(Boolean))].sort(), [store.notebooks]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const nb = createNotebook({ title, subject, cover, paper });
    store.save(nb);
    setCreating(false); setTitle('');
    onOpen(nb.id);
  };

  return (
    <>
      <header className="cadernos-head">
        <div>
          <h1 id="cadernos-title" className="text-2xl font-semibold">Cadernos</h1>
          <p className="cadernos-lede">Escreva à mão com caneta, marca-texto e laço, em papel pautado, quadriculado, pontilhado ou Cornell.</p>
        </div>
        <button type="button" className="cadernos-primary" onClick={() => setCreating((v) => !v)} aria-expanded={creating}>
          <BookPlus size={18} aria-hidden="true" /> Novo caderno
        </button>
      </header>

      {creating && (
        <form className="ni-panel cadernos-new" onSubmit={submit} aria-label="Novo caderno">
          <label>Título<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex.: Genética — aulas" autoFocus /></label>
          <label>Matéria
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="">Sem matéria</option>
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>Papel
            <select value={paper} onChange={(e) => setPaper(e.target.value as PaperKind)}>
              {PAPERS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </label>
          <fieldset className="cadernos-covers">
            <legend>Capa</legend>
            {COVERS.map((c) => (
              <label key={c} className="cadernos-swatch" style={{ background: c }}>
                <input type="radio" name="capa" value={c} checked={cover === c} onChange={() => setCover(c)} />
                <span className="sr-only">Capa {c}</span>
              </label>
            ))}
          </fieldset>
          <div className="cadernos-new-actions">
            <button type="submit" className="cadernos-primary">Criar e abrir</button>
            <button type="button" className="cadernos-ghost" onClick={() => setCreating(false)}>Cancelar</button>
          </div>
        </form>
      )}

      {store.notebooks.length > 0 && (
        <div className="cadernos-filters">
          <label className="cadernos-search"><Search size={16} aria-hidden="true" />
            <span className="sr-only">Buscar caderno</span>
            <input type="search" value={queryText} onChange={(e) => setQueryText(e.target.value)} placeholder="Buscar pelo título" />
          </label>
          {usedSubjects.length > 0 && (
            <label>Matéria
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="">Todas</option>
                {usedSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          )}
        </div>
      )}

      {store.loading && store.notebooks.length === 0 ? <p>Carregando seus cadernos…</p>
        : store.notebooks.length === 0 ? (
          <div className="ni-panel cadernos-empty">
            <NotebookTabs size={28} aria-hidden="true" />
            <p>Você ainda não tem cadernos. Crie o primeiro para anotar aulas, resolver exercícios à mão ou montar mapas.</p>
          </div>
        ) : (
          <ul className="cadernos-grid" aria-label="Seus cadernos">
            {visible.map((nb) => {
              const stats = notebookStats(nb);
              return (
                <li key={nb.id} className="cadernos-card">
                  <button type="button" className="cadernos-cover" style={{ ['--cover' as string]: nb.cover }} onClick={() => onOpen(nb.id)} aria-label={`Abrir ${nb.title}`}>
                    <span className="cadernos-cover-label">{nb.title}</span>
                    <PageThumb page={nb.pages[0]} />
                  </button>
                  {renaming === nb.id ? (
                    <form onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get('t'); if (typeof v === 'string' && v.trim()) store.save({ ...nb, title: v.trim(), updatedAt: new Date().toISOString() }, []); setRenaming(null); }}>
                      <label className="sr-only" htmlFor={`rn-${nb.id}`}>Novo título</label>
                      <input id={`rn-${nb.id}`} name="t" defaultValue={nb.title} autoFocus onBlur={(e) => e.currentTarget.form?.requestSubmit()} />
                    </form>
                  ) : (
                    <p className="cadernos-card-title">{nb.title}</p>
                  )}
                  <p className="cadernos-card-meta">{nb.subject || 'Sem matéria'} · {stats.pages} {stats.pages === 1 ? 'página' : 'páginas'}</p>
                  <div className="cadernos-card-actions">
                    <button type="button" className="cadernos-ghost" onClick={() => setRenaming(nb.id)}>Renomear</button>
                    <button type="button" className="cadernos-ghost" onClick={() => { if (window.confirm(`Excluir “${nb.title}”? Isso não pode ser desfeito.`)) void store.remove(nb.id); }}>Excluir</button>
                  </div>
                </li>
              );
            })}
            {visible.length === 0 && <li className="cadernos-none">Nenhum caderno com esse filtro.</li>}
          </ul>
        )}
    </>
  );
}

// ---------------- Papel e página ----------------

function Paper({ kind }: { kind: PaperKind }) {
  const lines: React.ReactNode[] = [];
  const ink = '#b9c6d6';
  if (kind === 'pautado' || kind === 'cornell') {
    for (let y = 120; y < PAGE_HEIGHT - 40; y += 32) lines.push(<line key={`h${y}`} x1={0} x2={PAGE_WIDTH} y1={y} y2={y} stroke={ink} strokeWidth={1} />);
    lines.push(<line key="margin" x1={kind === 'cornell' ? 240 : 96} x2={kind === 'cornell' ? 240 : 96} y1={0} y2={kind === 'cornell' ? PAGE_HEIGHT - 220 : PAGE_HEIGHT} stroke="#e3a3a3" strokeWidth={1.4} />);
    if (kind === 'cornell') lines.push(<line key="sum" x1={0} x2={PAGE_WIDTH} y1={PAGE_HEIGHT - 220} y2={PAGE_HEIGHT - 220} stroke="#e3a3a3" strokeWidth={1.4} />);
  } else if (kind === 'quadriculado') {
    for (let x = 20; x < PAGE_WIDTH; x += 24) lines.push(<line key={`v${x}`} x1={x} x2={x} y1={0} y2={PAGE_HEIGHT} stroke={ink} strokeWidth={0.6} />);
    for (let y = 20; y < PAGE_HEIGHT; y += 24) lines.push(<line key={`h${y}`} x1={0} x2={PAGE_WIDTH} y1={y} y2={y} stroke={ink} strokeWidth={0.6} />);
  } else if (kind === 'pontilhado') {
    for (let x = 20; x < PAGE_WIDTH; x += 24) for (let y = 20; y < PAGE_HEIGHT; y += 24) lines.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={1.1} fill="#a7b4c4" />);
  }
  return <g aria-hidden="true"><rect width={PAGE_WIDTH} height={PAGE_HEIGHT} fill="#fbf8f1" />{lines}</g>;
}

function Ink({ strokes, selected }: { strokes: Stroke[]; selected?: ReadonlySet<string> }) {
  // Marca-texto embaixo da caneta, como na folha de verdade: senão o amarelo
  // cobre a letra escrita antes dele.
  const ordered = [...strokes.filter((s) => s.tool === 'highlighter'), ...strokes.filter((s) => s.tool === 'pen')];
  return (
    <g>
      {ordered.map((s) => (
        <path key={s.id} d={strokeOutline(s)} fill={s.color} opacity={s.tool === 'highlighter' ? 0.45 : 1}
          className={selected?.has(s.id) ? 'cadernos-selected' : undefined} style={s.tool === 'highlighter' ? { mixBlendMode: 'multiply' } : undefined} />
      ))}
    </g>
  );
}

function Texts({ texts }: { texts: TextBox[] }) {
  return (
    <g>
      {texts.map((t) => (
        <text key={t.id} x={t.x} y={t.y} fill={t.color} fontSize={t.size} fontFamily="Inter, system-ui, sans-serif">
          {t.text.split('\n').map((line, i) => <tspan key={i} x={t.x} dy={i === 0 ? 0 : t.size * 1.3}>{line || ' '}</tspan>)}
        </text>
      ))}
    </g>
  );
}

function PageThumb({ page }: { page: NotebookPage }) {
  return (
    <svg className="cadernos-thumb" viewBox={`0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}`} aria-hidden="true">
      <Paper kind={page.paper} /><Ink strokes={page.strokes} /><Texts texts={page.texts} />
    </svg>
  );
}

// ---------------- Editor ----------------

type Snapshot = { strokes: Stroke[]; texts: TextBox[] };

function NotebookEditor({ notebook, onSave, onClose }: { notebook: Notebook; onSave: (nb: Notebook, pages?: string[]) => void; onClose: () => void }) {
  const [pageIndex, setPageIndex] = useState(0);
  const page = notebook.pages[Math.min(pageIndex, notebook.pages.length - 1)];
  const [tool, setTool] = useState<Tool>('pen');
  const [inkColor, setInkColor] = useState(INKS[0]);
  const [hlColor, setHlColor] = useState(HIGHLIGHTS[0]);
  const [penWidth, setPenWidth] = useState(WIDTHS.pen[1]);
  const [hlWidth, setHlWidth] = useState(WIDTHS.highlighter[1]);
  const [zoom, setZoom] = useState(1);
  const [penOnly, setPenOnly] = useState(false);
  const [selection, setSelection] = useState<Set<string>>(new Set());
  const [activeText, setActiveText] = useState<string | null>(null);
  const history = useRef(new Map<string, { undo: Snapshot[]; redo: Snapshot[] }>());
  const [, bump] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const live = useRef<{ kind: Tool; points: number[]; pointerId: number; start?: [number, number]; base?: Snapshot; moved?: boolean } | null>(null);
  const [liveStroke, setLiveStroke] = useState<Stroke | null>(null);
  const [lassoPath, setLassoPath] = useState<number[] | null>(null);
  const [draft, setDraft] = useState<Snapshot | null>(null);
  const shown: Snapshot = draft ?? { strokes: page.strokes, texts: page.texts };

  useEffect(() => { setSelection(new Set()); setActiveText(null); setDraft(null); }, [page.id]);

  const stack = () => {
    let h = history.current.get(page.id);
    if (!h) { h = { undo: [], redo: [] }; history.current.set(page.id, h); }
    return h;
  };

  const commit = useCallback((next: Snapshot, before: Snapshot = { strokes: page.strokes, texts: page.texts }) => {
    const h = stack();
    h.undo.push(before); if (h.undo.length > 80) h.undo.shift();
    h.redo = [];
    const now = new Date().toISOString();
    const pages = notebook.pages.map((p) => (p.id === page.id ? { ...p, ...next, updatedAt: now } : p));
    onSave({ ...notebook, pages, updatedAt: now }, [page.id]);
    bump((v) => v + 1);
  }, [notebook, page, onSave]);

  const restore = (from: 'undo' | 'redo') => {
    const h = stack();
    const snap = h[from].pop();
    if (!snap) return;
    h[from === 'undo' ? 'redo' : 'undo'].push({ strokes: page.strokes, texts: page.texts });
    const now = new Date().toISOString();
    onSave({ ...notebook, pages: notebook.pages.map((p) => (p.id === page.id ? { ...p, ...snap, updatedAt: now } : p)), updatedAt: now }, [page.id]);
    setSelection(new Set());
    bump((v) => v + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.('input, textarea, select')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); restore(e.shiftKey ? 'redo' : 'undo'); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selection.size) {
        e.preventDefault();
        commit({ strokes: page.strokes.filter((s) => !selection.has(s.id)), texts: page.texts });
        setSelection(new Set());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const toPage = (e: React.PointerEvent): [number, number] => {
    const svg = svgRef.current!;
    const r = svg.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * PAGE_WIDTH, ((e.clientY - r.top) / r.height) * PAGE_HEIGHT];
  };
  // Pressão real só vem da caneta; mouse informa 0 ou 0,5 fixo, e o toque
  // às vezes 1. Nesses casos a largura fica constante.
  const pressureOf = (e: React.PointerEvent) => (e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5);

  const selectionBox = useMemo(() => {
    const chosen = shown.strokes.filter((s) => selection.has(s.id));
    if (!chosen.length) return null;
    const b = chosen.map(strokeBounds).reduce((a, c) => ({ minX: Math.min(a.minX, c.minX), minY: Math.min(a.minY, c.minY), maxX: Math.max(a.maxX, c.maxX), maxY: Math.max(a.maxY, c.maxY) }));
    return b;
  }, [shown.strokes, selection]);

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (tool === 'hand') return;
    // Rejeição da palma: com "Só caneta", o dedo rola a página e não risca.
    if (penOnly && e.pointerType === 'touch') return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const [x, y] = toPage(e);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const base = { strokes: page.strokes, texts: page.texts };
    if (tool === 'text') {
      const hit = [...page.texts].reverse().find((t) => x >= t.x - 6 && x <= t.x + Math.max(60, t.text.length * t.size * 0.55) && y >= t.y - t.size && y <= t.y + t.size * 1.3 * t.text.split('\n').length);
      if (hit) { setActiveText(hit.id); return; }
      const box: TextBox = { id: newId('tx'), x, y: y + 16, text: '', color: inkColor, size: 20 };
      commit({ strokes: page.strokes, texts: [...page.texts, box] });
      setActiveText(box.id);
      return;
    }
    if (tool === 'lasso' && selectionBox && x >= selectionBox.minX && x <= selectionBox.maxX && y >= selectionBox.minY && y <= selectionBox.maxY) {
      live.current = { kind: 'lasso', points: [], pointerId: e.pointerId, start: [x, y], base, moved: true };
      return;
    }
    if (tool === 'lasso') { setSelection(new Set()); setLassoPath([x, y]); }
    live.current = { kind: tool, points: [x, y, pressureOf(e)], pointerId: e.pointerId, base };
    if (tool === 'eraser') {
      const next = eraseAt(page.strokes, x, y, 10);
      if (next !== page.strokes) setDraft({ strokes: next, texts: page.texts });
    } else if (tool === 'pen' || tool === 'highlighter') {
      setLiveStroke(makeStroke(tool, [x, y, pressureOf(e)]));
    }
  };

  const makeStroke = (kind: 'pen' | 'highlighter', points: number[]): Stroke => ({
    id: newId('st'), tool: kind, color: kind === 'pen' ? inkColor : hlColor, width: kind === 'pen' ? penWidth : hlWidth, points,
  });

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const cur = live.current;
    if (!cur || cur.pointerId !== e.pointerId) return;
    // Eventos agrupados: a caneta do iPad entrega 240 Hz, e só o último ponto
    // de cada quadro deixava a curva em segmentos retos.
    const events = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
    for (const ev of events.length ? events : [e.nativeEvent]) {
      const [x, y] = toPage(ev as unknown as React.PointerEvent);
      if (cur.kind === 'lasso' && cur.start) {
        const dx = x - cur.start[0], dy = y - cur.start[1];
        setDraft({ strokes: translateStrokes(cur.base!.strokes, selection, dx, dy), texts: cur.base!.texts });
      } else if (cur.kind === 'lasso') {
        cur.points.push(x, y, 0); setLassoPath((p) => [...(p ?? []), x, y]);
      } else if (cur.kind === 'eraser') {
        setDraft((d) => {
          const src = d ?? cur.base!;
          const next = eraseAt(src.strokes, x, y, 10);
          return next === src.strokes ? d : { strokes: next, texts: src.texts };
        });
      } else {
        const ev2 = ev as PointerEvent;
        cur.points.push(x, y, ev2.pointerType === 'pen' && ev2.pressure > 0 ? ev2.pressure : 0.5);
      }
    }
    if (cur.kind === 'pen' || cur.kind === 'highlighter') setLiveStroke((s) => (s ? { ...s, points: cur.points.slice() } : s));
  };

  const onUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const cur = live.current;
    if (!cur || cur.pointerId !== e.pointerId) return;
    live.current = null;
    if (cur.kind === 'pen' || cur.kind === 'highlighter') {
      let pts = simplifyPoints(cur.points);
      // Marca-texto segue reto, como a régua do GoodNotes, quando o gesto é
      // quase horizontal: é o uso dele sobre uma linha de texto.
      if (cur.kind === 'highlighter' && pts.length >= 6) {
        const dy = Math.abs(pts[pts.length - 2] - pts[1]), dx = Math.abs(pts[pts.length - 3] - pts[0]);
        if (dx > 40 && dy < dx * 0.12) pts = [pts[0], pts[1], 0.5, pts[pts.length - 3], pts[1], 0.5];
      }
      commit({ strokes: [...page.strokes, { ...(liveStroke ?? makeStroke(cur.kind, pts)), points: pts }], texts: page.texts });
      setLiveStroke(null);
    } else if (cur.kind === 'eraser') {
      if (draft) commit(draft, cur.base);
      setDraft(null);
    } else if (cur.kind === 'lasso' && cur.start) {
      if (draft) commit(draft, cur.base);
      setDraft(null);
    } else if (cur.kind === 'lasso') {
      const poly = cur.points.filter((_, i) => i % 3 !== 2);
      setSelection(new Set(lassoSelect(page.strokes, poly)));
      setLassoPath(null);
    }
  };

  const updatePages = (pages: NotebookPage[], changed: string[], nextIndex: number) => {
    const now = new Date().toISOString();
    onSave({ ...notebook, pages, updatedAt: now }, changed);
    setPageIndex(Math.max(0, Math.min(nextIndex, pages.length - 1)));
  };
  const addPage = () => {
    const p = createPage(page.paper);
    const pages = [...notebook.pages]; pages.splice(pageIndex + 1, 0, p);
    updatePages(pages, [p.id], pageIndex + 1);
  };
  const deletePage = () => {
    if (notebook.pages.length === 1) { commit({ strokes: [], texts: [] }); return; }
    if (!window.confirm(`Excluir a página ${pageIndex + 1}?`)) return;
    updatePages(notebook.pages.filter((p) => p.id !== page.id), [], pageIndex - 1 < 0 ? 0 : pageIndex - 1);
  };
  const movePage = (delta: number) => {
    const target = pageIndex + delta;
    if (target < 0 || target >= notebook.pages.length) return;
    const pages = [...notebook.pages];
    [pages[pageIndex], pages[target]] = [pages[target], pages[pageIndex]];
    updatePages(pages, [], target);
  };
  const changePaper = (kind: PaperKind) => updatePages(notebook.pages.map((p) => (p.id === page.id ? { ...p, paper: kind } : p)), [page.id], pageIndex);

  const exportPng = async () => {
    const svg = svgRef.current;
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('width', String(PAGE_WIDTH * 2)); clone.setAttribute('height', String(PAGE_HEIGHT * 2));
    clone.querySelectorAll('.cadernos-overlay').forEach((n) => n.remove());
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = PAGE_WIDTH * 2; canvas.height = PAGE_HEIGHT * 2;
      canvas.getContext('2d')?.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      a.download = `${notebook.title} - página ${pageIndex + 1}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    img.src = url;
  };

  const text = page.texts.find((t) => t.id === activeText) ?? null;
  const setText = (patch: Partial<TextBox>) => {
    if (!text) return;
    const texts = page.texts.map((t) => (t.id === text.id ? { ...t, ...patch } : t));
    const now = new Date().toISOString();
    // Digitar não empilha uma entrada de desfazer por tecla.
    onSave({ ...notebook, pages: notebook.pages.map((p) => (p.id === page.id ? { ...p, texts, updatedAt: now } : p)), updatedAt: now }, [page.id]);
  };
  const h = stack();
  const toolButton = (id: Tool, label: string, Icon: typeof PenLine) => (
    <button type="button" className={`cadernos-tool${tool === id ? ' is-active' : ''}`} aria-pressed={tool === id} onClick={() => { setTool(id); if (id !== 'lasso') setSelection(new Set()); if (id !== 'text') setActiveText(null); }} title={label}>
      <Icon size={18} aria-hidden="true" /><span>{label}</span>
    </button>
  );
  const colors = tool === 'highlighter' ? HIGHLIGHTS : INKS;
  const currentColor = tool === 'highlighter' ? hlColor : inkColor;

  return (
    <div className="cadernos-editor">
      <div className="cadernos-topbar">
        <button type="button" className="cadernos-ghost" onClick={onClose}><ArrowLeft size={16} aria-hidden="true" /> Cadernos</button>
        <h1 id="cadernos-title" className="cadernos-editor-title">{notebook.title}</h1>
        <span className="cadernos-pagecount">Página {pageIndex + 1} de {notebook.pages.length}</span>
      </div>

      <div className="cadernos-toolbar ni-panel" role="toolbar" aria-label="Ferramentas de escrita">
        <div className="cadernos-group">
          {toolButton('pen', 'Caneta', PenLine)}
          {toolButton('highlighter', 'Marca-texto', Highlighter)}
          {toolButton('eraser', 'Borracha', Eraser)}
          {toolButton('lasso', 'Laço', Lasso)}
          {toolButton('text', 'Texto', Type)}
          {toolButton('hand', 'Rolar', Hand)}
        </div>
        {(tool === 'pen' || tool === 'highlighter' || tool === 'text' || (tool === 'lasso' && selection.size > 0)) && (
          <div className="cadernos-group" role="group" aria-label="Cor">
            {colors.map((c) => (
              <button key={c} type="button" className={`cadernos-color${currentColor === c ? ' is-active' : ''}`} style={{ background: c }} aria-pressed={currentColor === c} aria-label={INK_NAMES[c] ?? c}
                onClick={() => {
                  if (tool === 'highlighter') setHlColor(c); else setInkColor(c);
                  if (tool === 'lasso') commit({ strokes: recolorStrokes(page.strokes, selection, c), texts: page.texts });
                  if (tool === 'text' && text) setText({ color: c });
                }} />
            ))}
          </div>
        )}
        {(tool === 'pen' || tool === 'highlighter') && (
          <div className="cadernos-group" role="group" aria-label="Espessura">
            {WIDTHS[tool].map((w, i) => {
              const active = (tool === 'pen' ? penWidth : hlWidth) === w;
              return (
                <button key={w} type="button" className={`cadernos-width${active ? ' is-active' : ''}`} aria-pressed={active} aria-label={['Fina', 'Média', 'Grossa'][i]}
                  onClick={() => (tool === 'pen' ? setPenWidth(w) : setHlWidth(w))}>
                  <span style={{ height: Math.max(2, w / (tool === 'pen' ? 1 : 3)) }} />
                </button>
              );
            })}
          </div>
        )}
        <div className="cadernos-group">
          <button type="button" className="cadernos-tool" onClick={() => restore('undo')} disabled={!h.undo.length} title="Desfazer"><Undo2 size={18} aria-hidden="true" /><span>Desfazer</span></button>
          <button type="button" className="cadernos-tool" onClick={() => restore('redo')} disabled={!h.redo.length} title="Refazer"><Redo2 size={18} aria-hidden="true" /><span>Refazer</span></button>
          {selection.size > 0 && (
            <button type="button" className="cadernos-tool" onClick={() => { commit({ strokes: page.strokes.filter((s) => !selection.has(s.id)), texts: page.texts }); setSelection(new Set()); }}>
              <Trash2 size={18} aria-hidden="true" /><span>Apagar seleção</span>
            </button>
          )}
        </div>
        <div className="cadernos-group">
          <button type="button" className="cadernos-tool" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))} aria-label="Diminuir zoom"><ZoomOut size={18} aria-hidden="true" /></button>
          <span className="cadernos-zoom" aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button type="button" className="cadernos-tool" onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))} aria-label="Aumentar zoom"><ZoomIn size={18} aria-hidden="true" /></button>
          <label className="cadernos-check"><input type="checkbox" checked={penOnly} onChange={(e) => setPenOnly(e.target.checked)} /> Só caneta</label>
        </div>
      </div>

      {text && tool === 'text' && (
        <div className="ni-panel cadernos-textedit">
          <label htmlFor="cadernos-text">Texto da caixa</label>
          <textarea id="cadernos-text" value={text.text} onChange={(e) => setText({ text: e.target.value.slice(0, TEXT_LIMIT) })} maxLength={TEXT_LIMIT} rows={3} autoFocus />
          <small className="cadernos-text-count">{text.text.length}/{TEXT_LIMIT}</small>
          <div className="cadernos-textedit-row">
            <label>Tamanho
              <select value={text.size} onChange={(e) => setText({ size: Number(e.target.value) })}>
                {[14, 18, 20, 24, 32].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <button type="button" className="cadernos-ghost" onClick={() => { commit({ strokes: page.strokes, texts: page.texts.filter((t) => t.id !== text.id) }); setActiveText(null); }}>Excluir caixa</button>
            <button type="button" className="cadernos-ghost" onClick={() => setActiveText(null)}>Pronto</button>
          </div>
        </div>
      )}

      <div className="cadernos-workspace">
        <nav className="cadernos-pages" aria-label="Páginas">
          <ol>
            {notebook.pages.map((p, i) => (
              <li key={p.id}>
                <button type="button" className={i === pageIndex ? 'is-active' : undefined} aria-current={i === pageIndex ? 'page' : undefined} onClick={() => setPageIndex(i)} aria-label={`Página ${i + 1}`}>
                  <PageThumb page={p} /><span>{i + 1}</span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="cadernos-ghost" onClick={addPage}><Plus size={16} aria-hidden="true" /> Página</button>
          <div className="cadernos-pagetools">
            <button type="button" className="cadernos-ghost" onClick={() => movePage(-1)} disabled={pageIndex === 0} aria-label="Mover página para cima">↑</button>
            <button type="button" className="cadernos-ghost" onClick={() => movePage(1)} disabled={pageIndex === notebook.pages.length - 1} aria-label="Mover página para baixo">↓</button>
            <button type="button" className="cadernos-ghost" onClick={deletePage} aria-label={notebook.pages.length === 1 ? 'Limpar página' : 'Excluir página'}><Minus size={16} aria-hidden="true" /></button>
          </div>
          <label className="cadernos-paper">Papel
            <select value={page.paper} onChange={(e) => changePaper(e.target.value as PaperKind)}>
              {PAPERS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </label>
          <button type="button" className="cadernos-ghost" onClick={() => void exportPng()}><Download size={16} aria-hidden="true" /> Exportar PNG</button>
        </nav>

        <div className="cadernos-canvas-wrap">
          <svg
            ref={svgRef}
            className={`cadernos-page tool-${tool}${penOnly ? ' pen-only' : ''}`}
            viewBox={`0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}`}
            style={{ width: PAGE_WIDTH * zoom }}
            role="img"
            aria-label={`Página ${pageIndex + 1} de ${notebook.title}: ${shown.strokes.length} traços e ${shown.texts.filter((t) => t.text.trim()).length} caixas de texto`}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
          >
            <Paper kind={page.paper} />
            <Ink strokes={shown.strokes} selected={selection} />
            <Texts texts={shown.texts} />
            {liveStroke && <Ink strokes={[liveStroke]} />}
            <g className="cadernos-overlay">
              {lassoPath && lassoPath.length >= 4 && <polyline points={lassoPath.join(' ')} fill="rgba(44,74,122,0.06)" stroke="#2c4a7a" strokeDasharray="6 5" strokeWidth={1.5} />}
              {selectionBox && tool === 'lasso' && <rect x={selectionBox.minX} y={selectionBox.minY} width={selectionBox.maxX - selectionBox.minX} height={selectionBox.maxY - selectionBox.minY} fill="none" stroke="#2c4a7a" strokeDasharray="4 4" strokeWidth={1.2} />}
              {text && <rect x={text.x - 6} y={text.y - text.size} width={Math.max(60, text.text.split('\n').reduce((m, l) => Math.max(m, l.length), 0) * text.size * 0.55) + 12} height={text.size * 1.3 * Math.max(1, text.text.split('\n').length) + 8} fill="none" stroke="#2c4a7a" strokeDasharray="4 4" />}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

