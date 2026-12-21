import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const LOCAL_DEV_EMAIL = "dev@local.leetcode-tracker";

/**
 * Returns the authenticated user from Auth.js session.
 * In local development without GitHub OAuth env vars, falls back to a local user.
 * In production, returns null when unauthenticated so every user has an isolated workspace.
 */
export async function getCurrentUser() {
  try {
    const session = await auth();
    if (session?.user?.id) {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
      });
      if (user) return user;
    }
  } catch {
    // Session lookup can fail before OAuth env vars are configured
  }

  const githubConfigured = Boolean(
    process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
  );

  if (process.env.NODE_ENV !== "production" && !githubConfigured) {
    return prisma.user.upsert({
      where: { email: LOCAL_DEV_EMAIL },
      update: {},
      create: {
        email: LOCAL_DEV_EMAIL,
        name: "Local Developer",
      },
    });
  }

  return null;
}
