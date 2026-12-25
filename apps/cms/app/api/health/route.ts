import { NextResponse } from "next/server";
import {
  checkDistributedRateLimit,
  isDistributedCacheEnabled,
  prisma,
} from "@bitgard/database";

export const dynamic = "force-dynamic";

type CheckStatus = "healthy" | "degraded" | "unconfigured";

const HEALTH_CACHE_MS = 5000;
let lastCheckedAt = 0;
let cachedDbStatus: "healthy" | "degraded" = "healthy";
let cachedRedisStatus: CheckStatus = "unconfigured";

async function pingRedis(): Promise<CheckStatus> {
  if (!isDistributedCacheEnabled()) return "unconfigured";
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL)
    ?.trim()
    .replace(/\/+$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)?.trim();
  if (!url || !token) return "unconfigured";

  try {
    const res = await fetch(`${url}/ping`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(1500),
    });
    return res.ok ? "healthy" : "degraded";
  } catch {
    return "degraded";
  }
}

export async function GET(request: Request) {
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  const { limited } = await checkDistributedRateLimit(`cms-health:${ip}`, 120, 60 * 1000, {
    allowDbFallback: false,
  });
  if (limited) {
    return NextResponse.json(
      { service: "bitgard-cms-api", status: "rate_limited" },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  const now = Date.now();
  if (now - lastCheckedAt > HEALTH_CACHE_MS) {
    const [dbOk, redisStatus] = await Promise.all([
      prisma.$queryRaw`SELECT 1`
        .then(() => true)
        .catch(() => false),
      pingRedis(),
    ]);

    cachedDbStatus = dbOk ? "healthy" : "degraded";
    cachedRedisStatus = redisStatus;
    lastCheckedAt = now;
  }

  const overallStatus = cachedDbStatus === "healthy" ? "healthy" : "degraded";

  return NextResponse.json(
    {
      service: "bitgard-cms-api",
      status: overallStatus,
      timestamp: new Date().toISOString(),
      checks: {
        database: cachedDbStatus,
        cache: cachedRedisStatus,
      },
    },
    {
      status: overallStatus === "healthy" ? 200 : 503,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}
