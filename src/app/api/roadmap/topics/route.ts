import { NextRequest, NextResponse } from "next/server";
import { RoadmapNodeType } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

export const dynamic = "force-dynamic";

const createTopicSchema = z.object({
  label: z.string().trim().min(1).max(120),
  track: z.string().trim().min(1).max(80).default("Custom"),
  positionX: z.number().optional(),
  positionY: z.number().optional(),
});

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let roadmap = await prisma.roadmap.findFirst({
    where: { userId: user.id, isDefault: true },
  });
  if (!roadmap) {
    roadmap = await prisma.roadmap.create({
      data: { userId: user.id, name: "My LeetCode Roadmap", isDefault: true },
    });
  }

  const body = await request.json().catch(() => null);
  const parsed = createTopicSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const maxOrder = await prisma.roadmapNode.aggregate({
    where: { roadmapId: roadmap.id, type: RoadmapNodeType.TOPIC },
    _max: { orderIndex: true },
  });
  const nextOrder = (maxOrder._max.orderIndex ?? 0) + 1;

  const node = await prisma.roadmapNode.create({
    data: {
      roadmapId: roadmap.id,
      type: RoadmapNodeType.TOPIC,
      label: parsed.data.label,
      track: parsed.data.track,
      orderIndex: nextOrder,
      positionX: parsed.data.positionX ?? 120,
      positionY: parsed.data.positionY ?? nextOrder * 40,
    },
  });

  return NextResponse.json({ topic: node }, { status: 201 });
}
