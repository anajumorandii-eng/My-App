import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Flag, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useUserMastery } from '../../hooks/useUserMastery';
import { QuestionStatement } from '../QuestionStatement';
import { Panel } from '../ui/Panel';
import { Button } from '../ui/Button';
import { addUserAttempt, addUserErrorLog } from '../../lib/userData';
import { applyReviewOutcome, qualityFromAnswerCorrectness } from '../../lib/spacedRepetition';
import type { Question, TopicMastery } from '../../types';
import {
  buildExam, examPracticeEditions, formatClock, parseSimuladoState, restorePracticeQuestions, scoreSimulado, secondsRemaining,
  type ExamPracticeEdition,
  type SimuladoState,
} from '../../lib/boardPrep';
import { canonicalExamBoard } from '../../lib/questionExamFilters';
import { medicineBoard, medicineErrorsPath, medicineReviewPath } from '../../lib/medicinePreparation';

// Famerp e Unifesp têm trilhas simultâneas, e o bloco de uma não pode tomar
// o lugar da prova ou do resultado da outra. As demais mantêm a chave comum.
const sharedStorageKey = (uid: string | undefined) => `crivo-simulado-v1:${uid ?? 'guest'}`;

// A tela avulsa /famerp, anterior a esta área, guardava a prova em outra
// chave e sem banca nem caderno. Sem esta migração, uma prova em andamento ou
// um resultado ainda não registrado sumiam na troca de tela.
const legacyFamerpKey = (key: string) => key.replace('crivo-simulado-v1:', 'crivo-famerp-simulado-v1:');

function readState(key: string, sharedKey: string, scopedBoard?: string): SimuladoState | null {
  try {
    const current = parseSimuladoState(localStorage.getItem(key));
    if (!scopedBoard) return current;
    if (current && canonicalExamBoard(current.board) === scopedBoard) return current;

    const shared = parseSimuladoState(localStorage.getItem(sharedKey));
    if (shared && canonicalExamBoard(shared.board) === scopedBoard) {
      localStorage.setItem(key, JSON.stringify(shared));
      localStorage.removeItem(sharedKey);
      return shared;
    }
    if (scopedBoard !== 'FAMERP') return null;

    const legacyKey = legacyFamerpKey(sharedKey);
    const legacyRaw = localStorage.getItem(legacyKey);
    if (!legacyRaw) return null;
    const legacy = JSON.parse(legacyRaw) as Record<string, unknown>;
    // As provas completas da Famerp no banco são todas do caderno V1.
    const migrated = parseSimuladoState(JSON.stringify({ ...legacy, board: 'FAMERP', version: 'V1' }));
    if (migrated) {
      localStorage.setItem(key, JSON.stringify(migrated));
      localStorage.removeItem(legacyKey);
    }
    return migrated;
  } catch { return null; }
}
function writeState(key: string, state: SimuladoState | null) {
  try { if (state) localStorage.setItem(key, JSON.stringify(state)); else localStorage.removeItem(key); } catch { /* sem armazenamento: a prova segue só na memória */ }
}

const editionLabel = (board: string, year: number, version: string) => `${board} ${year}${version && version !== 'V1' ? ` · ${version}` : ''}`;
const editionIdentifier = ({ year, version }: ExamPracticeEdition) => `${year}::${version}`;
const sessionLabel = (boardName: string, state: SimuladoState) => `${editionLabel(boardName, state.year, state.version)}${state.questionIds ? ' · Bloco cronometrado' : ''}`;

interface ExamSimulatorProps {
  questions: Question[];
  board: string;
  boardName: string;
  defaultMinutes: number;
  initialFormat?: 'bloco';
}

export function ExamSimulator(props: ExamSimulatorProps) {
  const { user } = useAuth();
  const sharedKey = sharedStorageKey(user?.uid);
  const scopedBoard = medicineBoard(props.board) ? canonicalExamBoard(props.board) : undefined;
  const key = scopedBoard ? `${sharedKey}:${scopedBoard}` : sharedKey;
  return <SimulatorSession key={key} {...props} storage={key} sharedStorage={sharedKey} scopedBoard={scopedBoard} />;
}

function SimulatorSession({ questions, board, boardName, defaultMinutes, initialFormat, storage, sharedStorage, scopedBoard }: ExamSimulatorProps & {
  storage: string;
  sharedStorage: string;
  scopedBoard?: string;
}) {
  const { user } = useAuth();
  const { updateMastery } = useUserMastery();
  const editions = useMemo(() => examPracticeEditions(questions, board), [questions, board]);
  const [state, setStateRaw] = useState<SimuladoState | null>(() => readState(storage, sharedStorage, scopedBoard));
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'error'>('idle');

  const setState = (next: SimuladoState | null) => { setStateRaw(next); writeState(storage, next); };
  const exam = useMemo(() => (
    state ? restorePracticeQuestions(buildExam(questions, state.board, state.year, state.version), state.questionIds) : []
  ), [questions, state?.board, state?.year, state?.version, state?.questionIds]);

  useEffect(() => {
    if (!state || state.finishedAt) return;
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [state?.startedAt, state?.finishedAt]);

  if (!state) {
    return <SimulatorSetup questions={questions} board={board} boardName={boardName} defaultMinutes={defaultMinutes}
      initialFormat={initialFormat} editions={editions} onStart={(chosen, minutes, questionIds) => {
        const started = new Date();
        setNow(started);
        setIndex(0);
        setSaveStatus('idle');
        setState({ board, year: chosen.year, version: chosen.version, minutes, startedAt: started.toISOString(), answers: {}, ...(questionIds ? { questionIds } : {}) });
      }} />;
  }

  if (canonicalExamBoard(state.board) !== canonicalExamBoard(board)) {
    return (
      <Panel className="p-5 space-y-3">
        <p>Há um simulado {state.board} {state.year} {state.finishedAt ? 'entregue, com o resultado ainda aberto' : 'em andamento'} na página dessa banca.</p>
        <p className="text-sm">Um simulado por vez: termine ou descarte aquele antes de começar outro.</p>
        <Button variant="secondary" onClick={() => { if (window.confirm('Descartar o outro simulado? As respostas dele serão perdidas.')) setState(null); }}>Descartar e começar aqui</Button>
      </Panel>
    );
  }

  if (exam.length === 0) {
    return <Panel className="p-5 space-y-3"><p>A prova {editionLabel(boardName, state.year, state.version)} não está no banco carregado.</p><Button variant="secondary" onClick={() => setState(null)}>Escolher outra prova</Button></Panel>;
  }

  if (state.finishedAt) {
    return <Resultado boardName={boardName} exam={exam} state={state} recorded={state.recordedAt ? 'done' : saveStatus} onRecord={async () => {
      if (!user || saveStatus === 'saving' || state.recordedAt) return;
      setSaveStatus('saving');
      const result = scoreSimulado(exam, state.answers);
      const date = state.finishedAt!;
      const sessionId = `${canonicalExamBoard(state.board)}_${Date.parse(state.startedAt)}`;
      try {
        await Promise.all(exam.filter((q) => q.status !== 'annulled' && state.answers[q.id]).map((q) => addUserAttempt(user.uid, {
          id: `attempt_simulado_${sessionId}_${encodeURIComponent(q.id)}`, questionId: q.id, topicId: q.topicId, correct: state.answers[q.id] === q.correctOptionId, date,
        })));
        const wrongIds = new Set(result.wrongIds);
        await Promise.all(exam.filter((q) => wrongIds.has(q.id)).map((q) => {
          return addUserErrorLog(user.uid, {
            id: `error_simulado_${sessionId}_${encodeURIComponent(q.id)}`, topicId: q.topicId, questionId: q.id, date, type: 'unknown', confidence: 'baixa',
            examBoard: canonicalExamBoard(state.board), examYear: state.year,
            notes: `${state.questionIds ? 'Bloco' : 'Simulado'} ${editionLabel(boardName, state.year, state.version)}, questão ${q.examSource?.questionNumber}: marcou ${state.answers[q.id].toUpperCase()}, gabarito ${q.correctOptionId.toUpperCase()}.`,
          }, { onlyIfMissing: true });
        }));
        if (readState(storage, sharedStorage, scopedBoard)?.startedAt === state.startedAt) setState({ ...state, recordedAt: new Date().toISOString() });
        else setStateRaw({ ...state, recordedAt: new Date().toISOString() });
        setSaveStatus('idle');
      } catch { setSaveStatus('error'); }
    }} onRestart={() => setState(null)} />;
  }

  const remaining = secondsRemaining(state, now);
  const question = exam[Math.min(index, exam.length - 1)];
  const answeredCount = exam.filter((q) => state.answers[q.id]).length;

  const finish = () => {
    const blanks = exam.length - answeredCount;
    if (blanks > 0 && !window.confirm(`Ainda há ${blanks} questões em branco. Entregar mesmo assim?`)) return;
    const finished = { ...state, finishedAt: new Date().toISOString() };
    setState(finished);
    // O domínio é atualizado na entrega, uma vez, como no treino avulso.
    updateMastery((previous) => {
      const next = [...previous];
      for (const q of exam) {
        const answer = state.answers[q.id];
        if (!answer || q.status === 'annulled') continue;
        const i = next.findIndex((m) => m.topicId === q.topicId);
        const current: TopicMastery = i >= 0 ? next[i] : { topicId: q.topicId, level: 50, uncertainty: 0.8, lastReviewed: new Date(0).toISOString(), errorSignals: 0 };
        const updated: TopicMastery = { ...current, ...applyReviewOutcome(current, qualityFromAnswerCorrectness(answer === q.correctOptionId)), origin: 'observed' };
        if (i >= 0) next[i] = updated; else next.push(updated);
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <Panel className="p-4 flex flex-wrap items-center gap-4 justify-between">
        <div className="flex items-center gap-2 font-semibold">
          <Clock className="w-4 h-4" aria-hidden />
          <span aria-live="off" style={{ color: remaining < 0 ? 'var(--status-error)' : remaining < Math.min(900, state.minutes * 12) ? 'var(--status-warning)' : undefined }}>{formatClock(remaining)}</span>
          {remaining < 0 && <span className="text-sm" style={{ color: 'var(--status-error)' }}>tempo esgotado</span>}
        </div>
        <span className="text-sm">{sessionLabel(boardName, state)} · {answeredCount}/{exam.length} respondidas</span>
        <Button size="sm" onClick={finish}><Flag className="w-4 h-4" aria-hidden /> {state.questionIds ? 'Entregar bloco' : 'Entregar prova'}</Button>
      </Panel>

      <nav aria-label="Questões da prova" className="flex flex-wrap gap-1">
        {exam.map((q, i) => (
          <button key={q.id} type="button" onClick={() => setIndex(i)} aria-current={i === index ? 'true' : undefined}
            aria-label={`Questão ${i + 1}${state.answers[q.id] ? ', respondida' : ''}`}
            className={`text-xs rounded border border-[var(--line)] ${state.questionIds ? 'w-11 h-11' : 'w-10 h-10 lg:w-8 lg:h-8'}`}
            // Fundo opaco do token: sem ele a decoração da tela aparecia por trás dos números.
            style={i === index ? { background: 'var(--action-primary)', color: 'var(--text-inverse)' } : { background: 'var(--surface-default)', ...(state.answers[q.id] ? { fontWeight: 700, borderColor: 'var(--action-primary)' } : {}) }}>
            {i + 1}
          </button>
        ))}
      </nav>

      <Panel className="p-5 space-y-4">
        <p className="text-xs uppercase tracking-wide">Questão {question.examSource?.questionNumber} · {question.subject}</p>
        <div className="ni-question min-w-0" style={{ maxWidth: 'none' }}><QuestionStatement question={question} /></div>
        <div className="ni-options" role="radiogroup" aria-label="Alternativas" style={{ gridTemplateColumns: '1fr' }}>
          {question.options.map((option) => {
            const selected = state.answers[question.id] === option.id;
            return (
              <button key={option.id} type="button" role="radio" aria-checked={selected}
                onClick={() => setState({ ...state, answers: { ...state.answers, [question.id]: option.id } })}
                className="text-xs text-left flex items-center gap-2"
                style={selected ? { borderColor: 'var(--action-primary)', boxShadow: 'inset 0 0 0 1px var(--action-primary)' } : undefined}>
                <b>{option.id.toUpperCase()}</b><span>{option.text}</span>
              </button>
            );
          })}
        </div>
        <div className="flex justify-between">
          <Button variant="secondary" size="sm" disabled={index === 0} onClick={() => setIndex(index - 1)}>Anterior</Button>
          <Button variant="secondary" size="sm" disabled={index >= exam.length - 1} onClick={() => setIndex(index + 1)}>Próxima</Button>
        </div>
      </Panel>
      <p className="text-xs">As respostas ficam salvas neste navegador; recarregar a página não perde a prova.</p>
    </div>
  );
}

function SimulatorSetup({ questions, board, boardName, defaultMinutes, initialFormat, editions, onStart }: ExamSimulatorProps & {
  editions: ExamPracticeEdition[];
  onStart: (edition: ExamPracticeEdition, minutes: number, questionIds?: string[]) => void;
}) {
  const [editionKey, setEditionKey] = useState('');
  const [format, setFormat] = useState<'prova' | 'bloco'>(initialFormat ?? 'prova');
  const [subject, setSubject] = useState('');
  const [requestedCount, setRequestedCount] = useState<number | null>(null);
  const [customMinutes, setCustomMinutes] = useState<string | null>(null);
  const canonical = canonicalExamBoard(board);
  const supportsBlocks = canonical === 'FAMERP' || canonical === 'UNIFESP' || canonical === 'UFJF';
  // Começa pela edição completa mais antiga para reservar as mais recentes.
  const chosen = editions.find((item) => editionIdentifier(item) === editionKey)
    ?? (initialFormat ? editions.at(0) : editions.filter((item) => item.isComplete).at(-1)) ?? editions.at(-1);
  const isBlock = Boolean(chosen && (!chosen.isComplete || (supportsBlocks && format === 'bloco')));
  const editionQuestions = useMemo(() => chosen ? buildExam(questions, board, chosen.year, chosen.version) : [], [questions, board, chosen]);
  const subjects = [...new Set(editionQuestions.map((question) => question.subject))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const scopeSubject = subjects.includes(subject) ? subject : '';
  const available = isBlock && scopeSubject ? editionQuestions.filter((question) => question.subject === scopeSubject) : editionQuestions;
  const countOptions = [5, 10, 15, 25].filter((count) => count < available.length);
  const count = isBlock ? Math.min(requestedCount ?? (canonical === 'FAMERP' ? 10 : available.length), available.length) : available.length;
  const suggestedMinutes = isBlock ? count * 3 : defaultMinutes;
  const minutes = customMinutes ?? String(suggestedMinutes);
  const minMinutes = isBlock ? 1 : 30;
  const validDuration = Number.isInteger(Number(minutes)) && Number(minutes) >= minMinutes && Number(minutes) <= 480;
  const isUnifespLanguages = canonical === 'UNIFESP' && chosen?.year === 2025 && chosen.count === 25 && editionQuestions.every((q, i) => q.examSource?.questionNumber === i + 1);
  const source = supportsBlocks ? editionQuestions.find((q) => q.examSource?.sourceUrl)?.examSource?.sourceUrl : undefined;
  const heading = isBlock ? 'Bloco cronometrado' : canonical === 'FAMERP' ? 'Simulado de Conhecimentos Gerais' : 'Prova completa, como no dia';

  return (
    <Panel className="p-5 space-y-4">
      <h2 className="text-lg font-semibold">{heading}</h2>
      {isUnifespLanguages
        ? <p className="text-sm">Pratique com as 25 questões oficiais de Português e Inglês do primeiro dia. A redação e as discursivas têm treinos próprios.</p>
        : <p className="text-sm">{isBlock ? 'Escolha quantas questões oficiais quer fazer e pratique no seu ritmo. O gabarito abre após a entrega.' : 'O caderno oficial inteiro, na ordem, sem correção até entregar. Deixe as provas mais recentes para as duas últimas semanas.'}</p>}
      {source && <a className="ni-link text-sm" href={source} target="_blank" rel="noreferrer">Abrir caderno oficial</a>}
      {!chosen ? <p>Não há cadernos oficiais suficientes para treinar esta banca.</p> : (
        <form className="flex flex-wrap gap-4 items-end" onSubmit={(event) => {
          event.preventDefault();
          if (!validDuration || count === 0) return;
          onStart(chosen, Number(minutes), isBlock ? available.slice(0, count).map((q) => q.id) : undefined);
        }}>
          <label className="flex flex-col gap-1 text-sm max-w-full">Ano da prova
            <select className="ni-input min-h-11 max-w-full" value={editionIdentifier(chosen)} onChange={(event) => {
              setEditionKey(event.target.value);
              setSubject('');
              setRequestedCount(null);
              setCustomMinutes(null);
            }}>
              {editions.map((item) => <option key={editionIdentifier(item)} value={editionIdentifier(item)}>{editionLabel(boardName, item.year, item.version)} · {item.count} questões</option>)}
            </select>
          </label>
          {supportsBlocks && chosen.isComplete && (
            <label className="flex flex-col gap-1 text-sm max-w-full">Formato
              <select className="ni-input min-h-11" value={format} onChange={(event) => {
                setFormat(event.target.value === 'bloco' ? 'bloco' : 'prova');
                setCustomMinutes(null);
              }}>
                <option value="prova">Prova completa</option>
                <option value="bloco">Bloco cronometrado</option>
              </select>
            </label>
          )}
          {isBlock && <>
            <label className="flex flex-col gap-1 text-sm max-w-full">Matéria do bloco
              <select className="ni-input min-h-11 max-w-full" value={scopeSubject} onChange={(event) => {
                setSubject(event.target.value);
                setRequestedCount(null);
                setCustomMinutes(null);
              }}>
                <option value="">Todas as matérias</option>
                {subjects.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm">Questões no bloco
              <select className="ni-input min-h-11" value={count} onChange={(event) => {
                setRequestedCount(Number(event.target.value));
                setCustomMinutes(null);
              }}>
                {countOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                <option value={available.length}>Todas ({available.length})</option>
              </select>
            </label>
          </>}
          <label className="flex flex-col gap-1 text-sm">Tempo (minutos)
            <input className="ni-input min-h-11 w-28" type="number" min={minMinutes} max={480} step={1} required value={minutes} onChange={(event) => setCustomMinutes(event.target.value)} />
          </label>
          <Button type="submit" disabled={!validDuration || count === 0}>{isBlock ? 'Começar bloco' : 'Começar simulado'}</Button>
        </form>
      )}
      {validDuration && count > 0 && <p className="text-xs text-[var(--text-secondary)]">{isBlock ? 'Você pode ajustar o cronômetro.' : 'Use o tempo de prova do edital.'} Com esse tempo, você tem {(Number(minutes) / count).toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} min por questão.</p>}
    </Panel>
  );
}

function Resultado({ boardName, exam, state, recorded, onRecord, onRestart }: {
  boardName: string; exam: Question[]; state: SimuladoState; recorded: 'idle' | 'saving' | 'done' | 'error'; onRecord: () => void; onRestart: () => void;
}) {
  const { user } = useAuth();
  const result = useMemo(() => scoreSimulado(exam, state.answers), [exam, state.answers]);
  const usedSeconds = Math.round((Date.parse(state.finishedAt!) - Date.parse(state.startedAt)) / 1000);
  const wrong = exam.filter((q) => result.wrongIds.includes(q.id) || result.blankIds.includes(q.id));
  const board = medicineBoard(state.board);

  return (
    <div className="space-y-4">
      <Panel className="p-5 space-y-3">
        <h2 className="text-lg font-semibold">{sessionLabel(boardName, state)}: {result.correct} de {result.total}</h2>
        <p className="text-sm">{result.wrongIds.length} erradas, {result.blankIds.length} em branco{result.annulled ? `, ${result.annulled} anulada(s) fora da conta` : ''}. Tempo usado: {formatClock(usedSeconds)} de {formatClock(state.minutes * 60)}.</p>
        <table className="w-full text-sm">
          <caption className="text-left text-xs mb-1">Da matéria mais fraca para a mais forte</caption>
          <thead><tr><th scope="col" className="text-left">Matéria</th><th scope="col" className="text-right">Acertos</th><th scope="col" className="text-right">Erros</th><th scope="col" className="text-right">Brancos</th></tr></thead>
          <tbody>{result.bySubject.map((s) => (
            <tr key={s.subject}><th scope="row" className="text-left font-normal">{s.subject}</th><td className="text-right">{s.correct}/{s.total}</td><td className="text-right">{s.answered - s.correct}</td><td className="text-right">{s.total - s.answered}</td></tr>
          ))}</tbody>
        </table>
        <div className="flex flex-wrap gap-2">
          {user
            ? <Button size="sm" disabled={recorded === 'saving' || recorded === 'done'} onClick={onRecord}>{recorded === 'done' ? 'Registrado no Caderno de Erros' : 'Registrar erros e tentativas'}</Button>
            : <p className="text-xs">Entre na sua conta para levar os erros ao Caderno de Erros.</p>}
          <Button size="sm" variant="secondary" disabled={recorded === 'saving'} onClick={onRestart}>{state.questionIds ? 'Novo bloco' : 'Novo simulado'}</Button>
        </div>
        {recorded === 'error' && <p role="alert" className="text-sm" style={{ color: 'var(--status-error)' }}>Não foi possível registrar agora. O resultado continua aqui; tente de novo.</p>}
        {recorded === 'done' && (result.wrongIds.length > 0
          ? <p className="text-sm">Identifique o motivo de cada erro no <Link className="ni-link" to={board ? medicineErrorsPath(board) : '/erros'}>Caderno de Erros</Link>{board && <> e refaça as questões em <Link className="ni-link" to={medicineReviewPath(board)}>Revisões</Link></>}.</p>
          : <p className="text-sm">Tentativas registradas. {result.blankIds.length > 0 && 'Refaça abaixo as questões que ficaram em branco.'}</p>)}
      </Panel>

      <h3 className="font-semibold">Erros e brancos ({wrong.length})</h3>
      {wrong.map((q) => {
        const mine = state.answers[q.id];
        return (
          <details key={q.id} className="ni-panel p-4">
            <summary className="cursor-pointer text-sm flex items-center gap-2">
              <XCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--status-error)' }} aria-hidden />
              Questão {q.examSource?.questionNumber} · {q.subject} · {q.chapter ?? ''} — {mine ? `marcou ${mine.toUpperCase()}` : 'em branco'}, gabarito {q.correctOptionId.toUpperCase()}
            </summary>
            <div className="mt-3 space-y-3">
              <div className="ni-question min-w-0" style={{ maxWidth: 'none' }}><QuestionStatement question={q} /></div>
              <ul className="text-xs space-y-1">{q.options.map((o) => (
                <li key={o.id} style={o.id === q.correctOptionId ? { color: 'var(--status-success)', fontWeight: 600 } : o.id === mine ? { color: 'var(--status-error)' } : undefined}>
                  {o.id === q.correctOptionId && <CheckCircle2 className="inline w-3 h-3 mr-1" aria-label="gabarito" />}{o.id.toUpperCase()}) {o.text}
                </li>
              ))}</ul>
              <p className="text-sm whitespace-pre-line">{q.explanation}</p>
              {board && <Link className="ni-link inline-flex min-h-11 items-center text-sm" to={`/questoes?${new URLSearchParams({ questao: q.id })}`}>Refazer questão {q.examSource?.questionNumber}</Link>}
            </div>
          </details>
        );
      })}
    </div>
  );
}

