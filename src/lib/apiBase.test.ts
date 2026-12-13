import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { apiUrl } from './apiBase';

test('sem base configurada, mantém o caminho relativo da web', () => {
  assert.equal(apiUrl('/api/ai/tutor', ''), '/api/ai/tutor');
});

test('com base do Cloud Run, monta o endereço absoluto sem barra dupla', () => {
  assert.equal(apiUrl('/api/ai/tutor', 'https://crivo.example/'), 'https://crivo.example/api/ai/tutor');
});

test('recusa caminho fora de /api', () => {
  assert.throws(() => apiUrl('/questions.json', ''));
});

async function sourceFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await sourceFiles(full));
    else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

// No app de loja, um fetch('/api/...') esquecido não falha na web nem nos
// testes: só some no aparelho. Por isso a varredura.
test('nenhuma chamada à API no cliente escapa de apiUrl', async () => {
  const root = path.resolve(import.meta.dirname, '..');
  const offenders: string[] = [];
  for (const file of await sourceFiles(root)) {
    const source = await readFile(file, 'utf-8');
    for (const match of source.matchAll(/(?<!apiUrl\()(['"`])\/api\//g)) {
      if (file.endsWith('apiBase.ts')) continue;
      offenders.push(`${path.relative(root, file)}:${source.slice(0, match.index).split('\n').length}`);
    }
  }
  assert.deepEqual(offenders, []);
});
