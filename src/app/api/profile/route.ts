import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

export const dynamic = "force-dynamic";

const profileSchema = z.object({
  leetcodeUsername: z
    .string()
    .trim()
    .max(60)
    .regex(/^[a-zA-Z0-9_-]*$/, "Username can only contain letters, numbers, _ and -"),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    leetcodeUsername: user.leetcodeUsername ?? "",
    lastSyncedAt: user.lastSyncedAt,
  });
}

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      leetcodeUsername: parsed.data.leetcodeUsername || null,
    },
    select: {
      leetcodeUsername: true,
      lastSyncedAt: true,
    },
  });

  return NextResponse.json(updated);
}
