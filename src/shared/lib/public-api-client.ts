const API_BASE_URL =
  process.env.API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  'http://localhost:3000';

type PublicApiClientOptions = Omit<RequestInit, 'headers'> & {
  headers?: HeadersInit;
};

async function parseResponseBody(response: Response): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return undefined;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function publicApiClient<T>(
  path: string,
  options: PublicApiClientOptions = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  headers.set('Accept', 'application/json');

  if (options.body && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    cache: options.cache ?? 'no-store',
  });

  const body = await parseResponseBody(response);

  if (!response.ok) {
    throw new PublicApiError(response.status, body);
  }

  return body as T;
}
export class PublicApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(`Public API request failed: ${status}`);
    this.name = 'PublicApiError';
  }
}
