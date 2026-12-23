import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { AI_AUTH_REQUIRED, AI_UNAVAILABLE } from '../lib/aiMessages';
import { AiErrorNotice } from './AiErrorNotice';
import { DemoNotice } from './DemoNotice';

const auth = vi.hoisted(() => ({ user: null as { uid: string } | null, loading: false }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => auth }));

const open = (node: React.ReactNode) => render(<MemoryRouter>{node}</MemoryRouter>);

it('avisa quem está sem conta e leva a Conexões', () => {
  Object.assign(auth, { user: null, loading: false });
  open(<DemoNotice example="A fila abaixo é um exemplo." />);
  expect(screen.getByText(/A fila abaixo é um exemplo/)).toBeInTheDocument();
  expect(screen.getByRole('link')).toHaveAttribute('href', '/conexoes');
});

it.each([[{ user: { uid: 'ana' }, loading: false }], [{ user: null, loading: true }]])('não aparece com conta nem durante a restauração da sessão', state => {
  Object.assign(auth, state);
  const { container } = open(<DemoNotice />);
  expect(container).toBeEmptyDOMElement();
});

it('falha da IA oferece repetir; falta de conta oferece conectar', () => {
  const retry = vi.fn();
  const { rerender } = open(<AiErrorNotice message={AI_UNAVAILABLE} onRetry={retry} />);
  screen.getByRole('button', { name: 'Tentar de novo' }).click();
  expect(retry).toHaveBeenCalledOnce();
  rerender(<MemoryRouter><AiErrorNotice message={AI_AUTH_REQUIRED} onRetry={retry} /></MemoryRouter>);
  expect(screen.queryByRole('button')).toBeNull();
  expect(screen.getByRole('link', { name: 'Conectar conta' })).toBeInTheDocument();
});
