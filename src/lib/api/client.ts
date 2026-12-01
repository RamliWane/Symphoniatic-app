import { clearToken, getToken } from '@/lib/auth/session';
import type { ApiEnvelope } from '@/lib/api/types';

const DEFAULT_TIMEOUT_MS = 15_000;

export type ApiErrorKind = 'config' | 'network' | 'timeout' | 'http';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly body?: unknown;
  readonly originalError?: unknown;

  constructor(
    kind: ApiErrorKind,
    message: string,
    details: { status?: number; body?: unknown; originalError?: unknown } = {},
  ) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = details.status;
    this.body = details.body;
    this.originalError = details.originalError;
  }
}

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

/** Dipanggil setelah token dihapus karena server membalas 401. */
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiRequestOptions {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  /** Kirim header Authorization bila token tersedia. Default true. */
  auth?: boolean;
  signal?: AbortSignal;
  timeoutMs?: number;
}

function resolveBaseUrl(): string {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

  if (!baseUrl) {
    throw new ApiError(
      'config',
      'EXPO_PUBLIC_API_URL belum diatur. Tambahkan ke file .env.local sebelum menjalankan app.',
    );
  }

  return baseUrl.replace(/\/+$/, '');
}

function resolveApiOrigin(): string | null {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (!baseUrl) {
    return null;
  }

  return baseUrl.replace(/\/+$/, '').replace(/\/api\/v1$/, '');
}

/**
 * Mengubah path aset relatif dari BE (`/uploads/...`) menjadi URL absolut.
 * URL absolut dibiarkan apa adanya.
 */
export function resolveAssetUrl(path?: string): string | undefined {
  const value = path?.trim();
  if (!value) {
    return undefined;
  }

  if (/^https?:\/\//i.test(value) || value.startsWith('data:')) {
    return value;
  }

  const origin = resolveApiOrigin();
  if (!origin) {
    return value;
  }

  return `${origin}${value.startsWith('/') ? '' : '/'}${value}`;
}

async function readPayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  if (!text) {
    return null;
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return text;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function extractMessage(payload: unknown): string | null {
  if (typeof payload === 'string' && payload.trim()) {
    return payload.trim();
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;

    for (const key of ['message', 'error', 'detail']) {
      const value = record[key];
      if (typeof value === 'string' && value.trim()) {
        return value.trim();
      }
    }
  }

  return null;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const {
    method = 'GET',
    body,
    headers = {},
    auth = true,
    signal,
    timeoutMs = DEFAULT_TIMEOUT_MS,
  } = options;

  const url = path.startsWith('http')
    ? path
    : `${resolveBaseUrl()}${path.startsWith('/') ? path : `/${path}`}`;

  const controller = new AbortController();
  let timedOut = false;

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const abortFromCaller = () => controller.abort();
  signal?.addEventListener('abort', abortFromCaller);

  try {
    const token = auth ? await getToken() : null;
    const requestHeaders: Record<string, string> = {
      Accept: 'application/json',
      ...headers,
    };

    if (body !== undefined) {
      requestHeaders['Content-Type'] = 'application/json';
    }

    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }

    let response: Response;

    try {
      response = await fetch(url, {
        method,
        headers: requestHeaders,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (error) {
      if (timedOut) {
        throw new ApiError('timeout', 'Permintaan melebihi batas waktu.', {
          originalError: error,
        });
      }

      if (signal?.aborted) {
        throw error;
      }

      throw new ApiError('network', 'Tidak dapat terhubung ke server.', {
        originalError: error,
      });
    }

    if (response.status === 401) {
      await clearToken().catch(() => {});
      unauthorizedHandler?.();
    }

    const payload = await readPayload(response);

    if (!response.ok) {
      throw new ApiError(
        'http',
        extractMessage(payload) ?? `Permintaan gagal (${response.status}).`,
        { status: response.status, body: payload },
      );
    }

    return payload as T;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', abortFromCaller);
  }
}

/**
 * Memanggil endpoint yang memakai envelope `{ success, message, data }`
 * dan mengembalikan `data` saja. Error HTTP tetap dilempar oleh apiRequest.
 */
export async function apiData<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const envelope = await apiRequest<ApiEnvelope<T>>(path, options);

  if (!envelope || typeof envelope !== 'object' || typeof envelope.success !== 'boolean') {
    throw new ApiError('http', 'Response server tidak sesuai format yang diharapkan.');
  }

  if (!envelope.success) {
    throw new ApiError('http', envelope.message || 'Permintaan gagal.', {
      body: envelope,
    });
  }

  return envelope.data as T;
}
