import type { StudyPlan, StudyPlanBlock } from '../../lib/studyPlan';
import type { ScheduleEntry, ScheduleException, Weekday, WeeklySchedule } from './types';

// A semana recorrente da Agenda vira o "dia" que a aba Revisões mostra quando
// não há cronograma importado. Não é um segundo editor nem um segundo
// documento: a rotina continua sendo a da Agenda (users/{uid}/data/weeklySchedule),
// e aqui só se traduz o dia de hoje para a forma que StudyPlanToday já sabe
// desenhar, com o bloco "agora / próximo" e os horários.

const WEEKDAYS: Weekday[] = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const WEEKDAY_LABEL: Record<Weekday, string> = {
  sunday: 'Domingo', monday: 'Segunda-feira', tuesday: 'Terça-feira', wednesday: 'Quarta-feira',
  thursday: 'Quinta-feira', friday: 'Sexta-feira', saturday: 'Sábado',
};
const KIND_ACTIVITY: Record<ScheduleEntry['kind'], string> = {
  class: 'Aula', transport: 'Deslocamento', meal: 'Refeição', rest: 'Descanso',
  study_window: 'Janela de estudo', unavailable: 'Compromisso',
};
const EXCEPTION_NOTE: Record<ScheduleException['reason'], string> = {
  holiday: 'feriado', absence: 'ausência', simulation_exam: 'simulado', appointment: 'compromisso',
  exceptional_schedule: 'horário excepcional', day_without_classes: 'dia sem aulas', early_departure: 'saída antecipada',
};

export function weekdayOf(localDate: string): Weekday {
  return WEEKDAYS[new Date(`${localDate}T12:00:00Z`).getUTCDay()];
}

const minutes = (start: string, end: string) =>
  (Number(end.slice(0, 2)) * 60 + Number(end.slice(3))) - (Number(start.slice(0, 2)) * 60 + Number(start.slice(3)));

function toBlock(entry: ScheduleEntry): StudyPlanBlock {
  if (entry.kind !== 'study_window') return { start: entry.start, end: entry.end, label: entry.label, activity: KIND_ACTIVITY[entry.kind] };
  const length = `${minutes(entry.start, entry.end)} min`;
  // Janela de revisão abre o caderno de erros, que é o que a Agenda reserva
  // para ela; a janela de estudo comum não aponta para lugar nenhum, porque
  // a rotina não diz o que estudar ali.
  return entry.purpose === 'review'
    ? { start: entry.start, end: entry.end, label: entry.label, activity: `Revisão de erros e recuperação · ${length}`, resource: 'erros' }
    : { start: entry.start, end: entry.end, label: entry.label, activity: `${KIND_ACTIVITY.study_window} · ${length}` };
}

export function routineStudyPlan(schedule: WeeklySchedule, localDate: string, exception?: ScheduleException): StudyPlan {
  const weekday = weekdayOf(localDate);
  const entries = [...(schedule.days[weekday] ?? [])].sort((a, b) => a.start.localeCompare(b.start));
  const unavailable = exception?.localDate === localDate && exception.operation === 'day_unavailable';
  const blocks = unavailable ? [] : entries.map(toBlock);
  const notes: string[] = [];
  if (exception?.localDate === localDate) {
    notes.push(unavailable
      ? `Dia marcado como indisponível na Agenda (${EXCEPTION_NOTE[exception.reason]}).`
      : `Há uma exceção para hoje na Agenda (${EXCEPTION_NOTE[exception.reason]}); os horários abaixo são os da semana recorrente.`);
  }
  if (entries.some((entry) => entry.isEstimate)) notes.push('Alguns horários estão marcados como estimativa: confirme na Agenda.');
  const hasStudy = !unavailable && entries.some((entry) => entry.kind === 'study_window');
  return {
    version: 1,
    title: 'Minha rotina',
    exams: [], deadlines: [], phases: [], rules: [], eveChecklist: [],
    days: { [localDate]: { title: `${WEEKDAY_LABEL[weekday]} · minha rotina`, kind: hasStudy ? 'study' : 'rest', blocks, ...(notes.length ? { notes } : {}) } },
  };
}
