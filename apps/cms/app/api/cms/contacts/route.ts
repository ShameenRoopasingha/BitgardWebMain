import { NextResponse } from "next/server";
import { getContactSubmissions } from "@/lib/actions";
import { apiErrorResponse } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const contacts = await getContactSubmissions();
    return NextResponse.json({ success: true, data: contacts });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load contacts");
  }
}
