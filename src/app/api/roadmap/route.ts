import { NextRequest, NextResponse } from "next/server";
import { RoadmapNodeType, RoadmapRelationType } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const roadmap = await prisma.roadmap.findFirst({
    where: { userId: user.id, isDefault: true },
    include: {
      nodes: {
        orderBy: { orderIndex: "asc" },
      },
      edges: true,
    },
  });

  if (!roadmap) {
    return NextResponse.json({ roadmap: null, topics: [], edges: [] });
  }

  const userProblems = await prisma.userProblem.findMany({
    where: { userId: user.id },
    include: { problem: true },
  });
  const upByProblemId = new Map(userProblems.map((up) => [up.problemId, up]));

  const problemNodeById = new Map(
    roadmap.nodes
      .filter((n) => n.type === RoadmapNodeType.PROBLEM && n.problemId)
      .map((n) => [n.id, n])
  );

  // Group problem nodes under each topic node via CONTAINS edges
  const problemIdsByTopicNodeId = new Map<string, string[]>();
  for (const edge of roadmap.edges) {
    if (edge.relationType !== RoadmapRelationType.CONTAINS) continue;
    const pNode = problemNodeById.get(edge.targetNodeId);
    if (!pNode?.problemId) continue;
    const list = problemIdsByTopicNodeId.get(edge.sourceNodeId) ?? [];
    if (!list.includes(pNode.problemId)) {
      list.push(pNode.problemId);
    }
    problemIdsByTopicNodeId.set(edge.sourceNodeId, list);
  }

  const topicNodes = roadmap.nodes
    .filter((n) => n.type === RoadmapNodeType.TOPIC)
    .map((node) => {
      const pIds = problemIdsByTopicNodeId.get(node.id) ?? [];
      const problems = pIds
        .map((pid) => upByProblemId.get(pid))
        .filter((up): up is NonNullable<typeof up> => Boolean(up))
        .map((up) => ({
          problemId: up.problemId,
          leetcodeId: up.problem.leetcodeId,
          title: up.problem.title,
          difficulty: up.problem.difficulty,
          url: up.problem.url,
          whatItTeaches: up.problem.whatItTeaches,
          status: up.status,
          confidenceScore: up.confidenceScore,
          attemptCount: up.attemptCount,
          timeComplexity: up.timeComplexity,
          spaceComplexity: up.spaceComplexity,
        }));

      const total = problems.length;
      const solved = problems.filter((p) => p.status === "SOLVED").length;
      const attempted = problems.filter((p) => p.status === "ATTEMPTED").length;
      const practiced = problems.filter((p) => p.status !== "TODO");
      const avgConfidence =
        practiced.length > 0
          ? practiced.reduce((sum, p) => sum + p.confidenceScore, 0) /
            practiced.length
          : null;

      return {
        id: node.id,
        label: node.label,
        track: node.track ?? "Custom",
        orderIndex: node.orderIndex,
        positionX: node.positionX,
        positionY: node.positionY,
        stats: {
          total,
          solved,
          attempted,
          avgConfidence,
        },
        problems,
      };
    });

  const prerequisiteEdges = roadmap.edges
    .filter((e) => e.relationType === RoadmapRelationType.PREREQUISITE)
    .map((e) => ({
      id: e.id,
      sourceNodeId: e.sourceNodeId,
      targetNodeId: e.targetNodeId,
    }));

  return NextResponse.json({
    roadmap: {
      id: roadmap.id,
      name: roadmap.name,
      description: roadmap.description,
    },
    topics: topicNodes,
    edges: prerequisiteEdges,
  });
}

const patchRoadmapSchema = z.object({
  positions: z
    .array(
      z.object({
        id: z.string(),
        positionX: z.number(),
        positionY: z.number(),
      })
    )
    .optional(),
  addEdge: z
    .object({
      sourceNodeId: z.string(),
      targetNodeId: z.string(),
    })
    .optional(),
  removeEdgeId: z.string().optional(),
  topicUpdate: z
    .object({
      id: z.string(),
      label: z.string().trim().min(1).max(120).optional(),
      track: z.string().trim().min(1).max(80).optional(),
    })
    .optional(),
});

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const roadmap = await prisma.roadmap.findFirst({
    where: { userId: user.id, isDefault: true },
  });
  if (!roadmap) {
    return NextResponse.json({ error: "Roadmap not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = patchRoadmapSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  if (data.positions && data.positions.length > 0) {
    await prisma.$transaction(
      data.positions.map((pos) =>
        prisma.roadmapNode.updateMany({
          where: { id: pos.id, roadmapId: roadmap.id },
          data: { positionX: pos.positionX, positionY: pos.positionY },
        })
      )
    );
  }

  if (data.addEdge && data.addEdge.sourceNodeId !== data.addEdge.targetNodeId) {
    await prisma.roadmapEdge.upsert({
      where: {
        roadmapId_sourceNodeId_targetNodeId: {
          roadmapId: roadmap.id,
          sourceNodeId: data.addEdge.sourceNodeId,
          targetNodeId: data.addEdge.targetNodeId,
        },
      },
      update: {},
      create: {
        roadmapId: roadmap.id,
        sourceNodeId: data.addEdge.sourceNodeId,
        targetNodeId: data.addEdge.targetNodeId,
        relationType: RoadmapRelationType.PREREQUISITE,
      },
    });
  }

  if (data.removeEdgeId) {
    await prisma.roadmapEdge.deleteMany({
      where: { id: data.removeEdgeId, roadmapId: roadmap.id },
    });
  }

  if (data.topicUpdate) {
    await prisma.roadmapNode.updateMany({
      where: {
        id: data.topicUpdate.id,
        roadmapId: roadmap.id,
        type: RoadmapNodeType.TOPIC,
      },
      data: {
        label: data.topicUpdate.label,
        track: data.topicUpdate.track,
      },
    });
  }

  return NextResponse.json({ ok: true });
}
