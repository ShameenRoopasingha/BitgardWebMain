import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteTestimonial,
  toggleTestimonialStatus,
  updateTestimonial,
} from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

const patchTestimonialSchema = z.object({
  action: z.enum(["toggle", "update"]).optional(),
  clientName: z.string().trim().min(1).max(120).optional(),
  clientTitle: z.string().trim().min(1).max(120).optional(),
  company: z.string().trim().min(1).max(120).optional(),
  content: z.string().trim().min(1).max(3000).optional(),
  image: z.string().trim().max(500).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsed = await parseJsonBody(request, patchTestimonialSchema);
    if (!parsed.ok) return parsed.response;

    if (parsed.data.action === "toggle") {
      const updated = await toggleTestimonialStatus(id);
      return NextResponse.json({ success: true, data: updated });
    }

    const { action: _action, ...fields } = parsed.data;
    const updated = await updateTestimonial(id, fields);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to update testimonial");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteTestimonial(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error, "Failed to delete testimonial");
  }
}
