import { StudyJourneyLinks } from '../components/StudyJourneyLinks';
import { useQuestionTimer } from '../hooks/useQuestionTimer';
import { QuestionTimer } from '../components/QuestionTimer';
import { suggestedQuestionSeconds } from '../lib/questionTiming';
import { AiErrorNotice } from '../components/AiErrorNotice';
import { ConnectLink } from '../components/ConnectLink';
import { DemoNotice } from '../components/DemoNotice';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link, UNSAFE_LocationContext } from 'react-router-dom';
import { useAmbienteDaTela } from './visual-boards/ambiente';
import { ambienteDaMateria } from '../lib/visualAmbiente';
import { useAuth } from '../context/AuthContext';
import { useUserMastery } from '../hooks/useUserMastery';
import { useQuestions } from '../hooks/useQuestions';
import { StudyMultiFilter } from '../components/StudyMultiFilter';
import { QuestionStatement } from '../components/QuestionStatement';
import { addUserAttempt, addUserErrorLog } from '../lib/userData';
import { requestAiText, requestAiTextStream } from '../lib/aiClient';
import { parseErrorDiagnosis, ErrorDiagnosis } from '../lib/errorDiagnosis';
import { ERROR_TYPE_LABELS, INTERVENTION_LABELS } from '../lib/errorLabels';

// 'unknown' vem primeiro porque e o estado real de quem acabou de errar: a
// categoria certa costuma aparecer depois do diagnostico, nao antes dele.
const ERROR_TYPE_ORDER: ErrorLog['type'][] = [
  'unknown', 'conceptual', 'concept_confusion', 'interpretation', 'data_selection',
  'strategy', 'calculation', 'prerequisite', 'insufficient_justification', 'time', 'attention',
];
import { Skeleton } from '../components/ui/Skeleton';
import { AiText } from '../components/AiText';
import { TopicMastery, ErrorLog, Question } from '../types';
import { applyReviewOutcome } from '../lib/spacedRepetition';
import { DIFFICULTY_LABELS, matchesDifficulty, orderForPractice, qualityFromAttempt, type DifficultyFilter, type PracticeOrder } from '../lib/questionPractice';
import { motion, AnimatePresence } from 'motion/react';
import { CustomExam, readCustomExam, writeCustomExam } from '../components/questoes/CustomExam';
import { CUSTOM_EXAM_SIZES, pickCustomExam, type CustomExamState } from '../lib/customExam';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Stethoscope,
  BookOpen,
} from 'lucide-react';
import { Panel } from '../components/ui/Panel';
import { Button } from '../components/ui/Button';
import { SUBJECT_ICONS } from './Dashboard';
import { examBoards as examBoardCatalog } from '../data/examBoards';
import { questionTopics, isQuestionOnlyTopic } from '../data/questionTopics';
import { ALL, buildTopicHierarchy, filterByHierarchy } from '../lib/topicHierarchy';
import { canonicalExamBoard, matchesExamFilters } from '../lib/questionExamFilters';
import { matchesQuestionSearch } from '../lib/questionSearch';
import { questionExamIdentity } from '../lib/questionExamIdentity';

function matchesSelectedExams(question: Question, boards: string[], year: string) {
  return boards.length === 0
    ? matchesExamFilters(question, 'all', year)
    : boards.some(board => matchesExamFilters(question, board, year));
}

function examSourceLabel(source: Question['examSource'] | string | undefined, styleOf?: string) {
  if (!source) return styleOf ? `Autoral · estilo ${styleOf}` : 'Banco de Questões';
  return typeof source === 'string' ? source : `${source.board}${source.year ? ` ${source.year}` : ' · reprodução em apostila'}${source.phase ? ` · ${source.phase}` : ''}${source.version ? ` · ${source.version}` : ''}${source.questionNumber ? ` · questão ${source.questionNumber}` : ''}`;
}

export default function Questoes() {
  const { user } = useAuth();
  const { updateMastery, syncError } = useUserMastery();
  const [customExam, setCustomExamState] = useState<CustomExamState | null>(() => readCustomExam(user?.uid));
  const [examSize, setExamSize] = useState<number>(CUSTOM_EXAM_SIZES[0]);
  // A navegação explícita para treino (link do relatório, revisita vinda do
  // Caderno) suspende o simulado em vez de ficar escondida atrás dele.
  const [examSuspended, setExamSuspended] = useState(false);
  const setCustomExam = (next: CustomExamState | null) => { setCustomExamState(next); setExamSuspended(false); writeCustomExam(user?.uid, next); };
  // A autenticação chega depois da montagem: sem isto o simulado lido seria o
  // do aparelho sem conta, e o da conta nunca voltaria.
  useEffect(() => { setCustomExamState(readCustomExam(user?.uid)); }, [user?.uid]);
  const { questions: mockQuestions, loading: questionsLoading, syncError: questionsSyncError } = useQuestions(true);
  const subjects = useMemo(() => ['Todas', ...new Set(mockQuestions.map((q) => q.subject))], [mockQuestions]);
  const localLocation = useContext(UNSAFE_LocationContext);
  const requestScope = new URLSearchParams(localLocation?.location.search ?? window.location.search);
  const requestedTopic = questionTopics.find(topic => topic.id === requestScope.get('topic'));
  const requestedQuestionId = requestScope.get('questao');
  const requestedTimer = requestScope.get('timer') === '1';
  const rawBoard = canonicalExamBoard(requestScope.get('board') ?? '');
  const requestedBoard = examBoardCatalog.some(board => board.questionBoard === rawBoard) ? rawBoard : 'all';
  const [subjectFilter, setSubjectFilter] = useState(requestedTopic?.subject ?? 'Todas');
  // A matéria filtrada dá a cor da tela, como nos Resumos e no Visual.
  const ambiente = useMemo(() => (subjectFilter !== 'Todas' ? ambienteDaMateria(subjectFilter) : null), [subjectFilter]);
  useAmbienteDaTela(ambiente);
  const [topicFilters, setTopicFilters] = useState<string[]>(requestedTopic ? [requestedTopic.id] : []);
  const [subtopicFilter, setSubtopicFilter] = useState<string>(requestedTopic?.chapters?.includes(requestScope.get('chapter') ?? '') ? requestScope.get('chapter')! : ALL);
  const [onlyRealExams, setOnlyRealExams] = useState(requestedBoard !== 'all');
  const [boardFilters, setBoardFilters] = useState<string[]>(requestedBoard !== 'all' ? [requestedBoard] : []);
  const [yearFilter, setYearFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [practiceOrder, setPracticeOrder] = useState<PracticeOrder>('banco');
  // Declarado antes de responder, por questão: depois do gabarito a marca
  // de chute deixaria de ser evidência.
  const [guesses, setGuesses] = useState<Record<string, boolean>>({});
  const [filtersOpen, setFiltersOpen] = useState(true);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const examBoards = useMemo(() => [...new Set([...(requestedBoard !== 'all' ? [requestedBoard] : []), ...mockQuestions.flatMap(q => q.examSource ? [canonicalExamBoard(q.examSource.board)] : [])])].sort(), [mockQuestions, requestedBoard]);
  const examYears = useMemo(() => {
    const questions = mockQuestions.filter(q => q.examSource && matchesSelectedExams(q, boardFilters, 'all'));
    return {
      years: [...new Set(questions.flatMap(q => q.examSource?.year ? [q.examSource.year] : []))].sort((a, b) => b - a),
      hasUnknown: questions.some(q => !q.examSource?.year),
    };
  }, [mockQuestions, boardFilters]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const submittedQuestions = useRef(new Set<string>());
  const [useTimer, setUseTimer] = useState(requestedTimer);
  const [history, setHistory] = useState<{ questionId: string; correct: boolean; durationSeconds?: number }[]>([]);
  const [deepExplanation, setDeepExplanation] = useState<string | null>(null);
  const [loadingDeepExplanation, setLoadingDeepExplanation] = useState(false);
  const [deepExplanationError, setDeepExplanationError] = useState<string | null>(null);
  const explanationRequest = useRef(0);
  const diagnosisRequest = useRef(0);
  const invalidateQuestionAi = () => {
    explanationRequest.current++;
    diagnosisRequest.current++;
    setDeepExplanation(null);
    setDeepExplanationError(null);
    setLoadingDeepExplanation(false);
  };
  const [diagnosis, setDiagnosis] = useState<ErrorDiagnosis | null>(null);
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagnosisFailed, setDiagnosisFailed] = useState(false);
  const [savedLogHref, setSavedLogHref] = useState<string | null>(null);
  const [savingError, setSavingError] = useState(false);
  const [errorSaveMessage, setErrorSaveMessage] = useState<string | null>(null);
  const errorSaveRequest = useRef(0);
  const pendingErrorId = useRef<string | null>(null);
  const [diagnosisDismissed, setDiagnosisDismissed] = useState(false);
  // Tipo com que o erro vai para o caderno. A IA preenche quando acerta o
  // diagnóstico, mas a escolha final é da estudante: ela sabe por que errou
  // melhor que uma hipótese gerada a partir do enunciado.
  // Comeca em 'unknown' de proposito. Antes comecava em 'conceptual', e quem
  // clicasse direto em "Adicionar" gravava um erro de conceito que talvez
  // fosse de conta ou de leitura — a estatistica do caderno herdava o padrao,
  // nao a realidade.
  const [errorType, setErrorType] = useState<ErrorLog['type']>('unknown');
  // O que ela lembra ter pensado ao resolver. E a unica evidencia que separa
  // um erro de conta de um conceito trocado quando a alternativa marcada e a
  // mesma, entao vale pedir antes de diagnosticar.
  const [studentAccount, setStudentAccount] = useState('');

  // O "só questões reais" entra antes de montar a árvore para que as contagens
  // de tópico e subtópico reflitam o que o filtro vai realmente entregar. Se
  // fosse depois, um tópico apareceria com 40 questões e abriria com zero.
  const scoped = useMemo(() => {
    const base = mockQuestions.filter(q => (!onlyRealExams || q.examSource) && matchesSelectedExams(q, boardFilters, yearFilter) && matchesQuestionSearch(q, searchQuery) && matchesDifficulty(q, difficultyFilter));
    return subjectFilter === 'Todas' ? base : base.filter((q) => q.subject === subjectFilter);
  }, [mockQuestions, subjectFilter, onlyRealExams, boardFilters, yearFilter, searchQuery, difficultyFilter]);

  // Quantas questões reais existem na matéria selecionada. Vai no rótulo do
  // botão porque, sem o número, um banco desatualizado e um filtro quebrado
  // são indistinguíveis: nos dois casos "não acontece nada" ao clicar.
  const realExamCount = useMemo(() => {
    const base = subjectFilter === 'Todas'
      ? mockQuestions
      : mockQuestions.filter((q) => q.subject === subjectFilter);
    return base.filter((q) => q.examSource && matchesSelectedExams(q, boardFilters, yearFilter) && matchesQuestionSearch(q, searchQuery)).length;
  }, [mockQuestions, subjectFilter, boardFilters, yearFilter, searchQuery]);

  const topicTree = useMemo(() => {
    const available = buildTopicHierarchy(scoped, questionTopics);
    const selected = buildTopicHierarchy(mockQuestions.filter(q => subjectFilter === 'Todas' || q.subject === subjectFilter), questionTopics)
      .filter(node => topicFilters.includes(node.id) && !available.some(other => other.id === node.id))
      .map(node => ({ ...node, count: 0, subtopics: [] }));
    return [...available, ...selected];
  }, [scoped, mockQuestions, subjectFilter, topicFilters]);

  // Em "Todas" os tópicos de todas as matérias vinham numa lista só. Agrupar
  // pela matéria devolve o nível que a hierarquia já tinha nos dados e que a
  // tela estava jogando fora. Com uma matéria filtrada não há o que agrupar,
  // então vira um grupo único e sem cabeçalho.
  const topicGroups = useMemo(() => {
    if (subjectFilter !== 'Todas') return [{ subject: null as string | null, nodes: topicTree }];
    const porMateria = new Map<string, typeof topicTree>();
    for (const node of topicTree) {
      const chave = node.subject ?? 'Fora do currículo';
      const atual = porMateria.get(chave);
      if (atual) atual.push(node);
      else porMateria.set(chave, [node]);
    }
    return [...porMateria].map(([subject, nodes]) => ({ subject, nodes }));
  }, [topicTree, subjectFilter]);

  const subtopicOptions = useMemo(() => {
    const options = new Map<string, { id: string; label: string; count: number }>();
    for (const node of topicTree.filter(node => topicFilters.includes(node.id))) {
      for (const sub of node.subtopics) {
        const previous = options.get(sub.id);
        options.set(sub.id, { ...sub, count: (previous?.count ?? 0) + sub.count });
      }
    }
    return [...options.values()];
  }, [topicFilters, topicTree]);

  const pool = useMemo(() => {
    if (requestedQuestionId) return mockQuestions.filter(q => q.id === requestedQuestionId);
    if (!topicFilters.length) return orderForPractice(scoped, practiceOrder);
    const selected = new Set(topicFilters.flatMap(topicId =>
      filterByHierarchy(scoped, { topicId, subtopicId: subtopicFilter }, questionTopics).map(q => q.id)));
    return orderForPractice(scoped.filter(q => selected.has(q.id)), practiceOrder);
  }, [mockQuestions, requestedQuestionId, scoped, topicFilters, subtopicFilter, practiceOrder]);

  const question = pool.length > 0 ? pool[index % pool.length] : null;
  const selectedOptionId = question ? answers[question.id] ?? null : null;
  const timer = useQuestionTimer(`${user?.uid ?? 'guest'}:${question?.id ?? 'empty'}`, Boolean(useTimer && question && question.status !== 'annulled'));
  const [expectedOverride, setExpectedOverride] = useState<number | null>(null);
  const expectedSeconds = expectedOverride ?? suggestedQuestionSeconds(question?.difficulty);
  useEffect(() => { setHistory([]); setAnswers({}); setGuesses({}); submittedQuestions.current.clear(); setExpectedOverride(null); }, [user?.uid]);
  useEffect(() => {
    invalidateQuestionAi();
    resetDiagnosisState();
  }, [question?.id, user?.uid]);
  const answered = selectedOptionId !== null;
  const isCorrect = answered && question !== null && selectedOptionId === question.correctOptionId;
  const guessed = question ? Boolean(guesses[question.id]) : false;
  const guessedRight = isCorrect && guessed;
  const correctCount = history.filter((h) => h.correct).length;

  const resetDiagnosisState = () => {
    setDiagnosis(null);
    setDiagnosing(false);
    setDiagnosisFailed(false);
    errorSaveRequest.current++;
    pendingErrorId.current = null;
    setSavedLogHref(null);
    setSavingError(false);
    setErrorSaveMessage(null);
    setDiagnosisDismissed(false);
    setErrorType('unknown');
  };

  const resetQuestionState = () => {
    timer.restart();
    invalidateQuestionAi();
    setIndex(0);
    setDeepExplanation(null);
    resetDiagnosisState();
  };

  useEffect(() => {
    setSearchQuery('');
    setSubjectFilter(requestedTopic?.subject ?? 'Todas');
    setTopicFilters(requestedTopic ? [requestedTopic.id] : []);
    setSubtopicFilter(requestedTopic?.chapters?.includes(requestScope.get('chapter') ?? '') ? requestScope.get('chapter')! : ALL);
    setBoardFilters(requestedBoard !== 'all' ? [requestedBoard] : []);
    setYearFilter('all');
    setOnlyRealExams(requestedBoard !== 'all');
    setUseTimer(requestedTimer);
    setFiltersOpen(true);
    if (requestedQuestionId) {
      // A revisita é uma nova tentativa mesmo se a rota de treino já estiver aberta.
      submittedQuestions.current.delete(requestedQuestionId);
      setAnswers(previous => {
        const next = { ...previous };
        delete next[requestedQuestionId];
        return next;
      });
      setGuesses(previous => ({ ...previous, [requestedQuestionId]: false }));
    }
    resetQuestionState();
    if (requestScope.get('topic') || requestedQuestionId) setExamSuspended(true);
  }, [requestScope.get('topic'), requestScope.get('chapter'), requestScope.get('board'), requestedQuestionId, requestedTimer]);

  const changeSubject = (subject: string) => {
    setSubjectFilter(subject);
    // Trocar de matéria invalida o tópico escolhido: ele pertencia à anterior.
    setTopicFilters([]);
    setSubtopicFilter(ALL);
    resetQuestionState();
  };

  const changeTopics = (topics: string[]) => {
    setTopicFilters(topics);
    setSubtopicFilter(ALL);
    resetQuestionState();
  };

  const changeSubtopic = (subtopicId: string) => {
    setSubtopicFilter(subtopicId);
    resetQuestionState();
  };

  const toggleRealExams = () => {
    setOnlyRealExams((v) => !v);
    // A banca fica: sem "só reais", ela passa a incluir as questões autorais
    // no estilo dela. O ano sai, porque autoral não foi aplicada em ano nenhum.
    if (onlyRealExams) setYearFilter('all');
    // O recorte de provas reais é bem menor que o banco inteiro, então o tópico
    // que estava selecionado pode nem existir nele. Voltar ao topo evita a tela
    // vazia sem explicação.
    setTopicFilters([]);
    setSubtopicFilter(ALL);
    resetQuestionState();
  };

  const changeExam = (boards: string[], year: string) => {
    setBoardFilters(boards);
    setYearFilter(year);
    // Só o ano obriga a prova real. Escolher a banca ligava "só reais" e
    // escondia as autorais no estilo dela, sem a estudante pedir.
    if (year !== 'all') setOnlyRealExams(true);
    setSubtopicFilter(ALL);
    resetQuestionState();
  };

  const selectOption = (optionId: string) => {
    if (answered || !question || question.status === 'annulled' || submittedQuestions.current.has(question.id)) return;
    submittedQuestions.current.add(question.id);
    const timing = useTimer ? timer.finish() : null;
    const correct = optionId === question.correctOptionId;
    setAnswers(previous => ({ ...previous, [question.id]: optionId }));
    setHistory((h) => [...h, { questionId: question.id, correct, ...(timing ? { durationSeconds: timing.durationSeconds } : {}) }]);

    updateMastery((previous) => {
      const current = previous.find((item) => item.topicId === question.topicId);
      const existing: TopicMastery = current ?? {
        topicId: question.topicId,
        level: 50,
        uncertainty: 0.8,
        lastReviewed: new Date(0).toISOString(),
        errorSignals: 0,
      };

      const outcome = applyReviewOutcome(existing, qualityFromAttempt(correct, Boolean(guesses[question.id])));
      const updated: TopicMastery = {
        ...existing,
        ...outcome,
        origin: 'observed',
      };
      return current
        ? previous.map((item) => (item.topicId === question.topicId ? updated : item))
        : [...previous, updated];
    });

    if (user) {
      addUserAttempt(user.uid, {
        id: `attempt_${crypto.randomUUID()}`,
        ...(timing ? { ...timing, expectedDurationSeconds: expectedSeconds } : {}),
        questionId: question.id,
        topicId: question.topicId,
        correct,
        ...(guesses[question.id] ? { guessed: true } : {}),
        date: new Date().toISOString(),
      }).catch((error) => console.error('Failed to save attempt:', error));
    }

    if (!correct) {
      fetchDiagnosis(optionId);
    }
  };

  const navigateQuestion = (direction: number) => {
    timer.restart();
    invalidateQuestionAi();
    setIndex((i) => Math.max(0, Math.min(pool.length - 1, i + direction)));
    setDeepExplanation(null);
    setErrorType('unknown');
    setStudentAccount('');
    resetDiagnosisState();
  };

  const resetSession = () => {
    timer.restart();
    invalidateQuestionAi();
    setIndex(0);
    setHistory([]);
    setAnswers({});
    setGuesses({});
    submittedQuestions.current.clear();
    setDeepExplanation(null);
    setErrorType('unknown');
    setStudentAccount('');
    resetDiagnosisState();
  };

  const fetchDiagnosis = async (optionId: string, account?: string) => {
    if (!question) return;
    if (question.originalPages?.length && !question.statementComplete) return;
    const requestNumber = ++diagnosisRequest.current;
    resetDiagnosisState();
    setDiagnosing(true);
    try {
      const selectedOption = question.options.find((o) => o.id === optionId);
      const correctOption = question.options.find((o) => o.id === question.correctOptionId);
      const data = await requestAiText('error-diagnosis', {
        questionId: question.id,
        selectedOptionId: optionId,
        prompt: question.prompt,
        subject: question.subject,
        selectedAnswer: selectedOption?.text ?? '',
        correctAnswer: correctOption?.text ?? '',
        baseExplanation: question.explanation,
        ...(account?.trim() ? { studentAccount: account.trim() } : {}),
      });
      if (diagnosisRequest.current !== requestNumber) return;
      const parsed = parseErrorDiagnosis(data.text);
      if (parsed) {
        setDiagnosis(parsed);
        setErrorType(parsed.type);
      } else {
        // Resposta veio, mas não no formato esperado. Vale avisar: sem isso a
        // tela fica igual a "nada aconteceu" e a estudante não sabe se deve
        // esperar mais.
        setDiagnosisFailed(true);
      }
    } catch (error) {
      console.error('Failed to diagnose error:', error);
      if (diagnosisRequest.current === requestNumber) setDiagnosisFailed(true);
    } finally {
      if (diagnosisRequest.current === requestNumber) setDiagnosing(false);
    }
  };

  // Registrar o erro NÃO depende da IA. Antes dependia — o guard exigia um
  // diagnóstico, então uma falha de rede tornava o erro impossível de
  // registrar, que é justamente quando registrar importa.
  const saveErrorToLog = async () => {
    if (!question || !selectedOptionId || savingError) return;
    if (!user) {
      setErrorSaveMessage('Entre na sua conta para salvar este erro no Caderno.');
      return;
    }
    const request = ++errorSaveRequest.current;
    const errorId = pendingErrorId.current ?? `err_${question.id}_${crypto.randomUUID()}`;
    pendingErrorId.current = errorId;
    const selectedOption = question.options.find((o) => o.id === selectedOptionId);
    const correctOption = question.options.find((o) => o.id === question.correctOptionId);
    // A hipótese só entra no registro se a IA de fato produziu uma E a
    // estudante manteve o tipo sugerido. Se ela trocou, o diagnóstico dela
    // substitui o da IA e guardar a hipótese descartada só confundiria a
    // leitura do caderno depois.
    const usouHipotese = diagnosis !== null && !diagnosisDismissed && errorType === diagnosis.type;
    const origem = usouHipotese
      ? 'CRIVO sugeriu o diagnóstico e você confirmou'
      : errorType === 'unknown'
        ? 'motivo ainda não identificado'
        : 'classificado por você';
    const log: ErrorLog = {
      id: errorId,
      questionId: question.id,
      topicId: question.topicId,
      ...(question.examSource ? {
        examBoard: canonicalExamBoard(question.examSource.board),
        ...(question.examSource.year != null ? { examYear: question.examSource.year } : {}),
      } : {}),
      date: new Date().toISOString(),
      type: errorType,
      notes: [
        guessedRight
          ? 'Acerto no chute: ela marcou antes de responder que estava chutando. O acerto não conta como domínio.'
          : `Erro registrado a partir de uma questão de prática (${origem}).`,
        errorType === 'unknown' ? 'Ela não soube identificar o motivo — o caderno guardou assim em vez de chutar uma categoria.' : '',
        studentAccount.trim() ? `O que ela lembra ter pensado: ${studentAccount.trim()}` : '',
        `Resposta marcada: ${selectedOption?.text ?? ''}. Gabarito: ${correctOption?.text ?? ''}.`,
      ].filter(Boolean).join(' '),
      ...(usouHipotese
        ? {
          aiHypothesis: diagnosis.breakPoint,
          breakPoint: diagnosis.breakPoint,
          evidence: diagnosis.evidence,
          proposedIntervention: diagnosis.intervention,
          interventionStatus: 'pendente' as const,
        }
        : {}),
      // Salvar no caderno é o gesto de validação da estudante — só aqui o
      // registro passa a ser tratado como fato ('confirmado'), venha o tipo
      // da IA ou dela.
      // 'confirmado' significa que ela validou uma explicacao. Guardar um
      // 'nao sei' como confirmado seria dizer que ela confirmou nao saber, e
      // o caderno deixaria de mostrar que esse erro ainda pede diagnostico.
      confidence: errorType === 'unknown' ? 'baixa' : 'confirmado',
    };
    setSavingError(true);
    setErrorSaveMessage(null);
    try {
      await addUserErrorLog(user.uid, log);
      if (request !== errorSaveRequest.current) return;
      const scope = new URLSearchParams({ registro: log.id });
      if (log.examBoard === 'FAMERP' || log.examBoard === 'UNIFESP') scope.set('banca', log.examBoard);
      setSavedLogHref(`/erros?${scope}`);
    } catch (error) {
      console.error('Failed to save error log:', error);
      if (request === errorSaveRequest.current) setErrorSaveMessage('Não foi possível salvar o erro. Tente de novo.');
    } finally {
      if (request === errorSaveRequest.current) setSavingError(false);
    }
  };

  const dismissDiagnosis = () => {
    setDiagnosis(null);
    setDiagnosisDismissed(true);
    // Recusar a hipotese devolve o tipo para 'unknown'. Deixar o palpite
    // recusado selecionado gravaria no caderno exatamente a categoria que ela
    // acabou de dizer estar errada, e reabre o campo de relato para uma
    // segunda tentativa com mais evidencia.
    setErrorType('unknown');
  };

  const fetchDeepExplanation = async () => {
    if (!selectedOptionId || !question) return;
    if (question.originalPages?.length && !question.statementComplete) return;
    const requestNumber = ++explanationRequest.current;
    setDeepExplanationError(null);
    setLoadingDeepExplanation(true);
    try {
      const selectedOption = question.options.find((o) => o.id === selectedOptionId);
      const correctOption = question.options.find((o) => o.id === question.correctOptionId);
      let acumulado = '';
      const data = await requestAiTextStream('question-explanation', {
        questionId: question.id,
        selectedOptionId,
        board: question.examSource?.board,
        topic: questionTopics.find((topic) => topic.id === question.topicId)?.name,
        chapter: question.chapter,
        prompt: question.prompt,
        subject: question.subject,
        selectedAnswer: selectedOption?.text ?? '',
        correctAnswer: correctOption?.text ?? '',
        isCorrect,
        baseExplanation: question.explanation,
      }, (delta) => {
        if (explanationRequest.current !== requestNumber) return;
        acumulado += delta;
        setDeepExplanation(acumulado);
      });
      if (explanationRequest.current === requestNumber) setDeepExplanation(data.text);
    } catch (error) {
      console.error('Failed to fetch deep explanation:', error);
      if (explanationRequest.current === requestNumber) setDeepExplanationError(error instanceof Error ? error.message : 'Não foi possível gerar o comentário. Tente novamente.');
    } finally {
      if (explanationRequest.current === requestNumber) setLoadingDeepExplanation(false);
    }
  };

  return (
    // A tela fixava no contêiner a paleta da matéria da questão, e a variável
    // vencia a do ambiente, que já segue o filtro de matéria (useAmbienteDaTela
    // acima). Em "Todas", cada questão trocava a cor da página inteira.
    <div className="ni-main">
      {/* Route Breadcrumb */}
      <div className="ni-route">
        <span>Estudar</span>
        <i />
        <span>QUESTÕES</span>
        {question && (
          <>
            <i />
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              {React.createElement(SUBJECT_ICONS[question.subject] ?? BookOpen, { className: 'w-3 h-3' })}
              {(question?.subject ?? 'GERAL').toUpperCase()}
            </span>
          </>
        )}
        <i /> <b>{examSourceLabel(questionExamIdentity(question), question?.styleOf)}</b>
      </div>

      {/* Main Title */}
      <div className="ni-title">
        <div>
          <h1>Transforme tentativa em evidência.</h1>
          <p>Cada resposta atualiza a leitura do seu domínio e calibra a repetição espaçada.</p>
        </div>
        <div className="ni-state">
          {/* Dizia "perfil organic · treino ativo": nome interno, em inglês, da
              família de cor da paleta. */}
          <i /> {history.length === 1 ? '1 resposta' : `${history.length} respostas`} neste treino
        </div>
      </div>

      <DemoNotice />
      {syncError && <p className="text-xs text-rose-500 mb-2">{syncError}</p>}
      {questionsSyncError && <p className="text-xs text-rose-500 mb-2">{questionsSyncError}</p>}

      {requestedQuestionId ? (
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
          {localLocation && <Link to="/questoes" className="ni-link inline-flex min-h-11 items-center text-sm">Abrir filtros do banco</Link>}
          {question && <p className="text-sm text-[var(--dim)]">Revisita de uma questão</p>}
        </div>
      ) : <section aria-label="Seleção de questões" className="mb-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-medium">{filtersOpen ? 'Escolha suas questões' : 'Seu recorte de treino'}</h2>
            {!filtersOpen && <p className="mt-1 break-words text-sm text-[var(--dim)]">{[
              subjectFilter === 'Todas' ? 'Todas as matérias' : subjectFilter,
              ...topicFilters.map(id => questionTopics.find(topic => topic.id === id)?.name ?? 'Fora do currículo'),
              subtopicFilter !== ALL ? subtopicFilter : '',
              boardFilters.length ? boardFilters.join(', ') : 'Todas as bancas',
              yearFilter === 'all' ? '' : yearFilter === 'unknown' ? 'Ano não identificado' : yearFilter,
              onlyRealExams ? 'Só questões reais' : '',
              searchQuery ? `Busca: “${searchQuery}”` : '',
            ].filter(Boolean).join(' · ')}</p>}
            <p role="status" className="mt-1 text-xs text-[var(--dim)]">{questionsLoading ? 'Carregando questões…' : `${pool.length.toLocaleString('pt-BR')} ${pool.length === 1 ? 'questão encontrada' : 'questões encontradas'}`}</p>
          </div>
          <button type="button" aria-expanded={filtersOpen} aria-controls="question-filters" onClick={() => {
            if (!filtersOpen && timer.running) timer.togglePause();
            setFiltersOpen(open => !open);
            if (filtersOpen) requestAnimationFrame(() => questionHeading.current?.focus());
          }} className="min-h-11 shrink-0 rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{filtersOpen ? 'Recolher filtros' : 'Editar filtros'}</button>
        </div>
        <form id="question-filters" hidden={!filtersOpen} onSubmit={event => {
          event.preventDefault();
          if (questionsLoading || !pool.length) return;
          resetQuestionState();
          setFiltersOpen(false);
          requestAnimationFrame(() => questionHeading.current?.focus());
        }} className="mt-4 space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="crivo-topic-filter flex-1"><span>Matéria</span>
            <select value={subjectFilter} onChange={event => changeSubject(event.target.value)}>
              {subjects.map(subject => <option key={subject} value={subject}>{subject === 'Todas' ? 'Todas as matérias' : subject}</option>)}
            </select>
          </label>
          <button type="button" onClick={toggleRealExams} aria-pressed={onlyRealExams} className="min-h-11 rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            Só Questões Reais ({realExamCount.toLocaleString('pt-BR')}){onlyRealExams ? ' · selecionado' : ''}
          </button>
        </div>
      <div className="mb-4 space-y-2">
        <label className="crivo-topic-filter">
          <span>Palavras-chave</span>
          <input type="search" value={searchQuery} maxLength={200}
            placeholder="Palavras do enunciado, capítulo ou origem"
            onChange={event => { setSearchQuery(event.target.value); resetQuestionState(); }}
            aria-label="Buscar questões" aria-describedby="question-search-help"
            className="w-full min-w-0 rounded-lg border border-[var(--line)] bg-transparent p-3 text-sm" />
        </label>
        <p id="question-search-help" className="text-xs text-[var(--dim)]">Busca no banco carregado, sem diferenciar acentos. Os filtros abaixo continuam valendo.</p>
        {searchQuery && <button type="button" className="ni-link text-sm" onClick={() => { setSearchQuery(''); resetQuestionState(); }}>Limpar busca</button>}
      </div>
      <div className="crivo-topic-filters">
        <StudyMultiFilter label="Bancas" allLabel="Todas as bancas" selected={boardFilters}
          groups={[{ label: null, options: examBoards.map(board => ({ id: board, label: board })) }]}
          onChange={boards => changeExam(boards, 'all')} />
        <label className="crivo-topic-filter">
          <span>Ano da prova</span>
          <select value={yearFilter} onChange={e => changeExam(boardFilters, e.target.value)}>
            <option value="all">Todos os anos</option>
            {examYears.years.map(year => <option key={year} value={String(year)}>{year}</option>)}
            {examYears.hasUnknown && <option value="unknown">Ano não identificado</option>}
          </select>
        </label>
        <label className="crivo-topic-filter">
          <span>Dificuldade</span>
          <select value={difficultyFilter} onChange={e => { setDifficultyFilter(e.target.value as DifficultyFilter); resetQuestionState(); }}>
            <option value="all">Todas as dificuldades</option>
            {(Object.keys(DIFFICULTY_LABELS) as Exclude<DifficultyFilter, 'all'>[]).map(level => <option key={level} value={level}>{DIFFICULTY_LABELS[level]}</option>)}
          </select>
        </label>
        <label className="crivo-topic-filter">
          <span>Ordem</span>
          <select value={practiceOrder} onChange={e => { setPracticeOrder(e.target.value as PracticeOrder); resetQuestionState(); }}>
            <option value="banco">Como no banco</option>
            <option value="progressiva">Do fácil ao difícil</option>
          </select>
        </label>
        <StudyMultiFilter label="Tópicos" allLabel={`Todos os tópicos (${scoped.length})`} selected={topicFilters}
          groups={topicGroups.map(group => ({ label: group.subject, options: group.nodes.map(node => ({ id: node.id, label: `${node.label} (${node.count})` })) }))}
          onChange={changeTopics} />

        <label className="crivo-topic-filter" data-disabled={subtopicOptions.length === 0 ? 'true' : undefined}>
          <span>Subtópico</span>
          <select
            value={subtopicFilter}
            onChange={(e) => changeSubtopic(e.target.value)}
            disabled={subtopicOptions.length === 0}
          >
            <option value={ALL}>
              {subtopicOptions.length === 0 ? 'Escolha um tópico primeiro' : 'Todos os subtópicos'}
            </option>
            {subtopicOptions.map((sub) => (
              <option key={sub.id} value={sub.id}>{sub.label} ({sub.count})</option>
            ))}
          </select>
        </label>
      </div>

      {boardFilters.includes('UNICAMP') && yearFilter === '2026' && (
        <p className="mb-4 text-xs">
          <a href="/real-exams/unicamp-2026.pdf" download className="ni-link">
            Caderno Unicamp 2026 — baixar PDF com prova, gabarito e resoluções · 99 páginas
          </a>
        </p>
      )}

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={questionsLoading || !pool.length}>Buscar questões</Button>
          <span className="flex flex-wrap items-center gap-2">
            <label className="text-xs" htmlFor="custom-exam-size">Simulado com</label>
            <select id="custom-exam-size" className="ni-field" value={examSize} onChange={e => setExamSize(Number(e.target.value))}>
              {CUSTOM_EXAM_SIZES.map(size => <option key={size} value={size}>{size} questões</option>)}
            </select>
            <Button type="button" variant="ghost" disabled={questionsLoading || !pool.length}
              onClick={() => setCustomExam({ questionIds: pickCustomExam(pool, examSize, Date.now()), answers: {}, guesses: {}, startedAt: new Date().toISOString() })}>
              Montar simulado com estes filtros
            </Button>
            {customExam && examSuspended && (
              <Button type="button" variant="ghost" onClick={() => setExamSuspended(false)}>
                {customExam.finishedAt ? 'Voltar ao resultado do simulado' : 'Retomar simulado'}
              </Button>
            )}
          </span>
          <p className="text-xs text-[var(--dim)]">Os filtros ficam recolhidos após a busca. O cronômetro é opcional; você pode responder diretamente.</p>
        </div>
        </form>
      </section>}

      {customExam && !examSuspended ? (
        <CustomExam key={customExam.startedAt} bank={mockQuestions} state={customExam} onChange={setCustomExam} onExit={() => setCustomExam(null)} />
      ) : question ? (
        <section className="grid grid-cols-1">
          {/* Left Workspace Panel */}
          <Panel subject={question.subject} interactive className="ni-panel ni-workspace">
            <div className="flex items-center justify-between gap-4">
              <span className="ni-kicker">
                Questão {index + 1} de {pool.length} {question.examSource || question.styleOf ? `· ${examSourceLabel(questionExamIdentity(question), question.styleOf)}` : ''}
              </span>
              <span className="text-[10px] font-mono text-[var(--dim)]">
                Acertos: <b className="text-[var(--text)]">{correctCount}</b> / {history.length}
              </span>
            </div>

            {isQuestionOnlyTopic(question.topicId) && <p className="my-3 text-xs text-[var(--dim)]">Assunto complementar do banco de questões. Ainda não há um módulo correspondente na sua grade de estudo.</p>}

            <nav aria-label="Navegação das questões" className="my-4 flex flex-wrap items-center gap-3">
              <Button variant="secondary" subject={question.subject} disabled={index === 0} onClick={() => navigateQuestion(-1)}>Questão anterior</Button>
              <Button subject={question.subject} disabled={index >= pool.length - 1} onClick={() => navigateQuestion(1)}>Próxima questão</Button>
              <Button variant="ghost" onClick={resetSession}><RotateCcw className="h-4 w-4" aria-hidden="true" />Reiniciar treino</Button>
            </nav>

            {question.status !== 'annulled' && <>
              <label className="my-4 flex min-h-11 items-center gap-2 text-sm">
                <input type="checkbox" checked={useTimer} disabled={answered} onChange={event => { setUseTimer(event.target.checked); timer.restart(); }} />
                Usar cronômetro (opcional)
              </label>
              {useTimer && (!answered || timer.finished) && <QuestionTimer seconds={timer.seconds} expectedSeconds={expectedSeconds} started={timer.started} onStart={timer.start} running={timer.running} manualPause={timer.manualPause} finished={timer.finished} onTogglePause={timer.togglePause} onExpectedChange={setExpectedOverride} />}
            </>}

            {/* O título era "Qual é o próximo passo do raciocínio?" em toda
                questão, inclusive nas que não pedem raciocínio em etapas. */}
            <h2 ref={questionHeading} tabIndex={-1} className="scroll-mt-24">Escolha uma alternativa.</h2>
            <p>O feedback e a justificativa só aparecem após a sua tentativa.</p>

            <div className="ni-question min-w-0" style={{ maxWidth: 'none' }}><QuestionStatement question={question} /></div>

            {question.status !== 'annulled' && (
              <label className="flex min-h-11 items-center gap-2 text-sm">
                <input type="checkbox" checked={guessed} disabled={answered}
                  onChange={e => setGuesses(previous => ({ ...previous, [question.id]: e.target.checked }))} />
                Vou chutar esta: marque antes de responder
              </label>
            )}
            <div className="ni-options" style={{ gridTemplateColumns: '1fr' }}>
              {question.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                const isCorrectOption = option.id === question.correctOptionId;
                let styleExtra: React.CSSProperties = { textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px' };
                if (answered) {
                  if (isCorrectOption) {
                    styleExtra = { ...styleExtra, borderColor: 'var(--status-success)', color: 'var(--status-success)', background: 'color-mix(in srgb, var(--status-success) 10%, transparent)' };
                  } else if (isSelected && !isCorrectOption) {
                    styleExtra = { ...styleExtra, borderColor: 'var(--status-error)', color: 'var(--status-error)', background: 'color-mix(in srgb, var(--status-error) 10%, transparent)' };
                  }
                }
                return (
                  <button
                    key={option.id}
                    disabled={answered || question.status === 'annulled'}
                    onClick={() => selectOption(option.id)}
                    style={styleExtra}
                    className="transition-colors hover:border-[var(--primary)] text-xs"
                  >
                    <b className="subject-text" style={{ font: 'inherit' }}>{option.id.toUpperCase()}</b>
                    <span>{option.text}</span>
                    {answered && isCorrectOption && <CheckCircle2 className="w-4 h-4 ml-auto text-status-success shrink-0" />}
                    {answered && isSelected && !isCorrectOption && <XCircle className="w-4 h-4 ml-auto text-status-error shrink-0" />}
                  </button>
                );
              })}
            </div>

            {question.status === 'annulled' && <div className="mt-6 space-y-3" role="status">
              <p>Questão anulada no gabarito definitivo. Disponível para consulta, sem correção ou efeito no progresso.</p>
            </div>}
            {answered && question.status !== 'annulled' && (
              <div className="mt-6 flex flex-col gap-4">
                {localLocation && <StudyJourneyLinks topicId={question.topicId} chapter={question.chapter} current="questoes" />}
                {/* Explanation & Diagnosis */}
                <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface2)]/40 text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="ni-kicker" style={{ margin: 0 }}>{question.explanationSource === 'answer-key' ? 'Gabarito — solicite a resolução por etapas' : 'Por que a alternativa correta está certa'}</span>
                    {(!question.originalPages?.length || question.statementComplete) && (
                      <button onClick={fetchDeepExplanation} disabled={loadingDeepExplanation} className="ni-link text-xs disabled:opacity-50">
                        <Sparkles className="w-3.5 h-3.5 inline mr-1" />
                        {loadingDeepExplanation ? 'Analisando...' : 'Resolução por etapas'}
                      </button>
                    )}
                  </div>
                  <p className="text-sm font-semibold mb-2">Alternativa correta: {question.correctOptionId.toUpperCase()} · {question.options.find(option => option.id === question.correctOptionId)?.text}</p>
                  <p className="text-xs text-[var(--dim)] leading-relaxed whitespace-pre-line">{question.explanation}</p>
                  {question.examSource?.sourceUrl && <a href={question.examSource.sourceUrl} target="_blank" rel="noreferrer" className="ni-link text-xs">{question.examSource.answerKeyUrl ? 'Conferir prova original' : 'Conferir fonte e gabarito'}</a>}
                  {question.examSource?.answerKeyUrl && <a href={question.examSource.answerKeyUrl} target="_blank" rel="noreferrer" className="ni-link text-xs ml-3">Conferir gabarito oficial</a>}

                  <AiErrorNotice message={deepExplanationError} onRetry={() => void fetchDeepExplanation()} disabled={loadingDeepExplanation} />
                  {deepExplanation && (
                    <div className="mt-3 p-3 rounded-lg border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-xs">
                      <AiText text={deepExplanation} />
                    </div>
                  )}

                  {/* Bloco de erro. Aparece sempre que a resposta está errada —
                      o registro no caderno não depende de a IA ter respondido. */}
                  {guessedRight && (
                    <p className="mt-3 text-xs" role="status">Acerto no chute não conta como domínio: o tópico volta antes na revisão. Guarde no Caderno para estudar o que faltou.</p>
                  )}
                  {answered && (!isCorrect || guessedRight) && (
                    <div className="mt-3 p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs text-amber-200 space-y-2">
                      {diagnosing && (
                        <div className="flex items-center gap-2 text-amber-300">
                          <Stethoscope className="w-3.5 h-3.5 animate-pulse" />
                          <span>Diagnosticando esse erro...</span>
                        </div>
                      )}

                      {diagnosis && !diagnosisDismissed && (
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Stethoscope className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <b className="text-amber-300">{ERROR_TYPE_LABELS[diagnosis.type]}</b>
                            <span className="text-[10px] text-amber-200/60">
                              hipótese do CRIVO — confirme ou troque abaixo
                            </span>
                          </div>
                          <p className="text-[11px] text-amber-200/90">{diagnosis.breakPoint}</p>
                          {diagnosis.evidence && (
                            <p className="text-[11px] text-amber-200/60">Evidência: {diagnosis.evidence}</p>
                          )}
                          <p className="text-[11px] text-amber-200/80">
                            Próximo passo ({INTERVENTION_LABELS[diagnosis.intervention.type]}):{' '}
                            {diagnosis.intervention.description}
                          </p>
                          {!savedLogHref && !savingError && (
                            <button
                              onClick={dismissDiagnosis}
                              className="text-[11px] underline text-amber-200/70 hover:text-amber-200"
                            >
                              Não foi isso
                            </button>
                          )}
                        </div>
                      )}

                      {diagnosisFailed && !diagnosis && (
                        <div className="flex items-center gap-2 flex-wrap text-amber-200/80">
                          {/* Sem conta, repetir falha sempre: a saída é conectar. */}
                          {user ? <>
                            <span>Não consegui diagnosticar agora.</span>
                            <button
                              onClick={() => selectedOptionId && fetchDiagnosis(selectedOptionId, studentAccount)}
                              className="underline text-amber-200"
                            >
                              Tentar de novo
                            </button>
                            <span className="text-amber-200/60">
                              Você ainda pode registrar o erro abaixo.
                            </span>
                          </> : <span><ConnectLink className="underline text-amber-200">Conecte sua conta</ConnectLink> para o CRIVO diagnosticar este erro.</span>}
                        </div>
                      )}

                      {savedLogHref ? (
                        <div className="flex flex-wrap items-center gap-1.5 text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Registrado no Caderno de Erros.</span>
                          {localLocation && <Link to={savedLogHref} className="ni-link inline-flex min-h-11 items-center">Abrir este registro</Link>}
                        </div>
                      ) : (
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <label className="text-[11px] text-amber-200/70" htmlFor="tipo-erro">
                              Tipo do erro
                            </label>
                            <select
                              id="tipo-erro"
                              value={errorType}
                              disabled={savingError}
                              onChange={(e) => setErrorType(e.target.value as ErrorLog['type'])}
                              className="bg-transparent border border-amber-500/40 rounded px-1.5 py-1 text-[11px] text-amber-100"
                            >
                              {ERROR_TYPE_ORDER.map((t) => (
                                <option key={t} value={t} className="bg-[var(--bg)] text-[var(--text)]">
                                  {ERROR_TYPE_LABELS[t]}
                                </option>
                              ))}
                            </select>
                            <Button onClick={saveErrorToLog} disabled={savingError} className="text-[11px] px-2 py-1">
                              {savingError ? 'Salvando erro…' : 'Adicionar ao Caderno de Erros'}
                            </Button>
                          </div>
                          {errorSaveMessage && <p role="alert">{errorSaveMessage}</p>}

                          {/* Nao saber o motivo e o caso mais comum e o mais
                              util de diagnosticar. Em vez de obrigar a escolher
                              uma categoria no chute, abre o caminho de descobrir
                              — e o relato dela e o que torna o diagnostico
                              especifico em vez de generico. */}
                          {/* No acerto no chute não há erro para diagnosticar: o prompt pede para
                              reconstruir um raciocínio errado a partir da alternativa marcada, que
                              aqui é o gabarito. Guardar no Caderno basta. */}
                          {errorType === 'unknown' && !diagnosing && !guessedRight && (
                            <div className="space-y-1.5 rounded-lg border border-amber-500/30 bg-amber-500/5 p-2">
                              <label className="block text-[11px] text-amber-200/80" htmlFor="relato-erro">
                                Se lembrar, escreva o que passou pela sua cabeça ao resolver. É opcional, mas é o que
                                separa um erro de conta de um conceito trocado.
                              </label>
                              <textarea
                                id="relato-erro"
                                rows={2}
                                value={studentAccount}
                                onChange={(e) => setStudentAccount(e.target.value)}
                                placeholder="Ex.: achei que dava pra usar a fórmula direto, sem checar qual reagente acabava primeiro"
                                className="w-full rounded border border-amber-500/40 bg-transparent px-2 py-1.5 text-[11px] text-amber-100 placeholder:text-amber-200/35"
                              />
                              <button
                                onClick={() => selectedOptionId && fetchDiagnosis(selectedOptionId, studentAccount)}
                                className="inline-flex items-center gap-1.5 rounded border border-amber-500/50 px-2 py-1 text-[11px] font-semibold text-amber-100 hover:bg-amber-500/15"
                              >
                                <Stethoscope className="w-3.5 h-3.5" />
                                {diagnosisFailed || diagnosisDismissed
                                  ? 'Diagnosticar de novo'
                                  : 'Descobrir o motivo com o CRIVO'}
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </Panel>

        </section>
      ) : questionsLoading ? (
        // O banco de questões agora é buscado, não vem no bundle: sem este
        // estado a tela piscava "nenhuma questão encontrada" antes de carregar.
        <div className="space-y-4 py-8" aria-busy="true">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : (
        <div className="text-center py-16 space-y-2">
          <p className="text-[var(--dim)]">{requestedQuestionId ? 'Esta questão não está disponível no banco carregado.' : 'Nenhuma questão encontrada para este filtro.'}</p>
          {!requestedQuestionId && onlyRealExams && realExamCount === 0 && !searchQuery.trim() && (
            // Distingue "o filtro não achou nada aqui" de "o banco carregado
            // não tem questão de prova nenhuma" — o segundo caso costuma ser
            // Firestore desatualizado, e o caminho é semear em /admin/conteudo.
            <p className="text-[11px] text-[var(--dim)]">
              O banco carregado não tem nenhuma questão de prova real
              {subjectFilter !== 'Todas' ? ` em ${subjectFilter}` : ''}. Se você acabou de
              adicionar questões ao repositório, semeie o banco em /admin/conteudo.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
