"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  addEdge,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  ExternalLink,
  LayoutGrid,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { TopicNode, type TopicFlowNode } from "./topic-node";
import type { DifficultyType, StatusType } from "../questions/types";
import { computeNeetCodeTreeLayout } from "@/lib/roadmap-layout";

interface RoadmapProblemItem {
  problemId: string;
  leetcodeId: number | null;
  title: string;
  difficulty: DifficultyType;
  url: string;
  whatItTeaches: string | null;
  status: StatusType;
  confidenceScore: number;
  attemptCount: number;
  timeComplexity: string | null;
  spaceComplexity: string | null;
}

interface RoadmapTopicPayload {
  id: string;
  label: string;
  track: string;
  orderIndex: number;
  positionX: number;
  positionY: number;
  stats: {
    total: number;
    solved: number;
    attempted: number;
    avgConfidence: number | null;
  };
  problems: RoadmapProblemItem[];
}

interface RoadmapEdgePayload {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
}

const nodeTypes = {
  topicNode: TopicNode,
};

const CONFIDENCE_COLORS: Record<number, string> = {
  1: "bg-red-500/20 text-red-400 border-red-500/40",
  2: "bg-orange-500/20 text-orange-400 border-orange-500/40",
  3: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  4: "bg-lime-500/20 text-lime-400 border-lime-500/40",
  5: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
};

export function RoadmapCanvas() {
  const [topics, setTopics] = useState<RoadmapTopicPayload[]>([]);
  const [nodes, setNodes, onNodesChange] = useNodesState<TopicFlowNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [trackFilter, setTrackFilter] = useState<string>("");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Add Topic Modal
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopicLabel, setNewTopicLabel] = useState("");
  const [newTopicTrack, setNewTopicTrack] = useState("Custom");

  const loadRoadmap = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch("/api/roadmap");
      if (!res.ok) throw new Error("Failed to load roadmap");
      const data = (await res.json()) as {
        topics: RoadmapTopicPayload[];
        edges: RoadmapEdgePayload[];
      };

      setTopics(data.topics ?? []);

      const flowNodes: TopicFlowNode[] = (data.topics ?? []).map((t) => ({
        id: t.id,
        type: "topicNode",
        position: { x: t.positionX, y: t.positionY },
        data: {
          label: t.label,
          track: t.track,
          solved: t.stats.solved,
          attempted: t.stats.attempted,
          total: t.stats.total,
          avgConfidence: t.stats.avgConfidence,
          editMode,
        },
      }));

      const flowEdges: Edge[] = (data.edges ?? []).map((e) => ({
        id: e.id,
        source: e.sourceNodeId,
        target: e.targetNodeId,
        type: "default",
        animated: false,
        style: {
          stroke: editMode ? "#60a5fa" : "#71717a",
          strokeWidth: editMode ? 2.2 : 2,
        },
      }));

      setNodes(flowNodes);
      setEdges(flowEdges);
    } catch {
      setError("Could not load roadmap. Make sure PostgreSQL is running.");
    } finally {
      setLoading(false);
    }
  }, [editMode, setEdges, setNodes]);

  useEffect(() => {
    loadRoadmap();
  }, [loadRoadmap]);

  // Filter visible nodes & edges when trackFilter is active
  const visibleNodes = useMemo(() => {
    if (!trackFilter) return nodes;
    return nodes.filter((n) => n.data.track === trackFilter);
  }, [nodes, trackFilter]);

  const visibleNodeIds = useMemo(
    () => new Set(visibleNodes.map((n) => n.id)),
    [visibleNodes]
  );

  const visibleEdges = useMemo(() => {
    if (!trackFilter) return edges;
    return edges.filter(
      (e) => visibleNodeIds.has(e.source) && visibleNodeIds.has(e.target)
    );
  }, [edges, trackFilter, visibleNodeIds]);

  const allTracks = useMemo(
    () => Array.from(new Set(topics.map((t) => t.track))),
    [topics]
  );

  const selectedTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? null,
    [topics, selectedTopicId]
  );

  const onConnect = useCallback(
    async (connection: Connection) => {
      if (!editMode || !connection.source || !connection.target) return;
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: "default",
            style: { stroke: "#60a5fa", strokeWidth: 2.2 },
          },
          eds
        )
      );
      await fetch("/api/roadmap", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          addEdge: {
            sourceNodeId: connection.source,
            targetNodeId: connection.target,
          },
        }),
      });
      setStatusMessage("Prerequisite link saved.");
    },
    [editMode, setEdges]
  );

  const handleEdgeClick = useCallback(
    async (_: React.MouseEvent, edge: Edge) => {
      if (!editMode) return;
      if (!confirm("Remove this prerequisite link?")) return;
      setEdges((eds) => eds.filter((e) => e.id !== edge.id));
      await fetch("/api/roadmap", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ removeEdgeId: edge.id }),
      });
      setStatusMessage("Prerequisite link removed.");
    },
    [editMode, setEdges]
  );

  async function handleSaveLayout() {
    setSaving(true);
    setStatusMessage(null);
    try {
      const positions = nodes.map((n) => ({
        id: n.id,
        positionX: Math.round(n.position.x),
        positionY: Math.round(n.position.y),
      }));
      const res = await fetch("/api/roadmap", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ positions }),
      });
      if (!res.ok) throw new Error("Save failed");
      setStatusMessage("Graph layout saved.");
    } catch {
      setStatusMessage("Failed to save layout.");
    } finally {
      setSaving(false);
    }
  }

  async function handleAutoLayout(persist = false) {
    const orderById = new Map(topics.map((t) => [t.id, t.orderIndex]));
    const computed = computeNeetCodeTreeLayout(
      nodes.map((n) => ({ id: n.id, orderIndex: orderById.get(n.id) })),
      edges.map((e) => ({ sourceNodeId: e.source, targetNodeId: e.target }))
    );
    const posById = new Map(computed.map((p) => [p.id, p]));

    setNodes((prev) =>
      prev.map((node) => {
        const pos = posById.get(node.id);
        return pos
          ? { ...node, position: { x: pos.positionX, y: pos.positionY } }
          : node;
      })
    );

    if (persist) {
      setSaving(true);
      try {
        await fetch("/api/roadmap", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ positions: computed }),
        });
        setStatusMessage("Top-down tree layout applied and saved.");
      } finally {
        setSaving(false);
      }
    } else {
      setStatusMessage("Top-down tree layout applied. Click Save Layout to persist.");
    }
  }

  async function handleSeed() {
    setSeeding(true);
    try {
      const res = await fetch("/api/roadmap/seed", { method: "POST" });
      if (!res.ok) throw new Error("Seed failed");
      await loadRoadmap();
    } finally {
      setSeeding(false);
    }
  }

  async function handleAddTopic(e: React.FormEvent) {
    e.preventDefault();
    if (!newTopicLabel.trim()) return;
    await fetch("/api/roadmap/topics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: newTopicLabel.trim(),
        track: newTopicTrack.trim() || "Custom",
      }),
    });
    setNewTopicLabel("");
    setShowAddTopic(false);
    await loadRoadmap();
  }

  async function handleDeleteTopic(nodeId: string) {
    if (!confirm("Delete this topic node from your roadmap?")) return;
    await fetch(`/api/roadmap/topics/${nodeId}`, { method: "DELETE" });
    setSelectedTopicId(null);
    await loadRoadmap();
  }

  async function handleQuickProblemPatch(
    problemId: string,
    patch: { status?: StatusType; confidenceScore?: number }
  ) {
    await fetch(`/api/questions/${problemId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    await loadRoadmap();
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Interactive Roadmap Tree
          </h1>
          <p className="text-sm text-muted-foreground">
            {editMode
              ? "Edit Mode: Drag nodes, connect blue handles to link prerequisites, or click an edge to remove it."
              : "Click any topic pill to open its question checklist, confidence scores, and LeetCode links."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setEditMode((v) => !v);
              setStatusMessage(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              editMode
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            {editMode ? "Editing Graph" : "Edit Graph"}
          </button>

          {editMode && (
            <>
              <button
                type="button"
                onClick={() => setShowAddTopic(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium hover:bg-accent"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Topic
              </button>
              <button
                type="button"
                onClick={() => handleAutoLayout(false)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium hover:bg-accent"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Auto-Layout Tree
              </button>
              <button
                type="button"
                onClick={handleSaveLayout}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save Layout"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Track Filter Pills */}
      {allTracks.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTrackFilter("")}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              trackFilter === ""
                ? "border-primary bg-primary/15 text-primary"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            All Tracks ({topics.length})
          </button>
          {allTracks.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setTrackFilter(track)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                trackFilter === track
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      )}

      {statusMessage && (
        <div className="rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-xs text-primary">
          {statusMessage}
        </div>
      )}

      {error && (
        <div className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && topics.length === 0 && !error ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/60 px-6 py-16 text-center">
          <Sparkles className="h-9 w-9 text-primary" />
          <h2 className="mt-3 text-lg font-semibold">No roadmap graph yet</h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Seed your consolidated 34-topic Master Roadmap to render the interactive prerequisite tree.
          </p>
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {seeding ? "Seeding..." : "Load Master Roadmap (34 Topics)"}
          </button>
        </div>
      ) : (
        <div className="h-[75vh] min-h-[600px] w-full overflow-hidden rounded-xl border border-border bg-[#16171b]">
          <ReactFlow
            nodes={visibleNodes}
            edges={visibleEdges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onEdgeClick={handleEdgeClick}
            onNodeClick={(_, node) => setSelectedTopicId(node.id)}
            nodesDraggable={editMode}
            nodesConnectable={editMode}
            fitView
            fitViewOptions={{ padding: 0.14 }}
            minZoom={0.35}
            maxZoom={1.6}
            colorMode="dark"
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={22}
              size={1.2}
              color="#333740"
            />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      )}

      {/* Topic Mini-Dashboard Drawer */}
      {selectedTopic && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-lg flex-col border-l border-border bg-background shadow-2xl">
            <div className="flex items-start justify-between border-b border-border p-5">
              <div>
                <span className="rounded bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                  {selectedTopic.track}
                </span>
                <h2 className="mt-1.5 text-lg font-semibold">
                  {selectedTopic.label}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {selectedTopic.stats.solved}/{selectedTopic.stats.total} solved
                  {selectedTopic.stats.avgConfidence !== null
                    ? ` · Avg Confidence ${selectedTopic.stats.avgConfidence.toFixed(1)}/5`
                    : ""}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {editMode && (
                  <button
                    type="button"
                    onClick={() => handleDeleteTopic(selectedTopic.id)}
                    className="rounded-md p-1.5 text-red-400 hover:bg-red-500/15"
                    title="Delete topic node"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedTopicId(null)}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-accent"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
              {selectedTopic.problems.length === 0 ? (
                <p className="rounded-md border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                  No problems assigned to this topic yet. Add problems from the Questions page.
                </p>
              ) : (
                selectedTopic.problems.map((p) => (
                  <div
                    key={p.problemId}
                    className="rounded-lg border border-border bg-card p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-muted-foreground">
                            #{p.leetcodeId ?? "—"}
                          </span>
                          <Link
                            href={`/questions/${p.problemId}`}
                            className="text-sm font-medium hover:text-primary hover:underline"
                          >
                            {p.title}
                          </Link>
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted-foreground hover:text-primary"
                            title="Open on LeetCode"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                        {p.whatItTeaches && (
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {p.whatItTeaches}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {p.attemptCount} tries
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <select
                        value={p.status}
                        onChange={(e) =>
                          handleQuickProblemPatch(p.problemId, {
                            status: e.target.value as StatusType,
                          })
                        }
                        className="rounded border border-input bg-background px-2 py-1 text-xs"
                      >
                        <option value="TODO">To Do</option>
                        <option value="ATTEMPTED">Attempted</option>
                        <option value="SOLVED">Solved</option>
                      </select>

                      <div className="flex items-center gap-1">
                        <span className="mr-1 text-[11px] text-muted-foreground">
                          Conf:
                        </span>
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type="button"
                            onClick={() =>
                              handleQuickProblemPatch(p.problemId, {
                                confidenceScore: score,
                              })
                            }
                            className={`h-6 w-6 rounded border text-xs font-semibold ${
                              p.confidenceScore === score
                                ? CONFIDENCE_COLORS[score]
                                : "border-border bg-background text-muted-foreground"
                            }`}
                          >
                            {score}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Topic Modal */}
      {showAddTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-lg border border-border bg-card p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Add Topic Node</h2>
              <button
                type="button"
                onClick={() => setShowAddTopic(false)}
                className="rounded p-1 text-muted-foreground hover:bg-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddTopic} className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Topic Name *
                </label>
                <input
                  required
                  value={newTopicLabel}
                  onChange={(e) => setNewTopicLabel(e.target.value)}
                  placeholder="e.g. Segment Trees"
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Track
                </label>
                <input
                  value={newTopicTrack}
                  onChange={(e) => setNewTopicTrack(e.target.value)}
                  placeholder="e.g. Advanced Data Structures"
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Create Topic Node
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
