import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createInitialWeeklySchedule } from './weeklyScheduleSeed';
import { SAO_PAULO_TIME_ZONE, type DailyStudyAvailability, type WeeklySchedule } from './types';

const availabilityState = vi.hoisted(() => ({
  schedule: undefined as WeeklySchedule | undefined,
  saveSchedule: vi.fn(),
  saveException: vi.fn(),
  requestedDates: [] as string[],
}));

vi.mock('./useDailyStudyAvailability', () => ({
  useDailyStudyAvailability: (localDate: string) => {
    availabilityState.requestedDates.push(localDate);
    return ({
    availability: {
      localDate: '2026-08-24',
      timeZone: SAO_PAULO_TIME_ZONE,
      intervals: [
        { start: '2026-08-24T14:40:00-03:00', end: '2026-08-24T15:30:00-03:00', durationMinutes: 50 },
        { start: '2026-08-24T15:40:00-03:00', end: '2026-08-24T16:30:00-03:00', durationMinutes: 50 },
        { start: '2026-08-24T16:40:00-03:00', end: '2026-08-24T17:30:00-03:00', durationMinutes: 50 },
        { start: '2026-08-24T18:00:00-03:00', end: '2026-08-24T18:50:00-03:00', durationMinutes: 50 },
        { start: '2026-08-24T19:00:00-03:00', end: '2026-08-24T19:50:00-03:00', durationMinutes: 50 },
      ],
      totalMinutes: 250,
      status: 'ready',
      warnings: [{ code: 'calendar-disconnected', message: 'Google Calendar não está conectado.' }],
    } satisfies DailyStudyAvailability,
    schedule: availabilityState.schedule,
    exception: undefined,
    loading: false,
    syncError: null,
    saveSchedule: availabilityState.saveSchedule,
    saveException: availabilityState.saveException,
    deleteException: vi.fn().mockResolvedValue(true),
    });
  },
}));

vi.mock('../../components/AdaptiveStudyDay', () => ({ default: () => <div>Plano adaptativo</div> }));

vi.mock('../../context/AuthContext', () => ({
  AuthProvider: ({ children }: { children: ReactNode }) => children,
  useAuth: () => ({ user: null, loading: false, isConnected: false }),
}));

import AgendaView from './AgendaView';
import Layout from '../../components/Layout';
import App from '../../App';

describe('AgendaView', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-08-24T15:00:00.000Z'));
    availabilityState.schedule = createInitialWeeklySchedule('2026-08-24T15:00:00.000Z');
    availabilityState.saveSchedule.mockReset().mockResolvedValue(true);
    availabilityState.saveException.mockReset().mockResolvedValue(true);
    availabilityState.requestedDates = [];
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('shows Monday study blocks and marks estimated recurring entries as editable', () => {
    render(<AgendaView />);

    expect(screen.queryByText(/Ingl\u00eas/i)).not.toBeInTheDocument();
    expect(screen.getByText('14:40\u201315:30')).toBeInTheDocument();
    expect(screen.getByText('250 min')).toBeInTheDocument();
    expect(screen.getAllByText(/Estimativa edit\u00e1vel/i).length).toBeGreaterThan(0);
  });

  it('confirms an estimated weekly study window when it is saved', () => {
    render(<AgendaView />);

    fireEvent.change(screen.getByLabelText('In\u00edcio de quinta-feira'), { target: { value: '17:40' } });
    fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));

    const savedSchedule = availabilityState.saveSchedule.mock.calls[0][0];
    const confirmedThursdayStudy = savedSchedule.days.thursday.find((entry) => entry.id === 'thu-study');
    expect(confirmedThursdayStudy).toMatchObject({ id: 'thu-study', start: '17:40' });
    expect(confirmedThursdayStudy).not.toHaveProperty('isEstimate');
  });

  it('keeps an estimated edit open and explains invalid weekly time ordering', async () => {
    render(<AgendaView />);

    fireEvent.change(screen.getByLabelText('Fim de quinta-feira'), { target: { value: '17:30' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));
    });

    expect(availabilityState.saveSchedule).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/fim precisa ser posterior ao in\u00edcio/i);
    const thursdayCard = screen.getByRole('heading', { name: 'Quinta-feira' }).closest('article')!;
    expect(within(thursdayCard).getByText(/Estimativa edit\u00e1vel/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Fim de quinta-feira')).toHaveValue('17:30');
  });

  it('rejects a recurring course-day window after 20:30 before persistence', async () => {
    render(<AgendaView />);
    fireEvent.change(screen.getByLabelText('Fim de segunda-feira'), { target: { value: '21:00' } });
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' })));
    expect(availabilityState.saveSchedule).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/períodos protegidos|20:30/i);
  });

  it('keeps an estimated edit open when the weekly save reports failure', async () => {
    availabilityState.saveSchedule.mockResolvedValue(false);
    render(<AgendaView />);

    fireEvent.change(screen.getByLabelText('In\u00edcio de quinta-feira'), { target: { value: '17:40' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));
    });

    expect(screen.getByRole('alert')).toHaveTextContent(/n\u00e3o foi poss\u00edvel salvar a semana/i);
    const thursdayCard = screen.getByRole('heading', { name: 'Quinta-feira' }).closest('article')!;
    expect(within(thursdayCard).getByText(/Estimativa edit\u00e1vel/i)).toBeInTheDocument();
    expect(screen.getByLabelText('In\u00edcio de quinta-feira')).toHaveValue('17:40');
  });

  it('removes the prior save error after a successful retry confirms the weekly edit', async () => {
    availabilityState.saveSchedule.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    render(<AgendaView />);

    fireEvent.change(screen.getByLabelText('In\u00edcio de quinta-feira'), { target: { value: '17:40' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));
    });
    expect(screen.getByRole('alert')).toHaveTextContent(/n\u00e3o foi poss\u00edvel salvar a semana/i);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));
    });

    expect(availabilityState.saveSchedule).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    const thursdayCard = screen.getByRole('heading', { name: 'Quinta-feira' }).closest('article')!;
    expect(within(thursdayCard).queryByText(/Estimativa edit\u00e1vel/i)).not.toBeInTheDocument();
  });

  it('nomeia o dia do bloco que passa do limite e permite descartar o rascunho', async () => {
    render(<AgendaView />);
    fireEvent.change(screen.getByLabelText('Fim de segunda-feira'), { target: { value: '21:00' } });
    expect(screen.getByText('Há alterações não salvas no rascunho.')).toBeInTheDocument();
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' })));
    expect(screen.getByRole('alert')).toHaveTextContent(/^Segunda-feira: .*passa do limite/);
    fireEvent.click(screen.getByRole('button', { name: 'Descartar alterações' }));
    expect(screen.getByLabelText('Fim de segunda-feira')).not.toHaveValue('21:00');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('saves a date-only early departure without changing the weekly schedule', () => {
    render(<AgendaView />);

    fireEvent.change(screen.getByLabelText('Data da exce\u00e7\u00e3o'), { target: { value: '2026-08-24' } });
    fireEvent.change(screen.getByLabelText('Motivo'), { target: { value: 'early_departure' } });
    fireEvent.change(screen.getByLabelText('Opera\u00e7\u00e3o'), { target: { value: 'early_departure' } });
    fireEvent.change(screen.getByLabelText('Hor\u00e1rio de sa\u00edda'), { target: { value: '18:30' } });
    fireEvent.click(screen.getByRole('button', { name: 'Salvar exce\u00e7\u00e3o' }));

    expect(availabilityState.saveException).toHaveBeenCalledWith(expect.objectContaining({
      localDate: '2026-08-24',
      reason: 'early_departure',
      operation: 'early_departure',
      departureTime: '18:30',
      timeZone: SAO_PAULO_TIME_ZONE,
    }));
    expect(availabilityState.saveSchedule).not.toHaveBeenCalled();
    expect(availabilityState.schedule).toEqual(createInitialWeeklySchedule('2026-08-24T15:00:00.000Z'));
  });

  it('creates and removes a stable study window for an initially empty Sunday', async () => {
    render(<AgendaView />);
    const sunday = screen.getByRole('heading', { name: 'Domingo' }).closest('article')!;
    fireEvent.click(within(sunday).getByRole('button', { name: /Adicionar janela/i }));
    expect(within(sunday).getByLabelText('Início de domingo')).toHaveValue('14:40');
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' })));
    const saved = availabilityState.saveSchedule.mock.calls[0][0] as WeeklySchedule;
    expect(saved.days.sunday[0]).toMatchObject({ id: expect.stringMatching(/^sunday-study-/), kind: 'study_window' });

    fireEvent.click(within(sunday).getByRole('button', { name: /Remover janela/i }));
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' })));
    expect((availabilityState.saveSchedule.mock.calls[1][0] as WeeklySchedule).days.sunday).toEqual([]);
  });

  it('ignores a cleared native date and keeps the signed-out preview on the last valid date', () => {
    render(<AgendaView />);
    const input = screen.getByLabelText('Data da exceção');
    fireEvent.change(input, { target: { value: '' } });
    expect(input).toHaveValue('2026-08-24');
    expect(availabilityState.requestedDates).not.toContain('');
    expect(screen.queryByText(/Carregando agenda/i)).not.toBeInTheDocument();
  });

  it('labels disconnected Calendar state accurately', () => {
    render(<AgendaView />);
    expect(screen.getByText(/Calendar: desconectado/i)).toBeInTheDocument();
    expect(screen.queryByText(/Calendar: agenda aplicada/i)).not.toBeInTheDocument();
  });

  it('links to the Agenda from the primary navigation', () => {
    localStorage.setItem('juju_onboarding', 'true');
    render(<MemoryRouter><Layout /></MemoryRouter>);

    // Both the desktop rail and the mobile bottom nav render an "Agenda"
    // link — jsdom doesn't evaluate the lg: media queries that make only
    // one of them visible at a real viewport size, so both are present in
    // this test's DOM. Every one of them must point at the real route.
    const agendaLinks = screen.getAllByRole('link', { name: 'Agenda' });
    expect(agendaLinks.length).toBeGreaterThan(0);
    agendaLinks.forEach((link) => expect(link).toHaveAttribute('href', '/agenda'));
  });

  it('renders the Agenda at its application route', async () => {
    window.history.pushState({}, '', '/agenda');

    // A tela é carregada sob demanda (React.lazy), então o primeiro frame é o
    // esqueleto do Suspense. Este act assíncrono resolve o import dinâmico e
    // aplica o resultado — findBy* não serve aqui porque a suíte roda com
    // timers falsos e o polling dele nunca avançaria.
    await act(async () => {
      render(<App />);
    });

    expect(screen.getByRole('heading', { name: 'Agenda' })).toBeInTheDocument();
  });
});


it('carrega rotina como rascunho sem persistir nem substituir a agenda salva', () => {
  availabilityState.schedule = createInitialWeeklySchedule('2026-10-13T12:00:00Z');
  render(<AgendaView />);
  fireEvent.click(screen.getByRole('button', { name: 'Carregar rotina do cronograma' }));
  expect(availabilityState.saveSchedule).not.toHaveBeenCalled();
  expect(screen.getAllByText(/20:30–21:00/).length).toBe(6);
  expect(screen.getByText(/Aula de Obras: 15:50–16:40/)).toBeInTheDocument();
  expect(availabilityState.schedule.days.thursday[0].end).toBe('17:35');
  expect(screen.getByText(/Modelo carregado no rascunho/i)).toBeInTheDocument();
});

it('copia um dia útil para segunda a sexta no rascunho e confirma quando salva', async () => {
  availabilityState.schedule = createInitialWeeklySchedule('2026-10-13T12:00:00Z');
  availabilityState.saveSchedule.mockResolvedValue(true);
  render(<AgendaView />);

  fireEvent.change(screen.getByLabelText('Início de segunda-feira'), { target: { value: '15:00' } });
  fireEvent.click(screen.getByRole('button', { name: 'Copiar horários de segunda-feira para segunda a sexta' }));

  expect(availabilityState.saveSchedule).not.toHaveBeenCalled();
  expect(screen.getByText(/Horários de segunda-feira copiados para segunda a sexta/i)).toBeInTheDocument();
  expect(screen.getByLabelText('Início de quinta-feira')).toHaveValue('15:00');

  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));
  });

  expect(screen.getByText('Semana recorrente salva.')).toBeInTheDocument();
  const saved = availabilityState.saveSchedule.mock.calls[0][0] as WeeklySchedule;
  expect(saved.days.thursday.find((entry) => entry.kind === 'study_window')?.start).toBe('15:00');
  expect(saved.days.thursday.find((entry) => entry.kind === 'study_window')).not.toHaveProperty('isEstimate');
});

it('nova cópia devolve a estimativa ao destino editado antes', async () => {
  const schedule = createInitialWeeklySchedule('2026-10-13T12:00:00Z');
  schedule.days.monday = schedule.days.monday.map((entry) =>
    entry.kind === 'study_window' ? { ...entry, isEstimate: true } : entry);
  availabilityState.schedule = schedule;
  render(<AgendaView />);
  const copy = () => fireEvent.click(screen.getByRole('button', { name: 'Copiar horários de segunda-feira para segunda a sexta' }));

  copy();
  fireEvent.change(screen.getByLabelText('Início de quinta-feira'), { target: { value: '16:00' } });
  copy();

  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Salvar semana' }));
  });
  const saved = availabilityState.saveSchedule.mock.calls[0][0] as WeeklySchedule;
  const thursday = saved.days.thursday.find((entry) => entry.kind === 'study_window');
  expect(thursday?.start).not.toBe('16:00');
  expect(thursday).toHaveProperty('isEstimate', true);
});
