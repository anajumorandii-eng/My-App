import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { createInitialWeeklySchedule } from '../features/availability/weeklyScheduleSeed';
import Revisoes from './Revisoes';

const state = vi.hoisted(() => ({ plan: null as unknown }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: null }) }));
vi.mock('../hooks/useStudyPlan', () => ({ useStudyPlan: () => ({ plan: state.plan, loading: false, error: null }) }));
vi.mock('../features/availability/useDailyStudyAvailability', () => ({
  useDailyStudyAvailability: () => ({ schedule: createInitialWeeklySchedule('2026-12-14T12:00:00Z'), exception: undefined, loading: false, syncError: null }),
}));
vi.mock('../components/ReviewSessionGuide', () => ({ ReviewSessionGuide: () => null }));
vi.mock('../components/ReviewWorkspace', () => ({
  ReviewWorkspace: ({ header }: { header: (open: () => void, active: string) => ReactNode }) => <div>{header(() => {}, 'fila')}</div>,
}));

describe('Revisões sem cronograma importado', () => {
  it('abre no dia da semana recorrente da Agenda, com link para ajustá-la', () => {
    render(<MemoryRouter><Revisoes /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 2, name: /minha rotina/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ajustar minha semana na Agenda/ })).toHaveAttribute('href', '/agenda');
  });
});

describe('Revisões na virada do dia', () => {
  it('passa para o dia seguinte da rotina sem recarregar a página', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] });
    vi.setSystemTime(new Date('2026-12-15T02:59:30Z')); // segunda, 23h59 em São Paulo
    render(<MemoryRouter><Revisoes /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 2, name: /Segunda-feira/ })).toBeInTheDocument();
    const { act } = await import('@testing-library/react');
    act(() => { vi.advanceTimersByTime(61_000); });
    expect(screen.getByRole('heading', { level: 2, name: /Terça-feira/ })).toBeInTheDocument();
    vi.useRealTimers();
  });
});
