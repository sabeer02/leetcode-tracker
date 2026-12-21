import { NextRequest, NextResponse } from "next/server";
import { ProblemStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

export const dynamic = "force-dynamic";

const bulkStatusSchema = z.object({
  input: z.string().trim().min(1),
  status: z.enum(["TODO", "ATTEMPTED", "SOLVED"]).default("SOLVED"),
  confidenceScore: z.number().int().min(1).max(5).optional(),
});

/**
 * Bulk-updates status for tracked roadmap problems by LeetCode ID, slug, or URL.
 * Useful for marking older solved problems beyond LeetCode's public 20-recent-AC limit.
 */
export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = bulkStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { input, status, confidenceScore } = parsed.data;

  // Extract LeetCode IDs and slugs from pasted text (supports IDs, slugs, or full LeetCode URLs)
  const ids = new Set<number>();
  const slugs = new Set<string>();

  for (const m of input.matchAll(/leetcode\.com\/problems\/([a-z0-9-]+)/gi)) {
    slugs.add(m[1].toLowerCase());
  }

  const tokens = input
    .split(/[\s,;\n\r]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  for (const token of tokens) {
    if (/^\d+$/.test(token)) {
      ids.add(Number(token));
    } else if (/^[a-z0-9]+-[a-z0-9-]+$/i.test(token)) {
      slugs.add(token.toLowerCase());
    }
  }

  if (ids.size === 0 && slugs.size === 0) {
    return NextResponse.json(
      { error: "No valid LeetCode problem numbers or slugs found." },
      { status: 400 }
    );
  }

  const matchedProblems = await prisma.problem.findMany({
    where: {
      OR: [
        ...(ids.size > 0 ? [{ leetcodeId: { in: Array.from(ids) } }] : []),
        ...(slugs.size > 0 ? [{ slug: { in: Array.from(slugs) } }] : []),
      ],
    },
    select: { id: true },
  });

  const matchedIds = matchedProblems.map((p) => p.id);
  if (matchedIds.length === 0) {
    return NextResponse.json({ updatedCount: 0, matchedInRoadmap: 0 });
  }

  const now = new Date();
  const res = await prisma.userProblem.updateMany({
    where: {
      userId: user.id,
      problemId: { in: matchedIds },
    },
    data: {
      status: status as ProblemStatus,
      ...(confidenceScore ? { confidenceScore } : {}),
      ...(status === "SOLVED" ? { lastAttemptedAt: now } : {}),
    },
  });

  return NextResponse.json({
    updatedCount: res.count,
    matchedInRoadmap: matchedIds.length,
  });
}
