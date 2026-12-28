import React from 'react';
import type { Question } from '../types';
import { promptSegments, type PromptTable as PromptTableData } from '../lib/promptTables';
import { QuestionFigure } from './QuestionFigure';

const CELL = 'border-b border-[var(--line)] px-3 py-2 align-top text-left';

function PromptTable({ header, rows }: PromptTableData) {
  return <div className="max-w-full overflow-x-auto rounded-lg border border-[var(--line)]" role="region" aria-label="Tabela do enunciado" tabIndex={0}>
    <table className="w-full border-collapse text-sm leading-relaxed">
      {header && <thead className="bg-[var(--surface-secondary)]"><tr>{header.map((cell, index) =>
        <th key={index} scope="col" className={`${CELL} font-semibold`}>{cell}</th>)}</tr></thead>}
      <tbody className="[&>tr:last-child>*]:border-b-0">{rows.map((row, index) => <tr key={index}>{row.length === 1
        ? <th colSpan={header?.length} className={`${CELL} bg-[var(--surface-secondary)] font-medium`}>{row[0]}</th>
        : row.map((cell, column) =>
        header && column === 0
          ? <th key={column} scope="row" className={`${CELL} font-medium`}>{cell}</th>
          : <td key={column} className={CELL}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

// A tela usa somente a transcrição e as figuras da questão. As páginas
// preservadas são fontes de conferência, nunca parte do enunciado exibido.
export function QuestionStatement({ question }: { question: Question }) {
  const segments = question.prompt.split(/\r?\n(?:[ \t]*\r?\n)+/).flatMap(promptSegments);
  return <div className="min-w-0 space-y-3">
    {segments.map((segment, index) => 'text' in segment
      ? <p key={index} className="whitespace-pre-line break-words leading-relaxed">{segment.text}</p>
      : <PromptTable key={index} header={segment.header} rows={segment.rows} />)}
    {question.figures?.map((figure, index) => <QuestionFigure key={figure.url}
      url={figure.url} alt={`Figura ${index + 1} da questão`} />)}
  </div>;
}
