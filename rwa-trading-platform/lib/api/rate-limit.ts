interface Store { count: number; resetTime: number; }
const store = new Map<string, Store>();
setInterval(() => { const now = Date.now(); store.forEach((v,k) => { if (v.resetTime < now) store.delete(k); }); }, 300_000);

interface Options { max: number; windowMs: number; }

export async function rateLimit(
  req:  { headers: { get: (k: string) => string | null } },
  opts: Options = { max: 60, windowMs: 60_000 },
): Promise<{ success: boolean; remaining: number; reset: number }> {
  const ip  = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? req.headers.get('x-real-ip') ?? 'unknown';
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || entry.resetTime < now) {
    store.set(ip, { count: 1, resetTime: now + opts.windowMs });
    return { success: true, remaining: opts.max - 1, reset: now + opts.windowMs };
  }
  entry.count++;
  if (entry.count > opts.max) return { success: false, remaining: 0, reset: entry.resetTime };
  return { success: true, remaining: opts.max - entry.count, reset: entry.resetTime };
}
