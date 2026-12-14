import assert from 'node:assert/strict';
import test from 'node:test';
import { notebookImage, validateAiPayload } from './validation';
import { buildAiPrompt } from './prompts';

const JPEG = 'data:image/jpeg;base64,/9j/4AAQSkZJRg==';

test('notebook-assist aceita a página em JPEG e os quatro modos', () => {
  for (const mode of ['flashcards', 'quiz', 'notes', 'capture']) {
    const payload = validateAiPayload('notebook-assist', { mode, pageImage: JPEG, title: 'Citologia', subject: 'Biologia' });
    assert.equal(payload.mode, mode);
    assert.match(buildAiPrompt('notebook-assist', payload), /JSON/);
  }
});

test('notebook-assist recusa modo, formato e tamanho fora do contrato', () => {
  assert.throws(() => validateAiPayload('notebook-assist', { mode: 'resumo', pageImage: JPEG }));
  assert.throws(() => validateAiPayload('notebook-assist', { mode: 'quiz', pageImage: 'https://x/y.jpg' }));
  assert.throws(() => validateAiPayload('notebook-assist', { mode: 'quiz', pageImage: 'data:image/svg+xml;base64,PHN2Zz4=' }));
  assert.throws(() => validateAiPayload('notebook-assist', { mode: 'quiz', pageImage: `data:image/jpeg;base64,${'A'.repeat(1_600_000)}` }));
});

test('a imagem chega ao provedor sem o prefixo do data URL', () => {
  assert.deepEqual(notebookImage(JPEG), { mimeType: 'image/jpeg', data: '/9j/4AAQSkZJRg==' });
});
