import type { PodcastSettings } from './lib/podcastConfig';
export interface Topic {
  id: string;
  name: string;
  subject: string;
  prerequisites: string[]; // IDs of other topics
  chapters?: string[]; // Real chapter titles from the student's apostila, in study order
}

// Where a mastery estimate came from — lets the UI tell "haven't been
// diagnosed yet" apart from "diagnosed, but no study evidence since" apart
// from "backed by real study/review evidence", instead of inferring any of
// that from proxies like "user is logged in" (which only tells you the data
// is real, not where it came from). Absent on a TopicMastery row means it
// predates this field or was never written by a tagged call site — treated
// as 'seed' when the row is still at its untouched baseline, 'observed'
// otherwise (see deriveMasteryOrigin in lib/masteryOrigin.ts).
export type MasteryOrigin = 'demo' | 'seed' | 'diagnostic' | 'observed';

export interface TopicMastery {
  topicId: string;
  level: number; // 0 to 100
  uncertainty: number; // 0 to 1 (0 = highly certain of level, 1 = low confidence in the level metric)
  lastReviewed: string; // ISO Date
  errorSignals: number; // recent consecutive errors
  // Optional — see MasteryOrigin above. Absent for rows written before this
  // field existed or by a call site not yet tagged.
  origin?: MasteryOrigin;
  // Estado do algoritmo de repetição espaçada (estilo SM-2 — Wozniak, 1990),
  // usado por src/lib/spacedRepetition.ts para agendar a próxima revisão.
  // Opcionais e com fallback sensato em spacedRepetition.ts para não quebrar
  // dados existentes (mock ou já persistidos) que ainda não os têm.
  easeFactor?: number; // fator de facilidade — cresce quando a lembrança é fácil, cai quando é difícil
  intervalDays?: number; // intervalo atual, em dias, até a próxima revisão programada
  reviewCount?: number; // repetições espaçadas consecutivas bem-sucedidas (zera ao esquecer)
}

export interface UserProfile {
  targetCourse: string;
  targetUniversities: string[];
  targetExams: string[];
  // Ano do vestibular que vai prestar ('2028'). Ausente: derivado da data em
  // src/lib/examCycle.ts. Decide a lista de obras exibida.
  targetExamYear?: string | null;
  availableHoursPerWeek: number;
  currentEnergyLevel: 'low' | 'medium' | 'high';
  autonomyIndex: number; // 0 to 100
  // Optional: absent for profiles saved before this preference existed — treat as "sem preferência".
  podcastDurationPreference?: 'curto' | 'medio' | 'longo' | null;
  // Optional: which Gemini TTS voice narrates podcast episodes. Absent/null falls back to the default voice.
  podcastVoiceName?: string | null;
  podcastSettings?: PodcastSettings;
}

// A menor ação capaz de testar ou corrigir a lacuna diagnosticada — em
// ordem crescente de custo, do mais barato ("pergunta de recuperação
// ativa") ao mais caro ("aula completa", só quando há evidência real de
// que nada menor resolve).
export type InterventionType =
  | 'recuperacao_ativa'
  | 'questao_guiada'
  | 'comparacao_conceitos'
  | 'microbloco_prerequisito'
  | 'questao_aplicacao'
  | 'revisao_curta'
  | 'aula_completa';

export interface Intervention {
  type: InterventionType;
  description: string;
}

export interface ErrorLog {
  id: string;
  topicId: string;
  questionId: string;
  examBoard?: string;
  examYear?: number;
  date: string;
  type:
    | 'conceptual'
    | 'concept_confusion'
    | 'interpretation'
    | 'data_selection'
    | 'strategy'
    | 'calculation'
    | 'prerequisite'
    | 'insufficient_justification'
    | 'time'
    | 'attention'
    // Registrado sem que ela soubesse dizer o motivo, e sem diagnóstico da IA
    // que ela tenha confirmado. Existe para não travar o registro nem forçar
    // uma categoria falsa: um erro guardado como 'não sei' é dado honesto, um
    // erro guardado como 'conceito' sem ser é dado que polui a estatística.
    | 'unknown';
  notes: string;
  aiHypothesis?: string;
  // Ponto específico onde o raciocínio quebrou — não "errou o tópico" (ex:
  // "não reconheceu que era necessário relacionar seno/cosseno à
  // decomposição vetorial"). Junto com evidence/confidence, separa fato
  // observado de hipótese, como as regras pedagógicas exigem.
  breakPoint?: string;
  evidence?: string;
  // 'confirmado' só depois que a estudante valida a hipótese da IA —
  // antes disso é sempre 'baixa' ou 'media', nunca tratado como fato.
  confidence?: 'baixa' | 'media' | 'alta' | 'confirmado';
  proposedIntervention?: Intervention;
  interventionStatus?: 'pendente' | 'concluida' | 'recusada';
  outcomeRating?: 'melhorou' | 'sem_mudanca' | 'ainda_dificil';
  // Relato dela, escrito depois, ao abrir o erro no Caderno.
  reflection?: string;
  // Quando ela refez e deu o erro por superado. Sai da lista de ativos, sem apagar.
  resolvedAt?: string;
  revisitResults?: Partial<Record<'1' | '3' | '7', { completedAt: string; rating: 'independente' | 'com_ajuda' | 'nao_consegui'; nextAttemptDate?: string }>>;
}

// Por que uma ação foi recomendada — mostrado em "Por que isso?" no plano diário.
export type RecommendationReason =
  | 'dominio_insuficiente'
  | 'erro_recorrente'
  | 'revisao_urgente'
  | 'prerequisito_bloqueado'
  | 'incidencia_banca_prioritaria'
  | 'proximidade_prova'
  | 'tempo_disponivel'
  | 'fase_revisao_intensificada';

export type RecommendationFactorKind =
  | 'learning_gap'
  | 'review_urgency'
  | 'recurring_errors'
  | 'energy_adjustment'
  | 'exam_relevance';

export interface RecommendationFactor {
  kind: RecommendationFactorKind;
  rawValue: number;
  contribution: number;
}

export interface RecommendationSnapshot {
  masteryLevel: number;
  uncertainty: number;
  calculatedAt: string;
}

export interface StudyAction {
  id: string;
  type: 'review' | 'practice' | 'theory' | 'error_analysis';
  topicId: string;
  topicName: string;
  subject: string;
  estimatedMinutes: number;
  priorityScore: number; // Assigned by Efficiency Engine
  reasons: RecommendationReason[];
  factors: RecommendationFactor[];
  snapshot: RecommendationSnapshot;
}

// Peso e foco de fase que a estudante atribui a uma banca já marcada como
// ativa em UserProfile.targetExams — controla o quanto a proximidade e a
// incidência daquela banca influenciam o plano, sem deixar a prova mais
// próxima sequestrar o plano se ela não for prioritária.
export interface BoardWeight {
  board: string; // mesmo valor usado em UserProfile.targetExams / VestibularExam.board
  weight: number; // 0 a 1
  phaseFocus: '1a-fase' | '2a-fase' | 'ambas';
}

export interface StudentGoals {
  primaryGoal: string;
  secondaryGoals: string[];
  boardWeights: BoardWeight[];
}

// Motivo estruturado de discordância de uma recomendação — registrado, mas
// não altera o plano silenciosamente (a estudante decide, não a IA).
export type DisagreeReason =
  | 'ja_estudei'
  | 'sem_material'
  | 'nao_consigo_agora'
  | 'prioridade_errada'
  | 'quero_outra_atividade';

export interface PlanFeedback {
  id: string;
  actionId: string;
  topicId: string;
  reason: DisagreeReason;
  date: string;
}

export interface AllocatedStudyAction extends StudyAction {
  intervalStart: string;
  intervalEnd: string;
  allocatedMinutes: number;
}

export interface CalendarEvent {
  id: string;
  summary: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
  transparency?: 'opaque' | 'transparent';
  status?: 'confirmed' | 'tentative' | 'cancelled';
}

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink: string;
  iconLink?: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface Question {
  /** Preservada para consulta; nunca deve ser corrigida nem gerar progresso. */
  status?: 'annulled';
  explanationSource?: 'answer-key' | 'editorial';
  originalPages?: { url: string; page: number }[];
  /** Enunciado e contexto visual já conferidos para leitura sem a página inteira. */
  statementComplete?: boolean;
  /** Só os desenhos da questão (mapa, gráfico, esquema), recortados da página por scripts/extrair-figuras.py. */
  figures?: { url: string }[];
  sourceMaterial?: { file: string; page: number; questionNumber: number; answerPage?: number };
  /** Banca cujo estilo a questão autoral imita (ex.: 'FUVEST'). Nunca junto de
   * examSource: questão autoral não foi aplicada pela banca. */
  styleOf?: string;
  id: string;
  topicId: string;
  subject: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  // Real chapter title from the topic's apostila (must match one entry in
  // Topic.chapters for that topicId) — lets the Diagnóstico quiz filter to a
  // single chapter instead of always drawing from the whole topic. Absent
  // for older questions not yet reclassified; those fall back to the
  // full-topic pool.
  chapter?: string;
  examSource?: {
    board: string; // e.g. 'ENEM', 'FUVEST', 'COMVEST', 'VUNESP', 'FAMERP'
    year?: number; // Unknown when a workbook reproduces an exam without its year.
    sourceUrl?: string; // Idem: a coletânea por assunto não traz o link da prova.
    answerKeyUrl?: string;
    phase?: string;
    version?: string;
    questionNumber?: number;
  };
}

// A short, original open-ended prompt scoped to one topic in the curriculum
// catalog (topicId), used inside the Diagnóstico quiz alongside multiple-
// choice Questions. Unlike DiscursiveQuestion (real sourced 2ª-fase exam
// questions, used in Treino de 2ª Fase), these aren't tied to a specific
// exam/board/year — just a way to test whether the student can actually
// explain the concept, not just recognize the right option. There's no
// auto-grading for free text, so the student self-rates against the model
// answer (same fraco/mediano/forte scale as DiscursiveAttempt).
export interface TopicDiscursivePrompt {
  id: string;
  topicId: string;
  subject: string;
  prompt: string;
  modelAnswer: string;
  keyPoints: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  // Same chapter-filtering purpose as Question.chapter — see that comment.
  chapter?: string;
}

export interface PodcastEpisode {
  id: string;
  topicId: string;
  title: string;
  subject: string;
  durationMinutes: number;
  script: string;
}

export interface StudyMethod {
  id: string;
  name: string;
  category: 'aquisicao' | 'retencao' | 'aplicacao' | 'foco';
  summary: string;
  steps: string[];
  bestFor: string[];
}

export interface DiscursiveSubItem {
  letter: string;
  prompt: string;
}

export interface DiscursiveQuestion {
  id: string;
  topicId: string;
  board: string;
  year: number;
  subject: string;
  topic: string;
  prompt: string;
  subItems?: DiscursiveSubItem[];
  modelAnswer: string[];
  suggestedMinutes: number;
  sourceUrl?: string;
  /** Recortes do caderno oficial; o enunciado também descreve a figura. */
  figures?: { url: string; alt: string }[];
  uncertain?: boolean;
  note?: string;
}

export interface DiscursiveAttempt {
  id: string;
  questionId: string;
  // Optional for attempts persisted before discursive training joined the
  // shared topic mastery and review flow.
  topicId?: string;
  selfRating: 'fraco' | 'mediano' | 'forte';
  date: string;
  // Correção guiada, critério por critério (src/lib/discursiveGrading.ts).
  // Ausente nas tentativas avaliadas só por fraco/mediano/forte.
  grading?: import('./lib/discursiveGrading').DiscursiveGrading;
}

export interface BacklogItem {
  id: string;
  topicId: string;
  subtopic?: string; // Real chapter from the topic's apostila, when the student narrowed it down
  state: number; // 0-4: 0 desconhecido, 1 reconhecimento, 2 aplicação guiada, 3 aplicação independente, 4 transferência
  dependencia: number; // 0-3: este tópico destrava outros?
  incidencia: number; // 0-3: aparece muito nas bancas-alvo?
  lacuna: number; // 0-3: o diagnóstico mostra falha real?
  urgencia: number; // 0-3: há prova/simulado/aula dependente próxima?
  custo: number; // 1-3: quantas sessões são necessárias para ganho útil?
  independentSuccesses: number; // sucessos sem apoio, consecutivos em ocasiões separadas
  canExplainTypicalError: boolean;
  objective?: string; // frase observável de objetivo mínimo de domínio
  supportLevel?: number; // 1-5: nível atual na escada de retirada de apoio
  dateAdded: string;
  closedAt?: string;
  lastOutcome?: 'ainda_dificil' | 'com_ajuda' | 'independente';
  lastOutcomeAt?: string;
  lastIndependentSuccessAt?: string;
}

export interface RecoveryEvidence {
  id: string;
  backlogItemId: string;
  topicId: string;
  outcome: 'ainda_dificil' | 'com_ajuda' | 'independente';
  occurredAt: string;
}

export type StudyVerification = 'nao_consegui' | 'com_ajuda' | 'sem_apoio';

export interface StudySessionRecord {
  id: string;
  actionId: string;
  topicId: string;
  actionType: StudyAction['type'];
  plannedMinutes: number;
  completedMinutes: number;
  completedAt: string;
  verification?: StudyVerification;
  verifiedAt?: string;
}

export type FlashcardPriority = 'essencial' | 'alta' | 'regular';
export type FlashcardTrainingType = 'objetivos' | 'discursivos' | 'interpretacao' | 'pegadinhas' | 'padroes_bancas';
export type FlashcardClassificationOrigin = 'tagged' | 'inherited' | 'fallback';

// Flashcard "de matéria" — vinculado (quando possível) a um Topic real do
// currículo, pra entrar no mesmo fluxo de revisão por tópico do resto do
// app. Conteúdo estático (não muda por usuária), carregado sob demanda de
// /flashcards/{subject-slug}.json — ver src/lib/flashcardContent.ts.
export interface Flashcard {
  id: string;
  subject: string;
  topicId?: string; // ausente quando o baralho original não bate com nenhum tópico cadastrado
  chapter: string; // nome original do assunto/capítulo no baralho de origem
  front: string; // HTML
  back: string; // HTML
  tags: string[];
  source: 'sistema_priorizado' | 'lembre_se';
  priority?: FlashcardPriority;
  trainingType?: FlashcardTrainingType;
  classificationOrigin?: FlashcardClassificationOrigin;
}

// Estado de repetição espaçada por flashcard (SM-2, mesma base de
// src/lib/spacedRepetition.ts — ver computeSchedule) — por ser um estado
// por usuária e por cartão (dezenas de milhares no total), fica numa
// subcoleção do Firestore indexada por dueDate, não num único documento
// grande como TopicMastery.
export interface FlashcardReview {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  reviewCount: number;
  dueDate: string; // ISO Date — próxima revisão programada
  lastReviewed: string; // ISO Date
}

// Flashcard de obra obrigatória — seção separada, organizada por obra
// literária, não pelo currículo de Topic/chapters (ver ObrasObrigatorias.tsx).
export interface WorkFlashcard {
  id: string;
  work: string; // título da obra
  front: string;
  back: string;
  tags: string[];
  source: 'lembre_se' | 'obras_fuvest' | 'crivo_autoral';
}
