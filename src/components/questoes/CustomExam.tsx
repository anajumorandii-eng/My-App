import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUserMastery } from '../../hooks/useUserMastery';
import { QuestionStatement } from '../QuestionStatement';
import { StudyJourneyLinks } from '../StudyJourneyLinks';
import { Panel } from '../ui/Panel';
import { Button } from '../ui/Button';
import { addUserAttempt, addUserErrorLog } from '../../lib/userData';
import { applyReviewOutcome } from '../../lib/spacedRepetition';
import { qualityFromAttempt } from '../../lib/questionPractice';
import { scoreCustomExam, type CustomExamState } from '../../lib/customExam';
import { questionTopics } from '../../data/questionTopics';
import type { ErrorLog, Question, TopicMastery } from '../../types';

export const customExamStorageKey = (uid: string | null | undefined) => `crivo-custom-exam:${uid ?? 'local'}`;

export function readCustomExam(uid: string | null | undefined): CustomExamState | null {
  try {
    const raw = localStorage.getItem(customExamStorageKey(uid));
    const parsed = raw ? JSON.parse(raw) as CustomExamState : null;
    return parsed && Array.isArray(parsed.questionIds) && parsed.questionIds.length ? parsed : null;
  } catch { return null; }
}

export function writeCustomExam(uid: string | null | undefined, state: CustomExamState | null) {
  try {
    if (state) localStorage.setItem(customExamStorageKey(uid), JSON.stringify(state));
    else localStorage.removeItem(customExamStorageKey(uid));
  } catch { /* sem armazenamento: o simulado vive só nesta aba */ }
}

const topicName = (id: string) => questionTopics.find(topic => topic.id === id)?.name ?? id;

export function CustomExam({ bank, state, onChange, onExit }: {
  bank: Question[];
  state: CustomExamState;
  onChange: (next: CustomExamState) => void;
  onExit: () => void;
}) {
  const { user } = useAuth();
  const { updateMastery } = useUserMastery();
  const questions = useMemo(() => {
    const byId = new Map(bank.map(q => [q.id, q]));
    return state.questionIds.map(id => byId.get(id)).filter((q): q is Question => Boolean(q));
  }, [bank, state.questionIds]);
  const [index, setIndex] = useState(0);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const report = useMemo(() => scoreCustomExam(questions, state), [questions, state]);

  if (!questions.length) {
    return <Panel className="ni-panel"><p>As questões deste simulado não estão mais no banco carregado.</p><Button onClick={onExit}>Voltar às questões</Button></Panel>;
  }

  const finish = () => {
    const finishedAt = new Date().toISOString();
    // A evidência entra uma vez, no fim, como no simulado por banca: durante a
    // prova não há gabarito, e corrigir questão a questão mudaria o simulado.
    for (const question of questions) {
      const answer = state.answers[question.id];
      if (!answer || question.status === 'annulled') continue;
      const correct = answer === question.correctOptionId;
      const guessed = Boolean(state.guesses[question.id]);
      updateMastery(previous => {
        const current = previous.find(item => item.topicId === question.topicId);
        const existing: TopicMastery = current ?? { topicId: question.topicId, level: 50, uncertainty: 0.8, lastReviewed: new Date(0).toISOString(), errorSignals: 0 };
        const updated: TopicMastery = { ...existing, ...applyReviewOutcome(existing, qualityFromAttempt(correct, guessed)), origin: 'observed' };
        return current ? previous.map(item => item.topicId === question.topicId ? updated : item) : [...previous, updated];
      });
      if (user) {
        addUserAttempt(user.uid, {
          id: `attempt_${crypto.randomUUID()}`, questionId: question.id, topicId: question.topicId, correct,
          ...(guessed ? { guessed: true } : {}), date: finishedAt,
        }).catch(error => console.error('Failed to save attempt:', error));
      }
    }
    onChange({ ...state, finishedAt });
    setIndex(0);
  };

  const saveReviewToNotebook = async () => {
    if (!user || saveStatus === 'saving') return;
    setSaveStatus('saving');
    try {
      for (const id of report.reviewIds) {
        const question = questions.find(q => q.id === id)!;
        const answer = question.options.find(o => o.id === state.answers[id])?.text ?? '';
        const key = question.options.find(o => o.id === question.correctOptionId)?.text ?? '';
        const guessedRight = state.answers[id] === question.correctOptionId;
        const log: ErrorLog = {
          // Id fixo por simulado e questão: salvar de novo não duplica.
          id: `err_sim_${state.startedAt.replace(/\D/g, '')}_${id}`,
          questionId: id,
          topicId: question.topicId,
          date: state.finishedAt ?? new Date().toISOString(),
          type: 'unknown',
          notes: [
            guessedRight ? 'Acerto no chute num simulado: ela marcou antes de responder que estava chutando.' : 'Erro num simulado montado em Questões; o motivo ainda não foi identificado.',
            `Resposta marcada: ${answer}. Gabarito: ${key}.`,
          ].join(' '),
          // Guardado sem diagnóstico: "não sei" de confiança baixa, como no
          // registro avulso. Confirmar o tipo continua sendo dela, no Caderno.
          confidence: 'baixa',
        };
        await addUserErrorLog(user.uid, log, { onlyIfMissing: true });
      }
      setSaveStatus('saved');
    } catch (error) {
      console.error('Failed to save exam errors:', error);
      setSaveStatus('error');
    }
  };

  if (state.finishedAt) {
    const weakest = report.byTopic[0];
    return (
      <Panel className="ni-panel space-y-4">
        <h2>Resultado do simulado</h2>
        <p role="status">
          {report.firm} de {report.total} com acerto firme · {report.guessed} no chute · {report.wrong} {report.wrong === 1 ? 'erro' : 'erros'}
          {report.blank ? ` · ${report.blank} em branco` : ''}
        </p>
        <p className="text-sm text-[var(--dim)]">Acerto no chute fica fora do acerto firme: conta como lembrança fraca na revisão.</p>
        <table className="w-full text-sm">
          <caption className="sr-only">Desempenho por tópico, do mais frágil ao mais firme</caption>
          <thead><tr><th scope="col" className="text-left">Tópico</th><th scope="col" className="px-1">Firme</th><th scope="col" className="px-1">Chute</th><th scope="col" className="px-1">Erro</th><th scope="col" className="px-1">Branco</th></tr></thead>
          <tbody>
            {report.byTopic.map(row => (
              <tr key={row.topicId}>
                <th scope="row" className="text-left font-normal">
                  <Link className="ni-link" to={`/questoes?topic=${encodeURIComponent(row.topicId)}`}>{topicName(row.topicId)}</Link>
                </th>
                <td className="px-1 text-center">{row.firm}/{row.total}</td><td className="px-1 text-center">{row.guessed}</td>
                <td className="px-1 text-center">{row.wrong}</td><td className="px-1 text-center">{row.blank}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {weakest && weakest.firm < weakest.total && (
          <div className="space-y-2">
            <p className="text-sm"><b>Por onde começar:</b> {topicName(weakest.topicId)}, o tópico com menos acerto firme.</p>
            <StudyJourneyLinks topicId={weakest.topicId} current="questoes" />
          </div>
        )}
        {report.reviewIds.length > 0 && (user ? (
          saveStatus === 'saved'
            ? <p role="status">Erros e chutes guardados no Caderno como "não sei". <Link className="ni-link" to="/erros">Abrir o Caderno</Link></p>
            : <div className="space-y-1">
              <Button onClick={saveReviewToNotebook} disabled={saveStatus === 'saving'}>
                {saveStatus === 'saving' ? 'Guardando…' : `Guardar ${report.reviewIds.length} ${report.reviewIds.length === 1 ? 'questão' : 'questões'} no Caderno de Erros`}
              </Button>
              {saveStatus === 'error' && <p role="alert">Não foi possível guardar agora. Tente de novo.</p>}
            </div>
        ) : <p className="text-sm">Entre na sua conta para guardar os erros no Caderno.</p>)}
        <ol className="space-y-3">
          {questions.map((question, position) => {
            const answer = state.answers[question.id];
            const right = answer === question.correctOptionId;
            return (
              <li key={question.id}>
                <details>
                  <summary className="min-h-11 cursor-pointer">
                    {position + 1}. {topicName(question.topicId)} · {!answer ? 'em branco' : right ? (state.guesses[question.id] ? 'acerto no chute' : 'acerto') : 'erro'}
                  </summary>
                  <QuestionStatement question={question} />
                  <p className="text-sm">Sua resposta: {answer ? answer.toUpperCase() : '—'} · Gabarito: {question.correctOptionId.toUpperCase()}</p>
                  <p className="text-xs text-[var(--dim)] whitespace-pre-line">{question.explanation}</p>
                </details>
              </li>
            );
          })}
        </ol>
        <Button variant="ghost" onClick={onExit}>Encerrar e voltar às questões</Button>
      </Panel>
    );
  }

  const question = questions[Math.min(index, questions.length - 1)];
  const answered = Object.keys(state.answers).filter(id => state.questionIds.includes(id)).length;
  const setAnswer = (optionId: string) => onChange({ ...state, answers: { ...state.answers, [question.id]: optionId } });
  return (
    <Panel subject={question.subject} className="ni-panel ni-workspace space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="ni-kicker">Simulado · questão {index + 1} de {questions.length}</span>
        <span className="text-xs text-[var(--dim)]">{answered} respondidas · o gabarito sai no fim</span>
      </div>
      <h2 className="sr-only">Questão {index + 1} do simulado</h2>
      <QuestionStatement question={question} />
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input type="checkbox" checked={Boolean(state.guesses[question.id])}
          onChange={e => onChange({ ...state, guesses: { ...state.guesses, [question.id]: e.target.checked } })} />
        Estou chutando esta
      </label>
      <fieldset className="ni-options" style={{ gridTemplateColumns: '1fr' }}>
        <legend className="sr-only">Alternativas</legend>
        {question.options.map(option => (
          <button key={option.id} type="button" aria-pressed={state.answers[question.id] === option.id}
            onClick={() => setAnswer(option.id)} className="text-xs"
            // Sem gabarito na prova, a marca é só "esta foi a escolhida", e precisa
            // aparecer ao voltar à questão; foco e hover não guardam isso.
            style={{ textAlign: 'left', display: 'flex', gap: 10, ...(state.answers[question.id] === option.id ? { outline: '2px solid var(--action-primary)', outlineOffset: -2, fontWeight: 600 } : {}) }}>
            <b>{option.id.toUpperCase()}</b><span>{option.text}</span>
            {state.answers[question.id] === option.id && <span className="ml-auto">· marcada</span>}
          </button>
        ))}
      </fieldset>
      <div className="flex flex-wrap gap-3">
        <Button variant="ghost" disabled={index === 0} onClick={() => setIndex(index - 1)}>Anterior</Button>
        {index < questions.length - 1
          ? <Button onClick={() => setIndex(index + 1)}>Próxima</Button>
          : <Button onClick={finish}>Entregar simulado</Button>}
        <Button variant="ghost" onClick={onExit}>Abandonar simulado</Button>
      </div>
    </Panel>
  );
}
