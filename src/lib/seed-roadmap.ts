import { randomUUID } from "crypto";
import { Difficulty, PrismaClient, RoadmapNodeType, RoadmapRelationType } from "@prisma/client";
import {
  CONSOLIDATED_PATTERN_GROUPS,
  DEFAULT_USER_LIST_NAME,
  SEED_PROBLEM_METADATA,
} from "@/data/default-roadmap";
import rawCatalog from "@/data/leetcode-catalog.json";
import { computeNeetCodeTreeLayout } from "@/lib/roadmap-layout";

export interface CatalogEntry {
  title: string;
  slug: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}

export const LEETCODE_CATALOG = rawCatalog as Record<string, CatalogEntry>;

export function getCatalogEntry(leetcodeId: number): CatalogEntry | null {
  return LEETCODE_CATALOG[String(leetcodeId)] ?? null;
}

function slugifyTitle(title: string, leetcodeId: number): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `problem-${leetcodeId}`;
}

export function buildLeetCodeUrl(leetcodeId: number, slugOrTitle?: string, isExactSlug = false): string {
  const catalog = getCatalogEntry(leetcodeId);
  if (catalog?.slug) {
    return `https://leetcode.com/problems/${catalog.slug}/`;
  }
  if (slugOrTitle) {
    const slug = isExactSlug ? slugOrTitle : slugifyTitle(slugOrTitle, leetcodeId);
    return `https://leetcode.com/problems/${slug}/`;
  }
  return `https://leetcode.com/problemset/?search=${leetcodeId}`;
}

/**
 * Computes deterministic spaced-repetition nextReviewAt based on confidence (1–5).
 */
export function computeNextReviewDate(confidenceScore: number, from = new Date()): Date {
  const daysByConfidence: Record<number, number> = {
    1: 1,
    2: 2,
    3: 5,
    4: 14,
    5: 30,
  };
  const days = daysByConfidence[confidenceScore] ?? 3;
  const next = new Date(from);
  next.setDate(next.getDate() + days);
  return next;
}

/**
 * Repairs any existing Problem records in the DB that still have placeholder titles
 * or non-canonical URLs using the verified official LeetCode catalog.
 */
export async function repairProblemUrlsFromCatalog(prisma: PrismaClient): Promise<number> {
  const problems = await prisma.problem.findMany({
    where: { leetcodeId: { not: null } },
    select: { id: true, leetcodeId: true, title: true, slug: true, url: true, difficulty: true },
  });

  let repaired = 0;
  for (const p of problems) {
    if (!p.leetcodeId) continue;
    const entry = getCatalogEntry(p.leetcodeId);
    if (!entry) continue;

    const canonicalUrl = `https://leetcode.com/problems/${entry.slug}/`;
    const needsUpdate =
      p.slug !== entry.slug ||
      p.url !== canonicalUrl ||
      p.title.startsWith("LeetCode #") ||
      p.title !== entry.title ||
      p.difficulty !== entry.difficulty;

    if (needsUpdate) {
      await prisma.problem.update({
        where: { id: p.id },
        data: {
          title: entry.title,
          slug: entry.slug,
          difficulty: entry.difficulty as Difficulty,
          url: canonicalUrl,
        },
      });
      repaired++;
    }
  }
  return repaired;
}

/**
 * Idempotently seeds the consolidated 34-topic Master Roadmap for a user.
 * Uses bulk `createMany` + precomputed layout so it finishes in < 1s on Vercel + Neon.
 */
export async function seedConsolidatedRoadmapForUser(
  prisma: PrismaClient,
  userId: string
) {
  // 1. Ensure default roadmap exists
  let roadmap = await prisma.roadmap.findFirst({
    where: { userId, isDefault: true },
  });

  if (!roadmap) {
    roadmap = await prisma.roadmap.create({
      data: {
        userId,
        name: DEFAULT_USER_LIST_NAME,
        description:
          "Consolidated 34-topic roadmap merging your 27-pattern list with Recursion, DP, Graphs, Trees, Tries, and Heaps.",
        isDefault: true,
      },
    });
  }

  // 2. Bulk-insert all unique Problem records in 1 query (skips existing)
  const uniqueIds = Array.from(
    new Set(CONSOLIDATED_PATTERN_GROUPS.flatMap((g) => g.leetcodeIds))
  );

  const problemData = uniqueIds.map((lcId) => {
    const catalog = getCatalogEntry(lcId);
    const meta = SEED_PROBLEM_METADATA[lcId];
    const title = catalog?.title ?? meta?.title ?? `LeetCode #${lcId}`;
    const slug =
      catalog?.slug ??
      (meta?.title ? slugifyTitle(meta.title, lcId) : `leetcode-${lcId}`);
    const difficulty: Difficulty =
      (catalog?.difficulty as Difficulty) ??
      (meta?.difficulty as Difficulty) ??
      "MEDIUM";
    const url = catalog?.slug
      ? `https://leetcode.com/problems/${catalog.slug}/`
      : buildLeetCodeUrl(lcId, meta?.title);
    const tags = CONSOLIDATED_PATTERN_GROUPS.filter((g) =>
      g.leetcodeIds.includes(lcId)
    ).map((g) => g.topic);

    return {
      leetcodeId: lcId,
      slug,
      title,
      difficulty,
      tags,
      whatItTeaches: meta?.whatItTeaches ?? null,
      url,
    };
  });

  await prisma.problem.createMany({
    data: problemData,
    skipDuplicates: true,
  });

  // 3. Fetch all Problem IDs in 1 query
  const problems = await prisma.problem.findMany({
    where: { leetcodeId: { in: uniqueIds } },
    select: { id: true, leetcodeId: true },
  });

  const problemIdByLeetCodeId = new Map<number, string>();
  for (const p of problems) {
    if (p.leetcodeId !== null) {
      problemIdByLeetCodeId.set(p.leetcodeId, p.id);
    }
  }

  // 4. Bulk-insert fresh TODO UserProblem rows for this user in 1 query
  const userProblemData = uniqueIds
    .map((lcId) => {
      const problemId = problemIdByLeetCodeId.get(lcId);
      if (!problemId) return null;
      const meta = SEED_PROBLEM_METADATA[lcId];
      return {
        userId,
        problemId,
        status: "TODO" as const,
        confidenceScore: 1,
        attemptCount: 0,
        notes: meta?.studyTip ?? null,
      };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  await prisma.userProblem.createMany({
    data: userProblemData,
    skipDuplicates: true,
  });

  // 5. Bulk-insert Topic & Problem nodes + Edges in 2 queries if roadmap is empty
  const existingNodeCount = await prisma.roadmapNode.count({
    where: { roadmapId: roadmap.id },
  });

  if (existingNodeCount === 0) {
    const topicNodeIdByOrder = new Map<number, string>();
    for (const group of CONSOLIDATED_PATTERN_GROUPS) {
      topicNodeIdByOrder.set(group.order, randomUUID());
    }

    // Precompute centered top-down NeetCode tree layout before inserting
    const layoutNodes = CONSOLIDATED_PATTERN_GROUPS.map((g) => ({
      id: topicNodeIdByOrder.get(g.order)!,
      orderIndex: g.order,
    }));
    const layoutEdges = CONSOLIDATED_PATTERN_GROUPS.flatMap((g) =>
      g.prerequisites
        .map((p) => ({
          sourceNodeId: topicNodeIdByOrder.get(p)!,
          targetNodeId: topicNodeIdByOrder.get(g.order)!,
        }))
        .filter((e) => Boolean(e.sourceNodeId && e.targetNodeId))
    );
    const positions = computeNeetCodeTreeLayout(layoutNodes, layoutEdges);
    const posById = new Map(positions.map((p) => [p.id, p]));

    const nodesToInsert: Array<{
      id: string;
      roadmapId: string;
      type: RoadmapNodeType;
      track: string;
      label: string;
      problemId?: string;
      positionX: number;
      positionY: number;
      orderIndex: number;
    }> = [];

    const edgesToInsert: Array<{
      roadmapId: string;
      sourceNodeId: string;
      targetNodeId: string;
      relationType: RoadmapRelationType;
    }> = [];

    for (const group of CONSOLIDATED_PATTERN_GROUPS) {
      const topicNodeId = topicNodeIdByOrder.get(group.order)!;
      const pos = posById.get(topicNodeId) ?? { positionX: 0, positionY: 0 };

      nodesToInsert.push({
        id: topicNodeId,
        roadmapId: roadmap.id,
        type: RoadmapNodeType.TOPIC,
        track: group.track,
        label: group.topic,
        positionX: pos.positionX,
        positionY: pos.positionY,
        orderIndex: group.order,
      });

      for (let i = 0; i < group.leetcodeIds.length; i++) {
        const lcId = group.leetcodeIds[i];
        const problemId = problemIdByLeetCodeId.get(lcId);
        if (!problemId) continue;

        const catalog = getCatalogEntry(lcId);
        const meta = SEED_PROBLEM_METADATA[lcId];
        const resolvedTitle = catalog?.title ?? meta?.title;
        const problemNodeId = randomUUID();

        nodesToInsert.push({
          id: problemNodeId,
          roadmapId: roadmap.id,
          type: RoadmapNodeType.PROBLEM,
          track: group.track,
          label: resolvedTitle ? `${lcId}. ${resolvedTitle}` : `LeetCode #${lcId}`,
          problemId,
          positionX: pos.positionX,
          positionY: pos.positionY + 60 + i * 36,
          orderIndex: i + 1,
        });

        edgesToInsert.push({
          roadmapId: roadmap.id,
          sourceNodeId: topicNodeId,
          targetNodeId: problemNodeId,
          relationType: RoadmapRelationType.CONTAINS,
        });
      }
    }

    for (const group of CONSOLIDATED_PATTERN_GROUPS) {
      const targetId = topicNodeIdByOrder.get(group.order);
      if (!targetId) continue;
      for (const prereqOrder of group.prerequisites) {
        const sourceId = topicNodeIdByOrder.get(prereqOrder);
        if (!sourceId || sourceId === targetId) continue;
        edgesToInsert.push({
          roadmapId: roadmap.id,
          sourceNodeId: sourceId,
          targetNodeId: targetId,
          relationType: RoadmapRelationType.PREREQUISITE,
        });
      }
    }

    await prisma.roadmapNode.createMany({
      data: nodesToInsert,
      skipDuplicates: true,
    });

    await prisma.roadmapEdge.createMany({
      data: edgesToInsert,
      skipDuplicates: true,
    });
  }

  return {
    roadmapId: roadmap.id,
    topicsCount: CONSOLIDATED_PATTERN_GROUPS.length,
    uniqueProblemsCount: uniqueIds.length,
  };
}
