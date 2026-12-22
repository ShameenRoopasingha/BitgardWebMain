import { NextResponse } from "next/server";
import { getDashboardStats, getRecentActivity } from "@/lib/actions";
import { apiErrorResponse } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [stats, recentActivity] = await Promise.all([
      getDashboardStats(),
      getRecentActivity(),
    ]);
    return NextResponse.json(
      { success: true, data: { stats, recentActivity } },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return apiErrorResponse(error, "Failed to load dashboard");
  }
}
