"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  Clock,
  Database,
  ExternalLink,
  Plus,
  Search,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import type {
  DifficultyType,
  QuestionFacets,
  QuestionRow,
  StatusType,
} from "./types";
import { QuestionDrawer } from "./question-drawer";

const CONFIDENCE_COLORS: Record<number, string> = {
  1: "bg-red-500/20 text-red-400 border-red-500/40",
  2: "bg-orange-500/20 text-orange-400 border-orange-500/40",
  3: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  4: "bg-lime-500/20 text-lime-400 border-lime-500/40",
  5: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
};

const DIFFICULTY_COLORS: Record<DifficultyType, string> = {
  EASY: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  MEDIUM: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  HARD: "text-red-400 bg-red-500/10 border-red-500/30",
};

export function QuestionsManager() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState<QuestionRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [dueCount, setDueCount] = useState(0);
  const [facets, setFacets] = useState<QuestionFacets>({ tracks: [], topics: [] });
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [trackFilter, setTrackFilter] = useState("");
  const [topicFilter, setTopicFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");
  const [maxConfidence, setMaxConfidence] = useState("");
  const [dueOnly, setDueOnly] = useState(searchParams.get("due") === "true");

  // Active drawer & modals
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);

  // Add single form state
  const [newLcId, setNewLcId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newDifficulty, setNewDifficulty] = useState<DifficultyType>("MEDIUM");
  const [newTopic, setNewTopic] = useState("");
  const [newTrack, setNewTrack] = useState("Custom");
  const [newHint, setNewHint] = useState("");
  const [submittingAdd, setSubmittingAdd] = useState(false);

  // Bulk import state
  const [bulkTrack, setBulkTrack] = useState("Custom");
  const [bulkText, setBulkText] = useState("");
  const [submittingBulk, setSubmittingBulk] = useState(false);

  const fetchQuestions = useCallback(async () => {
    setError(null);
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (trackFilter) params.set("track", trackFilter);
    if (topicFilter) params.set("topic", topicFilter);
    if (statusFilter) params.set("status", statusFilter);
    if (difficultyFilter) params.set("difficulty", difficultyFilter);
    if (maxConfidence) params.set("maxConfidence", maxConfidence);
    if (dueOnly) params.set("due", "true");

    try {
      const res = await fetch(`/api/questions?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load questions");
      const data = await res.json();
      setItems(data.items ?? []);
      setTotalCount(data.totalCount ?? 0);
      setDueCount(data.dueCount ?? 0);
      setFacets(data.facets ?? { tracks: [], topics: [] });
    } catch (err) {
      console.error(err);
      setError("Could not connect to database. Make sure PostgreSQL is running.");
    } finally {
      setLoading(false);
    }
  }, [search, trackFilter, topicFilter, statusFilter, difficultyFilter, maxConfidence, dueOnly]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchQuestions();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchQuestions]);

  async function handleSeedMasterRoadmap() {
    setSeeding(true);
    setError(null);
    try {
      const res = await fetch("/api/roadmap/seed", { method: "POST" });
      if (!res.ok) throw new Error("Seed failed");
      await fetchQuestions();
    } catch {
      setError("Failed to seed roadmap. Check that PostgreSQL is running and migrations are applied.");
    } finally {
      setSeeding(false);
    }
  }

  async function handleInlinePatch(
    problemId: string,
    patch: { status?: StatusType; confidenceScore?: number }
  ) {
    // Optimistic update
    setItems((prev) =>
      prev.map((row) =>
        row.problemId === problemId ? { ...row, ...patch } : row
      )
    );
    try {
      await fetch(`/api/questions/${problemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
    } catch {
      await fetchQuestions();
    }
  }

  async function handleAddSingle(e: React.FormEvent) {
    e.preventDefault();
    if (!newLcId || !newTopic) return;
    setSubmittingAdd(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "single",
          leetcodeId: Number(newLcId),
          title: newTitle || undefined,
          difficulty: newDifficulty,
          topic: newTopic,
          track: newTrack,
          whatItTeaches: newHint || undefined,
        }),
      });
      if (!res.ok) throw new Error("Add failed");
      setNewLcId("");
      setNewTitle("");
      setNewHint("");
      setShowAddModal(false);
      await fetchQuestions();
    } finally {
      setSubmittingAdd(false);
    }
  }

  async function handleBulkImport(e: React.FormEvent) {
    e.preventDefault();
    if (!bulkText.trim()) return;
    setSubmittingBulk(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "bulk",
          track: bulkTrack,
          text: bulkText,
        }),
      });
      if (!res.ok) throw new Error("Bulk import failed");
      setBulkText("");
      setShowBulkModal(false);
      await fetchQuestions();
    } finally {
      setSubmittingBulk(false);
    }
  }

  async function handleDelete(problemId: string) {
    await fetch(`/api/questions/${problemId}`, { method: "DELETE" });
    setSelectedProblemId(null);
    await fetchQuestions();
  }

  const selectedQuestion =
    items.find((i) => i.problemId === selectedProblemId) ?? null;

  const visibleTopics = trackFilter
    ? facets.topics.filter((t) => t.track === trackFilter)
    : facets.topics;

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Questions &amp; Custom List
          </h1>
          <p className="text-sm text-muted-foreground">
            {totalCount} tracked problems · Click confidence (1–5) or status inline, or open a row to log attempts &amp; Big-O complexity.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDueOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              dueOnly
                ? "border-amber-500 bg-amber-500/20 text-amber-300"
                : "border-border bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            Due for Review ({dueCount})
          </button>
          <button
            type="button"
            onClick={handleSeedMasterRoadmap}
            disabled={seeding}
            className="inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {seeding ? "Seeding..." : "Load Master Roadmap (34 Topics)"}
          </button>
          <button
            type="button"
            onClick={() => setShowBulkModal(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-accent"
          >
            <Upload className="h-3.5 w-3.5" />
            Bulk Import
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Question
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Filter Bar */}
      <div className="grid gap-2.5 rounded-lg border border-border bg-card p-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by #, title, topic, hint..."
            className="w-full rounded-md border border-input bg-background py-1.5 pl-8 pr-3 text-sm"
          />
        </div>

        <select
          value={trackFilter}
          onChange={(e) => {
            setTrackFilter(e.target.value);
            setTopicFilter("");
          }}
          className="rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
        >
          <option value="">All Tracks</option>
          {facets.tracks.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          className="rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
        >
          <option value="">All Topics</option>
          {visibleTopics.map((t) => (
            <option key={t.topic} value={t.topic}>
              {t.topic}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
        >
          <option value="">All Status</option>
          <option value="TODO">To Do</option>
          <option value="ATTEMPTED">Attempted</option>
          <option value="SOLVED">Solved</option>
        </select>

        <div className="flex gap-2">
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="w-1/2 rounded-md border border-input bg-background px-2 py-1.5 text-xs"
          >
            <option value="">Diff</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Med</option>
            <option value="HARD">Hard</option>
          </select>
          <select
            value={maxConfidence}
            onChange={(e) => setMaxConfidence(e.target.value)}
            className="w-1/2 rounded-md border border-input bg-background px-2 py-1.5 text-xs"
          >
            <option value="">Conf</option>
            <option value="2">≤ 2</option>
            <option value="3">≤ 3</option>
            <option value="4">≤ 4</option>
          </select>
        </div>
      </div>

      {/* Empty State */}
      {!loading && totalCount === 0 && !error && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/60 px-6 py-14 text-center">
          <Database className="h-10 w-10 text-primary" />
          <h2 className="mt-4 text-lg font-semibold">Your question list is empty</h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Load your consolidated 34-topic Master Roadmap (all starting fresh as To Do) or paste your own custom list.
          </p>
          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={handleSeedMasterRoadmap}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              {seeding ? "Loading..." : "Seed Consolidated Master Roadmap"}
            </button>
            <button
              type="button"
              onClick={() => setShowBulkModal(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-4 py-2 text-sm font-medium hover:bg-accent"
            >
              <Upload className="h-4 w-4" />
              Bulk Import
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      {items.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Problem</th>
                <th className="px-3 py-3">Topic</th>
                <th className="px-3 py-3">Diff</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Confidence</th>
                <th className="px-3 py-3">Time / Space</th>
                <th className="px-3 py-3 text-center">Tries</th>
                <th className="px-3 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {items.map((row) => (
                <tr
                  key={row.userProblemId}
                  className="transition-colors hover:bg-muted/25"
                >
                  <td className="max-w-xs px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {row.leetcodeId ?? "—"}
                      </span>
                      <Link
                        href={`/questions/${row.problemId}`}
                        className="font-medium text-foreground hover:text-primary hover:underline"
                      >
                        {row.title}
                      </Link>
                      {row.hasGuide && (
                        <Link
                          href={`/questions/${row.problemId}`}
                          className="inline-flex shrink-0 items-center gap-0.5 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400 hover:bg-emerald-500/25"
                          title="Open Study Guide & Animated Diagram"
                        >
                          <BookOpen className="h-2.5 w-2.5" />
                          Guide
                        </Link>
                      )}
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 text-muted-foreground hover:text-primary"
                        title="Open on LeetCode"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    {row.whatItTeaches && (
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {row.whatItTeaches}
                      </p>
                    )}
                  </td>

                  <td className="px-3 py-3">
                    <div className="text-xs font-medium">{row.primaryTopic}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {row.primaryTrack}
                    </div>
                  </td>

                  <td className="px-3 py-3">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-medium ${
                        DIFFICULTY_COLORS[row.difficulty]
                      }`}
                    >
                      {row.difficulty}
                    </span>
                  </td>

                  <td className="px-3 py-3">
                    <select
                      value={row.status}
                      onChange={(e) =>
                        handleInlinePatch(row.problemId, {
                          status: e.target.value as StatusType,
                        })
                      }
                      className="rounded border border-input bg-background px-2 py-1 text-xs"
                    >
                      <option value="TODO">To Do</option>
                      <option value="ATTEMPTED">Attempted</option>
                      <option value="SOLVED">Solved</option>
                    </select>
                  </td>

                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((score) => {
                        const active = row.confidenceScore === score;
                        return (
                          <button
                            key={score}
                            type="button"
                            onClick={() =>
                              handleInlinePatch(row.problemId, {
                                confidenceScore: score,
                              })
                            }
                            className={`h-6 w-6 rounded border text-xs font-semibold transition-colors ${
                              active
                                ? CONFIDENCE_COLORS[score]
                                : "border-border bg-background text-muted-foreground hover:border-foreground/40"
                            }`}
                            title={`Set confidence to ${score}/5`}
                          >
                            {score}
                          </button>
                        );
                      })}
                    </div>
                  </td>

                  <td className="px-3 py-3 font-mono text-xs text-muted-foreground">
                    <div>T: {row.timeComplexity ?? "—"}</div>
                    <div>S: {row.spaceComplexity ?? "—"}</div>
                  </td>

                  <td className="px-3 py-3 text-center font-mono text-xs">
                    <div>{row.attemptCount}</div>
                    {row.nextReviewAt && (
                      <div
                        className={`text-[10px] ${
                          new Date(row.nextReviewAt) <= new Date()
                            ? "font-semibold text-amber-400"
                            : "text-muted-foreground"
                        }`}
                      >
                        {new Date(row.nextReviewAt) <= new Date()
                          ? "Due now"
                          : `Rev ${new Date(row.nextReviewAt).toLocaleDateString()}`}
                      </div>
                    )}
                  </td>

                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedProblemId(row.problemId)}
                      className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent"
                    >
                      Log / Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail & Attempt Drawer */}
      {selectedQuestion && (
        <QuestionDrawer
          question={selectedQuestion}
          onClose={() => setSelectedProblemId(null)}
          onUpdated={fetchQuestions}
          onDeleted={handleDelete}
        />
      )}

      {/* Add Single Question Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-border bg-card p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Add Question to List</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded p-1 text-muted-foreground hover:bg-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddSingle} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">
                    LeetCode # *
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    placeholder="e.g. 146"
                    value={newLcId}
                    onChange={(e) => setNewLcId(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">
                    Difficulty
                  </label>
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value as DifficultyType)}
                    className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                  >
                    <option value="EASY">Easy</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HARD">Hard</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Title (optional — auto-fills if known)
                </label>
                <input
                  placeholder="e.g. LRU Cache"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">
                    Topic *
                  </label>
                  <input
                    required
                    list="existing-topics"
                    placeholder="e.g. Linked List Manipulation"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                  />
                  <datalist id="existing-topics">
                    {facets.topics.map((t) => (
                      <option key={t.topic} value={t.topic} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">
                    Track
                  </label>
                  <input
                    value={newTrack}
                    onChange={(e) => setNewTrack(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  What It Teaches (optional)
                </label>
                <input
                  placeholder="e.g. HashMap + Doubly Linked List"
                  value={newHint}
                  onChange={(e) => setNewHint(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={submittingAdd}
                className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
              >
                {submittingAdd ? "Adding..." : "Add Question"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Bulk Import Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-lg border border-border bg-card p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">
                Bulk Import Questions (Pattern Format)
              </h2>
              <button
                type="button"
                onClick={() => setShowBulkModal(false)}
                className="rounded p-1 text-muted-foreground hover:bg-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Paste one topic per line using <code className="rounded bg-muted px-1">Topic Name: id, id, id</code> format.
            </p>
            <form onSubmit={handleBulkImport} className="mt-3 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Track Name (for any newly created topics)
                </label>
                <input
                  value={bulkTrack}
                  onChange={(e) => setBulkTrack(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
              <textarea
                required
                rows={7}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={`1. Sliding Window: 3, 76, 209, 424, 567, 904\n2. Two Pointers: 11, 15, 16, 18, 42, 167`}
                className="w-full rounded-md border border-input bg-background p-2.5 font-mono text-xs"
              />
              <button
                type="submit"
                disabled={submittingBulk}
                className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
              >
                {submittingBulk ? "Importing..." : "Import Into My List"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
