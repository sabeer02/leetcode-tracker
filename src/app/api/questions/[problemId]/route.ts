import { NextRequest, NextResponse } from "next/server";
import { Difficulty, ProblemStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { computeNextReviewDate } from "@/lib/seed-roadmap";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  status: z.enum(["TODO", "ATTEMPTED", "SOLVED"]).optional(),
  confidenceScore: z.number().int().min(1).max(5).optional(),
  timeComplexity: z.string().trim().max(60).nullable().optional(),
  spaceComplexity: z.string().trim().max(60).nullable().optional(),
  notes: z.string().max(10000).nullable().optional(),
  nextReviewAt: z.string().datetime().nullable().optional(),
  // Optional edits to the underlying Problem details
  title: z.string().trim().min(1).max(200).optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
  whatItTeaches: z.string().trim().max(500).nullable().optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ problemId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { problemId } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  // Update Problem metadata if provided
  if (
    data.title !== undefined ||
    data.difficulty !== undefined ||
    data.whatItTeaches !== undefined
  ) {
    await prisma.problem.update({
      where: { id: problemId },
      data: {
        title: data.title,
        difficulty: data.difficulty as Difficulty | undefined,
        whatItTeaches: data.whatItTeaches,
      },
    });
  }

  // Determine nextReviewAt if confidenceScore changed and explicit nextReviewAt not provided
  let nextReviewAtUpdate: Date | null | undefined = undefined;
  if (data.nextReviewAt !== undefined) {
    nextReviewAtUpdate = data.nextReviewAt ? new Date(data.nextReviewAt) : null;
  } else if (data.confidenceScore !== undefined && data.status !== "TODO") {
    nextReviewAtUpdate = computeNextReviewDate(data.confidenceScore);
  }

  const updated = await prisma.userProblem.upsert({
    where: {
      userId_problemId: {
        userId: user.id,
        problemId,
      },
    },
    update: {
      status: data.status as ProblemStatus | undefined,
      confidenceScore: data.confidenceScore,
      timeComplexity: data.timeComplexity,
      spaceComplexity: data.spaceComplexity,
      notes: data.notes,
      nextReviewAt: nextReviewAtUpdate,
    },
    create: {
      userId: user.id,
      problemId,
      status: (data.status as ProblemStatus) ?? "TODO",
      confidenceScore: data.confidenceScore ?? 1,
      timeComplexity: data.timeComplexity ?? null,
      spaceComplexity: data.spaceComplexity ?? null,
      notes: data.notes ?? null,
      nextReviewAt: nextReviewAtUpdate ?? null,
    },
    include: {
      problem: true,
    },
  });

  return NextResponse.json({ item: updated });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ problemId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { problemId } = await context.params;

  // Remove user's roadmap nodes referencing this problem
  const userRoadmaps = await prisma.roadmap.findMany({
    where: { userId: user.id },
    select: { id: true },
  });
  const roadmapIds = userRoadmaps.map((r) => r.id);

  if (roadmapIds.length > 0) {
    await prisma.roadmapNode.deleteMany({
      where: {
        roadmapId: { in: roadmapIds },
        problemId,
      },
    });
  }

  // Remove user's tracking record (cascades AttemptLogs)
  await prisma.userProblem.deleteMany({
    where: {
      userId: user.id,
      problemId,
    },
  });

  return NextResponse.json({ deleted: true });
}
