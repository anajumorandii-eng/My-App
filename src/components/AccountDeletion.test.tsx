import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

// Função comum em vez de vi.fn: o vi.fn registra a promessa rejeitada e o
// Vitest 4 a acusa como erro do teste mesmo quando o componente a captura.
let impl: () => Promise<void> = async () => undefined;
vi.mock('../lib/accountDeletion', () => ({ deleteAccount: () => impl() }));
import { AccountDeletion } from './AccountDeletion';

describe('AccountDeletion', () => {

  it('só libera a exclusão depois de digitar EXCLUIR', async () => {
    impl = async () => undefined;
    const onDeleted = vi.fn();
    render(<AccountDeletion onDeleted={onDeleted} />);
    fireEvent.click(screen.getByRole('button', { name: 'Excluir minha conta' }));
    const confirm = screen.getByRole('button', { name: 'Excluir definitivamente' });
    expect(confirm).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/digite EXCLUIR/), { target: { value: 'excluir' } });
    expect(confirm).toBeEnabled();
    fireEvent.click(confirm);
    await waitFor(() => expect(onDeleted).toHaveBeenCalled());
  });

  it('mostra o erro do servidor e permite tentar de novo', async () => {
    impl = async () => { throw new Error('Não foi possível excluir a conta agora.'); };
    render(<AccountDeletion />);
    fireEvent.click(screen.getByRole('button', { name: 'Excluir minha conta' }));
    fireEvent.change(screen.getByLabelText(/digite EXCLUIR/), { target: { value: 'EXCLUIR' } });
    fireEvent.click(screen.getByRole('button', { name: 'Excluir definitivamente' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível excluir');
    expect(screen.getByRole('button', { name: 'Excluir definitivamente' })).toBeEnabled();
  });
});
