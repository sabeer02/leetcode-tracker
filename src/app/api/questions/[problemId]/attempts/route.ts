import { NextRequest, NextResponse } from "next/server";
import { AttemptOutcome, ProblemStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { computeNextReviewDate } from "@/lib/seed-roadmap";
import { computeAttemptConfidence } from "@/lib/confidence";

export const dynamic = "force-dynamic";

const attemptSchema = z.object({
  outcome: z.enum(["SOLVED", "PARTIAL", "FAILED"]),
  confidenceScore: z.number().int().min(1).max(5).optional(),
  durationMinutes: z.coerce.number().int().min(1).max(600).optional(),
  timeComplexity: z.string().trim().max(60).optional(),
  spaceComplexity: z.string().trim().max(60).optional(),
  takeaways: z.string().trim().max(4000).optional(),
});

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ problemId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { problemId } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = attemptSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;
  const now = new Date();
  const nextStatus: ProblemStatus =
    data.outcome === "SOLVED" ? "SOLVED" : "ATTEMPTED";

  const problem = await prisma.problem.findUnique({
    where: { id: problemId },
    select: { difficulty: true },
  });

  // Ensure UserProblem exists first
  const existing = await prisma.userProblem.upsert({
    where: {
      userId_problemId: {
        userId: user.id,
        problemId,
      },
    },
    update: {},
    create: {
      userId: user.id,
      problemId,
      status: nextStatus,
      confidenceScore: 3,
      attemptCount: 0,
    },
  });

  const autoCalc = computeAttemptConfidence({
    outcome: data.outcome as AttemptOutcome,
    difficulty: problem?.difficulty ?? "MEDIUM",
    durationMinutes: data.durationMinutes ?? null,
    priorAttemptCount: existing.attemptCount,
  });

  const resolvedConfidence = data.confidenceScore ?? autoCalc.score;
  const nextReviewAt = computeNextReviewDate(resolvedConfidence, now);

  const [attemptLog, updatedUserProblem] = await prisma.$transaction([
    prisma.attemptLog.create({
      data: {
        userProblemId: existing.id,
        attemptedAt: now,
        outcome: data.outcome as AttemptOutcome,
        durationMinutes: data.durationMinutes ?? null,
        timeComplexity: data.timeComplexity || null,
        spaceComplexity: data.spaceComplexity || null,
        takeaways: data.takeaways || null,
      },
    }),
    prisma.userProblem.update({
      where: { id: existing.id },
      data: {
        status: existing.status === "SOLVED" && nextStatus === "ATTEMPTED" ? "SOLVED" : nextStatus,
        confidenceScore: resolvedConfidence,
        attemptCount: { increment: 1 },
        timeComplexity: data.timeComplexity || existing.timeComplexity,
        spaceComplexity: data.spaceComplexity || existing.spaceComplexity,
        lastAttemptedAt: now,
        nextReviewAt,
      },
      include: {
        attemptLogs: {
          orderBy: { attemptedAt: "desc" },
          take: 20,
        },
      },
    }),
  ]);

  return NextResponse.json(
    {
      attemptLog,
      userProblem: updatedUserProblem,
      autoConfidence: autoCalc,
    },
    { status: 201 }
  );
}
