import { NextRequest, NextResponse } from "next/server";
import { RoadmapNodeType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ nodeId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { nodeId } = await context.params;
  const roadmap = await prisma.roadmap.findFirst({
    where: { userId: user.id, isDefault: true },
    select: { id: true },
  });
  if (!roadmap) {
    return NextResponse.json({ error: "Roadmap not found" }, { status: 404 });
  }

  await prisma.roadmapNode.deleteMany({
    where: {
      id: nodeId,
      roadmapId: roadmap.id,
      type: RoadmapNodeType.TOPIC,
    },
  });

  return NextResponse.json({ deleted: true });
}
