import { NextRequest, NextResponse } from "next/server";
import { Difficulty, Prisma, ProblemStatus, RoadmapNodeType, RoadmapRelationType } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { buildLeetCodeUrl, getCatalogEntry } from "@/lib/seed-roadmap";
import { fetchQuestionByFrontendId } from "@/lib/leetcode-sync";
import { SEED_PROBLEM_METADATA } from "@/data/default-roadmap";
import { hasProblemGuide } from "@/data/guides";

export const dynamic = "force-dynamic";

const createSingleSchema = z.object({
  mode: z.literal("single").optional().default("single"),
  leetcodeId: z.coerce.number().int().positive(),
  title: z.string().trim().min(1).max(200).optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
  topic: z.string().trim().min(1).max(120),
  track: z.string().trim().min(1).max(80).optional().default("Custom"),
  whatItTeaches: z.string().trim().max(500).optional(),
});

const bulkImportSchema = z.object({
  mode: z.literal("bulk"),
  track: z.string().trim().min(1).max(80).optional().default("Custom"),
  text: z.string().trim().min(1),
});

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const search = sp.get("search")?.trim().toLowerCase() ?? "";
  const track = sp.get("track")?.trim() ?? "";
  const topic = sp.get("topic")?.trim() ?? "";
  const status = sp.get("status")?.trim() as ProblemStatus | "";
  const difficulty = sp.get("difficulty")?.trim() as Difficulty | "";
  const maxConfidenceRaw = sp.get("maxConfidence");
  const maxConfidence = maxConfidenceRaw ? Number(maxConfidenceRaw) : null;
  const dueOnly = sp.get("due") === "true";

  const roadmap = await prisma.roadmap.findFirst({
    where: { userId: user.id, isDefault: true },
    include: {
      nodes: {
        orderBy: { orderIndex: "asc" },
      },
      edges: true,
    },
  });

  const userProblems = await prisma.userProblem.findMany({
    where: { userId: user.id },
    include: {
      problem: true,
      attemptLogs: {
        orderBy: { attemptedAt: "desc" },
        take: 20,
      },
    },
    orderBy: [{ problem: { leetcodeId: "asc" } }, { createdAt: "asc" }],
  });

  // Map problemId -> topics & tracks from roadmap nodes/edges
  const topicNodeById = new Map<string, { label: string; track: string; orderIndex: number }>();
  const problemNodeIdsByProblemId = new Map<string, string[]>();

  if (roadmap) {
    for (const node of roadmap.nodes) {
      if (node.type === RoadmapNodeType.TOPIC) {
        topicNodeById.set(node.id, {
          label: node.label,
          track: node.track ?? "Custom",
          orderIndex: node.orderIndex,
        });
      } else if (node.problemId) {
        const list = problemNodeIdsByProblemId.get(node.problemId) ?? [];
        list.push(node.id);
        problemNodeIdsByProblemId.set(node.problemId, list);
      }
    }
  }

  const parentTopicByProblemNodeId = new Map<string, { label: string; track: string; orderIndex: number }>();
  if (roadmap) {
    for (const edge of roadmap.edges) {
      if (edge.relationType === RoadmapRelationType.CONTAINS) {
        const parent = topicNodeById.get(edge.sourceNodeId);
        if (parent) {
          parentTopicByProblemNodeId.set(edge.targetNodeId, parent);
        }
      }
    }
  }

  const enriched = userProblems.map((up) => {
    const pNodes = problemNodeIdsByProblemId.get(up.problemId) ?? [];
    const topicsSet = new Map<string, { topic: string; track: string; orderIndex: number }>();
    for (const pNodeId of pNodes) {
      const parent = parentTopicByProblemNodeId.get(pNodeId);
      if (parent) {
        topicsSet.set(parent.label, {
          topic: parent.label,
          track: parent.track,
          orderIndex: parent.orderIndex,
        });
      }
    }
    const roadmapTopics = Array.from(topicsSet.values()).sort(
      (a, b) => a.orderIndex - b.orderIndex
    );

    const primaryTopic = roadmapTopics[0]?.topic ?? up.problem.tags[0] ?? "Uncategorized";
    const primaryTrack = roadmapTopics[0]?.track ?? "Custom";
    const sortOrder = roadmapTopics[0]?.orderIndex ?? 999;

    return {
      userProblemId: up.id,
      problemId: up.problemId,
      leetcodeId: up.problem.leetcodeId,
      slug: up.problem.slug,
      title: up.problem.title,
      difficulty: up.problem.difficulty,
      url: up.problem.url,
      hasGuide: hasProblemGuide(up.problem.leetcodeId),
      whatItTeaches: up.problem.whatItTeaches,
      tags: up.problem.tags,
      topics: roadmapTopics.length > 0 ? roadmapTopics.map((t) => t.topic) : [primaryTopic],
      tracks: roadmapTopics.length > 0 ? Array.from(new Set(roadmapTopics.map((t) => t.track))) : [primaryTrack],
      primaryTopic,
      primaryTrack,
      sortOrder,
      status: up.status,
      confidenceScore: up.confidenceScore,
      attemptCount: up.attemptCount,
      timeComplexity: up.timeComplexity,
      spaceComplexity: up.spaceComplexity,
      notes: up.notes,
      lastAttemptedAt: up.lastAttemptedAt,
      nextReviewAt: up.nextReviewAt,
      attemptLogs: up.attemptLogs,
    };
  });

  // Sort by roadmap topic order, then LeetCode ID
  enriched.sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return (a.leetcodeId ?? 99999) - (b.leetcodeId ?? 99999);
  });

  const now = new Date();
  const dueCount = enriched.filter(
    (item) => item.nextReviewAt && new Date(item.nextReviewAt) <= now
  ).length;

  // Filter
  const filtered = enriched.filter((item) => {
    if (dueOnly) {
      if (!item.nextReviewAt || new Date(item.nextReviewAt) > now) return false;
    }
    if (search) {
      const haystack = `${item.leetcodeId ?? ""} ${item.title} ${item.whatItTeaches ?? ""} ${item.topics.join(" ")} ${item.notes ?? ""}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (track && !item.tracks.includes(track)) return false;
    if (topic && !item.topics.includes(topic)) return false;
    if (status && item.status !== status) return false;
    if (difficulty && item.difficulty !== difficulty) return false;
    if (maxConfidence && item.confidenceScore > maxConfidence) return false;
    return true;
  });

  if (dueOnly) {
    filtered.sort((a, b) => {
      const aTime = a.nextReviewAt ? new Date(a.nextReviewAt).getTime() : 0;
      const bTime = b.nextReviewAt ? new Date(b.nextReviewAt).getTime() : 0;
      if (aTime !== bTime) return aTime - bTime;
      return a.confidenceScore - b.confidenceScore;
    });
  }

  // Available facets for dropdowns
  const allTopics = Array.from(topicNodeById.values())
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((t) => ({ topic: t.label, track: t.track }));
  const allTracks = Array.from(new Set(allTopics.map((t) => t.track)));

  return NextResponse.json({
    items: filtered,
    totalCount: enriched.length,
    dueCount,
    facets: {
      tracks: allTracks,
      topics: allTopics,
    },
  });
}

async function ensureDefaultRoadmap(userId: string) {
  let roadmap = await prisma.roadmap.findFirst({
    where: { userId, isDefault: true },
  });
  if (!roadmap) {
    roadmap = await prisma.roadmap.create({
      data: {
        userId,
        name: "My LeetCode List",
        isDefault: true,
      },
    });
  }
  return roadmap;
}

async function addProblemToTopic(params: {
  userId: string;
  roadmapId: string;
  topicName: string;
  trackName: string;
  leetcodeId: number;
  title?: string;
  difficulty?: Difficulty;
  whatItTeaches?: string;
}) {
  const { userId, roadmapId, topicName, trackName, leetcodeId, title, difficulty, whatItTeaches } = params;
  const catalog = getCatalogEntry(leetcodeId);
  const seedMeta = SEED_PROBLEM_METADATA[leetcodeId];
  const remoteMeta = !catalog ? await fetchQuestionByFrontendId(leetcodeId) : null;

  const resolvedTitle =
    title || catalog?.title || remoteMeta?.title || seedMeta?.title || `LeetCode #${leetcodeId}`;
  const resolvedDifficulty: Difficulty =
    difficulty ||
    (catalog?.difficulty as Difficulty) ||
    (remoteMeta?.difficulty?.toUpperCase() as Difficulty) ||
    (seedMeta?.difficulty as Difficulty) ||
    "MEDIUM";
  const resolvedHint = whatItTeaches || seedMeta?.whatItTeaches || null;
  const exactSlug = catalog?.slug || remoteMeta?.titleSlug || null;
  const slug =
    exactSlug ||
    resolvedTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") ||
    `leetcode-${leetcodeId}`;
  const url = exactSlug
    ? `https://leetcode.com/problems/${exactSlug}/`
    : buildLeetCodeUrl(leetcodeId, title || seedMeta?.title);

  // Upsert Problem
  const existingProblem = await prisma.problem.findUnique({
    where: { leetcodeId },
  });

  let problem;
  if (existingProblem) {
    const nextTags = existingProblem.tags.includes(topicName)
      ? existingProblem.tags
      : [...existingProblem.tags, topicName];
    problem = await prisma.problem.update({
      where: { id: existingProblem.id },
      data: {
        title: title ? resolvedTitle : existingProblem.title,
        difficulty: difficulty ? resolvedDifficulty : existingProblem.difficulty,
        whatItTeaches: whatItTeaches ? resolvedHint : existingProblem.whatItTeaches,
        tags: nextTags,
      },
    });
  } else {
    problem = await prisma.problem.create({
      data: {
        leetcodeId,
        slug: exactSlug ?? `${slug}-${leetcodeId}`,
        title: resolvedTitle,
        difficulty: resolvedDifficulty,
        whatItTeaches: resolvedHint,
        tags: [topicName],
        url,
      },
    });
  }

  // Upsert UserProblem
  await prisma.userProblem.upsert({
    where: { userId_problemId: { userId, problemId: problem.id } },
    update: {},
    create: {
      userId,
      problemId: problem.id,
      status: "TODO",
      confidenceScore: 1,
      attemptCount: 0,
    },
  });

  // Find or create Topic RoadmapNode
  let topicNode = await prisma.roadmapNode.findFirst({
    where: {
      roadmapId,
      type: RoadmapNodeType.TOPIC,
      label: { equals: topicName, mode: Prisma.QueryMode.insensitive },
    },
  });

  if (!topicNode) {
    const maxOrder = await prisma.roadmapNode.aggregate({
      where: { roadmapId, type: RoadmapNodeType.TOPIC },
      _max: { orderIndex: true },
    });
    const nextOrder = (maxOrder._max.orderIndex ?? 0) + 1;
    topicNode = await prisma.roadmapNode.create({
      data: {
        roadmapId,
        type: RoadmapNodeType.TOPIC,
        track: trackName,
        label: topicName,
        orderIndex: nextOrder,
        positionX: ((nextOrder - 1) % 6) * 280,
        positionY: Math.floor((nextOrder - 1) / 6) * 170,
      },
    });
  }

  // Check if this problem is already linked under this topic node
  const existingLink = await prisma.roadmapEdge.findFirst({
    where: {
      roadmapId,
      sourceNodeId: topicNode.id,
      relationType: RoadmapRelationType.CONTAINS,
      targetNode: { problemId: problem.id },
    },
  });

  if (!existingLink) {
    const pNode = await prisma.roadmapNode.create({
      data: {
        roadmapId,
        type: RoadmapNodeType.PROBLEM,
        track: topicNode.track ?? trackName,
        label: `${leetcodeId}. ${problem.title}`,
        problemId: problem.id,
        positionX: topicNode.positionX,
        positionY: topicNode.positionY + 70,
      },
    });
    await prisma.roadmapEdge.create({
      data: {
        roadmapId,
        sourceNodeId: topicNode.id,
        targetNodeId: pNode.id,
        relationType: RoadmapRelationType.CONTAINS,
      },
    });
  }

  return problem;
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const roadmap = await ensureDefaultRoadmap(user.id);

  if (body.mode === "bulk") {
    const parsed = bulkImportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const lines = parsed.data.text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    let addedCount = 0;
    const topicsTouched = new Set<string>();

    for (const line of lines) {
      // Supports formats like:
      // "1. Sliding Window: 3, 76, 209"
      // "Sliding Window: 3, 76, 209"
      const colonIdx = line.indexOf(":");
      if (colonIdx === -1) continue;

      const rawTopic = line
        .slice(0, colonIdx)
        .replace(/^\d+\.\s*/, "")
        .trim();
      const rawIds = line.slice(colonIdx + 1);
      const ids = Array.from(rawIds.matchAll(/\d+/g))
        .map((m) => Number(m[0]))
        .filter((n) => Number.isInteger(n) && n > 0);

      if (!rawTopic || ids.length === 0) continue;
      topicsTouched.add(rawTopic);

      for (const lcId of ids) {
        await addProblemToTopic({
          userId: user.id,
          roadmapId: roadmap.id,
          topicName: rawTopic,
          trackName: parsed.data.track,
          leetcodeId: lcId,
        });
        addedCount++;
      }
    }

    return NextResponse.json(
      { addedCount, topicsCount: topicsTouched.size },
      { status: 201 }
    );
  }

  const parsed = createSingleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const problem = await addProblemToTopic({
    userId: user.id,
    roadmapId: roadmap.id,
    topicName: parsed.data.topic,
    trackName: parsed.data.track,
    leetcodeId: parsed.data.leetcodeId,
    title: parsed.data.title,
    difficulty: parsed.data.difficulty as Difficulty | undefined,
    whatItTeaches: parsed.data.whatItTeaches,
  });

  return NextResponse.json({ problem }, { status: 201 });
}
