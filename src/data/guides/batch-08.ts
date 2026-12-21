import type { ProblemGuide } from "./types";

export const BATCH_08_GUIDES: Record<number, ProblemGuide> = {
  // #515: Find Largest Value in Each Tree Row
  515: {
    leetcodeId: 515,
    description:
      "Given the root of a binary tree, return an array of the largest value in each row (level) of the tree (0-indexed).",
    examples: [
      {
        input: "root = [1,3,2,5,3,null,9]",
        output: "[1,3,9]",
        explanation: "Row 0 has [1] (max 1), row 1 has [3,2] (max 3), and row 2 has [5,3,9] (max 9).",
      },
      {
        input: "root = [1,2,3]",
        output: "[1,3]",
        explanation: "Row 0 has [1] (max 1) and row 1 has [2,3] (max 3).",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-2^31 <= Node.val <= 2^31 - 1",
    ],
    analogy: {
      title: "Tallest Person in Each Bleacher Row",
      story:
        "Imagine taking a class photo where students stand on tiered bleachers (tree levels). To record the tallest student in each row, you walk row by row from front to back. On each row, you scan everyone standing there, keep track of the tallest height you see, write that single number on your clipboard, and then step up to the next row.",
      mapping: [
        { concept: "BFS Queue", realWorld: "Roster of students standing on the current bleacher row" },
        { concept: "level_size = len(q)", realWorld: "Exact headcount of the row before stepping to the next" },
        { concept: "row_max", realWorld: "Tallest height recorded for the current row" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Grouping Nodes by Depth",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the entire tree with DFS, collecting all node values into a dictionary keyed by depth, then take the maximum of each depth's list.",
      code: `from collections import defaultdict

def largestValues(root) -> list[int]:
    levels = defaultdict(list)

    def dfs(node, depth):
        if not node:
            return
        levels[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 0)
    return [max(levels[d]) for d in range(len(levels))]`,
    },
    optimalSolution: {
      title: "Optimal Level-Order BFS (Track Running Row Max)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      intuition:
        "Process the tree one level at a time using a deque. For each level, maintain a single running maximum without storing the whole row's values.",
      code: `from collections import deque

def largestValues(root) -> list[int]:
    if not root:
        return []
    res = []
    q = deque([root])

    while q:
        row_max = float("-inf")
        for _ in range(len(q)):
            node = q.popleft()
            if node.val > row_max:
                row_max = node.val
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(row_max)

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Process Row 0 (root = 1)",
        explanation: "Queue starts with [1]. Level size is 1, so row_max = 1. Enqueue children 3 and 2.",
        graph: {
          label: "Tree — Row 0 active",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30, highlight: true },
            { id: "3", label: "3", x: 85, y: 90 },
            { id: "2", label: "2", x: 215, y: 90 },
            { id: "5", label: "5", x: 50, y: 150 },
            { id: "3b", label: "3", x: 120, y: 150 },
            { id: "9", label: "9", x: 250, y: 150 },
          ],
          edges: [
            { from: "1", to: "3" },
            { from: "1", to: "2" },
            { from: "3", to: "5" },
            { from: "3", to: "3b" },
            { from: "2", to: "9" },
          ],
        },
        state: [
          { label: "Queue", value: "[3, 2]" },
          { label: "row_max", value: "1" },
          { label: "res", value: "[1]" },
        ],
        callout: "Snapshot len(q) before looping so children stay in the next row.",
      },
      {
        title: "Step 2: Process Row 1 ([3, 2])",
        explanation: "Pop 3 and 2. Maximum is 3. Enqueue their children: 5, 3, and 9.",
        graph: {
          label: "Tree — Row 1 active",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30 },
            { id: "3", label: "3", x: 85, y: 90, highlight: true },
            { id: "2", label: "2", x: 215, y: 90, highlight: true },
            { id: "5", label: "5", x: 50, y: 150 },
            { id: "3b", label: "3", x: 120, y: 150 },
            { id: "9", label: "9", x: 250, y: 150 },
          ],
          edges: [
            { from: "1", to: "3" },
            { from: "1", to: "2" },
            { from: "3", to: "5" },
            { from: "3", to: "3b" },
            { from: "2", to: "9" },
          ],
        },
        state: [
          { label: "Queue", value: "[5, 3, 9]" },
          { label: "row_max", value: "3" },
          { label: "res", value: "[1, 3]" },
        ],
        callout: "Only one scalar row_max is kept per level.",
      },
      {
        title: "Step 3: Process Row 2 ([5, 3, 9]) & Finish",
        explanation: "Pop 5, 3, and 9. Maximum is 9. No more children exist, so return [1, 3, 9].",
        graph: {
          label: "Tree — Row 2 active",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30 },
            { id: "3", label: "3", x: 85, y: 90 },
            { id: "2", label: "2", x: 215, y: 90 },
            { id: "5", label: "5", x: 50, y: 150, highlight: true },
            { id: "3b", label: "3", x: 120, y: 150, highlight: true },
            { id: "9", label: "9", x: 250, y: 150, highlight: true },
          ],
          edges: [
            { from: "1", to: "3" },
            { from: "1", to: "2" },
            { from: "3", to: "5" },
            { from: "3", to: "3b" },
            { from: "2", to: "9" },
          ],
        },
        state: [
          { label: "Queue", value: "[]" },
          { label: "row_max", value: "9" },
          { label: "Return", value: "[1, 3, 9]" },
        ],
        callout: "Every node is enqueued and dequeued once -> O(n) time.",
      },
    ],
  },

  // #518: Coin Change II
  518: {
    leetcodeId: 518,
    description:
      "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the number of combinations that make up that amount. You may assume you have an infinite number of each kind of coin.",
    examples: [
      {
        input: "amount = 5, coins = [1,2,5]",
        output: "4",
        explanation: "There are 4 combinations: 5, 2+2+1, 2+1+1+1, and 1+1+1+1+1.",
      },
      {
        input: "amount = 3, coins = [2]",
        output: "0",
        explanation: "The amount 3 cannot be made using only coins of value 2.",
      },
    ],
    constraints: [
      "1 <= coins.length <= 300",
      "1 <= coins[i] <= 5000",
      "All values of coins are unique.",
      "0 <= amount <= 5000",
    ],
    analogy: {
      title: "Counting Cash Register Combinations One Tray at a Time",
      story:
        "Suppose you want to count unique ways to assemble \$5 using pennies, nickels, and quarters — where order does not matter (1+2 is the same as 2+1). If you unlock one coin tray at a time (first only 1-cent coins, then add 2-cent coins, then 5-cent coins), every new combination you build uses the newly unlocked coin on top of already-counted smaller totals, guaranteeing you never double-count different orderings.",
      mapping: [
        { concept: "Outer loop over coins", realWorld: "Unlocking one denomination tray at a time so order never repeats" },
        { concept: "dp[a]", realWorld: "Number of distinct ways to make total a with unlocked trays" },
        { concept: "dp[a] += dp[a - c]", realWorld: "Adding one coin c to every valid way of making (a - c)" },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Recursion with Memoization",
      language: "python",
      timeComplexity: "O(len(coins) * amount)",
      spaceComplexity: "O(len(coins) * amount)",
      intuition:
        "At coin index i and remaining sum rem, either take coins[i] (staying at i for unlimited reuse) or skip to i + 1. Memoize (i, rem) to avoid recomputation.",
      code: `from functools import lru_cache

def change(amount: int, coins: list[int]) -> int:
    @lru_cache(None)
    def dfs(i: int, rem: int) -> int:
        if rem == 0:
            return 1
        if rem < 0 or i == len(coins):
            return 0
        return dfs(i, rem - coins[i]) + dfs(i + 1, rem)

    return dfs(0, amount)`,
    },
    optimalSolution: {
      title: "Optimal 1D Unbounded Knapsack DP",
      language: "python",
      timeComplexity: "O(len(coins) * amount)",
      spaceComplexity: "O(amount)",
      intuition:
        "Maintain dp[0..amount] with dp[0] = 1. Iterate coins in the outer loop and amounts from coin to amount in the inner loop (left-to-right for unlimited reuse) to count combinations without order duplicates.",
      code: `def change(amount: int, coins: list[int]) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1

    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]

    return dp[amount]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize dp for amount = 5",
        explanation: "There is 1 way to make amount 0 (use no coins) and 0 ways for 1..5 before considering any coin.",
        array: {
          label: "dp[0..5] (initial)",
          cells: [1, 0, 0, 0, 0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "base" }],
        },
        state: [
          { label: "coins", value: "[1, 2, 5]" },
          { label: "coin", value: "none" },
          { label: "dp[5]", value: "0" },
        ],
        callout: "dp[0] = 1 seeds every coin combination.",
      },
      {
        title: "Step 2: Process coin = 1",
        explanation: "Sweep a from 1 to 5: dp[a] += dp[a - 1]. Every amount now has 1 way (all 1s).",
        array: {
          label: "dp[0..5] after coin = 1",
          cells: [1, 1, 1, 1, 1, 1],
          highlights: [1, 2, 3, 4, 5],
        },
        state: [
          { label: "coin", value: "1" },
          { label: "Rule", value: "dp[a] += dp[a - 1]" },
          { label: "dp[5]", value: "1" },
        ],
        callout: "Left-to-right sweep allows reusing coin 1 arbitrarily many times.",
      },
      {
        title: "Step 3: Process coin = 2",
        explanation: "Sweep a from 2 to 5: dp[2]=2, dp[3]=2, dp[4]=3, dp[5]=3 (adds 2+1+1+1 and 2+2+1).",
        array: {
          label: "dp[0..5] after coin = 2",
          cells: [1, 1, 2, 2, 3, 3],
          highlights: [2, 3, 4, 5],
          pointers: [{ index: 5, label: "1+2=3" }],
        },
        state: [
          { label: "coin", value: "2" },
          { label: "dp[5]", value: "dp[5] + dp[3] = 1 + 2 = 3" },
        ],
        callout: "Because coin 2 comes after coin 1, 1+2 and 2+1 are counted once.",
      },
      {
        title: "Step 4: Process coin = 5 & Return",
        explanation: "Only a = 5 is updated: dp[5] += dp[0] -> 3 + 1 = 4. Return 4.",
        array: {
          label: "dp[0..5] final",
          cells: [1, 1, 2, 2, 3, 4],
          highlights: [5],
          pointers: [{ index: 5, label: "ans=4" }],
        },
        state: [
          { label: "coin", value: "5" },
          { label: "Return", value: "4" },
        ],
        callout: "Swapping the two loops would count permutations instead of combinations.",
      },
    ],
  },

  // #523: Continuous Subarray Sum
  523: {
    leetcodeId: 523,
    description:
      "Given an integer array nums and an integer k, return true if nums has a good subarray or false otherwise. A good subarray is a contiguous subarray of length at least 2 whose elements sum to a multiple of k (0 is always a multiple of k).",
    examples: [
      {
        input: "nums = [23,2,4,6,7], k = 6",
        output: "true",
        explanation: "[2, 4] is a contiguous subarray of length 2 with sum 6, which is a multiple of 6.",
      },
      {
        input: "nums = [23,2,6,4,7], k = 13",
        output: "false",
        explanation: "No contiguous subarray of length >= 2 has a sum divisible by 13.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "0 <= nums[i] <= 10^9",
      "0 <= sum(nums[i]) <= 2^31 - 1",
      "1 <= k <= 2^31 - 1",
    ],
    analogy: {
      title: "Clock Hand Landing on the Exact Same Hour Twice",
      story:
        "Imagine walking around a k-hour clock where each number in nums advances the clock hand forward. If the clock hand points to the exact same hour at step j as it did at an earlier step i (at least 2 steps apart), the total hours walked between i and j must be an exact full number of rotations — a multiple of k.",
      mapping: [
        { concept: "prefix % k", realWorld: "Current hour the clock hand points to" },
        { concept: "first_seen[rem]", realWorld: "Earliest step where the hand hit that hour" },
        { concept: "i - first_seen[rem] >= 2", realWorld: "Ensuring at least 2 numbers were added between the two hits" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force Over All Subarrays",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Check every subarray starting at i and ending at j >= i + 1, maintaining a running sum and testing if total % k == 0.",
      code: `def checkSubarraySum(nums: list[int], k: int) -> bool:
    n = len(nums)
    for i in range(n):
        total = nums[i]
        for j in range(i + 1, n):
            total += nums[j]
            if total % k == 0:
                return True
    return False`,
    },
    optimalSolution: {
      title: "Optimal Prefix Sum Modulo HashMap",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(min(n, k))",
      intuition:
        "Two prefix sums with the same remainder mod k differ by a multiple of k. Store the earliest index of each remainder (seeded with {0: -1}); if a remainder repeats at distance >= 2, return True.",
      code: `def checkSubarraySum(nums: list[int], k: int) -> bool:
    first_seen = {0: -1}
    prefix = 0

    for i, x in enumerate(nums):
        prefix = (prefix + x) % k
        if prefix in first_seen:
            if i - first_seen[prefix] >= 2:
                return True
        else:
            first_seen[prefix] = i

    return False`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed map & process index 0 (23)",
        explanation: "Initialize first_seen = {0: -1}. At i = 0, prefix = 23 % 6 = 5. Store 5 -> 0.",
        array: {
          label: "nums = [23, 2, 4, 6, 7], k = 6",
          cells: [23, 2, 4, 6, 7],
          highlights: [0],
          pointers: [{ index: 0, label: "i=0" }],
        },
        state: [
          { label: "prefix % 6", value: "5" },
          { label: "first_seen", value: "{0: -1, 5: 0}" },
        ],
        callout: "Only record the FIRST index of a remainder to maximize subarray length.",
      },
      {
        title: "Step 2: Process index 1 (2)",
        explanation: "prefix = (5 + 2) % 6 = 1. Remainder 1 is new, so store 1 -> 1.",
        array: {
          label: "nums = [23, 2, 4, 6, 7], k = 6",
          cells: [23, 2, 4, 6, 7],
          highlights: [1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "prefix % 6", value: "1" },
          { label: "first_seen", value: "{0: -1, 5: 0, 1: 1}" },
        ],
        callout: "No duplicate remainder yet -> keep scanning.",
      },
      {
        title: "Step 3: Duplicate remainder at index 2 (4)",
        explanation: "prefix = (1 + 4) % 6 = 5. Remainder 5 was seen at index 0, and 2 - 0 = 2 >= 2! Return True.",
        array: {
          label: "Subarray [2, 4] sums to 6",
          cells: [23, 2, 4, 6, 7],
          window: [1, 2],
          highlights: [1, 2],
          pointers: [
            { index: 0, label: "rem=5" },
            { index: 2, label: "rem=5" },
          ],
        },
        state: [
          { label: "Match", value: "first_seen[5] = 0, i = 2" },
          { label: "Length", value: "2 - 0 = 2 >= 2" },
          { label: "Return", value: "True" },
        ],
        callout: "Same remainder mod k guarantees the slice between them is divisible by k.",
      },
    ],
  },

  // #542: 01 Matrix
  542: {
    leetcodeId: 542,
    description:
      "Given an m x n binary matrix mat, return the distance of the nearest 0 for each cell. The distance between two cells sharing a common edge is 1.",
    examples: [
      {
        input: "mat = [[0,0,0],[0,1,0],[0,0,0]]",
        output: "[[0,0,0],[0,1,0],[0,0,0]]",
        explanation: "The single 1 at (1,1) is directly adjacent to a 0, so its distance is 1.",
      },
      {
        input: "mat = [[0,0,0],[0,1,0],[1,1,1]]",
        output: "[[0,0,0],[0,1,0],[1,2,1]]",
        explanation: "Cell (2,1) is 2 steps away from the nearest 0 at (1,0), (1,2), or (0,1).",
      },
    ],
    constraints: [
      "m == mat.length, n == mat[i].length",
      "1 <= m, n <= 10^4",
      "1 <= m * n <= 10^4",
      "mat[i][j] is either 0 or 1, and there is at least one 0.",
    ],
    analogy: {
      title: "Floodwater Expanding Simultaneously From Every Drain",
      story:
        "Instead of standing on each dry tile (1) and hiking around to find the closest drain (0), flip the perspective: start water flowing out of ALL drains at once at t = 0. The water advances 1 tile per second in all 4 directions. The exact second water first reaches any tile is guaranteed to be its shortest distance to a drain.",
      mapping: [
        { concept: "Queue seeded with all 0s", realWorld: "All drains releasing water simultaneously at t = 0" },
        { concept: "dist[nr][nc] = dist[r][c] + 1", realWorld: "Water reaching an adjacent dry tile 1 second later" },
        { concept: "Unvisited marker (-1)", realWorld: "Dry tiles not yet touched by water" },
      ],
    },
    simpleSolution: {
      title: "Simple BFS From Every 1-Cell",
      language: "python",
      timeComplexity: "O((m * n)^2)",
      spaceComplexity: "O(m * n)",
      intuition:
        "For each cell with value 1, launch a fresh BFS until you hit the first 0 and record the step count.",
      code: `from collections import deque

def updateMatrix(mat: list[list[int]]) -> list[list[int]]:
    rows, cols = len(mat), len(mat[0])
    ans = [[0] * cols for _ in range(rows)]

    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                continue
            q = deque([(r, c, 0)])
            seen = {(r, c)}
            while q:
                cr, cc, d = q.popleft()
                if mat[cr][cc] == 0:
                    ans[r][c] = d
                    break
                for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:
                        seen.add((nr, nc))
                        q.append((nr, nc, d + 1))
    return ans`,
    },
    optimalSolution: {
      title: "Optimal Multi-Source BFS From All 0s",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Push every 0 into a deque with distance 0 and mark all 1s as -1 (unvisited). Expand outward layer by layer; the first time a -1 cell is reached, its distance is final.",
      code: `from collections import deque

def updateMatrix(mat: list[list[int]]) -> list[list[int]]:
    rows, cols = len(mat), len(mat[0])
    dist = [[-1] * cols for _ in range(rows)]
    q = deque()

    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                dist[r][c] = 0
                q.append((r, c))

    while q:
        r, c = q.popleft()
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))

    return dist`,
    },
    diagramSteps: [
      {
        title: "Step 1: Enqueue all 0-cells at distance 0",
        explanation: "Every 0 gets dist = 0 and enters the queue. Every 1 is initialized to '?' (-1).",
        grid: {
          label: "dist at wave 0",
          rows: [
            [0, 0, 0],
            [0, "?", 0],
            ["?", "?", "?"],
          ],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
            [1, 0],
            [1, 2],
          ],
          legend: [
            { symbol: "0", meaning: "Source cell (dist 0)" },
            { symbol: "?", meaning: "Unvisited 1-cell (-1)" },
          ],
        },
        state: [
          { label: "Queue", value: "all 5 zero cells" },
          { label: "Wave", value: "0" },
        ],
        callout: "Starting from all 0s together computes every shortest path in one pass.",
      },
      {
        title: "Step 2: Wave 1 fills neighbors of 0s",
        explanation: "Cells (1,1), (2,0), and (2,2) touch a 0, so they get distance 1 and enter the queue.",
        grid: {
          label: "dist after wave 1",
          rows: [
            [0, 0, 0],
            [0, 1, 0],
            [1, "?", 1],
          ],
          highlights: [
            [1, 1],
            [2, 0],
            [2, 2],
          ],
        },
        state: [
          { label: "Queue", value: "[(1,1), (2,0), (2,2)]" },
          { label: "Wave", value: "1" },
        ],
        callout: "Setting dist on enqueue prevents cells from being queued multiple times.",
      },
      {
        title: "Step 3: Wave 2 reaches (2,1) & finishes",
        explanation: "Popping (1,1) sets (2,1) to 1 + 1 = 2. No '?' cells remain -> return dist.",
        grid: {
          label: "dist final",
          rows: [
            [0, 0, 0],
            [0, 1, 0],
            [1, 2, 1],
          ],
          highlights: [[2, 1]],
        },
        state: [
          { label: "Queue", value: "[]" },
          { label: "dist[2][1]", value: "2" },
        ],
        callout: "Each cell is processed once -> O(m * n) time and space.",
      },
    ],
  },

  // #543: Diameter of Binary Tree
  543: {
    leetcodeId: 543,
    description:
      "Given the root of a binary tree, return the length of the diameter of the tree. The diameter is the length (number of edges) of the longest path between any two nodes in the tree; this path may or may not pass through the root.",
    examples: [
      {
        input: "root = [1,2,3,4,5]",
        output: "3",
        explanation: "The longest path is [4,2,1,3] or [5,2,1,3], which has 3 edges.",
      },
      {
        input: "root = [1,2]",
        output: "1",
        explanation: "The longest path is [1,2], which has 1 edge.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 10^4].",
      "-100 <= Node.val <= 100",
    ],
    analogy: {
      title: "Longest Cable Route Through Any Junction Box",
      story:
        "Think of a binary tree as a network of junction boxes connected by cables. At any junction box, the longest cable route that bends through that box equals the deepest wire going down its left side plus the deepest wire going down its right side. Meanwhile, to its parent above, the box can only report its single longest downward branch (not a bent U-turn).",
      mapping: [
        { concept: "left_h + right_h", realWorld: "Longest cable route bending through the current junction" },
        { concept: "1 + max(left_h, right_h)", realWorld: "Single deepest downward branch reported to the parent" },
        { concept: "best (global max)", realWorld: "Record of the longest route seen at any junction" },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Height Recomputation",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(h)",
      intuition:
        "At every node, compute the height of its left and right subtrees from scratch to find left_h + right_h, then recurse on both children.",
      code: `def diameterOfBinaryTree(root) -> int:
    def height(node) -> int:
        if not node:
            return 0
        return 1 + max(height(node.left), height(node.right))

    def dfs(node) -> int:
        if not node:
            return 0
        through_root = height(node.left) + height(node.right)
        return max(through_root, dfs(node.left), dfs(node.right))

    return dfs(root)`,
    },
    optimalSolution: {
      title: "Optimal Single-Pass Post-Order DFS",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Compute subtree heights bottom-up in one post-order pass. At each node, update the global diameter with left_h + right_h, and return 1 + max(left_h, right_h) to the parent.",
      code: `def diameterOfBinaryTree(root) -> int:
    best = 0

    def height(node) -> int:
        nonlocal best
        if not node:
            return 0
        left_h = height(node.left)
        right_h = height(node.right)
        best = max(best, left_h + right_h)
        return 1 + max(left_h, right_h)

    height(root)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Evaluate leaves 4 and 5",
        explanation: "Leaves 4 and 5 have left_h = 0, right_h = 0. Each updates best = max(0, 0) and returns height 1.",
        graph: {
          label: "Post-order at leaves 4, 5",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30 },
            { id: "2", label: "2", x: 90, y: 90 },
            { id: "3", label: "3", x: 210, y: 90 },
            { id: "4", label: "4 (h=1)", x: 50, y: 150, highlight: true },
            { id: "5", label: "5 (h=1)", x: 130, y: 150, highlight: true },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "4" },
            { from: "2", to: "5" },
          ],
        },
        state: [
          { label: "Node 4, 5", value: "return h = 1" },
          { label: "best", value: "0" },
        ],
        callout: "Bottom-up DFS visits every node only once.",
      },
      {
        title: "Step 2: Evaluate node 2 and leaf 3",
        explanation: "At node 2: left_h = 1, right_h = 1 -> path 4-2-5 has length 2 (best = 2), returns h = 2. Leaf 3 returns h = 1.",
        graph: {
          label: "Node 2 returns h=2, Node 3 returns h=1",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30 },
            { id: "2", label: "2 (h=2)", x: 90, y: 90, highlight: true },
            { id: "3", label: "3 (h=1)", x: 210, y: 90, highlight: true },
            { id: "4", label: "4", x: 50, y: 150 },
            { id: "5", label: "5", x: 130, y: 150 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "4" },
            { from: "2", to: "5" },
          ],
        },
        state: [
          { label: "At node 2", value: "left_h + right_h = 2" },
          { label: "best", value: "2" },
        ],
        callout: "Node 2 passes only its single deepest leg (h=2) upward.",
      },
      {
        title: "Step 3: Evaluate root 1 & return 3",
        explanation: "At root 1: left_h = 2, right_h = 1 -> path 4-2-1-3 has length 2 + 1 = 3. Update best = 3 and return.",
        graph: {
          label: "Root 1: diameter = 2 + 1 = 3",
          nodes: [
            { id: "1", label: "1 (d=3)", x: 150, y: 30, highlight: true },
            { id: "2", label: "2", x: 90, y: 90, highlight: true },
            { id: "3", label: "3", x: 210, y: 90, highlight: true },
            { id: "4", label: "4", x: 50, y: 150, highlight: true },
            { id: "5", label: "5", x: 130, y: 150 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "4" },
            { from: "2", to: "5" },
          ],
        },
        state: [
          { label: "At root 1", value: "left_h(2) + right_h(1) = 3" },
          { label: "Return", value: "3" },
        ],
        callout: "Diameter counts edges, not nodes: left_h + right_h directly gives edge count.",
      },
    ],
  },

  // #547: Number of Provinces
  547: {
    leetcodeId: 547,
    description:
      "There are n cities. Some of them are connected, while some are not. You are given an n x n adjacency matrix isConnected where isConnected[i][j] = 1 if city i and city j are directly connected, and 0 otherwise. Return the total number of provinces (connected components).",
    examples: [
      {
        input: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
        output: "2",
        explanation: "Cities 0 and 1 form one province, and city 2 forms a second province.",
      },
      {
        input: "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
        output: "3",
        explanation: "No two distinct cities are connected, so there are 3 separate provinces.",
      },
    ],
    constraints: [
      "1 <= n <= 200",
      "isConnected[i][j] is 0 or 1.",
      "isConnected[i][i] == 1 and isConnected[i][j] == isConnected[j][i].",
    ],
    analogy: {
      title: "Merging Rival Kingdoms Through Alliances",
      story:
        "Start with n independent cities, each its own tiny kingdom (provinces = n). Every time you discover a road connecting two cities from different kingdoms, they merge into a single province and the kingdom count drops by 1. If two cities are already in the same kingdom, the road is redundant and the count stays unchanged.",
      mapping: [
        { concept: "parent[i] = i", realWorld: "Each city initially rules its own independent province" },
        { concept: "find(x)", realWorld: "Looking up the capital city representing city x's province" },
        { concept: "union(i, j) -> provinces -= 1", realWorld: "Merging two provinces into one when a road links them" },
      ],
    },
    simpleSolution: {
      title: "Simple Graph DFS Over Adjacency Matrix",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Loop through each city. Whenever an unvisited city is found, increment the province count and run DFS to mark all cities reachable from it.",
      code: `def findCircleNum(isConnected: list[list[int]]) -> int:
    n = len(isConnected)
    visited = [False] * n
    provinces = 0

    def dfs(city: int):
        visited[city] = True
        for nxt in range(n):
            if isConnected[city][nxt] == 1 and not visited[nxt]:
                dfs(nxt)

    for i in range(n):
        if not visited[i]:
            provinces += 1
            dfs(i)

    return provinces`,
    },
    optimalSolution: {
      title: "Optimal Disjoint Set Union (Path Compression + Rank)",
      language: "python",
      timeComplexity: "O(n^2 * alpha(n))",
      spaceComplexity: "O(n)",
      intuition:
        "Start with n components. Scan the upper triangle of isConnected (j > i); whenever isConnected[i][j] == 1, union i and j and decrement the component count if their roots differed.",
      code: `def findCircleNum(isConnected: list[list[int]]) -> int:
    n = len(isConnected)
    parent = list(range(n))
    rank = [0] * n
    provinces = n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(n):
        for j in range(i + 1, n):
            if isConnected[i][j] == 1:
                ri, rj = find(i), find(j)
                if ri != rj:
                    if rank[ri] < rank[rj]:
                        ri, rj = rj, ri
                    parent[rj] = ri
                    if rank[ri] == rank[rj]:
                        rank[ri] += 1
                    provinces -= 1

    return provinces`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize 3 isolated cities",
        explanation: "Start with parent = [0, 1, 2] and provinces = 3.",
        graph: {
          label: "Cities before unions",
          nodes: [
            { id: "0", label: "0", x: 70, y: 90 },
            { id: "1", label: "1", x: 150, y: 90 },
            { id: "2", label: "2", x: 230, y: 90 },
          ],
          edges: [],
        },
        state: [
          { label: "parent", value: "[0, 1, 2]" },
          { label: "provinces", value: "3" },
        ],
        callout: "Every city starts as its own root.",
      },
      {
        title: "Step 2: Edge (0, 1) merges cities 0 and 1",
        explanation: "isConnected[0][1] == 1. find(0)=0 != find(1)=1, so set parent[1] = 0 and decrement provinces to 2.",
        graph: {
          label: "Union(0, 1)",
          nodes: [
            { id: "0", label: "0 (root)", x: 70, y: 90, highlight: true },
            { id: "1", label: "1", x: 150, y: 90, highlight: true },
            { id: "2", label: "2", x: 230, y: 90 },
          ],
          edges: [{ from: "0", to: "1", label: "road" }],
        },
        state: [
          { label: "parent", value: "[0, 0, 2]" },
          { label: "provinces", value: "2" },
        ],
        callout: "Only scanning j > i skips self-loops and duplicate symmetric entries.",
      },
      {
        title: "Step 3: Remaining pairs have no roads -> Return 2",
        explanation: "isConnected[0][2] == 0 and isConnected[1][2] == 0. City 2 stays separate. Return 2.",
        graph: {
          label: "Final 2 Provinces: {0,1} and {2}",
          nodes: [
            { id: "0", label: "0", x: 70, y: 90, highlight: true },
            { id: "1", label: "1", x: 150, y: 90, highlight: true },
            { id: "2", label: "2", x: 230, y: 90 },
          ],
          edges: [{ from: "0", to: "1" }],
        },
        state: [
          { label: "parent", value: "[0, 0, 2]" },
          { label: "Return", value: "2" },
        ],
        callout: "DSU tracks connected components dynamically in near-O(1) per edge.",
      },
    ],
  },

  // #560: Subarray Sum Equals K
  560: {
    leetcodeId: 560,
    description:
      "Given an array of integers nums and an integer k, return the total number of contiguous subarrays whose sum equals k.",
    examples: [
      {
        input: "nums = [1,1,1], k = 2",
        output: "2",
        explanation: "The two subarrays summing to 2 are [1,1] at indices [0..1] and [1,1] at indices [1..2].",
      },
      {
        input: "nums = [1,2,3], k = 3",
        output: "2",
        explanation: "The two subarrays summing to 3 are [1,2] and [3].",
      },
    ],
    constraints: [
      "1 <= nums.length <= 2 * 10^4",
      "-1000 <= nums[i] <= 1000",
      "-10^7 <= k <= 10^7",
    ],
    analogy: {
      title: "Odometer Checkpoints Along a Road Trip",
      story:
        "Imagine driving along a route that can go both uphill and downhill (positive and negative numbers), logging your running elevation (prefix sum) at every mile marker in a notebook. Whenever you arrive at a new marker with elevation E, you look up how many earlier markers had elevation (E - k). Every one of those earlier markers pairs with your current spot to form a stretch with net elevation gain k.",
      mapping: [
        { concept: "prefix", realWorld: "Current cumulative elevation at this mile marker" },
        { concept: "counts[prefix - k]", realWorld: "Number of past markers that sit exactly k below current elevation" },
        { concept: "counts = {0: 1}", realWorld: "Starting trailhead at elevation 0 before the first step" },
      ],
    },
    simpleSolution: {
      title: "Simple Nested Loop Over All Subarrays",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Fix each starting index i and extend j to the right, maintaining a running sum and incrementing ans whenever total == k.",
      code: `def subarraySum(nums: list[int], k: int) -> int:
    ans = 0
    n = len(nums)
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            if total == k:
                ans += 1
    return ans`,
    },
    optimalSolution: {
      title: "Optimal Prefix Sum + Frequency HashMap",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Because nums can contain negative numbers, sliding window fails. Instead, track frequencies of all prefix sums seen so far; at each element, add counts[prefix - k] to the answer before recording prefix.",
      code: `from collections import defaultdict

def subarraySum(nums: list[int], k: int) -> int:
    counts = defaultdict(int)
    counts[0] = 1
    prefix = 0
    ans = 0

    for x in nums:
        prefix += x
        ans += counts[prefix - k]
        counts[prefix] += 1

    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize counts = {0: 1} & read 1",
        explanation: "At i = 0, prefix = 1. Check counts[1 - 3] = counts[-2] = 0. Record prefix 1.",
        array: {
          label: "nums = [1, 2, 3], k = 3",
          cells: [1, 2, 3],
          highlights: [0],
          pointers: [{ index: 0, label: "p=1" }],
        },
        state: [
          { label: "need (p - k)", value: "-2 (0 hits)" },
          { label: "counts", value: "{0:1, 1:1}" },
          { label: "ans", value: "0" },
        ],
        callout: "Seeding {0: 1} allows subarrays starting at index 0 to be counted.",
      },
      {
        title: "Step 2: Read 2 -> prefix hits 3",
        explanation: "At i = 1, prefix = 3. Check counts[3 - 3] = counts[0] = 1! Found subarray [1, 2]. ans becomes 1.",
        array: {
          label: "Subarray [1, 2] sums to 3",
          cells: [1, 2, 3],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "p=3" }],
        },
        state: [
          { label: "need (p - k)", value: "0 (1 hit)" },
          { label: "counts", value: "{0:1, 1:1, 3:1}" },
          { label: "ans", value: "1" },
        ],
        callout: "Always query counts[prefix - k] BEFORE incrementing counts[prefix] (crucial when k = 0).",
      },
      {
        title: "Step 3: Read 3 -> prefix hits 6 & Return",
        explanation: "At i = 2, prefix = 6. Check counts[6 - 3] = counts[3] = 1! Found subarray [3]. Return ans = 2.",
        array: {
          label: "Subarray [3] sums to 3",
          cells: [1, 2, 3],
          window: [2, 2],
          highlights: [2],
          pointers: [{ index: 2, label: "p=6" }],
        },
        state: [
          { label: "need (p - k)", value: "3 (1 hit)" },
          { label: "Return", value: "2" },
        ],
        callout: "Works with negative numbers and zeros in strict O(n) time.",
      },
    ],
  },

  // #567: Permutation in String
  567: {
    leetcodeId: 567,
    description:
      "Given two strings s1 and s2, return true if s2 contains a permutation of s1 as a contiguous substring, or false otherwise.",
    examples: [
      {
        input: 's1 = "ab", s2 = "eidbaooo"',
        output: "true",
        explanation: 's2 contains "ba", which is a permutation of "ab".',
      },
      {
        input: 's1 = "ab", s2 = "eidboaoo"',
        output: "false",
        explanation: 'No length-2 contiguous substring of s2 has one "a" and one "b".',
      },
    ],
    constraints: [
      "1 <= s1.length, s2.length <= 10^4",
      "s1 and s2 consist of lowercase English letters.",
    ],
    analogy: {
      title: "Sliding a Scrabble Tile Frame Across a Letter Strip",
      story:
        "Suppose you have a hand of Scrabble tiles (s1) and a long strip of letters (s2). Cut a cardboard frame whose width equals the number of tiles in your hand and slide it one letter at a time along the strip. Each time the frame shifts right by 1, only one new letter enters on the right and one old letter leaves on the left. If the letter counts inside the frame match your hand, you found a permutation.",
      mapping: [
        { concept: "Fixed window of size len(s1)", realWorld: "Cardboard frame matching the size of your tile hand" },
        { concept: "win_count[26]", realWorld: "Live tally of letters currently visible inside the frame" },
        { concept: "matches == 26", realWorld: "Instant check that all 26 letter tallies match your hand" },
      ],
    },
    simpleSolution: {
      title: "Simple Sort Every Window of Length len(s1)",
      language: "python",
      timeComplexity: "O(n * m log m)",
      spaceComplexity: "O(m)",
      intuition:
        "Sort s1 once, then slice every contiguous substring of length len(s1) in s2 and compare its sorted characters against sorted(s1).",
      code: `def checkInclusion(s1: str, s2: str) -> bool:
    m, n = len(s1), len(s2)
    target = sorted(s1)
    for i in range(n - m + 1):
        if sorted(s2[i:i + m]) == target:
            return True
    return False`,
    },
    optimalSolution: {
      title: "Optimal Fixed-Size Sliding Window (26-Slot Frequency Array)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain two 26-element frequency arrays for s1 and the current len(s1) window in s2, plus a counter of how many of the 26 letters currently match. Update in O(1) as the window slides right.",
      code: `def checkInclusion(s1: str, s2: str) -> bool:
    m, n = len(s1), len(s2)
    if m > n:
        return False

    need = [0] * 26
    win = [0] * 26
    for i in range(m):
        need[ord(s1[i]) - 97] += 1
        win[ord(s2[i]) - 97] += 1

    matches = sum(1 for i in range(26) if need[i] == win[i])
    if matches == 26:
        return True

    for r in range(m, n):
        add_i = ord(s2[r]) - 97
        rem_i = ord(s2[r - m]) - 97

        if win[add_i] == need[add_i]:
            matches -= 1
        win[add_i] += 1
        if win[add_i] == need[add_i]:
            matches += 1

        if win[rem_i] == need[rem_i]:
            matches -= 1
        win[rem_i] -= 1
        if win[rem_i] == need[rem_i]:
            matches += 1

        if matches == 26:
            return True

    return False`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Initial window [0..1] ("ei")',
        explanation: 's1 = "ab" needs {a:1, b:1}. Initial window "ei" has {e:1, i:1}. Only 22 of 26 letters match.',
        array: {
          label: 's2 = "eidbaooo" (window size 2)',
          cells: ["e", "i", "d", "b", "a", "o", "o", "o"],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "L" },
            { index: 1, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"ei"' },
          { label: "matches", value: "22 / 26" },
        ],
        callout: "Window length stays locked at len(s1) = 2.",
      },
      {
        title: 'Step 2: Slide to [2..3] ("db")',
        explanation: 'After sliding past "id", window holds "db". "b" now matches need, raising matches to 24 / 26.',
        array: {
          label: 's2 = "eidbaooo"',
          cells: ["e", "i", "d", "b", "a", "o", "o", "o"],
          window: [2, 3],
          highlights: [3],
          pointers: [
            { index: 2, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"db"' },
          { label: "matches", value: "24 / 26" },
        ],
        callout: "Each slide touches only 2 frequency slots: entering char and leaving char.",
      },
      {
        title: 'Step 3: Slide to [3..4] ("ba") -> Match!',
        explanation: 'Add "a" and remove "d". Both "a" and "d" now match need -> matches == 26. Return True!',
        array: {
          label: 'Permutation "ba" found!',
          cells: ["e", "i", "d", "b", "a", "o", "o", "o"],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"ba"' },
          { label: "matches", value: "26 / 26" },
          { label: "Return", value: "True" },
        ],
        callout: "Tracking matches avoids scanning all 26 letters on every step -> O(n).",
      },
    ],
  },

  // #572: Subtree of Another Tree
  572: {
    leetcodeId: 572,
    description:
      "Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise. A subtree includes a node and all of its descendants.",
    examples: [
      {
        input: "root = [3,4,5,1,2], subRoot = [4,1,2]",
        output: "true",
        explanation: "The subtree rooted at node 4 in root matches subRoot identically.",
      },
      {
        input: "root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]",
        output: "false",
        explanation: "Node 2 has an extra child 0, so the subtree at 4 does not match subRoot.",
      },
    ],
    constraints: [
      "The number of nodes in root is in the range [1, 2000].",
      "The number of nodes in subRoot is in the range [1, 1000].",
      "-10^4 <= root.val, subRoot.val <= 10^4",
    ],
    analogy: {
      title: "Matching a Blueprint Stamp Against Every Branch of a Tree",
      story:
        "Suppose you hold a small transparent blueprint (subRoot) and want to know if it appears verbatim as a full branch of a larger tree (root). The straightforward way is holding the blueprint over each node to check for an exact match. The supercharged way is serializing each tree's exact shape (including empty markers) into a barcode string and checking if the small barcode appears inside the big barcode.",
      mapping: [
        { concept: "Preorder serialization with #", realWorld: "Unique barcode encoding both values and missing children" },
        { concept: "Leading delimiter (^)", realWorld: "Preventing '2' from falsely matching inside '12'" },
        { concept: "KMP / substring search", realWorld: "Scanning the big barcode for the blueprint barcode in linear time" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS + Exact Tree Comparison",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(h_root + h_sub)",
      intuition:
        "At every node of root, check if the subtree rooted there is identical to subRoot using a helper isSame(a, b); otherwise recurse into root.left and root.right.",
      code: `def isSubtree(root, subRoot) -> bool:
    def is_same(a, b) -> bool:
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False
        return is_same(a.left, b.left) and is_same(a.right, b.right)

    if not root:
        return False
    if is_same(root, subRoot):
        return True
    return isSubtree(root.left, subRoot) or isSubtree(root.right, subRoot)`,
    },
    optimalSolution: {
      title: "Optimal Preorder Serialization + Linear Substring Search",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(m + n)",
      intuition:
        "Serialize both trees in preorder with explicit null markers ('#') and value delimiters ('^'). A tree is a subtree if and only if its serialized string is a substring of the main tree's serialized string (checked in linear time via KMP).",
      code: `def isSubtree(root, subRoot) -> bool:
    def serialize(node, out: list[str]):
        if not node:
            out.append("#")
            return
        out.append(f"^{node.val}")
        serialize(node.left, out)
        serialize(node.right, out)

    s_tokens, p_tokens = [], []
    serialize(root, s_tokens)
    serialize(subRoot, p_tokens)

    # KMP over token lists for strict O(m + n)
    lps = [0] * len(p_tokens)
    j = 0
    for i in range(1, len(p_tokens)):
        while j > 0 and p_tokens[i] != p_tokens[j]:
            j = lps[j - 1]
        if p_tokens[i] == p_tokens[j]:
            j += 1
            lps[i] = j

    j = 0
    for tok in s_tokens:
        while j > 0 and tok != p_tokens[j]:
            j = lps[j - 1]
        if tok == p_tokens[j]:
            j += 1
            if j == len(p_tokens):
                return True
    return False`,
    },
    diagramSteps: [
      {
        title: "Step 1: Serialize subRoot into tokens",
        explanation: "Preorder traversal with '#' for nulls uniquely encodes subRoot = [4,1,2].",
        graph: {
          label: "subRoot = [4, 1, 2]",
          nodes: [
            { id: "4", label: "4", x: 150, y: 40, highlight: true },
            { id: "1", label: "1", x: 95, y: 110, highlight: true },
            { id: "2", label: "2", x: 205, y: 110, highlight: true },
          ],
          edges: [
            { from: "4", to: "1" },
            { from: "4", to: "2" },
          ],
        },
        state: [
          { label: "p_tokens", value: "[^4, ^1, #, #, ^2, #, #]" },
        ],
        callout: "Including '#' null markers prevents trees with different shapes from sharing a serialization.",
      },
      {
        title: "Step 2: Serialize root into tokens",
        explanation: "Preorder traversal of root = [3,4,5,1,2] produces its full token list.",
        array: {
          label: "s_tokens (root)",
          cells: ["^3", "^4", "^1", "#", "#", "^2", "#", "#", "^5", "#", "#"],
          highlights: [1, 2, 3, 4, 5, 6, 7],
          window: [1, 7],
        },
        state: [
          { label: "Pattern", value: "[^4, ^1, #, #, ^2, #, #]" },
          { label: "Found at", value: "indices 1..7" },
        ],
        callout: "Every subtree corresponds to a contiguous slice in preorder traversal.",
      },
      {
        title: "Step 3: KMP confirms exact match",
        explanation: "KMP scans s_tokens once and matches all 7 tokens of p_tokens starting at index 1 -> return True.",
        array: {
          label: "Matched slice [1..7]",
          cells: ["^3", "^4", "^1", "#", "#", "^2", "#", "#", "^5", "#", "#"],
          window: [1, 7],
          highlights: [1, 7],
          pointers: [
            { index: 1, label: "start" },
            { index: 7, label: "end" },
          ],
        },
        state: [
          { label: "j == len(p)", value: "7 == 7" },
          { label: "Return", value: "True" },
        ],
        callout: "Serialization + KMP reduces worst-case time from O(m * n) to O(m + n).",
      },
    ],
  },

  // #621: Task Scheduler
  621: {
    leetcodeId: 621,
    description:
      "You are given an array of CPU tasks, each labeled with a capital letter A to Z, and a non-negative cooling interval n. Each cycle allows completing one task or staying idle. Identical tasks must be separated by at least n intervals. Return the minimum number of intervals the CPU needs to finish all tasks.",
    examples: [
      {
        input: 'tasks = ["A","A","A","B","B","B"], n = 2',
        output: "8",
        explanation: "One optimal schedule is A -> B -> idle -> A -> B -> idle -> A -> B (8 intervals).",
      },
      {
        input: 'tasks = ["A","A","A","B","B","B"], n = 0',
        output: "6",
        explanation: "With cooldown 0, tasks can run back-to-back in 6 intervals.",
      },
    ],
    constraints: [
      "1 <= tasks.length <= 10^4",
      "tasks[i] is an uppercase English letter.",
      "0 <= n <= 100",
    ],
    analogy: {
      title: "Spacing Out Laundry Cycles With Drying Time",
      story:
        "Suppose you have 3 loads of whites (A) and a dryer cooldown of n = 2 slots between identical loads. Lay out the most frequent task first as pillars separated by n empty slots: [A _ _] [A _ _] [A]. All other tasks simply fill the empty gaps. If there are so many other tasks that they overflow the gaps, you never need any idle time at all — total time is just the number of tasks.",
      mapping: [
        { concept: "max_freq - 1 frames", realWorld: "Number of full cooldown blocks between the most frequent task" },
        { concept: "n + 1 frame width", realWorld: "One pillar task plus its n mandatory cooldown slots" },
        { concept: "count_max", realWorld: "Number of tasks tied for max_freq sitting in the final partial frame" },
      ],
    },
    simpleSolution: {
      title: "Simple Max-Heap + Cooldown Queue Simulation",
      language: "python",
      timeComplexity: "O(T * log 26)",
      spaceComplexity: "O(1)",
      intuition:
        "Always greedily execute the available task with the highest remaining frequency using a max-heap, and park executed tasks in a cooldown deque until time + n.",
      code: `import heapq
from collections import Counter, deque

def leastInterval(tasks: list[str], n: int) -> int:
    heap = [-cnt for cnt in Counter(tasks).values()]
    heapq.heapify(heap)
    cooldown = deque()  # (ready_time, neg_count)
    time = 0

    while heap or cooldown:
        time += 1
        if heap:
            cnt = heapq.heappop(heap) + 1
            if cnt != 0:
                cooldown.append((time + n, cnt))
        if cooldown and cooldown[0][0] == time:
            heapq.heappush(heap, cooldown.popleft()[1])

    return time`,
    },
    optimalSolution: {
      title: "Optimal Greedy Frame-Counting Formula",
      language: "python",
      timeComplexity: "O(T)",
      spaceComplexity: "O(1)",
      intuition:
        "The most frequent task (frequency max_f) creates (max_f - 1) full frames of size (n + 1), plus a final tail containing all count_max tasks tied at max_f. Answer is max(len(tasks), (max_f - 1) * (n + 1) + count_max).",
      code: `from collections import Counter

def leastInterval(tasks: list[str], n: int) -> int:
    freqs = list(Counter(tasks).values())
    max_f = max(freqs)
    count_max = freqs.count(max_f)
    framed = (max_f - 1) * (n + 1) + count_max
    return max(len(tasks), framed)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Count task frequencies",
        explanation: 'For tasks = ["A","A","A","B","B","B"] and n = 2: A appears 3 times, B appears 3 times. max_f = 3, count_max = 2.',
        array: {
          label: "Task counts",
          cells: ["A:3", "B:3"],
          highlights: [0, 1],
        },
        state: [
          { label: "max_f", value: "3" },
          { label: "count_max", value: "2 (A and B)" },
          { label: "n", value: "2" },
        ],
        callout: "Only the highest-frequency tasks can force idle slots.",
      },
      {
        title: "Step 2: Build (max_f - 1) frames of width (n + 1)",
        explanation: "Place A and B into 2 full frames of width 3, leaving 1 idle slot in each frame.",
        array: {
          label: "Schedule frames (width n+1 = 3)",
          cells: ["A", "B", "_", "A", "B", "_"],
          window: [0, 2],
          highlights: [2, 5],
          pointers: [
            { index: 0, label: "frame 1" },
            { index: 3, label: "frame 2" },
          ],
        },
        state: [
          { label: "Full frames", value: "(3 - 1) * (2 + 1) = 6 slots" },
        ],
        callout: "Each frame guarantees at least n = 2 intervals between identical tasks.",
      },
      {
        title: "Step 3: Append final tail of max-frequency tasks",
        explanation: "Append the last A and B (count_max = 2). Total = max(6, 6 + 2) = 8 intervals.",
        array: {
          label: "Final schedule (length 8)",
          cells: ["A", "B", "_", "A", "B", "_", "A", "B"],
          highlights: [6, 7],
          pointers: [{ index: 6, label: "tail (+2)" }],
        },
        state: [
          { label: "framed", value: "6 + 2 = 8" },
          { label: "Return", value: "max(6, 8) = 8" },
        ],
        callout: "If extra tasks overflow the gaps, max(len(tasks), framed) handles zero-idle schedules.",
      },
    ],
  },

  // #637: Average of Levels in Binary Tree
  637: {
    leetcodeId: 637,
    description:
      "Given the root of a binary tree, return the average value of the nodes on each level in the form of an array. Answers within 10^-5 of the actual answer are accepted.",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "[3.0,14.5,11.0]",
        explanation: "Level 0 avg is 3/1 = 3.0, level 1 is (9+20)/2 = 14.5, level 2 is (15+7)/2 = 11.0.",
      },
      {
        input: "root = [3,9,20,15,7]",
        output: "[3.0,14.5,11.0]",
        explanation: "Level sums are 3, 29, and 22 with counts 1, 2, and 2 respectively.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 10^4].",
      "-2^31 <= Node.val <= 2^31 - 1",
    ],
    analogy: {
      title: "Average Temperature on Each Floor of an Office Tower",
      story:
        "Walk through an office building one floor at a time with a thermometer. On each floor, you sum the readings from every room on that floor, divide by the number of rooms on that floor, jot down the floor's average, and then take the elevator up to the next floor.",
      mapping: [
        { concept: "BFS level loop", realWorld: "Visiting all rooms on one floor before moving up" },
        { concept: "level_sum", realWorld: "Sum of sensor readings on the current floor" },
        { concept: "level_sum / size", realWorld: "Average temperature recorded for that floor" },
      ],
    },
    simpleSolution: {
      title: "Simple DFS Collecting All Values Per Depth",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the tree with DFS, appending each node's value to a list for its depth, then compute sum(vals) / len(vals) for each level.",
      code: `from collections import defaultdict

def averageOfLevels(root) -> list[float]:
    levels = defaultdict(list)

    def dfs(node, depth):
        if not node:
            return
        levels[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 0)
    return [sum(levels[d]) / len(levels[d]) for d in range(len(levels))]`,
    },
    optimalSolution: {
      title: "Optimal Level-Order BFS With Running Level Sum",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      intuition:
        "Use a deque to process one level at a time. Accumulate level_sum over the exact level size and append level_sum / size without storing individual level arrays.",
      code: `from collections import deque

def averageOfLevels(root) -> list[float]:
    if not root:
        return []
    res = []
    q = deque([root])

    while q:
        size = len(q)
        level_sum = 0
        for _ in range(size):
            node = q.popleft()
            level_sum += node.val
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(level_sum / size)

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Level 0 — root 3",
        explanation: "Queue = [3], size = 1. Sum = 3, avg = 3.0. Enqueue children 9 and 20.",
        graph: {
          label: "Level 0 active",
          nodes: [
            { id: "3", label: "3", x: 150, y: 30, highlight: true },
            { id: "9", label: "9", x: 85, y: 90 },
            { id: "20", label: "20", x: 215, y: 90 },
            { id: "15", label: "15", x: 170, y: 150 },
            { id: "7", label: "7", x: 260, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "level_sum / size", value: "3 / 1 = 3.0" },
          { label: "res", value: "[3.0]" },
        ],
        callout: "Store size = len(q) before popping so newly added children belong to the next level.",
      },
      {
        title: "Step 2: Level 1 — nodes 9 and 20",
        explanation: "Pop 9 and 20 (size = 2). Sum = 29, avg = 14.5. Enqueue 15 and 7.",
        graph: {
          label: "Level 1 active",
          nodes: [
            { id: "3", label: "3", x: 150, y: 30 },
            { id: "9", label: "9", x: 85, y: 90, highlight: true },
            { id: "20", label: "20", x: 215, y: 90, highlight: true },
            { id: "15", label: "15", x: 170, y: 150 },
            { id: "7", label: "7", x: 260, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "level_sum / size", value: "29 / 2 = 14.5" },
          { label: "res", value: "[3.0, 14.5]" },
        ],
        callout: "Python ints have arbitrary precision, so level_sum never overflows.",
      },
      {
        title: "Step 3: Level 2 — nodes 15 and 7 & Return",
        explanation: "Pop 15 and 7 (size = 2). Sum = 22, avg = 11.0. Queue is empty -> return [3.0, 14.5, 11.0].",
        graph: {
          label: "Level 2 active",
          nodes: [
            { id: "3", label: "3", x: 150, y: 30 },
            { id: "9", label: "9", x: 85, y: 90 },
            { id: "20", label: "20", x: 215, y: 90 },
            { id: "15", label: "15", x: 170, y: 150, highlight: true },
            { id: "7", label: "7", x: 260, y: 150, highlight: true },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "level_sum / size", value: "22 / 2 = 11.0" },
          { label: "Return", value: "[3.0, 14.5, 11.0]" },
        ],
        callout: "Space is bounded by the widest level O(w) rather than all nodes.",
      },
    ],
  },

  // #647: Palindromic Substrings
  647: {
    leetcodeId: 647,
    description:
      "Given a string s, return the number of palindromic substrings in it. A substring is a contiguous sequence of characters within the string, and substrings with different start or end indices are counted separately even if they consist of the same characters.",
    examples: [
      {
        input: 's = "abc"',
        output: "3",
        explanation: 'Three palindromic substrings: "a", "b", "c".',
      },
      {
        input: 's = "aaa"',
        output: "6",
        explanation: 'Six palindromic substrings: "a", "a", "a", "aa", "aa", "aaa".',
      },
    ],
    constraints: [
      "1 <= s.length <= 1000",
      "s consists of lowercase English letters.",
    ],
    analogy: {
      title: "Ripples Expanding Outward From Every Mirror Line",
      story:
        "Every palindrome is symmetric around a center — either sitting directly on a character (for odd lengths like 'aba') or sitting on the gap between two characters (for even lengths like 'abba'). Place a mirror at each of the 2n - 1 possible centers and step two fingers outward in opposite directions; every matching pair you see counts as another distinct palindrome.",
      mapping: [
        { concept: "expand(i, i)", realWorld: "Mirror placed directly on character i (odd-length palindromes)" },
        { concept: "expand(i, i + 1)", realWorld: "Mirror placed in the gap between i and i + 1 (even-length palindromes)" },
        { concept: "while s[l] == s[r]", realWorld: "Stepping both fingers outward as long as the reflection matches" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force Check Every Substring",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(1)",
      intuition:
        "Enumerate every (i, j) pair and check whether s[i..j] reads the same forwards and backwards.",
      code: `def countSubstrings(s: str) -> int:
    n = len(s)
    count = 0
    for i in range(n):
        for j in range(i, n):
            l, r = i, j
            while l < r and s[l] == s[r]:
                l += 1
                r -= 1
            if l >= r:
                count += 1
    return count`,
    },
    optimalSolution: {
      title: "Optimal Expand Around Every Center",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For each index i, expand outward from both the odd center (i, i) and the even center (i, i + 1), incrementing total for every matching pair. Uses O(1) extra space instead of an O(n^2) DP table.",
      code: `def countSubstrings(s: str) -> int:
    n = len(s)
    total = 0

    def expand(l: int, r: int) -> int:
        found = 0
        while l >= 0 and r < n and s[l] == s[r]:
            found += 1
            l -= 1
            r += 1
        return found

    for i in range(n):
        total += expand(i, i)
        total += expand(i, i + 1)

    return total`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Centers at i = 0 ("a" and "aa")',
        explanation: 'Odd center (0,0) finds "a" (+1). Even center (0,1) finds "aa" (+1). Total = 2.',
        array: {
          label: 's = "aaa"',
          cells: ["a", "a", "a"],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "L" },
            { index: 1, label: "R" },
          ],
        },
        state: [
          { label: "Found at i=0", value: '"a", "aa" (+2)' },
          { label: "total", value: "2" },
        ],
        callout: "Always test both odd (i, i) and even (i, i+1) centers at every index.",
      },
      {
        title: 'Step 2: Centers at i = 1 ("a", "aaa", and "aa")',
        explanation: 'Odd center (1,1) finds "a" then expands to "aaa" (+2). Even center (1,2) finds "aa" (+1). Total = 5.',
        array: {
          label: 's = "aaa" (expanding from center 1)',
          cells: ["a", "a", "a"],
          window: [0, 2],
          highlights: [0, 1, 2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "Found at i=1", value: '"a", "aaa", "aa" (+3)' },
          { label: "total", value: "5" },
        ],
        callout: "Expanding stops immediately on the first mismatch or boundary.",
      },
      {
        title: 'Step 3: Center at i = 2 ("a") & Return 6',
        explanation: 'Odd center (2,2) finds "a" (+1). Even center (2,3) is out of bounds (+0). Return 6.',
        array: {
          label: 's = "aaa"',
          cells: ["a", "a", "a"],
          window: [2, 2],
          highlights: [2],
          pointers: [{ index: 2, label: "L,R" }],
        },
        state: [
          { label: "Found at i=2", value: '"a" (+1)' },
          { label: "Return", value: "6" },
        ],
        callout: "O(n^2) time with O(1) space — strictly better space than 2D DP.",
      },
    ],
  },

  // #648: Replace Words
  648: {
    leetcodeId: 648,
    description:
      "In English, we have a concept called root, which can be followed by some other word to form a longer word (derivative). Given a dictionary consisting of many roots and a sentence of words separated by spaces, replace all derivatives in the sentence with the shortest root forming it, and return the resulting sentence.",
    examples: [
      {
        input: 'dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery"',
        output: '"the cat was rat by the bat"',
        explanation: '"cattle" -> "cat", "rattled" -> "rat", "battery" -> "bat".',
      },
      {
        input: 'dictionary = ["a","b","c"], sentence = "aadsfasf absbs bbab cadsfafs"',
        output: '"a a b c"',
        explanation: "Each word starts with a 1-letter root from the dictionary.",
      },
    ],
    constraints: [
      "1 <= dictionary.length <= 1000",
      "1 <= dictionary[i].length <= 100",
      "1 <= sentence.length <= 10^6",
      "All strings consist of lowercase English letters (and spaces in sentence).",
    ],
    analogy: {
      title: "Auto-Completing Abbreviations With a Letter-by-Letter Filing Tree",
      story:
        "Store every root word in a branching letter tree (Trie), sticking a green flag on the last letter of each root. To shorten any word in the sentence, walk down the tree letter by letter. The instant you hit a green flag, stop immediately — that is guaranteed to be the shortest matching root. If you hit a dead end before seeing a flag, keep the original word untouched.",
      mapping: [
        { concept: "Trie nodes", realWorld: "Letter-by-letter branches storing all dictionary roots" },
        { concept: "is_end flag", realWorld: "Green flag marking a valid root word" },
        { concept: "Early stop on is_end", realWorld: "Guaranteeing we pick the shortest possible prefix root" },
      ],
    },
    simpleSolution: {
      title: "Simple Hash Set Prefix Slicing",
      language: "python",
      timeComplexity: "O(D * L + S * W^2)",
      spaceComplexity: "O(D * L)",
      intuition:
        "Put all roots in a set. For each word in the sentence, test every prefix word[:i] from shortest to longest and replace with the first match found.",
      code: `def replaceWords(dictionary: list[str], sentence: str) -> str:
    roots = set(dictionary)
    out = []

    for word in sentence.split():
        replaced = word
        for i in range(1, len(word) + 1):
            if word[:i] in roots:
                replaced = word[:i]
                break
        out.append(replaced)

    return " ".join(out)`,
    },
    optimalSolution: {
      title: "Optimal Trie With Early-Exit Shortest Prefix Lookup",
      language: "python",
      timeComplexity: "O(D * L + S)",
      spaceComplexity: "O(D * L)",
      intuition:
        "Insert all roots into a Trie. For each word, walk down the Trie character by character; stop and return the prefix on the first end-of-word marker, or return the full word if a branch is missing.",
      code: `def replaceWords(dictionary: list[str], sentence: str) -> str:
    trie = {}
    for root in dictionary:
        node = trie
        for ch in root:
            node = node.setdefault(ch, {})
        node["#"] = root

    def shorten(word: str) -> str:
        node = trie
        for ch in word:
            if ch not in node:
                return word
            node = node[ch]
            if "#" in node:
                return node["#"]
        return word

    return " ".join(shorten(w) for w in sentence.split())`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Build Trie from ["cat", "bat"]',
        explanation: 'Insert "cat" and "bat" into the Trie, marking terminal nodes with "#".',
        graph: {
          label: "Trie with roots 'cat' and 'bat'",
          nodes: [
            { id: "r", label: "root", x: 150, y: 25 },
            { id: "c", label: "c", x: 90, y: 75 },
            { id: "a1", label: "a", x: 90, y: 120 },
            { id: "t1", label: "t (#)", x: 90, y: 165, highlight: true },
            { id: "b", label: "b", x: 210, y: 75 },
            { id: "a2", label: "a", x: 210, y: 120 },
            { id: "t2", label: "t (#)", x: 210, y: 165, highlight: true },
          ],
          edges: [
            { from: "r", to: "c", directed: true },
            { from: "c", to: "a1", directed: true },
            { from: "a1", to: "t1", directed: true },
            { from: "r", to: "b", directed: true },
            { from: "b", to: "a2", directed: true },
            { from: "a2", to: "t2", directed: true },
          ],
        },
        state: [
          { label: "Roots", value: '"cat", "bat"' },
        ],
        callout: "Storing the root string at '#' avoids rebuilding the prefix string.",
      },
      {
        title: 'Step 2: Lookup "cattle" -> hits "#" at "t"',
        explanation: 'Walk c -> a -> t. Node "t" contains "#", so stop immediately and return "cat" without reading "tle".',
        graph: {
          label: 'Tracing "cattle" stops at "cat"',
          nodes: [
            { id: "r", label: "root", x: 150, y: 25, highlight: true },
            { id: "c", label: "c", x: 90, y: 75, highlight: true },
            { id: "a1", label: "a", x: 90, y: 120, highlight: true },
            { id: "t1", label: "t (#)", x: 90, y: 165, highlight: true },
            { id: "b", label: "b", x: 210, y: 75 },
            { id: "a2", label: "a", x: 210, y: 120 },
            { id: "t2", label: "t (#)", x: 210, y: 165 },
          ],
          edges: [
            { from: "r", to: "c", directed: true },
            { from: "c", to: "a1", directed: true },
            { from: "a1", to: "t1", directed: true },
            { from: "r", to: "b", directed: true },
            { from: "b", to: "a2", directed: true },
            { from: "a2", to: "t2", directed: true },
          ],
        },
        state: [
          { label: "Input word", value: '"cattle"' },
          { label: "Output", value: '"cat"' },
        ],
        callout: "First '#' encountered is always the shortest root.",
      },
      {
        title: 'Step 3: Lookup "the" -> dead end at "t"',
        explanation: 'Root has no child "t", so abort immediately in O(1) and keep "the" unchanged.',
        array: {
          label: "Transformed sentence words",
          cells: ["the", "cat", "was", "rat", "by", "the", "bat"],
          highlights: [1, 3, 6],
        },
        state: [
          { label: "Non-matching word", value: '"the" -> "the" (1 step)' },
          { label: "Total time", value: "O(len(sentence))" },
        ],
        callout: "Non-matching words fail on their very first missing character.",
      },
    ],
  },

  // #677: Map Sum Pairs
  677: {
    leetcodeId: 677,
    description:
      "Design a map that allows you to: (1) insert(key, val) which maps string key to integer val (overwriting if key already exists), and (2) sum(prefix) which returns the sum of all pairs' values whose key starts with prefix.",
    examples: [
      {
        input: 'insert("apple", 3), sum("ap"), insert("app", 2), sum("ap")',
        output: "null, 3, null, 5",
        explanation: 'First sum("ap") = 3 ("apple"). After inserting "app" = 2, sum("ap") = 3 + 2 = 5.',
      },
      {
        input: 'insert("apple", 3), insert("apple", 5), sum("app")',
        output: "null, null, 5",
        explanation: 'Overwriting "apple" from 3 to 5 updates the prefix sum to 5 (delta = +2).',
      },
    ],
    constraints: [
      "1 <= key.length, prefix.length <= 50",
      "key and prefix consist of only lowercase English letters.",
      "1 <= val <= 1000",
      "At most 50 calls will be made to insert and sum.",
    ],
    analogy: {
      title: "Department Budget Rollup Tree",
      story:
        "Think of a company org chart shaped like a Trie where every node holds the total budget of its entire subtree. When a team's budget changes from \$3k to \$5k, you compute the difference (delta = +\$2k) and add that delta to every manager along the path from the CEO down to that team. Later, asking for any division's total budget is a single direct walk to that division's node.",
      mapping: [
        { concept: "delta = val - prev_val", realWorld: "Net budget change when an existing key is overwritten" },
        { concept: "node.score += delta", realWorld: "Updating every ancestor manager along the key's path" },
        { concept: "sum(prefix)", realWorld: "Reading the pre-aggregated subtotal directly at the prefix node" },
      ],
    },
    simpleSolution: {
      title: "Simple Dictionary Scan on Every sum()",
      language: "python",
      timeComplexity: "insert O(1), sum O(N * P)",
      spaceComplexity: "O(N * L)",
      intuition:
        "Store key -> val in a plain dictionary. On sum(prefix), iterate over every stored key and add its value if key.startswith(prefix).",
      code: `class MapSum:
    def __init__(self):
        self.data = {}

    def insert(self, key: str, val: int) -> None:
        self.data[key] = val

    def sum(self, prefix: str) -> int:
        return sum(v for k, v in self.data.items() if k.startswith(prefix))`,
    },
    optimalSolution: {
      title: "Optimal Trie With Prefix Subtree Scores + Delta Updates",
      language: "python",
      timeComplexity: "insert O(L), sum O(P)",
      spaceComplexity: "O(N * L)",
      intuition:
        "Keep a key -> val map to compute delta = val - prev_val on insert. Add delta to every Trie node along key so sum(prefix) simply walks down prefix and returns node.score in O(len(prefix)).",
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.score = 0

class MapSum:
    def __init__(self):
        self.root = TrieNode()
        self.vals = {}

    def insert(self, key: str, val: int) -> None:
        delta = val - self.vals.get(key, 0)
        self.vals[key] = val
        node = self.root
        for ch in key:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
            node.score += delta

    def sum(self, prefix: str) -> int:
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return 0
            node = node.children[ch]
        return node.score`,
    },
    diagramSteps: [
      {
        title: 'Step 1: insert("apple", 3)',
        explanation: 'delta = 3 - 0 = 3. Create path a->p->p->l->e and add +3 to each node.',
        graph: {
          label: 'Trie after insert("apple", 3)',
          nodes: [
            { id: "r", label: "root", x: 40, y: 90 },
            { id: "a", label: "a:3", x: 95, y: 90, highlight: true },
            { id: "p1", label: "p:3", x: 150, y: 90, highlight: true },
            { id: "p2", label: "p:3", x: 205, y: 90, highlight: true },
            { id: "l", label: "l:3", x: 260, y: 90, highlight: true },
          ],
          edges: [
            { from: "r", to: "a", directed: true },
            { from: "a", to: "p1", directed: true },
            { from: "p1", to: "p2", directed: true },
            { from: "p2", to: "l", directed: true },
          ],
        },
        state: [
          { label: "vals", value: '{"apple": 3}' },
          { label: "delta", value: "+3" },
        ],
        callout: "Every prefix node stores the live sum of all keys beneath it.",
      },
      {
        title: 'Step 2: insert("app", 2)',
        explanation: 'delta = 2 - 0 = 2. Walk a->p->p and add +2 to those three nodes (scores become 5).',
        graph: {
          label: 'Trie after insert("app", 2)',
          nodes: [
            { id: "r", label: "root", x: 40, y: 90 },
            { id: "a", label: "a:5", x: 95, y: 90, highlight: true },
            { id: "p1", label: "p:5", x: 150, y: 90, highlight: true },
            { id: "p2", label: "p:5", x: 205, y: 90, highlight: true },
            { id: "l", label: "l:3", x: 260, y: 90 },
          ],
          edges: [
            { from: "r", to: "a", directed: true },
            { from: "a", to: "p1", directed: true },
            { from: "p1", to: "p2", directed: true },
            { from: "p2", to: "l", directed: true },
          ],
        },
        state: [
          { label: "vals", value: '{"apple": 3, "app": 2}' },
          { label: "delta", value: "+2" },
        ],
        callout: "If 'app' is later updated to 4, delta = 4 - 2 = +2 keeps all ancestors exact.",
      },
      {
        title: 'Step 3: sum("ap") returns 5 in O(2)',
        explanation: 'Walk root -> a -> p and return p.score = 5 directly without traversing any deeper.',
        graph: {
          label: 'sum("ap") reads node p:5',
          nodes: [
            { id: "r", label: "root", x: 40, y: 90 },
            { id: "a", label: "a:5", x: 95, y: 90 },
            { id: "p1", label: "p:5", x: 150, y: 90, highlight: true },
            { id: "p2", label: "p:5", x: 205, y: 90 },
            { id: "l", label: "l:3", x: 260, y: 90 },
          ],
          edges: [
            { from: "r", to: "a", directed: true },
            { from: "a", to: "p1", directed: true },
            { from: "p1", to: "p2", directed: true },
            { from: "p2", to: "l", directed: true },
          ],
        },
        state: [
          { label: 'sum("ap")', value: "5" },
          { label: "Query time", value: "O(len(prefix))" },
        ],
        callout: "Pre-aggregating deltas makes prefix queries independent of the number of stored keys.",
      },
    ],
  },

  // #684: Redundant Connection
  684: {
    leetcodeId: 684,
    description:
      "In an undirected graph that started as a tree with n nodes labeled 1 to n, one additional edge was added. Given edges (a 2D array of [u, v] pairs), return an edge that can be removed so the resulting graph is a tree of n nodes. If multiple answers exist, return the edge that occurs last in the input.",
    examples: [
      {
        input: "edges = [[1,2],[1,3],[2,3]]",
        output: "[2,3]",
        explanation: "Edges [1,2] and [1,3] connect all three nodes; adding [2,3] closes a cycle.",
      },
      {
        input: "edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]",
        output: "[1,4]",
        explanation: "Edge [1,4] connects two nodes already in the same component, creating the cycle 1-2-3-4-1.",
      },
    ],
    constraints: [
      "n == edges.length",
      "3 <= n <= 1000",
      "edges[i].length == 2 and 1 <= u < v <= n",
      "There are no repeated edges, and the graph is connected.",
    ],
    analogy: {
      title: "Spotting the Bridge That Creates a Loop Between Connected Islands",
      story:
        "Build bridges one by one in the given order. Before laying down a new bridge between island u and island v, check if you can already drive from u to v using existing bridges. The very first bridge that links two islands already in the same connected network must be the extra loop-forming bridge — and because we process edges in order, it is automatically the last edge of the cycle in the input.",
      mapping: [
        { concept: "find(u) == find(v)", realWorld: "Islands u and v are already reachable from each other" },
        { concept: "union(u, v)", realWorld: "Building a tree bridge that merges two separate island groups" },
        { concept: "First failed union", realWorld: "The exact redundant edge closing the unique cycle" },
      ],
    },
    simpleSolution: {
      title: "Simple Incremental Graph DFS Cycle Check",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Build the adjacency list edge by edge. Before adding [u, v], run DFS to test if v is already reachable from u; if so, [u, v] is the redundant edge.",
      code: `from collections import defaultdict

def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    graph = defaultdict(list)

    def reachable(src: int, dst: int, seen: set[int]) -> bool:
        if src == dst:
            return True
        seen.add(src)
        for nxt in graph[src]:
            if nxt not in seen and reachable(nxt, dst, seen):
                return True
        return False

    for u, v in edges:
        if u in graph and v in graph and reachable(u, v, set()):
            return [u, v]
        graph[u].append(v)
        graph[v].append(u)
    return []`,
    },
    optimalSolution: {
      title: "Optimal Disjoint Set Union (Union-Find)",
      language: "python",
      timeComplexity: "O(n * alpha(n))",
      spaceComplexity: "O(n)",
      intuition:
        "Process edges in order using DSU with path compression and union by rank. Whenever find(u) == find(v), [u, v] closes the cycle and is returned immediately.",
      code: `def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    n = len(edges)
    parent = list(range(n + 1))
    rank = [0] * (n + 1)

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return [u, v]
        if rank[ru] < rank[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        if rank[ru] == rank[rv]:
            rank[ru] += 1

    return []`,
    },
    diagramSteps: [
      {
        title: "Step 1: Add edge [1, 2]",
        explanation: "find(1) = 1 != find(2) = 2. Union(1, 2) -> parent[2] = 1.",
        graph: {
          label: "After edge [1, 2]",
          nodes: [
            { id: "1", label: "1", x: 150, y: 40, highlight: true },
            { id: "2", label: "2", x: 80, y: 130, highlight: true },
            { id: "3", label: "3", x: 220, y: 130 },
          ],
          edges: [{ from: "1", to: "2" }],
        },
        state: [
          { label: "Edge", value: "[1, 2] -> merged" },
          { label: "parent", value: "[_, 1, 1, 3]" },
        ],
        callout: "No cycle yet; components are {1,2} and {3}.",
      },
      {
        title: "Step 2: Add edge [1, 3]",
        explanation: "find(1) = 1 != find(3) = 3. Union(1, 3) -> parent[3] = 1.",
        graph: {
          label: "After edge [1, 3]",
          nodes: [
            { id: "1", label: "1", x: 150, y: 40, highlight: true },
            { id: "2", label: "2", x: 80, y: 130 },
            { id: "3", label: "3", x: 220, y: 130, highlight: true },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
          ],
        },
        state: [
          { label: "Edge", value: "[1, 3] -> merged" },
          { label: "parent", value: "[_, 1, 1, 1]" },
        ],
        callout: "All nodes are now connected into a single tree.",
      },
      {
        title: "Step 3: Edge [2, 3] detects cycle -> Return [2, 3]",
        explanation: "find(2) = 1 == find(3) = 1! Both endpoints share root 1, so [2, 3] is redundant.",
        graph: {
          label: "Cycle closed by [2, 3]",
          nodes: [
            { id: "1", label: "1", x: 150, y: 40 },
            { id: "2", label: "2", x: 80, y: 130, highlight: true },
            { id: "3", label: "3", x: 220, y: 130, highlight: true },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "3", label: "redundant" },
          ],
        },
        state: [
          { label: "find(2), find(3)", value: "1, 1 (same!)" },
          { label: "Return", value: "[2, 3]" },
        ],
        callout: "Near-linear O(n * alpha(n)) time using Union-Find.",
      },
    ],
  },

  // #692: Top K Frequent Words
  692: {
    leetcodeId: 692,
    description:
      "Given an array of strings words and an integer k, return the k most frequent strings. Sort the answer by frequency from highest to lowest, and sort words with the same frequency in lexicographical (alphabetical) order.",
    examples: [
      {
        input: 'words = ["i","love","leetcode","i","love","coding"], k = 2',
        output: '["i","love"]',
        explanation: '"i" and "love" both appear twice; "i" comes before "love" alphabetically.',
      },
      {
        input: 'words = ["the","day","is","sunny","the","the","the","sunny","is","is"], k = 4',
        output: '["the","is","sunny","day"]',
        explanation: 'Frequencies are the(4), is(3), sunny(2), day(1).',
      },
    ],
    constraints: [
      "1 <= words.length <= 500",
      "1 <= words[i].length <= 10",
      "words[i] consists of lowercase English letters.",
      "k is in the range [1, number of unique words].",
    ],
    analogy: {
      title: "VIP Leaderboard With Only k Seats",
      story:
        "Imagine maintaining a Top-k bestseller board at a bookstore. Rather than sorting all 10,000 books, keep a small podium of size k ordered by the WEAKEST entry on top (lowest sales, or alphabetically LAST on a tie). Whenever a new book arrives, put it on the podium and evict whoever is currently weakest. At the end, the k books remaining are the exact Top k.",
      mapping: [
        { concept: "Counter(words)", realWorld: "Sales tally for every unique book title" },
        { concept: "Min-heap of size k", realWorld: "k-seat VIP podium keeping the weakest entry on top for fast eviction" },
        { concept: "Reverse-alpha tiebreaker", realWorld: "Evicting alphabetically later words first when counts tie" },
      ],
    },
    simpleSolution: {
      title: "Simple Frequency Count + Full Sort",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Count each word's frequency with Counter, then sort all unique words by (-frequency, word) and slice the first k elements.",
      code: `from collections import Counter

def topKFrequent(words: list[str], k: int) -> list[str]:
    counts = Counter(words)
    ranked = sorted(counts.keys(), key=lambda w: (-counts[w], w))
    return ranked[:k]`,
    },
    optimalSolution: {
      title: "Optimal Size-K Min-Heap With Custom Comparator",
      language: "python",
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(n)",
      intuition:
        "Use a min-heap capped at size k where smaller frequency (or lexicographically larger word on tie) is popped first. After scanning all unique words, pop and reverse to get highest-to-lowest order.",
      code: `import heapq
from collections import Counter

class WordItem:
    def __init__(self, freq: int, word: str):
        self.freq = freq
        self.word = word

    def __lt__(self, other: "WordItem") -> bool:
        if self.freq != other.freq:
            return self.freq < other.freq
        return self.word > other.word  # evict lexicographically larger word first

def topKFrequent(words: list[str], k: int) -> list[str]:
    counts = Counter(words)
    heap = []

    for word, freq in counts.items():
        heapq.heappush(heap, WordItem(freq, word))
        if len(heap) > k:
            heapq.heappop(heap)

    res = []
    while heap:
        res.append(heapq.heappop(heap).word)
    return res[::-1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Count word frequencies",
        explanation: 'Tally ["i","love","leetcode","i","love","coding"] -> i:2, love:2, leetcode:1, coding:1.',
        array: {
          label: "Unique word counts (k = 2)",
          cells: ["i:2", "love:2", "leetcode:1", "coding:1"],
          highlights: [0, 1],
        },
        state: [
          { label: "k", value: "2" },
          { label: "Unique words", value: "4" },
        ],
        callout: "Ties must favor alphabetically smaller words ('i' before 'love').",
      },
      {
        title: "Step 2: Maintain size-2 min-heap",
        explanation: 'Push (2,"i"), (2,"love"). Push (1,"leetcode") -> size 3 > 2, evict weakest (1,"leetcode"). Push (1,"coding") -> evict (1,"coding").',
        array: {
          label: "Min-heap (weakest on top)",
          cells: ["love:2 (top)", "i:2"],
          highlights: [0],
          pointers: [{ index: 0, label: "evict next" }],
        },
        state: [
          { label: "Heap size", value: "2 (capped at k)" },
          { label: "Evicted", value: '"leetcode", "coding"' },
        ],
        callout: '"love" sits above "i" in the min-heap because "love" > "i" alphabetically.',
      },
      {
        title: "Step 3: Pop all and reverse -> Return",
        explanation: 'Popping yields ["love", "i"]. Reversing gives ["i", "love"].',
        array: {
          label: "Final Top-2 Result",
          cells: ["i", "love"],
          highlights: [0, 1],
        },
        state: [
          { label: "Return", value: '["i", "love"]' },
          { label: "Time", value: "O(n log k)" },
        ],
        callout: "Capping the heap at size k beats O(n log n) sorting when k << n.",
      },
    ],
  },

  // #695: Max Area of Island
  695: {
    leetcodeId: 695,
    description:
      "You are given an m x n binary matrix grid where 1 represents land and 0 represents water. An island is a group of 1s connected 4-directionally. Return the maximum area (number of cells) of an island in grid, or 0 if there is no island.",
    examples: [
      {
        input: "grid = [[0,0,1,0],[0,1,1,0],[0,0,0,1]]",
        output: "3",
        explanation: "The island at (0,2)-(1,1)-(1,2) has area 3; the other island at (2,3) has area 1.",
      },
      {
        input: "grid = [[0,0,0,0]]",
        output: "0",
        explanation: "There are no land cells in the grid.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 50",
      "grid[i][j] is either 0 or 1.",
    ],
    analogy: {
      title: "Surveying Islands by Painting Visited Tiles Blue",
      story:
        "Fly over an archipelago grid scanning row by row. Whenever you spot an unpainted green land tile, land there and flood-fill the entire connected island, counting every tile you step on and painting it blue (0) so you never count it twice. Keep track of the largest island size you discover across the whole map.",
      mapping: [
        { concept: "grid[r][c] = 0", realWorld: "Painting a counted land tile as water so it is never revisited" },
        { concept: "1 + sum(4 neighbors)", realWorld: "Total area accumulated by exploring all connected land tiles" },
        { concept: "best = max(best, area)", realWorld: "Tracking the biggest island surveyed so far" },
      ],
    },
    simpleSolution: {
      title: "Simple BFS With Separate Visited Set",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Iterate over every cell. When an unvisited 1 is found, run BFS using a visited set to count all connected 1s and update the maximum area.",
      code: `from collections import deque

def maxAreaOfIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    seen = set()
    best = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (r, c) not in seen:
                area = 0
                q = deque([(r, c)])
                seen.add((r, c))
                while q:
                    cr, cc = q.popleft()
                    area += 1
                    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                            seen.add((nr, nc))
                            q.append((nr, nc))
                best = max(best, area)
    return best`,
    },
    optimalSolution: {
      title: "Optimal In-Place Sink DFS",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Sink each visited land cell in-place (grid[r][c] = 0) during DFS so no extra visited set is needed, returning 1 plus the recursive areas of its 4 neighbors.",
      code: `def maxAreaOfIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def dfs(r: int, c: int) -> int:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
            return 0
        grid[r][c] = 0
        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)

    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                best = max(best, dfs(r, c))
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Spot first land cell at (0, 2)",
        explanation: "Scan row 0 until hitting 1 at (0,2). Launch DFS from (0,2).",
        grid: {
          label: "Initial grid",
          rows: [
            [0, 0, 1, 0],
            [0, 1, 1, 0],
            [0, 0, 0, 1],
          ],
          active: [0, 2],
          highlights: [[0, 2]],
          legend: [
            { symbol: "1", meaning: "Unvisited land" },
            { symbol: "0", meaning: "Water / sunk land" },
          ],
        },
        state: [
          { label: "Start", value: "(0, 2)" },
          { label: "best", value: "0" },
        ],
        callout: "Only cells with value 1 trigger a DFS flood-fill.",
      },
      {
        title: "Step 2: Flood-fill & sink Island #1 (area = 3)",
        explanation: "DFS visits (0,2) -> (1,2) -> (1,1), sinking each to 0. Total area = 3. Update best = 3.",
        grid: {
          label: "Island #1 sunk (area = 3)",
          rows: [
            [0, 0, "X", 0],
            [0, "X", "X", 0],
            [0, 0, 0, 1],
          ],
          highlights: [
            [0, 2],
            [1, 1],
            [1, 2],
          ],
          legend: [{ symbol: "X", meaning: "Sunk land (now 0)" }],
        },
        state: [
          { label: "Island #1 area", value: "3" },
          { label: "best", value: "3" },
        ],
        callout: "Sinking cells to 0 guarantees each cell is visited at most once.",
      },
      {
        title: "Step 3: Survey Island #2 at (2, 3) & Return 3",
        explanation: "Scan reaches (2,3). DFS sinks it with area = 1. best remains max(3, 1) = 3.",
        grid: {
          label: "All islands surveyed",
          rows: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, "X"],
          ],
          highlights: [[2, 3]],
        },
        state: [
          { label: "Island #2 area", value: "1" },
          { label: "Return", value: "3" },
        ],
        callout: "Every grid cell is inspected O(1) times -> O(m * n) total time.",
      },
    ],
  },

  // #698: Partition to K Equal Sum Subsets
  698: {
    leetcodeId: 698,
    description:
      "Given an integer array nums and an integer k, return true if it is possible to divide this array into k non-empty subsets whose sums are all equal.",
    examples: [
      {
        input: "nums = [4,3,2,3,5,2,1], k = 4",
        output: "true",
        explanation: "It is possible to divide into 4 subsets of sum 5: (5), (1,4), (2,3), (2,3).",
      },
      {
        input: "nums = [1,2,3,4], k = 3",
        output: "false",
        explanation: "Total sum is 10, which is not divisible by 3.",
      },
    ],
    constraints: [
      "1 <= k <= nums.length <= 16",
      "1 <= nums[i] <= 10^4",
      "The frequency of each element is in the range [1, 4].",
    ],
    analogy: {
      title: "Packing Identical Weight Boxes One Box at a Time",
      story:
        "Suppose you have n items that must be packed into k boxes of identical target weight. Instead of randomly tossing items into k open boxes (which tries the same arrangement in k! ways), sort the heaviest items first and fill ONE box completely to target weight before opening the next box. Track which items are already packed with a bitmask so you never re-explore a dead-end item set.",
      mapping: [
        { concept: "mask (bitmask of used items)", realWorld: "Checklist of which items are already packed in boxes" },
        { concept: "dp[mask] = current box remainder", realWorld: "Weight inside the single box currently being filled" },
        { concept: "dp[mask] + nums[i] <= target", realWorld: "Checking whether item i fits in the current box without overflowing" },
      ],
    },
    simpleSolution: {
      title: "Simple Backtracking Into K Buckets (Sorted Descending)",
      language: "python",
      timeComplexity: "O(k^n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort nums descending so large elements fail fast. Try placing nums[idx] into each of the k buckets without exceeding target, skipping duplicate empty buckets.",
      code: `def canPartitionKSubsets(nums: list[int], k: int) -> bool:
    total = sum(nums)
    if total % k != 0:
        return False
    target = total // k
    nums.sort(reverse=True)
    if nums[0] > target:
        return False
    buckets = [0] * k

    def backtrack(idx: int) -> bool:
        if idx == len(nums):
            return True
        for b in range(k):
            if buckets[b] + nums[idx] <= target:
                buckets[b] += nums[idx]
                if backtrack(idx + 1):
                    return True
                buckets[b] -= nums[idx]
            if buckets[b] == 0:
                break
        return False

    return backtrack(0)`,
    },
    optimalSolution: {
      title: "Optimal Bitmask DP Over Subset States",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(2^n)",
      intuition:
        "Let dp[mask] store the current partial bucket sum (mod target) for the subset of used elements in mask, or -1 if unreachable. Transition by adding an unused element nums[i] whenever dp[mask] + nums[i] <= target, wrapping to 0 when a bucket completes.",
      code: `def canPartitionKSubsets(nums: list[int], k: int) -> bool:
    total = sum(nums)
    if total % k != 0:
        return False
    target = total // k
    if max(nums) > target:
        return False

    n = len(nums)
    full = (1 << n) - 1
    dp = [-1] * (1 << n)
    dp[0] = 0

    for mask in range(1 << n):
        if dp[mask] == -1:
            continue
        for i in range(n):
            if not (mask & (1 << i)):
                nxt_sum = dp[mask] + nums[i]
                if nxt_sum <= target:
                    nxt_mask = mask | (1 << i)
                    dp[nxt_mask] = nxt_sum % target

    return dp[full] == 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute target & initialize dp[0] = 0",
        explanation: "For nums = [4, 3, 2, 1], k = 2: total = 10, target = 5. Start at mask 0000 with partial sum 0.",
        array: {
          label: "nums = [4, 3, 2, 1] (target = 5)",
          cells: [4, 3, 2, 1],
          highlights: [],
        },
        state: [
          { label: "mask", value: "0000" },
          { label: "dp[0000]", value: "0" },
        ],
        callout: "If total % k != 0 or max(nums) > target, immediately return False.",
      },
      {
        title: "Step 2: Complete first bucket {4, 1} -> wraps to 0",
        explanation: "Add 4 (dp[1000]=4), then add 1: 4 + 1 = 5 == target, so dp[1001] = 5 % 5 = 0 (first bucket complete!).",
        array: {
          label: "Used: 4 and 1 -> Bucket 1 full!",
          cells: [4, 3, 2, 1],
          highlights: [0, 3],
          pointers: [
            { index: 0, label: "used" },
            { index: 3, label: "used" },
          ],
        },
        state: [
          { label: "mask", value: "1001" },
          { label: "dp[1001]", value: "0 (bucket 1 done)" },
        ],
        callout: "Using % target automatically starts a fresh empty bucket once one fills.",
      },
      {
        title: "Step 3: Fill second bucket {3, 2} -> dp[1111] = 0",
        explanation: "From mask 1001, add 3 (dp[1101]=3), then add 2: 3 + 2 = 5 -> dp[1111] = 0. Return True!",
        array: {
          label: "All elements partitioned into {4,1} and {3,2}",
          cells: [4, 3, 2, 1],
          highlights: [1, 2],
        },
        state: [
          { label: "mask", value: "1111 (full)" },
          { label: "Return", value: "True" },
        ],
        callout: "Bitmask DP deduplicates identical element sets in O(n * 2^n) time.",
      },
    ],
  },

  // #700: Search in a Binary Search Tree
  700: {
    leetcodeId: 700,
    description:
      "You are given the root of a binary search tree (BST) and an integer val. Find the node in the BST whose value equals val and return the subtree rooted with that node. If such a node does not exist, return null.",
    examples: [
      {
        input: "root = [4,2,7,1,3], val = 2",
        output: "[2,1,3]",
        explanation: "Node 2 is found in the left subtree of 4; return the subtree rooted at 2.",
      },
      {
        input: "root = [4,2,7,1,3], val = 5",
        output: "[]",
        explanation: "5 is not present in the BST, so return null.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 5000].",
      "1 <= Node.val <= 10^7",
      "root is a binary search tree.",
      "1 <= val <= 10^7",
    ],
    analogy: {
      title: "Following Directional Highway Signs to a Mile Marker",
      story:
        "Every intersection in a Binary Search Tree has a clear signpost: all smaller numbers lie down the left road and all larger numbers lie down the right road. Looking for mile marker 2 starting at 4, you never waste time checking the right highway — you immediately turn left and walk straight toward your target.",
      mapping: [
        { concept: "val < curr.val -> curr.left", realWorld: "Turning left because target is smaller than the signpost" },
        { concept: "val > curr.val -> curr.right", realWorld: "Turning right because target is larger than the signpost" },
        { concept: "curr is None", realWorld: "Hitting a dead end, proving the mile marker does not exist" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive BST Search",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(h)",
      intuition:
        "If root is None or root.val == val, return root; otherwise recurse exclusively into the left or right child based on comparing val with root.val.",
      code: `def searchBST(root, val: int):
    if not root or root.val == val:
        return root
    if val < root.val:
        return searchBST(root.left, val)
    return searchBST(root.right, val)`,
    },
    optimalSolution: {
      title: "Optimal Iterative BST Walk (O(1) Space)",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(1)",
      intuition:
        "Replace recursion with a simple while loop that advances curr left or right until finding val or hitting None, using constant stack space.",
      code: `def searchBST(root, val: int):
    curr = root
    while curr and curr.val != val:
        curr = curr.left if val < curr.val else curr.right
    return curr`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compare val = 2 at root 4",
        explanation: "2 < 4, so eliminate the entire right subtree (7) and step left to node 2.",
        graph: {
          label: "At root 4: 2 < 4 -> go left",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30, highlight: true },
            { id: "2", label: "2", x: 90, y: 95 },
            { id: "7", label: "7", x: 210, y: 95 },
            { id: "1", label: "1", x: 50, y: 155 },
            { id: "3", label: "3", x: 130, y: 155 },
          ],
          edges: [
            { from: "4", to: "2" },
            { from: "4", to: "7" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
          ],
        },
        state: [
          { label: "curr", value: "4" },
          { label: "Decision", value: "2 < 4 -> curr.left" },
        ],
        callout: "BST ordering discards half the remaining tree on each balanced step.",
      },
      {
        title: "Step 2: Arrive at node 2 -> Match!",
        explanation: "curr.val == 2 == val. Loop ends immediately.",
        graph: {
          label: "Found target node 2",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30 },
            { id: "2", label: "2 (hit)", x: 90, y: 95, highlight: true },
            { id: "7", label: "7", x: 210, y: 95 },
            { id: "1", label: "1", x: 50, y: 155 },
            { id: "3", label: "3", x: 130, y: 155 },
          ],
          edges: [
            { from: "4", to: "2" },
            { from: "4", to: "7" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
          ],
        },
        state: [
          { label: "curr", value: "2" },
          { label: "Status", value: "Match found" },
        ],
        callout: "Zero recursion stack overhead with an iterative pointer.",
      },
      {
        title: "Step 3: Return subtree [2, 1, 3]",
        explanation: "Returning the pointer to node 2 automatically returns the entire subtree [2, 1, 3].",
        graph: {
          label: "Returned subtree rooted at 2",
          nodes: [
            { id: "2", label: "2", x: 150, y: 50, highlight: true },
            { id: "1", label: "1", x: 95, y: 130, highlight: true },
            { id: "3", label: "3", x: 205, y: 130, highlight: true },
          ],
          edges: [
            { from: "2", to: "1" },
            { from: "2", to: "3" },
          ],
        },
        state: [
          { label: "Return", value: "Node(2) -> [2, 1, 3]" },
          { label: "Complexity", value: "O(h) time, O(1) space" },
        ],
        callout: "Balanced BST: O(log n) time; skewed BST: O(n) worst-case time.",
      },
    ],
  },

  // #701: Insert into a Binary Search Tree
  701: {
    leetcodeId: 701,
    description:
      "You are given the root node of a binary search tree (BST) and a value to insert into the tree. Return the root node of the BST after the insertion. It is guaranteed that the new value does not exist in the original BST.",
    examples: [
      {
        input: "root = [4,2,7,1,3], val = 5",
        output: "[4,2,7,1,3,5]",
        explanation: "5 > 4 (go right to 7), then 5 < 7 (left of 7 is empty -> attach 5 there).",
      },
      {
        input: "root = [40,20,60,10,30,50,70], val = 25",
        output: "[40,20,60,10,30,50,70,null,null,25]",
        explanation: "25 walks 40 -> 20 -> 30 -> left child of 30.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-10^8 <= Node.val, val <= 10^8",
      "All values in the tree are unique, and val does not exist in the original BST.",
    ],
    analogy: {
      title: "Filing a New Folder at the Exact Empty Slot in a Cabinet",
      story:
        "You never need to rearrange existing folders in a BST to insert a new one. Follow the sorted guideposts left or right just like a normal search. Because the new value isn't in the tree, you are guaranteed to land on an empty slot at the bottom — simply drop the new folder right into that open spot.",
      mapping: [
        { concept: "Walk left / right", realWorld: "Following sorted guideposts down the tree" },
        { concept: "curr.left is None / curr.right is None", realWorld: "Discovering the exact open leaf slot for the new value" },
        { concept: "Attach TreeNode(val)", realWorld: "Dropping the new folder in place without moving any other node" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive BST Insertion",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(h)",
      intuition:
        "If root is None, return a new TreeNode(val). Otherwise recurse left or right and re-assign the returned child pointer.",
      code: `def insertIntoBST(root, val: int):
    if not root:
        return TreeNode(val)
    if val < root.val:
        root.left = insertIntoBST(root.left, val)
    else:
        root.right = insertIntoBST(root.right, val)
    return root`,
    },
    optimalSolution: {
      title: "Optimal Iterative Leaf Attachment (O(1) Space)",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(1)",
      intuition:
        "Walk down the BST iteratively until the branch where val belongs is None, attach TreeNode(val) directly there, and return the original root.",
      code: `def insertIntoBST(root, val: int):
    if not root:
        return TreeNode(val)

    curr = root
    while True:
        if val < curr.val:
            if not curr.left:
                curr.left = TreeNode(val)
                break
            curr = curr.left
        else:
            if not curr.right:
                curr.right = TreeNode(val)
                break
            curr = curr.right

    return root`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at root 4 for val = 5",
        explanation: "5 > 4, and root.right (node 7) exists, so move curr to 7.",
        graph: {
          label: "At root 4: 5 > 4 -> go right",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30, highlight: true },
            { id: "2", label: "2", x: 85, y: 95 },
            { id: "7", label: "7", x: 215, y: 95 },
            { id: "1", label: "1", x: 50, y: 155 },
            { id: "3", label: "3", x: 120, y: 155 },
          ],
          edges: [
            { from: "4", to: "2" },
            { from: "4", to: "7" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
          ],
        },
        state: [
          { label: "curr", value: "4" },
          { label: "Decision", value: "5 > 4 -> move to 7" },
        ],
        callout: "Insertion always follows a single root-to-leaf path.",
      },
      {
        title: "Step 2: At node 7, left slot is empty",
        explanation: "5 < 7 and node 7 has no left child -> we found the exact insertion point!",
        graph: {
          label: "At node 7: 5 < 7 & left is None",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30 },
            { id: "2", label: "2", x: 85, y: 95 },
            { id: "7", label: "7", x: 215, y: 95, highlight: true },
            { id: "1", label: "1", x: 50, y: 155 },
            { id: "3", label: "3", x: 120, y: 155 },
          ],
          edges: [
            { from: "4", to: "2" },
            { from: "4", to: "7" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
          ],
        },
        state: [
          { label: "curr", value: "7" },
          { label: "curr.left", value: "None (open slot)" },
        ],
        callout: "No existing nodes ever need to be shifted or restructured.",
      },
      {
        title: "Step 3: Attach Node(5) as 7.left & Return root",
        explanation: "Set 7.left = TreeNode(5) and return root (4). BST invariant holds everywhere.",
        graph: {
          label: "Final BST with 5 inserted",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30 },
            { id: "2", label: "2", x: 85, y: 95 },
            { id: "7", label: "7", x: 215, y: 95 },
            { id: "1", label: "1", x: 50, y: 155 },
            { id: "3", label: "3", x: 120, y: 155 },
            { id: "5", label: "5 (new)", x: 180, y: 155, highlight: true },
          ],
          edges: [
            { from: "4", to: "2" },
            { from: "4", to: "7" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
            { from: "7", to: "5" },
          ],
        },
        state: [
          { label: "Inserted", value: "7.left = Node(5)" },
          { label: "Return", value: "root (4)" },
        ],
        callout: "O(h) time and O(1) auxiliary space.",
      },
    ],
  },
};
