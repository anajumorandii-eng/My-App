import assert from 'node:assert/strict';
import test from 'node:test';
import { extractJson, notesToLines, parseNotebookAi } from './notebookAi';

test('lê JSON dentro de cerca de código e com texto em volta', () => {
  assert.deepEqual(extractJson('Aqui está:\n```json\n{"a":1}\n```'), { a: 1 });
  assert.equal(extractJson('sem json'), null);
});

test('flashcards: descarta cartão sem verso e limita a quantidade', () => {
  const r = parseNotebookAi('flashcards', JSON.stringify({ cards: [{ front: 'O que é mitose?', back: 'Divisão equacional.' }, { front: 'sem verso' }] }));
  assert.equal(r.kind, 'flashcards');
  if (r.kind === 'flashcards') assert.equal(r.cards.length, 1);
});

test('teste: questão com gabarito fora das alternativas sai inteira', () => {
  const r = parseNotebookAi('quiz', JSON.stringify({ questions: [
    { prompt: 'P1', options: ['a', 'b', 'c', 'd'], correct: 2, explanation: 'e' },
    { prompt: 'P2', options: ['a', 'b'], correct: 5, explanation: 'e' },
    { prompt: 'P3', options: ['a', 'b', 'c'], correct: 1.5 },
  ] }));
  assert.equal(r.kind, 'quiz');
  if (r.kind === 'quiz') assert.deepEqual(r.questions.map((q) => q.prompt), ['P1']);
});

test('página em branco e resposta fora do formato', () => {
  assert.equal(parseNotebookAi('notes', '{"empty": true}').kind, 'empty');
  assert.equal(parseNotebookAi('notes', 'não sei').kind, 'invalid');
  assert.equal(parseNotebookAi('capture', '{"explanation": ""}').kind, 'invalid');
});

test('notas viram linhas que cabem na folha', () => {
  const r = parseNotebookAi('notes', JSON.stringify({ title: 'Mitose', sections: [{ heading: 'Fases', points: ['Prófase: '.repeat(20)] }], review: 'Anáfase' }));
  assert.equal(r.kind, 'notes');
  if (r.kind !== 'notes') return;
  const lines = notesToLines(r.notes);
  assert.equal(lines[0].kind, 'title');
  for (const l of lines) for (const row of l.text.split('\n')) assert.ok(row.length <= 64, row);
  assert.ok(lines.some((l) => l.text.startsWith('Revisar:')));
});
