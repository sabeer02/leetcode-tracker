import type { AttemptOutcome, Difficulty, ProblemStatus } from "@prisma/client";

const DAY_MS = 1000 * 60 * 60 * 24;

function clampConfidence(val: number): number {
  return Math.max(1, Math.min(5, Math.round(val)));
}

/**
 * Auto-calculates confidence (1–5) from LeetCode sync signals:
 * - SOLVED baseline = 3
 * - Solved within last 7 days = +1 (4/5, fresh in memory)
 * - Solved 30–89 days ago = -1 (2/5, getting rusty)
 * - Solved 90+ days ago = -2 (1/5, needs refresher)
 * - ATTEMPTED (notac) = 1
 */
export function computeSyncConfidence(params: {
  status: ProblemStatus;
  solvedAt?: Date | null;
  now?: Date;
}): number {
  const { status, solvedAt, now = new Date() } = params;
  if (status !== "SOLVED") return 1;

  let score = 3;
  if (solvedAt) {
    const ageDays = (now.getTime() - solvedAt.getTime()) / DAY_MS;
    if (ageDays <= 7) score += 1;
    else if (ageDays >= 90) score -= 2;
    else if (ageDays >= 30) score -= 1;
  }
  return clampConfidence(score);
}

/**
 * Auto-calculates confidence (1–5) when logging a practice attempt:
 * - Outcome base: SOLVED = 3, PARTIAL = 2, FAILED = 1
 * - Speed bonus/penalty (for SOLVED) against difficulty target:
 *   EASY: 15m, MEDIUM: 25m, HARD: 40m
 *   <= target => +1, > 2x target => -1
 * - Consistency bonus: if SOLVED on a revisit (priorAttempts >= 1) => +1
 */
export function computeAttemptConfidence(params: {
  outcome: AttemptOutcome;
  difficulty: Difficulty;
  durationMinutes?: number | null;
  priorAttemptCount: number;
}): { score: number; reason: string } {
  const { outcome, difficulty, durationMinutes, priorAttemptCount } = params;

  const reasons: string[] = [];
  let score = outcome === "SOLVED" ? 3 : outcome === "PARTIAL" ? 2 : 1;
  reasons.push(
    outcome === "SOLVED"
      ? "Solved (base 3)"
      : outcome === "PARTIAL"
        ? "Partial (base 2)"
        : "Failed (base 1)"
  );

  if (outcome === "SOLVED") {
    const targetMins =
      difficulty === "EASY" ? 15 : difficulty === "HARD" ? 40 : 25;

    if (typeof durationMinutes === "number" && durationMinutes > 0) {
      if (durationMinutes <= targetMins) {
        score += 1;
        reasons.push(`fast ≤${targetMins}m (+1)`);
      } else if (durationMinutes > targetMins * 2) {
        score -= 1;
        reasons.push(`slow >${targetMins * 2}m (-1)`);
      }
    }

    if (priorAttemptCount >= 1) {
      score += 1;
      reasons.push("re-solve consistency (+1)");
    }
  }

  return {
    score: clampConfidence(score),
    reason: reasons.join(" · "),
  };
}

/**
 * Applies gentle time-decay to confidence when a problem is overdue past `nextReviewAt`.
 * Used for analytics & review prioritization without overwriting manual ratings.
 */
export function computeEffectiveConfidence(params: {
  status: ProblemStatus;
  confidenceScore: number;
  nextReviewAt?: Date | null;
  now?: Date;
}): number {
  const { status, confidenceScore, nextReviewAt, now = new Date() } = params;
  if (status === "TODO") return confidenceScore;
  if (!nextReviewAt) return clampConfidence(confidenceScore);

  const overdueDays = (now.getTime() - nextReviewAt.getTime()) / DAY_MS;
  if (overdueDays >= 45) return clampConfidence(confidenceScore - 2);
  if (overdueDays >= 14) return clampConfidence(confidenceScore - 1);
  return clampConfidence(confidenceScore);
}
