import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { computeNextReviewDate, repairProblemUrlsFromCatalog } from "@/lib/seed-roadmap";
import { computeSyncConfidence } from "@/lib/confidence";

export const dynamic = "force-dynamic";

const extensionSyncSchema = z.object({
  username: z.string().trim().max(60).optional(),
  totalSolved: z.number().int().min(0).optional(),
  easySolved: z.number().int().min(0).optional(),
  mediumSolved: z.number().int().min(0).optional(),
  hardSolved: z.number().int().min(0).optional(),
  solvedIds: z.array(z.number().int().positive()),
  attemptedIds: z.array(z.number().int().positive()).optional().default([]),
});

function corsHeaders(request: NextRequest) {
  const origin = request.headers.get("origin") ?? "*";
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request) });
}

export async function POST(request: NextRequest) {
  const headers = corsHeaders(request);

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized. Sign into the dashboard first." },
      { status: 401, headers }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = extensionSyncSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid sync payload", details: parsed.error.flatten() },
      { status: 400, headers }
    );
  }

  const data = parsed.data;
  await repairProblemUrlsFromCatalog(prisma);

  // Resolve matching Problem IDs in the user's roadmap
  const solvedIdSet = new Set(data.solvedIds);
  const attemptedIdSet = new Set(
    data.attemptedIds.filter((id) => !solvedIdSet.has(id))
  );

  const userProblems = await prisma.userProblem.findMany({
    where: { userId: user.id },
    include: { problem: { select: { id: true, leetcodeId: true } } },
  });

  const toMarkSolved: string[] = [];
  const toMarkSolvedZeroAttempts: string[] = [];
  const toMarkAttempted: string[] = [];

  for (const up of userProblems) {
    const lcId = up.problem.leetcodeId;
    if (!lcId) continue;

    if (solvedIdSet.has(lcId)) {
      if (up.status !== "SOLVED") {
        if (up.attemptCount === 0) {
          toMarkSolvedZeroAttempts.push(up.id);
        } else {
          toMarkSolved.push(up.id);
        }
      }
    } else if (attemptedIdSet.has(lcId) && up.status === "TODO") {
      toMarkAttempted.push(up.id);
    }
  }

  const now = new Date();
  const defaultSolvedConfidence = computeSyncConfidence({ status: "SOLVED" }); // 3/5 baseline
  const defaultReviewAt = computeNextReviewDate(defaultSolvedConfidence, now);

  await prisma.$transaction([
    ...(toMarkSolvedZeroAttempts.length > 0
      ? [
          prisma.userProblem.updateMany({
            where: { id: { in: toMarkSolvedZeroAttempts } },
            data: {
              status: "SOLVED",
              confidenceScore: defaultSolvedConfidence,
              attemptCount: 1,
              lastAttemptedAt: now,
              nextReviewAt: defaultReviewAt,
            },
          }),
        ]
      : []),
    ...(toMarkSolved.length > 0
      ? [
          prisma.userProblem.updateMany({
            where: { id: { in: toMarkSolved } },
            data: {
              status: "SOLVED",
              confidenceScore: defaultSolvedConfidence,
              lastAttemptedAt: now,
              nextReviewAt: defaultReviewAt,
            },
          }),
        ]
      : []),
    ...(toMarkAttempted.length > 0
      ? [
          prisma.userProblem.updateMany({
            where: { id: { in: toMarkAttempted } },
            data: {
              status: "ATTEMPTED",
              confidenceScore: 1,
              attemptCount: 1,
              lastAttemptedAt: now,
              nextReviewAt: computeNextReviewDate(1, now),
            },
          }),
        ]
      : []),
    prisma.user.update({
      where: { id: user.id },
      data: {
        ...(data.username ? { leetcodeUsername: data.username } : {}),
        ...(typeof data.totalSolved === "number"
          ? { leetcodeTotalSolved: data.totalSolved }
          : {}),
        ...(typeof data.easySolved === "number"
          ? { leetcodeEasySolved: data.easySolved }
          : {}),
        ...(typeof data.mediumSolved === "number"
          ? { leetcodeMediumSolved: data.mediumSolved }
          : {}),
        ...(typeof data.hardSolved === "number"
          ? { leetcodeHardSolved: data.hardSolved }
          : {}),
        lastSyncedAt: now,
      },
    }),
  ]);

  const totalRoadmapSolved = await prisma.userProblem.count({
    where: { userId: user.id, status: "SOLVED" },
  });

  return NextResponse.json(
    {
      ok: true,
      username: data.username ?? user.leetcodeUsername,
      totalSolvedReceived: solvedIdSet.size,
      roadmapSolvedNewlyMarked:
        toMarkSolved.length + toMarkSolvedZeroAttempts.length,
      roadmapAttemptedNewlyMarked: toMarkAttempted.length,
      totalRoadmapSolved,
      totalRoadmapCount: userProblems.length,
      syncedAt: now.toISOString(),
    },
    { status: 200, headers }
  );
}
