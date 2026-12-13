import { authHeaders, logout } from './auth';
import { apiUrl } from './apiBase';

/**
 * Apaga a conta no servidor (dados, arquivos e login) e depois o que ficou
 * neste aparelho. Sem limpar o localStorage, o progresso local reapareceria na
 * próxima conta aberta neste navegador, como se fosse dela.
 */
export async function deleteAccount(): Promise<void> {
  const response = await fetch(apiUrl('/api/account'), {
    method: 'DELETE',
    headers: { ...(await authHeaders()), 'Content-Type': 'application/json' },
    body: JSON.stringify({ confirm: 'EXCLUIR' }),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(typeof body.error === 'string' ? body.error : 'Não foi possível excluir a conta agora.');
  }
  try { localStorage.clear(); } catch { /* modo privado sem storage */ }
  await logout().catch(() => undefined);
}
