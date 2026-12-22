import { NextResponse } from "next/server";
import { z } from "zod";
import { createService, getServices } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const createServiceSchema = z.object({
  name: z.string().trim().min(1).max(120),
  slug: z.string().trim().min(1).max(140),
  description: z.string().trim().min(1).max(5000),
  icon: z.string().trim().min(1).max(80).default("FiCode"),
  features: z.array(z.string().trim().min(1)).default([]),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    const services = await getServices();
    return NextResponse.json({ success: true, data: services });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load services");
  }
}

export async function POST(request: Request) {
  try {
    const parsed = await parseJsonBody(request, createServiceSchema);
    if (!parsed.ok) return parsed.response;
    const created = await createService(parsed.data);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, "Failed to create service");
  }
}
