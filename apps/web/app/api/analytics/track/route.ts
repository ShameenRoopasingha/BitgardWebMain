import { NextRequest, NextResponse } from "next/server";
import { checkDistributedRateLimit, prisma } from "@bitgard/database";
import { Prisma } from "@prisma/client";
import { z } from "zod";

const BOT_USER_AGENT_REGEX =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|curl|wget|python-requests/i;

const trackItemSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("pageview"),
    visitorId: z.string().trim().min(6).max(80),
    sessionId: z.string().trim().min(6).max(80),
    path: z.string().trim().min(1).max(500),
    referrer: z.string().trim().max(1000).optional().nullable(),
  }),
  z.object({
    type: z.literal("event"),
    visitorId: z.string().trim().min(6).max(80),
    sessionId: z.string().trim().min(6).max(80),
    eventType: z.enum([
      "SERVICE_CLICK",
      "SERVICE_INQUIRY",
      "CHECKOUT_STARTED",
      "PRODUCT_CTA",
    ]),
    targetName: z.string().trim().max(160).optional().nullable(),
    path: z.string().trim().min(1).max(500).optional().default("/"),
    metadata: z.record(z.string(), z.unknown()).optional().nullable(),
  }),
]);

const trackPayloadSchema = z.union([
  trackItemSchema,
  z.object({
    events: z.array(trackItemSchema).min(1).max(25),
  }),
]);

function detectDeviceType(userAgent: string): "mobile" | "tablet" | "desktop" {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    return "tablet";
  }
  if (/mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split("?")[0]?.split("#")[0]?.trim() || "/";
  if (!cleaned.startsWith("/")) return `/${cleaned}`;
  return cleaned.length > 1 ? cleaned.replace(/\/+$/, "") : "/";
}

function normalizeReferrer(rawReferrer: string | null | undefined, host: string | null): string | null {
  if (!rawReferrer) return null;
  try {
    const parsed = new URL(rawReferrer);
    if (host && parsed.host.toLowerCase() === host.toLowerCase()) {
      return null; // Ignore internal navigation as referrer
    }
    return parsed.hostname.replace(/^www\./i, "").slice(0, 200);
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const userAgent = request.headers.get("user-agent") || "";
    if (!userAgent || BOT_USER_AGENT_REGEX.test(userAgent)) {
      return NextResponse.json({ success: true, ignored: true }, { status: 202 });
    }

    const ip =
      request.headers.get("x-real-ip")?.trim() ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    // Never fall back to Postgres rate_limit_buckets for high-volume public analytics
    const { limited } = await checkDistributedRateLimit(`analytics:${ip}`, 120, 60 * 1000, {
      allowDbFallback: false,
    });
    if (limited) {
      return NextResponse.json({ success: false, error: "Rate limited" }, { status: 429 });
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = trackPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
    }

    const items = "events" in parsed.data ? parsed.data.events : [parsed.data];
    const countryRaw =
      request.headers.get("x-vercel-ip-country")?.trim() ||
      request.headers.get("cf-ipcountry")?.trim() ||
      null;
    const country = countryRaw && countryRaw !== "XX" ? countryRaw.slice(0, 8) : null;
    const host = request.headers.get("host");
    const deviceType = detectDeviceType(userAgent);
    const trimmedUa = userAgent.slice(0, 300);

    const pageViews: Prisma.PageViewCreateManyInput[] = [];
    const analyticsEvents: Prisma.AnalyticsEventCreateManyInput[] = [];

    for (const item of items) {
      if (item.type === "pageview") {
        pageViews.push({
          visitorId: item.visitorId,
          sessionId: item.sessionId,
          path: normalizePath(item.path),
          referrer: normalizeReferrer(item.referrer, host),
          userAgent: trimmedUa,
          deviceType,
          country,
        });
      } else {
        analyticsEvents.push({
          visitorId: item.visitorId,
          sessionId: item.sessionId,
          eventType: item.eventType,
          targetName: item.targetName?.trim() || null,
          path: normalizePath(item.path),
          metadata: item.metadata ? (item.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
        });
      }
    }

    const writes: Promise<unknown>[] = [];
    if (pageViews.length > 0) {
      writes.push(prisma.pageView.createMany({ data: pageViews }));
    }
    if (analyticsEvents.length > 0) {
      writes.push(prisma.analyticsEvent.createMany({ data: analyticsEvents }));
    }
    await Promise.all(writes);

    return NextResponse.json({ success: true, ingested: items.length }, { status: 201 });
  } catch (error) {
    console.error("Analytics track error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
