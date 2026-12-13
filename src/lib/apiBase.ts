// Na web, cliente e API saem da mesma origem e o caminho relativo basta. No
// app de loja (Capacitor) a página roda em capacitor://localhost, e '/api/...'
// não chega a servidor nenhum: VITE_API_BASE_URL aponta para o Cloud Run.
// Toda chamada à API passa por aqui; o teste em apiBase.test.ts varre o código
// e falha se aparecer fetch('/api/...') sem passar por apiUrl.
const base = ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

export function apiUrl(path: string, apiBase: string = base): string {
  if (!path.startsWith('/api/') && path !== '/api') throw new Error(`apiUrl espera um caminho /api, recebeu ${path}`);
  return `${apiBase.replace(/\/+$/, '')}${path}`;
}
