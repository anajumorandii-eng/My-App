import { StudyJourneyLinks } from '../components/StudyJourneyLinks';
import { useStudyDataRevision } from '../hooks/useStudyDataRevision';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AiErrorNotice } from '../components/AiErrorNotice';
import { DemoNotice, ExampleBadge } from '../components/DemoNotice';
import { Button } from '../components/ui/Button';
import { isExampleErrorLog } from '../lib/exampleData';
import React, { useEffect, useMemo, useState } from 'react';
import { mockErrorLogs, mockTopics } from '../data/mockData';
import { ErrorLog } from '../types';
import { useAuth } from '../context/AuthContext';
import { getUserErrorLogs, addUserErrorLog } from '../lib/userData';
import { aiErrorMessage, requestAiTextStream } from '../lib/aiClient';
import { ERROR_TYPE_LABELS as TYPE_LABELS, INTERVENTION_LABELS, CONFIDENCE_LABELS } from '../lib/errorLabels';
import { AiText } from '../components/AiText';
import { BookX, Plus, Sparkles, Stethoscope, ChevronDown } from 'lucide-react';
import { ErrorDetail } from '../components/ErrorDetail';
import { useSummaryProgress } from '../hooks/useSummaryProgress';
import { useQuestions } from '../hooks/useQuestions';
import { interactiveSummaries } from '../data/interactiveSummaries';
import { discursiveQuestions } from '../data/discursiveQuestions';
import { canonicalExamBoard } from '../lib/questionExamFilters';
import { resolveErrorExamSource } from '../lib/errorExamSource';
import { medicineReviewPath } from '../lib/medicinePreparation';
import SummaryErrorsPanel from '../components/SummaryErrorsPanel';
import { Panel } from '../components/ui/Panel';
import { PALETTES, PALETTE_INK } from '../prototypes/NucleoInstrumentalPrototype';
import { SUBJECT_ICONS } from './Dashboard';

const OUTCOME_LABELS: Record<NonNullable<ErrorLog['outcomeRating']>, string> = {
  melhorou: 'Melhorou',
  sem_mudanca: 'Sem mudança',
  ainda_dificil: 'Ainda difícil',
};

const BOARD_FILTERS = ['Famerp', 'Unifesp'] as const;
const EMPTY_LOGS: ErrorLog[] = [];
const discursiveById = new Map(discursiveQuestions.map(question => [question.id, question]));

export default function Erros() {
  const { user } = useAuth();
  const userId = user?.uid ?? null;
  const dataRevision = useStudyDataRevision(user?.uid, 'errors');
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const selectedRecord = searchParams.get('registro');
  const scopeBoard = BOARD_FILTERS.find(board => canonicalExamBoard(board) === canonicalExamBoard(searchParams.get('banca') ?? ''));
  const { progress: summaryProgress } = useSummaryProgress();
  const [snapshot, setSnapshot] = useState({ userId: null as string | null, logs: mockErrorLogs });
  const logs = snapshot.userId === userId ? snapshot.logs : userId ? EMPTY_LOGS : mockErrorLogs;
  const [typeFilter, setTypeFilter] = useState<ErrorLog['type'] | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ topicId: mockTopics[0].id, type: 'unknown' as ErrorLog['type'], notes: '' });
  const [syncError, setSyncError] = useState<string | null>(null);
  const [generatingHypothesisFor, setGeneratingHypothesisFor] = useState<string | null>(null);
  // Fica no cartão do erro: no topo da página a falha passava sem ser vista.
  const [explainError, setExplainError] = useState<{ log: ErrorLog; message: string } | null>(null);
  const [openId, setOpenId] = useState<string | null>(selectedRecord);
  const [showResolved, setShowResolved] = useState(false);
  // Registros novos já trazem a banca. O banco integral só é necessário
  // para identificar a origem de uma questão anterior a esse campo.
  const needsCatalog = Boolean(userId && logs.some(log =>
    (scopeBoard || log.id === openId) && !log.examBoard && log.questionId &&
    !log.questionId.startsWith('manual_') && !discursiveById.has(log.questionId)));
  const [loadCatalog, setLoadCatalog] = useState(false);
  useEffect(() => { if (needsCatalog) setLoadCatalog(true); }, [needsCatalog]);
  const { questions, loading: questionsLoading } = useQuestions(false, loadCatalog);
  useEffect(() => { if (selectedRecord) setOpenId(selectedRecord); }, [selectedRecord]);

  useEffect(() => {
    setSyncError(null);
    if (!userId) return;
    let cancelled = false;
    getUserErrorLogs(userId)
      .then((data) => {
        if (!cancelled) setSnapshot({ userId, logs: data });
      })
      .catch((error) => {
        console.error('Failed to load error logs:', error);
        if (!cancelled) setSyncError('Não foi possível carregar seus erros salvos. Tente abrir o Caderno de novo.');
      });
    return () => {
      cancelled = true;
    };
  }, [userId, dataRevision]);

  const questionById = useMemo(() => new Map(questions.map(question => [question.id, question])), [questions]);
  const examSources = useMemo(() => new Map(logs.map(log => [
    log.id,
    resolveErrorExamSource(log, questionById.get(log.questionId) ?? discursiveById.get(log.questionId)),
  ])), [logs, questionById]);
  const scopeLogs = useMemo(() => {
    if (!scopeBoard) return logs;
    if (!userId) return EMPTY_LOGS;
    return logs.filter(log => examSources.get(log.id)?.board === canonicalExamBoard(scopeBoard));
  }, [examSources, logs, scopeBoard, userId]);
  const loading = Boolean(userId && !syncError && (snapshot.userId !== userId || (needsCatalog && (!loadCatalog || questionsLoading))));

  const setLogs = (update: (records: ErrorLog[]) => ErrorLog[]) => {
    setSnapshot(previous => {
      const current = previous.userId === userId ? previous.logs : userId ? EMPTY_LOGS : mockErrorLogs;
      return { userId, logs: update(current) };
    });
  };

  const filtered = useMemo(
    () => selectedRecord ? scopeLogs.filter((log) => log.id === selectedRecord) : scopeLogs
      .filter((l) => (showResolved ? Boolean(l.resolvedAt) : !l.resolvedAt))
      .filter((l) => typeFilter === 'all' || l.type === typeFilter),
    [scopeLogs, typeFilter, selectedRecord, showResolved]
  );

  const countsByType = useMemo(() => {
    const counts: Partial<Record<ErrorLog['type'], number>> = {};
    scopeLogs.filter((l) => Boolean(l.resolvedAt) === showResolved).forEach((l) => {
      counts[l.type] = (counts[l.type] ?? 0) + 1;
    });
    return counts;
  }, [scopeLogs, showResolved]);

  const addLog = async () => {
    if (!form.notes.trim()) return;
    const topic = mockTopics.find((t) => t.id === form.topicId);
    const newLog: ErrorLog = {
      id: `err_${Date.now()}`,
      topicId: form.topicId,
      questionId: `manual_${Date.now()}`,
      date: new Date().toISOString(),
      type: form.type,
      notes: form.notes.trim(),
      // Registrar sem saber o motivo é dado honesto: segue pedindo diagnóstico.
      ...(form.type === 'unknown' ? { confidence: 'baixa' as const } : {}),
    };
    setLogs((prev) => [newLog, ...prev]);
    setForm({ topicId: mockTopics[0].id, type: 'unknown', notes: '' });
    setShowForm(false);

    if (user) {
      addUserErrorLog(user.uid, newLog).catch((error) => {
        console.error('Failed to save error log:', error);
        setSyncError('Esse erro não foi salvo na nuvem — pode não persistir.');
      });
    }

    setGeneratingHypothesisFor(newLog.id);
    setExplainError(null);
    try {
      let acumulado = '';
      const data = await requestAiTextStream('error-hypothesis', {
        topic: topic?.name ?? 'Tópico desconhecido',
        subject: topic?.subject ?? 'Matéria desconhecida',
        errorType: TYPE_LABELS[newLog.type],
        notes: newLog.notes,
      }, (delta) => {
        acumulado += delta;
        setLogs((prev) => prev.map((l) => (l.id === newLog.id ? { ...l, aiHypothesis: acumulado } : l)));
      });
      const withHypothesis: ErrorLog = { ...newLog, aiHypothesis: data.text };
      setLogs((prev) => prev.map((l) => (l.id === newLog.id ? withHypothesis : l)));
      if (user) {
        addUserErrorLog(user.uid, withHypothesis).catch((error) => {
          console.error('Failed to save AI hypothesis:', error);
        });
      }
    } catch (error) {
      console.error('Failed to generate AI hypothesis:', error);
      setLogs((prev) => prev.map((l) => (l.id === newLog.id ? { ...l, aiHypothesis: undefined } : l)));
      setExplainError({ log: newLog, message: aiErrorMessage(error) });
    } finally {
      setGeneratingHypothesisFor(null);
    }
  };

  const updateLog = (updated: ErrorLog) => {
    setLogs((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    if (user) {
      addUserErrorLog(user.uid, updated).catch((error) => {
        console.error('Failed to update error log:', error);
        setSyncError('Essa atualização não foi salva na nuvem — pode não persistir.');
      });
    }
  };

  // Explicação pedida ao abrir um erro já registrado (a do registro manual só
  // nascia no momento do cadastro, e os erros da correção guiada ficavam sem).
  const explainLog = async (log: ErrorLog) => {
    const topic = mockTopics.find((t) => t.id === log.topicId);
    setGeneratingHypothesisFor(log.id);
    setExplainError(null);
    try {
      let acumulado = '';
      const notes = [log.breakPoint && `Critério perdido: ${log.breakPoint}`, log.notes, log.evidence && `Resposta da estudante: ${log.evidence}`, log.reflection && `Relato da estudante: ${log.reflection}`].filter(Boolean).join('\n');
      const data = await requestAiTextStream('error-hypothesis', {
        topic: topic?.name ?? 'Tópico desconhecido', subject: topic?.subject ?? 'Matéria desconhecida', errorType: TYPE_LABELS[log.type], notes,
      }, (delta) => { acumulado += delta; setLogs((prev) => prev.map((l) => (l.id === log.id ? { ...l, aiHypothesis: acumulado } : l))); });
      updateLog({ ...log, aiHypothesis: data.text });
    } catch (error) {
      setLogs((prev) => prev.map((l) => (l.id === log.id ? { ...l, aiHypothesis: undefined } : l)));
      setExplainError({ log, message: aiErrorMessage(error) });
    } finally {
      setGeneratingHypothesisFor(null);
    }
  };

  const setInterventionStatus = (log: ErrorLog, interventionStatus: ErrorLog['interventionStatus']) =>
    updateLog({ ...log, interventionStatus });

  const setOutcomeRating = (log: ErrorLog, outcomeRating: ErrorLog['outcomeRating']) =>
    updateLog({ ...log, outcomeRating });

  return (
    <div className="ni-main">
      {/* Route Breadcrumb */}
      <div className="ni-route">
        <span>ANÁLISE</span>
        <i />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-[var(--action-primary)] text-[var(--text-inverse)]">
            <BookX className="w-3 h-3" />
          </span>
          DIAGNÓSTICO
        </span>
        <i />
        <b>CADERNO DE ERROS</b>
      </div>

      {/* Main Title */}
      <div className="ni-title">
        <div>
          <h1>Transforme erros em acertos estruturados.</h1>
          <p>Diagnóstico por tipo de erro, causa raiz e intervenção — cada registro vira insumo para o motor de repetição.</p>
        </div>
        <div className="ni-state">
          <i /> {scopeLogs.length} {scopeLogs.length === 1 ? 'erro registrado' : 'erros registrados'}
        </div>
      </div>

      <DemoNotice example={scopeLogs.some(isExampleErrorLog) ? 'O registro marcado como exemplo não é seu.' : undefined} />
      {syncError && <p className="text-xs text-rose-500 mb-2">{syncError}</p>}

      {/* Actions & Filters */}
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <label className="crivo-topic-filter">
          <span>Banca</span>
          <select value={scopeBoard ?? ''} onChange={event => {
            const board = event.target.value;
            setTypeFilter('all');
            setShowResolved(false);
            setShowForm(false);
            setSearchParams(previous => {
              const next = new URLSearchParams(previous);
              next.delete('registro');
              if (board) next.set('banca', board);
              else next.delete('banca');
              return next;
            });
          }}>
            <option value="">Todas as bancas</option>
            {BOARD_FILTERS.map(board => <option key={board}>{board}</option>)}
          </select>
        </label>
        {scopeBoard && <Link className="inline-flex min-h-11 items-center text-sm underline" to={medicineReviewPath(scopeBoard, selectedRecord ?? undefined)}>Ver revisitas da {scopeBoard}</Link>}
        <div className="ni-subjects" style={{ margin: 0 }}>
          <button
            onClick={() => setTypeFilter('all')}
            style={
              typeFilter === 'all'
                ? { backgroundColor: 'color-mix(in srgb, var(--primary) 18%, transparent)', color: 'var(--text)', borderRadius: '4px', padding: '2px 8px' }
                : undefined
            }
          >
            Todos ({scopeLogs.filter(log => Boolean(log.resolvedAt) === showResolved).length})
          </button>
          {Object.entries(TYPE_LABELS).map(([value, label]) => {
            const count = countsByType[value as ErrorLog['type']];
            if (!count) return null;
            const active = typeFilter === value;
            return (
              <button
                key={value}
                onClick={() => setTypeFilter(value as ErrorLog['type'])}
                style={
                  active
                    ? { backgroundColor: 'color-mix(in srgb, var(--primary) 18%, transparent)', color: 'var(--text)', borderRadius: '4px', padding: '2px 8px' }
                    : undefined
                }
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

        {!scopeBoard && <button
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--action-primary)] text-[var(--text-inverse)] hover:bg-action-primary-hover transition-colors"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" />
          Registrar erro
        </button>}
      </div>

      {/* Manual log form */}
      {showForm && !scopeBoard && (
        <Panel subject="História" className="ni-panel p-6 space-y-4 mb-4">
          <h3 className="font-display font-medium text-base text-[var(--text)]">Novo Registro de Erro</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--dim)] mb-1">Tópico</label>
              <select
                value={form.topicId}
                onChange={(e) => setForm((f) => ({ ...f, topicId: e.target.value }))}
                className="w-full bg-[var(--surface2)] text-[var(--text)] border border-[var(--line)] rounded-lg px-3 py-2 text-xs outline-none focus:border-[var(--primary)]"
              >
                {mockTopics.map((t) => (
                  <option key={t.id} value={t.id} className="text-zinc-900 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900">{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--dim)] mb-1">Tipo de erro</label>
              <select
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as ErrorLog['type'] }))}
                className="w-full bg-[var(--surface2)] text-[var(--text)] border border-[var(--line)] rounded-lg px-3 py-2 text-xs outline-none focus:border-[var(--primary)]"
              >
                {Object.entries(TYPE_LABELS).map(([value, label]) => (
                  <option key={value} value={value} className="text-zinc-900 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900">{label}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--dim)] mb-1">O que aconteceu no raciocínio?</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              rows={3}
              placeholder="Descreva o passo específico onde o raciocínio divergiu do gabarito..."
              className="w-full bg-[var(--surface2)] text-[var(--text)] border border-[var(--line)] rounded-lg px-3 py-2 text-xs outline-none focus:border-[var(--primary)]"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={addLog}
              disabled={!form.notes.trim()}
              className="px-4 py-2 bg-[var(--action-primary)] text-[var(--text-inverse)] disabled:opacity-50 rounded-lg text-xs font-semibold transition-opacity"
            >
              Salvar Registro
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-3 py-2 border border-[var(--line)] rounded-lg text-xs text-[var(--dim)] hover:text-[var(--text)]"
            >
              Cancelar
            </button>
          </div>
        </Panel>
      )}

      {selectedRecord && (
        <div className="ni-panel p-3 mb-3 text-sm">
          <p>Registro selecionado pela revisita</p>
          {(() => { const log = logs.find(item => item.id === selectedRecord); return log && mockTopics.some(t => t.id === log.topicId) ? <div className="my-2"><StudyJourneyLinks topicId={log.topicId} /></div> : null; })()}
          <button type="button" className="ni-link min-h-11" onClick={() => setSearchParams(previous => {
            const next = new URLSearchParams(previous);
            next.delete('registro');
            return next;
          })}>Voltar à lista de erros</button>
        </div>
      )}
      {!selectedRecord && (
        <div role="tablist" aria-label="Situação dos erros" className="flex gap-2 mb-3">
          <button type="button" role="tab" aria-selected={!showResolved} onClick={() => setShowResolved(false)} className={`min-h-11 px-3 py-1.5 rounded-lg text-xs border ${!showResolved ? 'bg-[var(--action-primary)] text-[var(--text-inverse)] border-transparent' : 'border-[var(--line)]'}`}>Ativos ({scopeLogs.filter((l) => !l.resolvedAt).length})</button>
          <button type="button" role="tab" aria-selected={showResolved} onClick={() => setShowResolved(true)} className={`min-h-11 px-3 py-1.5 rounded-lg text-xs border ${showResolved ? 'bg-[var(--action-primary)] text-[var(--text-inverse)] border-transparent' : 'border-[var(--line)]'}`}>Superados ({scopeLogs.filter((l) => l.resolvedAt).length})</button>
        </div>
      )}
      {/* List of error logs */}
      <div className="space-y-3">
        {filtered.map((log) => {
          const topic = mockTopics.find((t) => t.id === log.topicId);
          const source = examSources.get(log.id);
          const subPalette = PALETTES[topic?.subject ?? 'História'] ?? PALETTES.História;
          const SubjIcon = SUBJECT_ICONS[topic?.subject ?? 'História'] ?? BookX;

          return (
            <Panel
              key={log.id}
              subject={topic?.subject ?? 'História'}
              interactive
              className="ni-panel p-5 transition-colors"
            >
              <button type="button" aria-expanded={openId === log.id} onClick={() => setOpenId(openId === log.id ? null : log.id)}
                className="w-full text-left flex flex-wrap sm:flex-nowrap items-center justify-between mb-2 gap-2">
                <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                  {isExampleErrorLog(log) && <ExampleBadge />}
                  <span
                    className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"
                    style={{ backgroundColor: subPalette.primary, color: PALETTE_INK }}
                  >
                    <SubjIcon className="w-3 h-3" />
                    {TYPE_LABELS[log.type]}
                  </span>
                  <span className="font-display font-medium text-sm text-[var(--text)]">{topic?.name ?? 'Tópico'}</span>
                </div>
                <span className="flex items-center gap-2 shrink-0 text-[11px] font-mono text-[var(--dim)]">
                  {new Date(log.date).toLocaleDateString('pt-BR')}
                  <span className="inline-flex items-center gap-1 font-sans text-[var(--text)]">{openId === log.id ? 'Fechar' : 'Abrir erro'}<ChevronDown className={`w-3.5 h-3.5 transition-transform ${openId === log.id ? 'rotate-180' : ''}`} aria-hidden /></span>
                </span>
              </button>

              {source && <p className="text-xs text-[var(--dim)] mb-2">{source.board}{source.year ? ` · ${source.year}` : ''}</p>}
              <p className="text-xs text-[var(--text)] leading-relaxed mb-1">{log.breakPoint || log.notes}</p>
              {log.breakPoint && log.notes && (
                <p className="text-[11px] text-[var(--dim)] mb-2">{log.notes}</p>
              )}
              {log.evidence && openId !== log.id && (
                <p className="text-[11px] text-[var(--dim)] mb-2">Evidência: <span className="text-[var(--text)]">{log.evidence}</span></p>
              )}
              {log.confidence && (
                <p className="text-[11px] font-mono text-[var(--dim)] mb-2">{CONFIDENCE_LABELS[log.confidence]}</p>
              )}

              {openId === log.id && (
                <ErrorDetail log={log} objectiveQuestion={questionById.get(log.questionId)} onUpdate={updateLog} onExplain={(l) => void explainLog(l)} explaining={generatingHypothesisFor === log.id} />
              )}

              {openId !== log.id && log.aiHypothesis && (
                <div className="mt-3 p-3 rounded-lg border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-xs text-[var(--text)]">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 subject-text shrink-0 mt-0.5" />
                    <AiText text={log.aiHypothesis} className="flex-1" />
                  </div>
                </div>
              )}
              {!log.aiHypothesis && generatingHypothesisFor === log.id && (
                <div className="mt-3 flex items-center p-2.5 rounded-lg bg-[var(--surface2)] text-xs text-[var(--dim)]">
                  <Sparkles className="w-3.5 h-3.5 mr-2 animate-pulse subject-text" />
                  Gerando hipótese analítica com IA...
                </div>
              )}

              {explainError?.log.id === log.id && (
                <AiErrorNotice className="mt-3" message={explainError.message}
                  onRetry={() => void explainLog({ ...log, reflection: explainError.log.reflection ?? log.reflection })} />
              )}

              {log.proposedIntervention && (
                <div className="mt-3 p-3 rounded-lg bg-[var(--surface2)] border border-[var(--line)] text-xs">
                  <div className="flex items-start gap-2 mb-2">
                    <Stethoscope className="w-4 h-4 subject-text shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[var(--text)]">{INTERVENTION_LABELS[log.proposedIntervention.type]}</p>
                      <p className="text-[var(--dim)] mt-0.5">{log.proposedIntervention.description}</p>
                    </div>
                  </div>
                  {(!log.interventionStatus || log.interventionStatus === 'pendente') && (
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => setInterventionStatus(log, 'concluida')}
                        className="px-2.5 py-1 rounded text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                      >
                        Marcar como feita
                      </button>
                      <button
                        onClick={() => setInterventionStatus(log, 'recusada')}
                        className="px-2.5 py-1 rounded text-xs font-medium border border-[var(--line)] text-[var(--dim)] hover:text-[var(--text)]"
                      >
                        Não vou fazer
                      </button>
                    </div>
                  )}
                  {log.interventionStatus === 'concluida' && !log.outcomeRating && (
                    <div className="flex gap-2 mt-2 flex-wrap items-center">
                      <span className="text-[11px] text-[var(--dim)] mr-1">Como foi?</span>
                      {(Object.entries(OUTCOME_LABELS) as [NonNullable<ErrorLog['outcomeRating']>, string][]).map(([value, label]) => (
                        <button
                          key={value}
                          onClick={() => setOutcomeRating(log, value)}
                          className="px-2 py-0.5 rounded text-xs border border-[var(--line)] text-[var(--dim)] hover:border-[var(--primary)] hover:text-[var(--text)] transition-colors"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  {log.interventionStatus === 'concluida' && log.outcomeRating && (
                    <p className="text-xs text-emerald-500 mt-2 font-medium">Feita — {OUTCOME_LABELS[log.outcomeRating]}</p>
                  )}
                  {log.interventionStatus === 'recusada' && (
                    <p className="text-xs text-[var(--dim)] mt-2">Recusada</p>
                  )}
                </div>
              )}
            </Panel>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12 border border-dashed border-[var(--line)] rounded-xl text-[var(--dim)] text-xs px-4">
            <p role="status">
              {loading ? 'Carregando registros…'
                : syncError && snapshot.userId !== userId ? 'Registros indisponíveis agora.'
                : selectedRecord ? 'O registro desta revisita não foi encontrado.'
                : scopeBoard && !userId ? `Entre na sua conta para ver seus registros de ${scopeBoard}.`
                : showResolved ? 'Nenhum erro superado ainda. Quando refizer e acertar, marque o erro como superado.'
                : logs.length === 0 ? 'Seu Caderno está vazio. Resolva questões e guarde aqui o que errar, ou registre um erro de uma prova ou lista.'
                : 'Nenhum erro ativo nessa categoria.'}
            </p>
            {logs.length === 0 && !loading && !syncError && !selectedRecord && !scopeBoard && (
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <Button onClick={() => navigate('/questoes')}>Resolver questões</Button>
                <Button variant="secondary" onClick={() => setShowForm(true)}>Registrar erro</Button>
              </div>
            )}
            {scopeBoard && !loading && !selectedRecord && (
              <Link to={`/questoes?board=${canonicalExamBoard(scopeBoard)}`} className="ni-link inline-flex min-h-11 items-center text-sm">Treinar questões de {scopeBoard}</Link>
            )}
          </div>
        )}
      </div>

      {/* Depois da lista principal: os erros dos resumos são outra fonte e só
          aparecem quando existem. */}
      {!scopeBoard && <div className="mt-8"><SummaryErrorsPanel progress={summaryProgress} summaries={interactiveSummaries} /></div>}
    </div>
  );
}
