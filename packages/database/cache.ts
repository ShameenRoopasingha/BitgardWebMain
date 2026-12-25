/**
 * Lightweight distributed JSON cache backed by Upstash Redis REST API.
 * Gracefully degrades to direct computation when UPSTASH_REDIS_REST_URL /
 * UPSTASH_REDIS_REST_TOKEN are unset or unreachable, and is bypassed in tests.
 */

function getRedisConfig(): { url: string; token: string } | null {
  if (process.env.NODE_ENV === "test") return null;
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL)
    ?.trim()
    .replace(/\/+$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)?.trim();
  if (!url || !token) return null;
  return { url, token };
}

export function isDistributedCacheEnabled(): boolean {
  return getRedisConfig() !== null;
}

export async function getCacheJson<T>(key: string): Promise<T | null> {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  try {
    const res = await fetch(`${cfg.url}/get/${encodeURIComponent(`bg_cache:${key}`)}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${cfg.token}` },
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (typeof data?.result !== "string" || !data.result) return null;
    return JSON.parse(data.result) as T;
  } catch {
    return null;
  }
}

export async function setCacheJson(
  key: string,
  value: unknown,
  ttlSeconds: number
): Promise<boolean> {
  const cfg = getRedisConfig();
  if (!cfg) return false;

  const safeTtl = Math.max(1, Math.floor(ttlSeconds));
  try {
    const serialized = JSON.stringify(value);
    const res = await fetch(`${cfg.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([["SET", `bg_cache:${key}`, serialized, "EX", String(safeTtl)]]),
      signal: AbortSignal.timeout(1500),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteCacheKeys(...keys: string[]): Promise<void> {
  const cfg = getRedisConfig();
  if (!cfg || keys.length === 0) return;

  try {
    const prefixed = keys.map((k) => `bg_cache:${k}`);
    await fetch(`${cfg.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([["DEL", ...prefixed]]),
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    // Non-blocking invalidation fallback
  }
}

export async function withDistributedCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = await getCacheJson<T>(key);
  if (cached !== null) return cached;

  const fresh = await fetcher();
  if (fresh !== undefined && fresh !== null) {
    void setCacheJson(key, fresh, ttlSeconds);
  }
  return fresh;
}
