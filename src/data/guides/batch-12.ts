import type { ProblemGuide } from "./types";

export const BATCH_12_GUIDES: Record<number, ProblemGuide> = {
  // #1584: Min Cost to Connect All Points
  1584: {
    leetcodeId: 1584,
    description:
      "You are given an array points representing integer coordinates of points on a 2D plane, where points[i] = [xi, yi]. The cost of connecting two points [xi, yi] and [xj, yj] is the Manhattan distance |xi - xj| + |yi - yj|. Return the minimum cost to connect all points so that there is exactly one simple path between any two points.",
    examples: [
      {
        input: "points = [[0,0],[2,2],[3,10],[5,2],[7,0]]",
        output: "20",
        explanation:
          "Connect (0,0)-(2,2) [4], (2,2)-(5,2) [3], (5,2)-(7,0) [4], and (2,2)-(3,10) [9] for a minimum spanning tree of total cost 20.",
      },
      {
        input: "points = [[3,12],[-2,5],[-4,1]]",
        output: "18",
        explanation:
          "Connect (3,12)-(-2,5) [12] and (-2,5)-(-4,1) [6] for a total cost of 18.",
      },
    ],
    constraints: [
      "1 <= points.length <= 1000",
      "-10^6 <= xi, yi <= 10^6",
      "All pairs (xi, yi) are distinct.",
    ],
    analogy: {
      title: "Laying Fiber-Optic Cable Across City Hubs",
      story:
        "You are wiring a city's data hubs along a rectangular street grid where cable length equals Manhattan distance. Starting from one powered hub, you repeatedly attach whichever unpowered hub is closest to the already-powered network. Because every pair of hubs could be connected directly, tracking each unpowered hub's shortest cable to the live network lets you grow the cheapest grid without sorting millions of candidate edges.",
      mapping: [
        { concept: "in_mst[] boolean array", realWorld: "Hubs already connected to the live fiber network" },
        { concept: "min_dist[i]", realWorld: "Shortest known cable length from hub i to any live hub" },
        { concept: "Pick smallest min_dist[u]", realWorld: "Greedily wire the closest unpowered hub next (Prim's MST)" },
      ],
    },
    simpleSolution: {
      title: "Simple Kruskal's MST (Sort All Pairwise Edges)",
      language: "python",
      timeComplexity: "O(n^2 log n)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Generate all n*(n-1)/2 pairwise Manhattan edges, sort them by cost, and greedily unite components with Union-Find until n - 1 edges are chosen.",
      code: `def minCostConnectPoints(points: list[list[int]]) -> int:
    n = len(points)
    edges = []
    for i in range(n):
        for j in range(i + 1, n):
            dist = abs(points[i][0] - points[j][0]) + abs(points[i][1] - points[j][1])
            edges.append((dist, i, j))
    edges.sort()

    parent = list(range(n))
    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    used = 0
    for cost, u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += cost
            used += 1
            if used == n - 1:
                break
    return total`,
    },
    optimalSolution: {
      title: "Optimal Dense Prim's Algorithm (No Heap Needed)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Because the graph is complete (E = O(n^2)), array-based Prim's beats heap-based Prim's and Kruskal's. Maintain min_dist[i] to the current MST; each iteration picks the closest unvisited node in O(n) and relaxes all other unvisited nodes in O(n).",
      code: `def minCostConnectPoints(points: list[list[int]]) -> int:
    n = len(points)
    in_mst = [False] * n
    min_dist = [float("inf")] * n
    min_dist[0] = 0
    total = 0

    for _ in range(n):
        u = -1
        for i in range(n):
            if not in_mst[i] and (u == -1 or min_dist[i] < min_dist[u]):
                u = i

        in_mst[u] = True
        total += min_dist[u]

        x1, y1 = points[u]
        for v in range(n):
            if not in_mst[v]:
                d = abs(x1 - points[v][0]) + abs(y1 - points[v][1])
                if d < min_dist[v]:
                    min_dist[v] = d

    return int(total)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed MST at P0 (0,0)",
        explanation:
          "Start Prim's at P0 with cost 0. Compute Manhattan distances from P0 to P1(2,2)=4, P2(5,2)=7, and P3(7,0)=7.",
        graph: {
          label: "Points: P0(0,0), P1(2,2), P2(5,2), P3(7,0)",
          nodes: [
            { id: "0", label: "P0", x: 40, y: 110, highlight: true },
            { id: "1", label: "P1", x: 115, y: 45 },
            { id: "2", label: "P2", x: 205, y: 45 },
            { id: "3", label: "P3", x: 270, y: 110 },
          ],
          edges: [
            { from: "0", to: "1", label: "4" },
            { from: "0", to: "2", label: "7" },
            { from: "0", to: "3", label: "7" },
          ],
        },
        state: [
          { label: "in_mst", value: "{P0}" },
          { label: "min_dist", value: "[0, 4, 7, 7]" },
          { label: "total", value: "0" },
        ],
        callout: "P1 has the smallest min_dist (4) among unvisited points.",
      },
      {
        title: "Step 2: Add P1 (cost +4) and relax neighbors",
        explanation:
          "P1 enters the MST. From P1(2,2), distance to P2(5,2) drops 7 -> 3, and distance to P3(7,0) stays 7.",
        graph: {
          label: "MST edge P0-P1 chosen",
          nodes: [
            { id: "0", label: "P0", x: 40, y: 110, highlight: true },
            { id: "1", label: "P1", x: 115, y: 45, highlight: true },
            { id: "2", label: "P2", x: 205, y: 45 },
            { id: "3", label: "P3", x: 270, y: 110 },
          ],
          edges: [
            { from: "0", to: "1", label: "4" },
            { from: "1", to: "2", label: "3" },
            { from: "1", to: "3", label: "7" },
          ],
        },
        state: [
          { label: "in_mst", value: "{P0, P1}" },
          { label: "min_dist", value: "[0, 4, 3, 7]" },
          { label: "total", value: "4" },
        ],
        callout: "Relaxing from P1 discovers a much cheaper link to P2 (cost 3).",
      },
      {
        title: "Step 3: Add P2 (cost +3) and relax P3",
        explanation:
          "P2 enters the MST (total = 7). From P2(5,2), distance to P3(7,0) drops 7 -> 4.",
        graph: {
          label: "MST edge P1-P2 chosen",
          nodes: [
            { id: "0", label: "P0", x: 40, y: 110, highlight: true },
            { id: "1", label: "P1", x: 115, y: 45, highlight: true },
            { id: "2", label: "P2", x: 205, y: 45, highlight: true },
            { id: "3", label: "P3", x: 270, y: 110 },
          ],
          edges: [
            { from: "0", to: "1", label: "4" },
            { from: "1", to: "2", label: "3" },
            { from: "2", to: "3", label: "4" },
          ],
        },
        state: [
          { label: "in_mst", value: "{P0, P1, P2}" },
          { label: "min_dist", value: "[0, 4, 3, 4]" },
          { label: "total", value: "7" },
        ],
        callout: "Only P3 remains unvisited with min_dist = 4.",
      },
      {
        title: "Step 4: Add P3 (cost +4) — MST Complete",
        explanation:
          "P3 enters the MST via P2-P3 (cost 4). All 4 points are connected with total cost 4 + 3 + 4 = 11.",
        graph: {
          label: "Final MST (Total = 11)",
          nodes: [
            { id: "0", label: "P0", x: 40, y: 110, highlight: true },
            { id: "1", label: "P1", x: 115, y: 45, highlight: true },
            { id: "2", label: "P2", x: 205, y: 45, highlight: true },
            { id: "3", label: "P3", x: 270, y: 110, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "4" },
            { from: "1", to: "2", label: "3" },
            { from: "2", to: "3", label: "4" },
          ],
        },
        state: [
          { label: "in_mst", value: "{P0, P1, P2, P3}" },
          { label: "Edges Used", value: "3 (n - 1)" },
          { label: "Return", value: "11" },
        ],
        callout: "O(n^2) time and O(n) space without building an edge list.",
      },
    ],
  },

  // #1631: Path With Minimum Effort
  1631: {
    leetcodeId: 1631,
    description:
      "You are given a 2D array heights of size rows x columns, where heights[r][c] is the elevation of cell (r, c). Starting at (0, 0), you want to reach (rows - 1, columns - 1) by moving up, down, left, or right. A route's effort is the maximum absolute height difference between two consecutive cells along the route. Return the minimum effort required.",
    examples: [
      {
        input: "heights = [[1,2,2],[3,8,2],[5,3,5]]",
        output: "2",
        explanation:
          "The route [1,3,5,3,5] has a maximum adjacent height difference of 2, which beats [1,2,2,2,5] (max difference 3).",
      },
      {
        input: "heights = [[1,2,3],[3,8,4],[5,3,5]]",
        output: "1",
        explanation:
          "The route [1,2,3,4,5] has a maximum adjacent height difference of 1.",
      },
    ],
    constraints: [
      "rows == heights.length, columns == heights[i].length",
      "1 <= rows, columns <= 100",
      "1 <= heights[i][j] <= 10^6",
    ],
    analogy: {
      title: "Designing a Gentle Mountain Trail",
      story:
        "You are hiking from the top-left lodge to the bottom-right summit, and your knees only care about the single steepest step on the entire route—not the total distance walked. By exploring outward in order of the gentlest worst-step seen so far, the very first time you reach the summit is guaranteed to be the smoothest possible path.",
      mapping: [
        { concept: "abs(h1 - h2)", realWorld: "Steepness of one step between neighboring tiles" },
        { concept: "max(effort, step_diff)", realWorld: "Steepest bottleneck encountered along the route so far" },
        { concept: "Min-heap (Dijkstra)", realWorld: "Always advancing the trail with the smallest bottleneck first" },
      ],
    },
    simpleSolution: {
      title: "Simple Binary Search on Effort + BFS",
      language: "python",
      timeComplexity: "O(m * n * log(maxH))",
      spaceComplexity: "O(m * n)",
      intuition:
        "If a path exists with max step <= limit, it also exists for any larger limit. Binary search the answer in [0, 10^6] and run BFS to test feasibility.",
      code: `from collections import deque

def minimumEffortPath(heights: list[list[int]]) -> int:
    rows, cols = len(heights), len(heights[0])

    def can_reach(limit: int) -> bool:
        seen = {(0, 0)}
        q = deque([(0, 0)])
        while q:
            r, c = q.popleft()
            if r == rows - 1 and c == cols - 1:
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:
                    if abs(heights[nr][nc] - heights[r][c]) <= limit:
                        seen.add((nr, nc))
                        q.append((nr, nc))
        return False

    lo, hi = 0, 10**6
    while lo < hi:
        mid = (lo + hi) // 2
        if can_reach(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    optimalSolution: {
      title: "Optimal Minimax Dijkstra (Priority Queue)",
      language: "python",
      timeComplexity: "O(m * n * log(m * n))",
      spaceComplexity: "O(m * n)",
      intuition:
        "Replace edge-sum relaxation with max-edge relaxation: next_effort = max(curr_effort, abs(heights[nr][nc] - heights[r][c])). Because effort never decreases along a path, Dijkstra settles the destination with the global minimum effort on its first pop.",
      code: `import heapq

def minimumEffortPath(heights: list[list[int]]) -> int:
    rows, cols = len(heights), len(heights[0])
    dist = [[float("inf")] * cols for _ in range(rows)]
    dist[0][0] = 0
    heap = [(0, 0, 0)]  # (effort, r, c)

    while heap:
        effort, r, c = heapq.heappop(heap)
        if effort > dist[r][c]:
            continue
        if r == rows - 1 and c == cols - 1:
            return effort

        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                nxt = max(effort, abs(heights[nr][nc] - heights[r][c]))
                if nxt < dist[nr][nc]:
                    dist[nr][nc] = nxt
                    heapq.heappush(heap, (nxt, nr, nc))

    return 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at (0,0) with effort 0",
        explanation:
          "Pop (0, 0, 0). Relax neighbors: (0,1) has |2-1|=1, (1,0) has |3-1|=2. Both enter the min-heap.",
        grid: {
          label: "heights grid (active = (0,0))",
          rows: [
            [1, 2, 2],
            [3, 8, 2],
            [5, 3, 5],
          ],
          active: [0, 0],
          highlights: [[0, 1], [1, 0]],
        },
        state: [
          { label: "Popped", value: "(effort=0, r=0, c=0)" },
          { label: "Heap", value: "[(1, 0,1), (2, 1,0)]" },
          { label: "Best to (2,2)", value: "inf" },
        ],
        callout: "Always expand the cell with the smallest bottleneck effort.",
      },
      {
        title: "Step 2: Follow the effort-1 upper ridge",
        explanation:
          "Pop (1, 0,1) -> (1, 0,2) -> (1, 1,2). From (1,2) with height 2, moving to (2,2) height 5 costs |5-2| = 3.",
        grid: {
          label: "Upper ridge reaches (2,2) with effort 3",
          rows: [
            [1, 2, 2],
            [3, 8, 2],
            [5, 3, 5],
          ],
          active: [1, 2],
          highlights: [[0, 0], [0, 1], [0, 2], [1, 2]],
        },
        state: [
          { label: "Settled (effort<=1)", value: "(0,0), (0,1), (0,2), (1,2)" },
          { label: "Heap", value: "[(2, 1,0), (3, 2,2), (6, 1,1)]" },
          { label: "dist[2][2]", value: "3" },
        ],
        callout: "We do NOT stop when pushing (2,2); a better effort-2 entry is still in the heap.",
      },
      {
        title: "Step 3: Explore the effort-2 left-bottom path",
        explanation:
          "Pop (2, 1,0) -> (2, 2,0) [|5-3|=2] -> (2, 2,1) [|3-5|=2]. From (2,1) height 3 to (2,2) height 5 costs |5-3|=2, beating 3!",
        grid: {
          label: "Left-bottom route improves dist[2][2] to 2",
          rows: [
            [1, 2, 2],
            [3, 8, 2],
            [5, 3, 5],
          ],
          active: [2, 1],
          highlights: [[0, 0], [1, 0], [2, 0], [2, 1]],
        },
        state: [
          { label: "Relax (2,2)", value: "max(2, |5-3|) = 2 < 3" },
          { label: "Heap", value: "[(2, 2,2), (3, 2,2), (5, 1,1)]" },
          { label: "dist[2][2]", value: "2" },
        ],
        callout: "Updating dist[2][2] from 3 to 2 pushes the optimal route to the top of the heap.",
      },
      {
        title: "Step 4: Pop destination (2,2) with effort 2",
        explanation:
          "Pop (2, 2,2). Since this is the target cell, Dijkstra guarantees no unvisited path can have effort < 2. Return 2.",
        grid: {
          label: "Optimal Path [1 -> 3 -> 5 -> 3 -> 5]",
          rows: [
            [1, 2, 2],
            [3, 8, 2],
            [5, 3, 5],
          ],
          active: [2, 2],
          highlights: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]],
        },
        state: [
          { label: "Popped", value: "(effort=2, r=2, c=2)" },
          { label: "Stale Entry", value: "(3, 2,2) never needed" },
          { label: "Return", value: "2" },
        ],
        callout: "Early exit on popping (rows - 1, cols - 1) saves unnecessary work.",
      },
    ],
  },

  // #1696: Jump Game VI
  1696: {
    leetcodeId: 1696,
    description:
      "You are given a 0-indexed integer array nums and an integer k. Starting at index 0, in each move you can jump at most k steps forward (to any index in [i + 1, min(n - 1, i + k)]). Your score is the sum of all nums[j] you land on. Return the maximum score you can achieve upon reaching index n - 1.",
    examples: [
      {
        input: "nums = [1,-1,-2,4,-7,3], k = 2",
        output: "7",
        explanation:
          "Choose indices 0 -> 1 -> 3 -> 5 for a score of 1 + (-1) + 4 + 3 = 7.",
      },
      {
        input: "nums = [10,-5,-2,4,0,3], k = 3",
        output: "17",
        explanation:
          "Choose indices 0 -> 3 -> 5 for a score of 10 + 4 + 3 = 17.",
      },
    ],
    constraints: [
      "1 <= nums.length, k <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    analogy: {
      title: "Stepping Stones With a Sliding Best-Score Leaderboard",
      story:
        "Imagine hopping across numbered stepping stones where you can leap up to k stones ahead. To know the best score arriving at stone i, you only need the highest score among the previous k stones. Instead of re-scanning all k stones every hop, you keep a small decreasing leaderboard: any older stone with a lower score than a newer stone can never win again, so you cross it off immediately.",
      mapping: [
        { concept: "dp[i] = nums[i] + best_prev", realWorld: "Best total score when landing on stone i" },
        { concept: "dq[0] (front of deque)", realWorld: "Current champion stone within the last k positions" },
        { concept: "Pop weaker scores from back", realWorld: "Eliminating older stones that are strictly worse than the newest stone" },
      ],
    },
    simpleSolution: {
      title: "Simple Bottom-Up DP (Scan Last k Stones)",
      language: "python",
      timeComplexity: "O(n * k)",
      spaceComplexity: "O(n)",
      intuition:
        "For each index i from 1 to n - 1, look back over the last k indices and take the maximum dp value plus nums[i].",
      code: `def maxResult(nums: list[int], k: int) -> int:
    n = len(nums)
    dp = [float("-inf")] * n
    dp[0] = nums[0]

    for i in range(1, n):
        start = max(0, i - k)
        dp[i] = nums[i] + max(dp[start:i])

    return int(dp[-1])`,
    },
    optimalSolution: {
      title: "Optimal DP + Monotonic Decreasing Deque",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      intuition:
        "Maintain a deque of (index, score) pairs in strictly decreasing score order within the sliding window [i - k, i - 1]. The front always gives the max previous score in O(1), and each index enters and leaves the deque at most once.",
      code: `from collections import deque

def maxResult(nums: list[int], k: int) -> int:
    dq = deque([(0, nums[0])])  # (index, best_score)

    for i in range(1, len(nums)):
        while dq[0][0] < i - k:
            dq.popleft()

        score = nums[i] + dq[0][1]

        while dq and dq[-1][1] <= score:
            dq.pop()
        dq.append((i, score))

    return dq[-1][1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize at index 0 (score = 1)",
        explanation:
          "Start with nums = [1, -1, -2, 4, -7, 3], k = 2. Seed deque with (idx=0, score=1).",
        array: {
          label: "nums (k = 2)",
          cells: [1, -1, -2, 4, -7, 3],
          highlights: [0],
          window: [0, 0],
          pointers: [{ index: 0, label: "i" }],
        },
        state: [
          { label: "score[0]", value: "1" },
          { label: "Deque (idx:score)", value: "[(0:1)]" },
          { label: "Window", value: "[0..0]" },
        ],
        callout: "Front of deque always holds the best reachable jump origin.",
      },
      {
        title: "Step 2: Process i = 1 and i = 2",
        explanation:
          "At i=1: best prev is (0:1), so score[1] = -1 + 1 = 0. At i=2: best prev is still (0:1), so score[2] = -2 + 1 = -1. Both are smaller, so they stay behind (0:1).",
        array: {
          label: "nums (k = 2)",
          cells: [1, -1, -2, 4, -7, 3],
          highlights: [2],
          window: [0, 2],
          pointers: [{ index: 2, label: "i" }],
        },
        state: [
          { label: "dp[0..2]", value: "[1, 0, -1]" },
          { label: "Deque (idx:score)", value: "[(0:1), (1:0), (2:-1)]" },
          { label: "Valid range for i=3", value: "[1..2]" },
        ],
        callout: "Scores in deque remain strictly decreasing: 1 > 0 > -1.",
      },
      {
        title: "Step 3: Expire idx 0 and jump to i = 3 (score = 4)",
        explanation:
          "At i=3, idx 0 < 3 - 2 so pop (0:1). Front is (1:0), giving score[3] = 4 + 0 = 4. Since 4 beats both -1 and 0, pop them and push (3:4).",
        array: {
          label: "nums (k = 2)",
          cells: [1, -1, -2, 4, -7, 3],
          highlights: [1, 3],
          window: [1, 3],
          pointers: [
            { index: 1, label: "best" },
            { index: 3, label: "i" },
          ],
        },
        state: [
          { label: "score[3]", value: "4 + 0 = 4" },
          { label: "Deque (idx:score)", value: "[(3:4)]" },
          { label: "Evicted", value: "(0:1) expired; (2:-1),(1:0) dominated" },
        ],
        callout: "Monotonic pruning clears weaker candidates in amortized O(1).",
      },
      {
        title: "Step 4: Process i = 4 and finish at i = 5 (score = 7)",
        explanation:
          "At i=4: score[4] = -7 + 4 = -3, deque = [(3:4), (4:-3)]. At i=5: (3:4) is still within k=2 steps! score[5] = 3 + 4 = 7. Return 7.",
        array: {
          label: "nums (k = 2)",
          cells: [1, -1, -2, 4, -7, 3],
          highlights: [3, 5],
          window: [3, 5],
          pointers: [
            { index: 3, label: "best" },
            { index: 5, label: "i" },
          ],
        },
        state: [
          { label: "score[5]", value: "3 + 4 = 7" },
          { label: "Deque (idx:score)", value: "[(5:7)]" },
          { label: "Return", value: "7" },
        ],
        callout: "Every index is pushed once and popped at most once -> O(n) time.",
      },
    ],
  },

  // #1893: Check if All the Integers in a Range Are Covered
  1893: {
    leetcodeId: 1893,
    description:
      "You are given a 2D integer array ranges and two integers left and right. Each ranges[i] = [start_i, end_i] represents an inclusive interval between start_i and end_i. Return true if each integer in the inclusive range [left, right] is covered by at least one interval in ranges, and false otherwise.",
    examples: [
      {
        input: "ranges = [[1,2],[3,4],[5,6]], left = 2, right = 5",
        output: "true",
        explanation:
          "2 is covered by [1,2], 3 and 4 by [3,4], and 5 by [5,6]. Every integer in [2, 5] is covered.",
      },
      {
        input: "ranges = [[1,10],[10,20]], left = 21, right = 21",
        output: "false",
        explanation: "21 is not covered by any interval in ranges.",
      },
    ],
    constraints: [
      "1 <= ranges.length <= 50",
      "1 <= start_i <= end_i <= 50",
      "1 <= left <= right <= 50",
    ],
    analogy: {
      title: "Security Guard Shift Coverage Along Hallway Checkpoints",
      story:
        "Each security guard patrols an inclusive stretch of hallway checkpoints [start, end]. Rather than walking every guard's entire route to stamp checkpoints, you simply write '+1 guard' at the start checkpoint and '-1 guard' right after the end checkpoint. One left-to-right walk summing those notes tells you how many guards cover every single checkpoint—if the count ever hits 0 inside [left, right], there is a blind spot.",
      mapping: [
        { concept: "diff[start] += 1", realWorld: "A guard begins patrolling at this checkpoint" },
        { concept: "diff[end + 1] -= 1", realWorld: "The guard leaves just after their final checkpoint" },
        { concept: "Running prefix sum > 0", realWorld: "At least one guard is actively covering this checkpoint" },
      ],
    },
    simpleSolution: {
      title: "Simple Direct Coverage Check",
      language: "python",
      timeComplexity: "O((right - left + 1) * n)",
      spaceComplexity: "O(1)",
      intuition:
        "For every integer x from left to right, scan all intervals in ranges to verify that at least one satisfies start <= x <= end.",
      code: `def isCovered(ranges: list[list[int]], left: int, right: int) -> bool:
    for x in range(left, right + 1):
        if not any(start <= x <= end for start, end in ranges):
            return False
    return True`,
    },
    optimalSolution: {
      title: "Optimal Difference Array + Prefix Sum Sweep",
      language: "python",
      timeComplexity: "O(n + right)",
      spaceComplexity: "O(1)",
      intuition:
        "Since coordinates are bounded by 50, mark +1 at start and -1 at end + 1 in a fixed-size difference array of length 52. Sweep from 1 to right maintaining active coverage; if coverage drops to 0 anywhere in [left, right], return False.",
      code: `def isCovered(ranges: list[list[int]], left: int, right: int) -> bool:
    diff = [0] * 52
    for start, end in ranges:
        diff[start] += 1
        diff[end + 1] -= 1

    active = 0
    for x in range(1, right + 1):
        active += diff[x]
        if x >= left and active <= 0:
            return False
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize difference array",
        explanation:
          "Example: ranges = [[1,2], [3,4]], left = 2, right = 4. Allocate diff[0..5] initialized to 0.",
        array: {
          label: "diff[0..5]",
          cells: [0, 0, 0, 0, 0, 0],
          window: [2, 4],
        },
        state: [
          { label: "Target [left..right]", value: "[2..4]" },
          { label: "Intervals", value: "[1,2], [3,4]" },
          { label: "active", value: "0" },
        ],
        callout: "Window [2..4] marks the checkpoints we must verify.",
      },
      {
        title: "Step 2: Mark interval [1, 2]",
        explanation:
          "Apply diff[1] += 1 and diff[3] -= 1 so coverage turns on at 1 and off at 3.",
        array: {
          label: "diff[0..5] after [1,2]",
          cells: [0, 1, 0, -1, 0, 0],
          highlights: [1, 3],
          window: [2, 4],
        },
        state: [
          { label: "Applied", value: "diff[1] += 1, diff[3] -= 1" },
          { label: "diff", value: "[0, 1, 0, -1, 0, 0]" },
        ],
        callout: "O(1) per interval regardless of interval length.",
      },
      {
        title: "Step 3: Mark interval [3, 4]",
        explanation:
          "Apply diff[3] += 1 (cancels -1 to 0!) and diff[5] -= 1. Seamless handoff at index 3 keeps coverage uninterrupted.",
        array: {
          label: "diff[0..5] after [3,4]",
          cells: [0, 1, 0, 0, 0, -1],
          highlights: [3, 5],
          window: [2, 4],
        },
        state: [
          { label: "Applied", value: "diff[3] += 1, diff[5] -= 1" },
          { label: "diff", value: "[0, 1, 0, 0, 0, -1]" },
        ],
        callout: "diff[3] became 0 because [1,2] ended right as [3,4] started.",
      },
      {
        title: "Step 4: Prefix sweep across x = 1..4",
        explanation:
          "Running sum active = [1, 1, 1, 1] for x = 1..4. Every x in [2..4] has active > 0, so return True.",
        array: {
          label: "active coverage for x = 0..5",
          cells: [0, 1, 1, 1, 1, 0],
          highlights: [2, 3, 4],
          window: [2, 4],
          pointers: [{ index: 4, label: "x" }],
        },
        state: [
          { label: "active[2..4]", value: "[1, 1, 1] (all > 0)" },
          { label: "Blind spots", value: "None" },
          { label: "Return", value: "True" },
        ],
        callout: "One linear pass checks every checkpoint in [left, right].",
      },
    ],
  },

  // #1905: Count Sub Islands
  1905: {
    leetcodeId: 1905,
    description:
      "You are given two m x n binary matrices grid1 and grid2 containing only 0 (water) and 1 (land). An island is a 4-directionally connected group of 1s. An island in grid2 is considered a sub-island if there is an island in grid1 that contains all the cells that make up this island in grid2. Return the number of sub-islands in grid2.",
    examples: [
      {
        input:
          "grid1 = [[1,1,1,0,0],[0,1,1,1,1],[0,0,0,0,0],[1,0,0,0,0],[1,1,0,1,1]], grid2 = [[1,1,1,0,0],[0,0,1,1,1],[0,1,0,0,0],[1,0,1,1,0],[0,1,0,1,0]]",
        output: "3",
        explanation:
          "Three islands in grid2 have every one of their land cells also equal to 1 in grid1.",
      },
      {
        input:
          "grid1 = [[1,0,1,0,1],[1,1,1,1,1],[0,0,0,0,0],[1,1,1,1,1],[1,0,1,0,1]], grid2 = [[0,0,0,0,0],[1,1,1,1,1],[0,1,0,1,0],[0,1,0,1,0],[1,0,0,0,1]]",
        output: "2",
        explanation:
          "Only the two bottom-corner single-cell islands lie entirely inside grid1 land; the center island crosses water in grid1.",
      },
    ],
    constraints: [
      "m == grid1.length == grid2.length",
      "n == grid1[i].length == grid2[i].length",
      "1 <= m, n <= 500",
      "grid1[i][j] and grid2[i][j] are either 0 or 1.",
    ],
    analogy: {
      title: "Inspecting Building Blueprints Against Zoning Permits",
      story:
        "Overlay the proposed building map (grid2) onto the approved zoning map (grid1). A building passes inspection only if every single room sits on permitted land. Crucially, even if the very first room violates zoning, you must still finish marking the entire connected building as inspected so its remaining rooms aren't mistakenly treated as a separate valid building later.",
      mapping: [
        { concept: "grid2[r][c] = 0 (flood fill)", realWorld: "Marking each room of the building as inspected" },
        { concept: "if grid1[r][c] == 0: is_sub = False", realWorld: "Flagging a zoning violation without stopping the full survey" },
        { concept: "count += is_sub", realWorld: "Counting buildings that had zero violations across all rooms" },
      ],
    },
    simpleSolution: {
      title: "Simple Two-Phase Island Extraction + Check",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Extract every connected island in grid2 as a list of (r, c) coordinates using BFS, then verify whether all coordinates in each list are 1 in grid1.",
      code: `from collections import deque

def countSubIslands(grid1: list[list[int]], grid2: list[list[int]]) -> int:
    rows, cols = len(grid2), len(grid2[0])
    visited = [[False] * cols for _ in range(rows)]
    islands = []

    for r in range(rows):
        for c in range(cols):
            if grid2[r][c] == 1 and not visited[r][c]:
                cells = []
                q = deque([(r, c)])
                visited[r][c] = True
                while q:
                    cr, cc = q.popleft()
                    cells.append((cr, cc))
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid2[nr][nc] == 1 and not visited[nr][nc]:
                            visited[nr][nc] = True
                            q.append((nr, nc))
                islands.append(cells)

    return sum(all(grid1[r][c] == 1 for r, c in island) for island in islands)`,
    },
    optimalSolution: {
      title: "Optimal In-Place Flood Fill (No Short-Circuit Bug)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Sink each grid2 island in-place to 0 via iterative BFS/DFS while tracking a boolean is_sub. Never return early on a mismatch—always finish sinking the entire island so leftover cells cannot be miscounted later.",
      code: `from collections import deque

def countSubIslands(grid1: list[list[int]], grid2: list[list[int]]) -> int:
    rows, cols = len(grid2), len(grid2[0])
    count = 0

    for r in range(rows):
        for c in range(cols):
            if grid2[r][c] == 1:
                is_sub = True
                q = deque([(r, c)])
                grid2[r][c] = 0

                while q:
                    cr, cc = q.popleft()
                    if grid1[cr][cc] == 0:
                        is_sub = False
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid2[nr][nc] == 1:
                            grid2[nr][nc] = 0
                            q.append((nr, nc))

                if is_sub:
                    count += 1

    return count`,
    },
    diagramSteps: [
      {
        title: "Step 1: Overlay grid2 islands onto grid1",
        explanation:
          "Show each grid2 land cell as 'OK' if grid1 is also 1, or 'X' if grid1 is 0 (violation). '.' is water in grid2.",
        grid: {
          label: "Overlay of grid2 on grid1",
          rows: [
            ["OK", "OK", "."],
            [".", ".", "X"],
            ["OK", ".", "OK"],
          ],
          highlights: [[0, 0], [0, 1]],
          legend: [
            { symbol: "OK", meaning: "grid2=1 & grid1=1" },
            { symbol: "X", meaning: "grid2=1 & grid1=0" },
            { symbol: ".", meaning: "grid2=0 (water)" },
          ],
        },
        state: [
          { label: "Islands in grid2", value: "3 components" },
          { label: "count", value: "0" },
        ],
        callout: "An island is valid iff all of its cells are 'OK'.",
      },
      {
        title: "Step 2: Flood-fill top-left island (valid)",
        explanation:
          "Start BFS at (0,0). Visit (0,0) and (0,1); both have grid1 == 1. Sink them to 0 and increment count to 1.",
        grid: {
          label: "Top-left island sunk -> count = 1",
          rows: [
            ["0", "0", "."],
            [".", ".", "X"],
            ["OK", ".", "OK"],
          ],
          active: [0, 1],
          highlights: [[0, 0], [0, 1]],
        },
        state: [
          { label: "Current Island", value: "{(0,0), (0,1)}" },
          { label: "is_sub", value: "True" },
          { label: "count", value: "1" },
        ],
        callout: "Every cell matched grid1 -> valid sub-island!",
      },
      {
        title: "Step 3: Flood-fill right island (violation at (1,2))",
        explanation:
          "Start BFS at (1,2): grid1[1][2] == 0 sets is_sub = False. Do NOT stop early—continue sinking (2,2) so it is not counted alone!",
        grid: {
          label: "Right island fully sunk -> rejected",
          rows: [
            ["0", "0", "."],
            [".", ".", "0"],
            ["OK", ".", "0"],
          ],
          active: [2, 2],
          highlights: [[1, 2], [2, 2]],
        },
        state: [
          { label: "Current Island", value: "{(1,2), (2,2)}" },
          { label: "is_sub", value: "False (violation at (1,2))" },
          { label: "count", value: "1" },
        ],
        callout: "Finishing the flood fill prevents (2,2) from being miscounted later.",
      },
      {
        title: "Step 4: Flood-fill bottom-left island (valid)",
        explanation:
          "Start BFS at (2,0). Only cell (2,0) is in this component and grid1[2][0] == 1. Sink it and increment count to 2.",
        grid: {
          label: "All islands processed -> Return 2",
          rows: [
            ["0", "0", "."],
            [".", ".", "0"],
            ["0", ".", "0"],
          ],
          active: [2, 0],
          highlights: [[2, 0]],
        },
        state: [
          { label: "Current Island", value: "{(2,0)}" },
          { label: "is_sub", value: "True" },
          { label: "Return", value: "2" },
        ],
        callout: "Each cell is visited at most once -> O(m * n) time.",
      },
    ],
  },

  // #1943: Describe the Painting
  1943: {
    leetcodeId: 1943,
    description:
      "You are given a 2D integer array segments where segments[i] = [start_i, end_i, color_i] paints the half-open interval [start_i, end_i) with a distinct color value color_i. Overlapping colors mix, represented by the sum of their color values. Return a 2D array of non-overlapping half-open segments [left, right, sum] describing the painted portions, split wherever the set of active colors changes (even if the numeric sum stays equal).",
    examples: [
      {
        input: "segments = [[1,4,5],[4,7,7],[1,7,9]]",
        output: "[[1,4,14],[4,7,16]]",
        explanation:
          "[1,4) has colors {5,9} -> sum 14; [4,7) has colors {7,9} -> sum 16.",
      },
      {
        input: "segments = [[1,7,9],[6,8,15],[8,10,7]]",
        output: "[[1,6,9],[6,7,24],[7,8,15],[8,10,7]]",
        explanation:
          "The active color set changes at coordinates 1, 6, 7, 8, and 10.",
      },
    ],
    constraints: [
      "1 <= segments.length <= 2 * 10^4",
      "1 <= start_i < end_i <= 10^5",
      "1 <= color_i <= 10^9",
      "Each color_i is distinct.",
    ],
    analogy: {
      title: "Stage Lighting Cue Sheet",
      story:
        "Each spotlight turns on at a start timestamp and off at an end timestamp, adding its wattage to the stage. Even if a 100W red light swaps out for a 100W blue light at minute 5 (keeping total wattage at 100W), the color on stage changed, so minute 5 must start a new cue entry. Recording only the on/off cue timestamps lets you sweep the whole show in sorted order.",
      mapping: [
        { concept: "events[start] += color, events[end] -= color", realWorld: "Logging when each spotlight turns on and off" },
        { concept: "Presence of key in events map", realWorld: "Guarantees a scene split even when net delta == 0" },
        { concept: "Sweep sorted keys with curr_sum > 0", realWorld: "Emitting each lit scene between consecutive cue times" },
      ],
    },
    simpleSolution: {
      title: "Simple Dense Coordinate Difference Array",
      language: "python",
      timeComplexity: "O(n + maxEnd)",
      spaceComplexity: "O(maxEnd)",
      intuition:
        "Maintain two arrays up to maxEnd: diff[x] for net color change and is_boundary[x] to remember every start/end coordinate (needed when +c and -c cancel to 0).",
      code: `def splitPainting(segments: list[list[int]]) -> list[list[int]]:
    max_end = max(end for _, end, _ in segments)
    diff = [0] * (max_end + 1)
    boundary = [False] * (max_end + 1)

    for start, end, color in segments:
        diff[start] += color
        diff[end] -= color
        boundary[start] = True
        boundary[end] = True

    res = []
    curr_sum = 0
    prev = -1
    for x in range(1, max_end + 1):
        if boundary[x]:
            if curr_sum > 0 and prev != -1:
                res.append([prev, x, curr_sum])
            curr_sum += diff[x]
            prev = x
    return res`,
    },
    optimalSolution: {
      title: "Optimal Sparse Event Sweep (HashMap + Sort)",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Store only endpoint coordinates in a dictionary. Even if events[x] sums to 0 (e.g., color 5 ends and color 5's equal-sum mix begins), x remains a key in the dictionary so we still emit the split cleanly.",
      code: `from collections import defaultdict

def splitPainting(segments: list[list[int]]) -> list[list[int]]:
    events = defaultdict(int)
    for start, end, color in segments:
        events[start] += color
        events[end] -= color

    res = []
    prev = None
    curr_sum = 0

    for x in sorted(events):
        if prev is not None and curr_sum > 0:
            res.append([prev, x, curr_sum])
        curr_sum += events[x]
        prev = x

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Record endpoint deltas",
        explanation:
          "Input: [[1,4,5], [4,7,7], [1,7,9]]. Add +color at start and -color at end in the events map.",
        array: {
          label: "Sorted event keys [x: delta]",
          cells: ["1:+14", "4:+2", "7:-16"],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "events[1]", value: "+5 + 9 = +14" },
          { label: "events[4]", value: "-5 + 7 = +2" },
          { label: "events[7]", value: "-7 - 9 = -16" },
        ],
        callout: "Only 3 event coordinates exist regardless of how wide the intervals are.",
      },
      {
        title: "Step 2: Visit x = 1",
        explanation:
          "prev is None, so emit nothing. Update curr_sum = 0 + 14 = 14 and set prev = 1.",
        array: {
          label: "Event sweep",
          cells: ["1:+14", "4:+2", "7:-16"],
          highlights: [0],
          pointers: [{ index: 0, label: "x=1" }],
        },
        state: [
          { label: "curr_sum", value: "14" },
          { label: "prev", value: "1" },
          { label: "res", value: "[]" },
        ],
        callout: "Colors 5 and 9 are now active starting at x = 1.",
      },
      {
        title: "Step 3: Visit x = 4 — emit [1, 4, 14]",
        explanation:
          "curr_sum = 14 > 0, so record [1, 4, 14]. Then apply events[4] = +2 -> curr_sum = 16, prev = 4.",
        array: {
          label: "Event sweep",
          cells: ["1:+14", "4:+2", "7:-16"],
          highlights: [1],
          pointers: [{ index: 1, label: "x=4" }],
        },
        state: [
          { label: "Emitted", value: "[1, 4, 14]" },
          { label: "curr_sum", value: "14 + 2 = 16" },
          { label: "prev", value: "4" },
        ],
        callout: "Even if events[4] were 0, key 4 still splits the segment.",
      },
      {
        title: "Step 4: Visit x = 7 — emit [4, 7, 16] and finish",
        explanation:
          "curr_sum = 16 > 0, so record [4, 7, 16]. Apply events[7] = -16 -> curr_sum = 0. Sweep ends!",
        array: {
          label: "Event sweep complete",
          cells: ["1:+14", "4:+2", "7:-16"],
          highlights: [2],
          pointers: [{ index: 2, label: "x=7" }],
        },
        state: [
          { label: "Emitted", value: "[4, 7, 16]" },
          { label: "curr_sum", value: "0" },
          { label: "Return", value: "[[1,4,14], [4,7,16]]" },
        ],
        callout: "O(n log n) time and O(n) space—independent of coordinate range.",
      },
    ],
  },

  // #1971: Find if Path Exists in Graph
  1971: {
    leetcodeId: 1971,
    description:
      "There is a bi-directional graph with n vertices labeled from 0 to n - 1. The edges are represented as a 2D integer array edges where edges[i] = [ui, vi] denotes an undirected edge between ui and vi. Return true if there is a valid path from source to destination, or false otherwise.",
    examples: [
      {
        input: "n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2",
        output: "true",
        explanation: "There are two paths from 0 to 2: 0 -> 2 and 0 -> 1 -> 2.",
      },
      {
        input: "n = 6, edges = [[0,1],[0,2],[3,5],[5,4],[4,3]], source = 0, destination = 5",
        output: "false",
        explanation:
          "Vertices {0, 1, 2} and {3, 4, 5} form two disconnected components, so no path connects 0 to 5.",
      },
    ],
    constraints: [
      "1 <= n <= 2 * 10^5",
      "0 <= edges.length <= 2 * 10^5",
      "0 <= ui, vi, source, destination <= n - 1",
      "There are no duplicate edges and no self-edges.",
    ],
    analogy: {
      title: "Checking Subway Transfer Connectivity",
      story:
        "You are standing at Station A and want to know if you can reach Station B using any number of subway transfers. Starting from A, you check every directly connected station, then their neighbors, marking each visited station on your map so you never ride in circles. The moment Station B appears on your queue, you know a valid route exists.",
      mapping: [
        { concept: "Adjacency list graph[u]", realWorld: "Subway map listing all direct stops from station u" },
        { concept: "visited set", realWorld: "Stations already checked so you never loop forever" },
        { concept: "BFS queue", realWorld: "Expanding ring of reachable stations transfer by transfer" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive DFS",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Build an adjacency list and recursively explore unvisited neighbors from source. Works cleanly on small graphs, though very deep paths can hit recursion limits.",
      code: `from collections import defaultdict

def validPath(n: int, edges: list[list[int]], source: int, destination: int) -> bool:
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    visited = set()

    def dfs(node: int) -> bool:
        if node == destination:
            return True
        visited.add(node)
        for nxt in graph[node]:
            if nxt not in visited and dfs(nxt):
                return True
        return False

    return dfs(source)`,
    },
    optimalSolution: {
      title: "Optimal Iterative BFS With Early Exit",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Build an adjacency list and run iterative BFS from source. Mark nodes visited as soon as they are enqueued and return True immediately upon spotting destination—avoiding recursion stack overflow on 2 * 10^5 nodes.",
      code: `from collections import deque

def validPath(n: int, edges: list[list[int]], source: int, destination: int) -> bool:
    if source == destination:
        return True

    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    visited = [False] * n
    visited[source] = True
    q = deque([source])

    while q:
        curr = q.popleft()
        for nxt in graph[curr]:
            if nxt == destination:
                return True
            if not visited[nxt]:
                visited[nxt] = True
                q.append(nxt)

    return False`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed BFS at source = 0",
        explanation:
          "Find path from 0 to 4. Mark node 0 visited and push it into the queue.",
        graph: {
          label: "source = 0, destination = 4",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 120, y: 35 },
            { id: "2", label: "2", x: 120, y: 115 },
            { id: "3", label: "3", x: 205, y: 75 },
            { id: "4", label: "4", x: 280, y: 75 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "Queue", value: "[0]" },
          { label: "Visited", value: "{0}" },
          { label: "Found?", value: "No" },
        ],
        callout: "Always mark visited when enqueuing to avoid duplicates.",
      },
      {
        title: "Step 2: Expand 0 -> enqueue 1 and 2",
        explanation:
          "Pop 0. Its unvisited neighbors 1 and 2 are neither destination; mark both visited and enqueue them.",
        graph: {
          label: "Wave 1: nodes 1 and 2 reached",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 120, y: 35, highlight: true },
            { id: "2", label: "2", x: 120, y: 115, highlight: true },
            { id: "3", label: "3", x: 205, y: 75 },
            { id: "4", label: "4", x: 280, y: 75 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "Popped", value: "0" },
          { label: "Queue", value: "[1, 2]" },
          { label: "Visited", value: "{0, 1, 2}" },
        ],
        callout: "Both 1 and 2 enter the frontier.",
      },
      {
        title: "Step 3: Expand 1 and 2 -> enqueue 3 once",
        explanation:
          "Pop 1 and enqueue 3 (marked visited). Pop 2: neighbor 3 is already visited, so skip it.",
        graph: {
          label: "Wave 2: node 3 reached",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 120, y: 35, highlight: true },
            { id: "2", label: "2", x: 120, y: 115, highlight: true },
            { id: "3", label: "3", x: 205, y: 75, highlight: true },
            { id: "4", label: "4", x: 280, y: 75 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "Queue", value: "[3]" },
          { label: "Visited", value: "{0, 1, 2, 3}" },
          { label: "Duplicate skipped", value: "2 -> 3" },
        ],
        callout: "Each node enters the queue at most once.",
      },
      {
        title: "Step 4: Expand 3 -> spot destination 4!",
        explanation:
          "Pop 3. Neighbor 4 == destination, so return True immediately.",
        graph: {
          label: "Destination 4 reached -> True",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 120, y: 35, highlight: true },
            { id: "2", label: "2", x: 120, y: 115, highlight: true },
            { id: "3", label: "3", x: 205, y: 75, highlight: true },
            { id: "4", label: "4", x: 280, y: 75, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "Popped", value: "3" },
          { label: "Neighbor", value: "4 == destination" },
          { label: "Return", value: "True" },
        ],
        callout: "Iterative BFS runs in O(V + E) without recursion depth limits.",
      },
    ],
  },

  // #1976: Number of Ways to Arrive at Destination
  1976: {
    leetcodeId: 1976,
    description:
      "You are in a city consisting of n intersections numbered 0 to n - 1 with bi-directional roads, where roads[i] = [ui, vi, time_i] means it takes time_i minutes to travel between ui and vi. Return the number of ways you can arrive at intersection n - 1 from intersection 0 in the shortest amount of time. Since the answer may be large, return it modulo 10^9 + 7.",
    examples: [
      {
        input:
          "n = 7, roads = [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]",
        output: "4",
        explanation:
          "The shortest travel time from 0 to 6 is 7 minutes, achieved by 4 routes: 0-6, 0-4-6, 0-1-2-5-6, and 0-1-3-5-6.",
      },
      {
        input: "n = 2, roads = [[1,0,10]]",
        output: "1",
        explanation: "There is only one way to go from 0 to 1, taking 10 minutes.",
      },
    ],
    constraints: [
      "1 <= n <= 200",
      "n - 1 <= roads.length <= n * (n - 1) / 2",
      "1 <= time_i <= 10^9",
      "The graph is connected with no duplicate roads or self-loops.",
    ],
    analogy: {
      title: "Counting Tied First-Place Commute Routes",
      story:
        "Imagine tracking fastest driving times from home to every intersection in town. Whenever you discover a strictly faster route into an intersection, you throw away its old route count and copy the incoming intersection's count. Whenever you discover a second route that ties the exact fastest time, you add the incoming intersection's count onto the existing tally.",
      mapping: [
        { concept: "dist[v] = new_d; ways[v] = ways[u]", realWorld: "Strictly faster route resets the tie counter" },
        { concept: "new_d == dist[v]: ways[v] += ways[u]", realWorld: "Tied fastest route adds all ways arriving via u" },
        { concept: "Min-heap Dijkstra order", realWorld: "Guarantees ways[u] is finalized before u propagates to neighbors" },
      ],
    },
    simpleSolution: {
      title: "Simple Two-Pass: Dijkstra + Shortest-Path DAG DP",
      language: "python",
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      intuition:
        "First run standard Dijkstra to compute shortest dist[] from 0 to every node. Then run memoized DFS from 0 to n - 1 following only tight edges where dist[u] + w == dist[v].",
      code: `import heapq
from functools import lru_cache

def countPaths(n: int, roads: list[list[int]]) -> int:
    MOD = 10**9 + 7
    graph = [[] for _ in range(n)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))

    dist = [float("inf")] * n
    dist[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))

    @lru_cache(None)
    def dfs(u: int) -> int:
        if u == n - 1:
            return 1
        total = 0
        for v, w in graph[u]:
            if dist[u] + w == dist[v]:
                total = (total + dfs(v)) % MOD
        return total

    return dfs(0)`,
    },
    optimalSolution: {
      title: "Optimal Single-Pass Dijkstra + Path-Count DP",
      language: "python",
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Maintain dist[] and ways[] simultaneously during Dijkstra. Because edge weights are strictly positive, popping u means dist[u] and ways[u] are final and safe to propagate to every neighbor v.",
      code: `import heapq

def countPaths(n: int, roads: list[list[int]]) -> int:
    MOD = 10**9 + 7
    graph = [[] for _ in range(n)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))

    dist = [float("inf")] * n
    ways = [0] * n
    dist[0] = 0
    ways[0] = 1
    heap = [(0, 0)]

    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                ways[v] = ways[u]
                heapq.heappush(heap, (nd, v))
            elif nd == dist[v]:
                ways[v] = (ways[v] + ways[u]) % MOD

    return ways[n - 1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pop node 0 (dist = 0, ways = 1)",
        explanation:
          "Relax edges from 0: node 1 gets (d=2, w=1), node 2 gets (d=2, w=1), and node 3 gets (d=5, w=1).",
        graph: {
          label: "City graph (start = 0, target = 3)",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 155, y: 25 },
            { id: "2", label: "2", x: 155, y: 125 },
            { id: "3", label: "3", x: 270, y: 75 },
          ],
          edges: [
            { from: "0", to: "1", label: "2" },
            { from: "0", to: "2", label: "2" },
            { from: "1", to: "3", label: "3" },
            { from: "2", to: "3", label: "3" },
            { from: "0", to: "3", label: "5" },
          ],
        },
        state: [
          { label: "dist", value: "[0, 2, 2, 5]" },
          { label: "ways", value: "[1, 1, 1, 1]" },
          { label: "Heap", value: "[(2,1), (2,2), (5,3)]" },
        ],
        callout: "Direct edge 0->3 sets an initial shortest time of 5 (1 way).",
      },
      {
        title: "Step 2: Pop node 1 (dist = 2, ways = 1)",
        explanation:
          "Edge 1->3 has time 2 + 3 = 5, which TIES dist[3] = 5! Add ways[1] to ways[3] -> ways[3] becomes 2.",
        graph: {
          label: "Tie found via 0 -> 1 -> 3 (time = 5)",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 155, y: 25, highlight: true },
            { id: "2", label: "2", x: 155, y: 125 },
            { id: "3", label: "3", x: 270, y: 75 },
          ],
          edges: [
            { from: "0", to: "1", label: "2" },
            { from: "0", to: "2", label: "2" },
            { from: "1", to: "3", label: "3" },
            { from: "2", to: "3", label: "3" },
            { from: "0", to: "3", label: "5" },
          ],
        },
        state: [
          { label: "dist", value: "[0, 2, 2, 5]" },
          { label: "ways", value: "[1, 1, 1, 2]" },
          { label: "Action", value: "2+3 == dist[3] -> ways[3] += 1" },
        ],
        callout: "Notice we do NOT re-push node 3 on a tie.",
      },
      {
        title: "Step 3: Pop node 2 (dist = 2, ways = 1)",
        explanation:
          "Edge 2->3 also has time 2 + 3 = 5, tying dist[3] again! ways[3] becomes 2 + 1 = 3.",
        graph: {
          label: "Second tie via 0 -> 2 -> 3 (time = 5)",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 155, y: 25, highlight: true },
            { id: "2", label: "2", x: 155, y: 125, highlight: true },
            { id: "3", label: "3", x: 270, y: 75 },
          ],
          edges: [
            { from: "0", to: "1", label: "2" },
            { from: "0", to: "2", label: "2" },
            { from: "1", to: "3", label: "3" },
            { from: "2", to: "3", label: "3" },
            { from: "0", to: "3", label: "5" },
          ],
        },
        state: [
          { label: "dist", value: "[0, 2, 2, 5]" },
          { label: "ways", value: "[1, 1, 1, 3]" },
          { label: "Action", value: "2+3 == dist[3] -> ways[3] += 1" },
        ],
        callout: "All shorter nodes (< 5) are settled before node 3 is popped.",
      },
      {
        title: "Step 4: Pop node 3 — Final Answer = 3",
        explanation:
          "Pop (5, 3). All 3 shortest paths (0-3, 0-1-3, 0-2-3) have been counted. Return ways[3] = 3.",
        graph: {
          label: "Target settled: 3 shortest paths",
          nodes: [
            { id: "0", label: "0", x: 40, y: 75, highlight: true },
            { id: "1", label: "1", x: 155, y: 25, highlight: true },
            { id: "2", label: "2", x: 155, y: 125, highlight: true },
            { id: "3", label: "3", x: 270, y: 75, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "2" },
            { from: "0", to: "2", label: "2" },
            { from: "1", to: "3", label: "3" },
            { from: "2", to: "3", label: "3" },
            { from: "0", to: "3", label: "5" },
          ],
        },
        state: [
          { label: "Shortest Time", value: "5" },
          { label: "ways[3]", value: "3" },
          { label: "Return", value: "3" },
        ],
        callout: "Single-pass Dijkstra handles both shortest distance and tie counting.",
      },
    ],
  },

  // #2115: Find All Possible Recipes from Given Supplies
  2115: {
    leetcodeId: 2115,
    description:
      "You have n different recipes and a 2D string array ingredients where ingredients[i] lists the items needed to create recipes[i]. A recipe can also be an ingredient for another recipe. You are also given a string array supplies containing all initially available ingredients (in infinite supply). Return a list of all recipes you can create, in any order.",
    examples: [
      {
        input:
          'recipes = ["bread"], ingredients = [["yeast","flour"]], supplies = ["yeast","flour","corn"]',
        output: '["bread"]',
        explanation:
          'Both "yeast" and "flour" are in supplies, so "bread" can be created.',
      },
      {
        input:
          'recipes = ["bread","sandwich"], ingredients = [["yeast","flour"],["bread","meat"]], supplies = ["yeast","flour","meat"]',
        output: '["bread","sandwich"]',
        explanation:
          'Create "bread" first from yeast and flour, then combine "bread" and "meat" to create "sandwich".',
      },
    ],
    constraints: [
      "n == recipes.length == ingredients.length",
      "1 <= n <= 100",
      "1 <= ingredients[i].length, supplies.length <= 100",
      "All values of recipes and supplies combined are unique.",
    ],
    analogy: {
      title: "Unlocking Dishes From a Kitchen Pantry",
      story:
        "You have a cookbook where each recipe card has a checklist of ingredients. Start with everything already in your pantry and cross those items off every recipe card that needs them. Whenever a recipe card has zero unchecked items left, you can cook that dish—which adds a brand-new item to your pantry that can unlock even more recipe cards.",
      mapping: [
        { concept: "indegree[recipe]", realWorld: "Number of missing ingredients still unchecked on the recipe card" },
        { concept: "graph[ing].append(recipe)", realWorld: "Index of which recipe cards wait on a given ingredient" },
        { concept: "Queue seeded with supplies", realWorld: "Available pantry items ready to be crossed off checklists" },
      ],
    },
    simpleSolution: {
      title: "Simple Iterative Pantry Expansion",
      language: "python",
      timeComplexity: "O(n^2 * L)",
      spaceComplexity: "O(n + S)",
      intuition:
        "Repeatedly scan all unmade recipes; whenever all ingredients of a recipe are in the available set, add it to available and repeat until a full pass makes no progress.",
      code: `def findAllRecipes(
    recipes: list[str], ingredients: list[list[str]], supplies: list[str]
) -> list[str]:
    available = set(supplies)
    made = []
    remaining = list(range(len(recipes)))

    changed = True
    while changed:
        changed = False
        next_remaining = []
        for i in remaining:
            if all(ing in available for ing in ingredients[i]):
                available.add(recipes[i])
                made.append(recipes[i])
                changed = True
            else:
                next_remaining.append(i)
        remaining = next_remaining

    return made`,
    },
    optimalSolution: {
      title: "Optimal Kahn's Algorithm (Topological BFS)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Model each requirement as a directed edge ingredient -> recipe, and set indegree[recipe] = len(ingredients[i]). Start BFS with all initial supplies; when a recipe's indegree hits 0, record it and enqueue it as a newly available ingredient.",
      code: `from collections import defaultdict, deque

def findAllRecipes(
    recipes: list[str], ingredients: list[list[str]], supplies: list[str]
) -> list[str]:
    graph = defaultdict(list)
    indegree = {}

    for recipe, reqs in zip(recipes, ingredients):
        indegree[recipe] = len(reqs)
        for ing in reqs:
            graph[ing].append(recipe)

    q = deque(supplies)
    result = []

    while q:
        item = q.popleft()
        for recipe in graph[item]:
            indegree[recipe] -= 1
            if indegree[recipe] == 0:
                result.append(recipe)
                q.append(recipe)

    return result`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build dependency DAG & seed supplies",
        explanation:
          "Edges point from ingredient -> recipe. Bread needs 2 items (yeast, flour); sandwich needs 2 items (bread, meat).",
        graph: {
          label: "Initial DAG (supplies highlighted)",
          nodes: [
            { id: "y", label: "yeast", x: 45, y: 30, highlight: true },
            { id: "f", label: "flour", x: 45, y: 95, highlight: true },
            { id: "m", label: "meat", x: 160, y: 120, highlight: true },
            { id: "b", label: "bread", x: 160, y: 50 },
            { id: "s", label: "sandw", x: 270, y: 85 },
          ],
          edges: [
            { from: "y", to: "b", directed: true },
            { from: "f", to: "b", directed: true },
            { from: "b", to: "s", directed: true },
            { from: "m", to: "s", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[yeast, flour, meat]" },
          { label: "indegree", value: "{ bread: 2, sandwich: 2 }" },
          { label: "result", value: "[]" },
        ],
        callout: "Cycles (e.g. A needs B, B needs A) never reach indegree 0 and are safely skipped.",
      },
      {
        title: "Step 2: Process yeast and flour -> unlock bread!",
        explanation:
          "Popping yeast and flour decrements indegree[bread]: 2 -> 1 -> 0. Bread is unlocked and pushed to the queue.",
        graph: {
          label: "bread reaches indegree 0",
          nodes: [
            { id: "y", label: "yeast", x: 45, y: 30, highlight: true },
            { id: "f", label: "flour", x: 45, y: 95, highlight: true },
            { id: "m", label: "meat", x: 160, y: 120, highlight: true },
            { id: "b", label: "bread", x: 160, y: 50, highlight: true },
            { id: "s", label: "sandw", x: 270, y: 85 },
          ],
          edges: [
            { from: "y", to: "b", directed: true },
            { from: "f", to: "b", directed: true },
            { from: "b", to: "s", directed: true },
            { from: "m", to: "s", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[meat, bread]" },
          { label: "indegree", value: "{ bread: 0, sandwich: 2 }" },
          { label: "result", value: '["bread"]' },
        ],
        callout: "Unlocked recipes immediately act as ingredients for downstream recipes.",
      },
      {
        title: "Step 3: Process meat and bread -> unlock sandwich!",
        explanation:
          "Popping meat decrements indegree[sandwich] to 1. Popping bread decrements it to 0 -> sandwich is unlocked!",
        graph: {
          label: "All craftable recipes unlocked",
          nodes: [
            { id: "y", label: "yeast", x: 45, y: 30, highlight: true },
            { id: "f", label: "flour", x: 45, y: 95, highlight: true },
            { id: "m", label: "meat", x: 160, y: 120, highlight: true },
            { id: "b", label: "bread", x: 160, y: 50, highlight: true },
            { id: "s", label: "sandw", x: 270, y: 85, highlight: true },
          ],
          edges: [
            { from: "y", to: "b", directed: true },
            { from: "f", to: "b", directed: true },
            { from: "b", to: "s", directed: true },
            { from: "m", to: "s", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[sandwich]" },
          { label: "indegree", value: "{ bread: 0, sandwich: 0 }" },
          { label: "Return", value: '["bread", "sandwich"]' },
        ],
        callout: "Every edge (ingredient requirement) is traversed at most once -> O(V + E).",
      },
    ],
  },

  // #2290: Minimum Obstacle Removal to Reach Corner
  2290: {
    leetcodeId: 2290,
    description:
      "You are given a 0-indexed m x n 2D integer array grid where 0 represents an empty cell and 1 represents an obstacle that may be removed. You can move up, down, left, or right from and to an empty cell. Return the minimum number of obstacles to remove so you can move from the upper left corner (0, 0) to the lower right corner (m - 1, n - 1).",
    examples: [
      {
        input: "grid = [[0,1,1],[1,1,0],[1,1,0]]",
        output: "2",
        explanation:
          "Removing obstacles at (0,1) and (0,2) opens a path (0,0)->(0,1)->(0,2)->(1,2)->(2,2) with cost 2.",
      },
      {
        input: "grid = [[0,1,0,0,0],[0,1,0,1,0],[0,0,0,1,0]]",
        output: "0",
        explanation:
          "You can walk around all obstacles from (0,0) to (2,4) without removing any.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 10^5",
      "2 <= m * n <= 10^5",
      "grid[i][j] is either 0 or 1, and grid[0][0] == grid[m - 1][n - 1] == 0.",
    ],
    analogy: {
      title: "Exploring a Maze With Free Corridors and 1-Token Walls",
      story:
        "Stepping into an empty cell is free (cost 0), while smashing through an obstacle costs 1 demolition token. Instead of paying heap-sorting overhead like general Dijkstra, keep a double-ended line: put every free step at the very front so you explore all 0-cost rooms immediately, and put every 1-token smash at the back to handle only after cheaper options run out.",
      mapping: [
        { concept: "grid[nr][nc] == 0 -> dq.appendleft()", realWorld: "Free corridor step jumps to the front of the line" },
        { concept: "grid[nr][nc] == 1 -> dq.append()", realWorld: "1-token wall smash waits at the back of the line" },
        { concept: "dist[r][c]", realWorld: "Minimum demolition tokens spent to reach cell (r, c)" },
      ],
    },
    simpleSolution: {
      title: "Simple Dijkstra's Algorithm (Min-Heap)",
      language: "python",
      timeComplexity: "O(m * n * log(m * n))",
      spaceComplexity: "O(m * n)",
      intuition:
        "Treat each step into (nr, nc) as a directed edge of weight grid[nr][nc] (0 or 1) and run standard Dijkstra with a min-heap.",
      code: `import heapq

def minimumObstacles(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    dist = [[float("inf")] * cols for _ in range(rows)]
    dist[0][0] = 0
    heap = [(0, 0, 0)]

    while heap:
        cost, r, c = heapq.heappop(heap)
        if r == rows - 1 and c == cols - 1:
            return cost
        if cost > dist[r][c]:
            continue
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                ncost = cost + grid[nr][nc]
                if ncost < dist[nr][nc]:
                    dist[nr][nc] = ncost
                    heapq.heappush(heap, (ncost, nr, nc))

    return -1`,
    },
    optimalSolution: {
      title: "Optimal 0-1 BFS Using a Deque",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Because edge weights are strictly 0 or 1, a deque maintains monotonic non-decreasing distances in O(1) per push: appendleft for 0-weight edges and append for 1-weight edges, eliminating the log factor completely.",
      code: `from collections import deque

def minimumObstacles(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    dist = [[float("inf")] * cols for _ in range(rows)]
    dist[0][0] = 0
    dq = deque([(0, 0)])

    while dq:
        r, c = dq.popleft()
        if r == rows - 1 and c == cols - 1:
            return int(dist[r][c])

        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                w = grid[nr][nc]
                if dist[r][c] + w < dist[nr][nc]:
                    dist[nr][nc] = dist[r][c] + w
                    if w == 0:
                        dq.appendleft((nr, nc))
                    else:
                        dq.append((nr, nc))

    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at (0,0) with cost 0",
        explanation:
          "Pop (0,0). Both neighbors (0,1) and (1,0) are obstacles (w=1), so set dist=1 and push both to the BACK of the deque.",
        grid: {
          label: "grid (0 = open, 1 = obstacle)",
          rows: [
            [0, 1, 1],
            [1, 1, 0],
            [1, 1, 0],
          ],
          active: [0, 0],
          highlights: [[0, 1], [1, 0]],
        },
        state: [
          { label: "Popped", value: "(0,0) cost=0" },
          { label: "Deque", value: "[(0,1):1, (1,0):1]" },
        ],
        callout: "1-cost moves always go to the back of the deque.",
      },
      {
        title: "Step 2: Expand cost-1 layer",
        explanation:
          "Pop (0,1) [cost 1]: push (0,2) and (1,1) to back with cost 2. Pop (1,0) [cost 1]: push (2,0) to back with cost 2.",
        grid: {
          label: "Cost-1 frontier expanded",
          rows: [
            [0, 1, 1],
            [1, 1, 0],
            [1, 1, 0],
          ],
          active: [0, 1],
          highlights: [[0, 2], [1, 1], [2, 0]],
        },
        state: [
          { label: "Deque", value: "[(0,2):2, (1,1):2, (2,0):2]" },
          { label: "dist[0][2]", value: "2" },
        ],
        callout: "Deque stays sorted by cost without any heap operations.",
      },
      {
        title: "Step 3: Free move (w = 0) jumps to the FRONT!",
        explanation:
          "Pop (0,2) [cost 2]. Neighbor (1,2) is open (w=0), so dist[1][2] = 2 and we appendleft((1,2)) to explore it immediately!",
        grid: {
          label: "(0,2) -> (1,2) costs 0 -> appendleft",
          rows: [
            [0, 1, 1],
            [1, 1, 0],
            [1, 1, 0],
          ],
          active: [1, 2],
          highlights: [[0, 0], [0, 1], [0, 2], [1, 2]],
        },
        state: [
          { label: "Front Push", value: "appendleft((1,2)) with cost 2" },
          { label: "Deque", value: "[(1,2):2, (1,1):2, (2,0):2]" },
        ],
        callout: "0-cost edges bypass the queue via appendleft.",
      },
      {
        title: "Step 4: Free move to (2,2) -> Return 2",
        explanation:
          "Pop (1,2) [cost 2]. Neighbor (2,2) is open (w=0), so dist[2][2] = 2 and appendleft((2,2)). Popping (2,2) returns 2.",
        grid: {
          label: "Optimal path removes 2 obstacles",
          rows: [
            [0, 1, 1],
            [1, 1, 0],
            [1, 1, 0],
          ],
          active: [2, 2],
          highlights: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
        },
        state: [
          { label: "Popped", value: "(2,2) cost=2" },
          { label: "Return", value: "2" },
        ],
        callout: "0-1 BFS runs in linear O(m * n) time.",
      },
    ],
  },

  // #2381: Shifting Letters II
  2381: {
    leetcodeId: 2381,
    description:
      "You are given a string s of lowercase English letters and a 2D integer array shifts where shifts[i] = [start_i, end_i, direction_i]. For each shift, shift every character in s[start_i..end_i] forward by 1 letter if direction_i == 1 ('z' wraps to 'a'), or backward by 1 letter if direction_i == 0 ('a' wraps to 'z'). Return the final string after applying all shifts.",
    examples: [
      {
        input: 's = "abc", shifts = [[0,1,0],[1,2,1],[0,2,1]]',
        output: '"ace"',
        explanation:
          "Net shifts per index are [0, +1, +2]: 'a'+0='a', 'b'+1='c', 'c'+2='e' -> \"ace\".",
      },
      {
        input: 's = "dztz", shifts = [[0,0,0],[1,1,1]]',
        output: '"catz"',
        explanation:
          "Index 0 shifts backward ('d'->'c') and index 1 shifts forward ('z'->'a'), giving \"catz\".",
      },
    ],
    constraints: [
      "1 <= s.length, shifts.length <= 5 * 10^4",
      "shifts[i].length == 3",
      "0 <= start_i <= end_i < s.length",
      "direction_i is 0 or 1, and s consists of lowercase English letters.",
    ],
    analogy: {
      title: "Batch-Turning Combination Lock Dials",
      story:
        "Instead of physically rotating dozens of letter dials for every single range instruction, place sticky notes marking where a rotation starts (+1 or -1) and where it stops right after the range (-1 or +1). After logging all instructions in O(1) each, sweep once from left to right to total the net turns on every dial and spin each dial just once.",
      mapping: [
        { concept: "diff[start] += delta, diff[end + 1] -= delta", realWorld: "Placing start/stop sticky notes for a range rotation" },
        { concept: "Running prefix sum shift", realWorld: "Total net clicks accumulated for the current dial" },
        { concept: "(ord(ch) - 97 + shift) % 26", realWorld: "Spinning the circular A-Z dial once with clean wrap-around" },
      ],
    },
    simpleSolution: {
      title: "Simple Direct Range Simulation",
      language: "python",
      timeComplexity: "O(n * q)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain an array of net shifts per index and loop over [start..end] for each query, then apply the final shifts modulo 26.",
      code: `def shiftingLetters(s: str, shifts: list[list[int]]) -> str:
    n = len(s)
    net = [0] * n
    for start, end, direction in shifts:
        delta = 1 if direction == 1 else -1
        for i in range(start, end + 1):
            net[i] += delta

    res = []
    for i, ch in enumerate(s):
        code = (ord(ch) - ord("a") + net[i]) % 26
        res.append(chr(ord("a") + code))
    return "".join(res)`,
    },
    optimalSolution: {
      title: "Optimal Difference Array + Prefix Sum",
      language: "python",
      timeComplexity: "O(n + q)",
      spaceComplexity: "O(n)",
      intuition:
        "Record each range shift in O(1) inside a difference array of length n + 1. Then perform one prefix-sum pass to compute each character's exact net shift and wrap modulo 26.",
      code: `def shiftingLetters(s: str, shifts: list[list[int]]) -> str:
    n = len(s)
    diff = [0] * (n + 1)

    for start, end, direction in shifts:
        delta = 1 if direction == 1 else -1
        diff[start] += delta
        diff[end + 1] -= delta

    res = []
    running = 0
    for i, ch in enumerate(s):
        running += diff[i]
        code = (ord(ch) - ord("a") + running) % 26
        res.append(chr(ord("a") + code))

    return "".join(res)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize diff array for s = \"abc\"",
        explanation:
          "Allocate diff of size n + 1 = 4 filled with 0. We will apply shifts [[0,1,0], [1,2,1], [0,2,1]].",
        array: {
          label: "diff[0..3]",
          cells: [0, 0, 0, 0],
        },
        state: [
          { label: "s", value: '"abc"' },
          { label: "Pending shifts", value: "[0,1,-1], [1,2,+1], [0,2,+1]" },
        ],
        callout: "Extra slot diff[n] absorbs end + 1 updates safely.",
      },
      {
        title: "Step 2: Apply all 3 range shifts in O(1) each",
        explanation:
          "[0,1,-1] -> diff[0]-=1, diff[2]+=1. [1,2,+1] -> diff[1]+=1, diff[3]-=1. [0,2,+1] -> diff[0]+=1, diff[3]-=1.",
        array: {
          label: "diff[0..3] after all updates",
          cells: [0, 1, 1, -2],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "diff", value: "[0, 1, 1, -2]" },
          { label: "Update cost", value: "O(q)" },
        ],
        callout: "Notice diff[0] cancelled out (-1 + 1 = 0).",
      },
      {
        title: "Step 3: Prefix sum gives net shift per character",
        explanation:
          "Sweep left to right: running[0] = 0, running[1] = 1, running[2] = 2.",
        array: {
          label: "Net shift per index",
          cells: [0, 1, 2],
          highlights: [0, 1, 2],
          pointers: [{ index: 2, label: "i" }],
        },
        state: [
          { label: "running", value: "[0, +1, +2]" },
          { label: "Letters", value: "'a'+0, 'b'+1, 'c'+2" },
        ],
        callout: "Python's % 26 handles negative shifts cleanly as well.",
      },
      {
        title: "Step 4: Map shifted characters -> \"ace\"",
        explanation:
          "'a' + 0 = 'a', 'b' + 1 = 'c', 'c' + 2 = 'e'. Join and return \"ace\".",
        array: {
          label: "Final characters",
          cells: ["a", "c", "e"],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "Output", value: '"ace"' },
          { label: "Complexity", value: "O(n + q) time, O(n) space" },
        ],
        callout: "Difference array turns O(n * q) into linear O(n + q).",
      },
    ],
  },
};
