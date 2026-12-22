import { NextResponse } from "next/server";
import { z } from "zod";
import { getSiteSettings, upsertSiteSettings } from "@/lib/actions";
import { apiErrorResponse, parseJsonBody } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const settingsSchema = z.object({
  siteName: z.string().trim().min(1).max(120).optional(),
  tagline: z.string().trim().min(1).max(200).optional(),
  email: z.string().trim().max(254).nullable().optional(),
  phone: z.string().trim().max(60).nullable().optional(),
  address: z.string().trim().max(300).nullable().optional(),
  socialFacebook: z.string().trim().max(300).nullable().optional(),
  socialTwitter: z.string().trim().max(300).nullable().optional(),
  socialLinkedin: z.string().trim().max(300).nullable().optional(),
  socialGithub: z.string().trim().max(300).nullable().optional(),
  socialInstagram: z.string().trim().max(300).nullable().optional(),
  metaTitle: z.string().trim().max(160).nullable().optional(),
  metaDescription: z.string().trim().max(320).nullable().optional(),
  favicon: z.string().trim().max(500).nullable().optional(),
  logo: z.string().trim().max(500).nullable().optional(),
  logoDark: z.string().trim().max(500).nullable().optional(),
});

export async function GET() {
  try {
    const settings = await getSiteSettings();
    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    return apiErrorResponse(error, "Failed to load settings");
  }
}

export async function PUT(request: Request) {
  try {
    const parsed = await parseJsonBody(request, settingsSchema);
    if (!parsed.ok) return parsed.response;
    const updated = await upsertSiteSettings(parsed.data);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to save settings");
  }
}
