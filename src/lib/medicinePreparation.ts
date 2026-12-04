import { vestibularCalendar2026 } from '../data/examCalendar';
import type { BoardWeight, StudentGoals } from '../types';
import { courseFromText } from './courses';

export type MedicineBoard = 'Famerp' | 'Unifesp';

interface PreparationTask {
  title: string;
  reason: string;
  to: string;
  minutes: number;
}

export function medicineBoard(value: string | null | undefined): MedicineBoard | undefined {
  return (['Famerp', 'Unifesp'] as const).find((board) => board.toLowerCase() === value?.trim().toLowerCase());
}

export function medicineTargets(goals: StudentGoals | undefined) {
  if (!goals || courseFromText(goals.primaryGoal) !== 'medicina') return [];
  return (goals.boardWeights ?? [])
    .flatMap((goal) => {
      const board = medicineBoard(goal.board);
      return board && goal.weight > 0 ? [{ ...goal, board }] : [];
    })
    .sort((a, b) => b.weight - a.weight);
}

export function medicineReviewPath(board: MedicineBoard, errorId?: string) {
  const query = new URLSearchParams({ banca: board });
  if (errorId) query.set('registro', errorId);
  return `/revisoes?${new URLSearchParams({ recurso: 'fila', destino: `/fila?${query}` })}`;
}

export function medicineErrorsPath(board: MedicineBoard, errorId?: string) {
  const query = new URLSearchParams({ banca: board });
  if (errorId) query.set('registro', errorId);
  return `/erros?${query}`;
}

export function medicinePreparation(board: MedicineBoard, localDate: string, focus: BoardWeight['phaseFocus'] = 'ambas') {
  const hub = `/provas/${board.toLowerCase()}`;
  const objective: PreparationTask = {
    title: board === 'Famerp' ? 'Conhecimentos Gerais' : 'Português e Inglês',
    reason: board === 'Famerp'
      ? 'Resolva um bloco real com cronômetro. Na correção, explique qual pista confirma a alternativa certa.'
      : 'Treine interpretação nas questões de Português e Inglês do caderno de 2025. Use trechos do texto para justificar suas escolhas.',
    to: `${hub}/simulado?formato=bloco`, minutes: board === 'Famerp' ? 30 : 75,
  };
  const discursive: PreparationTask = {
    title: board === 'Famerp' ? 'Conhecimentos Específicos' : 'Ciências e Matemática',
    reason: board === 'Famerp'
      ? 'Escolha uma questão de Natureza. Escreva o mecanismo ou as etapas do cálculo para conferir o que sua justificativa demonstra.'
      : 'Responda cada item pelo seu comando. Confira o que justifica cada conclusão e reescreva o trecho incompleto.',
    to: `/treino-2a-fase?banca=${board}`, minutes: 20,
  };
  const essay: PreparationTask = {
    title: `Redação da ${board}`,
    reason: 'Escreva a partir da proposta da banca. Use a correção para escolher e reescrever um trecho que precisa de melhor sustentação.',
    to: `/redacao?banca=${board}`, minutes: 45,
  };
  const enem: PreparationTask = {
    title: 'ENEM · Sistema Misto',
    reason: 'Pratique com questões oficiais do ENEM para a frente do Sistema Misto da Unifesp. Consulte o edital da edição para conferir as regras aplicáveis.',
    to: '/questoes?board=ENEM&timer=1', minutes: 30,
  };
  const generalExam = vestibularCalendar2026.find((exam) => exam.id === 'famerp-d1' && exam.confidence === 'alta');
  const specificExam = vestibularCalendar2026.find((exam) => exam.id === 'famerp-d2' && exam.confidence === 'alta');
  const betweenFamerpDays = generalExam && specificExam && localDate > generalExam.date && localDate <= specificExam.date;
  const identifiedEnem = vestibularCalendar2026.find((exam) => exam.id === 'enem-d2' && exam.confidence === 'alta');
  const beforeEnem = identifiedEnem && localDate <= identifiedEnem.date;
  const next = focus === '2a-fase' || (board === 'Famerp' && betweenFamerpDays)
    ? discursive
    : board === 'Unifesp' && (focus === '1a-fase' || beforeEnem) ? enem : objective;
  return { hub, next, tasks: board === 'Unifesp' ? [enem, objective, discursive, essay] : [objective, discursive, essay] };
}
