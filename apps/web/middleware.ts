import { NextResponse } from "next/server";

function buildWebCsp(isProd: boolean = process.env.NODE_ENV === "production"): string {
  // Static/prerendered & edge-cached pages cannot receive per-request nonces in HTML.
  // Using 'self' 'unsafe-inline' https: allows Next.js hydration chunks and JSON-LD/inline
  // bootstrap scripts to execute while keeping object-src, frame-ancestors, and base-uri locked down.
  return [
    "default-src 'self'",
    isProd
      ? "script-src 'self' 'unsafe-inline' https:"
      : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:",
    "style-src 'self' 'unsafe-inline' https:",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data: https:",
    "connect-src 'self' https:",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self' https:",
    ...(isProd ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

export function middleware() {
  const cspHeader = buildWebCsp();
  const response = NextResponse.next();
  response.headers.set("Content-Security-Policy", cspHeader);
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff|woff2|ico)$).*)",
  ],
};
