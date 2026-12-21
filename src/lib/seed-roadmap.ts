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
 * All problems start fresh as TODO with 0 attempts and exact official LeetCode URLs.
 */
export async function seedConsolidatedRoadmapForUser(
  prisma: PrismaClient,
  userId: string
) {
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

  const uniqueIds = Array.from(
    new Set(CONSOLIDATED_PATTERN_GROUPS.flatMap((g) => g.leetcodeIds))
  );

  const problemIdByLeetCodeId = new Map<number, string>();

  for (const lcId of uniqueIds) {
    const catalog = getCatalogEntry(lcId);
    const meta = SEED_PROBLEM_METADATA[lcId];
    const title = catalog?.title ?? meta?.title ?? `LeetCode #${lcId}`;
    const slug = catalog?.slug ?? (meta?.title ? slugifyTitle(meta.title, lcId) : `leetcode-${lcId}`);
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

    const problem = await prisma.problem.upsert({
      where: { leetcodeId: lcId },
      update: {
        title,
        slug,
        difficulty,
        url,
        whatItTeaches: meta?.whatItTeaches ?? undefined,
        tags,
      },
      create: {
        leetcodeId: lcId,
        slug,
        title,
        difficulty,
        tags,
        whatItTeaches: meta?.whatItTeaches ?? null,
        url,
      },
    });

    problemIdByLeetCodeId.set(lcId, problem.id);

    await prisma.userProblem.upsert({
      where: {
        userId_problemId: {
          userId,
          problemId: problem.id,
        },
      },
      update: {},
      create: {
        userId,
        problemId: problem.id,
        status: "TODO",
        confidenceScore: 1,
        attemptCount: 0,
        notes: meta?.studyTip ?? null,
      },
    });
  }

  const existingNodeCount = await prisma.roadmapNode.count({
    where: { roadmapId: roadmap.id },
  });

  if (existingNodeCount === 0) {
    const topicNodeIdByOrder = new Map<number, string>();
    const trackColumnIndex = new Map<string, number>();

    for (const group of CONSOLIDATED_PATTERN_GROUPS) {
      const col = trackColumnIndex.get(group.track) ?? 0;
      trackColumnIndex.set(group.track, col + 1);

      const trackRowMap: Record<string, number> = {
        Foundations: 0,
        "Linear & Greedy": 1,
        "Recursion & Backtracking": 2,
        "Trees & Tries": 3,
        Graphs: 4,
        "Dynamic Programming": 5,
      };
      const row = trackRowMap[group.track] ?? 0;

      const topicNode = await prisma.roadmapNode.create({
        data: {
          roadmapId: roadmap.id,
          type: RoadmapNodeType.TOPIC,
          track: group.track,
          label: group.topic,
          positionX: col * 280,
          positionY: row * 170,
          orderIndex: group.order,
        },
      });
      topicNodeIdByOrder.set(group.order, topicNode.id);

      for (let i = 0; i < group.leetcodeIds.length; i++) {
        const lcId = group.leetcodeIds[i];
        const problemId = problemIdByLeetCodeId.get(lcId);
        if (!problemId) continue;

        const catalog = getCatalogEntry(lcId);
        const meta = SEED_PROBLEM_METADATA[lcId];
        const resolvedTitle = catalog?.title ?? meta?.title;
        const problemNode = await prisma.roadmapNode.create({
          data: {
            roadmapId: roadmap.id,
            type: RoadmapNodeType.PROBLEM,
            track: group.track,
            label: resolvedTitle ? `${lcId}. ${resolvedTitle}` : `LeetCode #${lcId}`,
            problemId,
            positionX: col * 280,
            positionY: row * 170 + 60 + i * 36,
            orderIndex: i + 1,
          },
        });

        await prisma.roadmapEdge.create({
          data: {
            roadmapId: roadmap.id,
            sourceNodeId: topicNode.id,
            targetNodeId: problemNode.id,
            relationType: RoadmapRelationType.CONTAINS,
          },
        });
      }
    }

    for (const group of CONSOLIDATED_PATTERN_GROUPS) {
      const targetId = topicNodeIdByOrder.get(group.order);
      if (!targetId) continue;
      for (const prereqOrder of group.prerequisites) {
        const sourceId = topicNodeIdByOrder.get(prereqOrder);
        if (!sourceId || sourceId === targetId) continue;
        await prisma.roadmapEdge.upsert({
          where: {
            roadmapId_sourceNodeId_targetNodeId: {
              roadmapId: roadmap.id,
              sourceNodeId: sourceId,
              targetNodeId: targetId,
            },
          },
          update: {},
          create: {
            roadmapId: roadmap.id,
            sourceNodeId: sourceId,
            targetNodeId: targetId,
            relationType: RoadmapRelationType.PREREQUISITE,
          },
        });
      }
    }

    // Apply centered top-down NeetCode tree layout
    const layoutNodes = CONSOLIDATED_PATTERN_GROUPS.map((g) => ({
      id: topicNodeIdByOrder.get(g.order)!,
      orderIndex: g.order,
    })).filter((n) => Boolean(n.id));
    const layoutEdges = CONSOLIDATED_PATTERN_GROUPS.flatMap((g) =>
      g.prerequisites
        .map((p) => ({
          sourceNodeId: topicNodeIdByOrder.get(p)!,
          targetNodeId: topicNodeIdByOrder.get(g.order)!,
        }))
        .filter((e) => Boolean(e.sourceNodeId && e.targetNodeId))
    );
    const positions = computeNeetCodeTreeLayout(layoutNodes, layoutEdges);
    await prisma.$transaction(
      positions.map((pos) =>
        prisma.roadmapNode.update({
          where: { id: pos.id },
          data: { positionX: pos.positionX, positionY: pos.positionY },
        })
      )
    );
  }

  return {
    roadmapId: roadmap.id,
    topicsCount: CONSOLIDATED_PATTERN_GROUPS.length,
    uniqueProblemsCount: uniqueIds.length,
  };
}
