import { prisma } from "@/lib/prisma";

const DEFAULT_USER_EMAIL = "dev@local.leetcode-tracker";

/**
 * Returns (or initializes) the single workspace user profile.
 */
export async function getCurrentUser() {
  return prisma.user.upsert({
    where: { email: DEFAULT_USER_EMAIL },
    update: {},
    create: {
      email: DEFAULT_USER_EMAIL,
      name: "LeetCode User",
    },
  });
}
