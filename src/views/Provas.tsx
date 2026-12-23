import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, ChevronRight } from 'lucide-react';
import { useQuestions } from '../hooks/useQuestions';
import { Panel } from '../components/ui/Panel';
import { boardOffersCourse, examBoards } from '../data/examBoards';
import { useUserProfile } from '../hooks/useUserProfile';
import { courseFromText, courseInfo } from '../lib/courses';
import { examsForBoard, daysUntil, finishedCycleDate, lastPastExam } from '../data/examCalendar';
import { formatLocalDate } from '../features/availability/time';
import { discursiveQuestions } from '../data/discursiveQuestions';
import { playbookFor } from '../data/examPlaybooks';
import { examEditions } from '../lib/boardPrep';

// Texto corrido em corpo normal: .ni-link é a etiqueta miúda de rodapé e
// deixava as ações principais da página em 10px.
export const LINK = 'text-sm underline underline-offset-2 hover:text-[var(--action-primary)]';

export const CHIP = 'rounded-full border border-[var(--line)] px-2 py-0.5';

export function daysLabel(days: number): string {
  if (days === 0) return 'é hoje';
  if (days === 1) return 'é amanhã';
  return `faltam ${days} dias`;
}

export const formatExamDate = formatLocalDate;

export default function Provas() {
  const { questions } = useQuestions(true);
  const { profile } = useUserProfile();
  const course = courseFromText(profile.targetCourse);
  const finishedOn = finishedCycleDate();

  const cards = useMemo(() => examBoards.map((board) => {
    const upcoming = board.calendarBoard ? examsForBoard(board.calendarBoard) : [];
    const editions = board.questionBoard ? examEditions(questions, board.questionBoard) : [];
    const discursive = board.discursiveBoard ? discursiveQuestions.filter((q) => q.board === board.discursiveBoard).length : 0;
    const past = board.calendarBoard ? lastPastExam(board.calendarBoard) : undefined;
    return { board, next: upcoming[0], past, editions, discursive, playbook: Boolean(playbookFor(board.name)) };
  })
    // Banca com estratégia completa primeiro; depois, a prova mais próxima.
    // Banca sem prova futura vai para o fim: ela continua útil para treino,
    // mas não deve disputar atenção com o que está para acontecer.
    .sort((a, b) => Number(b.playbook) - Number(a.playbook)
      || (a.next ? 0 : 1) - (b.next ? 0 : 1)
      || (a.next && b.next ? a.next.date.localeCompare(b.next.date) : 0)), [questions]);

  // Banca que não oferece o curso do perfil não some: fica recolhida, porque
  // o banco de questões dela continua servindo de treino.
  const mine = cards.filter(({ board }) => boardOffersCourse(board, course));
  const others = cards.filter(({ board }) => !boardOffersCourse(board, course));
  const renderGrid = (list: typeof cards) => (
    <div className="grid gap-4 md:grid-cols-2">
        {list.map(({ board, next, past, editions, discursive, playbook }) => {
          const days = next ? daysUntil(next.date) : null;
          return (
            <Link key={board.slug} to={`/provas/${board.slug}`} className="block" aria-label={`Abrir ${board.name}`}>
              <Panel interactive className="p-5 h-full space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold">{board.name}</h2>
                  <ChevronRight className="w-5 h-5 shrink-0" aria-hidden />
                </div>
                {next ? (
                  <p className="text-sm flex items-center gap-2">
                    <CalendarClock className="w-4 h-4 shrink-0" aria-hidden />
                    <span>{formatExamDate(next.date)} · {daysLabel(days!)}{next.confidence === 'baixa' ? ' · data a confirmar' : ''}</span>
                  </p>
                ) : past ? (
                  // Data de confiança baixa não teve o edital conferido: dizer
                  // "última prova" afirmaria uma aplicação que não foi verificada.
                  <p className="text-sm">{past.confidence === 'baixa' ? 'Última data prevista' : 'Última prova'}: {formatExamDate(past.date)}</p>
                ) : <p className="text-sm">Datas desta banca ainda não estão no Crivo.</p>}
                <ul className="flex flex-wrap gap-2 text-xs">
                  {playbook && <li className={CHIP} style={{ borderColor: 'var(--action-primary)' }}>Estratégia completa</li>}
                  {editions.length > 0 && <li className={CHIP}>{editions.length} {editions.length === 1 ? 'prova' : 'provas'} para simulado</li>}
                  {discursive > 0 && <li className={CHIP}>{discursive} discursivas</li>}
                </ul>
              </Panel>
            </Link>
          );
        })}
      </div>
  );

  return (
    <div className="ni-main space-y-5">
      <div className="ni-title">
        <h1 className="text-2xl font-semibold">Provas e bancas</h1>
        <p className="text-sm">Cada banca cobra de um jeito. Aqui ficam o formato da prova, a estratégia para o dia, como cada matéria é cobrada, o que mais se repete e as provas reais para simulado. Mostrando as bancas de {courseInfo(course).label}; o curso muda no Perfil.</p>
      </div>
      {/* Um aviso só: repetido nos onze cartões, o fim do ciclo parecia defeito. */}
      {finishedOn && (
        <Panel className="p-5 flex gap-3">
          <CalendarClock className="w-5 h-5 shrink-0" aria-hidden />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">As provas deste ciclo já passaram</h2>
            <p className="text-sm">A última data do calendário foi {formatExamDate(finishedOn)}. As próximas entram aqui quando os editais saírem. Até lá, as provas anteriores, a estratégia e a teoria seguem abertas para treino.</p>
          </div>
        </Panel>
      )}
      {renderGrid(mine)}
      {others.length > 0 && (
        <details className="space-y-3">
          <summary className="cursor-pointer text-sm font-semibold">Bancas sem {courseInfo(course).label} ({others.length})</summary>
          <p className="text-sm">Estas instituições não oferecem {courseInfo(course).label} por estas provas. As questões delas continuam disponíveis para treino.</p>
          {renderGrid(others)}
        </details>
      )}
    </div>
  );
}
