import { useId } from 'react';
import { Link } from 'react-router-dom';
import { Panel } from './ui/Panel';
import { mockTopics } from '../data/mockData';
import { useErrorReviewHistory } from '../hooks/useErrorReviewHistory';
import { buildErrorRevisitPlan } from '../lib/reviewInsights';
import { resolveErrorExamSource } from '../lib/errorExamSource';
import { medicineBoard, medicineErrorsPath, medicinePreparation, medicineReviewPath, medicineTargets, type MedicineBoard } from '../lib/medicinePreparation';
import type { StudentGoals } from '../types';

const ACTION_LINK = 'inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4';

export function MedicineBoardPractice({ board, localDate }: { board: MedicineBoard; localDate: string }) {
  const titleId = useId();
  const { tasks } = medicinePreparation(board, localDate);
  return (
    <Panel className="p-5 space-y-2" aria-labelledby={titleId}>
      <h2 id={titleId} className="text-lg font-semibold">Como praticar para a {board}</h2>
      <ul className="divide-y divide-[var(--line)]">
        {tasks.map((task) => (
          <li key={task.to} className="pb-3">
            <Link className={ACTION_LINK} to={task.to}>{task.title}</Link>
            <p className="text-sm text-[var(--dim)]">{task.reason}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-5">
        <Link className={ACTION_LINK} to={medicineErrorsPath(board)}>Abrir o Caderno de Erros</Link>
        <Link className={ACTION_LINK} to={medicineReviewPath(board)}>Ver revisitas da {board}</Link>
      </div>
    </Panel>
  );
}

export function MedicineDailyPreparation({ goals, localDate }: { goals: StudentGoals | undefined; localDate: string }) {
  const targets = medicineTargets(goals);
  if (targets.length === 0) return null;
  return <MedicineDailyTasks targets={targets} localDate={localDate} />;
}

function MedicineDailyTasks({ targets, localDate }: { targets: ReturnType<typeof medicineTargets>; localDate: string }) {
  const titleId = useId();
  const { errors, loading, warning } = useErrorReviewHistory();
  return (
    <Panel className="my-4 p-5 space-y-3" aria-labelledby={titleId}>
      <h2 id={titleId} className="font-display text-lg">Próximo treino por banca</h2>
      {warning && <p className="text-sm text-[var(--dim)]" role="status">Seu Caderno de Erros está indisponível. Os treinos da banca continuam acessíveis.</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {targets.map(({ board, phaseFocus }) => {
          const { hub, next } = medicinePreparation(board, localDate, phaseFocus);
          const boardErrors = errors.filter((error) => medicineBoard(resolveErrorExamSource(error)?.board) === board);
          const revisit = buildErrorRevisitPlan(boardErrors, localDate)[0];
          const topic = revisit && mockTopics.find(({ id }) => id === revisit.topicId)?.name;
          return (
            <div key={board} className="min-w-0 space-y-1 border-t border-[var(--line)] pt-3">
              <h3 className="text-sm font-semibold">{board}</h3>
              {loading ? <p className="text-sm text-[var(--dim)]" role="status">Consultando suas revisitas…</p> : revisit ? (
                <>
                  <Link className={ACTION_LINK} to={medicineReviewPath(board, revisit.errorId)}>Revisitar {topic ?? 'uma questão do Caderno'} · {revisit.minutes} min</Link>
                  <p className="text-sm text-[var(--dim)]">{revisit.action}</p>
                </>
              ) : (
                <>
                  <Link className={ACTION_LINK} to={next.to}>{next.title} · {next.minutes} min</Link>
                  <p className="text-sm text-[var(--dim)]">{next.reason}</p>
                </>
              )}
              <Link className={ACTION_LINK} to={hub}>Ver preparação da {board}</Link>
            </div>
          );
        })}
      </div>
      {targets.length > 1 && <p className="text-sm text-[var(--dim)]">Se as duas bancas pedirem o mesmo conteúdo de Natureza, revise o conceito uma vez. Pratique a escolha da alternativa na Famerp e a explicação por item nas discursivas da Unifesp.</p>}
    </Panel>
  );
}
