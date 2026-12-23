import { getFirebaseIdToken } from './auth';
import type { CourseId } from './courses';
import { apiUrl } from './apiBase';
import { AI_AUTH_REQUIRED, AI_OFFLINE, AI_UNAVAILABLE, aiFailureMessage } from './aiMessages';

// O curso do perfil vai em toda chamada à IA para o servidor adaptar o
// prompt (server/ai/course.ts). Fica num registro do módulo, preenchido por
// useUserProfile, porque as dezenas de chamadas não recebem o perfil.
let activeCourse: CourseId | undefined;

export function setAiCourse(course: CourseId | undefined): void {
  activeCourse = course;
}

function withCourse(payload: Record<string, unknown>): Record<string, unknown> {
  return activeCourse && payload.course === undefined ? { ...payload, course: activeCourse } : payload;
}

export interface AiTextResponse {
  serverSources?: import('./studySources').StudySource[];
  text: string;
  requestId?: string;
  provider?: string;
  model?: string;
  usage?: { promptTokens?: number; completionTokens?: number; totalTokens?: number };
  fallback?: boolean;
  cached?: boolean;
  evaluationCapture?: 'inactive' | 'saved' | 'failed';
}

interface AiErrorBody {
  /** Só é texto quando quem responde é o nosso servidor. */
  error?: unknown;
  code?: string;
  requestId?: string;
}

export class AiRequestError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly code?: string,
    readonly requestId?: string,
  ) {
    super(message);
    this.name = 'AiRequestError';
  }
}

const CLIENT_TIMEOUT_MS = 160_000;
// No streaming o limite é de silêncio entre pedaços, não da resposta inteira.
const STREAM_IDLE_TIMEOUT_MS = 45_000;

export async function requestAiText(
  endpoint: string,
  payload: Record<string, unknown>,
): Promise<AiTextResponse> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

  try {
    const idToken = await getFirebaseIdToken();
    if (!idToken) {
      throw new AiRequestError(AI_AUTH_REQUIRED, 401, 'AUTH_REQUIRED');
    }
    const response = await fetch(apiUrl(`/api/ai/${endpoint}`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}`, 'X-Crivo-Source': window.location?.pathname ?? '' },
      body: JSON.stringify(withCourse(payload)),
      signal: controller.signal,
    });

    const body = await response.json().catch(() => ({})) as AiTextResponse & AiErrorBody;
    if (body.evaluationCapture === 'failed') window.dispatchEvent?.(new Event('crivo-evaluation-capture-failed'));
    if (!response.ok) {
      throw new AiRequestError(
        aiFailureMessage(response.status, body.error, body.code),
        response.status,
        body.code,
        body.requestId,
      );
    }
    if (typeof body.text !== 'string' || body.text.trim().length === 0) {
      throw new AiRequestError('A IA retornou uma resposta vazia.', response.status, undefined, body.requestId);
    }
    return body;
  } catch (error) {
    if (error instanceof AiRequestError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new AiRequestError('A resposta demorou mais do que o esperado. Tente novamente.', 504, 'AI_CLIENT_TIMEOUT');
    }
    throw new AiRequestError(AI_OFFLINE);
  } finally {
    window.clearTimeout(timeout);
  }
}

interface StreamFrame {
  delta?: string;
  done?: boolean;
  text?: string;
  error?: string;
  code?: string;
  requestId?: string;
}

/**
 * Mesma rota do requestAiText, pedindo SSE. O texto chega em pedaços e cada um
 * é entregue a onDelta; no fim devolve a resposta completa, com o mesmo
 * formato do caminho JSON.
 *
 * A espera aqui era de até 2,5 minutos olhando um spinner, e um timeout jogava
 * fora tudo que já tinha sido gerado. Com o texto aparecendo enquanto é
 * escrito, a aluna começa a ler em segundos.
 */
export async function requestAiTextStream(
  endpoint: string,
  payload: Record<string, unknown>,
  onDelta: (delta: string) => void,
): Promise<AiTextResponse> {
  const controller = new AbortController();
  // O relógio reinicia a cada pedaço: o que não pode é o fluxo travar, não uma
  // resposta longa que está chegando normalmente.
  let timeout = 0;
  const rearmar = () => {
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => controller.abort(), STREAM_IDLE_TIMEOUT_MS);
  };

  try {
    const idToken = await getFirebaseIdToken();
    if (!idToken) throw new AiRequestError(AI_AUTH_REQUIRED, 401, 'AUTH_REQUIRED');

    rearmar();
    const response = await fetch(apiUrl(`/api/ai/${endpoint}`), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
        'X-Crivo-Source': window.location?.pathname ?? '',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(withCourse(payload)),
      signal: controller.signal,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({})) as AiErrorBody;
      throw new AiRequestError(aiFailureMessage(response.status, body.error, body.code), response.status, body.code, body.requestId);
    }
    if (!response.body) throw new AiRequestError('A resposta da IA veio vazia.');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let final: AiTextResponse | null = null;
    let receivedText = false;
    const consume = (raw: string) => {
      const data = raw.split(/\r?\n/).filter(line => line.startsWith('data:')).map(line => line.slice(5).trimStart()).join('\n');
      if (!data.trim() || data.trim() === '[DONE]') return;
      const frame = JSON.parse(data) as StreamFrame;
      if ((frame as AiTextResponse).evaluationCapture === 'failed') window.dispatchEvent?.(new Event('crivo-evaluation-capture-failed'));
      if (frame.error) throw new AiRequestError(aiFailureMessage(502, frame.error, frame.code), 502, frame.code, frame.requestId);
      if (frame.delta) {
        receivedText ||= Boolean(frame.delta.trim());
        onDelta(frame.delta);
      }
      if (frame.done && typeof frame.text === 'string') final = frame as AiTextResponse;
    };

    try {
      for (;;) {
        const { done, value } = await reader.read();
        buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
        if (!done) rearmar();
        let boundary = /\r?\n\r?\n/.exec(buffer);
        while (boundary) {
          consume(buffer.slice(0, boundary.index));
          buffer = buffer.slice(boundary.index + boundary[0].length);
          boundary = /\r?\n\r?\n/.exec(buffer);
        }
        if (done) {
          // A complete terminal JSON can arrive without the trailing separator.
          // Partial deltas alone still never certify a completed material.
          if (buffer.trim()) consume(buffer);
          break;
        }
      }
    } finally {
      reader.releaseLock();
    }

    const completed = final as AiTextResponse | null;
    if (!completed?.text.trim()) {
      throw receivedText
        ? new AiRequestError('O texto chegou, mas a transmissão terminou sem confirmar a conclusão. O texto recebido não foi confirmado como concluído. Tente novamente.', 502, 'AI_STREAM_INCOMPLETE')
        : new AiRequestError('A IA retornou uma resposta vazia.', 502, 'AI_EMPTY_RESPONSE');
    }
    return completed;
  } catch (error) {
    if (error instanceof AiRequestError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new AiRequestError('A resposta parou de chegar. Tente novamente.', 504, 'AI_CLIENT_TIMEOUT');
    }
    throw new AiRequestError(AI_OFFLINE);
  } finally {
    window.clearTimeout(timeout);
  }
}

export function aiErrorMessage(error: unknown): string {
  return error instanceof AiRequestError ? error.message : AI_UNAVAILABLE;
}
