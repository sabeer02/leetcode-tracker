import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { seedConsolidatedRoadmapForUser } from "@/lib/seed-roadmap";

export const dynamic = "force-dynamic";

export async function POST() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await seedConsolidatedRoadmapForUser(prisma, user.id);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Failed to seed consolidated roadmap:", error);
    return NextResponse.json(
      { error: "Failed to seed roadmap" },
      { status: 500 }
    );
  }
}
