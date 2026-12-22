import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteService, toggleServiceStatus, updateService } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

const patchServiceSchema = z.object({
  action: z.enum(["toggle", "update"]).optional(),
  name: z.string().trim().min(1).max(120).optional(),
  slug: z.string().trim().min(1).max(140).optional(),
  description: z.string().trim().min(1).max(5000).optional(),
  icon: z.string().trim().min(1).max(80).optional(),
  features: z.array(z.string().trim().min(1)).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsed = await parseJsonBody(request, patchServiceSchema);
    if (!parsed.ok) return parsed.response;

    if (parsed.data.action === "toggle") {
      const updated = await toggleServiceStatus(id);
      return NextResponse.json({ success: true, data: updated });
    }

    const { action: _action, ...fields } = parsed.data;
    const updated = await updateService(id, fields);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to update service");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteService(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error, "Failed to delete service");
  }
}
