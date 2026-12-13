import assert from 'node:assert/strict';
import test from 'node:test';
import { withApp } from '../testing/httpTestServer';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { ALLOWED_REQUEST_HEADERS, EXPOSED_RESPONSE_HEADERS, nativeCors, parseAllowedOrigins } from './nativeCors';

const mount = (app: import('express').Express) => {
  app.use('/api', nativeCors(parseAllowedOrigins('https://crivo.example')));
  app.get('/api/ping', (_req, res) => res.json({ ok: true }));
};

test('libera a origem do app nativo e responde o preflight', async () => {
  await withApp(mount, async (base) => {
    const pre = await fetch(`${base}/api/ping`, { method: 'OPTIONS', headers: { Origin: 'capacitor://localhost' } });
    assert.equal(pre.status, 204);
    assert.equal(pre.headers.get('access-control-allow-origin'), 'capacitor://localhost');
    assert.match(pre.headers.get('access-control-allow-headers') ?? '', /Authorization/);
  });
});

test('não libera origem desconhecida', async () => {
  await withApp(mount, async (base) => {
    const res = await fetch(`${base}/api/ping`, { headers: { Origin: 'https://outro-site.example' } });
    assert.equal(res.headers.get('access-control-allow-origin'), null);
  });
});

test('origens extras vêm da variável de ambiente', () => {
  assert.ok(parseAllowedOrigins(' https://a.example , ').includes('https://a.example'));
  assert.ok(parseAllowedOrigins(undefined).includes('https://localhost'));
});

async function clientSources(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await clientSources(full));
    else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) out.push(await readFile(full, 'utf-8'));
  }
  return out;
}

// O app quebrava só no aparelho: a IA mandava X-Crivo-Source e o preflight
// recusava; o caderno lia X-Booklet-Sheets e recebia null. Os dois achados da
// revisão vieram daqui, então a lista é conferida contra o código do cliente.
test('todo cabeçalho X- do cliente e todo headers.get lido estão liberados', async () => {
  const source = (await clientSources(path.resolve(import.meta.dirname, '../../src'))).join('\n');
  const lower = (list: string[]) => new Set(list.map((h) => h.toLowerCase()));
  const sent = [...source.matchAll(/['"](X-[A-Za-z-]+)['"]\s*:/g)].map((m) => m[1]);
  const read = [...source.matchAll(/headers\.get\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]);
  const allowed = lower(ALLOWED_REQUEST_HEADERS);
  const exposed = lower([...EXPOSED_RESPONSE_HEADERS, 'content-type', 'content-length', 'cache-control']);
  assert.ok(sent.length > 0 && read.length > 0, 'a varredura não achou nada; o padrão quebrou');
  assert.deepEqual(sent.filter((h) => !allowed.has(h.toLowerCase())), []);
  assert.deepEqual(read.filter((h) => !exposed.has(h.toLowerCase())), []);
});

test('o preflight aceita o cabeçalho da IA e a resposta expõe os do caderno', async () => {
  await withApp(mount, async (base) => {
    const pre = await fetch(`${base}/api/ping`, { method: 'OPTIONS', headers: { Origin: 'https://localhost', 'Access-Control-Request-Headers': 'x-crivo-source' } });
    assert.match(pre.headers.get('access-control-allow-headers') ?? '', /X-Crivo-Source/);
    const res = await fetch(`${base}/api/ping`, { headers: { Origin: 'https://localhost' } });
    assert.match(res.headers.get('access-control-expose-headers') ?? '', /X-Booklet-Sheets/);
  });
});
