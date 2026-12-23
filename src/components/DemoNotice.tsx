import React from 'react';
import { CloudOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ConnectLink } from './ConnectLink';
import { cn } from '../lib/cn';

/** Marca, junto do número, um dado que não é da pessoa. */
export function ExampleBadge({ className }: { className?: string }) {
  return (
    <span className={cn('inline-block shrink-0 rounded border border-current px-1.5 py-px text-[10px] font-semibold leading-tight text-[var(--text)]', className)}>
      Exemplo
    </span>
  );
}

/**
 * Aviso único de quem navega sem conta. Cada tela tinha a sua redação, sem link.
 *
 * Quem decide é a conta, não `isPersisted`: esse sinal também é falso enquanto a
 * conta carrega ou quando a leitura falha, e o aviso pedia para conectar a quem
 * já estava conectado. Enquanto a sessão é restaurada, não se afirma nada.
 *
 * `example` diz quais números da tela são de exemplo.
 */
export function DemoNotice({ example, className }: { example?: string; className?: string }) {
  const { user, loading } = useAuth();
  if (user || loading) return null;
  return (
    <p className={cn('flex items-start text-xs leading-relaxed text-[var(--dim)] mb-3', className)}>
      <CloudOff className="w-3.5 h-3.5 mr-1.5 mt-0.5 shrink-0" aria-hidden="true" />
      <span>
        <strong className="text-[var(--text)]">Modo demonstração.</strong>{' '}
        {example && <>{example} </>}
        <ConnectLink /> para salvar seu progresso.
      </span>
    </p>
  );
}
