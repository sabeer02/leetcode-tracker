"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";

export interface TopicNodeData extends Record<string, unknown> {
  label: string;
  track: string;
  solved: number;
  attempted: number;
  total: number;
  avgConfidence: number | null;
  editMode: boolean;
}

export type TopicFlowNode = Node<TopicNodeData, "topicNode">;

function getNodeRing(
  solved: number,
  total: number,
  avgConfidence: number | null
) {
  if (total > 0 && solved === total) {
    return "border-emerald-400/80 shadow-[0_4px_18px_rgba(16,185,129,0.22)]";
  }
  if (avgConfidence !== null && avgConfidence < 2.5) {
    return "border-amber-400/80 shadow-[0_4px_16px_rgba(245,158,11,0.18)]";
  }
  return "border-[#6370b8]/70 shadow-[0_4px_16px_rgba(15,23,42,0.45)]";
}

export function TopicNode({ data, selected }: NodeProps<TopicFlowNode>) {
  const pct = data.total > 0 ? Math.round((data.solved / data.total) * 100) : 0;
  const ringClass = getNodeRing(data.solved, data.total, data.avgConfidence);

  return (
    <div
      className={`group relative w-[200px] cursor-pointer rounded-xl border bg-[#3d4785] px-4 py-3 text-center transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#49559c] ${ringClass} ${
        selected ? "ring-2 ring-white/80 ring-offset-2 ring-offset-[#16171b]" : ""
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className={
          data.editMode
            ? "!h-2.5 !w-2.5 !border-2 !border-[#16171b] !bg-sky-400"
            : "!h-1.5 !w-1.5 !border-0 !bg-transparent !opacity-0"
        }
      />

      <div className="text-[13px] font-semibold leading-snug tracking-tight text-white">
        {data.label}
      </div>

      {/* NeetCode-style crisp white track with emerald fill */}
      <div className="mt-2.5 h-[5px] w-full overflow-hidden rounded-full bg-white/85">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-indigo-100/80">
        <span>
          {data.solved}/{data.total}
        </span>
        <span className="truncate px-1 opacity-75">{data.track}</span>
        <span>
          {data.avgConfidence !== null ? `${data.avgConfidence.toFixed(1)}★` : "—"}
        </span>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className={
          data.editMode
            ? "!h-2.5 !w-2.5 !border-2 !border-[#16171b] !bg-sky-400"
            : "!h-1.5 !w-1.5 !border-0 !bg-transparent !opacity-0"
        }
      />
    </div>
  );
}
