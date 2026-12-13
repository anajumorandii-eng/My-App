// .spec (e não .test) de propósito: test:node roda src/lib/*.test.ts sem
// suporte a vi.mock; este arquivo é do Vitest (ver test:vitest em package.json).
import { beforeEach, describe, expect, it, vi } from 'vitest';

const native = vi.hoisted(() => ({ signInWithGoogle: vi.fn(), signOut: vi.fn() }));
const web = vi.hoisted(() => ({
  signInWithCredential: vi.fn(),
  signInWithPopup: vi.fn(),
  signOut: vi.fn(),
  credential: vi.fn((idToken: string) => ({ providerId: 'google.com', idToken })),
}));
const platform = vi.hoisted(() => ({ native: true }));

vi.mock('@capacitor-firebase/authentication', () => ({ FirebaseAuthentication: native }));
vi.mock('./platform', () => ({ isNativeApp: () => platform.native }));
vi.mock('firebase/app', () => ({ initializeApp: () => ({}) }));
vi.mock('firebase/auth', () => {
  class GoogleAuthProvider { static credential = web.credential; }
  return {
    getAuth: () => ({ currentUser: null }),
    setPersistence: () => Promise.resolve(),
    browserLocalPersistence: {},
    signInWithPopup: web.signInWithPopup,
    signInWithRedirect: vi.fn(),
    getRedirectResult: () => Promise.resolve(null),
    GoogleAuthProvider,
    onAuthStateChanged: vi.fn(),
    signOut: web.signOut,
    signInWithCredential: web.signInWithCredential,
  };
});

import { googleSignIn, logout } from './auth';

describe('login com Google no app de loja', () => {
  beforeEach(() => { platform.native = true; });

  it('entra no SDK web com o ID token devolvido pelo SDK nativo, sem popup', async () => {
    native.signInWithGoogle.mockResolvedValue({ credential: { idToken: 'google-id-token' } });
    web.signInWithCredential.mockResolvedValue({ user: { uid: 'u1' } });
    const user = await googleSignIn();
    expect(web.credential).toHaveBeenCalledWith('google-id-token');
    expect(web.signInWithCredential).toHaveBeenCalled();
    expect(web.signInWithPopup).not.toHaveBeenCalled();
    expect(user).toEqual({ uid: 'u1' });
  });

  it('cancelamento vira mensagem em português, sem tentar o SDK web', async () => {
    native.signInWithGoogle.mockRejectedValue(new Error('The user canceled the sign-in flow.'));
    await expect(googleSignIn()).rejects.toThrow('cancelado');
    expect(web.signInWithCredential).not.toHaveBeenCalled();
  });

  it('sem ID token, recusa em vez de entrar sem credencial', async () => {
    native.signInWithGoogle.mockResolvedValue({ credential: {} });
    await expect(googleSignIn()).rejects.toThrow('credencial');
  });

  it('sair também sai do SDK nativo', async () => {
    native.signOut.mockResolvedValue(undefined);
    web.signOut.mockResolvedValue(undefined);
    await logout();
    expect(native.signOut).toHaveBeenCalled();
    expect(web.signOut).toHaveBeenCalled();
  });

  it('na web continua usando o popup', async () => {
    platform.native = false;
    web.signInWithPopup.mockResolvedValue({ user: { uid: 'w1' } });
    await expect(googleSignIn()).resolves.toEqual({ uid: 'w1' });
    expect(native.signInWithGoogle).not.toHaveBeenCalled();
  });
});
