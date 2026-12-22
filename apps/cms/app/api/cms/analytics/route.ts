import { NextRequest, NextResponse } from "next/server";
import { getWebsiteAnalytics, parseAnalyticsRange } from "@/lib/analytics";
import { apiErrorResponse } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const range = parseAnalyticsRange(request.nextUrl.searchParams.get("range"));
    const data = await getWebsiteAnalytics(range);
    return NextResponse.json(
      { success: true, data },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return apiErrorResponse(error, "Failed to load website analytics");
  }
}
