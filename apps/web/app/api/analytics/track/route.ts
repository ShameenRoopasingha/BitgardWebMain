import { NextRequest, NextResponse } from "next/server";
import { checkDistributedRateLimit, prisma } from "@bitgard/database";
import { Prisma } from "@prisma/client";
import { z } from "zod";

const BOT_USER_AGENT_REGEX =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|curl|wget|python-requests/i;

const trackSchema = z.discriminatedUnion("type", [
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

    const { limited } = await checkDistributedRateLimit(`analytics:${ip}`, 120, 60 * 1000);
    if (limited) {
      return NextResponse.json({ success: false, error: "Rate limited" }, { status: 429 });
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = trackSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
    }

    const data = parsed.data;
    const country =
      request.headers.get("x-vercel-ip-country")?.trim() ||
      request.headers.get("cf-ipcountry")?.trim() ||
      null;

    if (data.type === "pageview") {
      const path = normalizePath(data.path);
      const referrer = normalizeReferrer(data.referrer, request.headers.get("host"));
      const deviceType = detectDeviceType(userAgent);

      await prisma.pageView.create({
        data: {
          visitorId: data.visitorId,
          sessionId: data.sessionId,
          path,
          referrer,
          userAgent: userAgent.slice(0, 300),
          deviceType,
          country: country && country !== "XX" ? country.slice(0, 8) : null,
        },
      });
    } else {
      await prisma.analyticsEvent.create({
        data: {
          visitorId: data.visitorId,
          sessionId: data.sessionId,
          eventType: data.eventType,
          targetName: data.targetName?.trim() || null,
          path: normalizePath(data.path),
          metadata: data.metadata ? (data.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
        },
      });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Analytics track error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
