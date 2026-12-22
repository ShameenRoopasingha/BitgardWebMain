import { NextResponse } from "next/server";
import { getCmsSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getCmsSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const adminRecord = await prisma.admin.findUnique({
    where: { id: session.id },
    select: { mfaEnabled: true, mfaBackupCodes: true },
  });

  if (!adminRecord) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(
    {
      success: true,
      admin: {
        ...session,
        mfaEnabled: adminRecord.mfaEnabled,
        backupCodesRemaining: adminRecord.mfaBackupCodes?.length ?? 0,
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
