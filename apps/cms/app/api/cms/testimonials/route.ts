import { NextResponse } from "next/server";
import { z } from "zod";
import { createTestimonial, getTestimonials } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const createTestimonialSchema = z.object({
  clientName: z.string().trim().min(1).max(120),
  clientTitle: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(120),
  content: z.string().trim().min(1).max(3000),
  image: z.string().trim().max(500).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    const testimonials = await getTestimonials();
    return NextResponse.json({ success: true, data: testimonials });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load testimonials");
  }
}

export async function POST(request: Request) {
  try {
    const parsed = await parseJsonBody(request, createTestimonialSchema);
    if (!parsed.ok) return parsed.response;
    const created = await createTestimonial(parsed.data);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, "Failed to create testimonial");
  }
}
