import { NextResponse } from "next/server";
import type { z } from "zod";

export function apiErrorResponse(error: unknown, fallback = "Request failed") {
  const message = error instanceof Error ? error.message : fallback;
  const status = message.startsWith("Unauthorized")
    ? 401
    : message.startsWith("Forbidden")
    ? 403
    : message.includes("not found")
    ? 404
    : 500;
  return NextResponse.json({ success: false, error: message }, { status });
}

export async function parseJsonBody<T>(
  request: Request,
  schema: z.ZodType<T>
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  const raw = await request.json().catch(() => null);
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message || "Invalid request payload",
        },
        { status: 400 }
      ),
    };
  }
  return { ok: true, data: parsed.data };
}
