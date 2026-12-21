"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Eye,
  EyeOff,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { CodeSolution, ProblemGuide } from "@/data/guides/types";
import { BWStepDiagram } from "./bw-step-diagram";

interface ProblemGuideViewProps {
  guide: ProblemGuide;
}

function SolutionCard({
  solution,
  badge,
  revealed,
  onToggle,
}: {
  solution: CodeSolution;
  badge: string;
  revealed: boolean;
  onToggle: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(solution.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <div>
          <span className="rounded bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">
            {badge}
          </span>
          <h3 className="mt-1.5 text-sm font-semibold">{solution.title}</h3>
          <div className="mt-1 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">
            <span>Time: {solution.timeComplexity}</span>
            <span>Space: {solution.spaceComplexity}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {revealed && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary px-2.5 py-1.5 text-xs font-medium hover:bg-accent"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent"
          >
            {revealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Code
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal Code
              </>
            )}
          </button>
        </div>
      </div>

      {revealed && (
        <>
          <p className="border-y border-border bg-background/40 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            {solution.intuition}
          </p>
          <pre className="flex-1 overflow-x-auto bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{solution.code}</code>
          </pre>
        </>
      )}
    </div>
  );
}

export function ProblemGuideView({ guide }: ProblemGuideViewProps) {
  const [showAnalogy, setShowAnalogy] = useState(true);
  const [showDiagram, setShowDiagram] = useState(false);
  const [showSimple, setShowSimple] = useState(false);
  const [showOptimal, setShowOptimal] = useState(false);

  const allRevealed = showAnalogy && showDiagram && showSimple && showOptimal;

  function toggleAll() {
    const next = !allRevealed;
    setShowAnalogy(next);
    setShowDiagram(next);
    setShowSimple(next);
    setShowOptimal(next);
  }

  return (
    <div className="space-y-6">
      {/* 1. Problem Description & Sample I/O (Always Visible) */}
      <section className="space-y-4 rounded-xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Problem Description</h2>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            {allRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Spoilers
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal All
              </>
            )}
          </button>
        </div>

        <p className="text-sm leading-relaxed text-foreground/90">
          {guide.description}
        </p>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {guide.examples.map((ex, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-background/70 p-3.5 font-mono text-xs"
            >
              <div className="mb-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Example {i + 1}
              </div>
              <div>
                <span className="text-muted-foreground">Input: </span>
                <span className="text-foreground">{ex.input}</span>
              </div>
              <div className="mt-1">
                <span className="text-muted-foreground">Output: </span>
                <span className="font-bold text-emerald-400">{ex.output}</span>
              </div>
              {ex.explanation && (
                <p className="mt-2 font-sans text-xs text-muted-foreground">
                  {ex.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="pt-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Constraints
          </div>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {guide.constraints.map((c) => (
              <li
                key={c}
                className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Real-Life Analogy (Collapsible) */}
      <section className="rounded-xl border border-amber-500/30 bg-amber-500/5">
        <button
          type="button"
          onClick={() => setShowAnalogy((v) => !v)}
          className="flex w-full items-center justify-between gap-2 p-5 text-left"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-semibold">
              Real-Life Analogy: {guide.analogy.title}
            </h2>
          </div>
          {showAnalogy ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>

        {showAnalogy && (
          <div className="space-y-4 px-5 pb-5">
            <p className="text-sm leading-relaxed text-foreground/90">
              {guide.analogy.story}
            </p>
            <div className="overflow-x-auto rounded-lg border border-border bg-card">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/40 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2">Algorithm Concept</th>
                    <th className="px-4 py-2">Real-Life Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {guide.analogy.mapping.map((m) => (
                    <tr key={m.concept}>
                      <td className="px-4 py-2 font-mono font-semibold text-foreground">
                        {m.concept}
                      </td>
                      <td className="px-4 py-2 text-muted-foreground">
                        {m.realWorld}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* 3. Step-by-Step Animated Diagram (Hidden by Default) */}
      <section className="rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <div>
              <h2 className="text-base font-semibold">
                Step-by-Step Animated Diagram (Optimal Approach)
              </h2>
              {!showDiagram && (
                <p className="text-xs text-muted-foreground">
                  Hidden to avoid spoilers — click to walk through {guide.diagramSteps.length} animated steps.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowDiagram((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
          >
            {showDiagram ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Diagram
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal Animated Diagram
              </>
            )}
          </button>
        </div>

        {showDiagram && (
          <div className="mt-4">
            <BWStepDiagram steps={guide.diagramSteps} />
          </div>
        )}
      </section>

      {/* 4. Simple vs Optimal Solutions (Hidden by Default, Independently Revealable) */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          <h2 className="text-base font-semibold">
            Code Solutions (Click to Reveal)
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <SolutionCard
            solution={guide.simpleSolution}
            badge="Simple / Intuitive"
            revealed={showSimple}
            onToggle={() => setShowSimple((v) => !v)}
          />
          <SolutionCard
            solution={guide.optimalSolution}
            badge="Optimal"
            revealed={showOptimal}
            onToggle={() => setShowOptimal((v) => !v)}
          />
        </div>
      </section>
    </div>
  );
}
