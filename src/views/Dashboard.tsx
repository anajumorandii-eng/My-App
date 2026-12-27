import React, { useMemo, useState } from 'react';
import { currentStudyPhase } from '../lib/studyPhase';
import { upcomingMilestones } from '../lib/studyRoadmap';
import { useAmbienteDaTela } from './visual-boards/ambiente';
import { ambienteDaMateria } from '../lib/visualAmbiente';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, CalendarClock, CheckCircle2, History, Stethoscope, WifiOff } from 'lucide-react';
import { useDailyPlan } from '../hooks/useDailyPlan';
import { MedicineDailyPreparation } from '../components/MedicinePreparation';
import { useAuth } from '../context/AuthContext';
import { useAdaptiveRankingChange } from '../hooks/useAdaptiveRankingChange';
import { todayInSaoPaulo } from '../features/availability/time';
import { computeBoardSignals, examFocusFor } from '../lib/efficiencyEngine';
import { examsForBoard, daysUntil, sameBoard, VestibularExam } from '../data/examCalendar';
import { inDays, todayLabel } from '../lib/dayLabels';
import { mockTopics } from '../data/mockData';
import { DemoNotice } from '../components/DemoNotice';
import { addPlanFeedback } from '../lib/userData';
import { deriveMasteryOrigin } from '../lib/masteryOrigin';
import { StudyAction, AllocatedStudyAction, RecommendationReason, DisagreeReason, PlanFeedback, RecommendationFactorKind, StudentGoals } from '../types';
import { TodayFocus } from '../features/daily-plan/components/TodayFocus';
import { DecisionSequence } from '../features/daily-plan/components/DecisionSequence';
import { FeedbackStatus } from '../features/daily-plan/components/DisagreeControl';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { PALETTES } from '../prototypes/NucleoInstrumentalPrototype';
import { subjectEvidenceFor } from '../features/daily-plan/components/SubjectEvidence';
import { MOTION_DURATION, MOTION_EASE } from '../design-system/motion/tokens';

export { SUBJECT_ICONS, PALETTES } from '../prototypes/NucleoInstrumentalPrototype';

const REASON_LABELS: Record<RecommendationReason, string> = {
  dominio_insuficiente: 'Domínio ainda insuficiente nesse tópico',
  erro_recorrente: 'Erros recorrentes recentes',
  revisao_urgente: 'Revisão está atrasada',
  prerequisito_bloqueado: 'Um pré-requisito ainda está fraco',
  incidencia_banca_prioritaria: 'Cai bastante na banca que você priorizou',
  proximidade_prova: 'Uma prova relevante está se aproximando',
  tempo_disponivel: 'Coube no seu tempo disponível hoje',
  fase_revisao_intensificada: 'Fase atual do seu plano prioriza revisão (prova se aproximando)',
};

const ACTION_LABELS: Record<StudyAction['type'], string> = {
  review: 'Revisar para consolidar',
  practice: 'Praticar sem apoio',
  theory: 'Reconstruir a base',
  error_analysis: 'Analisar erros recorrentes',
};

// The single most decision-relevant reason, for the one-line summary in
// TodayFocus — tempo_disponivel/fase_revisao_intensificada are about having
// fit the time budget, not about *why* this topic outranked the rest, so
// they're skipped here (they still show up inside "Por que isso?").
function mainReasonFor(action: StudyAction): string {
  const ranked = action.reasons.filter((r) => r !== 'tempo_disponivel' && r !== 'fase_revisao_intensificada');
  const primary = ranked[0] ?? action.reasons[0];
  return primary ? REASON_LABELS[primary] : 'Prioridade calculada a partir do seu histórico de estudo.';
}

const CONTRIBUTION_EPSILON = 0.01;
// Persisted factors retain double precision. A .001 tolerance accepted an
// obsolete multiplier (1.08225) as current after the corpus changed (1.081502…).
const EXAM_MULTIPLIER_EPSILON = 1e-9;

function contributingFactor(action: StudyAction, kind: RecommendationFactorKind) {
  const factor = action.factors?.find((candidate) => candidate.kind === kind);
  return factor && factor.contribution > CONTRIBUTION_EPSILON ? factor : undefined;
}

// RecommendationFactor intentionally stores the aggregate exam multiplier,
// not a board id. Rebuild that aggregate at the snapshot instant and only
// name a board when removing its signal actually lowers the action's score.
// This keeps the disclosure conservative: ties with no uniquely influential
// board produce no exam claim instead of inventing causality.
function causalExamsFor(action: StudyAction, goals: StudentGoals): VestibularExam[] {
  const hasExamReason = action.reasons.some((reason) =>
    reason === 'proximidade_prova' || reason === 'incidencia_banca_prioritaria',
  );
  const factor = contributingFactor(action, 'exam_relevance');
  const topic = mockTopics.find((candidate) => candidate.id === action.topicId);
  const calculatedAt = action.snapshot?.calculatedAt ? new Date(action.snapshot.calculatedAt) : null;

  if (!hasExamReason || !factor || !topic || !calculatedAt || Number.isNaN(calculatedAt.getTime())) return [];

  const signals = computeBoardSignals(goals, calculatedAt);
  const aggregate = examFocusFor(topic, signals).multiplier;
  if (Math.abs(aggregate - factor.rawValue) > EXAM_MULTIPLIER_EPSILON) return [];

  return signals
    .filter((_, signalIndex) => {
      const withoutSignal = signals.filter((__, candidateIndex) => candidateIndex !== signalIndex);
      return aggregate - examFocusFor(topic, withoutSignal).multiplier > CONTRIBUTION_EPSILON;
    })
    .flatMap((signal) => {
      const preference = goals.boardWeights.find((candidate) => sameBoard(candidate.board, signal.board));
      return examsForBoard(signal.board, preference?.phaseFocus ?? 'ambas', calculatedAt).slice(0, 1);
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const isExample = !user && !authLoading;
  const {
    availability,
    mastery = [],
    goals,
    prioritizedActions = [],
    allocatedActions: dailyPlan = [],
    loading = false,
    warnings = [],
    isPersisted = false,
  } = useDailyPlan(todayInSaoPaulo());
  // Metas sem bancas (documento antigo, ou ainda carregando) não podem
  // derrubar o Hoje inteiro: sem elas o selo só não mostra a contagem.
  const temBancas = Array.isArray(goals?.boardWeights);
  const phase = useMemo(() => (temBancas ? currentStudyPhase(goals) : null), [goals, temBancas]);
  const nextExam = useMemo(() => (temBancas ? upcomingMilestones(goals)[0] : undefined), [goals, temBancas]);

  const availableMinutes = availability?.totalMinutes ?? 0;
  const masteryOrigin = deriveMasteryOrigin(mastery, isPersisted);
  // Demo data counts as "has evidence" — it's a populated sample dataset,
  // not an untouched baseline; only a real account still at the baseline
  // (never diagnosed) counts as 'seed'.
  const hasEvidence = masteryOrigin !== 'seed';
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const SUBJECT_OPTIONS = [
    'Física',
    'Matemática',
    'Biologia',
    'Química',
    'História',
    'Geografia',
    'Português',
    'Literatura',
    'Redação',
    'Filosofia',
    'Sociologia',
    'Atualidades',
  ];

  const FALLBACK_TOPICS: Record<string, string> = {
    Literatura: 'Leitura de obra e repertório',
    Redação: 'Construção de tese e repertório',
    Atualidades: 'Conexões entre fatos e contexto',
  };

  const fallbackActionForSubject = (subj: string): StudyAction => {
    const topic = mockTopics.find((t) => t.subject.toLowerCase() === subj.toLowerCase());
    const topicId = topic?.id ?? `preview_${subj.toLowerCase()}`;
    // Este atalho gravava domínio 42% e confiança 75% fixos, e a tela os exibia
    // como medida da estudante, inclusive com conta. Só entra o que há registrado.
    const record = mastery.find((entry) => entry.topicId === topicId);
    return {
      id: `preview_${topicId}`,
      topicId,
      topicName: topic?.name ?? FALLBACK_TOPICS[subj] ?? subj,
      subject: subj,
      type: 'practice',
      estimatedMinutes: 35,
      priorityScore: 0,
      reasons: [],
      factors: [],
      snapshot: {
        calculatedAt: new Date().toISOString(),
        masteryLevel: record?.level ?? 0,
        uncertainty: record?.uncertainty ?? 1,
      },
    };
  };

  const candidateAction = selectedSubject
    ? ((prioritizedActions ?? []).find((a) => a.subject.toLowerCase() === selectedSubject.toLowerCase()) ?? fallbackActionForSubject(selectedSubject))
    : (dailyPlan[0] ?? (prioritizedActions ?? [])[0] ?? fallbackActionForSubject('Física'));

  const primary = useMemo((): AllocatedStudyAction => {
    return {
      ...candidateAction,
      allocatedMinutes: (candidateAction as any).allocatedMinutes ?? candidateAction.estimatedMinutes ?? 35,
      intervalStart: (candidateAction as any).intervalStart ?? new Date().toISOString(),
      intervalEnd: (candidateAction as any).intervalEnd ?? new Date(Date.now() + 35 * 60000).toISOString(),
    };
  }, [candidateAction]);

  // Sem registro não há medida: o cartão mostra "—", nunca um número de partida.
  const withoutRecord = !isExample && !hasEvidence
    || (primary.id.startsWith('preview_') && !mastery.some((entry) => entry.topicId === primary.topicId));

  // A tela veste a cor da matéria da decisão em destaque (ou da aba escolhida):
  // o Hoje também é "adaptável pela matéria e pelo conteúdo".
  const ambiente = useMemo(() => (primary?.subject ? ambienteDaMateria(primary.subject) : null), [primary?.subject]);
  useAmbienteDaTela(ambiente);

  const secondary = dailyPlan.slice(1);

  // `prioritizedActions` is the complete ranking that the allocator received.
  // Its complement to the allocated IDs is the only waiting queue that can
  // account for fragmented intervals as well as the total-time budget.
  const canWait = useMemo(() => {
    const planned = new Set(dailyPlan.map((action) => action.id));
    return (prioritizedActions ?? []).filter((action) => !planned.has(action.id));
  }, [prioritizedActions, dailyPlan]);

  const actionExams = useMemo(() => primary ? causalExamsFor(primary, goals) : [], [goals, primary]);
  const reviewFactor = primary?.reasons.includes('revisao_urgente')
    ? contributingFactor(primary, 'review_urgency')
    : undefined;
  const reviewUrgency = reviewFactor ? Math.round(Math.max(0, Math.min(100, reviewFactor.rawValue))) : undefined;
  const usedAvailability = primary?.reasons.includes('tempo_disponivel') ?? false;
  const hasDecisionContext = usedAvailability || reviewUrgency !== undefined || actionExams.length > 0;
  const failureWarnings = warnings.filter((warning) => warning.code !== 'calendar-disconnected');
  const { changed: rankingChanged, previousSubject } = useAdaptiveRankingChange(primary?.topicId, primary?.subject);

  const [feedbackStatus, setFeedbackStatus] = useState<FeedbackStatus>('idle');

  const startAction = (topicId?: string) => navigate(topicId ? `/sessao?topic=${encodeURIComponent(topicId)}` : '/sessao');

  const handleDisagree = async (reason: DisagreeReason) => {
    if (!primary) return;
    setFeedbackStatus('saving');
    const feedback: PlanFeedback = {
      id: `feedback_${primary.id}_${Date.now()}`,
      actionId: primary.id,
      topicId: primary.topicId,
      reason,
      date: new Date().toISOString(),
    };
    if (!user) {
      setFeedbackStatus('saved');
      return;
    }
    try {
      await addPlanFeedback(user.uid, feedback);
      setFeedbackStatus('saved');
    } catch (error) {
      console.error('Failed to save plan feedback:', error);
      setFeedbackStatus('error');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6" aria-busy="true" aria-live="polite">
        <span className="sr-only">Lendo seu histórico para montar o plano de hoje…</span>
        <div className="flex items-center gap-4 rounded-card border border-border-subtle bg-surface-elevated p-6 sm:p-8">
          <Skeleton className="h-14 w-14 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2.5">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-6 w-56" />
            <Skeleton className="h-3 w-44" />
          </div>
        </div>
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }


  return (
      <section
        className="ni-main crivo-observatorio-home"
        data-geometry="organic"
      >
        <div className="ni-route">
          <span>DECISÃO</span>
          <i />
          <span>{(primary?.subject ?? 'MATEMÁTICA').toUpperCase()}</span>
          <i />
          <b>{primary?.topicName}</b>
        </div>
        <div className="ni-title">
          <div>
            <p className="crivo-today-date">{todayLabel()}</p>
            <h1>Seu estudo de hoje.</h1>
            <p>Uma prioridade de cada vez. Comece pelo que faz diferença no seu plano.</p>
          </div>
          {/* Era "perfil wave · foco ativo": o nome interno da família de cor da
              paleta, em inglês, sem sentido para quem estuda. */}
          {phase && <div className="ni-state"><i /> {phase.label}{nextExam ? ` · ${nextExam.board} ${inDays(daysUntil(nextExam.date))}` : ''}</div>}
        </div>
        <div className="ni-subjects" aria-label="Matérias">
            {SUBJECT_OPTIONS.map((subj) => {
              const active = (selectedSubject ?? primary?.subject ?? '').toLowerCase() === subj.toLowerCase();
              const Icon = subjectEvidenceFor(subj).icon;
              return (
                <motion.button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={active ? 'active' : ''}
                  aria-pressed={active}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: MOTION_DURATION.micro, ease: MOTION_EASE }}
                >
                  <Icon className="w-3 h-3" aria-hidden="true" />
                  {subj}
                </motion.button>
              );
            })}
        </div>

        {primary ? (
          <>
            {/* Acima do cartão: o aviso ficava depois dele, e o domínio de
                exemplo era lido como se fosse da pessoa. */}
            <DemoNotice example="O domínio, a confiança e a urgência deste plano são um exemplo." />
            <TodayFocus
              key={primary.id}
              action={primary}
              withoutRecord={withoutRecord}
              actionLabel={ACTION_LABELS[primary.type]}
              mainReason={withoutRecord ? 'Ainda não há registro seu aqui. Comece por este tópico para criar o primeiro.' : isExample ? `Exemplo: ${mainReasonFor(primary).replace(/^./, (letter) => letter.toLowerCase())}` : mainReasonFor(primary)}
              onStart={() => startAction(primary.topicId)}
              showAdaptiveUpdate={rankingChanged}
              previousSubject={previousSubject}
              userId={user?.uid}
              feedbackStatus={feedbackStatus}
              onDisagree={handleDisagree}
              onOpenQuestions={() => navigate('/questoes')}
              onOpenReview={() => navigate('/revisoes')}
              availableMinutes={availableMinutes}
              plannedCount={dailyPlan.length}
              waitingCount={canWait.length}
            />

            {/* Depois do cartão: acima dele, em dia sem janela na agenda, o aviso
                empurrava o "Começar" para trás da barra inferior no celular. */}
            {availableMinutes <= 0 && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-700 dark:text-amber-300 flex items-center justify-between my-6">
                <span>Sua agenda semanal não tem janelas configuradas para hoje. Exibindo a prioridade calculada pelo Crivo.</span>
                <button onClick={() => navigate('/plano')} className="underline font-semibold ml-2 shrink-0">Ajustar agenda</button>
              </div>
            )}

            {hasDecisionContext && (
              <details className="crivo-day-context">
                <summary>Contexto que entrou na decisão</summary>
                <div className="crivo-day-context-grid">
                  {usedAvailability && (
                    <div>
                      <CalendarClock aria-hidden="true" />
                      <p><strong>{availableMinutes} min</strong><span>disponíveis hoje</span></p>
                    </div>
                  )}
                  {actionExams.map((exam) => {
                    const remainingDays = daysUntil(exam.date, new Date(primary.snapshot.calculatedAt));
                    return (
                      <div key={exam.id}>
                        <CalendarClock aria-hidden="true" />
                        <p><strong>{exam.label}</strong><span>{remainingDays === 0 ? 'É hoje' : `Faltam ${remainingDays} dias`}</span></p>
                      </div>
                    );
                  })}
                  {reviewUrgency !== undefined && (
                    <div>
                      <History aria-hidden="true" />
                      <p>
                        <strong>Urgência de revisão</strong>
                        <span>{reviewUrgency}% de urgência neste tópico</span>
                      </p>
                    </div>
                  )}
                </div>
              </details>
            )}

            {failureWarnings.length > 0 && (
              <aside className="crivo-today-notices" aria-label="Estado dos dados do plano">
                {failureWarnings.map((warning) => (
                  <p key={warning.code} className="text-status-warning">
                    <WifiOff aria-hidden="true" />
                    {warning.message}
                  </p>
                ))}
              </aside>
            )}

            <DecisionSequence next={secondary} waiting={canWait} actionLabels={ACTION_LABELS} onStart={startAction} />
          </>
        ) : (
          <div className="crivo-today-empty">
            <header>
              <p className="crivo-decision-eyebrow">Hoje</p>
              <h1 className="font-display text-3xl font-semibold text-text-primary">Seu plano de estudo</h1>
            </header>
            {!hasEvidence ? (
              <EmptyState
                icon={Stethoscope}
                title="Ainda não há um diagnóstico seu"
                description="O plano de hoje é montado a partir do seu diagnóstico inicial. Sem ele, não há uma base real para recomendar prioridades — em vez de inventar uma, preferimos pedir o diagnóstico primeiro."
                action={<Button onClick={() => navigate('/diagnostico')}>Iniciar diagnóstico</Button>}
              />
            ) : availableMinutes <= 0 ? (
              <EmptyState
                icon={CalendarClock}
                title="Sem tempo disponível hoje"
                description="Sua agenda semanal, somada às exceções de hoje, não deixou nenhuma janela de estudo livre."
                action={
                  <Button variant="secondary" onClick={() => navigate('/plano')}>
                    Ajustar em Plano de Estudo
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon={CheckCircle2}
                title="Não precisa fazer nada extra hoje"
                description="Com base no seu histórico, você já tem evidências suficientes de domínio nos tópicos ativos e nenhuma revisão urgente pendente."
              />
            )}
          </div>
        )}
        <MedicineDailyPreparation goals={goals} localDate={todayInSaoPaulo()} />
      </section>
  );
}
