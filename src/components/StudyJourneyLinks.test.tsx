import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { StudyJourneyLinks, curriculumTopicForSummary } from './StudyJourneyLinks';
import { mockTopics } from '../data/mockData';

const topic = mockTopics.find(item => item.id === 'bio_metabolismo_energetico')!;
const chapter = topic.chapters![1];

describe('StudyJourneyLinks', () => {
  it('liga capítulo, visual, questões e erros do mesmo assunto', () => {
    render(<MemoryRouter><StudyJourneyLinks topicId={topic.id} chapter={chapter} /></MemoryRouter>);
    expect(screen.getByRole('link', { name: 'Ler o capítulo' })).toHaveAttribute('href', expect.stringMatching(/^\/resumos\?summary=/));
    expect(screen.getByRole('link', { name: 'Explorar o visual' })).toHaveAttribute('href', expect.stringMatching(/^\/visual\?summary=/));
    expect(screen.getByRole('link', { name: 'Conferir com questões' })).toHaveAttribute('href', `/questoes?topic=${topic.id}&chapter=${encodeURIComponent(chapter).replace(/%20/g, '+')}`);
    expect(screen.getByRole('link', { name: 'Ver meus erros' })).toHaveAttribute('href', '/erros');
  });

  it('não aponta para a tela em que a estudante já está', () => {
    render(<MemoryRouter><StudyJourneyLinks topicId={topic.id} chapter={chapter} current="visual" /></MemoryRouter>);
    expect(screen.queryByRole('link', { name: 'Explorar o visual' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ler o capítulo' })).toBeInTheDocument();
  });

  it('acha o tópico do currículo a partir do capítulo do resumo', () => {
    expect(curriculumTopicForSummary({ subject: 'Biologia', topic: chapter })?.id).toBe(topic.id);
  });
});

it('não oferece destinos que não resolvem um tópico suplementar de questão', () => {
  render(<MemoryRouter><StudyJourneyLinks topicId="q_fil_helenistica" /></MemoryRouter>);
  expect(screen.queryByRole('link', { name: 'Explicar ao tutor' })).toBeNull();
  expect(screen.getByRole('link', { name: 'Conferir com questões' })).toBeInTheDocument();
});
