import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { QuestionStatement } from './QuestionStatement';
import type { Question } from '../types';

afterEach(cleanup);
const question: Question = {
  id: 'legacy', topicId: 'fis_circuitos', subject: 'Física', difficulty: 'medium',
  prompt: 'A figura 1 apresenta a potência; a figura 2, a temperatura. Leia os dois gráficos.',
  options: [{ id: 'a', text: '325 °C' }, { id: 'b', text: '3.000 °C' }],
  correctOptionId: 'b', explanation: 'Use a resistência para relacionar os gráficos.',
  originalPages: [{ url: '/question-media/apostilas/graficos.webp', page: 21 }],
};
it('não exibe páginas nem links, inclusive em questão antiga sem recortes', () => {
  render(<QuestionStatement question={question} />);
  expect(screen.queryByRole('img')).toBeNull();
  expect(screen.queryByRole('link')).toBeNull();
  expect(screen.getByText(question.prompt)).toBeInTheDocument();
});
it('substitui a página pelo recorte assim que a figura está disponível', () => {
  render(<QuestionStatement question={{ ...question, figures: [{ url: '/figura.webp' }] }} />);
  expect(screen.getAllByRole('img')).toHaveLength(1);
  expect(screen.getByRole('img').getAttribute('src')).toBe('/figura.webp');
  expect(screen.getByRole('img').closest('a')).toBeNull();
  expect(screen.getByRole('img')).not.toHaveClass('bg-white');
});
it('não repete a página de uma questão cujo texto é autossuficiente', () => {
  render(<QuestionStatement question={{ ...question, prompt: 'Qual é a potência para uma corrente de 2 A e resistência de 3 Ω?' }} />);
  expect(screen.queryByRole('img')).toBeNull();
});
it('não mostra a página quando a tabela já está transcrita e conferida', () => {
  render(<QuestionStatement question={{ ...question, statementComplete: true,
    prompt: 'A tabela indica temperaturas: A | B\n4 | −1\n10 | 8. Qual é a relação linear?' }} />);
  expect(screen.queryByRole('img')).toBeNull();
});

it('separa parágrafos e preserva versos sem alterar o texto', () => {
  const prompt = 'Primeiro verso\nSegundo verso\n\n(Autoria e fonte.)\n\nO poema apresenta:';
  const { container } = render(<QuestionStatement question={{ ...question, prompt }} />);
  const paragraphs = container.querySelectorAll('p');
  expect(paragraphs).toHaveLength(3);
  expect(paragraphs[0].textContent).toBe('Primeiro verso\nSegundo verso');
  expect(paragraphs[0]).toHaveClass('whitespace-pre-line');
  expect(paragraphs[1].textContent).toBe('(Autoria e fonte.)');
  expect(paragraphs[2].textContent).toBe('O poema apresenta:');
});

it('desenha as linhas entre barras como tabela, com o texto em volta intacto', () => {
  const prompt = 'Analise a tabela.\n| Região | Computador |\n|---|---|\n| Norte | 39 |\n| Sul | 56 |\n(Fonte.)';
  const { container } = render(<QuestionStatement question={{ ...question, prompt }} />);
  expect(screen.getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual(['Região', 'Computador']);
  expect(screen.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(['Norte', 'Sul']);
  expect([...container.querySelectorAll('p')].map((p) => p.textContent)).toEqual(['Analise a tabela.', '(Fonte.)']);
});
it('não confunde módulo com tabela nem dá cabeçalho a quadro só de números', () => {
  const { container, rerender } = render(<QuestionStatement question={{ ...question, prompt: '|x| = |y|\n|x + 1| = |y|' }} />);
  expect(container.querySelector('table')).toBeNull();
  rerender(<QuestionStatement question={{ ...question, prompt: '| 0 | 1 |\n| 1 | 0 |' }} />);
  expect(screen.queryByRole('columnheader')).toBeNull();
  expect(screen.getAllByRole('cell')).toHaveLength(4);
});
it('mantém na tabela o subtítulo de grupo e tira os colchetes da descrição', () => {
  const prompt = '[Gráfico. Valores:\n| Teor | Uso |\nLegislação brasileira:\n| 40 | Mesa |\nRecomendação da FAO:\n| 80 | Trópicos |]\nFonte.';
  const { container } = render(<QuestionStatement question={{ ...question, prompt }} />);
  expect(screen.getAllByRole('table')).toHaveLength(1);
  expect(screen.getByText('Recomendação da FAO:')).toHaveAttribute('colspan', '2');
  expect([...container.querySelectorAll('p')].map((p) => p.textContent)).toEqual(['Gráfico. Valores:', 'Fonte.']);
});
