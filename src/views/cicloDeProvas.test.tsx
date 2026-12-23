import { cleanup, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { mockProfile, mockStudentGoals } from '../data/mockData';
import { createInitialWeeklySchedule } from '../features/availability/weeklyScheduleSeed';

const schedule = createInitialWeeklySchedule('2026-10-13T12:00:00Z');
const goalsHook = vi.hoisted(() => vi.fn());
vi.mock('../hooks/useQuestions', () => ({ useQuestions: () => ({ questions: [], loading: false }) }));
vi.mock('../hooks/useUserProfile', () => ({ useUserProfile: () => ({ profile: mockProfile, loading: false }) }));
vi.mock('../hooks/useStudentGoals', () => ({ useStudentGoals: goalsHook }));
vi.mock('../hooks/useUserMastery', () => ({ useUserMastery: () => ({ mastery: [], isPersisted: true, loading: false, syncError: null }) }));
vi.mock('../features/availability/useDailyStudyAvailability', () => ({ useDailyStudyAvailability: () => ({ schedule, loading: false, syncError: null }) }));

import Provas from './Provas';
import ProvaBanca from './ProvaBanca';
import RetaFinal from './RetaFinal';
import AdaptiveStudyDay from '../components/AdaptiveStudyDay';
import { EnemPersonalPriorityPanel } from '../components/EnemPersonalPriorityPanel';
import { EnemEssayAxesPanel } from '../components/EnemEssayAxesPanel';
import { UnifespExamGuide } from '../components/UnifespExamGuide';

const em = (iso: string, tela: ReactElement, rota = '/') => {
  vi.setSystemTime(new Date(`${iso}T12:00:00-03:00`));
  return render(<MemoryRouter initialEntries={[rota]}>{tela}</MemoryRouter>).container.textContent ?? '';
};
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  goalsHook.mockReturnValue({ goals: mockStudentGoals, loading: false });
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

const ANTES = '2026-10-20';
const DEPOIS = '2026-12-23';

it('/provas conta os dias antes das provas e não mostra aviso de fim de ciclo', () => {
  const texto = em(ANTES, <Provas />);
  expect(texto).toMatch(/01\/11\/2026 · faltam 12 dias/);
  expect(texto).not.toMatch(/já passaram/);
});

it('/provas avisa uma vez só que o ciclo terminou, e cada cartão traz a última data', () => {
  const texto = em(DEPOIS, <Provas />);
  expect(screen.getAllByText(/As provas deste ciclo já passaram/)).toHaveLength(1);
  expect(texto).toContain('A última data do calendário foi 18/12/2026');
  expect(texto).not.toMatch(/faltam|Sem prova marcada/);
  expect(screen.getByRole('link', { name: 'Abrir Famerp' })).toHaveTextContent('Última prova: 11/12/2026');
  expect(screen.getByRole('link', { name: 'Abrir Unifesp' })).toHaveTextContent('Última data prevista: 18/12/2026');
});

it('com o ciclo em andamento, só a banca que terminou mostra a última prova', () => {
  const texto = em(ANTES, <Provas />);
  expect(texto).not.toMatch(/já passaram/);
  expect(screen.getByRole('link', { name: 'Abrir Santa Casa' })).toHaveTextContent('Última prova: 27/09/2026');
});

it('a página da banca diz que a prova passou e que o formato pode mudar', () => {
  const rotas = <Routes><Route path="/provas/:slug" element={<ProvaBanca />} /></Routes>;
  expect(em(ANTES, rotas, '/provas/fuvest')).not.toContain('A prova deste ciclo já passou');
  cleanup();
  const texto = em(DEPOIS, rotas, '/provas/fuvest');
  expect(texto).toContain('A prova deste ciclo já passou (última data: 07/12/2026)');
  expect(texto).toContain('formato do ciclo que terminou');
  expect(texto).not.toContain('Plano até');
});

it('Reta Final troca a contagem pelas próximas quatro semanas', () => {
  expect(em(ANTES, <RetaFinal />)).toContain('Os últimos dias decidem.');
  cleanup();
  const texto = em(DEPOIS, <RetaFinal />);
  expect(texto).toContain('Sem prova marcada por enquanto.');
  expect(texto).toContain('próximas 4 semanas');
  expect(texto).not.toMatch(/últimos dias|Segunda fase depende|véspera/);
});

it('Reta Final sem banca ativa pede as bancas, sem dizer que as provas passaram', () => {
  goalsHook.mockReturnValue({ goals: { ...mockStudentGoals, boardWeights: [] }, loading: false });
  const texto = em(ANTES, <RetaFinal />);
  expect(texto).toContain('Ative suas bancas no Perfil');
  expect(texto).not.toContain('já passaram');
});

it('Agenda não abre marcos nem tabela até uma prova que não existe', () => {
  expect(em(ANTES, <AdaptiveStudyDay localDate={ANTES} schedule={schedule} />)).toContain('Marcos até o fim das provas');
  cleanup();
  const texto = em(DEPOIS, <AdaptiveStudyDay localDate={DEPOIS} schedule={schedule} />);
  expect(texto).toContain('Nenhuma prova futura das suas bancas');
  expect(texto).not.toMatch(/Marcos até|última prova prevista/);
});

it('prioridades do ENEM: data no seletor antes, enquadramento do próximo depois', () => {
  const antes = em(ANTES, <EnemPersonalPriorityPanel />);
  expect(antes).toContain('ENEM 2026: o que mais rende');
  expect(antes).toContain('Dia 1 (08/11)');
  cleanup();
  em('2026-11-10', <EnemPersonalPriorityPanel />);
  expect(screen.getByLabelText('Dia de prova')).toHaveValue('2');
  cleanup();
  const depois = em(DEPOIS, <EnemPersonalPriorityPanel />);
  expect(depois).toContain('Próximo ENEM: o que mais rende');
  expect(depois).toContain('O ENEM 2026 já foi aplicado (último dia: 15/11/2026)');
  expect(depois).not.toMatch(/08\/11|\(15\/11\)/);
  expect(screen.getAllByRole('link', { name: /Resolver questões do ENEM/ })).toHaveLength(12);
});

it('eixos da redação e guia da Unifesp não apontam para dia que já passou', () => {
  const eixos = <EnemEssayAxesPanel onPractice={() => {}} />;
  expect(em(ANTES, eixos)).toContain('No dia 08/11');
  cleanup();
  expect(em(DEPOIS, eixos)).toContain('No dia da prova');
  cleanup();
  expect(em(ANTES, <UnifespExamGuide />)).not.toContain('já passaram');
  cleanup();
  expect(em(DEPOIS, <UnifespExamGuide />)).toContain('As datas deste ciclo já passaram');
});
