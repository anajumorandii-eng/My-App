import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import Obras from './Obras';

const auth = vi.hoisted(() => ({ user: { uid: 'ana' } as { uid: string } | null, loading: false }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => auth }));
const catalog = vi.hoisted(() => vi.fn());
const profileState: { targetExamYear?: string } = {};
vi.mock('../hooks/useUserProfile', () => ({
  useUserProfile: () => ({ profile: { targetExams: [], targetUniversities: [], ...profileState } }),
}));
vi.mock('../components/LiteraryStudyMethod', () => ({ LiteraryStudyMethod: () => null }));
vi.mock('../lib/literaryCatalog', () => ({
  getLiteraryWorks: async () => { catalog(); return [
    { id: 'nebulosas', slug: 'nebulosas', title: 'Nebulosas', author: 'Narcisa Amália', genre: 'poesia', language: 'pt-BR' },
    { id: 'caminho-de-pedras', slug: 'caminho-de-pedras', title: 'Caminho de Pedras', author: 'Rachel de Queiroz', genre: 'romance', language: 'pt-BR' },
    { id: 'dom-casmurro', slug: 'dom-casmurro', title: 'Dom Casmurro', author: 'Machado de Assis', genre: 'romance', language: 'pt-BR' },
  ]; },
  getAllExamRequirements: async () => {
    const req = (workId: string, examCycle: string) => ({ id: `${workId}-${examCycle}`, workId, board: 'FUVEST', examCycle, officialListUrl: 'https://x', officiallyVerifiedAt: '2026-12-14', requiredScope: 'obra completa', active: true });
    return {
      nebulosas: [req('nebulosas', '2027'), req('nebulosas', '2029')],
      'caminho-de-pedras': [req('caminho-de-pedras', '2027')],
      'dom-casmurro': [req('dom-casmurro', '2029')],
    };
  },
}));

function renderObras() {
  return render(<MemoryRouter><Obras /></MemoryRouter>);
}

describe('Obras por ciclo', () => {
  it('abre no ano do Perfil e mostra só as obras daquele ciclo', async () => {
    profileState.targetExamYear = '2029';
    renderObras();
    expect(await screen.findByText('Dom Casmurro')).toBeInTheDocument();
    expect(screen.getByText('Nebulosas')).toBeInTheDocument();
    expect(screen.queryByText('Caminho de Pedras')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ciclo 2029');
  });

  it('trocar o ano na tela mostra a lista daquele ciclo', async () => {
    profileState.targetExamYear = '2029';
    renderObras();
    await screen.findByText('Dom Casmurro');
    fireEvent.click(screen.getByRole('button', { name: /Vestibular 2027/ }));
    expect(screen.getByText('Caminho de Pedras')).toBeInTheDocument();
    expect(screen.queryByText('Dom Casmurro')).toBeNull();
  });
});

describe('Obras sem conta', () => {
  it('explica o que há na tela e não consulta o Firestore', () => {
    auth.user = null;
    catalog.mockClear();
    renderObras();
    expect(catalog).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Conectar conta' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver obras obrigatórias' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
    auth.user = { uid: 'ana' };
  });
});
