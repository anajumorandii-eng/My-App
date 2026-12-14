import { expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { createNotebook, encodePage } from '../lib/notebooks';

// Ordem das gravações na nuvem: é ela que o teste confere.
const writes: string[] = [];
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }));
vi.mock('../lib/firestore', () => ({ db: {} }));
vi.mock('../lib/notebookAssets', () => ({
  getLocalAsset: vi.fn(async (_uid: string, id: string) => `data:image/webp;base64,${id}`),
  putLocalAsset: vi.fn(async () => undefined),
  deleteLocalAsset: vi.fn(async () => undefined),
}));
vi.mock('firebase/firestore', () => ({
  collection: (_db: unknown, ...path: string[]) => path.join('/'),
  doc: (base: unknown, ...path: string[]) => [typeof base === 'string' ? base : '', ...path].filter(Boolean).join('/'),
  getDocs: vi.fn(async () => ({ docs: [] })),
  getDoc: vi.fn(async () => ({ exists: () => false })),
  deleteDoc: vi.fn(async () => undefined),
  setDoc: vi.fn(async (ref: string) => { writes.push(`asset:${ref}`); }),
  writeBatch: () => {
    const refs: string[] = [];
    return {
      set: (ref: string) => { refs.push(ref); },
      delete: (ref: string) => { refs.push(`-${ref}`); },
      commit: async () => { writes.push(...refs.map((r) => `page:${r}`)); },
    };
  },
}));

it('ao recuperar um caderno local, reenvia as imagens dele antes das páginas', async () => {
  // Sessão anterior: imagem importada e guardada no aparelho, fechada antes
  // do envio. A fila de imagens era só memória e se perdeu com a página.
  const nb = createNotebook({ title: 'Lista' });
  nb.pages[0] = { ...nb.pages[0], background: 'as_pdf1', images: [{ id: 'im_1', asset: 'as_foto', x: 10, y: 10, w: 100, h: 80 }] };
  localStorage.setItem('crivo-notebooks-v1:u1', JSON.stringify([{ ...nb, pages: nb.pages.map(encodePage) }]));
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { useNotebooks } = await import('./useNotebooks');
  renderHook(() => useNotebooks());
  await waitFor(() => expect(writes.some((w) => w.startsWith('page:'))).toBe(true), { timeout: 4000 });
  vi.useRealTimers();
  const firstPage = writes.findIndex((w) => w.startsWith('page:'));
  const assets = writes.slice(0, firstPage);
  expect(assets).toEqual(expect.arrayContaining([
    expect.stringContaining(`${nb.id}/assets/as_pdf1`),
    expect.stringContaining(`${nb.id}/assets/as_foto`),
  ]));
});
