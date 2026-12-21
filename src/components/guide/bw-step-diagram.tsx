"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { DiagramStep } from "@/data/guides/types";

interface BWStepDiagramProps {
  steps: DiagramStep[];
}

export function BWStepDiagram({ steps }: BWStepDiagramProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const current = steps[stepIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [playing, steps.length]);

  if (!current) return null;

  function handleReset() {
    setPlaying(false);
    setStepIndex(0);
  }

  function handlePrev() {
    setPlaying(false);
    setStepIndex((i) => Math.max(0, i - 1));
  }

  function handleNext() {
    setPlaying(false);
    setStepIndex((i) => Math.min(steps.length - 1, i + 1));
  }

  function handleTogglePlay() {
    if (!playing && stepIndex >= steps.length - 1) {
      setStepIndex(0);
    }
    setPlaying((p) => !p);
  }

  return (
    <div className="overflow-hidden rounded-xl border-2 border-neutral-800 bg-white text-neutral-950 shadow-lg">
      {/* Top Bar (Monochrome Controls) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-neutral-900 bg-neutral-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded border border-neutral-900 bg-neutral-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
            STEP {stepIndex + 1} / {steps.length}
          </span>
          <h3 className="text-sm font-bold tracking-tight text-neutral-950">
            {current.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-neutral-900 bg-white text-neutral-900 transition-colors hover:bg-neutral-200"
            title="Reset to Step 1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handlePrev}
            disabled={stepIndex === 0}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-neutral-900 bg-white text-neutral-900 transition-colors hover:bg-neutral-200 disabled:opacity-35"
            title="Previous Step"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex h-7 items-center gap-1 rounded border border-neutral-900 bg-neutral-900 px-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-85"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Play
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={stepIndex >= steps.length - 1}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-neutral-900 bg-white text-neutral-900 transition-colors hover:bg-neutral-200 disabled:opacity-35"
            title="Next Step"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Monochrome Diagram Canvas */}
      <div className="space-y-5 p-5">
        <p className="text-sm leading-relaxed text-neutral-800">
          {current.explanation}
        </p>

        <div className="flex flex-col items-center justify-center gap-6 rounded-lg border border-dashed border-neutral-400 bg-neutral-50 p-6 md:flex-row md:items-start md:justify-around">
          {/* Array / Sliding Window SVG */}
          {current.array && (
            <div className="flex flex-col items-center">
              {current.array.label && (
                <div className="mb-2 font-mono text-xs font-semibold text-neutral-600">
                  {current.array.label}
                </div>
              )}
              <svg
                width={Math.max(240, current.array.cells.length * 64 + 32)}
                height={132}
                className="overflow-visible"
              >
                {/* Sliding Window Bracket */}
                {current.array.window && (
                  <g className="transition-all duration-300">
                    <rect
                      x={16 + current.array.window[0] * 64 - 5}
                      y={18}
                      width={
                        (current.array.window[1] - current.array.window[0] + 1) *
                          64 -
                        6
                      }
                      height={58}
                      rx={8}
                      fill="none"
                      stroke="#0a0a0a"
                      strokeWidth={2.2}
                      strokeDasharray="5 3"
                    />
                  </g>
                )}

                {/* Array Cells */}
                {current.array.cells.map((cell, idx) => {
                  const isHighlighted =
                    current.array?.highlights?.includes(idx) ?? false;
                  const x = 16 + idx * 64;
                  return (
                    <g key={idx} className="transition-all duration-300">
                      {/* Index */}
                      <text
                        x={x + 24}
                        y={12}
                        textAnchor="middle"
                        className="fill-neutral-500 font-mono text-[10px]"
                      >
                        {idx}
                      </text>
                      {/* Box */}
                      <rect
                        x={x}
                        y={24}
                        width={48}
                        height={46}
                        rx={6}
                        fill={isHighlighted ? "#0a0a0a" : "#ffffff"}
                        stroke="#0a0a0a"
                        strokeWidth={2}
                      />
                      {/* Value */}
                      <text
                        x={x + 24}
                        y={52}
                        textAnchor="middle"
                        className={`font-mono text-base font-bold ${
                          isHighlighted ? "fill-white" : "fill-neutral-950"
                        }`}
                      >
                        {String(cell)}
                      </text>
                    </g>
                  );
                })}

                {/* Pointers */}
                {current.array.pointers?.map((ptr, i) => {
                  const cx = 16 + ptr.index * 64 + 24;
                  return (
                    <g key={`${ptr.label}-${i}`} className="transition-all duration-300">
                      <line
                        x1={cx}
                        y1={96}
                        x2={cx}
                        y2={76}
                        stroke="#0a0a0a"
                        strokeWidth={2}
                      />
                      <polygon
                        points={`${cx},73 ${cx - 5},81 ${cx + 5},81`}
                        fill="#0a0a0a"
                      />
                      <text
                        x={cx}
                        y={114}
                        textAnchor="middle"
                        className="fill-neutral-950 font-mono text-xs font-bold"
                      >
                        {ptr.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* 2D Grid SVG */}
          {current.grid && (
            <div className="flex flex-col items-center">
              {current.grid.label && (
                <div className="mb-2 font-mono text-xs font-semibold text-neutral-600">
                  {current.grid.label}
                </div>
              )}
              <svg
                width={current.grid.rows[0].length * 56 + 34}
                height={current.grid.rows.length * 56 + 26}
              >
                {current.grid.rows.map((row, r) =>
                  row.map((val, c) => {
                    const isHighlighted =
                      current.grid?.highlights?.some(
                        ([hr, hc]) => hr === r && hc === c
                      ) ?? false;
                    const x = 24 + c * 56;
                    const y = 18 + r * 56;
                    return (
                      <g key={`${r}-${c}`}>
                        {r === 0 && (
                          <text
                            x={x + 24}
                            y={12}
                            textAnchor="middle"
                            className="fill-neutral-500 font-mono text-[10px]"
                          >
                            c{c}
                          </text>
                        )}
                        {c === 0 && (
                          <text
                            x={10}
                            y={y + 28}
                            textAnchor="middle"
                            className="fill-neutral-500 font-mono text-[10px]"
                          >
                            r{r}
                          </text>
                        )}
                        <rect
                          x={x}
                          y={y}
                          width={48}
                          height={48}
                          rx={6}
                          fill={isHighlighted ? "#0a0a0a" : "#ffffff"}
                          stroke="#0a0a0a"
                          strokeWidth={isHighlighted ? 2.5 : 1.75}
                        />
                        <text
                          x={x + 24}
                          y={y + 29}
                          textAnchor="middle"
                          className={`font-mono text-sm font-bold ${
                            isHighlighted ? "fill-white" : "fill-neutral-950"
                          }`}
                        >
                          {String(val)}
                        </text>
                      </g>
                    );
                  })
                )}
              </svg>
              {current.grid.legend && (
                <div className="mt-2 flex flex-wrap justify-center gap-3 font-mono text-[11px] text-neutral-600">
                  {current.grid.legend.map((item) => (
                    <span key={item.symbol}>
                      <strong className="text-neutral-950">{item.symbol}</strong> ={" "}
                      {item.meaning}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Graph / Tree / Linked-List SVG */}
          {current.graph && (
            <div className="flex flex-col items-center">
              {current.graph.label && (
                <div className="mb-2 font-mono text-xs font-semibold text-neutral-600">
                  {current.graph.label}
                </div>
              )}
              <svg width={320} height={190} className="overflow-visible">
                <defs>
                  <marker
                    id="bw-arrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a0a0a" />
                  </marker>
                </defs>
                {current.graph.edges.map((e, idx) => {
                  const from = current.graph?.nodes.find((n) => n.id === e.from);
                  const to = current.graph?.nodes.find((n) => n.id === e.to);
                  if (!from || !to) return null;
                  const dx = to.x - from.x;
                  const dy = to.y - from.y;
                  const dist = Math.hypot(dx, dy) || 1;
                  const pad = 20;
                  const x1 = from.x + (dx / dist) * pad;
                  const y1 = from.y + (dy / dist) * pad;
                  const x2 = to.x - (dx / dist) * pad;
                  const y2 = to.y - (dy / dist) * pad;
                  return (
                    <g key={idx}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#0a0a0a"
                        strokeWidth={1.8}
                        markerEnd={e.directed ? "url(#bw-arrow)" : undefined}
                      />
                      {e.label && (
                        <text
                          x={(x1 + x2) / 2}
                          y={(y1 + y2) / 2 - 5}
                          textAnchor="middle"
                          className="fill-neutral-700 font-mono text-[10px] font-bold"
                        >
                          {e.label}
                        </text>
                      )}
                    </g>
                  );
                })}
                {current.graph.nodes.map((n) => (
                  <g key={n.id}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={18}
                      fill={n.highlight ? "#0a0a0a" : "#ffffff"}
                      stroke="#0a0a0a"
                      strokeWidth={2}
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      className={`font-mono text-xs font-bold ${
                        n.highlight ? "fill-white" : "fill-neutral-950"
                      }`}
                    >
                      {n.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          )}

          {/* Live State Variables Box */}
          <div className="w-full max-w-xs rounded-lg border-2 border-neutral-900 bg-white p-3.5">
            <div className="mb-2 border-b border-neutral-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600">
              Runtime State
            </div>
            <dl className="space-y-1.5 font-mono text-xs">
              {current.state.map((s) => (
                <div key={s.label} className="flex justify-between gap-3">
                  <dt className="font-semibold text-neutral-600">{s.label}:</dt>
                  <dd className="text-right font-bold text-neutral-950">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {current.callout && (
          <div className="rounded-md border border-neutral-900 bg-neutral-100 px-3.5 py-2 font-mono text-xs font-medium text-neutral-900">
            ▸ {current.callout}
          </div>
        )}

        {/* Step Scrubber Timeline */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {steps.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIndex(idx);
              }}
              className={`h-7 min-w-7 rounded-full border border-neutral-900 px-2 font-mono text-xs font-bold transition-colors ${
                idx === stepIndex
                  ? "bg-neutral-900 text-white"
                  : "bg-white text-neutral-800 hover:bg-neutral-200"
              }`}
              title={s.title}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
