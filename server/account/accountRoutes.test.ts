import assert from 'node:assert/strict';
import test from 'node:test';
import type { RequestHandler } from 'express';
import { withApp, sendJson } from '../testing/httpTestServer';
import { createAccountRouter, studyPdfPrefix, type AccountDeletionSteps } from './accountRoutes';

const signedIn: RequestHandler = (_req, res, next) => { res.locals.userId = 'u1'; next(); };

function recorder(fail?: keyof AccountDeletionSteps) {
  const calls: string[] = [];
  const step = (name: keyof AccountDeletionSteps) => async (uid: string) => {
    calls.push(`${name}:${uid}`);
    if (name === fail) throw new Error(`falha em ${name}`);
  };
  const steps: AccountDeletionSteps = {
    revokeGoogle: step('revokeGoogle'), deleteFirestore: step('deleteFirestore'),
    deleteFiles: step('deleteFiles'), deleteAuthUser: step('deleteAuthUser'),
  };
  return { calls, steps };
}

test('exclui dados e por último a conta de login', async () => {
  const { calls, steps } = recorder();
  await withApp((app) => app.use('/api/account', createAccountRouter(steps, signedIn)), async (base) => {
    const res = await sendJson(base, 'DELETE', '/api/account', { confirm: 'EXCLUIR' });
    assert.equal(res.status, 204);
  });
  assert.deepEqual(calls, ['revokeGoogle:u1', 'deleteFirestore:u1', 'deleteFiles:u1', 'deleteAuthUser:u1']);
});

test('sem confirmação explícita não apaga nada', async () => {
  const { calls, steps } = recorder();
  await withApp((app) => app.use('/api/account', createAccountRouter(steps, signedIn)), async (base) => {
    const res = await sendJson(base, 'DELETE', '/api/account', {});
    assert.equal(res.status, 400);
  });
  assert.deepEqual(calls, []);
});

test('falha nos dados mantém a conta de login para permitir repetir', async () => {
  const { calls, steps } = recorder('deleteFirestore');
  await withApp((app) => app.use('/api/account', createAccountRouter(steps, signedIn)), async (base) => {
    const res = await sendJson(base, 'DELETE', '/api/account', { confirm: 'EXCLUIR' });
    assert.equal(res.status, 500);
  });
  assert.ok(!calls.includes('deleteAuthUser:u1'));
});

test('falha ao revogar o Google não impede a exclusão', async () => {
  const { calls, steps } = recorder('revokeGoogle');
  await withApp((app) => app.use('/api/account', createAccountRouter(steps, signedIn)), async (base) => {
    const res = await sendJson(base, 'DELETE', '/api/account', { confirm: 'EXCLUIR' });
    assert.equal(res.status, 204);
  });
  assert.ok(calls.includes('deleteAuthUser:u1'));
});

test('o prefixo dos PDFs é o hash do uid, nunca o uid em claro', () => {
  assert.match(studyPdfPrefix('u1'), /^study-pdfs\/[0-9a-f]{64}\/$/);
  assert.ok(!studyPdfPrefix('u1').includes('u1/'));
});
