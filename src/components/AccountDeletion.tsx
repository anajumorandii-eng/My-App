import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Panel } from './ui/Panel';
import { deleteAccount } from '../lib/accountDeletion';

const CONFIRM_WORD = 'EXCLUIR';

export function AccountDeletion({ onDeleted }: { onDeleted?: () => void }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setBusy(true);
    setError(null);
    try {
      await deleteAccount();
      onDeleted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível excluir a conta agora.');
      setBusy(false);
    }
  }

  return (
    <Panel subject="Matemática" className="ni-panel p-6 space-y-3">
      <div className="flex items-center">
        <Trash2 className="w-4 h-4 mr-2 text-[var(--text)]" aria-hidden />
        <h3 className="font-display font-medium text-xs text-[var(--text)]">Excluir conta</h3>
      </div>
      <p className="text-[11px] text-[var(--dim)]">
        Apaga seu progresso, resumos, caderno de erros, PDFs salvos e a conexão com o Google. Não dá para desfazer.
      </p>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line)] bg-[var(--surface2)] text-[var(--text)] hover:bg-[var(--surface)]"
        >
          Excluir minha conta
        </button>
      ) : (
        <div className="space-y-2">
          <label className="block text-xs text-[var(--text)]" htmlFor="account-delete-confirm">
            Para confirmar, digite {CONFIRM_WORD}
          </label>
          <input
            id="account-delete-confirm"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            autoComplete="off"
            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={confirm}
              disabled={busy || typed.trim().toUpperCase() !== CONFIRM_WORD}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50"
              style={{ backgroundColor: 'var(--action-primary)', color: 'var(--text-inverse)' }}
            >
              {busy ? 'Excluindo…' : 'Excluir definitivamente'}
            </button>
            <button
              type="button"
              onClick={() => { setOpen(false); setTyped(''); setError(null); }}
              disabled={busy}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line)] text-[var(--text)]"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="text-xs text-rose-500">{error}</p>}
    </Panel>
  );
}
