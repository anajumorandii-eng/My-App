import { notifyStudyData } from './studyDataEvents';
import { doc, getDoc, setDoc, collection, getDocs, query, orderBy, limit, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from './firestore';
import { TopicMastery, ErrorLog, UserProfile, DiscursiveAttempt, BacklogItem, StudentGoals, PlanFeedback, StudySessionRecord, RecoveryEvidence } from '../types';
import type { SummaryProgressMap } from '../types/summary';
import { applySummaryChange, type SummaryChange } from './summarySync';
import { mockProfile, mockTopics, mockStudentGoals } from '../data/mockData';
import { remapLegacyTopicId } from '../data/legacyTopics';
import { SPLIT_TOPIC_PARENTS } from '../data/topicSplits';
import { applyRecoveryEvidence, preserveLegacyMasteryRows, RecoveryEvidenceResult } from './recoveryEvidence';
import { isoToLocalDate } from '../features/availability/time';

// Tetos pras coleções de histórico, que crescem a cada sessão de estudo e
// nunca encolhem: sem limite, cada abertura de tela lia o histórico inteiro
// da aluna, e o custo e a latência cresciam pra sempre. As telas mostram
// recortes recentes; quem precisar de mais fundo pagina a partir daqui.
const HISTORY_PAGE_SIZE = 500;
const RECENT_SESSIONS_WINDOW = 200;

export interface QuestionAttempt {
  startedAt?: string;
  completedAt?: string;
  durationSeconds?: number;
  expectedDurationSeconds?: number;
  id: string;
  questionId: string;
  topicId: string;
  correct: boolean;
  // Marcado antes de responder. Ausente nas tentativas anteriores ao recurso.
  guessed?: boolean;
  date: string;
}

// Keeps a saved mastery array in sync with the current topic catalog: a topic
// added or renamed in mockTopics (e.g. the curriculum being replaced with a
// real one) gets a fresh baseline entry instead of silently having no
// mastery row at all. Rows for topics that no longer exist remain stored so
// catalog changes never destroy the student's historical evidence.
//
// A topic that was split into finer sub-areas (SPLIT_TOPIC_PARENTS, e.g.
// "Modelagem Geométrica" -> Geometria Plana/Trigonometria/...) is a special
// case: the student's real estimate for the old, broader topic is carried
// forward to every child instead of resetting each one to an unstudied
// baseline — averaged across parents when a child drew from more than one
// old frente. This isn't more precise than what she actually reported, just
// less destructive than silently discarding it.
function reconcileMastery(saved: TopicMastery[]): TopicMastery[] {
  const byTopicId = new Map(saved.map((item) => [item.topicId, item]));
  const currentCatalog = mockTopics.map((topic) => {
    const existing = byTopicId.get(topic.id);
    if (existing) return existing;
    const parentIds = SPLIT_TOPIC_PARENTS[topic.id];
    const parents = parentIds?.map((id) => byTopicId.get(id)).filter((m): m is TopicMastery => !!m);
    if (parents && parents.length > 0) {
      return {
        topicId: topic.id,
        level: Math.round(parents.reduce((sum, m) => sum + m.level, 0) / parents.length),
        uncertainty: parents.reduce((sum, m) => sum + m.uncertainty, 0) / parents.length,
        lastReviewed: parents.reduce((latest, m) => (m.lastReviewed > latest ? m.lastReviewed : latest), parents[0].lastReviewed),
        errorSignals: Math.max(...parents.map((m) => m.errorSignals)),
      };
    }
    return {
      topicId: topic.id,
      level: 0,
      uncertainty: 0.9,
      lastReviewed: new Date(0).toISOString(),
      errorSignals: 0,
    };
  });
  const currentTopicIds = new Set(currentCatalog.map((item) => item.topicId));
  return [
    ...currentCatalog,
    ...saved.filter((item) => !currentTopicIds.has(item.topicId)),
  ];
}

export async function getUserMastery(uid: string): Promise<TopicMastery[]> {
  const ref = doc(db, 'users', uid, 'data', 'mastery');
  // A leitura e a reconciliação são atômicas: outra aba pode terminar um
  // diagnóstico enquanto esta abre, e esse resultado não pode ser sobrescrito.
  return runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    const saved = snap.exists() ? ((snap.data().items as TopicMastery[]) ?? []) : [];
    const reconciled = reconcileMastery(saved);
    const changed = !snap.exists() || reconciled.length !== saved.length
      || reconciled.some((item, i) => item.topicId !== saved[i]?.topicId);
    if (changed) {
      transaction.set(ref, { items: reconciled, updatedAt: serverTimestamp() }, { merge: true });
    }
    return reconciled;
  });
}

export async function saveUserMastery(uid: string, items: TopicMastery[]): Promise<void> {
  const ref = doc(db, 'users', uid, 'data', 'mastery');
  await setDoc(ref, { items, updatedAt: serverTimestamp() });
  notifyStudyData(uid, 'mastery');
}

// A read-modify-write transaction prevents another tab from being silently
// overwritten between loading mastery and saving the next local state.
// Firestore retries `updater` against the newest document when a concurrent
// write wins the race.
export async function updateUserMastery(
  uid: string,
  updater: (current: TopicMastery[]) => TopicMastery[]
): Promise<TopicMastery[]> {
  const ref = doc(db, 'users', uid, 'data', 'mastery');
  const committed = await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    const saved = snap.exists() ? ((snap.data().items as TopicMastery[]) ?? []) : [];
    const current = reconcileMastery(saved);
    const next = updater(current);
    transaction.set(ref, { items: next, updatedAt: serverTimestamp() }, { merge: true });
    return next;
  });
  notifyStudyData(uid, 'mastery');
  return committed;
}

export async function getUserProfile(uid: string): Promise<UserProfile> {
  const ref = doc(db, 'users', uid, 'data', 'profile');
  const snap = await getDoc(ref);
  if (snap.exists()) {
    return snap.data() as UserProfile;
  }
  await setDoc(ref, mockProfile);
  return mockProfile;
}

export async function saveUserProfile(uid: string, profile: Partial<UserProfile>, merge = false): Promise<void> {
  const ref = doc(db, 'users', uid, 'data', 'profile');
  await setDoc(ref, profile, { merge });
}

export async function getUserErrorLogs(uid: string): Promise<ErrorLog[]> {
  const ref = collection(db, 'users', uid, 'errorLogs');
  const snap = await getDocs(query(ref, orderBy('date', 'desc'), limit(HISTORY_PAGE_SIZE)));
  return snap.docs.map((d) => d.data() as ErrorLog);
}

export async function addUserErrorLog(uid: string, log: ErrorLog, options?: { onlyIfMissing?: boolean }): Promise<void> {
  const ref = doc(db, 'users', uid, 'errorLogs', log.id);
  if (options?.onlyIfMissing) {
    // Um resultado reenviado reutiliza o mesmo ID. Conserve o diagnóstico ou
    // as revisões que a estudante já fez desde o primeiro envio.
    const created = await runTransaction(db, async (transaction) => {
      if ((await transaction.get(ref)).exists()) return false;
      transaction.set(ref, log);
      return true;
    });
    if (created) notifyStudyData(uid, 'errors');
    return;
  }
  await setDoc(ref, log);
  notifyStudyData(uid, 'errors');
}

export async function getUserAttempts(uid: string): Promise<QuestionAttempt[]> {
  const ref = collection(db, 'users', uid, 'attempts');
  const snap = await getDocs(query(ref, orderBy('date', 'desc'), limit(HISTORY_PAGE_SIZE)));
  return snap.docs.map((d) => d.data() as QuestionAttempt);
}

export async function addUserAttempt(uid: string, attempt: QuestionAttempt): Promise<void> {
  const ref = doc(db, 'users', uid, 'attempts', attempt.id);
  await setDoc(ref, attempt);
}

export async function getUserDiscursiveAttempts(uid: string): Promise<DiscursiveAttempt[]> {
  const ref = collection(db, 'users', uid, 'discursiveAttempts');
  const snap = await getDocs(query(ref, orderBy('date', 'desc'), limit(HISTORY_PAGE_SIZE)));
  return snap.docs.map((d) => d.data() as DiscursiveAttempt);
}

export async function addUserDiscursiveAttempt(uid: string, attempt: DiscursiveAttempt): Promise<void> {
  const ref = doc(db, 'users', uid, 'discursiveAttempts', attempt.id);
  await setDoc(ref, attempt);
}

// A backlog entry is the student's own diagnosis (state, dependência,
// incidência, lacuna, urgência, custo — all self-scored), not a full-catalog
// row like mastery, so it's never dropped or reset here. Only the topicId is
// touched, and only when the rename is unambiguous (see legacyTopics.ts) —
// anything else stays as-is and the backlog UI surfaces it for the student
// to resolve instead of letting it silently disappear.
function reconcileBacklog(saved: BacklogItem[]): { items: BacklogItem[]; changed: boolean } {
  let changed = false;
  const currentTopicIds = new Set(mockTopics.map((t) => t.id));
  const items = saved.map((item) => {
    let topicId = remapLegacyTopicId(item.topicId);
    // A frente the item pointed at may since have been split into finer
    // topics (see topicSplits.ts). If the item names a specific chapter,
    // find the one new topic whose chapters actually include it — a precise
    // remap, not a guess. Without a chapter to go on there's no way to know
    // which child topic she meant, so it's left for her to resolve in the
    // "tópico não existe mais" UI rather than picked arbitrarily.
    if (item.subtopic && !currentTopicIds.has(topicId)) {
      const match = mockTopics.find((t) => t.chapters?.includes(item.subtopic!));
      if (match) topicId = match.id;
    }
    if (topicId === item.topicId) return item;
    changed = true;
    return { ...item, topicId };
  });
  return { items, changed };
}

export async function getUserBacklog(uid: string): Promise<BacklogItem[]> {
  const ref = doc(db, 'users', uid, 'data', 'backlog');
  const snap = await getDoc(ref);
  if (snap.exists()) {
    const saved = (snap.data().items as BacklogItem[]) ?? [];
    const { items, changed } = reconcileBacklog(saved);
    if (changed) {
      await setDoc(ref, { items, updatedAt: serverTimestamp() }, { merge: true });
    }
    return items;
  }
  // Sem atraso registrado, não há documento a criar. Assim uma leitura
  // inicial não apaga um atraso que outra aba acabou de cadastrar.
  return [];
}

export async function saveUserBacklog(uid: string, items: BacklogItem[]): Promise<void> {
  const ref = doc(db, 'users', uid, 'data', 'backlog');
  await setDoc(ref, { items, updatedAt: serverTimestamp() });
}

export async function updateUserBacklog(
  uid: string,
  updater: (current: BacklogItem[]) => BacklogItem[]
): Promise<BacklogItem[]> {
  const ref = doc(db, 'users', uid, 'data', 'backlog');
  return runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    const saved = snap.exists() ? ((snap.data().items as BacklogItem[]) ?? []) : [];
    const current = reconcileBacklog(saved).items;
    const next = updater(current);
    transaction.set(ref, { items: next, updatedAt: serverTimestamp() }, { merge: true });
    return next;
  });
}

export async function recordUserRecoveryEvidence(
  uid: string,
  evidence: RecoveryEvidence,
): Promise<RecoveryEvidenceResult> {
  const backlogRef = doc(db, 'users', uid, 'data', 'backlog');
  const masteryRef = doc(db, 'users', uid, 'data', 'mastery');
  const evidenceRef = doc(db, 'users', uid, 'recoveryEvidence', evidence.id);

  const committed = await runTransaction(db, async (transaction) => {
    const [backlogSnap, masterySnap, evidenceSnap] = await Promise.all([
      transaction.get(backlogRef),
      transaction.get(masteryRef),
      transaction.get(evidenceRef),
    ]);
    const savedBacklog = backlogSnap.exists()
      ? ((backlogSnap.data().items as BacklogItem[]) ?? [])
      : [];
    const savedMastery = masterySnap.exists()
      ? ((masterySnap.data().items as TopicMastery[]) ?? [])
      : [];
    if (evidenceSnap.exists()) {
      return { backlog: savedBacklog, mastery: savedMastery, applied: false };
    }
    const currentMastery = preserveLegacyMasteryRows(savedMastery, reconcileMastery(savedMastery));
    const result = applyRecoveryEvidence(
      reconcileBacklog(savedBacklog).items,
      currentMastery,
      evidence,
      false,
    );

    if (!result.applied) return result;

    transaction.set(backlogRef, { items: result.backlog, updatedAt: serverTimestamp() }, { merge: true });
    transaction.set(masteryRef, { items: result.mastery, updatedAt: serverTimestamp() }, { merge: true });
    transaction.set(evidenceRef, { ...evidence, createdAt: serverTimestamp() });
    return result;
  });
  notifyStudyData(uid, 'mastery');
  return committed;
}

export async function getStudentGoals(uid: string): Promise<StudentGoals> {
  const ref = doc(db, 'users', uid, 'data', 'goals');
  const snap = await getDoc(ref);
  if (snap.exists()) {
    return snap.data() as StudentGoals;
  }
  await setDoc(ref, mockStudentGoals);
  return mockStudentGoals;
}

export async function saveStudentGoals(uid: string, goals: Partial<StudentGoals>): Promise<void> {
  const ref = doc(db, 'users', uid, 'data', 'goals');
  await setDoc(ref, goals, { merge: true });
  notifyStudyData(uid, 'goals');
}

// Feedback estruturado de "Discordo" numa recomendação — só registrado, o
// plano não muda silenciosamente a partir disso (a estudante decide).
export async function getPlanFeedback(uid: string): Promise<PlanFeedback[]> {
  const ref = collection(db, 'users', uid, 'planFeedback');
  const snap = await getDocs(query(ref, orderBy('date', 'desc'), limit(HISTORY_PAGE_SIZE)));
  return snap.docs.map((d) => d.data() as PlanFeedback);
}

export async function addPlanFeedback(uid: string, feedback: PlanFeedback): Promise<void> {
  const ref = doc(db, 'users', uid, 'planFeedback', feedback.id);
  await setDoc(ref, feedback);
}

export async function saveUserStudySession(uid: string, session: StudySessionRecord): Promise<void> {
  const ref = doc(db, 'users', uid, 'studySessions', session.id);
  await setDoc(ref, session, { merge: true });
}

export async function getUserStudySessionsForDate(uid: string, localDate: string): Promise<StudySessionRecord[]> {
  const ref = collection(db, 'users', uid, 'studySessions');
  // Ordenado da mais recente pra mais antiga, então as sessões de um dia
  // específico estão sempre dentro deste teto — nenhuma aluna registra
  // RECENT_SESSIONS_WINDOW sessões num dia só.
  const snap = await getDocs(query(ref, orderBy('completedAt', 'desc'), limit(RECENT_SESSIONS_WINDOW)));
  return snap.docs
    .map((d) => d.data() as StudySessionRecord)
    .filter((session) => isoToLocalDate(session.completedAt) === localDate);
}

export async function getUserSummaryProgress(uid: string): Promise<SummaryProgressMap> {
  const ref = doc(db, 'users', uid, 'data', 'summaryProgress');
  const snap = await getDoc(ref);
  return snap.exists() ? ((snap.data().items as SummaryProgressMap) ?? {}) : {};
}

export async function saveUserSummaryProgress(uid: string, change: SummaryChange): Promise<SummaryProgressMap> {
  const ref = doc(db, 'users', uid, 'data', 'summaryProgress');
  const receipt = doc(db, 'users', uid, 'summarySyncReceipts', change.id);
  // A receipt makes a replay safe even when the transaction succeeded but the
  // browser closed before removing its pending operation from localStorage.
  return runTransaction(db, async transaction => {
    const acknowledged = await transaction.get(receipt);
    const snap = await transaction.get(ref);
    const items = snap.exists() ? ((snap.data().items as SummaryProgressMap) ?? {}) : {};
    if (acknowledged.exists()) return items;
    // Retrieval snapshots contain optional undefined board/phase fields. The
    // durable journal already uses JSON; make first writes match its replay.
    const merged = JSON.parse(JSON.stringify(applySummaryChange(items, change))) as SummaryProgressMap;
    transaction.set(ref, { items: merged, updatedAt: new Date().toISOString() }, { mergeFields: ['items', 'updatedAt'] });
    transaction.set(receipt, { appliedAt: serverTimestamp() });
    return merged;
  });
}


export async function saveErrorRevisitResult(uid: string, errorId: string, day: '1' | '3' | '7', result: NonNullable<ErrorLog['revisitResults']>['1']): Promise<void> {
  if (!uid || !errorId || !result) throw new Error('Revisita inválida.');
  await setDoc(doc(db, 'users', uid, 'errorLogs', errorId), { revisitResults: { [day]: result } }, { merge: true });
  notifyStudyData(uid, 'errors');
}

/** A conclusão manual e seu efeito no progresso compartilham a mesma transação. */
export async function completeUserManualReview(
  uid: string, reviewId: string, rating: 'fraco' | 'mediano' | 'forte'
): Promise<TopicMastery[]> {
  const reviewRef = doc(db, 'users', uid, 'manualReviews', reviewId);
  const masteryRef = doc(db, 'users', uid, 'data', 'mastery');
  const { applyReviewOutcome, qualityFromSelfRating } = await import('./spacedRepetition');
  const now = new Date();
  const committed = await runTransaction(db, async transaction => {
    const reviewSnapshot = await transaction.get(reviewRef);
    const masterySnapshot = await transaction.get(masteryRef);
    if (!reviewSnapshot.exists()) throw new Error('Revisão não encontrada.');
    const review = reviewSnapshot.data();
    if (!mockTopics.some(topic => topic.id === review.topicId)) throw new Error('Tópico indisponível.');
    const current = reconcileMastery(masterySnapshot.exists() ? (masterySnapshot.data().items ?? []) : []);
    if (review.status === 'completed') return current;
    if (review.status !== 'scheduled') throw new Error('Estado de revisão inválido.');
    const next = current.map(item => item.topicId === review.topicId
      ? { ...item, ...applyReviewOutcome(item, qualityFromSelfRating(rating), now) } : item);
    transaction.set(masteryRef, { items: next, updatedAt: serverTimestamp() }, { merge: true });
    transaction.set(reviewRef, { status: 'completed' }, { merge: true });
    return next;
  });
  notifyStudyData(uid, 'mastery');
  return committed;
}
