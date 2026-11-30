import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { courseText, payloadCourse } from './course';
import { buildAiPrompt } from './prompts';
import { validateAiPayload } from './validation';
import { normalizeReviewOptions } from '../../src/lib/strategicReview';

test('o curso atravessa a validação e chega às instruções do prompt', () => {
  const payload = validateAiPayload('socratic', { question: 'O que é habeas corpus?', topic: 'Cidadania', course: 'direito' });
  assert.equal(payload.course, 'direito');
  const prompt = buildAiPrompt('socratic', payload);
  assert.match(prompt, /especializado no vestibular de Direito/);
  assert.doesNotMatch(prompt, /Medicina/);
});

test('sem curso, ou com curso desconhecido, o prompt continua o de Medicina', () => {
  const unknown = validateAiPayload('socratic', { question: 'Mitose?', topic: 'Citologia', course: 'engenharia' });
  assert.equal('course' in unknown, false);
  assert.equal(payloadCourse(unknown), 'medicina');
  assert.match(buildAiPrompt('socratic', unknown), /vestibular de Medicina/);
});

// A primeira versão trocava o texto no prompt pronto e reescrevia a pergunta
// da estudante, o histórico e a resposta enviada para correção.
test('o que a estudante escreveu chega intacto, mesmo citando Medicina', () => {
  const question = 'Por que o acesso aos vestibulares de Medicina é desigual?';
  const answer = 'Os vestibulares de Medicina (Fuvest, Unicamp, Unesp, Famerp, Unifesp, ENEM) têm alta concorrência.';
  const socratic = buildAiPrompt('socratic', validateAiPayload('socratic', {
    question, topic: 'Desigualdade', course: 'direito',
    history: [{ role: 'user', content: 'Estudo para o vestibular de Medicina também.' }],
  }));
  assert.ok(socratic.includes(question));
  assert.ok(socratic.includes('Estudo para o vestibular de Medicina também.'));
  assert.match(socratic, /especializado no vestibular de Direito/);

  const correction = buildAiPrompt('answer-correction', validateAiPayload('answer-correction', {
    question: 'Explique a desigualdade de acesso.', studentAnswer: answer, topic: 'Desigualdade', subject: 'Sociologia', course: 'direito',
  }));
  assert.ok(correction.includes(answer));
  assert.match(correction, /corretor especialista em vestibular de Direito/);
});

test('a revisão estratégica também segue o curso', () => {
  const build = (course?: string) => buildAiPrompt('review-tip', validateAiPayload('review-tip', {
    topic: 'Cidadania', subject: 'Sociologia', guideMode: 'review-summary', level: 40, daysSinceReview: 0,
    targetBoards: [], reviewOptions: normalizeReviewOptions({ boards: [] }), ...(course ? { course } : {}),
  }));
  assert.match(build('direito'), /REVISÃO ESTRATÉGICA PARA VESTIBULARES DE DIREITO/);
  assert.doesNotMatch(build('direito'), /MEDICINA|Medicina/);
  assert.match(build(), /REVISÃO ESTRATÉGICA PARA VESTIBULARES DE MEDICINA/);
});

// Prova pelo código-fonte: uma frase nova com "Medicina" escrita direto num
// texto de instrução escaparia do curso escolhido. O público vem de
// courseText, e os únicos lugares que podem dizer "Medicina" são os dados
// de cada curso em course.ts.
test('nenhum texto de instrução fixa o curso por escrito', () => {
  for (const file of ['./prompts.ts', './reviewSummaryPrompt.ts']) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    assert.deepEqual(source.split('\n').filter((line) => /medicina/i.test(line)), [], file);
  }
  assert.equal(courseText({ course: 'direito' }).boardsWithEnem, 'Fuvest, Unesp, UFMS, ENEM');
});
