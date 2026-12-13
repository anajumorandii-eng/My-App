import type { RequestHandler } from 'express';

/**
 * O app de loja (Capacitor) roda com origem própria — capacitor://localhost
 * no iOS, https://localhost no Android — e chama a API do Cloud Run por
 * endereço absoluto. Sem CORS, o navegador do aparelho bloqueia toda chamada.
 *
 * A lista é fechada de propósito: liberar qualquer origem deixaria outro site
 * usar a cota de IA de quem estiver logada. A web continua sem CORS, porque
 * serve cliente e API na mesma origem.
 */
export const DEFAULT_NATIVE_ORIGINS = ['capacitor://localhost', 'https://localhost'];

export function parseAllowedOrigins(value: string | undefined): string[] {
  const extra = (value ?? '').split(',').map((origin) => origin.trim()).filter(Boolean);
  return [...new Set([...DEFAULT_NATIVE_ORIGINS, ...extra])];
}

export function nativeCors(allowed: readonly string[]): RequestHandler {
  const origins = new Set(allowed);
  return (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && origins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      res.setHeader('Access-Control-Max-Age', '600');
      if (req.method === 'OPTIONS') return res.status(204).end();
    }
    next();
  };
}
