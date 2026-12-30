import { StudyJourneyLinks, curriculumTopicForSummary } from '../components/StudyJourneyLinks';
import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Box, ChartNoAxesColumn, ChevronLeft, ChevronRight, Compass, HelpCircle, LayoutPanelTop, RotateCcw, Search, Undo2, Waypoints, X } from 'lucide-react';
import { interactiveSummaries } from '../data/interactiveSummaries';
import { useMateriaLembrada } from '../hooks/useMateriaLembrada';

import { challengeSectionIndex } from '../lib/visualChallenge';
import { evaluateRetrievalAnswer } from '../lib/summaryEngine';
import { applySummaryAttempt } from '../lib/summaryStudy';
import { useSummaryProgress } from '../hooks/useSummaryProgress';
import { CONFIDENCE_LABEL } from '../lib/confidence';
import {
  buildVisualMap, chooseHiddenRelations, explainRelation, gradeReconstruction, minimalIntervention,
  nodeState, relationEvidence, relationState, NODE_STATE_LABEL, RELATION_LABEL,
  STAGE_LABEL,
  type NodeState, type ReconstructionGrade, type VisualMap,
} from '../lib/visualStudy';
import type { InteractiveSummary, RetrievalAttempt } from '../types/summary';
import { resolveVisualRepresentation } from './visualRepresentation';
import { VisualArtifact } from './VisualArtifact';
import { immersiveSceneFor, temLugar } from './visual-immersive/registry';
import { LugarContext, useVestirLugar } from './visual-narrativa/lugar';
import { ConceptChain } from './ConceptChain';
import { VisualJourney } from './VisualJourney';
import { MOTION_DURATION } from '../design-system/motion/tokens';
import { MolduraTecnologicaContext, useAmbienteDaTela } from './visual-boards/ambiente';
import { ambienteDaMateria, ambienteDoCapitulo, usaMolduraTecnologica } from '../lib/visualAmbiente';
import { PREFERENCIAS_PADRAO, type PreferenciasVisual } from '../hooks/usePreferenciasVisual';
import { useAmbienteApp } from '../design-system/ambiente/AmbienteProvider';
import { registrarRecente } from './visual-boards/BuscaRapida';
import { ChapterObjectIcon } from './visual-boards/ChapterObjectIcon';
import './Visual.css';
import './VisualAtlas.css';
import './VisualNavigation.css';
import './VisualStudyFlow.css';
import './visual-narrativa/Lugar.css';

type Mode = 'explorar' | 'testar' | 'reconstruir';

const MODE_LABEL: Record<Mode, string> = { explorar: 'Explorar', testar: 'Testar', reconstruir: 'Reconstruir' };
const MODES: Mode[] = ['explorar', 'testar', 'reconstruir'];
const NODE_H = 62;
const NODE_GAP = 46;
const PLATE_W = 380;

function ModeGlyph({ mode }: { mode: Mode }) {
  if (mode === 'explorar') return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="m14.8 8.8-1.7 4.3-4.3 1.7 1.7-4.3 4.3-1.7Z" /><circle cx="12" cy="12" r="1" /></svg>
  );
  if (mode === 'testar') return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18.5V6.8L12 3l7 3.8v11.7L12 22l-7-3.5Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></svg>
  );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2.3" /><circle cx="19" cy="6" r="2.3" /><circle cx="19" cy="18" r="2.3" /><path d="m7.2 11.1 9.6-4.2M7.2 12.9l9.6 4.2" /></svg>
  );
}

function plateGeometry(count: number) {
  const nodes = Array.from({ length: count }, (_, index) => ({ y: 10 + index * (NODE_H + NODE_GAP) }));
  return { nodes, height: 20 + count * NODE_H + Math.max(0, count - 1) * NODE_GAP };
}

// O texto do nó é o título da seção e não cabe numa linha só do SVG. Quebrar em
// JS (em vez de confiar num <foreignObject>) mantém a prancha exportável e
// legível no Safari do iPad, onde o foreignObject some na impressão.
function wrapLabel(label: string, perLine = 34): string[] {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > perLine && current) { lines.push(current); current = word; }
    else current = candidate;
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

// Os rótulos das relações vêm de `expectedElements[].label`, em caixa baixa e
// sem acento. Não dá para corrigir o dado: o mesmo texto é gravado em
// `matchedElements` a cada tentativa, e renomeá-lo orfanaria a evidência já
// registrada no Caderno de Erros. Então a correção é só de exibição, e só da
// inicial — devolver acento por regra inventaria grafia.
const displayLabel = (label: string) => label.charAt(0).toUpperCase() + label.slice(1);

function StateBadge({ state }: { state: NodeState }) {
  return (
    <span data-state={state} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2.5 py-1 text-xs font-semibold">
      <span className="vs-swatch" aria-hidden="true" />
      {NODE_STATE_LABEL[state]}
    </span>
  );
}




function VisualLibrary({ onOpen, preferencias }: {
  onOpen: (id: string) => void;
  preferencias: PreferenciasVisual;
}) {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useMateriaLembrada('crivo_materia_visual');
  // A biblioteca também veste a tela: a cor da matéria filtrada, ou a padrão
  // em "Todas". Sem isso, sair de um capítulo apagava o ambiente de uma vez.
  const ambiente = useMemo(() => ambienteDaMateria(subject), [subject]);
  useAmbienteDaTela(ambiente, preferencias);
  const [limit, setLimit] = useState(60);
  const subjects = useMemo(() => [...new Set(interactiveSummaries.map((item) => item.subject))].sort(), []);
  const list = useMemo(() => {
    const folded = query.trim().toLowerCase();
    return interactiveSummaries
      .filter((item) => (subject ? item.subject === subject : true))
      .filter((item) => !folded || `${item.title} ${item.topic}`.toLowerCase().includes(folded));
  }, [query, subject]);

  return (
    <div className="space-y-5">
      <header className="vs-lib-header rounded-3xl bg-zinc-950 text-white p-6 sm:p-8">
        <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest">
          <Waypoints className="mr-2 h-3.5 w-3.5" aria-hidden="true" />Visual
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl">Veja as relações antes de decorar as respostas.</h1>
        <p className="mt-3 max-w-2xl text-zinc-300">
          Mapa para compreender relações. Recuperação ativa para consolidar. A evidência que você produz
          aqui é a mesma que alimenta o Caderno de Erros e as suas revisões.
        </p>
      </header>

      {/* Mais de sessenta tópicos não cabem em fileira de chips: campo agrupado. */}
      <div className="vs-lib-filtros grid gap-3 sm:grid-cols-[220px_1fr]">
        <label className="text-sm">
          <span className="mb-1 block font-semibold text-[var(--dim)]">Disciplina</span>
          <select
            value={subject}
            onChange={(event) => { setSubject(event.target.value); setLimit(60); }}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2.5"
          >
            <option value="">Todas</option>
            {subjects.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-semibold text-[var(--dim)]">Buscar capítulo</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => { setQuery(event.target.value); setLimit(60); }}
              placeholder="Termodinâmica, Revolução Francesa…"
              className="w-full rounded-xl border border-[var(--line)] bg-transparent py-2.5 pl-9 pr-3"
            />
          </span>
        </label>
      </div>

      {list.length === 0 ? (
        <p role="status" className="rounded-2xl border border-[var(--line)] p-6 text-sm text-[var(--dim)]">
          Nenhum capítulo encontrado com esses filtros.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {list.slice(0, limit).map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onOpen(item.id)}
                className="vs-lib-card w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left transition hover:border-[var(--action-primary)]"
                style={{ '--card-cor': ambienteDoCapitulo(item, preferencias.cor).paleta.a } as React.CSSProperties}
              >
                  {/* O quadradinho com o ícone da matéria e o do tópico ficava em
                      animação contínua em cada card, e a lista inteira se mexia
                      enquanto a Ana Júlia procurava um capítulo. Saiu dos cards;
                      o movimento continua só dentro do mapa. */}
                  <div className="flex items-start gap-4">
                    <ChapterObjectIcon chapterId={item.id} />
                    <div>
                      <span className="vs-lib-card-materia text-xs font-bold uppercase tracking-wide text-[var(--text)]">
                        {item.subject} • {item.topic}
                      </span>
                      <span className="mt-1 block font-bold">{item.title}</span>
                      <span className="mt-1 block text-sm text-[var(--dim)]">{item.sections.length} nós • {item.retrieval[0]?.expectedElements.length ?? 0} relações</span>
                    </div>
                  </div>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p role="status">{Math.min(limit, list.length)} de {list.length} capítulos</p>
      {limit < list.length && <button className="vs-diagnostic-button" onClick={() => setLimit(value => value + 60)}>Mostrar mais capítulos</button>}
    </div>
  );
}


function Inspector({
  map, summary, nodeId, answers, onOpenSummary, onDisagree, disagreed, onClose, onModeChange,
}: {
  map: VisualMap;
  summary: InteractiveSummary;
  nodeId: string | null;
  answers: RetrievalAttempt[];
  onOpenSummary: (sectionId: string) => void;
  onDisagree: () => void;
  disagreed: boolean;
  onClose: () => void;
  onModeChange: (mode: Mode) => void;
}) {
  const node = map.nodes.find((item) => item.id === nodeId);
  if (!node) return null;
  const focusText = node.excerpt.length > 230
    ? `${node.excerpt.slice(0, node.excerpt.lastIndexOf(' ', 230)).trim()}…`
    : node.excerpt;

  return (
    <div className="vs-inspector">
      <div className="vs-inspector-head">
        <div>
          <span>Conceito selecionado</span>
          <h3>{node.label}</h3>
        </div>
        <button type="button" className="vs-icon-button" onClick={onClose} aria-label="Fechar inspetor">
          <X aria-hidden="true" />
        </button>
      </div>

      <section className="vs-inspector-reading" aria-labelledby="vs-inspector-reading-title">
        <h4 id="vs-inspector-reading-title">Em foco</h4>
        <p className="vs-inspector-excerpt">{focusText}</p>
      </section>

      <details className="vs-inspector-evidence">
        <summary>Ver relações e evidências</summary>
        <ul className="vs-relation-list">
          {map.relations.map((relation) => {
            const why = explainRelation(relation, answers);
            return (
              <li key={relation.id}>
                <div>
                  <strong>{displayLabel(relation.label)}</strong>
                  <StateBadge state={why.state} />
                </div>
                <p>{CONFIDENCE_LABEL[why.confidence]} · {why.evidence.join(' ')}</p>
                {why.caveat && <p className="vs-caveat">{why.caveat}</p>}
              </li>
            );
          })}
        </ul>
      </details>

      <div className="vs-inspector-actions" aria-label="Ações do conceito">
        <button type="button" onClick={() => onOpenSummary(node.sectionId)}>Ler capítulo</button>
        <button type="button" onClick={() => onModeChange('testar')}>Testar</button>
        <button type="button" onClick={() => onModeChange('reconstruir')}>Reconstruir</button>
      </div>

      <button type="button" className="vs-diagnostic-button" onClick={onDisagree} aria-pressed={disagreed}>
        {disagreed ? 'Discordância registrada' : 'Discordo deste diagnóstico'}
      </button>

      {disagreed && (
        <p role="status" className="vs-disagree-note">
          Anotado. O estado continua como hipótese até uma nova evidência em Testar ou Reconstruir.
        </p>
      )}
    </div>
  );
}

export default function Visual() {
  const reducedMotion = useReducedMotion();
  const { progress, update, loading, syncError } = useSummaryProgress();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const summaryId = searchParams.get('summary');
  const [mode, setMode] = useState<Mode>('explorar');
  const [journeyStep, setJourneyStep] = useState(0);
  const [focusReading, setFocusReading] = useState(false);
  const [showStudyReference, setShowStudyReference] = useState(false);
  const [reconstructionRound, setReconstructionRound] = useState<{
    chapterId: string; relations: ReturnType<typeof chooseHiddenRelations>;
  } | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [disagreed, setDisagreed] = useState(false);
  const [mostrarDominio, setMostrarDominio] = useState(false);
  const [draft, setDraft] = useState('');
  const [feedback, setFeedback] = useState<{ matched: string[]; missing: string | null } | null>(null);
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const [grades, setGrades] = useState<Record<string, { grade: ReconstructionGrade; feedback: string }>>({});
  const [showWhyHidden, setShowWhyHidden] = useState(false);
  const [esquemaDe, setEsquemaDe] = useState<string | null>(null);
  const selectionTriggerRef = useRef<HTMLElement | null>(null);

  // Preferências do Personalizar, que agora mora no topo do app (layout).
  const preferencias = useAmbienteApp()?.preferencias ?? PREFERENCIAS_PADRAO;
  const summary = summaryId ? interactiveSummaries.find((item) => item.id === summaryId) : undefined;
  // A ordem global de `interactiveSummaries` intercala blocos soltos de outras
  // matérias (ex.: índice 0 é Física seguido por Atualidades no índice 1). A
  // navegação fica na disciplina do capítulo aberto, preservando a mesma ordem
  // que a estudante vê ao filtrar a biblioteca visual.
  const subjectChapters = useMemo(
    () => (summary ? interactiveSummaries.filter((item) => item.subject === summary.subject) : []),
    [summary],
  );
  const chapterIndex = summary ? subjectChapters.findIndex((item) => item.id === summary.id) : -1;
  const prevChapter = chapterIndex > 0 ? subjectChapters[chapterIndex - 1] : null;
  const nextChapter = chapterIndex >= 0 && chapterIndex < subjectChapters.length - 1 ? subjectChapters[chapterIndex + 1] : null;
  const map = useMemo(() => (summary ? buildVisualMap(summary) : null), [summary]);
  const itemProgress = summary ? progress[summary.id] : undefined;
  const answers = useMemo(
    () => (itemProgress?.answers ?? []).filter((attempt) => attempt.questionId === map?.questionId),
    [itemProgress, map],
  );

  // A tela inteira acompanha a prancha: quando o capítulo usa a moldura
  // tecnológica, o ambiente (matéria + conteúdo) veste também o topo, o trilho
  // e a barra de baixo. Precisa vir antes dos `return` antecipados — é hook.
  const tecnologico = summary ? usaMolduraTecnologica(summary.id) : false;
  const ambiente = useMemo(() => (summary && tecnologico ? ambienteDoCapitulo(summary) : null), [summary, tecnologico]);
  useAmbienteDaTela(ambiente, preferencias);
  // Narrativas e mergulhos têm um lugar em volta da câmera: ele vira o fundo da
  // página e veste o app. A cena mora fora do painel do modo, para não ser
  // remontada (nem recarregada) a cada troca entre Explorar, Testar e Reconstruir.
  const Lugar = summary && temLugar(summary.id) ? immersiveSceneFor(summary.id) : null;
  useVestirLugar(Lugar && summary ? summary.id : null);
  const vista = esquemaDe !== null && esquemaDe === summary?.id ? 'esquema' : 'cena';
  const contextoDoLugar = useMemo(() => ({ ativo: mode === 'explorar' && vista === 'cena', aoLer: () => setFocusReading(true) }), [mode, vista]);
  useEffect(() => { if (summary) registrarRecente(summary.id); }, [summary]);

  const suggestedHidden = useMemo(() => (map ? chooseHiddenRelations(map, answers) : []), [map, answers]);
  // Registrar evidência pode mudar as prioridades. A rodada conserva as
  // questões que a estudante respondeu até ela escolher reiniciar.
  const hidden = mode === 'reconstruir' && reconstructionRound && reconstructionRound.chapterId === summary?.id
    ? reconstructionRound.relations : suggestedHidden;
  const intervention = useMemo(() => (map ? minimalIntervention(map, answers) : null), [map, answers]);

  const states = useMemo(() => {
    if (!map) return {};
    const relationStates = map.relations.map((relation) => relationState(relationEvidence(relation, answers)));
    return Object.fromEntries(map.nodes.map((node) => [node.id, nodeState(node, itemProgress, relationStates)]));
  }, [map, answers, itemProgress]);

  const changeMode = (next: Mode, focusPanel = false) => {
    if (next === 'reconstruir' && summary && reconstructionRound?.chapterId !== summary.id) {
      setReconstructionRound({ chapterId: summary.id, relations: suggestedHidden });
    }
    setMode(next);
    setShowStudyReference(false);
    setSelectedNode(null);
    setDisagreed(false);
    if (focusPanel) {
      requestAnimationFrame(() => {
        const heading = document.getElementById(`visual-mode-panel-${next}`)?.querySelector<HTMLElement>('.vs-practice-panel h2');
        heading?.scrollIntoView?.({ block: 'start' }); heading?.focus({ preventScroll: true });
      });
    }
  };

  const readChallenge = () => {
    if (!summary) return;
    setJourneyStep(challengeSectionIndex(summary));
    changeMode('explorar');
    setFocusReading(true);
  };
  useEffect(() => {
    if (!focusReading || mode !== 'explorar') return;
    const reading = document.getElementById('visual-chapter-reading');
    reading?.scrollIntoView?.({ block: 'start' });
    reading?.focus({ preventScroll: true });
    setFocusReading(false);
  }, [focusReading, mode, journeyStep]);

  const selectNode = (nodeId: string) => {
    selectionTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedNode(nodeId);
    const step = map?.nodes.findIndex(node => node.id === nodeId) ?? -1;
    if (step >= 0) setJourneyStep(step);
  };

  const closeInspector = () => {
    setSelectedNode(null);
    selectionTriggerRef.current?.focus();
  };

  // Trocar de capítulo tem de limpar a mesa: manter resposta e peças da anterior
  // faria a reconstrução corrigir o texto errado contra o mapa novo.
  useEffect(() => {
    setReconstructionRound(null); setShowStudyReference(false); setFocusReading(false); setJourneyStep(0); setMode('explorar'); setSelectedNode(null); setDisagreed(false); setDraft(''); setFeedback(null);
    setPlacements({}); setHistory([]); setGrades({}); setShowWhyHidden(false);
  }, [summaryId]);

  if (loading) {
    return <div role="status" className="py-24 text-center text-[var(--dim)]"><Waypoints className="mx-auto mb-3 h-8 w-8 animate-pulse" />Carregando o mapa e suas evidências…</div>;
  }

  if (!summaryId || !map || !summary) {
    if (summaryId && !summary) {
      return (
        <div className="ni-main crivo-visual space-y-5">
          <button onClick={() => setSearchParams({})} className="inline-flex items-center text-sm font-medium text-[var(--text)]">
            <ArrowLeft className="mr-2 h-4 w-4" />Voltar ao Visual
          </button>
          <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950/20">
            <h1 className="font-bold">Capítulo indisponível</h1>
            <p className="mt-2 text-sm">Este capítulo não existe mais. O histórico de evidências continua no Caderno de Erros.</p>
          </div>
        </div>
      );
    }
    return (
      <div className="ni-main crivo-visual crivo-visual--tech crivo-visual--atlas">
        <VisualLibrary onOpen={(id) => setSearchParams({ summary: id })} preferencias={preferencias} />
      </div>
    );
  }


  // A prancha vem do registro, não de um componente fixo: é o que permite
  // ilustrar um capítulo novo sem tocar nesta tela. Cena autoral primeiro;
  // instrumento manipulável quando não há cena desenhada para o capítulo.
  //
  // Antes daqui saía um `return` que descartava a tela inteira quando não havia
  // prancha — e não era só a ilustração que sumia: iam junto o mapa, os três
  // modos e o diagnóstico, em 576 dos 613 capítulos. O aviso agora é uma peça
  // dentro da tela, não a tela.
  const representation = resolveVisualRepresentation(summary);
  const question = summary.retrieval[0] ?? null;
  // A relação de índice i é desenhada sobre a aresta de índice i. O vínculo é
  // convencional — relação vem da pergunta de recuperação, aresta vem da
  // sequência das seções — mas precisa ser estável: marcar as N primeiras
  // arestas fazia a lacuna pular de lugar quando a ordem de ocultação mudava.
  const hiddenEdgeIds = mode === 'reconstruir'
    ? hidden
        .map((item) => map.relations.findIndex((relation) => relation.id === item.relationId))
        .flatMap((index) => (index >= 0 && index < map.edges.length ? [map.edges[index].id] : []))
    : [];
  const bank = map.relations.map((relation) => relation.label);
  const usedLabels = Object.values(placements);

  const place = (relationId: string, label: string) => {
    setHistory((items) => [...items, placements]);
    setPlacements((current) => ({ ...current, [relationId]: label }));
    setGrades((current) => {
      const next = { ...current };
      delete next[relationId];
      return next;
    });
  };

  const submitReconstruction = () => {
    const graded: Record<string, { grade: ReconstructionGrade; feedback: string }> = {};
    for (const item of hidden) {
      const answer = placements[item.relationId];
      if (!answer) continue;
      const result = gradeReconstruction(map, item.relationId, answer);
      graded[item.relationId] = { grade: result.grade, feedback: result.feedback };
    }
    setGrades(graded);
    // A reconstrução vira evidência pela mesma porta da recuperação ativa: o que
    // ela montou é avaliado por evaluateRetrievalAnswer, então o Caderno de Erros
    // e as revisões leem exatamente o que o mapa leu.
    if (question && Object.keys(placements).length > 0) {
      const written = Object.values(placements).join('. ');
      const evaluation = evaluateRetrievalAnswer(question, written);
      update(summary.id, (current) => applySummaryAttempt({ [summary.id]: current }, summary, question, { answer: written, ...evaluation })[summary.id]);
    }
  };

  const submitRecall = () => {
    if (!question || !draft.trim()) return;
    const evaluation = evaluateRetrievalAnswer(question, draft);
    update(summary.id, (current) => applySummaryAttempt({ [summary.id]: current }, summary, question, { answer: draft, ...evaluation })[summary.id]);
    setFeedback({ matched: evaluation.matchedElements, missing: evaluation.firstMissingElement });
  };

  const journeyTopic = curriculumTopicForSummary(summary);
  return (
    <MolduraTecnologicaContext.Provider value={false}>
    {/* ni-main dá as margens que toda tela tem: sem ele o Visual encostava na
        barra lateral e na borda direita do iPad. */}
    <div className={`ni-main crivo-visual crivo-visual--atlas${tecnologico ? ' crivo-visual--tech' : ''} crivo-visual--focused-study${Lugar ? ' vs-lugar dark' : ''}`}>
      <div className={Lugar ? 'vs-lugar-tela' : 'contents'} data-frente={contextoDoLugar.ativo || undefined}>
      <header className="vs-topic-bar">
        <button onClick={() => setSearchParams({})} className="vs-back-button" aria-label="Voltar à biblioteca visual">
          <ArrowLeft aria-hidden="true" />
        </button>
        <div className="vs-topic-identity">
          <span>{summary.subject}{summary.topic !== summary.title ? ` / ${summary.topic}` : ''}</span>
          {/* Título da página para leitor de tela; o <strong> fica porque o CSS
              do cabeçalho (três temas) mira nele. */}
          <strong role="heading" aria-level={1}>{summary.title}</strong>
        </div>
        <button
          type="button"
          className="vs-domain-toggle"
          aria-label="Mostrar domínio"
          title="Mostrar domínio"
          aria-pressed={mostrarDominio}
          onClick={() => setMostrarDominio((v) => !v)}
        >
          <ChartNoAxesColumn aria-hidden="true" />
          <span>Mostrar domínio</span>
        </button>
        <nav className="vs-chapter-nav" aria-label="Navegação entre capítulos">
          <button
            type="button"
            className="vs-chapter-nav-btn"
            disabled={!prevChapter}
            aria-label={prevChapter ? `Anterior: ${prevChapter.title}` : 'Anterior (primeiro capítulo da disciplina)'}
            title={prevChapter ? `Anterior: ${prevChapter.title}` : 'Primeiro capítulo da disciplina'}
            onClick={() => prevChapter && setSearchParams({ summary: prevChapter.id })}
          >
            <ChevronLeft aria-hidden="true" />
            <span>Anterior</span>
          </button>
          <span className="vs-chapter-nav-pos">
            <span className="sr-only">Capítulo {chapterIndex + 1} de {subjectChapters.length} em {summary.subject}</span>
            <span aria-hidden="true">{chapterIndex + 1} / {subjectChapters.length}</span>
          </span>
          <button
            type="button"
            className="vs-chapter-nav-btn"
            disabled={!nextChapter}
            aria-label={nextChapter ? `Próximo: ${nextChapter.title}` : 'Próximo (último capítulo da disciplina)'}
            title={nextChapter ? `Próximo: ${nextChapter.title}` : 'Último capítulo da disciplina'}
            onClick={() => nextChapter && setSearchParams({ summary: nextChapter.id })}
          >
            <span>Próximo</span>
            <ChevronRight aria-hidden="true" />
          </button>
        </nav>
      </header>

      {syncError && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{syncError}</div>}

      <div className="vs-study-toolbar">
      <div className="vs-mode-row">
      <div role="tablist" aria-label="Modo de estudo" className="vs-modes">
        {MODES.map((key) => (
          <button
            key={key}
            id={`visual-mode-${key}`}
            role="tab"
            aria-selected={mode === key}
            aria-controls={`visual-mode-panel-${key}`}
            tabIndex={mode === key ? 0 : -1}
            onClick={() => changeMode(key)}
            onKeyDown={(event) => {
              const current = MODES.indexOf(key);
              const next = event.key === 'ArrowRight' ? (current + 1) % MODES.length
                : event.key === 'ArrowLeft' ? (current - 1 + MODES.length) % MODES.length
                  : event.key === 'Home' ? 0 : event.key === 'End' ? MODES.length - 1 : null;
              if (next === null) return;
              event.preventDefault();
              const nextMode = MODES[next];
              changeMode(nextMode);
              document.getElementById(`visual-mode-${nextMode}`)?.focus();
            }}
            className="transition"
          >
            <ModeGlyph mode={key} />
            {MODE_LABEL[key]}
          </button>
        ))}
      </div>
      {Lugar && mode === 'explorar' && <div className="vs-vista-toggle" role="group" aria-label="Vista do capítulo">
        <button type="button" aria-pressed={vista === 'cena'} onClick={() => setEsquemaDe(null)}><Box aria-hidden="true" />Cena 3D</button>
        <button type="button" aria-pressed={vista === 'esquema'} onClick={() => setEsquemaDe(summary.id)}><LayoutPanelTop aria-hidden="true" />Esquema</button>
      </div>}

      </div>
      </div>
      {Lugar && <div className="vs-lugar-cena" hidden={!contextoDoLugar.ativo} data-chapter-scene={contextoDoLugar.ativo ? summary.id : undefined} data-chapter-subject={summary.subject}><LugarContext.Provider value={contextoDoLugar}>
        <Suspense fallback={<p role="status">Preparando a cena…</p>}><Lugar key={`lugar-${summary.id}`} /></Suspense>
      </LugarContext.Provider></div>}
      </div>

      {mostrarDominio && (
        <section className="vs-domain" aria-label="Domínio de cada conceito do capítulo">
          <ol>
            {map.nodes.map((no) => {
              const estado = states[no.id] ?? 'nao-avaliado';
              return (
                <li key={no.id} data-state={estado}>
                  <span className="vs-swatch" aria-hidden="true" />
                  <b>{no.label}</b>
                  <span>{NODE_STATE_LABEL[estado]}</span>
                </li>
              );
            })}
          </ol>
          <div className="vs-domain-legend">
            <span className="vs-domain-legend-title">Legenda dos estados</span>
            <ul>
              {(Object.keys(NODE_STATE_LABEL) as NodeState[]).map((estado) => (
                <li key={estado} data-state={estado}>
                  <span className="vs-swatch" aria-hidden="true" />{NODE_STATE_LABEL[estado]}
                </li>
              ))}
            </ul>
            {/* A regressão fica fora da escada de propósito (NODE_STATE_RANK):
                é alerta sobre um degrau perdido, não um degrau a mais. */}
            <p>Possível regressão não é um degrau da escada: é aviso de que um degrau já alcançado deixou de aparecer na evidência.</p>
          </div>
        </section>
      )}

      <div data-study-mode={mode} className={`vs-workspace${!selectedNode && !intervention ? ' vs-workspace--solo' : ''}`}>
        <motion.section key={mode} id={`visual-mode-panel-${mode}`} role="tabpanel" aria-labelledby={`visual-mode-${mode}`} className="vs-main" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : MOTION_DURATION.component }}>
          {mode === 'explorar' && (!Lugar || vista === 'esquema') && (
            <AnimatePresence mode="wait">
              <motion.div
                key={summary.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <VisualArtifact
                  summary={summary}
                  representation={representation}
                  map={map}
                  states={states}
                  selectedId={selectedNode}
                  onSelect={selectNode}
                  hiddenEdgeIds={hiddenEdgeIds}
                  mode={mode}
                  activeIndex={journeyStep}
                  onSelectStep={setJourneyStep}
                  onReadStep={() => setFocusReading(true)}
                  semPalco={!!Lugar}
                />
              </motion.div>
            </AnimatePresence>
          )}

          {mode === 'explorar' && <VisualJourney key={'journey-' + summary.id} summary={summary} initialIndex={journeyStep} onStepChange={setJourneyStep} onPractice={() => changeMode('testar', true)} />}
          {/* Em Explorar o mapa era mais uma leitura do capítulo logo abaixo da
              cena, repetindo as cinco etapas que a leitura guiada já percorre.
              Continua disponível — é por ele que se abre o conceito no
              inspetor —, mas recolhido e depois da leitura. Em Reconstruir ele
              fica na consulta sob demanda, depois do exercício. */}
          {mode === 'explorar' && <details className="vs-mapa-recolhido">
            <summary>Mapa do capítulo e domínio de cada conceito</summary>
            <ConceptChain
              key={'map-' + summary.id}
              map={map}
              states={states}
              selectedId={selectedNode}
              onSelect={selectNode}
              hiddenEdgeIds={hiddenEdgeIds}
              escondendo={false}
            />
          </details>}
          {mode === 'testar' && (
            <section className="vs-practice-panel">
              <h2 tabIndex={-1} className="font-bold">Teste sua compreensão</h2>
              <p className="vs-recall-note mt-2 text-sm" data-visual-representation={representation}>
                Responda sem consultar a leitura.
              </p>
              {question ? (
                <>
                  <p id="visual-recall-question" className="mt-2 font-semibold">{question.prompt}</p>
                  <textarea
                    aria-label="Sua resposta"
                    aria-describedby="visual-recall-question"
                    rows={5}
                    value={draft}
                    onChange={(event) => { setDraft(event.target.value); setFeedback(null); }}
                    placeholder="Escreva sua resposta…"
                    className="mt-3 w-full rounded-xl border border-[var(--line)] bg-transparent p-3"
                  />
                  <details className="mt-2">
                    <summary className="vs-recall-note cursor-pointer text-sm">Preciso de uma pista</summary>
                    <p className="mt-2 text-sm">{question.hint}</p>
                  </details>
                  <button
                    disabled={!draft.trim()}
                    onClick={submitRecall}
                    className="mt-4 rounded-xl bg-[var(--action-primary)] px-4 py-2.5 font-semibold text-[var(--text-inverse)] disabled:opacity-40"
                  >
                    Enviar para correção
                  </button>
                  {feedback && (
                    <div role="status" className="mt-4 rounded-xl bg-[var(--surface2)] p-4 text-sm">
                      <p><strong>Você preservou:</strong> {feedback.matched.length ? feedback.matched.join(', ') : 'ainda nenhuma relação identificável'}</p>
                      {feedback.missing
                        ? <p className="mt-2 text-amber-800 dark:text-amber-300"><strong>Primeiro elo ausente:</strong> {feedback.missing}.</p>
                        : <p className="mt-2 text-emerald-700 dark:text-emerald-300"><strong>Estrutura essencial completa.</strong> {question.transferPrompt}</p>}
                      <div className="vs-practice-next">
                        <button type="button" onClick={readChallenge}>Revisar a leitura</button>
                        <button type="button" onClick={() => changeMode('reconstruir', true)}>Reconstruir relações</button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className="mt-2 text-sm text-[var(--dim)]">Este capítulo ainda não tem pergunta de recuperação.</p>
              )}
            </section>
          )}

          {mode === 'reconstruir' && (
            <section className="vs-practice-panel">
              <h2 tabIndex={-1} className="font-bold">Reconstrução ativa</h2>
              {hidden.length === 0 ? (
                <p className="mt-2 text-sm text-[var(--dim)]">Não há relação para ocultar neste capítulo.</p>
              ) : (
                <>
                  <p className="mt-2 text-sm text-[var(--dim)]">
                    Escolha uma relação para cada lacuna. Você também pode arrastar as opções.
                  </p>
                  <button
                    onClick={() => setShowWhyHidden((value) => !value)}
                    aria-expanded={showWhyHidden}
                    className="mt-1 inline-flex items-center text-sm font-medium text-[var(--text)]"
                  >
                    <HelpCircle className="mr-1.5 h-4 w-4" aria-hidden="true" />Por que estas?
                  </button>
                  {showWhyHidden && (
                    <ul className="mt-2 space-y-1 rounded-xl bg-[var(--surface2)] p-3 text-sm">
                      {hidden.map((item) => <li key={item.relationId}>{item.reason}</li>)}
                    </ul>
                  )}

                  <ol className="mt-4 space-y-4">
                    {hidden.map((item, index) => {
                      const graded = grades[item.relationId];
                      return (
                        <li
                          key={item.relationId}
                          className="vs-gap rounded-xl border border-[var(--line)] p-4"
                          onDragOver={(event) => {
                            if (event.dataTransfer.types.includes('text/plain')) event.preventDefault();
                          }}
                          onDrop={(event) => {
                            event.preventDefault();
                            const label = event.dataTransfer.getData('text/plain');
                            if (bank.includes(label)) place(item.relationId, label);
                          }}
                        >
                          <p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">Lacuna {index + 1}</p>
                          <div className="vs-drop-target" aria-live="polite">
                            <span aria-hidden="true">{placements[item.relationId] ? '✓' : '↳'}</span>
                            {placements[item.relationId]
                              ? displayLabel(placements[item.relationId])
                              : 'Escolha uma opção abaixo'}
                          </div>
                          <div className="vs-bank mt-3 flex flex-wrap gap-2">
                            {bank.map((label) => {
                              const chosen = placements[item.relationId] === label;
                              const takenElsewhere = !chosen && usedLabels.includes(label);
                              return (
                                <button
                                  key={label}
                                  disabled={takenElsewhere}
                                  draggable={!takenElsewhere}
                                  aria-pressed={chosen}
                                  onDragStart={(event) => {
                                    event.dataTransfer.effectAllowed = 'move';
                                    event.dataTransfer.setData('text/plain', label);
                                  }}
                                  onClick={() => place(item.relationId, label)}
                                  className={`rounded-lg border px-3 py-1.5 text-sm disabled:opacity-35 ${
                                    chosen ? 'border-[var(--action-primary)] bg-[var(--surface2)] font-semibold' : 'border-[var(--line)]'
                                  }`}
                                >
                                  {displayLabel(label)}
                                </button>
                              );
                            })}
                          </div>
                          {graded && (
                            <p
                              role="status"
                              className={`mt-3 rounded-lg p-3 text-sm ${
                                graded.grade === 'correta' ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : graded.grade === 'parcial' ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200'
                                    : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                              }`}
                            >
                              {graded.feedback}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      disabled={Object.keys(placements).length === 0}
                      onClick={submitReconstruction}
                      className="rounded-xl bg-[var(--action-primary)] px-4 py-2.5 font-semibold text-[var(--text-inverse)] disabled:opacity-40"
                    >
                      Conferir reconstrução
                    </button>
                    <button
                      disabled={history.length === 0}
                      onClick={() => { setPlacements(history[history.length - 1]); setHistory((items) => items.slice(0, -1)); setGrades({}); }}
                      className="inline-flex items-center rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-medium disabled:opacity-40"
                    >
                      <Undo2 className="mr-1.5 h-4 w-4" aria-hidden="true" />Desfazer
                    </button>
                    <button
                      onClick={() => { setPlacements({}); setHistory([]); setGrades({}); setReconstructionRound({ chapterId: summary.id, relations: suggestedHidden }); }}
                      className="inline-flex items-center rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-medium"
                    >
                      <RotateCcw className="mr-1.5 h-4 w-4" aria-hidden="true" />Reiniciar
                    </button>
                  </div>
                </>
              )}
            </section>
          )}
          {mode === 'reconstruir' && <details className="vs-rebuild-map" open={showStudyReference}>
            <summary onClick={event => { event.preventDefault(); setShowStudyReference(value => !value); }}>
              {summary.id === 'summary-biologia-biotecnologia' ? 'Consultar mapa do capítulo' : 'Consultar cena e mapa do capítulo'}
            </summary>
            {showStudyReference && <>
              {summary.id !== 'summary-biologia-biotecnologia' && <VisualArtifact
                summary={summary} representation={representation} map={map} states={states}
                selectedId={selectedNode} onSelect={selectNode} hiddenEdgeIds={hiddenEdgeIds}
                mode="reconstruir" activeIndex={journeyStep} onSelectStep={setJourneyStep}
              />}
              <ConceptChain map={map} states={states} selectedId={selectedNode} onSelect={selectNode} hiddenEdgeIds={hiddenEdgeIds} escondendo />
            </>}
          </details>}
        </motion.section>


        {mode === 'explorar' && selectedNode ? (
          <>
            <button type="button" className="vs-inspector-backdrop" onClick={closeInspector} aria-label="Fechar conceito selecionado" />
            <aside className="vs-inspector-shell" aria-label="Conceito selecionado">
              <Inspector
                map={map}
                summary={summary}
                nodeId={selectedNode}
                answers={answers}
                disagreed={disagreed}
                onClose={closeInspector}
                onDisagree={() => setDisagreed((value) => !value)}
                onModeChange={changeMode}
                onOpenSummary={(sectionId) => navigate('/resumos?summary=' + encodeURIComponent(summary.id) + '#' + sectionId)}
              />
            </aside>
          </>
        ) : mode === 'explorar' && intervention ? (
          <aside className="vs-priority-panel">
            <span className="vs-priority-kicker"><Compass aria-hidden="true" /> Diagnóstico vivo</span>
            <h2>Seu próximo elo</h2>
            <StateBadge state={intervention.state} />
            <p><strong>{displayLabel(intervention.label)}</strong></p>
            <p>{intervention.why}</p>
            <small>{CONFIDENCE_LABEL[intervention.confidence]}</small>
            <button type="button" onClick={() => changeMode('reconstruir')}>{intervention.action}</button>
          </aside>
        ) : null}
      </div>
      {journeyTopic && <StudyJourneyLinks topicId={journeyTopic.id} chapter={summary.topic} current="visual" />}
    </div>
    </MolduraTecnologicaContext.Provider>
  );
}
