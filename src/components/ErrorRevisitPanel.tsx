import { isoToLocalDate } from '../features/availability/time';
import { Link } from 'react-router-dom';
import { useErrorReviewHistory } from '../hooks/useErrorReviewHistory';
import { buildErrorRevisitPlan } from '../lib/reviewInsights';
import { mockTopics } from '../data/mockData';
import { resolveErrorExamSource } from '../lib/errorExamSource';
import { medicineBoard, medicineErrorsPath, type MedicineBoard } from '../lib/medicinePreparation';
import type { Question } from '../types';

export default function ErrorRevisitPanel({ localDate, availableMinutes = 30, examBoard, requestedError, questions = [] }: { localDate: string; availableMinutes?: number; examBoard?: MedicineBoard; requestedError?: string; questions?: Question[] }) {
  const { errors, loading, saving, warning, complete, isPersonal } = useErrorReviewHistory();
  const questionsById = new Map(examBoard ? questions.map((question) => [question.id, question]) : []);
  const entries = examBoard
    ? errors.filter((error) => medicineBoard(resolveErrorExamSource(error, questionsById.get(error.questionId))?.board) === examBoard)
    : errors;
  const errorsById = new Map(entries.map((error) => [error.id, error]));
  const revisits = buildErrorRevisitPlan(entries, localDate).sort((a, b) => Number(b.errorId === requestedError) - Number(a.errorId === requestedError));
  const attemptsToday = new Set(errors.flatMap((error) => Object.values(error.revisitResults ?? {}).filter((result) => result && Number.isFinite(Date.parse(result.completedAt)) && isoToLocalDate(result.completedAt) === localDate).map((result) => `${error.id}:${result!.completedAt}`)));
  const remainingMinutes = Math.max(0, availableMinutes - attemptsToday.size * 15);
  const count = Math.max(0, Math.floor(remainingMinutes / 15));
  const requestedRevisit = revisits.find((revisit) => revisit.errorId === requestedError);
  const visible = count === 0 && requestedRevisit ? [requestedRevisit] : revisits.slice(0, count);
  return <section className="ni-panel p-4 space-y-3" aria-labelledby="revisitas-erros">
    <h2 id="revisitas-erros" className="font-display text-lg">{examBoard ? `Revisitas da ${examBoard}` : 'Erros de 1, 3 e 7 dias: recuperar, variar, transferir'}</h2>
    <p className="text-xs text-[var(--dim)]">Sequência inicial do cronograma, ajustável pelo desempenho. Cada tentativa dura cerca de 15 minutos. Um atraso gera uma revisita consolidada, sem cobrar todas de uma vez. Aqui você registra a tentativa; o domínio só muda pelas atividades avaliadas. Com ajuda ou sem conseguir, a revisita reaparece no dia seguinte: use uma atividade de recuperação antes da nova tentativa.</p>
    <p className="text-xs text-[var(--dim)]">{remainingMinutes} minutos restantes no orçamento de hoje · {attemptsToday.size} tentativa(s) registrada(s).</p>
    {loading && <p role="status">Carregando seu caderno de erros...</p>}
    {!isPersonal && <p className="text-sm text-[var(--dim)]">Conecte sua conta para usar erros reais e salvar revisitas.</p>}
    {warning && <p role="alert" className="text-sm">{warning}</p>}
    {isPersonal && !loading && !warning && revisits.length === 0 && <p className="text-sm">Nenhuma revisita pendente nos registros carregados.</p>}
    {examBoard && <Link className="inline-flex min-h-11 items-center text-sm underline" to={medicineErrorsPath(examBoard, requestedError)}>Abrir o Caderno de Erros da {examBoard}</Link>}
    {visible.map((revisit) => {
      const error = errorsById.get(revisit.errorId)!;
      return <article key={revisit.key} className="border-t border-[var(--line)] pt-3 space-y-2">
      <h3 className="font-semibold text-sm">{mockTopics.find((t) => t.id === revisit.topicId)?.name ?? 'Tópico do caderno de erros'} · D+{revisit.day} · {revisit.minutes} min</h3>
      <p className="text-xs text-[var(--dim)]">{revisit.overdue ? 'Revisita atrasada desde ' : 'Agendada para '}{revisit.dueDate.split('-').reverse().join('/')}. {revisit.action}</p>
      <p className="text-xs"><b>Questão:</b> {error.questionId || 'Registro manual'} · erro de {isoToLocalDate(error.date).split('-').reverse().join('/')}</p>
      <p className="text-xs text-[var(--dim)]">{error.breakPoint || error.notes || 'Sem relato: reconstrua o caminho antes de atribuir uma causa.'}</p>
      <Link to={examBoard ? medicineErrorsPath(examBoard, revisit.errorId) : `/erros?registro=${encodeURIComponent(revisit.errorId)}`} className="inline-flex min-h-11 items-center text-xs underline">Abrir este registro no caderno de erros</Link>
      {count > 0
        ? <div className="flex flex-wrap gap-2">{([['independente','Consegui sem ajuda'],['com_ajuda','Precisei de ajuda'],['nao_consegui','Não consegui']] as const).map(([rating, label]) => <button key={rating} disabled={saving !== null} onClick={() => void complete(revisit, rating)} className="min-h-11 text-xs rounded-lg border border-[var(--line)] px-3 py-2 disabled:opacity-50">{saving === revisit.key ? 'Salvando...' : label}</button>)}</div>
        : <p className="text-xs text-[var(--dim)]">Reserve 15 minutos na Agenda para registrar esta revisita.</p>}
    </article>;
    })}
    {revisits.length > count && <p className="text-xs text-[var(--dim)]">{revisits.length - count} revisita(s) ficam pendentes: não cabem no orçamento restante de {remainingMinutes} minutos. Distribua nos próximos dias pela agenda.</p>}
  </section>;
}
