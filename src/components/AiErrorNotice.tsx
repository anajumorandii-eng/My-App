import React from 'react';
import { AI_AUTH_REQUIRED } from '../lib/aiMessages';
import { ConnectLink } from './ConnectLink';
import { cn } from '../lib/cn';

const ACTION = 'inline-flex min-h-11 items-center underline font-semibold text-[var(--text)] disabled:opacity-50';

/**
 * Falha da IA com a saída ao lado. Sem conta, repetir o pedido falharia igual:
 * a ação passa a ser conectar.
 */
export function AiErrorNotice({ message, onRetry, disabled, className }: { message: string | null; onRetry?: () => void; disabled?: boolean; className?: string }) {
  if (!message) return null;
  return (
    <div role="alert" className={cn('flex flex-wrap items-center gap-x-3 text-xs text-status-error', className)}>
      <span>{message}</span>
      {message === AI_AUTH_REQUIRED
        ? <ConnectLink className={ACTION}>Conectar conta</ConnectLink>
        : onRetry && <button type="button" onClick={onRetry} disabled={disabled} className={ACTION}>Tentar de novo</button>}
    </div>
  );
}
