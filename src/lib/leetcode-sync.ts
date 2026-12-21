import { Difficulty, PrismaClient } from "@prisma/client";
import { computeNextReviewDate, repairProblemUrlsFromCatalog } from "@/lib/seed-roadmap";
import { computeSyncConfidence } from "@/lib/confidence";

const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

interface RecentAcSubmission {
  id?: string;
  title: string;
  titleSlug: string;
  timestamp: string;
}

interface QuestionMeta {
  questionFrontendId: string;
  title: string;
  titleSlug: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface AcSubmissionStat {
  difficulty: string;
  count: number;
  submissions: number;
}

async function fetchLeetCodeGraphQL<T>(
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`LeetCode GraphQL returned HTTP ${res.status}`);
    }

    const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
    if (json.errors?.length) {
      throw new Error(json.errors[0].message);
    }
    if (!json.data) {
      throw new Error("Empty response from LeetCode GraphQL");
    }
    return json.data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchUserProfileAndRecentAc(username: string): Promise<{
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  recentAccepted: RecentAcSubmission[];
}> {
  const query = `
    query userProfileAndRecentAc($username: String!, $limit: Int!) {
      matchedUser(username: $username) {
        username
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
        }
      }
      recentAcSubmissionList(username: $username, limit: $limit) {
        id
        title
        titleSlug
        timestamp
      }
    }
  `;

  const data = await fetchLeetCodeGraphQL<{
    matchedUser: {
      username: string;
      submitStatsGlobal: { acSubmissionNum: AcSubmissionStat[] };
    } | null;
    recentAcSubmissionList: RecentAcSubmission[] | null;
  }>(query, { username, limit: 100 });

  if (!data.matchedUser) {
    throw new Error(`LeetCode user "${username}" not found.`);
  }

  const stats = data.matchedUser.submitStatsGlobal?.acSubmissionNum ?? [];
  const getCount = (diff: string) =>
    stats.find((s) => s.difficulty.toLowerCase() === diff.toLowerCase())?.count ?? 0;

  return {
    totalSolved: getCount("All"),
    easySolved: getCount("Easy"),
    mediumSolved: getCount("Medium"),
    hardSolved: getCount("Hard"),
    recentAccepted: data.recentAcSubmissionList ?? [],
  };
}

export async function fetchQuestionBySlug(
  titleSlug: string
): Promise<QuestionMeta | null> {
  const query = `
    query questionData($titleSlug: String!) {
      question(titleSlug: $titleSlug) {
        questionFrontendId
        title
        titleSlug
        difficulty
      }
    }
  `;
  try {
    const data = await fetchLeetCodeGraphQL<{ question: QuestionMeta | null }>(
      query,
      { titleSlug }
    );
    return data.question;
  } catch {
    return null;
  }
}

export async function fetchQuestionByFrontendId(
  leetcodeId: number
): Promise<QuestionMeta | null> {
  const query = `
    query searchById($filters: QuestionListFilterInput) {
      questionList(categorySlug: "", limit: 20, skip: 0, filters: $filters) {
        data {
          questionFrontendId
          title
          titleSlug
          difficulty
        }
      }
    }
  `;
  try {
    const data = await fetchLeetCodeGraphQL<{
      questionList: { data: QuestionMeta[] };
    }>(query, { filters: { searchKeywords: String(leetcodeId) } });
    return (
      data.questionList.data.find(
        (q) => Number(q.questionFrontendId) === leetcodeId
      ) ?? null
    );
  } catch {
    return null;
  }
}

function mapDifficulty(diff: string): Difficulty {
  const upper = diff.toUpperCase();
  if (upper === "EASY") return "EASY";
  if (upper === "HARD") return "HARD";
  return "MEDIUM";
}

export interface SyncUserResult {
  username: string;
  profileStats: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
  };
  recentAcceptedFetched: number;
  matchedAndMarkedSolved: number;
  urlsRepaired: number;
  syncedAt: string;
}

/**
 * Tier 1 Sync:
 * 1. Repairs any placeholder problem titles/URLs using the official catalog.
 * 2. Fetches public LeetCode profile totals (All/Easy/Medium/Hard) + recent AC submissions.
 *    Note: LeetCode's public GraphQL API caps `recentAcSubmissionList` at the 20 most recent ACs.
 * 3. Marks any matching roadmap problems as SOLVED.
 */
export async function syncLeetCodeForUser(
  prisma: PrismaClient,
  userId: string
): Promise<SyncUserResult> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, leetcodeUsername: true },
  });

  if (!user?.leetcodeUsername) {
    throw new Error("No LeetCode username linked for this user.");
  }

  const urlsRepaired = await repairProblemUrlsFromCatalog(prisma);
  const username = user.leetcodeUsername.trim();
  const { totalSolved, easySolved, mediumSolved, hardSolved, recentAccepted } =
    await fetchUserProfileAndRecentAc(username);

  const latestBySlug = new Map<string, RecentAcSubmission>();
  for (const sub of recentAccepted) {
    const existing = latestBySlug.get(sub.titleSlug);
    if (!existing || Number(sub.timestamp) > Number(existing.timestamp)) {
      latestBySlug.set(sub.titleSlug, sub);
    }
  }

  const userProblems = await prisma.userProblem.findMany({
    where: { userId },
    include: { problem: true },
  });

  const bySlug = new Map(userProblems.map((up) => [up.problem.slug, up]));
  const byTitleLower = new Map(
    userProblems.map((up) => [up.problem.title.toLowerCase(), up])
  );
  const byLeetCodeId = new Map(
    userProblems
      .filter((up) => up.problem.leetcodeId !== null)
      .map((up) => [up.problem.leetcodeId as number, up])
  );

  let matchedAndMarkedSolved = 0;

  for (const [slug, sub] of latestBySlug.entries()) {
    let matched =
      bySlug.get(slug) ?? byTitleLower.get(sub.title.toLowerCase()) ?? null;

    if (!matched) {
      const meta = await fetchQuestionBySlug(slug);
      if (meta) {
        const frontendId = Number(meta.questionFrontendId);
        if (Number.isInteger(frontendId)) {
          matched = byLeetCodeId.get(frontendId) ?? null;
          if (matched && matched.problem.slug !== meta.titleSlug) {
            await prisma.problem.update({
              where: { id: matched.problem.id },
              data: {
                title: meta.title,
                slug: meta.titleSlug,
                difficulty: mapDifficulty(meta.difficulty),
                url: `https://leetcode.com/problems/${meta.titleSlug}/`,
              },
            });
          }
        }
      }
    }

    if (matched) {
      const solvedDate = new Date(Number(sub.timestamp) * 1000);
      const shouldUpdate =
        matched.status !== "SOLVED" ||
        !matched.lastAttemptedAt ||
        solvedDate > matched.lastAttemptedAt;

      if (shouldUpdate) {
        const autoConfidence =
          matched.confidenceScore <= 1
            ? computeSyncConfidence({ status: "SOLVED", solvedAt: solvedDate })
            : matched.confidenceScore;

        await prisma.userProblem.update({
          where: { id: matched.id },
          data: {
            status: "SOLVED",
            confidenceScore: autoConfidence,
            attemptCount: matched.attemptCount === 0 ? 1 : matched.attemptCount,
            lastAttemptedAt: solvedDate,
            nextReviewAt:
              matched.nextReviewAt ?? computeNextReviewDate(autoConfidence, solvedDate),
          },
        });
        matchedAndMarkedSolved++;
      }
    }
  }

  const now = new Date();
  await prisma.user.update({
    where: { id: userId },
    data: {
      leetcodeTotalSolved: totalSolved,
      leetcodeEasySolved: easySolved,
      leetcodeMediumSolved: mediumSolved,
      leetcodeHardSolved: hardSolved,
      lastSyncedAt: now,
    },
  });

  return {
    username,
    profileStats: { totalSolved, easySolved, mediumSolved, hardSolved },
    recentAcceptedFetched: latestBySlug.size,
    matchedAndMarkedSolved,
    urlsRepaired,
    syncedAt: now.toISOString(),
  };
}
