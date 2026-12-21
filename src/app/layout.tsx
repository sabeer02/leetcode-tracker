import type { Metadata } from "next";
import Link from "next/link";
import { Code2, Github, GitFork, LayoutDashboard, ListChecks, LogOut } from "lucide-react";
import { auth, signIn, signOut } from "@/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leetcoderz — DSA Dashboard & Roadmap",
  description:
    "Track solved LeetCode questions, auto-confidence scores, complexity, attempts, animated guides, and editable roadmap graphs.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let session = null;
  try {
    session = await auth();
  } catch {
    session = null;
  }

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#04060a] text-foreground">
        <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border border-cyan-500/20 bg-[#0a0f1a]/85 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:px-5">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-400 ring-1 ring-cyan-400/40">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="text-sm sm:text-base">
                  Leet<span className="text-cyan-400">coderz</span>
                </span>
              </Link>

              <nav className="hidden items-center gap-1 sm:flex">
                <Link
                  href="/"
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link
                  href="/questions"
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <ListChecks className="h-4 w-4" />
                  Questions
                </Link>
                <Link
                  href="/roadmap"
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-slate-300 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <GitFork className="h-4 w-4" />
                  Roadmap Tree
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              {session?.user ? (
                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-slate-400 sm:inline">
                    {session.user.name ?? session.user.email}
                  </span>
                  <form
                    action={async () => {
                      "use server";
                      await signOut();
                    }}
                  >
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign out
                    </button>
                  </form>
                </div>
              ) : (
                <form
                  action={async () => {
                    "use server";
                    await signIn("github");
                  }}
                >
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-400/20"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Sign in with GitHub
                  </button>
                </form>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
