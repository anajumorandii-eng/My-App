// As imagens de questões (227 MB) e de flashcards (200 MB) não cabem no pacote
// do app de loja: a Apple limita o download por rede celular a 200 MB. No app
// nativo elas continuam no servidor, e os caminhos '/question-media/...' e
// '/flashcard-media/...' — gravados dentro dos dados, não só no código — são
// reescritos para o endereço absoluto ao carregar. Na web a base é vazia e
// nada muda.
const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};
const base = (env.VITE_MEDIA_BASE_URL ?? env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

export const REMOTE_MEDIA_DIRS = ['question-media', 'flashcard-media'] as const;

const pattern = new RegExp(`(^|["'(=\\s])/(${REMOTE_MEDIA_DIRS.join('|')})/`, 'g');

export function rewriteMediaPaths(text: string, mediaBase: string = base): string {
  const clean = mediaBase.replace(/\/+$/, '');
  if (!clean) return text;
  return text.replace(pattern, (_match, before: string, dir: string) => `${before}${clean}/${dir}/`);
}

export function mediaUrl(path: string, mediaBase: string = base): string {
  return rewriteMediaPaths(path, mediaBase);
}

export function rewriteMediaInData<T>(data: T, mediaBase: string = base): T {
  if (!mediaBase) return data;
  return JSON.parse(rewriteMediaPaths(JSON.stringify(data), mediaBase)) as T;
}
