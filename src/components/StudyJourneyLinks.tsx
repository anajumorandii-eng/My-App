import React from 'react';
import { Link } from 'react-router-dom';
import { interactiveSummaries } from '../data/interactiveSummaries';
import { mockTopics } from '../data/mockData';
import { prioritySummarySubject } from '../lib/actionablePriorities';

type JourneyPlace = 'resumos' | 'visual' | 'questoes' | 'tutor';

/** Tópico do currículo de um capítulo de resumo; mesma regra que os Resumos já usavam. */
export function curriculumTopicForSummary(summary: { subject: string; topic: string }) {
  return mockTopics.find(topic => [topic.subject, prioritySummarySubject(topic)].includes(summary.subject) && (topic.name === summary.topic || topic.chapters?.includes(summary.topic)));
}

// `current` tira o link que levaria para a própria tela: no capítulo, "Ler o
// capítulo" apontava para a página aberta e parecia um botão quebrado.
export function StudyJourneyLinks({ topicId, chapter, current }: { topicId: string; chapter?: string; current?: JourneyPlace }) {
  const query = new URLSearchParams({ topic: topicId });
  if (chapter) query.set('chapter', chapter);
  const topic = mockTopics.find(item => item.id === topicId);
  const summary = topic && interactiveSummaries.find(item => item.subject === prioritySummarySubject(topic) && (item.topic === topic.name || topic.chapters?.includes(item.topic)) && (!chapter || item.topic === chapter));
  const links: Array<{ place?: JourneyPlace; label: string; href: string }> = [
    ...(summary ? [{ place: 'resumos' as const, label: 'Ler o capítulo', href: `/resumos?summary=${encodeURIComponent(summary.id)}` }, { place: 'visual' as const, label: 'Explorar o visual', href: `/visual?summary=${encodeURIComponent(summary.id)}` }] : []),
    // Tutor, Estratégias e Podcast só resolvem tópicos do currículo; um tópico
    // suplementar de questão (q_fil_helenistica) caía no primeiro da lista.
    ...(topic ? [
      { place: 'tutor' as const, label: 'Explicar ao tutor', href: `/tutor?${query}` },
      { label: 'Aprofundar a estratégia', href: `/estrategias?${query}` },
      { label: 'Ouvir e discutir', href: `/podcast?${query}` },
    ] : []),
    { place: 'questoes' as const, label: 'Conferir com questões', href: `/questoes?${query}` },
    { label: 'Ver meus erros', href: '/erros' },
  ].filter(link => !current || link.place !== current);
  return <nav aria-label="Continuar estudando este assunto" className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left">
    <p className="text-sm font-semibold mb-2">Continue com o mesmo assunto</p>
    <div className="flex flex-wrap gap-x-5 gap-y-0 lg:gap-y-2">{links.map(link => <Link key={link.label} to={link.href} className="ni-link text-sm">{link.label}</Link>)}</div>
  </nav>;
}
