import { NextResponse } from "next/server";
import {
  deleteContactSubmission,
  markContactAsRead,
  toggleContactServiceTaken,
} from "@/lib/actions";
import { apiErrorResponse } from "@/lib/api-utils";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const action = typeof body?.action === "string" ? body.action : "markRead";

    if (action === "toggleServiceTaken") {
      const serviceName =
        typeof body?.serviceName === "string" ? body.serviceName : undefined;
      const updated = await toggleContactServiceTaken(id, serviceName);
      return NextResponse.json({ success: true, data: updated });
    }

    const updated = await markContactAsRead(id);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return apiErrorResponse(error, "Failed to update contact submission");
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteContactSubmission(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return apiErrorResponse(error, "Failed to delete contact submission");
  }
}
