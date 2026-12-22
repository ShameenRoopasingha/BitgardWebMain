"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/analytics";

export function VisitorTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<{ path: string; at: number }>({ path: "", at: 0 });

  useEffect(() => {
    if (!pathname) return;

    const now = Date.now();
    // Avoid duplicate fires on React StrictMode double-mount within 2 seconds
    if (
      lastTrackedRef.current.path === pathname &&
      now - lastTrackedRef.current.at < 2000
    ) {
      return;
    }

    lastTrackedRef.current = { path: pathname, at: now };
    trackPageView(pathname);
  }, [pathname]);

  return null;
}

export default VisitorTracker;
