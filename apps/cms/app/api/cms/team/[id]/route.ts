import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteTeamMember, toggleTeamMemberStatus, updateTeamMember } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

const patchTeamSchema = z.object({
  action: z.enum(["toggle", "update"]).optional(),
  name: z.string().trim().min(1).max(120).optional(),
  position: z.string().trim().min(1).max(120).optional(),
  bio: z.string().trim().max(2000).optional(),
  image: z.string().trim().max(500).optional(),
  linkedin: z.string().trim().max(500).optional(),
  twitter: z.string().trim().max(500).optional(),
  github: z.string().trim().max(500).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsed = await parseJsonBody(request, patchTeamSchema);
    if (!parsed.ok) return parsed.response;

    if (parsed.data.action === "toggle") {
      const updated = await toggleTeamMemberStatus(id);
      return NextResponse.json({ success: true, data: updated });
    }

    const { action: _action, ...fields } = parsed.data;
    const updated = await updateTeamMember(id, fields);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to update team member");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteTeamMember(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error, "Failed to delete team member");
  }
}
