import type { ApiCredentialRequest, ApiCredentialRequestResult } from './api-credentials-section';
import { messagesFor } from './locale';
import { requestMessages } from './messages/request';
import { getCsrfToken } from './webauthn-utils';

/** What to say when the server refuses without saying why, and the locale for the shared errors. */
interface RequestWords {
  text: { forbidden: string; notFound: string; failed: string };
  locale: string;
}

export type CredentialResult<T> = { ok: true; status: number; data: T } | { ok: false; status: number; message: string };

export async function credentialRequest<T = unknown>(
  method: 'GET' | 'POST' | 'DELETE',
  url: string,
  body: object | undefined,
  words: RequestWords,
  csrfToken?: string,
  request?: ApiCredentialRequest,
): Promise<CredentialResult<T>> {
  if (request !== undefined) {
    let result: ApiCredentialRequestResult;
    try {
      result = await request(method, url, body);
    } catch {
      return { ok: false, status: 0, message: messagesFor(requestMessages, words.locale).unreachable };
    }

    return result.ok ? { ok: true, status: result.status, data: unwrapData<T>(result.payload) } : result;
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(method !== 'GET' ? { 'X-CSRF-TOKEN': getCsrfToken(csrfToken) } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    return { ok: false, status: 0, message: messagesFor(requestMessages, words.locale).unreachable };
  }

  const payload: unknown = await response.json().catch(() => null);
  if (response.ok) {
    return { ok: true, status: response.status, data: unwrapData<T>(payload) };
  }

  return { ok: false, status: response.status, message: refusalMessage(response.status, payload, words) };
}

function unwrapData<T>(payload: unknown): T {
  return typeof payload === 'object' && payload !== null && 'data' in payload ? (payload as { data: T }).data : (payload as T);
}

function refusalMessage(status: number, payload: unknown, { text, locale }: RequestWords): string {
  // Before the payload: the framework's own text for these tells nobody what to do.
  if (status === 401 || status === 419) {
    return messagesFor(requestMessages, locale).sessionExpired;
  }
  if (typeof payload === 'object' && payload !== null) {
    const errors = (payload as { errors?: Record<string, unknown> }).errors;
    if (errors && typeof errors === 'object') {
      const first = Object.values(errors)[0];
      if (Array.isArray(first) && typeof first[0] === 'string') {
        return first[0];
      }
    }
    const message = (payload as { message?: unknown }).message;
    if (typeof message === 'string' && message !== '') {
      return message;
    }
  }
  if (status === 403) {
    return text.forbidden;
  }
  if (status === 404) {
    return text.notFound;
  }

  return text.failed;
}
