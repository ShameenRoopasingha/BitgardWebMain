import { NextResponse, type NextRequest } from "next/server";
import { CMS_SESSION_COOKIE, verifyCmsSessionToken } from "./lib/session";

function buildCmsCsp(nonce: string, isProd: boolean = process.env.NODE_ENV === "production"): string {
  return [
    "default-src 'self'",
    isProd
      ? `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`
      : `script-src 'self' 'nonce-${nonce}' 'unsafe-inline' 'unsafe-eval'`,
    "style-src 'self' 'unsafe-inline' https:",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data: https:",
    "connect-src 'self' https:",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(isProd ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

function isProtectedCmsPath(pathname: string): boolean {
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/api/licenses" ||
    pathname.startsWith("/api/licenses/") ||
    pathname === "/api/upload" ||
    pathname === "/api/live-users"
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const nonce = btoa(crypto.randomUUID());
  const cspHeader = buildCmsCsp(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  if (isProtectedCmsPath(pathname)) {
    const token = request.cookies.get(CMS_SESSION_COOKIE)?.value;
    const session = await verifyCmsSessionToken(token);

    if (!session) {
      if (pathname.startsWith("/api/")) {
        const unauthJson = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        unauthJson.headers.set("Content-Security-Policy", cspHeader);
        return unauthJson;
      }
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      const redirectRes = NextResponse.redirect(loginUrl);
      redirectRes.headers.set("Content-Security-Policy", cspHeader);
      return redirectRes;
    }
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set("Content-Security-Policy", cspHeader);
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff|woff2|ico)$).*)",
  ],
};
