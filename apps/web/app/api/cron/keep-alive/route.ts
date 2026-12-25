import { NextResponse } from "next/server";
import {
    prisma,
    pushSubscriptionSyncToVigil,
    timingSafeEqualStrings,
} from "@bitgard/database";

export const dynamic = "force-dynamic";

function parseRetentionDays(envKey: string, fallbackDays: number): number {
    const raw = Number(process.env[envKey]);
    if (Number.isFinite(raw) && raw >= 7 && raw <= 3650) {
        return Math.floor(raw);
    }
    return fallbackDays;
}

async function replayFailedVigilSyncs(limit = 25): Promise<{
    attempted: number;
    synced: number;
    failed: number;
}> {
    if (!process.env.VIGIL_SYNC_URL?.trim() || !process.env.BITGARD_SYNC_SECRET?.trim()) {
        return { attempted: 0, synced: 0, failed: 0 };
    }

    const pendingSubs = await prisma.vigilSubscription.findMany({
        where: {
            lastSyncStatus: { in: ["FAILED", "PENDING"] },
        },
        orderBy: { updatedAt: "asc" },
        take: limit,
    });

    let synced = 0;
    let failed = 0;

    for (const sub of pendingSubs) {
        const deliveryId = `retry_${sub.id}_${sub.updatedAt.getTime()}`;
        const pendingSetup =
            sub.status === "ACTIVE" || sub.status === "LIFETIME"
                ? await prisma.pendingCheckoutSetup.findFirst({
                      where: {
                          email: sub.email,
                          consumedAt: null,
                          expiresAt: { gt: new Date() },
                      },
                      orderBy: { createdAt: "desc" },
                  })
                : null;

        const result = await pushSubscriptionSyncToVigil({
            deliveryId,
            eventType: "cron.sync_retry",
            email: sub.email,
            companyName: sub.companyName,
            contactName: sub.contactName,
            phone: sub.phone,
            address: sub.address,
            country: sub.country,
            tier: sub.tier,
            billingCycle: sub.billingCycle,
            status: sub.status,
            source: sub.source,
            isLifetime: sub.status === "LIFETIME",
            licenseKey: sub.licenseKey,
            bitgardSubscriptionId: sub.id,
            currentPeriodStart: sub.currentPeriodStart?.toISOString() ?? null,
            currentPeriodEnd: sub.currentPeriodEnd?.toISOString() ?? null,
            note: sub.grantNote,
            initialAdminPasswordHash: pendingSetup?.passwordHash || undefined,
        });

        if (result.synced) {
            synced += 1;
            if (pendingSetup) {
                await prisma.pendingCheckoutSetup
                    .update({
                        where: { id: pendingSetup.id },
                        data: { consumedAt: new Date(), passwordHash: "" },
                    })
                    .catch(() => {});
            }
        } else {
            failed += 1;
        }

        await prisma.vigilSubscription
            .update({
                where: { id: sub.id },
                data: {
                    lastSyncedAt: result.synced ? new Date() : sub.lastSyncedAt,
                    lastSyncStatus: result.status,
                    lastSyncError: result.error || null,
                },
            })
            .catch(() => {});
    }

    return { attempted: pendingSubs.length, synced, failed };
}

async function pruneStaleRecords(): Promise<{
    rateLimitBuckets: number;
    pendingCheckouts: number;
    checkoutVerifications: number;
    pageViews: number;
    analyticsEvents: number;
}> {
    const now = new Date();
    const analyticsRetentionDays = parseRetentionDays("ANALYTICS_RETENTION_DAYS", 180);
    const analyticsCutoff = new Date(
        now.getTime() - analyticsRetentionDays * 24 * 60 * 60 * 1000
    );

    const [rlRes, pendingRes, otpRes, pvRes, evRes] = await Promise.all([
        prisma.rateLimitBucket.deleteMany({
            where: { resetAt: { lt: now } },
        }),
        prisma.pendingCheckoutSetup.deleteMany({
            where: { expiresAt: { lt: now } },
        }),
        prisma.checkoutEmailVerification.deleteMany({
            where: { expiresAt: { lt: now } },
        }),
        prisma.pageView.deleteMany({
            where: { createdAt: { lt: analyticsCutoff } },
        }),
        prisma.analyticsEvent.deleteMany({
            where: { createdAt: { lt: analyticsCutoff } },
        }),
    ]);

    return {
        rateLimitBuckets: rlRes.count,
        pendingCheckouts: pendingRes.count,
        checkoutVerifications: otpRes.count,
        pageViews: pvRes.count,
        analyticsEvents: evRes.count,
    };
}

export async function GET(request: Request) {
    const secret = process.env.CRON_SECRET?.trim();
    if (!secret) {
        return NextResponse.json(
            { error: "CRON_SECRET is not configured" },
            { status: 500 }
        );
    }

    const authHeader = request.headers.get("authorization") || "";
    const provided = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!provided || !timingSafeEqualStrings(provided, secret)) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await prisma.$queryRaw`SELECT 1`;

        const [syncReplay, pruned] = await Promise.all([
            replayFailedVigilSyncs(25).catch((err) => {
                console.error("Keep-Alive sync replay warning:", err);
                return { attempted: 0, synced: 0, failed: 0 };
            }),
            pruneStaleRecords().catch((err) => {
                console.error("Keep-Alive pruning warning:", err);
                return {
                    rateLimitBuckets: 0,
                    pendingCheckouts: 0,
                    checkoutVerifications: 0,
                    pageViews: 0,
                    analyticsEvents: 0,
                };
            }),
        ]);

        return NextResponse.json({
            success: true,
            message: "Database keep-alive and maintenance completed.",
            syncReplay,
            pruned,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error("Keep-Alive Ping Failed:", error);
        return NextResponse.json(
            { error: "Failed to ping database" },
            { status: 500 }
        );
    }
}
