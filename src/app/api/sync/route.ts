import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";
import { syncLeetCodeForUser } from "@/lib/leetcode-sync";

export const dynamic = "force-dynamic";

/**
 * Tier 1 LeetCode Sync endpoint.
 * - When called by the Kubernetes CronJob with `x-sync-secret`, syncs all users with a linked leetcodeUsername.
 * - When called from the browser UI by an authenticated user, syncs that user immediately.
 */
export async function POST(request: NextRequest) {
  const cronSecret = process.env.SYNC_CRON_SECRET;
  const providedSecret = request.headers.get("x-sync-secret");

  // Mode A: Kubernetes CronJob batch sync
  if (providedSecret && cronSecret && providedSecret === cronSecret) {
    const users = await prisma.user.findMany({
      where: { leetcodeUsername: { not: null } },
      select: { id: true, leetcodeUsername: true },
    });

    const results = [];
    for (const u of users) {
      try {
        const res = await syncLeetCodeForUser(prisma, u.id);
        results.push({ userId: u.id, ok: true, ...res });
      } catch (err) {
        results.push({
          userId: u.id,
          ok: false,
          error: err instanceof Error ? err.message : "Sync error",
        });
      }
    }

    return NextResponse.json({ mode: "cron", syncedUsers: results.length, results });
  }

  // Mode B: Authenticated user manual sync
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await syncLeetCodeForUser(prisma, user.id);
    return NextResponse.json({ mode: "user", ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Sync failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
