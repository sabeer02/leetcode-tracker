export interface LayoutNodeInput {
  id: string;
  orderIndex?: number;
}

export interface LayoutEdgeInput {
  sourceNodeId: string;
  targetNodeId: string;
}

export interface NodePosition {
  id: string;
  positionX: number;
  positionY: number;
}

/**
 * Computes a clean, NeetCode-style top-down hierarchical tree/DAG layout:
 * 1. Assigns each node a vertical depth via longest-path from roots so all
 *    prerequisite edges flow strictly downward.
 * 2. Orders nodes within each layer using parent barycenter (average parent X)
 *    to minimize edge crossings.
 * 3. Centers each horizontal layer symmetrically around x = 0.
 */
export function computeNeetCodeTreeLayout(
  nodes: LayoutNodeInput[],
  edges: LayoutEdgeInput[],
  options?: { horizontalSpacing?: number; verticalSpacing?: number }
): NodePosition[] {
  const horizontalSpacing = options?.horizontalSpacing ?? 235;
  const verticalSpacing = options?.verticalSpacing ?? 128;

  const nodeIds = new Set(nodes.map((n) => n.id));
  const orderById = new Map(nodes.map((n, idx) => [n.id, n.orderIndex ?? idx]));

  const parents = new Map<string, string[]>();
  const children = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  for (const n of nodes) {
    parents.set(n.id, []);
    children.set(n.id, []);
    inDegree.set(n.id, 0);
  }

  for (const e of edges) {
    if (!nodeIds.has(e.sourceNodeId) || !nodeIds.has(e.targetNodeId)) continue;
    if (e.sourceNodeId === e.targetNodeId) continue;
    parents.get(e.targetNodeId)!.push(e.sourceNodeId);
    children.get(e.sourceNodeId)!.push(e.targetNodeId);
    inDegree.set(e.targetNodeId, (inDegree.get(e.targetNodeId) ?? 0) + 1);
  }

  // Kahn's topological sort + longest-path layer assignment
  const layer = new Map<string, number>();
  const queue: string[] = [];

  for (const n of nodes) {
    if ((inDegree.get(n.id) ?? 0) === 0) {
      layer.set(n.id, 0);
      queue.push(n.id);
    }
  }

  const visited = new Set<string>();
  while (queue.length > 0) {
    const curr = queue.shift()!;
    visited.add(curr);
    const currLayer = layer.get(curr) ?? 0;

    for (const next of children.get(curr) ?? []) {
      const prevNextLayer = layer.get(next) ?? 0;
      if (currLayer + 1 > prevNextLayer) {
        layer.set(next, currLayer + 1);
      }
      const rem = (inDegree.get(next) ?? 1) - 1;
      inDegree.set(next, rem);
      if (rem === 0) {
        queue.push(next);
      }
    }
  }

  // Fallback for any disconnected or cyclic nodes
  for (const n of nodes) {
    if (!visited.has(n.id)) {
      layer.set(n.id, layer.get(n.id) ?? 0);
    }
  }

  // Group nodes by depth layer
  const layers = new Map<number, string[]>();
  let maxLayer = 0;
  for (const [id, depth] of layer.entries()) {
    if (depth > maxLayer) maxLayer = depth;
    const list = layers.get(depth) ?? [];
    list.push(id);
    layers.set(depth, list);
  }

  // Assign centered X coordinates layer-by-layer using parent barycenter ordering
  const xById = new Map<string, number>();
  const positions: NodePosition[] = [];

  for (let depth = 0; depth <= maxLayer; depth++) {
    const row = layers.get(depth) ?? [];
    if (row.length === 0) continue;

    row.sort((a, b) => {
      const aParents = (parents.get(a) ?? []).filter((p) => xById.has(p));
      const bParents = (parents.get(b) ?? []).filter((p) => xById.has(p));
      const aBary =
        aParents.length > 0
          ? aParents.reduce((s, p) => s + (xById.get(p) ?? 0), 0) / aParents.length
          : 0;
      const bBary =
        bParents.length > 0
          ? bParents.reduce((s, p) => s + (xById.get(p) ?? 0), 0) / bParents.length
          : 0;

      if (Math.abs(aBary - bBary) > 0.01) return aBary - bBary;
      return (orderById.get(a) ?? 0) - (orderById.get(b) ?? 0);
    });

    const totalWidth = (row.length - 1) * horizontalSpacing;
    const startX = -totalWidth / 2;

    row.forEach((id, index) => {
      const x = Math.round(startX + index * horizontalSpacing);
      const y = Math.round(depth * verticalSpacing);
      xById.set(id, x);
      positions.push({ id, positionX: x, positionY: y });
    });
  }

  return positions;
}
