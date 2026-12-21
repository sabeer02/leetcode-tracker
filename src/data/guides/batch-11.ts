import type { ProblemGuide } from "./types";

export const BATCH_11_GUIDES: Record<number, ProblemGuide> = {
  // 1143: Longest Common Subsequence
  1143: {
    leetcodeId: 1143,
    description:
      "Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0. A subsequence is formed by deleting some (or no) characters without changing the relative order of the remaining characters.",
    examples: [
      {
        input: 'text1 = "abcde", text2 = "ace"',
        output: "3",
        explanation: 'The longest common subsequence is "ace", which has length 3.',
      },
      {
        input: 'text1 = "abc", text2 = "def"',
        output: "0",
        explanation: "There is no common subsequence between the two strings.",
      },
    ],
    constraints: [
      "1 <= text1.length, text2.length <= 1000",
      "text1 and text2 consist of only lowercase English characters.",
    ],
    analogy: {
      title: "Comparing Two Edited Drafts Line by Line",
      story:
        "Imagine two editors independently trimming a manuscript while keeping the remaining sentences in order. To find the longest shared sequence of sentences, you build a checklist grid where each cell compares prefixes of both drafts. Whenever the current sentences match, you extend the diagonal match by 1; otherwise you carry forward the better score from skipping a sentence in either draft.",
      mapping: [
        { concept: "dp[i][j]", realWorld: "Longest shared sequence between the first i and j sentences" },
        { concept: "text1[i-1] == text2[j-1]", realWorld: "Both drafts kept the exact same sentence -> +1 to diagonal" },
        { concept: "max(dp[i-1][j], dp[i][j-1])", realWorld: "Best result after skipping one sentence from either draft" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive Exploration",
      language: "python",
      timeComplexity: "O(2^(m + n))",
      spaceComplexity: "O(m + n)",
      intuition:
        "Compare characters at pointers (i, j). If they match, add 1 and advance both; otherwise branch by skipping either text1[i] or text2[j] and take the maximum.",
      code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    def dfs(i: int, j: int) -> int:
        if i == len(text1) or j == len(text2):
            return 0
        if text1[i] == text2[j]:
            return 1 + dfs(i + 1, j + 1)
        return max(dfs(i + 1, j), dfs(i, j + 1))

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up 2D DP (Space-Optimized Rows)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(min(m, n))",
      intuition:
        "Each row of the LCS table only depends on the previous row and the cell to its left. Keep two 1D rows of length min(m, n) + 1 to achieve optimal space.",
      code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    if len(text1) < len(text2):
        text1, text2 = text2, text1
    prev = [0] * (len(text2) + 1)

    for ch1 in text1:
        curr = [0] * (len(text2) + 1)
        for j, ch2 in enumerate(text2, 1):
            if ch1 == ch2:
                curr[j] = prev[j - 1] + 1
            else:
                curr[j] = max(prev[j], curr[j - 1])
        prev = curr

    return prev[-1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize DP table with zero border",
        explanation:
          'For text1 = "ace" and text2 = "abc", row 0 and col 0 represent empty prefixes with LCS 0.',
        grid: {
          label: 'DP table: rows="ace", cols="abc"',
          rows: [
            ["", '""', "a", "b", "c"],
            ['""', 0, 0, 0, 0],
            ["a", 0, ".", ".", "."],
            ["c", 0, ".", ".", "."],
            ["e", 0, ".", ".", "."],
          ],
          highlights: [[1, 1]],
        },
        state: [
          { label: "text1", value: '"ace"' },
          { label: "text2", value: '"abc"' },
          { label: "Base case", value: "row 0 & col 0 = 0" },
        ],
        callout: "Empty prefix with any string always has LCS length 0.",
      },
      {
        title: 'Step 2: Fill row "a" — match at (a, a)',
        explanation:
          'At (a, a) characters match so dp = 0 + 1 = 1. For "b" and "c", carry forward left value 1.',
        grid: {
          label: 'After row "a"',
          rows: [
            ["", '""', "a", "b", "c"],
            ['""', 0, 0, 0, 0],
            ["a", 0, 1, 1, 1],
            ["c", 0, ".", ".", "."],
            ["e", 0, ".", ".", "."],
          ],
          active: [2, 2],
          highlights: [[2, 2], [2, 3], [2, 4]],
        },
        state: [
          { label: "Match", value: 'text1[0] == text2[0] ("a")' },
          { label: "Row a", value: "[0, 1, 1, 1]" },
        ],
        callout: "A match pulls from the top-left diagonal and adds 1.",
      },
      {
        title: 'Step 3: Fill row "c" — match at (c, c)',
        explanation:
          'No match at "a" or "b" (carry top=1). At (c, c) match gives diagonal 1 + 1 = 2.',
        grid: {
          label: 'After row "c"',
          rows: [
            ["", '""', "a", "b", "c"],
            ['""', 0, 0, 0, 0],
            ["a", 0, 1, 1, 1],
            ["c", 0, 1, 1, 2],
            ["e", 0, ".", ".", "."],
          ],
          active: [3, 4],
          highlights: [[3, 4]],
        },
        state: [
          { label: "Match", value: 'text1[1] == text2[2] ("c")' },
          { label: "dp[2][3]", value: "dp[1][2] + 1 = 2" },
        ],
        callout: 'Prefix "ac" shares "ac" with "abc" (length 2).',
      },
      {
        title: 'Step 4: Fill row "e" and read bottom-right answer',
        explanation:
          '"e" matches nothing in "abc", so every cell copies max(top, left). Bottom-right cell gives final answer 2.',
        grid: {
          label: "Completed DP Table",
          rows: [
            ["", '""', "a", "b", "c"],
            ['""', 0, 0, 0, 0],
            ["a", 0, 1, 1, 1],
            ["c", 0, 1, 1, 2],
            ["e", 0, 1, 1, 2],
          ],
          active: [4, 4],
          highlights: [[4, 4]],
        },
        state: [
          { label: "LCS", value: '"ac"' },
          { label: "Return", value: "2" },
        ],
        callout: "O(m * n) time and O(min(m, n)) space with two rolling rows.",
      },
    ],
  },

  // 1168: Optimize Water Distribution in a Village
  1168: {
    leetcodeId: 1168,
    description:
      "There are n houses in a village numbered 1 to n. For each house i, you can either build a well directly inside it for cost wells[i - 1], or pipe water from another house using pipes[j] = [house1, house2, cost]. Return the minimum total cost to supply water to all houses.",
    examples: [
      {
        input: "n = 3, wells = [1,2,2], pipes = [[1,2,1],[2,3,1]]",
        output: "3",
        explanation: "Build a well at house 1 (cost 1) and connect 1-2 (cost 1) and 2-3 (cost 1) for total cost 3.",
      },
      {
        input: "n = 2, wells = [1,1], pipes = [[1,2,1],[1,2,2]]",
        output: "2",
        explanation: "Either build two wells (1+1) or one well and the cheaper pipe (1+1); minimum cost is 2.",
      },
    ],
    constraints: [
      "2 <= n <= 10^4",
      "wells.length == n, 0 <= wells[i] <= 10^5",
      "1 <= pipes.length <= 10^4, 0 <= cost <= 10^5",
    ],
    analogy: {
      title: "Connecting Every Home to an Underground Water Source",
      story:
        "Digging a well at house i feels different from laying a pipe between two houses—until you imagine a virtual node 0 representing the underground aquifer. Digging a well at house i is simply laying a pipe from node 0 to house i with cost wells[i-1]. Now every house just needs to be connected to the same network as node 0 at minimum total cost: a classic Minimum Spanning Tree!",
      mapping: [
        { concept: "Virtual node 0", realWorld: "The underground water aquifer" },
        { concept: "Edge (0, i, wells[i-1])", realWorld: "Digging a well directly at house i" },
        { concept: "Kruskal MST on n+1 nodes", realWorld: "Cheapest mix of wells and pipes reaching every house" },
      ],
    },
    simpleSolution: {
      title: "Simple Prim's MST with Adjacency Matrix / Linear Scan",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n + E)",
      intuition:
        "Start with each house's best connection cost set to its well cost. Repeatedly pick the unvisited house with the smallest cost, add it to the network, and relax its pipe neighbors.",
      code: `from collections import defaultdict

def minCostToSupplyWater(n: int, wells: list[int], pipes: list[list[int]]) -> int:
    graph = defaultdict(list)
    for u, v, w in pipes:
        graph[u].append((v, w))
        graph[v].append((u, w))

    best = [0] + wells[:]
    visited = [False] * (n + 1)
    total = 0

    for _ in range(n):
        u = -1
        for i in range(1, n + 1):
            if not visited[i] and (u == -1 or best[i] < best[u]):
                u = i
        visited[u] = True
        total += best[u]
        for v, w in graph[u]:
            if not visited[v] and w < best[v]:
                best[v] = w

    return total`,
    },
    optimalSolution: {
      title: "Optimal Virtual Node 0 + Kruskal's MST (DSU)",
      language: "python",
      timeComplexity: "O((n + E) log(n + E))",
      spaceComplexity: "O(n + E)",
      intuition:
        "Add a virtual node 0 connected to every house i with weight wells[i-1]. Sort all n + E edges by cost and run Kruskal's algorithm with Union-Find until all n + 1 nodes are connected.",
      code: `def minCostToSupplyWater(n: int, wells: list[int], pipes: list[list[int]]) -> int:
    edges = [(cost, 0, i + 1) for i, cost in enumerate(wells)]
    for u, v, cost in pipes:
        edges.append((cost, u, v))
    edges.sort()

    parent = list(range(n + 1))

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
            if used == n:
                break

    return total`,
    },
    diagramSteps: [
      {
        title: "Step 1: Add virtual aquifer node 0",
        explanation:
          "Convert wells=[1,2,2] into edges (0,1,1), (0,2,2), (0,3,2) alongside pipes (1,2,1) and (2,3,1).",
        graph: {
          label: "Graph with virtual node 0",
          nodes: [
            { id: "0", label: "0 (Well)", x: 180, y: 30, highlight: true },
            { id: "1", label: "1", x: 70, y: 130 },
            { id: "2", label: "2", x: 180, y: 130 },
            { id: "3", label: "3", x: 290, y: 130 },
          ],
          edges: [
            { from: "0", to: "1", label: "1" },
            { from: "0", to: "2", label: "2" },
            { from: "0", to: "3", label: "2" },
            { from: "1", to: "2", label: "1" },
            { from: "2", to: "3", label: "1" },
          ],
        },
        state: [
          { label: "Sorted edges", value: "(0,1,1), (1,2,1), (2,3,1), (0,2,2), (0,3,2)" },
          { label: "total", value: "0" },
        ],
        callout: "Virtual node 0 unifies wells and pipes into one MST problem.",
      },
      {
        title: "Step 2: Pick cheapest edge (0, 1) cost 1",
        explanation:
          "Union(0, 1) succeeds: house 1 gets a well. Total cost = 1, edges used = 1.",
        graph: {
          label: "Edge (0,1) selected",
          nodes: [
            { id: "0", label: "0", x: 180, y: 30, highlight: true },
            { id: "1", label: "1", x: 70, y: 130, highlight: true },
            { id: "2", label: "2", x: 180, y: 130 },
            { id: "3", label: "3", x: 290, y: 130 },
          ],
          edges: [
            { from: "0", to: "1", label: "1*" },
            { from: "1", to: "2", label: "1" },
            { from: "2", to: "3", label: "1" },
          ],
        },
        state: [
          { label: "Components", value: "{0,1}, {2}, {3}" },
          { label: "total", value: "1" },
        ],
        callout: "House 1 is now connected to water.",
      },
      {
        title: "Step 3: Pick pipes (1, 2) and (2, 3) for cost 1 each",
        explanation:
          "Both edges join new components without cycles. After 3 edges (n = 3), all 4 nodes are connected.",
        graph: {
          label: "Final MST (cost = 3)",
          nodes: [
            { id: "0", label: "0", x: 180, y: 30, highlight: true },
            { id: "1", label: "1", x: 70, y: 130, highlight: true },
            { id: "2", label: "2", x: 180, y: 130, highlight: true },
            { id: "3", label: "3", x: 290, y: 130, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "1*" },
            { from: "1", to: "2", label: "1*" },
            { from: "2", to: "3", label: "1*" },
          ],
        },
        state: [
          { label: "Edges used", value: "3 / 3" },
          { label: "Return", value: "3" },
        ],
        callout: "Expensive wells (0,2) and (0,3) are skipped automatically.",
      },
    ],
  },

  // 1192: Critical Connections in a Network
  1192: {
    leetcodeId: 1192,
    description:
      "There are n servers numbered 0 to n - 1 connected by undirected server-to-server connections. A critical connection (bridge) is a connection that, if removed, will make some servers unable to reach some other server. Return all critical connections in any order.",
    examples: [
      {
        input: "n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]",
        output: "[[1,3]]",
        explanation: "Edges (0,1), (1,2), (2,0) form a cycle, so only [1,3] disconnects the network if removed.",
      },
      {
        input: "n = 2, connections = [[0,1]]",
        output: "[[0,1]]",
        explanation: "Removing the single edge separates server 0 from server 1.",
      },
    ],
    constraints: [
      "2 <= n <= 10^5",
      "n - 1 <= connections.length <= 10^5",
      "No repeated connections and no self-loops; graph is connected.",
    ],
    analogy: {
      title: "Finding Single-Bridge Roads on an Island Chain",
      story:
        "If two towns are part of a loop of roads, closing one road still leaves a detour around the loop. A bridge is a road that belongs to no loop at all. During a DFS walk, each town records when it was first visited (disc) and the earliest timestamp reachable from its subtree via any detour (low). If a child town cannot reach back to or above its parent (low[child] > disc[parent]), that road is a critical bridge.",
      mapping: [
        { concept: "disc[u]", realWorld: "Timestamp when explorer first enters town u" },
        { concept: "low[v]", realWorld: "Earliest town reachable from v's subtree without reusing edge (u,v)" },
        { concept: "low[v] > disc[u]", realWorld: "No detour back to u or earlier -> road (u,v) is a bridge" },
      ],
    },
    simpleSolution: {
      title: "Simple Edge-Removal Connectivity Check",
      language: "python",
      timeComplexity: "O(E * (V + E))",
      spaceComplexity: "O(V + E)",
      intuition:
        "Temporarily skip each edge one at a time and run a DFS/BFS from node 0. If fewer than n nodes are visited, that skipped edge is a critical connection.",
      code: `from collections import defaultdict

def criticalConnections(n: int, connections: list[list[int]]) -> list[list[int]]:
    adj = defaultdict(list)
    for u, v in connections:
        adj[u].append(v)
        adj[v].append(u)

    bridges = []
    for bu, bv in connections:
        seen = {0}
        stack = [0]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if (u == bu and v == bv) or (u == bv and v == bu):
                    continue
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        if len(seen) < n:
            bridges.append([bu, bv])
    return bridges`,
    },
    optimalSolution: {
      title: "Optimal Tarjan's Bridge-Finding Algorithm (Single DFS)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Track discovery time disc[u] and lowest reachable discovery time low[u] in one DFS. After exploring child v, update low[u] = min(low[u], low[v]). If low[v] > disc[u], then (u, v) is a bridge.",
      code: `import sys
from collections import defaultdict

sys.setrecursionlimit(200000)

def criticalConnections(n: int, connections: list[list[int]]) -> list[list[int]]:
    adj = defaultdict(list)
    for u, v in connections:
        adj[u].append(v)
        adj[v].append(u)

    disc = [-1] * n
    low = [0] * n
    timer = 0
    bridges = []

    def dfs(u: int, parent: int) -> None:
        nonlocal timer
        disc[u] = low[u] = timer
        timer += 1

        for v in adj[u]:
            if v == parent:
                continue
            if disc[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append([u, v])
            else:
                low[u] = min(low[u], disc[v])

    dfs(0, -1)
    return bridges`,
    },
    diagramSteps: [
      {
        title: "Step 1: DFS visits 0 -> 1 -> 2",
        explanation:
          "Assign discovery times: disc[0]=0, disc[1]=1, disc[2]=2. Initially low equals disc.",
        graph: {
          label: "DFS tree 0 -> 1 -> 2",
          nodes: [
            { id: "0", label: "0 (0/0)", x: 70, y: 60, highlight: true },
            { id: "1", label: "1 (1/1)", x: 180, y: 60, highlight: true },
            { id: "2", label: "2 (2/2)", x: 125, y: 150, highlight: true },
            { id: "3", label: "3 (-)", x: 300, y: 60 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "1", to: "2" },
            { from: "2", to: "0", label: "back" },
            { from: "1", to: "3" },
          ],
        },
        state: [
          { label: "Format", value: "node (disc/low)" },
          { label: "Path", value: "0 -> 1 -> 2" },
        ],
        callout: "Node 2 sees already-visited neighbor 0 (not its parent).",
      },
      {
        title: "Step 2: Back-edge (2, 0) lowers low[2] and low[1] to 0",
        explanation:
          "low[2] becomes min(2, disc[0]) = 0. Returning to 1, low[1] becomes 0. Since low[2]=0 <= disc[1]=1, (1,2) is NOT a bridge.",
        graph: {
          label: "Cycle collapses low-links to 0",
          nodes: [
            { id: "0", label: "0 (0/0)", x: 70, y: 60 },
            { id: "1", label: "1 (1/0)", x: 180, y: 60, highlight: true },
            { id: "2", label: "2 (2/0)", x: 125, y: 150, highlight: true },
            { id: "3", label: "3 (-)", x: 300, y: 60 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "1", to: "2" },
            { from: "2", to: "0", label: "low->0" },
            { from: "1", to: "3" },
          ],
        },
        state: [
          { label: "low[2] <= disc[1]", value: "0 <= 1 (safe)" },
          { label: "bridges", value: "[]" },
        ],
        callout: "Any edge inside a cycle can reach an earlier node.",
      },
      {
        title: "Step 3: Explore 1 -> 3 and detect bridge [1, 3]",
        explanation:
          "Node 3 gets disc=3, low=3 with no back-edges. Returning to 1: low[3]=3 > disc[1]=1, so [1, 3] is a bridge!",
        graph: {
          label: "Bridge [1, 3] found",
          nodes: [
            { id: "0", label: "0 (0/0)", x: 70, y: 60 },
            { id: "1", label: "1 (1/0)", x: 180, y: 60, highlight: true },
            { id: "2", label: "2 (2/0)", x: 125, y: 150 },
            { id: "3", label: "3 (3/3)", x: 300, y: 60, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "1", to: "2" },
            { from: "2", to: "0" },
            { from: "1", to: "3", label: "BRIDGE" },
          ],
        },
        state: [
          { label: "Check", value: "low[3]=3 > disc[1]=1" },
          { label: "Return", value: "[[1, 3]]" },
        ],
        callout: "Single DFS pass finds all bridges in O(V + E) time.",
      },
    ],
  },

  // 1202: Smallest String With Swaps
  1202: {
    leetcodeId: 1202,
    description:
      "You are given a string s and an array of pairs of indices where pairs[i] = [a, b] indicates you can swap the characters at indices a and b any number of times. Return the lexicographically smallest string that s can be changed to after using the swaps.",
    examples: [
      {
        input: 's = "dcab", pairs = [[0,3],[1,2]]',
        output: '"bacd"',
        explanation: 'Swap s[0] and s[3] -> "bcad", then swap s[1] and s[2] -> "bacd".',
      },
      {
        input: 's = "dcab", pairs = [[0,3],[1,2],[0,2]]',
        output: '"abcd"',
        explanation: "All four indices form one connected component, so all characters can be sorted freely.",
      },
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "0 <= pairs.length <= 10^5",
      "s only contains lowercase English letters.",
    ],
    analogy: {
      title: "Shuffling Seats Within Connected Friend Circles",
      story:
        "If index 0 can swap with 3 and 3 can swap with 2, then characters at {0, 2, 3} can be rearranged into ANY permutation via repeated swaps—just like people in the same connected lounge can trade seats freely. People in separate disconnected lounges can never trade across rooms. So you group indices into connected components and sort the letters alphabetically within each group.",
      mapping: [
        { concept: "Swap pair [a, b]", realWorld: "Two seats that can trade occupants" },
        { concept: "Union-Find component", realWorld: "A group of seats that can freely rearrange among themselves" },
        { concept: "Sort chars per component", realWorld: "Placing the alphabetically earliest letters in the earliest seats" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Connected Components + Sorting",
      language: "python",
      timeComplexity: "O(E + V log V)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Build an adjacency list of swappable indices. Run DFS from each unvisited index to collect its connected component of indices, sort their characters, and place them back in index order.",
      code: `from collections import defaultdict

def smallestStringWithSwaps(s: str, pairs: list[list[int]]) -> str:
    n = len(s)
    adj = defaultdict(list)
    for a, b in pairs:
        adj[a].append(b)
        adj[b].append(a)

    visited = [False] * n
    res = list(s)

    for i in range(n):
        if visited[i]:
            continue
        comp = []
        stack = [i]
        visited[i] = True
        while stack:
            u = stack.pop()
            comp.append(u)
            for v in adj[u]:
                if not visited[v]:
                    visited[v] = True
                    stack.append(v)
        comp.sort()
        chars = sorted(s[idx] for idx in comp)
        for idx, ch in zip(comp, chars):
            res[idx] = ch

    return "".join(res)`,
    },
    optimalSolution: {
      title: "Optimal Union-Find (DSU) + Per-Component Sorting",
      language: "python",
      timeComplexity: "O((V + E) alpha(V) + V log V)",
      spaceComplexity: "O(V)",
      intuition:
        "Union every pair [a, b] in a DSU with path compression and union by rank. Group indices by their DSU root, sort the characters of each group, and fill them back into the sorted index slots.",
      code: `from collections import defaultdict

def smallestStringWithSwaps(s: str, pairs: list[list[int]]) -> str:
    n = len(s)
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in pairs:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb

    groups = defaultdict(list)
    for i in range(n):
        groups[find(i)].append(i)

    res = [""] * n
    for indices in groups.values():
        chars = sorted(s[i] for i in indices)
        for idx, ch in zip(indices, chars):
            res[idx] = ch

    return "".join(res)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start with s = 'dcab' and pairs [[0,3],[1,2]]",
        explanation:
          "Each index begins in its own DSU set: {0}, {1}, {2}, {3}.",
        array: {
          label: 's = "dcab"',
          cells: ["d", "c", "a", "b"],
          pointers: [
            { index: 0, label: "0" },
            { index: 1, label: "1" },
            { index: 2, label: "2" },
            { index: 3, label: "3" },
          ],
        },
        state: [
          { label: "pairs", value: "[[0,3], [1,2]]" },
          { label: "Components", value: "{0}, {1}, {2}, {3}" },
        ],
        callout: "Swaps are transitive: connected indices can reach any permutation.",
      },
      {
        title: "Step 2: Union pairs into connected components",
        explanation:
          "Union(0, 3) merges {0, 3} with chars ['d','b']. Union(1, 2) merges {1, 2} with chars ['c','a'].",
        array: {
          label: "Component IDs per index",
          cells: ["G0:d", "G1:c", "G1:a", "G0:b"],
          highlights: [0, 3],
        },
        state: [
          { label: "Group 0", value: "indices [0, 3], chars ['d', 'b']" },
          { label: "Group 1", value: "indices [1, 2], chars ['c', 'a']" },
        ],
        callout: "Because we iterate i from 0..n-1, indices in each group are already sorted.",
      },
      {
        title: "Step 3: Sort characters within each group and write back",
        explanation:
          "Group 0 sorts to ['b','d'] at [0,3]; Group 1 sorts to ['a','c'] at [1,2] -> result 'bacd'.",
        array: {
          label: 'Result = "bacd"',
          cells: ["b", "a", "c", "d"],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "Group 0", value: "0->'b', 3->'d'" },
          { label: "Group 1", value: "1->'a', 2->'c'" },
          { label: "Return", value: '"bacd"' },
        ],
        callout: "Lexicographically smallest string achieved in O(n log n).",
      },
    ],
  },

  // 1203: Sort Items by Groups Respecting Dependencies
  1203: {
    leetcodeId: 1203,
    description:
      "There are n items each belonging to zero or one of m groups (group[i] == -1 means ungrouped). Each item i must come after all items in beforeItems[i]. Return a sorted list of all n items such that items in the same group are adjacent and all dependencies are respected, or [] if no valid order exists.",
    examples: [
      {
        input: "n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]",
        output: "[6,3,4,1,5,2,0,7]",
        explanation: "Group 0 items [6,3,4] stay contiguous, Group 1 items [5,2] stay contiguous, and all beforeItems dependencies hold.",
      },
      {
        input: "n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3],[],[4],[]]",
        output: "[]",
        explanation: "Items 3 -> 4 -> 6 -> 3 form a dependency cycle, so no valid ordering exists.",
      },
    ],
    constraints: [
      "1 <= m <= n <= 3 * 10^4",
      "group.length == beforeItems.length == n",
      "-1 <= group[i] <= m - 1",
    ],
    analogy: {
      title: "Scheduling University Departments and Their Courses",
      story:
        "Suppose every department must run all of its courses in one uninterrupted block, and some courses have prerequisites inside the same department or in another department. You solve this in two levels: first topologically sort the departments (if Course A in Dept X precedes Course B in Dept Y, then Dept X must precede Dept Y), and also topologically sort all individual courses. Then bucket the sorted courses by department and concatenate the buckets in department order!",
      mapping: [
        { concept: "Assign unique group ID to -1 items", realWorld: "Giving each independent course its own solo department" },
        { concept: "Group-level Topological Sort", realWorld: "Deciding the order in which departments run" },
        { concept: "Item-level Topological Sort", realWorld: "Ordering courses within each department without breaking prerequisites" },
      ],
    },
    simpleSolution: {
      title: "Simple Two-Level DFS Topological Sort",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Give each -1 item a unique new group ID. Build both an item dependency graph and a group dependency graph. Run DFS cycle-detecting topological sort on both, then place sorted items into their groups and emit groups in topological order.",
      code: `from collections import defaultdict

def sortItems(n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:
    gid = m
    for i in range(n):
        if group[i] == -1:
            group[i] = gid
            gid += 1

    item_adj = defaultdict(list)
    group_adj = defaultdict(set)
    for v in range(n):
        for u in beforeItems[v]:
            item_adj[u].append(v)
            if group[u] != group[v]:
                group_adj[group[u]].add(group[v])

    def topo_dfs(nodes: int, adj) -> list[int]:
        state = [0] * nodes
        order = []
        for start in range(nodes):
            if state[start] != 0:
                continue
            stack = [(start, 0)]
            while stack:
                u, phase = stack.pop()
                if phase == 1:
                    state[u] = 2
                    order.append(u)
                    continue
                if state[u] == 2:
                    continue
                state[u] = 1
                stack.append((u, 1))
                for nxt in adj[u]:
                    if state[nxt] == 1:
                        return []
                    if state[nxt] == 0:
                        stack.append((nxt, 0))
        return order[::-1]

    item_order = topo_dfs(n, item_adj)
    group_order = topo_dfs(gid, group_adj)
    if not item_order or not group_order:
        return []

    buckets = defaultdict(list)
    for item in item_order:
        buckets[group[item]].append(item)
    return [item for g in group_order for item in buckets[g]]`,
    },
    optimalSolution: {
      title: "Optimal Dual Kahn's Algorithm (BFS Topological Sort)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Assign solo group IDs to ungrouped items. Build item and group graphs with indegree arrays. Run Kahn's BFS on both graphs; if either detects a cycle (output shorter than node count), return []. Otherwise group sorted items by group ID and stitch in group order.",
      code: `from collections import defaultdict, deque

def sortItems(n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:
    gid = m
    for i in range(n):
        if group[i] == -1:
            group[i] = gid
            gid += 1

    item_adj = [[] for _ in range(n)]
    item_indeg = [0] * n
    group_adj = [[] for _ in range(gid)]
    group_indeg = [0] * gid

    for v in range(n):
        for u in beforeItems[v]:
            item_adj[u].append(v)
            item_indeg[v] += 1
            if group[u] != group[v]:
                group_adj[group[u]].append(group[v])
                group_indeg[group[v]] += 1

    def kahn(adj: list[list[int]], indeg: list[int]) -> list[int]:
        q = deque(i for i, d in enumerate(indeg) if d == 0)
        order = []
        while q:
            u = q.popleft()
            order.append(u)
            for nxt in adj[u]:
                indeg[nxt] -= 1
                if indeg[nxt] == 0:
                    q.append(nxt)
        return order if len(order) == len(indeg) else []

    item_order = kahn(item_adj, item_indeg)
    group_order = kahn(group_adj, group_indeg)
    if not item_order or not group_order:
        return []

    buckets = defaultdict(list)
    for item in item_order:
        buckets[group[item]].append(item)

    return [item for g in group_order for item in buckets[g]]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Assign solo groups to ungrouped (-1) items",
        explanation:
          "Suppose 4 items have groups [0, 0, 1, -1]. Give item 3 its own group ID 2 so every item has a group.",
        array: {
          label: "Normalized group[]",
          cells: ["i0:G0", "i1:G0", "i2:G1", "i3:G2"],
          highlights: [3],
        },
        state: [
          { label: "Total groups", value: "3 (G0, G1, G2)" },
          { label: "Dependencies", value: "0->1, 1->2, 2->3" },
        ],
        callout: "Solo groups prevent ungrouped items from being forced together.",
      },
      {
        title: "Step 2: Build and topologically sort the Group DAG",
        explanation:
          "Cross-group edges 1->2 and 2->3 induce group edges G0 -> G1 -> G2. Kahn's gives group order [G0, G1, G2].",
        graph: {
          label: "Group Dependency DAG",
          nodes: [
            { id: "G0", label: "G0 {0,1}", x: 60, y: 80, highlight: true },
            { id: "G1", label: "G1 {2}", x: 180, y: 80, highlight: true },
            { id: "G2", label: "G2 {3}", x: 300, y: 80, highlight: true },
          ],
          edges: [
            { from: "G0", to: "G1", directed: true },
            { from: "G1", to: "G2", directed: true },
          ],
        },
        state: [
          { label: "group_order", value: "[G0, G1, G2]" },
          { label: "Cycle?", value: "No" },
        ],
        callout: "A cycle between groups makes contiguous grouping impossible.",
      },
      {
        title: "Step 3: Sort items, bucket by group, and concatenate",
        explanation:
          "Item Kahn's gives [0, 1, 2, 3]. Buckets: G0=[0,1], G1=[2], G2=[3]. Stitching in group_order yields [0, 1, 2, 3].",
        array: {
          label: "Final contiguous & valid order",
          cells: ["0 (G0)", "1 (G0)", "2 (G1)", "3 (G2)"],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "Buckets", value: "G0:[0,1], G1:[2], G2:[3]" },
          { label: "Return", value: "[0, 1, 2, 3]" },
        ],
        callout: "Two linear Kahn passes solve both constraints in O(V + E).",
      },
    ],
  },

  // 1254: Number of Closed Islands
  1254: {
    leetcodeId: 1254,
    description:
      "Given a 2D binary grid where 0 represents land and 1 represents water, an island is a maximal 4-directionally connected group of 0s. A closed island is an island completely surrounded by 1s (i.e., none of its land cells touch the boundary of the grid). Return the number of closed islands.",
    examples: [
      {
        input: "grid = [[1,1,1,1,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,0,1],[1,1,1,1,1]]",
        output: "1",
        explanation: "The ring of 0s inside the outer 1-border is completely surrounded by water, forming 1 closed island.",
      },
      {
        input: "grid = [[0,0,1,0,0],[0,1,0,1,0],[0,1,1,1,0]]",
        output: "1",
        explanation: "Only the center 0 at (1,2) does not touch the grid border.",
      },
    ],
    constraints: [
      "1 <= grid.length, grid[0].length <= 100",
      "grid[i][j] is either 0 (land) or 1 (water).",
    ],
    analogy: {
      title: "Flooding Coastal Land Before Counting Inland Lakes",
      story:
        "Imagine rising ocean tides flooding the map from all four edges. Any land touching the border—and any land connected to it—gets submerged into water. Whatever islands remain dry in the interior must be completely walled off from the border, so you simply count each remaining dry landmass.",
      mapping: [
        { concept: "0 = land, 1 = water", realWorld: "Dry land cells vs. surrounding water" },
        { concept: "Border flood-fill", realWorld: "Ocean tide submerging all border-touching land" },
        { concept: "Interior DFS count", realWorld: "Counting each remaining completely enclosed island" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Checking Boundary Contact Per Island",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "For every unvisited 0, explore the entire connected component (never short-circuiting early!) and track whether any cell in the component lies on the grid border. Increment the count only if none touched the border.",
      code: `def closedIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def dfs(r: int, c: int) -> bool:
        stack = [(r, c)]
        grid[r][c] = 1
        closed = True
        while stack:
            cr, cc = stack.pop()
            if cr == 0 or cr == rows - 1 or cc == 0 or cc == cols - 1:
                closed = False
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = cr + dr, cc + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                    grid[nr][nc] = 1
                    stack.append((nr, nc))
        return closed

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0 and dfs(r, c):
                count += 1
    return count`,
    },
    optimalSolution: {
      title: "Optimal Border Flood-Fill + Interior Island Count",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "First flood-fill all 0s connected to the four borders and turn them into 1s. Then every 0 left in the interior is guaranteed to belong to a closed island—count components cleanly.",
      code: `def closedIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def sink(r: int, c: int) -> None:
        stack = [(r, c)]
        grid[r][c] = 1
        while stack:
            cr, cc = stack.pop()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = cr + dr, cc + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                    grid[nr][nc] = 1
                    stack.append((nr, nc))

    for r in range(rows):
        for c in (0, cols - 1):
            if grid[r][c] == 0:
                sink(r, c)
    for c in range(cols):
        for r in (0, rows - 1):
            if grid[r][c] == 0:
                sink(r, c)

    closed = 0
    for r in range(1, rows - 1):
        for c in range(1, cols - 1):
            if grid[r][c] == 0:
                sink(r, c)
                closed += 1
    return closed`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initial grid (0 = land, 1 = water)",
        explanation:
          "Notice the top-left 0 touches the border, while the center 0 at (1,2) is surrounded by 1s.",
        grid: {
          label: "Initial Grid",
          rows: [
            [0, 1, 1, 1],
            [0, 1, 0, 1],
            [1, 1, 1, 1],
          ],
          highlights: [[0, 0], [1, 0], [1, 2]],
          legend: [
            { symbol: "0", meaning: "Land" },
            { symbol: "1", meaning: "Water" },
          ],
        },
        state: [
          { label: "Border 0s", value: "(0,0), (1,0)" },
          { label: "Closed count", value: "0" },
        ],
        callout: "Never count an island that leaks out to the grid edge.",
      },
      {
        title: "Step 2: Flood-fill border-connected land to water",
        explanation:
          "Start DFS from border land (0,0), turning (0,0) and (1,0) into 1s.",
        grid: {
          label: "After Border Flood-Fill",
          rows: [
            [1, 1, 1, 1],
            [1, 1, 0, 1],
            [1, 1, 1, 1],
          ],
          highlights: [[0, 0], [1, 0]],
        },
        state: [
          { label: "Sunk cells", value: "(0,0), (1,0)" },
          { label: "Remaining land", value: "(1,2)" },
        ],
        callout: "All open islands are eliminated before counting begins.",
      },
      {
        title: "Step 3: Count remaining interior islands",
        explanation:
          "Scan interior cells: find 0 at (1,2), sink it, and increment closed = 1. Done!",
        grid: {
          label: "Interior Scan Complete",
          rows: [
            [1, 1, 1, 1],
            [1, 1, 1, 1],
            [1, 1, 1, 1],
          ],
          active: [1, 2],
          highlights: [[1, 2]],
        },
        state: [
          { label: "Closed islands", value: "1" },
          { label: "Return", value: "1" },
        ],
        callout: "Every cell is visited at most once -> O(m * n) time.",
      },
    ],
  },

  // 1268: Search Suggestions System
  1268: {
    leetcodeId: 1268,
    description:
      "You are given an array of strings products and a string searchWord. Design a system that suggests at most three product names from products after each character of searchWord is typed. Suggested products should share a common prefix with searchWord and be returned in lexicographical order.",
    examples: [
      {
        input: 'products = ["mobile","mouse","moneypot","monitor","mousepad"], searchWord = "mouse"',
        output: '[["mobile","moneypot","monitor"],["mobile","moneypot","monitor"],["mouse","mousepad"],["mouse","mousepad"],["mouse","mousepad"]]',
        explanation: 'After "m" and "mo", the first 3 lexicographical matches are mobile, moneypot, monitor; after "mou", "mous", "mouse", only mouse and mousepad match.',
      },
      {
        input: 'products = ["havana"], searchWord = "havana"',
        output: '[["havana"],["havana"],["havana"],["havana"],["havana"],["havana"]]',
        explanation: "Every prefix matches the single product havana.",
      },
    ],
    constraints: [
      "1 <= products.length <= 1000",
      "1 <= products[i].length <= 3000, sum of lengths <= 2 * 10^4",
      "1 <= searchWord.length <= 1000, lowercase English letters only.",
    ],
    analogy: {
      title: "Flipping to the First Matching Page in a Phonebook",
      story:
        "If a catalog is sorted alphabetically, all products starting with 'mou' sit right next to each other in one contiguous block! As you type each letter, you can either narrow two bookmarks (left and right) around the matching block, or jump straight to the first entry >= prefix via binary search and read the next 3 entries.",
      mapping: [
        { concept: "Sort products", realWorld: "Alphabetizing the catalog so prefix matches are contiguous" },
        { concept: "Two pointers [L..R]", realWorld: "Shrinking bookmarks around entries matching the typed prefix" },
        { concept: "Take up to 3 from L", realWorld: "Showing the top 3 alphabetical suggestions" },
      ],
    },
    simpleSolution: {
      title: "Simple Sort + Prefix Filter Per Keystroke",
      language: "python",
      timeComplexity: "O(N log N + M * N * L)",
      spaceComplexity: "O(1) extra",
      intuition:
        "Sort products once. For each prefix of searchWord, scan the sorted products and collect the first 3 that start with the prefix.",
      code: `def suggestedProducts(products: list[str], searchWord: str) -> list[list[str]]:
    products.sort()
    res = []
    prefix = ""
    for ch in searchWord:
        prefix += ch
        matches = []
        for p in products:
            if p.startswith(prefix):
                matches.append(p)
                if len(matches) == 3:
                    break
        res.append(matches)
    return res`,
    },
    optimalSolution: {
      title: "Optimal Sort + Shrinking Two Pointers (or Trie)",
      language: "python",
      timeComplexity: "O(N log N * L + N + M)",
      spaceComplexity: "O(1) extra",
      intuition:
        "After sorting products, the matching range for each longer prefix can only shrink. Advance left while products[left] doesn't match the i-th char, and retreat right similarly; then take up to 3 items starting at left.",
      code: `def suggestedProducts(products: list[str], searchWord: str) -> list[list[str]]:
    products.sort()
    res = []
    left, right = 0, len(products) - 1

    for i, ch in enumerate(searchWord):
        while left <= right and (len(products[left]) <= i or products[left][i] != ch):
            left += 1
        while left <= right and (len(products[right]) <= i or products[right][i] != ch):
            right -= 1

        count = min(3, right - left + 1)
        res.append([products[left + k] for k in range(count)])

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort products alphabetically",
        explanation:
          "Sorting groups all shared prefixes together: [mobile, moneypot, monitor, mouse, mousepad].",
        array: {
          label: "Sorted products",
          cells: ["mobile", "moneypot", "monitor", "mouse", "mousepad"],
          window: [0, 4],
          pointers: [
            { index: 0, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Typed", value: '""' },
          { label: "Window", value: "[0..4]" },
        ],
        callout: "Every prefix match now forms a single contiguous slice.",
      },
      {
        title: 'Step 2: Type "m" then "o" (i = 0, 1)',
        explanation:
          'All 5 products start with "mo", so L=0 and R=4 stay put. Emit first 3: [mobile, moneypot, monitor].',
        array: {
          label: 'Prefix = "mo"',
          cells: ["mobile", "moneypot", "monitor", "mouse", "mousepad"],
          window: [0, 4],
          highlights: [0, 1, 2],
          pointers: [
            { index: 0, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Typed", value: '"mo"' },
          { label: "Top 3", value: "[mobile, moneypot, monitor]" },
        ],
        callout: "We never scan past L + 2 to build the suggestion list.",
      },
      {
        title: 'Step 3: Type "u" (i = 2) -> L advances to 3',
        explanation:
          'mobile ("b"), moneypot ("n"), monitor ("n") fail index 2 == "u". L jumps to 3 ("mouse"). Window shrinks to [3..4].',
        array: {
          label: 'Prefix = "mou"',
          cells: ["mobile", "moneypot", "monitor", "mouse", "mousepad"],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Typed", value: '"mou"' },
          { label: "Suggestions", value: "[mouse, mousepad]" },
        ],
        callout: "L only moves right and R only moves left -> O(N) total pointer motion.",
      },
    ],
  },

  // 1283: Find the Smallest Divisor Given a Threshold
  1283: {
    leetcodeId: 1283,
    description:
      "Given an array of integers nums and an integer threshold, choose a positive integer divisor, divide every element of nums by it, and sum the results where each division is rounded up to the nearest integer. Find the smallest divisor such that the sum is less than or equal to threshold.",
    examples: [
      {
        input: "nums = [1,2,5,9], threshold = 6",
        output: "5",
        explanation: "Divisor 4 gives ceil(1/4)+ceil(2/4)+ceil(5/4)+ceil(9/4) = 1+1+2+3 = 7 > 6. Divisor 5 gives 1+1+1+2 = 5 <= 6.",
      },
      {
        input: "nums = [44,22,33,11,1], threshold = 5",
        output: "44",
        explanation: "With threshold equal to len(nums), every element must divide to 1, so divisor must be max(nums) = 44.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 5 * 10^4",
      "1 <= nums[i] <= 10^6",
      "nums.length <= threshold <= 10^6",
    ],
    analogy: {
      title: "Choosing the Smallest Truck Size to Meet a Trip Limit",
      story:
        "Each number in nums is a pile of cargo, and you must haul each pile separately using trucks of capacity d (so a pile of size x takes ceil(x/d) trips). Bigger trucks always need fewer or equal total trips—a monotonic property! Instead of testing capacities 1, 2, 3... one by one, you binary search the smallest capacity that keeps total trips within the threshold.",
      mapping: [
        { concept: "Divisor d", realWorld: "Truck carrying capacity" },
        { concept: "sum((x + d - 1) // d)", realWorld: "Total number of trips across all piles" },
        { concept: "Binary search on [1, max(nums)]", realWorld: "Halving the capacity range until finding the minimum feasible truck" },
      ],
    },
    simpleSolution: {
      title: "Simple Linear Search Over Divisors",
      language: "python",
      timeComplexity: "O(N * max(nums))",
      spaceComplexity: "O(1)",
      intuition:
        "Try d = 1, 2, 3, ... up to max(nums) and return the first divisor whose ceiling-division sum is <= threshold.",
      code: `def smallestDivisor(nums: list[int], threshold: int) -> int:
    for d in range(1, max(nums) + 1):
        total = sum((x + d - 1) // d for x in nums)
        if total <= threshold:
            return d
    return max(nums)`,
    },
    optimalSolution: {
      title: "Optimal Binary Search on Answer",
      language: "python",
      timeComplexity: "O(N log(max(nums)))",
      spaceComplexity: "O(1)",
      intuition:
        "The ceiling sum is monotonically non-increasing as divisor d grows. Binary search d in [1, max(nums)] for the leftmost feasible divisor where sum((x + d - 1) // d) <= threshold.",
      code: `def smallestDivisor(nums: list[int], threshold: int) -> int:
    lo, hi = 1, max(nums)

    while lo < hi:
        mid = (lo + hi) // 2
        total = sum((x + mid - 1) // mid for x in nums)
        if total <= threshold:
            hi = mid
        else:
            lo = mid + 1

    return lo`,
    },
    diagramSteps: [
      {
        title: "Step 1: Search space d in [1..9] for nums=[1,2,5,9], threshold=6",
        explanation:
          "Test midpoint mid = 5: ceil(1/5)+ceil(2/5)+ceil(5/5)+ceil(9/5) = 1+1+1+2 = 5 <= 6 (feasible).",
        array: {
          label: "Divisor search range [1..9]",
          cells: [1, 2, 3, 4, 5, 6, 7, 8, 9],
          window: [0, 8],
          highlights: [4],
          pointers: [
            { index: 0, label: "lo" },
            { index: 4, label: "mid=5" },
            { index: 8, label: "hi" },
          ],
        },
        state: [
          { label: "mid", value: "5" },
          { label: "ceil sum", value: "5 <= 6 (valid)" },
          { label: "Action", value: "hi = 5" },
        ],
        callout: "5 works, so discard [6..9] and look for an even smaller divisor.",
      },
      {
        title: "Step 2: Test mid = 3 in [1..5]",
        explanation:
          "For d = 3: 1 + 1 + 2 + 3 = 7 > 6 (too large). Must increase divisor -> lo = 4.",
        array: {
          label: "Narrowed range [1..5]",
          cells: [1, 2, 3, 4, 5, 6, 7, 8, 9],
          window: [0, 4],
          highlights: [2],
          pointers: [
            { index: 0, label: "lo" },
            { index: 2, label: "mid=3" },
            { index: 4, label: "hi" },
          ],
        },
        state: [
          { label: "mid", value: "3" },
          { label: "ceil sum", value: "7 > 6 (invalid)" },
          { label: "Action", value: "lo = 4" },
        ],
        callout: "Divisor 3 is too small; everything <= 3 is also invalid.",
      },
      {
        title: "Step 3: Test mid = 4 in [4..5] -> converge on 5",
        explanation:
          "For d = 4: 1 + 1 + 2 + 3 = 7 > 6 (invalid) -> lo = 5. Now lo == hi == 5 -> return 5.",
        array: {
          label: "Converged at d = 5",
          cells: [1, 2, 3, 4, 5, 6, 7, 8, 9],
          window: [4, 4],
          highlights: [4],
          pointers: [{ index: 4, label: "lo=hi=5" }],
        },
        state: [
          { label: "mid=4 sum", value: "7 > 6" },
          { label: "Return", value: "5" },
        ],
        callout: "Integer ceiling trick (x + d - 1) // d avoids floating-point inaccuracy.",
      },
    ],
  },

  // 1293: Shortest Path in a Grid with Obstacles Elimination
  1293: {
    leetcodeId: 1293,
    description:
      "You are given an m x n integer matrix grid where each cell is either 0 (empty) or 1 (obstacle). You can move up, down, left, or right from and to an empty cell in one step. Return the minimum number of steps to walk from the upper-left corner (0, 0) to the lower-right corner (m - 1, n - 1) given that you can eliminate at most k obstacles, or -1 if impossible.",
    examples: [
      {
        input: "grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1",
        output: "6",
        explanation: "Eliminating the obstacle at (3,2) yields a shortest path of length 6.",
      },
      {
        input: "grid = [[0,1,1],[1,1,1],[1,0,0]], k = 1",
        output: "-1",
        explanation: "At least 2 obstacles must be removed to reach (2,2), but k = 1.",
      },
    ],
    constraints: [
      "1 <= m, n <= 40",
      "1 <= k <= m * n",
      "grid[0][0] == grid[m - 1][n - 1] == 0",
    ],
    analogy: {
      title: "Exploring a Maze With a Limited Supply of Dynamite",
      story:
        "Normally BFS marks a room as visited the first time you enter it. Here, arriving at a room with 2 sticks of dynamite left is strictly better than arriving later with only 1 stick—because extra dynamite might let you blast through a wall ahead! So each cell remembers the maximum dynamite remaining upon arrival, and you only re-enter a cell if you arrive with strictly more dynamite than before.",
      mapping: [
        { concept: "State (r, c, rem_k)", realWorld: "Position in maze plus remaining dynamite sticks" },
        { concept: "best_k[r][c]", realWorld: "Most dynamite anyone has arrived at room (r, c) with so far" },
        { concept: "k >= m + n - 2 shortcut", realWorld: "Enough dynamite to blast straight along Manhattan path" },
      ],
    },
    simpleSolution: {
      title: "Simple 3D-State BFS (r, c, rem_k)",
      language: "python",
      timeComplexity: "O(m * n * k)",
      spaceComplexity: "O(m * n * k)",
      intuition:
        "Run standard unweighted BFS over states (r, c, rem_k). Whenever stepping into a 1, decrement rem_k (skip if < 0). Track visited 3-tuples to avoid revisiting identical states.",
      code: `from collections import deque

def shortestPath(grid: list[list[int]], k: int) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque([(0, 0, k, 0)])
    visited = {(0, 0, k)}

    while q:
        r, c, rem, steps = q.popleft()
        if r == rows - 1 and c == cols - 1:
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                nrem = rem - grid[nr][nc]
                if nrem >= 0 and (nr, nc, nrem) not in visited:
                    visited.add((nr, nc, nrem))
                    q.append((nr, nc, nrem, steps + 1))

    return -1`,
    },
    optimalSolution: {
      title: "Optimal Pruned BFS (Manhattan Shortcut + Max-Remaining-k Table)",
      language: "python",
      timeComplexity: "O(m * n * min(k, m + n))",
      spaceComplexity: "O(m * n)",
      intuition:
        "If k >= m + n - 2, you can walk directly in m + n - 2 steps. Otherwise run BFS storing only best_k[r][c] (highest remaining k seen at (r,c)); since BFS visits in non-decreasing step order, any later arrival with <= best_k[r][c] is strictly dominated and pruned.",
      code: `from collections import deque

def shortestPath(grid: list[list[int]], k: int) -> int:
    rows, cols = len(grid), len(grid[0])
    if k >= rows + cols - 2:
        return rows + cols - 2

    best_k = [[-1] * cols for _ in range(rows)]
    best_k[0][0] = k
    q = deque([(0, 0, k, 0)])

    while q:
        r, c, rem, steps = q.popleft()
        if r == rows - 1 and c == cols - 1:
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                nrem = rem - grid[nr][nc]
                if nrem > best_k[nr][nc]:
                    best_k[nr][nc] = nrem
                    q.append((nr, nc, nrem, steps + 1))

    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at (0,0) with k = 1 on 3x3 grid",
        explanation:
          "Manhattan shortcut fails (k=1 < 4). Seed BFS with (0,0,rem=1,steps=0).",
        grid: {
          label: "Grid (0=open, 1=wall), k=1",
          rows: [
            ["S", 1, 0],
            [0, 1, 0],
            [0, 0, "E"],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
        },
        state: [
          { label: "Queue", value: "[(0,0,k=1,d=0)]" },
          { label: "Target", value: "(2,2)" },
        ],
        callout: "BFS guarantees the first arrival at (2,2) has minimum steps.",
      },
      {
        title: "Step 2: Step 1 expands to (1,0) freely and blasts (0,1)",
        explanation:
          "Moving down to (1,0) keeps k=1. Moving right into wall (0,1) spends 1 dynamite -> k=0.",
        grid: {
          label: "After step 1",
          rows: [
            ["S", "1*", 0],
            ["0*", 1, 0],
            [0, 0, "E"],
          ],
          highlights: [[0, 1], [1, 0]],
        },
        state: [
          { label: "Queue", value: "[(1,0,k=1,d=1), (0,1,k=0,d=1)]" },
          { label: "best_k[0][1]", value: "0" },
        ],
        callout: "Both paths advance simultaneously in BFS level 1.",
      },
      {
        title: "Step 3: Reach (2,2) in 4 steps via either clear or blasted route",
        explanation:
          "Path (0,0)->(1,0)->(2,0)->(2,1)->(2,2) takes 4 steps (k=1 left), matching Manhattan distance 4 -> return 4.",
        grid: {
          label: "Shortest path = 4 steps",
          rows: [
            ["*", 1, 0],
            ["*", 1, 0],
            ["*", "*", "E*"],
          ],
          active: [2, 2],
          highlights: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]],
        },
        state: [
          { label: "Arrived", value: "(2,2) at steps=4" },
          { label: "Return", value: "4" },
        ],
        callout: "best_k pruning eliminates dominated states without a 3D set.",
      },
    ],
  },

  // 1319: Number of Operations to Make Network Connected
  1319: {
    leetcodeId: 1319,
    description:
      "There are n computers numbered 0 to n - 1 connected by ethernet cables connections[i] = [ai, bi]. You can extract any redundant cable and reconnect it between any two disconnected computers. Return the minimum number of operations required to make all computers connected, or -1 if it is not possible.",
    examples: [
      {
        input: "n = 4, connections = [[0,1],[0,2],[1,2]]",
        output: "1",
        explanation: "Remove the redundant cable between 1 and 2 and connect 1 to isolated computer 3.",
      },
      {
        input: "n = 6, connections = [[0,1],[0,2],[0,3],[1,2]]",
        output: "-1",
        explanation: "Connecting 6 computers requires at least 5 cables, but only 4 exist.",
      },
    ],
    constraints: [
      "1 <= n <= 10^5",
      "1 <= connections.length <= min(n*(n-1)/2, 10^5)",
      "No repeated connections and no self-loops.",
    ],
    analogy: {
      title: "Linking Island Clusters Using Spare Bridges",
      story:
        "To connect n islands into one unified archipelago, you always need at least n - 1 bridges total. If you have fewer than n - 1 bridges, it's impossible. Otherwise, if the existing bridges form C separate island clusters, you need exactly C - 1 spare bridges to link them together—and because total bridges >= n - 1, there are guaranteed to be enough redundant loop bridges to relocate!",
      mapping: [
        { concept: "len(connections) < n - 1", realWorld: "Too few total cables to ever form a spanning tree" },
        { concept: "Connected components C", realWorld: "Number of separate computer clusters" },
        { concept: "Answer = C - 1", realWorld: "Exact number of relocated cables needed to merge C clusters" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Component Counting",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "First check if len(connections) < n - 1; if so return -1. Otherwise build an adjacency list and count connected components C via DFS; return C - 1.",
      code: `from collections import defaultdict

def makeConnected(n: int, connections: list[list[int]]) -> int:
    if len(connections) < n - 1:
        return -1

    adj = defaultdict(list)
    for u, v in connections:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * n
    components = 0
    for i in range(n):
        if not visited[i]:
            components += 1
            stack = [i]
            visited[i] = True
            while stack:
                u = stack.pop()
                for v in adj[u]:
                    if not visited[v]:
                        visited[v] = True
                        stack.append(v)

    return components - 1`,
    },
    optimalSolution: {
      title: "Optimal Union-Find (DSU) Component Counter",
      language: "python",
      timeComplexity: "O(V + E * alpha(V))",
      spaceComplexity: "O(V)",
      intuition:
        "Avoid building an adjacency list. If len(connections) < n - 1 return -1. Start with components = n and decrement by 1 for each union that merges two distinct roots. Return components - 1.",
      code: `def makeConnected(n: int, connections: list[list[int]]) -> int:
    if len(connections) < n - 1:
        return -1

    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    components = n
    for u, v in connections:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            components -= 1

    return components - 1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Verify cable count >= n - 1",
        explanation:
          "For n = 4 and connections = [[0,1],[0,2],[1,2]], we have 3 cables >= 4 - 1 = 3, so a solution exists.",
        graph: {
          label: "Initial network (n=4, 3 cables)",
          nodes: [
            { id: "0", label: "0", x: 90, y: 40 },
            { id: "1", label: "1", x: 50, y: 130 },
            { id: "2", label: "2", x: 140, y: 130 },
            { id: "3", label: "3", x: 270, y: 85, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "1", to: "2", label: "redundant" },
          ],
        },
        state: [
          { label: "Cables", value: "3 >= 3 (feasible)" },
          { label: "components", value: "4" },
        ],
        callout: "Enough cables exist to span all 4 computers.",
      },
      {
        title: "Step 2: Union all existing cables",
        explanation:
          "Union(0,1) -> C=3. Union(0,2) -> C=2. Union(1,2) finds same root (redundant loop cable) -> C stays 2.",
        graph: {
          label: "2 Connected Components: {0,1,2} and {3}",
          nodes: [
            { id: "0", label: "0", x: 90, y: 40, highlight: true },
            { id: "1", label: "1", x: 50, y: 130, highlight: true },
            { id: "2", label: "2", x: 140, y: 130, highlight: true },
            { id: "3", label: "3", x: 270, y: 85 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "1", to: "2", label: "spare" },
          ],
        },
        state: [
          { label: "Components", value: "2 ({0,1,2}, {3})" },
          { label: "Redundant cables", value: "1" },
        ],
        callout: "Every extra cable in a cycle can be moved without breaking its component.",
      },
      {
        title: "Step 3: Return components - 1 = 1",
        explanation:
          "Moving the spare cable (1,2) to (2,3) connects all 4 computers in 1 operation.",
        graph: {
          label: "Connected Network (1 move)",
          nodes: [
            { id: "0", label: "0", x: 90, y: 40, highlight: true },
            { id: "1", label: "1", x: 50, y: 130, highlight: true },
            { id: "2", label: "2", x: 140, y: 130, highlight: true },
            { id: "3", label: "3", x: 270, y: 85, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "2", to: "3", label: "moved" },
          ],
        },
        state: [
          { label: "Operations", value: "2 - 1 = 1" },
          { label: "Return", value: "1" },
        ],
        callout: "DSU counts components in O(V + E * alpha(V)) with O(V) memory.",
      },
    ],
  },

  // 1334: Find the City With the Smallest Number of Neighbors at a Threshold Distance
  1334: {
    leetcodeId: 1334,
    description:
      "There are n cities numbered 0 to n - 1 connected by bidirectional weighted edges edges[i] = [from_i, to_i, weight_i]. Return the city with the smallest number of other cities reachable through some path whose total distance is at most distanceThreshold. If multiple cities tie, return the city with the greatest number.",
    examples: [
      {
        input: "n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4",
        output: "3",
        explanation: "City 0 reaches {1,2} (2 cities) and City 3 reaches {1,2} (2 cities). Tie-breaker picks the greater ID: 3.",
      },
      {
        input: "n = 5, edges = [[0,1,2],[0,4,8],[1,2,3],[1,4,2],[2,3,1],[3,4,1]], distanceThreshold = 2",
        output: "0",
        explanation: "City 0 only reaches {1} (1 city), fewer than every other city.",
      },
    ],
    constraints: [
      "2 <= n <= 100",
      "1 <= edges.length <= n * (n - 1) / 2",
      "1 <= weight_i, distanceThreshold <= 10^4",
    ],
    analogy: {
      title: "Choosing the Quietest Town Within a 4-Mile Driving Radius",
      story:
        "You want to find the town with the fewest neighboring towns within a 4-mile drive. First build a complete mileage chart between every pair of towns by checking whether routing through an intermediate town k makes any trip shorter (Floyd-Warshall). Then count how many entries in each town's row are <= 4 miles, breaking ties in favor of the higher town number.",
      mapping: [
        { concept: "dist[i][j]", realWorld: "Shortest driving distance from town i to town j" },
        { concept: "Intermediate hub k", realWorld: "Checking if driving i -> k -> j beats the current best route" },
        { concept: "count <= best_count", realWorld: "Updating answer on <= so larger city IDs win ties automatically" },
      ],
    },
    simpleSolution: {
      title: "Simple All-Pairs Floyd-Warshall",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Since n <= 100, compute all-pairs shortest paths with 3 nested loops (k, i, j). Then count reachable cities within distanceThreshold for each city i and pick the minimum (breaking ties by largest i).",
      code: `def findTheCity(n: int, edges: list[list[int]], distanceThreshold: int) -> int:
    INF = float("inf")
    dist = [[INF] * n for _ in range(n)]
    for i in range(n):
        dist[i][i] = 0
    for u, v, w in edges:
        dist[u][v] = dist[v][u] = w

    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]

    best_city = -1
    best_count = n + 1
    for i in range(n):
        count = sum(1 for j in range(n) if i != j and dist[i][j] <= distanceThreshold)
        if count <= best_count:
            best_count = count
            best_city = i

    return best_city`,
    },
    optimalSolution: {
      title: "Optimal Threshold-Pruned Dijkstra From Every City",
      language: "python",
      timeComplexity: "O(n * (V + E) log V)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Run Dijkstra from each city i, skipping any edge that would push distance past distanceThreshold. For sparse graphs this is much faster than O(n^3) Floyd-Warshall while using O(V + E) space.",
      code: `import heapq
from collections import defaultdict

def findTheCity(n: int, edges: list[list[int]], distanceThreshold: int) -> int:
    adj = defaultdict(list)
    for u, v, w in edges:
        if w <= distanceThreshold:
            adj[u].append((v, w))
            adj[v].append((u, w))

    best_city = -1
    best_count = n + 1

    for src in range(n):
        dist = [float("inf")] * n
        dist[src] = 0
        pq = [(0, src)]
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]:
                continue
            for v, w in adj[u]:
                nd = d + w
                if nd <= distanceThreshold and nd < dist[v]:
                    dist[v] = nd
                    heapq.heappush(pq, (nd, v))

        count = sum(1 for i in range(n) if i != src and dist[i] <= distanceThreshold)
        if count <= best_count:
            best_count = count
            best_city = src

    return best_city`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize direct edge distances (threshold = 4)",
        explanation:
          "Populate direct roads: (0,1)=3, (1,2)=1, (1,3)=4, (2,3)=1. Notice 1->2->3 has length 2, beating direct 1->3 (4).",
        graph: {
          label: "City Graph (threshold = 4)",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90 },
            { id: "1", label: "1", x: 145, y: 90 },
            { id: "2", label: "2", x: 240, y: 40 },
            { id: "3", label: "3", x: 240, y: 140 },
          ],
          edges: [
            { from: "0", to: "1", label: "3" },
            { from: "1", to: "2", label: "1" },
            { from: "1", to: "3", label: "4" },
            { from: "2", to: "3", label: "1" },
          ],
        },
        state: [
          { label: "Threshold", value: "4" },
          { label: "Direct (1,3)", value: "4" },
        ],
        callout: "Multi-hop paths can be shorter than direct edges.",
      },
      {
        title: "Step 2: Relax shortest paths across all pairs",
        explanation:
          "Shortest distances: 0->2 is 4 (via 1), 0->3 is 5 (>4), 1->3 improves to 2 (via 2).",
        grid: {
          label: "Shortest Distance Matrix",
          rows: [
            ["", "0", "1", "2", "3"],
            ["0", 0, 3, 4, 5],
            ["1", 3, 0, 1, 2],
            ["2", 4, 1, 0, 1],
            ["3", 5, 2, 1, 0],
          ],
          highlights: [[1, 2], [1, 3], [4, 2], [4, 3]],
        },
        state: [
          { label: "Reachable <= 4", value: "0:{1,2}, 1:{0,2,3}, 2:{0,1,3}, 3:{1,2}" },
        ],
        callout: "Both City 0 and City 3 reach exactly 2 neighbors.",
      },
      {
        title: "Step 3: Count neighbors and break ties by largest city ID",
        explanation:
          "Counts are [2, 3, 3, 2]. Using <= when scanning i = 0..3 lets City 3 overwrite City 0 -> return 3.",
        array: {
          label: "Reachable neighbor count per city",
          cells: ["c0:2", "c1:3", "c2:3", "c3:2"],
          highlights: [0, 3],
          pointers: [{ index: 3, label: "Winner" }],
        },
        state: [
          { label: "Min count", value: "2" },
          { label: "Return", value: "3" },
        ],
        callout: "Tie-breaking with count <= best_count cleanly prefers the higher city ID.",
      },
    ],
  },

  // 1425: Constrained Subsequence Sum
  1425: {
    leetcodeId: 1425,
    description:
      "Given an integer array nums and an integer k, return the maximum sum of a non-empty subsequence of nums such that for every two consecutive chosen elements nums[i] and nums[j] (i < j), the condition j - i <= k holds.",
    examples: [
      {
        input: "nums = [10,2,-10,5,20], k = 2",
        output: "37",
        explanation: "Pick [10, 2, 5, 20] (indices 0, 1, 3, 4). Gaps are 1, 2, 1 <= 2, sum = 37.",
      },
      {
        input: "nums = [-1,-2,-3], k = 1",
        output: "-1",
        explanation: "The subsequence must be non-empty, so pick the single largest element [-1].",
      },
    ],
    constraints: [
      "1 <= k <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    analogy: {
      title: "Frog Jumping Across Reward Pads Within Max Leap k",
      story:
        "A frog can start on any lily pad and leap up to k pads forward, collecting each pad's score (which can be negative). To find the best score ending at pad i, the frog just needs the highest score among the previous k pads—or 0 if all previous scores are negative so starting fresh at pad i is better. A decreasing deque keeps the best landing score from the last k pads right at the front in O(1)!",
      mapping: [
        { concept: "dp[i]", realWorld: "Maximum subsequence score ending at pad i" },
        { concept: "max(0, dp[dq[0]])", realWorld: "Best previous pad within leap k (or start fresh if negative)" },
        { concept: "Monotonic decreasing deque", realWorld: "Shortlist of candidate previous pads ordered best-first" },
      ],
    },
    simpleSolution: {
      title: "Simple DP Scanning Previous k Elements",
      language: "python",
      timeComplexity: "O(n * k)",
      spaceComplexity: "O(n)",
      intuition:
        "For each index i, compute dp[i] = nums[i] + max(0, max(dp[j] for j in [i-k..i-1])) by scanning up to k previous states.",
      code: `def constrainedSubsetSum(nums: list[int], k: int) -> int:
    n = len(nums)
    dp = nums[:]
    for i in range(n):
        best_prev = 0
        for j in range(max(0, i - k), i):
            best_prev = max(best_prev, dp[j])
        dp[i] = nums[i] + best_prev
    return max(dp)`,
    },
    optimalSolution: {
      title: "Optimal DP + Monotonic Decreasing Deque",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain a deque of indices with strictly decreasing dp values inside the sliding window [i - k, i - 1]. Pop expired indices from the front, compute dp[i] in O(1), and pop smaller dp values from the back before pushing i.",
      code: `from collections import deque

def constrainedSubsetSum(nums: list[int], k: int) -> int:
    n = len(nums)
    dp = [0] * n
    dq = deque()
    best = float("-inf")

    for i, val in enumerate(nums):
        if dq and dq[0] < i - k:
            dq.popleft()

        prev_max = dp[dq[0]] if dq else 0
        dp[i] = val + max(0, prev_max)
        best = max(best, dp[i])

        while dq and dp[dq[-1]] <= dp[i]:
            dq.pop()
        if dp[i] > 0:
            dq.append(i)

    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize at i = 0, 1 for nums=[10,2,-10,5,20], k=2",
        explanation:
          "dp[0] = 10 -> dq=[0]. At i=1, dp[1] = 2 + dp[0] = 12. Since 12 >= 10, pop 0 and push 1 -> dq=[1].",
        array: {
          label: "dp[] after i = 1",
          cells: [10, 12, ".", ".", "."],
          window: [0, 1],
          highlights: [1],
          pointers: [{ index: 1, label: "i (dq=[1])" }],
        },
        state: [
          { label: "dq (idx:dp)", value: "[1:12]" },
          { label: "best", value: "12" },
        ],
        callout: "Index 0 is dominated by newer, larger index 1 so it is popped.",
      },
      {
        title: "Step 2: Process i = 2 (val = -10)",
        explanation:
          "Front dq[0]=1 is within k=2. dp[2] = -10 + 12 = 2. Since 2 < 12, keep 1 and append 2 -> dq=[1, 2].",
        array: {
          label: "dp[] after i = 2",
          cells: [10, 12, 2, ".", "."],
          window: [0, 2],
          highlights: [2],
          pointers: [{ index: 2, label: "i" }],
        },
        state: [
          { label: "dq (idx:dp)", value: "[1:12, 2:2]" },
          { label: "best", value: "12" },
        ],
        callout: "Index 2 stays as backup in case index 1 expires.",
      },
      {
        title: "Step 3: Process i = 3 (val = 5) — jump over -10!",
        explanation:
          "dq[0]=1 is still valid (3 - 1 = 2 <= k). dp[3] = 5 + 12 = 17! Pop 2 and 1 since 17 is larger -> dq=[3].",
        array: {
          label: "dp[] after i = 3",
          cells: [10, 12, 2, 17, "."],
          window: [1, 3],
          highlights: [1, 3],
          pointers: [{ index: 3, label: "i (dq=[3])" }],
        },
        state: [
          { label: "Jump", value: "idx 1 -> idx 3 (skip -10)" },
          { label: "best", value: "17" },
        ],
        callout: "Deque front gives the best landing pad in O(1).",
      },
      {
        title: "Step 4: Process i = 4 (val = 20) and finish",
        explanation:
          "dp[4] = 20 + dp[3] = 37. Return best = 37.",
        array: {
          label: "Final dp[]",
          cells: [10, 12, 2, 17, 37],
          window: [2, 4],
          highlights: [4],
          pointers: [{ index: 4, label: "best=37" }],
        },
        state: [
          { label: "dp[4]", value: "37" },
          { label: "Return", value: "37" },
        ],
        callout: "Each index enters and leaves the deque at most once -> O(n).",
      },
    ],
  },

  // 1438: Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit
  1438: {
    leetcodeId: 1438,
    description:
      "Given an array of integers nums and an integer limit, return the size of the longest non-empty contiguous subarray such that the absolute difference between any two elements of this subarray is less than or equal to limit.",
    examples: [
      {
        input: "nums = [8,2,4,7], limit = 4",
        output: "2",
        explanation: "Subarrays [2,4] (diff 2) and [4,7] (diff 3) have length 2; [2,4,7] has diff 5 > 4.",
      },
      {
        input: "nums = [10,1,2,4,7,2], limit = 5",
        output: "4",
        explanation: "The subarray [2,4,7,2] has max 7 and min 2, so 7 - 2 = 5 <= 5.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "1 <= nums[i] <= 10^9",
      "0 <= limit <= 10^9",
    ],
    analogy: {
      title: "Tracking Tallest and Shortest Riders in a Rollercoaster Queue",
      story:
        "A group of consecutive riders can board together only if (tallest - shortest) <= limit. As you slide a window across the line, you keep two tiny clipboards: one monotonic deque holding the tallest candidates in descending order, and another holding the shortest candidates in ascending order. Whenever tallest - shortest exceeds limit, you move the left end of the window forward and drop expired leaders.",
      mapping: [
        { concept: "max_dq[0]", realWorld: "Tallest person currently inside window [L..R]" },
        { concept: "min_dq[0]", realWorld: "Shortest person currently inside window [L..R]" },
        { concept: "max_dq[0] - min_dq[0] > limit", realWorld: "Height spread too wide -> advance L to shrink window" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force Checking All Subarrays",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For every starting index i, extend j rightward while updating running min and max. Break as soon as cur_max - cur_min > limit.",
      code: `def longestSubarray(nums: list[int], limit: int) -> int:
    n = len(nums)
    best = 0
    for i in range(n):
        lo = hi = nums[i]
        for j in range(i, n):
            lo = min(lo, nums[j])
            hi = max(hi, nums[j])
            if hi - lo > limit:
                break
            best = max(best, j - i + 1)
    return best`,
    },
    optimalSolution: {
      title: "Optimal Sliding Window + Two Monotonic Deques",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain a decreasing deque for window maximum and an increasing deque for window minimum. Expand right each step; while max_dq[0] - min_dq[0] > limit, advance left and pop any front element equal to nums[left].",
      code: `from collections import deque

def longestSubarray(nums: list[int], limit: int) -> int:
    max_dq = deque()
    min_dq = deque()
    left = 0
    best = 0

    for right, val in enumerate(nums):
        while max_dq and max_dq[-1] < val:
            max_dq.pop()
        max_dq.append(val)

        while min_dq and min_dq[-1] > val:
            min_dq.pop()
        min_dq.append(val)

        while max_dq[0] - min_dq[0] > limit:
            if max_dq[0] == nums[left]:
                max_dq.popleft()
            if min_dq[0] == nums[left]:
                min_dq.popleft()
            left += 1

        best = max(best, right - left + 1)

    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: R = 0 (val = 8) on nums=[8,2,4,7], limit=4",
        explanation:
          "Window [8]: max=8, min=8, diff=0 <= 4 -> best = 1.",
        array: {
          label: "nums = [8, 2, 4, 7]",
          cells: [8, 2, 4, 7],
          window: [0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "L,R" }],
        },
        state: [
          { label: "max_dq / min_dq", value: "[8] / [8]" },
          { label: "best", value: "1" },
        ],
        callout: "Single element always has diff 0 <= limit.",
      },
      {
        title: "Step 2: R = 1 (val = 2) -> diff 8 - 2 = 6 > 4, shrink L",
        explanation:
          "max_dq=[8,2], min_dq=[2]. Diff 6 > 4, so pop 8 from max_dq and advance L to 1. Window becomes [2].",
        array: {
          label: "Shrunk to [1..1]",
          cells: [8, 2, 4, 7],
          window: [1, 1],
          highlights: [1],
          pointers: [{ index: 1, label: "L,R" }],
        },
        state: [
          { label: "max_dq / min_dq", value: "[2] / [2]" },
          { label: "best", value: "1" },
        ],
        callout: "Advancing L removes 8, restoring a valid window.",
      },
      {
        title: "Step 3: R = 2 (val = 4) -> valid window [2, 4]",
        explanation:
          "max_dq=[4], min_dq=[2,4]. Diff 4 - 2 = 2 <= 4 -> best updates to 2!",
        array: {
          label: "Window [1..2] (len 2)",
          cells: [8, 2, 4, 7],
          window: [1, 2],
          highlights: [1, 2],
          pointers: [
            { index: 1, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "max_dq / min_dq", value: "[4] / [2,4]" },
          { label: "best", value: "2" },
        ],
        callout: "Both deques stay O(1) amortized per step.",
      },
      {
        title: "Step 4: R = 3 (val = 7) -> diff 7 - 2 = 5 > 4 -> shrink to [4, 7]",
        explanation:
          "L moves from 1 to 2, dropping min 2. New window [4,7] has diff 3 <= 4 (len 2). Return best = 2.",
        array: {
          label: "Final window [2..3]",
          cells: [8, 2, 4, 7],
          window: [2, 3],
          highlights: [2, 3],
          pointers: [
            { index: 2, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "max_dq / min_dq", value: "[7] / [4,7]" },
          { label: "Return", value: "2" },
        ],
        callout: "Total work is O(n) with two monotonic deques.",
      },
    ],
  },

  // 1448: Count Good Nodes in Binary Tree
  1448: {
    leetcodeId: 1448,
    description:
      "Given a binary tree root, a node X in the tree is named good if in the path from root to X there are no nodes with a value greater than X. Return the number of good nodes in the binary tree.",
    examples: [
      {
        input: "root = [3,1,4,3,null,1,5]",
        output: "4",
        explanation: "Good nodes are 3 (root), 3 (left-left, max=3), 4 (right, max=4), and 5 (right-right, max=5).",
      },
      {
        input: "root = [3,3,null,4,2]",
        output: "3",
        explanation: "Nodes 3 (root), 3 (left), and 4 (left-left) are good; 2 is blocked by 3.",
      },
    ],
    constraints: [
      "1 <= number of nodes <= 10^5",
      "-10^4 <= Node.val <= 10^4",
    ],
    analogy: {
      title: "Hikers Reaching Record Elevation Along a Mountain Trail",
      story:
        "Starting from the trailhead (root), each branch splits into different hiking paths. As you walk down any trail, you carry a single number: the highest elevation seen so far on your route. Whenever you reach a viewpoint at least as high as your personal record, it's a 'good' scenic overlook and updates your record for the rest of that trail!",
      mapping: [
        { concept: "max_so_far parameter", realWorld: "Highest elevation seen from the trailhead to the current spot" },
        { concept: "node.val >= max_so_far", realWorld: "This viewpoint equals or beats the record -> count as good" },
        { concept: "Pass max_so_far down DFS", realWorld: "Each branching trail inherits its own independent record" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Passing Full Path List",
      language: "python",
      timeComplexity: "O(n * h)",
      spaceComplexity: "O(h)",
      intuition:
        "Record every ancestor value along the current path in a list and check whether node.val >= max(path) at each node.",
      code: `def goodNodes(root) -> int:
    count = 0

    def dfs(node, path: list[int]) -> None:
        nonlocal count
        if not node:
            return
        if not path or node.val >= max(path):
            count += 1
        path.append(node.val)
        dfs(node.left, path)
        dfs(node.right, path)
        path.pop()

    dfs(root, [])
    return count`,
    },
    optimalSolution: {
      title: "Optimal Top-Down DFS Carrying Running Max",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "You only need the single maximum value seen on the path from root to the current node, not the entire ancestor list. Pass max_so_far down the recursion in O(1) per node.",
      code: `def goodNodes(root) -> int:
    def dfs(node, max_so_far: int) -> int:
        if not node:
            return 0
        good = 1 if node.val >= max_so_far else 0
        new_max = max(max_so_far, node.val)
        return good + dfs(node.left, new_max) + dfs(node.right, new_max)

    return dfs(root, root.val)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at root 3 (max_so_far = 3)",
        explanation:
          "Root is always good (3 >= 3). Pass max_so_far = 3 to both children.",
        graph: {
          label: "Binary Tree [3,1,4,3,null,1,5]",
          nodes: [
            { id: "r", label: "3*", x: 180, y: 25, highlight: true },
            { id: "l", label: "1", x: 100, y: 85 },
            { id: "rr", label: "4", x: 260, y: 85 },
            { id: "ll", label: "3", x: 60, y: 145 },
            { id: "rl", label: "1", x: 220, y: 145 },
            { id: "rrr", label: "5", x: 300, y: 145 },
          ],
          edges: [
            { from: "r", to: "l" },
            { from: "r", to: "rr" },
            { from: "l", to: "ll" },
            { from: "rr", to: "rl" },
            { from: "rr", to: "rrr" },
          ],
        },
        state: [
          { label: "Node", value: "3 (good)" },
          { label: "max_so_far", value: "3" },
          { label: "good count", value: "1" },
        ],
        callout: "Root always counts as good.",
      },
      {
        title: "Step 2: Traverse left subtree (1 -> 3)",
        explanation:
          "At node 1: 1 < 3 (not good), max stays 3. At leaf 3: 3 >= 3 (good!) -> count = 2.",
        graph: {
          label: "Left subtree visited",
          nodes: [
            { id: "r", label: "3*", x: 180, y: 25, highlight: true },
            { id: "l", label: "1", x: 100, y: 85 },
            { id: "rr", label: "4", x: 260, y: 85 },
            { id: "ll", label: "3*", x: 60, y: 145, highlight: true },
            { id: "rl", label: "1", x: 220, y: 145 },
            { id: "rrr", label: "5", x: 300, y: 145 },
          ],
          edges: [
            { from: "r", to: "l" },
            { from: "r", to: "rr" },
            { from: "l", to: "ll" },
            { from: "rr", to: "rl" },
            { from: "rr", to: "rrr" },
          ],
        },
        state: [
          { label: "Path", value: "3 -> 1 -> 3" },
          { label: "good count", value: "2" },
        ],
        callout: "Ties (>=) still count as good nodes!",
      },
      {
        title: "Step 3: Traverse right subtree (4 -> 1, 5)",
        explanation:
          "4 >= 3 (good, new_max=4). Child 1 < 4 (not good). Child 5 >= 4 (good!). Total good nodes = 4.",
        graph: {
          label: "All 4 Good Nodes Highlighted",
          nodes: [
            { id: "r", label: "3*", x: 180, y: 25, highlight: true },
            { id: "l", label: "1", x: 100, y: 85 },
            { id: "rr", label: "4*", x: 260, y: 85, highlight: true },
            { id: "ll", label: "3*", x: 60, y: 145, highlight: true },
            { id: "rl", label: "1", x: 220, y: 145 },
            { id: "rrr", label: "5*", x: 300, y: 145, highlight: true },
          ],
          edges: [
            { from: "r", to: "l" },
            { from: "r", to: "rr" },
            { from: "l", to: "ll" },
            { from: "rr", to: "rl" },
            { from: "rr", to: "rrr" },
          ],
        },
        state: [
          { label: "Good nodes", value: "3, 3, 4, 5" },
          { label: "Return", value: "4" },
        ],
        callout: "One O(n) preorder traversal computes the exact count.",
      },
    ],
  },

  // 1462: Course Schedule IV
  1462: {
    leetcodeId: 1462,
    description:
      "There are numCourses courses labeled 0 to numCourses - 1 and an array prerequisites where prerequisites[i] = [a, b] means you must take course a before course b. Prerequisites are transitive. Given an array queries where queries[j] = [u, v], return a boolean array answering whether course u is a prerequisite of course v.",
    examples: [
      {
        input: "numCourses = 2, prerequisites = [[1,0]], queries = [[0,1],[1,0]]",
        output: "[false,true]",
        explanation: "1 must be taken before 0, so [0,1] is false and [1,0] is true.",
      },
      {
        input: "numCourses = 3, prerequisites = [[1,2],[1,0],[2,0]], queries = [[1,0],[1,2]]",
        output: "[true,true]",
        explanation: "1 is a prerequisite of both 2 and 0.",
      },
    ],
    constraints: [
      "2 <= numCourses <= 100",
      "0 <= prerequisites.length <= (numCourses * (numCourses - 1) / 2)",
      "1 <= queries.length <= 10^4; graph has no cycles.",
    ],
    analogy: {
      title: "Passing Ancestor Badges Down a Prerequisite Chain",
      story:
        "If Algebra is required for Calculus, and Calculus is required for Physics, then Physics inherits ALL prerequisites of Calculus plus Calculus itself. Using topological sort (Kahn's), every time a course finishes, it hands its complete set of ancestor badges to each course that depends on it. Afterward, any query (u, v) is an instant O(1) badge lookup!",
      mapping: [
        { concept: "prereq_mask[v]", realWorld: "Bitmask/set of all direct and indirect prerequisite badges for course v" },
        { concept: "prereq_mask[v] |= prereq_mask[u] | (1 << u)", realWorld: "Course v inheriting all badges from prerequisite u" },
        { concept: "(prereq_mask[v] >> u) & 1", realWorld: "Instant O(1) check whether u is a prerequisite of v" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Per Query",
      language: "python",
      timeComplexity: "O(Q * (V + E))",
      spaceComplexity: "O(V + E)",
      intuition:
        "For each query [u, v], run a DFS/BFS starting from u to see if v is reachable.",
      code: `from collections import defaultdict

def checkIfPrerequisite(numCourses: int, prerequisites: list[list[int]], queries: list[list[int]]) -> list[bool]:
    adj = defaultdict(list)
    for u, v in prerequisites:
        adj[u].append(v)

    def can_reach(src: int, dst: int) -> bool:
        seen = {src}
        stack = [src]
        while stack:
            u = stack.pop()
            if u == dst:
                return True
            for nxt in adj[u]:
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
        return False

    return [can_reach(u, v) for u, v in queries]`,
    },
    optimalSolution: {
      title: "Optimal Kahn's Topological Sort + Bitmask Reachability",
      language: "python",
      timeComplexity: "O(V + E + Q)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Propagate an integer bitmask of all ancestors in topological order: when processing edge u -> v, OR u's bit and u's ancestor mask into v's mask. Then answer each of the Q queries in O(1) bitwise time.",
      code: `from collections import deque

def checkIfPrerequisite(numCourses: int, prerequisites: list[list[int]], queries: list[list[int]]) -> list[bool]:
    adj = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for u, v in prerequisites:
        adj[u].append(v)
        indeg[v] += 1

    prereq_mask = [0] * numCourses
    q = deque(i for i in range(numCourses) if indeg[i] == 0)

    while q:
        u = q.popleft()
        for v in adj[u]:
            prereq_mask[v] |= prereq_mask[u] | (1 << u)
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)

    return [bool((prereq_mask[v] >> u) & 1) for u, v in queries]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build DAG and indegrees for [[0,1],[1,2]]",
        explanation:
          "Course 0 has indegree 0, so it starts in the Kahn queue. All ancestor masks begin empty.",
        graph: {
          label: "Course DAG: 0 -> 1 -> 2",
          nodes: [
            { id: "0", label: "0 {}", x: 60, y: 80, highlight: true },
            { id: "1", label: "1 {}", x: 180, y: 80 },
            { id: "2", label: "2 {}", x: 300, y: 80 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "1", to: "2", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[0]" },
          { label: "indeg", value: "[0, 1, 1]" },
        ],
        callout: "Only courses with all prerequisites processed leave the queue.",
      },
      {
        title: "Step 2: Pop 0 -> pass {0} to course 1",
        explanation:
          "mask[1] |= mask[0] | {0} -> {0}. Indegree of 1 drops to 0, so push 1.",
        graph: {
          label: "After processing 0",
          nodes: [
            { id: "0", label: "0 {}", x: 60, y: 80 },
            { id: "1", label: "1 {0}", x: 180, y: 80, highlight: true },
            { id: "2", label: "2 {}", x: 300, y: 80 },
          ],
          edges: [
            { from: "0", to: "1", directed: true, label: "+{0}" },
            { from: "1", to: "2", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[1]" },
          { label: "ancestors[1]", value: "{0}" },
        ],
        callout: "Bitmask OR merges an entire ancestor set in a single operation.",
      },
      {
        title: "Step 3: Pop 1 -> pass {0, 1} to course 2, then answer queries",
        explanation:
          "mask[2] |= mask[1] | {1} -> {0, 1}. Query [0, 2] checks bit 0 in mask[2] -> True in O(1)!",
        graph: {
          label: "Complete Transitive Ancestors",
          nodes: [
            { id: "0", label: "0 {}", x: 60, y: 80 },
            { id: "1", label: "1 {0}", x: 180, y: 80 },
            { id: "2", label: "2 {0,1}", x: 300, y: 80, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "1", to: "2", directed: true, label: "+{0,1}" },
          ],
        },
        state: [
          { label: "Query [0,2]", value: "True (0 in {0,1})" },
          { label: "Query [2,0]", value: "False (2 not in {})" },
        ],
        callout: "Precomputing bitmasks answers up to 10^4 queries in O(1) each.",
      },
    ],
  },

  // 1482: Minimum Number of Days to Make m Bouquets
  1482: {
    leetcodeId: 1482,
    description:
      "You are given an integer array bloomDay where bloomDay[i] is the day the i-th flower blooms. To make one bouquet, you must use k adjacent bloomed flowers from the garden. Return the minimum number of days you need to wait to be able to make m bouquets, or -1 if it is impossible.",
    examples: [
      {
        input: "bloomDay = [1,10,3,10,2], m = 3, k = 1",
        output: "3",
        explanation: "On day 3, flowers at indices 0, 2, 4 have bloomed, giving 3 bouquets of size 1.",
      },
      {
        input: "bloomDay = [7,7,7,7,12,7,7], m = 2, k = 3",
        output: "12",
        explanation: "On day 7, only 1 bouquet of 3 adjacent flowers can be formed; waiting until day 12 unlocks a second bouquet.",
      },
    ],
    constraints: [
      "1 <= bloomDay.length <= 10^5",
      "1 <= bloomDay[i] <= 10^9",
      "1 <= m <= 10^6, 1 <= k <= bloomDay.length",
    ],
    analogy: {
      title: "Waiting for Enough Consecutive Seats to Open in a Theater Row",
      story:
        "Each day, more flowers bloom (never un-bloom!). So if you can form m bouquets on day D, you can definitely form m bouquets on any day after D. That monotonic yes/no boundary lets you binary search the earliest day D, and for any candidate day D, a single greedy left-to-right sweep counts consecutive bloomed streaks of length k.",
      mapping: [
        { concept: "m * k > len(bloomDay)", realWorld: "Not enough total flowers in the garden -> immediately -1" },
        { concept: "Binary search on [min, max]", realWorld: "Halving candidate waiting days to find the earliest feasible day" },
        { concept: "Greedy streak reset on > mid", realWorld: "Counting adjacent bloomed flowers and cutting a bouquet every k" },
      ],
    },
    simpleSolution: {
      title: "Simple Linear Scan Over Unique Bloom Days",
      language: "python",
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(N)",
      intuition:
        "Sort the unique bloom days and test each one in increasing order by greedily counting adjacent bloomed bouquets until at least m bouquets are formed.",
      code: `def minDays(bloomDay: list[int], m: int, k: int) -> int:
    if m * k > len(bloomDay):
        return -1

    for day in sorted(set(bloomDay)):
        bouquets = 0
        streak = 0
        for d in bloomDay:
            if d <= day:
                streak += 1
                if streak == k:
                    bouquets += 1
                    streak = 0
            else:
                streak = 0
        if bouquets >= m:
            return day
    return -1`,
    },
    optimalSolution: {
      title: "Optimal Binary Search on Answer + Greedy Feasibility",
      language: "python",
      timeComplexity: "O(N log(max(bloomDay)))",
      spaceComplexity: "O(1)",
      intuition:
        "If m * k > len(bloomDay), return -1 immediately. Otherwise binary search day in [min(bloomDay), max(bloomDay)]. For each mid, count bouquets greedily in O(N); if bouquets >= m, search left (hi = mid), else search right (lo = mid + 1).",
      code: `def minDays(bloomDay: list[int], m: int, k: int) -> int:
    if m * k > len(bloomDay):
        return -1

    def can_make(day: int) -> bool:
        bouquets = 0
        streak = 0
        for d in bloomDay:
            if d <= day:
                streak += 1
                if streak == k:
                    bouquets += 1
                    streak = 0
                    if bouquets == m:
                        return True
            else:
                streak = 0
        return False

    lo, hi = min(bloomDay), max(bloomDay)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_make(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    diagramSteps: [
      {
        title: "Step 1: Feasibility check on bloomDay=[1,10,3,10,2], m=3, k=1",
        explanation:
          "m * k = 3 <= 5 (possible). Search days in [lo=1, hi=10]. First midpoint mid = 5.",
        array: {
          label: "Day 5 bloom status (<= 5)",
          cells: ["1:Y", "10:N", "3:Y", "10:N", "2:Y"],
          highlights: [0, 2, 4],
        },
        state: [
          { label: "[lo, hi]", value: "[1, 10], mid = 5" },
          { label: "Bouquets on day 5", value: "3 >= 3 (valid)" },
        ],
        callout: "Day 5 works, so narrow search to [1, 5].",
      },
      {
        title: "Step 2: Test mid = 3 in [1, 5]",
        explanation:
          "On day 3, flowers [0, 2, 4] have bloomed -> 3 bouquets >= 3 (valid). Narrow to [1, 3].",
        array: {
          label: "Day 3 bloom status (<= 3)",
          cells: ["1:Y", "10:N", "3:Y", "10:N", "2:Y"],
          highlights: [0, 2, 4],
        },
        state: [
          { label: "[lo, hi]", value: "[1, 5], mid = 3" },
          { label: "Bouquets on day 3", value: "3 >= 3 (valid)" },
        ],
        callout: "Day 3 also works -> set hi = 3.",
      },
      {
        title: "Step 3: Test mid = 2 in [1, 3] -> converge on day 3",
        explanation:
          "On day 2, only indices 0 and 4 bloom (2 < 3 bouquets) -> lo = 3. Now lo == hi == 3 -> return 3.",
        array: {
          label: "Day 2 bloom status (<= 2)",
          cells: ["1:Y", "10:N", "3:N", "10:N", "2:Y"],
          highlights: [0, 4],
        },
        state: [
          { label: "Bouquets on day 2", value: "2 < 3 (invalid)" },
          { label: "Return", value: "3" },
        ],
        callout: "Binary search finds the exact minimum day in O(N log D).",
      },
    ],
  },

  // 1489: Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree
  1489: {
    leetcodeId: 1489,
    description:
      "Given a weighted undirected connected graph with n vertices numbered 0 to n - 1 and an array edges where edges[i] = [a, b, weight], find all critical edges (removing the edge strictly increases the MST weight or disconnects the graph) and pseudo-critical edges (not critical, yet appears in at least one MST). Return [critical, pseudo_critical] using original edge indices.",
    examples: [
      {
        input: "n = 5, edges = [[0,1,1],[1,2,1],[2,3,2],[0,3,2],[0,4,3],[3,4,3],[1,4,6]]",
        output: "[[0,1],[2,3,4,5]]",
        explanation: "Edges 0 and 1 must appear in every MST (weight 7). Edges 2,3,4,5 can each appear in some MST of weight 7.",
      },
      {
        input: "n = 4, edges = [[0,1,1],[1,2,1],[2,3,1],[0,3,1]]",
        output: "[[],[0,1,2,3]]",
        explanation: "Any 3 of the 4 equal-weight edges form an MST of weight 3, so all 4 are pseudo-critical.",
      },
    ],
    constraints: [
      "2 <= n <= 100",
      "1 <= edges.length <= min(200, n * (n - 1) / 2)",
      "1 <= weight_i <= 1000; all pairs (a, b) are distinct.",
    ],
    analogy: {
      title: "Auditing Essential vs. Interchangeable Suppliers in a Minimum Budget",
      story:
        "First find the cheapest possible project budget (base MST weight). Then audit each supplier edge e with two simple experiments: (1) Ban supplier e—if the minimum budget goes up (or the project can't finish), e is CRITICAL. (2) Otherwise, force supplier e into the plan first—if you can still finish at the exact same minimum budget, e is PSEUDO-CRITICAL; if forcing e makes it cost more, e is useless.",
      mapping: [
        { concept: "base = kruskal()", realWorld: "Baseline minimum budget using all available edges" },
        { concept: "kruskal(skip=e) > base", realWorld: "Banning edge e raises cost -> edge e is Critical" },
        { concept: "kruskal(force=e) == base", realWorld: "Forcing edge e still hits baseline -> edge e is Pseudo-Critical" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute-Force Kruskal Per Edge (Two Tests)",
      language: "python",
      timeComplexity: "O(E^2 * alpha(V))",
      spaceComplexity: "O(V + E)",
      intuition:
        "Sort edges by weight while preserving original indices. Compute the baseline MST cost. For each edge, run Kruskal skipping it (critical test); if not critical, run Kruskal forcing it first (pseudo-critical test).",
      code: `def findCriticalAndPseudoCriticalEdges(n: int, edges: list[list[int]]) -> list[list[int]]:
    indexed = sorted((w, u, v, idx) for idx, (u, v, w) in enumerate(edges))

    def kruskal(skip: int = -1, force: int = -1) -> int:
        parent = list(range(n))
        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        cost = 0
        used = 0
        if force != -1:
            w, u, v, _ = indexed[force]
            parent[find(u)] = find(v)
            cost += w
            used += 1

        for i, (w, u, v, _) in enumerate(indexed):
            if i == skip or i == force:
                continue
            ru, rv = find(u), find(v)
            if ru != rv:
                parent[ru] = rv
                cost += w
                used += 1
                if used == n - 1:
                    break
        return cost if used == n - 1 else float("inf")

    base = kruskal()
    critical, pseudo = [], []
    for i, (_, _, _, orig_idx) in enumerate(indexed):
        if kruskal(skip=i) > base:
            critical.append(orig_idx)
        elif kruskal(force=i) == base:
            pseudo.append(orig_idx)
    return [critical, pseudo]`,
    },
    optimalSolution: {
      title: "Optimal Weight-Batch Kruskal + Tarjan Bridge Detection",
      language: "python",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Process edges in batches of identical weight. Within each batch, build a contracted multigraph of current DSU components: edges connecting the same component are useless, bridges of this batch graph are critical, and all other valid batch edges are pseudo-critical.",
      code: `from collections import defaultdict

def findCriticalAndPseudoCriticalEdges(n: int, edges: list[list[int]]) -> list[list[int]]:
    parent = list(range(n))
    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    by_weight = defaultdict(list)
    for idx, (u, v, w) in enumerate(edges):
        by_weight[w].append((u, v, idx))

    critical, pseudo = [], []
    for w in sorted(by_weight):
        adj = defaultdict(list)
        valid = []
        for u, v, idx in by_weight[w]:
            ru, rv = find(u), find(v)
            if ru != rv:
                valid.append((ru, rv, idx))
                adj[ru].append((rv, idx))
                adj[rv].append((ru, idx))

        disc = {}
        low = {}
        timer = 0
        bridges = set()

        def dfs(u: int, pe: int) -> None:
            nonlocal timer
            disc[u] = low[u] = timer
            timer += 1
            for v, eidx in adj[u]:
                if eidx == pe:
                    continue
                if v not in disc:
                    dfs(v, eidx)
                    low[u] = min(low[u], low[v])
                    if low[v] > disc[u]:
                        bridges.add(eidx)
                else:
                    low[u] = min(low[u], disc[v])

        for node in adj:
            if node not in disc:
                dfs(node, -1)

        for ru, rv, idx in valid:
            if idx in bridges:
                critical.append(idx)
            else:
                pseudo.append(idx)
            ra, rb = find(ru), find(rv)
            if ra != rb:
                parent[ra] = rb

    return [critical, pseudo]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute baseline MST weight",
        explanation:
          "Consider 4 nodes with edges e0=(0,1,1), e1=(1,2,2), e2=(2,3,2), e3=(1,3,2). Baseline MST picks e0 + any two of {e1,e2,e3} -> base = 5.",
        graph: {
          label: "Graph (base MST weight = 5)",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90 },
            { id: "1", label: "1", x: 150, y: 90 },
            { id: "2", label: "2", x: 250, y: 40 },
            { id: "3", label: "3", x: 250, y: 140 },
          ],
          edges: [
            { from: "0", to: "1", label: "e0:1" },
            { from: "1", to: "2", label: "e1:2" },
            { from: "2", to: "3", label: "e2:2" },
            { from: "1", to: "3", label: "e3:2" },
          ],
        },
        state: [
          { label: "base MST", value: "5" },
          { label: "Edges", value: "e0(1), e1(2), e2(2), e3(2)" },
        ],
        callout: "Every MST has the exact same minimum total weight.",
      },
      {
        title: "Step 2: Test e0 (weight 1) -> Critical!",
        explanation:
          "Skipping e0 leaves node 0 completely disconnected (cost = inf > 5). Therefore e0 is Critical.",
        graph: {
          label: "e0 is a Critical Edge",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90, highlight: true },
            { id: "1", label: "1", x: 150, y: 90, highlight: true },
            { id: "2", label: "2", x: 250, y: 40 },
            { id: "3", label: "3", x: 250, y: 140 },
          ],
          edges: [
            { from: "0", to: "1", label: "CRITICAL" },
            { from: "1", to: "2", label: "2" },
            { from: "2", to: "3", label: "2" },
            { from: "1", to: "3", label: "2" },
          ],
        },
        state: [
          { label: "kruskal(skip=e0)", value: "inf > 5" },
          { label: "critical", value: "[0]" },
        ],
        callout: "Removing a critical edge strictly increases cost or disconnects the graph.",
      },
      {
        title: "Step 3: Test e1, e2, e3 (weight 2 cycle) -> Pseudo-Critical!",
        explanation:
          "Skipping any one of {e1, e2, e3} still gives MST weight 5, and forcing any one of them also gives weight 5 -> all three are Pseudo-Critical.",
        graph: {
          label: "e1, e2, e3 are Pseudo-Critical",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90 },
            { id: "1", label: "1", x: 150, y: 90, highlight: true },
            { id: "2", label: "2", x: 250, y: 40, highlight: true },
            { id: "3", label: "3", x: 250, y: 140, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "crit" },
            { from: "1", to: "2", label: "pseudo" },
            { from: "2", to: "3", label: "pseudo" },
            { from: "1", to: "3", label: "pseudo" },
          ],
        },
        state: [
          { label: "critical", value: "[0]" },
          { label: "pseudo", value: "[1, 2, 3]" },
        ],
        callout: "Equal-weight edges forming a cycle between components are interchangeable.",
      },
    ],
  },

  // 1499: Max Value of Equation
  1499: {
    leetcodeId: 1499,
    description:
      "You are given an array points containing coordinates sorted strictly by x-values (x_i < x_j for i < j) and an integer k. Return the maximum value of y_i + y_j + |x_i - x_j| where |x_i - x_j| <= k and 1 <= i < j <= points.length.",
    examples: [
      {
        input: "points = [[1,3],[2,0],[5,10],[6,-10]], k = 1",
        output: "4",
        explanation: "Points (1,3) and (2,0) have |1-2| = 1 <= 1 and give 3 + 0 + 1 = 4.",
      },
      {
        input: "points = [[0,0],[3,0],[9,2]], k = 3",
        output: "3",
        explanation: "Points (0,0) and (3,0) have |0-3| = 3 <= 3 and give 0 + 0 + 3 = 3.",
      },
    ],
    constraints: [
      "2 <= points.length <= 10^5",
      "-10^8 <= x_i, y_i <= 10^8",
      "0 <= k <= 2 * 10^8; x_i are strictly increasing.",
    ],
    analogy: {
      title: "Separating Two Coupled Terms Into Past Score + Present Score",
      story:
        "Because points are sorted by x, for any pair i < j we know |x_i - x_j| = x_j - x_i. Rewrite the formula as (y_j + x_j) + (y_i - x_i)! For each new point j, (y_j + x_j) is fixed—we just need the earlier point i within x_j - x_i <= k that maximizes (y_i - x_i). A decreasing deque keeps the best (y_i - x_i) right at the front in O(1).",
      mapping: [
        { concept: "y_i + y_j + x_j - x_i", realWorld: "Splits cleanly into current (y_j + x_j) + past (y_i - x_i)" },
        { concept: "dq[0] check: x_j - x_i > k", realWorld: "Dropping past points that are now more than k units behind" },
        { concept: "Decreasing deque of (y_i - x_i)", realWorld: "Keeping only the strongest earlier candidates in O(1)" },
      ],
    },
    simpleSolution: {
      title: "Simple Nested Loop Within Distance k",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For each point i, scan forward over j > i while x_j - x_i <= k and track the maximum value of y_i + y_j + x_j - x_i.",
      code: `def findMaxValueOfEquation(points: list[list[int]], k: int) -> int:
    best = float("-inf")
    n = len(points)
    for i in range(n):
        xi, yi = points[i]
        for j in range(i + 1, n):
            xj, yj = points[j]
            if xj - xi > k:
                break
            best = max(best, yi + yj + xj - xi)
    return best`,
    },
    optimalSolution: {
      title: "Optimal Monotonic Decreasing Deque on (y_i - x_i)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Rewrite y_i + y_j + x_j - x_i as (y_j + x_j) + (y_i - x_i). Maintain a deque of (y_i - x_i, x_i) in strictly decreasing order of (y_i - x_i). For each point j, pop expired front points with x_j - x_i > k, update best using dq[0], and maintain monotonicity from the back.",
      code: `from collections import deque

def findMaxValueOfEquation(points: list[list[int]], k: int) -> int:
    dq = deque()  # stores (y - x, x)
    best = float("-inf")

    for x, y in points:
        while dq and x - dq[0][1] > k:
            dq.popleft()
        if dq:
            best = max(best, dq[0][0] + x + y)
        score = y - x
        while dq and dq[-1][0] <= score:
            dq.pop()
        dq.append((score, x))

    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Point 0 = (1, 3) on points=[[1,3],[2,0],[5,10],[6,-10]], k=1",
        explanation:
          "Deque is empty. Push (y - x, x) = (3 - 1, 1) = (2, 1).",
        array: {
          label: "Points (x, y) and score (y - x)",
          cells: ["(1,3):+2", "(2,0):-2", "(5,10):+5", "(6,-10):-16"],
          highlights: [0],
          pointers: [{ index: 0, label: "j" }],
        },
        state: [
          { label: "dq (y-x, x)", value: "[(2, 1)]" },
          { label: "best", value: "-inf" },
        ],
        callout: "Algebraic rewrite decouples i and j completely.",
      },
      {
        title: "Step 2: Point 1 = (2, 0) -> pair with dq[0] = (2, 1)",
        explanation:
          "2 - 1 = 1 <= k (valid!). Value = 2 + (2 + 0) = 4 -> best = 4. Push (-2, 2) behind (2, 1).",
        array: {
          label: "Pair (1,3) & (2,0) gives 4",
          cells: ["(1,3):+2", "(2,0):-2", "(5,10):+5", "(6,-10):-16"],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "j" }],
        },
        state: [
          { label: "dq (y-x, x)", value: "[(2, 1), (-2, 2)]" },
          { label: "best", value: "4" },
        ],
        callout: "Front of deque always holds the best valid (y_i - x_i).",
      },
      {
        title: "Step 3: Point 2 = (5, 10) -> expire old points, push (5, 5)",
        explanation:
          "5 - 1 > 1 and 5 - 2 > 1, so both old entries pop. Push (10 - 5, 5) = (5, 5).",
        array: {
          label: "Window resets at (5,10)",
          cells: ["(1,3):+2", "(2,0):-2", "(5,10):+5", "(6,-10):-16"],
          window: [2, 2],
          highlights: [2],
          pointers: [{ index: 2, label: "j" }],
        },
        state: [
          { label: "dq (y-x, x)", value: "[(5, 5)]" },
          { label: "best", value: "4" },
        ],
        callout: "Expired points are popped once and never revisited.",
      },
      {
        title: "Step 4: Point 3 = (6, -10) -> pair with (5, 5) gives 1",
        explanation:
          "6 - 5 = 1 <= k. Value = 5 + (6 - 10) = 1 < 4. End of array -> return best = 4.",
        array: {
          label: "Final best = 4",
          cells: ["(1,3):+2", "(2,0):-2", "(5,10):+5", "(6,-10):-16"],
          window: [2, 3],
          highlights: [3],
          pointers: [{ index: 3, label: "j" }],
        },
        state: [
          { label: "Candidate", value: "5 + 6 - 10 = 1" },
          { label: "Return", value: "4" },
        ],
        callout: "O(n) time and O(n) space via monotonic deque.",
      },
    ],
  },

  // 1514: Path with Maximum Probability
  1514: {
    leetcodeId: 1514,
    description:
      "You are given an undirected weighted graph of n nodes (0 to n - 1) where edges[i] = [a, b] has a success probability succProb[i] in [0, 1]. Given start_node and end_node, find the path with the maximum probability of success to go from start_node to end_node and return that probability (or 0 if no path exists).",
    examples: [
      {
        input: "n = 3, edges = [[0,1],[1,2],[0,2]], succProb = [0.5,0.5,0.2], start = 0, end = 2",
        output: "0.25000",
        explanation: "Direct path 0->2 has probability 0.2, while 0->1->2 has 0.5 * 0.5 = 0.25.",
      },
      {
        input: "n = 3, edges = [[0,1]], succProb = [0.5], start = 0, end = 2",
        output: "0.00000",
        explanation: "Node 2 is unreachable from node 0, so probability is 0.",
      },
    ],
    constraints: [
      "2 <= n <= 10^4",
      "0 <= edges.length <= 2 * 10^4",
      "0 <= succProb[i] <= 1; no duplicate edges or self-loops.",
    ],
    analogy: {
      title: "Choosing the Most Reliable Series of Flight Connections",
      story:
        "Every flight leg has an on-time reliability between 0 and 1, and multiplying reliabilities along a route can only stay the same or shrink—just like adding non-negative distances can only stay the same or grow! That means Dijkstra's greedy rule works in reverse with a max-heap: always expand the node with the highest success probability so far, and the first time you pop the destination is guaranteed optimal.",
      mapping: [
        { concept: "Max-heap (-prob, node)", realWorld: "Always exploring the most reliable route first" },
        { concept: "prob * edge_prob", realWorld: "Combining independent on-time probabilities along a path" },
        { concept: "0 <= p <= 1", realWorld: "Guarantees extending a path never increases probability (Dijkstra invariant)" },
      ],
    },
    simpleSolution: {
      title: "Simple Bellman-Ford Relaxation",
      language: "python",
      timeComplexity: "O(V * E)",
      spaceComplexity: "O(V)",
      intuition:
        "Initialize prob[start] = 1.0 and relax all edges up to n - 1 times, updating prob[v] = max(prob[v], prob[u] * p) in both directions. Stop early if an entire pass makes no improvement.",
      code: `def maxProbability(n: int, edges: list[list[int]], succProb: list[float], start_node: int, end_node: int) -> float:
    prob = [0.0] * n
    prob[start_node] = 1.0

    for _ in range(n - 1):
        updated = False
        for (u, v), p in zip(edges, succProb):
            if prob[u] * p > prob[v]:
                prob[v] = prob[u] * p
                updated = True
            if prob[v] * p > prob[u]:
                prob[u] = prob[v] * p
                updated = True
        if not updated:
            break

    return prob[end_node]`,
    },
    optimalSolution: {
      title: "Optimal Max-Heap Dijkstra",
      language: "python",
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Use a max-heap (negated probabilities in Python's heapq) starting from (-1.0, start_node). The first time end_node is popped, its probability is the global maximum.",
      code: `import heapq
from collections import defaultdict

def maxProbability(n: int, edges: list[list[int]], succProb: list[float], start_node: int, end_node: int) -> float:
    adj = defaultdict(list)
    for (u, v), p in zip(edges, succProb):
        adj[u].append((v, p))
        adj[v].append((u, p))

    best = [0.0] * n
    best[start_node] = 1.0
    pq = [(-1.0, start_node)]

    while pq:
        neg_p, u = heapq.heappop(pq)
        p = -neg_p
        if u == end_node:
            return p
        if p < best[u]:
            continue
        for v, ep in adj[u]:
            np = p * ep
            if np > best[v]:
                best[v] = np
                heapq.heappush(pq, (-np, v))

    return 0.0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed max-heap at start = 0 with probability 1.0",
        explanation:
          "best = [1.0, 0.0, 0.0]. Pop (1.0, 0) and relax edges to 1 (0.5) and 2 (0.2).",
        graph: {
          label: "Expand node 0",
          nodes: [
            { id: "0", label: "0 (1.0)", x: 70, y: 90, highlight: true },
            { id: "1", label: "1 (0.5)", x: 190, y: 35 },
            { id: "2", label: "2 (0.2)", x: 290, y: 90 },
          ],
          edges: [
            { from: "0", to: "1", label: "0.5" },
            { from: "1", to: "2", label: "0.5" },
            { from: "0", to: "2", label: "0.2" },
          ],
        },
        state: [
          { label: "Max-Heap", value: "[(0.5, node 1), (0.2, node 2)]" },
          { label: "best", value: "[1.0, 0.5, 0.2]" },
        ],
        callout: "Node 1 (0.5) sits ahead of node 2 (0.2) in the max-heap.",
      },
      {
        title: "Step 2: Pop highest probability node 1 (0.5)",
        explanation:
          "Relax edge (1, 2): 0.5 * 0.5 = 0.25 > best[2] (0.2)! Push (0.25, 2) onto the heap.",
        graph: {
          label: "Relax (1, 2) -> 0.25 beats 0.2",
          nodes: [
            { id: "0", label: "0 (1.0)", x: 70, y: 90 },
            { id: "1", label: "1 (0.5)", x: 190, y: 35, highlight: true },
            { id: "2", label: "2 (0.25)", x: 290, y: 90, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "0.5" },
            { from: "1", to: "2", label: "0.5*" },
            { from: "0", to: "2", label: "0.2" },
          ],
        },
        state: [
          { label: "Max-Heap", value: "[(0.25, node 2), (0.2, node 2)]" },
          { label: "best[2]", value: "0.25" },
        ],
        callout: "Two-hop path beats the direct edge.",
      },
      {
        title: "Step 3: Pop destination node 2 with probability 0.25",
        explanation:
          "end_node = 2 is popped at 0.25. Because all probabilities <= 1, no future path can exceed 0.25 -> return 0.25.",
        graph: {
          label: "Optimal Path: 0 -> 1 -> 2 (0.25)",
          nodes: [
            { id: "0", label: "0", x: 70, y: 90, highlight: true },
            { id: "1", label: "1", x: 190, y: 35, highlight: true },
            { id: "2", label: "2 (0.25)", x: 290, y: 90, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "0.5*" },
            { from: "1", to: "2", label: "0.5*" },
            { from: "0", to: "2", label: "0.2" },
          ],
        },
        state: [
          { label: "Popped", value: "(0.25, node 2)" },
          { label: "Return", value: "0.25" },
        ],
        callout: "Early return on popping end_node saves unnecessary heap work.",
      },
    ],
  },

  // 1579: Remove Max Number of Edges to Keep Graph Fully Traversable
  1579: {
    leetcodeId: 1579,
    description:
      "Alice and Bob share an undirected graph of n nodes (1 to n) with 3 edge types: Type 1 (Alice only), Type 2 (Bob only), and Type 3 (both Alice and Bob). Return the maximum number of edges you can remove while ensuring both Alice and Bob can still fully traverse the entire graph, or -1 if either cannot traverse it.",
    examples: [
      {
        input: "n = 4, edges = [[3,1,2],[3,2,3],[1,1,3],[1,2,4],[1,1,2],[2,3,4]]",
        output: "2",
        explanation: "Keep both Type 3 edges (1-2, 2-3), Alice's (2-4), and Bob's (3-4). The other 2 edges are redundant and can be removed.",
      },
      {
        input: "n = 4, edges = [[3,2,3],[1,1,2],[2,3,4]]",
        output: "-1",
        explanation: "Alice cannot reach node 4 and Bob cannot reach node 1.",
      },
    ],
    constraints: [
      "1 <= n <= 10^5",
      "1 <= edges.length <= min(10^5, 3 * n * (n - 1) / 2)",
      "All tuples (type_i, u_i, v_i) are distinct.",
    ],
    analogy: {
      title: "Prioritizing Shared Carpool Bridges Over Single-User Bridges",
      story:
        "Every Type 3 shared bridge does double duty—it connects two islands for BOTH Alice and Bob using just 1 edge instead of 2! So greedily install useful Type 3 edges first in both Alice's and Bob's Union-Find maps. Then finish connecting any remaining gaps using Alice-only (Type 1) and Bob-only (Type 2) edges. Every edge that doesn't merge two disconnected components is safe to remove!",
      mapping: [
        { concept: "Type 3 edges first", realWorld: "Shared bridges save two separate edges by serving both people" },
        { concept: "Two separate DSUs (alice, bob)", realWorld: "Tracking Alice's and Bob's connectivity independently" },
        { concept: "len(edges) - kept", realWorld: "All edges that didn't reduce components can be deleted" },
      ],
    },
    simpleSolution: {
      title: "Simple Sort by Edge Type Descending + Two DSUs",
      language: "python",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Sort edges so Type 3 comes before Type 1 and Type 2. Process edges in sorted order using separate Alice and Bob Union-Find instances, counting how many edges are actually needed.",
      code: `class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n + 1))
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        self.parent[ra] = rb
        self.components -= 1
        return True

def maxNumEdgesToRemove(n: int, edges: list[list[int]]) -> int:
    alice, bob = DSU(n), DSU(n)
    kept = 0

    for t, u, v in sorted(edges, key=lambda e: -e[0]):
        if t == 3:
            if alice.union(u, v) | bob.union(u, v):
                kept += 1
        elif t == 1:
            if alice.union(u, v):
                kept += 1
        else:
            if bob.union(u, v):
                kept += 1

    if alice.components != 1 or bob.components != 1:
        return -1
    return len(edges) - kept`,
    },
    optimalSolution: {
      title: "Optimal Two-Pass DSU (No Sorting Required)",
      language: "python",
      timeComplexity: "O(V + E * alpha(V))",
      spaceComplexity: "O(V)",
      intuition:
        "Avoid the O(E log E) sort by making two linear passes over edges: first process all Type 3 edges (unioning into Alice's DSU and cloning/mirroring into Bob's), then process Type 1 and Type 2 edges.",
      code: `class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n + 1))
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        self.parent[ra] = rb
        self.components -= 1
        return True

def maxNumEdgesToRemove(n: int, edges: list[list[int]]) -> int:
    alice = DSU(n)
    kept = 0

    for t, u, v in edges:
        if t == 3 and alice.union(u, v):
            kept += 1

    bob = DSU(n)
    bob.parent = alice.parent[:]
    bob.components = alice.components

    for t, u, v in edges:
        if t == 1 and alice.union(u, v):
            kept += 1
        elif t == 2 and bob.union(u, v):
            kept += 1

    if alice.components != 1 or bob.components != 1:
        return -1
    return len(edges) - kept`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pass 1 — Process all Type 3 (shared) edges first",
        explanation:
          "For n=4, Type 3 edges (1,2) and (2,3) merge {1,2,3} for BOTH Alice and Bob. Clone Alice's DSU to Bob.",
        graph: {
          label: "After Type 3 edges (kept = 2)",
          nodes: [
            { id: "1", label: "1", x: 60, y: 80, highlight: true },
            { id: "2", label: "2", x: 150, y: 80, highlight: true },
            { id: "3", label: "3", x: 240, y: 80, highlight: true },
            { id: "4", label: "4", x: 330, y: 80 },
          ],
          edges: [
            { from: "1", to: "2", label: "T3*" },
            { from: "2", to: "3", label: "T3*" },
          ],
        },
        state: [
          { label: "Alice / Bob comps", value: "2 / 2 ({1,2,3}, {4})" },
          { label: "kept", value: "2" },
        ],
        callout: "Shared edges do double duty and are always optimal to keep first.",
      },
      {
        title: "Step 2: Pass 2 — Process Type 1 (Alice) and Type 2 (Bob)",
        explanation:
          "Alice: (1,3) & (1,2) are redundant (skip!), (2,4) merges {4} -> kept=3. Bob: (3,4) merges {4} -> kept=4.",
        graph: {
          label: "After Type 1 & Type 2 (kept = 4)",
          nodes: [
            { id: "1", label: "1", x: 60, y: 80, highlight: true },
            { id: "2", label: "2", x: 150, y: 80, highlight: true },
            { id: "3", label: "3", x: 240, y: 80, highlight: true },
            { id: "4", label: "4", x: 330, y: 80, highlight: true },
          ],
          edges: [
            { from: "1", to: "2", label: "T3" },
            { from: "2", to: "3", label: "T3" },
            { from: "2", to: "4", label: "T1*" },
            { from: "3", to: "4", label: "T2*" },
          ],
        },
        state: [
          { label: "Alice / Bob comps", value: "1 / 1 (both connected!)" },
          { label: "kept", value: "4 of 6" },
        ],
        callout: "Redundant edges (1,3) and (1,2) fail union and are discarded.",
      },
      {
        title: "Step 3: Return total edges - kept = 6 - 4 = 2",
        explanation:
          "Both Alice and Bob have 1 connected component, so removing 2 edges leaves the graph fully traversable for both.",
        array: {
          label: "Edge audit summary",
          cells: ["T3:1-2*", "T3:2-3*", "T1:1-3(X)", "T1:2-4*", "T1:1-2(X)", "T2:3-4*"],
          highlights: [2, 4],
        },
        state: [
          { label: "Removed", value: "6 - 4 = 2" },
          { label: "Return", value: "2" },
        ],
        callout: "Two linear passes avoid sorting -> O(V + E * alpha(V)).",
      },
    ],
  },
};
