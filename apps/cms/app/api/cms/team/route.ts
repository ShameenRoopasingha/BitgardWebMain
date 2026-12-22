import { NextResponse } from "next/server";
import { z } from "zod";
import { createTeamMember, getTeamMembers } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const createTeamSchema = z.object({
  name: z.string().trim().min(1).max(120),
  position: z.string().trim().min(1).max(120),
  bio: z.string().trim().max(2000).optional(),
  image: z.string().trim().max(500).optional(),
  linkedin: z.string().trim().max(500).optional(),
  twitter: z.string().trim().max(500).optional(),
  github: z.string().trim().max(500).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    const team = await getTeamMembers();
    return NextResponse.json({ success: true, data: team });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load team members");
  }
}

export async function POST(request: Request) {
  try {
    const parsed = await parseJsonBody(request, createTeamSchema);
    if (!parsed.ok) return parsed.response;
    const created = await createTeamMember(parsed.data);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, "Failed to create team member");
  }
}
