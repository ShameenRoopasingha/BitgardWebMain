import { NextResponse } from "next/server";
import { z } from "zod";
import { createBlogPost, getBlogPosts } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const createBlogSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z.string().trim().min(1).max(220),
  excerpt: z.string().trim().min(1).max(1000),
  content: z.string().trim().min(1).max(50000),
  coverImage: z.string().trim().max(500).optional(),
  author: z.string().trim().min(1).max(120),
  tags: z.array(z.string().trim().min(1)).default([]),
  isPublished: z.boolean().optional(),
});

export async function GET() {
  try {
    const posts = await getBlogPosts();
    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load blog posts");
  }
}

export async function POST(request: Request) {
  try {
    const parsed = await parseJsonBody(request, createBlogSchema);
    if (!parsed.ok) return parsed.response;
    const created = await createBlogPost(parsed.data);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, "Failed to create blog post");
  }
}
