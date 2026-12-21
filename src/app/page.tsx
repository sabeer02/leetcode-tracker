import Link from "next/link";
import { RoadmapNodeType, RoadmapRelationType } from "@prisma/client";
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  GitFork,
  History,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { LeetCodeSyncCard } from "@/components/sync/leetcode-sync-card";
import { computeEffectiveConfidence } from "@/lib/confidence";

export const dynamic = "force-dynamic";

interface TrackStat {
  track: string;
  solved: number;
  total: number;
  avgConfidence: number | null;
}

interface FocusQuestion {
  problemId: string;
  leetcodeId: number | null;
  title: string;
  difficulty: string;
  status: string;
  confidenceScore: number;
  isDue: boolean;
}

async function getDashboardStats() {
  try {
    const user = await getCurrentUser();
    if (!user) return null;

    const [userProblems, roadmap] = await Promise.all([
      prisma.userProblem.findMany({
        where: { userId: user.id },
        include: {
          problem: {
            select: { id: true, leetcodeId: true, title: true, difficulty: true },
          },
        },
      }),
      prisma.roadmap.findFirst({
        where: { userId: user.id, isDefault: true },
        include: { nodes: true, edges: true },
      }),
    ]);

    const now = new Date();
    const totalProblems = userProblems.length;
    const solvedCount = userProblems.filter((p) => p.status === "SOLVED").length;
    const practiced = userProblems.filter((p) => p.status !== "TODO");
    const avgConfidence =
      practiced.length > 0
        ? practiced.reduce(
            (sum, p) =>
              sum +
              computeEffectiveConfidence({
                status: p.status,
                confidenceScore: p.confidenceScore,
                nextReviewAt: p.nextReviewAt,
                now,
              }),
            0
          ) / practiced.length
        : null;
    const totalAttempts = userProblems.reduce((sum, p) => sum + p.attemptCount, 0);
    const dueForReview = userProblems.filter(
      (p) => p.nextReviewAt && p.nextReviewAt <= now
    ).length;

    // Pick top 6 focus questions (due for review first, then attempted/low confidence, then TODO)
    const focusQuestions: FocusQuestion[] = [...userProblems]
      .sort((a, b) => {
        const aDue = a.nextReviewAt && a.nextReviewAt <= now ? 0 : 1;
        const bDue = b.nextReviewAt && b.nextReviewAt <= now ? 0 : 1;
        if (aDue !== bDue) return aDue - bDue;
        const aRank = a.status === "ATTEMPTED" ? 0 : a.status === "TODO" ? 1 : 2;
        const bRank = b.status === "ATTEMPTED" ? 0 : b.status === "TODO" ? 1 : 2;
        if (aRank !== bRank) return aRank - bRank;
        if (a.confidenceScore !== b.confidenceScore) {
          return a.confidenceScore - b.confidenceScore;
        }
        return (a.problem.leetcodeId ?? 9999) - (b.problem.leetcodeId ?? 9999);
      })
      .slice(0, 6)
      .map((up) => ({
        problemId: up.problemId,
        leetcodeId: up.problem.leetcodeId,
        title: up.problem.title,
        difficulty: up.problem.difficulty,
        status: up.status,
        confidenceScore: up.confidenceScore,
        isDue: Boolean(up.nextReviewAt && up.nextReviewAt <= now),
      }));

    // Build per-track stats
    const trackStats: TrackStat[] = [];
    if (roadmap) {
      const upByProblemId = new Map(userProblems.map((p) => [p.problemId, p]));
      const topicTrackById = new Map<string, string>();
      const trackOrder: string[] = [];

      for (const node of roadmap.nodes) {
        if (node.type === RoadmapNodeType.TOPIC) {
          const track = node.track ?? "Custom";
          topicTrackById.set(node.id, track);
          if (!trackOrder.includes(track)) trackOrder.push(track);
        }
      }

      const problemNodeById = new Map(
        roadmap.nodes
          .filter((n) => n.type === RoadmapNodeType.PROBLEM && n.problemId)
          .map((n) => [n.id, n.problemId as string])
      );

      const problemIdsByTrack = new Map<string, Set<string>>();
      for (const edge of roadmap.edges) {
        if (edge.relationType !== RoadmapRelationType.CONTAINS) continue;
        const track = topicTrackById.get(edge.sourceNodeId);
        const problemId = problemNodeById.get(edge.targetNodeId);
        if (!track || !problemId) continue;
        const set = problemIdsByTrack.get(track) ?? new Set<string>();
        set.add(problemId);
        problemIdsByTrack.set(track, set);
      }

      for (const track of trackOrder) {
        const ids = Array.from(problemIdsByTrack.get(track) ?? []);
        const records = ids
          .map((id) => upByProblemId.get(id))
          .filter((r): r is NonNullable<typeof r> => Boolean(r));
        const solved = records.filter((r) => r.status === "SOLVED").length;
        const trackPracticed = records.filter((r) => r.status !== "TODO");
        const trackAvg =
          trackPracticed.length > 0
            ? trackPracticed.reduce(
                (s, r) =>
                  s +
                  computeEffectiveConfidence({
                    status: r.status,
                    confidenceScore: r.confidenceScore,
                    nextReviewAt: r.nextReviewAt,
                    now,
                  }),
                0
              ) / trackPracticed.length
            : null;
        trackStats.push({
          track,
          solved,
          total: ids.length,
          avgConfidence: trackAvg,
        });
      }
    }

    return {
      leetcodeUsername: user.leetcodeUsername ?? "",
      lastSyncedAt: user.lastSyncedAt ? user.lastSyncedAt.toISOString() : null,
      profileStats: {
        totalSolved: user.leetcodeTotalSolved,
        easySolved: user.leetcodeEasySolved,
        mediumSolved: user.leetcodeMediumSolved,
        hardSolved: user.leetcodeHardSolved,
      },
      totalProblems,
      solvedCount,
      avgConfidence,
      totalAttempts,
      dueForReview,
      trackStats,
      focusQuestions,
    };
  } catch {
    return null;
  }
}

function MiniTreeNode({
  label,
  pct,
}: {
  label: string;
  pct: number;
}) {
  return (
    <div className="w-[126px] rounded-xl border border-cyan-400/40 bg-[#121c30] px-3 py-2 text-center shadow-[0_4px_20px_rgba(14,165,233,0.16)]">
      <div className="truncate text-[11px] font-semibold text-white">{label}</div>
      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/80">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-teal-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const trackPct = (name: string) => {
    const found = stats?.trackStats.find((t) => t.track === name);
    if (!found || found.total === 0) return 0;
    return Math.round((found.solved / found.total) * 100);
  };

  const kpiCards = [
    {
      label: "Roadmap Solved",
      value: stats ? `${stats.solvedCount} / ${stats.totalProblems}` : "0",
      hint:
        stats && stats.totalProblems > 0
          ? `${Math.round((stats.solvedCount / stats.totalProblems) * 100)}% mastered`
          : "Load your 34-topic roadmap in Questions",
      href: "/questions",
      icon: CheckCircle2,
    },
    {
      label: "Auto-Confidence",
      value:
        stats && stats.avgConfidence !== null
          ? `${stats.avgConfidence.toFixed(1)} / 5`
          : "—",
      hint: "Recency + speed + revisit weighted",
      icon: Gauge,
    },
    {
      label: "Total Attempts",
      value: stats ? String(stats.totalAttempts) : "0",
      hint: "Logged across all sessions",
      icon: History,
    },
    {
      label: "Due for Review",
      value: stats ? String(stats.dueForReview) : "0",
      hint: "Open spaced-repetition queue →",
      href: "/questions?due=true",
      icon: ListChecks,
    },
  ];

  return (
    <div className="space-y-10">
      {/* 1. DEDICATED HERO DIV: LeetCode Username Sync + NeetCode-style Visual Tree Preview */}
      <section className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#070b14]/80 p-7 shadow-[0_0_60px_rgba(14,165,233,0.1)] backdrop-blur-md sm:p-10">
        {/* Ambient neon-blue glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Brand Headline + Dedicated Username Input Div */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              DSA Mastery &amp; Spaced Repetition
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                A better way to{" "}
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 bg-clip-text italic text-transparent">
                  Prepare.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Connect your LeetCode username to track solved problems, auto-confidence, Big-O complexity, and interactive step-by-step diagrams across your unified 34-topic roadmap.
              </p>
            </div>

            {/* Dedicated LeetCode Username Sync Box */}
            <LeetCodeSyncCard
              initialUsername={stats?.leetcodeUsername ?? ""}
              initialLastSyncedAt={stats?.lastSyncedAt ?? null}
              initialProfileStats={
                stats?.profileStats ?? {
                  totalSolved: null,
                  easySolved: null,
                  mediumSolved: null,
                  hardSolved: null,
                }
              }
            />

            {/* Hero Metrics Strip */}
            <div className="flex flex-wrap items-center gap-8 border-t border-slate-800/80 pt-5">
              <div>
                <div className="text-2xl font-extrabold text-white">233</div>
                <div className="text-xs text-slate-400">Curated Questions &amp; Guides</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-cyan-300">34</div>
                <div className="text-xs text-slate-400">Pattern Tree Topics</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">6</div>
                <div className="text-xs text-slate-400">Progressive Tracks</div>
              </div>
            </div>
          </div>

          {/* Right: NeetCode-inspired Mini Visual Roadmap Tree Card */}
          <div className="lg:col-span-5">
            <Link
              href="/roadmap"
              className="group block rounded-2xl border border-cyan-500/25 bg-[#0a0f1c]/90 p-5 transition-all hover:border-cyan-400/60 hover:shadow-[0_0_40px_rgba(56,189,248,0.18)]"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Interactive Roadmap Tree
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 transition-colors group-hover:text-cyan-300">
                  Open Tree
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Clean centered mini-tree preview with live track percentages */}
              <div className="flex flex-col items-center space-y-3 py-2">
                <MiniTreeNode label="Foundations" pct={trackPct("Foundations")} />
                <div className="h-4 w-px bg-cyan-500/40" />
                <div className="flex items-center gap-4">
                  <MiniTreeNode
                    label="Linear & Greedy"
                    pct={trackPct("Linear & Greedy")}
                  />
                  <MiniTreeNode
                    label="Recursion & BT"
                    pct={trackPct("Recursion & Backtracking")}
                  />
                </div>
                <div className="h-4 w-px bg-cyan-500/40" />
                <MiniTreeNode label="Trees & Tries" pct={trackPct("Trees & Tries")} />
                <div className="h-4 w-px bg-cyan-500/40" />
                <div className="flex items-center gap-4">
                  <MiniTreeNode label="Graphs" pct={trackPct("Graphs")} />
                  <MiniTreeNode
                    label="Dynamic Prog"
                    pct={trackPct("Dynamic Programming")}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 py-2 text-xs font-semibold text-cyan-300 transition-colors group-hover:bg-cyan-400/20">
                <GitFork className="h-3.5 w-3.5" />
                Explore Full 34-Topic Interactive Tree
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ANALYTICS KPI STRIP */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          const inner = (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {card.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 text-3xl font-extrabold text-white">
                {card.value}
              </div>
              <p className="mt-1 text-xs text-slate-400">{card.hint}</p>
            </>
          );

          if (card.href) {
            return (
              <Link
                key={card.label}
                href={card.href}
                className="block rounded-2xl border border-slate-800/90 bg-[#0a0f1a]/80 p-5 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:shadow-[0_0_24px_rgba(56,189,248,0.12)]"
              >
                {inner}
              </Link>
            );
          }

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-800/90 bg-[#0a0f1a]/80 p-5 backdrop-blur-md"
            >
              {inner}
            </div>
          );
        })}
      </section>

      {/* 3. ANALYTICS BY TRACK + QUESTIONS PREVIEW */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Track Mastery Analytics */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#0a0f1a]/80 p-6 backdrop-blur-md lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Analytics by Roadmap Track
              </h2>
              <p className="text-xs text-slate-400">
                Solved percentage and effective confidence per track
              </p>
            </div>
            <Link
              href="/roadmap"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Open Tree →
            </Link>
          </div>

          {stats && stats.trackStats.length > 0 ? (
            <div className="mt-5 space-y-4">
              {stats.trackStats.map((t) => {
                const pct = t.total > 0 ? Math.round((t.solved / t.total) * 100) : 0;
                return (
                  <div key={t.track} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{t.track}</span>
                      <span className="font-mono text-slate-400">
                        <span className="text-cyan-300">
                          {t.solved}/{t.total}
                        </span>{" "}
                        ({pct}%)
                        {t.avgConfidence !== null
                          ? ` · ${t.avgConfidence.toFixed(1)}★`
                          : ""}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-teal-300 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-slate-700 p-6 text-center text-sm text-slate-400">
              No roadmap seeded yet. Open{" "}
              <Link href="/questions" className="text-cyan-400 hover:underline">
                Questions
              </Link>{" "}
              and click <strong>Load Master Roadmap (34 Topics)</strong>.
            </div>
          )}
        </div>

        {/* Next Up / Focus Questions Preview */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#0a0f1a]/80 p-6 backdrop-blur-md lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Up Next: Questions &amp; Study Guides
              </h2>
              <p className="text-xs text-slate-400">
                Click any question for analogy, animated B&amp;W diagram, and solutions
              </p>
            </div>
            <Link
              href="/questions"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              All 233 Questions →
            </Link>
          </div>

          {stats && stats.focusQuestions.length > 0 ? (
            <div className="mt-4 divide-y divide-slate-800/80">
              {stats.focusQuestions.map((q) => (
                <Link
                  key={q.problemId}
                  href={`/questions/${q.problemId}`}
                  className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-cyan-400/5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-500">
                        #{q.leetcodeId ?? "—"}
                      </span>
                      <span className="truncate text-sm font-medium text-slate-100">
                        {q.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {q.isDue && (
                      <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        Due
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        q.difficulty === "EASY"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : q.difficulty === "HARD"
                            ? "bg-rose-500/15 text-rose-400"
                            : "bg-amber-500/15 text-amber-400"
                      }`}
                    >
                      {q.difficulty}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-slate-700 p-6 text-center text-sm text-slate-400">
              Seed your roadmap on the{" "}
              <Link href="/questions" className="text-cyan-400 hover:underline">
                Questions page
              </Link>{" "}
              to see recommended problems here.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
