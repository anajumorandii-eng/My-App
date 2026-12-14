import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { it } from 'node:test';
import katex from 'katex';
import { theoryFor, theoryKey } from '../data/examTheory';
import type { Question } from '../types';
import { boardChapterOccurrences, boardPriorities, isOfficialExamQuestion } from './boardPrep';

const bank = JSON.parse(readFileSync(new URL('../../public/questions.json', import.meta.url), 'utf8')) as Question[];
const official = bank.filter((question) => isOfficialExamQuestion(question, 'UFMS'));

it('cobre todos os capítulos prioritários da UFMS e as questões oficiais de cada capítulo', () => {
  const theory = theoryFor('ufms');
  assert.ok(theory);
  const priorities = boardPriorities(official, 'UFMS').chapters;
  assert.ok(priorities.length > 0);
  assert.deepEqual(Object.keys(theory.chapters).sort(), priorities.map(({ topicId, chapter }) => theoryKey(topicId, chapter)).sort());
  const additional = theory.additionalChapters ?? {};
  const supplementary = boardChapterOccurrences(official, 'UFMS').chapters
    .filter(({ topicId, chapter }) => theoryKey(topicId, chapter) in additional);
  assert.equal(supplementary.length, Object.keys(additional).length);
  const prioritySubjects = new Set(priorities.map(({ subject }) => subject));
  const missingSubjects = [...new Set(official.map(({ subject }) => subject))].filter((subject) => !prioritySubjects.has(subject));
  assert.deepEqual(supplementary.map(({ subject }) => subject).sort(), missingSubjects.sort());

  for (const { topicId, chapter } of [...priorities, ...supplementary]) {
    const key = theoryKey(topicId, chapter);
    const content = theory.chapters[key] ?? additional[key];
    assert.ok(content.examples.length > 0 && content.traps.length > 0, key);
    const questions = official.filter((question) => question.topicId === topicId && question.chapter === chapter)
      .map(({ examSource }) => `${examSource!.year} q${examSource!.questionNumber}`);
    const references = content.patterns?.flatMap((pattern) => pattern.questions) ?? [];
    assert.deepEqual([...references].sort(), questions.sort(), key);

    const math = content.formulas?.map((formula) => formula.tex) ?? [];
    for (const example of content.examples) {
      for (const line of [example.prompt, ...example.steps]) {
        math.push(...[...line.matchAll(/\$([^$\n]+)\$/g)].map((match) => match[1]));
      }
    }
    for (const tex of math) assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true }), key);
  }
});
