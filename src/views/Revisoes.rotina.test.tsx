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
