import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteBlogPost, toggleBlogPostPublish, updateBlogPost } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

const patchBlogSchema = z.object({
  action: z.enum(["toggle", "update"]).optional(),
  title: z.string().trim().min(1).max(200).optional(),
  slug: z.string().trim().min(1).max(220).optional(),
  excerpt: z.string().trim().min(1).max(1000).optional(),
  content: z.string().trim().min(1).max(50000).optional(),
  coverImage: z.string().trim().max(500).optional(),
  author: z.string().trim().min(1).max(120).optional(),
  tags: z.array(z.string().trim().min(1)).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsed = await parseJsonBody(request, patchBlogSchema);
    if (!parsed.ok) return parsed.response;

    if (parsed.data.action === "toggle") {
      const updated = await toggleBlogPostPublish(id);
      return NextResponse.json({ success: true, data: updated });
    }

    const { action: _action, ...fields } = parsed.data;
    const updated = await updateBlogPost(id, fields);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to update blog post");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteBlogPost(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error, "Failed to delete blog post");
  }
}
