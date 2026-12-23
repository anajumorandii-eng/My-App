import type { ReactNode } from 'react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, GripVertical, BookPlus, Download, Eraser, Hand, Lasso, Minus, NotebookTabs, PenLine, Plus, Redo2, Search,
  Trash2, Type, Undo2, ZoomIn, ZoomOut, Check, X, FileUp, ImagePlus, Wand2, Settings2, Sparkles, ScanSearch, MoreHorizontal,
} from 'lucide-react';
import { mockTopics } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { authHeaders } from '../lib/auth';
import { apiUrl } from '../lib/apiBase';
import { COVER_PNG, notebookCoverContext, standardNotebookCover } from '../lib/notebookCover';
import { useNotebooks } from '../hooks/useNotebooks';
import { peekAsset } from '../lib/notebookAssets';
import { PDF_PAGE_LIMIT, imageFileToAsset, pdfFileToAssets } from '../lib/notebookMedia';
import {
  COVERS, PAGE_HEIGHT, PAGE_WIDTH, PAPERS, TONES, createNotebook, fitInto, imageHit, createPage, eraseAt, lassoSelect, newId, notebookStats,
  recolorStrokes, simplifyPoints, strokeBounds, translateStrokes, NOTEBOOK_CARD_LIMIT,
  type ImageItem, type Notebook, type NotebookPage, type PaperKind, type PaperGroup, type PaperTone, type Stroke, type TextBox,
  TEXT_LIMIT,
} from '../lib/notebooks';
import {
  DEFAULT_KIT_IDS, PEN_KIT, parseKit, presetById, strokePieces, styleOf, touchMayDraw, type PenPreset, type PenStyle,
  touchMayScroll, inkPressure,
} from '../lib/notebookPens';
import CadernosCrivo, { type CaptureRequest } from './CadernosCrivo';
import { notesToLines, type NotebookCardDraft, type NotebookNotes } from '../lib/notebookAi';
import './Cadernos.css';

type Tool = 'pen' | 'highlighter' | 'eraser' | 'lasso' | 'text' | 'hand' | 'laser' | 'capture';
const KIT_KEY = 'crivo-pen-kit-v1';
type AssetLoader = (nbId: string, id: string) => Promise<string | null>;

// O conteúdo da imagem chega depois do render (IndexedDB ou nuvem). Enquanto
// não chega, um quadro cinza marca o lugar, para a tinta por cima continuar
// fazendo sentido.
function useAsset(load: AssetLoader | undefined, nbId: string, id: string | undefined) {
  const [data, setData] = useState<string | null>(() => (id ? peekAsset(null, id) ?? null : null));
  useEffect(() => {
    let alive = true;
    if (!id || !load) { setData(null); return; }
    void load(nbId, id).then((d) => { if (alive) setData(d); });
    return () => { alive = false; };
  }, [load, nbId, id]);
  return data;
}

function AssetImage({ load, nbId, asset, x, y, w, h }: { load?: AssetLoader; nbId: string; asset: string; x: number; y: number; w: number; h: number }) {
  const data = useAsset(load, nbId, asset);
  return data
    ? <image href={data} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid meet" />
    : <rect x={x} y={y} width={w} height={h} fill="#d9dde3" opacity={0.6} />;
}

function Media({ page, nbId, load }: { page: NotebookPage; nbId: string; load?: AssetLoader }) {
  return (
    <g>
      {page.background && <AssetImage load={load} nbId={nbId} asset={page.background} x={0} y={0} w={PAGE_WIDTH} h={PAGE_HEIGHT} />}
      {page.images.map((m) => <AssetImage key={m.id} load={load} nbId={nbId} asset={m.asset} x={m.x} y={m.y} w={m.w} h={m.h} />)}
    </g>
  );
}

const INKS = ['#1f1f1f', '#f2f2f2', '#4a4a4a', '#2c4a7a', '#1d4fa8', '#3d7ab8', '#7a2e3b', '#b3261e', '#c0562b', '#2f5d50', '#2f7a4f', '#8a5a1c', '#5b3f7a'];
const HIGHLIGHTS = ['#ffe066', '#ffc46b', '#9be7a1', '#9ad0ff', '#ffb3c7', '#d4b3ff'];
const WIDTH_RANGE: Record<'pen' | 'highlighter', [number, number]> = { pen: [0.8, 16], highlighter: [8, 40] };
const INK_NAMES: Record<string, string> = {
  '#1f1f1f': 'Preto', '#f2f2f2': 'Branco', '#4a4a4a': 'Grafite', '#2c4a7a': 'Azul', '#1d4fa8': 'Azul-caneta', '#3d7ab8': 'Azul-aquarela',
  '#7a2e3b': 'Vinho', '#b3261e': 'Vermelho', '#c0562b': 'Laranja', '#2f5d50': 'Verde', '#2f7a4f': 'Verde-folha', '#8a5a1c': 'Ocre', '#5b3f7a': 'Roxo',
  '#ffe066': 'Amarelo', '#ffc46b': 'Laranja-claro', '#9be7a1': 'Verde-claro', '#9ad0ff': 'Azul-claro', '#ffb3c7': 'Rosa', '#d4b3ff': 'Lilás',
};
const SUBJECTS = [...new Set(mockTopics.map((t) => t.subject))].sort((a, b) => a.localeCompare(b, 'pt-BR'));

export default function Cadernos() {
  const store = useNotebooks();
  // Fica na raiz: a capa é gerada depois que o caderno já abriu no editor.
  const cover = useCoverIllustration(store);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = store.notebooks.find((n) => n.id === openId) ?? null;

  return (
    <main className="ni-main cadernos" aria-labelledby="cadernos-title">
      {store.warning && <p className="cadernos-warning" role="status">{store.warning}</p>}
      {open
        ? <NotebookEditor notebook={open} onSave={store.save} addAsset={store.addAsset} loadAsset={store.loadAsset} onClose={() => { void store.flush(); setOpenId(null); }} />
        : <Library store={store} onOpen={setOpenId} cover={cover} />}
    </main>
  );
}

// ---------------- Biblioteca ----------------

function Library({ store, onOpen, cover }: { store: ReturnType<typeof useNotebooks>; onOpen: (id: string) => void; cover: ReturnType<typeof useCoverIllustration> }) {
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [coverColor, setCover] = useState<string>(COVERS[0]);
  const [paper, setPaper] = useState<PaperKind>('pautado');
  const [tone, setTone] = useState<PaperTone>('creme');
  const [hasCover, setHasCover] = useState(true);
  const [pane, setPane] = useState<'capa' | 'papel'>('papel');
  const [menu, setMenu] = useState(false);
  const [importing, setImporting] = useState<string | null>(null);
  const pdfInput = useRef<HTMLInputElement>(null);
  const [queryText, setQueryText] = useState('');
  const [filter, setFilter] = useState('');
  const [renaming, setRenaming] = useState<string | null>(null);
  const [illustrated, setIllustrated] = useState(true);

  const visible = useMemo(() => store.notebooks
    .filter((n) => !filter || n.subject === filter)
    .filter((n) => !queryText.trim() || n.title.toLocaleLowerCase('pt-BR').includes(queryText.trim().toLocaleLowerCase('pt-BR'))),
  [store.notebooks, filter, queryText]);
  const usedSubjects = useMemo(() => [...new Set(store.notebooks.map((n) => n.subject).filter(Boolean))].sort(), [store.notebooks]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const nb = createNotebook({ title, subject, cover: coverColor, hasCover, paper, tone });
    store.save(nb);
    setCreating(false); setTitle('');
    // A ilustração demora até dois minutos: o caderno abre já, e a capa
    // chega à biblioteca quando ficar pronta.
    if (hasCover && subject && illustrated && cover.enabled) void cover.draw(nb);
    onOpen(nb.id);
  };
  // Nota rápida: abre direto numa folha pautada, sem passar pelo formulário.
  const quickNote = () => {
    setMenu(false);
    const nb = createNotebook({ title: `Nota rápida ${new Date().toLocaleDateString('pt-BR')}`, hasCover: false });
    store.save(nb);
    onOpen(nb.id);
  };
  // Cada folha do PDF vira uma página com a imagem por baixo da tinta: dá
  // para escrever, grifar e apagar a anotação sem tocar no original.
  const importPdf = async (file: File) => {
    setMenu(false);
    setImporting('Abrindo o PDF…');
    try {
      const shell = createNotebook({ title: file.name.replace(/\.pdf$/i, '') || 'PDF importado', paper: 'liso', tone: 'branco' });
      const result = await pdfFileToAssets(file, (done, total) => setImporting(`Preparando página ${done} de ${total}…`));
      if (!result.pages.length) { window.alert('Não consegui ler esse PDF.'); return; }
      const now = new Date().toISOString();
      const pages = [];
      for (const pg of result.pages) {
        const background = await store.addAsset(shell.id, pg.data);
        pages.push({ ...createPage('liso', now, undefined, 'branco'), background });
      }
      store.save({ ...shell, pages, updatedAt: now });
      if (result.truncated) window.alert(`O PDF tem ${result.total} páginas; importei as ${PDF_PAGE_LIMIT} primeiras.`);
      onOpen(shell.id);
    } catch {
      window.alert('Não consegui ler esse PDF. Se ele tiver senha, remova a proteção e tente de novo.');
    } finally {
      setImporting(null);
    }
  };
  const groups = useMemo(() => {
    const out = new Map<PaperGroup, typeof PAPERS>();
    for (const p of PAPERS) out.set(p.group, [...(out.get(p.group) ?? []), p]);
    return [...out];
  }, []);

  return (
    <>
      <header className="cadernos-head">
        <div>
          <h1 id="cadernos-title" className="text-2xl font-semibold">Cadernos</h1>
          <p className="cadernos-lede">Escreva à mão com caneta, marca-texto e laço, em papel pautado, quadriculado, pontilhado, Cornell, jurídico ou de planejamento.</p>
        </div>
        <div className="cadernos-new-wrap">
          <button type="button" className="cadernos-primary" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-haspopup="menu">
            <Plus size={18} aria-hidden="true" /> Novo
          </button>
          {menu && (
            <div className="ni-panel cadernos-menu" role="menu">
              <button type="button" role="menuitem" onClick={() => { setMenu(false); setCreating(true); }}>
                <BookPlus size={18} aria-hidden="true" /> Novo caderno
              </button>
              <button type="button" role="menuitem" onClick={quickNote}>
                <PenLine size={18} aria-hidden="true" /> Nota rápida
              </button>
              <button type="button" role="menuitem" onClick={() => pdfInput.current?.click()}>
                <FileUp size={18} aria-hidden="true" /> Importar PDF
              </button>
            </div>
          )}
          <input ref={pdfInput} type="file" accept="application/pdf,.pdf" hidden aria-label="Escolher PDF"
            onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void importPdf(f); }} />
        </div>
      </header>

      {importing && <p className="cadernos-busy" role="status">{importing}</p>}
      {cover.error && <p className="cadernos-busy" role="alert">{cover.error}</p>}

      {creating && (
        <div className="cadernos-backdrop" onClick={(e) => { if (e.target === e.currentTarget) setCreating(false); }}>
          <form className="ni-panel cadernos-dialog" role="dialog" aria-modal="true" aria-labelledby="cadernos-dialog-title" onSubmit={submit}
            onKeyDown={(e) => { if (e.key === 'Escape') setCreating(false); }}>
            <div className="cadernos-dialog-bar">
              <button type="button" className="cadernos-round" onClick={() => setCreating(false)} aria-label="Fechar"><X size={18} aria-hidden="true" /></button>
              <h2 id="cadernos-dialog-title">Novo caderno</h2>
              <button type="submit" className="cadernos-round is-primary" aria-label="Criar e abrir"><Check size={18} aria-hidden="true" /></button>
            </div>

            <div className="cadernos-dialog-top">
              <div className="cadernos-previews" role="tablist" aria-label="O que escolher">
                <button type="button" role="tab" aria-selected={pane === 'capa'} className="cadernos-preview" onClick={() => setPane('capa')}>
                  <span className="cadernos-preview-kicker">Capa</span>
                  {hasCover
                    ? <span className="cadernos-preview-cover" style={{ ['--cover' as string]: coverColor }}>
                        {subject && <img className="cadernos-cover-art" src={standardNotebookCover({ id: '', title, subject }) ?? undefined} alt="" />}
                        <span>{title.trim() || 'Caderno sem título'}</span>
                      </span>
                    : <span className="cadernos-preview-none">Sem capa</span>}
                </button>
                <button type="button" role="tab" aria-selected={pane === 'papel'} className="cadernos-preview" onClick={() => setPane('papel')}>
                  <span className="cadernos-preview-kicker">Papel</span>
                  <PaperPreview kind={paper} tone={tone} />
                  <span className="cadernos-preview-name">{PAPERS.find((p) => p.id === paper)?.label}</span>
                </button>
              </div>

              <div className="cadernos-fields">
                <label>Título<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Caderno sem título" autoFocus /></label>
                <label>Matéria
                  <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                    <option value="">Sem matéria</option>
                    {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label className="cadernos-switch">
                  <span>Capa</span>
                  <input type="checkbox" role="switch" checked={hasCover} onChange={(e) => setHasCover(e.target.checked)} />
                  {/* Trilho desenhado num span: o tema força fundo em todo input da área do app. */}
                  <span className="cadernos-switch-track" aria-hidden="true" />
                </label>
                <fieldset className="cadernos-tones">
                  <legend>Cor da folha</legend>
                  {TONES.map((t) => (
                    <label key={t.id} className="cadernos-tone">
                      <input type="radio" name="tom" value={t.id} checked={tone === t.id} onChange={() => setTone(t.id)} />
                      <span className="cadernos-tone-chip" style={{ background: t.fill }} />
                      {t.label}
                    </label>
                  ))}
                </fieldset>
              </div>
            </div>

            <div className="cadernos-dialog-body">
              {pane === 'capa' ? (<>
                <fieldset className="cadernos-section">
                  <legend>Ilustração</legend>
                  {!subject ? <p className="cadernos-note">Escolha a matéria para a capa ganhar ilustração, como nas capas dos PDFs.</p>
                    : cover.enabled ? (
                      <label className="cadernos-switch">
                        <span>Gerar ilustração para “{title.trim() || subject}”</span>
                        <input type="checkbox" role="switch" checked={illustrated} onChange={(e) => setIllustrated(e.target.checked)} />
                        <span className="cadernos-switch-track" aria-hidden="true" />
                      </label>
                    ) : <p className="cadernos-note">O serviço de ilustração não está disponível agora; a capa usa a arte padrão de {subject}.</p>}
                </fieldset>
                <fieldset className="cadernos-section">
                  <legend>Cor da lombada</legend>
                  <div className="cadernos-cover-grid">
                    {COVERS.map((c) => (
                      <label key={c} className="cadernos-cover-option">
                        <input type="radio" name="capa" value={c} checked={hasCover && coverColor === c} onChange={() => { setCover(c); setHasCover(true); }} />
                        <span className="cadernos-preview-cover" style={{ ['--cover' as string]: c }} />
                        <span className="sr-only">Capa {INK_NAMES[c] ?? c}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                </>
              ) : groups.map(([group, items]) => (
                <fieldset key={group} className="cadernos-section">
                  <legend>{group}</legend>
                  <div className="cadernos-paper-grid">
                    {items.map((p) => (
                      <label key={p.id} className="cadernos-paper-option">
                        <input type="radio" name="papel" value={p.id} checked={paper === p.id} onChange={() => setPaper(p.id)} />
                        <PaperPreview kind={p.id} tone={tone} />
                        <span>{p.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
          </form>
        </div>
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
          <div className="ni-panel cadernos-empty flex-wrap">
            <NotebookTabs size={28} aria-hidden="true" />
            <p>Você ainda não tem cadernos. Crie o primeiro para anotar aulas, resolver exercícios à mão ou montar mapas.</p>
            <button type="button" className="cadernos-primary" onClick={() => setCreating(true)}>
              <BookPlus size={18} aria-hidden="true" /> Criar caderno
            </button>
          </div>
        ) : (
          <ul className="cadernos-grid" aria-label="Seus cadernos">
            {visible.map((nb) => {
              const stats = notebookStats(nb);
              return (
                <li key={nb.id} className="cadernos-card">
                  <button type="button" className={`cadernos-cover${nb.hasCover ? '' : ' is-bare'}`} style={{ ['--cover' as string]: nb.cover }} onClick={() => onOpen(nb.id)} aria-label={`Abrir ${nb.title}`}>
                    {nb.hasCover && <CoverArt nb={nb} load={store.loadAsset} />}
                    {nb.hasCover && <span className="cadernos-cover-label">{nb.title}</span>}
                    {!(nb.hasCover && (nb.coverArt || nb.subject)) && <PageThumb page={nb.pages[0]} nbId={nb.id} load={store.loadAsset} />}
                    {cover.drawing.has(nb.id) && <span className="cadernos-cover-busy" role="status">Desenhando a capa…</span>}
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
                    {cover.enabled && nb.hasCover && nb.subject && (
                      <button type="button" className="cadernos-ghost" disabled={cover.drawing.has(nb.id)} onClick={() => void cover.draw(nb)}>
                        {nb.coverArt ? 'Nova capa' : 'Ilustrar capa'}
                      </button>
                    )}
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

// ---------------- Capa ilustrada ----------------

/**
 * Mesmo serviço e mesmo contrato das capas de PDF (DeepeningPdf): a rota
 * responde se está habilitada no GET e devolve um PNG em data URL no POST.
 * O PNG de 1024×1536 passa de 2 MB; recomprimido como as fotos coladas, cabe
 * num documento do Firestore e sincroniza como qualquer outro asset.
 */
function useCoverIllustration(store: ReturnType<typeof useNotebooks>) {
  const { user } = useAuth();
  const [enabled, setEnabled] = useState(false);
  const [drawing, setDrawing] = useState<Set<string>>(() => new Set());
  const [error, setError] = useState('');
  const latest = useRef(store);
  latest.current = store;
  useEffect(() => {
    setEnabled(false);
    if (!user) return;
    const controller = new AbortController();
    void (async () => {
      try {
        const response = await fetch(apiUrl('/api/cover-illustrations'), { headers: await authHeaders(), signal: controller.signal });
        const data = response.ok ? await response.json() : {};
        if (!controller.signal.aborted) setEnabled(data.enabled === true);
      } catch { /* Sem o serviço, a capa fica com a arte padrão da matéria. */ }
    })();
    return () => controller.abort();
  }, [user?.uid]);
  const draw = useCallback(async (nb: Notebook) => {
    setDrawing((d) => new Set(d).add(nb.id));
    setError('');
    try {
      const response = await fetch(apiUrl('/api/cover-illustrations'), {
        method: 'POST', headers: { ...(await authHeaders()), 'Content-Type': 'application/json' },
        // Edição nova a cada pedido: o servidor exige UUID (o id nb_… dava 400)
        // e "Nova capa" precisa de outra cena, não da mesma.
        body: JSON.stringify({ ...notebookCoverContext(nb), edition: crypto.randomUUID() }), signal: AbortSignal.timeout(160_000),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(response.status === 429 ? 'O limite de capas foi atingido. Tente de novo em alguns minutos.' : 'O serviço de ilustração falhou.');
      if (typeof data.dataUrl !== 'string' || data.dataUrl.length > 8_388_640 || !COVER_PNG.test(data.dataUrl)) throw new Error('A ilustração recebida é inválida.');
      const blob = await (await fetch(data.dataUrl)).blob();
      const asset = await imageFileToAsset(new File([blob], 'capa.png', { type: 'image/png' }), 1100);
      if (!asset) throw new Error('Não consegui guardar a ilustração.');
      const id = await latest.current.addAsset(nb.id, asset.data);
      latest.current.setCoverArt(nb.id, id);
    } catch (failure) {
      setError(`Capa de “${nb.title}”: ${failure instanceof Error && failure.name === 'Error' ? failure.message : 'a ilustração não ficou pronta a tempo.'} A capa segue com a arte padrão da matéria.`);
    } finally {
      setDrawing((d) => { const next = new Set(d); next.delete(nb.id); return next; });
    }
  }, []);
  return { enabled, drawing, error, draw };
}

function CoverArt({ nb, load }: { nb: Notebook; load: AssetLoader }) {
  const [art, setArt] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    setArt(null);
    if (nb.coverArt) void load(nb.id, nb.coverArt).then((d) => { if (live) setArt(d); });
    return () => { live = false; };
  }, [nb.id, nb.coverArt, load]);
  const src = art ?? standardNotebookCover(nb);
  return src ? <img className="cadernos-cover-art" src={src} alt="" /> : null;
}

// ---------------- Papel e página ----------------

function Paper({ kind, tone = 'creme' }: { kind: PaperKind; tone?: PaperTone }) {
  const t = TONES.find((x) => x.id === tone) ?? TONES[0];
  const lines: React.ReactNode[] = [];
  const hline = (y: number, key: string, x1 = 0, x2 = PAGE_WIDTH, color = t.line, w = 1) =>
    lines.push(<line key={key} x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={w} />);
  const vline = (x: number, key: string, y1 = 0, y2 = PAGE_HEIGHT, color = t.margin, w = 1.4) =>
    lines.push(<line key={key} x1={x} x2={x} y1={y1} y2={y2} stroke={color} strokeWidth={w} />);
  const ruled = (gap: number, top = 120) => { for (let y = top; y < PAGE_HEIGHT - 40; y += gap) hline(y, `h${y}`); };
  switch (kind) {
    case 'pautado': ruled(32); vline(96, 'm'); break;
    case 'pautado-largo': ruled(44); vline(96, 'm'); break;
    case 'cornell': ruled(32); vline(240, 'm', 0, PAGE_HEIGHT - 220); hline(PAGE_HEIGHT - 220, 'sum', 0, PAGE_WIDTH, t.margin, 1.4); break;
    // Jurídico: margem dupla e pauta larga, como o bloco de advogado.
    case 'juridico': ruled(36, 132); vline(110, 'm1'); vline(116, 'm2'); hline(96, 'top', 0, PAGE_WIDTH, t.margin, 1.4); break;
    case 'duas-colunas': ruled(32); vline(PAGE_WIDTH / 2, 'c'); break;
    case 'tres-colunas': ruled(32); vline(PAGE_WIDTH / 3, 'c1'); vline((2 * PAGE_WIDTH) / 3, 'c2'); break;
    case 'tarefas':
      for (let y = 140; y < PAGE_HEIGHT - 60; y += 48) {
        lines.push(<rect key={`b${y}`} x={60} y={y - 24} width={20} height={20} rx={4} fill="none" stroke={t.dot} strokeWidth={1.4} />);
        hline(y, `h${y}`, 96, PAGE_WIDTH - 50);
      }
      break;
    case 'semana': {
      const h = (PAGE_HEIGHT - 120) / 4;
      for (let i = 0; i <= 4; i++) hline(80 + i * h, `s${i}`, 40, PAGE_WIDTH - 40, t.dot, 1.2);
      vline(PAGE_WIDTH / 2, 'mid', 80, PAGE_HEIGHT - 40, t.dot, 1.2);
      ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo', 'Notas'].forEach((d, i) => lines.push(
        <text key={d} x={(i % 2 ? PAGE_WIDTH / 2 : 40) + 12} y={80 + Math.floor(i / 2) * h + 26} fontSize={16} fill={t.dot}>{d}</text>));
      break;
    }
    case 'quadriculado':
      for (let x = 20; x < PAGE_WIDTH; x += 24) vline(x, `v${x}`, 0, PAGE_HEIGHT, t.line, 0.6);
      for (let y = 20; y < PAGE_HEIGHT; y += 24) hline(y, `h${y}`, 0, PAGE_WIDTH, t.line, 0.6);
      break;
    case 'pontilhado':
      for (let x = 20; x < PAGE_WIDTH; x += 24) for (let y = 20; y < PAGE_HEIGHT; y += 24) lines.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={1.1} fill={t.dot} />);
      break;
    default: break;
  }
  return <g aria-hidden="true"><rect width={PAGE_WIDTH} height={PAGE_HEIGHT} fill={t.fill} />{lines}</g>;
}

function PaperPreview({ kind, tone }: { kind: PaperKind; tone: PaperTone }) {
  return <svg className="cadernos-paper-preview" viewBox={`0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}`} aria-hidden="true"><Paper kind={kind} tone={tone} /></svg>;
}

function Ink({ strokes, selected }: { strokes: Stroke[]; selected?: ReadonlySet<string> }) {
  // Marca-texto embaixo da caneta, como na folha de verdade: senão o amarelo
  // cobre a letra escrita antes dele.
  const ordered = [...strokes.filter((s) => s.tool === 'highlighter'), ...strokes.filter((s) => s.tool === 'pen')];
  return (
    <g>
      {ordered.map((s) => (
        <g key={s.id} className={selected?.has(s.id) ? 'cadernos-selected' : undefined}>
          {strokePieces(s).map((piece, i) => (
            <path key={i} d={piece.d} opacity={piece.opacity}
              fill={piece.mode === 'fill' ? s.color : 'none'}
              stroke={piece.mode === 'stroke' ? s.color : undefined} strokeWidth={piece.width}
              strokeDasharray={piece.dash} strokeLinecap="round" strokeLinejoin="round"
              filter={piece.filter ? `url(#cad-${piece.filter})` : undefined}
              style={piece.blend ? { mixBlendMode: piece.blend } : undefined} />
          ))}
        </g>
      ))}
    </g>
  );
}

/**
 * Texturas das pontas. Ficam dentro de cada SVG, e não num SVG global, para
 * a exportação PNG (que serializa só a página) levar a textura junto.
 */
function InkDefs() {
  return (
    <defs>
      <filter id="cad-grain" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={3} result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.3" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" />
      </filter>
      <filter id="cad-wax" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={2} seed={7} result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" />
      </filter>
      <filter id="cad-bleed" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={11} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={6} result="d" />
        <feGaussianBlur in="d" stdDeviation={1.2} />
      </filter>
    </defs>
  );
}

/**
 * Caneta em pé, como no estojo do Notas+: corpo claro, anel e ponta na cor
 * da tinta. O formato da ponta diz o tipo (bico, grafite, chanfro).
 */
type DockPos = 'bottom' | 'top' | 'left' | 'right' | 'float';
interface DockPlace { pos: DockPos; x: number; y: number }
const DOCK_KEY = 'crivo-dock-v1';
const DOCK_LABELS: Record<DockPos, string> = { bottom: 'Embaixo', top: 'Em cima', left: 'À esquerda', right: 'À direita', float: 'Flutuando (arraste)' };
function readDock(): DockPlace {
  try {
    const v = JSON.parse(localStorage.getItem(DOCK_KEY) ?? 'null') as Partial<DockPlace> | null;
    if (v && typeof v.pos === 'string' && v.pos in DOCK_LABELS) return { pos: v.pos as DockPos, x: Number(v.x) || 40, y: Number(v.y) || 120 };
  } catch { /* valor estragado: volta ao padrão */ }
  return { pos: 'bottom', x: 40, y: 120 };
}

function PenNib({ preset }: { preset: Pick<PenPreset, 'tool' | 'style' | 'color'> }) {
  // Desenhada a partir do dock do Notas+ que a estudante gravou: corpo branco
  // cilíndrico (degradê nas bordas), ponta própria de cada tipo e uma faixa
  // na cor da tinta. O pé fica cortado pela borda do dock, como lá.
  const c = preset.color;
  const style = preset.style;
  const marker = preset.tool === 'highlighter';
  const metal = 'url(#cad-nib-metal)';
  const body = marker ? c : 'url(#cad-nib-body)';
  let tip: ReactNode;
  let mark: ReactNode = null;
  if (marker) {
    tip = <><path d="M7 26 L7 15 L12 7 L21 9 L21 26 Z" fill={c} /><path d="M7 15 L12 7 L21 9 L21 13 Z" fill="#fff" opacity={0.35} /></>;
  } else if (style === 'fountain' || style === 'calligraphy') {
    tip = <><path d="M7 26 Q7 14 14 3 Q21 14 21 26 Z" fill={metal} /><path d="M14 5 L14 17" stroke="#222" strokeWidth={0.9} /><circle cx={14} cy={18} r={1.3} fill="#222" /></>;
    if (style === 'calligraphy') mark = <text x={14} y={47} textAnchor="middle" fontSize={8} fontFamily="Inter, sans-serif" fill="#666">A</text>;
  } else if (style === 'pencil' || style === 'crayon') {
    tip = <><path d="M7 26 L14 5 L21 26 Z" fill="url(#cad-nib-body)" stroke="rgba(0,0,0,.08)" strokeWidth={0.5} /><path d="M11.6 12 L14 5 L16.4 12 Z" fill={c} /></>;
  } else if (style === 'monoline' || style === 'dotted') {
    tip = <><rect x={13.4} y={2} width={1.2} height={9} fill="#333" /><path d="M10 26 L10 14 L12 11 L16 11 L18 14 L18 26 Z" fill={metal} /><rect x={7} y={22} width={14} height={4} fill="url(#cad-nib-body)" /></>;
  } else if (style === 'brush' || style === 'watercolor') {
    tip = <><path d="M8 26 Q9 12 14 3 Q19 12 20 26 Z" fill={c} /><path d="M7 26 L21 26 L20 22 L8 22 Z" fill={metal} /></>;
  } else if (style === 'dashed' || style === 'wavy' || style === 'double' || style === 'triple') {
    tip = <path d="M7 26 L7 14 Q7 8 10 6 L18 6 Q21 8 21 14 L21 26 Z" fill={c} />;
  } else {
    tip = <><path d="M7 26 Q8 16 14 6 Q20 16 21 26 Z" fill="url(#cad-nib-body)" stroke="rgba(0,0,0,.08)" strokeWidth={0.5} /><path d="M12 10 L14 4 L16 10 Z" fill="#222" /></>;
  }
  if (style === 'wavy') mark = <path d="M9 44 q2.5 -3 5 0 t5 0" stroke="#222" strokeWidth={1.1} fill="none" />;
  if (style === 'dashed') mark = <path d="M9 44 H19" stroke={c} strokeWidth={1.3} strokeDasharray="2.2 1.6" />;
  if (style === 'double' || style === 'triple') mark = <path d="M9 42 H19 M9 45 H19" stroke={c} strokeWidth={1} />;
  if (style === 'dotted') mark = <path d="M9 44 H19" stroke={c} strokeWidth={1.6} strokeDasharray="0.1 2.4" strokeLinecap="round" />;
  return (
    <svg className="cad-nib" viewBox="0 0 28 64" aria-hidden="true">
      <defs>
        <linearGradient id="cad-nib-body" x1="0" x2="1">
          <stop offset="0" stopColor="#d9d9dc" /><stop offset=".28" stopColor="#ffffff" /><stop offset=".7" stopColor="#f6f6f7" /><stop offset="1" stopColor="#cfcfd3" />
        </linearGradient>
        <linearGradient id="cad-nib-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#8d8f94" /><stop offset=".35" stopColor="#e9eaec" /><stop offset=".65" stopColor="#b9bbbf" /><stop offset="1" stopColor="#77797e" />
        </linearGradient>
        <linearGradient id="cad-nib-shade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".16" /><stop offset=".3" stopColor="#000" stopOpacity="0" /><stop offset=".75" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <rect x={7} y={25} width={14} height={39} fill={body} />
      {marker && <rect x={7} y={25} width={14} height={39} fill="url(#cad-nib-shade)" />}
      {tip}
      {!marker && <rect x={7} y={32} width={14} height={3.2} fill={c} />}
      {mark}
    </svg>
  );
}

/** Desenho miniatura da ponta, para a barra e a caixa de canetas. */
function PenSwatch({ preset }: { preset: Pick<PenPreset, 'tool' | 'style' | 'color' | 'width'> }) {
  const pts: number[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push(6 + t * 52, 16 + Math.sin(t * Math.PI * 1.6) * 6, 0.25 + 0.7 * Math.sin(t * Math.PI));
  }
  const width = preset.tool === 'highlighter' ? 10 : Math.min(6, Math.max(1.6, preset.width * 0.9));
  return (
    <svg className="cadernos-swatch" viewBox="0 0 64 32" aria-hidden="true">
      <InkDefs />
      <Ink strokes={[{ id: 'sw', tool: preset.tool, style: preset.style, color: preset.color, width, points: pts }]} />
    </svg>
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

function PageThumb({ page, nbId, load }: { page: NotebookPage; nbId: string; load?: AssetLoader }) {
  return (
    <svg className="cadernos-thumb" viewBox={`0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}`} aria-hidden="true">
      <InkDefs /><Paper kind={page.paper} tone={page.tone} /><Media page={page} nbId={nbId} load={load} /><Ink strokes={page.strokes} /><Texts texts={page.texts} />
    </svg>
  );
}

// ---------------- Editor ----------------

type Snapshot = { strokes: Stroke[]; texts: TextBox[]; images?: ImageItem[] };

function NotebookEditor({ notebook, onSave, onClose, addAsset, loadAsset }: {
  notebook: Notebook; onSave: (nb: Notebook, pages?: string[]) => void; onClose: () => void;
  addAsset: (nbId: string, data: string) => Promise<string>; loadAsset: AssetLoader;
}) {
  const [pageIndex, setPageIndex] = useState(0);
  const page = notebook.pages[Math.min(pageIndex, notebook.pages.length - 1)];
  const [tool, setTool] = useState<Tool>('pen');
  // Na folha escura, a caneta começa branca: preto sobre escuro não aparece.
  const [inkColor, setInkColor] = useState(notebook.pages[0]?.tone === 'escuro' ? '#f2f2f2' : INKS[0]);
  const [hlColor, setHlColor] = useState(HIGHLIGHTS[0]);
  const [penWidth, setPenWidth] = useState(2.6);
  const [hlWidth, setHlWidth] = useState(18);
  const [penStyle, setPenStyle] = useState<PenStyle>('fountain');
  const [hlStyle, setHlStyle] = useState<PenStyle>('marker');
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [kitIds, setKitIds] = useState<string[]>(() => {
    try { return parseKit(JSON.parse(localStorage.getItem(KIT_KEY) ?? 'null')); } catch { return [...DEFAULT_KIT_IDS]; }
  });
  const [kitOpen, setKitOpen] = useState(false);
  // Como no Notas+: tocar de novo na caneta ativa abre cor e espessura; a
  // faixa fixa por cima do dock foi achada poluída.
  const [penMenu, setPenMenu] = useState(false);
  // Lugar das ferramentas, como no Notas+: preso a uma borda ou flutuando
  // onde a estudante arrastar. Guardado no aparelho, vale para todo caderno.
  const [dock, setDock] = useState<DockPlace>(() => readDock());
  // Pinça do trackpad chega como roda com Ctrl. O onWheel do React é passivo
  // e não deixa cancelar o zoom da página inteira, por isso o ouvinte nativo.
  useEffect(() => {
    const w = wrapRef.current;
    if (!w) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      setZoom((z) => Math.min(4, Math.max(0.5, +(z * Math.exp(-e.deltaY / 300)).toFixed(3))));
    };
    w.addEventListener('wheel', onWheel, { passive: false });
    return () => w.removeEventListener('wheel', onWheel);
  });
  const saveDock = (next: DockPlace) => { setDock(next); try { localStorage.setItem(DOCK_KEY, JSON.stringify(next)); } catch { /* só nesta sessão */ } };
  // Posição flutuante gravada num aparelho girado ou numa janela maior pode
  // cair fora da tela, levando junto a alça de arrastar: a tela grampeia ao
  // mostrar e de novo a cada mudança de tamanho, sem perder o lugar escolhido.
  const [viewport, setViewport] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const dockDrag = useRef<{ id: number; dx: number; dy: number; w: number; h: number } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [penHintSeen, setPenHintSeen] = useState(false);
  const kitOpener = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(1);
  const [penOnly, setPenOnly] = useState(false);
  // Rejeição da palma automática: a primeira vez que a caneta encosta, o dedo
  // deixa de riscar (rola e dá zoom). Antes só "Só caneta" fazia isso, e quem
  // não ligava escrevia com o rabisco da mão apoiada junto.
  const [penSeen, setPenSeen] = useState(false);
  const penDown = useRef(false);
  const penAt = useRef(0);
  const touches = useRef(new Set<number>());
  const finger = useRef<{ id: number; x: number; y: number } | null>(null);
  // Pinça de dois dedos. A folha usa touch-action: none (senão a palma rolava
  // a página), e isso desliga também o zoom nativo: a pinça é feita aqui.
  const tpos = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d0: number; z0: number; mx: number; my: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  // Rolagem pelo dedo feita aqui, não pelo navegador: veja touchMayScroll.
  const scrollBy = (dx: number, dy: number) => {
    const w = wrapRef.current;
    if (w && w.scrollHeight > w.clientHeight + 1) w.scrollBy(dx, dy);
    else window.scrollBy(dx, dy);
  };
  const [laser, setLaser] = useState<number[][]>([]);
  const [crivoOpen, setCrivoOpen] = useState(false);
  const [capture, setCapture] = useState<CaptureRequest | null>(null);
  const laserTimer = useRef<number | undefined>(undefined);
  const [selection, setSelection] = useState<Set<string>>(new Set());
  const [activeText, setActiveText] = useState<string | null>(null);
  const history = useRef(new Map<string, { undo: Snapshot[]; redo: Snapshot[] }>());
  const [, bump] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const live = useRef<{ kind: Tool; points: number[]; pointerId: number; pointerType?: string; start?: [number, number]; base?: Snapshot; moved?: boolean; imageMode?: 'move' | 'resize' } | null>(null);
  const [liveStroke, setLiveStroke] = useState<Stroke | null>(null);
  const [lassoPath, setLassoPath] = useState<number[] | null>(null);
  const [draft, setDraft] = useState<Snapshot | null>(null);
  const shown: Snapshot = draft ?? { strokes: page.strokes, texts: page.texts, images: page.images };
  const shownImages = shown.images ?? page.images;
  const [pickedImage, setPickedImage] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const imageInput = useRef<HTMLInputElement>(null);

  useEffect(() => { setSelection(new Set()); setActiveText(null); setDraft(null); setPickedImage(null); }, [page.id]);

  const stack = () => {
    let h = history.current.get(page.id);
    if (!h) { h = { undo: [], redo: [] }; history.current.set(page.id, h); }
    return h;
  };

  const commit = useCallback((next: Snapshot, before: Snapshot = { strokes: page.strokes, texts: page.texts, images: page.images }) => {
    const h = stack();
    h.undo.push(before); if (h.undo.length > 80) h.undo.shift();
    h.redo = [];
    const now = new Date().toISOString();
    const pages = notebook.pages.map((p) => (p.id === page.id ? { ...p, ...next, updatedAt: now } : p));
    onSave({ ...notebook, pages, updatedAt: now }, [page.id]);
    bump((v) => v + 1);
  }, [notebook, page, onSave]);

  const commitRef = useRef(commit);
  commitRef.current = commit;
  const pageRef = useRef(page);
  pageRef.current = page;

  const restore = (from: 'undo' | 'redo') => {
    const h = stack();
    const snap = h[from].pop();
    if (!snap) return;
    h[from === 'undo' ? 'redo' : 'undo'].push({ strokes: page.strokes, texts: page.texts, images: page.images });
    const now = new Date().toISOString();
    onSave({ ...notebook, pages: notebook.pages.map((p) => (p.id === page.id ? { ...p, ...snap, updatedAt: now } : p)), updatedAt: now }, [page.id]);
    setSelection(new Set());
    bump((v) => v + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.('input, textarea, select')) return;
      // Com a caixa de canetas aberta, o teclado é dela: Delete e Ctrl+Z
      // apagavam a seleção da página por trás do diálogo.
      if (kitOpen) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); restore(e.shiftKey ? 'redo' : 'undo'); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && pickedImage) {
        e.preventDefault(); removePicked(); return;
      }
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
  const pressureOf = (e: React.PointerEvent) => inkPressure(e.pointerType, e.pressure);

  const selectionBox = useMemo(() => {
    const chosen = shown.strokes.filter((s) => selection.has(s.id));
    if (!chosen.length) return null;
    const b = chosen.map(strokeBounds).reduce((a, c) => ({ minX: Math.min(a.minX, c.minX), minY: Math.min(a.minY, c.minY), maxX: Math.max(a.maxX, c.maxX), maxY: Math.max(a.maxY, c.maxY) }));
    return b;
  }, [shown.strokes, selection]);

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (tool === 'hand') return;
    if (penMenu) setPenMenu(false);
    if (e.pointerType === 'touch') {
      touches.current.add(e.pointerId);
      tpos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (tpos.current.size === 2 && !penDown.current) {
        const [a, b] = [...tpos.current.values()];
        pinch.current = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: zoom, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
        finger.current = null;
        // O primeiro dedo pode ter começado um traço: a pinça o desfaz.
        if (live.current?.pointerId !== undefined && live.current.pointerId !== e.pointerId && touches.current.has(live.current.pointerId)) {
          live.current = null; setLiveStroke(null); setDraft(null); setLassoPath(null);
        }
        return;
      }
    }
    if (e.pointerType === 'pen') {
      if (!penSeen) setPenSeen(true);
      penDown.current = true;
      penAt.current = Date.now();
      finger.current = null;
      // A palma costuma encostar um instante antes da ponta: o traço que ela
      // começou é descartado quando a caneta chega.
      if (live.current && live.current.pointerType === 'touch') {
        live.current = null; setLiveStroke(null); setDraft(null); setLassoPath(null);
      }
    }
    if (!touchMayDraw({ penOnly, penSeen: penSeen || e.pointerType === 'pen', penDown: penDown.current }, e.nativeEvent)) {
      const others = touches.current.size - 1;
      if (others > 0) finger.current = null;
      else if (touchMayScroll({ penDown: penDown.current, msSincePen: Date.now() - penAt.current, otherTouches: others }, e.nativeEvent)) {
        finger.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }
      return;
    }
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const [x, y] = toPage(e);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const base = { strokes: page.strokes, texts: page.texts, images: page.images };
    if (tool === 'lasso') {
      // Alça de redimensionar da imagem escolhida, depois a própria imagem.
      const cur = page.images.find((m) => m.id === pickedImage);
      if (cur && Math.hypot(x - (cur.x + cur.w), y - (cur.y + cur.h)) < 28) {
        live.current = { kind: 'lasso', points: [], pointerId: e.pointerId, start: [x, y], base, imageMode: 'resize' };
        return;
      }
      const inStrokes = selectionBox && x >= selectionBox.minX && x <= selectionBox.maxX && y >= selectionBox.minY && y <= selectionBox.maxY;
      const hitImage = !inStrokes ? imageHit(page.images, x, y) : null;
      if (hitImage) {
        setSelection(new Set()); setPickedImage(hitImage.id);
        live.current = { kind: 'lasso', points: [], pointerId: e.pointerId, start: [x, y], base, imageMode: 'move' };
        return;
      }
      setPickedImage(null);
    }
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
    if (tool === 'lasso' || tool === 'capture') { setSelection(new Set()); setLassoPath([x, y]); }
    live.current = { kind: tool, points: [x, y, pressureOf(e)], pointerId: e.pointerId, base, pointerType: e.pointerType };
    if (tool === 'laser') {
      window.clearTimeout(laserTimer.current);
      setLaser((l) => [...l, [x, y]]);
      return;
    }
    if (tool === 'eraser') {
      const next = eraseAt(page.strokes, x, y, 10);
      if (next !== page.strokes) setDraft({ strokes: next, texts: page.texts });
    } else if (tool === 'pen' || tool === 'highlighter') {
      setLiveStroke(makeStroke(tool, [x, y, pressureOf(e)]));
    }
  };

  const makeStroke = (kind: 'pen' | 'highlighter', points: number[]): Stroke => {
    const style = kind === 'pen' ? penStyle : hlStyle;
    const stroke: Stroke = { id: newId('st'), tool: kind, color: kind === 'pen' ? inkColor : hlColor, width: kind === 'pen' ? penWidth : hlWidth, points };
    // Sem o campo quando é a ponta padrão: o Firestore recusa undefined, e o
    // traço fica igual ao que já existia antes do kit.
    if (style !== styleOf({ tool: kind })) stroke.style = style;
    return stroke;
  };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'pen') penAt.current = Date.now();
    if (e.pointerType === 'touch' && tpos.current.has(e.pointerId)) {
      tpos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const pc = pinch.current;
      if (pc && tpos.current.size >= 2) {
        const [a, b] = [...tpos.current.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        setZoom(Math.min(4, Math.max(0.5, +(pc.z0 * (d / pc.d0)).toFixed(3))));
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        scrollBy(pc.mx - mx, pc.my - my);
        pinch.current = { ...pc, mx, my };
        return;
      }
    }
    const f = finger.current;
    if (f && f.id === e.pointerId) {
      if (penDown.current) { finger.current = null; return; }
      scrollBy(f.x - e.clientX, f.y - e.clientY);
      finger.current = { id: f.id, x: e.clientX, y: e.clientY };
      return;
    }
    const cur = live.current;
    if (!cur || cur.pointerId !== e.pointerId) return;
    // Eventos agrupados: a caneta do iPad entrega 240 Hz, e só o último ponto
    // de cada quadro deixava a curva em segmentos retos.
    const events = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
    for (const ev of events.length ? events : [e.nativeEvent]) {
      const [x, y] = toPage(ev as unknown as React.PointerEvent);
      if (cur.imageMode && cur.start) {
        const dx = x - cur.start[0], dy = y - cur.start[1];
        const images = (cur.base!.images ?? []).map((m) => {
          if (m.id !== pickedImage) return m;
          if (cur.imageMode === 'move') return { ...m, x: Math.round(m.x + dx), y: Math.round(m.y + dy) };
          // Redimensiona pela largura e mantém a proporção: imagem esticada
          // em uma direção só deforma gráfico e foto de lousa.
          const w = Math.max(40, Math.round(m.w + dx));
          return { ...m, w, h: Math.round((w * m.h) / m.w) };
        });
        setDraft({ strokes: cur.base!.strokes, texts: cur.base!.texts, images });
      } else if (cur.kind === 'lasso' && cur.start) {
        const dx = x - cur.start[0], dy = y - cur.start[1];
        setDraft({ strokes: translateStrokes(cur.base!.strokes, selection, dx, dy), texts: cur.base!.texts });
      } else if (cur.kind === 'laser') {
        setLaser((l) => { const next = l.slice(); next[next.length - 1] = [...(next[next.length - 1] ?? []), x, y]; return next; });
      } else if (cur.kind === 'lasso' || cur.kind === 'capture') {
        cur.points.push(x, y, 0); setLassoPath((p) => [...(p ?? []), x, y]);
      } else if (cur.kind === 'eraser') {
        setDraft((d) => {
          const src = d ?? cur.base!;
          const next = eraseAt(src.strokes, x, y, 10);
          return next === src.strokes ? d : { strokes: next, texts: src.texts };
        });
      } else {
        const ev2 = ev as PointerEvent;
        cur.points.push(x, y, inkPressure(ev2.pointerType, ev2.pressure));
      }
    }
    if (cur.kind === 'pen' || cur.kind === 'highlighter') setLiveStroke((s) => (s ? { ...s, points: cur.points.slice() } : s));
  };

  const onUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'pen') { penDown.current = false; penAt.current = Date.now(); }
    touches.current.delete(e.pointerId);
    tpos.current.delete(e.pointerId);
    if (tpos.current.size < 2) pinch.current = null;
    if (finger.current?.id === e.pointerId) finger.current = null;
    const cur = live.current;
    if (!cur || cur.pointerId !== e.pointerId) return;
    live.current = null;
    if (cur.kind === 'capture') {
      setLassoPath(null);
      const xs = cur.points.filter((_, i) => i % 3 === 0), ys = cur.points.filter((_, i) => i % 3 === 1);
      const box = { x: Math.min(...xs) - 12, y: Math.min(...ys) - 12, w: Math.max(...xs) - Math.min(...xs) + 24, h: Math.max(...ys) - Math.min(...ys) + 24 };
      // Toque sem arrasto não é recorte: um quadrado de 24 px não tem o que ler.
      if (box.w < 40 || box.h < 30) return;
      void pageImage(box).then((image) => {
        if (!image) return;
        setCrivoOpen(true);
        setCapture({ image, nonce: Date.now() });
      });
      return;
    }
    if (cur.kind === 'laser') {
      // A caneta laser aponta, não escreve: o rastro some e nada é salvo.
      window.clearTimeout(laserTimer.current);
      laserTimer.current = window.setTimeout(() => setLaser([]), 1100);
      return;
    }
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
    } else if (cur.imageMode) {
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
    const p = createPage(page.paper, undefined, undefined, page.tone);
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
  const changeTone = (tone: PaperTone) => updatePages(notebook.pages.map((p) => (p.id === page.id ? { ...p, tone } : p)), [page.id], pageIndex);
  const changePaper = (kind: PaperKind) => updatePages(notebook.pages.map((p) => (p.id === page.id ? { ...p, paper: kind } : p)), [page.id], pageIndex);

  const removePicked = () => {
    commit({ strokes: page.strokes, texts: page.texts, images: page.images.filter((m) => m.id !== pickedImage) });
    setPickedImage(null);
  };
  const insertImage = async (file: File) => {
    setBusy('Preparando a imagem…');
    try {
      const out = await imageFileToAsset(file);
      if (!out) { window.alert('Não consegui abrir essa imagem. Tente um arquivo JPG, PNG ou WebP.'); return; }
      const asset = await addAsset(notebook.id, out.data);
      const size = fitInto(out.w, out.h, PAGE_WIDTH * 0.7, PAGE_HEIGHT * 0.5);
      const item: ImageItem = { id: newId('im'), asset, x: Math.round((PAGE_WIDTH - size.w) / 2), y: Math.round((PAGE_HEIGHT - size.h) / 3), ...size };
      // Decodificar e guardar a imagem leva tempo, e a escrita continua
      // liberada enquanto isso: o commit e a página capturados antes dos
      // awaits refariam o caderno a partir de uma cópia antiga e apagariam o
      // que foi feito no meio. Por isso a inserção usa o estado mais recente.
      const cur = pageRef.current;
      commitRef.current({ strokes: cur.strokes, texts: cur.texts, images: [...cur.images, item] });
      setTool('lasso'); setSelection(new Set()); setPickedImage(item.id);
    } finally {
      setBusy(null);
    }
  };

  /**
   * Foto da página (ou de um recorte) em JPEG para o CRIVO ler. Mesmo
   * caminho da exportação PNG, sem as marcas de seleção, em escala 1: a letra
   * fica legível e o pedido cabe no limite da rota (2 MB).
   */
  const pageImage = (region?: { x: number; y: number; w: number; h: number }) => new Promise<string | null>((resolve) => {
    const svg = svgRef.current;
    if (!svg) { resolve(null); return; }
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('width', String(PAGE_WIDTH)); clone.setAttribute('height', String(PAGE_HEIGHT));
    clone.querySelectorAll('.cadernos-overlay').forEach((n) => n.remove());
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => {
      const r = region
        ? { x: Math.max(0, region.x), y: Math.max(0, region.y), w: Math.min(PAGE_WIDTH, region.w), h: Math.min(PAGE_HEIGHT, region.h) }
        : { x: 0, y: 0, w: PAGE_WIDTH, h: PAGE_HEIGHT };
      // Recorte pequeno é ampliado: a IA lê melhor letra grande.
      const scale = region ? Math.min(3, Math.max(1, 600 / Math.max(r.w, r.h))) : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(r.w * scale); canvas.height = Math.round(r.h * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) { URL.revokeObjectURL(url); resolve(null); return; }
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, r.x, r.y, r.w, r.h, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });

  const addCards = (drafts: NotebookCardDraft[]) => {
    const now = new Date().toISOString();
    const fresh = drafts.map((d) => ({ id: newId('nbc'), front: d.front, back: d.back, pageId: page.id, createdAt: now }));
    const cards = [...(notebook.cards ?? []), ...fresh].slice(-NOTEBOOK_CARD_LIMIT);
    onSave({ ...notebook, cards, updatedAt: now }, []);
  };

  /** Notas do CRIVO numa página nova (ou mais, se não couberem numa). */
  const insertNotes = (notes: NotebookNotes) => {
    const style = { title: { size: 28, gap: 46 }, heading: { size: 22, gap: 38 }, point: { size: 18, gap: 30 }, review: { size: 18, gap: 30 } } as const;
    const ink = page.tone === 'escuro' ? '#f2f2f2' : '#1f1f1f';
    const accent = page.tone === 'escuro' ? '#9ad0ff' : '#2c4a7a';
    const fresh: NotebookPage[] = [];
    let cur = createPage(page.paper, undefined, undefined, page.tone), y = 90;
    for (const line of notesToLines(notes)) {
      const st = style[line.kind];
      const rows = line.text.split('\n').length;
      if (y + st.gap * rows > PAGE_HEIGHT - 60 && cur.texts.length) { fresh.push(cur); cur = createPage(page.paper, undefined, undefined, page.tone); y = 90; }
      cur.texts.push({ id: newId('tx'), x: 70, y, text: line.text, color: line.kind === 'title' || line.kind === 'heading' ? accent : ink, size: st.size });
      y += st.gap * rows + (line.kind === 'title' ? 12 : 0);
    }
    fresh.push(cur);
    const pages = [...notebook.pages]; pages.splice(pageIndex + 1, 0, ...fresh);
    updatePages(pages, fresh.map((p) => p.id), pageIndex + 1);
  };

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
  const choosePreset = (p: PenPreset) => {
    setTool(p.tool); setSelection(new Set()); setActiveText(null); setActivePreset(p.id);
    // Na folha escura, a ponta preta do kit vira branca pelo mesmo motivo
    // da caneta inicial: preto sobre escuro não aparece.
    const color = page.tone === 'escuro' && p.color === '#1f1f1f' ? '#f2f2f2' : p.color;
    if (p.tool === 'pen') { setPenStyle(p.style); setInkColor(color); setPenWidth(p.width); }
    else { setHlStyle(p.style); setHlColor(color); setHlWidth(p.width); }
  };
  const saveKit = (ids: string[]) => {
    const next = ids.length ? ids : [...DEFAULT_KIT_IDS];
    setKitIds(next);
    try { localStorage.setItem(KIT_KEY, JSON.stringify(next)); } catch { /* sem espaço: vale só nesta sessão */ }
  };
  const currentColor = tool === 'highlighter' ? hlColor : inkColor;

  const pens = kitIds.map((id) => presetById(id)).filter((p): p is PenPreset => Boolean(p));
  const inkTool = tool === 'pen' || tool === 'highlighter';
  const baseWidth = presetById(activePreset ?? '')?.width ?? (tool === 'highlighter' ? 18 : 2.6);
  const widths = tool === 'highlighter' ? [8, 12, 16, 20, 26, 32] : [0.8, 1.4, 2, 2.8, 3.6, 4.6, 6, 8, 10, 13, 16, 20];
  void baseWidth;
  const currentWidth = tool === 'pen' ? penWidth : hlWidth;
  const showColors = (inkTool && penMenu) || tool === 'text' || (tool === 'lasso' && selection.size > 0);
  const iconTool = (id: Tool, label: string, Icon: typeof PenLine) => (
    <button type="button" className={`cad-icon${tool === id ? ' is-on' : ''}`} aria-pressed={tool === id} aria-label={label} title={label}
      onClick={() => { setTool(id); setMoreOpen(false); setPenMenu(false); if (id !== 'lasso') setSelection(new Set()); if (id !== 'text') setActiveText(null); }}>
      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
    </button>
  );

  return (
    <div className="cadernos-editor">
      <header className="cad-top">
        <button type="button" className="cad-icon" onClick={onClose} aria-label="Voltar aos cadernos" title="Cadernos"><ArrowLeft size={20} strokeWidth={1.7} aria-hidden="true" /></button>
        <div className="cad-title">
          <h1 id="cadernos-title" className="cadernos-editor-title">{notebook.title}</h1>
          <span className="cadernos-pagecount" title={`Página ${pageIndex + 1} de ${notebook.pages.length}`}>{pageIndex + 1} / {notebook.pages.length}</span>
        </div>
        <button type="button" className={`cad-crivo${crivoOpen ? ' is-on' : ''}`} aria-pressed={crivoOpen} onClick={() => setCrivoOpen((v) => !v)} title="CRIVO no caderno">
          <Sparkles size={16} aria-hidden="true" /> CRIVO
        </button>
        <div className="cad-menu-wrap">
          <button type="button" className={`cad-icon${menuOpen ? ' is-on' : ''}`} aria-expanded={menuOpen} aria-label="Mais opções" title="Mais opções" onClick={() => setMenuOpen((v) => !v)}>
            <MoreHorizontal size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
          {menuOpen && (
            <div className="cad-menu ni-panel" role="group" aria-label="Opções do caderno">
              <div className="cad-menu-row">
                <span>Zoom</span>
                <button type="button" className="cad-icon" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))} aria-label="Diminuir zoom"><ZoomOut size={18} aria-hidden="true" /></button>
                <span className="cadernos-zoom" aria-live="polite">{Math.round(zoom * 100)}%</span>
                <button type="button" className="cad-icon" onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))} aria-label="Aumentar zoom"><ZoomIn size={18} aria-hidden="true" /></button>
              </div>
              <label className="cad-menu-row"><span>Ferramentas</span>
                <select value={dock.pos} onChange={(e) => saveDock({ ...dock, pos: e.target.value as DockPos })} aria-label="Lugar das ferramentas">
                  {(Object.keys(DOCK_LABELS) as DockPos[]).map((k) => <option key={k} value={k}>{DOCK_LABELS[k]}</option>)}
                </select>
              </label>
              <label className="cad-menu-row cad-switch"><span>Só caneta (o dedo só rola)</span><input type="checkbox" checked={penOnly} onChange={(e) => setPenOnly(e.target.checked)} aria-label="Só caneta" /></label>
              <label className="cad-menu-row"><span>Papel</span>
                <select value={page.paper} onChange={(e) => changePaper(e.target.value as PaperKind)}>
                  {PAPERS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
              </label>
              <label className="cad-menu-row"><span>Cor da folha</span>
                <select value={page.tone} onChange={(e) => changeTone(e.target.value as PaperTone)}>
                  {TONES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
              </label>
              <div className="cad-menu-row">
                <span>Página</span>
                <button type="button" className="cad-icon" onClick={() => movePage(-1)} disabled={pageIndex === 0} aria-label="Mover página para cima">↑</button>
                <button type="button" className="cad-icon" onClick={() => movePage(1)} disabled={pageIndex === notebook.pages.length - 1} aria-label="Mover página para baixo">↓</button>
                <button type="button" className="cad-icon" onClick={deletePage} aria-label={notebook.pages.length === 1 ? 'Limpar página' : 'Excluir página'}><Trash2 size={17} aria-hidden="true" /></button>
              </div>
              <button type="button" className="cad-menu-item" onClick={() => { setMenuOpen(false); void exportPng(); }}><Download size={16} aria-hidden="true" /> Exportar PNG</button>
            </div>
          )}
        </div>
      </header>

      {busy && <p className="cadernos-busy" role="status">{busy}</p>}
      {penSeen && !penOnly && !penHintSeen && (
        <p className="cad-toast" role="status">Caneta detectada: o dedo agora só rola, e a mão apoiada não risca.
          <button type="button" className="cad-icon" onClick={() => setPenHintSeen(true)} aria-label="Fechar aviso"><X size={14} aria-hidden="true" /></button>
        </p>
      )}

      {kitOpen && (
        <div className="cadernos-backdrop" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) setKitOpen(false); }}>
          <section className="cadernos-dialog ni-panel" role="dialog" aria-modal="true" aria-labelledby="cadernos-kit-title"
            ref={(el) => { if (el && !el.contains(document.activeElement)) el.querySelector<HTMLElement>('button')?.focus(); }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') { e.stopPropagation(); setKitOpen(false); kitOpener.current?.focus(); return; }
              if (e.key !== 'Tab') return;
              // Foco preso no diálogo: o Tab não passeia pela barra por trás.
              const items = [...e.currentTarget.querySelectorAll<HTMLElement>('button, input')];
              const first = items[0], last = items[items.length - 1];
              if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
              else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }}>
            <div className="cadernos-dialog-bar">
              <span />
              <h2 id="cadernos-kit-title">Caixa de canetas</h2>
              <button type="button" className="cadernos-ghost" onClick={() => { setKitOpen(false); kitOpener.current?.focus(); }} aria-label="Fechar"><Check size={18} aria-hidden="true" /></button>
            </div>
            <div className="cadernos-kit">
              <p className="cadernos-note">Marque as pontas que ficam na barra. Tocar no desenho já escolhe a ponta.</p>
              {(['Canetas', 'Lápis', 'Marcadores', 'Linhas', 'Arte'] as const).map((group) => (
                <fieldset key={group} className="cadernos-kit-group">
                  <legend>{group}</legend>
                  <ul>
                    {PEN_KIT.filter((p) => p.group === group).map((p) => {
                      const inBar = kitIds.includes(p.id);
                      return (
                        <li key={p.id}>
                          <button type="button" className="cadernos-kit-pen" onClick={() => { choosePreset(p); setKitOpen(false); }} aria-label={`Usar ${p.label}`}>
                            <PenSwatch preset={p} />
                          </button>
                          <label className="cadernos-check">
                            <input type="checkbox" checked={inBar}
                              onChange={() => saveKit(inBar ? kitIds.filter((id) => id !== p.id) : [...kitIds, p.id])} />
                            {p.label}
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </fieldset>
              ))}
            </div>
          </section>
        </div>
      )}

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

      <div className={`cadernos-workspace${crivoOpen ? ' with-crivo' : ''}`}>
        <nav className="cadernos-pages" aria-label="Páginas">
          <ol>
            {notebook.pages.map((p, i) => (
              <li key={p.id}>
                <button type="button" className={i === pageIndex ? 'is-active' : undefined} aria-current={i === pageIndex ? 'page' : undefined} onClick={() => setPageIndex(i)} aria-label={`Página ${i + 1}`}>
                  <PageThumb page={p} nbId={notebook.id} load={loadAsset} /><span>{i + 1}</span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="cad-addpage" onClick={addPage} aria-label="Nova página" title="Nova página"><Plus size={18} aria-hidden="true" /></button>
        </nav>

        <div className="cadernos-canvas-wrap" ref={wrapRef}>
          <svg
            ref={svgRef}
            className={`cadernos-page tool-${tool}${penOnly || penSeen ? ' pen-only' : ''}`}
            viewBox={`0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}`}
            style={{ width: PAGE_WIDTH * zoom }}
            role="img"
            aria-label={`Página ${pageIndex + 1} de ${notebook.title}: ${shown.strokes.length} traços e ${shown.texts.filter((t) => t.text.trim()).length} caixas de texto`}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
          >
            <InkDefs />
            <Paper kind={page.paper} tone={page.tone} />
            <Media page={{ ...page, images: shownImages }} nbId={notebook.id} load={loadAsset} />
            <Ink strokes={shown.strokes} selected={selection} />
            <Texts texts={shown.texts} />
            {liveStroke && <Ink strokes={[liveStroke]} />}
            {laser.length > 0 && (
              <g className="cadernos-overlay cadernos-laser">
                {laser.map((pts, i) => pts.length >= 2 && (
                  <polyline key={i} points={pts.join(' ')} fill="none" stroke="#ff2d55" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                ))}
              </g>
            )}
            <g className="cadernos-overlay">
              {lassoPath && lassoPath.length >= 4 && (tool === 'capture'
                ? <polyline points={lassoPath.join(' ')} fill="rgba(122,46,59,0.07)" stroke="#7a2e3b" strokeDasharray="6 5" strokeWidth={2} />
                : <polyline points={lassoPath.join(' ')} fill="rgba(44,74,122,0.06)" stroke="#2c4a7a" strokeDasharray="6 5" strokeWidth={1.5} />)}
              {selectionBox && tool === 'lasso' && <rect x={selectionBox.minX} y={selectionBox.minY} width={selectionBox.maxX - selectionBox.minX} height={selectionBox.maxY - selectionBox.minY} fill="none" stroke="#2c4a7a" strokeDasharray="4 4" strokeWidth={1.2} />}
              {pickedImage && (() => {
                const m = shownImages.find((i) => i.id === pickedImage);
                return m && (
                  <g>
                    <rect x={m.x} y={m.y} width={m.w} height={m.h} fill="none" stroke="#2c4a7a" strokeDasharray="5 4" strokeWidth={1.6} />
                    <circle cx={m.x + m.w} cy={m.y + m.h} r={11} fill="#fff" stroke="#2c4a7a" strokeWidth={2} />
                  </g>
                );
              })()}
              {text && <rect x={text.x - 6} y={text.y - text.size} width={Math.max(60, text.text.split('\n').reduce((m, l) => Math.max(m, l.length), 0) * text.size * 0.55) + 12} height={text.size * 1.3 * Math.max(1, text.text.split('\n').length) + 8} fill="none" stroke="#2c4a7a" strokeDasharray="4 4" />}
            </g>
          </svg>
        </div>
        {crivoOpen && (
          <CadernosCrivo notebook={notebook} pageImage={() => pageImage()} capture={capture}
            typedText={page.texts.map((t) => t.text).filter((t) => t.trim()).join('\n')}
            onAddCards={addCards} onInsertNotes={insertNotes} onClose={() => setCrivoOpen(false)} />
        )}
      </div>

      <div className={`cad-dock-wrap dock-${dock.pos}`} style={dock.pos === 'float' ? { left: Math.max(0, Math.min(dock.x, viewport.w - 120)), top: Math.max(0, Math.min(dock.y, viewport.h - 80)) } : undefined}>
        {(showColors || pickedImage || selection.size > 0) && (
          <div className={`cad-strip ni-panel${inkTool && penMenu ? ' cad-penmenu' : ''}`} role="group" aria-label="Cor e espessura">
            {inkTool && penMenu && <p className="cad-penmenu-title">{presetById(activePreset ?? '')?.label ?? 'Caneta'}</p>}
            {showColors && (tool === 'highlighter' ? HIGHLIGHTS : INKS.slice(0, 8)).map((c) => (
              <button key={c} type="button" className={`cad-dot${currentColor === c ? ' is-on' : ''}`} style={{ background: c }} aria-pressed={currentColor === c} aria-label={INK_NAMES[c] ?? c}
                onClick={() => {
                  if (tool === 'highlighter') setHlColor(c); else setInkColor(c);
                  if (tool === 'lasso') commit({ strokes: recolorStrokes(page.strokes, selection, c), texts: page.texts });
                  if (tool === 'text' && text) setText({ color: c });
                }} />
            ))}
            {inkTool && (
              <>
                <label className="cad-dot cad-dot-custom" title="Outra cor">
                  <input type="color" value={currentColor.length === 7 ? currentColor : '#1f1f1f'} aria-label="Escolher outra cor"
                    onChange={(e) => (tool === 'highlighter' ? setHlColor(e.target.value) : setInkColor(e.target.value))} />
                </label>
                <div className="cad-widths" role="group" aria-label="Espessura">
                  {widths.map((w) => {
                    const on = Math.abs(currentWidth - w) < 0.05;
                    const dot = Math.max(2, Math.min(18, tool === 'highlighter' ? w / 2 : w * 1.1));
                    return (
                      <button key={w} type="button" className={`cad-width${on ? ' is-on' : ''}`} aria-pressed={on} aria-label={`Espessura ${w}`}
                        onClick={() => (tool === 'pen' ? setPenWidth(w) : setHlWidth(w))}>
                        <span style={{ width: dot, height: dot, background: currentColor }} />
                        <small>{w}</small>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {pickedImage && <button type="button" className="cad-chip" onClick={removePicked}><Trash2 size={15} aria-hidden="true" /> Apagar imagem</button>}
            {selection.size > 0 && (
              <button type="button" className="cad-chip" onClick={() => { commit({ strokes: page.strokes.filter((st) => !selection.has(st.id)), texts: page.texts }); setSelection(new Set()); }}>
                <Trash2 size={15} aria-hidden="true" /> Apagar seleção
              </button>
            )}
          </div>
        )}
        <div className="cad-dock ni-panel" role="toolbar" aria-label="Ferramentas de escrita">
          {dock.pos === 'float' && (
            <span className="cad-grip" aria-label="Arrastar ferramentas" role="separator" title="Arraste para mudar de lugar"
              onPointerDown={(e) => {
                const r = (e.currentTarget.closest('.cad-dock-wrap') as HTMLElement).getBoundingClientRect();
                dockDrag.current = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
                e.currentTarget.setPointerCapture?.(e.pointerId);
              }}
              onPointerMove={(e) => {
                const d = dockDrag.current;
                if (!d || d.id !== e.pointerId) return;
                setDock((v) => ({ ...v, x: Math.max(0, Math.min(window.innerWidth - d.w, e.clientX - d.dx)), y: Math.max(0, Math.min(window.innerHeight - d.h, e.clientY - d.dy)) }));
              }}
              onPointerUp={() => { dockDrag.current = null; saveDock(dock); }}>
              <GripVertical size={16} aria-hidden="true" />
            </span>
          )}
          <button type="button" className="cad-icon cad-round" onClick={() => restore('undo')} disabled={!h.undo.length} aria-label="Desfazer" title="Desfazer"><Undo2 size={18} strokeWidth={1.8} aria-hidden="true" /></button>
          <button type="button" className="cad-icon cad-round" onClick={() => restore('redo')} disabled={!h.redo.length} aria-label="Refazer" title="Refazer"><Redo2 size={18} strokeWidth={1.8} aria-hidden="true" /></button>
          <div className="cad-pens">
            {pens.map((p) => {
              const on = activePreset === p.id && tool === p.tool;
              return (
                <button key={p.id} type="button" className={`cad-pen${on ? ' is-on' : ''}`} aria-pressed={on} aria-label={p.label} title={p.label} onClick={() => { if (on) setPenMenu((v) => !v); else { setPenMenu(false); choosePreset(p); } }}>
                  <PenNib preset={on ? { ...p, color: p.tool === 'pen' ? inkColor : hlColor } : p} />
                </button>
              );
            })}
          </div>
          <span className="cad-sep" aria-hidden="true" />
          {iconTool('eraser', 'Borracha', Eraser)}
          {iconTool('lasso', 'Laço', Lasso)}
          {iconTool('text', 'Texto', Type)}
          {iconTool('capture', 'Captura IA', ScanSearch)}
          <button type="button" className="cad-icon" onClick={() => imageInput.current?.click()} disabled={Boolean(busy)} aria-label="Inserir imagem" title="Inserir imagem">
            <ImagePlus size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <input ref={imageInput} type="file" accept="image/*" hidden aria-label="Escolher imagem"
            onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void insertImage(f); }} />
          <div className="cad-menu-wrap">
            <button type="button" className={`cad-icon${moreOpen || tool === 'hand' || tool === 'laser' ? ' is-on' : ''}`} aria-expanded={moreOpen} aria-label="Mais ferramentas" title="Mais ferramentas" onClick={() => setMoreOpen((v) => !v)}>
              <MoreHorizontal size={20} strokeWidth={1.7} aria-hidden="true" />
            </button>
            {moreOpen && (
              <div className="cad-menu cad-menu-up ni-panel" role="group" aria-label="Mais ferramentas">
                <button type="button" className="cad-menu-item" aria-pressed={tool === 'hand'} onClick={() => { setTool('hand'); setMoreOpen(false); }}><Hand size={16} aria-hidden="true" /> Rolar</button>
                <button type="button" className="cad-menu-item" aria-pressed={tool === 'laser'} onClick={() => { setTool('laser'); setMoreOpen(false); }}><Wand2 size={16} aria-hidden="true" /> Caneta laser</button>
                <button ref={kitOpener} type="button" className="cad-menu-item" onClick={() => { setMoreOpen(false); setKitOpen(true); }} aria-label="Caixa de canetas"><Settings2 size={16} aria-hidden="true" /> Caixa de canetas</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

