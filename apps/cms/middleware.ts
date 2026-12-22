import { NextResponse, type NextRequest } from "next/server";
import { CMS_SESSION_COOKIE, verifyCmsSessionToken } from "./lib/session";

function isProtectedCmsApiPath(pathname: string): boolean {
  return (
    pathname === "/api/cms" ||
    pathname.startsWith("/api/cms/") ||
    pathname === "/api/licenses" ||
    pathname.startsWith("/api/licenses/") ||
    pathname === "/api/upload" ||
    pathname === "/api/live-users"
  );
}

function getRequestSessionToken(request: NextRequest): string | undefined {
  const authHeader = request.headers.get("authorization");
  const bearerMatch = authHeader?.match(/^Bearer\s+(.+)$/i);
  if (bearerMatch?.[1]) {
    return bearerMatch[1].trim();
  }
  return request.cookies.get(CMS_SESSION_COOKIE)?.value;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Web CMS UI is disabled: only /api/* endpoints are served for the mobile app
  if (!pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "Not Found" },
      {
        status: 404,
        headers: {
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  if (isProtectedCmsApiPath(pathname)) {
    const token = getRequestSessionToken(request);
    const session = await verifyCmsSessionToken(token);

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        {
          status: 401,
          headers: {
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        }
      );
    }
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image).*)",
  ],
};
