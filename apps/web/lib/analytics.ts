"use client";

const VISITOR_STORAGE_KEY = "bitgard_visitor_id";
const SESSION_STORAGE_KEY = "bitgard_session_id";

function generateId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, "")}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

export function getVisitorIdentity(): { visitorId: string; sessionId: string } {
  if (typeof window === "undefined") {
    return { visitorId: "srv_unknown", sessionId: "ses_unknown" };
  }

  let visitorId = "";
  let sessionId = "";

  try {
    visitorId = window.localStorage.getItem(VISITOR_STORAGE_KEY) || "";
    if (!visitorId) {
      visitorId = generateId("vis");
      window.localStorage.setItem(VISITOR_STORAGE_KEY, visitorId);
    }
  } catch {
    visitorId = generateId("vis");
  }

  try {
    sessionId = window.sessionStorage.getItem(SESSION_STORAGE_KEY) || "";
    if (!sessionId) {
      sessionId = generateId("ses");
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
    }
  } catch {
    sessionId = generateId("ses");
  }

  return { visitorId, sessionId };
}

function sendPayload(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify(payload);

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/analytics/track", blob)) {
        return;
      }
    }
  } catch {
    // Fallback to fetch below
  }

  void fetch("/api/analytics/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export function trackPageView(path: string) {
  const { visitorId, sessionId } = getVisitorIdentity();
  sendPayload({
    type: "pageview",
    visitorId,
    sessionId,
    path,
    referrer: typeof document !== "undefined" ? document.referrer || null : null,
  });
}

export type TrackableEventType =
  | "SERVICE_CLICK"
  | "SERVICE_INQUIRY"
  | "CHECKOUT_STARTED"
  | "PRODUCT_CTA";

export function trackAnalyticsEvent(
  eventType: TrackableEventType,
  targetName?: string,
  metadata?: Record<string, unknown>
) {
  const { visitorId, sessionId } = getVisitorIdentity();
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  sendPayload({
    type: "event",
    visitorId,
    sessionId,
    eventType,
    targetName: targetName || null,
    path,
    metadata: metadata || null,
  });
}
