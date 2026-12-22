import { prisma } from "./db";
import { requireCmsAdmin } from "./auth";

export type AnalyticsRange = "7d" | "30d" | "90d" | "all";

export interface AnalyticsDailyPoint {
  date: string;
  pageViews: number;
  uniqueVisitors: number;
  serviceEvents: number;
}

export interface AnalyticsTopPage {
  path: string;
  views: number;
  uniqueVisitors: number;
}

export interface AnalyticsTopService {
  name: string;
  clicks: number;
  inquiries: number;
  total: number;
}

export interface AnalyticsDeviceStat {
  device: string;
  count: number;
  percent: number;
}

export interface AnalyticsReferrerStat {
  referrer: string;
  visits: number;
}

export interface AnalyticsRecentEvent {
  id: string;
  kind: "pageview" | "event" | "inquiry" | "subscription";
  label: string;
  detail: string;
  createdAt: string;
}

export interface WebsiteAnalyticsPayload {
  range: AnalyticsRange;
  generatedAt: string;
  summary: {
    uniqueVisitors: number;
    totalPageViews: number;
    liveVisitors: number;
    todayVisitors: number;
    todayPageViews: number;
    serviceCtaClicks: number;
    serviceInquiries: number;
    checkoutsStarted: number;
    convertedInquiries: number;
    activeSubscriptions: number;
    totalServicesTaken: number;
    visitorToInquiryRate: number;
    visitorToServiceRate: number;
  };
  dailyTrend: AnalyticsDailyPoint[];
  topPages: AnalyticsTopPage[];
  topServices: AnalyticsTopService[];
  devices: AnalyticsDeviceStat[];
  referrers: AnalyticsReferrerStat[];
  recentEvents: AnalyticsRecentEvent[];
}

export function parseAnalyticsRange(raw?: string | null): AnalyticsRange {
  if (raw === "7d" || raw === "30d" || raw === "90d" || raw === "all") {
    return raw;
  }
  return "30d";
}

function resolveRangeStart(range: AnalyticsRange): Date | null {
  if (range === "all") return null;
  const days = range === "7d" ? 7 : range === "90d" ? 90 : 30;
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  return start;
}

function formatIsoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function getWebsiteAnalytics(range: AnalyticsRange = "30d"): Promise<WebsiteAnalyticsPayload> {
  await requireCmsAdmin();

  const now = new Date();
  const rangeStart = resolveRangeStart(range);
  const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
  const startOfToday = new Date(now);
  startOfToday.setUTCHours(0, 0, 0, 0);

  const dateFilter = rangeStart ? { gte: rangeStart } : undefined;

  // Run sequentially to stay well within Supabase session pooler limits (1 connection)
  const pageViews = await prisma.pageView.findMany({
    where: dateFilter ? { createdAt: dateFilter } : undefined,
    select: {
      id: true,
      visitorId: true,
      path: true,
      referrer: true,
      deviceType: true,
      country: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const analyticsEvents = await prisma.analyticsEvent.findMany({
    where: dateFilter ? { createdAt: dateFilter } : undefined,
    select: {
      id: true,
      visitorId: true,
      eventType: true,
      targetName: true,
      path: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const countRows = await prisma.$queryRaw<
    Array<{
      liveVisitors: number;
      todayPageViews: number;
      todayVisitors: number;
      inquiriesInRange: number;
      convertedInquiriesInRange: number;
      activeSubscriptionsInRange: number;
    }>
  >`
    SELECT
      (SELECT COUNT(DISTINCT "visitorId")::int FROM "PageView" WHERE "createdAt" >= ${fiveMinutesAgo}) AS "liveVisitors",
      (SELECT COUNT(*)::int FROM "PageView" WHERE "createdAt" >= ${startOfToday}) AS "todayPageViews",
      (SELECT COUNT(DISTINCT "visitorId")::int FROM "PageView" WHERE "createdAt" >= ${startOfToday}) AS "todayVisitors",
      (SELECT COUNT(*)::int FROM "ContactSubmission" WHERE (${rangeStart}::timestamptz IS NULL OR "createdAt" >= ${rangeStart})) AS "inquiriesInRange",
      (SELECT COUNT(*)::int FROM "ContactSubmission" WHERE "serviceTaken" = true AND (${rangeStart}::timestamptz IS NULL OR "createdAt" >= ${rangeStart})) AS "convertedInquiriesInRange",
      (SELECT COUNT(*)::int FROM "VigilSubscription" WHERE "status" IN ('TRIALING', 'ACTIVE', 'LIFETIME') AND (${rangeStart}::timestamptz IS NULL OR "createdAt" >= ${rangeStart})) AS "activeSubscriptionsInRange"
  `;

  const counts = countRows[0] ?? {
    liveVisitors: 0,
    todayPageViews: 0,
    todayVisitors: 0,
    inquiriesInRange: 0,
    convertedInquiriesInRange: 0,
    activeSubscriptionsInRange: 0,
  };

  const recentInquiries = await prisma.contactSubmission.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      subject: true,
      serviceTaken: true,
      serviceName: true,
      createdAt: true,
    },
  });

  const recentSubscriptions = await prisma.vigilSubscription.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      companyName: true,
      tier: true,
      status: true,
      createdAt: true,
    },
  });

  const liveVisitorsCount = counts.liveVisitors;
  const todayPageViews = counts.todayPageViews;
  const todayVisitorsCount = counts.todayVisitors;
  const inquiriesInRange = counts.inquiriesInRange;
  const convertedInquiriesInRange = counts.convertedInquiriesInRange;
  const activeSubscriptionsInRange = counts.activeSubscriptionsInRange;

  // Unique visitors & summary counters
  const uniqueVisitorSet = new Set<string>();
  const pageMap = new Map<string, { views: number; visitors: Set<string> }>();
  const deviceMap = new Map<string, number>();
  const referrerMap = new Map<string, number>();
  const dayMap = new Map<string, { pageViews: number; visitors: Set<string>; serviceEvents: number }>();

  // Pre-seed days for fixed ranges so chart has continuous dates
  if (rangeStart) {
    const cursor = new Date(rangeStart);
    while (cursor <= now) {
      dayMap.set(formatIsoDay(cursor), {
        pageViews: 0,
        visitors: new Set<string>(),
        serviceEvents: 0,
      });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
  }

  for (const pv of pageViews) {
    uniqueVisitorSet.add(pv.visitorId);

    const pageEntry = pageMap.get(pv.path) ?? { views: 0, visitors: new Set<string>() };
    pageEntry.views += 1;
    pageEntry.visitors.add(pv.visitorId);
    pageMap.set(pv.path, pageEntry);

    const dev = pv.deviceType || "desktop";
    deviceMap.set(dev, (deviceMap.get(dev) ?? 0) + 1);

    const ref = pv.referrer || "Direct";
    referrerMap.set(ref, (referrerMap.get(ref) ?? 0) + 1);

    const dayKey = formatIsoDay(pv.createdAt);
    const dayEntry = dayMap.get(dayKey) ?? {
      pageViews: 0,
      visitors: new Set<string>(),
      serviceEvents: 0,
    };
    dayEntry.pageViews += 1;
    dayEntry.visitors.add(pv.visitorId);
    dayMap.set(dayKey, dayEntry);
  }

  let serviceCtaClicks = 0;
  let checkoutsStarted = 0;
  const serviceTargetMap = new Map<string, { clicks: number; inquiries: number }>();

  for (const ev of analyticsEvents) {
    if (ev.eventType === "SERVICE_CLICK") {
      serviceCtaClicks += 1;
    } else if (ev.eventType === "CHECKOUT_STARTED") {
      checkoutsStarted += 1;
    }

    const dayKey = formatIsoDay(ev.createdAt);
    const dayEntry = dayMap.get(dayKey) ?? {
      pageViews: 0,
      visitors: new Set<string>(),
      serviceEvents: 0,
    };
    dayEntry.serviceEvents += 1;
    dayMap.set(dayKey, dayEntry);

    if (ev.targetName) {
      const target = serviceTargetMap.get(ev.targetName) ?? { clicks: 0, inquiries: 0 };
      if (ev.eventType === "SERVICE_INQUIRY") {
        target.inquiries += 1;
      } else {
        target.clicks += 1;
      }
      serviceTargetMap.set(ev.targetName, target);
    }
  }

  const uniqueVisitors = uniqueVisitorSet.size;
  const totalPageViews = pageViews.length;
  const totalServicesTaken = activeSubscriptionsInRange + convertedInquiriesInRange;
  const visitorToInquiryRate =
    uniqueVisitors > 0 ? Number(((inquiriesInRange / uniqueVisitors) * 100).toFixed(1)) : 0;
  const visitorToServiceRate =
    uniqueVisitors > 0 ? Number(((totalServicesTaken / uniqueVisitors) * 100).toFixed(1)) : 0;

  const dailyTrend: AnalyticsDailyPoint[] = Array.from(dayMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, entry]) => ({
      date,
      pageViews: entry.pageViews,
      uniqueVisitors: entry.visitors.size,
      serviceEvents: entry.serviceEvents,
    }));

  const topPages: AnalyticsTopPage[] = Array.from(pageMap.entries())
    .map(([path, entry]) => ({
      path,
      views: entry.views,
      uniqueVisitors: entry.visitors.size,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  const topServices: AnalyticsTopService[] = Array.from(serviceTargetMap.entries())
    .map(([name, entry]) => ({
      name,
      clicks: entry.clicks,
      inquiries: entry.inquiries,
      total: entry.clicks + entry.inquiries,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 8);

  const devices: AnalyticsDeviceStat[] = Array.from(deviceMap.entries())
    .map(([device, count]) => ({
      device,
      count,
      percent: totalPageViews > 0 ? Math.round((count / totalPageViews) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const referrers: AnalyticsReferrerStat[] = Array.from(referrerMap.entries())
    .map(([referrer, visits]) => ({ referrer, visits }))
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 8);

  const recentEvents: AnalyticsRecentEvent[] = [
    ...pageViews.slice(0, 8).map((pv) => ({
      id: `pv_${pv.id}`,
      kind: "pageview" as const,
      label: `Visited ${pv.path}`,
      detail: `${pv.deviceType}${pv.country ? ` · ${pv.country}` : ""}${pv.referrer ? ` · from ${pv.referrer}` : " · Direct"}`,
      createdAt: pv.createdAt.toISOString(),
    })),
    ...analyticsEvents.slice(0, 8).map((ev) => ({
      id: `ev_${ev.id}`,
      kind: "event" as const,
      label:
        ev.eventType === "SERVICE_CLICK"
          ? `Service CTA clicked`
          : ev.eventType === "CHECKOUT_STARTED"
          ? `Checkout started`
          : ev.eventType === "SERVICE_INQUIRY"
          ? `Service inquiry submitted`
          : `Product CTA clicked`,
      detail: ev.targetName ? `${ev.targetName} (${ev.path})` : ev.path,
      createdAt: ev.createdAt.toISOString(),
    })),
    ...recentInquiries.map((inq) => ({
      id: `inq_${inq.id}`,
      kind: "inquiry" as const,
      label: inq.serviceTaken ? `Service taken by ${inq.name}` : `Inquiry from ${inq.name}`,
      detail: inq.serviceName || inq.subject,
      createdAt: inq.createdAt.toISOString(),
    })),
    ...recentSubscriptions.map((sub) => ({
      id: `sub_${sub.id}`,
      kind: "subscription" as const,
      label: `Vigil ${sub.tier} (${sub.status})`,
      detail: sub.companyName,
      createdAt: sub.createdAt.toISOString(),
    })),
  ]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 15);

  return {
    range,
    generatedAt: now.toISOString(),
    summary: {
      uniqueVisitors,
      totalPageViews,
      liveVisitors: liveVisitorsCount,
      todayVisitors: todayVisitorsCount,
      todayPageViews,
      serviceCtaClicks,
      serviceInquiries: inquiriesInRange,
      checkoutsStarted,
      convertedInquiries: convertedInquiriesInRange,
      activeSubscriptions: activeSubscriptionsInRange,
      totalServicesTaken,
      visitorToInquiryRate,
      visitorToServiceRate,
    },
    dailyTrend,
    topPages,
    topServices,
    devices,
    referrers,
    recentEvents,
  };
}
