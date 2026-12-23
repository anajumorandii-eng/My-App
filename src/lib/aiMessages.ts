// Módulo à parte, sem dependências: os componentes precisam reconhecer a falta
// de conta, e importar aiClient só para comparar um texto traria o Firebase junto.
export const AI_AUTH_REQUIRED = 'Entre na sua conta para usar a IA.';
export const AI_UNAVAILABLE = 'A IA está fora do ar agora. Tente de novo em alguns minutos.';
export const AI_OFFLINE = 'Não foi possível falar com a IA. Confira sua internet e tente de novo.';

// Falhas do nosso lado. O texto do servidor aqui cita o provedor ("retornou JSON
// inválido"), o que não ajuda quem estuda.
const INTERNAL_CODES = new Set(['AI_GENERATION_FAILED', 'AI_UNAVAILABLE']);

/**
 * Com o serviço fora do ar quem responde é a infraestrutura, em HTML ou em JSON
 * de outro formato ({ error: { code, message } }): sem esta triagem a tela
 * mostraria "[object Object]" ou o texto em inglês do balanceador.
 */
export function aiFailureMessage(status: number, error: unknown, code?: string): string {
  const text = typeof error === 'string' ? error.trim() : '';
  if (status >= 500 && (!code || INTERNAL_CODES.has(code))) return AI_UNAVAILABLE;
  if (text) return text;
  if (status === 401 || status === 403) return AI_AUTH_REQUIRED;
  if (status === 429) return 'Muitos pedidos à IA em pouco tempo. Aguarde um pouco e tente de novo.';
  return status >= 500 ? AI_UNAVAILABLE : 'Não foi possível obter uma resposta da IA. Tente de novo.';
}

/** fetch sem rede lança TypeError com texto do navegador, em inglês. */
export function isNetworkErrorText(message: string): boolean {
  return /failed to fetch|load failed|networkerror|network request failed/i.test(message);
}
