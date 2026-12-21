"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  History,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { AttemptOutcomeType, DifficultyType, QuestionRow } from "./types";

interface QuestionDrawerProps {
  question: QuestionRow;
  onClose: () => void;
  onUpdated: () => Promise<void>;
  onDeleted: (problemId: string) => Promise<void>;
}

const COMPLEXITY_PRESETS = [
  "O(1)",
  "O(log n)",
  "O(n)",
  "O(n log n)",
  "O(n^2)",
  "O(V + E)",
  "O(m * n)",
  "O(2^n)",
];

export function QuestionDrawer({
  question,
  onClose,
  onUpdated,
  onDeleted,
}: QuestionDrawerProps) {
  // Attempt form state
  const [outcome, setOutcome] = useState<AttemptOutcomeType>("SOLVED");
  const [autoConfidenceMode, setAutoConfidenceMode] = useState<boolean>(true);
  const [attemptConfidence, setAttemptConfidence] = useState<number>(
    question.confidenceScore || 3
  );
  const [durationMinutes, setDurationMinutes] = useState<string>("");
  const [attemptTime, setAttemptTime] = useState<string>(
    question.timeComplexity ?? ""
  );
  const [attemptSpace, setAttemptSpace] = useState<string>(
    question.spaceComplexity ?? ""
  );
  const [takeaways, setTakeaways] = useState<string>("");
  const [loggingAttempt, setLoggingAttempt] = useState(false);

  // Edit metadata & notes state
  const [title, setTitle] = useState(question.title);
  const [difficulty, setDifficulty] = useState<DifficultyType>(question.difficulty);
  const [whatItTeaches, setWhatItTeaches] = useState(question.whatItTeaches ?? "");
  const [timeComplexity, setTimeComplexity] = useState(question.timeComplexity ?? "");
  const [spaceComplexity, setSpaceComplexity] = useState(question.spaceComplexity ?? "");
  const [notes, setNotes] = useState(question.notes ?? "");
  const [savingDetails, setSavingDetails] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleLogAttempt(e: React.FormEvent) {
    e.preventDefault();
    setLoggingAttempt(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/questions/${question.problemId}/attempts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          outcome,
          ...(autoConfidenceMode ? {} : { confidenceScore: attemptConfidence }),
          durationMinutes: durationMinutes ? Number(durationMinutes) : undefined,
          timeComplexity: attemptTime || undefined,
          spaceComplexity: attemptSpace || undefined,
          takeaways: takeaways || undefined,
        }),
      });
      if (!res.ok) throw new Error("Failed to log attempt");
      const json = await res.json();
      setDurationMinutes("");
      setTakeaways("");
      if (attemptTime) setTimeComplexity(attemptTime);
      if (attemptSpace) setSpaceComplexity(attemptSpace);
      setFeedback(
        autoConfidenceMode && json.autoConfidence
          ? `Attempt logged · Auto-confidence: ${json.autoConfidence.score}/5 (${json.autoConfidence.reason}).`
          : "Attempt logged and next review scheduled."
      );
      await onUpdated();
    } catch {
      setFeedback("Error logging attempt.");
    } finally {
      setLoggingAttempt(false);
    }
  }

  async function handleSaveDetails(e: React.FormEvent) {
    e.preventDefault();
    setSavingDetails(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/questions/${question.problemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          difficulty,
          whatItTeaches: whatItTeaches || null,
          timeComplexity: timeComplexity || null,
          spaceComplexity: spaceComplexity || null,
          notes: notes || null,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      setFeedback("Details saved.");
      await onUpdated();
    } catch {
      setFeedback("Error saving details.");
    } finally {
      setSavingDetails(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-border bg-background shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border p-5">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground">
                #{question.leetcodeId ?? "—"}
              </span>
              <span className="rounded bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                {question.primaryTrack}
              </span>
              <span className="text-xs text-muted-foreground">
                {question.topics.join(" · ")}
              </span>
            </div>
            <h2 className="text-lg font-semibold leading-snug">
              {question.title}
            </h2>
            <a
              href={question.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              Open on LeetCode
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {feedback && (
            <div className="rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-xs text-primary">
              {feedback}
            </div>
          )}

          {/* Log New Attempt */}
          <form
            onSubmit={handleLogAttempt}
            className="space-y-4 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Log New Attempt (Total: {question.attemptCount})
              </h3>
              {question.nextReviewAt && (
                <span className="text-xs text-muted-foreground">
                  Next review:{" "}
                  {new Date(question.nextReviewAt).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Outcome
                </label>
                <select
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value as AttemptOutcomeType)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                >
                  <option value="SOLVED">Solved</option>
                  <option value="PARTIAL">Partial / Needed Hint</option>
                  <option value="FAILED">Failed / Stuck</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Duration (mins)
                </label>
                <input
                  type="number"
                  min={1}
                  max={600}
                  placeholder="e.g. 25"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs text-muted-foreground">
                  Confidence After Attempt
                </label>
                <button
                  type="button"
                  onClick={() => setAutoConfidenceMode((v) => !v)}
                  className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                    autoConfidenceMode
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {autoConfidenceMode ? "Auto-Calculated ✓" : "Manual Override"}
                </button>
              </div>
              {autoConfidenceMode ? (
                <div className="rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-primary">
                  Auto-computed from outcome ({outcome}), solve speed vs. {question.difficulty} target, and revisit consistency. Click &quot;Auto-Calculated&quot; to override manually.
                </div>
              ) : (
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      type="button"
                      onClick={() => setAttemptConfidence(score)}
                      className={`flex-1 rounded-md border py-1.5 text-xs font-semibold transition-colors ${
                        attemptConfidence === score
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Time Complexity
                </label>
                <input
                  list="complexity-presets"
                  placeholder="e.g. O(n log n)"
                  value={attemptTime}
                  onChange={(e) => setAttemptTime(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 font-mono text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Space Complexity
                </label>
                <input
                  list="complexity-presets"
                  placeholder="e.g. O(n)"
                  value={attemptSpace}
                  onChange={(e) => setAttemptSpace(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 font-mono text-xs"
                />
              </div>
            </div>
            <datalist id="complexity-presets">
              {COMPLEXITY_PRESETS.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>

            <div>
              <label className="mb-1 block text-xs text-muted-foreground">
                Takeaways / Mistakes to Avoid
              </label>
              <textarea
                rows={2}
                placeholder="What pattern clicked? Any edge cases missed?"
                value={takeaways}
                onChange={(e) => setTakeaways(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loggingAttempt}
              className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loggingAttempt ? "Logging..." : "+ Log Attempt"}
            </button>
          </form>

          {/* Edit Question Details & Notes */}
          <form
            onSubmit={handleSaveDetails}
            className="space-y-3 rounded-lg border border-border bg-card p-4"
          >
            <h3 className="text-sm font-semibold">Edit Question &amp; Personal Notes</h3>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="mb-1 block text-xs text-muted-foreground">
                  Title
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyType)}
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
                What It Teaches (Pattern Hint)
              </label>
              <input
                value={whatItTeaches}
                onChange={(e) => setWhatItTeaches(e.target.value)}
                placeholder="e.g. Multi-source BFS with level loop"
                className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Best Time Complexity
                </label>
                <input
                  list="complexity-presets"
                  value={timeComplexity}
                  onChange={(e) => setTimeComplexity(e.target.value)}
                  placeholder="O(n)"
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 font-mono text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">
                  Best Space Complexity
                </label>
                <input
                  list="complexity-presets"
                  value={spaceComplexity}
                  onChange={(e) => setSpaceComplexity(e.target.value)}
                  placeholder="O(1)"
                  className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-muted-foreground">
                Notes / Approach
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write key invariants, edge cases, or template reminders..."
                className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Remove "${question.title}" from your list?`)) {
                    onDeleted(question.problemId);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-destructive/50 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-destructive/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove from List
              </button>

              <button
                type="submit"
                disabled={savingDetails}
                className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3.5 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-accent disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {savingDetails ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>

          {/* Attempt History */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <History className="h-4 w-4 text-muted-foreground" />
              Attempt History ({question.attemptLogs.length})
            </h3>
            {question.attemptLogs.length === 0 ? (
              <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                No attempts logged yet. Use the form above after practicing.
              </p>
            ) : (
              <div className="space-y-2">
                {question.attemptLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-md border border-border bg-card p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded px-1.5 py-0.5 font-medium ${
                          log.outcome === "SOLVED"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : log.outcome === "PARTIAL"
                              ? "bg-amber-500/15 text-amber-400"
                              : "bg-red-500/15 text-red-400"
                        }`}
                      >
                        {log.outcome}
                      </span>
                      <span className="flex items-center gap-2 text-muted-foreground">
                        {log.durationMinutes && (
                          <span className="inline-flex items-center gap-0.5">
                            <Clock className="h-3 w-3" />
                            {log.durationMinutes}m
                          </span>
                        )}
                        <span>
                          {new Date(log.attemptedAt).toLocaleDateString()}
                        </span>
                      </span>
                    </div>
                    {(log.timeComplexity || log.spaceComplexity) && (
                      <div className="mt-1.5 flex gap-3 font-mono text-[11px] text-muted-foreground">
                        {log.timeComplexity && <span>Time: {log.timeComplexity}</span>}
                        {log.spaceComplexity && <span>Space: {log.spaceComplexity}</span>}
                      </div>
                    )}
                    {log.takeaways && (
                      <p className="mt-1.5 text-muted-foreground">{log.takeaways}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
