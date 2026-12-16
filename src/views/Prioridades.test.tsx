import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import Prioridades from './Prioridades';

const profileState: { targetExamYear?: string } = { targetExamYear: '2027' };
vi.mock('../hooks/useUserProfile', () => ({
  useUserProfile: () => ({ profile: { targetExams: [], targetUniversities: [], ...profileState } }),
}));
vi.mock('../hooks/useUserMastery', () => ({ useUserMastery: () => ({ mastery: [], isPersisted: true, loading: false, syncError: null }) }));

it('substitui percentuais sem denominador por recortes e explicita áreas sem dados', () => {
  profileState.targetExamYear = '2027';
  render(<MemoryRouter><Prioridades /></MemoryRouter>);
  expect(screen.queryByText('18.5%')).toBeNull();
  expect(screen.getByText(/UNICAMP 2026.*1ª fase.*Recorte completo da matéria/)).toBeInTheDocument();
  for (const area of ['Literatura', 'Redação', 'Filosofia', 'Sociologia']) {
    fireEvent.click(screen.getByRole('button', { name: area }));
    if (area === 'Redação') expect(screen.getByText(/FUVEST 2022.*2ª fase.*dia 1.*Recorte completo da matéria/)).toBeInTheDocument();
    expect(screen.queryByText('Não há tópico curricular mapeado para esta matéria.')).toBeNull();
  }
});

it('abre as obras obrigatórias no ciclo escolhido no Perfil e permite consultar 2027, 2028 e 2029', () => {
  profileState.targetExamYear = '2028';
  render(<MemoryRouter><Prioridades /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Língua Portuguesa' }));

  expect(screen.getByText('Obras de leitura obrigatória · ciclo 2028')).toBeInTheDocument();
  expect(screen.getByText('Conselhos à Minha Filha')).toBeInTheDocument();
  expect(screen.getByText('Quarenta Dias')).toBeInTheDocument();
  expect(screen.queryByText('Opúsculo Humanitário')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: /Vestibular 2029/ }));
  expect(screen.getByText('Obras de leitura obrigatória · ciclo 2029')).toBeInTheDocument();
  expect(screen.getByText('Dom Casmurro')).toBeInTheDocument();
  expect(screen.getByText('Chá do Príncipe')).toBeInTheDocument();
  expect(screen.queryByText('Memórias de Martha')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: /Vestibular 2027/ }));
  expect(screen.getByText('Obras de leitura obrigatória · ciclo 2027')).toBeInTheDocument();
  expect(screen.getByText('Opúsculo Humanitário')).toBeInTheDocument();
  expect(screen.queryByText('Dom Casmurro')).toBeNull();
});
