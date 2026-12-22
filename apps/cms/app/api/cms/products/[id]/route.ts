import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteProduct, toggleProductStatus, updateProduct } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

const patchProductSchema = z.object({
  action: z.enum(["toggle", "update"]).optional(),
  name: z.string().trim().min(1).max(120).optional(),
  slug: z.string().trim().min(1).max(140).optional(),
  tagline: z.string().trim().min(1).max(200).optional(),
  description: z.string().trim().min(1).max(5000).optional(),
  icon: z.string().trim().min(1).max(80).optional(),
  features: z.array(z.string().trim().min(1)).optional(),
  image: z.string().trim().max(500).optional(),
  demoUrl: z.string().trim().max(500).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsed = await parseJsonBody(request, patchProductSchema);
    if (!parsed.ok) return parsed.response;

    if (parsed.data.action === "toggle") {
      const updated = await toggleProductStatus(id);
      return NextResponse.json({ success: true, data: updated });
    }

    const { action: _action, ...fields } = parsed.data;
    const updated = await updateProduct(id, fields);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to update product");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error, "Failed to delete product");
  }
}
