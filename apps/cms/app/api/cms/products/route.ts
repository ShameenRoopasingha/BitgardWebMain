import { NextResponse } from "next/server";
import { z } from "zod";
import { createProduct, getProducts } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const createProductSchema = z.object({
  name: z.string().trim().min(1).max(120),
  slug: z.string().trim().min(1).max(140),
  tagline: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(5000),
  icon: z.string().trim().min(1).max(80).default("FiMonitor"),
  features: z.array(z.string().trim().min(1)).default([]),
  image: z.string().trim().max(500).optional(),
  demoUrl: z.string().trim().max(500).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load products");
  }
}

export async function POST(request: Request) {
  try {
    const parsed = await parseJsonBody(request, createProductSchema);
    if (!parsed.ok) return parsed.response;
    const created = await createProduct(parsed.data);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, "Failed to create product");
  }
}
