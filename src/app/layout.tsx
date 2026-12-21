import type { Metadata } from "next";
import Link from "next/link";
import { Code2, GitFork, LayoutDashboard, ListChecks } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leetcoderz — DSA Dashboard & Roadmap",
  description:
    "Track solved LeetCode questions, auto-confidence scores, complexity, attempts, animated guides, and editable roadmap graphs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#04060a] text-foreground">
        <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border border-cyan-500/20 bg-[#0a0f1a]/80 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:px-5">
            <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-400 ring-1 ring-cyan-400/40">
                <Code2 className="h-4 w-4" />
              </span>
              <span className="text-sm sm:text-base">
                Leet<span className="text-cyan-400">coderz</span>
              </span>
            </Link>

            <nav className="flex items-center gap-1">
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
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
