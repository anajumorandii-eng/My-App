import assert from 'node:assert/strict';
import test from 'node:test';
import { withApp } from '../testing/httpTestServer';
import { nativeCors, parseAllowedOrigins } from './nativeCors';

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
