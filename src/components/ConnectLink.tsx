import React from 'react';
import { Link, useInRouterContext } from 'react-router-dom';

/** Leva à tela onde a conta é conectada. */
export function ConnectLink({ children = 'Conecte sua conta Google', className = 'underline font-semibold text-[var(--text)]' }: { children?: React.ReactNode; className?: string }) {
  // Algumas telas também são renderizadas fora do roteador (Questões trata a
  // localização como opcional); ali um Link derrubaria a tela.
  return useInRouterContext()
    ? <Link to="/conexoes" className={className}>{children}</Link>
    : <a href="/conexoes" className={className}>{children}</a>;
}
