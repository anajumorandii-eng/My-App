import { beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Cadernos from './Cadernos';
import { NOTEBOOKS_KEY } from '../hooks/useNotebooks';
import { parseNotebooks } from '../lib/notebooks';

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }));
vi.mock('../lib/auth', () => ({ authHeaders: async () => ({ Authorization: 'Bearer t' }) }));
vi.mock('../lib/firestore', () => ({ db: {} }));
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => ({})), doc: vi.fn(() => ({})), getDoc: vi.fn(async () => ({ exists: () => false })),
  getDocs: vi.fn(async () => ({ docs: [] })), setDoc: vi.fn(async () => undefined), deleteDoc: vi.fn(async () => undefined),
  writeBatch: vi.fn(() => ({ set: vi.fn(), delete: vi.fn(), commit: vi.fn(async () => undefined) })),
}));
vi.mock('../lib/notebookMedia', () => ({
  PDF_PAGE_LIMIT: 60, pdfFileToAssets: vi.fn(),
  imageFileToAsset: vi.fn(async () => ({ data: 'data:image/webp;base64,CAPA', w: 1100, h: 1650 })),
}));

const PNG = 'data:image/png;base64,iVBORw0KGgo=';
let posts: unknown[] = [];

beforeEach(() => {
  localStorage.clear();
  posts = [];
  vi.stubGlobal('fetch', vi.fn(async (url: string, options?: RequestInit) => {
    if (url.startsWith('data:')) return { blob: async () => new Blob(['png'], { type: 'image/png' }) } as unknown as Response;
    if (options?.method === 'POST') { posts.push(JSON.parse(String(options.body))); return Response.json({ dataUrl: PNG }); }
    return Response.json({ enabled: true });
  }));
});

it('a capa do caderno é ilustrada pelo serviço das capas de PDF, com matéria e título', async () => {
  render(<Cadernos />);
  fireEvent.click(screen.getByRole('button', { name: 'Novo' }));
  fireEvent.click(screen.getByRole('menuitem', { name: /Novo caderno/ }));
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Genética mendeliana' } });
  fireEvent.change(screen.getByLabelText('Matéria'), { target: { value: 'Biologia' } });
  fireEvent.click(screen.getByRole('tab', { name: /Capa/ }));
  expect(await screen.findByRole('switch', { name: /Gerar ilustração para “Genética mendeliana”/ })).toBeChecked();
  fireEvent.click(screen.getByRole('button', { name: 'Criar e abrir' }));
  await waitFor(() => expect(posts).toHaveLength(1));
  expect(posts[0]).toMatchObject({ subject: 'Biologia', topic: 'Genética mendeliana' });
  // O servidor só aceita edição em formato UUID (validateCoverContext); o id
  // do caderno (nb_…) dava 400 em toda capa pedida.
  expect((posts[0] as { edition?: string }).edition).toMatch(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i);
  await waitFor(() => {
    const nb = parseNotebooks(JSON.parse(localStorage.getItem(`${NOTEBOOKS_KEY}:u1`) ?? '[]'))[0];
    expect(nb?.coverArt).toMatch(/^as_/);
  });
});
