/**
 * Internal fetch utility — timeout, error handling.
 * All API adapters use this. Never raw fetch.
 */
export class ApiError extends Error {
  constructor(public status: number, public source: string, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function apiFetch<T>(
  url: string,
  options?: RequestInit & { timeout?: number; source?: string },
): Promise<T> {
  const { timeout = 8000, source = 'unknown', ...init } = options ?? {};
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new ApiError(res.status, source, `${source} ${res.status} ${res.statusText}`);
    return res.json() as Promise<T>;
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof ApiError) throw err;
    if ((err as Error).name === 'AbortError') throw new ApiError(408, source, `${source} timed out`);
    throw new ApiError(0, source, `${source} network error: ${(err as Error).message}`);
  }
}
