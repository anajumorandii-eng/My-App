import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, BookOpen, PanelLeft, Printer, Minus, Plus } from 'lucide-react';
import type { ReadingSection } from '../lib/studyReading';
import { readPrintCoverContext, preparedCoverIllustration } from '../lib/printCoverContext';
import { readingPreferences, saveReadingPreferences, type ReadingTheme } from '../lib/readingPreferences';
import { addReadingGuidance } from '../lib/readingGuidance';
import { isBotanicalReading, physiologyEditorial, readingPhysiology } from '../lib/readingPhysiology';
import { readingIdentity } from '../lib/readingIdentity';
import { readingChapterArt } from '../lib/readingChapterArt';
import { readingTopicEditorial, type ReadingEditorial } from '../lib/readingTopicEditorial';
import './studyReader.css';
import './studyReaderEditorial.css';

const READING_GAP = 16;

function readingLine(reader: HTMLElement, masthead: HTMLElement | null) {
  return (masthead?.getBoundingClientRect().bottom ?? reader.getBoundingClientRect().top) + READING_GAP;
}

export default function StudyReader({ title, content, sections, onClose }: { title: string; content: HTMLElement; sections: ReadingSection[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null), article = useRef<HTMLDivElement>(null);
  const masthead = useRef<HTMLElement>(null), index = useRef<HTMLElement>(null);
  const appearance = useRef<HTMLDivElement>(null), appearanceButton = useRef<HTMLButtonElement>(null);
  const [preferences, setPreferences] = useState(readingPreferences), [appearanceOpen, setAppearanceOpen] = useState(false);
  const [active, setActive] = useState(''), [progress, setProgress] = useState(0);
  const headingId = useId(), indexId = useId(), appearanceId = useId();
  const contextRoot = content.hasAttribute('data-print-subject') ? content : content.querySelector<HTMLElement>('[data-print-subject]') || content;
  const context = readPrintCoverContext(contextRoot);
  const specific = context.subtopic && !/^(vis[aã]o geral|obra completa|t[oó]pico completo)$/i.test(context.subtopic) ? context.subtopic : '';
  const displayTitle = context.work ? (specific && specific !== context.work ? `${context.work} · ${specific}` : context.work) : specific || context.topic || title;
  const kind = /^manual/i.test(context.purpose || title) ? 'Manual' : /^revis/i.test(context.purpose || title) ? 'Revisão' : /^aprofund/i.test(context.purpose || title) ? 'Aprofundamento' : /^resumo/i.test(context.purpose || title) ? 'Resumo' : 'Guia de estudo';
  const isLiterature = /literatura/i.test(context.subject || title);
  const identity = readingIdentity(context.subject || (isLiterature ? 'Literatura' : undefined));
  const subject = identity.key;
  const physiology = subject === 'biologia' ? readingPhysiology(context) : undefined;
  const topicDesign = subject === 'geral' ? undefined : readingTopicEditorial(subject, specific || context.topic || title);
  const design: ReadingEditorial | undefined = physiology ? physiologyEditorial[physiology] : topicDesign;
  const outline = sections.filter(section => section.outline);
  const staged = outline.filter(section => section.stage);
  const chapters = staged.length ? staged : outline;
  const checkpoints = chapters.length > 3
    ? [chapters[0], chapters[Math.floor(chapters.length / 2)], chapters[chapters.length - 1]]
    : chapters;
  const prepared = preparedCoverIllustration(contextRoot);
  const chapterArt = readingChapterArt(contextRoot.dataset.printChapter);
  const editorial = design?.art ?? chapterArt ?? (subject === 'biologia' && isBotanicalReading(context) ? '/reading/editorial/biologia.webp' : undefined);
  const usesEditorialCover = !prepared && subject !== 'geral';
  const art = prepared || editorial || '/reading/notebook.png';
  const close = () => { dialog.current?.close(); onClose(); };
  useEffect(() => {
    const removeGuidance = subject === 'geral' ? undefined : addReadingGuidance(content, subject, physiology, topicDesign?.prompt);
    article.current?.replaceChildren(content);
    const element = dialog.current!, previous = document.body.style.overflow;
    element.showModal(); document.body.style.overflow = 'hidden';
    return () => { removeGuidance?.(); element.close(); document.body.style.overflow = previous; };
  }, [content, subject, physiology, topicDesign]);
  useEffect(() => {
    const reader = dialog.current!;
    const text = article.current!;
    const byId = new Map([...text.querySelectorAll<HTMLElement>('[id]')].map(node => [node.id, node]));
    const headings = sections.flatMap(section => {
      const heading = byId.get(section.id);
      return heading ? [heading] : [];
    }).reverse();
    let frame: number | undefined;

    const update = () => {
      frame = undefined;
      const distance = reader.scrollHeight - reader.clientHeight;
      const top = Math.max(0, Math.min(reader.scrollTop, distance));
      setProgress(distance > 0 ? top / distance * 100 : 0);
      if (top <= 1) {
        setActive('');
        return;
      }
      const line = readingLine(reader, masthead.current) + 2;
      const atEnd = distance - top <= 1;
      const current = headings.find(heading =>
        heading.getClientRects().length > 0 &&
        !heading.closest('details:not([open])') &&
        (atEnd || heading.getBoundingClientRect().top <= line)
      );
      setActive(current?.id ?? '');
    };
    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule);
    resize?.observe(reader);
    resize?.observe(text);
    if (masthead.current) resize?.observe(masthead.current);
    reader.addEventListener('scroll', schedule, { passive: true });
    schedule();
    return () => {
      reader.removeEventListener('scroll', schedule);
      resize?.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [content, sections]);
  useEffect(() => {
    const sidebar = index.current;
    const link = sidebar?.querySelector('a[aria-current="location"]');
    if (!preferences.showIndex || !sidebar || !link) return;
    const rail = sidebar.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < rail.top) sidebar.scrollTop += item.top - rail.top;
    else if (item.bottom > rail.bottom) sidebar.scrollTop += item.bottom - rail.bottom;
  }, [active, preferences.showIndex]);
  useEffect(() => saveReadingPreferences(preferences), [preferences]);
  useEffect(() => {
    if (!appearanceOpen) return;
    const dismiss = (event: PointerEvent) => { if (!appearance.current?.contains(event.target as Node) && !appearanceButton.current?.contains(event.target as Node)) setAppearanceOpen(false); };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [appearanceOpen]);
  const visit = (id: string) => {
    const reader = dialog.current;
    const candidate = document.getElementById(id);
    if (!reader || !candidate || !reader.contains(candidate)) return;
    let parent = candidate.parentElement;
    while (parent && parent !== article.current) { if (parent instanceof HTMLDetailsElement) parent.open = true; parent = parent.parentElement; }
    const overview = id === headingId;
    reader.scrollTop = overview ? 0 : reader.scrollTop + candidate.getBoundingClientRect().top - readingLine(reader, masthead.current);
    candidate.tabIndex = -1;
    candidate.focus({ preventScroll: true });
    setActive(overview ? '' : id);
  };
  return createPortal(<dialog ref={dialog} className="study-reader study-reader-dialog" data-theme={preferences.theme} data-subject={identity.key} style={{ '--reading-size': `${preferences.fontSize}px`, '--subject-accent': identity.accent, '--subject-accent-night': identity.accentNight } as CSSProperties} aria-label={title} onCancel={event => {
    event.preventDefault();
    if (appearanceOpen) { setAppearanceOpen(false); appearanceButton.current?.focus(); } else close();
  }}>
    <header ref={masthead} className="study-reader-masthead"><div className="study-reader-topbar">
      <div className="study-reader-brand"><span>CRIVO</span><small>Leitura</small></div>
      <div className="study-reader-tools">
        <button className="study-reader-back" type="button" aria-label="CRIVO · voltar ao material" onClick={close}><ArrowLeft aria-hidden="true" /><span>Voltar ao material</span></button>
        <button type="button" className="study-reader-mode" aria-expanded={preferences.showIndex} aria-controls={indexId} onClick={() => setPreferences(value => ({ ...value, showIndex: !value.showIndex }))}><PanelLeft aria-hidden="true" /><span>{preferences.showIndex ? 'Somente texto' : 'Mostrar núcleos'}</span></button>
        <button ref={appearanceButton} type="button" className="study-reader-aa" aria-label="Ajustar aparência da leitura" aria-expanded={appearanceOpen} aria-controls={appearanceId} onClick={() => setAppearanceOpen(value => !value)}>Aa</button>
        <button type="button" className="study-reader-print" onClick={() => window.print()}><Printer aria-hidden="true" /><span>Imprimir / salvar PDF</span></button>
      </div>
    </div><div className="study-reader-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div></header>
    {appearanceOpen && <div ref={appearance} id={appearanceId} className="study-reader-appearance" role="group" aria-label="Preferências de leitura">
      <p className="study-reader-eyebrow">Seu jeito de ler</p>
      <div className="study-reader-font-controls"><button type="button" aria-label="Diminuir tamanho do texto" disabled={preferences.fontSize <= 16} onClick={() => setPreferences(value => ({ ...value, fontSize: value.fontSize - 1 }))}><Minus aria-hidden="true" />A</button><output aria-live="polite">{preferences.fontSize} px</output><button type="button" aria-label="Aumentar tamanho do texto" disabled={preferences.fontSize >= 26} onClick={() => setPreferences(value => ({ ...value, fontSize: value.fontSize + 1 }))}>A<Plus aria-hidden="true" /></button></div>
      <p className="study-reader-eyebrow">Cor da página</p><div className="study-reader-swatches">{(['paper','sage','night'] as ReadingTheme[]).map(theme => <button type="button" key={theme} data-color={theme} aria-pressed={preferences.theme === theme} onClick={() => setPreferences(value => ({ ...value, theme }))}>{({ paper: 'Marfim', sage: 'Sálvia', night: 'Noturno' })[theme]}</button>)}</div>
    </div>}
    <div className={`study-reader-layout${preferences.showIndex ? '' : ' is-full-width'}`}>
      <aside ref={index} className="study-reader-index" id={indexId} hidden={!preferences.showIndex}>
        <div className="study-reader-index-heading"><span className="study-reader-eyebrow">Neste caderno</span><BookOpen aria-hidden="true" /></div>
        <nav aria-label="Seções da leitura">
          <a className={!active ? 'is-active' : undefined} aria-current={!active ? 'location' : undefined} href={`#${headingId}`} onClick={event => { event.preventDefault(); visit(headingId); }}>
            <span aria-hidden="true">01</span>Visão geral
          </a>
          {sections.map((section, position) => <a className={active === section.id ? 'is-active' : undefined} aria-current={active === section.id ? 'location' : undefined} key={section.id} href={`#${section.id}`} onClick={event => { event.preventDefault(); visit(section.id); }}>
            <span aria-hidden="true">{String(position + 2).padStart(2, '0')}</span>{section.label}
          </a>)}
        </nav>
        <p className="study-reader-index-note">{identity.note[0]}<br />{identity.note[1]}</p>
      </aside>
      <main className="study-reader-main" data-guided={preferences.showGuidance}>
        <header className={`study-reader-hero${usesEditorialCover ? ' study-reader-hero-editorial' : ''}`} id={headingId} tabIndex={-1}>
          <div className="study-reader-meta"><span>{kind}</span>{context.subject && <small>{context.subject}</small>}{context.board && <small>{context.board}</small>}</div>
          <h1>{design?.title ? <>
            <span className="study-reader-screen-title">{design.title}</span>
            <span className="study-reader-print-title">{displayTitle}</span>
          </> : displayTitle}</h1>
          <p className="study-reader-deck">{design?.deck ?? (isLiterature && /contempor[aâ]nea/i.test(displayTitle) ? 'Vozes, memória e formas de narrar.' : context.purpose && context.purpose.toLocaleLowerCase('pt-BR') !== kind.toLocaleLowerCase('pt-BR') ? context.purpose : identity.deck)}</p>
          <img className="study-reader-hero-art" data-chapter-art={Boolean(chapterArt) && art === chapterArt || undefined} src={art} alt="" aria-hidden="true" decoding="async" />
          <div className="study-reader-hero-bottom"><span><BookOpen aria-hidden="true" />Caderno de leitura · Crivo</span><em>{identity.verbs.join(' · ')}</em></div>
        </header>
        {design && <section className="study-reader-mechanism">
          {design.title && specific && <p className="study-reader-mechanism-scope">{specific}</p>}
          <h2>{design.mapTitle}</h2>
          <ol>
            {design.steps.map(([name, detail]) => <li key={name}>
              <strong>{name}</strong>
              <span>{detail}</span>
            </li>)}
          </ol>
        </section>}
        {subject !== 'geral' && checkpoints.length > 0 && <nav className={`study-reader-mechanism study-reader-checkpoints${design ? ' study-reader-checkpoints-compact' : ''}`} aria-label="Percurso deste capítulo">
          <h2>Percurso deste capítulo</h2>
          <ol>{checkpoints.map(section => <li key={section.id}>
            <a href={`#${section.id}`} onClick={event => { event.preventDefault(); visit(section.id); }}>{section.label}</a>
          </li>)}</ol>
        </nav>}
        {subject !== 'geral' && <div className="study-reader-guidance-controls">
          <button type="button" aria-pressed={preferences.showGuidance} onClick={() => setPreferences(value => ({ ...value, showGuidance: !value.showGuidance }))}>
            Leitura guiada <span aria-hidden="true">{preferences.showGuidance ? 'Ligada' : 'Desligada'}</span>
          </button>
        </div>}
        <div
          ref={article}
          className="study-reader-content"
          data-reading-editorial={subject === 'geral' ? undefined : ''}
          data-reading-art={editorial ? '' : undefined}
          style={editorial ? { '--reading-art': `url("${editorial}")` } as CSSProperties : undefined}
        />
        <footer><span>CRIVO</span><span>Leitura de consulta · respostas e progresso ficam no material.</span></footer>
      </main>
    </div>
  </dialog>, document.body);
}
