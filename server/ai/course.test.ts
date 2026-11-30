import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { adaptPromptToCourse, payloadCourse } from './course';
import { buildAiPrompt } from './prompts';
import { validateAiPayload } from './validation';

test('o curso atravessa a validação e chega ao prompt', () => {
  const payload = validateAiPayload('socratic', { question: 'O que é habeas corpus?', topic: 'Cidadania', course: 'direito' });
  assert.equal(payload.course, 'direito');
  const prompt = buildAiPrompt('socratic', payload);
  assert.match(prompt, /vestibular de Direito/);
  assert.doesNotMatch(prompt, /Medicina/);
});

test('sem curso, ou com curso desconhecido, o prompt continua o de Medicina', () => {
  const unknown = validateAiPayload('socratic', { question: 'Mitose?', topic: 'Citologia', course: 'engenharia' });
  assert.equal('course' in unknown, false);
  assert.equal(payloadCourse(unknown), 'medicina');
  assert.match(buildAiPrompt('socratic', unknown), /vestibular de Medicina/);
});

// Prova pelo código-fonte, não por amostra: qualquer frase com "Medicina"
// acrescentada a prompts.ts sem entrar na adaptação faz este teste falhar,
// em vez de aparecer só numa resposta da IA para quem presta Direito.
test('nenhuma menção a Medicina dos prompts escapa da adaptação para Direito', () => {
  const source = readFileSync(new URL('./prompts.ts', import.meta.url), 'utf8');
  const leftovers = adaptPromptToCourse(source, 'direito').split('\n').filter((line) => /Medicina/.test(line));
  assert.deepEqual(leftovers, []);
});

test('a lista de bancas troca Famerp, Unifesp e Unicamp pelas que oferecem Direito', () => {
  const adapted = adaptPromptToCourse('como cai no vestibular de Medicina (Fuvest, Unicamp, Unesp, Famerp, Unifesp, ENEM)', 'direito');
  assert.equal(adapted, 'como cai no vestibular de Direito (Fuvest, Unesp, UFMS, ENEM)');
});
