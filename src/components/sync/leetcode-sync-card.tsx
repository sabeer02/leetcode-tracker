"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckSquare, RefreshCw, UserCheck, X } from "lucide-react";

interface LeetCodeProfileStats {
  totalSolved: number | null;
  easySolved: number | null;
  mediumSolved: number | null;
  hardSolved: number | null;
}

interface LeetCodeSyncCardProps {
  initialUsername: string;
  initialLastSyncedAt: string | null;
  initialProfileStats: LeetCodeProfileStats;
}

export function LeetCodeSyncCard({
  initialUsername,
  initialLastSyncedAt,
  initialProfileStats,
}: LeetCodeSyncCardProps) {
  const router = useRouter();
  const [username, setUsername] = useState(initialUsername);
  const [lastSyncedAt, setLastSyncedAt] = useState(initialLastSyncedAt);
  const [profileStats, setProfileStats] =
    useState<LeetCodeProfileStats>(initialProfileStats);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  // Bulk mark solved modal
  const [showBulkMark, setShowBulkMark] = useState(false);
  const [bulkInput, setBulkInput] = useState("");
  const [bulkConfidence, setBulkConfidence] = useState(3);
  const [submittingBulk, setSubmittingBulk] = useState(false);

  async function handleSyncSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim()) return;
    setSyncing(true);
    setMessage(null);
    setIsError(false);
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leetcodeUsername: username.trim() }),
      });
      const res = await fetch("/api/sync", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sync failed");
      setLastSyncedAt(data.syncedAt);
      if (data.profileStats) {
        setProfileStats(data.profileStats);
      }
      setMessage(
        `Synced @${data.username}: ${data.profileStats?.totalSolved ?? 0} total solved · ${data.matchedAndMarkedSolved} roadmap problem(s) updated.`
      );
      router.refresh();
    } catch (err) {
      setIsError(true);
      setMessage(err instanceof Error ? err.message : "Sync failed.");
    } finally {
      setSyncing(false);
    }
  }

  async function handleBulkMarkSolved(e: React.FormEvent) {
    e.preventDefault();
    if (!bulkInput.trim()) return;
    setSubmittingBulk(true);
    setMessage(null);
    setIsError(false);
    try {
      const res = await fetch("/api/questions/bulk-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: bulkInput,
          status: "SOLVED",
          confidenceScore: bulkConfidence,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Bulk update failed");
      setBulkInput("");
      setShowBulkMark(false);
      setMessage(`Marked ${data.updatedCount} roadmap problem(s) as Solved.`);
      router.refresh();
    } catch (err) {
      setIsError(true);
      setMessage(err instanceof Error ? err.message : "Bulk update failed.");
    } finally {
      setSubmittingBulk(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Dedicated LeetCode Username Input Bar */}
      <form
        onSubmit={handleSyncSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <UserCheck className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-400" />
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your LeetCode username (e.g. sabeer02)"
            className="h-12 w-full rounded-full border border-cyan-500/30 bg-[#05080f] pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>
        <button
          type="submit"
          disabled={syncing || !username.trim()}
          className="neon-pill-btn inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-all disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
          {syncing ? "Syncing..." : "Sync Profile"}
        </button>
        <button
          type="button"
          onClick={() => setShowBulkMark(true)}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-full border border-slate-600 bg-transparent px-5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
        >
          <CheckSquare className="h-4 w-4" />
          Bulk Mark
        </button>
      </form>

      {/* Synced LeetCode Profile Pill Strip */}
      {typeof profileStats.totalSolved === "number" && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-cyan-500/20 bg-cyan-950/20 px-4 py-2.5 text-xs">
          <span className="font-semibold text-white">
            @{username} ·{" "}
            <span className="text-cyan-300">{profileStats.totalSolved} Solved</span>
          </span>
          <span className="text-emerald-400">Easy {profileStats.easySolved ?? 0}</span>
          <span className="text-amber-400">Medium {profileStats.mediumSolved ?? 0}</span>
          <span className="text-rose-400">Hard {profileStats.hardSolved ?? 0}</span>
          {lastSyncedAt && (
            <span className="ml-auto text-[11px] text-slate-400">
              Synced {new Date(lastSyncedAt).toLocaleString()}
            </span>
          )}
        </div>
      )}

      {message && (
        <p className={`text-xs ${isError ? "text-rose-400" : "text-cyan-300"}`}>
          {message}
        </p>
      )}

      {/* Bulk Mark Solved Modal */}
      {showBulkMark && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-cyan-500/30 bg-[#0b101b] p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">
                Bulk Mark Solved Problems
              </h3>
              <button
                type="button"
                onClick={() => setShowBulkMark(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Paste LeetCode problem numbers, slugs, or URLs (separated by commas or newlines) to mark them Solved in your roadmap.
            </p>
            <form onSubmit={handleBulkMarkSolved} className="mt-3 space-y-3">
              <textarea
                required
                rows={5}
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                placeholder="1, 3, 11, 15, 42, 76, two-sum"
                className="w-full rounded-lg border border-slate-700 bg-[#05080f] p-2.5 font-mono text-xs text-white"
              />
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Initial Confidence Score (1–5)
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setBulkConfidence(s)}
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold ${
                        bulkConfidence === s
                          ? "border-cyan-400 bg-cyan-400 text-slate-950"
                          : "border-slate-700 bg-slate-900 text-slate-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                disabled={submittingBulk}
                className="neon-pill-btn w-full rounded-full py-2.5 text-sm font-bold disabled:opacity-50"
              >
                {submittingBulk ? "Updating..." : "Mark as Solved"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
