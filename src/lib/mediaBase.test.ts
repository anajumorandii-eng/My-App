import assert from 'node:assert/strict';
import test from 'node:test';
import { mediaUrl, rewriteMediaInData, rewriteMediaPaths } from './mediaBase';

const BASE = 'https://crivo.example';

test('sem base, nada muda (web)', () => {
  assert.equal(mediaUrl('/question-media/a.webp', ''), '/question-media/a.webp');
});

test('reescreve caminho solto, dentro de JSON e dentro de HTML de flashcard', () => {
  assert.equal(mediaUrl('/question-media/a.webp', BASE), `${BASE}/question-media/a.webp`);
  assert.equal(rewriteMediaPaths('{"url":"/question-media/x.webp"}', BASE), `{"url":"${BASE}/question-media/x.webp"}`);
  assert.equal(rewriteMediaPaths('<img src="/flashcard-media/1.jpg">', BASE), `<img src="${BASE}/flashcard-media/1.jpg">`);
  assert.equal(rewriteMediaPaths('url(/flashcard-media/1.jpg)', `${BASE}/`), `url(${BASE}/flashcard-media/1.jpg)`);
});

test('não toca em mídia que vai dentro do pacote nem em texto comum', () => {
  assert.equal(rewriteMediaPaths('"/visual-assets/a.svg"', BASE), '"/visual-assets/a.svg"');
  assert.equal(rewriteMediaPaths('a/question-media/b', BASE), 'a/question-media/b');
});

test('reescreve dados estruturados', () => {
  const out = rewriteMediaInData({ originalPages: [{ url: '/question-media/ap/p1.webp', page: 1 }] }, BASE);
  assert.equal(out.originalPages[0].url, `${BASE}/question-media/ap/p1.webp`);
});
