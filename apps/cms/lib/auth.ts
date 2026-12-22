import { cache } from "react";
import { cookies, headers } from "next/headers";
import { prisma } from "./db";
import { CMS_SESSION_COOKIE, verifyCmsSessionToken, type CmsAdminRole } from "./session";

export interface AuthenticatedCmsAdmin {
  id: string;
  email: string;
  name: string;
  role: CmsAdminRole;
}

function extractBearerToken(authorizationHeader: string | null): string | null {
  if (!authorizationHeader) return null;
  const match = authorizationHeader.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || null;
}

/**
 * Resolves the currently authenticated CMS Admin from either an
 * `Authorization: Bearer <token>` header (used by the mobile app) or the
 * signed HttpOnly cookie (used by the web CMS), and verifies the account in PostgreSQL.
 * Wrapped in React `cache()` so multiple calls in one request execute at most 1 DB query.
 */
export const getCmsSession = cache(async (): Promise<AuthenticatedCmsAdmin | null> => {
  const headerStore = await headers();
  const bearerToken = extractBearerToken(headerStore.get("authorization"));
  const cookieStore = await cookies();
  const token = bearerToken || cookieStore.get(CMS_SESSION_COOKIE)?.value;
  const parsed = await verifyCmsSessionToken(token);
  if (!parsed) return null;

  const admin = await prisma.admin.findUnique({
    where: { id: parsed.id },
    select: { id: true, email: true, name: true, role: true, tokenVersion: true },
  });

  if (!admin) return null;

  if (typeof parsed.tokenVersion === "number" && admin.tokenVersion !== parsed.tokenVersion) {
    return null;
  }

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role as CmsAdminRole,
  };
});

export async function requireCmsAdmin(): Promise<AuthenticatedCmsAdmin> {
  const admin = await getCmsSession();
  if (!admin) {
    throw new Error("Unauthorized: CMS authentication required");
  }
  return admin;
}

export async function requireCmsSuperAdmin(): Promise<AuthenticatedCmsAdmin> {
  const admin = await requireCmsAdmin();
  if (admin.role !== "SUPER_ADMIN") {
    throw new Error("Forbidden: SUPER_ADMIN role required");
  }
  return admin;
}
