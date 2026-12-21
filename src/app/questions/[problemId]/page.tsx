import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { getProblemGuide } from "@/data/guides";
import { ProblemGuideView } from "@/components/guide/problem-guide-view";

export const dynamic = "force-dynamic";

export default async function QuestionGuidePage({
  params,
}: {
  params: Promise<{ problemId: string }>;
}) {
  const { problemId } = await params;

  const problem = await prisma.problem.findUnique({
    where: { id: problemId },
  });

  if (!problem) {
    notFound();
  }

  const user = await getCurrentUser();
  const userProblem = user
    ? await prisma.userProblem.findUnique({
        where: { userId_problemId: { userId: user.id, problemId: problem.id } },
      })
    : null;

  const guide = getProblemGuide(problem.leetcodeId);

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Problem Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <Link
            href="/questions"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Questions
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground">
              #{problem.leetcodeId ?? "—"}
            </span>
            <h1 className="text-2xl font-bold tracking-tight">
              {problem.title}
            </h1>
            <span
              className={`rounded border px-2 py-0.5 text-xs font-medium ${
                problem.difficulty === "EASY"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : problem.difficulty === "HARD"
                    ? "border-red-500/30 bg-red-500/10 text-red-400"
                    : "border-amber-500/30 bg-amber-500/10 text-amber-400"
              }`}
            >
              {problem.difficulty}
            </span>
          </div>
          {problem.whatItTeaches && (
            <p className="text-sm text-muted-foreground">
              Pattern hint: {problem.whatItTeaches}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {userProblem && (
            <span className="rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
              Status:{" "}
              <strong className="text-foreground">{userProblem.status}</strong> ·
              Conf:{" "}
              <strong className="text-foreground">
                {userProblem.confidenceScore}/5
              </strong>
            </span>
          )}
          <a
            href={problem.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            Solve on LeetCode
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Study Guide Content or Coming Soon */}
      {guide ? (
        <ProblemGuideView guide={guide} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
          <BookOpen className="h-9 w-9 text-muted-foreground" />
          <h2 className="mt-3 text-base font-semibold">
            Study Guide Not Generated Yet for #{problem.leetcodeId}
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Sample interactive guides (description, analogy, animated B&amp;W diagram, simple &amp; optimal code) are currently live for{" "}
            <strong>#3 (Longest Substring Without Repeating Characters)</strong> and{" "}
            <strong>#994 (Rotting Oranges)</strong>. Once you approve the format, we&apos;ll generate all 233 guides!
          </p>
        </div>
      )}
    </div>
  );
}
